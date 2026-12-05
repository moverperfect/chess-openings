import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteSicilianMeta: RepertoireMeta = {
  id: 'white-sicilian',
  name: 'White: Sicilian 2.c3',
  side: 'white',
  tagline: 'Meeting the Sicilian Defence (1…c5) with 2.c3, the Alapin',
  trunk: [
    whiteTrunk[0],
    {
      san: 'c5',
      why: 'The Sicilian Defence: Black fights for d4 from the side and keeps the position unbalanced.',
      arrows: ['c5d4'],
      detail:
        'After 2.Nf3 and 3.d4, Black swaps the c-pawn for your d-pawn and gets two centre pawns to your one. 2.c3 gets ready to take back on d4 with a pawn instead, so you keep a full centre.',
    },
  ],
};
