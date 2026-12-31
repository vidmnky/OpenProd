import { recPrefs } from "./recording.ts";
import { app } from "./app.ts";
import { newClip, type Clip, type FixRange, type Track } from "../core/project.ts";

export function fixSource(t = app.track) {
  return t?.fixSource ? app.project.tracks.find(track => track.id === t.fixSource) : t;
}

export function fixRow(source: Track) {
  return app.project.tracks.find(t => t.fixSource === source.id);
}

// Keep all takes in the clip pool. Only the auditioned take has a timeline placement.
export function chooseTake(source: Track, range: FixRange, id?: string) {
  const row = fixRow(source);
  if (!row || range.end === undefined) return;
  row.lane = row.lane.filter(pl => !range.takes?.includes(pl.clip));
  range.chosen = id;
  if (id) row.lane.push({ clip: id, start: range.start, len: range.end - range.start });
}

export function prepareFixes(source: Track) {
  const row = fixRow(source);
  if (!row) return;
  for (const range of source.fixRanges ?? []) {
    if (range.takes || range.end === undefined) continue;
    const old = row.lane.find(pl => pl.start === range.start && pl.len === range.end! - range.start);
    range.takes = old ? [old.clip] : [];
    range.chosen = old?.clip;
  }
}

export function fixWindow(source: Track): [number, number] | undefined {
  const ranges = source.fixRanges?.filter(r => r.armed && !r.locked && r.end !== undefined);
  if (!ranges?.length) return;
  const first = ranges[0], last = ranges[ranges.length - 1];
  const end = source.fixMode === "song" ? Math.max(app.arrangementBeats(), last.end!) : last.end! + 2;
  const start = Math.min(source.fixStart ?? Math.max(0, first.start - recPrefs.leadInBeats), first.start);
  return [start, end];
}

const current = new Map<FixRange, { pass: number; clip: Clip }>();
export function resetFixPasses() { current.clear(); }

export function fixTarget(row: Track, beat: number) {
  const source = fixSource(row);
  const range = source?.fixRanges?.find(r => r.armed && !r.locked && r.end !== undefined && beat >= r.start && beat < r.end);
  if (!source || !range || range.end === undefined) return null;
  const pass = app.engine.audiblePass;
  let entry = current.get(range);
  if (entry?.pass !== pass) {
    app.checkpoint();
    const clip = newClip("Take " + ((range.takes?.length ?? 0) + 1), range.end - range.start, row.hue);
    (row.pool ??= []).push(clip);
    (range.takes ??= []).push(clip.id);
    chooseTake(source, range, clip.id);
    entry = { pass, clip };
    current.set(range, entry);
    app.changed({ render: false });
  }
  return { clip: entry.clip, start: range.start };
}
