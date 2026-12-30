# Ramboo CELE App — Revamp Roadmap

**Roadmap doc:** R2.99 · created 2026-11-14 · updated 2026-12-30 · owner: Gemz (Engr. Gemar C. Tubalado)
**Product:** Ramboo CELE App (Darkwiz Lab family) — public rebuild of the personal "CELE Training App"
**Repo:** `gemzscreen/ramboo-cele` on GitHub (created 2026-11-14)
**App version:** v1.160.0 (1278 numeric problem types and 25 concept types with 295 questions, all verified; 281 terms; draft review page; past-board topic frequency table; self-hosted fonts; app shell with tabs, theme switch, About, installable; taxonomy; Practice and Exam modes; mistake bank; KPI dashboard and backup; tags pending — see §9) · legacy personal build = `legacy-4.9.1` (frozen, private)
**Current phase:** PHASE 2 — Study Hub, Live Figures & Scale-up (Phase 0 is done except the D4 archetype IDs; Phase 1 shipped in v1.0.0 without the visit counter, which is still open)
**Workflow:** GitHub repo + Claude Code (from Phase 0 onward)
**Source of truth:** `ROADMAP.md` in the repo. The claude.ai Project copy (`claude/CELE_REVAMP_ROADMAP.md`) is a mirror, refreshed only when Gemz works in claude.ai again.

> **Session protocol (read this first in every Claude Code session or chat)**
> 1. Read this file before doing anything else. It is the single source of truth.
> 2. Work only on the current phase unless Gemz says otherwise.
> 3. At the end of every session, update §9 Status Board and §10 Changelog in `ROADMAP.md`, and commit.
> 4. Never re-introduce JDCELearn / De La Cruz wording, figures, or solutions into the public app (see §3).
> 5. The repo is public (GitHub Pages). Never commit past-board PDFs, the legacy 4.9.1 bank, or anything from §3's "Never take" list. Private material lives outside the repo (see §7).
> 6. Never write PR or merge status into this file (no "PR open", "PR #N merged", merge-commit hashes, or "on branch X"). For finished work write only "shipped in vX.Y.Z". PR state is read from GitHub, so it cannot go stale here.

---

## 1. Vision

A free-first, mobile-first web app that helps CELE takers **understand** civil engineering and pass the PRC board exam, built entirely on **original** board-style problems. Free during growth (donation-supported), then tiered premium plans to fund development and hosting.

Reference model studied: ceboardexamgenerator.com (Engr. Clidez). We follow the **business path** (free generator → study content → accounts/leaderboards → paid tiers), not its look, names, wording, or content.

### What the reference site offers (studied 2026-11-14)
- Randomized exam generator with shuffled choices; settings for topics, number of situations, set number
- Exam styles: full "submit at end" exam and one-item-at-a-time live check
- Per-mode timers, mistake bank, avoid-repeat history
- Lecture notes per subject, video lessons, calculators/solvers, downloads
- Monthly/all-time leaderboards; Google sign-in; public usernames
- Community problem submission
- Premium: worked solutions, notes hub, saved solver work, ad-free; prepaid ₱99/1 mo, ₱249/3 mo, ₱799/1 yr; PayMongo (QR Ph) + Google Play

### Our differentiators
1. **True parametric generation** — same board pattern, new values every time, answer computed by code.
2. **Code-verified answers** — every template passes an automated solver test harness before release.
3. **Interactive "Live Figures"** — drag a load or change a value and the reactions, shear and moment diagrams redraw (see §4A).
4. **Understanding-first solutions** — every item links to its concept page and NSCP 2015 / ASEP reference.
5. **Board-faithful format** — PSAD/HGE as situations (3 sub-items), MSTE as standalone items; board-paced timers.
6. **Topic-weakness analytics** — mistakes mapped to the CELE 2026 coverage outline.

---

## 2. Versioning scheme (fresh start at v0.0.0)

| Layer | Format | Example | Bumps when |
|---|---|---|---|
| App | SemVer `MAJOR.MINOR.PATCH` | v0.3.2 | pre-1.0: MINOR = feature milestone, PATCH = fix. From v1.0.0: MAJOR = phase milestone / breaking data change |
| Content bank | `BANK-YYYY.MM-rN` | BANK-2026.12-r3 | templates added/revised |
| Roadmap doc | `R#.#` | R1.3 | plan changes |

Git tags match app versions (`v0.1.0`), and every release has a `CHANGELOG.md` entry.

**Phase → version map**
| Phase | App versions | Theme |
|---|---|---|
| 0 | v0.0.x | Foundation: decisions, repo scaffold, taxonomy, design system, template engine skeleton |
| 1 | v0.1.0 → **v1.0.0** | Free core. v1.0.0 = first public launch |
| 2 | v1.1 – v1.x | Study hub, Live Figures, calculators, content scale-up |
| 3 | v2.0 – v2.x | Accounts, cloud sync, leaderboards (Supabase) |
| 4 | v3.0 – v3.x | Monetization (tiers, payments) |
| 5 | v4.0+ | Growth (community bank, faculty mode, Android) |

`legacy-4.9.1` (the old single-file CELE Training App) is **frozen as a private archive** and is never deployed publicly.

---

## 3. Original Content Policy (non-negotiable)

Copyright protects **expression** (wording, figures, worked solutions, layout), not **ideas** (a topic, a structure type, a formula, an exam pattern). Changing only the numbers on someone else's problem keeps their expression, so it can still be treated as a copy. Our rule therefore goes further than "change the values."

**Allowed to take from past boards / JDCELearn booklets**
- Topic, concept, and frequency (e.g., "propped cantilever, find reaction — seen 4 of 7 sittings")
- Generic problem archetype (e.g., "simply supported beam with overhang, UDL + point load, find max moment")
- Exam structure facts (situations of 3, item counts, timing)

**Never take**
- Stem wording or sentence structure, answer choices, figures (including traced redraws), solution text or solution sequence, branding/watermarks

**Every public item must be**
1. Written fresh from the archetype (new scenario, own wording)
2. Drawn from our own geometry (figure generated from template variables, not traced)
3. Solved independently and coded as a solver function
4. Verified by the harness (§6) on many random instances
5. Tagged with concept + code reference (NSCP 2015 section / standard formula)

**Role of the legacy bank (1,098 transcribed items):** private topic/frequency index only. Never shipped, never committed.

**Labels:** use "board-style" / "patterned after recurring board topics." Never claim "actual board question" or "official PRC key." Keep Gemz's standard disclaimer on all generated sets:
> "The problems in this test questionnaire are not exact copies of the actual board exam. They are designed to closely resemble the style, structure, and level of difficulty of real board exam questions to help examinees prepare effectively."

*Not legal advice — before charging money (Phase 4), have the policy and terms reviewed by a lawyer familiar with PH IP law (RA 8293).*

---

## 4. Product scope by phase

### PHASE 0 — Foundation & Decisions (v0.0.x)
Goal: lock every decision that is expensive to change later, and stand up the repo.
- [x] D1 Brand: **Ramboo CELE App**, Darkwiz Lab family (renamed from WREN on 2026-11-14). Repo is `gemzscreen/ramboo-cele` → Pages URL `https://gemzscreen.github.io/ramboo-cele/`. Spelling check closed 2026-11-14: the repo on GitHub is spelled "ramboo" (double o), matching the app name
- [x] D2 Stack & workflow: **GitHub repo + Claude Code**; plain HTML/CSS/JS ES modules, no build step to start
- [x] D3 Hosting: **GitHub Pages** (static front end) + **Supabase** back end on a new, separate account (new email; QS CRM stays on its own account). Account can be created now; first tables needed in Phase 3
- [ ] D4 Topic taxonomy: build from `CELE Coverage 2026 1.pdf` + frequency table from the 12 past-board sittings → `content/taxonomy.json` (subject → topic → subtopic → archetype IDs). Source PDFs read from the private folder (§7), never committed. **First cut built 2026-11-15 (v0.0.9):** `content/taxonomy.json` has the 3 subjects, weights and 39 PRC topics from the coverage PDF, plus 165 draft subtopics (the PDF lists none; marked `origin: draft`); the four templates are tagged and Stage 3 checks it. **Subtopics and placements approved 2026-11-15** (origin now `ramboo`). **Frequency counted 2026-11-15 (v0.0.13):** `content/frequency.json` holds items and situations per topic per sitting, sittings seen, average share and rank for each subject, from the private legacy bank (counts only; Stage 3 checks it). The bank covers **7 sittings per subject (Apr 2023 to Mar 2026), not 12**. **Still open:** archetype IDs per subtopic (needs the private sittings), and the MSTE and HGE counts for May 2019, Nov 2019, Nov 2021, May 2022 and Nov 2022 (no papers on file). PSAD is counted over all 12 since v1.146.0
- [x] D5 Template schema v1 (draft in §5) — **approved 2026-11-15** as implemented (§5, five points), with the four templates as the pattern for later ones. Implemented 2026-11-14 with three changes from the draft, listed in §5 "Schema v1 as implemented"; first template `PSAD-BEAM-SS-001` passes Stage 3. Must satisfy the Live Figures requirement (§4A)
- [x] D6 Design system: Darkwiz Lab look → `docs/design-system.md` (v0.1 with `css/tokens.css`) — **approved 2026-11-15**, Night palette included. Follow-up, not a blocker: the Darkwiz Lab site URL is now on record (`https://darkwizlab.com/`, received 2026-11-15); Barlow / Barlow Condensed are self-hosted (v0.0.12) and still to be compared with the site's CSS. Starting cues captured from the Live Figure hero (§4A "Visual spec"); confirm fonts/colors against the Darkwiz Lab site CSS
- [x] D7 Phase 1 content and structure: **mirror the legacy CELE Training App setup** (see Phase 1), rebuilt with original templates. Minimum: enough templates to fill one full board-paced mock per subject without repeating an archetype — PSAD 75 items (25 situations), MSTE 75 items, HGE 50 items (~17 situations)
- [x] D8 Donations: **GCash/Maya QR + Ko-fi** — Ko-fi link `https://ko-fi.com/darkwizlab` and the GCash/Maya (InstaPay) QR image received 2026-11-15; both are on the About page (QR shipped in v1.145.0)
- [x] D9 Analytics & privacy — **approved 2026-11-15:** no analytics until v1.0.0, then one cookieless counter (GoatCounter); notice wording in `docs/privacy-notice.md` approved. Public contact email received 2026-11-15: `admin@darkwizlab.com`; still to be added to `docs/privacy-notice.md` before the notice is published
- [x] D10 Timeline: Gemz is in the Philippines and available for about 1 month from 2026-11-14 (before the Brunei move). Target: finish Phase 0 in week 1, Phase 1 in weeks 2–4 (stretch goal: v1.0.0 before departure)
- [x] Repo scaffold (§7), `CLAUDE.md`, `ROADMAP.md`, `CHANGELOG.md`, `.gitignore`, harness stages 1–3 wired, GitHub Pages on — shipped in v0.0.1 (2026-11-14), hero PNG added. Tag **v0.0.1** still to be created by Gemz (see §9)

**Exit criteria:** D4, D5, D6, D9 closed; repo live on GitHub Pages showing a placeholder shell.

