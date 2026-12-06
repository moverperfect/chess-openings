import type { Repertoire } from './types';
import { whiteModernMeta } from './white-modern.meta';

export const whiteModernRepertoire: Repertoire = {
  ...whiteModernMeta,
  intro:
    'Against 1…g6 you take the centre with 2.d4 and develop with 3.Nc3 and 4.Nf3: the same Classical set-up as against the Pirc. After 3…d6 4.Nf3 Nf6 5.Be2 it is the Pirc main line. Without a knight on f6, though, the g7 bishop hits d4, so when Black brings a knight to c6 or a bishop to g4, guard d4 with Be3 first. ' +
    'Black\'s early breaks, …c5 and …e5, are met by taking the pawn. …c6 is met by h3, keeping …Bg4 out, and …e6 by h4, as in your French repertoire. An early …Nf6 runs into e5.',
  principles: [
    {
      title: 'The same set-up as against the Pirc',
      body: 'd4, Nc3, Nf3, Be2 and O-O. After …d6 and …Nf6 you are in the Pirc main line, and your Pirc repertoire takes over from there.',
    },
    {
      title: 'Without …Nf6, d4 needs an extra guard',
      body: 'With no knight on f6, the g7 bishop sees all the way to d4. …Nc6 adds a second attacker, and …Bg4 can take away the f3 knight. So play Be3 before castling: after 4…Nc6 5.Be2 Bg4 6.O-O?, …Bxf3 7.Bxf3 Nxd4 wins a pawn.',
    },
    {
      title: 'Bh6 only when it is safe',
      body: 'With Be3 and Qd2 in, Bh6 to swap off the g7 bishop is tempting. While Black\'s king\'s knight is still on g8, it loses a piece: …Bxh6, and Qxh6 runs into …Nxh6. Once Black has castled, Bh6 can leave d4 short: in the 4…Nc6 line, 7.Bh6? e5! frees Black\'s game. Push d5 first.',
    },
    {
      title: 'Take the early breaks',
      body: 'Against …c5, take with dxc5: Black has to spend time winning the pawn back, and …Bxc3+ gives you the bishop pair. Against …e5 after …d6, take with dxe5: …dxe5 Qxd8+ costs Black the right to castle.',
    },
    {
      title: 'Kick an early knight',
      body: 'If Black plays …Nf6 before …d6, e5 drives the knight away and gains time. With the bishop already on g7, …Nh5? loses the knight to g4.',
    },
    {
      title: 'Pawn moves against …c6 and …e6',
      body: 'Against …c6, h3 keeps the c8 bishop off g4, and after …d5, e5 locks the centre with space for you. Against …e6, h4 and h5 hit the g6 pawn, as in your French repertoire.',
    },
  ],
  lines: [
    // ─────────────────────────────── 3...d6 4.Nf3: the main line
    {
      id: 'wmo-main',
      name: '2…Bg7 3.Nc3 d6 4.Nf3 Nf6 5.Be2 O-O 6.O-O: into the Pirc',
      group: '3…d6 4.Nf3 — the main line',
      story:
        'Take the centre with d4, then develop with Nc3, Nf3 and Be2, and castle. After …d6 and …Nf6 you are in the Pirc main line.',
      moves: [
        ...whiteModernMeta.trunk,
        {
          san: 'd4',
          why: 'Take the centre: Black has left it to you.',
          arrows: ['d4e5', 'd4c5', 'e4d5'],
        },
        {
          san: 'Bg7',
          why: 'Black fianchettoes at once; the bishop bears down on d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4; the knight also covers d5.',
          arrows: ['c3e4', 'c3d5'],
          detail:
            '3.Nf3 is a little stronger (Stockfish about +0.7 against +0.5), but Nc3 keeps …d5 under control and leads to the same set-up.',
        },
        {
          san: 'd6',
          why: 'Black supports a later …e5 and opens the c8 bishop.',
          arrows: ['d6e5'],
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight and add a guard to d4.',
          arrows: ['f3d4'],
          detail:
            '4.Be3 is a fraction stronger (Stockfish about +0.65 against +0.55), but Nf3 and Be2 are the same Classical set-up as against the Pirc.',
        },
        {
          san: 'Nf6',
          why: 'Black develops the knight: this is now a Pirc.',
        },
        {
          san: 'Be2',
          why: 'Develop and get ready to castle, as in the Pirc.',
          arrows: ['e1g1:b'],
          detail:
            'This is the Pirc main line: 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Nf3 Bg7 5.Be2. Your Pirc repertoire answers Black\'s other fifth moves.',
          avoid: [
            {
              san: 'e5',
              why: '5.e5? overreaches: after 5…dxe5, 6.dxe5 Qxd1+ 7.Nxd1 Ng4 wins the pawn, and 6.Nxe5 leaves Black comfortable (Stockfish about −0.1 against +0.4 for Be2).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
        {
          san: 'O-O',
          why: 'Castle: you are in the Pirc main line.',
          avoid: [
            {
              san: 'e5',
              why: '6.e5?! is premature: after 6…dxe5, 7.dxe5 Ng4 hits the pawn, and 7.Nxe5 c5 hits d4 (Stockfish about −0.1 against +0.3 for castling).',
            },
          ],
        },
      ],
      plan:
        'This is the Pirc main line after 6.O-O, and your Pirc repertoire answers Black\'s sixth moves: d5 against …Nc6 and …c5, e5 against …Nbd7, h3 against …Bg4, and a4 against …c6 and …a6. Stockfish about +0.3.',
    },
    {
      id: 'wmo-nc6-bg4',
      name: '4…Nc6 5.Be3 Bg4 6.Bb5',
      group: '3…d6 4.Nf3 — the main line',
      story:
        'Black brings a knight and the g7 bishop against d4. Be3 guards it first, and when …Bg4 hits the f3 knight, Bb5 pins the c6 knight, the piece that attacks d4.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'Nc6',
          why: 'Black develops the knight and hits d4 together with the g7 bishop.',
          arrows: ['c6d4:r', 'g7d4:r'],
        },
        {
          san: 'Be3',
          why: 'Guard d4 a third time before …Bg4 can take away the f3 knight.',
          arrows: ['e3d4'],
          detail:
            'd4 is hit by the c6 knight and the g7 bishop and guarded by the f3 knight and the queen. If …Bg4 removes the knight, d4 falls, so the bishop has to guard it first. Be3 is also Stockfish\'s choice (about +0.85).',
          avoid: [
            {
              san: 'Be2',
              why: '5.Be2 Bg4 and the natural 6.O-O? drops d4: 6…Bxf3 7.Bxf3 Nxd4 wins a pawn (Stockfish about −1.1).',
            },
          ],
        },
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight, one of d4\'s guards.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight in return: it is the piece that hits d4.',
          arrows: ['b5c6:r'],
          detail: 'Bb5 is Stockfish\'s choice (about +1.0). 6.Be2 is natural but passive (about +0.7).',
        },
      ],
      plan:
        'After …a6, take on c6: Bxc6+ bxc6 doubles Black\'s pawns, and h3 asks the g4 bishop. Retreating with Ba4 lets …b5 gain space. Then Qd2 and castle. Stockfish about +1.0.',
    },
    {
      id: 'wmo-nc6-e5',
      name: '4…Nc6 5.Be3 e5 6.dxe5',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black strikes with …e5. Take on e5: after …dxe5, Qxd8+ costs Black the right to castle, and after …Nxe5, swap knights and develop.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3', 'Nc6', 'Be3',
        {
          san: 'e5',
          why: 'Black strikes at d4 with the e-pawn.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'dxe5',
          why: 'Take on e5 and open the d-file.',
          detail:
            '6.d5 is much weaker (Stockfish about +0.35 against +1.1). If 6…dxe5?, 7.Qxd8+ Kxd8 8.O-O-O+ leaves Black\'s king stuck in the centre (Stockfish about +3.4).',
        },
      ],
      plan:
        'Black usually takes back with the knight. Then Qd2, or Nxe5 Bxe5 and Qd2, with castling long to come. Stockfish about +1.25.',
    },
    {
      id: 'wmo-nc6-nf6',
      name: '4…Nc6 5.Be3 Nf6 6.Qd2 O-O 7.d5',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black develops the knight and castles. Qd2, then d5 kicks the c6 knight; only after that does Bh6 make sense.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3', 'Nc6', 'Be3',
        {
          san: 'Nf6',
          why: 'Black develops the king\'s knight, with …Ng4 in mind.',
        },
        {
          san: 'Qd2',
          why: 'Develop the queen next to the e3 bishop.',
          arrows: ['d2e3'],
          detail: 'Qd2 and 6.d5 are about equal (Stockfish about +0.8). If …Ng4, move the bishop up to g5, out of the knight\'s reach.',
        },
        {
          san: 'O-O',
          why: 'Black tucks the king away.',
        },
        {
          san: 'd5',
          why: 'Kick the c6 knight first, so that d4 can no longer be hit.',
          arrows: ['d5c6:r'],
          detail: 'With the pawn on d5, Bh6 can come next to swap off Black\'s best piece.',
          avoid: [
            {
              san: 'Bh6',
              why: '7.Bh6? is the club favourite, but it takes a guard away from d4: 7…e5! 8.Bxg7 Kxg7 and …exd4 or …Nxd4 frees Black\'s game (Stockfish about +0.1 against +0.9 for d5).',
            },
          ],
        },
      ],
      plan:
        'After …Nb8, Bh6 swaps off Black\'s best piece, and you can castle either way. After …Ne5, swap knights with Nxe5. Stockfish about +1.1.',
    },
    {
      id: 'wmo-nd7',
      name: '4…Nd7 5.Be2',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black develops the queen\'s knight and keeps …Ngf6 or …e5 open. Be2 and castle.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'Nd7',
          why: 'Black prepares …e5 and keeps the king\'s knight flexible.',
          arrows: ['e7e5:b'],
        },
        {
          san: 'Be2',
          why: 'Carry on with Be2 and castling.',
          arrows: ['e1g1:b'],
          detail: 'Be2 is as good as anything here (Stockfish about +0.8).',
        },
      ],
      plan:
        'Against …Ngf6, e5! is strong, as in the Pirc\'s 5…Nbd7 line. Against …e5, Bg5 is the most testing reply, and against …c5, d5 gains space. Stockfish about +0.8.',
    },
    {
      id: 'wmo-bg4-nc6',
      name: '4…Bg4 5.Be3 Nc6 6.Bb5',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black pins the f3 knight. Be3 guards d4 before …Nc6 arrives; then Bb5 pins the knight that hits d4.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight before developing the king\'s knight.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be3',
          why: 'Guard d4 before …Nc6 adds a second attacker.',
          arrows: ['e3d4'],
          detail:
            'd4 is already hit by the g7 bishop. …Nc6 would add another attacker, and …Bxf3 would take a defender away. Be3 is also Stockfish\'s choice (about +1.0).',
          avoid: [
            {
              san: 'Be2',
              why: '5.Be2 Nc6 and the natural 6.O-O? drops d4: 6…Bxf3 7.Bxf3 Nxd4 wins a pawn (Stockfish about −1.1).',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Black brings the knight against d4.',
          arrows: ['c6d4:r'],
        },
        'Bb5',
      ],
      plan: 'This is the same position as 4…Nc6 5.Be3 Bg4 6.Bb5: after …a6, Bxc6+ and h3.',
    },
    {
      id: 'wmo-bg4-nf6',
      name: '4…Bg4 5.Be3 Nf6 6.h3',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black develops the king\'s knight. Ask the bishop with h3: after …Bxf3 Qxf3 you have the two bishops.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3', 'Bg4', 'Be3',
        {
          san: 'Nf6',
          why: 'Black develops the king\'s knight.',
        },
        {
          san: 'h3',
          why: 'Ask the bishop: …Bxf3 gives you the bishop pair.',
          arrows: ['h3g4:r'],
          detail: 'h3 is Stockfish\'s choice (about +1.7).',
        },
      ],
      plan:
        'After …Bxf3 Qxf3 you have the two bishops. Black usually plays …Nc6 or …Nbd7 and …e5: take on e5 when it comes, and castle. Stockfish about +1.6.',
    },
    {
      id: 'wmo-bg4-nd7',
      name: '4…Bg4 5.Be3 Nd7 6.Qd2',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black develops the queen\'s knight. Qd2 connects your pieces, but keep the bishop off h6 while Black\'s knight is on g8.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3', 'Bg4', 'Be3',
        {
          san: 'Nd7',
          why: 'Black develops the queen\'s knight and keeps …c5 or …e5 in mind.',
        },
        {
          san: 'Qd2',
          why: 'Develop the queen and connect your pieces.',
          detail: 'Qd2 is Stockfish\'s choice (about +0.9).',
        },
      ],
      plan:
        'Black usually swaps on f3 or plays …e5; castle and keep d4 guarded. Don\'t play Bh6 while Black\'s king\'s knight is still on g8: after …Bxh6 the queen can\'t take back, because …Nxh6 would follow. Stockfish about +0.9.',
    },
    {
      id: 'wmo-bg4-bxf3',
      name: '4…Bg4 5.Be3 Bxf3 6.Qxf3',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black swaps on f3 at once. Take back with the queen: the bishop pair and quick development are yours.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3', 'Bg4', 'Be3',
        {
          san: 'Bxf3',
          why: 'Black takes on f3 at once.',
        },
        {
          san: 'Qxf3',
          why: 'Take back with the queen: you have the bishop pair and quick development.',
          detail: '6.gxf3 is weaker (Stockfish about +1.2 against +1.8).',
        },
      ],
      plan:
        'Develop with Bc4 and castle; you have the two bishops, and Black is behind in development. Stockfish about +1.8.',
    },
    {
      id: 'wmo-a6',
      name: '4…a6 5.a4',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black prepares …b5. a4 takes away Black\'s main idea.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'a6',
          why: 'Black prepares …b5.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'a4',
          why: 'Answer …a6 with a4: no …b5.',
          arrows: ['a4b5:r'],
          detail: '5.Be3 is a little stronger (Stockfish about +0.65 against +0.5), but a4 takes away Black\'s main idea.',
        },
      ],
      plan: 'After …b6, Bc4 and castle; after …Nf6, Be3 and h3. Stockfish about +0.5.',
    },
    {
      id: 'wmo-c6',
      name: '4…c6 5.Be2',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black plays …c6 and keeps the king\'s knight back. Be2 and castle.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'c6',
          why: 'Black prepares …b5 or …Qb6 and keeps the king\'s knight back.',
        },
        {
          san: 'Be2',
          why: 'Develop and castle: …c6 is slow.',
          arrows: ['e1g1:b'],
          detail: '5.Bg5 and 5.Be3 are a fraction stronger (Stockfish about +0.65 against +0.55).',
        },
      ],
      plan:
        'After …Nf6 this is the Pirc\'s 5…c6 line: castle and play a4. After …Bg4, castle or play Be3: with no black knight on c6, d4 is safe. Stockfish about +0.6.',
    },
    {
      id: 'wmo-e6',
      name: '4…e6 5.Bd3',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black plays …e6 and …Ne7, a compact set-up. Bd3 guards e4; then Be3 and Qd2.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'e6',
          why: 'Black keeps the e-pawn back and prepares …Ne7.',
          arrows: ['g8e7:b'],
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop to d3, where it guards e4.',
          arrows: ['d3e4'],
          detail: 'Bd3 is Stockfish\'s choice (about +1.0). 5.Be2 is more passive here (about +0.65): with …e6 played, Black\'s pieces aim at e4 and d4, not at your king.',
        },
      ],
      plan:
        'Against …Ne7, Be3 and Qd2 develop smoothly; h4–h5 is a sharper try, and castling at once is too slow. Black wants …b6 and …Bb7, or …d5. Stockfish about +1.0.',
    },
    {
      id: 'wmo-c5',
      name: '4…c5 5.dxc5',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black hits d4 with the c-pawn. Take it: after …dxc5 the queens come off and Black\'s king can\'t castle.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take the pawn: after …dxc5, Qxd8+ and Black can\'t castle.',
          detail: 'dxc5 is much stronger than 5.d5 (Stockfish about +1.95 against +0.75).',
        },
      ],
      plan:
        'After …Bxc3+ bxc3 dxc5, trade queens with Qxd8+ Kxd8 and play Bf4: Black\'s king can\'t castle, and the dark squares round it are weak without the g7 bishop. Stockfish about +2.0.',
    },
    {
      id: 'wmo-e5',
      name: '4…e5 5.dxe5',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black strikes with …e5 before castling. Take on e5: after …dxe5 Qxd8+, Black\'s king loses the right to castle.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'e5',
          why: 'Black strikes at d4 with the e-pawn before castling.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'dxe5',
          why: 'Take on e5: after …dxe5, Qxd8+ costs Black the right to castle.',
          detail: '5.Bg5 is a little stronger (Stockfish about +1.55 against +1.3).',
        },
      ],
      plan:
        'After …dxe5 Qxd8+ Kxd8, Bc4 aims at f7, and Ng5 can follow. Castle and put a rook on d1. Stockfish about +1.35.',
    },
    {
      id: 'wmo-b6',
      name: '4…b6 5.Be3',
      group: '3…d6 4.Nf3 — the main line',
      story: 'Black prepares …Bb7. Be3 guards d4 against the g7 bishop.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3',
        {
          san: 'b6',
          why: 'Black prepares …Bb7, a second bishop aimed at your centre.',
          arrows: ['c8b7:b'],
        },
        {
          san: 'Be3',
          why: 'Develop and guard d4 against the g7 bishop.',
          arrows: ['e3d4'],
          detail: 'Be3 is close to Stockfish\'s choice (about +1.1). Slow moves let Black get away with it: 5.Be2 is only about +0.55.',
        },
      ],
      plan: 'Black has spent a move on …b6. Develop with Qd2 and Bc4 or h4, and keep e5 in mind. Stockfish about +1.0.',
    },

    // ─────────────────────────────── 3...e6
    {
      id: 'wmo-e6-h4',
      name: '3…e6 4.h4',
      group: '3…e6',
      story: 'Black chooses a French-like set-up with the bishop on g7. h4 and h5 hit the g6 pawn: this is also your French repertoire\'s 2…g6 line.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'e6',
          why: 'Black keeps …d5 or …d6 in reserve and prepares …Ne7.',
          arrows: ['g8e7:b'],
        },
        {
          san: 'h4',
          why: 'Push the h-pawn at g6: h5 is coming.',
          arrows: ['h4h5:b'],
          detail:
            'h5 hits g6, and hxg6 can open the h-file for your rook. 4.Nf3 is the club favourite, but it is much weaker (Stockfish about +0.75 against +1.4). This is the same position as 1.e4 e6 2.d4 g6 3.Nc3 Bg7 4.h4 from your French repertoire.',
        },
      ],
      plan:
        'h5 next. Against …Ne7, push h5 at once. If Black stops it with …h5, Bg5 and Nf3 develop, and g5 is a fine square for your bishop. Against …h6, h5 fixes Black\'s kingside pawns. Stockfish about +1.5.',
    },

    // ─────────────────────────────── 3...c5
    {
      id: 'wmo-c5-qa5',
      name: '3…c5 4.dxc5 Qa5 5.Bd2 Qxc5 6.Nd5',
      group: '3…c5',
      story: 'Take the c-pawn. After …Qa5 Bd2 Qxc5, Nd5: the knight eyes c7, and the queen will be hit again by b4 or Bb4.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'c5',
          why: 'Black strikes at d4 with the c-pawn.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take the pawn: Black has to spend moves winning it back.',
          detail:
            '4.Nf3 cxd4 5.Nxd4 is a Sicilian, which your repertoire avoids with 2.c3. dxc5 is also Stockfish\'s choice (about +0.85).',
        },
        {
          san: 'Qa5',
          why: 'Black pins the c3 knight and gets ready to take back on c5.',
          arrows: ['a5c3:r'],
        },
        {
          san: 'Bd2',
          why: 'Unpin the knight and develop.',
          arrows: ['d2c3'],
        },
        {
          san: 'Qxc5',
          why: 'Black wins the pawn back.',
        },
        {
          san: 'Nd5',
          why: 'Jump to d5: the knight eyes c7, and b4 or Bb4 will hit the queen.',
          arrows: ['d5c7:r', 'b2b4:b'],
          detail: 'Nd5 is Stockfish\'s choice (about +1.1).',
          avoid: [
            {
              san: 'Nb5',
              why: '6.Nb5? looks similar, but …a6 sends the knight back with nothing gained (Stockfish about −0.1).',
            },
          ],
        },
      ],
      plan:
        'The queen on c5 is short of squares. Nf3 and b4 come next: …Na6 covers b4, but b4 still comes, backed by the d2 bishop. Stockfish about +1.0.',
    },
    {
      id: 'wmo-c5-qd4',
      name: '3…c5 4.dxc5 Bxc3+ 5.bxc3 Qa5 6.Qd4',
      group: '3…c5',
      story: 'Black gives up the g7 bishop to break up your pawns. Qd4 guards c5 and hits the h8 rook.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'c5', 'dxc5',
        {
          san: 'Bxc3+',
          why: 'Black swaps the g7 bishop to double your c-pawns.',
        },
        {
          san: 'bxc3',
          why: 'Take back: it is the only good move, and you get the bishop pair.',
        },
        {
          san: 'Qa5',
          why: 'Black hits c3 and c5 at once.',
          arrows: ['a5c3:r', 'a5c5:r'],
        },
        {
          san: 'Qd4',
          why: 'Guard c5 and hit the h8 rook, now that the g7 bishop is gone.',
          arrows: ['d4c5', 'd4h8:r'],
          detail: 'Black has to deal with the threat to h8, with …Nf6 or …f6. Qd4 is Stockfish\'s choice (about +1.0).',
        },
      ],
      plan:
        'After …Nf6, Qb4 offers a queen trade that keeps your extra pawn; then Bd3 and Be3. You have the bishop pair, and the dark squares round Black\'s king are weak. Stockfish about +1.0.',
    },
    {
      id: 'wmo-c5-nf6',
      name: '3…c5 4.dxc5 Bxc3+ 5.bxc3 Nf6 6.e5',
      group: '3…c5',
      story: 'Black develops the knight after giving up the bishop. e5 kicks it with gain of time.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'c5', 'dxc5', 'Bxc3+', 'bxc3',
        {
          san: 'Nf6',
          why: 'Black develops the knight against e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'e5',
          why: 'Kick the knight with gain of time.',
          arrows: ['e5f6:r'],
          detail: 'e5 is much stronger than 6.Nf3 (Stockfish about +1.1 against +0.35).',
        },
      ],
      plan:
        'After …Ne4, Bc4 and Qd5, with threats against f7. Black wins c5 back, but you have the bishop pair and the lead in development. Stockfish about +1.1.',
    },
    {
      id: 'wmo-c5-nc6',
      name: '3…c5 4.dxc5 Bxc3+ 5.bxc3 Nc6 6.Bd3',
      group: '3…c5',
      story: 'Black develops the queen\'s knight. Bd3 guards e4; you keep the bishop pair.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'c5', 'dxc5', 'Bxc3+', 'bxc3',
        {
          san: 'Nc6',
          why: 'Black develops and gets ready for …Qa5.',
        },
        {
          san: 'Bd3',
          why: 'Develop and keep e4 guarded.',
          arrows: ['d3e4'],
          detail: '6.Nf3 is weaker (Stockfish about +0.85 against +1.3).',
        },
      ],
      plan:
        'After …Qa5, Ne2 and castle; if …Qxc5, Rb1 uses the half-open b-file. You have the bishop pair and an easy game. Stockfish about +1.4.',
    },
    {
      id: 'wmo-c5-4nc6',
      name: '3…c5 4.dxc5 Nc6 5.Be3',
      group: '3…c5',
      story: 'Black develops first and leaves the c-pawn for later. Be3 guards it.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'c5', 'dxc5',
        {
          san: 'Nc6',
          why: 'Black develops first and leaves the c-pawn for later.',
        },
        {
          san: 'Be3',
          why: 'Develop and guard c5.',
          arrows: ['e3c5'],
          detail: 'Be3 is Stockfish\'s choice (about +0.9).',
        },
      ],
      plan: 'If …Bxc3+ bxc3 Nf6, f3 guards e4 and Bb5 follows: you keep the extra pawn for now. Stockfish about +1.0.',
    },

    // ─────────────────────────────── 3...c6
    {
      id: 'wmo-c6-d5',
      name: '3…c6 4.h3 d5 5.e5',
      group: '3…c6',
      story: 'Black prepares …d5. h3 keeps …Bg4 out; after …d5, e5 locks the centre and the g7 bishop runs into your pawns.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'c6',
          why: 'Black prepares …d5, Caro-Kann style.',
          arrows: ['d7d5:b'],
        },
        {
          san: 'h3',
          why: 'Keep …Bg4 out before you develop the king\'s knight.',
          arrows: ['h3g4'],
          detail: 'h3 is Stockfish\'s choice (about +0.8). 4.Nf3 allows …d5 or …Bg4 and gives Black an easier game (about +0.55).',
        },
        {
          san: 'd5',
          why: 'Black strikes at e4 with the d-pawn, backed by the c6 pawn.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push past: the centre locks, and you gain space on the kingside.',
          arrows: ['e5f6', 'e5d6'],
          detail: 'e5 is much stronger than 5.Nf3 (Stockfish about +1.1 against +0.45). The g7 bishop now runs into your pawn chain.',
        },
      ],
      plan:
        'f4 backs up e5; then Nf3 and Bd3. If …f6 hits the chain, f4 holds it. Black also tries …h5 or …Nh6 and …Nf5. Stockfish about +1.1.',
    },
    {
      id: 'wmo-c6-d6',
      name: '3…c6 4.h3 d6 5.Nf3',
      group: '3…c6',
      story: 'Black plays …d6 after all. Nf3: with h3 in, …Bg4 is ruled out.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'c6', 'h3',
        {
          san: 'd6',
          why: 'Black chooses …d6: a Modern with …c6.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight: with h3 in, …Bg4 is ruled out.',
          arrows: ['f3d4'],
          detail: '5.f4 is a fraction stronger (Stockfish about +0.65 against +0.55).',
        },
      ],
      plan: 'Be2 and castle. Black usually plays …Nf6 and …O-O; a4 stops …b5. Stockfish about +0.55.',
    },

    // ─────────────────────────────── Other 3rd moves
    {
      id: 'wmo-b6-bb7',
      name: '3…b6 4.Nf3 Bb7 5.Be3',
      group: 'Other 3rd moves',
      story: 'Black puts both bishops on long diagonals. Nf3 and Be3 guard d4; keep the bishop off h6 while Black\'s knight is on g8.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'b6',
          why: 'Black prepares …Bb7, so that both bishops aim at your centre.',
          arrows: ['c8b7:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight and cover d4.',
          arrows: ['f3d4'],
        },
        {
          san: 'Bb7',
          why: 'Black puts the second bishop on the long diagonal, against e4.',
          arrows: ['b7e4:r'],
        },
        {
          san: 'Be3',
          why: 'Develop the bishop and protect d4.',
          arrows: ['e3d4'],
          detail: '5.Bd3 is natural but weaker (Stockfish about +0.95 against +1.1).',
        },
      ],
      plan:
        'Qd2 next, then castle. Keep the bishop off h6 while Black\'s knight is still on g8: after …Bxh6 the queen can\'t take back, because …Nxh6 would follow. Stockfish about +1.0.',
    },
    {
      id: 'wmo-nf6-ng8',
      name: '3…Nf6 4.e5 Ng8 5.Nf3',
      group: 'Other 3rd moves',
      story: 'Black develops the knight to f6 too early. e5 kicks it, and after …Ng8 Black has lost two moves.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'Nf6',
          why: 'Black develops the knight, but it can be kicked.',
        },
        {
          san: 'e5',
          why: 'Kick the knight: its only good square is back on g8.',
          arrows: ['e5f6:r'],
          detail:
            'e5 is much stronger than 4.Be3 (Stockfish about +1.65 against +0.7). On h5 the knight is trapped by g4, since its own bishop takes g7.',
        },
        {
          san: 'Ng8',
          why: 'The knight goes home: Black has lost two moves.',
        },
        {
          san: 'Nf3',
          why: 'Develop and support e5.',
          arrows: ['f3e5'],
          detail: '5.Bf4 is a little stronger (Stockfish about +1.65 against +1.4).',
        },
      ],
      plan:
        'Bf4 or Qe2, then castle; e5 cramps Black. Against …d6, keep e5 guarded rather than rushing Bc4: …dxe5 and the queens come off. Stockfish about +1.5.',
    },
    {
      id: 'wmo-nf6-nh5',
      name: '3…Nf6 4.e5 Nh5? 5.g4',
      group: 'Other 3rd moves',
      story: '…Nh5? leaves the knight with no way back: g4 traps it.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3', 'Nf6', 'e5',
        {
          san: 'Nh5',
          why: 'Black puts the knight on the rim, where it has no way back.',
        },
        {
          san: 'g4',
          why: 'Trap the knight: Black\'s own bishop takes g7, so it has no square.',
          arrows: ['g4h5:r'],
          detail:
            'The knight\'s other squares are covered too: g3 by your f- and h-pawns, f4 by the c1 bishop, and f6 by the e5 pawn. Black gets a pawn or two for it at most (Stockfish about +6).',
        },
      ],
      plan: 'Take the knight next move. Black usually plays …d6 for some counterplay: just take on h5 and develop. Stockfish about +6.',
    },
    {
      id: 'wmo-a6-b5',
      name: '3…a6 4.Nf3 b5 5.Bd3',
      group: 'Other 3rd moves',
      story: 'Black expands on the queenside. Nf3 and Bd3: e4 is solid when …Bb7 comes.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'a6',
          why: 'Black prepares …b5 and …Bb7.',
          arrows: ['b7b5:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop: …a6 does nothing for the centre.',
          arrows: ['f3d4'],
        },
        {
          san: 'b5',
          why: 'Black gains space on the queenside and prepares …Bb7.',
        },
        {
          san: 'Bd3',
          why: 'Develop and guard e4 before …Bb7 hits it.',
          arrows: ['d3e4'],
          detail: 'h4 is a fraction stronger (Stockfish about +1.1 against +0.9), but Bd3 develops and guards e4.',
        },
      ],
      plan: 'Castle, then e5 or a4: …Bb7 runs into a solid e4. Stockfish about +1.0.',
    },
    {
      id: 'wmo-3nc6',
      name: '3…Nc6 4.Nf3 d6 5.Be3',
      group: 'Other 3rd moves',
      story: 'Black hits d4 with the knight first. Nf3, and after …d6 it is the 4…Nc6 line: Be3.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'Nc6',
          why: 'Black hits d4 with the knight and the g7 bishop.',
          arrows: ['c6d4:r', 'g7d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 with the knight.',
          arrows: ['f3d4'],
          detail: '4.Be3 is a little stronger (Stockfish about +1.0 against +0.8). After …d6, Nf3 and Be3 come to the same thing.',
        },
        {
          san: 'd6',
          why: 'Black plays …d6: this is the 4…Nc6 line.',
        },
        'Be3',
      ],
      plan: 'This is the same position as 3…d6 4.Nf3 Nc6 5.Be3: against …Bg4, Bb5; against …e5, dxe5.',
    },
    {
      id: 'wmo-d5',
      name: '3…d5 4.exd5 Nf6 5.Bc4',
      group: 'Other 3rd moves',
      story: 'Black hits e4 with the d-pawn. Take it, and guard d5 with Bc4.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take the pawn: Black has to work to win it back.',
          detail: '4.e5 is about as good (Stockfish about +0.5 for both).',
        },
        {
          san: 'Nf6',
          why: 'Black hits d5 and plans to take back with the knight.',
          arrows: ['f6d5:r'],
        },
        {
          san: 'Bc4',
          why: 'Guard the d5 pawn with the bishop.',
          arrows: ['c4d5'],
          detail: 'Bc4 is Stockfish\'s choice (about +0.55).',
        },
      ],
      plan:
        'Nf3 and castle. Black usually castles or plays …Nbd7 and …Nb6 to win d5 back; Bb3 keeps the bishop safe. Stockfish about +0.5.',
    },
    {
      id: 'wmo-3e5',
      name: '3…e5 4.dxe5',
      group: 'Other 3rd moves',
      story: 'Black strikes at d4 with the e-pawn. Take it: winning it back costs Black time.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'e5',
          why: 'Black hits d4 with the e-pawn before playing …d6.',
          arrows: ['e5d4:r'],
        },
        {
          san: 'dxe5',
          why: 'Take on e5: winning the pawn back costs Black time.',
          detail: 'dxe5 is Stockfish\'s choice (about +1.75). After …Bxe5, Nf3 is much stronger than f4 (about +2.1 against +0.9), which allows …Bxc3+ bxc3 Qh4+.',
        },
      ],
      plan:
        'After …Bxe5, Nf3 hits the bishop and gains more time. Don\'t chase it with f4?: …Bxc3+ bxc3 Qh4+ gives Black counterplay. Stockfish about +1.8.',
    },
    {
      id: 'wmo-h6',
      name: '3…h6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black keeps your pieces off g5. Develop: …h6 does nothing for Black\'s development.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'h6',
          why: 'Black keeps your pieces off g5.',
        },
        {
          san: 'Nf3',
          why: 'Develop: …h6 does nothing for Black\'s development.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'Be3 and Qd2, then castle; …h6 is a wasted move. Stockfish about +1.0.',
    },
    {
      id: 'wmo-f6',
      name: '3…f6 4.Be3',
      group: 'Other 3rd moves',
      story: 'Black props up e5 in advance but loosens the king. Develop with Be3, and aim at the open a2–g8 diagonal.',
      moves: [
        'e4', 'g6', 'd4', 'Bg7', 'Nc3',
        {
          san: 'f6',
          why: 'Black prepares …e5 but weakens the king.',
        },
        {
          san: 'Be3',
          why: 'Develop the bishop and cover d4: …f6 has done nothing for Black\'s development.',
          arrows: ['e3d4'],
          detail:
            '4.h4 is a fraction stronger (Stockfish about +2.2 against +2.1). 4.Nf3 is the club favourite but weaker (about +1.8). …f6 has weakened e6 and opened the a2–g8 diagonal.',
        },
      ],
      plan: 'Qd2 and h4 follow, or Bc4 at the a2–g8 diagonal that …f6 has opened. Black is behind in development and the king is loose. Stockfish about +2.1.',
    },

    // ─────────────────────────────── 2nd moves
    {
      id: 'wmo-2d6',
      name: '2…d6 3.Nc3 Bg7 4.Nf3',
      group: 'Other 2nd moves',
      story: 'Black plays …d6 before …Bg7. Nc3 and Nf3: this is the main line by another move order.',
      moves: [
        'e4', 'g6', 'd4',
        {
          san: 'd6',
          why: 'Black plays …d6 before …Bg7.',
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4: Black can still go into a Pirc with …Nf6.',
          arrows: ['c3e4'],
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on g7.',
        },
        'Nf3',
      ],
      plan: 'This is the same position as 2…Bg7 3.Nc3 d6 4.Nf3.',
    },
    {
      id: 'wmo-2nf6-nh5',
      name: '2…Nf6 3.e5 Nh5 4.Be2',
      group: 'Other 2nd moves',
      story: 'Black develops the knight before …Bg7. e5 kicks it, and Be2 hits it on h5.',
      moves: [
        'e4', 'g6', 'd4',
        {
          san: 'Nf6',
          why: 'Black develops the knight before …Bg7.',
        },
        {
          san: 'e5',
          why: 'Push e5 and drive the knight away.',
          arrows: ['e5f6:r'],
          detail: 'e5 is Stockfish\'s choice (about +1.3).',
        },
        {
          san: 'Nh5',
          why: 'Black puts the knight on h5; with g7 still free, it can go back there.',
        },
        {
          san: 'Be2',
          why: 'Hit the knight: it must go back to g7, or allow Bxh5.',
          arrows: ['e2h5:r'],
          detail: '4.Nf3 is a fraction stronger (Stockfish about +1.2 against +1.0).',
        },
      ],
      plan: 'After …d6, f4 and Nf3 support e5, and the h5 knight stays offside. If …Ng7, Black has lost time. Stockfish about +0.9.',
    },
    {
      id: 'wmo-2nf6-nd5',
      name: '2…Nf6 3.e5 Nd5 4.c4 Nb6 5.c5',
      group: 'Other 2nd moves',
      story: 'Black centralises the knight, Alekhine-style. Chase it with c4 and c5, gaining space with every move.',
      moves: [
        'e4', 'g6', 'd4', 'Nf6', 'e5',
        {
          san: 'Nd5',
          why: 'Black centralises the knight, Alekhine-style.',
        },
        {
          san: 'c4',
          why: 'Kick the knight again.',
          arrows: ['c4d5:r'],
          detail: 'c4 is Stockfish\'s choice (about +1.4).',
        },
        {
          san: 'Nb6',
          why: 'The knight drops back to b6.',
        },
        {
          san: 'c5',
          why: 'Chase it once more: d5 is its only good square.',
          arrows: ['c5b6:r'],
          detail: 'c5 is much stronger than 5.Nf3 (Stockfish about +1.45 against +0.6).',
        },
      ],
      plan:
        'After …Nd5, Bc4 hits the knight again; then Nf3 and castle. Black\'s knight has made four moves, and you have space everywhere. Stockfish about +1.5.',
    },
    {
      id: 'wmo-2c6',
      name: '2…c6 3.Nc3 Bg7 4.h3',
      group: 'Other 2nd moves',
      story: 'Black plays …c6 before …Bg7. Nc3, and after …Bg7 it is the 3…c6 line: h3.',
      moves: [
        'e4', 'g6', 'd4',
        {
          san: 'c6',
          why: 'Black keeps …d5 or …d6 open and delays …Bg7.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight and cover d5 and e4.',
          arrows: ['c3d5', 'c3e4'],
        },
        {
          san: 'Bg7',
          why: 'Black fianchettoes: this is the 3…c6 line.',
        },
        'h3',
      ],
      plan: 'This is the same position as 2…Bg7 3.Nc3 c6 4.h3: against …d5, e5; against …d6, Nf3.',
    },
    {
      id: 'wmo-2e6',
      name: '2…e6 3.Nc3 Bg7 4.h4',
      group: 'Other 2nd moves',
      story: 'Black chooses a French-like set-up. Nc3, and after …Bg7, h4: this is the 3…e6 line, and your French repertoire\'s 2…g6 line.',
      moves: [
        'e4', 'g6', 'd4',
        {
          san: 'e6',
          why: 'Black chooses a French-like set-up with …g6.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight and keep e4 guarded.',
          arrows: ['c3e4'],
          detail: 'This position also comes from 1.e4 e6 2.d4 g6, and your French repertoire plays Nc3 too.',
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on the long diagonal, aimed at d4.',
          arrows: ['g7d4:r'],
        },
        'h4',
      ],
      plan: 'This is the same position as 2…Bg7 3.Nc3 e6 4.h4: h5 is next.',
    },
    {
      id: 'wmo-2d5',
      name: '2…d5 3.exd5 Qxd5 4.Nc3',
      group: 'Other 2nd moves',
      story: 'Black hits e4 at once, Scandinavian-style. Take, and hit the queen with Nc3.',
      moves: [
        'e4', 'g6', 'd4',
        {
          san: 'd5',
          why: 'Black hits e4 at once, Scandinavian-style.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take the pawn: if the queen takes back, Nc3 hits it.',
          detail: '3.e5 is a little weaker (Stockfish about +0.65 against +0.75).',
        },
        {
          san: 'Qxd5',
          why: 'Black takes back with the queen.',
        },
        {
          san: 'Nc3',
          why: 'Hit the queen, as in your Scandinavian repertoire.',
          arrows: ['c3d5:r'],
          detail: 'Nc3 is Stockfish\'s choice (about +0.75).',
        },
      ],
      plan:
        'After …Qd8, develop with Nf3, Bf4 or Be3, and Qd2: Black has spent two moves on the queen and is behind in development. After …Qa5, Bd2 and Bc4, as in your Scandinavian repertoire. Stockfish about +0.8.',
    },
    {
      id: 'wmo-2b6',
      name: '2…b6 3.Nf3 Bb7 4.Nc3',
      group: 'Other 2nd moves',
      story: 'Black prepares …Bb7 against e4. Nf3 and Nc3; after …Bg7 it is the 3…b6 line.',
      moves: [
        'e4', 'g6', 'd4',
        {
          san: 'b6',
          why: 'Black prepares …Bb7 against e4.',
          arrows: ['c8b7:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4 first.',
          arrows: ['f3d4'],
          detail: '3.Nc3 is just as good (Stockfish about +1.25 for both).',
        },
        {
          san: 'Bb7',
          why: 'Black puts the bishop on b7, aimed at e4.',
          arrows: ['b7e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 with the knight.',
          arrows: ['c3e4'],
          detail: 'Nc3 is Stockfish\'s choice (about +1.2).',
        },
      ],
      plan: 'After …Bg7, Be3: this is 3…b6 4.Nf3 Bb7 5.Be3. Stockfish about +1.2.',
    },
    {
      id: 'wmo-2c5',
      name: '2…c5 3.dxc5',
      group: 'Other 2nd moves',
      story: 'Black strikes at d4 before …Bg7. Take the pawn, as against 3…c5.',
      moves: [
        'e4', 'g6', 'd4',
        {
          san: 'c5',
          why: 'Black strikes at d4 before …Bg7.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take the pawn, as against 3…c5.',
          detail: 'dxc5 is Stockfish\'s choice (about +0.95).',
        },
      ],
      plan:
        'After …Bg7, Nc3 gives the 3…c5 line. After …Qa5+, block with Nc3: …Bg7 Bd2 is then the 3…c5 line, 4…Qa5 5.Bd2. Stockfish about +1.0.',
    },
  ],
};
