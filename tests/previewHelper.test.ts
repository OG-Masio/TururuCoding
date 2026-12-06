import { describe, expect, it } from "vitest";
import { cleanSaved } from "../src/lib/box";
import { buildPreview } from "../src/lib/preview";
import { helperSource } from "../src/lib/previewHelper";

const files = { "index.html": '<!DOCTYPE html>\n<html>\n<head>\n<link rel="stylesheet" href="style.css">\n<style>p { color: red; }</style>\n</head>\n<body>\n<p>Hi</p>\n</body>\n</html>\n', "style.css": "p { margin: 0; }\n" };

describe("the helper script of a result page", () => {
  it("is one line of JavaScript that can be read", () => {
    for (const mode of ["page", "tester"] as const) {
      const code = helperSource({ token: "abc", run: 3, mode, placed: [], scroll: [0, 420], storage: [{ a: "1" }, {}] });
      expect(code.includes("\n")).toBe(false);
      expect(() => new Function(code)).not.toThrow();
    }
  });

  it("gets the version, the mode, the scroll place and the saved data of the page", () => {
    const code = helperSource({ token: "abc", run: 3, mode: "tester", placed: [], scroll: [0, 420.4], storage: [{ tasks: "[]" }, {}] });
    expect(code).toContain('T="abc",R=3,M="tester"');
    expect(code).toContain("S=[0,420]");
    expect(code).toContain('B=[{"tasks":"[]"},{}]');
  });

  it("cannot be closed by saved text that looks like a tag", () => {
    const code = helperSource({ token: "abc", run: 0, mode: "page", placed: [], scroll: [0, 0], storage: [{ x: "</script><script>alert(1)</script>" }, {}] });
    expect(code.includes("</script")).toBe(false);
    expect(() => new Function(code)).not.toThrow();
  });

  it("is put on a line that is there already, so no line of the page moves", () => {
    const page = buildPreview(files, { token: "t", assetBase: "", run: 1 });
    expect(page.split("\n")[2].startsWith("<head><script data-tc-helper>")).toBe(true);
    expect(page.split("\n").indexOf("<p>Hi</p>")).toBeGreaterThan(0);
  });

  it("marks the style sheets that come from the editor, the file and the one in the HTML", () => {
    const page = buildPreview(files, { token: "t", assetBase: "", run: 1 });
    expect(page).toContain('<style data-file="style.css">');
    expect(page).toContain("<style data-own>p { color: red; }</style>");
    expect(page).not.toContain("<style data-own data-file");
  });

  it("builds the copy for the checks with the same code and its own mode", () => {
    const page = buildPreview(files, { token: "t", assetBase: "", run: 4, mode: "page", scroll: [0, 100] });
    const tester = buildPreview(files, { token: "t", assetBase: "", run: 4, mode: "tester" });
    expect(page).toContain('M="page"');
    expect(tester).toContain('M="tester"');
    expect(tester.replace(/<script data-tc-helper>.*?<\/script>/, "")).toBe(page.replace(/<script data-tc-helper>.*?<\/script>/, ""));
  });
});

describe("what a result page saves", () => {
  it("keeps only text", () => {
    expect(cleanSaved({ a: 1, b: "two", c: null })).toEqual({ a: "1", b: "two", c: "null" });
    expect(cleanSaved(null)).toEqual({});
    expect(cleanSaved("text")).toEqual({});
  });

  it("stops at the limit", () => {
    const big = cleanSaved({ a: "x".repeat(150_000), b: "y".repeat(150_000), c: "z" });
    expect(Object.keys(big)).toEqual(["a"]);
  });
});
