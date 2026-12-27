/**
 * Checks every move in the repertoires against Stockfish and the Lichess opening explorer, and
 * every concrete claim in the strategy notes (src/data/strategies/*.claims.ts) against Stockfish,
 * and writes docs/verification-report.md.
 *
 *   npm run verify                 # Stockfish + Lichess (needs LICHESS_TOKEN in .env.local)
 *   npm run verify -- --depth 26   # deeper search
 *   npm run verify -- --strategies # only the strategy claims, written to docs/strategy-claims.md (git-ignored)
 *   npm run verify -- --rep <id>   # one repertoire while authoring, written to scripts/.cache/verify-<id>.md
 *   npm run verify -- --quick      # start with a lighter search, four positions at a time; goes with the others
 *
 * Results are cached in scripts/.cache so re-runs only analyse new or changed positions.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { ALL_REPERTOIRES } from '../src/data';
import { buildRepertoire, formatMove, positionKey, scopeOf, type BuiltRepertoire, type Edge } from '../src/lib/repertoire';
import { Engine, EnginePool, STOCKFISH, type EngineLine } from './engine';
import { cacheKey, cachedExplore, writeFileAtomic } from './cache';
import { total, type ExplorerDb, type ExplorerResult } from './explorer';
import { BAND_SLACK, BANDS, CLAIMS, MOVE_KINDS, describeCheck, evalHolds, moveHolds, type Claim } from '../src/data/strategies/claims';

// ───────── config
const args = process.argv.slice(2);
const argValue = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const DEPTH = Number(argValue('--depth') ?? 22);
const MULTIPV = 3;

/** Centipawn loss thresholds for your own moves. */
const WARN_CP = 30;
const BAD_CP = 80;
/**
 * A verdict within 0.20 of a limit (in pawns), or past it, is decided by the average of two searches 4 plies deeper: a
 * `steady` one and a `deep` one. Over 81 positions searched from scratch, that changed about 5 of 185 verdicts between
 * runs, against 17 to 19 without it. A steady search alone changes less, but is wrong more often.
 */
const CLOSE = 0.205;
const CLOSE_DEPTH = DEPTH + 4;
const STRATEGIES_ONLY = args.includes('--strategies');
/** `--rep <id>`: check one repertoire while authoring, writing scripts/.cache/verify-<id>.md instead of the report. */
const ONLY_REP = argValue('--rep');
/** `--quick`: start with quick searches, four positions at a time, instead of full ones. */
const QUICK = args.includes('--quick');
if (args.some((a) => a.startsWith('--rep')) && !ONLY_REP) throw new Error('Usage: npm run verify -- --rep <repertoire id>');

