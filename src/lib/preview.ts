/**
 * Builds the page that runs inside the preview frame.
 *
 * The files from the editor are combined into one HTML document:
 *   <link rel="stylesheet" href="style.css">  becomes  <style>…</style>
 *   <script src="script.js"></script>         becomes  <script>…</script>
 *   images/…                                  points at the sample images of this site
 *
 * A small helper script is added (see previewHelper.ts). It sends console output
 * and errors to the lesson page, answers the lesson's checks, and keeps links and
 * forms from replacing the preview with another site.
 *
 * The frame is sandboxed without "allow-same-origin": code typed in a lesson
 * can never read this site's storage (your progress or your device key).
 */
import type { Files } from "./lesson";
import { guardLoops } from "./loopGuard";
import { helperSource } from "./previewHelper";

export const SANDBOX = "allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox";

/** A file that was put into the page: where its lines are in the page, so that an error can name the line of the file. */
export interface PlacedFile {
  file: string;
  /** The line of the page that holds the first line of the file. */
  first: number;
  /** The line of the page that holds its last line. */
  last: number;
  /** How many lines the file added to the page. */
  extra: number;
}

const escapeScript = (code: string) => code.replace(/<\/script/gi, "<\\/script");
const escapeAttribute = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "&#10;");
const escapeStyle = (code: string) => code.replace(/<\/style/gi, "<\\/style");

/** Where the sample images live on this site. */
export const sandboxBase = (): string => {
  const base = import.meta.env?.BASE_URL ?? "/";
  const origin = typeof location !== "undefined" ? location.origin : "";
  return `${origin}${base}sandbox/`;
};

const attr = (tag: string, name: string): string | null => {
  const m = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(tag);
  return m ? (m[1] ?? m[2] ?? m[3] ?? "") : null;
};

export interface BuildOptions {
  /** Which file to show. Defaults to index.html. */
  entry?: string;
  /** Random text that marks messages from this preview. */
  token: string;
  /** Address of the folder that holds sample images. */
  assetBase: string;
  /** The number of this version of the page. The page sends it back with everything it reports. */
  run?: number;
  /** "page": the page you see. "tester": the copy that nobody sees, where the checks of a lesson run. */
  mode?: "page" | "tester";
  /** Where the page was scrolled to before, so that it goes back there. */
  scroll?: [number, number];
  /** What the page had saved in localStorage and in sessionStorage. */
  storage?: [Record<string, string>, Record<string, string>];
}

/** In which lines of the page the code of each file ended up. */
export function placedFiles(html: string): PlacedFile[] {
  const placed: PlacedFile[] = [];
  const block = /<(style|script) data-file="([^"]+)"[^>]*>\n([\s\S]*?)<\/\1>/g;
  let match: RegExpExecArray | null;
  while ((match = block.exec(html))) {
    const before = html.slice(0, match.index).split("\n").length;
    const lines = match[3].split("\n").length;
    // The code starts on the line after its opening tag.
    placed.push({ file: match[2], first: before + 1, last: before + lines, extra: match[0].split("\n").length - 1 });
  }
  return placed;
}

/** Is there code, but no HTML file? Then there is no page to look at, and the console is the result. */
export const hasNoPage = (files: Files): boolean => {
  const names = Object.keys(files);
  return names.length > 0 && !names.some((name) => name.endsWith(".html")) && names.some((name) => name.endsWith(".js"));
};

