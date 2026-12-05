import type { Repertoire } from './types';
import { blackE5QuietMeta } from './black-e5-quiet.meta';
import { blackTrunk } from './trunks';

export const blackE5QuietRepertoire: Repertoire = {
  ...blackE5QuietMeta,
  intro:
    'Not everyone plays 2.Nf3 against 1…e5. Against the quiet second moves you head for positions you already know: 2.Bc4 Nc6 3.Nf3 Bc5 is your Italian, and 2.Nc3 Nf6 3.Nf3 Nc6 is your Four Knights. ' +
    'While White keeps the king\'s knight at home, develop with …Nc6, …Nf6 and …Bc5 and hit back in the centre with …d5. ' +
    'Against an early queen on h5 or f3, guard f7 first, then use your knights to chase the queen.',
  principles: [
    {
      title: 'Head for familiar ground',
      body: 'Play …Nc6 against 2.Bc4 and …Nf6 against 2.Nc3. If White then plays Nf3, you are in the Italian or the Four Knights, and those repertoires take over.',
    },
    {
      title: 'Guard f7 first',
      body: 'With a bishop on c4, a queen on h5 or f3 attacks f7 twice. Block the line before anything else: …g6 against Qh5, …Nf6 against Qf3. Natural moves such as …Nf6 against Qh5, or …Bc5 against Qf3, lose to Qxf7 mate.',
    },
    {
      title: 'Chase the queen with …Nd4',
      body: 'A queen on f3 is a target. If White plays d3 or Nc3 and nothing covers d4, …Nd4 hits the queen and threatens …Nxc2+, forking king and rook. The queen has to go back.',
    },
    {
      title: 'Answer slow moves with …d5',
      body: 'Against slow set-ups with d3, c3 or a3, …d5 usually takes your share of the centre at once. After exd5, usually recapture with the knight, since Nc3 would hit a queen on d5. In the Ponziani with 4.d3, …Qxd5 is good: the c3 pawn takes that square from White\'s knight.',
    },
    {
      title: 'Meet the Vienna Gambit with …d5',
      body: 'Against the Vienna Gambit don\'t take on f4: …d5 and …Nxe4 put a knight in the centre. Once White\'s f-pawn has left f2, look for …Qh4+.',
    },
  ],
  lines: [
    // ─────────────────────────────── 2.Bc4: the Bishop's Opening
    {
      id: 'eq-bc4-nf3',
      name: '2.Bc4 Nc6 3.Nf3 Bc5: into the Italian',
      group: '2.Bc4 — Bishop\'s Opening',
      story: 'White starts with the bishop and then plays Nf3. Put your bishop on c5 and you are in the Italian 3…Bc5.',
      moves: [
        ...blackE5QuietMeta.trunk,
        {
          san: 'Bc4',
          why: 'The Bishop\'s Opening: the bishop aims at f7 before White decides where the knights go.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop and guard e5. If White plays Nf3 next, you are in the Italian.',
          arrows: ['c6e5'],
          detail:
            '2…Nf6 (the Berlin Defence of the Bishop\'s Opening) is just as good. After 2…Nc6, White\'s most common move, 3.Nf3, reaches the Italian you already know.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight and attacks e5. This is the Italian Game.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Bc5',
          why: 'Put the bishop on c5 as in your Italian: this is the Giuoco Piano.',
          arrows: ['c5f2:r'],
          detail: 'The position is the same as 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5, so everything in your Italian 3…Bc5 repertoire applies from here.',
        },
      ],
      plan:
        'This is the Giuoco Piano, covered move by move in the Italian 3…Bc5 repertoire. Against c3 and d3, play …Nf6, …d6, castle and …a6 with …Ba7. Against an early d4, hit back with …d5 or the fork trick.',
    },
    {
      id: 'eq-bc4-d3',
      name: '2.Bc4 Nc6 3.d3 Bc5 4.Nf3: the Giuoco Pianissimo',
      group: '2.Bc4 — Bishop\'s Opening',
      story: 'White plays d3 before Nf3. Put your bishop on c5 anyway: after Nf3 and …Nf6 you are in the Italian\'s quiet Giuoco Pianissimo.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6',
        {
          san: 'd3',
          why: 'White guards e4 with a pawn and keeps the knight at home for now.',
          arrows: ['d3e4'],
        },
        {
          san: 'Bc5',
          why: 'Bring the bishop to c5, aiming at f2: if Nf3 comes, it is a quiet Italian.',
          arrows: ['c5f2:r'],
          detail:
            '3…Nf6 is also fine, but after 4.Nf3 it is a Two Knights, which your Italian repertoire avoids. After 3…Bc5 4.Nf3 Nf6 you are in the Italian\'s Giuoco Pianissimo.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight. This is the Italian\'s Giuoco Pianissimo.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4, exactly as in your Italian against 4.d3.',
          arrows: ['f6e4:r'],
        },
      ],
      plan:
        'Your Italian repertoire takes over here (4.d3 Nf6). Play …d6, castle, then …a6 and …Ba7, and answer Bg5 with …h6. White has no quick way to open the centre.',
    },
    {
      id: 'eq-bc4-d3-c3',
      name: '2.Bc4 Nc6 3.d3 Bc5 4.c3',
      group: '2.Bc4 — Bishop\'s Opening',
      story: 'White plays c3 and d3 before Nf3. Develop with …Nf6: once the knight comes to f3, it is your Italian\'s quiet c3-and-d3 setup.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'd3', 'Bc5',
        {
          san: 'c3',
          why: 'White prepares d4, which would gain time on your bishop.',
          arrows: ['d3d4:b'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight towards the centre; Nf3 next would give your Italian\'s c3-and-d3 lines.',
          arrows: ['f6e4:r'],
        },
      ],
      plan:
        'Play …d6, castle, then …a6 and …Ba7, so that d4 never gains time on your bishop. When White plays Nf3 you are in the Italian\'s 4.c3 Nf6 5.d3 lines. Stockfish about +0.2: level.',
    },
    {
      id: 'eq-bc4-d3-nc3',
      name: '2.Bc4 Nc6 3.d3 Bc5 4.Nc3: into the Vienna',
      group: '2.Bc4 — Bishop\'s Opening',
      story: 'White plays d3 and Nc3. After …Nf6 you reach the Vienna line 2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5, so carry on from there.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'd3', 'Bc5',
        {
          san: 'Nc3',
          why: 'White brings out the queen\'s knight, keeping f4 in mind.',
          arrows: ['f2f4:b'],
        },
        {
          san: 'Nf6',
          why: 'Develop the last knight. The same position comes from the Vienna, 2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5.',
        },
      ],
      plan:
        'Follow the Vienna lines from here: against f4, …d6 and …Na5; against Bg5, …h6; against Nge2, …Ng4!; and against Nf3, …d6 brings you into the Italian Four Knights.',
    },
    {
      id: 'eq-bc4-nc3',
      name: '2.Bc4 Nc6 3.Nc3: into the Vienna',
      group: '2.Bc4 — Bishop\'s Opening',
      story: '2.Bc4 Nc6 3.Nc3 Nf6 is the same position as the Vienna\'s 2.Nc3 Nf6 3.Bc4 Nc6. Carry on as there.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6',
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight, which guards e4.',
          arrows: ['c3e4'],
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4: this is the Vienna\'s 2.Nc3 Nf6 3.Bc4 Nc6 by another move order.',
          arrows: ['f6e4:r'],
        },
      ],
      plan: 'See the Vienna lines with 3.Bc4 Nc6: against 4.d3, play …Bc5; against 4.Nf3, take on e4 with the fork trick.',
    },
    {
      id: 'eq-bc4-c3',
      name: '2.Bc4 Nc6 3.c3 Nf6 4.d3 d5',
      group: '2.Bc4 — Bishop\'s Opening',
      story: 'White plays c3 and d3: a slow Italian without the f3 knight. Hit back with …d5, and after the swap on d5 kick the bishop with …Nb6, then castle.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6',
        {
          san: 'c3',
          why: 'White prepares d4 to build a big centre.',
          arrows: ['d2d4:b'],
        },
        {
          san: 'Nf6',
          why: 'Develop with an attack on e4, which nothing guards.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'd3',
          why: 'White props up e4 with a pawn.',
          arrows: ['d3e4'],
        },
        {
          san: 'd5',
          why: 'Strike in the centre: the pawn hits e4 and the c4 bishop at once.',
          arrows: ['d5e4:r', 'd5c4:r'],
        },
        {
          san: 'exd5',
          why: 'White takes the pawn, saving the bishop.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight, which now stands in the centre.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight and attacks e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nb6',
          why: 'Hit the c4 bishop so it has to move again.',
          arrows: ['b6c4:r'],
          detail: '6…Bg4 is also good. …Nb6 gains time, and the knight is no longer a target on d5.',
        },
        {
          san: 'Bb3',
          why: 'The bishop drops back, still aiming at f7.',
          arrows: ['b3f7'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and make castling possible; e5 is guarded by the c6 knight.',
          arrows: ['c6e5'],
        },
      ],
      plan:
        'Castle, then …Bg4 to pin the f3 knight, or …a5 to harass the b3 bishop. Your pieces are free and White\'s c3 and d3 pawns are passive. Stockfish about 0.0: level.',
    },
    {
      id: 'eq-bc4-c3-qf3',
      name: '2.Bc4 Nc6 3.c3 Nf6 4.d3 d5 5.exd5 Nxd5 6.Qf3',
      group: '2.Bc4 — Bishop\'s Opening',
      story: 'After …d5 and the swap, White brings the queen to f3 to hit d5 and f7. Guard the knight with …Be6: White\'s queen is in the way and you are ahead in development.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'c3', 'Nf6', 'd3', 'd5', 'exd5', 'Nxd5',
        {
          san: 'Qf3',
          why: 'White\'s queen joins the bishop against your d5 knight and lines up on f7.',
          arrows: ['f3d5:r', 'c4d5:r', 'f3f7:r'],
        },
        {
          san: 'Be6',
          why: 'Guard the d5 knight a second time with a developing move.',
          arrows: ['e6d5', 'd8d5'],
          detail:
            'Now d5 is attacked twice and guarded twice. If 7.Bxd5 Bxd5 8.Qxd5??, …Qxd5 wins White\'s queen. More than a quarter of club players play this queen move, and …Be6 leaves White clearly worse.',
        },
      ],
      plan:
        'Next …Qd7 and …O-O-O, or …Be7 and …O-O. White has spent time with the queen and is behind in development. Stockfish about −1.5: clearly better for you.',
    },
    {
      id: 'eq-bc4-a3',
      name: '2.Bc4 Nc6 3.a3 Nf6 4.d3 d5',
      group: '2.Bc4 — Bishop\'s Opening',
      story: 'White spends a move on a3. Develop with …Nf6 and hit back with …d5, as against 3.c3.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6',
        {
          san: 'a3',
          why: 'White makes room for the bishop to drop back to a2.',
          arrows: ['c4a2:b'],
        },
        {
          san: 'Nf6',
          why: 'Develop and attack e4: a3 did nothing to guard it.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'd3',
          why: 'White guards e4 with the d-pawn.',
          arrows: ['d3e4'],
        },
        {
          san: 'd5',
          why: 'Open the centre while White spends time on pawn moves.',
          arrows: ['d5e4:r', 'd5c4:r'],
        },
        {
          san: 'exd5',
          why: 'White swaps pawns.',
        },
        {
          san: 'Nxd5',
          why: 'Take back with the knight: your queen guards it on d5.',
          arrows: ['d8d5'],
        },
      ],
      plan:
        'If Nf3, play …Nb6 or …Bg4, then …Be7 and castle. If Qf3 hits d5 and f7, …Nd4! attacks the queen and c2, since no pawn on c3 covers d4. Stockfish about 0.0: level.',
    },

    // ─────────────────────────────── The early queen: Qh5 and Qf3
    {
      id: 'eq-qh5-c3',
      name: '2.Bc4 Nc6 3.Qh5 g6 4.Qf3 Nf6 5.c3',
      group: 'Early queen: Qh5 and Qf3',
      story: 'White\'s queen comes out early to hit f7. Block with …g6, then …Nf6 when the queen goes to f3. Finish with …Bg7 and castle: White has wasted time with the queen.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6',
        {
          san: 'Qh5',
          why: 'Queen and bishop both aim at f7: if you do nothing, Qxf7 is mate.',
          arrows: ['h5f7:r', 'c4f7:r'],
        },
        {
          san: 'g6',
          why: 'Block the queen\'s path to f7 and kick it at the same time.',
          arrows: ['g6h5:r'],
          detail: '3…Qe7 also holds f7, but …g6 gains time on the queen and is the most popular reply.',
          avoid: [
            {
              san: 'Nf6',
              why: '3…Nf6?? 4.Qxf7# is Scholar\'s Mate: the knight develops but does nothing for f7.',
            },
            {
              san: 'd6',
              why: '3…d6?? also allows 4.Qxf7#.',
            },
          ],
        },
        {
          san: 'Qf3',
          why: 'The queen steps back and attacks f7 again, down the f-file.',
          arrows: ['f3f7:r', 'c4f7:r'],
        },
        {
          san: 'Nf6',
          why: 'Block the queen\'s path to f7 with a developing move: f7 is safe again.',
          avoid: [
            {
              san: 'Nd4',
              why: '4…Nd4?? hits the queen, but 5.Qxf7# comes first.',
            },
            {
              san: 'Bg7',
              why: '4…Bg7?? 5.Qxf7#: the knight has to come to f6 first.',
            },
          ],
        },
        {
          san: 'c3',
          why: 'White covers d4, so your knight can\'t jump there, and prepares d4.',
          arrows: ['c3d4'],
        },
        {
          san: 'Bg7',
          why: 'Finish the fianchetto so you can castle; knight and bishop now shield your king.',
        },
      ],
      plan:
        'Castle next, then …Na5 to chase the c4 bishop, or …d6 and …Be6. If White pins your knight with Bg5, …h6 asks the bishop. Stockfish about −0.8: clearly better for you.',
    },
    {
      id: 'eq-qh5-ne2',
      name: '2.Bc4 Nc6 3.Qh5 g6 4.Qf3 Nf6 5.Ne2',
      group: 'Early queen: Qh5 and Qf3',
      story: 'After …g6 and …Nf6, White develops the knight to e2. Play …Bg7 and castle: your king is safe and White\'s queen has nothing to hit.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'g6', 'Qf3', 'Nf6',
        {
          san: 'Ne2',
          why: 'White develops the knight to e2, where it covers d4 and doesn\'t block the queen.',
          arrows: ['e2d4'],
        },
        {
          san: 'Bg7',
          why: 'Complete your kingside: the bishop goes to g7 and the king castles next.',
        },
      ],
      plan:
        'Castle, then …d6 with …Be6, or …Na5 to chase the c4 bishop. White\'s queen on f3 has no targets. Stockfish about −0.3: slightly better for you.',
    },
    {
      id: 'eq-qh5-d3',
      name: '2.Bc4 Nc6 3.Qh5 g6 4.Qf3 Nf6 5.d3? Nd4!',
      group: 'Early queen: Qh5 and Qf3',
      story: 'White plays d3 with the queen still on f3. …Nd4! hits the queen and c2 at once, so the queen must go back to d1.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'g6', 'Qf3', 'Nf6',
        {
          san: 'd3',
          why: 'White frees the c1 bishop but leaves c2 and d4 without a guard.',
        },
        {
          san: 'Nd4',
          why: 'Jump to d4: the knight hits the queen and threatens …Nxc2+, forking king and rook.',
          arrows: ['d4f3:r', 'd4c2:r'],
          detail: 'The queen has to go back to d1 to cover c2. 6.Qg3?? Nxc2+ wins the a1 rook, and 6.Bxf7+ Kxf7 gives up a bishop for a pawn.',
        },
      ],
      plan:
        'After Qd1, strike with …d5 while White\'s queen is back home. If exd5, …b5! and …a5 harass the bishop, and you win the d5 pawn back with the bishop pair. Stockfish about −1.2: clearly better for you.',
    },
    {
      id: 'eq-qh5-nc3',
      name: '2.Bc4 Nc6 3.Qh5 g6 4.Qf3 Nf6 5.Nc3? Nd4!',
      group: 'Early queen: Qh5 and Qf3',
      story: 'White develops the b1 knight with the queen still on f3. …Nd4! hits the queen and eyes c2; after Qd1, take the centre with …c6 and …d5.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'g6', 'Qf3', 'Nf6',
        {
          san: 'Nc3',
          why: 'White develops the knight but leaves d4 and c2 unguarded.',
        },
        {
          san: 'Nd4',
          why: 'Attack the queen with tempo, with …Nxc2+ in the air as well.',
          arrows: ['d4f3:r', 'd4c2:r'],
          detail: 'Qd1 is White\'s only good answer. 6.Qd3 runs into …c6 and …d5, and 6.Qg3?? Nxc2+ forks king and rook.',
        },
      ],
      plan:
        'After Qd1, play …c6 and …d5 to take the centre, then …Bg7 and castle. White\'s queen has moved three times. Stockfish about −1.1: clearly better for you.',
    },
    {
      id: 'eq-qf3-c3',
      name: '2.Bc4 Nc6 3.Qf3 Nf6 4.c3',
      group: 'Early queen: Qh5 and Qf3',
      story: 'White lines up queen and bishop on f7. …Nf6 blocks the queen\'s path to f7 and develops. After c3, play …Be7 and castle.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6',
        {
          san: 'Qf3',
          why: 'Queen and bishop line up on f7, threatening Qxf7 mate.',
          arrows: ['f3f7:r', 'c4f7:r'],
        },
        {
          san: 'Nf6',
          why: 'Put the knight on f6: it blocks the queen\'s path to f7 and develops.',
          avoid: [
            {
              san: 'Bc5',
              why: '3…Bc5?? 4.Qxf7# is mate: the bishop develops but f7 is still attacked twice.',
            },
            {
              san: 'd6',
              why: '3…d6?? 4.Qxf7# is mate as well.',
            },
            {
              san: 'Nd4',
              why: '3…Nd4?? attacks the queen, but 4.Qxf7# comes first.',
            },
          ],
        },
        {
          san: 'c3',
          why: 'White covers d4, so …Nd4 no longer works, and gets ready for d4.',
          arrows: ['c3d4'],
        },
        {
          san: 'Be7',
          why: 'Develop quietly and get ready to castle; the f6 knight blocks the queen\'s path to f7.',
          detail: '4…Na5, chasing the bishop, is also good. 4…Bc5 is the most common club move, but it is a little less accurate.',
        },
      ],
      plan:
        'Castle, then …d5 to take the centre, or …Na5 to chase the c4 bishop. White\'s queen on f3 takes the g1 knight\'s best square, so White is behind in development. Stockfish about −0.5: slightly better for you.',
    },
    {
      id: 'eq-qf3-ne2',
      name: '2.Bc4 Nc6 3.Qf3 Nf6 4.Ne2',
      group: 'Early queen: Qh5 and Qf3',
      story: 'White develops the knight to e2, covering d4. Put your bishop on c5, castle and play …d6.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'Qf3', 'Nf6',
        {
          san: 'Ne2',
          why: 'White develops the knight to e2, covering d4 and keeping the f-file open for the queen.',
          arrows: ['e2d4'],
        },
        {
          san: 'Bc5',
          why: 'Develop the bishop actively, aiming at f2.',
          arrows: ['c5f2:r'],
          detail: '4…d5, hitting the centre, is also good but leads to sharper play.',
        },
      ],
      plan:
        'Castle. If Bg5 then pins your knight, which the queen also hits, unpin with …Be7 before playing …d6. Then …Na5 or …Be6 challenges the c4 bishop. Stockfish about +0.1: level.',
    },
    {
      id: 'eq-qf3-d3',
      name: '2.Bc4 Nc6 3.Qf3 Nf6 4.d3? Nd4!',
      group: 'Early queen: Qh5 and Qf3',
      story: 'White plays d3 and leaves d4 to your knight. …Nd4! hits the queen and c2; after Qd1, strike with …d5.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'Qf3', 'Nf6',
        {
          san: 'd3',
          why: 'White opens the c1 bishop\'s diagonal but leaves d4 unguarded.',
        },
        {
          san: 'Nd4',
          why: 'Hit the queen with the knight and threaten …Nxc2+, which would fork king and rook.',
          arrows: ['d4f3:r', 'd4c2:r'],
          detail: 'The queen must go back to d1 to guard c2. 5.Qg3?? Nxc2+ wins the rook, and 5.Bxf7+ Kxf7 just gives up a bishop for a pawn.',
        },
      ],
      plan:
        'After Qd1, play …d5 at once. If exd5, …b5! and …a5 harass the bishop, and the d5 pawn falls with the bishop pair for you. Stockfish about −1.2: clearly better for you.',
    },
    {
      id: 'eq-qf3-nc3',
      name: '2.Bc4 Nc6 3.Qf3 Nf6 4.Nc3? Nd4!',
      group: 'Early queen: Qh5 and Qf3',
      story: 'White develops the b1 knight and leaves d4 to your knight. …Nd4! drives the queen back to d1.',
      moves: [
        'e4', 'e5', 'Bc4', 'Nc6', 'Qf3', 'Nf6',
        {
          san: 'Nc3',
          why: 'White develops the knight, but leaves d4 and c2 uncovered, so the queen on f3 can be hit.',
        },
        {
          san: 'Nd4',
          why: 'Jump at the queen: the knight also eyes c2, so the queen can\'t go just anywhere.',
          arrows: ['d4f3:r', 'd4c2:r'],
          detail: 'Qd1 is White\'s only good move. 5.Qd3 puts the queen in the way of the d-pawn, and 5.Qg3?? Nxc2+ wins the rook.',
        },
      ],
      plan:
        'After Qd1, play …Bc5 and castle, or …c6 and …d5 to take the centre. White has lost time with the queen. Stockfish about −0.9: clearly better for you.',
    },
    {
      id: 'eq-2qh5',
      name: '2.Qh5 Nc6 3.Bc4 g6',
      group: 'Early queen: Qh5 and Qf3',
      story: '2.Qh5 Nc6 3.Bc4 is the same position as 2.Bc4 Nc6 3.Qh5. Block with …g6 and carry on as there.',
      moves: [
        'e4', 'e5',
        {
          san: 'Qh5',
          why: 'The Wayward Queen Attack: the queen hits e5 and eyes f7.',
          arrows: ['h5e5:r', 'h5f7:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5 with a developing move.',
          arrows: ['c6e5'],
          avoid: [
            {
              san: 'g6',
              why: '2…g6?? 3.Qxe5+ forks your king and the h8 rook.',
            },
          ],
        },
        {
          san: 'Bc4',
          why: 'The bishop joins the queen against f7: Qxf7 mate is threatened.',
          arrows: ['c4f7:r', 'h5f7:r'],
        },
        'g6',
      ],
      plan: 'Follow the 3.Qh5 lines: after Qf3, …Nf6 blocks the queen\'s path to f7, then …Bg7 and castle.',
    },
    {
      id: 'eq-2qf3',
      name: '2.Qf3 Nf6 3.Bc4 Nc6',
      group: 'Early queen: Qh5 and Qf3',
      story: '2.Qf3 Nf6 3.Bc4 Nc6 is the same position as 2.Bc4 Nc6 3.Qf3 Nf6. The knight on f6 keeps f7 safe.',
      moves: [
        'e4', 'e5',
        {
          san: 'Qf3',
          why: 'The Napoleon Attack: the queen eyes f7 and guards e4.',
          arrows: ['f3f7:r', 'f3e4'],
        },
        {
          san: 'Nf6',
          why: 'Develop and block the queen\'s path to f7.',
          detail: '2…Nf6 is Stockfish\'s first choice. Once White adds Bc4, the knight already blocks the queen\'s path to f7.',
        },
        {
          san: 'Bc4',
          why: 'White adds the bishop, aiming at f7 as well.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop the other knight, reaching the 2.Bc4 Nc6 3.Qf3 Nf6 position.',
        },
      ],
      plan: 'Follow the 3.Qf3 lines: against c3, …Be7 and castle; against Ne2, …Bc5; against d3 or Nc3, …Nd4! chases the queen.',
    },

    // ─────────────────────────────── 2.Nc3: the Vienna
    {
      id: 'eq-vienna-nf3',
      name: '2.Nc3 Nf6 3.Nf3 Nc6: into the Four Knights',
      group: '2.Nc3 — Vienna Game',
      story: 'White plays Nf3 after all. …Nc6 brings you into the Four Knights Game.',
      moves: [
        'e4', 'e5',
        {
          san: 'Nc3',
          why: 'The Vienna Game: the knight guards e4 and prepares f4.',
          arrows: ['c3e4', 'f2f4:b'],
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4; against f4 you will strike with …d5.',
          arrows: ['f6e4:r'],
          detail: '2…Nc6 is just as good. 2…Nf6 has a clear answer to f4 (…d5), and the Four Knights is one move away.',
        },
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight and attacks e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5 and complete the Four Knights.',
          arrows: ['c6e5'],
        },
      ],
      plan:
        'This is the Four Knights Game: the Black Four Knights repertoire covers every 4th move from here. Against 4.Bb5, …Nd4; against 4.d4, …exd4 and …Bb4; against 4.Bc4, the fork trick …Nxe4.',
    },
    {
      id: 'eq-vienna-bc4-nf3',
      name: '2.Nc3 Nf6 3.Bc4 Nc6 4.Nf3: the fork trick',
      group: '2.Nc3 — Vienna Game',
      story: 'White plays Nf3, reaching the Four Knights\' Italian Variation. Use the fork trick: …Nxe4, and …d5 wins the piece back.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'Bc4',
          why: 'White aims the bishop at f7 and leaves e4 to the c3 knight.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop and guard e5, keeping the game calm.',
          arrows: ['c6e5'],
          detail:
            '3…Nxe4 is the Frankenstein-Dracula Variation: after 4.Qh5 the play gets wild, and you don\'t need it. 3…Bc5 is also fine.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight. This is the Four Knights\' Italian Variation.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nxe4',
          why: 'Take e4: if Nxe4, …d5 forks the bishop and the knight.',
          arrows: ['f6e4', 'd7d5:b'],
          detail: 'Bishop on c4 and only a knight guarding e4: that is the signal for the fork trick. You get the piece back at once.',
        },
      ],
      plan:
        'The Black Four Knights repertoire takes over here. After Nxe4 d5 the bishop and knight are forked, and you win the piece back with an easy, level game.',
    },
    {
      id: 'eq-vienna-bc4-d3-nf3',
      name: '2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5 5.Nf3: into the Italian',
      group: '2.Nc3 — Vienna Game',
      story: 'White guards e4 with d3, then plays Nf3. You have reached the Italian Four Knights from your Italian 3…Bc5 repertoire.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nc6',
        {
          san: 'd3',
          why: 'White guards e4 with a pawn, so the fork trick no longer works.',
          arrows: ['d3e4'],
        },
        {
          san: 'Bc5',
          why: 'Develop the bishop to c5, aiming at f2: the Italian setup, while White\'s knight is still on g1.',
          arrows: ['c5f2:r'],
          detail:
            '4…Na5, going after the c4 bishop, is about as good. …Bc5 is simpler: Nf3 gives the Italian Four Knights, and 2.Bc4 Nc6 3.d3 Bc5 4.Nc3 Nf6 reaches this position too.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight: this is the Italian Four Knights, 4.Nc3 Nf6 5.d3.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'd6',
          why: 'Guard e5 with a pawn and open the c8 bishop, as in your Italian repertoire.',
          arrows: ['d6e5', 'c8g4:b'],
        },
      ],
      plan:
        'Your Italian 3…Bc5 repertoire covers this position (4.Nc3 Nf6 5.d3 d6). Castle or play …a6, answer Bg5 with …h6, and meet Be3 with …Bb6.',
    },
    {
      id: 'eq-vienna-bc4-f4',
      name: '2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5 5.f4',
      group: '2.Nc3 — Vienna Game',
      story: 'White pushes f4, King\'s Gambit style. Hold e5 with …d6, then trade off the c4 bishop with …Na5. White\'s king can\'t castle short while your bishop eyes g1.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nc6', 'd3', 'Bc5',
        {
          san: 'f4',
          why: 'White pushes f4, hoping to open the f-file against your king.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'd6',
          why: 'Guard e5 with a pawn; your c5 bishop now covers g1, so White can\'t castle short.',
          arrows: ['d6e5', 'c5g1:r'],
          detail: '5…exf4 is also fine. …d6 keeps the centre closed and the bishop on its strong diagonal.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight and adds a second attack on e5.',
          arrows: ['f3e5:r', 'f4e5:r'],
        },
        {
          san: 'Na5',
          why: 'Swap off the c4 bishop, White\'s best attacker.',
          arrows: ['a5c4:r'],
          detail: '6…a6 is also good. 6…Bg4, the most common club move, lets 7.Na4 swap off your strong c5 bishop.',
        },
      ],
      plan:
        'Take the bishop next (…Nxc4, or …Nxb3 if it drops back), then castle. Keep your c5 bishop on the a7–g1 diagonal: while it is there, White\'s king can\'t castle short. Stockfish about 0.0: level.',
    },
    {
      id: 'eq-vienna-bc4-bg5',
      name: '2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5 5.Bg5 h6 6.Bh4 d6 7.Nd5 g5 8.Bg3',
      group: '2.Nc3 — Vienna Game',
      story:
        'White pins your knight with Bg5. Ask the bishop with …h6 and guard e5 with …d6. When Nd5 piles onto the pinned knight, break the pin at once with …g5, then swap on d5.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nc6', 'd3', 'Bc5',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop at once: take the knight or retreat.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'The bishop keeps the pin.',
          arrows: ['h4f6:r'],
        },
        {
          san: 'd6',
          why: 'Guard e5 and open the c8 bishop\'s diagonal.',
          arrows: ['d6e5', 'c8e6:b'],
          detail:
            'Watch for Nd5 next, adding a second attacker on the pinned knight: then …g5 at once. Against Na4, …a6 lets White take on c5, and after dxc5 your pawn controls d4.',
        },
        {
          san: 'Nd5',
          why: 'White piles a second attacker onto your pinned f6 knight.',
          arrows: ['d5f6:r', 'h4f6:r'],
        },
        {
          san: 'g5',
          why: 'Break the pin at once: the pawn kicks the h4 bishop away from f6.',
          arrows: ['g5h4:r'],
          detail: 'This is the only good move. Everything else lets White take on f6 and break up your kingside.',
          avoid: [
            {
              san: 'O-O',
              why: '7…O-O? 8.Nxf6+ gxf6 wrecks the pawns in front of your king (Stockfish about +3.2).',
            },
            {
              san: 'Be6',
              why: '7…Be6? 8.Bxf6 gxf6 leaves your kingside pawns broken (Stockfish about +0.7).',
            },
          ],
        },
        {
          san: 'Bg3',
          why: 'The bishop drops back to g3.',
        },
        {
          san: 'Nxd5',
          why: 'Swap off the d5 knight, the piece that was hitting f6.',
          arrows: ['f6d5'],
        },
      ],
      plan:
        'After Bxd5, play …Bd7, then …Qf6 or …f5, and castle long: with your g- and h-pawns pushed, the queenside is the safer home for your king. Stockfish about −0.4: slightly better for you.',
    },
    {
      id: 'eq-vienna-bc4-bg5-nxf6',
      name: '2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5 5.Bg5 h6 6.Bh4 d6 7.Nd5 g5 8.Nxf6+',
      group: '2.Nc3 — Vienna Game',
      story: 'After …g5, White swaps on f6 with check. Take back with the queen: the h4 bishop is attacked and your pieces are active.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nc6', 'd3', 'Bc5', 'Bg5', 'h6', 'Bh4', 'd6', 'Nd5', 'g5',
        {
          san: 'Nxf6+',
          why: 'White takes on f6 with check.',
        },
        {
          san: 'Qxf6',
          why: 'Take back with the queen, which joins your bishop against f2.',
          arrows: ['f6f2:r', 'c5f2:r'],
        },
      ],
      plan:
        'The h4 bishop is attacked, so after Bg3 play …Be6 and castle long. Your queen and bishops are active. Stockfish about −1.0: clearly better for you.',
    },
    {
      id: 'eq-vienna-bc4-bg5-nf3',
      name: '2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5 5.Bg5 h6 6.Bh4 d6 7.Nf3 g5: into the Italian',
      group: '2.Nc3 — Vienna Game',
      story: 'White develops with Nf3 instead of Nd5. Break the pin with …g5 anyway: you are now in your Italian repertoire.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nc6', 'd3', 'Bc5', 'Bg5', 'h6', 'Bh4', 'd6',
        {
          san: 'Nf3',
          why: 'White develops the knight: this is the Italian Four Knights with Bg5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'g5',
          why: 'Break the pin before White can add Nd5, as in your Italian repertoire.',
          arrows: ['g5h4:r'],
        },
      ],
      plan:
        'This is the Italian Four Knights line 6.Bg5 h6 7.Bh4 g5 from your Italian 3…Bc5 repertoire. After Bg3, play …a6; if White sacrifices with Nxg5, take and play …Rg8.',
    },
    {
      id: 'eq-vienna-bc4-bxf6',
      name: '2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5 5.Bg5 h6 6.Bxf6',
      group: '2.Nc3 — Vienna Game',
      story: 'White gives up the bishop for your knight. Take back with the queen: it threatens …Qxf2 mate at once, and you keep the bishop pair.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nc6', 'd3', 'Bc5', 'Bg5', 'h6',
        {
          san: 'Bxf6',
          why: 'White gives up the bishop for your knight.',
        },
        {
          san: 'Qxf6',
          why: 'Recapture with the queen: your pawns stay healthy and …Qxf2 mate is threatened.',
          arrows: ['f6f2:r', 'c5f2:r'],
          detail: 'Queen and bishop both hit f2, and the white king has no way out, so White must block or guard f2 at once. 7.Nd5?, hitting your queen, loses to 7…Qxf2#.',
          avoid: [
            {
              san: 'gxf6',
              why: '6…gxf6? splits your kingside pawns and leaves your king airy (Stockfish about +1.2).',
            },
          ],
        },
      ],
      plan:
        'White usually blocks the mate with Nf3. Then play …Ne7 and …c6 to keep White\'s knight out of d5, and castle. You have the bishop pair. Stockfish about −0.3: slightly better for you.',
    },
    {
      id: 'eq-vienna-bc4-nge2',
      name: '2.Nc3 Nf6 3.Bc4 Nc6 4.d3 Bc5 5.Nge2? Ng4!',
      group: '2.Nc3 — Vienna Game',
      story: 'White plays Nge2, which shuts the queen off from g4. …Ng4 then hits f2 twice; if White castles, …Qh4 threatens mate on h2, and you win the exchange and a pawn on f2.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nc6', 'd3', 'Bc5',
        {
          san: 'Nge2',
          why: 'White develops the knight to e2, but it blocks the queen\'s path to g4, so …Ng4 can\'t be taken.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'Ng4',
          why: 'Attack f2 a second time: knight and bishop both hit it.',
          arrows: ['g4f2:r', 'c5f2:r'],
          detail: 'Castling walks into …Qh4. White\'s best is 6.d4 exd4, and you are still clearly better (Stockfish about −1.4).',
        },
        {
          san: 'O-O',
          why: 'White castles, so the f1 rook guards f2.',
          arrows: ['f1f2'],
        },
        {
          san: 'Qh4',
          why: 'Threaten mate on h2: queen and knight both hit it.',
          arrows: ['h4h2:r', 'g4h2:r'],
        },
        {
          san: 'h3',
          why: 'White kicks the knight to stop the mate.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Nxf2',
          why: 'Take on f2: the knight was attacked anyway, and now it hits the queen.',
          arrows: ['f2d1:r'],
        },
        {
          san: 'Rxf2',
          why: 'White takes the knight with the rook.',
        },
        {
          san: 'Qxf2+',
          why: 'Take the rook with the queen, giving check: your bishop guards the queen on f2.',
          arrows: ['h4f2', 'c5f2'],
          detail: '8…Bxf2+ also wins, but the queen is stronger on f2, deep in White\'s camp.',
        },
      ],
      plan:
        'You are the exchange and a pawn up. After Kh1, play …d6 and …Be6, then castle; after Kh2, …Nd4 swaps off a defender. Watch for Nd5 hitting c7. Stockfish about −5.5: winning.',
    },
    {
      id: 'eq-vienna-d3',
      name: '2.Nc3 Nf6 3.d3 d5 4.exd5 Nxd5 5.Nf3: into the Four Knights',
      group: '2.Nc3 — Vienna Game',
      story: 'White plays the quiet 3.d3. Take the centre with …d5; after the swap and Nf3, …Nc6 gives the Four Knights with 4.d3.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'd3',
          why: 'A quiet move: the pawn guards e4 and opens the c1 bishop.',
          arrows: ['d3e4'],
        },
        {
          san: 'd5',
          why: 'Claim the centre with …d5 while White plays quietly.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White swaps on d5.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight, centralising it.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight and attacks e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5: this is the Four Knights with 4.d3 d5.',
          arrows: ['c6e5'],
        },
      ],
      plan:
        'This position comes from the Four Knights with 4.d3, in the Black Four Knights repertoire. Develop with …Be7 or …Bb4 and castle. White\'s d3 pawn blocks the f1 bishop\'s path to b5. Stockfish about −0.2: level.',
    },
    {
      id: 'eq-vienna-d3-nxd5',
      name: '2.Nc3 Nf6 3.d3 d5 4.exd5 Nxd5 5.Nxd5',
      group: '2.Nc3 — Vienna Game',
      story: 'White swaps knights on d5. Take back with the queen: it rules the centre and White has nothing to chase it with quickly.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'd3', 'd5', 'exd5', 'Nxd5',
        {
          san: 'Nxd5',
          why: 'White trades knights.',
        },
        {
          san: 'Qxd5',
          why: 'Take back with the queen, which now controls the centre.',
        },
      ],
      plan:
        'Develop with …Nc6, …Be6 or …Bf5, and castle on either side. You have more space and quicker development. Stockfish about −0.7: clearly better for you.',
    },
    {
      id: 'eq-vienna-g3',
      name: '2.Nc3 Nf6 3.g3 Bc5',
      group: '2.Nc3 — Vienna Game',
      story: 'White fianchettoes with g3. Put your bishop on c5 while White is slow, then develop the knight and castle.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'g3',
          why: 'White prepares to fianchetto the bishop on g2.',
          arrows: ['f1g2:b'],
        },
        {
          san: 'Bc5',
          why: 'Take the active a7–g1 diagonal before White\'s pieces are out.',
          arrows: ['c5f2:r'],
          detail: '3…d5, as against the Glek System in the Four Knights, is also playable, but …Bc5 is Stockfish\'s choice.',
        },
        {
          san: 'Bg2',
          why: 'The bishop goes to g2, behind the e4 pawn.',
        },
        {
          san: 'Nc6',
          why: 'Develop the last knight; …d6 and castling come next.',
          arrows: ['c6d4'],
        },
      ],
      plan:
        'Castle, then …d6 or …a5 and …Re8. White\'s setup is slow and your pieces are well placed. Stockfish about 0.0: level.',
    },

    // ─────────────────────────────── 2.Nc3 Nf6 3.f4: the Vienna Gambit
    {
      id: 'eq-gambit-dxc3',
      name: 'Vienna Gambit: 5.Qf3 Nc6 6.Bb5 Nxc3 7.dxc3',
      group: '2.Nc3 Nf6 3.f4 — Vienna Gambit',
      story:
        'Answer f4 with …d5 and put a knight on e4. When White\'s queen and bishop gang up on it, swap on c3, check on h4 and e4, and trade queens into a level ending.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'f4',
          why: 'The Vienna Gambit: f4 attacks e5 and aims to open the f-file.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'd5',
          why: 'Hit back in the centre: …d5 attacks e4 and frees your pieces.',
          arrows: ['d5e4:r'],
          detail: 'This is the main line and Stockfish\'s top choice. After fxe5 your knight jumps to e4, where it is strong.',
          avoid: [
            {
              san: 'exf4',
              why: '3…exf4? 4.e5 drives your knight back to g8 (Stockfish about +0.7).',
            },
            {
              san: 'Nc6',
              why: '3…Nc6? 4.fxe5 Nxe5 5.d4, and White\'s pawns chase your knights (Stockfish about +1.8).',
            },
          ],
        },
        {
          san: 'fxe5',
          why: 'White takes on e5, hitting your f6 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nxe4',
          why: 'Take the e4 pawn with the knight, which now stands in the centre.',
          arrows: ['f6e4'],
        },
        {
          san: 'Qf3',
          why: 'White\'s queen hits your e4 knight and eyes f7.',
          arrows: ['f3e4:r', 'f3f7:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop the knight and attack the e5 pawn.',
          arrows: ['c6e5:r'],
          detail:
            '5…Nxc3 is the most common club move and fine too, but …Nc6 brings a new piece into play. If 6.Nxe4, …Nd4! hits the queen before you take back.',
        },
        {
          san: 'Bb5',
          why: 'White pins your c6 knight to the king.',
          arrows: ['b5c6:r', 'c6e8:y'],
        },
        {
          san: 'Nxc3',
          why: 'Swap knights: your e4 knight was attacked twice and guarded only once.',
          arrows: ['e4c3'],
        },
        {
          san: 'dxc3',
          why: 'White takes back with the d-pawn, freeing the c1 bishop.',
        },
        {
          san: 'Qh4+',
          why: 'Check: with the f2 pawn gone, your queen comes in on h4.',
          arrows: ['h4e1:r'],
        },
        {
          san: 'g3',
          why: 'White blocks the check with a pawn.',
        },
        {
          san: 'Qe4+',
          why: 'Check on the e-file and offer a queen swap.',
          arrows: ['e4e1:r', 'e4f3:r'],
        },
        {
          san: 'Qxe4',
          why: 'White swaps queens.',
        },
        {
          san: 'dxe4',
          why: 'Take back. Your e4 pawn takes the f3 square from White\'s knight.',
          arrows: ['e4f3'],
        },
      ],
      plan:
        'Develop with …Bd7 or …Be6 and castle long; your e4 pawn keeps the g1 knight off f3. White will try Ne2 and Rf1 against f7. Stockfish about −0.1: level.',
    },
    {
      id: 'eq-gambit-bxc3',
      name: 'Vienna Gambit: 5.Qf3 Nc6 6.Bb5 Nxc3 7.bxc3',
      group: '2.Nc3 Nf6 3.f4 — Vienna Gambit',
      story: 'Like the 7.dxc3 line, but White takes back with the b-pawn. The same checks on h4 and e4 swap queens, and White\'s c-pawns are now doubled.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'f4', 'd5', 'fxe5', 'Nxe4', 'Qf3', 'Nc6', 'Bb5', 'Nxc3',
        {
          san: 'bxc3',
          why: 'White takes back with the b-pawn, towards the centre.',
        },
        {
          san: 'Qh4+',
          why: 'Check on h4, down the open diagonal to e1.',
          arrows: ['h4e1:r'],
          detail: 'White\'s best block is 8.Qf2: then take, 8…Qxf2+ 9.Kxf2, and the queens are off anyway. Most club players block with 8.g3.',
        },
        {
          san: 'g3',
          why: 'White blocks with the g-pawn.',
        },
        {
          san: 'Qe4+',
          why: 'Give check on e4: White\'s best is to swap queens.',
          arrows: ['e4e1:r', 'e4f3:r'],
        },
        {
          san: 'Qxe4',
          why: 'White trades queens.',
        },
        {
          san: 'dxe4',
          why: 'Recapture; your e4 pawn keeps White\'s knight off f3.',
          arrows: ['e4f3'],
        },
      ],
      plan:
        'Develop with …Bd7 and …O-O-O, or …Bc5. White\'s doubled c-pawns and loose e5 pawn are targets. Stockfish about −0.5: slightly better for you.',
    },
    {
      id: 'eq-gambit-nxe4',
      name: 'Vienna Gambit: 5.Qf3 Nc6 6.Nxe4 Nd4!',
      group: '2.Nc3 Nf6 3.f4 — Vienna Gambit',
      story: 'White grabs your e4 knight. Don\'t take back at once: …Nd4! hits the queen and c2, and after the queen moves you win the piece back on e4.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'f4', 'd5', 'fxe5', 'Nxe4', 'Qf3', 'Nc6',
        {
          san: 'Nxe4',
          why: 'White takes your e4 knight.',
        },
        {
          san: 'Nd4',
          why: 'Hit the queen first: the knight threatens …Nxc2+, and you take back on e4 next.',
          arrows: ['d4f3:r', 'd4c2:r'],
          avoid: [
            {
              san: 'dxe4',
              why: '6…dxe4?! 7.Qxe4 and White is a pawn up (Stockfish about +0.1).',
            },
          ],
        },
      ],
      plan:
        'The queen\'s only good square is c3; then …dxe4 wins back the piece. Develop with …Bf5 or …Bc5, castle, and play against White\'s e5 pawn. Stockfish about −0.9: clearly better for you.',
    },
    {
      id: 'eq-gambit-nf3',
      name: 'Vienna Gambit: 5.Nf3 Be7 6.d4 O-O',
      group: '2.Nc3 Nf6 3.f4 — Vienna Gambit',
      story: 'White develops with Nf3 and builds a centre with d4. Develop with …Be7, castle, and break with …f5, …f6 or …c5.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'f4', 'd5', 'fxe5', 'Nxe4',
        {
          san: 'Nf3',
          why: 'White develops and guards the e5 pawn.',
          arrows: ['f3e5'],
        },
        {
          san: 'Be7',
          why: 'A calm developing move: the bishop clears the way to castle.',
          detail: '5…Bc5 and 5…Be6 are just as good. …Be7 is the simplest: castle next, then hit the centre.',
        },
        {
          san: 'd4',
          why: 'White builds a pawn centre on d4 and e5.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe and the rook is ready for the f-file.',
        },
      ],
      plan:
        'If Bd3, play …f5: after exf6 en passant and …Bxf6, White\'s e5 pawn is gone and no pawns are left on the f-file, which your rook can use once the bishop moves on. Or play …Nxc3 and …c5 to hit d4. Stockfish about +0.1: level.',
    },
    {
      id: 'eq-gambit-5nxe4',
      name: 'Vienna Gambit: 5.Nxe4 dxe4',
      group: '2.Nc3 Nf6 3.f4 — Vienna Gambit',
      story: 'White swaps knights on e4 at once. Take back with the pawn: it cramps White, and you are quicker to develop.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'f4', 'd5', 'fxe5', 'Nxe4',
        {
          san: 'Nxe4',
          why: 'White swaps knights on e4 straight away.',
        },
        {
          san: 'dxe4',
          why: 'Take back with the pawn, which takes d3 and f3 away from White\'s pieces.',
          arrows: ['e4d3', 'e4f3'],
        },
      ],
      plan:
        'Develop fast with …Nc6 and …Bf5 or …Bc5, and go after the e5 pawn. If d4, take en passant with …exd3. Your e4 pawn keeps the g1 knight off f3. Stockfish about −0.6: better for you.',
    },
    {
      id: 'eq-gambit-d3',
      name: 'Vienna Gambit: 5.d3 Nxc3 6.bxc3 d4',
      group: '2.Nc3 Nf6 3.f4 — Vienna Gambit',
      story: 'White kicks your knight with d3. Swap on c3 to double White\'s pawns, then push …d4 to cramp the queenside.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'f4', 'd5', 'fxe5', 'Nxe4',
        {
          san: 'd3',
          why: 'White attacks your e4 knight with a pawn.',
          arrows: ['d3e4:r'],
        },
        {
          san: 'Nxc3',
          why: 'Swap on c3 before retreating: White has to take back with the b-pawn.',
          arrows: ['e4c3'],
        },
        {
          san: 'bxc3',
          why: 'White has to take back with the b-pawn, doubling the c-pawns.',
        },
        {
          san: 'd4',
          why: 'Gain space: the d4 pawn hits c3 and stops White playing d4.',
          arrows: ['d4c3:r'],
        },
      ],
      plan:
        'Develop with …Nc6 and …Be7, or …Bb4+ if White plays c4, and castle. White\'s queenside pawns are broken and the e5 pawn needs looking after. Stockfish about −0.6: better for you.',
    },
    {
      id: 'eq-gambit-exd5',
      name: 'Vienna Gambit: 4.exd5 Nxd5',
      group: '2.Nc3 Nf6 3.f4 — Vienna Gambit',
      story: 'White swaps on d5 instead of taking on e5. Take back with the knight, which eyes c3 and f4.',
      moves: [
        'e4', 'e5', 'Nc3', 'Nf6', 'f4', 'd5',
        {
          san: 'exd5',
          why: 'White swaps the e-pawn for your d-pawn.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight, which hits c3 and f4.',
          arrows: ['d5c3:r', 'd5f4:r'],
        },
      ],
      plan:
        'If fxe5, …Nxc3 and …Qh4+ catch White\'s king in the open. If Nf3, …exf4 wins the pawn. If Nxd5, …Qxd5 and your queen is strong in the centre. Stockfish about −0.4: slightly better for you.',
    },

    // ─────────────────────────────── The Ponziani: 2.Nf3 Nc6 3.c3
    {
      id: 'eq-ponz-qxd2',
      name: 'Ponziani: 4.d4 exd4 5.e5 Nd5 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Qxd2',
      group: '2.Nf3 Nc6 3.c3 — Ponziani',
      story:
        'White prepares d4 with c3. Hit e4 with …Nf6, take on d4, and put your knight on d5 when White kicks it. Check on b4, swap bishops and castle: then …d6 breaks up White\'s centre.',
      moves: [
        'e4', 'e5',
        blackTrunk[2],
        blackTrunk[3],
        {
          san: 'c3',
          why: 'The Ponziani: White prepares d4 for a big pawn centre.',
          arrows: ['d2d4:b'],
        },
        {
          san: 'Nf6',
          why: 'Attack e4, which no piece guards: c3 took the b1 knight\'s best square.',
          arrows: ['f6e4:r'],
          detail: '3…d5 is also good, but leads to sharper play after 4.Qa4.',
          avoid: [
            {
              san: 'Bc5',
              why: '3…Bc5? walks into 4.d4, which hits the bishop and grabs the centre (Stockfish about +1.0).',
            },
          ],
        },
        {
          san: 'd4',
          why: 'White strikes in the centre at once and lets e4 go for now.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take on d4. If White takes back with the pawn, …Nxe4 picks up e4.',
          arrows: ['f6e4:b'],
          detail: '4…Nxe4 is also sound, but after 5.d5 only the sharp 5…Bc5 keeps the balance. After 4…exd4 the game stays calmer.',
        },
        {
          san: 'e5',
          why: 'White kicks your f6 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nd5',
          why: 'Put the knight on d5, a strong central square.',
          avoid: [
            {
              san: 'Ng4',
              why: '5…Ng4? 6.cxd4 d6 7.h3 drives the knight to the edge, and you end up with weak pawns (Stockfish about +1.3).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'White takes back, with pawns on d4 and e5.',
        },
        {
          san: 'Bb4+',
          why: 'Develop with check, ready to swap off White\'s dark-squared bishop.',
          arrows: ['b4e1:r'],
          detail: '6…d6, hitting e5 at once, is just as good.',
        },
        {
          san: 'Bd2',
          why: 'White blocks the check with the bishop.',
        },
        {
          san: 'Bxd2+',
          why: 'Swap bishops: with fewer pieces, White\'s pawn centre is easier to attack.',
          detail: '7…d6 is also fine.',
        },
        {
          san: 'Qxd2',
          why: 'White takes back with the queen, keeping the b1 knight free for c3.',
        },
        {
          san: 'O-O',
          why: 'Castle, then hit the e5 pawn with …d6.',
          arrows: ['d7d6:b'],
        },
      ],
      plan:
        'Play …d6 next to break up the e5 pawn, then …Bg4 to hit the f3 knight that guards d4 and e5. If Nc3, swap on c3 first. Stockfish about +0.1: level.',
    },
    {
      id: 'eq-ponz-nbxd2',
      name: 'Ponziani: 4.d4 exd4 5.e5 Nd5 6.cxd4 Bb4+ 7.Bd2 Bxd2+ 8.Nbxd2',
      group: '2.Nf3 Nc6 3.c3 — Ponziani',
      story: 'The same plan when White takes back with the knight: castle, then …d6 against the e5 pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'c3', 'Nf6', 'd4', 'exd4', 'e5', 'Nd5', 'cxd4', 'Bb4+', 'Bd2', 'Bxd2+',
        {
          san: 'Nbxd2',
          why: 'White takes back with the knight, which can go on to c4 or e4.',
        },
        {
          san: 'O-O',
          why: 'Castle; …d6 comes next to challenge e5.',
        },
      ],
      plan:
        'Play …d6 next. If Qb3 hits your d5 knight, drop it back to b6. Aim for …Bg4 against the f3 knight. Stockfish about +0.1: level.',
    },
    {
      id: 'eq-ponz-qb3',
      name: 'Ponziani: 4.d4 exd4 5.e5 Nd5 6.Qb3',
      group: '2.Nf3 Nc6 3.c3 — Ponziani',
      story: 'White\'s queen hits your d5 knight and b7. Drop the knight back to b6, where it also blocks the b-file.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'c3', 'Nf6', 'd4', 'exd4', 'e5', 'Nd5',
        {
          san: 'Qb3',
          why: 'White\'s queen attacks your d5 knight and b7.',
          arrows: ['b3d5:r', 'b3b7:r'],
        },
        {
          san: 'Nb6',
          why: 'Drop back to b6: the knight blocks the b-file, so b7 is safe too.',
        },
      ],
      plan: 'If cxd4, play …d6 and …Be6. White\'s centre is loose and your pieces come out easily. Stockfish about −0.3: slightly better for you.',
    },
    {
      id: 'eq-ponz-bc4',
      name: 'Ponziani: 4.d4 exd4 5.e5 Nd5 6.Bc4',
      group: '2.Nf3 Nc6 3.c3 — Ponziani',
      story: 'White hits your d5 knight with the bishop. …Nb6 hits it back, and after Bb3, …d5 or …d6 frees your game.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'c3', 'Nf6', 'd4', 'exd4', 'e5', 'Nd5',
        {
          san: 'Bc4',
          why: 'White attacks your d5 knight with the bishop.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'Retreat with tempo: the knight on b6 hits the bishop.',
          arrows: ['b6c4:r'],
        },
      ],
      plan: 'After Bb3, play …d5 or …d6 to challenge e5; if exd6, take back and develop. Stockfish about −0.2: level.',
    },
    {
      id: 'eq-ponz-cxd4',
      name: 'Ponziani: 4.d4 exd4 5.cxd4 Nxe4',
      group: '2.Nf3 Nc6 3.c3 — Ponziani',
      story: 'White takes back on d4 with the pawn and leaves e4 hanging. Grab it with the knight: you are a pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'c3', 'Nf6', 'd4', 'exd4',
        {
          san: 'cxd4',
          why: 'White takes back, leaving e4 without a guard.',
        },
        {
          san: 'Nxe4',
          why: 'Grab the e4 pawn: you are a pawn up.',
          arrows: ['f6e4'],
        },
      ],
      plan:
        'Develop with …Bb4+ and back up the knight with …d5, then castle. If d5 hits your c6 knight, don\'t retreat it: …Bc5 aims at f2. Stockfish about −0.9: clearly better for you.',
    },
    {
      id: 'eq-ponz-d3',
      name: 'Ponziani: 4.d3 d5',
      group: '2.Nf3 Nc6 3.c3 — Ponziani',
      story: 'White guards e4 with d3 and plays slowly. Take the centre with …d5, take back with the queen, and develop with …Bf5 to put pressure on d3.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'c3', 'Nf6',
        {
          san: 'd3',
          why: 'White guards e4 with a pawn and plays slowly.',
          arrows: ['d3e4'],
        },
        {
          san: 'd5',
          why: 'Take the centre: White\'s quiet d3 lets you play …d5 for free.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White swaps pawns on d5.',
        },
        {
          san: 'Qxd5',
          why: 'Take back with the queen: with a pawn on c3, White\'s b1 knight can\'t come to c3 to chase it.',
          arrows: ['d5d3:r'],
          detail: '5…Nxd5 is natural too, but the queen is better on d5. If c4 hits it, …Qd6 keeps it in play.',
        },
        {
          san: 'Be2',
          why: 'White develops the bishop modestly and gets ready to castle.',
        },
        {
          san: 'Bf5',
          why: 'Develop with pressure on d3: bishop and queen both hit it.',
          arrows: ['f5d3:r', 'd5d3:r'],
        },
      ],
      plan:
        'Castle long next, so your rook joins the queen and bishop against the d3 pawn. If Nh4 hits the bishop, drop it back to e6. White is behind in development. Stockfish about −1.1: clearly better for you.',
    },

    // ─────────────────────────────── 2.d3 and 2.c3
    {
      id: 'eq-d3-be2',
      name: '2.d3 Nf6 3.Nf3 Nc6 4.Be2 d5',
      group: '2.d3 and 2.c3',
      story: 'White plays a quiet d3, then Nf3 and Be2. Develop both knights and take the centre with …d5.',
      moves: [
        'e4', 'e5',
        {
          san: 'd3',
          why: 'The Leonardis Variation: White guards e4 with the d-pawn.',
          arrows: ['d3e4'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight towards the centre, where it eyes e4.',
          arrows: ['f6e4'],
          detail: '2…Nc6 is also good. After 2…Nf6, 3.Nc3 gives a Vienna you know.',
        },
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight and hits e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Defend e5 with your knight; now …d5 is ready.',
          arrows: ['c6e5', 'd7d5:b'],
        },
        {
          san: 'Be2',
          why: 'White develops modestly and prepares to castle.',
        },
        {
          san: 'd5',
          why: 'Grab the centre: White\'s setup is too slow to stop …d5.',
          arrows: ['d5e4:r'],
        },
      ],
      plan:
        'After exd5 Nxd5, play …Bd6 or …Be7 and castle. You have more space and an easy game. Stockfish about −0.2: level.',
    },
    {
      id: 'eq-d3-nc3',
      name: '2.d3 Nf6 3.Nf3 Nc6 4.Nc3 d5: into the Four Knights',
      group: '2.d3 and 2.c3',
      story: 'White plays d3, Nf3 and Nc3: a Four Knights with 4.d3. Strike with …d5, as you do there.',
      moves: [
        'e4', 'e5', 'd3', 'Nf6', 'Nf3', 'Nc6',
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight: this is the Four Knights with d3.',
        },
        {
          san: 'd5',
          why: 'Strike with …d5, as you do against 4.d3 in the Four Knights.',
          arrows: ['d5e4:r'],
        },
      ],
      plan:
        'This is the Four Knights with 4.d3, covered in the Black Four Knights repertoire. After exd5 Nxd5, develop and castle. Stockfish about −0.3: slightly better for you.',
    },
    {
      id: 'eq-d3-nc3-vienna',
      name: '2.d3 Nf6 3.Nc3 d5: into the Vienna',
      group: '2.d3 and 2.c3',
      story: '2.d3 Nf6 3.Nc3 is the same as the Vienna\'s 2.Nc3 Nf6 3.d3. Hit the centre with …d5.',
      moves: [
        'e4', 'e5', 'd3', 'Nf6',
        {
          san: 'Nc3',
          why: 'White brings out the queen\'s knight: this is the Vienna with d3.',
          arrows: ['c3e4'],
        },
        'd5',
      ],
      plan: 'Follow the Vienna 3.d3 lines: after exd5 Nxd5, …Nc6 against Nf3, or …Qxd5 if White swaps on d5.',
    },
    {
      id: 'eq-d3-f4',
      name: '2.d3 Nf6 3.f4 exf4 4.Bxf4 d5',
      group: '2.d3 and 2.c3',
      story: 'White plays f4 a move after d3. Take the pawn, and when the bishop takes back, hit e4 with …d5. If e5 comes, drop the knight to d7 and chip at White\'s pawns.',
      moves: [
        'e4', 'e5', 'd3', 'Nf6',
        {
          san: 'f4',
          why: 'White attacks e5 with the f-pawn, King\'s Gambit style.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'exf4',
          why: 'Take the f4 pawn; you will hit back in the centre with …d5 next.',
        },
        {
          san: 'Bxf4',
          why: 'White wins the pawn back with the bishop.',
        },
        {
          san: 'd5',
          why: 'Challenge e4 at once, giving your pieces free play in the centre.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'White pushes past, attacking your f6 knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nfd7',
          why: 'Retreat to d7; next …c5 or …f6 chips at White\'s pawn chain.',
          arrows: ['c7c5:b', 'f7f6:b'],
        },
      ],
      plan:
        'Play …f6 to break up e5, or …c5 and …Nc6 against d4, then …Be7 and castle. Stockfish about +0.1: level.',
    },
    {
      id: 'eq-nf3-d3',
      name: '2.Nf3 Nc6 3.d3 Nf6: into the 2.d3 lines',
      group: '2.d3 and 2.c3',
      story: 'After 2.Nf3 Nc6 3.d3, …Nf6 reaches the same position as 2.d3 Nf6 3.Nf3 Nc6. Follow the 2.d3 lines.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6',
        {
          san: 'd3',
          why: 'White plays the quiet d3 instead of a main line.',
          arrows: ['d3e4'],
        },
        {
          san: 'Nf6',
          why: 'Develop and attack e4: this is the same position as 2.d3 Nf6 3.Nf3 Nc6.',
          arrows: ['f6e4'],
        },
      ],
      plan: 'Against Be2, follow the 2.d3 lines with …d5; against Nc3, it is the Four Knights with 4.d3, and …d5 again. Against g3, …d5 also works.',
    },
    {
      id: 'eq-c3-d4',
      name: '2.c3 Nf6 3.d4 Nxe4',
      group: '2.d3 and 2.c3',
      story: 'White plays c3 and d4 without developing. Take e4 with the knight, and hold it with …d5.',
      moves: [
        'e4', 'e5',
        {
          san: 'c3',
          why: 'White prepares d4 without developing a piece.',
          arrows: ['d2d4:b'],
        },
        {
          san: 'Nf6',
          why: 'Attack the e4 pawn straight away: c3 did nothing to guard it.',
          arrows: ['f6e4:r'],
          detail: '2…d5 is Stockfish\'s slight preference, but 2…Nf6 is simpler, and 3.Nf3 Nc6 brings you into the Ponziani.',
        },
        {
          san: 'd4',
          why: 'White grabs the centre with d4 and leaves e4 to its fate.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Nxe4',
          why: 'Take e4: if White wins back e5, your knight is already in the centre.',
          arrows: ['f6e4'],
        },
      ],
      plan:
        'Hold the knight with …d5 against Bd3 or Qe2. If dxe5, …Bc5 hits f2 at once. Stockfish about −0.4: slightly better for you.',
    },
    {
      id: 'eq-c3-d3',
      name: '2.c3 Nf6 3.d3 Nc6 4.Nf3 d5: into the Ponziani',
      group: '2.d3 and 2.c3',
      story: 'White plays c3 and d3. Develop with …Nc6; after Nf3 it is the Ponziani with 4.d3, and …d5 takes the centre.',
      moves: [
        'e4', 'e5', 'c3', 'Nf6',
        {
          san: 'd3',
          why: 'White protects e4 and keeps the position closed.',
          arrows: ['d3e4'],
        },
        {
          san: 'Nc6',
          why: 'Develop and guard e5; Nf3 would bring you into the Ponziani.',
          arrows: ['c6e5'],
          detail: '3…d5 is also good.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight: this is the Ponziani with 4.d3.',
          arrows: ['f3e5:r'],
        },
        'd5',
      ],
      plan: 'Follow the Ponziani 4.d3 line: after exd5, take back with the queen, then …Bf5 and castle long.',
    },
    {
      id: 'eq-c3-nf3',
      name: '2.c3 Nf6 3.Nf3 Nc6: into the Ponziani',
      group: '2.d3 and 2.c3',
      story: '2.c3 Nf6 3.Nf3 Nc6 is the Ponziani with 3…Nf6. Carry on as there.',
      moves: [
        'e4', 'e5', 'c3', 'Nf6',
        {
          san: 'Nf3',
          why: 'White develops the knight and attacks e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5 and reach the Ponziani with 3…Nf6.',
          arrows: ['c6e5'],
          detail: '3…Nxe4 is Stockfish\'s slight preference, but …Nc6 brings you into the Ponziani you already know.',
        },
      ],
      plan: 'Follow the Ponziani lines: against d4, …exd4; against d3, …d5.',
    },
  ],
};
