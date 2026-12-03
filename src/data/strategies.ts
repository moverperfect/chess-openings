/**
 * The strategy behind each named opening, keyed by its Lichess name. A variation without its own
 * entry falls back to its parent ("Four Knights Game: Spanish Variation" → "Four Knights Game").
 *
 * The app reads these notes from the explorer slices in src/data/explorer/, so re-run
 * `npm run build-explorer` after editing one.
 */
import { STRATEGIES_E4E5 } from './strategies/e4e5';
import { STRATEGIES_E4OTHER } from './strategies/e4other';
import { STRATEGIES_D4FLANK } from './strategies/d4flank';
import type { Strategy } from './types';

export type { Strategy } from './types';

export const STRATEGIES: Record<string, Strategy> = { ...STRATEGIES_E4E5, ...STRATEGIES_E4OTHER, ...STRATEGIES_D4FLANK };
