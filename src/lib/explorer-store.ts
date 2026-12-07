/**
 * The explorer snapshot as loaded so far: the slices of src/data/explorer/ merged into one set of maps, which
 * lib/explorer.ts reads synchronously. `ensureSlicesFor` loads what a line of moves needs; React components
 * re-render on each load through `useExplorerData`.
 */
import { useSyncExternalStore } from 'react';
import { SLICE_ROOTS, loadPositionIndex, loadSlice } from '../data/catalog';
import type { ExplorerSlice, OpeningName, Strategy, TreeNode } from '../data/types';
import { pathKeys } from './repertoire';

/** Every loaded position, by position key. */
export const nodes: Record<string, TreeNode> = {};
/** Every loaded opening name, by position key. */
export const names: Record<string, OpeningName> = {};
/** The strategy notes the loaded names use, by opening name. */
export const notes: Record<string, Strategy> = {};

const loading = new Map<string, Promise<void>>();
const loaded = new Set<string>();
let version = 0;
const failedFiles = new Set<string>();
const listeners = new Set<() => void>();
const changed = () => {
  version++;
  for (const l of listeners) l();
};

/** Merge a slice into the maps. The app gets slices through `ensureSlicesFor`; tests add them directly. */
export function addSlice(file: string, slice: ExplorerSlice): void {
  Object.assign(nodes, slice.nodes);
  Object.assign(names, slice.names);
  Object.assign(notes, slice.notes);
  loaded.add(file);
  changed();
}

/** Load one slice, once: repeat calls (React StrictMode runs effects twice) share the first call's promise. */
export function loadSliceOnce(file: string): Promise<void> {
  let p = loading.get(file);
  if (!p) {
    failedFiles.delete(file);
    p = loadSlice(file).then(
      (slice) => addSlice(file, slice),
      (err) => {
        loading.delete(file); // let a later call try again
        failedFiles.add(file);
        changed();
        throw err;
      },
    );
    loading.set(file, p);
  }
  return p;
}

/**
 * The slices on these moves' path: core, then the slice of every root on the path, in order. They hold what the moves
 * need, except where the moves transpose into another slice or leave the club tree (see `missingOn`).
 */
export function slicesOnPath(sans: string[]): string[] {
  return [...new Set(pathKeys(sans).flatMap((key) => SLICE_ROOTS[key] ?? []))];
}

/**
 * The position index (position → the slice holding its club data, or its name for a leaf), loaded only when a line of
 * moves reaches a position its path's slices may not hold (see `missingOn`): after a move marked `elsewhere`, a move the
 * club tree doesn't list, or a second move past the tree's end.
 */
let positionIndex: Promise<Record<string, string>> | undefined;
let index: Record<string, string> | undefined;
let indexFailed = false;

/**
 * Positions on the path, without club data in `loaded`, that may be held by a slice the path doesn't pass: those
 * reached by a move no loaded position lists (a detour), or by one marked `elsewhere` (a transposition). A position
 * reached by any other listed move isn't one of them: its name came with that position's slice, and any club data of
 * its own is in the same slice or starts a slice on the path. So a line that stays in its slices, or ends one move
 * past the tree, never needs the index.
 */
export const missingOn = (sans: string[], loaded: Readonly<Record<string, TreeNode>> = nodes): string[] => {
  const keys = pathKeys(sans);
  return keys.filter(
    (key, i) => !loaded[key] && !(i > 0 && loaded[keys[i - 1]]?.moves.some((m) => m.san === sans[i - 1] && !m.elsewhere)),
  );
};

/** Every slice these moves need: the ones on the path, and those the index names for positions they miss. */
function slicesNeededFor(sans: string[]): string[] {
  const extra = index ? missingOn(sans).flatMap((key) => index![key] ?? []) : [];
  return [...new Set([...slicesOnPath(sans), ...extra])];
}

/** Load the slices for these moves, looking up any position their path's slices miss in the position index. */
export async function ensureSlicesFor(sans: string[]): Promise<void> {
  await Promise.all(slicesOnPath(sans).map(loadSliceOnce));
  if (!missingOn(sans).length) return;
  if (!positionIndex) indexFailed = false; // a new try: don't report the last one's failure meanwhile
  positionIndex ??= loadPositionIndex().then(
    (loadedIndex) => {
      index = loadedIndex;
      indexFailed = false;
      changed();
      return loadedIndex;
    },
    (err) => {
      positionIndex = undefined; // let a later call try again
      indexFailed = true;
      changed();
      throw err;
    },
  );
  await positionIndex;
  await Promise.all(slicesNeededFor(sans).map(loadSliceOnce));
}

/** True once every slice these moves need is loaded, including any the position index has to name. */
export const slicesReadyFor = (sans: string[]): boolean =>
  slicesOnPath(sans).every((f) => loaded.has(f)) && (!missingOn(sans).length || (index !== undefined && slicesNeededFor(sans).every((f) => loaded.has(f))));

/** True when a slice these moves need, or the position index, failed to load (offline, or a deploy replaced the chunk). */
export const sliceLoadFailed = (sans: string[]): boolean =>
  slicesNeededFor(sans).some((f) => failedFiles.has(f)) ||
  (indexFailed && slicesOnPath(sans).every((f) => loaded.has(f)) && missingOn(sans).length > 0);

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** A number that changes whenever a slice loads, so components re-read the maps. */
export function useExplorerData(): number {
  return useSyncExternalStore(subscribe, () => version);
}
