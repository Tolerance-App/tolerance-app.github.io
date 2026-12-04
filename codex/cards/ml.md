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

## Review

Reviewed all 49 cards, 57 questions and 12 demos from `acbbf85`. I re-derived the numerical examples, answer tolerances and demo values in Python. I checked the order of definitions, Guess options and feedback, Fill reveals, formula assumptions, and fit at phone width. The course has 16 Guesses, 16 Fills and 17 cards without an interaction.

### Card changes

Card indices in this list are zero-based.

| Card | Change |
| --- | --- |
| `ml-learning-1#0` | Define the model, feature and target in plain language. State when weights and bias are fixed. |
| `ml-learning-1#1` | Name mean squared error after the Fill and identify the least-squares objective. |
| `ml-learning-1#2` | Ask for a ratio and explain the hundredfold effect on an individual contribution at fixed sample count. |
| `ml-learning-2#0` | State the differentiable-loss assumption and explain the update arrow. |
| `ml-learning-2#1` | Explain that a plateau can give small steps away from the minimum. |
| `ml-learning-2#2` | Fix the loss and rate for the Guess, define signed distance and explain the three cases for the size of the step factor. |
| `ml-learning-2#3` | State the starting weight and fixed rate in math and label the slope used in the two steps. |
| `ml-learning-3#0` | Define overfitting as learning accidental details and frame the error gap as evidence. |
| `ml-learning-3#1` | Define folds and rotation, and show how averaged held-out error resolves the Fill. |
| `ml-learning-3#2` | Define high bias, regularization and polynomial degree, and explain why a higher degree can tie the smaller family’s best training error. |
| `ml-learning-3#3` | Define preprocessing and centering before asking which rows supply the mean. |
| `ml-learning-4#0` | Explain how to count both types of correct prediction in accuracy. |
| `ml-learning-4#2` | Hold the model scores fixed. Answer the Guess directly and explain both directions precision can move. |
| `ml-learning-4#3` | Define false-alarm rate using the good parts as the denominator. |
| `ml-nn-1#0` | Describe the dot product in terms of matching inputs and weights and identify the chosen activation. |
| `ml-nn-1#1` | Expand ReLU, define the exponential notation and teach what the linear activation and Softplus do. |
| `ml-nn-1#2` | Define the decision boundary, put one cutoff in the Guess setup and explain how a nonlinear activation can add a bend. |
| `ml-nn-2#0` | Define the gradient as the collection of loss slopes before teaching backpropagation. |
| `ml-nn-2#1` | Derive the quadratic demo's step factor and explain how to recognize divergence. |
| `ml-nn-2#2` | Define sigmoid and ReLU and make the ten-factor bound apply explicitly to activation slopes on one path. |
| `ml-nn-2#3` | Describe how mini-batch gradient estimates vary between updates. |
| `ml-nn-3#0` | Connect the per-filter parameter formula to the full layer count and explain the filter's output channel. |
| `ml-nn-3#1` | Define padding and stride before the output-width Guess. |
| `ml-nn-3#3` | State what is fixed and show receptive-field growth and the comparison of weight counts. |
| `ml-nn-4#0` | Explain the storage formats and the packing assumption for int4. |
| `ml-nn-4#1` | Scope the size result to stored weights and explain calibration with representative inputs. |
| `ml-nn-4#2` | Use a short relation Fill and state what counts as a MAC in the formula. |
| `ml-nn-4#3` | Explain when pruning can save storage or computation and what to measure for either compression method. |
| `ml-overfitting-validation-2#0` | Remove the repeated Fill answer from the opening piece and reveal the shared examples and metric afterward. |
| `ml-overfitting-validation-2#1` | State the conditions for pooling and for a defined pooled rate. |
| `ml-overfitting-validation-4#2` | Define cross-validation before explaining the inner and outer splits. |
| `ml-overfitting-validation-4#3` | Explain how shared data or model structure can invalidate the independence assumption. |

### Question fixes

Staged 38 guarded `qfix` edits in `codex/fixes/ml.js`. Each entry is annotated with the issue it addresses. The fixes cover per-example squared-error contributions, quadratic convergence, comparable validation splits, metric denominators and threshold effects, affine layers, single-path gradient bounds, convolution assumptions and counts, deployment storage, and leakage. The runtime check confirmed that all 57 questions retained their lesson, index and type.

A few objectives still have just one dedicated question at the current positions, including mini-batch update cost (`ml-nn-2#3`), convolution MAC counts (`ml-nn-4#2`) and the independent-candidate probability calculation (`ml-overfitting-validation-4#0`).

### Demo handoff

- `ml-learning-2` and `ml-nn-2` flag the stability boundary as “Converges.” With a nonminimum start, a factor of −1 oscillates at constant distance. The NN demo's “Largest stable η” readout is the boundary `1/a`, where this oscillation occurs. At the exact minimum, all rates leave the weight stationary in the one-weight demo.
- `ml-learning-3` can plot a negative training error. Degree 15 and noise 5 give approximately −0.5253 on the illustrative curve.
- `ml-nn-3` can display a negative output width when no kernel position is legal. With input width 8, kernel width 11, zero padding and stride 1, the raw formula gives −2. The demo needs an explicit no-fit state.

### Review validation

- Ran `python tools/check.py cards course ml --extra codex/cards/ml.js,codex/fixes/ml.js` against b140, b142 and b143. Each returned “49 reveal cards in 12 lessons checked, 0 with issues.”
- Ran `python tools/check.py course ml --extra codex/cards/ml.js,codex/fixes/ml.js` against all three builds. Each returned “12 lessons run, 0 with issues.”
- Verified exact registration of every card index in all 12 lessons and all 38 question guards on all three builds.
- Inspected 49 finished cards and 16 answered Guesses at 375 × 812 on b142. The screenshots are in the ignored `codex/shots/ml-review/` directory. All browser checks used headless Chromium and mock Firebase.
