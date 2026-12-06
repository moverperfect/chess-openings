import type { Repertoire } from './types';
import { spanishMeta } from './white.meta';
import { whiteTrunk } from './trunks';
import { steinitzA6, steinitzA6Plan, steinitzBd7, steinitzBd7Plan, steinitzExd4, steinitzExd4Plan } from './steinitz';

export const spanishRepertoire: Repertoire = {
  ...spanishMeta,
  intro:
    'You develop all your pieces toward the centre, castle quickly, and put pressure on e5 with Bb5. ' +
    'Nothing here needs memorising move-by-move if you remember the reasons: every move either develops, ' +
    'guards the centre, or pressures e5.',
  principles: [
    {
      title: 'Knights first, then bishops',
      body: 'Nf3 and Nc3 go out before the bishops because their best squares are obvious. Bishops wait until you know which diagonal matters.',
    },
    {
      title: 'e4 must always be guarded',
      body: 'Nc3 guards it early; d3 or Re1 guard it later. Many of Black\'s tricks (…Nxe4, the fork trick) only work when e4 is loose.',
    },
    {
      title: 'Pressure e5 through c6',
      body: 'The knight on c6 is e5\'s only defender. Bb5 attacks that defender, so Bxc6 followed by Nxe5 is a threat that keeps returning.',
    },
    {
      title: 'Castle early, then Re1',
      body: 'O-O comes before any fighting. The rook on e1 then backs up e4 and gets ready for the e-file to open.',
    },
    {
      title: 'Doubled c-pawns are fine',
      body: 'If Black plays …Bxc3, recapture bxc3. You get the bishop pair, an open b-file and a c3 pawn that supports d4.',
    },
    {
      title: 'Pin f6 with Bg5',
      body: 'Once d3 opens the c1 bishop, Bg5 pins Black\'s best kingside defender. Bxf6 …gxf6 wrecks Black\'s king cover.',
    },
  ],
  lines: [
    // ─────────────────────────────── 4...Bb4 Symmetrical
    {
      id: 'w-sym-metger',
      name: 'Symmetrical: Metger Unpin',
      group: '4…Bb4 — Symmetrical',
      story:
        'Black copies you. You castle, play d3 and pin with Bg5. Black gives up the bishop for your c3 knight and unpins with …Qe7 and …Nd8–e6. You open the centre with d4 and keep both bishops.',
      moves: [
        ...spanishMeta.trunk,
        {
          san: 'Bb5',
          why: 'The Spanish Four Knights: attack the c6 knight, which is e5\'s only defender.',
          arrows: ['b5c6', 'c6e5:y'],
          detail:
            'Bxc6 followed by Nxe5 isn\'t a real threat yet, because Black can win the pawn back with …Nxe4 or …Qd4 tricks. Still, the pressure on e5 stays for the whole game, and Bb5 clears f1 so you can castle.',
        },
        {
          san: 'Bb4',
          why: 'Black mirrors you, eyeing your c3 knight, which is e4\'s defender.',
          arrows: ['b4c3', 'c3e4:y'],
        },
        {
          san: 'O-O',
          why: 'King safety first. e4 is only indirectly defended, but that\'s fine: grabbing it opens the e-file toward Black\'s own king.',
          detail:
            'If 5…Bxc3, recapture 6.bxc3. Then if …Nxe4, Bxc6 and Qe2 win the e5 pawn back with the better game (Stockfish about +0.9). So don\'t panic about e4 here.',
          arrows: ['f1e1:b'],
        },
        {
          san: 'O-O',
          why: 'Black castles too, keeping the symmetry.',
        },
        {
          san: 'd3',
          why: 'Guard e4 with a pawn for good and open the c1 bishop\'s path to g5.',
          arrows: ['d3e4', 'c1g5:b'],
        },
        {
          san: 'd6',
          why: 'Black does the same: guards e5 and frees the c8 bishop.',
          arrows: ['d6e5', 'c8g4:b'],
        },
        {
          san: 'Bg5',
          why: 'Pin the f6 knight to the queen. This is the key move of the Symmetrical line.',
          arrows: ['g5f6:r', 'f6d8:r', 'c3d5:b'],
          detail:
            'The f6 knight is Black\'s best kingside defender. Now Nd5 hits it a second time, and Bxf6 …gxf6 would leave Black\'s king exposed.',
        },
        {
          san: 'Bxc3',
          why: 'Black gives up the bishop to stop Nd5 and double your pawns.',
        },
        {
          san: 'bxc3',
          why: 'Capture toward the centre: you get the bishop pair and an open b-file, and c3 backs up a later d4.',
          arrows: ['c3d4', 'b1b8:b'],
          detail: 'The doubled c-pawns look ugly, but they control d4 and b4. With both bishops, you want the position to open up.',
        },
        {
          san: 'Qe7',
          why: 'The Metger Unpin: the queen steps off the pin so …Nd8–e6 can kick your bishop.',
          arrows: ['c6d8:b', 'd8e6:b', 'e6g5:r'],
        },
        {
          san: 'Re1',
          why: 'Back up e4 and get ready for d4. You want the centre open for your bishops.',
          arrows: ['e1e4', 'd3d4:b'],
        },
        {
          san: 'Nd8',
          why: 'The knight heads for e6 to challenge your g5 bishop.',
          arrows: ['d8e6'],
        },
        {
          san: 'd4',
          why: 'Strike in the centre now. The bishop pair loves open lines and d4 gains space.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Ne6',
          why: 'Black attacks your g5 bishop.',
          arrows: ['e6g5:r'],
        },
        {
          san: 'Bc1',
          why: 'Retreat and keep the bishop pair. Don\'t trade a bishop for a knight you don\'t need to.',
          detail: 'From c1 the bishop can come back to a3 (after dxe5/d6 opens things) or support a later d5. The bishop pair is your long-term trump.',
          arrows: ['c1a3:b'],
        },
      ],
      plan:
        'Your trumps are the bishop pair and the c3–d4–e4 centre. Tuck the light bishop back with Bf1, then either gain queenside space (a4–a5) or open the centre with dxe5 at a good moment. Black wants …c5 and knight play on f4/g4. Keep pieces on the board: bishops get stronger as the position opens.',
    },
    {
      id: 'w-sym-ne7',
      name: 'Symmetrical: 7…Ne7',
      group: '4…Bb4 — Symmetrical',
      story:
        'Same start, but Black keeps the bishop and reroutes the c6 knight with …Ne7. You take on f6, wrecking Black\'s kingside pawns, and jump to f5 with the knight.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Bb4', 'O-O', 'O-O', 'd3', 'd6', 'Bg5',
        {
          san: 'Ne7',
          why: 'Black reroutes the knight toward g6 to help defend the kingside, but it leaves f6 without support.',
          arrows: ['e7g6:b'],
        },
        {
          san: 'Bxf6',
          why: 'Take now, while the only recapture is …gxf6, which ruins Black\'s king cover.',
          arrows: ['f6:r', 'e7:y'],
          detail: 'The knight on e7 now blocks the queen\'s path to f6, so Black has to recapture with the g-pawn.',
        },
        {
          san: 'gxf6',
          why: 'Forced. Black\'s king now has doubled f-pawns and an open g-file.',
        },
        {
          san: 'Nh4',
          why: 'Head for f5, the hole in front of Black\'s king.',
          arrows: ['h4f5', 'f5h6:r', 'f5e7:r'],
          detail: 'A knight on f5 can\'t be driven away by a pawn (the g-pawn is gone from g6 and the e-pawn from e6). From f5 it eyes h6, e7, d6 and g7.',
        },
      ],
      plan:
        'Aim at the king: knight to f5, then Qf3 or Qg4 and f4 to open the f-file. Black\'s doubled f-pawns give the king poor cover, but Black has the bishop pair, so Stockfish calls it level (0.00). The plan is easy to play; just don\'t overpress.',
    },

    {
      id: 'w-sym-d6',
      name: '4…Bb4 5.O-O d6? 6.Nd5!',
      group: '4…Bb4 — Symmetrical',
      story: 'Black plays …d6 before castling. Nd5 hits the b4 bishop, and after …Nxd5 exd5 both the c6 knight and b4 bishop are loose.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O',
        {
          san: 'd6',
          why: 'Black guards e5 but leaves the b4 bishop without support.',
          arrows: ['b4:y'],
        },
        {
          san: 'Nd5',
          why: 'Jump in, attacking the undefended b4 bishop and the f6 knight.',
          arrows: ['d5b4:r', 'd5f6:r'],
        },
        {
          san: 'Nxd5',
          why: 'Black swaps off your knight.',
        },
        {
          san: 'exd5',
          why: 'Recapture, and now the pawn hits the c6 knight while the b4 bishop is still loose.',
          arrows: ['d5c6:r', 'b4:y'],
        },
      ],
      plan: 'Black can\'t save everything: …a6 Ba4 b5 dxc6 bxa4 is the best try, and you come out on top (Stockfish about +2). Most other moves lose a piece. Collect the material and castle into a safe middlegame.',
    },
    {
      id: 'w-sym-bxc3',
      name: '4…Bb4 5.O-O Bxc3',
      group: '4…Bb4 — Symmetrical',
      story: 'Black takes on c3 straight away. Recapture with the b-pawn, then play Re1 and d4 exactly as in the Metger line.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O',
        {
          san: 'Bxc3',
          why: 'Black gives up the bishop at once to double your pawns.',
        },
        {
          san: 'bxc3',
          why: 'Capture toward the centre: bishop pair, open b-file, and c3 supports d4.',
          arrows: ['c3d4', 'b1b8:b'],
        },
      ],
      plan: 'Re1 and d4 next, the same plan as the Metger Unpin. If Black grabs e4 with …Nxe4, Bxc6 dxc6 and Qe2 wins the pawn back with the better game (Stockfish about +0.9).',
    },

    {
      id: 'w-sym-bxc3-6',
      name: 'Symmetrical: 6…Bxc3',
      group: '4…Bb4 — Symmetrical',
      story: 'Black takes on c3 before playing …d6. Recapture with the b-pawn, and after …d6 pin with Bg5: you are in the Metger position by another move order.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O', 'O-O', 'd3',
        {
          san: 'Bxc3',
          why: 'Black gives up the bishop for your knight a move earlier than usual.',
        },
        {
          san: 'bxc3',
          why: 'Take toward the centre: you get the bishop pair, and the c3 pawn can back up d4 later.',
          arrows: ['c3d4'],
        },
        {
          san: 'd6',
          why: 'Black guards e5 with a pawn.',
          arrows: ['d6e5'],
        },
        {
          san: 'Bg5',
          why: 'Pin the f6 knight, just as in the main Symmetrical line.',
          arrows: ['g5f6:r', 'f6d8:y'],
          detail: 'This is the position of the Metger Unpin after 8.bxc3, with Black to move. Black usually answers …Qe7 or …h6.',
        },
      ],
      plan: 'You have reached the Metger line. Against …Qe7, play Re1 and d4; against …h6, keep the pin with Bh4. Your long-term trump is the bishop pair, so open the centre when you can.',
    },
    {
      id: 'w-sym-metger-h6',
      name: 'Symmetrical: 8…h6',
      group: '4…Bb4 — Symmetrical',
      story: 'After …Bxc3 bxc3, Black asks the g5 bishop with …h6. Keep the pin with Bh4.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O', 'O-O', 'd3', 'd6', 'Bg5', 'Bxc3', 'bxc3',
        {
          san: 'h6',
          why: 'Black puts the question to your g5 bishop.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'Keep the pin: if the f6 knight moves, your bishop takes the queen.',
          arrows: ['h4f6:r', 'f6d8:y'],
          detail: 'Bxf6 Qxf6 hands Black an easy game, and Bc1 gives up the pin for nothing. Black has no bishop on b4 any more, so there is no Nd5 trick here.',
        },
      ],
      plan: 'Play Re1 and d4 to open the centre for your bishops; Black\'s usual plan is …Qe7 and …Nd8–e6. If Black lunges with …g5, don\'t retreat to g3: Nxg5! is stronger (Stockfish +0.7, against −0.1 for Bg3), because …hxg5 Bxg5 renews the pin and opens Black\'s king. Otherwise the game is level, with the bishop pair in hand.',
    },
    {
      id: 'w-sym-h6',
      name: 'Symmetrical: 7…h6? 8.Bxf6',
      group: '4…Bb4 — Symmetrical',
      story: 'Black kicks the bishop while the b4 bishop is still loose. Take on f6: after …Qxf6, Nd5 hits the queen and the b4 bishop, and Bxc6 removes its last guard.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O', 'O-O', 'd3', 'd6', 'Bg5',
        {
          san: 'h6',
          why: 'Black asks the bishop at once, but the b4 bishop is still loose.',
          arrows: ['h6g5:r', 'b4:y'],
        },
        {
          san: 'Bxf6',
          why: 'Take the knight: whichever way Black recaptures, Nd5 comes with force.',
          arrows: ['c3d5:b'],
          avoid: [
            {
              san: 'Bh4',
              why: 'It keeps the pin but lets Black off: after …Bxc3 bxc3 the game is level (Stockfish +0.3, against +2.1 for Bxf6).',
            },
          ],
        },
        {
          san: 'Qxf6',
          why: 'Black recaptures with the queen, keeping the kingside pawns whole.',
        },
        {
          san: 'Nd5',
          why: 'Hit the queen and the b4 bishop at once.',
          arrows: ['d5f6:r', 'd5b4:r'],
        },
        {
          san: 'Qd8',
          why: 'The queen steps back, but the b4 bishop still needs help.',
        },
        {
          san: 'Bxc6',
          why: 'Take off the c6 knight, the b4 bishop\'s only guard.',
          arrows: ['c6b4:y'],
        },
        {
          san: 'bxc6',
          why: 'Black recaptures.',
        },
        {
          san: 'Nxb4',
          why: 'Collect the bishop: you are a piece up.',
        },
      ],
      plan: 'Your two knights face a lone bishop: you are a clean piece up. Bring the b4 knight back to c3 or d5 and play c3 and d4. If Black recaptured …gxf6 instead, Nd5 and Nh4–f5 hit the broken kingside. Stockfish rates White winning (about +4).',
    },
    {
      id: 'w-sym-bg4',
      name: 'Symmetrical: 7…Bg4? 8.Bxf6',
      group: '4…Bb4 — Symmetrical',
      story: 'Black pins your knight in return. The same trick works: Bxf6, and after …Qxf6, Nd5 forks the queen and the b4 bishop.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O', 'O-O', 'd3', 'd6', 'Bg5',
        {
          san: 'Bg4',
          why: 'Black copies you and pins the f3 knight, but leaves the b4 bishop loose.',
          arrows: ['g4f3:r', 'b4:y'],
        },
        {
          san: 'Bxf6',
          why: 'Take first: …Qxf6 lets Nd5 fork the queen and the b4 bishop.',
          arrows: ['c3d5:b'],
          avoid: [
            {
              san: 'Nd5',
              why: 'The club favourite, but …Nd4 counter-attacks your b5 bishop and the pinned f3 knight, so Nxb4 wins nothing (Stockfish +0.7, against +1.2 for Bxf6).',
            },
          ],
        },
        {
          san: 'Qxf6',
          why: 'Black recaptures with the queen.',
        },
        {
          san: 'Nd5',
          why: 'Fork the queen and the b4 bishop.',
          arrows: ['d5f6:r', 'd5b4:r'],
        },
      ],
      plan: 'After …Qd8, Bxc6 bxc6 and Nxb4 win the bishop, as in the 7…h6 line: Stockfish rates White winning (about +3.6). If Black recaptured …gxf6 instead, take on c6 and play h3: the doubled f-pawns leave Black\'s king weak.',
    },
    {
      id: 'w-sym-6h6',
      name: 'Symmetrical: 6…h6 7.Bxc6',
      group: '4…Bb4 — Symmetrical',
      story: 'Black spends a move on …h6 before guarding e5. Take on c6 and then on e5: with d3 played, e4 is safe and the pawn is yours.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O', 'O-O', 'd3',
        {
          san: 'h6',
          why: 'Black stops Bg5, but e5 is still guarded only by the c6 knight.',
          arrows: ['c6e5:y'],
        },
        {
          san: 'Bxc6',
          why: 'Remove e5\'s only defender: Nxe5 follows.',
          arrows: ['c6e5:y', 'f3e5:b'],
          detail: 'With your pawn on d3, e4 is safe, so Black has no …Nxe4 trick to win the pawn back. Black should have guarded e5 with …d6 instead of playing …h6.',
        },
      ],
      plan: 'Take on e5 next. After …dxc6 Nxe5 Bd6, Nc4 swaps off the d6 bishop and you keep a clean extra pawn. After …bxc6 Nxe5, Black gets …Bxc3 and …d5 for the pawn, but you stay better. Stockfish about +0.9.',
    },
    {
      id: 'w-sym-d6-bc5',
      name: '4…Bb4 5.O-O d6 6.Nd5 Bc5',
      group: '4…Bb4 — Symmetrical',
      story: 'Black saves the bishop on c5. Open the centre with d4, and after …exd4, b4 drives the bishop away from d4\'s defence. Then Bg5 piles up on the pinned f6 knight.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O', 'd6', 'Nd5',
        {
          san: 'Bc5',
          why: 'Black keeps the bishop, moving it to c5.',
        },
        {
          san: 'd4',
          why: 'Open the centre while Black\'s king is still in the middle.',
          arrows: ['d4e5:r', 'd4c5:r'],
        },
        {
          san: 'exd4',
          why: 'Black takes, and the c5 bishop now guards the d4 pawn.',
          arrows: ['c5d4'],
        },
        {
          san: 'b4',
          why: 'Kick the bishop off the c5–d4 diagonal: if it takes on b4, Nxb4 wins it back with interest.',
          arrows: ['b4c5:r'],
          avoid: [
            {
              san: 'Bg5',
              why: 'The club favourite, but it lets Black break the pin with …a6 and …b5 while the c5 bishop still guards d4 (Stockfish +1.5, against +2.0 for b4).',
            },
          ],
        },
        {
          san: 'Bb6',
          why: 'Black keeps the bishop on the diagonal toward f2.',
        },
        {
          san: 'Bg5',
          why: 'Pin the f6 knight: it is attacked twice and Black\'s king is still in the centre.',
          arrows: ['g5f6:r', 'd5f6:r'],
        },
        {
          san: 'Bd7',
          why: 'Black breaks the pin on the c6 knight.',
          arrows: ['d7c6'],
        },
        {
          san: 'Re1',
          why: 'Bring the rook to e1, behind the e-pawn, ready for the centre to open.',
          arrows: ['e1e4', 'e8:y'],
        },
      ],
      plan: 'You are a pawn down for the moment, but Black\'s king has no safe home. Qd2, then Bxf6 gxf6 and Qh6 against the broken kingside if Black castles. Stockfish about +5.',
    },
    {
      id: 'w-sym-d6-ba5',
      name: '4…Bb4 5.O-O d6 6.Nd5 Ba5',
      group: '4…Bb4 — Symmetrical',
      story: 'Black keeps the bishop on the a5–e1 diagonal. Strike with d4: Black\'s king is in the centre and the a5 bishop is out of play.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bb4', 'O-O', 'd6', 'Nd5',
        {
          san: 'Ba5',
          why: 'Black keeps the bishop, out of reach on a5.',
        },
        {
          san: 'd4',
          why: 'Open the centre while the a5 bishop is far from the action.',
          arrows: ['d4e5:r'],
        },
      ],
      plan: 'Against …exd4, recapture with the knight; against …O-O, Bg5 piles up on the f6 knight. Black\'s best is …a6: then take on e5 and keep the bishop with Ba4 and Bb3. Even then you are clearly better (Stockfish about +1.9).',
    },
    // ─────────────────────────────── 4...Nd4 Rubinstein
    {
      id: 'w-rub-exchange',
      name: 'Rubinstein: Exchange line',
      group: '4…Nd4 — Rubinstein',
      story:
        'Black sacrifices a tempo to hit your bishop. You swap knights, counterattack with e5, and after a burst of captures you trade queens into a level, safe ending with your king on e2.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5',
        {
          san: 'Nd4',
          why: 'The Rubinstein: the knight jumps forward, attacking your b5 bishop and f3 knight.',
          arrows: ['d4b5:r', 'd4f3:r'],
          detail: 'Black offers the e5 pawn in return for activity. This is Black\'s most testing reply to 4.Bb5.',
        },
        {
          san: 'Nxd4',
          why: 'Swap off the annoying knight. It leads to a simple, forcing line with little theory to learn.',
          avoid: [
            {
              san: 'Nxe5',
              why: 'Greedy. 5.Nxe5?! Qe7! hits the knight and e4. After 6.f4 Nxb5 7.Nxb5 d6 8.Nf3 Qxe4+ your king is stuck in the centre and Black has the better game (Stockfish about −0.4).',
            },
          ],
        },
        {
          san: 'exd4',
          why: 'Recapture. Now the d4 pawn attacks your c3 knight.',
          arrows: ['d4c3:r'],
        },
        {
          san: 'e5',
          why: 'Don\'t move the knight. Counterattack the f6 knight instead (an in-between move).',
          arrows: ['e5f6:r'],
          detail: 'Both sides now have a knight under attack. Material stays level after the captures.',
        },
        {
          san: 'dxc3',
          why: 'Black takes the knight, so both sides have a piece hanging.',
        },
        {
          san: 'exf6',
          why: 'Take back the piece. Material is level again.',
        },
        {
          san: 'Qxf6',
          why: 'Black recaptures, bringing the queen out and eyeing f2.',
          arrows: ['f6f2:r'],
        },
        {
          san: 'dxc3',
          why: 'Recapture with the d-pawn, which opens lines for your c1 bishop and queen.',
          arrows: ['c1g5:b', 'd1d8:b'],
        },
        {
          san: 'Qe5+',
          why: 'Check, asking how you want to block.',
        },
        {
          san: 'Qe2',
          why: 'Block with the queen and offer a trade. The ending is level but completely safe for you.',
          detail: 'Club players often block with 9.Be2 instead, which is also fine. Stockfish rates the ending 0.00: this line is about safety, not winning chances.',
        },
        {
          san: 'Qxe2+',
          why: 'Black trades queens.',
        },
        {
          san: 'Kxe2',
          why: 'Recapture with the king. With no queens around, the king is safe and useful in the centre.',
        },
      ],
      plan:
        'This is a queenless middlegame. Develop with Be3 or Bf4, Rhe1 and Rad1, and put your rooks on the open d- and e-files. Black\'s queenside is still undeveloped. Stockfish calls it dead level, so this is a safe, low-theory weapon, not a winning try.',
    },

    {
      id: 'w-rub-cxd2',
      name: 'Rubinstein: 7…cxd2+',
      group: '4…Nd4 — Rubinstein',
      story: 'Instead of recapturing on f6, Black grabs d2 with check. Take back with the bishop (not the queen!), and you have a big lead in development.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Nd4', 'Nxd4', 'exd4', 'e5', 'dxc3', 'exf6',
        {
          san: 'cxd2+',
          why: 'Black takes another pawn with check.',
        },
        {
          san: 'Bxd2',
          why: 'Recapture with the bishop, developing it toward c3 and Black\'s king.',
          arrows: ['d2c3:b', 'c3g7:b'],
          avoid: [
            {
              san: 'Qxd2',
              why: 'After Qxd2 Qxf6 the queen is misplaced and Black is better (Stockfish −0.8). Bxd2 is +2.0.',
            },
          ],
        },
      ],
      plan: 'After …Qxf6, castle, then Bc3 and Re1 hit the long diagonal and the e-file while Black\'s king is stuck in the centre. Stockfish rates White about +2.8.',
    },
    {
      id: 'w-rub-bc5',
      name: 'Rubinstein: 8…Bc5',
      group: '4…Nd4 — Rubinstein',
      story: 'Black skips the queen check and develops the bishop. Check on e2 first, covering f2 and offering a queen trade.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Nd4', 'Nxd4', 'exd4', 'e5', 'dxc3', 'exf6', 'Qxf6', 'dxc3',
        {
          san: 'Bc5',
          why: 'Black develops and eyes f2 instead of checking.',
          arrows: ['c5f2:r', 'f6f2:r'],
        },
        {
          san: 'Qe2+',
          why: 'Check first. It covers f2 and offers a queen trade.',
          arrows: ['e2f2'],
        },
      ],
      plan: 'After …Qe6 O-O, or a queen trade, the position is level and easy: castle, Be3 to trade Black\'s bishop, Rad1 on the open file.',
    },
    {
      id: 'w-rub-c6',
      name: 'Rubinstein: 8…c6',
      group: '4…Nd4 — Rubinstein',
      story: 'Black kicks your bishop with …c6. Drop it back to d3 and castle.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Nd4', 'Nxd4', 'exd4', 'e5', 'dxc3', 'exf6', 'Qxf6', 'dxc3',
        {
          san: 'c6',
          why: 'Black kicks the b5 bishop and prepares …d5.',
          arrows: ['c6b5:r'],
        },
        {
          san: 'Bd3',
          why: 'Retreat to a good diagonal and get ready to castle.',
          arrows: ['d3h7:b'],
        },
      ],
      plan: 'Castle, then Re1 and Be3. The position is level (Stockfish +0.2); your pieces come out a little faster.',
    },

    {
      id: 'w-rub-be7',
      name: 'Rubinstein: 8…Be7',
      group: '4…Nd4 — Rubinstein',
      story: 'After the burst of captures, Black develops the bishop instead of checking. Castle: your king is safe and your pieces come out first.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Nd4', 'Nxd4', 'exd4', 'e5', 'dxc3', 'exf6', 'Qxf6', 'dxc3',
        {
          san: 'Be7',
          why: 'Black develops the bishop and gets ready to castle.',
        },
        {
          san: 'O-O',
          why: 'Castle: nothing is under attack, so get your king safe first.',
        },
      ],
      plan: 'Be3, Bd3 and Re1, or Qe2 to offer a queen trade. Black will castle and play …d5 and …c6. The position is close to level (Stockfish +0.3), but your pieces come out faster.',
    },
    // ─────────────────────────────── 4...Bc5 Classical
    {
      id: 'w-classical-fork',
      name: 'Classical: the fork trick',
      group: '4…Bc5 — Classical',
      story:
        'Black puts the bishop on c5 and castles. You take e5 with the knight because d4 forks bishop and knight, then chase Black\'s pieces with f4, e5 and d5 to grab space.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5',
        {
          san: 'Bc5',
          why: 'Black develops the bishop to its most active square, eyeing f2.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'O-O',
          why: 'Castle first, so your king is safe before the fork trick opens up the centre.',
          arrows: ['c5f2:y'],
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
        {
          san: 'Nxe5',
          why: 'The fork trick: take e5 because d4 will fork the c5 bishop and e5 knight.',
          arrows: ['f3e5', 'd2d4:b'],
          detail: 'If …Nxe5, then d4 hits both pieces and you win the material back with a big centre. Remember the pattern: "knight takes, pawn forks".',
        },
        {
          san: 'Nxe5',
          why: 'Black takes the knight, walking into the fork.',
        },
        {
          san: 'd4',
          why: 'The fork: the pawn attacks both the c5 bishop and the e5 knight.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
        {
          san: 'Bd6',
          why: 'Black saves the bishop and defends e5 with it.',
          arrows: ['d6e5'],
        },
        {
          san: 'f4',
          why: 'Attack the e5 knight a second time and gain space. The pawns roll forward.',
          arrows: ['f4e5:r', 'd4e5:r'],
        },
        {
          san: 'Nc6',
          why: 'The knight retreats.',
        },
        {
          san: 'e5',
          why: 'Another fork: the pawn hits the d6 bishop and the f6 knight.',
          arrows: ['e5d6:r', 'e5f6:r'],
        },
        {
          san: 'Be7',
          why: 'Black saves the bishop, leaving the f6 knight to fend for itself.',
        },
        {
          san: 'd5',
          why: 'Kick the c6 knight before taking on f6, gaining even more space.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Nb4',
          why: 'The knight hops away.',
        },
        {
          san: 'exf6',
          why: 'Now collect the f6 knight. Material is level, and your pawns control the centre.',
        },
        {
          san: 'Bxf6',
          why: 'Black recaptures.',
        },
      ],
      plan:
        'You have more space and a d5 pawn that cramps Black. Play a3 to kick the b4 knight, then Ne4 to swap Black\'s good bishop and target the kingside. Black will try …Re8 and …c6 to undermine d5.',
    },

    {
      id: 'w-classical-d6',
      name: 'Classical: 5…d6',
      group: '4…Bc5 — Classical',
      story: 'Black guards e5 with …d6 instead of castling. The fork trick is off, so hit the centre with d4.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bc5', 'O-O',
        {
          san: 'd6',
          why: 'Black guards e5 with a pawn, so there\'s no fork trick now.',
        },
        {
          san: 'd4',
          why: 'Hit the centre, gaining time on the c5 bishop.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
      ],
      plan: 'After …exd4 Nxd4, Nf5 and Bg5 put pressure on Black\'s kingside, much like the Old Steinitz. If …Bb6, keep the tension with Bg5 or take on e5. Stockfish about +0.7.',
    },
    {
      id: 'w-classical-bxd4',
      name: 'Classical: 7…Bxd4',
      group: '4…Bc5 — Classical',
      story: 'After the fork, Black takes the d4 pawn with the bishop. Take back with the queen, and you win the knight on e5 back too.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bc5', 'O-O', 'O-O', 'Nxe5', 'Nxe5', 'd4',
        {
          san: 'Bxd4',
          why: 'Black gives the bishop for your d-pawn instead of retreating.',
        },
        {
          san: 'Qxd4',
          why: 'Recapture, and the queen now attacks the e5 knight too.',
          arrows: ['d4e5:r'],
        },
      ],
      plan: 'The knight must retreat (…Nc6), and you have the bishop pair with a strong centre. Qd1 or Qd3, Bd3 and f4 follow. Stockfish about +1.1.',
    },

    {
      id: 'w-classical-bxf2',
      name: 'Classical: 6…Bxf2+',
      group: '4…Bc5 — Classical',
      story: 'Black answers the fork trick by taking on f2 with check. Take with the rook, then d4 chases the e5 knight. Material is level, but Black\'s knights run out of squares and the king is short of defenders.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bc5', 'O-O', 'O-O', 'Nxe5',
        {
          san: 'Bxf2+',
          why: 'Black gives the bishop for a pawn to win your e5 knight back.',
          arrows: ['f2:r', 'c6e5:r'],
        },
        {
          san: 'Rxf2',
          why: 'Take with the rook: your king stays safe in the corner.',
          avoid: [
            {
              san: 'Kxf2',
              why: 'It walks the king into the open, and after …Nxe5 and …d5 your edge is much smaller (Stockfish +1.2, against +5.5 for Rxf2).',
            },
          ],
        },
        {
          san: 'Nxe5',
          why: 'Black takes your knight back.',
        },
        {
          san: 'd4',
          why: 'Kick the e5 knight with a pawn and take the centre.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Neg4',
          why: 'The knight jumps forward, eyeing the rook on f2.',
          arrows: ['g4f2:r'],
        },
        {
          san: 'Rf4',
          why: 'Move the rook with tempo: it attacks the g4 knight.',
          arrows: ['f4g4:r'],
        },
      ],
      plan: 'Material is level, but h3 drives the g4 knight to h6. Then move the rook off f4 (Rf3 or Rf2), so the c1 bishop can take on h6 and wreck Black\'s kingside; Bc4 and Qd2 bring more pieces to the king. Stockfish rates White winning (about +6). Against …Ng6 instead of …Neg4, Bg5 pins the f6 knight and e5 follows, opening lines at Black\'s king.',
    },
    {
      id: 'w-classical-neg4',
      name: 'Classical: 8…Neg4',
      group: '4…Bc5 — Classical',
      story: 'In the fork-trick line, Black jumps the knight to g4 instead of retreating to c6. Push e5 anyway: the d6 bishop has to move, and the knights are pushed back.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bc5', 'O-O', 'O-O', 'Nxe5', 'Nxe5', 'd4', 'Bd6', 'f4',
        {
          san: 'Neg4',
          why: 'The knight jumps forward instead of back, eyeing e3 and h2.',
          arrows: ['g4e3:r', 'g4h2:r'],
        },
        {
          san: 'e5',
          why: 'Hit the d6 bishop and keep gaining space.',
          arrows: ['e5d6:r', 'e5f6:y'],
          detail: 'The pawn hits the f6 knight as well, so after the bishop moves you can take on f6.',
        },
      ],
      plan: 'Against …Bb4, Qf3 guards the c3 knight and hits the g4 knight; against …Be7, push on with f5. Then take on f6 and drive the g4 knight back with h3. Your pawns take a lot of space, but Black\'s pieces are active, so best play stays close to level (Stockfish about +0.4).',
    },
    {
      id: 'w-classical-c6',
      name: 'Classical: 7…c6',
      group: '4…Bc5 — Classical',
      story: 'After the fork, Black kicks your bishop instead of saving the c5 bishop. Take the e5 knight: Black wins your bishop, but you win the f6 knight too.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bc5', 'O-O', 'O-O', 'Nxe5', 'Nxe5', 'd4',
        {
          san: 'c6',
          why: 'Black attacks your b5 bishop, hoping to win a piece back in the scramble.',
          arrows: ['c6b5:r'],
        },
        {
          san: 'dxe5',
          why: 'Take the knight: the pawn now hits the f6 knight too.',
          arrows: ['e5f6:r'],
        },
      ],
      plan: 'After …cxb5, pin the f6 knight with Bg5, take it with exf6 when Black breaks the pin, and pick up the b5 pawn with Nxb5. You come out a pawn up with the better pawns. After …Ne8, drop the bishop back to e2: you are simply a pawn up. Stockfish about +2.',
    },
    {
      id: 'w-classical-a6',
      name: 'Classical: 5…a6 6.Bxc6',
      group: '4…Bc5 — Classical',
      story: 'Black asks the bishop before castling. Take on c6 and grab e5: it is the 4…a6 exchange line with the bishop already on c5.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bc5', 'O-O',
        {
          san: 'a6',
          why: 'Black kicks the bishop instead of castling.',
          arrows: ['a6b5:r'],
        },
        {
          san: 'Bxc6',
          why: 'Remove e5\'s only defender: the c5 bishop doesn\'t guard it.',
          arrows: ['c6e5:y'],
          avoid: [
            {
              san: 'Ba4',
              why: 'Keeping the bishop lets Black castle in peace: the game is level (Stockfish +0.1, against +1.6 for Bxc6).',
            },
          ],
        },
        {
          san: 'dxc6',
          why: 'Black recaptures toward the open d-file.',
        },
        {
          san: 'Nxe5',
          why: 'Take the pawn. This is the 4…a6 5.Bxc6 dxc6 6.Nxe5 Bc5 7.O-O position.',
        },
      ],
      plan: 'You are a pawn up and castled. After …O-O, Nf3 brings the knight home; if …Bg4, h3 and g4 break the pin. Watch for …Qd4, which hits e5 and f2 together: Nf3 answers it with tempo.',
    },
    {
      id: 'w-classical-ng4',
      name: 'Classical: 5…Ng4 6.h3 h5',
      group: '4…Bc5 — Classical',
      story: 'Black jumps at f2 with the knight and leaves it where h3 attacks it. Don\'t take it yet: …hxg4 would open the h-file. Play Nd5 and grab the knight only when it is safe.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bc5', 'O-O',
        {
          san: 'Ng4',
          why: 'Black aims the knight and the c5 bishop at f2.',
          arrows: ['g4f2:r', 'c5f2:r'],
        },
        {
          san: 'h3',
          why: 'Ask the knight at once.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'h5',
          why: 'Black leaves the knight there: taking it would open the h-file for Black\'s rook.',
          arrows: ['h5g4', 'h8:y'],
        },
        {
          san: 'Nd5',
          why: 'Centralise first: there is no hurry to take the g4 knight, and c3 with d4 or b4 comes next.',
          arrows: ['d5c7', 'd5f4', 'c2c3:b'],
          detail: 'The knight on g4 looks hanging, but taking it opens the h-file for Black\'s rook. Leave it: it does little on g4, and h5 has loosened Black\'s kingside.',
          avoid: [
            {
              san: 'hxg4',
              why: 'A trap: …hxg4 hits the f3 knight, and once it moves the open h-file brings Black\'s queen and rook to your king (Stockfish about −5).',
            },
          ],
        },
      ],
      plan: 'Against …Nd4, swap with Nxd4 exd4 and only then take on g4: with no knight on f3, …hxg4 hits nothing. Against …a6, Be2 and c3; against …d6, b4 chases the c5 bishop. Black\'s knight is offside and the kingside is loose. Stockfish about +3.4.',
    },
    {
      id: 'w-classical-nd4',
      name: 'Classical: 5…Nd4 6.Nxe5',
      group: '4…Bc5 — Classical',
      story: 'Black jumps into d4 before castling. Take the e5 pawn: after …O-O it is the Marshall Variation, where Bc4 and Nf3 keep the extra pawn.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bc5', 'O-O',
        {
          san: 'Nd4',
          why: 'Black hits your b5 bishop and f3 knight, offering the e5 pawn.',
          arrows: ['d4b5:r', 'd4f3:r'],
        },
        {
          san: 'Nxe5',
          why: 'Take the pawn: e5 has no defender left.',
          avoid: [
            {
              san: 'Nxd4',
              why: 'Safe, but after …Bxd4 Black\'s bishop is strong and the game is level (Stockfish +0.1, against +0.6 for Nxe5).',
            },
          ],
        },
      ],
      plan: 'After …O-O, drop the bishop to c4 (not a4) and bring the knight back to f3: this is the Marshall Variation, and you stay a pawn up. If Black pins with …d6 and …Bg4, Be2 breaks the pin. After …Nxb5, Nxb5 and then d4 and Nf3. Stockfish about +0.9.',
    },
    // ─────────────────────────────── 4...a6
    {
      id: 'w-a6',
      name: '4…a6: the exchange',
      group: 'Sidelines at move 4',
      story:
        'Black kicks your bishop. You take on c6 and grab e5. Black wins the pawn back with a queen fork, but you castle, play Re1 and have a big lead in development against Black\'s uncastled king.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5',
        {
          san: 'a6',
          why: 'Black asks the bishop to decide straight away.',
          arrows: ['a6b5:r'],
        },
        {
          san: 'Bxc6',
          why: 'Remove the defender of e5 right away.',
          arrows: ['c6e5:y'],
          detail: '5.Ba4 is also fine (it becomes a Ruy Lopez), but the exchange gives you a clear, easy plan.',
        },
        {
          san: 'dxc6',
          why: 'Black recaptures toward the open d-file, freeing the c8 bishop.',
        },
        {
          san: 'Nxe5',
          why: 'Grab the pawn: the defender of e5 is gone.',
        },
        {
          san: 'Nxe4',
          why: 'Black grabs e4 back.',
        },
        {
          san: 'Nxe4',
          why: 'Take the knight.',
        },
        {
          san: 'Qd4',
          why: 'A queen fork: it hits both your knights on e4 and e5.',
          arrows: ['d4e4:r', 'd4e5:r'],
        },
        {
          san: 'O-O',
          why: 'Castle, letting the e5 knight go and getting your rook to e1 fast.',
          detail: 'You can\'t save both knights, so develop. The rook is about to line up against Black\'s queen and king on the e-file.',
        },
        {
          san: 'Qxe5',
          why: 'Black wins the knight back. Material is level.',
        },
        {
          san: 'Re1',
          why: 'Line up on the e-file. If the e4 knight moves, the rook attacks the queen.',
          arrows: ['e1e5:r', 'd2d4:b'],
          detail: 'The threat is d4 to kick the queen, followed by knight jumps with discovered attacks on the e-file. Black\'s king is still in the centre.',
        },
      ],
      plan:
        'Play d4 with tempo on the queen, then Bf4 or Bg5, and Qe2/Qf3. Black\'s king is still in the centre, and every knight move from e4 becomes a discovered attack. Black\'s trump is the bishop pair, so strike before Black untangles.',
    },

    {
      id: 'w-a6-qd4',
      name: '4…a6: 6…Qd4',
      group: 'Sidelines at move 4',
      story: 'Black forks early with …Qd4. Retreat the knight to f3 and you simply keep the extra pawn: e4 is defended by your c3 knight.',
      moves: [
        ...whiteTrunk, 'Bb5', 'a6', 'Bxc6', 'dxc6', 'Nxe5',
        {
          san: 'Qd4',
          why: 'Black attacks the e5 knight right away.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Nf3',
          why: 'Retreat with tempo on the queen. The e4 pawn is guarded by the c3 knight, so you stay a pawn up.',
          arrows: ['f3d4:r', 'c3e4'],
        },
      ],
      plan: 'Castle and play d3 and Qe1 or Re1. You are a clean pawn up (Stockfish about +2). Black\'s bishop pair gives some play, so keep your position solid.',
    },
    {
      id: 'w-a6-bxc6',
      name: '4…a6: 5…bxc6',
      group: 'Sidelines at move 4',
      story: 'Black recaptures toward the centre with the b-pawn. The d-file stays closed, so there\'s no …Qd4 fork: just take e5.',
      moves: [
        ...whiteTrunk, 'Bb5', 'a6', 'Bxc6',
        {
          san: 'bxc6',
          why: 'Black recaptures toward the centre, but the queen\'s d-file stays closed.',
        },
        {
          san: 'Nxe5',
          why: 'Grab the pawn: without the d-file open, Black has no quick way to win it back.',
        },
      ],
      plan: 'Castle, d4 and Re1. You are a pawn up (Stockfish about +1.3). Black will try …Bb4 and …Re8 against e4, so keep it well guarded.',
    },

    {
      id: 'w-a6-bd6',
      name: '4…a6: 6…Bd6 7.Nf3 O-O',
      group: 'Sidelines at move 4',
      story: 'After Bxc6 and Nxe5, Black hits the knight with …Bd6 instead of …Nxe4. Drop it back to f3 and castle: you are a clean pawn up.',
      moves: [
        ...whiteTrunk, 'Bb5', 'a6', 'Bxc6', 'dxc6', 'Nxe5',
        {
          san: 'Bd6',
          why: 'Black develops with a threat to the e5 knight instead of grabbing e4.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'Nf3',
          why: 'Retreat to f3: the c3 knight guards e4, so the extra pawn is safe.',
          arrows: ['c3e4'],
          detail: 'Nc4 is just as good. Either way, Black has the bishop pair for the pawn and nothing more.',
        },
        {
          san: 'O-O',
          why: 'Black castles and counts on the bishop pair.',
        },
        {
          san: 'O-O',
          why: 'Castle too. Next d3 makes e4 safe for good.',
        },
      ],
      plan: 'Play d3, h3 and Re1, then b3 and Bb2 or Be3. Black will try …Re8 and …Bg4 against e4 and your knight: keep e4 guarded and swap pieces when you can. A pawn up with a solid position (Stockfish about +1.8).',
    },
    {
      id: 'w-a6-bd6-bg4',
      name: '4…a6: 6…Bd6 7.Nf3 Bg4',
      group: 'Sidelines at move 4',
      story: 'Black pins your f3 knight. Ask the bishop with h3 straight away.',
      moves: [
        ...whiteTrunk, 'Bb5', 'a6', 'Bxc6', 'dxc6', 'Nxe5', 'Bd6', 'Nf3',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight to your queen.',
          arrows: ['g4f3:r', 'f3d1:y'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once: take the knight or retreat.',
          arrows: ['h3g4:r'],
        },
      ],
      plan: 'If …Bxf3, Qxf3: you keep the extra pawn and your queen is active. If …Bh5, g4 breaks the pin for good; the …Nxg4 sacrifice gives Black too little. Then d3 or d4 and Be3. Stockfish about +2.5.',
    },
    {
      id: 'w-a6-bc5',
      name: '4…a6: 6…Bc5 7.O-O O-O 8.Nf3 Bg4',
      group: 'Sidelines at move 4',
      story: 'Black develops the bishop to c5 instead of winning the pawn back. Castle and bring the knight back to f3; if Black pins it, h3 and g4 break the pin and you stay a pawn up.',
      moves: [
        ...whiteTrunk, 'Bb5', 'a6', 'Bxc6', 'dxc6', 'Nxe5',
        {
          san: 'Bc5',
          why: 'Black develops toward f2 and leaves e4 alone.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: the rook guards f2 and your king is safe.',
          arrows: ['f1f2'],
        },
        {
          san: 'O-O',
          why: 'Black castles too.',
        },
        {
          san: 'Nf3',
          why: 'Bring the knight home before Black can attack it with …Re8 or …Qd4.',
          arrows: ['f3d4', 'c3e4'],
        },
        {
          san: 'Bg4',
          why: 'Black pins your f3 knight against the queen.',
          arrows: ['g4f3:r', 'f3d1:y'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bh5',
          why: 'Black keeps the pin.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'g4',
          why: 'Break the pin for good: the …Nxg4 sacrifice gives Black too little.',
          arrows: ['g4h5:r'],
          detail: 'Quiet moves such as d3 let Black keep the pin and win back time (Stockfish +1.7, against +2.1 for g4).',
        },
        {
          san: 'Bg6',
          why: 'The bishop retreats, eyeing e4.',
          arrows: ['g6e4:r'],
        },
        {
          san: 'd3',
          why: 'Guard e4 with a pawn and open the c1 bishop.',
          arrows: ['d3e4', 'c1g5:b'],
        },
      ],
      plan: 'Bg5, Re1 and Nh4 or Nh2 to swap off the g6 bishop. e4 is well guarded, so Black\'s bishops have no targets. You are a clean pawn up (Stockfish about +2.5).',
    },
    {
      id: 'w-a6-qe7',
      name: '4…a6: 6…Qe7 7.d4',
      group: 'Sidelines at move 4',
      story: 'Black hits the e5 knight with the queen. Guard it with d4, and meet …c5 with Bf4: everything stays protected and you keep the pawn.',
      moves: [
        ...whiteTrunk, 'Bb5', 'a6', 'Bxc6', 'dxc6', 'Nxe5',
        {
          san: 'Qe7',
          why: 'Black attacks the e5 knight with the queen.',
          arrows: ['e7e5:r'],
        },
        {
          san: 'd4',
          why: 'Guard the knight with a pawn and take the centre.',
          arrows: ['d4e5'],
        },
        {
          san: 'c5',
          why: 'Black hits the d4 pawn, the knight\'s guard.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Bf4',
          why: 'Develop and guard the e5 knight a second time, so …cxd4 doesn\'t win it.',
          arrows: ['f4e5'],
        },
      ],
      plan: 'After …cxd4 Qxd4, castle queenside, even if Black offers a queen trade with …Qb4: after …Qxd4 Rxd4 you are a pawn up in the ending, with the more active rook. Stockfish about +2.6.',
    },
    {
      id: 'w-a6-bb4',
      name: '4…a6: 6…Bb4',
      group: 'Sidelines at move 4',
      story: 'Black attacks the c3 knight, the guard of e4. Castle: e4 still can\'t be taken safely, and you stay a pawn up.',
      moves: [
        ...whiteTrunk, 'Bb5', 'a6', 'Bxc6', 'dxc6', 'Nxe5',
        {
          san: 'Bb4',
          why: 'Black attacks your c3 knight, the guard of e4.',
          arrows: ['b4c3:r', 'c3e4:y'],
        },
        {
          san: 'O-O',
          why: 'Castle and get the rook ready for the e-file: grabbing e4 now costs Black material.',
          arrows: ['f1e1:b'],
        },
      ],
      plan: 'After …O-O, d3 makes e4 safe and you stay a clean pawn up. Taking on e4 straight away fails: …Nxe4? Nxe4 Qd4 Re1 Qxe5 Nc3, and the rook pins the queen to Black\'s king. After …Bxc3, recapture with the d-pawn to open the c1 bishop and the d-file; if Black then plays …Nxe4?, Qxd8+ Kxd8 Nxf7+ forks the king and the h8 rook. Stockfish about +2.',
    },
    {
      id: 'w-d5',
      name: '4…d5?! 5.Nxe5',
      group: 'Sidelines at move 4',
      story: 'Black strikes in the centre at once, but …d5 leaves the c6 knight pinned and e5 loose. Take on e5: the pinned knight is now attacked twice.',
      moves: [
        ...whiteTrunk, 'Bb5',
        {
          san: 'd5',
          why: 'Black hits e4 straight away, but it leaves e5 without enough defenders.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'Nxe5',
          why: 'Take the pawn: the c6 knight is pinned to the king, so it can\'t take back, and now it is attacked twice.',
          arrows: ['e5c6:r', 'b5c6:r', 'c6e8:y'],
          detail: 'With the d-pawn gone from d7, nothing stands between your b5 bishop and Black\'s king. 5.exd5 is also good, but Nxe5 is stronger.',
        },
      ],
      plan: 'Black\'s best is …Qd6: then d4, and if …Nxe4, Qf3 keeps up the pressure on the pinned knight. Material is level again, but Black\'s king is stuck in the centre. Against …Bd7, Nxd7 Qxd7 and e5 kicks the f6 knight. If …dxe4, Nxc6 wins material: after …bxc6 Bxc6+ Bd7 Bxa8 Qxa8 you are the exchange and a pawn up. Stockfish about +2.4.',
    },
    {
      id: 'w-bd6',
      name: '4…Bd6 5.O-O O-O 6.d3 a6 7.Bc4',
      group: '4…Bd6 and 4…Be7',
      story: 'Black puts the bishop on d6, where it blocks the d-pawn. You castle, play d3, and drop the bishop back to c4 when it is asked: with the d-pawn stuck, Black can\'t block the bishop with …d5.',
      moves: [
        ...whiteTrunk, 'Bb5',
        {
          san: 'Bd6',
          why: 'Black guards e5 with the bishop, but it stands in front of the d-pawn.',
          arrows: ['d6e5', 'd7:y'],
          detail: 'The d7 pawn can\'t move while the bishop sits on d6, so the c8 bishop stays at home too. Black usually untangles later with …Re8, …Bf8 and …d6.',
        },
        {
          san: 'O-O',
          why: 'Castle first: Black\'s pieces are tangled, so there is no need to hurry.',
        },
        {
          san: 'O-O',
          why: 'Black castles as well.',
        },
        {
          san: 'd3',
          why: 'Guard e4 with a pawn and open the way for the c1 bishop.',
          arrows: ['d3e4', 'c1g5:b'],
          detail: 'Bxc6 and Nxe5 doesn\'t win a pawn here: the d6 bishop guards e5.',
        },
        {
          san: 'a6',
          why: 'Black asks the bishop where it is going.',
          arrows: ['a6b5:r'],
        },
        {
          san: 'Bc4',
          why: 'Retreat to c4 and aim at f7: Black can\'t block the diagonal with …d5 while the bishop sits on d6.',
          arrows: ['c4f7:r', 'd6:y'],
        },
      ],
      plan: 'Play h3, a3 or a4, Re1 and Be3. Meet …b5 with Bb3 and …Na5 with Bb3 or Ba2, so the bishop stays on the diagonal. Black needs several moves (…Re8, …Bf8, …d6) to untangle. A slow game in which your pieces are the freer ones (Stockfish about +0.3).',
    },
    {
      id: 'w-bd6-h6',
      name: '4…Bd6 5.O-O O-O 6.d3 h6 7.Bc4',
      group: '4…Bd6 and 4…Be7',
      story: 'Black stops Bg5 with …h6. Same plan: the bishop goes back to c4, where nothing can block it.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bd6', 'O-O', 'O-O', 'd3',
        {
          san: 'h6',
          why: 'Black takes g5 away from your bishop and knight.',
        },
        {
          san: 'Bc4',
          why: 'Put the bishop on its best diagonal before Black asks it to move.',
          arrows: ['c4f7:r'],
          detail: 'On b5 the bishop does little: Bxc6 wins nothing while the d6 bishop guards e5. On c4 it aims at f7 for the whole game.',
        },
      ],
      plan: 'The same set-up as against …a6: a3 or a4, h3, Re1 and Be3. If …Na5, drop back to b3. Black\'s pieces need time to untangle. Level, but easy to play.',
    },
    {
      id: 'w-bd6-a6',
      name: '4…Bd6 5.O-O a6 6.Bc4',
      group: '4…Bd6 and 4…Be7',
      story: 'Black asks the bishop before castling. Drop it back to c4 at once: the plan is the same as after …O-O and d3.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Bd6', 'O-O',
        {
          san: 'a6',
          why: 'Black kicks the bishop before castling.',
          arrows: ['a6b5:r'],
        },
        {
          san: 'Bc4',
          why: 'Retreat to c4, the bishop\'s best diagonal: nothing can block it while Black\'s d-pawn is stuck.',
          arrows: ['c4f7:r'],
          detail: 'Bxc6 is just as good, but Bc4 keeps the bishop and the plan simple. If …b5, Bb3 keeps it on the same diagonal.',
        },
      ],
      plan: 'Play d3, then a4 or a3, h3, Re1 and Be3. If …b5, drop the bishop to b3; if …Na5, keep it on the diagonal with Bb3 or Ba2. Black needs …Re8, …Bf8 and …d6 to untangle. Level, but your pieces are freer.',
    },
    {
      id: 'w-be7-d6',
      name: '4…Be7 5.O-O d6 6.d4',
      group: '4…Bd6 and 4…Be7',
      story: 'Black plays …Be7 and …d6, a Steinitz set-up. Strike with d4, recapture with the knight, and after …Bd7 swap twice on c6 to leave Black with split pawns.',
      moves: [
        ...whiteTrunk, 'Bb5',
        {
          san: 'Be7',
          why: 'Black develops quietly and gets ready to castle.',
        },
        {
          san: 'O-O',
          why: 'Castle first, as against almost everything.',
        },
        {
          san: 'd6',
          why: 'Black holds e5 with the d-pawn.',
          arrows: ['d6e5'],
        },
        {
          san: 'd4',
          why: 'Hit the centre: the c6 knight is pinned, so e5 is short of defenders.',
          arrows: ['d4e5:r', 'b5c6:y'],
        },
        {
          san: 'exd4',
          why: 'Black gives up the centre pawn.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture with the knight, which hits c6 a second time.',
          arrows: ['d4c6:r', 'b5c6:r'],
        },
        {
          san: 'Bd7',
          why: 'Black breaks the pin. This is the Old Steinitz position.',
          arrows: ['d7c6'],
        },
        {
          san: 'Nxc6',
          why: 'Swap off the c6 knight; Black recaptures with the bishop.',
        },
        {
          san: 'Bxc6',
          why: 'Black recaptures with the bishop.',
        },
        {
          san: 'Bxc6+',
          why: 'Take again with check, so Black has to recapture with the b-pawn.',
        },
        {
          san: 'bxc6',
          why: 'Black\'s c-pawns are doubled and the a-pawn is isolated.',
        },
        {
          san: 'f4',
          why: 'Gain space on the kingside: e5 next will kick the f6 knight.',
          arrows: ['f4f5:b', 'e4e5:b'],
        },
      ],
      plan: 'Be3 and Qf3 or Qd3, then e5 when it drives the f6 knight away. Black\'s doubled c-pawns and isolated a-pawn are long-term targets, and your pawns have more space. Stockfish about +0.6.',
    },
    {
      id: 'w-be7-oo',
      name: '4…Be7 5.O-O O-O 6.Re1 d6 7.d4',
      group: '4…Bd6 and 4…Be7',
      story: 'Black castles first. Back up e4 with Re1, then strike with d4 once Black has played …d6.',
      moves: [
        ...whiteTrunk, 'Bb5', 'Be7', 'O-O',
        {
          san: 'O-O',
          why: 'Black castles first.',
        },
        {
          san: 'Re1',
          why: 'Back up e4 with the rook before opening the centre.',
          arrows: ['e1e4', 'd2d4:b'],
        },
        {
          san: 'd6',
          why: 'Black guards e5.',
        },
        {
          san: 'd4',
          why: 'Now strike: e4 is guarded twice, by the rook and the c3 knight.',
          arrows: ['d4e5:r', 'e1e4', 'c3e4'],
        },
      ],
      plan: 'Black usually takes on d4. Recapture with the knight (or the queen, after …Nxd4) and keep the extra space: Bf1, h3 and Bf4. If …Bd7?, Bxc6 Bxc6 dxe5 dxe5 Qxd8 and Nxe5 win a pawn. Stockfish about +0.3.',
    },
    // ─────────────────────────────── 4...d6
    {
      id: 'w-d6',
      name: '4…d6 5.d4 exd4',
      group: '4…d6 — Old Steinitz',
      story:
        'Black plays passively with …d6. You hit the centre with d4, and when Black takes, your knight recaptures in the centre. Castle, and Black is cramped.',
      moves: [
        ...whiteTrunk,
        'Bb5',
        {
          san: 'd6',
          why: 'A solid but passive move: Black guards e5 with a pawn.',
          arrows: ['d6e5'],
        },
        {
          san: 'd4',
          why: 'Hit the centre at once. The pinned c6 knight can\'t hold e5 comfortably.',
          arrows: ['d4e5:r', 'b5c6:y'],
        },
        ...steinitzExd4,
      ],
      plan: steinitzExd4Plan,
    },
    {
      id: 'w-d6-bd7',
      name: '4…d6 5.d4 Bd7',
      group: '4…d6 — Old Steinitz',
      story: 'Black unpins with …Bd7. Take on c6 straight away and bring the queen to d3: e5 is under fire and Black is stuck.',
      moves: [...whiteTrunk, 'Bb5', 'd6', 'd4', ...steinitzBd7],
      plan: steinitzBd7Plan,
    },
    {
      id: 'w-d6-a6',
      name: '4…d6 5.d4 a6?',
      group: '4…d6 — Old Steinitz',
      story: 'Black kicks the bishop, but it\'s a mistake: take on c6 with check, then dxe5 hits the f6 knight and d6 at once.',
      moves: [...whiteTrunk, 'Bb5', 'd6', 'd4', ...steinitzA6],
      plan: steinitzA6Plan,
    },
    {
      id: 'w-d6-bg4',
      name: '4…d6 5.d4 Bg4? 6.d5!',
      group: '4…d6 — Old Steinitz',
      story: 'Black pins your f3 knight, forgetting that the c6 knight is pinned too. d5 attacks it, and after …a6 Ba4 b5, Nxb5 breaks the defence.',
      moves: [
        ...whiteTrunk, 'Bb5', 'd6', 'd4',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight, but the c6 knight is pinned to the king by your bishop.',
          arrows: ['g4f3:r', 'b5c6:r', 'c6e8:y'],
        },
        {
          san: 'd5',
          why: 'Attack the pinned c6 knight: it can\'t move without exposing the king to check.',
          arrows: ['d5c6:r', 'b5c6:r'],
          detail: 'Black has no good way to save the knight. …a6 and …b5 is the only try, and Nxb5 wins it anyway.',
          avoid: [
            {
              san: 'dxe5',
              why: 'Natural, but it lets Black off the hook: after …dxe5 the c6 knight is no longer attacked (Stockfish +1.9, against +4.8 for d5).',
            },
          ],
        },
        {
          san: 'a6',
          why: 'Black kicks the bishop, hoping to break the pin with …b5.',
        },
        {
          san: 'Ba4',
          why: 'Keep the pin.',
          arrows: ['a4c6:r', 'c6e8:y'],
          avoid: [{ san: 'dxc6', why: 'Too soon: …axb5 takes your bishop, and after the captures the game is level (Stockfish 0.0, against +5 for Ba4).' }],
        },
        {
          san: 'b5',
          why: 'Black chases the bishop off the pin.',
        },
        {
          san: 'Nxb5',
          why: 'Sacrifice the knight: Black can\'t take without letting your bishop back onto the pin.',
          arrows: ['b5c7:r', 'a4b5:b'],
        },
        {
          san: 'axb5',
          why: 'Black takes the knight.',
        },
        {
          san: 'Bxb5',
          why: 'Pin the c6 knight again. Now dxc6 wins it back, two pawns up.',
          arrows: ['b5c6:r', 'c6e8:y', 'd5c6:r'],
        },
      ],
      plan: 'Take on c6 next. After dxc6 you are two pawns up with a big pawn on c6; if Black grabs e4 with the knight instead, Bxc6+ and Bxa8 win the exchange and a pawn. Stockfish about +5. If Black takes on f3 instead of playing …a6, recapture with the queen: the same trick follows, …a6 Ba4 b5 Nxb5.',
    },
    {
      id: 'w-d6-bd7-bxc6',
      name: '4…d6 5.d4 Bd7 6.Bxc6 bxc6',
      group: '4…d6 — Old Steinitz',
      story: 'Black recaptures on c6 with the pawn. Take on e5 twice: Black\'s d-pawn goes, and you win the e5 pawn.',
      moves: [
        ...whiteTrunk, 'Bb5', 'd6', 'd4', 'Bd7', 'Bxc6',
        {
          san: 'bxc6',
          why: 'Black recaptures with the pawn, which leaves e5 short of a defender.',
        },
        {
          san: 'dxe5',
          why: 'Take on e5: Black can\'t keep the pawn, because the c6 knight is gone.',
          arrows: ['e5f6:r', 'e5d6:r'],
        },
        {
          san: 'dxe5',
          why: 'Black takes back.',
        },
        {
          san: 'Nxe5',
          why: 'Win the pawn. Black has no knight on c6 to take it back.',
          arrows: ['e5d7:r', 'e5c6:r'],
          detail: 'The d7 bishop blocks the d-file, so the queens stay on. The knight on e5 hits the d7 bishop and the c6 pawn.',
        },
        {
          san: 'Bd6',
          why: 'Black develops with a threat to your e5 knight.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'Nd3',
          why: 'Retreat to d3: the knight is safe there and covers e5, f4 and b4.',
          arrows: ['d3e5', 'd3f4', 'd3b4'],
        },
      ],
      plan: 'Castle, then Bg5 or Be3, Re1 and e5 at the right moment to kick the f6 knight. You are a clean pawn up and Black\'s queenside pawns are split. Stockfish about +3.',
    },
  ],
};
