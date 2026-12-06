import type { Repertoire } from './types';
import { whiteScandinavianMeta } from './white-scandinavian.meta';

export const whiteScandinavianRepertoire: Repertoire = {
  ...whiteScandinavianMeta,
  intro:
    'Against 1…d5 you take the pawn with 2.exd5. If the queen takes back, 3.Nc3 hits it at once, and every queen move after that costs Black time. Build with d4 and Nf3, put the f1 bishop on c4 (d3 or e2 when it suits better), and against a queen on a5 play Bd2, so that a knight jump from c3 uncovers an attack on it. ' +
    'Against …Bg4, ask the bishop with h3; if it drops back to h5, g4 chases it again. Against …Bf5, remember that b7 has lost its guard. ' +
    'If Black takes back with the knight (2…Nf6 3.d4 Nxd5), develop with Nf3 and castle, and use c4 to kick the knight when it gains something. The rarer second moves (2…c6, 2…e6) offer a pawn: take it and develop.',
  principles: [
    {
      title: 'Develop with gain of time',
      body: 'After 2…Qxd5 the black queen stands in the centre, and 3.Nc3 makes it move again. Keep doing it: Nb5 or Bf4 against a queen on d6, Nf3 against one on e5, Nc4 against one on a5. Every tempo you gain is another piece in play while Black is still moving the queen.',
    },
    {
      title: 'Against a queen on a5: Bd2, then a knight jump',
      body: 'After d4 the queen on a5 pins your c3 knight to the king. Bd2 ends the pin, and from then on any knight move from c3 uncovers an attack by the bishop on the queen. Nd5 is the classic: …cxd5?? loses the queen to Bxa5. When the queen runs short of squares, b4 can threaten to trap it.',
    },
    {
      title: 'Against …Bg4: h3, then g4',
      body: 'The pin on your f3 knight is Black\'s best idea. Ask the bishop at once with h3. If it takes on f3, take back with the queen: you have the bishop pair, and the queen may hit b7. If it drops back to h5, g4 drives it to g6, and Ne5 or h4–h5 hunts it there.',
    },
    {
      title: 'Against …Bf5: watch b7',
      body: 'When the c8 bishop leaves early, b7 loses its guard. Qf3 can hit b7 and the f5 bishop at once, a bishop on g2 can aim at b7, and Bd3 offers to swap off Black\'s best minor piece. Ne5 and g4 chase a bishop that stays on f5.',
    },
    {
      title: 'Against 2…Nf6 3.d4 Nxd5: Nf3 first, c4 later',
      body: 'Don\'t rush c4. Develop with Nf3, Be2 and O-O, and play c4 when it kicks the knight with gain: after …Bg4 and h3, after …Nc6, or after …g6. If a black knight on c6 has no pawn on d5 behind it, d5 kicks it again.',
    },
    {
      title: 'Keep the pawns you are given',
      body: 'After 2…c6 3.dxc6 and 2…e6 3.dxe6, and in the Portuguese after …c6, you are a pawn up. Black gets quick development for it. Don\'t chase more: develop, castle, and the extra pawn tells later.',
    },
  ],
  lines: [
    // ─────────────────────────────── 2...Qxd5 3.Nc3 Qa5: the main line
    {
      id: 'wsc-main',
      name: '2…Qxd5 3.Nc3 Qa5 4.d4 Nf6 5.Nf3 c6 6.Bc4 Bf5 7.Bd2 e6 8.Nd5: the main line',
      group: '3…Qa5 — main line',
      story:
        'Take on d5, and hit the queen with Nc3. Build with d4, Nf3 and Bc4, then Bd2 unpins the knight: Nd5 uncovers an attack on the queen, and …cxd5?? loses it to Bxa5.',
      moves: [
        ...whiteScandinavianMeta.trunk,
        {
          san: 'exd5',
          why: 'Take the pawn: Black has to spend a move winning it back.',
          detail:
            '2.e5 lets Black develop the c8 bishop outside the pawns with an easy game, and 2.Nc3 lets Black choose the structure. Taking is simplest. Black takes back with the queen or the f6 knight, and both give you something to hit.',
        },
        {
          san: 'Qxd5',
          why: 'Black wins the pawn back at once, but the queen comes out early.',
        },
        {
          san: 'Nc3',
          why: 'Develop with a threat: the knight hits the queen, which has to move again.',
          arrows: ['c3d5:r'],
          detail:
            'This is the point of 2.exd5. The queen has no stable square in the centre: a5, d8 and d6 are the main retreats, checks on e5 or e6 only invite more attacks, and each queen move costs Black time while you develop. 3.Nc3 is also Stockfish\'s choice (about +0.6).',
        },
        {
          san: 'Qa5',
          why: 'The main line: the queen steps to a5, out of the knight\'s reach.',
          arrows: ['a5c3:r'],
          detail:
            'From a5 the queen pins your c3 knight once d4 is played, since the d2 square will be empty. It also watches e5 and the a5–e1 diagonal.',
        },
        {
          san: 'd4',
          why: 'Take the centre and open the way for the c1 bishop.',
          arrows: ['d4e5', 'c1d2:b'],
          detail:
            'After d4 the queen pins the c3 knight to your king, so it can\'t jump yet. Bd2 ends the pin later, and then any knight move uncovers an attack on the queen.',
        },
        {
          san: 'Nf6',
          why: 'Black brings the king\'s knight out, guarding d5 and e4.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight; it guards d4 and eyes e5.',
          arrows: ['f3d4', 'f3e5'],
        },
        {
          san: 'c6',
          why: 'Black gives the queen a way back to c7 and takes b5 and d5 from your knight.',
          arrows: ['a5c7', 'c6d5', 'c6b5'],
        },
        {
          san: 'Bc4',
          why: 'Put the bishop on its best square, aimed at f7.',
          arrows: ['c4f7:r'],
          detail:
            'Bc4 also supports a knight jump to d5 later. Against a queen on a5 the next step is Bd2: the pin on the c3 knight goes, and every knight move then hits the queen.',
        },
        {
          san: 'Bf5',
          why: 'Black develops the light-squared bishop before shutting it in with …e6.',
          arrows: ['f5c2'],
        },
        {
          san: 'Bd2',
          why: 'Unpin the knight: from now on, any knight move from c3 hits the queen.',
          arrows: ['c3d5:b', 'a5:r'],
          detail:
            '7.Ne5 is the sharp alternative, chasing the f5 bishop with g4. Bd2 is simpler and just as good: it ends the pin and sets up Nd5 or Nb5 with a hit on the queen.',
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and adds a guard to the f5 bishop.',
          arrows: ['e6f5'],
        },
        {
          san: 'Nd5',
          why: 'Jump to d5: the d2 bishop now hits the queen, and …cxd5 loses it.',
          arrows: ['d2a5:r', 'd5f6:r'],
          detail:
            'If 8…cxd5??, 9.Bxa5 wins the queen. The queen has to move, and it has no good square but d8: on b6 the knight takes it, on b5 the bishop does, and on c7 the knight forks king and rook with Nxc7+. Then Nxf6+ swaps off a defender of the black king.',
        },
        {
          san: 'Qd8',
          why: 'The queen goes home; d8 is its only good retreat.',
        },
        {
          san: 'Nxf6+',
          why: 'Take on f6 with check: Black must break up the kingside or bring the queen forward.',
          arrows: ['f6e8:r'],
        },
        {
          san: 'Qxf6',
          why: 'Black takes back with the queen and keeps the pawns whole.',
        },
        {
          san: 'Qe2',
          why: 'Develop the queen onto the e-file and get ready to castle long.',
          arrows: ['e2e6:r', 'e1c1:b'],
          detail:
            'Qe2 lines up against e6 while the black king is still on e8, and clears the way for O-O-O. 10.O-O looks safer but gives Black time to free the game with …Nd7 and …Bg4 (Stockfish about +0.2 against +0.7).',
        },
      ],
      plan:
        'Castle long, then look for d5 or Ne5 to open lines while the black king is still in the centre. Black usually plays …Nd7 and …Be7 or …Bd6 and castles; if …Bg4 pins your knight, d5 strikes in the centre at once. Your bishop on c4 and extra space give you the better game: Stockfish about +0.6.',
    },
    {
      id: 'wsc-main-gxf6',
      name: 'Main line: 9…gxf6 10.O-O',
      group: '3…Qa5 — main line',
      story: 'Black takes on f6 with the pawn to keep the queen at home. The black pawns are broken: castle, put a rook on e1, and open the centre with c4 or d5.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'c6', 'Bc4', 'Bf5', 'Bd2', 'e6', 'Nd5', 'Qd8', 'Nxf6+',
        {
          san: 'gxf6',
          why: 'Black takes back with the g-pawn, keeping the queen home but splitting the kingside pawns.',
        },
        {
          san: 'O-O',
          why: 'Castle, and bring a rook to e1 next.',
          arrows: ['f1e1:b'],
          detail:
            'Black\'s kingside pawns are split. The king can still castle short, but f6 and h7 stay weak, and Re1, Bf1 and c4 or d5 open the centre against it.',
        },
      ],
      plan:
        'Re1, Bf1 and c4. Black wants …Nd7, …Bg6 and …Be7, and usually castles short anyway; the f6 and h7 pawns stay weak, and d5 can open the centre. Stockfish about +0.9.',
    },
    {
      id: 'wsc-main-qc7',
      name: 'Main line: 7…Qc7 8.Ne5',
      group: '3…Qa5 — main line',
      story: 'Black moves the queen to c7 before you can jump with a knight. Put a knight on e5 instead: it hits f7, and g4 chases the f5 bishop.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'c6', 'Bc4', 'Bf5', 'Bd2',
        {
          san: 'Qc7',
          why: 'Black takes the queen off the a5–d2 diagonal before a knight jump can hit it.',
        },
        {
          san: 'Ne5',
          why: 'Centralise the knight: with the bishop on c4 it threatens Nxf7.',
          arrows: ['e5f7:r', 'c4f7:r'],
          detail:
            'f7 is hit twice and guarded only by the king, which can\'t take back on f7 while your bishop covers it. Black\'s best is to block with …e6, and then g4 drives the f5 bishop away.',
        },
      ],
      plan:
        'After …e6, g4 hits the bishop. Against …Bg6, play Qe2 and O-O-O, with f4 or h4 to come; …Be4 can be swapped off with Nxe4. Stockfish about +0.7.',
    },
    {
      id: 'wsc-main-e6',
      name: 'Main line: 6…e6 7.O-O',
      group: '3…Qa5 — main line',
      story: 'Black plays …e6 before developing the c8 bishop, which is now shut in. Castle, then Re1 and a knight on e5.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'c6', 'Bc4',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop, but locks in the c8 bishop behind the e6 pawn.',
        },
        {
          san: 'O-O',
          why: 'Castle: the c8 bishop is shut in, so there is no hurry for Bd2.',
          arrows: ['f1e1:b'],
        },
      ],
      plan:
        'Re1, then Bg5 or Bd2, Bd3 and a knight on e5. Black is solid but passive: the c8 bishop has no good square until …b6 or …Nbd7 and …e5. Stockfish about +1.1.',
    },
    {
      id: 'wsc-main-bg4',
      name: 'Main line: 6…Bg4 7.h3 Bh5 8.g4 Bg6 9.Bd2',
      group: '3…Qa5 — main line',
      story: 'Black pins the knight. Ask with h3, chase with g4, then Bd2: h4–h5 is coming against the g6 bishop.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'c6', 'Bc4',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight to your queen.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once: swap on f3, or drop back and be chased.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bh5',
          why: 'Black keeps the pin from further back.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'g4',
          why: 'Chase the bishop again: it has to leave the pin.',
          arrows: ['g4h5:r'],
        },
        {
          san: 'Bg6',
          why: 'The bishop drops back to g6, where it eyes c2.',
          arrows: ['g6c2'],
        },
        {
          san: 'Bd2',
          why: 'Unpin the c3 knight first; h4 and h5 can then go after the g6 bishop.',
          arrows: ['h3h4:b', 'g6:r'],
          avoid: [
            {
              san: 'Ne5',
              why: '9.Ne5?! Nbd7 10.Nxg6 hxg6 swaps off the knight that guards d4, and …Qb6 then hits d4 and b2. Stockfish rates it more than a pawn worse than Bd2 (about +0.3 against +1.5).',
            },
          ],
        },
      ],
      plan:
        'h4 next, threatening h5 to drive the bishop off g6. The h3 pawn no longer guards g4, so Black often takes it with …Nxg4: then h5 drives the bishop to f5, and Qe2, Nh4 and O-O-O give you more than enough play for the pawn. Stockfish about +1.5.',
    },
    {
      id: 'wsc-main-bg4-bxf3',
      name: 'Main line: 6…Bg4 7.h3 Bxf3 8.Qxf3',
      group: '3…Qa5 — main line',
      story: 'Black swaps the bishop for your knight. Take back with the queen: the bishop pair is yours.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'c6', 'Bc4', 'Bg4', 'h3',
        {
          san: 'Bxf3',
          why: 'Black gives up the bishop for the knight rather than be chased.',
        },
        {
          san: 'Qxf3',
          why: 'Take back with the queen: you keep your pawns whole and have two bishops.',
          avoid: [
            {
              san: 'gxf3',
              why: '8.gxf3? breaks up your kingside for nothing; Stockfish turns +1.1 into about −0.3.',
            },
          ],
        },
      ],
      plan:
        'Bd2 and O-O-O, or O-O. Black wants …e6, …Nbd7 and …Bd6 or …Be7. Watch …Qb4, which hits b2, c4 and d4: Qd3 guards c4 and d4 while the c1 bishop holds b2 (Bb3 instead gives up d4). Two bishops and a lead in development give you a steady edge: Stockfish about +1.1.',
    },

    // ─────────────────────────────── 3...Qa5: 5...Bg4
    {
      id: 'wsc-bg4-nbd7',
      name: '5…Bg4 6.h3 Bh5 7.g4 Bg6 8.Ne5 Nbd7 9.Nc4 Qa6 10.Bf4 Qe6+ 11.Ne3',
      group: '3…Qa5 — 5…Bg4',
      story: 'Without …c6 the queen has no way back to c7. h3 and g4 chase the bishop, Ne5 and Nc4 chase the queen, and Bf4 hits c7.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the knight before playing …c6.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop now: if it drops back to h5, g4 chases it again.',
          arrows: ['h3g4:r'],
          detail:
            'This is why 5…Bg4 is risky for Black. Without …c6 the queen\'s retreat to c7 is blocked by its own pawn, so after …Bh5 g4 Bg6 Ne5 your knight can hit it again from c4. Stockfish rates h3 far above anything else (about +1.2).',
          avoid: [
            {
              san: 'Bd2',
              why: '6.Bd2 gives Black time for …Qf5 or …e6, and the chance to chase the bishop is gone; Stockfish gives only about +0.5 against +1.2 for h3.',
            },
          ],
        },
        {
          san: 'Bh5',
          why: 'The bishop stays on the h5–d1 diagonal to keep the pin.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'g4',
          why: 'Break the pin by force: g4 chases the bishop off the diagonal.',
          arrows: ['g4h5:r'],
        },
        {
          san: 'Bg6',
          why: 'Black retreats to g6, where the bishop eyes your c2 pawn.',
          arrows: ['g6c2'],
        },
        {
          san: 'Ne5',
          why: 'Centralise the knight: it hits the g6 bishop and can jump to c4 to hit the queen.',
          arrows: ['e5g6:r', 'e5c4:b'],
        },
        {
          san: 'Nbd7',
          why: 'Black develops and challenges the e5 knight.',
          arrows: ['d7e5:r'],
        },
        {
          san: 'Nc4',
          why: 'Step away from the swap with a hit on the queen.',
          arrows: ['c4a5:r'],
          avoid: [
            {
              san: 'Nxg6',
              why: '9.Nxg6?! hxg6 swaps your active knight for the bishop and opens the h-file towards your h3 pawn; Stockfish rates it about a pawn worse than Nc4.',
            },
          ],
        },
        {
          san: 'Qa6',
          why: 'The queen goes to a6, out of the knight\'s reach.',
        },
        {
          san: 'Bf4',
          why: 'Develop with a threat: the bishop hits c7, and nothing guards it.',
          arrows: ['f4c7:r'],
        },
        {
          san: 'Qe6+',
          why: 'Black checks down the e-file to gain a move.',
          arrows: ['e6e1:r'],
        },
        {
          san: 'Ne3',
          why: 'Block with the knight, which is safe on e3 and eyes d5 and f5.',
          arrows: ['e3d5', 'e3f5'],
        },
      ],
      plan:
        'Black\'s queen has been chased round the board while you developed. …Qb6 guards c7 and hits d4; Bg2 and O-O keep everything together, and g5 or h4–h5 can push the black pieces back again. Stockfish about +2.1.',
    },
    {
      id: 'wsc-bg4-e6',
      name: '5…Bg4 6.h3 Bh5 7.g4 Bg6 8.Ne5 e6 9.Nc4 Qa6 10.h4',
      group: '3…Qa5 — 5…Bg4',
      story: 'Black plays …e6 instead of challenging the knight. Nc4 hits the queen, then h4 goes after the g6 bishop.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'Bg4', 'h3', 'Bh5', 'g4', 'Bg6', 'Ne5',
        {
          san: 'e6',
          why: 'Black frees the f8 bishop, which can pin your c3 knight from b4.',
          arrows: ['f8b4'],
        },
        {
          san: 'Nc4',
          why: 'Hit the queen again: with the c7 pawn in the way, it has no easy square.',
          arrows: ['c4a5:r'],
        },
        {
          san: 'Qa6',
          why: 'The queen steps to a6 and eyes your c4 knight.',
          arrows: ['a6c4:r'],
        },
        {
          san: 'h4',
          why: 'Push the h-pawn: h5 next drives the bishop off g6.',
          arrows: ['h4h5:b', 'g6:r'],
          detail:
            'After h5 the bishop can\'t stay on g6, and h7 is filled by Black\'s own pawn, so it has to go to e4, where it hits your h1 rook. Rh3 then keeps the rook safe and guards the c3 knight along the third rank.',
        },
      ],
      plan:
        'h5 next. Black usually pins the c3 knight with …Bb4 and puts the bishop on e4; Rh3 and Bd2 meet both. Black\'s queen on a6 is out of play, and you have more space. Stockfish about +1.8.',
    },
    {
      id: 'wsc-bg4-c6',
      name: '5…Bg4 6.h3 Bh5 7.g4 Bg6 8.Ne5 c6 9.h4',
      group: '3…Qa5 — 5…Bg4',
      story: 'Black plays …c6 to give the queen c7, so Nc4 would just send it there. Go after the bishop with h4 instead.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'Bg4', 'h3', 'Bh5', 'g4', 'Bg6', 'Ne5',
        {
          san: 'c6',
          why: 'Black makes room for the queen on c7.',
          arrows: ['a5c7'],
        },
        {
          san: 'h4',
          why: 'Go after the bishop: h5 next leaves it short of squares.',
          arrows: ['h4h5:b', 'g6:r'],
          avoid: [
            {
              san: 'Nc4',
              why: '9.Nc4?! Qc7 and the queen is safe again. Stockfish rates it more than a pawn worse than h4.',
            },
          ],
        },
      ],
      plan:
        'h5 is the threat. Black\'s usual try is …Be4, hitting your h1 rook: Rh3 keeps it and guards the knight on c3, and the bishop is still short of squares. Black is badly tied up: Stockfish about +3.1.',
    },
    {
      id: 'wsc-bg4-bxf3',
      name: '5…Bg4 6.h3 Bxf3 7.Qxf3',
      group: '3…Qa5 — 5…Bg4',
      story: 'Black swaps on f3 at once. Take back with the queen: it hits b7, and the bishop pair is yours.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'Bg4', 'h3',
        {
          san: 'Bxf3',
          why: 'Black swaps the bishop for your knight before it can be chased.',
        },
        {
          san: 'Qxf3',
          why: 'Take back with the queen, which now hits b7 down the long diagonal.',
          arrows: ['f3b7:r'],
        },
      ],
      plan:
        'Black has to guard b7, usually with …c6. Then Bd2 and O-O-O. Your two bishops and lead in development give a lasting edge: Stockfish about +1.4.',
    },
    {
      id: 'wsc-bg4-qh5',
      name: '5…Bg4 6.h3 Qh5? 7.hxg4: the queen trap',
      group: '3…Qa5 — 5…Bg4',
      story: 'Black guards the bishop with the queen. Take it: if the queen grabs your h1 rook, it can\'t get out of the corner.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'Bg4', 'h3',
        {
          san: 'Qh5',
          why: 'Black guards the bishop with the queen, missing that the h-file opens.',
        },
        {
          san: 'hxg4',
          why: 'Take the bishop: the queen is hit, and …Qxh1 walks into a trap.',
          arrows: ['g4h5:r', 'h5h1:y'],
          detail:
            'After 7…Qxh1 the queen has no way out: h2 and h4 are covered by your f3 knight, h3 by the g2 pawn, h5 by the g4 pawn, h6 by the c1 bishop and g1 by the knight again. Ne2 and Ng3 then hit it, and Black has to give it up.',
        },
        {
          san: 'Qxh1',
          why: 'Black grabs the rook, but the queen is stuck in the corner.',
        },
        {
          san: 'Ne2',
          why: 'Bring the knight to g3, where it hits the trapped queen.',
          arrows: ['e2g3:b', 'h1:r'],
        },
        {
          san: 'Nxg4',
          why: 'Black grabs a pawn, and the knight eyes f2 and h2.',
          arrows: ['g4f2:r'],
        },
        {
          san: 'Ng3',
          why: 'Hit the queen: it has no square, so Black has to give it up.',
          arrows: ['g3h1:r'],
        },
      ],
      plan:
        'After …Qxf1+ Kxf1 you have a queen against a rook and a pawn: a winning material edge. Bring your pieces out with Qf3 and Bf4, keep the king safe, and swap pieces when you can. Stockfish about +7.8.',
    },

    // ─────────────────────────────── 3...Qa5: other 4th and 5th moves
    {
      id: 'wsc-bf5',
      name: '5…Bf5 6.Bd2 c6 7.Bc4: back to the main line',
      group: '3…Qa5 — other moves',
      story: 'Black develops the bishop before …c6. Bd2 unpins, and after …c6 Bc4 brings you to the main line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3',
        {
          san: 'Bf5',
          why: 'Black brings the bishop out at once and keeps …c6 for later.',
          arrows: ['f5c2'],
        },
        {
          san: 'Bd2',
          why: 'Take the pin off the knight; Nb5 or Nd5 can now hit the queen.',
          arrows: ['c3b5:b', 'c3d5:b'],
        },
        {
          san: 'c6',
          why: 'Black covers b5 and d5 and makes room for the queen on c7.',
          arrows: ['c6b5', 'c6d5'],
        },
        {
          san: 'Bc4',
          why: 'Develop the bishop: this is the main-line position after 7.Bd2.',
          arrows: ['c4f7'],
        },
      ],
      plan:
        'The same position as 5…c6 6.Bc4 Bf5 7.Bd2. Against …e6, jump with Nd5; against …Qc7, put the knight on e5.',
    },
    {
      id: 'wsc-nc6',
      name: '5…Nc6 6.Bd2 Bg4 7.d5 Nxd5 8.Nb5',
      group: '3…Qa5 — other moves',
      story: 'Black develops the queen\'s knight. Bd2 unpins, d5 kicks the knight, and after …Nxd5 Nb5 hits the queen and c7.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3',
        {
          san: 'Nc6',
          why: 'Black develops the queen\'s knight and presses on d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Bd2',
          why: 'Unpin the c3 knight: a jump to b5 would now hit the queen and c7.',
          arrows: ['c3b5:b', 'c7:r'],
        },
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight, which guards d4.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight is hit and has to move.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Nxd5',
          why: 'Black takes the pawn with the knight.',
        },
        {
          san: 'Nb5',
          why: 'Jump to b5: the d2 bishop hits the queen, and the knight threatens Nxc7+.',
          arrows: ['d2a5:r', 'b5c7:r'],
          avoid: [
            {
              san: 'Nxd5',
              why: '8.Nxd5? Qxd5 takes the knight back, and Black is a pawn up.',
            },
          ],
        },
      ],
      plan:
        'Black has to save the queen: …Bxf3 and …Qb6, which also guards c7, is the best try. Then c4 kicks the d5 knight, and Black can\'t hold everything together. Stockfish about +2.8.',
    },
    {
      id: 'wsc-c6-nf6',
      name: '4…c6 5.Bc4 Nf6 6.Nf3: back to the main line',
      group: '3…Qa5 — other moves',
      story: 'Black plays …c6 before …Nf6. Bc4 and Nf3 bring you back to the main line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4',
        {
          san: 'c6',
          why: 'Black makes room for the queen on c7 before developing.',
          arrows: ['a5c7'],
        },
        {
          san: 'Bc4',
          why: 'Develop the bishop to c4 at once, as in the main line.',
          arrows: ['c4f7'],
          detail:
            '5.Nf3 is just as natural. Bc4 first is a touch stronger, and after …Nf6 Nf3 you are in the main line either way.',
        },
        {
          san: 'Nf6',
          why: 'Black brings out the king\'s knight, which takes you into the main line.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight: this is the main line after 6.Bc4.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'The main-line position after 5…c6 6.Bc4. Against …Bf5, Bd2; against …Bg4, h3; against …e6, castle.',
    },
    {
      id: 'wsc-c6-bf5',
      name: '4…c6 5.Bc4 Bf5 6.Nf3 e6 7.Bd2',
      group: '3…Qa5 — other moves',
      story: 'Black develops the bishop and plays …e6 before …Nf6. Nf3 and Bd2: after …Nf6, Nd5 is the main-line trick.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'c6', 'Bc4',
        {
          san: 'Bf5',
          why: 'Black brings the c8 bishop out before playing …e6.',
          arrows: ['f5c2'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight; after …Nf6 you are back in the main line.',
          arrows: ['f3e5'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and holds the f5 bishop.',
          arrows: ['e6f5'],
        },
        {
          san: 'Bd2',
          why: 'Unpin the knight, so it can jump with a hit on the queen.',
          arrows: ['c3d5:b', 'a5:r'],
        },
      ],
      plan:
        'If …Nf6, this is the main line with 8.Nd5. Against …Nd7 or …Qc7, play Qe2 and castle, with Ne5 or d5 to open lines while Black finishes developing. Stockfish about +0.8.',
    },
    {
      id: 'wsc-c6-e6',
      name: '4…c6 5.Bc4 e6 6.Nf3',
      group: '3…Qa5 — other moves',
      story: 'Black shuts the c8 bishop in early. Nf3 and castle: …Nf6 brings you to the main line with 6…e6.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'c6', 'Bc4',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop before developing anything else.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and get ready to castle.',
          arrows: ['e1g1:b'],
        },
      ],
      plan: '…Nf6 is the main line with 6…e6: castle, then Re1 and a knight on e5. Black\'s c8 bishop stays shut in. Stockfish about +1.0.',
    },
    {
      id: 'wsc-nc6-nb4-bf5',
      name: '4…Nc6 5.d5 Nb4 6.a3 Bf5 7.Bb5+',
      group: '3…Qa5 — 4…Nc6',
      story: 'Black develops the knight into the path of your d-pawn. d5 and a3 chase it, and Bb5+ punishes the counter-attack on c2.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4',
        {
          san: 'Nc6',
          why: 'Black develops and hits d4 at once.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'd5',
          why: 'Push: the knight is hit and has no good square.',
          arrows: ['d5c6:r'],
          detail:
            'The knight can go to b4, e5, b8 or d8 (…Nd4 drops it to Qxd4). On b4 it is kicked by a3, and on e5 by Bf4. Stockfish rates d5 far above anything else (about +2.0).',
        },
        {
          san: 'Nb4',
          why: 'The knight jumps to b4, eyeing c2.',
          arrows: ['b4c2:r'],
        },
        {
          san: 'a3',
          why: 'Kick the knight: a6 is its only safe square.',
          arrows: ['a3b4:r'],
        },
        {
          san: 'Bf5',
          why: 'Black ignores the threat and hits c2 a second time.',
          arrows: ['f5c2:r', 'b4c2:r'],
        },
        {
          san: 'Bb5+',
          why: 'Check: if …Qxb5, Nxb5 wins the queen, and every other answer loses material too.',
          arrows: ['b5e8:r'],
        },
      ],
      plan:
        'Every answer loses material. After …c6, axb4 hits the queen, and dxc6 next leaves Black a piece down. After …Kd8, Ba4 guards c2 and keeps the b4 knight under attack, and Black’s best is to give up the queen for the bishop. Stockfish about +7.',
    },
    {
      id: 'wsc-nc6-nb4-na6',
      name: '4…Nc6 5.d5 Nb4 6.a3 Na6 7.Bb5+',
      group: '3…Qa5 — 4…Nc6',
      story: 'The knight goes back to a6. Bb5+ forces a swap that leaves the black queen short of squares.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nc6', 'd5', 'Nb4', 'a3',
        {
          san: 'Na6',
          why: 'The knight retreats to a6, its only safe square.',
        },
        {
          san: 'Bb5+',
          why: 'Check: the swap on d7 that follows leaves the black queen short of squares.',
          arrows: ['b5e8:r'],
        },
      ],
      plan:
        'After …Bd7 Bxd7+ Kxd7, Be3 takes b6 and c5 from the queen, and b4 threatens to trap it. Black has to give the a6 knight for two pawns (…Nxb4 axb4 Qxb4) or drop it back with …Nb8 to free a6 for the queen. Stockfish about +6.4.',
    },
    {
      id: 'wsc-nc6-nb4-nf6',
      name: '4…Nc6 5.d5 Nb4 6.a3 Nf6 7.Bb5+',
      group: '3…Qa5 — 4…Nc6',
      story: 'Black leaves the knight on b4 and develops. Bb5+ comes first, and the knight falls later.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nc6', 'd5', 'Nb4', 'a3',
        {
          san: 'Nf6',
          why: 'Black develops and leaves the b4 knight where it is.',
        },
        {
          san: 'Bb5+',
          why: 'Check first; the b4 knight can wait.',
          arrows: ['b5e8:r'],
        },
      ],
      plan:
        'After …Bd7 Bxd7+ Nxd7, Be3 leaves the queen short of squares while a3 still hits the b4 knight, and Black loses a piece: …Nxd5 Qxd5 Qxd5 Nxd5. Stockfish about +6.5.',
    },
    {
      id: 'wsc-nc6-ne5',
      name: '4…Nc6 5.d5 Ne5 6.Bf4 Ng6 7.Bb5+',
      group: '3…Qa5 — 4…Nc6',
      story: 'The knight jumps to e5. Bf4 kicks it, and Bb5+ catches the black king in the centre.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nc6', 'd5',
        {
          san: 'Ne5',
          why: 'The knight jumps to the centre.',
        },
        {
          san: 'Bf4',
          why: 'Hit the knight with a developing move.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'Ng6',
          why: 'The knight drops back to g6 and hits your bishop.',
          arrows: ['g6f4:r'],
        },
        {
          san: 'Bb5+',
          why: 'Check before saving the f4 bishop: if …Bd7, Bxd7+ forces the king to take back.',
          arrows: ['b5e8:r'],
        },
      ],
      plan:
        'After …Bd7 Bxd7+ Kxd7, the black king is stuck in the centre. Bg3 keeps your bishop, h4–h5 drives the g6 knight away, and Qg4+ can hit the king. Stockfish about +4.',
    },
    {
      id: 'wsc-a5-bf5',
      name: '4…Bf5 5.Nf3',
      group: '3…Qa5 — other moves',
      story: 'Black develops the bishop before the knight. Nf3: after …Nf6 you are in the 5…Bf5 line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4',
        {
          san: 'Bf5',
          why: 'Black develops the bishop first, before the king\'s knight.',
          arrows: ['f5c2'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight; Bd2 and Bc4 follow, as in the main line.',
          arrows: ['f3e5'],
          detail:
            '5.Bd2 is a little stronger, but after …c6 it needs the sharp g4 to keep its edge. Nf3 is simple and usually comes back to the main lines; Stockfish rates it about a third of a pawn lower.',
        },
      ],
      plan:
        '…Nf6 is the 5…Bf5 line: Bd2, then Bc4 after …c6. Against …c6 first, Ne5 and Bc4, with g4 to chase the bishop, is the most direct. Stockfish about +0.9.',
    },
    {
      id: 'wsc-a5-e5',
      name: '4…e5 5.Nf3',
      group: '3…Qa5 — other moves',
      story: 'Black strikes back in the centre. Nf3 hits e5 a second time, and if the pawns come off, the e-file leads to the black king.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4',
        {
          san: 'e5',
          why: 'Black hits d4 at once; if the centre opens, the black king is still on e8.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop with a second attack on e5.',
          arrows: ['f3e5:r', 'd4e5:r'],
          detail:
            '5.dxe5?! lets Black win the pawn back with …Bb4 and …Qxe5+ and swap queens. Nf3 keeps the queens on and the pressure on (Stockfish about +1.5 against +0.7).',
        },
      ],
      plan:
        'After …exd4, take back with the queen, which stands well in the centre, then Bb5 or Bg5 and castle. After …Bg4, Bc4 aims at f7; after …e4, Ng5 wins the pawn; after …Bb4, Bd2 breaks the pin. Stockfish about +1.5.',
    },

    // ─────────────────────────────── 3...Qd8
    {
      id: 'wsc-d8-e6',
      name: '3…Qd8 4.d4 Nf6 5.Nf3 e6 6.Bd3 Be7 7.O-O O-O 8.Bf4',
      group: '3…Qd8 — 4…Nf6',
      story: 'The queen goes all the way home. Take the centre, develop, and castle: Black is solid but you have more space and an easy game.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3',
        {
          san: 'Qd8',
          why: 'The queen goes all the way back: safe, but Black has used three moves to get nowhere.',
        },
        {
          san: 'd4',
          why: 'Take the centre: the black queen has gone home, and your own queen guards d4 down the open file.',
          arrows: ['d4e5', 'c1f4:b'],
        },
        {
          san: 'Nf6',
          why: 'Black develops the knight, guarding d5 and h7.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight and cover d4 and e5.',
          arrows: ['f3d4', 'f3e5'],
        },
        {
          san: 'e6',
          why: 'Black frees the f8 bishop but blocks the c8 bishop.',
        },
        {
          san: 'Bd3',
          why: 'Put the bishop on d3, aimed at the kingside, where …e6 can\'t blunt it.',
          arrows: ['d3h7'],
        },
        {
          san: 'Be7',
          why: 'Black develops the dark-squared bishop, ready to castle.',
        },
        {
          san: 'O-O',
          why: 'Castle, and bring the rooks to the centre next.',
        },
        {
          san: 'O-O',
          why: 'Black castles as well.',
        },
        {
          san: 'Bf4',
          why: 'Develop the last minor piece on the h2–b8 diagonal.',
          arrows: ['f4c7'],
        },
      ],
      plan:
        'Qe2 and Rad1, then a knight to e5 or Ne4 to swap off a defender. The c8 bishop is shut in by e6, and Black has no pawn on d5 or e5 to challenge yours. A quiet edge: Stockfish about +0.8.',
    },
    {
      id: 'wsc-d8-e6-bb4',
      name: '3…Qd8: 5…e6 6.Bd3 Bb4 7.O-O',
      group: '3…Qd8 — 4…Nf6',
      story: 'Black pins the c3 knight. Castle, and the pin stops being a pin.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3', 'e6', 'Bd3',
        {
          san: 'Bb4',
          why: 'Black pins the c3 knight against your king.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: the knight is no longer pinned, and …Bxc3 bxc3 gives you two bishops.',
        },
      ],
      plan:
        'Re1 and Ne4 to swap off the f6 knight, or a3 to ask the bishop. After …Bxc3 bxc3, the c3 pawn backs up d4 and the two bishops are yours. Stockfish about +1.1.',
    },
    {
      id: 'wsc-d8-bg4-e6',
      name: '3…Qd8: 5…Bg4 6.h3 Bh5 7.g4 Bg6 8.Ne5 e6 9.Bg2 c6 10.h4',
      group: '3…Qd8 — 4…Nf6',
      story: 'Black pins the knight. h3 and g4 chase the bishop, Ne5 hits it, and Bg2 hits b7; after …c6, h4 threatens h5.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins your knight against the queen.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Make the bishop decide straight away.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bh5',
          why: 'Black holds on to the pin.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'g4',
          why: 'Drive the bishop off the pin while Black\'s pieces are still at home.',
          arrows: ['g4h5:r'],
          detail:
            'With the black queen back on d8 there is no quick counter-attack against your king, so the pawns can come forward. Stockfish rates g4 far above the quiet moves (about +2.9).',
        },
        {
          san: 'Bg6',
          why: 'The bishop retreats to g6.',
        },
        {
          san: 'Ne5',
          why: 'Put the knight on e5, where it attacks the g6 bishop and f7.',
          arrows: ['e5g6:r', 'e5f7'],
        },
        {
          san: 'e6',
          why: 'Black frees the f8 bishop and covers d5 and f5.',
        },
        {
          san: 'Bg2',
          why: 'Fianchetto the bishop: it hits b7, which nothing guards.',
          arrows: ['g2b7:r'],
        },
        {
          san: 'c6',
          why: 'Black closes the long diagonal with …c6.',
          arrows: ['c6d5'],
        },
        {
          san: 'h4',
          why: 'Threaten h5, which would leave the g6 bishop with no square.',
          arrows: ['h4h5:b', 'g6:r'],
        },
      ],
      plan:
        'If …h6, making room on h7 for the bishop, Nxg6 fxg6 leaves Black with weak pawns on e6 and g6, and Qd3 hits g6. Otherwise h5 traps the bishop. Stockfish about +4.0.',
    },
    {
      id: 'wsc-d8-bg4-nbd7',
      name: '3…Qd8: 5…Bg4 6.h3 Bh5 7.g4 Bg6 8.Ne5 Nbd7 9.Qe2',
      group: '3…Qd8 — 4…Nf6',
      story: 'Black challenges the e5 knight. Qe2 steps off the d-file first, and h4–h5 is coming for the g6 bishop.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3', 'Bg4', 'h3', 'Bh5', 'g4', 'Bg6', 'Ne5',
        {
          san: 'Nbd7',
          why: 'Black develops and offers to swap off your e5 knight.',
          arrows: ['d7e5:r'],
        },
        {
          san: 'Qe2',
          why: 'Take the queen off the d-file: after …Nxe5 dxe5 there is no swap on d1, and the e5 pawn kicks the f6 knight.',
          arrows: ['e2e5'],
          detail: '9.Nxg6 hxg6 also keeps an edge, but it swaps off your strong knight and opens the h-file for Black (Stockfish about +2.4 against +3.2 for Qe2).'
        },
      ],
      plan:
        'After …Nxe5 dxe5, the knight has to leave f6 (…Nd7 or …Nd5), and h4–h5 hunts the g6 bishop. After …e6, h4 and h5 come all the same, with Bg2 to follow. Stockfish about +3.4.',
    },
    {
      id: 'wsc-d8-bg4-bxf3',
      name: '3…Qd8: 5…Bg4 6.h3 Bxf3 7.Qxf3 c6 8.Be3 e6 9.Bd3',
      group: '3…Qd8 — 4…Nf6',
      story: 'Black swaps on f3. Take back with the queen, which hits b7, and develop: the two bishops are yours.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3', 'Bg4', 'h3',
        {
          san: 'Bxf3',
          why: 'Black gives up the bishop rather than be chased.',
        },
        {
          san: 'Qxf3',
          why: 'Take back with the queen: it hits b7, and the bishop pair is yours.',
          arrows: ['f3b7:r'],
        },
        {
          san: 'c6',
          why: 'Black guards b7 by closing the long diagonal.',
          arrows: ['c6d5'],
        },
        {
          san: 'Be3',
          why: 'Develop the bishop and add a guard to d4.',
          arrows: ['e3d4'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and covers d5.',
        },
        {
          san: 'Bd3',
          why: 'Develop the last minor piece; castling comes next.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'Castle, then bring the rooks to d1 and e1. Black is solid, but you have two bishops and more space; open the position with d5 when it suits you. Stockfish about +0.8.',
    },
    {
      id: 'wsc-d8-bf5',
      name: '3…Qd8: 5…Bf5 6.Ne5 e6 7.g4 Bg6 8.Bg2',
      group: '3…Qd8 — 4…Nf6',
      story: 'Black develops the bishop to f5. Ne5 and g4 chase it to g6, and Bg2 then hits b7, which has lost its guard.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3',
        {
          san: 'Bf5',
          why: 'Black develops the bishop outside the pawns.',
          arrows: ['f5c2'],
        },
        {
          san: 'Ne5',
          why: 'Centralise the knight: it eyes f7, and g4 next can chase the f5 bishop.',
          arrows: ['e5f7', 'g2g4:b'],
          detail:
            '6.Bd3 is the quiet way, offering to swap bishops, but it gives Black an easy game (Stockfish about +0.9 against +1.2 for Ne5).',
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and gives the f5 bishop a pawn guard.',
          arrows: ['e6f5'],
        },
        {
          san: 'g4',
          why: 'Chase the bishop: it has to leave f5, and on g6 your e5 knight can take it.',
          arrows: ['g4f5:r'],
        },
        {
          san: 'Bg6',
          why: 'The bishop drops back to g6, where your e5 knight can take it.',
        },
        {
          san: 'Bg2',
          why: 'Fianchetto: the bishop hits b7, which nothing guards any more.',
          arrows: ['g2b7:r'],
        },
      ],
      plan:
        'If …Nbd7, Bxb7 wins a pawn. If …c6 closes the diagonal, h4 threatens h5 against the g6 bishop, and castling and Bf4 follow. Stockfish about +2.3.',
    },
    {
      id: 'wsc-d8-g6',
      name: '3…Qd8: 5…g6 6.Be2 Bg7 7.O-O O-O 8.Bf4',
      group: '3…Qd8 — 4…Nf6',
      story: 'Black fianchettoes. Develop simply with Be2 and castle, then Bf4 and Qd2.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3',
        {
          san: 'g6',
          why: 'Black gets ready to fianchetto the f8 bishop.',
        },
        {
          san: 'Be2',
          why: 'Develop quietly and castle: the bishop is safe on e2.',
          arrows: ['e1g1:b'],
          detail:
            'Bf4, Be3 or Bg5 with Qd2 and O-O-O is sharper and a touch stronger. Be2 and O-O keep the game simple, and the c1 bishop comes out next.',
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on the long diagonal, behind the f6 knight.',
        },
        {
          san: 'O-O',
          why: 'Castle; d4 is guarded well enough by the knight and queen.',
          arrows: ['f3d4', 'd1d4'],
        },
        {
          san: 'O-O',
          why: 'Black tucks the king away.',
        },
        {
          san: 'Bf4',
          why: 'Bring out the c1 bishop, where it eyes c7.',
          arrows: ['f4c7'],
        },
      ],
      plan:
        'Qd2 and Rad1 or Rfe1; Bh6 can offer to swap off Black\'s strong g7 bishop. Black has no d-pawn, so your d4 pawn and extra space count; …c5 and …e5 are Black\'s breaks. Stockfish about +0.6.',
    },
    {
      id: 'wsc-d8-nc6',
      name: '3…Qd8: 5…Nc6 6.Bb5',
      group: '3…Qd8 — 4…Nf6',
      story: 'Black develops the knight in front of the c-pawn. Pin it with Bb5: d5 can follow to drive it away.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3',
        {
          san: 'Nc6',
          why: 'Black develops the knight and presses d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the knight to the king: it can\'t hold d4 and dodge d5 at the same time.',
          arrows: ['b5c6:r', 'd4d5:b'],
        },
      ],
      plan:
        'Castle next, then Ne5 or d5 against the c6 knight. If …Bd7 and …a6, Bxc6 Bxc6 Ne5 hits the bishop. Stockfish about +1.2.',
    },
    {
      id: 'wsc-d8-c6',
      name: '3…Qd8: 5…c6 6.Bc4',
      group: '3…Qd8 — 4…Nf6',
      story: 'Black plays …c6. Put the bishop on c4 and castle; if …b5 hits it, drop it back to d3.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nf6', 'Nf3',
        {
          san: 'c6',
          why: 'Black covers d5 and b5, planning …Bf5 or …Bg4.',
          arrows: ['c6d5', 'c6b5'],
        },
        {
          san: 'Bc4',
          why: 'Develop the bishop to c4: with no pawn on e6 yet, it aims at f7.',
          arrows: ['c4f7'],
        },
      ],
      plan:
        'Castle, then Re1 and Bf4 or Bg5. If …b5 hits the bishop, drop it back to d3; a4 then hits the b5 pawn, and c6 is weak. Watch for …Bg4?: Ne5! hits the bishop, and if …Bxd1, Bxf7 is mate. Stockfish about +0.9.',
    },
    {
      id: 'wsc-d8-e6-nf6',
      name: '3…Qd8 4.d4 e6 5.Nf3 Nf6 6.Bd3',
      group: '3…Qd8 — other 4th moves',
      story: 'Black plays …e6 before …Nf6. Nf3 and Bd3: it is the 4…Nf6 5.Nf3 e6 line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and keeps the knight back for now.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight to f3, covering d4 and e5.',
          arrows: ['f3d4', 'f3e5'],
        },
        {
          san: 'Nf6',
          why: 'Black brings the king\'s knight out.',
        },
        'Bd3',
      ],
      plan: 'This is 4…Nf6 5.Nf3 e6 6.Bd3: castle next, then Bf4. Against …Bb4, castle all the same.',
    },
    {
      id: 'wsc-d8-e6-c6',
      name: '3…Qd8 4.d4 e6 5.Nf3 c6 6.Bd3',
      group: '3…Qd8 — other 4th moves',
      story: 'Black builds a Caro-Kann-like wall with …e6 and …c6. Develop with Nf3 and Bd3, and castle.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'e6', 'Nf3',
        {
          san: 'c6',
          why: 'Black adds …c6, holding d5 but leaving the c8 bishop behind the pawns.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop to d3, the best square against …e6.',
          arrows: ['d3h7'],
        },
      ],
      plan: 'Castle, then Bf4 and Qe2. …Nf6 and …Be7 give a solid but passive position: Black\'s c8 bishop is shut in. Stockfish about +1.5.',
    },
    {
      id: 'wsc-d8-e6-bb4-early',
      name: '3…Qd8 4.d4 e6 5.Nf3 Bb4 6.Bd3',
      group: '3…Qd8 — other 4th moves',
      story: 'Black pins the knight before developing the kingside. Ignore the pin: Bd3 and castle.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'e6', 'Nf3',
        {
          san: 'Bb4',
          why: 'Black pins the c3 knight straight away.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'Bd3',
          why: 'Develop and castle next; the pin ends as soon as your king moves.',
          arrows: ['e1g1:b'],
          detail: '6.Bd2 is natural but passive (Stockfish about +0.8 against +1.1 for Bd3).',
        },
      ],
      plan: 'Castle next. After …Nf6 you are in the 4…Nf6 5.Nf3 e6 6.Bd3 Bb4 line. After …Bxc3+ bxc3, the c3 pawn backs up d4 and the two bishops are yours. Stockfish about +1.1.',
    },
    {
      id: 'wsc-d8-c6-nf6',
      name: '3…Qd8 4.d4 c6 5.Nf3 Nf6 6.Bc4',
      group: '3…Qd8 — other 4th moves',
      story: 'Black plays …c6 before …Nf6. Nf3 and Bc4: it is the 4…Nf6 5.Nf3 c6 line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4',
        {
          san: 'c6',
          why: 'Black covers d5 and b5 before developing.',
          arrows: ['c6d5', 'c6b5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight first; the bishop can choose its square once Black shows a plan.',
          arrows: ['f3d4'],
          detail: '5.Bc4 is a touch stronger, but after …Nf6 Nf3 the two meet anyway.',
        },
        {
          san: 'Nf6',
          why: 'Black develops the knight and covers d5.',
        },
        'Bc4',
      ],
      plan: 'This is 4…Nf6 5.Nf3 c6 6.Bc4: castle next. Against …Bg4, Ne5! wins material, because …Bxd1 allows Bxf7 mate.',
    },
    {
      id: 'wsc-d8-c6-bf5',
      name: '3…Qd8 4.d4 c6 5.Nf3 Bf5 6.Bd3',
      group: '3…Qd8 — other 4th moves',
      story: 'Black develops the bishop to f5. Swap it off with Bd3.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'c6', 'Nf3',
        {
          san: 'Bf5',
          why: 'Black puts the bishop on f5 before …e6.',
          arrows: ['f5c2'],
        },
        {
          san: 'Bd3',
          why: 'Challenge the bishop: after a swap, your queen comes to d3.',
          arrows: ['d3f5:r'],
        },
      ],
      plan: 'After …Bxd3 Qxd3, castle and play Bf4 and Rfe1. If …Bg6, castle and keep the tension. Stockfish about +0.7.',
    },
    {
      id: 'wsc-d8-c6-bg4',
      name: '3…Qd8 4.d4 c6 5.Nf3 Bg4 6.h3',
      group: '3…Qd8 — other 4th moves',
      story: 'Black pins the knight. Ask the bishop with h3, as in every …Bg4 line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'c6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the knight before …Nf6.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop: take on f3 or be chased.',
          arrows: ['h3g4:r'],
        },
      ],
      plan:
        'After …Bxf3 Qxf3, Be3, Bd3 and castle: the bishop pair is yours. After …Bh5, g4 Bg6 and h4 or Ne5 chase the bishop, as in the 4…Nf6 lines. Stockfish about +0.8.',
    },
    {
      id: 'wsc-d8-c6-e6',
      name: '3…Qd8 4.d4 c6 5.Nf3 e6 6.Bd3',
      group: '3…Qd8 — other 4th moves',
      story: 'Black builds with …c6 and …e6. Bd3 and castle: the c8 bishop is shut in.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'c6', 'Nf3',
        {
          san: 'e6',
          why: 'Black adds …e6 to the …c6 wall.',
        },
        'Bd3',
      ],
      plan: 'The same position as 4…e6 5.Nf3 c6 6.Bd3: castle, then Bf4 and Qe2.',
    },
    {
      id: 'wsc-d8-bf5-bc8',
      name: '3…Qd8 4.d4 Bf5 5.Qf3 Bc8 6.Bf4',
      group: '3…Qd8 — 4…Bf5',
      story: 'Black develops the bishop before anything else. Qf3 hits it and b7 at once; after …Bc8, Black has lost two more moves.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4',
        {
          san: 'Bf5',
          why: 'Black develops the bishop first, leaving b7 without a guard.',
          arrows: ['f5c2'],
        },
        {
          san: 'Qf3',
          why: 'Hit two things at once: the f5 bishop and the b7 pawn.',
          arrows: ['f3f5:r', 'f3b7:r'],
          detail:
            'Neither the bishop nor b7 has a guard, and Black can\'t cover both easily. Club players rarely find Qf3, but it is the strongest simple move (Stockfish about +1.1); 5.Bd3 gives only about +0.8.',
        },
        {
          san: 'Bc8',
          why: 'Black brings the bishop home to guard b7.',
        },
        {
          san: 'Bf4',
          why: 'Develop with an eye on c7; you are now far ahead in development.',
          arrows: ['f4c7'],
        },
      ],
      plan:
        'Black has spent two moves with the bishop to get nowhere. Castle long, then Bc4 and Nd5 to hit c7; Nge2 and Rhe1 bring the last pieces in. Stockfish about +2.1.',
    },
    {
      id: 'wsc-d8-bf5-e6',
      name: '3…Qd8 4.d4 Bf5 5.Qf3 e6 6.Qxb7 Nd7 7.Bf4',
      group: '3…Qd8 — 4…Bf5',
      story: 'Black guards the bishop with …e6 and gives up b7. Take it, and develop with Bf4: you are a pawn up.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Bf5', 'Qf3',
        {
          san: 'e6',
          why: 'Black guards the bishop and lets b7 go.',
          arrows: ['e6f5'],
        },
        {
          san: 'Qxb7',
          why: 'Take the pawn: the queen has plenty of squares to come back to.',
          arrows: ['b7a8:r'],
        },
        {
          san: 'Nd7',
          why: 'Black develops the knight, so that the queen guards the a8 rook along the back rank.',
        },
        {
          san: 'Bf4',
          why: 'Develop with an eye on c7 and d6; Nb5 can join in.',
          arrows: ['f4c7', 'c3b5:b']
        },
      ],
      plan:
        'You are a pawn up. If …Bd6, swap it with Bxd6: after …cxd6, Nb5 hits d6 and eyes c7. Keep the queen clear of …Rb8 and bring it back once it has done its job. Stockfish about +1.4.',
    },
    {
      id: 'wsc-d8-bf5-qc8',
      name: '3…Qd8 4.d4 Bf5 5.Qf3 Qc8 6.Bc4',
      group: '3…Qd8 — 4…Bf5',
      story: 'Black guards both with …Qc8. Develop: the black queen is tied down.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Bf5', 'Qf3',
        {
          san: 'Qc8',
          why: 'Black guards both the bishop and b7 with the queen.',
        },
        {
          san: 'Bc4',
          why: 'Develop the bishop; the black queen is stuck guarding b7 and f5.',
          arrows: ['c4f7'],
        },
      ],
      plan:
        'Bg5 and Nge2, then castle. Black’s queen is tied to b7 and f5, and Black is well behind in development. Stockfish about +1.3.',
    },
    {
      id: 'wsc-d8-nc6-ne5',
      name: '3…Qd8 4.d4 Nc6 5.d5 Ne5 6.Qe2',
      group: '3…Qd8 — other 4th moves',
      story: 'Black develops the knight where d5 can hit it. Push, then Qe2 kicks it again and presses on e7.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4',
        {
          san: 'Nc6',
          why: 'Black develops and hits d4, but the knight can be kicked.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'd5',
          why: 'Push: the knight is attacked and loses more time.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Ne5',
          why: 'The knight heads for the centre.',
        },
        {
          san: 'Qe2',
          why: 'Hit the knight down the e-file: once it moves, your queen presses e7, with the black king behind it.',
          arrows: ['e2e5:r'],
          detail:
            'Bg5 can add to the pressure on e7, and if Black plays …e6, dxe6 opens the d-file for your rook. 6.Bf4 also kicks the knight, but after …Ng6 the bishop has to move again (Stockfish about +2.1 against +3.2 for Qe2).',
          avoid: [
            {
              san: 'Nf3',
              why: '6.Nf3?! Nxf3+ Qxf3 lets Black swap off the misplaced knight; Stockfish gives about +2.1 against +3.2 for Qe2.',
            },
          ],
        },
      ],
      plan:
        'After …Ng6, h4 threatens h5 to chase the knight again, and Bg5 hits e7. If …e6, Bg5 and dxe6 follow, and Rd1 takes the open d-file; if …h5, Bg5 all the same. Stockfish about +3.1.',
    },
    {
      id: 'wsc-d8-nc6-nb4',
      name: '3…Qd8 4.d4 Nc6 5.d5 Nb4 6.a3',
      group: '3…Qd8 — other 4th moves',
      story: 'The knight jumps to b4. a3 sends it to the edge.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4', 'Nc6', 'd5',
        {
          san: 'Nb4',
          why: 'The knight jumps to b4, looking at c2.',
          arrows: ['b4c2:r'],
        },
        {
          san: 'a3',
          why: 'Kick the knight; on a6 it is out of play.',
          arrows: ['a3b4:r'],
        },
      ],
      plan:
        '…Na6 is the only safe square: …Nxd5? Nxd5 leaves Black a knight down for a pawn. Then Bf4, Bb5+ and Qe2: the a6 knight is out of play and the black king has no safe home. Stockfish about +3.6.',
    },
    {
      id: 'wsc-d8-g6-early',
      name: '3…Qd8 4.d4 g6 5.Nf3 Bg7 6.Be2 Nf6 7.O-O',
      group: '3…Qd8 — other 4th moves',
      story: 'Black fianchettoes before …Nf6. Nf3, Be2 and castle: it is the 4…Nf6 5.Nf3 g6 line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd8', 'd4',
        {
          san: 'g6',
          why: 'Black heads for a fianchetto before bringing out the knight.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and cover d4 before …Bg7 hits it.',
          arrows: ['f3d4'],
        },
        {
          san: 'Bg7',
          why: 'The bishop goes to g7, aiming at d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Be2',
          why: 'Develop quietly, as against …Nf6 and …g6.',
          arrows: ['e1g1:b'],
        },
        {
          san: 'Nf6',
          why: 'Black brings the knight to f6, joining the 4…Nf6 line.',
        },
        'O-O',
      ],
      plan: 'This is 4…Nf6 5.Nf3 g6 6.Be2 Bg7 7.O-O: after …O-O, Bf4 and Qd2.',
    },

    // ─────────────────────────────── 3...Qd6
    {
      id: 'wsc-d6-a6',
      name: '3…Qd6 4.d4 Nf6 5.Nf3 a6 6.g3 Bg4 7.h3',
      group: '3…Qd6',
      story: 'The queen goes to d6, where Bf4 can hit it. Against …a6, play g3 for a fianchetto, ask a pinning bishop with h3, and Bf4 comes with the g3 pawn behind it.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3',
        {
          san: 'Qd6',
          why: 'The queen steps back to d6, a central square where Nb5 or Bf4 can still hit it.',
        },
        {
          san: 'd4',
          why: 'Take the centre and open the c1 bishop, which can hit the queen from f4.',
          arrows: ['c1f4:b'],
        },
        {
          san: 'Nf6',
          why: 'Black develops the king\'s knight before deciding on a plan.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight; it guards d4 and eyes e5.',
          arrows: ['f3e5'],
        },
        {
          san: 'a6',
          why: 'Black takes b5 away from your knights.',
          arrows: ['a6b5'],
        },
        {
          san: 'g3',
          why: 'Prepare Bg2 and Bf4: the g3 pawn will back up a bishop on f4.',
          arrows: ['f1g2:b', 'c1f4:b'],
          detail:
            'Bg2 makes a safe home for your king, and the bishop gets the long diagonal once the f3 knight moves. Bf4 then hits the queen with the g3 pawn guarding it. Against …a6 this is Stockfish\'s clear choice (about +1.2 against +0.6 for Be3).',
        },
        {
          san: 'Bg4',
          why: 'Black pins the knight before you castle.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop before you finish the fianchetto.',
          arrows: ['h3g4:r'],
          detail: '7.Bg2 is natural too, but h3 first is stronger (Stockfish about +1.2 against +1.0).',
        },
      ],
      plan:
        'After …Bh5, Bg2 and castle, with Bf4 to hit the queen; g4 can chase the bishop later. After …Bxf3, Qxf3 and the bishop pair is yours. Stockfish about +1.2.',
    },
    {
      id: 'wsc-d6-bg4',
      name: '3…Qd6 4.d4 Nf6 5.Nf3 Bg4 6.h3 Bh5 7.g4 Bg6 8.Bg2',
      group: '3…Qd6',
      story: 'Black pins the knight. h3 and g4 chase the bishop, then Bg2 develops.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd6', 'd4', 'Nf6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the knight on f3.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once; g4 follows if it drops back.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bh5',
          why: 'Black keeps the bishop on the diagonal.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'g4',
          why: 'Chase it off the pin.',
          arrows: ['g4h5:r'],
        },
        {
          san: 'Bg6',
          why: 'The bishop drops back to g6.',
        },
        {
          san: 'Bg2',
          why: 'Develop the bishop to g2, behind the g4 pawn.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'Castle, then Ne5 (guarded by d4) or g5 to push the f6 knight back. The g6 bishop has little to do, and your kingside pawns give you space. Stockfish about +1.1.',
    },
    {
      id: 'wsc-d6-c6',
      name: '3…Qd6 4.d4 Nf6 5.Nf3 c6 6.Ne5',
      group: '3…Qd6',
      story: 'Black plays …c6. Put the knight on e5, where the d4 pawn guards it: it can hit the queen from c4, and g4 is ready against …Bf5.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd6', 'd4', 'Nf6', 'Nf3',
        {
          san: 'c6',
          why: 'Black covers b5 and d5, so your knights can\'t use them.',
          arrows: ['c6b5', 'c6d5'],
        },
        {
          san: 'Ne5',
          why: 'Jump to e5, guarded by d4: from there the knight can hit the queen from c4.',
          arrows: ['d4e5', 'e5c4:b'],
        },
      ],
      plan:
        'Against …Nbd7, Nc4 sidesteps the swap with a hit on the queen; after …Qc7, a4 gains space (not Bf4??, which drops the bishop to …Qxf4). Against …Bf5, g4 chases the bishop at once. Then Bd3 or Be2 and castle. Stockfish about +0.7.',
    },
    {
      id: 'wsc-d6-c6-nf6',
      name: '3…Qd6 4.d4 c6 5.Nf3 Nf6 6.Ne5',
      group: '3…Qd6',
      story: 'Black plays …c6 before …Nf6. Nf3 and Ne5: it is the 4…Nf6 5.Nf3 c6 line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd6', 'd4',
        {
          san: 'c6',
          why: 'Black covers b5 and d5 first.',
          arrows: ['c6b5', 'c6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight; it is heading for e5.',
          arrows: ['f3e5:b'],
        },
        {
          san: 'Nf6',
          why: 'Black brings the knight to f6, guarding d5.',
        },
        'Ne5',
      ],
      plan: 'This is 4…Nf6 5.Nf3 c6 6.Ne5: Nc4 against …Nbd7, g4 against …Bf5.',
    },
    {
      id: 'wsc-d6-c6-bg4',
      name: '3…Qd6 4.d4 c6 5.Nf3 Bg4 6.h3',
      group: '3…Qd6',
      story: 'Black pins the knight before …Nf6. Ask the bishop with h3.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd6', 'd4', 'c6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the knight before developing the kingside.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once: take on f3, or be chased by g4.',
          arrows: ['h3g4:r'],
        },
      ],
      plan:
        'Black’s best is …Be6, keeping the bishop out of reach; then Bd3, O-O and Re1. After …Bh5, g4 Bg6 and h4 or Ne5 chase the bishop; after …Bxf3, Qxf3 and the bishop pair is yours. Stockfish about +1.9.',
    },
    {
      id: 'wsc-d6-nc6',
      name: '3…Qd6 4.d4 Nc6 5.d5',
      group: '3…Qd6',
      story: 'Black develops the knight where d5 can hit it. Push: after …Ne5, Bf4 pins it to the queen.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd6', 'd4',
        {
          san: 'Nc6',
          why: 'Black develops the knight and attacks d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'd5',
          why: 'Kick the knight: on e5 it can be pinned to the queen by Bf4.',
          arrows: ['d5c6:r', 'c1f4:b'],
        },
      ],
      plan:
        'After …Ne5, Bf4 pins the knight to the queen. Black’s best is …Nd3+ Bxd3 Qxf4, but Bb5+ and Nge2 then chase the black king and queen. After …Nb4, a3 sends the knight to a6. Stockfish about +2.0.',
    },
    {
      id: 'wsc-d6-a6-nf6',
      name: '3…Qd6 4.d4 a6 5.Nf3 Nf6 6.g3',
      group: '3…Qd6',
      story: 'Black plays …a6 before …Nf6. Nf3 and g3: it is the 4…Nf6 5.Nf3 a6 line.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qd6', 'd4',
        {
          san: 'a6',
          why: 'Black stops Nb5 before developing.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight to f3.',
          arrows: ['f3d4'],
        },
        {
          san: 'Nf6',
          why: 'Black develops the knight, reaching the 4…Nf6 line.',
        },
        'g3',
      ],
      plan: 'This is 4…Nf6 5.Nf3 a6 6.g3: Bg2, O-O and Bf4, with h3 first against …Bg4.',
    },

    // ─────────────────────────────── 3...Qe5+ and 3...Qe6+
    {
      id: 'wsc-e5-bg4-qh5',
      name: '3…Qe5+ 4.Be2 Bg4 5.d4 Bxe2 6.Ngxe2 Qh5 7.Bf4',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'Black checks from e5. Block with Be2 and hit the queen with d4; after the swap on e2, Bf4 develops with a hit on c7.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3',
        {
          san: 'Qe5+',
          why: 'Black checks, but the queen will be hit again soon.',
        },
        {
          san: 'Be2',
          why: 'Block with the bishop: it develops, and Nf3 or d4 will hit the queen.',
          arrows: ['d2d4:b', 'g1f3:b'],
          detail:
            '4.Qe2 swaps queens and gives Black an easy game, and 4.Nge2 blocks your f1 bishop. Be2 is Stockfish\'s choice (about +1.0).',
        },
        {
          san: 'Bg4',
          why: 'Black challenges your e2 bishop.',
          arrows: ['g4e2:r'],
        },
        {
          san: 'd4',
          why: 'Hit the queen with the pawn.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Bxe2',
          why: 'Black swaps bishops first; the queen is still hit.',
        },
        {
          san: 'Ngxe2',
          why: 'Take back with the g1 knight, which develops; d4 still hits the queen.',
          arrows: ['d4e5:r'],
          detail: '6.Qxe2 lets Black swap queens with …Qxe2+, and 6.Ncxe2 undevelops a knight. Ngxe2 keeps the queens on and your pieces active.',
        },
        {
          san: 'Qh5',
          why: 'The queen moves to h5, away from the pawn.',
        },
        {
          san: 'Bf4',
          why: 'Develop with a threat: the bishop hits c7, which nothing guards.',
          arrows: ['f4c7:r'],
        },
      ],
      plan:
        'Black has to guard c7, usually with …Na6. Then d5 and Qd4, and castle on either side; the black queen on h5 is far from the queenside. Stockfish about +1.6.',
    },
    {
      id: 'wsc-e5-bg4-qa5',
      name: '3…Qe5+ 4.Be2 Bg4 5.d4 Bxe2 6.Ngxe2 Qa5 7.O-O',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'After the swap the queen goes to a5. Castle: the knights on c3 and e2 are both safe, and b4 or Nf4 can follow.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qe5+', 'Be2', 'Bg4', 'd4', 'Bxe2', 'Ngxe2',
        {
          san: 'Qa5',
          why: 'The queen steps to a5 and pins the c3 knight.',
          arrows: ['a5c3:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: the pin is gone, and your king is safe.',
        },
      ],
      plan:
        'b4 can hit the queen again: if …Qxb4, Rb1 attacks it and b7. Or play calmly with Qd3, Nf4 and Bd2. You lead in development. Stockfish about +0.8.',
    },
    {
      id: 'wsc-e5-bg4-qd6',
      name: '3…Qe5+ 4.Be2 Bg4 5.d4 Bxe2 6.Ngxe2 Qd6 7.Bf4',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'After the swap the queen goes to d6. Bf4 hits it at once.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qe5+', 'Be2', 'Bg4', 'd4', 'Bxe2', 'Ngxe2',
        {
          san: 'Qd6',
          why: 'The queen drops back to d6.',
        },
        {
          san: 'Bf4',
          why: 'Hit the queen again with a developing move.',
          arrows: ['f4d6:r'],
        },
      ],
      plan:
        'The queen has to move again. Then d5 and Qd4, and castle long; your knights on c3 and e2 cover d5 and f4. Stockfish about +1.6.',
    },
    {
      id: 'wsc-e5-bg4-qe6',
      name: '3…Qe5+ 4.Be2 Bg4 5.d4 Qe6 6.f3',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'Black keeps the bishops on and moves the queen to e6. f3 kicks the bishop, and g4 and f4–f5 can follow.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qe5+', 'Be2', 'Bg4', 'd4',
        {
          san: 'Qe6',
          why: 'The queen moves to e6, adding a second attacker on e2.',
          arrows: ['e6e2:r', 'g4e2:r'],
        },
        {
          san: 'f3',
          why: 'Kick the bishop: e2 is safe, and g4 can follow.',
          arrows: ['f3g4:r'],
        },
      ],
      plan:
        'After …Bf5 or …Bh5, g4 chases the bishop to g6, and f4–f5 then threatens to hit the queen and the bishop at once. Black\'s best is to stop it with …f5, which weakens e6 and the black king. Stockfish about +3.1.',
    },
    {
      id: 'wsc-e5-nc6',
      name: '3…Qe5+ 4.Be2 Nc6 5.Nf3',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'Black develops the knight. Nf3 hits the queen: if it leaves c7 unguarded, Nb5 threatens a fork.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qe5+', 'Be2',
        {
          san: 'Nc6',
          why: 'Black develops the queen\'s knight.',
        },
        {
          san: 'Nf3',
          why: 'Develop with a hit on the queen, which has to move again.',
          arrows: ['f3e5:r'],
        },
      ],
      plan:
        'The queen has to move again. If it leaves c7 unguarded (…Qf6, …Qh5, …Qf5), Nb5 threatens Nxc7+. Against …Qd6 or …Qa5, play d4 and O-O, with Nb5 later. Stockfish about +2.2.',
    },
    {
      id: 'wsc-e5-c6',
      name: '3…Qe5+ 4.Be2 c6 5.Nf3',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'Black plays …c6 to make room for the queen. Nf3 hits it, and d4 and castling follow.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qe5+', 'Be2',
        {
          san: 'c6',
          why: 'Black clears c7 for the queen.',
          arrows: ['e5c7'],
        },
        {
          san: 'Nf3',
          why: 'Hit the queen with the knight.',
          arrows: ['f3e5:r'],
        },
      ],
      plan: 'After …Qc7, play d4 and O-O, then Re1 and Bd3 or Ne5. You are well ahead in development. Stockfish about +1.2.',
    },
    {
      id: 'wsc-e6-nc6',
      name: '3…Qe6+ 4.Be2 Nc6 5.d4 Qg6 6.Nb5 Kd8 7.Bf4',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'Black checks from e6. Block with Be2 and play d4; if the queen grabs at g2, Nb5 threatens a fork on c7.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3',
        {
          san: 'Qe6+',
          why: 'Black checks from e6, though the queen blocks the c8 bishop there.',
        },
        {
          san: 'Be2',
          why: 'Block with the bishop and develop at the same time.',
          detail: 'The queen on e6 is in the way of Black\'s own pieces, and d4 or Nf3 will hit it again soon. Be2 is Stockfish\'s choice (about +1.3).',
        },
        {
          san: 'Nc6',
          why: 'Black develops the queen\'s knight to c6.',
        },
        {
          san: 'd4',
          why: 'Take the centre: d5 next would hit the queen and the knight at once.',
          arrows: ['d4d5:b', 'c6:r', 'e6:r'],
        },
        {
          san: 'Qg6',
          why: 'The queen runs to g6 and hits your g2 pawn.',
          arrows: ['g6g2:r'],
        },
        {
          san: 'Nb5',
          why: 'Ignore g2: Nxc7+ would fork the king and the rook.',
          arrows: ['b5c7:r'],
        },
        {
          san: 'Kd8',
          why: 'Black guards c7 with the king and gives up castling.',
        },
        {
          san: 'Bf4',
          why: 'Develop with a threat: Nxc7 or Bxc7+ is coming, and the king can\'t guard c7 for long.',
          arrows: ['f4c7:r', 'b5c7:r'],
        },
      ],
      plan:
        'c7 is hit twice and guarded only by the king, so Black loses material: after …Qxg2, Bf3 hits the queen and Bxc7+ follows. Black\'s king is stuck in the centre for good. Stockfish about +5.3.',
    },
    {
      id: 'wsc-e6-qg6',
      name: '3…Qe6+ 4.Be2 Qg6 5.Nf3',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'The queen goes straight to g6 to hit g2. Develop with Nf3: if …Qxg2, Rg1 chases it.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qe6+', 'Be2',
        {
          san: 'Qg6',
          why: 'The queen moves on to g6 and eyes g2.',
          arrows: ['g6g2:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and leave g2: if …Qxg2, Rg1 hits the queen and you gain more time.',
          arrows: ['h1g1:b']
        },
      ],
      plan:
        'If …Qxg2, Rg1 chases the queen (…Qh3), and Bc4 and d4 follow with a huge lead in development. Otherwise d4, O-O, and Ne5 or Nb5 to hit the queen and c7. Stockfish about +2.4.',
    },
    {
      id: 'wsc-e6-nf6',
      name: '3…Qe6+ 4.Be2 Nf6 5.Nf3',
      group: '3…Qe5+ and 3…Qe6+',
      story: 'Black develops the knight. Nf3, d4 and castle; the queen on e6 will be hit again.',
      moves: [
        'e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qe6+', 'Be2',
        {
          san: 'Nf6',
          why: 'Black develops the knight, covering d5 and e4.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and get ready to castle short.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'Castle and play d4. The queen on e6 is in the way of Black’s own pieces, and Ng5 can hit it again, while Nb5 eyes c7; if the queen goes to b6, Na4 chases it. Stockfish about +1.4.',
    },

    // ─────────────────────────────── 2...Nf6 3.d4 Nxd5
    {
      id: 'wsc-nxd5-bg4-be7',
      name: '2…Nf6 3.d4 Nxd5 4.Nf3 Bg4 5.Be2 e6 6.O-O Be7 7.h3 Bh5 8.c4 Nb6 9.Nc3',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black takes back with the knight. Nf3, Be2 and castle; then h3 asks the bishop and c4 kicks the knight.',
      moves: [
        'e4', 'd5', 'exd5',
        {
          san: 'Nf6',
          why: 'Black develops first and plans to take back on d5 with the knight.',
        },
        {
          san: 'd4',
          why: 'Take the centre and let Black win the pawn back; the knight on d5 will be a target.',
          arrows: ['d4e5', 'c2c4:b'],
          detail:
            'Holding the pawn with 3.c4 or 3.Bb5+ leads to sharp gambit play. d4 is simpler: Black gets the pawn back, but you keep the centre and an easy game (Stockfish about +1.0).',
        },
        {
          san: 'Nxd5',
          why: 'Black takes back with the knight, which sits in the centre.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight first; c4 can kick the d5 knight later, when it gains more.',
          arrows: ['f3e5', 'c2c4:b'],
          detail:
            '4.c4 at once is the most popular club move, but it commits the c-pawn early, and …Nb6 hits it. Nf3 keeps your options open, and Stockfish rates it a little higher.',
        },
        {
          san: 'Bg4',
          why: 'Black pins your knight and adds pressure on d4.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Block the pin with the bishop, ready to castle next.',
          arrows: ['e1g1:b'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and supports the d5 knight.',
          arrows: ['e6d5'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe, and c4 and h3 can come next.',
          arrows: ['c2c4:b', 'h2h3:b'],
        },
        {
          san: 'Be7',
          why: 'Black develops the bishop to e7, ready to castle.',
        },
        {
          san: 'h3',
          why: 'Ask the bishop before playing c4.',
          arrows: ['h3g4:r'],
          detail: 'h3 first makes the bishop choose: swap on f3 and give you the bishop pair, or drop back to h5 before c4 kicks the knight.',
        },
        {
          san: 'Bh5',
          why: 'The bishop drops back to h5, keeping up the pressure on f3.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'c4',
          why: 'Kick the d5 knight and take more of the centre.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'The knight drops back to b6 and hits c4.',
          arrows: ['b6c4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop the last knight; c4 is guarded by the e2 bishop.',
          arrows: ['e2c4'],
        },
      ],
      plan:
        'Be3 and Qb3, or c5 to kick the b6 knight again: after …O-O c5 Nd5, Qb3 hits b7. Black wants …O-O, …Nc6 and …Bf6 to press on d4. Stockfish about +1.0.',
    },
    {
      id: 'wsc-nxd5-bg4-bd6',
      name: '3…Nxd5 4.Nf3 Bg4 5.Be2 e6 6.O-O Bd6 7.c4',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black puts the bishop on d6, aiming at h2. Kick the knight with c4 at once.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3', 'Bg4', 'Be2', 'e6', 'O-O',
        {
          san: 'Bd6',
          why: 'Black puts the bishop on d6, aimed at h2.',
          arrows: ['d6h2:r'],
        },
        {
          san: 'c4',
          why: 'Kick the knight now: if it jumps to f4, Bxf4 swaps it off.',
          arrows: ['c4d5:r'],
        },
      ],
      plan:
        'If …Nf4, Bxf4 Bxf4 and Qb3 hits b7. Otherwise Nc3, h3 and Be3: your centre and space give a lasting edge. Stockfish about +1.0.',
    },
    {
      id: 'wsc-nxd5-bg4-nc6',
      name: '3…Nxd5 4.Nf3 Bg4 5.Be2 Nc6 6.O-O e6 7.h3 Bh5 8.c4 Nf6 9.Nc3',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black adds …Nc6 against d4. Castle, ask the bishop with h3, and kick the knight with c4.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'Nc6',
          why: 'Black develops the knight to c6, adding to the pressure on d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: d4 is guarded by the queen and the knight.',
          arrows: ['d1d4', 'f3d4'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and backs up the d5 knight.',
        },
        {
          san: 'h3',
          why: 'Ask the bishop, then c4 kicks the knight.',
          arrows: ['h3g4:r', 'c2c4:b'],
        },
        {
          san: 'Bh5',
          why: 'The bishop stays on h5, still eyeing your f3 knight.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'c4',
          why: 'Kick the knight off d5.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nf6',
          why: 'The knight retreats to f6, where it guards the kingside.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight and cover d5.',
          arrows: ['c3d5'],
        },
      ],
      plan:
        'Be3 and Qb3, hitting b7, then c5 or d5 to gain more space. Black is solid but has little room. Stockfish about +1.3.',
    },
    {
      id: 'wsc-nxd5-nc6-bg4',
      name: '3…Nxd5 4.Nf3 Nc6 5.c4 Nf6 6.Nc3 Bg4 7.d5 Ne5 8.Be2',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black develops the queen\'s knight. c4 kicks the d5 knight, and d5 kicks the other one.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3',
        {
          san: 'Nc6',
          why: 'Black develops and adds pressure to d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'c4',
          why: 'Kick the knight now: d5 can follow against the c6 knight.',
          arrows: ['c4d5:r', 'd4d5:b'],
        },
        {
          san: 'Nf6',
          why: 'The knight goes back to f6.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight to its natural square, covering d5 and e4.',
          arrows: ['c3d5', 'c3e4'],
        },
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight, the main guard of d4.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'd5',
          why: 'Push: the c6 knight has to move, and d4 is no longer a target.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Ne5',
          why: 'The knight jumps to e5, adding to the pressure on f3.',
          arrows: ['e5f3:r'],
        },
        {
          san: 'Be2',
          why: 'Develop and guard f3: if Black swaps there, Bxf3 takes back.',
          arrows: ['e2f3'],
        },
      ],
      plan:
        'Castle next. After …Bxf3 Bxf3 (or …Nxf3+ Qxf3), only your own d5 pawn stands between your bishop or queen and b7: if Black plays …e6, dxe6 opens the diagonal, and b7 can fall. Stockfish about +1.7.',
    },
    {
      id: 'wsc-nxd5-nc6-e6',
      name: '3…Nxd5 4.Nf3 Nc6 5.c4 Nf6 6.Nc3 e6 7.a3',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black plays …e6. a3 stops …Bb4 before you develop the bishop.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3', 'Nc6', 'c4', 'Nf6', 'Nc3',
        {
          san: 'e6',
          why: 'Black opens the f8 bishop, which eyes b4.',
          arrows: ['f8b4'],
        },
        {
          san: 'a3',
          why: 'Stop …Bb4, which would pin your knight and loosen your hold on d5 and e4.',
          arrows: ['a3b4'],
        },
      ],
      plan:
        'Then Be2, Be3 and O-O, or Bf4, Qd2 and Rd1. d4 is well guarded, and d5 can kick the c6 knight when it gains something. Stockfish about +1.1.',
    },
    {
      id: 'wsc-nxd5-nc6-nb6',
      name: '3…Nxd5 4.Nf3 Nc6 5.c4 Nb6 6.d5',
      group: '2…Nf6 — 3…Nxd5',
      story: 'The knight drops back to b6. d5 kicks the other one.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3', 'Nc6', 'c4',
        {
          san: 'Nb6',
          why: 'The knight retreats to b6 and eyes c4.',
          arrows: ['b6c4:r'],
        },
        {
          san: 'd5',
          why: 'Kick the c6 knight; your pawns take the centre.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'Your c4 and d5 pawns take a lot of space. Develop with Nc3, Be3 and Bd3 or Be2, and castle; the black knights have no good squares in the centre. Stockfish about +1.5.',
    },
    {
      id: 'wsc-nxd5-bf5',
      name: '3…Nxd5 4.Nf3 Bf5 5.Bd3 Bxd3 6.Qxd3 e6 7.O-O',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black develops the bishop to f5. Swap it off with Bd3 and castle; c4 comes next.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3',
        {
          san: 'Bf5',
          why: 'Black develops the bishop to f5.',
          arrows: ['f5c2'],
        },
        {
          san: 'Bd3',
          why: 'Offer to swap bishops; Black\'s active bishop goes.',
          arrows: ['d3f5:r'],
        },
        {
          san: 'Bxd3',
          why: 'Black swaps.',
        },
        {
          san: 'Qxd3',
          why: 'Take back with the queen, which is well placed on d3.',
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and supports d5.',
        },
        {
          san: 'O-O',
          why: 'Castle; c4 to kick the knight comes next.',
          arrows: ['c2c4:b'],
        },
      ],
      plan:
        'c4 kicks the knight, then Nc3, Bf4 and Rfe1 or Rad1. Black is solid; your extra space is the edge. Stockfish about +0.7.',
    },
    {
      id: 'wsc-nxd5-g6',
      name: '3…Nxd5 4.Nf3 g6 5.c4 Nb6 6.Nc3 Bg7 7.Be2 O-O 8.O-O Nc6 9.d5 Ne5 10.Nxe5 Bxe5 11.Re1',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black fianchettoes. c4 kicks the knight; when …Nc6 hits d4, d5 kicks that one too.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3',
        {
          san: 'g6',
          why: 'Black prepares …Bg7 to hit d4.',
        },
        {
          san: 'c4',
          why: 'Kick the knight and take space before …Bg7.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'The knight drops to b6, eyeing c4.',
          arrows: ['b6c4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop the knight and guard e4 and d5.',
          arrows: ['c3d5'],
        },
        {
          san: 'Bg7',
          why: 'The bishop goes to g7, aimed at d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Be2',
          why: 'Develop and guard c4; castling comes next.',
          arrows: ['e2c4'],
        },
        {
          san: 'O-O',
          why: 'Black castles short.',
        },
        {
          san: 'O-O',
          why: 'Castle, with d4 guarded by the knight and the queen.',
          arrows: ['f3d4', 'd1d4'],
        },
        {
          san: 'Nc6',
          why: 'Black brings the knight in to hit d4 along with the g7 bishop.',
          arrows: ['c6d4:r', 'g7d4:r'],
        },
        {
          san: 'd5',
          why: 'Push: the knight has to move again.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Ne5',
          why: 'The knight jumps to e5, its only safe central square.',
        },
        {
          san: 'Nxe5',
          why: 'Swap it off: Black\'s best-placed knight goes.',
        },
        {
          san: 'Bxe5',
          why: 'Black takes back with the bishop, which stays on the long diagonal.',
        },
        {
          san: 'Re1',
          why: 'Put the rook on the e-file: once the e2 bishop steps aside, it hits the e5 bishop.',
          arrows: ['e2f1:b'],
        },
      ],
      plan:
        'Bf1 or Bf3 opens the e-file against the e5 bishop, and Bh6 can hit the f8 rook. Your d5 pawn cramps Black, who wants …c6 or …e6 to free the game. Stockfish about +1.3.',
    },
    {
      id: 'wsc-nxd5-e6',
      name: '3…Nxd5 4.Nf3 e6 5.c4',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black plays …e6. Kick the knight with c4, then Nc3, Bd3 and castle.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3',
        {
          san: 'e6',
          why: 'Black backs up the d5 knight and opens the f8 bishop.',
          arrows: ['e6d5'],
        },
        {
          san: 'c4',
          why: 'Kick the knight and take space.',
          arrows: ['c4d5:r'],
        },
      ],
      plan:
        'After …Nf6 or …Nb6, play Nc3, Bd3 and O-O. Against …Bb4+, block with Bd2 and offer a swap of bishops. Black’s best break is …c5 against d4. Stockfish about +0.9.',
    },
    {
      id: 'wsc-nxd5-c6',
      name: '3…Nxd5 4.Nf3 c6 5.c4',
      group: '2…Nf6 — 3…Nxd5',
      story: 'Black plays …c6. Kick the knight with c4 and develop.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Nxd5', 'Nf3',
        {
          san: 'c6',
          why: 'Black backs up the knight with the c-pawn.',
          arrows: ['c6d5'],
        },
        {
          san: 'c4',
          why: 'Kick the knight and gain space.',
          arrows: ['c4d5:r'],
        },
      ],
      plan:
        'After …Nf6 or …Nb6, play Nc3, then Be2 or Bd3 and castle. If …Bf5 ignores the attack, cxd5 wins the knight. Stockfish about +1.1.',
    },

    // ─────────────────────────────── 2...Nf6 3.d4 Bg4: the Portuguese
    {
      id: 'wsc-port-main',
      name: '3…Bg4 4.Bb5+ Nbd7 5.Be2 Bxe2 6.Qxe2 Nxd5 7.c4 N5f6 8.Nf3 e6 9.O-O Be7 10.Nc3 O-O 11.Bf4',
      group: '2…Nf6 — 3…Bg4, the Portuguese',
      story: 'Black hits your queen and leaves d5 for later. Check first with Bb5+: a knight that blocks on d7 is in the way of the queen\'s path to d5. Then Be2 swaps bishops, and c4 kicks the knight that takes back.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4',
        {
          san: 'Bg4',
          why: 'The Portuguese: Black hits your queen and leaves the d5 pawn for later.',
          arrows: ['g4d1:r'],
        },
        {
          san: 'Bb5+',
          why: 'Check first: if Black blocks on d7, that piece is in the way of the queen on the d-file.',
          arrows: ['b5e8:r'],
          detail:
            '4.Be2 at once lets Black swap and take back on d5 with the queen, which then stands well. After 4.Bb5+ Nbd7 5.Be2 Bxe2 6.Qxe2, the d7 knight is in the way of the queen, so Black has to take back on d5 with the other knight, and c4 kicks it. Stockfish rates 4.Bb5+ well above 4.Be2 (about +0.8 against +0.3).',
          avoid: [
            {
              san: 'Be2',
              why: '4.Be2?! Bxe2 5.Qxe2 Qxd5 gets Black\'s queen out with gain: it hits d4, a2 and g2. Stockfish about +0.3 against +0.8.',
            },
          ],
        },
        {
          san: 'Nbd7',
          why: 'Black blocks with the knight, the usual answer.',
        },
        {
          san: 'Be2',
          why: 'Drop back to e2: the bishop shields your queen and offers a swap.',
          arrows: ['e2g4'],
        },
        {
          san: 'Bxe2',
          why: 'Black swaps bishops.',
        },
        {
          san: 'Qxe2',
          why: 'Take back with the queen; the d7 knight blocks Black\'s queen from d5.',
          arrows: ['d7:y', 'd5:b'],
        },
        {
          san: 'Nxd5',
          why: 'Black wins the pawn back with the f6 knight.',
        },
        {
          san: 'c4',
          why: 'Kick the knight and take the centre.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'N5f6',
          why: 'The knight drops back to f6.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight and get ready to castle.',
          arrows: ['e1g1:b'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop\'s diagonal.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe and the rooks can come to the centre.',
        },
        {
          san: 'Be7',
          why: 'Black puts the bishop on e7 so the king can castle.',
        },
        {
          san: 'Nc3',
          why: 'Develop the last knight, covering d5 and e4.',
          arrows: ['c3d5', 'c3e4'],
        },
        {
          san: 'O-O',
          why: 'Black castles, keeping the king safe.',
        },
        {
          san: 'Bf4',
          why: 'Develop the bishop to f4, where it eyes c7.',
          arrows: ['f4c7'],
        },
      ],
      plan:
        'Rad1 and Rfe1, with d5 or Ne5 when it helps. Black is solid but cramped: the d7 knight has no good square, and your c4 and d4 pawns control the centre. Stockfish about +0.5.',
    },
    {
      id: 'wsc-port-n5b6',
      name: '3…Bg4 4.Bb5+ Nbd7 5.Be2 Bxe2 6.Qxe2 Nxd5 7.c4 N5b6 8.Nf3',
      group: '2…Nf6 — 3…Bg4, the Portuguese',
      story: 'The knight drops back to b6, eyeing c4. Develop with Nf3 and castle; c4 is safe.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Bg4', 'Bb5+', 'Nbd7', 'Be2', 'Bxe2', 'Qxe2', 'Nxd5', 'c4',
        {
          san: 'N5b6',
          why: 'The knight retreats to b6 and hits c4.',
          arrows: ['b6c4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and castle next; the queen guards c4.',
          arrows: ['e2c4'],
        },
      ],
      plan:
        'Nc3, O-O and Bf4 or Bg5; c5 can kick the b6 knight again. Black’s d7 knight has no good square. Stockfish about +1.0.',
    },
    {
      id: 'wsc-port-c6-nxc6',
      name: '3…Bg4 4.Bb5+ c6 5.dxc6 Nxc6 6.Nf3',
      group: '2…Nf6 — 3…Bg4, the Portuguese',
      story: 'Black blocks with a pawn and gives it up. Take it: you are a pawn up.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Bg4', 'Bb5+',
        {
          san: 'c6',
          why: 'Black blocks with the c-pawn and offers it.',
        },
        {
          san: 'dxc6',
          why: 'Take the pawn; if …Bxd1, c7+ is a discovered check that wins the queen back with interest.',
          arrows: ['c6c7:b', 'd8:r'],
          detail: 'After 5…Bxd1?, 6.c7+ uncovers check from the b5 bishop and hits the d8 queen: …Nc6 cxd8=Q+ Rxd8 Kxd1 leaves you a piece up. 6.cxb7+? Nbd7 7.bxa8=Q Qxa8 only wins a rook for your queen.'
        },
        {
          san: 'Nxc6',
          why: 'Black takes back with the knight and develops.',
        },
        {
          san: 'Nf3',
          why: 'Block the g4 bishop\'s attack on your queen with a developing move.',
          arrows: ['f3d4'],
          detail: '6.Bxc6+ bxc6 7.Nf3 is a touch stronger, but it gives up your good bishop; Nf3 keeps it simple (Stockfish about +0.7 against +0.8).'
        },
      ],
      plan:
        'You are a pawn up. Castle, play c3 to guard d4 and h3 to ask the g4 bishop. If …Qb6 hits d4 and the b5 bishop, Bxc6+ Qxc6 settles both. Stockfish about +0.9.',
    },
    {
      id: 'wsc-port-c6-bxc6',
      name: '3…Bg4 4.Bb5+ c6 5.dxc6 bxc6 6.Be2',
      group: '2…Nf6 — 3…Bg4, the Portuguese',
      story: 'Black takes back with the b-pawn, hitting your bishop. Be2 shields the queen, and you stay a pawn up.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Bg4', 'Bb5+', 'c6', 'dxc6',
        {
          san: 'bxc6',
          why: 'Black takes back with the b-pawn and hits your bishop.',
          arrows: ['c6b5:r'],
        },
        {
          san: 'Be2',
          why: 'Drop back to e2, which also shields your queen from the g4 bishop.',
          arrows: ['e2g4'],
        },
      ],
      plan:
        'After …Bxe2, take back with the knight and castle; c4 and Nbc3 follow. You are a pawn up, and Black’s c6 pawn is weak. Stockfish about +1.9.',
    },
    {
      id: 'wsc-port-bd7',
      name: '3…Bg4 4.Bb5+ Bd7 5.Bxd7+ Qxd7 6.c4',
      group: '2…Nf6 — 3…Bg4, the Portuguese',
      story: 'Black blocks the check with the bishop. Swap it off, and c4 keeps the extra pawn for now.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Bg4', 'Bb5+',
        {
          san: 'Bd7',
          why: 'Black blocks the check with the bishop.',
        },
        {
          san: 'Bxd7+',
          why: 'Swap bishops: Black has to take back, and d5 is still yours.',
        },
        {
          san: 'Qxd7',
          why: 'Black takes back with the queen, which eyes d5.',
          arrows: ['d7d5:r'],
        },
        {
          san: 'c4',
          why: 'Guard the d5 pawn: Black has to spend …c6 or …e6 to win it back, and falls behind in development.',
          arrows: ['c4d5'],
        },
      ],
      plan:
        'Black wants …c6 or …e6 to win the pawn back. After …c6, Nf3: if …cxd5, Ne5 hits the queen, and Black regains the pawn but falls behind in development. After …e6 dxe6 Qxe6+, Qe2 blocks and you are still a pawn up. Stockfish about +1.0.',
    },

    // ─────────────────────────────── 2...Nf6: other 3rd moves
    {
      id: 'wsc-nf6-qxd5-qa5',
      name: '3…Qxd5 4.Nc3 Qa5 5.Nf3: the main line',
      group: '2…Nf6 — other 3rd moves',
      story: 'Black takes back with the queen after all. Nc3 hits it, and the game joins the 2…Qxd5 lines.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4',
        {
          san: 'Qxd5',
          why: 'Black takes back with the queen instead of the knight.',
        },
        {
          san: 'Nc3',
          why: 'Hit the queen, as against 2…Qxd5.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Qa5',
          why: 'The queen goes to a5: this is the main line with 3…Qa5 4.d4 Nf6.',
        },
        'Nf3',
      ],
      plan: 'The same position as 2…Qxd5 3.Nc3 Qa5 4.d4 Nf6 5.Nf3: see those lines.',
    },
    {
      id: 'wsc-nf6-qxd5-qd8',
      name: '3…Qxd5 4.Nc3 Qd8 5.Nf3',
      group: '2…Nf6 — other 3rd moves',
      story: 'The queen goes back to d8. Nf3 brings you into the 3…Qd8 lines.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Qxd5', 'Nc3',
        {
          san: 'Qd8',
          why: 'The queen goes home: this is 3…Qd8 4.d4 Nf6.',
        },
        'Nf3',
      ],
      plan: 'The same position as 2…Qxd5 3.Nc3 Qd8 4.d4 Nf6 5.Nf3: see those lines.',
    },
    {
      id: 'wsc-nf6-qxd5-qd6',
      name: '3…Qxd5 4.Nc3 Qd6 5.Nf3',
      group: '2…Nf6 — other 3rd moves',
      story: 'The queen goes to d6. Nf3 brings you into the 3…Qd6 lines.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4', 'Qxd5', 'Nc3',
        {
          san: 'Qd6',
          why: 'The queen drops to d6: this is 3…Qd6 4.d4 Nf6.',
        },
        'Nf3',
      ],
      plan: 'The same position as 2…Qxd5 3.Nc3 Qd6 4.d4 Nf6 5.Nf3: see those lines.',
    },
    {
      id: 'wsc-nf6-3c6',
      name: '3…c6 4.dxc6 Nxc6 5.Nf3 Bg4 6.Be2',
      group: '2…Nf6 — other 3rd moves',
      story: 'Black offers a pawn for development. Take it, develop, and watch the d4 pawn.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4',
        {
          san: 'c6',
          why: 'Black hits the d5 pawn with the c-pawn, ready to give it up for development.',
        },
        {
          san: 'dxc6',
          why: 'Take it: Black has to show that the development is worth a pawn.',
        },
        {
          san: 'Nxc6',
          why: 'Black takes back and hits d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and protect d4.',
          arrows: ['f3d4'],
        },
        {
          san: 'Bg4',
          why: 'Black pins the knight, which is d4\'s main guard.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Break the pin; if Black later grabs d4, Bxb7 can take a pawn back.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'You are a pawn up. Castle and play c3 to hold d4. If …Bxf3 Bxf3 Nxd4, Bxb7 takes the b7 pawn and you stay a pawn up. Stockfish about +1.0.',
    },
    {
      id: 'wsc-nf6-3e6',
      name: '3…e6 4.dxe6 Bxe6 5.Nf3',
      group: '2…Nf6 — other 3rd moves',
      story: 'Black offers a pawn to open lines. Take it and develop.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4',
        {
          san: 'e6',
          why: 'Black hits d5 with the e-pawn, giving it up to open the f8 bishop.',
        },
        {
          san: 'dxe6',
          why: 'Take the pawn: you are a pawn up.',
        },
        {
          san: 'Bxe6',
          why: 'Black takes back with the bishop, developing.',
        },
        {
          san: 'Nf3',
          why: 'Develop and cover d4 and e5.',
          arrows: ['f3d4', 'f3e5'],
        },
      ],
      plan:
        'You are a pawn up. Be2 or Bd3 and castle, then c4. If …c5, Bb5+ and castling keep your king safe while d4 holds. Stockfish about +1.2.',
    },
    {
      id: 'wsc-nf6-3bf5',
      name: '3…Bf5 4.c4',
      group: '2…Nf6 — other 3rd moves',
      story: 'Black develops instead of taking back. c4 keeps the extra pawn.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4',
        {
          san: 'Bf5',
          why: 'Black develops the bishop and leaves d5 for later.',
          arrows: ['f5c2'],
        },
        {
          san: 'c4',
          why: 'Hold on to the pawn: Black has no quick way to win it back.',
          arrows: ['c4d5'],
        },
      ],
      plan:
        'Nc3, Nf3 and Be2 or Bd3, keeping the extra pawn. If …e6, dxe6 fxe6 leaves Black with an isolated e-pawn; if …c6, Nc3 keeps d5 covered. Stockfish about +1.2.',
    },
    {
      id: 'wsc-nf6-3g6',
      name: '3…g6 4.c4',
      group: '2…Nf6 — other 3rd moves',
      story: 'Black fianchettoes instead of taking back. c4 keeps the extra pawn.',
      moves: [
        'e4', 'd5', 'exd5', 'Nf6', 'd4',
        {
          san: 'g6',
          why: 'Black prepares …Bg7 and leaves d5 for later.',
        },
        {
          san: 'c4',
          why: 'Guard the d5 pawn: Black has spent a move on …g6 instead of winning it back.',
          arrows: ['c4d5'],
        },
      ],
      plan:
        'Nc3, Nf3 and Be2, keeping the extra pawn. If Black plays …c6 later, dxc6 keeps you a pawn up. Stockfish about +1.5.',
    },

    // ─────────────────────────────── 2...c6 and 2...e6
    {
      id: 'wsc-bk-e5',
      name: '2…c6 3.dxc6 Nxc6 4.Nf3 e5 5.Nc3 Nf6 6.Bb5',
      group: 'Other 2nd moves',
      story: 'Black offers a pawn for quick development. Take it, develop both knights, and pin the c6 knight with Bb5.',
      moves: [
        'e4', 'd5', 'exd5',
        {
          san: 'c6',
          why: 'Black offers a pawn: after dxc6, the knight and bishops come out quickly.',
        },
        {
          san: 'dxc6',
          why: 'Take the pawn: Black gets some development, but not enough for it.',
        },
        {
          san: 'Nxc6',
          why: 'Black takes back on c6 with the knight.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, keeping an eye on d4 and e5.',
          arrows: ['f3d4', 'f3e5'],
        },
        {
          san: 'e5',
          why: 'Black takes the centre with the e-pawn.',
        },
        {
          san: 'Nc3',
          why: 'Develop the other knight and cover d5.',
          arrows: ['c3d5'],
        },
        {
          san: 'Nf6',
          why: 'Black develops the king\'s knight, eyeing e4 and d5.',
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight, which guards e5.',
          arrows: ['b5c6:r', 'f3e5:r'],
        },
      ],
      plan:
        'Black’s best is …Bd6, holding e5. Castle next and play d4 when it opens the centre: you are a pawn up, and Black’s play rests on the lead in development. Stockfish about +0.9.',
    },
    {
      id: 'wsc-bk-nf6',
      name: '2…c6 3.dxc6 Nxc6 4.Nf3 Nf6 5.Bb5',
      group: 'Other 2nd moves',
      story: 'Black develops the king\'s knight first. Pin the c6 knight with Bb5 and castle: you are a pawn up.',
      moves: [
        'e4', 'd5', 'exd5', 'c6', 'dxc6', 'Nxc6', 'Nf3',
        {
          san: 'Nf6',
          why: 'Black develops the knight to f6 before deciding about …e5.',
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight and get ready to castle.',
          arrows: ['b5c6:r', 'e1g1:b'],
          detail: '5.Nc3 is natural too, but Bb5 is stronger here (Stockfish about +1.2 against +0.8).',
        },
      ],
      plan:
        'Castle, then d4 or Re1. Against …Qb6, Ba4 keeps the pin; against …Bg4, h3 asks the bishop. Stockfish about +1.2.',
    },
    {
      id: 'wsc-bk-bg4',
      name: '2…c6 3.dxc6 Nxc6 4.Nf3 Bg4 5.Be2',
      group: 'Other 2nd moves',
      story: 'Black pins the knight. Break the pin with Be2 and castle: you are a pawn up.',
      moves: [
        'e4', 'd5', 'exd5', 'c6', 'dxc6', 'Nxc6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the knight to win time for development.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Unpin with the bishop and get ready to castle.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'h3, c3 and d4, then castle: a pawn up with a solid centre. Stockfish about +1.6.',
    },
    {
      id: 'wsc-bk-e5-cxb7',
      name: '2…c6 3.dxc6 e5 4.cxb7 Bxb7 5.Nf3',
      group: 'Other 2nd moves',
      story: 'Black offers a second pawn. Take it: you are two pawns up, and Nf3 hits e5 and covers g2.',
      moves: [
        'e4', 'd5', 'exd5', 'c6', 'dxc6',
        {
          san: 'e5',
          why: 'Black offers a second pawn rather than take back.',
        },
        {
          san: 'cxb7',
          why: 'Take another pawn: the one on c6 would be lost anyway.',
        },
        {
          san: 'Bxb7',
          why: 'Black takes back, and the bishop rakes the long diagonal.',
          arrows: ['b7g2:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop, hit e5, and block the bishop\'s path to g2.',
          arrows: ['f3e5:r'],
        },
      ],
      plan:
        'Nc3, Bc4 or Be2, and castle; d3 keeps the b7 bishop off e4. You are two pawns up: give one back if it gets your pieces out safely. Stockfish about +2.4.',
    },
    {
      id: 'wsc-bk-nf6-cxb7',
      name: '2…c6 3.dxc6 Nf6 4.cxb7 Bxb7 5.Nf3',
      group: 'Other 2nd moves',
      story: 'Black develops instead of taking back. Take on b7 too: you are two pawns up.',
      moves: [
        'e4', 'd5', 'exd5', 'c6', 'dxc6',
        {
          san: 'Nf6',
          why: 'Black develops and leaves the c6 pawn alone.',
        },
        {
          san: 'cxb7',
          why: 'Take a second pawn while it is there.',
        },
        {
          san: 'Bxb7',
          why: 'Black takes back on b7, and the bishop rakes the long diagonal.',
          arrows: ['b7g2:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and block the long diagonal.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'Bb5, d4 and Qe2, then castle. You are two pawns up; watch the b7 bishop and keep your king out of its diagonal. Stockfish about +2.8.',
    },
    {
      id: 'wsc-2e6',
      name: '2…e6 3.dxe6 Bxe6 4.Nf3 Nf6 5.d4',
      group: 'Other 2nd moves',
      story: 'Black offers a pawn for development. Take it, develop, and take the centre with d4.',
      moves: [
        'e4', 'd5', 'exd5',
        {
          san: 'e6',
          why: 'Black offers a pawn, hoping to open lines for the pieces.',
        },
        {
          san: 'dxe6',
          why: 'Take the pawn: Black has to prove there is enough play for it.',
        },
        {
          san: 'Bxe6',
          why: 'Black takes back and develops the bishop.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight towards the centre.',
          arrows: ['f3d4'],
        },
        {
          san: 'Nf6',
          why: 'Black brings the knight out and eyes e4.',
        },
        {
          san: 'd4',
          why: 'Take the centre: you are a pawn up and want space as well.',
          arrows: ['d4c5', 'd4e5'],
        },
      ],
      plan:
        'This is the same position as 2…Nf6 3.d4 e6 4.dxe6 Bxe6 5.Nf3. Bd3 or Be2 and castle, then c4; against …c5, Bb5+ and castling. You stay a pawn up. Stockfish about +1.2.',
    },
  ],
};
