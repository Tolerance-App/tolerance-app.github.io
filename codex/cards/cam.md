# CAM reveal cards

Staged all 36 cards from eight CAM lessons on build `b159` (`f1f5a46`). The staged layer is [cam.js](cam.js). Card indices are zero-based.

| Lesson | Cards converted | Guess | Fill |
| --- | ---: | --- | --- |
| `cam-feeds-1` · Spindle speed | 5 | 2 (diameter and rpm), 4 (carbide cutting speed) | 0 (relative to) |
| `cam-feeds-2` · Feed rate and chip load | 4 | 2 (doubling rpm at fixed feed) | 0 (too thin) |
| `cam-feeds-3` · Removal rate and power | 4 | 2 (doubling axial depth) | 1 (per second) |
| `cam-feeds-4` · Chip thinning and stickout | 6 | 3 (chip thickness at 10% engagement), 5 (longer stickout) | 0 (as a fraction of), 4 (divide by) |
| `cam-feeds-speeds-1` · Spindle and cutting speed | 4 | 0 (diameter and cutting speed) | 1 (multiplied by) |
| `cam-feeds-speeds-2` · Feed per tooth | 4 | 2 (shallower side cut at fixed feed per tooth) | 0 (per tooth) |
| `cam-feeds-speeds-3` · Machine limits and actual feed | 4 | 2 (capped rpm at unchanged feed) | 0 (before) |
| `cam-feeds-speeds-4` · Power and torque constraints | 5 | 2 (torque at lower rpm) | 1 (per second), 4 (varies with) |
| **Total** | **36** | **10** | **10** |

Sixteen cards have no interaction. The reveal text builds on the seven existing figures. On `cam-feeds-3` card 0, shortening the text gave the figure and the reveal more room above Continue.

## Verification

Ran the repo checker with `--extra codex/cards/cam.js` and mock Firebase. A temporary launcher selected the environment's installed Chromium.

- `cards course cam` — `36 reveal cards in 8 lessons checked, 0 with issues`
- `course cam` — `8 lessons run, 0 with issues`
- `eval` — build `b159`, eight CAM lesson keys in `RC98`, all 36 card indices present
- Reviewed 36 finished and 10 answered Guess screenshots at 375 × 812. Checked every worked row for single-line formulas and results.
- Re-derived the numerical examples and the existing numerical question answers against the lesson models with Python. The arithmetic for each converted card is in its source comment.

## Existing questions for the review pass

| Key | Issue | Suggested fix |
| --- | --- | --- |
| `cam-feeds-1#4` | The stainless-versus-titanium cutting-speed order depends on alloy, tool and setup. | Specify example grades and a common set of toolmaker speed ranges, or ask for the ordering under the lesson's example assumptions. |
| `cam-feeds-2#3` | Squeal and dust-like chips can accompany rubbing and have other possible causes. | State that the programmed chip load is below the tool's recommended range at the current engagement before asking how to restore it. |
| `cam-feeds-3#3` | Reducing radial width preserves programmed feed per tooth at fixed feed and rpm. It can change actual chip thickness through radial chip thinning. | Ask which change keeps **programmed feed per tooth** the same. Qualify the power estimate as using constant specific cutting energy. |
| `cam-feeds-4#3` | Poor finish and flank wear alone leave several possible causes. The chip-thinning model predicts a maximum chip thickness of 0.4359 times the programmed advance at 5% engagement. | State that chip thinning has been identified, then ask which change compensates for it at the same rpm and engagement. |
| `cam-feeds-4#4` | The explanation assumes adding a flute barely changes core size, which depends on cutter geometry. | Keep the comparison within the solid round tool model and explain that bending stiffness depends on cutter geometry and stickout. |
| `cam-feeds-speeds-4#1` | At 300 rpm, a 5 N·m torque ceiling limits deliverable power to 157.1 W. The stated 500 W needs to be identified as a separate power ceiling. | Give 500 W as the nominal power rating and 5 N·m as the torque limit at 300 rpm. The cut still requires 6.366 N·m. |

## Existing figures and definitions

The feed figures on `cam-feeds-2` card 1 and `cam-feeds-speeds-2` card 1 describe programmed feed per tooth as actual chip thickness. The CAM glossary makes the same simplification. The reveal text distinguishes programmed advance from actual thickness. In a future caption and glossary pass, apply that distinction while keeping the feed-rate formula.

