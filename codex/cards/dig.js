/* ===== Digital hardware (dig): reveal cards staged against b140 =====
   1. All 58 cards of the 9 Digital hardware lessons as reveal cards (rc98, format in v98.js; style catalogue in
      docs/LEARNING_DESIGN.md). Cards only: `cards`, `qs`, lesson ids and question order are unchanged.
      Guess on 19 cards, Fill on 19, 20 with neither. See dig.md for the card indices. */

/* ---------- adc-what · What an ADC does ---------- */
/* 0 · Process chain, no interaction. */
rc98("adc-what",0,{p:[
 {t:"p",x:"An **analog-to-digital converter** (ADC) measures a voltage and sends a number a computer can read."},
 {t:"chain",items:["Input voltage","ADC","Digital number"],hl:1},
 {t:"p",x:"The voltage can change smoothly. The number can take only the values the converter supports."}]});

/* 1 · Plain text, Fill "within". */
rc98("adc-what",1,{p:[
 {t:"p",x:"An ADC takes a **sample** by measuring the voltage at a particular instant."},
 {t:"p",x:"Voltages [[within]] the same range between code boundaries map to the same whole number, called a **code**."},
 {t:"take",x:"Cross a code boundary and the reported number changes."}]});

/* 2 · Legend → formula, Guess (codes double). One bit has 2 states, so 2^(N+1)/2^N = 2; 2^12 = 4096 and 4096 − 1 = 4095. */
rc98("adc-what",2,{p:[
 {t:"p",x:"An ADC's **resolution** is its number of bits, $N$. Each bit can be off or on, represented by $0$ or $1$."},
 {t:"eq",lab:"Number of codes",eq:"2^N",cap:"each bit can take either value"},
 {t:"pc",l:"12-bit ADC",c:"codes run from 0 to 4095",v:"4096 codes"}],
 g:{at:1,q:"Add one bit. How does the number of possible codes change?",o:[
  ["It doubles",1,"Each old bit pattern now has two versions, one for each state of the new bit."],
  ["It rises by one",0,"That treats a bit as a code. The new bit has two states for every old code."]]}});

/* 3 · Formula → worked steps, no interaction. 2^12 = 4096; 3.3 V / 4096 = 0.8057 mV. */
rc98("adc-what",3,{p:[
 {t:"p",x:"The **reference voltage** $V_{ref}$ sets the upper end, or **full scale**, in this example."},
 {t:"vars",vars:[["Δ","one step in voltage, called one LSB"],["N","resolution in bits"]]},
 {t:"eq",lab:"Step size",eq:"Δ = V_{ref} / 2^N",cap:"ideal ADC spanning 0 V to the reference"},
 [{t:"p",x:"A 12-bit ADC on a 3.3 V reference has 4096 equal steps."},
  {t:"step",f:"Δ = 3.3 V / 4096",v:"0.806",u:"mV",fin:1}]]});

/* 4 · Plain text, Guess (nearby voltages can straddle a boundary). Ideal uniform bins have width Δ. */
rc98("adc-what",4,{p:[
 {t:"p",x:"An ADC divides a continuous range of voltages into codes. Each code covers an interval one LSB wide in the ideal model."},
 {t:"p",x:"Even a change smaller than one LSB **can** change the code if the voltages straddle a boundary."},
 {t:"take",x:"A code tells you the interval the voltage landed in. You need more information to tell where inside it."}],
 g:{at:1,q:"Two voltages differ by less than one LSB. What can the ADC report?",o:[
  ["They can give different codes",1,"One voltage can be just below a code boundary and the other just above it."],
  ["They must give the same code",0,"They give the same code if they land in the same interval. They can also straddle its edge."]]}});

/* 5 · Workplace terms, Fill "at the top". 2^12 − 1 = 4095. */
rc98("adc-what",5,{p:[
 {t:"p",x:"“What's the LSB?” asks how much voltage one code step represents. LSB stands for **least significant bit**."},
 {t:"p",x:"“We're railed at full scale” means readings are stuck [[at the top]] of the range."},
 {t:"take",x:"For a 12-bit ADC that's code 4095. Check for an input near full scale or beyond it."}]});

/* ---------- adc-quantization · Quantization noise ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-quantization",0,{p:[
 {t:"p",x:"An ADC measures a smooth voltage using a scale with fixed steps, like a ruler with marked divisions."},
 {t:"p",x:"Rounding leaves a small error. More bits put the steps closer together and reduce that error."}]});

/* 1 · Rule in words → formula, Guess (nearest code at most half a step away). At the midpoint, the distance is Δ/2. */
rc98("adc-quantization",1,{p:[
 {t:"p",x:"An ideal converter rounds to the nearest voltage level it can report. The difference from the true voltage is **quantization error**."},
 {t:"eq",lab:"Maximum rounding error",eq:"|e| ≤ Δ/2",cap:"ideal rounding, input within the usable range",vars:[["e","rounding error"],["Δ","one voltage step (1 LSB)"]]},
 {t:"p",x:"The largest error occurs halfway between adjacent levels."}],
 g:{at:1,q:"Between adjacent levels, how far away can the nearest one be?",o:[
  ["Half a step",1,"The midpoint is half a step from either level. Everywhere else, one of them is closer."],
  ["A whole step",0,"A whole step separates the levels. Rounding picks the closer one, which is at most half that far."]]}});

