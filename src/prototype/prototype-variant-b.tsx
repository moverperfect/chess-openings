/**
 * PROTOTYPE variant B, "Library sidebar" (throwaway, branch prototype/repertoire-picker).
 *
 * On Practise and Map, a persistent left sidebar (a drawer on narrower screens, opened from the top bar) holds the
 * whole library as a tree: colour → opponent's first move → repertoire, with a progress bar per repertoire. Groups
 * with one repertoire fold into a single row. Above the tree, "Review everything due as White / as Black" practises
 * across repertoires.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { shortName } from '../lib/repertoire';
import { isPlannedRepertoire, PROTO_BY_ID, PROTO_TREE, type ProtoColour } from './planned-repertoires';
import { colourName, CountText, dueMixed, PlannedPill, ProgressBar, sumCounts, useProtoCounts, type ProtoCounts } from './prototype-shared';
import type { PrototypePickerProps } from './prototype-app';

const OPEN_EVENT = 'prototype-library-open';

/** The top-bar button that opens the drawer; hidden where the sidebar shows. */
export function PrototypeLibraryTrigger({ selectedId, mixed }: PrototypePickerProps) {
  const meta = PROTO_BY_ID.get(selectedId)!;
  return (
    <button className="proto-b-trigger" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      <span className="proto-b-burger">☰</span>
      <span className={`side-dot side-dot-${meta.side}`} />
      <span className="proto-b-trigger-name">{mixed ? mixed.label : shortName(meta)}</span>
    </button>
  );
}

export function PrototypeLibraryBody(props: PrototypePickerProps & { children: ReactNode }) {
  const [drawer, setDrawer] = useState(false);
  useEffect(() => {
    const open = () => setDrawer(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);
  if (props.tab === 'learn') return <main>{props.children}</main>;
  return (
    <div className="proto-b">
      <aside className="proto-b-side">
        <Library {...props} />
      </aside>
      <main className="proto-b-main">{props.children}</main>
      {drawer && (
        <>
          <div className="proto-b-drawer-backdrop" onClick={() => setDrawer(false)} />
          <aside className="proto-b-drawer">
            <Library {...props} onPicked={() => setDrawer(false)} />
          </aside>
        </>
      )}
    </div>
  );
}

function Library({ reps, selectedId, mixed, onSelect, onMixed, onTab, onPicked }: PrototypePickerProps & { onPicked?: () => void }) {
  const counts = useProtoCounts(reps);
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const toggle = (key: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const pick = (id: string) => {
    onSelect(id);
    onPicked?.();
  };
  const reviewAll = (colour: ProtoColour) => {
    onMixed(dueMixed(colour));
    onTab('practice');
    onPicked?.();
  };

  const row = (id: string, prefix?: string) => {
    const m = PROTO_BY_ID.get(id)!;
    const c = counts(id);
    const planned = isPlannedRepertoire(id);
    return (
      <button key={id} className={`proto-b-rep ${!mixed && id === selectedId ? 'active' : ''} ${planned ? 'proto-dim' : ''}`} onClick={() => pick(id)} title={m.tagline}>
        <span className="proto-b-rep-head">
          <span className="proto-b-rep-name">
            {prefix && <span className="proto-b-prefix">{prefix}</span>}
            {shortName(m)}
          </span>
          <CountText c={c} compact />
        </span>
        <span className="proto-b-rep-foot">
          <ProgressBar c={c} />
          {planned && <PlannedPill />}
        </span>
      </button>
    );
  };

  return (
    <div className="proto-b-library">
      <div className="proto-b-title">Library · {PROTO_TREE.reduce((n, col) => n + col.groups.reduce((k, g) => k + g.ids.length, 0), 0)} repertoires</div>
      <div className="proto-b-review">
        {PROTO_TREE.map((colour) => {
          const total = sumCounts(colour.groups.flatMap((g) => g.ids.map(counts)));
          return (
            <button key={colour.side} className={mixed?.key === `due:${colour.side}` ? 'active' : ''} onClick={() => reviewAll(colour)}>
              <span>
                <span className={`side-dot side-dot-${colour.side} proto-inline-dot`} /> Review all due as {colourName(colour.side)}
              </span>
              <span className="proto-due">{total.due}</span>
            </button>
          );
        })}
      </div>
      {PROTO_TREE.map((colour) => {
        const all: (ProtoCounts | null)[] = colour.groups.flatMap((g) => g.ids.map(counts));
        const open = !collapsed.has(colour.side);
        return (
          <div key={colour.side} className="proto-b-node">
            <button className="proto-b-toggle" onClick={() => toggle(colour.side)}>
              <span className="proto-b-caret">{open ? '▾' : '▸'}</span>
              <span className={`side-dot side-dot-${colour.side}`} />
              <span className="proto-b-node-name">{colour.label}</span>
              <span className="muted small">{all.length}</span>
              <CountText c={sumCounts(all)} compact />
            </button>
            {open && (
              <div className="proto-b-children">
                {colour.groups.map((g) => {
                  if (g.ids.length === 1) return row(g.ids[0], g.opp.replace(/^vs /, ''));
                  const key = `${colour.side}:${g.opp}`;
                  const gOpen = !collapsed.has(key);
                  return (
                    <div key={key} className="proto-b-node">
                      <button className="proto-b-toggle proto-b-sub" onClick={() => toggle(key)}>
                        <span className="proto-b-caret">{gOpen ? '▾' : '▸'}</span>
                        <span className="proto-b-node-name">{g.opp}</span>
                        <span className="muted small">{g.ids.length}</span>
                        <CountText c={sumCounts(g.ids.map(counts))} compact />
                      </button>
                      {gOpen && <div className="proto-b-children">{g.ids.map((id) => row(id))}</div>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
