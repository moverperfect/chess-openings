import type { RepertoireMeta } from './types';

export const blackNf3Meta: RepertoireMeta = {
  id: 'black-nf3',
  name: 'Black: 1.Nf3 d5',
  side: 'black',
  tagline: 'Meeting 1.Nf3 with 1…d5 and the same …Nf6 and …e6 set-up as against 1.d4, and …Bf5 against the Tennison Gambit',
  trunk: [
    {
      san: 'Nf3',
      why: 'The Zukertort Opening: White develops the king\'s knight and waits to choose between d4, c4, g3 and e4.',
      arrows: ['f3d4', 'f3e5'],
      detail:
        'You answer 1…d5. After 2.d4 you are in your 1.d4 d5 repertoire, and after 2.c4 and a later d4 in the Queen\'s Gambit Declined. Against the rest you build the same set-up: …Nf6, …e6, …Be7 and castle, with …c5 to follow.',
    },
  ],
};