/* 2 · Legend → formula, Fill "smaller". Uniform error variance is Δ²/12, so 1/√12 = 0.2887. */
rc98("adc-quantization",2,{p:[
 {t:"p",x:"When the input visits many code levels and the error is spread evenly across a step, it acts like noise."},
 {t:"p",x:"Its **root mean square** (RMS) size is [[smaller]] than the maximum error. RMS takes the square root of the average squared error."},
 {t:"eq",lab:"RMS quantization noise",eq:"σ_q = Δ / √{12}",cap:"uniform error across one step",vars:[["σ_q","RMS error"],["Δ","voltage step (one LSB)"]]},
 {t:"vt",l:"As a fraction of one step",v:"σ_q ≈ 0.289 Δ",u:""}]});

/* 3 · Formula → value row, no interaction. Full-scale sine RMS is span/(2√2); error RMS = span/(2^N√12). Thus SNR = 20N log10(2) + 10 log10(3/2); 6.0206 × 12 + 1.7609 = 74.01 dB. */
rc98("adc-quantization",3,{p:[
 {t:"p",x:"A **full-scale sine wave** fills the ADC's input range. Its signal-to-noise ratio, $SNR$, compares RMS signal and noise in decibels (dB)."},
 {t:"eq",lab:"Ideal signal-to-noise ratio",eq:"SNR ≈ 6.02 N + 1.76",cap:"result in dB for a full-scale sine with uniform quantization error and no other noise",vars:[["N","ADC resolution in bits"]]},
 {t:"vt",l:"Ideal 12-bit ADC",v:"≈ 74.0",u:"dB"}]});

/* 4 · Scaling, Guess (halves RMS noise). 2^−(N+1)/2^−N = 1/2; 20 log10(1/2) = −6.021 dB. */
rc98("adc-quantization",4,{p:[
 {t:"p",x:"Keep the reference and input sine unchanged. Adding a bit doubles the number of levels over the same voltage range."},
 [{t:"pc",l:"RMS noise voltage",c:"one extra bit",v:"× ½"},
  {t:"rel",x:"The step halves, so the RMS noise voltage falls by $6.02$ dB."}],
 {t:"take",x:"With the same signal and only quantization noise, the SNR rises by that amount."}],
 g:{at:1,q:"With one extra bit, what happens to the RMS quantization noise voltage?",o:[
  ["It halves",1,"Twice as many levels halve the voltage step. RMS noise is a fixed fraction of that step in this model."],
  ["It stays the same",0,"The input range stays the same, but the voltage step gets smaller and takes the RMS noise down with it."]]}});

/* 5 · Workplace terms, Fill "dominate". 2 × 20 log10(2) = 12.04 dB for two bits in the ideal model. */
rc98("adc-quantization",5,{p:[
 {t:"p",x:"“We're **quantization-limited**” means the converter's rounding errors [[dominate]] the noise."},
 {t:"p",x:"A quieter amplifier brings little improvement when the ADC's steps already set the noise floor, the background noise level."},
 {t:"take",x:"“About two bits missing” corresponds to about 12 dB of SNR under the ideal full-scale sine rule."}]});

/* ---------- adc-sampling · Aliasing and Nyquist ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-sampling",0,{p:[
 {t:"p",x:"Sampling takes snapshots of a signal at regular times."},
 {t:"p",x:"A wave can slip through extra cycles between snapshots and look like a slower wave in the recorded data."}]});

/* 1 · Rule in words → formula, Fill "below". There are f_s/f samples per cycle; f < f_s/2 gives more than two. */
rc98("adc-sampling",1,{p:[
 {t:"p",x:"To recover a signal from uniform samples, its highest frequency must be [[below]] the **Nyquist frequency**."},
 {t:"eq",lab:"Nyquist frequency",eq:"f_N = f_s / 2",cap:"samples evenly spaced in time",vars:[["f_N","Nyquist frequency"],["f_s","samples per second"]]},
 {t:"take",x:"That means more than two samples per cycle of the fastest component. Right at the limit, some phases can be missed."}]});

/* 2 · Legend → formula, no interaction. k rounds f/f_s to the nearest integer, leaving a distance at most f_s/2. */
rc98("adc-sampling",2,{p:[
 {t:"p",x:"A tone above Nyquist **folds back** to an apparent lower frequency called an **alias**."},
 {t:"vars",vars:[["f","input tone frequency"],["f_s","sample rate"],["k","nearest whole number to f/f_s"],["f_a","frequency seen in the samples"]]},
 {t:"eq",lab:"Alias frequency",eq:"f_a = |f − k f_s|",cap:"uniform samples of a real tone"},
 {t:"take",x:"The absolute difference falls between zero and the Nyquist frequency, including the endpoints."}]});

