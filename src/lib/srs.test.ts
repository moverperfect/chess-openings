import { describe, expect, it } from 'vitest';
import { gradeIn, type LineProgress, type Progress } from './srs';

const DAY = 24 * 60 * 60 * 1000;
const NOW = 1_000 * DAY;
const seen = (dueIn: number, box = 1): LineProgress => ({ box, due: NOW + dueIn * DAY, attempts: 1, cleanRuns: 1, lastPlayed: NOW - DAY, lastMistakes: 0 });

describe('recording a result', () => {
  const all: Record<string, Progress> = {
    spanish: { main: seen(-1) },
    scotch: { main: seen(-2), other: seen(3) },
  };

  it("grades the line in its own repertoire and leaves every other repertoire's progress as it was", () => {
    const next = gradeIn(all, 'scotch', 'main', 0, NOW);
    expect(next.scotch.main).toMatchObject({ box: 2, attempts: 2, cleanRuns: 2, lastPlayed: NOW, lastMistakes: 0 });
    expect(next.scotch.other).toBe(all.scotch.other);
    expect(next.spanish).toBe(all.spanish); // the Spanish's line of the same id is untouched
    expect(all.scotch.main.box).toBe(1); // and nothing is changed in place
  });

  it("starts a repertoire's progress with its first result", () => {
    const next = gradeIn(all, 'sicilian', 'ws-main', 2, NOW);
    expect(next.sicilian).toEqual({ 'ws-main': expect.objectContaining({ box: 0, attempts: 1, due: NOW, lastMistakes: 2 }) });
    expect(Object.keys(next).sort()).toEqual(['scotch', 'sicilian', 'spanish']);
  });
});
