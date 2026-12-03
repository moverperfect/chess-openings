import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whitePhilidorMeta: RepertoireMeta = {
  id: 'white-philidor',
  name: 'White: Philidor 3.d4',
  side: 'white',
  tagline: 'Meeting the Philidor Defence (2…d6) with 3.d4',
  trunk: [
    ...whiteTrunk.slice(0, 3),
    {
      san: 'd6',
      why: 'The Philidor Defence: Black guards e5 with a pawn instead of a piece.',
      arrows: ['d6e5', 'c8g4:b'],
      detail:
        'It is solid but passive. The d6 pawn frees the c8 bishop but shuts in the f8 bishop, and Black has less room for the pieces than after 2…Nc6.',
    },
  ],
};
