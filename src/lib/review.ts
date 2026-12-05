/**
 * Across repertoires: their counts (the picker's rows and Review buttons) and the order of a review ("Review
 * White"): due lines first, then new ones. Each line's result is still saved to its own repertoire (srs.ts
 * `gradeIn`), so this only decides what comes next.
 */
import { countLines, type LineCounts } from './library';
import type { BuiltRepertoire } from './repertoire';
import type { Progress } from './srs';

/** A repertoire's counts once its lines load; null while it's a stub, which doesn't know its lines yet. */
export function repertoireCounts(rep: BuiltRepertoire, progress: Progress | undefined, now = Date.now()): LineCounts | null {
  return rep.stub ? null : countLines(rep.lines.map((l) => l.spec.id), progress ?? {}, now);
}

/** Several repertoires' counts added up; null until every one of them is known. */
export function sumCounts(list: readonly (LineCounts | null)[]): LineCounts | null {
  const sum: LineCounts = { lines: 0, new: 0, due: 0, learning: 0, mastered: 0 };
  for (const c of list) {
    if (!c) return null;
    for (const k of Object.keys(sum) as (keyof LineCounts)[]) sum[k] += c[k];
  }
  return sum;
}

/** One repertoire's lines and saved progress, for a review across repertoires. */
export interface ReviewSource {
  repId: string;
  lineIds: readonly string[];
  progress: Progress;
}

export interface ReviewPick {
  repId: string;
  lineId: string;
}

/**
 * The next line of a review across repertoires: the most overdue line of any of them, then new lines in catalogue
 * order (each repertoire's in authoring order). Null once nothing is due or new. The line just played (`last`)
 * waits while another line is ready, so a slip comes back after it, as in single-repertoire practice.
 */
export function nextToReview(sources: readonly ReviewSource[], last?: ReviewPick | null, now = Date.now()): ReviewPick | null {
  const due: (ReviewPick & { at: number })[] = [];
  const fresh: ReviewPick[] = [];
  for (const s of sources) {
    for (const lineId of s.lineIds) {
      const p = s.progress[lineId];
      if (!p) fresh.push({ repId: s.repId, lineId });
      else if (p.due <= now) due.push({ repId: s.repId, lineId, at: p.due });
    }
  }
  due.sort((a, b) => a.at - b.at); // stable: ties keep catalogue order
  const ready: ReviewPick[] = [...due, ...fresh];
  const isLast = (x: ReviewPick) => last != null && x.repId === last.repId && x.lineId === last.lineId;
  const pick = ready.find((x) => !isLast(x)) ?? ready[0];
  return pick ? { repId: pick.repId, lineId: pick.lineId } : null;
}
