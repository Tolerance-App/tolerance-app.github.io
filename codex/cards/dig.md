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

## Review

Reviewed build `b140` starting at `8228347`. Checked all 58 reveal cards, all 46 live questions and all nine live demos against the lesson export and source. Re-derived the arithmetic in Python, checked the numeric answers against their tolerances, and read each Guess and Fill in reveal order. Staged 42 in-place question and feedback fixes in [dig.js](../fixes/dig.js), including the maker's question notes. Verified that all question keys and types still map to the same indices.

### Card changes (zero-based indices)

- `adc-what` card 1 — Named the interval between code boundaries explicitly.
- `adc-what` card 2 — Made the first piece after the Guess state that each bit doubles the number of possible codes.
- `adc-what` card 3 — Distinguished the reference from full scale and defined one LSB as a voltage step in the stated model.
- `adc-what` card 5 — Defined offset and noise to support the LSB question's distractors.
- `adc-quantization` card 0 — Expanded ADC and held the input range fixed when comparing the maximum error at different bit depths.
- `adc-quantization` card 1 — Defined LSB before the Guess and limited the half-step bound to ideal rounding in equal in-range bins.
- `adc-quantization` card 4 — Stated the uniform-error assumption and revealed the link between count, step size and RMS noise after the Guess.
- `adc-sampling` card 0 — Introduced ADC and defined samples as snapshots at regular times.
- `adc-sampling` card 1 — Limited the ordinary Nyquist rule to the band starting at zero and defined the threshold.
- `adc-sampling` card 2 — Rendered the ratio defining the integer `k` as math.
- `adc-sampling` card 3 — Replaced the implied starting-phase Guess with a backward-phase-step prediction and moved the worked alias after it. A 7/10-cycle advance equals a 3/10-cycle retreat, so the two zero-phase cosines agree at the samples.
- `adc-sampling` card 4 — Defined low-pass, sample-and-hold and quantizer, identified the analog filter after the Guess, and identified the amplifier-first order as the lesson example.
- `adc-sampling` card 5 — Defined corner and bandwidth in context and moved the Fill to the extra room a higher sample rate gives the filter. At ten times the bandwidth, Nyquist is five times the highest frequency of a band starting at zero.
- `adc-architectures` card 0 — Expanded ADC before introducing converter architectures.
- `adc-architectures` card 1 — Defined comparator and explicitly taught one comparison per bit for the basic SAR, matching the demo and question.
- `adc-architectures` card 2 — Defined quantizer, connected filter history to settling, and distinguished a 24-bit output word from measured noise performance.
- `adc-architectures` card 3 — Replaced the fixed resolution rule of thumb with the actual hardware cost, `C = 2ᴺ − 1`, or `2C + 1` comparators after adding a bit.
- `adc-architectures` card 4 — Defined throughput and identified the speed ranking as the textbook comparison with overlap between actual parts.
- `adc-enob` card 0 — Expanded ADC and connected nominal bit count to code count.
- `adc-enob` card 1 — Expanded SINAD and distinguished the combined denominator from SNR's noise denominator.
- `adc-enob` card 3 — Defined SFDR before asking how a larger spur changes it at fixed signal and total unwanted power.
- `adc-enob` card 4 — Taught the base-two conversion and how to get the bit loss from the noise ratio. Shortened the copy to clear Continue at phone width. `log₂(6.6) = 2.722` bits under the stated convention.
- `adc-enob` card 5 — Stated the equal-noise, independent-reading condition and taught the square-root averaging rule and bit gain. Four readings halve RMS noise, giving one bit.
- `adc-enob` card 6 — Specified a sine test so the workplace quote refers to ENOB rather than effective DC noise resolution.
- `adc-driving` card 0 — Defined ADC, SAR and what it means for an input to settle.
- `adc-driving` card 1 — Made clear that the capacitor's voltage moves toward the input voltage during kickback.
- `adc-driving` card 2 — Defined the acquisition interval and simplified the charge-reservoir Guess labels.
- `adc-driving` card 3 — Defined the time constant using the simple RC example in the demo. Re-derived `13 ln 2 = 9.011` and `17 ln 2 = 11.78` time constants.
- `adc-driving` card 5 — Explained the reference buffer's role in supplying current during bit trials.
- `adc-driving` card 6 — Changed the Fill to the recovery time needed when acquisition ends too early and revealed how timing or a faster driver can help.
- `logic-fpga-flow` card 1 — Made the last piece identify the logic paths connecting the registers after the Fill.
- `logic-fpga-flow` card 2 — Specified one stored result bit per pattern for the single-output LUT. Four inputs give `2⁴ = 16` stored bits.
- `logic-fpga-flow` card 5 — Defined testbench and reset and explained what functional simulation can establish from example cases.
- `logic-fpga-flow` card 6 — Explained latch inference when logic leaves an output without a new value in some cases.
- `logic-timing` card 0 — Defined the clock period between consecutive active edges.
- `logic-timing` card 2 — Used the clock-period definition and named the launching flip-flop's clock-to-output delay.
- `logic-timing` card 3 — Explained the setup allowance used in the worked subtraction and qualified the clock-rate estimate as the limiting path of a single aligned clock. `10.0 − 10.3 = −0.300 ns`, and `1/(10.3 ns) = 97.09 MHz`.
- `logic-timing` card 4 — Explained why adding data delay can repair hold and reduce setup margin.
- `logic-timing` card 5 — Tied the negative number to the worst setup check. `−200 ps = −0.200 ns`.
- `logic-cdc` card 2 — Distinguished the unresolved probability from mean time between failures and stated the fixed hardware, clock and input activity assumptions.
- `logic-cdc` card 3 — Stated the settling interval between two flops and pointed out that a pulse can be missed between edges.
- `logic-cdc` card 4 — Identified the two rightmost bits in the worked example. `011 XOR 100 = 111`, and the old leftmost bit plus the two new rightmost bits give `000`.
- `logic-cdc` card 5 — Moved the Gray-code name and its glossary definition after the Guess. Explained synchronization and skew limits, and expanded FIFO. Binary `011` and `100` encode to Gray `010` and `110`, with exclusive-or `100`.
- `logic-cdc` card 6 — Defined asynchronous reset assertion and explained why release follows the receiving clock.

