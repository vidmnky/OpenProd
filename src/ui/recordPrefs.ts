const KEY = "openprod-recording";
function readPrefs() {
  let stored;
  try { stored = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {}; } catch { stored = {}; }
  const beats = stored.countBeats ?? (stored.count ?? 1) * 4;
  return {
    countBeats: Number.isSafeInteger(beats) && beats >= 0 ? Number(beats) : 4,
    leadInBeats: Number.isSafeInteger(stored.leadInBeats) && stored.leadInBeats >= 0 ? Number(stored.leadInBeats) : 2,
    lastCount: Number.isSafeInteger(stored.lastCount) && stored.lastCount > 0 ? Number(stored.lastCount) : 4,
    offset: Number(stored.offset ?? 0),
    measured: (stored.measured ?? null) as number | null,
  };
}
export const recPrefs = readPrefs();
window.addEventListener("storage", event => {
  if (event.storageArea === localStorage && (event.key === KEY || event.key === null)) Object.assign(recPrefs, readPrefs());
});
export function saveRecPrefs() {
  if (recPrefs.countBeats > 0) recPrefs.lastCount = recPrefs.countBeats;
  localStorage.setItem(KEY, JSON.stringify(recPrefs));
}