function loadEnv() {
  if (!existsSync('.env.local')) return;
  for (const line of readFileSync('.env.local', 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
loadEnv();
const TOKEN = process.env.LICHESS_TOKEN;

// ───────── cache
const CACHE_DIR = 'scripts/.cache';
const CACHE_FILE = join(CACHE_DIR, 'verify.json');
type Cache = { engine: Record<string, EngineLine[]>; explorer: Record<string, ExplorerResult> };
const cache: Cache = existsSync(CACHE_FILE) ? JSON.parse(readFileSync(CACHE_FILE, 'utf8')) : { engine: {}, explorer: {} };
const saveCache = () => {
  mkdirSync(CACHE_DIR, { recursive: true });
  writeFileAtomic(CACHE_FILE, JSON.stringify(cache));
};

/**
 * Four ways to search a position. The first two start a check; the other two settle a close call together:
 * - `careful`: one position at a time, with all four threads. Its result varies between runs. Where a full run starts.
 * - `quick`: the same depth, four positions at a time, on one thread each. Where a `--quick` run starts.
 * - `deep`: like `careful`, but deeper.
 * - `steady`: like `quick`, but deeper. One thread, an empty hash and the same FEN give the same answer every time.
 * One kind's engines stop before another's start, as the authoring machine is shared: at most 4 threads and 256 MB of hash.
 */
type Search = (fen: string, searchmoves?: string[], multipv?: number) => Promise<EngineLine[]>;
const pool = new EnginePool();
let single: Engine | undefined;
/** Pooled searches still running, so two checks that need the same one share it. */
const running = new Map<string, Promise<EngineLine[]>>();
let searched = 0;

const searchKey = (fen: string, depth: number, searchmoves: string[] | undefined, multipv: number) =>
  `${positionKey(fen)}|d${depth}|${searchmoves?.join(',') ?? `m${multipv}`}`;

function save(key: string, lines: EngineLine[]): EngineLine[] {
  cache.engine[key] = lines;
  saveCache();
  return lines;
}

/** A search on one of four single-threaded engines. The cache key ignores the move counters, so they're left out here too. */
function pooled(key: string, fen: string, depth: number, searchmoves: string[] | undefined, multipv: number): Promise<EngineLine[]> {
  const known = running.get(key);
  if (known) return known;
  single?.quit();
  single = undefined;
  const search = pool.analyse(`${positionKey(fen)} 0 1`, { depth, multipv: searchmoves ? 1 : multipv, searchmoves }).then((lines) => {
    running.delete(key);
    process.stdout.write(`  ${++searched} searches side by side        \r`);
    return save(key, lines);
  });
  running.set(key, search);
  return search;
}

/** Any careful answer already cached, else a quick one, kept under a key of its own. */
const quick: Search = async (fen, searchmoves, multipv = MULTIPV) => {
  const key = searchKey(fen, DEPTH, searchmoves, multipv);
  return cache.engine[key] ?? cache.engine[`${key}|quick`] ?? pooled(`${key}|quick`, fen, DEPTH, searchmoves, multipv);
};

const steady: Search = async (fen, searchmoves, multipv = MULTIPV) => {
  const key = `${searchKey(fen, CLOSE_DEPTH, searchmoves, multipv)}|steady`;
  return cache.engine[key] ?? pooled(key, fen, CLOSE_DEPTH, searchmoves, multipv);
};

/** A search with all four threads. Ask for these one at a time, with no pooled search running. */
const fourThreads =
  (depth: number): Search =>
  async (fen, searchmoves, multipv = MULTIPV) => {
    const key = searchKey(fen, depth, searchmoves, multipv);
    if (cache.engine[key]) return cache.engine[key];
    if (!single) {
      pool.quit();
      single = new Engine(STOCKFISH, { Threads: 4, Hash: 256 });
    }
    return save(key, await single.analyse(fen, { depth, multipv: searchmoves ? 1 : multipv, searchmoves }));
  };
const careful = fourThreads(DEPTH);
const deep = fourThreads(CLOSE_DEPTH);

/** The search every check starts with. */
const first = QUICK ? quick : careful;

function quitEngines() {
  pool.quit();
  single?.quit();
}

async function explorer(db: ExplorerDb, fen: string): Promise<ExplorerResult | undefined> {
  if (!TOKEN) return undefined;
  const k = cacheKey(db, fen);
  if (!cache.explorer[k]) {
    cache.explorer[k] = await cachedExplore(db, fen, TOKEN);
    saveCache();
  }
  return cache.explorer[k];
}

// ───────── helpers
const uciOf = (e: Pick<Edge, 'from' | 'to'>) => e.from + e.to;
const whiteToMove = (fen: string) => fen.split(' ')[1] === 'w';

const signed = (x: number) => (x >= 0 ? '+' : '') + x.toFixed(2);

/** Format a side-to-move score as a White-POV evaluation like "+0.34" or "#-3". */
function evalText(line: EngineLine, fen: string): string {
  const sign = whiteToMove(fen) ? 1 : -1;
  if (line.mate !== undefined) return `#${sign * line.mate}`;
  return signed((sign * line.cp) / 100);
}

function sanOf(fen: string, uci: string): string {
  try {
    return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? 'q' }).san;
  } catch {
    return uci;
  }
}

function pvSan(fen: string, pv: string[], n = 6): string {
  const chess = new Chess(fen);
  const out: string[] = [];
  for (const uci of pv.slice(0, n)) {
    try {
      const m = chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? 'q' });
      out.push(m.san);
    } catch {
      break;
    }
  }
  return out.join(' ');
}

const pct = (x: number) => `${Math.round(x * 100)}%`;

interface MoveCheck {
  edge: Edge;
  bookEval: string;
  best: { san: string; eval: string; pv: string };
  loss: number;
  masters?: { games: number; share: number; score: number };
  club?: { games: number; share: number; score: number };
  flags: string[];
}

