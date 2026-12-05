# Computer science reveal cards

Based on build b160 (`181ec0f`). The staged file adds 28 reveal cards across 10 lessons. The b98 reveal for
`cs-data-structures-3` card 1 supplies the 29th. Across the course there are 9 Guesses, 8 Fills and 12 cards with neither.

## Coverage

Indices are zero-based.

| Lesson | Staged cards | Guess | Fill |
|---|---|---|---|
| `cs1` · Growth rates | 0–1 | 1 | 0 · constant |
| `cs2` · Bits and overflow | 0–2 | 1 | 2 · wraps around |
| `cs-data-structures-1` · Arrays and linked nodes | 0–2 | 2 | — |
| `cs-data-structures-2` · Stacks and queues | 0–2 | 0 | — |
| `cs-data-structures-3` · Hash collisions and growth | 0, 2 | — | 0 · the same, 2 · constant |
| `cs-data-structures-4` · Ordered structure tradeoffs | 0–2 | 0 | 2 · shifting |
| `cs-networking-1` · Packets and network layers | 0–2 | 2 | 0 · between networks |
| `cs-networking-2` · Transmission and propagation | 0–2 | 0 | — |
| `cs-networking-3` · Windows and throughput limits | 0–2 | 2 | 0 · wait |
| `cs-networking-4` · Retries and duplicate operations | 0–2 | 0 | 2 · again |

## Checks

Ran the repository checker in headless Chromium with mock Firebase, loading `codex/cards/cs.js` through `--extra`.

- `cards course cs` → `29 reveal cards in 10 lessons checked, 0 with issues`
- `course cs` → `10 lessons run, 0 with issues` across 37 questions
- Registry lesson count → `10`. All 29 card indices are covered. The staged file has 28 unique calls.
- `demolessons` for all 10 lesson IDs → `[]`
- `node --check codex/cards/cs.js` and `git diff --check` passed.

Reviewed 29 finished-card screenshots and 9 answered-Guess screenshots at 375 × 812, captured at 2×. Both worked
examples fit on single-line step rows. Shortened text on six cards with existing figures to clear the Continue bar.
Re-derived the numeric examples and question answers in Python.

## Content and figure notes

- `cs2` card 2 scopes wraparound to an unsigned register that keeps the low bits. The original wording treated wraparound as a general property of overflow.
- `cs-data-structures-3` card 2 distinguishes recomputing every bucket index from moving every entry to a different bucket. In the existing figure, key 21 stays in bucket 5.
- `cs-networking-2` card 1 has a legacy SVG label clipped at the right edge in both b160 and the staged version. The figure caption gives the complete last-bit arrival relation.

## Question notes for Seth

- `cs-data-structures-4#3` asks for total Big-O work. Some distractors are valid looser upper bounds, and `k = 1` needs separate treatment because `log 1 = 0`. Specify `2 ≤ k ≤ n` and ask for the tightest listed bound in terms of both `n` and `k`.
- `cs-networking-4#1` assumes created jobs survive the crash even when their completion keys have yet to be recorded. State that assumption in the prompt to make the answer of four jobs unambiguous.
