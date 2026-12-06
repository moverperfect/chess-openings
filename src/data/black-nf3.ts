import type { Repertoire } from './types';
import { blackNf3Meta } from './black-nf3.meta';

export const blackNf3Repertoire: Repertoire = {
  ...blackNf3Meta,
  intro:
    'Against 1.Nf3 play 1…d5 and the set-up you use against 1.d4: …Nf6, …e6, …Be7 and castle, then …c5. 2.d4 brings you into your 1.d4 d5 repertoire. ' +
    'Against 2.g3, the King\'s Indian Attack, castle, take space with …c5 and meet White\'s e4 with …Nc6; if White plays c4 and d4 instead, it is a closed Catalan, and …c6 holds the centre. ' +
    'Against 2.c4, the Réti, play …e6: with d4 it becomes a Queen\'s Gambit Declined, and against 3.Nc3 or 3.b3, pushed at once before e3 or Bb2, …d4 gains space. ' +
    'Against the Tennison Gambit (2.e4), take the pawn and guard it with …Bf5. Against 2.e3, 2.b3, 2.d3 and the rest, develop with …Nf6, then …e6, or …c5 against 2.d3 and an early Nbd2.',
  principles: [
    {
      title: 'One set-up',
      body: '…d5, …Nf6, …e6, …Be7 and castle, then …c5 or …b6 and …Bb7. It works against 2.g3, 2.b3 and 2.e3, and against 2.d3 followed by g3, in almost any order, and it is the set-up you already play against 1.d4.',
    },
    {
      title: 'When White plays d4, join your 1.d4 lines',
      body: 'Many positions here are 1.d4 positions by another move order. When you reach one, play the move your 1.d4 d5 or Queen\'s Gambit Declined repertoire plays: …Nf6 after 2.d4, …c5 against 2.g3 Nf6 3.d4, and …c6 in the closed Catalan.',
    },
    {
      title: 'Keep the d5 pawn',
      body: 'Against c4, back d5 up with …e6. You can take on c4 when it costs White time to win the pawn back, but you can\'t keep it: trying to hold it with …b5 breaks up your queenside. Against 3.Nc3 or 3.b3, push …d4 at once, before White has played e3, d4 or Bb2: it gains space, kicks a knight on c3 and blocks the long diagonal before the bishop arrives. Once e3 is in, or the bishop is already on b2, …d4 just drops the pawn: develop with …Be7 or …c5 and castle.',
    },
    {
      title: 'Meet the e4 break calmly',
      body: 'In the King\'s Indian Attack White prepares e4, then e5 and an attack on your king. Castle first, then answer e4 with …Nc6 rather than …dxe4, which gives White a free hand in the centre. Your play is on the queenside with …b5, …b4 and …a5.',
    },
    {
      title: 'Mind b7 and f7',
      body: 'Your c8 bishop guards b7 until it moves, and early on only your king guards f7. Against 2.c4, 2…Bg4? lets Qb3 hit b7 at once. In the Tennison Gambit the g5 knight and a bishop on c4 both aim at f7: …e6 blocks the bishop.',
    },
    {
      title: 'Take the Tennison pawn and keep it',
      body: 'After 2.e4 dxe4 3.Ng5, …Bf5 guards the e4 pawn. Add …Nf6 against Nc3, …e6 against Bc4, and …Nc6 when the queen comes to e2, aiming the knight at d4.',
    },
  ],
  lines: [
    // ─────────────────────────────── 2.g3: the King's Indian Attack
    {
      id: 'nf3-kia-main',
      name: '2.g3: 6.Nbd2 c5 7.e4 Nc6, the main line',
      group: '2.g3 — the King\'s Indian Attack',
      story:
        'White sets up the King\'s Indian Attack: Bg2, O-O, d3, Nbd2 and e4. Develop with …Nf6, …e6 and …Be7, castle, then take queenside space with …c5 and meet e4 with …Nc6.',
      moves: [
        ...blackNf3Meta.trunk,
        {
          san: 'd5',
          why: 'Put a pawn in the centre, as you do against 1.d4.',
          arrows: ['d5e4', 'd5c4'],
          detail:
            '1…d5 takes your share of the centre and keeps your 1.d4 set-up: …Nf6, …e6, …Be7 and castle. After 2.d4 you are in your 1.d4 d5 repertoire.',
        },
        {
          san: 'g3',
          why: 'White prepares Bg2: the King\'s Indian Attack set-up.',
          arrows: ['f1g2:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop the king\'s knight and cover e4.',
          arrows: ['f6e4', 'f6d5'],
          detail: 'Stockfish rates …Nf6, …c5, …e6 and …g6 about the same here. …Nf6 leads to the set-up you know from 1.d4.',
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto; the bishop waits behind the f3 knight.',
        },
        {
          san: 'e6',
          why: 'Back up d5 and open a path for your f8 bishop.',
          arrows: ['e6d5', 'f8e7:b'],
          detail:
            'Stockfish slightly prefers 3…g6 or 3…c5, but …e6 costs less than a fifth of a pawn and keeps your usual structure. The c8 bishop is shut in for now, but from c8 it guards b7, so the g2 bishop has nothing to hit there.',
        },
        {
          san: 'O-O',
          why: 'White castles before choosing what to do in the centre.',
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and get ready to castle.',
          detail:
            'Stockfish\'s first choice is 4…c5, about a tenth of a pawn better, which takes space at once. …Be7 and castling first is the calm order: your king is safe before the centre opens.',
        },
        {
          san: 'd3',
          why: 'White prepares e4: this is the King\'s Indian Attack.',
          arrows: ['e2e4:y'],
        },
        {
          san: 'O-O',
          why: 'Castle before White\'s e4 opens the centre.',
        },
        {
          san: 'Nbd2',
          why: 'The knight goes to d2 to back up e4.',
          arrows: ['d2e4:y'],
        },
        {
          san: 'c5',
          why: 'Take space on the queenside, where your attack will come.',
          arrows: ['c5d4', 'b7b5:b'],
          detail:
            'Your pawns on c5 and d5 control d4 and e4. White\'s play is on the kingside, usually with e4 and e5; yours is on the queenside, with …Nc6, …b5 and …b4.',
        },
        {
          san: 'e4',
          why: 'White strikes at d5 with the e-pawn, the move the whole set-up prepares.',
          arrows: ['e4d5:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop the last knight and keep your pawn on d5.',
          arrows: ['c6d4', 'c6e5'],
          detail:
            '…Qc7 is just as good. If White swaps with exd5, take back with the e-pawn: the e-file opens and so does your c8 bishop\'s diagonal.',
          avoid: [
            {
              san: 'dxe4',
              why: '7…dxe4?! releases the tension: after 8.dxe4, e5 drives your f6 knight away and White\'s d2 knight can use e4 (Stockfish about +0.3, against level after …Nc6).',
            },
            {
              san: 'd4',
              why: '7…d4?! shuts the centre and hands the d2 knight the c4 square; e5 then comes with a kingside attack (Stockfish about +0.5).',
            },
          ],
        },
      ],
      plan:
        'White plays Re1 and e5 to drive your knight from f6, then Nf1, h4 and Nh2–g4 against your king. Your play is on the queenside: …b5, …b4 and …a5, with …Qc7 or …Bb7. If White swaps with exd5, take back with the e-pawn. Stockfish about 0.0: level.',
    },
    {
      id: 'nf3-kia-re1',
      name: '2.g3: 6.Nbd2 c5 7.Re1 Nc6',
      group: '2.g3 — the King\'s Indian Attack',
      story: 'White plays Re1 before e4. …Nc6 again: after e4 you are back in the main line.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7', 'd3', 'O-O', 'Nbd2', 'c5',
        {
          san: 'Re1',
          why: 'The rook goes to e1 first, to back up e4 and e5 later.',
        },
        {
          san: 'Nc6',
          why: 'Develop the knight, ready for White\'s e4.',
          arrows: ['c6d4', 'c6e5'],
        },
      ],
      plan:
        'After 8.e4 the position is the main line with Re1 already played: …b5 and …Qc7 or …Bb7, and play on the queenside. If White takes on d5, take back with the e-pawn. Stockfish about 0.0: level.',
    },
    {
      id: 'nf3-kia-nc3',
      name: '2.g3: 6.Nc3 c5',
      group: '2.g3 — the King\'s Indian Attack',
      story: 'White puts the queen\'s knight on c3 instead of d2. …c5 still comes, and against e4, …d4 can kick the knight.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7', 'd3', 'O-O',
        {
          san: 'Nc3',
          why: 'White develops the knight to c3, where it hits d5.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'c5',
          why: 'Take space with …c5, as against Nbd2: …d4 is ready if the knight is in the way.',
          arrows: ['c5d4'],
        },
      ],
      plan:
        'Against 7.e4, …Nc6 or …d4 both work: …d4 kicks the c3 knight and gains space. Then …Nc6, …b5 and play on the queenside. Stockfish about −0.1: level.',
    },
    {
      id: 'nf3-kia-c4',
      name: '2.g3: 6.c4 c5',
      group: '2.g3 — the King\'s Indian Attack',
      story: 'White hits d5 with c4 instead of preparing e4. Answer with …c5: the centre stays balanced.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7', 'd3', 'O-O',
        {
          san: 'c4',
          why: 'White attacks d5 with the c-pawn.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'c5',
          why: 'Claim your share of the queenside with …c5.',
          arrows: ['c5d4'],
        },
      ],
      plan:
        'If cxd5, take back with …exd5: your c8 bishop gets a diagonal. After d4, develop with …Nc6 and keep d5 guarded. Stockfish about 0.0: level.',
    },
    {
      id: 'nf3-kia-4d3',
      name: '2.g3: 4.d3 Be7',
      group: '2.g3 — the King\'s Indian Attack',
      story: 'White plays d3 before castling. Carry on with …Be7 and castle: after O-O it is the main line.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6',
        {
          san: 'd3',
          why: 'White prepares e4 before castling.',
          arrows: ['e2e4:y'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop: castling comes next.',
        },
      ],
      plan: 'After 5.O-O O-O you are in the main line. Against 5.Nbd2, castle too, and play …c5 next. Stockfish about 0.0: level.',
    },
    {
      id: 'nf3-kia-b3',
      name: '2.g3: 5.b3 O-O',
      group: '2.g3 — the King\'s Indian Attack',
      story: 'White adds a second fianchetto with b3. Castle, then …c5 and …Nc6.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7',
        {
          san: 'b3',
          why: 'White prepares Bb2: both bishops on long diagonals.',
          arrows: ['c1b2:y'],
        },
        {
          san: 'O-O',
          why: 'Castle, and see where White\'s c- and d-pawns go.',
        },
      ],
      plan:
        'White plays Bb2 next. Answer with …c5 and …Nc6; if White adds c4, …d4 gains space. Stockfish about +0.15: level.',
    },

    // ─────────────────────────────── 2.g3 with d4 or c4: Catalan set-ups
    {
      id: 'nf3-g3-d4-c4',
      name: '2.g3: 5.d4 O-O 6.c4 c6, a closed Catalan',
      group: '2.g3 — d4 or c4: Catalan set-ups',
      story: 'With d4 and c4, White has a Catalan Opening. Keep the centre closed with …c6, as your Queen\'s Gambit Declined repertoire does.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7',
        {
          san: 'd4',
          why: 'White puts a second pawn in the centre instead of d3.',
          arrows: ['d4e5', 'd4c5'],
        },
        {
          san: 'O-O',
          why: 'Castle first, and see whether c4 comes.',
        },
        {
          san: 'c4',
          why: 'White plays c4: this is the Catalan Opening.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'c6',
          why: 'Back up d5 with a second pawn before the f3 knight moves and frees the g2 bishop.',
          arrows: ['c6d5'],
          detail:
            'This is the closed Catalan, the same position as 1.d4 d5 2.c4 e6 3.Nf3 Nf6 4.g3 Be7 5.Bg2 O-O 6.O-O c6 in your Queen\'s Gambit Declined repertoire. Stockfish slightly prefers 6…dxc4, but …c6 keeps the centre closed and your plan simple.',
        },
      ],
      plan:
        'Your Queen\'s Gambit Declined repertoire plays this position too. Play …Nbd7, …b6 and …Bb7, then free your game with …c5. White plays Qc2, Nbd2 and e4, or b3 and Bb2. Stockfish about +0.3: White a shade better.',
    },
    {
      id: 'nf3-g3-d4-b3',
      name: '2.g3: 5.d4 O-O 6.b3 b6',
      group: '2.g3 — d4 or c4: Catalan set-ups',
      story: 'White fianchettoes the other bishop too. Match it with …b6 and …Bb7.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7', 'd4', 'O-O',
        {
          san: 'b3',
          why: 'White prepares Bb2 and keeps c4 for later.',
          arrows: ['c1b2:y'],
        },
        {
          san: 'b6',
          why: 'Make room for …Bb7, where your bishop meets White\'s on the long diagonal.',
          arrows: ['c8b7:b'],
        },
      ],
      plan:
        '…Bb7, …Nbd7 and …c5. If White plays c4 as well, keep d5 guarded and the c8 bishop on b7. Stockfish about +0.05: level.',
    },
    {
      id: 'nf3-g3-c4-d4',
      name: '2.g3: 5.c4 O-O 6.d4 c6',
      group: '2.g3 — d4 or c4: Catalan set-ups',
      story: 'c4 first, then d4: the same closed Catalan. …c6 again.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7',
        {
          san: 'c4',
          why: 'White hits d5 from the side, as in the Réti.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: White\'s next move, d4, b3 or cxd5, decides the structure.',
        },
        {
          san: 'd4',
          why: 'White plays d4 as well: a Catalan by another move order.',
        },
        'c6',
      ],
      plan: 'The same position as 5.d4 O-O 6.c4 c6: …Nbd7, …b6 and …Bb7, then …c5.',
    },
    {
      id: 'nf3-g3-c4-b3',
      name: '2.g3: 5.c4 O-O 6.b3 b6',
      group: '2.g3 — d4 or c4: Catalan set-ups',
      story: 'White keeps the d-pawn back and fianchettoes on both sides. …b6 and …Bb7 match the bishops.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7', 'c4', 'O-O',
        {
          san: 'b3',
          why: 'White adds the queen\'s fianchetto and keeps the d-pawn at home.',
          arrows: ['c1b2:y'],
        },
        {
          san: 'b6',
          why: 'Prepare …Bb7, to contest the long diagonal.',
          arrows: ['c8b7:b'],
        },
      ],
      plan:
        '…Bb7, …Nbd7 and …c5. If White takes on d5, …exd5 keeps a pawn in the centre. Stockfish about +0.15: level.',
    },
    {
      id: 'nf3-g3-c4-cxd5',
      name: '2.g3: 5.c4 O-O 6.cxd5 exd5',
      group: '2.g3 — d4 or c4: Catalan set-ups',
      story: 'White swaps on d5 at once. Take back with the e-pawn: it frees your c8 bishop.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6', 'O-O', 'Be7', 'c4', 'O-O',
        {
          san: 'cxd5',
          why: 'White swaps the c-pawn for your d-pawn.',
        },
        {
          san: 'exd5',
          why: 'Take back with the e-pawn: a pawn stays on d5, and the c8 bishop\'s diagonal opens.',
          arrows: ['c8f5:b'],
          avoid: [
            {
              san: 'Nxd5',
              why: '6…Nxd5?! leaves you without a pawn on d5: 7.d4 gives White more of the centre (Stockfish about +0.5, against level after …exd5).',
            },
          ],
        },
      ],
      plan:
        'Play …Re8 and …c6 or …a5, and develop the c8 bishop to f5 or g4. Your d5 pawn is solid and the half-open e-file is yours. Stockfish about −0.15: level.',
    },
    {
      id: 'nf3-g3-4c4',
      name: '2.g3: 4.c4 Be7 5.O-O O-O',
      group: '2.g3 — d4 or c4: Catalan set-ups',
      story: 'White plays c4 before castling. …Be7 and castling bring you to the 5.c4 positions.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6',
        {
          san: 'c4',
          why: 'White attacks d5 before castling.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop; castling comes next.',
        },
        {
          san: 'O-O',
          why: 'White castles: the same position as 2.g3 Nf6 3.Bg2 e6 4.O-O Be7 5.c4.',
        },
        'O-O',
      ],
      plan: 'The same position as 4.O-O Be7 5.c4 O-O: …c6 against d4, …b6 against b3, and …exd5 if White swaps on d5.',
    },
    {
      id: 'nf3-g3-4d4',
      name: '2.g3: 4.d4 c5',
      group: '2.g3 — d4 or c4: Catalan set-ups',
      story: 'White plays d4 before castling. …c5 brings you into your 1.d4 d5 lines.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'e6',
        {
          san: 'd4',
          why: 'White takes the centre with d4 before castling.',
          arrows: ['d4e5', 'd4c5'],
        },
        {
          san: 'c5',
          why: 'Hit d4: this is a position from your 1.d4 d5 repertoire.',
          arrows: ['c5d4:r'],
          detail:
            'This is 1.d4 d5 2.Nf3 Nf6 3.g3 c5 4.Bg2 e6, the Pseudo-Catalan. Stockfish rates …c5 within a few hundredths of its first choice, and it joins lines you already know.',
        },
      ],
      plan:
        'Your 1.d4 d5 repertoire takes over: …Nc6, …Be7 and castle. If White plays c4, take with …dxc4: White has to spend time winning the pawn back. Stockfish about +0.3: White a shade better.',
    },
    {
      id: 'nf3-g3-3d4',
      name: '2.g3 Nf6 3.d4 c5',
      group: '2.g3 — d4 or c4: Catalan set-ups',
      story: 'White plays d4 at once. Your 1.d4 d5 repertoire meets 3.g3 with …c5, so play it here too.',
      moves: [
        'Nf3', 'd5', 'g3', 'Nf6',
        {
          san: 'd4',
          why: 'White plays d4: this is 1.d4 d5 2.Nf3 Nf6 3.g3 by another order.',
        },
        {
          san: 'c5',
          why: 'Strike at d4 before White castles, as in your 1.d4 d5 lines.',
          arrows: ['c5d4:r'],
        },
      ],
      plan:
        'This is the Pseudo-Catalan of your 1.d4 d5 repertoire: after Bg2, play …e6, …Nc6, …Be7 and castle. If White plays c4, …dxc4 makes White spend time winning the pawn back. Stockfish about +0.1: level.',
    },

    // ─────────────────────────────── 2.c4: the Réti
    {
      id: 'nf3-reti-g3',
      name: '2.c4 e6 3.g3 Nf6 4.Bg2 Be7 5.O-O O-O',
      group: '2.c4 — the Réti',
      story:
        'Against the Réti, back up d5 with …e6. Against the fianchetto, develop with …Nf6, …Be7 and castle: the same positions as 2.g3 with c4.',
      moves: [
        'Nf3', 'd5',
        {
          san: 'c4',
          why: 'The Réti: White attacks d5 from the side with the c-pawn.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'e6',
          why: 'Back up d5 with the e-pawn, as in the Queen\'s Gambit Declined.',
          arrows: ['e6d5'],
          detail:
            'Stockfish rates 2…d4 about a quarter of a pawn higher and 2…dxc4 about the same as …e6, but …e6 keeps the structure you know. After …dxc4 you can\'t keep the pawn: e3 and Bxc4 win it back, and 3.e3 b5?! 4.a4 c6 5.axb5 cxb5 6.b3 breaks up your queenside (Stockfish about +0.9). If White plays d4, …e6 gives a Queen\'s Gambit Declined. Without d4, play …Nf6, …Be7 and castle; against 3.Nc3 or 3.b3, before e3, …d4 gains space.',
          avoid: [
            {
              san: 'Bg4',
              why: '2…Bg4? leaves b7 without its guard: 3.Qb3 hits it at once, and 3.cxd5 Qxd5 4.Nc3 wins time against your queen (Stockfish about +1.3).',
            },
          ],
        },
        {
          san: 'g3',
          why: 'White prepares Bg2 to add pressure on d5 and b7.',
          arrows: ['f1g2:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop and add a guard to d5.',
          arrows: ['f6d5'],
          detail: '3…dxc4 is Stockfish\'s choice by about a tenth of a pawn. …Nf6 keeps the central tension and your plan simple.',
        },
        {
          san: 'Bg2',
          why: 'The bishop takes the long diagonal, behind the f3 knight for now.',
        },
        'Be7',
        'O-O',
        'O-O',
      ],
      plan: 'The same position as 2.g3 Nf6 3.Bg2 e6 4.O-O Be7 5.c4 O-O: …c6 against d4, …b6 against b3, and …exd5 if White swaps on d5.',
    },
    {
      id: 'nf3-reti-d4',
      name: '2.c4 e6 3.d4 Nf6: a Queen\'s Gambit Declined',
      group: '2.c4 — the Réti',
      story: 'White plays d4: a Queen\'s Gambit Declined. Develop with …Nf6, and your QGD repertoire takes over.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6',
        {
          san: 'd4',
          why: 'White plays d4: with c4 already on the board, this is a Queen\'s Gambit.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop: this is 1.d4 d5 2.c4 e6 3.Nf3 Nf6, a Queen\'s Gambit Declined.',
          arrows: ['f6d5'],
        },
      ],
      plan:
        'Your Queen\'s Gambit Declined repertoire takes over: …Be7 and castle against 4.Nc3, 4.Bg5, 4.g3 and 4.e3, and …exd5 if White swaps on d5.',
    },
    {
      id: 'nf3-reti-e3-nc3',
      name: '2.c4 e6 3.e3 Nf6 4.Nc3 Be7',
      group: '2.c4 — the Réti',
      story: 'White builds quietly with e3 and Nc3. Develop with …Be7 and castle; against d4 it is a Queen\'s Gambit Declined.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6',
        {
          san: 'e3',
          why: 'White backs up a later d4 and opens the f1 bishop.',
          arrows: ['f1d3:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight and guard d5 again.',
          arrows: ['f6d5'],
        },
        {
          san: 'Nc3',
          why: 'The knight attacks d5 a second time.',
          arrows: ['c3d5:r', 'c4d5:r'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop to e7, its Queen\'s Gambit Declined square.',
          detail: 'Stockfish rates …Be7 within a tenth of a pawn of its first choice. e7 is the Queen\'s Gambit Declined square, safe from any knight jump to b5 or e4.',
        },
      ],
      plan:
        'Castle, then …c5, or …b6 and …Bb7 against b3. If White plays d4, castle: it is the Queen\'s Gambit Declined with e3, which your QGD repertoire covers. Stockfish about +0.2: level.',
    },
    {
      id: 'nf3-reti-e3-b3',
      name: '2.c4 e6 3.e3 Nf6 4.b3 Be7 5.Bb2 O-O',
      group: '2.c4 — the Réti',
      story: 'White fianchettoes the queen\'s bishop. Develop with …Be7 and castle; …c5 or …b6 follow.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6', 'e3', 'Nf6',
        {
          san: 'b3',
          why: 'White prepares Bb2, aiming down the long diagonal.',
          arrows: ['c1b2:y'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop: the same set-up as against Nc3.',
        },
        {
          san: 'Bb2',
          why: 'The bishop takes the long diagonal.',
          arrows: ['b2f6:y'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe and your set-up is complete.',
        },
      ],
      plan:
        'White usually plays Nc3 and d4, or Be2 and castles. Play …c5 and …Nc6, or …b6 and …Bb7. Stockfish about +0.1: level.',
    },
    {
      id: 'nf3-reti-e3-d4',
      name: '2.c4 e6 3.e3 Nf6 4.d4 Be7',
      group: '2.c4 — the Réti',
      story: 'White plays d4: a Queen\'s Gambit Declined with e3. …Be7 and castle, as your QGD repertoire does.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6', 'e3', 'Nf6',
        {
          san: 'd4',
          why: 'White plays d4: a quiet Queen\'s Gambit with the e-pawn on e3.',
        },
        {
          san: 'Be7',
          why: 'Develop: this is 1.d4 d5 2.c4 e6 3.Nf3 Nf6 4.e3 Be7.',
        },
      ],
      plan:
        'Your Queen\'s Gambit Declined repertoire takes over: castle, and when White\'s f1 bishop moves, take on c4 and play …c5. Stockfish about +0.1: level.',
    },
    {
      id: 'nf3-reti-cxd5-d4',
      name: '2.c4 e6 3.cxd5 exd5 4.d4 Nf6',
      group: '2.c4 — the Réti',
      story: 'White swaps on d5 and plays d4: the Exchange Variation of the Queen\'s Gambit Declined.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6',
        {
          san: 'cxd5',
          why: 'White takes on d5 at once.',
        },
        {
          san: 'exd5',
          why: 'Take back with the e-pawn: you keep a pawn on d5, and your c8 bishop\'s diagonal opens.',
          arrows: ['c8f5:b'],
          avoid: [
            {
              san: 'Qxd5',
              why: '3…Qxd5?! 4.Nc3 hits the queen, and White develops with gain of time (Stockfish about +0.75).',
            },
          ],
        },
        {
          san: 'd4',
          why: 'White takes the centre: the Exchange Variation of the Queen\'s Gambit Declined.',
        },
        {
          san: 'Nf6',
          why: 'Develop: this is 1.d4 d5 2.c4 e6 3.cxd5 exd5 4.Nf3 Nf6.',
          arrows: ['f6e4'],
        },
      ],
      plan:
        'Your Queen\'s Gambit Declined repertoire takes over: …Be7, castle and …c6, then …Re8 and …Nbd7–f8. The c8 bishop can come to g4, or to f5 while neither a bishop on d3 nor a queen on c2 covers that square. Stockfish about 0.0: level.',
    },
    {
      id: 'nf3-reti-cxd5-g3',
      name: '2.c4 e6 3.cxd5 exd5 4.g3 Nf6 5.Bg2 Be7',
      group: '2.c4 — the Réti',
      story: 'White swaps on d5 and fianchettoes. Develop with …Nf6, …Be7 and castle.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6', 'cxd5', 'exd5',
        {
          san: 'g3',
          why: 'White fianchettoes to press on d5 from g2.',
          arrows: ['f1g2:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight, which also guards d5.',
          arrows: ['f6d5'],
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto.',
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and castle next.',
        },
      ],
      plan:
        'Castle, then …Re8 and …c6 or …a5, and bring the c8 bishop to f5 or g4. Your d5 pawn is solid. Stockfish about −0.1: level.',
    },
    {
      id: 'nf3-reti-b3-bb2',
      name: '2.c4 e6 3.b3 d4 4.Bb2 c5',
      group: '2.c4 — the Réti',
      story: 'Against b3, …d4 takes space and blocks the long diagonal before the bishop gets there. Back it up with …c5.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6',
        {
          san: 'b3',
          why: 'White prepares Bb2 without playing d4.',
          arrows: ['c1b2:y'],
        },
        {
          san: 'd4',
          why: 'Push past c4: the pawn on d4 takes space and blocks the long diagonal.',
          arrows: ['d4e3', 'd4c3'],
          detail:
            'Stockfish rates …d4 more than a third of a pawn better than 3…Nf6. With White\'s d-pawn and e-pawn at home, the d4 pawn cramps White, and …c5 will back it up.',
        },
        {
          san: 'Bb2',
          why: 'The bishop comes to b2 and hits your d4 pawn.',
          arrows: ['b2d4:r'],
        },
        {
          san: 'c5',
          why: 'Back up d4 with the c-pawn.',
          arrows: ['c5d4'],
          detail: 'Stockfish prefers 4…Nc6 by about a fifth of a pawn; …c5 makes d4 safe with a pawn at once.',
          avoid: [
            {
              san: 'e5',
              why: '4…e5? 5.Nxe5: nothing guards the pawn (Stockfish about +1.3).',
            },
          ],
        },
      ],
      plan:
        'Develop with …Nc6 and …Nf6, then …Be7 or …Bd6 and castle. White attacks your pawns with e3 or b4: keep d4 guarded, and if White swaps on d4, take back with the c-pawn. Stockfish about −0.2: level.',
    },
    {
      id: 'nf3-reti-b3-e3',
      name: '2.c4 e6 3.b3 d4 4.e3 c5',
      group: '2.c4 — the Réti',
      story: 'White hits the d4 pawn with e3 at once. Back it up with …c5.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6', 'b3', 'd4',
        {
          san: 'e3',
          why: 'White attacks the d4 pawn with the e-pawn.',
          arrows: ['e3d4:r'],
        },
        {
          san: 'c5',
          why: 'Guard d4 with a pawn, so exd4 can be met by …cxd4.',
          arrows: ['c5d4'],
          avoid: [
            {
              san: 'dxe3',
              why: '4…dxe3? 5.fxe3 gives White more of the centre and the half-open f-file (Stockfish about +0.65).',
            },
          ],
        },
      ],
      plan:
        'If exd4, take back with …cxd4: the pawn on d4 still cramps White. Then …Nc6, …Nf6, …Bd6 and castle. Stockfish about −0.3: level, or a shade better for you.',
    },
    {
      id: 'nf3-reti-nc3',
      name: '2.c4 e6 3.Nc3 d4',
      group: '2.c4 — the Réti',
      story: 'White develops the knight to c3 before playing d4. Push …d4: the knight is kicked and has no good square.',
      moves: [
        'Nf3', 'd5', 'c4', 'e6',
        {
          san: 'Nc3',
          why: 'White develops the knight and attacks d5 a second time.',
          arrows: ['c3d5:r', 'c4d5:r'],
        },
        {
          san: 'd4',
          why: 'Kick the knight and take space.',
          arrows: ['d4c3:r'],
          detail:
            '3…Nf6 is the natural move, but Stockfish rates …d4 more than half a pawn better. The knight has to move first: 4.e3? dxc3 wins it.',
        },
      ],
      plan:
        'If the knight goes to e4, play …e5, then …f5 to chase it again. If it goes to b5, …c5 and …a6 send it back. Then …Nc6 and …Nf6, with …e5 if you haven\'t played it yet: your pawns on d4 and e5 cramp White. Stockfish about −0.5: slightly better for you.',
    },

    // ─────────────────────────────── 2.e4: the Tennison Gambit
    {
      id: 'nf3-tennison-ngxe4',
      name: '2.e4: 5.Qe2 Nc6 6.Ngxe4 Nd4 7.Nxf6+ gxf6',
      group: '2.e4 — the Tennison Gambit',
      story:
        'White gives the e-pawn for quick play against f7. Take it and guard it with …Bf5 and …Nf6. When the queen comes to e2, …Nc6 heads for d4: once a knight takes on e4, …Nd4 hits the queen and eyes c2.',
      moves: [
        'Nf3', 'd5',
        {
          san: 'e4',
          why: 'The Tennison Gambit: White offers the e-pawn.',
          arrows: ['e4d5:r'],
        },
        {
          san: 'dxe4',
          why: 'Take the pawn, which also hits the f3 knight.',
          arrows: ['e4f3:r'],
          detail: 'After …dxe4 Stockfish rates you clearly better. White\'s idea is Ng5, which attacks the e4 pawn and eyes f7.',
        },
        {
          san: 'Ng5',
          why: 'The knight jumps to g5, hitting e4 and eyeing f7.',
          arrows: ['g5e4:r', 'g5f7:y'],
        },
        {
          san: 'Bf5',
          why: 'Guard the e4 pawn with the bishop.',
          arrows: ['f5e4'],
          detail:
            '…Bf5 holds the pawn and keeps …e6 in hand for when f7 needs it. Then …Nf6 against Nc3, …e6 against Bc4, and …Nc6 against Qe2.',
          avoid: [
            {
              san: 'Nf6',
              why: '3…Nf6? 4.Bc4 hits f7 twice, …e6 is the only good answer, and White wins the pawn back (Stockfish about −0.4, against −1.2 after …Bf5). It also allows the Tennison trap 4.d3 exd3 5.Bxd3 h6?? 6.Nxf7 Kxf7 7.Bg6+, winning your queen.',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops and attacks e4 a second time.',
          arrows: ['c3e4:r', 'g5e4:r'],
        },
        {
          san: 'Nf6',
          why: 'Guard e4 a second time with a developing move.',
          arrows: ['f6e4', 'f5e4'],
          avoid: [
            {
              san: 'e6',
              why: '4…e6? 5.Ngxe4: two knights hit e4 and only the bishop guards it, so White wins the pawn back (Stockfish about −0.3, against −1.2 after …Nf6).',
            },
          ],
        },
        {
          san: 'Qe2',
          why: 'The queen adds a third attacker on e4.',
          arrows: ['e2e4:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop and aim the knight at d4, where it hits the queen and c2.',
          arrows: ['c6d4'],
          detail: 'If White takes on e4, …Nd4 comes with a gain of time on the queen. Stockfish rates …Nc6 well ahead of every other move.',
          avoid: [
            {
              san: 'Qd4',
              why: '5…Qd4?? 6.Qb5+ checks and hits b7 and your loose f5 bishop: after …Nbd7 or …c6, Qxf5 wins the bishop, and after …Bd7, Qxb7 wins the a8 rook (Stockfish about +6.7).',
            },
          ],
        },
        {
          san: 'Ngxe4',
          why: 'White wins the pawn back with the g5 knight.',
        },
        {
          san: 'Nd4',
          why: 'Hit the queen: the knight also eyes c2.',
          arrows: ['d4e2:r', 'd4c2:r'],
          detail:
            'If the queen drops back to d1, the e4 knight is attacked twice and guarded once, and …Nxe4 wins a piece. After 7.Qd3, …Qd7 and castling long bring your rook to the d-file, facing White\'s queen.',
        },
        {
          san: 'Nxf6+',
          why: 'White swaps knights with check, the most common reply.',
          arrows: ['f6e8:r'],
        },
        {
          san: 'gxf6',
          why: 'Take back with the g-pawn: the e-pawn is pinned to your king by the queen.',
          arrows: ['e2e7:r'],
        },
      ],
      plan:
        'White\'s queen is attacked by the d4 knight, and c2 is loose: unless the queen goes to d1 or d3 to cover it, …Nxc2+ forks the king and the a1 rook. Then castle long and use the half-open g-file. Stockfish about −7: winning for you.',
    },
    {
      id: 'nf3-tennison-qb5',
      name: '2.e4: 5.Qe2 Nc6 6.Qb5 Qd7',
      group: '2.e4 — the Tennison Gambit',
      story: 'The queen jumps to b5 and hits b7 and your f5 bishop. Guard the bishop with …Qd7: b7 is poisoned.',
      moves: [
        'Nf3', 'd5', 'e4', 'dxe4', 'Ng5', 'Bf5', 'Nc3', 'Nf6', 'Qe2', 'Nc6',
        {
          san: 'Qb5',
          why: 'The queen hits b7 and your f5 bishop at once.',
          arrows: ['b5b7:r', 'b5f5:r'],
        },
        {
          san: 'Qd7',
          why: 'Guard the bishop; …Nd4 comes next.',
          arrows: ['d7f5'],
          avoid: [
            {
              san: 'e6',
              why: '6…e6? lets 7.Qxb7 take a pawn and hit your a8 rook and c6 knight (Stockfish about −1.6, against −3.2 after …Qd7).',
            },
          ],
        },
      ],
      plan:
        'If the queen takes on b7, …Rb8 drives it back and …h6 hits the g5 knight: White loses material. Against 7.Bc4, shut the bishop out of f7 with …e6. Then …Nd4 and castle long. Stockfish about −3.2: winning for you.',
    },
    {
      id: 'nf3-tennison-bc4',
      name: '2.e4: 4.Nc3 Nf6 5.Bc4 e6',
      group: '2.e4 — the Tennison Gambit',
      story: 'The bishop joins the g5 knight against f7. Block it with …e6.',
      moves: [
        'Nf3', 'd5', 'e4', 'dxe4', 'Ng5', 'Bf5', 'Nc3', 'Nf6',
        {
          san: 'Bc4',
          why: 'The bishop joins the g5 knight against f7.',
          arrows: ['c4f7:r', 'g5f7:r'],
        },
        {
          san: 'e6',
          why: 'Block the bishop\'s path to f7.',
          avoid: [
            {
              san: 'Nc6',
              why: '5…Nc6?? 6.Bxf7+ wins a pawn and drags your king into the open (Stockfish about +2.2).',
            },
            {
              san: 'Qd7',
              why: '5…Qd7?? does nothing for f7: 6.Nxf7 wins a pawn and hits the h8 rook (Stockfish about +3.4).',
            },
          ],
        },
      ],
      plan:
        'White tries to win e4 back with Qe2 or f3. Against Qe2, …Qd4 hits the c4 bishop and the f2 pawn; against f3, develop with …Bd6 or …Nbd7. Then …Nc6, …Be7 or …Bd6, and castle. Stockfish about −1.4: clearly better for you.',
    },
    {
      id: 'nf3-tennison-d3',
      name: '2.e4: 4.d3 exd3 5.Bxd3 Bxd3',
      group: '2.e4 — the Tennison Gambit',
      story: 'White gives a second pawn to open lines. Take it, then swap bishops on d3: you stay a pawn up.',
      moves: [
        'Nf3', 'd5', 'e4', 'dxe4', 'Ng5', 'Bf5',
        {
          san: 'd3',
          why: 'White attacks e4 with the d-pawn to open lines.',
          arrows: ['d3e4:r'],
        },
        {
          san: 'exd3',
          why: 'Take a second pawn: White wins one back with Bxd3, and you stay a pawn up.',
        },
        {
          san: 'Bxd3',
          why: 'White takes back and attacks your f5 bishop.',
          arrows: ['d3f5:r'],
        },
        {
          san: 'Bxd3',
          why: 'Swap bishops: yours is attacked, and nothing guards it.',
          avoid: [
            {
              san: 'Nf6',
              why: '5…Nf6?? 6.Bxf5: nothing guards the bishop (Stockfish about +6.1).',
            },
            {
              san: 'h6',
              why: '5…h6?? hits the knight, but 6.Nxf7! Kxf7 7.Bc4+ wins your queen: the check uncovers White\'s queen against yours (Stockfish about +7.1). 6.Bxf5? isn\'t the answer: 6…Qxd1+ 7.Kxd1 hxg5 wins the piece back.',
            },
          ],
        },
      ],
      plan:
        'After 6.cxd3, chase the knight with …h6, then …e6, …Nc6 and …Bd6 or …Be7, a pawn up. After 6.Qxd3, swap queens with …Qxd3: the endgame is a pawn up, and White\'s pawns are split. Stockfish about −1.8: winning for you.',
    },
    {
      id: 'nf3-tennison-4bc4',
      name: '2.e4: 4.Bc4 e6',
      group: '2.e4 — the Tennison Gambit',
      story: 'The bishop and knight both hit f7. …e6 blocks the bishop, and now your queen attacks the g5 knight.',
      moves: [
        'Nf3', 'd5', 'e4', 'dxe4', 'Ng5', 'Bf5',
        {
          san: 'Bc4',
          why: 'White aims the bishop at f7, which the g5 knight attacks too.',
          arrows: ['c4f7:r', 'g5f7:r'],
        },
        {
          san: 'e6',
          why: 'Block the diagonal to f7; your queen now eyes the g5 knight.',
          arrows: ['d8g5:r'],
          avoid: [
            {
              san: 'Nf6',
              why: '4…Nf6?? 5.Nxf7! forks your queen and the h8 rook (Stockfish about +3.6); 5.Bxf7+ also wins a pawn and strands your king.',
            },
          ],
        },
      ],
      plan:
        'Watch the g5 knight: if White plays 5.Nc3, …Qxg5 wins it. Against 5.d3, take with …exd3, then …Be7, …Nf6 and castle. Stockfish about −2.4: winning for you.',
    },
    {
      id: 'nf3-tennison-qe2',
      name: '2.e4: 4.Qe2 Nc6',
      group: '2.e4 — the Tennison Gambit',
      story: 'The queen attacks e4 before the knight comes to c3. Develop with …Nc6, ready for …Nd4.',
      moves: [
        'Nf3', 'd5', 'e4', 'dxe4', 'Ng5', 'Bf5',
        {
          san: 'Qe2',
          why: 'The queen attacks e4 and eyes b5.',
          arrows: ['e2e4:r', 'e2b5:y'],
        },
        {
          san: 'Nc6',
          why: 'Develop and aim at d4, where the knight hits the queen and c2.',
          arrows: ['c6d4'],
          avoid: [
            {
              san: 'Nf6',
              why: '4…Nf6? 5.Qb5+ checks and hits b7, and White wins time (Stockfish about −1.2, against −2.1 after …Nc6).',
            },
          ],
        },
      ],
      plan:
        'If 5.Nxe4, …Nd4 hits the queen and c2. If 5.Qb5, guard the bishop with …Qd7, as after 4.Nc3 Nf6 5.Qe2 Nc6 6.Qb5. Then …Nf6 and castle long. Stockfish about −2.5: winning for you.',
    },

    // ─────────────────────────────── 2.d4 and 2.Nc3: into your 1.d4 lines
    {
      id: 'nf3-d4',
      name: '2.d4 Nf6',
      group: '2.d4 and 2.Nc3',
      story: 'White plays d4: a queen\'s pawn game. …Nf6 brings you into your 1.d4 d5 repertoire.',
      moves: [
        'Nf3', 'd5',
        {
          san: 'd4',
          why: 'White plays d4: a queen\'s pawn game by another move order.',
          arrows: ['d4e5', 'd4c5'],
        },
        {
          san: 'Nf6',
          why: 'Develop as against 1.d4: this is 1.d4 d5 2.Nf3 Nf6.',
          arrows: ['f6e4'],
        },
      ],
      plan:
        'Your 1.d4 d5 repertoire takes over: …e6 and …c5 against the London, the Colle and the Torre, …c5 against 3.g3, and …e6, the Queen\'s Gambit Declined, against 3.c4.',
    },
    {
      id: 'nf3-nc3',
      name: '2.Nc3 Nf6 3.d4 e6',
      group: '2.d4 and 2.Nc3',
      story: 'White puts the queen\'s knight in front of the c-pawn. Develop with …Nf6; after d4, …e6 joins your 1.d4 d5 lines.',
      moves: [
        'Nf3', 'd5',
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight in front of the c-pawn.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop and keep e4 covered.',
          arrows: ['f6e4'],
          detail: 'Stockfish rates 2…d4 a shade higher, but …Nf6 is just as sound and keeps your usual set-up.',
        },
        {
          san: 'd4',
          why: 'White plays d4: this is 1.d4 d5 2.Nc3 Nf6 3.Nf3.',
        },
        {
          san: 'e6',
          why: 'Open your f8 bishop, so …Be7 is ready against Bg5.',
          arrows: ['f8e7:b'],
        },
      ],
      plan:
        'This is 2.Nf3 Nf6 3.Nc3 e6 in your 1.d4 d5 repertoire: against Bg5, …Be7 breaks the pin; otherwise …c5 and castle. Stockfish about −0.2: level.',
    },

    // ─────────────────────────────── 2.e3
    {
      id: 'nf3-e3-c4',
      name: '2.e3 Nf6 3.c4 e6',
      group: '2.e3',
      story: 'White plays e3 and then c4. …e6 reaches the Réti with 3.e3.',
      moves: [
        'Nf3', 'd5',
        {
          san: 'e3',
          why: 'White opens the f1 bishop and keeps d4 and c4 in reserve.',
        },
        {
          san: 'Nf6',
          why: 'Develop and keep watch on e4.',
          arrows: ['f6e4'],
        },
        {
          san: 'c4',
          why: 'White hits d5 with the c-pawn: a Réti with e3.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'e6',
          why: 'Back up d5: this is 2.c4 e6 3.e3 Nf6.',
          arrows: ['e6d5'],
        },
      ],
      plan: 'The same position as 2.c4 e6 3.e3 Nf6: …Be7 against Nc3, b3 and d4, then castle.',
    },
    {
      id: 'nf3-e3-d4',
      name: '2.e3 Nf6 3.d4 e6',
      group: '2.e3',
      story: 'White plays d4: the Colle by another move order. …e6, and your 1.d4 d5 repertoire takes over.',
      moves: [
        'Nf3', 'd5', 'e3', 'Nf6',
        {
          san: 'd4',
          why: 'White plays d4: the Colle System.',
        },
        {
          san: 'e6',
          why: 'The Colle answer: …e6 now and …c5 next.',
          arrows: ['f8d6:b'],
        },
      ],
      plan: 'This is 1.d4 d5 2.Nf3 Nf6 3.e3 e6, the Colle, in your 1.d4 d5 repertoire: …c5, …Nc6, …Bd6 and castle.',
    },
    {
      id: 'nf3-e3-b3',
      name: '2.e3 Nf6 3.b3 e6 4.Bb2 Be7',
      group: '2.e3',
      story: 'White adds b3 and Bb2. Develop with …e6 and …Be7: the same position as 2.b3 Nf6 3.Bb2 e6 4.e3 Be7.',
      moves: [
        'Nf3', 'd5', 'e3', 'Nf6',
        {
          san: 'b3',
          why: 'White prepares Bb2 behind the e3 pawn.',
          arrows: ['c1b2:y'],
        },
        {
          san: 'e6',
          why: 'Back up d5, as in every line: …Be7 and castling follow.',
          arrows: ['e6d5'],
        },
        {
          san: 'Bb2',
          why: 'The bishop goes to b2: the same position as 2.b3 Nf6 3.Bb2 e6 4.e3.',
        },
        'Be7',
      ],
      plan: 'The same position as 2.b3 Nf6 3.Bb2 e6 4.e3 Be7: castle next, then …c5 or …b6 and …Bb7.',
    },

    // ─────────────────────────────── 2.b3: the Nimzo-Larsen Attack
    {
      id: 'nf3-b3-be2',
      name: '2.b3 Nf6 3.Bb2 e6 4.e3 Be7 5.Be2 O-O',
      group: '2.b3 — the Nimzo-Larsen Attack',
      story: 'White fianchettoes the queen\'s bishop. Develop with …Nf6, …e6 and …Be7, and castle.',
      moves: [
        'Nf3', 'd5',
        {
          san: 'b3',
          why: 'White prepares Bb2, aiming at e5 and your kingside.',
          arrows: ['c1b2:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop: the knight also stands in the bishop\'s way on the long diagonal.',
          arrows: ['f6e4'],
        },
        {
          san: 'Bb2',
          why: 'The bishop comes to b2, aimed at your f6 knight.',
          arrows: ['b2f6:y'],
        },
        {
          san: 'e6',
          why: 'Back up d5 and free your f8 bishop.',
          arrows: ['e6d5', 'f8e7:b'],
          detail:
            'Stockfish rates 3…Bf5 and 3…Bg4 a shade higher, since they bring the c8 bishop out before …e6 shuts it in. …e6 keeps your one set-up; the bishop comes out later with …b6 and …Bb7.',
        },
        {
          san: 'e3',
          why: 'White opens the f1 bishop and keeps d4 for later.',
        },
        {
          san: 'Be7',
          why: 'Bring the bishop out, so you can castle.',
        },
        {
          san: 'Be2',
          why: 'A quiet bishop move: White gets ready to castle.',
        },
        {
          san: 'O-O',
          why: 'Castle: your set-up is complete.',
        },
      ],
      plan: 'Play …c5 and …Nc6, or …b6 and …Bb7. White usually plays c4 and castles. Stockfish about 0.0: level.',
    },
    {
      id: 'nf3-b3-d4',
      name: '2.b3 Nf6 3.Bb2 e6 4.e3 Be7 5.d4 O-O',
      group: '2.b3 — the Nimzo-Larsen Attack',
      story: 'White adds d4: a Colle-Zukertort set-up. Castle, then …b6 and …c5.',
      moves: [
        'Nf3', 'd5', 'b3', 'Nf6', 'Bb2', 'e6', 'e3', 'Be7',
        {
          san: 'd4',
          why: 'White adds d4: pawns on d4 and e3, with the bishop on b2.',
        },
        {
          san: 'O-O',
          why: 'Castle; …c5 can hit d4 later.',
        },
      ],
      plan:
        'Play …b6 and …Bb7, then …c5. White\'s plan is Bd3, Nbd2 and Ne5, aiming at your king. Stockfish about 0.0: level.',
    },
    {
      id: 'nf3-b3-c4',
      name: '2.b3 Nf6 3.Bb2 e6 4.e3 Be7 5.c4 O-O',
      group: '2.b3 — the Nimzo-Larsen Attack',
      story: 'White hits d5 with c4. Castle: the same position as the Réti with b3 and e3.',
      moves: [
        'Nf3', 'd5', 'b3', 'Nf6', 'Bb2', 'e6', 'e3', 'Be7',
        {
          san: 'c4',
          why: 'White adds c4 against your d5 pawn.',
          arrows: ['c4d5:r'],
        },
        'O-O',
      ],
      plan: 'The same position as 2.c4 e6 3.e3 Nf6 4.b3 Be7 5.Bb2 O-O: play …c5 and …Nc6, or …b6 and …Bb7. Stockfish about +0.1: level.',
    },
    {
      id: 'nf3-b3-g3',
      name: '2.b3 Nf6 3.Bb2 e6 4.g3 Be7',
      group: '2.b3 — the Nimzo-Larsen Attack',
      story: 'White fianchettoes on both sides. Develop with …Be7 and castle.',
      moves: [
        'Nf3', 'd5', 'b3', 'Nf6', 'Bb2', 'e6',
        {
          san: 'g3',
          why: 'White prepares a second fianchetto with Bg2.',
          arrows: ['f1g2:y'],
        },
        {
          san: 'Be7',
          why: 'Develop and castle next.',
        },
      ],
      plan: 'Castle, then …c5 and …Nc6. Your pawns on c5 and d5 take the centre while White\'s bishops sit on the long diagonals. Stockfish about 0.0: level.',
    },

    // ─────────────────────────────── 2.d3 and 2.c3
    {
      id: 'nf3-d3-g3',
      name: '2.d3 Nf6 3.g3 e6 4.Bg2 Be7',
      group: '2.d3 and 2.c3',
      story: 'White plays d3 first, then the fianchetto: the King\'s Indian Attack by another order.',
      moves: [
        'Nf3', 'd5',
        {
          san: 'd3',
          why: 'White prepares e4, the Old Indian Attack.',
          arrows: ['e2e4:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop: e4 is now covered twice.',
          arrows: ['f6e4', 'd5e4'],
        },
        {
          san: 'g3',
          why: 'White heads for the King\'s Indian Attack set-up.',
          arrows: ['f1g2:y'],
        },
        {
          san: 'e6',
          why: 'Your usual set-up: …e6, …Be7 and castle.',
          arrows: ['e6d5'],
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto: the same position as 2.g3 Nf6 3.Bg2 e6 4.d3.',
        },
        'Be7',
      ],
      plan: 'The same position as 2.g3 Nf6 3.Bg2 e6 4.d3 Be7: after 5.O-O O-O you are in the main line of the King\'s Indian Attack.',
    },
    {
      id: 'nf3-d3-nbd2',
      name: '2.d3 Nf6 3.Nbd2 c5 4.e4 Nc6',
      group: '2.d3 and 2.c3',
      story: 'White prepares e4 with Nbd2 before the fianchetto. Take space with …c5, and meet e4 with …Nc6.',
      moves: [
        'Nf3', 'd5', 'd3', 'Nf6',
        {
          san: 'Nbd2',
          why: 'White develops the knight to d2, ready to support e4.',
          arrows: ['d2e4:y'],
        },
        {
          san: 'c5',
          why: 'Take queenside space before White\'s e4.',
          arrows: ['c5d4'],
          detail: 'Stockfish rates …c5 about a quarter of a pawn above 3…e6 here. Against e4 you answer …Nc6, and later …e5 takes your share of the centre.',
        },
        {
          san: 'e4',
          why: 'White strikes at d5 with the e-pawn.',
          arrows: ['e4d5:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop and add a guard to d4 and e5.',
          arrows: ['c6d4', 'c6e5'],
          avoid: [
            {
              san: 'dxe4',
              why: '4…dxe4?! 5.dxe4 frees White\'s game: Bb5 and e5 follow, and your f6 knight is driven away (Stockfish about +0.35, against about −0.4 after …Nc6).',
            },
          ],
        },
      ],
      plan:
        'Against g3 and Bg2, take the centre with …e5, then …Be7 and castle: your pawns on c5, d5 and e5 cramp White. If White swaps on d5, take back with the knight. Stockfish about −0.5: slightly better for you.',
    },
    {
      id: 'nf3-c3',
      name: '2.c3 Nf6',
      group: '2.d3 and 2.c3',
      story: 'White prepares d4 and frees the queen\'s path to b3. Develop with …Nf6.',
      moves: [
        'Nf3', 'd5',
        {
          san: 'c3',
          why: 'White prepares d4 and opens a path for the queen to b3.',
          arrows: ['d1b3:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight: after d4 you are in your 1.d4 d5 lines.',
          arrows: ['f6e4'],
          detail:
            '2…Bg4 is playable, but 3.Qb3 hits b7, and the simplest way to hold it is …Bc8, a move back. …Nf6 keeps your set-up.',
        },
      ],
      plan:
        'After d4, play …e6: this is 1.d4 d5 2.c3 Nf6 3.Nf3 e6 in your 1.d4 d5 repertoire. Against d3 or g3, play …e6, …Be7 and castle, as against the King\'s Indian Attack. Stockfish about 0.0: level.',
    },
  ],
};
