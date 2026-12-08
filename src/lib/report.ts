/**
 * A report for when the check boxes of a lesson look wrong.
 *
 * It collects, as plain text: the version of the site, the browser, the code in the editor,
 * what the boxes show, what the result page answers when it is asked right now, and what
 * happened between the lesson page and the result page. Nothing personal is in it: no name,
 * no device key, no progress. It is only made when you press the button, and it only goes
 * where you paste it.
 */
import { releases } from "../../content/changelog";
import type { Check, Files } from "./lesson";
import { SANDBOX, buildPreview, newToken } from "./preview";

export interface Answer {
  answered: boolean;
  /** How long the answer took, in milliseconds. */
  ms: number;
  values: (string | boolean)[];
  errors: string[];
  /** Was the page laid out when it answered? If not, every size it measured was 0. */
  laid?: boolean;
}

export interface PreviewState {
  title: string;
  /** The number of the newest version of the page, and the versions that are in the frames. */
  run: number;
  shownRun: number;
  nextRun: number | null;
  tester: boolean;
  attempt: number;
  builds: number;
  swaps: number;
  asks: number;
  answers: number;
  /** Milliseconds since the last question and the last answer. null: never. */
  sinceAsk: number | null;
  sinceAnswer: number | null;
  answeredRun: number | null;
  lastResults: string;
  /** Messages that were not used, and why. */
  rejected: { token: number; source: number; run: number };
  silent: boolean;
  frames: string[];
  events: string[];
}

export interface PreviewApi {
  state(): PreviewState;
  /** Asks the page that answers the checks. strings: the values as text, and not only yes or no. */
  ask(tests: string[], strings: boolean, wait: number): Promise<Answer>;
}

const previews = new Set<PreviewApi>();

/** A preview that answers checks makes itself known here, so that a report can question it. */
export const registerPreview = (api: PreviewApi): (() => void) => {
  previews.add(api);
  return () => {
    previews.delete(api);
  };
};

const bits = (list: (string | boolean | null | undefined)[]) => list.map((x) => (x === true || x === "true" ? "1" : "0")).join("");

/** Facts about the page that answers, as text. */
const FACTS: [string, string][] = [
  ["ready state", "document.readyState"],
  ["elements", "document.querySelectorAll('*').length"],
  ["size of the page", "innerWidth + ' x ' + innerHeight + ', pixel ratio ' + devicePixelRatio"],
  ["style sheets", "document.styleSheets.length + ' in the page, ' + document.querySelectorAll('style[data-file],style[data-own]').length + ' of them from the editor, ' + ownRules().length + ' rules'"],
  ["scripts", "document.scripts.length + ' in the page, ' + document.querySelectorAll('script[data-file]').length + ' of them from the editor files'"],
  ["direct children of body", "[].map.call(document.body ? document.body.children : [], function (e) { return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\\s+/).join('.') : ''); }).join(' ')"],
  ["direct children of html", "[].map.call(document.documentElement.children, function (e) { return e.tagName.toLowerCase(); }).join(' ')"],
];

/** A small page of its own, with known code. If this one answers right, the browser and the site work together. */
const SELF_FILES: Files = {
  "index.html": '<!DOCTYPE html>\n<html>\n<head>\n<link rel="stylesheet" href="style.css">\n</head>\n<body>\n<div class="t"><b>a</b><b>b</b></div>\n</body>\n</html>\n',
  "style.css": ".t {\n  display: flex;\n  justify-content: flex-end;\n  align-items: flex-start;\n  gap: 20px;\n  padding: 24px;\n}\n",
};
/** The values of CSS properties that the checks of the course compare as words. A test keeps this list complete. */
export const SURVEY: [string, string[]][] = [
  ["display", ["block", "inline", "inline-block", "flex", "grid", "none"]],
  ["position", ["static", "relative", "absolute", "fixed", "sticky"]],
  ["flex-direction", ["row", "column"]],
  ["flex-wrap", ["wrap", "nowrap"]],
  ["justify-content", ["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"]],
  ["align-items", ["flex-start", "flex-end", "center", "stretch", "baseline"]],
  ["align-content", ["flex-start", "flex-end", "center", "space-between"]],
  ["align-self", ["flex-start", "flex-end", "center", "stretch"]],
  ["justify-items", ["start", "end", "center", "stretch"]],
  ["text-align", ["left", "right", "center"]],
  ["text-decoration-line", ["underline", "line-through", "none"]],
  ["text-transform", ["uppercase", "lowercase", "capitalize", "none"]],
  ["font-style", ["italic", "normal"]],
  ["border-top-style", ["solid", "dashed", "dotted", "none"]],
  ["outline-style", ["solid", "dashed", "none"]],
  ["border-collapse", ["collapse", "separate"]],
  ["box-sizing", ["border-box", "content-box"]],
  ["overflow-x", ["hidden", "auto", "scroll", "visible"]],
  ["cursor", ["pointer", "default"]],
  ["list-style-type", ["none", "disc", "decimal"]],
  ["object-fit", ["cover", "contain"]],
  ["visibility", ["hidden", "visible"]],
  ["grid-auto-flow", ["row", "column", "dense"]],
];

