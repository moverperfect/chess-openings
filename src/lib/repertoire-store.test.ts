import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { CATALOG } from '../data/catalog';
import { buildAll, loadAllSlices } from '../test/eager';
import { linesEndingAt, repertoireHits } from './explorer';
import { positionKey } from './repertoire';
import {
  ensureRepertoire,
  ensureRepertoiresOnPath,
  getRepertoire,
  getRepertoires,
  repertoiresOnPath,
  repertoiresReadyOnPath,
  stubOf,
} from './repertoire-store';

const full = buildAll();
const stubs = CATALOG.map(stubOf);
const [spanish, scotch, italian, e5Sidelines, philidor, sicilian, french, scandinavian, caroKann, pirc, modern, alekhine, owen, nimzowitsch, blackFourKnights, blackItalian, , blackE5Quiet, blackE5Gambits] =
  CATALOG.map((m) => m.id);

describe('repertoire stubs', () => {
  it('give every trunk move the badge and explanation the full repertoire gives it', () => {
    for (const [i, meta] of CATALOG.entries()) {
      const chess = new Chess();
      for (const m of meta.trunk) {
        const key = positionKey(chess.fen());
        chess.move(m.san);
        const [stubHit] = repertoireHits([stubs[i]], key, m.san);
        const [fullHit] = repertoireHits([full[i]], key, m.san);
        expect(stubHit, `${meta.id}: ${m.san}`).toBeDefined();
        expect(stubHit.own).toBe(fullHit.own);
        const { why, detail, arrows, avoid } = fullHit.edge;
        expect({ why: stubHit.edge.why, detail: stubHit.edge.detail, arrows: stubHit.edge.arrows, avoid: stubHit.edge.avoid }).toEqual({ why, detail, arrows, avoid });
      }
    }
  });

  it('never say the book ends, so there is no plan card or line to practise', () => {
    for (const meta of CATALOG) {
      const chess = new Chess();
      for (const m of meta.trunk) {
        chess.move(m.san);
        expect(linesEndingAt(stubs, chess.fen()), `${meta.id} after ${m.san}`).toEqual([]);
      }
    }
  });
});

describe('repertoire store', () => {
  it('starts with a stub for every repertoire, in display order', () => {
    expect(getRepertoires().map((r) => [r.spec.id, r.stub])).toEqual(CATALOG.map((m) => [m.id, true]));
  });

  it('loads the repertoires whose scope position is on the path', () => {
    // The Black 1…e5 sidelines and gambits take over at 1.e4 e5, so every path through it needs them.
    expect(repertoiresOnPath(['e4', 'e5'])).toEqual([blackE5Quiet, blackE5Gambits]);
    expect(repertoiresOnPath(['e4', 'e5', 'Nf3', 'Nc6'])).toEqual([e5Sidelines, blackE5Quiet, blackE5Gambits]);
    expect(repertoiresOnPath(['e4', 'e5', 'Nf3', 'd6'])).toEqual([e5Sidelines, philidor, blackE5Quiet, blackE5Gambits]);
    expect(repertoiresOnPath(['e4', 'c5'])).toEqual([sicilian]);
    expect(repertoiresOnPath(['e4', 'e6'])).toEqual([french]);
    expect(repertoiresOnPath(['e4', 'd5'])).toEqual([scandinavian]);
    expect(repertoiresOnPath(['e4', 'c6'])).toEqual([caroKann]);
    expect(repertoiresOnPath(['e4', 'd6'])).toEqual([pirc]);
    expect(repertoiresOnPath(['e4', 'g6'])).toEqual([modern]);
    expect(repertoiresOnPath(['e4', 'Nf6'])).toEqual([alekhine]);
    expect(repertoiresOnPath(['e4', 'b6'])).toEqual([owen]);
    expect(repertoiresOnPath(['e4', 'Nc6'])).toEqual([nimzowitsch]);
    expect(repertoiresOnPath(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'])).toEqual([e5Sidelines, blackItalian, blackE5Quiet, blackE5Gambits]);
    // The Four Knights by transposition, through the Petrov.
    expect(repertoiresOnPath(['e4', 'e5', 'Nf3', 'Nf6', 'Nc3', 'Nc6', 'Bb5'])).toEqual([spanish, scotch, italian, e5Sidelines, blackFourKnights, blackE5Quiet, blackE5Gambits]);
  });

  it('also loads, once the slices on the path are in, the repertoires a transposition reaches', () => {
    // The Italian Four Knights through the Two Knights: neither the Italian's nor the Black Four Knights' scope is on the path.
    const path = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Nc3'];
    expect(repertoiresOnPath(path)).toEqual([e5Sidelines, blackItalian, blackE5Quiet, blackE5Gambits]);
    loadAllSlices();
    // The Nimzowitsch meets the same Four Knights position by 1.e4 Nc6 2.Nf3 e5 3.Nc3 Nf6.
    expect(repertoiresOnPath(path)).toEqual([italian, e5Sidelines, nimzowitsch, blackFourKnights, blackItalian, blackE5Quiet, blackE5Gambits]);
    // Only past a repertoire's trunk: 1.e4 alone loads nothing.
    expect(repertoiresOnPath(['e4'])).toEqual([]);
  });

  it('swaps in the full build once loaded, and loads each repertoire once', async () => {
    const path = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'];
    expect(repertoiresReadyOnPath(path)).toBe(false);
    expect(ensureRepertoire(blackItalian)).toBe(ensureRepertoire(blackItalian));
    await Promise.all([ensureRepertoiresOnPath(path), ensureRepertoiresOnPath(path)]);
    expect(repertoiresReadyOnPath(path)).toBe(true);
    for (const id of [e5Sidelines, blackItalian]) {
      const rep = getRepertoire(id)!;
      expect(rep.stub).toBeFalsy();
      expect(rep.lines.map((l) => l.spec.id)).toEqual(full[CATALOG.findIndex((m) => m.id === id)].lines.map((l) => l.spec.id));
    }
    expect(getRepertoire(scotch)!.stub).toBe(true);
  });
});
