import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cleanSaved, loadBox, saveBox, type Saved } from "../lib/box";
import type { Check, Files } from "../lib/lesson";
import { SANDBOX, buildPreview, newToken, sandboxBase } from "../lib/preview";
import { registerPreview, type Answer, type PreviewState } from "../lib/report";

export interface ConsoleEntry {
  level: "log" | "info" | "warn" | "error";
  text: string;
}

interface Props {
  files: Files;
  title: string;
  /** Wait this long after the last change before loading the page again. */
  delay?: number;
  checks?: Check[];
  onChecks?: (results: boolean[]) => void;
  onConsole?: (entries: ConsoleEntry[]) => void;
  /** Reports the height of the page inside, so a frame can grow to fit. */
  onHeight?: (height: number) => void;
  /** true: the page was asked for its check results and does not answer, so the boxes may be old. */
  onSilent?: (silent: boolean) => void;
  lazy?: boolean;
  /** Under this name, what the page saves with localStorage is kept on this device. Without it: until you leave the page. */
  storageKey?: string;
  /** Change this number to load the page again without a change in the code. */
  reload?: number;
}

/** One version of the code, as the page you see and (when there are checks) as the copy the checks run in. */
interface Version {
  run: number;
  page: string;
  tester: string | null;
}

/** How often the checks are asked again. */
const ASK_AGAIN_MS = 2000;
/** A new version takes the place of the old one when it says it is ready, or after this long. */
const SWAP_AFTER_MS = 2500;
/** No answer after this long and two questions: something is wrong. */
const QUIET_MS = 4000;
/** After this many questions to one tester, it is asked every six seconds, and no longer every two. */
const SLOW_AFTER = 5;
/** After this many questions (about ten minutes), a version gets a new, clean tester. */
const RENEW_AFTER = 100;