function moveStats(r: ExplorerResult | undefined, uci: string, mover: 'white' | 'black') {
  if (!r) return undefined;
  const all = total(r);
  const m = r.moves.find((x) => sanMatchesCastle(x.uci, uci));
  if (!m) return { games: 0, share: 0, score: 0 };
  const games = total(m);
  const wins = mover === 'white' ? m.white : m.black;
  return { games, share: all ? games / all : 0, score: games ? (wins + m.draws / 2) / games : 0 };
}

/** Lichess reports castling as king-takes-rook (e1h1); chess.js uses e1g1. */
function sanMatchesCastle(a: string, b: string) {
  const alias: Record<string, string> = { e1h1: 'e1g1', e1a1: 'e1c1', e8h8: 'e8g8', e8a8: 'e8c8' };
  return (alias[a] ?? a) === (alias[b] ?? b);
}

interface EdgeSearch {
  best: EngineLine;
  book: EngineLine;
  loss: number;
  firstLoss: number;
  /** Set on a close call when its two searches disagree on the verdict. */
  split?: string;
}

/** Says that two searches reach different verdicts, for whoever reviews the flag. */
const splitNote = (a: number, b: number) => ` (split: one search says ${a.toFixed(2)}, the other ${b.toFixed(2)})`;

/**
 * What Stockfish makes of a move: its best line, the line that starts with the move, and how much the move loses.
 * `firstLoss` is the loss before the single-line search had its say.
 */
async function searchEdge(edge: Edge, analyse: Search): Promise<EdgeSearch> {
  const top = await analyse(edge.fenBefore);
  const bookLine = top.find((l) => sanMatchesCastle(l.uci, uciOf(edge))) ?? (await analyse(edge.fenBefore, [uciOf(edge)]))[0];
  let best = top[0];
  let book = bookLine;
  let loss = Math.max(0, best.cp - book.cp);
  const firstLoss = loss;
  // In sharp positions a search restricted to one move can come out far worse than the same move found by an
  // unrestricted search, and the multi-line search can miss it altogether (1.e4 e5 2.f4 exf4 3.Nc3 Qh4+ 4.Ke2 d5:
  // d5 is the single-line search's own choice at −1.24, but its restricted search gives −0.2). Before flagging a
  // move, ask the single-line search: when it picks the book move itself, the move loses nothing.
  if (loss >= WARN_CP) {
    const [single] = await analyse(edge.fenBefore, undefined, 1);
    if (single && sanMatchesCastle(single.uci, uciOf(edge))) [best, book, loss] = [single, single, 0];
  }
  return { best, book, loss, firstLoss };
}

/** Whether a move of yours is flagged, or close to it, on the search every check starts with. */
const isClose = async (rep: BuiltRepertoire, edge: Edge) =>
  edge.mover === rep.side && (await searchEdge(edge, first)).firstLoss >= WARN_CP - 100 * CLOSE;

/** Run every search a repertoire's report reads, so that it finds them cached. */
async function searchRepertoire(rep: BuiltRepertoire) {
  const edges = [...new Set(rep.lines.flatMap((line) => line.plies))];
  const starts = rep.lines.flatMap((line) => [
    ...line.plies.map((e) => () => searchEdge(e, first)),
    () => first(line.plies.at(-1)!.fenAfter),
  ]);
  if (QUICK) await Promise.all(starts.map((start) => start()));
  else for (const [i, start] of starts.entries()) {
    process.stdout.write(`  ${rep.spec.id} ${i + 1}/${starts.length}        \r`);
    await start();
  }
  const close: Edge[] = [];
  for (const e of edges) if (await isClose(rep, e)) close.push(e);
  await Promise.all(close.map((e) => searchEdge(e, steady)));
  for (const e of close) await searchEdge(e, deep);
}

/** Settle a close call: the average loss of a deep and a steady search, shown with the lines of the one that sees more loss. */
async function settleEdge(edge: Edge): Promise<EdgeSearch> {
  const [a, b] = [await searchEdge(edge, deep), await searchEdge(edge, steady)];
  const split = a.loss >= WARN_CP !== b.loss >= WARN_CP ? splitNote(a.loss / 100, b.loss / 100) : undefined;
  return { ...(a.loss >= b.loss ? a : b), loss: (a.loss + b.loss) / 2, split };
}

