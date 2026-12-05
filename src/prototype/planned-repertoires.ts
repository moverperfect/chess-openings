/**
 * PROTOTYPE (throwaway, branch prototype/repertoire-picker): placeholder catalog entries for the repertoires the
 * approved plan adds, about 22 in all with the 7 real ones, so the pickers and Learn's badges show the real density.
 * Each has a trunk and nothing else: no lines, made-up progress figures, and the UI marks it "planned".
 *
 * The real metas come from the catalog. The placeholder trunks reuse the real trunks' move objects where they share
 * moves (1.e4, 1…e5, 2.Nf3, …), so Learn merges their explanations the way it merges the real repertoires'.
 */
import { CATALOG } from '../data/catalog';
import { blackTrunk as B, whiteTrunk as W } from '../data/trunks';
import type { MoveSpec, RepertoireMeta, Side } from '../data/types';

export interface PlannedRepertoire extends RepertoireMeta {
  /** Made-up progress, for display only. */
  fake: { lines: number; due: number; new: number; mastered: number };
}

const mv = (san: string, why: string): MoveSpec => ({ san, why: `(placeholder) ${why}` });

/** 1.d4 d5, shared by both Black repertoires against 1.d4. */
const vsD4: MoveSpec[] = [mv('d4', "White takes the centre with the queen's pawn."), mv('d5', 'Stop e4 and claim your share of the centre.')];

