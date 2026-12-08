/**
 * Your repertoires as a library: named in groups by the moves their trunks share (Learn's badges) and counted line by
 * line. It's all worked out from each repertoire's trunk, so a new repertoire finds its place without any extra
 * fields. The picker's grouping is in catalog-groups.ts, and counts across repertoires and the review's order in
 * review.ts: they load with the picker's menu rather than with the first screen.
 */
import type { RepertoireMeta, Side } from '../data/types';
import { statusOf, type LineStatus, type Progress } from './srs';

export const colourName = (side: Side) => (side === 'white' ? 'White' : 'Black');

/** What a review across every repertoire of one colour is called: "All White". */
export const reviewLabel = (side: Side) => `All ${colourName(side)}`;

/** "1.e4 e5 2.Nf3" for the first plies of a game. */
export function movesText(sans: readonly string[]): string {
  return sans.map((san, i) => (i % 2 === 0 ? `${i / 2 + 1}.${san}` : san)).join(' ');
}

/** The moves every one of these trunks starts with, at most `max` of them. */
export function commonStart(trunks: readonly (readonly string[])[], max: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < max; i++) {
    const san = trunks[0]?.[i];
    if (san === undefined || trunks.some((t) => t[i] !== san)) break;
    out.push(san);
  }
  return out;
}

/** A group label names at most this many plies: White's first move and Black's reply ("your 1.e4 e5 repertoires"). */
const LABEL_PLIES = 2;

/**
 * A badge label for several repertoires of one colour on one move, `plies` moves into the game: the moves their
 * trunks (`trunks`) share, up to this move and at most two of them. "your 1.e4 repertoires", "your 1.e4 e5
 * repertoires", "your repertoires vs 1.d4", or "your White repertoires" when they share no first move. A label must
 * name exactly these repertoires (`ids`): every one in `all` whose trunk starts with those moves, and no other. The
 * longest such label wins; undefined when there's none, as when another repertoire shares the moves but answers
 * differently, or one of `ids` isn't among `trunks` (badgeLabel passes only repertoires playing the move in their
 * trunk, so one that gets there by transposition never makes a group).
 */
export function groupLabel({
  side,
  trunks,
  plies,
  ids,
  all,
}: {
  side: Side;
  trunks: readonly (readonly string[])[];
  plies: number;
  ids: ReadonlySet<string>;
  all: readonly RepertoireMeta[];
}): string | undefined {
  const ofSide = all.filter((m) => m.side === side);
  const shared = commonStart(trunks, Math.min(plies, LABEL_PLIES));
  for (let n = shared.length; n >= 0; n--) {
    const moves = shared.slice(0, n);
    const group = ofSide.filter((m) => moves.every((san, i) => m.trunk[i]?.san === san));
    if (group.length !== ids.size || !group.every((m) => ids.has(m.id))) continue;
    if (!n) return `your ${colourName(side)} repertoires`;
    return side === 'black' && n === 1 ? `your repertoires vs ${movesText(moves)}` : `your ${movesText(moves)} repertoires`;
  }
  return undefined;
}

export type LineCounts = Record<LineStatus, number> & { lines: number };

/** How many of a repertoire's lines are new, due, learning and mastered. Progress for lines it no longer has is ignored. */
export function countLines(lineIds: readonly string[], progress: Progress, now = Date.now()): LineCounts {
  const c: LineCounts = { lines: lineIds.length, new: 0, due: 0, learning: 0, mastered: 0 };
  for (const id of lineIds) c[statusOf(progress[id], now)]++;
  return c;
}
