# Machine learning reveal cards

Staged against b140 (`1684a29`). Converted all 49 cards across 12 lessons. There are 16 Guesses, 16 Fills and 17 cards with neither. The indices are zero-based and include each lesson's plain-English card.

| Lesson ID | Cards | Guess | Fill |
| --- | ---: | --- | --- |
| `ml-learning-1` | 4 | 2 | 1 |
| `ml-learning-2` | 4 | 2 | 1 |
| `ml-learning-3` | 4 | 3 | 1, 2 |
| `ml-learning-4` | 4 | 0, 2 | 1 |
| `ml-nn-1` | 4 | 2 | 0, 3 |
| `ml-nn-2` | 4 | 3 | 1 |
| `ml-nn-3` | 4 | 1 | 0, 3 |
| `ml-nn-4` | 4 | 1, 3 | 2 |
| `ml-overfitting-validation-1` | 4 | 1, 3 | 2 |
| `ml-overfitting-validation-2` | 4 | 2 | 0 |
| `ml-overfitting-validation-3` | 4 | 1, 3 | 2 |
| `ml-overfitting-validation-4` | 5 | 2 | 1, 4 |

## Content notes

- The convolution width formula now rounds down before counting the first position. The receptive-field comparison assumes stride one, adjacent kernel pixels and the same channel count throughout.
- The sigmoid calculation bounds the activation slope factors along one path. The full gradient also depends on the learned weights and the contributions from other paths.
- The rare-defect example uses 2,000 parts so the true and false alarm counts are whole numbers. Precision is 18/(18 + 99), or 15.38%. The threshold card explains when adding flagged parts can lower precision.
- The quantization card gives exact weight storage under its stated format and leaves accuracy to measurement after conversion. The source's generic claim of less than 1% accuracy loss depends on the model and workload.
- Cross-validation, percentage points and sequential holdout percentages are taught on the cards where the existing questions use them. The probability example in the nested-evaluation lesson assumes equally likely, independent candidate results.

## Existing question issues

| Key | Issue | Suggested fix |
| --- | --- | --- |
| `ml-learning-1#3` | A squared error of 100 may or may not dominate the total, depending on the number and sizes of the other errors. | Ask how the contribution compares with that of a single error near 1, or specify the other errors. |
| `ml-learning-2#2` | At the minimum, every learning rate leaves the weight there. | Specify a starting weight other than 3. |
| `ml-learning-3#0`, `ml-learning-3#1` | The error patterns are evidence for overfitting and underfitting, respectively. Data shifts, noisy labels or incomplete optimization can complicate the diagnosis. | State that the splits come from the same use setting and the candidates are adequately trained. Soften the explanation's certainty. |
| `ml-learning-3#4` | For nested polynomial families, the best achievable training error can stay level when degree increases. | Say that optimized training error cannot rise as the model family expands. |
| `ml-learning-4#4` | The explanation implies precision drops whenever both flagged counts rise. | Explain that precision falls when the newly flagged parts have a lower defect share than the original flagged set. |
| `ml-nn-1#2` | A stack of weighted sums with biases is affine. The answer calls it a linear function. | Use “One weighted sum plus a bias” and explain how the biases combine. |
| `ml-nn-1#3` | The explanation discusses tanh, while the answer option is Softplus. | Explain that Softplus can output values above 1. |
| `ml-nn-2#4` | Whether a given rate diverges depends on the curvature and starting weight. | Fix the bowl and start away from its bottom, then ask which rates exceed the stable range. |
| `ml-nn-3#3` | The parameter and receptive-field comparison assumes equal channel counts, stride one and adjacent kernel pixels. | State those assumptions and count weights separately from biases. |

## Existing demo observations

- `ml-learning-2` and `ml-nn-2` label the exact stability boundary as “Converges.” With a nonminimum start, a factor of −1 oscillates at constant distance. Give that boundary its own label.
- `ml-learning-3` can show negative illustrative training error. Degree 15 and noise 5 give about −0.525. Bound the illustrative curve at zero or change its formula.
- `ml-nn-3` can show a negative output width when the kernel exceeds the padded input, for example (N = 8), (k = 11), (p = 0), (s = 1). Show that the kernel cannot fit at those settings.

## Validation

- `cards course ml --extra codex/cards/ml.js` returned “49 reveal cards in 12 lessons checked, 0 with issues.”
- `course ml --extra codex/cards/ml.js` returned “12 lessons run, 0 with issues.”
- Runtime registration confirmed all 49 card indices across the 12 ML lessons at b140. The source also registered 49 distinct lesson/index pairs.
- Visually reviewed 49 finished cards and all 16 Guesses answered with the first option at 375 × 812. The Chromium screenshots are in the ignored `codex/shots/ml/` directory. Both browser checks used mock Firebase.
- Recomputed the worked examples and checked the numerical answers in the existing questions. The question and demo observations above are for the content handoff.