/* 3 · Worked comparison, Guess (both cosines start at a peak). f_N = 10/2 = 5 kHz; |7−10| = 3 kHz; 7/10 = 1−3/10 and cos(2πn−θ) = cos θ. */
rc98("adc-sampling",3,{p:[
 {t:"p",x:"Take a 7 kHz cosine sampled at 10 kHz. The first sample is at a positive peak."},
 {t:"step",f:"f_a = |7 − 10|",v:"3",u:"kHz",fin:1},
 {t:"p",x:"The matching 3 kHz cosine also starts at a positive peak. Between samples it turns through the smaller angle in the opposite direction around a cycle."},
 {t:"take",x:"The cosine has the same value at opposite angles, so the two sampled sequences match."}],
 g:{at:2,q:"Where in its cycle does the matching 3 kHz cosine start?",o:[
  ["At a positive peak",1,"Its first sample has to match the positive peak of the fast tone, and the later samples match too."],
  ["At a zero crossing",0,"A zero crossing would give zero for the first sample. The fast tone starts at a positive peak."],
  ["At a negative peak",0,"That would flip the sign of the first sample, so the sequences would differ immediately."]]}});

/* 4 · Process chain, Guess (filter before sampling). */
rc98("adc-sampling",4,{p:[
 {t:"p",x:"A high-frequency tone can land inside the band you want to measure. An **anti-alias filter** is a low-pass filter that attenuates high frequencies."},
 {t:"p",x:"Place it in the analog path **before** sampling. A digital filter would see a real in-band tone and its alias as the same frequency."},
 {t:"chain",items:["Sensor","Amplifier","Anti-alias filter","Sample and hold","Quantizer","Digital filter"],hl:2},
 {t:"p",x:"In this chain the amplifier scales the signal, the sample-and-hold freezes the voltage, and the quantizer assigns a code."}],
 g:{at:1,q:"Where can that filter remove the original fast tone?",o:[
  ["Before the ADC samples",1,"The unwanted tone is still at its original high frequency, where the low-pass filter can attenuate it."],
  ["After the ADC samples",0,"The unwanted tone may already have the same frequency as wanted signal. Filtering there would affect both."]]}});

/* 5 · Workplace terms, Fill "above". f_s = 10B gives f_N = 5B for a signal band from DC to B. */
rc98("adc-sampling",5,{p:[
 {t:"p",x:"“That **spur** is folding back” means an extra tone in the data may have come from [[above]] Nyquist."},
 {t:"p",x:"The filter's **corner** is the frequency where its response starts rolling off into stronger attenuation."},
 {t:"take",x:"Sampling at ten times the signal bandwidth puts Nyquist five times above the top of a band that starts at zero. That leaves room for the filter to roll off."}]});

/* ---------- adc-architectures · SAR, sigma-delta, flash ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-architectures",0,{p:[
 {t:"p",x:"Every ADC turns voltages into numbers. Its **architecture** is how the circuit does the conversion."},
 {t:"p",x:"Designers trade off speed, resolution and the time between taking a sample and getting its result."}]});

/* 1 · Process chain, Guess (reject the trial bit). One comparison halves the possible range; N trials leave one of 2^N codes. 12–18 bits and several MS/s are representative precision SAR specs. */
rc98("adc-architectures",1,{p:[
 {t:"p",x:"A **successive approximation register** (SAR) converter tries bits from largest to smallest. A comparator tells it whether the trial voltage is above the held input."},
 {t:"p",x:"If the trial voltage is too high, the SAR clears that bit. Each comparison halves the remaining range. That's a **binary search**."},
 {t:"chain",items:["Try bit","Compare","Keep or clear","Try next bit"],hl:2},
 {t:"p",x:"Each conversion starts fresh. Common precision SARs offer 12–18 bits and rates up to a few million samples per second."}],
 g:{at:1,q:"The trial voltage is higher than the input. What happens to that trial bit?",o:[
  ["Clear it",1,"Keeping the bit would leave the trial voltage too high. Clearing it keeps the lower half of the range."],
  ["Keep it",0,"Keeping it would choose the upper half even though the input is below the trial voltage."]]}});

/* 2 · Process chain, Fill "across". A one-bit quantizer has two levels. 16–24 bits is representative nominal resolution for precision sigma-delta parts. */
rc98("adc-architectures",2,{p:[
 {t:"p",x:"A **sigma-delta** ADC, also called delta-sigma, samples much faster than the signal requires. Its internal quantizer can have just two levels."},
 {t:"p",x:"The modulator pushes much of the rounding noise to higher frequencies. A digital filter combines readings [[across]] time to remove that noise."},
 {t:"chain",items:["Fast coarse samples","Digital filter","Slower output"],hl:1},
 {t:"p",x:"Precision parts often report 16–24 bits at low output rates. After an input change, the filter needs time to settle."}]});