export const PLANNED: PlannedRepertoire[] = [
  {
    id: 'white-e5-sidelines',
    name: 'White: Sidelines after 2.Nf3',
    side: 'white',
    tagline: 'Meeting the Latvian (2…f5), the Elephant (2…d5) and the other rare 2nd moves',
    trunk: W.slice(0, 3),
    fake: { lines: 14, due: 2, new: 6, mastered: 4 },
  },
  {
    id: 'white-sicilian',
    name: 'White: Sicilian 2.c3',
    side: 'white',
    tagline: "The Alapin: 2.c3 prepares d4 and skips the Open Sicilian's theory",
    trunk: [W[0], mv('c5', 'The Sicilian: Black fights for d4 from the side.')],
    fake: { lines: 26, due: 5, new: 9, mastered: 7 },
  },
  {
    id: 'white-french',
    name: 'White: French 3.e5',
    side: 'white',
    tagline: "The Advance French: 3.e5 takes space and cramps Black's kingside",
    trunk: [W[0], mv('e6', 'The French: Black prepares …d5 with a pawn behind it.'), mv('d4', 'Take the whole centre while Black allows it.'), mv('d5', 'Black strikes at e4.')],
    fake: { lines: 20, due: 0, new: 12, mastered: 3 },
  },
  {
    id: 'white-caro-kann',
    name: 'White: Caro-Kann 3.e5',
    side: 'white',
    tagline: 'The Advance Caro-Kann: space first, then a kingside push',
    trunk: [W[0], mv('c6', 'The Caro-Kann: like the French, but the c8 bishop stays free.'), mv('d4', 'Take the centre while Black spends a move on c6.'), mv('d5', 'Black challenges e4.')],
    fake: { lines: 18, due: 3, new: 15, mastered: 0 },
  },
  {
    id: 'white-scandinavian',
    name: 'White: Scandinavian 2.exd5',
    side: 'white',
    tagline: 'Take the pawn, then gain time on the queen with 3.Nc3',
    trunk: [W[0], mv('d5', 'The Scandinavian: Black hits e4 at once.')],
    fake: { lines: 12, due: 1, new: 4, mastered: 5 },
  },
  {
    id: 'white-pirc-modern',
    name: 'White: Pirc & Modern 2.d4',
    side: 'white',
    tagline: 'Against 1…d6 and 1…g6: build the big centre, then Be3, Qd2 and f3',
    trunk: [W[0], mv('d6', 'The Pirc: Black lets you have the centre and plans to hit it later.')],
    fake: { lines: 16, due: 0, new: 16, mastered: 0 },
  },
  {
    id: 'white-alekhine-owen',
    name: 'White: Alekhine 2.e5 & rare 1st moves',
    side: 'white',
    tagline: 'The Alekhine (1…Nf6), plus the Owen (1…b6) and the Nimzowitsch (1…Nc6)',
    trunk: [W[0], mv('Nf6', 'The Alekhine: Black invites e5 to make your pawns a target.')],
    fake: { lines: 10, due: 2, new: 3, mastered: 2 },
  },
  {
    id: 'black-scotch',
    name: 'Black: Scotch 3…exd4',
    side: 'black',
    tagline: 'Meeting the Scotch Game (3.d4): take, then hit e4 with …Nf6',
    trunk: [...B, mv('d4', 'The Scotch: White opens the centre at once.'), mv('exd4', 'Take: d4 was attacked twice and defended once.')],
    fake: { lines: 22, due: 4, new: 8, mastered: 6 },
  },
  {
    id: 'black-kings-gambit',
    name: "Black: King's Gambit 2…exf4",
    side: 'black',
    tagline: 'Take the pawn, then hold it with …g5 or give it back for quick development',
    trunk: [B[0], B[1], mv('f4', 'The King\'s Gambit: White offers a pawn to open the f-file.'), mv('exf4', "Accept: the pawn costs White time and loosens White's king.")],
    fake: { lines: 15, due: 1, new: 10, mastered: 2 },
  },
  {
    id: 'black-centre-game',
    name: 'Black: Centre Game 2…exd4',
    side: 'black',
    tagline: 'Take, then gain time on the queen with …Nc6',
    trunk: [B[0], B[1], mv('d4', 'The Centre Game: White opens the centre on move 2.'), mv('exd4', 'Take: after 3.Qxd4 Nc6 the queen has to move again.')],
    fake: { lines: 8, due: 0, new: 3, mastered: 4 },
  },
  {
    id: 'black-e4-sidelines',
    name: "Black: Vienna, Bishop's & Ponziani",
    side: 'black',
    tagline: 'Meeting 2.Nc3, 2.Bc4 and the Ponziani (2.Nf3 Nc6 3.c3)',
    trunk: [B[0], B[1]],
    fake: { lines: 19, due: 2, new: 13, mastered: 1 },
  },
  {
    id: 'black-qgd',
    name: 'Black: QGD 2…e6',
    side: 'black',
    tagline: "The Queen's Gambit Declined: hold d5 with a pawn and develop solidly",
    trunk: [...vsD4, mv('c4', "The Queen's Gambit: White offers a wing pawn for the centre."), mv('e6', 'Decline: keep the pawn on d5 and open the f8 bishop.')],
    fake: { lines: 30, due: 6, new: 11, mastered: 9 },
  },
  {
    id: 'black-d4-systems',
    name: 'Black: London & Colle 1…d5',
    side: 'black',
    tagline: '1.d4 d5 without 2.c4: the London, the Colle, the Torre and the Jobava',
    trunk: vsD4,
    fake: { lines: 14, due: 0, new: 14, mastered: 0 },
  },
  {
    id: 'black-english',
    name: 'Black: English 1…e5',
    side: 'black',
    tagline: 'Against 1.c4: a reversed Sicilian with …e5, …Nc6 and …Nf6',
    trunk: [mv('c4', 'The English: White fights for d5 from the side.'), mv('e5', 'Take the centre square White left alone.')],
    fake: { lines: 17, due: 3, new: 7, mastered: 4 },
  },
  {
    id: 'black-reti',
    name: 'Black: Réti 1…d5',
    side: 'black',
    tagline: 'Against 1.Nf3: take the centre and keep …c5 or …e5 in reserve',
    trunk: [mv('Nf3', 'The Réti: White develops first and keeps the centre options open.'), mv('d5', "Grab the centre while White hasn't.")],
    fake: { lines: 11, due: 1, new: 9, mastered: 0 },
  },
];

/**
 * Where a repertoire sits: `opp` is the opponent's first move (variants A and B group by it), and `pick` is the
 * moves that choose it, one label per ply (variant C walks them as chips).
 */
export interface Place {
  opp: string;
  pick: string[];
}

const E4E5_W = ['1.e4', '1…e5', '2.Nf3'];
const FOUR_KNIGHTS_W = [...E4E5_W, '2…Nc6', '3.Nc3', '3…Nf6'];
const E4E5_B = ['1.e4', '1…e5'];
const NC6_B = [...E4E5_B, '2.Nf3', '2…Nc6'];

