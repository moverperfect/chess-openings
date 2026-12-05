import type { Repertoire } from './types';
import { blackD4Meta } from './black-d4.meta';

export const blackD4Repertoire: Repertoire = {
  ...blackD4Meta,
  intro:
    'After 1.d4 d5, White\'s quiet systems (the London, the Colle, the Torre and 2.Nf3) all meet the same plan: …Nf6, …e6 and …c5, then …Nc6, …Bd6 or …Be7, and castle. ' +
    'The c5 pawn hits d4, the pawn every one of these systems is built on. Against the Jobava (Nc3 and Bf4), keep c7 safe first: …e6 with …Bb4 or …Na6, and …c5 later. ' +
    'Against the Blackmar-Diemer Gambit (2.e4), take the pawns and develop with …e6 and …c5 as well. ' +
    'Against 2.c4, the Queen\'s Gambit, play …e6, the Queen\'s Gambit Declined, which has its own repertoire (still to come). A later c4 usually leads to a Queen\'s Gambit Declined too, and the lines stop there; the London\'s 5.c4 is handled here.',
  principles: [
    {
      title: 'One set-up',
      body: '…Nf6, …e6 and …c5, then …Nc6, …Bd6 (or …Be7) and …O-O. Learn it once and it works against the London, the Colle, the Torre and 2.Nf3, whatever order White plays the moves in.',
    },
    {
      title: 'Hit d4 with …c5',
      body: 'Every quiet system leans on the d4 pawn. …c5 attacks it, and …Nc6 adds a second attacker, so White has to spend moves on c3 or e3 to hold it. If White takes on c5, take back with your bishop.',
    },
    {
      title: 'The c8 bishop waits',
      body: '…e6 shuts in your c8 bishop, but from c8 it guards b7, so White\'s Qb3 finds nothing loose. It comes out later with …b6 and …Bb7. Against the Stonewall (pawns on d4, e3 and f4), get it out before …e6: …Bf5 if White\'s bishop isn\'t on d3 yet, otherwise …Bg4.',
    },
    {
      title: 'Watch the London tricks',
      body: 'The f4 bishop and a knight on b5 gang up on c7: against Nc3 and Bf4, keep c7 guarded before …c5. A bishop on b5 pins your c6 knight, so castle before …b6. In the main line, don\'t take a knight on e5 with your d6 bishop: dxe5 kicks your f6 knight, and Qg4 hits g7.',
    },
    {
      title: 'Keep the tension against the Colle',
      body: 'White wants e4. Don\'t release the pressure on d4: …c4 lets e4 come with force, and an early …cxd4 exd4 frees White\'s c1 bishop. Finish your development, and when e4 comes, swap in the centre or meet it with …Qc7.',
    },
    {
      title: 'Gambits: take, develop, castle',
      body: 'Against the Blackmar-Diemer, take on e4 and on f3, then …e6, …c5, …Be7 and castle. If White takes back on f3 with the queen, take on d4 too, then offer the queen swap.',
    },
  ],
  lines: [
    // ─────────────────────────────── 2.Bf4: the London
    {
      id: 'd4-london-main',
      name: '2.Bf4: 6.Nbd2 Bd6 7.Bg3, the main line',
      group: '2.Bf4 — the London',
      story:
        'Against the London, play …Nf6, …e6 and …c5, then …Nc6 to hit d4 twice. …Bd6 offers to swap White\'s best piece; when the bishop drops back to g3, castle.',
      moves: [
        ...blackD4Meta.trunk,
        {
          san: 'Bf4',
          why: 'The London: the dark-squared bishop comes out before e3 shuts it in.',
          arrows: ['f4c7:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop and cover e4: the first move of your set-up against every system.',
          arrows: ['f6e4'],
        },
        {
          san: 'e3',
          why: 'White backs up d4 and opens the way for the f1 bishop.',
        },
        {
          san: 'e6',
          why: 'Free your f8 bishop and keep d5 solid.',
          arrows: ['f8d6:b'],
          detail:
            '…e6 shuts in your c8 bishop, but there it guards b7, so White\'s Qb3 finds nothing loose. …c5 comes next.',
        },
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight and watches e5.',
        },
        {
          san: 'c5',
          why: 'Strike at d4, the pawn the whole London stands on.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'White props up d4 with a pawn: the London pyramid of c3, d4 and e3.',
          arrows: ['c3d4'],
        },
        {
          san: 'Nc6',
          why: 'Add a second attacker to d4.',
          arrows: ['c6d4:r', 'c5d4:r'],
          avoid: [
            {
              san: 'c4',
              why: '5…c4?! takes the pressure off d4. 6.b3 hits the c4 pawn at once, and after …cxb3 axb3 White\'s rook has the half-open a-file (Stockfish about +0.4).',
            },
          ],
        },
        {
          san: 'Nbd2',
          why: 'White develops the queen\'s knight, ready to support e4 later.',
        },
        {
          san: 'Bd6',
          why: 'Offer to swap White\'s best piece, the London bishop.',
          arrows: ['d6f4:r'],
          detail:
            'If Bxd6, take back with the queen: it covers e5 from d6. If the bishop drops back to g3, castle. Taking on g3 is possible later, but hxg3 gives White the half-open h-file.',
        },
        {
          san: 'Bg3',
          why: 'White keeps the bishop and leaves the swap to you.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe and the set-up is complete.',
          avoid: [
            {
              san: 'b6',
              why: '7…b6?! 8.Bb5! pins the c6 knight to your king, and Bxd6 with Ne5 piles up on it (Stockfish about +0.6).',
            },
          ],
        },
      ],
      plan:
        'White\'s plan is Bd3, castling and Ne5, or Qe2 and the e4 break. Yours: …b6 and …Bb7 to bring out the last bishop, …Qe7 or …Qc7, and the rooks to c8 and d8. If White takes on c5, take back with the bishop. Stockfish about +0.15: level.',
    },
    {
      id: 'd4-london-ne5',
      name: '2.Bf4: 6.Nbd2 Bd6 7.Ne5',
      group: '2.Bf4 — the London',
      story: 'White jumps to e5 before you castle. Castle anyway, and leave the knight alone: …Bxe5 is the mistake White hopes for.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6', 'Nbd2', 'Bd6',
        {
          san: 'Ne5',
          why: 'White plants the knight on e5 before your king is castled.',
          arrows: ['e5c6:y'],
        },
        {
          san: 'O-O',
          why: 'Castle anyway: …Qc7 and …Nd7 can challenge the knight later.',
          avoid: [
            {
              san: 'Bxe5',
              why: '7…Bxe5? 8.dxe5 kicks your f6 knight, and 9.Qg4 hits g7: without your dark-squared bishop the king is short of defenders (Stockfish about +0.9).',
            },
          ],
        },
      ],
      plan:
        'White props up the knight with Ndf3 or f4 and may aim at your king with Bd3 and Qf3. Play …Qc7 to press on e5. Once White\'s bishop is on d3, keep the f6 knight where it is: while your queen is still on d8, …Nd7?? walks into Nxc6, which hits the queen and wins material. Stockfish about +0.1: level.',
    },
    {
      id: 'd4-london-bd3',
      name: '2.Bf4: 6.Bd3 Be7 7.Nbd2',
      group: '2.Bf4 — the London',
      story: 'White puts the bishop on d3 before the knight comes to d2. Develop with …Be7 and castle: the calm way.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6',
        {
          san: 'Bd3',
          why: 'White aims the bishop at h7 and gets ready to castle.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and get ready to castle.',
          detail:
            'Stockfish prefers 6…Nh5, chasing the f4 bishop before h3 gives it a retreat, or 6…Qb6 against the loose b2 pawn. Both lead to sharp play, and Stockfish rates …Be7 (or …Bd6) about a third of a pawn lower. …Be7 is the calm choice: castle, then …b6 and …Bb7.',
        },
        {
          san: 'Nbd2',
          why: 'White brings out the last minor piece; e4 is the long-term break.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe before White\'s pieces gather on the kingside.',
        },
      ],
      plan:
        'White\'s ideas are Ne5 with f4, or Qe2 and e4. Yours: …b6 and …Bb7, a rook to c8, and …Nh5 to hunt the f4 bishop, which can\'t hide on h2 while White\'s h-pawn is still there. Stockfish about +0.25: level.',
    },
    {
      id: 'd4-london-bd3-oo',
      name: '2.Bf4: 6.Bd3 Be7 7.O-O',
      group: '2.Bf4 — the London',
      story: 'White castles before bringing out the queen\'s knight. Castle too: the plan doesn\'t change.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6', 'Bd3', 'Be7',
        {
          san: 'O-O',
          why: 'White castles first and keeps Nbd2 for later.',
        },
        {
          san: 'O-O',
          why: 'Castle as well: both kings are safe, and the fight is in the centre.',
        },
      ],
      plan:
        'The same plan as after 7.Nbd2: …b6 and …Bb7, a rook to c8, and …Nh5 when the bishop has no way back to h2. If White plays Ne5, …Nd7 challenges the knight. Stockfish about +0.3: White a shade better.',
    },
    {
      id: 'd4-london-bb5',
      name: '2.Bf4: 6.Bb5',
      group: '2.Bf4 — the London',
      story: 'White pins your c6 knight. Develop with …Bd6 and castle, which ends the pin.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6',
        {
          san: 'Bb5',
          why: 'White pins your c6 knight to the king, so it can\'t take on d4.',
          arrows: ['b5c6:r'],
        },
        {
          san: 'Bd6',
          why: 'Develop and castle next: once your king leaves e8, the pin is over.',
          arrows: ['d6f4:r'],
        },
      ],
      plan:
        'Castle next. If White takes on c6, take back with the b-pawn: your pawns cover the centre and the b-file is half-open for your rook. Stockfish about 0.0: level.',
    },
    {
      id: 'd4-london-be2',
      name: '2.Bf4: 6.Be2',
      group: '2.Bf4 — the London',
      story: 'A modest bishop move. Offer the bishop swap with …Bd6 as usual.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6',
        {
          san: 'Be2',
          why: 'White develops quietly and gets ready to castle.',
        },
        {
          san: 'Bd6',
          why: 'Challenge the f4 bishop: if it takes, your queen recaptures and watches e5.',
          arrows: ['d6f4:r'],
        },
      ],
      plan: 'Castle, then …b6 and …Bb7, as in the main line. With the bishop on e2 White has no pressure on h7. Stockfish about 0.0: level.',
    },
    {
      id: 'd4-london-nbd2',
      name: '2.Bf4: 5.Nbd2',
      group: '2.Bf4 — the London',
      story: 'White plays Nbd2 before c3. Develop the knight to c6; c3 next brings you back to the main line.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5',
        {
          san: 'Nbd2',
          why: 'White develops the queen\'s knight before deciding on c3.',
        },
        {
          san: 'Nc6',
          why: 'Develop the knight to its best square, where it hits d4 and e5.',
          arrows: ['c6d4:r', 'c6e5'],
        },
      ],
      plan: 'White usually plays c3 next, and then it is the main line: …Bd6 and castle. Stockfish about +0.1: level.',
    },
    {
      id: 'd4-london-c4',
      name: '2.Bf4: 5.c4',
      group: '2.Bf4 — the London',
      story: 'White hits d5 with c4, as in a Queen\'s Gambit. Develop with …Nc6; after Nc3, …cxd4 and …Bb4 is simple.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5',
        {
          san: 'c4',
          why: 'White attacks d5 with the c-pawn instead of supporting d4 with it.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Nc6',
          why: 'Develop: with no pawn on c3 to back it up, d4 is attacked twice.',
          arrows: ['c6d4:r', 'c5d4:r'],
        },
      ],
      plan:
        'After 6.Nc3, take on d4 and pin the knight with …Bb4, then castle. If White later ends up with an isolated pawn on d4, put a piece on d5 in front of it and swap pieces. Stockfish about 0.0: level.',
    },
    {
      id: 'd4-london-bd3-early',
      name: '2.Bf4: 4.Bd3',
      group: '2.Bf4 — the London',
      story: 'White develops the bishop before the knight. …c5 hits d4 as always.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6',
        {
          san: 'Bd3',
          why: 'White develops the bishop first, aiming at h7.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'c5',
          why: 'Hit d4 before c3 can support it.',
          arrows: ['c5d4:r'],
        },
      ],
      plan:
        '…Nc6 next, then …Be7 or …Bd6 and castle. After Nf3 and c3 you reach the 6.Bd3 line of the main London. Stockfish about 0.0: level.',
    },
    {
      id: 'd4-london-nd2',
      name: '2.Bf4: 4.Nd2',
      group: '2.Bf4 — the London',
      story: 'White develops the queen\'s knight first. …c5 is still the answer.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6',
        {
          san: 'Nd2',
          why: 'White develops the queen\'s knight and keeps f3 for the other one.',
        },
        {
          san: 'c5',
          why: 'Same lever: put the question to d4 straight away.',
          arrows: ['c5d4:r'],
        },
      ],
      plan: 'White plays Ngf3 and c3 next, and you add …Nc6 or …Bd6 and castle, as in the main line. Stockfish about 0.0: level.',
    },
    {
      id: 'd4-london-c3',
      name: '2.Bf4: 4.c3',
      group: '2.Bf4 — the London',
      story: 'White builds the pawn pyramid before the knights come out. …c5 anyway.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6',
        {
          san: 'c3',
          why: 'White builds the c3–d4–e3 pyramid before developing the knights.',
        },
        {
          san: 'c5',
          why: '…c5 anyway: d4 is the target, whatever White plays.',
          arrows: ['c5d4:r'],
        },
      ],
      plan: '…Nc6 or …Bd6 next, then castle. Nf3 and Nbd2 bring White back to the main line. Stockfish about +0.05: level.',
    },
    {
      id: 'd4-london-nf3',
      name: '2.Bf4: 3.Nf3 e6 4.e3',
      group: '2.Bf4 — the London',
      story: 'White plays Nf3 before e3. Answer the same way: …e6, then …c5, and you are in the main line.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6',
        {
          san: 'Nf3',
          why: 'White develops the knight before e3; the main line is one move away.',
        },
        {
          san: 'e6',
          why: 'Same set-up: …e6 first, …c5 next.',
          arrows: ['f8d6:b'],
        },
        {
          san: 'e3',
          why: 'White plays e3, reaching the main line by another order.',
        },
        'c5',
      ],
      plan: 'This is the main line after 4…c5: 5.c3 Nc6, then …Bd6 and castle.',
    },
    {
      id: 'd4-london-nf3-nbd2',
      name: '2.Bf4: 3.Nf3 e6 4.Nbd2',
      group: '2.Bf4 — the London',
      story: 'White develops the queen\'s knight before e3. …c5 hits d4 while the e-pawn is still at home.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'Nf3', 'e6',
        {
          san: 'Nbd2',
          why: 'White brings out the other knight and keeps e3 for later.',
        },
        {
          san: 'c5',
          why: 'Hit d4 while the e-pawn hasn\'t come to e3 to guard it.',
          arrows: ['c5d4:r'],
        },
      ],
      plan: '…Nc6 and …Bd6 next. After e3 you are in the 5.Nbd2 line of the main London. Stockfish about +0.15: level.',
    },
    {
      id: 'd4-london-nc3',
      name: '2.Bf4: 3.Nc3',
      group: '2.Bf4 — the London',
      story: 'The Jobava London by the 2.Bf4 order. …e6 is the same answer as after 2.Nc3 Nf6 3.Bf4.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6',
        {
          san: 'Nc3',
          why: 'The Jobava London: the knight can jump to b5 and hit c7 with the bishop.',
          arrows: ['c3b5:y', 'f4c7:y'],
        },
        'e6',
      ],
      plan: 'This is the Jobava (2.Nc3 Nf6 3.Bf4 e6): against e3, pin the knight with …Bb4; against Nb5, guard c7 with …Na6.',
    },

    // ─────────────────────────────── 2.c4: hand-over to the Queen's Gambit Declined
    {
      id: 'd4-qgd',
      name: '2.c4 e6: the Queen\'s Gambit Declined',
      group: '2.c4 — the Queen\'s Gambit',
      story: '2.c4 is the Queen\'s Gambit. Hold d5 with …e6: the Queen\'s Gambit Declined, which has a repertoire of its own.',
      moves: [
        'd4', 'd5',
        {
          san: 'c4',
          why: 'The Queen\'s Gambit: White attacks d5 with the c-pawn.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'e6',
          why: 'Hold d5 with the e-pawn: the Queen\'s Gambit Declined.',
          arrows: ['e6d5'],
          detail: '…e6 keeps a pawn on d5, so White can\'t build the full d4–e4 centre for free. The price is the c8 bishop, which is shut in for now.',
        },
      ],
      plan:
        'The Queen\'s Gambit Declined: your d5 pawn, backed by e6, holds the centre, and …Nf6, …Be7 and castling follow. The c8 bishop comes out later via …b6 and …Bb7. Your freeing breaks are …c5 and …e5. If White swaps on d5 (cxd5 exd5), the e6 pawn has gone, so the c8 bishop can come out to f5 or g4, and White may push b4–b5 against your queenside pawns (the minority attack). The Queen\'s Gambit Declined repertoire, still to come, takes over here.',
    },

    // ─────────────────────────────── 2.Nc3: Jobava and Veresov
    {
      id: 'd4-jobava-e3',
      name: '2.Nc3: 3.Bf4 e6 4.e3 Bb4, the Jobava',
      group: '2.Nc3 — Jobava and Veresov',
      story: 'Against the Jobava London, …e6 opens the way to b4. When White plays e3, pin the knight with …Bb4 and castle.',
      moves: [
        'd4', 'd5',
        {
          san: 'Nc3',
          why: 'White blocks the c-pawn and gets ready for e4 or a quick Bf4.',
          arrows: ['c3e4:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop and hold e4, the square the c3 knight wants.',
          arrows: ['f6e4'],
        },
        {
          san: 'Bf4',
          why: 'The Jobava London: bishop out, and the knight can jump to b5.',
          arrows: ['c3b5:y', 'f4c7:y'],
        },
        {
          san: 'e6',
          why: 'Open the f8 bishop\'s diagonal, so …Bb4 can pin the c3 knight.',
          arrows: ['f8b4:b'],
        },
        {
          san: 'e3',
          why: 'White supports d4 and opens the f1 bishop.',
        },
        {
          san: 'Bb4',
          why: 'Pin the c3 knight to White\'s king: now it can\'t jump to b5.',
          arrows: ['b4c3:r', 'e1:y'],
          avoid: [
            {
              san: 'c5',
              why: '4…c5?! 5.Nb5! hits c7 with the knight and the f4 bishop, and Nc7+ would fork your king and rook. …Na6 holds, but the knight is offside (Stockfish about +0.35).',
            },
          ],
        },
        {
          san: 'Bd3',
          why: 'White develops the bishop and aims at h7.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'O-O',
          why: 'Castle: the knight stays pinned while White\'s king is on e1.',
        },
      ],
      plan:
        'Play …c5, …Nc6 and …b6. If White plays a3, you can take on c3 to double White\'s c-pawns. White usually goes Ne2 or Nf3 and castles. Stockfish about −0.1: level.',
    },
    {
      id: 'd4-jobava-nb5',
      name: '2.Nc3: 3.Bf4 e6 4.Nb5',
      group: '2.Nc3 — Jobava and Veresov',
      story: 'White jumps to b5 at once, hitting c7 twice. Guard it with …Na6, then develop and castle; …c6 later sends the knight back.',
      moves: [
        'd4', 'd5', 'Nc3', 'Nf6', 'Bf4', 'e6',
        {
          san: 'Nb5',
          why: 'White attacks c7 twice, with the knight and the f4 bishop.',
          arrows: ['b5c7:r', 'f4c7:r'],
        },
        {
          san: 'Na6',
          why: 'Guard c7 a second time.',
          arrows: ['a6c7'],
          detail:
            'The knight looks odd on a6, but …c6 will kick the b5 knight later, and yours can come back via c7. Stockfish rates this as level.',
        },
        {
          san: 'e3',
          why: 'White props up d4 and makes room for the f1 bishop.',
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and castle next.',
        },
      ],
      plan: 'Castle, then …c6 to chase the b5 knight; your a6 knight can return via c7. …c5 comes once c7 is safe. Stockfish about −0.1: level.',
    },
    {
      id: 'd4-veresov',
      name: '2.Nc3: 3.Bg5 Nbd7, the Veresov',
      group: '2.Nc3 — Jobava and Veresov',
      story: 'White aims to take on f6 and play f3 and e4. Develop with …Nbd7, so you can take back on f6 with a knight.',
      moves: [
        'd4', 'd5', 'Nc3', 'Nf6',
        {
          san: 'Bg5',
          why: 'The Veresov: the bishop hits your f6 knight, and f3 and e4 may follow.',
          arrows: ['g5f6:r', 'c3e4:y'],
        },
        {
          san: 'Nbd7',
          why: 'Develop the knight to d7: if Bxf6, take back with it and your pawns stay whole.',
          arrows: ['d7f6'],
          avoid: [
            {
              san: 'e6',
              why: '3…e6?! lets the bishop pin your knight to the queen, and 4.e4 takes the centre (Stockfish about +0.3).',
            },
          ],
        },
      ],
      plan:
        'Against f3 (getting ready for e4), hit d4 at once with …c5. Otherwise play …e6, …Be7 and castle, with …c5 to follow. …h6 asks the bishop to decide. Stockfish about −0.15: level.',
    },
    {
      id: 'd4-hubsch',
      name: '2.Nc3: 3.e4',
      group: '2.Nc3 — Jobava and Veresov',
      story: 'White offers the e-pawn. Take it; after f3 you are in the Blackmar-Diemer Gambit.',
      moves: [
        'd4', 'd5', 'Nc3', 'Nf6',
        {
          san: 'e4',
          why: 'White offers the e-pawn: the Hübsch Gambit.',
        },
        {
          san: 'dxe4',
          why: 'Take the pawn: e4 is attacked twice and only the c3 knight guards it.',
          avoid: [
            {
              san: 'e6',
              why: '3…e6?! 4.e5 kicks your knight, and White has a French-style space edge (Stockfish about +0.4).',
            },
          ],
        },
        'f3',
        'exf3',
      ],
      plan: 'This is the Blackmar-Diemer Gambit (2.e4 dxe4 3.Nc3 Nf6 4.f3 exf3): see those lines.',
    },
    {
      id: 'd4-nc3-nf3',
      name: '2.Nc3: 3.Nf3',
      group: '2.Nc3 — Jobava and Veresov',
      story: 'White develops the other knight. This is 2.Nf3 Nf6 3.Nc3: …e6, and …Be7 against Bg5.',
      moves: [
        'd4', 'd5', 'Nc3', 'Nf6',
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight: the same position as 2.Nf3 Nf6 3.Nc3.',
        },
        'e6',
      ],
      plan: 'See 2.Nf3 Nf6 3.Nc3 e6: against Bg5, …Be7 breaks the pin.',
    },

    // ─────────────────────────────── 2.Nf3
    {
      id: 'd4-nf3-bf4',
      name: '2.Nf3: 3.Bf4',
      group: '2.Nf3',
      story: 'The London by the 2.Nf3 order. …e6, then …c5: the same set-up.',
      moves: [
        'd4', 'd5',
        {
          san: 'Nf3',
          why: 'White develops and keeps every system open: the London, the Colle, the Torre or c4.',
        },
        {
          san: 'Nf6',
          why: 'Mirror White: develop, cover e4 and wait to see which system comes.',
          arrows: ['f6e4'],
        },
        {
          san: 'Bf4',
          why: 'White chooses the London.',
          arrows: ['f4c7:y'],
        },
        'e6',
      ],
      plan: 'This is 2.Bf4 Nf6 3.Nf3 e6: after 4.e3 c5 you are in the London main line.',
    },
    {
      id: 'd4-nf3-c4',
      name: '2.Nf3: 3.c4, a Queen\'s Gambit',
      group: '2.Nf3',
      story: 'White plays c4 after all. Back up d5 with …e6: a Queen\'s Gambit Declined, where this repertoire hands over.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6',
        {
          san: 'c4',
          why: 'White turns it into a Queen\'s Gambit, hitting d5 with the c-pawn.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'e6',
          why: 'Back up d5 with the e-pawn: a Queen\'s Gambit Declined.',
          arrows: ['e6d5'],
        },
      ],
      plan:
        'This is the Queen\'s Gambit Declined (1.d4 d5 2.c4 e6 3.Nf3 Nf6 by another order). Your pawns on d5 and e6 hold the centre, and …Be7 and castling come next. The c8 bishop comes out later via …b6 and …Bb7, or once a swap on d5 takes the e6 pawn out of its way, and …c5 or …e5 frees your game. The Queen\'s Gambit Declined repertoire, still to come, takes over here.',
    },
    {
      id: 'd4-colle',
      name: '2.Nf3: 3.e3, the Colle',
      group: '2.Nf3',
      story:
        'The Colle aims for e4. Play …e6, …c5, …Nc6 and …Bd6, castle, and keep the tension: …c4 would only help White\'s e4.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6',
        {
          san: 'e3',
          why: 'The Colle: a solid set-up that aims for e4 later.',
        },
        {
          san: 'e6',
          why: 'Solid: …e6 now, …c5 next, as against the London.',
          arrows: ['f8d6:b'],
        },
        {
          san: 'Bd3',
          why: 'White aims the bishop at h7 and backs up e4.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'c5',
          why: 'Challenge d4 before White can play c3 and e4 in peace.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'The Colle proper: c3 holds d4, and e4 comes later.',
          arrows: ['c3d4'],
        },
        {
          san: 'Nc6',
          why: 'Develop with pressure on d4.',
          arrows: ['c6d4:r'],
          avoid: [
            {
              san: 'cxd4',
              why: '5…cxd4?! 6.exd4 half-opens the e-file and opens the c1 bishop\'s diagonal for White, and your pressure on d4 is gone (Stockfish about +0.45).',
            },
          ],
        },
        {
          san: 'Nbd2',
          why: 'White brings the knight to d2 to back up e4.',
        },
        {
          san: 'Bd6',
          why: 'Put the bishop on d6, where it watches e5 and aims at h2.',
          arrows: ['d6h2:y'],
          avoid: [
            {
              san: 'c4',
              why: '6…c4?! takes the pressure off d4: 7.Bc2, and White castles and breaks with e4 while your pieces are still at home (Stockfish about +0.8).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles: e4 is next on the list.',
        },
        {
          san: 'O-O',
          why: 'Castle too: now the centre decides.',
        },
      ],
      plan:
        'White plans e4, often after dxc5 Bxc5. After dxc5 Bxc5 e4, …Qc7 is the calm answer. If e4 comes at once, …cxd4 cxd4 and then …e5 or …dxe4 frees your pieces. Stockfish about +0.1: level.',
    },
    {
      id: 'd4-zukertort',
      name: '2.Nf3: 3.e3 e6 4.Bd3 c5 5.b3, the Zukertort',
      group: '2.Nf3',
      story: 'White fianchettoes the queen\'s bishop for an attack later. Mirror the set-up: …Nc6, …Bd6, castle and …b6.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6', 'e3', 'e6', 'Bd3', 'c5',
        {
          san: 'b3',
          why: 'The Zukertort: the c1 bishop is heading for b2 and the long diagonal.',
          arrows: ['c1b2'],
        },
        {
          san: 'Nc6',
          why: 'Develop and keep up the pressure on d4.',
          arrows: ['c6d4:r'],
        },
      ],
      plan:
        '…Bd6, castle, then …b6 and …Bb7 to match White\'s set-up. Against the Zukertort attack with Ne5 and f4, …Qc7 presses on e5. Keep the f6 knight at home: while your queen is still on d8, …Nd7?? walks into Nxc6, which hits the queen and wins material. Stockfish about +0.05: level.',
    },
    {
      id: 'd4-colle-c4',
      name: '2.Nf3: 3.e3 e6 4.c4',
      group: '2.Nf3',
      story: 'White plays c4 after all: a quiet Queen\'s Gambit Declined. Develop with …Be7 and castle; the Queen\'s Gambit Declined repertoire takes over.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6', 'e3', 'e6',
        {
          san: 'c4',
          why: 'White switches to a Queen\'s Gambit Declined.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and castle next: the solid Queen\'s Gambit Declined set-up.',
        },
      ],
      plan:
        'This is the Queen\'s Gambit Declined with e3 (1.d4 d5 2.c4 e6 3.Nf3 Nf6 4.e3 Be7 by another order). Castle, then …b6 and …Bb7 or …c5. White\'s c1 bishop is shut in behind the e3 pawn, so there is no Bg5 pin to worry about. The Queen\'s Gambit Declined repertoire, still to come, takes over here.',
    },
    {
      id: 'd4-colle-be2',
      name: '2.Nf3: 3.e3 e6 4.Be2',
      group: '2.Nf3',
      story: 'A quieter bishop move. Hit d4 with …c5 and carry on with the set-up.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6', 'e3', 'e6',
        {
          san: 'Be2',
          why: 'White develops the bishop quietly, without the Colle\'s aim at h7.',
        },
        {
          san: 'c5',
          why: 'Hit d4, as against every quiet system.',
          arrows: ['c5d4:r'],
        },
      ],
      plan:
        '…Nc6, …Bd6 and castle. If White plays c4 later, …dxc4 and …cxd4 can leave White with an isolated d-pawn: blockade it on d5. Stockfish about +0.05: level.',
    },
    {
      id: 'd4-pseudo-catalan',
      name: '2.Nf3: 3.g3',
      group: '2.Nf3',
      story: 'White fianchettoes the king\'s bishop. Hit d4 with …c5, then …e6, …Nc6 and castle.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6',
        {
          san: 'g3',
          why: 'White prepares Bg2, aiming down the long diagonal at your queenside.',
          arrows: ['f1g2:y'],
        },
        {
          san: 'c5',
          why: 'Strike at d4 before White castles.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto.',
        },
        {
          san: 'e6',
          why: 'Back up d5 and open the f8 bishop.',
        },
        {
          san: 'O-O',
          why: 'White castles behind the fianchetto.',
        },
        {
          san: 'Nc6',
          why: 'Develop with a second attacker on d4.',
          arrows: ['c6d4:r'],
        },
      ],
      plan:
        'If 6.c4, take with …dxc4: White has to spend time winning the pawn back. Otherwise …Be7 and castle, with …b6 and …Bb7 to meet the g2 bishop on the long diagonal. Stockfish about +0.3: White a shade better.',
    },
    {
      id: 'd4-torre',
      name: '2.Nf3: 3.Bg5, the Torre',
      group: '2.Nf3',
      story: 'The Torre pins your knight after …e6. Hit d4 with …c5, and develop the knight to d7 so Bxf6 can be met by …Nxf6.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6',
        {
          san: 'Bg5',
          why: 'The Torre: the bishop eyes your f6 knight.',
          arrows: ['g5f6:y'],
        },
        {
          san: 'e6',
          why: 'Keep the set-up: …e6 opens your f8 bishop, and …Be7 can always break the pin.',
          detail: 'Stockfish slightly prefers 3…Ne4 or 3…c5, but …e6 costs less than a fifth of a pawn and keeps the same structure as everywhere else.',
        },
        {
          san: 'e3',
          why: 'White builds with e3, as in the Colle.',
        },
        {
          san: 'c5',
          why: 'The usual lever against d4.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'White holds d4 with the c-pawn and opens the queen\'s path to b3.',
          arrows: ['c3d4', 'd1b3:y'],
        },
        {
          san: 'Nbd7',
          why: 'Develop the knight to d7: if Bxf6, it takes back and your pawns stay intact.',
          arrows: ['d7f6'],
          detail: 'Stockfish rates …Nbd7 a little higher than …Nc6 here. From d7 the knight can also back up …e5 later.',
        },
      ],
      plan:
        '…Bd6 and castle, then …h6 to ask the bishop, and …b6 with …Bb7 or …Qc7. Stockfish about +0.05: level.',
    },
    {
      id: 'd4-nf3-nc3',
      name: '2.Nf3: 3.Nc3',
      group: '2.Nf3',
      story: 'White develops the queen\'s knight in front of the c-pawn. …e6, and …Be7 breaks the Bg5 pin.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6',
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight, blocking the c-pawn.',
          arrows: ['c3e4:y'],
        },
        {
          san: 'e6',
          why: 'Open the f8 bishop: against Bg5, …Be7 will be ready.',
          arrows: ['f8e7:b'],
        },
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r', 'd8:y'],
        },
        {
          san: 'Be7',
          why: 'Break the pin: if Bxf6, take back with the bishop.',
          arrows: ['e7f6'],
        },
      ],
      plan: 'Castle next, then …c5. If White takes on f6, you have the two bishops, and they like an open centre. Stockfish about −0.1: level.',
    },
    {
      id: 'd4-nf3-c3',
      name: '2.Nf3: 3.c3',
      group: '2.Nf3',
      story: 'White props up d4 before choosing a system. …e6, then …c5 and …Bd6 as usual.',
      moves: [
        'd4', 'd5', 'Nf3', 'Nf6',
        {
          san: 'c3',
          why: 'White props up d4 before choosing a system.',
          arrows: ['c3d4'],
        },
        {
          san: 'e6',
          why: 'Keep to the set-up: …e6 now, …c5 and …Bd6 next.',
        },
      ],
      plan:
        'White usually goes for a London (Bf4) or a Torre (Bg5) next, and your answer is the same: …c5, …Bd6 (or …Nbd7 against Bg5) and castle. Stockfish about +0.1: level.',
    },

    // ─────────────────────────────── 2.e3: Colle and Stonewall
    {
      id: 'd4-stonewall',
      name: '2.e3: 3.Bd3 c5 4.c3 Nc6 5.f4, the Stonewall',
      group: '2.e3 — Colle and Stonewall',
      story:
        'White builds the Stonewall with c3, d4, e3 and f4. Before the knight reaches f3, …Bg4 hits the queen, and your light-squared bishop gets out before …e6.',
      moves: [
        'd4', 'd5',
        {
          san: 'e3',
          why: 'White builds slowly: Bd3 and f4 (the Stonewall) or Nf3 (the Colle) come next.',
        },
        {
          san: 'Nf6',
          why: 'Develop: the same first move as against every other system.',
          arrows: ['f6e4'],
        },
        {
          san: 'Bd3',
          why: 'White develops the bishop first, ready for f4.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'c5',
          why: 'Hit d4 while only the e3 pawn guards it: the d3 bishop blocks the queen.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'c3',
          why: 'White makes d4 solid with c3, d4 and e3.',
          arrows: ['c3d4'],
        },
        {
          san: 'Nc6',
          why: 'Develop: d4 now has two attackers.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'f4',
          why: 'The Stonewall: pawns on c3, d4, e3 and f4 clamp down on e5.',
          arrows: ['f4e5'],
        },
        {
          san: 'Bg4',
          why: 'Hit the queen: with no knight on f3 yet, White has to answer.',
          arrows: ['g4d1:r'],
          detail:
            'White\'s centre pawns all stand on dark squares, so the light squares, e4 above all, belong to you. Get the light-squared bishop out before …e6 shuts it in.',
          avoid: [
            {
              san: 'e6',
              why: '5…e6?! shuts in your c8 bishop, and after 6.Nf3 White has the Stonewall for free (Stockfish about −0.25, against −0.8 after …Bg4).',
            },
            {
              san: 'Bf5',
              why: '5…Bf5?? 6.Bxf5: nothing guards f5, so White wins a piece (Stockfish about +7.4). Against 2.f4 or 3.f4, …Bf5 is fine because White\'s bishop is not on d3 yet.',
            },
          ],
        },
        {
          san: 'Nf3',
          why: 'White blocks with the knight, its natural square.',
        },
        {
          san: 'e6',
          why: 'Now …e6: your bishop is already outside the pawn chain.',
          arrows: ['f8d6:b'],
        },
      ],
      plan:
        '…Bd6 and castle, then …Ne4 on the square no White pawn can attack. If h3, keep the bishop with …Bh5. While your bishop pins the f3 knight, Ne5 drops the queen to …Bxd1. Once White\'s queen has moved, Ne5 hits your g4 bishop and c6 knight: answer it with …Bf5. Don\'t take on e5: after …Nxe5 fxe5 the pawn hits your d6 bishop and f6 knight together. Stockfish about −0.8: clearly better for you.',
    },
    {
      id: 'd4-e3-nf3',
      name: '2.e3: 3.Nf3',
      group: '2.e3 — Colle and Stonewall',
      story: 'The Colle by another order: …e6 reaches 2.Nf3 Nf6 3.e3 e6.',
      moves: [
        'd4', 'd5', 'e3', 'Nf6',
        {
          san: 'Nf3',
          why: 'White develops the knight: the Colle by another order.',
        },
        'e6',
      ],
      plan: 'This is 2.Nf3 Nf6 3.e3 e6: see the Colle lines.',
    },
    {
      id: 'd4-e3-c4',
      name: '2.e3: 3.c4',
      group: '2.e3 — Colle and Stonewall',
      story: 'White plays c4: a Queen\'s Gambit with e3. Hold d5 with …e6, and the Queen\'s Gambit Declined repertoire takes over.',
      moves: [
        'd4', 'd5', 'e3', 'Nf6',
        {
          san: 'c4',
          why: 'White plays c4 after all: a Queen\'s Gambit with the e-pawn already on e3.',
          arrows: ['c4d5:r'],
        },
        {
          san: 'e6',
          why: 'Hold d5 with …e6: with White\'s pawn already on e3, it is a quiet Queen\'s Gambit Declined.',
          arrows: ['e6d5'],
        },
      ],
      plan:
        'After Nc3 or Nf3 this is the Queen\'s Gambit Declined with e3, a quiet line in which White\'s c1 bishop is shut in too. …Be7 or …Bd6, castling and …b6 with …Bb7, or …c5, give you an easy game. The Queen\'s Gambit Declined repertoire, still to come, takes over here.',
    },
    {
      id: 'd4-e3-f4',
      name: '2.e3: 3.f4',
      group: '2.e3 — Colle and Stonewall',
      story: 'An early Stonewall. Get the light-squared bishop out with …Bf5 first, then …e6.',
      moves: [
        'd4', 'd5', 'e3', 'Nf6',
        {
          san: 'f4',
          why: 'An early Stonewall: White grabs e5 before developing.',
          arrows: ['f4e5'],
        },
        {
          san: 'Bf5',
          why: 'Develop the light-squared bishop before …e6: White\'s centre pawns stand on dark squares, so the light ones are yours.',
          arrows: ['f5e4'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight and adds a guard to e5.',
        },
        {
          san: 'e6',
          why: 'Now …e6, with the bishop already outside the pawn chain.',
        },
      ],
      plan:
        '…c5, …Nc6, …Be7 and castle. White\'s c1 bishop is shut in behind e3 and f4, while yours is active. Stockfish about −0.5: slightly better for you.',
    },

    // ─────────────────────────────── 2.e4: the Blackmar-Diemer Gambit
    {
      id: 'd4-bdg-euwe',
      name: '2.e4 dxe4 3.Nc3 Nf6 4.f3 exf3 5.Nxf3 e6, the Euwe Defence',
      group: '2.e4 — Blackmar-Diemer Gambit',
      story:
        'White gives two pawns and takes one back. Take both, then play the set-up you know: …e6, …c5, …Be7 and castle, a pawn up.',
      moves: [
        'd4', 'd5',
        {
          san: 'e4',
          why: 'The Blackmar-Diemer: White gives the e-pawn for quick development.',
        },
        {
          san: 'dxe4',
          why: 'Take it: declining lets White into a good French-style centre.',
          avoid: [
            {
              san: 'e6',
              why: '2…e6?! 3.Nc3 Nf6 4.e5 gives White a French with more space and nothing given up (Stockfish about +0.3).',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops and attacks the e4 pawn.',
          arrows: ['c3e4:r'],
        },
        {
          san: 'Nf6',
          why: 'Defend e4 with a developing move.',
          arrows: ['f6e4'],
        },
        {
          san: 'f3',
          why: 'The gambit proper: White offers a second pawn to open the f-file.',
          arrows: ['f3e4:r'],
        },
        {
          san: 'exf3',
          why: 'Take again: the main line, and Stockfish\'s choice.',
          detail: 'You are a pawn up after White takes back. White\'s compensation is the half-open f-file and quick development.',
          avoid: [
            {
              san: 'e5',
              why: '4…e5? 5.dxe5 kicks your f6 knight: material is level again, and White is clearly better (Stockfish about +1.2).',
            },
          ],
        },
        {
          san: 'Nxf3',
          why: 'White takes back with the knight, developing.',
        },
        {
          san: 'e6',
          why: 'The Euwe Defence: solid, and the same pawns as in the rest of your repertoire.',
          arrows: ['f8e7:b'],
          detail:
            'Stockfish slightly prefers …c6 or …g6, but …e6 costs about a fifth of a pawn, and …c5, …Be7 and castling is the set-up you already know.',
        },
        {
          san: 'Bd3',
          why: 'White points the bishop at your kingside and clears f1 for castling.',
          arrows: ['d3h7:y'],
        },
        {
          san: 'c5',
          why: 'Hit d4: White\'s centre is the base of the attack.',
          arrows: ['c5d4:r'],
          avoid: [
            {
              san: 'Bb4',
              why: '6…Bb4?! 7.a3! puts the question: the bishop goes back to e7 a move down, or …Bxc3+ gives up the bishop pair, and White\'s attack comes faster (Stockfish about +0.35).',
            },
          ],
        },
      ],
      plan:
        'Take on d4 when it gains time, then …Be7 or …Bb4, castle and …Nc6. White\'s play comes from quick development and the half-open f-file: castling, Kh1 and Qe2 or Qf3. Once you have castled, keep your f6 knight where it is, guarding h7. Stockfish about −0.25: level, with White\'s activity making up for the pawn.',
    },
    {
      id: 'd4-bdg-ryder',
      name: '2.e4: 5.Qxf3, the Ryder Gambit',
      group: '2.e4 — Blackmar-Diemer Gambit',
      story: 'White takes back with the queen and leaves d4 hanging. Take it too, then offer the queen swap with …Qg4.',
      moves: [
        'd4', 'd5', 'e4', 'dxe4', 'Nc3', 'Nf6', 'f3', 'exf3',
        {
          san: 'Qxf3',
          why: 'The Ryder Gambit: White takes back with the queen and leaves d4 unguarded.',
          arrows: ['d8d4:r'],
        },
        {
          san: 'Qxd4',
          why: 'Take the second pawn: nothing guards d4.',
          avoid: [
            {
              san: 'Bg4',
              why: '5…Bg4?? 6.Qxb7 hits your rook and the b8 knight: White wins the pawn back, and soon a second one (Stockfish about +0.3).',
            },
            {
              san: 'e6',
              why: '5…e6?! is safe but slow: White develops freely, and you have let the second pawn go (Stockfish about −0.7, against −1.8 after …Qxd4).',
            },
          ],
        },
        {
          san: 'Be3',
          why: 'White develops with an attack on your queen.',
          arrows: ['e3d4:r'],
        },
        {
          san: 'Qg4',
          why: 'Offer the queen swap: two pawns up, you are happy to head for an endgame.',
          arrows: ['g4f3:r'],
          avoid: [
            {
              san: 'Qb4',
              why: '6…Qb4?! 7.O-O-O: White\'s rook takes the open d-file at once and your queen has to keep moving (Stockfish about −0.9, against −1.7 after …Qg4).',
            },
          ],
        },
      ],
      plan:
        'If White swaps queens, you are two pawns up in an endgame. If White keeps the queens, develop with …e6, …Bd6 or …Bb4 and castle, and offer the swap again when you can. Stockfish about −1.6: winning for you.',
    },

    // ─────────────────────────────── 2.Bg5: the Levitsky
    {
      id: 'd4-levitsky-bxf6',
      name: '2.Bg5 Nf6 3.Bxf6 exf6',
      group: '2.Bg5 — the Levitsky',
      story: 'White gives up the bishop to double your f-pawns. Take back with the e-pawn: you get the bishop pair and open lines.',
      moves: [
        'd4', 'd5',
        {
          san: 'Bg5',
          why: 'The Levitsky Attack: the bishop comes out and eyes e7.',
          arrows: ['g5e7:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight anyway: if Bxf6, you get the bishop pair.',
          arrows: ['f6e4'],
        },
        {
          san: 'Bxf6',
          why: 'White takes at once, doubling your f-pawns.',
        },
        {
          san: 'exf6',
          why: 'Take back with the e-pawn: your f8 bishop\'s diagonal opens and the pawns in front of your king stay put.',
          arrows: ['f8d6:b'],
        },
        {
          san: 'e3',
          why: 'White opens the f1 bishop and props up d4.',
        },
        {
          san: 'Bd6',
          why: 'Put the bishop on its best diagonal, aiming at h2; castle next.',
          arrows: ['d6h2:y'],
        },
      ],
      plan:
        'Castle, then …c6 and …f5, with …Nd7–f6 to bring the knight back to the kingside. Your two bishops make up for the doubled f-pawns. Stockfish about −0.1: level.',
    },
    {
      id: 'd4-levitsky-e3',
      name: '2.Bg5 Nf6 3.e3',
      group: '2.Bg5 — the Levitsky',
      story: 'White keeps the bishop. …e6 leads to Torre positions: …c5, …Nbd7 or …Be7, and castle.',
      moves: [
        'd4', 'd5', 'Bg5', 'Nf6',
        {
          san: 'e3',
          why: 'White keeps the bishop and supports d4.',
        },
        {
          san: 'e6',
          why: 'Solid: open your f8 bishop, and meet the pin with …Be7 or …Nbd7.',
          arrows: ['f8e7:b'],
        },
      ],
      plan:
        '…c5, …Nbd7 and …Bd6 or …Be7, then castle. If White plays Nf3, this is the Torre (2.Nf3 Nf6 3.Bg5 e6 4.e3). Stockfish about 0.0: level.',
    },

    // ─────────────────────────────── Other second moves
    {
      id: 'd4-c3',
      name: '2.c3',
      group: 'Other second moves',
      story: 'A quiet move. Develop with …Nf6 and …e6, and choose your usual set-up once White commits.',
      moves: [
        'd4', 'd5',
        {
          san: 'c3',
          why: 'White supports d4 at once, before developing a piece.',
          arrows: ['c3d4'],
        },
        {
          san: 'Nf6',
          why: 'Develop, as against every quiet system.',
          arrows: ['f6e4'],
        },
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight.',
        },
        'e6',
      ],
      plan: 'This is 2.Nf3 Nf6 3.c3 e6: …c5, …Bd6 and castle next, whatever system White picks.',
    },
    {
      id: 'd4-g3',
      name: '2.g3',
      group: 'Other second moves',
      story: 'White fianchettoes at once. Develop with …Nf6, then …c5 hits d4 while only the queen guards it.',
      moves: [
        'd4', 'd5',
        {
          san: 'g3',
          why: 'White gets ready to fianchetto the king\'s bishop.',
          arrows: ['f1g2:y'],
        },
        {
          san: 'Nf6',
          why: 'Develop and watch e4 before choosing a plan.',
          arrows: ['f6e4'],
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto at once.',
          arrows: ['g2d5:y'],
        },
        {
          san: 'c5',
          why: 'Hit d4: only the queen guards it.',
          arrows: ['c5d4:r'],
        },
      ],
      plan: 'After 4.Nf3 you are in the 2.Nf3 Nf6 3.g3 line: …e6, …Nc6, …Be7 and castle. Stockfish about 0.0: level.',
    },
    {
      id: 'd4-f4',
      name: '2.f4',
      group: 'Other second moves',
      story: 'The Mason Attack: White grabs e5 with the f-pawn. Get the light-squared bishop out with …Bf5 before …e6.',
      moves: [
        'd4', 'd5',
        {
          san: 'f4',
          why: 'The Mason Attack: White clamps down on e5 with the f-pawn.',
          arrows: ['f4e5'],
        },
        {
          san: 'Nf6',
          why: 'Develop and eye e4, which no White pawn can cover once d4 and f4 are played.',
          arrows: ['f6e4'],
        },
        {
          san: 'Nf3',
          why: 'White develops and adds a third guard to e5, after the d4 and f4 pawns.',
        },
        {
          san: 'Bf5',
          why: 'Out comes the light-squared bishop, before …e6 can block it.',
          arrows: ['f5e4'],
        },
      ],
      plan:
        '…e6, …c5, …Nc6 and …Be7 or …Bd6, then castle. After 4.e3 e6 you are in the 2.e3 Nf6 3.f4 line. Stockfish about −0.5: slightly better for you.',
    },
  ],
};
