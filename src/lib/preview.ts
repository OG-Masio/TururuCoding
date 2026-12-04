/**
 * Builds the page that runs inside the preview frame.
 *
 * The files from the editor are combined into one HTML document:
 *   <link rel="stylesheet" href="style.css">  becomes  <style>…</style>
 *   <script src="script.js"></script>         becomes  <script>…</script>
 *   images/…                                  points at the sample images of this site
 *
 * A small helper script is added. It sends console output and errors to the
 * lesson page, runs the lesson's checks, and keeps links and forms from
 * replacing the preview with another site.
 *
 * The frame is sandboxed without "allow-same-origin": code typed in a lesson
 * can never read this site's storage (your progress or your device key).
 */
import type { Files } from "./lesson";
import { guardLoops } from "./loopGuard";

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

/**
 * Runs inside the preview. Kept on one line so error line numbers match the editor.
 *
 *   T      marks every message, so the lesson page knows it comes from its own preview
 *   R      the number of this version of the page: results of an older version are never shown
 *   F      the files that were put into the page, to tell an error where it happened
 *
 * The checks of a lesson only look, they never change the page. They run again when the lesson
 * page asks, and by themselves after anything changed here: the page, something typed or
 * clicked, or a new line in the console. So the boxes of a lesson follow what the page does now.
 */
