import type { RepertoireMeta } from './types';
import { blackTrunk } from './trunks';

export const blackScotchMeta: RepertoireMeta = {
  id: 'black-scotch',
  name: 'Black: Scotch 4…Nf6',
  side: 'black',
  tagline: 'Meeting the Scotch (3.d4) with 3…exd4 and 4…Nf6, the Scotch Gambit with 4…Bc5 and the Göring with 4…d5',
  trunk: [
    ...blackTrunk.slice(0, 4),
    {
      san: 'd4',
      why: 'The Scotch: White opens the centre at once and attacks e5 a second time.',
      arrows: ['d4e5:r', 'f3e5:r'],
      detail:
        'Take on d4. White\'s main choices are then 4.Nxd4, the Scotch Gambit with 4.Bc4 and the Göring Gambit with 4.c3.',
    },
  ],
};
