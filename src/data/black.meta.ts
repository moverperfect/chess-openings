import type { RepertoireMeta } from './types';
import { blackTrunk } from './trunks';

export const blackMeta: RepertoireMeta = {
  id: 'black-four-knights',
  name: 'Black: Four Knights',
  side: 'black',
  tagline: 'Meeting every 4th move after 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6',
  trunk: [
    ...blackTrunk,
    {
      san: 'Nc3',
      why: 'White protects e4. We\'re heading for the Four Knights.',
      arrows: ['c3e4'],
    },
    {
      san: 'Nf6',
      why: 'Develop the last knight and hit e4. Now it\'s the Four Knights.',
      arrows: ['f6e4:r'],
    },
  ],
};
