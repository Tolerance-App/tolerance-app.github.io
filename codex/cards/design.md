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

## Review

Reviewed all 42 cards and 33 questions at `7caf6fc` against the lesson exports and the associated figures and demos. Revised 27 cards. The final set has 12 Guess cards, 9 Fill cards and 21 without an interaction. Staged 31 guarded question edits in `codex/fixes/design.js`, including the maker's follow-ups above. All 33 question keys, positions, types and numeric grading values were preserved.

### Card changes

| Card (zero-based) | Problem and fix |
|---|---|
| `design2#0` | Defined the end mill and explained which process or extra operation can make a sharp corner. |
| `design2#1` | Made the Guess and reveal compare heating power at the same current, length and copper thickness. |
| `design4#0` | Defined casting and shrinkage void, and showed why the thick boss needs feeding or more even walls. |
| `design4#1` | Defined strain before asking learners to link a notch to fatigue. |
| `review-types#0` | Defined a finding before later cards speak about handling one. |
| `review-types#3` | Asked learners to predict the next review's purpose before introducing the PDR and CDR names. |
| `review-types#6` | Removed a Fill that repeated an earlier card and explained what “dinged” means. |
| `review-language#1` | Replaced the vocabulary blank with the obligation “must meet” and then defined “binding.” |
| `review-language#2` | Removed the Guess that described both labels as open before asking whether one was open. |
| `review-language#3` | Replaced “measure the limit” with an instrumented test that measures flow and compares it with the limit. |
| `review-language#4` | Made the Guess's repeatability criterion explicit with a defined task, users, conditions and time limit. |
| `review-language#5` | Removed the Fill that repeated the lesson's TBD definition. |
| `case-load-cell#1` | Explained the sensitivity when it first appears and used the later piece to show that the bridge signal reaches the ADC without gain. |
| `case-load-cell#2` | Stated the ideal ADC's input range and kept the worked steps for the 12.4-step span. |
| `case-load-cell#3` | Asked for drift direction at nonzero load with a fixed reference, using two parallel choices. |
| `case-load-cell#4` | Taught the half-sample-rate limit and used the fold demo's frequencies to show aliasing. |
| `case-load-cell#5` | Qualified the ratiometric fix by reference compatibility and proportional supply changes. |
| `case-bracket#1` | Scoped the static capacity ratio to the load check in the case. |
| `case-bracket#2` | Defined the stress ratio, specified the linear elastic model with a finite radius and identified the worked corner as rounded. |
| `case-bracket#3` | Defined yield stress and fatigue, and explained why a crack can grow below yield and how a fillet helps. |
| `case-bracket#4` | Removed a blank whose answer preceded it and stated the centre-to-edge layout rule directly. |
| `case-logger#1` | Made clear that the buffer keeps accepting samples during a write. |
| `case-logger#2` | Put the answer immediately after the Guess, then showed how long the buffer lasts and how many slots the stall needs. |
| `case-logger#3` | Explained how to make each missing sample locatable by sequence number or time. |
| `case-logger#4` | Clarified that different byte reads can come from different versions of the counter. |
| `case-logger#5` | Connected the required stall duration and back-to-back stalls to the occupancy the buffer has to absorb. |
| `case-logger#6` | Explained that logging overruns should expose the resulting gaps to readers. |

### Question changes

