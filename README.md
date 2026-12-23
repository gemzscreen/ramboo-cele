# Ramboo CELE App

Board-style practice for the Civil Engineering Licensure Examination, built on
original parametric problems whose answers are computed and verified by code.
Part of the Darkwiz Lab family. See [`ROADMAP.md`](ROADMAP.md).

## Run it

Plain HTML/CSS/JS ES modules. Visitors download `dist/app.js`, then `dist/problems.js`, made
from them by `npm run offline-list`; run that after any change to the app. Then
serve the folder with any static server (it does not load from `file://`):

```bash
npx serve .
```

## Test it

```bash
npm install
```

```bash
npm test
```

Runs harness stages 1–3 (syntax, DOM, models and templates). See `ROADMAP.md` §6.

## Content

All problems are original. See [`docs/content-policy.md`](docs/content-policy.md).
