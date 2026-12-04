import { describe, expect, it } from "vitest";
import { guardLoops } from "../src/lib/loopGuard";
import { buildPreview, buildStandalone, hasNoPage, placedFiles } from "../src/lib/preview";

/** Runs code with a guard that stops after `limit` rounds, and returns what the code returns. */
function run(code: string, limit = 5000): unknown {
  let rounds = 0;
  const guard = () => {
    if (++rounds > limit) throw new Error("This loop does not stop.");
    return true;
  };
  return new Function("__tcLoop", guardLoops(code))(guard);
}

describe("the guard for loops that never stop", () => {
  it("puts the guard in the condition of while and of for with three parts", () => {
    expect(guardLoops("while (x > 0) { x--; }")).toBe("while (__tcLoop()&&(x > 0)) { x--; }");
    expect(guardLoops("for (let i = 0; i < 3; i++) {}")).toBe("for (let i = 0; __tcLoop()&&( i < 3); i++) {}");
    expect(guardLoops("for (;;) {}")).toBe("for (; __tcLoop();) {}");
    expect(guardLoops("do { x++; } while (x < 5);")).toBe("do { x++; } while (__tcLoop()&&(x < 5));");
  });

  it("leaves loops over a list alone: they end by themselves", () => {
    const code = "for (const item of list) { use(item); }\nfor (const key in thing) {}";
    expect(guardLoops(code)).toBe(code);
  });

  it("adds nothing on a new line, so the line numbers of errors stay right", () => {
    const code = "let i = 0;\nwhile (\n  i < 3\n) {\n  i++;\n}\nfor (let j = 0;\n  j < 2;\n  j++) {}\n";
    expect(guardLoops(code).split("\n").length).toBe(code.split("\n").length);
  });

  it("does not touch the words for and while inside text, comments or other names", () => {
    const code = [
      'const a = "while (true) {}";',
      "const b = 'for (;;) {}';",
      "const c = `wait while (${a}) for (;;)`;",
      "// while (true) {}",
      "/* for (;;) {} */",
      "const forklift = 1; const meanwhile = 2; obj.while(1); platform(1);",
      "const r = /while (x)/.test(a);",
    ].join("\n");
    expect(guardLoops(code)).toBe(code);
  });

  it("guards a loop whose condition holds text with brackets or a semicolon", () => {
    expect(guardLoops('for (let i = 0; s[i] !== ";"; i++) {}')).toBe('for (let i = 0; __tcLoop()&&( s[i] !== ";"); i++) {}');
    expect(guardLoops("while (f(a, (b))) {}")).toBe("while (__tcLoop()&&(f(a, (b)))) {}");
  });

  it("leaves a half-typed loop as it is", () => {
    expect(guardLoops("for (let i = 0; i < 3")).toBe("for (let i = 0; i < 3");
    expect(guardLoops("while (")).toBe("while (");
    expect(guardLoops("for")).toBe("for");
  });

  it("lets a normal loop do its work", () => {
    expect(run("let total = 0; for (let i = 1; i <= 100; i++) { total += i; } return total;")).toBe(5050);
    expect(run("let n = 3; let s = ''; while (n > 0) { s += n; n--; } return s;")).toBe("321");
    expect(run("let total = 0; for (const n of [1, 2, 3]) { total += n; } return total;")).toBe(6);
    expect(run("let out = 0; for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { out++; } } return out;")).toBe(9);
  });

  it("stops the loops that would freeze the page", () => {
    // the step is not typed yet
    expect(() => run("for (let i = 0; i < 3; ) { }")).toThrow("does not stop");
    // the step was typed as only the name
    expect(() => run("let n = 0; for (let i = 0; i < 3; i) n++;")).toThrow("does not stop");
    expect(() => run("while (true) { }")).toThrow("does not stop");
    expect(() => run("for (;;) { }")).toThrow("does not stop");
    expect(() => run("let i = 0; do { } while (i < 1);")).toThrow("does not stop");
    // a half-typed header takes the next line as its body
    expect(() => run("let i = 0;\nfor (let k = 0; k < 2; k)\nconsole.log;\n")).toThrow("does not stop");
  });
});