| Key | Problem and fix |
|---|---|
| `design1#0` | Identified the crack origin and explained how each proposed change affects the corner geometry. |
| `design1#1` | Specified the 0.5 mm as the remaining strip and measured the layout guideline from the hole centre. |
| `design2#0` | Explained how the cutter radius governs the pocket corner and addressed the other options. |
| `design2#1` | Held current fixed so a series resistor cannot be defended by assuming a reduction in current. |
| `design3#0` | Focused the question on redirecting the load along the layers and explained why other changes leave that direction unchanged. |
| `design3#1` | Replaced distractors that depended on stray process details and explained bend deformation. |
| `design4#0` | Specified the feeding failure and explained how a shrinkage void differs from the other defects. |
| `design4#1` | Asked which change addresses strain at the given notch and distinguished it from changes to loads or the test. |
| `review-types#0` | Scoped the ordered reviews to the project sequence used in the lesson. |
| `review-types#2` | Explained the purpose of review without treating an absence of findings as evidence of a poor review. |
| `review-types#3` | Distinguished a trackable task from a requirement, waiver or milestone. |
| `review-types#4` | Replaced a distractor that could itself be a CDR finding. |
| `review-language#0` | Scoped the answer to the stated convention and explained all four verbs. |
| `review-language#1` | Distinguished an open proposal from an unchosen value, approval and a waiver. |
| `review-language#2` | Replaced the effort ranking with the evidence each verification method supplies. |
| `review-language#3` | Made the drop requirement observable and stated the board's operating condition so only the usability requirement lacks a pass criterion. |
| `review-language#4` | Explained how an unresolved value differs from a test result, a deletion and a TBR. |
| `case-load-cell#1` | Made the ADC calculation stand alone with its signal, ideal input span and bit depth. |
| `case-load-cell#2` | Asked where USB noise enters the bridge and explained why the separate reference makes it visible. |
| `case-load-cell#3` | Asked which fix addresses all three problems and explained what changing only bit depth, averaging or sampling rate leaves unresolved. |
| `case-load-cell#4` | Limited ratiometric cancellation to changes that scale signal and reference together. |
| `case-bracket#0` | Stated the rounded geometry and linear elastic assumption for the keyed peak-stress calculation. |
| `case-bracket#1` | Distinguished a static check from fatigue without assigning an unmeasured stress factor to the real corner. |
| `case-bracket#2` | Asked about the shape at the crack site and gave the mounting hole the same dimensions as the case. |
| `case-bracket#3` | Explained the engineering terms used in the distractors. |
| `case-bracket#4` | Keyed the request to justify the tolerance and left the decision to loosen it to the design check. |
| `case-logger#0` | Specified an empty buffer and 64 usable slots. |
| `case-logger#1` | Specified an empty buffer from which no samples can leave during the stall. |
| `case-logger#2` | Targeted an overwrite that records no loss so the question does not reject every overwrite policy. |
| `case-logger#3` | Stated that the counter is read one byte at a time and that the interrupt can run during the read. |
| `case-logger#4` | Replaced the unsupported daily-loss calculation with the stall duration and backlog that determine buffer sizing. |

### Verification

- On b143 and a detached b158 test checkout, with both staged layers and mock Firebase in headless Chromium, `cards course design` reported `42 reveal cards in 9 lessons checked, 0 with issues` and `course design` reported `9 lessons run, 0 with issues`. `demolessons` returned `[]` on both builds.
- Both builds returned 9 staged lessons with all 42 card indices. All 31 `qfix` guards reported `ok`. The 33 questions kept their original keys, types and numeric grading values, and the spot answers agreed with the corresponding practice options.
- Inspected 66 captures at 375 × 812, including all 42 finished cards and both feedback states for each of the 12 Guesses. Equations and worked steps stayed on one line. Captures are in the ignored `codex/shots/design-review/` directory.
- Python reproduced all five graded results within tolerance. The load-cell results are 10.0 mV and 12.41 steps, the bracket result is 120 MPa and the logger results are 64.0 ms and 200 samples. Python also confirmed the 0.8057 mV ADC step, the 16-bit comparison of 198.6 steps, the 7.00 kHz fold, the bracket's 9.00 mm guideline and 1.75 mm remaining strip, and the 136-slot shortfall for the worked stall with an empty 64-slot buffer.

### Open items

- The four introductory lessons each use their two graded questions for two different objectives. The review preserved those slots. Two graded checks per objective would require adding questions.
- The bracket demo's illustrative model gives a default factor of 8.30 and a peak alternating stress of 332 MPa at its default geometry and load. Its “above: expect cracking” label sounds categorical. The threshold is a comparison with the demo's illustrative fatigue strength at a stated life. This label is in the live demo layer outside `codex/`.
