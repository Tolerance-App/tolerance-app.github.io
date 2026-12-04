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

## Review

Reviewed all 65 cards and 76 question positions in `b425530` against the Programming export and demo definitions. The b140, b141 and b142 exports agree for all 16 lessons. Re-derived the worked values and all 30 fill answers in Python, including checks for both sign conventions in integer division, MATLAB array shapes and Q15 storage limits. Read the remaining answers and distractors, checked the order of each Guess and Fill, and inspected all 65 finished cards and all 19 answered Guesses at 375 × 812.

### Card changes

- `code-python-1` card 0 defines the numeric types before the `type(F)` example.
- `code-python-1` card 1 explains how powers bind relative to multiplication and addition.
- `code-python-1` card 2 explains floor division and the nonnegative remainder when the divisor is positive.
- `code-python-2` card 0 introduces `len`, which the slice question uses.
- `code-python-2` card 2 scopes the slice rule to the nonnegative bounds in the example.
- `code-python-2` card 3 explains `+=` for the loop-order question.
- `code-python-3` card 0 introduces normal force, area and output units before the stress calculation.
- `code-python-3` card 1 introduces `xs` before the Guess and says what `append` adds.
- `code-python-4` card 0 distinguishes relative tolerance from a fixed absolute tolerance.
- `code-python-4` card 1 identifies NumPy and teaches pairwise division, multiplication across entries and `.sum()`.
- `code-python-4` card 3 defines axes through rows and columns and states the broadcasting compatibility rule.
- `code-matlab-1` card 0 defines scalar, scopes the colon rule to a positive step and teaches `zeros(rows, cols)`.
- `code-matlab-1` card 3 explains why the number of gaps is one less than the sample count.
- `code-matlab-2` card 0 spells out the three dotted operators.
- `code-matlab-2` card 1 puts the matching-dimensions rule after the Guess and scopes it to nonscalar operands.
- `code-matlab-2` card 3 explains how the row and column products produce a scalar or an outer product.
- `code-matlab-3` card 0 introduces vectorization and lets the `sin` example illustrate the Fill.
- `code-matlab-3` card 1 shows the positions from `find(mask)` after the Guess so they can be compared with the selected values.
- `code-matlab-3` card 2 introduces the result count before `zeros` and explains the storage and copying costs.
- `code-matlab-4` card 0 defines the linear-system symbols before use and identifies `inv(A)` as the inverse.
- `code-matlab-4` card 1 states column independence, defines residuals and explains when the fit is exact.
- `code-matlab-4` card 2 defines slope and intercept, explains `(:)` and makes the column-to-coefficient Fill read naturally.
- `code-matlab-4` card 3 defines double precision and describes sensitivity as possible error amplification.
- `code-c-1` card 0 defines bits and signedness and puts the ADC count after the Fill.
- `code-c-1` card 1 explains truncation and ties the remainder's sign to the number being divided.
- `code-c-1` card 3 shows what a cast looks like and explains `float` and `double` before the Guess.
- `code-c-2` card 1 makes the zero-based meaning of `a[3]` explicit.
- `code-c-2` card 2 defines undefined behavior while keeping the last valid index after the Guess.
- `code-c-2` card 3 defines an argument and explains how C copies it into a parameter.
- `code-c-3` card 0 defines the mask and explains the unsigned shift before showing `1u << 5`.
- `code-c-3` card 1 identifies the register and bit index, explains OR, AND, XOR and the inverted mask, and limits the example to an ordinary read/write register.
- `code-c-3` card 2 explains that OR sets the selected bit and preserves all the others.
- `code-c-3` card 3 connects the hex digits to groups of bits and shows what `F` means.
- `code-c-4` card 0 introduces how the fraction-bit count determines the scale.
- `code-c-4` card 1 defines the formula inputs and limits the encoding example to exact, in-range values.
- `code-c-4` card 2 explains shift rounding for a nonnegative product and translates the stored answer back to 0.25.
- `code-c-4` card 3 states both endpoints of the signed Q8.8 range with the positive bound excluded.
- `code-functions-1` card 2 makes the Fill describe a possible use of a returned value and keeps the chain on one row.
- `code-functions-2` card 0 puts the explanation of the evaluation order after the Guess.
- `code-functions-2` card 2 distinguishes the parameter from the argument left out of the call.
- `code-functions-3` card 0 describes a Python reference without requiring C pointer terminology.
- `code-functions-3` card 1 states what `append` does before tracing the mutation.
- `code-functions-4` card 0 defines scope and lambda before the example and keeps the underscored name in the code block where it renders literally.
- `code-functions-4` card 1 puts the loop in an enclosing function so the example demonstrates a closure.
- `code-functions-4` card 2 identifies the default expression unambiguously and explains why the saved integer cannot change in place.
- `code-functions-4` card 3 shows how the two lists of callbacks are called and summed after the loop.

