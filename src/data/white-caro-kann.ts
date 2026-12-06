import type { Repertoire } from './types';
import { whiteCaroKannMeta } from './white-caro-kann.meta';

export const whiteCaroKannRepertoire: Repertoire = {
  ...whiteCaroKannMeta,
  intro:
    'Against 1…c6 you play 2.d4 and, after 2…d5, 3.e5: the Advance. The centre locks and you have space on the kingside. Black\'s light-squared bishop usually comes out to f5 before …e6, so this is not a French with a bad bishop: your edge is space and quick development. ' +
    'Against 3…Bf5 you use the Short set-up: Nf3, Be2 and castle. If Black hits d4 at once with …c5, Be3 adds a guard, and against …Qb6, Nc3 leaves b2 as bait. Once you have castled, c4 is usually the answer to …c5: it opens the centre while Black\'s king is still in it. ' +
    'Against 3…c5, 4.c3 holds d4 as in the French, and Be2 comes before Nf3 so that …Bg4 can\'t pin the knight. 3…e6 is a French Advance with …c6 thrown in, and it joins your French repertoire. Against Black\'s other second moves, develop with Nf3 and keep the centre.',
  principles: [
    {
      title: 'Push e5, develop, castle',
      body: '3.e5 takes f6 from Black\'s king\'s knight, so it goes to e7 or h6, and the b8 knight to d7 or c6. You develop with Nf3, Be2 and castling, then play c3 or Be3 to back up d4, or c4 to hit d5. Against …Bf5 the bishop goes to e2, not d3: on d3 it is swapped off by …Bxd3 and blocks your queen\'s view of d4.',
    },
    {
      title: 'Count the guards on d4',
      body: 'Black hits d4 with …c5, …Nc6 and sometimes a knight on f5, and a queen on b6 lines up behind the c5 pawn, joining in once that pawn has gone. Before each move, count Black\'s attackers and your guards: the f3 knight, the queen while d2 and d3 are empty, a bishop on e3 and a pawn on c3. If the count comes up short, Black wins the pawn.',
    },
    {
      title: 'Let the queen take b2',
      body: 'Against …Qb6, b2 often has no guard, and you can leave it: after …Qxb2 the queen is deep in your half and short of squares. With the knight on c3, Qb1 offers the queen trade, and …Qxc3+? runs into Bd2. After castling, Qe1 and Rb1 hunt the queen, and Black has to trade queens, though Black keeps the extra pawn. Only castle early when that hunt works.',
    },
    {
      title: 'Strike with c4 once you have castled',
      body: 'When Black plays …c5 before getting the kingside pieces out, and your king is safe, c4 usually hits hardest: it strikes at d5 from the other side, and the centre opens while Black\'s king is still on e8. Nxd4 or Nxc4 often comes with a hit on the f5 bishop or the queen. After 5…a6, though, Be3 is the better answer, and after 5…h6 it is just as good.',
    },
    {
      title: 'Take on c5 when it wins time',
      body: 'Sometimes the best answer to …c5 is dxc5. You give up d4, but Black has to spend time winning the pawn back, and b4 can hold it. Watch for the fork: after …Qa5+ c3 and …Bxc5, b4 hits the queen and the bishop at once.',
    },
    {
      title: 'Hunt the f5 bishop only when it pays',
      body: 'Nh4 or g4 can chase the f5 bishop, but only with a point: Nh4 when it swaps the bishop off for your knight, or g4 when the bishop is short of squares. Once Black has played …e6, Nh4 drops the knight to …Qxh4, unless a piece on e7 blocks the queen\'s path.',
    },
  ],
  lines: [
    // ─────────────────────────────── 3...Bf5 4.Nf3 e6 5.Be2 c5 6.Be3 Qb6 7.Nc3
    {
      id: 'wck-main',
      name: '5…c5 6.Be3 Qb6 7.Nc3 Nc6 8.O-O Qxb2 9.Qe1: the main line',
      group: '5…c5 6.Be3 Qb6 7.Nc3',
      story:
        'Black hits d4 and b2 at once. Be3 guards d4, Nc3 develops, and you castle. If the queen takes on b2, Qe1 and Rb1 hunt it, and Black has to trade queens: Black keeps the extra pawn, but your rooks are the more active.',
      moves: [
        ...whiteCaroKannMeta.trunk,
        {
          san: 'd4',
          why: 'Take the centre with a second pawn.',
          arrows: ['d4c5', 'd4e5'],
        },
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn, backed up by the c6 pawn.',
          arrows: ['d5e4:r', 'c6d5'],
        },
        {
          san: 'e5',
          why: 'Push past with the Advance: the centre locks and you gain space on the kingside.',
          arrows: ['e5f6', 'e5d6'],
          detail:
            'e5 takes f6 from Black\'s king\'s knight. 3.Nc3 and 3.Nd2 are just as good (Stockfish rates all three about +0.3), but they lead to the main lines, with a lot of theory. The Advance gives you one structure and one plan: develop, castle and use your space.',
        },
        {
          san: 'Bf5',
          why: 'Black brings the light-squared bishop out before …e6 shuts it in.',
          arrows: ['f5c2:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight: it guards d4 and e5, and starts the Short set-up.',
          arrows: ['f3d4', 'f3e5'],
          detail:
            '4.Be2 is just as good and usually comes to the same thing. 4.Bd3, the club favourite with 4.Nf3, swaps off the bishop Black has just brought out, and after 4…Bxd3 5.Qxd3 e6 Black is comfortable (Stockfish about +0.15 against +0.45). 4.g4 chases the bishop at once, but it is sharp and no better (about +0.2).',
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and backs up d5, with the c8 bishop already outside the chain.',
          arrows: ['e6d5'],
        },
        {
          san: 'Be2',
          why: 'Develop the bishop and get ready to castle.',
          arrows: ['e1g1:b'],
          detail:
            'On e2 the bishop keeps the d-file open, so your queen still guards d4. On d3 it would just be swapped off by …Bxd3.',
          avoid: [
            {
              san: 'Bd3',
              why: '5.Bd3?! Bxd3 6.Qxd3 c5 swaps off Black\'s best bishop, and Black hits d4 at once (Stockfish about +0.1 against +0.4).',
            },
            {
              san: 'Nh4',
              why: '5.Nh4?? chases the bishop but drops the knight: 5…Qxh4, as …e6 has opened the d8–h4 diagonal.',
            },
          ],
        },
        {
          san: 'c5',
          why: 'Black hits the base of your chain at once, before developing the kingside.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Be3',
          why: 'Give d4 a third guard with the bishop.',
          arrows: ['e3d4', 'f3d4', 'd1d4'],
          detail:
            'Count d4: the c5 pawn attacks it, and the knight, the queen and now the bishop guard it. Be3 also backs up dxc5 if that becomes good. 6.c3 and 6.O-O are the usual club moves, but they let Black equalise (Stockfish about +0.25 against +0.55 for Be3).',
          avoid: [
            {
              san: 'dxc5',
              why: '6.dxc5? Bxc5 gives up d4 for nothing, and Black\'s bishop comes to c5 without loss of time (Stockfish about −0.25 against +0.55).',
            },
          ],
        },
        {
          san: 'Qb6',
          why: 'Black hits b2 and lines the queen up behind the c5 pawn against d4.',
          arrows: ['b6b2:r', 'c5d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop and leave b2 as bait: if the queen takes it, it is in danger.',
          arrows: ['c3b5:b', 'c3a4:b'],
          detail:
            'This is the only good move here. After …Qxb2, Qb1 offers the queen trade, and …Qxc3+ walks into Bd2. If Black leaves b2 alone and plays …Nc6, you castle, and taking on b2 is met by Qe1 and Rb1.',
          avoid: [
            {
              san: 'O-O',
              why: '7.O-O?! Qxb2 8.c4 Ne7: with no knight on c3 there is no queen hunt, and you get only some play for the pawn (Stockfish about +0.2 against +0.7).',
            },
            {
              san: 'b3',
              why: '7.b3?! guards b2 but loses time: 7…Nc6 8.O-O cxd4 9.Nxd4 Nxd4 10.Bxd4 Bc5 and the game is level (Stockfish about −0.1 against +0.7).',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Black adds the knight against d4 and keeps …Qxb2 in hand.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle, and let the queen take b2 if it wants to.',
          arrows: ['a1b1:b'],
          detail:
            'Count d4: the c5 pawn and the c6 knight attack it, and Be3, the knight and your queen guard it, so it is safe. b2 is not: but after …Qxb2, Qe1 guards the c3 knight and Rb1 hunts the queen.',
          avoid: [
            {
              san: 'Na4',
              why: '8.Na4?! hits the queen but loses time: 8…Qa5+ 9.c3 c4 and Black is fine (Stockfish about +0.15 against +0.7).',
            },
            {
              san: 'dxc5',
              why: '8.dxc5?! Bxc5 9.Bxc5 Qxc5 gives up d4 and swaps off your dark-squared bishop, its best guard (Stockfish about 0.0 against +0.7).',
            },
          ],
        },
        {
          san: 'Qxb2',
          why: 'Black grabs the b2 pawn, and the queen now hits your c3 knight.',
          arrows: ['b2c3:r'],
        },
        {
          san: 'Qe1',
          why: 'Guard the c3 knight and get ready for Rb1.',
          arrows: ['e1c3', 'a1b1:b'],
          detail: 'Black\'s queen has few safe squares now, so Black usually opens lines at once with …cxd4.',
          avoid: [
            {
              san: 'Nb5',
              why: '9.Nb5? c4 10.Nc7+ Kd7 11.Nxa8 Bxc2 leaves your knight stuck on a8 and Black on top (Stockfish about −0.4 against +0.5).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'Black swaps off the c-pawn, which frees b4 for the bishop.',
        },
        {
          san: 'Bxd4',
          why: 'Take back with the bishop, so that after …Nxd4 your knight lands on d4.',
          avoid: [
            {
              san: 'Nxd4',
              why: '10.Nxd4? Bb4 pins the c3 knight to your queen: 11.Nxf5 Qxc3 12.Nd6+ Kf8 13.Qxc3 Bxc3 and Black is a pawn up (Stockfish about −0.25).',
            },
          ],
        },
        {
          san: 'Nxd4',
          why: 'Black swaps off your bishop.',
        },
        {
          san: 'Nxd4',
          why: 'Take back: the knight now hits the f5 bishop.',
          arrows: ['d4f5:r'],
        },
        {
          san: 'Bb4',
          why: 'Black pins the c3 knight to your queen.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'Rb1',
          why: 'Hit the queen: on b2 it is surrounded by your pieces.',
          arrows: ['b1b2:r'],
          detail:
            'Black\'s best is to give the queen back: 12…Bxc3 13.Rxb2 Bxe1 14.Rxe1, and the queens are off.',
        },
        {
          san: 'Bxc3',
          why: 'Black takes the knight, and the bishop now hits your queen.',
          arrows: ['c3e1:r'],
        },
        {
          san: 'Rxb2',
          why: 'Take the queen.',
        },
        {
          san: 'Bxe1',
          why: 'Black takes your queen in return.',
        },
        {
          san: 'Rxe1',
          why: 'Take back: the queens are off and your rooks are the active ones.',
          arrows: ['b2b7:r'],
        },
      ],
      plan:
        'Black is a pawn up, but Black\'s king and g8 knight are still at home, and your rook on b2 has the half-open b-file. After …b6, h4 and Nxf5 can give Black doubled f-pawns, and c4 breaks up the centre. If Black castles long instead, Reb1 doubles your rooks against b7. Stockfish about +0.3.',
    },
    {
      id: 'wck-qb6-cxd4',
      name: '8…cxd4? 9.Nxd4: Black loses material',
      group: '5…c5 6.Be3 Qb6 7.Nc3',
      story:
        'Black swaps on d4 too early. Take back with the knight: it hits the f5 bishop, and after …Nxd4 Bxd4 your bishop hits the queen. Once the queen moves, g4 and f4–f5 hunt the bishop.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Qb6', 'Nc3', 'Nc6', 'O-O',
        {
          san: 'cxd4',
          why: 'Black swaps on d4, but this opens the line from your bishop to the queen.',
        },
        {
          san: 'Nxd4',
          why: 'Take back with the knight: it hits the f5 bishop and the c6 knight.',
          arrows: ['d4f5:r', 'd4c6:r'],
          detail:
            'Your knight is attacked twice (the c6 knight and the queen) and guarded twice (the bishop and the queen). If Black swaps on d4, Bxd4 hits the queen.',
          avoid: [
            {
              san: 'Bxd4',
              why: '9.Bxd4? Qd8! keeps the knight on c6, so nothing gets taken back on d4 with a hit on the queen, and Black is fine (Stockfish about +0.2 against +4.9).',
            },
          ],
        },
        {
          san: 'Nxd4',
          why: 'Black swaps knights.',
        },
        {
          san: 'Bxd4',
          why: 'Take back with the bishop, which hits the queen.',
          arrows: ['d4b6:r'],
        },
      ],
      plan:
        'The queen has to move. After …Qa5, g4 hits the f5 bishop, and after …Bg6, f4–f5 chases it again with nowhere good to go. After …Qc7 or …Qb4, Nb5 jumps in, eyeing c7, d6 and a7. Either way Black loses material. Stockfish about +5.',
    },
    {
      id: 'wck-qb6-nc6-c4',
      name: '8…c4 9.Rb1',
      group: '5…c5 6.Be3 Qb6 7.Nc3',
      story: 'Black shuts the queenside with …c4. Guard b2 with the rook, then break up the c4 pawn with b3, or play on the kingside.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Qb6', 'Nc3', 'Nc6', 'O-O',
        {
          san: 'c4',
          why: 'Black locks the queenside, gaining space but taking the pressure off d4.',
          arrows: ['c4b3:r'],
        },
        {
          san: 'Rb1',
          why: 'Guard b2 with the rook, so the queen has nothing to take.',
          arrows: ['b1b2'],
          avoid: [
            {
              san: 'b3',
              why: '9.b3?! leaves the c3 knight loose: 9…Qa5 hits it, and after 10.Nb1 c3 Black\'s pawn digs in (Stockfish about +0.35 against +0.8).',
            },
          ],
        },
      ],
      plan:
        'With …c4 Black no longer presses on d4. If the queen drops back to d8, b3 breaks up Black\'s chain; if it goes to a5, a3 first. Nh4 can swap off the f5 bishop while the queen is away from d8, but with the queen on d8 and e7 empty, …Qxh4 wins the knight. Stockfish about +0.8.',
    },
    {
      id: 'wck-qxb2-qxc3',
      name: '7…Qxb2 8.Qb1 Qxc3+? 9.Bd2 Qxc2 10.Qxb7',
      group: '5…c5 6.Be3 Qb6 7.Nc3',
      story:
        'Black grabs b2 at once. Qb1 offers the queen trade. If the queen takes the knight with check instead, Bd2 hits it, and Qxb7 hits the a8 rook.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Qb6', 'Nc3',
        {
          san: 'Qxb2',
          why: 'Black grabs the b2 pawn before you have castled.',
          arrows: ['b2c3:r'],
        },
        {
          san: 'Qb1',
          why: 'Offer the queen trade: after …Qxb1+ Rxb1 your rook has the b-file.',
          arrows: ['b1b2:r'],
          detail:
            'After 8…Qxb1+ 9.Rxb1 the b7 pawn is under fire and Black is behind in development. 8.Nb5 is the famous try, but after 8…c4 9.Rb1 Qxc2 Black swaps queens with two extra pawns and holds (Stockfish 0.0 against +0.8 for Qb1).',
          avoid: [
            {
              san: 'Nb5',
              why: '8.Nb5?! c4 9.Rb1 Qxc2 10.Qxc2 Bxc2 leaves Black two pawns up, with just enough play for you to hold (Stockfish 0.0 against +0.8).',
            },
          ],
        },
        {
          san: 'Qxc3+',
          why: 'Black takes the knight with check, but the queen is now out on a limb.',
          arrows: ['c3e1:r'],
        },
        {
          san: 'Bd2',
          why: 'Block the check with the bishop, which hits the queen.',
          arrows: ['d2c3:r'],
        },
        {
          san: 'Qxc2',
          why: 'The queen escapes to c2, where it hits your queen.',
          arrows: ['c2b1:r'],
        },
        {
          san: 'Qxb7',
          why: 'Step out of the attack with gain of time: your queen hits the a8 rook.',
          arrows: ['b7a8:r'],
        },
      ],
      plan:
        'The a8 rook is attacked, and Bb5+ hits the king. Look at Bb5+ first: against most replies it wins at once. After …a6, which covers b5, Rc1 hunts the queen on c2 instead, and Black has to give it up for the rook. Black is a knight and a pawn up for now, but you win far more back. Stockfish about +10.',
    },
    {
      id: 'wck-qxb2-bxc2',
      name: '7…Qxb2 8.Qb1 Qxc3+? 9.Bd2 Bxc2 10.Qb5+',
      group: '5…c5 6.Be3 Qb6 7.Nc3',
      story: 'Black hits your queen with the bishop instead, but leaves the queen en prise. Check on b5 first, then take the queen with the bishop.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Qb6', 'Nc3', 'Qxb2', 'Qb1', 'Qxc3+', 'Bd2',
        {
          san: 'Bxc2',
          why: 'Black hits your queen with the bishop, leaving the queen on c3 for now.',
          arrows: ['c2b1:r'],
        },
        {
          san: 'Qb5+',
          why: 'Step out of the attack with check; Bxc3 comes next.',
          arrows: ['b5e8:r', 'd2c3:r'],
          avoid: [
            {
              san: 'Qxb7',
              why: '10.Qxb7?? Qxa1+ 11.Qb1 Qxb1+ 12.Bc1 Qxc1+ 13.Bd1 Qxd1# is mate.',
            },
            {
              san: 'Bxc3',
              why: '10.Bxc3? Bxb1 11.Rxb1 swaps queens and leaves Black two pawns up (Stockfish about −2.8).',
            },
          ],
        },
      ],
      plan:
        'Black has to answer the check, and then Bxc3 wins the queen. You end up a queen for a knight and two pawns. Develop, castle and swap pieces. Stockfish about +8.',
    },
    {
      id: 'wck-qxb2-qxb1',
      name: '7…Qxb2 8.Qb1 Qxb1+ 9.Rxb1 b6 10.dxc5',
      group: '5…c5 6.Be3 Qb6 7.Nc3',
      story: 'Black takes the queen trade. Your rook takes over the b-file, and dxc5 opens more lines against Black\'s queenside.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Qb6', 'Nc3', 'Qxb2', 'Qb1',
        {
          san: 'Qxb1+',
          why: 'Black swaps queens, keeping the extra pawn for now.',
        },
        {
          san: 'Rxb1',
          why: 'Take back with the rook, which lands on the half-open b-file.',
          arrows: ['b1b7:r'],
        },
        {
          san: 'b6',
          why: 'Black pushes the b-pawn to b6, where the a7 pawn guards it, and backs up c5.',
        },
        {
          san: 'dxc5',
          why: 'Take on c5 and open the queenside.',
          arrows: ['c3b5:b'],
          detail:
            'After …bxc5, Nb5 heads for c7, d6 or a7, and your rook on b1 eyes b7. Black is still a pawn up, but you have more than enough play for it.',
        },
      ],
      plan:
        'After …bxc5, Nb5 threatens Nc7+ and Nd6+, and Rb7 hits the seventh rank; after …Bxc5, take back with Bxc5 first. Black is a pawn up but behind in development, with weak queenside pawns. Stockfish about +1.1.',
    },
    {
      id: 'wck-qb6-c4',
      name: '7…c4 8.Rb1',
      group: '5…c5 6.Be3 Qb6 7.Nc3',
      story: 'Black locks the queenside before castling. Guard b2 with the rook, castle, and break up the c4 pawn with b3.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Qb6', 'Nc3',
        {
          san: 'c4',
          why: 'Black closes the queenside and gives up the pressure on d4.',
          arrows: ['c4b3:r'],
        },
        {
          san: 'Rb1',
          why: 'Guard b2 before you castle.',
          arrows: ['b1b2'],
          avoid: [
            {
              san: 'O-O',
              why: '8.O-O? Qxb2 and this time the queen gets out: 9.Qb1 Qxb1 10.Raxb1 b6 leaves Black a pawn up (Stockfish about −1.7).',
            },
          ],
        },
      ],
      plan:
        'Castle next, then b3 to break up the c4 pawn. If the queen drops back to d8 and the bishop goes to b4, Bg5 hits the queen first. Nh4 against the f5 bishop only while the queen is off d8: with the queen on d8 and e7 empty, …Qxh4 wins the knight. Stockfish about +0.7.',
    },
    // ─────────────────────────────── 6...cxd4 7.Nxd4
    {
      id: 'wck-cxd4-bg6-qc7',
      name: '6…cxd4 7.Nxd4 Bg6 8.O-O Nc6 9.Nxc6 bxc6 10.c4 Ne7 11.Qa4 Qc7 12.cxd5',
      group: '5…c5 6.Be3 cxd4 7.Nxd4',
      story:
        'Black drops the bishop back to g6 and loses time. Castle, swap on c6 and hit d5 with c4. Qa4 pins the c6 pawn, so it can\'t take back on d5.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3',
        {
          san: 'cxd4',
          why: 'Black swaps on d4 at once.',
        },
        {
          san: 'Nxd4',
          why: 'Take back with the knight: it lands in the centre and hits the f5 bishop.',
          arrows: ['d4f5:r'],
          avoid: [
            {
              san: 'Bxd4',
              why: '7.Bxd4?! Ne7 8.O-O Nbc6 9.c3 Ng6 lets Black\'s knights pile up on d4 and e5 (Stockfish about −0.1 against +0.55).',
            },
          ],
        },
        {
          san: 'Bg6',
          why: 'Black tucks the bishop away from your knight, but spends a move doing it.',
        },
        {
          san: 'O-O',
          why: 'Castle: Black has lost time, so get your king safe and your rooks ready.',
          avoid: [
            {
              san: 'c4',
              why: '8.c4?! Bb4+ 9.Nc3 Ne7 lets Black develop with check (Stockfish about +0.5 against +1.25).',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Black develops the queen\'s knight and hits your knight on d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nxc6',
          why: 'Swap knights: after …bxc6 Black\'s pawns on c6 and d5 are easier to hit.',
          detail: '9.c4 is also strong (Stockfish about +1.4 against +1.85).',
          avoid: [
            {
              san: 'f4',
              why: '9.f4?! Bc5 10.c3 Nge7 lets Black\'s pieces come out, and the f4 push has loosened your king (Stockfish about −0.1 against +1.85).',
            },
          ],
        },
        {
          san: 'bxc6',
          why: 'Black takes back towards the centre.',
        },
        {
          san: 'c4',
          why: 'Hit d5 at once, while Black\'s king is still in the centre.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Ne7',
          why: 'Black develops the knight to guard c6 and d5.',
          arrows: ['e7c6', 'e7d5'],
        },
        {
          san: 'Qa4',
          why: 'Pin the c6 pawn to the king, so it can\'t take back on d5.',
          arrows: ['a4c6:r', 'c6e8:r'],
          avoid: [
            {
              san: 'Nc3',
              why: '11.Nc3?! d4 gives up a pawn to swap queens and free Black\'s game (Stockfish about +1.35 against +2.0).',
            },
          ],
        },
        {
          san: 'Qc7',
          why: 'Black guards the c6 pawn a second time.',
          arrows: ['c7c6'],
        },
        {
          san: 'cxd5',
          why: 'Take on d5: the pinned c6 pawn can\'t take back.',
          arrows: ['d5c6:r', 'd5e6:r'],
          avoid: [
            {
              san: 'Nc3',
              why: '12.Nc3?! d4 gives up a pawn to free Black\'s pieces (Stockfish about +1.0 against +5.4).',
            },
          ],
        },
      ],
      plan:
        'After …exd5 or …Nxd5, Nc3 and Rc1 pile up on the pinned c6 pawn, and Black\'s king is still stuck in the centre with the f8 bishop and h8 rook at home. Stockfish about +6.',
    },
    {
      id: 'wck-cxd4-bg6-qd7',
      name: '6…cxd4 7.Nxd4 Bg6 8.O-O Nc6 9.Nxc6 bxc6 10.c4 Ne7 11.Qa4 Qd7 12.Rd1',
      group: '5…c5 6.Be3 cxd4 7.Nxd4',
      story: 'Black blocks the pin with the queen. Put your rook opposite it on the d-file: when the centre opens, the queen is in the firing line.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'cxd4', 'Nxd4', 'Bg6', 'O-O', 'Nc6', 'Nxc6', 'bxc6', 'c4', 'Ne7', 'Qa4',
        {
          san: 'Qd7',
          why: 'Black puts the queen behind c6, so the pawn now shields the queen instead of the king.',
          arrows: ['d7c6'],
        },
        {
          san: 'Rd1',
          why: 'Line the rook up with Black\'s queen on the d-file.',
          arrows: ['d1d5:r'],
          avoid: [
            {
              san: 'cxd5',
              why: '12.cxd5?! Nxd5 lets the knight take back, and Black holds both c6 and d5 (Stockfish about +0.7 against +2.0).',
            },
          ],
        },
      ],
      plan:
        'Nc3 next, then cxd5; if Black\'s knight goes to f5, take on d5 at once. The c6 pawn has to stay where it is to shield the queen, so d5 and a7 become targets, and your rook on d1 waits for the d-file to open. Stockfish about +2.',
    },
    {
      id: 'wck-cxd4-bg6-ne7',
      name: '6…cxd4 7.Nxd4 Bg6 8.O-O Ne7 9.c4',
      group: '5…c5 6.Be3 cxd4 7.Nxd4',
      story: 'Black develops the king\'s knight instead. Hit d5 with c4 straight away.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'cxd4', 'Nxd4', 'Bg6', 'O-O',
        {
          san: 'Ne7',
          why: 'Black develops the king\'s knight towards c6 or f5.',
          arrows: ['e7c6:b', 'e7f5:b'],
        },
        {
          san: 'c4',
          why: 'Strike at d5 before Black can castle.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'Nd2',
              why: '9.Nd2?! Nec6 10.N2f3 Be7 lets Black finish developing (Stockfish about +0.4 against +1.35).',
            },
          ],
        },
      ],
      plan:
        'If Black takes on c4, Qa4+ or Na3 wins the pawn back. Against …Nbc6, Qa4 pins the knight, as in the 7…Ne7 line; otherwise Nc3 and cxd5 open the centre against Black\'s king. Stockfish about +1.5.',
    },
    {
      id: 'wck-cxd4-bg6-a6',
      name: '6…cxd4 7.Nxd4 Bg6 8.O-O a6 9.c4',
      group: '5…c5 6.Be3 cxd4 7.Nxd4',
      story: 'Black keeps your pieces off b5 but falls further behind. c4 hits d5, and Qb3 hits b7.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'cxd4', 'Nxd4', 'Bg6', 'O-O',
        {
          san: 'a6',
          why: 'Black keeps your knight and bishop off b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'c4',
          why: 'Hit d5 while Black is still a long way from castling.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'f4',
              why: '9.f4?! Bc5 opens the g1–a7 diagonal against your king and lets Black develop (Stockfish about +0.4 against +2.25).',
            },
          ],
        },
      ],
      plan:
        'Against …Ne7, Qb3 hits b7, and Nc3 and cxd5 add to the pressure on d5. Against …dxc4, Bf3 hits b7 and the a8 rook behind it. Black is still two moves from castling, so open the centre quickly. Stockfish about +2.5.',
    },
    {
      id: 'wck-cxd4-ne7',
      name: '6…cxd4 7.Nxd4 Ne7 8.c4 Nbc6 9.Qa4',
      group: '5…c5 6.Be3 cxd4 7.Nxd4',
      story:
        'Black develops both knights towards your d4 knight. c4 hits d5, and Qa4 pins the c6 knight, so it can\'t take on d4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'cxd4', 'Nxd4',
        {
          san: 'Ne7',
          why: 'Black develops the king\'s knight, heading for c6 to hit d4.',
          arrows: ['e7c6:b'],
        },
        {
          san: 'c4',
          why: 'Hit d5 at once, before Black can castle.',
          arrows: ['c4d5:r'],
          detail: '8.O-O is also good (Stockfish about +0.4 against +0.7).',
          avoid: [
            {
              san: 'Nd2',
              why: '8.Nd2?! Nbc6 9.N2f3 Bg4 lets Black pile up on d4 and e5 (Stockfish about +0.3 against +0.7).',
            },
          ],
        },
        {
          san: 'Nbc6',
          why: 'Black brings the other knight to c6, against your knight on d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Qa4',
          why: 'Pin the c6 knight to the king, so it can\'t take on d4.',
          arrows: ['a4c6:r', 'c6e8:r'],
          detail:
            'The pinned knight can\'t move, and the e7 knight doesn\'t reach d4, so your knight is safe. 9.cxd5 and 9.Nc3 let Black swap on d4 and free the game.',
          avoid: [
            {
              san: 'Nc3',
              why: '9.Nc3?! Nxd4 10.Bxd4 dxc4 11.Bxc4 Nc6 hits your bishop, and Black is comfortable (Stockfish about −0.35 against +0.55).',
            },
            {
              san: 'cxd5',
              why: '9.cxd5?! Nxd5 10.Nxf5 exf5 opens lines for Black\'s pieces (Stockfish about −0.25 against +0.55).',
            },
          ],
        },
      ],
      plan:
        'Black\'s best is …Qd7, breaking the pin; then Nb5 heads for d6, cxd5 opens the centre, and Nc3 and castling short finish your development. Against …a6, which covers b5, Nc3 instead. Black\'s pieces are active, so keep d4 guarded as you go. Stockfish about +0.55.',
    },
    // ─────────────────────────────── 6...Nc6 7.dxc5
    {
      id: 'wck-nc6-qa5-nxb4',
      name: '6…Nc6 7.dxc5 Qa5+ 8.c3 Bxc5? 9.b4: the fork',
      group: '5…c5 6.Be3 Nc6 7.dxc5',
      story:
        'Black checks on a5 and takes c5 back with the bishop. b4 forks the queen and the bishop: Black gets two pawns for a piece at most.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3',
        {
          san: 'Nc6',
          why: 'Black adds the knight against d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take on c5: the e3 bishop backs the pawn up, and Black must spend time winning it back.',
          arrows: ['e3c5'],
          detail:
            'You give up d4, but Black\'s queen and bishop have to chase the c5 pawn, and b4 can hold it. Castling instead lets Black swap on d4 and free the game.',
          avoid: [
            {
              san: 'O-O',
              why: '7.O-O?! cxd4 8.Nxd4 Nxd4 9.Qxd4 Ne7 frees Black\'s game (Stockfish about +0.15 against +0.8).',
            },
          ],
        },
        {
          san: 'Qa5+',
          why: 'Black checks, aiming to win the c5 pawn back.',
          arrows: ['a5e1:r'],
        },
        {
          san: 'c3',
          why: 'Block with the c-pawn: it guards b4, ready for b4 to hold c5.',
          arrows: ['c3b4'],
          detail: '8.Qd2 and 8.Nc3 let Black win the pawn back in comfort (Stockfish about +0.3 or less, against +2.6).',
        },
        {
          san: 'Bxc5',
          why: 'Black takes back on c5 with the bishop, walking into a fork.',
        },
        {
          san: 'b4',
          why: 'Fork: the pawn hits the queen and the bishop at once.',
          arrows: ['b4a5:r', 'b4c5:r'],
          avoid: [
            {
              san: 'Bxc5',
              why: '9.Bxc5? Qxc5 swaps off your dark-squared bishop and Black is fine (Stockfish about 0.0 against +4.9).',
            },
          ],
        },
        {
          san: 'Nxb4',
          why: 'Black gives up the knight to get two pawns for it.',
        },
        {
          san: 'cxb4',
          why: 'Take the knight.',
        },
        {
          san: 'Bxb4+',
          why: 'Black takes a second pawn with check.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'Nbd2',
          why: 'Block with the knight: you are a piece up for two pawns.',
          detail: '11.Bd2 also wins, but it lets Black swap off a pair of bishops (Stockfish about +4 against +5).',
        },
      ],
      plan:
        'Castle, then bring a knight to d4, where it hits the f5 bishop; against …Rc8, Nd4 at once. Black\'s queenside pawns can only advance slowly, while your extra piece joins the fight at once. Stockfish about +5.5.',
    },
    {
      id: 'wck-nc6-qa5-bxb4',
      name: '6…Nc6 7.dxc5 Qa5+ 8.c3 Bxc5? 9.b4 Bxb4 10.cxb4',
      group: '5…c5 6.Be3 Nc6 7.dxc5',
      story: 'After the fork Black gives up the bishop instead. Take it: you are a piece up for two pawns.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Nc6', 'dxc5', 'Qa5+', 'c3', 'Bxc5', 'b4',
        {
          san: 'Bxb4',
          why: 'Black gives up the bishop for two pawns.',
        },
        {
          san: 'cxb4',
          why: 'Take the bishop; the queen will take on b4 with check.',
        },
      ],
      plan:
        'After …Qxb4+, block with Nbd2 and castle. Black has two pawns for the piece, but you have the extra piece, the two bishops and the better-placed pieces. Stockfish about +5.5.',
    },
    {
      id: 'wck-nc6-qa5-qc7',
      name: '6…Nc6 7.dxc5 Qa5+ 8.c3 Qc7 9.b4',
      group: '5…c5 6.Be3 Nc6 7.dxc5',
      story: 'Black sees the fork and drops the queen back. b4 holds the extra pawn.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Nc6', 'dxc5', 'Qa5+', 'c3',
        {
          san: 'Qc7',
          why: 'Black drops the queen back to c7, where it hits e5.',
          arrows: ['c7e5:r'],
        },
        {
          san: 'b4',
          why: 'Hold the c5 pawn with the b-pawn.',
          arrows: ['b4c5'],
          detail: '9.Nd4 is a touch stronger (Stockfish about +2.95 against +2.7), but b4 keeps the plan simple: hold c5.',
          avoid: [
            {
              san: 'Bd4',
              why: '9.Bd4?! Nge7 10.Na3 a6 lets Black develop and aim at c5 again (Stockfish about +1.05 against +2.95).',
            },
          ],
        },
      ],
      plan:
        'You are a pawn up, and b4 holds it. Only the f3 knight guards e5, against the queen and the c6 knight, but …Nxe5 Nxe5 Qxe5 runs into Qa4+, as in the 7…Qc7 line. Castle or bring the knight out with Na3, then Qa4 and b5 hit the c6 knight. Stockfish about +2.9.',
    },
    {
      id: 'wck-nc6-qc7',
      name: '6…Nc6 7.dxc5 Qc7 8.c3 Nxe5? 9.Nxe5 Qxe5 10.Qa4+',
      group: '5…c5 6.Be3 Nc6 7.dxc5',
      story:
        'Black hits e5 twice. c3 opens the d1–a4 diagonal for your queen: if Black grabs e5, Qa4+ drives the king out and Bf4 hits the queen.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Nc6', 'dxc5',
        {
          san: 'Qc7',
          why: 'Black hits e5 with the queen and the knight.',
          arrows: ['c7e5:r', 'c6e5:r'],
        },
        {
          san: 'c3',
          why: 'Open the d1–a4 diagonal for the queen and get ready for b4.',
          arrows: ['d1a4:b', 'b2b4:b'],
          detail:
            'If Black grabs e5 with …Nxe5, Nxe5 Qxe5 and Qa4+ hits the king, which has to move, and Bf4 then hits the queen.',
          avoid: [
            {
              san: 'Bb5',
              why: '8.Bb5?! Ne7 9.Nbd2 a6 lets Black catch up in development (Stockfish about +0.8 against +1.6).',
            },
          ],
        },
        {
          san: 'Nxe5',
          why: 'Black takes the e5 pawn: two attackers against one guard.',
        },
        {
          san: 'Nxe5',
          why: 'Take the knight on e5.',
        },
        {
          san: 'Qxe5',
          why: 'Black takes back, and the queen sits in the centre.',
        },
        {
          san: 'Qa4+',
          why: 'Check: Black has to move the king or give up a pawn with …b5.',
          arrows: ['a4e8:r'],
          avoid: [
            {
              san: 'Bb5+',
              why: '10.Bb5+? Ke7 lets the queen get back to c7, and much of your edge is gone (Stockfish about +2.5 against +5.7).',
            },
          ],
        },
        {
          san: 'Kd8',
          why: 'The king steps aside and can no longer castle.',
        },
        {
          san: 'Bf4',
          why: 'Hit the queen with the bishop.',
          arrows: ['f4e5:r'],
        },
      ],
      plan:
        'The queen has to move again. On e4 it hits your bishop and g2, but Qa5+ comes first and keeps the king on the run. Material is level, but Black\'s king is stuck in the centre, and the g8 knight, the f8 bishop and both rooks are still at home. Stockfish about +6.5.',
    },
    {
      id: 'wck-nc6-nge7',
      name: '6…Nc6 7.dxc5 Nge7 8.c3 Ng6 9.Qa4',
      group: '5…c5 6.Be3 Nc6 7.dxc5',
      story: 'Black develops and hits e5 with the knight from g6. Qa4 pins the c6 knight, so e5 has only one real attacker.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3', 'Nc6', 'dxc5',
        {
          san: 'Nge7',
          why: 'Black develops the king\'s knight, heading for g6 to hit e5.',
          arrows: ['e7g6:b'],
        },
        {
          san: 'c3',
          why: 'Get ready for b4, which holds the c5 pawn.',
          arrows: ['b2b4:b'],
        },
        {
          san: 'Ng6',
          why: 'Black\'s knight hits e5.',
          arrows: ['g6e5:r'],
        },
        {
          san: 'Qa4',
          why: 'Pin the c6 knight: e5 now has one real attacker and one guard.',
          arrows: ['a4c6:r', 'f3e5'],
          avoid: [
            {
              san: 'Bd4',
              why: '9.Bd4?! Be7 10.Nbd2 O-O lets Black castle and catch up (Stockfish 0.0 against +1.55).',
            },
          ],
        },
      ],
      plan:
        'You are a pawn up for now. Nbd2 and castling come first. Don\'t hurry with b4: after …Be7 it runs into …O-O and …a5, and Black gets the better game. Stockfish about +1.9.',
    },
    {
      id: 'wck-c5-nd7',
      name: '6…Nd7 7.O-O',
      group: '5…c5 6.Be3: other 6th moves',
      story: 'Black develops the knight, ready to take back on c5 with it. Castle: d4 has enough guards.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3',
        {
          san: 'Nd7',
          why: 'Black develops the queen\'s knight, ready to take back on c5 with it.',
          arrows: ['d7c5'],
        },
        {
          san: 'O-O',
          why: 'Castle: d4 has three guards against one attacker.',
          avoid: [
            {
              san: 'c4',
              why: '7.c4?! cxd4 8.Bxd4 Bb4+ 9.Nc3 Ne7 and Black is comfortable (Stockfish about +0.1 against +0.45).',
            },
          ],
        },
      ],
      plan:
        'If Black swaps on d4, take back with the knight. Otherwise Nbd2 and c4 next, hitting d5 now that your king is safe, and dxc5 when it wins time. Stockfish about +0.45.',
    },
    {
      id: 'wck-c5-c4',
      name: '6…c4 7.O-O',
      group: '5…c5 6.Be3: other 6th moves',
      story: 'Black locks the queenside. Castle, then break up the c4 pawn with b3.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5', 'Be3',
        {
          san: 'c4',
          why: 'Black locks the queenside and takes the pressure off d4.',
        },
        {
          san: 'O-O',
          why: 'Castle: with …c4, d4 is no longer under fire.',
          detail: '7.b3 at once is a touch stronger (Stockfish about +1.0 against +0.95), but castling first keeps it simple.',
          avoid: [
            {
              san: 'Nh4',
              why: '7.Nh4?? hunts the f5 bishop but drops the knight: 7…Qxh4, as nothing stands on e7 (Stockfish about −5).',
            },
          ],
        },
      ],
      plan:
        'b3 next breaks up Black\'s chain, and after …cxb3 axb3 your rook gets the a-file. Nh4 against the f5 bishop only once …Ne7 or …Be7 blocks the queen\'s path to h4: before that, …Qxh4 wins the knight. Stockfish about +1.25.',
    },
    // ─────────────────────────────── 5...Nd7 6.O-O
    {
      id: 'wck-nd7-c5-ne7',
      name: '5…Nd7 6.O-O c5 7.c4 Ne7 8.Nc3 dxc4 9.Bg5',
      group: '5…Nd7 6.O-O',
      story:
        'Black plays …c5 before castling. You have castled, so hit d5 with c4. After …Ne7 and …dxc4, Bg5 pins the e7 knight before you take back on c4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2',
        {
          san: 'Nd7',
          why: 'Black develops the queen\'s knight, ready to back up …c5.',
          arrows: ['c6c5:b'],
        },
        {
          san: 'O-O',
          why: 'Castle: with no …c5 yet, d4 is in no danger.',
        },
        {
          san: 'c5',
          why: 'Black hits d4, with the king still on e8.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c4',
          why: 'Strike at d5 from the other side: the centre opens while Black\'s king is in it.',
          arrows: ['c4d5:r'],
          detail:
            'Your king is safe and Black\'s is not, so open lines. 7.c3, the club favourite, gives Black time to finish developing (Stockfish about +0.45 against +0.95).',
          avoid: [
            {
              san: 'c3',
              why: '7.c3?! a6 8.Be3 Bg6 lets Black catch up, and c4 later costs you a move (Stockfish about +0.45 against +0.95).',
            },
          ],
        },
        {
          san: 'Ne7',
          why: 'Black develops the king\'s knight and keeps d5 guarded.',
          arrows: ['e7d5'],
        },
        {
          san: 'Nc3',
          why: 'Develop and add a second piece against d5.',
          arrows: ['c3d5:r', 'c4d5:r'],
          avoid: [
            {
              san: 'cxd5',
              why: '8.cxd5?! Nxd5 9.Nc3 Nxc3 10.bxc3 lets Black swap a pair of knights and ease the pressure (Stockfish about +0.25 against +1.45).',
            },
          ],
        },
        {
          san: 'dxc4',
          why: 'Black gives up the centre to open lines for the pieces.',
        },
        {
          san: 'Bg5',
          why: 'Pin the e7 knight to the queen before taking back on c4.',
          arrows: ['g5e7:r'],
          detail:
            'The c4 pawn will not run away. First the pin ties Black down, then Nd2 and Nxc4 win the pawn back, and d4–d5 opens the centre. 9.Bxc4, the natural move, lets Black untangle with …a6 and …Nb6 (Stockfish about +0.7 against +1.7).',
          avoid: [
            {
              san: 'Bxc4',
              why: '9.Bxc4?! a6 10.Re1 Nb6 lets Black\'s knights settle and hit d4 (Stockfish about +0.7 against +1.7).',
            },
          ],
        },
      ],
      plan:
        'Black has to break the pin with …Qc8 or …Qb8; …h6? allows Nb5, heading for d6. Then Nd2 and Nxc4 win the pawn back, and d4–d5 opens the centre against Black\'s king. Stockfish about +1.8.',
    },
    {
      id: 'wck-nd7-c5-dxc4',
      name: '5…Nd7 6.O-O c5 7.c4 dxc4 8.Nc3 cxd4 9.Nxd4',
      group: '5…Nd7 6.O-O',
      story: 'Black takes on c4 at once. Develop first with Nc3; after …cxd4, the knight takes back in the centre and hits the f5 bishop and e6.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O', 'c5', 'c4',
        {
          san: 'dxc4',
          why: 'Black takes the c4 pawn straight away.',
        },
        {
          san: 'Nc3',
          why: 'Develop first: the c4 pawn will not run away.',
          arrows: ['c3d5:b'],
          avoid: [
            {
              san: 'Bxc4',
              why: '8.Bxc4?! a6 9.Nc3 Ne7 lets Black develop before the centre opens (Stockfish about +0.65 against +1.1).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'Black swaps on d4 as well.',
        },
        {
          san: 'Nxd4',
          why: 'Take back with the knight: it hits the f5 bishop and the e6 pawn.',
          arrows: ['d4f5:r', 'd4e6:r'],
          avoid: [
            {
              san: 'Qxd4',
              why: '9.Qxd4?! Qc7 10.Nh4 Bd3 lets Black\'s bishop dig in on d3 (Stockfish about +0.75 against +1.9).',
            },
          ],
        },
      ],
      plan:
        'Bxc4 wins the pawn back and points at e6 and f7, and Nb5 can jump to d6. If Black grabs e5 with …Nxe5 first, Nxf5 comes before Bxc4. With Black\'s king still in the centre, sacrifices on e6 are in the air. Stockfish about +2.',
    },
    {
      id: 'wck-nd7-c5-cxd4',
      name: '5…Nd7 6.O-O c5 7.c4 cxd4 8.Nxd4',
      group: '5…Nd7 6.O-O',
      story: 'Black swaps on d4 first. Take back with the knight: it hits f5 and e6, and cxd5 opens the centre next.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O', 'c5', 'c4',
        {
          san: 'cxd4',
          why: 'Black swaps on d4 before taking on c4.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture with the knight, which hits the f5 bishop and e6.',
          arrows: ['d4f5:r', 'd4e6:r'],
          detail: '8.cxd5, the club move, is just as strong (Stockfish about +3.7 for both).',
        },
      ],
      plan:
        'cxd5 opens lines while Black\'s king is still in the centre, and Nxf5 removes the bishop if it stays on f5. If Black grabs e5 with …Nxe5, cxd5 hits e6 and Black\'s centre falls apart. Stockfish about +3.9.',
    },
    {
      id: 'wck-nd7-ne7-c5',
      name: '5…Nd7 6.O-O Ne7 7.Nbd2 c5 8.c4 dxc4 9.Nxc4',
      group: '5…Nd7 6.O-O',
      story:
        'The main Short set-up: both Black knights are out, and your knight comes to d2. When Black plays …c5, c4 opens the centre, and the knight takes back on c4 with an eye on d6.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O',
        {
          san: 'Ne7',
          why: 'Black brings the king\'s knight to e7, from where it can go to c6 or g6.',
          arrows: ['e7c6:b', 'e7g6:b'],
        },
        {
          san: 'Nbd2',
          why: 'Develop the last knight: it can go to b3 or support c4.',
          arrows: ['d2b3:b', 'c2c4:b'],
          detail:
            'This is the main position of the Short set-up. Nb3 heads for c5 and backs up a4–a5; c4 hits d5 when the moment is right.',
          avoid: [
            {
              san: 'c4',
              why: '7.c4?! dxc4 8.Bxc4 Nb6 9.Bd3 Bg4 lets Black take on c4 and settle (Stockfish 0.0 against +0.55).',
            },
          ],
        },
        {
          san: 'c5',
          why: 'Black strikes at d4.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c4',
          why: 'Hit d5 back while Black\'s king is still on e8.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'c3',
              why: '8.c3?! Nc6 9.Nb3 c4 lets Black lock the queenside, and the game is level (Stockfish 0.0 against +0.35).',
            },
          ],
        },
        {
          san: 'dxc4',
          why: 'Black takes on c4.',
        },
        {
          san: 'Nxc4',
          why: 'Take back with the knight, which eyes d6.',
          arrows: ['c4d6:b'],
        },
      ],
      plan:
        'Bg5 hits the e7 knight, then Rc1 takes the c-file, and dxc5 opens it further. Nd6+ is a threat whenever d6 is left unguarded. Stockfish about +2.4.',
    },
    {
      id: 'wck-nd7-ne7-c5-cxd4',
      name: '5…Nd7 6.O-O Ne7 7.Nbd2 c5 8.c4 cxd4 9.Nxd4',
      group: '5…Nd7 6.O-O',
      story: 'Black swaps on d4 instead. Take back with the knight; your other knight comes to f3 and the bishop to g5.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O', 'Ne7', 'Nbd2', 'c5', 'c4',
        {
          san: 'cxd4',
          why: 'Black swaps pawns on d4.',
        },
        {
          san: 'Nxd4',
          why: 'Take back with the knight, hitting f5 and e6 from the centre.',
          arrows: ['d4f5:r', 'd4e6:r'],
          avoid: [
            {
              san: 'cxd5',
              why: '9.cxd5?! d3 hits your bishop, and after 10.Nc4 Nxd5 Black is level (Stockfish 0.0 against +1.05).',
            },
          ],
        },
      ],
      plan:
        'N2f3 brings the other knight in, and Bg5 pins the e7 knight. If Black grabs e5 with …Nxe5, Qa4+ comes first; if Black takes on c4, take back with the bishop and aim at e6. Stockfish about +1.2.',
    },
    {
      id: 'wck-nd7-ne7-h6',
      name: '5…Nd7 6.O-O Ne7 7.Nbd2 h6 8.Nb3',
      group: '5…Nd7 6.O-O',
      story: 'Black makes room for the bishop on h7. Your knight goes to b3, watching c5 and backing up a4–a5.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O', 'Ne7', 'Nbd2',
        {
          san: 'h6',
          why: 'Black makes a home for the bishop on h7.',
          arrows: ['f5h7:b'],
        },
        {
          san: 'Nb3',
          why: 'The knight heads for b3, where it watches c5 and backs up a4–a5.',
          arrows: ['b3c5:b', 'a2a4:b'],
        },
      ],
      plan:
        'a4 gains space and meets …a5 by fixing Black\'s queenside. Then Bd2, Rc1 and c4 to hit d5. Black\'s plan is …Bh7, …Nf5 and …c5. Stockfish about +0.8.',
    },
    {
      id: 'wck-nd7-ne7-bg6',
      name: '5…Nd7 6.O-O Ne7 7.Nbd2 Bg6 8.Nh4',
      group: '5…Nd7 6.O-O',
      story: 'Black drops the bishop to g6. Nh4 goes after it: the e7 knight blocks the queen\'s path to h4, and Nxg6 gives you the two bishops.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O', 'Ne7', 'Nbd2',
        {
          san: 'Bg6',
          why: 'Black drops the bishop to g6 before you can hit it.',
        },
        {
          san: 'Nh4',
          why: 'Go after the g6 bishop: Nxg6 will give you the two bishops.',
          arrows: ['h4g6:r'],
          detail:
            'Here the knight hunt has a point, and it is safe: the knight on e7 blocks the d8–h4 diagonal, so Black\'s queen can\'t take on h4.',
          avoid: [
            {
              san: 'Nb3',
              why: '8.Nb3?! Nf5 and Black\'s knight settles on its best square (Stockfish about +0.5 against +1.0).',
            },
          ],
        },
      ],
      plan:
        'Nxg6 next, and after …hxg6, Nf3 brings the knight back to guard d4. If Black plays …c5 first, c3 holds the centre before you take on g6. Your two bishops are the long-term edge. Stockfish about +1.25.',
    },
    {
      id: 'wck-nd7-h6',
      name: '5…Nd7 6.O-O h6 7.Nbd2 c5 8.c4',
      group: '5…Nd7 6.O-O',
      story: 'Black spends a move on …h6, then plays …c5. With your king safe, c4 hits d5 at once.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O',
        {
          san: 'h6',
          why: 'Black gives the bishop a retreat on h7.',
          arrows: ['f5h7:b'],
        },
        {
          san: 'Nbd2',
          why: 'Develop the b1 knight, ready to go to b3 or back up c4.',
          arrows: ['d2b3:b', 'c2c4:b'],
          detail: '7.a4 is slightly stronger (Stockfish about +0.55 against +0.45), but Nbd2 keeps to the usual set-up.',
        },
        {
          san: 'c5',
          why: 'Black hits d4 at last.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c4',
          why: 'Strike at d5 while Black\'s king is still on e8.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'c3',
              why: '8.c3?! Bg6 9.c4 cxd4 10.Nxd4 Bc5 lets Black develop with gain of time (Stockfish about +0.35 against +1.25).',
            },
          ],
        },
      ],
      plan:
        'Against …cxd4, Nxd4 takes back in the centre. Against …Ne7, dxc5 Nxc5 and Nd4: the knight hits f5 and e6, and Bf3 piles up on d5. Black\'s king has no safe home yet. Stockfish about +1.6.',
    },
    {
      id: 'wck-nd7-h6-ne7',
      name: '5…Nd7 6.O-O h6 7.Nbd2 Ne7 8.Nb3',
      group: '5…Nd7 6.O-O',
      story: 'Black develops the knight to e7, reaching the 6…Ne7 7.Nbd2 h6 position by another move order. Nb3, as there.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O', 'h6', 'Nbd2',
        {
          san: 'Ne7',
          why: 'Black develops the king\'s knight, transposing to the 6…Ne7 lines.',
          arrows: ['e7f5:b'],
        },
        'Nb3',
      ],
      plan:
        'This is the 6…Ne7 7.Nbd2 h6 8.Nb3 position. a4–a5 gains queenside space, then Bd2, Rc1 and c4. Stockfish about +0.8.',
    },
    {
      id: 'wck-nd7-a6',
      name: '5…Nd7 6.O-O a6 7.Nbd2',
      group: '5…Nd7 6.O-O',
      story: 'Black takes b5 away from your pieces and gets ready for …c5. Develop with Nbd2; Nb3 and a4 come next.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O',
        {
          san: 'a6',
          why: 'Black keeps your pieces off b5 and gets ready for …c5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nbd2',
          why: 'Bring the knight out; b3 is its next stop.',
          arrows: ['d2b3:b'],
        },
      ],
      plan:
        'Against …c5, c4 hits d5, as in the other lines. Otherwise Nb3 and a4: the knight eyes c5, and a4–a5 gains space. Stockfish about +0.8.',
    },
    {
      id: 'wck-nd7-qb6',
      name: '5…Nd7 6.O-O Qb6 7.c3',
      group: '5…Nd7 6.O-O',
      story: 'Black\'s queen hits b2 and d4. c3 guards d4, and the c1 bishop already guards b2. Then a4–a5 pushes the queen around.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Nd7', 'O-O',
        {
          san: 'Qb6',
          why: 'Black\'s queen hits b2 and d4.',
          arrows: ['b6b2:r', 'b6d4:r'],
        },
        {
          san: 'c3',
          why: 'Guard d4 with a pawn; the c1 bishop already guards b2.',
          arrows: ['c3d4', 'c1b2'],
          detail: '7.c4 is a little stronger (Stockfish about +0.9 against +0.7), but c3 keeps d4 solid with a pawn.',
        },
      ],
      plan:
        'a4–a5 gains space and pushes the queen around, and Na3 or b4 can follow. Black\'s queen is a target on b6. Stockfish about +1.',
    },
    // ─────────────────────────────── 5...Ne7 6.O-O
    {
      id: 'wck-ne7-c5',
      name: '5…Ne7 6.O-O c5 7.c4 Nbc6 8.dxc5',
      group: '5…Ne7 6.O-O',
      story: 'Black develops the king\'s knight first, then plays …c5. Hit d5 with c4, and after …Nbc6 take on c5: if Black pushes …d4, the pawn is cut off.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2',
        {
          san: 'Ne7',
          why: 'Black develops the king\'s knight first, keeping …Nd7 and …c5 for later.',
          arrows: ['e7c6:b', 'e7g6:b'],
        },
        {
          san: 'O-O',
          why: 'Castle, as in every line of the set-up.',
          detail: '6.c3 is a touch stronger (Stockfish about +0.4 against +0.3), but castling keeps to the plan, and after …Nd7 you are back in the main lines.',
        },
        {
          san: 'c5',
          why: 'Black hits d4 before playing …Nd7.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c4',
          why: 'Strike back at d5 while Black\'s king is still in the centre.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'c3',
              why: '7.c3?! Nec6 8.Be3 Nd7 and Black is level (Stockfish 0.0 against +0.45).',
            },
          ],
        },
        {
          san: 'Nbc6',
          why: 'Black develops the other knight against d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take on c5 first: if Black pushes …d4, the pawn is cut off from its friends.',
          avoid: [
            {
              san: 'cxd5',
              why: '8.cxd5?! Nxd5 9.Nc3 Nxc3 10.bxc3 Be7 and Black is level (Stockfish 0.0 against +0.4).',
            },
          ],
        },
      ],
      plan:
        'Black\'s best is …d4, gaining space but leaving the pawn loose: Qb3, Rd1 and a knight to c3 or d2 go after it. If Black takes on c4 instead, take back with the bishop. Stockfish about +0.5.',
    },
    {
      id: 'wck-ne7-ng6',
      name: '5…Ne7 6.O-O Ng6 7.Be3',
      group: '5…Ne7 6.O-O',
      story: 'Black\'s knight comes to g6, eyeing e5 and f4. Be3 develops and keeps it out of f4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Ne7', 'O-O',
        {
          san: 'Ng6',
          why: 'Black\'s knight hits e5 and eyes f4 and h4.',
          arrows: ['g6e5:r', 'g6f4:b'],
        },
        {
          san: 'Be3',
          why: 'Develop the bishop and keep the knight out of f4.',
          arrows: ['e3f4'],
          avoid: [
            {
              san: 'Nbd2',
              why: '7.Nbd2? Nf4 hits e2 and g2: 8.Ne1 Nxe2+ 9.Qxe2 and Black has the two bishops (Stockfish about −0.35 against +0.65).',
            },
          ],
        },
      ],
      plan:
        'Against …Be7, a4–a5 gains space on the queenside, and c4 can follow. Against …Nd7, Ne1 is the careful move: it guards c2 and d3, and keeps the f-pawn free to move. If Black pushes …h5–h4, h3 stops the pawn there. Stockfish about +0.8.',
    },
    {
      id: 'wck-ne7-h6',
      name: '5…Ne7 6.O-O h6 7.Nbd2',
      group: '5…Ne7 6.O-O',
      story: 'Black prepares h7 for the bishop. Develop with Nbd2: after …Nd7, Nb3 reaches the main Short set-up.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Ne7', 'O-O',
        {
          san: 'h6',
          why: 'Black prepares h7 as a home for the bishop.',
          arrows: ['f5h7:b'],
        },
        {
          san: 'Nbd2',
          why: 'Develop the knight, heading for b3.',
          arrows: ['d2b3:b'],
        },
      ],
      plan:
        'After …Nd7, Nb3 reaches the 5…Nd7 6.O-O Ne7 7.Nbd2 h6 line. a4–a5 gains space, and c4 hits d5 while Black\'s king is in the centre. Stockfish about +0.7.',
    },
    {
      id: 'wck-ne7-bg6',
      name: '5…Ne7 6.O-O Bg6 7.c3',
      group: '5…Ne7 6.O-O',
      story: 'Black pulls the bishop back early. c3 guards d4 and keeps your options open: a4 and Na3 on the queenside, or Nh4 against the bishop.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Ne7', 'O-O',
        {
          san: 'Bg6',
          why: 'Black pulls the bishop back to g6 before you can hit it.',
        },
        {
          san: 'c3',
          why: 'Guard d4 with a pawn before choosing a plan.',
          arrows: ['c3d4'],
          detail: '7.Nbd2 is natural but less exact (Stockfish about +0.35 against +0.6). With the knight on e7 blocking the queen\'s path to h4, Nh4 against the g6 bishop is safe whenever you want it.',
          avoid: [
            {
              san: 'c4',
              why: '7.c4?! dxc4 8.Bxc4 Nf5 and Black\'s pieces get good squares (Stockfish 0.0 against +0.6).',
            },
          ],
        },
      ],
      plan:
        'Against …h6, a4 and Na3–c2 gain space and add a guard to d4. Against …Nd7, Nh4 challenges the g6 bishop, though …Nf5 keeps it. Against …c5, take the pawn with dxc5. Stockfish about +0.6.',
    },
    {
      id: 'wck-ne7-nd7',
      name: '5…Ne7 6.O-O Nd7 7.Nbd2',
      group: '5…Ne7 6.O-O',
      story: 'Black adds the queen\'s knight and reaches the main Short set-up by another move order. Nbd2, as there.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'Ne7', 'O-O',
        {
          san: 'Nd7',
          why: 'Black adds the queen\'s knight, reaching the 5…Nd7 6.O-O Ne7 position.',
          arrows: ['d7c5:b'],
        },
        'Nbd2',
      ],
      plan:
        'This is the main position of the Short set-up (5…Nd7 6.O-O Ne7 7.Nbd2). Meet …c5 with c4, …h6 with Nb3, and …Bg6 with Nh4. Stockfish about +0.7.',
    },
    // ─────────────────────────────── 5...h6 6.O-O
    {
      id: 'wck-h6-c5',
      name: '5…h6 6.O-O c5 7.Be3',
      group: '5…h6 6.O-O',
      story: 'Black spends a move on …h6, then hits d4. Be3 guards it, ready for dxc5 and Nd4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2',
        {
          san: 'h6',
          why: 'Black makes room for the bishop on h7 before anything else.',
          arrows: ['f5h7:b'],
        },
        {
          san: 'O-O',
          why: 'Castle: …h6 changes nothing in your plan.',
        },
        {
          san: 'c5',
          why: 'Black hits d4, still without castling.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Be3',
          why: 'Guard d4 with the bishop, ready for dxc5 and Nd4.',
          arrows: ['e3d4'],
          detail: '7.c4 is about as strong (Stockfish rates both about +1), but Be3 keeps d4 solid and gets ready for dxc5 and Nd4.',
          avoid: [
            {
              san: 'c3',
              why: '7.c3?! Nc6 8.Be3 cxd4 9.Nxd4 Nxd4 10.cxd4 Ne7 and Black is comfortable (Stockfish about +0.35 against +1.1).',
            },
          ],
        },
      ],
      plan:
        'If …cxd4, Nxd4 hits the f5 bishop, and after …Nc6, Nxf5 exf5 and Bf3 pile up on d5. Against …Nc6 or …Ne7, dxc5 and Nd4; against …c4, b3 breaks up the chain. Stockfish about +1.1.',
    },
    {
      id: 'wck-h6-nd7',
      name: '5…h6 6.O-O Nd7 7.Nbd2',
      group: '5…h6 6.O-O',
      story: 'Black develops the knight, reaching the 5…Nd7 6.O-O h6 position. Nbd2, as there.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'h6', 'O-O',
        {
          san: 'Nd7',
          why: 'Black develops the knight, reaching the 5…Nd7 6.O-O h6 position.',
          arrows: ['d7c5:b'],
        },
        'Nbd2',
      ],
      plan:
        'This is the 5…Nd7 6.O-O h6 7.Nbd2 position: meet …c5 with c4, and …Ne7 with Nb3. Stockfish about +0.7.',
    },
    {
      id: 'wck-h6-ne7',
      name: '5…h6 6.O-O Ne7 7.Nbd2',
      group: '5…h6 6.O-O',
      story: 'Black develops the king\'s knight, reaching the 5…Ne7 6.O-O h6 position. Nbd2, as there.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'h6', 'O-O',
        {
          san: 'Ne7',
          why: 'Black develops the king\'s knight, reaching the 5…Ne7 6.O-O h6 position.',
          arrows: ['e7f5:b'],
        },
        'Nbd2',
      ],
      plan:
        'This is the 5…Ne7 6.O-O h6 7.Nbd2 position: after …Nd7, Nb3, then a4–a5 and c4. Stockfish about +0.7.',
    },
    // ─────────────────────────────── other 5th moves
    {
      id: 'wck-5a6',
      name: '5…a6 6.O-O c5 7.Be3',
      group: 'Other 5th moves',
      story: 'Black keeps b5 for itself and then plays …c5. Castle, and guard d4 with Be3: here c4 lets the queens come off.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2',
        {
          san: 'a6',
          why: 'Black keeps b5 for itself and gets ready for …c5.',
          arrows: ['a6b5'],
        },
        {
          san: 'O-O',
          why: 'Castle; …a6 does nothing for Black\'s development.',
        },
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Be3',
          why: 'Guard d4 with the bishop, as in the 5…c5 lines.',
          arrows: ['e3d4'],
          avoid: [
            {
              san: 'c4',
              why: '7.c4?! dxc4 8.dxc5 Qxd1 9.Rxd1 Bxc5 swaps queens and frees Black\'s game (Stockfish about +0.1 against +0.55).',
            },
          ],
        },
      ],
      plan:
        'If …cxd4, Nxd4 hits the f5 bishop, and g4 and f4 can drive it back and gain space. Against …Qb6, b2 has no guard now that the bishop has left c1. Play c4: if …Qxb2, your central play is worth the pawn, while after c3 or Nbd2 …Qxb2 just wins it. Stockfish about +0.8.',
    },
    {
      id: 'wck-5qb6',
      name: '5…Qb6 6.O-O c5 7.c4 dxc4 8.Na3',
      group: 'Other 5th moves',
      story: 'Black brings the queen out early and then plays …c5. c4 hits d5, and after …dxc4 your knight takes on c4 and hits the queen.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2',
        {
          san: 'Qb6',
          why: 'Black hits b2 and d4 with the queen at once.',
          arrows: ['b6b2:r', 'b6d4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: the c1 bishop guards b2.',
          arrows: ['c1b2'],
        },
        {
          san: 'c5',
          why: 'Black adds the c-pawn against d4.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c4',
          why: 'Strike at d5: with the queen on b6, Black is far from castling.',
          arrows: ['c4d5:r'],
          detail:
            'After …dxc4 the knight comes to c4 with a hit on the queen, and dxc5 or d4–d5 opens the centre. 7.c3, the club move, lets Black off lightly (Stockfish about +1.2 against +2.95).',
          avoid: [
            {
              san: 'c3',
              why: '7.c3?! a6 8.c4 Nc6 costs you a move compared with c4 at once (Stockfish about +1.2 against +2.95).',
            },
          ],
        },
        {
          san: 'dxc4',
          why: 'Black grabs the c4 pawn.',
        },
        {
          san: 'Na3',
          why: 'The knight heads for c4, where it will hit the queen.',
          arrows: ['a3c4:b'],
          detail: '8.Nbd2 is just as good.',
          avoid: [
            {
              san: 'Bxc4',
              why: '8.Bxc4?! Nc6 9.d5 exd5 10.Qxd5 Be6 lets Black catch up in development (Stockfish about +1.75 against +3.8).',
            },
          ],
        },
      ],
      plan:
        'Nxc4 hits the queen next, and dxc5 opens lines towards Black\'s king, which is still in the centre. If Black plays …Bd3, swap bishops first. Stockfish about +4.',
    },
    {
      id: 'wck-5bb4',
      name: '5…Bb4+ 6.c3 Ba5 7.O-O Ne7 8.Nh4',
      group: 'Other 5th moves',
      story: 'Black checks with the bishop. Block with c3, castle, and once the e7 knight blocks the queen\'s path to h4, go after the f5 bishop with Nh4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2',
        {
          san: 'Bb4+',
          why: 'Black checks with the bishop.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'c3',
          why: 'Block with the pawn: it hits the bishop and guards d4.',
          arrows: ['c3b4:r', 'c3d4'],
          avoid: [
            {
              san: 'Bd2',
              why: '6.Bd2?! Bxd2+ 7.Nbxd2 lets Black swap off a pair of bishops and equalise (Stockfish about 0.0 against +0.7).',
            },
          ],
        },
        {
          san: 'Ba5',
          why: 'The bishop drops back to a5.',
        },
        {
          san: 'O-O',
          why: 'Castle; b4 can chase the bishop later.',
        },
        {
          san: 'Ne7',
          why: 'Black develops the king\'s knight, which now blocks the queen\'s path to h4.',
        },
        {
          san: 'Nh4',
          why: 'Hunt the f5 bishop: with the e7 knight in the way, …Qxh4 isn\'t possible.',
          arrows: ['h4f5:r'],
          avoid: [
            {
              san: 'Bg5',
              why: '8.Bg5?! h6 9.Be3 just loses time (Stockfish about +0.15 against +1.25).',
            },
          ],
        },
      ],
      plan:
        'Nxf5 swaps off the bishop, or Nxg6 if it drops back to g6: either way you get the two bishops. a4–a5 can chase the dark-squared bishop once it reaches b6. Stockfish about +1.5.',
    },
    {
      id: 'wck-5h5',
      name: '5…h5 6.O-O',
      group: 'Other 5th moves',
      story: 'Black stops g4 for good and gives the bishop h7. Castle: …h5 has weakened g5.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2',
        {
          san: 'h5',
          why: 'Black stops g4 for good and gives the bishop a retreat on h7.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe, and …h5 has weakened the g5 square.',
          arrows: ['c1g5:b'],
        },
      ],
      plan:
        'a4, c3 and Na3–c2 give you queenside space and a firm d4. Bg5 is a good square now that Black\'s h-pawn has gone past h6. Stockfish about +0.9.',
    },
    {
      id: 'wck-5be7',
      name: '5…Be7 6.O-O',
      group: 'Other 5th moves',
      story: 'Black develops the bishop quietly. Castle and keep to the plan.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2',
        {
          san: 'Be7',
          why: 'Black develops the bishop quietly to e7.',
        },
        {
          san: 'O-O',
          why: 'Castle and keep to the plan.',
        },
      ],
      plan:
        'a4 and c3, with Nbd2 or Na3: the usual plan. Black\'s bishop on e7 takes the knight\'s best square, so the g8 knight has only h6, or f6 where e5 hits it. Stockfish about +0.75.',
    },
    // ─────────────────────────────── other 4th moves
    {
      id: 'wck-4h6',
      name: '4…h6 5.Be2 e6 6.O-O',
      group: 'Other 4th moves',
      story: 'Black plays …h6 before …e6. Develop with Be2 and castle: after …e6 you are in the 5…h6 line.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3',
        {
          san: 'h6',
          why: 'Black gives the bishop a retreat square before playing …e6.',
          arrows: ['f5h7:b'],
        },
        {
          san: 'Be2',
          why: 'Develop and get ready to castle, as against 4…e6.',
          arrows: ['e1g1:b'],
          detail: '5.Nh4 is stronger (Stockfish about +0.7 to +0.9, against +0.5), but it leads to sharp play after 5…Bh7 6.e6. Be2 keeps to the set-up: after …e6 you are back in the 5…h6 line.',
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and backs up d5.',
          arrows: ['e6d5'],
        },
        'O-O',
      ],
      plan:
        'This is the 4…e6 5.Be2 h6 6.O-O position: meet …c5 with Be3, and …Nd7 or …Ne7 with Nbd2. Stockfish about +0.6.',
    },
    {
      id: 'wck-4c5',
      name: '4…c5 5.dxc5 e6 6.Bb5+ Nc6 7.Nd4',
      group: 'Other 4th moves',
      story: 'Black hits d4 before playing …e6. Take on c5: the f8 bishop can\'t take back yet. Check on b5 and hit the c6 knight and the f5 bishop with Nd4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3',
        {
          san: 'c5',
          why: 'Black hits d4 before playing …e6.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take on c5: Black\'s f8 bishop is still shut in by the e7 pawn.',
          avoid: [
            {
              san: 'c3',
              why: '5.c3?! e6 6.Be2 Nc6 gives Black a good French with the bishop already outside the chain (Stockfish about +0.2 against +1.6).',
            },
          ],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop to win c5 back.',
          arrows: ['f8c5:r'],
        },
        {
          san: 'Bb5+',
          why: 'Check first: Black has to block before taking on c5.',
          arrows: ['b5e8:r'],
          avoid: [
            {
              san: 'Be3',
              why: '6.Be3?! a6 7.Be2 Ne7 lets Black develop and aim at c5 (Stockfish about +1.25 against +2.05).',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Black blocks with the knight.',
        },
        {
          san: 'Nd4',
          why: 'Hit the c6 knight and the f5 bishop at once.',
          arrows: ['d4c6:r', 'd4f5:r'],
          avoid: [
            {
              san: 'O-O',
              why: '7.O-O?! Bxc5 wins the pawn back (Stockfish about 0.0 against +2.0).',
            },
          ],
        },
      ],
      plan:
        'Against …Qc7, Nxf5 exf5 first, splitting Black\'s pawns. Otherwise castle, keep the bishop on the a4–e8 diagonal after …a6, and play c3 and f4 to hold e5 and d4. Black\'s f5 bishop and c6 knight stay under fire from your d4 knight. Stockfish about +2.3.',
    },
    {
      id: 'wck-4nd7',
      name: '4…Nd7 5.Nh4 Bg6 6.Nxg6 hxg6 7.Bd3',
      group: 'Other 4th moves',
      story: 'Black develops the knight before …e6. Now the bishop hunt works: Nh4 is safe, as the e7 pawn still blocks the queen. Take on g6 and aim the bishop at g6.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3',
        {
          san: 'Nd7',
          why: 'Black develops the knight before playing …e6.',
          arrows: ['d7c5:b'],
        },
        {
          san: 'Nh4',
          why: 'Hunt the bishop: the e7 pawn still blocks the queen\'s path to h4.',
          arrows: ['h4f5:r'],
          detail: 'After …Bg6, Nxg6 gives you the two bishops. 5.Be2 is natural but much weaker here (Stockfish about +0.5 against +1.3).',
          avoid: [
            {
              san: 'Bd3',
              why: '5.Bd3?! Bxd3 6.Qxd3 e6 swaps off Black\'s best bishop (Stockfish about +0.35 against +1.3).',
            },
          ],
        },
        {
          san: 'Bg6',
          why: 'The bishop drops back to g6.',
        },
        {
          san: 'Nxg6',
          why: 'Take the bishop: you get the two bishops.',
          arrows: ['h4g6'],
        },
        {
          san: 'hxg6',
          why: 'Black takes back towards the centre and opens the h-file for the rook.',
          arrows: ['h8h2:r'],
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop, aiming at the g6 pawn.',
          arrows: ['d3g6:r'],
          detail: 'A deliberate choice. 7.e6 is stronger (Stockfish about +1.55 against +1.2), but it gives up a pawn: after 7…fxe6, Qg4 hits e6 and g6. Bd3 keeps the two bishops and a clear edge without a sacrifice.',
          avoid: [
            {
              san: 'Nc3',
              why: '7.Nc3?! e6 8.Ne2 c5 lets Black hit your centre at once (Stockfish about −0.1 against +1.3).',
            },
          ],
        },
      ],
      plan:
        'Against …e6, Nd2 and c3 hold the centre. Against …c5, e6! is strong: the pawn hits the d7 knight and f7, and after …cxd4, exd7+. Your two bishops and extra space give you a clear edge. Keep your king away from the half-open h-file: castling short is not urgent. Stockfish about +1.2.',
    },
    {
      id: 'wck-4bg4',
      name: '4…Bg4 5.Be2',
      group: 'Other 4th moves',
      story: 'Black pins the f3 knight. Unpin with Be2 and castle; if Black swaps on f3, take back with the bishop.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight, which guards d4 and e5.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Break the pin with the bishop and get ready to castle.',
          arrows: ['e2f3'],
          detail: '5.h3 is just as good.',
        },
      ],
      plan:
        'If Black takes on f3, take back with the bishop. Otherwise castle, then Nbd2 and h3. Stockfish about +0.85.',
    },
    // ─────────────────────────────── 3...c5 4.c3 Nc6 5.Be2
    {
      id: 'wck-c5-qb6-qc7',
      name: '3…c5 4.c3 Nc6 5.Be2 Bf5 6.Nf3 e6 7.O-O Qb6 8.dxc5: 11…Nxe5 12.Nxe5 Qxe5 13.Bd4 Qc7 14.Bxg7',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story:
        'Black spends a second move on the c-pawn and gets a French in which the c8 bishop is free. Hold d4 with c3, play Be2 before Nf3, castle, and when the queen comes to b6, take on c5 and gain time with b4 and Be3. If Black grabs e5, Bd4 wins the exchange, though Black gets play for it.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5',
        {
          san: 'c5',
          why: 'Black hits d4 at once, moving the c-pawn a second time.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'Back up d4 with a pawn, so that …cxd4 is met by cxd4.',
          arrows: ['c3d4'],
          detail:
            'This gives a French Advance structure in which Black\'s light-squared bishop is not shut in. 4.dxc5 is the masters\' choice and 4.Nf3 is just as good (Stockfish rates c3 and Nf3 about +0.35, and dxc5 +0.25), but c3 keeps one simple plan: hold d4, as in your French repertoire.',
        },
        {
          san: 'Nc6',
          why: 'Black brings the knight out against d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Be2',
          why: 'Develop the bishop first: once the knight comes to f3, …Bg4 can\'t pin it to the queen.',
          arrows: ['e2g4'],
          detail:
            '5.Nf3, the club favourite, lets Black play 5…cxd4 6.cxd4 Bg4, pinning the knight that guards d4 (Stockfish level, against +0.25 for Be2).',
          avoid: [
            {
              san: 'f4',
              why: '5.f4?! cxd4 6.cxd4 h5 leaves your king\'s diagonal open and e4 weak (Stockfish about −0.2 against +0.25).',
            },
          ],
        },
        {
          san: 'Bf5',
          why: 'Black brings the bishop out before …e6.',
          arrows: ['f5b1:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight: d4 now has three guards, and with your bishop on e2, …Bg4 would not pin it.',
          arrows: ['f3d4', 'c3d4', 'd1d4'],
        },
        {
          san: 'e6',
          why: 'Black backs up d5, with the bishop already outside the chain.',
          arrows: ['e6d5'],
        },
        {
          san: 'O-O',
          why: 'Castle: d4 is well guarded and your king is safe.',
        },
        {
          san: 'Qb6',
          why: 'Black\'s queen hits b2 and lines up behind the c5 pawn against d4.',
          arrows: ['b6b2:r', 'c5d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take on c5: b4 and Be3 come next, gaining time on the bishop and the queen.',
          arrows: ['b2b4:b'],
          detail:
            'Waiting moves such as 8.a3 or 8.b3 let Black swap on d4 and equalise (Stockfish about +0.5 or less, against +1.4). After dxc5 the dark squares on the queenside are yours.',
          avoid: [
            {
              san: 'b3',
              why: '8.b3?! cxd4 9.Nxd4 Nxd4 10.cxd4 Ne7 and Black is level (Stockfish 0.0 against +1.4).',
            },
            {
              san: 'a3',
              why: '8.a3?! cxd4 9.Nxd4 Nge7 10.b4 Nxd4 11.cxd4 Rc8 gives Black the c-file (Stockfish about +0.5 against +1.4).',
            },
          ],
        },
        {
          san: 'Bxc5',
          why: 'Black takes back with the bishop.',
        },
        {
          san: 'b4',
          why: 'Gain space and time: the pawn hits the bishop.',
          arrows: ['b4c5:r'],
          avoid: [
            {
              san: 'Nbd2',
              why: '9.Nbd2?! Qc7 lets Black hit e5 before you are ready (Stockfish about +0.45 against +1.35).',
            },
          ],
        },
        {
          san: 'Be7',
          why: 'The bishop drops back to e7.',
        },
        {
          san: 'Be3',
          why: 'Develop the bishop with a hit on the queen.',
          arrows: ['e3b6:r'],
          avoid: [
            {
              san: 'a4',
              why: '10.a4?! Qc7 lets the queen hit e5 while your queenside pieces are still at home (Stockfish about +0.5 against +1.35).',
            },
          ],
        },
        {
          san: 'Qc7',
          why: 'The queen steps back to c7, where it hits e5.',
          arrows: ['c7e5:r'],
        },
        {
          san: 'b5',
          why: 'Kick the c6 knight away from e5.',
          arrows: ['b5c6:r'],
          detail:
            'Once the knight moves, e5 has only the queen against it, and the f3 knight guards it. 11…Nxe5 grabs the pawn anyway, but 12.Nxe5 Qxe5 13.Bd4 hits the queen, and then g7 and the h8 rook behind it.',
          avoid: [
            {
              san: 'Qa4',
              why: '11.Qa4?! Kf8 12.c4 Nxe5 and Black wins the e5 pawn safely (Stockfish about +0.5 against +1.45).',
            },
          ],
        },
        {
          san: 'Nxe5',
          why: 'Black grabs the e5 pawn anyway, giving up the exchange for play.',
        },
        {
          san: 'Nxe5',
          why: 'Take the knight first.',
        },
        {
          san: 'Qxe5',
          why: 'Black takes back with the queen.',
        },
        {
          san: 'Bd4',
          why: 'Hit the queen, and then the g7 pawn and the h8 rook behind it.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Qc7',
          why: 'The queen drops back to c7, leaving g7 unguarded.',
        },
        {
          san: 'Bxg7',
          why: 'Take g7: the bishop now hits the h8 rook.',
          arrows: ['g7h8:r'],
        },
        {
          san: 'Bf6',
          why: 'Black hits your bishop, hoping to trap it on g7.',
          arrows: ['f6g7:r'],
        },
        {
          san: 'Bxh8',
          why: 'Take the rook: you win the exchange.',
        },
      ],
      plan:
        'After …Bxh8 you are the exchange up and the pawns are level. Bd3 challenges the f5 bishop, and a4–a5 gains queenside space. Black\'s king has no safe home: the g7 pawn is gone, and without the h8 rook Black can\'t castle short. Stockfish about +1.3.',
    },
    {
      id: 'wck-c5-qb6-qf4',
      name: '3…c5 4.c3 Nc6 5.Be2 Bf5 6.Nf3 e6 7.O-O Qb6 8.dxc5: 11…Nxe5 12.Nxe5 Qxe5 13.Bd4 Qf4 14.Bxg7',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'The same idea, with the queen going to f4. Take on g7, and the h8 rook falls next.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2', 'Bf5', 'Nf3', 'e6', 'O-O', 'Qb6', 'dxc5', 'Bxc5', 'b4', 'Be7', 'Be3', 'Qc7', 'b5', 'Nxe5', 'Nxe5', 'Qxe5', 'Bd4',
        {
          san: 'Qf4',
          why: 'The queen goes to f4, hitting f2 but leaving g7.',
          arrows: ['f4f2:r'],
        },
        {
          san: 'Bxg7',
          why: 'Grab g7 with the bishop; the h8 rook is next.',
          arrows: ['g7h8:r'],
        },
      ],
      plan:
        'After …Bf6, Bxh8 Bxh8 and g3 drives the queen back: you are the exchange up. Then Bd3 and a4–a5. Stockfish about +1.5.',
    },
    {
      id: 'wck-c5-bf5-cxd4',
      name: '3…c5 4.c3 Nc6 5.Be2 Bf5 6.Nf3 e6 7.O-O cxd4 8.cxd4 Nge7 9.Nc3',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black swaps on d4. Take back with the pawn and develop with Nc3: a calm French structure in which your space counts.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2', 'Bf5', 'Nf3', 'e6', 'O-O',
        {
          san: 'cxd4',
          why: 'Black swaps on d4; the c-file opens once you take back.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn and keep two pawns in the centre.',
          arrows: ['b1c3:b'],
          detail: '8.Nxd4 is just as good (Stockfish rates both about +0.3).',
        },
        {
          san: 'Nge7',
          why: 'Black\'s knight heads for g6, to hit e5.',
          arrows: ['e7g6:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop the last knight, which guards e4 and b5.',
          arrows: ['c3e4', 'c3b5'],
          avoid: [
            {
              san: 'Bg5',
              why: '9.Bg5?! Qb6 hits d4 and b2 at once (Stockfish about −0.05 against +0.3).',
            },
          ],
        },
      ],
      plan:
        'If …Bg4, Nh4 lets the bishops come off on e2, and the knight returns to f3 to guard d4. Then Be3 and Rc1. Stockfish about +0.45.',
    },
    {
      id: 'wck-c5-bf5-nge7',
      name: '3…c5 4.c3 Nc6 5.Be2 Bf5 6.Nf3 e6 7.O-O Nge7 8.dxc5 Ng6 9.b4',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black\'s knight heads for g6, but it blocks the f8 bishop. Take on c5 and hold the pawn with b4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2', 'Bf5', 'Nf3', 'e6', 'O-O',
        {
          san: 'Nge7',
          why: 'Black brings the king\'s knight to e7, on its way to g6.',
          arrows: ['e7g6:b'],
        },
        {
          san: 'dxc5',
          why: 'Take on c5 now: the e7 knight blocks the f8 bishop, so Black can\'t take back at once.',
          avoid: [
            {
              san: 'Be3',
              why: '8.Be3?! cxd4 9.cxd4 Bg4 lets Black swap on d4 and hit the knight that guards it (Stockfish about +0.05 against +0.95).',
            },
          ],
        },
        {
          san: 'Ng6',
          why: 'The knight lands on g6 and attacks e5.',
          arrows: ['g6e5:r'],
        },
        {
          san: 'b4',
          why: 'Back up the c5 pawn with b4.',
          arrows: ['b4c5'],
          avoid: [
            {
              san: 'Bb5',
              why: '9.Bb5?! Bxc5 10.Nd4 Nxe5 and Black wins the pawn back with interest (Stockfish about −0.7 against +1.05).',
            },
          ],
        },
      ],
      plan:
        'You are a pawn up. Nd4 next hits f5 and c6; even if Black wins e5 back with the g6 knight, Nxf5 leaves Black with doubled f-pawns, and you keep c5. If the c6 knight takes on e5 instead, Bb5+ comes first. Stockfish about +1.3.',
    },
    {
      id: 'wck-c5-bf5-6cxd4',
      name: '3…c5 4.c3 Nc6 5.Be2 Bf5 6.Nf3 cxd4 7.Nxd4',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black swaps on d4 before …e6. Take back with the knight: it hits the f5 bishop and the c6 knight.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2', 'Bf5', 'Nf3',
        {
          san: 'cxd4',
          why: 'Black swaps on d4 before playing …e6.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture with the knight, which hits both the f5 bishop and the c6 knight.',
          arrows: ['d4f5:r', 'd4c6:r'],
          avoid: [
            {
              san: 'cxd4',
              why: '7.cxd4?! e6 8.Nc3 Bg4 hits the knight that guards d4, and Black is comfortable (Stockfish about +0.35 against +0.65).',
            },
          ],
        },
      ],
      plan:
        'Against …Bd7, Nxc6 bxc6 leaves Black with a weak c6 pawn; then Nd2–f3, castle, and h4 can gain kingside space. Against …Bg6, e6! hits f7 and breaks up Black\'s kingside. Stockfish about +0.8.',
    },
    {
      id: 'wck-c5-cxd4-nge7',
      name: '3…c5 4.c3 Nc6 5.Be2 cxd4 6.cxd4 Bf5 7.Nf3 e6 8.O-O Nge7 9.Nc3',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black swaps on d4 at once. Take back with the pawn, develop and castle: you reach the 7…cxd4 8.cxd4 Nge7 position.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2',
        {
          san: 'cxd4',
          why: 'Black swaps pawns on d4 straight away.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: c3 is free for your knight now.',
          arrows: ['b1c3:b'],
          avoid: [
            {
              san: 'Nf3',
              why: '6.Nf3? dxc3 7.Nxc3 is a pawn gambit you don\'t need (Stockfish about −0.4 against +0.35).',
            },
          ],
        },
        {
          san: 'Bf5',
          why: 'Black develops the bishop outside the chain.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, guarding d4.',
          arrows: ['f3d4'],
          detail: '7.Nc3 is a touch stronger (Stockfish about +0.3 against +0.2).',
        },
        {
          san: 'e6',
          why: 'Black backs up the d5 pawn.',
        },
        {
          san: 'O-O',
          why: 'Castle and finish the set-up.',
        },
        'Nge7',
        'Nc3',
      ],
      plan:
        'This is the same position as 5…Bf5 6.Nf3 e6 7.O-O cxd4 8.cxd4 Nge7 9.Nc3. Meet …Bg4 with Nh4, and bring the bishop to e3 and a rook to c1. Stockfish about +0.45.',
    },
    {
      id: 'wck-c5-cxd4-bb4',
      name: '3…c5 4.c3 Nc6 5.Be2 cxd4 6.cxd4 Bf5 7.Nf3 e6 8.O-O Bb4 9.a3 Ba5 10.b4 Bb6 11.Bb2 Nge7 12.Nc3',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black\'s bishop goes to b4. Chase it with a3 and b4; it settles on b6 against d4, so Bb2 guards d4 and Na4 can hit the bishop.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2', 'cxd4', 'cxd4', 'Bf5', 'Nf3', 'e6', 'O-O',
        {
          san: 'Bb4',
          why: 'Black develops the bishop to b4, where it watches c3 and d2.',
        },
        {
          san: 'a3',
          why: 'Ask the bishop at once.',
          arrows: ['a3b4:r'],
        },
        {
          san: 'Ba5',
          why: 'The bishop retreats to a5.',
        },
        {
          san: 'b4',
          why: 'Chase it again and gain space on the queenside.',
          arrows: ['b4a5:r'],
        },
        {
          san: 'Bb6',
          why: 'The bishop settles on b6, aiming at d4.',
          arrows: ['b6d4:r'],
        },
        {
          san: 'Bb2',
          why: 'Guard d4 with the bishop.',
          arrows: ['b2d4'],
          avoid: [
            {
              san: 'b5',
              why: '11.b5?! Na5 lets the knight head for c4 (Stockfish 0.0 against +0.4).',
            },
          ],
        },
        {
          san: 'Nge7',
          why: 'Black develops the last knight.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight, ready to go to a4 and hit the b6 bishop.',
          arrows: ['c3a4:b'],
          detail: 'The knight blocks the b2 bishop\'s line to d4 for now: d4 is guarded by the f3 knight and the queen, against the b6 bishop and the c6 knight.',
        },
      ],
      plan:
        'Na4 hits the b6 bishop, Black\'s main attacker of d4, and reopens the b2 bishop\'s line to d4, whether Black swaps or drops back to c7. Then Rc1 takes the c-file. Stockfish about +0.6.',
    },
    {
      id: 'wck-c5-cxd4-qb6-bf5',
      name: '3…c5 4.c3 Nc6 5.Be2 cxd4 6.cxd4 Bf5 7.Nf3 e6 8.O-O Qb6 9.Nc3',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black\'s queen hits d4 and b2. Develop with Nc3: Na4 hits the queen next, as in your French repertoire.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2', 'cxd4', 'cxd4', 'Bf5', 'Nf3', 'e6', 'O-O',
        {
          san: 'Qb6',
          why: 'Black lines the queen up against d4 and b2.',
          arrows: ['b6d4:r', 'b6b2:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop, ready for Na4 to hit the queen.',
          arrows: ['c3a4:b'],
          detail: 'Count d4: the queen and the c6 knight attack it, and the f3 knight and your queen guard it. b2 is guarded by the c1 bishop.',
          avoid: [
            {
              san: 'b3',
              why: '9.b3?! Bg4 10.Bb2 Nge7 lets Black pile up on d4 (Stockfish about −0.25 against +0.55).',
            },
          ],
        },
      ],
      plan:
        'Na4 hits the queen next. If Black hits the knight with …Bg4, Na4 still comes first, then h3 asks the bishop. Stockfish about +0.5.',
    },
    {
      id: 'wck-c5-cxd4-qb6-e6',
      name: '3…c5 4.c3 Nc6 5.Be2 cxd4 6.cxd4 Qb6 7.Nc3 e6 8.Nf3 Nge7 9.Na4',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black brings the queen out before the bishop. Nc3, Nf3, and Na4 hits the queen before the e7 knight reaches f5.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2', 'cxd4', 'cxd4',
        {
          san: 'Qb6',
          why: 'Black hits d4 at once with the queen.',
          arrows: ['b6d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop the knight: if the queen takes on d4, Nxd5 wins the pawn back.',
          arrows: ['c3d5:b'],
          avoid: [
            {
              san: 'Nf3',
              why: '7.Nf3?! Bg4 hits the knight that guards d4, and Black is level (Stockfish 0.0 against +0.45).',
            },
          ],
        },
        {
          san: 'e6',
          why: 'Black backs up d5 first.',
          arrows: ['e6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight to guard d4.',
          arrows: ['f3d4'],
        },
        {
          san: 'Nge7',
          why: 'Black\'s knight heads for f5, to hit d4 a third time.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Na4',
          why: 'Hit the queen before the knight reaches f5.',
          arrows: ['a4b6:r'],
          detail:
            'Count d4: the queen and the c6 knight attack it, and after …Nf5 a third piece will. The f3 knight and your queen guard it. Na4 makes the queen move first, as in your French repertoire.',
        },
      ],
      plan:
        'After …Qa5+, Bd2 drives the queen back, and you castle. If the queen goes to c7 instead, castle at once; against …Qd8, h4 gains kingside space first. Then Rc1 and Nc3 or Nc5, depending on where the queen goes. Stockfish about +1.',
    },
    {
      id: 'wck-c5-cxd4-qxd4',
      name: '3…c5 4.c3 Nc6 5.Be2 cxd4 6.cxd4 Qb6 7.Nc3 Qxd4 8.Nxd5 Qxd1+ 9.Bxd1 Kd8 10.Nf3',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black grabs d4. Nxd5 wins the pawn back with the threat of Nc7+, and after the queens come off, Black\'s king has lost the right to castle.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2', 'cxd4', 'cxd4', 'Qb6', 'Nc3',
        {
          san: 'Qxd4',
          why: 'Black grabs the d4 pawn.',
        },
        {
          san: 'Nxd5',
          why: 'Win the pawn back: the knight threatens Nc7+, forking king and rook.',
          arrows: ['d5c7:r'],
        },
        {
          san: 'Qxd1+',
          why: 'Black swaps queens.',
        },
        {
          san: 'Bxd1',
          why: 'Take back with the bishop, which keeps your right to castle.',
          detail: '9.Kxd1 is also playable (Stockfish about +0.1 against +0.25).',
        },
        {
          san: 'Kd8',
          why: 'The king guards c7 against Nc7+.',
          arrows: ['d8c7'],
        },
        {
          san: 'Nf3',
          why: 'Develop: your d5 knight is strong, and Black\'s king can no longer castle.',
          arrows: ['f3d4'],
          avoid: [
            {
              san: 'Bf4',
              why: '10.Bf4?! e6 11.Ne3 Bb4+ and Black catches up in development (Stockfish about +0.2 against +0.6).',
            },
          ],
        },
      ],
      plan:
        'When …e6 hits the d5 knight, drop it back to c3 or e3, then castle. Against …Bg4, Ng5 is a trick: …Bxd1 Nxf7+ forks the king and the h8 rook. Use e4 and g5 for your pieces; the e5 pawn cramps Black\'s kingside. Stockfish about +1.',
    },
    {
      id: 'wck-c5-qb6',
      name: '3…c5 4.c3 Nc6 5.Be2 Qb6 6.dxc5 Qxc5 7.b4 Qb6 8.Qxd5',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black brings the queen out before developing. Take on c5 with a hit on the queen, chase it with b4, and take the d5 pawn it has left behind.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2',
        {
          san: 'Qb6',
          why: 'Black\'s queen hits b2 and lines up behind the c5 pawn, before Black has developed.',
          arrows: ['b6b2:r'],
        },
        {
          san: 'dxc5',
          why: 'Take on c5 with a hit on the queen.',
          arrows: ['c5b6:r'],
          avoid: [
            {
              san: 'Nf3',
              why: '6.Nf3?! cxd4 7.O-O Bg4 and Black is fine (Stockfish about +0.1 against +1.75).',
            },
          ],
        },
        {
          san: 'Qxc5',
          why: 'Black recaptures with the queen.',
        },
        {
          san: 'b4',
          why: 'Kick the queen again and gain space.',
          arrows: ['b4c5:r'],
          avoid: [
            {
              san: 'Be3',
              why: '7.Be3?! Qa5 8.f4 Nh6 and Black catches up (Stockfish about +1.0 against +1.75).',
            },
          ],
        },
        {
          san: 'Qb6',
          why: 'The queen goes back to b6.',
        },
        {
          san: 'Qxd5',
          why: 'Take the d5 pawn: nothing guards it now.',
          avoid: [
            {
              san: 'Be3',
              why: '8.Be3?! Qc7 9.Qxd5 e6 lets Black hit e5 with gain of time (Stockfish about +0.9 against +1.7).',
            },
          ],
        },
        {
          san: 'Be6',
          why: 'Black develops with a hit on your queen.',
          arrows: ['e6d5:r'],
        },
        {
          san: 'Qe4',
          why: 'Keep the queen in the centre, guarding e5.',
          arrows: ['e4e5'],
          avoid: [
            {
              san: 'Qb5',
              why: '9.Qb5?! Qxb5 10.Bxb5 a5 and Black wins a pawn back (Stockfish about +0.8 against +1.85).',
            },
          ],
        },
      ],
      plan:
        'You are a pawn up. Nf3, Na3 and castling finish your development. Black\'s play is against e5 with …g6 and …Bg7: keep it guarded with the knight and Bf4. Stockfish about +2.',
    },
    {
      id: 'wck-c5-e6',
      name: '3…c5 4.c3 Nc6 5.Be2 e6 6.Nf3: into the French',
      group: '3…c5 4.c3 Nc6 5.Be2',
      story: 'Black shuts the c8 bishop in with …e6. This is a French Advance position from your French repertoire.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be2',
        {
          san: 'e6',
          why: 'Black shuts the c8 bishop in: this is a French structure.',
          arrows: ['e6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight: you have reached a position from your French repertoire.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'This is the French Advance position after 1.e4 e6 2.d4 c6 3.Nf3 d5 4.e5 c5 5.c3 Nc6 6.Be2. Play it as in your French repertoire: castle, also against …Qb6; after …cxd4, take back with the pawn and play Nc3; against …Nge7, Na3–c2 adds a guard to d4. Stockfish about +0.65.',
    },
    {
      id: 'wck-c5-4cxd4',
      name: '3…c5 4.c3 cxd4 5.cxd4 Nc6 6.Be2',
      group: '3…c5 4.c3: other 4th moves',
      story: 'Black swaps on d4 straight away. Take back with the pawn, and Be2 first again, to stop …Bg4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'cxd4',
          why: 'Black takes on d4 straight away.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn and keep d4.',
        },
        {
          san: 'Nc6',
          why: 'Black develops the knight against d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Be2',
          why: 'Develop the bishop first, so that …Bg4 can\'t pin a knight on f3.',
          arrows: ['e2g4'],
          detail:
            'This reaches the 4…Nc6 5.Be2 cxd4 6.cxd4 position. 6.Nc3 is a touch stronger (Stockfish about +0.4 against +0.35), and 6.Nf3 Bg4 lets Black pin the knight.',
          avoid: [
            {
              san: 'Nf3',
              why: '6.Nf3?! Bg4 pins the knight that guards d4, and the game is level (Stockfish 0.0 against +0.4).',
            },
          ],
        },
      ],
      plan:
        'This is the 4…Nc6 5.Be2 cxd4 6.cxd4 position: meet …Bf5 with Nf3, …e6 and castling, and …Qb6 with Nc3. Stockfish about +0.45.',
    },
    {
      id: 'wck-c5-4bf5',
      name: '3…c5 4.c3 Bf5 5.dxc5 e6 6.Bb5+ Nc6 7.b4',
      group: '3…c5 4.c3: other 4th moves',
      story: 'Black develops the bishop before the knight. Take on c5, check on b5, and hold the pawn with b4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'Bf5',
          why: 'Black develops the bishop before …Nc6.',
        },
        {
          san: 'dxc5',
          why: 'Take on c5: Black\'s f8 bishop is still shut in, so the pawn is hard to win back.',
          detail:
            'Club players rarely take here, but it is much the strongest move. 5.Nf3 and 5.Bd3 let Black reach a comfortable French-type position (Stockfish about +0.2 against +1.15).',
          avoid: [
            {
              san: 'Nf3',
              why: '5.Nf3?! e6 6.Be2 Nc6 and Black has an easy game (Stockfish about +0.2 against +1.15).',
            },
          ],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop to win the pawn back.',
          arrows: ['f8c5:r'],
        },
        {
          san: 'Bb5+',
          why: 'Check, so that Black has to block before taking on c5.',
          arrows: ['b5e8:r'],
          avoid: [
            {
              san: 'b4',
              why: '6.b4?! Ne7 7.Nf3 Nec6 8.Nd4 a5 lets Black break up your queenside (Stockfish about +0.9 against +1.55).',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Black blocks the check with the knight.',
        },
        {
          san: 'b4',
          why: 'Hold c5 with the b-pawn, which the c3 pawn guards.',
          arrows: ['b4c5', 'c3b4'],
          avoid: [
            {
              san: 'Bxc6+',
              why: '7.Bxc6+?! bxc6 gives up your bishop for nothing and gives Black a half-open b-file (Stockfish about +0.65 against +1.7).',
            },
          ],
        },
      ],
      plan:
        'You are a pawn up. Ne2–d4 hits the c6 knight and the f5 bishop, castle, and f4 can back up e5. Stockfish about +1.95.',
    },
    {
      id: 'wck-c5-4e6',
      name: '3…c5 4.c3 e6 5.Nf3: into the French',
      group: '3…c5 4.c3: other 4th moves',
      story: 'Black plays …e6 at once: a French Advance in which Black has spent two moves on the c-pawn. Nf3 reaches a position from your French repertoire.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'e6',
          why: 'Black backs up d5 and closes in the c8 bishop.',
          arrows: ['e6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight: this is the French Advance with …c6–c5 played in two moves.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'This position is in your French repertoire (1.e4 e6 2.d4 c6 3.Nf3 d5 4.e5 c5 5.c3): after 5…Nc6, Be2 and castle. Black has spent two moves on the c-pawn, so you are a move ahead of the usual French lines. Stockfish about +0.8.',
    },
    // ─────────────────────────────── other 3rd moves
    {
      id: 'wck-3e6',
      name: '3…e6 4.Nf3 c5 5.c3: into the French',
      group: 'Other 3rd moves',
      story: 'Black plays …e6 before getting the bishop out, so the c8 bishop is shut in as in the French. Nf3 and c3 lead into your French repertoire.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5',
        {
          san: 'e6',
          why: 'Black plays …e6 before getting the bishop out, so the c8 bishop is shut in.',
          arrows: ['e6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight: this is a French Advance in which Black has played …c6.',
          arrows: ['f3d4', 'f3e5'],
          detail: '4.Bd3 is a touch stronger (Stockfish about +0.65 against +0.55), but Nf3 heads for your French lines.',
          avoid: [
            {
              san: 'f4',
              why: '4.f4?! c5 5.Nf3 Nh6 weakens e3 and the g1–a7 diagonal (Stockfish about +0.2 against +0.65).',
            },
          ],
        },
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn after all.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'Back up d4 with the c-pawn, as in your French repertoire.',
          arrows: ['c3d4'],
          avoid: [
            {
              san: 'Bb5+',
              why: '5.Bb5+?! Bd7 lets Black swap off the bad c8 bishop (Stockfish about +0.1 against +0.5).',
            },
          ],
        },
      ],
      plan:
        'This is the French Advance position 1.e4 e6 2.d4 c6 3.Nf3 d5 4.e5 c5 5.c3, so your French repertoire takes over: after 5…Nc6, Be2 and castle. Black has spent two moves on the c-pawn. Stockfish about +0.8.',
    },
    {
      id: 'wck-3e6-ne7',
      name: '3…e6 4.Nf3 Ne7 5.Be2',
      group: 'Other 3rd moves',
      story: 'Black\'s knight heads for f5 before …c5. Develop with Be2 and castle; against …c5, c3 and Na3–c2 hold d4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'e6', 'Nf3',
        {
          san: 'Ne7',
          why: 'Black develops the knight to e7, heading for f5.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Be2',
          why: 'Develop the bishop and prepare to castle, as in the Short set-up.',
          arrows: ['e1g1:b'],
          detail: '5.a3 is a touch stronger (Stockfish about +0.75 against +0.6), but Be2 keeps to the set-up.',
          avoid: [
            {
              san: 'Bg5',
              why: '5.Bg5?! h6 drives the bishop back, and you have lost time (Stockfish about +0.2 against +0.75).',
            },
          ],
        },
      ],
      plan:
        'After …c5, c3 holds d4, and Na3–c2 adds a guard against the knight on f5, as in your French repertoire. Then castle. Stockfish about +0.65.',
    },
    {
      id: 'wck-3g6',
      name: '3…g6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black prepares …Bg7 to hit e5. Guard it with Nf3, then Bd3, c3 and castle.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5',
        {
          san: 'g6',
          why: 'Black prepares …Bg7, aiming at e5.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, guarding e5 against the coming bishop.',
          arrows: ['f3d4', 'f3e5'],
          avoid: [
            {
              san: 'f4',
              why: '4.f4?! Bf5 5.c3 e6 leaves e4 and the dark squares weak (Stockfish about +0.45 against +0.9).',
            },
          ],
        },
      ],
      plan:
        'Bd3, c3 and castle. Against …c5, c3 keeps the centre; against …Bg4, Nbd2 first backs up the f3 knight, which guards d4 and e5. Stockfish about +1.15.',
    },
    {
      id: 'wck-3f6',
      name: '3…f6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black hits e5 at once. Guard it with Nf3: if Black takes, Nxe5 lands on a fine square.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5',
        {
          san: 'f6',
          why: 'Black hits e5 at once, before developing.',
          arrows: ['f6e5:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard e5 with the knight; if Black takes, Nxe5 lands in the centre.',
          arrows: ['f3e5'],
          avoid: [
            {
              san: 'exf6',
              why: '4.exf6?! exf6 gives up your space and frees Black\'s game (Stockfish about +0.25 against +0.9).',
            },
          ],
        },
      ],
      plan:
        'If …fxe5, take back with Nxe5 at once: the knight is strong there, and Black\'s kingside is loose. Against …Bg4, Nbd2 backs up the f3 knight. Otherwise Bd3 and castle. Stockfish about +1.1.',
    },
    {
      id: 'wck-3a6',
      name: '3…a6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black prepares …c5 and keeps your pieces off b5. Develop with Nf3; after …Bf5, Nh4 is safe while the e7 pawn blocks the queen.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5',
        {
          san: 'a6',
          why: 'Black prepares …c5 and keeps your pieces off b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, as against 3…Bf5.',
          arrows: ['f3d4', 'f3e5'],
          detail: '4.Bd3 is slightly stronger (Stockfish about +0.65 against +0.45).',
          avoid: [
            {
              san: 'f4',
              why: '4.f4?! Bf5 5.g4 Bd7 leaves holes all over your kingside (Stockfish about +0.25 against +0.65).',
            },
          ],
        },
      ],
      plan:
        'After …Bf5, Nh4 hunts the bishop: the e7 pawn still blocks the queen\'s path to h4, so the knight is safe. Against …Bg4, Be2 breaks the pin; otherwise Be2 and castle. Stockfish about +0.6.',
    },
    // ─────────────────────────────── other 2nd moves
    {
      id: 'wck-2d6-nd7',
      name: '2…d6 3.Nf3 Nd7 4.c4',
      group: 'Other 2nd moves',
      story: 'Black keeps the centre small with …d6. Develop with Nf3 and take more space with c4.',
      moves: [
        'e4', 'c6', 'd4',
        {
          san: 'd6',
          why: 'Black keeps the centre small with …d6.',
        },
        {
          san: 'Nf3',
          why: 'Develop: you have two pawns in the centre, so there is no hurry.',
          arrows: ['f3d4', 'f3e5'],
          detail: '3.c4 grabs even more space and is a touch stronger (Stockfish about +0.8 against +0.65), but Nf3 is simple.',
          avoid: [
            {
              san: 'f4',
              why: '3.f4?! d5 4.e5 h5 leaves holes behind your pawns (Stockfish about +0.25 against +0.8).',
            },
          ],
        },
        {
          san: 'Nd7',
          why: 'Black develops the knight, ready for …e5.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'c4',
          why: 'Take more space: Black\'s set-up is passive.',
          arrows: ['c4d5'],
          detail: '4.Bc4 and 4.Be2 are just as good.',
        },
      ],
      plan:
        'Nc3, Be2 and castle; you have the bigger centre. If Black plays …e5, keep the tension and finish developing. Stockfish about +1.',
    },
    {
      id: 'wck-2d6-qc7',
      name: '2…d6 3.Nf3 Qc7 4.c4',
      group: 'Other 2nd moves',
      story: 'Black puts the queen on c7 to back up …e5. Grab space with c4.',
      moves: [
        'e4', 'c6', 'd4', 'd6', 'Nf3',
        {
          san: 'Qc7',
          why: 'Black puts the queen on c7 to back up …e5.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'c4',
          why: 'Grab space while Black\'s queen is on c7.',
          arrows: ['c4d5'],
          avoid: [
            {
              san: 'Nc3',
              why: '4.Nc3?! e5 lets Black hit d4 at once (Stockfish about +0.65 against +1.0).',
            },
          ],
        },
      ],
      plan: 'Nc3, h3 and Be3, then Be2 or Bd3 and castle. Stockfish about +1.1.',
    },
    {
      id: 'wck-2d6-bg4',
      name: '2…d6 3.Nf3 Bg4 4.h3',
      group: 'Other 2nd moves',
      story: 'Black pins the f3 knight. Ask the bishop at once with h3.',
      moves: [
        'e4', 'c6', 'd4', 'd6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight to the queen.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once: take the knight or retreat.',
          arrows: ['h3g4:r'],
          avoid: [
            {
              san: 'Be2',
              why: '4.Be2?! Nf6 lets Black develop and hit e4 (Stockfish about +0.7 against +1.1).',
            },
          ],
        },
      ],
      plan:
        'After …Bh5, g4 and Nc3 gain space and time; after …Bxf3, Qxf3 gives you the two bishops. Stockfish about +1.',
    },
    {
      id: 'wck-2d6-nf6',
      name: '2…d6 3.Nf3 Nf6 4.Nc3',
      group: 'Other 2nd moves',
      story: 'Black hits e4 with the knight. Guard it with Nc3.',
      moves: [
        'e4', 'c6', 'd4', 'd6', 'Nf3',
        {
          san: 'Nf6',
          why: 'Black hits e4 with the knight.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 with the knight.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Be3, Qd2 and, if Black fianchettoes, Bh6 to swap off the g7 bishop. Against …Qa5, which pins the c3 knight, Bd2 first; against …Bg4, h3 asks the bishop. Castle when you are ready. Stockfish about +0.9.',
    },
    {
      id: 'wck-2d6-g6',
      name: '2…d6 3.Nf3 g6 4.Bd3',
      group: 'Other 2nd moves',
      story: 'Black prepares …Bg7. Guard e4 with Bd3 and castle.',
      moves: [
        'e4', 'c6', 'd4', 'd6', 'Nf3',
        {
          san: 'g6',
          why: 'Black prepares …Bg7.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop to guard e4.',
          arrows: ['d3e4'],
        },
      ],
      plan: 'h3, castle and Bf4 or Be3: a solid centre and more space. Stockfish about +0.8.',
    },
    {
      id: 'wck-2e6',
      name: '2…e6 3.Nf3 d5 4.e5',
      group: 'Other 2nd moves',
      story: 'Black plays …e6 first, heading for a French with …c6. Nf3, and after …d5 push e5: you are in the 3…e6 line.',
      moves: [
        'e4', 'c6', 'd4',
        {
          san: 'e6',
          why: 'Black plays …e6, heading for a French with …c6.',
          arrows: ['d7d5:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop and wait: …d5 is met by e5.',
          arrows: ['f3d4', 'f3e5'],
          avoid: [
            {
              san: 'c4',
              why: '3.c4?! d5 4.Nc3 dxe4 5.Nxe4 Bb4+ gives Black easy play (Stockfish about +0.55 against +0.85).',
            },
          ],
        },
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push e5: a French Advance with …c6 already played.',
          arrows: ['e5f6', 'e5d6'],
          detail:
            '4.Nbd2 is a little stronger (Stockfish about +0.85 against +0.65), but e5 keeps to the one structure you know, as in your French repertoire.',
          avoid: [
            {
              san: 'exd5',
              why: '4.exd5?! exd5 gives a quiet, level Exchange structure (Stockfish about +0.2 against +0.85).',
            },
          ],
        },
      ],
      plan:
        'This is the 3…e6 4.Nf3 position by another move order: meet …c5 with c3, and …Ne7 with Be2. Stockfish about +0.7.',
    },
    {
      id: 'wck-2g6',
      name: '2…g6 3.Nf3 Bg7 4.Be2',
      group: 'Other 2nd moves',
      story: 'Black fianchettoes, a Modern Defence with …c6. Develop with Nf3 and Be2 and castle.',
      moves: [
        'e4', 'c6', 'd4',
        {
          san: 'g6',
          why: 'Black fianchettoes before deciding on …d5 or …d6.',
        },
        {
          san: 'Nf3',
          why: 'Develop and keep the centre.',
          arrows: ['f3d4', 'f3e5'],
          detail: '3.h3 is a touch stronger (Stockfish about +0.8 against +0.6).',
          avoid: [
            {
              san: 'f4',
              why: '3.f4?! d5 4.e5 h5 leaves holes on the dark squares (Stockfish about +0.3 against +0.8).',
            },
          ],
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on the long diagonal, aimed at d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Be2',
          why: 'Develop the bishop to e2 and castle next.',
          arrows: ['e1g1:b'],
          avoid: [
            {
              san: 'Bc4',
              why: '4.Bc4?! d5 5.exd5 cxd5 gains time on your bishop (Stockfish about +0.35 against +0.75).',
            },
          ],
        },
      ],
      plan:
        'If …d5, push e5 at once, and against a later …f6, exf6 and c4 open the game for your better-developed pieces. Otherwise castle, then c3 or c4. Stockfish about +0.75.',
    },
  ],
};
