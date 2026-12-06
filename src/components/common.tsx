import { useState } from 'react';
import type { Side } from '../data/types';
import { ensureRepertoire, repertoireLoadFailed } from '../lib/repertoire-store';
import { describeDue, MAX_BOX, statusOf, type Progress } from '../lib/srs';

export function StatusPill({ progress }: { progress: Progress[string] | undefined }) {
  const status = statusOf(progress);
  const label = status === 'learning' ? describeDue(progress) : status;
  return <span className={`pill pill-${status}`}>{label}</span>;
}

export function MasteryDots({ box }: { box: number }) {
  return (
    <span className="dots" title={`Memory strength ${box}/${MAX_BOX}`}>
      {Array.from({ length: MAX_BOX }, (_, i) => (
        <span key={i} className={i < box ? 'dot on' : 'dot'} />
      ))}
    </span>
  );
}

export const SideDot = ({ side }: { side: Side }) => <span className={`side-dot side-dot-${side}`} aria-hidden="true" />;

/** While these repertoires' lines load, or once one of them fails to, with a way to try again. */
export function Loading({ ids }: { ids: string[] }) {
  if (!repertoireLoadFailed(ids)) return <div className="card muted">Loading…</div>;
  return <LoadFailed className="card muted" what={ids.length > 1 ? 'these repertoires' : 'this repertoire'} onRetry={() => retryRepertoires(ids)} />;
}

/** "Couldn't load <what>. Try again", for a chunk that failed to load (offline, or replaced by a deploy). */
export function LoadFailed({ what, onRetry, className }: { what: string; onRetry: () => void; className?: string }) {
  return (
    <span className={className} role="alert">
      Couldn't load {what}.{' '}
      <button className="link" onClick={onRetry}>
        Try again
      </button>
    </span>
  );
}

/** Loads again whichever of these repertoires failed to load. */
export function retryRepertoires(ids: string[]) {
  for (const id of ids) if (repertoireLoadFailed([id])) ensureRepertoire(id).catch((err) => console.error(err));
}

/**
 * A part of the app that loads on demand: `load` is a retrying dynamic import (lib/retry.ts). `get()` loads it, or
 * loads it again after a failure, and resolves with the module; `module` holds it once it's in.
 */
export function useChunk<T>(load: () => Promise<T>) {
  const [module, setModule] = useState<T | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');
  const get = () => {
    setState('loading');
    return load().then(
      (m) => {
        setModule(m);
        setState('idle');
        return m;
      },
      (err: unknown) => {
        console.error(err);
        setState('failed');
        throw err;
      },
    );
  };
  return { module, state, get };
}
