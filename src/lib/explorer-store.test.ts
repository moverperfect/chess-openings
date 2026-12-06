import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { CATALOG, SLICE_ROOTS } from '../data/catalog';
import { STRATEGIES } from '../data/strategies';
import { SLICE_FILES, WHERE, buildAll, mergeSlices } from '../test/eager';
import { ensureSlicesFor, loadSliceOnce, names, nodes, slicesOnPath, slicesReadyFor } from './explorer-store';
import { pathKeys, positionKey } from './repertoire';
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

  it("find every position of every repertoire line, its name and its moves' names, in the slices on that line's path", () => {
    const checked = new Set<string>(); // lines share their early moves: check each position once per set of slices
    for (const rep of buildAll()) {
      for (const line of rep.lines) {
        const sans = line.plies.map((e) => e.san);
        const files = slicesOnPath(sans);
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
    // 2.Bc4 Bc5 isn't in the snapshot, but 3.Nf3 Nc6 lands on the Giuoco Piano, which lives in the 3.Bc4 slice.
    const detour = ['e4', 'e5', 'Bc4', 'Bc5', 'Nf3', 'Nc6'];
    const giuoco = pathKeys(detour).at(-1)!;
    expect(full.nodes[giuoco]).toBeDefined();
    expect(nodes[giuoco]).toBeUndefined();
    expect(slicesReadyFor(detour)).toBe(false); // until the index has named the 3.Bc4 slice and it has loaded
    await ensureSlicesFor(detour);
    expect(slicesReadyFor(detour)).toBe(true);
    expect(nodes[giuoco]).toEqual(full.nodes[giuoco]);
  });

  it("doesn't need the position index for a line that simply ends past the tree", () => {
    // Every repertoire line's last position is reached by a move its previous position lists, or has club data.
    for (const rep of buildAll()) {
      for (const line of rep.lines) {
        const sans = line.plies.map((e) => e.san);
        const files = slicesOnPath(sans);
        const part = mergeSlices(files);
        const keys = pathKeys(sans);
        const missing = keys.filter((k, i) => !part.nodes[k] && !(i > 0 && part.nodes[keys[i - 1]]?.moves.some((m) => m.san === sans[i - 1])));
        expect(missing, line.spec.id).toEqual([]);
      }
    }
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
