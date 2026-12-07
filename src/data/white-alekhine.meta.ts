import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteAlekhineMeta: RepertoireMeta = {
  id: 'white-alekhine',
  name: 'White: Alekhine Modern',
  side: 'white',
  tagline: 'Meeting Alekhine\'s Defence (1…Nf6) with 2.e5, 3.d4 and 4.Nf3, the Modern Variation',
  trunk: [
    whiteTrunk[0],
    {
      san: 'Nf6',
      why: 'Alekhine\'s Defence: Black hits e4 with the knight at once, inviting your pawns forward.',
      arrows: ['f6e4:r'],
      detail:
        'Black wants you to chase the knight with your pawns, then attack the centre they have built. You push 2.e5 and build with 3.d4, but after 3…d6 you develop with 4.Nf3 instead of pushing more pawns. c4 comes later, when it kicks the knight with gain.',
    },
  ],
};
