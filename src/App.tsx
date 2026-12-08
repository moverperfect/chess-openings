import { useCallback, useEffect, useRef, useState } from 'react';
import { CATALOG } from './data/catalog';
import type { Side } from './data/types';
import { countLines } from './lib/library';
import { APP_NAME, TAB_NAMES, asTab, pageTitle, type Tab } from './lib/page-title';
import type { BuiltRepertoire } from './lib/repertoire';
import { ensureRepertoire, useRepertoires } from './lib/repertoire-store';
import { retrying } from './lib/retry';
import { gradeIn, loadProgress, saveProgress, type Progress } from './lib/srs';
import { readStored, writeStored } from './lib/storage';
import { LoadFailed, Loading, useChunk } from './components/common';
import { Explorer, type ExplorerPosition } from './components/Explorer';
import { Practice } from './components/Practice';
import { MapView } from './components/MapView';
import { RepertoirePicker } from './components/RepertoirePicker';

// A review across repertoires starts from the picker's menu, so it loads then, not with the first screen.
const loadReview = retrying(() => import('./components/Review'));

/** State saved across visits. Where storage is blocked or full it lasts only for the visit. */
function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = readStored(key);
    try {
      return raw === null ? initial : (JSON.parse(raw) as T);
    } catch {
      return initial; // not JSON (edited by hand, say)
    }
  });
  useEffect(() => writeStored(key, JSON.stringify(value)), [key, value]);
  return [value, setValue] as const;
}

