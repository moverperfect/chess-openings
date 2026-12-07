import { describe, expect, it } from 'vitest';
import type { ExplorerSlice, Strategy, TreeMove, TreeNode } from '../data/types';
import { pathKeys } from './repertoire';
import { sliceSnapshot } from './slices';

/** The position after these moves ('' for the start). */
const key = (moves: string) => pathKeys(moves ? moves.split(' ') : []).at(-1)!;

/** A snapshot of these lines: every position before a line's last move lists the moves the lines play from it. */
function snapshot(lines: string[]): Record<string, TreeNode> {
  const nodes: Record<string, TreeNode> = {};
  for (const line of lines) {
    const sans = line.split(' ');
    const keys = pathKeys(sans);
    sans.forEach((san, i) => {
      const node = (nodes[keys[i]] ??= { games: 100, moves: [] });
      if (!node.moves.some((m) => m.san === san)) node.moves.push({ san, uci: '', share: 0.5, white: 1, draws: 1, black: 1 });
    });
  }
  return nodes;
}

const roots = (...moves: [string, string][]) => new Map(moves.map(([m, file]) => [key(m), file]));
/** Where each position's club data is: the slices holding it, by position key. */
function holders(slices: Map<string, ExplorerSlice>): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const [file, slice] of slices) for (const k of Object.keys(slice.nodes)) out.set(k, [...(out.get(k) ?? []), file]);
  return out;
}
const moveIn = (slice: ExplorerSlice, from: string, san: string): TreeMove | undefined => slice.nodes[key(from)]?.moves.find((m) => m.san === san);
const note = (idea: string): Strategy => ({ idea, white: '', black: '' });

describe('slicing the explorer snapshot', () => {
  const nodes = snapshot([
    'd4 d5 c4 e6 Nc3 Nf6 Bg5', // the Queen's Gambit Declined, from 1.d4 d5 2.c4…
    'd4 Nf6 c4 e6 Nc3 d5 cxd5', // …and by transposition from 1.d4 Nf6
    'e4 e6 d4 d5 e5', // the French Advance, from 1.e4 e6…
    'd4 e6 e4 d5 Nc3', // …and by transposition from 1.d4 e6
  ]);
  const start = roots(['', 'core.json'], ['e4 e6', 'e4-e6.json'], ['d4 d5', 'd4-d5.json'], ['d4 Nf6', 'd4-nf6.json'], ['d4 e6', 'd4-e6.json'], ['d4 d5 c4', 'd4-d5-c4.json']);
  const names = new Map([
    [key('d4 d5 c4 e6 Nc3 Nf6'), { eco: 'D37', name: "Queen's Gambit Declined: Three Knights Variation" }],
    [key('d4 d5 c4 e6 Nc3 Nf6 Bg5'), { eco: 'D50', name: "Queen's Gambit Declined: Modern Variation" }],
    [key('e4 e6 d4 d5 e5'), { eco: 'C02', name: 'French Defense: Advance Variation' }],
  ]);
  const notes = { "Queen's Gambit Declined": note('QGD'), 'French Defense': note('French') };
  const sliced = sliceSnapshot({ nodes, roots: start, names, notes, sizeOf: () => 0, cap: 1 });

  it("puts each position's club data in one slice: its nearest root's, ties going to the earlier root", () => {
    const held = holders(sliced.slices);
    expect([...held.keys()].sort()).toEqual(Object.keys(nodes).sort());
    for (const [k, files] of held) expect(files, k).toHaveLength(1);
    // Three moves from 1.d4 d5 2.c4, four from 1.d4 Nf6.
    expect(held.get(key('d4 d5 c4 e6 Nc3 Nf6'))).toEqual(['d4-d5-c4.json']);
    // One move from 1.e4 e6 and from 1.d4 e6: the earlier root wins.
    expect(held.get(key('e4 e6 d4'))).toEqual(['e4-e6.json']);
    expect(held.get(key('e4 e6 d4 d5'))).toEqual(['e4-e6.json']);
    expect(Object.keys(sliced.slices.get('d4-e6.json')!.nodes)).toEqual([key('d4 e6')]);
  });

  it('marks a move that leads to club data in another slice, unless it leads to a root', () => {
    const d4Nf6 = sliced.slices.get('d4-nf6.json')!;
    expect(moveIn(d4Nf6, 'd4 Nf6 c4 e6 Nc3', 'd5')?.elsewhere).toBe(true);
    expect(moveIn(sliced.slices.get('d4-e6.json')!, 'd4 e6', 'e4')?.elsewhere).toBe(true);
    expect(moveIn(sliced.slices.get('e4-e6.json')!, 'e4 e6', 'd4')?.elsewhere).toBeUndefined(); // the same slice
    expect(moveIn(sliced.slices.get('core.json')!, 'd4', 'd5')?.elsewhere).toBeUndefined(); // a root
    expect(moveIn(sliced.slices.get('d4-d5-c4.json')!, 'd4 d5 c4 e6 Nc3 Nf6', 'Bg5')?.elsewhere).toBeUndefined(); // a leaf
    expect(nodes[key('d4 Nf6 c4 e6 Nc3')].moves[0].elsewhere).toBeUndefined(); // the input is left alone
  });

  it('gives each slice the names of its positions and of the positions their moves lead to, and their notes', () => {
    const qgd = key('d4 d5 c4 e6 Nc3 Nf6');
    expect(sliced.slices.get('d4-nf6.json')!.names[qgd]).toEqual(names.get(qgd));
    expect(sliced.slices.get('d4-nf6.json')!.notes).toEqual({ "Queen's Gambit Declined": notes["Queen's Gambit Declined"] });
    expect(sliced.slices.get('d4-d5-c4.json')!.names[key('d4 d5 c4 e6 Nc3 Nf6 Bg5')]).toBeDefined();
    expect(sliced.slices.get('core.json')!.names).toEqual({});
  });

  it("indexes each position's slice, and a slice holding each named leaf's name", () => {
    expect(sliced.where[key('d4 d5 c4 e6 Nc3 Nf6')]).toBe('d4-d5-c4.json');
    expect(sliced.where[key('d4 e6 e4')]).toBe('e4-e6.json');
    expect(sliced.where[key('d4 d5 c4 e6 Nc3 Nf6 Bg5')]).toBe('d4-d5-c4.json');
    expect(sliced.where[key('e4 e6 d4 d5 e5')]).toBe('e4-e6.json');
    expect(Object.keys(sliced.where)).toHaveLength(Object.keys(nodes).length + 2);
  });

  it('keeps the roots it was given, in order', () => {
    expect([...sliced.roots]).toEqual([...start]);
  });
});

