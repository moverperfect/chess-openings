import type { Repertoire } from './types';
import { blackE5GambitsMeta } from './black-e5-gambits.meta';

export const blackE5GambitsRepertoire: Repertoire = {
  ...blackE5GambitsMeta,
  intro:
    'Against the King\'s Gambit, the Centre Game and the Danish, take the pawn and develop. ' +
    'In the King\'s Gambit, 2…exf4 and then …Nf6 hits e4 at once, whether White plays 3.Nf3 or 3.Bc4. Against 2.d4, take on d4 and develop with a gain of time on White\'s queen, or take the Danish pawns and give one back with …d5. ' +
    'The extra pawn is a bonus, not a duty: give it back when that frees your pieces, and watch for checks on h4 and b4 against White\'s loosened king.',
  principles: [
    {
      title: 'Take, then develop',
      body: 'Accept the King\'s Gambit with 2…exf4 and the Danish with …dxc3 and …cxb2. Then bring your pieces out at once: …Nf6, …d5, …Bd6 or …Bb4+. Don\'t spend moves clinging to the extra pawn.',
    },
    {
      title: 'Hit e4 with …Nf6',
      body: 'After 3.Nf3 or 3.Bc4 in the King\'s Gambit, …Nf6 attacks e4, which nothing guards. If White pushes e5 with a knight on f3, your knight goes to h5, where it guards f4, and …d5 follows. With White\'s bishop on c4, hit it with …d5 first.',
    },
    {
      title: 'Give a pawn back with …d5',
      body: 'In the Danish, 5…d5 returns a pawn to blunt the c4 bishop and free your pieces. After 6.Bxd5 Nf6 7.Bxf7+ Kxf7 8.Qxd8 Bb4+ 9.Qd2 Bxd2+ the queens are gone and the endgame is level. In the King\'s Gambit, …d5 opens your c8 bishop and keeps White\'s bishop off c4.',
    },
    {
      title: 'Watch the e1–h4 diagonal',
      body: 'Once White\'s f-pawn has left f2, look for …Qh4+ whenever no knight on f3 or pawn on g3 covers h4. Against 3.d4, 3.Nc3 or 3.Qf3 that check is strong. When White plays Nxg5 and Bxh5 against your knight, …Qh4+ usually sends the king to f1, and White can no longer castle.',
    },
    {
      title: 'Gain time on White\'s queen',
      body: 'In the Centre Game, 3…Nc6 hits the queen at once. Wherever it goes, develop with …Nf6 and …Bb4 or …Bc5, castle and put a rook on e8 against e4. 4.Qc3?? walks into …Bb4, which pins the queen to the king.',
    },
  ],
  lines: [
    // ─────────────────────────────── King's Gambit 3.Nf3 Nf6 4.e5 Nh5
    {
      id: 'kg-e5-d4-bd3',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.d4 d5 6.Bd3 Nc6',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'White kicks your knight to h5, where it guards f4. Fix the centre with …d5, then develop with …Nc6 against White\'s d4 pawn.',
      moves: [
        ...blackE5GambitsMeta.trunk,
        {
          san: 'f4',
          why: 'The King\'s Gambit: White offers a pawn to pull your e-pawn away from the centre and open the f-file.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'exf4',
          why: 'Take the pawn. With White\'s f-pawn gone, …Qh4+ is now a check White has to watch for.',
          arrows: ['e5f4', 'd8h4:b'],
          detail:
            'Declining with 2…d5 or 2…Bc5 is playable, but 2…exf4 is Stockfish\'s choice and the most common move at every level. White gets the centre for the pawn; you get quick development.',
        },
        {
          san: 'Nf3',
          why: 'White develops and covers h4, so …Qh4+ is off.',
          arrows: ['f3h4'],
        },
        {
          san: 'Nf6',
          why: 'Develop with an attack on e4, which no white piece guards.',
          arrows: ['f6e4:r'],
          detail:
            'This is the Schallopp Defence. 3…g5, holding on to f4, is a shade stronger for Stockfish, but it leads to sharp play where one slip is fatal. After 3…Nf6, White has to look after e4 before playing d4, and your pieces come out naturally.',
        },
        {
          san: 'e5',
          why: 'White pushes the pawn, gaining time on your knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nh5',
          why: 'Go to h5, where the knight guards the f4 pawn.',
          arrows: ['h5f4'],
          detail: 'The knight sits on the rim, but it holds f4 and can come back via f6 or g7 later. No other square is good.',
          avoid: [
            {
              san: 'Nd5',
              why: '4…Nd5? is popular at club level, but after 5.Nc3 Nxc3 6.dxc3 White wins back f4 with the easier game (Stockfish about +0.5).',
            },
            {
              san: 'Ng4',
              why: '4…Ng4? 5.h3 sends the knight to h6, and White wins back the f4 pawn (about +0.6).',
            },
          ],
        },
        {
          san: 'd4',
          why: 'White builds a centre and opens the c1 bishop\'s line to f4.',
          arrows: ['c1f4:r'],
        },
        {
          san: 'd5',
          why: 'Hold the centre and open your c8 bishop; White\'s f1 bishop can no longer use c4.',
          arrows: ['d5c4', 'c8g4:b'],
          detail: 'Stockfish\'s first choice. If White takes en passant with exd6, your f8 bishop recaptures and comes into play.',
        },
        {
          san: 'Bd3',
          why: 'White aims the bishop at h7 and gets ready to castle.',
          arrows: ['d3h7'],
        },
        {
          san: 'Nc6',
          why: 'Develop and put pressure on d4.',
          arrows: ['c6d4:r'],
          detail: '6…g5 holds f4 more firmly and is a little stronger, but …Nc6 develops a piece and keeps your options open.',
        },
      ],
      plan: 'White usually castles or plays c3. Then …g5 holds f4 and keeps the f3 knight off g5 and h4, and the h5 knight can drop back to g7 if it is chased. Develop with …Bg4 or …Be6. Stockfish about −1.4: clearly better for you.',
    },
    {
      id: 'kg-e5-d4-c4',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.d4 d5 6.c4 g5',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'White hits your d5 pawn with c4. Here you need …g5: it holds the f4 pawn, so White\'s c1 bishop can\'t win it back.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5', 'd4', 'd5',
        {
          san: 'c4',
          why: 'White attacks d5 to break up your centre.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'g5',
          why: 'Guard f4 with a pawn, so White\'s c1 bishop can\'t take it back.',
          arrows: ['g5f4'],
          detail:
            'This is one of the few places where you need …g5: quieter moves such as 6…c6 are about 0.4 worse. The knight can go back to g7 if it is attacked.',
        },
      ],
      plan: 'Against cxd5 or Nc3, push …g4 to hit the f3 knight. Against 7.g4, drop the knight back to g7. Stockfish about −0.5 after 7.g4 Ng7, White\'s best try.',
    },
    {
      id: 'kg-e5-d4-exd6',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.d4 d5 6.exd6 Bxd6',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'White takes en passant on d6. Recapture with the bishop: it develops and guards f4, and you are a pawn up.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5', 'd4', 'd5',
        {
          san: 'exd6',
          why: 'White takes en passant and opens the e-file.',
        },
        {
          san: 'Bxd6',
          why: 'Recapture with the bishop, which develops and guards f4.',
          arrows: ['d6f4'],
        },
      ],
      plan: 'Castle, then …Bg4 and …Nd7; the h5 knight can come back via f6 when it is safe. If Qe2+, block with …Qe7. You are a pawn up: Stockfish about −0.8.',
    },
    {
      id: 'kg-e5-d4-be2',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.d4 d5 6.Be2 g5',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'White develops the bishop behind the f3 knight, eyeing your h5 knight. …g5 guards f4 and keeps the f3 knight off g5 and h4.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5', 'd4', 'd5',
        {
          san: 'Be2',
          why: 'White gets ready to castle; once the f3 knight moves, the bishop hits your h5 knight.',
        },
        {
          san: 'g5',
          why: 'Guard f4 with a pawn and take g5 and h4 away from the f3 knight.',
          arrows: ['g5f4', 'g5h4'],
          detail: 'Nothing else keeps your edge: …g5 is about 0.9 better than any other move.',
          avoid: [
            {
              san: 'Bg4',
              why: '6…Bg4? looks natural, but once the f3 knight moves, the e2 bishop hits your g4 bishop with the h5 knight behind it. Stockfish rates it about a pawn worse than …g5.',
            },
          ],
        },
      ],
      plan: 'After O-O, …Rg8 guards the g5 pawn, then …Nc6 and …Ng7. If Nxg5, take back with the queen, and after Bxh5, check on h4: White\'s best is Kf1, giving up castling. Stockfish about −0.9.',
    },
    {
      id: 'kg-e5-bc4-oo',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.Bc4 d5 6.exd6 Bxd6 7.O-O O-O',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'White develops the bishop to c4. …d5 hits it at once; after the en passant capture your bishop comes to d6 and guards f4. Castle, and you are a pawn up.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5',
        {
          san: 'Bc4',
          why: 'White develops the bishop towards f7 and gets ready to castle.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'd5',
          why: 'Attack the bishop with a pawn, gaining time.',
          arrows: ['d5c4:r'],
          detail: 'Stockfish\'s choice and the most common club move. 6.Bxd5? just loses a piece to …Qxd5.',
        },
        {
          san: 'exd6',
          why: 'White takes en passant rather than let the bishop be chased.',
        },
        {
          san: 'Bxd6',
          why: 'Recapture with the bishop: it develops and guards the f4 pawn.',
          arrows: ['d6f4'],
        },
        {
          san: 'O-O',
          why: 'White castles, hoping to open the f-file later.',
        },
        {
          san: 'O-O',
          why: 'Castle too: your king is safe and f7 has a second defender in the f8 rook.',
          arrows: ['f8f7'],
        },
      ],
      plan: 'White usually plays d4. Then …Bg4 pins the f3 knight to the queen, and …Nd7 with …Nhf6 brings the h5 knight back to the centre. You are a pawn up: Stockfish about −1.7.',
    },
    {
      id: 'kg-e5-bc4-d4',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.Bc4 d5 6.exd6 Bxd6 7.d4 O-O',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'White builds the centre with d4 before castling. Castle anyway: your bishop guards f4 and White\'s king is still in the middle.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5', 'Bc4', 'd5', 'exd6', 'Bxd6',
        {
          san: 'd4',
          why: 'White takes the centre and opens the c1 bishop\'s path to f4.',
          arrows: ['c1f4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe before the centre opens, and the f8 rook guards f7.',
        },
      ],
      plan: 'If White castles, it is the 7.O-O O-O 8.d4 position: …Bg4 and …Nd7. If White plays Nc3 instead, …Re8+ catches the king in the centre. Stockfish about −1.8.',
    },
    {
      id: 'kg-e5-bc4-bb3',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.Bc4 d5 6.Bb3 Be6',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'The bishop drops back to b3 and keeps the e5 pawn. Develop with …Be6, guarding d5; White\'s bishop bites on your d5 pawn.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5', 'Bc4', 'd5',
        {
          san: 'Bb3',
          why: 'The bishop steps back, keeping the e5 pawn and the a2–g8 diagonal.',
        },
        {
          san: 'Be6',
          why: 'Develop the bishop and guard d5 a second time.',
          arrows: ['e6d5'],
        },
      ],
      plan: 'Against d4, …c6 makes d5 rock-solid and …g5 guards f4; against O-O, …Nc6 or …g5 at once. The h5 knight can drop back to g7. You are a pawn up, and the b3 bishop bites on your d5 pawn. Stockfish about −2.0.',
    },
    {
      id: 'kg-e5-be2',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.Be2 g5',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'White plays Be2 before d4. …g5 guards f4 and keeps the f3 knight off g5 and h4; if Nxg5, take back with the queen.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5',
        {
          san: 'Be2',
          why: 'White gets ready to castle and lines the bishop up behind the f3 knight.',
        },
        {
          san: 'g5',
          why: 'Guard f4 with a pawn and keep the f3 knight off g5 and h4.',
          arrows: ['g5f4', 'g5h4'],
          detail: 'Quieter moves such as 5…d6 are about 0.5 worse. If 6.Nxg5, take it: after 6…Qxg5 7.Bxh5, …Qxg2 hits the h1 rook, and after 8.Qf3 you swap queens and stay better.',
        },
      ],
      plan: 'After O-O, …d6 hits e5 and opens your c8 bishop, and …h6 later guards g5. Against d4, …d5. Stockfish about −0.7.',
    },
    {
      id: 'kg-e5-qe2',
      name: '3.Nf3 Nf6 4.e5 Nh5 5.Qe2 Be7',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.e5 Nh5',
      story: 'White backs up the e5 pawn with the queen. Develop with …Be7 and castle.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5',
        {
          san: 'Qe2',
          why: 'White supports the e5 pawn with the queen.',
          arrows: ['e2e5'],
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle.',
        },
      ],
      plan: 'Castle, then …d6 to challenge e5. If White pushes g4 against the h5 knight, take en passant with …fxg3. Stockfish about −0.7.',
    },

    // ─────────────────────────────── King's Gambit 3.Nf3 Nf6 4.Nc3 d5
    {
      id: 'kg-nc3-e5-bb5-bxc6',
      name: '3.Nf3 Nf6 4.Nc3 d5 5.e5 Nh5 6.d4 Nc6 7.Bb5 a6 8.Bxc6+ bxc6',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Nc3 d5',
      story: 'White guards e4 with the knight, so hit it again with …d5. After e5 the knight goes to h5; against the pin with Bb5, ask the bishop with …a6 and take back towards the centre.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6',
        {
          san: 'Nc3',
          why: 'White guards e4 with the queen\'s knight.',
          arrows: ['c3e4'],
        },
        {
          san: 'd5',
          why: 'Hit e4 a second time, while White\'s king is still in the centre.',
          arrows: ['d5e4:r', 'f6e4:r'],
          detail: 'Stockfish\'s choice by a distance. If 5.exd5, take back with the knight; if 5.e5, the knight goes to h5 as usual.',
          avoid: [
            {
              san: 'Bb4',
              why: '4…Bb4, the most common club move, runs into 5.e5 Nh5 6.Nd5, hitting the b4 bishop and the f4 pawn (Stockfish about +0.3, against −0.4 after …d5).',
            },
          ],
        },
        {
          san: 'e5',
          why: 'White pushes past, kicking the knight again.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nh5',
          why: 'Back to h5, where the knight guards f4.',
          arrows: ['h5f4'],
          avoid: [
            {
              san: 'Ne4',
              why: '5…Ne4, the most common club move, lets 6.Qe2 hit the knight again. Stockfish rates it about 0.7 worse than …Nh5.',
            },
          ],
        },
        {
          san: 'd4',
          why: 'White builds the centre and frees the c1 bishop to hit f4.',
          arrows: ['c1f4:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop and hit d4.',
          arrows: ['c6d4:r'],
          detail: 'Stockfish\'s choice. Against Bb5, ask the bishop with …a6; against Be2, …g5 holds f4.',
        },
        {
          san: 'Bb5',
          why: 'White pins your knight to the king.',
          arrows: ['b5c6:r'],
        },
        {
          san: 'a6',
          why: 'Ask the bishop at once: take the knight or step back.',
          arrows: ['a6b5:r'],
        },
        {
          san: 'Bxc6+',
          why: 'White gives up the bishop for your knight.',
        },
        {
          san: 'bxc6',
          why: 'Take back towards the centre: the c6 pawn props up d5.',
          arrows: ['c6d5'],
        },
      ],
      plan: 'White usually castles. Then …g5 holds f4 and keeps the f3 knight off h4, and the h5 knight can drop back to g7. You have the two bishops and a pawn more: Stockfish about −1.3.',
    },
    {
      id: 'kg-nc3-e5-bb5-ba4',
      name: '3.Nf3 Nf6 4.Nc3 d5 5.e5 Nh5 6.d4 Nc6 7.Bb5 a6 8.Ba4 Be6',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Nc3 d5',
      story: 'After …a6 the bishop keeps the pin from a4. Develop with …Be6, guarding d5; …b5 can break the pin whenever you like.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Nc3', 'd5', 'e5', 'Nh5', 'd4', 'Nc6', 'Bb5', 'a6',
        {
          san: 'Ba4',
          why: 'The bishop keeps the pin from further away.',
          arrows: ['a4c6:r'],
        },
        {
          san: 'Be6',
          why: 'Develop and guard d5; …b5 can break the pin later.',
          arrows: ['e6d5'],
        },
      ],
      plan: 'After O-O, …g5 holds f4; then …Ng7 and …Qd7. …b5 breaks the pin whenever you need it. Stockfish about −1.4.',
    },
    {
      id: 'kg-nc3-e5-be2',
      name: '3.Nf3 Nf6 4.Nc3 d5 5.e5 Nh5 6.d4 Nc6 7.Be2 g5',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Nc3 d5',
      story: 'White plays Be2, ready to hit your h5 knight once the f3 knight moves. …g5 holds f4; if Nxg5, take back with the queen and check on h4 after Bxh5.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Nc3', 'd5', 'e5', 'Nh5', 'd4', 'Nc6',
        {
          san: 'Be2',
          why: 'White gets ready to castle and to hit your h5 knight once the f3 knight moves.',
        },
        {
          san: 'g5',
          why: 'Hold the f4 pawn and keep the f3 knight off g5 and h4.',
          arrows: ['g5f4', 'g5h4'],
          detail: 'This is the only good move. If 8.Nxg5 Qxg5 9.Bxh5, check on h4: after 10.Kf1 Be6 White has given up castling, and you are better.',
        },
      ],
      plan: 'After O-O, …h6 or …Rg8 guards g5, then …Ng7 and …Be6. Stockfish about −1.1.',
    },
    {
      id: 'kg-nc3-e5-bd3',
      name: '3.Nf3 Nf6 4.Nc3 d5 5.e5 Nh5 6.d4 Nc6 7.Bd3 g5',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Nc3 d5',
      story: 'White puts the bishop on d3. Hold f4 with …g5, as against 7.Be2, then develop with …Bg4 and bring the knight back to g7.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Nc3', 'd5', 'e5', 'Nh5', 'd4', 'Nc6',
        {
          san: 'Bd3',
          why: 'White develops the bishop and gets ready to castle.',
        },
        {
          san: 'g5',
          why: 'Support f4 with the g-pawn; the f3 knight can no longer use g5 or h4.',
          arrows: ['g5f4', 'g5h4'],
          detail: 'Quieter moves such as 7…Be6 are about 0.3 worse.',
        },
      ],
      plan: 'After O-O, develop with …Bg4; …h6 guards g5, and the knight can drop back to g7. Stockfish about −1.6.',
    },
    {
      id: 'kg-nc3-exd5-bc4',
      name: '3.Nf3 Nf6 4.Nc3 d5 5.exd5 Nxd5 6.Bc4 Nxc3 7.bxc3 Qe7+',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Nc3 d5',
      story: 'White takes on d5 and hits your knight with the bishop. Swap knights, then check on the e-file so White can\'t castle at once.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Nc3', 'd5',
        {
          san: 'exd5',
          why: 'White swaps in the centre and opens the e-file.',
        },
        {
          san: 'Nxd5',
          why: 'Take back with the knight: it guards f4 and hits the c3 knight.',
          arrows: ['d5f4', 'd5c3:r'],
        },
        {
          san: 'Bc4',
          why: 'White develops and attacks your d5 knight.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nxc3',
          why: 'Swap knights, so the bishop has nothing to hit on d5.',
          arrows: ['d5c3'],
        },
        {
          san: 'bxc3',
          why: 'White takes back towards the centre.',
        },
        {
          san: 'Qe7+',
          why: 'Check down the open e-file, so White can\'t castle yet.',
          arrows: ['e7e1:r'],
          detail: '8.Kf2? is a common slip: 8…Qc5+ forks the king and the c4 bishop and wins it.',
        },
      ],
      plan: 'Against Be2, develop with …Bg4 and …Nd7 and castle long. Against Qe2, swap queens and develop with …Bd6 and castling: you are a pawn up in the endgame. Stockfish about −0.6.',
    },
    {
      id: 'kg-nc3-exd5-nxd5',
      name: '3.Nf3 Nf6 4.Nc3 d5 5.exd5 Nxd5 6.Nxd5 Qxd5 7.d4 Be7',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Nc3 d5',
      story: 'White swaps knights on d5. Your queen takes back in the centre; develop with …Be7, and if Bxf4?, …Qe4+ wins the bishop.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Nc3', 'd5', 'exd5', 'Nxd5',
        {
          san: 'Nxd5',
          why: 'White swaps knights, bringing your queen out.',
        },
        {
          san: 'Qxd5',
          why: 'Recapture with the queen: it stands in the centre, and White\'s c3 knight is no longer there to hit it.',
        },
        {
          san: 'd4',
          why: 'White occupies the centre, and the c1 bishop now eyes f4.',
          arrows: ['c1f4:r'],
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle; the bishop also eyes h4.',
          arrows: ['e7h4:b'],
          detail: 'Watch for 8.Bxf4?, the most common club move: 8…Qe4+ forks king and bishop and wins a piece.',
        },
      ],
      plan: 'If Bxf4?, …Qe4+ wins the bishop. Against c4, step back with …Qd6; against Bd3, …g5 holds f4; against Be2, …Nc6 and …Bg4, then castle long. Stockfish about −0.7.',
    },
    {
      id: 'kg-nc3-exd5-d4',
      name: '3.Nf3 Nf6 4.Nc3 d5 5.exd5 Nxd5 6.d4 Bb4 7.Bd2 Bxc3 8.bxc3 O-O',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Nc3 d5',
      story: 'White plays d4 before dealing with your d5 knight. Pin the c3 knight with …Bb4, swap on c3 and castle.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Nc3', 'd5', 'exd5', 'Nxd5',
        {
          san: 'd4',
          why: 'White takes the centre and frees the c1 bishop.',
          arrows: ['c1f4:r'],
        },
        {
          san: 'Bb4',
          why: 'Pin the c3 knight, the only piece hitting your d5 knight.',
          arrows: ['b4c3:r'],
          avoid: [
            {
              san: 'Nxc3',
              why: '6…Nxc3? lets White take back towards the centre, and Qe2+ will be awkward for you: Stockfish rates it about 1.2 worse than …Bb4.',
            },
          ],
        },
        {
          san: 'Bd2',
          why: 'White blocks the diagonal, so the c3 knight is free to move again.',
        },
        {
          san: 'Bxc3',
          why: 'Swap on c3, so your d5 knight stays where it is.',
          arrows: ['b4c3'],
        },
        {
          san: 'bxc3',
          why: 'White takes back with the pawn.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe and the rook can come to e8.',
        },
      ],
      plan: '…Re8 and …Bg4, then …Nc6. If White develops with Bc4 or Bd3 before castling, …Re8+ catches the king in the centre. You are a pawn up: Stockfish about −1.5.',
    },

    // ─────────────────────────────── King's Gambit 3.Nf3 Nf6: White's other 4th moves
    {
      id: 'kg-bc4-oo',
      name: '3.Nf3 Nf6 4.Bc4 Nxe4 5.O-O d5 6.Bb3 Be6',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Bc4, 4.d3, 4.d4',
      story: 'White develops the bishop and leaves e4 hanging. Take it, then …d5 hits the bishop and props up your knight. You are two pawns up.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6',
        {
          san: 'Bc4',
          why: 'White develops towards f7 and leaves e4 to its fate.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nxe4',
          why: 'Take the second pawn: the knight is strong in the centre, and …d5 is coming.',
          arrows: ['f6e4'],
          detail: '4…Nxe4 is Stockfish\'s choice by a distance. If 5.Bxf7+ Kxf7 6.Ne5+, put the king on g8: you are a piece and a pawn up.',
        },
        {
          san: 'O-O',
          why: 'White castles and hopes to open the f-file.',
        },
        {
          san: 'd5',
          why: 'Hit the bishop and support the e4 knight.',
          arrows: ['d5c4:r', 'd5e4'],
          detail: 'Stockfish\'s choice by a distance: the bishop has to move, and your knight is secure on e4.',
          avoid: [
            {
              san: 'Bc5+',
              why: '5…Bc5+? 6.d4 hits the bishop with a gain of time, and White\'s attack gets going: Stockfish rates it about level, against −2.4 after …d5.',
            },
          ],
        },
        {
          san: 'Bb3',
          why: 'The bishop drops back, keeping the a2–g8 diagonal.',
        },
        {
          san: 'Be6',
          why: 'Develop and guard d5 a second time.',
          arrows: ['e6d5'],
        },
      ],
      plan: 'Against d3, check first with …Bc5+; after d4 the bishop goes back to d6. Against d4, …Bd6 at once; against Re1, …Nc5 swaps off the b3 bishop. You are two pawns up: Stockfish about −2.4.',
    },
    {
      id: 'kg-bc4-d3',
      name: '3.Nf3 Nf6 4.Bc4 Nxe4 5.d3 Nf6',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Bc4, 4.d3, 4.d4',
      story: 'White kicks the e4 knight with d3. Drop it back to f6: you are two pawns up, and …d5 comes next.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Bc4', 'Nxe4',
        {
          san: 'd3',
          why: 'White attacks the e4 knight with a pawn.',
          arrows: ['d3e4:r'],
        },
        {
          san: 'Nf6',
          why: 'Retreat to f6, where the knight is safe and guards your king.',
        },
      ],
      plan: 'Next …d5 hits the bishop; then …Bd6 and castle. Even after Bxf4 you are a pawn up: Stockfish about −1.9.',
    },
    {
      id: 'kg-bc4-qe2',
      name: '3.Nf3 Nf6 4.Bc4 Nxe4 5.Qe2 Qe7',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Bc4, 4.d3, 4.d4',
      story: 'White attacks the e4 knight, which is pinned to your king. Guard it with …Qe7; if the queens come off, you are two pawns up in the endgame.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Bc4', 'Nxe4',
        {
          san: 'Qe2',
          why: 'White attacks the e4 knight, which is pinned to your king.',
          arrows: ['e2e4:r'],
        },
        {
          san: 'Qe7',
          why: 'Guard the knight and block the e-file.',
          arrows: ['e7e4'],
        },
      ],
      plan: 'If d3, drop the knight back to f6 and offer to swap queens. Against O-O, …c6 and …d5 hold the knight. You are two pawns up: Stockfish about −1.1.',
    },
    {
      id: 'kg-bc4-bxf7',
      name: '3.Nf3 Nf6 4.Bc4 Nxe4 5.Bxf7+ Kxf7 6.Ne5+ Kg8',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Bc4, 4.d3, 4.d4',
      story: 'White gives up the bishop on f7 and checks with the knight. Tuck your king away on g8: you are a piece and a pawn up.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'Bc4', 'Nxe4',
        {
          san: 'Bxf7+',
          why: 'White gives up the bishop for a pawn to drag your king out.',
        },
        {
          san: 'Kxf7',
          why: 'Take the bishop: you are now a piece up.',
        },
        {
          san: 'Ne5+',
          why: 'White checks with the knight, hoping for Qh5+ or Qf3+ next.',
        },
        {
          san: 'Kg8',
          why: 'Tuck the king away on g8, out of reach of the checks.',
          avoid: [
            {
              san: 'Ke8',
              why: '6…Ke8? lets 7.Qh5+ g6 8.Nxg6 in, and Stockfish rates it about five pawns worse than …Kg8.',
            },
          ],
        },
      ],
      plan: 'Develop with …Nc6 and …d6. If Qh5, Qf7 would be mate: block with …g6 or guard f7 with …Qe7. You are a piece and a pawn up: Stockfish about −6.5.',
    },
    {
      id: 'kg-d3',
      name: '3.Nf3 Nf6 4.d3 d5 5.e5 Nh5',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Bc4, 4.d3, 4.d4',
      story: 'White guards e4 with d3. Strike at it with …d5; after e5, the knight goes to h5 to guard f4.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6',
        {
          san: 'd3',
          why: 'White guards e4 with a pawn and opens the c1 bishop\'s line to f4.',
          arrows: ['d3e4', 'c1f4:r'],
        },
        {
          san: 'd5',
          why: 'Hit back in the centre: the pawn attacks e4 and opens your c8 bishop.',
          arrows: ['d5e4:r'],
          detail: 'Stockfish\'s choice. If 5.exd5, take back with the knight; if 5.Bxf4, …Nc6 develops and keeps up the pressure on e4.',
        },
        {
          san: 'e5',
          why: 'White pushes past and kicks the knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nh5',
          why: 'To h5 again, guarding f4.',
          arrows: ['h5f4'],
          avoid: [
            {
              san: 'Ng4',
              why: '5…Ng4? leaves f4 unguarded: 6.Bxf4 wins the pawn back at once, and the game is level.',
            },
            {
              san: 'Nfd7',
              why: '5…Nfd7? doesn\'t guard f4 either: 6.d4 and Bxf4 win the pawn back, and the game is level.',
            },
          ],
        },
      ],
      plan: 'Next …g5 holds f4, and the knight can drop back to g7 if it is chased. Then develop with …Nc6. Stockfish about −2.2.',
    },
    {
      id: 'kg-d4',
      name: '3.Nf3 Nf6 4.d4 Nxe4 5.Bxf4 d5',
      group: 'King\'s Gambit 3.Nf3 Nf6: 4.Bc4, 4.d3, 4.d4',
      story: 'White builds a centre with d4 and gives up e4. Take it; after Bxf4, prop up the knight with …d5. You are still a pawn up.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6',
        {
          san: 'd4',
          why: 'White builds a centre and leaves e4 unguarded.',
        },
        {
          san: 'Nxe4',
          why: 'Take the e4 pawn: you are two pawns up for now.',
          arrows: ['f6e4'],
          detail: '4…d5 is about as good. After 4…Nxe4, …d5 next keeps the knight in the centre.',
        },
        {
          san: 'Bxf4',
          why: 'White wins back the f4 pawn.',
        },
        {
          san: 'd5',
          why: 'Prop up the knight with a pawn and open your c8 bishop.',
          arrows: ['d5e4'],
        },
      ],
      plan: 'Against Bd3, …Bd6 swaps off White\'s active f4 bishop; against c4, check with …Bb4+ first. Then castle and develop with …Nc6 or …Bg4. You are a pawn up: Stockfish about −1.2.',
    },

    // ─────────────────────────────── King's Gambit 3.Bc4 Nf6: the Bishop's Gambit
    {
      id: 'kg-bishop-nc3-d4',
      name: '3.Bc4 Nf6 4.Nc3 c6 5.d4 d5 6.exd5 cxd5',
      group: 'King\'s Gambit 3.Bc4 Nf6: the Bishop\'s Gambit',
      story: 'White develops the bishop first. Hit e4 with …Nf6, and against Nc3 prepare …d5 with …c6. After the swap on d5 the bishop has to move again.',
      moves: [
        'e4', 'e5', 'f4', 'exf4',
        {
          san: 'Bc4',
          why: 'The Bishop\'s Gambit: White develops towards f7 and keeps the g1 knight at home for now.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop and attack e4, just as against 3.Nf3.',
          arrows: ['f6e4:r'],
          detail:
            'Stockfish rates 3…Nc6 and 3…Qh4+ a shade higher, about 0.3, but the queen check leads to sharp play with White\'s king on f1. 3…Nf6 is the most common master move and uses the same ideas as your 3.Nf3 Nf6 lines.',
        },
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight to cover e4.',
          arrows: ['c3e4'],
        },
        {
          san: 'c6',
          why: 'Prepare …d5, which will hit the bishop and take d5 from White\'s knight.',
          arrows: ['c6d5', 'd7d5:b'],
          detail: 'This is the Bogoljubow Defence, the main line at master level. Once …d5 is in, the c4 bishop has to move and your c8 bishop is free.',
        },
        {
          san: 'd4',
          why: 'White builds a centre and prepares to win f4 back with Bxf4.',
          arrows: ['c1f4:r'],
        },
        {
          san: 'd5',
          why: 'Hit the bishop and the e4 pawn at once.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White swaps pawns in the centre.',
        },
        {
          san: 'cxd5',
          why: 'Take back with the c-pawn: the bishop is attacked again.',
          arrows: ['d5c4:r'],
        },
      ],
      plan: 'Against Bb5+, block with …Nc6: White wins back f4 with Bxf4, and you develop with …Be7 and …Bg4 and castle. Against Bb3, …Bd6 guards f4. Stockfish about −0.4: slightly better for you.',
    },
    {
      id: 'kg-bishop-nc3-e5',
      name: '3.Bc4 Nf6 4.Nc3 c6 5.e5 d5',
      group: 'King\'s Gambit 3.Bc4 Nf6: the Bishop\'s Gambit',
      story: 'White kicks your knight with e5. Don\'t retreat: …d5 hits the bishop first.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Bc4', 'Nf6', 'Nc3', 'c6',
        {
          san: 'e5',
          why: 'White pushes e5 to chase your knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'd5',
          why: 'Counter-attack the bishop instead of moving the knight.',
          arrows: ['d5c4:r'],
          detail: 'If 6.exf6, take the bishop with 6…dxc4. 6…Qxf6? lets the bishop escape to b3, and White has won a knight for a pawn.',
          avoid: [
            {
              san: 'Nh5',
              why: '5…Nh5?? 6.Qxh5: with no knight on f3, the queen takes the knight on h5 for free.',
            },
          ],
        },
      ],
      plan: 'Against Bb3, …Ne4; against exd6, …Bxd6; against Be2, …Ng4. You are a pawn up with active pieces: Stockfish about −1.5.',
    },
    {
      id: 'kg-bishop-nc3-nf3',
      name: '3.Bc4 Nf6 4.Nc3 c6 5.Nf3 d5',
      group: 'King\'s Gambit 3.Bc4 Nf6: the Bishop\'s Gambit',
      story: 'White develops the king\'s knight. Strike with …d5 as planned.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Bc4', 'Nf6', 'Nc3', 'c6',
        {
          san: 'Nf3',
          why: 'White develops the knight and covers h4.',
          arrows: ['f3h4'],
        },
        {
          san: 'd5',
          why: 'Strike in the centre: the pawn hits the bishop and e4.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
      ],
      plan: 'After exd5 cxd5 the bishop has to move again: develop with …Nc6 and …Bd6 and castle. Stockfish about −1.1.',
    },
    {
      id: 'kg-bishop-e5',
      name: '3.Bc4 Nf6 4.e5 d5',
      group: 'King\'s Gambit 3.Bc4 Nf6: the Bishop\'s Gambit',
      story: 'White kicks the knight at once. …d5 hits the bishop first, and the knight goes to e4 or g4 afterwards.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Bc4', 'Nf6',
        {
          san: 'e5',
          why: 'White pushes the e-pawn, gaining time on your knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'd5',
          why: 'Hit the bishop first; the knight can move afterwards.',
          arrows: ['d5c4:r'],
          detail: 'If 5.exf6, take the bishop with 5…dxc4.',
          avoid: [
            {
              san: 'Nh5',
              why: '4…Nh5?? 5.Qxh5: with no knight on f3, nothing stops the queen reaching h5, and the knight is lost for nothing.',
            },
          ],
        },
      ],
      plan: 'If exf6, take the bishop with …dxc4: you come out well ahead (Stockfish about −4). Against Bb3, …Bg4 or …Ne4; against exd6, …Bxd6; against Be2, …Ng4.',
    },
    {
      id: 'kg-bishop-d3',
      name: '3.Bc4 Nf6 4.d3 d5',
      group: 'King\'s Gambit 3.Bc4 Nf6: the Bishop\'s Gambit',
      story: 'White guards e4 with a pawn. Open the centre with …d5 at once.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Bc4', 'Nf6',
        {
          san: 'd3',
          why: 'White guards e4 with the d-pawn and opens the c1 bishop.',
          arrows: ['d3e4', 'c1f4:r'],
        },
        {
          san: 'd5',
          why: 'Open the centre: the pawn hits the bishop and e4.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
      ],
      plan: 'After exd5 Nxd5, develop with …Nc6, …Be6 and …Bd6. White may win back f4, but your pieces are active: Stockfish about −0.7.',
    },
    {
      id: 'kg-bishop-nf3',
      name: '3.Bc4 Nf6 4.Nf3 Nxe4: into 3.Nf3 Nf6 4.Bc4',
      group: 'King\'s Gambit 3.Bc4 Nf6: the Bishop\'s Gambit',
      story: '3.Bc4 Nf6 4.Nf3 is the same position as 3.Nf3 Nf6 4.Bc4. Take on e4 and carry on as there.',
      moves: [
        'e4', 'e5', 'f4', 'exf4', 'Bc4', 'Nf6',
        {
          san: 'Nf3',
          why: 'White develops the knight: the same position as 3.Nf3 Nf6 4.Bc4.',
          arrows: ['f3h4'],
        },
        'Nxe4',
      ],
      plan: 'Follow the 3.Nf3 Nf6 4.Bc4 lines: against O-O, …d5 and …Be6; against d3, back to f6; against Qe2, …Qe7.',
    },

    // ─────────────────────────────── King's Gambit: White's other 3rd moves
    {
      id: 'kg-villemson',
      name: '3.d4 Qh4+ 4.Ke2 d5',
      group: 'King\'s Gambit: 3.d4, 3.Nc3, 3.Qf3',
      story: 'White plays d4 without Nf3, so h4 is uncovered. Check at once with …Qh4+; after Ke2, hit e4 with …d5 and aim your c8 bishop at g4.',
      moves: [
        'e4', 'e5', 'f4', 'exf4',
        {
          san: 'd4',
          why: 'White grabs the centre at once, leaving h4 uncovered.',
        },
        {
          san: 'Qh4+',
          why: 'Check at once: no knight covers h4, so White\'s king has to move.',
          arrows: ['h4e1:r'],
          detail: '4.g3? fxg3 threatens …g2+, which uncovers a check from your queen and hits the h1 rook. 4.Kd2 lets your queen in with …Qf2+.',
        },
        {
          san: 'Ke2',
          why: 'The king steps up: the only good way out of the check.',
        },
        {
          san: 'd5',
          why: 'Hit e4 at once and open the c8 bishop\'s path to g4.',
          arrows: ['d5e4:r', 'c8g4:b'],
        },
      ],
      plan: 'Against Nf3, which hits your queen, …Bg4 pins the knight to the king. Against exd5 or e5, check with …Bg4+. White\'s king stays stuck in the centre. Stockfish about −1.1.',
    },
    {
      id: 'kg-nc3',
      name: '3.Nc3 Qh4+ 4.Ke2 d5',
      group: 'King\'s Gambit: 3.d4, 3.Nc3, 3.Qf3',
      story: 'White\'s knight guards e4 but leaves h4 open. Check at once with …Qh4+, as against 3.d4; after Ke2, strike with …d5.',
      moves: [
        'e4', 'e5', 'f4', 'exf4',
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight, guarding e4 but leaving h4 open.',
          arrows: ['c3e4'],
        },
        {
          san: 'Qh4+',
          why: 'Check at once, as against 3.d4: no knight covers h4.',
          arrows: ['h4e1:r'],
          detail: '4.g3? fxg3 threatens …gxh2, which uncovers a check from your queen, and White\'s kingside falls apart.',
          avoid: [
            {
              san: 'd5',
              why: '3…d5 is natural, but 4.Nxd5 takes back in the centre and the game is about level; after 3…Qh4+ you are about a pawn better.',
            },
          ],
        },
        {
          san: 'Ke2',
          why: 'The king steps up: the only good answer to the check.',
        },
        {
          san: 'd5',
          why: 'Strike at e4 and get the c8 bishop ready for …Bg4+.',
          arrows: ['d5e4:r', 'c8g4:b'],
        },
      ],
      plan: 'Against Nxd5, check with …Bg4+ and bring the knight out with …Nc6: White\'s king is stuck on e2, and even after Nxc7+ and Nxa8 your attack is worth more than the rook. Against Nf3, which hits your queen, step back to e7; …Bg4, the most common reply, lets White win back a pawn with Nxd5. Stockfish about −1.2 after Nxd5 Bg4+ Nf3 Nc6.',
    },
    {
      id: 'kg-qf3',
      name: '3.Qf3 Nc6 4.c3 Qh4+ 5.g3 fxg3',
      group: 'King\'s Gambit: 3.d4, 3.Nc3, 3.Qf3',
      story: 'White\'s queen hits f4. Develop with …Nc6; once c3 has taken d4 from your knight, check on h4 and take on g3.',
      moves: [
        'e4', 'e5', 'f4', 'exf4',
        {
          san: 'Qf3',
          why: 'White\'s queen attacks the f4 pawn.',
          arrows: ['f3f4:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop; the knight eyes d4, where it would hit the queen and c2.',
          arrows: ['c6d4:b'],
        },
        {
          san: 'c3',
          why: 'White covers d4, so your knight can\'t jump there.',
          arrows: ['c3d4'],
        },
        {
          san: 'Qh4+',
          why: 'Check: White has to block or walk the king.',
          arrows: ['h4e1:r'],
        },
        {
          san: 'g3',
          why: 'White blocks with the g-pawn, offering it.',
        },
        {
          san: 'fxg3',
          why: 'Take the pawn: now …gxh2 or …g2 would uncover a check from your queen.',
          arrows: ['g3h2:r'],
        },
      ],
      plan: 'After 6.hxg3, the queen steps back to e7, where it hits e4. If instead 6.Qxg3?, …Qxe4+ forks the king and the h1 rook. Stockfish about −2.1.',
    },

    // ─────────────────────────────── 2.d4 exd4 3.c3: the Danish Gambit
    {
      id: 'dan-schlechter-bxf7',
      name: '2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 d5 6.Bxd5 Nf6 7.Bxf7+ Kxf7 8.Qxd8 Bb4+ 9.Qd2 Bxd2+ 10.Nxd2 Re8',
      group: 'Danish Gambit: 3.c3 dxc3',
      story: 'Take both pawns, then give one back with …d5 to blunt White\'s bishops. After Bxf7+ and Qxd8, check on b4 and take White\'s queen too: the endgame is level.',
      moves: [
        'e4', 'e5',
        {
          san: 'd4',
          why: 'White opens the centre at once.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take: White has to spend time winning the pawn back, or offer more.',
          arrows: ['e5d4'],
        },
        {
          san: 'c3',
          why: 'The Danish Gambit: White offers a second pawn for fast development.',
          arrows: ['c3d4:r'],
        },
        {
          san: 'dxc3',
          why: 'Accept: Stockfish\'s choice, and the pawn now eyes b2 as well.',
          arrows: ['d4c3', 'c3b2:r'],
          detail: '3…d5 is the solid way to decline. Taking is a little better, and you will give a pawn back with …d5 soon anyway.',
        },
        {
          san: 'Bc4',
          why: 'White develops towards f7 and offers the b2 pawn too.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'cxb2',
          why: 'Take a second pawn: you will give one back with …d5 next move.',
          arrows: ['c3b2'],
        },
        {
          san: 'Bxb2',
          why: 'White\'s bishops now aim at your kingside from b2 and c4.',
          arrows: ['b2g7:r', 'c4f7:r'],
        },
        {
          san: 'd5',
          why: 'Give a pawn back to block the c4 bishop and free your pieces.',
          arrows: ['d5c4:r', 'c8g4:b'],
          detail:
            'This is the Schlechter Defence. Stockfish rates 5…Nf6 a shade higher, about 0.3, but it leads to sharp play; …d5 is the simpler choice. The most common line swaps queens: 6.Bxd5 Nf6 7.Bxf7+ Kxf7 8.Qxd8 Bb4+ 9.Qd2 Bxd2+ 10.Nxd2, a level endgame with equal material.',
        },
        {
          san: 'Bxd5',
          why: 'White takes the pawn back, and the bishop eyes f7 again.',
          arrows: ['d5f7:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop and attack the d5 bishop.',
          arrows: ['f6d5:r'],
          avoid: [
            {
              san: 'c6',
              why: '6…c6?? 7.Bxf7+ Kxf7 8.Qxd8 wins your queen: the d-file is open.',
            },
          ],
        },
        {
          san: 'Bxf7+',
          why: 'White takes on f7 with check, heading for the queen swap on d8.',
        },
        {
          san: 'Kxf7',
          why: 'Take the bishop: the d-file is open, so the queens are about to come off.',
        },
        {
          san: 'Qxd8',
          why: 'White takes your queen, but you win White\'s straight back.',
        },
        {
          san: 'Bb4+',
          why: 'Check first: White has to bring the queen back to d2, where your bishop takes it.',
          arrows: ['b4e1:r'],
          detail:
            '9.Qd2 is forced. 9.Nc3? or 9.Nd2? block the check but leave the queen on d8, and …Rxd8 takes it; against 9.Bc3?, take on c3 with check first. Either way you are a piece up.',
        },
        {
          san: 'Qd2',
          why: 'White blocks with the queen, the only way to avoid losing a piece.',
        },
        {
          san: 'Bxd2+',
          why: 'Take the queen with check.',
          detail: 'If 10.Kxd2, …Nxe4+ wins a pawn with check.',
        },
        {
          san: 'Nxd2',
          why: 'White takes back with the knight.',
        },
        {
          san: 'Re8',
          why: 'Put the rook on the e-file, hitting e4.',
          arrows: ['e8e4:r'],
        },
      ],
      plan: 'Bring the queen\'s knight round with …Na6 and …Nb4, tuck the king away on g8 and develop the c8 bishop. If e5, …Nc6 hits the pawn twice. Level: Stockfish about 0.0.',
    },
    {
      id: 'dan-schlechter-nc3',
      name: '2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 d5 6.Bxd5 Nf6 7.Nc3 Nxd5',
      group: 'Danish Gambit: 3.c3 dxc3',
      story: 'White guards the d5 bishop with Nc3 instead of taking on f7. Take the bishop: you are a pawn up and White\'s light-squared bishop is gone.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'c3', 'dxc3', 'Bc4', 'cxb2', 'Bxb2', 'd5', 'Bxd5', 'Nf6',
        {
          san: 'Nc3',
          why: 'White develops and guards the d5 bishop.',
          arrows: ['c3d5'],
        },
        {
          san: 'Nxd5',
          why: 'Take the bishop: knight for bishop, and you are still a pawn up.',
        },
      ],
      plan: 'After Nxd5, develop with …Nd7 and kick the knight with …c6. After exd5, …Bd6 and castle: the d5 pawn is weak. You are a pawn up: Stockfish about −1.0.',
    },
    {
      id: 'dan-schlechter-bxf6',
      name: '2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 d5 6.Bxd5 Nf6 7.Bxf6 Qxf6',
      group: 'Danish Gambit: 3.c3 dxc3',
      story: 'White swaps the b2 bishop for your knight. Take back with the queen: it hits the a1 rook down the long diagonal.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'c3', 'dxc3', 'Bc4', 'cxb2', 'Bxb2', 'd5', 'Bxd5', 'Nf6',
        {
          san: 'Bxf6',
          why: 'White gives up the b2 bishop for your knight.',
        },
        {
          san: 'Qxf6',
          why: 'Take back with the queen, which now hits the a1 rook.',
          arrows: ['f6a1:r'],
        },
      ],
      plan: 'White has to cover the a1 rook, usually with Nd2. Then …c6 chases the d5 bishop, and …Bb4 and castling follow. You are a pawn up with the two bishops: Stockfish about −2.4.',
    },
    {
      id: 'dan-schlechter-exd5',
      name: '2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 d5 6.exd5 Nf6 7.Nf3 Bd6',
      group: 'Danish Gambit: 3.c3 dxc3',
      story: 'White takes on d5 with the pawn. Develop with …Nf6 and …Bd6, castle, and later go after the d5 pawn: you are still a pawn up.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'c3', 'dxc3', 'Bc4', 'cxb2', 'Bxb2', 'd5',
        {
          san: 'exd5',
          why: 'White takes with the pawn, keeping both bishops on the board.',
        },
        {
          san: 'Nf6',
          why: 'Develop and attack the d5 pawn.',
          arrows: ['f6d5:r'],
        },
        {
          san: 'Nf3',
          why: 'White develops and gets ready to castle.',
        },
        {
          san: 'Bd6',
          why: 'Develop the bishop and get ready to castle.',
        },
      ],
      plan: 'Castle, then …Bg4 and …Nbd7. White\'s d5 pawn has no neighbours, so it makes a good target. You are a pawn up: Stockfish about −0.9.',
    },
    {
      id: 'dan-nxc3-bc4',
      name: '2.d4 exd4 3.c3 dxc3 4.Nxc3 Nc6 5.Bc4 d6 6.Nf3 Nf6',
      group: 'Danish Gambit: 3.c3 dxc3',
      story: 'White takes back on c3 and stays a pawn down. Develop with …Nc6, …d6 and …Nf6; against Qb3, …Qd7 guards f7.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'c3', 'dxc3',
        {
          san: 'Nxc3',
          why: 'White recaptures with the knight and develops, a pawn down.',
        },
        {
          san: 'Nc6',
          why: 'Develop and cover d4 and e5.',
          arrows: ['c6d4', 'c6e5'],
        },
        {
          san: 'Bc4',
          why: 'White aims the bishop at f7.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'd6',
          why: 'Open your c8 bishop and keep White\'s pieces off e5.',
          arrows: ['d6e5', 'c8g4:b'],
        },
        {
          san: 'Nf3',
          why: 'White develops the last knight.',
        },
        {
          san: 'Nf6',
          why: 'Bring out the king\'s knight, attacking e4.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Against O-O, …Be7 and castle. Against Qb3, …Qd7 guards f7; then …Be7, castle and …Na5 to chase the queen and bishop. Against Ng5, …Ne5 hits the bishop and guards f7. Against e5, …dxe5 and the queens come off. Level: Stockfish about −0.2.',
    },
    {
      id: 'dan-nxc3-nf3',
      name: '2.d4 exd4 3.c3 dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4 Nf6',
      group: 'Danish Gambit: 3.c3 dxc3',
      story: 'White develops the king\'s knight before the bishop. Play …d6 and …Nf6 as against 5.Bc4: the same position follows.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'c3', 'dxc3', 'Nxc3', 'Nc6',
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight first.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and open your c8 bishop, as against 5.Bc4.',
          arrows: ['d6e5', 'c8g4:b'],
        },
        {
          san: 'Bc4',
          why: 'White aims the bishop at f7: the same position as 5.Bc4 d6 6.Nf3.',
          arrows: ['c4f7:r'],
        },
        'Nf6',
      ],
      plan: 'The same position as the 5.Bc4 d6 6.Nf3 Nf6 line: against O-O, …Be7 and castle; against Qb3, …Qd7; against Ng5, …Ne5; against e5, …dxe5. Level: Stockfish about −0.2.',
    },
    {
      id: 'dan-nf3',
      name: '2.d4 exd4 3.c3 dxc3 4.Nf3 cxb2 5.Bxb2 Nf6',
      group: 'Danish Gambit: 3.c3 dxc3',
      story: 'White develops the knight first and offers the b2 pawn too. Take it, then develop with …Nf6.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'c3', 'dxc3',
        {
          san: 'Nf3',
          why: 'White develops the knight and offers the b2 pawn as well.',
        },
        {
          san: 'cxb2',
          why: 'Take the b-pawn: Stockfish\'s clear choice.',
          arrows: ['c3b2'],
        },
        {
          san: 'Bxb2',
          why: 'White takes back with the bishop, onto the long diagonal.',
          arrows: ['b2g7:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4, which nothing guards.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Against Bc4, check with …Bb4+ and castle; against e5, …Ne4. You are two pawns up, though White is ahead in development: Stockfish about −0.7.',
    },

    // ─────────────────────────────── 2.d4 exd4 3.Qxd4: the Centre Game
    {
      id: 'cg-qe3-nc3',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qe3 Nf6 5.Nc3 Bb4 6.Bd2 O-O 7.O-O-O Re8',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'White takes back with the queen; …Nc6 gains a tempo on it. Develop with …Nf6 and …Bb4, castle and put the rook on e8 to hit e4.',
      moves: [
        'e4', 'e5', 'd4', 'exd4',
        {
          san: 'Qxd4',
          why: 'The Centre Game: White takes back with the queen.',
        },
        {
          san: 'Nc6',
          why: 'Develop with a gain of time: the queen has to move again.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Qe3',
          why: 'The queen backs up e4 from e3, out of reach of your c6 knight.',
          arrows: ['e3e4'],
        },
        {
          san: 'Nf6',
          why: 'Develop and attack e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'White guards e4 with the knight.',
          arrows: ['c3e4'],
        },
        {
          san: 'Bb4',
          why: 'Pin the knight that guards e4.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'Bd2',
          why: 'White blocks the diagonal, so the knight is free to move again.',
        },
        {
          san: 'O-O',
          why: 'Castle, so your rook can come to e8.',
        },
        {
          san: 'O-O-O',
          why: 'White castles long, as in most Centre Game lines.',
        },
        {
          san: 'Re8',
          why: 'The rook joins the knight against e4, and …Bxc3 can remove a defender.',
          arrows: ['e8e4:r', 'f6e4:r'],
        },
      ],
      plan: 'Against Bc4, …d6 and …Be6 to swap off the bishop. Against Qg3, …Nxe4! wins a pawn: after Nxe4 Rxe4 Bxb4, …Rxb4. Against f3, …d5 opens the centre. Stockfish about −0.3: level, or a little better for you.',
    },
    {
      id: 'cg-qe3-bd2',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qe3 Nf6 5.Bd2 Be7',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'White prepares to castle long before playing Nc3. Develop with …Be7 and castle; …d5 frees your game.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6', 'Qe3', 'Nf6',
        {
          san: 'Bd2',
          why: 'White develops the bishop and gets ready to castle long.',
        },
        {
          san: 'Be7',
          why: 'Develop quietly and get ready to castle.',
        },
      ],
      plan: 'After Nc3, strike with …d5: after the swaps on d5 your queen stands in the centre. Then castle. Level: Stockfish about 0.0.',
    },
    {
      id: 'cg-qe3-e5',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qe3 Nf6 5.e5 Ng4',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'White kicks your knight with e5. Jump to g4, where it hits the queen and the e5 pawn.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6', 'Qe3', 'Nf6',
        {
          san: 'e5',
          why: 'White kicks the f6 knight with the e-pawn.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Ng4',
          why: 'Jump to g4, hitting the queen and the e5 pawn.',
          arrows: ['g4e3:r', 'g4e5:r'],
          avoid: [
            {
              san: 'Nd5',
              why: '5…Nd5?, the most common club move, lets 6.Qe4 hit the knight again, and White keeps the e5 pawn (Stockfish about +0.4).',
            },
          ],
        },
      ],
      plan: 'Against Qe4, take the pawn with …Ngxe5; if f4, …d5 hits the queen. Against Qe2, …d6 hits e5 again. Stockfish about −0.9.',
    },
    {
      id: 'cg-qd1',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qd1 Nf6',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'The queen goes home. Develop with …Nf6: you are ahead in development.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6',
        {
          san: 'Qd1',
          why: 'The queen goes home: safe, but White has lost time.',
        },
        {
          san: 'Nf6',
          why: 'Bring out the second knight: it hits e4, and you lead in development.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Against Nc3, pin with …Bb4 and castle; against Bd3, …d5 opens the centre. You are ahead in development: Stockfish about −0.6.',
    },
    {
      id: 'cg-qa4',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qa4 Nf6',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'The queen goes to a4, out of the way of your pieces. Develop with …Nf6.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6',
        {
          san: 'Qa4',
          why: 'The queen steps to a4, out of reach of your knights.',
        },
        {
          san: 'Nf6',
          why: 'Develop the knight, hitting e4.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Develop with …Bb4 or …Bc5 and castle, then …Re8 against e4. Against Bg5, ask the bishop with …h6. Level: Stockfish about −0.2.',
    },
    {
      id: 'cg-qd3',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qd3 Nf6',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'The queen steps back to d3, where it guards e4. Develop with …Nf6 and get ready for …d5.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6',
        {
          san: 'Qd3',
          why: 'The queen drops back to d3, where it guards e4.',
          arrows: ['d3e4'],
        },
        {
          san: 'Nf6',
          why: 'Develop and add pressure on e4.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Develop with …Bc5 and castle, then …d6 or …d5. Level: Stockfish about −0.2.',
    },
    {
      id: 'cg-qc4',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qc4 Nf6',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'The queen goes to c4, where …d5 can hit it later. Develop with …Nf6.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6',
        {
          san: 'Qc4',
          why: 'The queen steps to c4, aiming at f7.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop the king\'s knight towards the centre, eyeing e4.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Against Nc3, pin with …Bb4; against Bg5, ask the bishop with …h6; against Nf3, …d5 opens the centre with a gain of time on the queen. Stockfish about −0.3.',
    },
    {
      id: 'cg-qd5',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qd5 Nf6',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'The queen stays in the centre on d5. …Nf6 hits it again, and …d5 next opens the centre.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6',
        {
          san: 'Qd5',
          why: 'The queen stays in the centre, eyeing f7.',
        },
        {
          san: 'Nf6',
          why: 'Develop and hit the queen a second time.',
          arrows: ['f6d5:r'],
        },
      ],
      plan: 'Against Qd3 or Qc4, …d5 opens the centre, and against Qc4 it hits the queen too. If the queen goes to f5, …d5 uncovers your c8 bishop on it. Stockfish about −1.2: clearly better for you.',
    },
    {
      id: 'cg-qc3',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qc3?? Bb4',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'The queen steps onto the same diagonal as White\'s king. …Bb4 pins it, and it is lost for a bishop.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6',
        {
          san: 'Qc3',
          why: 'The queen steps to c3, on the same diagonal as White\'s king.',
        },
        {
          san: 'Bb4',
          why: 'Pin the queen to the king: it can\'t get away from the bishop.',
          arrows: ['b4c3:r', 'c3e1:y'],
          detail: 'After 5.Bd2 Bxc3 6.Nxc3 you have won the queen for a bishop.',
        },
      ],
      plan: 'Take the queen next move: after Bd2, …Bxc3; after Qxb4, …Nxb4. Then develop with …Nf6 and castle. You have a queen for a bishop: Stockfish about −7.',
    },
    {
      id: 'cg-qd2',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qd2 Nf6',
      group: 'Centre Game: 3.Qxd4 Nc6',
      story: 'The queen goes to d2, where it blocks the c1 bishop. Develop with …Nf6, then …Bb4 and castle.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Qxd4', 'Nc6',
        {
          san: 'Qd2',
          why: 'The queen drops back to d2, in front of the c1 bishop.',
        },
        {
          san: 'Nf6',
          why: 'Develop and go after e4: the queen on d2 doesn\'t guard it.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Against Nc3, pin with …Bb4 and castle; against f3 or Bd3, …d5 opens the centre. Stockfish about −0.4.',
    },

    // ─────────────────────────────── 2.d4 exd4: 3.Nf3, 3.Bc4 and 3.f4
    {
      id: 'cd-nf3-nxd4-nc3',
      name: '2.d4 exd4 3.Nf3 Bc5 4.Nxd4 Nf6 5.Nc3 O-O',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White develops before taking back on d4. Guard the pawn with …Bc5; after Nxd4, develop with …Nf6 and castle, then hit e4 with …Re8.',
      moves: [
        'e4', 'e5', 'd4', 'exd4',
        {
          san: 'Nf3',
          why: 'White develops and will win the d4 pawn back later.',
        },
        {
          san: 'Bc5',
          why: 'Develop and guard the d4 pawn.',
          arrows: ['c5d4'],
          detail:
            '3…Nc6 transposes to the Scotch Game (1.e4 e5 2.Nf3 Nc6 3.d4 exd4), which this repertoire doesn\'t cover. 3…Bc5 is just as good and keeps the game simple.',
          avoid: [
            {
              san: 'Nf6',
              why: '3…Nf6? 4.e5 kicks the knight, and White wins back d4 with the better game (Stockfish about +0.5).',
            },
          ],
        },
        {
          san: 'Nxd4',
          why: 'White wins the pawn back.',
        },
        {
          san: 'Nf6',
          why: 'Bring the knight out with a threat to e4.',
          arrows: ['f6e4:r'],
          avoid: [
            {
              san: 'Bxd4',
              why: '4…Bxd4? 5.Qxd4 gives up your good bishop and brings White\'s queen to the centre, where it hits g7 (Stockfish about +1.4).',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White protects e4 with the knight.',
          arrows: ['c3e4'],
        },
        {
          san: 'O-O',
          why: 'Castle; …Re8 and …d5 come next.',
        },
      ],
      plan: '…Re8 hits e4, and …d5 opens the centre. Against Be3, …Bb4 or …d5; against Bg5, …h6 and …Re8. Level: Stockfish about 0.0.',
    },
    {
      id: 'cd-nf3-nxd4-e5',
      name: '2.d4 exd4 3.Nf3 Bc5 4.Nxd4 Nf6 5.e5 Qe7',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White kicks your knight with e5. Leave it there and hit e5 with …Qe7: the e5 pawn is pinned to White\'s king, so it can\'t take on f6.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Nf3', 'Bc5', 'Nxd4', 'Nf6',
        {
          san: 'e5',
          why: 'White pushes the e-pawn at your knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Qe7',
          why: 'Attack e5: the pawn is pinned to White\'s king, so it can\'t take your knight.',
          arrows: ['e7e5:r', 'e5e1:y'],
          avoid: [
            {
              san: 'Nd5',
              why: '5…Nd5? leaves the knight loose: 6.Nb3 hits your c5 bishop and uncovers White\'s queen on the d5 knight (Stockfish about +4.6).',
            },
          ],
        },
      ],
      plan: 'Win the e5 pawn or break it up with …d6. Against Be2, take it at once with …Qxe5; against Bf4 or f4, …d6. Stockfish about −0.8 against Be2, White\'s best.',
    },
    {
      id: 'cd-nf3-bc4-nxd4',
      name: '2.d4 exd4 3.Nf3 Bc5 4.Bc4 d6 5.Nxd4 Nf6',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White develops the bishop before taking on d4. Guard e5 and the c5 bishop with …d6; after Nxd4, develop with …Nf6 and castle.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Nf3', 'Bc5',
        {
          san: 'Bc4',
          why: 'White aims the bishop at f7 and leaves d4 for later.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'd6',
          why: 'Keep White\'s e-pawn off e5 and support the c5 bishop.',
          arrows: ['d6e5', 'd6c5'],
          detail: '4…Nf6 is about as good, but 5.e5 then leads to sharp play. After …d6 the game stays calm.',
        },
        {
          san: 'Nxd4',
          why: 'White wins back the pawn.',
        },
        {
          san: 'Nf6',
          why: 'Develop and put pressure on e4.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'Castle and develop with …Nbd7 and …Re8. Against Bg5, …h6 asks the bishop; after Bh4, …g5 drives it to g3 and …Nxe4 wins a pawn. Level: Stockfish about 0.0.',
    },
    {
      id: 'cd-nf3-bc4-ng5',
      name: '2.d4 exd4 3.Nf3 Bc5 4.Bc4 d6 5.Ng5 Nh6',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White aims knight and bishop at f7. Guard it with …Nh6 and castle.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Nf3', 'Bc5', 'Bc4', 'd6',
        {
          san: 'Ng5',
          why: 'Knight and bishop both hit f7.',
          arrows: ['g5f7:r', 'c4f7:r'],
        },
        {
          san: 'Nh6',
          why: 'Guard f7 a second time with the knight.',
          arrows: ['h6f7'],
          avoid: [
            {
              san: 'Be6',
              why: '5…Be6? 6.Bxe6 fxe6 7.Nxe6 forks your queen and the c5 bishop, and White wins a pawn (Stockfish about +1.0).',
            },
          ],
        },
      ],
      plan: 'Castle and develop with …Nc6. Against Qh5, guard f7 again with …Qf6 or …Qe7; against Qf3, castle. You are a pawn up: Stockfish about −0.5.',
    },
    {
      id: 'cd-nf3-c3-nxc3',
      name: '2.d4 exd4 3.Nf3 Bc5 4.c3 dxc3 5.Nxc3 d6',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White offers a second pawn with c3. Take it, then …d6, …Nf6 and castle: you are a pawn up.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Nf3', 'Bc5',
        {
          san: 'c3',
          why: 'White offers a second pawn for quick development.',
          arrows: ['c3d4:r'],
        },
        {
          san: 'dxc3',
          why: 'Take it: Stockfish\'s choice.',
          arrows: ['d4c3'],
        },
        {
          san: 'Nxc3',
          why: 'White takes back and develops the knight.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and open your c8 bishop.',
          arrows: ['d6e5', 'c8g4:b'],
        },
      ],
      plan: 'After Bc4, …Nf6 and castle. If e5, …dxe5 and the queens come off: your king stays in the centre, but you are still a pawn up. Stockfish about −0.3.',
    },
    {
      id: 'cd-nf3-c3-bc4',
      name: '2.d4 exd4 3.Nf3 Bc5 4.c3 dxc3 5.Bc4 d6',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White develops the bishop and leaves c3 for later. Play …d6 and …Nf6 and castle.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Nf3', 'Bc5', 'c3', 'dxc3',
        {
          san: 'Bc4',
          why: 'White aims at f7 and leaves your c3 pawn for later.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'd6',
          why: 'Support e5 with a pawn and free the c8 bishop.',
          arrows: ['d6e5', 'c8g4:b'],
        },
      ],
      plan: 'Against Nxc3 or O-O, …Nf6 and castle; against Qb3, …Qd7 guards f7. Stockfish about −0.3.',
    },
    {
      id: 'cd-bc4-nf3',
      name: '2.d4 exd4 3.Bc4 Nf6 4.Nf3 Nxe4 5.Qxd4 Nf6',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White develops the bishop and then the knight, leaving e4 to you. Take it; after Qxd4, drop the knight back to f6. You are a pawn up.',
      moves: [
        'e4', 'e5', 'd4', 'exd4',
        {
          san: 'Bc4',
          why: 'White develops the bishop and leaves d4 for later.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nf6',
          why: 'Attack e4 straight away: nothing guards it.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nf3',
          why: 'White develops instead of guarding e4.',
        },
        {
          san: 'Nxe4',
          why: 'Grab e4 as well: two pawns up until White takes back on d4.',
          arrows: ['f6e4'],
        },
        {
          san: 'Qxd4',
          why: 'White wins back one pawn, and the queen hits your e4 knight.',
          arrows: ['d4e4:r'],
        },
        {
          san: 'Nf6',
          why: 'Drop the knight back to f6, where it guards your king.',
          avoid: [
            {
              san: 'Nd6',
              why: '5…Nd6? walks into 6.O-O: …Be7 then drops g7 to Qxg7, and most other moves let Re1+ in (Stockfish about +4).',
            },
            {
              san: 'Qe7',
              why: '5…Qe7? keeps the knight on e4, where Re1 will pin it to your queen (Stockfish about +1.5).',
            },
          ],
        },
      ],
      plan: 'Develop with …Be7 and castle. Against Bg5, …Nc6 hits the queen; against O-O, …d5 hits the c4 bishop. You are a pawn up, and the game is level: Stockfish about 0.0.',
    },
    {
      id: 'cd-bc4-e5',
      name: '2.d4 exd4 3.Bc4 Nf6 4.e5 d5',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White kicks your knight with e5. Hit the bishop with …d5 first.',
      moves: [
        'e4', 'e5', 'd4', 'exd4', 'Bc4', 'Nf6',
        {
          san: 'e5',
          why: 'White gains time by attacking the knight with the pawn.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'd5',
          why: 'Hit the bishop before moving the knight.',
          arrows: ['d5c4:r'],
        },
      ],
      plan: 'Against Bb3, …Ne4. Against exf6 or Qxd4, take the bishop with …dxc4. Against Bb5+, block with …Nfd7. Stockfish about −0.9.',
    },
    {
      id: 'cd-f4',
      name: '2.d4 exd4 3.f4 Nc6 4.Nf3 d5',
      group: '2.d4 exd4: 3.Nf3, 3.Bc4, 3.f4',
      story: 'White pushes f4 instead of winning d4 back. Guard the pawn with …Nc6, then hit e4 with …d5.',
      moves: [
        'e4', 'e5', 'd4', 'exd4',
        {
          san: 'f4',
          why: 'White supports e5 with the f-pawn and leaves d4 for later.',
        },
        {
          san: 'Nc6',
          why: 'Develop the knight and protect the d4 pawn.',
          arrows: ['c6d4'],
        },
        {
          san: 'Nf3',
          why: 'White develops and attacks d4.',
          arrows: ['f3d4:r'],
        },
        {
          san: 'd5',
          why: 'Hit e4 while White\'s kingside is loose.',
          arrows: ['d5e4:r'],
        },
      ],
      plan: 'Against e5, …Bc5 guards d4, and …Bg4 pins the f3 knight. Against Nxd4 or Bb5, take on e4 with …dxe4; against exd5, take back with the queen. Stockfish about −1.3.',
    },
  ],
};
