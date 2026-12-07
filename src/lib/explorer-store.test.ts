import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { CATALOG, SLICE_ROOTS } from '../data/catalog';
import { STRATEGIES } from '../data/strategies';
import { SLICE_FILES, WHERE, buildAll, mergeSlices } from '../test/eager';
import { ensureSlicesFor, loadSliceOnce, missingOn, names, nodes, slicesOnPath, slicesReadyFor } from './explorer-store';
import { pathKeys, positionKey } from './repertoire';
import { SLICE_CAP, sliceSnapshot } from './slices';
import { findStrategy } from './strategy';

const START = positionKey(new Chess().fen());
const full = mergeSlices(Object.keys(SLICE_FILES));
const children = new Map<string, string>();
/** The position after `san` from `key`, memoised: the coverage test below asks for the same ones many times. */
const childKey = (key: string, san: string) => {
  const k = `${key}|${san}`;
  let child = children.get(k);
  if (child === undefined) {
    const chess = new Chess(`${key} 0 1`);
    chess.move(san);
    children.set(k, (child = positionKey(chess.fen())));
  }
  return child;
};

/** The slices the explorer store loads for these moves: those on the path, then those the position index names for positions they miss. */
function storeSlicesFor(sans: string[]): string[] {
  const files = slicesOnPath(sans);
  const missing = missingOn(sans, mergeSlices(files).nodes);
  return missing.length ? [...new Set([...files, ...missing.flatMap((key) => WHERE[key] ?? [])])] : files;
}

/** A slice's size as the app downloads it, gzipped. */
async function gzipped(slice: object): Promise<number> {
  const stream = new Blob([JSON.stringify(slice)]).stream().pipeThrough(new CompressionStream('gzip'));
  return (await new Response(stream).arrayBuffer()).byteLength;
}

