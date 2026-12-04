# Digital hardware reveal cards

Converted all 58 cards across nine lessons, including the opening and workplace cards. The staged layer is [dig.js](dig.js), based on build `b140` at `1684a29`. The interaction indices below start at zero.

| Lesson | Cards | Guess indices | Fill indices |
|---|---:|---|---|
| `adc-what` · What an ADC does | 6 | 2, 4 | 1, 5 |
| `adc-quantization` · Quantization noise | 6 | 1, 4 | 2, 5 |
| `adc-sampling` · Aliasing and Nyquist | 6 | 3, 4 | 1, 5 |
| `adc-architectures` · SAR, sigma-delta, flash | 6 | 1, 4 | 2, 3 |
| `adc-enob` · ENOB and real resolution | 7 | 3, 5 | 1, 4 |
| `adc-driving` · Driving a SAR input | 7 | 2, 4 | 1, 6 |
| `logic-fpga-flow` · From code to bitstream | 7 | 2, 5 | 1, 3 |
| `logic-timing` · Setup, hold and slack | 6 | 3, 4 | 1, 5 |
| `logic-cdc` · Crossing clock domains | 7 | 2, 4, 5 | 1, 3, 6 |
| **Total** | **58** | **19** | **19** |

Twenty cards have no interaction.

## Checks

- `cards course dig` → `58 reveal cards in 9 lessons checked, 0 with issues`.
- `course dig` → `9 lessons run, 0 with issues`.
- The requested RC98 lesson count returned `9`. The per-index coverage check found 58 registered cards out of 58, with no missing indices.
- `demolessons` for the nine lesson IDs returned `[]`.
- The checks used `tools/check.py` with `--extra codex/cards/dig.js`, mock Firebase and headless Chromium. The reveal checks ran at 375 × 812 and exercised every Guess option.
- Visually reviewed 58 finished cards and 19 answered Guesses from 2× captures at 375 × 812. Shortened chain labels and Guess options that wrapped awkwardly, then recaptured the affected states. Worked steps fit on one line.

## Engineering review

The card comments record the derivations. An independent content check reproduced the numerical results. The card copy uses uniform ADC steps and accounts for thresholds and clipping, distinguishes the ideal full-scale sine estimate from measured ENOB, and makes the SAR settling estimate a full-scale, first-order bound. The alias example uses zero-phase cosines. The FPGA timing cards distinguish next-edge setup from same-edge hold. The CDC cards distinguish an individual level transfer from a word or stream crossing.

## Question notes for Seth

| Question key | Problem and suggested fix |
|---|---|
| `adc-what#3` | Voltages less than one LSB apart can straddle a code boundary. Ask for the term for a nominal code-bin width of about 1 mV. |
| `adc-what#4` | The top output code covers the last in-range bin and can persist above full scale. Say “near the top of the range or above it” and assume an otherwise functioning converter. |
| `adc-quantization#4` | Quieter circuitry can still trim total noise if quantization dominates. Say it would have little effect on the floor and mention a smaller LSB or oversampling with sufficiently uncorrelated errors. |
| `adc-sampling#3` | A gain stage and analog anti-alias filter can be ordered either way or integrated. Specify that the example amplifies before filtering, or test the requirement that analog filtering precede sampling. |
| `adc-architectures#1` | The explanation's 18–20-bit SAR ceiling is outdated. Keep the precision sigma-delta choice for a low-rate balance and distinguish nominal resolution from measured noise. |
| `adc-architectures#3` | The sample-rate ranges of real ADC families overlap. Ask for the order of the conventional implementations described in the lesson, or give representative parts to rank. |
| `adc-enob#1` | The peak-to-peak ratio depends on the convention. Give the common Gaussian assumption of about 6.6 times RMS in the prompt. |
| `adc-driving#4` | The distractor about drawing power from the reference is defensible because the bit trials draw charge. Replace it with an unrelated mechanism such as clipping at the input driver. |
| `logic-fpga-flow#0` | “Prove the logic” overstates what the simulation does. Say that simulation exercises test cases and helps find functional bugs before implementation. |
| `logic-fpga-flow#4` | Failing timing closure can mean a hold violation, a setup violation or an incomplete check. Specify that the timing report shows paths missing setup at the target clock. |
| `logic-timing#2` | Adding data delay can fix hold while reducing setup margin. Add a reminder to recheck setup. |
| `logic-timing#4` | Worst negative slack can refer to hold. Specify worst **setup** slack before interpreting the path as late or as limiting the clock rate. |
| `logic-cdc#3` | An exponential relationship can happen to double or quadruple for a particular time increment. Ask how mean time between failures depends on settling time at fixed clock and toggle rates. |

No open card-content questions.
