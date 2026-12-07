import type { RepertoireMeta } from './types';

export const blackEnglishMeta: RepertoireMeta = {
  id: 'black-english',
  name: 'Black: English 1…e5',
  side: 'black',
  tagline: 'Meeting the English Opening (1.c4) with 1…e5: the Four Knights English with …Bb4, and the Reversed Dragon against 2.g3',
  trunk: [
    {
      san: 'c4',
      why: 'The English Opening: White fights for d5 from the side and keeps the centre pawns back for now.',
      arrows: ['c4d5', 'c4b5'],
      detail:
        'Think of it as a Sicilian with the colours reversed and White a move up. You answer 1…e5, so you play the open side of that Sicilian. White usually follows with Nc3, g3 and Bg2, and keeps an eye on d5.',
    },
  ],
};
