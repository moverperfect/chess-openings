import type { RepertoireMeta } from './types';
import { blackTrunk } from './trunks';

export const blackBerlinMeta: RepertoireMeta = {
  id: 'black-berlin',
  name: 'Black: Berlin 3…Nf6',
  side: 'black',
  tagline: 'Meeting the Ruy Lopez (3.Bb5) with 3…Nf6, the Berlin Defence',
  trunk: [
    ...blackTrunk,
    {
      san: 'Bb5',
      why: 'The Ruy Lopez: the bishop attacks the c6 knight, the piece that guards e5.',
      arrows: ['b5c6:r', 'c6e5:y'],
    },
    {
      san: 'Nf6',
      why: 'The Berlin: develop and hit e4 instead of asking the bishop with …a6.',
      arrows: ['f6e4:r'],
      detail:
        'e5 is not really in danger yet: if Bxc6 and Nxe5, …Qd4 wins the pawn back. After 3…a6 the Closed Ruy Lopez has years of theory. The Berlin is solid and Stockfish rates it the best reply.',
    },
  ],
};
