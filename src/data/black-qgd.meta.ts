import type { RepertoireMeta } from './types';

export const blackQgdMeta: RepertoireMeta = {
  id: 'black-qgd',
  name: 'Black: QGD 2…e6',
  side: 'black',
  tagline: 'Meeting the Queen\'s Gambit (2.c4) with 2…e6, the Queen\'s Gambit Declined',
  trunk: [
    {
      san: 'd4',
      why: 'White takes the centre with the queen\'s pawn, which the queen already guards.',
      arrows: ['d4e5', 'd4c5'],
    },
    {
      san: 'd5',
      why: 'Put your own pawn in the centre: it stops d4–d5 and covers e4.',
      arrows: ['d5e4', 'd5c4'],
    },
    {
      san: 'c4',
      why: 'The Queen\'s Gambit: White offers the c-pawn to pull your d5 pawn away from the centre.',
      arrows: ['c4d5:r'],
      detail:
        'It is not a real gambit. If you take with …dxc4, White wins the pawn back with e3 and Bxc4, or with Qa4+, and gets a free hand in the centre while you spend time on it.',
    },
  ],
};
