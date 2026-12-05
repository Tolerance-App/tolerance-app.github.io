# Shop vocab reveal cards

Staged against b162 (`da464cf`). Converted all 57 cards in 12 lessons. There are 18 Guesses, 18 Fills and 21 cards without an interaction. The staged file registers reveal specs with `rc98`.

| Lesson | Cards | Guess indices | Fill indices |
|---|---:|---|---|
| `vocab1` · Parts and forces | 2 | 0 | 1 |
| `vocab2` · Edges and fits | 2 | 1 | 0 |
| `vocab3` · Gears and drawings | 2 | 0 | 1 |
| `vocab4` · Manufacturing talk | 2 | — | 0 |
| `talk-margin` · Margin and derating | 6 | 2, 4 | 0, 3 |
| `talk-numbers` · Numbers out loud | 7 | 2, 4 | 5 |
| `req-lang-1` · Shall, will, should, may | 6 | 2 | 3 |
| `req-lang-2` · Write a testable requirement | 6 | 2, 3 | 0, 4 |
| `req-lang-3` · Flow-down, TBD and traceability | 6 | 2, 4 | 1, 3 |
| `req-lang-4` · Contract wording engineers meet | 6 | 2, 4 | 0, 1 |
| `req-lang-5` · Deviations, waivers and MRB | 6 | 2, 4 | 0, 1 |
| `req-lang-6` · Limits, bounds and ambiguity | 6 | 1, 3 | 2, 4 |

Indices are zero-based. The MMC diagram appears above the poka-yoke card because b162 attaches it to the first card of `vocab4`. The MMC explanation remains on the second card. The diagram's hole-size example already shows the contrast, so the MMC card has no Guess or duplicate figure.

The card comments show the numerical working. Python confirmed 27 calculations, including safety-factor and margin arithmetic, inch and metric conversions, dB ratios, the mass budget, the full-charge series-pack voltage and the sensor error bands. The half-voltage example uses a stated design guideline. The battery example assumes cells rated to 4.20 V at full charge. The requirements and acceptance cards identify wording conventions that depend on the project.

## Checks

All app checks used mock Firebase in headless Chromium. The reveal checker runs at 375 × 812 CSS pixels. The course checker runs at 390 × 844.

- `python tools/check.py cards course vocab --extra codex/cards/vocab.js` → `57 reveal cards in 12 lessons checked, 0 with issues`.
- `python tools/check.py course vocab --extra codex/cards/vocab.js` → `12 lessons run, 0 with issues`.
- Coverage from running `LS` and `RC98` on b162 → 12 of 12 lessons, 57 of 57 card indices, 18 Guesses and 18 Fills.
- Compared the running b162 card arrays and the 55 question records with and without the staged layer. The data matched, including lesson IDs and question order.
- Captured and visually reviewed 57 finished cards and 18 option-zero Guess feedback states at 375 × 812, 2× scale. The captures use the same renderer actions as `cardshot` and are in the git-ignored `codex/shots/vocab/` directory. The margin formula and steps fit on one line. The margin Guess uses the renderer's existing look-back bar to keep the feedback on screen.
- `node --check codex/cards/vocab.js` and `git diff --check da464cf` passed.

## Question notes for review

Read all 55 question records. The staged file leaves question changes for review.

| Key | Finding and proposed fix |
|---|---|
| `vocab1#1` | The correct option omits the force's line of action. For planar torque, use “Force × shortest distance from the pivot to the force's line of action.” In the explanation, scope the force-times-distance expression for work to a constant force along the displacement. |
| `vocab4#0` | Preventing the part from fitting incorrectly is one kind of mistake-proofing. Ask which option is an example of physical poka-yoke in assembly. |
| `talk-margin#4` | “It cannot ship as is” treats a failed check as the final disposition. Say the result falls short of the stated requirement and would need formal disposition before acceptance. |
| `talk-numbers#1` | “Hold it to a couple of tenths” leaves the tolerance convention open. Ask how many inches a couple of shop tenths represents, or specify whether the number is a bilateral half-width or the full band. |
| `talk-numbers#4` | A drop of 3 dB leaves about half the power. Use “approximately half” in the answer. An exact half-power change is about −3.010 dB. |
| `req-lang-1#2` | “Only shall statements carry verification” conflicts with the lesson's valid use of “must.” Scope the explanation to the stated convention and say that this “will” sentence expresses intent without assigning requirement verification. |
| `req-lang-2#0` | The 20 N option is the only measurable limit offered, but “at the handle” still leaves the opening method open. Specify starting latch state, point and direction of force, or reference the agreed test method. |
| `req-lang-3#4` | Maximum budgets totaling 5.20 kg fail to guarantee the 5.00 kg system limit. Actual parts can be below their caps. In the stem, hold the frame and battery allocations fixed and ask which proposed allocation overcommits the budget at simultaneous maxima. |
| `req-lang-4#2` | “You buy the valves, we'll mount them” omits who is speaking. Identify the speaker as the buyer addressing the supplier so the keyed answer follows. |
| `req-lang-5#0` | “Destroyed and never used” overstates how every program handles scrap. Use “removed from usable stock and prevented from reentering service.” |
| `req-lang-5#2` | Repeated waivers can also indicate a process problem. Say to investigate the repeated misses and use an approved engineering change if the requirement itself needs revision. |
| `req-lang-5#4` | Re-drilling an already misplaced hole may leave an oversized or off-position feature. Use an undersize pilot-hole example where the final hole can meet both drawing limits, or state that full conformance was verified after rework. |
| `req-lang-6#3` | “Somebody” gives no basis for selecting the server. Say the server is responsible and ask which wording assigns it the nightly backup as a binding obligation. |

No card-content decisions are pending. The question notes above are ready for the review pass.
