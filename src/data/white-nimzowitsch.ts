import type { Repertoire } from './types';
import { whiteNimzowitschMeta } from './white-nimzowitsch.meta';

export const whiteNimzowitschRepertoire: Repertoire = {
  ...whiteNimzowitschMeta,
  intro:
    'Against 1…Nc6 you develop with 2.Nf3. After 2…e5 3.Nc3 you are in the Three Knights: 3…Nf6 is the Four Knights Game, which you already play, and Black\'s other third moves are covered by your 1…e5 sidelines repertoire. ' +
    'Against 2…d5, take the pawn and hit the queen with Nc3, then build with d4. Watch the …Bg4 pin: it makes d4 hard to hold, and the answer is often d5, kicking the c6 knight. If the knight jumps to e5, Nxe5 can be strong even though it gives up your queen: Bb5+ comes next. ' +
    'Against 2…d6, take the centre with d4 and develop with Nc3; …e5 brings back your Philidor or Scotch lines. Against 2…f5, take the pawn; against 2…Nf6, push e5, and 2…e6 joins your French repertoire.',
  principles: [
    {
      title: 'Back into the open games',
      body: 'After 2…e5 the position is 1.e4 e5 2.Nf3 Nc6, and 3.Nc3 heads for the Four Knights you already know. If Black avoids 3…Nf6, your 1…e5 sidelines repertoire takes over.',
    },
    {
      title: 'Hit the queen with tempo',
      body: 'After 2…d5 3.exd5 Qxd5, Nc3 makes the queen move again. Every queen move is a move Black doesn\'t develop: answer with d4, and jump at a queen on h5 or d6 with Nb5, which hits c7.',
    },
    {
      title: 'Answer …Bg4 with d5',
      body: 'With Black\'s knight on c6, a pin on your f3 knight puts d4 under pressure. Breaking it with Be2 or h3 is often too slow: d5 kicks the c6 knight first. If it jumps to e5, check whether Nxe5 works. When Black\'s queen is on d8, …Bxd1? Bb5+ and a pawn on c6 bring a discovered check; when the queen is on d6 guarding e5, it does not.',
    },
    {
      title: 'Know where you join your other repertoires',
      body: '1…Nc6 can turn into the Four Knights or the other 1…e5 lines, the Scandinavian, the Philidor, Alekhine\'s Defence or the French. When it does, the move you play is the move those repertoires play, so you only need to learn it once.',
    },
  ],
  lines: [
    // ─────────────────────────────── 2...e5 3.Nc3
    {
      id: 'wn-4n',
      name: '2…e5 3.Nc3 Nf6: the Four Knights',
      group: '2…e5 3.Nc3',
      story: 'Black plays …e5 and …Nf6. After 3.Nc3 this is the Four Knights Game: carry on with your Four Knights repertoire.',
      moves: [
        ...whiteNimzowitschMeta.trunk,
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight: after …e5, Nc3 leads to the Four Knights you know.',
          arrows: ['f3e5', 'f3d4'],
          detail:
            '2.d4 is Stockfish\'s choice (about +0.4 against +0.25), and it leads to sharp play after …d5 or …e5. 2.Nf3 keeps you on familiar ground.',
        },
        {
          san: 'e5',
          why: 'Black plays …e5: this is 1.e4 e5 2.Nf3 Nc6 by another move order.',
          arrows: ['e5d4', 'e5f4'],
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4: after …Nf6 it is the Four Knights.',
          arrows: ['c3e4', 'c3d5'],
          detail:
            '3.Bb5 and 3.Bc4 are about as good (Stockfish about +0.15 against +0.1), but Nc3 keeps you in the Four Knights you already play.',
        },
        {
          san: 'Nf6',
          why: 'Black develops the last knight: the Four Knights Game.',
          arrows: ['f6e4:r'],
        },
      ],
      plan:
        'This is the Four Knights Game, 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6. Play your Four Knights system: 4.Bb5 (Spanish), 4.d4 (Scotch) or 4.Bc4 (Italian).',
    },
    {
      id: 'wn-bc5',
      name: '2…e5 3.Nc3 Bc5: into the 1…e5 sidelines',
      group: '2…e5 3.Nc3',
      story: 'Black plays …Bc5 instead of …Nf6. This is 1.e4 e5 2.Nf3 Nc6 3.Nc3 Bc5, and your 1…e5 sidelines repertoire takes over: think of the fork trick, Nxe5 and d4.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'e5', 'Nc3',
        {
          san: 'Bc5',
          why: 'Black develops the bishop before the knight.',
          arrows: ['c5f2:r'],
        },
      ],
      plan: 'This position belongs to your White: 1…e5 sidelines repertoire, which answers Black\'s third moves after 1.e4 e5 2.Nf3 Nc6 3.Nc3 other than 3…Nf6. Play on from there.',
    },
    {
      id: 'wn-d6',
      name: '2…e5 3.Nc3 d6: into the 1…e5 sidelines',
      group: '2…e5 3.Nc3',
      story: 'Black guards e5 with …d6. This is a Three Knights position, and your 1…e5 sidelines repertoire takes over.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'e5', 'Nc3',
        {
          san: 'd6',
          why: 'Black guards e5 with the d-pawn, avoiding the Four Knights.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'This position belongs to your White: 1…e5 sidelines repertoire, which answers Black\'s third moves after 1.e4 e5 2.Nf3 Nc6 3.Nc3 other than 3…Nf6. Play on from there.',
    },
    {
      id: 'wn-bb4',
      name: '2…e5 3.Nc3 Bb4: into the 1…e5 sidelines',
      group: '2…e5 3.Nc3',
      story: 'Black develops the bishop to b4. This is a Three Knights position, and your 1…e5 sidelines repertoire takes over.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'e5', 'Nc3',
        {
          san: 'Bb4',
          why: 'Black develops the bishop to b4, eyeing your c3 knight and avoiding the Four Knights.',
          arrows: ['b4c3:r'],
        },
      ],
      plan: 'This position belongs to your White: 1…e5 sidelines repertoire, which answers Black\'s third moves after 1.e4 e5 2.Nf3 Nc6 3.Nc3 other than 3…Nf6. Play on from there.',
    },
    {
      id: 'wn-e5-f5',
      name: '2…e5 3.Nc3 f5: into the 1…e5 sidelines',
      group: '2…e5 3.Nc3',
      story: 'Black hits e4 with the f-pawn. This is a Three Knights position, and your 1…e5 sidelines repertoire takes over.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'e5', 'Nc3',
        {
          san: 'f5',
          why: 'Black hits e4 with the f-pawn: a sharp and risky try.',
          arrows: ['f5e4:r'],
        },
      ],
      plan: 'This position belongs to your White: 1…e5 sidelines repertoire, which answers Black\'s third moves after 1.e4 e5 2.Nf3 Nc6 3.Nc3 other than 3…Nf6. Play on from there.',
    },
    {
      id: 'wn-e5-a6',
      name: '2…e5 3.Nc3 a6: into the 1…e5 sidelines',
      group: '2…e5 3.Nc3',
      story: 'Black spends a move on …a6. This is a Three Knights position, and your 1…e5 sidelines repertoire takes over.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'e5', 'Nc3',
        {
          san: 'a6',
          why: 'Black plays …a6, a waiting move.',
        },
      ],
      plan: 'This position belongs to your White: 1…e5 sidelines repertoire, which answers Black\'s third moves after 1.e4 e5 2.Nf3 Nc6 3.Nc3 other than 3…Nf6. Play on from there.',
    },
    {
      id: 'wn-e5-h6',
      name: '2…e5 3.Nc3 h6: into the 1…e5 sidelines',
      group: '2…e5 3.Nc3',
      story: 'Black spends a move on …h6. This is a Three Knights position, and your 1…e5 sidelines repertoire takes over.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'e5', 'Nc3',
        {
          san: 'h6',
          why: 'Black spends a move on …h6.',
        },
      ],
      plan: 'This position belongs to your White: 1…e5 sidelines repertoire, which answers Black\'s third moves after 1.e4 e5 2.Nf3 Nc6 3.Nc3 other than 3…Nf6. Play on from there.',
    },

    // ─────────────────────────────── 2...d5 3.exd5 Qxd5 4.Nc3
    {
      id: 'wn-qh5',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qh5 5.Nb5 Kd8 6.d4',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story: 'Black\'s queen goes to h5. Jump to b5: Nxc7+ is threatened, and Black has to guard c7 with the king.',
      moves: [
        'e4', 'Nc6', 'Nf3',
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn: a Scandinavian with …Nc6 played.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take the pawn: Black\'s queen has to come out to take back.',
        },
        {
          san: 'Qxd5',
          why: 'Black takes back with the queen.',
        },
        {
          san: 'Nc3',
          why: 'Develop with a hit on the queen.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Qh5',
          why: 'Black puts the queen on h5, eyeing your f3 knight.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'Nb5',
          why: 'Jump to b5: Nxc7+ would fork the king and the rook.',
          arrows: ['b5c7:r'],
          avoid: [
            {
              san: 'd4',
              why: '5.d4? Bg4 pins your knight to the queen, and d4 comes under fire (Stockfish about +0.3 against +2.0).',
            },
          ],
        },
        {
          san: 'Kd8',
          why: 'Black guards c7 with the king and gives up castling.',
        },
        {
          san: 'd4',
          why: 'Take the centre: Bf4 will hit c7 again.',
          arrows: ['c1f4:b'],
        },
      ],
      plan:
        'Bf4 adds a second attacker on c7. Against …Bg4, play Bf4 anyway, and after …Bxf3 take back with the g-pawn: h3 or Be2 is too slow. Black\'s king is stuck on d8. Stockfish about +3.25.',
    },
    {
      id: 'wn-qa5-bg4',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qa5 5.d4 Bg4 6.Bb5',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story: 'Black pins your f3 knight to add pressure on d4. Pin the c6 knight in return with Bb5.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd5', 'exd5', 'Qxd5', 'Nc3',
        {
          san: 'Qa5',
          why: 'Black puts the queen on a5, as in the main Scandinavian.',
        },
        {
          san: 'd4',
          why: 'Take the centre: after …Nf6, Bd2 sets up a knight jump against the queen.',
          arrows: ['d2d4'],
          detail: 'A deliberate choice: 5.Bb5 is a little stronger (Stockfish about +1.2 against +0.85), but d4 keeps you in your Scandinavian lines, as …Nf6 now gives your Scandinavian 5…Nc6 line.',
        },
        {
          san: 'Bg4',
          why: 'Black pins your other knight, adding pressure on d4.',
          arrows: ['g4f3:r', 'c6d4:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight in return, so it can\'t take on d4.',
          arrows: ['b5c6:r'],
          avoid: [
            {
              san: 'Be2',
              why: '6.Be2?! O-O-O 7.Be3 Nf6: Black\'s pieces pile up on d4 (Stockfish about 0.0 against +0.6).',
            },
          ],
        },
      ],
      plan: 'After …O-O-O, Bxc6 bxc6 breaks up the pawns in front of Black\'s king; then Qe2 and castle. Stockfish about +0.7.',
    },
    {
      id: 'wn-qa5-nf6',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qa5 5.d4 Nf6 6.Bd2: into the Scandinavian',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story: 'Black develops the knight: this is the main Scandinavian with …Nc6. Bd2 sets up a knight jump against the queen.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4',
        {
          san: 'Nf6',
          why: 'Black develops the knight: a main-line Scandinavian with …Nc6.',
        },
        {
          san: 'Bd2',
          why: 'Unpin: now a knight jump from c3 uncovers an attack on the queen.',
          arrows: ['c3b5:b', 'a5:r'],
        },
      ],
      plan:
        'This is your Scandinavian line 2…Qxd5 3.Nc3 Qa5 4.d4 Nf6 5.Nf3 Nc6 6.Bd2. Against …Bg4, d5 kicks the knight, and after …Nxd5, Nb5 hits the queen and c7.',
    },
    {
      id: 'wn-qd8-bg4',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qd8 5.d4 Bg4 6.d5 Ne5 7.Nxe5!',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story:
        'Black pins your knight. d5 kicks the c6 knight, and if it jumps to e5, Nxe5! leaves your queen: …Bxd1? Bb5+ is a trap.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd5', 'exd5', 'Qxd5', 'Nc3',
        {
          san: 'Qd8',
          why: 'The queen goes all the way back to d8.',
        },
        {
          san: 'd4',
          why: 'Take the centre: Black\'s queen has gone home.',
          arrows: ['d4c5', 'd4e5'],
        },
        {
          san: 'Bg4',
          why: 'Black pins your knight and eyes d4.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'd5',
          why: 'Kick the c6 knight: the pin on f3 doesn\'t stop you.',
          arrows: ['d5c6:r'],
          avoid: [
            {
              san: 'h3',
              why: '6.h3? Bxf3 7.Qxf3 Nxd4: d4 falls (Stockfish about +0.1 against +3.8).',
            },
            {
              san: 'Be2',
              why: '6.Be2? e6 lets Black off: the chance is gone (Stockfish about +0.45 against +3.8).',
            },
          ],
        },
        {
          san: 'Ne5',
          why: 'The knight jumps to e5 and hits your f3 knight.',
          arrows: ['e5f3:r'],
        },
        {
          san: 'Nxe5',
          why: 'Take the knight and leave your queen: if …Bxd1, Bb5+ is the point.',
          arrows: ['f3e5', 'f1b5:b'],
          detail:
            'This is a known trap. 7…Bxd1? 8.Bb5+ c6 9.dxc6: the c6 pawn threatens to move on with a discovered check from the b5 bishop, and Black loses far more than the queen. Without …Bxd1, Black is simply a piece down.',
        },
      ],
      plan: 'Black is a piece down, or worse after …Bxd1? Bb5+. Develop and castle. Stockfish about +6.95.',
    },
    {
      id: 'wn-qd8-nf6',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qd8 5.d4 Nf6 6.Bb5: into the Scandinavian',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story: 'Black develops the knight: this is the Scandinavian with the queen back on d8. Pin the c6 knight with Bb5.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4',
        {
          san: 'Nf6',
          why: 'Black develops the knight: a Scandinavian with the queen back on d8.',
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight, as in your Scandinavian repertoire.',
          arrows: ['b5c6:r'],
        },
      ],
      plan:
        'This is your Scandinavian line 2…Qxd5 3.Nc3 Qd8 4.d4 Nf6 5.Nf3 Nc6 6.Bb5: castle next, then Ne5 or d5 against the c6 knight.',
    },
    {
      id: 'wn-qd8-e6',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qd8 5.d4 e6 6.Bb5',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story: 'Black blocks the c8 bishop in with …e6. Pin the c6 knight, castle and use your lead in development.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and shuts in the c8 bishop.',
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight and get ready to castle.',
          arrows: ['b5c6:r'],
          detail: '6.Bd3 is about as good (Stockfish about +0.9 against +1.0).',
        },
      ],
      plan: 'Castle and Re1. If …Bd6, Ne4 offers to swap off Black\'s best bishop. Stockfish about +1.0.',
    },
    {
      id: 'wn-qd6',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qd6 5.d4 Bg4 6.d5 Ne5 7.Qd4 Nxf3+ 8.gxf3 Bxf3 9.Rg1',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story:
        'With the queen on d6, Black\'s …Bg4 runs into d5 again. But here the queen guards e5, so Nxe5 is a blunder: hit the knight with Qd4 instead.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd5', 'exd5', 'Qxd5', 'Nc3',
        {
          san: 'Qd6',
          why: 'Black drops the queen back to d6.',
        },
        {
          san: 'd4',
          why: 'Build the centre: Nb5 can hit the queen later.',
          arrows: ['c3b5:b'],
        },
        {
          san: 'Bg4',
          why: 'Black pins your knight again.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'd5',
          why: 'Kick the c6 knight: it has no good square.',
          arrows: ['d5c6:r'],
          avoid: [
            {
              san: 'Bb5',
              why: '6.Bb5?! O-O-O and the pressure on d4 grows (Stockfish about +0.25 against +1.95).',
            },
            {
              san: 'Be2',
              why: '6.Be2?! e6 and Black is comfortable (Stockfish about +0.7 against +1.95).',
            },
          ],
        },
        {
          san: 'Ne5',
          why: 'The knight jumps to e5, guarded by the queen.',
          arrows: ['d6e5'],
        },
        {
          san: 'Qd4',
          why: 'Hit the e5 knight with the queen instead.',
          arrows: ['d4e5:r', 'd4a7:r'],
          avoid: [
            {
              san: 'Nxe5',
              why: '7.Nxe5?? Bxd1: with Black\'s queen on d6 guarding e5, the Bb5+ trick fails, and you have lost your queen (Stockfish about −5.4 against +2.35).',
            },
          ],
        },
        {
          san: 'Nxf3+',
          why: 'Black swaps knights with check.',
        },
        {
          san: 'gxf3',
          why: 'Take back with the g-pawn: a king move would let …Nxd4 win your queen with a discovered check.',
        },
        {
          san: 'Bxf3',
          why: 'Black takes the f3 pawn too, and the bishop now hits your h1 rook.',
          arrows: ['f3h1:r'],
        },
        {
          san: 'Rg1',
          why: 'Save the rook from the f3 bishop and hit g7 at the same time.',
          arrows: ['g1g7:r'],
          detail: '9.Nb5, hitting the queen, is also strong (Stockfish about +1.9 against +2.45).',
        },
      ],
      plan:
        'After …e6, Rxg7 takes a pawn and keeps the rook active, and Be3 follows. Black\'s king is stuck in the middle. Stockfish about +2.0.',
    },
    {
      id: 'wn-qd6-bxf3',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qd6 5.d4 Bg4 6.d5 Ne5 7.Qd4 Bxf3 8.Nb5!',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story: 'Black takes on f3 with the bishop first. Don\'t take back: gxf3?? lets …Nxf3+ fork your king and queen. Nb5 hits the queen, and Black can\'t hold both it and the e5 knight.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd6', 'd4', 'Bg4', 'd5', 'Ne5', 'Qd4',
        {
          san: 'Bxf3',
          why: 'Black takes your knight with the bishop.',
        },
        {
          san: 'Nb5',
          why: 'Hit the queen: it has to keep guarding the e5 knight, so Black loses material.',
          arrows: ['b5d6:r', 'd4e5:r'],
          avoid: [
            {
              san: 'gxf3',
              why: '8.gxf3?? Nxf3+ forks your king and queen (Stockfish about −9.6 against +6.5).',
            },
          ],
        },
      ],
      plan: 'After …Kd8, Nxd6 takes the queen. Don\'t grab the f3 bishop yet: the e5 knight guards it, and gxf3? Nxf3+ forks your king and queen. Hit the knight with Bf4 first. Stockfish about +6.6.',
    },
    {
      id: 'wn-qe6',
      name: '2…d5 3.exd5 Qxd5 4.Nc3 Qe6+ 5.Be2',
      group: '2…d5 3.exd5 Qxd5 4.Nc3',
      story: 'Black checks on the e-file. Block with the bishop and castle: the queen on e6 is in the way.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd5', 'exd5', 'Qxd5', 'Nc3',
        {
          san: 'Qe6+',
          why: 'Black checks with the queen on the e-file.',
          arrows: ['e6e1:r'],
        },
        {
          san: 'Be2',
          why: 'Block with the bishop: it develops, and the queen on e6 blocks Black\'s pieces.',
          avoid: [
            {
              san: 'Qe2',
              why: '5.Qe2?! Qxe2+ 6.Bxe2: the queens are off and Black is fine (Stockfish about +0.2 against +1.45).',
            },
          ],
        },
      ],
      plan: 'Castle, d4 and Re1: the queen on the e-file will be hit again. Stockfish about +1.8.',
    },

    // ─────────────────────────────── 2...d6 3.d4
    {
      id: 'wn-d6-bg4-trap',
      name: '2…d6 3.d4 Bg4 4.d5 Ne5 5.Nxe5! Bxd1 6.Bb5+ c6 7.dxc6 Qa5+ 8.Nc3',
      group: '2…d6 3.d4',
      story:
        'Black pins your knight. d5 kicks the c6 knight, and when it jumps to e5, Nxe5! gives up your queen: Bb5+ and dxc6 set up a discovered check, and White comes out on top.',
      moves: [
        'e4', 'Nc6', 'Nf3',
        {
          san: 'd6',
          why: 'Black plays …d6, keeping …e5 for later.',
        },
        {
          san: 'd4',
          why: 'Take the centre with a second pawn.',
          arrows: ['d4e5', 'd4c5'],
        },
        {
          san: 'Bg4',
          why: 'Black pins your knight to the queen, tying down a guard of d4.',
          arrows: ['g4f3:r', 'c6d4:r'],
        },
        {
          san: 'd5',
          why: 'Kick the c6 knight before the pin hurts.',
          arrows: ['d5c6:r'],
          avoid: [
            {
              san: 'Be2',
              why: '4.Be2?! g6: Black keeps the bishop on g4, eyeing your f3 knight, and gets ready for …Bg7 (Stockfish about +0.85 against +1.4).',
            },
          ],
        },
        {
          san: 'Ne5',
          why: 'The knight hops to e5, attacking your f3 knight a second time.',
          arrows: ['e5f3:r'],
        },
        {
          san: 'Nxe5',
          why: 'Take the knight and give up your queen: Bb5+ comes next.',
          arrows: ['f3e5', 'f1b5:b'],
          detail: 'If Black doesn\'t take the queen, …dxe5 Qxg4 leaves you a piece up.',
        },
        {
          san: 'Bxd1',
          why: 'Black takes the queen.',
        },
        {
          san: 'Bb5+',
          why: 'Check: Black has to block with …c6 or …Qd7.',
          arrows: ['b5c6:r'],
        },
        {
          san: 'c6',
          why: 'Black blocks with the c-pawn.',
        },
        {
          san: 'dxc6',
          why: 'Take on c6: when this pawn moves on, the b5 bishop gives a discovered check.',
          arrows: ['c6b7:r', 'c6c7:r', 'e8:r'],
        },
        {
          san: 'Qa5+',
          why: 'Black checks first, hitting your b5 bishop as well.',
          arrows: ['a5e1:r', 'a5b5:r'],
        },
        {
          san: 'Nc3',
          why: 'Block the check with the knight, which also hits the d1 bishop.',
          arrows: ['c3d1:r'],
        },
      ],
      plan:
        'Don\'t take the d1 bishop yet: Black\'s queen is the target. After …O-O-O, Nc4 hits it; after …Qxb5, Nxb5 threatens Nc7+; after …a6, b4 drives it away, and c7+ comes with a discovered check. Stockfish about +2.9.',
    },
    {
      id: 'wn-d6-bg4-bxf3',
      name: '2…d6 3.d4 Bg4 4.d5 Bxf3 5.Qxf3',
      group: '2…d6 3.d4',
      story: 'Black swaps on f3 before the knight is kicked. Take back with the queen: the c6 knight still has to move.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd6', 'd4', 'Bg4', 'd5',
        {
          san: 'Bxf3',
          why: 'Black swaps on f3 first.',
        },
        {
          san: 'Qxf3',
          why: 'Take back with the queen: the c6 knight is still hit.',
          detail: '5.gxf3 is about as good (Stockfish about +1.85 against +2.1), but Qxf3 keeps your pawns whole.',
        },
      ],
      plan: 'The c6 knight has to move: after …Ne5, Qb3 hits b7, and f4 can chase the knight. Stockfish about +2.1.',
    },
    {
      id: 'wn-d6-nf6-bg4',
      name: '2…d6 3.d4 Nf6 4.Nc3 Bg4 5.Be2',
      group: '2…d6 3.d4',
      story: 'Black develops and pins. Here Nc3 has guarded e4 first, so Be2 breaks the pin calmly.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd6', 'd4',
        {
          san: 'Nf6',
          why: 'Black develops the knight with a hit on e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 and develop.',
          arrows: ['c3e4'],
        },
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Break the pin, and castle next.',
          arrows: ['e2f3'],
          detail: '5.Be3 is a touch stronger (Stockfish about +0.85 against +0.75).',
        },
      ],
      plan: 'Castle. Against …e5, d5 kicks the knight; otherwise Be3 adds a guard to d4. Stockfish about +0.65.',
    },
    {
      id: 'wn-d6-nf6-g6',
      name: '2…d6 3.d4 Nf6 4.Nc3 g6 5.Be2',
      group: '2…d6 3.d4',
      story: 'Black fianchettoes: a Pirc with …Nc6. Develop calmly with Be2 and castle.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'g6',
          why: 'Black fianchettoes: a Pirc set-up with …Nc6.',
        },
        {
          san: 'Be2',
          why: 'Develop the bishop and castle next.',
        },
      ],
      plan: 'Castle, then d5 to kick the c6 knight, or Be3 and Qd2. Stockfish about +0.7.',
    },
    {
      id: 'wn-d6-nf6-e5',
      name: '2…d6 3.d4 Nf6 4.Nc3 e5 5.Bb5: into the Scotch Four Knights',
      group: '2…d6 3.d4',
      story: 'Black plays …e5: this is the Four Knights position after 4.d4 d6. Pin with Bb5, as in your Scotch repertoire.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'e5',
          why: 'Black hits d4 with the e-pawn: a Four Knights position.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight, as in your Scotch Four Knights.',
          arrows: ['b5c6:r'],
        },
      ],
      plan:
        'This is the Scotch Four Knights position 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.d4 d6 5.Bb5: after …exd4 or …Bd7, carry on as in your Scotch repertoire.',
    },
    {
      id: 'wn-d6-e5',
      name: '2…d6 3.d4 e5 4.d5: into the Philidor',
      group: '2…d6 3.d4',
      story: 'Black plays …e5: this is a Philidor position. d5 kicks the knight, as in your Philidor repertoire.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd6', 'd4',
        {
          san: 'e5',
          why: 'Black hits d4 with the e-pawn: a Philidor position.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'd5',
          why: 'Kick the knight: this is your Philidor line 3…Nc6 4.d5.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'This is the Philidor position 1.e4 e5 2.Nf3 d6 3.d4 Nc6 4.d5: after …Nce7 or …Nb8, c4 and Nc3 take space.',
    },
    {
      id: 'wn-d6-g6',
      name: '2…d6 3.d4 g6 4.Nc3',
      group: '2…d6 3.d4',
      story: 'Black fianchettoes before …Nf6. Develop with Nc3.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd6', 'd4',
        {
          san: 'g6',
          why: 'Black fianchettoes before …Nf6.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight and guard e4.',
          arrows: ['c3e4'],
        },
      ],
      plan: 'Be3 and Qd2, or Be2 and castle; d5 kicks the c6 knight when it helps. Stockfish about +0.9.',
    },
    {
      id: 'wn-d6-e6',
      name: '2…d6 3.d4 e6 4.Nc3',
      group: '2…d6 3.d4',
      story: 'Black sets up a small centre with …d6 and …e6. Develop with Nc3.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'd6', 'd4',
        {
          san: 'e6',
          why: 'Black sets up a small centre with …d6 and …e6.',
        },
        {
          san: 'Nc3',
          why: 'Develop: e4 now has a second guard.',
          arrows: ['c3e4'],
          detail: '4.c4 is a little stronger (Stockfish about +0.9 against +0.75).',
        },
      ],
      plan: 'Bd3 or Be2 and castle, and d5 when it kicks the c6 knight. Stockfish about +0.75.',
    },

    // ─────────────────────────────── Other 2nd moves
    {
      id: 'wn-f5',
      name: '2…f5 3.exf5 d5 4.d4 Bxf5 5.Bb5',
      group: 'Other 2nd moves',
      story: 'Black hits e4 with the f-pawn. Take it; after …d5 and …Bxf5, pin the c6 knight and aim at e5.',
      moves: [
        'e4', 'Nc6', 'Nf3',
        {
          san: 'f5',
          why: 'Black hits e4 with the f-pawn, loosening the kingside.',
          arrows: ['f5e4:r'],
        },
        {
          san: 'exf5',
          why: 'Take the pawn.',
        },
        {
          san: 'd5',
          why: 'Black takes the centre and frees the c8 bishop to win back f5.',
          arrows: ['c8f5:r'],
        },
        {
          san: 'd4',
          why: 'Take the centre too.',
          arrows: ['d4e5'],
          detail: 'A deliberate choice: 4.Bb5 at once is a little stronger (Stockfish about +1.35 against +0.95), but d4 is the simple developing move, and the pin with Bb5 comes a move later.',
        },
        {
          san: 'Bxf5',
          why: 'Black wins the pawn back.',
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight: Ne5 will add to the pressure.',
          arrows: ['b5c6:r', 'f3e5:b'],
          avoid: [
            {
              san: 'Ne5',
              why: '5.Ne5?! Nxe5 6.dxe5 Qd7: the swap helps Black, who is fine (Stockfish about 0.0 against +0.95).',
            },
          ],
        },
      ],
      plan: 'Ne5 adds pressure on the pinned c6 knight, then castle and Bg5 or c4. Black\'s kingside is loose after …f5. Stockfish about +1.0.',
    },
    {
      id: 'wn-nf6-d6',
      name: '2…Nf6 3.e5 Nd5 4.d4 d6 5.c4: into Alekhine\'s Defence',
      group: 'Other 2nd moves',
      story: 'Black hits e4 with the knight, as in Alekhine\'s Defence. Push e5 and d4, and after …d6, c4 reaches your Alekhine repertoire.',
      moves: [
        'e4', 'Nc6', 'Nf3',
        {
          san: 'Nf6',
          why: 'Black hits e4 with the knight, as in Alekhine\'s Defence.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'e5',
          why: 'Push e5 and chase the knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nd5',
          why: 'The knight jumps to d5.',
        },
        {
          san: 'd4',
          why: 'Build the centre with d4.',
          arrows: ['d4e5'],
          detail: '4.c4 is just as good (Stockfish about +0.85 against +0.9).',
        },
        {
          san: 'd6',
          why: 'Black hits e5: this is an Alekhine position.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'c4',
          why: 'Kick the knight: this is your Alekhine line 4…Nc6 5.c4.',
          arrows: ['c4d5:r'],
        },
      ],
      plan: 'This is your Alekhine line 1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Nc6 5.c4: after …Nb6, exd6.',
    },
    {
      id: 'wn-nf6-e6',
      name: '2…Nf6 3.e5 Nd5 4.d4 e6 5.c4',
      group: 'Other 2nd moves',
      story: 'Black backs up the knight with …e6. Kick it with c4.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'e6',
          why: 'Black backs up the knight with …e6.',
          arrows: ['e6d5'],
        },
        {
          san: 'c4',
          why: 'Kick the knight with gain.',
          arrows: ['c4d5:r'],
        },
      ],
      plan: 'After …Nb6, Bd3 and castle; if …d6, exd6 leaves Black with less space. Stockfish about +2.05.',
    },
    {
      id: 'wn-ng4',
      name: '2…Nf6 3.e5 Ng4 4.d4 d6 5.h3',
      group: 'Other 2nd moves',
      story: 'The knight jumps to g4 to hit e5. Guard it with d4, and kick the knight with h3 before Black wins the pawn.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'Nf6', 'e5',
        {
          san: 'Ng4',
          why: 'The knight jumps to g4, hitting e5.',
          arrows: ['g4e5:r'],
        },
        {
          san: 'd4',
          why: 'Back up e5 with the d-pawn.',
          arrows: ['d4e5'],
          avoid: [
            {
              san: 'h3',
              why: '4.h3? Ngxe5 5.Nxe5 Nxe5: Black has won your e5 pawn (Stockfish about −0.3 against +1.75).',
            },
          ],
        },
        {
          san: 'd6',
          why: 'Black hits e5 a third time.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'h3',
          why: 'Kick the knight: e5 has three attackers and two guards, and h3 takes one attacker away with tempo.',
          arrows: ['h3g4:r'],
          avoid: [
            {
              san: 'exd6',
              why: '5.exd6?! exd6 gives up the e5 pawn that cramped Black (Stockfish about +0.6 against +1.8).',
            },
          ],
        },
      ],
      plan: 'After …Nh6, Nc3 and Bg5 or Bf4: e5 is guarded twice and Black\'s knight is on the edge. Stockfish about +2.0.',
    },
    {
      id: 'wn-e6',
      name: '2…e6 3.d4: into the French',
      group: 'Other 2nd moves',
      story: 'Black plays …e6: this is the French 2…Nc6 line from your French repertoire.',
      moves: [
        'e4', 'Nc6', 'Nf3',
        {
          san: 'e6',
          why: 'Black plays …e6: a French with …Nc6.',
        },
        {
          san: 'd4',
          why: 'Take the centre: this is a position from your French repertoire.',
          arrows: ['d4e5', 'd4c5'],
        },
      ],
      plan:
        'This is your French line 1.e4 e6 2.d4 Nc6 3.Nf3. After …d5, e5; after …Nf6, e5 and c4 chase the knight. Stockfish about +0.8.',
    },
    {
      id: 'wn-g6',
      name: '2…g6 3.d4 Bg7 4.Nc3',
      group: 'Other 2nd moves',
      story: 'Black fianchettoes. Take the centre with d4 and develop with Nc3.',
      moves: [
        'e4', 'Nc6', 'Nf3',
        {
          san: 'g6',
          why: 'Black fianchettoes the f8 bishop.',
        },
        {
          san: 'd4',
          why: 'Take the centre with both pawns.',
          arrows: ['d4e5', 'd4c5'],
        },
        {
          san: 'Bg7',
          why: 'The bishop comes to g7, aiming at d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop: the knight guards e4.',
          arrows: ['c3e4'],
        },
      ],
      plan: 'Be3 and Qd2, or d5 to kick the c6 knight. Stockfish about +0.85.',
    },
    {
      id: 'wn-b6-bb7',
      name: '2…b6 3.d4 Bb7 4.d5',
      group: 'Other 2nd moves',
      story: 'Black prepares …Bb7. Take the centre, then d5 kicks the knight and blocks the bishop.',
      moves: [
        'e4', 'Nc6', 'Nf3',
        {
          san: 'b6',
          why: 'Black prepares …Bb7.',
        },
        {
          san: 'd4',
          why: 'Build the centre before the bishop reaches b7.',
          arrows: ['d4e5', 'd4c5'],
        },
        {
          san: 'Bb7',
          why: 'The bishop comes to b7, behind its own c6 knight.',
          arrows: ['b7c6'],
        },
        {
          san: 'd5',
          why: 'Kick the knight: the d5 pawn also blocks the b7 bishop.',
          arrows: ['d5c6:r'],
          avoid: [
            {
              san: 'Bd3',
              why: '4.Bd3? Nb4 hits your bishop, and it has to move again (Stockfish about +0.75 against +1.9).',
            },
          ],
        },
      ],
      plan: 'After …Nb8, Nc3 and Bc4 or Bg5: Black has lost time with the knight. Stockfish about +2.0.',
    },
    {
      id: 'wn-b6-e6',
      name: '2…b6 3.d4 e6 4.d5',
      group: 'Other 2nd moves',
      story: 'Black plays …e6 before …Bb7. d5 kicks the knight at once.',
      moves: [
        'e4', 'Nc6', 'Nf3', 'b6', 'd4',
        {
          san: 'e6',
          why: 'Black plays …e6 before …Bb7.',
        },
        {
          san: 'd5',
          why: 'Kick the knight before Black can support it.',
          arrows: ['d5c6:r'],
        },
      ],
      plan: 'After …Nce7, Nc3 and Bd3; after …exd5, exd5 and the knight has to move again. Stockfish about +1.6.',
    },
    {
      id: 'wn-a6',
      name: '2…a6 3.d4',
      group: 'Other 2nd moves',
      story: 'Black plays a waiting move. Take the centre.',
      moves: [
        'e4', 'Nc6', 'Nf3',
        {
          san: 'a6',
          why: 'Black plays …a6, waiting to see where your pieces go.',
        },
        {
          san: 'd4',
          why: 'Take the centre with a second pawn while Black waits.',
          arrows: ['d4e5', 'd4c5'],
        },
      ],
      plan:
        'After …d5, exd5 Qxd5 and c4 or Nc3 hit the queen. After …d6 or …e6, Nc3 and develop. Stockfish about +0.9.',
    },
  ],
};
