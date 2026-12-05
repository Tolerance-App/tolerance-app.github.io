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
