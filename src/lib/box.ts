/**
 * What a result page saved with localStorage.
 *
 * A page that runs in a lesson is closed off from this site, so it gets its own small storage
 * (see previewHelper.ts). What it saves is kept here: on this device only, one record for each
 * lesson or project. It is not sent to your other devices.
 */
export type Saved = Record<string, string>;

const PREFIX = "tc.box:";
/** A page may keep about this many characters. More is not kept after the tab is closed. */
const LIMIT = 200_000;

/** Only text values, and not more than the limit. */
export function cleanSaved(data: unknown): Saved {
  const out: Saved = {};
  if (!data || typeof data !== "object") return out;
  let size = 0;
  for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
    const text = String(value);
    size += key.length + text.length;
    if (size > LIMIT) break;
    out[key] = text;
  }
  return out;
}

export function loadBox(id: string): Saved {
  try {
    const raw = localStorage.getItem(PREFIX + id);
    return raw ? cleanSaved(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

export function saveBox(id: string, data: Saved): void {
  try {
    if (Object.keys(data).length === 0) localStorage.removeItem(PREFIX + id);
    else localStorage.setItem(PREFIX + id, JSON.stringify(data));
  } catch {
    // Storage is full or switched off. The page keeps working until the tab is closed.
  }
}

/** Forgets what every result page saved on this device. */
export function clearBoxes(): void {
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(PREFIX)) keys.push(key);
    }
    keys.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Nothing to forget.
  }
}
