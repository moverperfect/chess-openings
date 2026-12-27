import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { EnginePool } from './engine';

// A stand-in for Stockfish: it logs what it's told, and answers each search after 150 ms with the position it was given.
const FAKE = `#!${process.execPath}
const { appendFileSync } = require('node:fs');
const log = (line) => appendFileSync(process.env.FAKE_ENGINE_LOG, process.pid + ' ' + line + '\\n');
let fen = '';
require('node:readline').createInterface({ input: process.stdin }).on('line', (line) => {
  log(line);
  if (line === 'isready') console.log('readyok');
  if (line.startsWith('position fen ')) fen = line.slice(13);
  if (line === 'go depth 99') process.exit(3);
  if (line.startsWith('go ')) setTimeout(() => {
    log('done');
    console.log('info depth 1 multipv 1 score cp ' + fen + ' pv e2e4');
    console.log('bestmove e2e4');
  }, 150);
  if (line === 'quit') process.exit();
});
`;

let dir: string;
let pool: EnginePool;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'engine-pool-'));
  writeFileSync(join(dir, 'engine.cjs'), FAKE);
  chmodSync(join(dir, 'engine.cjs'), 0o755);
  process.env.FAKE_ENGINE_LOG = join(dir, 'log');
  pool = new EnginePool(join(dir, 'engine.cjs'), 2);
});
afterEach(() => {
  pool.quit();
  delete process.env.FAKE_ENGINE_LOG;
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 }); // the engines may still be logging `quit`
});

it('gives each search its own answer, two at a time, each on one thread, 64 MB and an empty hash', async () => {
  const asked = [11, 22, 33, 44, 55];
  const answers = await Promise.all(asked.map((n) => pool.analyse(String(n), { depth: 1 })));
  expect(answers.map(([line]) => line.cp)).toEqual(asked);

  const log = readFileSync(join(dir, 'log'), 'utf8').trim().split('\n');
  expect(new Set(log.map((l) => l.split(' ')[0])).size).toBe(2);
  expect(log.filter((l) => l.includes('Threads value 1'))).toHaveLength(2);
  expect(log.filter((l) => l.includes('Hash value 64'))).toHaveLength(2);
  expect(log.filter((l) => l.endsWith(' ucinewgame'))).toHaveLength(asked.length);
  let running = 0;
  let most = 0;
  for (const l of log) {
    if (l.includes(' go ')) most = Math.max(most, ++running);
    if (l.endsWith(' done')) running--;
  }
  expect(most).toBe(2);
});

it('fails the search when its engine stops, instead of waiting forever', async () => {
  await expect(pool.analyse('11', { depth: 99 })).rejects.toThrow('stopped (exit 3)');
});

it('runs the searches queued behind an engine that stops, on a new one', async () => {
  const one = new EnginePool(join(dir, 'engine.cjs'), 1);
  const [failed, queued] = await Promise.allSettled([one.analyse('11', { depth: 99 }), one.analyse('22', { depth: 1 })]);
  one.quit();
  expect(failed.status).toBe('rejected');
  expect(queued).toMatchObject({ status: 'fulfilled', value: [{ cp: 22 }] });
});
