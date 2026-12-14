# Ashen Banner Tactics

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/atu098/ashen-banner-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/atu098/ashen-banner-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

A small original turn-based tactics game. Four banner-sworn heroes —
Bram the knight, Wren the archer, Sella the pyromancer and Odile the
cleric — fight the ash-raiders across three hand-drawn 10×8 maps:
Ember Ford, the Ruined Chapel, and the Throne of Ash, where Ghorath
the Ash Brute waits.

## How to play

Open `game/index.html` in a desktop browser. No build step, no
network: everything is one static file.

- Click a hero to see their blue movement reach (with the walking
  path and its cost previewed on hover), click a blue tile to move,
  then click a raider inside the red weapon reach to strike.
- Hovering a raider shows the full attack forecast first: damage,
  hit chance, critical chance, how much cover the ground gives
  them, and exactly what their counterattack will do to you.
- Terrain bends every plan. Charwood and old ruins give +2 DEF and
  dodge; cinder hills extend a ranged hero's reach by one tile and
  sharpen their aim; the ember river blocks everyone but the bridge.
- Each hero has a special on **R**: Bram's Bulwark (+3 DEF for the
  line), Wren's piercing shot (range 2–4, ignores cover), Sella's
  ember nova (splash damage), Odile's mend (+11 HP).
- **Tab** cycles heroes, **W** waits, **E** ends the turn, **D**
  paints the raiders' combined threat range, arrow keys plus
  **Enter** drive a keyboard cursor, **Esc** undoes a move.
- The raider captain thinks: his units pick ground for cover, focus
  wounded and fragile heroes, price in your counterattack, and take
  a kill when one is offered.
- Win by routing every raider. Stars reward a clean sheet and
  beating par. Survivors recover and grow stronger between maps;
  the campaign ends when Ghorath falls — or the banner does.

## Layout

- `game/index.html` — the whole game, zero external references.
- `main.ts` — copies `game/` and `screenshots/` to the output
  directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — four real renders, staged with `?shot=cover`,
  `?shot=play`, `?shot=forecast` and `?shot=victory` (see
  `shots.json`).
- `LICENSE` — MIT.
