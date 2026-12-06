import type { Repertoire } from './types';
import { blackQgdMeta } from './black-qgd.meta';

export const blackQgdRepertoire: Repertoire = {
  ...blackQgdMeta,
  intro:
    'Against 2.c4 you play 2…e6, the Queen\'s Gambit Declined, and keep a pawn on d5. Against almost everything you develop the same way: …Nf6, …Be7 and castle. ' +
    'Against 4.Bg5, ask the bishop with …h6 and jump to e4 with the knight, the Lasker Defense: two pairs of minor pieces come off and your cramped game breathes. ' +
    'Against the Exchange Variation (cxd5 exd5), add …c6 and …Nbd7, then …Re8 and …Nf8. Against an early Bf4, hit d4 with …c5. Against the Catalan Opening (g3), keep the centre closed with …Be7, castling and …c6.',
  principles: [
    {
      title: 'One set-up',
      body: '…Nf6, …Be7 and …O-O work against 3.Nc3, 3.Nf3, 3.e3, the Catalan Opening and most of White\'s 4th moves. Many move orders reach the same positions, so learn the set-up and the lines join up.',
    },
    {
      title: 'Swap pieces to free your game',
      body: 'The e6 pawn shuts in your c8 bishop, so the QGD is a little cramped, and every swap helps. Against Bg5, …h6 asks the bishop and …Ne4 offers two pairs of minor pieces. Later …b6 and …Bb7, or …c5 or …e5, give the c8 bishop a diagonal.',
    },
    {
      title: 'The e4 knight needs d5',
      body: 'In the Lasker Defense, the d5 pawn is all that holds your knight on e4. Don\'t take on c4 while the knight is still there: swap it on c3 first, then …dxc4.',
    },
    {
      title: 'Take on c4 when it costs White a move',
      body: '…dxc4 gives up your share of the centre, so wait until White\'s f1 bishop has moved to d3 or e2. Then it has to move again to take back, and you use the time for …c5.',
    },
    {
      title: 'Watch out for Bxf6',
      body: 'The f6 knight guards d5 and h7. While White\'s bishop is on g5, check before every move whether Bxf6 wins your d5 pawn or opens the way for Bxh7+. …Bf5 and …Bg4 are the usual culprits.',
    },
    {
      title: 'The Exchange structure',
      body: 'After cxd5 exd5 your c8 bishop is free and you have the half-open e-file. Play …c6, …Nbd7, …Re8 and …Nf8, then …Ne4 to swap pieces. Put the c8 bishop on f5 only while neither White\'s bishop on d3 nor a queen on c2 covers f5: otherwise …Bf5 loses a piece unless something guards it. When White pushes b4–b5 to break up your c6 pawn, a knight on e4 and pressure down the e-file are your answer.',
    },
  ],
  lines: [
    // ─────────────────────────────── 4.Bg5: the Lasker Defense
    {
      id: 'qgd-lasker-rc1',
      name: '9.Rc1 c6 10.Bd3: the main line',
      group: '4.Bg5 — the Lasker Defense',
      story:
        'Against 4.Bg5, break the pin with …Be7 and castle. When White keeps the bishop on the h4–d8 diagonal with Bh4, …Ne4 offers swaps. After Rc1, prop up d5 with …c6, swap knights on c3 and only then take on c4.',
      moves: [
        ...blackQgdMeta.trunk,
        {
          san: 'e6',
          why: 'Back up d5 with a pawn: this is the Queen\'s Gambit Declined.',
          arrows: ['e6d5', 'f8b4:b'],
          detail:
            'The d5 pawn stays in the centre for good, and the f8 bishop can come out. The price is the c8 bishop, which the e6 pawn shuts in: later you free it with …b6 and …Bb7, with …c5 or …e5, or by swapping pieces.',
          avoid: [
            {
              san: 'Nf6',
              why: '2…Nf6?! ignores the c4 pawn: 3.cxd5, and after 3…Nxd5 4.e4 kicks the knight and White has the centre for free (Stockfish about +0.6).',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops and adds a second attacker to d5.',
          arrows: ['c3d5:r', 'c4d5:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop and add a third defender to d5, after the e6 pawn and your queen.',
          arrows: ['f6d5', 'f6e4'],
          detail: 'This is the classical set-up: …Nf6, …Be7 and castle, and only then a plan to free your game.',
        },
        {
          san: 'Bg5',
          why: 'The Modern Variation: White pins your f6 knight, a defender of d5, to the queen.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'Be7',
          why: 'Break the pin by putting the bishop between the knight and your queen.',
          detail: 'Now Bxf6 is just a swap: you take back with the bishop and your pawns stay whole.',
          avoid: [
            {
              san: 'h6',
              why: '4…h6? 5.Bxf6, and you can\'t take back with the queen: 5…Qxf6 6.cxd5 exd5 7.Nxd5 hits the queen and wins a pawn. 5…gxf6 wrecks your kingside (Stockfish about +1.0).',
            },
          ],
        },
        {
          san: 'e3',
          why: 'White backs up d4 and opens a diagonal for the f1 bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe before anything happens in the centre.',
        },
        {
          san: 'Nf3',
          why: 'White develops the last minor piece and covers e5.',
          arrows: ['f3e5'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop: it has to drop back or give itself up for your knight.',
          arrows: ['h6g5:r'],
          detail: 'If Bxf6, take back with the bishop and you have the bishop pair. …h6 also gives your king an escape square on h7 for later.',
        },
        {
          san: 'Bh4',
          why: 'The bishop keeps its eye on f6.',
          arrows: ['h4f6:y'],
        },
        {
          san: 'Ne4',
          why: 'The Lasker Defense: jump into e4 and offer to swap two pairs of minor pieces.',
          arrows: ['e7h4:r', 'e4c3:r'],
          detail:
            'With the knight gone from f6, your e7 bishop hits the h4 bishop, so White has to swap it or move it again. Each swap gives your cramped pieces more room, and the d5 pawn holds the knight on e4.',
        },
        {
          san: 'Bxe7',
          why: 'White swaps off the dark-squared bishops.',
        },
        {
          san: 'Qxe7',
          why: 'Take back with the queen, which keeps an eye on b4.',
          arrows: ['e7b4'],
        },
        {
          san: 'Rc1',
          why: 'White puts a rook on the c-file, opposite your c-pawn.',
        },
        {
          san: 'c6',
          why: 'Back up d5 with a pawn, so the e4 knight stays well supported.',
          arrows: ['c6d5'],
          detail: 'Next swap knights on c3 and take on c4: the usual plan in the Lasker Defense, now that d5 has a pawn behind it.',
          avoid: [
            {
              san: 'dxc4',
              why: '9…dxc4?? takes away the e4 knight\'s only support: 10.Nxe4 and you are a piece for a pawn down (Stockfish about +6.5).',
            },
          ],
        },
        {
          san: 'Bd3',
          why: 'White develops and hits your e4 knight a second time.',
          arrows: ['d3e4:r', 'c3e4:r'],
        },
        {
          san: 'Nxc3',
          why: 'Swap the knight before White wins it.',
          detail: 'Two white pieces attack e4 and only the d5 pawn guards it, so the knight has to go now.',
        },
        {
          san: 'Rxc3',
          why: 'White recaptures with the rook.',
        },
        {
          san: 'dxc4',
          why: 'Take on c4 now: the d3 bishop has to move again to win the pawn back.',
        },
        {
          san: 'Bxc4',
          why: 'White wins the pawn back.',
        },
        {
          san: 'Nd7',
          why: 'Develop the last knight, where it backs up …e5 or …c5.',
          arrows: ['d7e5', 'd7c5'],
        },
      ],
      plan:
        'Finish with …b6 and …Bb7, then free your game with …c5 or …e5. After …c5 the b7 bishop\'s long diagonal opens; …e5 gives your pieces room in the centre. You have no weak pawns, so White has nothing to attack. Stockfish about +0.05: level.',
    },
    {
      id: 'qgd-lasker-cxd5',
      name: '9.cxd5 Nxc3 10.bxc3 exd5',
      group: '4.Bg5 — the Lasker Defense',
      story:
        'White swaps on d5 at once. Swap knights on c3 first, then take back on d5 with the pawn: your c8 bishop is free, and the c3 pawn gives you a target.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6', 'Bh4', 'Ne4', 'Bxe7', 'Qxe7',
        {
          san: 'cxd5',
          why: 'White swaps pawns on d5 at once.',
        },
        {
          san: 'Nxc3',
          why: 'Swap knights first, so you can take back on d5 with the pawn.',
          avoid: [
            {
              san: 'exd5',
              why: '9…exd5? 10.Nxd5: the knight hits your queen and nothing can take it back. You are a pawn down for nothing (Stockfish about +1.9).',
            },
          ],
        },
        {
          san: 'bxc3',
          why: 'White takes back towards the centre.',
        },
        {
          san: 'exd5',
          why: 'Recapture with the pawn: the c8 bishop\'s diagonal is open at last.',
          arrows: ['c8g4:b'],
          detail:
            'This is the Lasker Defense, Main Line. White has the half-open b-file against b7, and the d5 pawn has no pawn to guard it. In return your bishop is free and your game is easy.',
        },
      ],
      plan:
        'Develop with …Be6 or …Bg4 and …Nd7, then hit White\'s c3 and d4 pawns with …c5. If White\'s queen comes to b3, it hits both b7 and d5: guard d5 with …Rd8 or …c6. Stockfish about +0.1: level.',
    },
    {
      id: 'qgd-lasker-nxe4',
      name: '9.Nxe4 dxe4 10.Nd2 e5',
      group: '4.Bg5 — the Lasker Defense',
      story:
        'White takes your knight at once. Recapture, and when Nd2 hits the e4 pawn, strike at d4 with …e5 instead of defending it. If White pushes d5, prop up e4 with …f5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6', 'Bh4', 'Ne4', 'Bxe7', 'Qxe7',
        {
          san: 'Nxe4',
          why: 'White takes the knight straight away.',
        },
        {
          san: 'dxe4',
          why: 'Recapture: the new pawn on e4 attacks the f3 knight.',
          arrows: ['e4f3:r'],
        },
        {
          san: 'Nd2',
          why: 'The knight drops back and attacks your e4 pawn, which has no defender.',
          arrows: ['d2e4:r'],
        },
        {
          san: 'e5',
          why: 'Strike at d4 instead of defending e4.',
          arrows: ['e5d4:r', 'c8g4:b'],
          detail:
            'If 11.Nxe4, then 11…exd4 opens the e-file and your queen hits the knight; see the next line. …e5 also opens the diagonal of your c8 bishop.',
        },
        {
          san: 'd5',
          why: 'White pushes past your pawn and keeps the centre closed.',
        },
        {
          san: 'f5',
          why: 'Prop up the e4 pawn with another pawn.',
          arrows: ['f5e4'],
          detail: 'Your pawns on e5, f5 and e4 give you space on the kingside; White\'s c4 and d5 pawns do the same on the queenside.',
          avoid: [
            {
              san: 'c6',
              why: '11…c6?! 12.Nxe4 cxd5 13.Qxd5: White has won the e4 pawn (Stockfish about +0.35).',
            },
          ],
        },
      ],
      plan:
        'Develop with …Nd7–f6 and …Bd7, and keep e4 protected. Your extra space on the kingside lets you push …f4 later, while White plays on the queenside with b4 and c5. Stockfish about −0.3: a shade better for you.',
    },
    {
      id: 'qgd-lasker-nxe4-trap',
      name: '9.Nxe4 dxe4 10.Nd2 e5 11.Nxe4? exd4',
      group: '4.Bg5 — the Lasker Defense',
      story:
        'If White grabs the e4 pawn, take on d4: the e-file opens onto the knight. When White guards it with the queen, …Rd8 drives the queen away and the knight falls.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6', 'Bh4', 'Ne4', 'Bxe7', 'Qxe7', 'Nxe4', 'dxe4', 'Nd2', 'e5',
        {
          san: 'Nxe4',
          why: 'White grabs the e4 pawn, but this is a mistake.',
        },
        {
          san: 'exd4',
          why: 'Take on d4: the e-file opens and your queen hits the e4 knight.',
          arrows: ['e7e4:r'],
        },
        {
          san: 'Qxd4',
          why: 'White takes back and guards the knight with the queen.',
          arrows: ['d4e4'],
        },
        {
          san: 'Rd8',
          why: 'Hit the queen: it can\'t move and still guard the knight.',
          arrows: ['d8d4:r'],
          detail:
            'The queen could guard e4 from d5, d3 or e5, but the rook covers d5 and d3 and your queen covers e5. White\'s own c4 pawn and e4 knight block the rank, so the knight is lost.',
        },
      ],
      plan:
        'White\'s best is Nf6+, giving the knight away with check: take with …gxf6, and the queen still has to move. You are a piece for a pawn up: develop with …Nc6 and …Be6, and trade pieces. Stockfish about −6: winning.',
    },
    {
      id: 'qgd-lasker-bd3',
      name: '9.Bd3 Nxc3 10.bxc3 dxc4',
      group: '4.Bg5 — the Lasker Defense',
      story: 'White hits the e4 knight with the bishop. Swap on c3, take on c4 so the bishop moves again, and play …b6 and …Bb7.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6', 'Bh4', 'Ne4', 'Bxe7', 'Qxe7',
        {
          san: 'Bd3',
          why: 'White develops and puts a second attacker on your e4 knight.',
          arrows: ['d3e4:r', 'c3e4:r'],
        },
        {
          san: 'Nxc3',
          why: 'Swap the knight off before it is lost.',
          avoid: [
            {
              san: 'dxc4',
              why: '9…dxc4?? removes the knight\'s defender: 10.Bxe4 and you have lost a piece for a pawn (Stockfish about +6.6).',
            },
          ],
        },
        {
          san: 'bxc3',
          why: 'White recaptures with the b-pawn.',
        },
        {
          san: 'dxc4',
          why: 'Take on c4: the bishop has to move a second time.',
        },
        {
          san: 'Bxc4',
          why: 'The bishop takes the pawn back.',
        },
        {
          san: 'b6',
          why: 'Make room for the c8 bishop on b7.',
          arrows: ['c8b7:b'],
        },
      ],
      plan:
        'Play …Bb7, …Nd7 and …c5 to hit White\'s c3 and d4 pawns. White has more space in the centre, but you have no weaknesses and your pieces have room. Stockfish about −0.15: level.',
    },
    {
      id: 'qgd-lasker-qc2',
      name: '9.Qc2 Nxc3 10.Qxc3 dxc4',
      group: '4.Bg5 — the Lasker Defense',
      story: 'White adds the queen to the attack on e4. Swap on c3, take on c4 and fianchetto your c8 bishop with …b6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6', 'Bh4', 'Ne4', 'Bxe7', 'Qxe7',
        {
          san: 'Qc2',
          why: 'White\'s queen joins the attack on your e4 knight.',
          arrows: ['c2e4:r'],
        },
        {
          san: 'Nxc3',
          why: 'Trade knights while e4 is still guarded.',
          avoid: [
            {
              san: 'dxc4',
              why: '9…dxc4?? leaves the knight without support: 10.Qxe4 wins it (Stockfish about +6.8).',
            },
          ],
        },
        {
          san: 'Qxc3',
          why: 'White takes back with the queen.',
        },
        {
          san: 'dxc4',
          why: 'Take on c4, so the f1 bishop spends a move winning it back.',
        },
        {
          san: 'Bxc4',
          why: 'White recaptures with the bishop.',
        },
        {
          san: 'b6',
          why: 'Prepare …Bb7 to put the c8 bishop on the long diagonal.',
          arrows: ['c8b7:b'],
        },
      ],
      plan:
        '…Bb7, …Nd7 and …c5 complete your development. White\'s queen and rook may line up on the c-file against c7, so don\'t delay …c5 for long. Stockfish about −0.1: level.',
    },
    {
      id: 'qgd-lasker-bg3',
      name: '8.Bg3 Nxc3 9.bxc3 c5',
      group: '4.Bg5 — the Lasker Defense',
      story: 'White keeps the dark-squared bishops on with Bg3. Swap on c3 and hit d4 with …c5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6', 'Bh4', 'Ne4',
        {
          san: 'Bg3',
          why: 'The bishop steps back to keep the dark-squared bishops on.',
        },
        {
          san: 'Nxc3',
          why: 'Swap off White\'s knight and leave White with doubled c-pawns.',
        },
        {
          san: 'bxc3',
          why: 'White takes back with the b-pawn.',
        },
        {
          san: 'c5',
          why: 'Hit d4, the pawn that holds White\'s centre together.',
          arrows: ['c5d4:r'],
        },
      ],
      plan:
        'Play …Nc6, then …b6 and …Ba6 to hit the c4 pawn. If White takes on d5, take back with the e-pawn and your c8 bishop is free. While White\'s c-pawns stay doubled, they are a target. Stockfish about 0.0: level.',
    },

    // ─────────────────────────────── 4.Bg5: White avoids the Lasker Defense
    {
      id: 'qgd-bxf6-cxd5',
      name: '7.Bxf6 Bxf6 8.cxd5 exd5',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'White gives up the bishop for your knight. Take back with the bishop and, after cxd5, with the e-pawn: you have the bishop pair and a solid centre.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6',
        {
          san: 'Bxf6',
          why: 'White gives up the bishop for your knight rather than retreat.',
        },
        {
          san: 'Bxf6',
          why: 'Take back with the bishop: you have the bishop pair.',
          arrows: ['f6d4:r'],
        },
        {
          san: 'cxd5',
          why: 'White swaps on d5.',
        },
        {
          san: 'exd5',
          why: 'Recapture with the e-pawn, which frees your c8 bishop.',
          arrows: ['c8f5:b'],
        },
      ],
      plan:
        'Play …c6, …Nd7 and …Re8; the c8 bishop goes to e6, or to f5 while White\'s f1 bishop is still at home. Your dark-squared bishop has no opposite number, so open lines favour you. Keep d5 well guarded and don\'t hurry. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-bxf6-bd3',
      name: '7.Bxf6 Bxf6 8.Bd3 dxc4',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'After Bxf6 White develops with Bd3. Take on c4 so the bishop moves again, then …Nd7 and a break with …c5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6', 'Bxf6', 'Bxf6',
        {
          san: 'Bd3',
          why: 'White develops the bishop towards your king.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'dxc4',
          why: 'Take on c4: the bishop that just came out has to move again.',
        },
        {
          san: 'Bxc4',
          why: 'White takes the pawn back.',
        },
        {
          san: 'Nd7',
          why: 'Develop the knight, where it backs up the …c5 break.',
          arrows: ['d7c5'],
        },
      ],
      plan:
        'Break with …c5 to challenge d4: once that pawn goes, your f6 bishop rakes the long diagonal. Bring the c8 bishop out after the break, and the bishop pair tells as the position opens. Don\'t rush …e5 while d4 can take it with a gain of time on your f6 bishop. Stockfish about −0.15: level.',
    },
    {
      id: 'qgd-bg5-bf4',
      name: '7.Bf4 c5',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'The bishop drops back to f4. With the pressure off f6, hit d4 with …c5 at once.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'h6',
        {
          san: 'Bf4',
          why: 'The bishop drops back to f4 and takes the pressure off f6.',
        },
        {
          san: 'c5',
          why: 'Your knight is no longer under fire, so hit d4 at once.',
          arrows: ['c5d4:r'],
        },
      ],
      plan:
        'If dxc5, take back with the bishop. If White leaves the tension, …Nc6 and …cxd4 or …dxc4 open lines for your pieces. If White ends up with an isolated d-pawn, put a piece on d5 in front of it and trade pieces. Stockfish about −0.1: level.',
    },
    {
      id: 'qgd-6bd3',
      name: '6.Bd3 dxc4 7.Bxc4 c5',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'White develops the f1 bishop before the king\'s knight. Take on c4 so it moves twice, and hit d4 with …c5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O',
        {
          san: 'Bd3',
          why: 'White develops the bishop before the king\'s knight.',
        },
        {
          san: 'dxc4',
          why: 'Take on c4 now, while it costs White a second bishop move.',
        },
        {
          san: 'Bxc4',
          why: 'White regains the pawn with the bishop.',
        },
        {
          san: 'c5',
          why: 'Strike at d4 while White\'s king is still in the centre.',
          arrows: ['c5d4:r'],
        },
      ],
      plan:
        'Follow with …a6, …Nbd7 or …Nc6, and …cxd4 when it suits you. If White takes on c5, take back with the bishop. The game opens up and your pieces come out easily. Stockfish about −0.15: level.',
    },
    {
      id: 'qgd-6cxd5',
      name: '6.cxd5 exd5 7.Nf3 c6',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'White swaps on d5 before Nf3. Take back with the e-pawn: it is now an Exchange Variation. Play …c6 and …Nbd7.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O',
        {
          san: 'cxd5',
          why: 'White swaps on d5, turning it into an Exchange Variation.',
        },
        {
          san: 'exd5',
          why: 'Recapture with the e-pawn: an Exchange structure with your c8 bishop free.',
          detail: '6…Nxd5 is a shade stronger, but taking with the pawn gives you the Exchange Variation structure you know from 4.cxd5.',
        },
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight.',
        },
        {
          san: 'c6',
          why: 'Back up d5 with the c-pawn, as in the Exchange Variation.',
          arrows: ['c6d5'],
        },
      ],
      plan: 'After 8.Bd3 Nbd7 this is the same position as the Exchange Variation with 7.Bd3 c6 8.Nf3: see that line.',
    },
    {
      id: 'qgd-5nf3',
      name: '5.Nf3 O-O 6.e3 h6',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'White plays Nf3 before e3. Castle and play …h6 as usual: it is the main line by another order.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7',
        {
          san: 'Nf3',
          why: 'White develops the knight before playing e3.',
        },
        {
          san: 'O-O',
          why: 'Castle first; …h6 and …Ne4 can wait a move.',
        },
        {
          san: 'e3',
          why: 'White backs up d4: the main line by another move order.',
        },
        'h6',
      ],
      plan: 'This is the main line. After 7.Bh4 Ne4 see the Lasker Defense lines; after 7.Bxf6 or 7.Bf4, see those lines.',
    },
    {
      id: 'qgd-5nf3-cxd5',
      name: '5.Nf3 O-O 6.cxd5 exd5 7.e3 c6',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'White swaps on d5 after Nf3. Recapture with the e-pawn and set up with …c6 and …Nbd7, as in the Exchange Variation.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'Nf3', 'O-O',
        {
          san: 'cxd5',
          why: 'White exchanges on d5 with the knight already on f3.',
        },
        {
          san: 'exd5',
          why: 'Take back with the e-pawn and open the c8 bishop\'s diagonal.',
        },
        {
          san: 'e3',
          why: 'White supports d4 and frees the f1 bishop.',
        },
        'c6',
        {
          san: 'Bd3',
          why: 'White develops the bishop to d3, where it eyes h7.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'Nbd7',
          why: 'Develop the knight; it heads for f8 after …Re8.',
          arrows: ['d7f8'],
        },
      ],
      plan:
        'This is the same position as the Exchange Variation with 7.Bd3 c6 8.Nf3 Nbd7: play …Re8 and …Nf8, then …Ne4 to swap pieces.',
    },
    {
      id: 'qgd-5nf3-bxf6',
      name: '5.Nf3 O-O 6.Bxf6 Bxf6',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'White takes on f6 straight away. Take back with the bishop: you have the bishop pair and nothing to worry about.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'Nf3', 'O-O',
        {
          san: 'Bxf6',
          why: 'White gives up the bishop for your knight.',
        },
        {
          san: 'Bxf6',
          why: 'Recapture with the bishop and keep your pawns whole.',
        },
      ],
      plan:
        'Play …c6, …Nbd7, …dxc4 and …c5 to open lines for your bishops. If 7.e4, take on e4 and hit d4 with …Nc6: White will struggle to hold the d4 pawn. Stockfish about −0.1: level.',
    },
    {
      id: 'qgd-5cxd5',
      name: '5.cxd5 exd5',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'White swaps on d5 at move 5. Take back with the pawn: this is the Exchange Variation with 5.Bg5 Be7, by another order.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7',
        {
          san: 'cxd5',
          why: 'White swaps on d5 before playing e3.',
        },
        {
          san: 'exd5',
          why: 'Take back with the e-pawn: it is the Exchange Variation.',
          detail: '5…Nxd5 is fine too, but …exd5 keeps to the structure you know.',
        },
      ],
      plan: 'This is the Exchange Variation after 4.cxd5 exd5 5.Bg5 Be7: castle and play …c6 and …Nbd7.',
    },
    {
      id: 'qgd-5bxf6',
      name: '5.Bxf6 Bxf6',
      group: '4.Bg5 — White avoids the Lasker Defense',
      story: 'White swaps the bishop for your knight before e3. Take back with the bishop: you have the bishop pair.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7',
        {
          san: 'Bxf6',
          why: 'White gives up the bishop for your knight at once.',
        },
        {
          san: 'Bxf6',
          why: 'Take back with the bishop, which now eyes d4.',
          arrows: ['f6d4:r'],
        },
      ],
      plan: 'Castle, then …c6 and …Nd7, or …c5 to break up the d4 pawn that blocks your f6 bishop. If cxd5, recapture with …exd5. Stockfish about −0.15: level.',
    },

    // ─────────────────────────────── 4.cxd5: the Exchange Variation
    {
      id: 'qgd-ex-qc2',
      name: '5.Bg5 Be7 6.e3 O-O 7.Bd3 c6 8.Qc2 Nbd7',
      group: '4.cxd5 — the Exchange Variation',
      story:
        'Take back on d5 with the e-pawn. Break the pin with …Be7, castle, then …c6 and …Nbd7: the knight heads for f8 and e6 or g6 after …Re8.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6',
        {
          san: 'cxd5',
          why: 'The Exchange Variation: White swaps pawns and fixes the structure.',
        },
        {
          san: 'exd5',
          why: 'Take back with the e-pawn: your c8 bishop is free now.',
          arrows: ['c8g4:b'],
          detail:
            'You get the half-open e-file and an open diagonal for the c8 bishop. White gets a clear plan in return: b4 and b5 to break up your queenside.',
        },
        {
          san: 'Bg5',
          why: 'White pins the f6 knight, which guards d5.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'Be7',
          why: 'Break the pin with the bishop.',
          avoid: [
            {
              san: 'Bf5',
              why: '5…Bf5? 6.Bxf6 removes the knight that guards d5. After 6…Qxf6 7.Nxd5 the knight wins d5 and hits your queen; after 6…gxf6 7.Qb3 hits b7 and d5, and one of them falls: 7…b6 drops d5, and after 7…c6 8.Qxb7 takes b7 (Stockfish about +1.3).',
            },
          ],
        },
        {
          san: 'e3',
          why: 'White backs up d4 and opens the f1 bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle before you decide where the c8 bishop goes.',
          avoid: [
            {
              san: 'Bf5',
              why: '6…Bf5? 7.Bxf6 Bxf6 8.Qb3: with the knight gone, the queen hits d5 and b7 at once (Stockfish about +1.1).',
            },
          ],
        },
        {
          san: 'Bd3',
          why: 'White puts the bishop on its best diagonal, aimed at h7.',
          arrows: ['d3h7:y'],
          detail: 'From d3 the bishop also covers f5. Nothing of yours guards that square, so …Bf5 now would simply lose the bishop.',
        },
        {
          san: 'c6',
          why: 'Back up d5 with the c-pawn, so it no longer depends on the f6 knight.',
          arrows: ['c6d5'],
          avoid: [
            {
              san: 'Ne4',
              why: '7…Ne4?? 8.Bxe7 Qxe7 9.Nxd5 hits your queen, and every escape loses material: …Qd6, …Qd8, …Qd7 or …Qg5 leaves the e4 knight to Bxe4, …Qe6 or …Qe8 allows Nxc7, forking queen and rook, and …Qh4 meets g3 (Stockfish about +6.9).',
            },
            {
              san: 'Bf5',
              why: '7…Bf5?? 8.Bxf5: nothing guards f5, so you are simply a piece down (Stockfish about +7.5).',
            },
          ],
        },
        {
          san: 'Qc2',
          why: 'White lines up queen and bishop on h7.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'Nbd7',
          why: 'Develop the knight; after …Re8 it goes to f8, where it guards h7.',
          arrows: ['d7f8'],
          avoid: [
            {
              san: 'Bg4',
              why: '8…Bg4? 9.Bxf6 Bxf6 10.Bxh7+: Bxf6 removed the knight that guarded h7, and White wins a pawn with check (Stockfish about +1.7).',
            },
          ],
        },
      ],
      plan:
        'Play …Re8, …Nf8, then …Ne6 or …Ng6, and …h6 to ask the g5 bishop. …Ne4 swaps pieces once d5 is safe. If White castles short and pushes b4 and b5, keep pieces on the kingside and use the e4 square; if White castles long, attack with …b5 and …a5. Stockfish about +0.2: level.',
    },
    {
      id: 'qgd-ex-nge2',
      name: '5.Bg5 Be7 6.e3 O-O 7.Bd3 c6 8.Nge2 Nbd7',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White develops the knight to e2, aiming for f3 and e4. Develop with …Nbd7 and …Re8 as usual.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Bg5', 'Be7', 'e3', 'O-O', 'Bd3', 'c6',
        {
          san: 'Nge2',
          why: 'White\'s knight goes to e2, so the f-pawn is free to push to f3.',
          arrows: ['f2f3:y'],
        },
        {
          san: 'Nbd7',
          why: 'Develop the knight towards f8.',
          arrows: ['d7f8'],
        },
      ],
      plan:
        'Play …Re8 and …Nf8, then …Ne6 or …Ng6. If White plays f3 to prepare e4, keep your rook on e8 and your pieces ready for the centre to open; if White goes for b4 and b5, answer with …a5 and …Ne4. Stockfish about +0.1: level.',
    },
    {
      id: 'qgd-ex-nf3',
      name: '5.Bg5 Be7 6.e3 O-O 7.Bd3 c6 8.Nf3 Nbd7',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White develops the king\'s knight to f3. …Nbd7, …Re8 and …Nf8 as before; with the knight on f3, …Ne4 trades pieces.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Bg5', 'Be7', 'e3', 'O-O', 'Bd3', 'c6',
        {
          san: 'Nf3',
          why: 'White develops the knight to f3 and keeps e5 covered.',
          arrows: ['f3e5'],
        },
        'Nbd7',
      ],
      plan:
        'Play …Re8, …Nf8 and …Ne4: the knight is safe on e4 and offers to swap. If White sets up b4 and b5, keep the queenside closed with …a5 and put your pieces on the kingside. Stockfish about +0.2: level.',
    },
    {
      id: 'qgd-ex-7qc2',
      name: '5.Bg5 Be7 6.e3 O-O 7.Qc2 c6 8.Bd3 Nbd7',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White plays Qc2 before Bd3. Play …c6 and …Nbd7 as usual: it is the same position.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Bg5', 'Be7', 'e3', 'O-O',
        {
          san: 'Qc2',
          why: 'White\'s queen comes to c2 before the bishop goes to d3.',
        },
        {
          san: 'c6',
          why: 'Guard d5 with the c-pawn, as against 7.Bd3.',
          arrows: ['c6d5'],
        },
        {
          san: 'Bd3',
          why: 'White develops the bishop to d3, behind which the queen aims at h7.',
        },
        'Nbd7',
      ],
      plan: 'This is the same position as 7.Bd3 c6 8.Qc2 Nbd7: see that line.',
    },
    {
      id: 'qgd-ex-6nf3',
      name: '5.Bg5 Be7 6.Nf3 O-O',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White develops the knight before e3. Castle: after 7.e3 c6 8.Bd3 Nbd7 you are back in the main lines.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Bg5', 'Be7',
        {
          san: 'Nf3',
          why: 'White brings out the king\'s knight and leaves e3 for later.',
        },
        {
          san: 'O-O',
          why: 'Castle: the plan is the same as against 6.e3.',
        },
      ],
      plan: 'This is the same position as 4.Bg5 Be7 5.Nf3 O-O 6.cxd5 exd5: after 7.e3, play …c6 and …Nbd7.',
    },
    {
      id: 'qgd-ex-6qc2',
      name: '5.Bg5 Be7 6.Qc2 O-O 7.e3 c6',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White plays Qc2 early, which stops …Bf5. Castle and play …c6: it joins the 7.Qc2 line.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Bg5', 'Be7',
        {
          san: 'Qc2',
          why: 'White\'s queen covers f5, so your c8 bishop can\'t go there.',
          arrows: ['c2f5:r'],
        },
        {
          san: 'O-O',
          why: 'Castle, and keep the c8 bishop at home for now.',
          avoid: [
            {
              san: 'Bf5',
              why: '6…Bf5?? 7.Qxf5: the queen on c2 sees all the way to f5, and nothing guards your bishop there (Stockfish about +7.2).',
            },
          ],
        },
        {
          san: 'e3',
          why: 'White plays e3, opening the way for the f1 bishop.',
        },
        'c6',
      ],
      plan: 'This is the same position as 6.e3 O-O 7.Qc2 c6: after 8.Bd3, play …Nbd7.',
    },
    {
      id: 'qgd-ex-5nf3-bg5',
      name: '5.Nf3 Be7 6.Bg5 O-O',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White plays Nf3 first. Develop with …Be7; after 6.Bg5, castle and you are in the 6.Nf3 line.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5',
        {
          san: 'Nf3',
          why: 'White develops the knight before deciding where the c1 bishop goes.',
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle.',
          detail: '5…c6 is just as good. …Be7 keeps the move orders simple: after Bg5 you are back in the main lines.',
        },
        {
          san: 'Bg5',
          why: 'White puts the bishop on g5 after all.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 5.Bg5 Be7 6.Nf3 O-O: after 7.e3, play …c6 and …Nbd7.',
    },
    {
      id: 'qgd-ex-5nf3-bf4',
      name: '5.Nf3 Be7 6.Bf4 c6',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White develops the bishop to f4 instead of g5. Play …c6, then mirror White\'s bishop with …Bf5, after …g6 if a queen on c2 covers f5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Nf3', 'Be7',
        {
          san: 'Bf4',
          why: 'White develops the bishop to f4, where it can\'t be asked with …h6.',
        },
        {
          san: 'c6',
          why: 'Back up d5 first; the c8 bishop heads for f5 next, after …g6 if a queen on c2 covers f5.',
          arrows: ['c6d5', 'c8f5:b'],
        },
      ],
      plan:
        'Bring the bishop to f5 while neither Bd3 nor Qc2 covers it. Against 7.Qc2, play …g6 first so a pawn guards f5: 7…Bf5?? 8.Qxf5 would lose the bishop. Then …Nbd7 and castle. If White plays Qb3 against b7, …Qb6 offers a queen swap. With the bishops on f4 and f5, the game stays calm and level. Stockfish about 0.0.',
    },
    {
      id: 'qgd-ex-5nf3-e3',
      name: '5.Nf3 Be7 6.e3 O-O',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White plays a quiet e3 and leaves the c1 bishop at home. Castle and develop freely.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Nf3', 'Be7',
        {
          san: 'e3',
          why: 'White plays the quiet e3, shutting in the c1 bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle: with White\'s bishop behind its pawns, there is no pin to worry about.',
        },
      ],
      plan:
        'Play …c6, …Nbd7 and …Bg4, or …Bf5 while neither Bd3 nor Qc2 covers f5. White\'s c1 bishop is passive behind the e3 pawn, so you have the easier development. Stockfish about −0.1: level.',
    },
    {
      id: 'qgd-ex-5nf3-g3',
      name: '5.Nf3 Be7 6.g3 O-O',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White fianchettoes the f1 bishop against d5. Castle and play …c6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5', 'Nf3', 'Be7',
        {
          san: 'g3',
          why: 'White prepares Bg2 to put pressure on d5.',
        },
        {
          san: 'O-O',
          why: 'Castle, and support d5 with …c6 next.',
        },
      ],
      plan: 'Play …c6, …Re8 and …Nbd7, and develop the c8 bishop to f5 or e6. The f3 knight blocks the g2 bishop for now; with d5 backed up by a pawn, it has little to hit when the knight moves. Stockfish about −0.2: level.',
    },
    {
      id: 'qgd-ex-5bf4',
      name: '5.Bf4 Bd6',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White develops the bishop to f4. Offer to swap it with …Bd6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5',
        {
          san: 'Bf4',
          why: 'White develops the bishop to f4, outside the pawn chain.',
        },
        {
          san: 'Bd6',
          why: 'Offer to swap White\'s active bishop for your own.',
          arrows: ['d6f4:r'],
          detail: 'Your usual …Be7 is worse here (Stockfish about +0.4, against about 0.0 after …Bd6): on d6 the bishop meets White\'s f4 bishop head on, and a swap takes off White\'s most active piece.',
        },
      ],
      plan:
        'If Bxd6, take back with the queen, castle and play …c6, with …Bf5 if neither Bd3 nor Qc2 covers f5. If the bishop retreats, play …c6 and castle. With the dark-squared bishops gone, White has little to press with. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-ex-5g3',
      name: '5.g3 c6',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White fianchettoes against d5. Back up d5 with …c6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5',
        {
          san: 'g3',
          why: 'White prepares Bg2 to aim at d5.',
        },
        {
          san: 'c6',
          why: 'Guard d5 with a pawn before the g2 bishop arrives.',
          arrows: ['c6d5'],
        },
      ],
      plan: 'Play …Bd6 or …Be7, castle, and develop the c8 bishop to f5. When the g2 bishop arrives it hits d5, but the c6 pawn holds it. Stockfish about −0.2: level.',
    },
    {
      id: 'qgd-ex-5e3',
      name: '5.e3 c6',
      group: '4.cxd5 — the Exchange Variation',
      story: 'White plays a quiet e3. Back up d5 with …c6 and develop freely.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5',
        {
          san: 'e3',
          why: 'White answers the swap with e3, leaving the c1 bishop behind its pawns.',
        },
        {
          san: 'c6',
          why: 'Support d5 with a pawn and keep the c8 bishop\'s diagonal open.',
          arrows: ['c6d5', 'c8f5:b'],
        },
      ],
      plan: 'Play …Bd6, castle and …Re8, and bring the c8 bishop to g4, or to f5 before White\'s bishop reaches d3. White\'s c1 bishop is shut in, so you are at least level. Stockfish about −0.25.',
    },

    // ─────────────────────────────── 4.Nf3: the Three Knights Variation
    {
      id: 'qgd-3n-bg5',
      name: '4.Nf3 Be7 5.Bg5 O-O',
      group: '4.Nf3 — the Three Knights Variation',
      story: 'Against 4.Nf3, develop with …Be7. If White plays Bg5, castle: it is the main line by another order.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6',
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight and keeps the c1 bishop\'s options open.',
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle, the same set-up as always.',
        },
        {
          san: 'Bg5',
          why: 'White chooses Bg5 after all, eyeing the f6 knight.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 4.Bg5 Be7 5.Nf3 O-O. After 6.e3, play …h6 and …Ne4: see the Lasker Defense lines.',
    },
    {
      id: 'qgd-3n-cxd5',
      name: '4.Nf3 Be7 5.cxd5 exd5',
      group: '4.Nf3 — the Three Knights Variation',
      story: 'White swaps on d5 after Nf3. Take back with the e-pawn: it is the Exchange Variation with 5.Nf3 Be7.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7',
        {
          san: 'cxd5',
          why: 'White releases the tension on d5.',
        },
        {
          san: 'exd5',
          why: 'Take back with the pawn and open the c8 bishop\'s diagonal.',
          avoid: [
            {
              san: 'Nxd5',
              why: '5…Nxd5?! 6.e4 kicks the knight, and after 6…Nxc3 7.bxc3 White has a big pawn centre (Stockfish about +0.55).',
            },
          ],
        },
      ],
      plan: 'This is the same position as 4.cxd5 exd5 5.Nf3 Be7: see the Exchange Variation lines.',
    },
    {
      id: 'qgd-3n-e3-bd3',
      name: '5.e3 O-O 6.Bd3 dxc4 7.Bxc4 c5 8.O-O a6',
      group: '4.Nf3 — the Three Knights Variation',
      story:
        'Against the quiet 5.e3, castle. When the f1 bishop comes out, take on c4 so it moves again, and hit d4 with …c5. Then …a6 makes room for …b5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7',
        {
          san: 'e3',
          why: 'White plays the quiet e3, keeping the c1 bishop at home.',
        },
        {
          san: 'O-O',
          why: 'Castle and wait for the f1 bishop to move.',
        },
        {
          san: 'Bd3',
          why: 'White develops the bishop to d3.',
        },
        {
          san: 'dxc4',
          why: 'The bishop has moved once, so take on c4 and make it move again.',
        },
        {
          san: 'Bxc4',
          why: 'White recaptures.',
        },
        {
          san: 'c5',
          why: 'Strike at d4 with the gained time.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'a6',
          why: 'Make room for …b5, which gains space and gives the c8 bishop the b7 square.',
          arrows: ['b7b5:b'],
        },
      ],
      plan:
        'Play …b5 and …Bb7, then …Nbd7 and …Qc7. If dxc5, take back with the bishop. If White plays a4 to stop …b5, develop with …Nc6 and swap on d4 when it suits you. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-3n-e3-be2',
      name: '5.e3 O-O 6.Be2 dxc4 7.Bxc4 c5',
      group: '4.Nf3 — the Three Knights Variation',
      story: 'White develops the bishop to e2. Take on c4 here too: it is the same position as 6.Bd3 dxc4 7.Bxc4.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'e3', 'O-O',
        {
          san: 'Be2',
          why: 'White develops the bishop to e2.',
        },
        {
          san: 'dxc4',
          why: 'Take on c4, so the bishop moves a second time.',
        },
        {
          san: 'Bxc4',
          why: 'The e2 bishop takes back on c4.',
        },
        'c5',
      ],
      plan: 'This is the same position as 6.Bd3 dxc4 7.Bxc4 c5: see that line.',
    },
    {
      id: 'qgd-3n-e3-b3',
      name: '5.e3 O-O 6.b3 b6',
      group: '4.Nf3 — the Three Knights Variation',
      story: 'White prepares Bb2. Mirror it with …b6 and …Bb7.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'e3', 'O-O',
        {
          san: 'b3',
          why: 'White prepares Bb2 and props up c4.',
        },
        {
          san: 'b6',
          why: 'Mirror White: your c8 bishop goes to b7.',
          arrows: ['c8b7:b'],
        },
      ],
      plan: 'Play …Bb7, …Nbd7 and …c5. Both centres are solid, and your …c5 break opens lines for your pieces. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-3n-e3-a3',
      name: '5.e3 O-O 6.a3 b6',
      group: '4.Nf3 — the Three Knights Variation',
      story: 'White plays a3 to stop …Bb4 and prepare b4. Develop with …b6 and …Bb7.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'e3', 'O-O',
        {
          san: 'a3',
          why: 'White takes b4 away from your pieces and gets ready for b4.',
        },
        {
          san: 'b6',
          why: 'Prepare …Bb7, which gets the long diagonal once …dxc4 clears d5.',
          arrows: ['c8b7:b'],
        },
      ],
      plan: 'Play …Bb7, …Nbd7 and …c5, the same plan as against 6.b3. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-3n-e3-cxd5',
      name: '5.e3 O-O 6.cxd5 exd5',
      group: '4.Nf3 — the Three Knights Variation',
      story: 'White swaps on d5 late. Take back with the e-pawn: it is the same as the Exchange Variation with 5.Nf3 Be7 6.e3 O-O.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'e3', 'O-O',
        {
          san: 'cxd5',
          why: 'White swaps on d5 a move later than usual.',
        },
        {
          san: 'exd5',
          why: 'Take back with the e-pawn: the c8 bishop is free.',
        },
      ],
      plan: 'This is the same position as 4.cxd5 exd5 5.Nf3 Be7 6.e3 O-O: play …c6, …Nbd7 and …Bg4, or …Bf5 while neither Bd3 nor Qc2 covers f5.',
    },
    {
      id: 'qgd-3n-g3',
      name: '5.g3 O-O 6.Bg2 Nbd7',
      group: '4.Nf3 — the Three Knights Variation',
      story: 'White fianchettoes the f1 bishop with the knight already on c3. Castle and develop with …Nbd7, then …c6 and …b6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7',
        {
          san: 'g3',
          why: 'White prepares Bg2, with the knight already on c3.',
        },
        {
          san: 'O-O',
          why: 'Castle before the centre opens.',
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto; once the f3 knight moves, the bishop aims down the long diagonal.',
        },
        {
          san: 'Nbd7',
          why: 'Develop the knight; …c6 and …b6 come next.',
        },
      ],
      plan: 'Play …c6, …b6 and …Bb7, then …c5 to free your game. The g2 bishop sits behind the f3 knight; with d5 firmly guarded, it has little to hit when the knight moves. Stockfish about +0.1: level.',
    },

    // ─────────────────────────────── 4.Nf3 Be7 5.Bf4: the Harrwitz Attack
    {
      id: 'qgd-harrwitz-dxc5',
      name: '5.Bf4 O-O 6.e3 c5 7.dxc5 Bxc5',
      group: '4.Nf3 — the Harrwitz Attack (5.Bf4)',
      story:
        'Against 5.Bf4, castle and hit d4 with …c5. If White takes on c5, take back with the bishop.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7',
        {
          san: 'Bf4',
          why: 'The Harrwitz Attack: White develops the bishop to f4, out of reach of …h6.',
        },
        {
          san: 'O-O',
          why: 'Castle first, then decide on the break.',
        },
        {
          san: 'e3',
          why: 'White props up d4 with a pawn.',
        },
        {
          san: 'c5',
          why: 'Hit d4 at once, the usual answer to an early Bf4.',
          arrows: ['c5d4:r'],
          detail: 'With the bishop gone from c1, nothing guards b2. Once the centre opens, your queen can go to b6 to hit b2, or to a5 to pin the c3 knight.',
        },
        {
          san: 'dxc5',
          why: 'White takes on c5.',
        },
        {
          san: 'Bxc5',
          why: 'Take back with the bishop, which is active on c5.',
        },
      ],
      plan:
        'Play …Nc6 and …Qa5. If White takes on d5 and you are left with an isolated d-pawn, keep your pieces active: the pawn gives your pieces the e4 and c4 squares. Stockfish about +0.2: level.',
    },
    {
      id: 'qgd-harrwitz-cxd5',
      name: '5.Bf4 O-O 6.e3 c5 7.cxd5 Nxd5 8.Nxd5 Qxd5',
      group: '4.Nf3 — the Harrwitz Attack (5.Bf4)',
      story: 'White swaps on d5. Take back with the knight, and after Nxd5 with the queen: the queen is safe in the centre.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'Bf4', 'O-O', 'e3', 'c5',
        {
          san: 'cxd5',
          why: 'White swaps pawns on d5.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight and offer to swap White\'s c3 knight.',
          avoid: [
            {
              san: 'exd5',
              why: '7…exd5?! 8.dxc5 Bxc5 leaves you with an isolated d-pawn for White to blockade and attack (Stockfish about +0.2, against −0.2 after 7…Nxd5).',
            },
          ],
        },
        {
          san: 'Nxd5',
          why: 'White swaps knights, and the new knight on d5 hits your e7 bishop.',
          arrows: ['d5e7:r'],
        },
        {
          san: 'Qxd5',
          why: 'Take back with the queen, which hits d4 and stays safe in the centre.',
          arrows: ['d5d4:r'],
          avoid: [
            {
              san: 'cxd4',
              why: '8…cxd4?? 9.Nxe7+ Qxe7 10.exd4: the knight took your bishop with check, and you are a piece down (Stockfish about +6.8).',
            },
          ],
        },
      ],
      plan:
        'If dxc5, take back with the queen and play …Rd8 and …Nc6. Otherwise …Nc6 and …cxd4 open lines for your pieces. You are fully developed and the game is level. Stockfish about −0.15.',
    },
    {
      id: 'qgd-harrwitz-be2',
      name: '5.Bf4 O-O 6.e3 c5 7.Be2 dxc4 8.Bxc4 cxd4 9.exd4 Nc6',
      group: '4.Nf3 — the Harrwitz Attack (5.Bf4)',
      story:
        'White develops the bishop to e2. Take on c4 so it moves again, then swap on d4: White gets an isolated d-pawn. Blockade it and trade pieces.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'Bf4', 'O-O', 'e3', 'c5',
        {
          san: 'Be2',
          why: 'White develops the bishop and gets ready to castle.',
        },
        {
          san: 'dxc4',
          why: 'Take on c4, so the bishop spends a second move taking it back.',
        },
        {
          san: 'Bxc4',
          why: 'White recaptures on c4 with the bishop.',
        },
        {
          san: 'cxd4',
          why: 'Swap on d4 and decide the structure.',
        },
        {
          san: 'exd4',
          why: 'White takes back with the pawn and has an isolated d-pawn.',
          detail: 'An isolated pawn has no pawns beside it to guard it. It gives White space and open lines for now; in an endgame it is a weakness.',
        },
        {
          san: 'Nc6',
          why: 'Develop the knight and put pressure on d4.',
          arrows: ['c6d4:r'],
        },
      ],
      plan:
        'Blockade the isolated pawn with a knight on d5, where no pawn can drive it away: …Nd5 or …Nb4–d5. Then trade pieces, because every swap takes away White\'s attacking chances and leaves the pawn weaker. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-harrwitz-bd3',
      name: '5.Bf4 O-O 6.e3 c5 7.Bd3 dxc4 8.Bxc4 cxd4 9.Nxd4 Bd7',
      group: '4.Nf3 — the Harrwitz Attack (5.Bf4)',
      story: 'White puts the bishop on d3. Take on c4 and on d4; if White takes back with the knight, develop with …Bd7 and …Nc6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'Bf4', 'O-O', 'e3', 'c5',
        {
          san: 'Bd3',
          why: 'White develops the bishop to d3, aiming at h7.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'dxc4',
          why: 'Take on c4: the bishop that just came to d3 has to move again.',
        },
        {
          san: 'Bxc4',
          why: 'The bishop moves again to win the pawn back.',
        },
        'cxd4',
        {
          san: 'Nxd4',
          why: 'White takes back with the knight and keeps a pawn on e3.',
        },
        {
          san: 'Bd7',
          why: 'Develop the c8 bishop, ready for …Nc6.',
          arrows: ['d7c6'],
        },
      ],
      plan:
        'Play …Nc6, …Qb6 or …Qa5, and …Rfd8 or …Rac8. The pawns are symmetrical and you are fully developed: the game is level. Stockfish about 0.0.',
    },

    // ─────────────────────────────── Other 4th moves
    {
      id: 'qgd-4e3-nf3',
      name: '4.e3 Be7 5.Nf3 O-O',
      group: 'Other 4th moves',
      story: 'Against 4.e3, develop with …Be7. After 5.Nf3, castle: it is the 4.Nf3 Be7 5.e3 line.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6',
        {
          san: 'e3',
          why: 'White plays the quiet e3 and shuts in the c1 bishop.',
        },
        {
          san: 'Be7',
          why: 'Develop and prepare to castle: your usual set-up.',
        },
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight to f3.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 4.Nf3 Be7 5.e3 O-O: when White\'s f1 bishop moves, take on c4 and play …c5.',
    },
    {
      id: 'qgd-4e3-cxd5',
      name: '4.e3 Be7 5.cxd5 exd5',
      group: 'Other 4th moves',
      story: 'White swaps on d5 after e3. Take back with the e-pawn: your c8 bishop is free and White\'s is shut in.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'e3', 'Be7',
        {
          san: 'cxd5',
          why: 'White exchanges pawns on d5 after e3.',
        },
        {
          san: 'exd5',
          why: 'Recapture with the e-pawn: your c8 bishop has a diagonal, White\'s is behind the e3 pawn.',
          arrows: ['c8f5:b'],
        },
      ],
      plan: 'Castle, then …Re8, …c6 and …Nbd7, and bring the c8 bishop to g4, or to f5 before White\'s bishop reaches d3. White\'s c1 bishop is shut in, so the game is level. Stockfish about −0.05.',
    },
    {
      id: 'qgd-4e3-bd3',
      name: '4.e3 Be7 5.Bd3 dxc4 6.Bxc4 O-O',
      group: 'Other 4th moves',
      story: 'White develops the bishop first. Take on c4 so it moves twice, then castle; …c5 comes next.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'e3', 'Be7',
        {
          san: 'Bd3',
          why: 'White brings out the f1 bishop first.',
        },
        {
          san: 'dxc4',
          why: 'Take on c4 while it costs White a second bishop move.',
        },
        {
          san: 'Bxc4',
          why: 'The bishop recaptures on c4, its second move.',
        },
        {
          san: 'O-O',
          why: 'Castle, then hit d4 with …c5.',
        },
      ],
      plan:
        'Play …c5 next, with …a6 and …b5 to gain space. If White plays Nf3, it is the same position as 4.Nf3 Be7 5.e3 O-O 6.Bd3 dxc4 7.Bxc4. Stockfish about −0.15: level.',
    },
    {
      id: 'qgd-4bf4-nf3',
      name: '4.Bf4 c5 5.e3 cxd4 6.exd4 Be7 7.Nf3 O-O',
      group: 'Other 4th moves',
      story:
        'Against 4.Bf4, hit d4 with …c5 at once: the bishop has left the queenside. After …cxd4 exd4, develop with …Be7 and castle.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6',
        {
          san: 'Bf4',
          why: 'White develops the dark-squared bishop to f4.',
        },
        {
          san: 'c5',
          why: 'Strike at d4 at once: the bishop has left c1, so b2 is unguarded.',
          arrows: ['c5d4:r'],
          detail: '4…Be7 is playable but a little passive here. …c5 is the best answer to an early Bf4: once lines open, …Qb6 can hit the unguarded b2 pawn.',
        },
        {
          san: 'e3',
          why: 'White backs up d4.',
        },
        {
          san: 'cxd4',
          why: 'Swap on d4 before White can play Nf3 and keep the tension.',
        },
        {
          san: 'exd4',
          why: 'White takes back with the pawn.',
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and clear the way to castle.',
        },
        {
          san: 'Nf3',
          why: 'White develops the knight to its best square.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe and your plan is simple.',
        },
      ],
      plan:
        'Play …b6 and …Bb7, or …dxc4 when White\'s f1 bishop moves, leaving White an isolated d-pawn. Then blockade it on d5 and trade pieces. Stockfish about −0.1: level.',
    },
    {
      id: 'qgd-4bf4-c5',
      name: '4.Bf4 c5 5.e3 cxd4 6.exd4 Be7 7.c5 O-O',
      group: 'Other 4th moves',
      story: 'White pushes c5 to gain space on the queenside. Castle, then undermine the c5 pawn with …b6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bf4', 'c5', 'e3', 'cxd4', 'exd4', 'Be7',
        {
          san: 'c5',
          why: 'White pushes past d5 to grab queenside space.',
        },
        {
          san: 'O-O',
          why: 'Castle first; then attack the c5 pawn.',
        },
      ],
      plan: 'Undermine the c5 pawn with …b6, and put a knight on e4, where only f3 can drive it away. If Bb5, …Bd7 offers a swap. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-4bf4-5nf3',
      name: '4.Bf4 c5 5.Nf3 cxd4 6.Nxd4 Nc6',
      group: 'Other 4th moves',
      story: 'White plays Nf3 instead of e3. Take on d4 and, after Nxd4, develop the knight to c6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bf4', 'c5',
        {
          san: 'Nf3',
          why: 'White develops the knight and keeps d4 guarded.',
        },
        {
          san: 'cxd4',
          why: 'Swap on d4 while White\'s e-pawn is still at home.',
        },
        {
          san: 'Nxd4',
          why: 'White takes back with the knight.',
        },
        {
          san: 'Nc6',
          why: 'Develop and challenge the d4 knight.',
          arrows: ['c6d4:r'],
        },
      ],
      plan: 'If Nxc6, take back with the b-pawn. Then …Bb4 or …Be7, castle, and …dxc4 or …Qa5. The c- and d-files open quickly, and your pieces are ready for them. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-4a3',
      name: '4.a3 c6',
      group: 'Other 4th moves',
      story: 'White plays a3 to stop …Bb4. Back up d5 with …c6 and develop with …Nbd7 and …Bd6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6',
        {
          san: 'a3',
          why: 'White takes the b4 square away from your bishop.',
        },
        {
          san: 'c6',
          why: 'Back up d5 with a pawn and keep a solid centre.',
          arrows: ['c6d5'],
          detail: '4…Be7 is natural too, but against a3 the solid …c6 holds d5 more firmly.',
        },
      ],
      plan: 'Play …Nbd7, …Bd6 and castle, then …dxc4 and …e5, or …b5, to free your game. White\'s a3 has done little for development. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-4f3',
      name: '4.f3 c5',
      group: 'Other 4th moves',
      story: 'White plays f3 to prepare e4, but it takes the f3 square from the knight. Hit d4 with …c5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6',
        {
          san: 'f3',
          why: 'White prepares e4, but takes the best square away from the g1 knight.',
          arrows: ['f3e4:y'],
        },
        {
          san: 'c5',
          why: 'Strike at d4 before White can build a big centre.',
          arrows: ['c5d4:r'],
        },
      ],
      plan: 'Play …Nc6 and …cxd4, then …Be7 and castle. White\'s king\'s knight and f1 bishop are slow to develop, and the dark squares around White\'s king are weak. Stockfish about −0.8: clearly better for you.',
    },
    {
      id: 'qgd-4g3',
      name: '4.g3 Bb4',
      group: 'Other 4th moves',
      story: 'White fianchettoes with the knight already on c3. Pin it with …Bb4 and castle.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6',
        {
          san: 'g3',
          why: 'White prepares Bg2 to press on d5.',
        },
        {
          san: 'Bb4',
          why: 'Pin the c3 knight, a defender of e4, and get ready to castle.',
          arrows: ['b4c3:r'],
          detail: '4…Be7 is a bit passive against this set-up. From b4 the bishop pins the knight, and …Bxc3 can leave White with doubled c-pawns.',
        },
      ],
      plan: 'Castle, then …dxc4 or …c5. If a3, take on c3 and play against White\'s doubled c-pawns. Stockfish about −0.15: level.',
    },
    {
      id: 'qgd-4c5',
      name: '4.c5 b6',
      group: 'Other 4th moves',
      story: 'White pushes c5 to cramp your queenside. Attack the pawn at once with …b6.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6',
        {
          san: 'c5',
          why: 'White releases the tension to grab queenside space.',
        },
        {
          san: 'b6',
          why: 'Attack the c5 pawn before White can support it.',
          arrows: ['b6c5:r'],
          detail: 'If b4, hit that pawn too with …a5. If cxb6, take back with the a-pawn and your rook gets the a-file.',
        },
      ],
      plan:
        'Break up the c5 pawn with …b6 and …a5, then develop with …Bd6 or …Be7 and castle. With c5 gone, White\'s d4 pawn is a target and you have the e5 square for a break. Stockfish about −0.5: slightly better for you.',
    },

    // ─────────────────────────────── 3.Nf3: the Catalan Opening and other set-ups
    {
      id: 'qgd-nf3-nc3',
      name: '3.Nf3 Nf6 4.Nc3 Be7',
      group: '3.Nf3 — the Catalan Opening and others',
      story: 'Against 3.Nf3, play …Nf6. After 4.Nc3 Be7 you are in the 4.Nf3 lines.',
      moves: [
        'd4', 'd5', 'c4', 'e6',
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight and keeps g3, Nc3 and e3 in reserve.',
        },
        {
          san: 'Nf6',
          why: 'Develop and guard d5: the same set-up as against 3.Nc3.',
          arrows: ['f6d5'],
        },
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight: the Three Knights Variation by another order.',
        },
        'Be7',
      ],
      plan: 'This is the same position as 3.Nc3 Nf6 4.Nf3 Be7: see those lines.',
    },
    {
      id: 'qgd-catalan',
      name: '4.g3 Be7 5.Bg2 O-O 6.O-O c6: the Catalan Opening, kept closed',
      group: '3.Nf3 — the Catalan Opening and others',
      story:
        'Against the Catalan Opening, keep the centre closed: …Be7, castle and …c6. The g2 bishop is aimed down the long diagonal and comes to life when the f3 knight moves; with …c6, d5 is ready for it. Your plan is …Nbd7, …b6 and …Bb7.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nf3', 'Nf6',
        {
          san: 'g3',
          why: 'The Catalan Opening: White prepares Bg2 to aim down the long diagonal at d5 and b7.',
        },
        {
          san: 'Be7',
          why: 'Develop and castle quickly, the usual way.',
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto behind the f3 knight.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe before the centre opens.',
        },
        {
          san: 'O-O',
          why: 'White castles too.',
        },
        {
          san: 'c6',
          why: 'Back up d5 with a pawn before the f3 knight moves and frees the g2 bishop.',
          arrows: ['c6d5'],
          detail:
            'Taking the pawn with 6…dxc4 is a shade stronger but needs more theory: White wins the pawn back with Qc2 or Qa4. With …c6 the centre stays closed and your plan stays the same as in the rest of the QGD.',
        },
      ],
      plan:
        'Play …Nbd7, …b6 and …Bb7, then free your game with …c5. The g2 bishop aims down the long diagonal at your queenside, so keep a8 and b7 protected when the f3 knight moves away. Stockfish about +0.35: White a shade better, but your position has no weaknesses.',
    },
    {
      id: 'qgd-nf3-bg5',
      name: '3.Nf3 Nf6 4.Bg5 Be7 5.e3 O-O',
      group: '3.Nf3 — the Catalan Opening and others',
      story: 'White pins the knight before Nc3. Break the pin with …Be7 and castle.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nf3', 'Nf6',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight before playing Nc3.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'Be7',
          why: 'Break the pin, as against 3.Nc3 Nf6 4.Bg5.',
          detail: '4…dxc4 is a sharper choice. …Be7 keeps you in familiar positions.',
        },
        {
          san: 'e3',
          why: 'White backs up d4 before developing the queen\'s knight.',
        },
        {
          san: 'O-O',
          why: 'Castle, and wait for Nc3.',
        },
      ],
      plan: 'After 6.Nc3 it is the main line: …h6 and …Ne4, the Lasker Defense. If White plays Nbd2 instead, …b6 and …Bb7 or …c5 give you an easy game. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-nf3-bg5-nc3',
      name: '3.Nf3 Nf6 4.Bg5 Be7 5.Nc3 O-O',
      group: '3.Nf3 — the Catalan Opening and others',
      story: 'White develops the queen\'s knight. Castle: it is the main line by another order.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nf3', 'Nf6', 'Bg5', 'Be7',
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight: the Modern Variation by another order.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 3.Nc3 Nf6 4.Bg5 Be7 5.Nf3 O-O. After 6.e3, play …h6 and …Ne4.',
    },
    {
      id: 'qgd-nf3-e3-nc3',
      name: '3.Nf3 Nf6 4.e3 Be7 5.Nc3 O-O',
      group: '3.Nf3 — the Catalan Opening and others',
      story: 'White plays a quiet e3. Develop with …Be7; after 5.Nc3, castle and you are in the 4.Nf3 lines.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nf3', 'Nf6',
        {
          san: 'e3',
          why: 'White plays the quiet e3 before developing the queen\'s knight.',
        },
        {
          san: 'Be7',
          why: 'Develop and prepare to castle.',
        },
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 3.Nc3 Nf6 4.Nf3 Be7 5.e3 O-O: when the f1 bishop moves, take on c4 and play …c5.',
    },
    {
      id: 'qgd-nf3-e3-bd3',
      name: '3.Nf3 Nf6 4.e3 Be7 5.Bd3 dxc4 6.Bxc4 c5',
      group: '3.Nf3 — the Catalan Opening and others',
      story: 'White develops the bishop before Nc3. Take on c4 so it moves again, and hit d4 with …c5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nf3', 'Nf6', 'e3', 'Be7',
        {
          san: 'Bd3',
          why: 'White develops the bishop to d3, with castling next.',
        },
        {
          san: 'dxc4',
          why: 'The bishop has just moved, so take on c4 and make it move again.',
        },
        {
          san: 'Bxc4',
          why: 'White takes back on c4.',
        },
        {
          san: 'c5',
          why: 'Hit d4 with the time you gained.',
          arrows: ['c5d4:r'],
        },
      ],
      plan: 'Castle, then …a6, …b5 and …Bb7, or …cxd4 and …Nc6. If White takes on c5, take back with the bishop. Your pieces come out freely. Stockfish about −0.05: level.',
    },
    {
      id: 'qgd-nf3-cxd5',
      name: '3.Nf3 Nf6 4.cxd5 exd5 5.Nc3 Be7',
      group: '3.Nf3 — the Catalan Opening and others',
      story: 'White swaps on d5. Take back with the e-pawn; after 5.Nc3, …Be7 brings you to the Exchange Variation lines.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'Nf3', 'Nf6',
        {
          san: 'cxd5',
          why: 'White takes on d5 before playing Nc3.',
        },
        {
          san: 'exd5',
          why: 'Recapture with the e-pawn and free the c8 bishop.',
          avoid: [
            {
              san: 'Nxd5',
              why: '4…Nxd5? 5.e4 kicks the knight and gives White a big centre for nothing (Stockfish about +1.1).',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight towards d5.',
        },
        'Be7',
      ],
      plan: 'This is the same position as 4.cxd5 exd5 5.Nf3 Be7: see the Exchange Variation lines.',
    },

    // ─────────────────────────────── 3.cxd5: the early Exchange
    {
      id: 'qgd-3cxd5-nc3',
      name: '3.cxd5 exd5 4.Nc3 Nf6',
      group: '3.cxd5 — the Exchange Variation, early',
      story: 'White swaps on d5 at move 3. Take back with the e-pawn and develop with …Nf6: it is the Exchange Variation.',
      moves: [
        'd4', 'd5', 'c4', 'e6',
        {
          san: 'cxd5',
          why: 'White swaps on d5 at once.',
        },
        {
          san: 'exd5',
          why: 'Take back with the e-pawn: your c8 bishop is free.',
          avoid: [
            {
              san: 'Qxd5',
              why: '3…Qxd5?! 4.Nc3 hits the queen and gains White a move (Stockfish about +0.55).',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops and puts pressure on d5.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'Nf6',
          why: 'Develop and add a guard to d5, which has no pawn to support it.',
          arrows: ['f6d5'],
        },
      ],
      plan: 'This is the same position as 3.Nc3 Nf6 4.cxd5 exd5: see the Exchange Variation lines.',
    },
    {
      id: 'qgd-3cxd5-nf3',
      name: '3.cxd5 exd5 4.Nf3 Nf6',
      group: '3.cxd5 — the Exchange Variation, early',
      story: 'White develops the king\'s knight after the swap. …Nf6 transposes to 3.Nf3 Nf6 4.cxd5 exd5.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'cxd5', 'exd5',
        {
          san: 'Nf3',
          why: 'White brings out the king\'s knight after the swap.',
        },
        {
          san: 'Nf6',
          why: 'Develop and cover d5 and e4.',
          arrows: ['f6d5', 'f6e4'],
        },
      ],
      plan: 'This is the same position as 3.Nf3 Nf6 4.cxd5 exd5. After 5.Nc3, …Be7 brings you to the Exchange Variation lines.',
    },

    // ─────────────────────────────── Other 3rd moves
    {
      id: 'qgd-3e3-nf3',
      name: '3.e3 Nf6 4.Nf3 Be7',
      group: 'Other 3rd moves',
      story: 'Against 3.e3, develop with …Nf6 and …Be7 as usual.',
      moves: [
        'd4', 'd5', 'c4', 'e6',
        {
          san: 'e3',
          why: 'White backs up d4 and shuts in the c1 bishop.',
        },
        {
          san: 'Nf6',
          why: 'Develop the knight and cover d5 and e4.',
          arrows: ['f6d5'],
        },
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight behind the e3 pawn.',
        },
        'Be7',
      ],
      plan: 'This is the same position as 3.Nf3 Nf6 4.e3 Be7: castle, and when White\'s f1 bishop moves, take on c4 and play …c5.',
    },
    {
      id: 'qgd-3e3-nc3',
      name: '3.e3 Nf6 4.Nc3 Be7',
      group: 'Other 3rd moves',
      story: 'White develops the queen\'s knight after e3. …Be7 brings you to the 4.e3 lines.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'e3', 'Nf6',
        {
          san: 'Nc3',
          why: 'White brings the queen\'s knight out after e3.',
        },
        'Be7',
      ],
      plan: 'This is the same position as 3.Nc3 Nf6 4.e3 Be7: see those lines.',
    },
    {
      id: 'qgd-3e3-cxd5',
      name: '3.e3 Nf6 4.cxd5 exd5',
      group: 'Other 3rd moves',
      story: 'White swaps on d5 with the c1 bishop already shut in. Take back with the e-pawn and develop freely.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'e3', 'Nf6',
        {
          san: 'cxd5',
          why: 'White swaps on d5 with the c1 bishop already behind e3.',
        },
        {
          san: 'exd5',
          why: 'Recapture with the e-pawn: your c8 bishop is free and White\'s is not.',
        },
      ],
      plan: 'Play …Bd6, castle and …Re8, with …c6 and the c8 bishop to g4, or to f5 before White\'s bishop reaches d3. White\'s c1 bishop is stuck behind e3, so you have the easier game. Stockfish about −0.2: level.',
    },
    {
      id: 'qgd-3e3-a3',
      name: '3.e3 Nf6 4.a3 Be7',
      group: 'Other 3rd moves',
      story: 'White plays a3 to stop …Bb4. Develop with …Be7 and castle.',
      moves: [
        'd4', 'd5', 'c4', 'e6', 'e3', 'Nf6',
        {
          san: 'a3',
          why: 'White stops …Bb4 before developing.',
        },
        {
          san: 'Be7',
          why: 'Develop: with …Bb4 off the menu, the bishop goes to e7.',
        },
      ],
      plan: 'Castle, then …b6 and …Bb7, or …dxc4 and …c5 once the f1 bishop moves. White\'s slow a3 gives you time. Stockfish about 0.0: level.',
    },
    {
      id: 'qgd-3a3',
      name: '3.a3 Nf6 4.Nc3 c6',
      group: 'Other 3rd moves',
      story: 'White plays a3 first. Develop with …Nf6; after 4.Nc3, …c6 joins the 4.a3 line.',
      moves: [
        'd4', 'd5', 'c4', 'e6',
        {
          san: 'a3',
          why: 'White takes b4 away from your bishop before developing.',
        },
        {
          san: 'Nf6',
          why: 'Develop: the knight guards d5 and stops e4.',
          arrows: ['f6d5'],
        },
        {
          san: 'Nc3',
          why: 'White develops the knight, now that b4 is covered.',
        },
        'c6',
      ],
      plan: 'This is the same position as 3.Nc3 Nf6 4.a3 c6: play …Nbd7, …Bd6 and castle.',
    },
    {
      id: 'qgd-3g3',
      name: '3.g3 Nf6 4.Bg2 Be7',
      group: 'Other 3rd moves',
      story: 'White fianchettoes at once: the Catalan Opening by another order. Develop with …Nf6 and …Be7 and castle.',
      moves: [
        'd4', 'd5', 'c4', 'e6',
        {
          san: 'g3',
          why: 'White prepares Bg2: the Catalan Opening by another move order.',
        },
        {
          san: 'Nf6',
          why: 'Develop and guard d5 before the g2 bishop arrives.',
          arrows: ['f6d5'],
        },
        {
          san: 'Bg2',
          why: 'White puts the bishop on the long diagonal.',
          arrows: ['g2d5:y'],
        },
        {
          san: 'Be7',
          why: 'Develop and get ready to castle, as against the Catalan Opening.',
        },
      ],
      plan: 'After 5.Nf3 O-O 6.O-O c6 it is the same position as 3.Nf3 Nf6 4.g3 Be7 5.Bg2 O-O 6.O-O c6: see that line. Keep d5 well guarded and play …Nbd7, …b6 and …Bb7. Stockfish about +0.1: level.',
    },
    {
      id: 'qgd-3c5',
      name: '3.c5 b6 4.b4 a5',
      group: 'Other 3rd moves',
      story: 'White pushes c5 and props it up with b4. Undermine the chain with …b6 and …a5.',
      moves: [
        'd4', 'd5', 'c4', 'e6',
        {
          san: 'c5',
          why: 'White grabs queenside space and releases the tension.',
        },
        {
          san: 'b6',
          why: 'Attack the c5 pawn straight away.',
          arrows: ['b6c5:r'],
        },
        {
          san: 'b4',
          why: 'White props up c5 with the b-pawn.',
        },
        {
          san: 'a5',
          why: 'Hit b4, the pawn that holds up c5.',
          arrows: ['a5b4:r'],
          detail: 'If cxb6, the diagonal from f8 to b4 opens: …Bxb4+ wins a pawn.',
        },
      ],
      plan: 'Swap on b4 or c5 to break up White\'s pawns, then develop with …Nf6, …Bd6 or …Be7, and castle. White\'s queenside push has left gaps behind it. Stockfish about −1.5: winning for you.',
    },
    {
      id: 'qgd-3bf4',
      name: '3.Bf4 Nf6 4.e3 c5',
      group: 'Other 3rd moves',
      story: 'White develops the bishop to f4 early. Develop with …Nf6 and hit d4 with …c5, as against 4.Bf4.',
      moves: [
        'd4', 'd5', 'c4', 'e6',
        {
          san: 'Bf4',
          why: 'White develops the bishop to f4 before the knights.',
        },
        {
          san: 'Nf6',
          why: 'Develop and guard d5 and e4.',
          arrows: ['f6d5', 'f6e4'],
        },
        {
          san: 'e3',
          why: 'White plays e3 to support d4.',
        },
        {
          san: 'c5',
          why: 'Strike at d4 while the f4 bishop is away from the queenside.',
          arrows: ['c5d4:r'],
        },
      ],
      plan: 'After 5.Nc3 cxd4 6.exd4, play …Be7 and castle as in the 4.Bf4 lines, then …Nc6 against d4. If dxc5, take back with the bishop and castle. Stockfish about 0.0: level.',
    },
  ],
};