const helperSource = (token: string, run: number, placed: PlacedFile[]) =>
  `(function(){var T=${JSON.stringify(token)},R=${run},F=${JSON.stringify(placed.map((f) => [f.file, f.first, f.last, f.extra]))};var P=window.parent;` +
  `function send(m){m.tc=T;m.run=R;try{P.postMessage(m,"*")}catch(e){}}` +
  `function show(v){if(typeof v==="string")return v;if(v instanceof Error)return v.name+": "+v.message;if(v instanceof Element){var h=v.outerHTML;return h.length>200?h.slice(0,200)+"…":h}if(typeof v==="function")return "function "+(v.name||"")+"()";if(v===null||typeof v!=="object")return String(v);try{var s=JSON.stringify(v,function(k,x){if(typeof x==="number"&&!isFinite(x))return "\\u0001"+x+"\\u0001";if(x===undefined)return "\\u0001undefined\\u0001";if(typeof x==="function")return "\\u0001function "+(x.name||"")+"()\\u0001";if(typeof x==="bigint")return "\\u0001"+x+"n\\u0001";return x},1);return s===undefined?String(v):s.replace(/"\\\\u0001(.*?)\\\\u0001"/g,"$1").replace(/\\n\\s*/g," ")}catch(e){return String(v)}}` +
  // show() above turns a printed value into text. NaN, Infinity and undefined print as themselves, also inside an array or object:
  // JSON alone would turn them into null, or leave them out.
  // What the page printed so far. Checks read it with printed().
  // Checks can also read the code itself with source(): the text of the files that were put into the page.
  `var logs=[],checking=false,tests=null,timer=0,mo=null;function give(n,f){try{Object.defineProperty(window,n,{value:f,configurable:true,writable:true})}catch(e){}}` +
  `give("printed",function(){return logs.slice(0,300)});give("source",function(){return [].map.call(document.querySelectorAll("script[data-file],style[data-file]"),function(s){return s.getAttribute("data-code")||s.textContent}).join("\\n")});` +
  // A loop that never stops would freeze the tab. Every loop asks __tcLoop() first (see loopGuard.ts). After two seconds in one go, it throws.
  `var ln=0,lt=Date.now();setInterval(function(){ln=0;lt=Date.now()},300);give("__tcLoop",function(){if(++ln%500===0&&Date.now()-lt>2000){ln=0;lt=Date.now();var x=new Error("This loop does not stop. Look at its condition: it never becomes false.");x.tcLoop=1;throw x}return true});` +
  // The line this helper is on. An error that the guard throws is reported at the line of the loop, which is the next step in its trail.
  `var HL=(function(){try{throw new Error("x")}catch(x){var q=/:(\\d+):\\d+\\)?\\s*$/.exec(String(x.stack).split("\\n")[1]||"");return q?+q[1]:0}})();function loopLine(x,n){var m=String(x.stack||"").split("\\n");for(var i=1;i<m.length;i++){var q=/:(\\d+):\\d+\\)?\\s*$/.exec(m[i]);if(q&&+q[1]!==HL)return +q[1]}return n}` +
  // More than 300 lines are not shown: a long loop must not flood the lesson page.
  `["log","info","warn","error","debug"].forEach(function(k){var o=console[k];console[k]=function(){var a=[].slice.call(arguments);if(!checking){if(logs.length<300){var t=a.map(show).join(" ");logs.push(t);send({type:"console",level:k==="debug"?"log":k,text:t});later()}else if(logs.length===300){logs.push("");send({type:"console",level:"warn",text:"More than 300 lines. The rest is not shown."})}}if(o)o.apply(console,a)}});` +
  // "line 12 of the page" becomes "script.js, line 3", or the line of the HTML file.
  `function where(n){if(!n)return "";var x=0;for(var i=0;i<F.length;i++){var f=F[i];if(n>=f[1]&&n<=f[2])return " ("+f[0]+", line "+(n-f[1]+1)+")";if(n>f[2])x+=f[3]}return " (line "+(n-x)+")"}` +
  `window.addEventListener("error",function(e){if(e.target&&e.target!==window&&e.target.tagName){var t=e.target;send({type:"console",level:"error",text:"Could not load "+t.tagName.toLowerCase()+": "+(t.getAttribute("src")||t.getAttribute("href")||"")});return}if(checking)return;send({type:"console",level:"error",text:(e.message||"Error")+where(e.error&&e.error.tcLoop?loopLine(e.error,e.lineno):e.lineno)});later()},true);` +
  `window.addEventListener("unhandledrejection",function(e){send({type:"console",level:"error",text:"Uncaught (in promise) "+show(e.reason)})});` +
  `function note(t){var d=document.getElementById("tc-note");if(!d){d=document.createElement("div");d.id="tc-note";d.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;padding:8px 12px;font:14px/1.4 system-ui,sans-serif;color:#16243a;background:#ffe24d;border:2px solid #16243a;border-radius:3px;white-space:pre-wrap";(document.body||document.documentElement).appendChild(d)}d.textContent=t;clearTimeout(note.t);note.t=setTimeout(function(){d.remove()},6000)}` +
  `document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a||e.defaultPrevented)return;var h=a.getAttribute("href")||"";if(h.charAt(0)==="#"){e.preventDefault();var el=h.length>1?document.getElementById(decodeURIComponent(h.slice(1))):document.documentElement;if(el)el.scrollIntoView({behavior:"smooth"});else note("No element has the id \\""+h.slice(1)+"\\".");return}if(/^(mailto:|tel:)/i.test(h)){e.preventDefault();note("This link would open: "+h);return}if(/^(https?:)?\\/\\//i.test(h)){e.preventDefault();window.open(a.href,"_blank","noopener");return}e.preventDefault();send({type:"navigate",href:h})});` +
  `window.addEventListener("submit",function(e){if(e.defaultPrevented)return;e.preventDefault();var f=e.target,L=[];try{new FormData(f).forEach(function(v,k){L.push(k+" = "+(typeof v==="string"?v:"(file)"))})}catch(x){}note(L.length?"Form sent with:\\n"+L.join("\\n"):"Form sent, but no field has a name, so no data would be sent.")});` +
  // The checks. While they run, nothing they print or break is reported, and what they touch does not start them again.
  `function check(){if(!tests)return;var r;checking=true;try{r=tests.map(function(t){try{return !!(new Function("return ("+t+")")())}catch(x){return false}})}finally{checking=false}if(mo)mo.takeRecords();send({type:"checks",results:r})}` +
  `function later(){if(!tests||timer)return;timer=setTimeout(function(){timer=0;check()},150)}` +
  `window.addEventListener("message",function(e){var d=e.data;if(!d||d.tc!==T||d.type!=="run-checks")return;tests=d.tests;check()});` +
  `function watch(){if(window.MutationObserver){mo=new MutationObserver(later);mo.observe(document.documentElement,{subtree:true,childList:true,attributes:true,characterData:true})}["click","input","change","keyup","submit"].forEach(function(n){window.addEventListener(n,later,true)})}` +
  `function size(){var e=document.documentElement;if(!e)return;var h=Math.ceil(e.getBoundingClientRect().height);if(h&&h!==size.h){size.h=h;send({type:"size",height:h})}}` +
  `function ready(){send({type:"ready"});size();watch();if(window.ResizeObserver)new ResizeObserver(size).observe(document.documentElement)}if(document.readyState==="complete")ready();else window.addEventListener("load",ready)})();`;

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

  // Scripts written in the HTML file itself get the same guard.
  html = html.replace(/(<script\b(?![^>]*\b(?:src|data-file)\s*=)(?![^>]*\btype\s*=\s*["']?(?!text\/javascript|module)[^"'\s>]+)[^>]*>)([\s\S]*?)(<\/script>)/gi, (_all, open: string, code: string, close: string) => open + guardLoops(code) + close);

  // Sample images that come with the site: images/bird.svg and so on.
  html = html
    .replace(/(\b(?:src|href|poster)\s*=\s*["'])(?:\.\/)?images\//gi, `$1${options.assetBase}images/`)
    .replace(/(url\(\s*["']?)(?:\.\/)?images\//gi, `$1${options.assetBase}images/`);

  // The helper is one line that goes on a line that is already there, so it moves no line of the page.
  const helper = `<script data-tc-helper>${helperSource(options.token, options.run ?? 0, placedFiles(html))}</script>`;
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
