import type { Repertoire } from './types';
import { scotchMeta } from './scotch.meta';
import { steinitzA6, steinitzA6Plan, steinitzBd7, steinitzBd7Plan, steinitzExd4, steinitzExd4Plan } from './steinitz';
import { whiteTrunk } from './trunks';

export const scotchRepertoire: Repertoire = {
  ...scotchMeta,
  intro:
    'You open the centre straight away with 4.d4. After …exd4 Nxd4 you usually swap on c6, then Bd3, O-O and Bg5. ' +
    'The position is open and your pieces come out fast. Several natural-looking Black moves lose material to Qg4 or dxe5 tricks.',
  principles: [
    {
      title: 'Open the centre at once',
      body: '4.d4 challenges e5 before Black is ready. Almost every Black reply gives up the centre with …exd4, and your knight takes back on d4.',
    },
    {
      title: 'Nxc6, then Bd3, O-O, Bg5',
      body: 'Against …Bb4 you trade on c6, guard e4 with Bd3, castle and pin with Bg5. The same four moves work against …Bc5 too.',
    },
    {
      title: 'Qg4 hits g7 and loose knights',
      body: 'Whenever Black\'s king\'s knight leaves f6 (…Nxe4, or kicked by e5), g7 is undefended. Qg4 attacks g7 and often a knight at the same time.',
    },
    {
      title: 'Punish …Nxd4 by centralising',
      body: 'If Black swaps knights on d4, recapture with the queen. It can\'t easily be kicked, and you castle queenside with a big lead in development.',
    },
    {
      title: 'After Qxd4, e5! against anything slow',
      body: 'Once the queen is on d4, Black must play …d6. Against …b6, …Be7 or similar, e5 kicks the f6 knight and it has no good square. That\'s worth +4 or more.',
    },
    {
      title: 'The bishop pair after …Bxc3',
      body: 'When Black gives up the b4 bishop for your knight, you have two bishops. Keep the position open and trade queens if that helps; bishops shine in endings.',
    },
  ],
  lines: [
    // ─────────────────────────────── 4...exd4 5.Nxd4 Bb4: main line
    {
      id: 'ws-main',
      name: 'Main line: 5…Bb4',
      group: '4…exd4 5.Nxd4 Bb4',
      story:
        'Black pins your c3 knight. You swap on c6, guard e4 with Bd3, and after …d5 exd5 cxd5 you castle and pin with Bg5, then bring the queen to f3.',
      moves: [
        ...scotchMeta.trunk,
        {
          san: 'd4',
          why: 'The Scotch Four Knights: open the centre before Black is ready.',
          arrows: ['d4e5:r'],
          detail: 'If Black ignores it, dxe5 kicks the f6 knight. Nearly everyone takes: 4…exd4.',
        },
        {
          san: 'exd4',
          why: 'Black takes, giving up the centre pawn.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture with the knight, so it sits in the centre.',
          arrows: ['d4c6', 'd4f5'],
        },
        {
          san: 'Bb4',
          why: 'Black pins your c3 knight and threatens …Nxe4.',
          arrows: ['b4c3:r', 'c3e4:y', 'f6e4:r'],
        },
        {
          san: 'Nxc6',
          why: 'Swap knights first, so Black can\'t use …Nxd4 or …Nxe4 tricks.',
          detail: 'Black usually recaptures toward the centre with …bxc6, which gives Black a …d5 break but leaves the c-pawns a little weak.',
        },
        {
          san: 'bxc6',
          why: 'Black recaptures toward the centre, supporting …d5.',
          arrows: ['c6d5'],
        },
        {
          san: 'Bd3',
          why: 'Guard e4 again, so the pin on c3 doesn\'t cost a pawn.',
          arrows: ['d3e4'],
        },
        {
          san: 'd5',
          why: 'Black claims the centre and opens the c8 bishop.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take, so Black can\'t push …d4 or …dxe4 with tempo.',
        },
        {
          san: 'cxd5',
          why: 'Black recaptures with a pawn and gets a solid d5 pawn.',
        },
        {
          san: 'O-O',
          why: 'Castle before doing anything else. The c3 knight is pinned only to the king, so castling ends the pin.',
        },
        {
          san: 'O-O',
          why: 'Black castles too.',
        },
        {
          san: 'Bg5',
          why: 'Pin the f6 knight, the defender of d5 and of Black\'s king.',
          arrows: ['g5f6:r', 'f6d5:y'],
        },
        {
          san: 'c6',
          why: 'Black reinforces d5.',
        },
        {
          san: 'Qf3',
          why: 'Add pressure on f6 and d5, and connect your rooks.',
          arrows: ['f3f6:r', 'a1e1:b'],
          detail: 'Stockfish\'s top choice. If Black plays …h6, Bxf6 Qxf6 Qxf6 gxf6 leaves Black with broken kingside pawns in an ending.',
        },
      ],
      plan:
        'Bring a rook to e1, then Ne2–d4 or Na4–c5 to hit the c6/d5 pawns. Black\'s pieces are active, so this is an equal, strategic game. Your targets are the c6 pawn and the dark squares around Black\'s king.',
    },
    {
      id: 'ws-7oo',
      name: 'Main line: 7…O-O',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black castles before …d5. You castle too, and after …d5 exd5 cxd5 you are back in the main line: Bg5 and Qf3.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3',
        {
          san: 'O-O',
          why: 'Black castles first and keeps …d5 in reserve.',
        },
        {
          san: 'O-O',
          why: 'Castle too. That breaks the pin on your c3 knight.',
        },
        {
          san: 'd5',
          why: 'Black strikes in the centre.',
        },
        {
          san: 'exd5',
          why: 'Take, the same as in the main line.',
        },
        {
          san: 'cxd5',
          why: 'Black recaptures. This is the main-line position again.',
        },
        'Bg5', 'c6', 'Qf3',
      ],
      plan: 'This is the same position as the main line: rook to e1, then target c6 and d5 with your knight and queen.',
    },
    {
      id: 'ws-7oo-re8',
      name: 'Main line: 7…O-O 8.O-O Re8',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black castles and puts a rook on e8 against e4. Pin the f6 knight with Bg5: it is the e4 attacker.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'O-O', 'O-O',
        {
          san: 'Re8',
          why: 'Black lines up a rook against e4.',
          arrows: ['e8e4:r'],
        },
        {
          san: 'Bg5',
          why: 'Pin the f6 knight, one of the pieces attacking e4.',
          arrows: ['g5f6:r', 'f6e4:y'],
        },
      ],
      plan: 'Follow up with Re1 or Qf3, and meet …h6 with Bh4. e4 is well guarded by the d3 bishop and c3 knight. Stockfish about +0.4.',
    },
    {
      id: 'ws-8oo',
      name: 'Main line: 8…O-O',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'After exd5, Black castles instead of recapturing. You castle too, and after …cxd5 it is the main line again.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5',
        {
          san: 'O-O',
          why: 'Black castles first and takes on d5 later.',
        },
        {
          san: 'O-O',
          why: 'Castle too. Don\'t grab with dxc6: it opens the e-file toward your king.',
          avoid: [{ san: 'dxc6', why: 'Greedy. After …Re8+ your king is stuck in the centre, and Stockfish rates it equal at best.' }],
        },
        'cxd5', 'Bg5', 'c6', 'Qf3',
      ],
      plan: 'The same as the main line: rook to e1, then target c6 and d5.',
    },
    {
      id: 'ws-dxc6',
      name: '6…dxc6: early queen trade',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black recaptures with the d-pawn. You trade queens with check, unpin with Bd2, and castle queenside with the d-file open.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6',
        {
          san: 'dxc6',
          why: 'Black recaptures away from the centre, opening the d-file for the queen.',
          arrows: ['d8d1:r'],
        },
        {
          san: 'Qxd8+',
          why: 'Trade queens with check, so Black\'s king loses the right to castle.',
        },
        {
          san: 'Kxd8',
          why: 'Black takes back with the king.',
        },
        {
          san: 'Bd2',
          why: 'Break the pin on c3 and prepare O-O-O, lining up on the d-file against the king.',
          arrows: ['e1c1:b', 'd1d8:y'],
        },
      ],
      plan: 'Castle queenside, put the rook on d1 facing Black\'s king, and play f3 to hold e4. You have the better pawn structure (4 v 3 on the kingside), so endgames favour you.',
    },
    {
      id: 'ws-bxc3',
      name: '6…Bxc3+: bishop pair',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black trades bishop for knight before recapturing. You take back towards the centre and get the bishop pair.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6',
        {
          san: 'Bxc3+',
          why: 'Black inserts a check, giving up the bishop to double your pawns.',
        },
        {
          san: 'bxc3',
          why: 'Recapture. Your c6 knight is still attacked, but so is Black\'s.',
        },
        {
          san: 'bxc6',
          why: 'Black takes back the knight.',
        },
        {
          san: 'Bd3',
          why: 'Guard e4 and castle next. You have both bishops.',
          arrows: ['d3e4', 'c1a3:b'],
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
        {
          san: 'O-O',
          why: 'Castle too. This is also the position after 7…O-O 8.O-O Bxc3 9.bxc3.',
        },
      ],
      plan: 'Against …Re8, Re1 keeps e4 solid; against …d5, e5 kicks the f6 knight. Then Bg5 or Ba3 and f4. Open the position: two bishops beat bishop and knight in open play.',
    },

    {
      id: 'ws-bxc3-7',
      name: '7…Bxc3+ 8.bxc3',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black swaps the bishop for your knight after Bd3. Take back toward the centre: it is the 6…Bxc3+ position by another move order.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3',
        {
          san: 'Bxc3+',
          why: 'Black gives up the bishop for your knight with check.',
        },
        {
          san: 'bxc3',
          why: 'Take back toward the centre and keep both bishops.',
          arrows: ['c1a3:b', 'd3e4'],
          detail: 'This is the same position as 6…Bxc3+ 7.bxc3 bxc6 8.Bd3.',
        },
      ],
      plan: 'Castle next: after …O-O O-O it is the 6…Bxc3+ line, where Re1 meets …Re8 and e5 meets …d5. Your bishops are the long-term trump. Stockfish about +0.4.',
    },
    {
      id: 'ws-bxc3-dxc6',
      name: '6…Bxc3+ 7.bxc3 dxc6',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black gives up the bishop and then recaptures with the d-pawn. Trade queens with check, then hold e4 with f3: your bishops will rule the ending.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'Bxc3+', 'bxc3',
        {
          san: 'dxc6',
          why: 'Black recaptures with the d-pawn, opening the d-file.',
          arrows: ['d8d1:r'],
        },
        {
          san: 'Qxd8+',
          why: 'Trade queens with check, so Black\'s king can\'t castle.',
        },
        {
          san: 'Kxd8',
          why: 'Black takes back with the king.',
        },
        {
          san: 'f3',
          why: 'Guard e4 with a pawn, so your bishops are free to go where they like.',
          arrows: ['f3e4', 'c1a3:b'],
        },
      ],
      plan: 'Be3 or Ba3, Kf2 and a rook to d1; a4 and g4 gain space on both wings. You have the bishop pair against bishop and knight in an open ending. Stockfish about +0.9.',
    },
    {
      id: 'ws-7h6',
      name: '7…h6 8.e5',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black spends a move on …h6. Kick the f6 knight with e5 at once: after …Nd5, Qg4 hits g7 and the b4 bishop together.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3',
        {
          san: 'h6',
          why: 'Black stops Bg5, but it is a slow move.',
        },
        {
          san: 'e5',
          why: 'Kick the f6 knight while Black is behind in development.',
          arrows: ['e5f6:r'],
        },
      ],
      plan: 'After …Nd5, Qg4 attacks g7 and the b4 bishop at once; Black has to give ground with …Bf8 or …Kf8, and you castle with a big lead. Stockfish about +2.4.',
    },
    {
      id: 'ws-7oo-h6',
      name: '7…O-O 8.O-O h6 9.e5',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black castles, then plays …h6. With Black\'s king on g8, e5 is even stronger: the knight has to move, and Qh5 targets h6.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'O-O', 'O-O',
        {
          san: 'h6',
          why: 'Black stops Bg5, but leaves h6 a target.',
          arrows: ['h6:y'],
        },
        {
          san: 'e5',
          why: 'Kick the f6 knight, a key defender of Black\'s king.',
          arrows: ['e5f6:r'],
        },
      ],
      plan: 'After …Bxc3 bxc3 Nd5, Qh5 eyes h6, where Bxh6 can crack open the king. After …Nd5 at once, Nxd5 cxd5 and Qg4 or Qh5. Either way Black\'s king is short of defenders (Stockfish about +1.6).',
    },
    {
      id: 'ws-7d6',
      name: '7…d6 8.O-O O-O 9.Bg5',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black guards e5\'s old square with …d6 instead of striking with …d5. Castle and pin with Bg5: e5 is your break later.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3',
        {
          san: 'd6',
          why: 'Black plays …d6 instead of …d5, keeping the centre closed.',
        },
        {
          san: 'O-O',
          why: 'Castle: that ends the pin on your c3 knight.',
        },
        {
          san: 'O-O',
          why: 'Black castles too.',
        },
        {
          san: 'Bg5',
          why: 'Pin the f6 knight, Black\'s best kingside defender.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
      ],
      plan: 'This is the same position as 7…O-O 8.O-O d6 9.Bg5. Meet …h6 with Bh4, and play f4 and e5 or Qf3 and Rae1. Stockfish about +0.5.',
    },
    {
      id: 'ws-7oo-d6',
      name: '7…O-O 8.O-O d6 9.Bg5 h6 10.Bh4',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black castles and plays …d6. Pin with Bg5, keep the pin with Bh4, and break with e5 later.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'O-O', 'O-O',
        {
          san: 'd6',
          why: 'Black keeps the centre closed with …d6.',
        },
        'Bg5',
        {
          san: 'h6',
          why: 'Black asks the bishop.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'Keep the pin.',
          arrows: ['h4f6:r'],
        },
      ],
      plan: 'If …g5, drop back to g3, then Re1 and e5 to open lines at Black\'s loosened king. Otherwise f4 and e5, or Qf3 and Rae1. Black\'s c-pawns are weak in the long run. Stockfish about +0.5.',
    },
    {
      id: 'ws-7qe7',
      name: '7…Qe7 8.O-O',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black puts the queen on e7 against e4. Castle: that ends the pin on c3, and e4 is guarded by both the bishop and the knight.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3',
        {
          san: 'Qe7',
          why: 'Black lines up the queen against e4.',
          arrows: ['e7e4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: the c3 knight is no longer pinned, so e4 is guarded twice.',
          arrows: ['c3e4', 'd3e4'],
        },
      ],
      plan: 'After …O-O, Bg5 pins the f6 knight to the queen on e7; after …Bxc3, bxc3 gives you the bishop pair. Then Re1, Qf3 or f4. Stockfish about +0.5.',
    },
    {
      id: 'ws-7oo-bxc3',
      name: '7…O-O 8.O-O Bxc3 9.bxc3 Re8 10.Re1',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black castles and then gives up the bishop for your knight. Recapture with the b-pawn, and meet …Re8 with Re1: e4 stays solid and the bishops are yours.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'O-O', 'O-O',
        {
          san: 'Bxc3',
          why: 'Black gives up the bishop for your knight.',
        },
        {
          san: 'bxc3',
          why: 'Recapture: you have the bishop pair.',
          arrows: ['c1a3:b'],
          detail: 'This is the same position as 6…Bxc3+ 7.bxc3 bxc6 8.Bd3 O-O 9.O-O.',
        },
        {
          san: 'Re8',
          why: 'Black puts the rook opposite e4.',
          arrows: ['e8e4:r'],
        },
        {
          san: 'Re1',
          why: 'Back up e4 with your own rook.',
          arrows: ['e1e4'],
        },
      ],
      plan: 'After …d5, e5 kicks the f6 knight and f4 backs up the pawn. Bg5 or Ba3 and Qf3 bring the rest in. Your bishops and space give you a small, lasting edge (Stockfish about +0.4).',
    },
    {
      id: 'ws-7oo-bxc3-d5',
      name: '7…O-O 8.O-O Bxc3 9.bxc3 d5 10.e5',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'After the swap on c3, Black strikes with …d5. Push past with e5: the f6 knight has to move and your pawn cramps Black\'s kingside.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'O-O', 'O-O', 'Bxc3', 'bxc3',
        {
          san: 'd5',
          why: 'Black strikes at e4.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push past, kicking the f6 knight away from Black\'s king.',
          arrows: ['e5f6:r'],
          avoid: [
            {
              san: 'exd5',
              why: 'It frees Black\'s game: after …cxd5 the position is close to level (Stockfish +0.3, against +1.0 for e5).',
            },
          ],
        },
      ],
      plan: 'After …Ne4, f3 sends the knight on a long trip: …Nxc3 Qe1 Na4, and it is far from the kingside. After …Nd7, Ba3 and f4; after …Ng4, f4 and h3 hunt the knight. Stockfish about +0.8.',
    },
    {
      id: 'ws-7oo-bxc3-d6',
      name: '7…O-O 8.O-O Bxc3 9.bxc3 d6 10.Bg5',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'After the swap on c3, Black plays the quiet …d6. Pin the f6 knight with Bg5, then f4 and e5.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'O-O', 'O-O', 'Bxc3', 'bxc3',
        {
          san: 'd6',
          why: 'Black keeps the centre closed.',
        },
        {
          san: 'Bg5',
          why: 'Pin the f6 knight, a key defender of Black\'s king.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
      ],
      plan: 'f4 and e5 open lines at Black\'s king; Qe2 or Qf3 and Rae1 bring more pieces. Black\'s doubled c-pawns are a target later. Stockfish about +1.',
    },
    {
      id: 'ws-main-bg4',
      name: 'Main line: 9…Bg4 10.Be2',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'In the main line, Black attacks your queen with …Bg4 instead of recapturing on d5. Offer a trade with Be2, then win time on the d5 pawn.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'O-O', 'O-O',
        {
          san: 'Bg4',
          why: 'Black develops with a threat to your queen.',
          arrows: ['g4d1:r'],
        },
        {
          san: 'Be2',
          why: 'Block the attack and offer to swap bishops.',
          arrows: ['e2g4:r'],
          detail: 'f3 is a little more ambitious, but after …Bh5 the play gets sharp. Be2 keeps it simple.',
        },
        {
          san: 'Bxe2',
          why: 'Black swaps.',
        },
        {
          san: 'Nxe2',
          why: 'Recapture with the knight, which heads for d4 or g3.',
          arrows: ['e2d4:b', 'e2g3:b'],
        },
        {
          san: 'cxd5',
          why: 'Black wins the pawn back.',
        },
        {
          san: 'Bg5',
          why: 'Pin the f6 knight, the defender of d5.',
          arrows: ['g5f6:r', 'f6d5:y'],
        },
      ],
      plan: 'Nd4 or Ng3, c3 and Qd3 or Qd2: a knight on d4 blocks the d5 pawn, and Black\'s a- and c-pawns are split. About level (Stockfish −0.1), with the easier pawns to play.',
    },
    {
      id: 'ws-main-be7',
      name: 'Main line: 10…Be7 11.Qf3 c6 12.Rfe1',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black drops the bishop back to e7 to break the pin. Play Qf3 as usual, then bring the rook to e1.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'O-O', 'Bg5',
        {
          san: 'Be7',
          why: 'Black unpins the f6 knight by putting the bishop behind it.',
          arrows: ['e7f6'],
        },
        {
          san: 'Qf3',
          why: 'Pile up on f6 and d5, as in the main line.',
          arrows: ['f3f6:r', 'f3d5:r'],
        },
        {
          san: 'c6',
          why: 'Black guards d5 with a pawn.',
          arrows: ['c6d5'],
        },
        {
          san: 'Rfe1',
          why: 'Put the rook on the open e-file, opposite the e7 bishop.',
          arrows: ['e1e7:r'],
        },
      ],
      plan: 'h3 to give the g5 bishop a retreat, then Na4–c5 or Ne2–d4 against c6 and d5. This is also the main line after 11.Qf3 Be7. Level (Stockfish +0.1), but the targets are all on Black\'s side.',
    },
    {
      id: 'ws-main-bxc3',
      name: 'Main line: 10…Bxc3',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black swaps the bishop for your knight after Bg5. Recapture with the b-pawn: if Black ever lets the f6 knight go, d5 falls.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'O-O', 'Bg5',
        {
          san: 'Bxc3',
          why: 'Black gives up the bishop for the knight.',
        },
        {
          san: 'bxc3',
          why: 'Recapture: your two bishops face bishop and knight.',
        },
      ],
      plan: 'Against …h6, keep the pin with Bh4 and bring a rook to e1. Against …Qd6, Bxf6 Qxf6 and Qh5 threatens h7 and d5 at once, and d5 falls. Stockfish about +0.1 against Black\'s best defence.',
    },
    {
      id: 'ws-main-be6',
      name: 'Main line: 10…Be6 11.Ne2',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black guards d5 with the bishop. Reroute the knight to d4, the square in front of Black\'s d-pawn.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'O-O', 'Bg5',
        {
          san: 'Be6',
          why: 'Black develops and guards d5.',
          arrows: ['e6d5'],
        },
        {
          san: 'Ne2',
          why: 'Head for d4, where the knight blocks Black\'s d-pawn and eyes e6 and c6.',
          arrows: ['e2d4'],
        },
      ],
      plan: 'Nd4 and c3 make the knight a rock in front of the d5 pawn. Then Qf3 or Re1. Level, but your plan is simple and Black\'s d5 pawn needs constant care.',
    },
    {
      id: 'ws-main-h6',
      name: 'Main line: 10…h6 11.Bxf6',
      group: '4…exd4 5.Nxd4 Bb4',
      story: 'Black asks the bishop while d5 needs the f6 knight. Take on f6: after …Qxf6, Nxd5 wins the pawn and hits the b4 bishop.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'O-O', 'Bg5',
        {
          san: 'h6',
          why: 'Black asks the bishop, but the f6 knight is d5\'s main guard.',
          arrows: ['h6g5:r', 'f6d5:y'],
        },
        {
          san: 'Bxf6',
          why: 'Take the defender of d5.',
          arrows: ['c3d5:b'],
          avoid: [
            {
              san: 'Bh4',
              why: 'It keeps the pin but gives Black time to guard d5 with …c6: the game is level (Stockfish 0.0, against +1.4 for Bxf6).',
            },
          ],
        },
        {
          san: 'Qxf6',
          why: 'Black recaptures with the queen.',
        },
        {
          san: 'Nxd5',
          why: 'Win the d5 pawn, hitting the queen and the b4 bishop.',
          arrows: ['d5f6:r', 'd5b4:r'],
        },
        {
          san: 'Qd6',
          why: 'Black hits the d5 knight and guards the b4 bishop.',
          arrows: ['d6d5:r', 'd6b4'],
        },
        {
          san: 'Nxb4',
          why: 'Take the bishop.',
        },
        {
          san: 'Qxb4',
          why: 'Black recaptures, hitting b2.',
          arrows: ['b4b2:r'],
        },
        {
          san: 'b3',
          why: 'Guard the pawn: you are a clean pawn up.',
        },
      ],
      plan: 'Re1, h3 and Qf3 or Qd2 finish your development. You have three pawns against two on the queenside, so trade pieces and push them. Stockfish about +2.1.',
    },
    // ─────────────────────────────── 5...Bc5
    {
      id: 'ws-bc5',
      name: '5…Bc5',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black puts the bishop on c5 instead. You play the same way: swap on c6, then Bd3 and castle.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4',
        {
          san: 'Bc5',
          why: 'Black develops the bishop to c5, hitting your d4 knight and aiming at f2.',
          arrows: ['c5d4:r', 'c5f2:y'],
        },
        {
          san: 'Nxc6',
          why: 'Swap the attacked knight for Black\'s, so the c5 bishop hits nothing.',
        },
        {
          san: 'bxc6',
          why: 'Black recaptures toward the centre.',
        },
        {
          san: 'Bd3',
          why: 'Guard e4 and get ready to castle.',
          arrows: ['d3e4', 'e1g1:b'],
        },
      ],
      plan: 'Castle, then Bg5, Qf3 or Na4 to trade off the c5 bishop. It\'s the same setup as against 5…Bb4, and Stockfish gives you a small edge.',
    },
    {
      id: 'ws-bc5-dxc6',
      name: '5…Bc5 6.Nxc6 dxc6',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black recaptures with the d-pawn, opening the d-file. Trade queens with check and enjoy the better pawns.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Bc5', 'Nxc6',
        {
          san: 'dxc6',
          why: 'Black recaptures away from the centre and opens the d-file for the queen.',
        },
        {
          san: 'Qxd8+',
          why: 'Trade queens with check, so Black\'s king can\'t castle.',
        },
        {
          san: 'Kxd8',
          why: 'Black takes back with the king.',
        },
      ],
      plan: 'Play f3 to hold e4, Bf4 or Be3 to trade Black\'s bishop, and O-O-O. Your kingside majority can create a passed pawn in the ending. Stockfish about +0.6.',
    },
    {
      id: 'ws-nxd4',
      name: '5…Nxd4: centralised queen',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black swaps knights on d4. Your queen recaptures in the centre, you develop with Bf4, castle queenside and have a clear edge.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4',
        {
          san: 'Nxd4',
          why: 'Black swaps knights, but this brings your queen to the centre with tempo-free development.',
        },
        {
          san: 'Qxd4',
          why: 'Recapture with the queen. Black has no knight on c6 to kick it.',
          arrows: ['d4g7:y', 'd4a7:y'],
          detail: 'Normally an early queen is a target. Here Black has no easy way to hit d4: …c5 weakens d5 and …Nc6 is gone. Stockfish rates it about +1.3 for White.',
        },
        {
          san: 'd6',
          why: 'Black guards e5 and opens the c8 bishop.',
        },
        {
          san: 'Bf4',
          why: 'Develop the bishop with a view of d6, then castle queenside.',
          arrows: ['f4d6:r', 'e1c1:b'],
        },
        {
          san: 'Be7',
          why: 'Black develops, getting ready to castle.',
        },
        {
          san: 'O-O-O',
          why: 'Castle queenside: the rook lands on the d-file against d6 at once.',
          arrows: ['d1d6:r'],
        },
      ],
      plan: 'Your king is safe on the queenside, so push g4–g5 to kick the f6 knight and attack Black\'s king. f3 holds e4 first. Black\'s d6 pawn is a long-term target on the open d-file.',
    },

    {
      id: 'ws-d6',
      name: '5…d6: into the Spanish',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black plays …d6 after the swap on d4. Pin the c6 knight with Bb5 and you are in the Spanish Old Steinitz line.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4',
        {
          san: 'd6',
          why: 'Black guards e5\'s old square and opens the c8 bishop.',
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight. This reaches the Spanish 4.Bb5 d6 5.d4 exd4 6.Nxd4 position.',
          arrows: ['b5c6:r', 'd4c6:r'],
        },
        'Bd7', 'O-O',
      ],
      plan: steinitzExd4Plan,
    },

    {
      id: 'ws-nxd4-b6',
      name: '5…Nxd4 6.Qxd4 b6? 7.e5!',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'After Qxd4, Black plays a slow move. e5 kicks the f6 knight, which has no good square.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Nxd4', 'Qxd4',
        {
          san: 'b6',
          why: 'Black prepares …Bb7, but it\'s too slow.',
        },
        {
          san: 'e5',
          why: 'Kick the f6 knight. It has no safe square, and Nd5 is coming.',
          arrows: ['e5f6:r', 'c3d5:b'],
        },
      ],
      plan: 'After …Ng8, develop fast with Bc4, O-O and Nd5 or Bf4. Black\'s pieces are all back home. Stockfish about +4.',
    },
    {
      id: 'ws-nxd4-be7',
      name: '5…Nxd4 6.Qxd4 Be7? 7.e5!',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Same idea: Black develops the bishop, and e5 hits the f6 knight. It has nowhere good to go.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Nxd4', 'Qxd4',
        {
          san: 'Be7',
          why: 'Natural development, but it doesn\'t stop e5.',
        },
        {
          san: 'e5',
          why: 'Kick the f6 knight: …Ng8 is its only retreat, and …Ng4 or …Nh5 drop to your queen or g4.',
          arrows: ['e5f6:r'],
        },
      ],
      plan: 'After …Ng8, Bf4, O-O-O and Nd5 or Bc4. Black is hopelessly behind in development. Stockfish about +5.',
    },
    {
      id: 'ws-nxd4-c5',
      name: '5…Nxd4 6.Qxd4 c5',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black kicks your queen with …c5. Drop back to d3: the d5 square is now a permanent hole for your knight.',
      moves: [
        ...whiteTrunk,
        'd4', 'exd4', 'Nxd4', 'Nxd4', 'Qxd4',
        {
          san: 'c5',
          why: 'Black kicks the queen, but leaves a hole on d5.',
          arrows: ['c5d4:r', 'd5:y'],
        },
        {
          san: 'Qd3',
          why: 'Retreat, guarding e4 and eyeing the d5 hole and b5.',
          arrows: ['d3d5:b', 'c3d5:b', 'c3b5:b'],
        },
      ],
      plan: 'Nb5 and Nd5 ideas, Bf4 or Bg5, and castle. Black\'s d-pawn is backward and d5 belongs to you. Stockfish about +3.',
    },

    {
      id: 'ws-be7',
      name: '5…Be7 6.Nxc6 dxc6',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black develops quietly with …Be7. Swap on c6 as usual; after …dxc6, trade queens and develop with Be3. You have the healthier pawns for the ending.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4',
        {
          san: 'Be7',
          why: 'Black develops quietly, ready to castle.',
        },
        {
          san: 'Nxc6',
          why: 'Swap knights, the same first step as against …Bb4 and …Bc5.',
        },
        {
          san: 'dxc6',
          why: 'Black takes back with the d-pawn, and the d-file opens.',
          arrows: ['d8d1:r'],
        },
        {
          san: 'Qxd8+',
          why: 'Trade queens with check before Black can use the open d-file.',
        },
        {
          san: 'Bxd8',
          why: 'Black takes back with the bishop.',
        },
        {
          san: 'Be3',
          why: 'Develop and get ready to castle queenside.',
          arrows: ['e1c1:b'],
        },
      ],
      plan: 'O-O-O and f3 to hold e4. You have four pawns against three on the kingside, while Black\'s extra queenside pawn is doubled. Black has the bishop pair, so keep the position simple. Stockfish about +0.4.',
    },
    {
      id: 'ws-be7-bxc6',
      name: '5…Be7 6.Nxc6 bxc6 7.e5',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black recaptures toward the centre. Without a bishop on b4 to pin your knight, e5 kicks the f6 knight at once, and the c6 pawn is weak.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Be7', 'Nxc6',
        {
          san: 'bxc6',
          why: 'Black recaptures toward the centre.',
        },
        {
          san: 'e5',
          why: 'Kick the f6 knight: with no pin on your c3 knight, nothing stops the pawn.',
          arrows: ['e5f6:r'],
        },
      ],
      plan: 'After …Nd5, Nxd5 cxd5 Qxd5 wins a pawn with an attack on the a8 rook. After …Ng8, Qf3 hits the c6 pawn and f7. Either way Black\'s queenside pawns are broken. Stockfish about +2.',
    },
    {
      id: 'ws-d5',
      name: '5…d5 6.Bb5',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black hits e4 with …d5. Pin the c6 knight first: now …dxe4 lets Nxc6 win material, and after …Bd7 you take on d5 and keep a pawn.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4',
        {
          san: 'd5',
          why: 'Black strikes at e4 straight away.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight: if Black takes on e4, Nxc6 wins a piece for a pawn, or the exchange if Black recaptures on c6.',
          arrows: ['b5c6:r', 'c6e8:y', 'd4c6:r'],
          avoid: [
            {
              san: 'Nxc6',
              why: 'The club favourite, but after …bxc6 Black gets a solid centre and the game is close to level (Stockfish +0.3 at most, against +1.5 for Bb5).',
            },
          ],
        },
        {
          san: 'Bd7',
          why: 'Black breaks the pin and guards the c6 knight.',
          arrows: ['d7c6'],
        },
        {
          san: 'exd5',
          why: 'Take the pawn: if …Nxd4, recapture with the queen, which guards d5.',
          arrows: ['d5c6:r'],
        },
      ],
      plan: 'After …Nxd4 Qxd4 Bxb5 Nxb5, you are a clean pawn up: Nc3, Bf4 or Bg5, and castle. If Black recaptures …Nxd5 instead, Nxd5 leaves Black\'s king stuck in the centre facing your queen and knight, and you win material. Stockfish about +1.6.',
    },
    {
      id: 'ws-schmid',
      name: '5…Nxe4: the Schmid Defence',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black grabs e4 and wins the piece back with …Qe7, pinning your knight. Hold it with f3, then swap on c6 and trade queens: a level ending where Black\'s c-pawns are doubled.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4',
        {
          san: 'Nxe4',
          why: 'Black takes the e4 pawn, counting on a pin to win the piece back.',
        },
        {
          san: 'Nxe4',
          why: 'Take the knight: you are a piece up for the moment.',
        },
        {
          san: 'Qe7',
          why: 'Black pins your e4 knight to the king.',
          arrows: ['e7e4:r', 'e4e1:y'],
        },
        {
          san: 'f3',
          why: 'Guard the pinned knight with a pawn.',
          arrows: ['f3e4'],
          detail: 'Bd3 and Be2 are just as good, but they lead to sharper play. With f3 the knight is held and the queens soon come off.',
        },
        {
          san: 'd5',
          why: 'Black attacks the pinned knight a second time, so it will fall.',
          arrows: ['d5e4:r'],
          detail: '…Nxd4? would be a blunder: Qxd4 and you stay a piece up.',
        },
        {
          san: 'Nxc6',
          why: 'Swap knights first, doubling Black\'s c-pawns.',
        },
        {
          san: 'bxc6',
          why: 'Black recaptures.',
        },
        {
          san: 'Qe2',
          why: 'Offer the queen trade: after …dxe4 Qxe4 the queens face each other on the e-file.',
          arrows: ['e2e4'],
        },
        {
          san: 'dxe4',
          why: 'Black wins the piece back. Material is level.',
        },
        {
          san: 'Qxe4',
          why: 'Take back and offer the trade.',
        },
        {
          san: 'Qxe4+',
          why: 'Black trades queens.',
        },
        {
          san: 'fxe4',
          why: 'Recapture: the queens are off, and Black\'s c-pawns are doubled.',
        },
      ],
      plan: 'Bd2 or Be3, O-O-O and Bd3 or Bc4. Both sides keep both bishops. Your e-pawn gives you a little space, and Black\'s doubled c-pawns are a long-term target. A level ending (Stockfish 0.0) with no risk.',
    },
    {
      id: 'ws-ne5',
      name: '5…Ne5 6.f4',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black moves the c6 knight to e5, where it can be kicked. Chase it with f4 and e5: one knight goes home to g8, and the other is stuck on g6.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4',
        {
          san: 'Ne5',
          why: 'Black moves the knight into the centre, where your pawns can hit it.',
        },
        {
          san: 'f4',
          why: 'Kick the knight with gain of time.',
          arrows: ['f4e5:r'],
          avoid: [
            {
              san: 'Bg5',
              why: 'Natural, but it gives Black time for …d6 before f4 kicks the knight: f4 at once is stronger (Stockfish +1.9, against +2.5).',
            },
          ],
        },
        {
          san: 'Ng6',
          why: 'The knight retreats.',
        },
        {
          san: 'e5',
          why: 'Now kick the f6 knight too.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Ng8',
          why: 'The knight goes home: Black has nothing developed.',
        },
        {
          san: 'Qe2',
          why: 'Back up the e5 pawn with the queen and get ready for Bd2 and O-O-O.',
          arrows: ['e2e5'],
          detail: 'Be3 looks more natural, but it gives Black time to untangle (Stockfish about +2.9, against +3.9 for Qe2).',
        },
      ],
      plan: 'Bd2 and O-O-O, then Qe4 or Bc4. Your pawns on e5 and f4 cramp Black, whose knights have no good squares. Stockfish about +3.',
    },
    {
      id: 'ws-nxd4-qe7',
      name: '5…Nxd4 6.Qxd4 Qe7 7.Bf4',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'After Qxd4, Black hits e4 with the queen instead of playing …d6. Develop with Bf4 and castle queenside: Black\'s queen blocks the f8 bishop.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Nxd4', 'Qxd4',
        {
          san: 'Qe7',
          why: 'Black eyes e4, but the queen shuts in the f8 bishop.',
          arrows: ['e7e4:r'],
        },
        {
          san: 'Bf4',
          why: 'Develop with a view of c7, ready to castle queenside.',
          arrows: ['f4c7:r', 'e1c1:b'],
        },
      ],
      plan: 'O-O-O next, then e5 when it kicks the f6 knight. If …Qb4, castle anyway: after …Qxd4 Rxd4 your rook is active and e5 follows. Black is far behind in development (Stockfish about +3.3).',
    },
    {
      id: 'ws-nxd4-be6',
      name: '5…Nxd4 6.Qxd4 d6 7.Bf4 Be6 8.O-O-O Be7 9.e5',
      group: '4…exd4 5.Nxd4: other moves',
      story: 'Black develops with …Be6 and …Be7. Castle long, then e5 opens the d-file: after …dxe5 Qxe5, the c7 pawn is under fire.',
      moves: [
        ...whiteTrunk, 'd4', 'exd4', 'Nxd4', 'Nxd4', 'Qxd4', 'd6', 'Bf4',
        {
          san: 'Be6',
          why: 'Black develops the light-squared bishop first.',
        },
        {
          san: 'O-O-O',
          why: 'Castle queenside: the rook lands opposite the d6 pawn.',
          arrows: ['d1d4', 'd4d6:r'],
        },
        {
          san: 'Be7',
          why: 'Black gets ready to castle.',
        },
        {
          san: 'e5',
          why: 'Break open the d-file while Black\'s king is still in the centre.',
          arrows: ['e5d6:r', 'e5f6:r'],
        },
        {
          san: 'dxe5',
          why: 'Black takes.',
        },
        {
          san: 'Qxe5',
          why: 'Take back: the queen hits c7, and your rook stares down the open d-file.',
          arrows: ['e5c7:r', 'd1d8:r'],
        },
      ],
      plan: 'Qxc7 next if Black doesn\'t guard it; after …Bd7, Qxc7 Qxc7 Bxc7 leaves you a pawn up in the ending. Bb5+ and Rhe1 bring the rest of your pieces in. Stockfish about +2.4.',
    },
    // ─────────────────────────────── 4...Bb4
    {
      id: 'ws-bb4-qe7',
      name: '4…Bb4 5.Nxe5 Qe7',
      group: '4…Bb4 — counterattack',
      story: 'Black pins instead of taking on d4. You grab e5, defend with Qd3, and after …Bxc3 you recapture with the queen and bring it to e3.',
      moves: [
        ...whiteTrunk,
        'd4',
        {
          san: 'Bb4',
          why: 'Black pins your c3 knight instead of taking on d4.',
          arrows: ['b4c3:r', 'f6e4:r'],
        },
        {
          san: 'Nxe5',
          why: 'Take the free pawn: Black left e5 behind.',
          arrows: ['e5c6:y', 'e5f7:y'],
          detail: 'Stockfish\'s top move (+0.4). Black\'s trickiest replies are …Nxe4 and …Nxe5, and both run into Qg4 tactics.',
        },
        {
          san: 'Qe7',
          why: 'Black hits your e5 knight and e4 along the e-file.',
          arrows: ['e7e5:r'],
        },
        {
          san: 'Qd3',
          why: 'Defend e4 and back up the e5 knight, keeping the extra pawn.',
          arrows: ['d3e4'],
        },
        {
          san: 'Bxc3+',
          why: 'Black trades bishop for knight with check.',
        },
        {
          san: 'Qxc3',
          why: 'Recapture with the queen to keep your pawns healthy.',
        },
        {
          san: 'Nxe4',
          why: 'Black grabs the e4 pawn with tempo on your queen.',
        },
        {
          san: 'Qe3',
          why: 'Step aside and pin the e4 knight against Black\'s queen.',
          arrows: ['e3e4:r', 'e4e7:y'],
        },
      ],
      plan: 'You have the bishop pair and a lead in development. Play Bd3, O-O and Re1 to keep pressure on the e-file. Stockfish rates White slightly better (+0.3).',
    },
    {
      id: 'ws-bb4-nxe4',
      name: '4…Bb4 5.Nxe5 Nxe4? 6.Qg4!',
      group: '4…Bb4 — counterattack',
      story: 'Black grabs e4 with the knight. Qg4 attacks g7 and the e4 knight at once. You win the g7 pawn and Black\'s pieces are left loose.',
      moves: [
        ...whiteTrunk,
        'd4', 'Bb4', 'Nxe5',
        {
          san: 'Nxe4',
          why: 'Black grabs e4, but the knight leaves g7 undefended.',
        },
        {
          san: 'Qg4',
          why: 'Double attack: the queen hits g7 and the e4 knight.',
          arrows: ['g4g7:r', 'g4e4:r'],
          detail: 'The f6 knight used to guard g7. Now it has gone to e4, so g7 falls.',
        },
        {
          san: 'Nxc3',
          why: 'Black saves the knight by taking on c3.',
        },
        {
          san: 'Qxg7',
          why: 'Take g7 and hit the h8 rook.',
          arrows: ['g7h8:r'],
        },
        {
          san: 'Rf8',
          why: 'Black saves the rook.',
        },
        {
          san: 'a3',
          why: 'Attack the b4 bishop, which is the only thing guarding the c3 knight.',
          arrows: ['a3b4:r', 'b4c3:y'],
          detail: 'If the bishop moves away, bxc3 wins the knight back. Black is still in the centre with a broken kingside.',
        },
      ],
      plan: 'Win back the piece with bxc3, and then use the open g-file and Black\'s stuck king. Stockfish gives White about +1. Keep checking for …Qe7+ and knight forks while you untangle.',
    },
    {
      id: 'ws-bb4-nxe5',
      name: '4…Bb4 5.Nxe5 Nxe5? 6.dxe5',
      group: '4…Bb4 — counterattack',
      story: 'Black takes your knight on e5. You recapture with the pawn, which hits the f6 knight. When it jumps to e4, Qg4 wins material.',
      moves: [
        ...whiteTrunk,
        'd4', 'Bb4', 'Nxe5',
        {
          san: 'Nxe5',
          why: 'Black takes the knight, but this opens the d-pawn\'s path.',
        },
        {
          san: 'dxe5',
          why: 'Recapture with a pawn that now attacks the f6 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nxe4',
          why: 'The knight jumps to e4, the most active square.',
        },
        {
          san: 'Qg4',
          why: 'Hit g7 and the e4 knight again, the same trick as before.',
          arrows: ['g4g7:r', 'g4e4:r'],
        },
      ],
      plan: 'Next comes Qxg7 or winning the e4 knight. Stockfish gives White about +3, which is close to winning. After …Ng8 instead of …Nxe4, just develop with Bd2 and O-O-O: Black\'s pieces are all back home.',
    },
    {
      id: 'ws-bb4-bxc3',
      name: '4…Bb4 5.Nxe5 Bxc3+',
      group: '4…Bb4 — counterattack',
      story: 'Black gives up the bishop at once. You recapture, hold e4 with f3, and after the trades on e5 you offer a queen swap with the bishop pair in hand.',
      moves: [
        ...whiteTrunk,
        'd4', 'Bb4', 'Nxe5',
        {
          san: 'Bxc3+',
          why: 'Black trades bishop for knight before playing …Qe7.',
        },
        {
          san: 'bxc3',
          why: 'Recapture. You get the bishop pair.',
        },
        {
          san: 'Qe7',
          why: 'Black hits e5 and e4 along the e-file.',
          arrows: ['e7e5:r'],
        },
        {
          san: 'f3',
          why: 'Hold e4 with a pawn. The knight on e5 is guarded by the d4 pawn.',
          arrows: ['f3e4'],
        },
        {
          san: 'Nxe5',
          why: 'Black trades knights.',
        },
        {
          san: 'dxe5',
          why: 'Recapture.',
        },
        {
          san: 'Qxe5',
          why: 'Black wins back the pawn.',
        },
        {
          san: 'Qd4',
          why: 'Offer a queen trade. Without queens, your bishop pair counts for more than your pawn weaknesses.',
          arrows: ['d4e5:r'],
        },
      ],
      plan: 'Trade queens if Black allows, then Bd3, Kf2, and Ba3 or Bf4. Your bishops cover the whole board. Stockfish rates White better (+0.6).',
    },

    {
      id: 'ws-bb4-nxe5-7',
      name: '4…Bb4 5.Nxe5 Qe7 6.Qd3 Nxe5',
      group: '4…Bb4 — counterattack',
      story: 'Black swaps on e5 before taking on c3. Recapture with the pawn, then develop with Bd2 and castle long.',
      moves: [
        ...whiteTrunk, 'd4', 'Bb4', 'Nxe5', 'Qe7', 'Qd3',
        {
          san: 'Nxe5',
          why: 'Black takes your knight, hoping to win the e5 pawn back.',
        },
        {
          san: 'dxe5',
          why: 'Recapture with the pawn: it kicks the f6 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Qxe5',
          why: 'Black regains the pawn.',
        },
        {
          san: 'Bd2',
          why: 'Break the pin on c3 and get ready to castle queenside.',
          arrows: ['e1c1:b'],
        },
      ],
      plan: 'Castle queenside next. If Black takes on c3, recapture with the bishop, which hits the queen on e5. Black\'s queen in the centre is a target for f4 and your rooks. Stockfish about +0.9.',
    },
    {
      id: 'ws-bb4-oo',
      name: '4…Bb4 5.Nxe5 O-O',
      group: '4…Bb4 — counterattack',
      story: 'Black castles and leaves your knight on e5. Swap on c6, and after …dxc6, e5 kicks the f6 knight.',
      moves: [
        ...whiteTrunk, 'd4', 'Bb4', 'Nxe5',
        {
          san: 'O-O',
          why: 'Black castles and plans …Re8 against e4.',
          arrows: ['f8e8:b'],
        },
        {
          san: 'Nxc6',
          why: 'Swap knights before Black can hit e5 again.',
        },
      ],
      plan: 'After …dxc6, e5 sends the f6 knight to d5, then Bd2 and Qf3. After …bxc6, e5 Ne4 and Qd3 hit the knight. You keep the extra pawn for now. Stockfish about +0.8.',
    },
    // ─────────────────────────────── 4...d6
    {
      id: 'ws-d6-exd4',
      name: '4…d6 5.Bb5 exd4',
      group: '4…d6 — into the Spanish',
      story: 'Black defends e5 with a pawn. Pin the c6 knight with Bb5, and when Black takes on d4 you are in the Spanish Old Steinitz line.',
      moves: [
        ...whiteTrunk,
        'd4',
        {
          san: 'd6',
          why: 'Black holds e5 with a pawn. Solid but passive.',
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight, e5\'s defender. Now e5 is under real pressure.',
          arrows: ['b5c6:r', 'c6e5:y'],
          detail: 'This reaches the same position as the Spanish 4.Bb5 d6 5.d4, so if you know that line you already know this one.',
        },
        ...steinitzExd4,
      ],
      plan: steinitzExd4Plan,
    },
    {
      id: 'ws-d6-bd7',
      name: '4…d6 5.Bb5 Bd7',
      group: '4…d6 — into the Spanish',
      story: 'Black unpins with …Bd7. Take on c6 and bring the queen to d3, exactly as in the Spanish.',
      moves: [...whiteTrunk, 'd4', 'd6', 'Bb5', ...steinitzBd7],
      plan: steinitzBd7Plan,
    },
    {
      id: 'ws-d6-a6',
      name: '4…d6 5.Bb5 a6?',
      group: '4…d6 — into the Spanish',
      story: 'Black kicks the bishop. Take with check, then dxe5 forks the f6 knight and d6.',
      moves: [...whiteTrunk, 'd4', 'd6', 'Bb5', ...steinitzA6],
      plan: steinitzA6Plan,
    },

    // ─────────────────────────────── other 4th moves
    {
      id: 'ws-4nxd4',
      name: '4…Nxd4 5.Nxd4 exd4 6.Qxd4',
      group: 'Other 4th moves',
      story: 'Black swaps knights on d4 before taking with the pawn. Take back with the knight, then the queen: it is the 5…Nxd4 6.Qxd4 position.',
      moves: [
        ...whiteTrunk, 'd4',
        {
          san: 'Nxd4',
          why: 'Black takes your d4 pawn with the knight instead of the e-pawn.',
        },
        {
          san: 'Nxd4',
          why: 'Take the knight: Black has to recapture with the e-pawn.',
          avoid: [
            {
              san: 'Nxe5',
              why: 'Playable, but after …Ne6 Black\'s knight sits well and the game is level (Stockfish +0.3, against +1.4 for Nxd4).',
            },
          ],
        },
        {
          san: 'exd4',
          why: 'Black recaptures with the pawn.',
        },
        {
          san: 'Qxd4',
          why: 'Take back with the queen. This is the same position as 4…exd4 5.Nxd4 Nxd4 6.Qxd4.',
          arrows: ['d4g7:y', 'd4a7:y'],
        },
      ],
      plan: 'Black\'s best is …d6; then Bf4 and O-O-O, as in the 5…Nxd4 line. Against slow moves such as …Be7 or …b6, e5 kicks the f6 knight. Stockfish about +1.2.',
    },
    {
      id: 'ws-4d5',
      name: '4…d5 5.Nxe5',
      group: 'Other 4th moves',
      story: 'Black counterattacks e4 with …d5 instead of taking on d4. Take on e5: e4 is guarded by the c3 knight, and Black\'s centre falls apart.',
      moves: [
        ...whiteTrunk, 'd4',
        {
          san: 'd5',
          why: 'Black hits e4 instead of taking on d4.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'Nxe5',
          why: 'Take the pawn: e4 is guarded by the c3 knight.',
          arrows: ['c3e4', 'e5c6:r'],
          avoid: [
            {
              san: 'dxe5',
              why: 'The club favourite, but after …Nxe4 Black\'s knight sits well and the game is close to level (Stockfish +0.5, against +1.1 for Nxe5).',
            },
          ],
        },
      ],
      plan: 'After …Nxe5 dxe5, the f6 knight has to move; …Nxe4 Nxe4 dxe4 Qxd8+ Kxd8 leaves you the better ending. After …dxe4, Bb5 pins the c6 knight, as in the Spanish. After …Nxe4, Nxe4 dxe4 and Bb5. Stockfish about +1.3.',
    },
    {
      id: 'ws-4bd6',
      name: '4…Bd6 5.dxe5',
      group: 'Other 4th moves',
      story: 'Black guards e5 with the bishop, blocking the d-pawn. Take on e5 and chase the pieces that recapture.',
      moves: [
        ...whiteTrunk, 'd4',
        {
          san: 'Bd6',
          why: 'Black guards e5 with the bishop, but it blocks the d-pawn.',
          arrows: ['d6e5', 'd7:y'],
        },
        {
          san: 'dxe5',
          why: 'Take: whatever recaptures can be chased.',
          arrows: ['e5d6:r', 'e5f6:r'],
        },
        {
          san: 'Nxe5',
          why: 'Black takes back with the knight.',
        },
        {
          san: 'Nb5',
          why: 'Hit the d6 bishop: if it stays, Nxd6+ wins the bishop pair.',
          arrows: ['b5d6:r'],
          avoid: [
            {
              san: 'Nxe5',
              why: 'The club favourite, but after …Bxe5 Black\'s pieces come out easily (Stockfish +0.4 at most, against +1.0 for Nb5).',
            },
          ],
        },
      ],
      plan: 'After …Nxf3+ gxf3 the bishop has to retreat. Put a rook on the half-open g-file, play Be3 or Bh6, Qd2 and O-O-O, and attack. After …Bb4+, c3. Stockfish about +1.2.',
    },
  ],
};
