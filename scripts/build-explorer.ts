/**
 * Builds the explorer snapshot in src/data/explorer/: what club players play from each common position, the
 * opening name of every position (from lichess-org/chess-openings, CC0, downloaded on first run), and the
 * strategy note each name uses (from src/data/strategies), split into slices the app loads on demand.
 *
 *   npm run build-explorer               # needs LICHESS_TOKEN in .env.local
 *   MIN_REACH=0.005 npm run build-explorer
 *
 * A position is expanded when at least MIN_REACH of club games reach it (default 1%), or when
 * it's in one of the repertoires. Lichess answers are cached in scripts/.cache.
 *
 * Slices start at a root: the start position (core.json), every position two plies in (e4-e5.json), every
 * position three plies into a repertoire's lines (e4-e5-bc4.json), and every repertoire's scope position
 * (e4-e5-nf3-nc6-bc4.json). The three-ply roots keep a repertoire that starts at a two-ply position, such as Black's
 * answers to the sidelines after 1.e4 e5, out of the slice everyone reaching that position loads. A slice holds every position reachable from its root
 * without passing another root, so a transposition reachable from two roots is in both. Its `names` cover its
 * positions and the positions their moves lead to, and its `notes` hold the note each of those names falls back
 * to. Each position also lists the repertoires that play from it or end a line there, so the app can load them when
 * a transposition reaches it. roots.json maps each root's position key to its slice's file name.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { ALL_REPERTOIRES } from '../src/data';
import { STRATEGIES } from '../src/data/strategies';
import type { ExplorerSlice, TreeMove, TreeNode } from '../src/data/types';
import { buildRepertoire, pathKeys, positionKey, scopeOf } from '../src/lib/repertoire';
import { findStrategy } from '../src/lib/strategy';
import { cachedAnswer, cachedExplore } from './cache';
import { total, type ExplorerResult } from './explorer';

const MIN_REACH = Number(process.env.MIN_REACH ?? 0.01);
/** Moves played less often than this are left out, unless a repertoire plays them. */
const MIN_SHARE = 0.02;
const MAX_MOVES = 8;
const MAX_PLY = 20;
const OUT_DIR = 'src/data/explorer';

for (const line of existsSync('.env.local') ? readFileSync('.env.local', 'utf8').split('\n') : []) {
  const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
}
const TOKEN = process.env.LICHESS_TOKEN;
if (!TOKEN) throw new Error('Put LICHESS_TOKEN in .env.local');

// ───────── club answers, from the shared cache in scripts/.cache
const CACHE_DIR = 'scripts/.cache';
let calls = 0;
async function club(fen: string): Promise<ExplorerResult> {
  if (!cachedAnswer('lichess', fen)) calls++;
  return cachedExplore('lichess', fen, TOKEN!);
}

// ───────── opening names
const names = new Map<string, { eco: string; name: string }>();
for (const f of ['a', 'b', 'c', 'd', 'e']) {
  const file = join(CACHE_DIR, 'openings', `${f}.tsv`);
  if (!existsSync(file)) {
    const res = await fetch(`https://raw.githubusercontent.com/lichess-org/chess-openings/master/${f}.tsv`);
    if (!res.ok) throw new Error(`Couldn't download ${f}.tsv from lichess-org/chess-openings: ${res.status}`);
    mkdirSync(join(CACHE_DIR, 'openings'), { recursive: true });
    writeFileSync(file, await res.text());
  }
  for (const row of readFileSync(file, 'utf8').split('\n').slice(1)) {
    const [eco, name, pgn] = row.split('\t');
    if (!pgn) continue;
    const chess = new Chess();
    for (const tok of pgn.split(/\s+/)) if (!/^\d+\.$/.test(tok)) chess.move(tok);
    // The longest (most specific) PGN for a position wins, as in the Lichess UI.
    const key = positionKey(chess.fen());
    if (!names.has(key)) names.set(key, { eco, name });
  }
}

// ───────── repertoire moves that must be shown
const BUILT = ALL_REPERTOIRES.map(buildRepertoire);
const repMoves = new Map<string, Set<string>>();
for (const rep of BUILT) {
  for (const [key, edges] of rep.edgesByKey) {
    const set = repMoves.get(key) ?? new Set();
    for (const e of edges) set.add(e.san);
    repMoves.set(key, set);
  }
}

// ───────── walk
const nodes: Record<string, TreeNode> = {};
const reached = new Set<string>();

async function visit(fen: string, reach: number, ply: number) {
  const key = positionKey(fen);
  const mustExpand = repMoves.has(key);
  if (nodes[key] || (!mustExpand && (reach < MIN_REACH || ply >= MAX_PLY))) return;
  const r = await club(fen);
  const games = total(r);
  const must = repMoves.get(key) ?? new Set();
  const moves: TreeMove[] = r.moves
    .map((m) => ({ san: m.san, uci: m.uci, share: games ? total(m) / games : 0, white: m.white, draws: m.draws, black: m.black }))
    .filter((m, i) => must.has(m.san) || (m.share >= MIN_SHARE && i < MAX_MOVES));
  for (const san of must) {
    if (!moves.some((m) => m.san === san)) {
      const mv = new Chess(fen).move(san);
      moves.push({ san, uci: mv.from + mv.to + (mv.promotion ?? ''), share: 0, white: 0, draws: 0, black: 0 });
    }
  }
  nodes[key] = { games, moves };
  for (const m of moves) {
    const chess = new Chess(fen);
    chess.move(m.san);
    reached.add(positionKey(chess.fen()));
    await visit(chess.fen(), reach * m.share, ply + 1);
  }
}

