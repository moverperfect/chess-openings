# Opening Coach

A small web app for learning chess openings, **with the reason behind every move**. It covers the Four Knights Game (1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6) from both sides: as White there are three systems (Spanish 4.Bb5, Scotch 4.d4, Italian 4.Bc4), each with an answer to every Black reply that club players meet in at least one game in 200, and as Black an answer to every 4th move club players choose, from the Rubinstein (4…Nd4) against 4.Bb5 to …d5 against quiet moves such as 4.d3, 4.a3, 4.Be2 and 4.h3. As White it keeps that move order against the other ways Black avoids the Four Knights after 2.Nf3: the fork trick (Nxe5 and d4) against 3…Bc5, Nd5 and c3 against 3…Bb4, d4 against 3…d6 and the quiet third moves, 3.Nc3 against the Petrov (2…Nf6), and taking what is offered against the Elephant (2…d5), the Busch-Gass (2…Bc5), the Latvian (2…f5) and 2…Qf6. It also meets the Philidor Defence (2…d6) with 3.d4, the Sicilian Defence (1…c5) with 2.c3, the Alapin, the French Defence (1…e6) with 3.e5, the Advance, the Scandinavian (1…d5) with 2.exd5 and 3.Nc3, the Caro-Kann Defence (1…c6) with 3.e5 as well, developing with Nf3, Be2 and castling, and the Pirc (1…d6) and the Modern (1…g6) with the Classical set-up (d4, Nc3, Nf3, Be2 and O-O). Alekhine's Defence (1…Nf6) gets 2.e5, 3.d4 and 4.Nf3, the Modern Variation; Owen's Defence (1…b6) gets 2.d4 and 3.Bd3; and the Nimzowitsch Defence (1…Nc6) gets 2.Nf3, which turns 2…e5 into the Four Knights. As Black it meets the Italian (3.Bc4) with 3…Bc5 and the Ruy Lopez (3.Bb5) with 3…Nf6, the Berlin Defence. As Black it also answers the quiet ways White avoids 2.Nf3 (2.Bc4, 2.Nc3, 2.d3, 2.c3 and the early queen moves) and the Ponziani (3.c3), steering into the Italian and the Four Knights wherever it can. Against the King's Gambit, the Centre Game and the Danish it takes the pawn and develops: 2.f4 exf4 and …Nf6, and after 2.d4 exd4, …Nc6 against the queen or, in the Danish, …d5 to give a pawn back. Against the Scotch (3.d4) it takes the pawn and plays 4…Nf6, taking back with the b-pawn if White swaps on c6. It meets the Scotch Gambit with 4…Bc5, heading for the Italian, and the Göring with 4…d5. Against 1.d4 it answers 1…d5 and then meets every second move but 2.c4 (the London, the Colle, 2.Nf3, the Jobava, the Blackmar-Diemer and the rest) with one set-up: …Nf6, …e6 and …c5. Against the Queen's Gambit (2.c4) it plays 2…e6, the Queen's Gambit Declined, with the Lasker Defence against 4.Bg5. Against the English (1.c4) it plays 1…e5: …Bb4 in the Four Knights English and against 3.g3, and the Reversed Dragon against 2.g3. Against 1.Nf3 it plays 1…d5 and the same …Nf6 and …e6 set-up: castle and …c5 against the King's Indian Attack (2.g3), …e6 against the Réti (2.c4), which becomes a Queen's Gambit Declined once White plays d4, and …Bf5 to keep the pawn in the Tennison Gambit (2.e4).

```bash
npm install
npm run dev      # http://0.0.0.0:5173 (reachable on the LAN)
npm test         # checks every line is legal and fully explained
npm run build
```

## Modes

- **Learn** is an opening explorer that covers every repertoire at once, so there's nothing to pick first. Play moves for either side on the board, or click a row. For the side to move, a table lists what club players choose (1600–2200 on Lichess), how often, the opening each move leads to, and club results. Hover a row to see that opening's idea. The strategy card explains the current opening: the idea, White's plan and Black's plan. Your repertoires show as badges: ★ is your move, ✓ is an opponent move you've prepared for. A move several repertoires play carries a group label naming the moves their trunks share, at most the first two, when every repertoire starting with those moves plays it: "★ your 1.e4 repertoires", "★ your 1.e4 e5 repertoires", "✓ your repertoires vs 1.e4". A move that belongs to one repertoire names it ("✓ Sicilian 2.c3", "★ Berlin 3…Nf6"); one that only some of a group play, or that a repertoire reaches by transposition, names the most specific and how many more ("✓ Scotch 4.d4 +2", "★ Four Knights +1"). Hover a badge for every repertoire it stands for. After a move from your repertoire you see its *why*, the longer explanation and any "don't play this" warnings, and where a line's book runs out you get its middlegame *plan* and a button to practise it.
- **Practise** and **Map & Ideas** work on one repertoire at a time. The pill in the top bar shows which; it opens a menu of every repertoire (a bottom sheet on a phone), grouped by colour and then by the opponent's first move (vs 1…e5, vs 1…c5; vs 1.e4), each with its due and new lines and a progress bar (mastered, learning, due). At the top of the menu, **Review White** and **Review Black** (with how many lines are waiting, due and new) practise every repertoire of that colour at once: due lines first, the most overdue first, then new lines, each line showing which repertoire it's from. Results still save to each line's own repertoire.
- **Practise** has you play your moves from memory while the app plays the opponent. After each correct move you're asked **why** you played it (multiple choice). Lines are scheduled with spaced repetition: a clean run pushes a line further out (1 → 3 → 7 → 16 → 35 days), and any slip brings it back straight away. Progress is saved in `localStorage`.
- **Map & Ideas** shows the big principles, a clickable tree of the whole repertoire, and a cheat sheet with every line in one sentence.

