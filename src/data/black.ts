import type { Repertoire } from './types';
import { blackMeta } from './black.meta';

export const blackRepertoire: Repertoire = {
  ...blackMeta,
  intro:
    'As Black you reach the Four Knights whenever White plays 3.Nc3. White then chooses a 4th move, and each one has a clear, principled answer. ' +
    'The theme throughout: hit back in the centre, often with …d5, and punish any loose e4 pawn.',
  principles: [
    {
      title: 'Hit back in the centre',
      body: 'Your freeing move is …d5. Whenever White is slow (4.d3, 4.a3, 4.Be2, 4.h3, 4.g3), …d5 gives you an easy game at once. Against 4.Bc4 the fork trick on e4 does the same job.',
    },
    {
      title: 'The fork trick',
      body: '…Nxe4 followed by …d5 forks a bishop on c4 and a knight on e4. Look for it every time the bishop sits on c4 and e4 is only defended by a knight.',
    },
    {
      title: 'Counterattack instead of defending',
      body: 'Against 4.Bb5 you don\'t defend e5, you jump into d4. Active pieces beat material in the opening.',
    },
    {
      title: 'Punish greed',
      body: 'If White grabs e5 with the knight too early, the e-file opens toward White\'s own uncastled king. …Qe7 is the key response.',
    },
    {
      title: 'Doubled pawns can be strength',
      body: 'After …bxc6 in the Scotch Four Knights you get a c6–d5 centre and a half-open b-file. Your pawns cover important central squares.',
    },
  ],
  lines: [
    // ─────────────────────────────── 4.Bb5 Nd4 (Rubinstein)
    {
      id: 'b-rub-exchange',
      name: 'Rubinstein vs 5.Nxd4',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'White swaps on d4 and pushes e5. After a flurry of captures you trade queens and play …c6 and …d5 in a level ending.',
      moves: [
        ...blackMeta.trunk,
        {
          san: 'Bb5',
          why: 'The Spanish Four Knights: White pressures c6, the defender of e5.',
          arrows: ['b5c6:r', 'c6e5:y'],
        },
        {
          san: 'Nd4',
          why: 'Counterattack instead of defending: the knight hits the b5 bishop and f3 knight.',
          arrows: ['d4b5:r', 'd4f3:r'],
          detail:
            'This is the Rubinstein Defence. You offer the e5 pawn, but if White takes it with the knight, …Qe7 punishes them. The knight on d4 is annoying and very hard to ignore.',
          avoid: [
            {
              san: 'Nxe4',
              why: 'The fork trick doesn\'t work here. After 4…Nxe4? 5.Nxe4 d5 6.Ng3 the bishop is on b5, not c4, so …d5 forks nothing and you are a piece for a pawn down.',
            },
          ],
        },
        {
          san: 'Nxd4',
          why: 'White swaps off the strong knight.',
        },
        {
          san: 'exd4',
          why: 'Recapture, and the d4 pawn now attacks the c3 knight.',
          arrows: ['d4c3:r'],
        },
        {
          san: 'e5',
          why: 'White counterattacks your f6 knight instead of moving the c3 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'dxc3',
          why: 'Take the knight. Both sides now have a piece hanging.',
          detail: 'Don\'t move your knight: taking first keeps the material balance.',
        },
        {
          san: 'exf6',
          why: 'White takes back the piece.',
        },
        {
          san: 'Qxf6',
          why: 'Recapture with the queen, developing it with an eye on f2 and b2.',
          arrows: ['f6f2:r'],
          avoid: [
            {
              san: 'cxd2+',
              why: '7…cxd2+? 8.Bxd2 brings White\'s bishop out as it recaptures, and after 8…Qxf6 White is well ahead in development.',
            },
          ],
        },
        {
          san: 'dxc3',
          why: 'White recaptures the pawn.',
        },
        {
          san: 'Qe5+',
          why: 'Check, forcing White to decide how to block. You\'re happy to trade queens.',
          arrows: ['e5e1:r'],
        },
        {
          san: 'Qe2',
          why: 'White blocks and offers the trade.',
        },
        {
          san: 'Qxe2+',
          why: 'Take the trade. The endgame is perfectly level for you.',
        },
        {
          san: 'Kxe2',
          why: 'White recaptures with the king.',
        },
        {
          san: 'c6',
          why: 'Kick the b5 bishop and prepare …d5 to claim the centre.',
          arrows: ['c6b5:r', 'd7d5:b'],
        },
      ],
      plan:
        'Play …d5 and …Bd6, castle, and bring rooks to e8 and d8. You have a healthy pawn structure and White\'s small lead in development fades once your bishops are out. A drawish but comfortable ending for you.',
    },
    {
      id: 'b-rub-exchange-be2',
      name: 'Rubinstein vs 5.Nxd4 … 9.Be2',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'In the 5.Nxd4 line White blocks the check with the bishop and keeps the queens on. Develop with …Bc5 and castle: your pieces are just as active as White\'s.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Nxd4', 'exd4', 'e5', 'dxc3', 'exf6', 'Qxf6', 'dxc3', 'Qe5+',
        {
          san: 'Be2',
          why: 'White blocks with the bishop, keeping the queens on the board.',
        },
        {
          san: 'Bc5',
          why: 'Develop with an eye on f2 and clear the way to castle.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'O-O',
          why: 'White gets the king off the open e-file.',
        },
        {
          san: 'O-O',
          why: 'Castle too: your king is safe and the f8 rook can come to e8.',
          arrows: ['f8e8:b'],
        },
      ],
      plan:
        'Once a White rook reaches e1, step the queen off the e-file with …Qf6, or a move of the e2 bishop uncovers an attack on it. Against 11.Bd3, …d5 claims the centre. Then …c6, …Re8 and …Bf5. Level (Stockfish about +0.1).',
    },
    {
      id: 'b-rub-ba4',
      name: 'Rubinstein vs 5.Ba4',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'White keeps the bishop with Ba4. You develop with …Bc5 and castle, letting White take on e5. Your pieces become very active in return for the pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4',
        {
          san: 'Ba4',
          why: 'White keeps the bishop on the a4–e8 diagonal, ready to pin a piece on d7.',
          arrows: ['a4e8:r'],
        },
        {
          san: 'Bc5',
          why: 'Develop fast and aim at f2. You\'re happy to give e5 for activity.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'Nxe5',
          why: 'White takes the pawn.',
        },
        {
          san: 'O-O',
          why: 'Castle and bring the rook to e8. White\'s king is still in the centre.',
          arrows: ['f8e8:b'],
        },
        {
          san: 'Nd3',
          why: 'White attacks your c5 bishop.',
          arrows: ['d3c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Keep the bishop on the a7–g1 diagonal, where it still eyes f2.',
          arrows: ['b6f2:r'],
        },
        {
          san: 'e5',
          why: 'White kicks the f6 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Ne8',
          why: 'Retreat, keeping f7 covered and ready to strike back with …d6.',
          arrows: ['d7d6:b'],
        },
      ],
      plan:
        'Next comes …d6 to open lines, and often …Qg5 or …Qh4 attacking. White usually plays 9.Nd5 d6 10.Ne3. Your pieces are lined up against White\'s kingside and the pawn doesn\'t matter much. Play actively: every tempo counts.',
    },
    {
      id: 'b-rub-ba4-nxe5',
      name: 'Rubinstein: 5.Ba4 Bc5 6.O-O O-O 7.Nxe5?',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'With both kings castled, taking on e5 is a mistake. …d6 kicks the knight, and when it retreats to d3, …Bg4 hits the queen and …Nf3+ breaks open White\'s king.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Ba4', 'Bc5',
        {
          san: 'O-O',
          why: 'White castles first and leaves the e5 pawn for later.',
        },
        {
          san: 'O-O',
          why: 'Castle too. Taking on e5 now would open lines toward White\'s own king.',
        },
        {
          san: 'Nxe5',
          why: 'White grabs the pawn, but with the king on g1 this is a mistake.',
        },
        {
          san: 'd6',
          why: 'Kick the knight: wherever it goes, …Bg4 will hit White\'s queen or pin the knight to it.',
          arrows: ['d6e5:r'],
          detail:
            '8.Nf3 Bg4 pins the knight to the queen, and …Nxf3+ then wrecks the pawns in front of White\'s king. 8.Nd3, the usual club reply, blocks the d-pawn and leaves the d1–g4 diagonal open for your bishop.',
        },
        {
          san: 'Nd3',
          why: 'The knight retreats and attacks your c5 bishop.',
          arrows: ['d3c5:r'],
        },
        {
          san: 'Bg4',
          why: 'Ignore the c5 bishop: hit the queen, and …Nf3+ is coming.',
          arrows: ['g4d1:r', 'd4f3:b'],
          detail:
            'After 9.Qe1, 9…Nf3+! 10.gxf3 Bxf3 strips White\'s king, and …Ng4 and …Qh4 follow. If 9.Nxc5, 9…Bxd1 wins the queen. 9.f3 is met by 9…Nxf3+ as well.',
        },
      ],
      plan:
        'You are winning. After 9.Qe1 Nf3+ 10.gxf3 Bxf3, bring the f6 knight to g4 and the queen to h4, aiming at h2. White has to give up a lot of material to survive (Stockfish about −7.5).',
    },
    {
      id: 'b-rub-ba4-oo',
      name: 'Rubinstein vs 5.Ba4 Bc5 6.O-O',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'Both sides castle and White plays d3. Prepare …d5 with …c6: your d4 knight and central pawns give you the easier game.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Ba4', 'Bc5', 'O-O', 'O-O',
        {
          san: 'd3',
          why: 'White guards e4 and leaves the e5 pawn alone.',
        },
        {
          san: 'c6',
          why: 'Prepare …d5, and blunt the a4 bishop at the same time.',
          arrows: ['d7d5:b'],
          detail: 'If White takes on e5 now, 8.Nxe5? d6 9.Nf3 Bg4 gives you the same pin and pressure on White\'s king. With d3 in, White can defend with Be3, so you are clearly better rather than winning.',
        },
      ],
      plan:
        '…d5 is next. If White swaps on d4, take back with the e-pawn and still play …d5: your pawns then control more of the centre. Level, but easier for you (Stockfish about −0.25).',
    },
    {
      id: 'b-rub-ba4-d3',
      name: 'Rubinstein vs 5.Ba4 Bc5 6.d3',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'White guards e4 before castling. Castle, then meet each plan simply: …c6 and …d5 if White castles, …h6 against Bg5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Ba4', 'Bc5',
        {
          san: 'd3',
          why: 'White shores up e4 before castling.',
        },
        {
          san: 'O-O',
          why: 'Castle. If White takes on e5 now, …d6 and …Bg4 give you plenty for the pawn.',
        },
      ],
      plan:
        'If 7.O-O, play …c6 and …d5, as in the 6.O-O line. Against 7.Bg5, …h6 asks the bishop at once. Against 7.Nxe5, 7…d6 8.Nf3 Bg4 gives you active pieces, and the pawn usually comes back soon. Level (Stockfish about −0.15).',
    },
    {
      id: 'b-rub-nxe5',
      name: 'Rubinstein: punishing 5.Nxe5?!',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'White grabs e5. You hit the knight and e4 with …Qe7, take the b5 bishop, and after f4 you win e4 back with check. White\'s king is stuck and you have the better game.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4',
        {
          san: 'Nxe5',
          why: 'White greedily grabs e5. This is a mistake.',
        },
        {
          san: 'Qe7',
          why: 'Attack the e5 knight, and line up on e4 and the e-file toward White\'s king.',
          arrows: ['e7e5:r', 'e5e1:y'],
          detail: 'The knight must keep defending while your queen and knights hit e4. White\'s king has no time to castle.',
        },
        {
          san: 'f4',
          why: 'White defends the knight with a pawn, which weakens the king.',
        },
        {
          san: 'Nxb5',
          why: 'Grab the bishop first. Now nothing can come back to block the e-file.',
        },
        {
          san: 'Nxb5',
          why: 'White takes back on b5.',
        },
        {
          san: 'd6',
          why: 'Kick the e5 knight away from the centre.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'Nf3',
          why: 'The knight retreats.',
        },
        {
          san: 'Qxe4+',
          why: 'Grab e4 with check. The e-file is open and White\'s king has to walk.',
          arrows: ['e4e1:r'],
        },
        {
          san: 'Kf2',
          why: 'The king steps up. (Most club players block with 9.Qe2 instead: see the next line.)',
        },
        {
          san: 'Ng4+',
          why: 'Keep checking and bring another piece into the attack.',
          arrows: ['g4f2:r'],
        },
      ],
      plan:
        'After 10.Kg1 White\'s king is safe-ish but the h1 rook is buried. Bring everything in with …Qc6, …Be7, …O-O and …Re8. The old books say Black is winning; Stockfish says slightly better (about −0.4), which is still a good result from the opening.',
    },
    {
      id: 'b-rub-nxe5-qe2',
      name: 'Rubinstein: 5.Nxe5?! … 9.Qe2',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'Same trap, but White blocks the check with the queen. Trade queens and guard c7 with your king: you have the bishop pair in a better ending.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Nxe5', 'Qe7', 'f4', 'Nxb5', 'Nxb5', 'd6', 'Nf3', 'Qxe4+',
        {
          san: 'Qe2',
          why: 'White blocks with the queen, the most common club move.',
        },
        {
          san: 'Qxe2+',
          why: 'Trade queens: the ending is better for you.',
        },
        {
          san: 'Kxe2',
          why: 'White takes back with the king.',
        },
        {
          san: 'Kd7',
          why: 'Guard c7 against the b5 knight. With queens off, the king is safe in the centre.',
          arrows: ['b5c7:r', 'd7c7'],
        },
      ],
      plan: 'Play …a6 to kick the knight, …Re8+ and …b6/…Bb7. You have the bishop pair and White\'s f4 pawn is a weakness. Stockfish about −0.5.',
    },
    {
      id: 'b-rub-nxe5-nf3',
      name: 'Rubinstein: 5.Nxe5?! Qe7 6.Nf3',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'White retreats the knight instead of f4. Take the bishop, grab e4 with check, trade queens and jump to d5: you have the bishop pair.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Nxe5', 'Qe7',
        {
          san: 'Nf3',
          why: 'White retreats the knight.',
        },
        {
          san: 'Nxb5',
          why: 'Take the bishop first.',
        },
        {
          san: 'Nxb5',
          why: 'The knight takes back on b5.',
        },
        {
          san: 'Qxe4+',
          why: 'Win back the pawn with check.',
          arrows: ['e4e1:r'],
        },
        {
          san: 'Qe2',
          why: 'White blocks and offers a trade.',
        },
        {
          san: 'Qxe2+',
          why: 'Trade queens.',
        },
        {
          san: 'Kxe2',
          why: 'The king takes back on e2.',
        },
        {
          san: 'Nd5',
          why: 'Centralise the knight and cover c7 and b4 against the b5 knight.',
          arrows: ['d5c7', 'd5b4'],
        },
      ],
      plan: 'Play …a6, …Be7 and …O-O or …Kd8. The bishop pair gives you a small, lasting edge (Stockfish about −0.2).',
    },
    {
      id: 'b-rub-ne2',
      name: 'Rubinstein vs 5.Nxd4 exd4 6.Ne2',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'White retreats the knight to e2 instead of pushing e5. Kick the bishop with …c6 and take the centre with …d5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Nxd4', 'exd4',
        {
          san: 'Ne2',
          why: 'The most common club move: White retreats the knight to attack d4 again.',
          arrows: ['e2d4:r'],
        },
        {
          san: 'c6',
          why: 'Kick the bishop and prepare …d5.',
          arrows: ['c6b5:r', 'd7d5:b'],
        },
        {
          san: 'Bd3',
          why: 'The bishop retreats, still guarding e4.',
        },
        {
          san: 'd5',
          why: 'Take the centre. Your d4 pawn cramps White.',
          arrows: ['d5e4:r'],
        },
      ],
      plan: 'After e5 Nd7, win back the d4 pawn if White takes it, and play …Nxe5 or …Nc5. You are already slightly better (Stockfish about −0.5).',
    },
    {
      id: 'b-rub-ne2-bc4',
      name: 'Rubinstein vs 6.Ne2 c6 7.Bc4',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'After …c6 the bishop drops back to c4, and nothing guards e4 any more. Take the pawn, and when White wins back d4, …d5 hits the bishop.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Nxd4', 'exd4', 'Ne2', 'c6',
        {
          san: 'Bc4',
          why: 'The bishop retreats to c4, aiming at f7, but e4 is left unguarded.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nxe4',
          why: 'Take the e4 pawn: with the knight on e2, nothing defends it.',
          arrows: ['f6e4'],
        },
        {
          san: 'Nxd4',
          why: 'White wins back the d4 pawn.',
        },
        {
          san: 'd5',
          why: 'Hit the c4 bishop and take the centre with gain of time.',
          arrows: ['d5c4:r'],
        },
      ],
      plan:
        'After 9.Bb3, …Qf6 hits the d4 knight and f2, then …Bd6 and castle. 9.Bd3? runs into …Nxf2!: if Kxf2, …Qh4+ and …Qxd4 win the knight back with an extra pawn. Your pieces are far more active (Stockfish about −1.2).',
    },
    {
      id: 'b-rub-ne2-ba4',
      name: 'Rubinstein vs 6.Ne2 c6 7.Ba4',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'The bishop goes to a4 instead, and e4 is loose again. Take it, and after Nxd4 your queen hits the knight and f2 from f6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Nxd4', 'exd4', 'Ne2', 'c6',
        {
          san: 'Ba4',
          why: 'The bishop keeps an eye on c6 from a4, but e4 has lost its defender.',
        },
        {
          san: 'Nxe4',
          why: 'Grab e4, which the e2 knight no longer guards.',
        },
        {
          san: 'Nxd4',
          why: 'White collects the d4 pawn.',
        },
        {
          san: 'Qf6',
          why: 'Attack the loose d4 knight and f2 in one move.',
          arrows: ['f6d4:r', 'f6f2:r'],
          detail: '8…Bc5 is played more often, but …Qf6 gains time: the knight has to move again.',
        },
      ],
      plan:
        'After 9.Nf3, …Nc5 swaps off the a4 bishop or drives it away, then …d5 and …Bd6. Against 9.O-O? or 9.Qe2?, …Qxd4 simply wins the knight. White\'s king is still in the centre and your pieces are the more active (Stockfish about −0.75).',
    },
    {
      id: 'b-rub-nd5',
      name: 'Rubinstein vs 5.Nxd4 exd4 6.Nd5',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'White hops into d5 instead of pushing e5. Trade knights, develop with …Be7 and castle: your d4 pawn keeps White cramped.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Nxd4', 'exd4',
        {
          san: 'Nd5',
          why: 'White centralises the knight and attacks your f6 knight.',
          arrows: ['d5f6:r'],
        },
        {
          san: 'Nxd5',
          why: 'Trade off the d5 knight before it causes trouble.',
          avoid: [
            {
              san: 'Nxe4',
              why: '6…Nxe4? 7.Qe2 pins the knight to your king, and d3 wins it.',
            },
          ],
        },
        {
          san: 'exd5',
          why: 'White takes back with the e-pawn.',
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and clear the way to castle.',
          detail: 'Stockfish slightly prefers 7…Qe7+, but …Be7 is simpler: no early queen moves.',
        },
        {
          san: 'O-O',
          why: 'White tucks the king away on g1.',
        },
        {
          san: 'O-O',
          why: 'Castle as well. Your d4 pawn takes c3 and e3 away from White\'s pieces.',
          arrows: ['d4c3', 'd4e3'],
        },
      ],
      plan: 'Play …d6, …Bf6 and …Re8, and use …c6 to question the d5 pawn when it suits you. The b5 bishop has little to do. Level (Stockfish about 0.0).',
    },
    {
      id: 'b-rub-o-o',
      name: 'Rubinstein vs 5.O-O',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'White ignores the knight and castles. You take the b5 bishop to get the bishop pair, kick the knight with …c6, and build with …d6 and …Qc7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4',
        {
          san: 'O-O',
          why: 'White calmly castles and leaves the bishop en prise.',
        },
        {
          san: 'Nxb5',
          why: 'Take the bishop to get the bishop pair.',
        },
        {
          san: 'Nxb5',
          why: 'White regains the piece with the knight.',
        },
        {
          san: 'c6',
          why: 'Kick the knight off b5 with tempo.',
          arrows: ['c6b5:r'],
        },
        {
          san: 'Nc3',
          why: 'The knight returns.',
        },
        {
          san: 'd6',
          why: 'Guard e5 with a pawn and open the c8 bishop.',
          arrows: ['d6e5'],
        },
        {
          san: 'd4',
          why: 'White strikes in the centre.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Qc7',
          why: 'Back up e5: if White takes on e5, …dxe5 keeps a pawn there, now defended by the queen.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'Your long-term trump is the bishop pair. Play …Be7, …O-O and …Re8, and keep the centre closed until your pieces are ready, then open it with …d5 or …exd4. Don\'t rush.',
    },
    {
      id: 'b-rub-bc4',
      name: 'Rubinstein vs 5.Bc4',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'The bishop retreats to c4. You mirror with …Bc5, and if White grabs e5 you hit with …Qe7 and …d5 to open lines.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4',
        {
          san: 'Bc4',
          why: 'White retreats the bishop to aim at f7.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Bc5',
          why: 'Develop with the same idea, aiming at f2.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'Nxe5',
          why: 'White grabs the pawn.',
        },
        {
          san: 'Qe7',
          why: 'Hit the knight at once. It has no comfortable square.',
          arrows: ['e7e5:r'],
        },
        {
          san: 'Nf3',
          why: 'The knight drops back to f3.',
        },
        {
          san: 'd5',
          why: 'Blow open the centre while White\'s king is still uncastled.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
      ],
      plan:
        'All your pieces come into play with tempo: …Bg4 pins the f3 knight and the e-file is opening toward White\'s king. Expect sharp play where your development lead matters more than the pawn.',
    },
    {
      id: 'b-rub-bc4-nxf7',
      name: 'Rubinstein: 5.Bc4 Bc5 6.Nxe5 Qe7 7.Nxf7?',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story:
        'White grabs a second pawn and attacks your h8 rook. Strike with …d5: the c4 bishop falls, and the knight that takes on h8 is trapped in the corner.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Bc4', 'Bc5', 'Nxe5', 'Qe7',
        {
          san: 'Nxf7',
          why: 'White takes on f7 and attacks the h8 rook.',
          arrows: ['f7h8:r'],
        },
        {
          san: 'd5',
          why: 'Hit the c4 bishop and let the rook go: a knight on h8 will be trapped there.',
          arrows: ['d5c4:r'],
          detail:
            'If 8.Nxh8, …dxc4 wins the bishop, and the knight is stuck: your queen covers f7 and the h7 pawn covers g6.',
          avoid: [
            {
              san: 'Nxe4',
              why: '7…Nxe4? 8.O-O O-O 9.Nd6+ is a discovered check from the c4 bishop, and the d6 knight then takes on e4.',
            },
          ],
        },
        {
          san: 'Nxh8',
          why: 'White takes the rook.',
        },
        {
          san: 'dxc4',
          why: 'Take the bishop. The h8 knight is trapped, so you can collect it later.',
          arrows: ['e7f7', 'h7g6'],
        },
      ],
      plan:
        'Play …Be6 or …Bd7, castle queenside and take the h8 knight with the rook. You end up with two minor pieces for a rook and two pawns, but your pieces are much more active (Stockfish about −0.75).',
    },
    {
      id: 'b-rub-bc4-oo',
      name: 'Rubinstein vs 5.Bc4 Bc5 6.O-O',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'White castles instead of taking on e5. Guard the pawn with …d6, castle after h3, and keep your knight on its fine d4 square.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Bc4', 'Bc5',
        {
          san: 'O-O',
          why: 'White castles; the e5 pawn is still a target for the f3 knight.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'd6',
          why: 'Protect e5 with a pawn; now the c8 bishop can come out too.',
          arrows: ['d6e5'],
          avoid: [
            {
              san: 'O-O',
              why: '6…O-O?! 7.Nxe5 wins the pawn and hits f7 as well; White is slightly better.',
            },
          ],
        },
        {
          san: 'h3',
          why: 'White rules out …Bg4.',
        },
        {
          san: 'O-O',
          why: 'Castle. Your king is safe and the d4 knight still bothers White.',
        },
      ],
      plan:
        'Against 8.d3, play …c6 and …a5, or …Be6 to trade White\'s c4 bishop. If White takes on d4, recapture with the bishop, which then hits the c3 knight and aims at f2. Level (Stockfish about −0.1).',
    },
    {
      id: 'b-rub-bc4-d3',
      name: 'Rubinstein vs 5.Bc4 Bc5 6.d3',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'White guards e4 with d3 instead of castling. Same recipe: …d6, then castle once White spends a move on h3.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4', 'Bc4', 'Bc5',
        {
          san: 'd3',
          why: 'White plays solidly: d3 guards e4 and opens the c1 bishop.',
          arrows: ['d3e4', 'c1g5:b'],
        },
        {
          san: 'd6',
          why: 'Give e5 a pawn defender before White can take it.',
          arrows: ['d6e5'],
        },
        {
          san: 'h3',
          why: 'White keeps your bishop and knight off g4.',
        },
        {
          san: 'O-O',
          why: 'Castle short: your pieces are well placed and your king is safe.',
        },
      ],
      plan:
        'If 8.O-O, you are back in the 6.O-O line. Against 8.Bg5, …c6 or …h6 deals with the pin; against 8.Nxd4, take back with the bishop. Level (Stockfish about 0.0).',
    },
    {
      id: 'b-rub-be2',
      name: 'Rubinstein vs 5.Be2',
      group: '4.Bb5 — Rubinstein (4…Nd4)',
      story: 'White pulls the bishop back to e2. Swap on f3 so nothing can take e5, then develop with …Bc5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Nd4',
        {
          san: 'Be2',
          why: 'White retreats the bishop to e2, where it guards the f3 knight.',
          arrows: ['e2f3'],
        },
        {
          san: 'Nxf3+',
          why: 'Swap off the f3 knight, so nothing can take e5.',
        },
        {
          san: 'Bxf3',
          why: 'White recaptures with the bishop.',
        },
        {
          san: 'Bc5',
          why: 'Put the bishop on its best diagonal, aimed at f2.',
          arrows: ['c5f2:r'],
        },
      ],
      plan: 'Castle and play …d6. If Na4 hits the bishop before …d6, drop it to d6 or e7; once …d6 is in, keep it on the diagonal with …Bb6. Level (Stockfish about 0.0).',
    },

    // ─────────────────────────────── 4.d4 Scotch Four Knights
    {
      id: 'b-scotch-main',
      name: 'Scotch Four Knights',
      group: '4.d4 — Scotch Four Knights',
      story:
        'You take on d4 and pin with …Bb4. After Nxc6 you recapture with the b-pawn and strike with …d5, getting a solid c6–d5 centre and easy development.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6',
        {
          san: 'd4',
          why: 'The Scotch Four Knights: White opens the centre.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take the pawn. Keeping the tension would cost you e5.',
        },
        {
          san: 'Nxd4',
          why: 'White recaptures with the knight.',
        },
        {
          san: 'Bb4',
          why: 'Pin the c3 knight, the defender of e4.',
          arrows: ['b4c3:r', 'c3e4:y', 'f6e4:r'],
          avoid: [
            {
              san: 'Nxd4',
              why: '5…Nxd4? 6.Qxd4 leaves White clearly better: the queen dominates the centre, and you must find …d6 at once or e5 is crushing.',
            },
          ],
        },
        {
          san: 'Nxc6',
          why: 'White swaps knights before …Nxd4 or …Nxe4 tricks appear.',
        },
        {
          san: 'bxc6',
          why: 'Capture toward the centre. The b-pawn supports …d5.',
          arrows: ['c6d5'],
        },
        {
          san: 'Bd3',
          why: 'White defends e4.',
          arrows: ['d3e4'],
        },
        {
          san: 'd5',
          why: 'The freeing move: claim the centre and open your c8 bishop.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White swaps on d5.',
        },
        {
          san: 'cxd5',
          why: 'Recapture with the c-pawn: now you have a full pawn in the centre.',
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'O-O',
          why: 'Castle too. Your pieces are all ready to develop.',
        },
        {
          san: 'Bg5',
          why: 'White pins your f6 knight.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'c6',
          why: 'Reinforce d5 so the pin can\'t become an attack on it.',
          arrows: ['c6d5'],
        },
      ],
      plan:
        'The position is balanced. Your pawns on c6 and d5 give you a solid centre. Develop with …Bd6, …h6 to question the pin, …Rb8 on the half-open b-file, and …Re8. Watch out for Nxd5-type tactics if d5 ever gets loose.',
    },
    {
      id: 'b-scotch-h3',
      name: 'Scotch Four Knights: 10.h3',
      group: '4.d4 — Scotch Four Knights',
      story: 'White plays h3 instead of Bg5, keeping your bishop off g4. The same …c6 holds d5; then …Bd6 and …Re8.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'O-O',
        {
          san: 'h3',
          why: 'White takes the g4 square from your c8 bishop.',
        },
        {
          san: 'c6',
          why: 'Support d5 with a pawn before White can pile up on it.',
          arrows: ['c6d5'],
        },
      ],
      plan:
        'After 11.Qf3, …Bd6 and …Re8 bring your pieces toward White\'s king, while the c6–d5 pawns hold the centre. Meet Bg5 with …h6. Level (Stockfish about 0.0).',
    },
    {
      id: 'b-scotch-bd2',
      name: 'Scotch Four Knights: 9.Bd2',
      group: '4.d4 — Scotch Four Knights',
      story: 'White breaks the pin with Bd2 before castling. Castle, then play as in the main line: …c6, …Bd6 and …Re8.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5',
        {
          san: 'Bd2',
          why: 'White breaks the pin: the d2 bishop now stands between your b4 bishop and the king.',
          arrows: ['d2c3'],
        },
        {
          san: 'O-O',
          why: 'Castle: your rook can come to e8, on the open file where White\'s king still stands.',
          arrows: ['f8e8:b'],
        },
      ],
      plan: 'After 10.O-O, play …c6 to support d5, then …Bd6, …Re8 and …h6, as in the main line. Level (Stockfish about −0.1).',
    },
    {
      id: 'b-scotch-8oo',
      name: 'Scotch Four Knights: 8.O-O',
      group: '4.d4 — Scotch Four Knights',
      story:
        'White castles and keeps the pawns facing each other. Swap on c3 to double White\'s pawns, take on e4, and castle out of the Re1 pin.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5',
        {
          san: 'O-O',
          why: 'White castles and leaves the tension in the centre.',
        },
        {
          san: 'Bxc3',
          why: 'Remove the knight that guards e4, doubling White\'s c-pawns.',
          arrows: ['d5e4:r', 'f6e4:r'],
        },
        {
          san: 'bxc3',
          why: 'White takes back; the c-pawns are now doubled.',
        },
        {
          san: 'dxe4',
          why: 'Take the e4 pawn, which now attacks the d3 bishop.',
          arrows: ['e4d3:r'],
        },
        {
          san: 'Re1',
          why: 'White pins your e4 pawn to the king, so it can\'t take on d3.',
          arrows: ['e1e4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle out of the pin: now …exd3 is a real threat.',
          arrows: ['e4d3:r'],
        },
      ],
      plan:
        'Against 11.Bc4, the most common move, or 11.Bf1, play …Qd6 and …a5 and bring a rook to d8. 11.Bxe4? fails: after 11…Nxe4 12.Rxe4??, …Qxd1+ mates on the back rank. Level (Stockfish about −0.2).',
    },
    {
      id: 'b-scotch-e5',
      name: 'Scotch Four Knights: 8.e5',
      group: '4.d4 — Scotch Four Knights',
      story: 'White pushes e5 instead of swapping on d5. Jump to g4 to attack the pawn, castle first, then break with …f6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5',
        {
          san: 'e5',
          why: 'White gains space and kicks your f6 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Ng4',
          why: 'Jump to g4, where the knight attacks the e5 pawn.',
          arrows: ['g4e5:r'],
        },
        {
          san: 'O-O',
          why: 'White castles: if you grab e5 now, Re1 pins the knight.',
        },
        {
          san: 'O-O',
          why: 'Castle first. The e5 pawn can wait until Re1 no longer pins your knight.',
          avoid: [
            {
              san: 'Nxe5',
              why: '9…Nxe5? 10.Re1 pins the knight to your king, and f4 wins it.',
            },
          ],
        },
      ],
      plan:
        'Next comes …f6 to break up the e5 pawn; after exf6, take back with the queen and use the half-open f-file. …Bc5 is another idea, hitting f2 together with the g4 knight. Slightly better for you (Stockfish about −0.5).',
    },
    {
      id: 'b-scotch-bg5',
      name: 'Scotch Four Knights: 7.Bg5',
      group: '4.d4 — Scotch Four Knights',
      story:
        'White pins your f6 knight before playing Bd3. Ask the bishop with …h6: against Bh4, castle; if it takes on f6, recapture with the queen and enjoy the bishop pair.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6',
        {
          san: 'Bg5',
          why: 'White pins the f6 knight against your queen straight away.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Put the question to the bishop: keep the pin or give up the bishop pair.',
          arrows: ['h6g5:r'],
          detail: 'If 8.Bxf6, take back …Qxf6: you have the bishop pair, and your queen and b4 bishop both hit the c3 knight.',
          avoid: [
            {
              san: 'd5',
              why: '7…d5?! 8.Qd4! hits the b4 bishop and the pinned f6 knight at once, and White soon wins the d5 pawn.',
            },
          ],
        },
        {
          san: 'Bh4',
          why: 'The bishop keeps the pin.',
        },
        {
          san: 'O-O',
          why: 'Castle first; …g5 is always there if the pin starts to hurt.',
        },
      ],
      plan:
        'Next comes …d5, as in the main line. If White pushes e5, hit back with …d5 or …Re8. Level (Stockfish about −0.15).',
    },
    {
      id: 'b-scotch-7e5',
      name: 'Scotch Four Knights: 7.e5',
      group: '4.d4 — Scotch Four Knights',
      story:
        'White kicks the f6 knight at once. …Qe7 pins the e5 pawn to White\'s king, so it can\'t take the knight; after Qe2, centralise with …Nd5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6',
        {
          san: 'e5',
          why: 'White pushes straight away to drive your f6 knight back.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Qe7',
          why: 'Pin the e5 pawn: taking your knight would expose White\'s king to the queen.',
          arrows: ['e7e5:r', 'e5e1:y'],
          avoid: [
            {
              san: 'Ne4',
              why: '7…Ne4? 8.Qg4 attacks the e4 knight and g7, and you lose material.',
            },
            {
              san: 'Nd5',
              why: '7…Nd5? 8.Qg4 attacks g7: 8…O-O allows 9.Bh6, winning the exchange, and 8…Kf8 gives up castling. …Qe7 is about a pawn better.',
            },
          ],
        },
        {
          san: 'Qe2',
          why: 'White breaks the pin by blocking on e2.',
        },
        {
          san: 'Nd5',
          why: 'Centralise the knight, out of the pawn\'s reach, eyeing c3.',
          arrows: ['d5c3:r'],
        },
      ],
      plan:
        'Swap on c3, castle and put a rook on e8; then …d6 breaks up the e5 pawn. Your pieces are freer and the e5 pawn needs looking after (Stockfish about −0.65).',
    },
    {
      id: 'b-scotch-qd4',
      name: 'Scotch Four Knights: 7.Qd4',
      group: '4.d4 — Scotch Four Knights',
      story: 'White brings the queen out early to hit your b4 bishop. …Qe7 guards it and adds pressure on e4; then …Bc5 drives the queen away.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4', 'exd4', 'Nxd4', 'Bb4', 'Nxc6', 'bxc6',
        {
          san: 'Qd4',
          why: 'White centralises the queen and attacks the b4 bishop.',
          arrows: ['d4b4:r'],
        },
        {
          san: 'Qe7',
          why: 'Guard the bishop and hit e4, which the pinned c3 knight can\'t defend.',
          arrows: ['e7b4', 'e7e4:r'],
          avoid: [
            {
              san: 'c5',
              why: '7…c5? 8.Qe5+ leaves you a choice between a queen trade, after which your loose queenside pawns leave you worse in the ending, and 8…Kf8, which is worse still.',
            },
            {
              san: 'Bxc3+',
              why: '7…Bxc3+? 8.Qxc3 hands White the bishop pair for nothing.',
            },
          ],
        },
      ],
      plan:
        'Next …Bc5 hits the queen (after 8.f3, 8.Bd3 or 8.Bd2), then castle and strike with …d5. If White leaves e4 hanging, as 8.Bg5? does, take it with check: …Qxe4+. Slightly better for you (Stockfish about −0.5).',
    },
    {
      id: 'b-belgrade',
      name: 'Belgrade Gambit',
      group: '4.d4 — Scotch Four Knights',
      story:
        'After d4 exd4, White plays Nd5, gambitting the pawn. Stay calm: …Be7 and castle, keeping the extra pawn without walking into tricks.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd4', 'exd4',
        {
          san: 'Nd5',
          why: 'The Belgrade Gambit: White sacrifices the pawn for fast, tricky play.',
          arrows: ['d5f6:r'],
        },
        {
          san: 'Be7',
          why: 'Stay solid: develop and get ready to castle. No need to grab more.',
          detail: '5…Nxe4 is playable but leads into wild tactics. …Be7 is the calm, safe choice.',
        },
      ],
      plan:
        'Castle, then …d6 and …Nxd5 at a good moment. If White regains the d4 pawn, you have easy equality. If not, you\'re a pawn up. Don\'t chase tactics; develop.',
    },

    // ─────────────────────────────── 4.Bc4 Italian Four Knights
    {
      id: 'b-italian-fork',
      name: 'Italian: the fork trick',
      group: '4.Bc4 — Italian Four Knights',
      story:
        'White plays Bc4 and leaves e4 guarded only by the knight. You take …Nxe4, and …d5 forks bishop and knight. You get your piece back with full equality.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6',
        {
          san: 'Bc4',
          why: 'The Italian Four Knights: White aims at f7, but e4 is now loose.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nxe4',
          why: 'The fork trick: take e4, because …d5 will fork bishop and knight.',
          arrows: ['f6e4', 'd7d5:b'],
          detail: 'Learn the pattern: bishop on c4 + knight on c3 guarding e4 = …Nxe4 and …d5 fork.',
        },
        {
          san: 'Nxe4',
          why: 'White takes the knight.',
        },
        {
          san: 'd5',
          why: 'Fork! The pawn hits the c4 bishop and the e4 knight.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
        {
          san: 'Bd3',
          why: 'White saves the bishop and defends the knight.',
        },
        {
          san: 'dxe4',
          why: 'Take the knight. Material is level again.',
        },
        {
          san: 'Bxe4',
          why: 'White takes back with the bishop.',
        },
        {
          san: 'Bd6',
          why: 'Guard e5 and develop, getting ready to castle.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'Castle, play …Nf6 or …Qe7, and …Re8. The position is equal and easy: you have no weaknesses and your bishops are free.',
    },
    {
      id: 'b-italian-bxd5',
      name: 'Italian: 6.Bxd5?',
      group: '4.Bc4 — Italian Four Knights',
      story: 'Half of club players take on d5 with the bishop. Take it with the queen and move it when the knight hits it: you have the bishop pair and the centre.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bc4', 'Nxe4', 'Nxe4', 'd5',
        {
          san: 'Bxd5',
          why: 'White takes the pawn with the bishop. It\'s a common mistake.',
        },
        {
          san: 'Qxd5',
          why: 'Take the bishop. Now you have the bishop pair and White still has a knight on e4 to look after.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'Nc3',
          why: 'White saves the knight and attacks your queen.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Qd6',
          why: 'Step back, still guarding e5 and keeping an eye on d3.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Develop with …Be6, …O-O-O and …f6 if needed. The bishop pair and your e5 pawn give you a clear edge (Stockfish about −1.4).',
    },
    {
      id: 'b-italian-bxd5-d3',
      name: 'Italian: 6.Bxd5? Qxd5 7.d3',
      group: '4.Bc4 — Italian Four Knights',
      story: 'After 6.Bxd5? Qxd5, White defends the e4 knight with d3 instead of moving it. Pin the f3 knight with …Bg4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bxd5', 'Qxd5',
        {
          san: 'd3',
          why: 'White guards the e4 knight with a pawn.',
        },
        {
          san: 'Bg4',
          why: 'Pin the f3 knight, which guards e5 and d4, and develop with tempo.',
          arrows: ['g4f3:r', 'f3d1:y'],
        },
      ],
      plan: 'Castle queenside, and play …f5 or …Qd7 to hit the e4 knight again. You have the bishop pair and a big lead in activity (Stockfish about −1.6).',
    },
    {
      id: 'b-italian-bb5',
      name: 'Italian: 6.Bb5?',
      group: '4.Bc4 — Italian Four Knights',
      story: 'White pins with Bb5 instead of saving the knight. Take the knight, and if White grabs e5, …Qg5 forks e5 and g2.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bc4', 'Nxe4', 'Nxe4', 'd5',
        {
          san: 'Bb5',
          why: 'White pins your c6 knight but leaves the e4 knight hanging.',
        },
        {
          san: 'dxe4',
          why: 'Take the free knight.',
        },
        {
          san: 'Nxe5',
          why: 'White grabs e5, hoping for Nxc6.',
        },
        {
          san: 'Qg5',
          why: 'Double attack: the queen hits the e5 knight and g2.',
          arrows: ['g5e5:r', 'g5g2:r'],
        },
      ],
      plan: 'Material is level for now, but the fork wins at least the g2 pawn (Stockfish about −3.5). After d4 Qxg2 Rf1, develop with …Bd6 and …Bh3, and keep the pin in mind: …Bd7 unpins the c6 knight.',
    },
    {
      id: 'b-italian-bxf7',
      name: 'Italian: 5.Bxf7+',
      group: '4.Bc4 — Italian Four Knights',
      story:
        'After …Nxe4, White gives the bishop on f7. Take it with the king, then …d5 builds a big centre, and you have the bishop pair.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bc4', 'Nxe4',
        {
          san: 'Bxf7+',
          why: 'White sacrifices the bishop to displace your king.',
        },
        {
          san: 'Kxf7',
          why: 'Take it: your king is quite safe and you get the bishop pair.',
        },
        {
          san: 'Nxe4',
          why: 'White recaptures the knight.',
        },
        {
          san: 'd5',
          why: 'Kick the knight. Your d5 and e5 pawns now form a big centre.',
          arrows: ['d5e4:r'],
        },
      ],
      plan:
        'Your king tucks away with …Kg8 (after …h6), and the rooks connect. You have two bishops and a strong pawn centre. White has nothing for it.',
    },
    {
      id: 'b-italian-oo',
      name: 'Italian: 5.O-O',
      group: '4.Bc4 — Italian Four Knights',
      story:
        'After …Nxe4, White castles instead. Swap on c3, then hold e5 with …f6. You\'ve won a pawn and your position is solid.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bc4', 'Nxe4',
        {
          san: 'O-O',
          why: 'White castles and hopes for piece play.',
        },
        {
          san: 'Nxc3',
          why: 'Trade off a White attacker before it can recapture on e4.',
        },
        {
          san: 'dxc3',
          why: 'White recaptures toward the centre, opening the d-file.',
        },
        {
          san: 'f6',
          why: 'Hold e5 firmly. The a2–g8 diagonal is a little weak but the pawn is worth it.',
          arrows: ['f6e5'],
        },
      ],
      plan:
        'Play …Qe7, …d6, …Be6 and …Qd7 to consolidate and castle queenside or kingside. You are a pawn up, so aim to neutralise White\'s bishop on c4 (…Be6 trades it off).',
    },
    {
      id: 'b-italian-d3',
      name: 'Italian: 5.d3',
      group: '4.Bc4 — Italian Four Knights',
      story: 'After …Nxe4, White hits the knight with d3 instead of taking it. Swap on c3 and take the centre with …d5: you are a clean pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bc4', 'Nxe4',
        {
          san: 'd3',
          why: 'White attacks the e4 knight with a pawn instead of taking it.',
          arrows: ['d3e4:r'],
        },
        {
          san: 'Nxc3',
          why: 'Swap knights and keep the extra pawn.',
        },
        {
          san: 'bxc3',
          why: 'White takes back with the b-pawn.',
        },
        {
          san: 'd5',
          why: 'Hit the c4 bishop and claim the centre.',
          arrows: ['d5c4:r'],
        },
        {
          san: 'Bb3',
          why: 'The bishop retreats to b3, staying on the a2–g8 diagonal.',
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle: White has nothing for the pawn.',
        },
      ],
      plan:
        'Castle, then …a5 (threatening …a4 against the b3 bishop) and …Be6. You have a healthy extra pawn and the bigger centre (Stockfish about −2.0).',
    },
    {
      id: 'b-italian-bb5-bxc6',
      name: 'Italian: 6.Bb5? dxe4 7.Bxc6+',
      group: '4.Bc4 — Italian Four Knights',
      story:
        'After 6.Bb5? dxe4, White swaps on c6 and grabs e5. …Qg5 forks the e5 knight and g2, and White\'s position falls apart.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bb5', 'dxe4',
        {
          san: 'Bxc6+',
          why: 'White gives up the bishop to break up your pawns and clear the way to e5.',
        },
        {
          san: 'bxc6',
          why: 'Take back with the b-pawn; anything else loses material.',
        },
        {
          san: 'Nxe5',
          why: 'White grabs the e5 pawn and eyes your c6 pawn.',
        },
        {
          san: 'Qg5',
          why: 'Fork: the queen attacks the e5 knight and g2 at once.',
          arrows: ['g5e5:r', 'g5g2:r'],
        },
      ],
      plan:
        'Take on g2 next. After 9.d4 Qxg2 10.Rf1, …Bh3 backs up your queen against the f1 rook; after 9.Nxc6 Qxg2 10.Rf1, …Bg4 attacks White\'s queen. Either way you win more material (Stockfish about −6).',
    },
    {
      id: 'b-italian-bb3',
      name: 'Italian: 6.Bb3?',
      group: '4.Bc4 — Italian Four Knights',
      story: 'After the fork, White saves the bishop with Bb3 and leaves the e4 knight. Take it: you are a pawn up, and your new e4 pawn chases White\'s last knight.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bc4', 'Nxe4', 'Nxe4', 'd5',
        {
          san: 'Bb3',
          why: 'White saves the bishop but leaves the e4 knight hanging.',
        },
        {
          san: 'dxe4',
          why: 'Take the knight: your pawn now attacks the f3 knight as well.',
          arrows: ['e4f3:r'],
        },
      ],
      plan:
        'The knight usually goes back to g1, and then …Qg5 hits g2. Develop quickly and castle: you are a pawn up and far ahead in development (Stockfish about −5.9).',
    },

    // ─────────────────────────────── 4.d3
    {
      id: 'b-d3',
      name: 'Quiet 4.d3',
      group: 'Other 4th moves',
      story: 'White plays the timid 4.d3. As against every slow move, hit the centre with …d5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6',
        {
          san: 'd3',
          why: 'White guards e4 with a pawn, but it\'s passive.',
        },
        {
          san: 'd5',
          why: 'White is slow, so take the centre at once.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White trades pawns in the centre.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight in the centre.',
        },
      ],
      plan: 'Develop with …Bb4 or …Be7, castle, and …f6 if you need to hold e5. You are already slightly better (Stockfish about −0.2): White\'s d3 pawn blocks the f1 bishop.',
    },
    {
      id: 'b-d3-bg5',
      name: 'Quiet 4.d3: 5.Bg5',
      group: 'Other 4th moves',
      story: 'White pins your f6 knight. Pin back with …Bb4, so the c3 knight can\'t defend e4, and take back on d5 with the queen.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd3', 'd5',
        {
          san: 'Bg5',
          why: 'White pins the f6 knight, one of the defenders of d5.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'Bb4',
          why: 'Pin back: the c3 knight can no longer guard e4, which your d5 pawn and f6 knight both attack.',
          arrows: ['b4c3:r', 'd5e4:r'],
          avoid: [
            {
              san: 'Be6',
              why: '5…Be6? 6.exd5 Bxd5 7.Nxd5 Qxd5 8.Bxf6 gxf6 wrecks your kingside pawns.',
            },
          ],
        },
        {
          san: 'exd5',
          why: 'White releases the tension before …dxe4 can land.',
        },
        {
          san: 'Qxd5',
          why: 'Recapture with the queen. The c3 knight is still pinned, and …e4 is in the air.',
          arrows: ['e5e4:b'],
        },
      ],
      plan:
        'Against 7.Be2, …e4 hits the f3 knight and the d3 pawn. Against 7.Bxf6, recapture …gxf6: your bishops and the pin on c3 are worth more than the doubled pawns. Slightly better for you (Stockfish about −0.55).',
    },
    {
      id: 'b-d3-be2',
      name: 'Quiet 4.d3: 5.Be2',
      group: 'Other 4th moves',
      story: 'White develops quietly with Be2. Gain space with …d4: the c3 knight has to move, and you develop calmly behind your pawns.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'd3', 'd5',
        {
          san: 'Be2',
          why: 'White calmly develops the bishop and keeps the tension.',
        },
        {
          san: 'd4',
          why: 'Gain space with tempo: the c3 knight has to move, and it usually goes back to b1.',
          arrows: ['d4c3:r'],
        },
        {
          san: 'Nb1',
          why: 'The knight goes back to b1, ready for d2 or a3.',
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and get ready to castle behind your d4 pawn.',
        },
      ],
      plan:
        'Castle, then …a5 and …Nd7–c5 to press on d3 and e4. White will try c3 or f4 to break your pawn chain, so keep the d4 pawn supported. Slightly better for you (Stockfish about −0.5).',
    },

    // ─────────────────────────────── 4.Nxe5 Halloween Gambit
    {
      id: 'b-halloween',
      name: 'Halloween Gambit',
      group: 'Other 4th moves',
      story:
        'White sacrifices a knight on e5 for a pawn storm. You retreat to g6 and g8. It looks ugly, but you\'re a whole piece up. Now develop fast and give back a pawn if you need to.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6',
        {
          san: 'Nxe5',
          why: 'The Halloween Gambit: White gives a knight for a pawn and a pawn storm.',
        },
        {
          san: 'Nxe5',
          why: 'Take the knight. You\'re a piece up.',
        },
        {
          san: 'd4',
          why: 'White chases your knight with pawns.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Ng6',
          why: 'Retreat to g6, out of the pawns\' way.',
        },
        {
          san: 'e5',
          why: 'White kicks your f6 knight too.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Ng8',
          why: 'Back home. It looks ugly, but you\'re a piece up and nothing is under attack.',
        },
      ],
      plan:
        'Get your pieces out fast. …d6 (or …d5) opens the c8 bishop, then …Be7, …Nh6 or …Ne7, and castle. Give back a pawn or two if you need to. A piece for two pawns is still winning once your pieces are out. The danger is only in the next few moves, so don\'t get greedy.',
    },

    // ─────────────────────────────── 4.g3 Glek
    {
      id: 'b-glek',
      name: 'Glek System (4.g3)',
      group: 'Other 4th moves',
      story:
        'White fianchettoes slowly with g3. You strike at once with …d5, trade on c3, and put your bishop on d6 to guard e5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6',
        {
          san: 'g3',
          why: 'The Glek System: a slow kingside fianchetto.',
        },
        {
          san: 'd5',
          why: 'White is slow, so hit the centre right away.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White trades.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight, centralising.',
        },
        {
          san: 'Bg2',
          why: 'White fianchettoes, pressuring d5 and the long diagonal.',
          arrows: ['g2d5:r'],
        },
        {
          san: 'Nxc3',
          why: 'Trade before Nxd5 or pressure on the long diagonal becomes a problem.',
        },
        {
          san: 'bxc3',
          why: 'White recaptures with the b-pawn.',
        },
        {
          san: 'Bd6',
          why: 'Guard e5 with the bishop and prepare to castle.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'Castle and play …Re8 or …Qe7 to hold e5. White\'s c3 pawns are a little weak. The position is equal and comfortable for you.',
    },

    // ─────────────────────────────── 4.a3, 4.Be2, 4.h3
    {
      id: 'b-a3',
      name: 'Gunsberg 4.a3',
      group: '4.a3, 4.Be2, 4.h3 — waiting moves',
      story:
        'White spends a move on a3 to keep your bishop off b4. Strike with …d5, as against every slow move: after the swaps on d5 your queen stands well in the centre.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6',
        {
          san: 'a3',
          why: 'The Gunsberg: White takes b4 away from your bishop before developing.',
          arrows: ['a3b4:r'],
        },
        {
          san: 'd5',
          why: 'White has spent a tempo on a pawn move, so take the centre at once.',
          arrows: ['d5e4:r'],
          avoid: [
            {
              san: 'Bc5',
              why: '4…Bc5? allows the fork trick: 5.Nxe5 Nxe5 6.d4 hits bishop and knight, and White\'s pawns take over the centre.',
            },
          ],
        },
        {
          san: 'exd5',
          why: 'White takes the pawn, the usual club reply.',
        },
        {
          san: 'Nxd5',
          why: 'Take back with the knight, which lands in the centre.',
        },
        {
          san: 'Nxd5',
          why: 'White swaps knights, hoping to chase your queen later.',
        },
        {
          san: 'Qxd5',
          why: 'Take back with the queen. It guards e5 from the centre.',
          arrows: ['d5e5'],
        },
      ],
      plan:
        'Develop with …Bf5 or …Be7 and castle; …Bf5 and long castling is the most active plan. If c4 hits the queen, drop it to d6, where it still guards e5. Here a3 is just a lost move: slightly better for you (Stockfish about −0.7).',
    },
    {
      id: 'b-a3-bb5',
      name: 'Gunsberg 4.a3 d5 5.Bb5',
      group: '4.a3, 4.Be2, 4.h3 — waiting moves',
      story: 'White pins the c6 knight instead of taking on d5. Push past with …d4, kick the knight and guard e5 with …Bd6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'a3', 'd5',
        {
          san: 'Bb5',
          why: 'White pins your c6 knight to the king, so it can\'t guard e5.',
          arrows: ['b5c6:r', 'c6e5:y'],
        },
        {
          san: 'd4',
          why: 'Gain space with tempo: the pawn hits the c3 knight.',
          arrows: ['d4c3:r'],
          avoid: [
            {
              san: 'dxe4',
              why: '5…dxe4? 6.Nxe5 hits the pinned c6 knight a second time, and White is clearly better.',
            },
          ],
        },
        {
          san: 'Ne2',
          why: 'The knight steps back to e2, from where it can go to g3.',
        },
        {
          san: 'Bd6',
          why: 'Guard e5 with the bishop, so it no longer relies on the pinned c6 knight, and get ready to castle.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'Castle. If White takes on c6, recapture with the b-pawn and play …Nd7, …c5 and …a5: your pawns take space on both wings. Level (Stockfish about 0.0).',
    },
    {
      id: 'b-be2-nxd5',
      name: '4.Be2 d5 5.exd5 Nxd5 6.Nxd5',
      group: '4.a3, 4.Be2, 4.h3 — waiting moves',
      story: 'White develops modestly with Be2. Hit back with …d5, and if White swaps knights on d5, your queen recaptures and takes up a fine central post.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6',
        {
          san: 'Be2',
          why: 'White develops quietly and gets ready to castle.',
        },
        {
          san: 'd5',
          why: 'Another slow move, so take your share of the centre.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White swaps pawns.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight, which now eyes c3.',
          arrows: ['d5c3'],
        },
        {
          san: 'Nxd5',
          why: 'White trades knights at once.',
        },
        {
          san: 'Qxd5',
          why: 'Recapture with the queen, guarding e5 from d5.',
          arrows: ['d5e5'],
        },
      ],
      plan:
        'Develop with …Bf5 and castle long, then push …e4 to gain space against d3 (for example 7.O-O Bf5 8.d3 O-O-O). White\'s Be2 is passive here: slightly better for you (Stockfish about −0.65).',
    },
    {
      id: 'b-be2-oo',
      name: '4.Be2 d5 5.exd5 Nxd5 6.O-O',
      group: '4.a3, 4.Be2, 4.h3 — waiting moves',
      story: 'White castles instead of swapping. Trade on c3, then guard e5 with …Bd6, as against the Glek.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Be2', 'd5', 'exd5', 'Nxd5',
        {
          san: 'O-O',
          why: 'White castles and leaves the knights facing each other.',
        },
        {
          san: 'Nxc3',
          why: 'Trade knights: whichever pawn takes back, White\'s c-pawns end up doubled.',
        },
        {
          san: 'bxc3',
          why: 'White recaptures toward the centre, ready for d4.',
        },
        {
          san: 'Bd6',
          why: 'Guard e5 with the bishop, as against the Glek, and clear the way to castle.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'Castle next, whatever White does, then …Re8 and …h6. Against d4, keep e5 guarded and swap on d4 only when it helps you. White\'s doubled c-pawns are a long-term target. Level (Stockfish about −0.05).',
    },
    {
      id: 'b-h3',
      name: '4.h3',
      group: '4.a3, 4.Be2, 4.h3 — waiting moves',
      story: 'White spends a move on h3. Hit back with …d5: after the swaps on d5 you have the same easy game as against 4.a3.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6',
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4 before they happen.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'd5',
          why: 'h3 does nothing for White\'s development, so claim the centre.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White trades in the centre, as most club players do.',
        },
        {
          san: 'Nxd5',
          why: 'Retake with the knight, which now hits c3.',
          arrows: ['d5c3:r'],
        },
        {
          san: 'Nxd5',
          why: 'White offers a swap of knights.',
        },
        {
          san: 'Qxd5',
          why: 'Recapture with the queen, keeping an eye on e5.',
          arrows: ['d5e5'],
        },
      ],
      plan:
        'As against 4.a3: …Bf5 (h3 has already ruled out …Bg4), then castle. If 6.Bb5 instead, swap on c3 and guard e5 with …Bd6. You are already clearly better (Stockfish about −1.2).',
    },
  ],
};