/* 3 · Legend → formula, Fill "in parallel". There are 2^N codes and one fewer interior boundary; 2^8 − 1 = 255 comparators. */
rc98("adc-architectures",3,{p:[
 {t:"p",x:"A **flash** converter puts a comparator at every boundary between codes. The comparisons happen [[in parallel]]."},
 {t:"eq",lab:"Comparators for full flash",eq:"C = 2^N − 1",cap:"one comparator per interior code boundary",vars:[["C","number of comparators"],["N","resolution in bits"]]},
 {t:"vt",l:"8-bit full-flash design",v:"255",u:"comparators"},
 {t:"take",x:"Flash is fast because all the results arrive together. The hardware cost rises quickly with resolution, so full flash seldom goes above 8 bits."}]});

/* 4 · Compare pair, Guess (pipelined stages overlap). */
rc98("adc-architectures",4,{p:[
 {t:"p",x:"SAR spends time on trials. Sigma-delta uses many samples per output. Full flash spends hardware on parallel comparisons."},
 {t:"p",x:"A **pipeline** converter splits the work among stages. When the first stage frees up, it can take another sample while later stages finish the first one."},
 {t:"take",x:"For the textbook tradeoff, flash leads on speed, then pipeline, then SAR, then low-rate precision sigma-delta. Actual devices can overlap."}],
 g:{at:1,q:"In a staged converter, when can the first stage start another sample?",o:[
  ["When that stage is free",1,"Different stages can work on different samples at the same time."],
  ["When all stages are free",0,"That would make the stages wait between samples. A pipeline can overlap their work."]]}});

/* 5 · Workplace terms, no interaction. One gigasample per second is 10^9 samples/s. */
rc98("adc-architectures",5,{p:[
 {t:"p",x:"“Use a SAR if you're **muxing** channels.” A multiplexer selects which sensor feeds the ADC. A SAR can start fresh once the new input settles."},
 {t:"p",x:"“Mind the **filter settling**.” After a channel switch, a sigma-delta filter can still include readings from the previous channel."},
 {t:"p",x:"“Flash is overkill.” Its speed can be worth the hardware at rates measured in billions of samples per second."}]});

/* ---------- adc-enob · ENOB and real resolution ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-enob",0,{p:[
 {t:"p",x:"The number of bits on an ADC's box tells you how many codes it can report."},
 {t:"p",x:"Real measurements also contain random variation and unwanted changes to the waveform. Those can limit the precision you get."}]});

/* 1 · Terms, Fill "combined". SINAD uses the signal power divided by the sum of noise and distortion powers, expressed in dB. */
rc98("adc-enob",1,{p:[
 {t:"p",x:"**Noise** is unwanted variation. **Distortion** changes the shape of the signal, for example by adding tones at multiples of its frequency."},
 {t:"p",x:"**SINAD**, expressed in decibels (dB), compares signal power with the [[combined]] power of noise and distortion."},
 {t:"take",x:"Both random noise and distortion count against SINAD. SNR, the signal-to-noise ratio, counts noise alone."}]});

/* 2 · Legend → formula → value row, no interaction. Invert SINAD ≈ 6.0206N + 1.7609 dB; (74 − 1.76)/6.02 = 12.00 bits. */
rc98("adc-enob",2,{p:[
 {t:"p",x:"The **effective number of bits** (ENOB) is the resolution an ideal ADC would need to match the measured SINAD."},
 {t:"eq",lab:"Effective number of bits",eq:"ENOB = (S − 1.76)/6.02",cap:"full-scale sine test",vars:[["S","measured SINAD in dB"]]},
 {t:"vt",l:"SINAD of 74 dB",v:"12.0",u:"bits"}]});

/* 3 · Definition → compare pair, Guess (one larger spur worsens SFDR at fixed total unwanted power). SFDR uses signal/spur power; a larger divisor lowers the ratio. */
rc98("adc-enob",3,{p:[
 {t:"p",x:"A **spur** is an unwanted tone. Imagine the same input signal and the same total unwanted power, but some of that power shifts into one larger spur."},
 {t:"p",x:"**Spurious-free dynamic range** (SFDR) measures the gap in dB between the signal and the largest spur. The larger spur shrinks that gap."},
 {t:"take",x:"SINAD tracks the combined unwanted power. SFDR matters when a single false tone could be mistaken for a real signal."}],
 g:{at:1,q:"What happens to the gap between the signal and the largest spur?",o:[
  ["It shrinks",1,"The signal stays fixed while the largest unwanted tone grows, bringing the two levels closer."],
  ["It stays the same",0,"The total unwanted power stays fixed, but the strongest spur now carries more of it."]]}});

