import type { Repertoire } from './types';
import { whiteE5SidelinesMeta } from './white-e5-sidelines.meta';
import { whiteTrunk } from './trunks';

export const whiteE5SidelinesRepertoire: Repertoire = {
  ...whiteE5SidelinesMeta,
  intro:
    'You keep the Four Knights move order: 3.Nc3 against 2…Nc6, and 3.Nc3 against the Petrov\'s 2…Nf6 too. Whenever Black answers with …Nf6 and …Nc6, you are in the Four Knights, and your Spanish, Scotch or Italian lines take over. ' +
    'When Black plays something else, one idea answers each third move: the fork trick, Nxe5 and d4, against …Bc5; Nd5 and c3 against …Bb4; and d4 against …d6 and the quiet moves. ' +
    'Against the second-move gambits you take what is offered and develop with gain of time: exd5 and Qe2 against the Elephant, Nxe5 against the Busch-Gass and the Latvian, and Nc3 with d4 against 2…Qf6.',
  principles: [
    {
      title: 'Keep the Four Knights move order',
      body: 'Nc3 develops and guards e4, so Black\'s …Nxe4 tricks rarely work. It also invites …Nf6, which is the Four Knights, where your main repertoires start. Against the Petrov, 3.Nc3 does the same job: after 3…Nc6 you are back in the Four Knights.',
    },
    {
      title: 'Against …Bc5: the fork trick',
      body: 'When the c6 knight is e5\'s only guard and Black\'s bishop stands on c5, Nxe5 takes the pawn. If …Nxe5, d4 forks the bishop and the knight. After …Bd6 dxe5 Bxe5 material is level, but your e- and f-pawns give you the freer game; if Black saves the bishop any other way, you come out a pawn or more up. Against the Petrov\'s 3…Bc5, where e5 has no guard at all, Nxe5 works too.',
    },
    {
      title: 'After …Bxf2+, take and castle by hand',
      body: 'Black\'s sharpest answer to the fork trick is …Bxf2+, Kxf2 and …Nxe5. Material is level. Play d4 to chase the knight, then Be2, Rf1 and Kg1: castling by hand. Meet …Qh4+ with g3, which hits the queen, and an early …Qf6+ with Kg1.',
    },
    {
      title: 'Against …Bb4: Nd5, then c3',
      body: 'The knight jumps to d5 and hits the bishop. While the bishop stays on b4 or a5, your d2 pawn is pinned, so there is no d3 or d4 yet, and no fork trick if you take on e5. c3 blocks the pin, takes d4 from Black\'s knight and gets d4 ready.',
    },
    {
      title: 'Against slow third moves: d4',
      body: 'After …d6, …a6, …h6, …Be7 or …g6, take the centre with d4. When Black takes, recapture with the knight and develop: Be3, Be2 or Bc4, castle. Against …Bg4, push past with d5.',
    },
    {
      title: 'Take the gambit pawns, then develop',
      body: 'The Elephant, the Busch-Gass and the Latvian give up a pawn for quick play. Take it, keep f2 guarded, and develop before you go looking for more. In the Latvian Black usually wins a pawn back on e4; then Nc3 hits it at once and you keep developing with gain of time. Black\'s king is usually the more exposed one.',
    },
  ],
  lines: [
    // ─────────────────────────────── 3...Bc5: the fork trick
    {
      id: 'w-3bc5',
      name: '3…Bc5 4.Nxe5 Nxe5 5.d4 Bd6: the fork trick',
      group: '3…Bc5 — the fork trick',
      story:
        'Black plays …Bc5 instead of …Nf6. Take on e5: if Black takes back, d4 forks the bishop and the knight. After …Bd6 dxe5 Bxe5, develop with Bd3 and chase the bishop with f4.',
      moves: [
        ...whiteE5SidelinesMeta.trunk,
        ...whiteTrunk.slice(3, 5),
        {
          san: 'Bc5',
          why: 'Black develops the bishop before the king\'s knight, so it isn\'t a Four Knights.',
          arrows: ['c5f2:r'],
          detail:
            'This is Black\'s most common way to avoid the Four Knights here. The bishop looks well placed, but now the c6 knight is e5\'s only guard.',
        },
        {
          san: 'Nxe5',
          why: 'The fork trick: take e5, because …Nxe5 runs into d4.',
          arrows: ['f3e5', 'd2d4:b'],
          detail:
            'Remember the pattern: knight takes, pawn forks. Black\'s sharpest reply is 4…Bxf2+, which costs you castling but not the game.',
          avoid: [
            {
              san: 'Bc4',
              why: 'The club favourite, but 4.Bc4 lets Black off the hook: after …Nf6 it is an ordinary, level game (Stockfish +0.1 against +0.75 for Nxe5).',
            },
          ],
        },
        {
          san: 'Nxe5',
          why: 'Black takes the knight and walks into the fork.',
        },
        {
          san: 'd4',
          why: 'The fork: the pawn hits the c5 bishop and the e5 knight together.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
        {
          san: 'Bd6',
          why: 'Black saves the bishop and guards the knight with it.',
          arrows: ['d6e5'],
        },
        {
          san: 'dxe5',
          why: 'Take the knight: you are a pawn up until …Bxe5.',
        },
        {
          san: 'Bxe5',
          why: 'Black takes back with the bishop: material is level.',
        },
        {
          san: 'Bd3',
          why: 'Develop, guard e4 and get ready to chase the bishop with f4.',
          arrows: ['d3e4', 'f2f4:b', 'f4e5:r'],
          detail:
            'Both sides have the bishop pair. Your trump is the pawns: Black has no e-pawn, so your e- and f-pawns can gain space, while Black\'s extra queenside pawn does little.',
        },
      ],
      plan:
        'Castle, then f4 drives the bishop off e5, and your e- and f-pawns take space. Black usually develops with …Nf6, …d6 and …O-O. Keep e4 guarded and don\'t rush: the edge is small but lasting (Stockfish about +0.5).',
    },
    {
      id: 'we5-bxd4-d6',
      name: '3…Bc5 4.Nxe5 Nxe5 5.d4 Bxd4 6.Qxd4 d6 7.Be3 Nf6 8.O-O-O',
      group: '3…Bc5 — the fork trick',
      story:
        'Black gives the bishop for your d-pawn. Take back with the queen, which hits the e5 knight. After …d6, develop with Be3 and castle long.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Nxe5', 'd4',
        {
          san: 'Bxd4',
          why: 'Black takes a pawn with the bishop rather than lose the knight.',
          detail: 'This is the most common reply to the fork at club level. Material comes out level, but Black is left without the dark-squared bishop and with a loose knight.',
        },
        {
          san: 'Qxd4',
          why: 'Take back: the queen hits the e5 knight, and if it moves, g7 drops too.',
          arrows: ['d4e5:r', 'g7:y'],
          detail: 'Material is level, but your queen rules the centre and Black\'s knight has few safe squares. Stockfish rates White about +2.4.',
        },
        {
          san: 'd6',
          why: 'Black guards the knight with a pawn.',
          arrows: ['d6e5'],
        },
        {
          san: 'Be3',
          why: 'Develop and get ready to castle queenside.',
          arrows: ['e1c1:b'],
          detail: 'Bd2 is just as good. The point is to bring the bishop out and castle long before you go after the knight.',
          avoid: [
            {
              san: 'f4',
              why: 'The club favourite, but 7.f4?! Qh4+ spoils it: after 8.Qf2 Qxf2+ 9.Kxf2 Ng4+ most of your edge is gone (Stockfish +0.8 against +2.2 for Be3).',
            },
          ],
        },
        {
          san: 'Nf6',
          why: 'Black develops the other knight and gets ready to castle.',
        },
        {
          san: 'O-O-O',
          why: 'Castle long: the rook lands on d1, behind your queen.',
          arrows: ['d1d4:b'],
        },
      ],
      plan:
        'You have more space and quicker development, and your queen and rook line up against d6 on the half-open d-file. Follow with Be2 and f3, then push the kingside pawns if Black castles short. Stockfish rates White about +2.7.',
    },
    {
      id: 'we5-bxd4-qf6',
      name: '3…Bc5 4.Nxe5 Nxe5 5.d4 Bxd4 6.Qxd4 Qf6 7.Nb5',
      group: '3…Bc5 — the fork trick',
      story: 'Black guards the knight with the queen. Jump to b5: Nxc7+ would fork the king and the rook, and Black has no good way to stop it.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Nxe5', 'd4', 'Bxd4', 'Qxd4',
        {
          san: 'Qf6',
          why: 'Black guards the e5 knight with the queen.',
          arrows: ['f6e5'],
        },
        {
          san: 'Nb5',
          why: 'Hit c7: Nxc7+ would fork the king and the a8 rook.',
          arrows: ['b5c7:r', 'e8:r', 'a8:r'],
          detail:
            'Nothing guards c7 yet; Black can cover it, but you keep a large advantage. If 7…Nf3+, gxf3: after …Qxd4 Nxd4 you are a knight up. Be3 is a quieter way to keep a big edge, but Nb5 is far stronger.',
        },
      ],
      plan:
        'Black is in trouble already. Against …Kd8, Qc5 hits c7 a second time, and the king has lost the right to castle. Against …c6, Nd6+ chases the king. Grab material with check when you can, then castle. Stockfish rates White about +6.',
    },
    {
      id: 'we5-bxd4-nc6',
      name: '3…Bc5 4.Nxe5 Nxe5 5.d4 Bxd4 6.Qxd4 Nc6 7.Qxg7',
      group: '3…Bc5 — the fork trick',
      story: 'Black hits your queen with …Nc6, but that leaves g7 unguarded. Take it, trade queens, and you are a pawn up with Black\'s kingside broken.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Nxe5', 'd4', 'Bxd4', 'Qxd4',
        {
          san: 'Nc6',
          why: 'The knight hits your queen, but it opens the d4–g7 diagonal, and nothing guards g7.',
          arrows: ['c6d4:r', 'g7:y'],
        },
        {
          san: 'Qxg7',
          why: 'Take g7: the queen now hits the h8 rook.',
          arrows: ['g7h8:r'],
        },
        {
          san: 'Qf6',
          why: 'Black offers a queen trade to save the rook.',
          arrows: ['f6g7:r'],
        },
        {
          san: 'Qxf6',
          why: 'Trade queens: a pawn up, you are happy to head for an ending.',
        },
        {
          san: 'Nxf6',
          why: 'Black takes back with the knight.',
        },
        {
          san: 'Bg5',
          why: 'Develop with a threat to the f6 knight; Nd5 comes next.',
          arrows: ['g5f6:r', 'c3d5:b'],
          detail: 'Nd5 would hit the f6 knight a second time and c7 too.',
        },
      ],
      plan:
        'You are a clean pawn up in a queenless middlegame, and Black\'s kingside pawns are broken. Nd5 and O-O-O bring everything into play. Stockfish rates White as winning.',
    },
    {
      id: 'we5-bb4',
      name: '3…Bc5 4.Nxe5 Nxe5 5.d4 Bb4 6.dxe5 Bxc3+ 7.bxc3',
      group: '3…Bc5 — the fork trick',
      story: 'Black saves the bishop with a pin and leaves the knight. Take it, and after …Bxc3+ bxc3 you are a pawn up with the bishop pair.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Nxe5', 'd4',
        {
          san: 'Bb4',
          why: 'Black pins your c3 knight, but leaves the e5 knight hanging.',
          arrows: ['b4c3:r', 'c3e1:r', 'd4e5:r'],
        },
        {
          san: 'dxe5',
          why: 'Capture on e5: you win back the piece and stay a pawn up.',
        },
        {
          san: 'Bxc3+',
          why: 'Black swaps the bishop for your knight with check.',
        },
        {
          san: 'bxc3',
          why: 'Take back: an extra pawn and the bishop pair make up for the doubled pawns.',
        },
      ],
      plan:
        'Develop with Bc4 or Bd3 and castle. Guard the e5 pawn with f4 against …Qe7, and meet …Qh4 with Qf3. Your bishops grow stronger as the position opens. Stockfish about +3.0.',
    },
    {
      id: 'we5-bb6',
      name: '3…Bc5 4.Nxe5 Nxe5 5.d4 Bb6 6.dxe5',
      group: '3…Bc5 — the fork trick',
      story: 'Black saves the bishop but leaves the knight to the d4 pawn. Take it: you are a pawn up, and the e5 pawn cramps Black.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Nxe5', 'd4',
        {
          san: 'Bb6',
          why: 'Black keeps the bishop on its diagonal but gives up the knight.',
        },
        {
          san: 'dxe5',
          why: 'Collect the knight: you are a pawn up, and the e5 pawn takes f6 and d6 from Black.',
          arrows: ['e5f6', 'e5d6'],
        },
      ],
      plan:
        'Hold e5 and f2 while you develop: Qf3 answers …Qh4, Bg5 pins a knight on e7, and Bf4 backs up e5. Castle long, and your rook lands on the d-file. Stockfish rates White about +3.4.',
    },

    // ─────────────────────────────── 3...Bc5 4.Nxe5 Bxf2+
    {
      id: 'we5-bxf2-d6',
      name: '3…Bc5 4.Nxe5 Bxf2+ 5.Kxf2 Nxe5 6.d4 Ng6 7.Be2 d6 8.Rf1',
      group: '3…Bc5 4.Nxe5 Bxf2+',
      story:
        'Black gives up the bishop for f2 and wins back the knight. Your king has moved, but you have the centre: chase the knight with d4, then castle by hand with Be2, Rf1 and Kg1.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5',
        {
          san: 'Bxf2+',
          why: 'Black gives the bishop to draw your king out before taking back on e5.',
          arrows: ['c5f2:r'],
          detail: 'This is nearly as common as 4…Nxe5 at club level. It isn\'t dangerous if you know the plan.',
        },
        {
          san: 'Kxf2',
          why: 'Take the bishop: Black wins the knight back, but your king is safe enough.',
          avoid: [
            {
              san: 'Ke2',
              why: '5.Ke2? blocks your own bishop and keeps the king in the middle for good (Stockfish about −2.2).',
            },
          ],
        },
        {
          san: 'Nxe5',
          why: 'Black takes the knight back: material is level.',
        },
        {
          san: 'd4',
          why: 'Take the centre and kick the knight with a pawn.',
          arrows: ['d4e5:r'],
          detail: 'With two centre pawns against one, and Black\'s knight about to be chased, you are better despite your king (Stockfish about +1.3). Now watch for checks on h4 and f6.',
        },
        {
          san: 'Ng6',
          why: 'The knight retreats to g6, out of the pawns\' reach for now.',
        },
        {
          san: 'Be2',
          why: 'Develop and clear f1: Rf1 and Kg1 will castle by hand.',
          arrows: ['h1f1:b', 'f2g1:b'],
          detail: '7.Bc4 is the popular move and also good (Stockfish about +0.9 against +1.2), but the bishop on e2 is safe from …d5 and helps guard your king.',
        },
        {
          san: 'd6',
          why: 'Black frees the c8 bishop.',
        },
        {
          san: 'Rf1',
          why: 'The rook takes the half-open f-file; Kg1 finishes castling by hand.',
          arrows: ['f2g1:b'],
        },
      ],
      plan:
        'Play Kg1 next, and your king is as safe as if you had castled, with the rook already on the half-open f-file aimed at f7. Then use your centre: h4–h5 harasses the g6 knight, or the queen goes to g3 via e1. Stockfish about +1.6.',
    },
    {
      id: 'we5-bxf2-n8e7',
      name: '3…Bc5 4.Nxe5 Bxf2+ 5.Kxf2 Nxe5 6.d4 Ng6 7.Be2 N8e7 8.h4',
      group: '3…Bc5 4.Nxe5 Bxf2+',
      story: 'Black develops the other knight to e7. Push the h-pawn: h5 drives the g6 knight back to f8.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Bxf2+', 'Kxf2', 'Nxe5', 'd4', 'Ng6', 'Be2',
        {
          san: 'N8e7',
          why: 'Black develops the knight to e7, out of the g6 knight\'s way.',
        },
        {
          san: 'h4',
          why: 'Threaten h5, which drives the g6 knight back.',
          arrows: ['h4h5:b', 'h5g6:r'],
          detail:
            'After h5 the knight has nowhere good to go: e5 is covered by the d4 pawn, f4 by the c1 bishop and h4 by the h1 rook, so it must retreat to f8. The h-pawn also brings the h1 rook to life.',
        },
      ],
      plan:
        'After …h6 h5 Nf8, Black\'s pieces are tangled. Qd3, Rf1 and Kg1 complete your development, and your pieces are ready if Black opens the centre with …d5. Stockfish rates White about +2.9.',
    },
    {
      id: 'we5-bxf2-be2-qh4',
      name: '3…Bc5 4.Nxe5 Bxf2+ 5.Kxf2 Nxe5 6.d4 Ng6 7.Be2 Qh4+ 8.g3',
      group: '3…Bc5 4.Nxe5 Bxf2+',
      story: 'Black checks from h4. Block with g3, which hits the queen, and Black has to retreat again.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Bxf2+', 'Kxf2', 'Nxe5', 'd4', 'Ng6', 'Be2',
        {
          san: 'Qh4+',
          why: 'Black checks, hoping to keep your king busy.',
          arrows: ['h4f2:r'],
        },
        {
          san: 'g3',
          why: 'Block with the pawn and gain time on the queen.',
          arrows: ['g3h4:r'],
          avoid: [
            {
              san: 'Kg1',
              why: '8.Kg1?! is safe but shuts in your h1 rook, and the queen stays on h4 (Stockfish +1.1 against +1.8 for g3).',
            },
            {
              san: 'Ke3',
              why: '8.Ke3? walks into the open and lets Black equalise (Stockfish +0.2 against +1.8 for g3).',
            },
          ],
        },
      ],
      plan:
        'The queen goes back to d8, e7 or f6; meet …Qf6+ with Kg2. Then h4–h5 drives the g6 knight, and Kg2 and Rf1 tuck your king away. Stockfish rates White about +1.8.',
    },
    {
      id: 'we5-bxf2-qf6',
      name: '3…Bc5 4.Nxe5 Bxf2+ 5.Kxf2 Nxe5 6.d4 Qf6+ 7.Kg1 Ng6 8.h4',
      group: '3…Bc5 4.Nxe5 Bxf2+',
      story: 'Black checks from f6. Step to g1, where the king is tucked away, then push the h-pawn: h5 hits the g6 knight and the h1 rook comes to life.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Bxf2+', 'Kxf2', 'Nxe5', 'd4',
        {
          san: 'Qf6+',
          why: 'Black checks and backs up the e5 knight.',
          arrows: ['f6f2:r', 'f6e5'],
        },
        {
          san: 'Kg1',
          why: 'Step to g1, where the king is tucked away.',
          detail: 'The h1 rook is shut in for now, but h4 and Rh3 bring it out.',
          avoid: [
            {
              san: 'Ke1',
              why: '7.Ke1?! keeps the king in the middle, where …Qh4+ comes with gain of time (Stockfish +1.9 against +3.8 for Kg1).',
            },
          ],
        },
        {
          san: 'Ng6',
          why: 'The knight gets out of the d4 pawn\'s way.',
        },
        {
          san: 'h4',
          why: 'Push the h-pawn: h5 will hit the g6 knight, and Rh3 can bring the h1 rook out.',
          arrows: ['h4h5:b', 'h1h3:b'],
          detail:
            '8…Nxh4? runs into 9.Nd5!, hitting the queen and c7 at once. Against 8…d6, Bg5 gains time on the queen.',
        },
      ],
      plan:
        'h5 drives the knight from g6, and Bg5 or Nd5 gains more time on Black\'s queen. Rh3 brings the h1 rook into play. Black is far behind in development: Stockfish rates White about +5.',
    },
    {
      id: 'we5-bxf2-qf6-nc6',
      name: '3…Bc5 4.Nxe5 Bxf2+ 5.Kxf2 Nxe5 6.d4 Qf6+ 7.Kg1 Nc6 8.e5',
      group: '3…Bc5 4.Nxe5 Bxf2+',
      story: 'After the check from f6, Black retreats the knight to c6. Kick the queen with e5: it has no good square left.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Bxf2+', 'Kxf2', 'Nxe5', 'd4', 'Qf6+', 'Kg1',
        {
          san: 'Nc6',
          why: 'The knight drops back to c6, where it hits d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'e5',
          why: 'Hit the queen with a pawn and take more space.',
          arrows: ['e5f6:r'],
          detail: 'The d4 pawn guards e5, so 8…Nxe5 9.dxe5 Qxe5 leaves Black a knight down for two pawns.',
        },
      ],
      plan:
        'Against …Qh4 or …Qg6, Nd5 hits c7 and keeps the queen on the run. Against …Qd8, develop with Bf4 and Qf3. Bring the h1 rook out later with h4 and Rh3. Stockfish rates White about +4.',
    },
    {
      id: 'we5-bxf2-nc6',
      name: '3…Bc5 4.Nxe5 Bxf2+ 5.Kxf2 Nxe5 6.d4 Nc6 7.Be2',
      group: '3…Bc5 4.Nxe5 Bxf2+',
      story: 'The knight drops back to c6 straight away. Develop with Be2 and castle by hand, as against …Ng6.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Bxf2+', 'Kxf2', 'Nxe5', 'd4',
        {
          san: 'Nc6',
          why: 'Black retreats the knight to c6 at once.',
        },
        {
          san: 'Be2',
          why: 'Develop and prepare Rf1 and Kg1.',
          arrows: ['h1f1:b'],
        },
      ],
      plan:
        'Castle by hand with Rf1 and Kg1, then Be3 and Qd2. Meet …Qh4+ with g3. Your two centre pawns against one give you the freer game: Stockfish rates White about +1.6.',
    },
    {
      id: 'we5-bxf2-qh4',
      name: '3…Bc5 4.Nxe5 Bxf2+ 5.Kxf2 Nxe5 6.d4 Qh4+ 7.g3',
      group: '3…Bc5 4.Nxe5 Bxf2+',
      story: 'Black checks from h4 before moving the knight. g3 hits the queen while d4 still hits the knight: Black can\'t save both.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Bxf2+', 'Kxf2', 'Nxe5', 'd4',
        {
          san: 'Qh4+',
          why: 'Black checks first and eyes the e4 pawn.',
          arrows: ['h4e4:r'],
        },
        {
          san: 'g3',
          why: 'Block with a pawn that hits the queen: the e5 knight is still attacked too.',
          arrows: ['g3h4:r', 'd4e5:r'],
          avoid: [
            {
              san: 'Kg1',
              why: '7.Kg1?! is safe, but it lets Black keep the queen on h4 and the knight on e5 (Stockfish +1.8 against +5.9 for g3).',
            },
            {
              san: 'Ke3',
              why: '7.Ke3? walks into …Ng4+ and more checks: Black is fine (Stockfish about −0.2).',
            },
          ],
        },
      ],
      plan:
        'After …Qf6+, block with Bf4: the e5 knight is attacked twice, and dxe5 wins it. After …Ng4+, play Kg2: the queen still has to move, and Black loses more material whichever way it goes. Stockfish rates White as winning.',
    },

    // ─────────────────────────────── 3...d6
    {
      id: 'we5-d6-nxd4',
      name: '3…d6 4.d4 exd4 5.Nxd4 Nxd4 6.Qxd4',
      group: '3…d6',
      story: 'Black holds e5 with …d6. Take the centre with d4; when Black swaps knights on d4, take back with the queen and castle long.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3',
        {
          san: 'd6',
          why: 'Black guards e5 with a pawn, as in the Philidor, with the knight already on c6.',
          arrows: ['d6e5'],
        },
        {
          san: 'd4',
          why: 'Strike in the centre: d4 hits e5 and opens lines for your pieces.',
          arrows: ['d4e5:r', 'c1h6:b'],
          detail: 'Bb5 first is just as good (Stockfish about +0.7 for both). d4 is the more direct plan.',
        },
        {
          san: 'exd4',
          why: 'Black gives up the centre.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture with the knight and keep a pawn on e4.',
          arrows: ['d4c6:r'],
        },
        {
          san: 'Nxd4',
          why: 'Black swaps knights.',
        },
        {
          san: 'Qxd4',
          why: 'Take back with the queen: it is strong in the centre.',
          arrows: ['d4g7:y'],
        },
      ],
      plan:
        'Develop fast: Bf4 or Be3, O-O-O and f3, then push the kingside pawns if Black castles short. Your queen and e4 pawn give you more space. If …c5 hits the queen, it can drop back to d3. Stockfish about +1.5.',
    },
    {
      id: 'we5-d6-nf6',
      name: '3…d6 4.d4 exd4 5.Nxd4 Nf6 6.Bb5: the Old Steinitz',
      group: '3…d6',
      story: 'Black develops with …Nf6. Pin the c6 knight with Bb5: this is the Old Steinitz, which your Spanish, Scotch and Philidor lines also reach.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'Nf6',
          why: 'Black develops and hits the e4 pawn.',
          arrows: ['f6e4:r', 'c3e4'],
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight, which your d4 knight already hits.',
          arrows: ['b5c6:r', 'd4c6:r'],
          detail:
            'Your Spanish (4.Bb5 d6 5.d4 exd4 6.Nxd4), Scotch and Philidor lines reach the same position. Don\'t let Black ignore the pin: after 6…Be7?, Nxc6 bxc6 Bxc6+ wins the a8 rook for a bishop, a pawn up too.',
        },
      ],
      plan:
        'This is the Old Steinitz, which you also know from your Spanish, Scotch and Philidor repertoires. After …Bd7, castle: Black is cramped, and Nxc6 or Re1 with f4 are your plans. Stockfish about +0.7.',
    },
    {
      id: 'we5-d6-bd7',
      name: '3…d6 4.d4 exd4 5.Nxd4 Bd7 6.Be3',
      group: '3…d6',
      story: 'Black develops the light-squared bishop first. Guard your d4 knight with Be3, then Qd2 and castle long.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'Bd7',
          why: 'Black develops the bishop and backs up the c6 knight.',
          arrows: ['d7c6'],
        },
        {
          san: 'Be3',
          why: 'Develop and guard the d4 knight.',
          arrows: ['e3d4'],
        },
      ],
      plan:
        'Play Qd2, f3 and O-O-O, or Be2 and O-O for a quieter game. If Black swaps on d4, take back with the bishop. Stockfish about +1.5.',
    },
    {
      id: 'we5-d6-bg4',
      name: '3…d6 4.d4 Bg4 5.d5 Nd4 6.Be3',
      group: '3…d6',
      story: 'Black pins your f3 knight with …Bg4. Push past with d5, and when the knight jumps to d4, challenge it with Be3.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'd6', 'd4',
        {
          san: 'Bg4',
          why: 'Black pins the f3 knight, one of d4\'s guards.',
          arrows: ['g4f3:r', 'f3d1:r'],
        },
        {
          san: 'd5',
          why: 'Push past: the c6 knight must move again, and you gain space.',
          arrows: ['d5c6:r'],
          detail: '5.Bb5 is a little stronger (Stockfish +1.1 against +0.9), but d5 is simpler: one pawn move, and Black\'s knight has to find a new home.',
          avoid: [
            {
              san: 'dxe5',
              why: 'The club favourite, but 5.dxe5?! dxe5 opens the d-file for a queen trade, and your edge shrinks (Stockfish about +0.5).',
            },
          ],
        },
        {
          san: 'Nd4',
          why: 'The knight jumps to d4 and hits your pinned f3 knight.',
          arrows: ['d4f3:r'],
        },
        {
          san: 'Be3',
          why: 'Challenge the d4 knight with a developing move.',
          arrows: ['e3d4:r'],
          detail: 'If 6…Nxf3+, take back with the g-pawn: gxf3 hits the g4 bishop at once.',
        },
      ],
      plan:
        'After …Nxf3+ gxf3, play Qd2 and O-O-O: your space and the half-open g-file make up for the doubled pawns. If Black leaves the knight on d4 with …a6 or …Be7, Bxd4 exd4 Qxd4 wins a pawn. Stockfish about +0.9.',
    },

    // ─────────────────────────────── 3...Bb4 4.Nd5
    {
      id: 'we5-bb4-bc5',
      name: '3…Bb4 4.Nd5 Bc5 5.c3 Nf6 6.Bc4 O-O 7.d4',
      group: '3…Bb4 4.Nd5',
      story: 'Black plays …Bb4 instead of …Nf6. Hit the bishop with Nd5, then c3 and d4. Against …Bc5 and …Nf6, guard the d5 knight with Bc4 first, then push d4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3',
        {
          san: 'Bb4',
          why: 'Black develops the bishop to b4, eyeing your c3 knight.',
          arrows: ['b4c3:r'],
        },
        {
          san: 'Nd5',
          why: 'Hit the bishop at once; c3 will follow to chase it again.',
          arrows: ['d5b4:r', 'c2c3:b'],
          detail:
            'Now your d2 pawn is pinned as long as the bishop stays on the a5–e1 diagonal, so there is no d3 or d4 until c3 has gone in. 4…Nd4? just loses a piece: Nxd4 exd4 Nxb4.',
        },
        {
          san: 'Bc5',
          why: 'The bishop steps back to the a7–g1 diagonal and eyes f2.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'c3',
          why: 'Take d4 from Black\'s knight and prepare d4 with gain of time on the bishop.',
          arrows: ['c3d4', 'd2d4:b'],
          detail: '5.Nxe5, the fork trick again, is a touch stronger (Stockfish about +0.8 against +0.7), but c3 gives you one plan against every bishop move.',
        },
        {
          san: 'Nf6',
          why: 'Black develops and hits your d5 knight and e4.',
          arrows: ['f6d5:r', 'f6e4:r'],
        },
        {
          san: 'Bc4',
          why: 'Develop and guard the d5 knight before you push d4.',
          arrows: ['c4d5', 'd2d4:b'],
          detail: 'If 6…Nxe4?, d4! hits the c5 bishop and opens lines against Black\'s king, which is still in the middle.',
          avoid: [
            {
              san: 'd4',
              why: '6.d4?! comes too early: after …exd4 cxd4 Nxd5 Black is comfortable (Stockfish +0.2 against +0.8 for Bc4).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'Black castles and waits.',
        },
        {
          san: 'd4',
          why: 'Now strike: d4 hits the c5 bishop and takes the centre.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
      ],
      plan:
        'After …exd4 cxd4 you have a big centre. If Black then swaps on d5 and checks on b4, Kf1 is fine: your king is safe behind the pawns, and the d5 pawn cramps Black. Stockfish about +1.1.',
    },
    {
      id: 'we5-bb4-bc5-nxe4',
      name: '3…Bb4 4.Nd5 Bc5 5.c3 Nf6 6.Bc4 Nxe4? 7.d4',
      group: '3…Bb4 4.Nd5',
      story: 'Black grabs e4, the most common club move here. Strike with d4: the c5 bishop is hit, and Black\'s king is still in the middle.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bb4', 'Nd5', 'Bc5', 'c3', 'Nf6', 'Bc4',
        {
          san: 'Nxe4',
          why: 'Black takes the e4 pawn, but falls behind in development.',
        },
        {
          san: 'd4',
          why: 'Hit the c5 bishop and open the centre while Black\'s king is still on e8.',
          arrows: ['d4c5:r', 'd4e5:r'],
        },
      ],
      plan:
        'After …Be7 dxe5, Black\'s pieces are pushed back and you keep a big lead in development. After …exd4, castle and bring a rook to e1 against the e4 knight. Stockfish about +3.1.',
    },
    {
      id: 'we5-bb4-ba5',
      name: '3…Bb4 4.Nd5 Ba5 5.c3',
      group: '3…Bb4 4.Nd5',
      story: 'The bishop drops back to a5 and keeps the pin on d2. Block it with c3: b4 is coming to chase the bishop again.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bb4', 'Nd5',
        {
          san: 'Ba5',
          why: 'The bishop keeps your d2 pawn pinned.',
          arrows: ['a5d2:r'],
        },
        {
          san: 'c3',
          why: 'Block the pin and get ready for b4, which chases the bishop again.',
          arrows: ['b2b4:b', 'b4a5:r'],
          avoid: [
            {
              san: 'Nxe5',
              why: '5.Nxe5? Nxe5 just loses a knight for a pawn: with d2 pinned there is no d4 fork (Stockfish about −3.5).',
            },
          ],
        },
      ],
      plan:
        'b4 chases the bishop to b6, a4 threatens a5 to chase it again, and d4 takes the centre. Against …Nf6, d4 at once is strong. Stockfish about +1.5.',
    },
    {
      id: 'we5-bb4-nf6',
      name: '3…Bb4 4.Nd5 Nf6 5.c3: the Schlechter Variation',
      group: '3…Bb4 4.Nd5',
      story: 'Black develops the knight and hits d5. Kick the bishop with c3, and if …Nxd5, exd5 leaves Black two pieces under attack.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bb4', 'Nd5',
        {
          san: 'Nf6',
          why: 'Black develops and hits your d5 knight.',
          arrows: ['f6d5:r'],
        },
        {
          san: 'c3',
          why: 'Kick the bishop and free your d-pawn.',
          arrows: ['c3b4:r'],
          avoid: [
            {
              san: 'Nxe5',
              why: '5.Nxe5? Nxd5! 6.Nxc6 dxc6 7.exd5 Qxd5 leaves Black\'s pieces far more active (Stockfish about −1.0).',
            },
          ],
        },
      ],
      plan:
        'If …Nxd5, exd5 hits the c6 knight while c3 hits the bishop: Black loses a piece. Against …Bc5, Bc4 reaches the 4…Bc5 line. Against …Be7, Bd3 and Bc2 keep e4 guarded before you castle and push d4. Against …Ba5, push d4 at once. Stockfish about +0.7.',
    },
    {
      id: 'we5-bb4-d6',
      name: '3…Bb4 4.Nd5 d6 5.c3',
      group: '3…Bb4 4.Nd5',
      story: 'Black guards e5 with …d6. Kick the bishop with c3, and d4 and b4 follow.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bb4', 'Nd5',
        {
          san: 'd6',
          why: 'Black guards e5 with a pawn and opens the c8 bishop.',
          arrows: ['d6e5'],
        },
        {
          san: 'c3',
          why: 'Kick the bishop; d4 and b4 will chase it further.',
          arrows: ['c3b4:r', 'd2d4:b'],
        },
      ],
      plan:
        'Push d4 next. After …exd4, b4 hits the bishop again, a4 follows, and you take back on d4 with the c-pawn. The bishop ends up on a7 and you have the centre. Stockfish about +1.8.',
    },

    // ─────────────────────────────── other third moves
    {
      id: 'we5-f5',
      name: '3…f5 4.d4 fxe4 5.Nxe5: the Winawer Defence',
      group: 'Other third moves',
      story: 'Black hits e4 with …f5. Open the centre with d4, and after …fxe4, Nxe5: Qh5+ is in the air.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3',
        {
          san: 'f5',
          why: 'Black hits e4 at once and opens the e8–h5 diagonal.',
          arrows: ['f5e4:r', 'e8h5:y'],
        },
        {
          san: 'd4',
          why: 'Open the centre while Black\'s king is exposed.',
          arrows: ['d4e5:r'],
          avoid: [
            {
              san: 'exf5',
              why: '4.exf5?! is the club favourite, but it lets Black develop with …Nf6 and …d5 (Stockfish +1.2 against +2.0 for d4).',
            },
          ],
        },
        {
          san: 'fxe4',
          why: 'Black grabs e4; now e5 has only the c6 knight to guard it.',
        },
        {
          san: 'Nxe5',
          why: 'Take e5: Qh5+ is threatened, and the c6 knight is hit too.',
          arrows: ['d1h5:r', 'e5c6:r'],
          avoid: [
            {
              san: 'Nxe4',
              why: '5.Nxe4?! d5 drives the knight back, and Black is fine (Stockfish about level).',
            },
          ],
        },
      ],
      plan:
        'Black\'s king is the target. Against …Nf6 or …Qe7, develop with Bc4 and Bf4, with Bf7+ in the air. Against …Bb4, Qh5+ g6 Nxc6: if …gxh5, Nxd8 swaps the queens, and Black\'s kingside pawns are in ruins. Stockfish about +2.6.',
    },
    {
      id: 'we5-a6',
      name: '3…a6 4.d4 exd4 5.Nxd4',
      group: 'Other third moves',
      story: 'Black spends a move stopping Bb5. Take the centre with d4, and recapture with the knight.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3',
        {
          san: 'a6',
          why: 'Black keeps your bishop off b5.',
          arrows: ['a6b5:r'],
        },
        {
          san: 'd4',
          why: 'Use the time to take the centre.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Black takes on d4.',
        },
        {
          san: 'Nxd4',
          why: 'Recapture with the knight: it stands well in the centre.',
          arrows: ['d4c6:r', 'd4f5'],
        },
      ],
      plan:
        'Develop with Be3, Be2 or Bc4, and castle. Against …Nf6, take on c6: after …dxc6 Qxd8+ Kxd8 the ending is comfortable, as Black can\'t castle; after …bxc6, e5 kicks the knight. Your e4 pawn and central knight give you more space. Stockfish about +0.9.',
    },
    {
      id: 'we5-h6',
      name: '3…h6 4.d4 exd4 5.Nxd4',
      group: 'Other third moves',
      story: 'Black stops Bg5 and Ng5 with …h6. Take the centre with d4, as against every slow third move.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3',
        {
          san: 'h6',
          why: 'Black keeps your pieces off g5.',
          arrows: ['h6g5:r'],
        },
        {
          san: 'd4',
          why: 'Answer a slow move by taking the centre.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Black swaps the e-pawn for your d-pawn.',
        },
        {
          san: 'Nxd4',
          why: 'Take back with the knight, keeping the e4 pawn.',
          arrows: ['d4c6:r'],
        },
      ],
      plan:
        'Develop with Be3 and Qd2 or f4, and castle. Against …Nf6, take on c6: after …dxc6, trade queens, and Black can\'t castle; after …bxc6, play Bd3 and O-O. Stockfish about +1.0.',
    },
    {
      id: 'we5-be7',
      name: '3…Be7 4.d4',
      group: 'Other third moves',
      story: 'Black puts the bishop on e7, a solid but passive set-up. Take the centre with d4.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3',
        {
          san: 'Be7',
          why: 'Black develops modestly, keeping f6 free for the knight.',
        },
        {
          san: 'd4',
          why: 'Claim the centre: the e7 bishop does nothing to stop it.',
          arrows: ['d4e5:r'],
        },
      ],
      plan:
        'After …exd4 Nxd4, develop with Be3, Be2 and O-O, or swap on c6 when it gives Black doubled pawns. After …d6, Bb5 pins the c6 knight and puts e5 under pressure. Stockfish about +0.7.',
    },
    {
      id: 'we5-g6',
      name: '3…g6 4.d4: the Steinitz Defence',
      group: 'Other third moves',
      story: 'Black prepares to fianchetto. Take the centre with d4 before the bishop reaches g7.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Nc3',
        {
          san: 'g6',
          why: 'Black prepares …Bg7, aiming at d4.',
          arrows: ['f8g7:b'],
        },
        {
          san: 'd4',
          why: 'Strike in the centre before Black\'s bishop is on g7.',
          arrows: ['d4e5:r'],
        },
      ],
      plan:
        'After …exd4 Nxd4 Bg7, guard the knight with Be3, then Qd2, f3 and O-O-O. Against …Nf6, take on c6 first: after …bxc6, e5 kicks the knight. Black\'s g7 bishop bites on your knight, so keep it guarded. Stockfish about +1.2.',
    },

    // ─────────────────────────────── 2...Nf6: the Petrov
    {
      id: 'w-petroff-transpose',
      name: '2…Nf6 3.Nc3 Nc6: back to the Four Knights',
      group: '2…Nf6 — the Petrov',
      story:
        'Black plays the Petrov with 2…Nf6. Guard e4 with Nc3, and after …Nc6 you are in the Four Knights, where your Spanish, Scotch and Italian lines take over.',
      moves: [
        'e4', 'e5', 'Nf3',
        {
          san: 'Nf6',
          why: 'The Petrov: Black counterattacks e4 instead of defending e5.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 and keep the Four Knights move order.',
          arrows: ['c3e4'],
          detail:
            'This is a deliberate choice: 3.Nxe5 is the main Petrov move and a little stronger (Stockfish +0.4 against +0.1), but it leads into Petrov theory. After Nc3, …Nc6 gives the Four Knights, and the other replies are covered here.',
        },
        {
          san: 'Nc6',
          why: 'Black defends e5: this is the Four Knights.',
          arrows: ['c6e5'],
        },
      ],
      plan:
        'This is the Four Knights position. Carry on with whichever system you play: 4.Bb5 (Spanish), 4.d4 (Scotch) or 4.Bc4 (Italian). Each has its own lines from here.',
    },
    {
      id: 'we5-pet-bc5',
      name: '2…Nf6 3.Nc3 Bc5 4.Nxe5 Nc6 5.Nxc6 dxc6 6.h3',
      group: '2…Nf6 — the Petrov',
      story: 'Black develops the bishop but leaves e5 unguarded. Take it, swap knights when …Nc6 hits yours, and keep Black\'s pieces off g4 with h3.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nf6', 'Nc3',
        {
          san: 'Bc5',
          why: 'Black develops actively, but nothing guards e5 now.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'Nxe5',
          why: 'Grab the pawn: e5 has no defender.',
          arrows: ['f3e5'],
          detail: 'Black\'s tricks don\'t work: 4…Nxe4? 5.Nxe4 leaves Black a knight down, and after 4…Bxf2+ 5.Kxf2 Black has given a bishop for a pawn. Black\'s best is 4…Bd4: retreat with 5.Nf3, and after …Bxc3 dxc3 Nxe4 the pawn is back, but you have the bishop pair and a clear edge.',
          avoid: [
            {
              san: 'Bc4',
              why: '4.Bc4?! develops, but it lets Black off: taking e5 is much stronger (Stockfish +0.1 against +1.1).',
            },
          ],
        },
        {
          san: 'Nc6',
          why: 'Black develops and hits your e5 knight.',
          arrows: ['c6e5:r'],
        },
        {
          san: 'Nxc6',
          why: 'Swap knights: you stay a pawn up, and Black\'s c-pawns will be doubled.',
        },
        {
          san: 'dxc6',
          why: 'Black takes back with the d-pawn, opening the d-file for the queen.',
          arrows: ['d8d2:r'],
        },
        {
          san: 'h3',
          why: 'Keep Black off g4: …Ng4 would hit f2 with the knight and the bishop together.',
          arrows: ['g4:r', 'c5f2:y'],
          detail: 'Black has quick development for the pawn, so take away the best squares first. d3, Be2 and O-O follow.',
        },
      ],
      plan:
        'You are a pawn up. Guard f2 first (Qf3 answers …Qd4), then d3, Be2 or Be3 to trade Black\'s good bishop, and castle. Black\'s activity fades as you develop: Stockfish rates White about +2.3.',
    },
    {
      id: 'we5-pet-bb4-bxc3',
      name: '2…Nf6 3.Nc3 Bb4 4.Nxe5 Bxc3 5.dxc3',
      group: '2…Nf6 — the Petrov',
      story: 'Black pins nothing but swaps on c3 to win e4 back later. Take back with the d-pawn: lines open for your bishop and queen.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nf6', 'Nc3',
        {
          san: 'Bb4',
          why: 'Black eyes your c3 knight, the guard of e4.',
          arrows: ['b4c3:r', 'f6e4:r'],
        },
        {
          san: 'Nxe5',
          why: 'Pick up e5, which nothing guards.',
          detail: 'Black usually wins e4 back later, but you keep a small edge and the bishop pair.',
        },
        {
          san: 'Bxc3',
          why: 'Black removes the guard of e4.',
        },
        {
          san: 'dxc3',
          why: 'Take back with the d-pawn: the d-file and the c1 bishop\'s diagonal open at once.',
          arrows: ['c1h6:b', 'd1d7:b'],
          avoid: [
            {
              san: 'Nxf7',
              why: '5.Nxf7? Kxf7 6.bxc3 leaves you a piece down for two pawns (Stockfish about −3.6).',
            },
            {
              san: 'bxc3',
              why: '5.bxc3?! keeps the d-file shut and your c1 bishop behind the d2 pawn (Stockfish +0.1 against +0.5).',
            },
          ],
        },
      ],
      plan:
        'If …Nxe4, Qg4 hits the knight and g7 together. If …Qe7, drop the knight back to f3, and after …Qxe4+ block with Be2 and castle. If …d6, retreat the knight to f3 or d3. The bishop pair gives you a small, lasting edge: Stockfish about +0.5.',
    },
    {
      id: 'we5-pet-bb4-oo',
      name: '2…Nf6 3.Nc3 Bb4 4.Nxe5 O-O 5.Be2',
      group: '2…Nf6 — the Petrov',
      story: 'Black castles and plans …Re8 to win e4 back. Develop with Be2, then Nd3 to hit the bishop.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nf6', 'Nc3', 'Bb4', 'Nxe5',
        {
          san: 'O-O',
          why: 'Black castles and gets ready for …Re8 against e4 and your knight.',
          arrows: ['f8e8:b'],
        },
        {
          san: 'Be2',
          why: 'Develop and get ready to castle.',
          arrows: ['e1g1:b'],
        },
      ],
      plan:
        'After …Re8, Nd3 hits the b4 bishop and steps off the e-file. Black usually swaps on c3 and wins e4 back with …Nxe4; take back dxc3, castle and use the bishop pair. Stockfish about +0.5.',
    },
    {
      id: 'we5-pet-d6',
      name: '2…Nf6 3.Nc3 d6 4.d4: into the Philidor',
      group: '2…Nf6 — the Petrov',
      story: 'Black holds e5 with …d6. Take the centre with d4: this is your Philidor repertoire.',
      moves: [
        'e4', 'e5', 'Nf3', 'Nf6', 'Nc3',
        {
          san: 'd6',
          why: 'Black holds e5 with a pawn, as in the Philidor.',
          arrows: ['d6e5'],
        },
        {
          san: 'd4',
          why: 'Take the centre, reaching your Philidor\'s 3.d4 Nf6 4.Nc3.',
          arrows: ['d4e5:r'],
        },
      ],
      plan:
        'This is the Philidor position from your Philidor repertoire (2…d6 3.d4 Nf6 4.Nc3). After …exd4 Nxd4 you are in its main lines; after …Nbd7 it is the Lion, where Bc4 and O-O come next.',
    },

    // ─────────────────────────────── 2...d5: the Elephant Gambit
    {
      id: 'we5-elephant',
      name: '2…d5 3.exd5 e4 4.Qe2 Nf6 5.d3: the Elephant Gambit',
      group: '2…d5 — the Elephant Gambit',
      story: 'Black gambits with …d5 and pushes …e4. Pin the pawn with Qe2, so it can\'t take your knight, and hit it again with d3.',
      moves: [
        'e4', 'e5', 'Nf3',
        {
          san: 'd5',
          why: 'The Elephant Gambit: Black strikes back in the centre and leaves e5 hanging.',
          arrows: ['d5e4:r'],
        },
        {
          san: 'exd5',
          why: 'Take the pawn; e5 is still loose.',
          arrows: ['f3e5:r'],
          detail: '3.Nxe5 is also good (Stockfish +0.8 against +1.0).',
        },
        {
          san: 'e4',
          why: 'Black pushes past and hits your knight.',
          arrows: ['e4f3:r'],
        },
        {
          san: 'Qe2',
          why: 'Pin the e4 pawn to the king: it can\'t take your knight.',
          arrows: ['e2e4:r', 'e4e8:y'],
          detail: 'The knight is safe on f3, because exf3 would leave Black\'s king in check. Don\'t retreat it: the knight belongs on f3.',
          avoid: [
            {
              san: 'Nd4',
              why: '4.Nd4? Qxd5 and Black\'s queen is active, with an easy game (Stockfish about −0.1).',
            },
            {
              san: 'Ne5',
              why: '4.Ne5?! Qxd5 wins the pawn back, and your knight is loose on e5 (Stockfish +0.2 against +1.2 for Qe2).',
            },
          ],
        },
        {
          san: 'Nf6',
          why: 'Black guards the e4 pawn and develops.',
          arrows: ['f6e4'],
        },
        {
          san: 'd3',
          why: 'Hit the e4 pawn a second time.',
          arrows: ['d3e4:r', 'e2e4:r'],
          avoid: [
            {
              san: 'd4',
              why: '5.d4?! looks natural, but after …Qxd5 Black\'s queen sits well, and your edge is gone (Stockfish about −0.3).',
            },
          ],
        },
      ],
      plan:
        'Against …Qxd5, Nbd2 adds a third attacker and dxe4 wins the pawn. Against …Bb4+, c3 gains more time on the bishop. Offer a queen trade when it suits you: a pawn up, endings are good for you. Stockfish about +1.3.',
    },
    {
      id: 'we5-elephant-qxd5',
      name: '2…d5 3.exd5 Qxd5 4.Nc3',
      group: '2…d5 — the Elephant Gambit',
      story: 'Black takes back with the queen. Develop with Nc3, gaining time on it.',
      moves: [
        'e4', 'e5', 'Nf3', 'd5', 'exd5',
        {
          san: 'Qxd5',
          why: 'Black takes back with the queen, which stands exposed in the centre.',
        },
        {
          san: 'Nc3',
          why: 'Develop with gain of time on the queen.',
          arrows: ['c3d5:r'],
        },
      ],
      plan:
        'The queen must move again, and the e5 pawn needs guarding. Bc4 or Bb5+, O-O, d4 and Re1 open the centre while Black is still developing. Stockfish about +1.4.',
    },

    // ─────────────────────────────── other second moves
    {
      id: 'we5-busch-gass',
      name: '2…Bc5 3.Nxe5: the Busch-Gass Gambit',
      group: 'Other second moves',
      story: 'Black develops the bishop and leaves e5 hanging. Take it, keep an eye on f2, and gain time on the c5 bishop with d4 when you can.',
      moves: [
        'e4', 'e5', 'Nf3',
        {
          san: 'Bc5',
          why: 'The Busch-Gass Gambit: Black develops but leaves e5 unguarded.',
          arrows: ['c5f2:r'],
        },
        {
          san: 'Nxe5',
          why: 'Accept the gambit: e5 is simply loose.',
          detail: 'Black\'s only play is against f2. Never meet 3…Bxf2+ with 4.Ke2?: take the bishop with 4.Kxf2.',
        },
      ],
      plan:
        'Against …Qh4, …Qe7 or …Nf6, d4 gains time on the c5 bishop (after …Qh4 d4 Qxe4+, block with Be3). Against …d6 or …Nc6, which hit your knight, drop it back to f3 first. Then develop with Bd3 and O-O. Stockfish rates White about +2.2.',
    },
    {
      id: 'we5-mcconnell',
      name: '2…Qf6 3.Nc3 c6 4.d4 exd4 5.Bg5 Qg6 6.Qxd4',
      group: 'Other second moves',
      story: 'Black guards e5 with the queen. Develop with Nc3 and open the centre with d4, then chase the queen with Bg5 before taking back on d4.',
      moves: [
        'e4', 'e5', 'Nf3',
        {
          san: 'Qf6',
          why: 'Black guards e5 with the queen and takes f6 from the g8 knight.',
          arrows: ['f6e5'],
        },
        {
          san: 'Nc3',
          why: 'Develop and threaten Nd5, hitting the queen and c7.',
          arrows: ['c3d5:b', 'd5f6:r', 'd5c7:r'],
        },
        {
          san: 'c6',
          why: 'Black takes d5 away from your knight.',
          arrows: ['c6d5'],
        },
        {
          san: 'd4',
          why: 'Open the centre while Black\'s queen blocks the f6 square.',
          arrows: ['d4e5:r'],
        },
        {
          san: 'exd4',
          why: 'Black takes on d4, leaving the queen open to Bg5.',
        },
        {
          san: 'Bg5',
          why: 'Hit the queen with the bishop before taking back on d4.',
          arrows: ['g5f6:r'],
          avoid: [
            {
              san: 'Nxd4',
              why: '5.Nxd4?! is natural but slow: chase the queen with Bg5 first (Stockfish +1.4 against +3.5).',
            },
          ],
        },
        {
          san: 'Qg6',
          why: 'The queen goes to g6, where it eyes e4 and your g5 bishop.',
          arrows: ['g6e4:r', 'g6g5:r'],
        },
        {
          san: 'Qxd4',
          why: 'Recapture with the queen, which keeps the f3 knight guarding g5.',
          arrows: ['d4g7:y', 'f3g5'],
          avoid: [
            {
              san: 'Nxd4',
              why: '6.Nxd4?? Qxg5: the knight has left f3, so nothing guards the bishop (Stockfish about −5.5).',
            },
          ],
        },
      ],
      plan:
        'You lead in development and Black\'s queen is a target. Castle long, put a rook on d1 or e1, and push h4–h5 to harass the queen. Stockfish rates White as winning.',
    },
    {
      id: 'we5-latvian',
      name: '2…f5 3.Nxe5 Qf6 4.d4 d6 5.Nc4: the Latvian Gambit',
      group: 'Other second moves',
      story: 'Black hits e4 with …f5. Take e5, guard the knight with d4, and when …d6 kicks it, drop back to c4.',
      moves: [
        'e4', 'e5', 'Nf3',
        {
          san: 'f5',
          why: 'The Latvian Gambit: Black hits e4 at once and opens the king\'s diagonal.',
          arrows: ['f5e4:r', 'e8h5:y'],
        },
        {
          san: 'Nxe5',
          why: 'Capture on e5 and eye h5: the f5 pawn can wait.',
          arrows: ['d1h5:b'],
          detail: '3.exf5 is also playable, but after …e4 your knight has to move again.',
        },
        {
          san: 'Qf6',
          why: 'Black hits the knight and backs up the f5 pawn.',
          arrows: ['f6e5:r', 'f6f5'],
        },
        {
          san: 'd4',
          why: 'Guard the knight with a pawn and take the centre.',
          arrows: ['d4e5'],
        },
        {
          san: 'd6',
          why: 'Black kicks the knight.',
          arrows: ['d6e5:r'],
        },
        {
          san: 'Nc4',
          why: 'Retreat to c4: the knight eyes d6 and e3, and can\'t be hit by …fxe4.',
          arrows: ['c4d6', 'c4e3'],
          avoid: [
            {
              san: 'Nf3',
              why: '5.Nf3? fxe4 hits the knight again, and …Qxd4 follows: Black is fine (Stockfish about −0.1).',
            },
          ],
        },
      ],
      plan:
        'After …fxe4, Nc3 hits the e4 pawn, and Ne3 follows. Black\'s king has no safe home, and your pieces come out quickly. Stockfish about +2.2.',
    },
    {
      id: 'we5-latvian-nf6',
      name: '2…f5 3.Nxe5 Nf6 4.Bc4',
      group: 'Other second moves',
      story: 'Black develops with …Nf6. Aim at f7 and g8 with Bc4: if …fxe4, Nf7 forks the queen and the h8 rook.',
      moves: [
        'e4', 'e5', 'Nf3', 'f5', 'Nxe5',
        {
          san: 'Nf6',
          why: 'Black develops the knight and hits e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Bc4',
          why: 'Aim at f7 and g8, so Black\'s king can\'t settle.',
          arrows: ['c4g8:r', 'e5f7:b'],
          detail: 'If 4…fxe4, Nf7 forks the queen and the h8 rook.',
        },
      ],
      plan:
        'Black\'s best is …Qe7. Then d4 and O-O: your knight on e5 is firmly placed, and Black\'s king is stuck in the middle. Stockfish about +2.3.',
    },
  ],
};
