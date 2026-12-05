import { useEffect, useRef, useState } from 'react';
import { CATALOG } from '../data/catalog';
import type { Side } from '../data/types';
import { colourName } from '../lib/library';
import { shortName, type BuiltRepertoire } from '../lib/repertoire';
import { retrying } from '../lib/retry';
import type { Progress } from '../lib/srs';
import { LoadFailed, SideDot, useChunk } from './common';

// Learn never opens the menu, so it loads with Practise or Map, not with the first screen. A failed load is tried
// again on the next click.
const loadMenu = retrying(() => import('./PickerMenu'));
/** The menu's width on a wide screen; below 640px it's a bottom sheet instead (picker.css). */
const MENU_WIDTH = 440;

/**
 * The top-bar pill for Practise and Map: it shows the current repertoire, or the colour being reviewed, and opens
 * the menu of every repertoire (PickerMenu).
 */
export function RepertoirePicker({
  reps,
  progress,
  selectedId,
  review,
  onSelect,
  onReview,
}: {
  /** Every repertoire, stubs included. */
  reps: BuiltRepertoire[];
  progress: Record<string, Progress>;
  selectedId: string;
  /** The colour being reviewed across repertoires, if any. */
  review: Side | null;
  onSelect: (id: string) => void;
  onReview: (side: Side) => void;
}) {
  const pill = useRef<HTMLButtonElement>(null);
  const menu = useChunk(loadMenu);
  const PickerMenu = menu.module?.PickerMenu;
  /** Where the menu drops down from, under the pill; null while it's closed. */
  const [at, setAt] = useState<{ top: number; left: number } | null>(null);
  const place = () => {
    const r = pill.current?.getBoundingClientRect();
    if (r) setAt({ top: r.bottom + 6, left: Math.max(8, Math.min(r.left, window.innerWidth - MENU_WIDTH - 8)) });
  };
  // The latest click waiting for the menu's chunk; 0 once the picker has gone (Learn has no picker).
  const request = useRef(0);
  const open = () => {
    if (PickerMenu) return place();
    const id = ++request.current;
    menu.get().then(
      () => request.current === id && place(),
      () => {},
    );
  };
  useEffect(() => {
    loadMenu().catch(() => {}); // warm it up, so the first click opens at once; if this fails, the click tries again
    return () => {
      request.current = 0;
    };
  }, []);
  const isOpen = Boolean(PickerMenu && at);
  useEffect(() => {
    if (!isOpen) return;
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [isOpen]);

  const meta = CATALOG.find((m) => m.id === selectedId) ?? CATALOG[0];
  const side = review ?? meta.side;
  const label = review ? `All ${colourName(review)} · due` : shortName(meta);

  return (
    <>
      <button
        ref={pill}
        className="picker-pill"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-busy={menu.state === 'loading' || undefined}
        aria-label={`Repertoire: ${label}`}
        onClick={open}
      >
        <SideDot side={side} />
        <span className="picker-pill-name">{label}</span>
        <span className="picker-caret" aria-hidden="true">
          ▾
        </span>
      </button>
      {menu.state === 'failed' && <LoadFailed className="muted small" what="the list" onRetry={open} />}
      {PickerMenu && at && (
        <PickerMenu
          at={at}
          reps={reps}
          progress={progress}
          selectedId={meta.id}
          review={review}
          onSelect={onSelect}
          onReview={onReview}
          onClose={() => {
            setAt(null);
            pill.current?.focus();
          }}
        />
      )}
    </>
  );
}
