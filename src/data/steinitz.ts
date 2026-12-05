import type { MoveEntry } from './types';

/**
 * The Old Steinitz structure (…d6 against Bb5 + d4) arises from both 4.Bb5 d6 5.d4 and 4.d4 d6 5.Bb5.
 * These tails start from that position with Black to move.
 */
export const steinitzExd4: MoveEntry[] = [
  {
    san: 'exd4',
    why: 'Black gives up the centre to free the position.',
  },
  {
    san: 'Nxd4',
    why: 'Recapture with the knight, so it sits in the centre and hits c6 again.',
    arrows: ['d4c6:r', 'b5c6:r'],
  },
  {
    san: 'Bd7',
    why: 'Black unpins the c6 knight.',
  },
  {
    san: 'O-O',
    why: 'Castle. Black is cramped and has no active plan.',
  },
];
export const steinitzExd4Plan =
  'You have more space. Nxc6 and Bxc6+ can leave Black with doubled c-pawns, or keep the pieces and build with Re1, Bf1 and f3. Black is cramped, so look for Nd5 and f4–e5 breaks. Stockfish about +0.7.';

export const steinitzBd7: MoveEntry[] = [
  {
    san: 'Bd7',
    why: 'Black breaks the pin so the c6 knight is properly defended.',
    arrows: ['d7c6'],
  },
  {
    san: 'Bxc6',
    why: 'Take at once, before Black can free the position with …exd4.',
    detail: 'Stockfish prefers this to castling first (+1.0 against +0.6). Without the c6 knight, e5 is only held by the d6 pawn.',
    avoid: [
      {
        san: 'O-O',
        why: 'Natural, but it lets Black keep the centre with …Be7 and …exd4. Taking on c6 first is stronger.',
      },
    ],
  },
  {
    san: 'Bxc6',
    why: 'Black recaptures with the bishop.',
  },
  {
    san: 'Qd3',
    why: 'Back up d4 and e4 and get ready for dxe5 or queenside castling.',
    arrows: ['d3e4', 'd4e5:r'],
  },
];
export const steinitzBd7Plan =
  'Black can\'t hold the tension: dxe5 is coming, and after …dxe5 Qxd8+ or Nxe5 you win a pawn or get a much better ending. Bg5, O-O-O and Rhe1 keep up the pressure. Stockfish about +1.0.';

export const steinitzA6: MoveEntry[] = [
  {
    san: 'a6',
    why: 'Black asks the bishop to decide, but this loses time at a bad moment.',
  },
  {
    san: 'Bxc6+',
    why: 'Take with check so Black has to recapture with the b-pawn.',
  },
  {
    san: 'bxc6',
    why: 'Black recaptures.',
  },
  {
    san: 'dxe5',
    why: 'Double attack: the pawn hits the f6 knight, and d6 falls if Black moves it.',
    arrows: ['e5f6:r', 'e5d6:r'],
  },
];
export const steinitzA6Plan =
  'Black\'s best is …Ng4, and after Bf4 and exd6 you are a clean pawn up with a better structure. Stockfish rates White about +3. Keep developing and trade pieces.';