Keyboard shortcuts: in Learn, ← → Home End step through the moves, 1–9 plays a row of the table and F flips the board. In Practise, 1–4 answers the quiz and Enter continues (on a focused button, Enter presses that button). The repertoire pill opens with Enter, Escape closes its menu, and Tab moves through its rows.

## Adding content

Repertoires live in `src/data/`, two files each (`white.ts` is the Spanish, `black.ts` the Four Knights as Black, `black-italian.ts` the Italian as Black, and so on):

- a small **meta** module, `black-italian.meta.ts`, with the id, name, side, tagline and **trunk**: the moves from the start to the position where the repertoire takes over, each explained as the lines explain it. The app ships every meta up front, so the picker and the trunk badges (★ on 1.e4, ✓ on 1…e5) work before any lines load. The picker's groups (by the opponent's first move) and the badges' group labels come from the trunk too, so a new repertoire needs no extra field.
- the **lines** module, `black-italian.ts`, which spreads the meta and adds the intro, principles and lines. The app loads the selected repertoire's lines just after the first screen appears, whichever tab is open, and in Learn any repertoire whose trunk's last position you reach (or whose lines a transposition reaches). Opening the picker's menu loads every repertoire's lines, for their counts, and Review White or Black loads that colour's.

Every line starts with the trunk: the first line spreads `...blackItalianMeta.trunk`, and the others can use plain SAN strings for those moves. `scopeOf(rep)` gives the trunk as text (`'e4 e5 Nf3 Nc6 Bc4'`). That's where `npm run verify` starts counting how often each opponent reply comes up, and where the explorer starts a slice for the repertoire (see below).

A line is a list of SAN moves. A move can be a plain string if another line already explains it, or an object:

```ts
{
  san: 'Bg5',
  why: 'Pin the f6 knight to the queen.',   // quizzed in Practise
  detail: 'Longer explanation…',
  arrows: ['g5f6:r', 'c3d5:b'],             // g/r/b/y colours; "f7:r" draws a circle
  avoid: [{ san: 'Nd5', why: '…' }],        // tempting moves to warn about
}
```

Positions are matched by FEN, so transpositions (e.g. 2…Nf6 3.Nc3 Nc6) join up with existing lines automatically. To add a new opening:

1. Create its meta and lines modules.
2. Add the repertoire to `ALL_REPERTOIRES` in `src/data/index.ts` (everything up front, for tests and scripts), and its meta and loader to `src/data/catalog.ts` (what the app uses), in the same order.
3. Run `npm run build-explorer`, so its scope position gets a slice of its own.

`npm test` will flag illegal moves, missing explanations, bad arrow squares, lines that don't start with the trunk, positions where your side has two different book moves, and app code that imports `src/data` other than through `catalog.ts`.

## Opening names, strategies and club moves

