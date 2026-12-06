import type { Repertoire } from './types';
import { blackEnglishMeta } from './black-english.meta';

export const blackEnglishRepertoire: Repertoire = {
  ...blackEnglishMeta,
  intro:
    'Against 1.c4 play 1…e5 and develop as in the Four Knights Game: …Nf6, …Nc6 and …Bb4. ' +
    'After 2.Nc3 Nf6 3.Nf3 Nc6, the Four Knights English, put the bishop on b4 against 4.g3, 4.e3 and 4.d3, and against 4.d4 take with …exd4 and then play …Bb4. ' +
    'Against 3.g3, play …Bb4 at once and castle; then hit back with …c6 and …d5, or take on c3 when a3 asks the bishop. ' +
    'Against 2.g3, …Nf6 and …d5 give the Reversed Dragon: …Nb6, …Nc6, …Be7 and castle. Against the rarer second moves, develop with …Nf6 or …Nc6 and strike with …d5.',
  principles: [
    {
      title: 'The bishop goes to b4',
      body: 'Against Nc3, …Bb4 puts pressure on the knight that watches d5 and e4. If White\'s d-pawn has left d2 and the king is still on e1, it is a pin. You are often happy to take on c3: White gets doubled c-pawns, and with the knight gone, …e4 and …d5 come more easily.',
    },
    {
      title: 'When a3 asks, usually take',
      body: 'Against a3, taking on c3 is usually best: White\'s c-pawns end up doubled. Don\'t drop back to a5 while your c- and d-pawns are still at home: b4 drives the bishop to b6, and c5 then traps it.',
    },
    {
      title: 'Nd5 hits b4 and f6',
      body: 'A knight on d5 attacks your b4 bishop and your f6 knight. Before you castle or push …e4, check that the bishop is guarded or can step away. Often the simplest answer is …Nxd5, or moving the bishop at once.',
    },
    {
      title: 'Kick the f3 knight with …e4',
      body: 'With your bishop ready to take on c3, …e4 gains space and drives the f3 knight out of the centre. Push it only when e4 can be held. In the main line, after …e4 and Ng5, take on c3 at once and guard the pawn with …Re8, and with …Qe7 when White\'s queen comes to c2.',
    },
    {
      title: 'Strike with …d5',
      body: 'When White builds with e3, d3 or e4 and keeps the king\'s knight off f3, …c6 and …d5 take your share of the centre. With a knight on f3, guard e5 before …d5: otherwise Nxe5 wins a pawn.',
    },
    {
      title: 'The Reversed Dragon',
      body: 'Against 2.g3, …d5 and …Nxd5 give a Sicilian Dragon with the colours reversed. Drop the knight back to b6, out of the g2 bishop\'s line, then …Nc6, …Be7 and castle. Later …Be6, and …f6 or …f5, hold the centre. Castle before …f6, and don\'t put the bishop on c5 while the f3 knight can take on e5.',
    },
  ],
  lines: [
    // ─────────────────────────────── 2.Nc3 Nf6 3.Nf3 Nc6 4.g3: the main line
    {
      id: 'en-g3-qc2',
      name: '4.g3: 9.Qc2 Qe7, the main line',
      group: '4.g3 — the Fianchetto Line',
      story:
        'Against the fianchetto, put the bishop on b4, castle and push …e4 to kick the f3 knight. When it jumps to g5, take on c3 at once and hold the e4 pawn with …Re8, then …Qe7 when the queen comes to c2.',
      moves: [
        ...blackEnglishMeta.trunk,
        {
          san: 'e5',
          why: 'Answer the English with the king\'s pawn: it covers d4 and f4 and frees your f8 bishop.',
          arrows: ['e5d4', 'e5f4', 'f8b4:b'],
          detail:
            '1…e5 gives a Sicilian with the colours reversed. White has the extra move, but you get easy development and clear plans, and Stockfish rates the position as level.',
        },
        {
          san: 'Nc3',
          why: 'White\'s most common reply: the knight watches d5 and e4.',
          arrows: ['c3d5', 'c3e4'],
        },
        {
          san: 'Nf6',
          why: 'Develop the king\'s knight: it covers d5 and e4, the squares White\'s knight wants.',
          arrows: ['f6d5', 'f6e4'],
        },
        {
          san: 'Nf3',
          why: 'White develops and attacks the e5 pawn.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5 with a knight: this is the Four Knights English.',
          arrows: ['c6e5'],
          avoid: [
            {
              san: 'd5',
              why: '3…d5? 4.cxd5 Nxd5 5.Nxe5: nothing guards e5, so White wins a pawn (Stockfish about +1.2).',
            },
          ],
        },
        {
          san: 'g3',
          why: 'The Fianchetto Line: the f1 bishop is heading for g2 and the long diagonal.',
          arrows: ['f1g2:b'],
        },
        {
          san: 'Bb4',
          why: 'Put the bishop on b4, where it eyes the c3 knight.',
          arrows: ['b4c3:r', 'c3e4:y'],
          detail:
            '4…d5 is about as good, but it gives a Reversed Dragon where White has an extra move. …Bb4 keeps the plan simple: castle, then …e4, and take on c3 when it suits you.',
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto.',
        },
        {
          san: 'O-O',
          why: 'Castle first, so your king is safe before the centre opens.',
        },
        {
          san: 'O-O',
          why: 'White castles too.',
        },
        {
          san: 'e4',
          why: 'Kick the f3 knight out of the centre and gain space.',
          arrows: ['e4f3:r'],
          detail: '7.Ng5, hitting the pawn a second time, is White\'s most common reply. 7.Ne1 is the quiet retreat.',
        },
        {
          san: 'Ng5',
          why: 'The knight attacks e4, and with the f3 square cleared, so does the g2 bishop.',
          arrows: ['g5e4:r', 'c3e4:r', 'g2e4:r'],
        },
        {
          san: 'Bxc3',
          why: 'Remove the c3 knight at once: e4 is attacked three times.',
          avoid: [
            {
              san: 'Re8',
              why: '7…Re8? 8.Ngxe4 Nxe4 9.Nxe4: the c3 knight was still there to take back, and White wins the pawn (Stockfish about +2.3).',
            },
            {
              san: 'd5',
              why: '7…d5? 8.cxd5 Nxd5 9.Ngxe4: the f6 knight no longer guards e4, and the pawn falls (Stockfish about +2.1).',
            },
          ],
        },
        {
          san: 'bxc3',
          why: 'White takes back towards the centre.',
        },
        {
          san: 'Re8',
          why: 'Guard e4 a second time, so the pawn holds.',
          arrows: ['e8e4', 'f6e4'],
          avoid: [
            {
              san: 'h6',
              why: '8…h6? 9.Nxe4 Nxe4 10.Bxe4: the knight takes the pawn before it can be chased away (Stockfish about +1.6).',
            },
            {
              san: 'd6',
              why: '8…d6? 9.Nxe4: the knight and the g2 bishop beat your one defender (Stockfish about +1.3).',
            },
          ],
        },
        {
          san: 'Qc2',
          why: 'White\'s most common try: the queen adds a third attacker on e4.',
          arrows: ['c2e4:r'],
        },
        {
          san: 'Qe7',
          why: 'Bring the queen to e7: it defends e4 directly, and the rook behind it backs the queen up.',
          arrows: ['e7e4', 'f6e4'],
          avoid: [
            {
              san: 'd6',
              why: '9…d6? 10.Nxe4: three attackers against two defenders, and the pawn drops (Stockfish about +1.0).',
            },
          ],
        },
      ],
      plan:
        'White plays d3 to get rid of the e4 pawn, or a4 first. Take with …exd3, and after exd3 the e-file is open for your rook and queen; …h6 and …d6 finish your development. Against a4, …h6 sends the knight back first. White has the bishop pair, you have the better pawns: the c-pawns are doubled. Stockfish about 0.0: level.',
    },
    {
      id: 'en-g3-f3',
      name: '4.g3: 9.f3 exf3 10.Nxf3 d5',
      group: '4.g3 — the Fianchetto Line',
      story: 'White hits the e4 pawn with f3. Take it, and after Nxf3 strike at the doubled c-pawns with …d5.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'Bb4', 'Bg2', 'O-O', 'O-O', 'e4', 'Ng5', 'Bxc3', 'bxc3', 'Re8',
        {
          san: 'f3',
          why: 'White attacks the e4 pawn with a pawn.',
          arrows: ['f3e4:r'],
        },
        {
          san: 'exf3',
          why: 'Take: the pawn couldn\'t stay on e4, and your rook gets the half-open e-file.',
          arrows: ['e8e2'],
          detail: '9…e3, giving the pawn back to cramp White\'s position, is about as good but much sharper.',
        },
        {
          san: 'Nxf3',
          why: 'White takes back with the knight, which returns to the centre.',
        },
        {
          san: 'd5',
          why: 'Strike at c4 and claim your share of the centre.',
          arrows: ['d5c4:r'],
        },
      ],
      plan:
        'If cxd5, take back with the queen: …Nxd5 lets e4 gain time on the knight. Against d4, …h6 keeps White\'s bishop off g5. Your rook stays on the half-open e-file, where it eyes e2. Stockfish about +0.1: level.',
    },
    {
      id: 'en-g3-d3',
      name: '4.g3: 9.d3 exd3 10.exd3 h6',
      group: '4.g3 — the Fianchetto Line',
      story: 'White undermines e4 with d3. Swap pawns, open the e-file and chase the g5 knight with …h6.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'Bb4', 'Bg2', 'O-O', 'O-O', 'e4', 'Ng5', 'Bxc3', 'bxc3', 'Re8',
        {
          san: 'd3',
          why: 'White attacks e4 with the d-pawn, a third attacker.',
          arrows: ['d3e4:r'],
        },
        {
          san: 'exd3',
          why: 'Swap pawns: e4 can\'t be held against three attackers, and the e-file opens.',
          avoid: [
            {
              san: 'd6',
              why: '9…d6? 10.Nxe4: the knight, the bishop and the d-pawn all hit e4, and it falls (Stockfish about +1.4).',
            },
          ],
        },
        {
          san: 'exd3',
          why: 'White takes back with the e-pawn, so the e-file is now open.',
        },
        {
          san: 'h6',
          why: 'Chase the g5 knight back before it settles.',
          arrows: ['h6g5:r'],
        },
      ],
      plan:
        'The knight goes to f3 or e4. If it lands on e4, swap it with …Nxe4. Then …d6 and …Bd7, and fight for the open e-file with your rook. White\'s c-pawns stay doubled. Stockfish about 0.0: level.',
    },
    {
      id: 'en-g3-dxc3',
      name: '4.g3: 8.dxc3 Re8 9.Qc2 Qe7',
      group: '4.g3 — the Fianchetto Line',
      story: 'White takes back towards the edge, for a half-open d-file. Hold the e4 pawn the same way: …Re8, then …Qe7 against Qc2.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'Bb4', 'Bg2', 'O-O', 'O-O', 'e4', 'Ng5', 'Bxc3',
        {
          san: 'dxc3',
          why: 'White takes back with the d-pawn: a half-open d-file, and the c1 bishop is free.',
          arrows: ['c1g5:b'],
        },
        {
          san: 'Re8',
          why: 'Guard e4 a second time, just as after bxc3.',
          arrows: ['e8e4'],
          avoid: [
            {
              san: 'd6',
              why: '8…d6? 9.Nxe4 Nxe4 10.Bxe4: the knight and the bishop beat your one defender (Stockfish about +0.9).',
            },
          ],
        },
        {
          san: 'Qc2',
          why: 'The queen joins the attack on e4.',
          arrows: ['c2e4:r'],
        },
        {
          san: 'Qe7',
          why: 'Hold e4 again: the queen defends it with the f6 knight, and the rook backs up the queen.',
          arrows: ['e7e4'],
        },
      ],
      plan:
        'White brings the knight round with Nh3 and Nf4, and may play Bf4 or Be3. Keep e4 guarded, then …h6 and …d6 finish your development. Stockfish about −0.1: level.',
    },
    {
      id: 'en-g3-ne1',
      name: '4.g3: 7.Ne1 Bxc3 8.bxc3 d5',
      group: '4.g3 — the Fianchetto Line',
      story: 'White drops the knight back to e1, ready to undermine e4 later. Take on c3 and back the pawn up with …d5.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'Bb4', 'Bg2', 'O-O', 'O-O', 'e4',
        {
          san: 'Ne1',
          why: 'The knight retreats, ready for Nc2 and d3 against the e4 pawn.',
          arrows: ['e1c2:b'],
        },
        {
          san: 'Bxc3',
          why: 'Take on c3 now: without that knight, White has less pressure on d5 and e4.',
          arrows: ['d7d5:b'],
        },
        {
          san: 'bxc3',
          why: 'White recaptures with the b-pawn, towards the centre.',
        },
        {
          san: 'd5',
          why: 'Back up e4 with a second pawn in the centre.',
          arrows: ['d5e4', 'd5c4:r'],
        },
      ],
      plan:
        'If cxd5, take back with the queen, which stands well on d5. Then …Re8 and …h6, and keep e4 guarded when White plays d3 or f3. Stockfish about 0.0: level.',
    },
    {
      id: 'en-g3-ne1-dxc3',
      name: '4.g3: 7.Ne1 Bxc3 8.dxc3 h6',
      group: '4.g3 — the Fianchetto Line',
      story: 'White takes back with the d-pawn after 7.Ne1 Bxc3. Rule out Bg5 with …h6, then develop around the e4 pawn.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'Bb4', 'Bg2', 'O-O', 'O-O', 'e4', 'Ne1', 'Bxc3',
        {
          san: 'dxc3',
          why: 'White takes back away from the centre, for a half-open d-file.',
        },
        {
          san: 'h6',
          why: 'Stop Bg5, which would pin your f6 knight to the queen.',
          arrows: ['h6g5'],
        },
      ],
      plan:
        'White reroutes the knight with Nc2 and may break with f3 or f4 against your e4 pawn. Play …Re8, …d6 and …b6 to finish development. Stockfish about −0.1: level.',
    },
    {
      id: 'en-g3-nd5',
      name: '4.g3: 5.Nd5 Bc5',
      group: '4.g3 — the Fianchetto Line',
      story: 'White jumps to d5 at once, hitting your bishop. Step back to c5 and guard e5 with …d6.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'Bb4',
        {
          san: 'Nd5',
          why: 'White jumps at once, hitting your b4 bishop and your f6 knight.',
          arrows: ['d5b4:r', 'd5f6:r'],
        },
        {
          san: 'Bc5',
          why: 'Step back to c5, out of the knight\'s reach, where the bishop eyes f2.',
          arrows: ['c5f2'],
          detail: '5…e4 is a sharper alternative. On c5 the bishop is safe, and …d6 makes e5 solid.',
        },
        {
          san: 'Bg2',
          why: 'White finishes the fianchetto.',
        },
        {
          san: 'd6',
          why: 'Guard e5 for good and open the c8 bishop\'s diagonal.',
          arrows: ['d6e5', 'c8g4:b'],
        },
      ],
      plan:
        'After O-O, castle too, then …a5 so that b4 can\'t chase the c5 bishop. After d3, take the d5 knight first: castling lets Bg5 pin your f6 knight and wreck your kingside with Bxf6 (about +1.8 for White). Stockfish about +0.1: level.',
    },

    // ─────────────────────────────── 4.e3: the Quiet Line
    {
      id: 'en-e3-qc2',
      name: '4.e3 Bb4 5.Qc2 Bxc3 6.Qxc3 Qe7',
      group: '4.e3 — the Quiet Line',
      story: 'White guards the c3 knight with the queen, ready for Nd5. Take on c3 first, then guard e5 with …Qe7.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6',
        {
          san: 'e3',
          why: 'The Quiet Line: White prepares d4 and opens the f1 bishop.',
          arrows: ['e3d4', 'f1d3:b'],
        },
        {
          san: 'Bb4',
          why: 'The bishop goes to b4 here too, eyeing the c3 knight.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'Qc2',
          why: 'White guards the c3 knight with the queen and gets ready for Nd5.',
          arrows: ['c2c3', 'c3d5:y'],
        },
        {
          san: 'Bxc3',
          why: 'Take the knight before Nd5 can hit your bishop and f6 knight.',
          detail: '5…O-O is just as good, but after 6.Nd5 the game gets sharp. Taking on c3 rules out every Nd5 trick.',
        },
        {
          san: 'Qxc3',
          why: 'White takes back with the queen and keeps the pawns whole.',
        },
        {
          san: 'Qe7',
          why: 'Guard e5, which the f3 knight and the c3 queen both attack.',
          arrows: ['e7e5', 'f3e5:r', 'c3e5:r'],
        },
      ],
      plan:
        'Against d4, take with …exd4 at once: castling first lets Nxe5 win the pawn. Otherwise castle and strike with …d5. White has the bishop pair; your pieces are active. Stockfish about +0.1: level.',
    },
    {
      id: 'en-e3-qc2-bxc3',
      name: '4.e3 Bb4 5.Qc2 Bxc3 6.bxc3 d6',
      group: '4.e3 — the Quiet Line',
      story: 'White takes back with the b-pawn. Guard e5 with …d6, castle, and keep …e4 in reserve.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'e3', 'Bb4', 'Qc2', 'Bxc3',
        {
          san: 'bxc3',
          why: 'White takes back with the b-pawn, adding a pawn to the centre.',
        },
        {
          san: 'd6',
          why: 'Guard e5 with a pawn and open the c8 bishop.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'Castle, then …Re8 or …Qe7, and …e4 when it gains time on the f3 knight. White has the bishop pair; you have the better pawns. Stockfish about 0.0: level.',
    },
    {
      id: 'en-e3-a3',
      name: '4.e3 Bb4 5.a3 Bxc3 6.bxc3 e4',
      group: '4.e3 — the Quiet Line',
      story: 'a3 asks the bishop. Take on c3, then …e4: the f3 knight has nowhere good to go.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'e3', 'Bb4',
        {
          san: 'a3',
          why: 'White asks the bishop to decide at once.',
          arrows: ['a3b4:r'],
        },
        {
          san: 'Bxc3',
          why: 'Take: the c3 knight was the piece that covered e4.',
          avoid: [
            {
              san: 'Ba5',
              why: '5…Ba5? 6.b4 Bb6 7.c5 traps the bishop (Stockfish about +5.6).',
            },
            {
              san: 'Bc5',
              why: '5…Bc5? 6.d4 hits the bishop and the e5 pawn at once (Stockfish about +1.9).',
            },
          ],
        },
        {
          san: 'bxc3',
          why: 'White takes back with the b-pawn, towards the centre.',
        },
        {
          san: 'e4',
          why: 'Kick the f3 knight: with the c3 knight gone, nothing covers e4.',
          arrows: ['e4f3:r'],
        },
      ],
      plan:
        'After Nd4, …Ne5 eyes the c4 pawn and the d3 square, and …d6 and castling follow. White\'s pieces are passive and the c-pawns are weak. After 6.dxc3, …e4 is strong too. Stockfish about −1.2: Black clearly better.',
    },
    {
      id: 'en-e3-nd5',
      name: '4.e3 Bb4 5.Nd5 e4',
      group: '4.e3 — the Quiet Line',
      story: 'White jumps to d5 to hit your bishop. Hit back with …e4; if the knight takes on b4 and the f3 knight goes to d4, …c5 chases it again.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'e3', 'Bb4',
        {
          san: 'Nd5',
          why: 'The knight jumps at your bishop and f6 knight.',
          arrows: ['d5b4:r', 'd5f6:r'],
        },
        {
          san: 'e4',
          why: 'Counter-attack the f3 knight: if White takes on b4, your knight takes back.',
          arrows: ['e4f3:r', 'c6b4'],
          avoid: [
            {
              san: 'O-O',
              why: '5…O-O? 6.Nxb4 Nxb4 7.Nxe5: the c6 knight leaves e5 when it takes back, and White wins a pawn (Stockfish about +1.7).',
            },
          ],
        },
        {
          san: 'Nxb4',
          why: 'White takes the bishop.',
        },
        {
          san: 'Nxb4',
          why: 'Take back: on b4 the knight eyes d3 and c2.',
          arrows: ['b4d3', 'b4c2'],
        },
        {
          san: 'Nd4',
          why: 'The f3 knight steps into the centre.',
        },
        {
          san: 'c5',
          why: 'Kick the knight again: after Nc2, …Nd3+ and …exd3 plant a pawn on d3.',
          arrows: ['c5d4:r', 'b4d3:b'],
        },
      ],
      plan:
        'After 8.Nc2 Nd3+ 9.Bxd3 exd3, the pawn on d3 attacks the c2 knight and cramps White\'s position. After 8.Nb5, …d5 and …Nd3+ work too. Stockfish about −0.4: Black slightly better.',
    },
    {
      id: 'en-e3-d4',
      name: '4.e3 Bb4 5.d4 Bxc3+ 6.bxc3 d6',
      group: '4.e3 — the Quiet Line',
      story: 'White builds a centre with d4. Take on c3 with check, then hold e5 with …d6.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'e3', 'Bb4',
        {
          san: 'd4',
          why: 'White grabs the centre and attacks e5.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Bxc3+',
          why: 'Take with check: White\'s c-pawns end up doubled.',
        },
        {
          san: 'bxc3',
          why: 'White takes back with the b-pawn.',
        },
        {
          san: 'd6',
          why: 'Hold e5 with a pawn and keep the centre closed.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'If dxe5, take back with the d-pawn; if d5, the knight goes to e7. Otherwise castle, then …Qe7 and …e4 or …exd4 when it suits you. White has the bishop pair but doubled c-pawns, and your knights like a closed centre. Stockfish about −0.2: level.',
    },

    // ─────────────────────────────── 4.d4
    {
      id: 'en-d4-nxc6',
      name: '4.d4 exd4 5.Nxd4 Bb4 6.Nxc6 bxc6',
      group: '4.d4 — the open centre',
      story: 'White opens the centre as in the Scotch. Take on d4 and pin the c3 knight with …Bb4; if White swaps on c6, take back towards the centre.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6',
        {
          san: 'd4',
          why: 'White opens the centre at once, Scotch-style.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take: your pieces are ready for an open game.',
          avoid: [
            {
              san: 'd6',
              why: '4…d6? 5.d5 kicks the c6 knight, and White gains a lot of space (Stockfish about +1.1).',
            },
          ],
        },
        {
          san: 'Nxd4',
          why: 'White takes back with the knight.',
        },
        {
          san: 'Bb4',
          why: 'Pin the c3 knight to White\'s king: the d-pawn has left d2.',
          arrows: ['b4c3:r', 'c3e1:y'],
          avoid: [
            {
              san: 'Nxd4',
              why: '5…Nxd4?! 6.Qxd4 brings White\'s queen to a fine central square (Stockfish about +0.4).',
            },
          ],
        },
        {
          san: 'Nxc6',
          why: 'White swaps knights to break up your pawns.',
        },
        {
          san: 'bxc6',
          why: 'Take back towards the centre: the c6 pawn will support …d5.',
          arrows: ['c6d5'],
        },
      ],
      plan:
        'Castle, then …Rb8, …Ba6 against the c4 pawn and …d5. If White fianchettoes, …Bxc3+ doubles the c-pawns. Stockfish about −0.1: level.',
    },
    {
      id: 'en-d4-bg5',
      name: '4.d4 exd4 5.Nxd4 Bb4 6.Bg5 h6',
      group: '4.d4 — the open centre',
      story: 'White pins your f6 knight. Ask the bishop with …h6 at once.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bb4',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop at once: keep the pin with Bh4, or take on f6.',
          arrows: ['h6g5:r'],
        },
      ],
      plan:
        'After Bh4 you can castle, or take on c3 first; if the pin gets annoying, …g5 breaks it. After Bxf6, take back with the queen. Stockfish about −0.1: level.',
    },

    // ─────────────────────────────── 4.e4, 4.d3 and 4.a3
    {
      id: 'en-e4',
      name: '4.e4 Bb4 5.d3 d6',
      group: '4.e4, 4.d3 and 4.a3',
      story: 'White adds the e-pawn. Pressure c3 with …Bb4, and after d3 guard e5 with …d6.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6',
        {
          san: 'e4',
          why: 'White grabs space with a second pawn in the centre.',
          arrows: ['e4d5', 'e4f5'],
        },
        {
          san: 'Bb4',
          why: 'Hit the c3 knight, the only guard of the e4 pawn.',
          arrows: ['b4c3:r', 'f6e4:r'],
          avoid: [
            {
              san: 'Nxe4',
              why: '4…Nxe4? 5.Nxe4: there is no bishop on c4 for …d5 to fork, so the piece is gone (Stockfish about +5).',
            },
          ],
        },
        {
          san: 'd3',
          why: 'White guards e4 with a pawn.',
        },
        {
          san: 'd6',
          why: 'Guard e5 the same way, with a pawn.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'Castle, then …Bg4, and use the d4 square: it is a hole that White\'s pawns can\'t cover. If a3 asks the bishop, …Bc5 is best here, and …dxc5 meets a later c5. Stockfish about +0.15: level.',
    },
    {
      id: 'en-d3',
      name: '4.d3 Bb4 5.Bd2 O-O',
      group: '4.e4, 4.d3 and 4.a3',
      story: 'White plays the quiet d3. Pin the c3 knight with …Bb4; after Bd2, castle and prepare …d5.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6',
        {
          san: 'd3',
          why: 'The Flexible Line: a quiet pawn move that keeps e4 and g3 both possible.',
        },
        {
          san: 'Bb4',
          why: 'Pin the c3 knight, now that the d-pawn has left d2.',
          arrows: ['b4c3:r', 'c3e1:y'],
          detail: '4…d5 is a shade stronger, but …Bb4 keeps to the plan you play against 4.g3 and 4.e3.',
        },
        {
          san: 'Bd2',
          why: 'White breaks the pin.',
        },
        {
          san: 'O-O',
          why: 'Castle: your king is safe, and you can take on c3 whenever a3 asks the bishop.',
        },
      ],
      plan:
        'Play …Re8, then …d5, or take on c3 and push …d5. If White fianchettoes with g3, …Nd4 swaps a pair of knights. Stockfish about +0.1: level.',
    },
    {
      id: 'en-d3-g3',
      name: '4.d3 Bb4 5.g3 e4',
      group: '4.e4, 4.d3 and 4.a3',
      story: 'White fianchettoes and leaves the c3 knight pinned. Strike with …e4: after dxe4 Nxe4 the knight is attacked twice.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'd3', 'Bb4',
        {
          san: 'g3',
          why: 'White heads for g2 before dealing with the pin.',
          arrows: ['f1g2:b'],
        },
        {
          san: 'e4',
          why: 'Strike before Bd2: after dxe4 Nxe4 the pinned c3 knight is attacked twice and guarded once.',
          arrows: ['e4d3:r'],
          detail: '5…O-O lets White play Bd2 and Bg2 in peace, and Stockfish rates it about 0.4 worse than …e4.',
        },
        {
          san: 'dxe4',
          why: 'White takes the pawn.',
        },
        {
          san: 'Nxe4',
          why: 'Take back: the knight hits c3, which can\'t move, and the f2 pawn.',
          arrows: ['e4c3:r', 'b4c3:r', 'e4f2'],
        },
      ],
      plan:
        'White has to look after c3. After Qc2, …Qe7, then …Nxc3 and …Bc5; after Bd2, take twice on c3 and castle. White ends up with weak c-pawns. Stockfish about −0.25: a small edge for you.',
    },
    {
      id: 'en-a3',
      name: '4.a3 d5 5.cxd5 Nxd5',
      group: '4.e4, 4.d3 and 4.a3',
      story: 'White rules out …Bb4. Strike in the centre at once with …d5: a Reversed Sicilian with an open centre.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6',
        {
          san: 'a3',
          why: 'The Korchnoi Line: White stops …Bb4 before choosing a set-up.',
          arrows: ['a3b4'],
        },
        {
          san: 'd5',
          why: 'With …Bb4 ruled out, hit c4 at once: your knight guards e5.',
          arrows: ['d5c4:r', 'c6e5'],
          avoid: [
            {
              san: 'e4',
              why: '4…e4?! 5.Ng5, and the e4 pawn is hard to hold (Stockfish about +0.4).',
            },
          ],
        },
        {
          san: 'cxd5',
          why: 'White swaps pawns on d5.',
        },
        {
          san: 'Nxd5',
          why: 'Take back with the knight, which is strong in the centre.',
        },
      ],
      plan:
        'Develop with …Be7 or …Be6 and castle. If e4 kicks the knight, take on c3; against Qc2, …Be6 or …Be7. Stockfish about 0.0: level.',
    },

    // ─────────────────────────────── 2.Nc3 Nf6 3.g3 Bb4: the Smyslov System
    {
      id: 'en-3g3-e3',
      name: '3.g3 Bb4 4.Bg2 O-O 5.e3 c6 6.Nge2 d5',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'White plays e3 and Nge2 so the g2 bishop stays unblocked. Prepare …d5 with …c6, and take back on d5 with the c-pawn.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'g3',
          why: 'White fianchettoes before deciding on Nf3.',
          arrows: ['f1g2:b'],
        },
        {
          san: 'Bb4',
          why: 'The Smyslov System: bring the bishop to b4 at once, eyeing the c3 knight.',
          arrows: ['b4c3:r'],
          detail:
            '3…d5, the Reversed Dragon, is about as good. …Bb4 keeps the plans the same as in the Four Knights: castle, then …c6 and …d5, or take on c3 and push …e4.',
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto: the bishop eyes d5 and b7.',
          arrows: ['g2b7:y'],
        },
        {
          san: 'O-O',
          why: 'Castle before anything else: the king is safe and the rook can come to e8.',
        },
        {
          san: 'e3',
          why: 'White\'s most common plan: e3 and Nge2, so that the g2 bishop\'s diagonal stays open.',
          arrows: ['g1e2:b'],
        },
        {
          san: 'c6',
          why: 'Prepare …d5, so that the c-pawn can take back.',
          arrows: ['d7d5:b', 'c6d5'],
          avoid: [
            {
              san: 'e4',
              why: '5…e4? 6.Nxe4 Nxe4 7.Bxe4: the pawn simply drops (Stockfish about +1.9).',
            },
          ],
        },
        {
          san: 'Nge2',
          why: 'White develops the knight to e2, where it guards c3.',
          arrows: ['e2c3'],
        },
        {
          san: 'd5',
          why: 'Take the centre: if White swaps, the c-pawn takes back.',
          arrows: ['d5c4:r'],
        },
        {
          san: 'cxd5',
          why: 'White swaps on d5.',
        },
        {
          san: 'cxd5',
          why: 'Take back with the c-pawn: you have two pawns side by side on d5 and e5.',
          arrows: ['d5d4', 'e5d4'],
        },
      ],
      plan:
        'White attacks your centre. Meet d4 with …e4 to gain space, a3 with …Bxc3, and castling with …Nc6; the pawns on d5 and e5 give you the bigger share of the centre. Stockfish about −0.4: Black slightly better.',
    },
    {
      id: 'en-3g3-nf3',
      name: '3.g3 Bb4 4.Bg2 O-O 5.Nf3 Nc6',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'White plays Nf3 after all. Develop with …Nc6 and you are in the 4.g3 main line.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O',
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight after all.',
        },
        {
          san: 'Nc6',
          why: 'Develop: this is the Four Knights main line after 4.g3 Bb4 5.Bg2 O-O.',
          detail:
            '5…e4 is a little stronger, by about a fifth of a pawn, but …Nc6 brings you into the main line you already know.',
        },
      ],
      plan: 'You are in the 4.g3 main line: after O-O, push …e4, and take on c3 when the knight jumps to g5.',
    },
    {
      id: 'en-3g3-e4',
      name: '3.g3 Bb4 4.Bg2 O-O 5.e4 Bxc3 6.bxc3 c6',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'White grabs space with e4. Take on c3 to double the pawns, then prepare …d5 with …c6.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O',
        {
          san: 'e4',
          why: 'White claims space: the e4 pawn covers d5 and f5.',
          arrows: ['e4d5', 'e4f5'],
        },
        {
          san: 'Bxc3',
          why: 'Swap now: the doubled c-pawns slow White down, and …d5 comes more easily.',
          avoid: [
            {
              san: 'Nxe4',
              why: '5…Nxe4? 6.Nxe4: no fork wins the piece back (Stockfish about +4.5).',
            },
          ],
        },
        {
          san: 'bxc3',
          why: 'White takes back towards the centre, ready for d4.',
        },
        {
          san: 'c6',
          why: 'Prepare …d5 against the e4 and c4 pawns.',
          arrows: ['d7d5:b'],
        },
      ],
      plan:
        'Play …d5 next against Ne2 or d3: after exd5 cxd5 cxd5 Nxd5 your pieces come out easily. Against d4, play …d6 first. Stockfish about +0.1: level.',
    },
    {
      id: 'en-3g3-e4-dxc3',
      name: '3.g3 Bb4 4.Bg2 O-O 5.e4 Bxc3 6.dxc3 d6',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'White takes back with the d-pawn, for a half-open d-file. Guard e5 with …d6 and keep the centre closed for your knights.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O', 'e4', 'Bxc3',
        {
          san: 'dxc3',
          why: 'White takes back away from the centre, giving the queen a half-open d-file.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and keep the position closed, where your knights do well.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'White has the bishop pair. Keep the centre closed: …a5, then …Nbd7 or …Na6 heading for c5, and …Be6. Stockfish about −0.1: level.',
    },
    {
      id: 'en-3g3-d3',
      name: '3.g3 Bb4 4.Bg2 O-O 5.d3 Re8',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'White plays the quiet d3. Back up e5 with …Re8, then …c6 and …d5.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O',
        {
          san: 'd3',
          why: 'White guards e4 and opens the c1 bishop.',
        },
        {
          san: 'Re8',
          why: 'Back up e5 with the rook and get ready for …c6 and …d5.',
          arrows: ['e8e5'],
        },
      ],
      plan: 'Next come …c6 and …d5 against Bd2 or e4. Against Nf3, strike with …e4 at once, as in 4.d3 Bb4 5.g3 e4. Stockfish about 0.0: level.',
    },
    {
      id: 'en-3g3-a3',
      name: '3.g3 Bb4 4.Bg2 O-O 5.a3 Bxc3 6.bxc3 Re8',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'a3 asks the bishop. Take on c3 and back up e5 with …Re8.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O',
        {
          san: 'a3',
          why: 'White puts the question to the b4 bishop.',
          arrows: ['a3b4:r'],
        },
        {
          san: 'Bxc3',
          why: 'Take: a retreat wastes time, and this way White\'s pawns are doubled.',
          avoid: [
            {
              san: 'Ba5',
              why: '5…Ba5? 6.b4 Bb6 7.c5 traps the bishop (Stockfish about +5).',
            },
            {
              san: 'Be7',
              why: '5…Be7?! retreats and gives White a free move (Stockfish about +0.4).',
            },
          ],
        },
        {
          san: 'bxc3',
          why: 'White recaptures towards the centre.',
        },
        {
          san: 'Re8',
          why: 'Back up e5 and prepare …e4.',
          arrows: ['e8e5'],
        },
      ],
      plan:
        'Play …d6, or …c6 with …d5; against d3, …e4 is strong. White\'s doubled c-pawns are a lasting weakness. Stockfish about −0.4: Black slightly better.',
    },
    {
      id: 'en-3g3-nd5',
      name: '3.g3 Bb4 4.Bg2 O-O 5.Nd5 Nxd5 6.cxd5 c6',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'The knight jumps to d5 and hits your bishop. Take it, hit the d5 pawn with …c6, and drop the bishop to e7 when a3 asks.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O',
        {
          san: 'Nd5',
          why: 'White hits your b4 bishop with the knight, which also eyes f6.',
          arrows: ['d5b4:r', 'd5f6:r'],
        },
        {
          san: 'Nxd5',
          why: 'Take the knight: it is the piece doing the damage.',
          avoid: [
            {
              san: 'e4',
              why: '5…e4?? 6.Nxb4: nothing guards the bishop (Stockfish about +7).',
            },
          ],
        },
        {
          san: 'cxd5',
          why: 'White takes back with the c-pawn and gains space.',
        },
        {
          san: 'c6',
          why: 'Hit the d5 pawn straight away.',
          arrows: ['c6d5:r'],
        },
        {
          san: 'a3',
          why: 'White asks the bishop again.',
          arrows: ['a3b4:r'],
        },
        {
          san: 'Be7',
          why: 'Drop back to e7, where the bishop is safe and supports …d6.',
          detail: '7…Ba5 is also fine, but after 8.b4 the bishop must retreat at once (…Bb6 or …Bc7): 8…cxd5?? 9.bxa5 loses it.',
        },
      ],
      plan: 'Play …d6, then take on d5 with the c-pawn (or with the b8 knight if White takes on c6) and bring the knight to c6. You have a pawn on e5 and easy development. Stockfish about −0.1: level.',
    },
    {
      id: 'en-3g3-qb3',
      name: '3.g3 Bb4 4.Bg2 O-O 5.Qb3 Nc6 6.Bxc6 Bxc3',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'The queen attacks your bishop: guard it with …Nc6. If White takes that knight, take the c3 knight at once, before the queen takes your bishop.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O',
        {
          san: 'Qb3',
          why: 'The queen attacks your b4 bishop.',
          arrows: ['b3b4:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard the bishop with the knight, which also eyes d4.',
          arrows: ['c6b4', 'c6d4'],
        },
        {
          san: 'Bxc6',
          why: 'White removes the knight that guards your bishop.',
          arrows: ['b3b4:r'],
        },
        {
          san: 'Bxc3',
          why: 'Take the c3 knight at once: your bishop was about to be lost.',
          avoid: [
            {
              san: 'bxc6',
              why: '6…bxc6?? 7.Qxb4: nothing guards the bishop any more (Stockfish about +5).',
            },
            {
              san: 'dxc6',
              why: '6…dxc6?? 7.Qxb4 wins the bishop the same way (Stockfish about +5).',
            },
          ],
        },
      ],
      plan:
        'Both bishops are loose now. After Qxc3, take back on c6 with the d-pawn; after Bg2, drop your bishop back to a5; after Bxb7, take with …Bxb7, and after Qxb7 the c3 bishop gets out to d4. Against a3 or e3 instead of Bxc6, take on c3 too; against Nd5, which hits the bishop a second time, …a5 holds it, while …Re8?? Nxb4 loses a piece. Stockfish about −0.4: Black slightly better.',
    },
    {
      id: 'en-3g3-qc2',
      name: '3.g3 Bb4 4.Bg2 O-O 5.Qc2 Nc6',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'White guards c3 with the queen. Develop with …Nc6, aiming at d4, where the knight would hit the queen.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O',
        {
          san: 'Qc2',
          why: 'White guards the c3 knight with the queen.',
          arrows: ['c2c3'],
        },
        {
          san: 'Nc6',
          why: 'Develop towards d4, where the knight would hit the queen.',
          arrows: ['c6d4'],
        },
      ],
      plan:
        'Against e3 or a3, take on c3. Otherwise …Re8, then …e4 or …d5, and …Nd4 if the queen stays on c2; after Nf3 you are close to the 4.g3 main line. Stockfish about −0.1: level.',
    },
    {
      id: 'en-3g3-4nd5',
      name: '3.g3 Bb4 4.Nd5 Nxd5 5.cxd5 O-O 6.Bg2 c6',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'White jumps to d5 before castling. Take the knight at once, castle, and hit the d5 pawn with …c6.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4',
        {
          san: 'Nd5',
          why: 'The knight jumps out early, hitting b4 and f6.',
          arrows: ['d5b4:r', 'd5f6:r'],
        },
        {
          san: 'Nxd5',
          why: 'Take it at once: nothing guards your b4 bishop.',
          avoid: [
            {
              san: 'O-O',
              why: '4…O-O?? 5.Nxb4 wins the bishop, which nothing guards (Stockfish about +6).',
            },
          ],
        },
        {
          san: 'cxd5',
          why: 'White recaptures with the c-pawn.',
        },
        {
          san: 'O-O',
          why: 'Castle: with the d5 knight gone, the bishop is safe.',
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto: the same position as after 4.Bg2 O-O 5.Nd5 Nxd5 6.cxd5.',
        },
        'c6',
      ],
      plan: 'This is the 5.Nd5 line: against a3, drop the bishop to e7, then play …d6, and …Nc6 once your c-pawn has gone.',
    },
    {
      id: 'en-3g3-4qc2',
      name: '3.g3 Bb4 4.Qc2 O-O 5.Bg2 Nc6',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'White guards c3 with the queen before the fianchetto. Castle; after Bg2, …Nc6 reaches the 5.Qc2 line.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4',
        {
          san: 'Qc2',
          why: 'The queen covers the c3 knight before the fianchetto is finished.',
          arrows: ['c2c3'],
        },
        {
          san: 'O-O',
          why: 'Castle: with c3 guarded, there is no hurry to take.',
        },
        {
          san: 'Bg2',
          why: 'The bishop arrives on g2.',
        },
        'Nc6',
      ],
      plan: 'The same position as 4.Bg2 O-O 5.Qc2 Nc6: take on c3 against e3 or a3; otherwise …Re8, then …e4 or …d5.',
    },
    {
      id: 'en-3g3-4qb3',
      name: '3.g3 Bb4 4.Qb3 Nc6 5.Bg2 O-O',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'The queen attacks your bishop before White castles. Guard it with …Nc6; after Bg2, castle and you reach the 5.Qb3 line.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4',
        {
          san: 'Qb3',
          why: 'White attacks the b4 bishop at once.',
          arrows: ['b3b4:r'],
        },
        {
          san: 'Nc6',
          why: 'Protect the bishop with the knight, which can jump to d4 and hit the queen.',
          arrows: ['c6b4', 'c6d4'],
        },
        {
          san: 'Bg2',
          why: 'White completes the fianchetto and keeps the queen on b3.',
        },
        {
          san: 'O-O',
          why: 'Castle: the bishop is guarded, and the position is the same as 4.Bg2 O-O 5.Qb3 Nc6.',
        },
      ],
      plan: 'This is the 5.Qb3 line: take on c3 against Bxc6, a3 or e3, and meet Nd5 with …a5.',
    },
    {
      id: 'en-3g3-4qb3-nd5',
      name: '3.g3 Bb4 4.Qb3 Nc6 5.Nd5 Nxd5 6.cxd5 Nd4',
      group: '3.g3 Bb4 — the Smyslov System',
      story: 'The knight jumps to d5 and hits your bishop a second time. Don\'t castle: take the knight, then hit the queen with …Nd4.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Qb3', 'Nc6',
        {
          san: 'Nd5',
          why: 'The knight attacks your bishop a second time: knight and queen against the c6 knight.',
          arrows: ['d5b4:r', 'b3b4:r'],
        },
        {
          san: 'Nxd5',
          why: 'Take the knight first, and the bishop is safe again.',
          avoid: [
            {
              san: 'O-O',
              why: '5…O-O?? 6.Nxb4 Nxb4 7.Qxb4: two attackers against one defender, and the bishop is lost (Stockfish about +4.4).',
            },
          ],
        },
        {
          san: 'cxd5',
          why: 'White recaptures with the c-pawn; the queen still attacks b4.',
        },
        {
          san: 'Nd4',
          why: 'Hit the queen with the knight, which nothing attacks on d4.',
          arrows: ['d4b3:r'],
        },
      ],
      plan:
        'The queen must move. Against Qd1, play …Qf6: …d6? lets e3 hit the knight, and moving it exposes the b4 bishop to Qa4+. Against Qa4, …b5 hits the queen again (…d6 is illegal there, because the queen pins the d7 pawn). Against Qd3 or Qc4, …d6 and castle. Later …c6 hits the d5 pawn. Stockfish about −0.5 or better for you.',
    },
    {
      id: 'en-3e4-nf3',
      name: '3.e4 Bb4 4.d3 O-O 5.Nf3 Re8',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White builds pawns on c4, d3 and e4. Hit the c3 knight with …Bb4, castle, and guard e5 with …Re8 when Nf3 hits it.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'e4',
          why: 'White builds a broad pawn front on c4 and e4.',
          arrows: ['e4d5', 'c4d5'],
        },
        {
          san: 'Bb4',
          why: 'Go after the c3 knight, which is all that guards e4.',
          arrows: ['b4c3:r', 'f6e4:r'],
          detail:
            '3…Bc5 is a little stronger, by about a fifth of a pawn. …Bb4 keeps the same ideas as in the rest of your repertoire: pressure on c3, then …c6 and …d5.',
          avoid: [
            {
              san: 'Nxe4',
              why: '3…Nxe4? 4.Nxe4: …d5 hits only the knight, and White keeps the extra piece (Stockfish about +5.5).',
            },
          ],
        },
        {
          san: 'd3',
          why: 'White guards e4 with a pawn; now the c3 knight is pinned.',
        },
        {
          san: 'O-O',
          why: 'Castle now, before the centre opens.',
        },
        {
          san: 'Nf3',
          why: 'White brings out the king\'s knight, which hits e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Re8',
          why: 'Guard e5 with the rook, then …c6 and …d5.',
          arrows: ['e8e5'],
          detail:
            '5…c6 is Stockfish\'s choice by about a third of a pawn, but after 6.Nxe5 you have to find …d5 in a sharp position. …Re8 guards e5 and keeps it simple; …d6 and …Bxc3+ are no better.',
        },
      ],
      plan:
        'Play …c6 and …d5, taking on c3 first if a3 asks the bishop. White usually plays Be2 and castles. Stockfish about +0.1: level.',
    },
    {
      id: 'en-3e4-bd2',
      name: '3.e4 Bb4 4.d3 O-O 5.Bd2 c6',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White breaks the pin with Bd2 before developing the king\'s knight. Prepare …d5 with …c6.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'e4', 'Bb4', 'd3', 'O-O',
        {
          san: 'Bd2',
          why: 'White unpins the knight at once.',
        },
        {
          san: 'c6',
          why: 'Prepare …d5 against White\'s pawns on c4 and e4.',
          arrows: ['d7d5:b'],
        },
      ],
      plan:
        'Play …d5 next. If a3 asks the bishop, take on c3 and push …d5. Stockfish about −0.1: level.',
    },
    {
      id: 'en-3e4-a3',
      name: '3.e4 Bb4 4.d3 O-O 5.a3 Bxc3+ 6.bxc3 c6',
      group: '2.Nc3 Nf6: other third moves',
      story: 'a3 asks the bishop. Take on c3 with check, then prepare …d5 against the doubled pawns and e4.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'e4', 'Bb4', 'd3', 'O-O',
        {
          san: 'a3',
          why: 'White asks the bishop right away.',
          arrows: ['a3b4:r'],
        },
        {
          san: 'Bxc3+',
          why: 'Take with check: a retreat to a5 or c5 runs into b4.',
          avoid: [
            {
              san: 'Ba5',
              why: '5…Ba5? 6.b4 Bb6 7.c5 traps the bishop (Stockfish about +4).',
            },
            {
              san: 'Bc5',
              why: '5…Bc5?! 6.b4 chases the bishop again, and White gains space for free (Stockfish about +0.3).',
            },
          ],
        },
        {
          san: 'bxc3',
          why: 'White takes back; the c-pawns are doubled.',
        },
        {
          san: 'c6',
          why: 'Prepare …d5 to hit the doubled pawns and e4.',
          arrows: ['d7d5:b'],
        },
      ],
      plan: 'Play …d5 next, hitting e4 and c4, and open the centre for your pieces. Stockfish about −0.1: level.',
    },
    {
      id: 'en-3e4-nge2',
      name: '3.e4 Bb4 4.Nge2 O-O',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White guards c3 with the other knight. Castle, and keep …Bxc3 and …c6 with …d5 in reserve.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'e4', 'Bb4',
        {
          san: 'Nge2',
          why: 'White guards c3 with the king\'s knight, so that …Bxc3 can be met by Nxc3 without doubled pawns.',
          arrows: ['e2c3'],
        },
        {
          san: 'O-O',
          why: 'Castle, and see where White puts the pieces.',
        },
      ],
      plan:
        'White usually plays g3 and Bg2. Develop with …Nc6 and …d6, and take on c3 if a3 asks the bishop. Stockfish about +0.2: level.',
    },
    {
      id: 'en-3d3-bd2',
      name: '3.d3 Bb4 4.Bd2 O-O',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White plays a quiet d3. Pin the knight with …Bb4; after Bd2, castle and prepare …d5.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'd3',
          why: 'White plays a modest pawn move and keeps every set-up open.',
        },
        {
          san: 'Bb4',
          why: 'Pin the c3 knight: with the d-pawn on d3, the knight is all that shields the king.',
          arrows: ['b4c3:r', 'c3e1:y'],
          detail: '3…d5 is about as good. …Bb4 keeps the same plans as against 3.g3 and 3.e4.',
        },
        {
          san: 'Bd2',
          why: 'White breaks the pin with the bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle and wait to see White\'s set-up.',
        },
      ],
      plan: 'Play …Re8, then …c6 and …d5. If a3, take on c3. Stockfish about 0.0: level.',
    },
    {
      id: 'en-3d3-g3',
      name: '3.d3 Bb4 4.g3 O-O',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White fianchettoes after d3. Castle: after Bg2 it is the 3.g3 Bb4 line with 5.d3.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'd3', 'Bb4',
        {
          san: 'g3',
          why: 'White fianchettoes and leaves the pin for now.',
          arrows: ['f1g2:b'],
        },
        {
          san: 'O-O',
          why: 'Castle first: there is no knight on f3 for …e4 to hit.',
        },
      ],
      plan: 'After Bg2, play …Re8 and …c6 with …d5, as against 3.g3 Bb4 4.Bg2 O-O 5.d3. Stockfish about 0.0: level.',
    },
    {
      id: 'en-3d3-nf3',
      name: '3.d3 Bb4 4.Nf3 Nc6',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White develops the king\'s knight. …Nc6 reaches the Four Knights with 4.d3 Bb4.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'd3', 'Bb4',
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight and attacks e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5: this is the Four Knights with 4.d3 Bb4.',
          arrows: ['c6e5'],
        },
      ],
      plan: 'The same position as 3.Nf3 Nc6 4.d3 Bb4: castle against Bd2, and push …e4 against g3.',
    },
    {
      id: 'en-3d3-e4',
      name: '3.d3 Bb4 4.e4 O-O',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White adds e4. Castle: the same position as 3.e4 Bb4 4.d3 O-O.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'd3', 'Bb4',
        {
          san: 'e4',
          why: 'White adds the e-pawn: pawns on c4, d3 and e4.',
          arrows: ['e4d5'],
        },
        'O-O',
      ],
      plan: 'See 3.e4 Bb4 4.d3 O-O: …Re8 against Nf3, …c6 against Bd2, and …Bxc3+ against a3.',
    },
    {
      id: 'en-3d3-bg5',
      name: '3.d3 Bb4 4.Bg5 h6',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White pins your f6 knight. Ask the bishop with …h6.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'd3', 'Bb4',
        {
          san: 'Bg5',
          why: 'The bishop pins your f6 knight against the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Put the question to the bishop straight away.',
          arrows: ['h6g5:r'],
        },
      ],
      plan:
        'After Bh4, …Nc6 and …d6, with …g5 if the pin bothers you. After Bxf6, take on c3 with check first, then on f6 with the queen. After Bd2, castle as in the 4.Bd2 line. Stockfish about −0.1: level.',
    },
    {
      id: 'en-3e3-d4',
      name: '3.e3 Nc6 4.d4 exd4 5.exd4 Bb4',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White plays e3 and d4. Take on d4, then put the bishop on b4 and get ready for …d5.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'e3',
          why: 'White prepares d4 before moving the king\'s knight.',
          arrows: ['e3d4'],
        },
        {
          san: 'Nc6',
          why: 'Develop and guard e5; after Nf3 it is the Four Knights with 4.e3.',
          arrows: ['c6e5'],
        },
        {
          san: 'd4',
          why: 'White opens the centre at once.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take, so that White\'s e-pawn has to recapture.',
          avoid: [
            {
              san: 'e4',
              why: '4…e4? leaves the pawn short of defenders, and White wins it with Qc2 and Nxe4 (Stockfish about +1.6).',
            },
          ],
        },
        {
          san: 'exd4',
          why: 'White takes back with the e-pawn.',
        },
        {
          san: 'Bb4',
          why: 'Put pressure on the c3 knight, which guards d5.',
          arrows: ['b4c3:r', 'd7d5:b'],
        },
      ],
      plan: 'Play …d5 and castle. If Qe2+, block with …Qe7. If d5 kicks the knight, …Qe7+ first, then …Ne5. Stockfish about 0.0: level.',
    },
    {
      id: 'en-3e3-nf3',
      name: '3.e3 Nc6 4.Nf3 Bb4',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White develops the king\'s knight: this is the Four Knights with 4.e3. Put the bishop on b4.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'e3', 'Nc6',
        {
          san: 'Nf3',
          why: 'White develops: the Four Knights with 4.e3, by a different order.',
        },
        'Bb4',
      ],
      plan: 'This is the Quiet Line, 4.e3 Bb4: take on c3 against Qc2 and a3, and meet Nd5 with …e4.',
    },
    {
      id: 'en-3e3-a3',
      name: '3.e3 Nc6 4.a3 d5',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White stops …Bb4. Take the centre with …d5 while White spends time on pawn moves.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'e3', 'Nc6',
        {
          san: 'a3',
          why: 'White rules out …Bb4 before developing the knights.',
          arrows: ['a3b4'],
        },
        {
          san: 'd5',
          why: 'Take the centre while White plays pawn moves.',
          arrows: ['d5c4:r'],
        },
      ],
      plan: 'After cxd5 Nxd5, develop with …Be7 or …Be6 and castle; you have a fine share of the centre. If d4 instead, take with …exd4 first. Stockfish about −0.1: level.',
    },
    {
      id: 'en-3e3-nge2',
      name: '3.e3 Nc6 4.Nge2 d5',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White develops the king\'s knight to e2. Strike with …d5 before White is ready to fight for that square.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'e3', 'Nc6',
        {
          san: 'Nge2',
          why: 'White develops the knight to e2, keeping the f-pawn free to advance.',
        },
        {
          san: 'd5',
          why: 'Strike in the centre: White\'s pieces aren\'t ready to fight for d5.',
          arrows: ['d5c4:r'],
        },
      ],
      plan:
        'After cxd5 Nxd5, develop with …Be6 and …Be7. If White plays d4 before taking, …dxc4 wins time. Stockfish about −0.3: you are a shade better.',
    },
    {
      id: 'en-3e3-g3',
      name: '3.e3 Nc6 4.g3 d5 5.cxd5 Nxd5 6.Bg2 Ndb4',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White fianchettoes after e3. Hit c4 at once with …d5; after cxd5 Nxd5 and Bg2, …Ndb4 heads for d3 with check.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'e3', 'Nc6',
        {
          san: 'g3',
          why: 'White fianchettoes and keeps the king\'s knight flexible.',
          arrows: ['f1g2:b'],
        },
        {
          san: 'd5',
          why: 'Strike at once, before the bishop reaches g2 to press on d5.',
          arrows: ['d5c4:r'],
          detail: 'If White plays Bg2 before taking, …dxc4 wins a pawn.',
        },
        {
          san: 'cxd5',
          why: 'White takes on d5 first.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight, which is strong on d5.',
        },
        {
          san: 'Bg2',
          why: 'White develops the bishop and hits your d5 knight.',
          arrows: ['g2d5:r'],
        },
        {
          san: 'Ndb4',
          why: 'Jump to b4, aiming at d3: with the f1 bishop gone, nothing covers that square.',
          arrows: ['b4d3:r'],
        },
      ],
      plan:
        '…Nd3+ comes next, and the king has to move. Against Be4, …f5 kicks the bishop first. If White plays Nge2 instead of Bg2, …Ndb4 is just as strong. Stockfish about −2.9: Black winning.',
    },
    {
      id: 'en-3d4',
      name: '3.d4 exd4 4.Qxd4 Nc6 5.Qd1 Bb4',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White opens the centre with d4. Take, chase the queen with …Nc6, then pin the c3 knight.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'd4',
          why: 'White opens the centre with the queen\'s pawn.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take: the queen has to recapture, and you can chase it.',
          avoid: [
            {
              san: 'e4',
              why: '3…e4? 4.Bg5 pins your knight, and the e4 pawn becomes a target (Stockfish about +0.9).',
            },
          ],
        },
        {
          san: 'Qxd4',
          why: 'White takes back with the queen.',
        },
        {
          san: 'Nc6',
          why: 'Develop with gain of time on the queen.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Qd1',
          why: 'The queen goes home, out of harm\'s way.',
        },
        {
          san: 'Bb4',
          why: 'Develop and pin the c3 knight: the d-pawn has left d2.',
          arrows: ['b4c3:r', 'c3e1:y'],
          avoid: [
            {
              san: 'd5',
              why: '5…d5? 6.cxd5 wins a pawn: 6…Nxd5?? 7.Nxd5 loses a piece, as the queen on d1 guards d5 (Stockfish about +1.3).',
            },
          ],
        },
      ],
      plan: 'Castle and play …Re8, with …d6 or …Ne4 to follow. If a3 or e3 lets you, take on c3 to double White\'s pawns. Stockfish about 0.0: level.',
    },
    {
      id: 'en-3a3',
      name: '3.a3 Nc6',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White rules out …Bb4. Develop with …Nc6; after Nf3 it is the Korchnoi Line, where …d5 comes next.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'a3',
          why: 'White stops …Bb4 before choosing a set-up.',
          arrows: ['a3b4'],
        },
        {
          san: 'Nc6',
          why: 'Develop and guard e5: after Nf3 you reach the Four Knights with 4.a3.',
          arrows: ['c6e5'],
        },
      ],
      plan: 'Against Nf3, e3 or d3, …d5 takes the centre, as in the Korchnoi Line. Against e4, …Bc5 aims at f2; if b4 chases it, go to d4, not b6, where c5 would trap it. Stockfish about 0.0: level.',
    },
    {
      id: 'en-3b3',
      name: '3.b3 Nc6',
      group: '2.Nc3 Nf6: other third moves',
      story: 'White prepares Bb2 against e5. Guard the pawn with …Nc6 first, then strike with …d5.',
      moves: [
        'c4', 'e5', 'Nc3', 'Nf6',
        {
          san: 'b3',
          why: 'White prepares Bb2 to aim at e5.',
          arrows: ['c1b2:b'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5 before the bishop arrives on b2.',
          arrows: ['c6e5'],
        },
      ],
      plan:
        'Play …d5 next. After cxd5 Nxd5, …Nxc3 and …Bd6 give you easy development and a strong e5 pawn. Stockfish about −0.3: you are a shade better.',
    },

    // ─────────────────────────────── 2.g3: the Reversed Dragon
    {
      id: 'en-rd-main',
      name: '2.g3 Nf6 3.Bg2 d5: 7.O-O Be7',
      group: '2.g3 — the Reversed Dragon',
      story:
        'Against the early fianchetto, take the centre with …d5. After cxd5 Nxd5 Nc3, drop the knight back to b6, guard e5 with …Nc6, and get ready to castle with …Be7.',
      moves: [
        'c4', 'e5',
        {
          san: 'g3',
          why: 'White fianchettoes first and keeps the knights at home.',
          arrows: ['f1g2:b'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight, ready for …d5.',
          arrows: ['f6d5'],
        },
        {
          san: 'Bg2',
          why: 'The bishop goes to g2 and aims down the long diagonal.',
          arrows: ['g2b7:y'],
        },
        {
          san: 'd5',
          why: 'Take the centre at once: this is the Reversed Dragon.',
          arrows: ['d5c4:r'],
          detail:
            '3…c6, preparing …d5, is about as good. 3…d5 is more direct: after cxd5 Nxd5 your knight is active and your pieces come out easily.',
        },
        {
          san: 'cxd5',
          why: 'White captures on d5.',
        },
        {
          san: 'Nxd5',
          why: 'Take back with the knight.',
        },
        {
          san: 'Nc3',
          why: 'White hits the d5 knight with a knight and the g2 bishop.',
          arrows: ['c3d5:r', 'g2d5:r'],
        },
        {
          san: 'Nb6',
          why: 'Drop the knight back to b6, out of the bishop\'s line: from there it covers c4 and d5.',
          arrows: ['b6c4', 'b6d5'],
        },
        {
          san: 'Nf3',
          why: 'White develops and attacks e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Defend e5 with the knight.',
          arrows: ['c6e5'],
          avoid: [
            {
              san: 'Bc5',
              why: '6…Bc5? 7.Nxe5 Bxf2+ 8.Kxf2 Qd4+ 9.e3 Qxe5 10.d4, and White\'s centre comes with gain of time (Stockfish about +1.3).',
            },
            {
              san: 'f6',
              why: '6…f6?! 7.d4 opens the centre while your king is still on e8 (Stockfish about +1.1).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'Be7',
          why: 'Develop the bishop and get ready to castle.',
          avoid: [
            {
              san: 'f6',
              why: '7…f6? 8.d4 strikes while your king is still in the middle (Stockfish about +1.1).',
            },
          ],
        },
      ],
      plan:
        'Castle next, then …Be6, …f6 or …f5, and …Qd7. White plays on the queenside with a3, b4 and Rb1, or with d3 and Be3. Stockfish about +0.15: level.',
    },
    {
      id: 'en-rd-7d3',
      name: '2.g3 Nf6 3.Bg2 d5: 7.d3 Be7',
      group: '2.g3 — the Reversed Dragon',
      story: 'White plays d3 before castling. Develop with …Be7 and castle: the plan is the same.',
      moves: [
        'c4', 'e5', 'g3', 'Nf6', 'Bg2', 'd5', 'cxd5', 'Nxd5', 'Nc3', 'Nb6', 'Nf3', 'Nc6',
        {
          san: 'd3',
          why: 'White opens the c1 bishop before castling.',
          arrows: ['c1e3:b'],
        },
        {
          san: 'Be7',
          why: 'Develop the bishop; castling comes next, whatever White does.',
        },
      ],
      plan: 'After O-O you reach the main line with d3: castle, then …Be6 and …f5 or …f6. Stockfish about +0.1: level.',
    },
    {
      id: 'en-rd-6d3',
      name: '2.g3 Nf6 3.Bg2 d5: 6.d3 Nc6',
      group: '2.g3 — the Reversed Dragon',
      story: 'White plays d3 before Nf3. Develop with …Nc6; Nf3 next brings back the main line.',
      moves: [
        'c4', 'e5', 'g3', 'Nf6', 'Bg2', 'd5', 'cxd5', 'Nxd5', 'Nc3', 'Nb6',
        {
          san: 'd3',
          why: 'White plays d3 first, covering c4 and e4.',
        },
        {
          san: 'Nc6',
          why: 'Develop and guard e5; Nf3 next leads back to the main line.',
          arrows: ['c6e5'],
        },
      ],
      plan: 'After Nf3, play …Be7 and castle as in the main line. Stockfish about +0.1: level.',
    },
    {
      id: 'en-rd-6e3',
      name: '2.g3 Nf6 3.Bg2 d5: 6.e3 Nc6',
      group: '2.g3 — the Reversed Dragon',
      story: 'White plays e3, aiming for Nge2 and maybe d4. Develop with …Nc6 and keep an eye on d4.',
      moves: [
        'c4', 'e5', 'g3', 'Nf6', 'Bg2', 'd5', 'cxd5', 'Nxd5', 'Nc3', 'Nb6',
        {
          san: 'e3',
          why: 'White takes d4 away from your pieces and gets ready for Nge2.',
          arrows: ['e3d4'],
        },
        {
          san: 'Nc6',
          why: 'Develop and keep watch on d4.',
          arrows: ['c6d4'],
        },
      ],
      plan: 'White usually plays Nge2. Develop with …Bd6 and castle, then …a5 and …f6 to hold e5. Stockfish about −0.1: level.',
    },
    {
      id: 'en-rd-5nf3',
      name: '2.g3 Nf6 3.Bg2 d5: 5.Nf3 Nc6 6.O-O Nb6',
      group: '2.g3 — the Reversed Dragon',
      story: 'White develops the king\'s knight before Nc3. Guard e5 with …Nc6, and after castling drop the knight back to b6.',
      moves: [
        'c4', 'e5', 'g3', 'Nf6', 'Bg2', 'd5', 'cxd5', 'Nxd5',
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight first and attacks e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Defend e5.',
          arrows: ['c6e5'],
          avoid: [
            {
              san: 'e4',
              why: '5…e4? 6.Qa4+ and Qxe4 picks up the pawn (Stockfish about +2.1).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles before deciding on Nc3.',
        },
        {
          san: 'Nb6',
          why: 'Drop the knight back before Nc3 or Qb3 hits it.',
          arrows: ['b6c4'],
        },
      ],
      plan:
        'After Nc3 you are in the main line: …Be7 and castle. Against b3 and Bb2, …Be7, …O-O and …f6 hold e5. Stockfish about +0.1: level.',
    },
    {
      id: 'en-rd-5qb3',
      name: '2.g3 Nf6 3.Bg2 d5: 5.Qb3 Nb6',
      group: '2.g3 — the Reversed Dragon',
      story: 'The queen hits the d5 knight. Drop it back to b6, where it is safe.',
      moves: [
        'c4', 'e5', 'g3', 'Nf6', 'Bg2', 'd5', 'cxd5', 'Nxd5',
        {
          san: 'Qb3',
          why: 'The queen attacks the d5 knight and eyes b7.',
          arrows: ['b3d5:r', 'b3b7:y'],
        },
        {
          san: 'Nb6',
          why: 'Retreat the knight: on b6 it is safe and covers c4 and d5.',
          arrows: ['b6c4', 'b6d5'],
          avoid: [
            {
              san: 'Nc6',
              why: '5…Nc6?? leaves the d5 knight attacked twice and guarded once: 6.Bxd5 or 6.Qxd5 wins it (Stockfish about +6).',
            },
            {
              san: 'Be6',
              why: '5…Be6? 6.Qxb7 takes a pawn and attacks your rook (Stockfish about +1.2).',
            },
          ],
        },
      ],
      plan: 'Play …Nc6, …Be7 and castle. If Qb5+, block with …N8d7. Stockfish about 0.0: level.',
    },
    {
      id: 'en-rd-4nc3',
      name: '2.g3 Nf6 3.Bg2 d5 4.Nc3 d4',
      group: '2.g3 — the Reversed Dragon',
      story: 'White keeps the tension with Nc3. Push …d4: the knight is kicked and has no good square.',
      moves: [
        'c4', 'e5', 'g3', 'Nf6', 'Bg2', 'd5',
        {
          san: 'Nc3',
          why: 'White adds pressure on d5 instead of taking.',
          arrows: ['c3d5:r'],
        },
        {
          san: 'd4',
          why: 'Gain space and kick the c3 knight.',
          arrows: ['d4c3:r'],
        },
      ],
      plan:
        'If the knight goes to e4, swap it with …Nxe4; on a4 or b1 it is out of play. Then …Nc6, …Be7 and castle: the d4 pawn cramps White. Stockfish about −0.9: Black clearly better.',
    },
    {
      id: 'en-rd-3nc3',
      name: '2.g3 Nf6 3.Nc3 Bb4',
      group: '2.g3 — the Reversed Dragon',
      story: 'White plays Nc3 before Bg2. That is 2.Nc3 Nf6 3.g3, so put the bishop on b4.',
      moves: [
        'c4', 'e5', 'g3', 'Nf6',
        {
          san: 'Nc3',
          why: 'White develops the queen\'s knight first: the same position as 2.Nc3 Nf6 3.g3.',
        },
        'Bb4',
      ],
      plan: 'This is the Smyslov System, 2.Nc3 Nf6 3.g3 Bb4: castle, then …c6 and …d5, or …Bxc3 when a3 asks the bishop.',
    },

    // ─────────────────────────────── Second-move sidelines
    {
      id: 'en-2e3-nc3',
      name: '2.e3 Nf6 3.Nc3 Nc6',
      group: 'Other second moves',
      story: 'White plays e3 first. Develop with …Nf6; after Nc3, …Nc6 reaches 2.Nc3 Nf6 3.e3 Nc6.',
      moves: [
        'c4', 'e5',
        {
          san: 'e3',
          why: 'White supports a later d4 and opens the f1 bishop.',
          arrows: ['e3d4'],
        },
        {
          san: 'Nf6',
          why: 'Develop: …Nc6 and …Bb4, or …d5, can follow.',
          arrows: ['f6d5'],
        },
        {
          san: 'Nc3',
          why: 'The queen\'s knight comes out: this is 2.Nc3 Nf6 3.e3.',
        },
        'Nc6',
      ],
      plan: 'You are in 2.Nc3 Nf6 3.e3 Nc6: …exd4 against d4, …Bb4 against Nf3, and …d5 against a3, Nge2 or g3.',
    },
    {
      id: 'en-2e3-d4',
      name: '2.e3 Nf6 3.d4 exd4 4.exd4 d5',
      group: 'Other second moves',
      story: 'White hits e5 with d4. Take, then strike at c4 with …d5.',
      moves: [
        'c4', 'e5', 'e3', 'Nf6',
        {
          san: 'd4',
          why: 'White hits e5 straight away.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take: if the queen recaptures, …Nc6 gains time on it, so White usually takes back with the e-pawn.',
        },
        {
          san: 'exd4',
          why: 'White recaptures with the e-pawn, and the e-file is now open.',
        },
        {
          san: 'd5',
          why: 'Hit c4 and stake your claim in the centre.',
          arrows: ['d5c4:r'],
        },
      ],
      plan:
        'Play …Bb4 (with check if the knight isn\'t on c3 yet) and castle, and take on c4 once the f1 bishop has moved, so it has to move twice. Stockfish about −0.1: level.',
    },
    {
      id: 'en-2e3-a3',
      name: '2.e3 Nf6 3.a3 d5 4.cxd5 Nxd5',
      group: 'Other second moves',
      story: 'White plays a3 to prepare b4. Take the centre with …d5 and recapture with the knight.',
      moves: [
        'c4', 'e5', 'e3', 'Nf6',
        {
          san: 'a3',
          why: 'White rules out …Bb4 and prepares b4.',
          arrows: ['b2b4:b'],
        },
        {
          san: 'd5',
          why: 'Grab the centre while White spends time on the queenside.',
          arrows: ['d5c4:r'],
        },
        {
          san: 'cxd5',
          why: 'White exchanges on d5.',
        },
        {
          san: 'Nxd5',
          why: 'Take back with the knight: you have more of the centre.',
        },
      ],
      plan: 'Develop with …Bd6 and castle, then …Nc6 or …Nb6. If b4, …a5 or …Bd6. Stockfish about −0.1: level.',
    },
    {
      id: 'en-2e4-nc3',
      name: '2.e4 Bc5 3.Nc3 Nc6 4.d3 d6',
      group: 'Other second moves',
      story: 'The Whale: White locks d5 with pawns on c4 and e4, but leaves a hole on d4. Aim your pieces at it.',
      moves: [
        'c4', 'e5',
        {
          san: 'e4',
          why: 'The Whale: White clamps d5 with pawns on c4 and e4.',
          arrows: ['c4d5', 'e4d5'],
        },
        {
          san: 'Bc5',
          why: 'Develop the bishop to c5, aimed at f2 and the d4 hole.',
          arrows: ['c5f2', 'c5d4'],
        },
        {
          san: 'Nc3',
          why: 'White develops the knight.',
        },
        {
          san: 'Nc6',
          why: 'Develop and eye d4, a square White\'s pawns can no longer cover.',
          arrows: ['c6d4'],
        },
        {
          san: 'd3',
          why: 'White shores up e4 with a pawn.',
        },
        {
          san: 'd6',
          why: 'Guard e5 with a pawn and open the c8 bishop; …Nge7 comes next.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Play …Nge7 and castle, then …Nd4 or …f5. Against Be3, …Nd4 at once. Stockfish about −0.4: Black slightly better.',
    },
    {
      id: 'en-2e4-nc3-nf3',
      name: '2.e4 Bc5 3.Nc3 Nc6 4.Nf3 d6',
      group: 'Other second moves',
      story: 'White develops the king\'s knight, which hits e5. Guard the pawn with …d6 before you bring out the g8 knight.',
      moves: [
        'c4', 'e5', 'e4', 'Bc5', 'Nc3', 'Nc6',
        {
          san: 'Nf3',
          why: 'White develops the king\'s knight, which hits e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'd6',
          why: 'Guard e5 with a pawn before anything else.',
          arrows: ['d6e5'],
          avoid: [
            {
              san: 'Nge7',
              why: '4…Nge7? 5.Nxe5: after …Nxe5, d4 forks your bishop and knight, so White keeps the pawn (Stockfish about +0.7).',
            },
            {
              san: 'Nf6',
              why: '4…Nf6?! 5.Nxe5 Nxe5 6.d4: the fork wins the piece back, and White comes out better (Stockfish about +0.3).',
            },
          ],
        },
      ],
      plan: 'Play …Nge7, castle, then …Nd4 or …f5, as against 4.d3. Stockfish about −0.35: Black slightly better.',
    },
    {
      id: 'en-2e4-d3',
      name: '2.e4 Bc5 3.d3 Nc6 4.Nf3 d6',
      group: 'Other second moves',
      story: 'White guards e4 with d3. Develop with …Nc6 and head for the d4 hole; against Nf3, …d6 holds e5.',
      moves: [
        'c4', 'e5', 'e4', 'Bc5',
        {
          san: 'd3',
          why: 'White props up e4 with the d-pawn and frees the c1 bishop.',
        },
        {
          san: 'Nc6',
          why: 'Develop the knight, ready to jump into d4.',
          arrows: ['c6d4'],
        },
        {
          san: 'Nf3',
          why: 'White develops the knight and attacks e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'd6',
          why: 'Back up e5 with the d-pawn, ready for …Nge7.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Play …Nge7 and castle, then …f5 or …Nd4. After Nc3, the plans are the same as in the 3.Nc3 lines. Stockfish about −0.2: level.',
    },
    {
      id: 'en-2e4-nf3',
      name: '2.e4 Bc5 3.Nf3 Nc6 4.Nc3 d6',
      group: 'Other second moves',
      story: 'White hits e5 with Nf3. Guard it with …Nc6; after Nc3, …d6 reaches 3.Nc3 Nc6 4.Nf3 d6.',
      moves: [
        'c4', 'e5', 'e4', 'Bc5',
        {
          san: 'Nf3',
          why: 'White develops and hits e5.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Cover e5 with the queen\'s knight.',
          arrows: ['c6e5'],
        },
        {
          san: 'Nc3',
          why: 'White brings out the queen\'s knight: the same position as 3.Nc3 Nc6 4.Nf3.',
        },
        'd6',
      ],
      plan: 'The same position as 3.Nc3 Nc6 4.Nf3 d6: …Nge7, castle, then …Nd4 or …f5.',
    },
    {
      id: 'en-2d3',
      name: '2.d3 Nf6',
      group: 'Other second moves',
      story: 'White plays a quiet d3. Develop with …Nf6: after Nc3 it is 2.Nc3 Nf6 3.d3.',
      moves: [
        'c4', 'e5',
        {
          san: 'd3',
          why: 'A quiet move: White guards e4 and opens the c1 bishop.',
        },
        {
          san: 'Nf6',
          why: 'Develop the knight: after Nc3 you reach 2.Nc3 Nf6 3.d3.',
          arrows: ['f6e4'],
        },
      ],
      plan:
        'After Nc3, play …Bb4 as in 2.Nc3 Nf6 3.d3. Against Nf3, guard e5 with …Nc6 first; against g3, play …d5 at once. Stockfish about +0.15: level.',
    },
    {
      id: 'en-2nf3',
      name: '2.Nf3 Nc6 3.Nc3 Nf6',
      group: 'Other second moves',
      story: 'White attacks e5 at once. Guard it with …Nc6, and after Nc3, …Nf6 gives the Four Knights English.',
      moves: [
        'c4', 'e5',
        {
          san: 'Nf3',
          why: 'The Nimzowitsch Variation: White attacks e5 at once.',
          arrows: ['f3e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5 with the knight: after Nc3 and …Nf6 it is the Four Knights.',
          arrows: ['c6e5'],
          detail:
            '2…e4 is Stockfish\'s choice by about a fifth of a pawn, but after 3.Nd4 the e4 pawn needs care. …Nc6 heads for the Four Knights you already know.',
          avoid: [
            {
              san: 'd5',
              why: '2…d5? 3.Nxe5: nothing guards e5, and White is simply a pawn up (Stockfish about +0.8).',
            },
          ],
        },
        {
          san: 'Nc3',
          why: 'White develops the other knight: the Three Knights System.',
        },
        {
          san: 'Nf6',
          why: 'Develop the last knight: this is the Four Knights English.',
          arrows: ['f6e4'],
        },
      ],
      plan: 'You are in the Four Knights English: …Bb4 against g3, e3 and d3, and …exd4 with …Bb4 against d4.',
    },
    {
      id: 'en-2d4',
      name: '2.d4 exd4 3.Qxd4 Nc6 4.Qd1 Nf6',
      group: 'Other second moves',
      story: 'White opens the centre with d4. Take, chase the queen with …Nc6, and develop with …Nf6.',
      moves: [
        'c4', 'e5',
        {
          san: 'd4',
          why: 'White hits e5 with the d-pawn.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take the pawn: the queen has to recapture, and you gain time on it.',
        },
        {
          san: 'Qxd4',
          why: 'White recaptures with the queen.',
        },
        {
          san: 'Nc6',
          why: 'Hit the queen while developing.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Qd1',
          why: 'The queen retreats to safety.',
        },
        {
          san: 'Nf6',
          why: 'Develop: after Nc3, …Bb4 gives the same position as 2.Nc3 Nf6 3.d4.',
          arrows: ['f8b4:b'],
        },
      ],
      plan:
        'After Nc3, play …Bb4 and castle, as in 2.Nc3 Nf6 3.d4 exd4 4.Qxd4 Nc6 5.Qd1 Bb4. Against Nf3, …d5 frees your game. Stockfish about 0.0: level.',
    },
    {
      id: 'en-2b3',
      name: '2.b3 Nf6 3.Bb2 Nc6',
      group: 'Other second moves',
      story: 'White prepares Bb2 against e5. Develop with …Nf6 and guard the pawn with …Nc6.',
      moves: [
        'c4', 'e5',
        {
          san: 'b3',
          why: 'White prepares Bb2 to put pressure on e5.',
          arrows: ['c1b2:b'],
        },
        {
          san: 'Nf6',
          why: 'Develop and cover d5 and e4.',
          arrows: ['f6d5', 'f6e4'],
          detail: '2…Ne7, heading for …d5, is Stockfish\'s choice by about a fifth of a pawn; …Nf6 and …Nc6 is the natural set-up.',
        },
        {
          san: 'Bb2',
          why: 'The bishop aims at e5 down the long diagonal.',
          arrows: ['b2e5:r'],
        },
        {
          san: 'Nc6',
          why: 'Guard e5 with the knight.',
          arrows: ['c6e5'],
        },
      ],
      plan: 'Play …d5 next, or …e4 if White\'s knight comes to f3. Stockfish about 0.0: level.',
    },
    {
      id: 'en-2a3',
      name: '2.a3 Nf6',
      group: 'Other second moves',
      story: 'White prepares b4. Develop with …Nf6 and take the centre with …d5.',
      moves: [
        'c4', 'e5',
        {
          san: 'a3',
          why: 'White prepares b4 to gain space on the queenside.',
          arrows: ['b2b4:b'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight; …d5 can follow.',
          arrows: ['f6d5'],
        },
      ],
      plan:
        'Against Nc3, …Nc6 reaches 2.Nc3 Nf6 3.a3 Nc6. Against b4, e3 or d3, …d5 takes the centre. Stockfish about +0.1: level.',
    },
  ],
};
