/**
 * PROTOTYPE variant C, "Choose by playing" (throwaway, branch prototype/repertoire-picker).
 *
 * On Practise and Map, a strip of move chips picks the repertoire by moves, not names:
 * "You play: [White] [Black] ▸ 1.e4 ▸ Black replies: [1…e5] [1…c5] …". Moves with only one option advance on their
 * own. A chip leading to one repertoire selects it; one leading to several walks a level down, and the group it
 * stops at (the three Four Knights systems, say) is itself a selection: Practise mixes its lines and Map lists it.
 */
import { shortName } from '../lib/repertoire';
import { isPlannedRepertoire, placeOf, PROTO_BY_ID, PROTO_CATALOG } from './planned-repertoires';
import { CountText, PlannedPill, sumCounts, useProtoCounts } from './prototype-shared';
import type { PrototypePickerProps } from './prototype-app';
import type { ReactNode } from 'react';

interface Node {
  label: string;
  /** Labels from the root, starting with the colour. */
  path: string[];
  children: Node[];
  ids: string[];
  leaf?: string;
}

function buildTrie(): Node {
  const root: Node = { label: '', path: [], children: [], ids: [] };
  for (const m of PROTO_CATALOG) {
    const full = [m.side === 'white' ? 'White' : 'Black', ...placeOf(m.id).pick];
    let node = root;
    node.ids.push(m.id);
    full.forEach((label, i) => {
      let child = node.children.find((c) => c.label === label);
      if (!child) node.children.push((child = { label, path: full.slice(0, i + 1), children: [], ids: [] }));
      child.ids.push(m.id);
      node = child;
    });
    node.leaf = m.id;
  }
  return root;
}

const ROOT = buildTrie();

/** The node at `path`, then on through any moves that are the only option. */
function settle(path: string[]): Node {
  let node = ROOT;
  for (const label of path) {
    const next = node.children.find((c) => c.label === label);
    if (!next) break;
    node = next;
  }
  while (!node.leaf && node.children.length === 1) node = node.children[0];
  return node;
}

/** Whose move the chips under `node` are: index 0 is the colour, 1 is White's first move. */
const moverBelow = (node: Node) => (node.path.length % 2 === 1 ? 'white' : 'black');

const NAMES: Record<string, string> = {
  'White|1.e4|1…e5|2.Nf3|2…Nc6|3.Nc3|3…Nf6': 'the Four Knights systems',
};

function groupLabel(node: Node): string {
  const colour = node.path[0];
  const moves = node.path.slice(1);
  if (!moves.length || (colour === 'White' && moves.length === 1)) return `Everything as ${colour}`;
  const named = NAMES[node.path.join('|')];
  const text = moves.map((l, i) => (i % 2 === 1 ? l.replace(/^\d+…/, '') : l)).join(' ');
  return `${colour}: ${named ?? `after ${text}`}`;
}

export function PrototypeMovePathBody(props: PrototypePickerProps & { children: ReactNode }) {
  if (props.tab === 'learn') return <main>{props.children}</main>;
  return (
    <main>
      <MoveChips {...props} />
      {props.children}
    </main>
  );
}

function MoveChips({ reps, selectedId, mixed, onSelect, onMixed }: PrototypePickerProps) {
  const counts = useProtoCounts(reps);
  const selectedMeta = PROTO_BY_ID.get(selectedId)!;
  const path = mixed ? (mixed.path ?? [selectedMeta.side === 'white' ? 'White' : 'Black']) : [selectedMeta.side === 'white' ? 'White' : 'Black', ...placeOf(selectedId).pick];
  const node = settle(path);
  const colour = node.path[0] ?? 'White';

  const choose = (target: Node) => {
    const n = settle(target.path);
    if (n.leaf) return onSelect(n.leaf);
    onMixed({ key: `c:${n.path.join('|')}`, ids: n.ids, label: groupLabel(n), scope: 'all', path: n.path });
  };

  // The crumbs from the colour down to `node`: chosen moves are buttons (pick again), forced ones are plain text.
  const crumbs: ReactNode[] = [];
  let at = ROOT.children.find((c) => c.label === colour)!;
  for (const label of node.path.slice(1)) {
    const parent = at;
    at = at.children.find((c) => c.label === label)!;
    const forced = parent.children.length === 1;
    const mine = moverBelow(parent) === (colour === 'White' ? 'white' : 'black');
    crumbs.push(<span key={`s${label}`} className="proto-c-sep">▸</span>);
    crumbs.push(
      forced ? (
        <span key={label} className={`proto-c-crumb ${mine ? 'yours' : ''}`}>
          {label}
        </span>
      ) : (
        <button key={label} className={`proto-c-crumb picked ${mine ? 'yours' : ''}`} onClick={() => choose(parent)} title="Choose again">
          {label}
        </button>
      ),
    );
  }

  const mover = moverBelow(node);
  const mine = mover === (colour === 'White' ? 'white' : 'black');
  const prompt = mine ? 'You play:' : mover === 'white' ? 'White plays:' : 'Black replies:';
  const leafMeta = node.leaf ? PROTO_BY_ID.get(node.leaf)! : undefined;

  return (
    <div className="proto-c-strip">
      <div className="proto-c-path">
        <span className="proto-c-label">You play</span>
        <span className="proto-c-colour">
          {ROOT.children.map((c) => (
            <button key={c.label} className={c.label === colour ? 'active' : ''} onClick={() => choose(c)}>
              <span className={`side-dot side-dot-${c.label.toLowerCase()}`} />
              {c.label}
            </button>
          ))}
        </span>
        {crumbs}
        {!node.leaf && (
          <>
            <span className="proto-c-sep">▸</span>
            <span className="proto-c-label">{prompt}</span>
            {node.children.map((child) => {
              const c = sumCounts(child.ids.map(counts));
              const planned = child.ids.every(isPlannedRepertoire);
              return (
                <button
                  key={child.label}
                  className={`proto-c-chip ${mine ? 'yours' : ''} ${planned ? 'planned' : ''}`}
                  onClick={() => choose(child)}
                  title={child.ids.map((id) => PROTO_BY_ID.get(id)!.name).join('\n')}
                >
                  <span className="proto-c-chip-move">{child.label}</span>
                  <span className="proto-c-chip-meta">
                    {child.ids.length > 1 && <span>{child.ids.length} reps</span>}
                    {planned ? <span>planned</span> : <CountText c={c} compact />}
                  </span>
                </button>
              );
            })}
          </>
        )}
      </div>
      <div className="proto-c-picked">
        {leafMeta ? (
          <>
            <span className="proto-c-label">Chosen</span>
            <strong>{shortName(leafMeta)}</strong>
            {isPlannedRepertoire(leafMeta.id) && <PlannedPill />}
            <span className="muted">{leafMeta.tagline}</span>
            <CountText c={counts(leafMeta.id)} />
          </>
        ) : (
          <>
            <span className="proto-c-label">Chosen</span>
            <strong>{groupLabel(node)}</strong>
            <span className="muted">
              {node.ids.length} repertoires · Practise mixes their lines, due first · pick a move to narrow it
            </span>
            <CountText c={sumCounts(node.ids.map(counts))} />
          </>
        )}
      </div>
    </div>
  );
}
