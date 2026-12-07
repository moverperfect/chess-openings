import type { Strategy } from '../strategies';

export const STRATEGIES_E4E5: Record<string, Strategy> = {
  // ─────────────────────────────── 1.e4 and the 2nd-move families
  "King's Pawn Game": {
    idea: "1.e4 takes the centre and opens lines for the queen and the f1 bishop. Black's choice of reply decides the whole character of the game.",
    white: "Develop toward the centre: Nf3, a bishop, castle. If Black answers 1…e5, you can head for the Four Knights with Nf3 and Nc3.",
    black: "1…e5 claims an equal share of the centre and leads to open games; 1…c5, 1…e6 and 1…c6 are the main ways to avoid symmetry.",
  },
  "King's Knight Opening": {
    idea: "2.Nf3 develops with a threat: the knight attacks e5, so Black must defend it, counterattack e4, or gambit.",
    white: "Keep developing with threats: Nc3, Bb5, Bc4 or d4 depending on Black's reply. Most main lines start here.",
    black: "2…Nc6 is the natural defence of e5. 2…Nf6 (Petrov) counterattacks e4 and 2…d6 (Philidor) holds e5 with a pawn.",
  },
  "King's Knight Opening: Normal Variation": {
    idea: "2…Nc6 defends e5 and develops. White now chooses the opening: 3.Bb5 (Spanish), 3.Bc4 (Italian), 3.d4 (Scotch) or 3.Nc3 (Three/Four Knights).",
    white: "Pick your system: Nc3 for the Four Knights, Bb5 to hit e5's defender, Bc4 to aim at f7, or d4 to open the centre at once.",
    black: "Answer each with a principled move: …Nf6 against Nc3 and Bc4, …Nf6 or …a6 against Bb5, …exd4 against d4.",
  },
  "Petrov's Defense": {
    idea: "2…Nf6 counterattacks e4 instead of defending e5. It is solid and symmetrical, and Black aims to equalise without weaknesses.",
    white: "3.Nxe5 is the main line, but after 3…d6 the knight retreats and play is level. 3.Nc3 steers back to a Four Knights if Black plays …Nc6.",
    black: "Against 3.Nxe5 play 3…d6 first, then …Nxe4. 3…Nxe4 at once is riskier: 4.Qe2 forces …Qe7, as …Nf6?? loses the queen to Nc6+, and White keeps a small edge.",
  },
  "Petrov's Defense: Italian Variation": {
    idea: "3.Bc4 ignores the attack on e4 and develops toward f7, offering the e-pawn for quick development.",
    white: "If Black takes on e4, Nc3 gives you fast development and pressure on f7 for the pawn. If Black plays …Nc6, you are in a Two Knights.",
    black: "…Nxe4 is best: after Nc3 Nxc3 dxc3, hold e5 with …f6 and develop with …d6 and …Be7. 3…Nc6, a Two Knights, is a quieter, level alternative.",
  },
  "Petrov's Defense: Modern Attack": {
    idea: "3.d4 hits e5 and opens the centre at once, rather than taking on e5 with the knight.",
    white: "After 3…Nxe4, Bd3 and Nxe5, castle and undermine the e4 knight with c4, hitting its d5 support. After 3…exd4, e5 kicks the knight and Qxd4 regains the pawn.",
    black: "3…Nxe4 4.Bd3 d5 5.Nxe5 is the main line: …Bd6, …O-O and …Nd7 to swap off the e5 knight. The knight on e4 is strong while d5 holds it.",
  },
  "Petrov's Defense: Three Knights Game": {
    idea: "3.Nc3 guards e4 and invites Black back into a Four Knights with …Nc6. It avoids Petrov theory.",
    white: "After …Nc6 it is the Four Knights: play your usual fourth move. Against …Bc5 or …Bb4, take on e5, which nothing guards. Against …d6, d4 reaches the Philidor. 3.Nxe5 is a little stronger, but Nc3 keeps you on familiar ground.",
    black: "…Nc6 gives a Four Knights where your repertoire applies. …Bb4 keeps a Petrov flavour, eyeing the c3 knight that guards e4. …Bc5 is a mistake: Nxe5 takes a pawn, as nothing guards e5, and even when Black wins it back with 4…Bd4, …Bxc3 and …Nxe4, White keeps the bishop pair and a clear edge.",
  },
  "Petrov's Defense: Stafford Gambit Accepted": {
    idea: "3.Nxe5 Nc6 4.Nxc6 dxc6: Black gives the e5 pawn for quick development and tricks against f2, with …Bc5 and …Ng4 or …Qd4. It can also come from the Petrov Three Knights: 3.Nc3 Bc5 4.Nxe5 Nc6 5.Nxc6 dxc6.",
    white: "Develop with Nc3 or d3, and once …Bc5 is in, take away the tricks: h3 keeps the knight and bishop off g4, and Qf3 guards f2 against …Qd4. Then Be2 and O-O, and the extra pawn tells.",
    black: "Black's play has to come quickly: …Qd4 and …Ng4 against f2, and …h5 to back up …Ng4. Against careful defence, White is winning.",
  },
  "Philidor Defense": {
    idea: "2…d6 holds e5 with a pawn. It is solid but passive: the f8 bishop is shut in and Black has less space.",
    white: "Hit the centre with d4. After …exd4, take back with the knight; the simple plan is Nc3, Be2 and castling short. Against …Nf6, the simple setup is Nc3, Bc4 and O-O, with the bishop aimed at f7.",
    black: "Either give up the centre with …exd4 and develop with …Nf6 and …Be7, or hold e5 with …Nf6, …Nbd7, …Be7 and …c6. Guard f7 carefully.",
  },
  "Philidor Defense: Exchange Variation": {
    idea: "3…exd4 gives up the centre to free Black's pieces. White gets more space, and the d6 pawn becomes a fixed target.",
    white: "Take back with the knight, then Nc3, Be2 and castle short: the simple setup. Then f4 and Bf3 take space on the kingside. If Black plays …c5 before castling, Bb5+ hits back at once.",
    black: "Develop with …Nf6, …Be7 and …O-O, then …Re8 or …Nc6. Don't play …c5 before castling: it leaves d6 with no pawn to guard it.",
  },
  "Philidor Defense: Larsen Variation": {
    idea: "4…g6 puts the bishop on the long diagonal. With no bishop on e7, d6 has one guard fewer, but the g7 bishop wakes up if the centre opens.",
    white: "Develop with Nc3, Be3 and Qd2, which guard the d4 knight against the g7 bishop. Once Be3 and …Nf6 are in, Be2 is too slow.",
    black: "Develop with …Bg7, …Nf6 and …O-O, then hope the centre opens for the g7 bishop.",
  },
  "Philidor Defense: Albin-Blackburne Gambit": {
    idea: "After 3…Bg4 4.dxe5, Black plays …Nd7 and offers a pawn for quick development and a pin on the f3 knight.",
    white: "Take with exd6, and after …Bxd6 play Be2, so the f3 knight is no longer pinned to your queen. White is clearly better: a pawn up, with only Black's active pieces to watch.",
    black: "After exd6 Bxd6, develop fast with …Qf6 or …Ngf6. The pawn is gone, so activity is all Black has.",
  },
  "Philidor Defense: Nimzowitsch Variation": {
    idea: "3…Nf6 hits e4 instead of taking on d4. Black wants …Nbd7 and …Be7, keeping a pawn on e5.",
    white: "Nc3 guards e4 and keeps things simple: …Nbd7 leads to the Lion, and …exd4 Nxd4 to the Exchange Variation. 4.dxe5 Nxe4 is the sharper try.",
    black: "Against Nc3, …Nbd7 is the main move, and …exd4 is fine too. Against 4.dxe5, take with …Nxe4, and meet Qd5 with …Nc5.",
  },
  "Philidor Defense: Lion Variation": {
    idea: "Black keeps a pawn on e5 with …Nf6, …Nbd7, …Be7 and …c6. It is solid but cramped, and f7 needs care early on.",
    white: "The simple setup is Bc4, O-O and Re1, then a4 to stop …b5. Against a slow move such as …c6, dxe5 wins a pawn: after …Nxe5 Nxe5 dxe5, Bxf7+ works because …Kxf7 would drop the queen, and after …dxe5, Ng5 hits f7 twice.",
    black: "Play …Be7 at once, then castle and …c6. Taking on d4 gives up the centre but frees the knights.",
  },
  "Philidor Defense: Hanham Variation": {
    idea: "3…Nd7 holds e5 with the queen's knight and keeps …c6 and …Ngf6 for later. It is solid, but the d7 knight blocks the c8 bishop.",
    white: "The simple Nc3 and Bc4 lead to the Lion setup. 4.Bc4 sets more traps on f7: after …Be7?, dxe5, then Qd5 or Qh5 hits f7.",
    black: "Against 4.Nc3, …Ngf6 or …c6. Against 4.Bc4, play …c6 or …exd4: …Be7? and …Ngf6? lose material.",
  },
  "Philidor Defense: Hanham Variation, Schlechter Variation": {
    idea: "White develops with Bc4 and Nc3 against Black's …Nd7 and …c6, aiming at f7 and keeping e4 well guarded.",
    white: "Castle, then a4 and h3. If Black plays …Ngf6 before …Be7, dxe5 wins a pawn: after …Nxe5 Nxe5 dxe5, Bxf7+ works, and after …dxe5, Ng5 hits f7 twice.",
    black: "Play …Be7 first, then …Ngf6 and …O-O. That is the Lion setup, reached safely.",
  },
  "Philidor Defense: Philidor Countergambit": {
    idea: "3…f5 hits e4 at once. It opens Black's own king, and against accurate play it is unsound.",
    white: "4.Bc4 is the strongest reply, aiming down the open diagonal at g8. After …fxe4, take with Nxe5, and Qh5+ is coming. 5.Ng5? is a common mistake that lets …d5 hit the bishop.",
    black: "If you play it, meet 4.Bc4 with …Nc6, not …fxe4. After …fxe4 Nxe5, never take the knight: …dxe5? Qh5+ wins.",
  },
  "Philidor Defense: Lopez Countergambit": {
    idea: "3…f5 hits e4 while White's bishop is already on c4, aimed at g8 down the diagonal that …f5 has just opened. After 4.d4 it is the same position as the Philidor Countergambit's 3.d4 f5 4.Bc4.",
    white: "4.d4 is the strongest, and White is winning; it is the line your repertoire plays against 3.d4 f5. 4.d3 is safe but gives away about half the edge. After 4.exf5 Bxf5, castle quickly: 5.d3? gives Black time to catch up.",
    black: "Against 4.d4, …Nc6 is the only decent reply: 4…fxe4? 5.Nxe5 d5 6.Qh5+ g6 7.Nxg6 wins for White. Against 4.d3, develop with …Nf6 and …c6 or …Nc6; 4…f4?! gives up the fight for the centre.",
  },
  "Elephant Gambit": {
    idea: "2…d5 hits back in the centre at once, leaving e5 hanging. It is a dubious gambit: White has two good ways to win a pawn.",
    white: "3.exd5 is cleanest: against …e4, Qe2 pins the pawn and d3 breaks it up; against …Bd6, d4 hits e5. 3.Nxe5 is also playable.",
    black: "If you play it, rely on fast development: …Bd6, …Nf6 and …O-O, and hope White grabs too much. Objectively 2…Nc6 is better.",
  },
  "Elephant Gambit: Paulsen Countergambit": {
    idea: "3…e4 pushes past the knight instead of taking back on d5, hoping to win the d5 pawn back later with a lead in development.",
    white: "4.Qe2 pins the e4 pawn, so it can't take the knight. Then d3 hits the pawn again, and after …Qxd5, Nbd2 and dxe4 win it. Don't retreat the knight to d4 or e5: …Qxd5 gives Black an easy game.",
    black: "4…Nf6 guards the pawn. After 5.d3, take back on d5 with the queen: …Bb4+ runs into c3, which gains more time. White wins the e4 pawn back sooner or later and keeps a clear edge.",
  },
  "King's Pawn Game: Busch-Gass Gambit": {
    idea: "2…Bc5 develops the bishop but leaves e5 undefended, offering a pawn. It is unsound.",
    white: "Take it: 3.Nxe5. Against …Qh4, …Qe7 or …Nf6, d4 gains time on the c5 bishop; against …d6 or …Nc6, which hit the knight, drop it back to f3 first. Watch f2: Black's only play is …Qh4 hitting f2 and e4, and …Bxf2+ tricks.",
    black: "After 3.Nxe5 you are a pawn down and White is much better. Don't lash out with …Qh4?: d4 hits the bishop and the attack fizzles. Develop with …Nc6 or …d6. 2…Nc6 is the sound move.",
  },
  "King's Pawn Game: McConnell Defense": {
    idea: "2…Qf6 guards e5 with the queen. It takes f6 from Black's own knight, and the queen soon becomes a target.",
    white: "Develop with 3.Nc3, which threatens Nd5. After …c6, open the centre with d4, and after …exd4 hit the queen with Bg5 before you take back. If the queen goes to g6, recapture on d4 with the queen, not the knight: Nxd4?? drops the g5 bishop to …Qxg5.",
    black: "…Nc6 is the best try; the popular …c6 loses time, and d4 at once opens the centre against Black's queen. After 3.Nc3, White is clearly better.",
  },
  "Latvian Gambit": {
    idea: "2…f5 hits e4 at once, like a King's Gambit for Black, but a move down. It opens the e8–h5 diagonal to Black's own king, and it is unsound.",
    white: "Take e5 with 3.Nxe5, and Qh5+ is in the air. After …Qf6, guard the knight with d4; when …d6 kicks it, retreat to c4, not f3. After …Nf6, Bc4 aims at f7 and g8.",
    black: "If you play it, the main line is 3…Qf6 4.d4 d6 5.Nc4 fxe4 6.Nc3, and Black's king stays exposed. Objectively 2…Nc6 is much better.",
  },
  "Latvian Gambit Accepted": {
    idea: "White takes a gambit pawn. Lichess uses this name for 3.exf5 and for the lines after 3.Nxe5 Qf6. After 3.exf5, Black kicks the knight with …e4.",
    white: "Prefer 3.Nxe5: after …Qf6 4.d4 d6, retreat the knight to c4. After 3.exf5 e4, centralise it with Nd4.",
    black: "Against 3.exf5, kick the knight with …e4, then …Qf6 and …Qxf5 win the pawn back. Against 3.Nxe5, …Qf6 is the main move.",
  },
  "Latvian Gambit Accepted: Main Line": {
    idea: "3…Qf6 hits the e5 knight; 4.d4 guards it with a pawn and takes the centre.",
    white: "When …d6 kicks the knight, go back to c4: there it eyes d6 and e3, and …fxe4 can't hit it. After …fxe4, Nc3 attacks the pawn.",
    black: "4…d6 is nearly always played. After 5.Nc4 fxe4 6.Nc3, White is much better.",
  },
  "Latvian Gambit Accepted: Bilguer Variation": {
    idea: "5.Nc4 retreats the knight to a square where …fxe4 can't hit it, eyeing d6 and e3.",
    white: "After …fxe4, Nc3 hits the pawn, then Ne3 adds pressure while Black's king is still in the middle.",
    black: "5…fxe4 6.Nc3 Qg6 is the main line, hitting g2. Material is level, but Black's king has no safe home, and White is much better.",
  },
  "King's Pawn Game: Maróczy Defense": {
    idea: "2.d4 d6 defends e5 with a pawn, Philidor-style, before White has played Nf3.",
    white: "dxe5 dxe5 Qxd8+ Kxd8 trades queens and costs Black castling rights. Or play Nf3 and Nc3 for a Philidor with an extra choice.",
    black: "After the queen trade the king is safe enough: hold e5 with …Bd6 or …f6, and develop with …Be6 and …Nd7. Or answer Nf3 with …Nf6 and …Nbd7.",
  },
  "King's Pawn Game: Wayward Queen Attack": {
    idea: "2.Qh5 brings the queen out at once to hit e5 and, after Bc4, f7. It sets traps, but the queen can be chased and White loses time.",
    white: "Play Bc4 next to threaten Qxf7 mate. When Black blocks with …g6, drop back to f3 to keep hitting f7, then develop the g1 knight to e2.",
    black: "Guard e5 with 2…Nc6. Answer Bc4 with …g6 and Qf3 with …Nf6, then …Bg7 and castle. Never play …Nf6 while the queen is on h5 and the bishop on c4: Qxf7 is mate.",
  },
  "King's Pawn Game: Napoleon Attack": {
    idea: "2.Qf3 guards e4 and eyes f7, hoping for Bc4 and Qxf7 mate. The queen also takes the f3 square from the g1 knight.",
    white: "Bc4 next lines up on f7. Then develop the g1 knight to e2, where it covers d4.",
    black: "2…Nf6 blocks the queen's path to f7 and develops, and …Nc6 follows. If White leaves d4 unguarded with d3 or Nc3, …Nd4 hits the queen and threatens …Nxc2+.",
  },
  "King's Pawn Game: Leonardis Variation": {
    idea: "2.d3 guards e4 with a pawn and keeps White's options open. It is solid but passive: the d3 pawn blocks the f1 bishop's diagonal.",
    white: "Develop with Nf3 and Be2 and castle, or play f4 for a King's Gambit set-up with e4 already guarded.",
    black: "Develop with …Nf6 and …Nc6, then take the centre with …d5. Against f4, take with …exf4 and follow up with …d5.",
  },
  "King's Pawn Game: MacLeod Attack": {
    idea: "2.c3 prepares d4 without developing a piece. It also takes c3 from the b1 knight, so nothing guards e4.",
    white: "Against …Nf6, play Nf3 (a Ponziani if Black answers …Nc6) or d3 to guard e4.",
    black: "2…d5 is the most direct reply. 2…Nf6, hitting e4, is also fine, and 3.Nf3 Nc6 turns it into a Ponziani. Against 3.d4, take on e4 and hold the knight with …d5.",
  },

  // ─────────────────────────────── Centre Game
  "Center Game": {
    idea: "2.d4 opens the centre at once. After 2…exd4 White must either recapture with the queen early or gambit a pawn.",
    white: "3.Qxd4 is the Centre Game proper; 3.c3 turns it into the Danish Gambit. Either way you want fast development and pressure on the e-file.",
    black: "Take: 2…exd4. Then develop with tempo on White's queen (…Nc6) and get your king castled before the centre opens.",
  },
  "Center Game Accepted": {
    idea: "After 2…exd4 White chooses: win the pawn back at once with 3.Qxd4, offer another with 3.c3 (the Danish Gambit), or develop with 3.Nf3 or 3.Bc4 and take back on d4 later.",
    white: "3.Qxd4 is the most direct, but …Nc6 gains a tempo on the queen. 3.c3 and 3.Bc4 give up material for fast development.",
    black: "Against 3.Qxd4, …Nc6; against 3.c3, take with …dxc3; against 3.Nf3, …Bc5 guards d4; against 3.Bc4, …Nf6 hits e4.",
  },
  "Center Game: Normal Variation": {
    idea: "3…Nc6 hits the queen at once, so White has to spend another move on it. 4.Qe3 is the main retreat; Qa4, Qd1, Qc4 and Qd3 are the alternatives.",
    white: "4.Qe3 keeps the queen active and guards e4; then Nc3, Bd2 and O-O-O. Avoid 4.Qc3??: …Bb4 pins the queen to the king.",
    black: "Develop with …Nf6 and …Bb4 or …Bc5, castle, and put a rook on e8 to hit e4. White has lost time with the queen.",
  },
  "Center Game: Paulsen Attack Variation": {
    idea: "4.Qe3 is the main line: the queen guards e4 and stays out of reach of Black's knights. White usually follows with Nc3, Bd2 and O-O-O.",
    white: "Develop with Nc3 and Bd2, castle long, then bring the f1 bishop to c4. After 4…Nf6, 5.e5?! lets …Ng4 hit the queen and the e5 pawn.",
    black: "4…Nf6 is the main move. Against Nc3, pin with …Bb4, castle and play …Re8; against e5, …Ng4.",
  },
  "Center Game: Berger Variation": {
    idea: "4…Nf6 develops and hits e4. White guards the pawn with Nc3, prepares to castle with Bd2, or pushes e5.",
    white: "Nc3 is the main move, then Bd2 and O-O-O; Bd2 first is also good. 5.e5?! Ng4 gains time on the queen.",
    black: "Against Nc3, …Bb4 pins the knight that guards e4; castle and add …Re8, and if the queen then goes to g3, …Nxe4 wins a pawn. Against Bd2, …Be7 and …d5.",
  },
  "Center Game: Hall Variation": {
    idea: "4.Qc4 aims the queen at f7, but on c4 it can be hit by …d5 later.",
    white: "Develop with Nc3 and Ne2, then castle. Keep an eye on …d5, which opens the centre with a gain of time.",
    black: "Play …Nf6, then …Bb4 against Nc3 or …d5 against Nf3. Against Bg5, ask the bishop with …h6.",
  },
  "Center Game: Kieseritzky Variation": {
    idea: "3.Nf3 develops first and takes back on d4 with the knight later. If Black answers …Nc6, it is a Scotch Game.",
    white: "Against …Bc5, take back with Nxd4, develop with Bc4, or offer another pawn with c3.",
    black: "3…Bc5 guards d4 and keeps the game simple; after Nxd4, …Nf6 and castle, but meet e5 with …Qe7, which pins the pawn. 3…Nf6?! 4.e5 kicks the knight with a better game for White.",
  },
  "Center Game: Lanc-Arnold Gambit": {
    idea: "4.c3 offers a second pawn, Danish style, for quick development.",
    white: "After …dxc3, take back with Nxc3 or play Bc4 at once, then castle and aim at f7.",
    black: "Take with …dxc3, then …d6, …Nf6 and castle. If White pushes e5, …dxe5 and the queens come off.",
  },
  "Center Game: Lanc-Arnold Gambit, Schippler Gambit": {
    idea: "5.Bc4 leaves the c3 pawn where it is and aims at f7 at once.",
    white: "Castle or take back with Nxc3, and use the lead in development. Qb3 develops the queen while the bishop keeps up the pressure on f7.",
    black: "…d6 and …Nf6, then castle. Against Qb3, …Qd7 guards f7.",
  },
  "Center Game: von der Lasa Gambit": {
    idea: "3.Bc4 develops towards f7 and leaves d4 for later. After 3…Nf6 4.Nf3 it is the Urusov Gambit.",
    white: "After …Nf6, Nf3 is best, leaving e4 to its fate; 4.e5 is met by …d5.",
    black: "…Nf6 hits e4. Against Nf3, take it with …Nxe4; against e5, hit the bishop with …d5.",
  },
  "Center Game: Halasz-McDonnell Gambit": {
    idea: "3.f4 supports e5 and leaves the d4 pawn for later, but it loosens White's kingside.",
    white: "Nf3 next, to win the d4 pawn back.",
    black: "Guard the pawn with …Nc6, then hit e4 with …d5. If White pushes e5, …Bc5 guards d4.",
  },

  // ─────────────────────────────── Danish Gambit
  "Danish Gambit": {
    idea: "3.c3 offers a second pawn for a big lead in development. If Black takes on c3 and b2, White's bishops on c4 and b2 rake the kingside.",
    white: "After …dxc3, 4.Nxc3 is the safest; 4.Bc4 offers the b2 pawn as well.",
    black: "Take with …dxc3. Against 4.Bc4, take on b2 as well and give one pawn back with …d5.",
  },
  "Danish Gambit Accepted": {
    idea: "Black has taken one pawn. White chooses between 4.Bc4, offering b2 too, and the quieter 4.Nxc3.",
    white: "4.Nxc3 keeps it simple, with Bc4 and Nf3 to follow. 4.Bc4 cxb2 5.Bxb2 gives two pawns for two bishops aimed at the kingside.",
    black: "After 4.Nxc3, develop with …Nc6, …d6 and …Nf6. After 4.Bc4, take on b2 and play …d5 next move.",
  },
  "Danish Gambit Declined: Sörensen Defense": {
    idea: "3…d5 declines the Danish: Black hits e4 at once instead of taking a second pawn.",
    white: "4.exd5 Qxd5 5.cxd4 wins the pawn back, and the game is level.",
    black: "After 4.exd5, take back with the queen, then develop with …Nc6, …Bb4+ and …Nf6. It is a solid way to avoid the gambit.",
  },
  "Danish Gambit Accepted: Schlechter Defense": {
    idea: "5…d5 gives a pawn back to blunt the c4 bishop and open lines for Black's pieces.",
    white: "6.Bxd5 Nf6 7.Bxf7+ Kxf7 8.Qxd8 Bb4+ 9.Qd2 Bxd2+ 10.Nxd2 leads to a level endgame; 9.Qd2 is forced, as anything else loses a piece. 6.exd5?! keeps more pieces on but gives Black the easier game.",
    black: "After 6.Bxd5, …Nf6 hits the bishop; never …c6?? when Bxf7+ and Qxd8 win your queen. Against 7.Nc3, take the bishop with …Nxd5; against 7.Bxf6, …Qxf6 hits the a1 rook.",
  },

  // ─────────────────────────────── Bishop's Opening
  "Bishop's Opening": {
    idea: "2.Bc4 aims at f7 before committing the knights. It often transposes to an Italian or a Vienna.",
    white: "Play d3, Nf3, c3 and O-O for a slow Italian-style game, or Nc3 and f4 for something sharper. Keep e4 guarded.",
    black: "2…Nf6 hits e4 at once, and 2…Nc6 heads for the Italian after Nf3: both are sound. Against an early Qh5 or Qf3, guard f7 first. When White plays slowly with c3 and d3, …d5 takes the centre.",
  },
  "Bishop's Opening: Berlin Defense": {
    idea: "2…Nf6 counterattacks e4 at once, asking White how to defend it.",
    white: "3.d3 is solid and leads to a quiet Italian-type game. 3.d4 exd4 4.Nf3 is the Urusov Gambit; 3.Nc3 heads into the Vienna.",
    black: "Against 3.d3, …c6 and …d5 build a strong centre. Against 3.d4, take on d4 and develop; …Nc6 and …Bc5 lead back to an Italian.",
  },
  "Bishop's Opening: Ponziani Gambit": {
    idea: "3.d4 offers the d-pawn to open lines for White's pieces. After 3…exd4 4.Nf3 it is the Urusov Gambit; 4.e5 hits the f6 knight at once.",
    white: "4.Nf3 is the best follow-up: you win the pawn back or get a lead in development. 4.e5?! d5! hits the bishop and frees Black's game.",
    black: "Take with 3…exd4: after 4.Nf3, …Bb4+, …Nc6 and …Nxe4 are all good. 3…Nxe4? 4.dxe5 leaves White clearly better, and so does 3…d6?: after 4.dxe5 dxe5 5.Bxf7+ Kxf7 6.Qxd8 Bb4+ 7.Qd2 Bxd2+ 8.Nxd2, White is a pawn up and Black's king can no longer castle. Your repertoire avoids all this with 2…Nc6.",
  },
  "Bishop's Opening: Urusov Gambit": {
    idea: "White gives up e4 for fast development: after …Nxe4, Qxd4 wins one pawn back and hits the knight.",
    white: "After …Nxe4, Qxd4, then Nc3, Bg5 and O-O-O, with pressure down the e-file.",
    black: "Take with …Nxe4 and drop the knight back to f6 after Qxd4. Against Nc3, play …Be7, castle, then …c6 and …d5. Or …Nc6 to hit the queen if White plays Bg5, then …d5.",
  },
  "Bishop's Opening: Urusov Gambit, Keidansky Gambit": {
    idea: "5.Qxd4 wins back a pawn and hits the e4 knight.",
    white: "Develop fast with Nc3, Bg5 and O-O-O, aiming at f7 and down the e-file.",
    black: "5…Nf6 is the safe retreat. 5…Nd6? 6.O-O leaves you no good way to finish developing: …Be7 drops g7 to Qxg7, and most other moves let Re1+ in.",
  },
  "Bishop's Opening: Boi Variation": {
    idea: "2…Bc5 mirrors White's bishop, so both sides aim at f7 and f2.",
    white: "c3 and d4 build a centre with gain of time on the c5 bishop, or Nf3 transposes to an Italian. Qh5 hits e5 and f7 at once.",
    black: "Develop with …Nf6, …Nc6 and …d6. Against an early Qh5, …Qe7 covers both e5 and f7.",
  },
  "Bishop's Opening: Philidor Counterattack": {
    idea: "2…c6 prepares …d5, hitting the c4 bishop and taking the centre.",
    white: "3.d4 is the sharp answer: after …d5 exd5 cxd5 Bb5+, Black can be left with an isolated d-pawn. Nf3 and d4 is also good.",
    black: "Play …d5 as soon as possible: …Nf6 first lets White win e5 or take over the centre. Once …d5 is in, you have a free game and the c4 bishop is blunted.",
  },
  "Bishop's Opening: Vienna Hybrid": {
    idea: "White has a bishop on c4, a knight on c3 and a pawn on d3. With e4 firmly guarded, the fork trick is off and both sides develop quietly.",
    white: "Develop with Nf3, f4 or Bg5. Don't play Nge2 while Black's bishop is on c5: …Ng4 hits f2 twice.",
    black: "Play …Bc5, then …d6 and castle. Against Bg5, ask with …h6, and if Nd5 piles onto the pinned knight, break the pin with …g5 before castling. Against f4, …d6 holds e5, and your bishop stops White castling short. Against Nge2, …Ng4! attacks f2.",
  },

  // ─────────────────────────────── Vienna
  "Vienna Game": {
    idea: "2.Nc3 guards e4 and prepares f4, a King's Gambit with the knight already out. Bc4 and g3 are quieter options.",
    white: "f4 is the main attacking idea, opening the f-file. Bc4 aims at f7. g3 and Bg2 give a slow, positional game.",
    black: "…Nf6 and …d5 is the key freeing plan. Against f4, …d5 hits e4 at once.",
  },
  "Vienna Game: Anderssen Defense": {
    idea: "2…Bc5 develops the bishop toward f2 before the knights come out.",
    white: "Nf3 is natural, and if …Nc6 it is a Three Knights where the fork trick Nxe5 and d4 works. Bc4 is the sharper choice.",
    black: "Develop with …Nf6, …Nc6 and …d6. Don't allow the fork trick: if White plays Nf3, cover e5 with …d6 before …Nc6.",
  },
  "Vienna Game: Falkbeer Variation": {
    idea: "2…Nf6 is the main Vienna, hitting e4 and preparing …d5.",
    white: "3.f4 is the Vienna Gambit; 3.Bc4 aims at f7 and invites …Nxe4 tactics; 3.g3 and Bg2 is positional; 3.Nf3 is a Petrov Three Knights.",
    black: "Against 3.f4, …d5! is the antidote: after fxe5 Nxe4 the knight is strong. Against 3.Bc4, …Nc6 is solid; 3…Nxe4 4.Qh5 leads to wild play.",
  },
  "Vienna Game: Max Lange Defense": {
    idea: "2…Nc6 is a flexible reply that keeps …Nf6 and …Bc5 in reserve.",
    white: "f4 gives a sharp King's Gambit-style game; Bc4 aims at f7; Nf3 transposes to the Three Knights.",
    black: "Develop with …Nf6 or …Bc5. Against f4, taking with …exf4 leads to sharp gambits, so know a line before you go in.",
  },
  "Vienna Game: Stanley Variation": {
    idea: "3.Bc4 aims at f7 and leaves e4 guarded only by the c3 knight, which invites …Nxe4 tactics.",
    white: "Play d3 to guard e4, or Nf3 for a Four Knights. If Black takes on e4, the Frankenstein-Dracula Variation, Qh5 leads to sharp play.",
    black: "3…Nc6 is solid and keeps the fork trick ready: if Nf3, …Nxe4 and …d5. 3…Bc5 is also good, and 3…Nxe4 leads to wild play.",
  },
  "Vienna Game: Stanley Variation, Three Knights Variation": {
    idea: "With 3…Nc6, Black develops and waits. If White plays Nf3, it is the Four Knights' Italian Variation, where the fork trick works.",
    white: "4.d3 guards e4 and keeps the game quiet; then Nf3, f4 or Bg5. 4.Nf3 allows …Nxe4 and …d5.",
    black: "Against 4.d3, play …Bc5, or …Na5 to swap off the c4 bishop. Against 4.Nf3, take on e4: …d5 next wins the piece back.",
  },
  "Vienna Game: Mieses Variation": {
    idea: "3.g3 prepares Bg2: a slow fianchetto, with d3 and f4 to follow.",
    white: "Play Bg2, then d3 or Nge2, and castle.",
    black: "Develop with …Bc5, then castle or play …Nc6. …d5 at once is also playable.",
  },
  "Vienna Game: Vienna Gambit": {
    idea: "3.f4 is a King's Gambit with the b1 knight already guarding e4. White wants to open the f-file and push e5.",
    white: "Against …exf4, e5 drives the knight back. Against …d5, take on e5, then play Qf3 to hit the e4 knight, or Nf3.",
    black: "3…d5 is the answer: it hits e4, and after fxe5 Nxe4 your knight is strong. Taking with …exf4 lets e5 kick your knight back.",
  },
  "Vienna Game: Vienna Gambit, Main Line": {
    idea: "After 3…d5, Black hits back in the centre. White usually takes on e5, and Black's knight lands on e4.",
    white: "Take on e5, then develop with Nf3 or hit the e4 knight with Qf3.",
    black: "After fxe5, take on e4 with the knight. Meet Qf3 with …Nc6 or …f5, and Nf3 with …Be7 or …Bc5. If White swaps on e4, …dxe4 leaves you slightly better.",
  },
  "Vienna Game: Vienna Gambit, Paulsen Attack": {
    idea: "5.Qf3 hits the e4 knight and lines up on f7. White hopes the knight runs out of good squares.",
    white: "Against …Nc6, Bb5 pins the knight; against …f5, d3 kicks the e4 knight.",
    black: "Develop with 5…Nc6, hitting e5, or prop up the knight with 5…f5. After 5…Nc6 6.Bb5, swap on c3 and check on h4 and e4 to trade queens. If 6.Nxe4, …Nd4! hits the queen before you take back.",
  },
  "Vienna Game: Vienna Gambit, Breyer Variation": {
    idea: "5.Nf3 Be7 is the quiet main line: Black develops and castles before deciding how to attack White's e5 pawn.",
    white: "Build a centre with d4 and Bd3, then castle. Qe2, hitting the e4 knight, is an alternative.",
    black: "Castle, then hit back with …f5, or with …Nxc3 and …c5 against d4.",
  },
  "Vienna Game: Vienna Gambit, Modern Variation": {
    idea: "5.d3 kicks the e4 knight with a pawn at once. It costs White time, and the knight can swap itself off on c3.",
    white: "After …Nxc3 bxc3, meet …d4 with c4, then develop and castle.",
    black: "Swap on c3 first, then …d4 cramps White and hits the c3 pawn. You are slightly better.",
  },

  // ─────────────────────────────── King's Gambit
  "King's Gambit": {
    idea: "2.f4 offers a pawn to deflect e5, open the f-file and build a big centre with d4.",
    white: "Nf3 stops …Qh4+, then Bc4, d4 and O-O to attack along the f-file. Once f2 has moved, …Qh4+ is a recurring danger.",
    black: "Accepting with …exf4 is objectively best: develop fast. Declining with …Bc5 or …d5 gives a level game. Hitting back in the centre with …d5 is the key idea in most lines.",
  },
  "King's Gambit Accepted": {
    idea: "2…exf4 takes the pawn. White gets the centre and the f-file; Black must decide whether to hold f4 or give it back.",
    white: "Nf3 (or Bc4), then d4, and win the pawn back with Bxf4 once nothing guards it. Aim everything at f7.",
    black: "Develop with …Nf6, which hits e4 against both 3.Nf3 and 3.Bc4. Against 3.Nf3, meet e5 with …Nh5 and …d5; against 3.Bc4, meet e5 with …d5 first, since …Nh5?? drops the knight to Qxh5. Or, against 3.Nf3, hold f4 with …g5, which is sharper.",
  },
  "King's Gambit Accepted: King's Knight's Gambit": {
    idea: "3.Nf3 is the main line: the knight covers h4, so …Qh4+ is off, and White gets ready for d4 and Bxf4.",
    white: "Against …Nf6, Nc3 guards e4, or e5 kicks the knight to h5.",
    black: "3…Nf6, the Schallopp Defence, develops and hits e4. 3…g5 holds the pawn but leads to much sharper play.",
  },
  "King's Gambit Accepted: Schallopp Defense": {
    idea: "3…Nf6 hits e4 at once instead of holding on to f4. White has to guard e4 or push it to e5.",
    white: "Nc3 guards e4; e5 kicks the knight to h5, where it still guards f4. Then d4, but don't take on f4 with the bishop while the h5 knight guards it: …Nxf4 wins a piece.",
    black: "After e5, …Nh5, then …d5 against d4 or Bc4, and …g5 against Be2. After Nc3, …d5 at once. Against 4.Bc4, take on e4; after O-O, …d5 hits the bishop. Don't retreat to d5 or g4 after e5: on h5 the knight guards f4.",
  },
  "King's Gambit Accepted: Bishop's Gambit": {
    idea: "3.Bc4 develops towards f7 before the knight, so …Qh4+ is possible, and White's king would have to go to f1.",
    white: "After …Nf6, Nc3 guards e4. After …Qh4+, Kf1 is the right reply.",
    black: "3…Nf6 hits e4 and keeps the game simple; 3…Nc6 and 3…Qh4+ are sharper alternatives.",
  },
  "King's Gambit Accepted: Bishop's Gambit, Cozio Defense": {
    idea: "3…Nf6 attacks e4. White guards it with Nc3, or pushes e5 and lets the knight move.",
    white: "4.Nc3 is the main move. 4.e5? lets …d5 hit the bishop, and 4.Nf3 transposes to 3.Nf3 Nf6 4.Bc4.",
    black: "Against Nc3, …c6 and …d5. Against e5, hit back with …d5 at once; against d3, …d5 or …Bb4+.",
  },
  "King's Gambit Accepted: Bishop's Gambit, Bogoljubow Variation": {
    idea: "4.Nc3 guards e4 and keeps the bishop's pressure on f7. Black prepares …d5.",
    white: "After …c6, d4 builds a centre and gets ready for Bxf4; Bb3 is also good.",
    black: "4…c6, the Bogoljubow Defence, prepares …d5, which hits the bishop and e4. 4…Nc6 and 4…d5 are also fine.",
  },
  "King's Gambit Accepted: Bishop's Gambit, Bogoljubow Defense": {
    idea: "4…c6 prepares …d5. Once it comes, the c4 bishop has to move and Black's pieces are free.",
    white: "5.d4 d5 6.exd5 cxd5 7.Bb5+ Nc6 8.Bxf4 wins the pawn back.",
    black: "Meet the main 5th moves, d4, e5, Nf3 and Bb3, with …d5. After exd5, take back with the c-pawn.",
  },
  "King's Gambit Accepted: Breyer Gambit": {
    idea: "3.Qf3 attacks the f4 pawn at once, but the queen comes out early.",
    white: "After …Nc6, Qxf4 wins the pawn back; c3, the most common move, lets …Qh4+ in.",
    black: "3…Nc6 develops and eyes d4, where the knight would hit the queen. If c3 takes d4 away, check on h4.",
  },
  "King's Gambit Accepted: Mason-Keres Gambit": {
    idea: "3.Nc3 guards e4 but leaves h4 open, so …Qh4+ is possible.",
    white: "After …Qh4+, Ke2 is the only good move: g3? fxg3 costs material. Then, against …d5, Nxd5 is the main reply.",
    black: "Check at once with 3…Qh4+. After Ke2, …d5 hits e4; against Nxd5, …Bg4+ and …Nc6, and against Nf3, step back with …Qe7.",
  },
  "King's Gambit Accepted: Villemson Gambit": {
    idea: "3.d4 takes the centre but leaves h4 uncovered: …Qh4+ forces White's king to move.",
    white: "After …Qh4+, Ke2 is the only good move: g3? fxg3 costs material, and Kd2 lets the queen in on f2.",
    black: "Check at once with 3…Qh4+. After Ke2, …d5 hits e4, and …Bg4 pins a knight on f3 to the king.",
  },
  "King's Gambit Declined": {
    idea: "Black refuses the f4 pawn and develops instead, avoiding the sharpest lines.",
    white: "Develop with Nf3, Nc3 and Bc4, and keep the threat of fxe5. Castle once your king is covered.",
    black: "Develop with …Bc5 (stopping White castling), …d5, …Nf6 or …Nc6. Take on f4 later only when it suits you.",
  },
  "King's Gambit Declined: Classical Variation": {
    idea: "2…Bc5 controls g1, so White can't castle easily. A famous trap: 3.fxe5?? Qh4+ and …Qxe4+ forks king and rook.",
    white: "Play Nf3 first, then c3 and d4 to kick the bishop, or Nc3 and Bc4. Only take on e5 when …Qh4+ is no longer possible.",
    black: "Develop with …d6, …Nf6 and …Nc6, keeping the bishop on the a7–g1 diagonal. …exf4 at a good moment opens lines toward White's king.",
  },
  "King's Gambit Declined: Falkbeer Countergambit": {
    idea: "2…d5 strikes back in the centre. After 3.exd5, 3…exf4 is the modern choice; the old push …e4?!, to cramp White, is less accurate.",
    white: "After 3.exd5 e4, d3 breaks up the e4 wedge, then Nf3 and dxe4. Keep the d5 pawn if it is safe, but don't fall behind in development.",
    black: "3…exf4 is simplest: develop with …Nf6 and win the d5 pawn back. After …e4, play …Nf6 and regain d5 later. …Bc5 aims at g1 and makes White's king uncomfortable.",
  },
  "King's Gambit Declined: Petrov's Defense": {
    idea: "2…Nf6 counterattacks e4 instead of taking on f4.",
    white: "3.fxe5 Nxe4 4.Nf3 is the main line: develop and kick the e4 knight with d3. Watch out for …Qh4+ while your kingside is loose.",
    black: "After fxe5 Nxe4, your knight is active and White's king is airy. Develop fast with …Be7 or …Bc5 and …d6 to open lines.",
  },
  "King's Gambit Declined: Queen's Knight Defense": {
    idea: "2…Nc6 develops and waits, asking White to commit before Black decides about f4.",
    white: "Nf3 and Bc4 (or Nc3), then d4 or O-O with the f-file in mind. Don't play an early fxe5: …Qh4+ g3 Qxe4+ forks the king and the h1 rook.",
    black: "Take on f4 once White has committed, or develop with …Nf6 and …Bc5. If White plays an early fxe5, don't recapture: …Qh4+ and …Qxe4+ win the h1 rook.",
  },

  // ─────────────────────────────── Scotch, Ponziani
  "Scotch Game": {
    idea: "3.d4 opens the centre at once. After 3…exd4 4.Nxd4, White has a central knight and free development.",
    white: "Develop fast with Nc3, Be3 and Bc4 or Bd3. Against 4…Nf6, Nxc6 bxc6 e5 (the Mieses) is the main line.",
    black: "Hit the d4 knight with …Bc5 or e4 with …Nf6. Black's freeing move is …d5 once the pieces are out.",
  },
  "Scotch Game: Schmidt Variation": {
    idea: "4…Nf6 develops and hits e4, which nothing guards. White usually swaps knights, guards the pawn with Nc3 or pins the knight with Bg5.",
    white: "5.Nxc6 bxc6 6.e5, the Mieses, gains space and kicks the knight; 6.Bd3 is quieter. 5.Nc3 guards e4 and leads into the Scotch Four Knights.",
    black: "Against 5.Nxc6, take back with the b-pawn. Against 5.Nc3, pin with …Bb4. Against 5.Bg5, ask the bishop with …h6: after Bh4, …g5 and …Nxe4 win a pawn.",
  },
  "Scotch Game: Mieses Variation": {
    idea: "6.e5 kicks the f6 knight before Black can play …d5. White gains space; Black gets quick piece play against the e5 pawn.",
    white: "After 6…Qe7, defend e5 with 7.Qe2, then kick the knight from d5 with c4. Later b3 and Bb2 add a defender to e5, and g3 gets the f1 bishop out.",
    black: "6…Qe7 pins the e5 pawn to White's king. After 7.Qe2 Nd5 8.c4, …Ba6 pins c4 to the queen; then …g6 and …Bg7 hit e5. If White guards e5 with Bf4 instead, …Nd5 and …Qb4+ win the b2 pawn.",
  },
  "Scotch Game: Göring Gambit": {
    idea: "4.c3 offers a pawn (or two) for rapid development, like a Danish Gambit with Nf3 already out.",
    white: "After …dxc3 Nxc3, develop with Bc4, O-O and Qb3 or Re1, and aim at f7. You have no material back, so keep attacking.",
    black: "4…d5 is the safe way to decline: after exd5 Qxd5 cxd4, develop with …Bg4 or …Bb4+. Accepting is playable if you develop quickly.",
  },
  "Scotch Game: Scotch Gambit, Göring Gambit Declined": {
    idea: "4…d5 gives the pawn back to free Black's game: the queen takes back on d5 and the c8 bishop comes out.",
    white: "5.exd5 Qxd5 6.cxd4 restores the material; then Be2 and Nc3. 5.e5 is a mistake: Black takes a second pawn with …dxc3.",
    black: "After 5.exd5 Qxd5 6.cxd4, pin with …Bg4 and …Bb4+, take on f3 and play …Qc4, which stops White castling. Not …Qxd4??, which loses the queen to Bxc6+. Against 5.e5, take with …dxc3 and push …d4.",
  },
  "Scotch Game: Scotch Gambit": {
    idea: "4.Bc4 leaves d4 for later and develops toward f7, often transposing to the Two Knights.",
    white: "Against …Nf6, e5 or O-O leads to sharp Two Knights lines. Against …Bc5, c3 or Ng5 against f7.",
    black: "4…Bc5 guards d4 and leads into the Italian: against c3, develop with …Nf6; against Ng5, guard f7 with …Nh6. 4…Nf6 is also good: meet e5 with …d5 and …Ne4.",
  },
  "Scotch Game: Haxo Gambit": {
    idea: "Black has taken on d4 and kept the bishop on c5. White can gambit with c3, castle, or hit f7 with Ng5.",
    white: "c3 is the main move: after …Nf6 it is the Italian's Classical Variation, with cxd4 to come. Ng5 wins nothing: after …Nh6 and the swaps on f7, the game is level.",
    black: "Against c3, …Nf6 reaches the Italian's Classical Variation; don't grab a second pawn. Against O-O, …d6 stops e5. Against Ng5, …Nh6 guards f7.",
  },
  "Scotch Game: Scotch Gambit, Sarratt Variation": {
    idea: "5.Ng5 hits f7 with knight and bishop while Black's bishop is on c5.",
    white: "Nxf7 Nxf7 Bxf7+ Kxf7 Qh5+ and Qxc5 wins back the material, but Black's king is safe enough and the d4 pawn stays.",
    black: "Guard f7 with …Nh6. After the swaps on f7 and Qh5+, block with …g6, then …d6 kicks the queen: material and chances are level. If the queen comes to h5 or f3 instead, guard f7 again with …Qe7.",
  },
  "Scotch Game: Vitzthum Attack": {
    idea: "6.Qh5 brings a third attacker to f7, alongside the g5 knight and the c4 bishop.",
    white: "After …Qe7, castle and keep developing: taking on f7 only swaps pieces off. Either way, White is already worse.",
    black: "Guard f7 again with …Qe7 or …Qf6; …Qe7 also hits e4. Then …Ne5 chases the bishop. 6…Ne5?? loses to 7.Ne6, which hits the queen and the c5 bishop.",
  },
  "Ponziani Opening": {
    idea: "3.c3 prepares d4 to build a full pawn centre, but it takes the c3 square from the b1 knight.",
    white: "Play d4 next. Against …Nf6, d4 keeps the initiative; against …d5, Qa4 pins the c6 knight and puts pressure on e4.",
    black: "Strike at once: …Nf6 hits e4, which the b1 knight can no longer guard from c3, and …d5 opens the centre before White is ready.",
  },
  "Ponziani Opening: Jaenisch Counterattack": {
    idea: "3…Nf6 hits e4 at once, and no White piece guards it. White chooses between d4, giving up e4 for now, and the quieter d3.",
    white: "4.d4 is the main line: after 4…exd4, e5 kicks the knight; after 4…Nxe4, d5 is sharp. 4.d3 is solid but slow.",
    black: "4…exd4 5.e5 Nd5 keeps it calm: check on b4, swap bishops, castle and hit e5 with …d6. If White takes back on d4 with the c-pawn, …Nxe4 wins a pawn. Against 4.d3, …d5 takes the centre.",
  },
  "Ponziani Opening: Neumann Gambit": {
    idea: "In the Two Knights, 4.c3 prepares d4 but leaves e4 unprotected, offering the pawn.",
    white: "Play d4 and aim to open the centre while Black's knight is on e4. Qe2 hits the knight on the e-file.",
    black: "Take the pawn with …Nxe4, then …d5 keeps the knight in the centre and hits the c4 bishop.",
  },

  // ─────────────────────────────── Italian
  "Italian Game": {
    idea: "3.Bc4 develops the bishop to its most aggressive diagonal, aiming at f7, the weakest point in Black's camp.",
    white: "Build with c3, d3 or d4, O-O and Re1. Ng5 against f7 is a threat whenever Black's pieces leave it weak.",
    black: "3…Bc5 (Giuoco Piano) mirrors White; 3…Nf6 (Two Knights) counterattacks e4. Both are sound; avoid passive moves that shut in the f8 bishop.",
  },
  "Italian Game: Anti-Fried Liver Defense": {
    idea: "3…h6 stops Ng5 for good, but it spends a move that doesn't develop anything.",
    white: "Use the extra time: d4 to open the centre, or c3 and d4. Treat it like a Scotch-style position where Black has wasted a tempo.",
    black: "Follow up with …Nf6, …Bc5 or …d6 and castle. You are a little slow, so avoid opening the centre before your king is safe.",
  },
  "Italian Game: Blackburne-Kostić Gambit": {
    idea: "3…Nd4 sets a trap: 4.Nxe5? Qg5! and 5.Nxf7? Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3 is mate. Objectively it just wastes time.",
    white: "Don't take e5. 4.Nxd4 exd4 and O-O leaves you clearly better; 4.c3 is weaker, as …Nxf3+ lets Black off lightly.",
    black: "Mostly a trap. After 4.Nxd4 exd4, play …Bc5, …Ne7 or …Nf6, and …d5 to free the game.",
  },
  "Italian Game: Giuoco Piano": {
    idea: "3…Bc5 puts Black's bishop on the same active diagonal as White's, aiming at f2.",
    white: "c3 prepares d4 (Classical); d3 keeps it slow (Pianissimo); b4 is the Evans Gambit. All aim to use the c4 bishop against f7.",
    black: "Develop with …Nf6, …d6 and …O-O. Keep the bishop: …a6 and …Ba7 give it a safe home if White plays d4.",
  },
  "Italian Game: Classical Variation": {
    idea: "4.c3 prepares d4 to build a big centre and gain time on the c5 bishop.",
    white: "Two plans. The quiet one is d3, keeping everything solid and d4 for later. The sharp one is d4 at once: after …exd4, cxd4 gives a full centre and e5 kicks the f6 knight.",
    black: "Hit back with …Nf6 against e4. If d4 exd4 cxd4, …Bb4+ moves the bishop with check. Or play …d6, …a6 and …Ba7 to keep the bishop.",
  },
  "Italian Game: Evans Gambit": {
    idea: "4.b4 offers a pawn to deflect the c5 bishop, so c3 and d4 come with gain of time.",
    white: "After …Bxb4, play c3 and d4 with a big centre and fast development. Qb3 and Ba3 ideas add pressure on f7 and the uncastled king.",
    black: "Accept and give a pawn back to get your king safe and pieces out, or decline with …Bb6. Don't cling to material.",
  },
  "Italian Game: Giuoco Pianissimo": {
    idea: "4.d3 is the very quiet Italian: solid pawns, slow manoeuvring, and the d4 break kept in reserve.",
    white: "c3, O-O, Re1, h3 and Nbd2–f1–g3. a4 gives the bishop a home on a2. Open the centre with d4 only when your pieces are ready.",
    black: "Mirror it: …Nf6, …d6, …O-O, …a6 and …Ba7. …h6 and …Be6 are useful, and …d5 is the break when White is slow.",
  },
  "Italian Game: Giuoco Pianissimo, Italian Four Knights Variation": {
    idea: "With Nc3 in, it is the Italian Four Knights. White plays the quiet d3 setup for a slow manoeuvring game.",
    white: "Castle, h3, then a3 so …Na5 can be met by Ba2. Re1 and Be3 trade off the c5 bishop; Ne2–g3 or Nd5 activate your knights.",
    black: "Develop with …d6, …O-O and …h6 or …a6. …Na5 swaps the c4 bishop; …Bg4 pins if White delays h3.",
  },
  "Italian Game: Giuoco Pianissimo, Canal Variation": {
    idea: "6.Bg5 pins the f6 knight before castling, so Nd5 hits the pinned knight a second time.",
    white: "Nd5 adds pressure on f6, and Bxf6 can break up Black's kingside pawns. Keep your king flexible until Black commits.",
    black: "…h6 asks the bishop; after Bxf6 Qxf6 you have the bishop pair. …Na5 swaps off the c4 bishop. Don't play …g5 unless you can castle queenside.",
  },
  "Italian Game: Classical Variation, Center Attack": {
    idea: "5.d4 hits the c5 bishop and the e5 pawn at once, aiming for a big pawn centre.",
    white: "After …exd4 you choose: cxd4 for the full centre, e5 to kick the f6 knight, or O-O, which gives up the e4 pawn for development.",
    black: "Take with 5…exd4; 5…Bb6? 6.dxe5 Ng4 7.Bxf7+ costs you material. Then meet cxd4 with …Bb4+, e5 with …d5, and O-O with …Nxe4.",
  },
  "Italian Game: Classical Variation, Greco Gambit, Traditional Line": {
    idea: "After 6.cxd4 White has two pawns side by side in the centre, ready to push d5 or e5.",
    white: "Block the check with a piece on d2 for a calm game, or with Nc3, which gives up the e4 pawn for an attack.",
    black: "Check at once with 6…Bb4+; 6…Bb6? 7.d5 and e5 drive your knights back. After 7.Bd2, trade bishops and play …d5. After 7.Nc3, take with …Nxe4.",
  },
  "Italian Game: Classical Variation, Greco Gambit, Main Line": {
    idea: "Black has taken the c3 knight. White chooses between taking back and the Moeller-Therkatz Attack, 9.d5.",
    white: "9.d5 hits the c6 knight and is the most testing. 9.bxc3 d5 is calmer, but Black keeps the extra pawn and is slightly better.",
    black: "Against 9.d5, …Ne5 hits the c4 bishop. Against 9.bxc3, …d5 hits the bishop too and guards your e4 knight. After 10.Bd3, 10.Bb5 or 10.Re1, castle; after 10.Ba3, which stops you castling, take the bishop with …dxc4.",
  },
  "Italian Game: Classical Variation, Giuoco Pianissimo": {
    idea: "With c3 and d3, White keeps the centre closed for now and saves d4 for later.",
    white: "Castle, then h3, Re1 or Nbd2: all keep the balance. Push d4 only once your pieces are ready.",
    black: "Play …d6 and castle, then …a6 and …Ba7, so b4 or d4 never hit the bishop with tempo. 5…Nxe4?? 6.dxe4 just loses a piece; 5…d5?! 6.exd5 Nxd5 7.Qb3 hits d5 and f7.",
  },
  "Italian Game: Classical Variation, Giuoco Pianissimo, with a4 a5": {
    idea: "Both a-pawns have moved two squares, so neither side can gain space on the queenside. The game stays slow.",
    white: "Nbd2, h3 or Bb3 all keep the balance.",
    black: "Play …h6, then …Be6 and …Ba7. With the a-pawns fixed, the bishop also has b6.",
  },
  "Italian Game: Classical Variation, Giuoco Pianissimo, Albin Variation": {
    idea: "6.b4 gains queenside space and chases the c5 bishop, with a4 and a5 to follow.",
    white: "After …Bb6, a4 threatens a5, trapping the bishop. If Black answers …a5, push past with b5.",
    black: "Drop back with 6…Bb6 and meet a4 with …a5. After b5, reroute the knight with …Ne7 and …Ng6. 6…Bxb4? 7.cxb4 Nxb4 gives a piece for two pawns.",
  },
  "Italian Game: Giuoco Pianissimo, Normal": {
    idea: "Both sides develop their kingside pieces. With d3, White keeps the centre closed and picks a slow setup.",
    white: "Castle or play c3: both lead to the main quiet positions. Bg5 is playable; Ng5 is premature, as …O-O guards f7 and the knight gets kicked back.",
    black: "Play …d6, castle, and …a6 with …Ba7, as in every quiet line. Against Ng5, castle: the rook guards f7. Against Bg5, ask with …h6.",
  },
  "Italian Game: Evans Gambit, Anderssen Variation, Cordel Line": {
    idea: "6…Na5 attacks the c4 bishop, White's key attacking piece, instead of defending e5.",
    white: "Keep the bishop with Bd3 or Be2; after Bd3 d6, dxe5 and Nxe5 win back the pawn. Nxe5 at once trades the bishop for the a5 knight, for quick development. Bxf7+ is a mistake.",
    black: "After Bd3 or Be2, hold e5 with …d6. After Nxe5, take on c4 and strike with …d5. After Bxf7+, take, and after Nxe5+ go back to e8.",
  },
  "Italian Game: Classical Variation, Albin Gambit": {
    idea: "White has castled and played c3, so nothing guards e4. Black can take it at once: the fork trick.",
    white: "After …Nxe4, play 6.d4: …exd4 cxd4 d5 swaps the bishops off and the game is level. Don't play 6.Re1?, as …Bxf2+ wins the exchange: the king can't take on f2.",
    black: "Take with 5…Nxe4. Against 6.d4, take with …exd4, and after cxd4, …d5 hits the c4 bishop. Against 6.Re1, …Bxf2+ and …Bxe1 win the rook.",
  },
  "Italian Game: Scotch Gambit, Walbrodt-Baird Gambit": {
    idea: "Instead of taking back on d4, White castles and offers the e4 pawn as well.",
    white: "After …Nxe4, cxd4 d5 dxc5 dxc4 gives open play against Black's uncastled king; Qe2 then pins the e4 knight.",
    black: "Take with 6…Nxe4. After cxd4, …d5 hits the c4 bishop; after Re1, …d5 guards the knight.",
  },
  "Italian Game: Giuoco Piano, Greco's Attack": {
    idea: "7.Nc3 blocks the check with the knight and gives up the e4 pawn for fast development.",
    white: "After …Nxe4, castle. Then 9.d5 (the Moeller-Therkatz Attack) gives you activity for the pawn and keeps the game roughly level; after 9.bxc3 d5, Black is slightly better.",
    black: "Take with 7…Nxe4. Quiet moves are worse: 7…d5? 8.exd5 Nxd5 9.O-O leaves White clearly better. After 8.O-O, …Bxc3 is simplest.",
  },
  "Italian Game: Classical Variation, Greco Gambit, Moeller-Therkatz Attack": {
    idea: "9.d5 is the Moeller-Therkatz Attack: White leaves Black's bishop on c3 and hits the c6 knight, with Re1 against the e4 knight to come.",
    white: "After 9…Bf6, Re1 and Rxe4 is the long main line. After 9…Ne5, bxc3 Nxc4 and Qd4 forks both knights.",
    black: "9…Ne5 is the simplest: after 10.bxc3 Nxc4 11.Qd4 O-O 12.Qxe4 Nd6 you keep the extra pawn. 9…Bf6 10.Re1 Ne7 is the long main line.",
  },
  "Italian Game: Classical Variation, Greco Gambit, Modern Line": {
    idea: "6.e5 kicks the f6 knight instead of taking back on d4.",
    white: "After 6…d5, 7.Bb5 Ne4 8.cxd4 wins the pawn back with a space edge. 7.exf6 dxc4 is messier and clearly better for Black.",
    black: "Don't move the knight: 6…d5 hits the bishop. After 7.Bb5, …Ne4 and …Bb6; after 7.exf6, …dxc4 and …Rg8 once fxg7 comes. 6…Ne4? fails to 7.Bd5.",
  },
  "Italian Game: Deutz Gambit": {
    idea: "5.d4 opens the centre at once, before White has played c3.",
    white: "After 5…Bxd4 6.Nxd4 Nxd4, f4 or Bg5 tries to open the f-file and win back the pawn. After 5…exd4, 6.e5 leads into the Max Lange Attack.",
    black: "5…Bxd4 6.Nxd4 Nxd4 is the simplest. Meet 7.f4 with …d6, and 7.Bg5 with …Qe7 or …h6. 5…exd4 allows the sharp Max Lange.",
  },
  "Italian Game: Bird's Attack": {
    idea: "5.b4 gains queenside space and chases the c5 bishop before White plays d4.",
    white: "Follow up with d3 and a4, threatening a5 to trap a bishop on b6. b5 can push the c6 knight away from e5.",
    black: "5…Bb6 keeps the bishop on its diagonal; then …d6, and …a5 or …a6 so the bishop always has a way out. 5…Be7 is also good.",
  },
  "Italian Game: Evans Gambit Accepted": {
    idea: "Black has taken the b-pawn. White gains time on the bishop with c3 and builds a centre with d4.",
    white: "Play 5.c3 and then 6.d4; 6.Qb3, hitting f7, is the other try.",
    black: "Retreat with 5…Be7 (or 5…Ba5). The bishop is safe on e7 and guards your kingside.",
  },
  "Italian Game: Evans Gambit, Anderssen Variation": {
    idea: "5…Be7 drops the bishop back to a safe square, where c3 and d4 can't hit it again.",
    white: "Play 6.d4. After …Na5, keep your bishop with Bd3 or Be2, or grab e5 with Nxe5.",
    black: "Against 6.d4, …Na5 hits the c4 bishop; then …d6 holds e5. Against 6.Qb3, …Nh6 guards f7. Against 6.O-O, …Nf6 and …d6.",
  },
  "Italian Game: Jerome Gambit": {
    idea: "4.Bxf7+ gives up the bishop to pull the king out and win e5 with check. It is unsound.",
    white: "After …Kxf7, Nxe5+ and Qh5+ wins back a piece, but Black stays a piece for two pawns up: Black is winning.",
    black: "Take everything: …Kxf7 and …Nxe5. After 6.Qh5+, step aside with …Kf8 or …Ke6. Not 6…Ng6?, which loses the c5 bishop to Qd5+.",
  },
  "Italian Game: Hungarian Defense": {
    idea: "3…Be7 is solid and passive. The bishop covers g5 and avoids all Two Knights tactics.",
    white: "Take the centre with d4: against …exd4 recapture and develop; against …d6, d5 gains space. Or play the quiet d3 setup.",
    black: "Develop with …d6, …Nf6 and …O-O and hold e5. It is cramped, but solid; …exd4 frees things if White pushes hard.",
  },
  "Italian Game: Paris Defense": {
    idea: "3…d6 holds e5 with a pawn but shuts in the f8 bishop and leaves f7 short of defenders.",
    white: "Take the centre with c3 and d4 (or d4 at once). Once Black plays …Nf6, Ng5 against f7 becomes a real threat.",
    black: "Develop with …Be7, then …Nf6 and castle quickly so Ng5 hits nothing on f7; or …Be6 to trade off White's bishop.",
  },
  "Italian Game: Rosentreter Gambit": {
    idea: "4.d4 offers the d-pawn straight away to open lines against the c5 bishop and f7.",
    white: "After …exd4, play c3 or Ng5 for Scotch Gambit-type play with fast development and pressure on f7.",
    black: "…Nxd4, …exd4 and …Bxd4 are all playable. …exd4 is the simplest: against c3, …Nf6 leads into the Classical; against O-O, …d6 stops e5.",
  },
  "Italian Game: Rousseau Gambit": {
    idea: "3…f5 is a dubious counter-gambit: it opens Black's king on the a2–g8 diagonal, where White's bishop already sits.",
    white: "4.d4 hits e5 and opens lines while Black's king is exposed. Look for Qh5+ checks once the f-pawn has gone.",
    black: "Take with …exd4 (…fxe4 is also playable) and get castled fast. It is objectively bad; 3…Nf6 or 3…Bc5 are sound.",
  },
  "Italian Game: Two Knights Defense": {
    idea: "3…Nf6 counterattacks e4 and invites White to attack f7 with Ng5.",
    white: "4.Ng5 attacks f7; 4.d4 opens the centre; 4.d3 keeps it quiet; 4.Nc3 is the Italian Four Knights, where …Nxe4 tricks appear.",
    black: "Against Ng5, …d5 and …Na5. Against d4, take and hit back with …d5 or …Nxe4. Against quiet moves, develop and play …d5 when you can.",
  },
  "Italian Game: Two Knights Defense, Knight Attack": {
    idea: "4.Ng5 attacks f7 twice. Black must block with …d5 and usually gives a pawn for activity.",
    white: "After 4…d5 5.exd5, if …Na5 play Bb5+, and after …c6 dxc6 bxc6, Be2. Against 5…Nxd5? the Fried Liver (Nxf7) or d4 is dangerous for Black.",
    black: "4…d5 5.exd5 Na5! hits the bishop. Then …c6, …h6 and …e4 give you lots of activity for the pawn. Never 5…Nxd5?.",
  },
  "Italian Game: Two Knights Defense, Modern Bishop's Opening": {
    idea: "4.d3 is the quiet Two Knights: White guards e4 and plays a slow Giuoco Pianissimo-style game.",
    white: "c3, O-O, Re1, h3 and a4, then Nbd2–f1–g3. Open the centre with d4 only once everything is developed.",
    black: "…Bc5 or …Be7, …d6 or …d5, castle, …h6 and …a6. Keep pieces flexible; …d5 is the freeing break when White is slow.",
  },
  "Italian Game: Two Knights Defense, Open Variation": {
    idea: "4.d4 opens the centre while Black's king is still in the middle, leading to sharp lines like the Max Lange.",
    white: "After 4…exd4, 5.e5 kicks the knight, or 5.O-O gambits and Re1 hits e4 along the e-file.",
    black: "Take 4…exd4. Meet 5.e5 with 5…d5, hitting the c4 bishop, and 5.O-O with 5…Nxe4 6.Re1 d5. Return the pawn if it helps you castle.",
  },

  // ─────────────────────────────── Ruy Lopez
  "Ruy Lopez": {
    idea: "3.Bb5 attacks the c6 knight, the defender of e5. It is not yet a threat to win e5, but the pressure lasts all game.",
    white: "Castle, then Re1, c3 and d4 to build a centre. The b1 knight often goes d2–f1–g3. Bxc6 and Nxe5 becomes a real threat once e5 is weak.",
    black: "3…a6 asks the bishop, 3…Nf6 counterattacks e4. Develop with …Be7 or …Bc5, castle, and use …b5 and …d6 to gain space.",
  },
  "Ruy Lopez: Berlin Defense": {
    idea: "3…Nf6 counterattacks e4. Its main line leads to a queenless middlegame where Black has given up castling but is very solid.",
    white: "4.O-O Nxe4 5.d4 Nd6 6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 gives you a kingside pawn majority. 4.d3 keeps queens on. After 4.Bxc6 dxc6, don't grab e5 at once: 5.Nxe5?! Qd4 wins it back, and Black is clearly better.",
    black: "4…Nxe4 is the main line: the queenless ending is hard to crack thanks to your bishop pair. Against 4.d3, …Bc5 and …d6 are solid. Against 4.Bxc6, recapture with the d-pawn and meet Nxe5 with …Qd4.",
  },
  "Ruy Lopez: Berlin Defense, Rio Gambit Accepted": {
    idea: "Black takes the e4 pawn that 4.O-O left unguarded. White wins it back with d4 or Re1; the question is how much activity that buys.",
    white: "5.d4 is the main move, heading for the Berlin endgame after 5…Nd6. 5.Re1 Nd6 6.Nxe5 is calmer and leads to level, symmetrical play.",
    black: "When the knight is attacked, drop it to d6, where it hits the b5 bishop. Against 5.d4, avoid 5…exd4?!: 6.Re1 pins the knight.",
  },
  "Ruy Lopez: Berlin Defense, l'Hermet Variation": {
    idea: "After 5.d4 the knight drops to d6 and hits the b5 bishop. White usually swaps on c6 and takes on e5, and the queens come off.",
    white: "6.Bxc6 dxc6 7.dxe5 Nf5 8.Qxd8+ Kxd8 is the main line. 8.Qe2 keeps the queens on, and 6.dxe5 Nxb5 7.a4 gives up the bishop for quick development.",
    black: "Recapture 6…dxc6, not 6…bxc6?, and put the knight on f5 after 7.dxe5. Against 8.Qe2, 8…Nd4 hits the queen and swaps knights.",
  },
  "Ruy Lopez: Berlin Defense, l'Hermet Variation, Berlin Wall Defense": {
    idea: "The Berlin endgame. Black has the bishop pair and a solid position but can no longer castle; White has four pawns against three on the kingside. With best play it is level.",
    white: "Develop with Nc3, h3, Rd1 and Bf4, then push the kingside pawns, starting with g4 to chase the f5 knight. Trade a pair of minor pieces to blunt the bishops.",
    black: "Bring the king to e8, or to c8 behind …Bd7, and play …h6, which keeps White's pieces off g5, or …h5 against g4. 9.Nc3 Ke8 is sound, and after 9.Rd1+ the king goes to e8 too: 9…Bd7? 10.g4 drives the f5 knight to h6.",
  },
  "Ruy Lopez: Open Berlin Defense, l'Hermet Variation": {
    idea: "White takes on e5 and lets Black have the b5 bishop, hoping that quick development will matter more than the bishop pair.",
    white: "After 6…Nxb5, 7.a4 drives the knight back. Open files and checks on the e-file are your compensation for the bishop pair.",
    black: "Take with 6…Nxb5, then 7…Nbd4, swap knights and free the game with …d5. Once the queens come off, the bishop pair counts.",
  },
  "Ruy Lopez: Open Berlin Defense, Showalter Variation": {
    idea: "6.Ba4 keeps the bishop but gives up the centre: Black takes on d4, and is still a pawn up after White recaptures.",
    white: "After 6…exd4 7.Re1+ Be7 8.Nxd4 you are still a pawn down, and Black is slightly better. After 8…O-O, drop the knight back with 9.Nf3 before Nc3: 9.Nc3? at once is met by 9…Nxd4 10.Qxd4 c6.",
    black: "Take with 6…exd4 and block 7.Re1+ with …Be7, then castle. Against 9.Nf3, develop with …Bf6, and …a5 and …b5 drive the a4 bishop back.",
  },
  "Ruy Lopez: Berlin Defense, Anti-Berlin Variation": {
    idea: "4.d3 guards e4 and steers clear of the Berlin endgame. The queens stay on and the game is slow.",
    white: "Castle, then c3, h3 and Re1, and d4 when you are ready. Look for Bxc6 and Nxe5 whenever e5 is short of guards.",
    black: "4…Bc5 and 5…d6, then castle. Against 5.O-O, …d6 has to come first: 5…O-O?! 6.Bxc6 bxc6 7.Nxe5 wins a pawn. When c3 comes, castle, then drop the bishop to b6.",
  },
  "Ruy Lopez: Berlin Defense, Anti-Berlin Variation, Kaufmann Variation": {
    idea: "5.Be3 offers to swap the dark-squared bishops at once.",
    white: "After 5…Bxe3 6.fxe3 your e-pawns are doubled, but the e3 pawn covers d4 and f4. Castle, and your rook lands on the half-open f-file at once.",
    black: "Take with 5…Bxe3: the doubled e-pawns are hard to move. Then …d6, castle and …Ne7–g6.",
  },
  "Ruy Lopez: Bird Variation": {
    idea: "3…Nd4 offers to swap knights. After Nxd4 exd4, Black gets a pawn on d4 that cramps White, but has spent time.",
    white: "4.Nxd4 exd4 5.O-O, then d3 and c3 to break up the d4 pawn. Your development lead is the trump.",
    black: "…c6 kicks the bishop, …Bc5, …Ne7 and …d5 later. The d4 pawn needs support, so keep pieces near it.",
  },
  "Ruy Lopez: Classical Variation": {
    idea: "3…Bc5 develops the bishop to its most active square, aiming at f2.",
    white: "c3 and d4 gain time on the c5 bishop; you can castle first. If Black plays …Nd4, Nxd4 Bxd4 and c3 kick the bishop.",
    black: "…Nf6, …O-O and …Bb6 to keep the bishop on the diagonal. 4.c3 f5 (the Cordel Gambit) is a sharp try.",
  },
  "Ruy Lopez: Cozio Defense": {
    idea: "3…Nge7 supports the c6 knight so Bxc6 never ruins Black's pawns, then the f8 bishop goes to g7 or the knight to g6.",
    white: "Black's set-up is slow, so take the centre: c3 and d4, or O-O and d4, or Nc3 and d4.",
    black: "…g6, …Bg7 and …O-O, or …Ng6, …Be7 and …O-O. Solid but passive; …exd4 frees the game if White gets too much.",
  },
  "Ruy Lopez: Morphy Defense": {
    idea: "3…a6 asks the bishop to decide. It is the main line: Black can later break the pin with …b5.",
    white: "Ba4, O-O, Re1, c3, h3 and d4: the Closed Spanish, slow and rich. 4.Bxc6 (the Exchange) gives a simpler endgame-style game.",
    black: "…Nf6, …Be7, …b5, …d6 and …O-O. …Na5 and …c5 gain queenside space; …Bb7 adds pressure on e4.",
  },
  "Ruy Lopez: Morphy Defense, Tarrasch Variation": {
    idea: "A Spanish where White has developed with Nc3 instead of c3, so the d4 break isn't supported by a pawn.",
    white: "Castle, d3 or d4, and Re1. With Nc3 out, your play is simpler but less ambitious than the Closed Spanish.",
    black: "…b5 (Bb3) gains space, then …Bc5 or …Be7, …d6 and castle. With no c3 pawn, White has no big centre to fear.",
  },
  "Ruy Lopez: Morphy Defense, Caro Variation": {
    idea: "4…b5 drives the bishop to b3 before …Nf6. Black gains queenside space at once and keeps …Bb7 or …Na5 in hand, but the b5 pawn can become a target for a4.",
    white: "5.Bb3, then castle, c3 and d4, or a4 to hit b5. Against 5…Bc5, 6.c3 and d4 gain time on the bishop.",
    black: "…Bb7 and …Nf6 come first, then …Be7 and castle; …Na5 swaps off the b3 bishop. 5…Bc5?! lets c3 and d4 gain time on the bishop.",
  },
  "Ruy Lopez: Morphy Defense, Classical Defense Deferred": {
    idea: "4…Bc5 puts the bishop on its most active diagonal, with …a6 and Ba4 already played. White's d4, prepared by c3, will hit it, so Black has to be ready before it comes.",
    white: "5.c3 and 6.d4 gain time on the bishop. 5.O-O is fine too.",
    black: "Against 5.c3, …Nge7 is the most accurate: after 6.d4 exd4 7.cxd4, …Bb4+ keeps the bishop active. After 5.O-O, …b5 and …Nf6 or …d6.",
  },
  "Ruy Lopez: Morphy Defense, Modern Steinitz Defense": {
    idea: "4…d6 holds e5 with a pawn and keeps …b5 ready to break the pin on the c6 knight. If White plays d4 too early, …b5 and …Nxd4 set up the Noah's Ark trap against the b3 bishop.",
    white: "Castle or play 5.c3 first, then d4 with the centre supported. 5.d4 at once is playable, but after 5…b5 6.Bb3 Nxd4 7.Nxd4 exd4, 8.Qxd4?? c5 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4 traps the bishop; 8.c3 or 8.a4 keeps the game going.",
    black: "Against 5.c3, …Bd7 is solid and …f5, the Siesta, is sharp. Against 5.O-O, …Bg4 pins the f3 knight; …Nf6, …b5 and …Be7 are the calm way.",
  },
  "Ruy Lopez: Exchange Variation": {
    idea: "4.Bxc6 gives up the bishop at once. Black gets the two bishops and a half-open d-file; White gets the healthier pawns, since Black's doubled c-pawns can't make a passed pawn. White aims for an endgame, Black for open lines.",
    white: "Castle first: 5.Nxe5?! Qd4 wins the pawn back, and Black is slightly better. Then d4 or d3, and swap pieces towards an endgame.",
    black: "Take back with …dxc6, which frees the c8 bishop: 4…bxc6?! lets d4 give White a free centre. After 5.O-O, Nxe5 is a real threat, so guard e5 with …f6 or …Qd6, or pin the knight with …Bg4.",
  },
  "Ruy Lopez: Schliemann Defense": {
    idea: "3…f5 is a sharp counter-gambit: Black hits e4 and wants to open the f-file.",
    white: "4.Nc3 is the main answer, defending e4 and meeting …fxe4 with Nxe4. 4.d3 gives a quieter game. Black's king is weakened, so open lines when you can.",
    black: "…fxe4, …Nf6 and …d5 to grab the centre, then …Bc5 or …Bd6 and castle. Very sharp: know a line before you play it.",
  },
  "Ruy Lopez: Steinitz Defense": {
    idea: "3…d6 holds e5 with a pawn, but it is passive and the pinned c6 knight makes e5 hard to keep.",
    white: "d4 at once, then Nc3, O-O and Re1. Black usually has to give up the centre with …exd4.",
    black: "…Bd7 to unpin, …Nf6 and …Be7, and …exd4 when the pressure on e5 gets too much. Solid but cramped.",
  },
  "Ruy Lopez: Steinitz Defense, Nimzowitsch Attack": {
    idea: "White takes on c6 as soon as Black unpins with …Bd7, before Black can free the game with …exd4.",
    white: "After …Bxc6, Qd3 backs up d4 and e4 and prepares dxe5. Bg5, O-O-O and Rhe1 keep the pressure on.",
    black: "Uncomfortable: e5 is held only by the d6 pawn and dxe5 is coming. Castle fast and accept giving up the centre; your bishop pair is the compensation.",
  },

  // ─────────────────────────────── Three Knights
  "Three Knights Opening": {
    idea: "3.Nc3 develops and guards e4. If Black plays …Nf6, it is the Four Knights.",
    white: "Against …Nf6 play your Four Knights. Against …Bc5, the fork trick Nxe5 and d4 wins the piece back with the freer game; meet …Bxf2+ with Kxf2 and castle by hand. Against …Bb4, Nd5 and c3. Against …d6 and the slow moves, take the centre with d4.",
    black: "…Nf6 is simplest, reaching the Four Knights. …Bb4 avoids it and is playable; …g6 is dubious, as d4 gives White a strong centre. Don't play …Bc5 without …d6: the fork trick works.",
  },
  "Three Knights Opening: Schlechter Variation": {
    idea: "3…Bb4 4.Nd5 Nf6: Black develops and hits the d5 knight, leaving the b4 bishop to be chased.",
    white: "Play c3: it hits the bishop and blocks the pin on d2. If …Nxd5, exd5 attacks the c6 knight too, and Black loses a piece. Against …Bc5, Bc4 and d4; against …Be7, guard e4 with Bd3; against …Ba5, push d4 at once. Don't grab e5 with the knight: …Nxd5 leaves Black clearly better.",
    black: "Retreat the bishop to e7 or c5 and castle. Don't take on d5: exd5 hits two pieces at once. …Ba5 is a mistake here, as a4, b4 and d4 hunt the bishop.",
  },
  "Three Knights Opening: Winawer Defense": {
    idea: "3…f5 hits e4 at once, a Latvian-style gambit after 3.Nc3. It opens the e8–h5 diagonal to Black's king.",
    white: "Open the centre with 4.d4. After …fxe4, Nxe5 threatens Qh5+, and Black's king has no shelter. Taking on f5 is the club favourite, but it gives Black time to develop.",
    black: "It is a mistake: after 4.d4, Black's king is exposed whatever happens. 3…Nf6, the Four Knights, is the sound move.",
  },
  "Three Knights Opening: Steinitz Defense": {
    idea: "3…g6 prepares …Bg7, aiming the bishop at d4 and down the long diagonal.",
    white: "Take the centre with 4.d4. After …exd4 Nxd4 Bg7, guard the knight with Be3, then Qd2 and O-O-O. Against …Nf6, take on c6 first: after …bxc6, e5 kicks the knight.",
    black: "It is dubious: d4 gives White a strong centre, and the g7 bishop bites on a well-guarded knight. 3…Nf6 is sounder.",
  },

  // ─────────────────────────────── Four Knights
  "Four Knights Game": {
    idea: "All four knights are out. White picks the plan at move 4: Bb5 (Spanish), d4 (Scotch) or Bc4 (Italian); d3, a3, Be2, h3, g3 and Nxe5 are sidelines.",
    white: "Knights first, then bishops. Keep e4 guarded, castle early, and put pressure on e5 through the c6 knight.",
    black: "Each 4th move has a clear answer: …Nd4 against Bb5, …exd4 against d4, the …Nxe4 fork trick against Bc4, and …d5 against slow moves.",
  },
  "Four Knights Game: Spanish Variation": {
    idea: "4.Bb5 attacks the c6 knight, e5's only defender, and clears f1 so White can castle.",
    white: "Castle, Re1 or d3, then Bg5 to pin f6. Bxc6 and Nxe5 is a threat that keeps returning. Doubled c-pawns after …Bxc3 bxc3 are fine.",
    black: "4…Nd4 (Rubinstein) is the most testing. …Bb4 copies White, and …Bc5 invites the fork trick. Don't try 4…Nxe4: with the bishop on b5, …d5 forks nothing.",
  },
  "Four Knights Game: Spanish Variation, Classical Variation": {
    idea: "4…Bc5 puts the bishop on its most active square, but it allows the fork trick: Nxe5, and d4 forks bishop and knight.",
    white: "Castle, then Nxe5: after …Nxe5 d4, chase with f4, e5 and d5 to gain space, though best play stays level. If Black plays …d6, hit the centre with d4.",
    black: "Castle and know the fork trick lines, or play 5…d6 to stop it, though d4 then gains time. 6…Nd4 (the Marshall Variation) gives a pawn instead.",
  },
  "Four Knights Game: Spanish Variation, Bardeleben Variation": {
    idea: "In the fork-trick line, Black answers 9.e5 with …Bb4 instead of …Be7, eyeing the c3 knight.",
    white: "Win the f6 knight back and keep your space. Once Black's queen reaches f6 it hits d4 together with the c6 knight, so keep d4 guarded.",
    black: "After exf6 Qxf6, pressure d4 with the queen and knight, and use …Bxc3 to damage White's pawns. White's kingside is loose after f4.",
  },
  "Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Variation": {
    idea: "After 6.Nxe5, Black doesn't take back: 6…Nd4 gives the e5 pawn, as in the Rubinstein, for active pieces aimed at White's king.",
    white: "You are a pawn up. Drop the bishop to c4, not a4: against …d6 and …Bg4, Be2 breaks the pin. Bring the e5 knight back to f3, and don't grab more.",
    black: "Activity for the pawn: …d6 to open lines, …Re8, and queen moves toward the kingside. The c5 bishop, aimed at f2, is the key attacker.",
  },
  "Four Knights Game: Spanish Variation, Double Spanish": {
    idea: "4…Bb4 copies White, eyeing the c3 knight that guards e4.",
    white: "Castle, d3, then Bg5 pin. Against an early …d6, Nd5! hits the b4 bishop. Against …Bxc3, recapture bxc3 and play Re1 and d4.",
    black: "Castle before …d6: 5…d6? 6.Nd5! wins material. Then …d6, …Bxc3 at the right moment, and unpin with …Qe7 if needed.",
  },
  "Four Knights Game: Spanish Variation, Nimzowitsch Variation": {
    idea: "6.Bxc6 gives up the bishop at once to remove e5's defender before Black can play …d6.",
    white: "After …dxc6, d3 and Bg5 pin the f6 knight. Black's c-pawns are doubled, so your healthy kingside majority helps in an ending.",
    black: "Recapture …dxc6 to open the d-file and free the c8 bishop. You have the bishop pair; keep e5 guarded (…Bd6 or …Re8) and play …h6 against Bg5.",
  },
  "Four Knights Game: Spanish Variation, Symmetrical Variation": {
    idea: "Both sides castle and play d3/…d6. The symmetry breaks with 7.Bg5, pinning the f6 knight.",
    white: "Bg5 pins, and Nd5 hits the pinned knight. Bxf6 …gxf6 wrecks Black's king cover; if …Bxc3, bxc3 gives you the bishop pair and d4.",
    black: "Deal with the pin: …Bxc3 and …Qe7 (the Metger Unpin), or …Ne7 to reroute toward g6. Avoid …Be6?!, which lets Nd5 add to the pressure. …h6? and …Bg4? are mistakes while the bishop is still on b4: after Bxf6, …Qxf6 loses a piece to Nd5, which hits the queen and the bishop, and …gxf6 breaks up Black's king cover. Don't copy White blindly.",
  },
  "Four Knights Game: Spanish Variation, Symmetrical Variation, Metger Unpin": {
    idea: "Black gives up the bishop for the c3 knight, then unpins with …Qe7 so …Nd8–e6 can kick the g5 bishop.",
    white: "Re1, d4, and Bc1 when …Ne6 hits g5: keep the bishop pair. Then Bf1, a4–a5, or dxe5 at a good moment.",
    black: "…Nd8–e6, then …c5 and knight play on f4 or g4. White's doubled c-pawns are your long-term target.",
  },
  "Four Knights Game: Spanish Variation, Symmetrical Variation, Tarrasch Variation": {
    idea: "7…Be6 develops the c8 bishop and keeps the b4 bishop, ignoring the pin for now.",
    white: "Use the pin: Nd5 hits the b4 bishop and the pinned f6 knight, and d4 opens the centre.",
    black: "…Bxc3 at the right moment and …h6 to question the g5 bishop. …Qe7 unpins if needed.",
  },
  "Four Knights Game: Spanish Variation, Ranken Variation": {
    idea: "After 4…a6, White takes on c6 and grabs e5. Black can win the pawn back with a queen fork, but falls behind in development.",
    white: "After …dxc6 Nxe5 Nxe4 Nxe4 Qd4, castle and play Re1 and d4: Black's king is stuck in the centre. Against 6…Qd4, Nf3 keeps the extra pawn.",
    black: "Recapture …dxc6, and after Nxe5 play …Nxe4! then …Qd4 to win the material back. …bxc6 or 6…Qd4 leave you a pawn down.",
  },
  "Four Knights Game: Spanish Variation, Rubinstein Variation": {
    idea: "4…Nd4 jumps forward, hitting the b5 bishop and the f3 knight and offering the e5 pawn for activity. The most testing reply to 4.Bb5.",
    white: "5.Nxd4 is safe and leads to a level ending; 5.Ba4, 5.Bc4 and 5.O-O are alternatives. Avoid 5.Nxe5?! Qe7!, which gives Black the better game.",
    black: "Against 5.Nxe5?! play …Qe7, hitting the knight and e4. Against 5.Ba4, …Bc5 and castle: if White castles too and then takes on e5, …d6 and …Bg4 punish it. Against 5.Bc4, …Bc5, and …Qe7 if White grabs e5; against 5.O-O, …Nxb5 for the bishop pair.",
  },
  "Four Knights Game: Spanish Variation, Rubinstein Variation Accepted": {
    idea: "5.Nxd4 exd4 6.e5 dxc3 7.exf6 Qxf6 8.dxc3 Qe5+ 9.Qe2 Qxe2+ 10.Kxe2: a burst of captures leads to a level, queenless position.",
    white: "Trade queens and recapture with the king. Then Be3 or Bf4, Rhe1 and Rad1 on the open files. Safe and low-theory, not a winning try.",
    black: "After 6.e5, trade queens if White offers, then play …c6 and …d5; against 9.Be2, castle behind …Bc5. Against 6.Ne2, …c6 kicks the bishop: if it goes to c4 or a4, take e4. Don't play 7…cxd2+?: Bxd2 gives White a big lead in development.",
  },
  "Four Knights Game: Spanish Variation, Rubinstein Variation, Henneberger Variation": {
    idea: "5.O-O ignores the knight and castles, giving up the b5 bishop for quick development.",
    white: "After …Nxb5 Nxb5 c6, Nc3 and d4 open the centre before Black's bishops come to life.",
    black: "Take the bishop with …Nxb5 for the bishop pair, kick the knight with …c6, then …d6 and …Qc7. Keep the centre closed until you are castled.",
  },
  "Four Knights Game: Spanish Variation, Rubinstein Variation, Marshall Gambit": {
    idea: "After 5.Ba4 Bc5 6.Nxe5, Black castles and lets the e5 pawn go for very active pieces.",
    white: "Keep the pawn with Nd3 (guarding f2), e5 to kick the f6 knight, then Nd5–e3 to cover the kingside. Stay alert: Black's pieces aim at f2.",
    black: "…Bb6, then …d6 to open lines and …Qg5 or …Qh4 to attack. Every tempo counts; the pawn matters far less than your activity.",
  },

  "Four Knights Game: Scotch Variation": {
    idea: "4.d4 opens the centre before Black is ready. If Black ignores it, dxe5 kicks the f6 knight.",
    white: "After …exd4 Nxd4, swap on c6, then Bd3, O-O and Bg5. Against …Bb4 with Nxe5, Qg4 tricks on g7 punish loose knights.",
    black: "4…exd4 is normal: pin with …Bb4, recapture …bxc6 and strike with …d5. 4…Bb4 (Krause) gives e5 for a pin.",
  },
  "Four Knights Game: Scotch Variation Accepted": {
    idea: "4…exd4 gives up the centre. White chooses between 5.Nxd4 (the main line) and 5.Nd5 (the Belgrade Gambit).",
    white: "5.Nxd4, then Nxc6 against …Bb4 or …Bc5. If Black swaps on d4, Qxd4 is strong; against a slow move, e5 kicks the f6 knight.",
    black: "5…Bb4 is the main line: …bxc6 and …d5 give you a solid c6–d5 centre; after 7.Bd3 d5 8.e5, …Ng4 hits the pawn. Meet 7.e5 and 7.Qd4 with …Qe7, and 7.Bg5 with …h6. 5…Nxd4? 6.Qxd4 leaves White clearly better: you must play …d6, or e5 is crushing.",
  },
  "Four Knights Game: Scotch Variation Accepted, Main Line": {
    idea: "After 7…d5 8.exd5, Black castles before recapturing. Both sides castle and Black takes back with …cxd5.",
    white: "Castle, then Bg5 and Qf3 after …cxd5 and …c6. Rook to e1, and target the c6 and d5 pawns. Against an early …h6, Bxf6 and Nxd5 win the d5 pawn; against …Bg4, Be2 offers a trade. 9.dxc6 is greedy: after …Re8+ your king is stuck in the centre and Black is fine.",
    black: "Recapture …cxd5, then …c6, …Bd6, …h6 to question the pin once …c6 guards d5, …Rb8 on the half-open b-file, and …Re8. Watch Nxd5 tactics.",
  },
  "Four Knights Game: Scotch Variation, Belgrade Gambit": {
    idea: "5.Nd5 gambits the d4 pawn for central activity and tactical chances, especially if Black grabs e4.",
    white: "Win the pawn back with Nxd4 if you can, or keep the pressure with Bc4 and Bf4. Against …Nxe4, Qe2 leads to sharp tactics.",
    black: "Stay calm: …Be7 and castle, then …d6 and …Nxd5 at a good moment. 5…Nxe4 is playable but wild; …Be7 keeps the pawn safely.",
  },
  "Four Knights Game: Scotch Variation, Schmid Defense": {
    idea: "5…Nxe4 grabs the e4 pawn. After 6.Nxe4 Qe7 the knight is pinned to White's king, so Black wins the piece back.",
    white: "6.Nxe4 Qe7 7.f3 holds the knight. After …d5, swap on c6 and offer the queen trade with Qe2: the ending is level, and Black's c-pawns are doubled.",
    black: "After 6.Nxe4, …Qe7 wins the piece back, then …d5 against f3. Don't play …Nxd4 after f3: Qxd4 leaves White a piece up.",
  },
  "Four Knights Game: Scotch Variation, Krause Gambit": {
    idea: "4…Bb4 pins the c3 knight instead of taking on d4, leaving e5 to be taken.",
    white: "Take with 5.Nxe5. If …Nxe4? Qg4 hits g7 and the knight; if …Nxe5? dxe5 and Qg4 again. Against …Qe7, Qd3 holds e4.",
    black: "5…Qe7 (the Leonhardt) is best. 5…Nxe4? and 5…Nxe5? both run into Qg4 tactics because g7 is unguarded.",
  },
  "Four Knights Game: Scotch Variation, Krause Gambit, Leonhardt Defense": {
    idea: "5…Qe7 hits the e5 knight and e4 together. Black wins the pawn back but gives up the bishop pair.",
    white: "6.Qd3 Bxc3+ 7.Qxc3 Nxe4 8.Qe3: you have the bishop pair and a lead in development. Bd3, O-O and Re1 on the e-file.",
    black: "…Bxc3+ and …Nxe4 regain the pawn. Then trade the e5 knight, castle quickly and watch the e-file, where your queen and king sit.",
  },

  "Four Knights Game: Italian Variation": {
    idea: "4.Bc4 aims at f7 but leaves e4 guarded only by the c3 knight, allowing the fork trick 4…Nxe4 5.Nxe4 d5.",
    white: "Against the fork trick play 6.Bd3, never 6.Bxd5?. Against …Bc5, …Bb4 or …Be7, the quiet setup: d3, O-O, h3 and a3 or a4.",
    black: "4…Nxe4! 5.Nxe4 d5 forks bishop and knight and wins the piece back with full equality. Against 6.Bxd5? take with the queen; if White leaves the e4 knight with 6.Bb3? or 6.Bb5?, take it. Against 5.d3, swap on c3 and play …d5. With …Bc5 already played (via 3.Bc4 Bc5 4.Nc3 Nf6), play …d6 and …a6; White's fork trick, Nxe5 and d4, fails to …Nxc4.",
  },
  "Four Knights Game: Italian Variation, Noa Gambit": {
    idea: "After 4…Nxe4, 5.Bxf7+ Kxf7 6.Nxe4 wins the knight back: material is level, but Black's king has lost castling.",
    white: "Hope to use the exposed king with a knight check on g5 and a quick d4, but objectively Black is much better: the bishop pair and big centre count for more.",
    black: "Take with the king, then …d5 builds a big centre. Tuck the king away with …h6 and …Kg8, connect the rooks and use your bishops.",
  },
  "Four Knights Game: Glek System": {
    idea: "4.g3 fianchettoes the f1 bishop for a slow, closed game, with Nh4 and f4 as the long-term attacking plan.",
    white: "Bg2, d3, O-O and Be3, then Nh4 and f4 to open the f-file. Keep e4 solid with d3.",
    black: "Strike with …d5 at once: exd5 Nxd5, swap on c3, then …Bd6 to guard e5. Castle and play …Re8 or …Qe7. White's c3 pawns are a little weak.",
  },
  "Four Knights Game: Gunsberg Variation": {
    idea: "4.a3 is a slow waiting move that takes b4 away from Black's bishop.",
    white: "Against …d5, take with exd5 and play Bb5 after …Nxd5; Nxd5?! only brings Black's queen to the centre. Against …Bc5, the fork trick works: Nxe5, and d4 forks bishop and knight.",
    black: "As against every slow move, hit the centre with …d5, and against 5.Bb5 push on with …d4. Avoid …Bc5 unless you have prepared …d6, because of the fork trick.",
  },
  "Four Knights Game: Halloween Gambit": {
    idea: "4.Nxe5 gives a whole knight for a pawn to chase Black's knights with a pawn storm. It is unsound.",
    white: "d4, e5 (and often d5 and f4) drive the knights back, then fast development and attack. You need a quick initiative, as you are a piece down.",
    black: "Take, retreat to g6 and g8, then …d6, …Be7, …Nh6 or …Ne7 and castle. Give back a pawn if needed: a piece for two pawns still wins.",
  },
};
