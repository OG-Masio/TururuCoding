/**
 * The small script that is added to every page that runs in a preview frame.
 *
 * It is written here in a readable way and put into the page as ONE line, on a line that is
 * already there. So it moves no line of the page, and an error can still name the right line.
 * Rules for the code below, because the lines are joined with a space:
 *   - every statement ends with a semicolon
 *   - no comment after code on the same line (a whole line that starts with // is fine)
 *   - no backtick and no dollar sign followed by a curly bracket
 *
 * A page runs in one of two modes.
 *
 *   "page"    the page you see. It reports what it prints, its errors, its height, where it is
 *             scrolled to and what it saved in localStorage.
 *   "tester"  a second copy of the same page that nobody sees. The checks of a lesson run there.
 *             A check may press a button or fill in a field: that never touches the page you see.
 *             The tester starts with empty storage, prints nothing and opens nothing.
 *
 * What the lesson page puts in:
 *   T   marks every message, so the lesson page knows it comes from its own preview
 *   R   the number of this version of the page
 *   M   the mode, "page" or "tester"
 *   F   the files that were put into the page, to tell an error where it happened
 *   S   where the page was scrolled to before it was loaded again
 *   B   what the page had saved in localStorage and sessionStorage
 */
import type { PlacedFile } from "./preview";

export interface HelperOptions {
  token: string;
  run: number;
  mode: "page" | "tester";
  placed: PlacedFile[];
  scroll: [number, number];
  storage: [Record<string, string>, Record<string, string>];
}

