/**
 * PROTOTYPE (throwaway, branch prototype/repertoire-picker): how Learn's ★/✓ badges read in each variant.
 *
 * - A: up to two repertoires by name as today; more collapse to "★ White ×11", the full list on hover or tap.
 * - B: the deepest repertoire whose trunk the moves have passed ("★ Sicilian 2.c3"), or the library shelf the
 *   repertoires share ("★ your 1.e4 repertoires") while the move is still on a shared trunk.
 * - C: just "★ yours" / "✓ prepared"; the names go in the move's panel (PrototypeWhere).
 * - D: B's wording.
 */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { repLabel, type RepHit } from '../lib/explorer';
import { shortName, type BuiltRepertoire } from '../lib/repertoire';
import { placeOf } from './planned-repertoires';
import { colourName } from './prototype-shared';
import type { PrototypeVariant } from './prototype-variant';

/** The row badges for one candidate move. `plies` counts the moves up to and including it. */
export function PrototypeRepBadges({ variant, hits, plies }: { variant: PrototypeVariant; hits: RepHit[]; plies: number }) {
  const own = hits.filter((h) => h.own).map((h) => h.rep);
  const prep = hits.filter((h) => !h.own).map((h) => h.rep);
  return (
    <>
      {own.length > 0 && <PrototypeTag variant={variant} own reps={own} plies={plies} />}
      {prep.length > 0 && <PrototypeTag variant={variant} own={false} reps={prep} plies={plies} />}
    </>
  );
}

export function PrototypeTag({ variant, own, reps, plies }: { variant: PrototypeVariant; own: boolean; reps: BuiltRepertoire[]; plies: number }) {
  const cls = `tag ${own ? 'tag-own' : 'tag-prep'}`;
  const mark = own ? '★' : '✓';
  const names = reps.map((r) => r.spec.name).join('\n');
  if (variant === 'A') {
    if (reps.length <= 2) return <span className={cls} title={names}>{mark} {repLabel(reps)}</span>;
    return <CollapsedTag cls={cls} mark={mark} own={own} reps={reps} />;
  }
  if (variant === 'B' || variant === 'D') {
    return <span className={cls} title={names}>{mark} {libraryLabel(reps, plies)}</span>;
  }
  return (
    <span className={cls} title={own ? 'Your move: the move panel says in which repertoires' : 'You have an answer prepared'}>
      {own ? '★ yours' : '✓ prepared'}
    </span>
  );
}

/** A: "★ White ×11", a button that lists them. */
function CollapsedTag({ cls, mark, own, reps }: { cls: string; mark: string; own: boolean; reps: BuiltRepertoire[] }) {
  const [at, setAt] = useState<DOMRect | null>(null);
  useEffect(() => {
    if (!at) return;
    const close = () => setAt(null);
    // A scroll closes it, but not one still settling from the tap that opened it.
    const opened = Date.now();
    const onScroll = () => Date.now() - opened > 300 && close();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', close);
    document.addEventListener('click', close);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', close);
      document.removeEventListener('click', close);
    };
  }, [at]);
  const colour = colourName(reps[0].side);
  const groups: { opp: string; reps: BuiltRepertoire[] }[] = [];
  for (const r of reps) {
    const opp = placeOf(r.spec.id).opp;
    let g = groups.find((x) => x.opp === opp);
    if (!g) groups.push((g = { opp, reps: [] }));
    g.reps.push(r);
  }
  return (
    <>
      <button
        type="button"
        className={`${cls} proto-a-tagbtn`}
        title={reps.map((r) => r.spec.name).join('\n')}
        onClick={(e) => {
          e.stopPropagation();
          setAt(at ? null : e.currentTarget.getBoundingClientRect());
        }}
      >
        {mark} {colour} ×{reps.length}
      </button>
      {at &&
        createPortal(
          <div
            className="proto-a-names"
            style={{ top: at.bottom + 4, left: Math.max(8, Math.min(at.left, window.innerWidth - 288)) }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="proto-a-names-head">
              {own ? 'Your move in' : 'Prepared for in'} {reps.length} {colour} repertoires
            </div>
            {groups.map((g) => (
              <div key={g.opp} className="proto-a-names-group">
                <span className="proto-a-names-opp">{g.opp}</span>
                <span>{g.reps.map((r) => shortName(r)).join(' · ')}</span>
              </div>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}

/**
 * B: name the repertoire once the moves have passed its trunk (the deepest, if several); while any of them is still
 * on its trunk, name the library shelf they share instead.
 */
function libraryLabel(reps: BuiltRepertoire[], plies: number): string {
  if (reps.length === 1) return shortName(reps[0]);
  const onTrunk = reps.filter((r) => r.spec.trunk.length > plies);
  if (onTrunk.length === 0) {
    const deepest = [...reps].sort((a, b) => b.spec.trunk.length - a.spec.trunk.length)[0];
    return `${shortName(deepest)} +${reps.length - 1}`;
  }
  const side = reps[0].side;
  const opps = new Set(reps.map((r) => placeOf(r.spec.id).opp));
  if (opps.size === 1) {
    const opp = [...opps][0];
    if (side === 'white') return `your 1.e4 ${opp.replace(/^vs 1…/, '')} repertoires`;
    return `your repertoires ${opp}`;
  }
  return side === 'white' ? 'your 1.e4 repertoires' : 'your Black repertoires';
}

/** C: the repertoire names, in the move's panel rather than on the badge. */
export function PrototypeWhere({ own, reps }: { own: boolean; reps: BuiltRepertoire[] }) {
  const verb = own ? 'Your move in' : 'Prepared in';
  if (reps.length <= 3) {
    const names = reps.map((r) => r.spec.name);
    return (
      <p className="proto-c-where">
        {verb} {names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]}.
      </p>
    );
  }
  return (
    <details className="proto-c-where">
      <summary>
        {verb} {reps.length} of your {colourName(reps[0].side)} repertoires
      </summary>
      <p>{reps.map((r) => shortName(r)).join(' · ')}</p>
    </details>
  );
}