export function buildPreview(files: Files, options: BuildOptions): string {
  const entry = options.entry && options.entry in files ? options.entry : "index.html" in files ? "index.html" : Object.keys(files).find((f) => f.endsWith(".html"));
  let html = entry ? files[entry] : "";

  // A lesson with only CSS or only JavaScript still needs a page to run in.
  if (!entry) {
    const css = Object.keys(files).filter((f) => f.endsWith(".css"));
    const js = Object.keys(files).filter((f) => f.endsWith(".js"));
    html =
      `<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n` +
      css.map((f) => `<link rel="stylesheet" href="${f}">`).join("\n") +
      `\n</head>\n<body>\n` +
      js.map((f) => `<script src="${f}"></script>`).join("\n") +
      `\n</body>\n</html>\n`;
  }

  html = html.replace(/<link\b[^>]*>/gi, (tag) => {
    const rel = attr(tag, "rel");
    const href = attr(tag, "href");
    if (rel && /stylesheet/i.test(rel) && href && href in files) return `<style data-file="${href}">\n${escapeStyle(files[href])}</style>`;
    return tag;
  });

  html = html.replace(/<script\b([^>]*)>\s*<\/script>/gi, (tag, attrs: string) => {
    const src = attr(`<script ${attrs}>`, "src");
    if (src && src in files) {
      const rest = attrs.replace(/\bsrc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, "").trim();
      // The code runs with guarded loops. Checks that read the code get it as it was typed (data-code).
      return `<script data-file="${src}" data-code="${escapeAttribute(files[src])}"${rest ? " " + rest : ""}>\n${escapeScript(guardLoops(files[src]))}</script>`;
    }
    return tag;
  });

  // Style sheets written in the HTML file itself are marked, so that checks can tell them from anything a browser extension adds.
  html = html.replace(/<style\b(?![^>]*\bdata-file\s*=)/gi, "<style data-own");

  // Scripts written in the HTML file itself get the same guard.
  html = html.replace(/(<script\b(?![^>]*\b(?:src|data-file)\s*=)(?![^>]*\btype\s*=\s*["']?(?!text\/javascript|module)[^"'\s>]+)[^>]*>)([\s\S]*?)(<\/script>)/gi, (_all, open: string, code: string, close: string) => open + guardLoops(code) + close);

  // Sample images that come with the site: images/bird.svg and so on.
  html = html
    .replace(/(\b(?:src|href|poster)\s*=\s*["'])(?:\.\/)?images\//gi, `$1${options.assetBase}images/`)
    .replace(/(url\(\s*["']?)(?:\.\/)?images\//gi, `$1${options.assetBase}images/`);

  // The helper is one line that goes on a line that is already there, so it moves no line of the page.
  const helper = `<script data-tc-helper>${helperSource({
    token: options.token,
    run: options.run ?? 0,
    mode: options.mode ?? "page",
    placed: placedFiles(html),
    scroll: options.scroll ?? [0, 0],
    storage: options.storage ?? [{}, {}],
  })}</script>`;
  const head = /<head\b[^>]*>/i.exec(html);
  if (head) return html.slice(0, head.index + head[0].length) + helper + html.slice(head.index + head[0].length);
  const htmlTag = /<html\b[^>]*>/i.exec(html);
  if (htmlTag) return html.slice(0, htmlTag.index + htmlTag[0].length) + helper + html.slice(htmlTag.index + htmlTag[0].length);
  const doctype = /<!doctype[^>]*>/i.exec(html);
  if (doctype) return html.slice(0, doctype.index + doctype[0].length) + helper + html.slice(doctype.index + doctype[0].length);
  return helper + html;
}

/** One HTML file with the CSS and JavaScript inside it, for downloading your work. */
export function buildStandalone(files: Files, entry?: string): string {
  const name = entry && entry in files ? entry : "index.html" in files ? "index.html" : Object.keys(files).find((f) => f.endsWith(".html"));
  if (!name) {
    // Only JavaScript: a script needs a page to run in, so it gets a small one.
    const scripts = Object.keys(files).filter((f) => f.endsWith(".js"));
    if (!scripts.length) return Object.values(files).join("\n");
    return (
      `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>My script</title>\n  </head>\n  <body>\n` +
      `    <p>This page runs a script. Press F12 and click Console to see what it prints.</p>\n` +
      scripts.map((f) => `    <script>\n${escapeScript(files[f])}\n    </script>\n`).join("") +
      `  </body>\n</html>\n`
    );
  }
  let html = files[name];
  html = html.replace(/<link\b[^>]*>/gi, (tag) => {
    const rel = attr(tag, "rel");
    const href = attr(tag, "href");
    if (rel && /stylesheet/i.test(rel) && href && href in files) return `<style>\n${escapeStyle(files[href])}</style>`;
    return tag;
  });
  html = html.replace(/<script\b([^>]*)>\s*<\/script>/gi, (tag, attrs: string) => {
    const src = attr(`<script ${attrs}>`, "src");
    if (src && src in files) return `<script>\n${escapeScript(files[src])}</script>`;
    return tag;
  });
  return html;
}

export const newToken = (): string => {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
};
