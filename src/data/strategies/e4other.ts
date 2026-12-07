import type { Strategy } from '../strategies';

export const STRATEGIES_E4OTHER: Record<string, Strategy> = {
  // ─── Sicilian ────────────────────────────────────────────────────────────
  "Sicilian Defense": {
    idea: "1…c5 fights for d4 from the side. If White opens the centre with d4, Black trades the c-pawn for White's d-pawn, getting two central pawns to one and a half-open c-file.",
    white: "Either open up with Nf3 and d4, using the lead in development for a kingside attack, or sidestep the theory with an anti-Sicilian such as 2.c3, 2.Nc3 or 3.Bb5.",
    black: "Pressure down the c-file (…Rc8, sometimes …Rxc3), expand with …a6 and …b5, and aim for the freeing …d5 break. The extra central pawn pays off in the long run.",
  },
  "Sicilian Defense: Accelerated Dragon": {
    idea: "Black fianchettoes with …g6 before playing …d6, so that …d5 can later be played in one move instead of two.",
    white: "The critical try is c4 (the Maróczy Bind) to stop …d5 for good and cramp Black. Otherwise Nc3, Be3 and Bc4, but then Black gets …d5 in one go.",
    black: "…Bg7, …Nf6, …0-0 and …d5 if allowed. Against the Maróczy Bind, play …d6, swap knights with …Nxd4, then pressure c4 and a2 with …Be6, …Qa5 and …a5.",
  },
  "Sicilian Defense: Alapin Variation": {
    idea: "2.c3 prepares d4, so White can recapture with the c-pawn and keep a full pawn centre, avoiding the Open Sicilian's theory.",
    white: "Play d4 and meet …cxd4 with cxd4. Against 2…d5, take on d5 and play d4 and Nf3, then develop with Be2 and castling; h3 asks a bishop on g4, and c4 or Nc3 gains time on the queen. With an isolated d-pawn, play for piece activity and a kingside attack with Nc3, Bd3, castling and Re1. Against 2…Nf6, push e5, build with d4 and Nf3, and hit the knight with Bc4.",
    black: "Hit e4 before d4 arrives: 2…d5 (recapturing with the queen) or 2…Nf6 (3.e5 Nd5). Against an isolated d-pawn, blockade d5 and trade pieces.",
  },
  "Sicilian Defense: Alapin Variation, Anti-Alapin Gambit": {
    idea: "3…Nf6 leaves the pawn on d5 for a move and plans to take back with the knight, so there is no early queen for White to chase.",
    white: "4.Nf3 and 5.d4 keep the usual c3–d4 plan once Black has taken on d5. 4.Qa4+ and 4.Bb5+ are sharper ways to make Black's development awkward.",
    black: "Take back with …Nxd5 next, then …cxd4 or …e6 and quick development. If White holds the pawn with c4, play …e6 and open lines.",
  },
  "Sicilian Defense: Alapin Variation, Barmen Defense": {
    idea: "2…d5 3.exd5 Qxd5 takes back with the queen. Black develops quickly, and White can't hit the queen with Nc3 while the c3 pawn stands in the way.",
    white: "Play d4 and Nf3, then Be2 and castle. If Black swaps on d4, take back with the c-pawn: c3 is then free, and Nc3 gains time on the queen. Against …Bg4 and …e6, h3 and c4 drive the bishop and queen back.",
    black: "Develop with …Nf6 or …Nc6, then …Bg4 or …e6 and castle. Swapping on d4 gives White an isolated d-pawn but frees c3 for White's knight.",
  },
  "Sicilian Defense: Alapin Variation, Barmen Defense, Central Exchange": {
    idea: "Black swaps on d4, develops the knight to c6 and pins the f3 knight: three pieces against White's isolated d-pawn.",
    white: "Unpin with Be2, or play the sharper 7.Nc3, which gives up d4 for active pieces. After Be2, Nc3 gains time on the queen and castling follows. If Black swaps on f3, take back with the bishop: …Qxd4?? then loses the queen to Bxc6+.",
    black: "…e6, then …Bb4 or …Qa5 and …Nf6, with a blockade on d5. Don't take on f3 and then grab d4.",
  },
  "Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line": {
    idea: "Black develops the king's knight, then pins the f3 knight with …Bg4, keeping the tension on d4.",
    white: "Be2 and castle, then h3 to ask the bishop. If Black plays …Nc6 before …e6, h3 at once is strong: after …Bh5, c4 hits the queen.",
    black: "…e6, …Nc6 and …Be7, then castle. Taking on d4 gives White an isolated d-pawn but frees c3 for White's knight.",
  },
  "Sicilian Defense: Alapin Variation, Smith-Morra Declined": {
    idea: "After 2.c3 Nf6 3.e5 Nd5 4.d4, Black swaps on d4. White takes back with the c-pawn and keeps pawns on d4 and e5, and the d5 knight becomes a target.",
    white: "5.cxd4, then Nf3 and Bc4 to hit the d5 knight. After …d6, …Nc6 and …Nb6, Bb5 pins the c6 knight. If Black takes on e5, take back with the d-pawn or the knight.",
    black: "…d6 and …Nc6 to attack e5, or …e6 for a solid French-style set-up. The d5 knight stands well until Bc4 hits it.",
  },
  "Sicilian Defense: Bowdler Attack": {
    idea: "2.Bc4 points the bishop at f7, but it is easily blunted by …e6 and …d5, so this is an offbeat, slightly toothless sideline.",
    white: "Develop quietly with Nc3, d3 and Nf3 in an Italian-style setup and hope the bishop on c4 (or b3 after …d5) eventually pays off.",
    black: "…e6 and …d5 hit the bishop and take the centre. If White already has Nc3 in, prepare …d5 with …Nf6 and …a6 first. Then develop normally with …Nc6, …Nf6 and …Be7.",
  },
  "Sicilian Defense: Chekhover Variation": {
    idea: "4.Qxd4 recaptures with the queen. Black gains a tempo with …Nc6, but White gets quick development and often castles long.",
    white: "After …Nc6, pin with Bb5 and swap on c6, then Nc3, Bg5 and 0-0-0 with the rooks aimed at d6. White gives up the bishop pair for a lead in development.",
    black: "Gain time on the queen with …Nc6. After Bb5 …Bd7 and Bxc6 Bxc6 you have the bishop pair; continue …Nf6, …e6, …Be7 and keep d6 well covered.",
  },
  "Sicilian Defense: Classical Variation": {
    idea: "5…Nc6 is the Classical Sicilian: the queen's knight comes out towards d4 and e5, and Black keeps …e5, …e6 and …g6 all in hand.",
    white: "6.Bg5, the Richter-Rauzer, then Qd2 and long castling; or 6.Bc4, the Sozin, aiming at e6 and f7.",
    black: "Against 6.Bg5, play …e6 and …Be7 or …a6: 6…e5?! 7.Bxf6 gxf6 8.Nf5 leaves your kingside full of holes. Against 6.Bc4, …e6 or …Qb6. Against 6.Be3, …Ng4! hits the bishop at once; …g6?! lets f3 and Qd2 set up a strong attack.",
  },
  "Sicilian Defense: Closed": {
    idea: "2.Nc3 keeps the centre closed and delays or skips d4. It usually leads to the Closed Sicilian (g3, Bg2) or the Grand Prix Attack (f4).",
    white: "Either fianchetto with g3, Bg2, d3, Be3, Qd2 and push f4–f5, or play f4, Nf3 and Bb5 or Bc4 (Grand Prix) with a direct kingside attack.",
    black: "Develop flexibly with …Nc6 and …g6/…Bg7, or …e6 and …d5 to hit the centre. Long-term play is on the queenside with …Rb8 and …b5–b4.",
  },
  "Sicilian Defense: Closed, Chameleon Variation": {
    idea: "3.Nge2 keeps two plans open: d4, taking back with the e2 knight, for an Open Sicilian, or g3 and Bg2 for a Closed Sicilian with the f-pawn still free to advance.",
    white: "4.d4 is the most testing answer to …g6, …e6 or …d6: after …cxd4 Nxd4 you have an Open Sicilian. 4.Ng3? does nothing: the knight blocks the g-pawn and Black gets a free hand.",
    black: "…g6 and …Bg7, …e6 with …d5, or …d6 and …Nf6 are all sound. If White plays d4, take with …cxd4 and develop as in the Open Sicilian.",
  },
  "Sicilian Defense: Closed, Fianchetto Variation": {
    idea: "3.g3 commits White to the Closed Sicilian: the bishop goes to g2 and d4 is put off, maybe for good. Black can mirror with …g6 and …Bg7, or take space with …e6 and …d5, or …e5 and …d6.",
    white: "Bg2, d3 and Be3, with Nge2 rather than Nf3 so the f-pawn can still go to f4.",
    black: "…g6, …Bg7 and …d6, then …Rb8 and …b5 on the queenside. There is no hurry: nothing is exchanged early, and the play is slow.",
  },
  "Sicilian Defense: Closed, Traditional": {
    idea: "The classic Closed Sicilian set-up: no early d4 from White, both sides fianchetto, and play happens on opposite wings.",
    white: "g3, Bg2, d3, Be3, Qd2 and Nge2, then f4–f5 to attack the king. Bh6 to swap off Black's fianchettoed bishop is a common idea.",
    black: "…g6, …Bg7, …d6, then …e6 or …e5 and …Nge7. Use the knight outpost on d4, and push the queenside pawns with …Rb8, …b5–b4.",
  },
  "Sicilian Defense: Delayed Alapin Variation": {
    idea: "Two positions after 2.Nf3 e6 3.c3 d5 4.exd5: 4…Qxd5 5.d4 Nf6, which 2.c3 d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 e6 also reaches, and 4…exd5 5.Bb5+ Nc6 6.O-O Bd6 7.d4. In both the fight is over d4.",
    white: "With the queen on d5, develop with Be2 and castle, then c4 hits it and gains space. If Black swaps on d4, take back with the c-pawn and use the isolated d-pawn for active play.",
    black: "With the queen on d5, play …Nc6 and …Be7 and castle, then blockade d5 and swap pieces: an isolated d-pawn is weak in an endgame.",
  },
  "Sicilian Defense: Delayed Alapin Variation, with d6": {
    idea: "3.c3 after 2…d6 prepares d4 with a pawn recapture. Black's …d6 means …d5 now costs an extra move, so Black usually hits e4 with the knight instead.",
    white: "Play d4, or defend e4 first with Be2 or Bd3. Trap: after 3…Nf6 4.Be2, 4…Nxe4?? loses the knight to 5.Qa4+, which forks the king and knight.",
    black: "3…Nf6 at once attacks e4. If White plays d4 anyway, take the pawn with …Nxe4. Otherwise …Nc6, …Bg4 and …g6 or …e6 put pressure on d4.",
  },
  "Sicilian Defense: Delayed Alapin Variation, with e6": {
    idea: "3.c3 after 2…e6 aims for d4 with a pawn recapture. Because Black has played …e6, …d5 is natural and leads to French or isolated-pawn positions.",
    white: "Play d4. If Black plays …d5, either push e5 for an Advance French-type structure or allow exd5 positions with an isolated d-pawn and active pieces.",
    black: "3…d5 or 3…Nf6 (4.e5 Nd5) challenge the centre at once. In French-type structures, attack d4 with …Nc6 and …Qb6.",
  },
  "Sicilian Defense: Dragon Variation": {
    idea: "5…g6 is the Dragon: once the f6 knight moves, the g7 bishop bears down the long diagonal on d4, c3 and b2. …d5 is Black's freeing break whenever White allows it; otherwise the play comes on the c-file, with …Rc8, …Ne5–c4 and sometimes …Rxc3.",
    white: "The Yugoslav Attack: Be3, f3, Qd2 and long castling, then h4–h5 against the fianchetto and Bh6 to swap off the g7 bishop. Bc4 stops …d5 and aims at f7. 6.Bg5?! and 6.Bd3?! are too slow and give Black an easy game.",
    black: "…Bg7, …O-O and …Nc6. Against 9.O-O-O, strike at once with 9…d5. Against 9.Bc4, swap knights with …Nxd4, then …Qa5 and …Be6; against 9.g4, …Be6.",
  },
  "Sicilian Defense: Dragon Variation, Accelerated Dragon": {
    idea: "Black plays …g6 before …Nf6. This avoids some anti-Dragon lines, but with no knight on f6 attacking e4, White can set up the Maróczy Bind with c4.",
    white: "Either 5.c4 (Maróczy Bind) to clamp down on d5, or Nc3, Be3, f3, Qd2 and 0-0-0, transposing to Yugoslav Attack-style Dragons with h4–h5.",
    black: "…Bg7, …Nf6, …Nc6 and …0-0, using the bishop on the long diagonal. Against the Bind, trade knights with …Nxd4 and play on the dark squares with …Be6 and …a5.",
  },
  "Sicilian Defense: Drazic Variation": {
    idea: "3…a6 is a waiting move: Black keeps …cxd4 back for a move and takes b5 from White's pieces. It lets White gain space with 4.d5.",
    white: "4.d5! is the strongest, and White is clearly better: Black is cramped and has no easy way to free the game. 4.Nc3 cxd4 5.Nxd4 is a normal Kan.",
    black: "Answer 4.d5 with …Nf6 and …d6. 4…b5? is too loose: 5.a4 hits the pawn at once.",
  },
  "Sicilian Defense: Franco-Sicilian Variation": {
    idea: "3…e6 doesn't take on d4. That lets White push 4.d5, and the c6 knight has no good square: White is winning.",
    white: "4.d5! at once. After …exd5 exd5 the knight is still attacked and has to move, and Black's position falls apart. Quieter moves such as 4.Nc3? let Black take on d4 for a normal Open Sicilian.",
    black: "Take on d4 first: 3…cxd4 4.Nxd4 e6 is a sound Taimanov. After 4.d5, …Na5 is the least bad; 4…exd5? 5.exd5 only helps White.",
  },
  "Sicilian Defense: French Variation": {
    idea: "2…e6 keeps options open: the Kan (…a6), the Taimanov (…Nc6) or the Scheveningen. It also allows a quick …d5 in some lines.",
    white: "Usually 3.d4 for an Open Sicilian, with Nc3, Bd3 or Be2 and kingside play. Quieter options are 3.c3 and a King's Indian Attack set-up with d3, g3 and Bg2.",
    black: "Develop flexibly with …a6, …Qc7, …Nc6 and …Nf6, keeping the dark-squared bishop free to go to b4, c5 or e7. Look for …b5 and the …d5 break.",
  },
  "Sicilian Defense: French Variation, Normal": {
    idea: "4…Nf6 hits e4 at once, asking White to guard it before choosing a system.",
    white: "5.Nc3 is the main move. 5.e5? drops the pawn to …Qa5+ and …Qxe5. Against 5…Bb4, push 6.e5: the f6 knight is hit, and Qg4 hits g7.",
    black: "After 5.Nc3, …Nc6 is the most solid, and …d6 gives a Scheveningen. 5…a6? lets 6.e5 drive the knight back.",
  },
  "Sicilian Defense: French Variation, Open": {
    idea: "3…cxd4 gives Black a half-open c-file at once. White takes back with the knight; taking back with the queen or gambiting with c3 gives Black an easy game.",
    white: "4.Nxd4, then Nc3 or Bd3. 4.c3?! offers a Smith-Morra pawn: after …dxc3 Nxc3, Black keeps it and is fine.",
    black: "After 4.Nxd4, …a6 (the Kan), …Nc6 (the Taimanov) and …Nf6 are all sound. 4…Bc5?! is riskier: Nb3 hits the bishop, and Be3 blunts it.",
  },
  "Sicilian Defense: Grand Prix Attack": {
    idea: "3.f4 is the Grand Prix Attack: White plans Nf3, Bb5 or Bc4, castling, and f5 or Qe1–h4 against Black's king, without opening the centre with d4.",
    white: "Nf3, then Bb5 to hit the c6 knight or Bc4 aimed at f7, then castle and d3. With best play Black is fine, so the attack needs Black to be careless.",
    black: "…g6 and …Bg7, or …e6 and …d5, hit the long diagonal and the centre: after 3…g6 4.Nf3 Bg7 the game is level. 3…e5? 4.fxe5 is good for White: after 4…Nxe5 5.d4 cxd4 6.Qxd4 the queen hits the knight, and White is clearly better.",
  },
  "Sicilian Defense: Hyperaccelerated Dragon": {
    idea: "2…g6 fianchettoes straight away, keeping …d5 in reserve. It invites 3.d4 and gives White some extra options against the slow set-up.",
    white: "3.c3 followed by d4 puts a pawn wall against the bishop on g7. After 3.d4 cxd4 4.Qxd4 the queen attacks the rook on h8, gaining time.",
    black: "…Bg7, …Nc6 and …Nf6. After 3.d4 cxd4 4.Qxd4, play …Nf6 and …Nc6 with gains of time on the queen. Against c3 set-ups, …d5 hits the centre.",
  },
  "Sicilian Defense: Kan Variation": {
    idea: "4…a6 keeps every piece flexible: Black takes b5 from White's knights and prepares …Qc7 and …b5, holding back …Nf6 and …Nc6.",
    white: "5.Bd3 guards e4 so that c4 can follow, a Maróczy-style bind; 5.Nc3 and 5.c4 are the other main moves.",
    black: "Against 5.Bd3, …Bc5 hits the d4 knight, and …Nf6 or …Qc7 are solid too. Against 5.Nc3, …Qc7 or …b5. Against 5.c4, …Nf6 first.",
  },
  "Sicilian Defense: Kramnik Variation": {
    idea: "3.c4 grabs space and makes …d5 hard to play, giving a Maróczy-style grip on d5 before White has committed to d4.",
    white: "Nc3 and d4 (or a slower d3/g3 set-up), keeping a firm grip on d5 and using the extra space.",
    black: "Develop with …Nc6 and …Nf6, aiming at the d4 square that c4 has weakened (…Nd4 is often a good outpost). Prepare …d5 or …b5 to break the bind.",
  },
  "Sicilian Defense: Löwenthal Variation": {
    idea: "4…e5 kicks the d4 knight at once, accepting a hole on d5 and a backward d-pawn in return for quick development.",
    white: "5.Nb5 heads for d6. After …a6, Nd6+ Bxd6 Qxd6 wins the bishop pair and the dark squares. Then put pieces on d5 with c4 and Nc3.",
    black: "After 5.Nb5, …a6 6.Nd6+ Bxd6 7.Qxd6 Qf6 offers a queen trade and develops fast; …d6 instead leads to the Kalashnikov. Use the lead in development.",
  },
  "Sicilian Defense: Marshall Counterattack": {
    idea: "3…d5 hits e4 at once, a French-style counter in the Sicilian. After exd5 exd5 Black's d-pawn can become isolated, and the king is still in the centre.",
    white: "4.exd5 exd5 5.Bb5+, then castle and take on c5 when it leaves Black's d-pawn isolated: White is clearly better. 4.e5? gives a French Advance where Black has already hit d4.",
    black: "Take back with 4…exd5, not 4…Qxd5?, which lets Nc3 gain time on the queen. Then …Nc6 and …Nf6, and keep d4 under pressure.",
  },
  "Sicilian Defense: McDonnell Attack": {
    idea: "2.f4 is a Grand Prix-style kingside attack without Nc3 first. It weakens White's king and leaves e4 without a knight to defend it.",
    white: "Nf3, Bc4 or Bb5, d3 and 0-0, then f4–f5 to attack the king.",
    black: "2…d5 is the principled answer, hitting e4 when no knight on c3 defends it. …e6 with …d5, or …Nc6 with …g6, are also good.",
  },
  "Sicilian Defense: Modern Variations, Main Line": {
    idea: "4…Nf6 attacks e4 and asks White to defend it, usually with 5.Nc3. From there Black picks the main system: Najdorf, Dragon, Classical or Scheveningen.",
    white: "5.Nc3, then often Be3, f3, Qd2 and 0-0-0 with g4–g5 or h4–h5 (English or Yugoslav Attack). Calmer options are Be2 and 0-0 with f4.",
    black: "Choose …a6 (Najdorf), …g6 (Dragon), …Nc6 (Classical) or …e6 (Scheveningen). Then use the c-file, push …b5, and look for …d5 or …e5 at the right moment.",
  },
  "Sicilian Defense: Modern Variations, Tartakower": {
    idea: "4.c3 offers a Morra-style pawn after …d6: if Black takes with …dxc3, White recaptures Nxc3 for a lead in development.",
    white: "After …dxc3 Nxc3, develop fast with Bc4, Nf3, 0-0, Qe2 and Rd1 against the d6 pawn. It is a sharp gamble; a careful defender keeps the pawn.",
    black: "Taking with …dxc3 is fine if you develop carefully; simpler is …Nf6, hitting e4. Black is comfortable either way.",
  },
  "Sicilian Defense: Modern Variations": {
    idea: "2…d6 prepares the main Open Sicilians (Najdorf, Dragon, Classical, Scheveningen), all of which start with …Nf6 hitting e4 after 3.d4 cxd4 4.Nxd4.",
    white: "Usually 3.d4 for the Open Sicilian. To avoid theory, play 3.Bb5+ (Moscow Variation) or 3.c3 (Delayed Alapin).",
    black: "After 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3, choose a system. If White recaptures 4.Qxd4, …Nc6 or …a6 with …Nc6 gains time on the queen.",
  },
  "Sicilian Defense: Morphy Gambit": {
    idea: "3.Nf3 doesn't take back on d4 at once. White can still play Nxd4 for an Open Sicilian, or gambit with c3 if Black holds on to the d4 pawn.",
    white: "Take back with Nxd4 next. Against 3…Nc6, 4.c3?! transposes to the Smith-Morra main line after 4…dxc3 5.Nxc3, a gambit where Black can keep the pawn with a good game. Your repertoire plays 2.c3 instead.",
    black: "3…e5 holds the pawn for now: after 4.c3 Nc6 5.cxd4 exd4 6.Nxd4 the game is level. …Nc6 or …d6 are also playable and lead to an Open Sicilian.",
  },
  "Sicilian Defense: Moscow Variation": {
    idea: "3.Bb5+ avoids the Open Sicilian. White usually trades the light-squared bishops and gets an easy position with a grip on d5.",
    white: "After 3…Bd7 4.Bxd7+ Qxd7, play c4 and Nc3 for a Maróczy-style bind, or 0-0, c3 and d4 for a big centre.",
    black: "3…Bd7 trades bishops and gives a solid game with …Nc6, …Nf6 and …g6 or …e6. 3…Nd7 keeps the bishops for a sharper position.",
  },
  "Sicilian Defense: Najdorf Variation": {
    idea: "5…a6 is the Najdorf: it keeps White's pieces off b5 and prepares …e5 or …e6 with …b5. Black waits to see White's set-up before choosing.",
    white: "Every main system works: 6.Be3 (the English Attack), 6.Bg5, 6.Be2, 6.Bc4, 6.h3 or 6.f3. After 6.Bg5 e6, Qd2 and long castling, or f4 and Qf3.",
    black: "Against 6.Bg5, play …e6 or …Nbd7: 6…e5? 7.Nf5 leaves Black in trouble. Against 6.Be3, …e5, …e6 or …Ng4; against 6.Be2, …e5.",
  },
  "Sicilian Defense: Najdorf Variation, Adams Attack": {
    idea: "6.h3 prepares g4 to drive the f6 knight from the centre. It also takes g4 from Black's knight.",
    white: "After 6…e6, 7.g4 at once: 7.Be3?! lets …b5 come first. After 6…e5, drop the knight back with Nde2 or Nb3; 7.Nf5? runs into …d5.",
    black: "…e5 and …e6 are both good. After 6…e5 7.Nde2, …h5 holds up g4.",
  },
  "Sicilian Defense: Najdorf Variation, English Attack": {
    idea: "6.Be3 is the English Attack: White plans f3, Qd2 and long castling, then a kingside pawn storm with g4 and g5.",
    white: "Against …e5, Nb3 (or Nf3), then f3, Qd2 and long castling; 7.Nf5? runs into …d5. Against …e6, f3, Qd2 and g4. Against 6…Ng4, 7.Bg5 or 7.Bc1 keeps the bishop.",
    black: "…e5 with …Be6 and …Be7, or …e6 with …b5, or 6…Ng4 to chase the bishop. 6…b5? is too early: 7.Nd5 is good for White.",
  },
  "Sicilian Defense: Najdorf Variation, Lipnitsky Attack": {
    idea: "6.Bc4 points the bishop at e6 and f7. Black usually blunts it with …e6 and then hits it with …b5.",
    white: "After 6…e6, Bb3 or a4 (to stop …b5), then castle. Against 6…e5?!, 7.Nf5 is strong. Against 6…b5, 7.Bd5 hits the a8 rook: after …Nxd5 exd5, the d5 pawn cramps Black.",
    black: "…e6, then …Be7 and castle, and …b5 when it gains time on the bishop.",
  },
  "Sicilian Defense: Najdorf Variation, Opocensky Variation": {
    idea: "6.Be2 is the quiet Opocensky: White castles short and plays f4 or a queenside plan, hoping Black overreaches.",
    white: "After 6…e5, 7.Nb3, then Be3, castle and f4 or a4; 7.Nf5?! d5! frees Black's game with gain of time. After 6…e6, Be3 or castle.",
    black: "6…e5 is the main move, with …Be7, …Be6 and castling. 6…b5? 7.Nd5 is good for White.",
  },
  "Sicilian Defense: Najdorf Variation, Yates Variation": {
    idea: "6.Bd3 guards e4 with the bishop and keeps f4 possible. It is quiet: the bishop blocks the d-file, and Black has time to hit the centre.",
    white: "After 6…e5, drop the knight back with Nde2 or Nb3, then castle and f4. After 6…e6, f4 or castle, aiming for a kingside attack.",
    black: "6…e5 is the most direct: the d4 knight must move, and …Be7, castling and …b5 follow. 6…Nc6 and 6…g6 are also sound.",
  },
  "Sicilian Defense: Nyezhmetdinov-Rossolimo Attack": {
    idea: "3.Bb5 eyes the c6 knight and can take it to double Black's pawns. White avoids the Open Sicilian and plays a slower game.",
    white: "0-0, Re1 and c3 for d4, or Bxc6 followed by d3, h3 and Nc3, playing against the doubled c-pawns and keeping the position closed.",
    black: "Accept Bxc6 for the bishop pair. Either …g6, …Bg7 and …Nf6, or …e6 and …Nge7 to recapture on c6 with a knight. …d6 and …e5 give a solid dark-square set-up.",
  },
  "Sicilian Defense: O'Kelly Variation": {
    idea: "2…a6 is a waiting move. If White plays the normal 3.d4, Black follows with …Nf6 and …e5, and the knight on d4 has no b5 square.",
    white: "3.c3 or 3.c4, positions where …a6 is a wasted move. 3.c4 grabs space and stops …b5; 3.c3 builds a centre with d4.",
    black: "After 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3, play …e5 to hit the knight. Against 3.c3, hit e4 with …d5 or …Nf6. Against 3.c4, play …e6 and …Nc6.",
  },
  "Sicilian Defense: Old Sicilian": {
    idea: "2…Nc6 develops and adds control of d4. It leads to the Sveshnikov, Taimanov, Accelerated Dragon or Classical, depending on Black's next moves.",
    white: "3.d4 for the Open Sicilian, or avoid it with 3.Bb5 (Rossolimo), 3.Nc3 or 3.c3.",
    black: "After 3.d4 cxd4 4.Nxd4, choose …Nf6 (then …e5 or …d6), …e6 (Taimanov), …g6 (Accelerated Dragon) or …e5. Against 3.Bb5, …g6 or …e6 are solid.",
  },
  "Sicilian Defense: Open": {
    idea: "3.d4 opens the centre. White gets a lead in development and an open d-file; Black gets the central pawn majority and the c-file.",
    white: "After 3…cxd4 4.Nxd4, develop with Nc3, Be3 or Bc4 and castle. The knight on d4 is a target, so watch for …e5 and …Nxd4. c4 (Maróczy Bind) is an option against …g6.",
    black: "Choose …Nf6 (Sveshnikov or Classical), …e6 (Taimanov), …g6 (Accelerated Dragon) or …e5. Play down the c-file and aim for …d5 to free the game.",
  },
  "Sicilian Defense: Paulsen-Basman Defense": {
    idea: "4…Bc5 develops the bishop at once and hits the d4 knight. It is active but loose: Nb3, or Nc3 and Na4, can hit the bishop with gain of time.",
    white: "5.Be3 backs up the knight; 5.Nb3, hitting the bishop, and 5.Nc3 are playable too. 5.c3?! is too slow.",
    black: "…Qb6, hitting b2 and lining up on d4, against 5.Be3 or 5.Nc3; …Bb6 against 5.Nb3. Keep the queen off f6: 5.Nc3 Qf6?? or 5.Be3 Qf6?? lets White's knights jump in, and Black is losing.",
  },
  "Sicilian Defense: Prins Variation": {
    idea: "5.f3 defends e4 with a pawn rather than Nc3, keeping the c-pawn free so White can play c4 for a Maróczy Bind.",
    white: "Play c4, Nc3, Be3 and Be2 to clamp down on d5 and cramp Black. The f3 pawn also supports a later g4 if Black castles short.",
    black: "Strike at once with 5…e5, chasing the knight; with no knight on c3, …d5 becomes possible. Slow play lets White set up the bind with c4.",
  },
  "Sicilian Defense: Scheveningen Variation": {
    idea: "Black sets up the small centre with pawns on d6 and e6: solid, covering d5 and e5, with …a6, …Qc7, …Be7 and …Nc6 to come, and later …b5 or …d5.",
    white: "6.g4!, the Keres Attack, is the most testing: g5 will drive the f6 knight from the centre. 6.Be3 with f3, Qd2 and long castling is the calmer plan.",
    black: "Against 6.g4, …h6 slows the pawn down; …Be7?! or …Nc6?! lets g5 drive the knight back. Otherwise …a6, …Qc7, …Be7 and …Nc6, with …b5 and …Bb7 on the queenside.",
  },
  "Sicilian Defense: Smith-Morra Gambit": {
    idea: "2.d4 cxd4 3.c3 offers a pawn. After …dxc3 Nxc3, White has fast development and open c- and d-files against Black's queen and d6 pawn.",
    white: "Nc3, Nf3, Bc4, 0-0, Qe2 and Rd1, aiming at d6 and f7. Nd5 sacrifices and Nb5 jumps are typical. Against a careful defence the pawn is hard to win back.",
    black: "Accept and develop carefully: …Nc6, …e6, …d6, …a6 and …Nf6 or …Nge7, castling before opening lines. Declining with 3…Nf6 or 3…d5 leads to Alapin-type positions.",
  },
  "Sicilian Defense: Smith-Morra Gambit Accepted": {
    idea: "Black has taken the c3 pawn. White should recapture with the knight at once, and the gambit's whole idea is the time that knight gains.",
    white: "4.Nxc3: 4.Bc4?! cxb2 5.Bxb2 hands over a second pawn, and Black is clearly better. Then Nf3, Bc4, O-O and Qe2.",
    black: "After 4.Nxc3, …Nc6, …e6 and …d6, with …a6 and …Nf6 or …Nge7, and castle before opening lines. 4…e5?! leaves d5 and f7 weak: Bc4, Nf3 and Ng5 follow.",
  },
  "Sicilian Defense: Smith-Morra Gambit Declined, Alapin Formation": {
    idea: "3…Nf6 declines the pawn and hits e4. After 4.e5 Nd5 the position is the Alapin's 2.c3 Nf6 3.e5 Nd5 4.d4 cxd4, which your repertoire knows.",
    white: "4.e5 Nd5 at once, then 5.cxd4 or 5.Nf3. 4.cxd4? Nxe4 just drops the e-pawn, and 4.Bd3?! lets …dxc3 win a pawn.",
    black: "After 4.e5 Nd5, play as against the Alapin: …d6 and …Nc6 against e5, or …e6.",
  },
  "Sicilian Defense: Smith-Morra Gambit Declined, Center Formation": {
    idea: "3…e5 holds the d4 pawn with another pawn instead of taking on c3. White wins it back, and Black is left with a hole on d5.",
    white: "4.Nf3, hitting e5, then cxd4. 4.cxd4 exd4 is fine too: 5.Qxd4 takes back at once, or 5.Nf3 develops first and takes on d4 next.",
    black: "After 4.Nf3, defend with …Nc6: 4…dxc3?! 5.Nxc3 is a Smith-Morra where …e5 has weakened d5. After 4.cxd4, take back with …exd4.",
  },
  "Sicilian Defense: Smith-Morra Gambit Declined, Push Variation": {
    idea: "3…d3 gives the pawn back at once so that White can't gain time with Nxc3. White's c3 pawn now takes c3 from the queen's knight, but White keeps a free hand in the centre.",
    white: "Take with 4.Bxd3, then c4 and Nc3 for a Maróczy-style grip on d5, or Nf3 and castle.",
    black: "Develop with …Nc6, …d6, …g6 or …e5, and fight for d4: White has the centre but no lead in development.",
  },
  "Sicilian Defense: Smith-Morra Gambit Declined, Scandinavian Formation": {
    idea: "3…d5 hits e4 and gives the d4 pawn back. After 4.exd5 Qxd5 5.cxd4 it is the Alapin's 2.c3 d5 3.exd5 Qxd5 4.d4 cxd4 5.cxd4, with an isolated d-pawn for White.",
    white: "4.exd5 is best. 4.e5?, 4.cxd4? and 4.Qxd4?! all let Black take on c3 or e4 with a good game.",
    black: "Take back with 4…Qxd5, and after 5.cxd4 play …e5 or …Nc6.",
  },
  "Sicilian Defense: Taimanov Variation": {
    idea: "4…e6 keeps the d-pawn flexible and the dark-squared bishop free to go to b4. It is a flexible system built on …a6 and …Qc7.",
    white: "5.Nc3 with Be3, Qd2 or Qf3 and 0-0-0 (English Attack), or 5.Nb5 d6 6.c4 for a Maróczy bind.",
    black: "…a6, …Qc7 and …Nf6, with …Bb4 to pin the c3 knight. Swapping on d4 and playing …b5 gives queenside play, and …d5 frees the position.",
  },

  // ─── French ──────────────────────────────────────────────────────────────
  "French Defense": {
    idea: "1…e6 prepares …d5 with a solid pawn chain. The cost is the light-squared bishop on c8, which is shut in behind the e6 pawn.",
    white: "Build a centre with d4. Often e5 locks the centre and gives kingside space; then attack with f4–f5, Qg4 or a bishop on d3 aimed at h7.",
    black: "…d5, then hit White's pawn chain: …c5 against d4 and …f6 against e5. Pressure d4 with …Nc6 and …Qb6. Trade off the bad c8 bishop with …b6 and …Ba6 when possible.",
  },
  "French Defense: Advance Variation": {
    idea: "3.e5 locks the centre and gains kingside space. The fight is over the d4 pawn, the base of White's chain.",
    white: "c3 and Nf3 to hold d4, then Bd3 or Be2 and kingside play. Black's …Qb6 hits b2 and d4, so keep them covered.",
    black: "…c5, …Nc6, …Qb6 and …Nge7–f5 pile up on d4; …f6 later attacks e5. Trap: after Bd3 and …cxd4 cxd4, …Nxd4?? Nxd4 Qxd4 loses the queen to Bb5+, so …Nxd4 just drops a piece.",
  },
  "French Defense: Advance Variation, Euwe Variation": {
    idea: "5…Bd7 develops the bishop before anything else, ready for …Qb6, …Rc8 or …Nge7. It keeps Black's options open.",
    white: "Be2 and castle, with Na3–c2 to add a guard to d4. Don't hurry: the e5 pawn gives you space, and Black has to find a plan first.",
    black: "…Nge7 heading for f5 or g6, then more pressure on d4. …f6 later hits e5.",
  },
  "French Defense: Advance Variation, Extended Bishop Swap": {
    idea: "3…Bd7 aims for …a6 and …Bb5, swapping off Black's bad light-squared bishop before …c5.",
    white: "Develop with Nf3. 4…Bb5? loses the bishop to 5.Bxb5+, as nothing guards b5. If Black spends moves on …a6 and …Bb5, let the bishops swap and use the time.",
    black: "…a6 first, then …Bb5. Or play …c5 and …Nc6, which leads back to the main Advance lines.",
  },
  "French Defense: Advance Variation, Lputian Variation": {
    idea: "6…Nh6 brings the knight towards f5 by way of h6, leaving e7 free for the bishop. From f5 it hits d4.",
    white: "7.b4 gains space, and after …cxd4 cxd4 Nf5, Bb2 guards d4. Then h4, with g4 to chase the knight. Don't take on h6 while your bishop guards b2: …Qxb2 wins a pawn.",
    black: "…cxd4 and …Nf5, then …Bd7 and castle.",
  },
  "French Defense: Advance Variation, Main Line": {
    idea: "6.a3 prepares b4, which gains space and asks Black to decide about the c5 pawn. It also takes b4 away from Black's knight and bishop.",
    white: "b4 if Black allows it, then Bb2 and Bd3 or Be2. Against …cxd4, take back with the pawn and bring the knight to c3 and a4 to hit the queen. If Black closes the queenside with …c4, the knight goes to d2 and you play on the kingside.",
    black: "…Nh6 heading for f5, …a5 to stop b4, …c4 to lock the queenside, or the quiet …Bd7.",
  },
  "French Defense: Advance Variation, Paulsen Attack": {
    idea: "5.Nf3 adds a third guard to d4, after the c3 pawn and the queen. Black piles up on it with …Qb6 or …Bd7 and a knight on f5.",
    white: "Against …Qb6, a3 prepares b4 and keeps the knight off b4. Against …Bd7, Be2 and Na3–c2 hold d4. Keep d4 guarded before you start anything on the kingside.",
    black: "…Qb6 or …Bd7, then …Nge7–f5 or …Nh6–f5 against d4, and …f6 later against e5.",
  },
  "French Defense: Advance Variation, Wade Variation": {
    idea: "5…Bd7 gets ready for …Bb5, swapping off Black's bad light-squared bishop while the queen is already on b6.",
    white: "6.a3, and after 6…Bb5, 7.Bxb5+ Qxb5 8.b4 gains space. If Black then takes on d4, recapture with the c-pawn, and Nc3 hits the queen. 6…Nc6 leads back to the main line.",
    black: "6…Bb5 swaps off the bad bishop. After 8.b4, …cxd4 cxd4 opens the c-file.",
  },
  "French Defense: Exchange Variation": {
    idea: "3.exd5 exd5 gives a symmetrical structure with an open e-file. The c8 bishop is freed, so Black's usual French problem disappears.",
    white: "Develop quickly with Bd3, Nf3, 0-0 and Re1, and use the e-file. c4 creates an isolated d-pawn position if White wants more tension.",
    black: "Easy development: …Bd6, …Nf6 or …Ne7, …Bg4 or …Bf5, and castle. The position is level; castling queenside is an option for a sharper game.",
  },
  "French Defense: Exchange Variation, Monte Carlo Variation": {
    idea: "4.c4 hits d5 and aims for an isolated d-pawn for White: open lines and quick development in return for a weak pawn.",
    white: "Nc3 and Nf3, then Bd3 or Be2 and castle. If Black takes on c4, take back with the bishop and keep the pieces active.",
    black: "…Nf6 and …Bb4 or …Be7, and castle. If White ends up with an isolated pawn on d4, put a knight on d5 in front of it. 4…Bb4+ first is just as good. Swap pieces: the isolated pawn grows weaker as the board empties.",
  },
  "French Defense: Franco-Sicilian Defense": {
    idea: "After 1.e4 c5 2.d4, 2…e6 declines to take on d4 at once and keeps French-style …d5 ideas, avoiding a Smith-Morra Gambit.",
    white: "3.Nf3 cxd4 4.Nxd4 gives an Open Sicilian. 3.d5 grabs space and gives a Benoni structure after …exd5 exd5. 3.c3 leads to the Alapin Sicilian, 1.e4 c5 2.c3 e6 3.d4.",
    black: "Answer Nf3 with …cxd4 for a normal Open Sicilian, or play …d5 for French-type positions. Against 3.d5, …exd5 exd5 and …d6 with …Nf6 and …g6.",
  },
  "French Defense: King's Indian Attack": {
    idea: "2.d3 avoids the main lines. White sets up d3, Nd2, Ngf3, g3, Bg2 and 0-0, then pushes e5 for a kingside attack.",
    white: "After e5, attack with Nf1–h2–g4, h4–h5 and Bf4. The e5 pawn is a wedge that cramps Black's kingside.",
    black: "…d5, …c5, …Nc6, …Nge7 and …0-0, then a queenside pawn storm with …b5–b4 and …a5–a4. It is a race: Black's queenside against White's kingside.",
  },
  "French Defense: Knight Variation": {
    idea: "2.Nf3 delays d4, keeping options such as a King's Indian Attack with d3, or transposing to normal French lines later.",
    white: "Answer …d5 with 3.Nc3, 3.e5 or 3.exd5, or play d3, g3 and Bg2 (King's Indian Attack). d4 can still transpose to the main lines.",
    black: "2…d5 and the normal French plan. If White pushes e5 without d4, hit it with …c5, …Nc6, …Qc7 and …f6.",
  },
  "French Defense: La Bourdonnais Variation": {
    idea: "2.f4 grabs kingside space and supports a later e5, but weakens White's dark squares and the g1–a7 diagonal.",
    white: "Nf3, then e5 and d4 for an Advance French with f4 already played, or d3 and a King's Indian Attack set-up. f4–f5 is the long-term attacking idea.",
    black: "2…d5, and if 3.e5, then …c5, …Nc6 and …Qb6 to aim at d4 and g1. The weakened dark squares give Black good piece play.",
  },
  "French Defense: Marshall Gambit": {
    idea: "3…c5 hits d4 before Black has developed. It opens the position while Black's king is still in the centre, and White can exploit it at once.",
    white: "4.exd5 exd5, then Bb5+ (dxc5 is playable too): Black's d5 pawn and king are both exposed, and White is clearly better. 4.Nf3? and 4.dxc5? let Black off: after 4.dxc5, …d4 hits the knight.",
    black: "3…c5 is the problem: prefer 3…Nf6 or 3…Bb4. If you are here, after 4.exd5 exd5 5.Bb5+ block with …Nc6 and develop fast.",
  },
  "French Defense: Mediterranean Defense": {
    idea: "2…Nf6 hits e4 with the knight instead of a pawn. White can push 3.e5, and the knight has to move again.",
    white: "3.e5 Nd5 4.c4 chases the knight a second time and builds a big centre. After 4…Nb6, develop with Nf3, Nc3 and Bd3.",
    black: "…Nd5, and after c4, …Ne7 or …Nb6. Then …d6 or …d5 hits back at the centre.",
  },
  "French Defense: Normal Variation": {
    idea: "2.d4 builds a full pawn centre. Black's main answer is 2…d5, hitting e4, and White then decides how to meet the attack on e4.",
    white: "After 2…d5, 3.e5 locks the centre and gains space on the kingside; 3.Nc3 and 3.Nd2 defend e4 instead. Against slower second moves, develop with Nf3 and Bd3 and keep the centre.",
    black: "2…d5 is the main move. 2…c5 3.c3 leads to an Alapin Sicilian, and 2…b6 or 2…d6 give White more space and a clearly better game.",
  },
  "French Defense: Paulsen Variation": {
    idea: "3.Nc3 defends e4 with the knight. Black chooses the Winawer (…Bb4), the Classical (…Nf6) or the Rubinstein (…dxe4).",
    white: "Against …Bb4, e5 and a3 to win the bishop pair; Qg4 attacks g7. Against …Nf6, Bg5 or e5. Against …dxe4, Nxe4 and quick development.",
    black: "Pin with …Bb4 and accept …Bxc3 to double White's c-pawns, or play …Nf6 to pressure e4. …dxe4 gives up the centre for a solid, freer game.",
  },
  "French Defense: Queen's Knight": {
    idea: "2.Nc3 develops before d4. After 2…d5, White can transpose with 3.d4 or play 3.Nf3 (Two Knights).",
    white: "Transpose to main lines with d4, or keep it quiet with Nf3 and d3, aiming for e5 later.",
    black: "2…d5 and the normal French plan. If White avoids d4, hit e4 with …dxe4 or …Nf6, or grab space with …d4.",
  },
  "French Defense: Schlechter Variation": {
    idea: "3.Bd3 defends e4 with the bishop. It is playable but slightly clumsy: the bishop can be hit and it blocks White's queen's view of d4.",
    white: "Ne2 and c3 to support d4, and castle quickly. The bishop on d3 points at h7 if Black castles short.",
    black: "3…c5 hits d4 at once, or …dxe4 Bxe4 …Nf6 gains time on the bishop. Both give Black easy play.",
  },
  "French Defense: St. George Defense": {
    idea: "2…a6 gets ready for …b5 and …Bb7, a fianchetto on the queenside, before Black commits in the centre.",
    white: "Develop with Nf3, Bd3 and castling, and keep the centre. If Black plays …d5, e5 gives an Advance structure.",
    black: "…d5 is the best reply and leads to French structures. …b5 and …Bb7, with …c5 to hit the centre from the side, is riskier and leaves White clearly better.",
  },
  "French Defense: Steiner Variation": {
    idea: "2.c4 hinders …d5, but leaves d4 and d3 weak and invites Black to open the centre.",
    white: "Nc3 and Nf3 with a grip on d5. If …d5 comes, exchange on d5 and play for open lines and quick development.",
    black: "2…d5 opens the position. Recapture on d5 and develop freely with …Nf6, …Nc6 and …Bc5 or …Bb4, aiming at the weak d4 square.",
  },
  "French Defense: Tarrasch Variation": {
    idea: "3.Nd2 defends e4 without allowing the …Bb4 pin. The c-pawn stays free to support d4 with c3.",
    white: "c3, Ngf3 or Ne2 and Bd3. If Black gets an isolated d-pawn after …c5, blockade d4 and trade pieces. If the centre locks after e5, attack on the kingside.",
    black: "3…c5 opens the centre, often accepting an isolated d-pawn with active pieces. 3…Nf6 4.e5 Nfd7 gives a locked chain: then …c5, …Nc6, …Qb6 and …f6.",
  },
  "French Defense: Two Knights Variation": {
    idea: "2.Nf3 d5 3.Nc3 develops both knights before deciding on d4, keeping e5 and exd5 options open.",
    white: "e5 to cramp Black, then d4 for main-line French positions, or exd5 for open play. Developing quickly is the priority.",
    black: "3…Nf6 heads for normal French play; if 4.e5, …Nfd7 and …c5. 3…d4 grabs space and gains time on the c3 knight.",
  },
  "French Defense: Winawer Variation": {
    idea: "3…Bb4 pins the c3 knight to the king, so …dxe4 is a threat. White usually closes the centre with 4.e5, and Black hits d4 with …c5, ready to give the bishop for the knight. Your repertoire plays 3.e5 instead.",
    white: "4.e5 is the main line: after …c5 5.a3 Bxc3+ 6.bxc3 Ne7, play Qg4 against g7. Quiet moves such as 4.a3? or 4.Bd2?! let Black take on e4.",
    black: "Against 4.e5, …c5 and …Ne7, and take on c3 only when a3 asks: 4…Bxc3+? at once hands over the dark-squared bishop before a3 has cost White a move. Against 4.Bd3, …dxe4 or …c5; 4…Nf6? runs into 5.e5.",
  },

  // ─── Caro-Kann ───────────────────────────────────────────────────────────
  "Caro-Kann Defense": {
    idea: "1…c6 prepares …d5 supported by the c-pawn. Unlike the French, the c8 bishop can get out (…Bf5 or …Bg4) before …e6 closes it in.",
    white: "Build a centre with d4, then choose: e5 (Advance) for space, Nc3 or Nd2 for quick development, or exd5 for a calmer structure.",
    black: "…d5, develop the c8 bishop outside the pawn chain, then …e6, …Nd7 and …Ngf6 for a very solid position. Later free the game with …c5 or …e5.",
  },
  "Caro-Kann Defense: Accelerated Panov Attack": {
    idea: "2.c4 hits d5 before Black plays …d5, aiming for open positions where White's pieces are more active.",
    white: "After 2…d5 3.exd5 cxd5 4.cxd5, Black wins the pawn back. Develop quickly with Nc3, Nf3 and d4, often reaching Panov-type isolated d-pawn positions.",
    black: "2…d5 3.exd5 cxd5 4.cxd5 Nf6 regains the pawn. 2…e5 is a playable alternative: it fixes White's d-pawn and grabs the dark squares around d4.",
  },
  "Caro-Kann Defense: Advance Variation": {
    idea: "3.e5 gains space and takes f6 from Black's king's knight. Unlike the French, Black gets the bishop out to f5 before …e6, then hits d4 with …c5.",
    white: "Calmly with the Short set-up: Nf3, Be2 and castle, then Be3 against an early …c5, and often c4 against …c5 once you have castled. Or aggressively with Nc3 and g4 or h4 to chase the f5 bishop and gain kingside space. Against 3…c5, c3 holds d4 as in the French.",
    black: "…Bf5, …e6, then …c5 against d4, with …Nc6 and …Qb6, which hits b2 and lines up behind the c5 pawn. Knights go to e7 and d7 or c6. Keep an escape route for the f5 bishop against h4 or g4.",
  },
  "Caro-Kann Defense: Advance Variation, Botvinnik-Carls Defense": {
    idea: "3…c5 hits d4 at once, moving the c-pawn a second time. Black gets a French Advance structure in which the c8 bishop can still come out.",
    white: "c3 holds d4, and Be2 before Nf3 stops …Bg4 from pinning the knight. Castle, and if Black's queen comes to b6 while the c5 pawn is still there, take on c5 and gain time on the queen or bishop with b4 or Be3. 4.dxc5 is the sharper main line.",
    black: "…Nc6 and …Bf5 before …e6. …Qb6 hits b2 and lines up behind the c5 pawn against d4, and …cxd4 opens that line. After 4.c3, 4…e6 is playable, but it gives a French a tempo down with the bishop shut in.",
  },
  "Caro-Kann Defense: Advance Variation, Short Variation": {
    idea: "4.Nf3 develops quietly: Nf3, Be2 and castle, with no early pawn storm. White's edge is the space that e5 gives.",
    white: "Be2 rather than Bd3, which lets Black swap off the f5 bishop. Against an early …c5, Be3 guards d4, and after …Qb6, Nc3 leaves b2 as bait: …Qxb2 is met by Qb1, or after castling by Qe1 and Rb1. Once you have castled, c4 is often the best answer to …c5. After …e6, Nh4?? drops the knight to …Qxh4 while the queen is on d8 and nothing stands on e7.",
    black: "…e6, then …c5 and …Nc6 against d4, with …Qb6 hitting b2, or a slower set-up with …Nd7, …Ne7 and …h6. After 6.Be3 Qb6 7.Nc3 Nc6 8.O-O, …cxd4? loses material: Nxd4 hits the f5 bishop and opens your bishop's line to the queen. …Bg6 before castling costs time.",
  },
  "Caro-Kann Defense: Breyer Variation": {
    idea: "2.d3 is a quiet move aiming for a King's Indian Attack set-up instead of a direct central fight.",
    white: "Nd2, Ngf3, g3, Bg2 and 0-0, then e5 or a slow kingside build-up.",
    black: "Take the centre with …d5 and …e5, and develop naturally with …Nf6, …Bd6 or …Bc5, and …0-0. Black has a free hand.",
  },
  "Caro-Kann Defense: Endgame Offer": {
    idea: "2.Nf3 d5 3.d3 is a quiet King's Indian Attack set-up. If Black plays …dxe4 dxe4, the queens can come off and White's king is stuck in the centre.",
    white: "g3, Bg2, Nbd2 and 0-0 in King's Indian Attack style. White accepts that …dxe4 and a queen trade leads to a level endgame.",
    black: "…dxe4 dxe4 Qxd1+ Kxd1 gives a safe, level endgame; White can no longer castle, but with queens off that matters little. Or keep queens on with …Bg4, …e6 and …Nf6.",
  },
  "Caro-Kann Defense: Exchange Variation": {
    idea: "3.exd5 cxd5 gives a symmetrical structure. Without c4 (the Panov), White aims for a quiet game with c3 and Bd3.",
    white: "Bd3, c3, Bf4, Nf3, Nbd2 and Qc2, aiming at h7 and the kingside. A knight can go to e5.",
    black: "…Nc6, …Nf6, …Bg4 and …e6. A good long-term plan is the minority attack …b5–b4 against White's c3 pawn.",
  },
  "Caro-Kann Defense: Hillbilly Attack": {
    idea: "2.Bc4 aims at f7, but runs straight into …d5. It is an offbeat line that relies on tricks.",
    white: "After …d5, exchange with 3.exd5 cxd5, then retreat the bishop or check on b5 and develop quickly. Retreating 3.Bb3 at once lets …dxe4 give Black the better game.",
    black: "2…d5 gains time on the bishop and takes the centre. Develop normally and don't panic about f7; …e6 and …Nf6 cover it.",
  },
  "Caro-Kann Defense: Maróczy Variation": {
    idea: "3.f3 supports e4 with a pawn to keep a big centre, but it takes the f3 square from the knight and weakens the dark squares.",
    white: "Nc3, Be3, Qd2 and Bd3, keeping the big centre. If …dxe4 fxe4, use the half-open f-file and the extra central pawn.",
    black: "3…e6 followed by …c5 attacks d4, or …g6 and …Bg7 aims at d4 and the weakened dark squares. Pressure on the g1–a7 diagonal with …Qb6 is common.",
  },
  "Caro-Kann Defense: Modern Variation": {
    idea: "3.Nd2 (like 3.Nc3) usually leads to 3…dxe4 4.Nxe4, after which Black chooses …Bf5, …Nd7 or …Nf6.",
    white: "Against …Bf5, chase the bishop with Ng3, h4 and h5, gain space and often castle queenside. Against …Nd7, develop quickly with Bc4 or Nf3 and aim at e6.",
    black: "…Bf5, …e6, …Nd7 and …Ngf6, then …c5 or …Qc7 and castle. …Nd7 first prepares …Ngf6 without doubled pawns after a knight swap.",
  },
  "Caro-Kann Defense: Panov Attack": {
    idea: "4.c4 hits d5 again. Once the c- and d-pawns are swapped, White usually has an isolated d-pawn: open lines and attacking chances in return for a long-term weakness. Your repertoire plays 3.e5 instead.",
    white: "Nc3 and Nf3, then Bd3 or cxd5 and an attack with the pieces. Against 4…Bf5?!, Qb3 hits b7, which the c8 bishop no longer guards. Against 4…Nc6, 5.c5?! lets …e5 break the centre.",
    black: "4…Nf6 is the main move, then …e6 with …Bb4 or …Be7, or …Nc6 and …Bg4 against Nf3. Once White's d4 pawn is isolated, put a knight on d5 in front of it and swap pieces.",
  },
  "Caro-Kann Defense: Two Knights Attack": {
    idea: "2.Nf3 d5 3.Nc3 develops both knights first. The usual answer is …Bg4, and after h3 Black often gives up the bishop for the knight.",
    white: "h3 to ask the g4 bishop to decide. After …Bxf3, recapture with the queen and use the bishop pair with g3, Bg2 and 0-0, or open the position with d4.",
    black: "3…Bg4 4.h3 Bxf3 5.Qxf3 e6, then …Nf6, …Nbd7 and …Be7. The light-square pawns on c6, d5 and e6 make a solid wall.",
  },

  // ─── Scandinavian ────────────────────────────────────────────────────────
  "Scandinavian Defense": {
    idea: "1…d5 challenges e4 at once. After 2.exd5, Black recaptures with the queen (…Qxd5) or the knight (…Nf6) and aims for a solid Caro-Kann-like set-up.",
    white: "2.exd5, then Nc3 to gain time on the queen, d4, Nf3 and quick development. Use the lead in development and extra space.",
    black: "Get the queen to safety (a5, d6 or d8), then …Nf6, …c6, …Bf5 or …Bg4, and …e6. A solid structure with few weaknesses.",
  },
  "Scandinavian Defense: Anderssen Counterattack": {
    idea: "4…e5 hits d4 at once and frees Black's pieces, but if the centre opens, the e-file leads to Black's own king.",
    white: "5.Nf3 hits e5 a second time and keeps the queens on. 5.dxe5?! lets Black win the pawn back with …Bb4 and swap queens.",
    black: "Swap on d4 and develop fast with …Be6 and …Nc6; Black hopes the open lines make up for the exposed king.",
  },
  "Scandinavian Defense: Anderssen Counterattack, Goteborg System": {
    idea: "5.Nf3 adds a second attacker on e5, so Black has to decide about the pawn at once.",
    white: "After 5…exd4, take back with the queen, which stands well in the centre. After 5…Bg4, Bc4 aims at f7, and after 5…e4, Ng5 wins the pawn.",
    black: "5…exd4 6.Qxd4 Be6 is the best try. 5…Bg4?! leaves f7 weak, and 5…e4?! drops the pawn to Ng5.",
  },
  "Scandinavian Defense: Blackburne Gambit": {
    idea: "Black has given a pawn for quick development: the c6 knight and the half-open c- and d-files come into play at once.",
    white: "4.Nf3, then Nc3 and Bb5 against …e5, or Be2 against …Bg4. Develop and castle; the extra pawn tells once your pieces are out.",
    black: "…e5 and …Nf6, then …Bd6 and castle. Black has to keep the initiative going.",
  },
  "Scandinavian Defense: Blackburne-Kloosterboer Gambit": {
    idea: "2…c6 offers a pawn: after 3.dxc6 Nxc6 Black gets quick development. It is dubious; White can keep the extra pawn with careful play.",
    white: "3.dxc6 Nxc6, then Nf3, d3 or d4, and develop quietly to keep the pawn. 3.d4 cxd5 transposes to a Caro-Kann Exchange structure.",
    black: "After 3.dxc6 Nxc6, develop fast with …e5, …Nf6 and …Bc5 or …Bf5. You must play actively; the extra development is your only compensation.",
  },
  "Scandinavian Defense: Boehnke Gambit": {
    idea: "Black gives up the e-pawn for quick development; the bishop on e6 and the open e-file are the compensation.",
    white: "Nf3 and d4, then Be2 or Bd3 and castle. You are a pawn up, and a quiet set-up keeps it.",
    black: "…Nf6 and …c5 to hit d4, then …Nc6 and castle, using the open lines.",
  },
  "Scandinavian Defense: Bronstein Variation": {
    idea: "5…a6 takes b5 from White's knights, so the queen on d6 is safe from Nb5, and prepares …b5.",
    white: "6.g3, then Bg2 and Bf4 to hit the queen with the g3 pawn guarding the bishop. Against …Bg4, h3 first.",
    black: "…Bg4 or …Nc6, then …e6 and castle. The queen has to watch out for Bf4.",
  },
  "Scandinavian Defense: Classical Variation": {
    idea: "5…Bf5 develops the bishop outside the pawn chain before …c6 and …e6, Caro-Kann style.",
    white: "6.Bd2, so that a knight jump from c3 uncovers an attack on the queen. After 6…c6 7.Bc4 you reach the main line: against …e6, Nd5 hits the queen, and against …Qc7, Ne5.",
    black: "…c6, …e6 and …Nbd7. Watch for Nd5: if …cxd5, the queen falls to Bxa5.",
  },
  "Scandinavian Defense: Gubinsky-Melts Defense": {
    idea: "3…Qd6 puts the queen on a central square, away from the Bd2-and-Nd5 tricks that hit it on a5, though it can still be chased by Nb5 or Bf4.",
    white: "d4, Nf3, and develop; Nb5 or Bf4 gain time on the queen. Set-ups with g3/Bg2 or Be3, Qd2 and 0-0-0 are both common.",
    black: "…Nf6, then …a6 (to stop Nb5) or …c6, then …Bg4 or …Bf5, …e6 and castle short. The queen on d6 covers c7 and e5.",
  },
  "Scandinavian Defense: Kloosterboer Gambit": {
    idea: "3…e5 offers a second pawn: Black wants a bishop on b7 and quick development.",
    white: "4.cxb7 Bxb7 5.Nf3: you are two pawns up, and the knight blocks the long diagonal. Develop and castle; giving one pawn back is fine if it gets your pieces out.",
    black: "…Bxb7, …Nc6 and quick development, aiming at White's king along the open diagonals.",
  },
  "Scandinavian Defense: Lasker Variation": {
    idea: "6.h3 asks the g4 bishop at once. Without …c6 the queen can't drop back to c7, so a chase gains White a lot of time.",
    white: "After 6…Bh5, 7.g4 Bg6 8.Ne5, and Nc4 hits the queen. After 6…Bxf3, 7.Qxf3 hits b7. 6…Qh5? loses to 7.hxg4: if …Qxh1, the queen is trapped in the corner.",
    black: "6…Bxf3 7.Qxf3 c6 is the safest: Black gives up the bishop pair but stays solid. After 6…Bh5 7.g4 Bg6 8.Ne5, …e6 is the best try, and …Nbd7 is playable.",
  },
  "Scandinavian Defense: Main Line": {
    idea: "3…Qa5 puts the queen on a5, out of harm's way and ready to pin the c3 knight once White plays d4. Black aims for a Caro-Kann-like set-up with …c6, …Bf5 and …e6.",
    white: "d4, Nf3, Bc4 and Bd2, threatening Nd5 with a discovered attack on the queen. Castle and use the lead in development.",
    black: "…Nf6, …c6 (giving the queen the c7 retreat), …Bf5 or …Bg4, …e6 and …Nbd7. Watch Bd2 with Nd5 or b4 tricks against the queen on a5.",
  },
  "Scandinavian Defense: Main Line, Mieses Variation": {
    idea: "4…Nf6 is Black's most natural set-up: the knight comes out before …c6, …Bf5 or …Bg4 decide where the c8 bishop goes.",
    white: "5.Nf3, then Bc4 and Bd2. Against …Bg4, h3 at once; after …Bh5, g4 and Ne5 chase the bishop. Against …c6 and …Bf5, Bd2 sets up a knight jump to d5 that uncovers an attack on the queen.",
    black: "…c6 first, giving the queen a way back to c7, then …Bf5 and …e6. Playing …Bg4 before …c6 is risky: the queen has no way back to c7 when Ne5 and Nc4 hit it.",
  },
  "Scandinavian Defense: Marshall Variation": {
    idea: "Black takes back on d5 with the knight, so the queen stays at home, but the knight on d5 can be kicked by c4.",
    white: "4.Nf3, then Be2 and castle; c4 comes when it kicks the knight with gain, for example after …Nc6 or …g6. 4.c4 at once is also possible.",
    black: "…Bg4 or …g6 to put pressure on d4, or …Bf5 and …e6 for a solid set-up.",
  },
  "Scandinavian Defense: Mieses-Kotrč Variation": {
    idea: "2…Qxd5 recaptures with the queen at once. White will gain a tempo with Nc3; Black accepts that in return for a clean, solid position.",
    white: "3.Nc3 hits the queen; then d4, Nf3 and fast development. 3.d4 or 3.Nf3 are calmer alternatives.",
    black: "After 3.Nc3, retreat to a5, d6 or d8, then …Nf6, …c6, …Bf5 or …Bg4, and …e6. Don't move the queen again unless you have to.",
  },
  "Scandinavian Defense: Modern Variation": {
    idea: "2…Nf6 delays recapturing on d5, planning …Nxd5 so the queen doesn't come out early.",
    white: "3.d4 Nxd5 4.Nf3 is the simple way, then Be2 and castling; c4 kicks the knight when it gains time. Holding the pawn with 3.c4 lets Black open lines with …c6 or …e6 for quick development.",
    black: "Regain the pawn with …Nxd5 (…Bg4 first is also possible after 3.d4), then pressure d4 with …g6, …Bg7 and …Nc6. Against c4 tries, develop fast rather than chasing material.",
  },
  "Scandinavian Defense: Modern Variation, Gipslis Variation": {
    idea: "4…Bg4 pins the f3 knight, adding pressure on d4 before White has castled.",
    white: "5.Be2 and castling is the safe way, with h3 to ask the bishop; 5.c4 is sharper. After …Bh5, c4 kicks the knight and Nc3 follows.",
    black: "…e6, …Be7 and castle, or …Nc6 to hit d4. When c4 comes, the knight drops back to b6 or f6.",
  },
  "Scandinavian Defense: Portuguese Gambit": {
    idea: "3…Bg4 hits White's queen and leaves the d5 pawn for later, hoping for quick development if White holds on to it.",
    white: "4.Bb5+ first. After 4…Nbd7 5.Be2 Bxe2 6.Qxe2, the d7 knight blocks the d-file, so Black has to take back on d5 with the other knight, and c4 kicks it. After 4…c6 5.dxc6 you are a pawn up. Holding the pawn with 4.f3 is sharper.",
    black: "…Nbd7 and …Nxd5, then …e6 and …Be7: solid but a little cramped. …c6 gives a pawn for development.",
  },
  "Scandinavian Defense: Portuguese Gambit, Elbow Variation": {
    idea: "4…c6 blocks the check with a pawn and offers it for quick development.",
    white: "5.dxc6. After 5…Nxc6, 6.Nf3 blocks the bishop's attack on your queen; after 5…bxc6, 6.Be2 does the same. Either way you are a pawn up.",
    black: "Take back on c6, and …Qb6 hits d4 and the b5 bishop; the pawn is gone for good.",
  },
  "Scandinavian Defense: Portuguese Gambit, Lusophobe Variation": {
    idea: "5.Be2 shields White's queen and offers a swap of bishops. With the knight on d7, Black's queen can't take back on d5.",
    white: "After 5…Bxe2 6.Qxe2 Nxd5, 7.c4 kicks the knight; then Nf3, castle, Nc3 and Bf4.",
    black: "5…Bxe2, then …Nxd5, …e6, …Be7 and castle. The d7 knight is passive, so free the game with …c5 later.",
  },
  "Scandinavian Defense: Richter Variation": {
    idea: "Black fianchettoes the f8 bishop to press on d4 from g7.",
    white: "After 3…Nxd5 4.Nf3 g6, 5.c4 kicks the knight; Nc3, Be2 and castling follow, and if …Nc6 hits d4, d5 kicks that knight too. After 3…g6 without …Nxd5, 4.c4 keeps the extra pawn.",
    black: "…Bg7 and …O-O, then …Bg4 to press on d4. …Nc6 runs into d5.",
  },
  "Scandinavian Defense: Schiller-Pytel Variation": {
    idea: "4…c6 gives the queen a way back to c7 and covers b5, so Nb5 no longer hits it.",
    white: "5.Nf3, then Ne5 after …Nf6, or h3 against …Bg4. Nc4 can still hit the queen, but don't play Bf4 while nothing guards f4: …Qxf4 takes it.",
    black: "…Nf6 first, then …Bf5, …e6 and …Nbd7. …Bg4 before …Nf6 runs into h3 and g4.",
  },
  "Scandinavian Defense: Valencian Variation": {
    idea: "3…Qd8 retreats the queen all the way home: very safe, but White gets a clear lead in development and space.",
    white: "d4, Nf3, Bc4 or Bd3, and castle. Use the space and development lead before Black finishes setting up.",
    black: "…Nf6, …c6, …Bf5 or …Bg4, …e6 and …Nbd7: a Caro-Kann-like position. Be patient; the position is solid but passive.",
  },
  "Scandinavian Defense: Valencian Variation, Ilundain Variation": {
    idea: "5…c6 covers b5 and d5 and keeps the choice between …Bf5 and …Bg4.",
    white: "6.Bc4 and castle, then Re1 and Bf4 or Bg5. If …b5 hits the bishop, drop it back to d3. Against …Bg4?, Ne5! hits the bishop, and if …Bxd1, Bxf7 is mate.",
    black: "…b5 to kick the bishop, or …Bf5, then …e6 and …Nbd7: a Caro-Kann-like set-up.",
  },
  "Scandinavian Defense: Valencian Variation, Main Line": {
    idea: "With the queen back on d8, Black pins the f3 knight to put pressure on d4.",
    white: "6.h3 asks the bishop. After 6…Bh5, 7.g4 Bg6 8.Ne5 chases it, with Bg2 or h4–h5 to follow. After 6…Bxf3, 7.Qxf3 hits b7, and the bishop pair is yours.",
    black: "6…Bxf3 7.Qxf3 c6 and …e6 is solid. Keeping the bishop with …Bh5 lets White's pawns gain time.",
  },

  // ─── Alekhine ────────────────────────────────────────────────────────────
  "Alekhine Defense": {
    idea: "1…Nf6 tempts White's pawns forward to chase the knight, then attacks the centre they have built.",
    white: "Push 2.e5 and take space; 3.d4 builds the centre behind it. Then c4 can chase the knight again, or 4.Nf3 develops first and keeps c4 for when it gains time.",
    black: "After 2.e5 Nd5 3.d4, …d6 hits the head of the chain. Then develop quickly and keep pressing on e5 and d4.",
  },
  "Alekhine Defense: Normal Variation": {
    idea: "2…Nd5 puts the knight in the centre. It stands well there, but c4 can kick it again, and Black has to hit White's e5 pawn soon or be cramped.",
    white: "3.d4 takes the centre and keeps c4 in hand. 3.c4 Nb6 4.d4 is the more direct route to the same big centre.",
    black: "3…d6 at once hits e5. 3…Nc6 and 3…b5 lose material.",
  },
  "Alekhine Defense: Modern Variation": {
    idea: "4.Nf3 develops before pushing more pawns. White keeps a space edge with the pawn on e5, and plays c4 when it kicks the knight with gain.",
    white: "Against …Bg4, Be2; after …e6, castle, then c4. Against …g6, c4 comes before castling, and exd6 before Black's pieces gang up on e5. Against …dxe5, take back with the knight.",
    black: "4…Bg4 pins the knight that guards d4, 4…g6 brings the bishop to g7, and 4…dxe5 gives Black a half-open d-file. After 4…dxe5 5.Nxe5, …Nd7?! runs into Nxf7.",
  },
  "Alekhine Defense: Modern Variation, Main Line": {
    idea: "4…Bg4 pins the f3 knight, which guards d4 and e5. Black plays …e6, …Be7 and often …Nc6, and swaps on f3 when it hurts White's centre.",
    white: "5.Be2 breaks the pin; against …e6, castle, then c4 kicks the knight. 5.h3?! Bxf3 6.Qxf3 dxe5 is too early. Once Black has played …Nc6 and …Nb6, swap with exd6 and push d5; against …Nde7, take on d6 and develop with Nc3.",
    black: "…e6 and …Be7, with …Nc6 to add pressure on d4; against c4 the knight goes back to b6, or to e7 once …Nc6 is in. After …dxe5 Nxe5 Bxe2 Qxe2 e6, Qb5+ hits b7.",
  },
  "Alekhine Defense: Modern Variation, Flohr Variation": {
    idea: "5…c6 backs up the d5 knight and gives it c7 to drop back to. Black waits for White to commit before deciding where the pieces go.",
    white: "6.c4 at once, then Nbd2, so that …Bxf3 is met by Nxf3; Ng5 is the sharper choice. Castling or h3 first lets Black swap on f3 and hit e5.",
    black: "…Nb6 against c4, then …Bxf3 and …dxe5 to free the game, or …N8d7 and …e6.",
  },
  "Alekhine Defense: Modern Variation, Larsen Variation": {
    idea: "4…dxe5 swaps on e5 at once. White's knight takes back on a strong central square, and Black's pieces get room.",
    white: "5.Nxe5. Against …c6 or …g6, Be2 and castle, then c4 when it gains time; against …Bf5, c4 at once. Against 5…Nd7?!, the Nxf7 sacrifice drives Black's king into the open.",
    black: "5…c6 or 5…g6 and develop calmly. Don't play …Nd7 while f7 has only the king to guard it.",
  },
  "Alekhine Defense: Modern Variation, Alburt Variation": {
    idea: "4…g6 puts the bishop on g7, where it hits e5 and, behind it, d4. Black adds …Nc6 and …Bg4 to pile up on the centre.",
    white: "Be2 and c4, then exd6 before castling, so that e5 is not lost. After …cxd6, h3 stops …Bg4. 5.c4 at once is a little more precise, and 5.Bc4 is the sharper choice.",
    black: "After 5.Be2, 5…dxe5 6.Nxe5 Bg7 is the most accurate, a calm Larsen Variation. 5…Bg7?! lets White gain space with c4 and exd6.",
  },
  "Alekhine Defense: Modern Variation, Larsen-Haakert Variation": {
    idea: "4…Nc6 develops with a hit on e5 and d4 at once. Black wants …dxe5 and …Bg4 to win the d4 pawn.",
    white: "5.c4 kicks the d5 knight, then 6.exd6 releases the tension. After …cxd6, d5 kicks the c6 knight; after …exd6, Nc3 and Be2. 5.Be2? and 6.d5? both lose ground.",
    black: "After 5.c4 Nb6 6.exd6, …exd6 and …Bg4 keep up the pressure on d4.",
  },
  "Alekhine Defense: Modern Variation, Schmid Variation": {
    idea: "4…Nb6 retreats the knight before c4 can hit it. Black keeps the tension on e5 and waits.",
    white: "5.a4 threatens a5, chasing the knight again; after …a5, Nc3. 5.exd6 and 5.Nc3 are simpler.",
    black: "…a5 stops the a-pawn, and …g6 and …Bg7 follow.",
  },
  "Alekhine Defense: O'Sullivan Gambit": {
    idea: "3…b5 offers a pawn to lure White's bishop to b5, hoping for …c5 and …Qa5+ tricks against it.",
    white: "4.Bxb5, then 5.c4 to kick the knight before …Qa5+ can hit the bishop. After …cxd4, Qxd4 hits the d5 knight; after …Nb4, Qd1 guards c2.",
    black: "4…c5 is the most testing try. 5.dxc5? Qa5+ wins the bishop back, so White has to know the line.",
  },
  "Alekhine Defense: Brooklyn Variation": {
    idea: "2…Ng8 takes the knight back home. Black hopes the e5 pawn becomes a target, but White is two moves up.",
    white: "3.d4, then Nf3 and develop. Against …d5, c4 hits the centre at once.",
    black: "…d6 or …d5 to hit the centre, then develop.",
  },
  "Alekhine Defense: Mokele Mbembe": {
    idea: "2…Ne4 puts the knight in front of White's pawns, where it has few safe squares.",
    white: "3.d4 takes c5 from the knight, and f3 or Bd3 can chase it. Develop the king's knight to h3 so that the f-pawn stays free.",
    black: "…e6 and …h6, so that the knight can drop back to g5 when f3 comes, then …d5. Hitting e5 with …d6 loses material.",
  },
  "Alekhine Defense: Mokele Mbembe, Vavra Defense": {
    idea: "3…e6 opens the f8 bishop and the queen's path to h4, and gets ready for …d5 to hold the e4 knight.",
    white: "4.Nh3 guards f2 and keeps the f-pawn free: after …d5?, f3 leaves the knight without a square. 4.Nd2?! lets Black swap it off.",
    black: "After 4.Nh3, …h6 first, so that the knight has g5 to go back to, then …d5 and …c5 as in a French.",
  },

  // ─── Owen ────────────────────────────────────────────────────────────────
  "Owen Defense": {
    idea: "1…b6 prepares …Bb7 to hit e4 from the side. Black leaves the centre to White for now and aims to attack it with pieces and pawn breaks.",
    white: "2.d4 Bb7 3.Bd3 guards e4 and keeps your options open. When …Nf6 hits e4 a second time, guard it with Qe2; once …e6 or …d6 has been played, e5 is often stronger. Keep b4 covered with c3 if a knight comes to c6.",
    black: "…Bb7, …e6 and …c5 is the usual set-up; …Nf6 and …g6 are the alternatives. 3…f5? loses to 4.exf5 Bxg2 5.Qh5+.",
  },
  "Owen Defense: Guatemala Defense": {
    idea: "2…Ba6 offers to swap light-squared bishops at once, so that White's bishop never reaches d3.",
    white: "3.Bxa6 Nxa6 leaves Black's knight on the rim. Develop with Nf3 or Qe2, which hits the knight, then castle and play c4.",
    black: "Bring the a6 knight back into play via b8 or c7, then …e6 and …d5.",
  },
  "Owen Defense: Matovinsky Gambit": {
    idea: "After 3…f5? 4.exf5 Bxg2 5.Qh5+ g6, Black seems to be winning White's rook, but it is a trap.",
    white: "6.fxg6 threatens gxh7+ with a discovered check. After 6…Nf6, 7.gxh7+ Nxh5 8.Bg6 is mate; after 6…Bg7, 7.gxh7+ Kf8 8.Nf3 keeps a winning attack.",
    black: "Black is lost already. Don't play …f5 while the e8–h5 diagonal is open and the b7 bishop can be lured to g2.",
  },

  // ─── Pirc, Modern, Rat and Nimzowitsch ───────────────────────────────────
  "Pirc Defense": {
    idea: "1…d6 with …Nf6, …g6, …Bg7 and …0-0. Black lets White build a big centre, then attacks it with …e5 or …c5.",
    white: "d4 and Nc3, then choose: f4 and e5 (Austrian Attack), Be3, Qd2 and Bh6 with h4–h5 (150 Attack), or Nf3, Be2 and 0-0 (Classical).",
    black: "Complete development quickly, then strike with …e5 or …c5, or play …c6 and …b5 on the queenside. Don't stay passive or White's e5 or f4–f5 will crush you.",
  },
  "Pirc Defense: Classical Variation": {
    idea: "4.Nf3 develops the king's knight instead of pushing f4 or playing Be3 and Qd2. It is the calm way to meet the Pirc: natural development behind a big centre.",
    white: "Be2 and castle next. Then answer Black's set-up: d5 against …Nc6 or …c5, e5 against …Nbd7, h3 against …Bg4, and a4 against …c6 or …a6.",
    black: "…Bg7 and castling first. Then Black needs a plan against the centre: …Nc6 is the most active, and …c6 or …c5 are also playable. Black is solid but has less space.",
  },
  "Pirc Defense: Classical Variation, Quiet System": {
    idea: "5.Be2 completes the Classical set-up. White castles next, keeps the centre solid and chooses a plan once Black has shown a set-up.",
    white: "Castle, unless Black's fifth move asks for more: e5 against …Nbd7, d5 against …Nc6, and h3 against …Bg4. Once Black has castled, e5 is premature: …dxe5 and the pawn becomes a target.",
    black: "Castle first: …Nbd7 before castling runs into e5. After …0-0, the main plans are …Nc6; …c6 with …b5; or …c5.",
  },
  "Pirc Defense: Classical Variation, Quiet System, Chigorin Line": {
    idea: "6…Nc6 brings the queen's knight against d4, with …e5 or …Bg4 to follow.",
    white: "Push d5: the knight has to move again, and you gain space. After …Nb8, h3 or Be3, and a4 against …c6. After …Ne5, swap it off with Nxe5.",
    black: "…Nb8 is the main retreat: the knight comes back via d7, with …c6 or …e5 to fight for the centre.",
  },
  "Pirc Defense: Classical Variation, Quiet System, Czech Defense": {
    idea: "6…c6 prepares …b5 and keeps …Qc7 and …e5 in reserve.",
    white: "a4 stops …b5; then h3 and Be3 complete your development.",
    black: "…Nbd7, …Qc7 and …e5. …a5 fixes the queenside but is a little slow.",
  },
  "Pirc Defense: Classical Variation, Quiet System, Parma Defense": {
    idea: "6…Bg4 hits the f3 knight, one of d4's guards, and is ready to swap it off.",
    white: "h3 asks the bishop at once; after …Bxf3, take back with the bishop and you have the bishop pair. Be3 is also good.",
    black: "…Bxf3, then …Nc6 or …Nbd7. Black gives up the bishop pair for quick pressure on d4.",
  },
  "Czech Defense": {
    idea: "3…c6 keeps …g6 in reserve and prepares …Qa5 or …e5. With the queen on a5, the c3 knight is pinned to the king, so e4 loses a guard.",
    white: "Nf3 is the Classical answer; f4 is sharper. Against …Qa5, unpin with Bd2: Be2? drops e4 to …Nxe4. Against …Bg4, h3 at once; after …Bh5 g4 Bg6, guard e4 with Qe2 before h4.",
    black: "…g6, back into a Pirc set-up, is the soundest move. …Qa5 is the most popular, and …Bg4 is also played. …e5? is premature: dxe5 wins a pawn. Against Bd2, the queen often drops back to c7.",
  },
  "Lion Defense": {
    idea: "3…Nbd7 prepares …e5, so that dxe5 can be met by …Nxe5. After …e5 and Nf3 it is the Philidor's Lion.",
    white: "Nf3, and after …e5, Bc4 and castle: the Lion setup. f4 is a sharper try.",
    black: "…e5 next, then …Be7 and …0-0. Against Bc4, play …Be7 before …c6: after a slow move, dxe5 and tricks on f7 win a pawn.",
  },
  "Modern Defense": {
    idea: "1…g6 fianchettoes before …Nf6. Black delays the knight so White's e5 can't kick it, and keeps …c6, …d6 and …e5 or …c5 flexible.",
    white: "A big centre with d4 and Nc3, then either Nf3, Be2 and castling (the Classical) or the sharper Be3, Qd2 and f3 or f4. Bh6 to swap off the g7 bishop is a typical idea, but check that it doesn't leave d4 short.",
    black: "…Bg7 and …d6, then …Nf6 for a Pirc, or …c6, …a6 and …b5 on the queenside. After Nf3, early …c5 or …e5 breaks run into dxc5 or dxe5. The g7 bishop on the long diagonal is the key piece.",
  },
  "Modern Defense: Standard Line": {
    idea: "3.Nc3 develops the queen's knight, guards e4 and covers d5, and waits to see Black's set-up.",
    white: "Nf3 against …d6, then Be2 and castle. Take the early breaks: dxc5 against …c5, dxe5 against …e5. Against …c6, h3 first; against …e6, h4; against …Nf6, e5.",
    black: "…d6 is the main move, heading for a Pirc or a Modern. …c6 and …c5 are playable alternatives. …e6? lets White push h4 with a clear edge.",
  },
  "Modern Defense: Standard Defense": {
    idea: "Black has the bishop on g7 and a pawn on d6 and keeps …Nf6 in reserve. Without a knight on f6, the g7 bishop hits d4.",
    white: "Nf3 and Be2, the Classical set-up; Be3 is a little sharper. After …Nf6 it is the Pirc.",
    black: "…Nf6 goes into the Pirc. …Nc6, …a6 and …c6 keep the knight back for now.",
  },
  "Modern Defense: Two Knights Variation": {
    idea: "White develops both knights before choosing where the bishops go.",
    white: "Against …Nf6, Be2 and castle: a Pirc. Without …Nf6, the g7 bishop hits d4, so against …Nc6 or …Bg4 play Be3 before castling: after Be2 and …Nc6 …Bg4, castling drops d4 to …Bxf3 and …Nxd4. With Be3 and Qd2 in, push d5 before Bh6: Bh6? lets …e5 hit d4.",
    black: "…Nf6 is the main move. …Nc6 puts pressure on d4, and …Bg4 is playable; …a6 and …c6 keep options open.",
  },
  "Modern Defense: Two Knights Variation, Suttles Variation": {
    idea: "4…c6 prepares …b5 or …Qb6 and keeps the king's knight back for now.",
    white: "Be2 and castle; Be3 is a little sharper. After …Nf6 it is a Pirc with …c6. Against …Bg4, castle or play Be3: with no black knight on c6, d4 is safe.",
    black: "…Nf6, …Bg4 or …Nd7 next, with …b5 later.",
  },
  "Modern Defense: Modern Pterodactyl": {
    idea: "3…c5 hits d4 at once, with the g7 bishop behind it. Black is ready to give up the bishop with …Bxc3+ to break up White's pawns.",
    white: "Take with dxc5. After …Qa5, Bd2, and when the queen takes on c5, Nd5. After …Bxc3+ bxc3 Qa5, Qd4 guards c5 and hits the h8 rook.",
    black: "…Qa5 wins the pawn back; …Bxc3+ first gives up the bishop pair to double White's c-pawns. After …Bxc3+, the dark squares round Black's king get weaker; after …Qa5, Black keeps the bishop but spends time with the queen.",
  },
  "Pterodactyl Defense": {
    idea: "Black plays …g6, …Bg7 and …c5, hitting d4 with a pawn and the bishop behind it, often followed by …Qa5 or …Bxc3+ to break up White's queenside.",
    white: "With the knight on c3, take on c5: Black has to spend time winning the pawn back. After …Qa5, unpin with Bd2; after …Bxc3+ bxc3, you have the bishop pair, and the dark squares round Black's king are weak.",
    black: "…Qa5 and …Qxc5, or …Bxc3+ first to double White's pawns. Black gets active play but gives up the dark-squared bishop or spends time with the queen.",
  },
  "Pterodactyl Defense: Eastern, Rhamphorhynchus": {
    idea: "4…Qa5 pins the c3 knight and gets ready to take back on c5.",
    white: "Bd2 unpins the knight. After …Qxc5, Nd5 eyes c7, and b4 or Bb4 will hit the queen again. Nb5? looks similar but achieves nothing after …a6.",
    black: "…Qxc5 next. After Nd5, …Na6 covers b4 and c7, but the queen is still short of squares.",
  },
  "Pterodactyl Defense: Eastern, Pteranodon": {
    idea: "Black gives up the g7 bishop with …Bxc3+ and hits c3 and c5 with the queen.",
    white: "Qd4 guards c5 and hits the h8 rook. After …Nf6, Qb4 offers a queen trade that keeps the extra pawn, and the bishop pair is yours.",
    black: "…Nf6 saves the rook and develops; against Qb4, …Nc6 keeps the game going.",
  },
  "Modern Defense: Mongredien Defense, with Nc3": {
    idea: "3…b6 prepares …Bb7, so that both bishops aim at White's centre from the long diagonals.",
    white: "Nf3, and after …Bb7, Be3 to guard d4. h4 is a sharper try.",
    black: "…Bb7, then …d6; …e6 is also playable.",
  },
  "Modern Defense: Lizard Defense, Mittenberger Gambit": {
    idea: "3…d5 hits e4 at once and offers a pawn: after exd5, Black plays …Nf6 to win it back.",
    white: "Take with exd5 and guard the pawn with Bc4; then Nf3 and castle. Bb3 keeps the bishop safe from a knight on b6.",
    black: "…Nf6 and …0-0, then …Nbd7 and …Nb6 to win d5 back. Black gets active pieces for the time spent.",
  },
  "Modern Defense: Norwegian Defense": {
    idea: "2…Nf6 develops the knight before …Bg7 and invites e5. The knight goes to h5, ready to drop back to g7, or to d5.",
    white: "Push e5. Against …Nh5, Be2 hits the knight (Nf3 is a fraction stronger); against …Nd5, c4 and c5 chase it.",
    black: "After e5, …Nh5 or …Nd5. On h5 the knight can drop back to g7 when attacked; on d5 it is chased by c4 and c5.",
  },
  "Rat Defense": {
    idea: "Black plays …d6 (sometimes with …e6 or …Nd7) and delays …Nf6 and …g6, keeping a small, flexible centre to aim for …e5 or …c5 later.",
    white: "Take the centre with d4 and often c4, develop naturally with Nc3, Nf3 and Be2, and use the extra space.",
    black: "Develop compactly behind the pawns and break with …e5 or …c5 at the right moment. Don't fall too far behind in development.",
  },
  "Rat Defense: Antal Defense": {
    idea: "2…Nd7 supports …e5 without allowing a queen trade on e5, often heading for a Philidor (Hanham) set-up while avoiding some Pirc lines.",
    white: "Nf3, Nc3 and Bc4 aimed at f7, then 0-0 and Re1. Keep the pawn on d4 and look for tactics on f7 before Black has castled.",
    black: "…e5, …Ngf6, …Be7, …c6 and …0-0: a solid Hanham-style set-up. Watch f7 when White's bishop is on c4, and later play for …b5 or …exd4 with …Re8.",
  },
  "Rat Defense: Harmonist": {
    idea: "2.f4 grabs kingside space immediately, Austrian-style, before d4 or Nc3.",
    white: "Nf3, Nc3 and d4 or Bc4, then e5 or f4–f5 for a kingside attack.",
    black: "Hit e4 with …Nf6 and develop quickly. …e5 or …c5 can exploit the squares f4 has weakened, especially the g1–a7 diagonal.",
  },
  "Rat Defense: Small Center Defense": {
    idea: "1…e6 and 2…d6 set up a 'small centre' with pawns on d6 and e6, keeping …e5 or …c5 for later.",
    white: "Use the extra space: Nf3, Nc3 and Bd3 (c4 is also playable), castle, and keep Black cramped.",
    black: "…Nf6, …Be7 and …0-0, then break with …e5 or …c5. Patience is needed; Black is solid but has less space.",
  },
  "Rat Defense: Accelerated Gurgenidze": {
    idea: "1…d6 2.d4 c6 3.Nc3 g6: Black combines …c6 and …g6 and keeps …Nf6 and …d5 in reserve.",
    white: "Nf3, and after …Bg7, Be2 and castle: a Modern with …c6. Be3 is a fraction stronger.",
    black: "…Bg7, then …Nd7 or …Nf6, with …b5 later.",
  },
  "Rat Defense: Balogh Defense": {
    idea: "2…f5 hits e4 at once, a Dutch-style set-up with …d6. It loosens Black's kingside.",
    white: "Take with exf5, and after …Bxf5, Nf3 and Bd3 to swap off the active bishop. Nc3 is just as good as exf5.",
    black: "…Bxf5 and …Nf6 develop quickly. With the f-pawn gone, e6 is a weak square, and Black's king is a little loose.",
  },
  "Nimzowitsch Defense": {
    idea: "1…Nc6 develops at once and puts pressure on d4. Black follows with …d5 or …e5, since the knight blocks the c-pawn.",
    white: "2.Nf3 is the simple answer: after …e5, Nc3 gives a Three or Four Knights. To build a centre with d4 straight away, 2.d4 is sharper: against …d5, e5 or Nc3. Against …e5, 3.d5 or 3.dxe5 is stronger than 3.Nf3, which only transposes to a level Scotch.",
    black: "Challenge the centre with …d5 or …e5 right away and develop quickly; against 2.Nf3, …e5 is the soundest. Without a c-pawn break, these two moves are Black's main ways to fight.",
  },
  "Nimzowitsch Defense: Mikenas Variation": {
    idea: "Black develops the queen's knight against d4 and plays …d6, keeping …e5 in mind. The knight blocks the c-pawn, so …c5 isn't available.",
    white: "Nf3 is simple; d5 is a little stronger and kicks the knight. Against …Bg4, push d5: after …Ne5, Nxe5! uncovers your queen on the g4 bishop, and …dxe5 Qxg4 wins a piece.",
    black: "…Nf6 is the sound move, and …e5 is playable. …Bg4?! runs into d5.",
  },
  "Nimzowitsch Defense: Kennedy Variation": {
    idea: "After 1.e4 e5 2.d4 (or 1.e4 Nc6 2.d4 e5), Black defends e5 with …Nc6 instead of taking on d4. White can take on e5, push d5, or transpose to the Scotch.",
    white: "3.dxe5 Nxe5 4.f4 or Nf3 gains time on the knight; 3.d5 Nce7 gains space. 3.Nf3 exd4 4.Nxd4 is only a level Scotch.",
    black: "After dxe5 Nxe5, keep the knight active (it can drop to g6) and develop with …Bc5 and …Nf6. After d5 …Nce7, play …Ng6, …Bc5 and …d6.",
  },
  "Nimzowitsch Defense: Declined Variation": {
    idea: "2.Nf3 develops and invites 2…e5, which gives an ordinary open game: 1.e4 e5 2.Nf3 Nc6. Black's other moves keep the game in Nimzowitsch territory.",
    white: "Against 2…e5, 3.Nc3 heads for the Four Knights. Against 2…d5, exd5 and Nc3 gain time on the queen. Against 2…d6, take the centre with d4. Against 2…f5, take the pawn.",
    black: "2…e5 is the soundest. 2…d6, 2…d5 and 2…f5 give White an easy game.",
  },
  "Nimzowitsch Defense: Williams Variation": {
    idea: "2…d6 keeps …e5 in reserve and prepares …Bg4 to pin the f3 knight.",
    white: "3.d4 takes the centre. Against 3…Bg4, 4.d5 kicks the knight, and 4…Ne5 5.Nxe5! Bxd1 6.Bb5+ c6 7.dxc6 leaves White clearly better: the c6 pawn threatens to move with a discovered check. Against 3…Nf6, Nc3 guards e4; against 3…e5, d5.",
    black: "After 3.d4, …Nf6 and …g6 or …Bg4 is a Pirc set-up with the knight on c6. After 3…Bg4 4.d5, …Nb8 is the safe retreat.",
  },
  "Nimzowitsch Defense: Colorado Countergambit": {
    idea: "2…f5 hits e4 with the f-pawn. It is sharp, and it loosens Black's own king.",
    white: "3.exf5 takes the pawn. After 3…d5 4.d4 Bxf5, Bb5 pins the c6 knight and Ne5 adds pressure.",
    black: "3…d5 and …Bxf5 win the pawn back with quick development, but Black's kingside stays loose.",
  },
  "Nimzowitsch Defense: Colorado Countergambit Accepted": {
    idea: "White has taken the f5 pawn. Black plays …d5 to take the centre and win the pawn back with the c8 bishop.",
    white: "4.d4 Bxf5 5.Bb5: pin the c6 knight, then Ne5 and castle.",
    black: "3…d5, then …Bxf5 and …e6.",
  },
  "Nimzowitsch Defense: El Columpio Defense": {
    idea: "3…Ng4 jumps at e5 instead of going to d5. Black wants …d6 to win the e5 pawn.",
    white: "4.d4 guards e5; after …d6, 5.h3 kicks the knight before it can take on e5. 4.h3? Ngxe5 drops the pawn.",
    black: "…d6 to hit e5 a third time; after h3, …Nh6 keeps the knight.",
  },
  "Nimzowitsch Defense: Franco-Nimzowitsch Variation": {
    idea: "2…e6 heads for a French with the knight already on c6, where it blocks Black's usual …c5 break.",
    white: "3.d4, then e5 if Black plays …d5: with the knight on c6, …c5 is hard to arrange.",
    black: "…d5, then …Nge7 and …f6 to hit e5, or …Nf6 before …d5.",
  },
};
