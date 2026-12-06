import type { Repertoire } from './types';
import { blackScotchMeta } from './black-scotch.meta';

export const blackScotchRepertoire: Repertoire = {
  ...blackScotchMeta,
  intro:
    'Against 3.d4, take the pawn. After 4.Nxd4, develop with …Nf6 and hit e4 at once. If White swaps on c6, take back with the b-pawn and strike with …d5; if White pushes e5 instead (the Mieses), pin the pawn with …Qe7 and bring your knight to d5. ' +
    'If White guards e4 with 5.Nc3, you are in the Scotch Four Knights: pin with …Bb4. Your Four Knights repertoire covers 6.Nxc6, and the other 6th moves are answered here. ' +
    'Against the Scotch Gambit, 4…Bc5 leads into your Italian, and against the Göring, 4…d5 gives the pawn back for free development.',
  principles: [
    {
      title: 'Hit e4 with …Nf6',
      body: 'After 4.Nxd4, …Nf6 attacks e4, which nothing guards. White usually swaps on c6, guards the pawn or pins your knight. When White leaves e4 unguarded, as after 5.Bc4 or 5.Nxc6 bxc6 6.Bc4, take it, unless Bg5 pins your knight: then ask with …h6 first.',
    },
    {
      title: 'Take back towards the centre',
      body: 'Against Nxc6, recapture with the b-pawn. The c6 pawn backs up …d5, and the half-open b-file gives your rook a target on b2.',
    },
    {
      title: 'Against the Mieses, aim at e5',
      body: 'After 6.e5 Qe7 7.Qe2 Nd5 8.c4, …Ba6 pins the c4 pawn to White\'s queen, so your knight stays on d5. Then …g6 and …Bg7: bishop and queen both hit the e5 pawn.',
    },
    {
      title: 'Ask the bishop with …h6',
      body: 'When White pins your f6 knight with Bg5, ask at once with …h6. With no knight on c3 to guard e4, Bh4 runs into …g5 and …Nxe4, which wins the pawn; if the bishop takes on f6, you get the bishop pair.',
    },
    {
      title: 'Head for lines you know',
      body: '5.Nc3 Bb4 is your Scotch Four Knights, and 4.Bc4 Bc5 is your Italian with 4.d4 exd4. Learn where the lines meet and you have less to remember.',
    },
  ],
  lines: [
    // ─────────────────────────────── 5.Nxc6 bxc6 6.e5: the Mieses
    {
      id: 'sc-mieses-bb2',
      name: '6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6 9.b3 g6 10.Bb2 Bg7',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story:
        'White swaps on c6 and kicks your knight with e5. Pin the pawn with …Qe7, put the knight on d5, pin c4 with …Ba6, then fianchetto: bishop and queen both hit e5.',
      moves: [
        ...blackScotchMeta.trunk,
        {
          san: 'exd4',
          why: 'Take the pawn: holding e5 with …d6 would leave you cramped.',
          arrows: ['e5d4'],
          detail: 'Besides 4.Nxd4, the Scotch Gambit (4.Bc4) and the Göring (4.c3), White sometimes tries 4.Ng5: …Be7 hits the knight at once.',
        },
        {
          san: 'Nxd4',
          why: 'White takes back with the knight, which now stands in the centre.',
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4, which nothing guards.',
          arrows: ['f6e4:r'],
          detail:
            'This is the Schmidt Variation. White usually guards e4 with 5.Nc3, which is your Four Knights, or swaps knights first with 5.Nxc6.',
          avoid: [
            {
              san: 'Nxd4',
              why: '4…Nxd4?! 5.Qxd4 swaps off your only developed piece and brings White\'s queen to the centre (about +0.7).',
            },
          ],
        },
        {
          san: 'Nxc6',
          why: 'White swaps knights before dealing with the attack on e4.',
        },
        {
          san: 'bxc6',
          why: 'Take back towards the centre: the c6 pawn backs up …d5, and the b-file opens for your rook.',
          arrows: ['c6d5', 'a8b8:b'],
          avoid: [
            {
              san: 'dxc6',
              why: '5…dxc6?! 6.Qxd8+ Kxd8 swaps queens, but your king can no longer castle (about +0.5).',
            },
          ],
        },
        {
          san: 'e5',
          why: 'The Mieses Variation: White kicks your knight at once.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Qe7',
          why: 'Pin the e5 pawn to White\'s king, so it can\'t take your knight, and attack it.',
          arrows: ['e7e5:r'],
          detail:
            'White usually defends e5 with 7.Qe2, which also breaks the pin, and then your knight goes to d5. 6…Nd5 at once is the other common move, but after 7.c4 Nb6 White has more space (about +0.5).',
        },
        {
          san: 'Qe2',
          why: 'White guards e5 and breaks the pin: now the pawn threatens to take on f6.',
          arrows: ['e2e5'],
        },
        {
          san: 'Nd5',
          why: 'Save the knight by putting it in the centre.',
        },
        {
          san: 'c4',
          why: 'White kicks the knight again, this time with a pawn.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Ba6',
          why: 'Pin the c4 pawn to White\'s queen: it can\'t take your knight.',
          arrows: ['a6c4:r'],
          detail:
            'If 9.cxd5??, …Bxe2 wins White\'s queen. With the knight safe on d5, your plan is …g6 and …Bg7 against the e5 pawn. 8…Nb6 is also good, but …Ba6 is the main line.',
        },
        {
          san: 'b3',
          why: 'White props up c4 with a pawn and gets ready for Bb2.',
          arrows: ['b3c4', 'c1b2:b'],
        },
        {
          san: 'g6',
          why: 'Prepare …Bg7, where the bishop will hit e5.',
          arrows: ['f8g7:b'],
          detail: 'The most common move, and Stockfish\'s choice. With your bishop on g7 and later a rook on e8, you pile up on the e5 pawn.',
        },
        {
          san: 'Bb2',
          why: 'White guards e5 with the bishop.',
          arrows: ['b2e5'],
        },
        {
          san: 'Bg7',
          why: 'Finish the fianchetto: bishop and queen hit e5, and you can castle.',
          arrows: ['g7e5:r'],
        },
      ],
      plan:
        'Castle next, then bring a rook to e8 and break with …d6 or …f6 to open lines while White\'s king is still in the centre. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-mieses-b3-f4',
      name: '6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6 9.b3 g6 10.f4 d6',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story: 'White props up e5 with f4. Hit the pawn with …d6 at once, before White\'s pieces come out.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4', 'Ba6', 'b3', 'g6',
        {
          san: 'f4',
          why: 'White props up e5 with the f-pawn instead of the bishop.',
          arrows: ['f4e5'],
        },
        {
          san: 'd6',
          why: 'Hit e5 at once, before White finishes developing.',
          arrows: ['d6e5:r'],
          avoid: [
            {
              san: 'Bg7',
              why: '10…Bg7?! is too slow here: after 11.Qf2 and Ba3, which hits your queen, White is clearly better (about +1.0).',
            },
          ],
        },
      ],
      plan:
        'Against Qf2, drop the knight back to b6 and take on e5 when you can; if Ba3 pins your d6 pawn to the queen, play …f6 first. Against Ba3 at once, …Nxf4 hits the queen and wins material. Stockfish about −0.2: level.',
    },
    {
      id: 'sc-mieses-b3-g3',
      name: '6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6 9.b3 g6 10.g3 Bg7',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story: 'White plays g3 before Bb2. Fianchetto as usual: after Bb2 you reach the main line.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4', 'Ba6', 'b3', 'g6',
        {
          san: 'g3',
          why: 'White gets ready to put the f1 bishop on g2 or h3.',
        },
        {
          san: 'Bg7',
          why: 'Your bishop comes to g7 all the same, aiming at e5.',
          arrows: ['g7e5:r'],
        },
      ],
      plan:
        'Bb2 next gives the 10.Bb2 Bg7 11.g3 position: castle, then …d6 or …f6 against e5. Stockfish about −0.1: level.',
    },
    {
      id: 'sc-mieses-nd2',
      name: '6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6 9.Nd2 g6 10.Nf3 Bg7',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story: 'White guards c4 with Nd2 and brings the knight to f3. Fianchetto as before: bishop and queen hit e5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4', 'Ba6',
        {
          san: 'Nd2',
          why: 'White guards c4 with the knight, which can go on to f3 to defend e5.',
          arrows: ['d2c4', 'd2f3:b'],
        },
        {
          san: 'g6',
          why: 'Same plan as against 9.b3: …Bg7 to hit e5.',
        },
        {
          san: 'Nf3',
          why: 'The knight goes to f3, where it guards e5.',
          arrows: ['f3e5'],
        },
        {
          san: 'Bg7',
          why: 'Bishop to g7: now bishop and queen both attack e5.',
          arrows: ['g7e5:r'],
        },
      ],
      plan:
        'Against Bg5, which hits your queen, block with …f6, challenging e5 at the same time. Otherwise castle and bring a rook to e8. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-mieses-g3',
      name: '6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6 9.g3 g6',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story: 'White starts with g3 to put a bishop on g2, aiming at your knight. Fianchetto your own bishop and castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4', 'Ba6',
        {
          san: 'g3',
          why: 'White plans Bg2, aiming the bishop at your d5 knight.',
          arrows: ['f1g2:b'],
        },
        {
          san: 'g6',
          why: 'Fianchetto your own bishop, aiming at e5.',
        },
      ],
      plan: 'Next …Bg7 and castle. If White plays b3 and Bb2, you are back in the 9.b3 lines. Stockfish about −0.2: level.',
    },
    {
      id: 'sc-mieses-qe4',
      name: '6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6 9.Qe4 Nb6',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story: 'White\'s queen steps out of the pin and hits your knight. Drop it back to b6, where it joins the bishop against c4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4', 'Ba6',
        {
          san: 'Qe4',
          why: 'White steps out of the pin and hits your d5 knight.',
          arrows: ['e4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'Move the knight, attacking c4: bishop and knight both hit it now.',
          arrows: ['b6c4:r', 'a6c4:r'],
          detail: '9…Nf6 10.Qe2 Nd5 repeats the position, if a draw suits you.',
        },
      ],
      plan:
        'Against b3, strike with …d5 while White\'s king is still in the centre. Against Nc3, play …Qe6 and castle queenside. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-mieses-h4',
      name: '6.e5 Qe7 7.Qe2 Nd5 8.h4 d6 9.c4 Nb6 10.exd6 Qxe2+',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story: 'White pushes h4 to bring the rook up. Hit e5 with …d6, and after exd6 swap queens and take back on d6: a level game without queens.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5',
        {
          san: 'h4',
          why: 'White gains space and may bring the rook into play via h3.',
          arrows: ['h1h3:b'],
        },
        {
          san: 'd6',
          why: 'Hit e5 with a pawn before White is ready.',
          arrows: ['d6e5:r'],
          detail: '8…a5, 8…Qe6 and 8…f6 are just as good; …d6 is the most direct.',
        },
        {
          san: 'c4',
          why: 'White kicks the d5 knight.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'Retreat to b6, where the knight hits c4.',
          arrows: ['b6c4:r'],
          avoid: [
            {
              san: 'Ba6',
              why: '9…Ba6?! 10.Bg5 hits your queen, and White is slightly better (about +0.6).',
            },
          ],
        },
        {
          san: 'exd6',
          why: 'White takes on d6, hitting your queen.',
          arrows: ['d6e7:r'],
        },
        {
          san: 'Qxe2+',
          why: 'Swap queens with check; you take back on d6 next.',
        },
      ],
      plan: 'After Bxe2, take back with …Bxd6, castle and develop with …Be6. Stockfish about +0.2: level.',
    },
    {
      id: 'sc-mieses-bf4',
      name: '6.e5 Qe7 7.Bf4 Nd5 8.Bg3 Qb4+',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story: 'White guards e5 with the bishop. Kick it with …Nd5, then check on b4: the queen picks up the b2 pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7',
        {
          san: 'Bf4',
          why: 'White guards e5 with the bishop instead of the queen.',
          arrows: ['f4e5'],
        },
        {
          san: 'Nd5',
          why: 'Jump to d5, hitting the f4 bishop.',
          arrows: ['d5f4:r'],
        },
        {
          san: 'Bg3',
          why: 'The bishop drops back, still guarding e5.',
          arrows: ['g3e5'],
        },
        {
          san: 'Qb4+',
          why: 'Check, and the queen hits b2 as well.',
          arrows: ['b4e1:r', 'b4b2:r'],
          detail: 'Quiet moves such as …d6 or …g6 are about 0.8 worse: the check wins material.',
        },
      ],
      plan:
        'Against Nd2, take the b2 pawn: you are a pawn up. Against c3 or Qd2, …Qxb2 wins the a1 rook as well, and against Nc3, …Nxc3 wins material. Stockfish about −0.9: clearly better for you.',
    },
    {
      id: 'sc-mieses-f4',
      name: '6.e5 Qe7 7.f4 d6',
      group: '5.Nxc6 bxc6 6.e5 — the Mieses',
      story: 'White guards e5 with f4. Attack the pawn again with …d6 and open lines while White\'s king is in the centre.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7',
        {
          san: 'f4',
          why: 'White props up e5 with the f-pawn.',
          arrows: ['f4e5'],
        },
        {
          san: 'd6',
          why: 'Attack e5 again and open your c8 bishop.',
          arrows: ['d6e5:r', 'c8g4:b'],
          detail: '7…Nd5 is the other common reply, but …d6 is about 0.6 stronger.',
        },
      ],
      plan:
        'Take on e5 next. If White\'s queen comes to f3 and hits c6, guard it with …Bd7 first. White\'s king is still in the centre, so develop quickly and castle. Stockfish about −0.6: slightly better for you.',
    },

    // ─────────────────────────────── 5.Nxc6 bxc6 6.Bd3 d5
    {
      id: 'sc-bd3-exd5',
      name: '6.Bd3 d5 7.exd5 cxd5 8.O-O Be7 9.Re1 O-O',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White guards e4 with Bd3. Strike with …d5, take back with the c-pawn after the swap, and develop: a level game with a pawn on d5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6',
        {
          san: 'Bd3',
          why: 'White guards e4 with the bishop.',
          arrows: ['d3e4'],
        },
        {
          san: 'd5',
          why: 'Strike in the centre: the c6 pawn backs up d5.',
          arrows: ['d5e4:r', 'c6d5'],
          avoid: [
            {
              san: 'Bc5',
              why: '6…Bc5? 7.e5 Nd5 8.Qg4 hits g7, and the best answer, …Kf8, gives up castling (about +0.8).',
            },
          ],
        },
        {
          san: 'exd5',
          why: 'White swaps pawns.',
        },
        {
          san: 'cxd5',
          why: 'Take back with the c-pawn: your d5 pawn controls the centre.',
          arrows: ['d5e4', 'd5c4'],
        },
        {
          san: 'O-O',
          why: 'White castles and gets ready for Re1 on the open e-file.',
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle.',
          detail: 'Castle next, unless White checks with Bb5+ first: then block with …Bd7.',
          avoid: [
            {
              san: 'Bd6',
              why: '8…Bd6?! walks into 9.Re1+: …Be7 undoes your move, and …Be6 lets in Bb5+ (about +0.6).',
            },
          ],
        },
        {
          san: 'Re1',
          why: 'White puts a rook on the open e-file.',
          arrows: ['e1e7:y'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king leaves the e-file, where White\'s rook now stands.',
        },
      ],
      plan:
        'Against Bg5, ask the bishop with …h6; against Nc3, develop with …Bg4 or …Be6. Then put a rook on b8, on the half-open b-file, and play …c5. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-bd3-exd5-nc3',
      name: '6.Bd3 d5 7.exd5 cxd5 8.O-O Be7 9.Nc3 O-O',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White develops the queen\'s knight against your d5 pawn. Castle, then …c5 and …Be6 give your centre pawns support.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'Be7',
        {
          san: 'Nc3',
          why: 'White develops the knight and puts pressure on d5.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'O-O',
          why: 'Castle first: d5 is guarded by your queen and knight.',
          arrows: ['d8d5', 'f6d5'],
        },
      ],
      plan:
        'Develop with …Be6 and …c5, or put a rook on b8; against Bg5, …h6 asks the bishop. Once your pawn is on c5, …d4 can kick the c3 knight. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-bd3-exd5-bg5',
      name: '6.Bd3 d5 7.exd5 cxd5 8.O-O Be7 9.Bg5 O-O',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White pins your knight with Bg5. Castle, then ask the bishop with …h6 or develop with …Be6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'Be7',
        {
          san: 'Bg5',
          why: 'White develops the bishop and eyes your f6 knight.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: with the bishop on e7 behind it, the f6 knight is not pinned.',
        },
      ],
      plan: 'Against Nc3, develop with …Be6; against Re1, ask the bishop with …h6. …Rb8 brings your rook to the half-open b-file. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-bd3-exd5-c4',
      name: '6.Bd3 d5 7.exd5 cxd5 8.O-O Be7 9.c4 O-O',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White hits your d5 pawn with c4. Castle: if White takes on d5, take back with the knight; if Nc3 comes, push …d4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'Be7',
        {
          san: 'c4',
          why: 'White attacks your d5 pawn with a pawn.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'O-O',
          why: 'Castle and let White decide about d5.',
          detail: '9…d4 is about as good.',
        },
      ],
      plan: 'If cxd5, take back with the knight. Against Nc3, push …d4 and the knight has to move. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-bd3-exd5-bb5',
      name: '6.Bd3 d5 7.exd5 cxd5 8.O-O Be7 9.Bb5+ Bd7',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White checks on b5, so you can\'t castle yet. Block with …Bd7, never …c6?? or …Nd7?, and castle after the swap.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'Be7',
        {
          san: 'Bb5+',
          why: 'White checks on the open b5–e8 diagonal.',
          arrows: ['b5e8:r'],
        },
        {
          san: 'Bd7',
          why: 'Block with the bishop and offer a swap.',
          avoid: [
            {
              san: 'c6',
              why: '9…c6?? 10.Bxc6+ forks your king and the a8 rook (about +5.7).',
            },
            {
              san: 'Nd7',
              why: '9…Nd7? takes the knight away from d5, and 10.Qxd5 wins the pawn (about +3.5).',
            },
          ],
        },
      ],
      plan:
        'After Bxd7+, take back with the queen, not the knight, and castle. If White keeps the bishop with Nc3 or Qe2, kick it with …c6, then castle. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-bd3-e5-oo',
      name: '6.Bd3 d5 7.e5 Ng4 8.O-O Bc5',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White pushes e5. Your knight jumps to g4 to hit the pawn, and after O-O the bishop joins it on c5. Don\'t grab e5 before your f8 bishop is out, or Re1 pins the knight to your king.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bd3', 'd5',
        {
          san: 'e5',
          why: 'White pushes past your d5 pawn and kicks the knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Ng4',
          why: 'Jump to g4, where the knight hits e5.',
          arrows: ['g4e5:r'],
          avoid: [
            {
              san: 'Nd7',
              why: '7…Nd7?! is passive: after 8.O-O White has more space (about +0.3).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles and offers the e5 pawn: Re1 is ready to pin a knight that takes it.',
        },
        {
          san: 'Bc5',
          why: 'Develop the bishop, which joins the knight against f2.',
          arrows: ['c5f2:r', 'g4f2:r'],
          avoid: [
            {
              san: 'Nxe5',
              why: '8…Nxe5? 9.Re1 pins the knight to your king, and White wins material (about +3.5).',
            },
            {
              san: 'Qh4',
              why: '8…Qh4?! threatens mate on h2, but 9.Bf4 covers it, and White is clearly better (about +0.9).',
            },
          ],
        },
      ],
      plan:
        'Against h3, take the e5 pawn with the knight. Against Bf4, kick it with …g5; if it drops back to g3, …h5 threatens …h4. Against Qe2, play …Qe7 first: castling at once runs into h3 and Bxh6. Stockfish about −0.4: slightly better for you.',
    },
    {
      id: 'sc-bd3-e5-bf4',
      name: '6.Bd3 d5 7.e5 Ng4 8.Bf4 g5 9.Bg3 Bg7',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White guards e5 with the bishop. Kick it with …g5, then put your bishop on g7: knight and bishop both hit e5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'e5', 'Ng4',
        {
          san: 'Bf4',
          why: 'White defends e5 with the dark-squared bishop.',
          arrows: ['f4e5'],
        },
        {
          san: 'g5',
          why: 'Kick the bishop away from e5.',
          arrows: ['g5f4:r'],
          detail: '8…Bc5, the most common move, is a little weaker: …g5 gains time on the bishop.',
        },
        {
          san: 'Bg3',
          why: 'The bishop retreats to g3 and keeps an eye on e5.',
          arrows: ['g3e5'],
        },
        {
          san: 'Bg7',
          why: 'Develop with a second attack on e5.',
          arrows: ['g7e5:r'],
          avoid: [
            {
              san: 'h5',
              why: '9…h5? comes a move too early: 10.h3 sends the knight to h6, and 11.Qxh5 wins a pawn (about +1.3).',
            },
          ],
        },
      ],
      plan:
        'Against O-O or Nd2, …h5 threatens …h4, which traps the g3 bishop; once White deals with that, take on e5. Taking e5 straight after O-O lets Re1 and Qh5+ hit your king. Against Qe2, castle. Stockfish about −0.7: clearly better for you.',
    },
    {
      id: 'sc-bd3-oo',
      name: '6.Bd3 d5 7.O-O dxe4',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White castles while the d3 bishop still guards e4. Take the pawn anyway: Bxe4 loses the bishop to …Qxd1 and …Nxe4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bd3', 'd5',
        {
          san: 'O-O',
          why: 'White castles, leaving the d3 bishop to guard e4.',
        },
        {
          san: 'dxe4',
          why: 'Take the pawn anyway: if the bishop takes back, …Qxd1 and …Nxe4 win it.',
          arrows: ['e4d3:r'],
          detail: '8.Bxe4? Qxd1 9.Rxd1 Nxe4 wins the bishop, because the d-file opens onto White\'s queen. Your e4 pawn also hits the d3 bishop.',
          avoid: [
            {
              san: 'Be7',
              why: '7…Be7?! lets White push 8.e5, and White is slightly better (about +0.5).',
            },
          ],
        },
      ],
      plan:
        'White wants the pawn back. Against Re1, play …Be7 and castle; against Bc4, …Bd6 and castle; against Qe1 or Qe2, guard e4 again with …Qe7. Stockfish about −0.2: level.',
    },
    {
      id: 'sc-bd3-qe2',
      name: '6.Bd3 d5 7.Qe2 Be7',
      group: '5.Nxc6 bxc6 6.Bd3 d5',
      story: 'White guards e4 with the queen. Develop with …Be7 and castle; if e5 comes, the knight goes to d7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bd3', 'd5',
        {
          san: 'Qe2',
          why: 'White guards e4 with the queen and lines up on the e-file.',
          arrows: ['e2e4'],
        },
        {
          san: 'Be7',
          why: 'Put the bishop on e7, between White\'s queen and your king, and get ready to castle.',
          detail: '7…dxe4 is a little stronger; …Be7 is the simpler set-up.',
        },
      ],
      plan:
        'Castle next. If White pushes e5, drop the knight to d7 and bring it to c5: …Ng4? runs into h3 and Bxh6, which wrecks your kingside. Stockfish about 0.0: level.',
    },

    // ─────────────────────────────── 5.Nxc6 bxc6: other 6th moves
    {
      id: 'sc-nc3-bd2',
      name: '6.Nc3 Bb4 7.Bd2 d5',
      group: '5.Nxc6 bxc6 — other 6th moves',
      story: 'White guards e4 with Nc3. Pin it with …Bb4: after Bd3 you are in your Four Knights. Against Bd2, take your share of the centre with …d5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6',
        {
          san: 'Nc3',
          why: 'White guards e4 with the knight.',
          arrows: ['c3e4'],
        },
        {
          san: 'Bb4',
          why: 'Pin the knight that guards e4.',
          arrows: ['b4c3:r', 'f6e4:r'],
          detail:
            'This is the same position as 5.Nc3 Bb4 6.Nxc6 bxc6, the main line of your Four Knights repertoire: after 7.Bd3, play …d5.',
        },
        {
          san: 'Bd2',
          why: 'White breaks the pin: if the knight moves now, your bishop hits d2, not the king.',
          arrows: ['d2c3'],
        },
        {
          san: 'd5',
          why: 'Take your share of the centre and open the c8 bishop.',
          arrows: ['d5e4:r'],
          detail: '7…O-O is about as good.',
        },
      ],
      plan:
        'Against exd5, take back with …cxd5 and meet Bb5+ with …Bd7. Against e5, …Ng4 hits the pawn; against Bd3, castle and put a rook on e8 or b8. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-bg5-bh4',
      name: '6.Bg5 h6 7.Bh4 g5 8.Bg3 Nxe4 9.Qe2 Bb4+',
      group: '5.Nxc6 bxc6 — other 6th moves',
      story:
        'White pins with Bg5. Ask it with …h6, break the pin with …g5 and take the e4 pawn. If Qe2 pins the knight, check on b4 and get your king off the e-file.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6',
        {
          san: 'Bg5',
          why: 'White pins your knight to the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Question the bishop at once: whether it retreats or takes, you gain something.',
          arrows: ['h6g5:r'],
          detail:
            '6…Be7, the most common move, lets White keep the pin and is about 0.4 worse. After …h6, Bh4 allows …g5 and …Nxe4, and Bxf6 gives you the bishop pair.',
        },
        {
          san: 'Bh4',
          why: 'The bishop keeps the pin.',
        },
        {
          san: 'g5',
          why: 'Break the pin with tempo: the bishop has to leave the h4–d8 diagonal.',
          arrows: ['g5h4:r'],
        },
        {
          san: 'Bg3',
          why: 'The bishop goes back to g3, and e4 is left without a guard.',
        },
        {
          san: 'Nxe4',
          why: 'Take the free pawn: the knight also hits the g3 bishop.',
          arrows: ['e4g3:r'],
        },
        {
          san: 'Qe2',
          why: 'White pins the knight to your king on the e-file.',
          arrows: ['e2e4:r'],
        },
        {
          san: 'Bb4+',
          why: 'Check first, so your king can step out of the pin next.',
          arrows: ['b4e1:r'],
          detail: '9…Qe7 also breaks the pin and is the usual club move, but …Bb4+ is about a pawn stronger.',
          avoid: [
            {
              san: 'd5',
              why: '9…d5? 10.f3 wins the pinned knight (about +0.9).',
            },
          ],
        },
      ],
      plan:
        'Get your king off the e-file. After c3, castle at once: …Qe7? loses the bishop to cxb4, and …d5? loses the knight to f3. After Kd1, …Qe7; after Nd2, take it with …Bxd2+. Stockfish about −3: winning for you.',
    },
    {
      id: 'sc-bg5-bxf6',
      name: '6.Bg5 h6 7.Bxf6 Qxf6',
      group: '5.Nxc6 bxc6 — other 6th moves',
      story: 'White swaps on f6. Take back with the queen: you have the bishop pair, and the queen eyes White\'s b2 pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'Bg5', 'h6',
        {
          san: 'Bxf6',
          why: 'White gives up the bishop rather than retreat.',
        },
        {
          san: 'Qxf6',
          why: 'Take back with the queen, which now eyes b2 and f2.',
          arrows: ['f6b2:r', 'f6f2:r'],
        },
      ],
      plan:
        'You have the bishop pair. Against Bd3 or Be2, take the b2 pawn with …Qxb2; against Nc3, hit it first with …Rb8; against c3, play …Bc5 and castle. Stockfish about −1.3: clearly better for you.',
    },
    {
      id: 'sc-bc4',
      name: '6.Bc4 Nxe4',
      group: '5.Nxc6 bxc6 — other 6th moves',
      story: 'White develops the bishop and gives up e4. Take it, and …d5 holds the knight.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6',
        {
          san: 'Bc4',
          why: 'White develops towards f7 and leaves e4 to look after itself.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nxe4',
          why: 'Take the pawn: e4 has no defender.',
          detail: 'Against Qe2, which pins the knight, …d5 holds it and hits the c4 bishop.',
        },
      ],
      plan:
        'Next …d5 guards the knight and hits the bishop, whether White castles or plays Qe2 or Qf3. You are a pawn up: Stockfish about −0.8, clearly better for you.',
    },

    // ─────────────────────────────── 5.Nc3: the Scotch Four Knights
    {
      id: 'sc-nc3-f3',
      name: '5.Nc3 Bb4 6.f3 O-O',
      group: '5.Nc3 — the Scotch Four Knights',
      story: 'White guards e4 with Nc3: it is the Scotch Four Knights. Pin with …Bb4, and against f3, castle and strike with …d5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6',
        {
          san: 'Nc3',
          why: 'White guards e4 with the knight: this is the Scotch Four Knights.',
          arrows: ['c3e4'],
        },
        {
          san: 'Bb4',
          why: 'Pin the knight that guards e4, as in your Four Knights.',
          arrows: ['b4c3:r', 'f6e4:r'],
          detail:
            'This is the position after 3.Nc3 Nf6 4.d4 exd4 5.Nxd4 Bb4. Against 6.Nxc6, take back with the b-pawn and play …d5 after Bd3: your Four Knights repertoire covers it.',
          avoid: [
            {
              san: 'Nxd4',
              why: '5…Nxd4? 6.Qxd4 brings White\'s queen to the centre, and White is clearly better (about +1.3).',
            },
          ],
        },
        {
          san: 'f3',
          why: 'White guards e4 a second time with a pawn.',
          arrows: ['f3e4'],
        },
        {
          san: 'O-O',
          why: 'Castle: with e4 held, get your king safe before opening the centre.',
        },
      ],
      plan:
        'Strike with …d5 next, while White\'s king is still in the centre. If White swaps on c6 first, take back with the b-pawn; against Bg5, …h6. Stockfish about −0.1: level.',
    },
    {
      id: 'sc-nc3-bg5',
      name: '5.Nc3 Bb4 6.Bg5 h6',
      group: '5.Nc3 — the Scotch Four Knights',
      story: 'White pins with Bg5. Ask the bishop with …h6, then castle or take back towards the centre.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Bb4',
        {
          san: 'Bg5',
          why: 'White develops the bishop with a pin on f6.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop to decide at once.',
          arrows: ['h6g5:r'],
        },
      ],
      plan:
        'Against Bh4, castle; against Bxf6, take back with the queen, which hits the d4 knight; against Nxc6, take back with the b-pawn. Stockfish about −0.2: level.',
    },
    {
      id: 'sc-nc3-qd3',
      name: '5.Nc3 Bb4 6.Qd3 O-O',
      group: '5.Nc3 — the Scotch Four Knights',
      story: 'White guards e4 and the d4 knight with the queen. Castle, and hit the queen with …Ne5 when it suits you.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Bb4',
        {
          san: 'Qd3',
          why: 'White guards the d4 knight and e4 with the queen.',
          arrows: ['d3d4', 'd3e4'],
        },
        {
          san: 'O-O',
          why: 'Castle first: your knight can hit the queen from e5 later.',
          avoid: [
            {
              san: 'Bxc3+',
              why: '6…Bxc3+?! 7.Qxc3 gives White the bishop pair for nothing (about +0.6).',
            },
          ],
        },
      ],
      plan:
        'Against Be2 or f3, …Ne5 hits the queen. Against Bd2, …Bxc3 and …Nxe4 win a pawn. Against Bg5, …h6; against Nxc6, take back with the b-pawn. Stockfish about −0.4: slightly better for you.',
    },

    // ─────────────────────────────── Other 5th moves
    {
      id: 'sc-5bg5-bh4',
      name: '5.Bg5 h6 6.Bh4 g5 7.Bg3 Nxe4',
      group: 'Other 5th moves',
      story: 'White pins with Bg5. Ask with …h6 and …g5, and take the e4 pawn once the bishop has left it.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6',
        {
          san: 'Bg5',
          why: 'White pins your knight before guarding e4.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop: if it goes back to h4, …g5 and …Nxe4 win the e4 pawn.',
          arrows: ['h6g5:r'],
          detail:
            '5…Be7 is the most common reply, but it lets White keep the pin. After …h6, Bh4 drops e4, and Bxf6 gives you the bishop pair.',
        },
        {
          san: 'Bh4',
          why: 'White keeps the pin with Bh4.',
        },
        {
          san: 'g5',
          why: 'Kick the bishop off the pin; e4 will be left alone.',
          arrows: ['g5h4:r'],
        },
        {
          san: 'Bg3',
          why: 'White retreats to g3, and e4 has no defender left.',
        },
        {
          san: 'Nxe4',
          why: 'Grab the e4 pawn; the knight eyes the g3 bishop too.',
          arrows: ['e4g3:r'],
        },
      ],
      plan:
        'You are a pawn up. Against Nxc6, take back with the b-pawn. Against Qe2, which pins the knight, check with …Bb4+ and get your king off the e-file: after c3, castle at once. Stockfish about −1.2: clearly better for you.',
    },
    {
      id: 'sc-5bg5-nxc6',
      name: '5.Bg5 h6 6.Nxc6 bxc6',
      group: 'Other 5th moves',
      story: 'White swaps on c6 first. Take back with the b-pawn: you are in the 5.Nxc6 bxc6 6.Bg5 h6 lines.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Bg5', 'h6',
        {
          san: 'Nxc6',
          why: 'White swaps knights before deciding about the bishop.',
        },
        {
          san: 'bxc6',
          why: 'Recapture with the b-pawn: this is 5.Nxc6 bxc6 6.Bg5 h6 by another order.',
          arrows: ['c6d5'],
        },
      ],
      plan:
        'Against Bh4, …g5 and …Nxe4; against Bxf6, …Qxf6. If the bishop goes to e3 or f4 instead, take e4 at once. Stockfish about −0.8: clearly better for you.',
    },
    {
      id: 'sc-5bg5-bxf6',
      name: '5.Bg5 h6 6.Bxf6 Qxf6',
      group: 'Other 5th moves',
      story: 'White swaps on f6. Take back with the queen, which hits the d4 knight, and follow with …Bc5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Bg5', 'h6',
        {
          san: 'Bxf6',
          why: 'White takes the knight rather than retreat.',
        },
        {
          san: 'Qxf6',
          why: 'Recapture with the queen, which hits the d4 knight.',
          arrows: ['f6d4:r'],
        },
      ],
      plan:
        'Develop with …Bc5. Against c3, it piles up on the d4 knight; if White takes on c6 first, …Bc5 lines up with your queen on f2 and threatens mate there, and you win the knight back later. You have the bishop pair: Stockfish about −1.5, clearly better for you.',
    },
    {
      id: 'sc-5f3',
      name: '5.f3 Bc5 6.Be3 Nxd4 7.Bxd4 Nxe4',
      group: 'Other 5th moves',
      story: 'White plays the slow f3. Swap knights on d4, and when the bishop takes back, …Nxe4 wins a pawn: fxe4 runs into …Qh4+.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6',
        {
          san: 'f3',
          why: 'White props up e4 with f3, a slow move.',
          arrows: ['f3e4'],
        },
        {
          san: 'Bc5',
          why: 'Develop and hit the d4 knight a second time.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Be3',
          why: 'White guards the d4 knight with the bishop.',
          arrows: ['e3d4'],
        },
        {
          san: 'Nxd4',
          why: 'Swap knights: once the bishop takes back on d4, …Nxe4 works.',
          avoid: [
            {
              san: 'O-O',
              why: '6…O-O?? 7.Nxc6 hits your queen and uncovers the e3 bishop against c5: you lose a piece at least.',
            },
          ],
        },
        {
          san: 'Bxd4',
          why: 'White takes back with the bishop.',
        },
        {
          san: 'Nxe4',
          why: 'Take e4: if fxe4, …Qh4+ wins the d4 bishop.',
          arrows: ['d8h4:b'],
          detail: '7…Bxd4 8.Qxd4 is the club favourite, but it misses this pawn.',
        },
      ],
      plan:
        'You are a pawn up. Against c3 or Bxc5, swap pieces and castle. Against Qe2, which pins the knight, take with …Bxd4: after Qxe4+, …Qe7 offers a queen swap. Stockfish about −1.5: clearly better for you.',
    },

    // ─────────────────────────────── 4.Bc4: the Scotch Gambit
    {
      id: 'sc-gambit-c3',
      name: '4.Bc4 Bc5 5.c3 Nf6: into the Italian',
      group: '4.Bc4 — Scotch Gambit',
      story: 'White offers a second pawn with c3. Develop with …Nf6 instead of taking: you are in the Classical lines of your Italian.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4',
        {
          san: 'Bc4',
          why: 'The Scotch Gambit: White leaves the d4 pawn for now and aims at f7.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Bc5',
          why: 'Guard d4 with the bishop, as in your Italian.',
          arrows: ['c5d4'],
          detail:
            '4.Bc4 Bc5 is the same position as 3.Bc4 Bc5 4.d4 exd4 in your Italian 3…Bc5, so you already know the answers to 5.c3, 5.Ng5 and 5.O-O. 4…Nf6 is also good, but leads to sharper lines.',
        },
        {
          san: 'c3',
          why: 'White offers a second pawn to build a centre.',
          arrows: ['c3d4:r'],
        },
        {
          san: 'Nf6',
          why: 'Leave the c3 pawn alone: develop and attack e4, and you are in the Italian\'s Classical Variation.',
          arrows: ['f6e4:r'],
          avoid: [
            {
              san: 'dxc3',
              why: '5…dxc3?! 6.Bxf7+ Kxf7 7.Qd5+ checks your king and hits the c5 bishop (about +0.8).',
            },
          ],
        },
      ],
      plan:
        'This is the Italian\'s Classical, 4.c3 Nf6 5.d4 exd4: against cxd4, check on b4; against e5, …d5; against O-O, take the e4 pawn. See the Italian 3…Bc5 lines.',
    },
    {
      id: 'sc-gambit-ng5-qh5',
      name: '4.Bc4 Bc5 5.Ng5 Nh6 6.Qh5 Qe7',
      group: '4.Bc4 — Scotch Gambit',
      story: 'White brings the queen to h5 against f7. Guard it with …Qe7, which also hits e4, then chase the bishop with …Ne5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Bc5',
        {
          san: 'Ng5',
          why: 'Knight and bishop both aim at f7.',
          arrows: ['g5f7:r', 'c4f7:r'],
        },
        {
          san: 'Nh6',
          why: 'Guard f7 with the knight, as in your Italian.',
          arrows: ['h6f7'],
          detail: 'If 6.Nxf7 Nxf7 7.Bxf7+ Kxf7 8.Qh5+, block with …g6: your Italian covers this line.',
          avoid: [
            {
              san: 'Ne5',
              why: '5…Ne5? hits the bishop, but 6.Nxf7! Nxf7 7.Bxf7+ wins back the pawn and leaves your king stuck in the centre (about +2).',
            },
          ],
        },
        {
          san: 'Qh5',
          why: 'The Vitzthum Attack: the queen joins in against f7.',
          arrows: ['h5f7:r'],
        },
        {
          san: 'Qe7',
          why: 'Add another guard to f7 and hit the e4 pawn.',
          arrows: ['e7f7', 'e7e4:r'],
          detail: '6…Qf6 is about as good. 6…O-O is the common club move, but …Qe7 is clearly stronger.',
          avoid: [
            {
              san: 'Ne5',
              why: '6…Ne5?? 7.Ne6! hits your queen and your c5 bishop, and White wins material (about +4).',
            },
          ],
        },
      ],
      plan:
        'Next …Ne5 hits the c4 bishop. If White takes on f7 anyway, take back with the knight. Stockfish about −1.5: clearly better for you.',
    },
    {
      id: 'sc-gambit-ng5-qf3',
      name: '4.Bc4 Bc5 5.Ng5 Nh6 6.Qf3 Qe7',
      group: '4.Bc4 — Scotch Gambit',
      story: 'White\'s queen comes to f3 against f7. Guard it with …Qe7, then hit the queen and bishop with …Ne5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Bc5', 'Ng5', 'Nh6',
        {
          san: 'Qf3',
          why: 'The queen lines up on f7 along the f-file.',
          arrows: ['f3f7:r'],
        },
        {
          san: 'Qe7',
          why: 'Defend f7 once more with the queen; it also eyes e4.',
          arrows: ['e7f7'],
        },
      ],
      plan: 'Next …Ne5 hits the c4 bishop, and the queen too if it is still on f3. Stockfish about −2.5: winning for you.',
    },
    {
      id: 'sc-gambit-ng5-bxf7',
      name: '4.Bc4 Bc5 5.Ng5 Nh6 6.Bxf7+ Nxf7 7.Nxf7 Kxf7',
      group: '4.Bc4 — Scotch Gambit',
      story: 'White takes on f7 with the bishop first. Take everything: it is the Italian\'s 5.Ng5 Nh6 6.Nxf7 line by another order.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Bc5', 'Ng5', 'Nh6',
        {
          san: 'Bxf7+',
          why: 'White takes on f7 with the bishop first.',
        },
        {
          san: 'Nxf7',
          why: 'Take back with the knight.',
        },
        {
          san: 'Nxf7',
          why: 'White takes the knight.',
        },
        {
          san: 'Kxf7',
          why: 'Take back with the king. This is the Italian\'s 6.Nxf7 line by another move order.',
        },
      ],
      plan:
        'White\'s best is Qh5+ and Qxc5: block the check with …g6, and after Qxc5, …d6 kicks the queen. Your Italian covers it from there. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-gambit-oo-ng5',
      name: '4.Bc4 Bc5 5.O-O d6 6.Ng5 Ne5',
      group: '4.Bc4 — Scotch Gambit',
      story: 'White castles and plays Ng5. …Ne5 guards f7 and hits the bishop; then …h6 sends the knight back.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Bc5',
        {
          san: 'O-O',
          why: 'White castles and leaves the d4 pawn for later.',
        },
        {
          san: 'd6',
          why: 'Take the e5 square from White\'s pawn and open your c8 bishop.',
          arrows: ['d6e5', 'c8g4:b'],
          detail: 'After 6.c3, take the pawn and develop: your Italian covers 6.c3 dxc3 7.Nxc3 Nf6.',
          avoid: [
            {
              san: 'Nf6',
              why: '5…Nf6 6.e5 d5 7.exf6 dxc4 is the sharp Max Lange Attack (about +0.3).',
            },
          ],
        },
        {
          san: 'Ng5',
          why: 'White jumps at f7 again.',
          arrows: ['g5f7:r'],
        },
        {
          san: 'Ne5',
          why: 'Guard f7 and hit the c4 bishop.',
          arrows: ['e5c4:r', 'e5f7'],
          detail: '6…Nh6, the usual club move, also guards f7, but …Ne5 is about a pawn stronger.',
        },
      ],
      plan:
        'If the bishop drops back to b3, …h6 kicks the knight, and after Nf3, …Bg4 piles up on f3. Stockfish about −1.4: clearly better for you.',
    },
    {
      id: 'sc-gambit-bxf7',
      name: '4.Bc4 Bc5 5.Bxf7+ Kxf7 6.Ng5+ Ke8',
      group: '4.Bc4 — Scotch Gambit',
      story: 'White sacrifices on f7 and checks on g5. Take the bishop and step back to e8: you are a piece up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Bc5',
        {
          san: 'Bxf7+',
          why: 'White gives up the bishop to pull your king out.',
        },
        {
          san: 'Kxf7',
          why: 'Take the bishop: you are a piece up.',
          avoid: [
            {
              san: 'Kf8',
              why: '5…Kf8? leaves White\'s bishop alone: after 6.Bd5 it gets away, and White has won the f7 pawn for nothing.',
            },
          ],
        },
        {
          san: 'Ng5+',
          why: 'White checks to keep your king busy.',
        },
        {
          san: 'Ke8',
          why: 'Go back to e8, where the king is safe.',
        },
      ],
      plan:
        'Against Qh5+, block with …g6: never …Kf8??, when Qf7 is mate. Against Qf3, …Nf6 blocks the queen. Then develop with …d6 and …Nf6: a whole piece up, you are winning. Stockfish about −5.6.',
    },

    // ─────────────────────────────── 4.c3: the Göring Gambit
    {
      id: 'sc-goring-be2',
      name: '4.c3 d5 5.exd5 Qxd5 6.cxd4 Bg4 7.Be2 Bb4+ 8.Nc3 Bxf3 9.Bxf3 Qc4',
      group: '4.c3 — Göring Gambit',
      story: 'Decline the Göring with …d5. After the swaps, pin with …Bg4 and …Bb4+, take on f3 and put your queen on c4: White can\'t castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4',
        {
          san: 'c3',
          why: 'The Göring Gambit: White offers a pawn to open lines.',
          arrows: ['c3d4:r'],
        },
        {
          san: 'd5',
          why: 'Decline calmly: strike in the centre instead of taking a second pawn.',
          arrows: ['d5e4:r'],
          detail:
            '4…dxc3 is playable, but after 5.Nxc3 White gets quick development and play against f7. After …d5, the extra pawn goes back and your pieces come out freely.',
        },
        {
          san: 'exd5',
          why: 'White swaps on d5.',
        },
        {
          san: 'Qxd5',
          why: 'Take back with the queen, which also guards d4.',
          arrows: ['d5d4'],
        },
        {
          san: 'cxd4',
          why: 'White wins back the gambit pawn, and material is level.',
        },
        {
          san: 'Bg4',
          why: 'Pin the f3 knight, which defends d4.',
          arrows: ['g4f3:r', 'f3d4:y'],
        },
        {
          san: 'Be2',
          why: 'White breaks the pin and gets ready to castle.',
        },
        {
          san: 'Bb4+',
          why: 'Check: once the knight blocks on c3, it is pinned too.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'Nc3',
          why: 'White blocks with the knight.',
        },
        {
          san: 'Bxf3',
          why: 'Swap off a defender of d4.',
        },
        {
          san: 'Bxf3',
          why: 'White takes back and attacks your queen.',
          arrows: ['f3d5:r'],
        },
        {
          san: 'Qc4',
          why: 'Move the queen to c4, where it stops White castling: it covers f1.',
          arrows: ['c4f1:r'],
          avoid: [
            {
              san: 'Qxd4',
              why: '9…Qxd4?? 10.Bxc6+ bxc6 11.Qxd4 wins your queen: the check removes the knight that guarded it.',
            },
          ],
        },
      ],
      plan:
        'White can\'t castle while your queen covers f1. If White takes on c6 with check, take back with …bxc6; otherwise develop with …Nge7. Then castle queenside, pressing the d4 pawn. If White offers a queen swap with Qb3 or Qe2+, take it. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-goring-nc3',
      name: '4.c3 d5 5.exd5 Qxd5 6.cxd4 Bg4 7.Nc3 Bb4',
      group: '4.c3 — Göring Gambit',
      story: 'White hits your queen with Nc3. Pin the knight with …Bb4; after Be2, you are in the 7.Be2 line.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'c3', 'd5', 'exd5', 'Qxd5', 'cxd4', 'Bg4',
        {
          san: 'Nc3',
          why: 'White develops with a gain of time on your queen.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Bb4',
          why: 'Pin the knight to White\'s king: your queen is safe.',
          arrows: ['b4c3:r'],
          detail: '7…Bxf3 is a little stronger, but after 8.Nxd5 Bxd1 the play gets wild.',
        },
      ],
      plan: 'Most players continue Be2: then swap on f3 and play …Qc4, the 7.Be2 position. Stockfish about 0.0: level.',
    },
    {
      id: 'sc-goring-nxd4',
      name: '4.c3 d5 5.exd5 Qxd5 6.Nxd4 Nf6',
      group: '4.c3 — Göring Gambit',
      story: 'White takes back on d4 with the knight. Develop with …Nf6: your queen and knight press on d4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'c3', 'd5', 'exd5', 'Qxd5',
        {
          san: 'Nxd4',
          why: 'White takes back on d4 with the knight instead.',
        },
        {
          san: 'Nf6',
          why: 'Develop the knight; White\'s d4 knight is attacked twice.',
          arrows: ['c6d4:r', 'd5d4:r'],
          detail: '6…Nxd4 7.cxd4 is the usual club move, but it frees White\'s game; …Nf6 is clearly stronger.',
        },
      ],
      plan:
        'Develop with …Bd7 or …Be6 and castle queenside. If the f1 bishop leaves early, g2 is loose: after Bb5, …Qxg2 wins a pawn and hits the h1 rook. Stockfish about −1.0: clearly better for you.',
    },
    {
      id: 'sc-goring-e5',
      name: '4.c3 d5 5.e5 dxc3 6.Nxc3 d4 7.Ne4 Bb4+',
      group: '4.c3 — Göring Gambit',
      story: 'White pushes e5 instead of taking. Grab a second pawn and chase the knight with …d4: you stay a pawn up with easy development.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'c3', 'd5',
        {
          san: 'e5',
          why: 'White pushes past d5 and gains space.',
        },
        {
          san: 'dxc3',
          why: 'Take a second pawn: with e5 played, White has fewer ways to open lines.',
          detail: '5…Bg4 is about as popular, but taking is clearly stronger.',
        },
        {
          san: 'Nxc3',
          why: 'White takes back and develops.',
        },
        {
          san: 'd4',
          why: 'Push on with tempo: the pawn hits the c3 knight.',
          arrows: ['d4c3:r'],
        },
        {
          san: 'Ne4',
          why: 'The knight jumps to the centre.',
        },
        {
          san: 'Bb4+',
          why: 'Develop with check before the knight can settle.',
          arrows: ['b4e1:r'],
        },
      ],
      plan:
        'After Ned2, develop with …Nge7 and castle; after Bd2 or Nfd2, …Qd5 hits the e4 knight. Stockfish about −2.7: winning for you.',
    },
    {
      id: 'sc-goring-e5-nb5',
      name: '4.c3 d5 5.e5 dxc3 6.Nxc3 d4 7.Nb5 Bg4',
      group: '4.c3 — Göring Gambit',
      story: 'The knight goes to b5 instead, hitting d4. Pin the f3 knight with …Bg4, then check on b4 unless Bd2 blocks it.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'c3', 'd5', 'e5', 'dxc3', 'Nxc3', 'd4',
        {
          san: 'Nb5',
          why: 'The knight hits your d4 pawn and eyes c7.',
          arrows: ['b5d4:r', 'b5c7:r'],
        },
        {
          san: 'Bg4',
          why: 'Pin the f3 knight to the queen, so it can\'t safely take on d4.',
          arrows: ['g4f3:r', 'f3d1:y'],
        },
      ],
      plan:
        'Against Be2, Bc4 or Nbxd4, check with …Bb4+; against Nbxd4 the check wins material. Against Bd2, which blocks the check, develop with …Qd7. You are a pawn up: Stockfish about −2.1, winning for you.',
    },

    // ─────────────────────────────── 4.Ng5
    {
      id: 'sc-ng5-nxf7',
      name: '4.Ng5 Be7 5.Nxf7 Kxf7 6.Bc4+ d5 7.Bxd5+ Ke8',
      group: 'Other 4th moves',
      story: 'White jumps at f7 with the knight and sacrifices it. Take it, block the check with …d5 and step back to e8: you are a piece for a pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4',
        {
          san: 'Ng5',
          why: 'White aims the knight at f7 and leaves the d4 pawn.',
          arrows: ['g5f7:r'],
        },
        {
          san: 'Be7',
          why: 'Develop with an attack on the g5 knight.',
          arrows: ['e7g5:r'],
          detail: '4…h6 is the most common reply; …Be7 is stronger, because it develops while hitting the knight.',
        },
        {
          san: 'Nxf7',
          why: 'White sacrifices the knight on f7.',
        },
        {
          san: 'Kxf7',
          why: 'Capture the knight: you are a whole piece up.',
        },
        {
          san: 'Bc4+',
          why: 'White checks on the a2–g8 diagonal.',
        },
        {
          san: 'd5',
          why: 'Block the check with a pawn, giving it back to free your c8 bishop.',
          arrows: ['c8g4:b'],
          detail: '6…Kf8 is the common club move and also wins; …d5 gives the pawn back to free your c8 bishop. If 7.exd5, …Na5 hits the bishop.',
        },
        {
          san: 'Bxd5+',
          why: 'White takes the pawn with check.',
        },
        {
          san: 'Ke8',
          why: 'Return to e8 and get ready to develop.',
          detail: '7…Be6, the popular reply, also keeps a big edge, but …Ke8 is about a pawn stronger.',
        },
      ],
      plan:
        'Block Qh5+ with …g6, then develop with …Nf6 and …Rf8. You are a piece for a pawn up: Stockfish about −5, winning for you.',
    },
    {
      id: 'sc-ng5-h4',
      name: '4.Ng5 Be7 5.h4 Nf6',
      group: 'Other 4th moves',
      story: 'White props up the knight with h4. Develop with …Nf6: you are a pawn up, and White has spent time on pawn moves.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Ng5', 'Be7',
        {
          san: 'h4',
          why: 'White guards the knight with the h-pawn.',
          arrows: ['h4g5'],
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4: h4 did nothing for White\'s centre.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Castle and finish your development. You are a pawn up and ahead in development: Stockfish about −3.5, winning for you.',
    },
  ],
};
