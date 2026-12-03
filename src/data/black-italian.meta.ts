import type { RepertoireMeta } from './types';
import { blackTrunk } from './trunks';

export const blackItalianMeta: RepertoireMeta = {
  id: 'black-italian',
  name: 'Black: Italian 3…Bc5',
  side: 'black',
  tagline: 'Meeting the Italian (3.Bc4) with 3…Bc5, the Giuoco Piano',
  trunk: [
    ...blackTrunk,
    {
      san: 'Bc4',
      why: 'The Italian: the bishop aims at f7, the weak point next to your king.',
      arrows: ['c4f7:r'],
    },
  ],
};
