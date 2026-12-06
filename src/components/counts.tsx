/** A repertoire's line counts, as the picker's menu and the review across repertoires show them (picker.css). */
import type { LineCounts } from '../lib/library';
import './picker.css';

/** "2 due 5 new" (or "✓" when nothing is waiting); "…" while the lines load. */
export function CountText({ counts }: { counts: LineCounts | null }) {
  if (!counts) return <span className="counts muted">…</span>;
  return (
    <span className="counts">
      {counts.due > 0 && <span className="count-due">{counts.due} due</span>}
      {counts.new > 0 && <span className="count-new">{counts.new} new</span>}
      {counts.due === 0 && counts.new === 0 && <span className="muted">✓</span>}
    </span>
  );
}

/** The same counts in words, for screen readers. */
export function countsInWords(counts: LineCounts | null): string {
  if (!counts) return 'loading';
  const parts = [counts.due && `${counts.due} due`, counts.new && `${counts.new} new`].filter(Boolean);
  return parts.length ? parts.join(', ') : 'all caught up';
}

/** A slim bar of a repertoire's lines: mastered, learning and due; the empty rest is new. */
export function ProgressBar({ counts }: { counts: LineCounts | null }) {
  const w = (n: number) => `${counts && counts.lines ? (n / counts.lines) * 100 : 0}%`;
  return (
    <span
      className="progress-bar"
      aria-hidden="true"
      title={counts ? `${counts.mastered} mastered · ${counts.learning} learning · ${counts.due} due · ${counts.new} new` : undefined}
    >
      {counts && (
        <>
          <span className="m" style={{ width: w(counts.mastered) }} />
          <span className="l" style={{ width: w(counts.learning) }} />
          <span className="d" style={{ width: w(counts.due) }} />
        </>
      )}
    </span>
  );
}
