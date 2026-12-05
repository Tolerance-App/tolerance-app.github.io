# Design review reveal cards

Converted all 42 cards across the 9 lessons whose course code is `design` in b143 (`23c4760`). The staged layer is `codex/cards/design.js`. The original cards and all 33 questions matched b143 byte for byte in an app-data comparison. Lessons listed here use zero-based card indices.

| Lesson | Cards | Guess | Fill |
|---|---:|---|---|
| `design1` · Corners and edges | 2 | — | — |
| `design2` · Make it buildable | 2 | 1 (wider trace) | — |
| `design3` · Process limits | 2 | 1 (hole on a bend) | — |
| `design4` · Casting and cycles | 2 | — | 1 (repeated) |
| `review-types` · PDR, CDR and friends | 7 | 3 (preliminary review), 5 (trackable task) | 2 (earlier), 4 (before), 6 (needs attention) |
| `review-language` · Shall, should, TBD | 6 | 2 (proposed value), 4 (repeatable test) | 1 (binding), 3 (by measuring it), 5 (still open) |
| `case-load-cell` · Case: the jittery scale | 7 | 3 (apparent mass), 4 (aliasing) | 1 (directly), 5 (together) |
| `case-bracket` · Case: the cracked bracket | 7 | 3 (fatigue below yield), 5 (looser tolerance) | 1 (steady), 4 (centre to edge) |
| `case-logger` · Case: the missing samples | 7 | 2 (buffer fills before the write ends), 3 (mark each loss), 4 (mixed bytes) | 1 (temporarily), 5 (longest) |
| **Total** | **42** | **13** | **13** |

The four older lessons have figures on `design1` card 1 and `design2`, `design3` and `design4` card 0. The cards use short prose around those figures without duplicating the diagrams. The lesson-level review, bracket and logger demos informed the terminology and worked examples.

## Checks

Each checker used the staged layer with mock Firebase in headless Chromium.

- `python tools/check.py cards course design --extra codex/cards/design.js` → `42 reveal cards in 9 lessons checked, 0 with issues`.
- `python tools/check.py course design --extra codex/cards/design.js` → `9 lessons run, 0 with issues`.
- The `RC98` lesson-count check returned `9`. A separate coverage check matched all 42 indices to the live b143 lesson data.
- `tools/check.py demolessons` for the nine lesson IDs returned `[]`.
- Re-derived the numerical examples and all five graded numerical answers in Python. All five answers are within their stored tolerances.
- Reviewed 42 finished cards and 13 Guess responses (option 0) at 375 × 812. All equations and worked rows fit on one line. Captures are in the ignored `codex/shots/design/` directory.

## Content clarifications

- The bolt-hole spacing is a centre-to-edge layout guideline. The final distance depends on the joint and its loads.
- The load-cell example assumes an ideal ADC with a 3.3 V input span and no amplifier. It gives a 10.0 mV full-scale signal and a 0.8057 mV step, or 12.41 code steps. The bridge-converter card describes 24 bits as a converter rating. Usable resolution depends on gain, noise and filtering.
- The bracket card uses the question's given stress concentration factor of 3 for the 120 MPa example. The actual factor depends on geometry and loading. The demo uses a separate geometry-dependent illustration. The static check and the fatigue check use different loading histories.
- The logger example assumes 64 usable slots and an initially empty buffer. A 200 ms stall produces 200 samples at 1 kHz. Backlog and stalls close together need additional capacity.

## Question follow-ups for Seth

| Key | Issue | Suggested edit |
|---|---|---|
| `design1#1` | “0.5 mm from the edge” leaves the reference point unclear, while the answer means centre-to-edge. | State that 0.5 mm is the remaining strip and that the proposed spacing is measured from the hole centre. |
| `review-types#2` | The explanation treats a review with no findings as evidence of a superficial review. The result alone cannot establish that. | Explain that the goal is to surface and address problems while revisions are still easy. |
| `review-types#4` | A request for a cheaper design can itself be a CDR finding. | Use a distractor that does not imply reviewers raised a finding, such as “The review was moved to a later date.” |
| `review-language#2` | The explanation implies a universal effort ranking for verification methods. | Describe the kind of evidence each method yields. Effort depends on the requirement. |
| `review-language#3` | “Survive a 1 m drop” also lacks explicit pass criteria, so there are two defensible choices. | Give the enclosure a measurable post-drop criterion, such as recording a sample on power-up after the specified drop. |
| `case-load-cell#2` | Both the noisy excitation and separate reference matter to the root cause. The prompt could be read as asking about either. | Ask which line identifies the source of the noise fed into the bridge, and explain the reference mismatch in the feedback. |
| `case-bracket#1` | The explanation reduces static strength to average stress and assigns a factor of three to the actual corner without a geometry calculation. | Explain that the static check covered a particular steady load. Repeated stress at the corner calls for a fatigue check. |
| `case-bracket#4` | The quote asks for justification. The keyed answer treats it as a finding that the tolerance is already known to be too tight. | Key “The engineer is asking what function requires that tolerance.” |
| `case-logger#0`, `case-logger#1` | Both answers assume the buffer starts empty. The first also assumes all 64 entries are usable. | State these assumptions in the prompts and keep the current numeric answers. |
| `case-logger#2` | Dropping the oldest reading can be a valid policy if the loss is recorded and accepted by the requirements. | Specify “overwrite the oldest sample without recording a loss.” |
| `case-logger#4` | The daily-loss claim does not follow from 99.9% reliability and the sampling rate. It depends on write frequency, stall durations and buffer occupancy. “Can ever stall” also implies knowledge beyond the specified conditions. | Ask for the longest write stall the design must handle, and explain why the mean alone cannot determine buffer capacity. |
