import { describe, expect, it } from 'vitest';
import { countLines } from './library';
import { nextToReview, sumCounts, type ReviewSource } from './review';
import type { LineProgress } from './srs';

const DAY = 24 * 60 * 60 * 1000;
const NOW = 1_000 * DAY;
/** A line seen before, due `dueIn` days from NOW (negative: overdue), in Leitner box `box`. */
const seen = (dueIn: number, box = 1): LineProgress => ({ box, due: NOW + dueIn * DAY, attempts: 1, cleanRuns: 1, lastPlayed: NOW - DAY, lastMistakes: 0 });

describe('review across repertoires', () => {
  const sources: ReviewSource[] = [
    { repId: 'spanish', lineIds: ['s1', 's2', 's3'], progress: { s1: seen(-1), s2: seen(3) } },
    { repId: 'sicilian', lineIds: ['c1', 'c2'], progress: { c1: seen(-5), c2: seen(-2) } },
    { repId: 'philidor', lineIds: ['p1', 'p2'], progress: { p1: seen(1) } },
  ];

  /** Review everything, grading each pick clean (due next week), and list what came up. */
  const session = (from: ReviewSource[]) => {
    const progress = Object.fromEntries(from.map((s) => [s.repId, { ...s.progress }]));
    const order: string[] = [];
    let last = null;
    for (let pick = nextToReview(from, null, NOW); pick; pick = nextToReview(from.map((s) => ({ ...s, progress: progress[s.repId] })), last, NOW)) {
      order.push(`${pick.repId}:${pick.lineId}`);
      progress[pick.repId][pick.lineId] = seen(7, 2);
      last = pick;
      if (order.length > 20) break;
    }
    return order;
  };

  it('takes due lines first, most overdue first, whichever repertoire they are in; then new lines, in catalogue order', () => {
    expect(session(sources)).toEqual(['sicilian:c1', 'sicilian:c2', 'spanish:s1', 'spanish:s3', 'philidor:p2']);
  });

  it('stops once nothing is due or new, leaving lines that are scheduled for later', () => {
    expect(nextToReview([{ repId: 'spanish', lineIds: ['s1', 's2'], progress: { s1: seen(1), s2: seen(4, 5) } }], null, NOW)).toBeNull();
    expect(nextToReview([], null, NOW)).toBeNull();
  });

  it('skips the line just played while another is waiting, but brings back a slip when it is the only one left', () => {
    const slipped = { s1: { ...seen(0, 0), due: NOW } };
    const one: ReviewSource[] = [{ repId: 'spanish', lineIds: ['s1', 's2'], progress: { ...slipped, s2: seen(5) } }];
    expect(nextToReview(one, { repId: 'spanish', lineId: 's1' }, NOW)).toEqual({ repId: 'spanish', lineId: 's1' });
    const two: ReviewSource[] = [...one, { repId: 'sicilian', lineIds: ['c1'], progress: {} }];
    expect(nextToReview(two, { repId: 'spanish', lineId: 's1' }, NOW)).toEqual({ repId: 'sicilian', lineId: 'c1' });
  });

  it('tells apart lines with the same id in different repertoires', () => {
    const same: ReviewSource[] = [
      { repId: 'spanish', lineIds: ['main'], progress: { main: seen(-1) } },
      { repId: 'scotch', lineIds: ['main'], progress: { main: seen(-2) } },
    ];
    expect(nextToReview(same, { repId: 'scotch', lineId: 'main' }, NOW)).toEqual({ repId: 'spanish', lineId: 'main' });
  });
});

describe('adding up counts', () => {
  it('waits until every repertoire is known', () => {
    const a = countLines(['a', 'b'], { a: seen(-1) }, NOW);
    const b = countLines(['c'], { c: seen(9, 5) }, NOW);
    expect(sumCounts([a, b])).toEqual({ lines: 3, due: 1, new: 1, learning: 0, mastered: 1 });
    expect(sumCounts([a, null])).toBeNull();
    expect(sumCounts([])).toEqual({ lines: 0, due: 0, new: 0, learning: 0, mastered: 0 });
  });
});
