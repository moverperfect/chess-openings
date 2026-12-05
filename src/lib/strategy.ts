/** Finding an opening's strategy note, shared by the app (lib/explorer.ts) and `npm run build-explorer`. */
import type { Strategy } from '../data/types';

/** The opening name and its parents, most specific first: "A: B, C", "A: B", "A". */
export function nameAndParents(name: string): string[] {
  const [family, variation] = name.split(': ');
  const parts = variation ? variation.split(', ') : [];
  const out: string[] = [];
  for (let i = parts.length; i > 0; i--) out.push(`${family}: ${parts.slice(0, i).join(', ')}`);
  out.push(family);
  return out;
}

/** The note for an opening in `notes`: its own, or the nearest parent's. `from` says which name it came from. */
export function findStrategy(
  notes: Readonly<Record<string, Strategy>>,
  name: string | undefined,
): { strategy: Strategy; from: string } | undefined {
  if (!name) return undefined;
  for (const n of nameAndParents(name)) if (notes[n]) return { strategy: notes[n], from: n };
  return undefined;
}
