/**
 * Quick Stockfish look at one or more positions, four at a time:
 *
 *   npm run probe -- "e4 e5 Nf3 Nc6" "e4 e5 Nf3 d6" 22    # top 4 lines of each at depth 22 (default 20)
 *   npm run probe -- "e4 e5 Nf3 d6 | d4 Bc4" 22           # only these moves, each searched on its own
 *
 * Results are cached in scripts/.cache/probe.json.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { writeFileAtomic } from './cache';
import { EnginePool, type EngineLine } from './engine';

const CACHE_DIR = 'scripts/.cache';
const CACHE_FILE = `${CACHE_DIR}/probe.json`;

const args = process.argv.slice(2);
const depth = /^\d+$/.test(args.at(-1) ?? '') ? Number(args.pop()) : 20;
const engines = new EnginePool();

function readCache(): Record<string, EngineLine[]> {
  try {
    return JSON.parse(readFileSync(CACHE_FILE, 'utf8'));
  } catch {
    return {}; // missing or unreadable: everything is a cache miss
  }
}
const cache = readCache();

/** This run's searches, so a position given twice is searched once. */
const searches = new Map<string, Promise<EngineLine[]>>();

function search(fen: string, move?: string): Promise<EngineLine[]> {
  const key = `${fen}|d${depth}|${move ?? 'm4'}`;
  let found = searches.get(key);
  if (!found) searches.set(key, (found = cache[key] ? Promise.resolve(cache[key]) : searchAndSave(key, fen, move)));
  return found;
}

async function searchAndSave(key: string, fen: string, move?: string): Promise<EngineLine[]> {
  const lines = await engines.analyse(fen, { depth, multipv: move ? 1 : 4, searchmoves: move ? [move] : undefined });
  mkdirSync(CACHE_DIR, { recursive: true });
  // deferred: two probes saving in the same instant can drop an entry, take a lock if that ever costs real time
  writeFileAtomic(CACHE_FILE, JSON.stringify({ ...readCache(), [key]: lines }));
  return lines;
}

/** Every position is parsed before any search starts, so a typo in the last one doesn't waste the others. */
const positions = (args.length ? args : ['']).map((arg) => {
  const [moves, only] = arg.split('|');
  const chess = new Chess();
  for (const san of moves.split(/\s+/).filter(Boolean)) chess.move(san);
  const fen = chess.fen();
  const searchmoves = only?.split(/[\s,]+/).filter(Boolean).map((san) => {
    const m = new Chess(fen).move(san);
    return m.from + m.to + (m.promotion ?? '');
  });
  return { arg, fen, searchmoves };
});

const results = positions.map(async ({ fen, searchmoves }) =>
  searchmoves?.length ? (await Promise.all(searchmoves.map((m) => search(fen, m)))).flat() : search(fen),
);
for (const [i, { arg, fen }] of positions.entries()) {
  const lines = await results[i];
  if (positions.length > 1) console.log(`${i ? '\n' : ''}== ${arg}`);
  const sign = fen.split(' ')[1] === 'w' ? 1 : -1;
  for (const l of lines) {
    const c = new Chess(fen);
    const pv = l.pv.slice(0, 8).map((u) => { try { return c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san; } catch { return '?'; } });
    const ev = l.mate !== undefined ? `#${sign * l.mate}` : ((sign * l.cp) / 100).toFixed(2);
    console.log(`${ev.padStart(6)}  ${pv.join(' ')}`);
  }
}
engines.quit();
