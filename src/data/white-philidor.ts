import type { Repertoire } from './types';
import { whitePhilidorMeta } from './white-philidor.meta';
import { steinitzExd4, steinitzExd4Plan } from './steinitz';

export const whitePhilidorRepertoire: Repertoire = {
  ...whitePhilidorMeta,
  intro:
    'Against 2…d6 you play 3.d4 and take the centre. If Black gives it up with 3…exd4, take back with the knight, develop with Nc3 and Be2, and castle. Then f4 and Bf3 take space, and the d6 pawn is a lasting target. ' +
    'If Black holds e5 with …Nf6 and …Nbd7, develop with Nc3, Bc4 and O-O, and keep an eye on f7. ' +
    'The early sidelines (3…Bg4, 3…f5, 3…f6, 3…Be7, 3…h6) each have a concrete punishment.',
  principles: [
    {
      title: 'Take the centre with d4',
      body: 'The d6 pawn holds e5 but shuts in the f8 bishop. 3.d4 asks Black at once: give up the centre with …exd4, or hold e5 with pieces and accept less room.',
    },
    {
      title: 'Knight back to d4, then Nc3',
      body: 'After …exd4, Nxd4 puts a knight in the centre, and Nc3 guards e4 so that …Nf6 hits nothing. Only then do the bishops come out.',
    },
    {
      title: 'd6 is weak, d5 is yours',
      body: 'After …exd4, d6 is Black\'s weak point and d5 is a good square for your knight. If Black plays …c5 before castling, d6 loses its last pawn guard, and Bb5+ with a knight jump to f5 hits it at once.',
    },
    {
      title: 'Be2, castle, then f4 and Bf3',
      body: 'Against …Be7 and …O-O, develop with Be2 and castle short. Then f4 and Bf3 take space on the kingside, with e5 or g4 to come. If …c5 kicks the knight, drop it back to f3; if …Nbd7 shuts in Black\'s bishop, jump to f5.',
    },
    {
      title: 'Trade queens when e5 drops',
      body: 'Against slow third moves (…Bg4, …Be7, …h6), dxe5 and …dxe5 Qxd8+ often leave e5 with no guard: Nxe5 wins a clean pawn in a queenless game.',
    },
    {
      title: 'Watch f7, but don\'t force it',
      body: 'Bc4 and Qb3 aim at f7, which only Black\'s king guards early on, and many club mistakes lose a pawn there. But in the Lion, an early Ng5 or Bxf7+ against a well-placed Black backfires.',
    },
  ],
  lines: [
    // ─────────────────────────────── 3...exd4 main line
    {
      id: 'wp-main',
      name: '3…exd4 4.Nxd4 Nf6 5.Nc3 Be7 6.Be2 O-O 7.O-O c5 8.Nf3: the main line',
      group: '3…exd4 — main line',
      story:
        'Black gives up the centre. Take back with the knight, develop with Nc3 and Be2, and castle. When …c5 kicks the knight, drop it back to f3: d6 is weak, and d5 is a hole you can use.',
      moves: [
        ...whitePhilidorMeta.trunk,
        {
          san: 'd4',
          why: 'Hit e5 at once and take the centre.',
          arrows: ['d4e5:r', 'f3e5:r'],
          detail:
            '3.Bc4 is the most popular club move, but d4 is stronger. Black must either give up the centre with …exd4 or hold e5 with pieces, and both leave Black with less room.',
        },
        {
          san: 'exd4',
          why: 'Black gives up the centre to free the pieces.',
        },
        {
          san: 'Nxd4',
          why: 'Take back with the knight, which stands well in the centre.',
          arrows: ['d4b5:b', 'd4f5:b'],
          detail:
            '4.Qxd4 is also playable, but …Nc6 would gain time on the queen. From d4 the knight can jump to b5 or f5, the squares from which it hits d6 later.',
        },
        {
          san: 'Nf6',
          why: 'Black develops and attacks e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 with a developing move.',
          arrows: ['c3e4', 'c3d5'],
        },
        {
          san: 'Be7',
          why: 'Black develops the bishop and gets ready to castle.',
        },
        {
          san: 'Be2',
          why: 'Develop the bishop and get ready to castle.',
          arrows: ['e1g1:b'],
          detail:
            '6.Bf4 with Qd2 and O-O-O is the sharper option and a little stronger (Stockfish about +0.5 against +0.4). Be2 and O-O keep the game simple: your king is safe, and you still have more space.',
        },
        {
          san: 'O-O',
          why: 'Black castles.',
        },
        {
          san: 'O-O',
          why: 'Castle. Next comes f4 and Bf3, taking space on the kingside.',
          arrows: ['f2f4:b', 'e2f3:b'],
          detail:
            'Against most of Black\'s seventh moves the plan is the same: f4 and Bf3 for space, then a bishop to e3 and a rook to e1 or d1, with e5 or g4 once everything is ready. Black wants …Re8, …Bf8 and a break with …c5 or …d5, so keep d5 under control.',
        },
        {
          san: 'c5',
          why: 'Black kicks your knight, but d6 loses its last pawn guard and d5 becomes a hole.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Nf3',
          why: 'Drop back to f3, where the knight is safe.',
          avoid: [
            {
              san: 'Ndb5',
              why: '8.Ndb5?! looks at d6, but after 8…a6 9.Na3 b5 the knight is stranded on the edge and Black is better (Stockfish about −0.3).',
            },
          ],
        },
      ],
      plan:
        '…c5 has left a hole on d5 and a weak pawn on d6. Regroup with Re1, h3 and Bf1, then bring the c1 bishop to f4 to press on d6, or to g5 to swap off a defender, and put a knight on d5 when it gains something: no Black pawn can drive it away from there. Black\'s play is …Nc6, …Be6 and …h6. Stockfish about +0.3: a small, safe edge.',
    },
    {
      id: 'wp-a6',
      name: 'Main line: 7…a6 8.f4',
      group: '3…exd4 — main line',
      story: 'Black plays …a6, keeping your knights off b5. Carry on with f4 and Bf3.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2', 'O-O', 'O-O',
        {
          san: 'a6',
          why: 'Black keeps your knights off b5 and prepares …b5 or …c5.',
          arrows: ['a6b5'],
        },
        {
          san: 'f4',
          why: '…a6 is slow, so take space at once: f4, with Bf3 next to guard e4.',
          arrows: ['f4f5:b', 'e2f3:b'],
        },
      ],
      plan:
        'f4 and Bf3 take space and add a guard to e4; Be3 and Qd2, or a later g4, follow. Black wants …c5 to kick the knight: drop it to b3, where it still watches c5 and d4. Black\'s counterplay comes on the queenside with …c5 and …b5.',
    },
    {
      id: 'wp-7nc6',
      name: 'Main line: 7…Nc6 8.Be3',
      group: '3…exd4 — main line',
      story: 'Black develops the other knight and hits d4. Guard it with Be3.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2', 'O-O', 'O-O',
        {
          san: 'Nc6',
          why: 'Black develops the last knight and challenges yours on d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Be3',
          why: 'Develop and guard the d4 knight.',
          arrows: ['e3d4'],
        },
      ],
      plan:
        'The knights face each other on d4 and c6. If Black swaps with …Nxd4, take back with the queen: it stands well in the centre, and Rad1 adds pressure on d6. Otherwise f4 and Bf3 gain space as usual.',
    },
    {
      id: 'wp-7c6',
      name: 'Main line: 7…c6 8.f4',
      group: '3…exd4 — main line',
      story: 'Black takes d5 from your knights. Carry on with f4 and Bf3.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2', 'O-O', 'O-O',
        {
          san: 'c6',
          why: 'Black covers d5 and prepares …d5.',
          arrows: ['c6d5'],
        },
        {
          san: 'f4',
          why: 'Take space with f4: …c6 has left d6 without a pawn guard, and e5 can follow.',
          arrows: ['f4f5:b', 'e2f3:b'],
        },
      ],
      plan:
        '…c6 takes d5 from your knights, but d6 no longer has a pawn guard. Play Bf3, Be3 and Re1, and meet …c5 by dropping the knight to b3. Black hopes for …d5 one day; until then your extra space counts. Stockfish about +0.6.',
    },
    {
      id: 'wp-7re8',
      name: 'Main line: 7…Re8 8.f4',
      group: '3…exd4 — main line',
      story: 'Black puts a rook on e8, behind the bishop. Carry on with f4 and Bf3.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2', 'O-O', 'O-O',
        {
          san: 'Re8',
          why: 'Black puts a rook on the e-file, behind the bishop, ready for …Bf8.',
        },
        {
          san: 'f4',
          why: 'Take space with f4; Bf3 next guards e4 against the rook on e8.',
          arrows: ['f4f5:b', 'e2f3:b'],
        },
      ],
      plan:
        'The rook on e8 will hit e4 once the bishop moves, so Bf3 comes next to guard it. Black wants …Bf8 and …c5; if the knight is kicked, put it on e2 or b3 and keep e4 solid. Your extra space on the kingside is the long-term trump.',
    },
    {
      id: 'wp-7bd7',
      name: 'Main line: 7…Bd7 8.Be3',
      group: '3…exd4 — main line',
      story: 'Black develops the bishop quietly. Develop yours with Be3, then choose between Qd2 and f4.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2', 'O-O', 'O-O',
        {
          san: 'Bd7',
          why: 'Black develops the bishop to a modest square.',
        },
        {
          san: 'Be3',
          why: 'Develop the bishop and guard the d4 knight.',
          arrows: ['e3d4'],
          detail: 'Stockfish slightly prefers g4 here, but that loosens your own king. Be3 is the simple move: it develops and keeps f4 in reserve.',
        },
      ],
      plan:
        'Black is solid but passive: the d7 bishop does little. Finish your development with Qd2 and Rad1, or take space with f4 and Bf3. Your pieces have more room, so there is no need to hurry.',
    },
    {
      id: 'wp-7nbd7',
      name: 'Main line: 7…Nbd7 8.Nf5',
      group: '3…exd4 — main line',
      story: 'Black\'s knight on d7 blocks the c8 bishop, so nothing can take a knight on f5. Jump there and win the bishop pair.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2', 'O-O', 'O-O',
        {
          san: 'Nbd7',
          why: 'Black heads for c5, where the knight hits e4.',
          arrows: ['d7c5:b', 'c5e4:r'],
        },
        {
          san: 'Nf5',
          why: 'Jump to f5: the d7 knight blocks Black\'s bishop, so it can\'t take, and Nxe7+ wins the bishop pair.',
          arrows: ['f5e7:r', 'f5d6:r'],
          detail: 'f4 is the usual plan, but here Nf5 is much stronger (Stockfish about +0.9 against +0.5).',
        },
      ],
      plan:
        'Take on e7 next. You get the bishop pair, and Black\'s remaining bishop is the passive one on c8. Then f3, Re1 and Be3 keep the centre solid, and the bishops grow stronger as the position opens. Stockfish about +0.9.',
    },
    {
      id: 'wp-7h6',
      name: 'Main line: 7…h6 8.f4',
      group: '3…exd4 — main line',
      story: 'Black keeps your pieces off g5. Carry on with f4 and Bf3.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2', 'O-O', 'O-O',
        {
          san: 'h6',
          why: 'Black keeps your pieces off g5.',
        },
        {
          san: 'f4',
          why: 'Take space with f4: …h6 does nothing for Black\'s development, and Bf3 comes next.',
          arrows: ['f4f5:b', 'e2f3:b'],
        },
      ],
      plan:
        '…h6 stops Bg5 but does nothing for Black\'s development. Play Bf3 and Be3, and if …c5 kicks the knight, drop it back to b3. Stockfish about +0.5.',
    },
    {
      id: 'wp-7b6',
      name: 'Main line: 7…b6 8.f4',
      group: '3…exd4 — main line',
      story: 'Black prepares …Bb7. Carry on with f4 and Bf3: the long diagonal is about to open.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2', 'O-O', 'O-O',
        {
          san: 'b6',
          why: 'Black prepares …Bb7.',
          arrows: ['c8b7:b'],
        },
        {
          san: 'f4',
          why: 'Take space with f4 before …Bb7 adds pressure on e4.',
          arrows: ['f4f5:b', 'e2f3:b'],
        },
      ],
      plan:
        'Black wants …Bb7 against e4. Answer with Bf3: then e5 opens the long diagonal from f3 towards a8, where Black\'s rook still stands. g4 is also strong. Stockfish about +1.1.',
    },

    // ─────────────────────────────── 3...exd4: Black's 6th move
    {
      id: 'wp-6a6',
      name: '6.Be2 a6',
      group: '3…exd4 — Black\'s 6th move',
      story: 'Black keeps your knights off b5 before castling. Castle as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2',
        {
          san: 'a6',
          why: 'Black keeps your knights off b5 before castling.',
          arrows: ['a6b5'],
        },
        {
          san: 'O-O',
          why: 'Castle: …a6 doesn\'t change your plan, and f4 can follow.',
        },
      ],
      plan:
        'After …O-O this is the 7…a6 line: f4 and Bf3 take space, and …c5 is met by Nb3.',
    },
    {
      id: 'wp-6c5',
      name: '6.Be2 c5? 7.Bb5+',
      group: '3…exd4 — Black\'s 6th move',
      story:
        'Black kicks the knight before castling, and d6 loses its last pawn guard. Check on b5, swap bishops and jump to f5: d6 and e7 are under fire.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2',
        {
          san: 'c5',
          why: 'Black kicks your knight, but d6 loses its last pawn guard.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Bb5+',
          why: 'Check first, so Black has to block before your knight moves.',
          arrows: ['b5e8:r'],
          avoid: [
            {
              san: 'Nf3',
              why: '7.Nf3 is natural, but Black castles, plays …Nc6 and is fine (Stockfish about +0.3 against +1.0 for Bb5+).',
            },
          ],
        },
        {
          san: 'Bd7',
          why: 'Black blocks with the bishop.',
        },
        {
          san: 'Bxd7+',
          why: 'Swap off Black\'s light-squared bishop, the piece that could cover f5.',
        },
        {
          san: 'Nbxd7',
          why: 'Black takes back with the knight.',
        },
        {
          san: 'Nf5',
          why: 'Jump to f5: the knight hits d6 and e7, and no Black piece can take it.',
          arrows: ['f5d6:r', 'f5e7:r'],
        },
      ],
      plan:
        'Black has to castle: …Bf8? drops d6 to Nxd6+. Then f3 and Bf4 add pressure on d6, and your knight on f5 is hard to dislodge now that Black\'s light-squared bishop is gone. Black\'s pieces are passive and d6 is a long-term target. Stockfish about +2.4.',
    },
    {
      id: 'wp-6bd7',
      name: '6.Be2 Bd7 7.g4',
      group: '3…exd4 — Black\'s 6th move',
      story: 'Black develops quietly and leaves the king in the centre. Push g4: g5 will kick the f6 knight.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2',
        {
          san: 'Bd7',
          why: 'Black develops quietly and leaves the king in the centre.',
        },
        {
          san: 'g4',
          why: 'Black hasn\'t castled, so push g4: g5 next kicks the f6 knight.',
          arrows: ['g4g5:b', 'g5f6:r'],
          detail:
            'Castling is too slow here (Stockfish about +0.7 against +1.4 for g4). Black\'s …Bd7 does nothing for the kingside, and with Black\'s king still on e8 you can choose where yours goes later.',
        },
      ],
      plan:
        'g5 is next. If …h6, Be3 and Nf5. If …Nc6, g5 sends the f6 knight back to g8, its only safe square: on g4, h5, d5 or e4 it is lost. Keep your king in the centre until Black\'s has chosen a side. Stockfish about +1.4.',
    },
    {
      id: 'wp-6c6',
      name: '6.Be2 c6',
      group: '3…exd4 — Black\'s 6th move',
      story: 'Black takes d5 from your knights before castling. Castle as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2',
        {
          san: 'c6',
          why: 'Black covers d5 and prepares …d5.',
          arrows: ['c6d5'],
        },
        {
          san: 'O-O',
          why: 'Castle: …c6 has taken d5 from your knights, but f4 and Bf3 are still on.',
        },
      ],
      plan:
        'After …O-O this is the 7…c6 line: f4 and Bf3. …c6 has taken d5 from your knights but left d6 without a pawn guard.',
    },
    {
      id: 'wp-6nc6',
      name: '6.Be2 Nc6',
      group: '3…exd4 — Black\'s 6th move',
      story: 'Black develops the other knight before castling. Castle as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2',
        {
          san: 'Nc6',
          why: 'Black develops before castling and hits your d4 knight.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle and leave the knights as they are: if Black swaps on d4, your queen recaptures into the centre.',
        },
      ],
      plan:
        'After …O-O this is the 7…Nc6 line, where Be3 guards the knight. If …Nxd4 comes first, take back with the queen.',
    },
    {
      id: 'wp-6h6',
      name: '6.Be2 h6',
      group: '3…exd4 — Black\'s 6th move',
      story: 'Black spends a move on …h6 before castling. Use the time: Bf4 hits d6 at once, and the h6 pawn is a target for g4–g5.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2',
        {
          san: 'h6',
          why: 'Black stops Bg5 before castling, but spends a move on it.',
        },
        {
          san: 'Bf4',
          why: 'Aim at d6: …h6 cost Black a move, so hit d6 at once.',
          arrows: ['f4d6:r'],
          detail:
            'Castling is too slow here (Stockfish about +0.6 against +1.0 for Bf4). This is one line where the sharp plan pays: …h6 gives your g-pawn a target.',
        },
      ],
      plan:
        'Here the sharp plan pays: Qd2 and O-O-O, then g4–g5, using the h6 pawn as a hook to open lines against Black\'s king. Castling short instead of Qd2 gives most of the edge away (Stockfish about +0.3 against +0.9).',
    },
    {
      id: 'wp-6nbd7',
      name: '6.Be2 Nbd7',
      group: '3…exd4 — Black\'s 6th move',
      story: 'Black heads for c5 with the knight before castling. Castle as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Be7', 'Be2',
        {
          san: 'Nbd7',
          why: 'Black heads for c5, where the knight hits e4.',
          arrows: ['d7c5:b', 'c5e4:r'],
        },
        {
          san: 'O-O',
          why: 'Castle: after …O-O, Nf5 is strong, because the d7 knight blocks Black\'s bishop.',
        },
      ],
      plan:
        'If …O-O, Nf5, as in the 7…Nbd7 line: the d7 knight shuts in Black\'s bishop. If …Nc5 hits e4, f3 keeps it solid.',
    },

    // ─────────────────────────────── 3...exd4: Black's 5th move
    {
      id: 'wp-5c5',
      name: '5…c5? 6.Bb5+ Bd7 7.Nf5',
      group: '3…exd4 — Black\'s 5th move',
      story: 'Black kicks the knight at once. Check on b5 first, then jump to f5: both knights hit d6, and Black is far behind.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3',
        {
          san: 'c5',
          why: 'Black kicks the knight, but leaves d6 with no pawn to guard it.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Bb5+',
          why: 'Check first, so Black has to block before your knight moves.',
          arrows: ['b5e8:r'],
          detail: 'After …Bd7 the bishop is pinned to Black\'s king, and Nf5 is very strong.',
          avoid: [
            {
              san: 'Nb3',
              why: '6.Nb3 is natural but gives Black time: …Be6 and …d5 free the game (Stockfish about +0.9 against +1.9 for Bb5+).',
            },
          ],
        },
        {
          san: 'Bd7',
          why: 'Black blocks with the bishop.',
        },
        {
          san: 'Nf5',
          why: 'Jump to f5: Nxd6+ is coming.',
          arrows: ['f5d6:r', 'b5d7:y'],
        },
        {
          san: 'Bxb5',
          why: 'Black swaps off your bishop.',
        },
        {
          san: 'Nxb5',
          why: 'Take back: now both knights hit d6.',
          arrows: ['b5d6:r', 'f5d6:r'],
        },
      ],
      plan:
        'd6 is attacked by both knights and your queen. Black\'s best is …Qa5+ and …Nc6, but Black is far behind in development. Castle and bring the bishop to f4 or g5: your pieces are much more active. Stockfish about +4.',
    },
    {
      id: 'wp-5nc6',
      name: '5…Nc6 6.Bb5 Bd7 7.O-O',
      group: '3…exd4 — Black\'s 5th move',
      story:
        'Black develops the queen\'s knight. Pin it with Bb5, and after …Bd7 castle: this is the Old Steinitz position that your Spanish and Scotch Four Knights lines reach too.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3',
        {
          san: 'Nc6',
          why: 'Black develops and challenges your d4 knight.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Bb5',
          why: 'Pin the c6 knight. This reaches the Spanish 4.Bb5 d6 5.d4 exd4 6.Nxd4 position.',
          arrows: ['b5c6:r', 'd4c6:r'],
          detail:
            'The same position comes from the Scotch Four Knights (4.d4 exd4 5.Nxd4 d6), where you play Bb5 too. If 6…Be7?, Nxc6 bxc6 Bxc6+ Bd7 Bxa8 Qxa8 wins the exchange and a pawn.',
        },
        ...steinitzExd4.slice(2),
      ],
      plan: steinitzExd4Plan,
    },
    {
      id: 'wp-5bd7',
      name: '5…Bd7 6.Be3',
      group: '3…exd4 — Black\'s 5th move',
      story: 'Black develops the light-squared bishop first. Develop with Be3 and Be2, and castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3',
        {
          san: 'Bd7',
          why: 'Black develops quietly.',
        },
        {
          san: 'Be3',
          why: 'Develop the bishop and guard the d4 knight.',
          arrows: ['e3d4'],
          detail: 'Be2 at once is a little slow here (Stockfish about +0.9 against +1.2 for Be3). Be3 guards d4 first, and Be2 comes next.',
        },
      ],
      plan:
        'Black\'s …Bd7 is slow, so develop calmly: Be2, castle, and f4 for space. If …Ng4 hits the bishop, drop it to f4, where it eyes d6.',
    },
    {
      id: 'wp-5g6',
      name: '5…g6 6.Be2',
      group: '3…exd4 — Black\'s 5th move',
      story: 'Black prepares to fianchetto the bishop. Be2 and castle, as usual: the bishop also keeps …Ng4 out.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3',
        {
          san: 'g6',
          why: 'Black prepares …Bg7.',
          arrows: ['f8g7:b'],
        },
        {
          san: 'Be2',
          why: 'Develop and get ready to castle. The bishop also covers g4, so …Ng4 can\'t harass your pieces.',
          arrows: ['e2g4'],
        },
      ],
      plan:
        'Castle, then Be3 and Qd2 keep the d4 knight safe from the g7 bishop. With the bishop on g7 rather than e7, d6 has one guard fewer, so a knight jump to b5 can hit it.',
    },
    {
      id: 'wp-5c6',
      name: '5…c6 6.Be2',
      group: '3…exd4 — Black\'s 5th move',
      story: 'Black prepares …d5. Be2 and castle, as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3',
        {
          san: 'c6',
          why: 'Black prepares …d5.',
          arrows: ['d6d5:b'],
        },
        {
          san: 'Be2',
          why: 'Develop and get ready to castle, as in the main line.',
        },
      ],
      plan:
        'After …Be7 this is the 6…c6 line: castle, then f4 and Bf3. …c6 takes d5 from your knights but leaves d6 without a pawn guard.',
    },
    {
      id: 'wp-5a6',
      name: '5…a6 6.Bf4',
      group: '3…exd4 — Black\'s 5th move',
      story: 'Black keeps your knights off b5 but spends a move on it. Use the time: Bf4 hits d6 at once.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3',
        {
          san: 'a6',
          why: 'Black keeps your knights off b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Bf4',
          why: 'Aim the bishop at d6: …a6 spent a move, so hit d6 at once.',
          arrows: ['f4d6:r'],
          detail: 'Be2 is too slow here (Stockfish about +0.5 against +0.9 for Bf4).',
        },
      ],
      plan:
        'Black has spent a move on …a6, so keep the pressure on d6. After …Be7, Qf3 guards e4 and backs up an e5 push; then castle and bring a rook to d1.',
    },
    {
      id: 'wp-5bg4',
      name: '5…Bg4 6.Be2',
      group: '3…exd4 — Black\'s 5th move',
      story: 'Black develops with a hit on your queen. Block with Be2 and offer to swap bishops.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3',
        {
          san: 'Bg4',
          why: 'Black develops with an attack on your queen.',
          arrows: ['g4d1:r'],
        },
        {
          san: 'Be2',
          why: 'Block with a developing move and offer to swap bishops.',
          arrows: ['e2g4'],
        },
      ],
      plan:
        'If …Bxe2, take back with the queen: Black has spent two moves on the bishop, and your queen is developed by the recapture. Then Be3 and castle, with f4 to come.',
    },
    {
      id: 'wp-4be7',
      name: '4…Be7 5.Nc3 Nf6',
      group: '3…exd4 — 4…Be7',
      story: 'Black develops the bishop before the knight. After …Nf6 it is the main line.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'Be7',
          why: 'Black develops the bishop first and keeps …Nf6 for later.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight and guard e4 before …Nf6 hits it.',
          arrows: ['c3e4'],
        },
        {
          san: 'Nf6',
          why: 'Black develops the knight: this is the main line.',
        },
        'Be2',
      ],
      plan:
        'This is the main line: after …O-O, castle, then f4 and Bf3.',
    },
    {
      id: 'wp-4be7-c6',
      name: '4…Be7 5.Nc3 c6',
      group: '3…exd4 — 4…Be7',
      story: 'Black prepares …d5 before developing the knight. Hit d6 with Bf4, then Be2 and castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Be7', 'Nc3',
        {
          san: 'c6',
          why: 'Black prepares …d5 before developing the knight.',
          arrows: ['d6d5:b'],
        },
        {
          san: 'Bf4',
          why: 'Aim at d6: …c6 doesn\'t develop a piece, so hit d6 at once.',
          arrows: ['f4d6:r'],
          detail: 'Be2 is a little slow here (Stockfish about +0.7 against +1.0 for Bf4).',
        },
      ],
      plan:
        'After …Nf6, Be2 and castle. …c6 has left d6 with no pawn guard, so Bf4 and a rook on d1 can press it later.',
    },
    {
      id: 'wp-4be7-bf6',
      name: '4…Be7 5.Nc3 Bf6',
      group: '3…exd4 — 4…Be7',
      story: 'Black puts the bishop on f6 to hit your d4 knight. Guard it with Be3.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4', 'Be7', 'Nc3',
        {
          san: 'Bf6',
          why: 'Black puts the bishop on f6 to hit your d4 knight.',
          arrows: ['f6d4:r'],
        },
        {
          san: 'Be3',
          why: 'Guard the knight with the bishop.',
          arrows: ['e3d4'],
        },
      ],
      plan:
        'Be2, castle and f4. The bishop on f6 takes the g8 knight\'s best square, so the knight usually goes to e7, and e5 can later hit the bishop.',
    },

    // ─────────────────────────────── 3...exd4: Black's 4th move
    {
      id: 'wp-4c5',
      name: '4…c5 5.Nb3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black kicks the knight at once, leaving d6 weak and d5 a hole. Drop back to b3 and develop as usual.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'c5',
          why: 'Black kicks the knight, but d6 is left weak and no pawn can guard d5.',
          arrows: ['c5d4:r'],
        },
        {
          san: 'Nb3',
          why: 'Drop back to b3, where the knight is safe.',
        },
      ],
      plan:
        '…c5 gains space but leaves d6 weak and d5 a hole. Develop with Nc3, Be2 and castle, then aim your pieces at d6 and a knight at d5.',
    },
    {
      id: 'wp-4nc6',
      name: '4…Nc6 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black develops the queen\'s knight first. Nc3, and the usual setup follows.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'Nc6',
          why: 'Black develops the queen\'s knight first, hitting d4.',
          arrows: ['c6d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4. If Black swaps on d4, your queen recaptures into the centre.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'After …Nf6 you are in the 5…Nc6 line, where Bb5 pins the knight. If …Nxd4, take back with the queen: it stands well in the centre.',
    },
    {
      id: 'wp-4bd7',
      name: '4…Bd7 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black develops the light-squared bishop first. Nc3, and the usual setup follows.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'Bd7',
          why: 'Black develops quietly.',
        },
        {
          san: 'Nc3',
          why: 'Develop the knight: the quiet …Bd7 gives you time to build the usual setup.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Black has developed the bishop modestly. Be3 and Be2, then castle; after …Nf6 you are in the 5…Bd7 line.',
    },
    {
      id: 'wp-4g6',
      name: '4…g6 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'The Larsen Variation: Black fianchettoes the bishop. Develop with Nc3, Be3 and Qd2.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'g6',
          why: 'The Larsen Variation: Black prepares …Bg7.',
          arrows: ['f8g7:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop, covering e4 and d5 before the g7 bishop arrives.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Be3 and Qd2 guard the d4 knight against the g7 bishop, the piece Black\'s whole setup is built around. If …Nf6 comes first, you are in the 5…g6 line, where Be2 keeps …Ng4 out.',
    },
    {
      id: 'wp-4h6',
      name: '4…h6 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black keeps your pieces off g5, but spends a move on it. Nc3 and the usual setup.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'h6',
          why: 'Black keeps your pieces off g5, at the cost of a move.',
        },
        {
          san: 'Nc3',
          why: 'Develop: …h6 cost Black a move, so get your pieces out first.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        '…h6 keeps your pieces off g5 but costs Black a move. Develop with Be3 or Be2 and castle, and use the time to take space with f4.',
    },
    {
      id: 'wp-4a6',
      name: '4…a6 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black keeps your knights off b5. Nc3 and the usual setup.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'a6',
          why: 'Black keeps your knights off b5.',
          arrows: ['a6b5'],
        },
        {
          san: 'Nc3',
          why: 'Develop: …a6 keeps your knight and bishop off b5, so keep building.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'After …Nf6 you are in the 5…a6 line, where Bf4 hits d6 at once.',
    },
    {
      id: 'wp-4c6',
      name: '4…c6 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black prepares …d5. Nc3 and the usual setup.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'c6',
          why: 'Black covers d5 and prepares …d5 later.',
          arrows: ['d6d5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop, and add a guard to e4 and d5.',
          arrows: ['c3e4', 'c3d5'],
        },
      ],
      plan:
        '…c6 takes d5 from your knights but leaves d6 without a pawn guard. Be2 and castle; after …Nf6 you are in the 5…c6 line.',
    },
    {
      id: 'wp-4qf6',
      name: '4…Qf6 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black brings the queen out early to hit your d4 knight. Develop: the queen will have to move again.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'Qf6',
          why: 'Black brings the queen out to hit your d4 knight.',
          arrows: ['f6d4:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4. Your queen guards the d4 knight.',
          arrows: ['c3e4', 'd1d4'],
        },
      ],
      plan:
        'Black\'s queen came out early: it takes the g8 knight\'s best square and will have to move again. Be3, Be2 and castle, and you are well ahead in development. Stockfish about +2.2.',
    },
    {
      id: 'wp-4nd7',
      name: '4…Nd7 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black develops the knight to d7 instead of c6. Nc3 and the usual setup.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'Nd7',
          why: 'Black develops the knight towards c5 or e5.',
          arrows: ['d7c5:b', 'd7e5:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4 before …Ngf6 attacks it.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Black is cramped: the d7 knight blocks the c8 bishop. Be2 and castle, then Be3 and f4 for space.',
    },
    {
      id: 'wp-4ne7',
      name: '4…Ne7 5.Nc3',
      group: '3…exd4 — Black\'s 4th move',
      story: 'Black puts the king\'s knight on e7, where it blocks the f8 bishop. Nc3 and the usual setup.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'exd4', 'Nxd4',
        {
          san: 'Ne7',
          why: 'Black develops the knight towards c6 or g6.',
          arrows: ['e7c6:b', 'e7g6:b'],
        },
        {
          san: 'Nc3',
          why: 'Develop the knight: Black\'s e7 knight blocks the f8 bishop, so you are already ahead.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'The knight on e7 blocks the f8 bishop until it moves on. Be3, Be2 and castle, and Black stays a move behind.',
    },

    // ─────────────────────────────── 3...Bg4
    {
      id: 'wp-bg4',
      name: '3…Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Qb3 b6 7.Bc4 Qe7',
      group: '3…Bg4',
      story:
        'Black pins your knight, then gives up the bishop for it. Your queen goes to b3, hitting b7 and f7, and Bc4 lines up in front of it, so Bxf7+ is threatened with the queen behind. Black is far behind and has no light-squared bishop.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'Bg4',
          why: 'Black pins your knight, so it can\'t take on e5.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'dxe5',
          why: 'Take on e5 at once.',
          detail:
            'If Black takes back with the pawn, Qxd8+ Kxd8 and Nxe5 win a pawn, and the knight hits the g4 bishop as well. So Black usually swaps on f3 first.',
        },
        {
          san: 'Bxf3',
          why: 'Black swaps off your knight, so that …dxe5 is safe.',
        },
        {
          san: 'Qxf3',
          why: 'Take back with the queen. It eyes f7.',
          arrows: ['f3f7:r'],
          avoid: [
            {
              san: 'gxf3',
              why: '5.gxf3?! breaks up your kingside pawns and throws away most of the edge (Stockfish about +0.9 against +2.0 for Qxf3).',
            },
          ],
        },
        {
          san: 'dxe5',
          why: 'Black wins the pawn back.',
        },
        {
          san: 'Qb3',
          why: 'Hit b7 and f7 at once.',
          arrows: ['b3b7:r', 'b3f7:r'],
          detail:
            '6.Bc4 is the classic move and also strong, but Stockfish prefers Qb3 first (about +2.0 against +1.6). Black has to deal with b7 now, and the bishop joins in next move.',
        },
        {
          san: 'b6',
          why: 'Black blocks the b-file, so b7 is safe.',
        },
        {
          san: 'Bc4',
          why: 'Line the bishop up in front of the queen: Bxf7+ is threatened, and the queen would back it up on f7.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Qe7',
          why: 'Black guards f7 with the queen.',
          arrows: ['e7f7'],
        },
        {
          san: 'Nc3',
          why: 'Develop, heading for d5 to hit the queen and c7.',
          arrows: ['c3d5:b', 'd5e7:r', 'd5c7:r'],
        },
      ],
      plan:
        'Your trumps are the bishop pair, the open d-file and Black\'s weak light squares. Black has to stop Nd5 with …c6; then Be3 and O-O-O put a rook on d1, and Black, far behind in development, has no light-squared bishop to cover the holes. Stockfish about +4.6.',
    },
    {
      id: 'wp-bg4-qf6',
      name: '3…Bg4: 7…Qf6',
      group: '3…Bg4',
      story: 'Black guards f7 with the queen from f6. Develop with Nc3, Be3 and O-O-O; Nd5 is in the air.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5', 'Bxf3', 'Qxf3', 'dxe5', 'Qb3', 'b6', 'Bc4',
        {
          san: 'Qf6',
          why: 'Black guards f7 with the queen from f6.',
          arrows: ['f6f7'],
        },
        {
          san: 'Nc3',
          why: 'Develop, heading for d5 or b5.',
          arrows: ['c3d5:b', 'c3b5:b'],
        },
      ],
      plan:
        'Be3 and O-O-O put a rook on the open d-file. Nd5 hits the queen and c7 whenever Black allows it, and Black\'s light squares stay weak for the whole game.',
    },
    {
      id: 'wp-bg4-qd7',
      name: '3…Bg4: 7…Qd7',
      group: '3…Bg4',
      story: 'Black guards f7 along the seventh rank. Nc3 and Nd5 follow.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5', 'Bxf3', 'Qxf3', 'dxe5', 'Qb3', 'b6', 'Bc4',
        {
          san: 'Qd7',
          why: 'Black guards f7 along the seventh rank.',
          arrows: ['d7f7'],
        },
        {
          san: 'Nc3',
          why: 'Develop, heading for d5.',
          arrows: ['c3d5:b', 'd5c7:r'],
        },
      ],
      plan:
        'Nd5 hits c7, then Be3 or Qg3 and O-O-O. Without the light-squared bishop, Black\'s light squares are weak, and your bishop and a knight on d5 can take them over.',
    },
    {
      id: 'wp-bg4-nf6',
      name: '3…Bg4: 6…Nf6 7.Bc4',
      group: '3…Bg4',
      story: 'Black ignores the threat to b7. Line the bishop up against f7 first; once Black guards it, take on b7. The queens come off and you are a clean pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5', 'Bxf3', 'Qxf3', 'dxe5', 'Qb3',
        {
          san: 'Nf6',
          why: 'Black develops and leaves b7 to its fate.',
        },
        {
          san: 'Bc4',
          why: 'Put the bishop in front of the queen before taking anything: Bxf7+ is threatened, with the queen backing it up.',
          arrows: ['c4f7:r', 'b3b7:r'],
          avoid: [
            {
              san: 'Qxb7',
              why: '7.Qxb7?! Nbd7 lets Black develop with gain of time on the queen (Stockfish about +2.1 against +3.0 for Bc4).',
            },
          ],
        },
        {
          san: 'Qe7',
          why: 'Black guards f7 with the queen.',
          arrows: ['e7f7'],
        },
        {
          san: 'Qxb7',
          why: 'Now take b7, hitting the a8 rook.',
          arrows: ['b7a8:r'],
        },
        {
          san: 'Qb4+',
          why: 'Black offers a queen trade with check.',
        },
        {
          san: 'Qxb4',
          why: 'Take the queen.',
        },
        {
          san: 'Bxb4+',
          why: 'Black takes back with check.',
        },
        {
          san: 'Bd2',
          why: 'Block with a developing move.',
        },
      ],
      plan:
        'You are a clean pawn up in a queenless game. Nc3, f3 to guard e4, and O-O-O; then trade pieces and push your extra queenside pawn.',
    },
    {
      id: 'wp-bg4-qc8',
      name: '3…Bg4: 6…Qc8 7.Bc4',
      group: '3…Bg4',
      story: 'Black guards b7 with the queen, so f7 is left with one guard. Bc4, and f7 falls with check.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5', 'Bxf3', 'Qxf3', 'dxe5', 'Qb3',
        {
          san: 'Qc8',
          why: 'Black guards b7 with the queen.',
          arrows: ['c8b7'],
        },
        {
          san: 'Bc4',
          why: 'Line the bishop up in front of the queen: only the king guards f7, and the queen would back up Bxf7+.',
          arrows: ['c4f7:r'],
        },
        {
          san: 'Nf6',
          why: 'Black develops, but f7 falls.',
        },
        {
          san: 'Bxf7+',
          why: 'Take on f7 with check.',
        },
        {
          san: 'Kd8',
          why: 'Black\'s king steps aside and can no longer castle.',
        },
        {
          san: 'Be3',
          why: 'Develop and get ready to castle long.',
        },
      ],
      plan:
        'You are a pawn up, Black\'s king is stuck on the open d-file, and the f7 bishop cramps Black\'s kingside. Nc3 and O-O-O put your rook opposite the king.',
    },
    {
      id: 'wp-bg4-nc6',
      name: '3…Bg4 4.dxe5 Nc6',
      group: '3…Bg4',
      story: 'Black develops instead of taking back. Take a second pawn on d6, ask the bishop with h3, and finish your development: you stay a pawn up.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5',
        {
          san: 'Nc6',
          why: 'Black develops and lets you keep the pawn for now.',
          arrows: ['c6e5:r'],
        },
        {
          san: 'exd6',
          why: 'Take a second pawn: after …Bxd6 you are still a pawn up.',
        },
        {
          san: 'Bxd6',
          why: 'Black takes back and develops fast for the pawn.',
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once.',
          arrows: ['h3g4:r'],
        },
        {
          san: 'Bh5',
          why: 'Black keeps the pin on your knight.',
          arrows: ['h5f3:r'],
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4, the pawn Black would like to win back.',
          arrows: ['c3e4'],
        },
      ],
      plan:
        'Bb5 pins the c6 knight, then Be3 and castle. Black has quick development for the pawn, so finish yours before grabbing anything else.',
    },
    {
      id: 'wp-bg4-dxe5',
      name: '3…Bg4 4.dxe5 dxe5? 5.Qxd8+',
      group: '3…Bg4',
      story: 'Black takes back on e5 straight away. Trade queens with check and take e5: the knight hits the g4 bishop too.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5',
        {
          san: 'dxe5',
          why: 'Black takes back, but this loses a pawn.',
        },
        {
          san: 'Qxd8+',
          why: 'Trade queens with check, so Black has to take back with the king.',
        },
        {
          san: 'Kxd8',
          why: 'Forced: only the king can take back.',
        },
        {
          san: 'Nxe5',
          why: 'Win the e5 pawn: the knight also hits the g4 bishop and f7.',
          arrows: ['e5g4:r', 'e5f7:r'],
        },
        {
          san: 'Be6',
          why: 'Black saves the bishop and guards f7.',
          arrows: ['e6f7'],
        },
        {
          san: 'Nc3',
          why: 'Develop: you are a clean pawn up.',
        },
      ],
      plan:
        'Bf4 and O-O-O, often with check on the open d-file. Black\'s king is stuck in the centre and Black is a pawn down: trade pieces and the extra pawn decides.',
    },
    {
      id: 'wp-bg4-nd7',
      name: '3…Bg4 4.dxe5 Nd7',
      group: '3…Bg4',
      story: 'The Albin-Blackburne Gambit: Black offers a pawn for quick development. Take it, put the bishop between knight and queen with Be2, and castle.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5',
        {
          san: 'Nd7',
          why: 'Black offers a pawn for quick development.',
        },
        {
          san: 'exd6',
          why: 'Take the pawn on d6.',
        },
        {
          san: 'Bxd6',
          why: 'Black takes back and develops.',
        },
        {
          san: 'Be2',
          why: 'Put a piece between the knight and your queen, and get ready to castle.',
          arrows: ['e2f3'],
        },
      ],
      plan:
        'Castle, then Nc3 or Nbd2. You are a pawn up and Black has only activity for it, so keep things solid and trade pieces when you can.',
    },

    // ─────────────────────────────── 3...Nf6 / 3...Nd7: the Lion
    {
      id: 'wp-lion',
      name: '3…Nf6 4.Nc3 Nbd7 5.Bc4 Be7 6.O-O O-O 7.Re1: the Lion',
      group: '3…Nf6 and 3…Nd7 — the Lion',
      story:
        'Black holds e5 with …Nf6, …Nbd7 and …Be7. Develop with Nc3 and Bc4, castle, and put a rook on e1. Black is solid but cramped.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'Nf6',
          why: 'Black develops and hits e4.',
          arrows: ['f6e4:r'],
        },
        {
          san: 'Nc3',
          why: 'Guard e4 by developing.',
          arrows: ['c3e4'],
          detail:
            '4.dxe5 is a little stronger (Stockfish about +1.0 against +0.7), but after …Nxe4 the play gets sharp. Nc3 keeps it simple: …exd4 Nxd4 is the main line, and …Nbd7 brings you here.',
        },
        {
          san: 'Nbd7',
          why: 'The Lion: Black holds e5 with the knight instead of giving up the centre.',
          arrows: ['d7e5'],
        },
        {
          san: 'Bc4',
          why: 'Develop the bishop to its best diagonal, aimed at f7.',
          arrows: ['c4f7:y'],
          detail:
            'Against a slow move such as …c6, dxe5 wins a pawn. After …Nxe5 Nxe5 dxe5, Bxf7+! Ke7 Qxd8+ Kxd8 works, since …Kxf7 would drop the queen to Qxd8; after …dxe5, Ng5 hits f7 twice. That is why Black plays …Be7 at once.',
        },
        {
          san: 'Be7',
          why: 'Black develops, so the queen on d8 is guarded, and gets ready to castle.',
        },
        {
          san: 'O-O',
          why: 'Castle. Don\'t rush at f7: Black is ready for it.',
          avoid: [
            {
              san: 'Ng5',
              why: '6.Ng5?! O-O! and the sacrifice on f7 fails: 7.Bxf7+ Rxf7 8.Ne6 Qe8 9.Nxc7 Qd8 hits the knight, and its best try, 10.Nxa8, leaves it trapped there (Stockfish about −0.1).',
            },
            {
              san: 'Bxf7+',
              why: '6.Bxf7+? Kxf7 7.Ng5+ Kg8 8.Ne6 Qe8 9.Nxc7 forks queen and rook, but 9…Qg6 hits g2 and e4, and your knight is stranded on c7 (Stockfish about −1.8).',
            },
          ],
        },
        {
          san: 'O-O',
          why: 'Black castles, so the f8 rook guards f7.',
        },
        {
          san: 'Re1',
          why: 'Back up e4 with the rook.',
          arrows: ['e1e4'],
        },
      ],
      plan:
        'Black is solid but cramped, and the pawn on e5 is the point of the whole setup. Play a4 against …b5 and h3 to keep the knights off g4, then Be3. If Black takes on d4, take back with the knight; when …Ne5 hits the bishop, drop it to f1. Stockfish about +0.6.',
    },
    {
      id: 'wp-lion-c6',
      name: 'The Lion: 6…c6 7.a4',
      group: '3…Nf6 and 3…Nd7 — the Lion',
      story: 'Black prepares …b5 to chase your bishop. Stop it with a4.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Nf6', 'Nc3', 'Nbd7', 'Bc4', 'Be7', 'O-O',
        {
          san: 'c6',
          why: 'Black prepares …b5 to chase your bishop.',
          arrows: ['b7b5:b', 'b5c4:r'],
        },
        {
          san: 'a4',
          why: 'Stop …b5 before it starts.',
          arrows: ['a4b5:r'],
        },
      ],
      plan:
        'Re1 and h3, as in the main Lion line. With …b5 ruled out, Black usually plays …exd4 and …Nc5: take back with the knight and keep e4 guarded.',
    },
    {
      id: 'wp-nf6-exd4',
      name: '3…Nf6 4.Nc3 exd4',
      group: '3…Nf6 and 3…Nd7 — the Lion',
      story: 'Black gives up the centre after all. Take back with the knight: this is the main line of 3…exd4.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Nf6', 'Nc3',
        {
          san: 'exd4',
          why: 'Black gives up the centre after all.',
        },
        {
          san: 'Nxd4',
          why: 'Take back with the knight.',
        },
      ],
      plan:
        'This is the same position as 3…exd4 4.Nxd4 Nf6 5.Nc3. After …Be7, Be2 and castle.',
    },
    {
      id: 'wp-nd7',
      name: '3…Nd7 4.Nc3 Ngf6 5.Bc4',
      group: '3…Nf6 and 3…Nd7 — the Lion',
      story: 'The Hanham: Black guards e5 with the queen\'s knight. Nc3 and Bc4, and after …Ngf6 it is the Lion.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'Nd7',
          why: 'The Hanham: Black guards e5 with the knight.',
          arrows: ['d7e5'],
        },
        {
          san: 'Nc3',
          why: 'Develop and guard e4. Against …Ngf6, Bc4 gives you the Lion setup.',
          arrows: ['c3e4'],
          detail:
            '4.Bc4 is also good and sets traps on f7, but it allows sharp lines. Nc3 and Bc4 give you one simple setup against both 3…Nd7 and 3…Nf6.',
        },
        {
          san: 'Ngf6',
          why: 'Black develops the other knight: this is the Lion.',
        },
        'Bc4',
      ],
      plan:
        'This is the same position as 3…Nf6 4.Nc3 Nbd7 5.Bc4. After …Be7, castle and play Re1.',
    },
    {
      id: 'wp-nd7-c6',
      name: '3…Nd7 4.Nc3 c6 5.Bc4',
      group: '3…Nf6 and 3…Nd7 — the Lion',
      story: 'Black keeps the king\'s knight at home and plays …c6. Bc4 anyway: if …Ngf6 comes before …Be7, f7 drops.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Nd7', 'Nc3',
        {
          san: 'c6',
          why: 'Black prepares …b5 or …Qc7 and keeps the king\'s knight flexible.',
        },
        {
          san: 'Bc4',
          why: 'Develop towards f7, as in the Lion.',
          arrows: ['c4f7:y'],
          detail:
            'Now …Ngf6? loses a pawn to dxe5. After …Nxe5 Nxe5 dxe5, Bxf7+! Ke7 Qxd8+ Kxd8 works, since …Kxf7 would drop the queen to Qxd8; after …dxe5, Ng5 hits f7 twice. Black has to play …Be7 first.',
        },
      ],
      plan:
        'Castle, then a4 and Re1. After …Be7, …Ngf6 and …O-O you are back in the Lion.',
    },
    {
      id: 'wp-nd7-be7',
      name: '3…Nd7 4.Nc3 Be7 5.Bc4',
      group: '3…Nf6 and 3…Nd7 — the Lion',
      story: 'Black develops the bishop before the king\'s knight. Bc4, castle and Re1, as in the Lion.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Nd7', 'Nc3',
        {
          san: 'Be7',
          why: 'Black develops the bishop and gets ready to castle.',
        },
        {
          san: 'Bc4',
          why: 'Develop towards f7, as in the Lion.',
          arrows: ['c4f7:y'],
        },
      ],
      plan:
        'Castle, then Re1 and a4. After …Ngf6 and …O-O you are in the Lion main line.',
    },

    // ─────────────────────────────── 3...Nc6
    {
      id: 'wp-nc6',
      name: '3…Nc6 4.d5 Nce7 5.c4',
      group: '3…Nc6',
      story: 'Black adds a knight to the defence of e5. Push past with d5, gaining time on the knight, and grab the queenside with c4.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'Nc6',
          why: 'Black adds a piece to the defence of e5.',
          arrows: ['c6e5'],
        },
        {
          san: 'd5',
          why: 'Push past with gain of time on the knight.',
          arrows: ['d5c6:r'],
          detail:
            '4.dxe5 is the most common club move, but d5 is stronger: it gains space and leaves the knight without a good square. …Nce7 blocks the f8 bishop, and …Nb8 goes back home.',
        },
        {
          san: 'Nce7',
          why: 'Black reroutes the knight towards g6.',
          arrows: ['e7g6:b'],
        },
        {
          san: 'c4',
          why: 'Gain more space on the queenside, where your pawns point.',
          arrows: ['c4c5:b'],
        },
      ],
      plan:
        'The centre is closed, so play on the wing where your pawns point: Nc3, Be2 and O-O, then push c5 to attack d6: after cxd6 cxd6 the c-file is open for your rooks. Black plays on the other wing with …g6 and …f5. Stockfish about +1.0.',
    },
    {
      id: 'wp-nc6-nb8',
      name: '3…Nc6 4.d5 Nb8 5.c4',
      group: '3…Nc6',
      story: 'The knight goes back home. Take more space with c4 and develop.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'Nc6', 'd5',
        {
          san: 'Nb8',
          why: 'Black puts the knight back home, ready for …Nd7.',
        },
        {
          san: 'c4',
          why: 'Take more space on the queenside.',
          arrows: ['c4c5:b'],
        },
      ],
      plan:
        'Black has spent two moves on the knight and has little room. Nc3, Be2 or Bd3, Be3 and O-O, then push on the queenside: your extra space is the trump.',
    },

    // ─────────────────────────────── Other 3rd moves
    {
      id: 'wp-f6',
      name: '3…f6 4.Bc4 Bg4 5.h3',
      group: 'Other 3rd moves',
      story: 'Black props up e5 with …f6. The a2–g8 diagonal is open: aim the bishop at g8, and ask the g4 bishop with h3.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'f6',
          why: 'Black props up e5 with the f-pawn, but it opens the king and takes the knight\'s best square.',
          arrows: ['f6e5'],
        },
        {
          san: 'Bc4',
          why: 'Aim at g8: with the f-pawn gone from f7, Black can\'t castle short while the bishop is there.',
          arrows: ['c4g8:r'],
          detail:
            '4.dxe5 is the most common club move, but Bc4 is much stronger (Stockfish about +2.0). The weak light squares around Black\'s king stay weak all game.',
        },
        {
          san: 'Bg4',
          why: 'Black pins your knight.',
          arrows: ['g4f3:r'],
        },
        {
          san: 'h3',
          why: 'Ask the bishop at once.',
          arrows: ['h3g4:r'],
        },
      ],
      plan:
        'Black\'s king will have no safe home while your bishop eyes g8. If …Bxf3, Qxf3 gives you the bishop pair, and Qb3 later hits b7. If …Bh5, Nc3 and castle.',
    },
    {
      id: 'wp-f6-qe7',
      name: '3…f6 4.Bc4 Qe7',
      group: 'Other 3rd moves',
      story: 'Black adds the queen to the defence of e5. Nc3 and Nd5 hit the queen and c7.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'f6', 'Bc4',
        {
          san: 'Qe7',
          why: 'Black adds the queen to the defence of e5.',
          arrows: ['e7e5'],
        },
        {
          san: 'Nc3',
          why: 'Develop, heading for d5 to hit the queen and c7.',
          arrows: ['c3d5:b', 'd5e7:r', 'd5c7:r'],
        },
      ],
      plan:
        'Nd5 and castle. Black\'s king has no safe home, and the queen shuts in the f8 bishop.',
    },
    {
      id: 'wp-f6-c6',
      name: '3…f6 4.Bc4 c6',
      group: 'Other 3rd moves',
      story: 'Black prepares …d5 to blunt your bishop. Castle and keep developing.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4', 'f6', 'Bc4',
        {
          san: 'c6',
          why: 'Black prepares …d5 to blunt your bishop.',
          arrows: ['d6d5:b'],
        },
        {
          san: 'O-O',
          why: 'Castle and keep developing.',
        },
      ],
      plan:
        'Nc3, Re1 and a4. Black\'s king has no safe home while your bishop eyes g8.',
    },
    {
      id: 'wp-qe7',
      name: '3…Qe7 4.Nc3 c6 5.Bc4',
      group: 'Other 3rd moves',
      story: 'Black guards e5 with the queen. Nc3 threatens Nd5, so Black plays …c6; then develop the bishop to c4.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'Qe7',
          why: 'Black guards e5 with the queen.',
          arrows: ['e7e5'],
        },
        {
          san: 'Nc3',
          why: 'Develop, and threaten Nd5, hitting the queen and c7.',
          arrows: ['c3d5:b', 'd5e7:r', 'd5c7:r'],
        },
        {
          san: 'c6',
          why: 'Black covers d5, so your knight can\'t jump in.',
          arrows: ['c6d5'],
        },
        {
          san: 'Bc4',
          why: 'Develop the bishop to its best diagonal.',
          arrows: ['c4f7:y'],
        },
      ],
      plan:
        'Castle, then a4, h3 and Be3. The queen on e7 shuts in the f8 bishop, so Black needs several moves to castle.',
    },
    {
      id: 'wp-f5',
      name: '3…f5 4.Bc4: the Philidor Countergambit',
      group: 'Other 3rd moves',
      story:
        'Black hits e4 with …f5. Bc4 aims at g8, and after …fxe4 Nxe5 the queen check on h5 rips open Black\'s king. If Black takes the knight, the king is chased to c6.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'f5',
          why: 'The Philidor Countergambit: Black hits e4 at once.',
          arrows: ['f5e4:r'],
        },
        {
          san: 'Bc4',
          why: 'Aim at g8: …f5 has opened the diagonal next to Black\'s king.',
          arrows: ['c4g8:r'],
          detail: 'Stockfish rates Bc4 far above the other moves (about +2.4): Black can\'t castle short, and …fxe4 runs into Nxe5.',
        },
        {
          san: 'fxe4',
          why: 'Black takes the pawn.',
        },
        {
          san: 'Nxe5',
          why: 'Take back a pawn, and get ready for Qh5+.',
          arrows: ['d1h5:b', 'h5e8:r'],
          avoid: [
            {
              san: 'Ng5',
              why: '5.Ng5? is the most popular club move, but …d5 hits your bishop and Black is better (Stockfish about −0.4).',
            },
          ],
        },
        {
          san: 'dxe5',
          why: 'Black takes the knight, but this opens the king.',
        },
        {
          san: 'Qh5+',
          why: 'Check: Black\'s king has no good square.',
          arrows: ['h5e8:r'],
          detail: 'After 6…g6, 7.Qxe5+ forks the king and the h8 rook.',
        },
        {
          san: 'Kd7',
          why: 'Black steps out of check towards the queenside.',
        },
        {
          san: 'Qf5+',
          why: 'Chase the king with another check.',
          arrows: ['f5d7:r'],
        },
        {
          san: 'Kc6',
          why: 'Black\'s king runs to c6.',
        },
        {
          san: 'Qxe5',
          why: 'Win back a pawn. Black\'s king is stuck on c6, and d5+ is coming.',
          arrows: ['d4d5:b'],
        },
      ],
      plan:
        'You have given a knight for a pawn, but Black\'s king is stranded in the middle of the board. Bring more pieces with gain of time: d5+, then Be3 (check once the king is on b6) and Nc3. Stockfish about +9.',
    },
    {
      id: 'wp-be7',
      name: '3…Be7 4.dxe5 dxe5 5.Qxd8+',
      group: 'Other 3rd moves',
      story: 'Black develops the bishop and leaves e5 short of guards. Take on e5, trade queens and win the pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'Be7',
          why: 'Black develops the bishop, but after dxe5 dxe5 nothing guards e5.',
        },
        {
          san: 'dxe5',
          why: 'Take on e5: after …dxe5 the queens come off and e5 drops.',
        },
        {
          san: 'dxe5',
          why: 'Black takes back.',
        },
        {
          san: 'Qxd8+',
          why: 'Trade queens first, so your king keeps the right to castle; then take e5.',
          avoid: [
            {
              san: 'Nxe5',
              why: '5.Nxe5?! Qxd1+ Kxd1 also wins the pawn, but your king loses the right to castle (Stockfish about +1.5 against +2.6).',
            },
          ],
        },
        {
          san: 'Bxd8',
          why: 'Black takes back with the bishop.',
        },
        {
          san: 'Nxe5',
          why: 'Win the e5 pawn.',
        },
      ],
      plan:
        'You are a clean pawn up in a queenless game. Develop with Nc3 and Bf4 or Bc4, castle, and trade pieces: the extra pawn tells in the ending.',
    },
    {
      id: 'wp-h6',
      name: '3…h6 4.dxe5 dxe5 5.Qxd8+',
      group: 'Other 3rd moves',
      story: 'Black spends a move on …h6. Take on e5, trade queens and win the pawn.',
      moves: [
        'e4', 'e5', 'Nf3', 'd6', 'd4',
        {
          san: 'h6',
          why: 'Black keeps your pieces off g5, but spends a move on it.',
        },
        {
          san: 'dxe5',
          why: 'Take on e5: Black is a move behind, and …dxe5 loses a pawn.',
        },
        {
          san: 'dxe5',
          why: 'Black takes back.',
        },
        {
          san: 'Qxd8+',
          why: 'Trade queens with check.',
        },
        {
          san: 'Kxd8',
          why: 'Forced: only the king can take back.',
        },
        {
          san: 'Nxe5',
          why: 'Win the e5 pawn: nothing guards it.',
        },
      ],
      plan:
        'You are a pawn up, and Black\'s king can no longer castle. Develop with Nc3 and Bc4 or Be3; a rook to d1 comes with check.',
    },
  ],
};
