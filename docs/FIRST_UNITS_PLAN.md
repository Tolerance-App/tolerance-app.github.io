# New first units: Electrical, Drawings and GD&T, Design review

**Status (2026-12-06):** plan written by Opus. All three chunks shipped (b208, b210, b214). Mark each `✓ bNNN` when it ships.

## Why
With pick-3, unit 1 of each picked course is the free one and most people's first impression
(`docs/REDESIGN_PLAN.md`). `docs/FIRST_LESSONS_AUDIT.md` → "For Seth to decide" item 1 names the weakest openers:
Electrical (`elec1`, 2 old cards, hook 4–5) and Design review (`design1`, 2 short cards, hook 6), both pre-ticked
suggestions for some people. Drawings and GD&T opens on datums, jargon first (hook 7, `docs/NEW_CONTENT.md` item 6).
Gears did exactly this for Mechanical in b180 and worked. Each new unit also fills a gap in `docs/NEW_CONTENT.md`
(items 15, 6 and 14), so the work counts twice.

Decisions made (Opus, under Seth's "decide and act"); don't re-ask:
- New units go **in front** as unit 1, the b180 way. Old lessons, ids and question keys stay untouched; existing
  players see a new first unit and can Test out.
- Shop vocab (hook 4) is left for later; not in this plan.
- One chunk = one unit = one build. Order: Electrical, Drawings, Design review.

## Job boundaries (several sessions run at once)
This is the **Lessons and cards** job. Other jobs hold Physics (`phys/*`), Tools and tests (`tools/*`,
`.github/*`), App screens and features, and Notes and plans (`docs/*` except below). Don't edit their files.
- Yours: new `vNN.js` files, `index.html` (one script tag per build only), `version.json`, `docs/CODEMAP.md`
  (regenerated), this file.
- **Don't edit** `docs/REFERENCE.md`, `NEW_CONTENT.md`, `FIRST_LESSONS_AUDIT.md`. Put the notes they need under
  "Doc updates for the Notes job" at the bottom of this file; that job copies them over.
- Build numbers collide with other jobs: right before shipping, `git fetch origin`, take the next free `vNN` on
  `origin/main`, rebase onto it, then push to `main`.

## How to build a unit (pattern: `v180.js`)
- Lessons in v8 format pushed into `BUNDLE` with a guard (`if(!BUNDLE.some(b=>b&&b.id==l.id))BUNDLE.push(l)`),
  4 lessons, ids below, `req` chained, every card converted with `rc98(id, ci, spec)` (G+F reveal; Guess/Fill on
  relations, Fill on ~half the cards, `docs/LEARNING_DESIGN.md`).
- A `build` wrapper moves the four lessons ahead of the first lesson of that `sub` in `LS` (copy the b180 one at
  the end of `v180.js`, change the regex and sub). `tree()` orders units by first appearance.
- 5 questions per lesson minimum, mixed types, at least one numeric `fill` per lesson, lesson 1's first question
  easy and concrete (no jargon decode). Every `why` names the mistake behind each wrong option.
- Every lesson gets a demo (`demo-visual` skill). Reuse ideas from existing demos where they exist (listed per unit).
- Re-derive every number in Python, in a comment next to the card or question. SI units, 3–4 significant figures,
  state what's held constant. Stress is never a safety verdict; batteries: never "safe", give the limit and margin.
- `NEWS.unshift` one line per build; `FB.ver`; `version.json`; codemap (`new-build` skill).

## Chunks

### Chunk 1: Electrical → "Batteries and power" (`elec-power-1…4`, sub `elec`) — ✓ b208
Hook: every rocket, rover and drone team needs this, and nothing covers it (NEW_CONTENT item 15). Reuse ideas from
`elec-circuits-3` (power and wire sizing) and the Motors and drives demos.
| id | lv | title | core |
|---|---|---|---|
| elec-power-1 | 1 | Volts, amp-hours and watt-hours | cell voltage (Li-ion 3.6–3.7 V nominal, 4.2 V full, ~3.0 V empty), capacity Ah vs energy Wh = V·Ah, why Wh compares packs of different voltage; discharge curve demo (flat middle, knee at the end) |
| elec-power-2 | 1 | Runtime and C-rate | runtime ≈ Ah / A (held: constant current, usable capacity), C-rate = I / Ah, high C gives less usable capacity and more heat (I²R in the cell); demo: drag the load, watch runtime and cell temperature trend |
| elec-power-3 | 2 | Series and parallel packs | S adds volts, P adds amp-hours, Wh = cells × cell Wh either way; 4S2P names; balance; demo: build a pack from cells |
| elec-power-4 | 2 | Fuses, BMS and regulators | fuse sized above normal and below wire limit, BMS cuts over/under-voltage and over-current, thermal runaway in words; linear regulator wastes (Vin−Vout)·I, buck converter ~85–95 % efficient; demo: linear vs buck heat at the same load |

### Chunk 2: Drawings and GD&T → "Reading drawings" (`gdt-read-1…4`, sub `gdt`) — ✓ b210
Hook: you'll be handed a drawing on day one (NEW_CONTENT item 6). Reuse ideas from `vocab3` (Gears and drawings) and
the `x:gdt-datums-1` 3-2-1 demo style.
| id | lv | title | core |
|---|---|---|---|
| gdt-read-1 | 1 | Views of a part | front/top/right orthographic views, hidden lines dashed, centerlines; third angle (US) vs first angle (ISO) and the cone symbol; demo: turn a block, see each view |
| gdt-read-2 | 1 | Sections and details | section line and arrows, hatching shows cut material, detail view scale (e.g. 2:1); demo: slide a cutting plane through a part |
| gdt-read-3 | 1 | Dimensions, tolerances and the title block | ± and limit tolerances (Ø10.00 ±0.05 = 9.95–10.05 mm), basic vs reference dimensions, title block: units, scale, default tolerances, revision |
| gdt-read-4 | 2 | Hole, thread and finish callouts | counterbore ⌴ and countersink ⌵, depth ↧, M6×1.0 thread callout (diameter × pitch), tap drill ≈ D − P = 5.0 mm, surface finish Ra in µm (rougher = bigger number) |

### Chunk 3: Design review → "Design process" (`design-proc-1…4`, sub `design`) — ✓ b214
Hook: decide between real concepts with numbers (NEW_CONTENT item 14). Senior design students need it. Reuse the
case-file voice of `case-bracket` and `review-types`.
| id | lv | title | core |
|---|---|---|---|
| design-proc-1 | 1 | Picking a concept: the decision matrix | criteria, weights summing to 1 (or 100 %), score each concept, weighted total; a heavy weight can flip the winner; demo: drag weights, watch the ranking change |
| design-proc-2 | 1 | FMEA: what could go wrong | failure mode, effect, cause; severity × occurrence × detection = RPN (1–10 each), act on high severity first even when RPN is low |
| design-proc-3 | 2 | Root cause: 5 whys and fishbone | symptom vs cause, stop at a cause you can act on, fishbone categories (people, method, machine, material, measurement, environment) |
| design-proc-4 | 2 | Verification, validation and test plans | verification = built it right (meets the requirement), validation = built the right thing (meets the need); a test plan line: requirement, method (test, analysis, inspection, demonstration), pass criterion |

## Checks (every chunk, exact commands)
- `python tools/check.py lessons <4 ids>`: 0 issues. `python tools/check.py cards course <Name>`: clean.
- `python tools/check.py demolessons <4 ids>` and `demos <demo ids>`: empty report.
- `python tools/check.py eval "tree('<sub>')[0].units[0].ls.map(l=>l.id)"`: the four new ids, in order.
- `python tools/fluency.py` and `fillpick.py` on the new lessons (read-only audits); fix cards they flag.
- `cardshot <id> <ci> end <scratchpad>/c.png` on every card of lesson 1 and a sample of the rest; `shot <id>` at 2×
  for every demo. Look at each one.
- `content-checker` agent on all four lessons; fix what it finds.
- `python tools/sanity.py`, `python tools/progress_test.py` before committing.

## Doc updates for the Notes job
(Fill in as chunks ship: one REFERENCE note per unit like the b180 Gears note, NEW_CONTENT ✓ marks for items
15/6/14 (partial for 14 and 6 if anything was left out), FIRST_LESSONS_AUDIT new rows and "decide" item 1 resolved
for Electrical and Design review.)

**b208 (Electrical).**
- REFERENCE note: "b208 Batteries and power": `elec-power-1…4` (section Power, branch "Batteries and power", unit 1 of
  Electrical via a `build` wrapper), demos `power208v` (illustrative discharge curve), `power208c`, `power208p`,
  `power208r` (linear vs buck), `EQB.power`. Old Electrical lessons untouched.
- NEW_CONTENT item 15: ✓ b208.
- FIRST_LESSONS_AUDIT: add a row for `elec-power-1`; "decide" item 1 resolved for Electrical.

**b210 (Drawings and GD&T).**
- REFERENCE note: "b210 Reading drawings": `gdt-read-1…4` (section Drawings, branch "Reading drawings", unit 1 of
  Drawings and GD&T via a `build` wrapper), demos `read210v` (third/first angle views), `read210s` (cutting plane),
  `read210t`, `read210h` (hole callouts), `EQB.drawings`. Datums lessons untouched.
- NEW_CONTENT item 6: ✓ b210 for views, sections, dimensions, title block and hole/thread/finish callouts;
  anything else in item 6 is still open.
- FIRST_LESSONS_AUDIT: add a row for `gdt-read-1`.

**b214 (Design review).**
- REFERENCE note: "b214 Design process": `design-proc-1…4` (section and branch "Design process", unit 1 of Design
  review via a `build` wrapper), demos `proc214m` (decision matrix), `proc214f` (RPN), `proc214w` (5 whys,
  fishbone), `proc214v` (pass/fail), `EQB.design`. Old design lessons and case files untouched.
- NEW_CONTENT item 14: ✓ b214 for decision matrix, FMEA, root cause, V&V and test plans; anything else in item 14
  is still open (partial).
- FIRST_LESSONS_AUDIT: add a row for `design-proc-1`; "decide" item 1 resolved for Design review.
- Not refreshed by this job: `content-export/` and the REFERENCE script-order line / CLAUDE.md "Current latest".
