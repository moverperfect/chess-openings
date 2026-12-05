import type { RepertoireMeta } from './types';

export const blackD4Meta: RepertoireMeta = {
  id: 'black-d4',
  name: 'Black: 1.d4 d5 systems',
  side: 'black',
  tagline: 'One set-up against the London, the Colle, 2.Nf3 and every other second move but 2.c4',
  trunk: [
    {
      san: 'd4',
      why: 'White claims the centre with the queen\'s pawn, which the queen already guards.',
      arrows: ['d4e5', 'd4c5'],
    },
    {
      san: 'd5',
      why: 'Meet it with your own d-pawn: it stops d4–d5 and keeps an eye on e4.',
      arrows: ['d5e4', 'd5c4'],
      detail:
        'After 2.c4, the Queen\'s Gambit, you need a repertoire of its own (still to come). This one covers every other second move with the same set-up: …Nf6, …e6 and …c5, then …Nc6, …Bd6 or …Be7, and castle.',
    },
  ],
};