export function App() {
  const reps = useRepertoires();
  const [repId, setRepId] = usePersistentState('opening-coach:rep-id', CATALOG[0].id);
  const [savedTab, setTab] = usePersistentState<Tab>('opening-coach:tab', 'learn');
  const tab = asTab(savedTab);
  const meta = CATALOG.find((m) => m.id === repId) ?? CATALOG[0];
  /** The selected repertoire: a stub until its lines load. */
  const rep = reps.find((r) => r.spec.id === meta.id)!;
  /**
   * On Practise, the colour being reviewed across every repertoire of it ("Review White"), instead of `rep`. Each
   * click on Review starts a new session, even of the same colour (after "All caught up", say).
   */
  const [review, setReview] = useState<{ side: Side; session: number } | null>(null);
  const sessions = useRef(0);
  const reviewChunk = useChunk(loadReview);
  const Review = reviewChunk.module?.Review;

  // Practise and Map work on the selected repertoire's lines, and the Practise badge counts them. On Learn they only
  // feed the badge, so wait until the first screen has painted. A tab change retries a failed load.
  useEffect(() => {
    const load = () => void ensureRepertoire(meta.id).catch((err) => console.error(err));
    if (tab !== 'learn') return load();
    return afterFirstPaint(load);
  }, [meta.id, tab]);

  // Every repertoire's progress, for the picker's counts and the review across repertoires. Each saves under its own key.
  const [progress, setProgress] = useState<Record<string, Progress>>(() => Object.fromEntries(CATALOG.map((m) => [m.id, loadProgress(m.id)])));
  const recordResult = useCallback((repertoireId: string, lineId: string, mistakes: number) => {
    setProgress((prev) => {
      const next = gradeIn(prev, repertoireId, lineId, mistakes);
      saveProgress(repertoireId, next[repertoireId]);
      return next;
    });
  }, []);
  const repProgress = progress[meta.id] ?? {};
  const recordRepResult = useCallback((lineId: string, mistakes: number) => recordResult(meta.id, lineId, mistakes), [meta.id, recordResult]);

  const [position, setPosition] = usePersistentState<ExplorerPosition>('opening-coach:explorer', {
    sans: [],
    cursor: 0,
    orientation: 'white',
  });
  const [practiceTarget, setPracticeTarget] = useState<string | null>(null);

  /** Show a tab. A review across repertoires belongs to Practise, so leaving it ends the review. */
  const showTab = (t: Tab) => {
    if (t !== 'practice') setReview(null);
    setTab(t);
  };
  /** Open a repertoire line in the explorer, `ply` moves in, with the rest of the line ahead. */
  const openLearn = (lineId: string, ply = 0, inRep: BuiltRepertoire = rep) => {
    const line = inRep.lineById.get(lineId);
    if (line) setPosition({ sans: line.plies.map((e) => e.san), cursor: ply, orientation: inRep.side });
    showTab('learn');
    window.scrollTo(0, 0);
  };
  const openPractice = (lineId: string | null, repertoireId = meta.id) => {
    setRepId(repertoireId);
    setPracticeTarget(lineId);
    setReview(null);
    setTab('practice');
    window.scrollTo(0, 0);
  };
  const startReview = (side: Side) => {
    setReview({ side, session: ++sessions.current });
    if (!Review) reviewChunk.get().catch(() => {});
    setTab('practice');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    document.title = pageTitle(tab, meta.name, review?.side);
  }, [tab, review, meta.name]);

  const counts = countLines(rep.lines.map((l) => l.spec.id), repProgress);
  // What's waiting in the selected repertoire. A review across repertoires shows its own counts, by the board.
  const waiting = review || rep.stub ? null : counts;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">♞</span>
          <div>
            <div className="brand-name">{APP_NAME}</div>
            <div className="brand-sub">Know the move. Know the reason.</div>
          </div>
        </div>

        {/* The explorer covers every repertoire at once; Practise and Map work on one, or Practise on a colour. */}
        {tab !== 'learn' && (
          <RepertoirePicker
            reps={reps}
            progress={progress}
            selectedId={meta.id}
            review={review?.side ?? null}
            onSelect={(id) => {
              setRepId(id);
              setPracticeTarget(null);
              setReview(null);
            }}
            onReview={startReview}
          />
        )}

        <nav className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'learn'} className={tab === 'learn' ? 'active' : ''} onClick={() => showTab('learn')}>
            {TAB_NAMES.learn}
          </button>
          <button role="tab" aria-selected={tab === 'practice'} className={tab === 'practice' ? 'active' : ''} onClick={() => tab !== 'practice' && openPractice(null)}>
            {TAB_NAMES.practice}
            {waiting && waiting.due + waiting.new > 0 && <span className="badge">{waiting.due + waiting.new}</span>}
          </button>
          <button role="tab" aria-selected={tab === 'map'} className={tab === 'map' ? 'active' : ''} onClick={() => showTab('map')}>
            {TAB_NAMES.map}
          </button>
        </nav>
      </header>

      <main>
        {tab === 'learn' && (
          <Explorer
            reps={reps}
            position={position}
            onPosition={setPosition}
            onPractise={(repertoireId, lineId) => openPractice(lineId, repertoireId)}
          />
        )}
        {tab === 'practice' &&
          (review ? (
            Review ? (
              <Review
                key={review.session}
                side={review.side}
                reps={reps}
                progress={progress}
                onResult={recordResult}
                onStudy={(repertoireId, lineId) => openLearn(lineId, 0, reps.find((r) => r.spec.id === repertoireId))}
              />
            ) : reviewChunk.state === 'failed' ? (
              <LoadFailed className="card muted" what="the review" onRetry={() => startReview(review.side)} />
            ) : (
              <div className="card muted">Loading…</div>
            )
          ) : rep.stub ? (
            <Loading ids={[meta.id]} />
          ) : (
            <Practice
              key={rep.spec.id}
              rep={rep}
              progress={repProgress}
              initialLineId={practiceTarget}
              allReps={reps.filter((r) => !r.stub)}
              onResult={recordRepResult}
              onStudy={(id) => openLearn(id)}
            />
          ))}
        {tab === 'map' &&
          (rep.stub ? <Loading ids={[meta.id]} /> : <MapView rep={rep} progress={repProgress} counts={counts} onOpen={(lineId, ply) => openLearn(lineId, ply)} />)}
      </main>
    </div>
  );
}

/**
 * Run `fn` once the browser has painted the first screen (its first-contentful-paint entry), or after a second if it
 * never reports one. Returns a function that cancels it.
 */
function afterFirstPaint(fn: () => void): () => void {
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    observer?.disconnect();
    clearTimeout(fallback);
    fn();
  };
  const fallback = window.setTimeout(run, 1000);
  let observer: PerformanceObserver | undefined;
  if (performance.getEntriesByName('first-contentful-paint').length) {
    window.setTimeout(run, 0);
  } else if (typeof PerformanceObserver !== 'undefined') {
    observer = new PerformanceObserver((list) => {
      if (list.getEntriesByName('first-contentful-paint').length) run();
    });
    try {
      observer.observe({ type: 'paint', buffered: true });
    } catch {
      observer = undefined; // this browser doesn't report paints: the fallback runs it
    }
  }
  return () => {
    done = true;
    observer?.disconnect();
    clearTimeout(fallback);
  };
}
