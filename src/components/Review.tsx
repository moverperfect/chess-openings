import { useCallback, useEffect, useRef, useState } from 'react';
import type { Side } from '../data/types';
import { colourName } from '../lib/library';
import { nextToReview, repertoireCounts, sumCounts, type ReviewPick } from '../lib/review';
import { shortName, type BuiltRepertoire } from '../lib/repertoire';
import { ensureRepertoire, repertoireLoadFailed } from '../lib/repertoire-store';
import type { Progress } from '../lib/srs';
import { LoadFailed, Loading, retryRepertoires, SideDot } from './common';
import { CountText } from './counts';
import { Practice } from './Practice';

/**
 * Practise across every repertoire of one colour: due lines first, the most overdue first, then new lines (see
 * `nextToReview`). Each line runs in the ordinary Practice, and its result is saved to its own repertoire. A
 * repertoire that fails to load is left out and named, with a way to try again; it joins in once it loads.
 */
export function Review({
  side,
  reps,
  progress,
  onResult,
  onStudy,
}: {
  side: Side;
  /** Every repertoire, stubs included. */
  reps: BuiltRepertoire[];
  progress: Record<string, Progress>;
  onResult: (repId: string, lineId: string, mistakes: number) => void;
  onStudy: (repId: string, lineId: string) => void;
}) {
  const members = reps.filter((r) => r.side === side);
  const ids = members.map((r) => r.spec.id);
  const idsKey = ids.join(' ');
  useEffect(() => {
    for (const id of idsKey.split(' ')) ensureRepertoire(id).catch((err) => console.error(err));
  }, [idsKey]);
  const loaded = members.filter((r) => !r.stub);
  const missing = members.filter((r) => r.stub && repertoireLoadFailed([r.spec.id]));
  // Ready once every repertoire has loaded or failed, and at least one loaded.
  const ready = loaded.length > 0 && loaded.length + missing.length === members.length;
  const sources = loaded.map((r) => ({ repId: r.spec.id, lineIds: r.lines.map((l) => l.spec.id), progress: progress[r.spec.id] ?? {} }));

  /** The line being practised, and a count that re-keys Practice for each one; undefined until the lines load. */
  const [current, setCurrent] = useState<(ReviewPick & { n: number }) | null | undefined>(undefined);
  const picks = useRef(0);
  const pick = (last?: ReviewPick | null) => setCurrent(withCount(nextToReview(sources, last), ++picks.current));
  const [reviewed, setReviewed] = useState(0);
  // The first line once the lines load; and when a repertoire that failed to load joins a session that had run out
  // ("All caught up"), its lines. A session part-way through a line carries on.
  const loadedKey = loaded.map((r) => r.spec.id).join(' ');
  useEffect(() => {
    if (ready && !current) pick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, loadedKey]);

  const record = useCallback(
    (lineId: string, mistakes: number) => {
      if (!current) return;
      onResult(current.repId, lineId, mistakes);
      setReviewed((n) => n + 1);
    },
    [current, onResult],
  );

  // Only the first pick waits for `ready`. Later, Try again clears a repertoire's failure while it reloads, which
  // makes `ready` false for a moment; the line being played must stay mounted, or its run would start over.
  if (current === undefined) return <Loading ids={ids} />;
  const name = colourName(side);
  const left = sumCounts(loaded.map((r) => repertoireCounts(r, progress[r.spec.id])));
  const missingNote = missing.length > 0 && (
    <LoadFailed
      className="count-failed small"
      what={`${missing.map((r) => shortName(r)).join(', ')}, which the review leaves out`}
      onRetry={() => retryRepertoires(missing.map((r) => r.spec.id))}
    />
  );
  if (!current) {
    return (
      <div className="card review-done">
        <h3>All caught up as {name}</h3>
        <p className="muted">
          {reviewed > 0 && `${reviewed} line${reviewed === 1 ? '' : 's'} reviewed. `}
          Nothing else is due, and every line has been started. Each one comes back here when it's due.
        </p>
        {missingNote && <p>{missingNote}</p>}
      </div>
    );
  }
  const rep = loaded.find((r) => r.spec.id === current.repId)!;
  return (
    <Practice
      key={`${current.repId}:${current.lineId}:${current.n}`}
      rep={rep}
      progress={progress[rep.spec.id] ?? {}}
      initialLineId={current.lineId}
      allReps={reps.filter((r) => !r.stub)}
      onResult={record}
      onStudy={(lineId) => onStudy(rep.spec.id, lineId)}
      review={{
        onNext: () => pick(current),
        source: (
          <>
            <span className="practice-source-rep">
              <SideDot side={side} /> {shortName(rep)}
            </span>
            <span className="muted small">
              All {name}: <CountText counts={left} />
            </span>
            {missingNote}
          </>
        ),
      }}
    />
  );
}

const withCount = (pick: ReviewPick | null, n: number) => pick && { ...pick, n };
