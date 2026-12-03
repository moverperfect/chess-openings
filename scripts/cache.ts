/**
 * Cached Lichess explorer answers, shared by the authoring tools (club, verify, build-explorer). Lichess asks for
 * one request at a time, so every request goes through a lock that works across processes: the tools can run side
 * by side, and a position is fetched at most once.
 */
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import lockfile from 'proper-lockfile';
import { positionKey } from '../src/lib/repertoire';
import { fetchExplorer, type ExplorerDb, type ExplorerResult } from './explorer';

const CACHE_DIR = 'scripts/.cache';
/** Answers fetched through `cachedExplore`. verify.json and explorer-tree.json hold older answers. */
const CLUB_CACHE = join(CACHE_DIR, 'club.json');

/** Write a file in one step (temp file, then rename), so another tool never reads it half-written. */
export function writeFileAtomic(path: string, data: string) {
  const tmp = `${path}.${process.pid}.tmp`;
  writeFileSync(tmp, data);
  renameSync(tmp, path);
}

/** Parsed cache files, re-parsed when their modification time changes. */
const parsed = new Map<string, { mtimeMs: number; data: Record<string, ExplorerResult> }>();
function readCache(path: string, pick = (j: any) => j): Record<string, ExplorerResult> {
  try {
    const { mtimeMs } = statSync(path);
    const seen = parsed.get(path);
    if (seen?.mtimeMs === mtimeMs) return seen.data;
    const data = pick(JSON.parse(readFileSync(path, 'utf8'))) ?? {};
    parsed.set(path, { mtimeMs, data });
    return data;
  } catch {
    return {}; // missing or unreadable: for a lookup, that's just a cache miss
  }
}

export const cacheKey = (db: ExplorerDb, fen: string) => `${db}|${positionKey(fen)}`;

/** The explorer's answer for `fen` if any tool has already asked Lichess for it. */
export function cachedAnswer(db: ExplorerDb, fen: string): ExplorerResult | undefined {
  const k = cacheKey(db, fen);
  return (
    readCache(CLUB_CACHE)[k] ??
    readCache(join(CACHE_DIR, 'explorer-tree.json'))[k] ??
    readCache(join(CACHE_DIR, 'verify.json'), (j) => j.explorer)[k]
  );
}

/** The explorer's answer for `fen`, from any cache in scripts/.cache, else from Lichess (then cached). */
export async function cachedExplore(db: ExplorerDb, fen: string, token: string): Promise<ExplorerResult> {
  const hit = cachedAnswer(db, fen);
  if (hit) return hit;
  mkdirSync(CACHE_DIR, { recursive: true });
  const release = await lichessLock();
  try {
    // Another tool may have fetched it while we waited.
    const again = cachedAnswer(db, fen);
    if (again) return again;
    const saved = savedClubAnswers();
    const r = await fetchExplorer(db, fen, token);
    writeFileAtomic(CLUB_CACHE, JSON.stringify({ ...saved, [cacheKey(db, fen)]: r }));
    return r;
  } finally {
    await release();
  }
}

/**
 * Wait for the cross-process lock on Lichess requests. A live holder refreshes it every 10 s; one left by a crashed
 * or interrupted tool goes stale after 30 s. Only "someone else holds it" is worth waiting for: other errors throw.
 */
async function lichessLock(): Promise<() => Promise<void>> {
  for (;;) {
    try {
      return await lockfile.lock(CACHE_DIR, {
        lockfilePath: join(CACHE_DIR, 'lichess-requests.lock'),
        realpath: false,
        stale: 30_000,
        update: 10_000,
      });
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'ELOCKED') throw err;
      await new Promise((r) => setTimeout(r, 250));
    }
  }
}

/** club.json as saved now, read strictly before a fetch: overwriting an unreadable cache would lose every answer. */
function savedClubAnswers(): Record<string, ExplorerResult> {
  if (!existsSync(CLUB_CACHE)) return {};
  try {
    return JSON.parse(readFileSync(CLUB_CACHE, 'utf8'));
  } catch (err) {
    throw new Error(`${CLUB_CACHE} is unreadable (${(err as Error).message}); fix or delete it, then run again`);
  }
}
