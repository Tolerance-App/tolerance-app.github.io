# Programming reveal cards

Staged against b140 (main commit `3c3f4bb`). Converted all 65 cards across 16 lessons. There are 19 Guesses, 19 Fills, and 27 cards with neither. Indices are zero-based and include each lesson's opening card.

| Lesson | Cards | Guess indices | Fill indices |
|---|---:|---|---|
| code-python-1 | 4 | 2 | 1 |
| code-python-2 | 4 | 3 | 2 |
| code-python-3 | 4 | 1 | 2 |
| code-python-4 | 4 | 2 | 0 |
| code-matlab-1 | 4 | 2 | 1, 3 |
| code-matlab-2 | 4 | 1 | 0 |
| code-matlab-3 | 4 | 1 | 0, 2 |
| code-matlab-4 | 4 | 1 | 2 |
| code-c-1 | 4 | 1, 3 | 0 |
| code-c-2 | 4 | 2 | 0 |
| code-c-3 | 4 | 2 | 0, 3 |
| code-c-4 | 4 | 2, 3 | 1 |
| code-functions-1 | 4 | 1 | 2 |
| code-functions-2 | 4 | 0 | 2 |
| code-functions-3 | 4 | 2 | 0 |
| code-functions-4 | 5 | 2, 4 | 1 |

## Checks

Headless Chromium through Playwright with mock Firebase. All browser commands loaded `--extra codex/cards/code.js`.

- `cards course code` — `65 reveal cards in 16 lessons checked, 0 with issues`
- `course code` — `16 lessons run, 0 with issues`
- Registry and coverage — 16 lesson entries in `RC98`, with all 65 expected indices present and zero extra indices.
- `demolessons` for all 16 lesson IDs — `[]`
- `cardshot` at 375 × 812 (2×) — inspected all 65 finished cards and all 19 Guesses with option 0 answered.

Worked values were recalculated in Python and are documented alongside their cards.

## Content and rendering notes

- Python floor division rounds negative quotients down. C99 and later truncate integer division toward zero. The C unsigned wrap example now distinguishes arithmetic in `int` from conversion back to the unsigned type.
- The NumPy speed range is illustrative. The MATLAB multiply examples distinguish matrix multiplication from entry-wise operators. The transpose example assumes real entries.
- A 16-bit signed Q15 value has a maximum of `32767/32768`. For Q15 products, the card states the shift rule for nonnegative products and calls out the need to choose rounding for negative products and check that the result fits.
- Used the b138 code block for literal operators, underscores, indentation, and MATLAB backslashes. The checker counts bold markers and braces per string, including inside the code block. Kept both Python power expressions on one short line and used balanced C snippets.

## Existing questions for follow-up

| Question key | Issue | Suggested fix |
|---|---|---|
| `code-python-4#4` | The Python loop time alone cannot establish the equivalent NumPy runtime. | State an assumed 10–100× speedup. Under that assumption, 0.5 s / 100 to 0.5 s / 10 gives 5–50 ms. |
| `code-matlab-3#2` | The correct option implies MATLAB copies the array on every growth step. The rationale already says a copy may occur. | Say preallocation avoids repeated growth and possible reallocation and copying. |
| `code-matlab-4#2` | For a consistent tall system, the least-squares fit can also solve all rows exactly. | Specify an inconsistent, full-column-rank system, or ask what the solve is guaranteed to minimize. |
| `code-c-2#4` | The rationale promises that an out-of-bounds write corrupts neighboring memory without reporting an error. | Explain that valid indices are 0–9 and the out-of-bounds write has undefined behavior. |
| `code-c-3#4` | The binary integer literals need C23 or a compiler extension. | Specify C23 or use the equivalent hexadecimal literals `0xB` and `0x6`. |
| `code-c-4#2` | The shift guidance omits signed rounding and output range. For instance, −1 × −1 produces +1, outside Q15. | Ask about a nonnegative product whose rescaled value fits. For signed products, specify the rounding and overflow handling. |

## Existing demos for follow-up

- `code-matlab-2` says dotted operators require equal sizes. Modern MATLAB also accepts compatible shapes via implicit expansion.
- `code-matlab-3` plots `floor(sin(2*pi*f*x)-t)+1` for the logical mask, which can return −1 or 2. The curve should return exactly 1 when the sample exceeds the threshold and 0 otherwise.
- `code-c-4` labels the exclusive positive bound as the largest representable value. The actual maximum with `f` fraction bits is `32767 × 2^(-f)`, one step below the bound. For `f = 8`, that is 127.99609375 rather than 128.

No open questions for the conversion.
