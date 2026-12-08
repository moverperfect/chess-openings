/**
 * A small Leitner-style spaced-repetition scheduler, one card per line.
 * A clean run moves the line up a box (longer gap before the next review).
 * Any mistake sends it back to box 0, which is due again straight away.
 */

import { writeStored } from './storage';

export interface LineProgress {
  box: number;
  due: number;
  attempts: number;
  cleanRuns: number;
  lastPlayed: number;
  lastMistakes: number;
}

export type Progress = Record<string, LineProgress>;

export const MAX_BOX = 5;
const DAY = 24 * 60 * 60 * 1000;
/** Gap (in days) before the next review after landing in each box. */
const INTERVAL_DAYS = [0, 1, 3, 7, 16, 35];

export type LineStatus = 'new' | 'due' | 'learning' | 'mastered';

export function statusOf(p: LineProgress | undefined, now = Date.now()): LineStatus {
  if (!p) return 'new';
  if (p.due <= now) return 'due';
  return p.box >= MAX_BOX ? 'mastered' : 'learning';
}

export function grade(prev: LineProgress | undefined, mistakes: number, now = Date.now()): LineProgress {
  const box = mistakes === 0 ? Math.min((prev?.box ?? 0) + 1, MAX_BOX) : 0;
  return {
    box,
    due: now + INTERVAL_DAYS[box] * DAY,
    attempts: (prev?.attempts ?? 0) + 1,
    cleanRuns: (prev?.cleanRuns ?? 0) + (mistakes === 0 ? 1 : 0),
    lastPlayed: now,
    lastMistakes: mistakes,
  };
}

/**
 * Every repertoire's progress with one line's result graded in: only that repertoire's progress changes, so a review
 * across repertoires saves each line where it belongs. Nothing is changed in place.
 */
export function gradeIn(all: Record<string, Progress>, repId: string, lineId: string, mistakes: number, now = Date.now()): Record<string, Progress> {
  return { ...all, [repId]: { ...all[repId], [lineId]: grade(all[repId]?.[lineId], mistakes, now) } };
}

/**
 * Choose what to practise next: overdue lines first (most overdue first),
 * then new lines in authoring order, then whatever is due soonest.
 */
export function pickNext(lineIds: string[], progress: Progress, exclude?: string, now = Date.now()): string {
  const candidates = lineIds.length > 1 && exclude ? lineIds.filter((id) => id !== exclude) : lineIds;
  const due = candidates
    .filter((id) => progress[id] && progress[id].due <= now)
    .sort((a, b) => progress[a].due - progress[b].due);
  if (due.length) return due[0];
  const fresh = candidates.find((id) => !progress[id]);
  if (fresh) return fresh;
  return [...candidates].sort((a, b) => progress[a].due - progress[b].due)[0];
}

export function describeDue(p: LineProgress | undefined, now = Date.now()): string {
  if (!p) return 'new';
  const diff = p.due - now;
  if (diff <= 0) return 'due now';
  const days = Math.round(diff / DAY);
  if (days < 1) return 'due today';
  return days === 1 ? 'due tomorrow' : `due in ${days} days`;
}

const STORAGE_PREFIX = 'opening-coach:v1:progress:';

/**
 * Lines that moved to another repertoire, by line id: where each was and where it is now. Their saved progress moves
 * with them the first time either repertoire's progress loads.
 */
export const MOVED_LINES: Readonly<Record<string, { from: string; to: string }>> = {
  // December 2026: the Spanish's two early exits from the Four Knights joined the 1…e5 sidelines.
  'w-3bc5': { from: 'white-spanish-four-knights', to: 'white-e5-sidelines' },
  'w-petroff-transpose': { from: 'white-spanish-four-knights', to: 'white-e5-sidelines' },
};

/** A repertoire's saved progress, or an error if it can't be read or parsed. */
function readOrThrow(repId: string): Progress {
  return JSON.parse(localStorage.getItem(STORAGE_PREFIX + repId) ?? '{}') as Progress;
}

/** Save a repertoire's progress, or throw if storage can't be written, so a move never drops a line it didn't save. */
function writeOrThrow(repId: string, progress: Progress): void {
  localStorage.setItem(STORAGE_PREFIX + repId, JSON.stringify(progress));
}

function readProgress(repId: string): Progress {
  try {
    return readOrThrow(repId);
  } catch {
    return {};
  }
}

/**
 * Move a moved line's saved progress to its new repertoire and drop it from the old one. If both hold it (a tab on an
 * older build saved to the old one after the move), the more recently played entry wins. A key that can't be read
 * stops the move, so it never overwrites progress it couldn't see; the next load tries again. Once done there is
 * nothing left to move, so running it again changes nothing.
 */
function moveProgress(repId: string): void {
  for (const [lineId, { from, to }] of Object.entries(MOVED_LINES)) {
    if (repId !== from && repId !== to) continue;
    const { [lineId]: old, ...rest } = readOrThrow(from);
    if (!old) continue;
    const moved = readOrThrow(to);
    if (!moved[lineId] || old.lastPlayed > moved[lineId].lastPlayed) writeOrThrow(to, { ...moved, [lineId]: old });
    writeOrThrow(from, rest);
  }
}

export function loadProgress(repId: string): Progress {
  try {
    moveProgress(repId);
  } catch {
    // Storage is blocked, full or corrupt: the progress stays where it was, and the next load tries again.
  }
  return readProgress(repId);
}

/** Save a repertoire's progress. When storage is blocked or full it isn't saved: the visit keeps it, and the next result in that repertoire tries again. */
export function saveProgress(repId: string, progress: Progress): void {
  writeStored(STORAGE_PREFIX + repId, JSON.stringify(progress));
}