const BODY = String.raw`
var P = window.parent, TESTER = M === "tester";
function send(m) { m.tc = T; m.run = R; m.mode = M; try { P.postMessage(m, "*"); } catch (e) {} }

// Turns a printed value into text. NaN, Infinity and undefined print as themselves, also inside
// an array or an object: JSON alone would turn them into null, or leave them out.
function show(v) {
  if (typeof v === "string") { return v; }
  if (v instanceof Error) { return v.name + ": " + v.message; }
  if (v instanceof Element) { var h = v.outerHTML; return h.length > 200 ? h.slice(0, 200) + "…" : h; }
  if (typeof v === "function") { return "function " + (v.name || "") + "()"; }
  if (v === null || typeof v !== "object") { return String(v); }
  try {
    var s = JSON.stringify(v, function (k, x) {
      if (typeof x === "number" && !isFinite(x)) { return "\u0001" + x + "\u0001"; }
      if (x === undefined) { return "\u0001undefined\u0001"; }
      if (typeof x === "function") { return "\u0001function " + (x.name || "") + "()\u0001"; }
      if (typeof x === "bigint") { return "\u0001" + x + "n\u0001"; }
      return x;
    }, 1);
    return s === undefined ? String(v) : s.replace(/"\\u0001(.*?)\\u0001"/g, "$1").replace(/\n\s*/g, " ");
  } catch (e) { return String(v); }
}

var logs = [], checking = false;
function give(n, f) { try { Object.defineProperty(window, n, { value: f, configurable: true, writable: true }); } catch (e) {} }

// For the checks of a lesson: what the page printed, the code as it was typed, and the CSS rules of the page's own style sheets.
give("printed", function () { return logs.slice(0, 300); });
give("source", function () {
  return [].map.call(document.querySelectorAll("script[data-file],style[data-file]"), function (s) { return s.getAttribute("data-code") || s.textContent; }).join("\n");
});
give("ownRules", function () {
  var out = [];
  [].forEach.call(document.querySelectorAll("style[data-file],style[data-own]"), function (s) {
    try { [].push.apply(out, s.sheet ? s.sheet.cssRules : []); } catch (e) {}
  });
  return out;
});

// Browsers do not all write a computed value with the same word. Chrome 158 reads a computed "flex-end" as
// "flow-end": a new name for the same thing. A check that compares the text with 'flex-end' would then fail
// on correct code. So while checks run, a computed keyword that is not one of the quoted texts of the checks
// is compared in the browser's own words: if one of those texts, set as the value of the same property,
// computes to exactly what the element has, the check gets that text. Only keywords: sizes and colors stay as they are.
var realStyle = window.getComputedStyle, quoted = [], known = {}, WORDS = /^[a-z][a-z-]*( [a-z][a-z-]*)*$/;
function dashed(p) { return p.replace(/[A-Z]/g, function (c) { return "-" + c.toLowerCase(); }); }
function texts(list) {
  var out = [];
  list.forEach(function (t) {
    String(t).replace(/'([^'\\]*)'|"([^"\\]*)"/g, function (m, a, b) {
      var w = a !== undefined ? a : b;
      if (w && WORDS.test(w) && out.indexOf(w) < 0) { out.push(w); }
      return m;
    });
  });
  return out;
}
function inWords(prop, got) {
  if (typeof got !== "string" || quoted.indexOf(got) >= 0 || !WORDS.test(got)) { return got; }
  var key = prop + " " + got;
  if (Object.prototype.hasOwnProperty.call(known, key)) { return known[key] || got; }
  var found = "", p = document.createElement("tc-words");
  try {
    document.documentElement.appendChild(p);
    for (var i = 0; i < quoted.length && !found; i++) {
      p.style.cssText = "";
      p.style.setProperty(prop, quoted[i]);
      if (p.style.getPropertyValue(prop) && realStyle.call(window, p).getPropertyValue(prop) === got) { found = quoted[i]; }
    }
  } catch (e) {}
  p.remove();
  known[key] = found;
  return found || got;
}
window.getComputedStyle = function (el, pseudo) {
  var cs = realStyle.call(window, el, pseudo);
  if (!checking || typeof Proxy !== "function") { return cs; }
  return new Proxy(cs, {
    get: function (t, k) {
      if (k === "getPropertyValue") { return function (name) { return inWords(String(name), t.getPropertyValue(name)); }; }
      var v = t[k];
      if (typeof v === "function") { return v.bind(t); }
      return typeof k === "string" && typeof v === "string" ? inWords(dashed(k), v) : v;
    }
  });
};
// For a report: the computed value exactly as this browser writes it.
give("rawStyle", function (el, prop) {
  if (typeof el === "string") { el = document.querySelector(el); }
  return el ? realStyle.call(window, el).getPropertyValue(prop) : "";
});

// The frame is closed off from this site, so the browser gives it no localStorage. It gets its own:
// it works the same way, and the lesson page keeps what the page you see saved.
function box(seed, kind) {
  var d = {}, k;
  for (k in seed) { if (Object.prototype.hasOwnProperty.call(seed, k)) { d[k] = String(seed[k]); } }
  function has(key) { return Object.prototype.hasOwnProperty.call(d, key); }
  function changed() { if (!TESTER) { send({ type: "storage", kind: kind, data: d }); } }
  var api = {
    getItem: function (key) { key = String(key); return has(key) ? d[key] : null; },
    setItem: function (key, value) { d[String(key)] = String(value); changed(); },
    removeItem: function (key) { delete d[String(key)]; changed(); },
    clear: function () { d = {}; changed(); },
    key: function (i) { var keys = Object.keys(d); return i >= 0 && i < keys.length ? keys[i] : null; }
  };
  Object.defineProperty(api, "length", { configurable: true, get: function () { return Object.keys(d).length; } });
  if (typeof Proxy !== "function") { return api; }
  return new Proxy(api, {
    get: function (t, key) { if (typeof key !== "string" || key in t) { return t[key]; } return has(key) ? d[key] : undefined; },
    set: function (t, key, value) { t.setItem(key, value); return true; },
    deleteProperty: function (t, key) { t.removeItem(key); return true; },
    has: function (t, key) { return key in t || has(key); },
    ownKeys: function () { return Object.keys(d); },
    getOwnPropertyDescriptor: function (t, key) { return typeof key === "string" && has(key) ? { value: d[key], writable: true, enumerable: true, configurable: true } : undefined; }
  });
}
function put(name, value) { try { Object.defineProperty(window, name, { configurable: true, get: function () { return value; } }); } catch (e) {} }
put("localStorage", box(TESTER ? {} : B[0], "local"));
put("sessionStorage", box(TESTER ? {} : B[1], "session"));

// A loop that never stops would freeze the tab. Every loop asks __tcLoop() first (see loopGuard.ts). After two seconds in one go, it throws.
var ln = 0, lt = Date.now();
setInterval(function () { ln = 0; lt = Date.now(); }, 300);
give("__tcLoop", function () {
  if (++ln % 500 === 0 && Date.now() - lt > 2000) {
    ln = 0; lt = Date.now();
    var x = new Error("This loop does not stop. Look at its condition: it never becomes false.");
    x.tcLoop = 1;
    throw x;
  }
  return true;
});
// The line this helper is on. An error that the guard throws is reported at the line of the loop, which is the next step in its trail.
var HL = (function () { try { throw new Error("x"); } catch (x) { var q = /:(\d+):\d+\)?\s*$/.exec(String(x.stack).split("\n")[1] || ""); return q ? +q[1] : 0; } })();
function loopLine(x, n) {
  var m = String(x.stack || "").split("\n");
  for (var i = 1; i < m.length; i++) { var q = /:(\d+):\d+\)?\s*$/.exec(m[i]); if (q && +q[1] !== HL) { return +q[1]; } }
  return n;
}

// More than 300 lines are not shown: a long loop must not flood the lesson page.
["log", "info", "warn", "error", "debug"].forEach(function (k) {
  var o = console[k];
  console[k] = function () {
    var a = [].slice.call(arguments);
    if (!checking) {
      if (logs.length < 300) {
        var t = a.map(show).join(" ");
        logs.push(t);
        if (!TESTER) { send({ type: "console", level: k === "debug" ? "log" : k, text: t }); }
      } else if (logs.length === 300) {
        logs.push("");
        if (!TESTER) { send({ type: "console", level: "warn", text: "More than 300 lines. The rest is not shown." }); }
      }
    }
    if (o && !TESTER) { o.apply(console, a); }
  };
});

// "line 12 of the page" becomes "script.js, line 3", or the line of the HTML file.
function where(n) {
  if (!n) { return ""; }
  var x = 0;
  for (var i = 0; i < F.length; i++) {
    var f = F[i];
    if (n >= f[1] && n <= f[2]) { return " (" + f[0] + ", line " + (n - f[1] + 1) + ")"; }
    if (n > f[2]) { x += f[3]; }
  }
  return " (line " + (n - x) + ")";
}
window.addEventListener("error", function (e) {
  if (TESTER) { return; }
  if (e.target && e.target !== window && e.target.tagName) {
    var t = e.target;
    send({ type: "console", level: "error", text: "Could not load " + t.tagName.toLowerCase() + ": " + (t.getAttribute("src") || t.getAttribute("href") || "") });
    return;
  }
  if (checking) { return; }
  send({ type: "console", level: "error", text: (e.message || "Error") + where(e.error && e.error.tcLoop ? loopLine(e.error, e.lineno) : e.lineno) });
}, true);
window.addEventListener("unhandledrejection", function (e) { if (!TESTER) { send({ type: "console", level: "error", text: "Uncaught (in promise) " + show(e.reason) }); } });

// A yellow note at the bottom of the page you see, for things a real browser would do with another page.
function note(t) {
  if (TESTER) { return; }
  var d = document.getElementById("tc-note");
  if (!d) {
    d = document.createElement("div");
    d.id = "tc-note";
    d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;padding:8px 12px;font:14px/1.4 system-ui,sans-serif;color:#16243a;background:#ffe24d;border:2px solid #16243a;border-radius:3px;white-space:pre-wrap";
    (document.body || document.documentElement).appendChild(d);
  }
  d.textContent = t;
  clearTimeout(note.t);
  note.t = setTimeout(function () { d.remove(); }, 6000);
}

// Links and forms must not replace the preview with another site.
document.addEventListener("click", function (e) {
  var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
  if (!a || e.defaultPrevented) { return; }
  var h = a.getAttribute("href") || "";
  e.preventDefault();
  if (TESTER) { return; }
  if (h.charAt(0) === "#") {
    var el = h.length > 1 ? document.getElementById(decodeURIComponent(h.slice(1))) : document.documentElement;
    if (el) { el.scrollIntoView({ behavior: "smooth" }); } else { note("No element has the id \"" + h.slice(1) + "\"."); }
    return;
  }
  if (/^(mailto:|tel:)/i.test(h)) { note("This link would open: " + h); return; }
  if (/^(https?:)?\/\//i.test(h)) { window.open(a.href, "_blank", "noopener"); return; }
  send({ type: "navigate", href: h });
});
window.addEventListener("submit", function (e) {
  if (e.defaultPrevented) { return; }
  e.preventDefault();
  var f = e.target, L = [];
  try { new FormData(f).forEach(function (v, k) { L.push(k + " = " + (typeof v === "string" ? v : "(file)")); }); } catch (x) {}
  note(L.length ? "Form sent with:\n" + L.join("\n") : "Form sent, but no field has a name, so no data would be sent.");
});

// A page in a frame must not pull the keyboard away from the editor while you type there. Its code may
// move the focus only after you clicked or typed in the page yourself. The copy for the checks never may.
var touched = false;
["pointerdown", "keydown", "touchstart"].forEach(function (n) {
  window.addEventListener(n, function (e) { if (e.isTrusted) { touched = true; } }, true);
});
var realFocus = HTMLElement.prototype.focus;
HTMLElement.prototype.focus = function () { if (!TESTER && touched) { return realFocus.apply(this, arguments); } };
var realWindowFocus = window.focus;
window.focus = function () { if (!TESTER && touched) { return realWindowFocus.apply(window, arguments); } };

// The copy that nobody sees must not open windows or stop to ask something.
if (TESTER) {
  window.alert = function () {};
  window.confirm = function () { return true; };
  window.prompt = function () { return ""; };
  window.open = function () { return null; };
  window.print = function () {};
}

// A frame that was just made is not laid out yet: for a moment every size in it is 0, a media query sees a
// screen that is 0 pixels wide, and scrolling does nothing. The same is true while the frame is hidden.
// laid() tells if sizes can be trusted right now. It measures a 1 pixel box that no style of the page can change.
var probe = null;
function laid() {
  var ok = false;
  try {
    if (!probe) {
      probe = document.createElement("tc-probe");
      probe.style.cssText = "all:initial!important;position:fixed!important;left:0!important;top:0!important;width:1px!important;height:1px!important;display:block!important;visibility:hidden!important;pointer-events:none!important";
    }
    document.documentElement.appendChild(probe);
    ok = window.innerWidth > 0 && probe.getBoundingClientRect().width > 0;
    probe.remove();
  } catch (e) {}
  return ok;
}
// Runs fn as soon as the page is laid out, and after this many milliseconds at the latest.
function whenLaid(fn, wait) {
  var until = Date.now() + wait;
  (function step() { if (laid() || Date.now() > until) { fn(); } else { setTimeout(step, 20); } })();
}

// Where the page was scrolled to. A page that is loaded again goes back there, so you keep looking at the same part.
var own = null, st = 0;
function back(always) {
  if (TESTER || (!always && !S[0] && !S[1])) { return; }
  try { window.scrollTo({ left: S[0], top: S[1], behavior: "instant" }); } catch (e) { window.scrollTo(S[0], S[1]); }
  own = [Math.round(window.scrollX), Math.round(window.scrollY)];
}
function tell() {
  st = 0;
  var x = Math.round(window.scrollX), y = Math.round(window.scrollY);
  // Not moved since this helper put the page there: nothing new to report. The lesson page keeps the place it asked for.
  if (own && x === own[0] && y === own[1]) { return; }
  own = null;
  send({ type: "scroll", x: x, y: y });
}
if (!TESTER) {
  document.addEventListener("DOMContentLoaded", function () { back(false); });
  window.addEventListener("scroll", function () { if (!st) { st = setTimeout(tell, 120); } }, { passive: true });
}

// Questions from the lesson page. While checks run, nothing they print or break is reported.
function answer(list, strings) {
  var out = [], errors = [];
  quoted = texts(list);
  known = {};
  checking = true;
  try {
    list.forEach(function (t) {
      try {
        var v = new Function("return (" + t + ")")();
        out.push(strings ? String(v) : !!v);
        errors.push("");
      } catch (x) {
        out.push(strings ? "" : false);
        errors.push(String((x && x.name ? x.name + ": " : "") + (x && x.message ? x.message : x)).slice(0, 300));
      }
    });
  } finally { checking = false; }
  return [out, errors];
}
window.addEventListener("message", function (e) {
  var d = e.data, r;
  if (!d || d.tc !== T) { return; }
  if ((d.type === "run-checks" || d.type === "probe") && d.tests) {
    // Not before the page is laid out: a check that measures something would get 0. "laid" tells the lesson page if it was.
    whenLaid(function () {
      var ok = laid();
      r = answer(d.tests, d.type === "probe");
      if (d.type === "probe") { send({ type: "probe", values: r[0], errors: r[1], ask: d.ask, laid: ok }); }
      else { send({ type: "checks", results: r[0], errors: r[1], ask: d.ask, laid: ok }); }
    }, 1500);
  }
  else if (d.type === "scroll-to") { S = [d.x || 0, d.y || 0]; back(true); }
});

function size() {
  var e = document.documentElement;
  if (!e) { return; }
  var h = Math.ceil(e.getBoundingClientRect().height);
  if (h && h !== size.h) { size.h = h; send({ type: "size", height: h }); }
}
function ready() {
  whenLaid(function () {
    back(false);
    send({ type: "ready", laid: laid() });
    if (!TESTER) { size(); if (window.ResizeObserver) { new ResizeObserver(size).observe(document.documentElement); } }
  }, 1500);
}
if (document.readyState === "complete") { ready(); } else { window.addEventListener("load", ready); }
`;

/** The readable code above as one line. */
const ONE_LINE = BODY.split("\n")
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("//"))
  .join(" ");

/** Text that is safe inside a script tag in an HTML page. */
const inScript = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/[\u2028\u2029]/g, (c) => "\\u" + c.charCodeAt(0).toString(16));

export const helperSource = (o: HelperOptions): string =>
  `(function(){var T=${inScript(o.token)},R=${o.run},M=${inScript(o.mode)},F=${inScript(o.placed.map((f) => [f.file, f.first, f.last, f.extra]))},` +
  `S=${inScript([Math.max(0, Math.round(o.scroll[0]) || 0), Math.max(0, Math.round(o.scroll[1]) || 0)])},B=${inScript(o.storage)};${ONE_LINE}})();`;