describe('explorer slices', () => {
  it('have one file per root', () => {
    expect(Object.values(SLICE_ROOTS).sort()).toEqual(Object.keys(SLICE_FILES).sort());
    expect(new Set(Object.values(SLICE_ROOTS)).size).toBe(Object.keys(SLICE_ROOTS).length);
  });

  it('start at the start position (core) and at every position two plies in', () => {
    expect(SLICE_ROOTS[START]).toBe('core.json');
    let twoPly = 0;
    for (const m1 of full.nodes[START].moves) {
      const after1 = childKey(START, m1.san);
      for (const m2 of full.nodes[after1]?.moves ?? []) {
        const after2 = childKey(after1, m2.san);
        if (full.nodes[after2]) {
          twoPly++;
          expect(SLICE_ROOTS[after2], `${m1.san} ${m2.san}`).toBeDefined();
        }
      }
    }
    expect(twoPly).toBeGreaterThan(5);
  });

  it("start at every position three plies into a repertoire's lines", () => {
    for (const rep of buildAll()) {
      for (const line of rep.lines) {
        if (line.plies.length < 3) continue;
        const key = positionKey(line.plies[2].fenAfter);
        if (full.nodes[key]) expect(SLICE_ROOTS[key], `${rep.spec.id}: ${line.spec.id}`).toBeDefined();
      }
    }
  });

  it("start at every repertoire's scope position", () => {
    for (const meta of CATALOG) {
      const scope = pathKeys(meta.trunk.map((m) => m.san)).at(-1)!;
      expect(SLICE_ROOTS[scope], meta.id).toBeDefined();
    }
  });

  it("hold each position's club data in one slice only", () => {
    const seen = new Map<string, string>();
    for (const [file, slice] of Object.entries(SLICE_FILES)) {
      for (const key of Object.keys(slice.nodes)) {
        expect(seen.get(key), `${key} is in ${file} too`).toBeUndefined();
        seen.set(key, file);
      }
    }
  });

  it('are what the slicing rule makes of their club data, `elsewhere` marks and index included (re-run npm run build-explorer)', () => {
    // Given the same roots, slicing the club data again must give back every slice and the index exactly, so a stale or
    // hand-edited slice, a missing or extra `elsewhere` mark, or an index entry pointing at the wrong slice fails here.
    const unmarked = Object.fromEntries(
      Object.entries(full.nodes).map(([key, node]) => [key, { ...node, moves: node.moves.map(({ elsewhere: _, ...m }) => m) }]),
    );
    const rebuilt = sliceSnapshot({
      nodes: unmarked,
      roots: new Map(Object.entries(SLICE_ROOTS)),
      names: new Map(Object.entries(full.names)),
      notes: STRATEGIES,
      sizeOf: () => 0, // the roots already include every split
      cap: SLICE_CAP,
    });
    expect([...rebuilt.roots]).toEqual(Object.entries(SLICE_ROOTS));
    expect(Object.fromEntries(rebuilt.slices)).toEqual(SLICE_FILES);
    expect(rebuilt.where).toEqual(WHERE);
  });

  it(`are at most ${SLICE_CAP / 1000} KB gzipped, unless they hold nothing but their root`, async () => {
    for (const [file, slice] of Object.entries(SLICE_FILES)) {
      if (Object.keys(slice.nodes).length > 1) expect(await gzipped(slice), file).toBeLessThanOrEqual(SLICE_CAP);
    }
  });

  it('hold the strategy notes as written in src/data/strategies (re-run npm run build-explorer after editing one)', () => {
    for (const [file, slice] of Object.entries(SLICE_FILES)) {
      for (const [name, note] of Object.entries(slice.notes)) expect(note, `${file}: ${name}`).toEqual(STRATEGIES[name]);
      for (const { name } of Object.values(slice.names)) {
        expect(findStrategy(slice.notes, name), `${file}: ${name}`).toEqual(findStrategy(STRATEGIES, name));
      }
    }
  });

  it('tag each position with the repertoires that play a move there or end a line there, past their trunks (re-run npm run build-explorer)', () => {
    const expected = new Map<string, string[]>();
    for (const rep of buildAll()) {
      const trunk = new Set(pathKeys(rep.spec.trunk.map((m) => m.san)).slice(0, -1));
      const keys = new Set([...rep.edgesByKey.keys(), ...rep.lines.map((l) => positionKey(l.plies.at(-1)!.fenAfter))]);
      for (const key of keys) if (!trunk.has(key)) expected.set(key, [...(expected.get(key) ?? []), rep.spec.id]);
    }
    for (const [file, slice] of Object.entries(SLICE_FILES)) {
      for (const [key, node] of Object.entries(slice.nodes)) expect(node.reps, `${file}: ${key}`).toEqual(expected.get(key));
    }
  });

  it("find every position of every repertoire line, its name and its moves' names, in the slices the store loads for that line", () => {
    const checked = new Set<string>(); // lines share their early moves: check each position once per set of slices
    for (const rep of buildAll()) {
      for (const line of rep.lines) {
        const sans = line.plies.map((e) => e.san);
        const files = storeSlicesFor(sans);
        expect(files[0]).toBe('core.json');
        const part = mergeSlices(files);
        for (const [i, key] of pathKeys(sans).entries()) {
          if (checked.has(`${files.join('|')}|${key}|${i < sans.length}`)) continue;
          checked.add(`${files.join('|')}|${key}|${i < sans.length}`);
          const where = `${line.spec.id} after ${sans.slice(0, i).join(' ') || 'the start'}`;
          if (i < sans.length) expect(part.nodes[key], where).toBeDefined();
          expect(part.nodes[key], where).toEqual(full.nodes[key]);
          expect(part.names[key], where).toEqual(full.names[key]);
          for (const m of part.nodes[key]?.moves ?? []) {
            expect(part.names[childKey(key, m.san)], `${where}: ${m.san}`).toEqual(full.names[childKey(key, m.san)]);
          }
        }
      }
    }
  });
});

