import type { Repertoire } from './types';
import { whiteSicilianMeta } from './white-sicilian.meta';

export const whiteSicilianRepertoire: Repertoire = {
  ...whiteSicilianMeta,
  intro:
    'Against 1…c5 you play 2.c3 and then d4. When Black takes on d4, you take back with the c-pawn and keep two pawns in the centre, so there is no Open Sicilian theory to learn: one quiet move covers every Sicilian. ' +
    'If Black hits e4 at once with 2…d5, take on d5 and play d4. You develop with Nf3 and Be2 and castle; h3 asks a bishop on g4, and c4 or Nc3 hits the queen. ' +
    'Against 2…Nf6, push e5 to chase the knight to d5, build with d4 and Nf3, and hit it again with Bc4. ' +
    'Against 2…Nc6, 2…d6, 2…e6 and 2…g6, play d4. Whenever …cxd4 cxd4 leaves a knight on c6 without …d5 behind it, d5 kicks it and wins space.',
  principles: [
    {
      title: 'Take back on d4 with a pawn',
      body: '2.c3 is there so that after …cxd4 you play cxd4 and keep pawns on d4 and e4. In the Open Sicilian you take back with a knight and Black gets the extra centre pawn; here you do. Once the c-pawn has gone, c3 is free for your knight again.',
    },
    {
      title: 'The isolated d-pawn is a strength',
      body: 'After …d5 and …cxd4 cxd4, your d-pawn has no neighbours. While the pieces are on, it gives you space, the e5 square for a knight and the d4–d5 break. Develop fast, put a rook on e1 or d1, and avoid swaps you don\'t need: Black wants to blockade d5 and reach an endgame.',
    },
    {
      title: 'Make the queen move',
      body: 'After 2…d5 3.exd5 Qxd5 the queen is out early. Develop with gain of time: Nc3 once c3 is free, h3 to ask a bishop on g4, and c4 to hit a queen on d5. Each tempo you gain is one more piece in play.',
    },
    {
      title: 'd5 when the c6 knight has no …d5',
      body: 'After …cxd4 cxd4, a knight on c6 leans on d4, but there is no Black pawn on d5 to stop d4–d5. If Black hasn\'t played …d5, push: the knight has to move, and on e5 it can be kicked again by f4.',
    },
    {
      title: 'In the 2…Nf6 lines, keep e5',
      body: '3.e5 takes f6 from Black\'s knight. Back it up with d4 and Nf3, and bring the bishop to c4 to hit the knight on d5. If Black swaps on e5, take back with the d-pawn when you can: a pawn on e5 cramps Black\'s kingside.',
    },
    {
      title: 'Against …e6 and …d5, push e5',
      body: 'When Black meets d4 with …e6 and …d5, e5 gives a French Advance structure. Hold d4 with the c3 pawn and Nf3, with Be3 or Na3–c2 as extra guards, and use the space on the kingside.',
    },
  ],
  lines: [
    // ─────────────────────────────── 2...d5 3.exd5 Qxd5 4.d4 Nf6
    {
      id: 'ws-main',
      name: '2…d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 Bg4 6.Be2 e6 7.O-O: the main line',
      group: '2…d5 — 4…Nf6',
      story:
        'Black hits e4 at once. Take on d5 and play d4, develop with Nf3 and Be2, and castle. The queen on d5 will have to move again when c4 or Nc3 comes.',
      moves: [
        ...whiteSicilianMeta.trunk,
        {
          san: 'c3',
          why: 'Get ready for d4, so that you can take back on d4 with a pawn.',
          arrows: ['c3d4', 'd2d4:b'],
          detail:
            'This is the Alapin. In the Open Sicilian (2.Nf3 and 3.d4) Black swaps the c-pawn for your d-pawn and you take back with a knight. Here you take back with the c-pawn and keep two pawns in the centre. The cost: c3 takes the natural square from your b1 knight, and Black can hit e4 at once with …d5 or …Nf6.',
        },
        {
          san: 'd5',
          why: 'Black hits e4 at once, before d4 arrives.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take: Black has to bring the queen out to win the pawn back.',
          detail:
            '3.e5 is also played, but after …Nc6 and …Bg4 or …Bf5 Black\'s pieces come out easily. Taking opens the game, and the early queen gives you time.',
        },
        {
          san: 'Qxd5',
          why: 'Black takes back with the queen, which stands in the centre.',
        },
        {
          san: 'd4',
          why: 'Take the centre: if Black swaps on d4, you take back with the c-pawn.',
          arrows: ['c3d4', 'c5d4:r'],
          detail:
            'Your knight can\'t come to c3 to hit the queen while the pawn is there. Build with d4 and Nf3 first: if Black takes on d4, cxd4 frees c3, and Nc3 then hits the queen with gain of time.',
        },
        {
          san: 'Nf6',
          why: 'Black develops the knight and covers d5 and e4.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, which adds a guard to d4.',
          arrows: ['f3d4'],
        },
        {
          san: 'Bg4',
          why: 'Black pins your knight to the queen.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Break the pin with the bishop and get ready to castle.',
          arrows: ['e2f3'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and gets ready to castle.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe, and h3 and c4 can come next.',
          arrows: ['h2h3:b', 'c3c4:b'],
        },
      ],
      plan:
        'A quiet game. Black usually plays …Nc6 and …Be7 and castles. Your ideas are h3 to ask the g4 bishop, c4 to hit the queen and gain space, and Be3 and Nbd2 or Na3 to finish developing. If Black takes on d4 and you take back with the pawn, you have an isolated d-pawn: Nc3 hits the queen, and a knight on e5 and a rook on e1 follow.',
    },
    {
      id: 'ws-d5-bg4-nc6',
      name: 'Main line: 6…Nc6 7.h3',
      group: '2…d5 — 4…Nf6',
      story: 'Black brings the other knight out before …e6. Ask the bishop with h3 at once: after …Bh5, c4 hits the queen.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nf6', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'Nc6',
          why: 'Black brings a second piece against d4.',
          arrows: ['c6d4:r', 'd5d4:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop now: Black must swap it for your knight or move it.',
          arrows: ['h3g4:r'],
          detail:
            'Castling is natural, but h3 first is stronger (Stockfish about +0.5 against +0.2).',
        },
      ],
      plan:
        'If …Bh5, play c4: the queen has to move, and d5 then hits the c6 knight, with the h5 bishop far from the queenside. If …Bxf3, take back with the bishop, which now hits the queen on d5; Be3 and castling follow, and the bishop pair is yours.',
    },
    {
      id: 'ws-d5-e6-nc6',
      name: '5…e6 6.Be2 Nc6 7.O-O',
      group: '2…d5 — 4…Nf6',
      story: 'Black opens the f8 bishop before the c8 bishop comes out. Develop with Be2 and castle; the queen on d5 is still a target.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nf6', 'Nf3',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and leaves the c8 bishop at home for now.',
        },
        {
          san: 'Be2',
          why: 'Develop the bishop and get ready to castle.',
          arrows: ['e1g1:b'],
        },
        {
          san: 'Nc6',
          why: 'Black develops and adds pressure on d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: d4 has three guards, so there is time to tuck your king away.',
          arrows: ['c3d4', 'f3d4', 'd1d4'],
        },
      ],
      plan:
        'Black usually swaps with …cxd4 or plays …Be7. After …cxd4 cxd4 you have an isolated d-pawn: Nc3 hits the queen, then Be3, Re1 and a knight on e5. Black wants to blockade d5 and swap pieces; you want to keep them on and use your space.',
    },
    {
      id: 'ws-d5-e6-be7',
      name: '5…e6 6.Be2 Be7 7.O-O',
      group: '2…d5 — 4…Nf6',
      story: 'Black develops the f8 bishop first. Castle, then c4 can hit the queen.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nf6', 'Nf3', 'e6', 'Be2',
        {
          san: 'Be7',
          why: 'Black develops the bishop and gets ready to castle.',
        },
        {
          san: 'O-O',
          why: 'Castle first; c4 to hit the queen can come next.',
          arrows: ['c3c4:b'],
        },
      ],
      plan:
        'c4 gains space and time on the queen, and Nc3 and Be3 follow. If Black swaps on d4 first, this is the exception to taking back with the c-pawn: Nxd4 avoids an isolated d-pawn, eyes b5, and lets Bf3 hit the queen at once.',
    },
    {
      id: 'ws-d5-nf6-nc6',
      name: '5…Nc6 6.Be2',
      group: '2…d5 — 4…Nf6',
      story: 'Black develops the other knight and hits d4 again. It is well guarded: Be2 and castle.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nf6', 'Nf3',
        {
          san: 'Nc6',
          why: 'Black develops the other knight and hits d4 once more.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Be2',
          why: 'Develop and castle next: d4 is safe, guarded by the c3 pawn, the knight and the queen.',
          arrows: ['c3d4', 'f3d4', 'd1d4'],
        },
      ],
      plan:
        'Castle next. Black has …Bg4, …e6 or …cxd4. After …cxd4 cxd4 the c3 square is free, and Nc3 hits the queen. Against …Bg4, h3 asks the bishop, and c4 can follow if it drops back to h5.',
    },

    // ─────────────────────────────── 2...d5: 4...cxd4
    {
      id: 'ws-d5-cxd4-nc6',
      name: '4…cxd4 5.cxd4 Nc6 6.Nf3',
      group: '2…d5 — 4…cxd4',
      story: 'Black swaps on d4 at once and hits it with the knight. Guard it with Nf3: this is the 2…Nc6 main line by another order.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4',
        {
          san: 'cxd4',
          why: 'Black swaps pawns at once.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: c3 is free again for your knight.',
          arrows: ['b1c3:b'],
        },
        {
          san: 'Nc6',
          why: 'Black hits d4 with the knight.',
          arrows: ['c6d4:r', 'd5d4:r'],
        },
        'Nf3',
      ],
      plan:
        'This is the same position as 2…Nc6 3.d4 cxd4 4.cxd4 d5 5.exd5 Qxd5 6.Nf3: see those lines. Against …Bg4, play Be2; against …e5, …Nf6 or …e6, Nc3 hits the queen.',
    },
    {
      id: 'ws-d5-cxd4-nf6',
      name: '4…cxd4 5.cxd4 Nf6 6.Nf3',
      group: '2…d5 — 4…cxd4',
      story: 'Black swaps on d4 and develops the king\'s knight. Nf3, then Nc3 hits the queen.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'cxd4', 'cxd4',
        {
          san: 'Nf6',
          why: 'Black develops the knight first.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and guard d4; Nc3 comes next.',
          arrows: ['f3d4', 'b1c3:b'],
        },
      ],
      plan:
        'Nc3 hits the queen next. Then Bc4 or Be2 and castle, and play around your isolated d-pawn: a knight on e5, a rook on e1, and d5 when it opens lines for your pieces.',
    },
    {
      id: 'ws-d5-cxd4-e5',
      name: '4…cxd4 5.cxd4 e5 6.Nf3',
      group: '2…d5 — 4…cxd4',
      story: 'Black hits d4 with the e-pawn. Develop with Nf3, which hits e5 back.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'cxd4', 'cxd4',
        {
          san: 'e5',
          why: 'Black hits d4 again and opens the f8 bishop.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop with a hit on e5.',
          arrows: ['f3e5:r'],
        },
      ],
      plan:
        'If …exd4, take back with the queen: if Black swaps queens, Nxd4 leaves you ahead in development. If …Nc6, Nc3 hits the queen, as in the 2…Nc6 lines. If …e4, Nc3 hits the queen and the knight goes to e5.',
    },
    {
      id: 'ws-d5-cxd4-e6',
      name: '4…cxd4 5.cxd4 e6 6.Nf3',
      group: '2…d5 — 4…cxd4',
      story: 'Black swaps on d4 and opens the f8 bishop. Nf3, then Nc3 hits the queen.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'cxd4', 'cxd4',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and keeps the queen in the centre.',
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4 before bringing the other knight to c3.',
          arrows: ['f3d4', 'b1c3:b'],
        },
      ],
      plan:
        'Nc3 hits the queen next. Then Bd3 or Bc4 and castle. Your d-pawn is isolated, so keep pieces on, put a rook on e1 and aim at the kingside. …Nc6 brings you into the 2…Nc6 lines.',
    },

    // ─────────────────────────────── 2...d5: other 4th moves
    {
      id: 'ws-d5-nc6-bg4',
      name: '4…Nc6 5.Nf3 Bg4 6.Be2 e6 7.h3 Bh5 8.c4 Qd8 9.d5',
      group: '2…d5 — other 4th moves',
      story: 'Black pins the knight and plays …e6. Ask the bishop with h3, then c4 kicks the queen and d5 hits the c6 knight and e6.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4',
        {
          san: 'Nc6',
          why: 'Black develops and hits d4 once more.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and guard d4.',
          arrows: ['f3d4'],
        },
        {
          san: 'Bg4',
          why: 'Black pins the knight that guards d4.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Put the bishop between knight and queen, and get ready to castle.',
          arrows: ['e2f3'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop.',
        },
        {
          san: 'h3',
          why: 'Ask the bishop first: castling now lets Black develop in peace.',
          arrows: ['h3g4:r'],
          detail: 'Stockfish rates h3 well above 7.O-O here (about +0.6 against +0.2).',
        },
        {
          san: 'Bh5',
          why: 'Black keeps the pin.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'c4',
          why: 'Hit the queen; d5 is coming next.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Qd8',
          why: 'The queen goes back home.',
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight and the e6 pawn are both hit.',
          arrows: ['d5c6:r', 'd5e6:r'],
        },
      ],
      plan:
        'Black\'s best is …Bxf3 Bxf3 exd5, and Bxd5 or cxd5 gives you the bishop pair in an open position. Other moves lose ground: after …exd5, g4 hits the h5 bishop, and after …Nge7, dxc6 wins a knight for a pawn. Castle and bring the knight to c3.',
    },
    {
      id: 'ws-d5-nc6-bg4-cxd4',
      name: '4…Nc6 5.Nf3 Bg4 6.Be2 cxd4 7.cxd4',
      group: '2…d5 — other 4th moves',
      story: 'Black swaps on d4 after the pin. Take back with the pawn: this is the 2…Nc6 main line.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nc6', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'cxd4',
          why: 'Black swaps on d4 first.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn; Nc3 can hit the queen next.',
          arrows: ['b1c3:b'],
        },
      ],
      plan:
        'This is the 2…Nc6 main line after 7.Be2. Against …e6 or …Nf6, Nc3 hits the queen. Against …Bxf3, take back with the bishop, and if Black then grabs on d4, Bxc6+ wins the queen.',
    },
    {
      id: 'ws-d5-nc6-cxd4',
      name: '4…Nc6 5.Nf3 cxd4 6.cxd4',
      group: '2…d5 — other 4th moves',
      story: 'Black swaps on d4 before pinning. Take back with the pawn: this is the 2…Nc6 main line.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nc6', 'Nf3',
        {
          san: 'cxd4',
          why: 'Black swaps pawns on d4.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the c-pawn and free c3 for your knight.',
          arrows: ['b1c3:b'],
        },
      ],
      plan:
        'You have an isolated d-pawn, and c3 is free for your knight: keep pieces on and use the space the d-pawn gives you. The position is the same as 2…Nc6 3.d4 cxd4 4.cxd4 d5 5.exd5 Qxd5 6.Nf3, so the plans there apply.',
    },
    {
      id: 'ws-d5-nc6-nf6',
      name: '4…Nc6 5.Nf3 Nf6 6.Be2',
      group: '2…d5 — other 4th moves',
      story: 'Black develops both knights. Be2 and castle: it is the same position as 4…Nf6 5.Nf3 Nc6.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'Nc6', 'Nf3',
        {
          san: 'Nf6',
          why: 'Black develops the king\'s knight.',
        },
        'Be2',
      ],
      plan:
        'The same position as 4…Nf6 5.Nf3 Nc6 6.Be2. Castle next, and keep d4 guarded three times. If Black swaps on d4, take back with the c-pawn and bring the knight to c3 with a hit on the queen. If …Bg4, h3 makes the bishop decide.',
    },
    {
      id: 'ws-d5-e6',
      name: '4…e6 5.Nf3 Nf6 6.Be2',
      group: '2…d5 — other 4th moves',
      story: 'Black plays …e6 before …Nf6. Nf3 and Be2: it is the 4…Nf6 5.Nf3 e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and keeps the queen on d5.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, which also covers d4.',
          arrows: ['f3d4'],
        },
        {
          san: 'Nf6',
          why: 'Black develops the knight.',
        },
        'Be2',
      ],
      plan: 'This is 4…Nf6 5.Nf3 e6 6.Be2: castle next. After …Nc6 or …Be7, see those lines.',
    },
    {
      id: 'ws-d5-e5-qxd1',
      name: '4…e5 5.dxe5 Qxd1+ 6.Kxd1',
      group: '2…d5 — other 4th moves',
      story: 'Black hits d4 with the e-pawn. Take on e5: Black swaps queens to win the pawn back, and your king is safe in the centre.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4',
        {
          san: 'e5',
          why: 'Black hits d4 and grabs space.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'dxe5',
          why: 'Take the pawn: Black has to spend time winning it back.',
          arrows: ['d1d5:r'],
        },
        {
          san: 'Qxd1+',
          why: 'Black swaps queens with check.',
        },
        {
          san: 'Kxd1',
          why: 'Take back with the king, the only way; with the queens off it is safe in the centre.',
        },
      ],
      plan:
        'You are a pawn up for now, and Black will spend moves trying to win it back with …Nc6 and …Nge7. Develop with Nf3, Na3 and Kc2, or guard e5 with f4. White is slightly better (Stockfish about +0.6).',
    },
    {
      id: 'ws-d5-e5-qxe5',
      name: '4…e5 5.dxe5 Qxe5+ 6.Be2',
      group: '2…d5 — other 4th moves',
      story: 'Black takes back on e5 with check. Block with Be2; Nf3 then hits the queen again.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4', 'e5', 'dxe5',
        {
          san: 'Qxe5+',
          why: 'Black takes back with check.',
        },
        {
          san: 'Be2',
          why: 'Block with a developing move.',
        },
      ],
      plan:
        'Nf3 hits the queen if it stays on e5; then castle and Na3–c4 or Re1. Black\'s queen will be chased again, and you are well ahead in development (Stockfish about +0.8).',
    },
    {
      id: 'ws-d5-g6',
      name: '4…g6 5.Nf3 Bg7 6.Be2',
      group: '2…d5 — other 4th moves',
      story: 'Black fianchettoes the bishop against d4. Nf3 and Be2, castle, and keep d4 guarded.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5', 'Qxd5', 'd4',
        {
          san: 'g6',
          why: 'Black prepares to put the bishop on g7, aiming at d4.',
        },
        {
          san: 'Nf3',
          why: 'Develop and add a guard to d4 before …Bg7.',
          arrows: ['f3d4'],
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on the long diagonal.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Be2',
          why: 'Develop and castle next.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'Castle, then Na3 or Be3. The g7 bishop piles up on d4, so keep it guarded. If Black takes on d4, cxd4 frees c3, and Nc3 hits the queen.',
    },
    {
      id: 'ws-d5-3nf6',
      name: '3…Nf6 4.Nf3 Nxd5 5.d4',
      group: '2…d5 — other 4th moves',
      story: 'Black takes back on d5 with the knight instead of the queen. Develop with Nf3 and play d4: the c3 pawn backs it up as usual.',
      moves: [
        'e4', 'c5', 'c3', 'd5', 'exd5',
        {
          san: 'Nf6',
          why: 'Black develops first and plans to take back on d5 with the knight.',
          arrows: ['f6d5:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop: Black will win the pawn back, so there is no need to cling to it.',
        },
        {
          san: 'Nxd5',
          why: 'Black takes back with the knight.',
        },
        {
          san: 'd4',
          why: 'Take the centre, with the c3 pawn behind it.',
          arrows: ['c3d4'],
        },
      ],
      plan:
        'If …cxd4, check with Bb5+ first and castle; you can take back on d4 later, and you are ahead in development. Against …e6, develop with Bd3 or Be2 and castle, keeping the c3–d4 chain.',
    },

    // ─────────────────────────────── 2...Nf6
    {
      id: 'ws-nf6-main',
      name: '2…Nf6 3.e5 Nd5 4.d4 cxd4 5.cxd4 d6 6.Nf3 Nc6 7.Bc4 Nb6 8.Bb5: the main line',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story:
        'Black hits e4 with the knight. Push e5 and build with d4 and Nf3. Bc4 kicks the d5 knight to b6, and Bb5 pins the c6 knight, so after …dxe5 Nxe5 the pressure on c6 and d7 wins you the bishop pair.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'Nf6',
          why: 'Black hits e4 at once.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'e5',
          why: 'Push: the knight has to leave f6.',
          arrows: ['e5f6:r'],
          detail: 'Guarding e4 with d3 or Qc2 is passive. e5 gains space and time, and d4 follows.',
        },
        {
          san: 'Nd5',
          why: 'The knight jumps to d5.',
        },
        {
          san: 'd4',
          why: 'Take the centre; the c3 pawn backs up d4.',
          arrows: ['c3d4', 'c5d4:r'],
        },
        {
          san: 'cxd4',
          why: 'Black swaps on d4.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: you keep pawns on d4 and e5.',
        },
        {
          san: 'd6',
          why: 'Black hits the e5 pawn.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard e5.',
          arrows: ['f3e5'],
        },
        {
          san: 'Nc6',
          why: 'Black adds a second attacker on e5 and hits d4 as well.',
          arrows: ['c6e5:r', 'c6d4:r'],
        },
        {
          san: 'Bc4',
          why: 'Develop with a hit on the d5 knight.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'Black kicks the bishop.',
          arrows: ['b6c4:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight: it guards e5, and now it can\'t move.',
          arrows: ['b5c6:r', 'c6e8:y'],
          avoid: [
            {
              san: 'Bxf7+',
              why: '8.Bxf7+? Kxf7 9.Ng5+ Kg8 is a bishop for a pawn, and Black\'s king is safe on g8 (Stockfish about −2.9). Even the best follow-up, 9.e6+, leaves Black better.',
            },
          ],
        },
        {
          san: 'dxe5',
          why: 'Black takes on e5.',
        },
        {
          san: 'Nxe5',
          why: 'Take back with the knight, which now hits the pinned c6 knight.',
          arrows: ['e5c6:r'],
        },
        {
          san: 'Bd7',
          why: 'Black breaks the pin.',
          arrows: ['d7c6'],
        },
        {
          san: 'Nxd7',
          why: 'Take the bishop: you get the bishop pair.',
        },
        {
          san: 'Qxd7',
          why: 'Black takes back with the queen.',
        },
        {
          san: 'Nc3',
          why: 'Develop the last knight, which also guards the b5 bishop.',
          arrows: ['c3b5'],
        },
      ],
      plan:
        'You have the bishop pair and an isolated d-pawn; Black has two knights aimed at d4 and d5. Castle and play Be3, then Rc1 down the open c-file; once Black has played …e6, Qg4 can eye the kingside. A level game where your bishops count in the long run.',
    },
    {
      id: 'ws-nf6-bd7',
      name: 'Main line: 8…Bd7 9.Nc3',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black breaks the pin before taking on e5. Develop with Nc3; if …dxe5, take back with the d-pawn.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4', 'd6', 'Nf3', 'Nc6', 'Bc4', 'Nb6', 'Bb5',
        {
          san: 'Bd7',
          why: 'Black unpins the c6 knight before anything else.',
          arrows: ['d7c6'],
        },
        {
          san: 'Nc3',
          why: 'Develop: the knight adds a guard to the b5 bishop.',
          arrows: ['c3b5'],
        },
      ],
      plan:
        'If …dxe5, take back with the d-pawn: the e5 pawn cramps Black\'s kingside, and castling and Qe2 follow. If Black keeps the tension, castle and play Be3 or exd6. Your pieces have more room.',
    },
    {
      id: 'ws-nf6-7dxe5',
      name: 'Main line: 7…dxe5 8.dxe5',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black swaps on e5 before the knight is kicked. Take back with the d-pawn and keep a pawn on e5.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4', 'd6', 'Nf3', 'Nc6', 'Bc4',
        {
          san: 'dxe5',
          why: 'Black takes on e5 at once.',
        },
        {
          san: 'dxe5',
          why: 'Take back with the pawn: the e5 pawn takes d6 and f6 from Black\'s pieces.',
          arrows: ['e5d6', 'e5f6'],
          avoid: [
            {
              san: 'Nc3',
              why: '8.Nc3? Nxc3 9.bxc3 exd4 10.cxd4 leaves you a pawn down, because you never took back on e5 (Stockfish about −0.3).',
            },
          ],
        },
      ],
      plan:
        'Black usually hits the bishop with …Nb6, and the queens may come off with Qxd8+. The e5 pawn still gives you more space: Bb3, Nc3 and Nd4 or Bf4 follow. Watch for …Ndb4, hitting c2 and d3.',
    },
    {
      id: 'ws-nf6-7e6',
      name: 'Main line: 7…e6 8.O-O',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black keeps the knight on d5 and plays …e6. Castle, then Qe2 and Nc3.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4', 'd6', 'Nf3', 'Nc6', 'Bc4',
        {
          san: 'e6',
          why: 'Black backs up the d5 knight with a pawn.',
          arrows: ['e6d5'],
        },
        {
          san: 'O-O',
          why: 'Castle: Qe2 and Nc3 come next.',
          arrows: ['d1e2:b', 'b1c3:b'],
        },
      ],
      plan:
        'Qe2, Nc3 and Rd1. If Black swaps on c3, take back with the b-pawn: c3 then backs up d4 again. If Black takes on e5, take back with the d-pawn when you can.',
    },
    {
      id: 'ws-nf6-6dxe5',
      name: 'Main line: 6…dxe5 7.dxe5',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black swaps on e5 before developing. Take back with the d-pawn, then Bc4 and castle.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4', 'd6', 'Nf3',
        {
          san: 'dxe5',
          why: 'Black swaps on e5 before developing.',
        },
        {
          san: 'dxe5',
          why: 'Take back with the pawn and keep it on e5.',
          avoid: [
            {
              san: 'Bc4',
              why: '7.Bc4? exd4 8.Qxd4 e6 leaves you a pawn down (Stockfish about −0.5).',
            },
          ],
        },
      ],
      plan:
        'Bc4 hits the knight. If it drops back to b6, Qxd8+ swaps queens: after …Kxd8 Black can no longer castle, and after …Nxd8, Bb5+ is check. Otherwise castle and play Qe2; the e5 pawn gives you space on the kingside.',
    },
    {
      id: 'ws-nf6-6e6',
      name: 'Main line: 6…e6 7.Bc4',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black backs up the knight with …e6. Bc4 hits it again; castle and Qe2 follow.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4', 'd6', 'Nf3',
        {
          san: 'e6',
          why: 'Black supports the knight and opens the f8 bishop.',
          arrows: ['e6d5'],
        },
        {
          san: 'Bc4',
          why: 'Develop the bishop with pressure on the d5 knight.',
          arrows: ['c4d5:r'],
        },
      ],
      plan:
        'Castle and play Qe2. Black usually goes …Be7 and castles, or …Nc6, which is the 7…e6 line. If Black swaps on e5, take back with the d-pawn.',
    },
    {
      id: 'ws-nf6-5nc6',
      name: '5…Nc6 6.Nf3 e6 7.Bc4',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black develops the knight before …d6. Nf3 and Bc4, then castle.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4',
        {
          san: 'Nc6',
          why: 'Black develops and hits d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, which guards d4 and e5.',
          arrows: ['f3d4', 'f3e5'],
        },
        {
          san: 'e6',
          why: 'Black backs up the d5 knight.',
          arrows: ['e6d5'],
        },
        {
          san: 'Bc4',
          why: 'Develop with a hit on the knight; castle next.',
          arrows: ['c4d5:r'],
        },
      ],
      plan:
        'Castle, then Qe2 and Nc3. Against …Nb6, drop the bishop back to b3 or d3. Against …d6, you are in the 7…e6 line.',
    },
    {
      id: 'ws-nf6-5nc6-d6',
      name: '5…Nc6 6.Nf3 d6 7.Bc4',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black plays …Nc6 and …d6 the other way round. Bc4 brings you to the main line.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4', 'Nc6', 'Nf3',
        {
          san: 'd6',
          why: 'Black hits e5 with the pawn.',
          arrows: ['d6e5:r'],
        },
        'Bc4',
      ],
      plan: 'This is the main line after 7.Bc4: against …Nb6, Bb5 pins the c6 knight.',
    },
    {
      id: 'ws-nf6-5e6',
      name: '5…e6 6.Nf3 d6 7.Bc4',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black plays …e6 first. Nf3 and Bc4: it is the 6…e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and supports the knight.',
          arrows: ['e6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4 and e5.',
          arrows: ['f3d4', 'f3e5'],
        },
        {
          san: 'd6',
          why: 'Black hits e5.',
          arrows: ['d6e5:r'],
        },
        'Bc4',
      ],
      plan: 'This is 6…e6 7.Bc4: castle and play Qe2. If Black swaps on e5, take back with the d-pawn.',
    },
    {
      id: 'ws-nf6-5e6-nc6',
      name: '5…e6 6.Nf3 Nc6 7.Bc4',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black plays …e6 and …Nc6. Bc4 and castle: it is the 5…Nc6 6.Nf3 e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'cxd4', 'e6', 'Nf3',
        {
          san: 'Nc6',
          why: 'Black develops the knight and hits d4.',
          arrows: ['c6d4:r'],
        },
        'Bc4',
      ],
      plan: 'This is 5…Nc6 6.Nf3 e6 7.Bc4: castle, then Qe2 and Nc3.',
    },
    {
      id: 'ws-nf6-4e6',
      name: '4…e6 5.Nf3 cxd4 6.cxd4',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black supports the knight before swapping. Nf3, and after …cxd4 take back with the pawn: it is the 5…e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'e6',
          why: 'Black supports the knight and keeps the tension on d4.',
          arrows: ['e6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop: d4 is guarded by the c3 pawn, the knight and the queen.',
          arrows: ['c3d4', 'f3d4'],
        },
        {
          san: 'cxd4',
          why: 'Black swaps on d4 after all.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: this is the 5…e6 line.',
        },
      ],
      plan: 'This is 5…e6 6.Nf3: against …d6 or …Nc6, Bc4 hits the knight, then castle.',
    },
    {
      id: 'ws-nf6-4d6',
      name: '4…d6 5.Nf3',
      group: '2…Nf6 — 3.e5 Nd5 4.d4',
      story: 'Black hits e5 before swapping on d4. Nf3 guards it; after …cxd4 cxd4 you are in the main line.',
      moves: [
        'e4', 'c5', 'c3', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'd6',
          why: 'Black hits e5 at once.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard e5; the c3 pawn still backs up d4.',
          arrows: ['f3e5', 'c3d4'],
        },
      ],
      plan:
        'Black usually swaps with …cxd4: take back with the pawn, and 6.cxd4 brings you to the main line. Against …Nc6, Bc4 hits the d5 knight. If …dxe5, take back with the d-pawn.',
    },

    // ─────────────────────────────── 2...Nc6 3.d4 cxd4 4.cxd4 d5
    {
      id: 'ws-nc6-main',
      name: '2…Nc6 3.d4 cxd4 4.cxd4 d5 5.exd5 Qxd5 6.Nf3 Bg4 7.Be2 e6 8.Nc3 Bb4 9.O-O',
      group: '2…Nc6 — 4…d5',
      story:
        'Black swaps on d4, then hits e4 with …d5. Take on d5 and guard d4 with Nf3. After …Bg4, unpin with Be2; Nc3 hits the queen, and castling breaks the pin from b4. Your isolated d-pawn gives you space and active pieces.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'Nc6',
          why: 'Black develops and adds a guard to d4.',
          arrows: ['c6d4'],
        },
        {
          san: 'd4',
          why: 'Take the centre at once: the c3 pawn is ready to take back.',
          arrows: ['c3d4'],
        },
        {
          san: 'cxd4',
          why: 'Black swaps pawns, as in most Sicilians.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the c-pawn: you have pawns on d4 and e4.',
        },
        {
          san: 'd5',
          why: 'Black hits e4 before you can play Nc3.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take: Black has to win the pawn back with the queen.',
        },
        {
          san: 'Qxd5',
          why: 'Black takes back; the queen hits d4.',
          arrows: ['d5d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 with the knight, so Nc3 can hit the queen next.',
          arrows: ['f3d4', 'b1c3:b'],
        },
        {
          san: 'Bg4',
          why: 'Black pins the knight, so it is a shaky guard for d4.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Break the pin and get ready to castle.',
          arrows: ['e2f3'],
          detail:
            '7.Nc3 is the sharp choice: after …Bxf3 8.gxf3 Qxd4 9.Qxd4 Nxd4 you are a pawn down in an endgame and rely on your bishops. Stockfish rates it a little higher (about +0.3 against +0.2), but Be2 is simpler: your king is safe and d4 stays guarded.',
        },
        {
          san: 'e6',
          why: 'Black frees the f8 bishop; the g4 bishop is already outside the pawn chain.',
        },
        {
          san: 'Nc3',
          why: 'Develop with a hit on the queen.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Bb4',
          why: 'Black pins the c3 knight to your king.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'O-O',
          why: 'Castle, so the c3 knight is no longer pinned.',
        },
      ],
      plan:
        'The c3 knight is free again and hits the queen, so Black has to move it or take on c3. Answer …Bxc3 with bxc3: the c3 and d4 pawns make a solid centre, and Rb1 hits b7. Otherwise a3 asks the b4 bishop, and h3, Be3 and Rc1 complete your set-up. With an isolated d-pawn, active pieces matter most.',
    },
    {
      id: 'ws-nc6-8qa5',
      name: 'Main line: 8…Qa5 9.O-O',
      group: '2…Nc6 — 4…d5',
      story: 'Black moves the queen to a5, where it pins your knight. Castle and the pin is gone.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3', 'Bg4', 'Be2', 'e6', 'Nc3',
        {
          san: 'Qa5',
          why: 'Black steps out of the knight\'s reach and pins it from a5.',
          arrows: ['a5c3:r'],
        },
        {
          san: 'O-O',
          why: 'Castle at once: the c3 knight is free again.',
        },
      ],
      plan:
        'h3 asks the bishop, and a3 with b4 can gain time on the queen. Be3 and Rc1 complete your set-up. Black wants …Nf6, …Be7 and …O-O, then pressure on d4.',
    },
    {
      id: 'ws-nc6-7nf6-qd8',
      name: 'Main line: 7…Nf6 8.Nc3 Qd8 9.d5',
      group: '2…Nc6 — 4…d5',
      story: 'Black develops the knight instead of playing …e6. Nc3 sends the queen home, and d5 hits the c6 knight, which has no good square.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'Nf6',
          why: 'Black develops the knight instead of playing …e6.',
        },
        {
          san: 'Nc3',
          why: 'Bring the knight out and make the queen move again.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Qd8',
          why: 'The queen goes back to d8.',
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight is hit, and none of its squares is good.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'Black\'s best is …Bxf3: take back with the g-pawn, and after the knight moves, Qb3 hits b7. If the knight goes to b8 at once, castle and push on. Black\'s pieces are tangled, and you are close to winning (Stockfish about +3.5).',
    },
    {
      id: 'ws-nc6-7nf6-qa5',
      name: 'Main line: 7…Nf6 8.Nc3 Qa5 9.O-O',
      group: '2…Nc6 — 4…d5',
      story: 'Black develops the knight, and the queen goes to a5. Castle: the pin on the c3 knight is gone.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3', 'Bg4', 'Be2', 'Nf6', 'Nc3',
        {
          san: 'Qa5',
          why: 'Black puts the queen on a5, pinning your knight.',
          arrows: ['a5c3:r'],
        },
        {
          san: 'O-O',
          why: 'Castle and break the pin.',
        },
      ],
      plan:
        'Black usually plays …e6 and …Be7 next. Be3, Qb3 to hit b7, and h3 to ask the bishop complete your set-up; your pieces are active, and d4 is well guarded.',
    },
    {
      id: 'ws-nc6-ooo',
      name: 'Main line: 7…O-O-O? 8.Nc3',
      group: '2…Nc6 — 4…d5',
      story: 'Black castles long, putting the rook behind the queen on the d-file. Nc3 hits the queen, and Black\'s king on c8 sits on the open c-file.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'O-O-O',
          why: 'Black castles long, so the rook backs up the queen on the d-file, but the king is exposed.',
        },
        {
          san: 'Nc3',
          why: 'Hit the queen: Black\'s king on c8 is next.',
          arrows: ['c3d5:r'],
        },
      ],
      plan:
        'The queen has to move, and then the d8 rook hits d4: Be3 keeps it guarded. Then a3, b4 and Rc1 or Qa4 go after the king on the open c-file. Stockfish about +2.9.',
    },
    {
      id: 'ws-nc6-bxf3',
      name: 'Main line: 7…Bxf3 8.Bxf3 Qxd4? 9.Bxc6+',
      group: '2…Nc6 — 4…d5',
      story: 'Black swaps on f3, and the bishop that takes back hits the queen. If Black grabs d4, Bxc6+ removes the queen\'s only guard with check.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'Bxf3',
          why: 'Black swaps the bishop for your knight at once.',
        },
        {
          san: 'Bxf3',
          why: 'Take back with the bishop, which now hits the queen.',
          arrows: ['f3d5:r'],
          detail:
            'If Black avoids the trap below, push d5 to kick the c6 knight (after …Qa5+, block with Bd2 first). Your bishops and lead in development give you a big advantage.',
          avoid: [
            {
              san: 'gxf3',
              why: '8.gxf3? breaks up your kingside and leaves d4 weak: Black is better (Stockfish about −0.5 against +2.4 for Bxf3).',
            },
          ],
        },
        {
          san: 'Qxd4',
          why: 'Black grabs the d4 pawn, but walks into a trap.',
        },
        {
          san: 'Bxc6+',
          why: 'Take the knight with check: it was the only guard of Black\'s queen.',
          arrows: ['c6e8:r', 'd1d4:r'],
        },
        {
          san: 'bxc6',
          why: 'Black takes back, and the queen is left hanging.',
        },
        {
          san: 'Qxd4',
          why: 'Take the queen: you are a queen up for a pawn.',
        },
      ],
      plan:
        'You are a queen up for a pawn. Develop with Nc3 and Be3, castle, and trade pieces.',
    },
    {
      id: 'ws-nc6-6e5',
      name: '6…e5 7.Nc3 Bb4 8.Bd2 Bxc3 9.Bxc3',
      group: '2…Nc6 — 4…d5',
      story: 'Black hits d4 with the e-pawn. Nc3 gains time on the queen; after the pin and …Bxc3, take back with the bishop and keep the bishop pair.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3',
        {
          san: 'e5',
          why: 'Black hits d4 again and frees the f8 bishop.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Hit the queen before Black can take on d4.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Bb4',
          why: 'Black pins the knight, so the queen can stay on d5.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'Bd2',
          why: 'Unpin with the bishop.',
          detail: '8.Be2 is just as good. Bd2 means that after …Bxc3 you take back with the bishop, not a pawn.',
        },
        {
          san: 'Bxc3',
          why: 'Black swaps on c3.',
        },
        {
          san: 'Bxc3',
          why: 'Take back with the bishop: you keep your pawns intact and the bishop pair.',
          avoid: [
            {
              san: 'bxc3',
              why: '9.bxc3?! exd4 10.Nxd4 leaves your queenside pawns split, and Black is fine (Stockfish about 0.0 against +0.4).',
            },
          ],
        },
      ],
      plan:
        'If …e4, the knight goes to e5, and Be2 and castling follow. If …exd4, take back with the knight. Either way you have the bishop pair, and Black\'s king is still on e8.',
    },
    {
      id: 'ws-nc6-6nf6-qd8',
      name: '6…Nf6 7.Nc3 Qd8 8.d5',
      group: '2…Nc6 — 4…d5',
      story: 'Black develops the knight and leaves the queen in the open. Nc3 sends it home, and d5 hits the c6 knight.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3',
        {
          san: 'Nf6',
          why: 'Black develops, but leaves the queen in the open.',
        },
        {
          san: 'Nc3',
          why: 'Develop and kick the queen.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Qd8',
          why: 'The queen retreats all the way.',
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight is hit and has no good square.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'The knight usually goes back to b8. Then Bb5+ and castling leave Black far behind in development, with your d5 pawn cramping the queenside. Stockfish about +4.',
    },
    {
      id: 'ws-nc6-6nf6-qa5',
      name: '6…Nf6 7.Nc3 Qa5 8.d5',
      group: '2…Nc6 — 4…d5',
      story: 'The queen goes to a5 and pins your knight. Push d5 anyway: the c6 knight is hit, and the pin doesn\'t stop the pawn.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3', 'Nf6', 'Nc3',
        {
          san: 'Qa5',
          why: 'The queen goes to a5, where it pins your knight.',
          arrows: ['a5c3:r'],
        },
        {
          san: 'd5',
          why: 'Push anyway: the c6 knight is hit.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'After …Nb8, develop with Bg5 or Bc4 and castle; Bd2 breaks the pin on the c3 knight if you need it. Black has spent five moves on the queen and knights and has nothing to show for it. Stockfish about +3.2.',
    },
    {
      id: 'ws-nc6-6e6-bb4',
      name: '6…e6 7.Nc3 Bb4 8.Bd3',
      group: '2…Nc6 — 4…d5',
      story: 'Black plays …e6 before …Bg4. Nc3 gains time on the queen, and Bd3 aims at h7.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop before the c8 bishop has come out.',
        },
        {
          san: 'Nc3',
          why: 'Gain a tempo on the queen.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Bb4',
          why: 'Black pins the knight, so it can\'t take on d5.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'Bd3',
          why: 'Develop, aiming at h7, and castle next.',
          arrows: ['d3h7:b', 'e1g1:b'],
        },
      ],
      plan:
        'Castle, then a3 to ask the bishop, and Be3 or Bf4 and Re1. Your pieces are active and the d-pawn gives you the e5 square for a knight. Only the f3 knight guards d4 now, but …Nxd4? Nxd4 Qxd4 loses the queen to Bb5+. Stockfish about +0.9.',
    },
    {
      id: 'ws-nc6-6e6-qd8',
      name: '6…e6 7.Nc3 Qd8 8.Bd3',
      group: '2…Nc6 — 4…d5',
      story: 'Black puts the queen back on d8. Bd3 and castle: a classic isolated d-pawn position.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd5', 'exd5', 'Qxd5', 'Nf3', 'e6', 'Nc3',
        {
          san: 'Qd8',
          why: 'Black puts the queen back on d8.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop towards Black\'s kingside and castle next.',
          arrows: ['d3h7:b'],
        },
      ],
      plan:
        'Castle, Re1, and Bg5 or Bf4. Keep pieces on, aim at the kingside, and push d5 when it opens lines for your pieces. Black wants to blockade d5 with a knight and swap pieces. Only the f3 knight guards d4 for now, but …Nxd4? Nxd4 Qxd4 loses the queen to Bb5+.',
    },
    {
      id: 'ws-nc6-3d5',
      name: '3…d5 4.exd5 Qxd5 5.Nf3',
      group: '2…Nc6 — 4…d5',
      story: 'Black hits e4 before swapping on d4. Take on d5 and develop with Nf3: it is the 2…d5 4…Nc6 line.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4',
        {
          san: 'd5',
          why: 'Black hits e4 before taking on d4.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take on d5.',
        },
        {
          san: 'Qxd5',
          why: 'Black takes back with the queen, which also hits d4.',
        },
        'Nf3',
      ],
      plan: 'This is 2…d5 3.exd5 Qxd5 4.d4 Nc6 5.Nf3: see those lines. Against …Bg4, Be2; against …cxd4, cxd4.',
    },

    // ─────────────────────────────── 2...Nc6: d5 kicks the knight
    {
      id: 'ws-nc6-e6',
      name: '4…e6 5.d5 exd5 6.exd5 Ne5 7.Nf3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black plays …e6 instead of …d5. Push d5 at once: the c6 knight is hit. After the swap on d5 it goes to e5, and Nf3 challenges it.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'e6',
          why: 'Black prepares …d5, but your d-pawn moves first.',
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight is hit, and …d5 is no longer possible.',
          arrows: ['d5c6:r'],
          detail: 'Nf3 is the usual move, but d5 is stronger (Stockfish about +0.75 against +0.45).',
        },
        {
          san: 'exd5',
          why: 'Black swaps pawns.',
        },
        {
          san: 'exd5',
          why: 'Take back: the c6 knight is hit again.',
          arrows: ['d5c6:r'],
          avoid: [
            {
              san: 'Qxd5',
              why: '6.Qxd5? Nf6 gains time on the queen, and e4 falls soon after (Stockfish about −2).',
            },
          ],
        },
        {
          san: 'Ne5',
          why: 'The knight goes to the centre.',
        },
        {
          san: 'Nf3',
          why: 'Challenge the knight at once.',
          arrows: ['f3e5:r'],
        },
      ],
      plan:
        'If Black swaps on f3, take back with the queen: it is active there, and Bd3 and castling follow. Your d5 pawn cramps Black, and you are ahead in development. Stockfish about +0.6.',
    },
    {
      id: 'ws-nc6-e6-nce7',
      name: '4…e6 5.d5 exd5 6.exd5 Nce7 7.d6',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'The knight drops back to e7. Push again: d6 kicks it once more and splits Black\'s position in two.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'e6', 'd5', 'exd5', 'exd5',
        {
          san: 'Nce7',
          why: 'Black tucks the knight in on e7.',
        },
        {
          san: 'd6',
          why: 'Push again: the knight is hit, and the d6 pawn cramps Black\'s whole position.',
          arrows: ['d6e7:r'],
        },
      ],
      plan:
        'The knight has to move again. Qe2+ can stop Black castling, then Nf3, Nc3 and Bf4 support the d6 pawn. Black is far behind in development. Stockfish about +6.',
    },
    {
      id: 'ws-nc6-e6-nb8',
      name: '4…e6 5.d5 exd5 6.exd5 Nb8 7.Qe2+',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'The knight goes all the way back. Qe2+ forces a block on e7, and Black\'s pieces get in each other\'s way.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'e6', 'd5', 'exd5', 'exd5',
        {
          san: 'Nb8',
          why: 'Black retreats all the way home.',
        },
        {
          san: 'Qe2+',
          why: 'Check: Black has to block on e7, where any piece stands badly.',
          arrows: ['e2e8:r'],
          detail: '7.Nc3 is natural, but the check is much stronger (Stockfish about +2.7 against +1.3).',
        },
        {
          san: 'Qe7',
          why: 'Black blocks with the queen.',
        },
        {
          san: 'Be3',
          why: 'Develop the bishop between the queens: Black can\'t swap them, and the queen on e7 still blocks the f8 bishop.',
        },
      ],
      plan:
        'Black\'s b8 knight and f8 bishop are still at home, and the queen on e7 blocks the bishop. Nc3 and Nf3 follow, and the d5 pawn cramps Black. Stockfish about +2.4.',
    },
    {
      id: 'ws-nc6-e6-qa5',
      name: '4…e6 5.d5 exd5 6.exd5 Qa5+ 7.Nc3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black checks before moving the knight. Block with Nc3: the c6 knight is still attacked.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'e6', 'd5', 'exd5', 'exd5',
        {
          san: 'Qa5+',
          why: 'Black checks first.',
          arrows: ['a5e1:r'],
        },
        {
          san: 'Nc3',
          why: 'Block with the knight: your d5 pawn still attacks the c6 knight.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'The check changed nothing: the c6 knight still has to move, and you have developed a piece. After …Nb8, Qe2+ stops Black castling, and Nf3 and Bd2 follow. Stockfish about +5.',
    },
    {
      id: 'ws-nc6-e6-nb4',
      name: '4…e6 5.d5 exd5 6.exd5 Nb4 7.Nc3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'The knight jumps to b4 and hits d5. Guard it with Nc3; a3 will soon ask the knight where it is going.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'e6', 'd5', 'exd5', 'exd5',
        {
          san: 'Nb4',
          why: 'The knight jumps to b4 and hits d5.',
          arrows: ['b4d5:r', 'b4c2:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop and add a guard to d5; your queen covers c2.',
          arrows: ['c3d5', 'd1c2'],
        },
      ],
      plan:
        'a3 kicks the knight, which has few safe squares: after …Na6, Bxa6 doubles Black\'s a-pawns. Nf3, Be2 or Bc4, and castle. Stockfish about +3.',
    },
    {
      id: 'ws-nc6-e6-bb4',
      name: '4…e6 5.d5 exd5 6.exd5 Bb4+ 7.Nc3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black checks with the bishop first. Block with Nc3; the c6 knight is still attacked.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'e6', 'd5', 'exd5', 'exd5',
        {
          san: 'Bb4+',
          why: 'Black checks with the bishop.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'Nc3',
          why: 'Block with the knight; d5 still hits c6.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'Black usually checks again with …Qe7+: block with Be2. Then the c6 knight has to move, and Nf3 and castling follow. Stockfish about +0.8.',
    },
    {
      id: 'ws-nc6-e6-ne5',
      name: '4…e6 5.d5 Ne5 6.f4 Ng6 7.d6',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black puts the knight on e5 instead of taking. f4 kicks it to g6, and d6 cramps Black\'s whole position.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'e6', 'd5',
        {
          san: 'Ne5',
          why: 'Black puts the knight in the centre instead of taking.',
        },
        {
          san: 'f4',
          why: 'Kick the knight again with a pawn.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'Ng6',
          why: 'The knight drops back to g6.',
        },
        {
          san: 'd6',
          why: 'Push: the d6 pawn blocks the d7 pawn and covers e7 and c7.',
          arrows: ['d6e7', 'd6c7'],
        },
      ],
      plan:
        'Nf3 and Nc3, keeping e4 and f4 guarded. Black\'s play is …Qb6 and …f6 to attack your centre; don\'t push e5 until it is safe. Stockfish about +0.9.',
    },
    {
      id: 'ws-nc6-d6-ng6',
      name: '4…d6 5.d5 Ne5 6.f4 Ng6 7.Nc3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black guards e5 with …d6 but can\'t stop d5. The knight is kicked to e5, then to g6 by f4, and you have a huge centre.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'd6',
          why: 'Black frees the c8 bishop, but …d5 is now a move further away.',
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight is hit and has no …d5 to lean on.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Ne5',
          why: 'The knight jumps to e5.',
        },
        {
          san: 'f4',
          why: 'Kick it again: there is no safe square for it in the centre.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'Ng6',
          why: 'The knight retreats to g6.',
        },
        {
          san: 'Nc3',
          why: 'Develop, guarding e4.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'You have pawns on d5, e4 and f4, and Black\'s knights are on g6 and g8. Nf3, Bd3 or Be2 and castle; e5 later breaks Black open. Stockfish about +3.',
    },
    {
      id: 'ws-nc6-d6-nd7',
      name: '4…d6 5.d5 Ne5 6.f4 Nd7 7.Nc3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'The knight drops back to d7 instead, where it blocks the c8 bishop. Develop with Nc3: your centre is huge.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd6', 'd5', 'Ne5', 'f4',
        {
          san: 'Nd7',
          why: 'The knight drops back to d7.',
        },
        {
          san: 'Nc3',
          why: 'Develop and add a guard to e4.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Nf3, Be2 or Bd3, and castle. Black is cramped: the d7 knight blocks the c8 bishop, and the g8 knight has few squares. Stockfish about +3.3.',
    },
    {
      id: 'ws-nc6-d6-nb8',
      name: '4…d6 5.d5 Nb8 6.Nc3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'The knight goes back home. Develop with Nc3: you have gained space and Black has lost time.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'd6', 'd5',
        {
          san: 'Nb8',
          why: 'The knight goes back to b8.',
        },
        {
          san: 'Nc3',
          why: 'Develop: you have gained space, and Black has lost two moves.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Nf3, h3 and Bc4 or Be2, then castle. You have more space and an easy game; e5 later is your break. Stockfish about +1.6.',
    },
    {
      id: 'ws-nc6-g6-nb8',
      name: '4…g6 5.d5 Nb8 6.Qd4',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black plays …g6 and leaves the long diagonal open. d5 kicks the knight home, and Qd4 hits the h8 rook.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'g6',
          why: 'Black wants …Bg7 to add a second attacker on d4.',
        },
        {
          san: 'd5',
          why: 'Push before …Bg7: the knight is hit.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Nb8',
          why: 'The knight retreats all the way to b8.',
        },
        {
          san: 'Qd4',
          why: 'Hit the h8 rook: …g6 has opened the long diagonal.',
          arrows: ['d4h8:r'],
        },
      ],
      plan:
        'Black blocks with …Nf6 or …f6. Against …Nf6, e5 kicks the knight back. Against …f6, Black\'s kingside is weak: Nc3, Be3 and Nf3. Stockfish about +2.3.',
    },
    {
      id: 'ws-nc6-g6-ne5',
      name: '4…g6 5.d5 Ne5? 6.f4',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black puts the knight on e5, but …g6 has taken its retreat square. f4 traps it.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4', 'g6', 'd5',
        {
          san: 'Ne5',
          why: 'The knight jumps to e5, but it has no way back.',
        },
        {
          san: 'f4',
          why: 'Kick the knight: g6 is taken by Black\'s own pawn, and every other square is covered.',
          arrows: ['f4e5:r'],
        },
      ],
      plan:
        'The knight is lost: …Nc6 dxc6, or …Bg7 fxe5 Bxe5, and you are a knight for a pawn up. Develop with Nf3, Nc3 and Bd3, and castle.',
    },
    {
      id: 'ws-nc6-nf6',
      name: '4…Nf6 5.d5 Ne5 6.f4 Ng6 7.e5',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black develops the other knight, but d5 kicks the c6 knight to e5 and f4 kicks it again. Then e5 hits the f6 knight too.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'Nf6',
          why: 'Black develops and hits e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight is hit, and …Nxe4 doesn\'t save it: after dxc6 bxc6 Black has only two pawns for the knight.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Ne5',
          why: 'The knight hops to e5.',
        },
        {
          san: 'f4',
          why: 'Kick it again.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'Ng6',
          why: 'The knight falls back to g6.',
        },
        {
          san: 'e5',
          why: 'Now the f6 knight is hit too: its best square is back on g8.',
          arrows: ['e5f6:r'],
        },
      ],
      plan:
        'Black\'s knights end up on g6 and g8; if Black gives up the f6 knight instead, you are a piece up for a pawn or two. Nf3, Nc3 and Bd3 follow. Stockfish about +5.',
    },
    {
      id: 'ws-nc6-e5',
      name: '4…e5 5.dxe5 Nxe5 6.Nc3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black hits d4 with the e-pawn. Take on e5, and after …Nxe5 develop with Nc3: the d6 square and the d7 pawn are Black\'s weak spots.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'e5',
          why: 'Black strikes at d4 with the e-pawn.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'dxe5',
          why: 'Take: the knight has to take back.',
        },
        {
          san: 'Nxe5',
          why: 'Black recaptures with the knight, which sits well on e5 for now.',
        },
        {
          san: 'Nc3',
          why: 'Develop and protect e4.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Nf3 or f4 kicks the e5 knight, and Bf4 and Nb5 aim at d6: with Black\'s c- and e-pawns gone, no pawn can ever guard it. Castle and use your lead in development. Stockfish about +1.4.',
    },
    {
      id: 'ws-nc6-3e6',
      name: '3…e6 4.d5 exd5 5.exd5 Ne5 6.Nf3',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'Black plays …e6 before swapping on d4. Push d5 just the same: after the swap the knight goes to e5, and Nf3 challenges it.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4',
        {
          san: 'e6',
          why: 'Black keeps the c5 pawn and prepares …d5.',
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight is hit, as in the …cxd4 lines.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'exd5',
          why: 'Black takes on d5.',
        },
        {
          san: 'exd5',
          why: 'Take back; the c6 knight is hit again.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Ne5',
          why: 'The knight goes to e5.',
        },
        {
          san: 'Nf3',
          why: 'Challenge the knight with a developing move.',
          arrows: ['f3e5:r'],
        },
      ],
      plan:
        'After …Nxf3+ Qxf3, Bd3 and castle; after …d6, swap on e5 or play Be2 and castle. Your d5 pawn cramps Black, and you are ahead in development. Stockfish about +0.8.',
    },
    {
      id: 'ws-nc6-3e6-ne5',
      name: '3…e6 4.d5 Ne5 5.f4 Ng6 6.d6',
      group: '2…Nc6 — d5 kicks the knight',
      story: 'The knight jumps to e5 instead. f4 kicks it to g6, and d6 cramps Black\'s whole position.',
      moves: [
        'e4', 'c5', 'c3', 'Nc6', 'd4', 'e6', 'd5',
        {
          san: 'Ne5',
          why: 'The knight jumps to e5 instead of moving back.',
        },
        {
          san: 'f4',
          why: 'Kick it with the f-pawn.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'Ng6',
          why: 'The knight goes back to g6.',
        },
        {
          san: 'd6',
          why: 'Push again: the d6 pawn blocks the d7 pawn and covers e7 and c7.',
          arrows: ['d6e7', 'd6c7'],
          detail: 'Stockfish rates d6 well above the natural Nf3.',
        },
      ],
      plan:
        'Nf3, Bd3 and castle, keeping e4 and f4 guarded. Black\'s pieces are stuck behind the d6 pawn; …b5 or …Qb6 is all Black has. Stockfish about +2.1.',
    },

    // ─────────────────────────────── 2...d6
    {
      id: 'ws-d6-nf6-g6',
      name: '2…d6 3.d4 cxd4 4.cxd4 Nf6 5.Nc3 g6 6.Nf3',
      group: '2…d6',
      story: 'Black swaps on d4 and plays a Dragon set-up. Unlike the Open Sicilian, you keep pawns on d4 and e4: develop calmly with Nc3 and Nf3.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'd6',
          why: 'Black prepares …Nf6 without allowing e5.',
        },
        {
          san: 'd4',
          why: 'Take the centre: the c3 pawn backs it up.',
          arrows: ['c3d4'],
        },
        {
          san: 'cxd4',
          why: 'Black takes on d4, as in most Sicilians.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn and keep a full centre.',
        },
        {
          san: 'Nf6',
          why: 'Black develops the knight with a hit on e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 with the knight: c3 is free again.',
          arrows: ['c3e4'],
        },
        {
          san: 'g6',
          why: 'Black goes for a Dragon-style fianchetto.',
        },
        {
          san: 'Nf3',
          why: 'Develop and add a guard to d4.',
          arrows: ['f3d4'],
          avoid: [
            {
              san: 'e5',
              why: '6.e5?! dxe5 opens the centre before you have developed, and Black is fine (Stockfish about +0.3 against +1.0 for Nf3).',
            },
          ],
        },
      ],
      plan:
        'Be2 or Bd3, h3 and castle; Be3 and Qd2 follow. Black\'s play is …Nc6 and …Bg4 against d4, so keep it guarded. You have more space and an easy game. Stockfish about +1.0.',
    },
    {
      id: 'ws-d6-nf6-e6',
      name: '5…e6 6.Nf3 Be7 7.Bd3',
      group: '2…d6',
      story: 'Black sets up a Scheveningen with pawns on d6 and e6. Develop with Nf3 and Bd3 and castle: you have more space.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4', 'cxd4', 'cxd4', 'Nf6', 'Nc3',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and keeps …d5 in reserve.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight.',
          arrows: ['f3d4'],
        },
        {
          san: 'Be7',
          why: 'Black develops and gets ready to castle.',
        },
        {
          san: 'Bd3',
          why: 'Put the bishop on d3, where it guards e4, and castle next.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'Castle, then Re1 or Qe2 and Bf4 or Be3. Your pawns on d4 and e4 give you more space, and d5 or e5 can come later. Stockfish about +1.1.',
    },
    {
      id: 'ws-d6-nf6-a6',
      name: '5…a6 6.Nf3',
      group: '2…d6',
      story: 'Black plays a Najdorf move. It does nothing against your centre: develop with Nf3.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4', 'cxd4', 'cxd4', 'Nf6', 'Nc3',
        {
          san: 'a6',
          why: 'Black keeps your pieces off b5 and prepares …b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nf3',
          why: 'Develop: …a6 does nothing against your centre.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'Bd3, h3 and castle. If Black plays …b5, a4 or Bd3 and e5 can hit the queenside and the f6 knight. You have more space. Stockfish about +1.0.',
    },
    {
      id: 'ws-d6-nf6-nc6',
      name: '5…Nc6 6.d5 Ne5 7.f4 Ng6 8.Nf3',
      group: '2…d6',
      story: 'Black develops the other knight, and d5 kicks it. After …Ne5, f4 kicks it again, and e5 is coming.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4', 'cxd4', 'cxd4', 'Nf6', 'Nc3',
        {
          san: 'Nc6',
          why: 'Black develops the other knight, but it can be kicked.',
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight is hit.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Ne5',
          why: 'The knight heads for e5.',
        },
        {
          san: 'f4',
          why: 'Kick it again with the f-pawn.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'Ng6',
          why: 'The knight steps back to g6.',
        },
        {
          san: 'Nf3',
          why: 'Develop and back up e5.',
          arrows: ['f3e5:b'],
        },
      ],
      plan:
        'e5 is coming, hitting the f6 knight too. Then Bd3 or Bb5+ and castle. Black\'s knights have no good squares, and your centre rolls. Stockfish about +3.',
    },
    {
      id: 'ws-d6-e6-nf6',
      name: '4…e6 5.Nc3 Nf6 6.Nf3',
      group: '2…d6',
      story: 'Black plays …e6 before …Nf6. Nc3 and Nf3: it is the 4…Nf6 5.Nc3 e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop first.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight to c3, which guards e4 and d5.',
          arrows: ['c3e4', 'c3d5'],
        },
        {
          san: 'Nf6',
          why: 'Black brings the knight out against e4.',
          arrows: ['f6e4:r'],
        },
        'Nf3',
      ],
      plan: 'This is 4…Nf6 5.Nc3 e6 6.Nf3: against …Be7, Bd3 and castle.',
    },
    {
      id: 'ws-d6-e6-a6',
      name: '4…e6 5.Nc3 a6 6.Nf3',
      group: '2…d6',
      story: 'Black plays …e6 and …a6 and delays the knight. Develop with Nf3, Bd3 and castle.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4', 'cxd4', 'cxd4', 'e6', 'Nc3',
        {
          san: 'a6',
          why: 'Black keeps your pieces off b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, which protects d4.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'Bd3 and castle; Re1 and Bf4 later. Black\'s pawns on d6 and e6 are solid but give little room. Stockfish about +1.0.',
    },
    {
      id: 'ws-d6-g6',
      name: '4…g6 5.Nc3 Bg7 6.Nf3',
      group: '2…d6',
      story: 'Black fianchettoes before …Nf6. Nc3 and Nf3: d4 and e4 are well guarded.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'g6',
          why: 'Black fianchettoes before developing the knight.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight to its natural square, guarding e4.',
          arrows: ['c3e4'],
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on the long diagonal, aiming at d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop: d4 now has a second guard.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'Be2 or h3 and Bd3, then castle; Be3 and Qd2 later. The g7 bishop bites on d4, so keep it guarded. Stockfish about +0.8.',
    },
    {
      id: 'ws-d6-nc6',
      name: '4…Nc6 5.d5',
      group: '2…d6',
      story: 'Black develops the knight to c6, and d5 kicks it at once: it is the 2…Nc6 …d6 line.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'Nc6',
          why: 'Black develops the knight to c6.',
        },
        'd5',
      ],
      plan: 'This is 2…Nc6 3.d4 cxd4 4.cxd4 d6 5.d5: the knight has to move. After …Ne5, f4 kicks it again.',
    },
    {
      id: 'ws-d6-a6',
      name: '4…a6 5.Nc3',
      group: '2…d6',
      story: 'Black plays a waiting move. Develop with Nc3 and Nf3.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'a6',
          why: 'Black plays a waiting move.',
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4 and d5.',
          arrows: ['c3e4', 'c3d5'],
        },
      ],
      plan: 'Nf3, Bd3 or Be2, and castle. You have the centre, and …a6 has not helped Black develop. Stockfish about +0.9.',
    },
    {
      id: 'ws-d6-3nf6',
      name: '3…Nf6 4.Bd3',
      group: '2…d6',
      story: 'Black hits e4 before swapping on d4. Guard it with Bd3.',
      moves: [
        'e4', 'c5', 'c3', 'd6', 'd4',
        {
          san: 'Nf6',
          why: 'Black attacks e4 with the knight first.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Bd3',
          why: 'Guard e4 with the bishop.',
          arrows: ['d3e4'],
          avoid: [
            {
              san: 'e5',
              why: '4.e5? dxe5 5.dxe5 Qxd1+ 6.Kxd1 Ng4 and the e5 pawn falls (Stockfish about −1.0).',
            },
          ],
        },
      ],
      plan:
        'If …cxd4, take back with the c-pawn, then Nc3 or Ne2 and castle. If …Nc6 or …g6, Ne2 and castling keep d4 solid. Stockfish about +0.6.',
    },

    // ─────────────────────────────── 2...e6
    {
      id: 'ws-e6-cxd4',
      name: '2…e6 3.d4 cxd4 4.cxd4 d5 5.e5 Nc6 6.Nf3 Nge7 7.Nc3',
      group: '2…e6',
      story: 'Black swaps on d4 and plays …d5. Push e5: it is a French Advance with the c-pawns gone, and c3 is free for your knight.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'e6',
          why: 'Black prepares …d5.',
        },
        {
          san: 'd4',
          why: 'Take the centre: the c3 pawn supports it.',
          arrows: ['c3d4'],
        },
        {
          san: 'cxd4',
          why: 'Black swaps pawns before playing …d5.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn.',
        },
        {
          san: 'd5',
          why: 'Black hits e4.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push: a French Advance with the c-pawns gone.',
          arrows: ['e5f6', 'e5d6'],
        },
        {
          san: 'Nc6',
          why: 'Black develops and puts pressure on d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 with the knight.',
          arrows: ['f3d4'],
        },
        {
          san: 'Nge7',
          why: 'Black heads for f5 to hit d4 again.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop: with the c-pawns gone, c3 is free for the knight.',
          arrows: ['c3d5'],
        },
      ],
      plan:
        'Black\'s knight goes to f5 and the queen to b6, all aimed at d4. Keep it guarded: Bb5 pins the c6 knight, and Be3 or Ne2 adds a guard. Castle, and your space on the kingside is the long-term trump.',
    },
    {
      id: 'ws-e6-cxd4-bb4',
      name: '6…Bb4+ 7.Nc3',
      group: '2…e6',
      story: 'Black checks with the bishop. Block with Nc3, and a3 later asks it to decide.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4', 'cxd4', 'cxd4', 'd5', 'e5', 'Nc6', 'Nf3',
        {
          san: 'Bb4+',
          why: 'Black checks with the bishop before developing the king\'s knight.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'Nc3',
          why: 'Block with the knight: a3 can later ask the bishop to take it or retreat.',
          avoid: [
            {
              san: 'Bd2',
              why: '7.Bd2?! Bxd2+ 8.Qxd2 swaps off the dark-squared bishops and leaves Black comfortable (Stockfish about +0.3 against +1.1 for Nc3).',
            },
          ],
        },
      ],
      plan:
        'Bd3 and castle; a3 then asks the bishop to take on c3 or retreat. Black\'s …Nge7–f5 aims at d4, so keep it guarded. Stockfish about +1.0.',
    },
    {
      id: 'ws-e6-nf6',
      name: '4…Nf6 5.Nc3',
      group: '2…e6',
      story: 'Black develops the knight and hits e4. Guard it with Nc3.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'Nf6',
          why: 'Black develops and attacks the e4 pawn.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 with the knight.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Black often pins with …Bb4: answer with Bd3 and Ne2, so the c3 knight stays guarded, then castle. You have more space. Stockfish about +1.0.',
    },
    {
      id: 'ws-e6-a6',
      name: '4…a6 5.Nc3',
      group: '2…e6',
      story: 'Black prepares …b5. Develop with Nc3: you have the centre.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'a6',
          why: 'Black prepares …b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nc3',
          why: 'Develop: the knight guards e4 and eyes d5.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Bd3 and Nge2 or Nf3, then castle. If …b5, Bd3 and a later a4 or e5 keep Black busy. Stockfish about +1.0.',
    },
    {
      id: 'ws-e6-d6',
      name: '4…d6 5.Nc3',
      group: '2…e6',
      story: 'Black plays …e6 and …d6. Nc3: it is the 2…d6 …e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'd6',
          why: 'Black sets up a small centre with pawns on d6 and e6.',
        },
        'Nc3',
      ],
      plan:
        'Black\'s pawns on d6 and e6 are solid but passive. Nf3, Bd3 and castle; your pawns on d4 and e4 give you more space, and d5 or e5 can come later. This is 2…d6 3.d4 cxd4 4.cxd4 e6 5.Nc3: see those lines.',
    },
    {
      id: 'ws-e6-nc6',
      name: '4…Nc6 5.d5',
      group: '2…e6',
      story: 'Black develops the knight to c6, and d5 kicks it: it is the 2…Nc6 …e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'Nc6',
          why: 'Black develops the knight against d4.',
          arrows: ['c6d4:r'],
        },
        'd5',
      ],
      plan: 'This is 2…Nc6 3.d4 cxd4 4.cxd4 e6 5.d5: the knight is hit.',
    },
    {
      id: 'ws-e6-adv',
      name: '3…d5 4.e5 Nc6 5.Nf3 Qb6 6.a3',
      group: '2…e6',
      story: 'Black plays …d5 at once. Push e5: it is the French Advance. Against …Qb6, a3 prepares b4.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4',
        {
          san: 'd5',
          why: 'Black strikes at e4 straight away.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push: the French Advance, with your c3 pawn already in place.',
          arrows: ['e5f6', 'e5d6'],
        },
        {
          san: 'Nc6',
          why: 'Black adds pressure on d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4.',
          arrows: ['f3d4'],
        },
        {
          san: 'Qb6',
          why: 'Black hits b2 and lines up behind the c5 pawn against d4.',
          arrows: ['b6b2:r'],
        },
        {
          san: 'a3',
          why: 'Prepare b4, which gains space and makes Black decide about c5.',
          arrows: ['b2b4:b'],
        },
      ],
      plan:
        'b4 gains space if Black allows it, and Bb2 is ready to guard d4 once the c-pawns have been swapped. If Black swaps on d4, take back with the pawn and bring the knight to c3 and a4 to hit the queen. If Black closes with …c4, the queenside is locked and you play on the kingside. Black\'s plans are …Nh6–f5 against d4 and …f6 against e5.',
    },
    {
      id: 'ws-e6-adv-bd7',
      name: '3…d5 4.e5 Nc6 5.Nf3 Bd7 6.Be2',
      group: '2…e6',
      story: 'Black develops the light-squared bishop modestly. Be2 and castle.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4', 'd5', 'e5', 'Nc6', 'Nf3',
        {
          san: 'Bd7',
          why: 'Black develops the bishop, ready for …Qb6 or …Rc8.',
        },
        {
          san: 'Be2',
          why: 'Develop the king\'s bishop so you can castle.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'Castle, then Na3–c2 adds a guard to d4. Black\'s …Nge7–f5 and …Qb6 aim at d4; …f6 later hits e5. Keep d4 solid, and the kingside space is yours.',
    },
    {
      id: 'ws-e6-adv-qb6',
      name: '3…d5 4.e5 Qb6 5.Nf3',
      group: '2…e6',
      story: 'Black puts the queen on b6 before developing the knight. Guard d4 with Nf3.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4', 'd5', 'e5',
        {
          san: 'Qb6',
          why: 'Black puts the queen on b6 before developing the knight.',
          arrows: ['b6b2:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4.',
          arrows: ['f3d4'],
        },
      ],
      plan: '…Nc6 brings you back to the 5…Qb6 line, where a3 comes next. Otherwise Be2 or Bd3 and castle.',
    },
    {
      id: 'ws-e6-3a6',
      name: '3…a6 4.Nf3',
      group: '2…e6',
      story: 'Black plays a waiting move. Develop with Nf3.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4',
        {
          san: 'a6',
          why: 'Black waits with …a6.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight, which guards d4.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'If …cxd4, take back with the pawn and play Nc3 and Bd3. If …d5, push e5 for a French Advance. Stockfish about +0.4.',
    },
    {
      id: 'ws-e6-3nf6',
      name: '3…Nf6 4.e5 Nd5 5.Nf3',
      group: '2…e6',
      story: 'Black hits e4 with the knight. Push e5 and develop with Nf3: it is the 2…Nf6 4…e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4',
        {
          san: 'Nf6',
          why: 'Black hits e4 with the knight.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'e5',
          why: 'Push e5: the f6 knight is hit.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nd5',
          why: 'The knight goes to d5.',
        },
        'Nf3',
      ],
      plan: 'This is 2…Nf6 3.e5 Nd5 4.d4 e6 5.Nf3: after …cxd4 cxd4, Bc4 and castle.',
    },
    {
      id: 'ws-e6-3nc6',
      name: '3…Nc6 4.d5',
      group: '2…e6',
      story: 'Black develops the knight to c6 before swapping. d5 kicks it: it is the 2…Nc6 3…e6 line.',
      moves: [
        'e4', 'c5', 'c3', 'e6', 'd4',
        {
          san: 'Nc6',
          why: 'Black develops the knight before deciding about c5.',
        },
        'd5',
      ],
      plan: 'This is 2…Nc6 3.d4 e6 4.d5: after …exd5 exd5 the knight is hit again.',
    },

    // ─────────────────────────────── Other 2nd moves
    {
      id: 'ws-e5',
      name: '2…e5 3.Nf3 Nc6 4.Bb5 d6 5.O-O',
      group: 'Other 2nd moves',
      story: 'Black takes the dark squares in the centre. Develop with Nf3 and Bb5 and castle; d4 comes when your king is safe.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'e5',
          why: 'Black takes the dark squares, so d4 is harder to play.',
          arrows: ['e5d4', 'c5d4'],
        },
        {
          san: 'Nf3',
          why: 'Develop and hit e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Black guards e5.',
          arrows: ['c6e5'],
        },
        {
          san: 'Bb5',
          why: 'Hit the knight that guards e5.',
          arrows: ['b5c6:r'],
        },
        {
          san: 'd6',
          why: 'Black adds a pawn guard to e5.',
          arrows: ['d6e5'],
        },
        {
          san: 'O-O',
          why: 'Castle: d4 comes next.',
          arrows: ['d2d4:b'],
        },
      ],
      plan:
        'd4 opens the centre while Black\'s king is still on e8. If Black swaps twice on d4, Nxd4 gives you an open game with more active pieces; Bxc6 can also leave Black with doubled c-pawns. Stockfish about +0.6.',
    },
    {
      id: 'ws-e5-d6',
      name: '2…e5 3.Nf3 d6 4.d4 cxd4 5.cxd4',
      group: 'Other 2nd moves',
      story: 'Black guards e5 with a pawn. Strike with d4 at once and take back with the c-pawn.',
      moves: [
        'e4', 'c5', 'c3', 'e5', 'Nf3',
        {
          san: 'd6',
          why: 'Black guards e5 with a pawn.',
          arrows: ['d6e5'],
        },
        {
          san: 'd4',
          why: 'Strike at once: …d6 has shut in the f8 bishop.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'cxd4',
          why: 'Black takes on d4 and keeps e5 guarded by the d6 pawn.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn, hitting e5 again.',
          arrows: ['d4e5:r'],
        },
      ],
      plan:
        'If …exd4, Nxd4 gives you a Philidor-like position with more space and Nc3, Bc4 and castling to come. If Black holds e5 with …Nc6, d5 kicks the knight and gains space. Stockfish about +1.0.',
    },
    {
      id: 'ws-g6-d5-bg7',
      name: '2…g6 3.d4 cxd4 4.cxd4 d5 5.e5 Bg7 6.Nc3',
      group: 'Other 2nd moves',
      story: 'Black fianchettoes and hits e4 with …d5. Push e5: the g7 bishop runs into your pawn chain.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'g6',
          why: 'Black prepares …Bg7 to aim at d4.',
        },
        {
          san: 'd4',
          why: 'Take the centre before the bishop comes to g7.',
          arrows: ['c3d4'],
        },
        {
          san: 'cxd4',
          why: 'Black takes on d4 at once.',
        },
        {
          san: 'cxd4',
          why: 'Recapture with the c-pawn and keep two centre pawns.',
        },
        {
          san: 'd5',
          why: 'Black challenges e4 with the d-pawn.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push: the g7 bishop will run into the e5 pawn.',
          arrows: ['e5f6', 'e5d6'],
          avoid: [
            {
              san: 'exd5',
              why: '5.exd5?! Nf6 wins the pawn back with easy development (Stockfish about +0.2 against +0.5 for e5).',
            },
          ],
        },
        {
          san: 'Bg7',
          why: 'Black develops the bishop anyway.',
        },
        {
          san: 'Nc3',
          why: 'Develop and add pressure on d5.',
          arrows: ['c3d5'],
        },
      ],
      plan:
        'Nf3, Be2 or Bb5+, and castle; f4 can add a guard to e5. Black will play …Nc6, …Bg4 and maybe …f6 against your centre. Stockfish about +0.6.',
    },
    {
      id: 'ws-g6-d5-nc6',
      name: '2…g6 3.d4 cxd4 4.cxd4 d5 5.e5 Nc6 6.Bb5',
      group: 'Other 2nd moves',
      story: 'Black develops the knight against d4. Bb5 pins it to the king.',
      moves: [
        'e4', 'c5', 'c3', 'g6', 'd4', 'cxd4', 'cxd4', 'd5', 'e5',
        {
          san: 'Nc6',
          why: 'Black brings the knight out against d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the knight to Black\'s king.',
          arrows: ['b5c6:r', 'c6e8:y'],
        },
      ],
      plan:
        'Nc3 and Nf3, then castle. Bxc6 is useful when it leaves Black with weak light squares. Black has no …e6 yet, so …Bg4 and …f6 are Black\'s ideas. Stockfish about +0.9.',
    },
    {
      id: 'ws-g6-bg7-d6',
      name: '2…g6 3.d4 cxd4 4.cxd4 Bg7 5.Nc3 d6 6.Nf3',
      group: 'Other 2nd moves',
      story: 'Black puts the bishop on g7 and plays …d6. Nc3 and Nf3: it is a Pirc-like position where you have the full centre.',
      moves: [
        'e4', 'c5', 'c3', 'g6', 'd4', 'cxd4', 'cxd4',
        {
          san: 'Bg7',
          why: 'Black aims the bishop at d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop and cover e4 before …Nf6 can hit it.',
          arrows: ['c3e4'],
        },
        {
          san: 'd6',
          why: 'Black prepares …Nf6 or …Nc6.',
        },
        'Nf3',
      ],
      plan:
        'Be2 or h3 and Bd3, then castle; Be3 and Qd2 later. Keep d4 guarded against the g7 bishop. Stockfish about +0.8.',
    },
    {
      id: 'ws-g6-bg7-nc6',
      name: '2…g6 3.d4 cxd4 4.cxd4 Bg7 5.Nc3 Nc6 6.d5',
      group: 'Other 2nd moves',
      story: 'Black puts a second piece on d4. d5 kicks the knight away.',
      moves: [
        'e4', 'c5', 'c3', 'g6', 'd4', 'cxd4', 'cxd4', 'Bg7', 'Nc3',
        {
          san: 'Nc6',
          why: 'Black adds a second attacker on d4.',
          arrows: ['c6d4:r', 'g7d4:r'],
        },
        {
          san: 'd5',
          why: 'Push: the knight is hit, and d4 is no longer a target.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'The knight goes to b8 or e5. Against …Nb8, d6 or Nf3 and Bb5+. Against …Ne5, f4 traps the knight, and it is lost for a pawn: …Nc6 dxc6, or fxe5 and …Bxe5. Stockfish about +2.',
    },
    {
      id: 'ws-g6-3bg7',
      name: '2…g6 3.d4 Bg7 4.Nf3',
      group: 'Other 2nd moves',
      story: 'Black puts the bishop on g7 before swapping. Guard d4 with Nf3.',
      moves: [
        'e4', 'c5', 'c3', 'g6', 'd4',
        {
          san: 'Bg7',
          why: 'Black puts the bishop on the long diagonal before taking.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and defend d4 against the bishop.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'If …cxd4, take back with the pawn; …d5 is then met by e5, as in the 3…cxd4 lines. Stockfish about +0.6.',
    },
    {
      id: 'ws-a6',
      name: '2…a6 3.d4 cxd4 4.cxd4 d5 5.e5',
      group: 'Other 2nd moves',
      story: 'Black plays …a6, then swaps on d4 and hits e4. Push e5: the c8 bishop is free, but …a6 has done little.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'a6',
          why: 'Black prepares …b5, but it does nothing for the centre.',
        },
        {
          san: 'd4',
          why: 'Take the centre: …a6 has done nothing to stop it.',
          arrows: ['c3d4'],
        },
        {
          san: 'cxd4',
          why: 'Black takes on d4.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the c-pawn.',
        },
        {
          san: 'd5',
          why: 'Black strikes at e4.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push: the e5 pawn takes f6 from Black\'s knight and gains space.',
          arrows: ['e5f6', 'e5d6'],
        },
      ],
      plan:
        'Nc3 and Bd3, then Nf3 or Nge2 and castle. Black\'s c8 bishop comes out to f5 or g4 before …e6; if it goes to f5, Bd3 offers a swap.',
    },
    {
      id: 'ws-b6',
      name: '2…b6 3.d4 Bb7 4.Bd3',
      group: 'Other 2nd moves',
      story: 'Black prepares …Bb7 against e4. Take the centre with d4 and guard e4 with Bd3.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'b6',
          why: 'Black prepares …Bb7, aiming at e4.',
        },
        {
          san: 'd4',
          why: 'Take the centre with the d-pawn.',
          arrows: ['c3d4'],
        },
        {
          san: 'Bb7',
          why: 'Black aims the bishop at e4.',
          arrows: ['b7e4:r'],
        },
        {
          san: 'Bd3',
          why: 'Defend e4 with the bishop.',
          arrows: ['d3e4'],
        },
      ],
      plan:
        'Nf3 or Ne2 and castle. If …cxd4, take back with the pawn and play Nc3. Black\'s bishop on b7 bites on e4, so keep it guarded. Stockfish about +0.6.',
    },
    {
      id: 'ws-qa5',
      name: '2…Qa5 3.Nf3',
      group: 'Other 2nd moves',
      story: 'Black brings the queen out early. Develop with Nf3: d4 can wait until your king is safe.',
      moves: [
        'e4', 'c5', 'c3',
        {
          san: 'Qa5',
          why: 'Black brings the queen out, so that after d4 and …cxd4 your c3 pawn is pinned.',
          arrows: ['a5c3:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop: d4 can wait until your king is safe.',
        },
      ],
      plan:
        'Be2 and castle, then d4. The queen on a5 is a target: b4 or Na3–c4 can gain time on it. Stockfish about +0.5.',
    },
  ],
};
