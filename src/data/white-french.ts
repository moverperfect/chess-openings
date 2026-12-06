import type { Repertoire } from './types';
import { whiteFrenchMeta } from './white-french.meta';

export const whiteFrenchRepertoire: Repertoire = {
  ...whiteFrenchMeta,
  intro:
    'Against 1…e6 you play 2.d4 and, after 2…d5, 3.e5: the Advance. The centre locks, you have space on the kingside, and the fight is over d4, the base of your pawn chain. ' +
    'After 3…c5, 4.c3 and 5.Nf3 give d4 three guards: the c3 pawn, the knight and the queen. Against …Qb6, play a3 and b4; against …Bd7, Be2 and castle. When Black swaps on d4, take back with the c-pawn: c3 is then free for your knight, and Na4 hits a queen on b6. ' +
    'Against Black\'s other third moves, develop with Nf3, or Bd3 against …f6. 2…c5 3.c3 is the Alapin from your Sicilian repertoire. Against the other second moves, take space with Nf3 and Bd3, and meet a knight on g6 or an early …g6 with h4.',
  principles: [
    {
      title: 'Push e5, then hold d4',
      body: '3.e5 locks the centre and takes f6 from Black\'s knight. Black hits the base of the chain, d4, with …c5, …Nc6, …Qb6 and a knight on f5, and its head, e5, with …f6. c3 and Nf3 hold d4, and Bb2, Be3 or a knight on c2 can add a guard.',
    },
    {
      title: 'Count the guards on d4',
      body: 'Before each move, count the Black pieces that hit d4 and yours that guard it. Your queen on d1 is a guard only while d2 and d3 are empty, and a bishop on b2 only while c3 is empty. That is why Be2 is often better than Bd3, and why Na4 often comes before Bd3 while the queen is on b6: if the count comes up short, Black wins the pawn with …Nxd4.',
    },
    {
      title: 'The Bb5+ trick',
      body: 'With your bishop on d3, …cxd4 cxd4 Nxd4? Nxd4 Qxd4 loses Black\'s queen to Bb5+: the bishop gives check and your queen takes on d4. It only works while d7 and c6 are empty. Once Black has played …Bd7, the trick is gone, and the bishop on d3 just blocks your queen.',
    },
    {
      title: 'Against …Qb6, a3 and b4',
      body: 'a3 gets ready for b4, which gains space and makes room for Bb2: once the c-pawns are swapped, the bishop guards d4. It also keeps Black\'s knight and bishop off b4. If Black shuts the queenside with …c4, put the knight on d2, castle and play on the kingside.',
    },
    {
      title: 'Na4 hits the queen',
      body: 'After …cxd4 cxd4, c3 is free for your knight. From c3 it jumps to a4 and hits a queen on b6, so Black can\'t use the queen against d4 for long. Play it before Bd3. If the queen goes to a5 with check, block with b4.',
    },
    {
      title: 'Space on the kingside',
      body: 'The e5 pawn cramps Black\'s king. A knight on f5 or g6 can be chased with g4 or h4–h5, and a bishop on d3 points at h7. When Black hits e5 with …f6, the e8–h5 diagonal opens, and Qh5+ can be strong.',
    },
  ],
  lines: [
    // ─────────────────────────────── 3...c5 4.c3 Nc6 5.Nf3 Qb6 6.a3
    {
      id: 'wf-main',
      name: '6…cxd4 7.cxd4 Nge7 8.Nc3 Nf5 9.Na4 Qa5+ 10.b4: the main line',
      group: '5…Qb6 6.a3',
      story:
        'Black piles up on d4 with …c5, …Nc6, …Qb6 and a knight on f5. Hold it with c3 and Nf3, take back on d4 with the pawn, and hit the queen with Na4. b4 blocks the check and Bb2 adds a third guard.',
      moves: [
        ...whiteFrenchMeta.trunk,
        {
          san: 'd4',
          why: 'Take the centre with a second pawn.',
          arrows: ['d4c5', 'd4e5'],
        },
        {
          san: 'd5',
          why: 'Black strikes at e4, with the e6 pawn backing up d5.',
          arrows: ['d5e4:r', 'e6d5'],
        },
        {
          san: 'e5',
          why: 'Push past: the Advance. The centre locks and you gain space on the kingside.',
          arrows: ['e5f6', 'e5d6'],
          detail:
            'e5 takes f6 from Black\'s knight, and the c8 bishop stays shut in behind e6. The price: Black can attack the base of your chain, d4, with …c5, and its head, e5, with …f6. 3.Nc3 is just as good, but it leads to the Winawer and the Classical, each with a lot of theory. The Advance gives you one structure and one plan.',
        },
        {
          san: 'c5',
          why: 'Black hits the base of your pawn chain at once.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'Back up d4 with a pawn, so that …cxd4 is met by cxd4.',
          arrows: ['c3d4'],
          avoid: [
            {
              san: 'dxc5',
              why: '4.dxc5?! Bxc5 gives up your d4 pawn and frees Black\'s dark-squared bishop (Stockfish about −0.45).',
            },
            {
              san: 'Nf3',
              why: '4.Nf3?! cxd4 5.Nxd4 lets the d-pawn go: you can\'t keep a pawn on d4, and e5 has lost its support (Stockfish about −0.1 against +0.3 for c3).',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Black adds a second attacker on d4.',
          arrows: ['c6d4:r', 'c5d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and give d4 a third guard: the c3 pawn, the knight and the queen.',
          arrows: ['f3d4', 'c3d4', 'd1d4'],
          avoid: [
            {
              san: 'Bd3',
              why: '5.Bd3? cuts your queen off from d4: 5…cxd4 6.cxd4 Nxd4 wins a pawn (Stockfish about −0.4).',
            },
          ],
        },
        {
          san: 'Qb6',
          why: 'Black hits b2 and lines up the queen behind the c5 pawn, against d4.',
          arrows: ['b6b2:r', 'c5d4:r'],
        },
        {
          san: 'a3',
          why: 'Prepare b4, which gains space and asks Black to decide about c5.',
          arrows: ['b2b4:b'],
          detail:
            'a3 also keeps Black\'s knight and bishop off b4. Against most replies the plan is b4 and Bb2: the bishop guards d4, and your b-pawn is no longer a target for the queen.',
          avoid: [
            {
              san: 'Be3',
              why: '6.Be3? leaves b2 to the queen: 6…Qxb2, and the a1 rook is hit too (Stockfish about −0.8).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'Black swaps pawns; once you take back, the c-file and the queen\'s path to d4 are open.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: you keep two pawns in the centre, and c3 is free for your knight.',
          arrows: ['b1c3:b'],
        },
        {
          san: 'Nge7',
          why: 'Black\'s knight heads for f5, to hit d4 a third time.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop the knight, ready to jump to a4 and hit the queen.',
          arrows: ['c3a4:b'],
          avoid: [
            {
              san: 'b4',
              why: '8.b4?! is natural after a3, but it doesn\'t develop a piece: after 8…Nf5 9.Bb2 Bd7 Black is comfortable (Stockfish about +0.1 against +0.75 for Nc3).',
            },
          ],
        },
        {
          san: 'Nf5',
          why: 'The knight reaches f5: d4 now has three attackers.',
          arrows: ['f5d4:r', 'c6d4:r', 'b6d4:r'],
        },
        {
          san: 'Na4',
          why: 'Hit the queen before Black can take on d4.',
          arrows: ['a4b6:r'],
          detail:
            'Count d4: three Black pieces attack it (both knights and the queen), and two of yours guard it (the f3 knight and your queen). Na4 makes the queen move first, and once it leaves b6, d4 is safe again.',
          avoid: [
            {
              san: 'Be2',
              why: '9.Be2? Nfxd4 wins the pawn: three attackers against two guards (Stockfish about −2).',
            },
          ],
        },
        {
          san: 'Qa5+',
          why: 'Black moves the queen with check, and it hits your knight on a4.',
          arrows: ['a5e1:r', 'a5a4:r'],
        },
        {
          san: 'b4',
          why: 'Block with a pawn, which gains space and hits the queen again.',
          arrows: ['b4a5:r'],
          detail:
            'The a3 pawn guards b4. 10.Bd2 also blocks, but b4 drives the queen back at once and keeps the bishop for b2, where it guards d4 (Stockfish about +1.15 against +0.75). 10…Nxb4? doesn\'t work: 11.axb4 Bxb4+ 12.Bd2 gives Black two pawns for the knight.',
        },
        {
          san: 'Qc7',
          why: 'The queen drops back to c7, where it eyes e5.',
          arrows: ['c7e5:r'],
        },
        {
          san: 'Bb2',
          why: 'Guard d4 a third time with the bishop.',
          arrows: ['b2d4'],
        },
      ],
      plan:
        'd4 now has three guards (the knight, the bishop and the queen) against two attackers. Rc1 takes the open c-file, then Bd3 and castle; with the queen gone from b6, Bd3 is safe. Bxf5 can remove Black\'s best knight. Your extra space on both wings gives you the easier game. Stockfish about +1.5.',
    },
    {
      id: 'wf-qb6-cxd4-qc7',
      name: 'Main line: 9…Qc7 10.Bf4',
      group: '5…Qb6 6.a3',
      story: 'The queen goes straight to c7 to hit e5. Bf4 gives e5 a guard of its own; keep the bishop off d3, where it would cut your queen off from d4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'cxd4', 'cxd4', 'Nge7', 'Nc3', 'Nf5', 'Na4',
        {
          san: 'Qc7',
          why: 'Black steps back to c7 at once, eyeing e5.',
          arrows: ['c7e5:r', 'c6e5:r'],
        },
        {
          san: 'Bf4',
          why: 'Give e5 a guard that has no other job.',
          arrows: ['f4e5'],
          detail:
            'The queen and the c6 knight hit e5, and …f6 is coming to hit it again. The d4 pawn and the f3 knight guard e5, but the knight is also one of d4\'s two guards, with your queen, against both Black knights. Bf4 adds a guard that isn\'t needed anywhere else.',
          avoid: [
            {
              san: 'b4',
              why: '10.b4?! is the club favourite, but 10…a5 hits the pawn at once, and Black\'s pieces get active (Stockfish about 0.0 against +0.75).',
            },
          ],
        },
      ],
      plan:
        'Black\'s break is …f6 against e5. Against …Bd7, g4 kicks the f5 knight; against …f6, Bb5 pins the c6 knight; against …a6, Rc1 lines up on the c6 knight, with the queen behind it. Then Be2 and castle. Not Bd3: it cuts your queen off from d4, and …Nxd4 wins the pawn. Stockfish about +0.8.',
    },
    {
      id: 'wf-qb6-cxd4-bd7',
      name: '7…Bd7 8.Nc3',
      group: '5…Qb6 6.a3',
      story: 'Black develops the bishop before the knight. Nc3 again, and Na4 next hits the queen.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'cxd4', 'cxd4',
        {
          san: 'Bd7',
          why: 'Black develops the bishop, keeping …Nge7 or …Rc8 for later.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight; a4 is its next stop.',
          arrows: ['c3a4:b'],
        },
      ],
      plan:
        'Na4 hits the queen at once, whether Black plays …Nge7 or …Rc8, and Bf4 guards e5 if the queen drops to c7. Then Be2 and castle. Bd3 only once the queen has left b6: with …Bd7 played, there is no Bb5+ trick. Stockfish about +0.7.',
    },
    {
      id: 'wf-qb6-cxd4-nh6',
      name: '7…Nh6 8.Nc3',
      group: '5…Qb6 6.a3',
      story: 'Black\'s knight takes the other road to f5. Nc3 again: after …Nf5, Na4 hits the queen.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'cxd4', 'cxd4',
        {
          san: 'Nh6',
          why: 'Black heads for f5 by way of h6.',
          arrows: ['h6f5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop the queen\'s knight: after …Nf5, Na4 is ready.',
          arrows: ['c3a4:b'],
          avoid: [
            {
              san: 'Bxh6',
              why: '8.Bxh6?! looks tempting, but 8…Qxb2 takes the pawn your bishop was guarding (Stockfish about 0.0 against +0.75).',
            },
          ],
        },
      ],
      plan:
        '8…Nf5 9.Na4 is the same position as the main line (7…Nge7 8.Nc3 Nf5 9.Na4), and the queen has to move. Stockfish about +0.7.',
    },
    {
      id: 'wf-qb6-bd7',
      name: '6…Bd7 7.b4 cxd4 8.cxd4 Nge7 9.Nc3 Nf5 10.Na4',
      group: '5…Qb6 6.a3',
      story: 'Black develops the bishop quietly. b4 gains space; after the swap on d4, Nc3–a4 hits the queen and Bb2 guards d4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3',
        {
          san: 'Bd7',
          why: 'Black develops the bishop and gets ready for …Rc8 or …Nge7.',
        },
        {
          san: 'b4',
          why: 'Gain space on the queenside and make room for Bb2.',
          arrows: ['b4c5:r'],
          detail:
            'If Black swaps on d4, take back with the c-pawn; the bishop goes to b2 to guard d4. If …c4, the queenside is shut, and your play is on the kingside.',
          avoid: [
            {
              san: 'Bd3',
              why: '7.Bd3?! cxd4 8.cxd4 Nxd4 wins a pawn: with Black\'s bishop on d7 there is no Bb5+ trick (Stockfish about −0.5).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'Black takes on d4 rather than let b4 take on c5.',
        },
        {
          san: 'cxd4',
          why: 'Recapture with the c-pawn and keep d4 solid.',
        },
        {
          san: 'Nge7',
          why: 'The knight heads for f5 to add pressure on d4.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop, eyeing a4 to hit the queen.',
          arrows: ['c3a4:b'],
        },
        {
          san: 'Nf5',
          why: 'Black\'s knight reaches f5, its best square against d4.',
          arrows: ['f5d4:r'],
        },
        {
          san: 'Na4',
          why: 'Hit the queen: it has to leave b6 before Black can win d4.',
          arrows: ['a4b6:r'],
        },
        {
          san: 'Qc7',
          why: 'The queen steps back to c7, from where it eyes e5.',
          arrows: ['c7e5:r'],
        },
        {
          san: 'Bb2',
          why: 'Bring the bishop to b2: a third guard on d4.',
          arrows: ['b2d4'],
        },
      ],
      plan:
        'Rc1 and Bd3, then castle: with the queen on c7, Bd3 is safe. If …b5 hits your knight, Nc5: …Bxc5 dxc5 gives you more space and the dark squares. Black\'s counterplay is …b5 and …a5 against your queenside pawns. Stockfish about +0.5.',
    },
    {
      id: 'wf-qb6-bd7-rc8',
      name: '6…Bd7 7.b4 cxd4 8.cxd4 Rc8 9.Bb2',
      group: '5…Qb6 6.a3',
      story: 'Black puts the rook on the open c-file. Guard d4 with Bb2 first: Nc3 too early runs into a trick.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'Bd7', 'b4', 'cxd4', 'cxd4',
        {
          san: 'Rc8',
          why: 'Black puts the rook on the open c-file.',
        },
        {
          san: 'Bb2',
          why: 'Guard d4 with the bishop before anything else.',
          arrows: ['b2d4', 'b2c3'],
          avoid: [
            {
              san: 'Nc3',
              why: '9.Nc3? Nxe5! uncovers the rook against your knight: 10.dxe5 Rxc3, and Black has won a pawn (Stockfish about 0.0 against +0.4).',
            },
          ],
        },
      ],
      plan:
        'The bishop now guards c3, so Nc3 is safe next, though the knight blocks the bishop\'s line to d4. After …Nge7 and …Nf5, Na4 hits the queen and reopens that line; Bd3 and castle only after that. Against …Na5, heading for c4, Nbd2 covers c4. Stockfish about +0.3.',
    },
    {
      id: 'wf-qb6-bd7-a6',
      name: '6…Bd7 7.b4 cxd4 8.cxd4 a6 9.Nc3',
      group: '5…Qb6 6.a3',
      story: 'Black covers b5 with …a6. Develop with Nc3, aiming for a4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'Bd7', 'b4', 'cxd4', 'cxd4',
        {
          san: 'a6',
          why: 'Black keeps your pieces off b5.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight: Na4 next hits the queen.',
          arrows: ['c3a4:b'],
        },
      ],
      plan: 'Na4 hits the queen; once it has left b6, Bd3 or Bb2, and castle. Black\'s knight may go to e7 and f5, as in the other lines. Stockfish about +0.85.',
    },
    {
      id: 'wf-qb6-bd7-cxb4',
      name: '6…Bd7 7.b4 cxb4 8.axb4',
      group: '5…Qb6 6.a3',
      story: 'Black takes on b4 instead of d4. Take back with the a-pawn: c3 still guards d4, and your rook gets the a-file.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'Bd7', 'b4',
        {
          san: 'cxb4',
          why: 'Black takes on b4 instead of d4.',
        },
        {
          san: 'axb4',
          why: 'Take back with the a-pawn: your rook gets the half-open a-file.',
          arrows: ['a1a7'],
          avoid: [
            {
              san: 'cxb4',
              why: '8.cxb4?! takes the c3 pawn away from d4 and opens the c-file for Black (Stockfish about +0.5 against +1.25).',
            },
          ],
        },
      ],
      plan:
        'The c3 pawn still guards d4 and b4. Bd3 and castle, and the rook on a1 presses on the a7 pawn. Black\'s knight may head for b5 by way of a7. Stockfish about +1.2.',
    },
    {
      id: 'wf-qb6-bd7-a5',
      name: '6…Bd7 7.b4 cxd4 8.cxd4 a5 9.b5',
      group: '5…Qb6 6.a3',
      story: 'Black strikes at b4 with …a5. Push on with b5: the c6 knight has to leave, and d4 loses an attacker.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'Bd7', 'b4', 'cxd4', 'cxd4',
        {
          san: 'a5',
          why: 'Black strikes at your b4 pawn.',
          arrows: ['a5b4:r'],
        },
        {
          san: 'b5',
          why: 'Push on and kick the c6 knight away from d4.',
          arrows: ['b5c6:r'],
        },
      ],
      plan:
        'The knight goes to a7 or e7. Nc3 next, and Na4 if the queen stays on b6; Bd3 and castle once it has left. Black\'s queenside is loose and the b5 pawn cramps it. Stockfish about +2.4.',
    },
    {
      id: 'wf-qb6-c4',
      name: '6…c4 7.Nbd2 Na5 8.Be2 Bd7 9.O-O Ne7 10.Qc2',
      group: '5…Qb6 6.a3',
      story: 'Black shuts the queenside with …c4. Put the knight on d2 to watch b3 and c4, castle, and cover the squares Black\'s knights want.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3',
        {
          san: 'c4',
          why: 'Black locks the queenside and grabs space there.',
          arrows: ['c4b3:r', 'c4d3:r'],
        },
        {
          san: 'Nbd2',
          why: 'Develop the knight to d2, where it watches b3 and c4.',
          arrows: ['d2b3', 'd2c4'],
          detail:
            'With the c-pawns locked, d4 is no longer under attack from a pawn, and the fight moves to the squares b3 and c4. A knight on d2 covers both.',
        },
        {
          san: 'Na5',
          why: 'Black\'s knight heads for b3.',
          arrows: ['a5b3:b'],
        },
        {
          san: 'Be2',
          why: 'Develop and get ready to castle.',
          detail:
            'If 8…Nb3, take it: 9.Nxb3 Qxb3 10.Qxb3 cxb3 11.Bd1, and the b3 pawn falls (Stockfish about +2.6).',
        },
        {
          san: 'Bd7',
          why: 'Black develops the bishop, ready to castle queenside.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe on the side where you will play.',
        },
        {
          san: 'Ne7',
          why: 'The last minor piece comes out, heading for c6, f5 or g6.',
        },
        {
          san: 'Qc2',
          why: 'Cover b3 and f5, the two squares Black\'s knights want.',
          arrows: ['c2b3', 'c2f5'],
        },
      ],
      plan:
        'A slow game: the queenside is shut. Rb1 and a later b3 can open lines against a Black king on c8, and h4–h5 gains space on the kingside. Black\'s knights look for b3 and f5. Stockfish about +0.1.',
    },
    {
      id: 'wf-qb6-c4-bd7',
      name: '6…c4 7.Nbd2 Bd7 8.Be2',
      group: '5…Qb6 6.a3',
      story: 'Black develops the bishop before …Na5. Be2 and castle; …Na5 leads to the 7…Na5 line.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'c4', 'Nbd2',
        {
          san: 'Bd7',
          why: 'Black develops the bishop before deciding where the knights go.',
        },
        {
          san: 'Be2',
          why: 'Develop the bishop so you can castle next.',
        },
      ],
      plan: '8…Na5 9.O-O is the 7…Na5 line. Castle, keep the knight on d2 for b3 and c4, and play on the kingside. Stockfish about +0.35.',
    },
    {
      id: 'wf-qb6-nge7',
      name: '6…Nge7 7.dxc5 Qxc5 8.b4 Qb6 9.c4 dxc4 10.Bxc4 Ng6 11.Qe2',
      group: '5…Qb6 6.a3',
      story: 'With the knight on e7, Black\'s bishop can\'t take back on c5. Take on c5, gain time on the queen with b4, and open the centre with c4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3',
        {
          san: 'Nge7',
          why: 'Black develops the knight, heading for f5 or g6.',
          arrows: ['e7f5:b', 'e7g6:b'],
        },
        {
          san: 'dxc5',
          why: 'Take on c5: the e7 knight blocks Black\'s bishop, so the queen has to take back.',
          arrows: ['d4c5'],
          detail:
            'After …Qxc5, b4 hits the queen again. You give up d4, but the queen has to move twice, which gives you time to develop.',
          avoid: [
            {
              san: 'b4',
              why: '7.b4?! is the usual club move, but after 7…cxd4 8.cxd4 Nf5 d4 has three attackers and you have to defend it (Stockfish about +0.2 against +0.5).',
            },
          ],
        },
        {
          san: 'Qxc5',
          why: 'Black takes back with the queen.',
        },
        {
          san: 'b4',
          why: 'Gain space and hit the queen again.',
          arrows: ['b4c5:r'],
        },
        {
          san: 'Qb6',
          why: 'The queen goes back to b6.',
        },
        {
          san: 'c4',
          why: 'Strike at d5 while Black\'s kingside pieces are still at home.',
          arrows: ['c4d5:r'],
          avoid: [
            {
              san: 'Be3',
              why: '9.Be3?! Qc7 and e5 falls: the queen and knight hit it, and only the f3 knight guards it (Stockfish about −0.3 against +0.45).',
            },
          ],
        },
        {
          san: 'dxc4',
          why: 'Black takes the pawn.',
        },
        {
          san: 'Bxc4',
          why: 'Take back, developing the bishop.',
        },
        {
          san: 'Ng6',
          why: 'Black hits e5 a second time and frees the f8 bishop.',
          arrows: ['g6e5:r', 'c6e5:r'],
        },
        {
          san: 'Qe2',
          why: 'Guard e5 again and cover c4, with one move.',
          arrows: ['e2e5', 'e2c4'],
          detail:
            'Black threatened …Ncxe5: two knights hit e5, and only the f3 knight guarded it. The queen on e2 guards e5 and also covers c4.',
          avoid: [
            {
              san: 'Bb2',
              why: '11.Bb2? Bxb4+! 12.axb4 Qxb4+ hits your king and both bishops: Nbd2 saves the c4 bishop, but …Qxb2 follows (Stockfish about −1.5).',
            },
          ],
        },
      ],
      plan:
        'Bb2 and castle, and the queen\'s knight comes to d2. The e5 pawn cramps Black\'s kingside, and your queenside pawns give you more space. Stockfish about +1.1.',
    },
    {
      id: 'wf-qb6-a5',
      name: '6…a5 7.Bd3 Bd7 8.Bc2',
      group: '5…Qb6 6.a3',
      story: 'Black stops b4 with …a5. Develop the bishop to d3, which sets the Bb5+ trap; once …Bd7 kills the trap, step off the d-file with Bc2.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3',
        {
          san: 'a5',
          why: 'Black stops b4.',
          arrows: ['a5b4:r'],
        },
        {
          san: 'Bd3',
          why: 'With b4 ruled out, develop the bishop to d3, aimed at h7.',
          arrows: ['d3h7'],
          detail:
            'The trap is set: 7…cxd4 8.cxd4 Nxd4? 9.Nxd4 Qxd4 10.Bb5+ wins the queen, as your queen takes on d4 once the bishop gives check.',
        },
        {
          san: 'Bd7',
          why: 'Black develops the bishop and closes the b5–e8 diagonal, so Bb5+ is no longer a trick.',
        },
        {
          san: 'Bc2',
          why: 'Step off the d-file so your queen guards d4 again.',
          arrows: ['d1d4'],
          avoid: [
            {
              san: 'O-O',
              why: '8.O-O?! cxd4 9.cxd4 Nxd4 10.Nxd4 Qxd4 costs you the d4 pawn: with the bishop on d7, Bb5+ is no longer a trick (Stockfish about +0.1 against +0.35).',
            },
          ],
        },
      ],
      plan:
        'Castle next; the bishop on c2 still points at h7. If Black\'s knight reaches f5, Bxf5 removes it. Nc3 can follow once Black has swapped on d4. Stockfish about +0.25.',
    },
    {
      id: 'wf-qb6-nh6-be7',
      name: '6…Nh6 7.b4 cxd4 8.cxd4 Nf5 9.Bb2 Be7 10.h4',
      group: '5…Qb6 6.a3',
      story: 'Black\'s knight reaches f5 by way of h6. b4 and Bb2 hold d4; then h4 and g4 chase the knight away.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3',
        {
          san: 'Nh6',
          why: 'Black\'s knight heads for f5 by way of h6.',
          arrows: ['h6f5:b'],
        },
        {
          san: 'b4',
          why: 'Gain space and make room for Bb2.',
          arrows: ['b4c5:r'],
          avoid: [
            {
              san: 'Bxh6',
              why: '7.Bxh6? Qxb2 grabs the pawn the bishop was guarding, and Black is better (Stockfish about −1.9).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'Black swaps on d4 at once.',
        },
        {
          san: 'cxd4',
          why: 'Recapture with the pawn.',
        },
        {
          san: 'Nf5',
          why: 'The knight lands on f5: three Black pieces now hit d4.',
          arrows: ['f5d4:r', 'c6d4:r', 'b6d4:r'],
        },
        {
          san: 'Bb2',
          why: 'Guard d4 with the bishop: three guards against three attackers.',
          arrows: ['b2d4'],
          avoid: [
            {
              san: 'Bd3',
              why: '9.Bd3? cuts your queen off from d4, and 9…Nfxd4 wins the pawn (Stockfish about −0.3).',
            },
          ],
        },
        {
          san: 'Be7',
          why: 'Black develops the bishop and gets ready to castle.',
        },
        {
          san: 'h4',
          why: 'Gain space on the kingside: g4 next kicks the knight from f5.',
          arrows: ['g2g4:b', 'h4h5:b'],
          detail:
            'The pawn on h4 also keeps the knight out of h4, where it would swap off your f3 knight, a guard of d4. The pawn itself is safe: the f3 knight and the h1 rook guard it.',
        },
      ],
      plan:
        'g4 drives the knight to h6, where it no longer hits d4; guard g4 with Rg1, as the knight on h6 attacks it. Then Nc3 and Na4 against the queen, and Bd3 only once the queen has left b6. Black\'s breaks are …f6 against e5 and …a5 against b4. Stockfish about +0.4.',
    },
    {
      id: 'wf-qb6-nh6-bd7',
      name: '6…Nh6 7.b4 cxd4 8.cxd4 Nf5 9.Bb2 Bd7 10.h4',
      group: '5…Qb6 6.a3',
      story: 'Black develops the other bishop first. The plan is the same: h4, then g4 against the f5 knight.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'Nh6', 'b4', 'cxd4', 'cxd4', 'Nf5', 'Bb2',
        {
          san: 'Bd7',
          why: 'Black develops the light-squared bishop.',
        },
        {
          san: 'h4',
          why: 'Push the h-pawn, so g4 can follow and chase the knight.',
          arrows: ['g2g4:b'],
        },
      ],
      plan:
        'If Black stops g4 with …h5, develop with Be2 and castle: d4 has three guards against three attackers. Otherwise g4 drives the knight to h6, and Rg1 guards the pawn. A level game: Stockfish about 0.0.',
    },
    {
      id: 'wf-qb6-nh6-a5',
      name: '6…Nh6 7.b4 cxd4 8.cxd4 Nf5 9.Bb2 a5 10.b5',
      group: '5…Qb6 6.a3',
      story: 'Black hits b4 with …a5. Push past with b5: the c6 knight, an attacker of d4, has to move.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3', 'Nh6', 'b4', 'cxd4', 'cxd4', 'Nf5', 'Bb2',
        {
          san: 'a5',
          why: 'Black hits b4 with the a-pawn.',
          arrows: ['a5b4:r'],
        },
        {
          san: 'b5',
          why: 'Push past and kick the c6 knight, one of d4\'s attackers.',
          arrows: ['b5c6:r'],
        },
      ],
      plan:
        'The knight goes to a7, e7 or b8, and d4 has one attacker fewer. Nc3 next, and Na4 if the queen stays on b6; Bd3 and castle once it has left. Stockfish about +1.3.',
    },
    {
      id: 'wf-qb6-f6',
      name: '6…f6 7.Bd3',
      group: '5…Qb6 6.a3',
      story: 'Black hits the head of the chain. Develop the bishop to d3, towards the king that …f6 has loosened.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'a3',
        {
          san: 'f6',
          why: 'Black hits the head of your chain at once.',
          arrows: ['f6e5:r'],
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop towards the kingside, where …f6 has weakened Black.',
          arrows: ['d3g6'],
          avoid: [
            {
              san: 'exf6',
              why: '7.exf6?! Nxf6 gives Black\'s knight its best square and frees Black\'s game (Stockfish about 0.0 against +0.5).',
            },
          ],
        },
      ],
      plan:
        'If …fxe5, take back with the d-pawn: e5 stays, and your bishop points at Black\'s king. If …cxd4, take back with the c-pawn. Castle next. Stockfish about +0.5.',
    },

    // ─────────────────────────────── 5...Bd7 6.Be2
    {
      id: 'wf-bd7-qb6-cxd4',
      name: '5…Bd7 6.Be2 Qb6 7.O-O cxd4 8.cxd4 Nge7 9.Nc3 Nf5 10.Na4',
      group: '5…Bd7 6.Be2',
      story: 'Black develops the bishop first, then brings the queen and a knight against d4. Be2 keeps the queen\'s guard; Na4 hits the queen.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3',
        {
          san: 'Bd7',
          why: 'Black develops the bishop first, keeping …Qb6 and …Nge7 in reserve.',
        },
        {
          san: 'Be2',
          why: 'Develop the king\'s bishop so you can castle; the queen still guards d4.',
          arrows: ['e1g1:b'],
          detail:
            'Be2 keeps the d-file open. With …Bd7 played, Bb5+ is no longer a trick, so a bishop on d3 would only block your queen.',
          avoid: [
            {
              san: 'Bd3',
              why: '6.Bd3?! cxd4 7.cxd4 Qb6 hits d4 twice while the bishop blocks your queen, and 8.Be2 to guard it again loses a move (Stockfish about 0.0 against +0.3).',
            },
          ],
        },
        {
          san: 'Qb6',
          why: 'Black brings the queen to b6, eyeing b2 and d4.',
          arrows: ['b6b2:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe before the centre opens.',
        },
        {
          san: 'cxd4',
          why: 'Black starts the swap on d4; after cxd4 the c-file is open.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: two guards against two attackers.',
          arrows: ['f3d4', 'd1d4'],
          detail:
            'Count: the c6 knight and the queen hit d4; the f3 knight and your queen guard it. 8…Nxd4? 9.Nxd4 just wins a piece, as 9…Qxd4 10.Qxd4 loses the queen.',
        },
        {
          san: 'Nge7',
          why: 'Black\'s knight heads for f5 to add a third attacker.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop: c3 is free, and Na4 can hit the queen.',
          arrows: ['c3a4:b'],
        },
        {
          san: 'Nf5',
          why: 'Three Black pieces hit d4: both knights and the queen.',
          arrows: ['f5d4:r', 'c6d4:r', 'b6d4:r'],
        },
        {
          san: 'Na4',
          why: 'Hit the queen at once: d4 can\'t hold three attackers.',
          arrows: ['a4b6:r'],
          avoid: [
            {
              san: 'Bd3',
              why: '10.Bd3? blocks your queen, and 10…Nfxd4 wins the pawn: with the bishop on d7, Bb5+ is no trick (Stockfish about −1.0).',
            },
          ],
        },
      ],
      plan:
        'Once the queen leaves b6, d4 is safe again. Be3 adds a guard, and g4 can kick the f5 knight. Against …Qd8 or …Qc7, a3 and b4 gain space. Against …Qa5, play b3 or Nc3, not a3?: …Nxe5! dxe5 Qxa4 wins a pawn, as the c6 knight\'s move lets the d7 bishop guard a4. Stockfish about +0.55.',
    },
    {
      id: 'wf-bd7-qb6-nge7',
      name: '5…Bd7 6.Be2 Qb6 7.O-O Nge7 8.Na3',
      group: '5…Bd7 6.Be2',
      story: 'Black develops the knight before swapping. With c3 still filled, the queen\'s knight goes round by a3 to c2.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Bd7', 'Be2', 'Qb6', 'O-O',
        {
          san: 'Nge7',
          why: 'Black develops the knight before swapping on d4.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Na3',
          why: 'Head for c2, where the knight adds a guard to d4.',
          arrows: ['a3c2:b'],
          detail: 'Your c-pawn still stands on c3, so the knight goes round. From c2 it guards d4 and e3.',
        },
      ],
      plan:
        'Nc2 next. After …cxd4 cxd4 Nf5, Nc2 holds d4: three guards (both knights and the queen) against three attackers, so keep the d-file open and play Rb1. If …Nf5 comes before …cxd4, dxc5 is best: after …Bxc5, b4 gains time on the bishop. Stockfish about +0.3.',
    },
    {
      id: 'wf-bd7-qb6-rc8',
      name: '5…Bd7 6.Be2 Qb6 7.O-O Rc8 8.a3',
      group: '5…Bd7 6.Be2',
      story: 'Black puts the rook on c8 before the c-file opens. a3 gets ready for b4 and keeps Black\'s knight off b4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Bd7', 'Be2', 'Qb6', 'O-O',
        {
          san: 'Rc8',
          why: 'Black puts the rook on c8, ready for the c-file to open.',
        },
        {
          san: 'a3',
          why: 'Get ready for b4 and keep Black\'s knight off b4.',
          arrows: ['b2b4:b'],
        },
      ],
      plan:
        'If …cxd4, take back with the pawn and develop the queen\'s knight: Nc3, or Nbd2 if Black\'s knight comes to a5 to eye b3 and c4. If …Nge7–f5 then makes a third attacker on d4, Na4 hits the queen first, as in the other lines. Stockfish about +0.5.',
    },
    {
      id: 'wf-bd7-nge7-nf5',
      name: '5…Bd7 6.Be2 Nge7 7.O-O Nf5 8.Na3 cxd4 9.cxd4',
      group: '5…Bd7 6.Be2',
      story: 'Black develops the king\'s knight to f5. Castle and bring the other knight to c2 by way of a3.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Bd7', 'Be2',
        {
          san: 'Nge7',
          why: 'Black develops the king\'s knight towards f5 or g6.',
          arrows: ['e7f5:b', 'e7g6:b'],
        },
        {
          san: 'O-O',
          why: 'Castle first: the knight on e7 doesn\'t hit anything yet.',
        },
        {
          san: 'Nf5',
          why: 'The knight lands on f5 and joins the attack on d4.',
          arrows: ['f5d4:r'],
        },
        {
          san: 'Na3',
          why: 'Start the knight towards c2, to give d4 an extra guard.',
          arrows: ['a3c2:b'],
        },
        {
          san: 'cxd4',
          why: 'Black swaps on d4 while your knight is on a3.',
        },
        {
          san: 'cxd4',
          why: 'Recapture with the pawn; Nc2 comes next.',
          detail: 'If 9…Bxa3, take back with the b-pawn: you have the two bishops and the half-open b-file.',
        },
      ],
      plan:
        'Nc2 guards d4 again. Then Bd3 to swap off the f5 knight, or g4 to kick it, but not Bd3 while the queen is on b6: with the bishop on d7 there is no Bb5+ trick, and …Nfxd4 wins the pawn. Stockfish about +0.1.',
    },
    {
      id: 'wf-bd7-nge7-ng6',
      name: '5…Bd7 6.Be2 Nge7 7.O-O Ng6 8.Na3',
      group: '5…Bd7 6.Be2',
      story: 'The knight goes to g6 to eye e5. Bring the queen\'s knight round to c2.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Bd7', 'Be2', 'Nge7', 'O-O',
        {
          san: 'Ng6',
          why: 'The knight goes to g6, where it eyes e5.',
          arrows: ['g6e5:r'],
        },
        {
          san: 'Na3',
          why: 'Bring the queen\'s knight round to c2, its route to d4.',
          arrows: ['a3c2:b'],
        },
      ],
      plan:
        'Nc2 and Re1 next. Black\'s play is …f6 against e5. Answer it with exf6: the e6 pawn is left weak, and once the bishop leaves e2 (Bd3 is natural), the rook on e1 bears down on it. Stockfish about +0.15.',
    },
    {
      id: 'wf-bd7-cxd4',
      name: '5…Bd7 6.Be2 cxd4 7.cxd4',
      group: '5…Bd7 6.Be2',
      story: 'Black swaps on d4 early. Take back with the pawn; c3 is free for your knight.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Bd7', 'Be2',
        {
          san: 'cxd4',
          why: 'Black swaps on d4 early.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn; c3 is free for your knight.',
          arrows: ['b1c3:b'],
        },
      ],
      plan:
        'Nc3 and castle. If the queen comes to b6 and a knight to f5, Na4 hits the queen, as in the other lines. Against …Bb4+, block with Nc3. Stockfish about +0.3.',
    },
    {
      id: 'wf-bd7-rc8',
      name: '5…Bd7 6.Be2 Rc8 7.O-O',
      group: '5…Bd7 6.Be2',
      story: 'Black puts the rook on c8 early. Castle: nothing on the c-file hurts you yet.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Bd7', 'Be2',
        {
          san: 'Rc8',
          why: 'Black puts the rook on c8 before the c-file opens.',
        },
        {
          san: 'O-O',
          why: 'Castle: the c-file is still closed.',
        },
      ],
      plan:
        'After …Qb6, 8.a3 is the 6…Qb6 7.O-O Rc8 position. If …cxd4, take back with the pawn and develop with Nc3; if the queen then comes to b6, Na4 hits it. Stockfish about +0.3.',
    },
    {
      id: 'wf-bd7-f6',
      name: '5…Bd7 6.Be2 f6 7.O-O',
      group: '5…Bd7 6.Be2',
      story: 'Black hits e5 with …f6. Castle before the centre opens.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Bd7', 'Be2',
        {
          san: 'f6',
          why: 'Black challenges e5 straight away.',
          arrows: ['f6e5:r'],
        },
        {
          san: 'O-O',
          why: 'Castle before the centre opens.',
        },
      ],
      plan:
        'If …fxe5, take back with the knight: it stands well on e5, and Bh5+ is a resource while Black\'s king has no f-pawn in front of it. Stockfish about +0.35.',
    },

    // ─────────────────────────────── Other 5th moves
    {
      id: 'wf-cxd4-nge7',
      name: '5…cxd4 6.cxd4 Nge7 7.Nc3',
      group: 'Other 5th moves',
      story: 'Black swaps on d4 before bringing the queen out. Take back with the pawn and put the knight on c3.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3',
        {
          san: 'cxd4',
          why: 'Black swaps on d4 before bringing the queen out.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: c3 is free again for your knight.',
          arrows: ['b1c3:b'],
        },
        {
          san: 'Nge7',
          why: 'Black\'s knight heads for f5.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop the knight on c3, now that the c-pawn has gone.',
          arrows: ['c3d5'],
        },
      ],
      plan:
        'Black\'s knight goes to f5 and the queen to b6, all aimed at d4. Keep it guarded: Bb5 pins the c6 knight, and Be3 adds a guard. If the queen comes to b6, Na4 hits it. Castle, and your kingside space is the long-term trump.',
    },
    {
      id: 'wf-cxd4-bb4',
      name: '5…cxd4 6.cxd4 Bb4+ 7.Nc3',
      group: 'Other 5th moves',
      story: 'Black checks with the bishop. Block with Nc3, and a3 later asks it to decide.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'cxd4', 'cxd4',
        {
          san: 'Bb4+',
          why: 'Black checks with the bishop before developing the king\'s knight.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'Nc3',
          why: 'Block with the knight: a3 can later ask the bishop to take it or retreat.',
          avoid: [
            {
              san: 'Bd2',
              why: '7.Bd2?! Bxd2+ 8.Qxd2 swaps off the dark-squared bishops and leaves Black comfortable (Stockfish about +0.3 against +1.1 for Nc3).',
            },
          ],
        },
      ],
      plan:
        'Bd3 and castle; a3 then asks the bishop to take on c3 or retreat. Black\'s …Nge7–f5 aims at d4, so keep it guarded. Stockfish about +1.0.',
    },
    {
      id: 'wf-cxd4-qb6',
      name: '5…cxd4 6.cxd4 Qb6 7.Nc3',
      group: 'Other 5th moves',
      story: 'Black puts the queen on b6 at once. Nc3, and Na4 is ready to hit it.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'cxd4', 'cxd4',
        {
          san: 'Qb6',
          why: 'Black puts the queen on b6, aimed at d4 and b2.',
          arrows: ['b6d4:r', 'b6b2:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop, ready for Na4 against the queen.',
          arrows: ['c3a4:b'],
          detail: 'd4 has two guards, the f3 knight and your queen, against two attackers. 7…Nxd4? 8.Nxd4 wins a piece, as 8…Qxd4 9.Qxd4 loses the queen.',
        },
      ],
      plan:
        'Against …Bd7, a3 and Na4, as in the 6.a3 lines, and Bf4 guards e5 if the queen goes to c7; then Be2 and castle. Bd3 is good only while the c8 bishop is at home, when the Bb5+ trick guards d4. Stockfish about +0.75.',
    },
    {
      id: 'wf-cxd4-bd7',
      name: '5…cxd4 6.cxd4 Bd7 7.Nc3',
      group: 'Other 5th moves',
      story: 'Black swaps on d4 and develops the bishop. Nc3, with Na4 ready if the queen comes to b6.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'cxd4', 'cxd4',
        {
          san: 'Bd7',
          why: 'Black develops the bishop before deciding where the king\'s knight goes.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight: Na4 is ready if the queen comes to b6.',
          arrows: ['c3a4:b'],
        },
      ],
      plan:
        'Bd3 and castle while the queen is still on d8; if it then comes to b6, Be3 adds a guard to d4. If …Qb6 comes first, a3 and Na4 hit the queen, and Bf4 guards e5 if it drops to c7. Stockfish about +0.7.',
    },
    {
      id: 'wf-nge7-nf5',
      name: '5…Nge7 6.Na3 Nf5 7.Nc2 cxd4 8.cxd4',
      group: 'Other 5th moves',
      story: 'Black brings the king\'s knight to f5 before the queen. Your queen\'s knight goes to c2 by way of a3 and guards d4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3',
        {
          san: 'Nge7',
          why: 'Black brings the king\'s knight towards f5 before the queen.',
          arrows: ['e7f5:b'],
        },
        {
          san: 'Na3',
          why: 'Start the knight on its way to c2: c3 is taken by your pawn.',
          arrows: ['a3c2:b'],
          detail:
            '6.Bd3 is the common club move, but after 6…cxd4 7.cxd4 Nf5 d4 has two attackers and only one guard, as the bishop blocks your queen. You have to spend a move on it, usually Bxf5 (Stockfish about +0.2 against +0.45).',
        },
        {
          san: 'Nf5',
          why: 'The knight reaches f5 and hits d4.',
          arrows: ['f5d4:r'],
        },
        {
          san: 'Nc2',
          why: 'Finish the trip: the knight on c2 adds a guard to d4.',
          arrows: ['c2d4'],
        },
        {
          san: 'cxd4',
          why: 'Black swaps on d4.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: d4 has three guards against two attackers.',
          arrows: ['c2d4', 'f3d4', 'd1d4'],
        },
      ],
      plan:
        'Bd3 and castle. If …Nb4 hits the c2 knight, swap it off. If …Bb4+, take the bishop with the c2 knight: Nxb4 Nxb4, then Bd2 hits the knight. Stockfish about +0.35.',
    },
    {
      id: 'wf-nge7-cxd4',
      name: '5…Nge7 6.Na3 cxd4 7.cxd4 Nf5 8.Nc2',
      group: 'Other 5th moves',
      story: 'Black swaps on d4 first. Take back and finish the knight\'s trip to c2.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Nge7', 'Na3',
        {
          san: 'cxd4',
          why: 'Black swaps on d4 first.',
        },
        {
          san: 'cxd4',
          why: 'Recapture towards the centre with the c-pawn.',
        },
        {
          san: 'Nf5',
          why: 'The knight comes to f5: d4 is attacked twice.',
          arrows: ['f5d4:r', 'c6d4:r'],
        },
        {
          san: 'Nc2',
          why: 'Add a third guard to d4 with the knight.',
          arrows: ['c2d4'],
        },
      ],
      plan: 'This is the same position as 6…Nf5 7.Nc2 cxd4 8.cxd4: Bd3 and castle next. Stockfish about +0.35.',
    },
    {
      id: 'wf-nge7-a6',
      name: '5…Nge7 6.Na3 a6 7.Nc2',
      group: 'Other 5th moves',
      story: 'Black keeps your knight out of b5. Carry on to c2.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Nge7', 'Na3',
        {
          san: 'a6',
          why: 'Black keeps your knight out of b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nc2',
          why: 'Bring the knight to c2, where it guards d4.',
          arrows: ['c2d4'],
        },
      ],
      plan: 'Bd3 and castle next. If Black\'s knight comes to f5, d4 has its three guards; if it goes to g6, h4 and h5 chase it. Stockfish about +0.55.',
    },
    {
      id: 'wf-nge7-ng6',
      name: '5…Nge7 6.Na3 Ng6 7.h4',
      group: 'Other 5th moves',
      story: 'The knight goes to g6. h4 threatens h5, which chases it away.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Nge7', 'Na3',
        {
          san: 'Ng6',
          why: 'The knight goes to g6 to hit e5.',
          arrows: ['g6e5:r'],
        },
        {
          san: 'h4',
          why: 'Threaten h5, which drives the knight off g6.',
          arrows: ['h4h5:b'],
        },
      ],
      plan:
        'If Black swaps on d4, take back with the pawn; against …Bb4+, block with Bd2. h5 is still coming, and Nc2 and Bd3 finish your development. Stockfish about +0.65.',
    },
    {
      id: 'wf-5a6',
      name: '5…a6 6.Be2',
      group: 'Other 5th moves',
      story: 'Black prepares …b5. Develop with Be2 and castle: d4 is well guarded.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3',
        {
          san: 'a6',
          why: 'Black prepares …b5 for queenside space.',
          arrows: ['a6b5'],
        },
        {
          san: 'Be2',
          why: 'Develop and castle next: the queen keeps guarding d4.',
          arrows: ['e1g1:b'],
        },
      ],
      plan: 'Castle next, against …Qb6 too: a3 is less good here. Then Na3–c2 adds a guard to d4. Stockfish about +0.3.',
    },
    {
      id: 'wf-5f6',
      name: '5…f6 6.Bd3',
      group: 'Other 5th moves',
      story: 'Black attacks e5 before finishing development. Bd3 points at the king that …f6 has loosened.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3',
        {
          san: 'f6',
          why: 'Black attacks e5 before finishing development.',
          arrows: ['f6e5:r'],
        },
        {
          san: 'Bd3',
          why: 'Aim the bishop at the kingside, which …f6 has loosened.',
          arrows: ['d3g6'],
          avoid: [
            {
              san: 'exf6',
              why: '6.exf6?! Nxf6 gives Black easy development (Stockfish about −0.1 against +0.3).',
            },
          ],
        },
      ],
      plan:
        'If …fxe5, take back with the d-pawn: e5 stays, and your bishop and queen aim at the kingside. Castle and put a rook on e1 to hold e5. Stockfish about +0.3.',
    },

    // ─────────────────────────────── Other 4th moves
    {
      id: 'wf-4qb6-nc6',
      name: '4…Qb6 5.Nf3 Nc6 6.a3',
      group: 'Other 4th moves',
      story: 'Black plays …Qb6 before …Nc6. Nf3 guards d4, and after …Nc6 it is the 5…Qb6 line.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'Qb6',
          why: 'Black hits b2 straight away and lines up the queen behind c5.',
          arrows: ['b6b2:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4.',
          arrows: ['f3d4'],
        },
        {
          san: 'Nc6',
          why: 'Black develops, reaching the 5…Qb6 line by another order.',
          arrows: ['c6d4:r'],
        },
        'a3',
      ],
      plan: 'This is 4…Nc6 5.Nf3 Qb6 6.a3: b4 next if Black allows it.',
    },
    {
      id: 'wf-4qb6-bd7',
      name: '4…Qb6 5.Nf3 Bd7 6.a3 Bb5 7.Bxb5+ Qxb5 8.b4',
      group: 'Other 4th moves',
      story: 'Black wants to swap off the bad bishop with …Bb5. Let it happen with check, then gain space with b4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Qb6', 'Nf3',
        {
          san: 'Bd7',
          why: 'Black gets ready for …Bb5, to swap off the light-squared bishops.',
          arrows: ['d7b5:b'],
        },
        {
          san: 'a3',
          why: 'Get ready for b4, as against …Nc6.',
          arrows: ['b2b4:b'],
          detail: 'If 6…Nc6, it is 4…Nc6 5.Nf3 Qb6 6.a3 Bd7, and b4 comes next.',
        },
        {
          san: 'Bb5',
          why: 'Black offers to swap off its bad bishop, the one hemmed in by the pawns on e6 and d5.',
        },
        {
          san: 'Bxb5+',
          why: 'Take with check: the queen has to come to b5.',
        },
        {
          san: 'Qxb5',
          why: 'Black recaptures with the queen, which lands on b5.',
        },
        {
          san: 'b4',
          why: 'Gain space on the queenside and press on c5.',
          arrows: ['b4c5:r'],
        },
      ],
      plan:
        'If …cxd4, take back with the pawn: Nc3 then hits the queen on b5. Develop with Nc3 or Nbd2 and castle. Black has got rid of the bad bishop, but you have space on both wings. Stockfish about +0.3.',
    },
    {
      id: 'wf-4cxd4-nc6',
      name: '4…cxd4 5.cxd4 Nc6 6.Nf3',
      group: 'Other 4th moves',
      story: 'Black swaps on d4 at once. Take back with the pawn, and after …Nc6, Nf3 reaches the 5…cxd4 lines.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'cxd4',
          why: 'Black swaps pawns on d4 straight away.',
        },
        {
          san: 'cxd4',
          why: 'Take back with the pawn: you keep d4, and c3 is free for the knight.',
          arrows: ['b1c3:b'],
        },
        {
          san: 'Nc6',
          why: 'Black develops and hits d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 with the knight.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'This is 4…Nc6 5.Nf3 cxd4 6.cxd4: see those lines.',
    },
    {
      id: 'wf-4cxd4-bb4',
      name: '4…cxd4 5.cxd4 Bb4+ 6.Nc3',
      group: 'Other 4th moves',
      story: 'Black checks before developing the knights. Block with Nc3.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'cxd4', 'cxd4',
        {
          san: 'Bb4+',
          why: 'Black checks before developing the knights.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'Nc3',
          why: 'Block with the knight: Nf3 and a3 can follow.',
          avoid: [
            {
              san: 'Bd2',
              why: '6.Bd2?! Bxd2+ 7.Qxd2 swaps off the dark-squared bishops and leaves Black comfortable (Stockfish about +0.4 against +1.0).',
            },
          ],
        },
      ],
      plan: 'Nf3, Bd3 and castle; a3 asks the bishop to take on c3 or retreat. Stockfish about +1.0.',
    },
    {
      id: 'wf-4bd7',
      name: '4…Bd7 5.Nf3',
      group: 'Other 4th moves',
      story: 'Black develops the bishop before the knights. Nf3: …Nc6 or …Qb6 lead back to known lines.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'Bd7',
          why: 'Black develops the bishop before the knights.',
        },
        {
          san: 'Nf3',
          why: 'Develop and guard d4: …Nc6 or …Qb6 lead back to known lines.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'After …Nc6 it is 5…Bd7 6.Be2; after …Qb6, 6.a3 as in the 4…Qb6 lines. Stockfish about +0.25.',
    },
    {
      id: 'wf-4c4',
      name: '4…c4 5.b3 b5 6.a4',
      group: 'Other 4th moves',
      story: 'Black shuts the queenside with …c4. Hit the c4 pawn at once with b3, and its prop on b5 with a4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'c4',
          why: 'Black shuts the queenside before developing.',
          arrows: ['c4b3:r', 'c4d3:r'],
        },
        {
          san: 'b3',
          why: 'Hit the c4 pawn at once, before Black reinforces it with …b5.',
          arrows: ['b3c4:r'],
          detail:
            'If …cxb3, take back with the a-pawn: your rook gets the half-open a-file. 5.Nf3 is the common club move and fine, but b3 at once is stronger (Stockfish about +1.15 against +0.8).',
        },
        {
          san: 'b5',
          why: 'Black props up c4 with the b-pawn.',
          arrows: ['b5c4'],
        },
        {
          san: 'a4',
          why: 'Hit the b5 pawn, the prop under c4.',
          arrows: ['a4b5:r', 'b3c4:r'],
        },
      ],
      plan:
        'Black\'s best is 6…Qa5, pinning your c3 pawn; 7.b4 hits the queen and drives it away. Otherwise take on b5 or c4 when it opens a file for your rooks. Nf3, Be2 and castle. Stockfish about +1.1.',
    },
    {
      id: 'wf-4ne7',
      name: '4…Ne7 5.Nf3',
      group: 'Other 4th moves',
      story: 'Black develops the king\'s knight first. Nf3 guards d4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'Ne7',
          why: 'Black develops the knight to e7, heading for f5 or c6.',
          arrows: ['e7f5:b', 'e7c6:b'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 with the knight and keep developing.',
          arrows: ['f3d4'],
        },
      ],
      plan: 'Bd3 or Be2 and castle. If the knight reaches f5, Bd3 can swap it off. Stockfish about +0.25.',
    },
    {
      id: 'wf-4a6',
      name: '4…a6 5.Nf3',
      group: 'Other 4th moves',
      story: 'Black prepares …b5. Develop with Nf3.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3',
        {
          san: 'a6',
          why: 'Black prepares …b5 and keeps your pieces off b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nf3',
          why: 'Develop and add a guard to d4.',
          arrows: ['f3d4'],
        },
      ],
      plan: '…Nc6 is likely next, and 6.Be2 is the 5…a6 line: castle, then Na3–c2. Stockfish about +0.4.',
    },

    // ─────────────────────────────── Other 3rd moves
    {
      id: 'wf-3nc6',
      name: '3…Nc6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black develops the knight before …c5. Nf3 guards d4 and e5.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5',
        {
          san: 'Nc6',
          why: 'Black develops the knight first, aiming at d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 and e5 with the knight.',
          arrows: ['f3d4', 'f3e5'],
        },
      ],
      plan:
        'c3 and Bd3 or Be2 next. Without …c5, Black\'s usual try is …f6: if …fxe5, take back with the knight. Stockfish about +0.9.',
    },
    {
      id: 'wf-3ne7',
      name: '3…Ne7 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black develops the knight towards f5 before …c5. Nf3 and c3 hold d4.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5',
        {
          san: 'Ne7',
          why: 'Black develops the knight towards f5 or g6 before playing …c5.',
          arrows: ['e7f5:b', 'e7g6:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight to guard d4 before …c5 comes.',
          arrows: ['f3d4'],
        },
      ],
      plan:
        'c3 next, so that …c5 and …cxd4 are met by cxd4. If the knight goes to g6, h4–h5 hits it. Stockfish about +0.25.',
    },
    {
      id: 'wf-3f6',
      name: '3…f6 4.Bd3',
      group: 'Other 3rd moves',
      story: 'Black hits e5 at once and opens the e8–h5 diagonal. Bd3, and Qh5+ is in the air.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5',
        {
          san: 'f6',
          why: 'Black hits e5 at once, before …c5.',
          arrows: ['f6e5:r'],
        },
        {
          san: 'Bd3',
          why: 'Develop towards Black\'s king: …f6 has opened the e8–h5 diagonal.',
          arrows: ['d3g6', 'd1h5:b'],
          detail:
            '4…fxe5? 5.Qh5+ punishes it: 5…g6 6.Bxg6+ hxg6 7.Qxh8 wins a rook, and the other moves leave Black\'s king in the open (Stockfish about +2.2).',
          avoid: [
            {
              san: 'exf6',
              why: '4.exf6?! Nxf6 gives Black\'s knight its best square and releases the tension (Stockfish about −0.2 against +1.2).',
            },
          ],
        },
      ],
      plan:
        'Qh5+ is the point of Bd3: after 4…Be7 or 4…c5, 5.Qh5+ comes, and …g6 drops the g-pawn to Bxg6+, so Black\'s king has to move and can\'t castle. Stockfish about +1.2.',
    },
    {
      id: 'wf-3a6',
      name: '3…a6 4.Nf3 c5 5.c3',
      group: 'Other 3rd moves',
      story: 'Black waits with …a6. Develop with Nf3, and after …c5, c3 brings you back to the main lines.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5',
        {
          san: 'a6',
          why: 'Black waits with …a6, keeping …b5 and …c5 for later.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight, which guards d4 and e5.',
          arrows: ['f3d4', 'f3e5'],
        },
        {
          san: 'c5',
          why: 'Black strikes at d4 after all.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'Back up d4 with the c-pawn: it is 3…c5 4.c3 a6 5.Nf3 by another order.',
          arrows: ['c3d4'],
        },
      ],
      plan: 'This is the 4…a6 5.Nf3 position: …Nc6 is likely, and 6.Be2 is the 5…a6 line.',
    },
    {
      id: 'wf-3bd7',
      name: '3…Bd7 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black plans …a6 and …Bb5 to swap off the bad bishop. Develop with Nf3; the swap costs Black time.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5',
        {
          san: 'Bd7',
          why: 'Black plans …Bb5 to swap off the light-squared bishops.',
          arrows: ['d7b5:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop: 4…Bb5? 5.Bxb5+ just wins the bishop, as nothing guards b5.',
          arrows: ['f3d4', 'f3e5'],
        },
      ],
      plan:
        'After …c5 and …Nc6, c3 and Be2 lead to the 5…Bd7 line. If Black plays …a6 and …Bb5, let the bishops swap: Black has spent three moves on it. Stockfish about +0.2.',
    },
    {
      id: 'wf-3b6',
      name: '3…b6 4.Nf3',
      group: 'Other 3rd moves',
      story: 'Black prepares …Ba6 to swap off the bad bishop. Develop, and take on a6 when it comes.',
      moves: [
        'e4', 'e6', 'd4', 'd5', 'e5',
        {
          san: 'b6',
          why: 'Black prepares …Ba6 to swap off the bad bishop.',
          arrows: ['c8a6:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop the knight; meet …Ba6 with Bxa6.',
          arrows: ['f3d4', 'f1a6:b'],
        },
      ],
      plan:
        'If …Ba6, take: Bxa6 Nxa6 leaves Black\'s knight on the rim. Otherwise c3 holds d4 against …c5, and h4–h5 gains space on the kingside. Stockfish about +0.8.',
    },

    // ─────────────────────────────── Other 2nd moves
    {
      id: 'wf-2c5',
      name: '2…c5 3.c3: the Alapin',
      group: 'Other 2nd moves',
      story: 'Black hits d4 with the c-pawn. c3 transposes to the Sicilian 2.c3, which you already play.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'c5',
          why: 'Black hits d4 with the c-pawn instead of playing …d5.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'Back up d4 with a pawn: it is the Alapin from your Sicilian repertoire.',
          arrows: ['c3d4'],
          detail:
            'A deliberate choice. Stockfish\'s move is 3.d5 (about +0.7 against +0.2 for c3), but it leads to a Benoni structure with its own theory. 3.c3 reaches the same position as 1.e4 c5 2.c3 e6 3.d4, so your Sicilian 2.c3 repertoire takes over and there is nothing new to learn: after …d5, e5 gives the Advance; after …cxd4, take back with the pawn.',
        },
      ],
      plan:
        'This is the Sicilian Alapin, 1.e4 c5 2.c3 e6 3.d4: play it as in your Sicilian 2.c3 repertoire. …d5 and e5 bring back the French Advance structure.',
    },
    {
      id: 'wf-2b6',
      name: '2…b6 3.Bd3 Bb7 4.Nf3 Nf6 5.Qe2 d5 6.e5',
      group: 'Other 2nd moves',
      story: 'Black aims the bishop at e4 from b7. Guard e4 with Bd3 and Qe2; when …d5 hits it again, push e5.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'b6',
          why: 'Black prepares …Bb7 to aim at e4.',
          arrows: ['c8b7:b'],
        },
        {
          san: 'Bd3',
          why: 'Guard e4 before the bishop arrives on b7.',
          arrows: ['d3e4'],
        },
        {
          san: 'Bb7',
          why: 'Black aims the bishop at e4.',
          arrows: ['b7e4:r'],
        },
        {
          san: 'Nf3',
          why: 'Develop the king\'s knight and prepare to castle.',
        },
        {
          san: 'Nf6',
          why: 'Black hits e4 a second time.',
          arrows: ['f6e4:r', 'b7e4:r'],
        },
        {
          san: 'Qe2',
          why: 'Guard e4 a second time with the queen.',
          arrows: ['e2e4'],
        },
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn; the b7 bishop is now shut in behind it.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push e5: the knight is hit, and Black\'s b7 bishop runs into its own d5 pawn.',
          arrows: ['e5f6:r'],
        },
      ],
      plan:
        'A French Advance where Black\'s bishop on b7 bites on d5. After …Nfd7, c3 and castle; after …Ne4, castle, and the knight can be swapped off with Nbd2. Stockfish about +1.1.',
    },
    {
      id: 'wf-2d6-be7',
      name: '2…d6 3.Nf3 Be7 4.Bd3',
      group: 'Other 2nd moves',
      story: 'Black keeps a small centre with …d6 and …e6. Develop with Nf3 and Bd3 and castle: you have more space.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'd6',
          why: 'Black keeps the centre small and flexible with …d6.',
        },
        {
          san: 'Nf3',
          why: 'Develop: you have the full centre, so there is no hurry.',
        },
        {
          san: 'Be7',
          why: 'Black develops the bishop to e7.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop and get ready to castle.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'Castle and play c3. Your two centre pawns give you more space, and e5 can come when Black\'s knight goes to f6. Stockfish about +0.8.',
    },
    {
      id: 'wf-2d6-h6',
      name: '2…d6 3.Nf3 h6 4.Bd3',
      group: 'Other 2nd moves',
      story: 'Black waits with …h6. Develop with Bd3 and castle.',
      moves: [
        'e4', 'e6', 'd4', 'd6', 'Nf3',
        {
          san: 'h6',
          why: 'Black makes a waiting move with …h6.',
        },
        {
          san: 'Bd3',
          why: 'Develop the bishop: …h6 has done nothing for Black\'s development.',
          arrows: ['e1g1:b'],
        },
      ],
      plan: 'Castle, then c4 followed by Nc3: you have the centre and more space. Stockfish about +1.0.',
    },
    {
      id: 'wf-2c6',
      name: '2…c6 3.Nf3 d5 4.e5 c5 5.c3 Nc6 6.Be2',
      group: 'Other 2nd moves',
      story: 'Black plays …c6 and …d5, then …c5 a move later. Push e5: it is the Advance with an extra move for you.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'c6',
          why: 'Black prepares …d5 with the c-pawn\'s support.',
          arrows: ['c6d5'],
        },
        {
          san: 'Nf3',
          why: 'Develop and keep your options open.',
        },
        {
          san: 'd5',
          why: 'Black hits e4 with the d-pawn.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'e5',
          why: 'Push e5: the Advance structure, with Black\'s c-pawn already on c6.',
          arrows: ['e5f6', 'e5d6'],
          detail:
            '4.Nbd2 is a little stronger (Stockfish about +0.85 against +0.65), but e5 keeps to the one structure you know. If Black now plays …c5, the pawn has taken two moves to get there.',
        },
        {
          san: 'c5',
          why: 'Black hits d4 after all, a move behind.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'Back up d4 with the c-pawn, as in the main lines.',
          arrows: ['c3d4'],
        },
        {
          san: 'Nc6',
          why: 'Black adds the knight against d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Be2',
          why: 'Develop and get ready to castle; the queen still guards d4.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'This is the main-line position after 4…Nc6 5.Nf3, but with you to move: an extra move for you. Castle next, also against …Qb6; after …cxd4, take back with the pawn and play Nc3. Against …Nge7, Na3–c2 adds a guard to d4. Stockfish about +0.45.',
    },
    {
      id: 'wf-2ne7',
      name: '2…Ne7 3.Nf3 Ng6 4.h4',
      group: 'Other 2nd moves',
      story: 'Black puts the knight on g6 before …d5. h4 threatens h5, and the knight has few squares.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'Ne7',
          why: 'Black develops the knight to e7, heading for g6 or f5.',
          arrows: ['e7g6:b', 'e7f5:b'],
        },
        {
          san: 'Nf3',
          why: 'Develop and wait: …d5 brings you back to the Advance.',
        },
        {
          san: 'Ng6',
          why: 'The knight goes to g6 before …d5.',
        },
        {
          san: 'h4',
          why: 'Threaten h5, which chases the knight away.',
          arrows: ['h4h5:b'],
          detail:
            'After h5 the knight\'s only safe square is e7, or f8 once the bishop has moved. Club players rarely play h4 here, but it is much stronger than 4.Nc3 (Stockfish about +1.8 against +1.3).',
        },
      ],
      plan: 'If …h5 stops your pawn, Bd3 and Nc3 develop, and Bxg6 can double Black\'s pawns. Otherwise h5 drives the knight back. Stockfish about +1.7.',
    },
    {
      id: 'wf-2nf6',
      name: '2…Nf6 3.e5 Nd5 4.c4 Nb6 5.Nf3',
      group: 'Other 2nd moves',
      story: 'Black hits e4 with the knight. Chase it with e5 and c4, then develop.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'Nf6',
          why: 'Black hits e4 with the knight.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'e5',
          why: 'Push e5 and chase the knight.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'Nd5',
          why: 'The knight jumps to d5.',
        },
        {
          san: 'c4',
          why: 'Kick it again, gaining space with tempo.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nb6',
          why: 'The knight drops back to b6.',
        },
        {
          san: 'Nf3',
          why: 'Develop, guarding d4 and e5.',
          arrows: ['f3d4', 'f3e5'],
        },
      ],
      plan:
        'Bd3, Nc3 and castle. If …d6, exd6 cxd6 leaves Black with less space and a pawn on d6 to look after. Stockfish about +1.3.',
    },
    {
      id: 'wf-2be7',
      name: '2…Be7 3.Nf3',
      group: 'Other 2nd moves',
      story: 'Black develops the bishop before …d5. Nf3, and …d5 is met by e5.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'Be7',
          why: 'Black develops the bishop before deciding on …d5.',
        },
        {
          san: 'Nf3',
          why: 'Develop the knight and keep the centre.',
        },
      ],
      plan: 'If …d5 follows, e5 gives an Advance structure with Black\'s bishop on e7, and …c5 is met by c3. Bd3 and castle. Stockfish about +0.6.',
    },
    {
      id: 'wf-2g6',
      name: '2…g6 3.Nc3 Bg7 4.h4',
      group: 'Other 2nd moves',
      story: 'Black fianchettoes the dark-squared bishop. …g6 gives your h-pawn a target: h4–h5.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'g6',
          why: 'Black prepares …Bg7.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight and keep e4 guarded.',
          arrows: ['c3e4'],
        },
        {
          san: 'Bg7',
          why: 'Black puts the bishop on the long diagonal, aimed at d4.',
          arrows: ['g7d4:r'],
        },
        {
          san: 'h4',
          why: 'Push the h-pawn at g6: h5 is coming.',
          arrows: ['h4h5:b'],
          detail:
            'h5 hits the g6 pawn, and hxg6 can open the h-file for your rook. 4.Nf3 is the club favourite, but it is much weaker (Stockfish about +0.85 against +1.4).',
        },
      ],
      plan: 'h5 next, to open the h-file. If Black stops it with …h5, Bg5 and Nf3 develop, and g5 is a fine square for your bishop. Stockfish about +1.55.',
    },
    {
      id: 'wf-2a6',
      name: '2…a6 3.Nf3',
      group: 'Other 2nd moves',
      story: 'Black prepares …b5. Develop with Nf3: …a6 does nothing in the centre.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'a6',
          why: 'Black prepares …b5 and …Bb7.',
        },
        {
          san: 'Nf3',
          why: 'Develop: …a6 does nothing in the centre.',
        },
      ],
      plan: 'Bd3, castle and c3. If …d5, e5 gives the Advance with …a6 thrown in. Stockfish about +0.5.',
    },
    {
      id: 'wf-2nc6',
      name: '2…Nc6 3.Nf3',
      group: 'Other 2nd moves',
      story: 'Black develops the knight against d4. Guard it with Nf3.',
      moves: [
        'e4', 'e6', 'd4',
        {
          san: 'Nc6',
          why: 'Black develops the queen\'s knight against d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Guard d4 and develop.',
          arrows: ['f3d4'],
        },
      ],
      plan: '3…d5 4.e5 is the 3…Nc6 4.Nf3 line. Against 3…Nf6, 4.e5 Nd5 5.c4 chases the knight. Stockfish about +0.8.',
    },
  ],
};
