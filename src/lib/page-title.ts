import type { Side } from '../data/types';
import { reviewLabel } from './library';

export const APP_NAME = 'Opening Coach';

/** The app's tabs, and their names as the top bar shows them. */
export const TAB_NAMES = { learn: 'Learn', practice: 'Practise', map: 'Map & Ideas' } as const;
export type Tab = keyof typeof TAB_NAMES;

/** A tab saved in an earlier session, or Learn when storage holds anything else (edited by hand, say). */
export const asTab = (saved: unknown): Tab => (typeof saved === 'string' && Object.hasOwn(TAB_NAMES, saved) ? (saved as Tab) : 'learn');

/**
 * The browser tab's title: the app's name on Learn, which covers every repertoire; elsewhere what's being studied
 * first, so a narrow tab still shows it, then the tab. On Practise a review across a colour takes the repertoire's place.
 */
export function pageTitle(tab: Tab, repertoireName: string, review: Side | null = null): string {
  if (tab === 'learn') return APP_NAME;
  const subject = tab === 'practice' && review ? reviewLabel(review) : repertoireName;
  return `${subject} — ${TAB_NAMES[tab]} — ${APP_NAME}`;
}