async function checkEdge(rep: BuiltRepertoire, edge: Edge): Promise<MoveCheck> {
  const { best, book, loss, split = '' } = (await isClose(rep, edge)) ? await settleEdge(edge) : await searchEdge(edge, first);
  const [m, c] = [await explorer('masters', edge.fenBefore), await explorer('lichess', edge.fenBefore)];
  const masters = moveStats(m, uciOf(edge), edge.mover);
  const club = moveStats(c, uciOf(edge), edge.mover);
  const flags: string[] = [];
  const yours = edge.mover === rep.side;
  if (yours) {
    if (loss >= BAD_CP) flags.push(`❌ loses ${(loss / 100).toFixed(2)} vs ${sanOf(edge.fenBefore, best.uci)}${split}`);
    else if (loss >= WARN_CP) flags.push(`⚠️ ${(loss / 100).toFixed(2)} worse than ${sanOf(edge.fenBefore, best.uci)}${split}`);
    if (masters && masters.games < 10 && club && club.share < 0.05) flags.push('⚠️ rarely played');
  } else {
    if (club && club.share < 0.02 && (!masters || masters.share < 0.02)) flags.push('ℹ️ rare at club level');
  }
  return {
    edge,
    bookEval: evalText(book, edge.fenBefore),
    best: { san: sanOf(edge.fenBefore, best.uci), eval: evalText(best, edge.fenBefore), pv: pvSan(edge.fenBefore, best.pv) },
    loss,
    masters,
    club,
    flags,
  };
}

/** Opponent replies you'd meet at least this often (fraction of the games that reach a repertoire's scope) must be answered. */
const MIN_GAP_FREQUENCY = 0.005;
/** Before any repertoire takes over, list unanswered replies reached in at least this share of your games with that colour. */
const MIN_COVERAGE_FREQUENCY = 0.01;

interface Gap {
  after: string;
  san: string;
  /** Share of club games in that position. */
  share: number;
  /** How often you reach this gap, as a fraction of the games that reach the scope (or, for coverage, of all your games). */
  frequency: number;
}

/** The position key after a space-separated list of SAN moves from the start. */
function keyAfter(moves: string): string {
  const chess = new Chess();
  for (const san of moves.split(/\s+/).filter(Boolean)) chess.move(san);
  return positionKey(chess.fen());
}

/** Does another repertoire of the same colour answer `uci` in this position? */
const answeredElsewhere = (others: BuiltRepertoire[], key: string, uci: string) =>
  others.some((o) => o.edgesByKey.get(key)?.some((e) => sanMatchesCastle(uci, uciOf(e))));

/**
 * How often each opponent reply comes up, counted from the repertoire's scope: a position's reach is the sum,
 * over every way the repertoire gets there, of the club shares of the opponent's moves along the way (so
 * transpositions add up). Replies that aren't answered, here or by another repertoire of the same colour,
 * become gaps. Positions before the scope belong to the coverage report instead.
 */
async function findGaps(rep: BuiltRepertoire, all: BuiltRepertoire[]): Promise<Gap[]> {
  const root = keyAfter(scopeOf(rep.spec));
  const rootEdges = rep.edgesByKey.get(root);
  if (!rootEdges) throw new Error(`${rep.spec.name}: no line reaches its scope (${scopeOf(rep.spec)})`);
  const others = all.filter((o) => o !== rep && o.side === rep.side);

  // The positions in scope, each with the first path that reaches it and how many moves lead into it.
  const firstLine = rep.lineById.get(rootEdges[0].lineIds[0])!.plies;
  const pathTo = new Map<string, Edge[]>([[root, firstLine.slice(0, firstLine.indexOf(rootEdges[0]))]]);
  const incoming = new Map<string, number>();
  const queue = [root];
  while (queue.length) {
    const key = queue.shift()!;
    for (const e of rep.edgesByKey.get(key) ?? []) {
      const next = positionKey(e.fenAfter);
      incoming.set(next, (incoming.get(next) ?? 0) + 1);
      if (pathTo.has(next)) continue;
      pathTo.set(next, [...pathTo.get(key)!, e]);
      queue.push(next);
    }
  }

  // Visit parents before children (Kahn's algorithm), adding each move's share of the reach to its child.
  const reach = new Map<string, number>([[root, 1]]);
  const ready = [root];
  const gaps: Gap[] = [];
  let visited = 0;
  while (ready.length) {
    const key = ready.shift()!;
    visited++;
    const edges = rep.edgesByKey.get(key) ?? [];
    const here = reach.get(key) ?? 0;
    let shareOf = (_e: Edge) => 1;
    if (edges.length && edges[0].mover !== rep.side) {
      const r = await explorer('lichess', edges[0].fenBefore);
      const games = r ? total(r) : 0;
      for (const m of r?.moves ?? []) {
        if (edges.some((e) => sanMatchesCastle(m.uci, uciOf(e))) || answeredElsewhere(others, key, m.uci)) continue;
        const share = total(m) / games;
        if (here * share >= MIN_GAP_FREQUENCY) gaps.push({ after: movesText(pathTo.get(key)!), san: m.san, share, frequency: here * share });
      }
      shareOf = (e) => {
        const m = r?.moves.find((x) => sanMatchesCastle(x.uci, uciOf(e)));
        return m && games ? total(m) / games : 0;
      };
    }
    for (const e of edges) {
      const next = positionKey(e.fenAfter);
      reach.set(next, (reach.get(next) ?? 0) + here * shareOf(e));
      incoming.set(next, incoming.get(next)! - 1);
      if (incoming.get(next) === 0) ready.push(next);
    }
  }
  // A line that repeats a position would leave it (or the scope itself) waiting forever, and everything after it unchecked.
  if (visited < pathTo.size || incoming.has(root)) throw new Error(`${rep.spec.name}: a line repeats a position, so its reach can't be counted`);
  return gaps.sort((a, b) => b.frequency - a.frequency);
}

