import { useEffect, useRef, useState, type ReactNode } from "react";
import { canFormat } from "../lib/format";
import type { Check, Files } from "../lib/lesson";
import { CodeEditor, type EditorApi } from "./CodeEditor";
import { KeysHelp } from "./KeysHelp";
import { ConsoleView } from "./ConsoleView";
import { Preview, type ConsoleEntry } from "./Preview";
import { hasNoPage } from "../lib/preview";
import { Screen, ScreenSwitch } from "./Screen";

type View = "split" | "code" | "result";

interface Props {
  label: string;
  files: Files;
  fileOrder: string[];
  onChange: (files: Files) => void;
  checks?: Check[];
  onChecks?: (results: boolean[]) => void;
  /** Tells that the result page does not answer the checks (true), or answers again (false). */
  onSilent?: (silent: boolean) => void;
  /** Under this name, what the page saves with localStorage is kept on this device. */
  storageKey?: string;
  /** The file the editor shows first. Without it: the first file. */
  open?: string;
  /** Buttons shown at the right of the editor bar. */
  actions?: ReactNode;
  placeholder?: string;
}

/** The workbench: your code in the code area, the result on the white sheet. */
export function Bench({ label, files, fileOrder, onChange, checks, onChecks, onSilent, storageKey, open, actions, placeholder }: Props) {
  const [active, setActive] = useState(open && fileOrder.includes(open) ? open : fileOrder[0]);
  const [view, setView] = useState<View>("split");
  const [log, setLog] = useState<ConsoleEntry[]>([]);
  const current = fileOrder.includes(active) ? active : fileOrder[0];
  const empty = Object.values(files).every((text) => text.trim() === "");
  // Only JavaScript files: there is no page to show, so the console is the result.
  const scriptOnly = hasNoPage(files);
  const editor = useRef<EditorApi | null>(null);
  const [formatted, setFormatted] = useState("");
  // The width the result is shown at: a phone, a tablet, a desktop, or (null) as wide as its place on the page.
  const [screen, setScreen] = useState<number | null>(null);
  const [scale, setScale] = useState(1);
  // Counts the presses on Reload: a new number loads the result again.
  const [reload, setReload] = useState(0);

  // The word next to the Format button goes away by itself.
  useEffect(() => {
    if (!formatted) return;
    const timer = setTimeout(() => setFormatted(""), 2500);
    return () => clearTimeout(timer);
  }, [formatted]);

  const format = async () => {
    const result = await editor.current?.format();
    setFormatted(result === "changed" ? "Tidied." : result === "same" ? "Already tidy." : "Could not format.");
  };

  return (
    <div className="bench" data-view={view}>
      <div className="bench__bar">
        <span className="bench__label">{label}</span>
        <div className="bench__tabs" role="tablist" aria-label="Files">
          {fileOrder.map((name) => (
            <button key={name} role="tab" type="button" className="bench__tab" aria-selected={name === current} onClick={() => setActive(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="bench__actions">
          {actions}
          <span className="bench__said" role="status">
            {formatted}
          </span>
          {canFormat(current) ? (
            <button type="button" className="btn btn--small btn--onblue" onClick={() => void format()} title="Fix the indentation of this file (Shift Alt F)">
              Format
            </button>
          ) : null}
          <KeysHelp />
        </div>
      </div>

      <div className="bench__editor">
        <CodeEditor key={current} filename={current} value={files[current] ?? ""} onChange={(value) => onChange({ ...files, [current]: value })} placeholder={placeholder} api={editor} />
      </div>

      <div className="bench__bar bench__bar--result">
        <span className="bench__label">{scriptOnly ? "What your code prints" : "Result"}</span>
        {scriptOnly ? null : <ScreenSwitch value={screen} onChange={setScreen} onBlue />}
        <span className="bench__said bench__said--screen" role="status">
          {!scriptOnly && screen ? `${screen} px wide${scale < 1 ? `, shown at ${Math.round(scale * 100)}%` : ""}` : ""}
        </span>
        <div className="bench__actions">
          <button type="button" className="btn btn--small btn--onblue" onClick={() => setReload(reload + 1)} title={scriptOnly ? "Run your code again" : "Load the result again, like F5 does for a real page"}>
            {scriptOnly ? "Run again" : "Reload"}
          </button>
          <button type="button" className="btn btn--small btn--onblue" aria-pressed={view === "code"} onClick={() => setView(view === "code" ? "split" : "code")}>
            Bigger code
          </button>
          <button type="button" className="btn btn--small btn--onblue" aria-pressed={view === "result"} onClick={() => setView(view === "result" ? "split" : "result")}>
            {scriptOnly ? "Bigger console" : "Bigger result"}
          </button>
        </div>
      </div>

      {scriptOnly ? (
        // A lesson with only JavaScript has no page to look at. The code still runs in a page, out of sight, and the console takes its place.
        <div className="bench__result bench__result--console">
          <div className="runner" aria-hidden="true">
            <Preview files={files} title="Your code runs here" checks={checks} onChecks={onChecks} onSilent={onSilent} onConsole={setLog} storageKey={storageKey} reload={reload} />
          </div>
          <ConsoleView log={log} main />
        </div>
      ) : (
        <div className="bench__result">
          <Screen width={screen} onScale={setScale}>
            <Preview files={files} title="Result of your code" checks={checks} onChecks={onChecks} onSilent={onSilent} onConsole={setLog} storageKey={storageKey} reload={reload} />
          </Screen>
          {empty ? <div className="bench__empty">Your page shows up here as soon as you type.</div> : null}
        </div>
      )}

      {!scriptOnly && log.length > 0 ? <ConsoleView log={log} /> : <div />}
    </div>
  );
}
