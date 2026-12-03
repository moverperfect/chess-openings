import type { Repertoire } from './types';
import { blackTrunk } from './black';

export const blackItalianRepertoire: Repertoire = {
  id: 'black-italian',
  name: 'Black: Italian 3…Bc5',
  side: 'black',
  scope: 'e4 e5 Nf3 Nc6 Bc4',
  tagline: 'Meeting the Italian (3.Bc4) with 3…Bc5, the Giuoco Piano',
  intro:
    'Against 3.Bc4 you put your bishop on c5 too. This avoids the Two Knights, where 4.Ng5 forces you to give a pawn. ' +
    'Most of the time White plays slowly (c3, d3, castle) and you answer with the same calm setup: …Nf6, …d6, …O-O, …a6 and …Ba7. ' +
    'When White opens the centre early with d4, you hit back with …d5 or the fork trick, …Nxe4 and …d5.',
  principles: [
    {
      title: 'The calm setup',
      body: 'Against d3 and c3 play …Nf6, …d6, castle, then …a6 and …Ba7. The bishop is safe on a7, and b4 or d4 never gain time on it.',
    },
    {
      title: 'Answer d4 with …d5',
      body: 'When White builds a centre with c3 and d4, your freeing move is …d5. It opens lines, frees your pieces and often leaves White with an isolated pawn.',
    },
    {
      title: 'The fork trick',
      body: 'If White castles and leaves e4 without a pawn to guard it, …Nxe4 grabs it. When White hits your bishop with d4, …d5 hits the c4 bishop back.',
    },
    {
      title: 'Move the bishop with tempo',
      body: 'When d4 hits your bishop, look for a check or a threat: …Bb4+ in the Classical, …Bb4 hitting a rook on e1. Retreat only if nothing better is there.',
    },
    {
      title: 'Watch f7 and f2',
      body: 'Both bishops aim at the weak pawn next to the king. Guard f7 (castle, or …Nh6 against Ng5 and Qb3) and look for …Bxf2+ tricks when White leaves f2 loose.',
    },
  ],
  lines: [
    // ─────────────────────────────── 4.c3 Nf6 5.d4: the Classical
    {
      id: 'bi-classical',
      name: 'Classical: 7.Bd2 and …d5',
      group: '4.c3 — Classical (5.d4)',
      story:
        'White builds a centre with c3 and d4. You take, check on b4, trade bishops and strike with …d5. White is left with an isolated d-pawn and your knight sits on d5.',
      moves: [
        ...blackTrunk,
        {
          san: 'Bc4',
          why: 'The Italian: the bishop aims at f7, the weak point next to your king.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Bc5',
          why: 'Mirror White: put your bishop on its best diagonal, aiming at f2.',
          arrows: ['c5f2:r'],
          detail:
            'This is the Giuoco Piano. 3…Nf6 (the Two Knights) is also sound, but after 4.Ng5 you have to give up a pawn. With 3…Bc5 the plan is the same almost everywhere: …Nf6, …d6 or …d5, and castle.',
        },
        {
          san: 'c3',
          why: 'White prepares d4, to build a big centre and gain time on your bishop.',
          arrows: ['d2d4:b', 'd4c5:r'],
        },
        {
          san: 'Nf6',
          why: 'Hit e4 at once: with the pawn on c3, the b1 knight can no longer guard it from c3.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'd4',
          why: 'The Classical: White attacks your bishop and e5 at the same time.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take the pawn: keeping the tension would let White take on e5 or push d5.',
          avoid: [
            {
              san: 'Bb6',
              why: '5…Bb6? 6.dxe5 Ng4 7.Bxf7+! Kxf7 8.Ng5+ and Qxg4 leaves White two pawns up (Stockfish about +1.5).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'White recaptures and now has two pawns side by side in the centre.',
          arrows: ['d4d5', 'e4e5'],
        },
        {
          san: 'Bb4+',
          why: 'Move the bishop with check, so White has no time to push d5 or e5.',
          arrows: ['b4e1:r'],
          avoid: [
            {
              san: 'Bb6',
              why: '6…Bb6? 7.d5! and e5 drive your knights back: White is close to winning (Stockfish about +2.4).',
            },
          ],
        },
        {
          san: 'Bd2',
          why: 'White blocks the check and offers to trade bishops.',
        },
        {
          san: 'Bxd2+',
          why: 'Trade bishops: with fewer pieces, White\'s centre is less dangerous.',
          detail:
            '7…Nxe4 is about as good, but after 8.Bxb4 Nxb4 9.Bxf7+ Kxf7 10.Qb3+ the play gets sharp. The trade keeps it simple.',
        },
        {
          san: 'Nbd2',
          why: 'White recaptures with the knight, keeping e4 guarded.',
        },
        {
          san: 'd5',
          why: 'The freeing break: hit e4 and open lines before White\'s centre can roll forward.',
          arrows: ['d5e4:r', 'd5c4:r'],
          detail:
            'This is the key idea against the Classical. Once the pawns come off, White has an isolated pawn on d4 and your knight gets a perfect square on d5, right in front of it.',
        },
        {
          san: 'exd5',
          why: 'White takes, leaving an isolated pawn on d4.',
        },
        {
          san: 'Nxd5',
          why: 'Recapture with the knight: it sits on d5, in front of the isolated pawn.',
          arrows: ['d5d4'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'O-O',
          why: 'Castle too. Both kings are safe and the centre is open.',
        },
        {
          san: 'Re1',
          why: 'White puts the rook on the open e-file.',
          arrows: ['e1e8:r'],
        },
        {
          san: 'Nb6',
          why: 'Hit the c4 bishop and add another attacker to the d4 pawn.',
          arrows: ['b6c4:r', 'c6d4:r', 'd8d4:r'],
          detail:
            'The d4 pawn is guarded only by the f3 knight, because the d2 knight blocks White\'s queen. If White lets it go, …Nxd4 wins a pawn.',
        },
      ],
      plan:
        'White usually plays Bb3, Bd3 or Ne4. Keep your pieces on the isolated pawn: …Nxd4 if it is loose, …Bg4 to pin the f3 knight that guards it, and …Re8. If the d4 pawn falls, you are simply a pawn up; if not, the endings are good for you. Stockfish about 0.0.',
    },
    {
      id: 'bi-classical-qb3',
      name: 'Classical: 10.Qb3',
      group: '4.c3 — Classical (5.d4)',
      story: 'White hits your d5 knight with Qb3. Guard it with the other knight from e7, then castle. Don\'t castle first: Bxd5 wins a pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+', 'Bd2', 'Bxd2+', 'Nbxd2', 'd5', 'exd5', 'Nxd5',
        {
          san: 'Qb3',
          why: 'White piles up on your d5 knight and eyes b7.',
          arrows: ['b3d5:r', 'c4d5:r'],
        },
        {
          san: 'Nce7',
          why: 'Guard the d5 knight a second time. b7 is safe: your c8 bishop covers it.',
          arrows: ['e7d5', 'c8b7'],
          detail: '10…Na5 11.Qa4+ Nc6 12.Qb3 repeats moves, if you are happy with a draw.',
          avoid: [
            {
              san: 'O-O',
              why: '10…O-O? 11.Bxd5 wins a pawn: after 11…Na5 12.Bxf7+ White is a clean pawn up (Stockfish about +1.0).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'O-O',
          why: 'Castle: your d5 knight is solid and your king is safe.',
        },
      ],
      plan:
        'Play …c6 to make d5 rock-solid, then …Nf5 to hit d4 and …Be6 or …Bf5. White\'s isolated pawn is a long-term target. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-moller',
      name: 'Classical: 9.d5, the Moeller-Therkatz Attack',
      group: '4.c3 — Classical (5.d4)',
      story:
        'White gives the e4 pawn and plays d5 instead of taking your bishop. Jump to e5, take the c4 bishop, castle, and bring the other knight back to d6. You keep an extra pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+',
        {
          san: 'Nc3',
          why: 'White blocks with the knight and offers the e4 pawn for quick development.',
        },
        {
          san: 'Nxe4',
          why: 'Take the pawn: it is the only good move, and it breaks up White\'s centre.',
          arrows: ['f6e4'],
          avoid: [
            {
              san: 'd5',
              why: '7…d5?! 8.exd5 Nxd5 9.O-O leaves White\'s pieces much more active (Stockfish about +1.2).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles, getting ready for Re1 or d5.',
        },
        {
          san: 'Bxc3',
          why: 'Take the c3 knight, which is attacking your e4 knight.',
          arrows: ['b4c3', 'c3e4:r'],
          detail:
            '8…Nxc3 9.bxc3 d5 is also playable, but most club players then grab 9…Bxc3?, and 10.Ba3! wins (Stockfish about +3.5). Taking with the bishop avoids that trap.',
        },
        {
          san: 'd5',
          why: 'The Moeller-Therkatz Attack: White leaves your bishop on c3 and hits your c6 knight.',
          arrows: ['d5c6:r'],
        },
        {
          san: 'Ne5',
          why: 'Put the knight in the centre, where it hits the c4 bishop and the f3 knight.',
          arrows: ['e5c4:r', 'e5f3:r'],
          detail: '9…Bf6 10.Re1 Ne7 11.Rxe4 is the old main line, but it is long and forced. 9…Ne5 is just as good and much simpler.',
        },
        {
          san: 'bxc3',
          why: 'White takes the bishop back.',
        },
        {
          san: 'Nxc4',
          why: 'Take the bishop. White\'s next move hits both knights, but you have an answer.',
        },
        {
          san: 'Qd4',
          why: 'The queen attacks both your knights and g7 at once.',
          arrows: ['d4e4:r', 'd4c4:r', 'd4g7:r'],
        },
        {
          san: 'O-O',
          why: 'Castle to guard g7. White can only take one knight.',
        },
        {
          san: 'Qxe4',
          why: 'White takes the e4 knight.',
        },
        {
          san: 'Nd6',
          why: 'Bring the other knight back with tempo on the queen.',
          arrows: ['d6e4:r'],
        },
        {
          san: 'Qd3',
          why: 'The queen steps back, still eyeing your kingside.',
        },
        {
          san: 'b6',
          why: 'Prepare …Bb7 or …Ba6 to finish your development.',
          arrows: ['c8b7:b', 'c8a6:b'],
        },
      ],
      plan:
        'You are a pawn up. Play …Bb7 or …Ba6, …Qf6 and …Re8, and keep the d6 knight in front of White\'s d5 pawn. White has some activity for the pawn, but Stockfish gives you a small edge (about −0.3).',
    },
    {
      id: 'bi-nc3-bd3',
      name: 'Classical: 7.Nc3 Nxe4 8.O-O Bxc3 9.bxc3',
      group: '4.c3 — Classical (5.d4)',
      story: 'White takes back on c3 instead of pushing d5. …d5 hits the bishop and holds your e4 knight. Castle and you are a pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+', 'Nc3', 'Nxe4', 'O-O', 'Bxc3',
        {
          san: 'bxc3',
          why: 'White recaptures towards the centre.',
        },
        {
          san: 'd5',
          why: 'Hit the c4 bishop and support your e4 knight.',
          arrows: ['d5c4:r', 'd5e4'],
        },
        {
          san: 'Bd3',
          why: 'The bishop retreats and attacks your e4 knight.',
          arrows: ['d3e4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle. The d5 pawn guards your e4 knight.',
        },
      ],
      plan:
        'Play …Bf5 to guard the knight again, …Re8 and …Qf6. White has the bishop pair and a big pawn mass but no real targets. You are a pawn up: Stockfish about −0.4, slightly better for you.',
    },
    {
      id: 'bi-nc3-bb5',
      name: 'Classical: 9.bxc3 d5 10.Bb5',
      group: '4.c3 — Classical (5.d4)',
      story: 'White pins your c6 knight with Bb5. Castle: that ends the pin, and you keep the extra pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+', 'Nc3', 'Nxe4', 'O-O', 'Bxc3', 'bxc3', 'd5',
        {
          san: 'Bb5',
          why: 'The bishop steps aside and pins your c6 knight.',
          arrows: ['b5e8:r'],
        },
        {
          san: 'O-O',
          why: 'Castle, which ends the pin.',
        },
      ],
      plan:
        'If Bxc6 bxc6, your c-pawns are doubled but you have the extra pawn and a strong knight on e4. Play …Bg4 or …Bf5, …Qd6 and …Rfe8. Stockfish about −0.6: slightly better for you.',
    },
    {
      id: 'bi-nc3-re1',
      name: 'Classical: 9.bxc3 d5 10.Re1',
      group: '4.c3 — Classical (5.d4)',
      story: 'White pins your e4 knight with Re1 and leaves the bishop hanging. Don\'t grab it: castle, and after Bd3, guard the knight with …Bf5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb4+', 'Nc3', 'Nxe4', 'O-O', 'Bxc3', 'bxc3', 'd5',
        {
          san: 'Re1',
          why: 'White pins your e4 knight against your king.',
          arrows: ['e1e4:r', 'e4e8:y'],
        },
        {
          san: 'O-O',
          why: 'Castle first: that breaks the pin. The c4 bishop can wait.',
          avoid: [
            {
              san: 'dxc4',
              why: '10…dxc4? 11.Rxe4+ and your king is stuck in the centre with the e-file open (Stockfish about +0.7).',
            },
          ],
        },
        {
          san: 'Bd3',
          why: 'The bishop retreats and attacks your e4 knight again.',
          arrows: ['d3e4:r', 'e1e4:r'],
        },
        {
          san: 'Bf5',
          why: 'Guard the knight a second time with a developing move.',
          arrows: ['f5e4'],
        },
      ],
      plan: 'Play …Re8 and …Qd6 or …Qf6, and keep the knight on e4 as long as you can. You are a pawn up: Stockfish about −0.4.',
    },
    {
      id: 'bi-classical-e5',
      name: 'Classical: 6.e5 d5 7.Bb5',
      group: '4.c3 — Classical (5.d4)',
      story: 'White kicks your knight with e5. Don\'t move it: …d5 hits the bishop, and after Bb5 the knight jumps to e4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4',
        {
          san: 'e5',
          why: 'White kicks your f6 knight instead of taking back on d4.',
          arrows: ['e5f6:r'],
        },
        {
          san: 'd5',
          why: 'Counterattack: hit the c4 bishop instead of moving the knight.',
          arrows: ['d5c4:r'],
          avoid: [
            {
              san: 'Ne4',
              why: '6…Ne4? 7.Bd5! attacks the knight, and the tactics end with White a piece up for two pawns (Stockfish about +1.7).',
            },
          ],
        },
        {
          san: 'Bb5',
          why: 'The bishop moves out of attack and pins your c6 knight.',
          arrows: ['b5e8:r'],
        },
        {
          san: 'Ne4',
          why: 'Jump into the centre: the knight is strong on e4 and hits c3 and f2.',
          arrows: ['e4c3:r', 'e4f2:r'],
        },
        {
          san: 'cxd4',
          why: 'White wins the pawn back and attacks your bishop.',
          arrows: ['d4c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Retreat to b6, where the bishop keeps pressing on d4.',
          arrows: ['b6d4:r'],
        },
      ],
      plan:
        'Castle, then …Bg4 or …Bf5, and …f6 to break up the e5 pawn. Your e4 knight is a thorn in White\'s side. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-classical-exf6',
      name: 'Classical: 6.e5 d5 7.exf6',
      group: '4.c3 — Classical (5.d4)',
      story: 'White takes your knight, and you take the c4 bishop. After fxg7, …Rg8 wins the pawn back: you have the better pieces.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'e5', 'd5',
        {
          san: 'exf6',
          why: 'White takes your knight and lets the c4 bishop go.',
        },
        {
          san: 'dxc4',
          why: 'Take the bishop. For now you are a pawn up; fxg7 will win it back.',
          avoid: [
            {
              san: 'gxf6',
              why: '7…gxf6? lets the c4 bishop escape: 8.Bb5 and you are a piece down (Stockfish about +5).',
            },
          ],
        },
        {
          san: 'fxg7',
          why: 'White grabs a pawn and attacks your rook.',
          arrows: ['g7h8:r'],
        },
        {
          san: 'Rg8',
          why: 'Move the rook to the g-file, where it will take the g7 pawn.',
          arrows: ['g8g7:r'],
        },
      ],
      plan:
        'Take on g7 with the rook, play …Qe7+ or …Bg4, and bring the king to the queenside. Your d4 and c4 pawns cramp White. Stockfish about −0.9: clearly better for you.',
    },
    {
      id: 'bi-classical-oo',
      name: 'Classical: 6.O-O Nxe4',
      group: '4.c3 — Classical (5.d4)',
      story: 'White castles instead of recapturing. Take e4: this is the fork trick, and it leads to the same position as 4.O-O Nf6 5.c3 Nxe4 6.d4 exd4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4',
        {
          san: 'O-O',
          why: 'White castles and gambits the e4 pawn.',
        },
        {
          san: 'Nxe4',
          why: 'Take the pawn: when White recaptures on d4, …d5 hits the c4 bishop.',
          arrows: ['f6e4', 'd7d5:b'],
          detail: '6…dxc3 is also playable, but taking on e4 is Stockfish\'s choice and keeps you in lines you already know.',
        },
      ],
      plan: 'This is the same position as 4.O-O Nf6 5.c3 Nxe4 6.d4 exd4: see the fork trick lines.',
    },

    // ─────────────────────────────── 4.c3 Nf6 5.d3: quiet
    {
      id: 'bi-c3-d3',
      name: 'Quiet c3 and d3: 6.O-O O-O 7.h3',
      group: '4.c3 — quiet 5.d3',
      story: 'White plays slowly with c3, d3 and castles. You copy: …d6, castle, then …a6 and …Ba7 so the bishop is safe.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6',
        {
          san: 'd3',
          why: 'The quiet way: White guards e4 and keeps d4 for later.',
          arrows: ['d3e4'],
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop: the calm Giuoco Pianissimo setup.',
          arrows: ['d6e5', 'c8g4:b'],
          avoid: [
            {
              san: 'Nxe4',
              why: '5…Nxe4?? 6.dxe4: the d3 pawn guards e4, so there is no fork trick here.',
            },
            {
              san: 'd5',
              why: '5…d5?! 6.exd5 Nxd5 7.Qb3 hits d5 and f7 at once (Stockfish about +0.9).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'O-O',
          why: 'Castle too.',
        },
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4.',
          arrows: ['h3g4'],
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7, so b4 or d4 never gain time on your bishop.',
          arrows: ['c5a7:b'],
        },
      ],
      plan:
        'Next …Ba7, …h6 and …Re8. …Be6 offers to trade White\'s best bishop. Strike with …d5 if White is slow. A slow, level game: Stockfish about +0.3.',
    },
    {
      id: 'bi-c3-d3-re1',
      name: 'Quiet c3 and d3: 7.Re1',
      group: '4.c3 — quiet 5.d3',
      story: 'White puts the rook on e1 before h3. Play the same …a6 and …Ba7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O',
        {
          san: 'Re1',
          why: 'White puts the rook on e1, ready to back up d4.',
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7 before d4 or b4 can hit your bishop.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7, …h6 and …Re8, or …Ng4 to hit f2 if White forgets it. Without h3, …Bg4 is also an option. Stockfish about +0.3: level.',
    },
    {
      id: 'bi-c3-d3-nbd2',
      name: 'Quiet c3 and d3: 7.Nbd2',
      group: '4.c3 — quiet 5.d3',
      story: 'White starts the knight\'s trip to f1 and g3. You carry on with …a6 and …Ba7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O',
        {
          san: 'Nbd2',
          why: 'The knight heads for f1 and g3.',
          arrows: ['d2f1:b'],
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7: the same plan as against h3.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7 and …Be6 to trade White\'s bishop, and …h6 to keep the knight out of g5. Stockfish about +0.3: level.',
    },
    {
      id: 'bi-c3-d3-a4',
      name: 'Quiet c3 and d3: 7.a4',
      group: '4.c3 — quiet 5.d3',
      story: 'White gains space with a4. Answer …a5: it stops a5, so White can\'t gain more room on the queenside, and keeps b6 for your bishop.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O',
        {
          san: 'a4',
          why: 'White gains space and makes a home for the bishop on a2.',
        },
        {
          san: 'a5',
          why: 'Stop a5, so White can\'t gain more space and your bishop keeps the b6 square.',
          arrows: ['a4a5:r'],
        },
      ],
      plan: 'Play …h6, …Ba7 and …Be6. If White plays d4, take on d4 and hit e4 with …Re8. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-c3-d3-b4',
      name: 'Quiet c3 and d3: 7.b4',
      group: '4.c3 — quiet 5.d3',
      story: 'White chases your bishop with b4. Drop it to b6, where it still aims at f2.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O',
        {
          san: 'b4',
          why: 'White gains space and chases your bishop.',
          arrows: ['b4c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Keep the bishop on the a7–g1 diagonal.',
          arrows: ['b6f2:r'],
          avoid: [
            {
              san: 'Bxb4',
              why: '7…Bxb4?? 8.cxb4 Nxb4: two pawns are not enough for a piece (Stockfish about +5).',
            },
          ],
        },
      ],
      plan: 'If a4, answer …a5 or …a6 so the bishop is never trapped. Then …Ne7–g6, …c6 and …Re8. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-c3-d3-bg5',
      name: 'Quiet c3 and d3: 7.Bg5',
      group: '4.c3 — quiet 5.d3',
      story: 'White pins your f6 knight. Ask the bishop at once with …h6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop: take on f6 or retreat.',
          arrows: ['h6g5:r'],
        },
      ],
      plan:
        'If Bxf6 Qxf6, you have the bishop pair. If Bh4, play …a5 and …Ba7, and unpin calmly with …Kh8 and …Qe7 when you need to. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-c3-d3-h3',
      name: 'Quiet c3 and d3: 6.h3 a6 7.Bb3',
      group: '4.c3 — quiet 5.d3',
      story: 'White plays h3 before castling. Play …a6, and after Bb3 tuck your bishop away on a7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6',
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4 before castling.',
          arrows: ['h3g4'],
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7.',
          arrows: ['c5a7:b'],
        },
        {
          san: 'Bb3',
          why: 'White drops the bishop back before anything can hit it.',
        },
        {
          san: 'Ba7',
          why: 'Tuck the bishop away on a7, where no pawn can attack it.',
          arrows: ['a7f2:r'],
        },
      ],
      plan: 'Castle, then …h6, …Re8 and …Be6. If White plays d4, keep the tension or take and hit e4. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-c3-d3-h3-a4',
      name: 'Quiet c3 and d3: 6.h3 a6 7.a4',
      group: '4.c3 — quiet 5.d3',
      story: 'White grabs space with a4. Your bishop goes to a7 before b4 can hit it.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'h3', 'a6',
        {
          san: 'a4',
          why: 'White gains space on the queenside.',
        },
        {
          san: 'Ba7',
          why: 'Tuck the bishop away before b4 comes.',
          arrows: ['a7f2:r'],
        },
      ],
      plan: 'Castle, then …h6, …Re8 and …Be6. Stockfish about +0.2: level.',
    },
    {
      id: 'bi-c3-d3-h3-oo',
      name: 'Quiet c3 and d3: 6.h3 a6 7.O-O',
      group: '4.c3 — quiet 5.d3',
      story: 'White castles after h3. Castle too: it is the same position as 6.O-O O-O 7.h3 a6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'h3', 'a6',
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'O-O',
          why: 'Castle: this is the main position of the quiet lines.',
        },
      ],
      plan: 'The same plan as after 6.O-O O-O 7.h3 a6: …Ba7, …h6, …Re8 and …Be6.',
    },
    {
      id: 'bi-c3-d3-bb3',
      name: 'Quiet c3 and d3: 6.Bb3',
      group: '4.c3 — quiet 5.d3',
      story: 'White drops the bishop back to b3 early. You play …a6 and …Ba7, exactly as before.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6',
        {
          san: 'Bb3',
          why: 'White retreats the bishop before …Na5 or …d5 can hit it.',
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7.',
          arrows: ['c5a7:b'],
        },
        {
          san: 'Nbd2',
          why: 'The knight heads for f1 and g3.',
        },
        {
          san: 'Ba7',
          why: 'Tuck the bishop away on a7.',
          arrows: ['a7f2:r'],
        },
      ],
      plan: 'Castle, …h6 and …Be6 to trade off the b3 bishop. Stockfish about +0.2: level.',
    },
    {
      id: 'bi-c3-d3-nbd2-early',
      name: 'Quiet c3 and d3: 6.Nbd2',
      group: '4.c3 — quiet 5.d3',
      story: 'White starts the knight manoeuvre before castling. Just castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6',
        {
          san: 'Nbd2',
          why: 'White develops the knight towards f1 and g3.',
        },
        {
          san: 'O-O',
          why: 'Castle. White\'s king is still in the centre.',
        },
      ],
      plan: 'Play …a6 and …Ba7, …Be6 and …h6. If White castles long or pushes h3–g4, strike in the centre with …d5. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-c3-d3-a4-early',
      name: 'Quiet c3 and d3: 6.a4',
      group: '4.c3 — quiet 5.d3',
      story: 'White pushes a4 early. Meet it with …a5.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6',
        {
          san: 'a4',
          why: 'White gains space and gives the bishop a home on a2.',
        },
        {
          san: 'a5',
          why: 'Stop a4–a5, so White can\'t gain more space and your bishop keeps the b6 square.',
          arrows: ['a4a5:r'],
        },
      ],
      plan: 'Castle, then …h6, …Ba7 and …Be6. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-c3-d3-b4-early',
      name: 'Quiet c3 and d3: 6.b4',
      group: '4.c3 — quiet 5.d3',
      story: 'White chases your bishop with b4 and a4. Stop the trap with …a5, and after b5 reroute the knight to g6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6',
        {
          san: 'b4',
          why: 'White gains space and chases your bishop.',
          arrows: ['b4c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Keep the bishop on its diagonal.',
          arrows: ['b6f2:r'],
          avoid: [
            {
              san: 'Bxb4',
              why: '6…Bxb4?? 7.cxb4 Nxb4: two pawns are not enough for a piece (Stockfish about +5.8).',
            },
          ],
        },
        {
          san: 'a4',
          why: 'White threatens a5, trapping your bishop.',
          arrows: ['a4a5:r'],
        },
        {
          san: 'a5',
          why: 'Stop a5 and hit the b4 pawn.',
          arrows: ['a5b4:r'],
        },
        {
          san: 'b5',
          why: 'White pushes past and hits your c6 knight.',
          arrows: ['b5c6:r'],
        },
        {
          san: 'Ne7',
          why: 'Reroute the knight to g6, where it helps on the kingside.',
          arrows: ['e7g6:b'],
        },
      ],
      plan: 'Castle, …Ng6 and …c6 to open the c-file. Your b6 bishop stays strong. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-c3-d3-bg5-early',
      name: 'Quiet c3 and d3: 6.Bg5',
      group: '4.c3 — quiet 5.d3',
      story: 'White pins your knight before castling. Ask with …h6, then play …a6 and …Ba7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop straight away.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'White keeps the pin.',
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7. While you haven\'t castled, …g5 is always there to break the pin.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7 and …Qe7, and …g5 with …Nh5 if the pin gets annoying. Castle when it is safe. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-c3-b4',
      name: '4.c3 Nf6 5.b4',
      group: '4.c3 — other 5th moves',
      story: 'White chases your bishop at once with b4. Retreat to b6 and play …d6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6',
        {
          san: 'b4',
          why: 'White gains space and chases your bishop.',
          arrows: ['b4c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Keep the bishop on the a7–g1 diagonal.',
          arrows: ['b6f2:r'],
        },
        {
          san: 'd3',
          why: 'White guards e4.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Castle, then …a6 or …a5 to question the b4 pawn, and …Be6. If a4–a5 comes, keep a square for the bishop. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-c3-oo',
      name: '4.c3 Nf6 5.O-O',
      group: '4.c3 — other 5th moves',
      story: 'White castles and leaves e4 without a defender. Take it: this is the fork trick.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6',
        {
          san: 'O-O',
          why: 'White castles and leaves e4 unguarded.',
        },
        'Nxe4',
      ],
      plan: 'This is the same position as 4.O-O Nf6 5.c3 Nxe4: see the fork trick lines.',
    },

    // ─────────────────────────────── The fork trick: 4.O-O Nf6 5.c3 Nxe4
    {
      id: 'bi-fork',
      name: 'Fork trick: 6.d4 exd4 7.cxd4 d5',
      group: 'The fork trick (…Nxe4)',
      story:
        'White castles and plays c3, leaving e4 loose. Take it, and when d4 hits your bishop, …d5 hits White\'s. The bishops come off and you are a pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'O-O',
          why: 'White castles first and keeps the choice of c3, d3 or d4.',
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4, which nothing defends yet.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'c3',
          why: 'White prepares d4, but now e4 has no defender at all.',
        },
        {
          san: 'Nxe4',
          why: 'Grab e4. If d4 hits your bishop, …d5 hits White\'s: the fork trick.',
          arrows: ['f6e4', 'd7d5:b'],
          detail: 'Stockfish rates this clearly best (about −0.4). It looks risky, as the e-file may open towards your king, but …d5 always gains time on the c4 bishop.',
        },
        {
          san: 'd4',
          why: 'White attacks your bishop and e5 at once.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take the pawn. After cxd4, …d5 hits the c4 bishop.',
          detail: '6…d5 at once is just as good. Taking first leads to the same positions as 4.c3 Nf6 5.d4 exd4 6.O-O Nxe4.',
          avoid: [
            {
              san: 'Bb6',
              why: '6…Bb6? 7.dxe5 and Bd5 hits your e4 knight: you lose material (Stockfish about +1.2).',
            },
          ],
        },
        {
          san: 'cxd4',
          why: 'White recaptures and attacks your bishop again.',
          arrows: ['d4c5:r'],
        },
        {
          san: 'd5',
          why: 'The fork: hit the c4 bishop while yours is attacked.',
          arrows: ['d5c4:r'],
          detail: 'Both bishops are attacked. If White takes yours, you take White\'s, and your e4 knight stays strong in the centre.',
          avoid: [
            {
              san: 'Bb6',
              why: '7…Bb6?! 8.d5 kicks your c6 knight and White\'s centre gets going (Stockfish about +0.9).',
            },
            {
              san: 'Be7',
              why: '7…Be7? 8.d5 Nb8 9.Re1 and your pieces are pushed back while the e-file opens (Stockfish about +2).',
            },
          ],
        },
        {
          san: 'dxc5',
          why: 'White takes your bishop.',
        },
        {
          san: 'dxc4',
          why: 'Take White\'s bishop. You are a pawn up, though your king is still in the centre.',
        },
        {
          san: 'Qe2',
          why: 'White pins your e4 knight against your king.',
          arrows: ['e2e4:r', 'e4e8:y'],
        },
        {
          san: 'Qe7',
          why: 'Unpin: the queen guards the knight and blocks the e-file.',
          arrows: ['e7e4'],
          detail: '9…Qd3, offering a queen trade, is about as good.',
        },
      ],
      plan:
        'Next …Bf5 and castle, often queenside, with …Rhe8. If White plays Re1, …f5 holds the knight. White may win back the c4 pawn, but your pieces are active. Stockfish about −0.15: level.',
    },
    {
      id: 'bi-fork-qxd8',
      name: 'Fork trick: 9.Qxd8+',
      group: 'The fork trick (…Nxe4)',
      story: 'White trades queens. Take back with the king: with the queens off, it is safe in the centre and you stay a pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'c3', 'Nxe4', 'd4', 'exd4', 'cxd4', 'd5', 'dxc5', 'dxc4',
        {
          san: 'Qxd8+',
          why: 'White trades queens.',
        },
        {
          san: 'Kxd8',
          why: 'Take back with the king. With the queens off, it is safe in the centre.',
          avoid: [
            {
              san: 'Nxd8',
              why: '9…Nxd8? 10.Re1 pins your e4 knight, and White wins the pawn back with the better game (Stockfish about +0.4).',
            },
          ],
        },
      ],
      plan: 'Play …Be6 or …Bf5, …Ke7 and …Rhd8. You are a pawn up in an ending, and the c5 pawn is weak. Stockfish about −0.5: slightly better for you.',
    },
    {
      id: 'bi-fork-bb5',
      name: 'Fork trick: 8.Bb5',
      group: 'The fork trick (…Nxe4)',
      story: 'White saves the bishop with Bb5. Save yours with …Bb6: you are a pawn up with a strong knight on e4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'c3', 'Nxe4', 'd4', 'exd4', 'cxd4', 'd5',
        {
          san: 'Bb5',
          why: 'White moves the bishop out of attack and pins your c6 knight.',
          arrows: ['b5e8:r'],
        },
        {
          san: 'Bb6',
          why: 'Save your bishop as well. You are a pawn up.',
          arrows: ['b6d4:r'],
        },
      ],
      plan: 'Castle, then …Bg4 or …Bf5. Your e4 knight and b6 bishop press on d4 and f2. Stockfish about −0.8: clearly better for you.',
    },
    {
      id: 'bi-fork-re1',
      name: 'Fork trick: 7.Re1',
      group: 'The fork trick (…Nxe4)',
      story: 'White pins your e4 knight with Re1. Hold it with …d5, then move the bishop with a threat to the rook: …Bb4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'c3', 'Nxe4', 'd4', 'exd4',
        {
          san: 'Re1',
          why: 'White pins your e4 knight against your king.',
          arrows: ['e1e4:r', 'e4e8:y'],
        },
        {
          san: 'd5',
          why: 'Defend the knight with a pawn and hit the c4 bishop.',
          arrows: ['d5e4', 'd5c4:r'],
        },
        {
          san: 'cxd4',
          why: 'White wins back the pawn and attacks your bishop.',
          arrows: ['d4c5:r'],
        },
        {
          san: 'Bb4',
          why: 'Move the bishop with a threat: it attacks the e1 rook.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'Nc3',
          why: 'White blocks the bishop\'s line and attacks e4 again.',
          arrows: ['c3e4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: your king leaves the e-file, so the pin is gone.',
        },
      ],
      plan: 'Next …Bg4 pins the f3 knight, which guards d4. White\'s pieces are loose and the c4 bishop is still attacked. Stockfish about −1.3: clearly better for you.',
    },
    {
      id: 'bi-fork-re1-trap',
      name: 'Fork trick: 6.Re1? Bxf2+',
      group: 'The fork trick (…Nxe4)',
      story: 'White attacks your e4 knight with Re1, but f2 is loose. …Bxf2+ wins the rook: the king can\'t take, because your knight covers f2.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'c3', 'Nxe4',
        {
          san: 'Re1',
          why: 'White attacks your e4 knight, but this is a mistake.',
          arrows: ['e1e4:r'],
        },
        {
          san: 'Bxf2+',
          why: 'Check! The king can\'t take, because your e4 knight covers f2.',
          arrows: ['c5f2:r', 'e4f2'],
          detail: 'After the king moves, …Bxe1 wins the rook. You end up the exchange and two pawns ahead.',
        },
        {
          san: 'Kh1',
          why: 'The king steps into the corner.',
        },
        {
          san: 'Bxe1',
          why: 'Take the rook.',
        },
        {
          san: 'Qxe1',
          why: 'White recaptures and hits your e4 knight.',
          arrows: ['e1e4:r'],
        },
        {
          san: 'd5',
          why: 'Guard the knight and hit the c4 bishop.',
          arrows: ['d5e4', 'd5c4:r'],
        },
      ],
      plan: 'Castle, then …Bf5 and …Re8. You are the exchange and two pawns up: trade pieces and the extra material wins. Stockfish about −6.9.',
    },

    // ─────────────────────────────── 4.O-O
    {
      id: 'bi-oo-d3',
      name: '4.O-O Nf6 5.d3 d6 6.h3',
      group: '4.O-O',
      story: 'White castles and plays d3 and h3. Castle, and if White adds c3, play …a6: it is the same quiet position as the c3 and d3 lines.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6',
        {
          san: 'd3',
          why: 'A quiet Italian: White guards e4 and keeps d4 for later.',
          arrows: ['d3e4'],
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop: the calm setup.',
          arrows: ['d6e5'],
          avoid: [
            {
              san: 'Nxe4',
              why: '5…Nxe4?? 6.dxe4: the d3 pawn guards e4, so there is no fork trick here.',
            },
          ],
        },
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4.',
          arrows: ['h3g4'],
        },
        {
          san: 'O-O',
          why: 'Castle. Your setup is nearly complete.',
        },
        {
          san: 'c3',
          why: 'White adds c3, getting ready for d4 later.',
        },
        'a6',
      ],
      plan: 'This is the same position as 4.c3 Nf6 5.d3 d6 6.O-O O-O 7.h3 a6: …Ba7, …h6, …Re8 and …Be6.',
    },
    {
      id: 'bi-oo-d3-h3-bg5',
      name: '4.O-O Nf6 5.d3 d6 6.h3 O-O 7.Bg5',
      group: '4.O-O',
      story: 'White pins your knight. Ask the bishop with …h6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'd3', 'd6', 'h3', 'O-O',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop: take on f6 or retreat.',
          arrows: ['h6g5:r'],
        },
      ],
      plan:
        'If Bxf6 Qxf6, you have the bishop pair. If Bh4, trade off the c4 bishop with …Na5, then unpin with …Kh8 and …Qe7. With your king castled, don\'t play …g5. Stockfish about −0.2.',
    },
    {
      id: 'bi-oo-d3-h3-nc3',
      name: '4.O-O Nf6 5.d3 d6 6.h3 O-O 7.Nc3',
      group: '4.O-O',
      story: 'White develops the last knight. Play …a6, so Na4 can\'t trade your bishop on White\'s terms.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'd3', 'd6', 'h3', 'O-O',
        {
          san: 'Nc3',
          why: 'White develops the last minor piece.',
        },
        {
          san: 'a6',
          why: 'Give the bishop a retreat on a7, out of reach of Na4.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7, …h6 and …Be6. If Nd5, trade it off with …Nxd5. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-oo-d3-c3',
      name: '4.O-O Nf6 5.d3 d6 6.c3',
      group: '4.O-O',
      story: 'White plays c3: castle, and you are in the main quiet position.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'd3', 'd6',
        {
          san: 'c3',
          why: 'White adds c3, ready for d4 or b4.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 4.c3 Nf6 5.d3 d6 6.O-O O-O: see those lines.',
    },
    {
      id: 'bi-oo-d3-bg5',
      name: '4.O-O Nf6 5.d3 d6 6.Bg5',
      group: '4.O-O',
      story: 'White pins before you have castled. Ask with …h6, and after Bh4 break the pin with …g5: your king isn\'t on the kingside yet.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'd3', 'd6',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop now, before you castle.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'White keeps the pin.',
        },
        {
          san: 'g5',
          why: 'Break the pin. You haven\'t castled, so these pawn moves don\'t weaken your king.',
          arrows: ['g5h4:r'],
        },
      ],
      plan:
        'After Bg3, play …a6 or …a5, …Ba7 and …Bg4 or …Be6, and keep your king in the centre or castle long. The g5 pawn stops White\'s knight from landing there. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-oo-d3-nc3',
      name: '4.O-O Nf6 5.d3 d6 6.Nc3',
      group: '4.O-O',
      story: 'White develops the knight: it is the Italian Four Knights. Play …a6 and …Ba7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'd3', 'd6',
        {
          san: 'Nc3',
          why: 'White develops the knight.',
        },
        'a6',
      ],
      plan: 'This is the same position as 4.Nc3 Nf6 5.d3 d6 6.O-O a6: …Ba7, …h6 and castle.',
    },
    {
      id: 'bi-oo-d3-be3',
      name: '4.O-O Nf6 5.d3 d6 6.Be3',
      group: '4.O-O',
      story: 'White offers to trade bishops. Step back to b6: if White takes, …axb6 opens the a-file for your rook.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'd3', 'd6',
        {
          san: 'Be3',
          why: 'White offers to trade the dark-squared bishops.',
          arrows: ['e3c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Keep your bishop. If White takes on b6, …axb6 opens the a-file.',
          arrows: ['b6e3'],
        },
      ],
      plan: 'Castle, then …h6 and …Be6 or …Ng4 to hit the e3 bishop. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-oo-d4',
      name: '4.O-O Nf6 5.d4 Bxd4: 7.f4',
      group: '4.O-O',
      story: 'White opens the centre with d4. Take with the bishop, swap knights, and meet f4 with …d6. Your knight on d4 is a monster.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6',
        {
          san: 'd4',
          why: 'White strikes in the centre at once.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
        {
          san: 'Bxd4',
          why: 'Take with the bishop: the simplest way, and Stockfish\'s choice.',
          avoid: [
            {
              san: 'exd4',
              why: '5…exd4 6.e5 d5 7.exf6 dxc4 8.Re1+ is the Max Lange Attack: sharp, and slightly better for White (Stockfish about +0.35).',
            },
          ],
        },
        {
          san: 'Nxd4',
          why: 'White recaptures.',
        },
        {
          san: 'Nxd4',
          why: 'Swap knights. You are a pawn up and your knight sits in the centre.',
          arrows: ['d4f3', 'd4e2'],
        },
        {
          san: 'f4',
          why: 'White opens the f-file and hits e5.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'd6',
          why: 'Guard e5 with a pawn.',
          arrows: ['d6e5'],
          avoid: [
            {
              san: 'Nc6',
              why: '7…Nc6? 8.Bxf7+! Kxf7 9.fxe5 wins the material back with a strong attack (Stockfish about +2.7).',
            },
          ],
        },
        {
          san: 'fxe5',
          why: 'White wins back the pawn.',
        },
        {
          san: 'dxe5',
          why: 'Recapture. Your d4 knight stays in the centre.',
        },
        {
          san: 'Bg5',
          why: 'White pins your f6 knight.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'Qe7',
          why: 'Unpin, and guard the f6 knight a second time.',
          arrows: ['e7f6'],
        },
      ],
      plan:
        'Play …Be6 to trade White\'s bishop, castle (often queenside), and keep the knight on d4, where no pawn can chase it. Stockfish about −0.2: level, but your position is the easier one.',
    },
    {
      id: 'bi-oo-d4-bg5-trap',
      name: '4.O-O Nf6 5.d4: 7.Bg5 Qe7 8.f4? Qc5!',
      group: '4.O-O',
      story: 'White pins with Bg5 and then plays f4. Now …Qc5! hits the c4 bishop with a discovered check behind it: you win a piece.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'd4', 'Bxd4', 'Nxd4', 'Nxd4',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight to the queen.',
          arrows: ['g5f6:r', 'f6d8:y'],
        },
        {
          san: 'Qe7',
          why: 'Unpin and guard e5. If White plays f4, …Qc5 wins a piece.',
          arrows: ['e7c5:b'],
          detail:
            'Stockfish prefers 7…h6 by about a quarter of a pawn, but after 8.Bh4 d6 9.f4 a long forced sequence follows. 7…Qe7 is simpler and sets a trap.',
        },
        {
          san: 'f4',
          why: 'White opens the f-file, but this is a mistake.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'Qc5',
          why: 'Hit the c4 bishop, with your queen and knight lined up on White\'s king.',
          arrows: ['c5c4:r', 'c5g1:r'],
          detail: 'With the queen on c5, any move of your d4 knight is a discovered check. White can\'t save the bishop and stop that at once.',
        },
        {
          san: 'fxe5',
          why: 'White ignores the threat and takes on e5.',
        },
        {
          san: 'Nf3+',
          why: 'Double check: the knight and the queen both give check.',
          arrows: ['f3g1:r', 'c5g1:r'],
        },
        {
          san: 'Kh1',
          why: 'The only legal move.',
        },
        {
          san: 'Nxg5',
          why: 'Take the bishop that was pinning your knight.',
        },
        {
          san: 'exf6',
          why: 'White takes your f6 knight.',
        },
        {
          san: 'Qxc4',
          why: 'Now take the c4 bishop. You are a piece up.',
        },
        {
          san: 'fxg7',
          why: 'White grabs a pawn and attacks your rook.',
          arrows: ['g7h8:r'],
        },
        {
          san: 'Rg8',
          why: 'Save the rook. It takes on g7 next.',
          arrows: ['g8g7:r'],
        },
      ],
      plan: 'Take on g7, then develop with …d6 and …Be6 and castle long. You are a piece up: trade pieces and avoid tricks on f7. Stockfish about −4.3.',
    },
    {
      id: 'bi-oo-d4-bg5',
      name: '4.O-O Nf6 5.d4: 7.Bg5 Qe7 8.Nc3',
      group: '4.O-O',
      story: 'White avoids the trap with Nc3. Keep the knight out of d5 with …c6, and meet f4 with …d6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'd4', 'Bxd4', 'Nxd4', 'Nxd4', 'Bg5', 'Qe7',
        {
          san: 'Nc3',
          why: 'White develops and avoids the trap.',
        },
        {
          san: 'c6',
          why: 'Keep White\'s knight out of d5 and b5.',
          arrows: ['c6d5', 'c6b5'],
        },
        {
          san: 'f4',
          why: 'Now White opens the f-file.',
          arrows: ['f4e5:r'],
        },
        {
          san: 'd6',
          why: 'Guard e5 with a pawn and free your c8 bishop.',
          arrows: ['d6e5'],
        },
      ],
      plan:
        'Play …h6, …Be6 to trade the c4 bishop, and castle long if the kingside gets hot. Your knight on d4 is strong. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-oo-re1',
      name: '4.O-O Nf6 5.Re1 d6 6.c3',
      group: '4.O-O',
      story: 'White puts the rook on e1 and plays c3 and d4. Guard e5 with …d6, castle, and step back to b6 when d4 comes.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6',
        {
          san: 'Re1',
          why: 'White puts the rook behind the e4 pawn.',
          arrows: ['e1e4'],
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop.',
          arrows: ['d6e5'],
        },
        {
          san: 'c3',
          why: 'White prepares d4.',
          arrows: ['d2d4:b'],
        },
        {
          san: 'O-O',
          why: 'Castle before White opens the centre.',
        },
        {
          san: 'd4',
          why: 'White strikes in the centre, attacking your bishop.',
          arrows: ['d4c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Keep the bishop on its diagonal, still aiming at d4 and f2.',
          arrows: ['b6d4:r'],
          avoid: [
            {
              san: 'Nxe4',
              why: '7…Nxe4? 8.dxc5 and the knight has to take back on c5: two pawns are not enough for the bishop (Stockfish about +4).',
            },
            {
              san: 'exd4',
              why: '7…exd4?! 8.cxd4 gives White the full centre and gains time on your bishop (Stockfish about +0.5).',
            },
          ],
        },
      ],
      plan: 'Play …Bg4 to pin the f3 knight, …Re8 and …exd4 when it helps your pieces. If d5, the knight goes to e7 and g6. If White plays a slow move such as h3, the fork trick …Nxe4 and …d5 works. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-oo-re1-h3',
      name: '4.O-O Nf6 5.Re1 d6 6.h3',
      group: '4.O-O',
      story: 'White plays h3 before c3. Castle, and when c3 comes, step back to b6 before d4 hits the bishop.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'Re1', 'd6',
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4.',
          arrows: ['h3g4'],
        },
        {
          san: 'O-O',
          why: 'Castle. Your pieces are ready.',
        },
        {
          san: 'c3',
          why: 'White prepares d4.',
          arrows: ['d2d4:b'],
        },
        {
          san: 'Bb6',
          why: 'Step back before d4 comes with tempo.',
          arrows: ['b6f2:r'],
        },
      ],
      plan: 'Against d4, play …Re8 or …h6 and keep e5 well guarded; …exd4 only when it gains you something. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-oo-nc3',
      name: '4.O-O Nf6 5.Nc3 d6 6.h3',
      group: '4.O-O',
      story: 'White castles and develops the knight. Here the fork trick fails, so play …d6, and …a6 against h3.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6',
        {
          san: 'Nc3',
          why: 'White develops the knight: an Italian Four Knights with White already castled.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop.',
          arrows: ['d6e5'],
          avoid: [
            {
              san: 'Nxe4',
              why: '5…Nxe4? 6.Nxe4 d5 7.Nxc5! takes your bishop first, and you are a piece down (Stockfish about +5).',
            },
          ],
        },
        {
          san: 'h3',
          why: 'White stops …Bg4.',
          arrows: ['h3g4'],
        },
        {
          san: 'a6',
          why: 'Give the bishop a retreat on a7, out of reach of Na4.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7, castle and …h6. If Nd5, take it with …Nxd5. Stockfish about −0.1: level.',
    },
    {
      id: 'bi-oo-nc3-d3',
      name: '4.O-O Nf6 5.Nc3 d6 6.d3',
      group: '4.O-O',
      story: 'White plays d3: it is the quiet Italian Four Knights. Play …a6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6', 'Nc3', 'd6',
        {
          san: 'd3',
          why: 'White guards e4: the quiet Italian Four Knights.',
        },
        'a6',
      ],
      plan: 'This is the same position as 4.Nc3 Nf6 5.d3 d6 6.O-O a6: …Ba7, …h6 and castle.',
    },
    {
      id: 'bi-oo-b4',
      name: '4.O-O Nf6 5.b4',
      group: '4.O-O',
      story: 'An Evans Gambit with White already castled. Take, retreat to e7 and hold e5 with …d6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O', 'Nf6',
        {
          san: 'b4',
          why: 'An Evans Gambit with White already castled.',
        },
        {
          san: 'Bxb4',
          why: 'Take the pawn.',
        },
        {
          san: 'c3',
          why: 'White hits your bishop and prepares d4.',
          arrows: ['c3b4:r'],
        },
        {
          san: 'Be7',
          why: 'Retreat to e7, where the bishop is safe and guards your kingside.',
        },
        'd4', 'd6',
      ],
      plan: 'This is the same position as 4.b4 Bxb4 5.c3 Be7 6.O-O Nf6 7.d4 d6: castle, …Bg4 and …exd4 at the right moment.',
    },

    // ─────────────────────────────── 4.d3
    {
      id: 'bi-d3-oo',
      name: '4.d3 Nf6 5.O-O',
      group: '4.d3 — Giuoco Pianissimo',
      story: 'White plays the quietest setup. Play …Nf6 and …d6: it is the same position as 4.O-O Nf6 5.d3 d6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'd3',
          why: 'The Giuoco Pianissimo: White guards e4 and keeps the game slow.',
          arrows: ['d3e4'],
        },
        {
          san: 'Nf6',
          why: 'Develop the knight to its best square.',
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        'd6',
      ],
      plan: 'This is the same position as 4.O-O Nf6 5.d3 d6: see the 4.O-O lines.',
    },
    {
      id: 'bi-d3-c3',
      name: '4.d3 Nf6 5.c3',
      group: '4.d3 — Giuoco Pianissimo',
      story: 'White adds c3. Play …d6: it is the same position as 4.c3 Nf6 5.d3 d6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6',
        {
          san: 'c3',
          why: 'White adds c3, ready for d4 or b4.',
        },
        'd6',
      ],
      plan: 'This is the same position as 4.c3 Nf6 5.d3 d6: see the quiet 5.d3 lines.',
    },
    {
      id: 'bi-d3-nc3',
      name: '4.d3 Nf6 5.Nc3',
      group: '4.d3 — Giuoco Pianissimo',
      story: 'White develops the knight. Play …d6: it is the same position as 4.Nc3 Nf6 5.d3 d6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6',
        {
          san: 'Nc3',
          why: 'White develops the knight: an Italian Four Knights.',
        },
        'd6',
      ],
      plan: 'This is the same position as 4.Nc3 Nf6 5.d3 d6: see the 4.Nc3 lines.',
    },
    {
      id: 'bi-d3-bg5',
      name: '4.d3 Nf6 5.Bg5',
      group: '4.d3 — Giuoco Pianissimo',
      story: 'White pins your knight at once. Ask with …h6, develop with …d6, and against h3 play …a6 and …Ba7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6',
        {
          san: 'Bg5',
          why: 'White pins your f6 knight early.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop at once.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'White keeps the pin.',
        },
        {
          san: 'd6',
          why: 'Develop calmly. If the pin gets annoying, …g5 breaks it.',
          arrows: ['d6e5'],
        },
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4.',
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7, …Qe7 and …g5 when it suits you, then castle or keep the king in the centre. Stockfish about −0.5: slightly better for you.',
    },
    {
      id: 'bi-d3-bg5-nc3',
      name: '4.d3 Nf6 5.Bg5 h6 6.Bh4 d6 7.Nc3',
      group: '4.d3 — Giuoco Pianissimo',
      story: 'White develops the knight with the pin still on. Break it with …g5: it is the same position as the 4.Nc3 line.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6', 'Bg5', 'h6', 'Bh4', 'd6',
        {
          san: 'Nc3',
          why: 'White develops the knight.',
        },
        'g5',
      ],
      plan: 'This is the same position as 4.Nc3 Nf6 5.d3 d6 6.Bg5 h6 7.Bh4 g5: see the 4.Nc3 lines.',
    },
    {
      id: 'bi-d3-h3',
      name: '4.d3 Nf6 5.h3',
      group: '4.d3 — Giuoco Pianissimo',
      story: 'White stops …Bg4 at once. Play …d6, and castle after White castles.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6',
        {
          san: 'h3',
          why: 'White takes g4 away from your pieces.',
          arrows: ['h3g4'],
        },
        {
          san: 'd6',
          why: 'Guard e5 and keep it simple.',
          arrows: ['d6e5'],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        'O-O',
      ],
      plan: 'This is the same position as 4.O-O Nf6 5.d3 d6 6.h3 O-O: see the 4.O-O lines.',
    },
    {
      id: 'bi-d3-ng5',
      name: '4.d3 Nf6 5.Ng5',
      group: '4.d3 — Giuoco Pianissimo',
      story: 'White hits f7 with Ng5. Castle: the rook guards f7. Then …h6 kicks the knight back, and White has lost time.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6',
        {
          san: 'Ng5',
          why: 'White attacks f7 with the knight and the bishop.',
          arrows: ['g5f7:r', 'c4f7:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: the rook now guards f7.',
          arrows: ['f8f7'],
          avoid: [
            {
              san: 'Qe7',
              why: '5…Qe7? 6.Bxf7+ Kd8 wins a pawn, and your king has lost the right to castle (Stockfish about +1.2).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'h6',
          why: 'Kick the knight back now that f7 is safe.',
          arrows: ['h6g5:r'],
          detail:
            'A deliberate choice: 6…d5 is better (0.38 at the verify report\'s depth 22, 0.20 at depth 24), but after 7.exd5 the only good follow-up is the tricky 7…Bg4 (7…Nxd5 gives back most of the edge). …h6 simply sends the knight home, and you stay slightly better.',
        },
        {
          san: 'Nf3',
          why: 'The knight retreats.',
        },
        {
          san: 'd6',
          why: 'Guard e5. White has spent two moves on the knight for nothing.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Play …a6 and …Ba7, …Be6 and …Re8. Your …h6 is useful, and White has lost time. Stockfish about −0.3: slightly better for you.',
    },
    {
      id: 'bi-d3-be3',
      name: '4.d3 Nf6 5.Be3',
      group: '4.d3 — Giuoco Pianissimo',
      story: 'White offers to trade bishops at once. Step back to b6, and develop with …d6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd3', 'Nf6',
        {
          san: 'Be3',
          why: 'White offers a trade of the dark-squared bishops.',
          arrows: ['e3c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Keep your bishop. If White takes on b6, …axb6 opens the a-file for your rook.',
          arrows: ['b6e3'],
        },
        {
          san: 'Nc3',
          why: 'White develops.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Castle, then …Be6 to trade White\'s light-squared bishop, and …h6. Stockfish about −0.15: level.',
    },

    // ─────────────────────────────── 4.Nc3: Italian Four Knights
    {
      id: 'bi-nc3-bg5',
      name: '4.Nc3 Nf6 5.d3 d6 6.Bg5',
      group: '4.Nc3 — Italian Four Knights',
      story: 'White pins your knight. Ask with …h6, and after Bh4 break the pin with …g5: your king isn\'t castled, so it is safe.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'Nc3',
          why: 'White develops the knight.',
        },
        {
          san: 'Nf6',
          why: 'Develop the knight to its best square.',
        },
        {
          san: 'd3',
          why: 'White guards e4: the quiet Italian Four Knights.',
          arrows: ['d3e4'],
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop.',
          arrows: ['d6e5'],
        },
        {
          san: 'Bg5',
          why: 'White pins your f6 knight.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'h6',
          why: 'Ask the bishop.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'Bh4',
          why: 'White keeps the pin.',
        },
        {
          san: 'g5',
          why: 'Break the pin. Your king is still in the centre, so the pawn moves cost little.',
          arrows: ['g5h4:r'],
        },
        {
          san: 'Bg3',
          why: 'The bishop retreats.',
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7, so Na4 can\'t trade your bishop.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7, …Qe7 and …Bg4 or …Be6, and castle long if it is safe. The g5 pawn keeps White\'s knight out. Stockfish about −0.3: slightly better for you.',
    },
    {
      id: 'bi-nc3-nxg5',
      name: '4.Nc3 Nf6 5.d3 d6 6.Bg5 h6 7.Bh4 g5 8.Nxg5',
      group: '4.Nc3 — Italian Four Knights',
      story: 'White sacrifices a knight on g5 for two pawns and the pin. Take it, and hit the bishop with …Rg8: you are a piece up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'Nc3', 'Nf6', 'd3', 'd6', 'Bg5', 'h6', 'Bh4', 'g5',
        {
          san: 'Nxg5',
          why: 'A sacrifice: White gives a knight for two pawns and keeps the pin.',
        },
        {
          san: 'hxg5',
          why: 'Take the knight. You are a piece up.',
        },
        {
          san: 'Bxg5',
          why: 'White takes a second pawn and renews the pin.',
          arrows: ['g5f6:r'],
        },
        {
          san: 'Rg8',
          why: 'Attack the bishop with the rook on the open g-file.',
          arrows: ['g8g5:r'],
        },
      ],
      plan:
        'After h4, play …Bb4 to pin the c3 knight and take it, then …Be6 and …Qd7 or …Qe7 to unpin, and castle long. Your rook on the g-file is strong. Stockfish about −1.2: clearly better for you.',
    },
    {
      id: 'bi-nc3-h3',
      name: '4.Nc3 Nf6 5.d3 d6 6.h3',
      group: '4.Nc3 — Italian Four Knights',
      story: 'White stops …Bg4. Play …a6, so Na4 can\'t trade your bishop on White\'s terms.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'Nc3', 'Nf6', 'd3', 'd6',
        {
          san: 'h3',
          why: 'White stops …Bg4.',
          arrows: ['h3g4'],
        },
        {
          san: 'a6',
          why: 'Prepare …Ba7, so Na4 can\'t trade your bishop.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7, …h6 and castle, then …Be6. If Nd5, take it. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-nc3-be3',
      name: '4.Nc3 Nf6 5.d3 d6 6.Be3',
      group: '4.Nc3 — Italian Four Knights',
      story: 'White offers to trade bishops. Step back to b6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'Nc3', 'Nf6', 'd3', 'd6',
        {
          san: 'Be3',
          why: 'White offers to trade the dark-squared bishops.',
          arrows: ['e3c5:r'],
        },
        {
          san: 'Bb6',
          why: 'Keep your bishop: if Bxb6, …axb6 opens the a-file.',
          arrows: ['b6e3'],
        },
      ],
      plan: 'Castle, then …Be6 and …h6, or …Na5 to trade off the c4 bishop. Stockfish about −0.15: level.',
    },
    {
      id: 'bi-nc3-oo',
      name: '4.Nc3 Nf6 5.d3 d6 6.O-O',
      group: '4.Nc3 — Italian Four Knights',
      story: 'White castles. Play …a6 and …Ba7, then castle yourself.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'Nc3', 'Nf6', 'd3', 'd6',
        {
          san: 'O-O',
          why: 'White castles.',
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7: if Na4, the bishop drops back and stays.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7, …h6 and castle. If Nd5, take it with …Nxd5. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-nc3-castles',
      name: '4.Nc3 Nf6 5.O-O',
      group: '4.Nc3 — Italian Four Knights',
      story: 'White castles before d3. Play …d6: it is the same position as 4.O-O Nf6 5.Nc3 d6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'Nc3', 'Nf6',
        {
          san: 'O-O',
          why: 'White castles.',
        },
        'd6',
      ],
      plan: 'This is the same position as 4.O-O Nf6 5.Nc3 d6: see the 4.O-O lines.',
    },
    {
      id: 'bi-nc3-h3-early',
      name: '4.Nc3 Nf6 5.h3',
      group: '4.Nc3 — Italian Four Knights',
      story: 'White plays h3 first. Play …d6, and after d3 you are in the 6.h3 line.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'Nc3', 'Nf6',
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4.',
          arrows: ['h3g4'],
        },
        {
          san: 'd6',
          why: 'Guard e5.',
          arrows: ['d6e5'],
        },
        {
          san: 'd3',
          why: 'White guards e4.',
        },
        'a6',
      ],
      plan: 'This is the same position as 4.Nc3 Nf6 5.d3 d6 6.h3 a6: …Ba7, …h6 and castle.',
    },
    {
      id: 'bi-nc3-nxe5',
      name: '4.Nc3 Nf6 5.Nxe5?!',
      group: '4.Nc3 — Italian Four Knights',
      story: 'White tries the fork trick: Nxe5 and d4. It fails here: take the c4 bishop first, then castle. You are a piece for a pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'Nc3', 'Nf6',
        {
          san: 'Nxe5',
          why: 'A fork-trick try: after …Nxe5, d4 hits your knight and bishop.',
          arrows: ['d2d4:b'],
        },
        {
          san: 'Nxe5',
          why: 'Take the knight.',
        },
        {
          san: 'd4',
          why: 'The fork: the pawn attacks your knight and your bishop.',
          arrows: ['d4e5:r', 'd4c5:r'],
        },
        {
          san: 'Nxc4',
          why: 'Take the c4 bishop first. Now White can only win one piece back.',
          avoid: [
            {
              san: 'Bd6',
              why: '6…Bd6? 7.dxe5 Bxe5 gives the piece straight back: material is level (Stockfish about +0.2).',
            },
          ],
        },
        {
          san: 'dxc5',
          why: 'White takes your bishop.',
        },
        {
          san: 'O-O',
          why: 'Castle. You are a piece for a pawn up.',
          detail:
            'A deliberate choice: 7…d5, guarding the c4 knight, is a shade stronger (0.43 at the verify report\'s depth 22, 0.28 at depth 24). Castling first is the simplest way to keep the extra piece.',
        },
      ],
      plan: 'Bring the c4 knight back with …Na5 or …Ne5, then …d6 and …Re8. A piece for a pawn is a winning edge: Stockfish about −3.8.',
    },

    // ─────────────────────────────── 4.b4: Evans Gambit
    {
      id: 'bi-evans-bd3',
      name: 'Evans Gambit: 7.Bd3',
      group: '4.b4 — Evans Gambit',
      story: 'Take the pawn and retreat to e7. After d4, …Na5 hits the c4 bishop. If it drops to d3, hold e5 with …d6; the pawns come off and the game is level.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'b4',
          why: 'The Evans Gambit: White gives a pawn to gain time with c3 and d4.',
          arrows: ['b4c5:r'],
        },
        {
          san: 'Bxb4',
          why: 'Take the pawn.',
          detail: 'Declining with 4…Bb6 is playable, but Stockfish rates it about 0.4 worse. Accept, and give the pawn back later if it helps you castle.',
        },
        {
          san: 'c3',
          why: 'White hits your bishop and prepares d4.',
          arrows: ['c3b4:r'],
        },
        {
          san: 'Be7',
          why: 'Retreat to e7, where the bishop is safe and guards your kingside.',
          detail: '5…Ba5 is the other main move. On e7 the bishop can\'t be hit again, and it covers g5 and h4.',
        },
        {
          san: 'd4',
          why: 'White builds a big centre and attacks e5.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Na5',
          why: 'Attack the c4 bishop, White\'s best attacking piece.',
          arrows: ['a5c4:r'],
          avoid: [
            {
              san: 'd6',
              why: '6…d6?! 7.Qb3 hits f7 twice, and your king has to move (Stockfish about +0.5).',
            },
          ],
        },
        {
          san: 'Bd3',
          why: 'White keeps the bishop, aiming it at your kingside.',
        },
        {
          san: 'd6',
          why: 'Hold e5 with a pawn and free the c8 bishop.',
          arrows: ['d6e5'],
        },
        {
          san: 'dxe5',
          why: 'White trades in the centre.',
        },
        {
          san: 'dxe5',
          why: 'Recapture. White will win back the pawn.',
        },
        {
          san: 'Nxe5',
          why: 'White takes e5. Material is level.',
        },
        {
          san: 'Nf6',
          why: 'Develop and get ready to castle.',
        },
      ],
      plan: 'Castle, bring the a5 knight back with …Nc6 to swap off the e5 knight, …Bd6 and …Re8. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-evans-bd3-oo',
      name: 'Evans Gambit: 7.Bd3 d6 8.O-O',
      group: '4.b4 — Evans Gambit',
      story: 'White castles instead of taking on e5. Bring the knight back to c6: you keep the extra pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Be7', 'd4', 'Na5', 'Bd3', 'd6',
        {
          san: 'O-O',
          why: 'White castles first.',
        },
        {
          san: 'Nc6',
          why: 'The knight returns to the centre: with White\'s bishop on d3, it has nothing to do on a5.',
          arrows: ['a5c6'],
        },
      ],
      plan: 'Play …Nf6, castle and …Bg4. You keep the extra pawn for now, and White\'s centre is easy to hit. Stockfish about −0.4: slightly better for you.',
    },
    {
      id: 'bi-evans-nxe5',
      name: 'Evans Gambit: 7.Nxe5',
      group: '4.b4 — Evans Gambit',
      story: 'White grabs e5 and lets the c4 bishop go. Take it, strike with …d5, and recapture with the queen. Material is level and you have the bishop pair.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Be7', 'd4', 'Na5',
        {
          san: 'Nxe5',
          why: 'White grabs e5 and leaves the c4 bishop to be taken.',
        },
        {
          san: 'Nxc4',
          why: 'Take the bishop.',
        },
        {
          san: 'Nxc4',
          why: 'White recaptures.',
        },
        {
          san: 'd5',
          why: 'Strike the centre with tempo on the c4 knight.',
          arrows: ['d5c4:r', 'd5e4:r'],
        },
        {
          san: 'exd5',
          why: 'White takes.',
        },
        {
          san: 'Qxd5',
          why: 'Recapture with the queen, hitting the c4 knight and g2.',
          arrows: ['d5c4:r', 'd5g2:r'],
        },
        {
          san: 'Ne3',
          why: 'The knight retreats and hits your queen.',
          arrows: ['e3d5:r'],
        },
        {
          san: 'Qd8',
          why: 'Back home: the queen is safe and your pieces are free to develop.',
        },
      ],
      plan: 'Develop with …Nf6, castle and …Be6. You have the bishop pair and no weaknesses. Stockfish about −0.1: level.',
    },
    {
      id: 'bi-evans-bxf7',
      name: 'Evans Gambit: 7.Bxf7+',
      group: '4.b4 — Evans Gambit',
      story: 'White sacrifices on f7 and checks on h5. Go back to e8, block with …g6, and hit the queen with …Nf6 before taking on g6. You end a piece for two pawns up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Be7', 'd4', 'Na5',
        {
          san: 'Bxf7+',
          why: 'White sacrifices the bishop to drag your king out.',
        },
        {
          san: 'Kxf7',
          why: 'Take it.',
        },
        {
          san: 'Nxe5+',
          why: 'White grabs e5 with check.',
        },
        {
          san: 'Ke8',
          why: 'Go back to e8, the safest square.',
          avoid: [
            {
              san: 'Kf6',
              why: '8…Kf6?? 9.Qf3+ Ke6 10.Qf7+ Kd6 11.Qd5 is mate.',
            },
          ],
        },
        {
          san: 'Qh5+',
          why: 'White checks.',
        },
        {
          san: 'g6',
          why: 'Block with the pawn.',
          avoid: [
            {
              san: 'Kf8',
              why: '9…Kf8?? 10.Qf7 is mate.',
            },
          ],
        },
        {
          san: 'Nxg6',
          why: 'White takes on g6 and attacks your rook.',
          arrows: ['g6h8:r'],
        },
        {
          san: 'Nf6',
          why: 'Hit the queen first: your rook can wait.',
          arrows: ['f6h5:r'],
          avoid: [
            {
              san: 'hxg6',
              why: '10…hxg6?? 11.Qxh8 wins your rook (Stockfish about +4.8).',
            },
          ],
        },
        {
          san: 'Qxa5',
          why: 'White\'s queen escapes by grabbing your loose a5 knight.',
        },
        {
          san: 'hxg6',
          why: 'Take the knight. You are a piece for two pawns up.',
        },
      ],
      plan: 'Develop with …d6, …Bf5 or …Be6 and …Qd7, and use the open h-file. White\'s king is safer, but a piece is a lot. Stockfish about −3.8.',
    },
    {
      id: 'bi-evans-be2',
      name: 'Evans Gambit: 7.Be2',
      group: '4.b4 — Evans Gambit',
      story: 'White keeps the bishop on e2. Hold e5 with …d6; after the queen check, block with …c6 and the game is level.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Be7', 'd4', 'Na5',
        {
          san: 'Be2',
          why: 'The bishop steps back so it can\'t be traded.',
        },
        {
          san: 'd6',
          why: 'Hold e5 with a pawn.',
          arrows: ['d6e5'],
        },
        {
          san: 'dxe5',
          why: 'White trades in the centre.',
        },
        {
          san: 'dxe5',
          why: 'Recapture.',
        },
        {
          san: 'Qa4+',
          why: 'Check, and the queen hits your a5 knight.',
          arrows: ['a4e8:r', 'a4a5:r'],
        },
        {
          san: 'c6',
          why: 'Block the check. Now your queen guards the a5 knight along the diagonal.',
          arrows: ['d8a5'],
        },
        {
          san: 'Nxe5',
          why: 'White wins back the pawn.',
        },
        {
          san: 'Nf6',
          why: 'Develop and get ready to castle.',
        },
      ],
      plan: 'Castle, …Qc7 to hit e5, …Be6, and bring the a5 knight back via b7 or c4. Stockfish about 0.0: level.',
    },
    {
      id: 'bi-evans-oo',
      name: 'Evans Gambit: 6.O-O',
      group: '4.b4 — Evans Gambit',
      story: 'White castles before d4. Develop with …Nf6 and hold e5 with …d6: you keep the pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Be7',
        {
          san: 'O-O',
          why: 'White castles before d4.',
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'd4',
          why: 'White builds the centre.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'd6',
          why: 'Hold e5 with a pawn. You keep the extra pawn and a solid position.',
          arrows: ['d6e5'],
        },
      ],
      plan: 'Castle, then …Bg4 and …exd4 at the right moment. You are a pawn up and White\'s centre is a target. Stockfish about −0.8: clearly better for you.',
    },
    {
      id: 'bi-evans-qb3',
      name: 'Evans Gambit: 6.Qb3',
      group: '4.b4 — Evans Gambit',
      story: 'White hits f7 with queen and bishop. Guard it with …Nh6, then trade off the c4 bishop with …Na5 and …Nxc4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Be7',
        {
          san: 'Qb3',
          why: 'The queen hits f7 together with the bishop.',
          arrows: ['b3f7:r', 'c4f7:r'],
        },
        {
          san: 'Nh6',
          why: 'Guard f7 with the knight.',
          arrows: ['h6f7'],
          avoid: [
            {
              san: 'Nf6',
              why: '6…Nf6? 7.Bxf7+ Kf8 and your king is stuck in the middle (Stockfish about +0.5).',
            },
          ],
        },
        {
          san: 'd4',
          why: 'White attacks e5.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'Na5',
          why: 'Hit the queen and the c4 bishop.',
          arrows: ['a5b3:r', 'a5c4:r'],
        },
        {
          san: 'Qa4',
          why: 'The queen moves away and hits your a5 knight.',
          arrows: ['a4a5:r'],
        },
        {
          san: 'Nxc4',
          why: 'Take the bishop.',
        },
        {
          san: 'Qxc4',
          why: 'White recaptures.',
        },
        {
          san: 'exd4',
          why: 'Take on d4. You are a pawn up and White\'s centre is gone.',
        },
      ],
      plan: 'Castle, then …d6 and …Nf5 or …Ng4. If Bxh6 gxh6, your king is a little open, but you have the bishop pair and the extra pawn. Stockfish about −0.4: slightly better for you.',
    },

    // ─────────────────────────────── 4.d4
    {
      id: 'bi-d4-c3',
      name: '4.d4 exd4 5.c3',
      group: '4.d4',
      story: 'White offers a pawn with d4. Take it, and against c3 play …Nf6: you are back in the Classical.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'd4',
          why: 'White opens the centre at once, offering a pawn.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Take the pawn. If White plays c3, …Nf6 leads back to the Classical.',
          detail: '4…Bxd4 is about as good, but 4…exd4 keeps you in positions you already know.',
        },
        {
          san: 'c3',
          why: 'White offers a second pawn.',
        },
        {
          san: 'Nf6',
          why: 'Don\'t take on c3: develop and hit e4, reaching the Classical.',
          arrows: ['f6e4:r'],
          avoid: [
            {
              san: 'dxc3',
              why: '5…dxc3?! 6.Bxf7+! Kxf7 7.Qd5+ forks your king and the c5 bishop (Stockfish about +1).',
            },
          ],
        },
      ],
      plan: 'This is the same position as 4.c3 Nf6 5.d4 exd4: see the Classical lines.',
    },
    {
      id: 'bi-d4-ng5',
      name: '4.d4 exd4 5.Ng5',
      group: '4.d4',
      story: 'White hits f7 with knight and bishop. Guard it with …Nh6. If White sacrifices on f7 anyway, the pieces come off, you block the check with …g6, and the game is level.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd4', 'exd4',
        {
          san: 'Ng5',
          why: 'White hits f7 with the knight and the bishop.',
          arrows: ['g5f7:r', 'c4f7:r'],
        },
        {
          san: 'Nh6',
          why: 'Guard f7 with the knight.',
          arrows: ['h6f7'],
        },
        {
          san: 'Nxf7',
          why: 'White sacrifices on f7 anyway.',
        },
        {
          san: 'Nxf7',
          why: 'Take the knight.',
        },
        {
          san: 'Bxf7+',
          why: 'White takes back with check.',
        },
        {
          san: 'Kxf7',
          why: 'Take the bishop.',
        },
        {
          san: 'Qh5+',
          why: 'Check, and the queen eyes your c5 bishop.',
          arrows: ['h5c5:r'],
        },
        {
          san: 'g6',
          why: 'Block the check with the pawn.',
          avoid: [
            {
              san: 'Ke6',
              why: '8…Ke6?? 9.Qd5+ Ke7 10.Bg5+ wins your queen.',
            },
          ],
        },
        {
          san: 'Qxc5',
          why: 'White wins back the bishop. Material is level.',
        },
        {
          san: 'd6',
          why: 'Kick the queen and free your c8 bishop.',
          arrows: ['d6c5:r'],
        },
        {
          san: 'Qc4+',
          why: 'The queen checks and steps back.',
        },
        {
          san: 'Be6',
          why: 'Block with a developing move.',
        },
      ],
      plan: 'Play …Re8, …Kg7 and …Qf6. Your king is safe enough, and the d4 pawn cramps White. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-d4-oo',
      name: '4.d4 exd4 5.O-O',
      group: '4.d4',
      story: 'White castles, hoping for e5. Stop it with …d6. If White gambits c3 too, take it and develop: you are a pawn up for some activity.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'd4', 'exd4',
        {
          san: 'O-O',
          why: 'White castles and leaves the pawn for now.',
        },
        {
          san: 'd6',
          why: 'Stop e5 before it comes, and free your c8 bishop.',
          arrows: ['d6e5'],
          avoid: [
            {
              san: 'Nf6',
              why: '5…Nf6 6.e5 d5 7.exf6 dxc4 8.Re1+ is the sharp Max Lange Attack (Stockfish about +0.3).',
            },
          ],
        },
        {
          san: 'c3',
          why: 'White offers another pawn to open lines.',
        },
        {
          san: 'dxc3',
          why: 'Take it. You can give a pawn back later if you need to.',
        },
        {
          san: 'Nxc3',
          why: 'White recaptures and develops.',
        },
        {
          san: 'Nf6',
          why: 'Develop and get ready to castle.',
        },
      ],
      plan: 'Castle, then …Be6 or …Bg4 and …h6. You are a pawn up; White has quick development and pressure on f7, so get castled before grabbing anything else. Stockfish about −0.1: level.',
    },

    // ─────────────────────────────── Other 4th moves
    {
      id: 'bi-a3',
      name: '4.a3',
      group: 'Other 4th moves',
      story: 'White plays a3 to make room for Ba2. Develop as usual, and copy with …a6 when White plays h3.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'a3',
          why: 'A waiting move: it makes room for Ba2.',
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'd3',
          why: 'White guards e4.',
        },
        {
          san: 'd6',
          why: 'Guard e5 and free the c8 bishop.',
          arrows: ['d6e5'],
        },
        {
          san: 'h3',
          why: 'White stops …Bg4.',
        },
        {
          san: 'a6',
          why: 'Make room for …Ba7.',
          arrows: ['c5a7:b'],
        },
      ],
      plan: 'Play …Ba7, castle and …h6, then …Be6. The same calm setup as everywhere else. Stockfish about +0.1: level.',
    },
    {
      id: 'bi-h3',
      name: '4.h3',
      group: 'Other 4th moves',
      story: 'White plays h3 at once. Develop with …Nf6 and …d6: after d3 you are in the 4.d3 lines.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'h3',
          why: 'White stops …Bg4 and …Ng4 before anything else.',
          arrows: ['h3g4'],
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'd3',
          why: 'White guards e4.',
        },
        'd6',
      ],
      plan: 'This is the same position as 4.d3 Nf6 5.h3 d6: see the 4.d3 lines.',
    },
    {
      id: 'bi-bxf7',
      name: '4.Bxf7+?!',
      group: 'Other 4th moves',
      story: 'White sacrifices on f7 to win e5 with check. Take everything, step the king to f8 after Qh5+, and block the queen with …d5. You are a piece for two pawns up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'Bxf7+',
          why: 'A sacrifice: White gives the bishop to win e5 with check.',
        },
        {
          san: 'Kxf7',
          why: 'Take it.',
        },
        {
          san: 'Nxe5+',
          why: 'White takes e5 with check.',
        },
        {
          san: 'Nxe5',
          why: 'Take the knight too. You are two pieces for two pawns up for now.',
        },
        {
          san: 'Qh5+',
          why: 'White checks and will win back the e5 knight.',
          arrows: ['h5e5:r'],
        },
        {
          san: 'Kf8',
          why: 'Step aside, out of the checks.',
          detail: '6…Ke6 is about as strong, but it walks your king into the open. On f8 it is safe.',
          avoid: [
            {
              san: 'Ng6',
              why: '6…Ng6? 7.Qd5+ forks your king and the c5 bishop.',
            },
          ],
        },
        {
          san: 'Qxe5',
          why: 'White wins back a piece.',
        },
        {
          san: 'd5',
          why: 'Block the queen\'s attack on your c5 bishop and open the c8 bishop.',
          arrows: ['d5e4:r', 'c8f5:b'],
          detail: '7…d6 also guards the bishop and is what most club players choose, but Stockfish rates …d5 nearly a pawn better: it frees your pieces at once.',
        },
      ],
      plan: 'If d4, drop the bishop to b6 or d6. Develop with …Nf6 and …Qd6 or …Qe7 to offer a queen trade, then …Kf7 and …Re8. A piece for two pawns is a winning edge: Stockfish about −4.3.',
    },
    {
      id: 'bi-ng5',
      name: '4.Ng5?',
      group: 'Other 4th moves',
      story: 'White attacks f7, but the g5 knight is undefended. Take it with the queen, then grab g2 and e4: you end up a piece and three pawns ahead.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'Ng5',
          why: 'White attacks f7, but the knight has no defender.',
          arrows: ['g5f7:r'],
        },
        {
          san: 'Qxg5',
          why: 'Take the knight: nothing defends it.',
          arrows: ['d8g5'],
          avoid: [
            {
              san: 'Nh6',
              why: '4…Nh6 guards f7, but misses a free piece.',
            },
          ],
        },
        {
          san: 'd4',
          why: 'White attacks your bishop and opens the c1 bishop onto your queen.',
          arrows: ['c1g5:r', 'd4c5:r'],
        },
        {
          san: 'Qxg2',
          why: 'Take g2: the queen escapes and attacks the h1 rook.',
          arrows: ['g2h1:r'],
        },
        {
          san: 'Rf1',
          why: 'White saves the rook.',
        },
        {
          san: 'Qxe4+',
          why: 'Grab e4 with check.',
        },
        {
          san: 'Qe2',
          why: 'White blocks and offers a trade.',
        },
        {
          san: 'Qxe2+',
          why: 'Trade queens: with a piece up, swapping is good for you.',
        },
        {
          san: 'Bxe2',
          why: 'White recaptures.',
        },
        {
          san: 'Nxd4',
          why: 'Take the d4 pawn, which was attacking your bishop.',
        },
      ],
      plan: 'You are a piece and three pawns up. Develop with …d6, …Nf6 and …Be6, castle, and trade pieces. Stockfish about −9.',
    },
    {
      id: 'bi-nxe5',
      name: '4.Nxe5?',
      group: 'Other 4th moves',
      story: 'White grabs e5, hoping for the fork trick with d4. Check on b4 first, then take the c4 bishop: you are a piece for a pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'Nxe5',
          why: 'White grabs e5, hoping for d4 to fork your pieces.',
        },
        {
          san: 'Nxe5',
          why: 'Take the knight.',
        },
        {
          san: 'd4',
          why: 'The fork: the pawn attacks your knight and bishop.',
          arrows: ['d4e5:r', 'd4c5:r'],
        },
        {
          san: 'Bb4+',
          why: 'Save the bishop with check first.',
          arrows: ['b4e1:r'],
        },
        {
          san: 'c3',
          why: 'White blocks and attacks the bishop again.',
          arrows: ['c3b4:r'],
        },
        {
          san: 'Nxc4',
          why: 'Take the c4 bishop with your knight.',
        },
        {
          san: 'cxb4',
          why: 'White takes your bishop.',
        },
        {
          san: 'Ne7',
          why: 'Develop and get ready to castle. You are a piece for a pawn up.',
        },
      ],
      plan: 'Castle, then …d5 and …Nd6 or …Nb6. A whole piece for a pawn: Stockfish about −5.',
    },
    {
      id: 'bi-qe2',
      name: '4.Qe2',
      group: 'Other 4th moves',
      story: 'White guards e4 with the queen. Develop with …Nf6 and castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5',
        {
          san: 'Qe2',
          why: 'White guards e4 with the queen and keeps c3 or d3 for later.',
        },
        {
          san: 'Nf6',
          why: 'Develop and hit e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'c3',
          why: 'White prepares d4.',
        },
        {
          san: 'O-O',
          why: 'Castle. Next comes …d5 or …Re8, lining up against the queen on e2 once the e-file opens.',
        },
      ],
      plan: 'Play …d6 or …d5, …Re8 and …a6 with …Ba7. White\'s queen on e2 blocks the f1 bishop\'s way home. Stockfish about −0.4: slightly better for you.',
    },
  ],
};
