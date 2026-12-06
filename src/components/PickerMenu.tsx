import { useEffect, useRef, type CSSProperties } from 'react';
import { CATALOG } from '../data/catalog';
import type { RepertoireMeta, Side } from '../data/types';
import { groupCatalog } from '../lib/catalog-groups';
import { colourName, type LineCounts } from '../lib/library';
import { repertoireCounts, sumCounts } from '../lib/review';
import { shortName, type BuiltRepertoire } from '../lib/repertoire';
import { ensureRepertoire, repertoireLoadFailed } from '../lib/repertoire-store';
import type { Progress } from '../lib/srs';
import { LoadFailed, retryRepertoires, SideDot } from './common';
import { CountText, countsInWords, ProgressBar } from './counts';

const GROUPS = groupCatalog(CATALOG);

/**
 * The picker's menu, a modal dialog (a bottom sheet below 640px): "Review White" and "Review Black" across
 * repertoires, then every repertoire grouped by colour and the opponent's first move, each with its due and new
 * counts and a progress bar. Escape, the ✕ or a click outside closes it; focus then returns to the pill.
 */
export function PickerMenu({
  at,
  reps,
  progress,
  selectedId,
  review,
  onSelect,
  onReview,
  onClose,
}: {
  /** Where it drops down from on a wide screen. */
  at: { top: number; left: number };
  reps: BuiltRepertoire[];
  progress: Record<string, Progress>;
  selectedId: string;
  review: Side | null;
  onSelect: (id: string) => void;
  onReview: (side: Side) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current!;
    if (!d.open) d.showModal();
    // Focus the current choice: Enter keeps it, Tab moves on from it.
    d.querySelector<HTMLElement>('[aria-current="true"], .picker-review [aria-pressed="true"]')?.focus();
    // Each row's counts need its repertoire's lines.
    for (const m of CATALOG) ensureRepertoire(m.id).catch((err) => console.error(err));
  }, []);

  // The ✕, a row, a click outside and Escape (the cancel event) all close it here, at once and only once. The
  // dialog's own close event comes a moment later, after focus is back on the pill: left to that, a quick
  // Escape-then-Enter would reopen the menu and have the old event close it again.
  const closed = useRef(false);
  const close = () => {
    if (closed.current) return;
    closed.current = true;
    dialog.current?.close();
    onClose();
  };
  const counts = new Map(reps.map((r) => [r.spec.id, repertoireCounts(r, progress[r.spec.id])]));
  const failed = CATALOG.filter((m) => !counts.get(m.id) && repertoireLoadFailed([m.id]));

  return (
    <dialog
      ref={dialog}
      className="picker-menu"
      aria-labelledby="picker-title"
      style={{ '--menu-top': `${at.top}px`, '--menu-left': `${at.left}px` } as CSSProperties}
      onCancel={close}
      onClose={close}
      // A click on the backdrop lands on the dialog itself; the menu fills it, so it never does otherwise.
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="picker-body">
        <header className="picker-head">
          <h2 id="picker-title">Choose a repertoire</h2>
          <span className="muted small" aria-hidden="true">
            due · new
          </span>
          <button className="picker-close" onClick={close} aria-label="Close">
            ✕
          </button>
        </header>
        {failed.length > 0 && (
          <p className="picker-failed">
            <LoadFailed what={failed.map((m) => shortName(m)).join(', ')} onRetry={() => retryRepertoires(failed.map((m) => m.id))} />
          </p>
        )}
        <div className="picker-review">
          {GROUPS.map((c) => {
            // What the review would run: every due and new line of the colour's repertoires that loaded. "…" while
            // one is still loading; one that failed is left out (and named above).
            const ofColour = c.groups.flatMap((g) => g.reps).filter((m) => !failed.includes(m));
            const sum = sumCounts(ofColour.map((m) => counts.get(m.id) ?? null));
            const name = `Review ${colourName(c.side)}`;
            return (
              <button
                key={c.side}
                aria-pressed={review === c.side}
                aria-label={sum ? `${name}, ${sum.due} due, ${sum.new} new` : `${name}, loading`}
                onClick={() => {
                  onReview(c.side);
                  close();
                }}
              >
                <SideDot side={c.side} />
                {name} · <span className="count-due">{sum ? sum.due + sum.new : '…'}</span>
              </button>
            );
          })}
        </div>
        {GROUPS.map((c) => (
          <section key={c.side} className="picker-colour" aria-labelledby={`picker-${c.side}`}>
            <h3 id={`picker-${c.side}`}>
              <SideDot side={c.side} /> {c.label}
            </h3>
            {c.groups.map((g) => (
              <div key={g.label} className="picker-group" role="group" aria-label={g.label}>
                <div className="picker-opp" aria-hidden="true">
                  {g.label}
                </div>
                <div className="picker-rows">
                  {g.reps.map((m) => (
                    <Row
                      key={m.id}
                      meta={m}
                      counts={failed.includes(m) ? 'failed' : (counts.get(m.id) ?? null)}
                      current={!review && m.id === selectedId}
                      onPick={() => {
                        onSelect(m.id);
                        close();
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </dialog>
  );
}

/**
 * One repertoire: its counts and progress bar (null while its lines load), or "couldn't load". Picking one that
 * failed tries it again. The bar's mastered and learning counts are the row's accessible description.
 */
function Row({ meta, counts, current, onPick }: { meta: RepertoireMeta; counts: LineCounts | 'failed' | null; current: boolean; onPick: () => void }) {
  const name = shortName(meta);
  const known = counts === 'failed' ? null : counts;
  return (
    <button
      className="picker-row"
      aria-current={current || undefined}
      aria-label={`${name}: ${counts === 'failed' ? "couldn't load" : countsInWords(known)}`}
      aria-describedby={known ? `picker-desc-${meta.id}` : undefined}
      title={meta.tagline}
      onClick={onPick}
    >
      <span className="picker-row-main">
        <span className="picker-row-name">{name}</span>
        {counts === 'failed' ? <span className="counts count-failed">couldn't load</span> : <CountText counts={known} />}
      </span>
      <ProgressBar counts={known} />
      {known && (
        <span id={`picker-desc-${meta.id}`} className="sr-only">
          {known.mastered} mastered, {known.learning} learning
        </span>
      )}
    </button>
  );
}