/* 4 · Compare pair, Fill "lower". Usual Gaussian-noise convention: peak-to-peak ≈ 6.6σ, so log2(6.6) = 2.722 bits. */
rc98("adc-enob",4,{p:[
 {t:"p",x:"For slow ADCs, **effective resolution** compares the input range to RMS noise. RMS is a measure of typical noise size."},
 {t:"p",x:"**Noise-free resolution** compares the range to peak-to-peak noise, the spread between the low and high noise limits used in the test. It is [[lower]]."},
 [{t:"pc",l:"Peak-to-peak noise",c:"common Gaussian convention",v:"≈ 6.6 × RMS"},
  {t:"pc",l:"Noise-free resolution",c:"under that convention",v:"≈ 2.72 bits fewer"}]]});

/* 5 · Scaling, Guess (RMS noise halves). Four independent samples give σ/√4 = σ/2; log2(2) = 1 bit. */
rc98("adc-enob",5,{p:[
 {t:"p",x:"**Oversampling** takes readings faster than the signal bandwidth requires. Average nearby samples while the signal level is effectively steady."},
 {t:"p",x:"Averaging four independent readings halves the RMS noise, equivalent to one bit of resolution at the same full-scale range."},
 {t:"take",x:"Random errors partly cancel. Repeatable distortion stays in the average."}],
 g:{at:1,q:"Average four readings with independent random noise. How does the RMS noise change?",o:[
  ["It halves",1,"Independent noise powers add, so the RMS of the average falls by the square root of the sample count."],
  ["It drops to one quarter",0,"That is the change in noise power. RMS noise amplitude falls by the square root of that factor."]]}});

/* 6 · Workplace terms, no interaction. 16 bits and about 13 ENOB are illustrative nominal and measured resolutions. */
rc98("adc-enob",6,{p:[
 {t:"p",x:"“It's a 16-bit part but we get about 13.” The output word has 16 bits. Noise and distortion give it the SINAD of an ideal ADC with about 13 bits."},
 {t:"p",x:"Ask for the ENOB at your input frequency. For a slow measurement, check whether the datasheet quotes effective or noise-free bits."}]});

/* ---------- adc-driving · Driving a SAR input ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-driving",0,{p:[
 {t:"p",x:"A successive approximation (SAR) ADC holds a sampled voltage while it works out the code one bit at a time."},
 {t:"p",x:"Its **driver** is the circuit that feeds it. The sample only represents the intended voltage if the driver lets the input settle in time."}]});

/* 1 · Plain text, Fill "briefly". */
rc98("adc-driving",1,{p:[
 {t:"p",x:"A switch connects the input to a **sampling capacitor**, which stores the sample voltage."},
 {t:"p",x:"When the switch closes, current [[briefly]] flows as the capacitor moves toward the input voltage."},
 {t:"take",x:"This short surge, called **charge kickback**, can disturb the voltage right at the ADC pin."}]});

/* 2 · Process chain, Guess (the nearby capacitor supplies the initial charge). */
rc98("adc-driving",2,{p:[
 {t:"p",x:"Put a small **RC network**, a series resistor and a capacitor to ground, at the ADC input pin."},
 {t:"p",x:"The local capacitor supplies much of the initial charge. The driver amplifier then refills it through the resistor."},
 {t:"chain",items:["Switch closes","Local capacitor supplies charge","Driver refills it"],hl:1},
 {t:"p",x:"The voltage must settle before **acquisition** ends and the ADC disconnects its sampling capacitor."}],
 g:{at:1,q:"In that circuit, what acts as the local charge reservoir right at the pin?",o:[
  ["The capacitor",1,"It stores charge at the input pin and can supply it when the sampling switch closes."],
  ["The series resistor",0,"The resistor limits the current between the amp and pin. The capacitor stores the charge."]]}});

/* 3 · Legend → formula → value rows, no interaction. Full-scale step error e^(−t/τ) ≤ 1/2^(N+1); (12+1)ln 2 = 9.011; (16+1)ln 2 = 11.78. */
rc98("adc-driving",3,{p:[
 {t:"p",x:"During acquisition, let the input settle within half an LSB, or half a code step."},
 {t:"vars",vars:[["t","acquisition time"],["τ","input time constant, the settling time scale"],["N","ADC bits"],["ln","natural logarithm"]]},
 {t:"eq",lab:"Minimum settling time",eq:"t/τ ≥ (N + 1) ln 2",cap:"full-scale step, single-time-constant settling"},
 [{t:"vt",l:"12-bit ADC",v:"t ≥ 9.01 τ",u:""},
  {t:"vt",l:"16-bit ADC",v:"t ≥ 11.8 τ",u:""}]]});

