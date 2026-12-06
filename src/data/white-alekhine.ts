import type { Repertoire } from './types';
import { whiteAlekhineMeta } from './white-alekhine.meta';

export const whiteAlekhineRepertoire: Repertoire = {
  ...whiteAlekhineMeta,
  intro:
    'Against 1…Nf6 you push 2.e5 and, after 2…Nd5, build the centre with 3.d4. After 3…d6 you play 4.Nf3, the Modern Variation: develop first, and push c4 when it kicks the knight with gain, often before you castle. ' +
    'Against 4…Bg4, Be2 unpins, and you usually castle next; when Black adds …Nc6 against d4, count the guards before every move. Against 4…dxe5, take back with the knight and develop, and meet …Nd7 with the Nxf7 sacrifice. Against 4…g6, Be2 and c4, then exd6 before Black\'s pieces gang up on e5 and d4. ' +
    'The rarer third moves are a chance: 3…Nc6 and 3…b5 lose material, and against 3…Nb6, 3…c5 and 3…g6 you gain space with tempo. 3…e6 joins your French repertoire.',
  principles: [
    {
      title: 'Develop before you chase',
      body: 'The knight on d5 is a target, but every pawn you push leaves squares behind it. Develop with Nf3 and Be2, and push c4 as soon as it kicks the knight with gain, often before you castle. Adding f4 to c4 gives the Four Pawns Attack: a huge centre that is sharp and easy to overextend, so you leave it alone.',
    },
    {
      title: 'Count the guards on d4 and e5',
      body: 'Black plays against your centre: …dxe5, …Nc6, …g6 and …Bg7, and …Bg4 to swap off the f3 knight that guards d4. Before each move, count Black\'s attackers and your guards. Once the knight on f3 is pinned or gone, your queen may be d4\'s only guard.',
    },
    {
      title: 'Release the tension with exd6',
      body: 'Once the knight has gone back to b6, exd6 often gives you the easier game. Black takes back on d6, and your pawns on c4 and d4 keep a space edge. In the …Nc6 lines, d5 then kicks the c6 knight.',
    },
    {
      title: 'Be2 against the pin, h3 when it is safe',
      body: 'Against …Bg4 the bishop goes to e2. h3 asks the bishop, but played too early it lets Black swap on f3 and pile up on e5 and d4 with …dxe5 and …Nc6. Play h3 when the centre is settled: against …g6 without …Nc6, after exd6 and castling in the main line, or once …d5 has closed the centre.',
    },
    {
      title: 'Punish the sidelines',
      body: '3…Nc6 and 3…b5 lose material, and …Nd7 after 4…dxe5 5.Nxe5 runs into a sacrifice on f7. Know the move that does it: c4 and d5 against 3…Nc6, Bxb5 and c4 against 3…b5, and Nxf7 against …Nd7.',
    },
  ],
  lines: [
    // ─────────────────────────────── 4...Bg4 5.Be2: the main line
    {
      id: 'wa-main',
      name: '4…Bg4 5.Be2 e6 6.O-O Be7 7.c4 Nb6 8.exd6 cxd6 9.Nc3: the main line',
      group: '4…Bg4 5.Be2',
      story:
        'Black pins your knight and plays solidly with …e6 and …Be7. You unpin with Be2, castle, kick the knight with c4 and swap on d6: you have more space and easy development.',
      moves: [
        ...whiteAlekhineMeta.trunk,
        {
          san: 'e5',
          why: 'Push e5: the knight is hit and has to move again.',
          arrows: ['e5f6:r'],
          detail:
            '2.Nc3 is the quiet alternative, but 2.e5 takes Black on, and it is a good deal stronger (Stockfish about +0.75 against +0.1).',
        },
        {
          san: 'Nd5',
          why: 'The knight jumps to the centre, where your pawns can chase it again.',
        },
        {
          san: 'd4',
          why: 'Build the centre: d4 backs up e5 and opens the c1 bishop.',
          arrows: ['d4e5', 'c1g5:b'],
          detail: '3.c4 Nb6 4.d4 is just as strong, but it commits to the big centre at once. 3.d4 keeps c4 in hand.',
        },
        {
          san: 'd6',
          why: 'Black hits e5 with the d-pawn, the head of your centre.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight: it guards e5 and d4 instead of another pawn going forward.',
          arrows: ['f3e5', 'f3d4'],
          detail:
            'This is the Modern Variation. 4.c4 Nb6 5.f4, the Four Pawns Attack, builds a huge centre, but it is sharp and every pawn needs looking after. Nf3 develops and keeps c4 for when it hits the knight. Stockfish rates 4.c4 a little higher (about +0.75 against +0.6).',
          avoid: [
            {
              san: 'f4',
              why: '4.f4?! dxe5 5.fxe5 c5 hits d4 at once, and the pawns you have pushed leave holes behind them: Black is fine (Stockfish about 0.0 against +0.6).',
            },
          ],
        },
        {
          san: 'Bg4',
          why: 'Black pins your knight to the queen: it is a guard of d4 and e5.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Break the pin: the bishop steps between the knight and your queen, and you can castle next.',
          arrows: ['e2f3', 'e1g1:b'],
          detail: '5.c4 is about as good (Stockfish about +0.95 against +0.85), but Be2 keeps things simple. You castle next in most lines, but not all: against 5…c6, c4 comes first; against 5…g6, h3; and after 5…dxe5, take back with Nxe5, then check with Qb5+ once …Bxe2 Qxe2 e6 is in.',
          avoid: [
            {
              san: 'h3',
              why: '5.h3?! Bxf3 6.Qxf3 dxe5 swaps off your knight, and Black gets the centre back with time to spare (Stockfish about +0.3 against +0.85).',
            },
          ],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and backs up the d5 knight.',
          arrows: ['f8e7:b', 'e6d5'],
        },
        {
          san: 'O-O',
          why: 'Castle first: c4 can wait until it hits the knight.',
          avoid: [
            {
              san: 'h3',
              why: '6.h3?! Bf5 only sends the bishop to a better square: after 7.O-O dxe5 8.Nxe5 Bd6, Black is comfortable (Stockfish about +0.4 against +0.7).',
            },
          ],
        },
        {
          san: 'Be7',
          why: 'Black develops the bishop and gets ready to castle.',
        },
        {
          san: 'c4',
          why: 'Now kick the knight: c4 gains space with tempo.',
          arrows: ['c4d5:r'],
          detail: '7.h3 is a touch stronger (Stockfish about +1.05 against +0.95), but c4 keeps to the plan.',
        },
        {
          san: 'Nb6',
          why: 'The knight drops back to b6.',
        },
        {
          san: 'exd6',
          why: 'Swap on d6: e5 no longer needs guarding, and your c4 and d4 pawns keep a space edge.',
          arrows: ['e5d6'],
          detail: '8.h3 is about as good (Stockfish about +0.8 for both), but after exd6 the structure is simple: Black has a pawn on d6, and you have space and easy development.',
        },
        {
          san: 'cxd6',
          why: 'Black takes back with the c-pawn, keeping a pawn in the centre.',
        },
        {
          san: 'Nc3',
          why: 'Develop the last knight: it watches d5 and e4.',
          arrows: ['c3d5', 'c3e4'],
          avoid: [
            {
              san: 'b3',
              why: '9.b3?! Nc6 10.Be3 Bf6 lets Black\'s pieces line up against d4 before your knight is out (Stockfish about +0.3 against +0.75).',
            },
          ],
        },
      ],
      plan:
        'Black castles next. Then h3 asks the bishop: after …Bxf3 Bxf3 Nc6, d5 kicks the knight, and if …exd5, the f3 bishop takes back on d5. Don\'t play Be3 before h3: …d5, c5 and …Bxf3 let a knight jump to c4. Stockfish about +0.65.',
    },
    {
      id: 'wa-e6-nc6-exd5',
      name: '5…e6 6.O-O Nc6 7.c4 Nb6 8.exd6 cxd6 9.d5 exd5 10.cxd5 Bxf3 11.gxf3',
      group: '4…Bg4 5.Be2',
      story:
        'Black adds the knight against d4 and e5. Kick the knight with c4, swap on d6 at once, then d5 hits the c6 knight. After …Bxf3, take with the g-pawn: the e2 bishop stays, and f4 can chase a knight from e5.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2', 'e6', 'O-O',
        {
          san: 'Nc6',
          why: 'Black adds the knight to the pressure on e5 and d4.',
          arrows: ['c6e5:r', 'c6d4:r'],
        },
        {
          san: 'c4',
          why: 'Kick the knight before the pressure on your centre builds up.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'h3',
              why: '7.h3? Bxf3 8.Bxf3 dxe5 9.dxe5 Bc5: e5 is short of guards, and Black is fine (Stockfish about +0.1 against +1.0).',
            },
            {
              san: 'exd6',
              why: '7.exd6?! Bxd6 8.c4 Nf4: the knight jumps forward instead of back (Stockfish about +0.45 against +1.0).',
            },
          ],
        },
        {
          san: 'Nb6',
          why: 'The knight drops back to b6, where it still eyes c4 and d5.',
        },
        {
          san: 'exd6',
          why: 'Swap on d6 at once: Black\'s knight, bishop and queen were all lined up against your centre.',
          arrows: ['e5d6'],
          detail:
            'Count d4 after a slow move such as Nc3: …dxe5 and Nxe5 Bxe2 Qxe2 leave d4 guarded by nothing, and …Qxd4 takes it. exd6 takes the tension out first.',
          avoid: [
            {
              san: 'Nc3',
              why: '8.Nc3? dxe5 9.Nxe5 Bxe2 10.Qxe2 Qxd4: Black wins the d4 pawn (Stockfish about 0.0 against +1.45).',
            },
            {
              san: 'd5',
              why: '8.d5? exd5 9.cxd5 Nxe5: after the swaps on e5 and e2, Black is a pawn up (Stockfish about 0.0 against +1.45).',
            },
          ],
        },
        {
          san: 'cxd6',
          why: 'Black takes back with the c-pawn, which gives Black a half-open c-file.',
        },
        {
          san: 'd5',
          why: 'Push d5: the pawn hits the c6 knight and the e6 pawn.',
          arrows: ['d5c6:r', 'd5e6:r'],
          avoid: [
            {
              san: 'b3',
              why: '9.b3?! Be7 10.Be3 Bf6: Black\'s pieces gang up on d4, and your space counts for little (Stockfish about +0.3 against +1.45).',
            },
          ],
        },
        {
          san: 'exd5',
          why: 'Black takes on d5.',
        },
        {
          san: 'cxd5',
          why: 'Take back: the c6 knight is hit again.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Bxf3',
          why: 'Black swaps off your knight first, so that …Ne5 will hit a bishop on f3.',
        },
        {
          san: 'gxf3',
          why: 'Take with the g-pawn: your e2 bishop stays, and f4 can chase a knight from e5.',
          arrows: ['f3f4:b'],
          detail:
            'It looks ugly, but Black\'s light-squared bishop has gone, so your king is safe enough, and the half-open g-file is ready for a rook.',
          avoid: [
            {
              san: 'Bxf3',
              why: '11.Bxf3?! Ne5 hits the bishop, and Black\'s knights find good squares (Stockfish about +0.9 against +1.35).',
            },
          ],
        },
      ],
      plan:
        'The c6 knight has to move. After …Ne5, f4 chases it again; after …Nb8 or …Ne7, Qd4 and Nc3 bring your pieces out. a4–a5 can hunt the b6 knight, and once the e2 bishop moves, Re1 bears down on a king that is still on e8. Stockfish about +1.5.',
    },
    {
      id: 'wa-e6-nc6-bxf3',
      name: '5…e6 6.O-O Nc6 7.c4 Nb6 8.exd6 cxd6 9.d5 Bxf3 10.Bxf3',
      group: '4…Bg4 5.Be2',
      story: 'Black swaps on f3 before taking on d5. Take back with the bishop: the c6 knight is still hit, and dxe6 is in the air.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2', 'e6', 'O-O', 'Nc6', 'c4', 'Nb6', 'exd6', 'cxd6', 'd5',
        {
          san: 'Bxf3',
          why: 'Black swaps on f3 at once.',
        },
        {
          san: 'Bxf3',
          why: 'Take back with the bishop and keep your pawns whole.',
          detail:
            'Here Bxf3 is best: with your pawn still on c4 and the e6 pawn hit, Black has no time for …Ne5 tricks (Stockfish about +2.15 against +1.4 for gxf3).',
        },
      ],
      plan:
        'The c6 knight is still hit. After …Ne5, dxe6 gains time: …Nxf3+ Qxf3 fxe6 leaves Black\'s king stuck in the middle with a weak e6 pawn. After …exd5, a4–a5 chases the b6 knight. Stockfish about +2.4.',
    },
    {
      id: 'wa-e6-nc6-nde7',
      name: '5…e6 6.O-O Nc6 7.c4 Nde7 8.exd6 Qxd6 9.Nc3',
      group: '4…Bg4 5.Be2',
      story: 'Black drops the knight to e7 instead of b6. Swap on d6 at once and develop: if Black grabs d4, your bishop takes b7.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2', 'e6', 'O-O', 'Nc6', 'c4',
        {
          san: 'Nde7',
          why: 'Black retreats the knight to e7 instead of b6, where it covers d5.',
          arrows: ['e7d5'],
        },
        {
          san: 'exd6',
          why: 'Release the tension straight away, before …dxe5 opens lines against d4.',
          arrows: ['e5d6'],
          detail: 'After 8…cxd6, d5 hits the c6 knight and the e6 pawn (Stockfish about +2.5).',
          avoid: [
            {
              san: 'd5',
              why: '8.d5? exd5 9.cxd5 Bxf3 10.Bxf3 Nxe5: Black has won a pawn (Stockfish about +0.15 against +1.15).',
            },
            {
              san: 'h3',
              why: '8.h3? Bxf3 9.Bxf3 dxe5 10.dxe5 Qxd1: the queens come off and e5 is weak (Stockfish about −0.3 against +1.15).',
            },
          ],
        },
        {
          san: 'Qxd6',
          why: 'Black takes back with the queen, which now eyes d4.',
          arrows: ['d6d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop the knight: if Black takes on d4, your bishop takes b7.',
          arrows: ['c3d5'],
          avoid: [
            {
              san: 'd5',
              why: '9.d5? exd5: the pawn is lost, and Black is better (Stockfish about −0.9 against +0.9).',
            },
          ],
        },
      ],
      plan:
        'If Black grabs d4 with …Bxf3 Bxf3 Nxd4, Bxb7 wins the pawn back, and your bishops hit Black\'s queenside. Otherwise Be3 and Qb3 or Qa4. Stockfish about +1.1.',
    },
    {
      id: 'wa-nc6-e6',
      name: '5…Nc6 6.O-O e6 7.c4: back to the 6…Nc6 line',
      group: '4…Bg4 5.Be2',
      story: 'Black plays …Nc6 before …e6. Castle and push c4: it is the same position as 5…e6 6.O-O Nc6 7.c4.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'Nc6',
          why: 'Black develops the knight against e5 and d4 straight away.',
          arrows: ['c6e5:r', 'c6d4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe before the centre opens.',
          avoid: [
            {
              san: 'exd6',
              why: '6.exd6?! Qxd6 7.O-O O-O-O: Black\'s pieces come out with pressure on d4 (Stockfish about +0.45 against +0.9).',
            },
          ],
        },
        {
          san: 'e6',
          why: 'Black backs up the d5 knight with the e-pawn.',
          arrows: ['e6d5'],
        },
        'c4',
      ],
      plan:
        'This is the 5…e6 6.O-O Nc6 7.c4 position: after …Nb6, exd6 at once and then d5. Stockfish about +1.0.',
    },
    {
      id: 'wa-nc6-dxe5',
      name: '5…Nc6 6.O-O dxe5 7.Nxe5 Bxe2 8.Qxe2 Nxd4 9.Qc4',
      group: '4…Bg4 5.Be2',
      story:
        'Black swaps on e5 and grabs d4 with the knight. Qc4 hits both of Black\'s knights, and Black has to give something back.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2', 'Nc6', 'O-O',
        {
          san: 'dxe5',
          why: 'Black swaps on e5: with the d-pawn gone, d4 comes under fire.',
        },
        {
          san: 'Nxe5',
          why: 'Take back with the knight: it hits the g4 bishop and the c6 knight.',
          arrows: ['e5g4:r', 'e5c6:r'],
        },
        {
          san: 'Bxe2',
          why: 'Black swaps bishops, as the g4 bishop was attacked twice.',
        },
        {
          san: 'Qxe2',
          why: 'Take back with the queen.',
        },
        {
          san: 'Nxd4',
          why: 'Black takes the d4 pawn with a hit on your queen.',
          arrows: ['d4e2:r'],
        },
        {
          san: 'Qc4',
          why: 'Hit both knights: the one on d4 has no guard.',
          arrows: ['c4d4:r', 'c4d5:r'],
          detail:
            'This is why …Nxd4 does not win a pawn. The d5 knight blocks the d-file, so Black\'s queen does not guard d4, and Black has to give material back.',
        },
      ],
      plan:
        'After …Ne6, Rd1 pins the d5 knight to Black\'s queen, and Nc3 adds a third attacker. After …f6, Qxd4 fxe5 Qxe5: material is level, and Black\'s king and e-pawn are exposed. Stockfish about +1.0.',
    },
    {
      id: 'wa-nc6-g6',
      name: '5…Nc6 6.O-O g6 7.c4 Nb6 8.exd6 cxd6 9.d5 Bxf3 10.Bxf3',
      group: '4…Bg4 5.Be2',
      story: 'Black fianchettoes as well as playing …Nc6. Kick the knight with c4, swap on d6, then d5 hits the c6 knight.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2', 'Nc6', 'O-O',
        {
          san: 'g6',
          why: 'Black fianchettoes, so the g7 bishop can join the pressure on e5 and d4.',
        },
        {
          san: 'c4',
          why: 'Kick the knight now, before …Bg7 adds another attacker on e5.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'h3',
              why: '7.h3?! Bxf3 8.Bxf3 dxe5 9.dxe5 Ndb4: the knight eyes c2 and d3, and e5 is a target (Stockfish about +1.15 against +1.5).',
            },
          ],
        },
        {
          san: 'Nb6',
          why: 'The knight goes back to b6.',
        },
        {
          san: 'exd6',
          why: 'Swap on d6 before the g7 bishop arrives to hit e5.',
          arrows: ['e5d6'],
        },
        {
          san: 'cxd6',
          why: 'Black recaptures with the c-pawn.',
        },
        {
          san: 'd5',
          why: 'Chase the c6 knight with the d-pawn.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Bxf3',
          why: 'Black gives up the bishop for your knight before moving the c6 knight.',
        },
        {
          san: 'Bxf3',
          why: 'Take back with the bishop, keeping your king\'s pawns intact.',
          detail: '10.gxf3 is a little stronger (Stockfish about +1.25 against +1.05), but Bxf3 is simpler.',
        },
      ],
      plan:
        'The c6 knight still has to move. After …Ne5, Be2 keeps your bishop, and a4–a5 chases the b6 knight; Nc3, Be3 and Rc1 follow. Stockfish about +1.0.',
    },
    {
      id: 'wa-c6',
      name: '5…c6 6.c4 Nb6 7.Nbd2: the Flohr Variation',
      group: '4…Bg4 5.Be2',
      story:
        'Black backs up the knight with …c6. Kick it with c4 at once, then Nbd2 guards the f3 knight, so …Bxf3 doesn\'t break your pawns.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'c6',
          why: 'Black backs up the knight with a pawn and gives it a way back to c7.',
          arrows: ['c6d5'],
        },
        {
          san: 'c4',
          why: 'Kick the knight now, while Black\'s kingside pieces are still at home.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'h3',
              why: '6.h3? Bxf3 7.Bxf3 dxe5 8.dxe5 e6: your knight is gone and e5 is a target (Stockfish about +0.2 against +1.15).',
            },
            {
              san: 'O-O',
              why: '6.O-O?! Bxf3 7.Bxf3 dxe5 8.dxe5 e6 is the same story (Stockfish about +0.6 against +1.15).',
            },
          ],
        },
        {
          san: 'Nb6',
          why: 'Black\'s knight drops back to b6.',
        },
        {
          san: 'Nbd2',
          why: 'Guard the f3 knight with the other one, so that after …Bxf3 you take back with a knight.',
          arrows: ['d2f3'],
          detail: 'Ng5 is about as good (Stockfish about +1.15 against +1.1), but Nbd2 is the calmer way.',
          avoid: [
            {
              san: 'O-O',
              why: '7.O-O?! Bxf3 8.gxf3 dxe5 9.dxe5 e6 leaves your king\'s pawns broken (Stockfish about +0.55 against +1.1).',
            },
            {
              san: 'h3',
              why: '7.h3? Bxf3 8.gxf3 dxe5 9.dxe5 Qxd1+: the queens come off, and your pawns are in pieces (Stockfish about 0.0 against +1.1).',
            },
          ],
        },
      ],
      plan:
        'Castle next. If …Bxf3, take back with the knight and your pawns stay whole; if …dxe5, Nxe5 hits the g4 bishop. You keep the space and the easier development. Stockfish about +1.1.',
    },
    {
      id: 'wa-bg4-dxe5',
      name: '5…dxe5 6.Nxe5 Bxe2 7.Qxe2 e6 8.Qb5+ Nd7 9.Qxb7',
      group: '4…Bg4 5.Be2',
      story: 'Black swaps on e5 and on e2. Your queen comes to b5 with check, and b7 drops.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'dxe5',
          why: 'Black swaps on e5 at once.',
        },
        {
          san: 'Nxe5',
          why: 'Take back with the knight: the g4 bishop is now hit twice.',
          arrows: ['e5g4:r', 'e2g4:r'],
        },
        {
          san: 'Bxe2',
          why: 'Black swaps bishops.',
        },
        {
          san: 'Qxe2',
          why: 'Take back with the queen, which now looks at b5.',
          arrows: ['e2b5:b'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop\'s diagonal.',
        },
        {
          san: 'Qb5+',
          why: 'Check, and the queen hits b7 at the same time.',
          arrows: ['b5e8:r', 'b5b7:r'],
          detail: 'Black\'s queenside has no cover. Whether Black blocks with …c6 or …Nd7, Qxb7 takes a pawn.',
          avoid: [
            {
              san: 'O-O',
              why: '8.O-O?! Bd6 lets Black develop in peace (Stockfish about +0.65 against +1.6).',
            },
          ],
        },
        {
          san: 'Nd7',
          why: 'Black blocks the check with the knight, which also hits your e5 knight.',
          arrows: ['d7e5:r'],
        },
        {
          san: 'Qxb7',
          why: 'Take the b7 pawn.',
          arrows: ['b5b7'],
        },
      ],
      plan:
        'You are a pawn up. After …Nxe5 dxe5 Nb4, Black aims at c2: castle and bring the knight to a3 to guard it. Stockfish about +1.8.',
    },
    {
      id: 'wa-bg4-g6',
      name: '5…g6 6.h3 Bxf3 7.Bxf3',
      group: '4…Bg4 5.Be2',
      story: 'Black fianchettoes. With …g6 played, ask the bishop at once with h3: after …Bxf3 Bxf3 you have the bishop pair, and c4 still kicks the knight.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'g6',
          why: 'Black fianchettoes, so the g7 bishop can hit e5 and d4.',
        },
        {
          san: 'h3',
          why: 'Ask the bishop now: …g6 has cost Black a move, and after …Bxf3 Bxf3 you have the bishop pair.',
          arrows: ['h3g4:r'],
          detail: 'Castling first is also fine, but h3 at once is stronger (Stockfish about +1.55 against +1.2).',
          avoid: [
            {
              san: 'c4',
              why: '6.c4?! Nb6 7.Ng5 Bxe2 8.Qxe2 h6: your pawns are out but your pieces aren\'t (Stockfish about +0.75 against +1.55).',
            },
          ],
        },
        {
          san: 'Bxf3',
          why: 'Black swaps the bishop for your knight.',
        },
        {
          san: 'Bxf3',
          why: 'Recapture with the bishop: the two bishops are yours, and f3 eyes the d5 knight.',
          arrows: ['f3d5:r'],
        },
      ],
      plan: 'Play c4 at once, before castling: after …c6 c4 Nc7, Qb3 hits b7, and exd6 opens lines for your two bishops. Stockfish about +1.5.',
    },
    {
      id: 'wa-bxf3',
      name: '5…Bxf3 6.Bxf3',
      group: '4…Bg4 5.Be2',
      story: 'Black gives up the bishop at once. Take back with the bishop: you have the bishop pair, and it hits the d5 knight.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Bg4', 'Be2',
        {
          san: 'Bxf3',
          why: 'Black takes your knight before you can castle.',
        },
        {
          san: 'Bxf3',
          why: 'Take back with the bishop: you have the two bishops, and yours on f3 hits the d5 knight.',
          arrows: ['f3d5:r'],
          avoid: [
            {
              san: 'gxf3',
              why: '6.gxf3?! dxe5 7.dxe5 Nc6: your pawns are broken and e5 is weak (Stockfish about −0.4 against +1.8).',
            },
          ],
        },
      ],
      plan: 'c4 next kicks the knight, and Qb3 can hit b7. You have the bishops and the space. Stockfish about +2.1.',
    },

    // ─────────────────────────────── 4...dxe5 5.Nxe5
    {
      id: 'wa-dxe5-c6-bf5',
      name: '4…dxe5 5.Nxe5 c6 6.Be2 Bf5 7.O-O',
      group: '4…dxe5 5.Nxe5',
      story: 'Black swaps on e5 and plays solidly with …c6. Take back with the knight, develop with Be2 and castle.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3',
        {
          san: 'dxe5',
          why: 'Black takes on e5 straight away.',
        },
        {
          san: 'Nxe5',
          why: 'Take back with the knight, which stands well in the centre.',
          arrows: ['e5f7:r'],
        },
        {
          san: 'c6',
          why: 'Black backs up the knight on d5.',
          arrows: ['c6d5'],
        },
        {
          san: 'Be2',
          why: 'Develop and get ready to castle.',
          avoid: [
            {
              san: 'c4',
              why: '6.c4?! Nb4 7.Na3 Bf5: the knight on b4 eyes c2 and d3, and d4 is weak (Stockfish about +0.05 against +0.5).',
            },
          ],
        },
        {
          san: 'Bf5',
          why: 'Black brings the bishop out to f5.',
        },
        {
          san: 'O-O',
          why: 'Castle into safety: the e5 knight is fine for now.',
        },
      ],
      plan:
        'Black\'s main idea is …Nd7 to swap off the e5 knight: drop back with Nf3, then c4 kicks the d5 knight. Stockfish about +0.55.',
    },
    {
      id: 'wa-dxe5-c6-nd7',
      name: '4…dxe5 5.Nxe5 c6 6.Be2 Nd7 7.Nf3',
      group: '4…dxe5 5.Nxe5',
      story: 'Black challenges the e5 knight. Drop it back to f3: Black has spent time, and c4 will kick the d5 knight.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'dxe5', 'Nxe5', 'c6', 'Be2',
        {
          san: 'Nd7',
          why: 'Black challenges the e5 knight.',
          arrows: ['d7e5:r'],
        },
        {
          san: 'Nf3',
          why: 'Drop back: the knight is safe on f3, and you avoid a swap.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'Castle and play c4 to kick the d5 knight. Black is solid but cramped. Stockfish about +0.7.',
    },
    {
      id: 'wa-dxe5-c6-g6',
      name: '4…dxe5 5.Nxe5 c6 6.Be2 g6 7.O-O',
      group: '4…dxe5 5.Nxe5',
      story: 'Black fianchettoes behind …c6. Castle; c4 and f4 follow.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'dxe5', 'Nxe5', 'c6', 'Be2',
        {
          san: 'g6',
          why: 'Black fianchettoes the f8 bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle, and keep c4 for when it hits the knight.',
        },
      ],
      plan: 'c4 kicks the knight, and f4 backs up the e5 knight. Stockfish about +0.9.',
    },
    {
      id: 'wa-dxe5-g6',
      name: '4…dxe5 5.Nxe5 g6 6.Be2 Bg7 7.O-O',
      group: '4…dxe5 5.Nxe5',
      story: 'Black swaps on e5 and fianchettoes. Develop with Be2 and castle; c4 comes next.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'dxe5', 'Nxe5',
        {
          san: 'g6',
          why: 'Black fianchettoes before anything else.',
        },
        {
          san: 'Be2',
          why: 'Develop the bishop to e2, ready to castle.',
          detail: '6.Bc4 is a touch stronger (Stockfish about +0.5 against +0.35), but Be2 keeps to one plan.',
        },
        {
          san: 'Bg7',
          why: 'The bishop comes to g7 and looks down the long diagonal at e5.',
          arrows: ['g7e5:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: the d4 pawn guards your knight.',
          arrows: ['d4e5'],
        },
      ],
      plan:
        'After …O-O, c4 kicks the knight, and Nc3 and Be3 finish your development. This is calmer than the main lines: your edge is space. Stockfish about +0.3.',
    },
    {
      id: 'wa-dxe5-nd7-ke6',
      name: '4…dxe5 5.Nxe5 Nd7? 6.Nxf7! Kxf7 7.Qh5+ Ke6 8.c4 N5f6 9.d5+ Kd6 10.Qf7',
      group: '4…dxe5 5.Nxe5',
      story:
        'Black challenges the knight with …Nd7, but f7 is guarded only by the king. Sacrifice on f7, check on h5, and drive the king into the open.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'dxe5', 'Nxe5',
        {
          san: 'Nd7',
          why: 'Black challenges the knight, but leaves f7 with only the king to guard it.',
          arrows: ['d7e5:r', 'f7:r'],
        },
        {
          san: 'Nxf7',
          why: 'Sacrifice the knight on f7: Black\'s king is dragged into the open.',
          arrows: ['e5f7'],
          detail:
            'This is the known answer to …Nd7. After …Kxf7, Qh5+ hits the king and the d5 knight. If Black blocks with …g6, Qxd5+ takes the knight back and you are a pawn up. If the king steps to e6, c4 and d5+ keep it on the run. The quiet 6.Nf3 lets Black off (Stockfish about +0.5 against +1.25).',
          avoid: [
            {
              san: 'Bc4',
              why: '6.Bc4?! Nxe5 7.dxe5 c6: your knight is gone and Black is solid (Stockfish about +0.25 against +1.25).',
            },
          ],
        },
        {
          san: 'Kxf7',
          why: 'Black takes the knight.',
        },
        {
          san: 'Qh5+',
          why: 'Check, and the queen also hits the d5 knight.',
          arrows: ['h5f7:r', 'h5d5:r'],
        },
        {
          san: 'Ke6',
          why: 'The king steps up to guard the knight.',
        },
        {
          san: 'c4',
          why: 'Hit the knight again: the king has to keep guarding it.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'N5f6',
          why: 'The knight drops back with a hit on your queen.',
          arrows: ['f6h5:r'],
        },
        {
          san: 'd5+',
          why: 'Check with the pawn: the king is driven further forward.',
          arrows: ['d5e6:r'],
        },
        {
          san: 'Kd6',
          why: 'The only square for the king: …Nxd5 would lose the knight to cxd5+.',
        },
        {
          san: 'Qf7',
          why: 'Save the queen and keep it in Black\'s camp: on f7 it hits e7 and keeps the king from going back.',
          arrows: ['f7e7:r'],
          avoid: [
            {
              san: 'Nc3',
              why: '10.Nc3?? Nxh5: you forgot your queen was hit.',
            },
            {
              san: 'Qf3',
              why: '10.Qf3? e5 gives the king a safe home behind its pawns (Stockfish about −1.55 against +1.25).',
            },
          ],
        },
      ],
      plan:
        'You are a knight down for a pawn, so keep attacking. After …Ne5, Bf4 pins the knight to the king, and c5+ and Nc3 bring more pieces in. Black\'s queenside pieces are still at home. Stockfish about +1.45.',
    },
    {
      id: 'wa-dxe5-nd7-g6',
      name: '4…dxe5 5.Nxe5 Nd7? 6.Nxf7! Kxf7 7.Qh5+ g6 8.Qxd5+ e6 9.Qf3+',
      group: '4…dxe5 5.Nxe5',
      story: 'After the sacrifice, Black blocks the check with …g6, and Qxd5+ wins the piece back. You are a pawn up and Black\'s king is open.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'dxe5', 'Nxe5', 'Nd7', 'Nxf7', 'Kxf7', 'Qh5+',
        {
          san: 'g6',
          why: 'Black blocks the check with the g-pawn, but leaves the d5 knight to its fate.',
        },
        {
          san: 'Qxd5+',
          why: 'Take the knight with check: you have your piece back and a pawn more.',
          arrows: ['h5d5'],
        },
        {
          san: 'e6',
          why: 'Black blocks the check with the e-pawn.',
        },
        {
          san: 'Qf3+',
          why: 'Check along the f-file, and the queen is safe on f3.',
          arrows: ['f3f7:r'],
          avoid: [
            {
              san: 'Qe4',
              why: '9.Qe4?! Bg7 10.Nc3 Re8 lets Black develop and hit your queen (Stockfish about +2.35 against +3.1).',
            },
          ],
        },
      ],
      plan:
        'You are a pawn up and Black\'s king has lost its cover. After …Nf6 or …Qf6, develop with Be3, Nd2 or Nc3 and Bd3, and castle. Stockfish about +3.0.',
    },
    {
      id: 'wa-dxe5-bf5',
      name: '4…dxe5 5.Nxe5 Bf5 6.c4 Nb6 7.Nc3 e6 8.g4! Bg6 9.h4',
      group: '4…dxe5 5.Nxe5',
      story: 'Black brings the bishop out before …c6. c4 kicks the knight at once, and after …e6 the f5 bishop has no way back: g4 and h4 hunt it down.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'dxe5', 'Nxe5',
        {
          san: 'Bf5',
          why: 'Black develops the bishop before the knight is kicked.',
        },
        {
          san: 'c4',
          why: 'Kick the knight: …Nb4 is met by Qa4+.',
          arrows: ['c4d5:r'],
          detail: 'After 6…Nb4 7.Qa4+ N4c6 8.d5, Black\'s pieces are pushed back, and you keep the same edge as after 6…Nb6.',
          avoid: [
            {
              san: 'Bd3',
              why: '6.Bd3?! Bxd3 7.Qxd3 Nd7 swaps off your good bishop and challenges e5 at once (Stockfish about +0.5 against +1.15).',
            },
          ],
        },
        {
          san: 'Nb6',
          why: 'The knight retreats to b6.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight: it guards e4 and d5.',
          arrows: ['c3e4', 'c3d5'],
        },
        {
          san: 'e6',
          why: 'Black plays …e6, shutting the f5 bishop\'s way back to c8.',
        },
        {
          san: 'g4',
          why: 'Hit the bishop: g6 is its only safe square.',
          arrows: ['g4f5:r'],
          detail: 'With the e6 pawn blocking the way back, the bishop is short of squares. The quiet 8.Be2 or 8.Be3 lets Black off (Stockfish about +1.0 to +1.4 against +3.5).',
          avoid: [
            {
              san: 'Be3',
              why: '8.Be3?! Nc6 9.Nxc6 bxc6: the bishop stays on f5 and Black is back in the game (Stockfish about +1.35 against +3.5).',
            },
          ],
        },
        {
          san: 'Bg6',
          why: 'The bishop drops back to g6.',
        },
        {
          san: 'h4',
          why: 'Threaten h5, trapping the bishop on g6.',
          arrows: ['h4h5:b', 'e5g6:r'],
        },
      ],
      plan:
        'h5 next traps the bishop, so Black has to give it up for your knight: …f6 and Nxg6 hxg6 leave Black\'s kingside full of holes, and Bg2 hits b7. Stockfish about +4.9.',
    },
    {
      id: 'wa-dxe5-e6',
      name: '4…dxe5 5.Nxe5 e6 6.Qf3',
      group: '4…dxe5 5.Nxe5',
      story: 'Black plays …e6 and leaves f7 with only the king to guard it. Qf3 hits it twice.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'dxe5', 'Nxe5',
        {
          san: 'e6',
          why: 'Black frees the f8 bishop and guards the d5 knight a second time.',
          arrows: ['e6d5'],
        },
        {
          san: 'Qf3',
          why: 'Hit f7 with the queen and the knight together.',
          arrows: ['f3f7:r', 'e5f7:r'],
          detail: 'f7 is guarded only by the king, so Black has to spend a move on it: …Qf6, …Qe7, …f6 or …Nf6.',
          avoid: [
            {
              san: 'Be2',
              why: '6.Be2?! Bd6 7.Nd2 Nd7: Black swaps off your knight and is fine (Stockfish about +0.45 against +1.05).',
            },
          ],
        },
      ],
      plan:
        'Black has to defend f7, and each answer needs its own reply. Against …Qf6, Qg3 keeps the queens on; against …Nf6, d4 is hit, so Be3 guards it; against …Qe7, Bb5+ and Bd3. Stockfish about +1.0.',
    },
    {
      id: 'wa-dxe5-nc6',
      name: '4…dxe5 5.Nxe5 Nc6 6.Bb5 Bd7 7.Bxc6',
      group: '4…dxe5 5.Nxe5',
      story: 'Black offers to swap knights. Pin the c6 knight with Bb5, then take on c6 before …Nxe5 wins your bishop.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'dxe5', 'Nxe5',
        {
          san: 'Nc6',
          why: 'Black challenges the e5 knight with a knight.',
          arrows: ['c6e5:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight to the king: …Nxe5 is not possible.',
          arrows: ['b5c6:r'],
          detail: '6.Nxc6 bxc6 is simpler but lets Black off (Stockfish about +0.8 against +1.65).',
        },
        {
          san: 'Bd7',
          why: 'Black breaks the pin with the bishop.',
        },
        {
          san: 'Bxc6',
          why: 'Swap on c6 at once: otherwise …Nxe5 and …Bxb5 win your bishop.',
          arrows: ['b5c6'],
          avoid: [
            {
              san: 'O-O',
              why: '7.O-O?? Nxe5 8.dxe5 Bxb5: Black has won a piece.',
            },
          ],
        },
      ],
      plan: 'After …Bxc6, Qf3 hits f7 twice, and …f6 Nxc6 bxc6 leaves Black with broken pawns. Stockfish about +2.7.',
    },

    // ─────────────────────────────── 4...g6 5.Be2
    {
      id: 'wa-g6-cxd6',
      name: '4…g6 5.Be2 Bg7 6.c4 Nb6 7.exd6 cxd6 8.h3',
      group: '4…g6 5.Be2',
      story: 'Black fianchettoes to hit your centre from g7. Kick the knight, swap on d6 before e5 falls, and stop …Bg4 with h3.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3',
        {
          san: 'g6',
          why: 'Black fianchettoes: the g7 bishop will hit your centre from a distance.',
        },
        {
          san: 'Be2',
          why: 'Develop the bishop: castling comes next.',
          detail: 'A deliberate choice: 5.c4 and 5.Bc4 are a little stronger (Stockfish about +0.9 against +0.55), but Be2, c4 and exd6 keeps to the plan of the other lines.',
        },
        {
          san: 'Bg7',
          why: 'The bishop takes its place on g7.',
          arrows: ['g7e5:r'],
        },
        {
          san: 'c4',
          why: 'Kick the knight now: you want c4 in before you release with exd6.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'O-O',
              why: '6.O-O?! dxe5 7.Nxe5 O-O: Black is developed and your centre has gone (Stockfish about +0.3 against +0.7).',
            },
          ],
        },
        {
          san: 'Nb6',
          why: 'The knight goes back to b6 once more.',
        },
        {
          san: 'exd6',
          why: 'Swap on d6 at once: e5 was hit by the d6 pawn and the g7 bishop, with …Nc6 to come.',
          arrows: ['e5d6'],
          avoid: [
            {
              san: 'h3',
              why: '7.h3? dxe5 8.Nxe5 Bxe5 9.dxe5 Qxd1+ 10.Bxd1: the queens are off and your e5 pawn is weak (Stockfish about −0.55 against +0.7).',
            },
            {
              san: 'O-O',
              why: '7.O-O?! dxe5 8.Nxe5 c5: d4 can\'t hold (Stockfish about +0.1 against +0.7).',
            },
          ],
        },
        {
          san: 'cxd6',
          why: 'Black takes back with the c-pawn.',
        },
        {
          san: 'h3',
          why: 'Stop …Bg4 before it can pin your knight.',
          arrows: ['h3g4'],
          detail:
            'The f3 knight guards d4. If Black pins it with …Bg4 and swaps it off, d4 is in trouble.',
          avoid: [
            {
              san: 'Nc3',
              why: '8.Nc3?! Bg4 pins the knight that guards d4 (Stockfish about +0.3 against +0.75).',
            },
          ],
        },
      ],
      plan: 'Black castles. Then Nc3, castle and Be3. When the knight comes to c6, d5 kicks it. Stockfish about +0.8.',
    },
    {
      id: 'wa-g6-exd6',
      name: '4…g6 5.Be2 Bg7 6.c4 Nb6 7.exd6 exd6 8.Bg5',
      group: '4…g6 5.Be2',
      story: 'Black takes back on d6 with the e-pawn. Bg5 hits the queen at once, and …f6 blocks Black\'s own bishop.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'g6', 'Be2', 'Bg7', 'c4', 'Nb6', 'exd6',
        {
          san: 'exd6',
          why: 'Black takes back with the e-pawn, opening the e-file.',
        },
        {
          san: 'Bg5',
          why: 'Hit the queen: Black has to answer it, and …f6 shuts in the g7 bishop.',
          arrows: ['g5d8:r'],
          detail: 'The quieter 8.h3 and 8.Nc3 are fine but less testing (Stockfish about +0.75 against +1.2).',
        },
      ],
      plan:
        'After …f6, drop back with Be3: Black\'s g7 bishop is blocked by its own pawn. Then Nc3 and castle. Stockfish about +1.3.',
    },

    // ─────────────────────────────── 4...Nc6 5.c4
    {
      id: 'wa-nc6-exd6-bg4',
      name: '4…Nc6 5.c4 Nb6 6.exd6 exd6 7.Nc3 Bg4 8.Be2',
      group: '4…Nc6 5.c4',
      story:
        'Black hits e5 and d4 with the knight at once. Kick the d5 knight, swap on d6, and develop. Against …Bg4, Be2 breaks the pin.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3',
        {
          san: 'Nc6',
          why: 'Black hits e5 and d4 with the knight at once.',
          arrows: ['c6e5:r', 'c6d4:r'],
        },
        {
          san: 'c4',
          why: 'Kick the knight first: Black\'s pieces are lining up against e5.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'Be2',
              why: '5.Be2? dxe5 6.Nxe5 Nxe5 7.dxe5 g6: the swaps leave your e5 pawn alone and weak (Stockfish about 0.0 against +0.85).',
            },
          ],
        },
        {
          san: 'Nb6',
          why: 'The knight drops back to b6, still hitting c4.',
        },
        {
          san: 'exd6',
          why: 'Release the tension: your centre is no longer a target.',
          arrows: ['e5d6'],
          detail: '6.e6!? gives a pawn and 6.Nc3 keeps the tension (Stockfish rates both about +0.85 against +0.7), but exd6 is the simple choice.',
          avoid: [
            {
              san: 'd5',
              why: '6.d5? Nxe5 7.Nxe5 dxe5: you have lost the e5 pawn (Stockfish about −0.7 against +0.7).',
            },
          ],
        },
        {
          san: 'exd6',
          why: 'Black takes back with the e-pawn, freeing the f8 bishop.',
        },
        {
          san: 'Nc3',
          why: 'Develop: the knight guards d5 and e4.',
          arrows: ['c3d5', 'c3e4'],
        },
        {
          san: 'Bg4',
          why: 'Black pins your knight, adding to the pressure on d4.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'Be2',
          why: 'Break the pin, and castle next.',
          arrows: ['e2f3'],
          detail: '8.Be3 is just as good (Stockfish about +0.9 for both).',
          avoid: [
            {
              san: 'h3',
              why: '8.h3?! Bxf3 and you have to take with the g-pawn: 9.Qxf3? Nxd4 hits your queen and wins d4 (Stockfish about +0.45 against +0.9).',
            },
          ],
        },
      ],
      plan:
        'After …Be7, d5 kicks the knight at once: …Ne5 Nxe5 Bxe2 Qxe2 dxe5, then Be3 and castle. Don\'t castle first: …Bxf3 Bxf3 Nxc4 wins your c4 pawn, as the e2 bishop no longer guards it. Stockfish about +0.9.',
    },
    {
      id: 'wa-nc6-exd6-be7',
      name: '4…Nc6 5.c4 Nb6 6.exd6 exd6 7.Nc3 Be7 8.Be2',
      group: '4…Nc6 5.c4',
      story: 'Black develops the bishop to e7. Be2 and castle: you have more space.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Nc6', 'c4', 'Nb6', 'exd6', 'exd6', 'Nc3',
        {
          san: 'Be7',
          why: 'Black gets the f8 bishop out to e7.',
        },
        {
          san: 'Be2',
          why: 'Develop the bishop and castle next.',
        },
      ],
      plan: 'Castle and h3, which keeps the c8 bishop off g4. If …Bg4 comes first, d5 at once, as in the 7…Bg4 line. Stockfish about +0.7.',
    },
    {
      id: 'wa-nc6-cxd6-ne5',
      name: '4…Nc6 5.c4 Nb6 6.exd6 cxd6 7.d5 Ne5 8.Nxe5 dxe5 9.a4',
      group: '4…Nc6 5.c4',
      story:
        'Black takes back with the c-pawn. d5 kicks the c6 knight, you swap on e5, and a4–a5 drives the other knight away.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Nc6', 'c4', 'Nb6', 'exd6',
        {
          san: 'cxd6',
          why: 'Black takes back with the c-pawn, keeping the e-pawn at home.',
        },
        {
          san: 'd5',
          why: 'Kick the c6 knight: the d5 pawn is guarded by c4.',
          arrows: ['d5c6:r', 'c4d5'],
          avoid: [
            {
              san: 'Be2',
              why: '7.Be2?! e5 lets Black build a centre first, and after 8.d5 Nb8 the knight comes back via d7 (Stockfish about +0.85 against +1.45).',
            },
          ],
        },
        {
          san: 'Ne5',
          why: 'The knight jumps into the centre.',
        },
        {
          san: 'Nxe5',
          why: 'Swap knights: Black has to take back with the d-pawn.',
          avoid: [
            {
              san: 'Nd4',
              why: '8.Nd4?! Bg4 hits your queen, and Black develops with gain (Stockfish about +0.7 against +1.85).',
            },
          ],
        },
        {
          san: 'dxe5',
          why: 'Black takes back.',
        },
        {
          san: 'a4',
          why: 'Push the a-pawn: a5 next drives the b6 knight away from c4 and d5.',
          arrows: ['a4a5:b', 'b6c4:r'],
          detail: 'Slower moves such as 9.Nc3 or 9.Bd3 let Black settle with …e6 (Stockfish about +0.85 against +1.75).',
          avoid: [
            {
              san: 'c5',
              why: '9.c5? Nxd5 10.Bb5+ Bd7 11.Qxd5 Bxb5: Black has won a pawn (Stockfish about 0.0 against +1.75).',
            },
          ],
        },
      ],
      plan:
        'If …a5, c5 hits the knight again, and it has no good square: …Nxd5 runs into Bb5+ and Qxd5. If …e6, a5 drives the knight to d7, and d6 cramps Black. Stockfish about +2.1.',
    },
    {
      id: 'wa-nc6-cxd6-nb8',
      name: '4…Nc6 5.c4 Nb6 6.exd6 cxd6 7.d5 Nb8 8.Nc3',
      group: '4…Nc6 5.c4',
      story: 'Black retreats the knight all the way home. Develop: you are well ahead.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Nc6', 'c4', 'Nb6', 'exd6', 'cxd6', 'd5',
        {
          san: 'Nb8',
          why: 'The knight goes all the way back home.',
        },
        {
          san: 'Nc3',
          why: 'Develop: Black has lost time with both knights.',
          arrows: ['c3d5'],
        },
      ],
      plan: 'Be2, castle and Be3. If …e5, you can take en passant with dxe6 and open lines while Black is behind. Stockfish about +1.55.',
    },

    // ─────────────────────────────── Other 4th moves
    {
      id: 'wa-bf5',
      name: '4…Bf5 5.Bd3 Bxd3 6.Qxd3 e6 7.O-O',
      group: 'Other 4th moves',
      story: 'Black puts the bishop on f5. Offer to swap it with Bd3, take back with the queen, and castle.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3',
        {
          san: 'Bf5',
          why: 'Black develops the bishop to f5.',
        },
        {
          san: 'Bd3',
          why: 'Offer to swap bishops: the f5 bishop is one of Black\'s best pieces.',
          arrows: ['d3f5:r'],
          avoid: [
            {
              san: 'c4',
              why: '5.c4?! Nb4 6.Na3 e6: the knight eyes c2 and d3, and Black is fine (Stockfish about −0.1 against +0.6).',
            },
          ],
        },
        {
          san: 'Bxd3',
          why: 'Black takes the offer and swaps bishops.',
        },
        {
          san: 'Qxd3',
          why: 'Take back with the queen, which now guards d4 and e4.',
          avoid: [
            {
              san: 'cxd3',
              why: '6.cxd3?! dxe5 7.dxe5 Nc6: the d3 pawn is weak and e5 is hard to hold (Stockfish about −0.3 against +0.55).',
            },
          ],
        },
        {
          san: 'e6',
          why: 'Black plays …e6, freeing the f8 bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle, then kick the knight with c4.',
        },
      ],
      plan:
        'c4 next kicks the knight. If Black swaps on e5, take back with the pawn, then Qe2 and Rd1 on the open d-file. Stockfish about +0.65.',
    },
    {
      id: 'wa-nb6-a5',
      name: '4…Nb6 5.a4 a5 6.Nc3',
      group: 'Other 4th moves',
      story: 'Black drops the knight back to b6 early. a4 threatens a5; after …a5, develop with Nc3.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3',
        {
          san: 'Nb6',
          why: 'Black drops the knight back before c4 can hit it.',
        },
        {
          san: 'a4',
          why: 'Threaten a5, kicking the knight again.',
          arrows: ['a4a5:b', 'a5b6:r'],
          detail: '5.Nc3 and 5.exd6 are simpler but less strong (Stockfish about +0.7 and +0.6 against +0.9).',
          avoid: [
            {
              san: 'Be2',
              why: '5.Be2?! dxe5 6.Nxe5 g6: Black gets the fianchetto in comfortably (Stockfish about +0.5 against +0.9).',
            },
          ],
        },
        {
          san: 'a5',
          why: 'Black stops a5 with a pawn of its own.',
        },
        {
          san: 'Nc3',
          why: 'Develop the queen\'s knight.',
          arrows: ['c3b5:b'],
        },
      ],
      plan:
        'Against …g6, swap with exd6; against …Bg4, h3 asks the bishop at once. Then develop and castle: Black\'s knight on b6 is a long way from the kingside. Stockfish about +1.05.',
    },
    {
      id: 'wa-nb6-dxe5',
      name: '4…Nb6 5.a4 dxe5 6.a5',
      group: 'Other 4th moves',
      story: 'Black swaps on e5 instead of stopping a5. Push a5 at once: the knight has to move again before you take back.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3', 'Nb6', 'a4',
        {
          san: 'dxe5',
          why: 'Black swaps on e5 and lets the a-pawn come.',
        },
        {
          san: 'a5',
          why: 'Kick the knight again: you can take back on e5 next move.',
          arrows: ['a5b6:r'],
          detail: '6.Nxe5 is simpler but lets the knight stay on b6 (Stockfish about +0.75 against +1.2).',
        },
      ],
      plan: 'After …Nd5, Nxe5 takes the pawn back. After …N6d7, take back with dxe5: Nxe5? lets Black swap knights and queens. Black\'s knight has now moved four times. Stockfish about +1.2.',
    },
    {
      id: 'wa-e6',
      name: '4…e6 5.c4 Nb6 6.exd6 cxd6 7.Bd3',
      group: 'Other 4th moves',
      story: 'Black plays a French-style …e6. Kick the knight, swap on d6, and develop with Bd3, Nc3 and castling.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3',
        {
          san: 'e6',
          why: 'Black plays …e6, backing up the knight as in a French.',
          arrows: ['e6d5'],
        },
        {
          san: 'c4',
          why: 'Kick the knight while it has no good square.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'The knight goes back to b6, its usual square.',
        },
        {
          san: 'exd6',
          why: 'Swap on d6 before …dxe5 frees Black\'s game.',
          arrows: ['e5d6'],
          avoid: [
            {
              san: 'Be2',
              why: '6.Be2? dxe5 7.Nxe5 c5: Black hits d4 at once (Stockfish about +0.45 against +1.3).',
            },
          ],
        },
        {
          san: 'cxd6',
          why: 'Black recaptures towards the centre.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop to d3, aiming at Black\'s kingside.',
          arrows: ['d3h7:b'],
        },
      ],
      plan: 'Castle, Nc3 and Re1: you have more space and the easier development. Stockfish about +1.25.',
    },
    {
      id: 'wa-c5',
      name: '4…c5 5.c4 Nb6 6.exd6',
      group: 'Other 4th moves',
      story: 'Black hits d4 with the c-pawn. Kick the knight, then swap on d6, as in the other lines.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'Nf3',
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c4',
          why: 'Kick the knight before dealing with d4.',
          arrows: ['c4d5:r'],
          detail: '5.Bb5+ is a little stronger (Stockfish about +1.2 against +1.0), but c4 keeps to the plan.',
        },
        {
          san: 'Nb6',
          why: 'Back goes the knight to b6.',
        },
        {
          san: 'exd6',
          why: 'Swap on d6, as in the other lines: Black has to choose how to take back.',
          arrows: ['e5d6'],
          detail: '6.dxc5 dxc5 7.Qxd8+ is simpler but a little weaker (Stockfish about +1.45 against +1.75).',
          avoid: [
            {
              san: 'd5',
              why: '6.d5?! dxe5 gives Black your e5 pawn for little (Stockfish about +0.7 against +1.75).',
            },
          ],
        },
      ],
      plan: 'After …exd6, dxc5 dxc5 Qxd8+ swaps queens and leaves Black\'s king in the middle. After …Qxd6, Nc3, and Qxd4 if Black swaps on d4. After …cxd4, c5 kicks the knight, then Qxd4. Stockfish about +1.75.',
    },

    // ─────────────────────────────── Other 3rd moves
    {
      id: 'wa-3e6',
      name: '3…e6 4.c4: into the French',
      group: 'Other 3rd moves',
      story: 'Black backs up the knight with …e6. c4 kicks it, and you are in a position from your French repertoire.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'e6',
          why: 'Black backs up the d5 knight with …e6, as in a French.',
          arrows: ['e6d5'],
        },
        {
          san: 'c4',
          why: 'Kick the knight: this is a position from your French repertoire.',
          arrows: ['c4d5:r'],
          detail:
            '4.Nf3 is just as good, but 1.e4 e6 2.d4 Nf6 3.e5 Nd5 4.c4 reaches the same position, so c4 keeps your two repertoires in step.',
        },
      ],
      plan:
        'This is your French line 2…Nf6 3.e5 Nd5 4.c4. After …Nb6, Nf3, Bd3, Nc3 and castle; if …d6, exd6 cxd6 leaves Black with less space. Stockfish about +1.1.',
    },
    {
      id: 'wa-3nb6-d6',
      name: '3…Nb6 4.Nf3 d6 5.a4: back to 4…Nb6',
      group: 'Other 3rd moves',
      story: 'Black retreats the knight before playing …d6. After 4.Nf3 d6 you are in the 4…Nb6 line, and a4 threatens a5.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'Nb6',
          why: 'Black drops the knight back to b6 at once.',
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight: a4 or c4 can kick the b6 knight later.',
          arrows: ['f3e5', 'f3d4'],
        },
        {
          san: 'd6',
          why: 'Black hits e5: this is 4…Nb6 by another move order.',
          arrows: ['d6e5:r'],
        },
        'a4',
      ],
      plan: 'The same position as 4.Nf3 Nb6 5.a4: after …a5, Nc3; after …dxe5, a5 kicks the knight again before you take back on e5.',
    },
    {
      id: 'wa-3nb6-d5',
      name: '3…Nb6 4.Nf3 d5 5.Bd3 Bg4 6.h3',
      group: 'Other 3rd moves',
      story: 'Black blocks the centre with …d5. Develop with Bd3, and ask the g4 bishop with h3.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'Nb6', 'Nf3',
        {
          san: 'd5',
          why: 'Black blocks the centre with …d5.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop to d3, where it eyes h7.',
          arrows: ['d3h7:b'],
        },
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop: if it takes on f3, you get the bishop pair.',
          arrows: ['h3g4:r'],
          avoid: [
            {
              san: 'O-O',
              why: '6.O-O?! e6 7.h3 Bh5: Black keeps the pin, and …c5 is coming (Stockfish about +0.5 against +1.25).',
            },
          ],
        },
      ],
      plan:
        'After …Bxf3 Qxf3, Be3 and c3 build a solid centre, and you have the bishop pair. Black\'s knight on b6 is out of play. Stockfish about +1.3.',
    },
    {
      id: 'wa-3nb6-e6',
      name: '3…Nb6 4.Nf3 e6 5.Bd3',
      group: 'Other 3rd moves',
      story: 'Black plays …e6 with the knight on b6. Develop with Bd3 and castle.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'Nb6', 'Nf3',
        {
          san: 'e6',
          why: 'Black plays …e6, opening the f8 bishop.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop towards Black\'s king.',
          arrows: ['d3h7:b'],
        },
      ],
      plan: 'Castle, then c3 or Nbd2. If …c5, dxc5 Bxc5 leaves Black\'s knight on b6 misplaced. Stockfish about +1.35.',
    },
    {
      id: 'wa-3b5',
      name: '3…b5 4.Bxb5 c5 5.c4 cxd4 6.Qxd4 Nb4 7.Qd1',
      group: 'Other 3rd moves',
      story:
        'The O\'Sullivan Gambit: take the pawn, then kick the knight with c4 before …Qa5+ can hit your b5 bishop. After …Nb4, drop the queen back to guard c2.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'b5',
          why: 'Black offers the b-pawn, hoping for quick play.',
        },
        {
          san: 'Bxb5',
          why: 'Take the pawn.',
          detail: 'Black hopes for …c5 and …Qa5+ tricks against the b5 bishop, which has no guard. Keep that check in mind.',
        },
        {
          san: 'c5',
          why: 'Black hits d4 and opens a path for the queen to a5.',
          arrows: ['c5d4:r', 'd8a5:b'],
        },
        {
          san: 'c4',
          why: 'Kick the knight before Black can use the check on a5.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'dxc5',
              why: '5.dxc5? Qa5+ 6.Nd2 Qxb5: the check wins your bishop (Stockfish about −1.6 against +1.95).',
            },
            {
              san: 'Nf3',
              why: '5.Nf3? Qa5+ wins the b5 bishop too (Stockfish about 0.0 against +1.95).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'Black takes on d4 instead of moving the knight.',
        },
        {
          san: 'Qxd4',
          why: 'Take back with the queen: the d5 knight is hit twice and guarded by nothing.',
          arrows: ['d4d5:r', 'c4d5:r'],
          avoid: [
            {
              san: 'cxd5',
              why: '6.cxd5? Qa5+ picks up the b5 bishop (Stockfish about −0.3 against +2.15).',
            },
          ],
        },
        {
          san: 'Nb4',
          why: 'The knight jumps to b4 and threatens …Nc2+, forking your king, queen and rook.',
          arrows: ['b4c2:r'],
        },
        {
          san: 'Qd1',
          why: 'Drop the queen back: it guards c2, and you stay a pawn up.',
          arrows: ['d1c2'],
          avoid: [
            {
              san: 'Nc3',
              why: '7.Nc3?? Nc2+ forks your king and queen.',
            },
          ],
        },
      ],
      plan:
        'You are a pawn up. a3 drives the b4 knight back, then Nc3, Nf3 and castle. If …Qc7 hits e5, guard it with f4 or Nf3. Stockfish about +2.65.',
    },
    {
      id: 'wa-3nc6-d6',
      name: '3…Nc6 4.c4 Nb6 5.d5 Nxe5 6.c5 Nbc4 7.Qd4 d6 8.Bxc4',
      group: 'Other 3rd moves',
      story:
        'Black develops the knight to c6, where your pawns can reach it. c4 and d5 chase both knights, c5 kicks one again, and Qd4 wins a piece.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'Nc6',
          why: 'Black brings out the other knight against d4 and e5.',
          arrows: ['c6d4:r', 'c6e5:r'],
        },
        {
          san: 'c4',
          why: 'Kick the d5 knight: then d5 will kick the other one.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'The d5 knight drops back to b6.',
        },
        {
          san: 'd5',
          why: 'Push d5: the c6 knight has to move, and taking on e5 runs into c5.',
          arrows: ['d5c6:r', 'c4c5:b'],
        },
        {
          san: 'Nxe5',
          why: 'Black grabs the e5 pawn.',
        },
        {
          san: 'c5',
          why: 'Kick the b6 knight: it is short of squares.',
          arrows: ['c5b6:r'],
        },
        {
          san: 'Nbc4',
          why: 'The knight jumps to c4, where the e5 knight guards it.',
        },
        {
          san: 'Qd4',
          why: 'Hit both knights: c4 is also attacked by your f1 bishop.',
          arrows: ['d4c4:r', 'd4e5:r', 'f1c4:r'],
          detail: 'The knights guard each other, but c4 is attacked twice and guarded once, so Bxc4 is coming.',
          avoid: [
            {
              san: 'f4',
              why: '7.f4?! e6 8.Qd4 d6 gives Black time to guard both knights (Stockfish about +2.3 against +3.3).',
            },
          ],
        },
        {
          san: 'd6',
          why: 'Black hits the c5 pawn, hoping to free the knights.',
          arrows: ['d6c5:r'],
        },
        {
          san: 'Bxc4',
          why: 'Take the c4 knight: it was attacked twice and guarded once.',
          arrows: ['f1c4'],
          avoid: [
            {
              san: 'f4',
              why: '8.f4? dxc5 lets the knights off the hook (Stockfish about +1.3 against +5.1).',
            },
          ],
        },
      ],
      plan:
        'After …Nxc4 Qxc4 you are a piece for a pawn up. Black may win c5 as well with …dxc5, but develop with Nf3, Nc3 and castle: the extra piece decides. Stockfish about +5.5.',
    },
    {
      id: 'wa-3nc6-b5',
      name: '3…Nc6 4.c4 Nb6 5.d5 Nxe5 6.c5 Nbc4 7.Qd4 b5 8.cxb6',
      group: 'Other 3rd moves',
      story: 'Black guards the c4 knight with …b5. Take en passant: the guard is gone, and c4 falls.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4', 'Nc6', 'c4', 'Nb6', 'd5', 'Nxe5', 'c5', 'Nbc4', 'Qd4',
        {
          san: 'b5',
          why: 'Black guards the c4 knight with a pawn.',
          arrows: ['b5c4'],
        },
        {
          san: 'cxb6',
          why: 'Take en passant: the c5 pawn captures the b-pawn as if it had moved one square.',
          arrows: ['c5b6'],
          detail:
            'A pawn on your fifth rank can take an enemy pawn that has just moved two squares past it, as if it had moved only one. Now c4 is attacked twice again and guarded once.',
        },
      ],
      plan: 'After …axb6, Bxc4 Nxc4 Qxc4 wins a piece. Stockfish about +3.9.',
    },
    {
      id: 'wa-3c5',
      name: '3…c5 4.dxc5 e6 5.c4',
      group: 'Other 3rd moves',
      story: 'Black hits d4 with the c-pawn. Take on c5, and kick the knight before Black wins the pawn back.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn instead of playing …d6.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'dxc5',
          why: 'Take the pawn: Black has to spend time winning it back.',
          arrows: ['d4c5'],
          avoid: [
            {
              san: 'c3',
              why: '4.c3 reaches the Alapin position from your Sicilian repertoire, where Black is comfortable. Here you can do much better (Stockfish about +0.05 against +1.3).',
            },
          ],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop to take back on c5.',
          arrows: ['f8c5:b'],
        },
        {
          san: 'c4',
          why: 'Kick the knight before Black can win the pawn back in comfort.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'Nf3',
              why: '5.Nf3?! Bxc5 and Black is comfortable (Stockfish about +0.8 against +1.25).',
            },
          ],
        },
      ],
      plan:
        'The knight has to move. Then Nc3, Nf3 and Be3, which guards c5. Black wins the pawn back with …Bxc5 sooner or later, but you keep the space and the lead in development. Stockfish about +1.6.',
    },
    {
      id: 'wa-3g6',
      name: '3…g6 4.c4 Nb6 5.c5 Nd5 6.Bc4',
      group: 'Other 3rd moves',
      story: 'Black fianchettoes before challenging e5. Chase the knight with c4 and c5, and hit it again with Bc4.',
      moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'd4',
        {
          san: 'g6',
          why: 'Black fianchettoes before challenging e5.',
        },
        {
          san: 'c4',
          why: 'Kick the knight while Black hasn\'t hit e5 with …d6.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'Back to b6 goes the knight.',
        },
        {
          san: 'c5',
          why: 'Kick it again: the knight has to go back to d5, where it is a target.',
          arrows: ['c5b6:r'],
          avoid: [
            {
              san: 'Nf3',
              why: '5.Nf3?! d6 6.exd6 cxd6: Black\'s pieces hit d4 (Stockfish about +0.55 against +1.35).',
            },
            {
              san: 'f4',
              why: '5.f4?! d6 hits the head of your pawns, and they all need guarding (Stockfish about +0.95 against +1.35).',
            },
          ],
        },
        {
          san: 'Nd5',
          why: 'The knight goes back to d5.',
        },
        {
          san: 'Bc4',
          why: 'Hit the d5 knight: …e6 or …c6 must guard it.',
          arrows: ['c4d5:r'],
        },
      ],
      plan: 'After …c6 or …e6, Nc3 and Nf3. Black\'s knight has moved four times. Stockfish about +1.5.',
    },

    // ─────────────────────────────── Other 2nd moves
    {
      id: 'wa-ng8-d6',
      name: '2…Ng8 3.d4 d6 4.Nf3 dxe5 5.Nxe5',
      group: 'Other 2nd moves',
      story: 'Black retreats the knight all the way home. Take the centre with d4 and develop: you are two moves up.',
      moves: [
        'e4', 'Nf6', 'e5',
        {
          san: 'Ng8',
          why: 'Black retreats the knight all the way home.',
        },
        {
          san: 'd4',
          why: 'Take the centre: Black has lost two moves.',
          arrows: ['d4e5'],
        },
        {
          san: 'd6',
          why: 'Black hits e5 with the d-pawn.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard e5.',
          arrows: ['f3e5'],
        },
        {
          san: 'dxe5',
          why: 'Black swaps on e5.',
        },
        {
          san: 'Nxe5',
          why: 'Take back with the knight.',
        },
      ],
      plan:
        'Develop fast with Bc4 or Bd3, and castle. If …Nd7, Qf3 hits f7 and makes Black swap on e5. Stockfish about +1.05.',
    },
    {
      id: 'wa-ng8-e6',
      name: '2…Ng8 3.d4 e6 4.Nf3',
      group: 'Other 2nd moves',
      story: 'Black plays …e6 with the knight back on g8. After …d5 you have a French Advance in which you are two moves up: Nf3 is out and it is your move.',
      moves: [
        'e4', 'Nf6', 'e5', 'Ng8', 'd4',
        {
          san: 'e6',
          why: 'Black plays …e6 with the knight back on g8.',
        },
        {
          san: 'Nf3',
          why: 'Develop: if …d5, it is a French Advance with two extra moves for you.',
          arrows: ['f3d4', 'f3e5'],
          avoid: [
            {
              san: 'c4',
              why: '4.c4?! d6 5.exd6 Bxd6: Black gets a comfortable game (Stockfish about +0.3 against +1.15).',
            },
          ],
        },
      ],
      plan:
        'After …d5, Bd3, c3 and castle, holding d4 as in your French repertoire. Stockfish about +1.25.',
    },
    {
      id: 'wa-ng8-d5',
      name: '2…Ng8 3.d4 d5 4.c4',
      group: 'Other 2nd moves',
      story: 'Black blocks the centre with …d5. Hit it at once with c4: Black\'s pieces are all at home.',
      moves: [
        'e4', 'Nf6', 'e5', 'Ng8', 'd4',
        {
          san: 'd5',
          why: 'Black puts a pawn on d5, blocking the centre.',
        },
        {
          san: 'c4',
          why: 'Hit d5 at once: Black\'s pieces are all at home.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'Nf3',
              why: '4.Nf3?! Bf5 5.Be2 e6: Black gets a solid set-up with the bishop outside the pawn chain (Stockfish about +0.8 against +1.25).',
            },
          ],
        },
      ],
      plan:
        'After …e6, cxd5 exd5, then Nc3, Nf3 and Bd3. After …dxc4, Bxc4, and you are far ahead in development. Stockfish about +1.35.',
    },
    {
      id: 'wa-ne4',
      name: '2…Ne4 3.d4 e6 4.Nh3',
      group: 'Other 2nd moves',
      story: 'Black puts the knight on e4, where it has few squares. Take c5 from it with d4, and develop with Nh3: f2 is guarded, and the f-pawn stays free to chase the knight.',
      moves: [
        'e4', 'Nf6', 'e5',
        {
          san: 'Ne4',
          why: 'Black puts the knight on e4, where it has few safe squares.',
        },
        {
          san: 'd4',
          why: 'Take the centre, and take c5 from the knight.',
          arrows: ['d4c5', 'd4e5'],
        },
        {
          san: 'e6',
          why: 'Black opens the f8 bishop and the queen\'s way to h4.',
          arrows: ['d8h4:b'],
        },
        {
          san: 'Nh3',
          why: 'Develop the knight to h3: it guards f2, and your f-pawn stays free to kick the e4 knight.',
          arrows: ['h3f2', 'f2f3:b'],
          detail: 'On f3 the knight would block your f-pawn. 4.Bd3, hitting the knight at once, is good too (Stockfish about +1.8 against +2.3).',
          avoid: [
            {
              san: 'Nd2',
              why: '4.Nd2?! Nxd2 5.Bxd2 c5: Black swaps off the stray knight and is fine (Stockfish about +0.75 against +2.3).',
            },
          ],
        },
      ],
      plan: 'After …d5, f3 leaves the e4 knight with no good square. After …h6, Qg4 hits g7, and f3 follows. Stockfish about +1.95.',
    },
  ],
};