### Question checks

- `adc-what` #0, #2–4 — Clarified code count and distractors, nominal LSB width, and top-code saturation. A 12-bit, 4.096 V ideal ADC has `4.096/4096 = 1.000 mV` per step. The card and live demo both use a separate 3.3 V example with `0.8057 mV` per step.
- `adc-quantization` #1–4 — Stated the uniform-bin or full-scale assumptions and separated dominant quantization noise from other noise. Integrated the uniform squared error to get `Δ²/12`. For 5 V and 10 bits the step is `4.883 mV` and the peak error is `2.441 mV`. The ideal 16-bit sine result is `98.09 dB`, adding two bits gives `12.04 dB`, and `1.2 mV/√12 = 0.3464 mV`.
- `adc-sampling` #1–4 — Separated analog sampling from digital filtering, specified the example chain and explained alias distractors. `|7 − 10| = 3 kHz`, `|60 − 50| = 10 Hz`, and the live demo uses `|900 − 1000| = 100 Hz`.
- `adc-architectures` #0–5 — Qualified full flash and basic SAR, removed the SAR bit-depth ceiling, and explained the speed ranking and filter memory. Eight-bit full flash needs `255` comparators, a basic 12-bit SAR needs `12` decisions, and the six-bit demo at `0.62` full scale gives `⌊0.62 × 64⌋ = 39`.
- `adc-enob` #0–4 — Specified the sine and noise assumptions, made the spur distractors comparable, and separated ENOB from DC noise bits. `74 dB` gives `12.00` ENOB, `21.5 − log₂(6.6) = 18.78` noise-free bits, and 16 independent readings give a factor of `4` in RMS noise, or `2` bits. The live demo's `2 LSB` RMS extra noise gives `81.19 dB` and `13.19` ENOB for a nominal 16-bit converter.
- `adc-driving` #0–4 — Stated the full-scale first-order model, changed the review example from gain-bandwidth inference to measured settling, and clarified C0G and reference-drive distractors. `500 ns/(17 ln 2) = 42.43 ns`. The demo uses `200 Ω × 30 pF = 6.000 ns` and needs `70.70 ns` to settle to half an LSB at 16 bits.
- `logic-fpga-flow` #0–4 — Specified the simulation-first example and single-output LUT, explained netlist versus waveform and bitstream, and tied the target-clock diagnosis to negative setup slack.
- `logic-timing` #0–4 — Qualified the setup, clock-rate and hold questions. `(0.4 + 4.2 + 0.4) ns = 5.000 ns` gives `200.0 MHz`, and `10 − 8.7 = 1.300 ns` of setup slack. The demo's `0.5 + 6 + 0.5 = 7.000 ns` gives `142.9 MHz`.
- `logic-cdc` #0, #2–4 — Explained mixed words and valid single-bit and Gray-pointer crossings. Reframed MTBF as a growth law at fixed hardware and activity and clarified the metastability feedback.

### Checks and follow-up

- The staged `cards course dig` check reported `58 reveal cards in 9 lessons checked, 0 with issues`. The staged `course dig` check reported `9 lessons run, 0 with issues`. `demolessons` returned `[]` for the nine lesson IDs.
- The live coverage check found 9 registered lessons, all 58 card indices and 42 `ok` question fixes. All 46 question keys still point to their original positions and types. Both staged JavaScript files passed `node --check`, and `git diff --check` passed.
- Inspected 58 finished cards and 19 answered Guesses from 2× captures at 375 × 812 in headless Chromium with mock Firebase. Worked steps stayed on one line. The card checker also tested every Guess option and reveal state.
- In the shipped `adc-what` demo, the `Codes` readout displays `4,100` at 12 bits. The expression produces `4096`, but `mkSpec` falls back to three significant digits when the readout specifies `digits: 0`. The shared `LSB` glossary entry in `v92.js` also calls it the smallest step the ADC can tell apart. It should describe the nominal code-bin width because a smaller change can cross a boundary.
- The shipped `ocdc` demo uses `stages × period − overhead`. If its slider counts physical flip-flops, two flops provide one interval between sampling edges. At the demo default of 200 MHz and 0.3 ns overhead, the formula uses `9.7 ns` where the two-flop card model gives `4.7 ns`. Confirm the intended slider meaning before relabeling or changing the formula. The ideal ADC SNR demo's ceiling likewise needs the full-scale sine and uniform-error assumptions stated on the card.
- SFDR and the MTBF growth law each have one independent scored question. Each has a card Guess, which supplies practice without adding or moving scored questions. The staged changes cover the cards and question content. The demo and shared glossary issues require changes to shipped files.
