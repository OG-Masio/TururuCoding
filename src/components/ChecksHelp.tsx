import { useState } from "react";
import type { Check, Files } from "../lib/lesson";
import { buildReport } from "../lib/report";

interface Props {
  /** The result page does not answer, so the boxes may be old. */
  silent: boolean;
  checks: Check[];
  results: boolean[];
  files: Files;
  fileOrder: string[];
}

/** Under the check boxes: says when the boxes cannot be trusted, and makes a report for a box that looks wrong. */
export function ChecksHelp({ silent, checks, results, files, fileOrder }: Props) {
  const [said, setSaid] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const copy = async () => {
    if (busy) return;
    setBusy(true);
    setSaid("Making the report…");
    setText("");
    try {
      const report = await buildReport({ checks, results, files, fileOrder });
      try {
        await navigator.clipboard.writeText(report);
        setSaid("Report copied. Paste it where you report the problem.");
      } catch {
        // The browser did not allow copying. Show the text, so it can be copied by hand.
        setText(report);
        setSaid("Select the text below and copy it.");
      }
    } catch (error) {
      setSaid(`The report could not be made: ${error instanceof Error ? error.message : String(error)}`);
    }
    setBusy(false);
  };

  return (
    <>
      {silent ? (
        <p className="checks__silent" role="status">
          The result page does not answer right now, so these boxes may be old. Change your code a little, or reload this page with F5.
        </p>
      ) : null}
      <p className="checks__report">
        <button type="button" onClick={() => void copy()} disabled={busy}>
          A box looks wrong? Copy a report
        </button>
        <span role="status">{said}</span>
      </p>
      {text ? <textarea className="checks__text" readOnly value={text} onFocus={(event) => event.currentTarget.select()} aria-label="The report" /> : null}
    </>
  );
}
