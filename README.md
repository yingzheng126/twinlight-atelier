# twinlight-atelier

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yingzheng126/twinlight-atelier/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yingzheng126/twinlight-atelier/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twinlight Atelier** — a spot-the-difference gallery of six hand-painted
(in code, on canvas) twin pictures: a Parisian café terrace at morning,
a harbour at dusk under its lighthouse, a glasshouse of orchids, a
lantern-lit night market, a lamplit old library, and a snowbound alpine
cabin under the aurora. Each pair hides seven quiet changes — a cat that
slipped away, a clock telling a different hour, an extra bird, a moon
that waned, a scarf swapped in the snow. Click either twin to circle a
difference; mistakes cost five seconds, hints ring the hiding place in
pulsing light, and a magnifier lets you inspect the brushwork up close.
Finish a room to earn up to three stars, unlock the next, and complete
the gallery. Built for the make.fun
[best spot-the-difference game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## Play

- Click **either** picture where the twins disagree — found differences
  are circled in gold on both, with a counter of how many still hide
- Wrong clicks shake the frame, mark a red cross, and add **+5 seconds**
- **✦ Hint** (3 per room): a pulsing ring of light around one hiding
  difference, at a score cost
- **◎ Magnifier**: hover to inspect either picture at 3× through a
  brass lens
- Score falls with time, mistakes and hints; stars reward a clean,
  quick eye. Progress and stars auto-save in `localStorage`
- Keys: H hint · Z magnifier · G gallery map · 1–6 jump to an unlocked
  room · R restart · S sound · Esc close
- Six scenes × 7 differences = 42 changes to find, each announced with
  a line of story when circled

All art is drawn in code on canvas and all sound is synthesised with
WebAudio; the game loads nothing from the network and plays offline
from `game/index.html`.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Hand-in check (writes `out/dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Showcase states used for the screenshots:
`game/index.html?scene=cafe&found=3` (also `harbor`, `greenhouse`,
`market`, `library`, `alpine`, each with optional `&found=n&hint=1`,
plus `scene=map` and `scene=win`).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