/* 4 · Compare pair, Guess (the filter response shifts with input voltage). Filter corner f_c = 1/(2πRC) for an ideal single-pole RC. */
rc98("adc-driving",4,{p:[
 {t:"p",x:"C0G and X7R are types of ceramic capacitors. An X7R's capacitance, how much charge it stores per volt, can change with the voltage across it."},
 {t:"p",x:"That changes the filter's **corner frequency**, where it begins to roll off. The filter then shapes different parts of a wave differently and adds distortion."},
 {t:"take",x:"With C0G, capacitance stays much steadier as voltage changes, keeping the filter response more constant."}],
 g:{at:1,q:"If the X7R capacitance changes as the input swings, what happens to the RC filter's corner?",o:[
  ["It can shift with voltage",1,"Both the resistor and capacitor set the corner, so changing capacitance moves it."],
  ["It stays fixed",0,"A fixed resistor alone doesn't fix the corner. The capacitance matters too."]]}});

/* 5 · Process chain, no interaction. */
rc98("adc-driving",5,{p:[
 {t:"p",x:"The **reference** sets the voltage scale used during the bit trials. Each trial can draw a short burst of charge from the reference pin."},
 {t:"p",x:"If the pin voltage briefly falls, or **droops**, the trial levels shift and codes can be wrong, including near the top of the range."},
 {t:"take",x:"A local capacitor supplies charge at the pin. A suitable reference buffer can help keep the voltage steady. Follow the ADC's drive requirements."}]});

/* 6 · Workplace terms, Fill "before". */
rc98("adc-driving",6,{p:[
 {t:"p",x:"“Is the driver settling in the acquisition window?” asks whether the sampled input reaches its target [[before]] conversion starts."},
 {t:"p",x:"“Put a C0G on the input” addresses distortion from changing input capacitance."},
 {t:"take",x:"“The reference is drooping during the bit trials” points to a separate check at the reference pin while the ADC converts."}]});

/* ---------- logic-fpga-flow · From code to bitstream ---------- */
/* 0 · Plain text, no interaction. */
rc98("logic-fpga-flow",0,{p:[
 {t:"p",x:"An **FPGA**, or field-programmable gate array, is a chip with logic and connections you can configure after manufacture."},
 {t:"p",x:"You describe the circuit in text. A series of tools turns that description into a configuration for the chip."}]});

/* 1 · Terms, Fill "between". */
rc98("logic-fpga-flow",1,{p:[
 {t:"p",x:"A **register** stores bits and updates them on a clock edge, the instant the clock changes state."},
 {t:"p",x:"**Register-transfer level** code (RTL) describes those registers and the logic [[between]] them. Verilog and VHDL are common languages for writing it."},
 {t:"take",x:"The code describes circuits that can run at the same time. The tools build hardware to match that description."}]});

/* 2 · Terms → value row, Guess (16 storage bits for a four-input, one-output LUT). There are 2^4 = 16 input patterns, each with one output bit. */
rc98("logic-fpga-flow",2,{p:[
 {t:"p",x:"**Synthesis** turns RTL into a **netlist**, a list of logic cells and their connections. A flip-flop stores one bit on a clock edge."},
 {t:"p",x:"A **lookup table** (LUT) implements logic by storing the output for each pattern of inputs."},
 {t:"vt",l:"Four binary inputs, one output",v:"16",u:"stored bits"},
 {t:"take",x:"Each input can be zero or one, so there are sixteen input patterns and one stored bit for each."}],
 g:{at:2,q:"How many bits does that four-input, one-output LUT store?",o:[
  ["4 bits",0,"The table stores a result for each combination of the inputs. Four is the number of inputs."],
  ["8 bits",0,"Eight covers all patterns of three inputs. The fourth input doubles the possibilities again."],
  ["16 bits",1,"Each input doubles the number of combinations. Four binary inputs give sixteen combinations."]]}});

/* 3 · Process chain, Fill "depends on". */
rc98("logic-fpga-flow",3,{p:[
 {t:"p",x:"**Placement** picks physical locations on the FPGA for the cells in the netlist."},
 {t:"p",x:"**Routing** picks which wires connect them."},
 {t:"p",x:"A path's estimated delay [[depends on]] the placed cells and the wires the router chose."},
 {t:"take",x:"With those choices fixed, the tools can estimate how long a signal takes to reach its destination."}]});

/* 4 · Process chain, no interaction. */
rc98("logic-fpga-flow",4,{p:[
 {t:"p",x:"**Timing analysis** checks whether signals arrive in time to be captured and stay stable long enough around each clock edge."},
 {t:"p",x:"When the design meets all its timing constraints, it has **closed timing**."},
 {t:"take",x:"A **bitstream** is the file that configures the FPGA. Generate and load it for use once the timing checks pass."}]});

/* 5 · Process chain, Guess (simulation can exercise a broken reset case before synthesis). */
rc98("logic-fpga-flow",5,{p:[
 {t:"p",x:"A functional **simulation** runs the RTL in software. A testbench drives example inputs and checks what the circuit does."},
 {t:"p",x:"Test a reset in simulation first. You can see whether the design returns to its starting state before spending time on a full build."},
 {t:"chain",items:["Write RTL","Simulate","Synthesize","Place and route","Check timing","Generate bitstream"],hl:1}],
 g:{at:1,q:"Which observation can functional simulation give you before synthesis?",o:[
  ["The circuit keeps an old value after reset",1,"A testbench can trigger a reset and compare the resulting value with the expected starting state."],
  ["A routed wire exceeds its delay budget",0,"That result needs a placed and routed design. Functional simulation exercises what the RTL does."]]}});

