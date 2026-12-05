import type { Repertoire } from './types';
import { blackBerlinMeta } from './black-berlin.meta';

export const blackBerlinRepertoire: Repertoire = {
  ...blackBerlinMeta,
  intro:
    'Against 3.Bb5 you play 3…Nf6, the Berlin Defence, and hit e4 at once. When White castles you take e4 as well. ' +
    'After 5.d4 the queens come off early in the Berlin endgame, where your bishop pair makes up for the lost right to castle; after 5.Re1 you give the pawn back and develop calmly. ' +
    'Against the quiet 4.d3, play …Bc5, …d6 and castle. Against 4.Nc3, 4…Nd4 takes you into the Four Knights Rubinstein.',
  principles: [
    {
      title: 'Take e4 when it is loose',
      body: 'After 4.O-O nothing guards e4, so …Nxe4. When the knight is attacked, drop it back to d6, where it hits the b5 bishop.',
    },
    {
      title: 'Recapture with the d-pawn',
      body: 'When White takes on c6, take back with the d-pawn. Your c8 bishop is free, and your queen and rooks get the half-open d-file. The doubled c-pawns matter little while you have two bishops.',
    },
    {
      title: 'The Berlin endgame',
      body: 'After the queens come off, put your king on e8 (or c8 behind …Bd7) and develop with …Be7 or …Be6. …h6 keeps White off g5, and …Nh4 swaps off White\'s knight. White has the extra kingside pawn; you have the bishops. Later …b6 and …c5 free your queenside.',
    },
    {
      title: 'Punish an early Nxe5',
      body: 'If White takes on c6 and grabs e5, …Qd4 hits the knight and e4. With your bishop on c5, it threatens mate on f2 as well.',
    },
    {
      title: 'Against d3: …Bc5, …d6 and castle',
      body: 'Guard e5 with …d6 before you castle, so Bxc6 and Nxe5 wins nothing. After c3, castle, then drop the bishop to b6, where it stays safe when d4 comes. Against Bg5, ask the bishop with …h6.',
    },
    {
      title: 'Watch the e-file',
      body: 'While your king is on e8, a white rook or queen on the e-file can pin your pieces. Guard a bishop on e7 before you castle, and check for Nxc6 or Rxe7 tricks first.',
    },
  ],
  lines: [
    // ─────────────────────────────── 4.O-O Nxe4 5.Re1
    {
      id: 'bb-re1',
      name: '5.Re1 Nd6 6.Nxe5 Be7 7.Bf1: the main line',
      group: '4.O-O Nxe4 — 5.Re1',
      story:
        'White castles and you take e4. When Re1 hits the knight, drop it to d6. White wins the pawn back on e5, the knights come off, and …Bf6, …Nf5 and …d5 give you a calm, level game.',
      moves: [
        ...blackBerlinMeta.trunk,
        {
          san: 'O-O',
          why: 'White castles and leaves e4 without a defender.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nxe4',
          why: 'Take the pawn: nothing guards e4.',
          arrows: ['f6e4'],
          detail:
            'This is the main line of the Berlin, and Stockfish\'s top choice. White wins the pawn back with Re1 or d4, but your pieces come out with gain of time.',
        },
        {
          san: 'Re1',
          why: 'White attacks your e4 knight with the rook.',
          arrows: ['e1e4:r'],
        },
        {
          san: 'Nd6',
          why: 'Drop back to d6, where the knight hits the b5 bishop.',
          arrows: ['d6b5:r'],
          avoid: [
            {
              san: 'f5',
              why: '5…f5? props up the knight but opens your king: 6.Bxc6 bxc6 7.d3 drives the knight away and White wins e5 (Stockfish about +2.0).',
            },
          ],
        },
        {
          san: 'Nxe5',
          why: 'White wins the pawn back.',
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle.',
          detail: '6…Nxe5 7.Rxe5+ Be7 is just as good and often leads to the same position.',
        },
        {
          san: 'Bf1',
          why: 'The bishop drops back to guard the king, out of reach of your d6 knight.',
        },
        {
          san: 'Nxe5',
          why: 'Swap off White\'s strong e5 knight.',
        },
        {
          san: 'Rxe5',
          why: 'White recaptures with the rook.',
        },
        {
          san: 'O-O',
          why: 'Castle. Your king is safe and your pieces are free.',
        },
        {
          san: 'd4',
          why: 'White takes space in the centre and frees the c1 bishop.',
        },
        {
          san: 'Bf6',
          why: 'Hit the e5 rook. Once the rook steps back, the bishop bears down on d4.',
          arrows: ['f6e5:r'],
        },
        {
          san: 'Re1',
          why: 'The rook goes back to e1.',
        },
        {
          san: 'Nf5',
          why: 'Put more pressure on d4, the pawn White must keep guarded.',
          arrows: ['f5d4:r', 'f6d4:r'],
          detail: '10…Re8 is just as good. With …Nf5 the plan is simple: c3 comes to guard d4, and then …d5 fixes the centre.',
        },
        {
          san: 'c3',
          why: 'White guards d4 with a pawn.',
        },
        {
          san: 'd5',
          why: 'Claim your share of the centre and open the c8 bishop.',
          arrows: ['c8e6:b'],
        },
      ],
      plan:
        'A symmetrical, level game. Play …c6 to back up d5, …Re8 and …Bd7 or …Be6, and a knight on d6 or f5 eyes e4 and d4. White has no weaknesses to attack, and neither do you. Stockfish about +0.15: level.',
    },
    {
      id: 'bb-re1-nxc6',
      name: '5.Re1: 7.Nxc6 dxc6 8.Bf1',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White swaps on c6 at once. Take back with the d-pawn and castle: your bishops are free and the game is level.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Nxe5', 'Be7',
        {
          san: 'Nxc6',
          why: 'White takes your knight, attacking your queen and bishop.',
          arrows: ['c6d8:r', 'c6e7:r'],
        },
        {
          san: 'dxc6',
          why: 'Recapture with the d-pawn: it frees your c8 bishop.',
          arrows: ['c8g4:b'],
          avoid: [
            {
              san: 'Nxb5',
              why: '7…Nxb5?? 8.Nxd8 Kxd8 9.Rxe7! Kxe7 10.Qe2+ and Qxb5: White has queen, rook, bishop and knight against your two rooks and bishop (Stockfish about +9).',
            },
          ],
        },
        {
          san: 'Bf1',
          why: 'The attacked bishop drops back to guard the king.',
        },
        {
          san: 'O-O',
          why: 'Castle, and get ready for …Re8 or …Nf5.',
          detail: '8…Nf5 is a shade stronger, but castling is natural and keeps the game level.',
        },
      ],
      plan:
        'Play …Re8, …Bf8 and …Nf5 or …Bf5. If d4, …Nf5 hits it. The doubled c-pawns are harmless: they cover d5 and b5, and your bishops have open lines. Stockfish about +0.1: level.',
    },
    {
      id: 'bb-re1-nxc6-ba4',
      name: '5.Re1: 7.Nxc6 dxc6 8.Ba4',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White drops the bishop to a4, where it eyes your c6 pawn. Castle, and …Bf5 and …Re8 finish your development.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Nxe5', 'Be7', 'Nxc6', 'dxc6',
        {
          san: 'Ba4',
          why: 'The bishop drops back to a4 and eyes your c6 pawn.',
          arrows: ['a4c6:y'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king leaves the e-file. The bishop still hits c6, but your b7 pawn guards it.',
        },
      ],
      plan: 'Play …Bf5, …Re8 and …Bf8 or …Bh4, and …Nf5 when d4 comes. Stockfish about 0.0: level.',
    },
    {
      id: 'bb-re1-bxc6-late',
      name: '5.Re1: 7.Bxc6 dxc6',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White takes on c6 after Nxe5. Recapture with the d-pawn: it is the same position as 6.Bxc6 dxc6 7.Nxe5 Be7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Nxe5', 'Be7',
        {
          san: 'Bxc6',
          why: 'White gives up the bishop for your knight.',
        },
        {
          san: 'dxc6',
          why: 'Take back towards the centre and free your c8 bishop.',
          avoid: [
            {
              san: 'bxc6',
              why: '7…bxc6?! leaves your pawns weaker, and the d7 pawn still blocks your c8 bishop\'s diagonal to g4 (Stockfish about +0.4).',
            },
          ],
        },
      ],
      plan: 'This is the same position as 6.Bxc6 dxc6 7.Nxe5 Be7: castle, and see those lines.',
    },
    {
      id: 'bb-re1-ba4',
      name: '5.Re1: 7.Ba4',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White keeps the bishop with Ba4. Swap knights on e5 and castle: White has nothing.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Nxe5', 'Be7',
        {
          san: 'Ba4',
          why: 'The bishop steps back but keeps its eye on your c6 knight.',
          arrows: ['a4c6:y'],
        },
        {
          san: 'Nxe5',
          why: 'Swap off White\'s strong knight.',
        },
        {
          san: 'Rxe5',
          why: 'White recaptures.',
        },
        {
          san: 'O-O',
          why: 'Castle. Next …Nc4 or …Bf6 chases the rook.',
          arrows: ['d6c4:b', 'e7f6:b'],
        },
      ],
      plan: 'Chase the e5 rook with …Nc4 or …Bf6, then take the centre with …d5. The knight can go on to b6 to swap off the a4 bishop. Stockfish about −0.1: level.',
    },
    {
      id: 'bb-re1-bd3',
      name: '5.Re1: 7.Bd3',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White puts the bishop on d3, aiming at your kingside. Swap on e5 and castle; …c6 and …Bf6 come next.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Nxe5', 'Be7',
        {
          san: 'Bd3',
          why: 'The bishop retreats to aim at your kingside.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'Nxe5',
          why: 'Swap knights first.',
        },
        {
          san: 'Rxe5',
          why: 'White takes back.',
        },
        {
          san: 'O-O',
          why: 'Castle. White\'s d3 bishop blocks the d-pawn.',
        },
      ],
      plan: 'Play …c6, …Bf6 and …Re8, or …Ne8 and …d5. White\'s queenside is slow to develop while the bishop blocks the d-pawn. Stockfish about −0.1: level.',
    },
    {
      id: 'bb-re1-nc3',
      name: '5.Re1: 7.Nc3',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White develops instead of moving the b5 bishop. Swap your knight for it, swap on e5 and castle: you have the bishop pair.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Nxe5', 'Be7',
        {
          san: 'Nc3',
          why: 'White develops, and the knight now guards the b5 bishop: …Nxb5 is a trade, not a free piece.',
          arrows: ['d6b5:r'],
        },
        {
          san: 'Nxb5',
          why: 'Take the bishop: you get the bishop pair.',
        },
        {
          san: 'Nxb5',
          why: 'White recaptures.',
        },
        {
          san: 'Nxe5',
          why: 'Now swap off the e5 knight.',
        },
        {
          san: 'Rxe5',
          why: 'White takes back.',
        },
        {
          san: 'O-O',
          why: 'Castle. The b5 knight can\'t do much on its own.',
        },
      ],
      plan: 'Play …d6 and …Bf6, and …c6 to kick the knight. You have the bishop pair in an open position: Stockfish about −0.3, slightly better for you.',
    },
    {
      id: 'bb-re1-bxc6',
      name: '5.Re1: 6.Bxc6 dxc6 7.Nxe5 Be7 8.d4',
      group: '4.O-O Nxe4 — 5.Re1',
      story:
        'White swaps on c6 and wins the pawn back with Nxe5. Develop with …Be7 and castle: your two bishops make up for the doubled c-pawns.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6',
        {
          san: 'Bxc6',
          why: 'White gives up the bishop so that the knight can take e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'dxc6',
          why: 'Recapture with the d-pawn: your c8 bishop gets an open diagonal.',
          arrows: ['c8g4:b'],
          avoid: [
            {
              san: 'bxc6',
              why: '6…bxc6?! 7.Nxe5 leaves your pawns broken, and your d7 pawn still blocks the c8 bishop\'s path to g4 (Stockfish about +0.5).',
            },
          ],
        },
        {
          san: 'Nxe5',
          why: 'White wins the pawn back. Material is level.',
        },
        {
          san: 'Be7',
          why: 'Develop, and castle next.',
          detail:
            'This is the Berlin pawn structure. White has four pawns against your three on the kingside, while your queenside pawns are doubled. In return you have the bishop pair and easy development.',
        },
        {
          san: 'd4',
          why: 'White takes the centre.',
        },
        {
          san: 'O-O',
          why: 'Castle. Next …Re8 and …Bf8, or …Nf5 to hit d4.',
        },
      ],
      plan:
        'Play …Re8, …Bf8 and …Nf5 or …Bf5. If the knight stays on e5, …f6 kicks it. You are fully developed, and the bishops will tell later. Stockfish about −0.3: a shade better for you.',
    },
    {
      id: 'bb-re1-bxc6-qe2',
      name: '5.Re1: 6.Bxc6 dxc6 7.Nxe5 Be7 8.Qe2',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White lines up queen and rook on the e-file. Don\'t castle yet: …Nf5 guards your bishop first.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Bxc6', 'dxc6', 'Nxe5', 'Be7',
        {
          san: 'Qe2',
          why: 'White stacks queen and rook on the e-file, behind the knight.',
          arrows: ['e2e7:r'],
        },
        {
          san: 'Nf5',
          why: 'Guard the e7 bishop, so the e-file holds no tricks.',
          arrows: ['f5e7'],
          avoid: [
            {
              san: 'O-O',
              why: '8…O-O? 9.Nxc6! uncovers the queen and rook on your bishop: after 9…bxc6 10.Qxe7 White is a pawn up (Stockfish about +0.8).',
            },
          ],
        },
      ],
      plan: 'Castle next, then …Re8 and …Be6 or …Bd7. White\'s pieces have nothing to hit. Stockfish about −0.5: slightly better for you.',
    },
    {
      id: 'bb-re1-bxc6-nc3',
      name: '5.Re1: 6.Bxc6 dxc6 7.Nxe5 Be7 8.Nc3',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White develops the last knight. White\'s queen is not behind the e1 rook, so castling is safe.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Bxc6', 'dxc6', 'Nxe5', 'Be7',
        {
          san: 'Nc3',
          why: 'White develops the knight.',
        },
        {
          san: 'O-O',
          why: 'Castle: nothing of yours is loose.',
        },
      ],
      plan: 'Play …Re8 and …Bf8, then …f6 to kick the e5 knight, or …Nf5–d4. Stockfish about −0.3: level, or a shade better for you.',
    },
    {
      id: 'bb-re1-bxc6-d3',
      name: '5.Re1: 6.Bxc6 dxc6 7.Nxe5 Be7 8.d3',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White opens the c1 bishop with d3. Castle, then …Re8 and …Be6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Bxc6', 'dxc6', 'Nxe5', 'Be7',
        {
          san: 'd3',
          why: 'White opens the c1 bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle, then bring the rook to e8.',
        },
      ],
      plan: 'Play …Re8, …Be6 and …Nf5. If the knight stays on e5, …f6 chases it. Stockfish about −0.2: level.',
    },
    {
      id: 'bb-re1-rxe5-qe2',
      name: '5.Re1: 6.Bxc6 dxc6 7.Rxe5+ Be7 8.Qe2',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White takes e5 with the rook, with check. Block with …Be7, and after Qe2 guard the bishop with …Nf5 before you castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Bxc6', 'dxc6',
        {
          san: 'Rxe5+',
          why: 'White takes the pawn with the rook, with check.',
          arrows: ['e5e8:r'],
        },
        {
          san: 'Be7',
          why: 'Block the check with a developing move.',
          avoid: [
            {
              san: 'Be6',
              why: '7…Be6? 8.Nd4! hits the bishop, and Nxe6 wins a pawn and wrecks your pawns (Stockfish about +0.7).',
            },
          ],
        },
        {
          san: 'Qe2',
          why: 'White piles up on your pinned bishop.',
          arrows: ['e2e7:r', 'e5e7:r'],
        },
        {
          san: 'Nf5',
          why: 'Guard the bishop again, so the pin costs you nothing.',
          arrows: ['f5e7'],
          avoid: [
            {
              san: 'O-O',
              why: '8…O-O?? 9.Rxe7: the bishop is lost, as …Qxe7 Qxe7 drops your queen (Stockfish about +5.9).',
            },
          ],
        },
      ],
      plan: 'Castle next, then …Be6 and …Qd7. The rook on e5 will have to step back. Stockfish about −0.5: slightly better for you.',
    },
    {
      id: 'bb-re1-rxe5-d4',
      name: '5.Re1: 6.Bxc6 dxc6 7.Rxe5+ Be7 8.d4',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White grabs the centre after Rxe5+. Castle at once: nothing is pinned now.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Bxc6', 'dxc6', 'Rxe5+', 'Be7',
        {
          san: 'd4',
          why: 'White takes the centre and frees the c1 bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king leaves the e-file and the bishop is safe.',
        },
      ],
      plan: 'Play …Re8 and …Bf8 to swap off White\'s active rook, then …Bf5 or …Nf5 to hit d4. Stockfish about −0.5: slightly better for you.',
    },
    {
      id: 'bb-re1-rxe5-qe1',
      name: '5.Re1: 6.Bxc6 dxc6 7.Rxe5+ Be7 8.Qe1',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White backs up the rook with Qe1. Kick it with …f6: it has no good square, and you gain time.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Bxc6', 'dxc6', 'Rxe5+', 'Be7',
        {
          san: 'Qe1',
          why: 'White lines up the queen behind the rook.',
          arrows: ['e1e7:r'],
        },
        {
          san: 'f6',
          why: 'Kick the rook: it has no good square on the e-file.',
          arrows: ['f6e5:r'],
          detail: 'This is stronger than the natural 8…Be6. The rook has to give ground, and your next moves come with gain of time.',
        },
      ],
      plan: 'After the rook retreats, …Nf5 or …Bg4 hits it again. Then castle and play …Re8. Stockfish about −0.7: clearly better for you.',
    },
    {
      id: 'bb-re1-d4',
      name: '5.Re1: 6.Bxc6 dxc6 7.d4',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White plays d4 instead of taking e5. Push on with …e4: you keep the extra pawn, and after Nc3 …f5 holds it.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Bxc6', 'dxc6',
        {
          san: 'd4',
          why: 'White opens lines instead of taking e5 at once.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'e4',
          why: 'Push the pawn on to e4: it attacks the f3 knight and keeps your extra pawn.',
          arrows: ['e4f3:r'],
          detail: 'For now the pawn is pinned to your king and can\'t take on f3. Once you play …Be7, the threat is real.',
          avoid: [
            {
              san: 'Be7',
              why: '7…Be7?! 8.dxe5 gives White the pawn back and the game is level, while …e4 keeps you a pawn up (Stockfish about −0.1 against −0.75).',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops and attacks e4 a second time.',
          arrows: ['c3e4:r'],
        },
        {
          san: 'f5',
          why: 'Hold e4 with a pawn. You stay a pawn up.',
          arrows: ['f5e4'],
        },
      ],
      plan: 'Play …Be7 and castle, then …Be6 and …Nf7. If White\'s knight jumps to e5, …Nf7 or …Be6 meets it. You are a clean pawn up: Stockfish about −0.8, clearly better for you.',
    },
    {
      id: 'bb-re1-ba4-early',
      name: '5.Re1 Nd6 6.Ba4',
      group: '4.O-O Nxe4 — 5.Re1',
      story: 'White keeps the bishop before taking on e5. Develop with …Be7: after Nxe5 you are back in the 7.Ba4 line.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6',
        {
          san: 'Ba4',
          why: 'White keeps the bishop and the pressure on c6.',
          arrows: ['a4c6:y'],
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle. If White takes e5, you swap knights there.',
        },
        {
          san: 'Nxe5',
          why: 'White takes the pawn.',
        },
        'Nxe5',
        'Rxe5',
        'O-O',
      ],
      plan: 'This is the same position as 6.Nxe5 Be7 7.Ba4 Nxe5 8.Rxe5 O-O: see that line.',
    },

    // ─────────────────────────────── 4.O-O Nxe4 5.d4: the Berlin endgame
    {
      id: 'bb-endgame',
      name: 'Berlin endgame: 9.Nc3 Ke8 10.h3',
      group: 'The Berlin endgame (5.d4)',
      story:
        'White opens the centre with d4. Take on c6 with the d-pawn, and after dxe5 the queens come off. Your king goes back to e8: you have the bishop pair and a rock-solid position.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4',
        {
          san: 'd4',
          why: 'White hits e5 and opens the centre while your king is still in it.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Nd6',
          why: 'Retreat to d6 and attack the b5 bishop.',
          arrows: ['d6b5:r'],
          avoid: [
            {
              san: 'exd4',
              why: '5…exd4?! 6.Re1 pins your e4 knight, and White wins the material back with the better game (Stockfish about +0.6).',
            },
          ],
        },
        {
          san: 'Bxc6',
          why: 'White gives up the bishop to double your pawns, planning dxe5 and a queen swap on the d-file.',
        },
        {
          san: 'dxc6',
          why: 'Take back with the d-pawn. Once White\'s d4 pawn goes, the d-file is open and the queens can come off.',
          avoid: [
            {
              san: 'bxc6',
              why: '6…bxc6? 7.dxe5 drives your knight away, and White keeps the queens on with a big lead in development (Stockfish about +1.0).',
            },
          ],
        },
        {
          san: 'dxe5',
          why: 'White takes e5 and attacks your knight.',
          arrows: ['e5d6:r'],
        },
        {
          san: 'Nf5',
          why: 'The knight goes to f5, its best square. Now the queens face each other on the d-file.',
          arrows: ['d8d1:r'],
          detail: 'White almost always swaps queens. It costs you the right to castle, but with the queens gone your king is safe in the middle.',
        },
        {
          san: 'Qxd8+',
          why: 'White swaps queens with check.',
        },
        {
          san: 'Kxd8',
          why: 'Take back with the king. With the queens off, it is safe in the centre.',
        },
        {
          san: 'Nc3',
          why: 'White develops and covers e4 and d5.',
        },
        {
          san: 'Ke8',
          why: 'Bring the king back to e8, behind your pawns and out of the way of your pieces.',
          detail:
            'This is the Berlin endgame. You have the bishop pair; White has four kingside pawns against your three and wants to push them with f4–f5 or g4. Your king belongs on e8, or on c8 after …Bd7. Then develop with …Be7 or …Be6, play …h6 or …h5 to keep White off g5 and g4, and put a rook on d8. Later, …b6 and …c5 free your queenside.',
        },
        {
          san: 'h3',
          why: 'White prepares g4 to chase your f5 knight.',
          arrows: ['g2g4:b', 'g4f5:r'],
        },
        {
          san: 'Be7',
          why: 'Develop: if g4 comes, your knight goes to h4 and swaps itself off.',
          arrows: ['f5h4:b'],
          avoid: [
            {
              san: 'Be6',
              why: '10…Be6?! 11.g4 drives the knight to e7, and Nd4 hits your bishop (Stockfish about +0.5).',
            },
          ],
        },
      ],
      plan:
        'After g4, play …Nh4 and swap knights. Then …Be6, …Rd8 and …h5 or …h6. White will try f4–f5 or e6 to use the kingside majority; your bishops and pawns on c6 and c7 hold it. Later, …c5 and …b6 free your queenside. Stockfish about +0.15: level.',
    },
    {
      id: 'bb-endgame-bf4',
      name: 'Berlin endgame: 10.Bf4',
      group: 'The Berlin endgame (5.d4)',
      story: 'White develops the bishop to f4, guarding e5. Play …Be7, swap knights with …Nh4, and bring the other bishop to e6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8', 'Nc3', 'Ke8',
        {
          san: 'Bf4',
          why: 'White develops and guards the e5 pawn.',
          arrows: ['f4e5'],
        },
        {
          san: 'Be7',
          why: 'Develop, and get ready for …Nh4.',
          arrows: ['f5h4:b'],
          detail: '10…Be6 is a shade more accurate. …Be7 keeps the same plan as against 10.h3: …Nh4 to swap off the f3 knight, then …Be6.',
        },
      ],
      plan: 'Next …Nh4 to swap off the f3 knight, then …Be6, …Rd8 and …h6. Stockfish about +0.2: level.',
    },
    {
      id: 'bb-endgame-b3',
      name: 'Berlin endgame: 10.b3',
      group: 'The Berlin endgame (5.d4)',
      story: 'White prepares Bb2. Develop with …Be7 and stop g4 with …h5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8', 'Nc3', 'Ke8',
        {
          san: 'b3',
          why: 'White prepares Bb2, which clears c1 so the a1 rook can come to d1.',
          arrows: ['c1b2:b'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop: it covers g5, and h4 for your knight if g4 comes.',
        },
      ],
      plan: 'Play …h5 to stop g4, then …Be6, …Rd8 and …a5–a4 to annoy the b3 pawn. Stockfish about 0.0: level.',
    },
    {
      id: 'bb-endgame-bg5',
      name: 'Berlin endgame: 10.Bg5',
      group: 'The Berlin endgame (5.d4)',
      story: 'White puts the bishop on g5. Ask it with …h6 at once.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8', 'Nc3', 'Ke8',
        {
          san: 'Bg5',
          why: 'White develops the bishop and stops …Be7.',
          arrows: ['g5e7:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop at once.',
          arrows: ['h6g5:r'],
        },
      ],
      plan: 'After Bf4, Bd2 or Bh4, play …Be6, …Rd8 and …Be7 or …Bb4. Your h6 pawn keeps White\'s pieces off g5 for good. Later, …c5 frees your queenside. Stockfish about −0.15: level.',
    },
    {
      id: 'bb-endgame-rd1',
      name: 'Berlin endgame: 10.Rd1',
      group: 'The Berlin endgame (5.d4)',
      story: 'White takes the d-file. Develop with …Be7 and keep d8 for your rook.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8', 'Nc3', 'Ke8',
        {
          san: 'Rd1',
          why: 'White takes the open d-file.',
          arrows: ['d1d8:y'],
        },
        {
          san: 'Be7',
          why: 'Develop, and keep d8 for your rook.',
        },
      ],
      plan: 'Play …Be6, …Rd8 and …h6. If Bg5, ask it with …h6, and if it takes on e7, take back with the knight: it heads for g6. Stockfish about 0.0: level.',
    },
    {
      id: 'bb-endgame-rd1-check',
      name: 'Berlin endgame: 9.Rd1+',
      group: 'The Berlin endgame (5.d4)',
      story: 'White checks on the d-file first. Go to e8, not …Bd7 or …Ke7: after Nc3 it is the same as 9.Nc3 Ke8 10.Rd1.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8',
        {
          san: 'Rd1+',
          why: 'White checks on the open d-file.',
          arrows: ['d1d8:r'],
        },
        {
          san: 'Ke8',
          why: 'Back to e8, the safest square.',
          avoid: [
            {
              san: 'Bd7',
              why: '9…Bd7? 10.g4! drives your f5 knight to h6, out of play, while the bishop is pinned (Stockfish about +1.5).',
            },
            {
              san: 'Ke7',
              why: '9…Ke7? 10.g4 drives the knight away too, and your king is in the way on e7 (Stockfish about +0.9).',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops.',
        },
        'Be7',
      ],
      plan: 'This is the same position as 9.Nc3 Ke8 10.Rd1 Be7.',
    },
    {
      id: 'bb-endgame-bg5-check',
      name: 'Berlin endgame: 9.Bg5+',
      group: 'The Berlin endgame (5.d4)',
      story: 'White develops with check. Go back to e8: after Nc3 …h6 it is the same as 9.Nc3 Ke8 10.Bg5 h6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8',
        {
          san: 'Bg5+',
          why: 'White develops with check.',
          arrows: ['g5d8:r'],
        },
        {
          san: 'Ke8',
          why: 'Go back to e8. Blocking with …Be7 lets White swap off your dark-squared bishop.',
        },
        {
          san: 'Nc3',
          why: 'White develops.',
        },
        'h6',
      ],
      plan: 'This is the same position as 9.Nc3 Ke8 10.Bg5 h6.',
    },
    {
      id: 'bb-endgame-h3-early',
      name: 'Berlin endgame: 9.h3',
      group: 'The Berlin endgame (5.d4)',
      story: 'White plays h3 first. King to e8 as usual: after Nc3 …Be7 it is the main line.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8',
        {
          san: 'h3',
          why: 'White prepares g4 against your knight.',
          arrows: ['g2g4:b'],
        },
        {
          san: 'Ke8',
          why: 'Put the king on e8, its usual square in this ending.',
        },
        {
          san: 'Nc3',
          why: 'White develops.',
        },
        'Be7',
      ],
      plan: 'This is the same position as 9.Nc3 Ke8 10.h3 Be7.',
    },
    {
      id: 'bb-endgame-b3-early',
      name: 'Berlin endgame: 9.b3',
      group: 'The Berlin endgame (5.d4)',
      story: 'White prepares Bb2 before Nc3. King to e8, then develop as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8',
        {
          san: 'b3',
          why: 'White prepares Bb2.',
          arrows: ['c1b2:b'],
        },
        {
          san: 'Ke8',
          why: 'King to e8, then develop as usual.',
        },
      ],
      plan: 'Play …Be7, …h5 or …h6, …Be6 and …Rd8. After Bb2 and Nc3 it is like 9.Nc3 Ke8 10.b3 Be7. Stockfish about 0.0: level.',
    },

    // ─────────────────────────────── 4.O-O Nxe4 5.d4: other moves
    {
      id: 'bb-d4-qe2',
      name: '5.d4: 8.Qe2 keeps the queens on',
      group: '4.O-O Nxe4 — 5.d4, other moves',
      story: 'White avoids the queen swap with Qe2 and plans Rd1. Jump to d4: after the knights come off and Rd1, …Bg4 swaps the queens anyway.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5',
        {
          san: 'Qe2',
          why: 'White keeps the queens on and plans Rd1 against your queen.',
          arrows: ['f1d1:b', 'd1d8:y'],
        },
        {
          san: 'Nd4',
          why: 'Hit the queen and offer a knight swap.',
          arrows: ['d4e2:r'],
          avoid: [
            {
              san: 'Be7',
              why: '8…Be7? 9.Rd1 Bd7 10.Nc3 and g4 leave your pieces tied up, and you lose material (Stockfish about +1.8).',
            },
            {
              san: 'Be6',
              why: '8…Be6?! 9.Rd1 Qe7 10.Nc3 and White\'s lead in development grows (Stockfish about +0.8).',
            },
          ],
        },
        {
          san: 'Nxd4',
          why: 'White swaps knights.',
        },
        {
          san: 'Qxd4',
          why: 'Recapture with the queen, right in the centre.',
        },
        {
          san: 'Rd1',
          why: 'White attacks your queen on the d-file.',
          arrows: ['d1d4:r'],
        },
        {
          san: 'Bg4',
          why: 'Counterattack: hit White\'s queen, so the queens come off.',
          arrows: ['g4e2:r'],
          detail: '11.Rxd4 Bxe2 swaps queen for queen. 10…Qg4 is a little stronger, but it keeps the queens on and is harder to play.',
        },
        {
          san: 'Rxd4',
          why: 'White takes your queen.',
        },
        {
          san: 'Bxe2',
          why: 'Take White\'s queen back.',
        },
        {
          san: 'Nc3',
          why: 'White develops and attacks your e2 bishop.',
          arrows: ['c3e2:r'],
        },
        {
          san: 'Bh5',
          why: 'Bring the bishop to safety. It goes to g6 next, eyeing c2.',
          arrows: ['h5g6:b', 'g6c2:y'],
        },
      ],
      plan: 'A queenless game like the Berlin endgame, but your king can still castle. Play …Be7 and …O-O, or …Rd8 to swap rooks, and …Bg6. Stockfish about −0.1: level.',
    },
    {
      id: 'bb-d4-nxe5',
      name: '5.d4: 7.Nxe5',
      group: '4.O-O Nxe4 — 5.d4, other moves',
      story: 'White takes e5 with the knight instead of the pawn. Develop with …Be7 and castle; after Re1 it is a 5.Re1 position.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6',
        {
          san: 'Nxe5',
          why: 'White wins the pawn back with the knight and keeps the queens on.',
        },
        {
          san: 'Be7',
          why: 'Develop and castle next.',
        },
        {
          san: 'Re1',
          why: 'White puts the rook on the e-file.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 5.Re1 Nd6 6.Bxc6 dxc6 7.Nxe5 Be7 8.d4 O-O: …Re8, …Bf8 and …Nf5.',
    },
    {
      id: 'bb-d4-dxe5',
      name: '5.d4: 6.dxe5 Nxb5 7.a4, 11.Re1+',
      group: '4.O-O Nxe4 — 5.d4, other moves',
      story: 'White takes on e5 and lets you have the b5 bishop. Jump back to d4, swap knights and strike with …d5. After the checks, the bishop pair is yours.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6',
        {
          san: 'dxe5',
          why: 'White takes e5 and attacks your d6 knight, leaving the bishop to its fate.',
          arrows: ['e5d6:r'],
        },
        {
          san: 'Nxb5',
          why: 'Take the bishop: the bishop pair is yours.',
          avoid: [
            {
              san: 'Nf5',
              why: '6…Nf5? lets White keep the bishop, and Nc3–d5 follows with a big lead in development (Stockfish about +1.3).',
            },
          ],
        },
        {
          san: 'a4',
          why: 'White hits the b5 knight with the a-pawn.',
          arrows: ['a4b5:r'],
        },
        {
          san: 'Nbd4',
          why: 'Drop the knight to d4: the c6 knight guards it.',
          arrows: ['c6d4'],
          detail: '7…d6 is also fine, but after …Nbd4 the knights come off and the game is simple.',
        },
        {
          san: 'Nxd4',
          why: 'White swaps knights.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture. White takes back with the queen.',
        },
        {
          san: 'Qxd4',
          why: 'White recaptures with the queen.',
        },
        {
          san: 'd5',
          why: 'Free your c8 bishop and challenge the e5 pawn.',
          arrows: ['c8f5:b'],
          avoid: [
            {
              san: 'd6',
              why: '9…d6?! 10.Nc3 and White\'s quicker development tells (Stockfish about +0.5).',
            },
          ],
        },
        {
          san: 'exd6',
          why: 'White takes en passant, opening the d-file.',
        },
        {
          san: 'Qxd6',
          why: 'Take back with the queen and offer a queen swap.',
          avoid: [
            {
              san: 'cxd6',
              why: '10…cxd6? keeps the queens on with your king stuck in the centre, and White\'s pieces pour in (Stockfish about +3.5).',
            },
          ],
        },
        {
          san: 'Re1+',
          why: 'White checks on the open e-file.',
        },
        {
          san: 'Be6',
          why: 'Block with the bishop. Your queen guards it.',
          avoid: [
            {
              san: 'Be7',
              why: '11…Be7? 12.Qxg7 attacks your h8 rook, and White wins material (Stockfish about +7.6).',
            },
          ],
        },
      ],
      plan: 'Play …Bb4 or …Be7 and castle, and swap queens when White allows it. You have the bishop pair in an open position: Stockfish about −0.2, level.',
    },
    {
      id: 'bb-d4-dxe5-qe4',
      name: '5.d4: 6.dxe5 Nxb5 7.a4, 11.Qe4+',
      group: '4.O-O Nxe4 — 5.d4, other moves',
      story: 'White checks with the queen and eyes b7. Block with …Be7, so your c8 bishop still guards b7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'dxe5', 'Nxb5', 'a4', 'Nbd4', 'Nxd4', 'Nxd4', 'Qxd4', 'd5', 'exd6', 'Qxd6',
        {
          san: 'Qe4+',
          why: 'White checks and eyes your b7 pawn.',
          arrows: ['e4b7:r'],
        },
        {
          san: 'Be7',
          why: 'Block with the bishop, so b7 stays guarded by your c8 bishop.',
          avoid: [
            {
              san: 'Be6',
              why: '11…Be6? 12.Qxb7 wins a pawn (Stockfish about +1.4).',
            },
          ],
        },
      ],
      plan: 'Offer the queen swap with …Qe6, then castle and bring the bishops out. Stockfish about −0.1: level.',
    },
    {
      id: 'bb-d4-ba4',
      name: '5.d4: 6.Ba4',
      group: '4.O-O Nxe4 — 5.d4, other moves',
      story: 'White keeps the bishop and leaves d4. Take the pawn, block the check with …Be7 and castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6',
        {
          san: 'Ba4',
          why: 'White keeps the bishop and leaves d4 hanging.',
          arrows: ['a4c6:y'],
        },
        {
          san: 'exd4',
          why: 'Take the pawn: White\'s centre is gone.',
        },
        {
          san: 'Re1+',
          why: 'White checks on the open e-file.',
        },
        {
          san: 'Be7',
          why: 'Block with a developing move.',
        },
        {
          san: 'Nxd4',
          why: 'White takes back on d4, but you keep the extra pawn from 4…Nxe4.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe and your pieces are free.',
        },
      ],
      plan: 'If 9.Nc3, take on d4 first: 9…Nxd4 10.Qxd4 c6. Otherwise play …Re8 or …Bf6, and …a5 and …b5 to drive back the a4 bishop. You are a pawn up, though White\'s pieces are active: Stockfish about −0.4, slightly better for you.',
    },

    // ─────────────────────────────── 4.O-O Nxe4: other 5th moves
    {
      id: 'bb-bxc6-re1',
      name: '5.Bxc6 dxc6 6.Re1',
      group: '4.O-O Nxe4 — other 5th moves',
      story: 'White takes on c6 a move early. Recapture with the d-pawn, and after Re1 drop the knight to d6: it is the same as 5.Re1 Nd6 6.Bxc6 dxc6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4',
        {
          san: 'Bxc6',
          why: 'White swaps on c6 before winning the pawn back.',
        },
        {
          san: 'dxc6',
          why: 'Recapture with the d-pawn to free your c8 bishop.',
          avoid: [
            {
              san: 'bxc6',
              why: '5…bxc6?! leaves your pawns weak, and with the d7 pawn still in place your c8 bishop can\'t reach g4 or f5 (Stockfish about +0.6).',
            },
          ],
        },
        {
          san: 'Re1',
          why: 'White attacks your e4 knight.',
          arrows: ['e1e4:r'],
        },
        {
          san: 'Nd6',
          why: 'Drop the knight back to d6, out of the rook\'s way.',
        },
      ],
      plan: 'This is the same position as 5.Re1 Nd6 6.Bxc6 dxc6: see those lines.',
    },
    {
      id: 'bb-bxc6-nxe5',
      name: '5.Bxc6 dxc6 6.Nxe5',
      group: '4.O-O Nxe4 — other 5th moves',
      story: 'White wins e5 back at once. Pull the knight back to d6; after Re1 …Be7 you are in the 5.Re1 lines.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Bxc6', 'dxc6',
        {
          san: 'Nxe5',
          why: 'White wins the e5 pawn back at once.',
        },
        {
          san: 'Nd6',
          why: 'Pull the knight back to d6, before Re1 can pin it.',
          detail: '6…Be7 is about as good. With …Nd6 first you reach the same positions as 5.Re1 Nd6.',
        },
        {
          san: 'Re1',
          why: 'White puts the rook on the e-file.',
        },
        'Be7',
      ],
      plan: 'This is the same position as 5.Re1 Nd6 6.Bxc6 dxc6 7.Nxe5 Be7: castle and play …Re8 and …Bf8.',
    },
    {
      id: 'bb-bxc6-nxe5-d4',
      name: '5.Bxc6 dxc6 6.Nxe5 Nd6 7.d4',
      group: '4.O-O Nxe4 — other 5th moves',
      story: 'White plays d4 before Re1. Develop with …Be7: it is the same as 5.d4 Nd6 6.Bxc6 dxc6 7.Nxe5 Be7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'Bxc6', 'dxc6', 'Nxe5', 'Nd6',
        {
          san: 'd4',
          why: 'White takes the centre before Re1.',
        },
        'Be7',
      ],
      plan: 'This is the same position as 5.d4 Nd6 6.Bxc6 dxc6 7.Nxe5 Be7: castle, then …Re8, …Bf8 and …Nf5.',
    },
    {
      id: 'bb-qe2',
      name: '5.Qe2',
      group: '4.O-O Nxe4 — other 5th moves',
      story: 'White attacks the e4 knight with the queen. Drop it to d6; after Bxc6 and Qxe5+, block with …Qe7 and offer the queens.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4',
        {
          san: 'Qe2',
          why: 'White attacks your e4 knight with the queen.',
          arrows: ['e2e4:r'],
        },
        {
          san: 'Nd6',
          why: 'Drop back to d6 and hit the b5 bishop.',
          arrows: ['d6b5:r'],
        },
        {
          san: 'Bxc6',
          why: 'White takes on c6, so that the queen can take e5.',
        },
        {
          san: 'dxc6',
          why: 'Recapture with the d-pawn, freeing your c8 bishop.',
        },
        {
          san: 'Qxe5+',
          why: 'White wins the pawn back with check.',
        },
        {
          san: 'Qe7',
          why: 'Block and offer a queen swap.',
        },
      ],
      plan: 'If the queens come off, you have the bishop pair in an easy ending. If not, play …Be6, castle long and …Rhe8. Stockfish about −0.15: level.',
    },

    // ─────────────────────────────── 4.d3
    {
      id: 'bb-d3',
      name: '4.d3 Bc5 5.O-O d6 6.c3 O-O 7.h3',
      group: '4.d3 — …Bc5 and …d6',
      story:
        'White keeps it quiet with d3. Develop with …Bc5, guard e5 with …d6 and castle. When c3 and h3 come, drop the bishop to b6 before d4 can hit it.',
      moves: [
        ...blackBerlinMeta.trunk,
        {
          san: 'd3',
          why: 'The quiet way: White guards e4 and keeps everything solid.',
          arrows: ['d3e4'],
        },
        {
          san: 'Bc5',
          why: 'Put the bishop on its best diagonal, aiming at f2.',
          arrows: ['c5f2:r'],
          detail:
            'Against 4.d3 the Berlin is a normal developing game. Your plan everywhere: …Bc5, …d6 and castle, then …Bb6 or …a6 and …Ba7 to keep the bishop safe.',
          avoid: [
            {
              san: 'Nxe4',
              why: '4…Nxe4?? 5.dxe4: the d3 pawn guards e4, so there is nothing to take.',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'd6',
          why: 'Guard e5 before you castle, so Bxc6 and Nxe5 wins nothing.',
          arrows: ['d6e5'],
          detail: '5…Nd4 is about as good. …d6 is the simplest: e5 is safe for good, and your c8 bishop can come out.',
          avoid: [
            {
              san: 'O-O',
              why: '5…O-O?! 6.Bxc6 bxc6 7.Nxe5 wins your e5 pawn (Stockfish about +0.8).',
            },
          ],
        },
        {
          san: 'c3',
          why: 'White prepares d4, to gain space and hit your bishop.',
          arrows: ['d3d4:b', 'd4c5:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe, and e5 is guarded.',
        },
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4.',
          arrows: ['h3g4'],
        },
        {
          san: 'Bb6',
          why: 'Step back before d4 can hit the bishop. On b6 it still aims at f2.',
          arrows: ['b6f2:r'],
          detail: '7…a6 and …Ba7, as in the Italian, is just as good. If a knight comes to c4 to swap the bishop off, take back with the a-pawn.',
        },
      ],
      plan:
        'Next …Ne7, heading for g6, and …c6 to kick the b5 bishop. If White plays d4, answer …d5 or take on d4 and hit e4 with …Re8. A slow, level game: Stockfish about +0.1.',
    },
    {
      id: 'bb-d3-nbd2',
      name: '4.d3: 6.c3 O-O 7.Nbd2',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White brings the knight towards c4 or f1. Drop the bishop to b6 as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'O-O', 'd6', 'c3', 'O-O',
        {
          san: 'Nbd2',
          why: 'The knight heads for c4 or f1.',
          arrows: ['d2c4:b', 'd2f1:b'],
        },
        {
          san: 'Bb6',
          why: 'Keep the bishop safe from d4 and from the knight.',
          arrows: ['b6f2:r'],
          detail: '7…Ne7, heading for g6, is a shade stronger. Either way, …Ne7–g6 comes soon.',
        },
      ],
      plan: 'If Nc4, let it take on b6: …axb6 opens your a-file. Then …Ne7–g6, …c6 and …h6. Stockfish about +0.1: level.',
    },
    {
      id: 'bb-d3-bg5',
      name: '4.d3: 6.c3 O-O 7.Bg5',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White pins your f6 knight. Ask the bishop at once with …h6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'O-O', 'd6', 'c3', 'O-O',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop at once.',
          arrows: ['h6g5:r'],
        },
      ],
      plan: 'If Bh4, …g5 and …Nh5 break the pin and swap off the bishop. If Bxf6, take back with the queen: the bishop pair is yours. Stockfish about +0.1: level.',
    },
    {
      id: 'bb-d3-re1',
      name: '4.d3: 6.c3 O-O 7.Re1',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White backs up e4 with the rook. Tuck the bishop away on b6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'O-O', 'd6', 'c3', 'O-O',
        {
          san: 'Re1',
          why: 'White backs up e4 and prepares d4.',
        },
        {
          san: 'Bb6',
          why: 'Tuck the bishop away before d4 comes.',
          arrows: ['b6f2:r'],
        },
      ],
      plan: 'Next …Ne7, then …d5 or …Ng6 and …c6. Stockfish about +0.1: level.',
    },
    {
      id: 'bb-d3-h3-c3',
      name: '4.d3: 6.h3 O-O 7.c3',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White plays h3 before c3. Castle, and after c3 drop the bishop to b6: it is the main line.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'O-O', 'd6',
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4.',
          arrows: ['h3g4'],
        },
        {
          san: 'O-O',
          why: 'Castle: e5 is guarded, so your king can go.',
        },
        {
          san: 'c3',
          why: 'White prepares d4.',
        },
        'Bb6',
      ],
      plan: 'This is the same position as 6.c3 O-O 7.h3 Bb6.',
    },
    {
      id: 'bb-d3-h3-bg5',
      name: '4.d3: 6.h3 O-O 7.Bg5',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White pins your knight after h3. Ask with …h6: with h3 played, …g5 is a real attacking idea.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'O-O', 'd6', 'h3', 'O-O',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop at once.',
          arrows: ['h6g5:r'],
        },
      ],
      plan: 'If Bh4, …g5! breaks the pin, and …g4 can follow to open lines at White\'s king, weakened by h3. If Be3, swap with …Bxe3. Stockfish about −0.3: a shade better for you.',
    },
    {
      id: 'bb-d3-bg5-early',
      name: '4.d3: 6.Bg5 h6 7.Bh4',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White pins your knight before c3. Ask with …h6, and after Bh4 simply castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'O-O', 'd6',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight before playing c3.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop straight away.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'White keeps the pin.',
        },
        {
          san: 'O-O',
          why: 'Castle and leave the pin for now.',
          detail: '7…g5 8.Bg3 at once is also possible. Castling first is simpler, and …g5 can still come later. If White ever takes on f6, take back with the queen.',
        },
      ],
      plan: 'If Nbd2, …g5 and …Nh5 chase the bishop and swap it off. Otherwise …a6 and …Ba7, and …Bg4 or …Be6. If Bxf6, Qxf6 and the bishop pair is yours. Stockfish about +0.1: level.',
    },
    {
      id: 'bb-d3-nc3',
      name: '4.d3: 6.Nc3',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White develops the knight to c3. Castle; if Na4, drop the bishop to b6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'O-O', 'd6',
        {
          san: 'Nc3',
          why: 'White develops the knight.',
        },
        {
          san: 'O-O',
          why: 'Castle. If Na4, the bishop drops to b6.',
        },
      ],
      plan: 'If Na4, play …Bb6 and let White take: …axb6 opens your a-file. Then …h6 and …Bd7 or …Be6. Stockfish about +0.1: level.',
    },
    {
      id: 'bb-d3-c3-first',
      name: '4.d3: 5.c3 d6 6.O-O',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White plays c3 before castling. Guard e5 with …d6 as usual; after O-O you castle too and reach the main line.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5',
        {
          san: 'c3',
          why: 'White prepares d4 straight away.',
          arrows: ['d3d4:b'],
        },
        {
          san: 'd6',
          why: 'Guard e5, so Bxc6 and Nxe5 never wins a pawn.',
          arrows: ['d6e5'],
          detail:
            '5…O-O is good too, but after 6.Bxc6 you must take back with the b-pawn. 6…dxc6?! 7.Nxe5 grabs e5, as c3 now covers d4 and the …Qd4 trick is gone (Stockfish about +0.5).',
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 5.O-O d6 6.c3 O-O: see those lines.',
    },
    {
      id: 'bb-d3-c3-h3',
      name: '4.d3: 5.c3 d6 6.h3',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White plays h3 before castling. Castle, and after O-O drop the bishop to b6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'c3', 'd6',
        {
          san: 'h3',
          why: 'White stops …Bg4 before castling.',
          arrows: ['h3g4'],
        },
        {
          san: 'O-O',
          why: 'Castle your king into safety.',
        },
        {
          san: 'O-O',
          why: 'White castles too.',
        },
        'Bb6',
      ],
      plan: 'This is the same position as 5.O-O d6 6.c3 O-O 7.h3 Bb6.',
    },
    {
      id: 'bb-d3-c3-nbd2',
      name: '4.d3: 5.c3 d6 6.Nbd2',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White brings the knight towards f1 and g3. Castle, then the usual …Bb6 and …Ne7–g6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'c3', 'd6',
        {
          san: 'Nbd2',
          why: 'The knight heads for f1 and g3.',
          arrows: ['d2f1:b'],
        },
        {
          san: 'O-O',
          why: 'Castle.',
        },
      ],
      plan: 'Play …Bb6 or …a6 and …Ba7, then …Ne7–g6 and …c6. If White castles, it is the 7.Nbd2 line. Stockfish about +0.1: level.',
    },
    {
      id: 'bb-d3-bxc6',
      name: '4.d3: 5.Bxc6 dxc6 6.O-O',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White swaps on c6 and castles. Now Nxe5 is a real threat, so guard e5 with …Nd7 before you castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5',
        {
          san: 'Bxc6',
          why: 'White gives up the bishop to double your pawns.',
        },
        {
          san: 'dxc6',
          why: 'Recapture with the d-pawn: your c8 bishop is free and the d-file is yours.',
          avoid: [
            {
              san: 'bxc6',
              why: '5…bxc6?! 6.Nxe5 takes your e5 pawn (Stockfish about +0.7).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'Nd7',
          why: 'Guard e5 with the knight. The f6 knight was doing little there.',
          arrows: ['d7e5'],
          detail: 'The knight can go on to f8 and g6, and …f6 backs up e5 too.',
          avoid: [
            {
              san: 'O-O',
              why: '6…O-O? 7.Nxe5 just wins a pawn: with White castled, f2 is guarded and the …Qd4 trick hits nothing (Stockfish about +1.6).',
            },
          ],
        },
      ],
      plan: 'Castle, then …Re8, …Nf8–g6 or …f6, and …Bd6 if White plays b4 or d4. You have the bishop pair: Stockfish about 0.0, level.',
    },
    {
      id: 'bb-d3-bxc6-nxe5',
      name: '4.d3: 5.Bxc6 dxc6 6.Nxe5? Qd4',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White grabs e5, but your queen and bishop both hit f2. …Qd4 attacks the knight and threatens mate: you win a piece.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'Bxc6', 'dxc6',
        {
          san: 'Nxe5',
          why: 'White grabs the pawn, but f2 is weak while the king is in the centre.',
          arrows: ['c5f2:y'],
        },
        {
          san: 'Qd4',
          why: 'Double attack: the queen hits the e5 knight and, with your bishop, threatens mate on f2.',
          arrows: ['d4e5:r', 'd4f2:r', 'c5f2:r'],
        },
        {
          san: 'Be3',
          why: 'White blocks the attack on f2 and hits your queen.',
          arrows: ['e3d4:r'],
        },
        {
          san: 'Qxe5',
          why: 'Take the knight. Now White\'s bishop can only swap itself off.',
        },
        {
          san: 'Bxc5',
          why: 'White swaps bishops.',
        },
        {
          san: 'Qxc5',
          why: 'Take back. You are a piece for a pawn up.',
        },
      ],
      plan: 'Develop with …Be6, castle and trade pieces. A piece for a pawn is a winning edge: Stockfish about −5.9.',
    },
    {
      id: 'bb-d3-bxc6-nxe5-oo',
      name: '4.d3: 5.Bxc6 dxc6 6.Nxe5? Qd4 7.O-O',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White castles to save f2, but the e5 knight falls.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5', 'Bxc6', 'dxc6', 'Nxe5', 'Qd4',
        {
          san: 'O-O',
          why: 'White castles to save f2, but leaves the knight to its fate.',
        },
        {
          san: 'Qxe5',
          why: 'Take the knight. You are a piece for a pawn up.',
        },
      ],
      plan: 'Develop with …Be6 or …Bg4, castle and swap pieces. Stockfish about −5.9.',
    },
    {
      id: 'bb-d3-bg5-first',
      name: '4.d3: 5.Bg5',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White pins your knight at once. Ask with …h6, and after Bh4 castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop at once.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'White keeps the pin.',
        },
        {
          san: 'O-O',
          why: 'Castle; the pin is harmless for now.',
          detail: '6…g5 7.Bg3 d6 is also fine. If White ever takes on f6, take back with the queen.',
        },
      ],
      plan: 'Play …d6, …a6 and …Ba7 or …Bb6. If the bishop drops to g3, …Nh5 can swap it off. Stockfish about +0.1: level.',
    },
    {
      id: 'bb-d3-h3-first',
      name: '4.d3: 5.h3',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White plays h3 first. Guard e5 with …d6 and carry on as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5',
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4 before anything else.',
          arrows: ['h3g4'],
        },
        {
          san: 'd6',
          why: 'Guard e5, as in every 4.d3 line.',
          arrows: ['d6e5'],
          detail: '5…O-O is a shade more accurate, but …d6 keeps your plan the same everywhere.',
        },
      ],
      plan: 'Castle next, then …a6 and …Ba7 or …Bb6. If White castles and plays c3, you are in the 5.O-O lines. Stockfish about 0.0: level.',
    },
    {
      id: 'bb-d3-nc3-first',
      name: '4.d3: 5.Nc3',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White develops the knight first. Guard e5 with …d6, then castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5',
        {
          san: 'Nc3',
          why: 'White develops the knight before castling.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop.',
          arrows: ['d6e5'],
          detail: '5…O-O is a little more accurate.',
        },
      ],
      plan: 'Castle, then …h6 and …a6 so that Bg5 and Na4 don\'t bother you. Against Bg5, play …h6 at once. Stockfish about 0.0: level.',
    },
    {
      id: 'bb-d3-be3',
      name: '4.d3: 5.Be3',
      group: '4.d3 — …Bc5 and …d6',
      story: 'White offers to swap bishops. Take, and White\'s e-pawns are doubled.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'd3', 'Bc5',
        {
          san: 'Be3',
          why: 'White offers to swap the dark-squared bishops.',
          arrows: ['e3c5:r'],
        },
        {
          san: 'Bxe3',
          why: 'Take: White\'s pawns get doubled on the e-file.',
        },
        {
          san: 'fxe3',
          why: 'White recaptures and half-opens the f-file.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Castle, then …Ne7–g6 or …a6, and …Be6. White\'s doubled e-pawns cover d4 and f4 but are hard to move. Stockfish about −0.2: level.',
    },

    // ─────────────────────────────── 4.Bxc6: the Exchange
    {
      id: 'bb-ex-bg5',
      name: '4.Bxc6 dxc6 5.d3 Bd6 6.Bg5',
      group: '4.Bxc6 — Exchange',
      story:
        'White swaps on c6 at once. Take back with the d-pawn and guard e5 with …Bd6. Against Bg5, ask with …h6 and break the pin with …g5: your king hasn\'t castled, so it is safe.',
      moves: [
        ...blackBerlinMeta.trunk,
        {
          san: 'Bxc6',
          why: 'The Exchange: White gives up the bishop and hopes to win e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'dxc6',
          why: 'Take back with the d-pawn: your c8 bishop is free and your queen sees the d-file.',
          arrows: ['c8g4:b', 'd8d2:b'],
          detail: 'e5 looks loose, but 5.Nxe5 is met by …Qd4, hitting the knight and e4. With two bishops and quick development you are already comfortable.',
          avoid: [
            {
              san: 'bxc6',
              why: '4…bxc6 is playable, but the d7 pawn keeps your c8 bishop off the c8–h3 diagonal (Stockfish about +0.2 against −0.1).',
            },
          ],
        },
        {
          san: 'd3',
          why: 'White guards e4, so now Nxe5 is a real threat.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Bd6',
          why: 'Guard e5 with the bishop and get ready to castle.',
          arrows: ['d6e5'],
        },
        {
          san: 'Bg5',
          why: 'White pins your f6 knight.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'White keeps the pin.',
        },
        {
          san: 'g5',
          why: 'Break the pin. Your king is still in the middle, so the pawn moves cost little.',
          arrows: ['g5h4:r'],
          detail: '7…Qe7 or 7…Be6, keeping the pin and castling long later, is a shade stronger. …g5 deals with the pin at once.',
        },
        {
          san: 'Bg3',
          why: 'The bishop retreats.',
        },
        {
          san: 'Qe7',
          why: 'Guard e5 again and prepare …Bg4 or …Be6 and long castling.',
          arrows: ['e7e5'],
          avoid: [
            {
              san: 'Nd7',
              why: '8…Nd7?! 9.Nbd2 and Nc4 pile up on e5, and it falls (Stockfish about +0.6).',
            },
          ],
        },
      ],
      plan: 'Play …Bg4 or …Be6 and castle long, then …h5–h4 to chase the g3 bishop. Your bishops and kingside pawns give you good chances: Stockfish about −0.2, level.',
    },
    {
      id: 'bb-ex-bxf6',
      name: '4.Bxc6 dxc6 5.d3 Bd6 6.Bg5 h6 7.Bxf6',
      group: '4.Bxc6 — Exchange',
      story: 'White swaps bishop for knight. Take back with the queen: you have two bishops against two knights.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6', 'd3', 'Bd6', 'Bg5', 'h6',
        {
          san: 'Bxf6',
          why: 'White swaps bishop for knight.',
        },
        {
          san: 'Qxf6',
          why: 'Recapture with the queen. Now you have two bishops against two knights.',
        },
      ],
      plan: 'Play …g5 and …h5 to gain space on the kingside, …Be6 and castle long. Two bishops in an open position: Stockfish about −0.6, slightly better for you.',
    },
    {
      id: 'bb-ex-h3',
      name: '4.Bxc6 dxc6 5.d3 Bd6 6.h3',
      group: '4.Bxc6 — Exchange',
      story: 'White stops …Bg4. Develop the bishop on e6 instead.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6', 'd3', 'Bd6',
        {
          san: 'h3',
          why: 'White stops …Bg4.',
          arrows: ['h3g4'],
        },
        {
          san: 'Be6',
          why: 'Develop the bishop on e6 instead. If Ng5 hits it, it steps back to d7.',
        },
      ],
      plan: 'If Ng5, drop the bishop to d7 and play …h6. Then …Qe7, …Nd7 and castle long; …f6 makes e5 rock-solid. Stockfish about −0.3: level, or a shade better for you.',
    },
    {
      id: 'bb-ex-oo',
      name: '4.Bxc6 dxc6 5.d3 Bd6 6.O-O',
      group: '4.Bxc6 — Exchange',
      story: 'White castles. Pin the f3 knight with …Bg4: it is the piece that attacks e5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6', 'd3', 'Bd6',
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'Bg4',
          why: 'Pin the f3 knight, the piece that attacks e5.',
          arrows: ['g4f3:r', 'f3e5:y'],
          detail: 'If h3, keep the pin with …Bh5. 6…O-O is about as good.',
        },
      ],
      plan: 'After h3 …Bh5, play …Qe7, …Nd7 and castle long, with …g5 to attack. Stockfish about −0.1: level.',
    },
    {
      id: 'bb-ex-nc3',
      name: '4.Bxc6 dxc6 5.d3 Bd6 6.Nc3',
      group: '4.Bxc6 — Exchange',
      story: 'White develops the knight. Pin the f3 knight with …Bg4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6', 'd3', 'Bd6',
        {
          san: 'Nc3',
          why: 'White develops the knight.',
        },
        {
          san: 'Bg4',
          why: 'Pin the knight that attacks e5.',
          arrows: ['g4f3:r'],
        },
      ],
      plan: 'Play …Qe7, …Nd7 and castle long. If h3, …Bh5 or …Be6. Stockfish about −0.2: level.',
    },
    {
      id: 'bb-ex-oo-nxe4',
      name: '4.Bxc6 dxc6 5.O-O',
      group: '4.Bxc6 — Exchange',
      story: 'White castles and leaves e4 unguarded. Take it: it is the same as 4.O-O Nxe4 5.Bxc6 dxc6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6',
        {
          san: 'O-O',
          why: 'White castles and leaves e4 without a guard.',
        },
        {
          san: 'Nxe4',
          why: 'Take the pawn: nothing defends e4.',
          arrows: ['f6e4'],
        },
      ],
      plan: 'This is the same position as 4.O-O Nxe4 5.Bxc6 dxc6: see those lines.',
    },
    {
      id: 'bb-ex-nxe5',
      name: '4.Bxc6 dxc6 5.Nxe5 Qd4',
      group: '4.Bxc6 — Exchange',
      story: 'White grabs e5 at once. …Qd4 hits the knight and e4: you win the pawn back with check, swap queens and castle long into a comfortable ending.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6',
        {
          san: 'Nxe5',
          why: 'White grabs the e5 pawn.',
        },
        {
          san: 'Qd4',
          why: 'Fork: the queen hits the e5 knight and the e4 pawn.',
          arrows: ['d4e5:r', 'd4e4:r'],
          detail: '5…Nxe4 also wins the pawn back, but …Qd4 is clearly stronger.',
        },
        {
          san: 'Nf3',
          why: 'The knight retreats with tempo on your queen.',
        },
        {
          san: 'Qxe4+',
          why: 'Take e4 with check. Material is level again.',
        },
        {
          san: 'Qe2',
          why: 'White blocks and offers a queen swap.',
        },
        {
          san: 'Qxe2+',
          why: 'Swap queens. White\'s king has to take back.',
        },
        {
          san: 'Kxe2',
          why: 'White recaptures with the king.',
        },
        {
          san: 'Bf5',
          why: 'Develop with a threat to c2.',
          arrows: ['f5c2:r'],
          detail: '8…Nd5, heading for b4 or f4, is a shade stronger.',
        },
        {
          san: 'd3',
          why: 'White blocks your bishop\'s attack on c2.',
        },
        {
          san: 'O-O-O',
          why: 'Castle long: your rook lands on the d-file and hits d3.',
          arrows: ['d8d3:r'],
        },
      ],
      plan: 'Play …Bd6 or …Bc5, …Rhe8 and …Nd5. White\'s king is in the centre and you have the bishop pair: Stockfish about −0.6, slightly better for you.',
    },
    {
      id: 'bb-ex-nc3-d4',
      name: '4.Bxc6 dxc6 5.Nc3 Bd6 6.d4',
      group: '4.Bxc6 — Exchange',
      story: 'White opens the centre with d4. Take, and after Qxd4 hit e4 with …Qe7; …Bc5 comes with gain of time.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6',
        {
          san: 'Nc3',
          why: 'White develops and guards e4.',
          arrows: ['c3e4'],
        },
        {
          san: 'Bd6',
          why: 'Guard e5 and get ready to castle.',
          arrows: ['d6e5'],
        },
        {
          san: 'd4',
          why: 'White opens the centre.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take the pawn: the position opens for your bishops.',
          detail: '6…Bb4, pinning the knight, is a shade stronger.',
        },
        {
          san: 'Qxd4',
          why: 'White recaptures with the queen.',
        },
        {
          san: 'Qe7',
          why: 'Hit e4, and get ready for …Bc5 with gain of time on the queen.',
          arrows: ['e7e4:r', 'd6c5:b'],
        },
      ],
      plan: '…c5 or …Bc5 chases the queen, then …Bg4 or …Be6 and castle long. Stockfish about 0.0: level.',
    },
    {
      id: 'bb-ex-nc3-d3',
      name: '4.Bxc6 dxc6 5.Nc3 Bd6 6.d3',
      group: '4.Bxc6 — Exchange',
      story: 'White guards e4 with a pawn. Pin the knight with …Bg4: it is the same as 5.d3 Bd6 6.Nc3 Bg4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6', 'Nc3', 'Bd6',
        {
          san: 'd3',
          why: 'White guards e4 with a pawn.',
        },
        'Bg4',
      ],
      plan: 'This is the same position as 5.d3 Bd6 6.Nc3 Bg4.',
    },
    {
      id: 'bb-ex-nc3-oo',
      name: '4.Bxc6 dxc6 5.Nc3 Bd6 6.O-O',
      group: '4.Bxc6 — Exchange',
      story: 'White castles. Pin the f3 knight with …Bg4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'Bxc6', 'dxc6', 'Nc3', 'Bd6',
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'Bg4',
          why: 'Pin the f3 knight, which attacks e5.',
          arrows: ['g4f3:r'],
        },
      ],
      plan: 'If h3, …Bh5 keeps the pin. If d4, …Bxf3 and …exd4 open the game for your bishop. Then …Qe7 and castle. Stockfish about −0.5: slightly better for you.',
    },

    // ─────────────────────────────── 4.Nc3: the Four Knights
    {
      id: 'bb-nc3-d3',
      name: '4.Nc3 Nd4 5.d3',
      group: '4.Nc3 — Four Knights',
      story: 'After 4.Nc3 Nd4 it is the Four Knights Rubinstein. If White then guards e4 with d3 and leaves the bishop on b5, take it, kick the knight with …c6 and guard e5 with …d6: you have the bishop pair.',
      moves: [
        ...blackBerlinMeta.trunk,
        {
          san: 'Nc3',
          why: 'White develops and guards e4: now it is a Four Knights.',
          arrows: ['c3e4'],
        },
        {
          san: 'Nd4',
          why: 'Counterattack: the knight hits the b5 bishop and the f3 knight.',
          arrows: ['d4b5:r', 'd4f3:r'],
          detail:
            'This is the Rubinstein Defence, also reached by 3.Nc3 Nf6 4.Bb5 Nd4. You offer e5 for activity: if Nxe5, …Qe7 punishes it. Against 5.Nxd4, 5.Ba4, 5.Bc4, 5.O-O and 5.Nxe5, your Black: Four Knights lines take over.',
          avoid: [
            {
              san: 'Nxe4',
              why: '4…Nxe4? 5.Nxe4 d5 6.Ng3: with the bishop on b5, not c4, …d5 forks nothing, and you are a piece for a pawn down (Stockfish about +5).',
            },
          ],
        },
        {
          san: 'd3',
          why: 'White guards e4 and leaves the b5 bishop where it is.',
        },
        {
          san: 'Nxb5',
          why: 'Take the bishop: you get the bishop pair.',
          detail: '5…c6 is a shade stronger, but taking the bishop is simpler, as against 5.O-O in the Rubinstein.',
        },
        {
          san: 'Nxb5',
          why: 'White recaptures.',
        },
        {
          san: 'c6',
          why: 'Kick the knight with tempo.',
          arrows: ['c6b5:r'],
        },
        {
          san: 'Nc3',
          why: 'The knight goes back.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and open the c8 bishop.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Play …Qc7, …Be7 and castle; …h6 keeps the bishop off g5. You have the bishop pair and a solid centre: Stockfish about −0.3, level, or a shade better for you.',
    },

    // ─────────────────────────────── Other 4th moves
    {
      id: 'bb-d4',
      name: '4.d4',
      group: 'Other 4th moves',
      story: 'White opens the centre at once. Take on d4, and after e5 jump into e4 with the knight.',
      moves: [
        ...blackBerlinMeta.trunk,
        {
          san: 'd4',
          why: 'White opens the centre at once.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take the pawn.',
          detail: 'Against 5.O-O, play …a6 and …Be7, then castle.',
        },
        {
          san: 'e5',
          why: 'White kicks your f6 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Ne4',
          why: 'Jump into the centre: the knight is safe on e4.',
          avoid: [
            {
              san: 'Ng4',
              why: '5…Ng4?! puts the knight on a poor square, and White is better after castling (Stockfish about +0.5).',
            },
          ],
        },
      ],
      plan: 'Play …a6, then …Be7 and castle, and …d6 or …d5 to break up the e5 pawn. If White takes back on d4, the e4 knight can drop to c5. Stockfish about 0.0: level.',
    },
    {
      id: 'bb-qe2-4th',
      name: '4.Qe2',
      group: 'Other 4th moves',
      story: 'White guards e4 with the queen. Develop with …Bc5 and castle, then line up your rook against the queen.',
      moves: [
        ...blackBerlinMeta.trunk,
        {
          san: 'Qe2',
          why: 'White guards e4 with the queen.',
          arrows: ['e2e4'],
        },
        {
          san: 'Bc5',
          why: 'Develop to the best diagonal, as against 4.d3.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'c3',
          why: 'White prepares d4.',
        },
        {
          san: 'O-O',
          why: 'Castle.',
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'Re8',
          why: 'Put the rook opposite White\'s queen on the e-file.',
          arrows: ['e8e2:y'],
        },
      ],
      plan: 'Play …a6 and …d5 to challenge e4, or …d6 and …Bb6. Your rook waits on e8 for the day the e-pawns come off and the file opens onto the e2 queen. Stockfish about −0.3: level, or a shade better for you.',
    },
    {
      id: 'bb-c3',
      name: '4.c3',
      group: 'Other 4th moves',
      story: 'White prepares d4 but leaves e4 unguarded. Take it, develop with …Be7 and castle.',
      moves: [
        ...blackBerlinMeta.trunk,
        {
          san: 'c3',
          why: 'White prepares d4, but leaves e4 unguarded.',
        },
        {
          san: 'Nxe4',
          why: 'Take the free pawn: with the pawn on c3, the b1 knight can\'t guard e4.',
          arrows: ['f6e4'],
        },
        {
          san: 'O-O',
          why: 'White castles, hoping for Re1.',
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle.',
        },
      ],
      plan: 'If Re1, drop the knight to d6 and castle. If d4, take on d4 and play …d5. You are a pawn up: Stockfish about −0.5, slightly better for you.',
    },
  ],
};
