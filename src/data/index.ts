import { spanishRepertoire } from './white';
import { scotchRepertoire } from './scotch';
import { italianRepertoire } from './italian';
import { blackRepertoire } from './black';
import { blackItalianRepertoire } from './black-italian';
import type { Repertoire } from './types';

/** Every repertoire with its lines, in the order shown in the app, for tests and scripts. The app loads them through catalog.ts. */
export const ALL_REPERTOIRES: Repertoire[] = [spanishRepertoire, scotchRepertoire, italianRepertoire, blackRepertoire, blackItalianRepertoire];