/* 6 · Workplace terms, no interaction. */
rc98("logic-fpga-flow",6,{p:[
 {t:"p",x:"“It passes in sim but we haven't closed timing.” The simulated cases behaved as expected. The physical design still misses a timing requirement."},
 {t:"p",x:"“Synthesis inferred a latch.” The tool added storage that holds a value when disabled, often because the RTL leaves an output unspecified in some cases."},
 {t:"p",x:"“Flash the new bitstream” means load the new configuration, often through the board's configuration memory."}]});

/* ---------- logic-timing · Setup, hold and slack ---------- */
/* 0 · Plain text, no interaction. */
rc98("logic-timing",0,{p:[
 {t:"p",x:"A clock sets when a circuit stores its next value. A **clock edge** is when that clock changes state."},
 {t:"p",x:"Signals take time to travel. The time between clock edges that capture new values must leave enough room for that trip."}]});

/* 1 · Terms, Fill "before". */
rc98("logic-timing",1,{p:[
 {t:"p",x:"A **flip-flop** captures a bit at its active clock edge, usually when the clock rises."},
 {t:"p",x:"Its input must be stable [[before]] the edge. The required interval is the **setup time**."},
 {t:"p",x:"The input must also stay stable just after the edge. That required interval is the **hold time**."}]});

/* 2 · Legend → formula, no interaction. The next edge at T must be t_s or more after arrival t_cq + t_L. */
rc98("logic-timing",2,{p:[
 {t:"p",x:"A launching flip-flop sends a new value. The receiving flip-flop needs it in time for the next clock edge."},
 {t:"vars",vars:[["T","time between active clock edges"],["t_{cq}","launch edge to output change"],["t_L","delay through logic and wiring"],["t_s","setup time at the receiver"]]},
 {t:"eq",lab:"Register-to-register setup",eq:"T ≥ t_{cq} + t_L + t_s",cap:"single shared clock, ignoring differences in its arrival time"}]});

/* 3 · Formula → value row, Guess (setup slack negative for late arrival). 10−10.3 = −0.300 ns; 1/(10.3 ns) = 97.09 MHz. */
rc98("logic-timing",3,{p:[
 {t:"p",x:"**Setup slack** is the required arrival time minus the actual arrival time. Zero or positive meets the setup check."},
 {t:"step",f:"10.0 ns − 10.3 ns",v:"−0.300",u:"ns"},
 [{t:"eq",lab:"Setup-limited clock rate",eq:"f_{max} = 1/T_{min}",cap:"for paths on the same clock with timing delays held fixed",vars:[["f_{max}","highest clock frequency"],["T_{min}","shortest period setup allows"]]},
  {t:"vt",l:"If the limiting path needs 10.3 ns",v:"97.1",u:"MHz"}]],
 g:{at:1,q:"The clock gives 10.0 ns, but a path needs 10.3 ns including setup. What is its setup slack?",o:[
  ["−0.300 ns",1,"The path needs more time than the clock allows, so the difference is negative."],
  ["+0.300 ns",0,"That subtracts the available time from the needed time. Setup slack is available time minus needed time."]]}});

/* 4 · Compare pair, Guess (short-path hold check is unaffected by raising period). The same-edge hold check compares minimum data delay against t_hold; period cancels. */
rc98("logic-timing",4,{p:[
 {t:"p",x:"The **hold** check asks whether a new value launched on this edge arrives too soon after the receiving flip-flop's capture on the same edge."},
 {t:"p",x:"Increasing the period moves the next edge. This hold check still uses the same edge, so its margin stays the same."},
 {t:"take",x:"Adding delay to the short data path can fix hold. Check setup again after changing the delay."}],
 g:{at:1,q:"Slow the shared clock while keeping its paths and delays the same. What happens to this hold margin?",o:[
  ["It stays the same",1,"Both sides use the same edge. Moving the next edge doesn't change this check."],
  ["It grows",0,"A longer period gives setup more time. This hold check uses the capture edge that already happened."]]}});

/* 5 · Workplace terms, Fill "splits". −200 ps × (1 ns / 1000 ps) = −0.200 ns. */
rc98("logic-timing",5,{p:[
 {t:"p",x:"“Worst setup slack is minus 200 ps” means the most late path misses its deadline by 0.200 ns."},
 {t:"p",x:"The **critical path** is the path limiting clock speed. Pipelining [[splits]] its logic across clock cycles by inserting a register."},
 {t:"take",x:"Each stage can have a shorter logic delay. A same-edge hold violation calls for a separate check."}]});

/* ---------- logic-cdc · Crossing clock domains ---------- */
/* 0 · Plain text, no interaction. */
rc98("logic-cdc",0,{p:[
 {t:"p",x:"A **clock domain** is a group of circuits that update on the same clock."},
 {t:"p",x:"With unrelated clocks, data can change just when the receiving circuit tries to capture it. Passing data between them takes extra circuitry."}]});

