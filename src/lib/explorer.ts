/**
 * The opening explorer's data: what club players play from each position (the slices in src/data/explorer/,
 * built by scripts/build-explorer.ts), the opening names, the strategy notes, and where your repertoires come
 * in. It reads whatever the explorer store has loaded: call `ensureSlicesFor` first.
 */
import { Chess } from 'chess.js';
import type { OpeningName, Side, Strategy, TreeNode } from '../data/types';
import { names as NAMES, nodes as NODES, notes as NOTES } from './explorer-store';
import { groupLabel } from './library';
import { positionKey, shortName, type BuiltLine, type BuiltRepertoire, type Edge } from './repertoire';
import { findStrategy } from './strategy';


export const START_FEN = new Chess().fen();

/** Every loaded position in the snapshot, by position key. */
export const treeNodes = (): Readonly<Record<string, TreeNode>> => NODES;
/** Every loaded named position in the snapshot, by position key. */
export const treeNames = (): Readonly<Record<string, OpeningName>> => NAMES;

export interface Opening {
  eco: string;
  /** Full Lichess name, e.g. "Four Knights Game: Spanish Variation, Rubinstein Variation". */
  name: string;
  /** "Four Knights Game". */
  family: string;
  /** "Spanish Variation, Rubinstein Variation", if any. */
  variation?: string;
  /** The most specific part: "Rubinstein Variation" (or the family when there's no variation). */
  short: string;
}

export function toOpening(n: OpeningName): Opening {
  const [family, variation] = n.name.split(': ');
  const parts = variation ? variation.split(', ') : [];
  return { eco: n.eco, name: n.name, family, variation, short: parts.length ? parts[parts.length - 1] : family };
}

/** The opening named at exactly this position, if it has a name of its own. */
export function namedAt(key: string): Opening | undefined {
  const n = NAMES[key];
  return n && toOpening(n);
}

/** The strategy for an opening: its own note, or the nearest parent's. `from` says which name it came from. */
export function strategyFor(name: string | undefined): { strategy: Strategy; from: string } | undefined {
  return findStrategy(NOTES, name);
}

export interface RepHit {
  rep: BuiltRepertoire;
  edge: Edge;
  /** True when it's your move in that repertoire; false when it's an opponent's move you've prepared for. */
  own: boolean;
}

export function repertoireHits(reps: BuiltRepertoire[], key: string, san: string): RepHit[] {
  const hits: RepHit[] = [];
  for (const rep of reps) {
    const edge = rep.edgesByKey.get(key)?.find((e) => e.san === san);
    if (edge) hits.push({ rep, edge, own: edge.mover === rep.side });
  }
  return hits;
}

export interface HitGroup {
  own: boolean;
  edge: Edge;
  hits: RepHit[];
}

/** Merge hits that say the same thing, so three White repertoires sharing a move show once. */
export function groupHits(hits: RepHit[]): HitGroup[] {
  const out: HitGroup[] = [];
  for (const h of hits) {
    const g = out.find((x) => x.own === h.own && x.edge.why === h.edge.why);
    if (g) g.hits.push(h);
    else out.push({ own: h.own, edge: h.edge, hits: [h] });
  }
  return out;
}

/** "Spanish · Scotch · Italian": White repertoires by the first word of their short name, Black ones as "Black <short name>". */
export function repLabel(reps: BuiltRepertoire[]): string {
  return reps.map((r) => (r.side === 'black' ? `Black ${shortName(r)}` : shortName(r).split(' ')[0])).join(' · ');
}

/** Where this move comes in the hit repertoire's trunk (0 for the first move), or -1 when it's in the lines past it. */
function trunkIndex(h: RepHit): number {
  const i = h.rep.lines[0]?.plies.indexOf(h.edge) ?? -1;
  return i < h.rep.spec.trunk.length ? i : -1;
}

/**
 * What a ★ or ✓ badge says for these hits on one move (all yours, or all prepared opponent moves, so one colour),
 * among `all` your repertoires:
 * - one repertoire: its name, "Sicilian 2.c3";
 * - several, all playing it in their trunks: a group label naming the moves they share, when it names exactly them
 *   (see `groupLabel`), "your 1.e4 repertoires", "your repertoires vs 1.e4";
 * - otherwise, as when one reaches the move by transposition, the one with the longest trunk, the most specific, and
 *   how many more, "Four Knights +1".
 */
