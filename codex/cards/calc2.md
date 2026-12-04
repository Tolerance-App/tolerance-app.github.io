# Calculus II reveal cards

Staged against b139. Converted all four cards in each of the 24 lessons, for 96 cards in total. Every lesson has one Guess. Twenty-three cards have a Fill, and 49 have neither. The indices below are zero-based. The existing figures still supply the visuals for area between functions, arc length, polar area, and the focus-based conic.

| Lesson ID | Guess | Fill |
| --- | --- | --- |
| `calc2-integration-1` | 2 | 3 |
| `calc2-integration-2` | 3 | 2 |
| `calc2-integration-3` | 2 | 3 |
| `calc2-integration-4` | 2 | 1 |
| `calc2-improper-numerical-1` | 2 | 0 |
| `calc2-improper-numerical-2` | 2 | 1 |
| `calc2-improper-numerical-3` | 2 | 1 |
| `calc2-improper-numerical-4` | 2 | 3 |
| `calc2-applications-1` | 2 | 1 |
| `calc2-applications-2` | 2 | 1 |
| `calc2-applications-3` | 2 | 3 |
| `calc2-applications-4` | 3 | 2 |
| `calc2-series-1` | 3 | 1 |
| `calc2-series-2` | 3 | 2 |
| `calc2-series-3` | 3 | 1 |
| `calc2-series-4` | 3 | 2 |
| `calc2-power-series-1` | 3 | 2 |
| `calc2-power-series-2` | 3 | 2 |
| `calc2-power-series-3` | 2 | 1 |
| `calc2-power-series-4` | 2 | 1 |
| `calc2-parametric-polar-1` | 3 | 2 |
| `calc2-parametric-polar-2` | 2 | 3 |
| `calc2-parametric-polar-3` | 2 | 3 |
| `calc2-parametric-polar-4` | 3 | — |

## Content notes

- The polar conic card defines $p$ as the semi-latus rectum. The figure uses $p$ for the focus-to-directrix distance, so its numerator $ep$ is the quantity called $p$ on the card.
- The alternating-series card states the condition for using the remainder bound from the first omitted term. The principal-value example distinguishes coordinated cutoffs from independent one-sided limits.
- The rendered slides were checked using the Cloud image's Chromium at 375 × 812. The reveal checker exercised every Guess option and Fill state.

## Existing question issues for review

| Key | Issue | Suggested fix |
| --- | --- | --- |
| `calc2-applications-4#1` | The nonuniform density gives a center of mass of $2/3$. The geometric centroid of the segment is $1/2$. | Ask for the center-of-mass coordinate. |
| `calc2-series-3#3` | Eventual decrease alone does not make the next omitted term a valid bound at the chosen truncation point. | Require decreasing magnitudes from the first omitted term onward, with limit zero. |
| `calc2-power-series-1#4` | The ordering question requires the left endpoint before the right, though either order is valid. | Combine the two checks into one step to test both endpoints separately. |

Please confirm whether the future conic figure should adopt the card's semi-latus rectum notation.

## Validation

- `cards course calc2 --extra codex/cards/calc2.js` — 96 reveal cards in 24 lessons checked, 0 with issues.
- `course calc2 --extra codex/cards/calc2.js` — 24 lessons run, 0 with issues.
- Registration check — 24 Calc II lessons in `RC98`, with all 96 card indices present and no duplicates.
- Visually reviewed 96 finished cards and 24 answered Guesses at phone width. The screenshots are in the ignored `codex/shots/calc2/` directory. The layout and page-error checks reported no issues.
