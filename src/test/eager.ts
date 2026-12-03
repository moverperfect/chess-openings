/**
 * Eager data for tests, which run synchronously in node: every explorer slice, merged into the explorer store,
 * and every repertoire built in full. The app loads both on demand instead (src/data/catalog.ts).
 */
import { ALL_REPERTOIRES } from '../data';
import type { ExplorerSlice } from '../data/types';
import { addSlice } from '../lib/explorer-store';
import { buildRepertoire, type BuiltRepertoire } from '../lib/repertoire';

/** Every slice in src/data/explorer/, by file name ("core.json"). */
export const SLICE_FILES: Record<string, ExplorerSlice> = Object.fromEntries(
  Object.entries(
    import.meta.glob<ExplorerSlice>(['../data/explorer/*.json', '!../data/explorer/roots.json', '!../data/explorer/where.json'], {
      eager: true,
      import: 'default',
    }),
  ).map(([path, slice]) => [path.split('/').pop()!, slice]),
);

/** The position index: every position in the snapshot → a slice that holds it. */
export const WHERE: Record<string, string> =
  Object.values(import.meta.glob<Record<string, string>>('../data/explorer/where.json', { eager: true, import: 'default' }))[0] ?? {};

/** Merge every slice into the explorer store, so lib/explorer.ts sees the whole snapshot. */
export function loadAllSlices(): void {
  for (const [file, slice] of Object.entries(SLICE_FILES)) addSlice(file, slice);
}

const merged = new Map<string, ExplorerSlice>();

/** The given slices merged, as the app sees them once it has loaded just those. Cached: many lines share a path. */
export function mergeSlices(files: string[]): ExplorerSlice {
  const key = files.join('|');
  const hit = merged.get(key);
  if (hit) return hit;
  const out: ExplorerSlice = { nodes: {}, names: {}, notes: {} };
  merged.set(key, out);
  for (const f of files) {
    Object.assign(out.nodes, SLICE_FILES[f].nodes);
    Object.assign(out.names, SLICE_FILES[f].names);
    Object.assign(out.notes, SLICE_FILES[f].notes);
  }
  return out;
}

/** Every repertoire, built in full. */
export const buildAll = (): BuiltRepertoire[] => ALL_REPERTOIRES.map(buildRepertoire);
