import type { Claim } from './claims';

export const CLAIMS_E4E5: Claim[] = [
  { opening: "King's Pawn Game", field: 'black', quote: '1…e5 claims an equal share of the centre', moves: 'e4', check: { kind: 'good', san: 'e5' } },
  { opening: "King's Pawn Game", field: 'black', quote: '1…c5, 1…e6 and 1…c6 are the main ways to avoid symmetry', moves: 'e4', check: { kind: 'good', san: 'c5' } },
  { opening: "King's Pawn Game", field: 'black', quote: '1…c5, 1…e6 and 1…c6 are the main ways to avoid symmetry', moves: 'e4', check: { kind: 'good', san: 'e6' } },
  { opening: "King's Pawn Game", field: 'black', quote: '1…c5, 1…e6 and 1…c6 are the main ways to avoid symmetry', moves: 'e4', check: { kind: 'good', san: 'c6' } },

  { opening: "King's Knight Opening", field: 'black', quote: '2…Nc6 is the natural defence of e5', moves: 'e4 e5 Nf3', check: { kind: 'good', san: 'Nc6' } },

  { opening: "King's Knight Opening: Normal Variation", field: 'black', quote: '…Nf6 against Nc3 and Bc4', moves: 'e4 e5 Nf3 Nc6 Nc3', check: { kind: 'good', san: 'Nf6' } },
  { opening: "King's Knight Opening: Normal Variation", field: 'black', quote: '…Nf6 against Nc3 and Bc4', moves: 'e4 e5 Nf3 Nc6 Bc4', check: { kind: 'good', san: 'Nf6' } },
  { opening: "King's Knight Opening: Normal Variation", field: 'black', quote: '…Nf6 or …a6 against Bb5', moves: 'e4 e5 Nf3 Nc6 Bb5', check: { kind: 'good', san: 'Nf6' } },
  { opening: "King's Knight Opening: Normal Variation", field: 'black', quote: '…Nf6 or …a6 against Bb5', moves: 'e4 e5 Nf3 Nc6 Bb5', check: { kind: 'good', san: 'a6' } },
  { opening: "King's Knight Opening: Normal Variation", field: 'black', quote: '…exd4 against d4', moves: 'e4 e5 Nf3 Nc6 d4', check: { kind: 'good', san: 'exd4' } },

  { opening: "Petrov's Defense", field: 'white', quote: '3.Nxe5 is the main line', moves: 'e4 e5 Nf3 Nf6', check: { kind: 'good', san: 'Nxe5' } },
  // The retreat square is not named; read as 4.Nf3, the main line.
  { opening: "Petrov's Defense", field: 'white', quote: 'after 3…d6 the knight retreats and play is level', moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3', check: { kind: 'eval', band: 'level' } },
  { opening: "Petrov's Defense", field: 'black', quote: 'Against 3.Nxe5 play 3…d6 first', moves: 'e4 e5 Nf3 Nf6 Nxe5', check: { kind: 'good', san: 'd6' } },
  { opening: "Petrov's Defense", field: 'black', quote: '4.Qe2 forces …Qe7', moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4', check: { kind: 'good', san: 'Qe2' } },
  { opening: "Petrov's Defense", field: 'black', quote: '4.Qe2 forces …Qe7', moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2', check: { kind: 'good', san: 'Qe7' } },
  { opening: "Petrov's Defense", field: 'black', quote: 'White keeps a small edge', moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Qe7 Qxe4 d6', check: { kind: 'eval', band: 'slight', side: 'white' } },
  { opening: "Petrov's Defense", field: 'black', quote: '…Nf6?? loses the queen to Nc6+', moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2', check: { kind: 'blunder', san: 'Nf6' } },
  { opening: "Petrov's Defense", field: 'black', quote: '…Nf6?? loses the queen to Nc6+', moves: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+', check: { kind: 'eval', band: 'winning', side: 'white' } },

  { opening: "Petrov's Defense: Italian Variation", field: 'white', quote: 'If Black takes on e4, Nc3 gives you fast development', moves: 'e4 e5 Nf3 Nf6 Bc4 Nxe4', check: { kind: 'good', san: 'Nc3' } },
  { opening: "Petrov's Defense: Italian Variation", field: 'black', quote: '…Nxe4 is best', moves: 'e4 e5 Nf3 Nf6 Bc4', check: { kind: 'good', san: 'Nxe4' } },
  { opening: "Petrov's Defense: Italian Variation", field: 'black', quote: 'after Nc3 Nxc3 dxc3, hold e5 with …f6', moves: 'e4 e5 Nf3 Nf6 Bc4 Nxe4 Nc3 Nxc3 dxc3', check: { kind: 'good', san: 'f6' } },
  { opening: "Petrov's Defense: Italian Variation", field: 'black', quote: '3…Nc6, a Two Knights, is a quieter, level alternative', moves: 'e4 e5 Nf3 Nf6 Bc4 Nc6', check: { kind: 'eval', band: 'level' } },

  { opening: "Petrov's Defense: Modern Attack", field: 'white', quote: 'After 3…Nxe4, Bd3', moves: 'e4 e5 Nf3 Nf6 d4 Nxe4', check: { kind: 'good', san: 'Bd3' } },
  // Black's setup is not named; read as 5…Bd6 6.O-O O-O, the black note's plan.
  { opening: "Petrov's Defense: Modern Attack", field: 'white', quote: 'undermine the e4 knight with c4', moves: 'e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Bd6 O-O O-O', check: { kind: 'good', san: 'c4' } },
  { opening: "Petrov's Defense: Modern Attack", field: 'white', quote: 'After 3…exd4, e5 kicks the knight and Qxd4 regains the pawn', moves: 'e4 e5 Nf3 Nf6 d4 exd4', check: { kind: 'good', san: 'e5' } },
  { opening: "Petrov's Defense: Modern Attack", field: 'black', quote: '3…Nxe4 4.Bd3 d5 5.Nxe5 is the main line', moves: 'e4 e5 Nf3 Nf6 d4', check: { kind: 'good', san: 'Nxe4' } },
  { opening: "Petrov's Defense: Modern Attack", field: 'black', quote: '3…Nxe4 4.Bd3 d5 5.Nxe5 is the main line', moves: 'e4 e5 Nf3 Nf6 d4 Nxe4 Bd3', check: { kind: 'good', san: 'd5' } },
  { opening: "Petrov's Defense: Modern Attack", field: 'black', quote: '3…Nxe4 4.Bd3 d5 5.Nxe5 is the main line', moves: 'e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5', check: { kind: 'good', san: 'Nxe5' } },

  { opening: "Petrov's Defense: Three Knights Game", field: 'white', quote: 'After …Nc6 play Bb5', moves: 'e4 e5 Nf3 Nf6 Nc3 Nc6', check: { kind: 'good', san: 'Bb5' } },
  { opening: "Petrov's Defense: Three Knights Game", field: 'white', quote: '3.Nxe5 is a little stronger, but Nc3 keeps you on familiar ground', moves: 'e4 e5 Nf3 Nf6', check: { kind: 'good', san: 'Nxe5' } },
  { opening: "Petrov's Defense: Three Knights Game", field: 'white', quote: '3.Nxe5 is a little stronger, but Nc3 keeps you on familiar ground', moves: 'e4 e5 Nf3 Nf6', check: { kind: 'playable', san: 'Nc3' } },
  { opening: "Petrov's Defense: Three Knights Game", field: 'black', quote: '…Nc6 gives a Four Knights', moves: 'e4 e5 Nf3 Nf6 Nc3', check: { kind: 'good', san: 'Nc6' } },
  { opening: "Petrov's Defense: Three Knights Game", field: 'black', quote: '…Bb4 keeps a Petrov flavour', moves: 'e4 e5 Nf3 Nf6 Nc3', check: { kind: 'playable', san: 'Bb4' } },

  { opening: 'Philidor Defense', field: 'white', quote: 'Hit the centre with d4', moves: 'e4 e5 Nf3 d6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Philidor Defense', field: 'black', quote: 'give up the centre with …exd4', moves: 'e4 e5 Nf3 d6 d4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Philidor Defense', field: 'black', quote: 'hold e5 with …Nf6', moves: 'e4 e5 Nf3 d6 d4', check: { kind: 'playable', san: 'Nf6' } },
  { opening: 'Philidor Defense', field: 'white', quote: 'After …exd4, take back with the knight', moves: 'e4 e5 Nf3 d6 d4 exd4', check: { kind: 'good', san: 'Nxd4' } },
  // "The simple plan": sound and easy rather than Stockfish's top choice, so each move is checked as playable.
  // Black's 4th to 6th moves are not given; read as the main line, 4…Nf6 5.Nc3 Be7 6.Be2 O-O.
  { opening: 'Philidor Defense', field: 'white', quote: 'the simple plan is Nc3, Be2 and castling short', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6', check: { kind: 'playable', san: 'Nc3' } },
  { opening: 'Philidor Defense', field: 'white', quote: 'the simple plan is Nc3, Be2 and castling short', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7', check: { kind: 'playable', san: 'Be2' } },
  { opening: 'Philidor Defense', field: 'white', quote: 'the simple plan is Nc3, Be2 and castling short', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O', check: { kind: 'playable', san: 'O-O' } },
  // "The simple setup": sound and easy rather than Stockfish's top choice, so each move is checked as playable.
  { opening: 'Philidor Defense', field: 'white', quote: 'Against …Nf6, the simple setup is Nc3, Bc4 and O-O', moves: 'e4 e5 Nf3 d6 d4 Nf6', check: { kind: 'playable', san: 'Nc3' } },
  // Black's 4th and 5th moves are not given; read as the Lion, 4…Nbd7 and 5…Be7.
  { opening: 'Philidor Defense', field: 'white', quote: 'Against …Nf6, the simple setup is Nc3, Bc4 and O-O', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7', check: { kind: 'playable', san: 'Bc4' } },
  { opening: 'Philidor Defense', field: 'white', quote: 'Against …Nf6, the simple setup is Nc3, Bc4 and O-O', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7', check: { kind: 'playable', san: 'O-O' } },

  { opening: 'Philidor Defense: Exchange Variation', field: 'white', quote: 'Take back with the knight', moves: 'e4 e5 Nf3 d6 d4 exd4', check: { kind: 'good', san: 'Nxd4' } },
  // "The simple setup": sound and easy rather than Stockfish's top choice, so each move is checked as playable.
  // Black's moves are not given; read as the main line, 4…Nf6 5.Nc3 Be7 6.Be2 O-O.
  { opening: 'Philidor Defense: Exchange Variation', field: 'white', quote: 'then Nc3, Be2 and castle short: the simple setup', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6', check: { kind: 'playable', san: 'Nc3' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'white', quote: 'then Nc3, Be2 and castle short: the simple setup', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7', check: { kind: 'playable', san: 'Be2' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'white', quote: 'then Nc3, Be2 and castle short: the simple setup', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O', check: { kind: 'playable', san: 'O-O' } },
  // Black's 7th and 8th moves are not given; read as 7…Re8 and 8…Bf8, Black's best.
  { opening: 'Philidor Defense: Exchange Variation', field: 'white', quote: 'Then f4 and Bf3 take space on the kingside', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O Re8', check: { kind: 'good', san: 'f4' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'white', quote: 'Then f4 and Bf3 take space on the kingside', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O Re8 f4 Bf8', check: { kind: 'good', san: 'Bf3' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'white', quote: 'If Black plays …c5 before castling, Bb5+ hits back at once', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 c5', check: { kind: 'good', san: 'Bb5+' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'white', quote: 'If Black plays …c5 before castling, Bb5+ hits back at once', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 c5', check: { kind: 'good', san: 'Bb5+' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'black', quote: 'Develop with …Nf6, …Be7 and …O-O', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'black', quote: 'Develop with …Nf6, …Be7 and …O-O', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3', check: { kind: 'good', san: 'Be7' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'black', quote: 'Develop with …Nf6, …Be7 and …O-O', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'black', quote: 'then …Re8 or …Nc6', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O', check: { kind: 'good', san: 'Re8' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'black', quote: 'then …Re8 or …Nc6', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'black', quote: "Don't play …c5 before castling", moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3', check: { kind: 'dubious', san: 'c5' } },
  { opening: 'Philidor Defense: Exchange Variation', field: 'black', quote: "Don't play …c5 before castling", moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2', check: { kind: 'dubious', san: 'c5' } },

  { opening: 'Philidor Defense: Larsen Variation', field: 'white', quote: 'Develop with Nc3, Be3 and Qd2', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 g6', check: { kind: 'good', san: 'Nc3' } },
  // Black's moves are not given; read as 5…Bg7 6.Be3 Nf6, the black field's setup.
  { opening: 'Philidor Defense: Larsen Variation', field: 'white', quote: 'Develop with Nc3, Be3 and Qd2', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 g6 Nc3 Bg7', check: { kind: 'good', san: 'Be3' } },
  { opening: 'Philidor Defense: Larsen Variation', field: 'white', quote: 'Develop with Nc3, Be3 and Qd2', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6', check: { kind: 'good', san: 'Qd2' } },
  { opening: 'Philidor Defense: Larsen Variation', field: 'white', quote: 'Once Be3 and …Nf6 are in, Be2 is too slow.', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6', check: { kind: 'dubious', san: 'Be2' } },
  { opening: 'Philidor Defense: Larsen Variation', field: 'black', quote: 'Develop with …Bg7, …Nf6 and …O-O', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 g6 Nc3', check: { kind: 'good', san: 'Bg7' } },
  { opening: 'Philidor Defense: Larsen Variation', field: 'black', quote: 'Develop with …Bg7, …Nf6 and …O-O', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 g6 Nc3 Bg7 Be3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Philidor Defense: Larsen Variation', field: 'black', quote: 'Develop with …Bg7, …Nf6 and …O-O', moves: 'e4 e5 Nf3 d6 d4 exd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Qd2', check: { kind: 'good', san: 'O-O' } },

  { opening: 'Philidor Defense: Albin-Blackburne Gambit', field: 'white', quote: 'Take with exd6', moves: 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Nd7', check: { kind: 'good', san: 'exd6' } },
  { opening: 'Philidor Defense: Albin-Blackburne Gambit', field: 'white', quote: 'after …Bxd6 play Be2, so the f3 knight is no longer pinned to your queen', moves: 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Nd7 exd6 Bxd6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Philidor Defense: Albin-Blackburne Gambit', field: 'white', quote: 'White is clearly better', moves: 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Nd7 exd6 Bxd6 Be2', check: { kind: 'eval', band: 'clear', side: 'white' } },
  // White's 6th move is not given; read as 6.Be2, the white field's move.
  { opening: 'Philidor Defense: Albin-Blackburne Gambit', field: 'black', quote: 'develop fast with …Qf6 or …Ngf6', moves: 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Nd7 exd6 Bxd6 Be2', check: { kind: 'good', san: 'Qf6' } },
  { opening: 'Philidor Defense: Albin-Blackburne Gambit', field: 'black', quote: 'develop fast with …Qf6 or …Ngf6', moves: 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Nd7 exd6 Bxd6 Be2', check: { kind: 'good', san: 'Ngf6' } },

  { opening: 'Philidor Defense: Nimzowitsch Variation', field: 'white', quote: 'Nc3 guards e4 and keeps things simple', moves: 'e4 e5 Nf3 d6 d4 Nf6', check: { kind: 'playable', san: 'Nc3' } },
  { opening: 'Philidor Defense: Nimzowitsch Variation', field: 'white', quote: '…exd4 Nxd4 to the Exchange Variation', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 exd4', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Philidor Defense: Nimzowitsch Variation', field: 'white', quote: '4.dxe5 Nxe4 is the sharper try', moves: 'e4 e5 Nf3 d6 d4 Nf6', check: { kind: 'good', san: 'dxe5' } },
  { opening: 'Philidor Defense: Nimzowitsch Variation', field: 'black', quote: 'Against Nc3, …Nbd7 is the main move', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3', check: { kind: 'good', san: 'Nbd7' } },
  { opening: 'Philidor Defense: Nimzowitsch Variation', field: 'black', quote: '…exd4 is fine too', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Philidor Defense: Nimzowitsch Variation', field: 'black', quote: 'Against 4.dxe5, take with …Nxe4', moves: 'e4 e5 Nf3 d6 d4 Nf6 dxe5', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Philidor Defense: Nimzowitsch Variation', field: 'black', quote: 'meet Qd5 with …Nc5', moves: 'e4 e5 Nf3 d6 d4 Nf6 dxe5 Nxe4 Qd5', check: { kind: 'good', san: 'Nc5' } },

  // "The simple setup": sound and easy rather than Stockfish's top choice (h3 and g4 ideas), so Bc4 is checked as playable.
  { opening: 'Philidor Defense: Lion Variation', field: 'white', quote: 'The simple setup is Bc4, O-O and Re1', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7', check: { kind: 'playable', san: 'Bc4' } },
  // Black's moves are not given; read as 5…Be7 6.O-O O-O, the black field's setup.
  { opening: 'Philidor Defense: Lion Variation', field: 'white', quote: 'The simple setup is Bc4, O-O and Re1', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'white', quote: 'The simple setup is Bc4, O-O and Re1', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'white', quote: 'then a4 to stop …b5', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O c6', check: { kind: 'good', san: 'a4' } },
  // Read with 5…c6, the slow move the note names.
  { opening: 'Philidor Defense: Lion Variation', field: 'white', quote: 'Against a slow move such as …c6, dxe5 wins a pawn', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 c6', check: { kind: 'good', san: 'dxe5' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'white', quote: 'after …Nxe5 Nxe5 dxe5, Bxf7+ works', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 c6 dxe5 Nxe5 Nxe5 dxe5', check: { kind: 'good', san: 'Bxf7+' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'white', quote: 'after …dxe5, Ng5 hits f7 twice', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 c6 dxe5 dxe5', check: { kind: 'good', san: 'Ng5' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'white', quote: '…Kxf7 would drop the queen', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 c6 dxe5 Nxe5 Nxe5 dxe5 Bxf7+', check: { kind: 'blunder', san: 'Kxf7' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'black', quote: 'Play …Be7 at once', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4', check: { kind: 'good', san: 'Be7' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'black', quote: 'then castle and …c6', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'black', quote: 'then castle and …c6', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O Re1', check: { kind: 'good', san: 'c6' } },
  { opening: 'Philidor Defense: Lion Variation', field: 'black', quote: 'Taking on d4 gives up the centre but frees the knights', moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O Re1', check: { kind: 'playable', san: 'exd4' } },

  // "The simple": sound and easy rather than Stockfish's top choice, so both moves are checked as playable.
  { opening: 'Philidor Defense: Hanham Variation', field: 'white', quote: 'The simple Nc3 and Bc4 lead to the Lion setup', moves: 'e4 e5 Nf3 d6 d4 Nd7', check: { kind: 'playable', san: 'Nc3' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'white', quote: 'The simple Nc3 and Bc4 lead to the Lion setup', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 Ngf6', check: { kind: 'playable', san: 'Bc4' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'white', quote: '4.Bc4 sets more traps on f7', moves: 'e4 e5 Nf3 d6 d4 Nd7', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'white', quote: 'after …Be7?, dxe5', moves: 'e4 e5 Nf3 d6 d4 Nd7 Bc4 Be7', check: { kind: 'good', san: 'dxe5' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'white', quote: 'then Qd5 or Qh5 hits f7', moves: 'e4 e5 Nf3 d6 d4 Nd7 Bc4 Be7 dxe5 dxe5', check: { kind: 'good', san: 'Qd5' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'white', quote: 'then Qd5 or Qh5 hits f7', moves: 'e4 e5 Nf3 d6 d4 Nd7 Bc4 Be7 dxe5 Nxe5 Nxe5 dxe5', check: { kind: 'good', san: 'Qh5' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'black', quote: 'Against 4.Nc3, …Ngf6 or …c6', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3', check: { kind: 'good', san: 'Ngf6' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'black', quote: 'Against 4.Nc3, …Ngf6 or …c6', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3', check: { kind: 'good', san: 'c6' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'black', quote: 'Against 4.Bc4, play …c6 or …exd4', moves: 'e4 e5 Nf3 d6 d4 Nd7 Bc4', check: { kind: 'good', san: 'c6' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'black', quote: 'Against 4.Bc4, play …c6 or …exd4', moves: 'e4 e5 Nf3 d6 d4 Nd7 Bc4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'black', quote: '…Be7? and …Ngf6? lose material', moves: 'e4 e5 Nf3 d6 d4 Nd7 Bc4', check: { kind: 'mistake', san: 'Be7' } },
  { opening: 'Philidor Defense: Hanham Variation', field: 'black', quote: '…Be7? and …Ngf6? lose material', moves: 'e4 e5 Nf3 d6 d4 Nd7 Bc4', check: { kind: 'mistake', san: 'Ngf6' } },

  // Black's 5th and 6th moves are not given; read as 5…Be7 6.O-O Ngf6 7.a4 O-O, the black field's setup.
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'white', quote: 'Castle, then a4 and h3', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4 Be7', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'white', quote: 'Castle, then a4 and h3', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4 Be7 O-O Ngf6', check: { kind: 'good', san: 'a4' } },
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'white', quote: 'Castle, then a4 and h3', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4 Be7 O-O Ngf6 a4 O-O', check: { kind: 'good', san: 'h3' } },
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'white', quote: 'If Black plays …Ngf6 before …Be7, dxe5 wins a pawn', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4 Ngf6', check: { kind: 'good', san: 'dxe5' } },
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'white', quote: 'after …Nxe5 Nxe5 dxe5, Bxf7+ works', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4 Ngf6 dxe5 Nxe5 Nxe5 dxe5', check: { kind: 'good', san: 'Bxf7+' } },
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'white', quote: 'after …dxe5, Ng5 hits f7 twice', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4 Ngf6 dxe5 dxe5', check: { kind: 'good', san: 'Ng5' } },
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'black', quote: 'Play …Be7 first', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4', check: { kind: 'good', san: 'Be7' } },
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'black', quote: 'then …Ngf6 and …O-O', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4 Be7 O-O', check: { kind: 'good', san: 'Ngf6' } },
  { opening: 'Philidor Defense: Hanham Variation, Schlechter Variation', field: 'black', quote: 'then …Ngf6 and …O-O', moves: 'e4 e5 Nf3 d6 d4 Nd7 Nc3 c6 Bc4 Be7 O-O Ngf6 a4', check: { kind: 'good', san: 'O-O' } },

  { opening: 'Philidor Defense: Philidor Countergambit', field: 'idea', quote: 'against accurate play it is unsound', moves: 'e4 e5 Nf3 d6 d4', check: { kind: 'mistake', san: 'f5' } },
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'white', quote: '4.Bc4 is the strongest reply', moves: 'e4 e5 Nf3 d6 d4 f5', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'white', quote: 'After …fxe4, take with Nxe5', moves: 'e4 e5 Nf3 d6 d4 f5 Bc4 fxe4', check: { kind: 'good', san: 'Nxe5' } },
  // Black's 5th move is not given; read as 5…d5, Black's best.
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'white', quote: 'and Qh5+ is coming', moves: 'e4 e5 Nf3 d6 d4 f5 Bc4 fxe4 Nxe5 d5', check: { kind: 'good', san: 'Qh5+' } },
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'white', quote: '5.Ng5? is a common mistake', moves: 'e4 e5 Nf3 d6 d4 f5 Bc4 fxe4', check: { kind: 'mistake', san: 'Ng5' } },
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'white', quote: 'that lets …d5 hit the bishop', moves: 'e4 e5 Nf3 d6 d4 f5 Bc4 fxe4 Ng5', check: { kind: 'good', san: 'd5' } },
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'black', quote: 'meet 4.Bc4 with …Nc6, not …fxe4', moves: 'e4 e5 Nf3 d6 d4 f5 Bc4', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'black', quote: 'meet 4.Bc4 with …Nc6, not …fxe4', moves: 'e4 e5 Nf3 d6 d4 f5 Bc4', check: { kind: 'dubious', san: 'fxe4' } },
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'black', quote: 'never take the knight: …dxe5? Qh5+ wins', moves: 'e4 e5 Nf3 d6 d4 f5 Bc4 fxe4 Nxe5', check: { kind: 'mistake', san: 'dxe5' } },
  { opening: 'Philidor Defense: Philidor Countergambit', field: 'black', quote: 'never take the knight: …dxe5? Qh5+ wins', moves: 'e4 e5 Nf3 d6 d4 f5 Bc4 fxe4 Nxe5 dxe5 Qh5+', check: { kind: 'eval', band: 'winning', side: 'white' } },

  { opening: 'Elephant Gambit', field: 'idea', quote: 'It is a dubious gambit', moves: 'e4 e5 Nf3', check: { kind: 'dubious', san: 'd5' } },
  { opening: 'Elephant Gambit', field: 'white', quote: '3.exd5 is cleanest', moves: 'e4 e5 Nf3 d5', check: { kind: 'good', san: 'exd5' } },
  { opening: 'Elephant Gambit', field: 'white', quote: 'against …e4, Qe2 pins the pawn', moves: 'e4 e5 Nf3 d5 exd5 e4', check: { kind: 'good', san: 'Qe2' } },
  { opening: 'Elephant Gambit', field: 'white', quote: 'against …Bd6, d4 hits e5', moves: 'e4 e5 Nf3 d5 exd5 Bd6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Elephant Gambit', field: 'white', quote: '3.Nxe5 is also playable', moves: 'e4 e5 Nf3 d5', check: { kind: 'playable', san: 'Nxe5' } },
  { opening: 'Elephant Gambit', field: 'black', quote: 'Objectively 2…Nc6 is better', moves: 'e4 e5 Nf3', check: { kind: 'good', san: 'Nc6' } },

  { opening: "King's Pawn Game: Busch-Gass Gambit", field: 'idea', quote: 'It is unsound.', moves: 'e4 e5 Nf3', check: { kind: 'mistake', san: 'Bc5' } },
  { opening: "King's Pawn Game: Busch-Gass Gambit", field: 'white', quote: 'Take it: 3.Nxe5', moves: 'e4 e5 Nf3 Bc5', check: { kind: 'good', san: 'Nxe5' } },
  { opening: "King's Pawn Game: Busch-Gass Gambit", field: 'black', quote: 'After 3.Nxe5 you are a pawn down and White is much better', moves: 'e4 e5 Nf3 Bc5 Nxe5', check: { kind: 'eval', band: 'winning', side: 'white' } },
  { opening: "King's Pawn Game: Busch-Gass Gambit", field: 'black', quote: "Don't lash out with …Qh4?", moves: 'e4 e5 Nf3 Bc5 Nxe5', check: { kind: 'mistake', san: 'Qh4' } },
  { opening: "King's Pawn Game: Busch-Gass Gambit", field: 'black', quote: 'd4 hits the bishop', moves: 'e4 e5 Nf3 Bc5 Nxe5 Qh4', check: { kind: 'good', san: 'd4' } },
  { opening: "King's Pawn Game: Busch-Gass Gambit", field: 'black', quote: 'Develop with …Nc6 or …d6', moves: 'e4 e5 Nf3 Bc5 Nxe5', check: { kind: 'playable', san: 'Nc6' } },
  { opening: "King's Pawn Game: Busch-Gass Gambit", field: 'black', quote: 'Develop with …Nc6 or …d6', moves: 'e4 e5 Nf3 Bc5 Nxe5', check: { kind: 'playable', san: 'd6' } },
  { opening: "King's Pawn Game: Busch-Gass Gambit", field: 'black', quote: '2…Nc6 is the sound move', moves: 'e4 e5 Nf3', check: { kind: 'good', san: 'Nc6' } },

  { opening: "King's Pawn Game: Maróczy Defense", field: 'white', quote: 'dxe5 dxe5 Qxd8+ Kxd8 trades queens', moves: 'e4 e5 d4 d6', check: { kind: 'playable', san: 'dxe5' } },
  { opening: "King's Pawn Game: Maróczy Defense", field: 'white', quote: 'Or play Nf3 and Nc3', moves: 'e4 e5 d4 d6', check: { kind: 'good', san: 'Nf3' } },
  { opening: "King's Pawn Game: Maróczy Defense", field: 'black', quote: 'After the queen trade the king is safe enough', moves: 'e4 e5 d4 d6 dxe5 dxe5 Qxd8+ Kxd8', check: { kind: 'eval', band: 'level' } },
  { opening: "King's Pawn Game: Maróczy Defense", field: 'black', quote: 'Or answer Nf3 with …Nf6', moves: 'e4 e5 d4 d6 Nf3', check: { kind: 'playable', san: 'Nf6' } },

  { opening: 'Center Game', field: 'black', quote: 'Take: 2…exd4.', moves: 'e4 e5 d4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Center Game', field: 'black', quote: "develop with tempo on White's queen (…Nc6)", moves: 'e4 e5 d4 exd4 Qxd4', check: { kind: 'good', san: 'Nc6' } },

  { opening: 'Center Game Accepted', field: 'idea', quote: 'Black gains a tempo with …Nc6', moves: 'e4 e5 d4 exd4 Qxd4', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Center Game Accepted', field: 'white', quote: 'Retreat to e3 after …Nc6', moves: 'e4 e5 d4 exd4 Qxd4 Nc6', check: { kind: 'good', san: 'Qe3' } },

  { opening: "Bishop's Opening", field: 'black', quote: '2…Nf6 hits e4 and is the most testing reply', moves: 'e4 e5 Bc4', check: { kind: 'good', san: 'Nf6' } },

  { opening: "Bishop's Opening: Berlin Defense", field: 'white', quote: '3.d3 is solid', moves: 'e4 e5 Bc4 Nf6', check: { kind: 'good', san: 'd3' } },
  { opening: "Bishop's Opening: Berlin Defense", field: 'black', quote: 'Against 3.d3, …c6 and …d5 build a strong centre', moves: 'e4 e5 Bc4 Nf6 d3', check: { kind: 'good', san: 'c6' } },
  { opening: "Bishop's Opening: Berlin Defense", field: 'black', quote: 'Against 3.d4, take on d4', moves: 'e4 e5 Bc4 Nf6 d4', check: { kind: 'good', san: 'exd4' } },

  { opening: "Bishop's Opening: Boi Variation", field: 'black', quote: 'Against an early Qh5, …Qe7 covers both e5 and f7', moves: 'e4 e5 Bc4 Bc5 Qh5', check: { kind: 'good', san: 'Qe7' } },

  { opening: "Bishop's Opening: Philidor Counterattack", field: 'white', quote: '3.d4 is the sharp answer', moves: 'e4 e5 Bc4 c6', check: { kind: 'good', san: 'd4' } },
  { opening: "Bishop's Opening: Philidor Counterattack", field: 'white', quote: 'after …d5 exd5 cxd5 Bb5+, Black can be left with an isolated d-pawn', moves: 'e4 e5 Bc4 c6 d4 d5 exd5 cxd5', check: { kind: 'good', san: 'Bb5+' } },
  { opening: "Bishop's Opening: Philidor Counterattack", field: 'white', quote: 'Nf3 and d4 is also good', moves: 'e4 e5 Bc4 c6', check: { kind: 'good', san: 'Nf3' } },
  // White's 3rd move is not given; read as 3.d4, the white field's main answer.
  { opening: "Bishop's Opening: Philidor Counterattack", field: 'black', quote: 'Play …d5 as soon as possible', moves: 'e4 e5 Bc4 c6 d4', check: { kind: 'good', san: 'd5' } },
  // White's 3rd move is not given; read as 3.d4, the white field's main answer.
  { opening: "Bishop's Opening: Philidor Counterattack", field: 'black', quote: '…Nf6 first lets White win e5 or take over the centre', moves: 'e4 e5 Bc4 c6 d4', check: { kind: 'dubious', san: 'Nf6' } },
  { opening: "Bishop's Opening: Philidor Counterattack", field: 'black', quote: '…Nf6 first lets White win e5 or take over the centre', moves: 'e4 e5 Bc4 c6 Nf3', check: { kind: 'mistake', san: 'Nf6' } },
  { opening: "Bishop's Opening: Philidor Counterattack", field: 'black', quote: 'Play …d5 as soon as possible', moves: 'e4 e5 Bc4 c6 Nf3', check: { kind: 'good', san: 'd5' } },

  { opening: 'Vienna Game', field: 'black', quote: '…Nf6 and …d5 is the key freeing plan', moves: 'e4 e5 Nc3', check: { kind: 'good', san: 'Nf6' } },
  // Read with …Nf6 already in, as the previous sentence plans.
  { opening: 'Vienna Game', field: 'black', quote: 'Against f4, …d5 hits e4 at once', moves: 'e4 e5 Nc3 Nf6 f4', check: { kind: 'good', san: 'd5' } },

  { opening: 'Vienna Game: Anderssen Defense', field: 'white', quote: 'Nf3 is natural', moves: 'e4 e5 Nc3 Bc5', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Vienna Game: Anderssen Defense', field: 'white', quote: 'the fork trick Nxe5 and d4 works', moves: 'e4 e5 Nc3 Bc5 Nf3 Nc6', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Vienna Game: Anderssen Defense', field: 'white', quote: 'the fork trick Nxe5 and d4 works', moves: 'e4 e5 Nc3 Bc5 Nf3 Nc6 Nxe5 Nxe5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Vienna Game: Anderssen Defense', field: 'white', quote: 'Bc4 is the sharper choice', moves: 'e4 e5 Nc3 Bc5', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Vienna Game: Anderssen Defense', field: 'black', quote: 'if White plays Nf3, cover e5 with …d6 before …Nc6', moves: 'e4 e5 Nc3 Bc5 Nf3', check: { kind: 'good', san: 'd6' } },
  { opening: 'Vienna Game: Anderssen Defense', field: 'black', quote: "Don't allow the fork trick", moves: 'e4 e5 Nc3 Bc5 Nf3', check: { kind: 'dubious', san: 'Nc6' } },

  { opening: 'Vienna Game: Falkbeer Variation', field: 'black', quote: 'Against 3.f4, …d5! is the antidote', moves: 'e4 e5 Nc3 Nf6 f4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Vienna Game: Falkbeer Variation', field: 'black', quote: 'Against 3.Bc4, …Nc6 is solid', moves: 'e4 e5 Nc3 Nf6 Bc4', check: { kind: 'good', san: 'Nc6' } },

  { opening: "King's Gambit", field: 'white', quote: 'Nf3 stops …Qh4+', moves: 'e4 e5 f4 exf4', check: { kind: 'good', san: 'Nf3' } },
  { opening: "King's Gambit", field: 'black', quote: 'Accepting with …exf4 is objectively best', moves: 'e4 e5 f4', check: { kind: 'good', san: 'exf4' } },
  { opening: "King's Gambit", field: 'black', quote: 'Declining with …Bc5 or …d5 gives a level game', moves: 'e4 e5 f4 Bc5', check: { kind: 'eval', band: 'level' } },
  { opening: "King's Gambit", field: 'black', quote: 'Declining with …Bc5 or …d5 gives a level game', moves: 'e4 e5 f4 d5', check: { kind: 'eval', band: 'level' } },

  { opening: "King's Gambit Accepted", field: 'white', quote: 'Nf3 (or Bc4)', moves: 'e4 e5 f4 exf4', check: { kind: 'good', san: 'Nf3' } },
  { opening: "King's Gambit Accepted", field: 'white', quote: 'Nf3 (or Bc4)', moves: 'e4 e5 f4 exf4', check: { kind: 'good', san: 'Bc4' } },
  // White's 3rd move is not given; read as 3.Nf3.
  { opening: "King's Gambit Accepted", field: 'black', quote: 'hold f4 with …g5', moves: 'e4 e5 f4 exf4 Nf3', check: { kind: 'good', san: 'g5' } },
  // White's 3rd move is not given; read as 3.Nf3.
  { opening: "King's Gambit Accepted", field: 'black', quote: 'give it back with …d5 or …Nf6', moves: 'e4 e5 f4 exf4 Nf3', check: { kind: 'good', san: 'Nf6' } },
  // White's 3rd move is not given; read as 3.Nf3.
  { opening: "King's Gambit Accepted", field: 'black', quote: '3…d5 is a solid, simpler choice', moves: 'e4 e5 f4 exf4 Nf3', check: { kind: 'playable', san: 'd5' } },

  // This note has no position of its own; read as Black declining on move 2.
  { opening: "King's Gambit Declined", field: 'black', quote: 'Develop with …Bc5 (stopping White castling), …d5, …Nf6 or …Nc6', moves: 'e4 e5 f4 Bc5', check: { kind: 'eval', band: 'level' } },
  { opening: "King's Gambit Declined", field: 'black', quote: 'Develop with …Bc5 (stopping White castling), …d5, …Nf6 or …Nc6', moves: 'e4 e5 f4 d5', check: { kind: 'eval', band: 'level' } },
  { opening: "King's Gambit Declined", field: 'black', quote: 'Develop with …Bc5 (stopping White castling), …d5, …Nf6 or …Nc6', moves: 'e4 e5 f4 Nf6', check: { kind: 'eval', band: 'level' } },
  { opening: "King's Gambit Declined", field: 'black', quote: 'Develop with …Bc5 (stopping White castling), …d5, …Nf6 or …Nc6', moves: 'e4 e5 f4 Nc6', check: { kind: 'eval', band: 'level' } },

  { opening: "King's Gambit Declined: Classical Variation", field: 'idea', quote: '3.fxe5?? Qh4+', moves: 'e4 e5 f4 Bc5', check: { kind: 'blunder', san: 'fxe5' } },
  // White's reply to …Qh4+ is not given; 4.g3 is the move that lets …Qxe4+ fork the h1 rook.
  { opening: "King's Gambit Declined: Classical Variation", field: 'idea', quote: '3.fxe5?? Qh4+ and …Qxe4+ forks king and rook', moves: 'e4 e5 f4 Bc5 fxe5 Qh4+ g3 Qxe4+', check: { kind: 'eval', band: 'winning', side: 'black' } },
  { opening: "King's Gambit Declined: Classical Variation", field: 'white', quote: 'Play Nf3 first', moves: 'e4 e5 f4 Bc5', check: { kind: 'good', san: 'Nf3' } },

  { opening: "King's Gambit Declined: Falkbeer Countergambit", field: 'idea', quote: '3…exf4 is the modern choice', moves: 'e4 e5 f4 d5 exd5', check: { kind: 'good', san: 'exf4' } },
  { opening: "King's Gambit Declined: Falkbeer Countergambit", field: 'idea', quote: 'the old push …e4?!, to cramp White, is less accurate', moves: 'e4 e5 f4 d5 exd5', check: { kind: 'dubious', san: 'e4' } },
  { opening: "King's Gambit Declined: Falkbeer Countergambit", field: 'black', quote: '3…exf4 is simplest: develop with …Nf6', moves: 'e4 e5 f4 d5 exd5 exf4 Nf3', check: { kind: 'good', san: 'Nf6' } },
  { opening: "King's Gambit Declined: Falkbeer Countergambit", field: 'white', quote: 'After 3.exd5 e4, d3 breaks up the e4 wedge', moves: 'e4 e5 f4 d5 exd5 e4', check: { kind: 'good', san: 'd3' } },

  { opening: "King's Gambit Declined: Petrov's Defense", field: 'white', quote: '3.fxe5 Nxe4 4.Nf3 is the main line', moves: 'e4 e5 f4 Nf6', check: { kind: 'good', san: 'fxe5' } },
  { opening: "King's Gambit Declined: Petrov's Defense", field: 'white', quote: '3.fxe5 Nxe4 4.Nf3 is the main line', moves: 'e4 e5 f4 Nf6 fxe5 Nxe4', check: { kind: 'good', san: 'Nf3' } },

  { opening: "King's Gambit Declined: Queen's Knight Defense", field: 'black', quote: "If White plays an early fxe5, don't recapture", moves: 'e4 e5 f4 Nc6 fxe5', check: { kind: 'mistake', san: 'Nxe5' } },
  { opening: "King's Gambit Declined: Queen's Knight Defense", field: 'black', quote: '…Qh4+ and …Qxe4+ win the h1 rook', moves: 'e4 e5 f4 Nc6 fxe5', check: { kind: 'good', san: 'Qh4+' } },
  { opening: "King's Gambit Declined: Queen's Knight Defense", field: 'black', quote: '…Qh4+ and …Qxe4+ win the h1 rook', moves: 'e4 e5 f4 Nc6 fxe5 Qh4+ g3 Qxe4+', check: { kind: 'eval', band: 'winning', side: 'black' } },

  { opening: 'Scotch Game', field: 'white', quote: 'Against 4…Nf6, Nxc6 bxc6 e5 (the Mieses) is the main line', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6', check: { kind: 'good', san: 'Nxc6' } },
  { opening: 'Scotch Game', field: 'white', quote: 'Against 4…Nf6, Nxc6 bxc6 e5 (the Mieses) is the main line', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6', check: { kind: 'good', san: 'e5' } },
  { opening: 'Scotch Game', field: 'black', quote: 'Hit the d4 knight with …Bc5 or e4 with …Nf6', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', check: { kind: 'good', san: 'Bc5' } },
  { opening: 'Scotch Game', field: 'black', quote: 'Hit the d4 knight with …Bc5 or e4 with …Nf6', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', check: { kind: 'good', san: 'Nf6' } },

  { opening: 'Scotch Game: Göring Gambit', field: 'white', quote: 'After …dxc3 Nxc3', moves: 'e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3', check: { kind: 'good', san: 'Nxc3' } },
  { opening: 'Scotch Game: Göring Gambit', field: 'black', quote: '4…d5 is the safe way to decline', moves: 'e4 e5 Nf3 Nc6 d4 exd4 c3', check: { kind: 'good', san: 'd5' } },
  { opening: 'Scotch Game: Göring Gambit', field: 'black', quote: 'after exd5 Qxd5 cxd4, develop with …Bg4 or …Bb4+', moves: 'e4 e5 Nf3 Nc6 d4 exd4 c3 d5 exd5 Qxd5 cxd4', check: { kind: 'good', san: 'Bg4' } },
  { opening: 'Scotch Game: Göring Gambit', field: 'black', quote: 'after exd5 Qxd5 cxd4, develop with …Bg4 or …Bb4+', moves: 'e4 e5 Nf3 Nc6 d4 exd4 c3 d5 exd5 Qxd5 cxd4', check: { kind: 'good', san: 'Bb4+' } },
  { opening: 'Scotch Game: Göring Gambit', field: 'black', quote: 'Accepting is playable', moves: 'e4 e5 Nf3 Nc6 d4 exd4 c3', check: { kind: 'good', san: 'dxc3' } },

  { opening: 'Scotch Game: Scotch Gambit', field: 'white', quote: 'Against …Nf6, e5 or O-O', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6', check: { kind: 'good', san: 'e5' } },
  { opening: 'Scotch Game: Scotch Gambit', field: 'white', quote: 'Against …Nf6, e5 or O-O', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Scotch Game: Scotch Gambit', field: 'white', quote: 'Against …Bc5, c3 or Ng5 against f7', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5', check: { kind: 'good', san: 'c3' } },
  { opening: 'Scotch Game: Scotch Gambit', field: 'white', quote: 'Against …Bc5, c3 or Ng5 against f7', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5', check: { kind: 'good', san: 'Ng5' } },
  { opening: 'Scotch Game: Scotch Gambit', field: 'black', quote: '…Nf6 is principled', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Scotch Game: Scotch Gambit', field: 'black', quote: 'meet e5 with …d5', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5', check: { kind: 'good', san: 'd5' } },
  { opening: 'Scotch Game: Scotch Gambit', field: 'black', quote: '…Bc5 is also fine', moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4', check: { kind: 'good', san: 'Bc5' } },

  { opening: 'Scotch Game: Haxo Gambit', field: 'white', quote: 'c3 is the main move', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4', check: { kind: 'good', san: 'c3' } },
  { opening: 'Scotch Game: Haxo Gambit', field: 'white', quote: 'Ng5 wins nothing', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 Ng5 Nh6 Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ g6 Qxc5', check: { kind: 'eval', band: 'level' } },
  { opening: 'Scotch Game: Haxo Gambit', field: 'black', quote: "Against c3, …Nf6 reaches the Italian's Classical Variation", moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 c3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Scotch Game: Haxo Gambit', field: 'black', quote: "don't grab a second pawn", moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 c3', check: { kind: 'dubious', san: 'dxc3' } },
  { opening: 'Scotch Game: Haxo Gambit', field: 'black', quote: 'Against O-O, …d6 stops e5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 O-O', check: { kind: 'good', san: 'd6' } },
  { opening: 'Scotch Game: Haxo Gambit', field: 'black', quote: 'Against Ng5, …Nh6 guards f7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 Ng5', check: { kind: 'good', san: 'Nh6' } },

  { opening: 'Scotch Game: Scotch Gambit, Sarratt Variation', field: 'white', quote: 'Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ and Qxc5 wins back the material', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 Ng5 Nh6', check: { kind: 'good', san: 'Nxf7' } },
  { opening: 'Scotch Game: Scotch Gambit, Sarratt Variation', field: 'black', quote: 'Guard f7 with …Nh6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 Ng5', check: { kind: 'good', san: 'Nh6' } },
  { opening: 'Scotch Game: Scotch Gambit, Sarratt Variation', field: 'black', quote: 'block with …g6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 Ng5 Nh6 Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+', check: { kind: 'good', san: 'g6' } },
  { opening: 'Scotch Game: Scotch Gambit, Sarratt Variation', field: 'black', quote: 'then …d6 kicks the queen', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 Ng5 Nh6 Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ g6 Qxc5', check: { kind: 'good', san: 'd6' } },
  { opening: 'Scotch Game: Scotch Gambit, Sarratt Variation', field: 'black', quote: 'material and chances are level', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 Ng5 Nh6 Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ g6 Qxc5 d6', check: { kind: 'eval', band: 'level' } },

  { opening: 'Ponziani Opening', field: 'white', quote: 'Against …Nf6, d4 keeps the initiative', moves: 'e4 e5 Nf3 Nc6 c3 Nf6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Ponziani Opening', field: 'white', quote: 'against …d5, Qa4 pins the c6 knight', moves: 'e4 e5 Nf3 Nc6 c3 d5', check: { kind: 'good', san: 'Qa4' } },
  { opening: 'Ponziani Opening', field: 'black', quote: 'Strike at once: …Nf6 hits e4', moves: 'e4 e5 Nf3 Nc6 c3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Ponziani Opening', field: 'black', quote: '…d5 opens the centre before White is ready', moves: 'e4 e5 Nf3 Nc6 c3', check: { kind: 'good', san: 'd5' } },

  { opening: 'Ponziani Opening: Neumann Gambit', field: 'black', quote: 'Take the pawn with …Nxe4', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 c3', check: { kind: 'good', san: 'Nxe4' } },
  // White's 5th move is not given; read as 5.d4, the white field's plan.
  { opening: 'Ponziani Opening: Neumann Gambit', field: 'black', quote: 'then …d5 keeps the knight in the centre and hits the c4 bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 c3 Nxe4 d4', check: { kind: 'good', san: 'd5' } },

  { opening: 'Italian Game', field: 'black', quote: '3…Bc5 (Giuoco Piano) mirrors White; 3…Nf6 (Two Knights) counterattacks e4. Both are sound', moves: 'e4 e5 Nf3 Nc6 Bc4', check: { kind: 'good', san: 'Bc5' } },
  { opening: 'Italian Game', field: 'black', quote: '3…Bc5 (Giuoco Piano) mirrors White; 3…Nf6 (Two Knights) counterattacks e4. Both are sound', moves: 'e4 e5 Nf3 Nc6 Bc4', check: { kind: 'good', san: 'Nf6' } },

  { opening: 'Italian Game: Anti-Fried Liver Defense', field: 'white', quote: 'Use the extra time: d4 to open the centre, or c3 and d4', moves: 'e4 e5 Nf3 Nc6 Bc4 h6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Italian Game: Anti-Fried Liver Defense', field: 'white', quote: 'Use the extra time: d4 to open the centre, or c3 and d4', moves: 'e4 e5 Nf3 Nc6 Bc4 h6', check: { kind: 'good', san: 'c3' } },

  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'idea', quote: '4.Nxe5? Qg5!', moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4', check: { kind: 'mistake', san: 'Nxe5' } },
  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'idea', quote: '4.Nxe5? Qg5!', moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5', check: { kind: 'good', san: 'Qg5' } },
  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'idea', quote: '5.Nxf7? Qxg2', moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5', check: { kind: 'mistake', san: 'Nxf7' } },
  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'idea', quote: '6.Rf1 Qxe4+ 7.Be2 Nf3 is mate', moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+', check: { kind: 'eval', band: 'winning', side: 'black' } },
  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'idea', quote: 'Objectively it just wastes time', moves: 'e4 e5 Nf3 Nc6 Bc4', check: { kind: 'dubious', san: 'Nd4' } },
  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'white', quote: "Don't take e5", moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4', check: { kind: 'dubious', san: 'Nxe5' } },
  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'white', quote: '4.Nxd4 exd4 and O-O leaves you clearly better', moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'white', quote: '4.c3 is weaker', moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4', check: { kind: 'dubious', san: 'c3' } },
  { opening: 'Italian Game: Blackburne-Kostić Gambit', field: 'white', quote: '4.Nxd4 exd4 and O-O leaves you clearly better', moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O', check: { kind: 'eval', band: 'clear', side: 'white' } },

  // Black's 4th move is not given; read as 4…Nf6, the black field's choice.
  { opening: 'Italian Game: Classical Variation', field: 'white', quote: 'The quiet one is d3', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6', check: { kind: 'good', san: 'd3' } },
  { opening: 'Italian Game: Classical Variation', field: 'white', quote: 'The sharp one is d4 at once', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6', check: { kind: 'playable', san: 'd4' } },
  { opening: 'Italian Game: Classical Variation', field: 'white', quote: 'after …exd4, cxd4 gives a full centre and e5 kicks the f6 knight', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4', check: { kind: 'playable', san: 'cxd4' } },
  { opening: 'Italian Game: Classical Variation', field: 'white', quote: 'after …exd4, cxd4 gives a full centre and e5 kicks the f6 knight', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4', check: { kind: 'good', san: 'e5' } },
  { opening: 'Italian Game: Classical Variation', field: 'black', quote: 'Hit back with …Nf6 against e4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Italian Game: Classical Variation', field: 'black', quote: 'If d4 exd4 cxd4, …Bb4+ moves the bishop with check', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4', check: { kind: 'good', san: 'Bb4+' } },

  { opening: 'Italian Game: Evans Gambit', field: 'white', quote: 'After …Bxb4, play c3 and d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4', check: { kind: 'good', san: 'c3' } },
  // Black's 5th move is not given; read as 5…Ba5, the main line.
  { opening: 'Italian Game: Evans Gambit', field: 'white', quote: 'After …Bxb4, play c3 and d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Italian Game: Evans Gambit', field: 'black', quote: 'Accept and give a pawn back', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4', check: { kind: 'good', san: 'Bxb4' } },
  { opening: 'Italian Game: Evans Gambit', field: 'black', quote: 'decline with …Bb6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4', check: { kind: 'playable', san: 'Bb6' } },

  { opening: 'Italian Game: Giuoco Pianissimo, Canal Variation', field: 'black', quote: '…h6 asks the bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Bc5 d3 d6 Bg5', check: { kind: 'good', san: 'h6' } },
  // Before castling, Black can still go queenside, and 7…g5 is Stockfish's choice.
  { opening: 'Italian Game: Giuoco Pianissimo, Canal Variation', field: 'black', quote: "Don't play …g5 unless you can castle queenside", moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3 Nf6 d3 d6 Bg5 h6 Bh4', check: { kind: 'good', san: 'g5' } },
  // Once Black has castled kingside, …g5 runs into the Nxg5 sacrifice.
  { opening: 'Italian Game: Giuoco Pianissimo, Canal Variation', field: 'black', quote: "Don't play …g5 unless you can castle queenside", moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3 Nf6 d3 d6 Bg5 h6 Bh4 O-O Qd2', check: { kind: 'mistake', san: 'g5' } },

  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'white', quote: 'After …exd4 you choose: cxd4 for the full centre, e5 to kick the f6 knight, or O-O', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4', check: { kind: 'playable', san: 'cxd4' } },
  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'white', quote: 'After …exd4 you choose: cxd4 for the full centre, e5 to kick the f6 knight, or O-O', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4', check: { kind: 'playable', san: 'e5' } },
  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'white', quote: 'After …exd4 you choose: cxd4 for the full centre, e5 to kick the f6 knight, or O-O', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4', check: { kind: 'playable', san: 'O-O' } },
  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'black', quote: 'Take with 5…exd4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'black', quote: '5…Bb6? 6.dxe5 Ng4 7.Bxf7+ costs you material', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4', check: { kind: 'mistake', san: 'Bb6' } },
  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'black', quote: '5…Bb6? 6.dxe5 Ng4 7.Bxf7+ costs you material', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 dxe5 Ng4', check: { kind: 'good', san: 'Bxf7+' } },
  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'black', quote: 'meet cxd4 with …Bb4+', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4', check: { kind: 'good', san: 'Bb4+' } },
  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'black', quote: 'e5 with …d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Classical Variation, Center Attack', field: 'black', quote: 'O-O with …Nxe4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O', check: { kind: 'good', san: 'Nxe4' } },

  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'white', quote: 'Block the check with a piece on d2 for a calm game, or with Nc3', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+', check: { kind: 'playable', san: 'Bd2' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'white', quote: 'Block the check with a piece on d2 for a calm game, or with Nc3', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+', check: { kind: 'playable', san: 'Nbd2' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'white', quote: 'Block the check with a piece on d2 for a calm game, or with Nc3', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+', check: { kind: 'playable', san: 'Nc3' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'black', quote: 'Check at once with 6…Bb4+', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4', check: { kind: 'good', san: 'Bb4+' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'black', quote: '6…Bb6? 7.d5 and e5 drive your knights back', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4', check: { kind: 'mistake', san: 'Bb6' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'black', quote: '6…Bb6? 7.d5 and e5 drive your knights back', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'black', quote: '6…Bb6? 7.d5 and e5 drive your knights back', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 d5 Ne7', check: { kind: 'good', san: 'e5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'black', quote: 'After 7.Bd2, trade bishops and play …d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2', check: { kind: 'good', san: 'Bxd2+' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'black', quote: 'After 7.Bd2, trade bishops and play …d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Traditional Line', field: 'black', quote: 'After 7.Nc3, take with …Nxe4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3', check: { kind: 'good', san: 'Nxe4' } },

  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'white', quote: '9.d5 hits the c6 knight and is the most testing', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'white', quote: '9.bxc3 d5 is calmer', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3', check: { kind: 'playable', san: 'bxc3' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'black', quote: 'Against 9.d5, …Ne5 hits the c4 bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5', check: { kind: 'good', san: 'Ne5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'black', quote: 'Against 9.bxc3, …d5 hits the bishop too', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 bxc3', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'black', quote: 'After 10.Bd3, 10.Bb5 or 10.Re1, castle', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 bxc3 d5 Bd3', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'black', quote: 'After 10.Bd3, 10.Bb5 or 10.Re1, castle', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 bxc3 d5 Bb5', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'black', quote: 'After 10.Bd3, 10.Bb5 or 10.Re1, castle', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 bxc3 d5 Re1', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'black', quote: 'after 10.Ba3, which stops you castling, take the bishop with …dxc4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 bxc3 d5 Ba3', check: { kind: 'good', san: 'dxc4' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Main Line', field: 'white', quote: '9.bxc3 d5 is calmer, but Black keeps the extra pawn and is slightly better', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 bxc3 d5', check: { kind: 'eval', band: 'slight', side: 'black' } },

  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'white', quote: 'Castle', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'white', quote: 'Castle, then h3, Re1 or Nbd2: all keep the balance', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O', check: { kind: 'good', san: 'h3' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'white', quote: 'Castle, then h3, Re1 or Nbd2: all keep the balance', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'white', quote: 'Castle, then h3, Re1 or Nbd2: all keep the balance', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O', check: { kind: 'good', san: 'Nbd2' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'white', quote: 'Castle, then h3, Re1 or Nbd2: all keep the balance', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O', check: { kind: 'eval', band: 'level' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'black', quote: 'Play …d6 and castle', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', check: { kind: 'good', san: 'd6' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'black', quote: 'Play …d6 and castle', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'black', quote: 'then …a6 and …Ba7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O h3', check: { kind: 'good', san: 'a6' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'black', quote: 'then …a6 and …Ba7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 h3 a6 Bb3', check: { kind: 'good', san: 'Ba7' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'black', quote: '5…Nxe4?? 6.dxe4 just loses a piece', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', check: { kind: 'blunder', san: 'Nxe4' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'black', quote: '5…d5?! 6.exd5 Nxd5 7.Qb3 hits d5 and f7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', check: { kind: 'dubious', san: 'd5' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo', field: 'black', quote: '5…d5?! 6.exd5 Nxd5 7.Qb3 hits d5 and f7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d5 exd5 Nxd5', check: { kind: 'good', san: 'Qb3' } },

  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5', field: 'white', quote: 'Nbd2, h3 or Bb3 all keep the balance', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5', check: { kind: 'good', san: 'Nbd2' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5', field: 'white', quote: 'Nbd2, h3 or Bb3 all keep the balance', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5', check: { kind: 'good', san: 'h3' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5', field: 'white', quote: 'Nbd2, h3 or Bb3 all keep the balance', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5', check: { kind: 'good', san: 'Bb3' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5', field: 'white', quote: 'Nbd2, h3 or Bb3 all keep the balance', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5', check: { kind: 'eval', band: 'level' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5', field: 'black', quote: 'Play …h6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5 Nbd2', check: { kind: 'good', san: 'h6' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5', field: 'black', quote: 'then …Be6 and …Ba7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5 Nbd2 h6 h3', check: { kind: 'good', san: 'Be6' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5', field: 'black', quote: 'then …Be6 and …Ba7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O a4 a5 Nbd2 h6 h3 Be6 Re1', check: { kind: 'good', san: 'Ba7' } },

  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'white', quote: 'After …Bb6, a4 threatens a5, trapping the bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4 Bb6', check: { kind: 'good', san: 'a4' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'white', quote: 'After …Bb6, a4 threatens a5, trapping the bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4 Bb6 a4 O-O', check: { kind: 'good', san: 'a5' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'white', quote: 'After …Bb6, a4 threatens a5, trapping the bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4 Bb6 a4 O-O a5', check: { kind: 'eval', band: 'winning', side: 'white' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'white', quote: 'If Black answers …a5, push past with b5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4 Bb6 a4 a5', check: { kind: 'good', san: 'b5' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'black', quote: 'Drop back with 6…Bb6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4', check: { kind: 'good', san: 'Bb6' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'black', quote: 'meet a4 with …a5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4 Bb6 a4', check: { kind: 'good', san: 'a5' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'black', quote: 'After b5, reroute the knight with …Ne7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4 Bb6 a4 a5 b5', check: { kind: 'good', san: 'Ne7' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'black', quote: 'reroute the knight with …Ne7 and …Ng6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4 Bb6 a4 a5 b5 Ne7 O-O', check: { kind: 'good', san: 'Ng6' } },
  { opening: 'Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation', field: 'black', quote: '6…Bxb4? 7.cxb4 Nxb4 gives a piece for two pawns', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 b4', check: { kind: 'mistake', san: 'Bxb4' } },

  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'white', quote: 'Castle or play c3', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'white', quote: 'Castle or play c3', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6', check: { kind: 'good', san: 'c3' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'white', quote: 'Bg5 is playable', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6', check: { kind: 'playable', san: 'Bg5' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'white', quote: 'Ng5 is premature', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6', check: { kind: 'dubious', san: 'Ng5' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'black', quote: 'Play …d6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O', check: { kind: 'good', san: 'd6' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'black', quote: 'Play …d6, castle, and …a6 with …Ba7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'black', quote: 'Play …d6, castle, and …a6 with …Ba7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 h3 O-O c3', check: { kind: 'good', san: 'a6' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'black', quote: 'Play …d6, castle, and …a6 with …Ba7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 c3 d6 h3 a6 Bb3', check: { kind: 'good', san: 'Ba7' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'black', quote: 'Against Ng5, castle', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Ng5', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Giuoco Pianissimo, Normal', field: 'black', quote: 'Against Bg5, ask with …h6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Bg5', check: { kind: 'good', san: 'h6' } },

  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'white', quote: 'Keep the bishop with Bd3 or Be2', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5', check: { kind: 'playable', san: 'Bd3' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'white', quote: 'Keep the bishop with Bd3 or Be2', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5', check: { kind: 'playable', san: 'Be2' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'white', quote: 'after Bd3 d6, dxe5 and Nxe5 win back the pawn', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Bd3 d6', check: { kind: 'good', san: 'dxe5' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'white', quote: 'after Bd3 d6, dxe5 and Nxe5 win back the pawn', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Bd3 d6 dxe5 dxe5', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'white', quote: 'Nxe5 at once trades the bishop for the a5 knight, for quick development', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5', check: { kind: 'playable', san: 'Nxe5' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'white', quote: 'Bxf7+ is a mistake', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5', check: { kind: 'mistake', san: 'Bxf7+' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'black', quote: 'After Bd3 or Be2, hold e5 with …d6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Bd3', check: { kind: 'good', san: 'd6' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'black', quote: 'After Bd3 or Be2, hold e5 with …d6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Be2', check: { kind: 'good', san: 'd6' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'black', quote: 'After Nxe5, take on c4 and strike with …d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Nxe5', check: { kind: 'good', san: 'Nxc4' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'black', quote: 'After Nxe5, take on c4 and strike with …d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Nxe5 Nxc4 Nxc4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'black', quote: 'After Bxf7+, take, and after Nxe5+ go back to e8', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Bxf7+', check: { kind: 'good', san: 'Kxf7' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation, Cordel Line', field: 'black', quote: 'After Bxf7+, take, and after Nxe5+ go back to e8', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Bxf7+ Kxf7 Nxe5+', check: { kind: 'good', san: 'Ke8' } },

  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'idea', quote: 'Black can take it at once', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'white', quote: 'play 6.d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3 Nxe4', check: { kind: 'good', san: 'd4' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'white', quote: '…exd4 cxd4 d5 swaps the bishops off and the game is level', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3 Nxe4 d4 exd4 cxd4 d5 dxc5 dxc4', check: { kind: 'eval', band: 'level' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'white', quote: "Don't play 6.Re1?", moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3 Nxe4', check: { kind: 'mistake', san: 'Re1' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'white', quote: '…Bxf2+ wins the exchange', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3 Nxe4 Re1', check: { kind: 'good', san: 'Bxf2+' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'black', quote: 'Take with 5…Nxe4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'black', quote: 'Against 6.d4, take with …exd4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3 Nxe4 d4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'black', quote: 'after cxd4, …d5 hits the c4 bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3 Nxe4 d4 exd4 cxd4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'black', quote: 'Against 6.Re1, …Bxf2+ and …Bxe1 win the rook', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3 Nxe4 Re1', check: { kind: 'good', san: 'Bxf2+' } },
  { opening: 'Italian Game: Classical Variation, Albin Gambit', field: 'black', quote: 'Against 6.Re1, …Bxf2+ and …Bxe1 win the rook', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 c3 Nxe4 Re1 Bxf2+ Kh1', check: { kind: 'good', san: 'Bxe1' } },

  { opening: 'Italian Game: Scotch Gambit, Walbrodt-Baird Gambit', field: 'white', quote: 'Qe2 then pins the e4 knight', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O Nxe4 cxd4 d5 dxc5 dxc4', check: { kind: 'good', san: 'Qe2' } },
  { opening: 'Italian Game: Scotch Gambit, Walbrodt-Baird Gambit', field: 'black', quote: 'Take with 6…Nxe4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Italian Game: Scotch Gambit, Walbrodt-Baird Gambit', field: 'black', quote: 'After cxd4, …d5 hits the c4 bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O Nxe4 cxd4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Scotch Gambit, Walbrodt-Baird Gambit', field: 'black', quote: 'after Re1, …d5 guards the knight', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O Nxe4 Re1', check: { kind: 'good', san: 'd5' } },

  { opening: "Italian Game: Giuoco Piano, Greco's Attack", field: 'white', quote: 'After …Nxe4, castle', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4', check: { kind: 'good', san: 'O-O' } },
  { opening: "Italian Game: Giuoco Piano, Greco's Attack", field: 'black', quote: 'Take with 7…Nxe4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3', check: { kind: 'good', san: 'Nxe4' } },
  { opening: "Italian Game: Giuoco Piano, Greco's Attack", field: 'black', quote: '7…d5?', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3', check: { kind: 'mistake', san: 'd5' } },
  { opening: "Italian Game: Giuoco Piano, Greco's Attack", field: 'black', quote: '8.exd5 Nxd5 9.O-O leaves White clearly better', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 d5 exd5 Nxd5 O-O', check: { kind: 'eval', band: 'clear', side: 'white' } },
  { opening: "Italian Game: Giuoco Piano, Greco's Attack", field: 'black', quote: 'After 8.O-O, …Bxc3 is simplest', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O', check: { kind: 'good', san: 'Bxc3' } },

  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'white', quote: 'After 9…Bf6, Re1', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Bf6', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'white', quote: 'Rxe4 is the long main line', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Bf6 Re1 Ne7', check: { kind: 'good', san: 'Rxe4' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'white', quote: 'Qd4 forks both knights', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Ne5 bxc3 Nxc4', check: { kind: 'good', san: 'Qd4' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'black', quote: '9…Ne5 is the simplest', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5', check: { kind: 'good', san: 'Ne5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'black', quote: '11.Qd4 O-O', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Ne5 bxc3 Nxc4 Qd4', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'black', quote: '12.Qxe4 Nd6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Ne5 bxc3 Nxc4 Qd4 O-O Qxe4', check: { kind: 'good', san: 'Nd6' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'black', quote: '9…Bf6 10.Re1 Ne7 is the long main line', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5', check: { kind: 'good', san: 'Bf6' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'black', quote: '9…Bf6 10.Re1 Ne7 is the long main line', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Bf6 Re1', check: { kind: 'good', san: 'Ne7' } },

  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'white', quote: '7.Bb5 Ne4 8.cxd4 wins the pawn back', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5', check: { kind: 'good', san: 'Bb5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'white', quote: '7.Bb5 Ne4 8.cxd4 wins the pawn back', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'white', quote: '7.exf6 dxc4 is messier and clearly better for Black', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 exf6 dxc4', check: { kind: 'eval', band: 'clear', side: 'black' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'black', quote: '6…d5 hits the bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'black', quote: 'After 7.Bb5, …Ne4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5', check: { kind: 'good', san: 'Ne4' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'black', quote: 'and …Bb6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 Bb5 Ne4 cxd4', check: { kind: 'good', san: 'Bb6' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'black', quote: 'after 7.exf6, …dxc4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 exf6', check: { kind: 'good', san: 'dxc4' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'black', quote: '…Rg8 once fxg7 comes', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 d5 exf6 dxc4 fxg7', check: { kind: 'good', san: 'Rg8' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'black', quote: '6…Ne4? fails to 7.Bd5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5', check: { kind: 'mistake', san: 'Ne4' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Modern Line', field: 'black', quote: '6…Ne4? fails to 7.Bd5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5 Ne4', check: { kind: 'good', san: 'Bd5' } },

  { opening: 'Italian Game: Deutz Gambit', field: 'white', quote: 'f4 or Bg5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4 Nxd4', check: { kind: 'playable', san: 'f4' } },
  { opening: 'Italian Game: Deutz Gambit', field: 'white', quote: 'f4 or Bg5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4 Nxd4', check: { kind: 'playable', san: 'Bg5' } },
  { opening: 'Italian Game: Deutz Gambit', field: 'white', quote: 'After 5…exd4, 6.e5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 exd4', check: { kind: 'good', san: 'e5' } },
  { opening: 'Italian Game: Deutz Gambit', field: 'black', quote: '5…Bxd4 6.Nxd4 Nxd4 is the simplest', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4', check: { kind: 'good', san: 'Bxd4' } },
  { opening: 'Italian Game: Deutz Gambit', field: 'black', quote: '5…Bxd4 6.Nxd4 Nxd4 is the simplest', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Italian Game: Deutz Gambit', field: 'black', quote: 'Meet 7.f4 with …d6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4 Nxd4 f4', check: { kind: 'good', san: 'd6' } },
  { opening: 'Italian Game: Deutz Gambit', field: 'black', quote: '7.Bg5 with …Qe7 or …h6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4 Nxd4 Bg5', check: { kind: 'playable', san: 'Qe7' } },
  { opening: 'Italian Game: Deutz Gambit', field: 'black', quote: '7.Bg5 with …Qe7 or …h6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4 Bxd4 Nxd4 Nxd4 Bg5', check: { kind: 'playable', san: 'h6' } },
  { opening: 'Italian Game: Deutz Gambit', field: 'black', quote: '5…exd4 allows the sharp Max Lange', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d4', check: { kind: 'dubious', san: 'exd4' } },

  { opening: "Italian Game: Bird's Attack", field: 'white', quote: 'Follow up with d3 and a4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6', check: { kind: 'good', san: 'd3' } },
  { opening: "Italian Game: Bird's Attack", field: 'white', quote: 'Follow up with d3 and a4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6 d3 d6', check: { kind: 'good', san: 'a4' } },
  { opening: "Italian Game: Bird's Attack", field: 'black', quote: '5…Bb6 keeps the bishop on its diagonal', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4', check: { kind: 'good', san: 'Bb6' } },
  { opening: "Italian Game: Bird's Attack", field: 'black', quote: 'then …d6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6 d3', check: { kind: 'good', san: 'd6' } },
  { opening: "Italian Game: Bird's Attack", field: 'black', quote: '5…Be7 is also good', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4', check: { kind: 'good', san: 'Be7' } },

  { opening: 'Italian Game: Evans Gambit Accepted', field: 'white', quote: 'Play 5.c3', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4', check: { kind: 'good', san: 'c3' } },
  { opening: 'Italian Game: Evans Gambit Accepted', field: 'white', quote: 'then 6.d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7', check: { kind: 'good', san: 'd4' } },
  { opening: 'Italian Game: Evans Gambit Accepted', field: 'white', quote: '6.Qb3, hitting f7, is the other try', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7', check: { kind: 'playable', san: 'Qb3' } },
  { opening: 'Italian Game: Evans Gambit Accepted', field: 'black', quote: 'Retreat with 5…Be7 (or 5…Ba5)', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3', check: { kind: 'good', san: 'Be7' } },
  { opening: 'Italian Game: Evans Gambit Accepted', field: 'black', quote: 'Retreat with 5…Be7 (or 5…Ba5)', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3', check: { kind: 'good', san: 'Ba5' } },

  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'white', quote: 'Play 6.d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7', check: { kind: 'good', san: 'd4' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'white', quote: 'keep your bishop with Bd3 or Be2, or grab e5 with Nxe5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5', check: { kind: 'playable', san: 'Bd3' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'white', quote: 'keep your bishop with Bd3 or Be2, or grab e5 with Nxe5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5', check: { kind: 'playable', san: 'Be2' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'white', quote: 'keep your bishop with Bd3 or Be2, or grab e5 with Nxe5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5', check: { kind: 'playable', san: 'Nxe5' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'black', quote: 'Against 6.d4, …Na5 hits the c4 bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4', check: { kind: 'good', san: 'Na5' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'black', quote: 'then …d6 holds e5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 d4 Na5 Bd3', check: { kind: 'good', san: 'd6' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'black', quote: 'Against 6.Qb3, …Nh6 guards f7', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 Qb3', check: { kind: 'good', san: 'Nh6' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'black', quote: 'Against 6.O-O, …Nf6 and …d6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 O-O', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Italian Game: Evans Gambit, Anderssen Variation', field: 'black', quote: 'Against 6.O-O, …Nf6 and …d6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Be7 O-O Nf6 d4', check: { kind: 'good', san: 'd6' } },

  { opening: 'Italian Game: Jerome Gambit', field: 'idea', quote: 'It is unsound.', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5', check: { kind: 'mistake', san: 'Bxf7+' } },
  { opening: 'Italian Game: Jerome Gambit', field: 'white', quote: 'Black is winning', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Nxe5 Qh5+ Kf8 Qxe5', check: { kind: 'eval', band: 'winning', side: 'black' } },
  { opening: 'Italian Game: Jerome Gambit', field: 'black', quote: 'Take everything: …Kxf7 and …Nxe5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+', check: { kind: 'good', san: 'Kxf7' } },
  { opening: 'Italian Game: Jerome Gambit', field: 'black', quote: 'Take everything: …Kxf7 and …Nxe5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Italian Game: Jerome Gambit', field: 'black', quote: 'step aside with …Kf8 or …Ke6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Nxe5 Qh5+', check: { kind: 'playable', san: 'Kf8' } },
  { opening: 'Italian Game: Jerome Gambit', field: 'black', quote: 'step aside with …Kf8 or …Ke6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Nxe5 Qh5+', check: { kind: 'playable', san: 'Ke6' } },
  { opening: 'Italian Game: Jerome Gambit', field: 'black', quote: 'Not 6…Ng6?, which loses the c5 bishop to Qd5+', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Nxe5 Qh5+', check: { kind: 'mistake', san: 'Ng6' } },
  { opening: 'Italian Game: Jerome Gambit', field: 'black', quote: 'Not 6…Ng6?, which loses the c5 bishop to Qd5+', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+ Kxf7 Nxe5+ Nxe5 Qh5+ Ng6', check: { kind: 'good', san: 'Qd5+' } },

  { opening: "Italian Game: Giuoco Piano, Greco's Attack", field: 'white', quote: 'Then 9.d5 (the Moeller-Therkatz Attack) gives you activity for the pawn', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3', check: { kind: 'playable', san: 'd5' } },
  { opening: "Italian Game: Giuoco Piano, Greco's Attack", field: 'white', quote: 'after 9.bxc3 d5, Black is slightly better', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 bxc3 d5', check: { kind: 'eval', band: 'slight', side: 'black' } },
  { opening: "Italian Game: Giuoco Piano, Greco's Attack", field: 'white', quote: 'keeps the game roughly level', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5', check: { kind: 'eval', band: 'level' } },
  { opening: 'Italian Game: Scotch Gambit, Walbrodt-Baird Gambit', field: 'white', quote: 'cxd4 d5 dxc5 dxc4 gives open play', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O Nxe4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'Italian Game: Scotch Gambit, Walbrodt-Baird Gambit', field: 'white', quote: 'cxd4 d5 dxc5 dxc4 gives open play', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O Nxe4 cxd4 d5', check: { kind: 'good', san: 'dxc5' } },
  { opening: "Italian Game: Bird's Attack", field: 'white', quote: 'threatening a5 to trap a bishop on b6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6 d3 d6 a4 O-O', check: { kind: 'good', san: 'a5' } },
  { opening: "Italian Game: Bird's Attack", field: 'white', quote: 'threatening a5 to trap a bishop on b6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6 d3 d6 a4 O-O a5', check: { kind: 'eval', band: 'winning', side: 'white' } },
  { opening: "Italian Game: Bird's Attack", field: 'white', quote: 'b5 can push the c6 knight away from e5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6 d3 d6 a4 a5', check: { kind: 'good', san: 'b5' } },
  { opening: "Italian Game: Bird's Attack", field: 'black', quote: '…a5 or …a6 so the bishop always has a way out', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6 d3 d6 a4', check: { kind: 'playable', san: 'a5' } },
  { opening: "Italian Game: Bird's Attack", field: 'black', quote: '…a5 or …a6 so the bishop always has a way out', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 b4 Bb6 d3 d6 a4', check: { kind: 'playable', san: 'a6' } },
  { opening: 'Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack', field: 'white', quote: 'After 9…Ne5, bxc3', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5 Ne5', check: { kind: 'good', san: 'bxc3' } },

  { opening: 'Italian Game: Hungarian Defense', field: 'white', quote: 'Take the centre with d4', moves: 'e4 e5 Nf3 Nc6 Bc4 Be7', check: { kind: 'good', san: 'd4' } },
  // The recapture is not named; read as 5.Nxd4.
  { opening: 'Italian Game: Hungarian Defense', field: 'white', quote: 'against …exd4 recapture and develop', moves: 'e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Italian Game: Hungarian Defense', field: 'white', quote: 'against …d6, d5 gains space', moves: 'e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6', check: { kind: 'good', san: 'd5' } },

  { opening: 'Italian Game: Paris Defense', field: 'white', quote: 'Take the centre with c3 and d4 (or d4 at once)', moves: 'e4 e5 Nf3 Nc6 Bc4 d6', check: { kind: 'good', san: 'c3' } },
  { opening: 'Italian Game: Paris Defense', field: 'white', quote: 'Take the centre with c3 and d4 (or d4 at once)', moves: 'e4 e5 Nf3 Nc6 Bc4 d6', check: { kind: 'good', san: 'd4' } },
  // No moment given; read as 4.c3 Nf6, the first chance for …Nf6 in the white field's plan.
  { opening: 'Italian Game: Paris Defense', field: 'white', quote: 'Once Black plays …Nf6, Ng5 against f7 becomes a real threat', moves: 'e4 e5 Nf3 Nc6 Bc4 d6 c3 Nf6', check: { kind: 'good', san: 'Ng5' } },

  { opening: 'Italian Game: Rosentreter Gambit', field: 'white', quote: 'After …exd4, play c3 or Ng5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4', check: { kind: 'good', san: 'c3' } },
  { opening: 'Italian Game: Rosentreter Gambit', field: 'white', quote: 'After …exd4, play c3 or Ng5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4', check: { kind: 'good', san: 'Ng5' } },
  // "Either capture" names two of the three captures (…exd4, …Bxd4, …Nxd4); read as …exd4 and …Bxd4.
  { opening: 'Italian Game: Rosentreter Gambit', field: 'black', quote: '…Nxd4, …exd4 and …Bxd4 are all playable', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4', check: { kind: 'playable', san: 'Nxd4' } },
  { opening: 'Italian Game: Rosentreter Gambit', field: 'black', quote: '…Nxd4, …exd4 and …Bxd4 are all playable', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4', check: { kind: 'playable', san: 'exd4' } },
  { opening: 'Italian Game: Rosentreter Gambit', field: 'black', quote: '…Nxd4, …exd4 and …Bxd4 are all playable', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4', check: { kind: 'playable', san: 'Bxd4' } },
  { opening: 'Italian Game: Rosentreter Gambit', field: 'black', quote: '…exd4 is the simplest', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4', check: { kind: 'playable', san: 'exd4' } },
  { opening: 'Italian Game: Rosentreter Gambit', field: 'black', quote: 'against c3, …Nf6 leads into the Classical', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 c3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Italian Game: Rosentreter Gambit', field: 'black', quote: 'against O-O, …d6 stops e5', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 d4 exd4 O-O', check: { kind: 'good', san: 'd6' } },

  { opening: 'Italian Game: Rousseau Gambit', field: 'idea', quote: '3…f5 is a dubious counter-gambit', moves: 'e4 e5 Nf3 Nc6 Bc4', check: { kind: 'dubious', san: 'f5' } },
  { opening: 'Italian Game: Rousseau Gambit', field: 'white', quote: '4.d4 hits e5', moves: 'e4 e5 Nf3 Nc6 Bc4 f5', check: { kind: 'good', san: 'd4' } },
  // White's 4th move is not given; read as 4.d4, the white field's move.
  { opening: 'Italian Game: Rousseau Gambit', field: 'black', quote: 'Take with …exd4', moves: 'e4 e5 Nf3 Nc6 Bc4 f5 d4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Italian Game: Rousseau Gambit', field: 'black', quote: '…fxe4 is also playable', moves: 'e4 e5 Nf3 Nc6 Bc4 f5 d4', check: { kind: 'playable', san: 'fxe4' } },
  { opening: 'Italian Game: Rousseau Gambit', field: 'black', quote: 'It is objectively bad', moves: 'e4 e5 Nf3 Nc6 Bc4', check: { kind: 'mistake', san: 'f5' } },
  { opening: 'Italian Game: Rousseau Gambit', field: 'black', quote: '3…Nf6 or 3…Bc5 are sound', moves: 'e4 e5 Nf3 Nc6 Bc4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Italian Game: Rousseau Gambit', field: 'black', quote: '3…Nf6 or 3…Bc5 are sound', moves: 'e4 e5 Nf3 Nc6 Bc4', check: { kind: 'good', san: 'Bc5' } },

  { opening: 'Italian Game: Two Knights Defense', field: 'black', quote: 'Against Ng5, …d5 and …Na5', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Two Knights Defense', field: 'black', quote: 'Against Ng5, …d5 and …Na5', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5', check: { kind: 'good', san: 'Na5' } },
  { opening: 'Italian Game: Two Knights Defense', field: 'black', quote: 'Against d4, take', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4', check: { kind: 'good', san: 'exd4' } },

  { opening: 'Italian Game: Two Knights Defense, Knight Attack', field: 'idea', quote: 'Black must block with …d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Two Knights Defense, Knight Attack', field: 'white', quote: 'if …Na5 play Bb5+', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5', check: { kind: 'good', san: 'Bb5+' } },
  { opening: 'Italian Game: Two Knights Defense, Knight Attack', field: 'white', quote: 'after …c6 dxc6 bxc6, Be2', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Italian Game: Two Knights Defense, Knight Attack', field: 'white', quote: 'Against 5…Nxd5? the Fried Liver (Nxf7) or d4 is dangerous for Black', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5', check: { kind: 'mistake', san: 'Nxd5' } },
  { opening: 'Italian Game: Two Knights Defense, Knight Attack', field: 'white', quote: 'Against 5…Nxd5? the Fried Liver (Nxf7) or d4 is dangerous for Black', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5', check: { kind: 'good', san: 'Nxf7' } },
  { opening: 'Italian Game: Two Knights Defense, Knight Attack', field: 'white', quote: 'Against 5…Nxd5? the Fried Liver (Nxf7) or d4 is dangerous for Black', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Italian Game: Two Knights Defense, Knight Attack', field: 'black', quote: '4…d5 5.exd5 Na5! hits the bishop', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5', check: { kind: 'good', san: 'Na5' } },
  { opening: 'Italian Game: Two Knights Defense, Knight Attack', field: 'black', quote: 'Never 5…Nxd5?', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5', check: { kind: 'mistake', san: 'Nxd5' } },

  { opening: 'Italian Game: Two Knights Defense, Open Variation', field: 'white', quote: '5.e5 kicks the knight, or 5.O-O gambits', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4', check: { kind: 'good', san: 'e5' } },
  { opening: 'Italian Game: Two Knights Defense, Open Variation', field: 'white', quote: '5.e5 kicks the knight, or 5.O-O gambits', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Italian Game: Two Knights Defense, Open Variation', field: 'white', quote: '5.O-O gambits and Re1 hits e4 along the e-file', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Italian Game: Two Knights Defense, Open Variation', field: 'black', quote: 'Take 4…exd4.', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Italian Game: Two Knights Defense, Open Variation', field: 'black', quote: 'Meet 5.e5 with 5…d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 e5', check: { kind: 'good', san: 'd5' } },
  { opening: 'Italian Game: Two Knights Defense, Open Variation', field: 'black', quote: '5.O-O with 5…Nxe4 6.Re1 d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Italian Game: Two Knights Defense, Open Variation', field: 'black', quote: '5.O-O with 5…Nxe4 6.Re1 d5', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Re1', check: { kind: 'good', san: 'd5' } },

  { opening: 'Ruy Lopez', field: 'black', quote: '3…a6 asks the bishop, 3…Nf6 counterattacks e4', moves: 'e4 e5 Nf3 Nc6 Bb5', check: { kind: 'good', san: 'a6' } },
  { opening: 'Ruy Lopez', field: 'black', quote: '3…a6 asks the bishop, 3…Nf6 counterattacks e4', moves: 'e4 e5 Nf3 Nc6 Bb5', check: { kind: 'good', san: 'Nf6' } },

  { opening: 'Ruy Lopez: Berlin Defense', field: 'white', quote: '4.O-O Nxe4 5.d4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Ruy Lopez: Berlin Defense', field: 'white', quote: '4.O-O Nxe4 5.d4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4', check: { kind: 'good', san: 'd4' } },
  { opening: 'Ruy Lopez: Berlin Defense', field: 'white', quote: '4.d3 keeps queens on', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6', check: { kind: 'good', san: 'd3' } },
  { opening: 'Ruy Lopez: Berlin Defense', field: 'black', quote: '4…Nxe4 is the main line', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Ruy Lopez: Berlin Defense', field: 'black', quote: 'Against 4.d3, …Bc5 and …d6 are solid', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3', check: { kind: 'good', san: 'Bc5' } },
  { opening: 'Ruy Lopez: Berlin Defense', field: 'white', quote: '5.Nxe5?! Qd4 wins it back, and Black is clearly better', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 Bxc6 dxc6', check: { kind: 'dubious', san: 'Nxe5' } },
  { opening: 'Ruy Lopez: Berlin Defense', field: 'white', quote: '5.Nxe5?! Qd4 wins it back, and Black is clearly better', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 Bxc6 dxc6 Nxe5 Qd4', check: { kind: 'eval', band: 'clear', side: 'black' } },
  { opening: 'Ruy Lopez: Berlin Defense', field: 'black', quote: 'Against 4.Bxc6, recapture with the d-pawn', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 Bxc6', check: { kind: 'good', san: 'dxc6' } },
  { opening: 'Ruy Lopez: Berlin Defense', field: 'black', quote: 'meet Nxe5 with …Qd4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 Bxc6 dxc6 Nxe5', check: { kind: 'good', san: 'Qd4' } },

  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'idea', quote: 'White wins it back with d4 or Re1', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4', check: { kind: 'good', san: 'd4' } },
  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'idea', quote: 'White wins it back with d4 or Re1', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'white', quote: '5.d4 is the main move', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4', check: { kind: 'good', san: 'd4' } },
  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'white', quote: '5.Re1 Nd6 6.Nxe5 is calmer and leads to level, symmetrical play', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'white', quote: '5.Re1 Nd6 6.Nxe5 is calmer and leads to level, symmetrical play', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5', check: { kind: 'eval', band: 'level' } },
  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'black', quote: 'When the knight is attacked, drop it to d6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1', check: { kind: 'good', san: 'Nd6' } },
  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'white', quote: 'heading for the Berlin endgame after 5…Nd6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4', check: { kind: 'good', san: 'Nd6' } },
  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'black', quote: 'When the knight is attacked, drop it to d6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Qe2', check: { kind: 'good', san: 'Nd6' } },
  { opening: 'Ruy Lopez: Berlin Defense, Rio Gambit Accepted', field: 'black', quote: 'avoid 5…exd4?!', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4', check: { kind: 'dubious', san: 'exd4' } },

  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'white', quote: '6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 is the main line', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6', check: { kind: 'good', san: 'Bxc6' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'white', quote: '6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 is the main line', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6', check: { kind: 'good', san: 'dxe5' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'white', quote: '6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 is the main line', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5', check: { kind: 'good', san: 'Qxd8+' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'white', quote: '8.Qe2 keeps the queens on', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5', check: { kind: 'playable', san: 'Qe2' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'white', quote: '6.dxe5 Nxb5 7.a4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6', check: { kind: 'playable', san: 'dxe5' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'white', quote: '6.dxe5 Nxb5 7.a4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5 Nxb5', check: { kind: 'good', san: 'a4' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'black', quote: 'Recapture 6…dxc6, not 6…bxc6?', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6', check: { kind: 'good', san: 'dxc6' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'black', quote: 'Recapture 6…dxc6, not 6…bxc6?', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6', check: { kind: 'mistake', san: 'bxc6' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'black', quote: 'put the knight on f5 after 7.dxe5', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5', check: { kind: 'good', san: 'Nf5' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation", field: 'black', quote: 'Against 8.Qe2, 8…Nd4 hits the queen', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qe2', check: { kind: 'good', san: 'Nd4' } },

  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'idea', quote: 'With best play it is level', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8', check: { kind: 'eval', band: 'level' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'white', quote: 'Develop with Nc3', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8', check: { kind: 'good', san: 'Nc3' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'white', quote: 'Nc3, h3, Rd1 and Bf4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8', check: { kind: 'good', san: 'h3' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'white', quote: 'Nc3, h3, Rd1 and Bf4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8', check: { kind: 'good', san: 'Rd1' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'white', quote: 'Nc3, h3, Rd1 and Bf4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8', check: { kind: 'good', san: 'Bf4' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'white', quote: 'starting with g4 to chase the f5 knight', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8 h3 Be7', check: { kind: 'good', san: 'g4' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'black', quote: 'Bring the king to e8, or to c8 behind …Bd7', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3', check: { kind: 'good', san: 'Ke8' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'black', quote: 'Bring the king to e8, or to c8 behind …Bd7', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3', check: { kind: 'good', san: 'Bd7' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'black', quote: 'Bring the king to e8, or to c8 behind …Bd7', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Bd7 Rd1', check: { kind: 'good', san: 'Kc8' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'black', quote: "play …h6, which keeps White's pieces off g5, or …h5 against g4", moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8 h3', check: { kind: 'good', san: 'h6' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'black', quote: "play …h6, which keeps White's pieces off g5, or …h5 against g4", moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8 h3', check: { kind: 'good', san: 'h5' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'black', quote: '9.Nc3 Ke8 is sound', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3', check: { kind: 'good', san: 'Ke8' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'black', quote: 'after 9.Rd1+ the king goes to e8 too', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Rd1+', check: { kind: 'good', san: 'Ke8' } },
  { opening: "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense", field: 'black', quote: '9…Bd7? 10.g4 drives the f5 knight to h6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Rd1+', check: { kind: 'mistake', san: 'Bd7' } },

  { opening: "Ruy Lopez: Open Berlin Defense, l'Hermet Variation", field: 'white', quote: 'After 6…Nxb5, 7.a4 drives the knight back', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5 Nxb5', check: { kind: 'good', san: 'a4' } },
  { opening: "Ruy Lopez: Open Berlin Defense, l'Hermet Variation", field: 'black', quote: 'Take with 6…Nxb5', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5', check: { kind: 'good', san: 'Nxb5' } },
  { opening: "Ruy Lopez: Open Berlin Defense, l'Hermet Variation", field: 'black', quote: 'then 7…Nbd4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5 Nxb5 a4', check: { kind: 'good', san: 'Nbd4' } },
  { opening: "Ruy Lopez: Open Berlin Defense, l'Hermet Variation", field: 'black', quote: 'free the game with …d5', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 dxe5 Nxb5 a4 Nbd4 Nxd4 Nxd4 Qxd4', check: { kind: 'good', san: 'd5' } },

  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'white', quote: 'After 6…exd4 7.Re1+ Be7 8.Nxd4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7', check: { kind: 'playable', san: 'Nxd4' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'white', quote: 'you are still a pawn down, and Black is slightly better', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4', check: { kind: 'eval', band: 'slight', side: 'black' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'white', quote: 'drop the knight back with 9.Nf3 before Nc3', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4 O-O', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'white', quote: 'drop the knight back with 9.Nf3 before Nc3', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4 O-O Nf3 Bf6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'white', quote: '9.Nc3? at once is met by 9…Nxd4 10.Qxd4 c6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4 O-O', check: { kind: 'mistake', san: 'Nc3' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'white', quote: '9.Nc3? at once is met by 9…Nxd4 10.Qxd4 c6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4 O-O Nc3', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'white', quote: '9.Nc3? at once is met by 9…Nxd4 10.Qxd4 c6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4 O-O Nc3 Nxd4 Qxd4', check: { kind: 'good', san: 'c6' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'black', quote: 'Take with 6…exd4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'black', quote: 'block 7.Re1+ with …Be7', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+', check: { kind: 'good', san: 'Be7' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'black', quote: 'then castle', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'black', quote: 'Against 9.Nf3, develop with …Bf6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4 O-O Nf3', check: { kind: 'good', san: 'Bf6' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'black', quote: '…a5 and …b5 drive the a4 bishop back', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4 O-O Nf3 Bf6 Nc3', check: { kind: 'good', san: 'a5' } },
  { opening: 'Ruy Lopez: Open Berlin Defense, Showalter Variation', field: 'black', quote: '…a5 and …b5 drive the a4 bishop back', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Ba4 exd4 Re1+ Be7 Nxd4 O-O Nf3 Bf6 Nc3 a5 Nd5', check: { kind: 'good', san: 'b5' } },

  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'white', quote: 'Castle, then c3, h3 and Re1', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'white', quote: 'Castle, then c3, h3 and Re1', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O d6', check: { kind: 'good', san: 'c3' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'white', quote: 'Castle, then c3, h3 and Re1', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O d6 c3 O-O', check: { kind: 'good', san: 'h3' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'white', quote: 'Castle, then c3, h3 and Re1', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O d6 c3 O-O h3 Bb6', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'white', quote: 'd4 when you are ready', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O d6 c3 O-O h3 Bb6 Re1 Ne7', check: { kind: 'good', san: 'd4' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'black', quote: '4…Bc5 and 5…d6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3', check: { kind: 'good', san: 'Bc5' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'black', quote: '4…Bc5 and 5…d6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O', check: { kind: 'good', san: 'd6' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'black', quote: '5…O-O?! 6.Bxc6 bxc6 7.Nxe5 wins a pawn', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O', check: { kind: 'dubious', san: 'O-O' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'black', quote: '5…O-O?! 6.Bxc6 bxc6 7.Nxe5 wins a pawn', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O O-O Bxc6 bxc6 Nxe5', check: { kind: 'eval', band: 'clear', side: 'white' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'black', quote: 'When c3 comes, castle, then drop the bishop to b6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O d6 c3', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation', field: 'black', quote: 'When c3 comes, castle, then drop the bishop to b6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 O-O d6 c3 O-O h3', check: { kind: 'good', san: 'Bb6' } },

  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation', field: 'white', quote: 'After 5…Bxe3 6.fxe3', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Be3 Bxe3', check: { kind: 'good', san: 'fxe3' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation', field: 'white', quote: 'Castle, and your rook lands on the half-open f-file', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Be3 Bxe3 fxe3 d6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation', field: 'black', quote: 'Take with 5…Bxe3', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Be3', check: { kind: 'good', san: 'Bxe3' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation', field: 'black', quote: 'Then …d6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Be3 Bxe3 fxe3', check: { kind: 'good', san: 'd6' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation', field: 'black', quote: '…d6, castle', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Be3 Bxe3 fxe3 d6 O-O', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation', field: 'black', quote: '…Ne7–g6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Be3 Bxe3 fxe3 d6 O-O O-O Nc3', check: { kind: 'good', san: 'Ne7' } },
  { opening: 'Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation', field: 'black', quote: '…Ne7–g6', moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 Be3 Bxe3 fxe3 d6 O-O O-O Nc3 Ne7 d4 c6 Bd3', check: { kind: 'good', san: 'Ng6' } },

  { opening: 'Ruy Lopez: Bird Variation', field: 'white', quote: '4.Nxd4 exd4 5.O-O', moves: 'e4 e5 Nf3 Nc6 Bb5 Nd4', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Ruy Lopez: Bird Variation', field: 'white', quote: '4.Nxd4 exd4 5.O-O', moves: 'e4 e5 Nf3 Nc6 Bb5 Nd4 Nxd4 exd4', check: { kind: 'good', san: 'O-O' } },
  // No moment given; read as Black's 5th move after the white field's 5.O-O.
  { opening: 'Ruy Lopez: Bird Variation', field: 'black', quote: '…c6 kicks the bishop', moves: 'e4 e5 Nf3 Nc6 Bb5 Nd4 Nxd4 exd4 O-O', check: { kind: 'good', san: 'c6' } },

  { opening: 'Ruy Lopez: Classical Variation', field: 'white', quote: 'c3 and d4 gain time on the c5 bishop; you can castle first', moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5', check: { kind: 'good', san: 'c3' } },
  { opening: 'Ruy Lopez: Classical Variation', field: 'white', quote: 'c3 and d4 gain time on the c5 bishop; you can castle first', moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5', check: { kind: 'good', san: 'O-O' } },
  // Read after 4.O-O, the usual moment for …Nd4.
  { opening: 'Ruy Lopez: Classical Variation', field: 'white', quote: 'If Black plays …Nd4, Nxd4 Bxd4 and c3 kick the bishop', moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5 O-O Nd4', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Ruy Lopez: Classical Variation', field: 'white', quote: 'If Black plays …Nd4, Nxd4 Bxd4 and c3 kick the bishop', moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5 O-O Nd4 Nxd4 Bxd4', check: { kind: 'good', san: 'c3' } },

  { opening: 'Ruy Lopez: Cozio Defense', field: 'white', quote: 'c3 and d4, or O-O and d4, or Nc3 and d4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nge7', check: { kind: 'playable', san: 'c3' } },
  { opening: 'Ruy Lopez: Cozio Defense', field: 'white', quote: 'c3 and d4, or O-O and d4, or Nc3 and d4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nge7', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Ruy Lopez: Cozio Defense', field: 'white', quote: 'c3 and d4, or O-O and d4, or Nc3 and d4', moves: 'e4 e5 Nf3 Nc6 Bb5 Nge7', check: { kind: 'good', san: 'Nc3' } },

  { opening: 'Ruy Lopez: Morphy Defense', field: 'white', quote: 'Ba4, O-O, Re1, c3, h3 and d4: the Closed Spanish', moves: 'e4 e5 Nf3 Nc6 Bb5 a6', check: { kind: 'good', san: 'Ba4' } },
  { opening: 'Ruy Lopez: Morphy Defense', field: 'white', quote: '4.Bxc6 (the Exchange) gives a simpler endgame-style game', moves: 'e4 e5 Nf3 Nc6 Bb5 a6', check: { kind: 'good', san: 'Bxc6' } },
  { opening: 'Ruy Lopez: Morphy Defense', field: 'black', quote: '…Nf6, …Be7, …b5, …d6 and …O-O', moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4', check: { kind: 'good', san: 'Nf6' } },

  { opening: 'Ruy Lopez: Morphy Defense, Tarrasch Variation', field: 'black', quote: '…b5 (Bb3) gains space', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Ba4', check: { kind: 'good', san: 'b5' } },
  { opening: 'Ruy Lopez: Morphy Defense, Tarrasch Variation', field: 'black', quote: 'then …Bc5 or …Be7', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Ba4 b5 Bb3', check: { kind: 'good', san: 'Bc5' } },
  { opening: 'Ruy Lopez: Morphy Defense, Tarrasch Variation', field: 'black', quote: 'then …Bc5 or …Be7', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Ba4 b5 Bb3', check: { kind: 'good', san: 'Be7' } },

  { opening: 'Ruy Lopez: Schliemann Defense', field: 'white', quote: '4.Nc3 is the main answer', moves: 'e4 e5 Nf3 Nc6 Bb5 f5', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Ruy Lopez: Schliemann Defense', field: 'white', quote: 'meeting …fxe4 with Nxe4', moves: 'e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Ruy Lopez: Schliemann Defense', field: 'white', quote: '4.d3 gives a quieter game', moves: 'e4 e5 Nf3 Nc6 Bb5 f5', check: { kind: 'good', san: 'd3' } },
  { opening: 'Ruy Lopez: Schliemann Defense', field: 'black', quote: '…fxe4, …Nf6 and …d5 to grab the centre', moves: 'e4 e5 Nf3 Nc6 Bb5 f5 Nc3', check: { kind: 'good', san: 'fxe4' } },
  // Read against the white field's 4.Nc3 fxe4 5.Nxe4.
  { opening: 'Ruy Lopez: Schliemann Defense', field: 'black', quote: '…fxe4, …Nf6 and …d5 to grab the centre', moves: 'e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4', check: { kind: 'good', san: 'Nf6' } },

  { opening: 'Ruy Lopez: Steinitz Defense', field: 'white', quote: 'd4 at once', moves: 'e4 e5 Nf3 Nc6 Bb5 d6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Ruy Lopez: Steinitz Defense', field: 'black', quote: '…Bd7 to unpin', moves: 'e4 e5 Nf3 Nc6 Bb5 d6 d4', check: { kind: 'good', san: 'Bd7' } },

  { opening: 'Ruy Lopez: Steinitz Defense, Nimzowitsch Attack', field: 'white', quote: 'After …Bxc6, Qd3 backs up d4 and e4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 d6 Bb5 Bd7 Bxc6 Bxc6', check: { kind: 'good', san: 'Qd3' } },

  { opening: 'Three Knights Opening', field: 'white', quote: 'Against …Bc5, the fork trick Nxe5 and d4', moves: 'e4 e5 Nf3 Nc6 Nc3 Bc5', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Three Knights Opening', field: 'white', quote: 'Against …Bc5, the fork trick Nxe5 and d4', moves: 'e4 e5 Nf3 Nc6 Nc3 Bc5 Nxe5 Nxe5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Three Knights Opening', field: 'black', quote: '…Nf6 is simplest', moves: 'e4 e5 Nf3 Nc6 Nc3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Three Knights Opening', field: 'black', quote: '…Bb4 avoids it and is playable', moves: 'e4 e5 Nf3 Nc6 Nc3', check: { kind: 'playable', san: 'Bb4' } },
  { opening: 'Three Knights Opening', field: 'black', quote: '…g6 is dubious', moves: 'e4 e5 Nf3 Nc6 Nc3', check: { kind: 'dubious', san: 'g6' } },
  { opening: 'Three Knights Opening', field: 'black', quote: "Don't play …Bc5 without …d6: the fork trick works", moves: 'e4 e5 Nf3 Nc6 Nc3', check: { kind: 'dubious', san: 'Bc5' } },

  { opening: 'Four Knights Game', field: 'black', quote: '…Nd4 against Bb5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5', check: { kind: 'good', san: 'Nd4' } },
  { opening: 'Four Knights Game', field: 'black', quote: '…exd4 against d4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Four Knights Game', field: 'black', quote: 'the …Nxe4 fork trick against Bc4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bc4', check: { kind: 'good', san: 'Nxe4' } },
  // "Slow moves" read as the sidelines the idea names: 4.g3 and 4.a3.
  { opening: 'Four Knights Game', field: 'black', quote: '…d5 against slow moves', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 g3', check: { kind: 'good', san: 'd5' } },
  { opening: 'Four Knights Game', field: 'black', quote: '…d5 against slow moves', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 a3', check: { kind: 'good', san: 'd5' } },

  { opening: 'Four Knights Game: Spanish Variation', field: 'black', quote: '4…Nd4 (Rubinstein) is the most testing', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5', check: { kind: 'good', san: 'Nd4' } },
  { opening: 'Four Knights Game: Spanish Variation', field: 'black', quote: "Don't try 4…Nxe4", moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5', check: { kind: 'dubious', san: 'Nxe4' } },
  // The moment is not named; read as the Double Spanish, 4…Bb4 5.O-O O-O 6.d3 Bxc3.
  { opening: 'Four Knights Game: Spanish Variation', field: 'white', quote: 'Doubled c-pawns after …Bxc3 bxc3 are fine', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 Bxc3', check: { kind: 'good', san: 'bxc3' } },
  { opening: 'Four Knights Game: Spanish Variation', field: 'white', quote: 'Doubled c-pawns after …Bxc3 bxc3 are fine', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 Bxc3 bxc3', check: { kind: 'eval', band: 'level' } },

  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'idea', quote: 'it allows the fork trick: Nxe5, and d4 forks bishop and knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'idea', quote: 'it allows the fork trick: Nxe5, and d4 forks bishop and knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 Nxe5 Nxe5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'white', quote: 'Castle, then Nxe5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5', check: { kind: 'good', san: 'O-O' } },
  // Read with Black castling in between, the main line.
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'white', quote: 'Castle, then Nxe5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'white', quote: 'after …Nxe5 d4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5', check: { kind: 'good', san: 'd4' } },
  // Black's replies are not named; read as 7…Bd6 8.f4 Nc6 9.e5 Be7, the main line.
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'white', quote: 'chase with f4, e5 and d5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6', check: { kind: 'good', san: 'f4' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'white', quote: 'chase with f4, e5 and d5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6', check: { kind: 'good', san: 'e5' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'white', quote: 'chase with f4, e5 and d5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6 e5 Be7', check: { kind: 'good', san: 'd5' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'white', quote: 'though best play stays level', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6 e5 Be7 d5', check: { kind: 'eval', band: 'level' } },
  // Read as the black field's 5…d6.
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'white', quote: 'If Black plays …d6, hit the centre with d4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O d6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'black', quote: 'play 5…d6 to stop it', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O', check: { kind: 'playable', san: 'd6' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'black', quote: 'though d4 then gains time', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O d6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Four Knights Game: Spanish Variation, Classical Variation', field: 'black', quote: '6…Nd4 (the Marshall Variation) gives a pawn instead', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5', check: { kind: 'playable', san: 'Nd4' } },

  { opening: 'Four Knights Game: Spanish Variation, Bardeleben Variation', field: 'white', quote: 'Win the f6 knight back', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6 e5 Bb4', check: { kind: 'good', san: 'exf6' } },
  { opening: 'Four Knights Game: Spanish Variation, Bardeleben Variation', field: 'black', quote: 'After exf6 Qxf6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6 e5 Bb4 exf6', check: { kind: 'good', san: 'Qxf6' } },

  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Variation', field: 'white', quote: 'Drop the bishop to c4, not a4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nd4', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Variation', field: 'white', quote: 'Drop the bishop to c4, not a4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nd4', check: { kind: 'mistake', san: 'Ba4' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Variation', field: 'white', quote: 'against …d6 and …Bg4, Be2 breaks the pin', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nd4 Bc4 d6 Nf3 Bg4', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Variation', field: 'white', quote: 'Bring the e5 knight back to f3', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nd4 Bc4 d6', check: { kind: 'good', san: 'Nf3' } },
  // No moment given; read as Black's reply to the white field's 7.Ba4.
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Variation', field: 'black', quote: '…d6 to open lines', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nd4 Ba4', check: { kind: 'good', san: 'd6' } },

  // White's 5th move is not given; read as 5.O-O, first in the white field's plan.
  { opening: 'Four Knights Game: Spanish Variation, Double Spanish', field: 'white', quote: 'Against an early …d6, Nd5! hits the b4 bishop', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O d6', check: { kind: 'good', san: 'Nd5' } },
  // White's 5th move is not given; read as 5.O-O.
  { opening: 'Four Knights Game: Spanish Variation, Double Spanish', field: 'black', quote: '5…d6? 6.Nd5! wins material', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O', check: { kind: 'mistake', san: 'd6' } },
  { opening: 'Four Knights Game: Spanish Variation, Double Spanish', field: 'black', quote: '5…d6? 6.Nd5! wins material', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O d6 Nd5', check: { kind: 'eval', band: 'winning', side: 'white' } },

  { opening: 'Four Knights Game: Spanish Variation, Nimzowitsch Variation', field: 'white', quote: 'After …dxc6, d3 and Bg5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O Bxc6 dxc6', check: { kind: 'good', san: 'd3' } },
  { opening: 'Four Knights Game: Spanish Variation, Nimzowitsch Variation', field: 'black', quote: 'Recapture …dxc6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O Bxc6', check: { kind: 'good', san: 'dxc6' } },

  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation', field: 'white', quote: 'Bg5 pins', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6', check: { kind: 'good', san: 'Bg5' } },
  // Black's 7th move is not named; read as 7…Be6, which the black note warns lets Nd5 in.
  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation', field: 'white', quote: 'Nd5 hits the pinned knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Be6', check: { kind: 'good', san: 'Nd5' } },
  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation', field: 'white', quote: 'bxc3 gives you the bishop pair and d4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3', check: { kind: 'good', san: 'bxc3' } },
  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation', field: 'black', quote: '…Bxc3 and …Qe7 (the Metger Unpin), or …Ne7 to reroute toward g6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5', check: { kind: 'good', san: 'Bxc3' } },
  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation', field: 'black', quote: '…Bxc3 and …Qe7 (the Metger Unpin), or …Ne7 to reroute toward g6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5', check: { kind: 'good', san: 'Ne7' } },
  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation', field: 'black', quote: 'Avoid …Be6?!, which lets Nd5 add to the pressure', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5', check: { kind: 'dubious', san: 'Be6' } },

  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation, Metger Unpin', field: 'white', quote: 'Re1, d4, and Bc1 when …Ne6 hits g5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation, Metger Unpin', field: 'white', quote: 'Re1, d4, and Bc1 when …Ne6 hits g5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7 Re1 Nd8 d4 Ne6', check: { kind: 'good', san: 'Bc1' } },

  { opening: 'Four Knights Game: Spanish Variation, Symmetrical Variation, Tarrasch Variation', field: 'white', quote: 'Nd5 hits the b4 bishop and the pinned f6 knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Be6', check: { kind: 'good', san: 'Nd5' } },

  { opening: 'Four Knights Game: Spanish Variation, Ranken Variation', field: 'white', quote: 'After …dxc6 Nxe5 Nxe4 Nxe4 Qd4, castle', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6 dxc6 Nxe5 Nxe4 Nxe4 Qd4', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Four Knights Game: Spanish Variation, Ranken Variation', field: 'white', quote: 'Against 6…Qd4, Nf3 keeps the extra pawn', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6 dxc6 Nxe5 Qd4', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Four Knights Game: Spanish Variation, Ranken Variation', field: 'black', quote: 'Recapture …dxc6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6', check: { kind: 'good', san: 'dxc6' } },
  { opening: 'Four Knights Game: Spanish Variation, Ranken Variation', field: 'black', quote: 'after Nxe5 play …Nxe4!', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6 dxc6 Nxe5', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Four Knights Game: Spanish Variation, Ranken Variation', field: 'black', quote: 'then …Qd4 to win the material back', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6 dxc6 Nxe5 Nxe4 Nxe4', check: { kind: 'good', san: 'Qd4' } },
  // "Leave you a pawn down" read as worse than the recommended move.
  { opening: 'Four Knights Game: Spanish Variation, Ranken Variation', field: 'black', quote: '…bxc6 or 6…Qd4 leave you a pawn down', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6', check: { kind: 'dubious', san: 'bxc6' } },
  { opening: 'Four Knights Game: Spanish Variation, Ranken Variation', field: 'black', quote: '…bxc6 or 6…Qd4 leave you a pawn down', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6 dxc6 Nxe5', check: { kind: 'dubious', san: 'Qd4' } },

  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'white', quote: 'Avoid 5.Nxe5?! Qe7!, which gives Black the better game', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxe5 Qe7', check: { kind: 'eval', band: 'slight', side: 'black' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'white', quote: 'Avoid 5.Nxe5?! Qe7!', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4', check: { kind: 'dubious', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'idea', quote: 'The most testing reply to 4.Bb5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5', check: { kind: 'good', san: 'Nd4' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'white', quote: '5.Nxd4 is safe', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4', check: { kind: 'good', san: 'Nxd4' } },
  // The ending is the forcing line from the Rubinstein Accepted note, through the queen trade.
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'white', quote: '5.Nxd4 is safe and leads to a level ending', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+ Qe2 Qxe2+ Kxe2', check: { kind: 'eval', band: 'level' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'white', quote: '5.Ba4, 5.Bc4 and 5.O-O are alternatives', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4', check: { kind: 'playable', san: 'Ba4' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'white', quote: '5.Ba4, 5.Bc4 and 5.O-O are alternatives', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4', check: { kind: 'playable', san: 'Bc4' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'white', quote: '5.Ba4, 5.Bc4 and 5.O-O are alternatives', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4', check: { kind: 'playable', san: 'O-O' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'black', quote: 'Against 5.Nxe5?! play …Qe7', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxe5', check: { kind: 'good', san: 'Qe7' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'black', quote: 'Against 5.Ba4, …Bc5 and castle', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Ba4', check: { kind: 'good', san: 'Bc5' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation', field: 'black', quote: 'against 5.O-O, …Nxb5 for the bishop pair', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 O-O', check: { kind: 'good', san: 'Nxb5' } },

  // The line stops at 9.Qe2; "queenless" read as after the queen trade both fields recommend (9…Qxe2+ 10.Kxe2).
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation Accepted', field: 'idea', quote: 'a burst of captures leads to a level, queenless position', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+ Qe2 Qxe2+ Kxe2', check: { kind: 'eval', band: 'level' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation Accepted', field: 'white', quote: 'Trade queens and recapture with the king', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+ Qe2 Qxe2+', check: { kind: 'good', san: 'Kxe2' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation Accepted', field: 'black', quote: 'Trade queens and play …c6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Qe5+ Qe2', check: { kind: 'good', san: 'Qxe2+' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation Accepted', field: 'black', quote: "Don't play 7…cxd2+?", moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6', check: { kind: 'mistake', san: 'cxd2+' } },

  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Henneberger Variation', field: 'white', quote: 'After …Nxb5 Nxb5 c6, Nc3', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 O-O Nxb5 Nxb5 c6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Henneberger Variation', field: 'black', quote: 'Take the bishop with …Nxb5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 O-O', check: { kind: 'good', san: 'Nxb5' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Henneberger Variation', field: 'black', quote: 'kick the knight with …c6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 O-O Nxb5 Nxb5', check: { kind: 'good', san: 'c6' } },

  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Gambit', field: 'white', quote: 'Keep the pawn with Nd3 (guarding f2)', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Ba4 Bc5 Nxe5 O-O', check: { kind: 'good', san: 'Nd3' } },
  // Black's 7th move is not given; read as the black field's 7…Bb6.
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Gambit', field: 'white', quote: 'e5 to kick the f6 knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Ba4 Bc5 Nxe5 O-O Nd3 Bb6', check: { kind: 'good', san: 'e5' } },
  { opening: 'Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Gambit', field: 'black', quote: '…Bb6, then …d6 to open lines', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Ba4 Bc5 Nxe5 O-O Nd3', check: { kind: 'good', san: 'Bb6' } },

  { opening: 'Four Knights Game: Scotch Variation', field: 'white', quote: 'After …exd4 Nxd4, swap on c6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4', check: { kind: 'good', san: 'Nxd4' } },
  // Black's 5th move is not given; read as the black field's 5…Bb4.
  { opening: 'Four Knights Game: Scotch Variation', field: 'white', quote: 'After …exd4 Nxd4, swap on c6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4', check: { kind: 'good', san: 'Nxc6' } },
  { opening: 'Four Knights Game: Scotch Variation', field: 'white', quote: 'then Bd3', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'Four Knights Game: Scotch Variation', field: 'black', quote: '4…exd4 is normal', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Four Knights Game: Scotch Variation', field: 'black', quote: 'pin with …Bb4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4', check: { kind: 'good', san: 'Bb4' } },
  { opening: 'Four Knights Game: Scotch Variation', field: 'black', quote: 'recapture …bxc6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6', check: { kind: 'good', san: 'bxc6' } },
  { opening: 'Four Knights Game: Scotch Variation', field: 'black', quote: 'strike with …d5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3', check: { kind: 'good', san: 'd5' } },

  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'white', quote: '5.Nxd4, then Nxc6 against …Bb4 or …Bc5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'white', quote: '5.Nxd4, then Nxc6 against …Bb4 or …Bc5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4', check: { kind: 'good', san: 'Nxc6' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'white', quote: '5.Nxd4, then Nxc6 against …Bb4 or …Bc5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bc5', check: { kind: 'good', san: 'Nxc6' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'white', quote: 'If Black swaps on d4, Qxd4 is strong', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Nxd4', check: { kind: 'good', san: 'Qxd4' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'black', quote: '5…Bb4 is the main line', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4', check: { kind: 'good', san: 'Bb4' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'black', quote: '…bxc6 and …d5 give you a solid c6–d5 centre', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6', check: { kind: 'good', san: 'bxc6' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'black', quote: 'you must play …d6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Nxd4 Qxd4', check: { kind: 'good', san: 'd6' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'black', quote: '5…Nxd4?', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4', check: { kind: 'mistake', san: 'Nxd4' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'black', quote: '6.Qxd4 leaves White clearly better', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Nxd4 Qxd4', check: { kind: 'eval', band: 'clear', side: 'white' } },
  // The slow move is not named; read as 6…Be7, the natural developing move.
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'black', quote: 'or e5 is crushing', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Nxd4 Qxd4 Be7', check: { kind: 'good', san: 'e5' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted', field: 'black', quote: 'or e5 is crushing', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Nxd4 Qxd4 Be7 e5', check: { kind: 'eval', band: 'winning', side: 'white' } },

  { opening: 'Four Knights Game: Scotch Variation Accepted, Main Line', field: 'white', quote: 'Castle, then Bg5 and Qf3 after …cxd5 and …c6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5', check: { kind: 'good', san: 'Bg5' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted, Main Line', field: 'white', quote: 'Castle, then Bg5 and Qf3 after …cxd5 and …c6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O cxd5 Bg5 c6', check: { kind: 'good', san: 'Qf3' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted, Main Line', field: 'white', quote: 'Castle, then Bg5 and Qf3 after …cxd5 and …c6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted, Main Line', field: 'white', quote: '9.dxc6 is greedy: after …Re8+', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O dxc6', check: { kind: 'good', san: 'Re8+' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted, Main Line', field: 'white', quote: '9.dxc6 is greedy: after …Re8+ your king is stuck in the centre and Black is fine', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O dxc6', check: { kind: 'eval', band: 'level' } },
  { opening: 'Four Knights Game: Scotch Variation Accepted, Main Line', field: 'black', quote: 'Recapture …cxd5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 O-O O-O', check: { kind: 'good', san: 'cxd5' } },

  { opening: 'Four Knights Game: Scotch Variation, Belgrade Gambit', field: 'white', quote: 'Against …Nxe4, Qe2 leads to sharp tactics', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nd5 Nxe4', check: { kind: 'good', san: 'Qe2' } },
  { opening: 'Four Knights Game: Scotch Variation, Belgrade Gambit', field: 'black', quote: 'Stay calm: …Be7 and castle', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nd5', check: { kind: 'good', san: 'Be7' } },
  { opening: 'Four Knights Game: Scotch Variation, Belgrade Gambit', field: 'black', quote: '5…Nxe4 is playable but wild', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nd5', check: { kind: 'good', san: 'Nxe4' } },

  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'white', quote: 'Take with 5.Nxe5.', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'white', quote: 'If …Nxe4? Qg4 hits g7 and the knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5', check: { kind: 'mistake', san: 'Nxe4' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'white', quote: 'If …Nxe4? Qg4 hits g7 and the knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Nxe4', check: { kind: 'good', san: 'Qg4' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'white', quote: 'if …Nxe5? dxe5 and Qg4 again', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5', check: { kind: 'mistake', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'white', quote: 'if …Nxe5? dxe5 and Qg4 again', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Nxe5', check: { kind: 'good', san: 'dxe5' } },
  // Black's 6th move is not given; read as 6…Nxe4, the knight's natural square.
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'white', quote: 'if …Nxe5? dxe5 and Qg4 again', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Nxe5 dxe5 Nxe4', check: { kind: 'good', san: 'Qg4' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'white', quote: 'Against …Qe7, Qd3 holds e4', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Qe7', check: { kind: 'good', san: 'Qd3' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'black', quote: '5…Qe7 (the Leonhardt) is best', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5', check: { kind: 'good', san: 'Qe7' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'black', quote: '5…Nxe4? and 5…Nxe5? both run into Qg4 tactics', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5', check: { kind: 'mistake', san: 'Nxe4' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit', field: 'black', quote: '5…Nxe4? and 5…Nxe5? both run into Qg4 tactics', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5', check: { kind: 'mistake', san: 'Nxe5' } },

  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit, Leonhardt Defense', field: 'white', quote: '6.Qd3 Bxc3+ 7.Qxc3 Nxe4 8.Qe3', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Qe7', check: { kind: 'good', san: 'Qd3' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit, Leonhardt Defense', field: 'white', quote: '6.Qd3 Bxc3+ 7.Qxc3 Nxe4 8.Qe3', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Qe7 Qd3 Bxc3+', check: { kind: 'good', san: 'Qxc3' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit, Leonhardt Defense', field: 'white', quote: '6.Qd3 Bxc3+ 7.Qxc3 Nxe4 8.Qe3', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Qe7 Qd3 Bxc3+ Qxc3 Nxe4', check: { kind: 'good', san: 'Qe3' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit, Leonhardt Defense', field: 'black', quote: '…Bxc3+ and …Nxe4 regain the pawn', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Qe7 Qd3', check: { kind: 'good', san: 'Bxc3+' } },
  { opening: 'Four Knights Game: Scotch Variation, Krause Gambit, Leonhardt Defense', field: 'black', quote: '…Bxc3+ and …Nxe4 regain the pawn', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 d4 Bb4 Nxe5 Qe7 Qd3 Bxc3+ Qxc3', check: { kind: 'good', san: 'Nxe4' } },

  { opening: 'Four Knights Game: Italian Variation', field: 'white', quote: 'Against the fork trick play 6.Bd3', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4 d5', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'white', quote: 'never 6.Bxd5?', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4 d5', check: { kind: 'mistake', san: 'Bxd5' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'white', quote: 'Against …Bc5, …Bb4 or …Be7, the quiet setup: d3', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Bc5', check: { kind: 'good', san: 'd3' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'white', quote: 'Against …Bc5, …Bb4 or …Be7, the quiet setup: d3', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Bb4', check: { kind: 'playable', san: 'd3' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'white', quote: 'Against …Bc5, …Bb4 or …Be7, the quiet setup: d3', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Be7', check: { kind: 'good', san: 'd3' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'black', quote: '4…Nxe4! 5.Nxe4 d5 forks bishop and knight', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'black', quote: '4…Nxe4! 5.Nxe4 d5 forks bishop and knight', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'black', quote: 'play …d6 and …a6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3 Nf6 d3', check: { kind: 'good', san: 'd6' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'black', quote: 'play …d6 and …a6', moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3 Nf6 d3 d6 h3', check: { kind: 'good', san: 'a6' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'black', quote: "White's fork trick, Nxe5 and d4, fails to …Nxc4", moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3 Nf6', check: { kind: 'mistake', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'black', quote: "White's fork trick, Nxe5 and d4, fails to …Nxc4", moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3 Nf6 Nxe5 Nxe5 d4', check: { kind: 'good', san: 'Nxc4' } },
  // Read after the white field's 6.Bd3 dxe4 7.Bxe4, where Black has the piece back.
  { opening: 'Four Knights Game: Italian Variation', field: 'black', quote: 'wins the piece back with full equality', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4 d5 Bd3 dxe4 Bxe4', check: { kind: 'eval', band: 'level' } },
  { opening: 'Four Knights Game: Italian Variation', field: 'black', quote: 'Against 6.Bxd5? take with the queen', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Nxe4 d5 Bxd5', check: { kind: 'good', san: 'Qxd5' } },

  // "White has nothing for the bishop pair" read as Black slightly better.
  { opening: 'Four Knights Game: Italian Variation, Noa Gambit', field: 'white', quote: 'objectively Black is much better', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Bxf7+ Kxf7 Nxe4', check: { kind: 'eval', band: 'winning', side: 'black' } },
  { opening: 'Four Knights Game: Italian Variation, Noa Gambit', field: 'black', quote: 'Take with the king', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Bxf7+', check: { kind: 'good', san: 'Kxf7' } },
  { opening: 'Four Knights Game: Italian Variation, Noa Gambit', field: 'black', quote: 'then …d5 builds a big centre', moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3 Nxe4 Bxf7+ Kxf7 Nxe4', check: { kind: 'good', san: 'd5' } },

  { opening: 'Four Knights Game: Glek System', field: 'black', quote: 'Strike with …d5 at once', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 g3', check: { kind: 'good', san: 'd5' } },
  // White's 6th move is not given; read as 6.Bg2.
  { opening: 'Four Knights Game: Glek System', field: 'black', quote: 'swap on c3', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 g3 d5 exd5 Nxd5 Bg2', check: { kind: 'good', san: 'Nxc3' } },
  { opening: 'Four Knights Game: Glek System', field: 'black', quote: 'then …Bd6 to guard e5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 g3 d5 exd5 Nxd5 Bg2 Nxc3 bxc3', check: { kind: 'good', san: 'Bd6' } },

  { opening: 'Four Knights Game: Gunsberg Variation', field: 'white', quote: 'Against …Bc5, the fork trick works: Nxe5, and d4 forks bishop and knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 a3 Bc5', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Gunsberg Variation', field: 'white', quote: 'Against …Bc5, the fork trick works: Nxe5, and d4 forks bishop and knight', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 a3 Bc5 Nxe5 Nxe5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Four Knights Game: Gunsberg Variation', field: 'black', quote: 'hit the centre with …d5', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 a3', check: { kind: 'good', san: 'd5' } },
  { opening: 'Four Knights Game: Gunsberg Variation', field: 'black', quote: 'Avoid …Bc5 unless you have prepared …d6', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 a3', check: { kind: 'dubious', san: 'Bc5' } },

  { opening: 'Four Knights Game: Halloween Gambit', field: 'idea', quote: 'It is unsound.', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6', check: { kind: 'mistake', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Halloween Gambit', field: 'white', quote: 'd4, e5 (and often d5 and f4) drive the knights back', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Four Knights Game: Halloween Gambit', field: 'black', quote: 'Take, retreat to g6 and g8', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Four Knights Game: Halloween Gambit', field: 'black', quote: 'Take, retreat to g6 and g8', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4', check: { kind: 'good', san: 'Ng6' } },
  { opening: 'Four Knights Game: Halloween Gambit', field: 'black', quote: 'Take, retreat to g6 and g8', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Ng6 e5', check: { kind: 'good', san: 'Ng8' } },
  // Black gives back the d-pawn: 7.Bc4 d5 8.Bxd5 leaves a piece for two pawns.
  { opening: 'Four Knights Game: Halloween Gambit', field: 'black', quote: 'a piece for two pawns still wins', moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Ng6 e5 Ng8 Bc4 d5 Bxd5', check: { kind: 'eval', band: 'winning', side: 'black' } },

  // Added in the strategy check (#5): the rewritten Queen's Knight Defence warning.
  { opening: "King's Gambit Declined: Queen's Knight Defense", field: 'white', quote: "Don't play an early fxe5", moves: 'e4 e5 f4 Nc6', check: { kind: 'blunder', san: 'fxe5' } },
];