### PHASE 1 — Free Core (v0.1.0 → v1.0.0)
Mirrors the legacy CELE Training App structure, rebuilt clean:
- New UI per design system; PWA installable; Auto/Day/Night theme; frozen app bar, clock/greeting
- Subject tabs: **PSAD / MSTE / HGE / TERMS**
- Drill sizes like legacy: **5 items** (quick drill), **10 items** (full set), **Random Mock Set** (full board length). PSAD/HGE drills draw whole situations (1 or 3 situations); MSTE draws individual items
- Board pacing from legacy, timer locked on start: PSAD 75 items / 6 h (4.8 min/item) · MSTE 75 items / 5 h (4.0 min/item) · HGE 50 items / 4 h (4.8 min/item); pause/cancel with in-app modals
- Modes: *Practice* (each answer checked on the spot; the worked solution appears once the situation's last item is checked, so it cannot give away later items — confirmed 2026-11-15) · *Exam* (solutions at the end; mock sets are exam-only)
- **Exam Generator** settings: subject → topics → size → mode
- Avoid-repeat history; **mistake bank** (local) with "exam from my mistakes"
- Results and KPI dashboard: score, time, per-topic breakdown, study recommendations, Reset KPIs
- Self-study lectures screen (subject tabs) carried over as a stub, filled in Phase 2
- "Predicted Sets" reborn as **Board-Trend Sets**: original templates ranked by past-board topic frequency
- Local progress (localStorage/IndexedDB), export/import backup JSON
- Disclaimer, About, donation buttons (GCash/Maya QR, Ko-fi)
- Past Boards tab (verbatim transcriptions) is **dropped** from the public app

### PHASE 2 — Study Hub, Live Figures & Scale-up (v1.1+)
- Concept pages per topic: theory, formulas, NSCP 2015 references, 1–2 worked examples (original)
- **Live Figures** in solutions and study pages (§4A)
- Formula sheets per subject (printable) — shipped in v1.13.0
- Calculators built on the same engine: beam (V/M), truss, column/footing checks, soil phase relations, hydrostatics, curve/surveying tools
- Content scale-up toward full taxonomy coverage; TERMS bank rewritten originally

### 4A. Live Figures — interactive training and solutions (build in Phase 2, design for it in Phase 0)
Reference: Darkwiz Lab site hero (screenshot received 2026-11-14 → commit as `docs/reference/live-figure-hero.png`). A working simply supported beam: the user moves the point load or changes P, and the reactions, shear diagram and moment diagram redraw, checked against hand formulas (R_A = Pb/L, R_B = Pa/L, M_max = Pab/L).

**Reference values (use as the first Stage-3 test case):** L = 6.00 m, P = 40 kN, a = 2.00 m, b = 4.00 m → R_A = 26.7 kN, R_B = 13.3 kN, V_max = 26.7 kN, M_max = 53.3 kN·m. (Checked: 40·4/6 = 26.67; 40·2/6 = 13.33; 40·2·4/6 = 53.33.)

**Visual spec (from the screenshot):**
- Canvas: off-white "engineering paper" panel with a fine blue-grey grid (minor + major lines); thin outer border, soft shadow
- Beam: white rectangle, dark ink outline; pin support at A (triangle + hatched ground), roller at B (triangle + wheels + hatched ground); A/B labels above the supports
- Point load: amber/gold arrow with a circular drag handle on top; label "P = 40 kN" in amber
- Reactions: black upward arrows outside each support, labelled R_A / R_B with subscripts and values
- Dimension line under the beam: tick marks at A, the load and B; "a = …", "b = …" above, "L = …" below
- Dotted vertical guide from the load down through both diagrams
- Shear diagram "V": blue outline, light blue fill, end values labelled (+26.7 / −13.3)
- Moment diagram "M": red outline, light red fill, peak value labelled at the load (53.3 kN·m); positive moment drawn upward
- Control strip: two sliders (Load position, Load P) with blue ring thumbs on a grey track; current value right-aligned in bold
- Stat row: four tiles (Reaction at A, Reaction at B, Max shear, Max moment), small grey caption, large bold value; max shear in blue and max moment in red to match the diagrams
- Type: condensed grotesque sans (looks like Barlow / Barlow Condensed — confirm from the site CSS); bold condensed letters for V and M

**Engine rules:**
- **One engine, three uses:** the same pure solver + figure-generator functions drive (1) the generated exam item, (2) an "Explore" panel in its solution, (3) the Study-hub calculators.
- **Phase 0 requirement (D5):** solvers must be pure functions of the template variables and return intermediate values (reactions, V(x), M(x), etc.), not only final answers; figure generators take the same variables.
- **Interactions:** drag loads/supports along the member, sliders for P, w, L, a; live diagrams with max values labelled; "reset to problem values" button.
- **Verification:** each Live Figure gets Stage-3 harness tests comparing its outputs against closed-form hand formulas over random inputs.
- **Added in v1.9.0, nine more (18 in all, grouped by subject):** truss with a moving load, concrete beam section, steel column curve, vertical curve, retaining wall, effective stress, soil strength (Mohr-Coulomb), floating stability, specific energy. Definitions in `js/live/structures.js` and `js/live/soilWater.js`.
- **Built (v1.7.0), nine in the Learn tab:** simply supported beam with a point load, overhanging beam, cantilever, truck crossing a girder, Mohr's circle, force on a gate, soil phase diagram, horizontal curve, projectile. One generic panel (`js/ui/liveFigures.js`) and one definition per figure (`js/live/figures.js`): sliders, drag handles, solver, drawing, four results and one line on what to see. Stage 2 runs every figure over its slider corners and checks that every handle maps back to its own values.
- **Added in v1.12.0, 26 in all:** influence lines, column interaction, prestressed beam, footing pressure, consolidation with time, pipe between reservoirs, traffic flow, box of largest volume (`js/live/design.js`, `js/figures/liveDesign.js`).
- **Added in v1.17.0, 32 in all:** shaft in torsion, two-span beam, compaction curve, slope on a plane, critical path, normal curve (`js/live/more.js`, `js/figures/liveMore.js`).
- **Added in v1.25.0, 38 in all:** bearing capacity with its slip surface, V-notch weir, pump and pipe system, loan over the years, tangent and secant, flow net under sheet piles (`js/live/waterAndMoney.js`, `js/figures/liveWaterAndMoney.js`).
- **Added in v1.29.0, 42 in all:** hydraulic jump, braced cut, least-squares line, queue at a signal (`js/live/jumpAndQueue.js`, `js/figures/liveJumpAndQueue.js`).
- **Added in v1.37.0, 48 in all:** car on a banked curve, retaining wall check, break-even of two methods, flow in a canal, building in steady shaking, spinning tank (`js/live/roadsAndTanks.js`, `js/figures/liveRoadsAndTanks.js`).
- **Own page since v1.32.0** (`#view-live`, beside Home): a gallery with thumbnails by subject; for each figure a play button on every slider, the starting value under each result, a challenge (reach a result within 2%, always reachable because it is taken from real slider values; solved marks are kept on the device; since v1.141.1 the mark reads "✓ Solved" and a note says that it is not a verification), a prediction (up, same or down), a chart of any result against any slider, a note on where it is met on a real job, and its formulas. Logic in `js/live/explore.js` (pure), notes in `js/live/context.js` (audited; Stage 2 requires an entry for every figure), chart in `js/figures/liveChart.js`.
- **Plumbing (since v1.142.0):** a fourth tab after HGE, asked for by Gemz on 2026-12-28, figures only. Its figures have `subject: 'Plumbing'` and `topic: null`, so there is no Practise button and nothing in the bank, the taxonomy or the tests. Definitions in `js/live/plumbingSupply.js`, `plumbingDrain.js` and `plumbingMore.js`, drawings in `js/figures/livePlumbingSupply.js`, `livePlumbingDrain.js` and `livePlumbingMore.js`, pipes and moving water in `js/figures/plumbingParts.js` (`flow`, `pipe`, `pump`), motion in `css/figures.css`. Candidates: vent sizes, rainwater tank through the year, hot water return loop, fire hose and sprinkler, pressure reducing valve, cooling of a hot water pipe, siphonic roof drain.
- **Sorted by topic (since v1.144.0):** the page order is the tree in `js/live/groups.js` (subject, topic, subtopic, ids). Every figure must be there exactly once; Stage 2 checks it. **Added in v1.144.0, 242 in all:** parts of a building (`js/live/buildingParts.js`, `js/figures/liveBuildingParts.js`) and real jobs (`js/live/siteScenes.js`, `js/figures/liveSiteScenes.js`).
- **To add one:** a place in `js/live/groups.js`, a solver in `js/models/` with its check, a drawing in one of the `js/figures/live*.js` files, and a definition in one of the files of `js/live/`, listed in `js/live/figures.js`, an entry in `js/live/context.js`, and what the result means in the real world in `js/live/verdicts.js` (since v1.71.0; state any strength that is assumed). Candidates: two-way slab strips, composite beam, fill on soft clay, step ladder, footing of a sign, Pitot tube. **Added in v1.74.0, 108 in all:** crate that slides or tips, gate that opens by itself, hydraulic jack, nine piles, earthquake on each floor, level between two rods (`js/live/cratesAndPiles.js`, `js/figures/liveCratesAndPiles.js`). **Added in v1.78.0, 114 in all:** car over a hill, two pipes in a bin, shaft held at both ends, marker post in a river, sector gate, prop over a fence (`js/live/hillsAndPosts.js`, `js/figures/liveHillsAndPosts.js`). **Added in v1.83.0, 120 in all:** load on two cables, stiff bar on two rods, lock gates, river over its bank, best size of an order, boat across a river (`js/live/locksAndBoats.js`, `js/figures/liveLocksAndBoats.js`). **Added in v1.87.0, 126 in all:** buried tank that wants to float, lens and its image, lamp for night work, wheel over a buried pipe, two beams that cross, winch and a heavy chain (`js/live/lampsAndPipes.js`, `js/figures/liveLampsAndPipes.js`). **Added in v1.91.0, 132 in all:** rope around a bollard, ring of an arch dam, water tank on a truck, beam with a king post, curve through three points, overloaded trucks (`js/live/ropesAndRings.js`, `js/figures/liveRopesAndRings.js`). **Added in v1.95.0, 138 in all:** forklift, two pumps side by side, sand drains, rock on a sloping crack, bus or car, lower price (`js/live/forksAndFares.js`, `js/figures/liveForksAndFares.js`).

### PHASE 3 — Accounts & Cloud (v2.0+)
- Backend: Supabase (Postgres + Auth + Row Level Security + Edge Functions) on the dedicated Ramboo account
- Google sign-in; public username (real name hidden); avatar
- Cloud sync of history, mistakes, analytics
- Leaderboards: monthly + all-time, timed Exam mode only, reset 1st of month PH time
- Move templates/solutions server-side (prerequisite for paywall — anything shipped in client JS cannot be gated)

### PHASE 4 — Monetization (v3.0+)
- Tiers (draft, finalize later): **Free** (generator, instant check, limited solutions/day) · **Premium** (full step-by-step solutions, Live Figures in solutions, unlimited mistake-bank exams, analytics, printable sets, ad-free)
- Prepaid plans (no auto-renew to start); price benchmark: ₱99 / ₱249 / ₱799
- Payments: PayMongo (QR Ph / e-wallets / cards); webhook → Edge Function → entitlement table
- Prerequisites: business registration (DTI) + BIR registration for app income, Terms of Service, Refund policy, Privacy Notice; lawyer review of §3

### PHASE 5 — Growth (v4.0+)
- Community problem submission with moderation + originality check + contributor credit
- Faculty mode (generate printable sets with answer keys for review centers/schools)
- Live-check mode for livestream teaching
- Android app (TWA wrapper of the PWA) / Google Play billing

---

## 5. Data model — Template schema v1 (draft)

```json
{
  "id": "PSAD-BEAM-OH-001",
  "subject": "PSAD",
  "topic": "Structural Analysis > Beams",
  "archetype": "Simply supported beam with overhang, UDL + point load",
  "format": "situation",          // "situation" (3 sub-items) | "single"
  "board_frequency": "4/7 sittings (2023-2026)",
  "difficulty": 2,                // 1-3
  "vars": {
    "L":  {"min": 5, "max": 9, "step": 0.5, "unit": "m"},
    "a":  {"min": 1.5, "max": 3, "step": 0.5, "unit": "m"},
    "w":  {"min": 10, "max": 30, "step": 2, "unit": "kN/m"},
    "P":  {"min": 20, "max": 60, "step": 5, "unit": "kN"}
  },
  "constraints": ["a < L/2"],
  "stem": "A beam {L} m long rests on supports ... (original wording)",
  "figure": "fig_beam_overhang",  // SVG generator: (vars) -> SVG; reused by Live Figures
  "model": "beamOverhangModel",   // pure solver: (vars) -> {RA, RB, V(x), M(x), Mmax, ...}
  "live": {"draggable": ["P.x"], "sliders": ["P", "w", "L", "a"]},
  "items": [
    {"ask": "Reaction at A (kN)", "pick": "RA", "sig": 3,
     "distractors": ["swapSupports", "omitOverhangLoad", "halfUDL"]}
  ],
  "solution_steps": "solutionBeamOverhang",
  "refs": ["Statics: equilibrium", "NSCP 2015 Sec. 405 (if applicable)"],
  "reference_instance": {"L": 6, "a": 2, "w": 20, "P": 40, "answers": [ ... hand-verified ... ]},
  "status": "draft|verified|live",
  "bank_version": "BANK-2026.12-r1"
}
```

**Concept types (v1.8.0)** hold definition and judgement questions. For PSAD and HGE (v1.10.0) the file has `situations` instead of `questions`: a list of `[stem, [three questions]]`, since those subjects come in situations of three items. One file is a list of `[question, right answer, wrong answers, why]` for one subtopic, wrapped by `conceptType` in `js/engine/concept.js`; its only value `k` is the number of the question, so sets, saving, mistakes and avoid-repeat work as for any type. In board-trend sets a topic asks definitions in their past share (`TREND_DEFINITIONS`, checked against `content/frequency.json`). To add questions: write them, have an independent reader answer them blind, then record those answers in `tests/concept-key.json`; Stage 3 fails when the key and the file differ. A right answer must not stand out by its length, and Philippine rules cite the current order (D.O. 252-25 replaced D.O. 198-18 in 2025).
Distractors come from **named common mistakes** (wrong support, missing load, unit slip), so wrong choices teach something.

### Schema v1 as implemented (2026-11-14; approved 2026-11-15 — D5)
Working example: `content/templates/psad/PSAD-BEAM-SS-001.js`. Templates are ES modules, which allowed three changes from the draft above:
1. **`model`, `figure`, `solution` are imported functions, not name strings.** No registry to keep in step; a missing solver is a load error instead of a runtime lookup failure. (`solution_steps` is renamed `solution`.)
2. **Constraints are `{rule, test}` pairs** — `rule` is the readable text (`"a <= L - 1"`), `test` is the function the generator and harness run. No expression parser needed.
3. **Each distractor is `{name, value}`** — the named mistake plus its formula. List five or more, some smaller and some larger than the answer: the generator draws three at random, varies how many are smaller than the answer (Stage 3 fails an item whose answer always has the same rank), and skips any that lands on, or within 2% of, a choice already chosen, so two choices can never differ by a rounding slip. Stage 3 fails the template if any instance ends with fewer than four distinct choices.

4. **Engine rules added with the second and third templates (v0.0.4):** an item may declare `valid(value, vars, result)` to reject impossible choices; a value set is never used when a keyed answer sits on a rounding boundary at the item's `sig` (next digit a bare 5); rounding is decimal half-up; if named mistakes run out, a labelled `arithmeticSlip` fallback fills the gap, and Stage 3 fails an item that needs it in more than 10% of value sets. Every template must be listed in `js/engine/bank.js`.

5. **Taxonomy tags (v0.0.9):** a template carries `topic_id` and `subtopic_id` (ids from `content/taxonomy.json`, pattern `subject.topic.subtopic`). `topic` stays as the display label and must equal the taxonomy's topic name; Stage 3 enforces this so the two cannot drift.

Also: items carry `unit`; `reference_instance` is `{vars, answers}` with answers as the displayed strings; `board_frequency` and `bank_version` are `null` until D4 and the first bank release. Solution text must be written from the given values, never from rounded intermediates, so the working shown reproduces the key.

---

## 6. Quality harness (carried from legacy, extended)
1. **Stage 1 — Syntax:** `node --check` on every script/module
2. **Stage 2 — DOM:** jsdom run of the full app; counts, IDs unique, references resolve, no console errors
3. **Stage 3 — Models and templates:** per template, run every allowed value combination (≥1000 random instances when the grid is too large) → answers finite and physically valid, all choices distinct, correct choice present, constraints respected, **reference instance matches hand-solved values**; Live Figure models checked against closed-form formulas
4. **Stage 4 — Originality check:** scan stems against the private legacy bank for long verbatim overlaps (fail if any ≥8-word run matches). `tools/originality.js`, run by hand with the private papers as text; skipped in CI
5. Accuracy principles stay: flag, don't silently fix; numeric re-derivation before any key change.

Harness runs locally in Claude Code and (stages 1–3) in GitHub Actions on every push.

---

## 7. Repo structure (approved direction, finalize at scaffold)
```
ramboo-cele/                     (PUBLIC — GitHub Pages)
  index.html            app shell
  review.html           draft review page (development; not linked from the app)
  manifest.webmanifest  web app manifest (installable)
  icons/                app icon: icon.svg + PNG 180 / 192 / 512
  css/                  design system: fonts.css, tokens.css (all tokens), base.css, components.css, figures.css
  fonts/                Barlow and Barlow Condensed .woff2 (self-hosted) + OFL.txt
  js/  engine/          generator, rng, format, bank, exam, timer, storage
       models/          pure solvers (shared by items, Live Figures, calculators)
       figures/         SVG generators
       live/            Live Figure interaction layer
       ui/              screens
  dist/app.js           generated: the app with the outline of each problem type (`npm run offline-list`)
  dist/problems.js      generated: every whole problem type, fetched right after the start (js/start.js)
  content/
    taxonomy.json
    templates/psad/*.js  mste/*.js  hge/*.js
    terms/*.json
    concepts/*.md
  tests/                harness stages 1-4 (run.js + one file per stage; `npm test` = stages 1-3)
    models/             <model>.check.js — closed-form checks, one per file in js/models/ (required)
    engine/             *.check.js — exam engine, timer and storage checks
  docs/                 design-system.md, content-policy.md, privacy-and-analytics.md, privacy-notice.md, reference/live-figure-hero.png
  CLAUDE.md             tells Claude Code to read ROADMAP.md first + session protocol
  ROADMAP.md            this file (source of truth)
  CHANGELOG.md
  package.json          dev-only: jsdom for the harness, esbuild for dist/app.js
  .github/workflows/    harness.yml — stages 1-3 on every push / PR
  .nojekyll             serve files as-is on GitHub Pages
  .gitignore

ramboo-private/                  (NOT in any public repo — sibling folder on Gemz's PC)
  past-boards/          PSAD/MSTC/HPGE board PDFs, CELE Coverage 2026 PDF
  legacy-4.9.1/         old index.html + transcribed bank (frequency index, Stage 4 input)
```

---

## 8. Decision Log
| # | Date | Decision | Notes |
|---|---|---|---|
| — | 2026-11-14 | Revamp approved; legacy 4.9.1 frozen private | Gemz |
| — | 2026-11-14 | Content is original parametric problems only; JDCELearn used as topic/frequency index only | See §3 |
| D1 | 2026-11-14 | Name: **Ramboo CELE App** (Darkwiz Lab family); repo `ramboo-cele` | Replaces "WREN"; repo spelling confirmed (double o) |
| D2 | 2026-11-14 | GitHub repo + Claude Code workflow | Replaces single-file chat uploads |
| D3 | 2026-11-14 | GitHub Pages + Supabase (new separate account) | QS CRM keeps its own Supabase |
| D7 | 2026-11-14 | Phase 1 mirrors legacy app structure, original content | Full mock per subject: 75 / 75 / 50 |
| D8 | 2026-11-14 | Donations: GCash/Maya QR + Ko-fi | |
| D10 | 2026-11-14 | ~1 month available in PH before Brunei | Phase 0 wk 1, Phase 1 wks 2–4 |
| V | 2026-11-14 | Versioning restarts at **v0.0.0**; v1.0.0 = public launch | Replaces the v5.x plan in R1.0 |
| LF | 2026-11-14 | Live Figures (interactive diagrams in training/solutions) adopted | Build Phase 2; schema ready in Phase 0 |
| SOT | 2026-11-14 | Repo `ROADMAP.md` is the source of truth; Project doc is a mirror | Claude Code can't read Project docs |
| D4 | 2026-11-15 | Taxonomy subtopics approved; determinate beams under Theory of Structures; simple curves under Construction Surveying and Layout; "Water Supply" and "Soil Properties" are two topics | D4 stays open for past-board frequency and archetype IDs |
| D5 | 2026-11-15 | Template schema v1 approved as implemented; the four templates are the pattern | §5, five points |
| D6 | 2026-11-15 | Design system v0.1 approved, Night palette included | Fonts: Barlow family, to self-host; site URL still wanted |
| D9 | 2026-11-15 | No analytics until v1.0.0, then one cookieless counter (GoatCounter); notice wording approved | Contact email needed before publishing |
| D4 | 2026-11-15 | Past-board frequency counted from the legacy bank into `content/frequency.json`; ranked per subject by average share of a sitting | 7 sittings per subject, not 12; MSTE algebra / geometry / trig items (54) and 8 others kept "unmapped" pending Gemz |
| D4 | 2026-11-15 | The MSTE algebra / geometry / trigonometry items (54) and the 8 others stay unmapped; no pre-calculus topic is added | Gemz; the taxonomy keeps to the PRC topic list |
| D4 | 2026-12-30 | PSAD is counted over 12 sittings (May 2019 to Mar 2026); MSTE and HGE stay at 7, since no older papers of theirs are on file. New problems go first to topics whose share of the boards is larger than their share of the bank | Gemz asked for the missing sittings and for problems by board trend |
| — | 2026-11-15 | Claude merges its own PRs when CI (stages 1 to 3) passes, and continues without waiting | Gemz: "merge and go"; new templates still enter as `draft` for his review |
| — | 2026-11-15 | Practice mode holds a situation's solution until its last item is checked | As built |
| — | 2026-11-16 | The roadmap never records PR or merge status; finished work is written only as "shipped in vX.Y.Z" | Gemz; rule added to `CLAUDE.md` and the session protocol so the Status Board cannot go stale after a merge |
| — | 2026-11-15 | Study advice: a topic is judged after 3 items; under 50% review, under 75% keep practising. Reset KPIs keeps the mistakes list | As built in v0.0.10 |
| — | 2026-12-23 | The item-by-item review of drafts is delegated to independent AI auditors: each solves the items blind, then criticises stem, code use, solution, choices and figure. A type becomes `verified` after its findings are fixed and re-audited | Gemz: "I cannot review them 1 by 1 … audit them using an independent auditor". The About page says that no licensed engineer has checked every item |
| D2 | 2026-12-23 | Visitors download one generated file, `dist/app.js`, instead of about 700 modules; the sources stay plain ES modules. The generated file is committed and Stage 2 fails when it is out of date, so GitHub Pages still serves the repo as it is. The app opens from its stored copy and offers a new version with a button | Gemz asked for access "as fast and smooth as possible" and to take recommended choices overnight. Slow-phone test: first visit 13.7 s before, 2.0 s after |

---

## 9. Status Board
- **Phase:** 2 — Study Hub, Live Figures & Scale-up. From Phase 0, D4 has its past-board frequency table (shipped in v0.0.13); only archetype IDs per subtopic are left, and they need the private sittings. · **App:** v1.160.0
- **Done:** roadmap R2.99; D1, D2, D3, D5, D6, D7, D8, D9, D10 decided. Shipped in v0.0.1 to v0.0.8: scaffold, harness, CI, Pages; design system and tokens; template engine, Live Figure, exhaustive Stage 3; D9 paper and privacy notice; the first four templates, all `verified` — `PSAD-BEAM-SS-001`, `PSAD-BEAM-SS-002`, `MSTE-SURV-CURVE-001`, `HGE-HYDRO-GATE-001`; exam engine, Practice and Exam modes, mistake bank, avoid-repeat. Shipped in v0.0.9: `content/taxonomy.json` — 3 subjects, 39 PRC topics, 165 approved subtopics, templates tagged. v0.0.10: Progress card — KPI dashboard, study recommendations, Reset KPIs, backup. v0.0.11: app shell — tabs, Auto/Day/Night switch, About, manifest and icon. v0.0.12: self-hosted Barlow fonts. v0.0.13: `content/frequency.json` — 1,098 legacy items counted into the 39 topics across 7 sittings, ranked per subject, checked by Stage 3. Top of each ranking: PSAD Theory of Structures, Steel, Strength of Materials; MSTE Construction Management, Physics, Calculus; HGE Hydrostatics, Fluid Flow, Soil Strength and Tests. v0.0.14: ten `draft` templates — PSAD `PSAD-TOS-PROPPED-001`, `PSAD-STEEL-COL-001`, `PSAD-SOM-TORSION-001`, `PSAD-RC-BEAM-001`; MSTE `MSTE-ECON-LOAN-001`, `MSTE-PHYS-PROJ-001`, `MSTE-CALC-BOX-001`; HGE `HGE-FLOW-PIPE-001`, `HGE-SOIL-TRIAX-001`, `HGE-SOIL-PHASE-001`; `board_frequency` filled on every template and checked by Stage 3. v0.0.15: ten `draft` templates — PSAD `PSAD-EM-FRICTION-001`, `PSAD-FTG-SHEAR-001`, `PSAD-PSC-STRESS-001`; MSTE `MSTE-CM-PERT-001`, `MSTE-TRANS-GREEN-001`, `MSTE-EDA-BINOM-001`, `MSTE-HWY-SSD-001`; HGE `HGE-SOIL-STRESS-001`, `HGE-BUOY-BARGE-001`, `HGE-CONSOL-NC-001`. v0.0.16: twelve `draft` templates — PSAD `PSAD-TOS-FIXED-001`, `PSAD-STEEL-TENSION-001`, `PSAD-SOM-MOHR-001`, `PSAD-SOM-VESSEL-001`, `PSAD-RC-COLUMN-001`; MSTE `MSTE-DE-COOL-001`, `MSTE-NM-SIMPSON-001`, `MSTE-ECON-SYD-001`; HGE `HGE-REL-ROTATE-001`, `HGE-PERM-LAYER-001`, `HGE-BEAR-TERZ-001`, `HGE-COMP-BORROW-001`. **v0.0.17: MSTE batch four, fifteen `draft` standalone items, each with its own solver, an independent check and a hand-solved reference** — Construction Management/Economics: `MSTE-CM-PROD-001` (excavator production), `MSTE-CM-CRASH-001` (time-cost crashing), `MSTE-ECON-EUAC-001` (equivalent uniform annual cost), `MSTE-ECON-BE-001` (break-even between two options), `MSTE-QS-EARTH-001` (end-area earthwork); Mathematics and physics: `MSTE-PHYS-EXPAN-001` (thermal expansion), `MSTE-PHYS-SPRING-001` (work-energy with a spring), `MSTE-CALC-REV-001` (volume of revolution), `MSTE-CALC-RATE-001` (related rates), `MSTE-EDA-NORMAL-001` (normal probability); Transportation: `MSTE-TRANS-WEBSTER-001` (signal cycle), `MSTE-HWY-SUPER-001` (curve radius from e + f), `MSTE-TRANS-PHF-001` (peak-hour factor); Surveying: `MSTE-SURV-VCURVE-001` (lowest point of a sag curve), `MSTE-SURV-STADIA-001` (stadia, inclined sight). **v0.0.18: draft review page** (`review.html`, not linked from the app): each draft on its hand-solved values, Approve / Needs fix with a note, decisions exported as JSON. **v0.0.19: figures** on 8 PSAD and 4 HGE draft situations, peso sign in front of amounts, spring solution symbol. **v0.0.20: figures** on the ten remaining PSAD and HGE situations, so none is text only. **v0.0.21: MSTE batch five**, fifteen `draft` items; every MSTE topic now has a template. **v0.0.22: six HGE situations**, `draft`, one for each topic that had none. **v0.0.23: six PSAD situations**, `draft`; every PRC topic now has a template. **v0.0.24: practice by topic**, the topic filter for both modes. **v0.0.25: five PSAD situations**, `draft`; PSAD meets its target of 25. **v0.0.26: MSTE batch six**, fifteen `draft` items on subtopics that had none. **v0.0.27: MSTE batch seven**, nineteen `draft` items; MSTE meets its target of 75, so every subject has enough for one full mock. **v0.0.28: mock set** at full board length, saved on the device and resumable. **v0.0.29: Board trend sets**, topics drawn in proportion to their past share. **v0.0.30: offline use** after the first visit, Ko-fi link and contact address on the About page. **v0.0.31: independent audit**, 113 types solved blind and corrected, all 117 `verified`; originality check built and passed. **v0.1.0: Terms tab**, 281 original definitions in 54 groups, audited blind; greeting and clock; lectures note. **v1.0.0: first public release**, privacy notice in the app, launch wording. **v1.1.0: lectures** for all 39 PRC topics in the Learn tab (`content/lectures/`), audited; first Phase 2 release. **v1.2.0: Try your own values**, sliders on all 117 problem types (`js/ui/calculator.js`, names in `content/labels.js`; a new problem type needs its line there); terms in the backup. **v1.3.0: eight new HGE types** (Hydrostatics 4, Fluid Flow 4, Soil Strength 3, counting the older ones), audited blind; HGE now 25 types, 125 in all. **v1.4.0: eight new PSAD types** (Theory of Structures 4, Strength of Materials 2, Steel 1, Reinforced Concrete 1), audited blind; PSAD now 33 types, 133 in all. **v1.5.0: eleven new MSTE types** (Safety 5, Materials 6), audited blind; MSTE now 86 types, 144 in all. **v1.6.0: homepage**, one theme button, version history (`content/releases.js`, needs an entry at every version bump), Darkwiz Lab links. **v1.7.0: nine Live Figures** in the Learn tab (§4A), with one generic panel and one definition per figure. **v1.8.0: concept types**, 118 definition and judgement questions for MSTE Safety (5 types) and Materials (6 types), each answered blind by an independent auditor (§5). **v1.9.0: nine more Live Figures**, 18 in all, grouped by subject (§4A). **v1.10.0: 97 definition and theory questions** for MSTE Construction Management and four HGE topics, audited blind (97 of 97). **v1.11.0: 80 definition and theory questions** for Surveying, Highway, PSAD Strength of Materials, Governing Codes and Prestressed Concrete, and HGE Compaction and Consolidation, audited blind (80 of 80); the NSCP values in `PSAD-CODE-THEORY-001` still need a check against a printed code. **v1.12.0: eight more Live Figures**, 26 in all, results and notes audited (§4A). **v1.13.0: formula sheets** per subject with search and print (Phase 2 item), from the lecture formulas. **v1.14.0: eight new HGE situations** (33 HGE computed types), audited blind (72 of 72). **v1.15.0: six new PSAD situations** (mechanics, prestress losses, concrete tension tests, wind), audited blind (72 of 72). **v1.16.0: seven new HGE situations** (40 HGE computed types, at least two for each topic), audited blind (84 of 84). **v1.17.0: six more Live Figures**, 32 in all, results and notes audited (§4A). **v1.18.0: eight new PSAD situations** on subtopics that had none (47 PSAD computed types), audited blind (72 of 72). **v1.19.0: fourteen new MSTE items** (100 MSTE computed types), audited blind (70 of 70). **v1.20.0: results and progress lead to the lesson** (missed filter, solution and lecture links, drill from the study advice). **v1.21.0: eight new PSAD situations** (55 PSAD computed types), audited blind (72 of 72). **v1.22.0: fourteen new HGE situations** (54 HGE computed types), audited blind (84 of 84). **v1.23.0: seven new PSAD situations** (62 PSAD computed types), audited blind (42 of 42); every PSAD subtopic has a computed problem. **v1.24.0: eight new HGE situations** (62 HGE computed types), audited blind; every PSAD and HGE subtopic has a computed problem. **v1.25.0: six more live figures** (38 in all): bearing capacity, V-notch weir, pump and system, flow net, loan, tangent. **v1.26.0: ten new PSAD situations** (72 PSAD computed types), audited blind (60 of 60). **v1.27.0: fifteen new MSTE items** (115 MSTE computed types), audited blind (30 of 30). **v1.28.0: ten new HGE situations** (72 HGE computed types), audited blind (60 of 60). **v1.29.0: four more live figures** (42 in all). **v1.30.0: ten new PSAD situations** (82 PSAD computed types), audited blind (66 of 66). **v1.31.0: fifteen new MSTE items** (130 MSTE computed types), audited blind (30 of 30). v1.32.0: Live Figures page beside Home, problem type picker, Practice renamed Test with Terms inside, one-file download. v1.33.0: test booklet layout, answer sheet, new Home with exam date, wide pages. v1.34.0: ten more HGE situations. v1.35.0: ten more PSAD situations. v1.36.0: thirteen more MSTE problems. v1.37.0: six more live figures, 48 in all. v1.38.0: ten more HGE situations, 327 computed types in all. v1.39.0: ten more PSAD situations, 337 computed types in all, and wrong choices drawn so that the rank of the answer varies. v1.40.0: ten more HGE situations, 347 computed types in all. v1.41.0: six more live figures (cable, block on a rope, sluice gate with a jump, settling jar, trapezoidal footing, tilting cylinder), 54 in all. v1.42.0: ten more PSAD situations, 357 computed types in all. v1.43.0: ten more HGE situations, 367 computed types in all. v1.44.0: twenty more MSTE problems, 387 computed types in all. v1.45.0: six more live figures (machine on springs, Newton's method, passing horn, green wave, tipping crane, town tank), 60 in all. v1.46.0: ten more PSAD situations (overhang under live load, bar with an arm, deflection with time, box tube, bolted sphere, bracket welds, two channels, footing on a lot line, tendon friction, tied boom). v1.47.0: ten more HGE situations (raft in clay, pile in sand, inclining test, hose nozzle, full tank on a truck, penetration test, extra fill on clay, round and ring loads, stability number, viscometer). v1.48.0: twenty more MSTE problems (steepest slope, sinking block, draining tank, two batches of tests, compass rule, stadia constant, abrasion test, tack coat, parking study, signal approach, borrow pit grid, plaster, feeder, battery, ice in the mix, growing costs). v1.49.0: six more live figures (three-hinged arch, bolted bracket, stirrups, concrete dam, jet from a tank, lot with movable corners), 66 in all. v1.50.0: ten more PSAD situations (service combinations with uplift, torsion of a rigid roof, wind on a sign, transition zone, notched joist, two-rib floor unit, drop hammer, three cores, straight tendon at the ends, torsion in a beam). v1.51.0: ten more HGE situations (branching pipes, two tanks with a hole, log weir, dam with a sloping face, bus drag, bored pile slurry, anchor block, filter layer, spring source, water table under a footing). v1.52.0: six more live figures (three reservoirs, T section, slip circle, area under a curve, ladder on a wall, stopping distance), 72 in all. v1.53.0: twenty more MSTE problems (bisection, Runge-Kutta, central differences, Gauss quadrature, dozer, learning curve, inflation, payback, exponential life, logistic growth, critical damping, centroid, Pappus, joint opening, tie bars, reduction of area, trigonometric leveling, lanes, swinging load, plywood). v1.54.0: ten more PSAD situations (impact test, rodded gravel, three storeys in an earthquake, timber post, strap footing, unbonded tendons, off-center load on a tube, lifting plate, roof truss, rope over a pulley). v1.55.0: faster first opening (the problems load right behind the start page, first download 194 KB instead of 700 KB). v1.56.0: ten more HGE situations (soil texture, air in a fill, strain influence, surface tension ring, diving bell, blocked drain, ground anchors, turning tank, pore pressure at failure, chlorine for a town). v1.57.0: six new live figures (beam that bends, frame pushed sideways, pumped well, diving bell, two carts, defects in a sample). v1.58.0: twenty-one more MSTE problems (508 computed types), audited blind 42 of 42. v1.59.0: ten more PSAD situations with new figures (518 computed types), audited blind 60 of 60. v1.60.0: ten more HGE situations with new figures (528 computed types), audited blind 60 of 60. v1.61.0: six new live figures (load near a corner, tendon bent twice, wedge, sewer partly full, water hammer, matrix that turns vectors). v1.62.0: 17 more MSTE problems (surveying, numerical methods, construction, quantities, transportation, calculus), blind audit 34/34. v1.63.0: ten more situations (load combinations, floor loads, tank wind, dowels, sway, compaction energy, wet slope, bedded flow net, shrinkage limit, night pressure). v1.64.0: six new live figures (story that sways, tank in the wind, slope after rain, town water by day and night, curve past a tree, uneven vertical curve). v1.65.0: 17 more MSTE problems (statistics, differential equations, calculus, surveying, traffic, construction, materials, physics, economics), blind audit 34/34. v1.66.0: ten more situations (hinged frame, strain gauges, slip-critical bracket, column on a footing, spring stop, box caisson, pump speed, plain gravity wall, rain tank, strip load), blind audit 60/60. v1.67.0: six more live figures (strain gauge, three-hinged frame, block onto a spring, sinking box, rain tank through the year, stress bulb), 96 in all. v1.68.0: ten more MSTE problems (surveying, safety, calculus, economics, physics, transportation, numerical methods, statistics), blind audit 20/20. v1.69.0: six more live figures for MSTE (camera on a hoist, pulley, two roads, skid before a crash, chords toward a root, t test), 102 in all. v1.70.0: six more situations in PSAD and HGE (patrol car, unequal girder, modulus of rupture, valve model, secondary compression, fire flow), independent blind audit. v1.71.0: Gemz's list of 2026-12-24: labelled sample figure on Home, tabs with icons, real-world comments on all 102 live figures, live drawing that stays in view on phones, truss with two wheels 4.3 m apart, Progress in charts, Auto theme by sunrise and sunset, folded version history. v1.72.0: eight more situations in HGE (hatch under air, gate that opens by itself, lever jack, fill on clay, two line loads, shear box circle, saturated clay, nozzle line), independent blind audit. v1.73.0: eight more situations in PSAD (cantilever method, internal hinge, three-bar truss, composite beam, flange splice, plastic beam, column with a given neutral axis, crate that tips), independent blind audit. v1.74.0: six more live figures, 108 in all (crate, gate that opens by itself, hydraulic jack, nine piles, earthquake on each floor, level between two rods), texts checked by an independent reviewer. v1.75.0: twelve new single problems in MSTE (overtime, machine hour, crane bucket, fall arrest, work in the heat, braking truck, power factor, falling pole, payments of a debt, after-tax worth, prop over a fence, sloping basin), checked blind by an independent examiner. v1.76.0: eight new HGE situations (sector gate, oil over water, gate on three beams, clay below a lake, soft clay under a fill, swelling clay, short pipe with fittings, hinged pole), 72 of 72 answers agreed in a blind check. v1.77.0: eight new PSAD situations (triangular load, frame with fixed feet, cover plates, two angles with shear lag, hill and dip, shaft fixed at both ends, moment coefficients, two pipes in a bin), 72 of 72 answers agreed in a blind check. v1.78.0: six more live figures, 114 in all (car over a hill, two pipes in a bin, shaft held at both ends, marker post in a river, sector gate, prop over a fence), texts checked by an independent reviewer. v1.79.0: eight new HGE situations (manometer with two loops, cofferdam seal, raft in a basement, triaxial unloading, soil blend, trapezoidal canal, preloading, platform on drums), 72 of 72 answers agreed in a blind check. v1.80.0: eight new PSAD situations (truss on a wall, beam with an end moment, bolts in tension and shear, load on two cables, stiff bar on two rods, shrunk tire, bars in two layers, punching load of a footing), 72 of 72 answers agreed in a blind check. v1.81.0: twelve new MSTE single problems (house crews, order size, outrigger mat, dust, river, motor current, machine life, continuous interest, shell area, frame under an arch, lot acceptance, concrete maturity), 36 of 36 answers agreed in a blind check. v1.82.0: eight new HGE situations (plate opened by a float, lock gates, pipeline on the sea bed, river over its bank, raised channel bed, cone penetration test, friction piles in clay, soil in a flask), 72 of 72 answers agreed in a blind check. v1.83.0: six more live figures (load on two cables, stiff bar on two rods, lock gates, river over its bank, best size of an order, boat across a river), 120 in all; all 102 numbers agreed in an independent check. v1.84.0: eight new PSAD situations (weld at an angle to the force, bearing plate, crossed beams, sinking end, long rod, shear friction, step ladder, footing of a sign), 72 of 72 answers agreed in a blind check. v1.85.0: eight new HGE situations (gauge between two pipes, half-round shell, road culverts, Pitot tube, wheel over a pipe, dense sand in a shear box, borrow pit and fill, buried tank), 72 of 72 answers agreed in a blind check. v1.86.0: twelve new MSTE singles (two mixes, bid or not, lamp, panel in the wind, lens, hoist, early payment, stages, chain, beam from a log, control chart, bus fleet), 36 of 36 answers agreed in a blind check. v1.87.0: six more live figures, 126 in all (buried tank, lens, lamp for night work, wheel over a pipe, two beams that cross, winch and chain), 96 of 96 numbers agreed in an independent check. v1.88.0: eight new PSAD situations (king post beam, braced frame, band brake, slanting glued joint, flange plates, corbel, plank with a topping, footing in uplift), 72 of 72 answers agreed in a blind check. v1.89.0: eight new HGE situations (panel on props, arch dam ring, tank with an inflow, tank that spills on a truck, spinning pipe, influence chart, sand in a mold, strength gained under a fill), 72 of 72 answers agreed in a blind check. v1.90.0: fourteen new MSTE single problems (stairs, roofing sheets, size and index estimate, right-angle curves, overdamped gate, growing sine, crest curve, overloaded trucks, asphalt blend, weighed bar, spline, green time on foot, quarry depletion, rock blasting) and two repeated ones taken out, 42 of 42 answers agreed in a blind check. v1.91.0: six more live figures (rope around a bollard, ring of an arch dam, water tank on a truck, beam with a king post, curve through three points, overloaded trucks), 132 in all. v1.92.0: eight new PSAD situations (forklift, punched hole, tied arch, stem of a retaining wall, gusset plate, tendon slip, roof tank in an earthquake, modulus of a cylinder), 72 of 72 answers agreed in a blind check. v1.93.0: eight new HGE situations (rock block with bolts, fill from trucks, sand drains, footing above weaker clay, intake dam, two pumps side by side, weir with a step, pontoon bridge), 72 of 72 answers agreed in a blind check. v1.94.0: sixteen new MSTE single problems (calculus, differential equations, numerical methods, statistics, surveying, highways, materials, economics, safety), 48 of 48 answers agreed in a blind check. v1.95.0: six more live figures (forklift, two pumps side by side, sand drains, rock on a sloping crack, bus or car, lower price), 138 in all. v1.96.0: eight new PSAD situations (post held by a spring, partly loaded cantilever, footing under two uneven columns, timber strut at an angle, least depth of beams, prestressed cantilever, beam with a hung span, masonry lintel), 72 of 72 answers agreed in a blind check. v1.97.0: eight new HGE situations (wall in an earthquake, clay with lime, footing with moments both ways, fill with stones, consolidation ring, creep below a dam, pipe pressure test, main with an even draw), 72 of 72 answers agreed in a blind check. v1.98.0: sixteen new MSTE single problems (limits, Laplace, exact equations, Gumbel floods, street routes, three-eighths rule, insulated pipe, light under water, cable fault, overhaul, pit pumping, signal split, two mean speeds, hot asphalt, rust, drying wood), 48 of 48 answers agreed in a blind check. v1.99.0: six new live figures (post held by a spring, strut on timber, wall in an earthquake, creep below a dam, light from under water, routes on a street grid), 144 in all, 80 of 80 numbers agreed in a check. v1.100.0: eight new PSAD situations (truss bridge under a moving load, tower crane, leaning columns, key in a shaft, bent pull bar, edge beam, column in the wind, bond test), 81 of 81 answers agreed in a blind check. v1.101.0: eight new HGE situations (steel strips in a fill, narrow passage at a bridge, tank on a ramp, driven pile, sand layer with standpipes, sprinkler, slope in an earthquake, fill raised slowly), 72 of 72 answers agreed in a blind check. v1.102.0: sixteen new MSTE single problems (smallest lot, polar pond, coasting barge, Bernoulli equation, bag totals, old compass reading, air photo, survey drone, railway curve, runway length, missed deposits, radiated heat, road mirror, welding electrodes, heat in a thick pour, gamma rays), 48 of 48 answers agreed in a blind check. v1.103.0: six new live figures (tower crane, step ladder with a chain, wall held by strips, bridge that narrows a stream, survey drone, smallest lot), 120 numbers agreed in an independent check. v1.104.0: eight new PSAD situations (elastic prop, shear center of a channel, tube on a metal core, slotted pipe, wall under beams, prestress with no tension, round footing, chiller in an earthquake), 72 of 72 items agreed in a blind audit. v1.105.0: eight new HGE situations (settling basin, street gutter, air bag, settlement readings, pulled pile, gabion wall, pipe in a trench, two wells), 72 of 72 items agreed in a blind audit. v1.106.0: sixteen new MSTE singles (dipstick, lamp height, sinking sensor, wavelength, fatigue, paired test, triangular distribution, conveyor, grid volume, berths, rent ahead, fence posts, riprap, rain days, exit time, sag curve at night), 48 of 48 items agreed in a blind audit. v1.107.0: six live figures (late prop, road sign in the wind, gabion wall, two wells, headlights in a dip, risk of a budget), 156 in all. v1.108.0: eight new PSAD situations (girder without diagonals, tapered rod, gate hinges, roller at a step, crane runway, stair, wound water tank, sun-warmed bridge), 72 of 72 items agreed in a blind audit. v1.109.0: eight new HGE situations (plasticity chart, glass plates, oil film, barge with loose water, town pump, two footings, jet pump, wall with a key), 72 of 72 items agreed in a blind audit. v1.110.0: sixteen new MSTE problems (calculus, differential equations, statistics, numerical methods, physics, surveying, transport, economics, quantities, equipment, safety), 48 of 48 instances agreed in a blind audit. v1.111.0: six new live figures (pole with a guy, hot pipe between walls, swinging load, value of a machine, siphon over a hill, water between ditches), 162 in all, 293 of 293 displayed numbers agreed in an audit. v1.112.0: eight new PSAD situations (load tests, lifting ring, elevator, bearing wall, filled pipe column, railing, mat, camber), 72 of 72 items agreed in a blind audit. v1.113.0: eight new HGE situations (field ditches, layered sand, clay seam, tower footing, ball plug, sand filters, propeller, canal end), 72 of 72 items agreed in a blind audit; theme test made safe at sunset. v1.114.0: sixteen new MSTE problems (storm volume, oil film, drag, basins, test holes, log-normal floods, solar lamps, screw jack, old map, train, fly ash, roofing sheets, cash gap, best pipe, vapors), 48 of 48 instances agreed in a blind audit. v1.115.0: six new live figures, 168 in all (elevator, hook, city train, two basins, ball in a hole, embankment on a clay seam), 403 of 403 numbers agreed in an independent audit. v1.116.0: eight new PSAD situations (three spans, two metals, crank, column shear, girder web, building gap, ring footing, prestress over two spans), 72 of 72 items agreed in a blind audit. v1.117.0: eight new HGE situations (pile pushed sideways, pile load test, packer test, river stones, mixing basin, two sands, crane barge, toe berm), 72 of 72 items agreed in a blind audit. v1.118.0: sixteen new MSTE problems (bowl roof, roof pond, magnet, hot rod, three plants, plate grid, wind turbine, tank heater, distance meter, last side, roundabout, slab stiffness, admixture, spiral bar, shared saving, ear plugs), 48 of 48 instances agreed in a blind audit. v1.119.0: six new live figures (three spans, crank and piston, roundabout entry, cooling rod, pile pushed sideways, crane barge), 410 of 410 numbers agreed in a blind audit. v1.120.0: eight new PSAD situations (thick pipe, two-hinged frame, lifting tongs, strut and tie, tee hanger, floor diaphragm, plain footing, web shear), 72 of 72 items agreed in a blind audit. v1.121.0: eight new HGE situations (canal bend, hanging plate, aquarium window, leaning load, narrow fill, clay liner, pressure tank, mountain pump), 72 of 72 items agreed in a blind audit. v1.122.0: sixteen new MSTE problems (cement silo, tugboat speed, river oxygen, two equations, outliers, broken mixers, air conditioner, bus bars, satellite levels, drill hole, short count, truck ramp, paint film, floor concrete, late finish, lifting by hand), 48 of 48 instances agreed in a blind audit. v1.123.0: six new live figures (lifting tongs, thick pipe, frame on two hinges, oxygen in a river, canal bend, plate in a jet), 180 in all, recomputed by an independent examiner. v1.124.0: eight new PSAD situations (curved bar, helical spring, elastic end connections, bucket on a drum, flat plate, lacing, storey drift, anchorage zone), 72 of 72 questions agreed in a blind audit. v1.125.0: eight new HGE situations (surge tank, backwater, standpipe test, pile settlement, slurry trench, reservoir silting, sloping tube, jump at blocks), 72 of 72 questions agreed in a blind audit. v1.126.0: sixteen new MSTE problems (crossing boats, fading rain, square law, air drag, repeated substitution, all bolts pass, corner crash, chimney, discount note, balloon payment, curve past a tree, fare rise, slab curling, crack pulse, contour pond, swing fall), 48 of 48 instances agreed in a blind audit. v1.127.0: six new live figures (curved bar, coil spring, beam with elastic connections, surge tank, slurry trench, swing on a lifeline), 186 in all, 169 of 169 numbers agreed in a blind audit. v1.128.0: eight new PSAD situations (bolted lid, leaf spring, rail on ballast, braking truck, castellated beam, coupling beam, headed bolt, lifted pile), 72 of 72 instances agreed in a blind audit. v1.129.0: eight new HGE situations (stone columns, ram pump, coastal well, wetting front, canal surge, floating dock, belled pier, pressuremeter), 72 of 72 instances agreed in a blind audit. v1.130.0: sixteen new MSTE problems (two lamps, fan run-down, shaft wires, sight over a hill, trains per platform, critical crash rate, dike choice, two rivers, turntable, wave refraction, moment from deflections, stone ditch, asphalt film, overlay order, crew lag, ground fault), 48 of 48 instances agreed in a blind audit. v1.131.0: six new live figures (rail on ballast, leaf spring, well near the coast, stone columns, turning platform, two lamps), 192 in all, 108 of 108 shown numbers agreed in an independent audit. v1.132.0: eight new PSAD situations (ring wall, solar panels in wind, tie beam, disk brake, truss camber, web opening, two buckling axes, footing tilt), 72 instances checked in a blind audit (66 agreed at once, six after the examiner fixed a slip of their own) v1.142.0: Plumbing tab on the Live page with 14 figures of moving water, 218 live figures in all. v1.143.0: nine more plumbing figures, roof drainage included, 227 live figures in all. v1.146.0: PSAD ranking over 12 sittings (366 more items counted), eight new HGE situations (gate with a cable, end plate of a canal, lean dam, barometer, sample weighed twice, liquidity index, cell pressure, layered ground), 72 of 72 answers agreed in a blind check v1.147.0: sixteen new MSTE problems where the boards ask more than the bank has: ten in construction management, three in safety, three in economics; 48 of 48 answers agreed in a blind check. v1.148.0: eight new PSAD situations, four in theory of structures (truss with a sloping chord, influence line of a two-span beam, stair stringer, bent with knee braces) and four in steel (welded angle, column with three beams, holes in a tension flange, rod-braced bay); 72 of 72 answers agreed in a blind check. v1.149.0: eight new HGE situations, three in fluid flow (pipeline over a hill, V-shaped ditch, jet from a tank hole), three in soil strength (back pressure, p-q failure line, corrected area of a sample), one in soil properties (drying core) and one in stresses (clay between two water levels); 72 of 72 answers agreed in a blind check. v1.150.0: eight new PSAD situations, five in reinforced concrete (compression steel, punching of a flat slab, column sizing, trapezoidal section, sloping stirrups) and three in strength of materials (web junction, geared shaft, loaded overhang); 72 of 72 answers agreed in an independent check. v1.151.0: eight new HGE situations, four in hydrostatics (parabolic dam face, trough with ties, two-liquid gauge, half-round plate), two in soil properties (fill that takes up water, relative density from dry unit weights) and two in stresses (sand after digging, long dike); 72 of 72 answers agreed in a blind check. v1.152.0: sixteen new MSTE problems, six in construction management, five in physics, four in safety and one in economy; 45 of 48 answers agreed in a blind check, and the one question that could be read in two ways was reworded. v1.153.0: eight new PSAD situations, five in theory of structures (beam on slings, short column, long movable load, off-center load on a fixed beam, two-hinged arch) and three in steel (shear plate, unbraced beam with an end moment, box column); 72 of 72 answers agreed in a blind check. v1.154.0: eight new HGE situations, four in hydrostatics (tank with a conical bottom, gate shut by its weight, tunnel plug, buttress dam), two in fluid flow (choosing a pipe, narrowing riser) and two in soil (closed-drain triaxial test, wet clay with sand); 72 of 72 answers agreed in a blind check. v1.155.0: eight new PSAD situations, four in theory of structures (K-truss, hinge that sinks, propped cantilever with one load, cable with uneven supports), three in steel (load stiffeners, ring of anchor bolts, weld on three sides) and one in concrete (hanger in pure tension); 72 of 72 answers agreed in a blind check. v1.156.0: eight new HGE situations, four in hydrostatics (tank of two half-spheres, tank held by rods, wooden pipe with hoops, sandbag dike), two in fluid flow (orifice plate, one pipe for two) and two in soil (falling cone test, stressed sand element); 72 of 72 answers agreed in a blind check. v1.157.0: nine new HGE situations, four in stresses in soil (voids and unit weights, four columns, damp soil, two footings), four in soil properties and strength (tailings pond, two minerals, quick tests, slip plane) and one in hydrostatics (loaded ram) that replaces the wooden pipe of v1.156.0, too close to an older PSAD situation; all answers agreed in a blind check. v1.158.0: sixteen new MSTE problems, nine in construction management, three in economics, two in physics and two in safety; all answers agreed in a blind check. v1.159.0: eight new HGE situations, five in hydrostatics and three in fluid flow; all answers agreed in a blind check, and two questions were replaced afterwards. v1.160.0: eight new PSAD situations on theory of structures, steel, strength of materials and concrete; 72 of 72 answers agreed in a blind check
- **Phase 1 checklist (§4) so far:** Practice mode ✔ and Exam mode ✔ (quick drill and full set) · pause and cancel ✔ · board pacing ✔ · local progress ✔ · mistake bank with "practice my mistakes" ✔ · avoid-repeat ✔ · results with per-topic breakdown ✔ · KPI dashboard with study recommendations and Reset KPIs ✔ · export/import backup ✔ · app bar and tabs ✔ · Auto/Day/Night theme ✔ · disclaimer and About ✔ · installable (manifest and icon; no offline mode) ✔. Topic filter ✔ ("By topic" in the setup screen, v0.0.24). Random Mock Set ✔ (v0.0.28) · Board-Trend Sets ✔ (v0.0.29) · offline ✔ (v0.0.30) · TERMS ✔, clock and greeting ✔, lectures stub ✔ (v0.1.0). Privacy notice ✔ (v1.0.0). Not yet: GCash/Maya QR, visit counter (both wait on Gemz)
- **Waiting on Gemz:**
  - Code check sheet (2026-12-30): Claude checked it against sources, as Gemz asked. The lines marked unconfirmed need a printed NSCP 2015 (a readable copy of Chapters 2, 5, 6 and 7)
  - Nothing on the problem bank: Gemz delegated the draft review to independent auditors on 2026-12-23 (Decision Log). A reader who finds a wrong answer writes to the contact address
  - Git tags: none exist on GitHub yet, and cloud sessions cannot push tags. Each tag `vX.Y.Z` belongs on the commit that set `APP_VERSION` to that version (find it with `git log --oneline -- js/version.js`); create them in GitHub → Releases → Draft a new release
  - One call on the frequency table: the borderline placements listed in the `notes` of `content/frequency.json` (for example dam stability under Engineering Mechanics) — say if any should move
  - D4 close-out: the roadmap says 12 sittings, the legacy bank holds 7 per subject. If more sittings exist, supply them (private folder, or one Google Drive folder named to Claude) so they can be counted; the archetype IDs per subtopic need the sittings too
  - Received 2026-11-15, no longer waiting: Darkwiz Lab site `https://darkwizlab.com/`; privacy-notice contact `admin@darkwizlab.com`; Ko-fi `https://ko-fi.com/darkwizlab`; GCash/Maya QR image (shipped in v1.145.0)
- **Next (in order):**
  1. D4 close-out — archetype IDs per subtopic in `content/taxonomy.json`. **Blocked in cloud sessions:** `../ramboo-private/` does not exist there; run it in a local Claude Code session on Gemz's PC, or put the sittings in one Google Drive folder and name it to Claude. Phase 0 exits when this closes
  2. Grow the bank: new templates across the approved taxonomy, on the approved schema and pattern, ordered by `content/frequency.json`. **Bank now (v0.0.27): PSAD 62 of 25 situations, MSTE 100 of 75 items, HGE 54 of 17 situations (v1.23.0)** (D7 targets for one full mock; 216 computed types in all). All three targets are met; new templates from here on add variety. MSTE templates per topic: Construction Management 7, Physics 7, Calculus 7, Economics 6, Engineering Data Analysis 7, Transportation 7, Surveying 7, Highway 5, Quantity Surveying 4, Differential Equations 5, Numerical Methods 5, Materials 11, Safety 8 (v1.5.0). Safety (rank 5) and Materials (rank 6) were thin because most of their board items are definition items (22 of 26 and 10 of 20), which are now covered by concept types (v1.8.0: 11 types, 118 questions; v1.10.0 adds 3 types for Construction Management and 4 situation types for HGE, 97 questions; v1.11.0 adds 2 types for Surveying and Highway and 5 situation types for PSAD and HGE, 80 questions; format in `js/engine/concept.js`, how to add in §5); their numeric subtopics were started in v0.0.21. Every PRC topic now has at least one template.
  3. More problem types beyond one full mock: a mock draws each type once, so two mocks of a subject share the same types with new values. Board trend draws topics by their past share, so the topics with a high share and few types repeat most (MSTE Safety, Materials) and should be filled first
  4. Smaller shell items: font and colour check against `darkwizlab.com`. After any change to the app, run `npm run offline-list`: it writes `dist/app.js` and `sw.js`
- **Blockers:** the archetype-ID half of the D4 close-out needs the private sources (above). PSAD (62), MSTE (100) and HGE (54) all have enough templates for one full mock, all `verified`
- **Known limits:** on phones the Live Figure labels are enlarged but still small (about 11 px); a compact phone layout for figures is Phase 2 work. A mistakes set repeats the whole situation a missed item belongs to, not the single item. The app opens offline only after one full visit online. Switching tabs during a running set leaves the timer running. The live site could not be checked from the cloud session (the network policy blocks `github.io`)
- **Stage 4 (originality):** `node tools/originality.js FOLDER`, where FOLDER holds the private papers as text files outside this repo. Run for v0.0.31 against 38 papers (about 138,000 words, scanned PSAD papers read by OCR): no run of 8 or more shared words. Cloud sessions have the papers in the project's knowledge folder; run it again whenever wording changes
- **Carry-over from legacy 4.9.1 (private archive, low priority):** PSAD Mar 2026 solutions PDF still pending; ~8 flagged items; 40 held-out MSTE items

---

## 10. Changelog
- **R2.99 — 2026-12-30:** App v1.160.0: eight new PSAD situations on structures, steel, strength of materials and concrete.
- **R2.98 — 2026-12-30:** App v1.159.0: eight new HGE situations on hydrostatics and fluid flow.
- **R2.97 — 2026-12-30:** App v1.158.0: sixteen new MSTE problems, most of them in construction management.
- **R2.96 — 2026-12-30:** App v1.157.0: nine new HGE situations, mostly soil mechanics; the wooden pipe of v1.156.0 is replaced.
- **R2.95 — 2026-12-30:** App v1.156.0: eight new HGE situations for hydrostatics, fluid flow and soil, second set.
- **R2.94 — 2026-12-30:** App v1.155.0: eight new PSAD situations for structures, steel and concrete.
- **R2.93 — 2026-12-30:** App v1.154.0: eight new HGE situations for hydrostatics, fluid flow and soil.
- **R2.92 — 2026-12-30:** App v1.153.0: eight new PSAD situations for theory of structures and steel.
- **R2.91 — 2026-12-30:** App v1.152.0: sixteen new MSTE problems for construction management, physics, safety and economy.
- **R2.90 — 2026-12-30:** App v1.151.0: eight new HGE situations for hydrostatics, soil properties and stresses in soil.
- **R2.89 — 2026-12-30:** App v1.150.0: eight new PSAD situations for reinforced concrete and strength of materials.
- **R2.88 — 2026-12-30:** App v1.149.0: eight new HGE situations for fluid flow, soil strength, soil properties and stresses in soil.
- **R2.87 — 2026-12-30:** App v1.148.0: eight new PSAD situations for theory of structures and steel.
- **R2.86 — 2026-12-30:** App v1.147.0: sixteen new MSTE problems for construction management, safety and economics.
- **R2.85 — 2026-12-30:** App v1.146.0: past-board count of PSAD widened to 12 sittings, eight new HGE situations for topics with a large board share and few types.
- **R2.84 — 2026-12-30:** App v1.145.1: corrections from the code check: notched timber joist (square of the notch factor), five section and table numbers, and the drain field, septic tank, water pressure and water heater figures. Gemz delegated the check; each line of the sheet names the source that was read or says unconfirmed.
- **R2.83 — 2026-12-30:** App v1.145.0: GCash/Maya donation QR on the About page (D8). Of the Phase 1 launch items only the visit counter is left.
- **R2.82 — 2026-12-29:** App v1.144.0: Live page sorted by topic and subtopic, 15 figures of real buildings and jobs, 242 live figures in all (§4A).
- **R2.81 — 2026-12-29:** App v1.143.0: nine more plumbing figures, roof drainage included, 227 live figures in all (§4A).
- **R2.80 — 2026-12-28:** App v1.142.0: Plumbing tab on the Live page with 14 figures, 218 live figures in all (§4A).
- **R2.79 — 2026-12-26:** App v1.141.1: the green mark on live figure cards reads "✓ Solved", with a note that it shows the visitor's own progress and not a verification.
- **R2.78 — 2026-12-25:** App v1.141.0: eight new HGE situations, 1134 computed types in all, solved blind by an independent examiner.
- **R2.77 — 2026-12-25:** App v1.140.0: eight new PSAD situations, 1126 computed types in all, solved blind by an independent examiner.
- **R2.76 — 2026-12-25:** App v1.139.0: six new live figures, 204 in all, recomputed by an independent examiner.
- **R2.75 — 2026-12-25:** App v1.138.0: sixteen new MSTE problems, 1118 computed types in all, solved blind by an independent examiner.
- **R2.74 — 2026-12-25:** App v1.137.0: eight new HGE situations, 1102 computed types in all, solved blind by an independent examiner.
- **R2.73 — 2026-12-25:** App v1.136.0: eight new PSAD situations, 1094 computed types in all, solved blind by an independent examiner.
- **R2.72 — 2026-12-25:** App v1.135.0: six new live figures, 198 in all, recomputed by an independent examiner.
- **R2.71 — 2026-12-25:** App v1.134.0: sixteen new MSTE problems, 1086 computed types in all, solved blind by an independent examiner.
- **R2.70 — 2026-12-25:** App v1.133.0: eight new HGE situations, 1070 computed types in all, solved by an independent examiner.
- **R2.69 — 2026-12-24:** App v1.132.0: eight new PSAD situations, 1062 computed types in all, solved blind by an independent examiner.
- **R2.68 — 2026-12-24:** App v1.131.0: six new live figures, 192 in all, recomputed by an independent examiner.
- **R2.67 — 2026-12-24:** App v1.130.0: sixteen new MSTE problems, 1054 computed types in all, solved blind by an independent examiner.
- **R2.66 — 2026-12-24:** App v1.129.0: eight new HGE situations, 1038 computed types in all, solved blind by an independent examiner.
- **R2.65 — 2026-12-24:** App v1.128.0: eight new PSAD situations, 1030 computed types in all, solved blind by an independent examiner.
- **R2.64 — 2026-12-24:** App v1.127.0: six new live figures, 186 in all, recomputed by an independent examiner.
- **R2.63 — 2026-12-24:** App v1.126.0: sixteen new MSTE problems, 1022 computed types in all, solved blind by an independent examiner.
- **R2.62 — 2026-12-24:** App v1.125.0: eight new HGE situations, 1006 computed types in all, solved blind by an independent examiner.
- **R2.61 — 2026-12-24:** App v1.124.0: eight new PSAD situations, 998 computed types in all, solved blind by an independent examiner.
- **R2.60 — 2026-12-24:** App v1.123.0: six new live figures, 180 in all, recomputed by an independent examiner.
- **R2.59 — 2026-12-24:** App v1.122.0: sixteen new MSTE problems, 990 computed types in all, solved blind by an independent examiner.
- **R2.58 — 2026-12-24:** App v1.121.0: eight new HGE situations, 974 computed types in all, solved blind by an independent examiner.
- **R2.57 — 2026-12-24:** App v1.120.0: eight new PSAD situations, 966 computed types in all, solved blind by an independent examiner.
- **R2.56 — 2026-12-24:** App v1.119.0: six new live figures, 174 in all, recomputed by an independent examiner.
- **R2.55 — 2026-12-24:** App v1.118.0: sixteen new MSTE problems, 958 computed types in all, solved blind by an independent examiner.
- **R2.54 — 2026-12-24:** App v1.117.0: eight new HGE situations, 942 computed types in all, solved blind by an independent examiner.
- **R2.53 — 2026-12-24:** App v1.116.0: eight new PSAD situations, 934 computed types in all, solved blind by an independent examiner.
- **R2.52 — 2026-12-24:** App v1.115.0: six new live figures, 168 in all, every number recomputed by an independent examiner.
- **R2.51 — 2026-12-24:** App v1.114.0: sixteen new MSTE problems, 926 computed types in all, solved blind by an independent examiner.
- **R2.50 — 2026-12-24:** App v1.113.0: eight new HGE situations, 910 computed types in all, solved blind by an independent examiner.
- **R2.49 — 2026-12-24:** App v1.112.0: eight new PSAD situations, 902 computed types in all, solved blind by an independent examiner.
- **R2.48 — 2026-12-24:** App v1.111.0: six new live figures, 162 in all, numbers and comments checked by an independent examiner.
- **R2.47 — 2026-12-24:** App v1.110.0: sixteen new MSTE problems, 894 computed types in all, solved blind by an independent examiner.
- **R2.46 — 2026-12-24:** App v1.109.0: eight new HGE situations, 878 computed types in all, solved blind by an independent examiner.
- **R2.45 — 2026-12-24:** App v1.108.0: eight new PSAD situations, 870 computed types in all, solved blind by an independent examiner.
- **R2.44 — 2026-12-24:** App v1.107.0: six new live figures, 156 in all.
- **R2.43 — 2026-12-24:** App v1.106.0: sixteen new MSTE singles, 862 computed types in all, solved blind by an independent examiner.
- **R2.42 — 2026-12-24:** App v1.105.0: eight new HGE situations, 846 computed types in all, solved blind by an independent examiner.
- **R2.41 — 2026-12-24:** App v1.104.0: eight new PSAD situations, 838 computed types in all, solved blind by an independent examiner.
- **R2.40 — 2026-12-24:** App v1.103.0: six new live figures, 150 in all, each with a real-world comment.
- **R2.39 — 2026-12-24:** App v1.102.0: sixteen new single problems in MSTE, 830 computed problem types.
- **R2.38 — 2026-12-24:** App v1.101.0: eight new situations in HGE, 814 computed problem types.
- **R2.37 — 2026-12-24:** App v1.100.0: eight new situations in PSAD, 806 computed problem types.
- **R2.36 — 2026-12-24:** App v1.99.0: six new live figures, 144 in all, each with a real-world comment.
- **R2.35 — 2026-12-24:** App v1.98.0: sixteen new single problems in MSTE, 798 computed problem types.
- **R2.34 — 2026-12-24:** App v1.97.0: eight new situations in HGE, 782 computed problem types.
- **R2.33 — 2026-12-24:** App v1.96.0: eight new situations in PSAD, 774 computed problem types.
- **R2.32 — 2026-12-24:** App v1.95.0: six more live figures, 138 in all.
- **R2.31 — 2026-12-24:** App v1.94.0: sixteen new single problems in MSTE, 766 computed problem types.
- **R2.30 — 2026-12-24:** App v1.93.0: eight new situations in HGE, 750 computed problem types.
- **R2.29 — 2026-12-24:** App v1.92.0: eight new situations in PSAD, 742 computed problem types.
- **R2.28 — 2026-12-24:** App v1.91.0: six more live figures, 132 in all.
- **R2.27 — 2026-12-24:** App v1.90.0: fourteen new single problems in MSTE, 734 computed problem types.
- **R2.26 — 2026-12-24:** App v1.89.0: eight new situations in HGE, 722 computed problem types.
- **R2.25 — 2026-12-24:** App v1.88.0: eight new situations in PSAD, 714 computed problem types.
- **R2.24 — 2026-12-24:** App v1.87.0: six more live figures, 126 in all.
- **R2.23 — 2026-12-24:** App v1.86.0: twelve new single problems in MSTE, 706 computed problem types.
- **R2.22 — 2026-12-24:** App v1.85.0: eight new situations in HGE, 694 computed problem types.
- **R2.21 — 2026-12-24:** App v1.84.0: eight new situations in PSAD, 686 computed problem types.
- **R2.20 — 2026-12-24:** App v1.83.0: six more live figures, 120 in all.
- **R2.19 — 2026-12-24:** App v1.82.0: eight new situations in HGE, 678 computed problem types.
- **R2.18 — 2026-12-24:** App v1.81.0: twelve new single problems in MSTE, 670 computed problem types.
- **R2.17 — 2026-12-24:** App v1.80.0: eight new situations in PSAD, 658 computed problem types.
- **R2.16 — 2026-12-24:** App v1.79.0: eight new situations in HGE, 650 computed problem types.
- **R2.15 — 2026-12-24:** App v1.78.0: six more live figures, 114 in all.
- **R2.14 — 2026-12-24:** App v1.77.0: eight new situations in PSAD, 642 computed problem types.
- **R2.13 — 2026-12-24:** App v1.76.0: eight new situations in HGE, 634 computed problem types.
- **R2.12 — 2026-12-24:** App v1.75.0: twelve new single problems in MSTE, 626 computed problem types.
- **R2.11 — 2026-12-24:** App v1.74.0: six more live figures, 108 in all.
- **R2.10 — 2026-12-24:** App v1.73.0: 614 numeric problem types, eight new situations in PSAD.
- **R2.09 — 2026-12-24:** App v1.72.0: 606 numeric problem types, eight new situations in HGE.
- **R2.08 — 2026-12-24:** App v1.71.0: eight changes asked for by Gemz on 2026-12-24 (Home label, tabs, version history, Progress charts, live figures on phones, truss with two wheels, real-world comments, theme by the sun). A new live figure now also needs an entry in `js/live/verdicts.js` (§4A).
- **R2.07 — 2026-12-24:** App v1.70.0: 598 numeric problem types, six new situations in PSAD and HGE.
- **R2.06 — 2026-12-24:** App v1.69.0: 102 live figures, six of them new.
- **R2.05 — 2026-12-24:** App v1.68.0: 592 numeric problem types, ten of them new in MSTE.
- **R2.04 — 2026-12-24:** App v1.67.0: 96 live figures, six of them new.
- **R2.03 — 2026-12-24:** App v1.66.0: 582 numeric problem types, ten new situations in PSAD and HGE. Also recorded: v1.65.0 fixed a rare fault in the live figure of the corner, where a slider could stop just short of the challenge.
- **R2.02 — 2026-12-24:** App v1.65.0: 572 numeric problem types, 17 of them new in MSTE.
- **R2.01 — 2026-12-24:** App v1.64.0: six new live figures, 90 in all.
- **R2.00 — 2026-12-24:** App v1.63.0: 555 numeric problem types, ten new situations in PSAD and HGE.
- **R1.99 — 2026-12-24:** App v1.62.0: 545 numeric problem types, 17 of them new in MSTE.
- **R1.98 — 2026-12-24:** App v1.61.0: six new live figures, 84 in all.
- **R1.97 — 2026-12-24:** App v1.60.0: ten more HGE situations, 528 computed types.
- **R1.96 — 2026-12-24:** App v1.59.0: ten more PSAD situations, 518 computed types.
- **R1.95 — 2026-12-24:** App v1.58.0: twenty-one more MSTE problems, 508 computed types.
- **R1.94 — 2026-12-24:** App v1.57.0: six new live figures, 78 in all.
- **R1.93 — 2026-12-24:** App v1.56.0: ten more HGE situations, 487 computed types. Independent audit 60 of 60.
- **R1.92 — 2026-12-24:** App v1.55.0: the first download is split; the problems follow once the page is up.
- **R1.91 — 2026-12-24:** App v1.54.0: ten more PSAD situations, 477 computed types. Independent audit 60 of 60.
- **R1.90 — 2026-12-24:** App v1.53.0: twenty more MSTE problems, 467 computed types. Independent audit 40 of 40.
- **R1.89 — 2026-12-24:** App v1.52.0: six more live figures, 72 in all.
- **R1.88 — 2026-12-24:** App v1.51.0: ten more HGE situations, 447 computed types. Independent audit 60 of 60.
- **R1.87 — 2026-12-24:** App v1.50.0: ten more PSAD situations, 437 computed types. Independent audit 60 of 60.
- **R1.86 — 2026-12-24:** App v1.49.0: six more live figures, 66 in all.
- **R1.85 — 2026-12-24:** App v1.48.0: twenty more MSTE problems, 427 computed types. Independent audit 40 of 40. The harness now checks the peso format of stems.
- **R1.84 — 2026-12-24:** App v1.47.0: ten more HGE situations, 407 computed types. Independent audit 60 of 60.
- **R1.83 — 2026-12-24:** App v1.46.0: ten more PSAD situations, 397 computed types. Independent audit 60 of 60.
- **R1.82 — 2026-12-24:** App v1.45.0: six more live figures, 60 in all, three of them with a playable time.
- **R1.81 — 2026-12-24:** App v1.44.0: twenty more MSTE problems (163 MSTE, 387 computed in all), audited 40 of 40.
- **R1.80 — 2026-12-24:** App v1.43.0: ten more HGE situations (112 HGE, 367 computed in all), audited 60 of 60. Every HGE subtopic has at least two types.
- **R1.79 — 2026-12-24:** App v1.42.0: ten more PSAD situations (112 PSAD, 357 computed in all), audited 60 of 60. Only the code-provision subtopics of PSAD still have a single type.
- **R1.78 — 2026-12-24:** App v1.41.0: six more live figures, 54 in all, two of them with a playable time.
- **R1.77 — 2026-12-24:** App v1.40.0: ten more HGE situations (102 HGE, 347 computed in all), audited 60 of 60, most in subtopics that had a single type. Still single: aashto, uscs, infinite slopes, coulomb, immediate-secondary, density, and the water supply ones.
- **R1.76 — 2026-12-24:** App v1.39.0: ten more PSAD situations (102 PSAD, 337 computed in all), audited 60 of 60. The generator now draws three of the named mistakes at random and balances them around the answer (before, 491 of 725 items had the answer at a fixed rank). All wrong choices of the bank read by an independent engineer. When adding a type, list mistakes on both sides of the answer.
- **R1.75 — 2026-12-24:** App v1.38.0: ten more HGE situations (92 HGE, 327 computed in all), audited 60 of 60. Next: single-type PSAD subtopics.
- **R1.74 — 2026-12-24:** App v1.37.0: six more live figures, 48 in all. Next: a second type for the code, footing and hydraulics subtopics that have only one, and two-way slab strips or an earthquake force figure for the Live page.
- **R1.73 — 2026-12-24:** App v1.36.0: thirteen more MSTE problems (317 computed types). Next: more live figures from the candidates in §4A, then a second type for the code, footing and hydraulics subtopics that have only one.
- **R1.72 — 2026-12-24:** App v1.35.0: ten more PSAD situations (304 computed types); question texts may hold values. Next: a second type for the MSTE, code, footing and hydraulics subtopics that have only one, and the live figure candidates in §4A.
- **R1.71 — 2026-12-24:** App v1.34.0: ten more HGE situations (294 computed types). Next: a second type for subtopics that have only one, and the live figure candidates in §4A.
- **R1.70 — 2026-12-24:** App v1.33.0: new layout suited to the board exam (test booklet, answer sheet, Home with the exam date). Gemz's list of 2026-12-23 is done. Next: more problem types and the live figure candidates in §4A.
- **R1.69 — 2026-12-23:** App v1.32.0: a Live Figures page with challenges, predictions and charts, a searchable problem type list, the Test page (Practice and Terms), and a start about seven times faster. Next, from Gemz's list: an improved design suited to the CELE on wide and small screens.
- **R1.68 — 2026-12-23:** App v1.31.0: fifteen new MSTE items. Next, by Gemz's list of 2026-12-23: a Live Figures page beside Home, a better problem type picker, Practice renamed with Terms inside it, an improved design, and faster loading.
- **R1.67 — 2026-12-23:** App v1.30.0: ten new PSAD situations on structures, steel and concrete. Next: second problem types for MSTE subtopics with a high board share, then the new live figure candidates in §4A.
- **R1.66 — 2026-12-23:** App v1.29.0: four more live figures, 42 in all (§4A). Next: second problem types for the subtopics with a high board share, then the new candidates in §4A.
- **R1.65 — 2026-12-23:** App v1.28.0: ten new HGE situations on water pressure, soil stresses, soil tests and pipe flow. Next: the new live figure candidates in §4A.
- **R1.64 — 2026-12-23:** App v1.27.0: fifteen new MSTE items in calculus, physics, economics, surveying and five other topics. Next: second problem types for HGE hydrostatics and soil stresses, then the new live figure candidates in §4A.
- **R1.63 — 2026-12-23:** App v1.26.0: ten new PSAD situations in the topics with the largest board share. Next: second problem types for HGE hydrostatics, soil stresses and MSTE, then the new live figure candidates in §4A.
- **R1.62 — 2026-12-23:** App v1.25.0: six more live figures, 38 in all (§4A). Next: second problem types for the subtopics with a high board share, then the new candidates in §4A.
- **R1.61 — 2026-12-23:** App v1.24.0: eight new HGE situations; every PSAD and HGE subtopic has a computed problem; Stage 3 checks questions and solutions for unfilled values. Next: live figures from the list in §4A, then second types for the subtopics with a high board share.
- **R1.60 — 2026-12-23:** App v1.23.0: seven new PSAD situations; every PSAD subtopic has a computed problem. Next: the last four HGE subtopics, live figures from the list in §4A, then second types for the subtopics with a high board share.
- **R1.59 — 2026-12-23:** App v1.22.0: fourteen new HGE situations, in subtopics that had none. Next: the PSAD subtopics without a computed problem (centroids, kinematics, masonry, timber, code provisions).
- **R1.58 — 2026-12-23:** App v1.21.0: eight new PSAD situations, in four subtopics that had none. Next: HGE and MSTE subtopics without a computed problem, and live figures from the list in §4A.
- **R1.57 — 2026-12-23:** App v1.20.0: missed filter, solution and lecture links in the results, drill from the study advice.
- **R1.56 — 2026-12-23:** App v1.19.0: fourteen new MSTE items; `decimals` on items and `{x:comma}`, `{x:mm}` in stems. Next: slender columns, tendon profiles and design loads for PSAD, and live figures from the list in §4A.
- **R1.55 — 2026-12-23:** App v1.18.0: eight new PSAD situations. Next: more MSTE items for Highway, Surveying, Quantity Surveying and Economics, then slender columns, tendon profiles and design loads for PSAD.
- **R1.54 — 2026-12-23:** App v1.17.0: six more Live Figures, 32 in all. Next: a second computed type for PSAD Footings and Construction Materials Testing subtopics, and more MSTE items for Highway, Surveying and Quantity Surveying.
- **R1.53 — 2026-12-23:** App v1.16.0: seven new HGE situations; every HGE topic has at least two computed types. Next: live figures for torsion, continuous beams, the compaction curve, slope stability and the critical path.
- **R1.52 — 2026-12-23:** App v1.15.0: six new PSAD situations. Next: a second computed type for HGE Bearing Capacity, Compaction, Fluid Properties, Hydrodynamics, Water Supply, Soils Classification and Slope Stability.
- **R1.51 — 2026-12-23:** App v1.14.0: eight new HGE situations. Next: a second computed type for PSAD Prestressed Concrete, Construction Materials Testing and Engineering Mechanics, and for HGE Bearing Capacity, Compaction, Hydrodynamics and Slope Stability.
- **R1.50 — 2026-12-23:** App v1.13.0: printable formula sheets per subject. Next: more problem types for the topics with the fewest, or theory situations for PSAD Theory of Structures and Steel.
- **R1.49 — 2026-12-23:** App v1.12.0: eight more Live Figures (26 in all); all figures recomputed by an independent auditor. Next: more problem types or theory for the topics with the fewest, or a formula sheet per subject.
- **R1.48 — 2026-12-23:** App v1.11.0: concept types for seven more topics (80 questions). Every topic with three or more definition items on past boards now has theory questions. Next: more Live Figures.
- **R1.47 — 2026-12-23:** App v1.10.0: concept types for MSTE Construction Management (37 questions) and HGE (20 situations), and concept situations in the engine. Next: concept types for PSAD Strength of Materials, Surveying and Highway, or more Live Figures.
- **R1.46 — 2026-12-23:** App v1.9.0: nine more Live Figures (18 in all) and a subject switch in the chooser. Next: concept types for the other topics with many definition items.
- **R1.45 — 2026-12-23:** App v1.8.0: concept item type (§5) and 118 questions for MSTE Safety and Materials, the topics whose board items are mostly definitions. Next: concept types for other topics with many definition items, or more Live Figures, as Gemz prefers.
- **R1.44 — 2026-12-23:** App v1.7.0: eight new Live Figures (nine in all), asked for by Gemz. §4A lists them and how to add one. Next: definition items for MSTE Safety and Materials, or more figures, as Gemz prefers.
- **R1.43 — 2026-12-23:** App v1.6.0: homepage, single theme button, version history and Darkwiz Lab links, asked for by Gemz after using the live app. Next: more Live Figures (§4A), then definition items for MSTE Safety and Materials.
- **R1.42 — 2026-12-23:** App v1.5.0: eleven new MSTE items in Safety and Materials, audited blind (33 of 33). Next: an item type for definitions, so that Safety and Materials can also be drilled the way boards mostly ask them.
- **R1.41 — 2026-12-23:** App v1.4.0: eight new PSAD situations in Theory of Structures, Strength of Materials, Steel and Reinforced Concrete, audited blind (72 of 72). Next: MSTE Safety and Materials.
- **R1.40 — 2026-12-23:** App v1.3.0: eight new HGE situations in Hydrostatics, Fluid Flow and Soil Strength, audited blind (72 of 72). Next: new PSAD situations in Theory of Structures, Steel and Strength of Materials, then MSTE Safety and Materials.
- **R1.39 — 2026-12-23:** App v1.2.0: sliders on every problem type, kept inside each type's constraints; Stage 3 sweeps every slider position; missed terms in the backup file. Next: more problem types in topics with a high board share.
- **R1.38 — 2026-12-23:** App v1.1.0: 39 lectures with 271 formulas, worked examples from the bank, and practice by topic from a lecture. Phase 2 has started. NSCP section numbers in the lectures still need a check against the printed code. Next: more Live Figures and calculators, then more problem types in topics with a high board share.
- **R1.37 — 2026-12-23:** App v1.0.0: first public release. Privacy notice published as privacy.html; launch wording. Visit counter (needs a site code) and GCash/Maya QR (needs the image) move to a later version. Next: Phase 2.
- **R1.36 — 2026-12-23:** App v0.1.0: Terms tab with 281 original definitions, audited; greeting and clock; lectures note. Phase 1 is the current phase. Left for v1.0.0: privacy notice in the app, visit counter code, GCash/Maya QR image, Gemz's go-ahead.
- **R1.35 — 2026-12-23:** App v0.0.31: independent audit of the 113 drafts, 49 types corrected and re-audited, all `verified`; `tools/originality.js` (Stage 4) built and passed. Review delegated by Gemz (Decision Log).
- **R1.34 — 2026-12-22:** App v0.0.30: offline copy of the app (`sw.js`, `npm run offline-list`), Ko-fi link and contact address on the About page, contact address in the privacy notice draft.
- **R1.33 — 2026-12-22:** App v0.0.29: Board trend, sets that draw topics in proportion to `content/frequency.json`, for every size and mode. Next: more problem types for the high-share topics.
- **R1.32 — 2026-12-22:** App v0.0.28: board-length mock set for all three subjects, saved on the device as it runs and resumable. Privacy notice lists the unfinished set.
- **R1.31 — 2026-12-22:** App v0.0.27: MSTE batch seven, nineteen `draft` items. Bank at 117 (PSAD 25, MSTE 75, HGE 17); all three subjects meet their D7 targets.
- **R1.30 — 2026-12-22:** App v0.0.26: MSTE batch six, fifteen `draft` items on subtopics that had none. Bank at 98 (PSAD 25, MSTE 56, HGE 17).
- **R1.29 — 2026-12-22:** App v0.0.25: five `draft` PSAD situations with figures (steel beam, fillet weld, eccentric footing, timber beam, cable). Bank at 83 (PSAD 25, MSTE 41, HGE 17); PSAD and HGE meet their D7 targets.
- **R1.28 — 2026-12-22:** App v0.0.24: "By topic" in the setup screen, so a set can be limited to chosen PRC topics; tested in Stage 2.
- **R1.27 — 2026-12-22:** App v0.0.23: six `draft` PSAD situations with figures (cylinder tests, load combinations, base shear, truss, bolted connection, beam shear). Bank at 78 (PSAD 20, MSTE 41, HGE 17); no PRC topic is left without a template.
- **R1.26 — 2026-12-22:** App v0.0.22: six `draft` HGE situations with figures; every HGE topic now has a template and HGE meets its D7 target of 17. Bank at 72 (PSAD 14, MSTE 41, HGE 17).
- **R1.25 — 2026-12-22:** App v0.0.21: MSTE batch five, fifteen `draft` items; Safety and Materials covered through their numeric subtopics. Bank at 66 (PSAD 14, MSTE 41, HGE 11).
- **R1.24 — 2026-12-22:** App v0.0.20: ten more figures; every PSAD and HGE situation now has one. MSTE items stay text only.
- **R1.23 — 2026-12-22:** App v0.0.19: twelve figures (shared parts in `js/figures/parts.js`), loan and spring wording fixes, review decisions survive a new figure.
- **R1.22 — 2026-12-22:** App v0.0.18: draft review page, so the 47 drafts can be approved or sent back from a phone. Status Board: applying the decisions comes first, then figures for the text-only situations.
- **R1.21 — 2026-11-16:** Status Board rewritten so it records only "shipped in vX.Y.Z"; PR and merge status and merge-commit hashes removed from it, and the rule added to `CLAUDE.md` and the session protocol (Decision Log row added). Older entries below are history and are left as written. App v0.0.17: MSTE batch four, fifteen `draft` items chosen by `content/frequency.json` rank and spread over Mathematics (including physics), Surveying, Transportation and Construction Management/Economics; bank at 51 (PSAD 14, MSTE 26, HGE 11). Safety and Materials skipped, reasons in §9.
- **R1.20 — 2026-11-15:** PR #9 merged by Claude (`ab81466`, app v0.0.15 on `main`). App v0.0.16: twelve more `draft` templates (5 PSAD, 3 MSTE, 4 HGE), bank at 36. Status Board lists the topics still without a template and notes that MSTE is furthest from its target.
- **R1.19 — 2026-11-15:** PR #8 merged by Claude on Gemz's instruction (`d684ed4`, app v0.0.14 on `main`); standing rule recorded that Claude merges its own PRs once CI passes. App v0.0.15: ten more `draft` templates (3 PSAD, 4 MSTE, 3 HGE), bank at 24. Status Board notes that MSTE Safety and Materials are mostly definition items and need a non-numeric item type.
- **R1.18 — 2026-11-15:** App v0.0.14 on the same branch: the bank grows from 4 to 14 templates (4 PSAD situations, 3 MSTE items, 3 HGE situations), chosen from the top of the frequency table, each with a pure solver, an independent Stage 3 check and a hand-solved reference; all `draft`. `board_frequency` is filled on every template from `content/frequency.json` and enforced by Stage 3. PR #8 was found still open, so it now carries v0.0.13 and v0.0.14. Status Board gains the bank count against the D7 targets and the next topics in rank.
- **R1.17 — 2026-11-15:** PR #7 merged (`a5f3814`, app v0.0.12 on `main`); the stale "PR #7 open, main at v0.0.8" Status Board line fixed. App v0.0.13 on a new branch: D4 first half. `content/frequency.json` counts the private legacy bank (1,098 items, 7 sittings per subject) into the 39 taxonomy topics by sitting, ranks topics per subject, and lists 62 MSTE items with no matching topic as unmapped; counts only, no text, checked by a new Stage 3 test. Decision Log gains a D4 row. Gemz supplied the Darkwiz Lab URL, the privacy-notice contact email, the Ko-fi link and the QR image; recorded in D6, D8, D9 and the Status Board (their follow-up edits are the next small items). D4 stays open for archetype IDs. Later the same day Gemz decided the unmapped MSTE items stay unmapped (Decision Log).
- **R1.16 — 2026-11-15:** App v0.0.12 on the same branch: Barlow and Barlow Condensed self-hosted (D6 follow-up done; site-CSS comparison still waits for the URL); the four templates moved to `verified` on Gemz's say-so. Next is growing the bank.
- **R1.15 — 2026-11-15:** Gemz approved every pending decision: D5 (schema and template pattern), D6 (design system, Night palette), D9 (no analytics until v1.0.0, then GoatCounter; notice wording), the D4 subtopics and placements, Practice-mode solution timing, the study-advice thresholds and Reset KPIs behaviour. Decision Log updated. D4 stays open for past-board frequency. App v0.0.11 on the same branch: app shell (tabs, theme switch, About, manifest and icon). Status Board rewritten; growing the bank is now the main Phase 1 work.
- **R1.14 — 2026-11-15:** App v0.0.10 on the same branch (PR #7 still open): Progress card — KPI dashboard from the stored history, study recommendations, Reset KPIs, export/restore backup; sets now save per-topic results under the taxonomy topic id. Phase 1 checklist updated; app shell is next. Decisions D4, D5, D6, D9 unchanged.
- **R1.13 — 2026-11-15:** PR #6 merged (`d0c0ad0`, app v0.0.8 on `main`). App v0.0.9 on the branch: D4 first cut. `content/taxonomy.json` built from the PRC coverage PDF (3 subjects, weights 35/35/30, 39 topics in PRC order) with 165 draft subtopics; the four templates tagged with `topic_id` / `subtopic_id` and their `topic` label now the PRC topic name; Stage 3 checks the taxonomy and the tags. §5 gains point 5. D4 stays open: subtopic review, past-board frequency and archetype IDs outstanding. D5, D6, D9 unchanged.
- **R1.12 — 2026-11-15:** PR #5 merged (`79b5486`, app v0.0.7 on `main`). App v0.0.8 on the branch: mistake bank with clearing, "My mistakes" sets, avoid-repeat. Phase 1 checklist and next-steps list updated; KPI dashboard is next. Decisions D4, D5, D6, D9 unchanged.
- **R1.11 — 2026-11-15:** PR #4 merged (`b6c4ff5`, app v0.0.6 on `main`). App v0.0.7 on the branch: Exam mode on the same engine, discard-without-saving, solutions in the results, keyboard focus fix. Phase 1 checklist and next-steps list updated; Practice-mode solution timing listed for Gemz to confirm. Decisions D4, D5, D6, D9 unchanged.
- **R1.10 — 2026-11-15:** PR #3 merged (`6f7e0d2`, app v0.0.5 on `main`). App v0.0.6 on the branch: exam engine (set assembly, board-pace timer, grading, local history and mistake bank) and Practice mode; engine checks added to Stage 3 and a scripted practice run-through to Stage 2. Status Board gains a Phase 1 checklist and an ordered list of the remaining groundwork. Decisions D4, D5, D6, D9 unchanged.
- **R1.9 — 2026-11-15:** App v0.0.5: first HGE model and template (`HGE-HYDRO-GATE-001`), so PSAD, MSTE and HGE each have a verified draft template. `--water-fill` token and liquid/wall figure rules added to the design system. Next groundwork item is now the exam engine. Decisions D4, D5, D6, D9 unchanged.
- **R1.8 — 2026-11-14:** PR #2 merged (`f497357`). With every Phase 0 decision waiting on Gemz, work moved to Phase 1 groundwork at his go-ahead (app v0.0.4): second and third models and templates, bank registry, engine rules (exact rounding, no boundary answers, `valid`, labelled fallback), Stage 3 now exhaustive over each template's value grid. §5 gains point 4; §6 Stage 3 wording updated. Status Board rewritten.
- **R1.7 — 2026-11-14:** D9 drafted: `docs/privacy-and-analytics.md` (recommendation: no analytics before v1.0.0, then one cookieless aggregate counter; RA 10173 obligations by phase) and `docs/privacy-notice.md` (notice draft, unpublished). No app change. PR #2 still open. All four open Phase 0 decisions now wait on Gemz.
- **R1.6 — 2026-11-14:** D5 implemented (app v0.0.3): beam solver, template engine, first template, SVG figure, Live Figure proof of concept, sample problem; Stage 3 replaced with real model and template checks. §5 gains "Schema v1 as implemented" (three changes from the draft, for approval). §7 updated. PR #2 found still open; work continued on the same branch. D4 still blocked in cloud sessions.
- **R1.5 — 2026-11-14:** Item 1 merged to `main` (PR #1) with the hero PNG; scaffold line ticked (tag v0.0.1 still for Gemz — cloud sessions cannot push tags). D4 found blocked in cloud sessions (no `ramboo-private/`), so work moved to D6: `docs/design-system.md` draft v0.1 and `css/tokens.css` (Day sampled from the hero PNG, Night drafted), shell restyled; app v0.0.2. Status Board reordered with a "Waiting on Gemz" list.
- **R1.4 — 2026-11-14:** First Claude Code session (app v0.0.1). Scaffolded §7; added placeholder shell, `.gitignore`, `CHANGELOG.md`, `docs/content-policy.md`, harness stages 1–3 and CI workflow. Repo name corrected throughout to `ramboo-cele` (the name on GitHub; D1 spelling check closed). §7 updated with `package.json`, `.github/workflows/`, `.nojekyll`. Stage 3 fails closed until schema v1 (D5). Pages found already enabled on `main`. Open from item 1: merge, tag v0.0.1, hero PNG.
- **R1.3 — 2026-11-14:** Repo `rambo-cele` created. Repo `ROADMAP.md` becomes the source of truth (Project doc = mirror). Added public/private split (`ramboo-private/` sibling folder) and session rule 5. Live Figure hero screenshot received: reference values verified and visual spec recorded in §4A; D6 seeded from it.
- **R1.2 — 2026-11-14:** Renamed product WREN → **Ramboo CELE App**. D3 updated (Supabase account can be created now). D7 filled with legacy mock sizes and pacing (PSAD 75/6 h, MSTE 75/5 h, HGE 50/4 h) and legacy drill sizes (5 / 10 / mock). Added `CLAUDE.md` to repo plan. Legacy bank kept outside the public repo.
- **R1.1 — 2026-11-14:** Versioning restarted at v0.0.0 (v1.0.0 = public launch). Decisions D2, D3, D7, D8, D10 recorded. Added §4A Live Figures and `model`/`live` fields in the schema. Repo structure updated (models/, live/). Timeline set for the 1-month PH window.
- **R1.0 — 2026-11-14:** Initial roadmap. Phases 0–5, versioning scheme, Original Content Policy, template schema v1, harness stages 3–4 added.
