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