- `src/data/explorer/` is a snapshot of what club players play from every position reached in at least 1 game in 200, plus every position in your repertoires, with the [Lichess opening names](https://github.com/lichess-org/chess-openings) (CC0) and the strategy notes those names use. Rebuild it with `npm run build-explorer` (needs `LICHESS_TOKEN`, see below; `MIN_REACH=0.0025`, 1 game in 400, goes deeper). Lichess answers are cached in `scripts/.cache`, so a rebuild only asks Lichess about positions it hasn't seen.
- The snapshot is split into **slices**, which the app loads as you play through the moves. Each slice starts at a root: the start position (`core.json`), every position two plies in (`e4-e5.json`, `d4-d5.json`, …), every position three plies into a repertoire's lines (`e4-e5-bc4.json`), and every repertoire's scope position (`e4-e5-nf3-nc6-bc4.json`). The three-ply roots keep a repertoire that starts two plies in, such as Black's answers to the sidelines after 1.e4 e5, out of the slice everyone reaching that position loads. Each position's club data is in one slice only: that of the root nearest it in moves, not passing through another root, with ties going to the earlier root. A slice over 30 KB gzipped is split at its root's children: the heaviest becomes a root too (`e4-e5-nf3-nc6-bc4-bc5.json`), then the next heaviest, only until the slice is under the cap, and a new slice still over the cap is split the same way. So every slice ends under the cap or holding nothing but its root. `roots.json` maps each root's position key to its slice. A slice also holds the opening names of its positions and of the positions their moves lead to, and the strategy note each of those names uses. A move that transposes into another slice, to a position that isn't a root, is marked `elsewhere`. Each position past a repertoire's trunk also lists the repertoires that play a move or end a line there, so Learn loads a repertoire when a transposition reaches its lines without passing its scope. `where.json` maps every position to its slice, and every named leaf to a slice with its name; the app loads it only when a line of moves takes a move marked `elsewhere`, plays a move the club tree doesn't list, or goes more than one move past the tree's end.
- `src/data/strategies/` holds the strategy notes, keyed by the exact Lichess name. A variation without its own note uses its parent's ("Four Knights Game: Spanish Variation" → "Four Knights Game"), but every opening a repertoire line reaches needs a note of its own. `npm test` checks both, and that every key is a real name. The app reads the notes from the slices, so **after editing a note, run `npm run build-explorer`**; `npm test` fails until you do.

## Checking the theory

`npm run verify` checks every move against **Stockfish** and the **Lichess opening explorer**, and writes [`docs/verification-report.md`](docs/verification-report.md):

- **Your moves** are flagged if they are more than 0.30 pawns worse than Stockfish's top choice.
- **Gaps** are opponent replies that club players (Lichess, rated 1600–2200) play but the repertoire doesn't answer, ranked by how many of every 100 games that reach the repertoire's scope (the position after its trunk) would reach them. Every reply at 0.5 in 100 or more should be answered, in that repertoire or another of the same colour.
- **Coverage** lists the replies no repertoire answers yet before any of them takes over (1…c5 against 1.e4, say), as a share of all your games with that colour.
- **Final positions** get an evaluation, so the claims in each line's plan can be checked.
- **Strategy notes:** every concrete claim in the opening strategy notes (a trap, "this loses", a recommended reply, "White is clearly better") is recorded in `src/data/strategies/*.claims.ts` with the moves that reach it, and checked against fixed bands (level under 0.30, slightly better to 0.60, clearly better to 1.50, then winning). Each claim quotes its note word for word, so `npm test` fails when a note changes without its claims. `npm run verify -- --strategies` checks only these.

Stockfish's scores vary between runs, so anything flagged, failing or within 0.20 of a limit is settled by two more searches, 4 plies deeper (depth 26): one on four threads, and one on a single thread, which gives the same answer every time. Their average decides, and a flag marked "split" is one where only one of the two is past the limit: less certain, so probe the position before changing a line or a note. That's more often right than any one search, and a close call flips between runs far less often.

`npm run verify -- --quick` is much faster on new lines. It starts with a lighter search, four positions at a time on one thread each at the same depth, and decides close calls exactly as a full run does. Use it while authoring, and run the full check before you commit the report.

Setup:

1. Stockfish: the script expects the official Linux build at `~/.local/share/stockfish/stockfish/stockfish-linux-x86-64-universal`, or set `STOCKFISH_PATH`.
2. Lichess: create a token (no scopes needed) at https://lichess.org/account/oauth/token/create and put `LICHESS_TOKEN=...` in `.env.local`. This file is git-ignored.

Results are cached in `scripts/.cache`, so re-runs only analyse new positions. Stockfish runs with at most 4 threads and 256 MB of hash. The tools make one Lichess request at a time, even when several run at once. There are three quick tools for authoring. Give `probe` every position you want in one call rather than looping over it: it's about three times faster, and it caches its results too:

```bash
npm run probe -- "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5" 22   # Stockfish top 4 lines at depth 22
npm run probe -- "e4 e5 Nf3 d6" "e4 e5 Nf3 f5" 22 # several positions in one call: four searches run at a time
npm run probe -- "e4 e5 Nf3 d6 | d4 Bc4" 22       # only the moves after the |, each searched on its own
npm run club -- "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5"       # what club players and masters play here (cached)
npm run verify -- --rep black-italian            # check one repertoire, to scripts/.cache/verify-black-italian.md
```

## Deploying

The app is static files served by a Cloudflare Worker ([`wrangler.jsonc`](wrangler.jsonc)) at https://chess.moverperfect.com.

```bash
npm run deploy   # builds, then wrangler deploy (needs `wrangler login`)
```

Forking? Change or delete the `routes` entry in `wrangler.jsonc` to use your own domain or `<name>.<account>.workers.dev`.

## Credits

- Board: [chessground](https://github.com/lichess-org/chessground) (GPL-3.0-or-later). Move rules: [chess.js](https://github.com/jhlywa/chess.js) (BSD-2-Clause).
- Opening names: [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) (CC0).
- Club move statistics: the [Lichess opening explorer](https://lichess.org/analysis#explorer), built from the Lichess game database (CC0).

## Licence

[GPL-3.0-or-later](LICENSE), matching chessground, which is bundled into the app.
