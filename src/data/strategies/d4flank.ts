import type { Strategy } from '../strategies';

export const STRATEGIES_D4FLANK: Record<string, Strategy> = {
  // ---------------------------------------------------------------- 1.d4 d5
  "Queen's Pawn Game": {
    idea: "1.d4 claims the centre with a pawn the queen already guards. White can follow with c4 (Queen's Gambit) or a quiet system such as the London or Colle.",
    white: "Aim for c4 to attack Black's centre, or build a solid set-up (Nf3, e3, Bd3 or Bf4, Nbd2) and push e4 later. Pressure on the c-file and queenside is typical.",
    black: "Either meet it head-on with 1…d5, or play 1…Nf6 and choose an Indian set-up that hits the centre later with …c5, …e5 or …d5.",
  },
  "Queen's Pawn Game: Zukertort Variation": {
    idea: "1.d4 d5 2.Nf3 develops before committing: White keeps c4, the London (Bf4), Colle (e3) and Torre (Bg5) all in reserve.",
    white: "Pick a system: c4 for a Queen's Gambit, or e3, Bd3, Nbd2, O-O and e4 in Colle style, or Bf4 and c3 for a London.",
    black: "…Nf6, then …e6 and …c5 against the quiet systems, or …e6 and a Queen's Gambit Declined if White plays c4. …c5 and …Nc6 put pressure on d4.",
  },
  "Queen's Pawn Game: Symmetrical Variation": {
    idea: "1.d4 d5 2.Nf3 Nf6: both sides develop the king's knight. White now chooses between c4 and a quiet system.",
    white: "c4 gives a Queen's Gambit. Otherwise e3, Bd3, Nbd2, O-O and the e3–e4 break (Colle), or Bf4/Bg5 set-ups with e3 and c3.",
    black: "…e6 and …c5 is the simplest answer to every quiet system, with …Nc6, …Bd6 or …Be7 and castling to follow. Against the Colle, don't release the tension with …c4; when e4 comes, swap in the centre with …cxd4 or …dxe4.",
  },
  "Queen's Pawn Game: London System": {
    idea: "The London set-up: Bf4, e3, Nf3, c3, Nbd2 and Bd3, a solid pyramid with the dark-squared bishop outside it. Easy to play, and it suits players who like the same position every game.",
    white: "Finish the set-up with Bd3 and castle, then Qe2 and e4. If Black's bishop comes to d6, Bg3 keeps the London bishop.",
    black: "…e6 and …c5, then …Nc6 and …Bd6 to offer the swap, and castle. Don't take a knight on e5 with the d6 bishop: dxe5 kicks your f6 knight, and Qg4 hits g7.",
  },
  "Queen's Pawn Game: London System, with e6": {
    idea: "Black meets the London with …e6, keeping d5 solid and preparing …c5. The c8 bishop stays at home, where it guards b7.",
    white: "e3, c3 and Nbd2, then Ne5, or Bd3 and e4. Against …c5, c3 holds d4, and Bb5 can pin a knight on c6 before Black castles.",
    black: "…c5 and …Nc6 against d4, then …Bd6 and castle. Castle before …b6: otherwise Bb5 pins the c6 knight.",
  },
  "Queen's Pawn Game: Colle System": {
    idea: "White builds with e3, Bd3, c3, Nbd2 and O-O, then breaks with e4. Solid, but the c1 bishop stays inside the pawn chain until e4 or b3 frees it.",
    white: "Bd3, c3, Nbd2 and O-O, then e4, often after dxc5. With b3 and Bb2 instead of c3 it becomes the Colle-Zukertort.",
    black: "…e6, …c5, …Nc6 and …Bd6, then castle. Keep the tension: …c4 lets e4 come with force.",
  },
  "Queen's Pawn Game: Colle System, Traditional Colle": {
    idea: "The Colle proper: c3 holds d4, Nbd2 backs up e4, and the bishop on d3 aims at h7.",
    white: "Nbd2 and O-O, then dxc5 and e4, or Qe2 and e4.",
    black: "…Nc6, …Bd6 and castle. Answer dxc5 Bxc5 e4 with …Qc7. An early …cxd4 exd4 only frees White's c1 bishop.",
  },
  "Rubinstein Opening": {
    idea: "The Colle-Zukertort: b3 and Bb2 put the dark-squared bishop on the long diagonal, aimed at Black's king once the centre opens.",
    white: "Bb2 and O-O, then dxc5 and c4 to open the diagonal, or Nbd2 and Ne5 (the Zukertort attack).",
    black: "…Nc6, …Bd6 and castle, then …b6 and …Bb7 to match White's bishop. Meet a knight on e5 with …Qc7: while your queen is still on d8, …Nd7?? walks into Nxc6, which hits the queen and wins material.",
  },
  "Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan": {
    idea: "A Catalan without c4: the g2 bishop sits on the long diagonal behind the f3 knight, aimed at d5 and b7. White can still play c4 and turn it into a real Catalan.",
    white: "Bg2 and O-O, then c4, or b3, Bb2 and Nbd2 for a slower game.",
    black: "Strike with …c5 before White castles, then …e6, …Nc6 and castle. If White plays c4, …dxc4 makes White spend time winning the pawn back.",
  },
  "Queen's Pawn Game: Torre Attack": {
    idea: "Bg5 against the f6 knight, with e3, c3 and Nbd2 behind it. Once Black plays …e6 the knight is pinned, and Bxf6 can damage Black's pawns.",
    white: "e3, c3, Nbd2 and Bd3, then castle and play for e4.",
    black: "…e6 and …c5, then …Nbd7 so Bxf6 can be met by …Nxf6, …Bd6 or …Be7, and castle. …h6 asks the bishop to choose.",
  },
  "Queen's Pawn Game: Veresov Attack, Classical Defense": {
    idea: "With Nc3 and Bg5 White pins the f6 knight and aims for e4, a Queen's Gambit Declined set-up without c4.",
    white: "e3, Bd3 and O-O, or Bxf6 and e4 at once to grab the centre.",
    black: "…Be7 breaks the pin, and after Bxf6 Bxf6 you have the two bishops. Castle, then hit back with …c5.",
  },
  "Queen's Pawn Game: Anti-Torre": {
    idea: "2…Bg4 eyes the f3 knight and develops the bishop before …e6 can shut it in, but it leaves b7 less protected.",
    white: "Hit the bishop with Ne5, or play c4 and Qb3 to attack b7 and d5. A quieter option is e3, Be2 and h3 to ask the bishop its intentions.",
    black: "Follow with …Nd7, …e6, …c6 and …Nf6. Be ready to give up the bishop with …Bxf3 to keep the position simple.",
  },
  "Queen's Pawn Game: Krause Variation": {
    idea: "2…c5 strikes at d4 straight away instead of defending d5 first.",
    white: "3.c4 gives a sharp, open Queen's Gambit. 3.dxc5 is also fine: Black regains with …e6 and …Bxc5 but White develops quickly. 3.e3 keeps a calm Colle set-up.",
    black: "After dxc5, play …e6 and …Bxc5 (or …Qa5+) for easy development. Otherwise …Nc6 and …Nf6 keep pressure on d4.",
  },
  "Queen's Pawn Game: Chigorin Variation": {
    idea: "2.Nc3 blocks the c-pawn but prepares e4, often with f3 or Bg5 (the Veresov). The game becomes sharper than a normal Queen's Pawn.",
    white: "Aim for e4: f3 and e4, or Bg5 and f3. If Black lets White build a full centre, attack on the kingside with Qd2 and long castling.",
    black: "Stop e4 with …Nf6 and …Bf5, or counter with …c5. Black's c-pawn is free while White's is blocked, so …c5 is a natural break.",
  },
  "Rapport-Jobava System": {
    idea: "The Jobava London: Nc3 with Bf4. The knight can jump to b5 and, with the bishop, hit c7.",
    white: "Nb5 at once if Black allows it, or e3, Bd3 and Nf3.",
    black: "…e6, then …Bb4 against e3, pinning the knight, or …Na6 against Nb5 to guard c7. Don't play an early …c5 while Nb5 and Bf4 can both hit c7.",
  },
  "Richter-Veresov Attack": {
    idea: "White develops Nc3 and Bg5, aiming for f3 and e4, or for Bxf6 to damage Black's pawns. The c-pawn is blocked, so White rarely plays c4.",
    white: "f3 and e4, or Nf3, e3 and Bd3. Bxf6 when it doubles Black's pawns.",
    black: "…Nbd7, so Bxf6 can be met by …Nxf6 and your pawns stay whole. Then …c5 against f3, or …e6, …Be7 and castle. …e6 at once lets the bishop pin the knight to the queen.",
  },
  "Queen's Pawn Game: Hübsch Gambit": {
    idea: "3.e4 offers the e-pawn. After …dxe4 and f3 it becomes the Blackmar-Diemer Gambit.",
    white: "f3 to reach the Blackmar-Diemer, playing for quick development and the f-file.",
    black: "Take with …dxe4: e4 is attacked twice and guarded once. After f3, take again with …exf3.",
  },
  "Queen's Pawn Game: Levitsky Attack": {
    idea: "2.Bg5 develops the bishop at once and eyes e7. If Black plays …Nf6, Bxf6 doubles Black's f-pawns.",
    white: "e3, Nd2 and Ngf3, or Bxf6 when the knight comes to f6, then c4 to open lines against the doubled pawns.",
    black: "…Nf6, and if Bxf6, …exf6: the bishop pair and open lines for your pieces. …h6, …c5 and …f6 are good too.",
  },
  "Queen's Pawn Game: Mason Attack": {
    idea: "2.f4 grabs e5 at once: a Stonewall with the e-pawn still at home. It leaves e4 without pawn cover.",
    white: "Nf3, e3 and Bd3 for the Stonewall, aiming at Black's kingside.",
    black: "…Nf6 and …Bf5 before …e6, then …c5 and …Nc6. A knight on e4 can't be driven away by a pawn.",
  },
  "Bird Opening: Double Duck Formation": {
    idea: "Both sides play the Stonewall: pawns on d4 and f4 against d5 and f5. The e4 and e5 squares are holes for the knights.",
    white: "Nf3, e3, Bd3 and O-O. The fight is for the e5 and e4 squares.",
    black: "…Nf6, …e6, …Bd6 and castle, then …Ne4: mirror White's set-up and use the hole on e4.",
  },
  "Queen's Pawn Game: Stonewall Attack": {
    idea: "White aims for c3, d4, e3 and f4 with the bishop on d3: a clamp on e5 and play against Black's king. The price is a hole on e4 and a c1 bishop shut in behind its own pawns.",
    white: "Against …c5 and …Nc6, Nf3 and O-O (the Colle) is sounder than f4, which allows …Bg4 hitting the queen.",
    black: "…c5 and …Nc6, then …Bg4 against the queen to get the light-squared bishop out before …e6. Playing …e6 first shuts it in, and …Bf5 simply drops the bishop to Bxf5.",
  },
  "Queen's Pawn Game: Accelerated London System": {
    idea: "1.d4 d5 2.Bf4 develops the dark-squared bishop before e3 locks it in, aiming for the London pyramid c3, d4, e3.",
    white: "e3, Nf3, c3, Bd3, Nbd2 and O-O. Ne5 and a kingside attack follow if Black is slow. Keep h3 or h4 ready so the bishop can retreat.",
    black: "…Nf6, …e6 and …c5 hit d4, the base of the London pyramid. Then …Nc6, and …Bd6 to offer a swap of White's good bishop, and castle.",
  },
  "Queen's Pawn Game: Accelerated London System, Steinitz Countergambit": {
    idea: "2…c5 hits d4 before White has played e3 or Nf3, using the fact that the bishop has left b2 unguarded.",
    white: "e3 and c3 to hold d4, then Nf3 and Nd2. Meet …Qb6 by covering b2 with Qb3 or Qc1. Taking on c5 gives Black quick development.",
    black: "…Nc6 and …Qb6 against b2 and d4, with …Nf6 and …e6 or …Bf5. If White takes on c5, regain with …e6 and …Bxc5.",
  },
  "Queen's Pawn Game: Modern Defense": {
    idea: "1…g6 fianchettoes and lets White build a big centre, planning to undermine it with …d6, …c5 or …e5.",
    white: "Take the centre with c4 and e4 (or e4 alone), develop Nc3, Nf3 and Be3, and keep it solid. Qd2 and h4–h5 attack the fianchetto.",
    black: "…Bg7, …d6, then a central break: …e5 or …c5. …Nc6 and …Bg4 put pressure on d4. Do not let White's centre stay unchallenged.",
  },
  "Blackmar-Diemer Gambit": {
    idea: "2.e4 dxe4 3.Nc3 Nf6 4.f3 gives a pawn for quick development and an open f-file aimed at Black's king. Risky but dangerous at club level.",
    white: "After 4…exf3 5.Nxf3: Bd3, O-O, Qe1–h4 and Ne5 or Ng5, attacking f7 and h7. Play fast; if the attack fails, the pawn is simply lost.",
    black: "Accept and develop safely: …c6, …g6 or …e6, then castle. Give a pawn back if it kills the attack. Declining with 4…Bf5 is fine too.",
  },
  "Blackmar-Diemer Gambit Accepted": {
    idea: "Black takes the second pawn. White recaptures on f3, usually with the knight, and plays for a quick attack down the half-open f-file.",
    white: "Nxf3, then Bd3 or Bg5 and castling, with the half-open f-file. Qxf3, the Ryder Gambit, gives up the d4 pawn as well.",
    black: "…e6 (the Euwe), …c6 or …g6, then castle. You are a pawn up: develop first, and give the pawn back only if it stops the attack.",
  },
  "Blackmar-Diemer Gambit Accepted: Euwe Defense": {
    idea: "5…e6 builds a solid wall in front of the king and opens the f8 bishop. The c8 bishop stays at home for a while.",
    white: "Bd3 and Be3 (or Bg5), then castling, with quick development and the half-open f-file for the pawn.",
    black: "…c5 to hit d4, then …cxd4 and …Bb4 or …Be7, and castle. Don't play …Bb4 before …c5: a3 makes you retreat it or give up the bishop pair.",
  },
  "Blackmar-Diemer Gambit Accepted: Euwe Defense, Duthilleul Gambit": {
    idea: "6.Bd3 aims the bishop at h7 and prepares castling, after which White's rooks use the half-open f-file.",
    white: "Be3 to guard d4, then O-O and Kh1.",
    black: "…c5 at once, then …cxd4 when it gains time, …Be7 or …Bb4, and castle.",
  },
  "Blackmar-Diemer Gambit Accepted: Ryder Gambit": {
    idea: "5.Qxf3 takes back with the queen and leaves d4 unguarded: White gives a second pawn for development, the d-file and the half-open f-file.",
    white: "Be3 to gain time on the queen, and Qf2 to dodge the queen swap, then Nf3.",
    black: "Take with …Qxd4, then …Qg4 to offer the queen swap. Watch b7: …Bg4 allows Qxb7.",
  },
  "Blackmar-Diemer Gambit Declined": {
    idea: "Black doesn't take on f3 and keeps the f-file closed, though the e4 pawn usually goes back to White.",
    white: "Win the e4 pawn back with a big centre and quick development, often with g4 against …Bf5.",
    black: "…Bf5 (the Vienna) is the solid way. 4…e5, the Elbert Countergambit, is a mistake: dxe5 kicks the f6 knight and leaves White clearly better.",
  },
  "Queen's Gambit": {
    idea: "2.c4 offers a wing pawn to lure Black's d5 pawn from the centre. It's not a real gambit: White can usually win the pawn back.",
    white: "Develop Nc3 and Nf3 to pressure d5. If Black takes on c4, play e4 for the ideal centre (or the quieter e3) and recapture with Bxc4.",
    black: "Choose: hold d5 with …e6 (Declined) or …c6 (Slav), or take with …dxc4 (Accepted) and hit back with …c5. Don't try to hang on to the c4 pawn.",
  },
  "Queen's Gambit Accepted": {
    idea: "2…dxc4 gives up the centre for a while to get free development and hit back with …c5. Black doesn't try to keep the pawn.",
    white: "e3 or e4, then Bxc4 and Nf3. Aim for d4–d5 or an isolated d-pawn with active pieces. Trap: 3.e3 b5?! 4.a4 c6 5.axb5 cxb5?? 6.Qf3 wins material.",
    black: "…Nf6, …e6, …c5 and …a6 with …b5 to gain queenside space. Swap on d4 to leave White an isolated pawn, then blockade d5.",
  },
  "Queen's Gambit Accepted: Old Variation": {
    idea: "3.e3 is the quiet way to win the pawn back: the f1 bishop takes on c4 next. It keeps d4 firm, but it shuts in the c1 bishop and gives Black time to hit the centre.",
    white: "Take on c4 with the bishop, then Nf3 and castle. Against 3…e5, 4.Bxc4 exd4 5.exd4 leaves you an isolated d-pawn but open lines for both bishops. Against 3…b5, play 4.a4 at once: after 4…c6 5.axb5 cxb5?? 6.Qf3 hits the a8 rook and wins material. 4.Qf3? at once is premature, since 4…c6 shuts the diagonal, and 4.Nc3? is too slow.",
    black: "3…e5 is the most direct: after 4.Bxc4 exd4 5.exd4, play …Bd6 and …Nf6 and castle, with easy play against the isolated pawn. 3…Nf6, 3…e6 and 3…c5 are calmer and just as good. 3…b5?! tries to keep the pawn and fails to 4.a4.",
  },
  "Queen's Gambit Accepted: Saduleto Variation": {
    idea: "3.e4 builds the full centre at once and leaves the c4 pawn for later. Black has to hit back straight away, with …e5, …Nf6, …Nc6 or …b5.",
    white: "Against 3…e5, 4.Nf3 is the only good move: 4.d5? lets …Nf6 hit e4, and Black is clearly better, while 4.Bxc4? simply drops the d4 pawn. Against 3…b5, play 4.a4 at once.",
    black: "3…e5 is the cleanest: after 4.Nf3 exd4 5.Bxc4, develop with …Nc6 and …Bb4+. 3…b5 is sound here, unlike after 3.e3: with a pawn on e4, Qf3 no longer hits the a8 rook.",
  },
  "Queen's Gambit Accepted: Normal Variation": {
    idea: "3.Nf3 develops first and rules out …e5 for now. White wins the pawn back later with e3 and Bxc4, or with Qa4+.",
    white: "e3 and Bxc4, then castle and Qe2, with Rd1 or e4 to follow. Against 3…Bg4?, 4.Ne5 hits the bishop and the c4 pawn at once.",
    black: "…Nf6, …e6, …c5 and …a6 lead to the main lines. 3…Bg4? is a common slip: after 4.Ne5, White is clearly better.",
  },
  "Queen's Gambit Declined": {
    idea: "2…e6 keeps a firm pawn on d5. Black is solid, but the c8 bishop is shut in and Black must free the game with …c5 or …e5.",
    white: "Nc3, Bg5, e3, Nf3 and Rc1 to press on d5 and the c-file. In the Exchange (cxd5 exd5), the minority attack b4–b5 creates a weak c-pawn.",
    black: "…Nf6, …Be7, …O-O, …Nbd7. Free the game with …dxc4 and …c5 or …e5, or swap pieces with …Ne4. …b6 and …Bb7 also solve the bishop.",
  },
  "Queen's Gambit Declined: Queen's Knight Variation": {
    idea: "3.Nc3 adds a second attacker to d5 and leads to the main lines, with Bg5 pins and the Exchange Variation available.",
    white: "Bg5 to pin a knight on f6, then e3, Nf3, Rc1. Or cxd5 exd5 with Bd3, Qc2 and the minority attack b4–b5 against c6.",
    black: "…Nf6 and …Be7 is the classical way. …c6 aims for the Semi-Slav, and …Bb4 pins the knight. Free the game later with …dxc4 and …c5.",
  },
  "Queen's Gambit Declined: Normal Defense": {
    idea: "3…Nf6 develops and adds a third defender to d5. White now picks a system: the Bg5 pin, the Exchange with cxd5, Nf3, or a quiet e3.",
    white: "Bg5 is the main move, pinning the knight that guards d5. cxd5 exd5 fixes the structure for a minority attack, and Nf3 keeps both Bg5 and Bf4 in reserve.",
    black: "Answer almost everything with …Be7 and castling. After cxd5, take back with the e-pawn. Against an early Bf4, hit d4 with …c5.",
  },
  "Queen's Gambit Declined: Modern Variation": {
    idea: "4.Bg5 pins the f6 knight, one of d5's defenders, to the queen. It is White's most popular try and leads to the Orthodox Defense, the Lasker Defense and the Tartakower Defense.",
    white: "e3 and Nf3, keeping the bishop on g5, then Rc1 or Qc2. Swap on d5 when the structure suits you, and take on f6 when it wins something.",
    black: "Break the pin with …Be7 and castle, then ask the bishop with …h6. Don't play …h6 before …Be7: after Bxf6, …Qxf6 drops d5 and …gxf6 wrecks your kingside.",
  },
  "Queen's Gambit Declined: Modern Variation, Normal Line": {
    idea: "Both sides have developed normally: White's knights, the g5 bishop and e3 against …Nf6, …Be7 and castling. Black now chooses how to free the game.",
    white: "Keep the pressure on f6 with Bh4 if Black asks with …h6, or take on f6 and use the time for Rc1 and cxd5.",
    black: "…h6 is the most flexible move: after Bh4 comes …Ne4 (the Lasker Defense) or …b6 (the Tartakower Defense). …Nbd7 is the solid Orthodox Defense.",
  },
  "Queen's Gambit Declined: Neo-Orthodox Variation": {
    idea: "…h6 asks White's bishop to decide: keep the pressure on f6 with Bh4, give itself up with Bxf6, or drop back to f4.",
    white: "Bh4 is the main line. Bxf6 hands Black the bishop pair but gains time for Rc1 and cxd5. Bf4 dodges the swaps.",
    black: "After Bh4, …Ne4 (the Lasker Defense) or …b6 (the Tartakower Defense). After Bxf6, take back with the bishop. After Bf4, hit d4 with …c5.",
  },
  "Queen's Gambit Declined: Neo-Orthodox Variation, Main Line": {
    idea: "7.Bh4 keeps the bishop's pressure on f6. Black's two main answers are the Lasker Defense, 7…Ne4, which trades pieces, and the Tartakower Defense, 7…b6, which puts the c8 bishop on the long diagonal.",
    white: "Against …Ne4, take on e7, then choose between Rc1 for the c-file, Qc2 to add the queen to the attack on e4, and cxd5. Against …b6, Be2 or Rc1.",
    black: "7…Ne4 swaps two pairs of minor pieces; then …c6, …Nxc3 and …dxc4 free your game. Never take on c4 while your knight still stands on e4: it needs the d5 pawn.",
  },
  "Queen's Gambit Declined: Lasker Defense": {
    idea: "The Lasker Defense: …Ne4 offers to trade two pairs of minor pieces. Black's cramped position gets room, and the game becomes calm and level.",
    white: "Bxe7 is the usual answer. Then Qc2 adds the queen to the attack on e4, Rc1 brings a rook to the c-file, and cxd5 changes the structure.",
    black: "After Bxe7 Qxe7, prop up d5 with …c6, or swap on c3 at once. Take on c4 only after the knight has gone: …dxc4 while it stands on e4 drops it. After Nxe4 dxe4 Nd2, strike with …e5.",
  },
  "Queen's Gambit Declined: Lasker Defense, Main Line": {
    idea: "White swaps on d5 and takes back on c3 towards the centre. After …exd5 Black's c8 bishop is free, but the d5 pawn has no pawn beside it to guard it.",
    white: "Bd3 or Be2 and castling, or Qb3 at once to hit b7 and d5.",
    black: "Take back on d5 with the e-pawn, then …Be6, …Nd7 and …c5 against White's c3 and d4 pawns. Against Qb3, …Rd8 guards d5.",
  },
  "Queen's Gambit Declined: Lasker Defense, Teichmann Variation": {
    idea: "9.Qc2 adds the queen to the attack on e4 and keeps the c-file for a rook.",
    white: "After …Nxc3 Qxc3 dxc4, take back with the bishop, castle and use the c-file against c7.",
    black: "Swap on c3 first, then take on c4 and play …b6 and …Bb7, with …c5 to follow. Don't take on c4 while the knight is on e4: Qxe4 wins it.",
  },
  "Queen's Gambit Declined: Anti-Tartakower Variation": {
    idea: "7.Bxf6 gives up the bishop before Black can choose the Lasker Defense or the Tartakower Defense. White gains time; Black gets the bishop pair.",
    white: "Rc1 or cxd5, then Bd3 and castling. Keep the position closed, so Black's bishops have no open lines.",
    black: "Take back with the bishop. When White's f1 bishop moves, take on c4, then break with …c5 to open lines for your bishops.",
  },
  "Queen's Gambit Declined: Modern Variation, Heral Variation": {
    idea: "5.Bxf6 gives up the bishop pair at once to speed up development and keep the centre closed.",
    white: "e3 or Nf3, then cxd5 and a quiet set-up. With the dark-squared bishop gone, White wants the position to stay closed.",
    black: "Take back with the bishop and castle. Then …c6 and …Nd7, or …c5 to challenge d4: the more the position opens, the better for your bishops.",
  },
  "Queen's Gambit Declined: Exchange Variation": {
    idea: "White swaps on d5 to fix the pawn structure. Black's c8 bishop is freed, but White gets a clear plan: the minority attack, b4 and b5, to leave Black with a weak c-pawn.",
    white: "Bg5, e3, Bd3, Qc2 and Nf3 or Nge2. Then either b4 and b5 against c6, or f3 and e4 to open the centre.",
    black: "Take back with the e-pawn. Then …Be7, castling, …c6, …Nbd7, …Re8 and …Nf8. The half-open e-file and the e4 square are yours.",
  },
  "Queen's Gambit Declined: Exchange Variation, Positional Variation": {
    idea: "5.Bg5 pins the knight that guards d5. White develops with e3, Bd3 and Qc2 before choosing between the minority attack and a push in the centre.",
    white: "e3, Bd3 and Qc2, then Nf3 or Nge2. Take on f6 whenever it wins the d5 pawn or opens h7.",
    black: "…Be7 breaks the pin; castle, then …c6 and …Nbd7. Don't play …Bf5 while the bishop is on g5: Bxf6 takes away d5's defender.",
  },
  "Queen's Gambit Declined: Exchange Variation, Reshevsky Variation": {
    idea: "White's queen comes to c2 behind the d3 bishop, so both aim at h7, and the bishop covers f5: Black's c8 bishop can't go there.",
    white: "Bd3, then Nge2 or Nf3. Castle short for the minority attack, or long for a kingside pawn storm.",
    black: "…c6, …Nbd7, …Re8 and …Nf8 cover d5 and h7. Don't play …Bf5 while the d3 bishop covers f5: Bxf5 wins the piece. Before …Bg4, check that Bxf6 doesn't win h7.",
  },
  "Queen's Gambit Declined: Three Knights Variation": {
    idea: "4.Nf3 develops and keeps the c1 bishop's choice open: Bg5, Bf4, or a quiet e3. It often transposes to the main lines.",
    white: "Bg5 for the main lines, Bf4 for the Harrwitz Attack, e3 with Bd3 for a quiet game, or g3 for the Catalan Opening.",
    black: "…Be7 and castle. Against e3 and Bd3, take on c4 when the bishop moves and play …c5. Against Bf4, castle and hit d4 with …c5.",
  },
  "Queen's Gambit Declined: Harrwitz Attack": {
    idea: "The bishop goes to f4, where …h6 can't question it. It eyes c7 and e5, but leaves b2 and the queenside without its help.",
    white: "e3 and Nf3. If Black hits d4 with …c5, take on c5 and play for pressure on the d-file.",
    black: "Hit d4 with …c5: at once against 4.Bf4, or after castling against 4.Nf3 Be7 5.Bf4. If dxc5, take back with the bishop.",
  },
  "Queen's Gambit Declined: Harrwitz Attack, Main Line": {
    idea: "White has taken on c5 and Black has taken back with the bishop. Both sides develop quickly, and the fight is about the d-file and Black's d5 pawn.",
    white: "Qc2 and a3, or cxd5 to give Black an isolated pawn.",
    black: "…Nc6 and …Qa5. If cxd5 leaves you an isolated d-pawn, keep your pieces active: they can use the e4 and c4 squares.",
  },
  "Queen's Gambit Declined: Traditional Variation": {
    idea: "White pins the f6 knight before playing Nc3. Black can take on c4 at once or break the pin with …Be7.",
    white: "Nc3 or e3 next. With Nc3 it joins the main lines of the Modern Variation.",
    black: "…Be7 and castle, then …h6 and …Ne4 once White has played Nc3. Taking on c4 at once is sharper.",
  },
  "Semi-Slav Defense": {
    idea: "Black supports d5 with both …c6 and …e6. The centre is rock solid, but the c8 bishop stays shut in until …dxc4 and …b5 make room for …Bb7.",
    white: "Nf3 and e3, then Qc2 and Bd3, or Bg5 to pin the f6 knight.",
    black: "…Nf6, …Nbd7 and …Bd6, then …dxc4 and …b5, with …Bb7 to follow.",
  },
  "Tarrasch Defense": {
    idea: "Black hits d4 with …c5 at once and accepts an isolated d-pawn in return for free and active pieces.",
    white: "cxd5 exd5, then Nf3, g3 and Bg2 to aim at the isolated pawn. dxc5 is also strong when it wins time.",
    black: "Take back on d5 with the e-pawn, then …Nc6, …Nf6, …Be7 and castle. Keep your pieces active: in an endgame the pawn is a weakness.",
  },
  "Queen's Gambit Declined: Albin Countergambit": {
    idea: "2…e5 3.dxe5 d4 gives a pawn to plant a cramping pawn on d4 and play for an attack. Sharp and objectively dubious.",
    white: "Nf3, g3, Bg2, O-O and Nbd2, then attack d4 or give the pawn back for the bishop pair. Avoid 4.e3? Bb4+ 5.Bd2 dxe3 6.Bxb4?? exf2+, winning.",
    black: "…Nc6, …Be6 or …Bg4, …Qd7 and long castling, then push …h5–h4 or …f6. Win back e5 with …Nge7–g6 if White doesn't hang on.",
  },
  "Queen's Gambit Declined: Baltic Defense": {
    idea: "2…Bf5 develops the light-squared bishop before …e6 can block it, but it leaves b7 and d5 without the bishop's help.",
    white: "Hit the weak spots: cxd5 and Qb3, or Nc3 and Qb3, attacking b7 and d5. Black has to play precisely to avoid losing a pawn.",
    black: "…e6, …Nf6, …c6 or …Nc6, keeping the bishop active outside the pawn chain. Be ready to give up b7 for development rather than defend passively.",
  },
  "Queen's Gambit Declined: Chigorin Defense": {
    idea: "2…Nc6 blocks the c-pawn and fights with pieces: Black often trades …Bg4xf3 and hits d4 with …e5 rather than holding d5 with pawns.",
    white: "Nc3 and Nf3, or cxd5 Qxd5 4.e3 to guard d4, then Nc3 gains time on the queen (4.Nc3? Qxd4). Take the bishop pair and open the position for it.",
    black: "…Bg4 and …Bxf3, …e5 to attack d4, …Nf6 and quick queenside castling. Piece play and central pressure, not pawn structure.",
  },
  "Queen's Gambit Declined: Marshall Defense": {
    idea: "2…Nf6 ignores the c4 pawn. After 3.cxd5 Nxd5 4.e4 the knight is kicked and White gets a free big centre, so it's considered dubious.",
    white: "3.cxd5 Nxd5 4.e4 Nf6 5.Nc3, then Nf3, Bd3 and O-O with an e4/d4 centre and easy development.",
    black: "If allowed, recapture …Nxd5, then hit the centre with …e5 or …c5 and …Nc6. Better to transpose to normal lines with …e6 or …c6.",
  },
  "Slav Defense": {
    idea: "2…c6 supports d5 with a pawn while keeping the c8 bishop free to go to f5 or g4, unlike the Queen's Gambit Declined.",
    white: "Nf3, Nc3 and e3, or a4 if Black takes on c4, stopping …b5. Aim for e4 to grab the centre and target b7 with Qb3 once the bishop leaves c8.",
    black: "…Nf6, then …Bf5 or …Bg4 before …e6. …dxc4 with …b5 or …Bf5 is the main line. Free the position with …c5 or …e5 later.",
  },
  "Slav Defense: Exchange Variation": {
    idea: "3.cxd5 cxd5 makes a symmetrical structure with an open c-file. White is a tempo up and plays for small, risk-free pressure.",
    white: "Nc3, Nf3, Bf4, e3 and Rc1 to use the c-file. Ne5 can be awkward for Black if they copy White move for move: 8.Ne5 Ne4? 9.g4 hits the f5 bishop.",
    black: "Develop …Nc6, …Nf6, …Bf5 (or …Bg4) and …e6, then contest the c-file with …Rc8. Don't copy blindly: check White's Ne5 and Qb3 ideas.",
  },
  "Slav Defense: Modern Line": {
    idea: "3.Nf3 develops before Nc3, keeping e3 options and avoiding some sharp lines. Most main-line Slavs go through here.",
    white: "Nc3 next for the main line, or e3 and Qb3 if Black plays …Bf5 early, hitting b7. After …dxc4, a4 stops …b5 and e3 (or Ne5) regains the pawn.",
    black: "…Nf6, then …dxc4 and …Bf5 (main line), …e6 for the Semi-Slav, or …a6 with …b5. Keep b7 covered when the bishop leaves c8.",
  },
  "Catalan Opening": {
    idea: "3.g3 puts the bishop on g2 to press on d5 and along the long diagonal to b7. White happily gives the c4 pawn to open that diagonal.",
    white: "Bg2, Nf3, O-O, then Qc2 or Qa4 to regain c4 if taken. Queenside pressure with the g2 bishop, Rc1 and Ne5 is the long-term plan.",
    black: "Take on c4 and play …a6, …b5 or …c5, or stay solid with …Be7, …c6 and …Nbd7. The key is freeing the c8 bishop with …b6 or …c5.",
  },
  "Catalan Opening: Open Defense": {
    idea: "Black can take the c4 pawn, since the g2 bishop and the queen need time to win it back. Or Black keeps the centre closed with …Be7.",
    white: "Nf3 and castling, then win the c4 pawn back with Qa4+ or Qc2. The long diagonal is the real point of the opening, so don't hurry.",
    black: "Take with …dxc4 and develop quickly, or play …Be7, castling and …c6 to keep the centre closed.",
  },
  "Catalan Opening: Closed": {
    idea: "Black keeps the d5 pawn and the centre closed with …Be7, castling and …c6. The g2 bishop sits behind the f3 knight, aimed at d5 and b7, and both sides manoeuvre.",
    white: "Castle, then Qc2, Nbd2 and e4 to open the centre. b3 with Bb2 is a slower plan.",
    black: "…c6, …Nbd7, …b6 and …Bb7, then free your game with …c5.",
  },
  // ---------------------------------------------------------------- 1.d4 Nf6 and other first replies
  "Indian Defense": {
    idea: "1…Nf6 stops e4 and stays flexible. Black can still choose the King's Indian, Nimzo-Indian, Queen's Indian or Grünfeld.",
    white: "c4 and Nc3 to fight for e4, or a quiet system (London, Torre, Trompowsky) to avoid Black's main defences.",
    black: "Pick a set-up: …g6 and …d6 (King's Indian), …e6 and …Bb4 (Nimzo), …b6 (Queen's Indian), or …g6 with …d5 (Grünfeld).",
  },
  "Neo-Grünfeld Defense: with Nf3": {
    idea: "Black plays …g6 and …d5 against c4, d4 and Nf3, but White hasn't played Nc3, so the usual Grünfeld swap of knights on c3 isn't there. Black works against the centre from the long diagonal.",
    white: "cxd5 at once is the most testing: if …Nxd5, e4 kicks the knight and White has a big centre. g3 and Bg2 is the quieter way.",
    black: "…Bg7 and castle, then …c5 or …dxc4 against the centre. After an early cxd5, …Bg7 gives up the pawn for quick development: Qa4+ c6 dxc6 Nxc6 leaves White a pawn up but behind in development. That is still better than …Nxd5.",
  },
  "Indian Defense: Normal Variation": {
    idea: "2.c4 is the main line: White grabs queenside space and prepares Nc3 and e4. Black now decides which Indian defence to play.",
    white: "Nc3 with e4 if Black allows it, or Nf3 and g3. Aim to build a big centre with c4, d4 and e4.",
    black: "…e6 (Nimzo or Queen's Indian), …g6 (King's Indian or Grünfeld), …c5 (Benoni), or the dubious but tricky …e5 (Budapest). Each challenges the centre differently.",
  },
  "Indian Defense: Knights Variation": {
    idea: "2.Nf3 develops without committing to c4, keeping the London, Torre and Colle all possible.",
    white: "c4 to transpose to main lines, or Bf4, Bg5 or e3 with a quiet system. Fianchetto with g3 is also common.",
    black: "…g6, …e6, …d5 or …c5 all work. Against quiet systems, an early …c5 and …Qb6 at b2 is a good way to test White.",
  },
  "Indian Defense: Accelerated London System": {
    idea: "2.Bf4 gets the bishop out before e3, heading for the London set-up while dodging some …d5 lines.",
    white: "e3, Nf3, c3, h3 (so the bishop can drop to h2), Bd3 and Nbd2. Aim for Ne5 and a kingside attack.",
    black: "…c5 and …Qb6 targets b2, which the bishop has left unguarded. …d5 with …e6 and …Bd6 to challenge the bishop is also good.",
  },
  "Indian Defense: Anti-Nimzo-Indian": {
    idea: "3.Nf3 avoids the Nimzo-Indian pin (…Bb4 after Nc3). Black usually answers with …b6, …Bb4+ or …d5.",
    white: "g3 and Bg2 against …b6, fighting for e4 and the long diagonal. Nc3, e3 and Bd3 is a solid alternative. Aim for e4.",
    black: "…b6 and …Bb7 or …Ba6 (Queen's Indian) controlling e4, …Bb4+ (Bogo-Indian), or …d5 for a Queen's Gambit Declined.",
  },
  "Indian Defense: Budapest Gambit": {
    idea: "2…e5 3.dxe5 Ng4 offers a pawn to get quick piece play. Black usually wins it back on e5 with …Nc6 and …Qe7.",
    white: "Bf4, Nf3, e3 and Nbd2 or Nc3, giving the pawn back for good development. Beware …Bb4+ and …Qe7: with e2 pinned, …Nd3 can be mate.",
    black: "…Nc6, …Bb4+, …Qe7 and …Ngxe5 to regain the pawn, then castle and use the active pieces. 3…Ne4 (Fajarowicz) is a riskier option.",
  },
  "Indian Defense: Seirawan Attack": {
    idea: "3.Bg5 pins the f6 knight before Nc3 or Nf3, fighting for e4 and threatening to double Black's pawns.",
    white: "Nc3 or Nf3 and e3, using the pin to control e4. Take on f6 if it wrecks Black's structure or wins time.",
    black: "Ask the bishop with …h6, hit d4 with …c5, or play …Bb4+. Normal development with …Be7 and …d5 is solid too.",
  },
  "Indian Defense: Spielmann-Indian": {
    idea: "2…c5 attacks d4 before White has played c4, offering Benoni-style play.",
    white: "3.d5 grabs space (then e4 or c4), or keep a calm set-up with 3.c3 or 3.e3 to hold d4.",
    black: "If d5, undermine it with …e6, or play …b5 for queenside space, or …g6 and …d6. Otherwise …cxd4, …e6 or …d5 give easy development.",
  },
  "Indian Defense: Wade-Tartakower Defense": {
    idea: "2…d6 prepares …Bg4 or …Nbd7 and …e5, heading for Old Indian or King's Indian structures.",
    white: "c4 transposes to Old or King's Indian lines. Without c4, g3 or Bg5 set-ups are solid; e4 if Black allows it.",
    black: "…Bg4 against the f3 knight, then …Nbd7 and …e5 to fight for the centre. A …g6 fianchetto is also possible.",
  },
  "Indian Defense: West Indian Defense": {
    idea: "2…g6 fianchettoes, leading to the King's Indian (…d6 and …e5) or the Grünfeld (…d5).",
    white: "Nc3 and e4 for a big centre (King's Indian), then queenside play with c5. Against …d5, cxd5 and e4 to build a centre.",
    black: "King's Indian: …Bg7, …d6, …O-O, …e5, then …f5 to attack on the kingside. Grünfeld: …d5, then hit d4 with …Bg7, …c5 and …Nc6.",
  },
  "King's Indian Defense": {
    idea: "Black fianchettoes with …g6 and …Bg7, castles, and lets White build a big centre with c4, d4 and e4. Then …e5 or …c5 hits back, and the g7 bishop comes alive once the centre opens.",
    white: "Take the centre with e4, then pick a set-up: Nf3 and Be2 (the Classical) or f3 and Be3 (the Sämisch). When the centre locks after …e5 and d5, attack on the queenside with b4 and c5.",
    black: "…Bg7, …d6 and …O-O, then …e5. If White closes the centre with d5, move the f6 knight (…Ne8 or …Nd7) and push …f5, then storm the kingside. 3…d5 instead is the Grünfeld.",
  },
  "King's Indian Defense: Normal Variation": {
    idea: "4.e4 builds the big centre the King's Indian invites. Black answers …d6, so that e5 can't drive the f6 knight away, and castles before choosing …e5 or …c5.",
    white: "Nf3 and Be2 is the Classical, f3 the Sämisch, f4 the Four Pawns Attack and h3 the Makogonov: each holds the centre in its own way. Against 4…O-O, 5.e5?! drives the knight to e8 only for a while: the e5 pawn soon becomes a target.",
    black: "…d6 and …O-O, then …e5 against the Classical, or …c5 against f3 or f4.",
  },
  "King's Indian Defense: Normal Variation, King's Knight Variation": {
    idea: "White has played Nf3 before Nc3. With the knight on f3, the Sämisch (f3) and the Four Pawns Attack (f4) are off the board, so Black can expect a Classical King's Indian or a fianchetto.",
    white: "Nc3 and e4, then Be2 and castle for the Classical, or g3 and Bg2 for the Fianchetto Variation.",
    black: "…Bg7 and …O-O, then …d6 and …e5 against e4. …d5 is a Grünfeld once White's knight is on c3.",
  },
  "King's Indian Defense: Fianchetto Variation, Immediate Fianchetto": {
    idea: "3.g3 fianchettoes before Nc3 or Nf3. The g2 bishop guards White's king, so Black's usual kingside attack has less bite.",
    white: "Bg2, Nc3 and Nf3, then castle. Against …d5, cxd5 Nxd5 and e4 gains space with tempo on the knight.",
    black: "…Bg7, …O-O and …d6, then …Nc6 and …e5; or …c6 and …d5 for a solid, Slav-like game.",
  },
  "Grünfeld Defense": {
    idea: "3…d5 invites White to take on d5 and build a big pawn centre with e4. Black then attacks that centre from the side: the g7 bishop, …c5 and …Nc6 all aim at d4.",
    white: "The Exchange is the most direct: 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7, then Nf3 or Bc4, with Be3 or Rb1 next, keeping d4 well guarded. 4.Nf3 and 4.Bg5 are quieter.",
    black: "After the Exchange, …c5, …Bg4, …Nc6 and castling put d4 under fire; swap on d4 when it suits you. Don't retreat the knight after 5.e4: …Nb6? or …Nf6? hands White the centre for free. Against 4.Bg5, …Ne4 hits the bishop and the c3 knight.",
  },
  "Nimzo-Indian Defense": {
    idea: "3…Bb4 pins the c3 knight to the king, so White can't push e4 yet. Black is ready to give up the bishop on c3 to double White's c-pawns, and fights for e4 with …b6, …d5 or …Ne4.",
    white: "4.Qc2 takes back on c3 with the queen, 4.e3 develops calmly with Bd3 and Nf3 or Ne2, and 4.Nf3 keeps things flexible. 4.a3 asks the bishop to decide: after 4…Bxc3+ 5.bxc3 you get the two bishops and play f3 and e4, while a retreat such as 4…Be7 just loses time.",
    black: "Castle, then …d5 or …c5, and take on c3 when it costs White something. Against 4.Qc2, …d5, …O-O or …c5; 4…b6?! lets e4 in at once. Against doubled c-pawns, …c5, …b6 and …Ba6 make the c4 pawn a target.",
  },
  "East Indian Defense": {
    idea: "1.d4 Nf6 2.Nf3 g6: a King's Indian or Grünfeld set-up without c4 yet, so White can still pick a quiet system.",
    white: "c4 transposes to main lines. Otherwise Bf4 or Bg5 with e3, or g3 and Bg2, keeping things safe.",
    black: "…Bg7, …O-O, then …d6 with …e5 or …d5 with …c5. Against quiet systems, an early …c5 is often the best test.",
  },
  "Old Indian Defense": {
    idea: "2…d6 aims for …e5 with the bishop on e7 rather than g7. Solid but a little passive compared with the King's Indian.",
    white: "Nc3, e4, Nf3, Be2 and O-O for a space advantage. Push d5 to gain more space or play on the queenside with b4.",
    black: "…Nbd7, …e5, …Be7, …c6, …O-O and …Re8. Keep the tension; trade on d4 only if it gives your pieces good squares.",
  },
  "Queen's Indian Defense, with e3": {
    idea: "A quiet system: White plays e3 and keeps the c1 bishop for b3 and Bb2, and Black answers with …b6 and …Bb7. The centre stays closed for a long time.",
    white: "Bb2 or Bd3, castling, then a break in the centre at the right moment.",
    black: "…Bb7 and …c5, so that your break comes first. Keep an eye on e4, where White wants to break.",
  },
  "Pseudo Queen's Indian Defense": {
    idea: "2…b6 is a Queen's Indian set-up without White's c4, focusing on e4 with …Bb7.",
    white: "g3 and Bg2 to oppose the b7 bishop, or e3, Bd3, O-O and c4/e4 to grab the centre.",
    black: "…Bb7, …e6, …c5 and possibly …Ne4. Keep a firm hold on e4 so White can't build a full centre.",
  },
  "Trompowsky Attack": {
    idea: "2.Bg5 threatens Bxf6, doubling Black's pawns, and avoids main-line theory.",
    white: "Take on f6 to damage Black's structure, then e3 and c4 to fight the bishop pair. Or meet …Ne4 with Bf4 or h4.",
    black: "…Ne4 to chase the bishop and then …c5 and …Qb6 hitting b2. …e6 (so the queen can recapture on f6) or …d5 is also solid.",
  },
  "Benoni Defense": {
    idea: "2…c5 3.d5 gives White space and Black a queenside majority. After …e6 and …exd5 Black gets an unbalanced Modern Benoni.",
    white: "Nc3, e4, Nf3 and Be2 or Bd3, then push e4–e5 or f4. Black's d6 pawn is a target, and the d5 pawn cramps Black.",
    black: "…e6, …exd5, …d6, …g6 with …Bg7 on the long diagonal, …Re8, and queenside expansion with …a6 and …b5. 3…b5 is the Benko Gambit.",
  },
  "Benoni Defense: Old Benoni": {
    idea: "1…c5 before …Nf6 invites 2.d5 and a closed Benoni structure, or a Sicilian-style game.",
    white: "2.d5 for space, then e4, c4 and Nc3, aiming for queenside expansion. 2.dxc5 grabs a pawn Black usually regains.",
    black: "…Nf6, …d6, …g6 and …Bg7, or …e6 to hit d5. Blocking with …e5 (and …f5 later) is passive and gives White an easy edge.",
  },
  "Benoni Defense: Benoni Gambit Accepted": {
    idea: "2.dxc5 takes the pawn, but Black regains it easily and gets fast development.",
    white: "Develop quickly with e4, Nf3 and Nc3 while Black spends moves winning the pawn back.",
    black: "…e6 and …Bxc5, or …Qa5+ to take back at once. Black gets a quick lead in development.",
  },
  "Englund Gambit": {
    idea: "1…e5 2.dxe5 Nc6 offers a pawn for traps. It's dubious: with simple development, White stays a sound pawn up.",
    white: "3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Bc3?? is a trap: …Bb4 and …Qc1 mate. Play 6.Nc3 instead, or keep it simple with 4.Nc3.",
    black: "…Nc6, …Qe7 and …Nxe5 to regain the pawn; …Qb4+ hitting b2. Traps aside, Black ends up a pawn down, so play it only for surprise.",
  },
  "Englund Gambit: Hartlaub-Charlick Gambit": {
    idea: "2…d6 offers a second pawn. After exd6 Bxd6, Black is still only one pawn down, with the bishop out, aimed at h2, and quick development to follow.",
    white: "3.Nf3 is the strongest: 3…dxe5? 4.Qxd8+ Kxd8 5.Nxe5 is winning for White, a clean pawn up with Black's king stuck in the middle. After 3.exd6 Bxd6, Nc3 and Nb5 hunt the d6 bishop.",
    black: "After exd6 Bxd6, develop fast with …Nf6, …O-O and …Nc6. Against 3.Nf3, don't take on e5: …Nc6 keeps the pressure on it.",
  },
  "Englund Gambit: Soller Gambit": {
    idea: "2…f6 offers a second pawn for quick development and a half-open f-file. It also opens the e8–h5 diagonal to Black's king, so a check on h5 is always in the air.",
    white: "Don't take with 3.exf6, which gives Black the free development the gambit is after: 3.e4 or 3.Nf3 keeps the extra pawn without that. After 3.e4, 3…fxe5?? 4.Qh5+ g6 5.Qxe5+ wins the h8 rook. After 3.Nf3 fxe5 4.Nxe5, Qd5 threatens mate on f7.",
    black: "Against 3.e4, …Nc6. Against 3.Nf3, take with …fxe5, and after 4.Nxe5 play …Nf6, which stops Qd5. After 3.exf6, take back with the knight: 3…Qxf6? just loses time.",
  },
  "Englund Gambit Declined": {
    idea: "2.d5 refuses the pawn and gains space, giving a closed position like a King's Indian, with d5 against …e5.",
    white: "e4, c4 and Nc3 for space. Later push c4–c5 to open the queenside.",
    black: "…d6, …Nf6, …Be7 or …g6, then …f5 to attack e4 as in a closed King's Indian.",
  },
  "Englund Gambit Declined: Reversed Alekhine": {
    idea: "2.Nf3 develops instead of taking. If 2…e4, the knight is kicked as in a reversed Alekhine, and the e4 pawn can become a target.",
    white: "After 2…e4, Nfd2 or Ne5, then c4, Nc3 and Qc2 to win or undermine e4. f3 to break up the pawn is also an option.",
    black: "Push …e4 and support it with …d5 or …f5, or play …exd4 and develop quickly. Make sure the e4 pawn doesn't drop.",
  },
  "Englund Gambit Declined: Reversed French": {
    idea: "2.e3 holds d4 solidly instead of taking. After …exd4 exd4 the structure is the symmetrical one of a French Exchange.",
    white: "Recapture exd4, then Nf3, Bd3, O-O and c4 for an easy game.",
    black: "…exd4 and …d5, or …Nc6 and …Nf6 for normal development. Black has an equal but calm game.",
  },
  "Horwitz Defense": {
    idea: "1…e6 keeps options open: it can become a French (2.e4), Queen's Gambit Declined (…d5), Dutch (…f5) or English Defence (…b6).",
    white: "2.c4 or 2.Nf3 heads for d4 lines; 2.e4 invites a French. Pick whichever suits your repertoire.",
    black: "…d5 for a QGD, …Nf6 for Nimzo/Queen's Indian, …f5 for a Dutch, or …b6 and …Bb7 fighting for e4. 2.c4 Bb4+ is also possible.",
  },
  "Kangaroo Defense": {
    idea: "2…Bb4+ checks before White's knight reaches c3. Black keeps the choice of a Nimzo-Indian, once the knight is on c3 and …Nf6 follows, or a Dutch with …f5, and the dark-squared bishop is already out.",
    white: "3.Bd2 offers to swap the dark-squared bishops, 3.Nd2 keeps them on, and 3.Nc3 allows a Nimzo-Indian. After 3.Nc3 Bxc3+ 4.bxc3, f3 and e4 build a big centre behind the doubled pawns.",
    black: "Against 3.Nc3, …Nf6 makes it a Nimzo-Indian; 3…Bxc3+?! hands White the two bishops before a3 has cost a move. Against 3.Bd2, swap with …Bxd2+, or keep the bishop with …a5 or …Qe7, then …Nf6 and …d5.",
  },
  "Dutch Defense": {
    idea: "1…f5 takes control of e4 at once and prepares play on the kingside. The price is a looser king: the e8–h5 diagonal is open, so Black has to develop with care.",
    white: "The usual plan is g3, Bg2, Nf3 and c4, then castle. 2.Bg5 is a sharper try, and 2.e4, the Staunton Gambit, gives a pawn after …fxe4 for quick development.",
    black: "…Nf6, then …e6 or …g6, …Be7 or …Bg7 and castle: the Stonewall (…e6 and …d5), the Classical (…e6 and …d6) and the Leningrad (…g6 and …d6) all start this way. Against 2.Bg5, be careful with the kingside pawns: 2…h6 3.Bh4 g5 4.Bg3 f4 5.e3 h5 6.Bd3 Rh6?? 7.Qxh5+ mates next move: 7…Rxh5 8.Bg6 or 7…Rg6 8.Qxg6.",
  },
  "Dutch Defense: Classical Variation": {
    idea: "…e6 and …f5 make a Dutch with the e-pawn backing up the f-pawn. Black has a firm grip on e4 and can still choose the Stonewall (…d5), the Classical (…d6 and …Be7) or a pin with …Bb4.",
    white: "g3, Bg2, Nf3 and castle, then Nc3 and a break with e4 or d5. 3.Nc3 gets ready for e4 at once, so Black must keep watch on that square.",
    black: "…Nf6 first, then …Be7 or …Bb4 and castle. Against 3.Nc3, 3…c6? is too slow: e4 opens the centre while your king is still at home.",
  },
  "English Defense": {
    idea: "Black meets c4 with …e6 and …b6, aiming the b7 bishop at e4 and inviting White to build a big centre. The plan is to hit it with …Bb4, …f5 and sometimes …Qh4.",
    white: "Take the centre with e4 and Nc3, or e4 and Bd3: 3.e4 Bb7 4.Bd3 is the most solid way to hold e4. After Nc3 and …Bb4, f3 holds e4 too, but it opens the e1–h4 diagonal for …Qh4+.",
    black: "…Bb7, then …Bb4 to pin a knight on c3, and …f5 or …Qh4 against e4. Take care with …f5 against a bishop on d3: 3.e4 Bb7 4.Bd3 f5? 5.exf5 Bxg2?? 6.Qh5+ g6 7.fxg6 wins for White.",
  },
  // ---------------------------------------------------------------- 1.c4
  "English Opening": {
    idea: "1.c4 fights for d5 from the side. White often fianchettoes with g3 and Bg2 and plays on the queenside.",
    white: "Nc3, g3, Bg2 and Nf3, controlling d5 and the long diagonal. Expand on the queenside with Rb1 and b4, or play d4 to transpose.",
    black: "…e5 (reversed Sicilian), …c5 (Symmetrical), …Nf6, or …e6 with …d5. Build a central presence White can't easily undermine.",
  },
  "English Opening: King's English Variation": {
    idea: "1…e5 makes a reversed Sicilian: White has an extra tempo in a Sicilian structure and fights for d5.",
    white: "Nc3, g3, Bg2, d3, then queenside expansion with Rb1, b4–b5. Nd5 jumps into the hole Black's …e5 creates.",
    black: "…Nc6, …Nf6, then …Bb4 or …d5. A closed set-up with …g6, …Bg7, …d6 and …f5 aims for a kingside attack.",
  },
  "English Opening: King's English Variation, Reversed Sicilian": {
    idea: "2.Nc3 controls d5. After …Nf6, Nf3 and …Nc6 it's the English Four Knights, a reversed Four Knights Game.",
    white: "g3, Bg2 and Nf3, then d3 or d4. Aim for queenside play with b4 or a d4 break to open the centre.",
    black: "…Nf6, …Nc6 and …Bb4 to put pressure on the c3 knight and fight for d5 and e4, or …d5 for an open reversed Dragon.",
  },
  "English Opening: King's English Variation, Two Knights Variation": {
    idea: "2…Nf6 develops and covers d5 and e4. White now picks a set-up: Nf3 for the Four Knights, g3 for a fianchetto, or a pawn move such as e3, d3 or e4.",
    white: "3.Nf3 and 3.g3 are the main moves; 3.e3 and 3.d3 keep things quiet.",
    black: "…Nc6 against 3.Nf3 and 3.e3, and …Bb4 against 3.g3, 3.d3 and 3.e4. Against 3.Nf3, guard e5 with …Nc6 before …d5: otherwise cxd5 and Nxe5 win a pawn.",
  },
  "English Opening: Carls-Bremen System": {
    idea: "3.g3 fianchettoes before the king's knight comes out, so the g2 bishop's diagonal stays open. The knight can go to f3, or to e2 after e3 or e4.",
    white: "Bg2, then Nf3, or e4 and Nge2. The bishop on g2 aims down the long diagonal, but a knight on f3 or a pawn on e4 blocks it.",
    black: "3…Bb4, the Smyslov System, and castle; or 3…d5 for the Reversed Dragon.",
  },
  "English Opening: King's English Variation, Two Knights Variation, Smyslov System": {
    idea: "3…Bb4 develops the bishop before White's knight reaches f3, eyeing the c3 knight. Black castles, then strikes with …c6 and …d5, or takes on c3 to double White's pawns.",
    white: "Bg2, then Nf3 for a Four Knights, or e4 and Nge2. Against a3, Black takes on c3; unless a knight on e2 can take back, White's c-pawns are doubled.",
    black: "Castle first. Against Qb3, guard the bishop with …Nc6; if Nd5 then hits it a second time, take the knight. Against e3 and Nge2, …c6 and …d5; against e4, …Bxc3, then …c6 and …d5; against a3, …Bxc3. Against Nd5, take with …Nxd5: castling while the bishop is unguarded allows Nxb4.",
  },
  "English Opening: King's English Variation, Four Knights Variation": {
    idea: "All four knights are out: the Four Knights Game with the colours reversed, and White a move up. White chooses between g3, e3, d4, e4, d3 and a3.",
    white: "4.g3 with Bg2 is the main line; 4.e3, 4.e4 and 4.d4, opening the centre, are the other big choices.",
    black: "…Bb4 against 4.g3, 4.e3 and 4.d3, eyeing the c3 knight. Against 4.d4, …exd4 and then …Bb4.",
  },
  "English Opening: King's English Variation, Four Knights Variation, Fianchetto Line": {
    idea: "4.g3 puts the bishop on g2, behind the f3 knight: it comes to life on the long diagonal once that knight moves. Black chooses between 4…Bb4, aiming for …e4, and 4…d5, a Reversed Dragon.",
    white: "Bg2 and castle. After …Bb4, …O-O and …e4, Ng5 hits the e4 pawn; once Black has taken on c3, Qc2, d3 or f3 attack it again.",
    black: "4…Bb4, castle and …e4. When the knight jumps to g5, take on c3 at once and hold e4 with …Re8, then …Qe7 against Qc2. …d6 or …h6 before e4 is safe drops the pawn to Nxe4.",
  },
  "English Opening: King's English Variation, Four Knights Variation, Fianchetto Line, with Nb6": {
    idea: "A Sicilian Dragon with the colours reversed: Black's knight has dropped back to b6, out of the g2 bishop's line, and the e5 pawn gives Black a share of the centre.",
    white: "Castle, then a3 and b4 on the queenside, or d3 and Be3. The g2 bishop aims at c6 and b7 once the f3 knight moves.",
    black: "…Be7 and castle, then …Be6, with …f6 to hold e5 or …f5 for space. Castle before …f6: an early …f6 runs into d4.",
  },
  "English Opening: King's English Variation, Four Knights Variation, Quiet Line": {
    idea: "4.e3 prepares d4 and opens the f1 bishop. White often follows with Qc2, so that Nd5 can hit a bishop on b4.",
    white: "Qc2 or Qb3 to guard the c3 knight, or d4 to open the centre. a3 against a bishop on b4 is a mistake: …Bxc3 and …e4 drive the f3 knight away.",
    black: "…Bb4. Against Qc2, take on c3; against a3, take and push …e4; against Nd5, …e4 hits back. After Nd5, don't castle: Nxb4 and Nxe5 win a pawn.",
  },
  "English Opening: Four Knights System, Nimzowitsch Variation": {
    idea: "4.e4 adds a second centre pawn. The pawns on c4 and e4 hold d5, but leave d4 as a hole for Black's knight.",
    white: "d3 to guard e4, then a3 and b4 to chase a bishop on b4, or Be2 and castling.",
    black: "…Bb4, hitting the c3 knight, which is all that guards e4; after d3, …d6 and castle. …Nxe4 doesn't work here: there is no bishop on c4 for …d5 to fork.",
  },
  "English Opening: King's English Variation, Four Knights Variation, Flexible Line": {
    idea: "4.d3 is a quiet move that keeps g3, e3 and e4 all possible. With the d-pawn gone from d2, a bishop on b4 pins the c3 knight.",
    white: "Bd2 to break the pin, then g3 or e3.",
    black: "…Bb4, and castle against Bd2. Against g3, …e4 at once: after dxe4 Nxe4, the pinned knight on c3 is attacked twice.",
  },
  "English Opening: King's English Variation, Four Knights Variation, Korchnoi Line": {
    idea: "4.a3 stops …Bb4 and prepares b4. It's a slow move, so Black can take the centre with …d5.",
    white: "After …d5, cxd5 Nxd5, then Qc2 or e4: a reversed open Sicilian, with a3 playing the role of …a6.",
    black: "…d5, and after cxd5 Nxd5, develop with …Be7 or …Be6 and castle. …e4 is premature: after Ng5 the pawn is hard to hold.",
  },
  "English Opening: King's English Variation, Three Knights System": {
    idea: "Three knights are out. Black can complete the Four Knights with …Nf6 or keep the f-pawn free for …f5.",
    white: "If …Nf6, g3, e3 or e4, as in the Four Knights.",
    black: "…Nf6 is the simplest: it gives the Four Knights, where …Bb4 follows against g3, e3 and d3.",
  },
  "English Opening: King's English Variation, Nimzowitsch Variation": {
    idea: "2.Nf3 attacks e5 at once, asking Black to either defend it or push …e4 to kick the knight.",
    white: "If …e4, Nd4; against 3…Nc6 play e3 (or swap with Nxc6), then hit the e4 pawn with Nc3 or d3. Against …Nc6, Nc3 leads to normal English structures.",
    black: "…Nc6 is solid. …e4 gains space and kicks the knight, but the pawn needs support from …Nf6, …d5 or …f5. Don't play …d5 at once: nothing guards e5, and Nxe5 wins it.",
  },
  "English Opening: The Whale": {
    idea: "1.c4 e5 2.e4 locks d5 with pawns on c4 and e4, but leaves a hole on d4 and a backward d-pawn.",
    white: "Nc3 and d3, then Nf3 and Be2, and castle. A knight on d5 is White's dream.",
    black: "…Bc5, …Nc6 and …d6, then …Nge7 and a knight to d4, the hole White's pawns can't cover. …f5 hits e4.",
  },
  "English Opening: Symmetrical Variation": {
    idea: "1…c5 mirrors White. Play often stays symmetrical until someone breaks with d4 or …d5.",
    white: "Nc3, g3, Bg2, Nf3 and O-O, then d4 to open the centre, or a3 and b4 queenside expansion.",
    black: "Copy with …Nc6, …g6, …Bg7, then …d5 or …e5. After d4 cxd4 Nxd4, a Hedgehog with …b6, …e6, …d6 and later …b5 or …d5 is also good.",
  },
  "English Opening: Anglo-Indian Defense": {
    idea: "1…Nf6 is flexible: Black can head for reversed Sicilians, King's Indian or Nimzo-type set-ups.",
    white: "Nc3 and g3, or Nf3, or d4 to transpose to queen's pawn lines. Nc3 with e4 is a direct try against …e6.",
    black: "…e5, …g6, …e6 or …c5 all work. Pick a set-up and stop White grabbing e4 for free.",
  },
  "English Opening: Anglo-Indian Defense, King's Knight Variation": {
    idea: "White has played c4 and Nf3 but kept the d-pawn back. The knight guards e5, so Black can't strike there, and the game often becomes a Queen's Gambit or an Indian Defence once White plays d4.",
    white: "g3 and Bg2 against …e6, then d4 for a Catalan; Nc3 against …g6, aiming for e4; or d4 at once for a 1.d4 opening.",
    black: "…e6, …g6 and …c5 are all sound; your repertoire meets 1.c4 with 1…e5 and 1.Nf3 with 1…d5, so it doesn't come here. 2…d5?! 3.cxd5 Nxd5 4.d4 leaves White a strong centre.",
  },
  "English Opening: Anglo-Indian Defense, Queen's Knight Variation": {
    idea: "2.Nc3 adds a second attacker on d5 and gets ready for e4. Black's most solid answer is …e5, which reaches the same position as 1.c4 e5 2.Nc3 Nf6.",
    white: "Against …g6, e4 and d4 give a King's Indian. Against …e6, d4 or e4; after 3.g3, …d5 hits c4 at once and Black is fine.",
    black: "2…e5 is the simplest: after 3.Nf3 Nc6 it is the Four Knights English, which your 1…e5 repertoire meets with …Bb4, or with …d5 against 4.a3. After …g6, be ready for White to take the whole centre with e4 and d4.",
  },
  "English Opening: Agincourt Defense": {
    idea: "1…e6 prepares …d5, aiming for Queen's Gambit Declined or Catalan-like positions.",
    white: "Nf3, g3, Bg2 and O-O for a Catalan structure, or Nc3 and e4 for a big centre if Black delays …d5.",
    black: "…d5, then …Nf6, …Be7 and …O-O against g3 or e3. Against Nc3, or b3 before Bb2 comes, while White's d- and e-pawns are still at home, …d4 gains space; once e3 is in or the bishop is on b2, …d4 just drops a pawn, so develop with …Be7 instead. …Bb4 against Nc3 and …c5 are also common.",
  },
  "English Opening: Neo-Catalan": {
    idea: "White fianchettoes against …e6 and …d5 but keeps the d-pawn back: a Catalan without d4, aimed at d5 from the side.",
    white: "Bg2 and O-O, then b3 and Bb2, or d4 for a real Catalan.",
    black: "…Be7 and castle. Taking on c4 is also fine, but Qa4+ wins the pawn back.",
  },
  "English Opening: Neo-Catalan Declined": {
    idea: "Black answers the Neo-Catalan with …Be7, keeping the pawn on d5 rather than taking on c4.",
    white: "Castle, then choose between b3 with Bb2 and d4 for a closed Catalan.",
    black: "Castle too. Then …c6 against d4, …b6 and …Bb7 against b3, and …exd5 if White takes on d5.",
  },
  "English Opening: Agincourt Defense, Neo-Catalan Declined": {
    idea: "White castles in the Neo-Catalan Declined and keeps three plans: a double fianchetto with b3, a closed Catalan with d4, or cxd5.",
    white: "b3 and Bb2 for the double fianchetto, or d4 for a closed Catalan. After cxd5 exd5 the game is level.",
    black: "…b6 and …Bb7 against b3, …c6 against d4, and …exd5, not …Nxd5, against cxd5.",
  },
  "English Opening: Anglo-Scandinavian Defense": {
    idea: "1…d5 challenges c4 at once. After 2.cxd5 Black must recapture with the queen or knight.",
    white: "2.cxd5, then Nc3 or Nf3 to gain time on the recapturing piece, g3 and Bg2 to aim at the long diagonal.",
    black: "…Nf6 and …Nxd5, then …e5 for a reversed Sicilian, or …Qxd5 and move the queen to a5 or d8. Keep the d5 piece safe.",
  },
  "English Opening: Caro-Kann Defensive System": {
    idea: "1…c6 prepares …d5 with pawn support, as in a Slav or Caro-Kann.",
    white: "Nf3, g3 or b3 and a fianchetto, or e4 for Caro-Kann positions, or d4 to transpose to the Slav.",
    black: "…d5, then …Bf5 or …Bg4 before …e6, as in the Slav. …Nf6 and …g6 is also possible.",
  },
  "English Opening: Great Snake Variation": {
    idea: "1…g6 fianchettoes straight away, often transposing to King's Indian or Modern positions.",
    white: "Nc3 and g3, or e4 and d4 to build a big centre against the fianchetto.",
    black: "…Bg7, then …c5, …e5 or …d6. Hit the long diagonal and challenge White's centre once it appears.",
  },
  // ---------------------------------------------------------------- 1.Nf3 and others
  "Zukertort Opening": {
    idea: "1.Nf3 develops and stops …e5 while keeping d4, c4 and e4 all possible. It often transposes to other openings.",
    white: "Follow with d4, c4 or g3 depending on Black's reply. Choose the transposition you know best.",
    black: "…d5, …Nf6, …c5 or …g6. Pick a set-up you know from 1.d4 or 1.c4 lines.",
  },
  "Zukertort Opening: Black Mustang Defense": {
    idea: "1…Nc6 aims for …e5. If White replies 2.e4 e5, it's 1.e4 e5 2.Nf3 Nc6 — an open game.",
    white: "2.d4 stops …e5 and gives a queen's pawn game. 2.e4 heads for the open games you know.",
    black: "…e5 if allowed, otherwise …d5 and …Bg4 to put pressure on d4.",
  },
  "Zukertort Opening: Kingside Fianchetto": {
    idea: "1…g6 fianchettoes early, allowing White to choose the centre structure.",
    white: "d4 and c4 or e4 for a big centre, or g3 to mirror Black.",
    black: "…Bg7, then …d6, …c5 or …d5. Hit whatever centre White builds.",
  },
  "Zukertort Opening: Old Indian Attack": {
    idea: "2.d3 prepares e4, aiming for a King's Indian Attack-type set-up.",
    white: "g3, Bg2 and O-O for the King's Indian Attack, or Nbd2 and e4.",
    black: "…Nf6, then …e6, …Be7 and castle against g3, as against the King's Indian Attack. Against Nbd2 and e4, play …c5 and …Nc6, and don't swap on e4: …dxe4 frees White's game. Not …e5 at once: Nxe5 wins a pawn.",
  },
  "Zukertort Opening: Pirc Invitation": {
    idea: "1…d6 invites 2.e4, reaching a Pirc or Philidor. Black can also aim for …Bg4 or …e5.",
    white: "2.e4 for a Pirc, or d4 and c4 for Old Indian-style positions.",
    black: "…Nf6, …g6 and …Bg7, or …e5. …Bg4 hits the knight if White is slow.",
  },
  "Zukertort Opening: Reversed Mexican Defense": {
    idea: "2.Nc3 develops the queen's knight in front of the c-pawn. White usually follows with d4.",
    white: "d4 for a queen's pawn game, then Bg5 to pin the f6 knight.",
    black: "…Nf6, then …e6 against d4, as in your 1.d4 d5 lines. 2…d4 is just as good: it kicks the knight.",
  },
  "Zukertort Opening: Queen's Gambit Invitation": {
    idea: "1…e6 invites d4 and c4, reaching a Queen's Gambit Declined after …d5.",
    white: "d4 and c4 for a QGD, g3 for a Catalan, or e4 heading for French-like play.",
    black: "…d5 and …Nf6, or …f5 for a Dutch. Use your 1.d4 e6 repertoire.",
  },
  "Zukertort Opening: Sicilian Invitation": {
    idea: "1…c5 invites 2.e4, a Sicilian, or 2.c4, a Symmetrical English.",
    white: "2.e4 for a Sicilian, 2.c4 for the Symmetrical English, or 2.g3 for a quieter game.",
    black: "…Nc6, …g6 and …Bg7, or …Nf6 and …d5. Play the structure that suits your Sicilian or English repertoire.",
  },
  "Zukertort Opening: Slav Invitation": {
    idea: "1…c6 prepares …d5 with pawn support, heading for Slav or Caro-Kann structures.",
    white: "d4 and c4 for a Slav, e4 for a Caro-Kann, or a fianchetto with g3 or b3.",
    black: "…d5, then …Bf5 or …Bg4 before …e6, keeping the bishop active.",
  },
  "Zukertort Opening: Tennison Gambit": {
    idea: "With Nf3 and e4 against …d5, White gives up the e4 pawn for development and pressure on f7. Considered dubious.",
    white: "After …dxe4, Ng5, then d3 or Bc4 and Nc3. Trap: 3.Ng5 Nf6 4.d3 exd3 5.Bxd3 h6?? 6.Nxf7 Kxf7 7.Bg6+ wins the queen.",
    black: "Take, then …Bf5 guards the e4 pawn. Against Bc4, block the diagonal to f7 with …e6; against Qe2, …Nc6 heads for d4, where the knight hits the queen. 3…Nf6? allows Bc4, hitting f7 twice.",
  },
  "Zukertort Opening: Nimzo-Larsen Variation": {
    idea: "2.b3 prepares Bb2, aiming the bishop down the long diagonal before White commits a centre pawn. White chooses c4, d4 or e3 later, depending on Black's set-up.",
    white: "Bb2 next, then e3, Be2 and castle, with c4 or d4 to follow. Against …g6, Black's g7 bishop will contest the long diagonal once the f6 knight moves, so g3 and Bg2 is a calm answer.",
    black: "…d5 with …c5, or …e6 with …c5, builds a broad centre. …g6 and …Bg7 gets ready to contest the long diagonal once the f6 knight moves.",
  },
  "Zukertort Opening: Quiet System": {
    idea: "2.e3 opens the f1 bishop and keeps every plan in hand: b3 and Bb2, c4 for an English, or d4 for a Colle. White waits to see Black's set-up first.",
    white: "Against …d5, d4 gives a Colle and b3 a Zukertort set-up; c4 keeps it an English. Against …g6, d4 and c4 take the centre.",
    black: "…d5 with …e6 and …c5, or …g6 and …Bg7, are both sound. With no pawn on d4 yet, …c5 can come early and fight for d4.",
  },
  "Zukertort Opening: Wade Defense": {
    idea: "2…Bg4 pins the f3 knight to the queen before White has played d4. Black is happy to give up the bishop for the knight and build a solid set-up behind …d6, with …Nf6, …e6 or …e5 and …Nd7.",
    white: "3.d4 takes the centre at once, and White is clearly better. Then h3 asks the bishop; after …Bxf3 Qxf3 you have the two bishops. 3.Bc4 is less testing: …e6 blunts the bishop's aim at f7.",
    black: "Against 3.d4, develop first with …Nf6 or …Nd7: taking on f3 at once, 3…Bxf3?!, hands White the two bishops and the centre for nothing. Against 3.h3, take on f3 and play …c5 to stop d4.",
  },
  "Réti Opening": {
    idea: "1.Nf3 d5 2.c4 attacks d5 from the side instead of supporting it with d4. White often adds g3 or b3 and keeps the d-pawn back.",
    white: "g3, Bg2 and O-O, pressing on d5 along the long diagonal. d4 later turns it into a Catalan or a Queen's Gambit.",
    black: "…e6 keeps a pawn on d5, and after d4 it is a Queen's Gambit Declined. …c6, …d4 and …dxc4 are also good, but after …dxc4 you can't keep the pawn: e3 and Bxc4 win it back. …Bg4? leaves b7 loose: Qb3 hits it at once.",
  },
  "King's Indian Attack": {
    idea: "White plays Nf3, g3, Bg2, O-O, d3, Nbd2 and e4: a King's Indian Defence with the colours reversed and a move more. It works against almost any Black set-up.",
    white: "Prepare e4 with d3 and Nbd2, then push e5 to drive away the f6 knight, and attack the king with Nf1, h4 and Nh2–g4.",
    black: "…Nf6, …e6, …Be7 and castle, then …c5 and …Nc6, and attack on the queenside with …b5 and …b4.",
  },
  "King's Indian Attack, with e6": {
    idea: "Black meets the King's Indian Attack with …e6, the set-up of a French Defence: the d5 pawn is backed up, and the c8 bishop waits behind it.",
    white: "O-O, d3, Nbd2 and e4, then e5 and a kingside attack. d4 with c4 makes it a Catalan instead.",
    black: "…Be7 and castle before the centre opens, then …c5, and meet e4 with …Nc6. Against d4 and c4, …c6 keeps a closed Catalan.",
  },
  "Nimzo-Larsen Attack": {
    idea: "1.b3 or an early b3 with Bb2 aims the bishop at e5 and the long diagonal, playing for central control from the side.",
    white: "Bb2, e3, Nf3 and c4, putting pressure on e5 and d4. Keep flexible and break with c4 or d4 later.",
    black: "Build a central pawn presence with …e5 or …d5 and …c5, and blunt the b2 bishop.",
  },
  "Nimzo-Larsen Attack: Modern Variation": {
    idea: "1.b3 e5: Black takes the centre at once, and the b2 bishop aims at the e5 pawn.",
    white: "Bb2, then e3 and Nf3, or c4, pressing on e5. The d-pawn often stays back.",
    black: "…Nc6 to guard e5, then …Nf6. Against e3, …d5 at once also works; once a knight on f3 hits e5, push …e4 first.",
  },
  "Nimzo-Larsen Attack: Classical Variation": {
    idea: "1.Nf3 d5 2.b3 fianchettoes the queen's bishop and aims to control e5 with a hypermodern set-up.",
    white: "Bb2, e3, c4 and Be2 or Bd3, then O-O. Pressure d5 with c4 and use the b2 bishop on the long diagonal.",
    black: "…Nf6, …c5, …Nc6 and …e6, or …Bg4 or …Bf5. Build a solid pawn centre and blunt the b2 bishop later with …d4 or …e5.",
  },
};
