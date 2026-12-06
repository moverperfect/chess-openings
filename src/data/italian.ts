import type { Repertoire } from './types';
import { italianMeta } from './italian.meta';
import { whiteTrunk } from './trunks';

export const italianRepertoire: Repertoire = {
  ...italianMeta,
  intro:
    'Your bishop aims at f7 and you build a quiet Italian setup: d3, O-O, h3 and a3/a4. It\'s a slow, manoeuvring game. ' +
    'The one thing to know by heart is Black\'s fork trick, 4…Nxe4, and how to meet it.',
  principles: [
    {
      title: 'Know the fork trick',
      body: 'With your bishop on c4, e4 is only guarded by the c3 knight. 4…Nxe4 5.Nxe4 d5 forks bishop and knight. Answer with 6.Bd3, and never 6.Bxd5?.',
    },
    {
      title: 'The quiet Italian setup',
      body: 'Against …Bc5, …Bb4 or …Be7, play d3, O-O and h3, then a3 or a4. Solid pawns, safe king, and no targets for Black.',
    },
    {
      title: 'h3 stops …Bg4 and …Ng4',
      body: 'Once you castle, a pin on your f3 knight is Black\'s most annoying idea. h3 takes away g4 from both the bishop and the knight.',
    },
    {
      title: 'Give the bishop a home on a2',
      body: 'Black often tries …Na5 to trade off your c4 bishop. a3 or a4 lets it drop back to a2 and keep aiming at f7.',
    },
    {
      title: 'Punish …d6 with Ng5',
      body: 'If Black shuts in the f8 bishop with …d6, f7 has only the king to defend it. Ng5 attacks it twice at once.',
    },
  ],
  lines: [
    // ─────────────────────────────── 4...Bc5
    {
      id: 'wi-bc5',
      name: '4…Bc5: quiet Italian',
      group: '4…Bc5 — the Italian',
      story: 'Black puts the bishop on c5 too. You play the quiet setup: d3, castle, and h3 to take away g4.',
      moves: [
        ...italianMeta.trunk,
        {
          san: 'Bc4',
          why: 'The Italian Four Knights: the bishop aims at f7, the weakest point in Black\'s camp.',
          arrows: ['c4f7:r'],
          detail: 'The one drawback is that e4 is no longer defended by the bishop, which lets Black try the fork trick 4…Nxe4.',
        },
        {
          san: 'Bc5',
          why: 'Black mirrors you, aiming at f2.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'd3',
          why: 'Guard e4 with a pawn and open the c1 bishop.',
          arrows: ['d3e4', 'c1g5:b'],
          detail: 'Played in about half of club games and most master games. Stockfish rates it as good as anything.',
        },
        {
          san: 'd6',
          why: 'Black does the same: guards e5 and frees the c8 bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle before any fighting starts.',
        },
        {
          san: 'O-O',
          why: 'Black castles too.',
        },
        {
          san: 'h3',
          why: 'Stop …Bg4 and …Ng4 before they become annoying.',
          arrows: ['c8g4:r', 'f6g4:r'],
        },
      ],
      plan:
        'Play a3 (so …Na5 can be met with Ba2), Re1, and Be3 to trade off Black\'s strong c5 bishop. Later, Ne2–g3 or Nd5 gets your knights going. This is a slow game: improve every piece before opening the position with d4.',
    },
    {
      id: 'wi-bc5-oo',
      name: '4…Bc5 5.d3 O-O',
      group: '4…Bc5 — the Italian',
      story: 'Black castles before …d6. Castle too, and after …d6 you play h3, reaching the same position as the main line.',
      moves: [
        ...whiteTrunk,
        'Bc4', 'Bc5', 'd3',
        {
          san: 'O-O',
          why: 'Black castles before …d6.',
        },
        {
          san: 'O-O',
          why: 'Castle too.',
        },
        {
          san: 'd6',
          why: 'Black guards e5. This is the main-line position.',
        },
        'h3',
      ],
      plan: 'This is the same position as the 4…Bc5 main line: a3, Re1, Be3, then manoeuvre.',
    },
    {
      id: 'wi-bc5-h6',
      name: '4…Bc5 5.d3 h6',
      group: '4…Bc5 — the Italian',
      story: 'Black stops Bg5 and Ng5 with …h6. Castle and keep the same setup.',
      moves: [
        ...whiteTrunk,
        'Bc4', 'Bc5', 'd3',
        {
          san: 'h6',
          why: 'Black takes g5 away from your bishop and knight.',
        },
        {
          san: 'O-O',
          why: 'Castle. Black has spent a move on a pawn, so you are a little ahead in development.',
        },
      ],
      plan: 'The same setup: h3 or a3, Re1 and Be3. Since …h6 slightly weakens Black\'s kingside, keep Nh4–f5 in mind.',
    },

    {
      id: 'wi-bc5-bg4',
      name: '4…Bc5: 6…Bg4 pin',
      group: '4…Bc5 — the Italian',
      story: 'Black pins your f3 knight before you can play h3. Ask the bishop straight away, and if it takes, your queen recaptures and eyes f7.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3', 'd6', 'O-O',
        {
          san: 'Bg4',
          why: 'Black pins your f3 knight to the queen.',
          arrows: ['g4f3:r', 'f3d1:y'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once: take or retreat.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bxf3',
          why: 'Black trades bishop for knight, which gives you the bishop pair.',
        },
        {
          san: 'Qxf3',
          why: 'Recapture with the queen, which now eyes f7 with your bishop.',
          arrows: ['f3f7:r', 'c4f7:r'],
        },
      ],
      plan: 'You have the bishop pair. Meet …Nd4 with Qd1 (then c3 kicks it), and play Na4 or Be3 to trade the c5 bishop. Stockfish about +0.4, with an easy position.',
    },
    {
      id: 'wi-bc5-bh5',
      name: '4…Bc5: 6…Bg4 7.h3 Bh5',
      group: '4…Bc5 — the Italian',
      story: 'Black keeps the pin with …Bh5. Jump into d5 and trade off the f6 knight, the piece that makes the pin annoying.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3', 'd6', 'O-O', 'Bg4', 'h3',
        {
          san: 'Bh5',
          why: 'Black keeps the pin on your f3 knight.',
          arrows: ['h5f3:r', 'f3d1:y'],
        },
        {
          san: 'Nd5',
          why: 'Jump into the centre and challenge the f6 knight. After …Nxd5 Bxd5 your bishop is superb.',
          arrows: ['d5f6:r', 'c4d5:b'],
          avoid: [{ san: 'g4', why: 'Playable, but it invites the …Nxg4 hxg4 Bxg4 piece sacrifice (Stockfish: equal) and loosens your king for good. Nd5 is simpler.' }],
        },
      ],
      plan: 'After …Nxd5 Bxd5, play c3, Be3 and Qb3 or a4. If Black ever takes on f3, recapture with the queen. Stockfish about +0.1: level, but your pieces are the more comfortable ones.',
    },
    {
      id: 'wi-bc5-d6-h6',
      name: '4…Bc5: 6…h6',
      group: '4…Bc5 — the Italian',
      story: 'Black spends a move on …h6. Use it to trade off the strong c5 bishop with Na4.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3', 'd6', 'O-O',
        {
          san: 'h6',
          why: 'Black stops Bg5 and Ng5.',
        },
        {
          san: 'Na4',
          why: 'Chase the c5 bishop: it is Black\'s best piece.',
          arrows: ['a4c5:r', 'a4b6:y'],
        },
      ],
      plan: 'After …Bb6 play c3 and Nxb6, getting the bishop pair, then Bb3, Re1 and d4 later. Stockfish about +0.1: a slow, pleasant game.',
    },
    {
      id: 'wi-bc5-oo-h6',
      name: '4…Bc5 5.d3 O-O 6.O-O h6',
      group: '4…Bc5 — the Italian',
      story: 'Black castles and then plays …h6. Answer with h3 of your own and keep the quiet setup.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3', 'O-O', 'O-O',
        {
          san: 'h6',
          why: 'Black takes g5 away from your pieces.',
        },
        {
          san: 'h3',
          why: 'Take g4 away from Black\'s pieces too.',
          arrows: ['h3g4'],
        },
      ],
      plan: 'a4, Re1 and Be3 or Nd5. Both sides are solid; you are slightly more active. Stockfish about +0.15.',
    },
    {
      id: 'wi-bc5-a6',
      name: '4…Bc5 5.d3 a6',
      group: '4…Bc5 — the Italian',
      story: 'Black makes room for the c5 bishop to drop back to a7. Castle and keep the quiet set-up.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3',
        {
          san: 'a6',
          why: 'Black makes a home on a7 for the c5 bishop.',
          arrows: ['c5a7:b'],
        },
        {
          san: 'O-O',
          why: 'Castle before anything else.',
        },
      ],
      plan: 'After …d6 or …O-O, play a4, h3 and Re1, as in the main line. Nd5 to swap a pair of knights is also good. Stockfish about +0.1.',
    },
    {
      id: 'wi-bc5-be6',
      name: '4…Bc5 5.d3 d6 6.O-O Be6',
      group: '4…Bc5 — the Italian',
      story: 'Black challenges your bishop with …Be6. Drop it back to b3: if Black takes, axb3 gives your rook the half-open a-file.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3', 'd6', 'O-O',
        {
          san: 'Be6',
          why: 'Black offers to swap light-squared bishops.',
          arrows: ['e6c4:r'],
        },
        {
          san: 'Bb3',
          why: 'Keep the bishop on the diagonal: after …Bxb3 axb3, your rook on a1 joins in.',
          arrows: ['b3e6:r'],
          detail: 'Bxe6 fxe6 is also fine, but it gives Black an extra pawn in the centre and the half-open f-file.',
        },
      ],
      plan: 'Be3 to swap the c5 bishop, h3 and Re1; later d4. If Black castles, Na4 can trade off the c5 bishop too. Level, but your pieces are the more comfortable ones.',
    },
    {
      id: 'wi-bc5-ng4',
      name: '4…Bc5 5.d3 Ng4',
      group: '4…Bc5 — the Italian',
      story: 'Black jumps at f2 with the knight. Just castle: f2 is guarded twice and …Nxf2 loses two pieces for a rook.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3',
        {
          san: 'Ng4',
          why: 'Black aims the knight and the bishop at f2.',
          arrows: ['g4f2:r', 'c5f2:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: f2 is now guarded by the rook and the king.',
          arrows: ['f1f2', 'g1f2'],
          detail: 'Bxf7+ Kxf7 Ng5+ also works, but castling is simpler and nearly as strong.',
        },
      ],
      plan: '…Nxf2? Rxf2 Bxf2+ Kxf2 gives you two pieces for a rook and pawn. Otherwise Nd5 and h3 drive the knight back, and Black has lost time. Stockfish about +0.8.',
    },
    {
      id: 'wi-bc5-oo-a6',
      name: '4…Bc5 5.d3 O-O 6.O-O a6',
      group: '4…Bc5 — the Italian',
      story: 'Black prepares …b5. Stop it with a4, and after …d6 play h3, as in the main line.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3', 'O-O', 'O-O',
        {
          san: 'a6',
          why: 'Black prepares …b5 to chase your bishop.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'a4',
          why: 'Take b5 away, so the bishop stays on its diagonal.',
          arrows: ['a4b5'],
        },
        {
          san: 'd6',
          why: 'Black guards e5.',
        },
        {
          san: 'h3',
          why: 'Take g4 from Black\'s bishop and knight.',
          arrows: ['h3g4'],
        },
      ],
      plan: 'Re1, Be3 and Nd5, or Ba2 to keep the bishop safe from …Na5. Black has no targets. Level, with an easy plan.',
    },
    {
      id: 'wi-bc5-d6-a6',
      name: '4…Bc5 5.d3 d6 6.O-O a6',
      group: '4…Bc5 — the Italian',
      story: 'Black plays …a6 before castling. a4 stops …b5, the same as against 5…O-O.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bc5', 'd3', 'd6', 'O-O',
        {
          san: 'a6',
          why: 'Black prepares …b5.',
        },
        {
          san: 'a4',
          why: 'Stop …b5 and keep your bishop on its diagonal.',
          arrows: ['a4b5'],
        },
      ],
      plan: 'After …O-O, h3 is the 5…O-O line. Against …Bg4, h3 asks the bishop; against …h6, Be3 swaps off the c5 bishop. Stockfish about +0.1.',
    },
    {
      id: 'wi-h6',
      name: '4…h6',
      group: 'Other 4th moves',
      story: 'Black plays …h6 before developing. That\'s slow, so open the centre with d4 and take back with the knight.',
      moves: [
        ...whiteTrunk, 'Bc4',
        {
          san: 'h6',
          why: 'A cautious move to stop Ng5, but it loses time.',
        },
        {
          san: 'd4',
          why: 'Black is slow, so open the centre now.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Black takes.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture with the knight in the centre, as in the Scotch.',
        },
      ],
      plan: 'This is a Scotch-style position where Black has spent a move on …h6. Answer …Bb4 with Nxc6 and O-O, and use your lead in development. Stockfish about +0.6.',
    },

    // ─────────────────────────────── 4...Nxe4 fork trick
    {
      id: 'wi-nxe4',
      name: '4…Nxe4: the fork trick',
      group: '4…Nxe4 — the fork trick',
      story: 'Black takes on e4, and …d5 forks your bishop and knight. You drop the bishop back to d3 (never take on d5), the pieces come off, and material ends up level in an equal game.',
      moves: [
        ...whiteTrunk,
        'Bc4',
        {
          san: 'Nxe4',
          why: 'The fork trick: Black takes e4, planning …d5 to fork your bishop and knight.',
          arrows: ['d7d5:r', 'd5c4:y', 'd5e4:y'],
        },
        {
          san: 'Nxe4',
          why: 'Take the knight. You\'re a piece up for the moment.',
        },
        {
          san: 'd5',
          why: 'The fork: the pawn hits your c4 bishop and e4 knight.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
        {
          san: 'Bd3',
          why: 'Save the bishop and keep defending the e4 knight. Material stays level.',
          arrows: ['d3e4'],
          avoid: [
            {
              san: 'Bxd5',
              why: 'Half of club players play this, and it\'s bad. After 6.Bxd5? Qxd5 Black has the bishop pair and a big centre, and your e4 knight is attacked again (Stockfish: about −1.5).',
            },
          ],
        },
        {
          san: 'dxe4',
          why: 'Black takes the knight.',
        },
        {
          san: 'Bxe4',
          why: 'Recapture. Material is level again.',
        },
        {
          san: 'Bd6',
          why: 'Black guards e5 and gets ready to castle.',
        },
        {
          san: 'O-O',
          why: 'Castle and get your king safe.',
        },
        {
          san: 'O-O',
          why: 'Black castles too.',
        },
        {
          san: 'Re1',
          why: 'Put the rook on the open e-file behind your bishop, pressing on e5.',
          arrows: ['e1e5:r'],
        },
      ],
      plan: 'The position is level. Play d4 or c3–d4 to trade off Black\'s e5 pawn, and put your bishop on b1 or d3 to aim at Black\'s king. Watch for …f5, which hits your e4 bishop.',
    },

    {
      id: 'wi-nxe4-bc5',
      name: '4…Nxe4: 7…Bc5',
      group: '4…Nxe4 — the fork trick',
      story: 'After the fork trick, Black puts the bishop on c5 instead of d6. Castle and play d3: your position is a little better.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bd3', 'dxe4', 'Bxe4',
        {
          san: 'Bc5',
          why: 'Black develops actively, aiming at f2, but leaves e5 less protected.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'O-O',
          why: 'Castle and get your king safe before opening the centre.',
        },
      ],
      plan: 'd3, c3 and b4 gain space and push Black\'s bishop around. Re1 hits e5. Stockfish about +0.2.',
    },

    {
      id: 'wi-nxe4-f5',
      name: '4…Nxe4: 7…f5',
      group: '4…Nxe4 — the fork trick',
      story: 'After the fork trick, Black hits your e4 bishop with …f5. Take on c6 with check first, then grab e5. If the queen comes to d5, castle: …Qxe5 runs into Re1.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bd3', 'dxe4', 'Bxe4',
        {
          san: 'f5',
          why: 'Black attacks your e4 bishop with a pawn.',
          arrows: ['f5e4:r'],
        },
        {
          san: 'Bxc6+',
          why: 'Take with check before retreating: the c6 knight is e5\'s only guard.',
          arrows: ['c6e5:y'],
          avoid: [
            {
              san: 'Bd3',
              why: 'A blunder: …e4 forks the bishop and the f3 knight (Stockfish about −5.8).',
            },
          ],
        },
        {
          san: 'bxc6',
          why: 'Black recaptures.',
        },
        {
          san: 'Nxe5',
          why: 'Take the e5 pawn: you are a pawn up and Black\'s queenside pawns are split.',
        },
        {
          san: 'Qd5',
          why: 'Black hits the e5 knight and g2.',
          arrows: ['d5e5:r', 'd5g2:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: g2 is safe, and if …Qxe5, Re1 pins the queen to the king.',
          arrows: ['f1e1:b'],
        },
      ],
      plan: '…Qxe5? loses the queen to Re1. Against …Bd6 or …Be7, Qh5+ wins material: after …g6, Nxg6 hits the h8 rook, and after …Kf8, Ng6+ hxg6 Qxh8+ wins the exchange. Against …Ba6, check at once with Qh5+, before Black can castle queenside; against …Be6, which could block on f7, play Re1 first and check next. Either way Black\'s king stays stuck in the centre. Stockfish about +5.',
    },
    {
      id: 'wi-nxe4-bg4',
      name: '4…Nxe4: 7…Bg4',
      group: '4…Nxe4 — the fork trick',
      story: 'After the fork trick, Black pins your f3 knight. Ask the bishop with h3, then c3; after …Bc5, Qb3 hits b7 and f7.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bd3', 'dxe4', 'Bxe4',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight to your queen.',
          arrows: ['g4f3:r', 'f3d1:y'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bh5',
          why: 'Black keeps the pin.',
        },
        {
          san: 'c3',
          why: 'Make room for Qb3, which hits b7 and f7, and keep the c6 knight out of d4.',
          arrows: ['d1b3:b'],
          detail: 'If …Na5, don\'t put the queen on b3, where …Nxb3 takes it: castle and push d4 instead.',
        },
        {
          san: 'Bc5',
          why: 'Black develops toward f2.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'Qb3',
          why: 'Hit b7 and f7 at once.',
          arrows: ['b3b7:r', 'b3f7:r'],
        },
      ],
      plan: 'Black has to spend time guarding b7. After …Bb6, castle and play d4. Your bishop on e4 and queen on b3 press on Black\'s queenside. Stockfish about +0.5.',
    },
    {
      id: 'wi-nxe4-bd7',
      name: '4…Nxe4: 7…Bd7',
      group: '4…Nxe4 — the fork trick',
      story: 'After the fork trick, Black develops with …Bd7 and …Bd6. Castle and strike with d4; after …exd4, Bg5 hits the queen, and Black usually blocks with …f6, weakening the kingside.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bd3', 'dxe4', 'Bxe4',
        {
          san: 'Bd7',
          why: 'Black develops the bishop quietly, keeping …Bd6 and …O-O for later.',
        },
        {
          san: 'O-O',
          why: 'Castle first.',
        },
        {
          san: 'Bd6',
          why: 'Black guards e5 with the bishop.',
          arrows: ['d6e5'],
        },
        {
          san: 'd4',
          why: 'Open the centre: …Nxd4 Nxd4 exd4 lets your bishop take on b7.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Black takes on d4.',
        },
        {
          san: 'Bg5',
          why: 'Hit the queen before taking back on d4.',
          arrows: ['g5d8:r'],
          avoid: [
            {
              san: 'Nxd4',
              why: 'The natural recapture, but it lets Black swap pieces and equalise (Stockfish +0.2 at most, against +0.6 for Bg5).',
            },
          ],
        },
        {
          san: 'f6',
          why: 'Black blocks, but weakens the e6 square and the king.',
          arrows: ['e6:y'],
        },
        {
          san: 'Bh4',
          why: 'Drop back to h4, ready for Bg3 against the d6 bishop.',
          arrows: ['h4g3:b'],
        },
      ],
      plan: 'Nxd4 next wins the pawn back, then Re1 on the open e-file. Black\'s …f6 has left e6 and the king\'s diagonal weak. Stockfish about +0.7.',
    },
    {
      id: 'wi-nxe4-bd6-bd7',
      name: '4…Nxe4: 7…Bd6 8.O-O Bd7',
      group: '4…Nxe4 — the fork trick',
      story: 'Black plays …Bd7 instead of castling. Strike with d4 at once: it is the 7…Bd7 line by another move order.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bd3', 'dxe4', 'Bxe4', 'Bd6', 'O-O',
        {
          san: 'Bd7',
          why: 'Black develops instead of castling.',
        },
        'd4',
      ],
      plan: 'This is the same position as 7…Bd7 8.O-O Bd6 9.d4. After …exd4, Bg5 hits the queen, then Nxd4 and Re1.',
    },
    {
      id: 'wi-nxe4-bd6-bg4',
      name: '4…Nxe4: 7…Bd6 8.O-O Bg4',
      group: '4…Nxe4 — the fork trick',
      story: 'Black pins your knight instead of castling. Ask the bishop with h3, then play c3: Qb3 comes once Black has castled, and d4 if …Na5 comes first.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bd3', 'dxe4', 'Bxe4', 'Bd6', 'O-O',
        {
          san: 'Bg4',
          why: 'Black pins your f3 knight.',
          arrows: ['g4f3:r', 'f3d1:y'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop straight away.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bh5',
          why: 'Black keeps the pin on your knight.',
        },
        {
          san: 'c3',
          why: 'Make room for the queen on b3 and prepare d4.',
          arrows: ['d1b3:b'],
        },
      ],
      plan: 'After …O-O, Qb3 hits b7; if …Na5 then hits the queen, it steps to b5 or a4, and d4 later opens the centre. If …Na5 comes before castling, keep the queen off b3, where …Nxb3 would take it: push d4 instead. Level after …O-O (Stockfish 0.0), but Black\'s pieces need care.',
    },
    {
      id: 'wi-nxe4-6f5',
      name: '4…Nxe4: 6…f5',
      group: '4…Nxe4 — the fork trick',
      story: 'Black hits the e4 knight again with …f5 instead of taking it. Drop the knight back to c3; after …e4, Bb5 and Qxf3 leave material level and Black\'s king loose.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bd3',
        {
          san: 'f5',
          why: 'Black hits the e4 knight again with a pawn.',
          arrows: ['f5e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Retreat to c3, the knight\'s safest square.',
          detail: 'Ng3 and Neg5 are possible too, but Nc3 keeps an eye on d5 and b5.',
        },
        {
          san: 'e4',
          why: 'Black forks your d3 bishop and f3 knight.',
          arrows: ['e4d3:r', 'e4f3:r'],
        },
        {
          san: 'Bb5',
          why: 'Save the bishop with a pin on the c6 knight.',
          arrows: ['b5c6:r', 'c6e8:y'],
        },
        {
          san: 'exf3',
          why: 'Black captures the knight.',
        },
        {
          san: 'Qxf3',
          why: 'Take back: material is level, and your queen hits d5 and f5.',
          arrows: ['f3d5:r', 'f3f5:r'],
        },
        {
          san: 'Be6',
          why: 'Black guards d5.',
          arrows: ['e6d5'],
        },
        {
          san: 'O-O',
          why: 'Castle and bring the rook to e1, toward Black\'s king.',
          arrows: ['f1e1:b'],
        },
      ],
      plan: 'Re1, d4 and Bf4: Black\'s king is still in the centre and the e-file is open. Bxc6+ at the right moment leaves Black\'s pawns split. Stockfish about +0.3.',
    },
    {
      id: 'wi-nxe4-nb4',
      name: '4…Nxe4: 6…Nb4',
      group: '4…Nxe4 — the fork trick',
      story: 'Black attacks your d3 bishop with the knight. Retreat the e4 knight to g3; after …e4, Be2 and Bxf3 leave material level.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Nxe4', 'Nxe4', 'd5', 'Bd3',
        {
          san: 'Nb4',
          why: 'Black attacks your d3 bishop with the knight.',
          arrows: ['b4d3:r'],
        },
        {
          san: 'Ng3',
          why: 'Save the knight first: if …Nxd3+, cxd3 and you have a solid centre.',
          arrows: ['g3e4'],
        },
        {
          san: 'e4',
          why: 'The pawn forks your bishop and knight.',
          arrows: ['e4d3:r', 'e4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Save the bishop: the f3 knight is lost, but you win the pawn back.',
        },
        {
          san: 'exf3',
          why: 'Black takes the knight on f3.',
        },
        {
          san: 'Bxf3',
          why: 'Recapture. Material is level and your bishop hits the d5 pawn.',
          arrows: ['f3d5:r'],
        },
      ],
      plan: 'Castle, Re1 and d4 or a3 to send the b4 knight back. The d5 pawn is a target for your f3 bishop. About level (Stockfish +0.2), with the easier game.',
    },
    // ─────────────────────────────── 4...Bb4
    {
      id: 'wi-bb4-bxc3',
      name: '4…Bb4 5.d3 Bxc3+',
      group: '4…Bb4',
      story: 'Black pins your knight and trades it off. You recapture toward the centre, castle, and play a Spanish-style game with the bishop pair.',
      moves: [
        ...whiteTrunk,
        'Bc4',
        {
          san: 'Bb4',
          why: 'Black pins your c3 knight, which guards e4.',
          arrows: ['b4c3:r', 'c3e4:y'],
        },
        {
          san: 'd3',
          why: 'Guard e4 with a pawn, so the pin doesn\'t matter.',
          arrows: ['d3e4'],
        },
        {
          san: 'Bxc3+',
          why: 'Black gives up the bishop to double your pawns.',
        },
        {
          san: 'bxc3',
          why: 'Recapture toward the centre. You get the bishop pair and an open b-file.',
          arrows: ['c3d4', 'b1b8:b'],
        },
        {
          san: 'd6',
          why: 'Black guards e5.',
        },
        {
          san: 'O-O',
          why: 'Castle. Your king is safe and the rook can come to e1 or b1.',
        },
      ],
      plan: 'Play Re1 and h3, then Bg5 to pin the f6 knight, or prepare d4. Your c3 pawn supports d4, and the bishop pair gets better as the centre opens.',
    },
    {
      id: 'wi-bb4-oo',
      name: '4…Bb4 5.d3 O-O',
      group: '4…Bb4',
      story: 'Black castles and keeps the pin. Castle too. If Black takes on c3 later, recapture with the b-pawn.',
      moves: [
        ...whiteTrunk,
        'Bc4', 'Bb4', 'd3',
        {
          san: 'O-O',
          why: 'Black castles and keeps the pin for now.',
        },
        {
          san: 'O-O',
          why: 'Castle. The c3 knight was only pinned to your king, so now it is free.',
        },
      ],
      plan: 'Next come Bg5, Ne2–g3 or a3 to ask the bishop a question. After …Bxc3 bxc3 you have the bishop pair, just as in the …Bxc3+ line.',
    },

    {
      id: 'wi-bb4-d6',
      name: '4…Bb4 5.d3 d6',
      group: '4…Bb4',
      story: 'Black keeps the pin and guards e5. Just castle; if …Na5 comes, drop the bishop back to b3.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bb4', 'd3',
        {
          san: 'd6',
          why: 'Black guards e5 and keeps the pin.',
        },
        {
          san: 'O-O',
          why: 'Castle: that ends the pin on c3.',
        },
      ],
      plan: 'Meet …Na5 with Bb3, and play Ne2–g3 or a3 to question the b4 bishop. Stockfish about +0.15.',
    },

    {
      id: 'wi-bb4-d5',
      name: '4…Bb4 5.d3 d5',
      group: '4…Bb4',
      story: 'Black strikes in the centre with …d5. Take, then break the pin with Bd2: after …Nxc3 bxc3 the b4 bishop has to move.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bb4', 'd3',
        {
          san: 'd5',
          why: 'Black hits your c4 bishop and e4 pawn at once.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take: the pawn was attacking your bishop.',
          avoid: [
            {
              san: 'Bb5',
              why: 'It saves the bishop but hands Black the better centre (Stockfish −0.4, against +0.1 for exd5).',
            },
          ],
        },
        {
          san: 'Nxd5',
          why: 'Black recaptures, and the knight eyes your pinned c3 knight.',
          arrows: ['d5c3:r'],
        },
        {
          san: 'Bd2',
          why: 'Break the pin, so the c3 knight is guarded twice.',
          arrows: ['d2c3'],
          detail: 'Castling is just as good, but it allows …Nxc3 bxc3 Bxc3, a sharp line where you must find Ng5. Bd2 keeps it simple.',
        },
        {
          san: 'Nxc3',
          why: 'Black swaps knights.',
        },
        {
          san: 'bxc3',
          why: 'Recapture toward the centre: the c3 pawn also hits the b4 bishop.',
          arrows: ['c3b4:r'],
        },
      ],
      plan: 'The bishop has to move. Then castle, Qe2 and Rb1. If Black took on c3 with the bishop instead, recapture bxc3: you have the bishop pair. Close to level (Stockfish +0.3), and easy to play.',
    },
    {
      id: 'wi-bb4-h6',
      name: '4…Bb4 5.d3 h6',
      group: '4…Bb4',
      story: 'Black stops Bg5 with …h6. Castle and keep the quiet set-up.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bb4', 'd3',
        {
          san: 'h6',
          why: 'Black takes g5 away from your bishop and knight.',
        },
        {
          san: 'O-O',
          why: 'Castle: that ends the pin on c3, and Black has spent a move on …h6.',
        },
      ],
      plan: 'After …Bxc3 bxc3, Re1, Nd2–f1–g3 or h3, as in the …Bxc3 lines. After …O-O or …d6, Ne2–g3 or Nd5 asks the b4 bishop to decide. Stockfish about +0.2.',
    },
    {
      id: 'wi-bb4-bxc3-oo',
      name: '4…Bb4 5.d3 Bxc3+ 6.bxc3 O-O',
      group: '4…Bb4',
      story: 'Black trades on c3 and castles. Castle too; if Black strikes with …d5, take and put the rook on e1 against e5.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bb4', 'd3', 'Bxc3+', 'bxc3',
        {
          san: 'O-O',
          why: 'Black castles before …d6.',
        },
        {
          san: 'O-O',
          why: 'Castle too: your king is safe and the rook can come to e1.',
        },
        {
          san: 'd5',
          why: 'Black strikes in the centre, hitting your bishop.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take the pawn.',
        },
        {
          san: 'Nxd5',
          why: 'Black takes back.',
        },
        {
          san: 'Re1',
          why: 'Put the rook on the half-open e-file, where it hits e5.',
          arrows: ['e1e5:r'],
        },
      ],
      plan: 'Bd2, h3 and Bb3, then c4 or d4 to open lines for your bishops. If …Bg4, h3 asks it to decide. Black\'s e5 pawn needs guarding. Close to level (Stockfish +0.3), with the bishop pair for you.',
    },
    {
      id: 'wi-bb4-bxc3-d5',
      name: '4…Bb4 5.d3 Bxc3+ 6.bxc3 d5',
      group: '4…Bb4',
      story: 'Black trades on c3 and strikes with …d5 at once. Take, then Ng5 hits f7 before Black has castled.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Bb4', 'd3', 'Bxc3+', 'bxc3',
        {
          san: 'd5',
          why: 'Black hits your bishop and e4 straight away.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take: the d5 pawn was hitting your bishop and e4.',
        },
        {
          san: 'Nxd5',
          why: 'Black recaptures with the knight.',
        },
        {
          san: 'Ng5',
          why: 'Attack f7 at once: the knight hits it, and Qf3 can join next.',
          arrows: ['g5f7:r', 'd1f3:b'],
          detail: 'Castling is natural, but it gives Black time to finish developing (Stockfish +0.2, against +0.5 for Ng5). …Qxg5 is not possible: your c1 bishop guards the knight.',
        },
      ],
      plan: 'After …O-O, Qf3 adds a second attacker on f7, then Ba3 and O-O. If …h6, Ne4 keeps the knight active. Your bishops want open lines, so keep the play lively. Stockfish about +0.5.',
    },
    // ─────────────────────────────── 4...Be7
    {
      id: 'wi-be7',
      name: '4…Be7: Hungarian-style',
      group: 'Other 4th moves',
      story: 'Black plays solidly with …Be7. You play d3, castle, and a4 so the bishop can drop to a2 if Black tries …Na5.',
      moves: [
        ...whiteTrunk,
        'Bc4',
        {
          san: 'Be7',
          why: 'Black plays solidly, getting ready to castle.',
        },
        {
          san: 'd3',
          why: 'Guard e4 with a pawn: the quiet setup.',
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
        {
          san: 'O-O',
          why: 'Castle too.',
        },
        {
          san: 'd6',
          why: 'Black guards e5.',
        },
        {
          san: 'a4',
          why: 'Gain queenside space and give your bishop the a2 square against …Na5.',
          arrows: ['c4a2:b', 'c6a5:y'],
        },
      ],
      plan: 'Play h3, Re1 and Be3, keeping the bishop on the a2–g8 diagonal. It\'s a quiet game where you are slightly better thanks to more active pieces.',
    },

    {
      id: 'wi-be7-d6',
      name: '4…Be7 5.d3 d6',
      group: 'Other 4th moves',
      story: 'Black plays …d6 before castling. Play a4 first and then castle: it\'s the same position as the other …Be7 line.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Be7', 'd3',
        {
          san: 'd6',
          why: 'Black guards e5 before castling.',
        },
        {
          san: 'a4',
          why: 'Space on the queenside and a2 for your bishop, as in the other …Be7 line.',
          arrows: ['c4a2:b'],
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
        {
          san: 'O-O',
          why: 'Castle too. This is the same position as 5…O-O 6.O-O d6 7.a4.',
        },
      ],
      plan: 'The same plan: h3, Re1 and Be3. If …Bg4, h3 asks the bishop right away. Stockfish about +0.2.',
    },

    {
      id: 'wi-be7-bg4',
      name: '4…Be7 5.d3 d6 6.a4 Bg4',
      group: 'Other 4th moves',
      story: 'Black pins your f3 knight. Ask with h3, and if the bishop stays on h5, develop with Be3 before deciding where your king goes.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Be7', 'd3', 'd6', 'a4',
        {
          san: 'Bg4',
          why: 'Black pins your f3 knight against the queen.',
          arrows: ['g4f3:r', 'f3d1:y'],
        },
        {
          san: 'h3',
          why: 'Put the question to the bishop straight away.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bh5',
          why: 'The bishop stays on the pin.',
        },
        {
          san: 'Be3',
          why: 'Develop and keep both castling options open.',
          arrows: ['e3a7:b'],
          detail: 'g4 is also strong, but it commits your kingside pawns. Be3 is the calmer choice: if …Bxf3, Qxf3 gives you the bishop pair.',
        },
      ],
      plan: 'If …Bxf3, Qxf3 and castle short. If Black castles, g4 breaks the pin for good and Qe2 follows. Stockfish about +0.9.',
    },
    {
      id: 'wi-be7-h6',
      name: '4…Be7 5.d3 O-O 6.O-O h6',
      group: 'Other 4th moves',
      story: 'Black spends a move on …h6. Play a4, as in the other …Be7 lines, to give your bishop the a2 square.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Be7', 'd3', 'O-O', 'O-O',
        {
          san: 'h6',
          why: 'Black stops Bg5 and Ng5.',
        },
        {
          san: 'a4',
          why: 'Gain queenside space and give the bishop a2 against …Na5.',
          arrows: ['c4a2:b', 'a4a5:b'],
        },
      ],
      plan: 'h3, Re1 and Be3, or a5 to gain more space. After …d6 it is the same set-up as the main …Be7 line. Stockfish about +0.3.',
    },
    {
      id: 'wi-be7-a6',
      name: '4…Be7 5.d3 O-O 6.O-O a6',
      group: 'Other 4th moves',
      story: 'Black prepares …b5. Play a3, so the bishop can drop back to a2 and stay on the a2–g8 diagonal.',
      moves: [
        ...whiteTrunk, 'Bc4', 'Be7', 'd3', 'O-O', 'O-O',
        {
          san: 'a6',
          why: 'Black gets ready to push …b5 against your bishop.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'a3',
          why: 'Make room for the bishop on a2.',
          arrows: ['c4a2:b'],
        },
      ],
      plan: 'Meet …b5 with Ba2, then h3, Re1 and Be3. Against …d6, h3 and Be3 first. Stockfish about +0.3.',
    },
    // ─────────────────────────────── 4...d6
    {
      id: 'wi-d6-be6',
      name: '4…d6?! 5.Ng5 Be6',
      group: 'Other 4th moves',
      story: 'Black blocks in the f8 bishop with …d6. Ng5 hits f7 twice, and after …Be6 you take it off and grab the e6 pawn.',
      moves: [
        ...whiteTrunk,
        'Bc4',
        {
          san: 'd6',
          why: 'Black guards e5 but blocks the f8 bishop, so f7 is only guarded by the king.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Ng5',
          why: 'Attack f7 twice, with the knight and the bishop.',
          arrows: ['g5f7:r', 'c4f7:r'],
        },
        {
          san: 'Be6',
          why: 'Black blocks the bishop\'s line to f7.',
        },
        {
          san: 'Nxe6',
          why: 'Take the bishop, the defender of f7.',
        },
        {
          san: 'fxe6',
          why: 'Black recaptures.',
        },
        {
          san: 'Bxe6',
          why: 'Win a pawn, and now you have the bishop pair too.',
        },
      ],
      plan: 'You\'re a clean pawn up with both bishops (Stockfish about +3). Retreat the bishop to b3 or h3 when it is attacked, castle, and play d3. Simplify toward an ending.',
    },
    {
      id: 'wi-d6-d5',
      name: '4…d6?! 5.Ng5 d5',
      group: 'Other 4th moves',
      story: 'Black blocks with …d5. You take, and after …Na5 check on b5, take on c6 and retreat to e2. You keep an extra pawn.',
      moves: [
        ...whiteTrunk,
        'Bc4', 'd6', 'Ng5',
        {
          san: 'd5',
          why: 'Black blocks the bishop\'s line to f7 with a pawn.',
        },
        {
          san: 'exd5',
          why: 'Take the pawn. If Black recaptures with …Nxd5, your pieces pile up on f7, so Black usually plays …Na5 instead.',
        },
        {
          san: 'Na5',
          why: 'Black attacks your c4 bishop.',
          arrows: ['a5c4:r'],
        },
        {
          san: 'Bb5+',
          why: 'Move the bishop with check.',
        },
        {
          san: 'c6',
          why: 'Black blocks.',
        },
        {
          san: 'dxc6',
          why: 'Take the pawn.',
        },
        {
          san: 'bxc6',
          why: 'Black recaptures, hitting the bishop.',
        },
        {
          san: 'Be2',
          why: 'Retreat to safety. You\'re a pawn up.',
        },
      ],
      plan: 'Black has some activity for the pawn, as in the Two Knights Defence. Play d3, Nf3/Nge4 and castle, and don\'t be afraid to give the pawn back to finish development. Stockfish gives White about +1.5.',
    },
    {
      id: 'wi-a6',
      name: '4…a6 5.d4',
      group: 'Other 4th moves',
      story: 'Black spends a move on …a6. Open the centre with d4 and recapture with the knight: it is a Scotch where Black has lost time.',
      moves: [
        ...whiteTrunk, 'Bc4',
        {
          san: 'a6',
          why: 'Black prepares …b5, but it costs a tempo.',
        },
        {
          san: 'd4',
          why: 'Black is slow, so open the centre now.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Black takes.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture with the knight in the centre.',
        },
      ],
      plan: 'Against …Bb4, swap on c6 first; against …Nxd4, recapture with the queen. Castle and use your lead in development. Stockfish about +0.8.',
    },
    {
      id: 'wi-d6-nxd5',
      name: '4…d6?! 5.Ng5 d5 6.exd5 Nxd5? 7.Nxf7!',
      group: 'Other 4th moves',
      story: 'Black recaptures on d5 with the knight. Sacrifice on f7: after …Kxf7, Bxd5+ wins the piece back with Black\'s king in the open.',
      moves: [
        ...whiteTrunk, 'Bc4', 'd6', 'Ng5', 'd5', 'exd5',
        {
          san: 'Nxd5',
          why: 'Black recaptures, leaving f7 guarded only by the king.',
          arrows: ['g5f7:r', 'c4d5:r'],
        },
        {
          san: 'Nxf7',
          why: 'Take on f7: the knight forks the queen and the h8 rook.',
          arrows: ['f7d8:r', 'f7h8:r'],
        },
        {
          san: 'Kxf7',
          why: 'Black takes the knight.',
        },
        {
          san: 'Bxd5+',
          why: 'Win the piece back with check: Black\'s king is stuck in the open.',
          arrows: ['d5f7:r'],
        },
      ],
      plan: 'After …Be6, Qh5+ g6 Qf3+ and Bxc6 win material. After …Ke8, Bxc6+ bxc6 Qh5+ and Qxe5+. You come out ahead with Black\'s king stuck in the middle. Stockfish about +6.',
    },
    {
      id: 'wi-d5',
      name: '4…d5?! 5.exd5',
      group: 'Other 4th moves',
      story: 'Black gives a pawn with …d5 straight away. Take it: …Nxd5? loses a piece to Bxd5.',
      moves: [
        ...whiteTrunk, 'Bc4',
        {
          san: 'd5',
          why: 'Black hits your bishop and e4 together, but it doesn\'t work here.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take the pawn: if …Nxd5, Bxd5 or Nxd5 wins a piece, because …Qxd5 would hang the queen.',
          arrows: ['d5c6:r'],
        },
      ],
      plan: 'After …Na5, Bb5+ c6 dxc6 bxc6 and drop the bishop back: you are a pawn up. After …Nd4, h3 and d3 keep it simple. After …Nb4, Nxe5. Stockfish about +1.6.',
    },
    {
      id: 'wi-h6-d6',
      name: '4…h6 5.d4 d6 6.dxe5',
      group: 'Other 4th moves',
      story: 'Black holds e5 with …d6. Take on e5: every recapture leaves f7 or the king exposed.',
      moves: [
        ...whiteTrunk, 'Bc4', 'h6', 'd4',
        {
          san: 'd6',
          why: 'Black guards e5 with a pawn instead of taking.',
          arrows: ['d6e5'],
        },
        {
          san: 'dxe5',
          why: 'Open the d-file and aim at f7.',
          arrows: ['e5d6:r', 'c4f7:r'],
        },
      ],
      plan: 'After …dxe5, Qxd8+ Kxd8 and Bxf7 win a pawn. After …Nxe5, Nxe5 dxe5 and Bxf7+ does the same. After …Ng4, exd6 Bxd6 and h3. Stockfish about +1.9.',
    },
    {
      id: 'wi-h6-bb4',
      name: '4…h6 5.d4 Bb4 6.dxe5',
      group: 'Other 4th moves',
      story: 'Black pins your c3 knight instead of taking on d4. Take on e5 and kick the f6 knight.',
      moves: [
        ...whiteTrunk, 'Bc4', 'h6', 'd4',
        {
          san: 'Bb4',
          why: 'Black pins your c3 knight, the guard of e4.',
          arrows: ['b4c3:r', 'c3e4:y'],
        },
        {
          san: 'dxe5',
          why: 'Take and kick the f6 knight.',
          arrows: ['e5f6:r'],
        },
      ],
      plan: 'After …Nxe4, Qd5 hits the knight and f7 together and wins material. After …Bxc3+ bxc3 Ng4, Qd5 again lines up on f7 with your bishop. After …Ng4 at once, Bf4 guards e5. Stockfish about +1.5.',
    },
  ],
};
