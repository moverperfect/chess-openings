import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { STRATEGIES } from '../data/strategies';
import type { Side } from '../data/types';
import {
  badgeLabel,
  candidatesAt,
  groupHits,
  linesEndingAt,
  repertoireHits,
  strategyFor,
  toOpening,
  treeNames,
  treeNodes,
  walk,
} from './explorer';
import { buildRepertoire, childKey, positionKey, type BuiltRepertoire } from './repertoire';
import { stubOf } from './repertoire-store';
import { CATALOG } from '../data/catalog';
import { nameAndParents } from './strategy';
import { buildAll, loadAllSlices } from '../test/eager';

loadAllSlices();
const reps = buildAll();
const fenOf = (key: string) => `${key} 0 1`;

describe('club move snapshot', () => {
  it('only holds legal moves, and childKey gives the position after each', () => {
    for (const [key, node] of Object.entries(treeNodes())) {
      for (const m of node.moves) {
        const chess = new Chess(fenOf(key));
        expect(() => chess.move(m.san), `${m.san} in ${key}`).not.toThrow();
        expect(childKey(key, m.san), `${m.san} in ${key}`).toBe(positionKey(chess.fen()));
      }
    }
  });

  it('offers every repertoire move in every repertoire position', () => {
    for (const rep of reps) {
      for (const [key, edges] of rep.edgesByKey) {
        const sans = candidatesAt(reps, fenOf(key), undefined).map((c) => c.san);
        for (const e of edges) expect(sans, `${rep.spec.name}: ${e.san} in ${key}`).toContain(e.san);
      }
    }
  });
});

describe('strategy notes', () => {
  const names = new Set(Object.values(treeNames()).map((n) => n.name));
  const families = new Set([...names].map((n) => toOpening({ eco: '', name: n }).family));

  it('cover every opening name in the snapshot, directly or through a parent', () => {
    for (const name of names) expect(strategyFor(name), name).toBeDefined();
  });

  it('give every opening a repertoire line reaches a note of its own', () => {
    for (const rep of reps) {
      for (const edges of rep.edgesByKey.values()) {
        for (const e of edges) {
          const named = treeNames()[positionKey(e.fenAfter)];
          if (named) expect(STRATEGIES[named.name], `${rep.spec.name}: ${named.name}`).toBeDefined();
        }
      }
    }
  });

  it('are keyed by real opening names (no typos)', () => {
    for (const key of Object.keys(STRATEGIES)) expect(names.has(key) || families.has(key), key).toBe(true);
  });

  it('fill in every field', () => {
    for (const [key, s] of Object.entries(STRATEGIES)) {
      for (const field of [s.idea, s.white, s.black]) expect(field.trim().length, key).toBeGreaterThan(20);
    }
  });

  it('fall back from a variation to its parents', () => {
    expect(nameAndParents('A: B, C')).toEqual(['A: B, C', 'A: B', 'A']);
    expect(strategyFor('Four Knights Game: Made-up Variation')?.from).toBe('Four Knights Game');
  });
});

describe('walk', () => {
  it('names the position and keeps the name through unnamed moves', () => {
    const steps = walk(reps, ['e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4']);
    expect(steps[5].opening?.name).toBe('Four Knights Game');
    expect(steps[5].renamed).toBe(true);
    expect(steps[7].opening?.short).toBe('Rubinstein Variation');
    expect(steps[7].hits.find((h) => h.rep.side === 'black')?.own).toBe(true);
  });

  it('stops at an illegal move', () => {
    expect(walk(reps, ['e4', 'e4', 'Nf3'])).toHaveLength(1);
  });
});