describe('a slice over the cap', () => {
  const nodes = snapshot(['e4 e5 Nf3 Nc6 Bc4 Bc5 c3', 'e4 e5 Nf3 Nc6 Bc4 Nf6 d3', 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4', 'e4 e5 Nf3 d6 d4 exd4']);
  const start = roots(['', 'core.json'], ['e4 e5', 'e4-e5.json']);
  const positions = (slice: ExplorerSlice) => Object.keys(slice.nodes).length;
  const split = (cap: number) => sliceSnapshot({ nodes, roots: start, names: new Map(), notes: {}, sizeOf: positions, cap });

  it("makes only as many of its root's children roots as it needs, heaviest first, then splits any new slice still over", () => {
    // 2.Nf3 is 9 positions; under it 2…Nc6 is 6 and 2…d6 is 2, so 2…Nc6 alone brings 2.Nf3 down to 3; under 2…Nc6,
    // 3.Bc4 is 3 and 3.Bb5 is 2, so 3.Bc4 alone brings it down to 3.
    const { roots: out, slices } = split(3);
    expect([...slices].map(([file, slice]) => [file, positions(slice)])).toEqual([
      ['core.json', 2],
      ['e4-e5.json', 1],
      ['e4-e5-nf3.json', 3],
      ['e4-e5-nf3-nc6.json', 3],
      ['e4-e5-nf3-nc6-bc4.json', 3],
    ]);
    expect(out.get(key('e4 e5 Nf3 Nc6 Bc4'))).toBe('e4-e5-nf3-nc6-bc4.json');
    expect(out.size).toBe(slices.size);
  });

  it('makes the next heaviest child a root when the heaviest is not enough, and the first of two as heavy', () => {
    expect([...split(2).slices].map(([file, slice]) => [file, positions(slice)])).toEqual([
      ['core.json', 2],
      ['e4-e5.json', 1],
      ['e4-e5-nf3.json', 1],
      ['e4-e5-nf3-nc6.json', 1],
      ['e4-e5-nf3-d6.json', 2],
      ['e4-e5-nf3-nc6-bc4.json', 2],
      ['e4-e5-nf3-nc6-bb5.json', 2],
      ['e4-e5-nf3-nc6-bc4-bc5.json', 1],
    ]);
  });

  it('keeps every position, each in one slice, however far it splits', () => {
    for (const cap of [0, 1, 2, 3, 100]) {
      const held = holders(split(cap).slices);
      expect([...held.keys()].sort(), `cap ${cap}`).toEqual(Object.keys(nodes).sort());
      for (const [k, files] of held) expect(files, `cap ${cap}: ${k}`).toHaveLength(1);
    }
  });

  it('stops splitting a slice that holds nothing but its root', () => {
    const { slices } = split(0);
    expect(slices.size).toBe(Object.keys(nodes).length);
    for (const slice of slices.values()) expect(positions(slice)).toBe(1);
  });

  it('is left alone when under the cap', () => {
    expect([...split(100).slices.keys()]).toEqual(['core.json', 'e4-e5.json']);
  });
});