### Question changes

- `code-python-1#0` scopes the `/` explanation to the given integer inputs.
- `code-python-2#2` supplies `v` so the question works independently.
- `code-python-3#3` restates the default-list bug in the prompt.
- `code-python-4#1` asks about finite floats and approximate equality.
- `code-python-4#4` supplies the speedup needed to derive 5–50 ms.
- `code-matlab-2#0` explains why all three matrix operations fail here.
- `code-matlab-3#2` explains that preallocation prevents growth and possible copies.
- `code-matlab-4#2` specifies an inconsistent system with independent columns so an exact solve is excluded.
- `code-matlab-4#4` ranks potential error amplification without predicting the actual solve error.
- `code-c-1#1` explains that the addition occurs in `int` and the wrap happens on conversion.
- `code-c-2#2` specifies 8-bit bytes and asks for `a[3]` explicitly.
- `code-c-2#4` identifies the out-of-bounds write as undefined behavior.
- `code-c-3#2` gives the read/write assumption and explains what each distractor does to the bits.
- `code-c-3#4` uses equivalent hexadecimal literals supported before C23.
- `code-c-4#2` states the nonnegative and in-range conditions for the right shift.
- `code-c-4#3` asks about a chip without an FPU and describes the possible speed benefit.

### Checks after fixes

Used the repository checker with both staged files and mock Firebase, in headless system Chromium. The b140 branch and the isolated copies of b141 and b142 returned these results.

- `cards course code` — `65 reveal cards in 16 lessons checked, 0 with issues`
- `course code` — `16 lessons run, 0 with issues`

The b141 and b142 builds showed 16 registry entries, 65 covered indices with zero missing or extra, all 76 question positions, and 16 `ok` question fixes. `demolessons` across the 16 lessons returned `[]`. The 84 screenshots on b141 showed all worked steps and code lines on a single line.

Some objectives have limited graded practice. MATLAB display suppression with a semicolon has a card Guess but no graded question. Python float comparisons are assessed with two multiple-choice questions. This review preserved the existing question positions.

### Existing demo follow-up

These fixes need changes to the app's demo data. They are recorded here for the shipping pass.

- `code-python-2` shows a clamped range count correctly in the plot, but the hint omits the clamp. For start 10, stop 0 and step 1, the formula in the hint gives −10 while the actual count is 0. Use `max(0, ceil((b − a) / s))` for the positive steps on the sliders.
- `code-matlab-2` describes equal sizes as required for dotted operators. Modern MATLAB accepts compatible sizes through implicit expansion.
- `code-matlab-3` plots `floor(sample − threshold) + 1`. It gives 1 at equality and can leave the 0–1 range. Plot 1 exactly when the sample exceeds the threshold and 0 otherwise.
- `code-c-4` labels the exclusive positive bound as the largest representable value. With `f` fraction bits the maximum is `32767 × 2^(−f)`, or 127.99609375 at the default of eight fraction bits.
