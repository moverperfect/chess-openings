import { useCallback, useEffect, useMemo, useState } from 'react';
import { CATALOG } from './data/catalog';
import { shortName } from './lib/repertoire';
import { ensureRepertoire, repertoireLoadFailed, useRepertoires } from './lib/repertoire-store';
import { grade, loadProgress, saveProgress, statusOf, type Progress } from './lib/srs';
import { Explorer, type ExplorerPosition } from './components/Explorer';
import { Practice } from './components/Practice';
import { MapView } from './components/MapView';

type Tab = 'learn' | 'practice' | 'map';

function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initial : (JSON.parse(raw) as T);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}

export function App() {
  const reps = useRepertoires();
  const [repId, setRepId] = usePersistentState('opening-coach:rep-id', CATALOG[0].id);
  const [tab, setTab] = usePersistentState<Tab>('opening-coach:tab', 'learn');
  const meta = CATALOG.find((m) => m.id === repId) ?? CATALOG[0];
  /** The selected repertoire: a stub until its lines load. */
  const rep = reps.find((r) => r.spec.id === meta.id)!;

  // Practise and Map work on the selected repertoire's lines, and the Practise badge counts them. On Learn they only
  // feed the badge, so wait until the first screen has painted. A tab change retries a failed load.
  useEffect(() => {
    const load = () => void ensureRepertoire(meta.id).catch((err) => console.error(err));
    if (tab !== 'learn') return load();
    return afterFirstPaint(load);
  }, [meta.id, tab]);

  const [progress, setProgress] = useState<Progress>(() => loadProgress(meta.id));
  useEffect(() => {
    setProgress(loadProgress(meta.id));
  }, [meta.id]);

  const recordResult = useCallback(
    (lineId: string, mistakes: number) => {
      setProgress((prev) => {
        const next = { ...prev, [lineId]: grade(prev[lineId], mistakes) };
        saveProgress(meta.id, next);
        return next;
      });
    },
    [meta.id],
  );

  const [position, setPosition] = usePersistentState<ExplorerPosition>('opening-coach:explorer', {
    sans: [],
    cursor: 0,
    orientation: 'white',
  });
  const [practiceTarget, setPracticeTarget] = useState<string | null>(null);

  /** Open a repertoire line in the explorer, `ply` moves in, with the rest of the line ahead. */
  const openLearn = (lineId: string, ply = 0) => {
    const line = rep.lineById.get(lineId);
    if (line) setPosition({ sans: line.plies.map((e) => e.san), cursor: ply, orientation: rep.side });
    setTab('learn');
    window.scrollTo(0, 0);
  };
  const openPractice = (lineId: string | null, repertoireId = meta.id) => {
    setRepId(repertoireId);
    setPracticeTarget(lineId);
    setTab('practice');
    window.scrollTo(0, 0);
  };

  const counts = useMemo(() => {
    const c = { new: 0, due: 0, learning: 0, mastered: 0 };
    if (!rep.stub) for (const l of rep.lines) c[statusOf(progress[l.spec.id])]++;
    return c;
  }, [rep, progress]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">♞</span>
          <div>
            <div className="brand-name">Opening Coach</div>
            <div className="brand-sub">Know the move. Know the reason.</div>
          </div>
        </div>

        {/* The explorer covers every repertoire at once; Practise and Map work on one. */}
        {tab !== 'learn' && (
        <div className="side-switch" role="tablist" aria-label="Repertoire">
          {CATALOG.map((m) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={m === meta}
              className={m === meta ? 'active' : ''}
              onClick={() => {
                setRepId(m.id);
                setPracticeTarget(null);
              }}
            >
              <span className={`side-dot side-dot-${m.side}`} />
              {shortName(m)}
            </button>
          ))}
        </div>
        )}

        <nav className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === 'learn'} className={tab === 'learn' ? 'active' : ''} onClick={() => setTab('learn')}>
            Learn
          </button>
          <button role="tab" aria-selected={tab === 'practice'} className={tab === 'practice' ? 'active' : ''} onClick={() => openPractice(null)}>
            Practise
            {counts.due + counts.new > 0 && <span className="badge">{counts.due + counts.new}</span>}
          </button>
          <button role="tab" aria-selected={tab === 'map'} className={tab === 'map' ? 'active' : ''} onClick={() => setTab('map')}>
            Map &amp; Ideas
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
          (rep.stub ? (
            <Loading id={meta.id} />
          ) : (
            <Practice
              key={rep.spec.id}
              rep={rep}
              progress={progress}
              initialLineId={practiceTarget}
              allReps={reps.filter((r) => !r.stub)}
              onResult={recordResult}
              onStudy={(id) => openLearn(id)}
            />
          ))}
        {tab === 'map' && (rep.stub ? <Loading id={meta.id} /> : <MapView rep={rep} progress={progress} counts={counts} onOpen={openLearn} />)}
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

function Loading({ id }: { id: string }) {
  return (
    <div className="card muted">
      {repertoireLoadFailed([id]) ? "Couldn't load this repertoire. Reload the page to try again." : 'Loading…'}
    </div>
  );
}
