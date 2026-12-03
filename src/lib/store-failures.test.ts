import { describe, expect, it, vi } from 'vitest';
import { CATALOG } from '../data/catalog';

// Each failure below is simulated by the catalog's loaders; vitest gives this file its own copies of the stores.
const failing = new Set<string>();
vi.mock('../data/catalog', async (importOriginal) => {
  const real = await importOriginal<typeof import('../data/catalog')>();
  return {
    ...real,
    loadRepertoire: (id: string) => (failing.has(id) ? Promise.reject(new Error(`offline: ${id}`)) : real.loadRepertoire(id)),
    loadSlice: (file: string) => (failing.has(file) ? Promise.reject(new Error(`offline: ${file}`)) : real.loadSlice(file)),
    loadPositionIndex: () => (failing.has('where.json') ? Promise.reject(new Error('offline: where.json')) : real.loadPositionIndex()),
  };
});

const { ensureRepertoire, repertoireLoadFailed } = await import('./repertoire-store');
const { ensureSlicesFor, sliceLoadFailed, slicesReadyFor } = await import('./explorer-store');

describe('a repertoire that fails to load', () => {
  const [spanish, scotch] = CATALOG;

  it('stays failed while another one loads, and loads on a retry', async () => {
    failing.add(scotch.id);
    await expect(ensureRepertoire(scotch.id)).rejects.toThrow('offline');
    await ensureRepertoire(spanish.id);
    expect(repertoireLoadFailed([scotch.id])).toBe(true);
    expect(repertoireLoadFailed([spanish.id])).toBe(false);
    failing.delete(scotch.id);
    await ensureRepertoire(scotch.id);
    expect(repertoireLoadFailed([scotch.id])).toBe(false);
  });
});

describe('a detour whose position index fails to load', () => {
  it('says the data failed to load, rather than that the position is ready', async () => {
    const detour = ['e4', 'e5', 'Bc4', 'Bc5', 'Nf3', 'Nc6'];
    failing.add('where.json');
    await expect(ensureSlicesFor(detour)).rejects.toThrow('offline');
    expect(slicesReadyFor(detour)).toBe(false);
    expect(sliceLoadFailed(detour)).toBe(true);
    failing.delete('where.json');
    await ensureSlicesFor(detour);
    expect(slicesReadyFor(detour)).toBe(true);
    expect(sliceLoadFailed(detour)).toBe(false);
  });
});
