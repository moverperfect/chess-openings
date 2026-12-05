/**
 * PROTOTYPE (throwaway, branch prototype/repertoire-picker): pieces the three picker variants share. Counts,
 * a progress bar, the "planned" empty state, a practice session across several repertoires (B's "review
 * everything due", C's groups), and the Map overview for a group. Layouts live in each variant's own file.
 */
import { useEffect, useState } from 'react';
import { CATALOG } from '../data/catalog';
import type { MoveSpec, RepertoireMeta, Side } from '../data/types';
import { Practice } from '../components/Practice';
import { shortName, type BuiltRepertoire } from '../lib/repertoire';
import { ensureRepertoire } from '../lib/repertoire-store';
import { grade, loadProgress, saveProgress, statusOf, type Progress } from '../lib/srs';
import { isPlannedRepertoire, plannedRepertoire, PROTO_BY_ID, type ProtoColour } from './planned-repertoires';

/** A selection across repertoires: B's "review everything due as White", or a group C's chips stop at. */
export interface PrototypeMixed {
  key: string;
  ids: string[];
  label: string;
  /** "due" reviews only what's due; "all" is smart review: due first, then new lines. */
  scope: 'due' | 'all';
  /** C's chip path to this group, starting with the colour. */
  path?: string[];
}

export interface ProtoCounts {
  lines: number;
  due: number;
  new: number;
  learning: number;
  mastered: number;
  planned: boolean;
}

export const colourName = (side: Side) => (side === 'white' ? 'White' : 'Black');

/** "Review all due as White": every repertoire of that colour, due lines only (B's sidebar, D's menu). */
export const dueMixed = (colour: ProtoColour): PrototypeMixed => ({
  key: `due:${colour.side}`,
  ids: colour.groups.flatMap((g) => g.ids),
  label: `Everything due as ${colourName(colour.side)}`,
  scope: 'due',
  path: [colourName(colour.side)],
});

/** Real repertoires count their lines' real progress; planned ones return their made-up figures. Null while loading. */
export function protoCounts(reps: BuiltRepertoire[], id: string): ProtoCounts | null {
  const planned = plannedRepertoire(id);
  if (planned) {
    const f = planned.fake;
    return { ...f, learning: f.lines - f.due - f.new - f.mastered, planned: true };
  }
  const rep = reps.find((r) => r.spec.id === id);
  if (!rep || rep.stub) return null;
  const progress = loadProgress(id);
  const c: ProtoCounts = { lines: rep.lines.length, due: 0, new: 0, learning: 0, mastered: 0, planned: false };
  for (const l of rep.lines) c[statusOf(progress[l.spec.id])]++;
  return c;
}

export function sumCounts(list: (ProtoCounts | null)[]): ProtoCounts {
  const s: ProtoCounts = { lines: 0, due: 0, new: 0, learning: 0, mastered: 0, planned: list.every((c) => c?.planned) };
  for (const c of list) {
    if (!c) continue;
    s.lines += c.lines;
    s.due += c.due;
    s.new += c.new;
    s.learning += c.learning;
    s.mastered += c.mastered;
  }
  return s;
}

/**
 * Counts for every repertoire. Loads every real repertoire's lines shortly after mounting, since a row's
 * counts need its lines (the app otherwise loads only the selected one).
 */
export function useProtoCounts(reps: BuiltRepertoire[]): (id: string) => ProtoCounts | null {
  useEffect(() => {
    const t = window.setTimeout(() => {
      for (const m of CATALOG) ensureRepertoire(m.id).catch((err) => console.error(err));
    }, 300);
    return () => clearTimeout(t);
  }, []);
  return (id) => protoCounts(reps, id);
}

