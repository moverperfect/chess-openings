import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteNimzowitschMeta: RepertoireMeta = {
  id: 'white-nimzowitsch',
  name: 'White: Nimzowitsch 2.Nf3',
  side: 'white',
  tagline: 'Meeting the Nimzowitsch Defence (1…Nc6) with 2.Nf3, steering into the Four Knights after 2…e5',
  trunk: [
    whiteTrunk[0],
    {
      san: 'Nc6',
      why: 'The Nimzowitsch Defence: Black develops the queen\'s knight first and eyes d4 and e5.',
      arrows: ['c6d4:r', 'c6e5:r'],
      detail:
        'The knight blocks Black\'s c-pawn, so Black usually follows with …e5 or …d5. You answer with 2.Nf3: after 2…e5 3.Nc3 you are in the Three or Four Knights, and against the other replies you take the centre with d4 or gain time on Black\'s queen.',
    },
  ],
};
