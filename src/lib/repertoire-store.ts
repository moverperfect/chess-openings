/**
 * The repertoires as loaded so far. Each starts as a stub built from its catalog entry, holding only its trunk, so
 * the explorer's badges on 1.e4, 1…e5 and the like work at once. `ensureRepertoire` swaps in the full build when its
 * lines arrive; React components re-render through `useRepertoires`.
 */
import { useSyncExternalStore } from 'react';
import { CATALOG, loadRepertoire } from '../data/catalog';
import type { RepertoireMeta } from '../data/types';
import { nodes } from './explorer-store';
import { buildRepertoire, pathKeys, type BuiltRepertoire } from './repertoire';
import { PROTO_CATALOG } from '../prototype/planned-repertoires';
import { prototypeActive } from '../prototype/prototype-variant';

/** A stand-in with one line, the trunk, and no plan: it gives the trunk badges and nothing else. */
export function stubOf(meta: RepertoireMeta): BuiltRepertoire {
  const built = buildRepertoire({
    ...meta,
    intro: '',
    principles: [],
    lines: [{ id: `${meta.id}:trunk`, name: meta.name, group: '', story: '', moves: meta.trunk, plan: '' }],
  });
  return { ...built, stub: true };
}

/** Each repertoire's scope position: where it takes over, after its trunk. */
const SCOPE_KEYS = new Map(CATALOG.map((m) => [m.id, pathKeys(m.trunk.map((t) => t.san)).at(-1)!]));

// PROTOTYPE: with the picker prototype on, the planned placeholders join as stubs too (they never load), so their
// trunk badges show in Learn.
let repertoires: BuiltRepertoire[] = (prototypeActive() ? PROTO_CATALOG : CATALOG).map(stubOf);
const loading = new Map<string, Promise<BuiltRepertoire>>();
const failedIds = new Set<string>();
const listeners = new Set<() => void>();
const changed = () => {
  for (const l of listeners) l();
};

/** Every repertoire in display order, each a stub until its lines load. A new array after every change. */
export const getRepertoires = (): BuiltRepertoire[] => repertoires;

export const getRepertoire = (id: string): BuiltRepertoire | undefined => repertoires.find((r) => r.spec.id === id);

/** Load a repertoire's lines and swap in its full build, once: repeat calls share the first call's promise. */
export function ensureRepertoire(id: string): Promise<BuiltRepertoire> {
  let p = loading.get(id);
  if (!p) {
    failedIds.delete(id);
    p = loadRepertoire(id).then(
      (spec) => {
        const built = buildRepertoire(spec);
        if (built.problems.length) console.warn(`Problems in ${spec.name}:`, built.problems);
        repertoires = repertoires.map((r) => (r.spec.id === id ? built : r));
        changed();
        return built;
      },
      (err) => {
        loading.delete(id); // let a later call try again
        failedIds.add(id);
        repertoires = [...repertoires]; // a new snapshot, so components re-render and say so
        changed();
        throw err;
      },
    );
    loading.set(id, p);
  }
  return p;
}

/**
 * The repertoires these moves need, in display order: every one whose scope position they pass through, and every
 * one the loaded explorer slices tag on a position they pass through (a transposition into its lines).
 */
export const repertoiresOnPath = (sans: string[]): string[] => {
  const keys = pathKeys(sans);
  const scopes = new Set(keys);
  const tagged = new Set(keys.flatMap((k) => nodes[k]?.reps ?? []));
  return CATALOG.filter((m) => scopes.has(SCOPE_KEYS.get(m.id)!) || tagged.has(m.id)).map((m) => m.id);
};

/** Load the full build of every repertoire these moves need (see `repertoiresOnPath`). */
export async function ensureRepertoiresOnPath(sans: string[]): Promise<void> {
  await Promise.all(repertoiresOnPath(sans).map(ensureRepertoire));
}

/** True once every repertoire these moves need is fully loaded. */
export const repertoiresReadyOnPath = (sans: string[]): boolean => repertoiresOnPath(sans).every((id) => !getRepertoire(id)?.stub);

/** True when one of these repertoires failed to load (offline, or a deploy replaced the chunk). */
export const repertoireLoadFailed = (ids: string[]): boolean => ids.some((id) => failedIds.has(id));

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Every repertoire in display order, stubs included; re-renders when one loads. */
export function useRepertoires(): BuiltRepertoire[] {
  return useSyncExternalStore(subscribe, getRepertoires);
}
