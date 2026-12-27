import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { ALL_REPERTOIRES } from '../data';
import { buildRepertoire, findElsewhere, followEdge, movesAfter, pathKeys, positionKey, scopeOf, shortName } from './repertoire';
import { grade, pickNext, statusOf } from './srs';

const SQUARE = /^[a-h][1-8]$/;

describe.each(ALL_REPERTOIRES)('$name', (spec) => {
  const rep = buildRepertoire(spec);

  it('has legal moves, an explanation for every move, and one repertoire move per position', () => {
    expect(rep.problems).toEqual([]);
  });

  it('only uses valid squares in arrows', () => {
    for (const edges of rep.edgesByKey.values()) {
      for (const e of edges) {
        for (const a of e.arrows) {
          const [squares, colour] = a.split(':');
          expect(colour === undefined || ['g', 'r', 'b', 'y'].includes(colour), a).toBe(true);
          expect(squares.length === 2 || squares.length === 4, a).toBe(true);
          expect(squares.slice(0, 2)).toMatch(SQUARE);
          if (squares.length === 4) expect(squares.slice(2)).toMatch(SQUARE);
        }
      }
    }
  });

  it('lists "avoid" moves that are legal and different from the book move', () => {
    for (const edges of rep.edgesByKey.values()) {
      for (const e of edges) {
        for (const a of e.avoid) {
          const chess = new Chess(e.fenBefore);
          const move = chess.move(a.san);
          expect(move.san).not.toBe(e.san);
        }
      }
    }
  });

  it('reaches its scope and plays on from there', () => {
    const chess = new Chess();
    for (const san of scopeOf(spec).split(/\s+/).filter(Boolean)) chess.move(san);
    expect(rep.edgesByKey.has(positionKey(chess.fen())), scopeOf(spec)).toBe(true);
  });

  it('gives each line the position keys its moves pass through, played out in full', () => {
    for (const line of rep.lines) {
      const played = [line.plies[0].fenBefore, ...line.plies.map((e) => e.fenAfter)].map(positionKey);
      expect(pathKeys(line.plies.map((e) => e.san)), line.spec.id).toEqual(played);
    }
  });

  it('starts every line with its trunk', () => {
    const trunk = spec.trunk.map((m) => m.san);
    expect(trunk.length).toBeGreaterThan(0);
    for (const line of spec.lines) {
      const sans = line.moves.slice(0, trunk.length).map((m) => (typeof m === 'string' ? m : m.san));
      expect(sans, line.id).toEqual(trunk);
    }
  });

  it('ends every line where its book ends, not partway along another of its lines (or its plan card never shows)', () => {
    for (const line of rep.lines) {
      const longer = rep.lines.filter(
        (other) => other !== line && other.plies.length > line.plies.length && line.plies.every((e, i) => other.plies[i] === e),
      );
      expect(longer.map((l) => l.spec.id), line.spec.id).toEqual([]);
    }
  });

  it('ends every line after at least one of your moves', () => {
    for (const line of rep.lines) {
      expect(line.plies.some((p) => p.mover === spec.side), line.spec.id).toBe(true);
    }
  });
});

describe('pathKeys', () => {
  it('stops at the first illegal move, however often it is asked', () => {
    for (let i = 0; i < 2; i++) expect(pathKeys(['e4', 'e4', 'Nf3'])).toEqual(pathKeys(['e4']));
  });

  it('keeps castling rights and en passant apart', () => {
    const sans = ['e4', 'Nf6', 'e5', 'd5', 'exd6', 'Nc6', 'Nf3', 'Bg4', 'Be2', 'Qxd6', 'O-O', 'O-O-O'];
    const chess = new Chess();
    const played = [chess.fen(), ...sans.map((san) => (chess.move(san), chess.fen()))].map(positionKey);
    expect(pathKeys(sans)).toEqual(played);
  });
});

describe('srs', () => {
  it('promotes clean runs and resets on mistakes', () => {
    const now = 1_000_000;
    const a = grade(undefined, 0, now);
    expect(a.box).toBe(1);
    const b = grade(a, 0, now);
    expect(b.box).toBe(2);
    const c = grade(b, 2, now);
    expect(c.box).toBe(0);
    expect(statusOf(c, now)).toBe('due');
  });

  it('prefers overdue lines, then new ones', () => {
    const now = 10_000;
    const progress = { a: grade(undefined, 0, 0), b: { ...grade(undefined, 1, 0), due: 5_000 } };
    expect(pickNext(['a', 'b', 'c'], progress, undefined, now)).toBe('b');
    expect(pickNext(['a', 'c'], progress, undefined, now)).toBe('c');
  });
});

describe.each(ALL_REPERTOIRES)('explorer: $name', (spec) => {
  const rep = buildRepertoire(spec);

  it('follows every branch from every position on every line into a line that plays it', () => {
    for (const line of rep.lines) {
      for (let ply = 0; ply <= line.plies.length; ply++) {
        const prefix = line.plies.slice(0, ply);
        for (const edge of movesAfter(rep, prefix)) {
          const { lineId, path } = followEdge(rep, prefix, edge, line.spec.id);
          expect(path.slice(0, ply)).toEqual(prefix);
          expect(path[ply]).toBe(edge);
          expect(rep.lineById.get(lineId)!.plies).toContain(edge);
          // Consecutive moves chain position to position.
          for (let i = 1; i < path.length; i++) {
            expect(positionKey(path[i].fenBefore)).toBe(positionKey(path[i - 1].fenAfter));
          }
        }
      }
    }
  });

  it('stays on the preferred line when it plays the move', () => {
    const line = rep.lines[rep.lines.length - 1];
    const { lineId, path } = followEdge(rep, [], line.plies[0], line.spec.id);
    expect(lineId).toBe(line.spec.id);
    expect(path).toEqual(line.plies);
  });
});

describe('findElsewhere', () => {
  const reps = ALL_REPERTOIRES.map(buildRepertoire);
  const [spanish] = reps;
  const prefix = spanish.lines[0].plies.slice(0, 6); // 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6

  it('finds a move from another repertoire, keeping the move order', () => {
    const hits = findElsewhere(reps, spanish, prefix, 'd4');
    expect(hits.map((h) => [shortName(h.rep), h.ownMove])).toEqual([
      ['Scotch 4.d4', true],
      ['Four Knights', false],
    ]);
    const [hit] = hits;
    expect(hit.ply).toBe(7);
    expect(hit.path.slice(0, 7).map((e) => e.san)).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4']);
    expect(hit.rep.lineById.get(hit.lineId)!.plies).toContain(hit.path[6]);
  });

  it('finds nothing for a move no repertoire plays', () => {
    expect(findElsewhere(reps, spanish, prefix, 'b3')).toEqual([]);
  });
});
