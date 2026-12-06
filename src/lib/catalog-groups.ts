/**
 * The catalogue as the picker's menu lists it, grouped by colour and the opponent's first move, read from each
 * repertoire's trunk (library.ts has the shared pieces).
 */
import type { RepertoireMeta, Side } from '../data/types';
import { colourName, commonStart, movesText } from './library';

/**
 * How many plies of a trunk say which opening a repertoire meets: White's first move and Black's reply, or, for a
 * Black repertoire, White's first move.
 */
const OPENING_PLIES: Record<Side, number> = { white: 2, black: 1 };

const sansOf = (meta: RepertoireMeta) => meta.trunk.map((m) => m.san);

export interface OpeningGroup {
  /** "vs 1…e5" or "vs 1.e4"; "1.d4 d5" when White's repertoires open with different moves. */
  label: string;
  reps: RepertoireMeta[];
}

export interface ColourGroup {
  side: Side;
  /** "White · 1.e4" when every White repertoire opens with 1.e4, else "White"; "Black". */
  label: string;
  groups: OpeningGroup[];
}

/**
 * The catalogue as the picker lists it: White, then Black, each grouped by the opponent's first move (from each
 * trunk), groups and repertoires in catalogue order.
 */
export function groupCatalog(metas: readonly RepertoireMeta[]): ColourGroup[] {
  const out: ColourGroup[] = [];
  for (const side of ['white', 'black'] as const) {
    const ofSide = metas.filter((m) => m.side === side);
    if (!ofSide.length) continue;
    // White's own first move goes in the colour's heading when they all share it, else in each group's label.
    const [first] = side === 'white' ? commonStart(ofSide.map(sansOf), 1) : [];
    const groups = new Map<string, OpeningGroup>();
    for (const m of ofSide) {
      const key = sansOf(m).slice(0, OPENING_PLIES[side]);
      const id = key.join(' ');
      let g = groups.get(id);
      if (!g) groups.set(id, (g = { label: groupName(side, key, first !== undefined), reps: [] }));
      g.reps.push(m);
    }
    out.push({ side, label: first ? `White · ${movesText([first])}` : colourName(side), groups: [...groups.values()] });
  }
  return out;
}

/** A group's label from its opening moves (`key`); `sharedFirst` when White's first move is in the colour heading. */
function groupName(side: Side, key: string[], sharedFirst: boolean): string {
  if (side === 'black') return key.length ? `vs ${movesText(key)}` : 'vs any first move';
  if (sharedFirst) return key.length > 1 ? `vs 1…${key[1]}` : 'vs any reply';
  if (!key.length) return 'any first move';
  return key.length > 1 ? movesText(key) : `${movesText(key)}, any reply`;
}
