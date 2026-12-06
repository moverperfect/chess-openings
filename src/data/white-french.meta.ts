import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteFrenchMeta: RepertoireMeta = {
  id: 'white-french',
  name: 'White: French Advance',
  side: 'white',
  tagline: 'Meeting the French Defence (1…e6) with 3.e5, the Advance',
  trunk: [
    whiteTrunk[0],
    {
      san: 'e6',
      why: 'The French Defence: Black gets ready for …d5, backed up by the e6 pawn.',
      arrows: ['e6d5', 'd7d5:b'],
      detail:
        'After 2.d4 d5 Black hits e4 with a pawn. You answer with 3.e5, the Advance: the centre locks, you get space on the kingside, and Black\'s light-squared bishop on c8 stays shut in behind the e6 pawn.',
    },
  ],
};
