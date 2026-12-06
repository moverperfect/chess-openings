import type { Repertoire } from './types';
import { whitePircMeta } from './white-pirc.meta';

export const whitePircRepertoire: Repertoire = {
  ...whitePircMeta,
  intro:
    'Against 1…d6 you take the centre with 2.d4 and, after 2…Nf6, guard e4 with 3.Nc3. Against the Pirc set-up (…g6, …Bg7, …O-O) you play the Classical: Nf3, Be2 and O-O, with no early f4 or Qd2. Then you answer Black\'s sixth move: d5 against …Nc6 and …c5, e5 against …Nbd7, h3 against …Bg4, and a4 against …c6 and …a6. ' +
    'Against 3…c6, the Czech Pirc, watch e4: …Qa5 pins your knight, so unpin it with Bd2, and meet …Bg4 with h3. Lines with an early …e5, or …Nbd7 and …e5, lead into your Philidor repertoire, and 2…g6 into your Modern repertoire. ' +
    'The rarer second moves (…c6, …e6, …Nd7, …Nc6, …c5, …f5 and the rest) are met by simple development, with a trap or two along the way.',
  principles: [
    {
      title: 'Build the centre, then develop',
      body: 'Black lets you have two centre pawns and plans to hit them later with …c5 or …e5. Don\'t rush them forward. Nc3 guards e4, Nf3 guards d4, and Be2 and O-O make your king safe. Only then choose a plan, according to Black\'s set-up.',
    },
    {
      title: 'Push e5 only when …dxe5 can\'t win it',
      body: 'e5 is tempting but often overreaches: in the main line, 5.e5? dxe5 6.dxe5 Qxd1+ 7.Nxd1 Ng4 wins the pawn. It works when Black\'s queen\'s knight stands on d7: the f6 knight then has no good square, and after …dxe5 dxe5 Ng4, e6! breaks Black\'s position open. It also works when Black\'s queen has left d8, so that …dxe5 dxe5 can\'t trade queens.',
    },
    {
      title: 'Against …Bg4: h3',
      body: 'The bishop hits your f3 knight, one of d4\'s guards. Ask it at once with h3. Black nearly always takes on f3: take back with the bishop if it stands on e2, and you have the bishop pair; take back with the queen if it doesn\'t. In the Czech line, where you haven\'t castled, …Bh5 is met by g4, and Qe2 guards e4 before h4 hunts the bishop on g6.',
    },
    {
      title: 'Mind e4 when your knight is pinned',
      body: 'Your c3 knight is e4\'s main guard. In the Czech Pirc, …Qa5 pins it to your king, so a careless Be2? drops e4 to …Nxe4. Unpin with Bd2. The same goes for a bishop on g6, which hits e4 together with the f6 knight: guard the pawn before you go after the bishop.',
    },
    {
      title: 'When …Nc6 or …c5 hits d4: d5',
      body: 'In the main lines, meet a knight on c6 or a pawn on c5 by pushing past with d5. The knight has to move again, and the c5 pawn no longer hits anything. You get more space, and Black\'s pieces get less.',
    },
    {
      title: 'Know where your other repertoires take over',
      body: 'Many Pirc lines turn into openings you already play. An early …e5 (2…e5 3.Nf3, or 3…e5 4.Nf3) is your Philidor, and …Nbd7 with …e5 is its Lion, where Bc4 is the move. 2…g6 3.Nc3 Bg7 4.Nf3 is your Modern, and 2…e6 3.Nf3 is a position your French repertoire also meets.',
    },
  ],
  lines: [
    // ─────────────────────────────── 6.O-O: the main line
    {
      id: 'wpi-main',
      name: '2…Nf6 3.Nc3 g6 4.Nf3 Bg7 5.Be2 O-O 6.O-O Nc6 7.d5 Nb8 8.h3: the main line',
      group: '6.O-O — the main line',
      story:
        'Develop with Nc3, Nf3 and Be2, and castle. When …Nc6 hits d4, push past with d5, and h3 keeps Black\'s knight and bishop off g4.',
      moves: [
        ...whitePircMeta.trunk,
        {
          san: 'd4',
          why: 'Take the full centre: Black has let you have it.',
          arrows: ['d4e5', 'd4c5', 'e4d5'],
          detail:
            '2.d4 is the main move by far. Black hopes your centre becomes a target for …c5 or …e5 later, so the plan is to back it up with pieces, not to push it on too soon.',
        },
        {
          san: 'Nf6',
          why: 'Black develops and hits e4 at once.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 with a developing move.',
          arrows: ['c3e4', 'c3d5'],
          detail:
            '3.Nc3 is the best way to defend e4 (Stockfish about +0.5). 3.Bd3 is popular at club level, but it blocks your d-pawn, and 3.f3 commits your kingside pawns early.',
        },
        {
          san: 'g6',
          why: 'Black prepares to fianchetto the dark-squared bishop.',
          arrows: ['f8g7:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight: it guards d4 and watches e5.',
          arrows: ['f3d4', 'f3e5'],
          detail:
            'This is the Classical set-up: Nf3, Be2 and O-O, with no early f4 or Be3 and Qd2. Those sharper systems (the Austrian Attack and the 150 Attack) are a little stronger, but they need a lot of theory. Nf3 develops calmly, and your centre still gives you more space.',
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on the long diagonal.',
        },
        {
          san: 'Be2',
          why: 'Develop the last kingside piece and clear the way to castle.',
          arrows: ['e1g1:b'],
          detail:
            'Be2 is modest but solid. Your king gets safe quickly, and the bishop backs up the f3 knight against …Bg4.',
          avoid: [
            {
              san: 'e5',
              why: '5.e5? overreaches: after 5…dxe5, 6.dxe5 Qxd1+ 7.Nxd1 Ng4 wins the pawn, and 6.Nxe5 leaves Black comfortable (Stockfish about −0.1 against +0.4 for Be2).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'Black tucks the king away.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe, and the rooks can join in.',
          detail:
            'Now everything depends on Black\'s sixth move. Against …Nc6 and …c5, push d5; against …Nbd7, push e5; against …Bg4, ask with h3; against …c6 and …a6, a4 stops …b5.',
          avoid: [
            {
              san: 'e5',
              why: '6.e5?! is premature: after 6…dxe5, 7.dxe5 Ng4 hits the pawn, and 7.Nxe5 c5 hits d4 (Stockfish about −0.1 against +0.3 for castling).',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Black develops the knight and hits d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'd5',
          why: 'Push past with gain of time: the knight has to move again.',
          arrows: ['d5c6:r'],
          detail:
            'With the pawn on d5 you have more space, and the knight has no good square: b8 sends it home, on e5 it can be swapped off, and on b4 a3 kicks it again.',
        },
        {
          san: 'Nb8',
          why: 'Black sends the knight home, ready to come out again via d7.',
        },
        {
          san: 'h3',
          why: 'Keep Black\'s knight and bishop off g4.',
          arrows: ['h3g4'],
          detail:
            'Be3 at once is also good, but h3 first rules out …Ng4 and …Bg4, so the bishop can come to e3 without being harassed.',
        },
      ],
      plan:
        'The d5 pawn gives you more space, and Black has spent two moves on a knight that is back on b8. Develop with Be3 and Re1, and play a4 to stop …b5. Black will bring the knight back via d7 and play …c6 or …e5. Stockfish about +0.5.',
    },
    {
      id: 'wpi-main-ne5',
      name: 'Main line: 7…Ne5 8.Nxe5 dxe5 9.Bc4',
      group: '6.O-O — the main line',
      story: 'The knight jumps to e5 instead. Swap it off, and put your bishop on c4, behind the d5 pawn.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O', 'Nc6', 'd5',
        {
          san: 'Ne5',
          why: 'Black centralises the knight, where it hits f3 and c4.',
          arrows: ['e5f3:r', 'e5c4'],
        },
        {
          san: 'Nxe5',
          why: 'Swap it off before it settles in the centre.',
        },
        {
          san: 'dxe5',
          why: 'Black takes back, and the centre is fixed.',
        },
        {
          san: 'Bc4',
          why: 'Put the bishop on c4, where it backs up the d5 pawn.',
          arrows: ['c4d5'],
          detail:
            'Bc4 is Stockfish\'s choice (about +0.5). The d5 pawn cramps Black\'s pieces, and the bishop backs it up against …c6 or …e6.',
        },
      ],
      plan:
        'Qe2 and Rd1 add more support to d5. Black wants …c6 to break it up, or …Ne8 and …Nd6 to hit the bishop and then …f5. If the knight comes to d6, b3 keeps the bishop on c4. Stockfish about +0.6.',
    },
    {
      id: 'wpi-main-nbd7',
      name: 'Main line: 6…Nbd7 7.e5 dxe5 8.dxe5 Ng4 9.e6',
      group: '6.O-O — the main line',
      story:
        'The d7 knight takes a square from the f6 knight, so e5 is strong. After …dxe5 dxe5 Ng4, e6! hits f7 and d7, and Black\'s pieces get tangled.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O',
        {
          san: 'Nbd7',
          why: 'Black prepares …e5 with the queen\'s knight.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'e5',
          why: 'Push now: with d7 taken, the f6 knight has few safe squares.',
          arrows: ['e5f6:r'],
          detail:
            'Usually e5 just gives Black a target, but here …dxe5 dxe5 leaves the f6 knight only g4, h5 and e8 as safe squares, and the e-pawn can go on to e6. 7.Bc4 and 7.h3 are calmer but weaker (Stockfish about +0.4 against +0.6).',
        },
        {
          san: 'dxe5',
          why: 'Black swaps on e5.',
        },
        {
          san: 'dxe5',
          why: 'Take back: the f6 knight is attacked and has to move.',
          arrows: ['e5f6:r'],
          detail:
            'Against 8…Ne8, 9.e6! is even stronger: after 9…fxe6 10.Ng5 the e6 pawn falls and the knight comes in (Stockfish about +5.8).',
        },
        {
          san: 'Ng4',
          why: 'The knight jumps to g4, and e5 is attacked three times.',
          arrows: ['g4e5:r', 'd7e5:r', 'g7e5:r'],
        },
        {
          san: 'e6',
          why: 'Push on: the pawn hits f7 and the d7 knight.',
          arrows: ['e6f7:r', 'e6d7:r'],
          detail:
            'e5 can\'t be held, so give it up on your terms. If 9…fxe6?, 10.Ng5! hits e6 and uncovers your e2 bishop on the g4 knight, and Black loses material (Stockfish about +6).',
          avoid: [
            {
              san: 'Bg5',
              why: '9.Bg5? looks active, but …Ngxe5 wins the pawn and Black is better (Stockfish about −0.35).',
            },
            {
              san: 'Re1',
              why: '9.Re1? doesn\'t guard e5: …Ngxe5 takes the pawn (Stockfish about −0.5).',
            },
          ],
        },
      ],
      plan:
        'Club players usually take with …fxe6?, and Ng5! wins material. Black\'s best is …Nde5: then h3 kicks the g4 knight, and exf7+ comes when it suits you. Black\'s king is airy and the queens often come off with you on top. Stockfish about +0.9.',
    },
    {
      id: 'wpi-main-ne8',
      name: 'Main line: 6…Nbd7 7.e5 Ne8 8.Bf4',
      group: '6.O-O — the main line',
      story: 'Black drops the knight back to e8 and keeps the tension. Develop with Bf4, adding a guard to e5.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O', 'Nbd7', 'e5',
        {
          san: 'Ne8',
          why: 'Black keeps the tension and drops the knight back to e8.',
        },
        {
          san: 'Bf4',
          why: 'Develop and add a guard to e5.',
          arrows: ['f4e5'],
          detail:
            'e5 is now attacked three times (d6 pawn, d7 knight, g7 bishop) and guarded three times (d4 pawn, f3 knight, f4 bishop). Re1 is just as good.',
        },
      ],
      plan:
        'Black\'s knights on d7 and e8 are cramped. Play Re1, so the rook stands behind e5 once the e2 bishop moves, and take queenside space with a4. If Black swaps on e5, take back with the d-pawn. Stockfish about +0.6.',
    },
    {
      id: 'wpi-main-c6',
      name: 'Main line: 6…c6 7.a4',
      group: '6.O-O — the main line',
      story: 'Black prepares …b5. Stop it with a4 and keep developing.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O',
        {
          san: 'c6',
          why: 'Black prepares …b5 and keeps …Qc7 or …Qa5 in reserve.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'a4',
          why: 'Take b5 away from Black\'s b-pawn.',
          arrows: ['a4b5:r'],
          detail:
            'a4 is Stockfish\'s choice (about +0.6), with h3 close behind. Without …b5 Black\'s queenside play is slow, and your centre stands firm.',
        },
      ],
      plan:
        'Play h3 and Be3. Black usually answers with …Nbd7, …Qc7 and …e5; if Black waits, Nd2 and f4 gain more space. Stockfish about +0.5.',
    },
    {
      id: 'wpi-main-bg4',
      name: 'Main line: 6…Bg4 7.h3 Bxf3 8.Bxf3',
      group: '6.O-O — the main line',
      story: 'Black hits the f3 knight. Ask with h3: after …Bxf3 you have the two bishops, and the f3 bishop guards e4.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O',
        {
          san: 'Bg4',
          why: 'Black develops the bishop and hits the f3 knight, one of d4\'s guards.',
          arrows: ['g4f3:r', 'f3d4'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once: take, or retreat.',
          arrows: ['h3g4:r'],
          detail:
            '7.Be3 is the classical move and also fine. h3 is simpler: Black nearly always takes on f3, and you get the bishop pair.',
        },
        {
          san: 'Bxf3',
          why: 'Black gives up the bishop for the knight.',
        },
        {
          san: 'Bxf3',
          why: 'Take back with the bishop: it guards e4, and you have the two bishops.',
          arrows: ['f3e4'],
        },
      ],
      plan:
        'Black usually plays …Nc6 or …Nbd7, then …e5. After …Nc6 and …e5, d5 gains space with gain of time. Your bishops grow stronger as the position opens, and Be3 and a4 are useful moves while you wait. Stockfish about +0.5.',
    },
    {
      id: 'wpi-main-c5',
      name: 'Main line: 6…c5 7.d5',
      group: '6.O-O — the main line',
      story: 'Black strikes at d4 with the c-pawn. Push past with d5: you get extra space, and the c5 pawn hits nothing.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O',
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'd5',
          why: 'Push past and take space; the c5 pawn no longer hits anything.',
          arrows: ['d4d5'],
          detail:
            '7.dxc5 dxc5 swaps into a level position (Stockfish about +0.2 against +0.65 for d5). With the pawn on d5, Black\'s play is …e6 or …a6 and …b5, and your extra space counts.',
        },
      ],
      plan:
        'Black plays …e6, …a6 or …Na6. After …e6, Bf4 hits d6, and if Black swaps with …exd5 exd5, the e-file is open: put a rook on e1. Against …a6 and …b5, a4 slows Black down. Stockfish about +0.6.',
    },
    {
      id: 'wpi-main-a6',
      name: 'Main line: 6…a6 7.a4',
      group: '6.O-O — the main line',
      story: 'Black prepares …b5. a4 stops it for good: b5 is then covered three times.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O',
        {
          san: 'a6',
          why: 'Black prepares …b5 to gain space on the queenside.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'a4',
          why: 'Stop …b5: the square is now covered three times.',
          arrows: ['a4b5', 'c3b5', 'e2b5'],
          detail:
            'Your a-pawn, c3 knight and e2 bishop all hit b5, and only the a6 pawn guards it. 7.h3 is just as good (Stockfish about +0.45 for both).',
        },
      ],
      plan:
        'After …Nc6, d5 or a5 gains space; after …b6, Re1. a4 has taken away Black\'s queenside play, and your centre stands firm. Stockfish about +0.4.',
    },
    {
      id: 'wpi-main-e5',
      name: 'Main line: 6…e5 7.dxe5 dxe5 8.Qxd8 Rxd8 9.Bg5',
      group: '6.O-O — the main line',
      story: 'Black strikes in the centre at once. Swap pawns and queens, then pin the f6 knight with Bg5.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O',
        {
          san: 'e5',
          why: 'Black strikes at the centre with the e-pawn.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'dxe5',
          why: 'Swap on e5 and open the d-file for a queen trade.',
          detail: '7.d5 is just as good (Stockfish about +0.3 for both). dxe5 leads to a queenless game with no risk for you.',
        },
        {
          san: 'dxe5',
          why: 'Black takes back, and the queens face each other.',
        },
        {
          san: 'Qxd8',
          why: 'Trade queens: Black has to take back with the rook.',
        },
        {
          san: 'Rxd8',
          why: 'Black takes back with the rook, which now holds the d-file.',
        },
        {
          san: 'Bg5',
          why: 'Develop with a pin: the f6 knight shields the d8 rook.',
          arrows: ['g5f6:r'],
          detail:
            '9.Nxe5 grabs a pawn, but …Nxe4! wins it back: 10.Nxe4 Bxe5 leaves material level (Stockfish about +0.2).',
        },
      ],
      plan:
        'A quiet queenless game. Put a rook on d1 to contest the d-file, and Bc4 aims at f7. Black usually plays …Re8 or …h6. Your pieces are a little more active, but it is close to level: Stockfish about +0.2.',
    },
    {
      id: 'wpi-main-na6',
      name: 'Main line: 6…Na6 7.h3',
      group: '6.O-O — the main line',
      story: 'Black brings the knight to a6, heading for c5 or c7. h3 keeps …Bg4 out; meet …c5 with d5.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O',
        {
          san: 'Na6',
          why: 'Black develops the knight to the rim, ready for …c5 or …c6.',
          arrows: ['a6c5:b', 'a6c7:b'],
        },
        {
          san: 'h3',
          why: 'Keep the c8 bishop off g4 before anything else.',
          arrows: ['h3g4'],
          detail:
            'h3 is one of Stockfish\'s top choices (about +0.6). Black nearly always plays …c5 next, and d5 then gains space, as against 6…c5.',
        },
      ],
      plan:
        'Against …c5, push d5: the knight goes to c7, and Black plays …b6 or …e6. Re1, a4 and Bf4 follow. Stockfish about +0.7.',
    },
    {
      id: 'wpi-main-b6',
      name: 'Main line: 6…b6 7.Re1',
      group: '6.O-O — the main line',
      story: 'Black prepares …Bb7 against e4. Re1 gets ready, and after …Bb7, e5 drives the f6 knight away.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2', 'O-O', 'O-O',
        {
          san: 'b6',
          why: 'Black prepares …Bb7, adding a second attacker on e4.',
          arrows: ['c8b7:b'],
        },
        {
          san: 'Re1',
          why: 'Bring the rook to the e-file before …Bb7 hits e4.',
          detail:
            'After …Bb7, e4 is hit by the bishop and the f6 knight. e5 is then the answer: the knight has to move, and after …dxe5 Nxe5 your knight is strong in the centre. Re1 is Stockfish\'s choice (about +0.65).',
        },
      ],
      plan:
        'After …Bb7, play e5: …dxe5 Nxe5 puts your knight in the centre, and Bf3 can challenge the b7 bishop. Stockfish about +0.6.',
    },

    // ─────────────────────────────── Black's 5th and 4th moves
    {
      id: 'wpi-5c6',
      name: '5…c6 6.O-O',
      group: 'Black\'s 5th and 4th moves',
      story: 'Black plays …c6 before castling. Castle: after …O-O it is the 6…c6 line, and against an early …b5, e5 hits back.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2',
        {
          san: 'c6',
          why: 'Black prepares …b5 before castling.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'O-O',
          why: 'Castle as planned: …c6 changes nothing yet.',
        },
      ],
      plan:
        'After …O-O this is the 6…c6 line: a4 stops …b5. If Black plays …b5 at once, e5! hits the f6 knight: after …dxe5 Nxe5 your knight stands well, and Bf3 can aim at c6. Stockfish about +0.6.',
    },
    {
      id: 'wpi-5bg4',
      name: '5…Bg4 6.h3 Bxf3 7.Bxf3',
      group: 'Black\'s 5th and 4th moves',
      story: 'Black hits the f3 knight before castling. h3 at once, and after …Bxf3 you have the bishop pair.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2',
        {
          san: 'Bg4',
          why: 'Black develops the bishop before castling, against the f3 knight.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Put the question to the bishop right away.',
          arrows: ['h3g4:r'],
          detail: '6.Be3 is also played, but h3 is more direct (Stockfish about +0.7 against +0.5).',
        },
        {
          san: 'Bxf3',
          why: 'Black takes the knight rather than retreat.',
        },
        {
          san: 'Bxf3',
          why: 'Recapture with the bishop: two bishops for you, and e4 has another guard.',
          arrows: ['f3e4'],
        },
      ],
      plan:
        'Castle and develop with Be3. Black usually plays …Nc6 and …e5, hitting d4; d5 then gains space with gain of time. Stockfish about +0.7.',
    },
    {
      id: 'wpi-5nc6',
      name: '5…Nc6 6.d5',
      group: 'Black\'s 5th and 4th moves',
      story: 'Black hits d4 with the knight before castling. Push past with d5, as in the main line.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2',
        {
          san: 'Nc6',
          why: 'Black develops the knight against d4 before castling.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'd5',
          why: 'Kick the knight and gain space, as in the main line.',
          arrows: ['d5c6:r'],
        },
      ],
      plan:
        'After …Nb8, Be3 and castle, with a4 to follow. After …Ne5, Nxe5 dxe5 and Be3; if Black hits d5 with …e6, Bb5+ is awkward to meet: …Kf8 gives up castling, and blocking with …Bd7 lets dxe6 leave Black with doubled e-pawns. Stockfish about +0.6.',
    },
    {
      id: 'wpi-5nbd7',
      name: '5…Nbd7 6.e5 dxe5 7.dxe5 Ng4 8.e6',
      group: 'Black\'s 5th and 4th moves',
      story:
        '…Nbd7 takes d7 from the f6 knight. e5 at once, and after …dxe5 dxe5 Ng4, e6 breaks up Black\'s position while the king is still in the centre.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3', 'Bg7', 'Be2',
        {
          san: 'Nbd7',
          why: 'Black gets ready for …e5 before castling.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'e5',
          why: 'Strike now: the f6 knight has no comfortable square.',
          arrows: ['e5f6:r'],
          detail:
            'This is much stronger than castling (Stockfish about +1.2 against +0.6). Black\'s best is …dxe5 dxe5 Ng4, and then e6 hits f7 and d7.',
        },
        {
          san: 'dxe5',
          why: 'Black takes on e5.',
        },
        {
          san: 'dxe5',
          why: 'Recapture, and the f6 knight is under attack.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Ng4',
          why: 'The knight goes to g4, adding to the pressure on e5.',
          arrows: ['g4e5:r', 'd7e5:r', 'g7e5:r'],
        },
        {
          san: 'e6',
          why: 'Push on: e6 hits f7 and the d7 knight, with Black\'s king still in the centre.',
          arrows: ['e6f7:r', 'e6d7:r'],
          detail: 'After 8…fxe6?, 9.Ng5! hits e6 and uncovers your e2 bishop on the g4 knight (Stockfish about +5.4).',
        },
      ],
      plan:
        'If …fxe6?, the club favourite, Ng5! hits e6 and uncovers your e2 bishop on the g4 knight, and Black loses material. Against the best reply, …Nde5, trade queens with Qxd8+ Kxd8: Black\'s king can no longer castle, and Bf4 and Ng5 follow, hitting e6 and f7. Stockfish about +1.7.',
    },
    {
      id: 'wpi-4bg4',
      name: '4…Bg4 5.h3',
      group: 'Black\'s 5th and 4th moves',
      story: 'Black hits the f3 knight before …Bg7. Ask with h3: after …Bxf3 Qxf3 you have the bishop pair and a lead in development.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black develops the bishop early, against the f3 knight.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop straight away: Black hasn\'t even played …Bg7.',
          arrows: ['h3g4:r'],
          detail: '5.Be3 is a fraction stronger (Stockfish about +1.6 against +1.5), but h3 is your simple rule against …Bg4.',
        },
      ],
      plan:
        'Black nearly always takes: …Bxf3 Qxf3, and you have the two bishops. Develop with Be3 and castle; if Black plays …Nc6 and …e5, take on e5. Stockfish about +1.7.',
    },
    {
      id: 'wpi-4c6',
      name: '4…c6 5.Be2',
      group: 'Black\'s 5th and 4th moves',
      story: 'Black plays …c6 before …Bg7. Carry on with Be2 and castling; against an early …b5, e5 hits back.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Nf3',
        {
          san: 'c6',
          why: 'Black prepares …b5 before finishing development.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'Be2',
          why: 'Carry on with the Classical set-up.',
        },
      ],
      plan:
        'After …Bg7, castle: this is the 5…c6 line, and a4 stops …b5 later. If Black plays …b5 at once, e5! hits the f6 knight, and after …dxe5 Nxe5 your knight is strong. Stockfish about +0.6.',
    },

    // ─────────────────────────────── 3...c6: the Czech Pirc
    {
      id: 'wpi-czech',
      name: '3…c6 4.Nf3 Qa5 5.Bd2 Qc7 6.e5: the Czech Pirc',
      group: '3…c6 — the Czech Pirc',
      story:
        'Black pins your c3 knight with …Qa5, so e4 loses its guard: Bd2 unpins it. When the queen goes back to c7, e5 hits the f6 knight.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'c6',
          why: 'The Czech Pirc: Black prepares …Qa5 or …e5 and keeps …g6 for later.',
          arrows: ['d8a5:b', 'e7e5:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4, as in the main line.',
          arrows: ['f3d4'],
          detail:
            '4.f4 is stronger (Stockfish about +1.1 against +0.7), but it leads into sharp, Austrian-style positions. Nf3 keeps to the Classical set-up, and against …Qa5 and …Bg4 you get clear plans: Bd2, and h3.',
        },
        {
          san: 'Qa5',
          why: 'Black pins the c3 knight to your king and eyes e4.',
          arrows: ['a5c3:r', 'f6e4:r'],
        },
        {
          san: 'Bd2',
          why: 'Unpin the knight, so it guards e4 again.',
          arrows: ['d2c3'],
          detail:
            '5.Bd3 also guards e4, but Bd2 is stronger (Stockfish about +1.0 against +0.65): now any knight move from c3 uncovers an attack by the bishop on the queen.',
          avoid: [
            {
              san: 'Be2',
              why: '5.Be2? Nxe4! wins a pawn: the pinned knight can\'t take back (Stockfish about −0.4).',
            },
          ],
        },
        {
          san: 'Qc7',
          why: 'The queen leaves a5 before a knight jump can uncover an attack on it.',
        },
        {
          san: 'e5',
          why: 'Push now: with the queen off d8, …dxe5 dxe5 can\'t trade queens, and the f6 knight has to move.',
          arrows: ['e5f6:r'],
          avoid: [
            {
              san: 'Bd3',
              why: '6.Bd3 is the club favourite, but …e5 frees Black\'s game (Stockfish about +0.5 against +1.0 for e5).',
            },
          ],
        },
      ],
      plan:
        'After …dxe5 dxe5 Nd5, develop with Bc4 and castle. Your e5 pawn takes d6 and f6 away from Black\'s pieces, and the knight on d5 can be swapped off when it suits you. Stockfish about +1.0.',
    },
    {
      id: 'wpi-czech-qb6',
      name: 'Czech: 5…Qb6 6.e5',
      group: '3…c6 — the Czech Pirc',
      story: 'The queen goes to b6 instead. e5 hits the f6 knight, as against …Qc7.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'c6', 'Nf3', 'Qa5', 'Bd2',
        {
          san: 'Qb6',
          why: 'The queen steps to b6, where it eyes b2 and d4.',
          arrows: ['b6b2:r', 'b6d4:r'],
        },
        {
          san: 'e5',
          why: 'Kick the f6 knight: with the queen gone from d8, there is no queen trade on e5.',
          arrows: ['e5f6:r'],
          detail: 'h3 is just as good (Stockfish about +1.5 for both), but e5 is the same idea as against …Qc7.',
        },
      ],
      plan:
        'After …dxe5 dxe5 Nd5, Be2 and castle; Na4 can hit the queen. The e5 pawn cramps Black. Stockfish about +1.3.',
    },
    {
      id: 'wpi-czech-bg4',
      name: 'Czech: 4…Bg4 5.h3 Bh5 6.g4 Bg6 7.Qe2',
      group: '3…c6 — the Czech Pirc',
      story:
        'Black pins the f3 knight. h3 and g4 chase the bishop to g6, where it hits e4: guard the pawn with Qe2 before h4–h5 hunts the bishop.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'c6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight to your queen.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop: take on f3, or retreat.',
          arrows: ['h3g4:r'],
          detail: '5.Be2 is too slow here (Stockfish about +0.6 against +1.2 for h3).',
        },
        {
          san: 'Bh5',
          why: 'Black keeps the pin.',
        },
        {
          san: 'g4',
          why: 'Chase the bishop again and break the pin.',
          arrows: ['g4h5:r'],
        },
        {
          san: 'Bg6',
          why: 'The bishop drops back to g6, where it hits e4.',
          arrows: ['g6e4:r'],
        },
        {
          san: 'Qe2',
          why: 'Guard e4: the bishop and the f6 knight both hit it.',
          arrows: ['e2e4'],
          detail:
            'Next comes h4: h5 would trap the g6 bishop, since Black\'s own pawn on h7 blocks its retreat. Black has to spend a move on …h6 or …h5.',
          avoid: [
            {
              san: 'h4',
              why: '7.h4? threatens h5, but …Nxe4! comes first: after 8.h5 Nxc3 9.bxc3 the bishop escapes to e4 (Stockfish about 0.0).',
            },
          ],
        },
      ],
      plan:
        'h4 and h5 next. After …e6 h4 h6, h5 drives the bishop to h7, and g5 hits the f6 knight. Your king can go long. Stockfish about +1.6.',
    },
    {
      id: 'wpi-czech-bxf3',
      name: 'Czech: 5…Bxf3 6.Qxf3',
      group: '3…c6 — the Czech Pirc',
      story: 'Black gives up the bishop at once. Take back with the queen: you have the bishop pair and a lead in development.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'c6', 'Nf3', 'Bg4', 'h3',
        {
          san: 'Bxf3',
          why: 'Black swaps the bishop for the knight at once.',
        },
        {
          san: 'Qxf3',
          why: 'Take back with the queen, keeping your pawns whole.',
          detail: '6.gxf3 is weaker (Stockfish about +0.6 against +1.4).',
        },
      ],
      plan:
        'You have the bishop pair. Develop with Be3 and castle; against …e6, d5 opens the centre while Black is behind in development. Stockfish about +1.3.',
    },
    {
      id: 'wpi-czech-g6',
      name: 'Czech: 4…g6 5.Be2',
      group: '3…c6 — the Czech Pirc',
      story: 'Black goes back to a Pirc set-up. Be2 and castle: after …Bg7 it is the 5…c6 line.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'c6', 'Nf3',
        {
          san: 'g6',
          why: 'Black returns to the fianchetto.',
          arrows: ['f8g7:b'],
        },
        'Be2',
      ],
      plan:
        'After …Bg7 this is the same position as 4…Bg7 5.Be2 c6: castle, and a4 stops …b5. Stockfish about +0.6.',
    },
    {
      id: 'wpi-czech-nbd7',
      name: 'Czech: 4…Nbd7 5.e5',
      group: '3…c6 — the Czech Pirc',
      story: '…Nbd7 takes d7 from the f6 knight. Push e5 at once.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'c6', 'Nf3',
        {
          san: 'Nbd7',
          why: 'Black backs up …e5 with the queen\'s knight.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'e5',
          why: 'Kick the f6 knight: with d7 taken, its only decent square is d5, where you can swap it off.',
          arrows: ['e5f6:r'],
          detail: 'Quiet moves are much weaker here (Stockfish about +0.4 for Be2 against +1.1 for e5).',
        },
      ],
      plan:
        'Black\'s best is …Nd5: swap with Nxd5 cxd5, then Bd3 and castle, or Ng5 and Qf3 against f7. If …dxe5? dxe5 Nd5, Nxd5 cxd5 Qxd5 wins a pawn. Stockfish about +1.2.',
    },

    // ─────────────────────────────── 3...Nbd7 and 3...e5: into the Philidor
    {
      id: 'wpi-nbd7',
      name: '3…Nbd7 4.Nf3 e5 5.Bc4: the Lion',
      group: '3…Nbd7 and 3…e5 — the Philidor',
      story: 'Black prepares …e5 with the knight. Nf3, and after …e5, Bc4: this is the Lion from your Philidor repertoire.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'Nbd7',
          why: 'Black prepares …e5, so that dxe5 can be met by …Nxe5.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop: …e5 then gives the Philidor\'s Lion.',
          arrows: ['f3d4'],
          detail:
            '4.f4 is a little stronger (Stockfish about +0.75 against +0.55), but it is sharp. After Nf3 and …e5 you are in the Lion from your Philidor repertoire.',
        },
        {
          san: 'e5',
          why: 'The Lion: Black holds e5 with the d7 knight.',
          arrows: ['d7e5'],
        },
        {
          san: 'Bc4',
          why: 'Develop towards f7, as in the Philidor\'s Lion.',
          arrows: ['c4f7:y'],
          detail:
            'This is the same position as 1.e4 e5 2.Nf3 d6 3.d4 Nf6 4.Nc3 Nbd7 5.Bc4. Black has to play …Be7 soon: against a slow move such as …c6, dxe5 and tricks on f7 win a pawn.',
        },
      ],
      plan:
        'This is the Lion from your Philidor repertoire: after …Be7, castle and play Re1, with a4 and h3 to follow. Stockfish about +0.65.',
    },
    {
      id: 'wpi-3e5',
      name: '3…e5 4.Nf3',
      group: '3…Nbd7 and 3…e5 — the Philidor',
      story: 'Black strikes at d4 at once. Develop with Nf3: this is the Philidor with 3…Nf6 4.Nc3.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'e5',
          why: 'Black strikes at d4 and offers a queenless game after dxe5.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and keep the tension: this is a Philidor position.',
          arrows: ['f3d4', 'f3e5'],
          detail:
            '4.dxe5 dxe5 5.Qxd8+ Kxd8 leads to a quiet endgame (Stockfish about +0.3 against +0.5 for Nf3). Nf3 reaches a position from your Philidor repertoire: 1.e4 e5 2.Nf3 d6 3.d4 Nf6 4.Nc3.',
        },
      ],
      plan:
        'You are in your Philidor repertoire: after …exd4, take back with the knight, and after …Nbd7, Bc4 gives the Lion. Stockfish about +0.7.',
    },

    // ─────────────────────────────── Other 3rd moves
    {
      id: 'wpi-3nc6',
      name: '3…Nc6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black develops the knight against d4. Guard it with Nf3; d5 comes when Black commits.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'Nc6',
          why: 'Black develops the knight against d4 before choosing a set-up.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 and develop.',
          arrows: ['f3d4'],
          detail:
            '4.d5 is a little stronger (Stockfish about +0.85 against +0.6), but it lets the knight jump to e5 at once. After Nf3 and …g6, Be2 and …Bg7 give the 5…Nc6 line.',
        },
      ],
      plan:
        'Against …Bg4 or …e5, d5 kicks the knight and gains space; Be2 and castling follow. Stockfish about +0.5.',
    },
    {
      id: 'wpi-3bg4',
      name: '3…Bg4 4.f3',
      group: 'Other 3rd moves',
      story: 'Black develops the bishop before you play Nf3. f3 takes g4 away and holds e4 with a pawn; the bishop came out for nothing.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'Bg4',
          why: 'Black develops the bishop early, hoping to pin a knight on f3.',
        },
        {
          san: 'f3',
          why: 'Take g4 from the bishop and hold e4 with a pawn.',
          arrows: ['f3g4:r', 'f3e4'],
          detail:
            '4.Be2 Bxe2 5.Qxe2 is calmer but weaker (Stockfish about +0.9 against +1.4). After f3, …Bh5 runs into g4, and …Bd7 or …Bc8 admits that the bishop came out for nothing.',
        },
      ],
      plan:
        'Develop with Be3, Qd2 and Nge2, and gain space with g4. If …Bh5, g4 drives it to g6, where h4–h5 can hit it. Your king can go long. Stockfish about +1.3.',
    },
    {
      id: 'wpi-3e6',
      name: '3…e6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black plays a modest …e6. Develop with Nf3, then Bd3 and castle.',
      moves: [
        'e4', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'e6',
          why: 'Black keeps a compact centre and prepares …Be7.',
        },
        {
          san: 'Nf3',
          why: 'Develop calmly: …e6 is a modest move.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'Black usually plays …Be7 and …O-O: Bd3 and castle, and you have the bigger centre. Stockfish about +0.6.',
    },

    // ─────────────────────────────── 2...g6: the Modern
    {
      id: 'wpi-2g6',
      name: '2…g6 3.Nc3 Bg7 4.Nf3',
      group: '2…g6 — the Modern',
      story: 'Black plays …g6 before …Nf6. Nc3 and Nf3: this is the Modern, and after …Nf6 the Pirc main line.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'g6',
          why: 'Black fianchettoes first and keeps …Nf6 for later.',
          arrows: ['f8g7:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop the queen\'s knight and cover e4 and d5.',
          arrows: ['c3e4', 'c3d5'],
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on g7, where it bears down on d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and add a guard to d4.',
          arrows: ['f3d4'],
          detail:
            '4.Be3 is a little stronger (Stockfish about +0.65 against +0.55), but Nf3 keeps to the Classical set-up. This is the Modern Defence after 1.e4 g6 2.d4 Bg7 3.Nc3 d6 4.Nf3.',
        },
      ],
      plan:
        'You are in your Modern repertoire\'s main line: against …Nf6, Be2 and castle; against …Nc6 or …Bg4, Be3 guards d4 first. Stockfish about +0.5.',
    },
    {
      id: 'wpi-2g6-nf6',
      name: '2…g6 3.Nc3 Nf6 4.Nf3',
      group: '2…g6 — the Modern',
      story: 'Black brings the knight out after all: this is the Pirc main line.',
      moves: [
        'e4', 'd6', 'd4', 'g6', 'Nc3',
        {
          san: 'Nf6',
          why: 'Black develops the knight: this is the Pirc after all.',
        },
        'Nf3',
      ],
      plan: 'This is the same position as 2…Nf6 3.Nc3 g6 4.Nf3: after …Bg7, Be2 and castle.',
    },

    // ─────────────────────────────── 2...c6
    {
      id: 'wpi-2c6-nd7',
      name: '2…c6 3.Nc3 Nd7 4.Nf3',
      group: '2…c6',
      story: 'Black keeps the kingside pieces back and prepares …e5. Develop with Nc3 and Nf3.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'c6',
          why: 'Black keeps the knights back and prepares …Qc7 or …e5.',
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4; …Nf6 now gives the Czech Pirc.',
          arrows: ['c3e4'],
          detail: '3.c4 is a little stronger (Stockfish about +0.9 against +0.65), but Nc3 keeps the same set-up as against 2…Nf6.',
        },
        {
          san: 'Nd7',
          why: 'Black backs up a later …e5 with the queen\'s knight.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and guard d4 against …e5.',
          arrows: ['f3d4'],
          detail: '4.f4 is a little stronger (Stockfish about +0.65 against +0.55), but Nf3 keeps your set-up simple.',
        },
      ],
      plan:
        'After …e5, develop with Be3 and play h3 to keep …Bg4 out; Bc4 and castling also work. If Black swaps on d4, take back with the knight. Stockfish about +0.6.',
    },
    {
      id: 'wpi-2c6-qc7',
      name: '2…c6 3.Nc3 Qc7 4.Nf3',
      group: '2…c6',
      story: 'Black prepares …e5 with the queen off d8. Develop with Nf3.',
      moves: [
        'e4', 'd6', 'd4', 'c6', 'Nc3',
        {
          san: 'Qc7',
          why: 'Black prepares …e5: with the queen off d8, dxe5 dxe5 no longer trades queens.',
        },
        {
          san: 'Nf3',
          why: 'Develop and back up d4.',
          arrows: ['f3d4'],
          detail: '4.f4 is a little stronger (Stockfish about +0.9 against +0.6), but Nf3 keeps to the Classical set-up you play against 2…Nf6.',
        },
      ],
      plan:
        'After …e5, play Be2 or Bc4, h3 and a4, and castle; if Black swaps on d4, take back with the knight. Stockfish about +0.6.',
    },
    {
      id: 'wpi-2c6-nf6',
      name: '2…c6 3.Nc3 Nf6 4.Nf3',
      group: '2…c6',
      story: 'Black develops the knight: this is the Czech Pirc.',
      moves: [
        'e4', 'd6', 'd4', 'c6', 'Nc3',
        {
          san: 'Nf6',
          why: 'Black develops the knight: this is the Czech Pirc.',
        },
        'Nf3',
      ],
      plan: 'This is the same position as 2…Nf6 3.Nc3 c6 4.Nf3: against …Qa5, Bd2; against …Bg4, h3.',
    },
    {
      id: 'wpi-2c6-g6',
      name: '2…c6 3.Nc3 g6 4.Nf3',
      group: '2…c6',
      story: 'Black goes for a Modern set-up with …c6. Develop with Nf3: after …Bg7 this is your Modern repertoire.',
      moves: [
        'e4', 'd6', 'd4', 'c6', 'Nc3',
        {
          san: 'g6',
          why: 'Black goes for a Modern set-up with …c6.',
          arrows: ['f8g7:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop and stay flexible: after …Bg7 this is the Modern with …c6.',
          arrows: ['f3d4'],
          detail: '4.Be3 is a fraction stronger (Stockfish about +0.65 against +0.6).',
        },
      ],
      plan:
        'After …Bg7, Be2 and castle: this is the 4…c6 line of your Modern repertoire (1.e4 g6 2.d4 Bg7 3.Nc3 d6 4.Nf3 c6 5.Be2). Stockfish about +0.7.',
    },

    // ─────────────────────────────── 2...e6
    {
      id: 'wpi-2e6-c6',
      name: '2…e6 3.Nf3 c6 4.Bd3',
      group: '2…e6',
      story: 'Black builds a small centre with …d6 and …e6. Nf3 and Bd3, as in your French repertoire, then castle.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'e6',
          why: 'Black builds a small centre with pawns on d6 and e6.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, the same way your French repertoire meets this position.',
          arrows: ['f3d4', 'f3e5'],
          detail:
            'This position also comes from 1.e4 e6 2.d4 d6, and your French repertoire answers it with Nf3 and Bd3 too.',
        },
        {
          san: 'c6',
          why: 'Black covers d5 and b5 and keeps …d5 or …e5 in reserve.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop to its best square, behind the e4 pawn.',
          arrows: ['e1g1:b'],
          detail: '4.Bf4 and 4.c4 are a little stronger (Stockfish about +1.15 against +1.0), but Bd3 is the same set-up as against 3…Be7 and 3…h6.',
        },
      ],
      plan:
        'Castle, then h3 and a4 or c4: your centre gives you more space. If …e5, keep the tension with O-O and h3. If …d5, Black has spent two moves on the d-pawn: develop with Nc3 or Nbd2 and castle. Stockfish about +1.0.',
    },
    {
      id: 'wpi-2e6-nd7',
      name: '2…e6 3.Nf3 Nd7 4.Bd3',
      group: '2…e6',
      story: 'Black develops the queen\'s knight. Bd3, castle, then c4 and Nc3.',
      moves: [
        'e4', 'd6', 'd4', 'e6', 'Nf3',
        {
          san: 'Nd7',
          why: 'Black develops the queen\'s knight and keeps …e5 in reserve.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop and keep your set-up: Bd3, castle, then c4.',
          detail: '4.c4 is a little stronger (Stockfish about +1.05 against +0.85).',
        },
      ],
      plan: 'Castle and play c4 and Nc3, and use your extra space. Black usually plays …Ne7 or …e5 next. Stockfish about +0.8.',
    },
    {
      id: 'wpi-2e6-ne7',
      name: '2…e6 3.Nf3 Ne7 4.Bd3',
      group: '2…e6',
      story: 'Black puts the king\'s knight on e7. Bd3 and castle; if the knight goes to g6, h4 can chase it.',
      moves: [
        'e4', 'd6', 'd4', 'e6', 'Nf3',
        {
          san: 'Ne7',
          why: 'Black develops the king\'s knight to e7, heading for g6 or c6.',
          arrows: ['e7g6:b', 'e7c6:b'],
        },
        {
          san: 'Bd3',
          why: 'Develop the light-squared bishop and prepare to castle.',
          detail: '4.h4, against a knight coming to g6, is a little stronger (Stockfish about +1.05 against +0.9).',
        },
      ],
      plan:
        'Castle and play c3 or c4. If the knight goes to g6, h4 threatens h5 and chases it, as in your French repertoire. Stockfish about +1.0.',
    },
    {
      id: 'wpi-2e6-nf6',
      name: '2…e6 3.Nf3 Nf6 4.Bd3',
      group: '2…e6',
      story: 'Black brings the king\'s knight out against e4. Guard it with Bd3, castle, and play c4.',
      moves: [
        'e4', 'd6', 'd4', 'e6', 'Nf3',
        {
          san: 'Nf6',
          why: 'Black brings the king\'s knight out against e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop and protect e4.',
          arrows: ['d3e4'],
          detail: 'Bd3 is also Stockfish\'s choice here (about +0.85).',
        },
      ],
      plan: 'Castle, then c4 and Nc3 for a big centre. Black usually plays …Be7 and …O-O, with …e5 or …c5 later. Stockfish about +0.8.',
    },

    // ─────────────────────────────── 2...e5 and 2...Nd7: into the Philidor
    {
      id: 'wpi-2e5',
      name: '2…e5 3.Nf3',
      group: '2…e5 and 2…Nd7 — the Philidor',
      story: 'Black hits d4 at once. Nf3 defends it, and you are in the Philidor Defence with 3.d4.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'e5',
          why: 'Black hits d4 at once: this can become the Philidor.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and defend d4: this is the Philidor Defence with 3.d4.',
          arrows: ['f3d4', 'f3e5'],
          detail:
            'This is Stockfish\'s choice (about +0.7), and it reaches 1.e4 e5 2.Nf3 d6 3.d4 from your Philidor repertoire. 3.dxe5 dxe5 4.Qxd8+ Kxd8 is a quiet queenless game and gives Black less to worry about.',
        },
      ],
      plan:
        'You are in your Philidor repertoire: after …exd4, Nxd4 and Nc3; after …Nf6, Nc3; after …Bg4, dxe5. Stockfish about +0.5.',
    },
    {
      id: 'wpi-2nd7-e5',
      name: '2…Nd7 3.Nc3 e5 4.Nf3',
      group: '2…e5 and 2…Nd7 — the Philidor',
      story: 'Black heads for a Philidor set-up with the knight on d7. Nc3 and Nf3: this is the Hanham from your Philidor repertoire.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'Nd7',
          why: 'Black heads for a Philidor set-up and keeps …Nf6 for later.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop the knight and keep e4 under guard.',
          arrows: ['c3e4'],
          detail:
            '3.f4 is a fraction stronger (Stockfish about +0.75 against +0.65). With Nc3 you meet …e5 and …Ngf6 with Nf3, which leads into your Philidor repertoire.',
        },
        {
          san: 'e5',
          why: 'Black stakes a claim to e5, backed by the d7 knight.',
          arrows: ['d7e5'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4: this is the Philidor\'s Hanham line.',
          arrows: ['f3d4', 'f3e5'],
          detail:
            '4.f4 is a little stronger (Stockfish about +0.6 against +0.5), but it is sharp, and you already know this position from your Philidor repertoire: 1.e4 e5 2.Nf3 d6 3.d4 Nd7 4.Nc3.',
        },
      ],
      plan:
        'This is the Hanham from your Philidor repertoire: Bc4 next, and after …Ngf6 and …Be7 you have the Lion set-up. Stockfish about +0.7.',
    },
    {
      id: 'wpi-2nd7-c6',
      name: '2…Nd7 3.Nc3 c6 4.Nf3',
      group: '2…e5 and 2…Nd7 — the Philidor',
      story: 'Black adds …c6 and waits. Nf3: this is the 2…c6 3.Nc3 Nd7 line.',
      moves: [
        'e4', 'd6', 'd4', 'Nd7', 'Nc3',
        {
          san: 'c6',
          why: 'Black adds …c6 and waits to see where your pieces go.',
        },
        'Nf3',
      ],
      plan: 'This is the same position as 2…c6 3.Nc3 Nd7 4.Nf3: after …e5, Be3 and h3, or Bc4, and castle.',
    },
    {
      id: 'wpi-2nd7-g6',
      name: '2…Nd7 3.Nc3 g6 4.Nf3',
      group: '2…e5 and 2…Nd7 — the Philidor',
      story: 'Black switches to a Modern set-up with the knight on d7. Nf3: after …Bg7 this is your Modern repertoire.',
      moves: [
        'e4', 'd6', 'd4', 'Nd7', 'Nc3',
        {
          san: 'g6',
          why: 'Black switches to a Modern set-up with the knight on d7.',
          arrows: ['f8g7:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop: after …Bg7 this is the Modern\'s 4…Nd7 line.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'After …Bg7, Be2 and castle: this is 4…Nd7 5.Be2 from your Modern repertoire. If Black then plays …Ngf6, e5 hits the knight. Stockfish about +0.75.',
    },
    {
      id: 'wpi-2nd7-ngf6',
      name: '2…Nd7 3.Nc3 Ngf6 4.Nf3',
      group: '2…e5 and 2…Nd7 — the Philidor',
      story: 'Black develops the other knight: this is 2…Nf6 3.Nc3 Nbd7.',
      moves: [
        'e4', 'd6', 'd4', 'Nd7', 'Nc3',
        {
          san: 'Ngf6',
          why: 'Black develops the king\'s knight: this is the 3…Nbd7 line.',
        },
        'Nf3',
      ],
      plan: 'This is the same position as 2…Nf6 3.Nc3 Nbd7 4.Nf3: after …e5, Bc4 gives the Lion.',
    },

    // ─────────────────────────────── Other 2nd moves
    {
      id: 'wpi-2nc6',
      name: '2…Nc6 3.Nf3 Bg4 4.d5',
      group: 'Other 2nd moves',
      story: 'Black attacks d4 with the knight and pins your f3 knight. Push past with d5, and …Ne5 runs into a trap.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'Nc6',
          why: 'Black attacks d4 with the knight at once.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 with the knight.',
          arrows: ['f3d4'],
          detail: '3.d5 is a little stronger (Stockfish about +0.9 against +0.7), but Nf3 meets …Nf6 with Nc3, a line of the main repertoire.',
        },
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight, one of d4\'s guards.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'd5',
          why: 'Push past: the knight is kicked, and d4 is no longer a target.',
          arrows: ['d5c6:r'],
          detail: 'd5 is much stronger than 4.Be2 (Stockfish about +1.45 against +0.95).',
        },
      ],
      plan:
        'If …Ne5, the club favourite, Nxe5! uncovers your queen on the g4 bishop: …dxe5 Qxg4 wins a piece, and …Bxd1 runs into Bb5+ c6 dxc6, and you come out clearly better. After …Nb8 or …Bxf3, develop with Nc3 and Be2 and use your space. Stockfish about +1.5.',
    },
    {
      id: 'wpi-2c5',
      name: '2…c5 3.dxc5 Qa5+ 4.Nc3',
      group: 'Other 2nd moves',
      story: 'Black hits d4 with the c-pawn. Take it: Black must spend moves with the queen to win it back.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn, Sicilian-style.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take the pawn: Black has to spend time winning it back.',
          detail:
            '3.Nf3 cxd4 4.Nxd4 is an Open Sicilian, which your Sicilian repertoire avoids with 2.c3. dxc5 is also Stockfish\'s choice (about +1.4).',
        },
        {
          san: 'Qa5+',
          why: 'Black checks and gets ready to take back on c5.',
        },
        {
          san: 'Nc3',
          why: 'Block with a developing move.',
          detail: '4.c3 is weaker (Stockfish about +0.55 against +1.4). After Nc3 and …Qxc5, Be3 hits the queen again.',
        },
      ],
      plan:
        'After …Qxc5, Be3 or Nf3 and Be3 gain time on the queen; then Qd2 and castling. Black is behind in development. Stockfish about +1.5.',
    },
    {
      id: 'wpi-2f5',
      name: '2…f5 3.exf5 Bxf5 4.Nf3',
      group: 'Other 2nd moves',
      story: 'Black strikes at e4 with the f-pawn. Take it, develop, and challenge the f5 bishop with Bd3.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'f5',
          why: 'Black strikes at e4 with the f-pawn.',
          arrows: ['f5e4:r'],
        },
        {
          san: 'exf5',
          why: 'Take the pawn: Black has loosened the kingside.',
          detail: '3.Nc3 is just as good (Stockfish about +1.1 for both).',
        },
        {
          san: 'Bxf5',
          why: 'Black wins the pawn back and develops the bishop.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight; Bd3 next challenges the f5 bishop.',
          arrows: ['f1d3:b'],
        },
      ],
      plan:
        'After …Nf6, Bd3 (Bb5+ c6 first is also good) and castle. The e6 square has lost its f-pawn guard, and Re1 and Qe2 aim down the e-file. Stockfish about +1.2.',
    },
    {
      id: 'wpi-2b6',
      name: '2…b6 3.Nc3',
      group: 'Other 2nd moves',
      story: 'Black prepares …Bb7 against e4. Guard it with Nc3, then Bd3 and Nf3.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'b6',
          why: 'Black prepares …Bb7 to hit e4.',
          arrows: ['c8b7:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop with a guard for e4 before …Bb7 arrives.',
          arrows: ['c3e4'],
        },
      ],
      plan: 'After …Bb7, Bd3 keeps e4 firm; then Nf3, castle and use the space. Stockfish about +1.0.',
    },
    {
      id: 'wpi-2a6',
      name: '2…a6 3.Nc3',
      group: 'Other 2nd moves',
      story: 'Black prepares …b5. Develop with Nc3: …a6 does nothing in the centre.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'a6',
          why: 'Black prepares …b5 and keeps the set-up flexible.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop and cover e4 and d5: …a6 is slow.',
          arrows: ['c3e4', 'c3d5'],
        },
      ],
      plan:
        'Develop with Nf3 and Be3 or Be2, and castle. If …g6 and …Bg7 follow, you have a Modern with …a6 thrown in. Stockfish about +0.7.',
    },
    {
      id: 'wpi-2bd7',
      name: '2…Bd7 3.Nf3',
      group: 'Other 2nd moves',
      story: 'Black develops the bishop to a modest square. Develop with Nf3 and Bc4.',
      moves: [
        'e4', 'd6', 'd4',
        {
          san: 'Bd7',
          why: 'Black develops the bishop modestly, keeping …Nc6 or …Bc6 in mind.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight; Black\'s bishop does little on d7.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'Develop with Bc4 or Nc3 and castle; the d7 bishop takes d7 away from Black\'s knight. Stockfish about +1.0.',
    },
  ],
};
