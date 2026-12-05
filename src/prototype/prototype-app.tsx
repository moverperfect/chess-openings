/**
 * PROTOTYPE (throwaway, branch prototype/repertoire-picker; not for main).
 *
 * The question: what should choosing between many repertoires look like? The app has 7 and the approved plan heads
 * to about 22. Practise and Map pick one from a row of buttons in the top bar, which breaks at 22, on a phone above
 * all. And Learn's badges list every repertoire that shares a move, so 1.e4 would read "★ Spanish · Scotch · …"
 * with about 12 names.
 *
 * Three variants on the existing app, switchable with ?variant=A|B|C (the floating pill, or Shift+← / Shift+→).
 * Each changes both the picker for Practise and Map and how Learn's badges read:
 *
 * - A, "Grouped menu": one compact control in the top bar opens a dropdown (a sheet on phones) of every repertoire,
 *   grouped by colour, then by the opponent's first move, with due and new counts. Badges collapse past two
 *   repertoires to "★ White ×11", the list on hover or tap.
 * - B, "Library sidebar": a persistent tree on the left (a drawer on narrower screens): colour → opponent's first
 *   move → repertoire, a progress bar each, plus "Review everything due as White / as Black". Badges name the
 *   deepest repertoire whose trunk the moves have passed, or "your 1.e4 repertoires" on a shared trunk.
 * - C, "Choose by playing": move chips pick the repertoire ("You play: White ▸ 1.e4 ▸ Black replies: [1…e5] …"),
 *   down to one repertoire or a group (the three Four Knights systems). Badges say only "★ yours" / "✓ prepared";
 *   the names move to the move's panel.
 * - D, "Recommended mix": A's top-bar pill and grouped menu, with B's "Review all due as White / as Black" at the
 *   top of the menu and a slim progress bar per row; no sidebar. Badges use B's wording.
 *
 * The ~15 planned repertoires are placeholders (planned-repertoires.ts): trunks, made-up counts, nothing to practise.
 * Hooks outside this folder: App.tsx, Explorer.tsx (badges), Practice.tsx (onNext), repertoire-store.ts (stubs).
 */
import { useEffect, type ReactNode } from 'react';
import type { BuiltRepertoire } from '../lib/repertoire';
import { PrototypeGroupedMenu } from './prototype-variant-a';
import { PrototypeLibraryBody, PrototypeLibraryTrigger } from './prototype-variant-b';
import { PrototypeMovePathBody } from './prototype-variant-c';
import { cyclePrototypeVariant, PROTOTYPE_VARIANTS, usePrototypeVariant, type PrototypeVariant } from './prototype-variant';
import type { PrototypeMixed } from './prototype-shared';
import './prototype.css';

export { PrototypeGroupMap, PrototypeMixedPractice, PrototypePlannedCard, type PrototypeMixed } from './prototype-shared';

export interface PrototypePickerProps {
  variant: PrototypeVariant;
  tab: 'learn' | 'practice' | 'map';
  reps: BuiltRepertoire[];
  /** The single selected repertoire (real or planned). */
  selectedId: string;
  /** A selection across repertoires, when there is one; it takes precedence over `selectedId`. */
  mixed: PrototypeMixed | null;
  onSelect: (id: string) => void;
  onMixed: (m: PrototypeMixed) => void;
  onTab: (tab: 'learn' | 'practice' | 'map') => void;
}

/** What goes in the top bar where the row of repertoire buttons was (Practise and Map only). */
export function PrototypeTopbarPicker(props: PrototypePickerProps) {
  if (props.variant === 'A') return <PrototypeGroupedMenu {...props} />;
  if (props.variant === 'D') return <PrototypeGroupedMenu {...props} review bars />;
  if (props.variant === 'B') return <PrototypeLibraryTrigger {...props} />;
  return null; // C picks in the page itself
}

/** The page around the tab's content: B adds the sidebar, C the move chips; A and D leave it alone. */
export function PrototypeBody(props: PrototypePickerProps & { children: ReactNode }) {
  if (props.variant === 'B') return <PrototypeLibraryBody {...props} />;
  if (props.variant === 'C') return <PrototypeMovePathBody {...props} />;
  return <main>{props.children}</main>;
}

/** The floating ← label → pill; dev builds only. Shift+← / Shift+→ cycle (plain arrows step Learn's moves). */
export function PrototypeSwitcher() {
  const variant = usePrototypeVariant();
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const onKey = (e: KeyboardEvent) => {
      if (!e.shiftKey || e.metaKey || e.ctrlKey || e.altKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      const t = e.target;
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement || (t instanceof HTMLElement && t.isContentEditable)) return;
      // Capture phase, and stop it here: Learn's own ← → handler doesn't look at Shift.
      e.preventDefault();
      e.stopPropagation();
      cyclePrototypeVariant(e.key === 'ArrowLeft' ? -1 : 1);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);
  if (!import.meta.env.DEV || !variant) return null;
  const v = PROTOTYPE_VARIANTS.find((x) => x.key === variant)!;
  return (
    <div className="proto-switcher" role="toolbar" aria-label="Prototype variant">
      <button onClick={() => cyclePrototypeVariant(-1)} title="Previous variant (Shift+←)">
        ←
      </button>
      <span className="proto-switcher-label">
        {v.key} · {v.name}
      </span>
      <button onClick={() => cyclePrototypeVariant(1)} title="Next variant (Shift+→)">
        →
      </button>
    </div>
  );
}