/** Does a check do something to the page (press, type, add, remove), or does it only look? */
const ACTS = /\.click\(|dispatchEvent\(|requestSubmit\(|\.remove\(|\.push\(|\.splice\(|\.length\s*=\s*0|\.(value|checked|textContent)\s*=[^=]|\b(render|tick)\(\)|\b(seconds|timer)\s*=[^=]|localStorage/;

/**
 * Where the testers live: one place for the whole site, fixed in the top left corner of the window, behind
 * everything and under a cover of its own. A tester must be there and not inside the workbench: a browser
 * does not lay out a frame that is hidden or outside the window, and then every size a check measures is 0.
 * The workbench is hidden at times (on a narrow screen while you read the lesson, or with "Bigger code").
 */
const testerHost = (): HTMLElement => {
  let host = document.getElementById("tc-testers");
  if (!host) {
    host = document.createElement("div");
    host.id = "tc-testers";
    host.setAttribute("aria-hidden", "true");
    document.body.appendChild(host);
  }
  return host;
};

/**
 * Runs the files in sandboxed frames and reports what happens inside.
 *
 * Every version of the code gets a NEW frame. Nothing is ever loaded into a frame a second time.
 *
 *   - The new version loads behind the one you see, at the same scroll position, and takes its
 *     place when it is ready. So the result does not blink, and it stays where you scrolled to.
 *   - A frame that was just made has no layout for a moment: every size in it is 0. A page says
 *     "ready" and answers checks only when it is laid out (see laid() in previewHelper.ts).
 *   - The checks of a lesson run in a second copy of the page that nobody sees (the tester).
 *     A check may click and type there without touching your page. The tester is as big as the
 *     result, and it is always laid out, also while the workbench is hidden.
 *   - A frame holds exactly one version. A message is only used when it comes from the frame of
 *     the newest version, so an old result can never get into the boxes.
 *   - The tester is asked when it says it is ready, when its frame has loaded, and every two
 *     seconds. If it does not answer, it is made again once. After that the lesson page is told,
 *     so that it can say so and not show old boxes as if they were new.
 */
export function Preview({ files, title, delay = 350, checks, onChecks, onConsole, onHeight, onSilent, lazy, storageKey, reload = 0 }: Props) {
  const token = useMemo(newToken, []);
  const [entry, setEntry] = useState<string | undefined>(undefined);
  const checkKey = checks?.map((c) => c.test).join("\n") ?? "";
  const latest = useRef({ checks, onChecks, onConsole, onHeight, onSilent, files, entry, storageKey });
  latest.current = { checks, onChecks, onConsole, onHeight, onSilent, files, entry, storageKey };

  const run = useRef(0);
  /** Where each file of the page was scrolled to. */
  const scroll = useRef<Record<string, [number, number]>>({});
  /** What the page saved: [localStorage, sessionStorage]. */
  const saved = useRef<[Saved, Saved] | null>(null);
  if (saved.current === null) saved.current = [storageKey ? loadBox(storageKey) : {}, {}];

  const make = (n: number): Version => {
    const now = latest.current;
    const common = { token, entry: now.entry, assetBase: sandboxBase(), run: n };
    return {
      run: n,
      page: buildPreview(now.files, { ...common, mode: "page", scroll: scroll.current[now.entry ?? ""] ?? [0, 0], storage: saved.current ?? [{}, {}] }),
      tester: now.checks?.length ? buildPreview(now.files, { ...common, mode: "tester" }) : null,
    };
  };

  const [view, setView] = useState<{ shown: Version; next: Version | null; attempt: number }>(() => ({ shown: make(0), next: null, attempt: 0 }));
  const viewNow = useRef(view);
  viewNow.current = view;
  const newest = view.next ?? view.shown;
  const testerKey = newest.tester ? `t${newest.run}.${view.attempt}` : "";

  /** The frames by name: "p3" is the page of version 3, "t3.0" its tester. */
  const frames = useRef(new Map<string, HTMLIFrameElement>());
  const hold = (key: string) => (element: HTMLIFrameElement | null) => {
    if (element) frames.current.set(key, element);
    else frames.current.delete(key);
  };

  // The tester is as big as the result. While the result is hidden it keeps the size the result had last.
  const box = useRef<HTMLDivElement>(null);
  const host = useMemo(testerHost, []);
  const [size, setSize] = useState<[number, number]>(() => [Math.min(window.innerWidth, 900), 500]);
  useEffect(() => {
    const element = box.current;
    if (!element || !window.ResizeObserver) return;
    const read = () => {
      const w = element.clientWidth;
      const h = element.clientHeight;
      if (w > 0 && h > 0) setSize((old) => (old[0] === w && old[1] === h ? old : [w, h]));
    };
    read();
    const observer = new ResizeObserver(read);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const first = useRef(true);
  const entries = useRef<ConsoleEntry[]>([]);
  /** The last results that were passed on, as text, to pass on only what changed. */
  const passedOn = useRef("");
  const silent = useRef(false);
  const askId = useRef(0);
  const waiting = useRef(new Map<number, (answer: Answer) => void>());
  /** For the frame that answers for the newest version: when it was made, and how often it was asked. */
  const tester = useRef({ born: Date.now(), asks: 0 });
  /** Was that frame made again already, because it did not answer? */
  const retried = useRef(false);
  const ticks = useRef(0);
  /** Counted for a report (see report.ts). */
  const seen = useRef({
    builds: 0,
    swaps: 0,
    asks: 0,
    answers: 0,
    lastAsk: 0,
    lastAnswer: 0,
    answeredRun: null as number | null,
    /** The newest version that answered while it was laid out, so that its sizes were real. */
    measuredRun: null as number | null,
    lastResults: "",
    rejected: { token: 0, source: 0, run: 0 },
    events: [] as string[],
  });
  const log = (text: string) => {
    const list = seen.current.events;
    list.push(`${new Date().toISOString().slice(11, 23)} ${text}`);
    if (list.length > 40) list.shift();
  };

  // A change in the code: build a new version after a short pause.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const timer = setTimeout(() => {
      run.current += 1;
      entries.current = [];
      latest.current.onConsole?.([]);
      tester.current = { born: Date.now(), asks: 0 };
      retried.current = false;
      seen.current.builds += 1;
      log(`version ${run.current} is built`);
      const version = make(run.current);
      setView((old) => ({ shown: old.shown, next: version, attempt: 0 }));
    }, delay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files, entry, delay, token, reload, checkKey]);

  /** The new version takes the place of the one on the screen. */
  const promote = (n: number, why: string) => {
    const now = viewNow.current;
    if (!now.next || now.next.run !== n) return;
    seen.current.swaps += 1;
    log(`version ${n} is shown (${why})`);
    setView((old) => (old.next && old.next.run === n ? { ...old, shown: old.next, next: null } : old));
  };

  // A page that never finishes loading still gets shown.
  const nextRun = view.next?.run;
  useEffect(() => {
    if (nextRun === undefined) return;
    const timer = setTimeout(() => promote(nextRun, "it took long to load"), SWAP_AFTER_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nextRun]);

  /** The frame that answers checks: the tester of the newest version, or the page itself when there is no tester. */
  const answerKey = () => {
    const now = viewNow.current;
    const top = now.next ?? now.shown;
    return top.tester ? `t${top.run}.${now.attempt}` : `p${top.run}`;
  };

  const post = (type: "run-checks" | "probe", tests: string[]): number => {
    const target = frames.current.get(answerKey())?.contentWindow;
    if (!target) return 0;
    askId.current += 1;
    target.postMessage({ tc: token, type, tests, ask: askId.current }, "*");
    return askId.current;
  };

  /** Asks for the results of the checks of the lesson. The answer is a "checks" message. */
  const askForChecks = () => {
    const list = latest.current.checks;
    if (!list || !list.length) return;
    if (!post("run-checks", list.map((c) => c.test))) return;
    seen.current.asks += 1;
    seen.current.lastAsk = Date.now();
    tester.current.asks += 1;
  };

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { tc?: unknown; type?: string; run?: number; ask?: number; [k: string]: unknown } | null;
      if (!data || typeof data !== "object" || typeof data.tc !== "string") return;
      let key = "";
      frames.current.forEach((element, name) => {
        if (element.contentWindow === event.source) key = name;
      });
      if (!key) {
        // Not from one of the frames of this preview. With the right token that should never happen.
        if (data.tc === token) {
          seen.current.rejected.source += 1;
          log(`a "${data.type}" message with the right token came from an unknown window`);
        }
        return;
      }
      if (data.tc !== token) {
        seen.current.rejected.token += 1;
        return;
      }
      const n = Number(key.slice(1).split(".")[0]);
      if (data.run !== n) {
        seen.current.rejected.run += 1;
        log(`frame ${key} sent a "${data.type}" message for version ${String(data.run)}`);
        return;
      }
      const now = viewNow.current;

      // Answers to questions, from the frame that is asked.
      if (data.type === "checks" || data.type === "probe") {
        const values = (data.type === "checks" ? data.results : data.values) as (string | boolean)[];
        if (!Array.isArray(values)) return;
        const errors = Array.isArray(data.errors) ? (data.errors as string[]) : [];
        const waiter = typeof data.ask === "number" ? waiting.current.get(data.ask) : undefined;
        if (waiter) waiter({ answered: true, ms: 0, values, errors, laid: data.laid !== false });
        if (data.type === "probe" || n !== run.current) return;
        // Answers count from the frame that is asked. One more case: the page you see, when the tester could
        // not measure (see below) and the page itself could.
        const fromPage = key === `p${n}` && key !== answerKey();
        if (key !== answerKey() && !(fromPage && data.laid !== false)) return;
        const text = values.map((r) => (r ? 1 : 0)).join("");
        seen.current.answers += 1;
        seen.current.lastAnswer = Date.now();
        // An answer from a page that was not laid out (hidden, or made a moment ago) may have measured zeros.
        // It is used only as long as there is no answer with real sizes for this version.
        if (data.laid === false) {
          if (seen.current.measuredRun === n) return;
          log(`version ${n} answered ${text} without a layout`);
          // The tester has no layout, which should not happen. If the checks only look and press nothing,
          // the page you see can answer them just as well, and it may have a layout. Ask it too.
          const list = latest.current.checks ?? [];
          const page = frames.current.get(`p${n}`)?.contentWindow;
          if (page && list.length && !list.some((c) => ACTS.test(c.test))) {
            askId.current += 1;
            page.postMessage({ tc: token, type: "run-checks", tests: list.map((c) => c.test), ask: askId.current }, "*");
          }
        } else {
          if (fromPage) log(`version ${n}: the page itself answered ${text}, because its tester had no layout`);
          seen.current.measuredRun = n;
        }
        seen.current.answeredRun = n;
        seen.current.lastResults = text;
        if (silent.current) {
          silent.current = false;
          latest.current.onSilent?.(false);
          log("the page answers again");
        }
        if (`${n}:${text}` === passedOn.current) return;
        passedOn.current = `${n}:${text}`;
        log(`version ${n} answered ${text}`);
        latest.current.onChecks?.(values.map(Boolean));
        return;
      }

      if (key[0] === "t") {
        if (data.type === "ready" && key === answerKey()) askForChecks();
        return;
      }

      // From here on: a page you can see, or the one that is loading behind it.
      const isShown = n === now.shown.run;
      const isNewest = n === run.current;
      if (data.type === "ready") {
        promote(n, "it is ready");
        if (isNewest && key === answerKey()) askForChecks();
      } else if (data.type === "console") {
        // The page inside stops at 300 lines and says so in one more line.
        if (isNewest && entries.current.length < 320) {
          entries.current = [...entries.current, { level: data.level as ConsoleEntry["level"], text: String(data.text) }];
          latest.current.onConsole?.(entries.current);
        }
      } else if (data.type === "size") {
        if (isNewest && typeof data.height === "number") latest.current.onHeight?.(data.height);
      } else if (data.type === "scroll") {
        if (!isShown) return;
        const place: [number, number] = [Number(data.x) || 0, Number(data.y) || 0];
        scroll.current[latest.current.entry ?? ""] = place;
        // A version that is loading right now was built with the old place. Tell it the new one.
        if (now.next) frames.current.get(`p${now.next.run}`)?.contentWindow?.postMessage({ tc: token, type: "scroll-to", x: place[0], y: place[1] }, "*");
      } else if (data.type === "storage") {
        if (!saved.current) return;
        const clean = cleanSaved(data.data);
        if (data.kind === "session") saved.current[1] = clean;
        else {
          saved.current[0] = clean;
          if (latest.current.storageKey) saveBox(latest.current.storageKey, clean);
        }
      } else if (data.type === "navigate") {
        if (!isShown) return;
        const target = String(data.href).replace(/^\.\//, "").split(/[?#]/)[0];
        if (target in latest.current.files) setEntry(target);
        else {
          entries.current = [...entries.current, { level: "warn", text: `The link goes to "${String(data.href)}", but there is no file with that name here.` }];
          latest.current.onConsole?.(entries.current);
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  // The safety net: ask again every two seconds, and when you come back to this tab.
  useEffect(() => {
    if (!checkKey) return;
    const ask = (always: boolean) => {
      if (document.visibilityState !== "visible") return;
      const quiet = seen.current.answeredRun !== run.current;
      const asks = tester.current.asks;
      if (quiet && asks >= 2 && Date.now() - tester.current.born > QUIET_MS) {
        if (!retried.current) {
          // Asked twice, no answer: make the frame that answers again, once.
          retried.current = true;
          log(`version ${run.current} does not answer: its frame is made again`);
          tester.current = { born: Date.now(), asks: 0 };
          setView((old) => ({ ...old, attempt: old.attempt + 1 }));
          return;
        }
        if (!silent.current) {
          silent.current = true;
          log(`version ${run.current} still does not answer`);
          latest.current.onSilent?.(true);
        }
      }
      // A check may press buttons in the tester, and what that adds stays there. So a version that has
      // answered a few times is asked less often, and after a long time it gets a clean tester.
      ticks.current += 1;
      if (!quiet && !always && asks >= SLOW_AFTER && ticks.current % 3 !== 0) return;
      if (!quiet && asks >= RENEW_AFTER) {
        log(`version ${run.current} gets a clean tester`);
        tester.current = { born: Date.now(), asks: 0 };
        setView((old) => ({ ...old, attempt: old.attempt + 1 }));
        return;
      }
      askForChecks();
    };
    const onTick = () => ask(false);
    const onShow = () => ask(true);
    const timer = setInterval(onTick, ASK_AGAIN_MS);
    document.addEventListener("visibilitychange", onShow);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onShow);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkKey]);

  // A preview with checks can be questioned for a report.
  useEffect(() => {
    if (!checkKey) return;
    return registerPreview({
      state: (): PreviewState => {
        const now = viewNow.current;
        const s = seen.current;
        const time = Date.now();
        return {
          title,
          run: run.current,
          shownRun: now.shown.run,
          nextRun: now.next ? now.next.run : null,
          tester: !!(now.next ?? now.shown).tester,
          attempt: now.attempt,
          builds: s.builds,
          swaps: s.swaps,
          asks: s.asks,
          answers: s.answers,
          sinceAsk: s.lastAsk ? time - s.lastAsk : null,
          sinceAnswer: s.lastAnswer ? time - s.lastAnswer : null,
          answeredRun: s.answeredRun,
          lastResults: s.lastResults,
          rejected: { ...s.rejected },
          silent: silent.current,
          frames: Array.from(frames.current.keys()),
          events: [...s.events],
        };
      },
      ask: (tests, strings, wait) =>
        new Promise<Answer>((resolve) => {
          const started = performance.now();
          const id = post(strings ? "probe" : "run-checks", tests);
          const done = (answer: Answer) => {
            waiting.current.delete(id);
            clearTimeout(timer);
            resolve({ ...answer, ms: Math.round(performance.now() - started) });
          };
          const timer = setTimeout(() => done({ answered: false, ms: 0, values: [], errors: [] }), wait);
          if (id) waiting.current.set(id, done);
          else done({ answered: false, ms: 0, values: [], errors: [] });
        }),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkKey]);

  // The frames stay in this order, and every frame has its own key. So a frame is made and taken away, but never moved: a frame that is moved loads again.
  return (
    <div className="preview" ref={box}>
      {newest.tester
        ? createPortal(
            <div className="tester" style={{ width: size[0], height: size[1] }}>
              <iframe key={testerKey} ref={hold(testerKey)} title="A copy of the result, for the checks" tabIndex={-1} sandbox={SANDBOX} srcDoc={newest.tester} onLoad={askForChecks} />
              <div className="tester__cover" />
            </div>,
            host,
          )
        : null}
      <iframe
        key={`p${view.shown.run}`}
        ref={hold(`p${view.shown.run}`)}
        className="preview__page"
        data-role="shown"
        title={title}
        sandbox={SANDBOX}
        srcDoc={view.shown.page}
        loading={lazy ? "lazy" : undefined}
        onLoad={newest.tester ? undefined : askForChecks}
      />
      {view.next ? (
        <iframe
          key={`p${view.next.run}`}
          ref={hold(`p${view.next.run}`)}
          className="preview__page"
          data-role="next"
          title={title}
          aria-hidden="true"
          tabIndex={-1}
          sandbox={SANDBOX}
          srcDoc={view.next.page}
          loading={lazy ? "lazy" : undefined}
        />
      ) : null}
    </div>
  );
}