describe("JavaScript files in the result page", () => {
  const options = { token: "t", assetBase: "/sandbox/", run: 7 };

  it("knows a lesson with only JavaScript: the console is its result", () => {
    expect(hasNoPage({ "script.js": "" })).toBe(true);
    expect(hasNoPage({ "index.html": "", "script.js": "" })).toBe(false);
    expect(hasNoPage({ "style.css": "" })).toBe(false);
    expect(hasNoPage({})).toBe(false);
  });

  it("runs the code with guarded loops, and keeps the code as it was typed for the checks", () => {
    const code = 'for (let i = 0; i < 2; i++) {\n  console.log(i > 0 && "<b>");\n}\n';
    const html = buildPreview({ "script.js": code }, options);
    expect(html).toContain("for (let i = 0; __tcLoop()&&( i < 2); i++) {");
    const kept = /data-code="([^"]*)"/.exec(html)?.[1] ?? "";
    expect(kept.replace(/&#10;/g, "\n").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&")).toBe(code);
    // The kept code is one line, so it moves no line of the page.
    expect(kept.includes("\n")).toBe(false);
  });

  it("guards a script that is written in the HTML file, but not data in a script tag", () => {
    const html = buildPreview({ "index.html": '<script>while (a) {}</script><script type="application/json">{"while (a)": 1}</script>' }, options);
    expect(html).toContain("<script>while (__tcLoop()&&(a)) {}</script>");
    expect(html).toContain('{"while (a)": 1}');
  });

  it("finds the lines of each file in the page", () => {
    const files = { "index.html": '<!DOCTYPE html>\n<html>\n<head>\n<link rel="stylesheet" href="style.css">\n</head>\n<body>\n<script src="script.js"></script>\n</body>\n</html>\n', "style.css": "p {\n  color: red;\n}\n", "script.js": "const a = 1;\nconsole.log(b);\n" };
    const html = buildPreview(files, options);
    const placed = placedFiles(html);
    expect(placed.map((f) => f.file)).toEqual(["style.css", "script.js"]);
    const lines = html.split("\n");
    // The first line of each file sits on the line the map names.
    expect(lines[placed[0].first - 1]).toBe("p {");
    expect(lines[placed[1].first - 1]).toBe("const a = 1;");
    expect(lines[placed[1].first]).toBe("console.log(b);");
    // style.css added lines to the page: its 3 lines and the closing tag, in the place of one line.
    expect(placed[0].extra).toBe(4);
  });

  it("has a helper that is one line of valid JavaScript", () => {
    const html = buildPreview({ "script.js": "1" }, options);
    const helper = /<script data-tc-helper>([\s\S]*?)<\/script>/.exec(html)?.[1] ?? "";
    expect(helper.length).toBeGreaterThan(1000);
    expect(helper.includes("\n")).toBe(false);
    // Parsing it is enough to catch a broken quote or bracket. It is not run here.
    expect(() => new Function(helper)).not.toThrow();
  });

  it("downloads a script as a page that runs it, with the code as it was typed", () => {
    const page = buildStandalone({ "script.js": "while (a) {}\nconsole.log(1);" });
    expect(page.startsWith("<!DOCTYPE html>")).toBe(true);
    expect(page).toContain("<script>\nwhile (a) {}\nconsole.log(1);\n    </script>");
    expect(page).toContain("Press F12");
    expect(page).not.toContain("__tcLoop");
  });

  it("gives every version of the page its number", () => {
    expect(buildPreview({ "script.js": "1" }, options)).toContain(",R=7,");
    expect(buildPreview({ "script.js": "1" }, { token: "t", assetBase: "/" })).toContain(",R=0,");
  });
});
