# CAD reveal cards

Staged against **b158** (`6ce2a84`). Converted all **33 cards across 8 lessons** with 11 Guesses, 10 Fills and 12 cards with neither. The seven cards with existing figures use their diagrams and captions alongside the staged text.

| Lesson | Cards | Guess indices | Fill indices |
| --- | ---: | --- | --- |
| `cad-modeling-1` · Sketches and constraints | 4 | 0 | 2 |
| `cad-modeling-2` · Features and design intent | 4 | 1, 2 | 3 |
| `cad-modeling-3` · Assemblies and mates | 4 | 0 | 2 |
| `cad-modeling-4` · Robust parametric models | 4 | 1 | 2, 3 |
| `cad-sketch-constraints-1` · Degrees of freedom | 4 | 2 | 0, 3 |
| `cad-sketch-constraints-2` · Symmetry and geometric relations | 4 | 1 | 0 |
| `cad-sketch-constraints-3` · Redundant and conflicting constraints | 4 | 0, 3 | 2 |
| `cad-sketch-constraints-4` · Branches and near-degenerate geometry | 5 | 0, 2 | 3 |

Card indices are zero-based. Calculations are in the comments above the corresponding cards.

## Checks

Ran the project checker with the Cloud Chromium executable and mock Firebase, loading `codex/cards/cad.js` via `--extra`.

- `cards course cad` → `33 reveal cards in 8 lessons checked, 0 with issues`
- `course cad` → `8 lessons run, 0 with issues`
- `demolessons` for all eight CAD lessons → `[]`
- The running app reported `b158`, eight CAD lesson IDs in `RC98` and a reveal entry at every CAD card index.
- Reviewed 33 finished cards and 11 answered Guesses in 375 × 812 screenshots at 2×. Shortened the four-bar example and the captioned symmetry and triangle cards to fit with Continue showing.
- Read all 36 existing questions and re-derived the counts, lengths, angles, mobility and triangle sensitivity in Python. For example, at a fixed side length of 50 mm, the sensitivity at base lengths of 98, 90, 60 and 20 mm is 2.462, 1.032, 0.3750 and 0.1021 respectively.

## Notes for review

- `cad-modeling-4` card 0 distinguishes the span between outer hole centers from adjacent-hole pitch. The built-in diagram shows exactly two holes, where these are the same. With three holes on the demo's 120 mm plate and 15 mm margins, the span is 90.0 mm and the pitch is 45.0 mm.
- `cad-sketch-constraints-1` card 1 uses the existing circle figure. Its vertical arrow's `y` label is clipped in the b158 baseline. The staged text names the vertical and horizontal coordinates and the radius.

### Existing questions

| Key | Issue | Suggested wording or fix |
| --- | --- | --- |
| `cad-modeling-2#4` | The dependencies fix the order of extrude, cut and pattern, but the fillet can also rebuild earlier when its edges are stable. | Ask for the order when the design intent is to fillet the finished plate after the hole features. |
| `cad-modeling-3#0` | Remaining freedoms depend on whether the count is relative to the shaft or to the assembly. | Ask how many freedoms remain *relative to the shaft*, with rotation unlocked. |
| `cad-modeling-3#4` | The distance mate leaves five freedoms for a nonzero distance to a fixed point. | Specify that each mate relates the free part to grounded geometry and that the point-to-point distance is nonzero. |
| `cad-modeling-4#0` | “Spacing” can mean pitch in a row of more than two holes. The provided equation gives the outer-center span. | Specify exactly two holes or ask for the distance between the two outermost centers. The expected answer stays 90 mm. |
| `cad-sketch-constraints-1#0` | The explanation assumes the construction line is fixed. A horizontal line that can translate vertically can carry the point with it. | Add “fixed” before “horizontal construction line.” |

## Review

Reviewed all 33 reveal cards, all 36 question positions, and the eight CAD demos. I checked the card sequence, Guess timing and feedback, Fill placement, definitions, assumptions, and equations. I re-derived card and question values in Python and compared them with the rendered lesson content and demo defaults. The staged files retain all lesson IDs, card indices, question keys, numeric answers and tolerances.

### Card changes

Indices are zero-based.