/** Every repertoire, real and planned, in display order. */
const PLACES: [string, Place][] = [
  ['white-spanish-four-knights', { opp: 'vs 1…e5', pick: [...FOUR_KNIGHTS_W, '4.Bb5'] }],
  ['white-scotch-four-knights', { opp: 'vs 1…e5', pick: [...FOUR_KNIGHTS_W, '4.d4'] }],
  ['white-italian-four-knights', { opp: 'vs 1…e5', pick: [...FOUR_KNIGHTS_W, '4.Bc4'] }],
  ['white-philidor', { opp: 'vs 1…e5', pick: [...E4E5_W, '2…d6'] }],
  ['white-e5-sidelines', { opp: 'vs 1…e5', pick: [...E4E5_W, '2…f5 / d5 / other'] }],
  ['white-sicilian', { opp: 'vs 1…c5', pick: ['1.e4', '1…c5'] }],
  ['white-french', { opp: 'vs 1…e6', pick: ['1.e4', '1…e6'] }],
  ['white-caro-kann', { opp: 'vs 1…c6', pick: ['1.e4', '1…c6'] }],
  ['white-scandinavian', { opp: 'vs 1…d5', pick: ['1.e4', '1…d5'] }],
  ['white-pirc-modern', { opp: 'vs 1…d6 / g6', pick: ['1.e4', '1…d6 / g6'] }],
  ['white-alekhine-owen', { opp: 'vs 1…Nf6 / b6 / Nc6', pick: ['1.e4', '1…Nf6 / b6 / Nc6'] }],
  ['black-four-knights', { opp: 'vs 1.e4', pick: [...NC6_B, '3.Nc3', '3…Nf6'] }],
  ['black-italian', { opp: 'vs 1.e4', pick: [...NC6_B, '3.Bc4', '3…Bc5'] }],
  ['black-berlin', { opp: 'vs 1.e4', pick: [...NC6_B, '3.Bb5', '3…Nf6'] }],
  ['black-scotch', { opp: 'vs 1.e4', pick: [...NC6_B, '3.d4', '3…exd4'] }],
  ['black-kings-gambit', { opp: 'vs 1.e4', pick: [...E4E5_B, '2.f4', '2…exf4'] }],
  ['black-centre-game', { opp: 'vs 1.e4', pick: [...E4E5_B, '2.d4', '2…exd4'] }],
  ['black-e4-sidelines', { opp: 'vs 1.e4', pick: [...E4E5_B, '2.Nc3 / Bc4 / Ponziani'] }],
  ['black-qgd', { opp: 'vs 1.d4', pick: ['1.d4', '1…d5', '2.c4', '2…e6'] }],
  ['black-d4-systems', { opp: 'vs 1.d4', pick: ['1.d4', '1…d5', 'no 2.c4'] }],
  ['black-english', { opp: 'vs 1.c4', pick: ['1.c4', '1…e5'] }],
  ['black-reti', { opp: 'vs 1.Nf3', pick: ['1.Nf3', '1…d5'] }],
];

const PLACE = new Map(PLACES);
export const placeOf = (id: string): Place => PLACE.get(id) ?? { opp: 'other', pick: [id] };

const PLANNED_BY_ID = new Map(PLANNED.map((p) => [p.id, p]));
export const plannedRepertoire = (id: string): PlannedRepertoire | undefined => PLANNED_BY_ID.get(id);
export const isPlannedRepertoire = (id: string): boolean => PLANNED_BY_ID.has(id);

/** Real and planned repertoires in display order (real ones missing from PLACES go last). */
export const PROTO_CATALOG: RepertoireMeta[] = [
  ...PLACES.map(([id]) => [...CATALOG, ...PLANNED].find((m) => m.id === id)!).filter(Boolean),
  ...CATALOG.filter((m) => !PLACE.has(m.id)),
];
export const PROTO_BY_ID = new Map(PROTO_CATALOG.map((m) => [m.id, m]));

export interface ProtoGroup {
  side: Side;
  opp: string;
  ids: string[];
}
export interface ProtoColour {
  side: Side;
  label: string;
  groups: ProtoGroup[];
}

/** Colour → opponent's first move → repertoire, for variants A and B. */
export const PROTO_TREE: ProtoColour[] = (['white', 'black'] as Side[]).map((side) => {
  const groups: ProtoGroup[] = [];
  for (const m of PROTO_CATALOG) {
    if (m.side !== side) continue;
    const opp = placeOf(m.id).opp;
    let g = groups.find((x) => x.opp === opp);
    if (!g) groups.push((g = { side, opp, ids: [] }));
    g.ids.push(m.id);
  }
  return { side, label: side === 'white' ? 'White · 1.e4' : 'Black', groups };
});
