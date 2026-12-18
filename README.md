[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/kizu-gatekeeper/card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/kizu-gatekeeper/card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Bounty: https://make.fun/bounty/best-card-game-20261218-0000

# Lanternfall — Keeper of the Last Light

An original deck-building card battler. You keep the last lighthouse on a
drowning coast: sail a branching campaign map, fell six storm-born foes, and
break **The Ninth Wave** before your light goes out.

![Title screen](screenshots/1-title.jpg)
![Battle table](screenshots/2-battle.jpg)

## How to play

- Serve the game: `node serve.ts`, then open http://localhost:8080
  (or open `game/index.html` in any desktop browser — fully offline, no
  network requests, no build step).
- **Each turn** draw 5 cards and gain 3 Energy. A card's gold orb is its
  cost; unplayed cards are discarded. Click a card, or press `1`–`9`.
- **Read the intent:** every foe telegraphs its next move (attack, shield,
  buff, weaken, poison) above its HP bar, and its face-down hand sits on the
  table. Spend Shield on big-attack turns; strike when it buffs.
- **Status effects:** Shield absorbs damage, Poison ticks each turn, Weak
  cuts attacks by 25%, Vulnerable takes 50% more damage, Regen heals,
  Strength adds to every hit.
- **Build the deck:** after each victory choose 1 of 3 cards (or skip to stay
  lean). Elites drop relics; the Keeper's Haven sells cards and healing.
- Keys: `1`–`9` play card, `E`/`Space` end turn, `H` help, `M` mute,
  `Esc` pause. Progress auto-saves in `localStorage`.

## Features / systems

- **Campaign map** — 7 columns, branching choices, 8 foe nodes: Mist Gull,
  Rust Crab / Brine Eel, The Fog Choir, elites Lantern Thief / Drowned Bell,
  a haven, Storm Herald, and boss The Ninth Wave.
- **24 unique cards** — Attack / Skill / Power across common, uncommon and
  rare frames, with readable costs: multi-hit attacks, poison, draw, energy,
  healing, exhaust powers, gold generation.
- **Enemy AI with telegraphed intent** — each foe has its own move pattern;
  elites and the boss buff, debuff and multi-hit.
- **Rewards & economy** — 1-of-3 card rewards, gold, a shop, paid healing,
  and 6 collectible relics with passive effects.
- **Progression** — persistent run save, lifetime stats (runs / victories /
  best), three difficulties (Calm Seas, Storm, Tempest).
- **Polish** — animated cards with hover lift and play-out animation, damage
  floaters, status chips, HP/shield/energy/pile readouts, tutorial overlay,
  pause/settings, WebAudio sound effects with no audio assets.

## Entry layout

- `game/index.html` — the whole game, self-contained.
- `screenshots/` — 4 real renders (title, battle, victory, defeat);
  deterministic states via `?shot=title|battle|victory|defeat&seed=7`
  (see `shots.json`).
- `main.ts` — copies `game/` + `screenshots/` to the output directory and
  writes `dossier.json` with the vendored make.fun library
  (`MAKEFUN_OUTPUT_DIR=/tmp/card-out node main.ts` to try it).
- `vendor/makefun-game.ts` — the kit library, unchanged.
- `LICENSE` — MIT.
