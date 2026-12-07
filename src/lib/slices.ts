/**
 * How scripts/build-explorer.ts splits the explorer snapshot into the slices of src/data/explorer/, which the app
 * loads on demand. Pure, so it can be tested on a small snapshot.
 *
 * Each position's club data is in exactly one slice: that of the root nearest it, in moves, not passing another root,
 * with ties going to the earlier root. A move whose position has its club data in another slice, and isn't a root, is
 * marked `elsewhere`, so the app looks that position up in the position index (`where`). A slice over the cap is split
 * at its root's children: the heaviest becomes a root too, after every other, then the next heaviest, only until the
 * slice is under the cap, and any new slice still over the cap is split the same way. So every slice ends under the
 * cap or holding nothing but its root.
 */
import { Chess } from 'chess.js';
import type { ExplorerSlice, OpeningName, Strategy, TreeNode } from '../data/types';
import { positionKey } from './repertoire';
import { findStrategy } from './strategy';

/** The most a slice may be, gzipped, before it's split: what Learn loads at one step stays about this small. */
export const SLICE_CAP = 30_000;

/** "e4-e5-nf3": a readable file name for the position after these moves. */
export const slug = (sans: string[]) => sans.map((san) => san.toLowerCase().replace(/[+#=]/g, '')).join('-');

const children = new Map<string, string>();
/** The position after `san` from the position `key`. */
function after(key: string, san: string): string {
  const k = `${key}|${san}`;
  let child = children.get(k);
  if (child === undefined) {
    const chess = new Chess(`${key} 0 1`);
    chess.move(san);
    children.set(k, (child = positionKey(chess.fen())));
  }
  return child;
}

export interface SnapshotInput {
  /** What club players play from each position in the snapshot, with its repertoire tags, by position key. */
  nodes: Readonly<Record<string, TreeNode>>;
  /** The roots to start from, in order of precedence: position key → slice file name ("e4-e5.json"). */
  roots: ReadonlyMap<string, string>;
  /** The opening names, by position key. */
  names: ReadonlyMap<string, OpeningName>;
  /** The strategy notes, by opening name. */
  notes: Readonly<Record<string, Strategy>>;
  /** A slice's size (gzipped, for the app), and the most it may be before it's split. */
  sizeOf: (slice: ExplorerSlice) => number;
  cap: number;
}

export interface Snapshot {
  /** Every slice's root, in order of precedence: position key → slice file name. */
  roots: Map<string, string>;
  /** Every slice, by file name, in the order of their roots. */
  slices: Map<string, ExplorerSlice>;
  /** The position index: each position → the slice with its club data; each named leaf → the first slice with its name. */
  where: Record<string, string>;
}

export function sliceSnapshot({ nodes, roots: start, names, notes, sizeOf, cap }: SnapshotInput): Snapshot {
  const roots = new Map(start);
  for (;;) {
    const { owners, parentOf } = nearestRoots(nodes, roots);
    const slices = new Map<string, ExplorerSlice>();
    const newRoots: [string, string][] = [];
    for (const [root, file] of roots) {
      const keys = owners.get(root)!;
      const mine = new Set(keys);
      const slice = sliceOf(keys, mine, roots, nodes, names, notes);
      slices.set(file, slice);
      if (keys.length === 1 || sizeOf(slice) <= cap) continue;
      // Over the cap: make the root's heaviest child in the slice a root, then measure again. Each child's part of the
      // slice is the positions the walk reached through it.
      const branchOf = new Map<string, string>();
      const parts = new Map<string, string[]>();
      for (const key of keys.slice(1)) {
        const parent = parentOf.get(key)!;
        const branch = parent === root ? key : branchOf.get(parent)!;
        branchOf.set(key, branch);
        parts.set(branch, [...(parts.get(branch) ?? []), key]);
      }
      let heaviest: { child: string; san: string; size: number } | undefined;
      for (const m of nodes[root].moves) {
        const child = after(root, m.san);
        const part = parts.get(child);
        if (!part) continue; // a root, in another slice, or a leaf
        const size = sizeOf(sliceOf(part, mine, roots, nodes, names, notes));
        if (!heaviest || size > heaviest.size) heaviest = { child, san: m.san, size };
      }
      const base = file === 'core.json' ? '' : `${file.replace(/\.json$/, '')}-`;
      newRoots.push([heaviest!.child, `${base}${slug([heaviest!.san])}.json`]);
    }
    if (!newRoots.length) return { roots, slices, where: indexOf(slices) };
    for (const [key, file] of newRoots) roots.set(key, file);
    if (new Set(roots.values()).size !== roots.size) throw new Error('Two slice roots have the same file name');
  }
}

/**
 * The positions each root's slice holds, by root, in the order a walk from the root reaches them: every position goes
 * to the root nearest it in moves, not passing another root, with ties going to the earlier root. `parentOf` gives the
 * position the walk reached each one from, which is in the same slice.
 */
function nearestRoots(
  nodes: Readonly<Record<string, TreeNode>>,
  roots: ReadonlyMap<string, string>,
): { owners: Map<string, string[]>; parentOf: Map<string, string> } {
  const owners = new Map<string, string[]>();
  const ownerOf = new Map<string, string>();
  const parentOf = new Map<string, string>();
  const rank = new Map([...roots.keys()].map((root, i) => [root, i]));
  let frontier: string[] = [];
  for (const root of roots.keys()) {
    if (!nodes[root]) throw new Error(`The slice root ${root} isn't in the snapshot`);
    owners.set(root, [root]);
    ownerOf.set(root, root);
    frontier.push(root);
  }
  // A breadth-first walk from every root at once, one move further each round. Each round goes through the
  // positions in the order of their roots, so a position as near two roots goes to the earlier one.
  while (frontier.length) {
    const next: string[] = [];
    for (const key of frontier) {
      const owner = ownerOf.get(key)!;
      for (const m of nodes[key].moves) {
        const child = after(key, m.san);
        if (!nodes[child] || ownerOf.has(child)) continue;
        ownerOf.set(child, owner);
        parentOf.set(child, key);
        owners.get(owner)!.push(child);
        next.push(child);
      }
    }
    frontier = next.sort((a, b) => rank.get(ownerOf.get(a)!)! - rank.get(ownerOf.get(b)!)!);
  }
  return { owners, parentOf };
}

/**
 * One slice: the club data of its positions, with each move whose position's club data is in another slice marked
 * `elsewhere`; the names of its positions and of the positions their moves lead to; and the notes those names use.
 */
function sliceOf(
  keys: string[],
  mine: ReadonlySet<string>,
  roots: ReadonlyMap<string, string>,
  nodes: Readonly<Record<string, TreeNode>>,
  names: ReadonlyMap<string, OpeningName>,
  notes: Readonly<Record<string, Strategy>>,
): ExplorerSlice {
  const slice: ExplorerSlice = { nodes: {}, names: {}, notes: {} };
  for (const key of keys) {
    const node = nodes[key];
    const moves = node.moves.map((m) => {
      const child = after(key, m.san);
      return nodes[child] && !mine.has(child) && !roots.has(child) ? { ...m, elsewhere: true as const } : m;
    });
    slice.nodes[key] = moves.some((m) => m.elsewhere) ? { ...node, moves } : node;
    for (const k of [key, ...node.moves.map((m) => after(key, m.san))]) {
      const n = names.get(k);
      if (n) slice.names[k] = n;
    }
  }
  for (const { name } of Object.values(slice.names)) {
    const found = findStrategy(notes, name);
    if (found) slice.notes[found.from] = found.strategy;
  }
  return slice;
}

/**
 * The position index, which the app loads only when a line of moves reaches a position the slices on its path may not
 * hold: after a move marked `elsewhere`, a move the club tree doesn't list, or a second move past the tree's end.
 */
function indexOf(slices: ReadonlyMap<string, ExplorerSlice>): Record<string, string> {
  const where: Record<string, string> = {};
  for (const [file, slice] of slices) for (const key of Object.keys(slice.nodes)) where[key] = file;
  for (const [file, slice] of slices) for (const key of Object.keys(slice.names)) where[key] ??= file;
  return where;
}