describe('repertoire hits', () => {
  it('group the fourteen White repertoires when they share an explanation', () => {
    const key = positionKey(new Chess().fen());
    const groups = groupHits(repertoireHits(reps, key, 'e4'));
    const own = groups.filter((g) => g.own);
    expect(own.flatMap((g) => g.hits).filter((h) => h.rep.side === 'white')).toHaveLength(14);
  });

  it('find where each line hands over to its plan, unless it transposes into another line', () => {
    for (const rep of reps) {
      for (const line of rep.lines) {
        const end = line.plies[line.plies.length - 1].fenAfter;
        const transposes = rep.edgesByKey.has(positionKey(end));
        expect(linesEndingAt(reps, end).some((x) => x.line === line), line.spec.id).toBe(!transposes);
      }
    }
  });
});

/** The ★ and ✓ badge labels on `san` after `sans`. */
function badges(all: BuiltRepertoire[], sans: string[], san: string) {
  const chess = new Chess();
  for (const s of sans) chess.move(s);
  const hits = repertoireHits(all, positionKey(chess.fen()), san);
  const own = hits.filter((h) => h.own);
  const prep = hits.filter((h) => !h.own);
  return { own: own.length ? badgeLabel(own, all) : undefined, prep: prep.length ? badgeLabel(prep, all) : undefined };
}