await visit(new Chess().fen(), 1, 0);

// ───────── slices
const START = positionKey(new Chess().fen());
/** The position after `san` from the position `key`. */
const after = (key: string, san: string) => {
  const chess = new Chess(`${key} 0 1`);
  chess.move(san);
  return positionKey(chess.fen());
};
const childrenOf = (key: string) => nodes[key].moves.map((m) => after(key, m.san));
/** "e4-e5-nf3": a readable file name for the position after these moves. */
const slug = (sans: string[]) => sans.map((san) => san.toLowerCase().replace(/[+#=]/g, '')).join('-');

const roots = new Map<string, string>([[START, 'core']]);
for (const m1 of nodes[START].moves) {
  const k1 = after(START, m1.san);
  for (const m2 of nodes[k1]?.moves ?? []) {
    const k2 = after(k1, m2.san);
    if (nodes[k2] && !roots.has(k2)) roots.set(k2, slug([m1.san, m2.san]));
  }
}
for (const rep of BUILT) {
  for (const line of rep.lines) {
    if (line.plies.length < 3) continue;
    const sans = line.plies.slice(0, 3).map((p) => p.san);
    const key = positionKey(line.plies[2].fenAfter);
    if (nodes[key] && !roots.has(key)) roots.set(key, slug(sans));
  }
}
for (const rep of ALL_REPERTOIRES) {
  const sans = rep.trunk.map((m) => m.san);
  const key = pathKeys(sans).at(-1)!;
  if (!nodes[key]) throw new Error(`${rep.name}: its scope (${scopeOf(rep)}) isn't in the snapshot`);
  if (!roots.has(key)) roots.set(key, slug(sans));
}
if (new Set(roots.values()).size !== roots.size) throw new Error('Two slice roots have the same file name');

// The repertoires to load at each position: those that play a move or end a line there, past their trunks
// (before that, the app's stubs already know the trunk moves).
const repsAt = new Map<string, string[]>();
for (const rep of BUILT) {
  const trunk = new Set(pathKeys(rep.spec.trunk.map((m) => m.san)).slice(0, -1));
  const keys = new Set([...rep.edgesByKey.keys(), ...rep.lines.map((l) => positionKey(l.plies.at(-1)!.fenAfter))]);
  for (const key of keys) if (!trunk.has(key)) repsAt.set(key, [...(repsAt.get(key) ?? []), rep.spec.id]);
}

const slices = new Map<string, ExplorerSlice>();
for (const [root, file] of roots) {
  const keys = [root];
  const seen = new Set(keys);
  for (let i = 0; i < keys.length; i++) {
    for (const child of childrenOf(keys[i])) {
      if (seen.has(child) || roots.has(child) || !nodes[child]) continue;
      seen.add(child);
      keys.push(child);
    }
  }
  const slice: ExplorerSlice = { nodes: {}, names: {}, notes: {} };
  for (const key of keys) {
    const reps = repsAt.get(key);
    slice.nodes[key] = reps ? { ...nodes[key], reps } : nodes[key];
    for (const k of [key, ...childrenOf(key)]) {
      const n = names.get(k);
      if (n) slice.names[k] = n;
    }
  }
  for (const { name } of Object.values(slice.names)) {
    const found = findStrategy(STRATEGIES, name);
    if (found) slice.notes[found.from] = found.strategy;
  }
  slices.set(`${file}.json`, slice);
}

mkdirSync(OUT_DIR, { recursive: true });
for (const f of readdirSync(OUT_DIR)) if (f.endsWith('.json')) rmSync(join(OUT_DIR, f));
writeFileSync(join(OUT_DIR, 'roots.json'), JSON.stringify(Object.fromEntries([...roots].map(([key, file]) => [key, `${file}.json`]))));
for (const [file, slice] of slices) writeFileSync(join(OUT_DIR, file), JSON.stringify(slice));
// The position index, which the app loads only when a line of moves reaches a position without passing its slice's
// root (a detour off the club tree that comes back into it). Each position names the first slice holding its club
// data, or, for a named position with none (a leaf of the tree), the first slice holding its name.
const where: Record<string, string> = {};
for (const [file, slice] of slices) for (const key of Object.keys(slice.nodes)) where[key] ??= file;
for (const [file, slice] of slices) for (const key of Object.keys(slice.names)) where[key] ??= file;
writeFileSync(join(OUT_DIR, 'where.json'), JSON.stringify(where));

const named = [...new Set([...Object.keys(nodes), ...reached])].filter((key) => names.has(key)).length;
const sizes = [...slices].map(([file, slice]) => [file, Object.keys(slice.nodes).length] as const).sort((a, b) => b[1] - a[1]);
console.log(
  `${Object.keys(nodes).length} positions, ${named} named, ${calls} new Lichess calls → ${slices.size} slices in ${OUT_DIR}` +
    ` (largest: ${sizes.slice(0, 3).map(([f, n]) => `${f} ${n}`).join(', ')})`,
);
