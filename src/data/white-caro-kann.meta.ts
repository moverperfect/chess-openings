import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteCaroKannMeta: RepertoireMeta = {
  id: 'white-caro-kann',
  name: 'White: Caro-Kann Advance',
  side: 'white',
  tagline: 'Meeting the Caro-Kann Defence (1…c6) with 3.e5, the Advance, and the Short set-up',
  trunk: [
    whiteTrunk[0],
    {
      san: 'c6',
      why: 'The Caro-Kann Defence: Black gets ready for …d5, backed up by the c6 pawn.',
      arrows: ['c6d5', 'd7d5:b'],
      detail:
        'After 2.d4 d5 Black hits e4 with a pawn. You answer with 3.e5, the Advance: the centre locks and you gain space on the kingside. Unlike the French, Black\'s light-squared bishop can get out to f5 before …e6, so Black has no bad bishop. You develop calmly with Nf3, Be2 and castling, the Short set-up, and use your extra space.',
    },
  ],
};
