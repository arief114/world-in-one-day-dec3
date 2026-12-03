# world-in-one-day-dec3

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/arief114/world-in-one-day-dec3/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/arief114/world-in-one-day-dec3/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

The World in One Day — Thursday 3 December 2026. A newspaper front page that
sums up the day's world news in one image, drawn from scratch in HTML/CSS and
rendered to a 1024x1024 PNG (no network, fully deterministic).

31 dated stories across 12 regions, every one verified to have happened or
been first reported on Thursday 3 December 2026: the Kyiv mall strike and
Moscow's 918-drone claim, the Hormuz tanker mine, the Gaza storm flooding
20,000 tents, the Riyadh missile debris, Nepal declaring 3,915 flood missing
dead, Kim Keon Hee's five-year term upheld, Kim Jong-un's train home from
China, Spain's PP–Vox talks, the Denmark–France nuclear pact, the Nvidia
Senate hearing, November — the first month ever past 2°C — the Mackay M5.3
quake, and the Salvadoran offensive in Haiti, plus 18 more.

One hero scene and twelve illustrated scene cards, each drawn in code (not
photographs) with a red stat chip, a region tag, a headline, two lines of
body, a WHY IT MATTERS line, a source and a confidence pill — OFFICIAL,
CONFIRMED, REPORTED, CLAIM or FORECAST — on every story. Also: an IN NUMBERS
strip, a UTC timeline, a world map with numbered pins 1–13, a TONIGHT STILL
TO COME box, a HOW SURE legend, and a NOT 3 DECEMBER box that names the big
stories left out because they belong to other days — Buffett and Caine (1
Dec), Estonia's border closure (1 Dec), the Mauritania boat toll (reported
1 Dec, though some editions count it as 3 Dec), the UN famine warning
(2 Dec), the Epstein Files Bill (2 Dec) and Ford Cologne (1 Dec).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.png`: 1024x1024, 343,679 bytes (under 1 MiB). Two runs write
the same bytes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=2r03560m&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards</sub>
