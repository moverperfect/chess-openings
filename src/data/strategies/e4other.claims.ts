import type { Claim } from './claims';

export const CLAIMS_E4OTHER: Claim[] = [
  // ─── Sicilian ────────────────────────────────────────────────────────────
  { opening: 'Sicilian Defense', field: 'white', quote: 'Either open up with Nf3 and d4', moves: 'e4 c5', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Sicilian Defense', field: 'white', quote: 'an anti-Sicilian such as 2.c3', moves: 'e4 c5', check: { kind: 'good', san: 'c3' } },
  { opening: 'Sicilian Defense', field: 'white', quote: '2.Nc3', moves: 'e4 c5', check: { kind: 'good', san: 'Nc3' } },
  // "3.Bb5" read as the Rossolimo (2.Nf3 Nc6 3.Bb5); it could also mean 2…d6 3.Bb5+.
  { opening: 'Sicilian Defense', field: 'white', quote: 'or 3.Bb5', moves: 'e4 c5 Nf3 Nc6', check: { kind: 'good', san: 'Bb5' } },

  { opening: 'Sicilian Defense: Accelerated Dragon', field: 'white', quote: 'The critical try is c4 (the Maróczy Bind)', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6', check: { kind: 'good', san: 'c4' } },
  // "Nc3, Be3 and Bc4 … then Black gets …d5 in one go": read as 5.Nc3 Bg7 6.Be3 Nf6 7.Bc4 0-0 8.Bb3 d5.
  { opening: 'Sicilian Defense: Accelerated Dragon', field: 'white', quote: 'Otherwise Nc3, Be3 and Bc4, but then Black gets …d5 in one go.', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3', check: { kind: 'good', san: 'd5' } },
  // Maróczy Bind main line: 5.c4 Nf6 6.Nc3 d6 7.Be2 Nxd4.
  { opening: 'Sicilian Defense: Accelerated Dragon', field: 'black', quote: 'Against the Maróczy Bind, play …d6', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3', check: { kind: 'good', san: 'd6' } },
  { opening: 'Sicilian Defense: Accelerated Dragon', field: 'black', quote: 'swap knights with …Nxd4', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3 d6 Be2', check: { kind: 'good', san: 'Nxd4' } },

  // Black's second move isn't given; 2…e6 3.d4 cxd4 chosen.
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'Play d4 and meet …cxd4 with cxd4', moves: 'e4 c5 c3 e6 d4 cxd4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'Against 2…d5, take on d5', moves: 'e4 c5 c3 d5', check: { kind: 'good', san: 'exd5' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'play d4 and Nf3', moves: 'e4 c5 c3 d5 exd5 Qxd5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'play d4 and Nf3', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'then develop with Be2 and castling', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'then develop with Be2 and castling', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6', check: { kind: 'good', san: 'O-O' } },
  // h3 against …Nc6, …Bg4 and …e6; c4 once the bishop is on h5; Nc3 once …cxd4 cxd4 has freed c3.
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'h3 asks a bishop on g4', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 e6', check: { kind: 'good', san: 'h3' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'c4 or Nc3 gains time on the queen', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 e6 h3 Bh5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'c4 or Nc3 gains time on the queen', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nf6', check: { kind: 'good', san: 'Nc3' } },
  // The isolated d-pawn of 2…Nc6 3.d4 cxd4 4.cxd4 d5 5.exd5 Qxd5 6.Nf3 e6.
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'a kingside attack with Nc3, Bd3, castling and Re1', moves: 'e4 c5 c3 Nc6 d4 cxd4 cxd4 d5 exd5 Qxd5 Nf3 e6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'a kingside attack with Nc3, Bd3, castling and Re1', moves: 'e4 c5 c3 Nc6 d4 cxd4 cxd4 d5 exd5 Qxd5 Nf3 e6 Nc3 Qd8', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'a kingside attack with Nc3, Bd3, castling and Re1', moves: 'e4 c5 c3 Nc6 d4 cxd4 cxd4 d5 exd5 Qxd5 Nf3 e6 Nc3 Qd8 Bd3 Nf6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'a kingside attack with Nc3, Bd3, castling and Re1', moves: 'e4 c5 c3 Nc6 d4 cxd4 cxd4 d5 exd5 Qxd5 Nf3 e6 Nc3 Qd8 Bd3 Nf6 O-O Be7', check: { kind: 'good', san: 'Re1' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'Against 2…Nf6, push e5', moves: 'e4 c5 c3 Nf6', check: { kind: 'good', san: 'e5' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'build with d4 and Nf3', moves: 'e4 c5 c3 Nf6 e5 Nd5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'build with d4 and Nf3', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'white', quote: 'hit the knight with Bc4', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6 Nf3 Nc6', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'black', quote: '2…d5 (recapturing with the queen)', moves: 'e4 c5 c3', check: { kind: 'good', san: 'd5' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'black', quote: '2…d5 (recapturing with the queen)', moves: 'e4 c5 c3 d5 exd5', check: { kind: 'good', san: 'Qxd5' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'black', quote: '2…Nf6 (3.e5 Nd5)', moves: 'e4 c5 c3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Sicilian Defense: Alapin Variation', field: 'black', quote: '2…Nf6 (3.e5 Nd5)', moves: 'e4 c5 c3 Nf6 e5', check: { kind: 'good', san: 'Nd5' } },

  { opening: 'Sicilian Defense: Alapin Variation, Anti-Alapin Gambit', field: 'white', quote: '4.Nf3 and 5.d4', moves: 'e4 c5 c3 d5 exd5 Nf6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Anti-Alapin Gambit', field: 'white', quote: '4.Nf3 and 5.d4', moves: 'e4 c5 c3 d5 exd5 Nf6 Nf3 Nxd5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Anti-Alapin Gambit', field: 'white', quote: '4.Qa4+ and 4.Bb5+ are sharper ways', moves: 'e4 c5 c3 d5 exd5 Nf6', check: { kind: 'good', san: 'Qa4+' } },
  { opening: 'Sicilian Defense: Alapin Variation, Anti-Alapin Gambit', field: 'white', quote: '4.Qa4+ and 4.Bb5+ are sharper ways', moves: 'e4 c5 c3 d5 exd5 Nf6', check: { kind: 'good', san: 'Bb5+' } },
  { opening: 'Sicilian Defense: Alapin Variation, Anti-Alapin Gambit', field: 'black', quote: 'Take back with …Nxd5 next', moves: 'e4 c5 c3 d5 exd5 Nf6 Nf3', check: { kind: 'good', san: 'Nxd5' } },
  { opening: 'Sicilian Defense: Alapin Variation, Anti-Alapin Gambit', field: 'black', quote: 'then …cxd4 or …e6', moves: 'e4 c5 c3 d5 exd5 Nf6 Nf3 Nxd5 d4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Anti-Alapin Gambit', field: 'black', quote: 'then …cxd4 or …e6', moves: 'e4 c5 c3 d5 exd5 Nf6 Nf3 Nxd5 d4', check: { kind: 'good', san: 'e6' } },
  { opening: 'Sicilian Defense: Alapin Variation, Anti-Alapin Gambit', field: 'black', quote: 'If White holds the pawn with c4, play …e6', moves: 'e4 c5 c3 d5 exd5 Nf6 c4', check: { kind: 'good', san: 'e6' } },

  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'white', quote: 'Play d4 and Nf3', moves: 'e4 c5 c3 d5 exd5 Qxd5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'white', quote: 'Play d4 and Nf3', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nc6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'white', quote: 'then Be2 and castle', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'white', quote: 'then Be2 and castle', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'white', quote: 'If Black swaps on d4, take back with the c-pawn', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'white', quote: 'Nc3 gains time on the queen', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nf6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'white', quote: 'Against …Bg4 and …e6, h3 and c4 drive the bishop and queen back', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 e6', check: { kind: 'good', san: 'h3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'white', quote: 'Against …Bg4 and …e6, h3 and c4 drive the bishop and queen back', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 e6 h3 Bh5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'black', quote: 'Develop with …Nf6 or …Nc6', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense', field: 'black', quote: 'Develop with …Nf6 or …Nc6', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4', check: { kind: 'good', san: 'Nc6' } },

  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'white', quote: 'Unpin with Be2, or play the sharper 7.Nc3', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4', check: { kind: 'playable', san: 'Be2' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'white', quote: 'Unpin with Be2, or play the sharper 7.Nc3', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'white', quote: 'After Be2, Nc3 gains time on the queen and castling follows', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 e6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'white', quote: 'After Be2, Nc3 gains time on the queen and castling follows', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 e6 Nc3 Bb4', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'white', quote: 'If Black swaps on f3, take back with the bishop', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 Bxf3', check: { kind: 'good', san: 'Bxf3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'white', quote: '…Qxd4?? then loses the queen to Bxc6+', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 Bxf3 Bxf3', check: { kind: 'blunder', san: 'Qxd4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'white', quote: '…Qxd4?? then loses the queen to Bxc6+', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 Bxf3 Bxf3 Qxd4 Bxc6+', check: { kind: 'eval', band: 'winning', side: 'white' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'black', quote: '…e6, then …Bb4 or …Qa5', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2', check: { kind: 'good', san: 'e6' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'black', quote: '…e6, then …Bb4 or …Qa5', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 e6 Nc3', check: { kind: 'good', san: 'Bb4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'black', quote: '…e6, then …Bb4 or …Qa5', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 e6 Nc3', check: { kind: 'good', san: 'Qa5' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'black', quote: "Don't take on f3 and then grab d4.", moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2', check: { kind: 'mistake', san: 'Bxf3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange', field: 'black', quote: "Don't take on f3 and then grab d4.", moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 cxd4 cxd4 Nc6 Nf3 Bg4 Be2 Bxf3 Bxf3', check: { kind: 'blunder', san: 'Qxd4' } },

  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line', field: 'white', quote: 'Be2 and castle', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line', field: 'white', quote: 'Be2 and castle', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line', field: 'white', quote: 'then h3 to ask the bishop', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O Nc6', check: { kind: 'good', san: 'h3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line', field: 'white', quote: 'If Black plays …Nc6 before …e6, h3 at once is strong', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 Nc6', check: { kind: 'good', san: 'h3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line', field: 'white', quote: 'after …Bh5, c4 hits the queen', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 Nc6 h3 Bh5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line', field: 'black', quote: '…e6, …Nc6 and …Be7', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2', check: { kind: 'good', san: 'e6' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line', field: 'black', quote: '…e6, …Nc6 and …Be7', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line', field: 'black', quote: '…e6, …Nc6 and …Be7', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 O-O', check: { kind: 'good', san: 'Be7' } },

  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'white', quote: '5.cxd4, then Nf3 and Bc4', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'white', quote: '5.cxd4, then Nf3 and Bc4', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'white', quote: '5.cxd4, then Nf3 and Bc4', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6 Nf3 Nc6', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'white', quote: 'Bb5 pins the c6 knight', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6 Nf3 Nc6 Bc4 Nb6', check: { kind: 'good', san: 'Bb5' } },
  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'white', quote: 'take back with the d-pawn or the knight', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6 Nf3 dxe5', check: { kind: 'good', san: 'dxe5' } },
  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'white', quote: 'take back with the d-pawn or the knight', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6 Nf3 dxe5', check: { kind: 'good', san: 'Nxe5' } },
  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'black', quote: '…d6 and …Nc6 to attack e5', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4', check: { kind: 'good', san: 'd6' } },
  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'black', quote: '…d6 and …Nc6 to attack e5', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4 d6 Nf3', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Sicilian Defense: Alapin Variation, Smith-Morra Declined', field: 'black', quote: 'or …e6 for a solid French-style set-up', moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 cxd4', check: { kind: 'good', san: 'e6' } },

  // "toothless" read as: White gets nothing, the position is level.
  { opening: 'Sicilian Defense: Bowdler Attack', field: 'idea', quote: 'this is an offbeat, slightly toothless sideline', moves: 'e4 c5 Bc4', check: { kind: 'eval', band: 'level' } },
  { opening: 'Sicilian Defense: Bowdler Attack', field: 'black', quote: '…e6 and …d5 hit the bishop and take the centre', moves: 'e4 c5 Bc4', check: { kind: 'good', san: 'e6' } },
  // White's third move isn't given; 3.Nf3 chosen (after 3.Nc3, …d5 would drop a pawn).
  { opening: 'Sicilian Defense: Bowdler Attack', field: 'black', quote: '…e6 and …d5 hit the bishop and take the centre', moves: 'e4 c5 Bc4 e6 Nf3', check: { kind: 'good', san: 'd5' } },

  { opening: 'Sicilian Defense: Chekhover Variation', field: 'black', quote: 'Gain time on the queen with …Nc6', moves: 'e4 c5 Nf3 d6 d4 cxd4 Qxd4', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Sicilian Defense: Chekhover Variation', field: 'white', quote: 'After …Nc6, pin with Bb5', moves: 'e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6', check: { kind: 'good', san: 'Bb5' } },
  { opening: 'Sicilian Defense: Chekhover Variation', field: 'black', quote: 'After Bb5 …Bd7', moves: 'e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5', check: { kind: 'good', san: 'Bd7' } },
  { opening: 'Sicilian Defense: Chekhover Variation', field: 'white', quote: 'swap on c6', moves: 'e4 c5 Nf3 d6 d4 cxd4 Qxd4 Nc6 Bb5 Bd7', check: { kind: 'good', san: 'Bxc6' } },

  { opening: 'Sicilian Defense: Closed', field: 'black', quote: 'Develop flexibly with …Nc6', moves: 'e4 c5 Nc3', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Sicilian Defense: Closed', field: 'black', quote: 'or …e6 and …d5 to hit the centre', moves: 'e4 c5 Nc3', check: { kind: 'good', san: 'e6' } },

  // The queen version: 2.c3 d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 e6.
  { opening: 'Sicilian Defense: Delayed Alapin Variation', field: 'white', quote: 'develop with Be2 and castle', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation', field: 'white', quote: 'develop with Be2 and castle', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Be7', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation', field: 'white', quote: 'then c4 hits it and gains space', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Be7 O-O O-O', check: { kind: 'good', san: 'c4' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation', field: 'white', quote: 'If Black swaps on d4, take back with the c-pawn', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6 O-O cxd4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation', field: 'black', quote: 'play …Nc6 and …Be7', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation', field: 'black', quote: 'play …Nc6 and …Be7', moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2', check: { kind: 'good', san: 'Be7' } },

  { opening: 'Sicilian Defense: Delayed Alapin Variation, with d6', field: 'idea', quote: 'Black usually hits e4 with the knight instead', moves: 'e4 c5 Nf3 d6 c3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with d6', field: 'black', quote: 'If White plays d4 anyway, take the pawn with …Nxe4', moves: 'e4 c5 Nf3 d6 c3 Nf6 d4', check: { kind: 'good', san: 'Nxe4' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with d6', field: 'white', quote: 'defend e4 first with Be2 or Bd3', moves: 'e4 c5 Nf3 d6 c3 Nf6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with d6', field: 'white', quote: 'defend e4 first with Be2 or Bd3', moves: 'e4 c5 Nf3 d6 c3 Nf6', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with d6', field: 'white', quote: '4…Nxe4?? loses the knight to 5.Qa4+', moves: 'e4 c5 Nf3 d6 c3 Nf6 Be2', check: { kind: 'blunder', san: 'Nxe4' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with d6', field: 'white', quote: '4…Nxe4?? loses the knight to 5.Qa4+', moves: 'e4 c5 Nf3 d6 c3 Nf6 Be2 Nxe4 Qa4+', check: { kind: 'eval', band: 'winning', side: 'white' } },

  { opening: 'Sicilian Defense: Delayed Alapin Variation, with e6', field: 'black', quote: '3…d5 or 3…Nf6 (4.e5 Nd5) challenge the centre at once', moves: 'e4 c5 Nf3 e6 c3', check: { kind: 'good', san: 'd5' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with e6', field: 'black', quote: '3…d5 or 3…Nf6 (4.e5 Nd5) challenge the centre at once', moves: 'e4 c5 Nf3 e6 c3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with e6', field: 'black', quote: '3…Nf6 (4.e5 Nd5)', moves: 'e4 c5 Nf3 e6 c3 Nf6 e5', check: { kind: 'good', san: 'Nd5' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with e6', field: 'white', quote: 'If Black plays …d5, either push e5', moves: 'e4 c5 Nf3 e6 c3 d5', check: { kind: 'good', san: 'e5' } },
  { opening: 'Sicilian Defense: Delayed Alapin Variation, with e6', field: 'white', quote: 'or allow exd5 positions', moves: 'e4 c5 Nf3 e6 c3 d5', check: { kind: 'good', san: 'exd5' } },

  { opening: 'Sicilian Defense: Dragon Variation, Accelerated Dragon', field: 'white', quote: 'Either 5.c4 (Maróczy Bind)', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 g6', check: { kind: 'good', san: 'c4' } },
  { opening: 'Sicilian Defense: Dragon Variation, Accelerated Dragon', field: 'white', quote: 'or Nc3, Be3, f3, Qd2 and 0-0-0', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 g6', check: { kind: 'good', san: 'Nc3' } },
  // Black needs …Nc6 first: read as 5.c4 Nf6 6.Nc3 Nc6 7.Be2 Nxd4.
  { opening: 'Sicilian Defense: Dragon Variation, Accelerated Dragon', field: 'black', quote: 'Against the Bind, trade knights with …Nxd4', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 g6 c4 Nf6 Nc3 Nc6 Be2', check: { kind: 'good', san: 'Nxd4' } },

  { opening: 'Sicilian Defense: French Variation', field: 'white', quote: 'Usually 3.d4 for an Open Sicilian', moves: 'e4 c5 Nf3 e6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Sicilian Defense: French Variation', field: 'white', quote: 'Quieter options are 3.c3', moves: 'e4 c5 Nf3 e6', check: { kind: 'good', san: 'c3' } },
  { opening: 'Sicilian Defense: French Variation', field: 'white', quote: "a King's Indian Attack set-up with d3, g3 and Bg2", moves: 'e4 c5 Nf3 e6', check: { kind: 'playable', san: 'd3' } },

  { opening: 'Sicilian Defense: Hyperaccelerated Dragon', field: 'white', quote: '3.c3 followed by d4', moves: 'e4 c5 Nf3 g6', check: { kind: 'good', san: 'c3' } },
  { opening: 'Sicilian Defense: Hyperaccelerated Dragon', field: 'white', quote: 'After 3.d4 cxd4 4.Qxd4 the queen attacks the rook on h8, gaining time.', moves: 'e4 c5 Nf3 g6 d4 cxd4', check: { kind: 'good', san: 'Qxd4' } },
  { opening: 'Sicilian Defense: Hyperaccelerated Dragon', field: 'black', quote: 'After 3.d4 cxd4 4.Qxd4, play …Nf6', moves: 'e4 c5 Nf3 g6 d4 cxd4 Qxd4', check: { kind: 'good', san: 'Nf6' } },
  // "…Nc6 with gains of time on the queen" read as 4…Nf6 5.e5 Nc6.
  { opening: 'Sicilian Defense: Hyperaccelerated Dragon', field: 'black', quote: 'and …Nc6 with gains of time on the queen', moves: 'e4 c5 Nf3 g6 d4 cxd4 Qxd4 Nf6 e5', check: { kind: 'good', san: 'Nc6' } },
  // "Against c3 set-ups" read as straight after 3.c3.
  { opening: 'Sicilian Defense: Hyperaccelerated Dragon', field: 'black', quote: 'Against c3 set-ups, …d5 hits the centre.', moves: 'e4 c5 Nf3 g6 c3', check: { kind: 'good', san: 'd5' } },

  { opening: 'Sicilian Defense: Kramnik Variation', field: 'black', quote: 'Develop with …Nc6 and …Nf6', moves: 'e4 c5 Nf3 e6 c4', check: { kind: 'good', san: 'Nc6' } },

  { opening: 'Sicilian Defense: Löwenthal Variation', field: 'white', quote: '5.Nb5 heads for d6', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5', check: { kind: 'good', san: 'Nb5' } },
  { opening: 'Sicilian Defense: Löwenthal Variation', field: 'black', quote: 'After 5.Nb5, …a6', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5', check: { kind: 'good', san: 'a6' } },
  { opening: 'Sicilian Defense: Löwenthal Variation', field: 'white', quote: 'After …a6, Nd6+ Bxd6 Qxd6 wins the bishop pair', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 a6', check: { kind: 'good', san: 'Nd6+' } },
  { opening: 'Sicilian Defense: Löwenthal Variation', field: 'black', quote: '7.Qxd6 Qf6 offers a queen trade', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb5 a6 Nd6+ Bxd6 Qxd6', check: { kind: 'good', san: 'Qf6' } },

  { opening: 'Sicilian Defense: McDonnell Attack', field: 'black', quote: '2…d5 is the principled answer', moves: 'e4 c5 f4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Sicilian Defense: McDonnell Attack', field: 'black', quote: '…e6 with …d5, or …Nc6 with …g6, are also good', moves: 'e4 c5 f4', check: { kind: 'good', san: 'e6' } },
  { opening: 'Sicilian Defense: McDonnell Attack', field: 'black', quote: '…e6 with …d5, or …Nc6 with …g6, are also good', moves: 'e4 c5 f4', check: { kind: 'good', san: 'Nc6' } },

  { opening: 'Sicilian Defense: Modern Variations, Main Line', field: 'idea', quote: 'asks White to defend it, usually with 5.Nc3', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Sicilian Defense: Modern Variations, Main Line', field: 'black', quote: 'Choose …a6 (Najdorf)', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3', check: { kind: 'good', san: 'a6' } },
  { opening: 'Sicilian Defense: Modern Variations, Main Line', field: 'black', quote: '…g6 (Dragon)', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3', check: { kind: 'playable', san: 'g6' } },
  { opening: 'Sicilian Defense: Modern Variations, Main Line', field: 'black', quote: '…Nc6 (Classical)', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Sicilian Defense: Modern Variations, Main Line', field: 'black', quote: '…e6 (Scheveningen)', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3', check: { kind: 'playable', san: 'e6' } },

  { opening: 'Sicilian Defense: Modern Variations, Tartakower', field: 'black', quote: 'Taking with …dxc3 is fine if you develop carefully', moves: 'e4 c5 Nf3 d6 d4 cxd4 c3', check: { kind: 'good', san: 'dxc3' } },
  { opening: 'Sicilian Defense: Modern Variations, Tartakower', field: 'black', quote: 'simpler is …Nf6, hitting e4', moves: 'e4 c5 Nf3 d6 d4 cxd4 c3', check: { kind: 'good', san: 'Nf6' } },
  // "Comfortable" read as Black has no problems, i.e. level, not better.
  { opening: 'Sicilian Defense: Modern Variations, Tartakower', field: 'black', quote: 'Black is comfortable either way.', moves: 'e4 c5 Nf3 d6 d4 cxd4 c3', check: { kind: 'eval', band: 'level' } },
  { opening: 'Sicilian Defense: Modern Variations, Tartakower', field: 'black', quote: 'Black is comfortable either way.', moves: 'e4 c5 Nf3 d6 d4 cxd4 c3 dxc3 Nxc3', check: { kind: 'eval', band: 'level' } },

  { opening: 'Sicilian Defense: Modern Variations', field: 'white', quote: 'Usually 3.d4 for the Open Sicilian', moves: 'e4 c5 Nf3 d6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Sicilian Defense: Modern Variations', field: 'white', quote: 'play 3.Bb5+ (Moscow Variation)', moves: 'e4 c5 Nf3 d6', check: { kind: 'good', san: 'Bb5+' } },
  { opening: 'Sicilian Defense: Modern Variations', field: 'white', quote: 'or 3.c3 (Delayed Alapin)', moves: 'e4 c5 Nf3 d6', check: { kind: 'good', san: 'c3' } },
  { opening: 'Sicilian Defense: Modern Variations', field: 'black', quote: 'If White recaptures 4.Qxd4, …Nc6', moves: 'e4 c5 Nf3 d6 d4 cxd4 Qxd4', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Sicilian Defense: Modern Variations', field: 'black', quote: 'or …a6 with …Nc6 gains time on the queen', moves: 'e4 c5 Nf3 d6 d4 cxd4 Qxd4', check: { kind: 'playable', san: 'a6' } },

  { opening: 'Sicilian Defense: Moscow Variation', field: 'black', quote: '3…Bd7 trades bishops and gives a solid game', moves: 'e4 c5 Nf3 d6 Bb5+', check: { kind: 'good', san: 'Bd7' } },
  { opening: 'Sicilian Defense: Moscow Variation', field: 'black', quote: '3…Nd7 keeps the bishops for a sharper position', moves: 'e4 c5 Nf3 d6 Bb5+', check: { kind: 'good', san: 'Nd7' } },
  { opening: 'Sicilian Defense: Moscow Variation', field: 'white', quote: 'After 3…Bd7 4.Bxd7+ Qxd7, play c4 and Nc3', moves: 'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7', check: { kind: 'good', san: 'c4' } },
  { opening: 'Sicilian Defense: Moscow Variation', field: 'white', quote: 'or 0-0, c3 and d4 for a big centre', moves: 'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7', check: { kind: 'good', san: 'O-O' } },
  // "an easy position" read as "comfortable", i.e. a slight edge for White.
  { opening: 'Sicilian Defense: Moscow Variation', field: 'idea', quote: 'White usually trades the light-squared bishops and gets an easy position', moves: 'e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7', check: { kind: 'eval', band: 'slight', side: 'white' } },

  { opening: 'Sicilian Defense: Nyezhmetdinov-Rossolimo Attack', field: 'black', quote: 'Either …g6, …Bg7 and …Nf6', moves: 'e4 c5 Nf3 Nc6 Bb5', check: { kind: 'good', san: 'g6' } },
  { opening: 'Sicilian Defense: Nyezhmetdinov-Rossolimo Attack', field: 'black', quote: 'or …e6 and …Nge7', moves: 'e4 c5 Nf3 Nc6 Bb5', check: { kind: 'good', san: 'e6' } },

  { opening: "Sicilian Defense: O'Kelly Variation", field: 'white', quote: '3.c3 or 3.c4, positions where …a6 is a wasted move', moves: 'e4 c5 Nf3 a6', check: { kind: 'good', san: 'c3' } },
  { opening: "Sicilian Defense: O'Kelly Variation", field: 'white', quote: '3.c3 or 3.c4, positions where …a6 is a wasted move', moves: 'e4 c5 Nf3 a6', check: { kind: 'good', san: 'c4' } },
  { opening: "Sicilian Defense: O'Kelly Variation", field: 'idea', quote: 'If White plays the normal 3.d4, Black follows with …Nf6', moves: 'e4 c5 Nf3 a6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'Nf6' } },
  { opening: "Sicilian Defense: O'Kelly Variation", field: 'black', quote: 'After 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3, play …e5 to hit the knight', moves: 'e4 c5 Nf3 a6 d4 cxd4 Nxd4 Nf6 Nc3', check: { kind: 'good', san: 'e5' } },
  { opening: "Sicilian Defense: O'Kelly Variation", field: 'black', quote: 'Against 3.c3, hit e4 with …d5 or …Nf6', moves: 'e4 c5 Nf3 a6 c3', check: { kind: 'good', san: 'd5' } },
  { opening: "Sicilian Defense: O'Kelly Variation", field: 'black', quote: 'Against 3.c3, hit e4 with …d5 or …Nf6', moves: 'e4 c5 Nf3 a6 c3', check: { kind: 'good', san: 'Nf6' } },
  { opening: "Sicilian Defense: O'Kelly Variation", field: 'black', quote: 'Against 3.c4, play …e6', moves: 'e4 c5 Nf3 a6 c4', check: { kind: 'good', san: 'e6' } },

  { opening: 'Sicilian Defense: Old Sicilian', field: 'white', quote: '3.d4 for the Open Sicilian', moves: 'e4 c5 Nf3 Nc6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'white', quote: 'avoid it with 3.Bb5 (Rossolimo)', moves: 'e4 c5 Nf3 Nc6', check: { kind: 'good', san: 'Bb5' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'white', quote: '3.Nc3 or 3.c3', moves: 'e4 c5 Nf3 Nc6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'white', quote: '3.Nc3 or 3.c3', moves: 'e4 c5 Nf3 Nc6', check: { kind: 'good', san: 'c3' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'black', quote: 'After 3.d4 cxd4 4.Nxd4, choose …Nf6', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'black', quote: '…e6 (Taimanov)', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'e6' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'black', quote: '…g6 (Accelerated Dragon)', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'g6' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'black', quote: '…g6 (Accelerated Dragon) or …e5', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'e5' } },
  // "…Nf6 (then …e5 or …d6)" read as 4…Nf6 5.Nc3 and then the Sveshnikov or the Classical.
  { opening: 'Sicilian Defense: Old Sicilian', field: 'black', quote: '…Nf6 (then …e5 or …d6)', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3', check: { kind: 'good', san: 'e5' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'black', quote: '…Nf6 (then …e5 or …d6)', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3', check: { kind: 'good', san: 'd6' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'black', quote: 'Against 3.Bb5, …g6 or …e6 are solid.', moves: 'e4 c5 Nf3 Nc6 Bb5', check: { kind: 'good', san: 'g6' } },
  { opening: 'Sicilian Defense: Old Sicilian', field: 'black', quote: 'Against 3.Bb5, …g6 or …e6 are solid.', moves: 'e4 c5 Nf3 Nc6 Bb5', check: { kind: 'good', san: 'e6' } },

  { opening: 'Sicilian Defense: Open', field: 'white', quote: 'c4 (Maróczy Bind) is an option against …g6', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6', check: { kind: 'good', san: 'c4' } },
  { opening: 'Sicilian Defense: Open', field: 'black', quote: 'Choose …Nf6 (Sveshnikov or Classical)', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Sicilian Defense: Open', field: 'black', quote: '…e6 (Taimanov)', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'e6' } },
  { opening: 'Sicilian Defense: Open', field: 'black', quote: '…g6 (Accelerated Dragon)', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'g6' } },
  { opening: 'Sicilian Defense: Open', field: 'black', quote: '…g6 (Accelerated Dragon) or …e5', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4', check: { kind: 'good', san: 'e5' } },

  { opening: 'Sicilian Defense: Prins Variation', field: 'black', quote: 'Strike at once with 5…e5, chasing the knight', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3', check: { kind: 'good', san: 'e5' } },
  // "…d5 becomes possible" read as following 5…e5 6.Nb3 d5.
  { opening: 'Sicilian Defense: Prins Variation', field: 'black', quote: 'with no knight on c3, …d5 becomes possible', moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3 e5 Nb3', check: { kind: 'good', san: 'd5' } },

  { opening: 'Sicilian Defense: Smith-Morra Gambit', field: 'black', quote: 'Accept and develop carefully', moves: 'e4 c5 d4 cxd4 c3', check: { kind: 'good', san: 'dxc3' } },
  { opening: 'Sicilian Defense: Smith-Morra Gambit', field: 'black', quote: 'Declining with 3…Nf6 or 3…d5', moves: 'e4 c5 d4 cxd4 c3', check: { kind: 'playable', san: 'Nf6' } },
  { opening: 'Sicilian Defense: Smith-Morra Gambit', field: 'black', quote: 'Declining with 3…Nf6 or 3…d5', moves: 'e4 c5 d4 cxd4 c3', check: { kind: 'playable', san: 'd5' } },

  { opening: 'Sicilian Defense: Taimanov Variation', field: 'white', quote: '5.Nc3 with Be3', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Sicilian Defense: Taimanov Variation', field: 'white', quote: 'or 5.Nb5 d6 6.c4 for a Maróczy bind', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e6', check: { kind: 'good', san: 'Nb5' } },
  { opening: 'Sicilian Defense: Taimanov Variation', field: 'white', quote: 'or 5.Nb5 d6 6.c4 for a Maróczy bind', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e6 Nb5 d6', check: { kind: 'good', san: 'c4' } },
  // "…a6, …Qc7 and …Nf6" read as starting with 5…a6 after 5.Nc3.
  { opening: 'Sicilian Defense: Taimanov Variation', field: 'black', quote: '…a6, …Qc7 and …Nf6', moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e6 Nc3', check: { kind: 'good', san: 'a6' } },

  // ─── French ──────────────────────────────────────────────────────────────
  { opening: 'French Defense', field: 'white', quote: 'Build a centre with d4', moves: 'e4 e6', check: { kind: 'good', san: 'd4' } },

  { opening: 'French Defense: Advance Variation', field: 'black', quote: '…c5, …Nc6, …Qb6', moves: 'e4 e6 d4 d5 e5', check: { kind: 'good', san: 'c5' } },
  { opening: 'French Defense: Advance Variation', field: 'white', quote: 'c3 and Nf3 to hold d4', moves: 'e4 e6 d4 d5 e5 c5', check: { kind: 'good', san: 'c3' } },
  // The trap's move order isn't given; the standard 4.c3 Nc6 5.Nf3 Qb6 6.Bd3 cxd4 7.cxd4 Nxd4 8.Nxd4 is used.
  { opening: 'French Defense: Advance Variation', field: 'black', quote: '…Nxd4?? Nxd4 Qxd4 loses the queen to Bb5+', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4', check: { kind: 'blunder', san: 'Qxd4' } },
  { opening: 'French Defense: Advance Variation', field: 'black', quote: '…Nxd4?? Nxd4 Qxd4 loses the queen to Bb5+', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4 Bb5+', check: { kind: 'eval', band: 'winning', side: 'white' } },

  // Reached here by 1.e4 c5 2.c3 e6 3.d4 d5 4.e5 Nc6 5.Nf3, the same position as the French move order.
  { opening: 'French Defense: Advance Variation, Euwe Variation', field: 'white', quote: 'Be2 and castle', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Bd7', check: { kind: 'good', san: 'Be2' } },
  { opening: 'French Defense: Advance Variation, Euwe Variation', field: 'white', quote: 'Be2 and castle', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Bd7 Be2 Nge7', check: { kind: 'good', san: 'O-O' } },
  { opening: 'French Defense: Advance Variation, Euwe Variation', field: 'white', quote: 'with Na3–c2 to add a guard to d4', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Bd7 Be2 Nge7', check: { kind: 'good', san: 'Na3' } },
  { opening: 'French Defense: Advance Variation, Euwe Variation', field: 'black', quote: '…Nge7 heading for f5 or g6', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Bd7 Be2', check: { kind: 'good', san: 'Nge7' } },

  { opening: 'French Defense: Advance Variation, Extended Bishop Swap', field: 'white', quote: 'Develop with Nf3.', moves: 'e4 e6 d4 d5 e5 Bd7', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'French Defense: Advance Variation, Extended Bishop Swap', field: 'white', quote: '4…Bb5? loses the bishop to 5.Bxb5+', moves: 'e4 e6 d4 d5 e5 Bd7 Nf3', check: { kind: 'blunder', san: 'Bb5' } },
  { opening: 'French Defense: Advance Variation, Extended Bishop Swap', field: 'white', quote: '4…Bb5? loses the bishop to 5.Bxb5+', moves: 'e4 e6 d4 d5 e5 Bd7 Nf3 Bb5', check: { kind: 'good', san: 'Bxb5+' } },
  // White's fifth move after 4…a6 isn't given; 5.Be2 is used.
  { opening: 'French Defense: Advance Variation, Extended Bishop Swap', field: 'white', quote: 'let the bishops swap', moves: 'e4 e6 d4 d5 e5 Bd7 Nf3 a6 Be2 Bb5', check: { kind: 'good', san: 'Bxb5+' } },
  { opening: 'French Defense: Advance Variation, Extended Bishop Swap', field: 'black', quote: '…a6 first', moves: 'e4 e6 d4 d5 e5 Bd7 Nf3', check: { kind: 'good', san: 'a6' } },
  { opening: 'French Defense: Advance Variation, Extended Bishop Swap', field: 'black', quote: 'then …Bb5', moves: 'e4 e6 d4 d5 e5 Bd7 Nf3 a6 Be2', check: { kind: 'good', san: 'Bb5' } },
  { opening: 'French Defense: Advance Variation, Extended Bishop Swap', field: 'black', quote: 'Or play …c5 and …Nc6', moves: 'e4 e6 d4 d5 e5 Bd7 Nf3', check: { kind: 'good', san: 'c5' } },
  { opening: 'French Defense: Advance Variation, Extended Bishop Swap', field: 'black', quote: 'Or play …c5 and …Nc6', moves: 'e4 e6 d4 d5 e5 Bd7 Nf3 c5 c3', check: { kind: 'good', san: 'Nc6' } },

  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'white', quote: '7.b4 gains space', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6', check: { kind: 'good', san: 'b4' } },
  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'white', quote: 'Bb2 guards d4', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5', check: { kind: 'good', san: 'Bb2' } },
  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'white', quote: 'Then h4', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5 Bb2 Be7', check: { kind: 'good', san: 'h4' } },
  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'white', quote: 'with g4 to chase the knight', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5 Bb2 Be7 h4 a6', check: { kind: 'good', san: 'g4' } },
  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'white', quote: 'Don\'t take on h6 while your bishop guards b2', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6', check: { kind: 'mistake', san: 'Bxh6' } },
  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'white', quote: '…Qxb2 wins a pawn', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 Bxh6', check: { kind: 'good', san: 'Qxb2' } },
  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'black', quote: '…cxd4 and …Nf5', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'black', quote: '…cxd4 and …Nf5', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4', check: { kind: 'good', san: 'Nf5' } },
  { opening: 'French Defense: Advance Variation, Lputian Variation', field: 'black', quote: 'then …Bd7 and castle', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5 Bb2', check: { kind: 'good', san: 'Bd7' } },

  { opening: 'French Defense: Advance Variation, Main Line', field: 'white', quote: 'b4 if Black allows it', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3 Bd7', check: { kind: 'good', san: 'b4' } },
  { opening: 'French Defense: Advance Variation, Main Line', field: 'white', quote: 'Against …cxd4, take back with the pawn', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 cxd4', check: { kind: 'good', san: 'cxd4' } },
  { opening: 'French Defense: Advance Variation, Main Line', field: 'white', quote: 'bring the knight to c3 and a4 to hit the queen', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 cxd4 cxd4 Nge7', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'French Defense: Advance Variation, Main Line', field: 'white', quote: 'bring the knight to c3 and a4 to hit the queen', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 cxd4 cxd4 Nge7 Nc3 Nf5', check: { kind: 'good', san: 'Na4' } },
  { opening: 'French Defense: Advance Variation, Main Line', field: 'white', quote: 'If Black closes the queenside with …c4, the knight goes to d2', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3 c4', check: { kind: 'good', san: 'Nbd2' } },
  { opening: 'French Defense: Advance Variation, Main Line', field: 'black', quote: '…Nh6 heading for f5', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3', check: { kind: 'good', san: 'Nh6' } },
  { opening: 'French Defense: Advance Variation, Main Line', field: 'black', quote: '…a5 to stop b4', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3', check: { kind: 'good', san: 'a5' } },
  { opening: 'French Defense: Advance Variation, Main Line', field: 'black', quote: '…c4 to lock the queenside', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3', check: { kind: 'good', san: 'c4' } },
  { opening: 'French Defense: Advance Variation, Main Line', field: 'black', quote: 'or the quiet …Bd7', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3', check: { kind: 'good', san: 'Bd7' } },

  { opening: 'French Defense: Advance Variation, Paulsen Attack', field: 'white', quote: 'Against …Qb6, a3 prepares b4', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6', check: { kind: 'good', san: 'a3' } },
  { opening: 'French Defense: Advance Variation, Paulsen Attack', field: 'white', quote: 'Against …Bd7, Be2 and Na3–c2 hold d4', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Bd7', check: { kind: 'good', san: 'Be2' } },
  { opening: 'French Defense: Advance Variation, Paulsen Attack', field: 'white', quote: 'Against …Bd7, Be2 and Na3–c2 hold d4', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Bd7 Be2 Nge7', check: { kind: 'good', san: 'Na3' } },
  { opening: 'French Defense: Advance Variation, Paulsen Attack', field: 'black', quote: '…Qb6 or …Bd7', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3', check: { kind: 'good', san: 'Qb6' } },
  { opening: 'French Defense: Advance Variation, Paulsen Attack', field: 'black', quote: '…Qb6 or …Bd7', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3', check: { kind: 'good', san: 'Bd7' } },
  { opening: 'French Defense: Advance Variation, Paulsen Attack', field: 'black', quote: '…Nh6–f5 against d4', moves: 'e4 c5 c3 e6 d4 d5 e5 Nc6 Nf3 Qb6 a3', check: { kind: 'good', san: 'Nh6' } },

  { opening: 'French Defense: Advance Variation, Wade Variation', field: 'white', quote: '6.a3', moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7', check: { kind: 'good', san: 'a3' } },
  { opening: 'French Defense: Advance Variation, Wade Variation', field: 'white', quote: '7.Bxb5+ Qxb5 8.b4 gains space', moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 a3 Bb5', check: { kind: 'good', san: 'Bxb5+' } },
  { opening: 'French Defense: Advance Variation, Wade Variation', field: 'white', quote: '7.Bxb5+ Qxb5 8.b4 gains space', moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 a3 Bb5 Bxb5+ Qxb5', check: { kind: 'good', san: 'b4' } },
  { opening: 'French Defense: Advance Variation, Wade Variation', field: 'white', quote: 'recapture with the c-pawn', moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 a3 Bb5 Bxb5+ Qxb5 b4 cxd4', check: { kind: 'good', san: 'cxd4' } },
  // Black's ninth move isn't given; 9…Nd7 is used.
  { opening: 'French Defense: Advance Variation, Wade Variation', field: 'white', quote: 'Nc3 hits the queen', moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 a3 Bb5 Bxb5+ Qxb5 b4 cxd4 cxd4 Nd7', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'French Defense: Advance Variation, Wade Variation', field: 'black', quote: '6…Bb5 swaps off the bad bishop', moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 a3', check: { kind: 'good', san: 'Bb5' } },
  { opening: 'French Defense: Advance Variation, Wade Variation', field: 'black', quote: 'After 8.b4, …cxd4 cxd4 opens the c-file', moves: 'e4 e6 d4 d5 e5 c5 c3 Qb6 Nf3 Bd7 a3 Bb5 Bxb5+ Qxb5 b4', check: { kind: 'good', san: 'cxd4' } },

  { opening: 'French Defense: Exchange Variation', field: 'black', quote: 'The position is level', moves: 'e4 e6 d4 d5 exd5 exd5', check: { kind: 'eval', band: 'level' } },

  { opening: 'French Defense: Franco-Sicilian Defense', field: 'white', quote: '3.Nf3 cxd4 4.Nxd4 gives an Open Sicilian', moves: 'e4 c5 d4 e6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'French Defense: Franco-Sicilian Defense', field: 'white', quote: '3.d5 grabs space', moves: 'e4 c5 d4 e6', check: { kind: 'good', san: 'd5' } },
  { opening: 'French Defense: Franco-Sicilian Defense', field: 'white', quote: '3.c3 leads to the Alapin Sicilian', moves: 'e4 c5 d4 e6', check: { kind: 'playable', san: 'c3' } },
  { opening: 'French Defense: Franco-Sicilian Defense', field: 'black', quote: 'Answer Nf3 with …cxd4', moves: 'e4 c5 d4 e6 Nf3', check: { kind: 'good', san: 'cxd4' } },
  // "or play …d5" read as the alternative answer to 3.Nf3.
  { opening: 'French Defense: Franco-Sicilian Defense', field: 'black', quote: 'or play …d5 for French-type positions', moves: 'e4 c5 d4 e6 Nf3', check: { kind: 'playable', san: 'd5' } },
  { opening: 'French Defense: Franco-Sicilian Defense', field: 'black', quote: 'Against 3.d5, …exd5 exd5 and …d6', moves: 'e4 c5 d4 e6 d5', check: { kind: 'good', san: 'exd5' } },
  { opening: 'French Defense: Franco-Sicilian Defense', field: 'black', quote: 'Against 3.d5, …exd5 exd5 and …d6', moves: 'e4 c5 d4 e6 d5 exd5 exd5', check: { kind: 'good', san: 'd6' } },

  { opening: "French Defense: King's Indian Attack", field: 'black', quote: '…d5, …c5, …Nc6', moves: 'e4 e6 d3', check: { kind: 'good', san: 'd5' } },

  { opening: 'French Defense: Knight Variation', field: 'black', quote: '2…d5 and the normal French plan', moves: 'e4 e6 Nf3', check: { kind: 'good', san: 'd5' } },
  { opening: 'French Defense: Knight Variation', field: 'white', quote: 'Answer …d5 with 3.Nc3, 3.e5 or 3.exd5', moves: 'e4 e6 Nf3 d5', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'French Defense: Knight Variation', field: 'white', quote: 'Answer …d5 with 3.Nc3, 3.e5 or 3.exd5', moves: 'e4 e6 Nf3 d5', check: { kind: 'good', san: 'e5' } },
  { opening: 'French Defense: Knight Variation', field: 'white', quote: 'Answer …d5 with 3.Nc3, 3.e5 or 3.exd5', moves: 'e4 e6 Nf3 d5', check: { kind: 'good', san: 'exd5' } },
  { opening: 'French Defense: Knight Variation', field: 'black', quote: 'If White pushes e5 without d4, hit it with …c5', moves: 'e4 e6 Nf3 d5 e5', check: { kind: 'good', san: 'c5' } },

  { opening: 'French Defense: La Bourdonnais Variation', field: 'black', quote: '2…d5, and if 3.e5', moves: 'e4 e6 f4', check: { kind: 'good', san: 'd5' } },
  { opening: 'French Defense: La Bourdonnais Variation', field: 'black', quote: 'if 3.e5, then …c5', moves: 'e4 e6 f4 d5 e5', check: { kind: 'good', san: 'c5' } },

  { opening: 'French Defense: Mediterranean Defense', field: 'white', quote: '3.e5 Nd5 4.c4 chases the knight a second time', moves: 'e4 e6 d4 Nf6', check: { kind: 'good', san: 'e5' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'white', quote: '3.e5 Nd5 4.c4 chases the knight a second time', moves: 'e4 e6 d4 Nf6 e5 Nd5', check: { kind: 'good', san: 'c4' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'white', quote: 'develop with Nf3, Nc3 and Bd3', moves: 'e4 e6 d4 Nf6 e5 Nd5 c4 Nb6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'white', quote: 'develop with Nf3, Nc3 and Bd3', moves: 'e4 e6 d4 Nf6 e5 Nd5 c4 Nb6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'white', quote: 'develop with Nf3, Nc3 and Bd3', moves: 'e4 e6 d4 Nf6 e5 Nd5 c4 Nb6', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'black', quote: '…Nd5, and after c4, …Ne7 or …Nb6', moves: 'e4 e6 d4 Nf6 e5', check: { kind: 'good', san: 'Nd5' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'black', quote: '…Nd5, and after c4, …Ne7 or …Nb6', moves: 'e4 e6 d4 Nf6 e5 Nd5 c4', check: { kind: 'good', san: 'Ne7' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'black', quote: '…Nd5, and after c4, …Ne7 or …Nb6', moves: 'e4 e6 d4 Nf6 e5 Nd5 c4', check: { kind: 'playable', san: 'Nb6' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'black', quote: 'Then …d6 or …d5', moves: 'e4 e6 d4 Nf6 e5 Nd5 c4 Nb6 Nf3', check: { kind: 'good', san: 'd6' } },
  { opening: 'French Defense: Mediterranean Defense', field: 'black', quote: 'Then …d6 or …d5', moves: 'e4 e6 d4 Nf6 e5 Nd5 c4 Nb6 Nf3', check: { kind: 'good', san: 'd5' } },

  { opening: 'French Defense: Normal Variation', field: 'white', quote: '3.e5 locks the centre', moves: 'e4 e6 d4 d5', check: { kind: 'good', san: 'e5' } },
  { opening: 'French Defense: Normal Variation', field: 'white', quote: '3.Nc3 and 3.Nd2 defend e4', moves: 'e4 e6 d4 d5', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'French Defense: Normal Variation', field: 'white', quote: '3.Nc3 and 3.Nd2 defend e4', moves: 'e4 e6 d4 d5', check: { kind: 'good', san: 'Nd2' } },
  { opening: 'French Defense: Normal Variation', field: 'white', quote: 'develop with Nf3 and Bd3', moves: 'e4 e6 d4 d6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'French Defense: Normal Variation', field: 'white', quote: 'develop with Nf3 and Bd3', moves: 'e4 e6 d4 b6', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'French Defense: Normal Variation', field: 'black', quote: '2…d5 is the main move', moves: 'e4 e6 d4', check: { kind: 'good', san: 'd5' } },
  { opening: 'French Defense: Normal Variation', field: 'black', quote: '2…c5 3.c3 leads to an Alapin Sicilian', moves: 'e4 e6 d4 c5', check: { kind: 'playable', san: 'c3' } },
  { opening: 'French Defense: Normal Variation', field: 'black', quote: '2…b6 or 2…d6 give White more space and a clearly better game', moves: 'e4 e6 d4 b6', check: { kind: 'eval', band: 'clear', side: 'white' } },
  { opening: 'French Defense: Normal Variation', field: 'black', quote: '2…b6 or 2…d6 give White more space and a clearly better game', moves: 'e4 e6 d4 d6', check: { kind: 'eval', band: 'clear', side: 'white' } },

  { opening: 'French Defense: Paulsen Variation', field: 'black', quote: 'Pin with …Bb4', moves: 'e4 e6 d4 d5 Nc3', check: { kind: 'good', san: 'Bb4' } },
  { opening: 'French Defense: Paulsen Variation', field: 'black', quote: 'or play …Nf6 to pressure e4', moves: 'e4 e6 d4 d5 Nc3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'French Defense: Paulsen Variation', field: 'black', quote: '…dxe4 gives up the centre for a solid, freer game', moves: 'e4 e6 d4 d5 Nc3', check: { kind: 'good', san: 'dxe4' } },
  { opening: 'French Defense: Paulsen Variation', field: 'white', quote: 'Against …Bb4, e5 and a3 to win the bishop pair', moves: 'e4 e6 d4 d5 Nc3 Bb4', check: { kind: 'good', san: 'e5' } },
  // a3 timing read as the Winawer main line 4.e5 c5 5.a3.
  { opening: 'French Defense: Paulsen Variation', field: 'white', quote: 'Against …Bb4, e5 and a3 to win the bishop pair', moves: 'e4 e6 d4 d5 Nc3 Bb4 e5 c5', check: { kind: 'good', san: 'a3' } },
  { opening: 'French Defense: Paulsen Variation', field: 'white', quote: 'Against …Nf6, Bg5 or e5', moves: 'e4 e6 d4 d5 Nc3 Nf6', check: { kind: 'good', san: 'Bg5' } },
  { opening: 'French Defense: Paulsen Variation', field: 'white', quote: 'Against …Nf6, Bg5 or e5', moves: 'e4 e6 d4 d5 Nc3 Nf6', check: { kind: 'good', san: 'e5' } },
  { opening: 'French Defense: Paulsen Variation', field: 'white', quote: 'Against …dxe4, Nxe4', moves: 'e4 e6 d4 d5 Nc3 dxe4', check: { kind: 'good', san: 'Nxe4' } },

  { opening: "French Defense: Queen's Knight", field: 'black', quote: '2…d5 and the normal French plan', moves: 'e4 e6 Nc3', check: { kind: 'good', san: 'd5' } },
  { opening: "French Defense: Queen's Knight", field: 'idea', quote: 'After 2…d5, White can transpose with 3.d4 or play 3.Nf3 (Two Knights)', moves: 'e4 e6 Nc3 d5', check: { kind: 'good', san: 'd4' } },
  { opening: "French Defense: Queen's Knight", field: 'idea', quote: 'After 2…d5, White can transpose with 3.d4 or play 3.Nf3 (Two Knights)', moves: 'e4 e6 Nc3 d5', check: { kind: 'playable', san: 'Nf3' } },
  // "If White avoids d4" read as 3.Nf3.
  { opening: "French Defense: Queen's Knight", field: 'black', quote: 'If White avoids d4, hit e4 with …dxe4 or …Nf6, or grab space with …d4.', moves: 'e4 e6 Nc3 d5 Nf3', check: { kind: 'playable', san: 'dxe4' } },
  { opening: "French Defense: Queen's Knight", field: 'black', quote: 'If White avoids d4, hit e4 with …dxe4 or …Nf6, or grab space with …d4.', moves: 'e4 e6 Nc3 d5 Nf3', check: { kind: 'good', san: 'Nf6' } },
  { opening: "French Defense: Queen's Knight", field: 'black', quote: 'If White avoids d4, hit e4 with …dxe4 or …Nf6, or grab space with …d4.', moves: 'e4 e6 Nc3 d5 Nf3', check: { kind: 'good', san: 'd4' } },

  // "playable but slightly clumsy" plus "Both give Black easy play" read as level.
  { opening: 'French Defense: Schlechter Variation', field: 'idea', quote: 'It is playable but slightly clumsy', moves: 'e4 e6 d4 d5 Bd3', check: { kind: 'eval', band: 'level' } },
  { opening: 'French Defense: Schlechter Variation', field: 'black', quote: '3…c5 hits d4 at once', moves: 'e4 e6 d4 d5 Bd3', check: { kind: 'good', san: 'c5' } },
  { opening: 'French Defense: Schlechter Variation', field: 'black', quote: '…dxe4 Bxe4 …Nf6 gains time on the bishop', moves: 'e4 e6 d4 d5 Bd3', check: { kind: 'good', san: 'dxe4' } },
  { opening: 'French Defense: Schlechter Variation', field: 'black', quote: '…dxe4 Bxe4 …Nf6 gains time on the bishop', moves: 'e4 e6 d4 d5 Bd3 dxe4 Bxe4', check: { kind: 'good', san: 'Nf6' } },

  { opening: 'French Defense: St. George Defense', field: 'white', quote: 'Develop with Nf3, Bd3 and castling', moves: 'e4 e6 d4 a6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'French Defense: St. George Defense', field: 'white', quote: 'Develop with Nf3, Bd3 and castling', moves: 'e4 e6 d4 a6', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'French Defense: St. George Defense', field: 'white', quote: 'If Black plays …d5, e5 gives an Advance structure', moves: 'e4 e6 d4 a6 Nf3 d5', check: { kind: 'good', san: 'e5' } },
  { opening: 'French Defense: St. George Defense', field: 'black', quote: 'is riskier and leaves White clearly better', moves: 'e4 e6 d4 a6 Nf3 b5', check: { kind: 'eval', band: 'clear', side: 'white' } },
  { opening: 'French Defense: St. George Defense', field: 'black', quote: '…b5 and …Bb7', moves: 'e4 e6 d4 a6 Nf3', check: { kind: 'dubious', san: 'b5' } },
  { opening: 'French Defense: St. George Defense', field: 'black', quote: 'with …c5 to hit the centre from the side', moves: 'e4 e6 d4 a6 Nf3', check: { kind: 'good', san: 'c5' } },
  { opening: 'French Defense: St. George Defense', field: 'black', quote: '…d5 is the best reply', moves: 'e4 e6 d4 a6 Nf3', check: { kind: 'good', san: 'd5' } },

  { opening: 'French Defense: Steiner Variation', field: 'black', quote: '2…d5 opens the position', moves: 'e4 e6 c4', check: { kind: 'good', san: 'd5' } },
  // "exchange on d5" could be exd5 or cxd5; exd5 chosen.
  { opening: 'French Defense: Steiner Variation', field: 'white', quote: 'If …d5 comes, exchange on d5', moves: 'e4 e6 c4 d5', check: { kind: 'good', san: 'exd5' } },

  { opening: 'French Defense: Tarrasch Variation', field: 'black', quote: '3…c5 opens the centre', moves: 'e4 e6 d4 d5 Nd2', check: { kind: 'good', san: 'c5' } },
  { opening: 'French Defense: Tarrasch Variation', field: 'black', quote: '3…Nf6 4.e5 Nfd7 gives a locked chain', moves: 'e4 e6 d4 d5 Nd2', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'French Defense: Tarrasch Variation', field: 'black', quote: '3…Nf6 4.e5 Nfd7 gives a locked chain', moves: 'e4 e6 d4 d5 Nd2 Nf6 e5', check: { kind: 'good', san: 'Nfd7' } },
  // White's fifth move isn't given; 5.Bd3 chosen.
  { opening: 'French Defense: Tarrasch Variation', field: 'black', quote: 'then …c5, …Nc6, …Qb6 and …f6', moves: 'e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3', check: { kind: 'good', san: 'c5' } },

  { opening: 'French Defense: Two Knights Variation', field: 'black', quote: '3…Nf6 heads for normal French play', moves: 'e4 e6 Nf3 d5 Nc3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'French Defense: Two Knights Variation', field: 'black', quote: 'if 4.e5, …Nfd7', moves: 'e4 e6 Nf3 d5 Nc3 Nf6 e5', check: { kind: 'good', san: 'Nfd7' } },
  { opening: 'French Defense: Two Knights Variation', field: 'black', quote: '3…d4 grabs space and gains time on the c3 knight', moves: 'e4 e6 Nf3 d5 Nc3', check: { kind: 'good', san: 'd4' } },

  // ─── Caro-Kann ───────────────────────────────────────────────────────────
  { opening: 'Caro-Kann Defense', field: 'white', quote: 'Build a centre with d4', moves: 'e4 c6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Caro-Kann Defense', field: 'white', quote: 'e5 (Advance) for space', moves: 'e4 c6 d4 d5', check: { kind: 'good', san: 'e5' } },
  { opening: 'Caro-Kann Defense', field: 'white', quote: 'Nc3 or Nd2 for quick development', moves: 'e4 c6 d4 d5', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Caro-Kann Defense', field: 'white', quote: 'Nc3 or Nd2 for quick development', moves: 'e4 c6 d4 d5', check: { kind: 'good', san: 'Nd2' } },
  { opening: 'Caro-Kann Defense', field: 'white', quote: 'or exd5 for a calmer structure', moves: 'e4 c6 d4 d5', check: { kind: 'good', san: 'exd5' } },

  { opening: 'Caro-Kann Defense: Accelerated Panov Attack', field: 'black', quote: '2…d5 3.exd5 cxd5 4.cxd5 Nf6 regains the pawn', moves: 'e4 c6 c4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Caro-Kann Defense: Accelerated Panov Attack', field: 'black', quote: '2…d5 3.exd5 cxd5 4.cxd5 Nf6 regains the pawn', moves: 'e4 c6 c4 d5 exd5 cxd5 cxd5', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Caro-Kann Defense: Accelerated Panov Attack', field: 'black', quote: '2…e5 is a playable alternative', moves: 'e4 c6 c4', check: { kind: 'playable', san: 'e5' } },

  { opening: 'Caro-Kann Defense: Advance Variation', field: 'black', quote: '…Bf5, …e6, then …c5 against d4', moves: 'e4 c6 d4 d5 e5', check: { kind: 'good', san: 'Bf5' } },
  // White's moves aren't given; the calm line 4.Nf3 e6 5.Be2 c5 chosen.
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'black', quote: '…Bf5, …e6, then …c5 against d4', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2', check: { kind: 'good', san: 'c5' } },
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'Calmly with the Short set-up: Nf3, Be2 and castle', moves: 'e4 c6 d4 d5 e5 Bf5', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'Calmly with the Short set-up: Nf3, Be2 and castle', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6', check: { kind: 'good', san: 'Be2' } },
  // Castling checked after 5…h6, where it is clearly best. After 5…Nd7 separate searches disagree (+0.45 to +1.0 for O-O and Nbd2).
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'Calmly with the Short set-up: Nf3, Be2 and castle', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 h6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'then Be3 against an early …c5', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5', check: { kind: 'good', san: 'Be3' } },
  // "Often c4 once castled": checked after …Nd7, …Ne7 and …Qb6. After 5…a6 6.O-O c5, Be3 is better, hence "often".
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'and often c4 against …c5 once you have castled', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O c5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'and often c4 against …c5 once you have castled', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Ne7 O-O c5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'and often c4 against …c5 once you have castled', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Qb6 O-O c5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'Against 3…c5, c3 holds d4 as in the French.', moves: 'e4 c6 d4 d5 e5 c5', check: { kind: 'good', san: 'c3' } },
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'aggressively with Nc3 and g4 or h4', moves: 'e4 c6 d4 d5 e5 Bf5', check: { kind: 'playable', san: 'Nc3' } },
  // h4 read as playable straight away at move 4.
  { opening: 'Caro-Kann Defense: Advance Variation', field: 'white', quote: 'aggressively with Nc3 and g4 or h4', moves: 'e4 c6 d4 d5 e5 Bf5', check: { kind: 'good', san: 'h4' } },

  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'c3 holds d4', moves: 'e4 c6 d4 d5 e5 c5', check: { kind: 'good', san: 'c3' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'Be2 before Nf3 stops …Bg4 from pinning the knight', moves: 'e4 c6 d4 d5 e5 c5 c3 Nc6', check: { kind: 'good', san: 'Be2' } },
  // The queen can reach b6 with the c5 pawn still there after 4…Qb6, 5…Qb6, 5…Bf5 6.Nf3 Qb6 and 5…Bf5 6.Nf3 e6 7.O-O Qb6.
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'take on c5 and gain time on the queen or bishop with b4 or Be3', moves: 'e4 c6 d4 d5 e5 c5 c3 Qb6', check: { kind: 'good', san: 'dxc5' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'take on c5 and gain time on the queen or bishop with b4 or Be3', moves: 'e4 c6 d4 d5 e5 c5 c3 Qb6 dxc5 Qxc5', check: { kind: 'good', san: 'Be3' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'take on c5 and gain time on the queen or bishop with b4 or Be3', moves: 'e4 c6 d4 d5 e5 c5 c3 Nc6 Be2 Qb6', check: { kind: 'good', san: 'dxc5' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'take on c5 and gain time on the queen or bishop with b4 or Be3', moves: 'e4 c6 d4 d5 e5 c5 c3 Nc6 Be2 Qb6 dxc5 Qxc5', check: { kind: 'good', san: 'b4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'take on c5 and gain time on the queen or bishop with b4 or Be3', moves: 'e4 c6 d4 d5 e5 c5 c3 Nc6 Be2 Bf5 Nf3 Qb6', check: { kind: 'good', san: 'dxc5' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'take on c5 and gain time on the queen or bishop with b4 or Be3', moves: 'e4 c6 d4 d5 e5 c5 c3 Nc6 Be2 Bf5 Nf3 Qb6 dxc5 Qxc5', check: { kind: 'good', san: 'b4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'take on c5 and gain time on the queen or bishop with b4 or Be3', moves: 'e4 c6 d4 d5 e5 c5 c3 Nc6 Be2 Bf5 Nf3 e6 O-O Qb6', check: { kind: 'good', san: 'dxc5' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: 'take on c5 and gain time on the queen or bishop with b4 or Be3', moves: 'e4 c6 d4 d5 e5 c5 c3 Nc6 Be2 Bf5 Nf3 e6 O-O Qb6 dxc5 Bxc5', check: { kind: 'good', san: 'b4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'white', quote: '4.dxc5 is the sharper main line', moves: 'e4 c6 d4 d5 e5 c5', check: { kind: 'good', san: 'dxc5' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'black', quote: '…Nc6 and …Bf5 before …e6', moves: 'e4 c6 d4 d5 e5 c5 c3', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'black', quote: '…Nc6 and …Bf5 before …e6', moves: 'e4 c6 d4 d5 e5 c5 c3 Nc6 Be2', check: { kind: 'good', san: 'Bf5' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense', field: 'black', quote: 'After 4.c3, 4…e6 is playable', moves: 'e4 c6 d4 d5 e5 c5 c3', check: { kind: 'playable', san: 'e6' } },

  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'Be2 rather than Bd3', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'Against an early …c5, Be3 guards d4', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5', check: { kind: 'good', san: 'Be3' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'after …Qb6, Nc3 leaves b2 as bait', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: '…Qxb2 is met by Qb1', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 Nc3', check: { kind: 'playable', san: 'Qxb2' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: '…Qxb2 is met by Qb1', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 Nc3 Qxb2', check: { kind: 'good', san: 'Qb1' } },
  // After 7…Nc6 8.O-O Qxb2 the hunt only gets the queen back for the queen: Qe1, then Rb1 once …Bb4 has pinned the knight.
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'or after castling by Qe1 and Rb1', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 Nc3 Nc6 O-O Qxb2', check: { kind: 'good', san: 'Qe1' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'or after castling by Qe1 and Rb1', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 Nc3 Nc6 O-O Qxb2 Qe1 cxd4 Bxd4 Nxd4 Nxd4 Bb4', check: { kind: 'good', san: 'Rb1' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'Once you have castled, c4 is often the best answer to …c5.', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O c5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'Once you have castled, c4 is often the best answer to …c5.', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Ne7 O-O c5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'Once you have castled, c4 is often the best answer to …c5.', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nd7 O-O Ne7 Nbd2 c5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'After …e6, Nh4?? drops the knight to …Qxh4 while the queen is on d8 and nothing stands on e7.', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6', check: { kind: 'blunder', san: 'Nh4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'white', quote: 'After …e6, Nh4?? drops the knight to …Qxh4 while the queen is on d8 and nothing stands on e7.', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Nh4', check: { kind: 'good', san: 'Qxh4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: '…e6, then …c5', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3', check: { kind: 'good', san: 'e6' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: '…e6, then …c5', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2', check: { kind: 'good', san: 'c5' } },
  // …Qb6 is the club main line, about 0.3 behind 6…cxd4 for Stockfish. …Nc6 is checked where Black plays it in the repertoire, after 6.Be3 Qb6 7.Nc3.
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: '…c5 and …Nc6 against d4, with …Qb6 hitting b2', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3', check: { kind: 'playable', san: 'Qb6' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: '…c5 and …Nc6 against d4, with …Qb6 hitting b2', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 Nc3', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: 'a slower set-up with …Nd7, …Ne7 and …h6', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2', check: { kind: 'good', san: 'Nd7' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: 'a slower set-up with …Nd7, …Ne7 and …h6', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2', check: { kind: 'good', san: 'Ne7' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: 'a slower set-up with …Nd7, …Ne7 and …h6', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2', check: { kind: 'good', san: 'h6' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: 'After 6.Be3 Qb6 7.Nc3 Nc6 8.O-O, …cxd4? loses material', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 Nc3 Nc6 O-O', check: { kind: 'blunder', san: 'cxd4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: 'Nxd4 hits the f5 bishop and opens your bishop\'s line to the queen', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 Qb6 Nc3 Nc6 O-O cxd4', check: { kind: 'good', san: 'Nxd4' } },
  { opening: 'Caro-Kann Defense: Advance Variation, Short Variation', field: 'black', quote: '…Bg6 before castling costs time', moves: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4', check: { kind: 'dubious', san: 'Bg6' } },

  { opening: 'Caro-Kann Defense: Breyer Variation', field: 'black', quote: 'Take the centre with …d5 and …e5', moves: 'e4 c6 d3', check: { kind: 'good', san: 'd5' } },

  { opening: 'Caro-Kann Defense: Endgame Offer', field: 'black', quote: '…dxe4 dxe4 Qxd1+ Kxd1 gives a safe, level endgame', moves: 'e4 c6 Nf3 d5 d3', check: { kind: 'good', san: 'dxe4' } },
  { opening: 'Caro-Kann Defense: Endgame Offer', field: 'black', quote: '…dxe4 dxe4 Qxd1+ Kxd1 gives a safe, level endgame', moves: 'e4 c6 Nf3 d5 d3 dxe4 dxe4 Qxd1+ Kxd1', check: { kind: 'eval', band: 'level' } },
  { opening: 'Caro-Kann Defense: Endgame Offer', field: 'white', quote: 'White accepts that …dxe4 and a queen trade leads to a level endgame.', moves: 'e4 c6 Nf3 d5 d3 dxe4 dxe4 Qxd1+ Kxd1', check: { kind: 'eval', band: 'level' } },
  { opening: 'Caro-Kann Defense: Endgame Offer', field: 'black', quote: 'Or keep queens on with …Bg4', moves: 'e4 c6 Nf3 d5 d3', check: { kind: 'good', san: 'Bg4' } },

  { opening: 'Caro-Kann Defense: Exchange Variation', field: 'white', quote: 'Bd3, c3, Bf4', moves: 'e4 c6 d4 d5 exd5 cxd5', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'Caro-Kann Defense: Exchange Variation', field: 'black', quote: '…Nc6, …Nf6, …Bg4 and …e6', moves: 'e4 c6 d4 d5 exd5 cxd5 Bd3', check: { kind: 'good', san: 'Nc6' } },

  { opening: 'Caro-Kann Defense: Hillbilly Attack', field: 'black', quote: '2…d5 gains time on the bishop', moves: 'e4 c6 Bc4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Caro-Kann Defense: Hillbilly Attack', field: 'white', quote: 'exchange with 3.exd5 cxd5', moves: 'e4 c6 Bc4 d5', check: { kind: 'good', san: 'exd5' } },
  { opening: 'Caro-Kann Defense: Hillbilly Attack', field: 'white', quote: 'then retreat the bishop or check on b5', moves: 'e4 c6 Bc4 d5 exd5 cxd5', check: { kind: 'good', san: 'Bb3' } },
  { opening: 'Caro-Kann Defense: Hillbilly Attack', field: 'white', quote: 'then retreat the bishop or check on b5', moves: 'e4 c6 Bc4 d5 exd5 cxd5', check: { kind: 'good', san: 'Bb5+' } },
  { opening: 'Caro-Kann Defense: Hillbilly Attack', field: 'white', quote: 'Retreating 3.Bb3 at once lets …dxe4 give Black the better game.', moves: 'e4 c6 Bc4 d5', check: { kind: 'dubious', san: 'Bb3' } },
  { opening: 'Caro-Kann Defense: Hillbilly Attack', field: 'white', quote: 'Retreating 3.Bb3 at once lets …dxe4 give Black the better game.', moves: 'e4 c6 Bc4 d5 Bb3', check: { kind: 'good', san: 'dxe4' } },

  { opening: 'Caro-Kann Defense: Maróczy Variation', field: 'black', quote: '3…e6 followed by …c5 attacks d4', moves: 'e4 c6 d4 d5 f3', check: { kind: 'good', san: 'e6' } },
  { opening: 'Caro-Kann Defense: Maróczy Variation', field: 'black', quote: 'or …g6 and …Bg7 aims at d4', moves: 'e4 c6 d4 d5 f3', check: { kind: 'good', san: 'g6' } },
  { opening: 'Caro-Kann Defense: Maróczy Variation', field: 'white', quote: 'If …dxe4 fxe4, use the half-open f-file', moves: 'e4 c6 d4 d5 f3 dxe4', check: { kind: 'good', san: 'fxe4' } },

  { opening: 'Caro-Kann Defense: Modern Variation', field: 'idea', quote: 'usually leads to 3…dxe4 4.Nxe4', moves: 'e4 c6 d4 d5 Nd2', check: { kind: 'good', san: 'dxe4' } },
  { opening: 'Caro-Kann Defense: Modern Variation', field: 'idea', quote: 'Black chooses …Bf5, …Nd7 or …Nf6', moves: 'e4 c6 d4 d5 Nd2 dxe4 Nxe4', check: { kind: 'good', san: 'Bf5' } },
  { opening: 'Caro-Kann Defense: Modern Variation', field: 'idea', quote: 'Black chooses …Bf5, …Nd7 or …Nf6', moves: 'e4 c6 d4 d5 Nd2 dxe4 Nxe4', check: { kind: 'good', san: 'Nd7' } },
  { opening: 'Caro-Kann Defense: Modern Variation', field: 'idea', quote: 'Black chooses …Bf5, …Nd7 or …Nf6', moves: 'e4 c6 d4 d5 Nd2 dxe4 Nxe4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Caro-Kann Defense: Modern Variation', field: 'white', quote: 'Against …Bf5, chase the bishop with Ng3', moves: 'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Bf5', check: { kind: 'good', san: 'Ng3' } },
  { opening: 'Caro-Kann Defense: Modern Variation', field: 'white', quote: 'chase the bishop with Ng3, h4 and h5', moves: 'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Bf5 Ng3 Bg6', check: { kind: 'good', san: 'h4' } },
  { opening: 'Caro-Kann Defense: Modern Variation', field: 'white', quote: 'Against …Nd7, develop quickly with Bc4 or Nf3', moves: 'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Caro-Kann Defense: Modern Variation', field: 'white', quote: 'Against …Nd7, develop quickly with Bc4 or Nf3', moves: 'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7', check: { kind: 'good', san: 'Nf3' } },
  // White's fifth move isn't given; 5.Nf3 chosen.
  { opening: 'Caro-Kann Defense: Modern Variation', field: 'black', quote: '…Nd7 first prepares …Ngf6 without doubled pawns after a knight swap.', moves: 'e4 c6 d4 d5 Nd2 dxe4 Nxe4 Nd7 Nf3', check: { kind: 'good', san: 'Ngf6' } },

  { opening: 'Caro-Kann Defense: Two Knights Attack', field: 'idea', quote: 'The usual answer is …Bg4', moves: 'e4 c6 Nf3 d5 Nc3', check: { kind: 'good', san: 'Bg4' } },
  { opening: 'Caro-Kann Defense: Two Knights Attack', field: 'white', quote: 'h3 to ask the g4 bishop to decide', moves: 'e4 c6 Nf3 d5 Nc3 Bg4', check: { kind: 'good', san: 'h3' } },
  { opening: 'Caro-Kann Defense: Two Knights Attack', field: 'idea', quote: 'after h3 Black often gives up the bishop for the knight', moves: 'e4 c6 Nf3 d5 Nc3 Bg4 h3', check: { kind: 'good', san: 'Bxf3' } },
  { opening: 'Caro-Kann Defense: Two Knights Attack', field: 'white', quote: 'After …Bxf3, recapture with the queen', moves: 'e4 c6 Nf3 d5 Nc3 Bg4 h3 Bxf3', check: { kind: 'good', san: 'Qxf3' } },
  { opening: 'Caro-Kann Defense: Two Knights Attack', field: 'black', quote: '3…Bg4 4.h3 Bxf3 5.Qxf3 e6', moves: 'e4 c6 Nf3 d5 Nc3 Bg4 h3 Bxf3 Qxf3', check: { kind: 'good', san: 'e6' } },

  // ─── Scandinavian ────────────────────────────────────────────────────────
  { opening: 'Scandinavian Defense', field: 'white', quote: '2.exd5, then Nc3 to gain time on the queen', moves: 'e4 d5', check: { kind: 'good', san: 'exd5' } },
  { opening: 'Scandinavian Defense', field: 'white', quote: '2.exd5, then Nc3 to gain time on the queen', moves: 'e4 d5 exd5 Qxd5', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Scandinavian Defense', field: 'idea', quote: 'Black recaptures with the queen (…Qxd5) or the knight (…Nf6)', moves: 'e4 d5 exd5', check: { kind: 'good', san: 'Qxd5' } },
  { opening: 'Scandinavian Defense', field: 'idea', quote: 'Black recaptures with the queen (…Qxd5) or the knight (…Nf6)', moves: 'e4 d5 exd5', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Scandinavian Defense', field: 'black', quote: 'Get the queen to safety (a5, d6 or d8)', moves: 'e4 d5 exd5 Qxd5 Nc3', check: { kind: 'good', san: 'Qa5' } },
  { opening: 'Scandinavian Defense', field: 'black', quote: 'Get the queen to safety (a5, d6 or d8)', moves: 'e4 d5 exd5 Qxd5 Nc3', check: { kind: 'good', san: 'Qd6' } },
  { opening: 'Scandinavian Defense', field: 'black', quote: 'Get the queen to safety (a5, d6 or d8)', moves: 'e4 d5 exd5 Qxd5 Nc3', check: { kind: 'good', san: 'Qd8' } },

  { opening: 'Scandinavian Defense: Anderssen Counterattack', field: 'white', quote: '5.Nf3 hits e5 a second time', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack', field: 'white', quote: '5.dxe5?! lets Black win the pawn back with …Bb4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5', check: { kind: 'dubious', san: 'dxe5' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack', field: 'white', quote: '5.dxe5?! lets Black win the pawn back with …Bb4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 dxe5', check: { kind: 'good', san: 'Bb4' } },
  // 5.Nf3 exd4 6.Qxd4 chosen for "swap on d4 and develop fast".
  { opening: 'Scandinavian Defense: Anderssen Counterattack', field: 'black', quote: 'Swap on d4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack', field: 'black', quote: 'develop fast with …Be6 and …Nc6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3 exd4 Qxd4', check: { kind: 'good', san: 'Be6' } },

  { opening: 'Scandinavian Defense: Anderssen Counterattack, Goteborg System', field: 'white', quote: 'After 5…exd4, take back with the queen', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3 exd4', check: { kind: 'good', san: 'Qxd4' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack, Goteborg System', field: 'white', quote: 'After 5…Bg4, Bc4 aims at f7', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3 Bg4', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack, Goteborg System', field: 'white', quote: 'after 5…e4, Ng5 wins the pawn', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3 e4', check: { kind: 'good', san: 'Ng5' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack, Goteborg System', field: 'black', quote: '5…Bg4?! leaves f7 weak', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3', check: { kind: 'dubious', san: 'Bg4' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack, Goteborg System', field: 'black', quote: '5…e4?! drops the pawn to Ng5', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3', check: { kind: 'dubious', san: 'e4' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack, Goteborg System', field: 'black', quote: '5…exd4 6.Qxd4 Be6 is the best try', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3', check: { kind: 'good', san: 'exd4' } },
  { opening: 'Scandinavian Defense: Anderssen Counterattack, Goteborg System', field: 'black', quote: '5…exd4 6.Qxd4 Be6 is the best try', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 e5 Nf3 exd4 Qxd4', check: { kind: 'good', san: 'Be6' } },

  { opening: 'Scandinavian Defense: Blackburne Gambit', field: 'white', quote: '4.Nf3, then Nc3 and Bb5 against …e5', moves: 'e4 d5 exd5 c6 dxc6 Nxc6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Blackburne Gambit', field: 'white', quote: '4.Nf3, then Nc3 and Bb5 against …e5', moves: 'e4 d5 exd5 c6 dxc6 Nxc6 Nf3 e5', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Scandinavian Defense: Blackburne Gambit', field: 'white', quote: '4.Nf3, then Nc3 and Bb5 against …e5', moves: 'e4 d5 exd5 c6 dxc6 Nxc6 Nf3 e5 Nc3 Nf6', check: { kind: 'good', san: 'Bb5' } },
  { opening: 'Scandinavian Defense: Blackburne Gambit', field: 'white', quote: 'or Be2 against …Bg4', moves: 'e4 d5 exd5 c6 dxc6 Nxc6 Nf3 Bg4', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Scandinavian Defense: Blackburne Gambit', field: 'black', quote: '…e5 and …Nf6', moves: 'e4 d5 exd5 c6 dxc6 Nxc6 Nf3', check: { kind: 'good', san: 'e5' } },
  { opening: 'Scandinavian Defense: Blackburne Gambit', field: 'black', quote: '…e5 and …Nf6', moves: 'e4 d5 exd5 c6 dxc6 Nxc6 Nf3 e5 Nc3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Scandinavian Defense: Blackburne Gambit', field: 'black', quote: 'then …Bd6 and castle', moves: 'e4 d5 exd5 c6 dxc6 Nxc6 Nf3 e5 Nc3 Nf6 Bb5', check: { kind: 'good', san: 'Bd6' } },

  { opening: 'Scandinavian Defense: Boehnke Gambit', field: 'white', quote: 'Nf3 and d4', moves: 'e4 d5 exd5 e6 dxe6 Bxe6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Boehnke Gambit', field: 'white', quote: 'Nf3 and d4', moves: 'e4 d5 exd5 e6 dxe6 Bxe6 Nf3 Nf6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Scandinavian Defense: Boehnke Gambit', field: 'white', quote: 'You are a pawn up', moves: 'e4 d5 exd5 e6 dxe6 Bxe6 Nf3 Nf6 d4', check: { kind: 'eval', band: 'clear', side: 'white' } },
  { opening: 'Scandinavian Defense: Boehnke Gambit', field: 'black', quote: '…Nf6 and …c5 to hit d4', moves: 'e4 d5 exd5 e6 dxe6 Bxe6 Nf3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Scandinavian Defense: Boehnke Gambit', field: 'black', quote: '…Nf6 and …c5 to hit d4', moves: 'e4 d5 exd5 e6 dxe6 Bxe6 Nf3 Nf6 d4', check: { kind: 'good', san: 'c5' } },

  { opening: 'Scandinavian Defense: Bronstein Variation', field: 'white', quote: '6.g3, then Bg2 and Bf4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6', check: { kind: 'good', san: 'g3' } },
  { opening: 'Scandinavian Defense: Bronstein Variation', field: 'white', quote: '6.g3, then Bg2 and Bf4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 Bg4 h3 Bh5', check: { kind: 'good', san: 'Bg2' } },
  { opening: 'Scandinavian Defense: Bronstein Variation', field: 'white', quote: 'Against …Bg4, h3 first', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 Bg4', check: { kind: 'good', san: 'h3' } },
  { opening: 'Scandinavian Defense: Bronstein Variation', field: 'white', quote: '6.g3, then Bg2 and Bf4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 Nc6', check: { kind: 'good', san: 'Bf4' } },
  { opening: 'Scandinavian Defense: Bronstein Variation', field: 'black', quote: '…Bg4 or …Nc6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3', check: { kind: 'good', san: 'Bg4' } },
  { opening: 'Scandinavian Defense: Bronstein Variation', field: 'black', quote: '…Bg4 or …Nc6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3', check: { kind: 'good', san: 'Nc6' } },

  { opening: 'Scandinavian Defense: Classical Variation', field: 'white', quote: '6.Bd2', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5', check: { kind: 'good', san: 'Bd2' } },
  { opening: 'Scandinavian Defense: Classical Variation', field: 'white', quote: 'After 6…c6 7.Bc4 you reach the main line', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bd2 c6', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Scandinavian Defense: Classical Variation', field: 'white', quote: 'against …e6, Nd5 hits the queen', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bd2 c6 Bc4 e6', check: { kind: 'good', san: 'Nd5' } },
  { opening: 'Scandinavian Defense: Classical Variation', field: 'white', quote: 'and against …Qc7, Ne5', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bd2 c6 Bc4 Qc7', check: { kind: 'good', san: 'Ne5' } },
  { opening: 'Scandinavian Defense: Classical Variation', field: 'black', quote: '…c6, …e6 and …Nbd7', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bd2', check: { kind: 'good', san: 'c6' } },
  { opening: 'Scandinavian Defense: Classical Variation', field: 'black', quote: 'if …cxd5, the queen falls to Bxa5', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bd2 c6 Bc4 e6 Nd5', check: { kind: 'blunder', san: 'cxd5' } },

  { opening: 'Scandinavian Defense: Kloosterboer Gambit', field: 'white', quote: '4.cxb7 Bxb7 5.Nf3', moves: 'e4 d5 exd5 c6 dxc6 e5', check: { kind: 'good', san: 'cxb7' } },
  { opening: 'Scandinavian Defense: Kloosterboer Gambit', field: 'white', quote: '4.cxb7 Bxb7 5.Nf3', moves: 'e4 d5 exd5 c6 dxc6 e5 cxb7 Bxb7', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Kloosterboer Gambit', field: 'white', quote: 'you are two pawns up', moves: 'e4 d5 exd5 c6 dxc6 e5 cxb7 Bxb7 Nf3', check: { kind: 'eval', band: 'winning', side: 'white' } },
  { opening: 'Scandinavian Defense: Kloosterboer Gambit', field: 'black', quote: '…Bxb7, …Nc6', moves: 'e4 d5 exd5 c6 dxc6 e5 cxb7', check: { kind: 'good', san: 'Bxb7' } },
  { opening: 'Scandinavian Defense: Kloosterboer Gambit', field: 'black', quote: '…Bxb7, …Nc6', moves: 'e4 d5 exd5 c6 dxc6 e5 cxb7 Bxb7 Nf3', check: { kind: 'good', san: 'Nc6' } },

  { opening: 'Scandinavian Defense: Lasker Variation', field: 'white', quote: 'After 6…Bh5, 7.g4 Bg6 8.Ne5', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5', check: { kind: 'good', san: 'g4' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'white', quote: 'After 6…Bh5, 7.g4 Bg6 8.Ne5', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6', check: { kind: 'good', san: 'Ne5' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'white', quote: 'and Nc4 hits the queen', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5 Nbd7', check: { kind: 'good', san: 'Nc4' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'white', quote: 'After 6…Bxf3, 7.Qxf3 hits b7', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bxf3', check: { kind: 'good', san: 'Qxf3' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'white', quote: '6…Qh5? loses to 7.hxg4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3', check: { kind: 'blunder', san: 'Qh5' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'white', quote: '6…Qh5? loses to 7.hxg4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Qh5', check: { kind: 'good', san: 'hxg4' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'white', quote: 'if …Qxh1, the queen is trapped in the corner', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Qh5 hxg4 Qxh1', check: { kind: 'eval', band: 'winning', side: 'white' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'black', quote: '6…Bxf3 7.Qxf3 c6 is the safest', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3', check: { kind: 'good', san: 'Bxf3' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'black', quote: '6…Bxf3 7.Qxf3 c6 is the safest', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3', check: { kind: 'good', san: 'c6' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'black', quote: '…Nbd7 is playable', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5', check: { kind: 'playable', san: 'Nbd7' } },
  { opening: 'Scandinavian Defense: Lasker Variation', field: 'black', quote: '…e6 is the best try', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5', check: { kind: 'good', san: 'e6' } },

  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'white', quote: '5.Nf3, then Bc4 and Bd2', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'white', quote: '5.Nf3, then Bc4 and Bd2', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'white', quote: '5.Nf3, then Bc4 and Bd2', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5', check: { kind: 'good', san: 'Bd2' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'white', quote: 'Against …Bg4, h3 at once', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4', check: { kind: 'good', san: 'h3' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'white', quote: 'after …Bh5, g4 and Ne5 chase the bishop', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5', check: { kind: 'good', san: 'g4' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'white', quote: 'after …Bh5, g4 and Ne5 chase the bishop', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6', check: { kind: 'good', san: 'Ne5' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'white', quote: 'Bd2 sets up a knight jump to d5 that uncovers an attack on the queen', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6', check: { kind: 'good', san: 'Nd5' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'black', quote: '…c6 first', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3', check: { kind: 'good', san: 'c6' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'black', quote: 'then …Bf5 and …e6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4', check: { kind: 'good', san: 'Bf5' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'black', quote: 'then …Bf5 and …e6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2', check: { kind: 'good', san: 'e6' } },
  { opening: 'Scandinavian Defense: Main Line, Mieses Variation', field: 'black', quote: 'Playing …Bg4 before …c6 is risky', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3', check: { kind: 'dubious', san: 'Bg4' } },

  { opening: 'Scandinavian Defense: Marshall Variation', field: 'white', quote: '4.Nf3, then Be2 and castle', moves: 'e4 d5 exd5 Nf6 d4 Nxd5', check: { kind: 'good', san: 'Nf3' } },
  // Black's fourth move isn't given; 4…e6 chosen for "then Be2 and castle".
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'white', quote: '4.Nf3, then Be2 and castle', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 e6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'white', quote: '4.Nf3, then Be2 and castle', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'white', quote: 'for example after …Nc6 or …g6', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Nc6', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'white', quote: 'for example after …Nc6 or …g6', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'white', quote: '4.c4 at once is also possible', moves: 'e4 d5 exd5 Nf6 d4 Nxd5', check: { kind: 'playable', san: 'c4' } },
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'black', quote: '…Bg4 or …g6 to put pressure on d4', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3', check: { kind: 'playable', san: 'Bg4' } },
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'black', quote: '…Bg4 or …g6 to put pressure on d4', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3', check: { kind: 'playable', san: 'g6' } },
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'black', quote: 'or …Bf5 and …e6 for a solid set-up', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3', check: { kind: 'good', san: 'Bf5' } },
  { opening: 'Scandinavian Defense: Marshall Variation', field: 'black', quote: 'or …Bf5 and …e6 for a solid set-up', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bf5 Bd3 Bxd3 Qxd3', check: { kind: 'good', san: 'e6' } },

  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'white', quote: '5.Be2 and castling is the safe way', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4', check: { kind: 'playable', san: 'Be2' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'white', quote: '5.Be2 and castling is the safe way', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'white', quote: '5.c4 is sharper', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'white', quote: 'with h3 to ask the bishop', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O Be7', check: { kind: 'good', san: 'h3' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'white', quote: 'After …Bh5, c4 kicks the knight and Nc3 follows', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O Be7 h3 Bh5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'white', quote: 'After …Bh5, c4 kicks the knight and Nc3 follows', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O Be7 h3 Bh5 c4 Nb6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'black', quote: '…e6, …Be7 and castle', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2', check: { kind: 'good', san: 'e6' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'black', quote: '…e6, …Be7 and castle', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O', check: { kind: 'good', san: 'Be7' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'black', quote: 'or …Nc6 to hit d4', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2', check: { kind: 'good', san: 'Nc6' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'black', quote: 'the knight drops back to b6 or f6', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O Be7 h3 Bh5 c4', check: { kind: 'playable', san: 'Nb6' } },
  { opening: 'Scandinavian Defense: Modern Variation, Gipslis Variation', field: 'black', quote: 'the knight drops back to b6 or f6', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O Be7 h3 Bh5 c4', check: { kind: 'playable', san: 'Nf6' } },

  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'white', quote: '4.Bb5+ first', moves: 'e4 d5 exd5 Nf6 d4 Bg4', check: { kind: 'good', san: 'Bb5+' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'white', quote: 'After 4…Nbd7 5.Be2 Bxe2 6.Qxe2', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'white', quote: 'After 4…Nbd7 5.Be2 Bxe2 6.Qxe2', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2', check: { kind: 'good', san: 'Qxe2' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'white', quote: 'and c4 kicks it', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'white', quote: 'After 4…c6 5.dxc6 you are a pawn up', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ c6', check: { kind: 'good', san: 'dxc6' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'white', quote: 'Holding the pawn with 4.f3 is sharper', moves: 'e4 d5 exd5 Nf6 d4 Bg4', check: { kind: 'playable', san: 'f3' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'black', quote: '…Nbd7 and …Nxd5', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+', check: { kind: 'good', san: 'Nbd7' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'black', quote: '…Nbd7 and …Nxd5', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2', check: { kind: 'good', san: 'Nxd5' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'black', quote: '…c6 gives a pawn for development', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+', check: { kind: 'playable', san: 'c6' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'black', quote: 'then …e6 and …Be7', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6 Nf3', check: { kind: 'good', san: 'e6' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit', field: 'black', quote: 'then …e6 and …Be7', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6 Nf3 e6 O-O', check: { kind: 'good', san: 'Be7' } },

  { opening: 'Scandinavian Defense: Portuguese Gambit, Elbow Variation', field: 'white', quote: '5.dxc6', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ c6', check: { kind: 'good', san: 'dxc6' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Elbow Variation', field: 'white', quote: 'After 5…Nxc6, 6.Nf3 blocks the bishop\'s attack on your queen', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ c6 dxc6 Nxc6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Elbow Variation', field: 'white', quote: 'after 5…bxc6, 6.Be2 does the same', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ c6 dxc6 bxc6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Elbow Variation', field: 'white', quote: 'Either way you are a pawn up', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ c6 dxc6 Nxc6 Nf3', check: { kind: 'eval', band: 'clear', side: 'white' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Elbow Variation', field: 'black', quote: '…Qb6 hits d4 and the b5 bishop', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ c6 dxc6 Nxc6 Nf3', check: { kind: 'good', san: 'Qb6' } },

  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'white', quote: 'After 5…Bxe2 6.Qxe2 Nxd5, 7.c4 kicks the knight', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2', check: { kind: 'good', san: 'Qxe2' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'white', quote: 'After 5…Bxe2 6.Qxe2 Nxd5, 7.c4 kicks the knight', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'white', quote: 'then Nf3, castle, Nc3 and Bf4', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'white', quote: 'then Nf3, castle, Nc3 and Bf4', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6 Nf3 e6', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'white', quote: 'then Nf3, castle, Nc3 and Bf4', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6 Nf3 e6 O-O Be7', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'white', quote: 'then Nf3, castle, Nc3 and Bf4', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6 Nf3 e6 O-O Be7 Nc3 O-O', check: { kind: 'good', san: 'Bf4' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'black', quote: '5…Bxe2, then …Nxd5, …e6, …Be7 and castle', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2', check: { kind: 'good', san: 'Bxe2' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'black', quote: '5…Bxe2, then …Nxd5, …e6, …Be7 and castle', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2', check: { kind: 'good', san: 'Nxd5' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'black', quote: '5…Bxe2, then …Nxd5, …e6, …Be7 and castle', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6 Nf3', check: { kind: 'good', san: 'e6' } },
  { opening: 'Scandinavian Defense: Portuguese Gambit, Lusophobe Variation', field: 'black', quote: 'free the game with …c5 later', moves: 'e4 d5 exd5 Nf6 d4 Bg4 Bb5+ Nbd7 Be2 Bxe2 Qxe2 Nxd5 c4 N5f6 Nf3 e6 O-O Be7 Nc3 O-O Bf4', check: { kind: 'good', san: 'c5' } },

  { opening: 'Scandinavian Defense: Richter Variation', field: 'white', quote: 'After 3…Nxd5 4.Nf3 g6, 5.c4 kicks the knight', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'white', quote: 'Nc3, Be2 and castling follow', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'white', quote: 'Nc3, Be2 and castling follow', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'white', quote: 'Nc3, Be2 and castling follow', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7 Be2 O-O', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'white', quote: 'if …Nc6 hits d4, d5 kicks that knight too', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7 Be2 O-O O-O Nc6', check: { kind: 'good', san: 'd5' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'white', quote: 'After 3…g6 without …Nxd5, 4.c4 keeps the extra pawn', moves: 'e4 d5 exd5 Nf6 d4 g6', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'black', quote: '…Bg7 and …O-O', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3', check: { kind: 'good', san: 'Bg7' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'black', quote: '…Bg7 and …O-O', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7 Be2', check: { kind: 'good', san: 'O-O' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'black', quote: 'then …Bg4 to press on d4', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7 Be2 O-O O-O', check: { kind: 'good', san: 'Bg4' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'black', quote: '…Nc6 runs into d5', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7 Be2 O-O O-O', check: { kind: 'dubious', san: 'Nc6' } },
  { opening: 'Scandinavian Defense: Richter Variation', field: 'black', quote: '…Nc6 runs into d5', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7 Be2 O-O O-O Nc6', check: { kind: 'good', san: 'd5' } },

  { opening: 'Scandinavian Defense: Schiller-Pytel Variation', field: 'white', quote: '5.Nf3, then Ne5 after …Nf6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 c6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Schiller-Pytel Variation', field: 'white', quote: '5.Nf3, then Ne5 after …Nf6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 c6 Nf3 Nf6', check: { kind: 'good', san: 'Ne5' } },
  { opening: 'Scandinavian Defense: Schiller-Pytel Variation', field: 'white', quote: 'or h3 against …Bg4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 c6 Nf3 Bg4', check: { kind: 'good', san: 'h3' } },
  { opening: 'Scandinavian Defense: Schiller-Pytel Variation', field: 'white', quote: "don't play Bf4 while nothing guards f4: …Qxf4 takes it", moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 c6 Nf3 Nf6', check: { kind: 'blunder', san: 'Bf4' } },
  { opening: 'Scandinavian Defense: Schiller-Pytel Variation', field: 'black', quote: '…Nf6 first', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 c6 Nf3', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Scandinavian Defense: Schiller-Pytel Variation', field: 'black', quote: '…Bg4 before …Nf6 runs into h3 and g4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 c6 Nf3', check: { kind: 'dubious', san: 'Bg4' } },
  { opening: 'Scandinavian Defense: Schiller-Pytel Variation', field: 'black', quote: '…Bg4 before …Nf6 runs into h3 and g4', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 c6 Nf3 Bg4 h3 Bh5', check: { kind: 'good', san: 'g4' } },

  { opening: 'Scandinavian Defense: Valencian Variation, Ilundain Variation', field: 'white', quote: '6.Bc4 and castle', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6', check: { kind: 'good', san: 'Bc4' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Ilundain Variation', field: 'white', quote: 'Against …Bg4?, Ne5! hits the bishop', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4 Bg4', check: { kind: 'good', san: 'Ne5' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Ilundain Variation', field: 'white', quote: 'if …Bxd1, Bxf7 is mate', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4 Bg4 Ne5 Bxd1', check: { kind: 'good', san: 'Bxf7#' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Ilundain Variation', field: 'white', quote: 'If …b5 hits the bishop, drop it back to d3', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4 b5', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Ilundain Variation', field: 'black', quote: '…b5 to kick the bishop', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4', check: { kind: 'good', san: 'b5' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Ilundain Variation', field: 'black', quote: 'or …Bf5, then …e6 and …Nbd7', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4', check: { kind: 'playable', san: 'Bf5' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Ilundain Variation', field: 'white', quote: 'Against …Bg4?, Ne5! hits the bishop', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 c6 Bc4', check: { kind: 'blunder', san: 'Bg4' } },

  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'white', quote: '6.h3 asks the bishop', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4', check: { kind: 'good', san: 'h3' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'white', quote: 'After 6…Bh5, 7.g4 Bg6 8.Ne5 chases it', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3 Bh5', check: { kind: 'good', san: 'g4' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'white', quote: 'After 6…Bh5, 7.g4 Bg6 8.Ne5 chases it', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6', check: { kind: 'good', san: 'Ne5' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'white', quote: 'with Bg2 or h4–h5 to follow', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5 e6', check: { kind: 'good', san: 'Bg2' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'white', quote: 'with Bg2 or h4–h5 to follow', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3 Bh5 g4 Bg6 Ne5 e6 Bg2 c6', check: { kind: 'good', san: 'h4' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'white', quote: 'After 6…Bxf3, 7.Qxf3 hits b7', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3', check: { kind: 'good', san: 'Qxf3' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'black', quote: '6…Bxf3 7.Qxf3 c6 and …e6 is solid', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3', check: { kind: 'good', san: 'Bxf3' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'black', quote: '6…Bxf3 7.Qxf3 c6 and …e6 is solid', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3', check: { kind: 'good', san: 'c6' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'black', quote: '6…Bxf3 7.Qxf3 c6 and …e6 is solid', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 c6 Be3', check: { kind: 'good', san: 'e6' } },
  { opening: 'Scandinavian Defense: Valencian Variation, Main Line', field: 'black', quote: 'Keeping the bishop with …Bh5 lets White\'s pawns gain time', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8 d4 Nf6 Nf3 Bg4 h3', check: { kind: 'dubious', san: 'Bh5' } },

  // "It is dubious" judges the gambit position (Black is a pawn down without enough for it), not 2…c6 against Black's other moves.
  { opening: 'Scandinavian Defense: Blackburne-Kloosterboer Gambit', field: 'idea', quote: 'It is dubious', moves: 'e4 d5 exd5 c6', check: { kind: 'eval', band: 'clear', side: 'white' } },
  { opening: 'Scandinavian Defense: Blackburne-Kloosterboer Gambit', field: 'white', quote: '3.dxc6 Nxc6, then Nf3', moves: 'e4 d5 exd5 c6', check: { kind: 'good', san: 'dxc6' } },
  { opening: 'Scandinavian Defense: Blackburne-Kloosterboer Gambit', field: 'white', quote: '3.dxc6 Nxc6, then Nf3', moves: 'e4 d5 exd5 c6 dxc6 Nxc6', check: { kind: 'good', san: 'Nf3' } },
  // White's fourth move isn't given; 4.Nf3 (from the white field) chosen.
  { opening: 'Scandinavian Defense: Blackburne-Kloosterboer Gambit', field: 'black', quote: 'After 3.dxc6 Nxc6, develop fast with …e5', moves: 'e4 d5 exd5 c6 dxc6 Nxc6 Nf3', check: { kind: 'good', san: 'e5' } },

  { opening: 'Scandinavian Defense: Gubinsky-Melts Defense', field: 'white', quote: 'd4, Nf3, and develop', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Scandinavian Defense: Gubinsky-Melts Defense', field: 'black', quote: '…Nf6, then …a6 (to stop Nb5) or …c6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Scandinavian Defense: Gubinsky-Melts Defense', field: 'black', quote: '…Nf6, then …a6 (to stop Nb5) or …c6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3', check: { kind: 'playable', san: 'a6' } },
  { opening: 'Scandinavian Defense: Gubinsky-Melts Defense', field: 'black', quote: '…Nf6, then …a6 (to stop Nb5) or …c6', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3', check: { kind: 'good', san: 'c6' } },

  { opening: 'Scandinavian Defense: Main Line', field: 'white', quote: 'd4, Nf3, Bc4 and Bd2', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Scandinavian Defense: Main Line', field: 'black', quote: '…Nf6, …c6 (giving the queen the c7 retreat)', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4', check: { kind: 'good', san: 'Nf6' } },
  { opening: 'Scandinavian Defense: Main Line', field: 'black', quote: '…Nf6, …c6 (giving the queen the c7 retreat)', moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3', check: { kind: 'good', san: 'c6' } },

  { opening: 'Scandinavian Defense: Mieses-Kotrč Variation', field: 'white', quote: '3.Nc3 hits the queen', moves: 'e4 d5 exd5 Qxd5', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Scandinavian Defense: Mieses-Kotrč Variation', field: 'white', quote: '3.d4 or 3.Nf3 are calmer alternatives', moves: 'e4 d5 exd5 Qxd5', check: { kind: 'playable', san: 'd4' } },
  { opening: 'Scandinavian Defense: Mieses-Kotrč Variation', field: 'white', quote: '3.d4 or 3.Nf3 are calmer alternatives', moves: 'e4 d5 exd5 Qxd5', check: { kind: 'playable', san: 'Nf3' } },
  { opening: 'Scandinavian Defense: Mieses-Kotrč Variation', field: 'black', quote: 'After 3.Nc3, retreat to a5, d6 or d8', moves: 'e4 d5 exd5 Qxd5 Nc3', check: { kind: 'good', san: 'Qa5' } },
  { opening: 'Scandinavian Defense: Mieses-Kotrč Variation', field: 'black', quote: 'After 3.Nc3, retreat to a5, d6 or d8', moves: 'e4 d5 exd5 Qxd5 Nc3', check: { kind: 'good', san: 'Qd6' } },
  { opening: 'Scandinavian Defense: Mieses-Kotrč Variation', field: 'black', quote: 'After 3.Nc3, retreat to a5, d6 or d8', moves: 'e4 d5 exd5 Qxd5 Nc3', check: { kind: 'good', san: 'Qd8' } },

  { opening: 'Scandinavian Defense: Modern Variation', field: 'white', quote: '3.d4 Nxd5 4.Nf3 is the simple way', moves: 'e4 d5 exd5 Nf6', check: { kind: 'playable', san: 'd4' } },
  { opening: 'Scandinavian Defense: Modern Variation', field: 'white', quote: '3.d4 Nxd5 4.Nf3 is the simple way', moves: 'e4 d5 exd5 Nf6 d4 Nxd5', check: { kind: 'good', san: 'Nf3' } },
  // Black's fourth move isn't given; 4…e6 5.Be2 Be7 chosen.
  { opening: 'Scandinavian Defense: Modern Variation', field: 'white', quote: 'then Be2 and castling', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 e6', check: { kind: 'good', san: 'Be2' } },
  { opening: 'Scandinavian Defense: Modern Variation', field: 'white', quote: 'then Be2 and castling', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 e6 Be2 Be7', check: { kind: 'good', san: 'O-O' } },
  // "When it gains time": after 4…Nc6 the knight on d5 is kicked and d5 can follow against the other one.
  { opening: 'Scandinavian Defense: Modern Variation', field: 'white', quote: 'c4 kicks the knight when it gains time', moves: 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Nc6', check: { kind: 'good', san: 'c4' } },
  { opening: 'Scandinavian Defense: Modern Variation', field: 'white', quote: 'Holding the pawn with 3.c4 lets Black open lines with …c6 or …e6', moves: 'e4 d5 exd5 Nf6 c4', check: { kind: 'good', san: 'c6' } },
  { opening: 'Scandinavian Defense: Modern Variation', field: 'white', quote: 'Holding the pawn with 3.c4 lets Black open lines with …c6 or …e6', moves: 'e4 d5 exd5 Nf6 c4', check: { kind: 'good', san: 'e6' } },
  { opening: 'Scandinavian Defense: Modern Variation', field: 'black', quote: 'Regain the pawn with …Nxd5', moves: 'e4 d5 exd5 Nf6 d4', check: { kind: 'good', san: 'Nxd5' } },
  { opening: 'Scandinavian Defense: Modern Variation', field: 'black', quote: '…Bg4 first is also possible after 3.d4', moves: 'e4 d5 exd5 Nf6 d4', check: { kind: 'good', san: 'Bg4' } },

  { opening: 'Scandinavian Defense: Valencian Variation', field: 'white', quote: 'd4, Nf3, Bc4 or Bd3, and castle', moves: 'e4 d5 exd5 Qxd5 Nc3 Qd8', check: { kind: 'good', san: 'd4' } },

  // ─── Alekhine ────────────────────────────────────────────────────────────
  { opening: 'Alekhine Defense', field: 'white', quote: 'Push 2.e5 and take space', moves: 'e4 Nf6', check: { kind: 'good', san: 'e5' } },
  { opening: 'Alekhine Defense', field: 'white', quote: '3.d4 builds the centre behind it', moves: 'e4 Nf6 e5 Nd5', check: { kind: 'good', san: 'd4' } },
  { opening: 'Alekhine Defense', field: 'white', quote: 'c4 can chase the knight again', moves: 'e4 Nf6 e5 Nd5 d4 d6', check: { kind: 'good', san: 'c4' } },
  { opening: 'Alekhine Defense', field: 'black', quote: 'After 2.e5 Nd5 3.d4, …d6 hits the head of the chain', moves: 'e4 Nf6 e5 Nd5 d4', check: { kind: 'good', san: 'd6' } },

  // ─── Pirc, Modern, Rat and Nimzowitsch ───────────────────────────────────
  { opening: 'Pirc Defense', field: 'white', quote: 'd4 and Nc3, then choose', moves: 'e4 d6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Pirc Defense', field: 'white', quote: 'd4 and Nc3, then choose', moves: 'e4 d6 d4 Nf6', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Pirc Defense', field: 'white', quote: 'f4 and e5 (Austrian Attack)', moves: 'e4 d6 d4 Nf6 Nc3 g6', check: { kind: 'good', san: 'f4' } },
  { opening: 'Pirc Defense', field: 'white', quote: 'Be3, Qd2 and Bh6 with h4–h5 (150 Attack)', moves: 'e4 d6 d4 Nf6 Nc3 g6', check: { kind: 'good', san: 'Be3' } },
  { opening: 'Pirc Defense', field: 'white', quote: 'Nf3, Be2 and 0-0 (Classical)', moves: 'e4 d6 d4 Nf6 Nc3 g6', check: { kind: 'good', san: 'Nf3' } },

  { opening: 'Modern Defense', field: 'white', quote: 'A big centre with d4 and Nc3', moves: 'e4 g6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Modern Defense', field: 'black', quote: '…Bg7 and …d6, then hit d4', moves: 'e4 g6 d4', check: { kind: 'good', san: 'Bg7' } },

  // White's third move isn't given; 3.Nf3 (first in the white field) chosen.
  { opening: 'Rat Defense: Antal Defense', field: 'black', quote: '…e5, …Ngf6, …Be7, …c6 and …0-0', moves: 'e4 d6 d4 Nd7 Nf3', check: { kind: 'good', san: 'e5' } },

  { opening: 'Rat Defense: Harmonist', field: 'black', quote: 'Hit e4 with …Nf6', moves: 'e4 d6 f4', check: { kind: 'good', san: 'Nf6' } },

  { opening: 'Rat Defense: Small Center Defense', field: 'white', quote: 'Use the extra space: Nf3, Nc3 and Bd3', moves: 'e4 e6 d4 d6', check: { kind: 'good', san: 'Nf3' } },
  { opening: 'Rat Defense: Small Center Defense', field: 'white', quote: 'Use the extra space: Nf3, Nc3 and Bd3', moves: 'e4 e6 d4 d6', check: { kind: 'good', san: 'Bd3' } },
  { opening: 'Rat Defense: Small Center Defense', field: 'white', quote: '(c4 is also playable)', moves: 'e4 e6 d4 d6', check: { kind: 'playable', san: 'c4' } },

  { opening: 'Nimzowitsch Defense', field: 'white', quote: 'Build a centre with d4', moves: 'e4 Nc6', check: { kind: 'good', san: 'd4' } },
  { opening: 'Nimzowitsch Defense', field: 'black', quote: 'Challenge the centre with …d5 or …e5 right away', moves: 'e4 Nc6 d4', check: { kind: 'good', san: 'd5' } },
  { opening: 'Nimzowitsch Defense', field: 'black', quote: 'Challenge the centre with …d5 or …e5 right away', moves: 'e4 Nc6 d4', check: { kind: 'playable', san: 'e5' } },
  { opening: 'Nimzowitsch Defense', field: 'white', quote: 'Against …d5, e5 or Nc3', moves: 'e4 Nc6 d4 d5', check: { kind: 'good', san: 'e5' } },
  { opening: 'Nimzowitsch Defense', field: 'white', quote: 'Against …d5, e5 or Nc3', moves: 'e4 Nc6 d4 d5', check: { kind: 'good', san: 'Nc3' } },
  { opening: 'Nimzowitsch Defense', field: 'white', quote: 'Against …e5, 3.d5 or 3.dxe5 is stronger than 3.Nf3', moves: 'e4 Nc6 d4 e5', check: { kind: 'good', san: 'd5' } },
  { opening: 'Nimzowitsch Defense', field: 'white', quote: 'Against …e5, 3.d5 or 3.dxe5 is stronger than 3.Nf3', moves: 'e4 Nc6 d4 e5', check: { kind: 'good', san: 'dxe5' } },
  { opening: 'Nimzowitsch Defense', field: 'white', quote: 'Against …e5, 3.d5 or 3.dxe5 is stronger than 3.Nf3', moves: 'e4 Nc6 d4 e5', check: { kind: 'dubious', san: 'Nf3' } },
  { opening: 'Nimzowitsch Defense', field: 'white', quote: 'which only transposes to a level Scotch', moves: 'e4 Nc6 d4 e5 Nf3 exd4 Nxd4', check: { kind: 'eval', band: 'level' } },

  { opening: 'Nimzowitsch Defense: Kennedy Variation', field: 'white', quote: '3.dxe5 Nxe5 4.f4 or Nf3 gains time on the knight', moves: 'e4 e5 d4 Nc6', check: { kind: 'good', san: 'dxe5' } },
  { opening: 'Nimzowitsch Defense: Kennedy Variation', field: 'white', quote: '3.dxe5 Nxe5 4.f4 or Nf3 gains time on the knight', moves: 'e4 e5 d4 Nc6 dxe5 Nxe5', check: { kind: 'good', san: 'f4' } },
  { opening: 'Nimzowitsch Defense: Kennedy Variation', field: 'white', quote: '3.dxe5 Nxe5 4.f4 or Nf3 gains time on the knight', moves: 'e4 e5 d4 Nc6 dxe5 Nxe5', check: { kind: 'playable', san: 'Nf3' } },
  { opening: 'Nimzowitsch Defense: Kennedy Variation', field: 'white', quote: '3.d5 Nce7 gains space', moves: 'e4 e5 d4 Nc6', check: { kind: 'good', san: 'd5' } },
  { opening: 'Nimzowitsch Defense: Kennedy Variation', field: 'white', quote: '3.Nf3 exd4 4.Nxd4 is only a level Scotch.', moves: 'e4 e5 d4 Nc6', check: { kind: 'dubious', san: 'Nf3' } },
  { opening: 'Nimzowitsch Defense: Kennedy Variation', field: 'white', quote: '3.Nf3 exd4 4.Nxd4 is only a level Scotch.', moves: 'e4 e5 d4 Nc6 Nf3 exd4 Nxd4', check: { kind: 'eval', band: 'level' } },
  { opening: 'Nimzowitsch Defense: Kennedy Variation', field: 'black', quote: 'After d5 …Nce7', moves: 'e4 e5 d4 Nc6 d5', check: { kind: 'good', san: 'Nce7' } },
  // "it can drop to g6" read as the retreat after 4.f4.
  { opening: 'Nimzowitsch Defense: Kennedy Variation', field: 'black', quote: 'keep the knight active (it can drop to g6)', moves: 'e4 e5 d4 Nc6 dxe5 Nxe5 f4', check: { kind: 'good', san: 'Ng6' } },

  // Added in the strategy check (#5): claims made by rewritten notes.
  { opening: 'Sicilian Defense: Bowdler Attack', field: 'black', quote: 'If White already has Nc3 in, prepare …d5', moves: 'e4 c5 Bc4 e6 Nc3', check: { kind: 'dubious', san: 'd5' } },
  { opening: 'French Defense: Advance Variation', field: 'black', quote: 'so …Nxd4 just drops a piece', moves: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4', check: { kind: 'blunder', san: 'Nxd4' } },
];
