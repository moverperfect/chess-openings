/**
 * PROTOTYPE (throwaway, branch prototype/repertoire-picker): which picker variant is showing, from `?variant=`.
 * See prototype-app.tsx for the question and the variants.
 *
 * In dev the prototype is always on (variant A unless the URL says otherwise). In a production build it stays off,
 * and the app behaves exactly as on main, unless the URL names a variant.
 */
import { useSyncExternalStore } from 'react';

export type PrototypeVariant = 'A' | 'B' | 'C' | 'D';

export const PROTOTYPE_VARIANTS: { key: PrototypeVariant; name: string }[] = [
  { key: 'A', name: 'Grouped menu' },
  { key: 'B', name: 'Library sidebar' },
  { key: 'C', name: 'Choose by playing' },
  { key: 'D', name: 'Recommended mix' },
];

function fromUrl(): PrototypeVariant | null {
  const v = new URLSearchParams(window.location.search).get('variant')?.toUpperCase();
  if (v === 'A' || v === 'B' || v === 'C' || v === 'D') return v;
  return import.meta.env.DEV ? 'A' : null;
}

let current: PrototypeVariant | null = typeof window === 'undefined' ? null : fromUrl();
const listeners = new Set<() => void>();

/** True when the prototype is on. Fixed for the page's life: switching variants never turns it off. */
export const prototypeActive = (): boolean => current !== null;

export function setPrototypeVariant(v: PrototypeVariant): void {
  current = v;
  const url = new URL(window.location.href);
  url.searchParams.set('variant', v);
  window.history.replaceState(window.history.state, '', url);
  for (const l of listeners) l();
}

export function cyclePrototypeVariant(step: 1 | -1): void {
  const i = PROTOTYPE_VARIANTS.findIndex((v) => v.key === current);
  const n = PROTOTYPE_VARIANTS.length;
  setPrototypeVariant(PROTOTYPE_VARIANTS[(i + step + n) % n].key);
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** The current variant, or null when the prototype is off; re-renders on a switch. */
export function usePrototypeVariant(): PrototypeVariant | null {
  return useSyncExternalStore(subscribe, () => current);
}
