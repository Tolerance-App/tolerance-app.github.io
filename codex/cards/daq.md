# Measurement and data reveal cards

Staged against b142 (`6cfe742`). The course has six lessons and 39 cards. All card indices run from zero, including the intro card.

| Lesson | Cards | Guess indices | Fill indices and phrases |
|---|---:|---|---|
| `daq-chain` · The measurement chain | 6 | 1, 2 | 0 “in order”, 3 “at regular intervals” |
| `data-sample-rate` · Choosing a sample rate | 7 | 2, 5 | 1 “more than twice”, 4 “shared” |
| `cond-amplify` · Gain and range | 6 | 1, 3 | 0 “fit”, 4 “shared by both” |
| `cond-bridge` · Bridges and strain gauges | 7 | 0, 5 | 1 “in proportion”, 3 “cancel” |
| `cond-grounding` · Ground loops and hum | 7 | 2, 3 | 1 “grows”, 4 “more evenly” |
| `cond-4-20` · The 4–20 mA loop | 6 | 2, 3 | 1 “in proportion”, 5 “also powers” |
| **Total** | **39** | **12** | **12** |

The other 15 cards reveal in pieces without a Guess or Fill.

## Checks

Ran the original checker with `--extra codex/cards/daq.js` in headless Chromium with mock Firebase.

- `cards course daq` — **39 reveal cards in 6 lessons checked, 0 with issues**.
- `course daq` — **6 lessons run, 0 with issues**.
- `eval` coverage — **6** DAQ lesson IDs in `RC98`. Verified all 39 indices individually and confirmed that the serialized source cards and all 31 questions matched b142.
- `demolessons` for all six IDs — `[]` (no issues reported).
- Reviewed all 39 finished cards and the 12 Guess feedback states captured with `cardshot … end` and `cardshot … g0` at 375 × 812. The reveal-card checker also exercised the other answer option on every Guess.
- Recalculated the worked values in Python. The per-card comments record the arithmetic and the assumptions.

## Content decisions

- Sampling distinguishes the aliasing threshold for a band that starts at zero frequency from the roughly ten-samples-per-cycle guideline for plotting the sample points directly. Simultaneous capture can use separate converters or separate sample-and-hold circuits.
- The common-mode rejection card uses an inline formula for the decibel conversion so the calculation and both value rows fit together.
- The bridge cards specify small strain, matching gauges and additive wiring for the quarter/half/full comparison. They distinguish the bridge's zero-strain balance from thermal compensation with matched gauges.
- The grounding cards explain common-mode rejection within the input range, signal isolation and one-end shield bonding for the low-frequency case. The loop cards cover voltage headroom and make the low-current fault indication conditional on transmitter configuration.
- The pressure example uses SI units. The question's 10 bar range is 1.00 MPa, and 7.50 bar is 0.750 MPa.

## Existing questions with suggested fixes

| Key | Problem and suggested fix |
|---|---|
| `daq-chain#2` | “A handful of ADC codes” depends on converter resolution. At 4.10 mV across a 3.3 V input, the signal spans about 0.124% of full scale. Give the percentage in the feedback or specify the ADC bit depth. |
| `daq-chain#3` | The bandwidth explanation states the Nyquist limit as a blanket rule. Qualify it for frequencies measured from zero and distinguish the usable band from the sampling rate. |
| `data-sample-rate#1` | Whether 210 Hz clears Nyquist depends on the highest frequency present. Specify a 100 Hz tone or a signal band-limited to 100 Hz, and say the learner is plotting sample points directly. |
| `cond-amplify#4` | “Gets them back” can imply that more gain recovers resolution already lost. Say that suitable analog gain before conversion lets new readings use more ADC codes. |
| `cond-bridge#2` | The fourfold result depends on the gauge arrangement. Specify matched gauges at equal strain magnitudes, wired to add, with the same excitation and small strain. |
| `cond-bridge#3` | “Millivolts of pure signal” implies a balanced bridge removes noise and drift. Say it removes the nominal baseline and amplification may still be needed. |
| `cond-grounding#1` | The cable drop is 100 mV. For that entire drop to be the measurement error, the loaded path needs to be in the single-ended signal return. State that condition or ask for the drop across the shield. |
| `cond-grounding#4` | The feedback promises complete rejection. Say that a differential input suppresses common-mode hum within its input range, and signal isolation can interrupt the loop. |
| `cond-4-20#3` | Accuracy over a long cable depends on current regulation and sufficient supply voltage. Include both in the correct option. |
| `cond-4-20#5` | Fault thresholds depend on transmitter configuration. State that the loop is working and the transmitter is configured for a NAMUR NE 43 low-fault indication at or below 3.6 mA. |

The existing measurement-chain demo (`ochain`) can display a code of `2^N` at full scale. The maximum unsigned integer code is `2^N − 1`. If that demo's code readout is updated, use an integer quantizer and clamp at the maximum code.

## Open questions for Seth

None.
