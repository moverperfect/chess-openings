import type { Repertoire } from './types';
import { whiteOwenMeta } from './white-owen.meta';

export const whiteOwenRepertoire: Repertoire = {
  ...whiteOwenMeta,
  intro:
    'Against 1…b6 you take the centre with 2.d4 and, after 2…Bb7, guard e4 with 3.Bd3. Black\'s bishop on b7 aims at e4 until a pawn on d5 blocks it, so before each move count e4\'s attackers and your guards. ' +
    'After 3…e6 you play 4.Nf3, and against 4…c5, 5.c3 backs up d4. 4…Nf6 is a position from your French repertoire, where 5.Qe2 adds a second guard to e4. Against …Nc6, c3 keeps the knight off b4, where it would swap off your d3 bishop. ' +
    'Against 3…Nf6, Qe2 guards e4 at once. Against 3…f5, take the pawn: …Bxg2 runs into Qh5+ and a trap. Against 3…c5, d5 shuts the b7 bishop out.',
  principles: [
    {
      title: 'Count the guards on e4',
      body: 'The b7 bishop hits e4, and …Nf6 or …f5 can add a second attacker. …d5 hits e4 too, but it blocks the b7 bishop. The d3 bishop is its first guard; Qe2, Nc3 or Nbd2 adds a second. If e4 has two attackers and one guard, a quiet move like castling can drop it to …Nxe4.',
    },
    {
      title: 'Keep the d3 bishop',
      body: 'Your bishop on d3 guards e4, and once the e-pawn moves on it points at h7. A knight on b4 can swap it off, so after …Nc6 play c3 before castling.',
    },
    {
      title: 'Push e5 when …d5 or …Nf6 hits e4',
      body: 'When e4 is hit by a knight or a pawn, e5 often answers both: the knight is kicked, and after …d5 the b7 bishop runs into its own pawn. Check first that the push does not drop a pawn: if g2 is loose, …Bxg2 may win more than the knight is worth.',
    },
    {
      title: 'Take space with c4 or c3',
      body: 'With e4 and d4 standing, c4 and Nc3 give you a grip on d5 and the centre. Guard e4 first: if a knight on f6 and the b7 bishop both hit it and only the d3 bishop guards it, c4 lets Black take it. Against …c5, c3 backs up d4; against an early …c5 before …e6, d5 shuts the b7 bishop out.',
    },
  ],
  lines: [
    // ─────────────────────────────── 3...e6 4.Nf3
    {
      id: 'wo-main',
      name: '3…e6 4.Nf3 c5 5.c3: the main line',
      group: '3…e6 4.Nf3',
      story:
        'Black plays …e6 and …c5, hitting d4. You guard e4 with Bd3, develop with Nf3, and back up d4 with c3.',
      moves: [
        ...whiteOwenMeta.trunk,
        {
          san: 'd4',
          why: 'Take the centre with a second pawn.',
          arrows: ['d4e5', 'd4c5'],
        },
        {
          san: 'Bb7',
          why: 'Black puts the bishop on the long diagonal, aiming at e4.',
          arrows: ['b7e4:r'],
        },
        {
          san: 'Bd3',
          why: 'Guard e4 with the bishop.',
          arrows: ['d3e4'],
          detail: '3.Nc3 is just as good (Stockfish about +0.85 for both), but Bd3 keeps your c-pawn free for c3 or c4.',
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop, keeping …c5 and …Nf6 for later.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight: castling comes next.',
          arrows: ['f3d4', 'f3e5'],
          detail:
            '4…Nf6 now gives a position from your French repertoire, 1.e4 e6 2.d4 b6 3.Bd3 Bb7 4.Nf3 Nf6, where 5.Qe2 guards e4 a second time.',
        },
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'Back up d4 with a pawn: after …cxd4, cxd4 keeps your centre.',
          arrows: ['c3d4'],
          detail: '5.d5 is Stockfish\'s top move (about +0.95 against +0.85), but after …exd5 exd5 Bxd5 it gives a pawn for quick development. c3 is the calm choice.',
        },
      ],
      plan:
        'After …Nf6, Qe2 guards e4, and when …d5 hits it again, e5. After …cxd4 cxd4, play Nc3 before castling: e4 needs the extra guard. Stockfish about +0.95.',
    },
    {
      id: 'wo-nf6',
      name: '3…e6 4.Nf3 Nf6 5.Qe2: into the French',
      group: '3…e6 4.Nf3',
      story: 'Black hits e4 a second time. Qe2 adds a second guard: this is a position from your French repertoire.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'Nf6',
          why: 'Black hits e4 a second time with the knight.',
          arrows: ['f6e4:r', 'b7e4:r'],
        },
        {
          san: 'Qe2',
          why: 'Guard e4 a second time: your French repertoire takes over here.',
          arrows: ['e2e4'],
          detail: '5.e5 is a little stronger (Stockfish about +1.1 against +0.95), but Qe2 keeps you in the lines your French repertoire already plays.',
        },
      ],
      plan:
        'This is your French line 2…b6 3.Bd3 Bb7 4.Nf3 Nf6 5.Qe2. After …d5, push e5: the knight is hit, and the b7 bishop runs into its own d5 pawn. Stockfish about +1.0.',
    },
    {
      id: 'wo-h6',
      name: '3…e6 4.Nf3 h6 5.O-O',
      group: '3…e6 4.Nf3',
      story: 'Black keeps your pieces off g5 with …h6. Castle and take space.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'h6',
          why: 'Black spends a move keeping your knight and bishop off g5.',
        },
        {
          san: 'O-O',
          why: 'Castle: there is no hurry in this position.',
          detail: '5.Qe2 is a touch stronger (Stockfish about +1.25 against +1.15).',
        },
      ],
      plan: 'Guard e4 before taking space: against …Nf6, e5 or Qe2, then c4 and Nc3. c4 while e4 has only one guard drops it to …Nxe4. Stockfish about +1.25.',
    },
    {
      id: 'wo-d5-bxd5',
      name: '3…e6 4.Nf3 d5 5.exd5 Bxd5 6.c4',
      group: '3…e6 4.Nf3',
      story: 'Black hits e4 with the d-pawn. Swap on d5, and kick the bishop with c4.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Swap on d5: Black has to choose how to take back.',
          detail: '5.e5 gives a French Advance, but here it is a little weaker (Stockfish about +0.85 against +1.15).',
        },
        {
          san: 'Bxd5',
          why: 'Black takes back with the bishop.',
        },
        {
          san: 'c4',
          why: 'Kick the bishop and take the centre.',
          arrows: ['c4d5:r'],
        },
      ],
      plan: 'After …Bb7, Nc3 and castle. Your c4 and d4 pawns give you space, and the d3 bishop points at h7. Stockfish about +1.15.',
    },
    {
      id: 'wo-d5-exd5',
      name: '3…e6 4.Nf3 d5 5.exd5 exd5 6.O-O',
      group: '3…e6 4.Nf3',
      story: 'Black takes back with the pawn, and the e-file opens. Castle: Black\'s king is still in the middle.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3', 'd5', 'exd5',
        {
          san: 'exd5',
          why: 'Black takes back with the e-pawn.',
        },
        {
          san: 'O-O',
          why: 'Castle: Black\'s king is still in the middle and the e-file is open.',
          detail: '6.Qe2+ is also strong (Stockfish about +1.55 against +1.65).',
          avoid: [
            {
              san: 'c3',
              why: '6.c3?! Nf6 7.O-O Be7: Black has caught up with development (Stockfish about +0.65 against +1.65).',
            },
          ],
        },
      ],
      plan:
        'Re1 and Qe2 aim down the open e-file at Black\'s king, and Bb5 can pin a knight on c6. Stockfish about +1.65.',
    },
    {
      id: 'wo-d5-qxd5',
      name: '3…e6 4.Nf3 d5 5.exd5 Qxd5 6.c4',
      group: '3…e6 4.Nf3',
      story: 'Black takes back with the queen. Hit it with c4 and develop with gain.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3', 'd5', 'exd5',
        {
          san: 'Qxd5',
          why: 'Black takes back with the queen.',
        },
        {
          san: 'c4',
          why: 'Hit the queen and take space.',
          arrows: ['c4d5:r'],
        },
      ],
      plan: 'After the queen moves, Nc3 and castle: Black is behind in development. Stockfish about +1.15.',
    },
    {
      id: 'wo-d6',
      name: '3…e6 4.Nf3 d6 5.O-O',
      group: '3…e6 4.Nf3',
      story: 'Black keeps a small centre with …d6 and …e6. Castle, then take space.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'd6',
          why: 'Black keeps a small centre with …d6 and …e6.',
        },
        {
          san: 'O-O',
          why: 'Castle: Black\'s set-up is solid but slow.',
        },
      ],
      plan:
        'When …Nf6 hits e4, guard it with Qe2 or Re1 before playing c4: c4 too early lets Black take on e4. Then c4 and Nc3 take space. Stockfish about +0.95.',
    },
    {
      id: 'wo-ne7',
      name: '3…e6 4.Nf3 Ne7 5.c4',
      group: '3…e6 4.Nf3',
      story: 'Black develops the knight to e7, heading for g6. Take space with c4 and Nc3.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'Ne7',
          why: 'Black develops the knight to e7, heading for g6 or f5.',
        },
        {
          san: 'c4',
          why: 'Take space with the c-pawn.',
          arrows: ['c4d5'],
          detail: '5.O-O is natural but a little weaker here (Stockfish about +0.85 against +1.15).',
        },
      ],
      plan: 'Against …Ng6, h4 at once: h5 will chase the knight. Otherwise Nc3 and castle. Stockfish about +1.3.',
    },
    {
      id: 'wo-g6',
      name: '3…e6 4.Nf3 g6 5.c4',
      group: '3…e6 4.Nf3',
      story: 'Black fianchettoes the other bishop as well. Take space with c4 before castling.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'g6',
          why: 'Black fianchettoes the other bishop too.',
        },
        {
          san: 'c4',
          why: 'Gain space with c4 while Black spends time on the fianchetto.',
          arrows: ['c4d5'],
          detail: 'Castling first is natural but a little slower (Stockfish about +0.9 against +1.2).',
        },
      ],
      plan: 'Nc3, then Bg5 or Be3, and castle. Both Black bishops aim at your centre, so keep e4 and d4 guarded. Stockfish about +1.2.',
    },
    {
      id: 'wo-nc6',
      name: '3…e6 4.Nf3 Nc6 5.c3',
      group: '3…e6 4.Nf3',
      story: 'Black develops the knight, eyeing b4. c3 keeps it off b4, so your d3 bishop is safe.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'Nc6',
          why: 'Black develops the knight, eyeing b4 and d4.',
          arrows: ['c6b4:r', 'c6d4:r'],
        },
        {
          san: 'c3',
          why: 'Take b4 from the knight, so it can\'t swap off your d3 bishop.',
          arrows: ['c3b4'],
          avoid: [
            {
              san: 'O-O',
              why: '5.O-O? Nb4 6.Nc3 Nxd3 7.Qxd3: Black has swapped off your light-squared bishop, e4\'s best guard (Stockfish about +0.3 against +1.05).',
            },
          ],
        },
      ],
      plan:
        'Castle and Qe2 or Nbd2. If …d5, e5 gives a French Advance in which the b7 bishop bites on its own d5 pawn. Stockfish about +1.15.',
    },
    {
      id: 'wo-be7',
      name: '3…e6 4.Nf3 Be7 5.c4',
      group: '3…e6 4.Nf3',
      story: 'Black develops the bishop to e7. Take space with c4, then Nc3 and Qe2.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'Be7',
          why: 'Black develops the bishop and gets ready to castle.',
        },
        {
          san: 'c4',
          why: 'Take space: c4 and Nc3 give you a grip on d5.',
          arrows: ['c4d5'],
          detail: '5.O-O is natural but a little passive here (Stockfish about +1.0 against +1.3).',
        },
      ],
      plan: 'Nc3, Qe2 and castle. Stockfish about +1.35.',
    },
    {
      id: 'wo-qe7',
      name: '3…e6 4.Nf3 Qe7 5.O-O',
      group: '3…e6 4.Nf3',
      story: 'Black brings the queen to e7 early. Castle: the queen does nothing against e4.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'Qe7',
          why: 'Black brings the queen to e7, a rare set-up.',
        },
        {
          san: 'O-O',
          why: 'Castle: Black\'s queen move does nothing against your centre.',
        },
      ],
      plan: 'Re1 and a4 or c4 take space, and the queen on e7 gets in the way of Black\'s pieces. Stockfish about +1.85.',
    },
    {
      id: 'wo-bb4',
      name: '3…e6 4.Nf3 Bb4+ 5.c3',
      group: '3…e6 4.Nf3',
      story: 'Black checks with the bishop. Block with c3: the bishop is hit and has to move again.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'Bb4+',
          why: 'Black checks with the bishop.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'c3',
          why: 'Block with the pawn: the bishop is hit, and c3 backs up d4.',
          arrows: ['c3b4:r', 'c3d4'],
          avoid: [
            {
              san: 'Bd2',
              why: '5.Bd2?! Bxd2+ 6.Nbxd2 swaps off one of your bishops and eases Black\'s game (Stockfish about +0.75 against +1.35).',
            },
          ],
        },
      ],
      plan: 'After …Be7, castle and Qe2: Black has lost a move with the bishop. Stockfish about +1.4.',
    },
    {
      id: 'wo-a6',
      name: '3…e6 4.Nf3 a6 5.O-O',
      group: '3…e6 4.Nf3',
      story: 'Black plays …a6, keeping …b5 in reserve. Castle and develop.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'e6', 'Nf3',
        {
          san: 'a6',
          why: 'Black plays …a6, keeping …b5 in reserve.',
        },
        {
          san: 'O-O',
          why: 'Castle and keep developing.',
        },
      ],
      plan:
        'Re1 or Qe2, then c4 and Nc3. If Black fianchettoes with …g6 and …Bg7, e5 can shut out the g7 bishop. Stockfish about +1.15.',
    },

    // ─────────────────────────────── 3...Nf6 4.Qe2
    {
      id: 'wo-nf6-e6',
      name: '3…Nf6 4.Qe2 e6 5.Nf3: into the French',
      group: '3…Nf6 4.Qe2',
      story: 'Black hits e4 with the knight at once. Qe2 guards it, and after …e6 and Nf3 you are in your French repertoire.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'Nf6',
          why: 'Black hits e4 with the knight as well as the bishop.',
          arrows: ['f6e4:r', 'b7e4:r'],
        },
        {
          san: 'Qe2',
          why: 'Guard e4 a second time with the queen.',
          arrows: ['e2e4'],
          detail: 'Count e4: the bishop and knight attack it, and the d3 bishop was its only guard. Nc3 or Nd2 also guard it (Stockfish about +0.8 against +1.0).',
          avoid: [
            {
              san: 'Nf3',
              why: '4.Nf3? Nxe4: e4 had two attackers and one guard, and Black has won a pawn (Stockfish about −0.5 against +1.0).',
            },
          ],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight: this is a position from your French repertoire.',
          arrows: ['f3d4', 'f3e5'],
        },
      ],
      plan:
        'This is your French line 2…b6 3.Bd3 Bb7 4.Nf3 Nf6 5.Qe2. After …d5, push e5 and the b7 bishop bites on its own pawn. Stockfish about +1.0.',
    },
    {
      id: 'wo-nf6-d6',
      name: '3…Nf6 4.Qe2 d6 5.Nf3',
      group: '3…Nf6 4.Qe2',
      story: 'Black plays …d6, keeping e5 covered. Develop with Nf3 and castle.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'Nf6', 'Qe2',
        {
          san: 'd6',
          why: 'Black plays …d6, keeping e5 covered.',
          arrows: ['d6e5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight towards the kingside, ready to castle.',
          detail: '5.f4 is Stockfish\'s choice (about +1.35 against +1.2), but it loosens your king.',
          avoid: [
            {
              san: 'Nc3',
              why: '5.Nc3?! e5 lets Black hit d4 at once (Stockfish about +0.8 against +1.35).',
            },
          ],
        },
      ],
      plan: 'Castle and c4. Stockfish about +1.25.',
    },
    {
      id: 'wo-nf6-nc6',
      name: '3…Nf6 4.Qe2 Nc6 5.c3',
      group: '3…Nf6 4.Qe2',
      story: 'Black brings the other knight out, heading for b4. c3 shuts it out.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'Nf6', 'Qe2',
        {
          san: 'Nc6',
          why: 'Black develops the knight towards b4 and d4.',
          arrows: ['c6b4:r', 'c6d4:r'],
        },
        {
          san: 'c3',
          why: 'Take b4 from the knight and back up d4.',
          arrows: ['c3b4', 'c3d4'],
          avoid: [
            {
              san: 'Nf3',
              why: '5.Nf3? Nb4 6.Nc3 Nxd3+: your d3 bishop, e4\'s guard, is swapped off (Stockfish about +0.1 against +1.1).',
            },
            {
              san: 'e5',
              why: '5.e5? Nxd4 6.Qe3 Ne6 7.exf6 Bxg2: Black wins back the piece with interest (Stockfish about −0.2 against +1.1).',
            },
          ],
        },
      ],
      plan: 'Nf3, castle and Nbd2. If …e5, d5 drives the knight back. Stockfish about +1.0.',
    },
    {
      id: 'wo-nf6-g6',
      name: '3…Nf6 4.Qe2 g6 5.Nf3',
      group: '3…Nf6 4.Qe2',
      story: 'Black fianchettoes. Develop with Nf3 and castle, and don\'t push e5 while g2 is loose.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'Nf6', 'Qe2',
        {
          san: 'g6',
          why: 'Black fianchettoes the f8 bishop.',
        },
        {
          san: 'Nf3',
          why: 'Develop and castle: no pawn pushes while g2 is loose.',
          avoid: [
            {
              san: 'e5',
              why: '5.e5? Bxg2 6.exf6 Bxh1: Black takes your rook (Stockfish about −1.85 against +1.25).',
            },
          ],
        },
      ],
      plan: 'Castle and c3; keep e4 guarded while Black\'s knight is on f6. Stockfish about +1.25.',
    },
    {
      id: 'wo-nf6-d5',
      name: '3…Nf6 4.Qe2 d5 5.e5',
      group: '3…Nf6 4.Qe2',
      story: 'Black hits e4 with the d-pawn, but shuts in the b7 bishop. Push e5: the knight has nowhere good to go.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'Nf6', 'Qe2',
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn, which also blocks the b7 bishop.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push: the f6 knight is hit and has no good square.',
          arrows: ['e5f6:r'],
        },
      ],
      plan:
        'After …Ne4, f3 traps the knight: every square it could go to is covered. After …Nfd7 or …Ng8, e6 hits f7 and cramps Black badly. Stockfish about +4.2.',
    },

    // ─────────────────────────────── 3...g6 and 3...d6
    {
      id: 'wo-3g6',
      name: '3…g6 4.Nf3 Bg7 5.O-O',
      group: '3…g6 and 3…d6',
      story: 'Black fianchettoes both bishops. Develop with Nf3 and castle, keeping e4 and d4 guarded.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'g6',
          why: 'Black fianchettoes the other bishop as well: a double fianchetto.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight; the bishop can stay on d3.',
          arrows: ['f3d4'],
        },
        {
          san: 'Bg7',
          why: 'The bishop comes to g7, aiming at d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle into safety.',
          detail: '5.h4 and 5.Nc3 are a little stronger (Stockfish about +0.9 against +0.75), but castling keeps it simple.',
        },
      ],
      plan: 'c3 or c4, Nbd2 or Nc3, and Re1. Both Black bishops aim at your centre, so keep e4 and d4 guarded. Stockfish about +0.85.',
    },
    {
      id: 'wo-3d6-nd7',
      name: '3…d6 4.Nf3 Nd7 5.O-O',
      group: '3…g6 and 3…d6',
      story: 'Black plays …d6 and …Nd7, getting ready for …e5. Develop with Nf3 and castle.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'd6',
          why: 'Black sets up a small centre with …d6.',
        },
        {
          san: 'Nf3',
          why: 'Develop and castle next.',
          arrows: ['f3d4', 'f3e5'],
        },
        {
          san: 'Nd7',
          why: 'Black develops the knight to d7, ready for …e5 or …Ngf6.',
        },
        {
          san: 'O-O',
          why: 'Castle: you have the space, Black has to find room.',
        },
      ],
      plan: 'When …Ngf6 hits e4, guard it with Qe2 or Re1 first: c4 too early drops e4 to …Nxe4. Then c4 and Nc3 take space. Stockfish about +0.85.',
    },
    {
      id: 'wo-3d6-e6',
      name: '3…d6 4.Nf3 e6 5.O-O',
      group: '3…g6 and 3…d6',
      story: 'Black adds …e6: the same position as 3…e6 4.Nf3 d6. Castle.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'd6', 'Nf3',
        {
          san: 'e6',
          why: 'Black adds …e6: a small centre with pawns on d6 and e6.',
        },
        'O-O',
      ],
      plan: 'The same position as 3…e6 4.Nf3 d6 5.O-O: guard e4 with Qe2 or Re1 when …Nf6 comes, then take space with c4 and Nc3. Stockfish about +0.95.',
    },
    {
      id: 'wo-3d6-nf6',
      name: '3…d6 4.Nf3 Nf6 5.e5',
      group: '3…g6 and 3…d6',
      story: 'Black hits e4 twice with the bishop and the knight. Don\'t castle: push e5 and chase the knight.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'd6', 'Nf3',
        {
          san: 'Nf6',
          why: 'Black hits e4 a second time.',
          arrows: ['f6e4:r', 'b7e4:r'],
        },
        {
          san: 'e5',
          why: 'Push e5: the knight is hit, and e4 is no longer a target.',
          arrows: ['e5f6:r'],
          avoid: [
            {
              san: 'O-O',
              why: '5.O-O? Nxe4 6.Bxe4 Bxe4: e4 had two attackers and one guard, and Black has won a pawn (Stockfish about −0.05 against +2.0).',
            },
          ],
        },
      ],
      plan:
        'After …dxe5 dxe5 the knight has to move. If it goes to e4, e6 hits f7 and cramps Black; Bf4 and Nbd2 follow. Stockfish about +2.25.',
    },
    {
      id: 'wo-3d6-g6',
      name: '3…d6 4.Nf3 g6 5.O-O',
      group: '3…g6 and 3…d6',
      story: 'Black fianchettoes after …d6. Castle, then take space.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'd6', 'Nf3',
        {
          san: 'g6',
          why: 'Black fianchettoes behind the d6 pawn.',
        },
        {
          san: 'O-O',
          why: 'Castle before taking space.',
          detail: '5.h4 and 5.Qe2 are a little stronger (Stockfish about +1.0 against +0.85), but castling is simpler.',
        },
      ],
      plan: 'c4 and Nc3; keep e4 guarded when …Nf6 comes. Stockfish about +0.85.',
    },

    // ─────────────────────────────── Other 3rd moves
    {
      id: 'wo-3d5',
      name: '3…d5 4.e5 e6 5.Nf3',
      group: 'Other 3rd moves',
      story: 'Black hits e4 with the d-pawn. Push past with e5: the b7 bishop now bites on its own d5 pawn.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn straight away.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push past: the b7 bishop runs into its own d5 pawn.',
          arrows: ['b7d5:r'],
          detail: '4.exd5 is just as good (Stockfish about +0.95 for both). After e5 you have a French Advance structure in which Black\'s b7 bishop is blocked.',
        },
        {
          san: 'e6',
          why: 'Black backs up d5: a French structure.',
          arrows: ['e6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4.',
          arrows: ['f3d4'],
          detail: '5.c3 is a touch stronger (Stockfish about +1.15 against +0.9).',
        },
      ],
      plan: 'c3, Qe2 and castle, holding d4 as in your French repertoire. Stockfish about +0.9.',
    },
    {
      id: 'wo-3f5-bg7',
      name: '3…f5? 4.exf5 Bxg2 5.Qh5+ g6 6.fxg6 Bg7 7.gxh7+ Kf8 8.Nf3',
      group: 'Other 3rd moves',
      story:
        'Black hits e4 with the f-pawn and grabs g2. Qh5+ and the g-pawn turn the tables: Black\'s king is stuck on f8, and your h7 pawn is a monster.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'f5',
          why: 'Black hits e4 with the f-pawn, but opens the h5–e8 diagonal to the king.',
          arrows: ['f5e4:r', 'h5e8:b'],
        },
        {
          san: 'exf5',
          why: 'Take the pawn: if the bishop takes g2, Qh5+ is waiting.',
          arrows: ['d1h5:b'],
        },
        {
          san: 'Bxg2',
          why: 'Black grabs g2 and hits your h1 rook.',
          arrows: ['g2h1:r'],
        },
        {
          san: 'Qh5+',
          why: 'Check: Black\'s only answer is …g6.',
          arrows: ['h5e8:r'],
        },
        {
          san: 'g6',
          why: 'Forced: the g-pawn blocks the check.',
        },
        {
          san: 'fxg6',
          why: 'Take on g6: the pawn will take on h7 or go to g7 with a discovered check from the queen.',
          arrows: ['g6h7:r', 'e8:r'],
        },
        {
          san: 'Bg7',
          why: 'Black develops the bishop, guarding h8.',
          arrows: ['g7h8'],
        },
        {
          san: 'gxh7+',
          why: 'Take on h7 with a discovered check from the queen.',
          arrows: ['g6h7', 'h5e8:r'],
        },
        {
          san: 'Kf8',
          why: 'Forced: the king steps to f8.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and get ready for Rg1 down the open g-file.',
          arrows: ['h1g1:b'],
          detail: 'If …Bxh1, Ne5 threatens Qf7 mate.',
          avoid: [
            {
              san: 'hxg8=Q+',
              why: '8.hxg8=Q+? Kxg8 gives back the pawn that was holding Black\'s king in a cage (Stockfish about +1.3 against +5 or more).',
            },
          ],
        },
      ],
      plan:
        'After …Bxh1, Ne5 threatens Qf7 mate. After …Nf6, Qg6 keeps up the pressure, and Rg1 comes down the g-file even after …Bxf3. Black\'s king is stuck and your h7 pawn ties Black down. Stockfish about +5.',
    },
    {
      id: 'wo-3f5-nf6',
      name: '3…f5? 4.exf5 Bxg2 5.Qh5+ g6 6.fxg6 Nf6?? 7.gxh7+: mate next',
      group: 'Other 3rd moves',
      story: 'Black hits your queen with …Nf6. Take on h7 with a discovered check: after …Nxh5, Bg6 is mate.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3', 'f5', 'exf5', 'Bxg2', 'Qh5+', 'g6', 'fxg6',
        {
          san: 'Nf6',
          why: 'Black hits your queen with the knight.',
          arrows: ['f6h5:r'],
        },
        {
          san: 'gxh7+',
          why: 'Leave the queen: the pawn takes h7 with a discovered check.',
          arrows: ['g6h7', 'h5e8:r'],
          detail: 'Black has to take the queen, and then Bg6 is mate: the bishop checks along g6–e8, and Black\'s own pieces block every square around the king.',
        },
      ],
      plan: '…Nxh5 is forced, and Bg6 is mate.',
    },
    {
      id: 'wo-3nc6',
      name: '3…Nc6 4.c3',
      group: 'Other 3rd moves',
      story: 'Black develops the knight, aiming at b4 and your d3 bishop. c3 keeps it out.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'Nc6',
          why: 'Black develops the knight, aiming at b4 and d4.',
          arrows: ['c6b4:r', 'c6d4:r'],
        },
        {
          san: 'c3',
          why: 'Shut the knight out of b4, where it would hit your d3 bishop.',
          arrows: ['c3b4', 'c3d4'],
          avoid: [
            {
              san: 'Nf3',
              why: '4.Nf3?! Nb4 chases your bishop off d3, its best square (Stockfish about +0.75 against +1.1).',
            },
          ],
        },
      ],
      plan: 'If …e5, d5 drives the knight back. Then Ne2 or Nf3, and castle. Stockfish about +1.45.',
    },
    {
      id: 'wo-3a6',
      name: '3…a6 4.Qe2',
      group: 'Other 3rd moves',
      story: 'Black plays a waiting move. Qe2 guards e4 before a knight can hit it.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'a6',
          why: 'Black plays …a6, a waiting move.',
        },
        {
          san: 'Qe2',
          why: 'Guard e4 in advance, before a knight reaches f6.',
          arrows: ['e2e4'],
          detail: '4.Nf3 is natural but a little weaker here (Stockfish about +1.2 against +1.6).',
        },
      ],
      plan: 'Nf3 and castle, or f4 for more space, then c4. Stockfish about +1.3.',
    },
    {
      id: 'wo-3c5',
      name: '3…c5 4.d5',
      group: 'Other 3rd moves',
      story: 'Black hits d4 before playing …e6. Push past with d5: the b7 bishop is shut out.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'c5',
          why: 'Black strikes at d4 with the c-pawn before …e6.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'd5',
          why: 'Push past: the pawn on d5 blocks the b7 bishop and gains space.',
          arrows: ['b7d5:r'],
          avoid: [
            {
              san: 'c3',
              why: '4.c3?! reaches the 2…b6 position from your Sicilian 2.c3 repertoire, but here d5 is much stronger (Stockfish about +0.7 against +1.55).',
            },
          ],
        },
      ],
      plan:
        'c4, Nc3 and Nf3, or f4: a big centre, and the b7 bishop bites on your d5 pawn. Stockfish about +2.0.',
    },
    {
      id: 'wo-3h6',
      name: '3…h6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black spends a move on …h6. Develop.',
      moves: [
        'e4', 'b6', 'd4', 'Bb7', 'Bd3',
        {
          san: 'h6',
          why: 'Black spends a move on …h6.',
        },
        {
          san: 'Nf3',
          why: 'Bring the king\'s knight out: …h6 has cost Black a move.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'Castle, then c4 and Nc3, keeping e4 guarded when …Nf6 comes. Black\'s …h6 cost a move. Stockfish about +1.5.',
    },

    // ─────────────────────────────── Other 2nd moves
    {
      id: 'wo-2e6',
      name: '2…e6 3.Bd3: into the French',
      group: 'Other 2nd moves',
      story: 'Black plays …e6 before …Bb7. Bd3 guards e4, as in your French repertoire.',
      moves: [
        'e4', 'b6', 'd4',
        {
          san: 'e6',
          why: 'Black plays …e6 first: a French with …b6.',
        },
        {
          san: 'Bd3',
          why: 'Guard e4 before the bishop reaches b7, as in your French repertoire.',
          arrows: ['d3e4'],
        },
      ],
      plan: 'This is your French line 1.e4 e6 2.d4 b6 3.Bd3. After …Bb7, Nf3 joins the 3…e6 line. Stockfish about +1.05.',
    },
    {
      id: 'wo-2ba6',
      name: '2…Ba6 3.Bxa6 Nxa6 4.Nf3',
      group: 'Other 2nd moves',
      story: 'Black offers to swap the light-squared bishops at once. Take: Black\'s knight lands on the rim.',
      moves: [
        'e4', 'b6', 'd4',
        {
          san: 'Ba6',
          why: 'Black offers to swap light-squared bishops at once.',
          arrows: ['a6f1:r'],
        },
        {
          san: 'Bxa6',
          why: 'Take: Black\'s knight has to take back on the edge of the board.',
        },
        {
          san: 'Nxa6',
          why: 'Black takes back with the knight.',
        },
        {
          san: 'Nf3',
          why: 'Develop: the a6 knight is a long way from the centre.',
          detail: '4.Qe2 hits the knight and is about as good (Stockfish about +1.8 against +1.9).',
        },
      ],
      plan: 'Castle, c4 and Nc3. Black\'s knight needs two moves to get back into play. Stockfish about +2.2.',
    },
    {
      id: 'wo-2g6',
      name: '2…g6 3.Nf3',
      group: 'Other 2nd moves',
      story: 'Black fianchettoes before …Bb7. Develop with Nf3.',
      moves: [
        'e4', 'b6', 'd4',
        {
          san: 'g6',
          why: 'Black fianchettoes the f8 bishop before …Bb7.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight before choosing a square for the bishop.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'After …Bb7, Bd3 joins your 3…g6 line. After …Bg7, Nc3 first, and keep e4 guarded. Stockfish about +1.25.',
    },
  ],
};
