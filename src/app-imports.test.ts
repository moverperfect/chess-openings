import { describe, expect, it } from 'vitest';

/** The app's own sources: everything the browser loads, but not the tests. */
const SOURCES = import.meta.glob<string>(
  ['./App.tsx', './main.tsx', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', '!./**/*.test.{ts,tsx}'],
  { query: '?raw', import: 'default', eager: true },
);

/** "./lib/explorer.ts" + "../data/catalog" → "data/catalog". */
function resolve(file: string, spec: string): string {
  const parts = file.split('/').slice(0, -1);
  for (const p of spec.split('/')) {
    if (p === '..') parts.pop();
    else if (p !== '.') parts.push(p);
  }
  return parts.filter((p) => p !== '.').join('/');
}

/** What the app loads up front from src/data: the catalog, the metas, the trunks they share. */
const UP_FRONT = import.meta.glob<string>(['./data/catalog.ts', './data/*.meta.ts', './data/trunks.ts'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('app code', () => {
  it('reaches src/data only through catalog.ts (and types.ts, for types)', () => {
    expect(Object.keys(SOURCES).length).toBeGreaterThan(8);
    const wrong: string[] = [];
    for (const [file, source] of Object.entries(SOURCES)) {
      const imports = [
        ...[...source.matchAll(/^\s*(?:import|export)\s+(type\s+)?[^'"]*?\bfrom\s+['"]([^'"]+)['"]/gm)].map((m) => ({ typeOnly: Boolean(m[1]), spec: m[2] })),
        ...[...source.matchAll(/^\s*import\s+['"]([^'"]+)['"]/gm)].map((m) => ({ typeOnly: false, spec: m[1] })),
        ...[...source.matchAll(/\bimport(?:\.meta\.glob)?\(\s*\[?\s*['"]([^'"]+)['"]/g)].map((m) => ({ typeOnly: false, spec: m[1] })),
      ];
      for (const { typeOnly, spec } of imports) {
        if (!spec.startsWith('.')) continue;
        const target = resolve(file, spec).replace(/\.(ts|tsx|json)$/, '');
        if (!target.startsWith('data')) continue;
        if (target === 'data/catalog' || (target === 'data/types' && typeOnly)) continue;
        wrong.push(`${file} imports ${spec}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  it('loads no repertoire lines up front: the catalog and metas import only metas, trunks, types and roots.json', () => {
    expect(Object.keys(UP_FRONT).length).toBeGreaterThan(3);
    const wrong: string[] = [];
    for (const [file, source] of Object.entries(UP_FRONT)) {
      // Static imports only: the catalog's dynamic import()s are how the lines load on demand.
      const statics = [
        ...[...source.matchAll(/^\s*(?:import|export)\s+(type\s+)?[^'"]*?\bfrom\s+['"]([^'"]+)['"]/gm)].map((m) => ({ typeOnly: m[1], spec: m[2] })),
        ...[...source.matchAll(/^\s*import\s+['"]([^'"]+)['"]/gm)].map((m) => ({ typeOnly: undefined, spec: m[1] })),
      ];
      for (const { typeOnly, spec } of statics) {
        if (!spec.startsWith('.')) continue;
        const ok = Boolean(typeOnly) || /^\.\/(trunks|[\w-]+\.meta|explorer\/roots\.json)$/.test(spec);
        if (!ok) wrong.push(`${file} imports ${spec}`);
      }
    }
    expect(wrong).toEqual([]);
  });
});