/* 1 · Terms, Fill "longer". 0 and 1 denote the two valid logic levels. */
rc98("logic-cdc",1,{p:[
 {t:"p",x:"A **flip-flop** stores one bit at a clock edge. Its input needs to be steady just before the edge (setup) and just after it (hold)."},
 {t:"p",x:"If the input changes in that window, the output can take [[longer]] than usual to reach a valid logic level."},
 {t:"take",x:"That's **metastability**. The output can linger between the voltages for zero and one."}]});

/* 2 · Plain text, Guess (extra settling time gives an exponential improvement in MTBF). For fixed toggle/clock rates, failure probability ∝ exp(−t/τ) and MTBF ∝ exp(t/τ). */
rc98("logic-cdc",2,{p:[
 {t:"p",x:"An input from an unrelated clock can hit the receiving flip-flop's setup or hold window. The design can give the output time to resolve."},
 {t:"p",x:"For each equal increment of settling time, the chance it's still unresolved falls by about the same **factor**. That's exponential decay."},
 {t:"take",x:"With the same clocks, input activity and hardware, the average time between failures grows exponentially as settling time increases."}],
 g:{at:1,q:"Give it equal increments of extra settling time. How does the remaining failure probability fall?",o:[
  ["By about the same factor each time",1,"The unresolved fraction decays exponentially, so equal time increments multiply it by the same fraction."],
  ["By about the same amount each time",0,"That would be a straight-line decrease. With more time, the same fraction comes off a smaller remaining probability."]]}});

/* 3 · Process chain, Fill "receiving". Two stages give roughly one receiving period between active edges, less propagation and setup overhead. */
rc98("logic-cdc",3,{p:[
 {t:"p",x:"A **synchronizer** can transfer a single bit that stays valid long enough to be sampled. Use two flip-flops in a row on the [[receiving]] clock."},
 {t:"chain",items:["Crossing bit","First flip-flop","Second flip-flop"],hl:2},
 {t:"p",x:"The first can go metastable. It gets nearly one receiving clock period to settle before the second samples it, reducing the chance of a failure."}]});

/* 4 · Worked comparison, Guess (independent synchronizers can produce a mixed word). 011 XOR 100 = 111, so all 3 bits change; 000 takes the old high bit and the new low bits. */
rc98("logic-cdc",4,{p:[
 {t:"p",x:"A **bus** is several bits treated as one word. Try crossing a binary counter that steps from $011$ to $100$, using a separate synchronizer for each bit."},
 {t:"p",x:"All three bits change. If the low bits update before the high bit, the receiver can briefly see $000$."},
 {t:"take",x:"The bits can arrive on different cycles, so the receiver can see a word the sender never sent."}],
 g:{at:1,q:"Which value can appear even though it wasn't sent in that step?",o:[
  ["000",1,"It combines the old high bit with the two new low bits. Separate synchronizers can capture the changes on different cycles."],
  ["011",0,"That's the old value, so it was sent. Borrowing some bits from the new value can create a third word."],
  ["100",0,"That's the new value, so it was sent. A mixture is possible while only some of the bits have updated."]]}});

/* 5 · Compare cases, Guess (one bit changes in adjacent Gray counts). Gray encoding g = b XOR (b >> 1): binary 011 → Gray 010 and binary 100 → Gray 110; their XOR is 100. */
rc98("logic-cdc",5,{p:[
 {t:"p",x:"For an incrementing counter, **Gray code** assigns different bit patterns to the same counts. It helps the receiver avoid mixed bits on adjacent counts."},
 {t:"p",x:"Exactly one bit changes per adjacent Gray count. Meet the crossing's timing limits so changes from successive increments stay separated."},
 [{t:"p",x:"A **handshake** holds a word steady until the receiver acknowledges it. Use an **asynchronous FIFO** for a stream."},
  {t:"p",x:"A FIFO is a queue that reads the oldest data first. An asynchronous FIFO has separate read and write clocks and can cross its count positions in Gray code."}]],
 g:{at:1,q:"How many bits change per step between adjacent Gray counts?",o:[
  ["Exactly one",1,"One changing bit gives the receiver only the old or new word for that step."],
  ["Two or more",0,"With multiple changing bits, the receiver could see a mix. Gray code avoids that on each adjacent step."]]}});

/* 6 · Workplace terms, Fill "as a group". */
rc98("logic-cdc",6,{p:[
 {t:"p",x:"“Don't double-flop a bus” means transfer the bits [[as a group]] so the receiver captures a word the sender actually sent."},
 {t:"p",x:"A **clock-domain crossing** (CDC) checker flags unsafe transfers. Check reset too: it can force a known state immediately, then release on the receiving clock."},
 {t:"take",x:"Releasing reset on that clock helps the registers resume together."}]});
