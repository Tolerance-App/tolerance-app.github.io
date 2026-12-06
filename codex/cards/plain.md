# Engineer, translated reveal cards

Converted all 14 cards from b162 (da464cf), including the opening and workplace-phrases cards in both lessons. Each lesson has entries at indices 0–6.

| Lesson | Cards | Guess | Fill | No interaction |
| --- | ---: | --- | --- | --- |
| Who does what (`translated-jobs`) | 7 | 2 (who checks power on the board), 4 (what teams agree at an interface) | 3 (inside), 6 (until) | 0, 1, 5 |
| Dinner-table decoder (`translated-words`) | 7 | 3 (reference for percent margin), 5 (evidence of a root cause) | 1 (within), 2 (either side) | 0, 4, 6 |

## Content notes

- The jobs lesson uses examples of who leads or coordinates work. Actual responsibilities can overlap. The test card describes evidence against requirements, and the bring-up card includes the checks that follow first power-on.
- The tolerance example uses equal upper and lower allowances. The 10.00 mm target and ±0.10 mm allowance match the initial settings of the existing spec demo. The worked margin example uses required power as its basis. The arithmetic is recorded above each card.
- The revision card scopes A, B and C to a team that starts at A. Revisions can also use numbers and can introduce features or other changes.

## Checks

Ran the project checker with `--extra codex/cards/plain.js` in headless Chromium through the Cloud workspace's checker wrapper, using mock Firebase.

| Check | Result |
| --- | --- |
| `cards course plain` | `14 reveal cards in 2 lessons checked, 0 with issues` |
| `course plain` | `2 lessons run, 0 with issues` |
| `eval` coverage | `b162`, 2 registered lessons, all 7 indices present in both `RC98` and `LS` for each lesson |
| `demolessons translated-jobs translated-words` | `[]` for `ojobs` and `ospec` |
| `cardshot` | Inspected all 14 finished cards and 4 answered Guess states at 375 × 812. Shortened the workplace-phrases card and checked its new screenshot. |

## Existing questions to revisit

Reviewed all 10 questions. Suggested wording changes for the review pass follow.

| Question key | Problem and suggested fix |
| --- | --- |
| `translated-jobs#0` | “The proof that it all works” overstates what testing establishes. Use “Evidence that the product meets its requirements.” |
| `translated-jobs#2` | The answer stops at first power-on, and the explanation says bring-up rarely goes smoothly. Describe powering a new board and checking its functions step by step. |
| `translated-words#0` | “A numbered version” misses lettered revisions. Use “A lettered or numbered version of a design.” |
| `translated-words#3` | Percent margin needs a reference value. Specify required power as the basis, so 20% margin means available power is 1.20 times required power. |
| `translated-words#4` | A second revision need not be called B. State that this team labels its first version rev A and advances one letter each revision. |

## Review

Reviewed all 14 cards and 10 questions against the b162 export and the two demo definitions. Inspected the 14 supplied finished cards and all 4 supplied answered Guesses at 375 × 812. The worked step stayed on one line in the supplied image. The jobs phrases card ended close to Continue, so the revised text is shorter. Checked Guess timing and feedback, Fill reveal order, definitions, assumptions, and question coverage.

Python rechecked the tolerance example against `ospec`. In SI, 0.01000 m ± 0.00010 m gives inclusive limits of 0.00990 m and 0.01010 m. The 0.01008 m part sits 0.00002 m below the upper limit, and the 0.01012 m part exceeds it by 0.00002 m. The demo labels equality “right on the limit.” In the power example, 12.0 W − 10.0 W = 2.0 W. The spare power is 2.0/10.0 = 0.200 (20.0% of demand) or 2.0/12.0 = 0.1667 (16.7% of capacity). At 20% margin on demand, capacity is 1.20 times demand. The revision example gives A, B, C as first, second, third under the stated consecutive lettering scheme. The drone roles in `ojobs` agree with the shared mechanical and electrical examples and use the broader label “Software” for flight code.

| Card index | Problem and fix |
| --- | --- |
| `translated-jobs/2` | The worked scenario used voltage without explaining it. Use a board-power check the learner can follow and explain what signals carry. |
| `translated-jobs/4` | The interface definition conflated the connection and the agreement. Explain where and how the boards interact, and shorten the Guess options to the two placement decisions. |
| `translated-jobs/5` | Bring-up sounded as if it starts at power-on. Define it as getting a new board working, including first power-on and stepwise checks. |
| `translated-jobs/6` | The vendor phrase implied a shipment and the card was close to the footer. Cover any supplier dependency and shorten the examples. |
| `translated-words/1` | The post-Fill piece gave only the out-of-spec case. Show how a width within or outside the limits maps to each phrase. |
| `translated-words/2` | “Up and down” gave away the Fill in the same piece. Hide “above and below,” then explain ± in the worked example. |
| `translated-words/3` | The unit symbol was unexplained and the reference step was implicit. Introduce watts, state the division explicitly, and show 16.7% in the feedback for using capacity. |
| `translated-words/4` | Starting at A alone does not establish B as second. State the consecutive lettering convention. |
| `translated-words/5` | The Guess setup already stated the restart option, and the reveal blurred the immediate fault and root cause. Use parallel power observations and name the missing latch as the underlying cause. |

| Question key | Problem and fix in `codex/fixes/plain.js` |
| --- | --- |
| `translated-jobs#0` | “Own” implied exclusive duties and testing was described as proof. Ask about typical work and match test engineering to evidence from checks against requirements. |
| `translated-jobs#1` | The role was framed as ownership and the feedback covered only IT. Scope the question to a product with multiple teams and explain all three alternatives. |
| `translated-jobs#2` | The answer ended at first power-on and the feedback generalized about difficulty. Include the stepwise checks and explain the three alternate activities. |
| `translated-jobs#3` | The answer implied a supplier shipment. Define the phrase as waiting for something from a supplier and distinguish it from exclusion, a visit, or a price change. |
| `translated-jobs#4` | The feedback skipped design review. Explain first power-on and distinguish it from all three activities. |
| `translated-words#0` | Spec was limited to function, tolerance had a vague reference, and revisions were only numbered. Match each to the written requirements, target, or design version as appropriate. |
| `translated-words#1` | The feedback limited out-of-spec findings to a measured value. Explain the written product requirement and identify what each distractor describes. |
| `translated-words#2` | The feedback omitted restarting the investigation. Distinguish an identified cause from assigning responsibility, using a workaround, or resuming the search. |
| `translated-words#3` | The margin had no stated basis. Define required power as the reference and use distractors that test capacity, shortfall, and power use. |
| `translated-words#4` | B was assumed for every second revision and the feedback omitted two labels. State this team's A-first sequence and distinguish rev, spec, lot, and tier. |

**Local checks**

- `node --check` passed for both staged JS files. `git diff --check` passed.
- `14/14 cards registered across 2 lessons, with 4 Guesses, 4 Fills, and a 20-character worked step`
- `10/10 guards applied to b162 export questions in place, with all question types and positions preserved`

Claude has the browser checks, refreshed screenshots, commit, and push. Load both staged files with `--extra codex/cards/plain.js,codex/fixes/plain.js` for `cards course plain`, `course plain`, coverage and `FIX32` evals, and screenshots of the revised cards and their answered Guesses. The supplied screenshots predate these edits, so revised phone fit is pending.

Several objectives, including tolerance and root cause, appear only once in scored questions. A second scored form for those objectives would require new question positions.