| Card | Problem and fix |
| --- | --- |
| `cad-modeling-1#0` | The Guess mixed sizes and relations with uneven wording. Shortened the setup and options, and defined tangency at the reveal. |
| `cad-modeling-1#1` | The ellipse's orientation and size parameters were hard to parse. Named its long and short radii and its angle. |
| `cad-modeling-1#2` | The Fill needed a follow-on explanation. Connected possible movement to a remaining unconstrained direction, and stated the fully defined result at the current settings. |
| `cad-modeling-1#3` | The count skipped what the learner should constrain next. Named the four settings and shortened the count to fit under the existing figure. |
| `cad-modeling-2#0` | Profile and axis appeared without definitions. Explained both where the operations are introduced. |
| `cad-modeling-2#2` | The centering rule was easy to infer from the setup. Made the Guess predict the updated position, with parallel numeric options and the comparison revealed after the Guess. |
| `cad-modeling-2#3` | Bolt circle was undefined and the worked step introduced its count without setup. Defined the circle and stated the six-hole setup first. |
| `cad-modeling-3#0` | The distance Guess left the anchor's mobility implicit. Fixed the anchor and explained the remaining two positional and three rotational freedoms. |
| `cad-modeling-3#1` | The concentric definition counted removed motions without naming what remains. Added axial slide and spin. |
| `cad-modeling-3#3` | The mobility formula needed its joint scope and the example needed its givens first. Limited the count to independent pin or slider constraints, then put the four-bar inputs before the calculation. |
| `cad-modeling-4#0` | The row needed a rule for counting pitch intervals. Distinguished the outer span from pitch and counted one fewer gap than holes. |
| `cad-modeling-4#1` | The setup telegraphed the unstable reference. Moved that explanation after the Guess and explained fillet placement during rebuild. |
| `cad-modeling-4#2` | The configuration Fill implied that every variant uses the same feature. Limited shared updates to variants using the edited feature. |
| `cad-modeling-4#3` | The expansion of CAM was missing. Named computer-aided manufacturing and its use of model requirements. |
| `cad-sketch-constraints-1#0` | The old Fill sentence itself gave away the change. Explained independent constraints and used a fixed-point Fill with a later explanation. |
| `cad-sketch-constraints-1#3` | An earlier card had already described size changing independently of the center. Changed the Fill to link radius and diameter and followed it with their relationship. |
| `cad-sketch-constraints-2#0` | The label gave away the equal-radius Fill. Started with independent dimensions and put the named relation after the Fill. |
| `cad-sketch-constraints-2#1` | The position equation needed a fixed datum and hole placement assumptions. Defined the spacing and labeled the left and right positions. |
| `cad-sketch-constraints-2#2` | The meaning of margin and plate edge was implicit. Specified a center-to-side margin and the rim-to-side gap. |
| `cad-sketch-constraints-2#3` | The first step's notation needed to point to the two positions. Used the left and right subscripts and labeled the final side gap. |
| `cad-sketch-constraints-3#0` | The angle setup was long and the dimension definitions were distant from their diagram. Clarified which edge has each direction and moved the definitions to card 1. |
| `cad-sketch-constraints-3#1` | The lengths and the figure's dimension types needed definitions. Named the three distances and explained driving and reference dimensions. |
| `cad-sketch-constraints-3#2` | The earlier figure already used “reports” for a driven dimension. Changed the Fill to what happens after an edit and explained the sketch solver. |
| `cad-sketch-constraints-3#3` | The Guess reused the lengths from an earlier figure. Used 32 and 24 mm with a 58 mm request, then showed the 56.0 mm result and the conflict. |
| `cad-sketch-constraints-4#1` | The formula's domain was implicit. Stated the fixed horizontal midpoint and the nonflat base range. |
| `cad-sketch-constraints-4#2` | The lesson title's degenerate case was unnamed in the teaching. Identified the flat shape at the point where the two solutions meet. |
| `cad-sketch-constraints-4#3` | The preceding figure already described higher sensitivity. Changed the Fill to the direction of motion, then used the signed slope and its magnitude to explain both effects. |

The arithmetic comment on `cad-sketch-constraints-4#4` now shows both signs. At the demo's 50 mm side and 60 mm base, the half-base is 30.0 mm and the heights are ±√(50² − 30²) = ±40.0 mm. At 80 mm base the upper height is 30.0 mm and the sensitivity is 80/(4 × 30) = 0.6667 mm/mm. The sensitivity order at bases of 98, 90, 60, and 20 mm is 2.462, 1.032, 0.3750, and 0.1021 mm/mm. The two-hole span is 120 − 2 × 15 = 90.0 mm. The same span across three evenly spaced holes gives 45.0 mm pitch.

### Question changes

Added 27 guarded fixes in `codex/fixes/cad.js`. The rewritten stems state the setup and leave the answer for the learner. Feedback changes explain the distractors.

- `cad-modeling-1#1, #2, #4` clarify the independent rectangle settings, the meaning of fully defined at the current settings, and the unequal-axis ellipse count.
- `cad-modeling-2#0, #1, #2, #4` clarify which position follows the midpoint, why later features lose references, the input profile for a revolve, and the finishing requirement that makes the feature order unique.
- `cad-modeling-3#0–4` specify relative motion and unlocked rotation, independent planar joints, the perpendicular shoulder face, the purpose of leaving a hinge free, and fixed mate counterparts with nonzero point separation.
- `cad-modeling-4#0–3` distinguish the two-hole span, identify the lost-edge cause of a fillet failure, clarify shared-feature feedback, and describe the model as the authority for part requirements.
- `cad-sketch-constraints-1#0, #2` fix the point's guide in space and explain why the size-only options leave the circle's center free.
- `cad-sketch-constraints-2#0–3` measure to the width-side edges and explain the spacing and equal-radius distractors.
- `cad-sketch-constraints-3#1, #3` explain what the redundant angle and duplicate line equations can constrain.
- `cad-sketch-constraints-4#0–2` frame sensitivity as a local rate, explain what selects a branch, and distinguish a fixed base midpoint from fixed base length.

### Verification

Ran the checker with Cloud Chromium, mock Firebase and both staged files, on branch baseline **b158** (`6ce2a84`). Also checked **b159** (`f1f5a46`) and **b160** (`181ec0f`) in a detached checkout after `main` advanced during the review.

- `cards course cad` → `33 reveal cards in 8 lessons checked, 0 with issues`.
- `course cad` → `8 lessons run, 0 with issues`.
- `demolessons` for all eight CAD lessons → `[]`.
- Runtime coverage → 33/33 reveal-card indices, 36/36 original question keys, 27/27 guards applied, 11 Guesses and 10 Fills on each build.
- On b159, reviewed 33 finished cards and 11 answered Guesses in 375 × 812 screenshots at 2×. No formula or worked-step wrap.

### Follow-up

- The existing circle figure on `cad-sketch-constraints-1#1` clips the vertical arrow's `y` label. The card text supplies the label. Correcting the figure requires editing its base definition outside `codex/`.
- Several specific objectives have only one scored question, including feature selection, bolt-circle angle, hinge clearance, model-based definition, and equal radius. Adding practice is a separate content change because this review preserves the permanent question positions.
