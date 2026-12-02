import { useEffect, useMemo, useRef, useState } from "react";
import type { Check, Files } from "../lib/lesson";
import { SANDBOX, buildPreview, newToken, sandboxBase } from "../lib/preview";

export interface ConsoleEntry {
  level: "log" | "info" | "warn" | "error";
  text: string;
}

interface Props {
  files: Files;
  title: string;
  /** Wait this long after the last change before reloading. */
  delay?: number;
  checks?: Check[];
  onChecks?: (results: boolean[]) => void;
  onConsole?: (entries: ConsoleEntry[]) => void;
  /** Reports the height of the page inside, so a frame can grow to fit. */
  onHeight?: (height: number) => void;
  lazy?: boolean;
}

/** How often the page inside is asked for its check results again, as a safety net. */
const ASK_AGAIN_MS = 2000;

/**
 * Runs the files in a sandboxed frame and reports what happens inside.
 *
 * About the checks. Every version of the page gets a number (`run`), and the page sends that
 * number back with everything it reports. Results are only shown when they come from the
 * version that is on the screen now, so an old result can never stay in the boxes.
 * The page is asked for its results at three moments that do not depend on each other:
 * when its helper says it is ready, when the frame has loaded, and every two seconds.
 * If one message gets lost, the next one repairs it.
 */
export function Preview({ files, title, delay = 350, checks, onChecks, onConsole, onHeight, lazy }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const token = useMemo(newToken, []);
  const [entry, setEntry] = useState<string | undefined>(undefined);
  const run = useRef(0);
  const [doc, setDoc] = useState(() => buildPreview(files, { token, assetBase: sandboxBase(), run: 0 }));
  const first = useRef(true);
  const entries = useRef<ConsoleEntry[]>([]);
  /** The last results that were passed on, as text, to pass on only what changed. */
  const shown = useRef("");
  const latest = useRef({ checks, onChecks, onConsole, onHeight, files });
  latest.current = { checks, onChecks, onConsole, onHeight, files };

  useEffect(() => {
    const build = () => {
      entries.current = [];
      latest.current.onConsole?.([]);
      run.current += 1;
      setDoc(buildPreview(files, { token, entry, assetBase: sandboxBase(), run: run.current }));
    };
    if (first.current) {
      first.current = false;
      return;
    }
    const timer = setTimeout(build, delay);
    return () => clearTimeout(timer);
  }, [files, entry, delay, token]);

  /** Asks the page inside to run the checks of the lesson. It answers with a "checks" message. */
  const askForChecks = () => {
    const list = latest.current.checks;
    const target = frame.current?.contentWindow;
    if (!list || !list.length || !target) return;
    target.postMessage({ tc: token, type: "run-checks", tests: list.map((c) => c.test) }, "*");
  };

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow) return;
      const data = event.data as { tc?: string; type?: string; run?: number; [k: string]: unknown } | null;
      if (!data || data.tc !== token) return;
      // A message from a version of the page that is no longer on the screen.
      if (data.run !== run.current) return;
      if (data.type === "console") {
        // The page inside stops at 300 lines and says so in one more line.
        if (entries.current.length < 320) {
          entries.current = [...entries.current, { level: data.level as ConsoleEntry["level"], text: String(data.text) }];
          latest.current.onConsole?.(entries.current);
        }
      } else if (data.type === "size") {
        if (typeof data.height === "number") latest.current.onHeight?.(data.height);
      } else if (data.type === "ready") {
        askForChecks();
      } else if (data.type === "checks") {
        if (!Array.isArray(data.results)) return;
        const text = `${data.run}:${(data.results as boolean[]).map((r) => (r ? 1 : 0)).join("")}`;
        if (text === shown.current) return;
        shown.current = text;
        latest.current.onChecks?.(data.results as boolean[]);
      } else if (data.type === "navigate") {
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

  // The list of checks changed while the page stayed the same.
  const checkKey = checks?.map((c) => c.test).join("\n") ?? "";
  useEffect(() => {
    shown.current = "";
    askForChecks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkKey]);

  // The safety net: ask again every two seconds, and when you come back to this tab.
  useEffect(() => {
    if (!checkKey) return;
    const ask = () => {
      if (document.visibilityState === "visible") askForChecks();
    };
    const timer = setInterval(ask, ASK_AGAIN_MS);
    document.addEventListener("visibilitychange", ask);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", ask);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkKey]);

  return <iframe ref={frame} title={title} sandbox={SANDBOX} srcDoc={doc} loading={lazy ? "lazy" : undefined} onLoad={askForChecks} />;
}
