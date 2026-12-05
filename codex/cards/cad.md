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
