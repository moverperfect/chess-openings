import type { RepertoireMeta } from './types';
import { whiteTrunk } from './trunks';

export const whiteModernMeta: RepertoireMeta = {
  id: 'white-modern',
  name: 'White: Modern Classical',
  side: 'white',
  tagline: 'Meeting the Modern Defence (1…g6) with the Classical set-up: d4, Nc3, Nf3, Be2 and O-O',
  trunk: [
    whiteTrunk[0],
    {
      san: 'g6',
      why: 'The Modern Defence: Black fianchettoes the dark-squared bishop before deciding where the knights go.',
      arrows: ['f8g7:b'],
      detail:
        'Black keeps …Nf6 back, so e5 can\'t kick the knight, and keeps …d6, …c6, …c5 or …e6 open. You take the centre with d4 and Nc3 and develop with Nf3, Be2 and O-O, as against the Pirc. Many lines transpose: after …d6 and …Nf6 it is the Pirc.',
    },
  ],
};
