# Button & Broom — Championship Curling

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/feriyansyahlubis/button-and-broom-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/feriyansyahlubis/button-and-broom-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard)

A complete top-down curling game for the desktop browser: aim, curl, charge,
throw — then **sweep** your stone down the sheet with a visible brush trail
while it slides. Out-draw the AI Skip over 4, 6 or 8 ends, or play 2-player
local on one keyboard and mouse. No assets, no network: canvas 2D art and
procedural WebAudio sound, all in one static page.

![Cover — sweeping a draw into the house, end 4, hammer with YOU](screenshots/1-cover.png)

## How to play

Open `game/index.html` in desktop Chrome (double-click works — everything is
static and offline).

| Action | Control |
|---|---|
| Aim | Mouse, or ← / → (A / D) |
| Curl / spin | Q / E (three steps each way; the dotted line previews the bend) |
| Charge power | Hold mouse button or Space — release to throw |
| Sweep | Hold mouse / Space / the 🧹 button while your stone slides |
| Sound | M or the Sound button |
| Restart match | R or New Match |

- **Sweeping matters**: brooms down = less friction and less curl, so a light
  stone carries farther and holds its line. The brush trail and sweep-heat
  meter show it working.
- **Scoring**: the team with the stone closest to the button scores one point
  for every stone nearer than the opponent's best. The shot stone wears a 👑.
- **Hammer**: last stone of the end. Score and you lose it; blank the end and
  you keep it — exactly like the real game.
- **Hog line**: a stone that never crosses it (and touches nothing) is removed.
  Stones fully over the back line or out the sides are out of play.
- **AI Skip**: calls draws, guards and takeouts, compensates for curl, sweeps
  its own light stones — competent, but beatable. 2-player local shares the
  same controls (red, then blue).

## Features

- Full curling rules loop: alternating throws (8 stones each per end),
  hammer rotation, blank ends, closest-stone scoring, scoreboard per end,
  match win / tie, instant restart.
- Physics: ice friction, speed-dependent curl, equal-mass stone collisions
  with restitution (takeouts, raises, freezes all emerge naturally).
- Juice: ice spray, collision clacks with hit-stop and screen shake on heavy
  hits, floating callouts, confetti, animated banners, slide/sweep/clack/
  score sounds synthesized in WebAudio (starts on first gesture, mutable).
- HUD always shows **END**, **🔨 HAMMER**, the **score**, and stones remaining
  for both teams.
- Modes: Vs AI Skip / 2 Players; 4 / 6 / 8 ends; in-game How to Play panel.

![Aim, curl preview and power meter](screenshots/2-aim.png)
![End scored — banner, confetti and scoreboard](screenshots/3-score.png)
![Title screen](screenshots/4-menu.png)

## Architecture

- `game/index.html` — the whole game (HTML/CSS/JS, no dependencies, no
  network requests). Sections: sheet geometry, tween/easing helpers,
  procedural audio, game state, throwing, physics + collisions, scoring,
  AI skip, particles/brush trail, mouse + keyboard + touch input, canvas
  rendering (arena, house, stones, broom, HUD), staged screenshot scenes
  (`?shot=cover|aim|score|menu`, real renders of the game's own code), and
  the main loop with hit-stop.
- `main.ts` — Node 22 entry program: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json` via the vendored make.fun
  library (`vendor/makefun-game.ts`, copied from the competition kit
  unchanged).
- `screenshots/` — 4 real renders of the game (1280×720).

Run the entry program locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