describe('explorer store', () => {
  const sans = ['e4', 'e5', 'Nf3'];

  it('loads each slice once, however often it is asked', () => {
    expect(loadSliceOnce('core.json')).toBe(loadSliceOnce('core.json'));
  });

  it('loads core and the slices on the path, then reads them synchronously', async () => {
    expect(slicesOnPath(sans)).toEqual(['core.json', SLICE_ROOTS[pathKeys(['e4', 'e5']).at(-1)!], SLICE_ROOTS[pathKeys(sans).at(-1)!]]);
    expect(slicesReadyFor(sans)).toBe(false);
    await Promise.all([ensureSlicesFor(sans), ensureSlicesFor(sans)]);
    expect(slicesReadyFor(sans)).toBe(true);
    expect(nodes[START]).toEqual(full.nodes[START]);
    expect(names[pathKeys(sans).at(-1)!]?.name).toBe("King's Knight Opening");
  });

  it('finds a position reached by a detour off the club tree, through the position index', async () => {
    // 2.Bc4 Bc5 3.c3 Nf6 isn't in the snapshot, but 4.Nf3 Nc6 lands on the Giuoco Piano after 4.c3 Nf6, which lives
    // in the 4.c3 slice, without passing its root.
    const detour = ['e4', 'e5', 'Bc4', 'Bc5', 'c3', 'Nf6', 'Nf3', 'Nc6'];
    const giuoco = pathKeys(detour).at(-1)!;
    expect(full.nodes[giuoco]).toBeDefined();
    expect(SLICE_ROOTS[giuoco]).toBeUndefined();
    expect(nodes[giuoco]).toBeUndefined();
    expect(slicesReadyFor(detour)).toBe(false); // until the index has named the 4.c3 slice and it has loaded
    await ensureSlicesFor(detour);
    expect(slicesReadyFor(detour)).toBe(true);
    expect(nodes[giuoco]).toEqual(full.nodes[giuoco]);
  });

  it('finds the club data a listed move transposes into, in a slice not on the path, through the position index', async () => {
    // Black's 1.d4 d5 2.Nf3 Nf6 3.c4 e6 is the Queen's Gambit Declined, nearer the 1.d4 d5 2.c4 root than 1.d4 d5's.
    const qgd = ['d4', 'd5', 'Nf3', 'Nf6', 'c4', 'e6'];
    const [before, key] = pathKeys(qgd).slice(-2);
    expect(full.nodes[before].moves.find((m) => m.san === 'e6')?.elsewhere).toBe(true);
    expect(full.nodes[key]).toBeDefined();
    expect(mergeSlices(slicesOnPath(qgd)).nodes[key]).toBeUndefined();
    expect(nodes[key]).toBeUndefined();
    await Promise.all(slicesOnPath(qgd).map(loadSliceOnce));
    expect(slicesReadyFor(qgd)).toBe(false); // until the index has named the 1.d4 d5 2.c4 slice and it has loaded
    await ensureSlicesFor(qgd);
    expect(slicesReadyFor(qgd)).toBe(true);
    expect(nodes[key]).toEqual(full.nodes[key]);
    expect(names[key]).toEqual(full.names[key]);
  });

  it('needs the position index on a repertoire line only where it transposes into another slice', () => {
    // A line that ends past the tree, or stays in the slices on its path, never loads the index: the first position
    // those slices miss, if any, has club data elsewhere, reached by a move marked `elsewhere`.
    let transposing = 0;
    for (const rep of buildAll()) {
      for (const line of rep.lines) {
        const sans = line.plies.map((e) => e.san);
        const part = mergeSlices(slicesOnPath(sans));
        const [first] = missingOn(sans, part.nodes);
        if (!first) continue;
        transposing++;
        const keys = pathKeys(sans);
        const i = keys.indexOf(first);
        expect(full.nodes[first], line.spec.id).toBeDefined();
        expect(part.nodes[keys[i - 1]]?.moves.find((m) => m.san === sans[i - 1])?.elsewhere, line.spec.id).toBe(true);
      }
    }
    expect(transposing).toBeGreaterThan(0);
  });

  it('finds the name of a leaf position a detour reaches', async () => {
    // 1.d4 Nf6 2.e4 d6 is the Pirc by transposition: a named leaf of the 1.e4 d6 slice, not a position with club data.
    const pirc = ['d4', 'Nf6', 'e4', 'd6'];
    const key = pathKeys(pirc).at(-1)!;
    expect(full.names[key]?.name).toBe('Pirc Defense');
    await ensureSlicesFor(pirc);
    expect(names[key]).toEqual(full.names[key]);
  });
});

describe('position index', () => {
  it('names a slice holding every position in the snapshot (re-run npm run build-explorer)', () => {
    for (const key of Object.keys(full.nodes)) {
      const file = WHERE[key];
      expect(file, key).toBeDefined();
      expect(SLICE_FILES[file].nodes[key], key).toBeDefined();
    }
  });

  it('names a slice holding every named position, leaves of the tree included', () => {
    for (const key of Object.keys(full.names)) {
      const file = WHERE[key];
      expect(file, key).toBeDefined();
      expect(SLICE_FILES[file].names[key], key).toBeDefined();
    }
  });
});