/** "- **1.2 in 100** — after `1.e4 e5`: **Nf3** (64% of club games in that position)" */
const gapLine = (g: Gap) =>
  `- **${(100 * g.frequency).toFixed(1)} in 100** — after ${g.after ? `\`${g.after}\`` : 'the start'}: **${g.san}** (${pct(g.share)} of club games in that position)`;

/** "1.e4 e5 2.Nf3 Nc6 3.Bc4". */
const movesText = (plies: Edge[]) => plies.map((e, i) => formatMove(e, i === 0)).join(' ');

/**
 * Before any repertoire of a colour takes over (1.e4, 1.e4 e5 2.Nf3 …), which opponent replies does none of
 * them answer yet? Reach is a share of all your games with that colour.
 */
async function findUncovered(side: 'white' | 'black', reps: BuiltRepertoire[]): Promise<Gap[]> {
  const mine = reps.filter((r) => r.side === side);
  const roots = new Set(mine.map((r) => keyAfter(scopeOf(r.spec))));
  const uncovered: Gap[] = [];
  const visited = new Set<string>();

  const walk = async (fen: string, path: Edge[], reach: number): Promise<void> => {
    const key = positionKey(fen);
    if (visited.has(key) || roots.has(key)) return;
    visited.add(key);
    const edges = mine.flatMap((r) => r.edgesByKey.get(key) ?? []);
    const unique = edges.filter((e, i) => edges.findIndex((x) => x.san === e.san) === i);
    if (!unique.length) return;
    if (unique[0].mover === side) {
      for (const e of unique) await walk(e.fenAfter, [...path, e], reach);
      return;
    }
    const r = await explorer('lichess', fen);
    const games = r ? total(r) : 0;
    for (const m of r?.moves ?? []) {
      const share = total(m) / games;
      const e = unique.find((x) => sanMatchesCastle(m.uci, uciOf(x)));
      if (e) await walk(e.fenAfter, [...path, e], reach * share);
      else if (reach * share >= MIN_COVERAGE_FREQUENCY) uncovered.push({ after: movesText(path), san: m.san, share, frequency: reach * share });
    }
  };

  await walk(new Chess().fen(), [], 1);
  return uncovered.sort((a, b) => b.frequency - a.frequency);
}

// ───────── strategy-note claims
interface ClaimResult {
  claim: Claim;
  ok: boolean;
  /** What Stockfish says, e.g. "+0.43 (Nf3 Nc6 Bb5 a6)" or "Nxd4 loses 5.49 (+5.49; best Bd7 +0.00)". */
  found: string;
}

/**
 * Stockfish's best line, always from the same single-line search. The claimed move gets a single-line search too, so
 * the two compare like with like. Taking a multi-line search when one happened to be cached made a claim's result
 * depend on which other repertoires had been verified on this machine: adding a repertoire that plays through a
 * claim's position could flip an untouched claim on another branch.
 */
async function bestLine(fen: string, analyse: Search): Promise<EngineLine | undefined> {
  return (await analyse(fen, undefined, 1))[0];
}

/** White-POV pawns from a side-to-move engine line, with mates as ±100. */
function whitePawns(line: EngineLine, fen: string): number {
  const sign = whiteToMove(fen) ? 1 : -1;
  return (sign * (line.mate !== undefined ? Math.sign(line.mate) * 10000 : line.cp)) / 100;
}

interface ClaimSearch {
  fen: string;
  best?: EngineLine;
  /** The claimed move's own search, for a claim about a move. */
  line?: EngineLine;
  /** What the claim is about, in pawns: the evaluation for White, or how much the claimed move loses. */
  value: number;
  /** Set on a close call when its two searches disagree on the verdict. */
  split?: string;
}

async function searchClaim(claim: Claim, analyse: Search): Promise<ClaimSearch> {
  const chess = new Chess();
  for (const san of claim.moves.split(/\s+/).filter(Boolean)) chess.move(san);
  const fen = chess.fen();
  const best = await bestLine(fen, analyse);
  if (!best) return { fen, value: NaN };
  if (claim.check.kind === 'eval') return { fen, best, value: whitePawns(best, fen) };
  const mv = chess.move(claim.check.san);
  // The claimed move gets its own search: a multi-line search can miss its refutation (5…Nxe4 6.Qg4 in the Krause).
  const [line] = await analyse(fen, [mv.from + mv.to + (mv.promotion ?? '')]);
  // Separate searches can disagree slightly: when the claimed move is Stockfish's own choice, it loses nothing.
  return { fen, best, line, value: line.uci === best.uci ? 0 : Math.max(0, best.cp - line.cp) / 100 };
}

/** Settle a close call: the average of a deep and a steady search. For a move, it's shown with the lines of the one that sees more loss. */
async function settleClaim(claim: Claim): Promise<ClaimSearch> {
  const [a, b] = [await searchClaim(claim, deep), await searchClaim(claim, steady)];
  const split = claimHolds(claim, a.value) !== claimHolds(claim, b.value) ? splitNote(a.value, b.value) : undefined;
  // Averaged in whole centipawns: in pawns, 0.20 and 0.40 come to 0.30000000000000004, just past the 0.30 limit.
  const value = Math.round(100 * (a.value + b.value)) / 200;
  return { ...(a.line && b.value > a.value ? b : a), value, split };
}

const claimHolds = ({ check }: Claim, value: number) =>
  check.kind === 'eval' ? evalHolds(check, value) : moveHolds(check.kind, value);

/** Whether a claim fails, or would with its value CLOSE to either side. */
const isCloseClaim = (claim: Claim, { value }: ClaimSearch) =>
  ![value, Math.max(value - CLOSE, claim.check.kind === 'eval' ? -Infinity : 0), value + CLOSE].every((v) => claimHolds(claim, v));

function judgeClaim(claim: Claim, { fen, best, line, value, split }: ClaimSearch): ClaimResult {
  if (!best) return { claim, ok: false, found: 'no legal moves in this position' };
  const ok = claimHolds(claim, value);
  const note = (!ok && split) || '';
  const { check } = claim;
  if (check.kind === 'eval') return { claim, ok, found: `${best.mate !== undefined ? evalText(best, fen) : signed(value)} (${pvSan(fen, best.pv, 4)})${note}` };
  const found =
    value <= MOVE_KINDS.good.maxLoss!
      ? `${check.san} ${evalText(line!, fen)}, within ${value.toFixed(2)} of best`
      : `${check.san} loses ${value.toFixed(2)} (${evalText(line!, fen)}; best ${sanOf(fen, best.uci)} ${evalText(best, fen)})`;
  return { claim, ok, found: found + note };
}

const pawns = (x: number) => x.toFixed(2);

async function strategySection(summary: string[]): Promise<string[]> {
  const out = ['## Strategy notes', ''];
  const bands = Object.values(BANDS)
    .map((b) => (b.to === Infinity ? `${b.words} ${pawns(b.from)} and up` : `${b.words} ${pawns(b.from)}–${pawns(b.to)}`))
    .join(', ');
  const moves = Object.values(MOVE_KINDS)
    .map((k) => (k.maxLoss !== undefined ? `"${k.words}" within ${pawns(k.maxLoss)} of best` : `"${k.words}" more than ${pawns(k.minLoss!)} worse`))
    .join(', ');
  out.push(
    `Concrete claims in the opening strategy notes (\`src/data/strategies/*.claims.ts\`), checked at depth ${DEPTH}, with close calls settled at depth ${CLOSE_DEPTH}. ` +
      `Bands in pawns: ${bands}, with ${pawns(BAND_SLACK)} slack at each edge. Moves: ${moves}.`,
    '',
  );
  const found: ClaimSearch[] = [];
  if (QUICK) found.push(...(await Promise.all(CLAIMS.map((claim) => searchClaim(claim, first)))));
  else for (const [i, claim] of CLAIMS.entries()) {
    process.stdout.write(`  claim ${i + 1}/${CLAIMS.length}        \r`);
    found.push(await searchClaim(claim, first));
  }
  const close = CLAIMS.flatMap((claim, i) => (isCloseClaim(claim, found[i]) ? [i] : []));
  await Promise.all(close.map((i) => searchClaim(CLAIMS[i], steady)));
  for (const i of close) found[i] = await settleClaim(CLAIMS[i]);
  const results = CLAIMS.map((claim, i) => judgeClaim(claim, found[i]));
  const failed = results.filter((r) => !r.ok);
  out.push(`**${results.length - failed.length} of ${results.length} claims hold.**`, '');
  for (const r of failed) summary.push(`- 📝 Strategy claim fails — ${r.claim.opening} (${r.claim.field}): "${r.claim.quote}" → ${r.found}`);
  out.push('| Opening | Claim | Position | Expected | Stockfish | |', '|---|---|---|---|---|---|');
  for (const r of results) {
    out.push(
      `| ${r.claim.opening} (${r.claim.field}) | "${r.claim.quote}" | \`${r.claim.moves}\` | ${describeCheck(r.claim.check)} | ${r.found} | ${r.ok ? '✅' : '❌'} |`,
    );
  }
  out.push('');
  return out;
}

