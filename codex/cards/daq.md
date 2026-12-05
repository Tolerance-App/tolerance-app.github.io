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

## Review

Reviewed all 39 cards, 12 Guesses, 12 Fills, and 31 questions. Recalculated the worked values and question answers in Python, checked the demo values against their implementations, and followed each lesson in order to find terms or Guess answers that appeared too early. Indices below are zero-based.

### Card changes

| Card | Review fix |
|---|---|
| `daq-chain#c0` | Made the Fill test whether conditioning comes before conversion. The chain then shows the order. |
| `daq-chain#c1` | Defined a transducer broadly enough to include resistance changes and explained the current needed for a voltage reading. |
| `daq-chain#c2` | Defined ADC and gain where first used. The Guess now reveals amplification before the worked example, where a gain of 600 maps 4.10 mV to 2.46 V within the stated input range. |
| `daq-chain#c3` | Connected fixed sample rate to equal time between readings and explained scale factor and offset in plain language. |
| `daq-chain#c4` | Distinguished usable bandwidth from the theoretical 500 Hz limit at 1 kHz. |
| `daq-chain#c5` | Explained that a pinned reading hides how far the signal exceeded the limit. |
| `data-sample-rate#c0` | Defined channel and sample rate within the lesson. |
| `data-sample-rate#c1` | Defined the anti-alias filter and stated the evenly spaced, zero-based-band assumptions beside the rule. |
| `data-sample-rate#c2` | Made the example a 100 Hz sine wave so the sampling-rate comparison has a definite highest frequency. |
| `data-sample-rate#c3` | Specified uncompressed samples without headers or timestamps and defined decimal MB. |
| `data-sample-rate#c4` | Spelled out ADC when introducing multiplexing. |
| `data-sample-rate#c5` | Clarified that time skew looks like phase shift when sequential readings are plotted as simultaneous. |
| `data-sample-rate#c6` | Defined bandwidth before applying the plotting guideline. |
| `cond-amplify#c0` | Spelled out ADC on first use. |
| `cond-amplify#c1` | Defined codes and the voltage meaning of LSB, and explained how smaller steps change the count. |
| `cond-amplify#c3` | Made the two Guess options competing predictions about the recorded peak and explained the ADC's top code. |
| `cond-amplify#c4` | Defined a common-mode shift and CMRR, stated the frequency and input-range conditions, and showed the input-referred error calculation. |
| `cond-amplify#c5` | Explained the 3.32-bit figure as the span of codes available to the signal. |
| `cond-bridge#c1` | Put the small-strain and steady-temperature assumptions next to the gauge formula. |
| `cond-bridge#c3` | Explained the resistor pairs, midpoint subtraction and zero-strain balance. Shortened the layout to keep the formula above Continue. |
| `cond-bridge#c5` | Stated that the Guess compares small strains of the same magnitude. |
| `cond-bridge#c6` | Explained ratiometric cancellation with a shared reference voltage and fixed load. |
| `cond-grounding#c0` | Tied hum to a varying ground difference at the power-line frequency. |
| `cond-grounding#c3` | Defined the common-mode shift and explained finite rejection within the input range. |
| `cond-grounding#c4` | Named the shield bond as a connection to the equipment housing. |
| `cond-grounding#c5` | Clarified the single-ended and differential subtraction in the source comment. |
| `cond-4-20#c0` | Qualified long-cable operation with sufficient supply voltage. |
| `cond-4-20#c1` | Explained the 4 mA offset and defined the fraction and current units around the linear formula. Shortened the layout to fit above Continue. |

### Questions and numerical checks

Added 29 guarded `qfix` edits in `codex/fixes/daq.js`, including all ten questions flagged in the handoff. The edits state the assumptions in the prompts, distinguish plausible wrong answers, and explain the relevant mistakes in feedback. All 31 question keys and types were verified in their original order.

- Thermocouple and ADC: 41 µV/K × 100 K = 4.10 mV, which is 0.124% of 3.3 V. Multiplying by 600 gives 2.46 V. An ideal 12-bit ADC has 4,096 codes and steps of 0.805664 mV across 3.3 V. A 10 mV signal spans 12.41 steps, or 24.82 steps across half the range. The gain examples give 2.50/0.0200 = 125 and 3.0/0.010 = 300.
- Sampling: 210/100 = 2.10 samples per cycle and 1,000/100 = 10. Eight channels at two bytes per sample and 1,000 samples per second over 3,600 s give 57,600,000 bytes (57.6 MB). Splitting 100 kS/s equally gives 25.0 kS/s per channel.
- Amplifier and bridge: 80 dB corresponds to a gain ratio of 10,000 and 100 µV input-referred error for a 1.00 V common-mode shift. The bottom tenth spans log₂(10) = 3.322 fewer bits. A 350 Ω gauge at 1,000 µε and gauge factor 2.00 changes by 0.700 Ω. The exact divider gives 2.49875 mV at 500 µε with 10.0 V excitation, within the question's 2% tolerance around 2.50 mV. Linearized, equal additive contributions give the 1×, 2× and 4× bridge ratios. At rated load, 2.00 mV/V × 5.00 V = 10.0 mV.
- Grounding and loop: 2.00 A × 50.0 mΩ = 100 mV. The loop span is 16 mA. The 12 mA example gives (12 − 4)/16 = 50.0%. The 16 mA pressure example gives (16 − 4)/16 × 1.00 MPa = 0.750 MPa. A 250 Ω shunt gives 1.00 V at 4.00 mA and 5.00 V at 20.0 mA. The demo's 24 V supply leaves 18.0 V across the transmitter at 20.0 mA with 300 Ω total wire and shunt resistance.

### Verification

Loaded both staged files in headless Chromium with mock Firebase on the branch's b142 base, b144 (`d6ff4a2`), and the fetched b158 main snapshot (`6ce2a84`).

- `cards course daq` returned **39 reveal cards in 6 lessons checked, 0 with issues** on each build.
- `course daq` returned **6 lessons run, 0 with issues** on each build.
- `demolessons` returned `[]` for all six lessons. This checks demo rendering.
- Coverage verified all 39 card indices across six `RC98` lesson IDs, all 31 question keys and all 29 guard hits on each build.
- Reviewed 51 screenshots on the branch at 375 × 812, covering every finished card and the first answer's feedback on each Guess. The card checker also verified the other Guess outcomes. No equations or worked steps wrapped.

### For Seth

- The existing `ochain` demo shows fractional codes before clipping and can report 65,536 at full scale for a 16-bit ADC. An unsigned 16-bit ADC tops out at 65,535. Quantize to integer codes and clamp at the top code.
- The `fold` demo labels a tone exactly at half the sample rate “In band.” Samples can miss a sine wave entirely at that boundary depending on phase. The card and question use a strict greater-than threshold for alias-free baseband sampling.
- The `o420` demo continues to show the commanded current when its full-scale voltage check fails. The low-voltage state could distinguish commanded current from achievable current.
- Several objectives still have a single dedicated question, including file size, quarter-bridge output and the loop shunt calculation. Adding another form of practice would be a separate content change.
