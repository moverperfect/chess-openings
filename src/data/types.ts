export type Side = 'white' | 'black';

/**
 * Arrow/circle notation used in the content files:
 *   "g5f6"    green arrow from g5 to f6
 *   "g5f6:r"  red arrow   (r = red, b = blue, y = yellow, g = green)
 *   "f7:r"    red circle on f7
 */
export type ArrowSpec = string;

export interface MoveSpec {
  san: string;
  /** One-sentence reason. This is what the "why?" quiz asks you to recall. */
  why?: string;
  /** Longer explanation shown after the move. */
  detail?: string;
  arrows?: ArrowSpec[];
  /** Tempting moves you should NOT play here, with the reason. */
  avoid?: { san: string; why: string }[];
}

/** A plain string is a move whose explanation is given by another line that shares the position. */
export type MoveEntry = string | MoveSpec;

export interface LineSpec {
  id: string;
  name: string;
  /** Group heading in the line list, e.g. "4...Bb4 — Symmetrical". */
  group: string;
  /** A one-sentence story of the line — the thing to remember. */
  story: string;
  moves: MoveEntry[];
  /** What to do once the book runs out. */
  plan: string;
}

/** What the app knows about a repertoire before its lines load: enough for the picker and the trunk badges. */
export interface RepertoireMeta {
  id: string;
  name: string;
  side: Side;
  tagline: string;
  /**
   * The moves from the start to the position where this repertoire takes over, each explained as the lines
   * explain it. Every line starts with these moves. `scopeOf` gives them as text, e.g. "e4 e5 Nf3 Nc6 Bc4", and
   * `npm run verify` measures how often each opponent reply comes up from there.
   */
  trunk: MoveSpec[];
}

export interface Repertoire extends RepertoireMeta {
  intro: string;
  /** Big ideas that apply across every line. */
  principles: { title: string; body: string }[];
  lines: LineSpec[];
}

/** The strategy behind a named opening. */
export interface Strategy {
  /** One or two sentences: what the opening is about. */
  idea: string;
  /** White's plan. */
  white: string;
  /** Black's plan. */
  black: string;
}

/** What club players play from one position, in the explorer snapshot. */
export interface TreeMove {
  san: string;
  uci: string;
  /** Share of club games from this position that played it (0–1). */
  share: number;
  white: number;
  draws: number;
  black: number;
  /**
   * True when the position this move leads to has its club data in another slice, one whose root a line of moves
   * through here needn't pass: a transposition, which the explorer store finds through the position index.
   */
  elsewhere?: true;
}

export interface TreeNode {
  games: number;
  moves: TreeMove[];
  /**
   * The repertoires that play a move here or end a line here, past their trunks, so the explorer can load them
   * when a transposition reaches this position without passing their scope.
   */
  reps?: string[];
}

/** A Lichess opening name. */
export interface OpeningName {
  eco: string;
  name: string;
}

/**
 * One file of the explorer snapshot in src/data/explorer/, written by `npm run build-explorer` (see lib/slices.ts): the
 * club data of the positions nearer its root than any other, the opening names of those positions and of the
 * positions their moves lead to, and the strategy note each of those names falls back to.
 */
export interface ExplorerSlice {
  nodes: Record<string, TreeNode>;
  names: Record<string, OpeningName>;
  notes: Record<string, Strategy>;
}