export function CountText({ c, compact }: { c: ProtoCounts | null; compact?: boolean }) {
  if (!c) return <span className="proto-counts muted">…</span>;
  return (
    <span className="proto-counts">
      {c.due > 0 && <span className="proto-due">{c.due} due</span>}
      {c.new > 0 && <span className="proto-new">{c.new} new</span>}
      {c.due === 0 && c.new === 0 && <span className="muted">{compact ? '✓' : 'all caught up'}</span>}
    </span>
  );
}

export function ProgressBar({ c }: { c: ProtoCounts | null }) {
  if (!c || !c.lines) return <div className="proto-bar" />;
  const w = (n: number) => `${(n / c.lines) * 100}%`;
  return (
    <div className={`proto-bar ${c.planned ? 'planned' : ''}`} title={`${c.mastered} mastered · ${c.learning} learning · ${c.due} due · ${c.new} new`}>
      <span className="m" style={{ width: w(c.mastered) }} />
      <span className="l" style={{ width: w(c.learning) }} />
      <span className="d" style={{ width: w(c.due) }} />
    </div>
  );
}

export function PlannedPill() {
  return <span className="proto-planned-pill">planned</span>;
}

/** "1.e4 e5 2.Nf3" */
export function formatTrunk(trunk: MoveSpec[]): string {
  return trunk.map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.${m.san}` : m.san)).join(' ');
}

/** What Practise and Map show for a planned repertoire: it has no lines yet. */
export function PrototypePlannedCard({ meta }: { meta: RepertoireMeta }) {
  const f = plannedRepertoire(meta.id)?.fake;
  return (
    <div className="card proto-planned-card">
      <div className="eyebrow">Planned · not written yet</div>
      <h2>{meta.name}</h2>
      <p className="lead">{meta.tagline}</p>
      <p>
        Nothing to practise or map yet. Learn already marks its trunk, <b>{formatTrunk(meta.trunk)}</b>.
      </p>
      {f && (
        <p className="muted small">
          Placeholder progress (prototype only): {f.due} due · {f.new} new · {f.mastered} mastered of {f.lines} lines.
        </p>
      )}
    </div>
  );
}

/** Map & Ideas for a group: it maps one repertoire, so list the group's and let you pick. */
export function PrototypeGroupMap({ mixed, reps, onSelect }: { mixed: PrototypeMixed; reps: BuiltRepertoire[]; onSelect: (id: string) => void }) {
  const counts = useProtoCounts(reps);
  return (
    <div className="map">
      <section className="map-hero">
        <div>
          <div className="eyebrow">{mixed.ids.length} repertoires</div>
          <h2>{mixed.label}</h2>
          <p className="lead">The map shows one repertoire at a time. Pick one.</p>
        </div>
      </section>
      <div className="cheats">
        {mixed.ids.map((id) => {
          const m = PROTO_BY_ID.get(id)!;
          return (
            <button key={id} className={`cheat ${isPlannedRepertoire(id) ? 'proto-dim' : ''}`} onClick={() => onSelect(id)}>
              <div className="cheat-head">
                <strong>
                  <span className={`side-dot side-dot-${m.side} proto-inline-dot`} /> {shortName(m)} {isPlannedRepertoire(id) && <PlannedPill />}
                </strong>
                <CountText c={counts(id)} />
              </div>
              <p>{m.tagline}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface Pick {
  repId: string;
  lineId: string;
  n: number;
}

/**
 * Practise across several repertoires: the most overdue line of any of them next, and with scope "all", new lines
 * once nothing is due. Each line runs in the ordinary Practice component, re-keyed per line; results save to that
 * line's own repertoire, exactly as single-repertoire practice does.
 */
export function PrototypeMixedPractice({
  mixed,
  reps,
  onStudy,
}: {
  mixed: PrototypeMixed;
  reps: BuiltRepertoire[];
  onStudy: (repId: string, lineId: string) => void;
}) {
  const realIds = mixed.ids.filter((id) => !isPlannedRepertoire(id));
  const plannedCount = mixed.ids.length - realIds.length;
  useEffect(() => {
    for (const id of realIds) ensureRepertoire(id).catch((err) => console.error(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mixed.key]);
  const loaded = reps.filter((r) => realIds.includes(r.spec.id) && !r.stub);
  const ready = loaded.length === realIds.length;
  const [progress, setProgress] = useState<Record<string, Progress>>(() => Object.fromEntries(realIds.map((id) => [id, loadProgress(id)])));
  const [scope, setScope] = useState(mixed.scope);
  const [current, setCurrent] = useState<Pick | null>(null);
  const [done, setDone] = useState(0);

  const all = loaded.flatMap((r) => r.lines.map((l) => ({ repId: r.spec.id, lineId: l.spec.id, p: progress[r.spec.id]?.[l.spec.id] })));
  const now = Date.now();
  const dueCount = all.filter((x) => x.p && x.p.due <= now).length;
  const newCount = all.filter((x) => !x.p).length;

  const pick = (exclude?: Pick): Pick | null => {
    const others = all.filter((x) => !(exclude && x.repId === exclude.repId && x.lineId === exclude.lineId));
    const due = others.filter((x) => x.p && x.p.due <= Date.now()).sort((a, b) => a.p!.due - b.p!.due);
    const next = due[0] ?? (scope === 'due' ? undefined : (others.find((x) => !x.p) ?? [...others].sort((a, b) => a.p!.due - b.p!.due)[0]));
    return next ? { repId: next.repId, lineId: next.lineId, n: (exclude?.n ?? 0) + 1 } : null;
  };

  useEffect(() => {
    if (ready && !current) setCurrent(pick());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, scope]);

  const onResult = (lineId: string, mistakes: number) => {
    const repId = current!.repId;
    setDone((d) => d + 1);
    setProgress((prev) => {
      const next = { ...prev[repId], [lineId]: grade(prev[repId]?.[lineId], mistakes) };
      saveProgress(repId, next);
      return { ...prev, [repId]: next };
    });
  };

  const rep = current ? loaded.find((r) => r.spec.id === current.repId) : undefined;
  return (
    <div className="proto-mixed">
      <div className="card proto-mixed-head">
        <div>
          <div className="eyebrow">
            {scope === 'due' ? 'Reviewing everything due' : mixed.scope === 'due' ? 'Nothing was due: new lines' : 'Practising a group, due lines first'}
          </div>
          <strong>{mixed.label}</strong>
        </div>
        <span className="muted small">
          {dueCount} due · {newCount} new across {realIds.length} written repertoire{realIds.length === 1 ? '' : 's'}
          {plannedCount > 0 && ` · ${plannedCount} planned skipped`}
        </span>
        {rep && (
          <span className="proto-mixed-now">
            Now: <span className={`side-dot side-dot-${rep.side} proto-inline-dot`} /> {shortName(rep)}
          </span>
        )}
      </div>
      {realIds.length === 0 ? (
        <div className="card muted">None of these repertoires is written yet, so there's nothing to practise.</div>
      ) : !ready ? (
        <div className="card muted">Loading…</div>
      ) : !rep ? (
        <div className="card">
          <p>{done ? `That's everything due: ${done} line${done === 1 ? '' : 's'} reviewed.` : 'Nothing is due right now.'}</p>
          {newCount > 0 && (
            <button className="primary" onClick={() => setScope('all')}>
              Start the {newCount} new lines instead
            </button>
          )}
        </div>
      ) : (
        <Practice
          key={`${current!.repId}:${current!.lineId}:${current!.n}`}
          rep={rep}
          progress={progress[rep.spec.id] ?? {}}
          initialLineId={current!.lineId}
          allReps={reps.filter((r) => !r.stub)}
          onResult={onResult}
          onStudy={(lineId) => onStudy(rep.spec.id, lineId)}
          onNext={() => setCurrent(pick(current!))}
        />
      )}
    </div>
  );
}
