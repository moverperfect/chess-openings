import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ALL_REPERTOIRES } from '../data';
import { MOVED_LINES, gradeIn, loadProgress, saveProgress, type LineProgress, type Progress } from './srs';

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

describe('progress of lines that moved to another repertoire', () => {
  const store = new Map<string, string>();
  const key = (repId: string) => `opening-coach:v1:progress:${repId}`;
  const saved = (repId: string) => JSON.parse(store.get(key(repId)) ?? '{}');
  const put = (repId: string, progress: Progress) => store.set(key(repId), JSON.stringify(progress));
  const spanish = 'white-spanish-four-knights';
  const sidelines = 'white-e5-sidelines';
  /** Keys whose reads throw, as when storage is blocked. */
  const unreadable = new Set<string>();
  /** Keys whose writes throw, as when storage is blocked or full. */
  const unwritable = new Set<string>();
  const played = (daysAgo: number): LineProgress => ({ ...seen(1), lastPlayed: NOW - daysAgo * DAY });

  beforeEach(() => {
    store.clear();
    unreadable.clear();
    unwritable.clear();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => {
        if (unreadable.has(k)) throw new Error('blocked');
        return store.get(k) ?? null;
      },
      setItem: (k: string, v: string) => {
        if (unwritable.has(k)) throw new DOMException('full', 'QuotaExceededError');
        store.set(k, v);
      },
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('names lines that left one repertoire for another', () => {
    for (const [lineId, { from, to }] of Object.entries(MOVED_LINES)) {
      const lineIds = (id: string) => ALL_REPERTOIRES.find((r) => r.id === id)!.lines.map((l) => l.id);
      expect(lineIds(to), lineId).toContain(lineId);
      expect(lineIds(from), lineId).not.toContain(lineId);
    }
  });

  it('moves their progress to the new repertoire and drops it from the old one, once', () => {
    put(spanish, { 'w-3bc5': seen(3, 4), 'w-sym-metger': seen(1) });
    put(sidelines, { 'we5-f5': seen(2) });
    expect(loadProgress(sidelines)).toEqual({ 'we5-f5': seen(2), 'w-3bc5': seen(3, 4) });
    expect(saved(spanish)).toEqual({ 'w-sym-metger': seen(1) });
    const after = new Map(store);
    expect(loadProgress(sidelines)).toEqual({ 'we5-f5': seen(2), 'w-3bc5': seen(3, 4) });
    expect(loadProgress(spanish)).toEqual({ 'w-sym-metger': seen(1) });
    expect(store).toEqual(after); // a second run changes nothing
  });

  it('also moves it when the old repertoire loads first, so its copy never comes back', () => {
    put(spanish, { 'w-petroff-transpose': seen(5) });
    expect(loadProgress(spanish)).toEqual({});
    expect(loadProgress(sidelines)).toEqual({ 'w-petroff-transpose': seen(5) });
  });

  it('keeps the more recently played entry when both repertoires hold the line', () => {
    // A half-finished move: copied, but not yet dropped from the Spanish. The copies are the same age.
    put(spanish, { 'w-3bc5': played(2) });
    put(sidelines, { 'w-3bc5': { ...played(2), box: 3 } });
    expect(loadProgress(sidelines)).toEqual({ 'w-3bc5': { ...played(2), box: 3 } });
    expect(saved(spanish)).toEqual({});
    // A tab on the old build reviewed the line in the Spanish after the move: its newer result wins.
    put(spanish, { 'w-3bc5': played(0) });
    expect(loadProgress(sidelines)).toEqual({ 'w-3bc5': played(0) });
    expect(saved(spanish)).toEqual({});
    // An older Spanish copy loses.
    put(spanish, { 'w-3bc5': played(5) });
    expect(loadProgress(sidelines)).toEqual({ 'w-3bc5': played(0) });
    expect(saved(spanish)).toEqual({});
  });

  it('leaves everything in place when a key can\'t be read, and moves it on a later load', () => {
    put(spanish, { 'w-3bc5': seen(3) });
    put(sidelines, { 'we5-f5': seen(2) });
    unreadable.add(key(sidelines));
    expect(() => loadProgress(spanish)).not.toThrow();
    expect(saved(spanish)).toEqual({ 'w-3bc5': seen(3) });
    expect(saved(sidelines)).toEqual({ 'we5-f5': seen(2) });
    unreadable.clear();
    expect(loadProgress(sidelines)).toEqual({ 'we5-f5': seen(2), 'w-3bc5': seen(3) });
    expect(saved(spanish)).toEqual({});
  });

  it("leaves the line in the old repertoire when the new one can't be written, and moves it on a later load", () => {
    put(spanish, { 'w-3bc5': seen(3) });
    unwritable.add(key(sidelines));
    expect(() => loadProgress(sidelines)).not.toThrow();
    expect(saved(spanish)).toEqual({ 'w-3bc5': seen(3) });
    unwritable.clear();
    expect(loadProgress(sidelines)).toEqual({ 'w-3bc5': seen(3) });
    expect(saved(spanish)).toEqual({});
  });

  it("drops a result without an error when storage can't be written, so practice carries on", () => {
    put(spanish, { 'w-sym-metger': seen(1) });
    unwritable.add(key(spanish));
    expect(() => saveProgress(spanish, { 'w-sym-metger': seen(5, 2) })).not.toThrow();
    expect(saved(spanish)).toEqual({ 'w-sym-metger': seen(1) });
  });

  it('never overwrites a corrupt key in the new repertoire', () => {
    put(spanish, { 'w-3bc5': seen(3) });
    store.set(key(sidelines), '{"we5-f5": {"box": 2,');
    expect(loadProgress(sidelines)).toEqual({});
    expect(store.get(key(sidelines))).toBe('{"we5-f5": {"box": 2,');
    expect(saved(spanish)).toEqual({ 'w-3bc5': seen(3) });
  });
});
