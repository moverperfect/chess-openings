import { describe, expect, it } from 'vitest';
import { CATALOG } from '../data/catalog';
import type { RepertoireMeta, Side } from '../data/types';
import { groupCatalog } from './catalog-groups';
import { countLines, groupLabel } from './library';
import type { LineProgress, Progress } from './srs';

const meta = (id: string, side: Side, trunk: string): RepertoireMeta => ({
  id,
  name: `${side === 'white' ? 'White' : 'Black'}: ${id}`,
  side,
  tagline: '',
  trunk: trunk.split(' ').map((san) => ({ san, why: `${san} in ${id}` })),
});

/** Group labels and the ids in each group, colour by colour. */
const shape = (metas: RepertoireMeta[]) =>
  groupCatalog(metas).map((c) => ({ side: c.side, label: c.label, groups: c.groups.map((g) => [g.label, ...g.reps.map((m) => m.id)]) }));

describe('grouping the catalogue', () => {
  it('lists every repertoire once, White first, by the opponent’s first move, in catalogue order', () => {
    const metas = [
      meta('spanish', 'white', 'e4 e5 Nf3'),
      meta('berlin', 'black', 'e4 e5 Nf3 Nc6 Bb5 Nf6'),
      meta('sicilian', 'white', 'e4 c5'),
      meta('qgd', 'black', 'd4 d5 c4 e6'),
      meta('scotch', 'white', 'e4 e5 Nf3 Nc6 Nc3 Nf6'),
      meta('italian', 'black', 'e4 e5 Nf3 Nc6 Bc4'),
    ];
    expect(shape(metas)).toEqual([
      {
        side: 'white',
        label: 'White · 1.e4',
        groups: [
          ['vs 1…e5', 'spanish', 'scotch'],
          ['vs 1…c5', 'sicilian'],
        ],
      },
      {
        side: 'black',
        label: 'Black',
        groups: [
          ['vs 1.e4', 'berlin', 'italian'],
          ['vs 1.d4', 'qgd'],
        ],
      },
    ]);
  });

  it('names White’s first move in each group when White’s repertoires open differently', () => {
    const metas = [meta('spanish', 'white', 'e4 e5 Nf3'), meta('london', 'white', 'd4 d5 Bf4'), meta('catalan', 'white', 'd4 Nf6 c4')];
    expect(shape(metas)).toEqual([
      {
        side: 'white',
        label: 'White',
        groups: [
          ['1.e4 e5', 'spanish'],
          ['1.d4 d5', 'london'],
          ['1.d4 Nf6', 'catalan'],
        ],
      },
    ]);
  });

  it('puts a repertoire whose trunk stops before the opponent’s first move in a group of its own', () => {
    const metas = [meta('e4', 'white', 'e4'), meta('sicilian', 'white', 'e4 c5')];
    expect(shape(metas)[0].groups).toEqual([
      ['vs any reply', 'e4'],
      ['vs 1…c5', 'sicilian'],
    ]);
  });

  it('leaves out a colour with no repertoires', () => {
    expect(shape([meta('berlin', 'black', 'e4 e5 Nf3 Nc6 Bb5 Nf6')]).map((c) => c.side)).toEqual(['black']);
  });

  it('covers every repertoire in the real catalogue exactly once', () => {
    const ids = groupCatalog(CATALOG).flatMap((c) => c.groups.flatMap((g) => g.reps.map((m) => m.id)));
    expect([...ids].sort()).toEqual(CATALOG.map((m) => m.id).sort());
  });
});

describe('group labels', () => {
  const library = [
    meta('spanish', 'white', 'e4 e5 Nf3'),
    meta('scotch', 'white', 'e4 e5 Nf3 Nc6 Nc3 Nf6'),
    meta('philidor', 'white', 'e4 e5 Nf3 d6'),
    meta('sicilian', 'white', 'e4 c5'),
    meta('italian', 'black', 'e4 e5 Nf3 Nc6 Bc4'),
    meta('french', 'black', 'e4 e6 d4 d5'),
    meta('qgd', 'black', 'd4 d5 c4 e6'),
    meta('london', 'black', 'd4 d5 Bf4'),
    meta('rare', 'black', 'd4 e6'),
  ];
  /** The label for a move `plies` into the game, played on their trunks by `onTrunk` and past theirs by `past`. */
  const label = (side: Side, plies: number, onTrunk: string[], past: string[] = [], all = library) =>
    groupLabel({
      side,
      plies,
      trunks: onTrunk.map((id) => all.find((m) => m.id === id)!.trunk.map((t) => t.san)),
      ids: new Set([...onTrunk, ...past]),
      all,
    });

  it('name the moves the repertoires share, up to this move', () => {
    expect(label('white', 1, ['spanish', 'scotch', 'philidor', 'sicilian'])).toBe('your 1.e4 repertoires');
    expect(label('white', 2, ['spanish', 'scotch', 'philidor'])).toBe('your 1.e4 e5 repertoires');
    expect(label('black', 1, ['qgd', 'london', 'rare'])).toBe('your repertoires vs 1.d4');
  });

  it('go no further than the first two moves', () => {
    expect(label('white', 3, ['spanish', 'scotch', 'philidor'])).toBe('your 1.e4 e5 repertoires');
  });

  it('name your own move when another repertoire answers differently', () => {
    // The Rare repertoire answers 1.d4 with 1…e6, so 1…d5 isn't "your repertoires vs 1.d4".
    expect(label('black', 2, ['qgd', 'london'])).toBe('your 1.d4 d5 repertoires');
  });

  it('give none when only some of the repertoires sharing those moves are there', () => {
    // 2…Nc6: the Philidor is a 1.e4 e5 repertoire too, but it never meets it.
    expect(label('white', 4, ['scotch'], ['spanish'])).toBeUndefined();
  });

  it('give none when a repertoire reaches the move by transposition from other moves', () => {
    // 1.d4 e6 2.e4 d5 is the French's trunk, and in the Rare repertoire's lines.
    expect(label('black', 4, ['french'], ['rare'])).toBeUndefined();
  });

  it('fall back to the colour when every repertoire of it is there but they share no first move', () => {
    const two = [meta('spanish', 'white', 'e4 e5 Nf3'), meta('london', 'white', 'd4 d5 Bf4'), meta('qgd', 'black', 'd4 d5 c4 e6')];
    expect(label('white', 3, ['spanish', 'london'], [], two)).toBe('your White repertoires');
    expect(label('white', 3, ['spanish', 'london'], [], [...two, meta('catalan', 'white', 'd4 Nf6 c4')])).toBeUndefined();
  });
});

const DAY = 24 * 60 * 60 * 1000;
const NOW = 1_000 * DAY;
/** A line seen before, due `dueIn` days from NOW (negative: overdue), in Leitner box `box`. */
const seen = (dueIn: number, box = 1): LineProgress => ({ box, due: NOW + dueIn * DAY, attempts: 1, cleanRuns: 1, lastPlayed: NOW - DAY, lastMistakes: 0 });

describe('counting lines', () => {
  it('counts each line of the repertoire by status, ignoring progress for lines it no longer has', () => {
    const progress: Progress = { a: seen(-1), b: seen(2), c: seen(10, 5), gone: seen(-3) };
    expect(countLines(['a', 'b', 'c', 'd', 'e'], progress, NOW)).toEqual({ lines: 5, due: 1, new: 2, learning: 1, mastered: 1 });
  });
});