/** One expression for the test page: which of the values above this browser writes with another word. */
const OWN_WORDS = `(function () { var out = []; var p = document.createElement('div'); document.body.appendChild(p); ${JSON.stringify(SURVEY)}.forEach(function (x) { x[1].forEach(function (v) { p.style.cssText = ''; p.style.setProperty(x[0], v); if (!p.style.getPropertyValue(x[0])) { out.push(x[0] + ': ' + v + ' is not known here'); return; } var got = rawStyle(p, x[0]); if (got !== v) { out.push(x[0] + ': ' + v + ' reads as ' + got); } }); }); p.remove(); return out.join('; ') || 'none'; })()`;

/** [name, expression, the answer that is right]. Without a right answer, the line is only there to be read. */
const SELF_TESTS: [string, string, string | null][] = [
  ["display", "getComputedStyle(document.querySelector('.t')).display", "flex"],
  ["a check for justify-content: flex-end passes", "getComputedStyle(document.querySelector('.t')).justifyContent === 'flex-end'", "true"],
  ["a check for align-items: flex-start passes", "getComputedStyle(document.querySelector('.t')).alignItems === 'flex-start'", "true"],
  ["a check for another value fails", "getComputedStyle(document.querySelector('.t')).justifyContent === 'center' || getComputedStyle(document.querySelector('.t')).alignItems === 'flex-end'", "false"],
  ["column-gap", "getComputedStyle(document.querySelector('.t')).columnGap", "20px"],
  ["padding-left", "getComputedStyle(document.querySelector('.t')).paddingLeft", "24px"],
  ["rules from the editor", "ownRules().length", "1"],
  ["all style sheets can be read", "(function () { try { return [].every.call(document.styleSheets, function (s) { return s.cssRules.length >= 0; }); } catch (e) { return 'no: ' + e.message; } })()", "true"],
  ["elements in the body", "document.body.children.length", "1"],
  ["new Function works", "new Function('return 1 + 1')()", "2"],
  ["this browser's own word for flex-end", "rawStyle('.t', 'justify-content')", null],
  ["values this browser writes with another word", OWN_WORDS, null],
];

function selfTest(): Promise<string[]> {
  return new Promise((resolve) => {
    const token = newToken();
    const frame = document.createElement("iframe");
    const started = performance.now();
    let done = false;
    const lines: string[] = [];
    const finish = () => {
      if (done) return;
      done = true;
      window.removeEventListener("message", onMessage);
      frame.remove();
      resolve(lines);
    };
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { tc?: string; type?: string; values?: string[]; errors?: string[] } | null;
      if (!data || data.tc !== token) return;
      const from = event.source === frame.contentWindow ? "" : " (from another window than the frame!)";
      if (data.type === "ready") {
        lines.push(`a new page said "ready" after ${Math.round(performance.now() - started)} ms${from}`);
        frame.contentWindow?.postMessage({ tc: token, type: "probe", tests: SELF_TESTS.map((t) => t[1]), ask: 1 }, "*");
      } else if (data.type === "probe") {
        lines.push(`it answered after ${Math.round(performance.now() - started)} ms${from}`);
        SELF_TESTS.forEach(([name, , want], i) => {
          const got = data.errors?.[i] ? `ERROR ${data.errors[i]}` : String(data.values?.[i]);
          if (want === null) lines.push(`  note  ${name}: ${got}`);
          else lines.push(`  ${got === want ? "ok   " : "WRONG"} ${name}: ${got}${got === want ? "" : ` (expected ${want})`}`);
        });
        finish();
      }
    };
    window.addEventListener("message", onMessage);
    frame.setAttribute("sandbox", SANDBOX);
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = "position:fixed;left:-9999px;top:0;width:600px;height:400px;border:0";
    frame.srcdoc = buildPreview(SELF_FILES, { token, assetBase: "", run: 0, mode: "tester" });
    document.body.appendChild(frame);
    setTimeout(() => {
      if (!done) lines.push("NO ANSWER from a new page within 3 seconds");
      finish();
    }, 3000);
  });
}