export function badgeLabel(hits: RepHit[], all: readonly BuiltRepertoire[]): string {
  if (hits.length === 1) return shortName(hits[0].rep);
  const at = hits.map(trunkIndex);
  const label = at.every((i) => i >= 0)
    ? groupLabel({
        side: hits[0].rep.side,
        trunks: hits.map((h) => h.rep.spec.trunk.map((m) => m.san)),
        plies: Math.min(...at) + 1,
        ids: new Set(hits.map((h) => h.rep.spec.id)),
        all: all.map((r) => r.spec),
      })
    : undefined;
  if (label) return label;
  const deepest = hits.reduce((a, b) => (b.rep.spec.trunk.length > a.rep.spec.trunk.length ? b : a)).rep;
  return `${shortName(deepest)} +${hits.length - 1}`;
}

export interface Step {
  san: string;
  from: string;
  to: string;
  fenBefore: string;
  fenAfter: string;
  mover: Side;
  moveNumber: number;
  /** The opening after this move (inherited from earlier moves when this position has no name). */
  opening?: Opening;
  /** True when this move changes the opening's name. */
  renamed: boolean;
  hits: RepHit[];
}

/** Replay moves from the start. Stops at the first illegal move, so stale saved positions are safe. */
export function walk(reps: BuiltRepertoire[], sans: string[]): Step[] {
  const chess = new Chess();
  const steps: Step[] = [];
  let opening: Opening | undefined;
  for (const san of sans) {
    const fenBefore = chess.fen();
    const mover: Side = chess.turn() === 'w' ? 'white' : 'black';
    const moveNumber = chess.moveNumber();
    let mv;
    try {
      mv = chess.move(san);
    } catch {
      break;
    }
    const named = namedAt(positionKey(chess.fen()));
    const renamed = Boolean(named) && named!.name !== opening?.name;
    if (named) opening = named;
    steps.push({
      san: mv.san,
      from: mv.from,
      to: mv.to,
      fenBefore,
      fenAfter: chess.fen(),
      mover,
      moveNumber,
      opening,
      renamed,
      hits: repertoireHits(reps, positionKey(fenBefore), mv.san),
    });
  }
  return steps;
}

export interface Candidate {
  san: string;
  from: string;
  to: string;
  share: number;
  /** Club results after this move, as shares of white wins / draws / black wins. */
  result: { white: number; draws: number; black: number };
  /** The opening this move leads to (the current one when it doesn't change the name). */
  opening?: Opening;
  renamed: boolean;
  hits: RepHit[];
}

/** What club players play from `fen`, most popular first, with any repertoire moves included. */
export function candidatesAt(reps: BuiltRepertoire[], fen: string, current: Opening | undefined): Candidate[] {
  const key = positionKey(fen);
  const node = NODES[key];
  if (!node) return [];
  return node.moves.map((m) => {
    const chess = new Chess(fen);
    const mv = chess.move(m.san);
    const named = namedAt(positionKey(chess.fen()));
    const games = m.white + m.draws + m.black;
    return {
      san: m.san,
      from: mv.from,
      to: mv.to,
      share: m.share,
      result: games ? { white: m.white / games, draws: m.draws / games, black: m.black / games } : { white: 0, draws: 0, black: 0 },
      opening: named ?? current,
      renamed: Boolean(named) && named!.name !== current?.name,
      hits: repertoireHits(reps, key, m.san),
    };
  });
}

/** True when the snapshot has club data for this position. */
export const inSnapshot = (fen: string) => Boolean(NODES[positionKey(fen)]);

/**
 * Repertoire lines whose book runs out at this position, so the plan takes over. A line that ends by
 * transposing into another line (the repertoire still has a move here) doesn't count, and nor does a stub's.
 */
export function linesEndingAt(reps: BuiltRepertoire[], fen: string): { rep: BuiltRepertoire; line: BuiltLine }[] {
  const key = positionKey(fen);
  return reps.flatMap((rep) =>
    rep.stub || rep.edgesByKey.has(key)
      ? []
      : rep.lines.filter((l) => l.plies.length && positionKey(l.plies[l.plies.length - 1].fenAfter) === key).map((line) => ({ rep, line })),
  );
}

export const pct = (x: number) => (x >= 0.995 ? '100%' : x > 0 && x < 0.01 ? '<1%' : `${Math.round(x * 100)}%`);

export const moveLabel = (s: { san: string; mover: Side; moveNumber: number }) =>
  s.mover === 'white' ? `${s.moveNumber}.${s.san}` : `${s.moveNumber}…${s.san}`;
