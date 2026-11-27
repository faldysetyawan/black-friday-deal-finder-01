[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/faldysetyawan/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/faldysetyawan/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Deal Radar — Black Friday 2026

A static Black Friday / Cyber Monday deal finder. Every price was read at its
store on 27 November 2026 and is frozen in `app/data.js` together with the
time it was checked and the source it was read in. Nothing is fetched live.

## What it does

- Browse 36 checked deals across 8 stores, each with the sale price, the
  usual price, the discount, the check time, and a link to the store.
- Search, and filter by category, store, and minimum discount.
- Sort by deal score, biggest discount, lowest price, or biggest saving.
- Each deal gets a score (0–100) and a plain-language verdict ("True low",
  "Strong price", "Solid discount", "Routine sale") computed from the
  discount depth and the absolute saving.
- Products checked at several stores show a cross-store comparison table on
  their detail page.

## Run it

```
node main.ts      # copies app/ and screenshots/ to /output and writes dossier.json
node serve.ts     # local preview server
```

Or just open `app/index.html` in a browser — the site is plain HTML, CSS,
and JavaScript with no build step and no network loads.