// ───────── report
async function main() {
  if (STRATEGIES_ONLY) {
    const summary: string[] = [];
    const section = await strategySection(summary);
    mkdirSync('docs', { recursive: true });
    writeFileSync('docs/strategy-claims.md', ['# Strategy claims (partial run)', '', ...summary, '', ...section].join('\n'));
    console.log(`\n\nWrote docs/strategy-claims.md (${summary.length} failing claims)`);
    quitEngines();
    return;
  }

  const reps = ALL_REPERTOIRES.map(buildRepertoire);
  const checked = ONLY_REP ? reps.filter((r) => r.spec.id === ONLY_REP) : reps;
  if (!checked.length) throw new Error(`No repertoire with id "${ONLY_REP}"`);
  const out: string[] = [];
  const summary: string[] = [];
  const today = new Date().toISOString().slice(0, 10);

  out.push('# Repertoire verification report', '');
  out.push(
    `Generated ${today} by \`npm run verify\`. Stockfish 19 at depth ${DEPTH}` +
      (TOKEN
        ? '; Lichess masters database; Lichess games rated 1600–2200 (blitz, rapid, classical), shown as "club".'
        : '. **Lichess data skipped** (no `LICHESS_TOKEN` in `.env.local`).'),
    '',
    'Evaluations are from White\'s point of view (+ is good for White). "Loss" is how much worse the book move is than Stockfish\'s top choice, in pawns. Under 0.30 is normal opening noise.' +
      ` A move of yours that's flagged or within 0.20 of it, or a claim that fails or nearly does, is settled by the average of two searches at depth ${CLOSE_DEPTH}, so its loss can differ a little from the evaluations beside it.`,
    '',
  );

  for (const rep of checked) {
    console.log(`\n${rep.spec.name}`);
    const seen = new Set<Edge>();
    const checks = new Map<Edge, MoveCheck>();
    const repOut: string[] = [`## ${rep.spec.name}`, ''];

    await searchRepertoire(rep);

    for (const line of rep.lines) {
      const fresh = line.plies.filter((e) => !seen.has(e));
      fresh.forEach((e) => seen.add(e));
      const rows: string[] = [];
      for (const e of fresh) {
        const c = await checkEdge(rep, e);
        checks.set(e, c);
        const yours = e.mover === rep.side;
        rows.push(
          `| ${yours ? '**' + formatMove(e) + '**' : formatMove(e)} | ${c.bookEval} | ${c.best.san} ${c.best.eval} | ${yours ? (c.loss / 100).toFixed(2) : ''} | ${
            c.masters ? `${c.masters.games} (${pct(c.masters.share)})` : '–'
          } | ${c.club ? `${c.club.games} (${pct(c.club.share)}, scores ${pct(c.club.score)})` : '–'} | ${c.flags.join('<br>')} |`,
        );
        for (const f of c.flags) {
          if (!f.startsWith('ℹ️')) summary.push(`- ${f} — ${rep.spec.name}, *${line.spec.name}*, ${formatMove(e)}`);
        }
      }
      const last = line.plies[line.plies.length - 1];
      const endEval = (await first(last.fenAfter))[0];
      repOut.push(`### ${line.spec.name}`, '');
      repOut.push(`\`${movesText(line.plies)}\``, '');
      repOut.push(
        `**Final position:** ${evalText(endEval, last.fenAfter)} (Stockfish continues ${pvSan(last.fenAfter, endEval.pv)})`,
        '',
      );
      if (rows.length) {
        repOut.push('| Move | Eval after book move | Stockfish best | Loss | Masters games | Club games | Flags |');
        repOut.push('|---|---|---|---|---|---|---|');
        repOut.push(...rows, '');
      }
    }

    if (TOKEN) {
      const gaps = await findGaps(rep, reps);
      repOut.push('### Gaps: common club replies not covered', '');
      repOut.push(
        `"Frequency" is roughly how many of every 100 games that reach \`${scopeOf(rep.spec)}\` (with you playing this repertoire) reach that reply. ` +
          `Every reply at 0.5 in 100 or more should be answered, here or in another repertoire of the same colour.`,
        '',
      );
      if (!gaps.length) repOut.push('None found.');
      for (const g of gaps) {
        repOut.push(gapLine(g));
      }
      repOut.push('');
      if (gaps.length) {
        summary.push(
          `- 🕳️ ${rep.spec.name}: ${gaps.length} unanswered ${gaps.length === 1 ? 'reply' : 'replies'} at 0.5 in 100 or more ` +
            `(largest ${(100 * gaps[0].frequency).toFixed(1)} in 100: ${gaps[0].after} ${gaps[0].san})`,
        );
      }
    }
    out.push(...repOut);
  }

  if (ONLY_REP) {
    const file = `scripts/.cache/verify-${ONLY_REP}.md`;
    writeFileSync(file, [...out.slice(0, 6), '## Summary', '', ...(summary.length ? summary : ['Nothing flagged.']), '', ...out.slice(6)].join('\n'));
    console.log(`\n\nWrote ${file} (${summary.length} flags)`);
    quitEngines();
    return;
  }

  if (TOKEN) {
    out.push('## Coverage', '');
    out.push(
      'Opponent replies that no repertoire answers yet, before any repertoire takes over. ' +
        '"Frequency" is how many of every 100 of your games with that colour reach the reply; replies under 1 in 100 are left out.',
      '',
    );
    for (const side of ['white', 'black'] as const) {
      const uncovered = await findUncovered(side, reps);
      out.push(`### As ${side === 'white' ? 'White' : 'Black'}`, '');
      if (!uncovered.length) out.push('Everything at 1 in 100 or more is answered.');
      for (const g of uncovered) {
        out.push(gapLine(g));
      }
      out.push('');
      if (uncovered.length) {
        const total = uncovered.reduce((sum, g) => sum + g.frequency, 0);
        summary.push(`- 🧭 As ${side === 'white' ? 'White' : 'Black'}: ${uncovered.length} replies not answered yet, ${(100 * total).toFixed(1)} in 100 games in all (see Coverage)`);
      }
    }
  }

  console.log('\nStrategy notes');
  out.push(...(await strategySection(summary)));

  const report = [
    ...out.slice(0, 6),
    '## Summary',
    '',
    ...(summary.length ? summary : ['Nothing flagged.']),
    '',
    ...out.slice(6),
  ].join('\n');
  mkdirSync('docs', { recursive: true });
  writeFileSync('docs/verification-report.md', report);
  console.log(`\n\nWrote docs/verification-report.md (${summary.length} flags)`);
  quitEngines();
}

main().catch((err) => {
  console.error(err);
  quitEngines();
  process.exit(1);
});
