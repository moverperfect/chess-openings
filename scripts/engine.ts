import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';

export const STOCKFISH =
  process.env.STOCKFISH_PATH ?? join(homedir(), '.local/share/stockfish/stockfish/stockfish-linux-x86-64-universal');

export interface EngineLine {
  uci: string;
  /** Centipawns from the side to move's point of view. Mates are mapped to ±100000 minus the distance. */
  cp: number;
  mate?: number;
  pv: string[];
}

export interface SearchOptions {
  depth: number;
  multipv?: number;
  searchmoves?: string[];
}

/** Minimal UCI client: one search at a time. */
export class Engine {
  private proc: ChildProcessWithoutNullStreams;
  private listeners: ((line: string) => void)[] = [];
  /** Rejects if the engine stops before `quit`, so a search on it fails instead of waiting forever. */
  private died: Promise<never>;

  constructor(path: string, options: Record<string, string | number> = {}) {
    this.proc = spawn(path, [], { stdio: 'pipe' });
    this.died = new Promise((_, reject) => {
      this.proc.on('error', reject);
      this.proc.on('exit', (code, signal) => reject(new Error(`${path} stopped (${signal ?? `exit ${code}`})`)));
    });
    this.died.catch(() => {}); // only a search in progress cares
    this.proc.stdin.on('error', () => {}); // writing to a stopped engine: `died` reports it
    createInterface({ input: this.proc.stdout }).on('line', (line) => this.listeners.forEach((l) => l(line)));
    this.send('uci');
    for (const [name, value] of Object.entries(options)) this.send(`setoption name ${name} value ${value}`);
  }

  private send(cmd: string) {
    this.proc.stdin.write(cmd + '\n');
  }

  private waitFor(prefix: string, onLine?: (line: string) => void): Promise<string> {
    const seen = new Promise<string>((resolve) => {
      const listener = (line: string) => {
        onLine?.(line);
        if (line.startsWith(prefix)) {
          this.listeners = this.listeners.filter((l) => l !== listener);
          resolve(line);
        }
      };
      this.listeners.push(listener);
    });
    return Promise.race([seen, this.died]);
  }

  async ready() {
    const done = this.waitFor('readyok');
    this.send('isready');
    await done;
  }

  /** Forget earlier searches, so the next one doesn't depend on them. */
  newGame() {
    this.send('ucinewgame');
  }

  async analyse(fen: string, opts: SearchOptions): Promise<EngineLine[]> {
    await this.ready();
    this.send(`setoption name MultiPV value ${opts.multipv ?? 1}`);
    this.send(`position fen ${fen}`);
    const lines = new Map<number, EngineLine>();
    const done = this.waitFor('bestmove', (line) => {
      if (!line.startsWith('info') || !line.includes(' pv ')) return;
      const t = line.split(' ');
      const at = (k: string) => t[t.indexOf(k) + 1];
      if (line.includes('lowerbound') || line.includes('upperbound')) return;
      const multipv = t.includes('multipv') ? Number(at('multipv')) : 1;
      const pv = t.slice(t.indexOf('pv') + 1);
      const kind = at('score');
      const value = Number(t[t.indexOf('score') + 2]);
      const mate = kind === 'mate' ? value : undefined;
      const cp = mate === undefined ? value : Math.sign(mate) * (100000 - Math.abs(mate));
      lines.set(multipv, { uci: pv[0], cp, mate, pv });
    });
    this.send(`go depth ${opts.depth}${opts.searchmoves ? ' searchmoves ' + opts.searchmoves.join(' ') : ''}`);
    await done;
    return [...lines.entries()].sort((a, b) => a[0] - b[0]).map(([, l]) => l);
  }

  quit() {
    this.send('quit');
  }
}

/**
 * Runs searches side by side on single-threaded engines: far more positions per minute than giving one engine all
 * the threads. Each search starts with an empty hash, so its result doesn't depend on what ran before it.
 * The authoring machine is shared: at most 4 threads and 256 MB of hash in all.
 */
export class EnginePool {
  private idle: Engine[] = [];
  private started: Engine[] = [];
  private waiting: ((engine: Engine) => void)[] = [];

  constructor(
    private path = STOCKFISH,
    private size = 4,
  ) {}

  private start(): Engine {
    const engine = new Engine(this.path, { Threads: 1, Hash: 64 });
    this.started.push(engine);
    return engine;
  }

  private acquire(): Engine | Promise<Engine> {
    const free = this.idle.pop();
    if (free) return free;
    if (this.started.length < this.size) return this.start();
    return new Promise((resolve) => this.waiting.push(resolve));
  }

  async analyse(fen: string, opts: SearchOptions): Promise<EngineLine[]> {
    const engine = await this.acquire();
    let healthy = false;
    try {
      engine.newGame();
      const lines = await engine.analyse(fen, opts);
      healthy = true;
      return lines;
    } finally {
      if (!healthy) this.started = this.started.filter((e) => e !== engine);
      const next = this.waiting.shift();
      if (next) next(healthy ? engine : this.start());
      else if (healthy) this.idle.push(engine);
    }
  }

  /** Stop the engines. Call it when no search is running; a later search starts new ones. */
  quit() {
    for (const engine of this.started) engine.quit();
    this.started = [];
    this.idle = [];
  }
}
