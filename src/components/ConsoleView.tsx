import type { ConsoleEntry } from "./Preview";

interface Props {
  log: ConsoleEntry[];
  /** The console is the main thing to look at (a lesson with only JavaScript): it fills its place and is never hidden. */
  main?: boolean;
}

/** What the code printed with console.log, and the errors of the page in red. */
export function ConsoleView({ log, main }: Props) {
  const error = log.some((line) => line.level === "error");
  return (
    <div className={`console${main ? " console--main" : ""}`} role="log" aria-label="Console output">
      <div className="console__head">
        <span>Console</span>
        <span>{error ? "There is an error. Read the red line." : log.length === 0 ? "" : `${log.length} ${log.length === 1 ? "line" : "lines"}`}</span>
      </div>
      {log.length === 0 ? <div className="console__none">Nothing printed yet. A line with console.log( ) prints here.</div> : null}
      {log.map((entry, i) => (
        <div key={i} className="console__line" data-level={entry.level}>
          {entry.text}
        </div>
      ))}
    </div>
  );
}
