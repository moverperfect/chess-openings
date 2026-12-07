/**
 * The app's way into src/data. The repertoire metadata (names and trunks) ships with the app; each repertoire's
 * lines and each slice of the explorer snapshot load on demand, as separate chunks.
 *
 * App code (src/App.tsx, src/components, src/lib) imports data only from here, plus types from types.ts.
 * Tests and scripts use index.ts, which has every repertoire up front.
 */
import roots from './explorer/roots.json';
import { blackBerlinMeta } from './black-berlin.meta';
import { blackD4Meta } from './black-d4.meta';
import { blackE5GambitsMeta } from './black-e5-gambits.meta';
import { blackEnglishMeta } from './black-english.meta';
import { blackE5QuietMeta } from './black-e5-quiet.meta';
import { blackItalianMeta } from './black-italian.meta';
import { blackMeta } from './black.meta';
import { blackNf3Meta } from './black-nf3.meta';
import { blackQgdMeta } from './black-qgd.meta';
import { blackScotchMeta } from './black-scotch.meta';
import { italianMeta } from './italian.meta';
import { scotchMeta } from './scotch.meta';
import type { ExplorerSlice, Repertoire, RepertoireMeta } from './types';
import { spanishMeta } from './white.meta';
import { whiteE5SidelinesMeta } from './white-e5-sidelines.meta';
import { whitePhilidorMeta } from './white-philidor.meta';
import { whiteSicilianMeta } from './white-sicilian.meta';
import { whiteFrenchMeta } from './white-french.meta';
import { whiteScandinavianMeta } from './white-scandinavian.meta';
import { whiteCaroKannMeta } from './white-caro-kann.meta';
import { whitePircMeta } from './white-pirc.meta';
import { whiteModernMeta } from './white-modern.meta';
import { whiteAlekhineMeta } from './white-alekhine.meta';
import { whiteOwenMeta } from './white-owen.meta';
import { whiteNimzowitschMeta } from './white-nimzowitsch.meta';

/** Every repertoire, in the order shown in the app. */
export const CATALOG: RepertoireMeta[] = [spanishMeta, scotchMeta, italianMeta, whiteE5SidelinesMeta, whitePhilidorMeta, whiteSicilianMeta, whiteFrenchMeta, whiteScandinavianMeta, whiteCaroKannMeta, whitePircMeta, whiteModernMeta, whiteAlekhineMeta, whiteOwenMeta, whiteNimzowitschMeta, blackMeta, blackItalianMeta, blackBerlinMeta, blackE5QuietMeta, blackE5GambitsMeta, blackScotchMeta, blackD4Meta, blackQgdMeta, blackEnglishMeta, blackNf3Meta];

const LINES: Record<string, () => Promise<Repertoire>> = {
  [spanishMeta.id]: () => import('./white').then((m) => m.spanishRepertoire),
  [scotchMeta.id]: () => import('./scotch').then((m) => m.scotchRepertoire),
  [italianMeta.id]: () => import('./italian').then((m) => m.italianRepertoire),
  [whiteE5SidelinesMeta.id]: () => import('./white-e5-sidelines').then((m) => m.whiteE5SidelinesRepertoire),
  [whitePhilidorMeta.id]: () => import('./white-philidor').then((m) => m.whitePhilidorRepertoire),
  [whiteSicilianMeta.id]: () => import('./white-sicilian').then((m) => m.whiteSicilianRepertoire),
  [whiteFrenchMeta.id]: () => import('./white-french').then((m) => m.whiteFrenchRepertoire),
  [whiteScandinavianMeta.id]: () => import('./white-scandinavian').then((m) => m.whiteScandinavianRepertoire),
  [whiteCaroKannMeta.id]: () => import('./white-caro-kann').then((m) => m.whiteCaroKannRepertoire),
  [whitePircMeta.id]: () => import('./white-pirc').then((m) => m.whitePircRepertoire),
  [whiteModernMeta.id]: () => import('./white-modern').then((m) => m.whiteModernRepertoire),
  [whiteAlekhineMeta.id]: () => import('./white-alekhine').then((m) => m.whiteAlekhineRepertoire),
  [whiteOwenMeta.id]: () => import('./white-owen').then((m) => m.whiteOwenRepertoire),
  [whiteNimzowitschMeta.id]: () => import('./white-nimzowitsch').then((m) => m.whiteNimzowitschRepertoire),
  [blackMeta.id]: () => import('./black').then((m) => m.blackRepertoire),
  [blackItalianMeta.id]: () => import('./black-italian').then((m) => m.blackItalianRepertoire),
  [blackBerlinMeta.id]: () => import('./black-berlin').then((m) => m.blackBerlinRepertoire),
  [blackE5QuietMeta.id]: () => import('./black-e5-quiet').then((m) => m.blackE5QuietRepertoire),
  [blackE5GambitsMeta.id]: () => import('./black-e5-gambits').then((m) => m.blackE5GambitsRepertoire),
  [blackScotchMeta.id]: () => import('./black-scotch').then((m) => m.blackScotchRepertoire),
  [blackD4Meta.id]: () => import('./black-d4').then((m) => m.blackD4Repertoire),
  [blackQgdMeta.id]: () => import('./black-qgd').then((m) => m.blackQgdRepertoire),
  [blackEnglishMeta.id]: () => import('./black-english').then((m) => m.blackEnglishRepertoire),
  [blackNf3Meta.id]: () => import('./black-nf3').then((m) => m.blackNf3Repertoire),
};

/** A repertoire with its lines. */
export function loadRepertoire(id: string): Promise<Repertoire> {
  const load = LINES[id];
  return load ? load() : Promise.reject(new Error(`No repertoire with id "${id}"`));
}

/** The explorer snapshot's slice roots: position key → slice file name ("core.json", "e4-e5.json", …). */
export const SLICE_ROOTS: Readonly<Record<string, string>> = roots;

const SLICES = import.meta.glob<ExplorerSlice>(['./explorer/*.json', '!./explorer/roots.json', '!./explorer/where.json'], {
  import: 'default',
});

/** The position index, as its own chunk: every position in the snapshot → a slice file that holds it. */
export const loadPositionIndex = (): Promise<Record<string, string>> => import('./explorer/where.json').then((m) => m.default);

/** One slice of the explorer snapshot, by file name. */
export function loadSlice(file: string): Promise<ExplorerSlice> {
  const load = SLICES[`./explorer/${file}`];
  return load ? load() : Promise.reject(new Error(`No explorer slice "${file}"`));
}
