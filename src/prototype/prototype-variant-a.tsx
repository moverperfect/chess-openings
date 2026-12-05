/**
 * PROTOTYPE variant A, "Grouped menu" (throwaway, branch prototype/repertoire-picker).
 *
 * One compact control in the top bar shows the current repertoire. It opens a dropdown (a bottom sheet on phones)
 * listing every repertoire, grouped by colour and then by the opponent's first move, with due and new counts per
 * row. Planned repertoires are listed but can't be picked.
 *
 * Variant D reuses it with `review` (B's "Review all due as White / as Black" at the top of the menu) and `bars`
 * (a slim progress bar per row).
 */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { shortName } from '../lib/repertoire';
import { isPlannedRepertoire, PROTO_BY_ID, PROTO_TREE } from './planned-repertoires';
import { colourName, CountText, dueMixed, PlannedPill, ProgressBar, sumCounts, useProtoCounts } from './prototype-shared';
import type { PrototypePickerProps } from './prototype-app';

export function PrototypeGroupedMenu({
  reps,
  selectedId,
  mixed,
  onSelect,
  onMixed,
  onTab,
  review,
  bars,
}: PrototypePickerProps & { review?: boolean; bars?: boolean }) {
  const [open, setOpen] = useState<{ top: number; left: number; sheet: boolean } | null>(null);
  const counts = useProtoCounts(reps);
  const meta = PROTO_BY_ID.get(selectedId)!;
  const c = counts(selectedId);
  // "All White · due" while reviewing across a colour; the group's own label for any other selection.
  const dueSide = mixed?.key.startsWith('due:') ? (mixed.key.slice(4) as 'white' | 'black') : undefined;
  const side = dueSide ?? meta.side;
  const label = dueSide ? `All ${colourName(dueSide)} · due` : mixed ? mixed.label : shortName(meta);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="proto-a">
      <button
        className="proto-a-trigger"
        aria-haspopup="dialog"
        aria-expanded={Boolean(open)}
        onClick={(e) => {
          if (open) return setOpen(null);
          const r = e.currentTarget.getBoundingClientRect();
          const sheet = window.matchMedia('(max-width: 560px)').matches;
          setOpen({ top: r.bottom + 6, left: Math.max(8, Math.min(r.left, window.innerWidth - 448)), sheet });
        }}
      >
        <span className={`side-dot side-dot-${side}`} />
        <span className="proto-a-name">{label}</span>
        {!mixed && c && c.due > 0 && <span className="badge">{c.due}</span>}
        <span className="proto-a-caret">▾</span>
      </button>
      {open &&
        createPortal(
          <>
            <div className={`proto-a-backdrop ${open.sheet ? 'sheet' : ''}`} onClick={() => setOpen(null)} />
            <div
              className={`proto-a-menu ${open.sheet ? 'sheet' : ''}`}
              role="dialog"
              aria-label="Choose a repertoire"
              style={open.sheet ? undefined : { top: open.top, left: open.left }}
            >
              <div className="proto-a-menu-head">
                <strong>Choose a repertoire</strong>
                <span className="muted small">due · new</span>
                <button className="proto-a-close" onClick={() => setOpen(null)} aria-label="Close">
                  ✕
                </button>
              </div>
              {review && (
                <div className="proto-a-review">
                  {PROTO_TREE.map((colour) => (
                    <button
                      key={colour.side}
                      className={mixed?.key === `due:${colour.side}` ? 'active' : ''}
                      onClick={() => {
                        onMixed(dueMixed(colour));
                        onTab('practice');
                        setOpen(null);
                      }}
                    >
                      <span>
                        <span className={`side-dot side-dot-${colour.side} proto-inline-dot`} /> Review all due as {colourName(colour.side)}
                      </span>
                      <span className="proto-due">{sumCounts(colour.groups.flatMap((g) => g.ids.map(counts))).due}</span>
                    </button>
                  ))}
                </div>
              )}
              {PROTO_TREE.map((colour) => (
                <section key={colour.side} className="proto-a-colour">
                  <h4>
                    <span className={`side-dot side-dot-${colour.side}`} /> {colour.label}
                  </h4>
                  {colour.groups.map((g) => (
                    <div key={g.opp} className="proto-a-group">
                      <div className="proto-a-opp">{g.opp}</div>
                      <div className="proto-a-rows">
                        {g.ids.map((id) => {
                          const planned = isPlannedRepertoire(id);
                          const active = !mixed && id === selectedId;
                          return (
                            <button
                              key={id}
                              className={`proto-a-row ${active ? 'active' : ''} ${planned ? 'proto-dim' : ''}`}
                              disabled={planned}
                              title={planned ? 'Planned: not written yet' : PROTO_BY_ID.get(id)!.tagline}
                              onClick={() => {
                                onSelect(id);
                                setOpen(null);
                              }}
                            >
                              <span className="proto-a-row-main">
                                <span className="proto-a-row-name">
                                  {shortName(PROTO_BY_ID.get(id)!)} {planned && <PlannedPill />}
                                </span>
                                <CountText c={counts(id)} compact />
                              </span>
                              {bars && <ProgressBar c={counts(id)} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          </>,
          document.body,
        )}
    </div>
  );
}
