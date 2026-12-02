/**
 * Keeps a loop that never stops from freezing the page.
 *
 * The result reloads while you type. Half-typed code is still code: with
 * `for (let i = 0; i < 3; i)` the step is not finished yet, i never grows, and the
 * loop runs for ever. A browser cannot stop such a loop, so the whole tab would hang.
 *
 * So every loop gets a small guard in its condition, before the code runs:
 *
 *   while (x > 0)            ->  while (__tcLoop()&&(x > 0))
 *   for (let i = 0; i < 3; ) ->  for (let i = 0; __tcLoop()&&( i < 3); )
 *
 * __tcLoop() (see the helper in preview.ts) answers true, and throws an error when the
 * same piece of code has been looping for two seconds. The guard is added on the same line,
 * so the line numbers in error messages stay right. Loops over a list (for … of) end by
 * themselves and are left alone.
 */

const GUARD = "__tcLoop()";

/** The place right after a string, comment, template or regular expression that starts at `i`. -1: nothing of that kind starts here. */
function skipQuoted(code: string, i: number, before: string): number {
  const c = code[i];
  const next = code[i + 1];
  if (c === "/" && next === "/") {
    const end = code.indexOf("\n", i);
    return end === -1 ? code.length : end;
  }
  if (c === "/" && next === "*") {
    const end = code.indexOf("*/", i + 2);
    return end === -1 ? code.length : end + 2;
  }
  if (c === '"' || c === "'") {
    for (let j = i + 1; j < code.length; j++) {
      if (code[j] === "\\") j++;
      else if (code[j] === c || code[j] === "\n") return j + 1;
    }
    return code.length;
  }
  if (c === "`") {
    for (let j = i + 1; j < code.length; j++) {
      if (code[j] === "\\") j++;
      else if (code[j] === "`") return j + 1;
      else if (code[j] === "$" && code[j + 1] === "{") j = closing(code, j + 1, "{", "}") - 1;
    }
    return code.length;
  }
  // A slash starts a regular expression when it cannot be a division: after an operator, a bracket, or at the start.
  if (c === "/" && (before === "" || "(,=:[!&|?{};+-*%<>~^".includes(before))) {
    let inClass = false;
    for (let j = i + 1; j < code.length; j++) {
      const d = code[j];
      if (d === "\\") j++;
      else if (d === "\n") return -1;
      else if (d === "[") inClass = true;
      else if (d === "]") inClass = false;
      else if (d === "/" && !inClass) return j + 1;
    }
    return -1;
  }
  return -1;
}

/** The place right after the bracket that closes the one at `open`. The end of the code when it is never closed. */
function closing(code: string, open: number, a: string, b: string): number {
  let depth = 0;
  let before = "";
  for (let i = open; i < code.length; i++) {
    const after = skipQuoted(code, i, before);
    if (after !== -1) {
      i = after - 1;
      before = "x";
      continue;
    }
    const c = code[i];
    if (c === a) depth++;
    else if (c === b && --depth === 0) return i + 1;
    if (!/\s/.test(c)) before = c;
  }
  return code.length;
}

/** The top-level semicolons of a loop header: for (a; b; c) has two. */
function semicolons(header: string): number[] {
  const found: number[] = [];
  let depth = 0;
  let before = "";
  for (let i = 0; i < header.length; i++) {
    const after = skipQuoted(header, i, before);
    if (after !== -1) {
      i = after - 1;
      before = "x";
      continue;
    }
    const c = header[i];
    if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) depth--;
    else if (c === ";" && depth === 0) found.push(i);
    if (!/\s/.test(c)) before = c;
  }
  return found;
}

/** Adds the guard to every `while` and every `for (…; …; …)` in the code. */
export function guardLoops(code: string): string {
  let out = "";
  let before = "";
  let i = 0;
  while (i < code.length) {
    const after = skipQuoted(code, i, before);
    if (after !== -1) {
      out += code.slice(i, after);
      i = after;
      before = "x";
      continue;
    }
    const word = /^(for|while)\b/.exec(code.slice(i, i + 6));
    const startsWord = i === 0 || !/[\w$.]/.test(code[i - 1]);
    if (word && startsWord) {
      let open = i + word[1].length;
      while (open < code.length && /\s/.test(code[open])) open++;
      if (code[open] === "(") {
        const end = closing(code, open, "(", ")");
        // Not closed yet (half-typed): leave it. It is a syntax error and does not run.
        if (code[end - 1] === ")") {
          const header = code.slice(open + 1, end - 1);
          let guarded: string | null = null;
          if (word[1] === "while") guarded = `${GUARD}&&(${header})`;
          else {
            const semi = semicolons(header);
            if (semi.length === 2) {
              const condition = header.slice(semi[0] + 1, semi[1]);
              guarded = header.slice(0, semi[0] + 1) + (condition.trim() ? ` ${GUARD}&&(${condition})` : ` ${GUARD}`) + header.slice(semi[1]);
            }
          }
          if (guarded !== null) {
            out += code.slice(i, open + 1) + guarded + ")";
            i = end;
            before = ")";
            continue;
          }
        }
      }
    }
    const c = code[i];
    out += c;
    if (!/\s/.test(c)) before = c;
    i++;
  }
  return out;
}
