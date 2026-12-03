import { describe, expect, it } from 'vitest';
import { ALL_REPERTOIRES } from '.';
import { CATALOG, loadRepertoire } from './catalog';

describe('catalog', () => {
  it('lists every repertoire in the order of index.ts, with the metadata its lines module uses', () => {
    expect(CATALOG.map((m) => m.id)).toEqual(ALL_REPERTOIRES.map((r) => r.id));
    for (const [i, meta] of CATALOG.entries()) {
      const { id, name, side, tagline, trunk } = ALL_REPERTOIRES[i];
      expect({ id, name, side, tagline, trunk }).toEqual(meta);
    }
  });

  it('loads each repertoire on demand', async () => {
    for (const [i, meta] of CATALOG.entries()) expect(await loadRepertoire(meta.id)).toBe(ALL_REPERTOIRES[i]);
  });

  it('rejects an unknown repertoire', async () => {
    await expect(loadRepertoire('no-such-repertoire')).rejects.toThrow('no-such-repertoire');
  });
});