## Review

Reviewed all 36 cards, 36 questions and eight demos from `4b6e83f`. Checked the lesson sequence for Guess and Fill spoilers, model assumptions, vocabulary, feedback, units and phone fit. Recalculated the card examples, numeric distractors and all 15 numeric fill answers in Python using metres and seconds internally. Every fill answer falls within its tolerance. The specific energies are demo inputs in J/mm³.

### Card changes

| Card | Problem and fix |
| --- | --- |
| `cam-feeds-1/1` | The speed legend named only the target case. Defined edge speed at the rim and stated when the rpm equation applies. |
| `cam-feeds-1/3` | The quiz also asks for edge speed from rpm. Added the reverse equation after the worked example. |
| `cam-feeds-1/4` | A single stainless-to-titanium ranking hid overlapping speed ranges. Kept the aluminum prediction and taught how to use alloy-specific tool data. |
| `cam-feeds-2/0` | Tightened the distinction between programmed advance and actual chip thickness. |
| `cam-feeds-2/1` | The quiz uses flutes and the figure calls advance chip thickness. Defined a flute, related flute count to tooth count and clarified the figure's symbol. |
| `cam-feeds-2/2` | Explained the fixed-engagement condition for thinner chips and tied the feed correction to confirmed low feed per tooth. |
| `cam-feeds-3/0` | Defined removal rate per unit time so both per-minute and per-second expressions are valid. |
| `cam-feeds-3/1` | Put the seconds conversion directly after the Fill, labeled the formula inputs and identified the energy values as demo settings. |
| `cam-feeds-3/2` | Taught the power effect of narrowing a cut at fixed specific energy and the separate condition for unchanged programmed advance. Qualified the stall claim. |
| `cam-feeds-4/0` | Defined radial engagement as the width of material cut, which also applies to a straight side pass. |
| `cam-feeds-4/2` | Stated the half-diameter cutoff that makes the contact arc miss peak thickness. |
| `cam-feeds-4/3` | Defined the thinning factor against programmed advance, tied it to the chosen width and clarified the square-root feedback. |
| `cam-feeds-4/4` | Defined minimum chip thickness and flank wear in the piece that explains rubbing. |
| `cam-feeds-4/5` | Introduced tip deflection in plain words and explicitly held tip force and diameter fixed for the Guess. |
| `cam-feeds-speeds-1/0` | Taught the quiz term tangential speed and made the Guess compare the two cutter edges directly. |
| `cam-feeds-speeds-2/0` | Replaced the repeated words in the Fill with the division used to compute feed per tooth. |
| `cam-feeds-speeds-2/1` | Clarified that the figure's symbol represents programmed advance per tooth. |
| `cam-feeds-speeds-2/3` | Added the minute-to-second conversion used by the constant-feed timing question. |
| `cam-feeds-speeds-3/1` | Covered both capped and uncapped speed and specified which rpm the feed formula uses. |
| `cam-feeds-speeds-4/0` | Distinguished rated power from available low-speed torque and introduced specific cutting energy before the formulas. |
| `cam-feeds-speeds-4/1` | Defined axial depth and radial width relative to the tool for the conversion. |
| `cam-feeds-speeds-4/2` | Defined angular speed and stated the nonzero-speed and negligible-loss conditions for cutting torque. Shortened the card for phone fit. |
| `cam-feeds-speeds-4/3` | Extended the worked cut through angular speed and torque using the demo's 300 rpm setting. |
| `cam-feeds-speeds-4/4` | Taught the fixed-energy case where increasing feed and rpm in proportion keeps cutting torque steady. |

### Question fixes

The 19 guarded edits are in [cam.js](../fixes/cam.js). The lesson ids, keys and question positions are preserved.

