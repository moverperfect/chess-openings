import type { MoveSpec } from './types';

/** 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6, explained from White's side: the Scotch and Italian trunk, and how the Spanish reaches 4.Bb5. */
export const whiteTrunk: MoveSpec[] = [
  {
    san: 'e4',
    why: 'Claim the centre and open lines for the queen and the f1 bishop.',
    arrows: ['e4d5', 'e4f5', 'd1h5:b', 'f1b5:b'],
  },
  {
    san: 'e5',
    why: 'Black stakes an equal claim to the centre.',
    arrows: ['e5d4', 'e5f4'],
  },
  {
    san: 'Nf3',
    why: 'Develop with a threat: the knight attacks e5.',
    arrows: ['f3e5:r'],
    detail: 'Every developing move you make with a threat forces Black to spend a move answering it.',
  },
  {
    san: 'Nc6',
    why: 'Black defends e5 and develops a piece at the same time.',
    arrows: ['c6e5'],
  },
  {
    san: 'Nc3',
    why: 'The Four Knights move: develop and guard e4 before doing anything else.',
    arrows: ['c3e4', 'c3d5'],
    detail:
      '3.Bb5 (the Ruy Lopez) is more direct. 3.Nc3 is the solid choice: e4 is protected, so Black\'s …Nxe4 tricks mostly stop working, and your plans stay flexible.',
  },
  {
    san: 'Nf6',
    why: 'Black copies: all four knights are out. This is the Four Knights Game.',
    arrows: ['f6e4:r'],
  },
];

/** 1.e4 e5 2.Nf3 Nc6, explained from Black's side. Every Black repertoire against 1.e4 starts its trunk with it. */
export const blackTrunk: MoveSpec[] = [
  {
    san: 'e4',
    why: 'White grabs the centre.',
    arrows: ['e4d5', 'e4f5'],
  },
  {
    san: 'e5',
    why: 'Meet the centre pawn with your own and open lines for your queen and f8 bishop.',
    arrows: ['e5d4', 'e5f4', 'f8c5:b'],
  },
  {
    san: 'Nf3',
    why: 'White develops and attacks e5.',
    arrows: ['f3e5:r'],
  },
  {
    san: 'Nc6',
    why: 'Defend e5 by developing a piece.',
    arrows: ['c6e5'],
  },
];
