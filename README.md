# Mirror Flats — 7v7, 5 Glare Windows, 90:00

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/mgigin/mirror-flats-soccer/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/mgigin/mirror-flats-soccer/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

A 7v7 soccer match on a mirror-like salt flat at sunrise, built for the
[make.fun soccer game bounty](https://make.fun/bounty/best-soccer-game-20261207-1600).

Five glare windows open across the 90 minutes. While a window is open the
keeper facing the sun is half-blinded — shooting odds rise — but passing
lanes wash out in the glare band. Every decision is priced on screen before
you commit: shoot, pass, press or hold, with stamina, possession and an xG
ledger tracked to the full-time receipt at 90:00.

## Play

Serve `game/` with any static HTTP server and open `index.html`.
Keyboard: Space shoot, P pass, W press, S hold, R restart.
Mouse: click the decision buttons.

## Hand in

Node 22, standard library only:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's `buildDossier` from `vendor/makefun-game.ts`.
