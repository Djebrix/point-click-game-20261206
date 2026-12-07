# The Lantern Keeper's Attic — a point and click mystery

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Djebrix/point-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Djebrix/point-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete original point-and-click adventure that plays offline in a desktop browser. Mira, granddaughter of the lighthouse keeper Ada, is locked in the attic at night. Light the brass lantern, read her grandmother's letter, and open the door onto the dawn.

## How to play

- **Click a hotspot** — Mira walks over and acts at once. Hovering shows the verb (`Lift`, `Open`, `Talk`, `Look`).
- **Inventory strip** (bottom): click an object to select it, then click the world to use it. Keys `1–6` select, `Esc` deselects.
- **Keyboard**: `Tab` cycles hotspots, `Enter`/`Space` activates the highlighted one.
- **Pip the cat** remembers what you did — his hints change as you solve each step.

## The puzzle chain

Rug → lantern oil · Portrait → brass key · Trunk + key → letter + matches · Lantern + oil → filled · Lantern + matches → lit · Door (lit) → the ending.

## Layout

- `game/index.html` — the page; `game/src/main.js` — bootstrap and loop
- `game/src/config.js` — scene layout, palette, items, hotspots
- `game/src/world.js` — puzzle state and rules
- `game/src/dialogue.js` — every line, including Pip's memory
- `game/src/render.js` — the painted attic scene
- `game/src/input.js` — mouse, touch and keyboard input, walking
- `game/src/shots.js` — deterministic screenshot scenes (`?shot=start|play|end`)
- `main.ts` — the entry program: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`

## Run it

Serve `game/` with any static server and open `index.html` (for example `node serve.ts`, then http://localhost:8080). No network requests: every file it loads lives under `game/`.