describe('badge labels', () => {
  const moves = (s: string) => (s ? s.split(' ') : []);

  it('use a group label on a move every repertoire sharing their first moves plays', () => {
    expect(badges(reps, [], 'e4')).toEqual({ own: 'your 1.e4 repertoires', prep: 'your repertoires vs 1.e4' });
    expect(badges(reps, moves('e4'), 'e5')).toEqual({ own: 'your 1.e4 e5 repertoires', prep: 'your 1.e4 e5 repertoires' });
  });

  it('name the repertoire once a move belongs to one', () => {
    expect(badges(reps, moves('e4'), 'c5')).toEqual({ prep: 'Sicilian 2.c3' });
    expect(badges(reps, moves('e4 e5 Nf3 Nc6 Bb5'), 'Nf6')).toEqual({ own: 'Berlin 3…Nf6' });
    expect(badges(reps, moves('e4 e5 Nf3 Nc6 Nc3 Nf6'), 'Bb5')).toEqual({ own: 'Spanish 4.Bb5', prep: 'Four Knights' });
  });

  it('name the most specific repertoire, and how many more, when no group label fits exactly', () => {
    // 2.Nf3 and 2…Nc6: the 1…e5 sidelines repertoire plays them past its trunk (in the Ponziani), so no group label
    // fits the Black hits. 3…Nf6: the Philidor is a 1.e4 e5 repertoire too, but it never meets it, and the Nimzowitsch
    // reaches it by 1.e4 Nc6 2.Nf3 e5 3.Nc3.
    expect(badges(reps, moves('e4 e5'), 'Nf3')).toEqual({ own: 'your 1.e4 e5 repertoires', prep: 'Four Knights +4' });
    expect(badges(reps, moves('e4 e5 Nf3'), 'Nc6')).toEqual({ own: 'Four Knights +4', prep: 'Spanish 4.Bb5 +3' });
    expect(badges(reps, moves('e4 e5 Nf3 Nc6 Nc3'), 'Nf6')).toEqual({ own: 'Four Knights', prep: 'Spanish 4.Bb5 +3' });
    // The Rubinstein: the Four Knights' 4…Nd4, which the Berlin reaches by 3.Bb5 Nf6 4.Nc3.
    expect(badges(reps, moves('e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5'), 'Nd4')).toEqual({ own: 'Four Knights +1', prep: 'Spanish 4.Bb5' });
  });

  it('read the same on the trunks before a repertoire’s lines load, where the stubs know every repertoire there', () => {
    const stubs = CATALOG.map(stubOf);
    const ids = (all: BuiltRepertoire[], sans: string[], san: string) => {
      const chess = new Chess();
      for (const s of sans) chess.move(s);
      return repertoireHits(all, positionKey(chess.fen()), san).map((h) => h.rep.spec.id).join(' ');
    };
    let compared = 0;
    for (const meta of CATALOG) {
      const sans = meta.trunk.map((m) => m.san);
      for (let i = 0; i < sans.length; i++) {
        const before = sans.slice(0, i);
        if (ids(stubs, before, sans[i]) !== ids(reps, before, sans[i])) continue; // a loaded repertoire's lines add to it
        compared++;
        expect(badges(stubs, before, sans[i]), `${meta.id}: ${sans.slice(0, i + 1).join(' ')}`).toEqual(badges(reps, before, sans[i]));
      }
    }
    expect(compared).toBeGreaterThan(20);
  });

  /** A made-up repertoire: its trunk and the moves its lines play past it. */
  const rep = (side: Side, name: string, trunk: string, ...more: string[]) => {
    const why = (san: string) => ({ san, why: `${san} in ${name}` });
    return buildRepertoire({
      id: name,
      name: `${side === 'white' ? 'White' : 'Black'}: ${name}`,
      side,
      tagline: '',
      trunk: moves(trunk).map(why),
      intro: '',
      principles: [],
      lines: (more.length ? more : ['']).map((m, i) => ({ id: `${name}-${i}`, name, group: '', story: '', plan: '', moves: [...moves(trunk), ...moves(m)].map(why) })),
    });
  };

  it('keep working as repertoires land against other first moves', () => {
    const library = [
      rep('white', 'Spanish 4.Bb5', 'e4 e5 Nf3', 'Nc6 Nc3 Nf6 Bb5'),
      rep('white', 'Sicilian 2.c3', 'e4 c5', 'c3'),
      rep('white', 'French 3.e5', 'e4 e6 d4 d5', 'e5'),
      rep('black', 'Italian 3…Bc5', 'e4 e5 Nf3 Nc6 Bc4', 'Bc5'),
      rep('black', 'French 3…c5', 'e4 e6 d4 d5', 'e5 c5'),
      rep('black', 'QGD 2…e6', 'd4 d5 c4 e6'),
      rep('black', 'London 2…Nf6', 'd4 d5 Bf4', 'Nf6'),
      rep('black', 'Rare 1.d4 e6', 'd4 e6', 'e4 d5'),
    ];
    expect(badges(library, [], 'e4')).toEqual({ own: 'your 1.e4 repertoires', prep: 'your repertoires vs 1.e4' });
    expect(badges(library, [], 'd4')).toEqual({ prep: 'your repertoires vs 1.d4' });
    // The Rare repertoire meets 1.d4 with 1…e6, so 1…d5 names the move.
    expect(badges(library, moves('d4'), 'd5')).toEqual({ own: 'your 1.d4 d5 repertoires' });
    expect(badges(library, moves('d4 d5'), 'c4')).toEqual({ prep: 'QGD 2…e6' });
    expect(badges(library, moves('e4'), 'e6')).toEqual({ own: 'French 3…c5', prep: 'French 3.e5' });
    expect(badges(library, moves('e4 e5 Nf3 Nc6'), 'Bc4')).toEqual({ prep: 'Italian 3…Bc5' });
    // The French by transposition from 1.d4 e6: two of five Black repertoires, which get there by different moves.
    expect(badges(library, moves('d4 e6 e4'), 'd5')).toEqual({ own: 'French 3…c5 +1', prep: 'French 3.e5' });
  });

  it('name the most specific repertoire when one of the hits reaches the move by transposition', () => {
    // The Spanish Four Knights' 4.Bb5 is in its trunk; a Petroff repertoire gets there by 2…Nf6 3.Nc3 Nc6. Together
    // they are every White 1.e4 e5 repertoire, but the Petroff's trunk doesn't lead to this move.
    const library = [rep('white', 'Spanish 4.Bb5', 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5'), rep('white', 'Petroff 3.Nc3', 'e4 e5 Nf3 Nf6', 'Nc3 Nc6 Bb5')];
    expect(badges(library, moves('e4 e5 Nf3 Nc6 Nc3 Nf6'), 'Bb5')).toEqual({ own: 'Spanish 4.Bb5 +1' });
    expect(badges(library, moves('e4'), 'e5')).toEqual({ prep: 'your 1.e4 e5 repertoires' });
  });
});