const ago = (ms: number | null) => (ms === null ? "never" : `${(ms / 1000).toFixed(1)} s ago`);

export interface ReportInput {
  /** The checks of this page, and what the lesson page holds as their results. */
  checks: Check[];
  results: boolean[];
  files: Files;
  fileOrder: string[];
}

export async function buildReport(input: ReportInput): Promise<string> {
  const out: string[] = [];
  const version = releases[0]?.version ?? "?";
  out.push("TururuCoding report");
  out.push(`version: ${version}`);
  out.push(`time: ${new Date().toISOString()}`);
  out.push(`page: ${location.hash || "#/"}`);
  out.push(`browser: ${navigator.userAgent}`);
  out.push(`window: ${window.innerWidth} x ${window.innerHeight}, pixel ratio ${window.devicePixelRatio}, ${document.visibilityState}`);
  out.push("");

  const onScreen = Array.from(document.querySelectorAll(".checks:not(.checks--self) li")).map((li) => li.getAttribute("data-ok"));
  out.push(`boxes on the screen:  ${bits(onScreen)}`);
  out.push(`boxes in the page's memory: ${bits(input.checks.map((_, i) => input.results[i]))}`);

  const api = Array.from(previews).pop();
  let fresh: Answer | null = null;
  let facts: Answer | null = null;
  if (!api) out.push("no result frame that answers checks was found");
  else {
    fresh = await api.ask(input.checks.map((c) => c.test), false, 2000);
    facts = await api.ask(FACTS.map((f) => f[1]), true, 2000);
    out.push(`asked again just now:  ${fresh.answered ? `${bits(fresh.values)} (answer after ${fresh.ms} ms${fresh.laid === false ? ", the page was NOT laid out: sizes are 0" : ", the page was laid out"})` : `NO ANSWER within ${fresh.ms} ms`}`);
  }
  out.push("");
  out.push("the checks:");
  input.checks.forEach((check, i) => {
    const now = fresh?.answered ? (fresh.errors[i] ? `ERROR ${fresh.errors[i]}` : fresh.values[i] ? "yes" : "no") : "?";
    out.push(`  ${i + 1}. [${now}] ${check.label}`);
  });

  if (api) {
    const s = api.state();
    out.push("");
    out.push("the result frame:");
    out.push(`  newest version ${s.run}, on the screen ${s.shownRun}${s.nextRun === null ? "" : `, loading ${s.nextRun}`}; frames: ${s.frames.join(" ") || "none"}`);
    out.push(`  checks run in ${s.tester ? `a hidden copy (attempt ${s.attempt + 1})` : "the page itself"}`);
    out.push(`  built ${s.builds} times, swapped ${s.swaps} times`);
    out.push(`  asked ${s.asks} times (last ${ago(s.sinceAsk)}), answered ${s.answers} times (last ${ago(s.sinceAnswer)}, for version ${s.answeredRun ?? "none"}): ${s.lastResults || "nothing yet"}`);
    out.push(`  messages not used: wrong token ${s.rejected.token}, unknown window ${s.rejected.source}, wrong version ${s.rejected.run}`);
    out.push(`  marked as not answering: ${s.silent ? "YES" : "no"}`);
    if (facts?.answered) {
      out.push("  facts about the page that answers:");
      FACTS.forEach(([name], i) => out.push(`    ${name}: ${facts.errors[i] ? `ERROR ${facts.errors[i]}` : facts.values[i]}`));
    }
    out.push("  last events:");
    s.events.forEach((line) => out.push(`    ${line}`));
  }

  out.push("");
  out.push("self-test with a new, known page:");
  (await selfTest()).forEach((line) => out.push(`  ${line}`));

  for (const name of input.fileOrder) {
    out.push("");
    out.push(`----- ${name} -----`);
    out.push(input.files[name] ?? "");
  }
  out.push("----- end of the report -----");
  return out.join("\n");
}