| Question | Problem and fix |
| --- | --- |
| `cam-feeds-1#1` | Explained all three diameter-scaling distractors. |
| `cam-feeds-1#2` | Explained the cutting-speed considerations for all three distractor materials. |
| `cam-feeds-1#4` | Replaced the ambiguous four-material ordering with a multiple-choice decision about comparing stainless and titanium tool data. |
| `cam-feeds-2#1` | Specified one tooth per flute and displayed the programmed chip-load unit as mm/tooth. |
| `cam-feeds-2#2` | Held cutter and engagement fixed and explained how each distractor scales advance incorrectly. |
| `cam-feeds-2#3` | Replaced a diagnosis from vague symptoms with a stated chip-load target and retained the feed increase. |
| `cam-feeds-3#2` | Asked about programmed chip load and distinguished an additional cut from a higher removal rate. |
| `cam-feeds-3#3` | Held specific energy fixed, specified programmed feed per tooth and explained why narrowing works. |
| `cam-feeds-4#1` | Specified maximum chip thickness and displayed the programmed feed unit. |
| `cam-feeds-4#2` | Gave the beam and load assumptions and used explicit deflection ratios. |
| `cam-feeds-4#3` | Specified engagement and a thickness target to make the compensation question determinate. |
| `cam-feeds-4#4` | Replaced a claim about flute geometry with an explicit solid-beam comparison of diameter and stickout. |
| `cam-feeds-speeds-1#0` | Mapped the distractors to feed, tooth passage frequency and axial depth. |
| `cam-feeds-speeds-1#2` | Explained the three wrong diameter-to-edge-speed scalings. |
| `cam-feeds-speeds-2#2` | Explained the resulting chip loads for each wrong feed setting. |
| `cam-feeds-speeds-3#1` | Explained the original rpm, direct-ratio and missing-tooth-count distractors. |
| `cam-feeds-speeds-3#2` | Displayed the percent unit requested by the prompt. |
| `cam-feeds-speeds-4#1` | Identified 500 W as rated power and made the 5.00 N·m limit specific to 300 rpm. |
| `cam-feeds-speeds-4#3` | Identified the factor each torque distractor omitted or applied incorrectly. |

### Calculation notes

- Spindle and cutting speed. A 10 mm rim travels `π × 0.010 = 0.03142 m/rev`. The 100 m/min example takes `100/(π × 0.010) = 3183 rpm`. At 3,000 rpm the same rim travels 94.25 m/min. A 200 m/min request needs 6,366 rpm, so a 5,000 rpm cap yields 157.1 m/min.
- Feed and removal. `(3000/60) × 3 × 0.0000500 = 0.007500 m/s` gives 450 mm/min. Four teeth give 600 mm/min. The aluminum cut removes `0.005 × 0.010 × (0.600/60) = 5.000 × 10⁻⁷ m³/s`, or 500 mm³/s, so `0.7 × 500 = 350 W`. The width ratio for the 2.0 kW limit is `2.0/2.6 = 0.7692`.
- Chip thinning and stiffness. The factor `√(1 − (1 − 2aₑ/D)²)` is 1 at half width, 0.600 at tenth width and 0.4359 at 5% width. At 5% width, 0.0400 mm/tooth gives a 0.01744 mm peak. At the same force, `(45/30)³ = 3.375`. At the same stickout, `(10/6)⁴ = 7.716`. Enlarging and shortening the tool together multiplies tip stiffness by `7.716 × (40/30)³ = 18.29`.
- Power and torque. The demo cut gives 100 mm³/s and 200 W. At 300 rpm, `ω = 2π × 300/60 = 31.42 rad/s` and `T = 200/ω = 6.366 N·m`. The quiz spindle's 5.00 N·m limit permits `5.00 × ω = 157.1 W` at that speed.

### Verification

Ran the repo checker with `--extra codex/cards/cam.js,codex/fixes/cam.js` in headless Chromium with mock Firebase. Tested on the review branch's `b159` base and in a detached checkout at `b160` (`181ec0f`) and `b161` (`ceab8a7`).

- `cards course cam` — `36 reveal cards in 8 lessons checked, 0 with issues`
- `course cam` — `8 lessons run, 0 with issues`
- In all three builds, all 36 card indices and 36 question keys resolved and all 19 guards logged `ok`.
- Reviewed 36 finished and 10 answered Guess screenshots on `b160` at 375 × 812. The worked rows stayed on one line.

### Shared copy for a future edit

The two existing feed figures and the CAM glossary still describe programmed advance as chip thickness. The two cutting-speed figure captions omit the mm-to-m conversion. The removal-rate demo hint presents stalling as certain where the diagram shows an estimated power overage. Those sources sit outside the staged card and question files. The new reveal copy supplies the distinctions and conversions.
