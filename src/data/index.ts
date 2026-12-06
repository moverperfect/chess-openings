import { spanishRepertoire } from './white';
import { scotchRepertoire } from './scotch';
import { italianRepertoire } from './italian';
import { whiteE5SidelinesRepertoire } from './white-e5-sidelines';
import { whitePhilidorRepertoire } from './white-philidor';
import { whiteSicilianRepertoire } from './white-sicilian';
import { whiteFrenchRepertoire } from './white-french';
import { whiteScandinavianRepertoire } from './white-scandinavian';
import { whiteCaroKannRepertoire } from './white-caro-kann';
import { whitePircRepertoire } from './white-pirc';
import { whiteModernRepertoire } from './white-modern';
import { whiteAlekhineRepertoire } from './white-alekhine';
import { whiteOwenRepertoire } from './white-owen';
import { whiteNimzowitschRepertoire } from './white-nimzowitsch';
import { blackRepertoire } from './black';
import { blackItalianRepertoire } from './black-italian';
import { blackBerlinRepertoire } from './black-berlin';
import { blackD4Repertoire } from './black-d4';
import { blackE5QuietRepertoire } from './black-e5-quiet';
import { blackQgdRepertoire } from './black-qgd';
import { blackE5GambitsRepertoire } from './black-e5-gambits';
import { blackScotchRepertoire } from './black-scotch';
import { blackEnglishRepertoire } from './black-english';
import { blackNf3Repertoire } from './black-nf3';
import type { Repertoire } from './types';

/** Every repertoire with its lines, in the order shown in the app, for tests and scripts. The app loads them through catalog.ts. */
export const ALL_REPERTOIRES: Repertoire[] = [spanishRepertoire, scotchRepertoire, italianRepertoire, whiteE5SidelinesRepertoire, whitePhilidorRepertoire, whiteSicilianRepertoire, whiteFrenchRepertoire, whiteScandinavianRepertoire, whiteCaroKannRepertoire, whitePircRepertoire, whiteModernRepertoire, whiteAlekhineRepertoire, whiteOwenRepertoire, whiteNimzowitschRepertoire, blackRepertoire, blackItalianRepertoire, blackBerlinRepertoire, blackE5QuietRepertoire, blackE5GambitsRepertoire, blackScotchRepertoire, blackD4Repertoire, blackQgdRepertoire, blackEnglishRepertoire, blackNf3Repertoire];
