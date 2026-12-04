/* ===== Digital hardware (dig): reveal cards staged against b140 =====
   1. All 58 cards of the 9 Digital hardware lessons as reveal cards (rc98, format in v98.js; style catalogue in
      docs/LEARNING_DESIGN.md). Cards only: `cards`, `qs`, lesson ids and question order are unchanged.
      Guess on 19 cards, Fill on 19, 20 with neither. See dig.md for the card indices. */

/* ---------- adc-what · What an ADC does ---------- */
/* 0 · Process chain, no interaction. */
rc98("adc-what",0,{p:[
 {t:"p",x:"An **analog-to-digital converter** (ADC) measures a voltage and sends a number a computer can read."},
 {t:"chain",items:["Voltage","ADC","Code"],hl:1},
 {t:"p",x:"The voltage can change smoothly. The number can take only the values the converter supports."}]});

/* 1 · Plain text, Fill "within". */
rc98("adc-what",1,{p:[
 {t:"p",x:"An ADC takes a **sample** by measuring the voltage at a particular instant."},
 {t:"p",x:"Voltages [[within]] the same interval between code boundaries map to the same whole number, called a **code**."},
 {t:"take",x:"Cross a code boundary and the reported number changes."}]});

/* 2 · Legend → formula, Guess (codes double). One bit has 2 states, so 2^(N+1)/2^N = 2; 2^12 = 4096 and 4096 − 1 = 4095. */
rc98("adc-what",2,{p:[
 {t:"p",x:"An ADC's **resolution** is its number of bits, $N$. Each bit can be off or on, represented by $0$ or $1$."},
 [{t:"p",x:"Adding one bit doubles the number of possible codes."},
  {t:"eq",lab:"Number of codes",eq:"2^N",cap:"all combinations of the N bits are allowed"}],
 {t:"pc",l:"12-bit ADC",c:"codes 0–4095",v:"4096 codes"}],
 g:{at:1,q:"Add one bit. How does the number of possible codes change?",o:[
  ["It doubles",1,"Each old bit pattern now has two versions, one for each state of the new bit."],
  ["It rises by one",0,"That treats a bit as a code. The new bit has two states for every old code."]]}});

/* 3 · Formula → worked steps, no interaction. 2^12 = 4096; 3.3 V / 4096 = 0.8057 mV. */
rc98("adc-what",3,{p:[
 {t:"p",x:"The **reference voltage** $V_{ref}$ sets the converter's voltage scale. Here **full scale**, the upper input limit, equals the reference."},
 {t:"vars",vars:[["Δ","one least-significant-bit step (LSB)"],["N","resolution in bits"]]},
 {t:"eq",lab:"Step size",eq:"Δ = V_{ref} / 2^N",cap:"ideal ADC spanning 0 V to the reference"},
 [{t:"p",x:"A 12-bit ADC with a 3.3 V reference has 4096 equal code intervals."},
  {t:"step",f:"Δ = 3.3 V / 4096",v:"0.806",u:"mV",fin:1}]]});

/* 4 · Plain text, Guess (more than one LSB cannot fit in one bin). Ideal uniform bins have width Δ. */
rc98("adc-what",4,{p:[
 {t:"p",x:"An ADC divides a continuous range of voltages into codes. Each code covers an interval one LSB wide in the ideal model."},
 {t:"p",x:"Two inputs more than one LSB apart must give different codes in the ideal, unclipped range."},
 {t:"take",x:"Even a smaller change can give a new code if it crosses a boundary."}],
 g:{at:1,q:"Two in-range voltages are more than one LSB apart. Can they give the same code?",o:[
  ["Yes",0,"That can happen for two voltages inside one interval. Here the gap is larger than the interval."],
  ["No",1,"The gap between the voltages is wider than one code interval, so they cannot both fit inside it."]]}});

/* 5 · Workplace terms, Fill "at the top". 2^12 − 1 = 4095. */
rc98("adc-what",5,{p:[
 {t:"p",x:"“What's the LSB?” asks how much voltage one code step represents. **Offset** shifts where the code boundaries fall. **Noise** makes repeated readings fluctuate."},
 {t:"p",x:"“We're railed at full scale” means readings are stuck [[at the top]] of the range."},
 {t:"take",x:"For a 12-bit ADC that's code 4095. Check for an input near full scale or beyond it."}]});

/* ---------- adc-quantization · Quantization noise ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-quantization",0,{p:[
 {t:"p",x:"An analog-to-digital converter (ADC) measures voltage in fixed steps, like a ruler with marked divisions."},
 {t:"p",x:"Rounding leaves a small error. For the same voltage range, more bits put the steps closer together and reduce the maximum error."}]});

/* 1 · Rule in words → formula, Guess (nearest code at most half a step away). At the midpoint, the distance is Δ/2. */
rc98("adc-quantization",1,{p:[
 {t:"p",x:"An ideal converter rounds to the nearest voltage level it can report. One step between levels is one **least significant bit** (LSB)."},
 {t:"eq",lab:"Maximum rounding error",eq:"|e| ≤ Δ/2",cap:"ideal rounding, equal code intervals, input in range",vars:[["e","rounding error"],["Δ","one voltage step (1 LSB)"]]},
 {t:"p",x:"The difference from the true voltage is **quantization error**. Halfway between adjacent levels, its magnitude is half a step."}],
 g:{at:1,q:"Between adjacent levels, how far away can the nearest one be?",o:[
  ["A whole step",0,"A whole step separates the levels. Rounding picks the closer one, which is at most half that far."],
  ["Half a step",1,"The midpoint is half a step from either level. Everywhere else, one of them is closer."]]}});

/* 2 · Legend → formula, Fill "smaller". Uniform error variance is Δ²/12, so 1/√12 = 0.2887. */
rc98("adc-quantization",2,{p:[
 {t:"p",x:"When the input visits many code levels and the error is spread evenly across a step, it acts like noise."},
 {t:"p",x:"Its **root mean square** (RMS) size is [[smaller]] than the maximum error. RMS takes the square root of the average squared error."},
 {t:"eq",lab:"RMS quantization noise",eq:"σ_q = Δ / √{12}",cap:"uniform error across one step",vars:[["σ_q","RMS error"],["Δ","voltage step (one LSB)"]]},
 {t:"vt",l:"Relative to one step",v:"σ_q ≈ 0.289 Δ",u:""}]});

/* 3 · Formula → value row, no interaction. Full-scale sine RMS is span/(2√2); error RMS = span/(2^N√12). Thus SNR = 20N log10(2) + 10 log10(3/2); 6.0206 × 12 + 1.7609 = 74.01 dB. */
rc98("adc-quantization",3,{p:[
 {t:"p",x:"A **full-scale sine wave** fills the ADC's input range. Its signal-to-noise ratio, $SNR$, compares RMS signal and noise in decibels (dB)."},
 {t:"eq",lab:"Ideal signal-to-noise ratio",eq:"SNR ≈ 6.02 N + 1.76",cap:"result in dB for a full-scale sine with uniform quantization error and no other noise",vars:[["N","ADC resolution in bits"]]},
 {t:"vt",l:"Ideal 12-bit ADC",v:"≈ 74.0",u:"dB"}]});

/* 4 · Scaling, Guess (halves RMS noise). 2^−(N+1)/2^−N = 1/2; 20 log10(1/2) = −6.021 dB. */
rc98("adc-quantization",4,{p:[
 {t:"p",x:"Keep the input sine and full-scale range fixed. Assume the rounding error is spread evenly over a step at both resolutions."},
 [{t:"pc",l:"RMS noise voltage",c:"one extra bit",v:"× ½"},
  {t:"rel",x:"Twice as many levels halve each step. The RMS noise voltage falls by $6.02$ dB."}],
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
 {t:"p",x:"An analog-to-digital converter (ADC) takes **samples**, snapshots of a signal at regular times."},
 {t:"p",x:"A wave can slip through extra cycles between snapshots and look like a slower wave in the recorded data."}]});

/* 1 · Rule in words → formula, Fill "below". There are f_s/f samples per cycle; f < f_s/2 gives more than two. */
rc98("adc-sampling",1,{p:[
 {t:"p",x:"For ordinary sampling of a band starting at zero, keep its highest frequency [[below]] the **Nyquist frequency**, half the sampling rate."},
 {t:"eq",lab:"Nyquist frequency",eq:"f_N = f_s / 2",cap:"samples evenly spaced in time",vars:[["f_N","Nyquist frequency"],["f_s","samples per second"]]},
 {t:"take",x:"That means more than two samples per cycle of the fastest component. Right at the limit, some phases can be missed."}]});

/* 2 · Legend → formula, no interaction. k rounds f/f_s to the nearest integer, leaving a distance at most f_s/2. */
rc98("adc-sampling",2,{p:[
 {t:"p",x:"A tone above Nyquist **folds back** to an apparent lower frequency called an **alias**."},
 {t:"vars",vars:[["f","input tone frequency"],["f_s","sample rate"],["k","whole number nearest to $f/f_s$"],["f_a","frequency seen in the samples"]]},
 {t:"eq",lab:"Alias frequency",eq:"f_a = |f − k f_s|",cap:"uniform samples of a real tone"},
 {t:"take",x:"The absolute difference falls between zero and the Nyquist frequency, including the endpoints."}]});

/* 3 · Worked comparison, Guess (equivalent backward step). |7−10| = 3 kHz; 7/10 = 1−3/10 and cos(2πn−θ) = cos θ; 1−(7+1)/10 = 2/10. */
rc98("adc-sampling",3,{p:[
 {t:"p",x:"Take a 7 kHz cosine sampled at 10 kHz. The first sample is at a positive peak."},
 {t:"p",x:"A forward step of 7/10 of a cycle lands at the same point as a backward step of 3/10. A full cycle brings you back to where you started."},
 {t:"step",f:"|7 kHz − 10 kHz|",v:"3",u:"kHz",fin:1},
 {t:"take",x:"A 3 kHz cosine starting at its positive peak steps forward by 3/10. Cosine has the same value at opposite angles, so the samples match."}],
 g:{at:1,q:"The fast cosine advances 7/10 of a cycle per sample. Which backward step lands at the same point?",o:[
  ["7/10 of a cycle",0,"Reversing the same step takes you the other way. The two matching steps must add up to one cycle."],
  ["3/10 of a cycle",1,"A forward step of 7/10 plus a forward step of 3/10 makes a full cycle."],
  ["1/10 of a cycle",0,"Adding 1/10 to 7/10 leaves you 2/10 short of a full cycle."]]}});

/* 4 · Process chain, Guess (filter before sampling). */
rc98("adc-sampling",4,{p:[
 {t:"p",x:"A high-frequency tone can land inside the band you want to measure. A **low-pass filter** lets low frequencies through and reduces high ones."},
 {t:"p",x:"An **anti-alias filter** goes in the analog path **before** sampling. A digital filter would see an in-band tone and its alias at the same frequency."},
 [{t:"chain",items:["Sensor","Amp","Low-pass filter"],hl:2},
  {t:"chain",items:["Hold","Quantize","Digital filter"],hl:0}],
 {t:"p",x:"Here the amplifier scales the signal before filtering. The **sample-and-hold** freezes the voltage and the **quantizer** assigns a code."}],
 g:{at:1,q:"Where can that filter remove the original fast tone?",o:[
  ["Before sampling",1,"The unwanted tone is still at its original high frequency, where the low-pass filter can attenuate it."],
  ["After sampling",0,"The unwanted tone may already have the same frequency as the wanted signal. Filtering there would affect both."]]}});

/* 5 · Workplace terms, Fill "more room". For a band from zero to B, f_s = 10B gives f_N = 5B. */
rc98("adc-sampling",5,{p:[
 {t:"p",x:"“That **spur** is folding back” means an unwanted tone in the data may have come from above Nyquist."},
 {t:"p",x:"A filter's **corner frequency** marks its turn toward stronger attenuation. A higher sample rate gives the filter [[more room]] to make that turn."},
 {t:"take",x:"For a band starting at zero, its **bandwidth** is its highest frequency. Sample at ten times that and Nyquist sits at five times that, leaving a wide gap for the filter."}]});

/* ---------- adc-architectures · SAR, sigma-delta, flash ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-architectures",0,{p:[
 {t:"p",x:"An analog-to-digital converter (ADC) turns voltages into numbers. Its **architecture** is how the circuit does the conversion."},
 {t:"p",x:"Designers trade off speed, resolution and the time between taking a sample and getting its result."}]});

/* 1 · Process chain, Guess (reject the trial bit). N binary choices can distinguish 2^N codes, so a basic SAR needs N trials. */
rc98("adc-architectures",1,{p:[
 {t:"p",x:"A **successive approximation register** (SAR) converter tries bits from largest to smallest. A **comparator** tells it which voltage is higher."},
 {t:"p",x:"If the trial voltage is too high, the SAR clears that bit. Each comparison halves the remaining range. That's a **binary search**."},
 {t:"chain",items:["Try","Compare","Decide"],hl:2},
 {t:"p",x:"A basic SAR makes one comparison per bit. Each conversion starts fresh once the new input has settled."}],
 g:{at:1,q:"The trial voltage is higher than the input. What happens to that trial bit?",o:[
  ["Keep it",0,"Keeping it would choose the upper half even though the input is below the trial voltage."],
  ["Clear it",1,"Keeping the bit would leave the trial voltage too high. Clearing it keeps the lower half of the range."]]}});

/* 2 · Process chain, Fill "across". A one-bit quantizer has 2^1 = 2 levels. A 24-bit output word is a nominal precision-ADC specification. */
rc98("adc-architectures",2,{p:[
 {t:"p",x:"A **sigma-delta** ADC, also called delta-sigma, takes many samples per output reading. Its **quantizer** rounds each internal reading to a level. One bit gives two levels."},
 {t:"p",x:"The converter pushes much of the rounding noise to higher frequencies. A digital filter combines readings [[across]] time to suppress that noise."},
 {t:"chain",items:["Sample","Filter","Output"],hl:1},
 {t:"p",x:"Because the filter includes past readings, it needs time to settle after an input change."},
 {t:"p",x:"Precision parts can report 24-bit words at low rates. The noise level determines how many bits are useful."}]});

/* 3 · Legend → formula, Fill "in parallel". C = 2^N − 1; 2^8 − 1 = 255. With one extra bit, C′ = 2C + 1. */
rc98("adc-architectures",3,{p:[
 {t:"p",x:"A **flash** converter puts a comparator at every boundary between codes. The tests run [[in parallel]]."},
 {t:"eq",lab:"Comparators for full flash",eq:"C = 2^N − 1",cap:"one comparator per interior code boundary",vars:[["C","number of comparators"],["N","resolution in bits"]]},
 {t:"vt",l:"8-bit full-flash design",v:"255",u:"comparators"},
 {t:"take",x:"The results arrive together, so conversion is fast. Each extra bit more than doubles the comparator count, making high-resolution full flash costly."}]});

/* 4 · Compare pair, Guess (pipelined stages overlap). */
rc98("adc-architectures",4,{p:[
 {t:"p",x:"SAR spends time on trials. Sigma-delta uses many samples per output. Full flash spends hardware on parallel comparisons."},
 {t:"p",x:"A **pipeline** converter splits the work among stages. When the first stage frees up, it can take another sample while later stages finish the first one."},
 {t:"take",x:"In the textbook comparison, **throughput** (output samples per second) is highest for flash, then pipeline, then SAR, then low-rate precision sigma-delta. Actual devices can overlap."}],
 g:{at:1,q:"In a staged converter, which stages must be free before the first one can accept another sample?",o:[
  ["Only the first",1,"Different stages can work on different samples at the same time."],
  ["All of them",0,"That would make the stages wait between samples. A pipeline can overlap their work."]]}});

/* 5 · Workplace terms, no interaction. One gigasample per second is 10^9 samples/s. */
rc98("adc-architectures",5,{p:[
 {t:"p",x:"“Use a SAR if you're **muxing** channels.” A multiplexer selects which sensor feeds the ADC. A SAR can start fresh once the new input settles."},
 {t:"p",x:"“Mind the **filter settling**.” After a channel switch, a sigma-delta filter can still include readings from the previous channel."},
 {t:"p",x:"“Flash is overkill.” Its speed can be worth the hardware at rates measured in billions of samples per second."}]});

/* ---------- adc-enob · ENOB and real resolution ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-enob",0,{p:[
 {t:"p",x:"An analog-to-digital converter (ADC) reports voltages as codes. The number of bits on its box tells you how many codes it has."},
 {t:"p",x:"Real measurements also contain random variation and unwanted changes to the waveform. Those can limit the precision you get."}]});

/* 1 · Terms, Fill "combined". SINAD uses the signal power divided by the sum of noise and distortion powers, expressed in dB. */
rc98("adc-enob",1,{p:[
 {t:"p",x:"**Noise** is unwanted variation. **Distortion** changes the shape of the signal, for example by adding tones at multiples of its frequency."},
 {t:"p",x:"The **signal-to-noise-and-distortion ratio** (SINAD), in decibels (dB), compares signal power with the [[combined]] power of noise and distortion."},
 {t:"take",x:"Both random noise and distortion count against SINAD. SNR, the signal-to-noise ratio, counts noise alone."}]});

/* 2 · Legend → formula → value row, no interaction. Invert SINAD ≈ 6.0206N + 1.7609 dB; (74 − 1.76)/6.02 = 12.00 bits. */
rc98("adc-enob",2,{p:[
 {t:"p",x:"The **effective number of bits** (ENOB) is the resolution an ideal ADC would need to match the measured SINAD."},
 {t:"eq",lab:"Effective number of bits",eq:"ENOB = (S − 1.76)/6.02",cap:"full-scale sine test",vars:[["S","measured SINAD in dB"]]},
 {t:"vt",l:"SINAD of 74 dB",v:"12.0",u:"bits"}]});

/* 3 · Definition, Guess (a stronger largest spur worsens SFDR at fixed total unwanted power). SFDR uses signal/spur power; a larger divisor lowers the ratio. */
rc98("adc-enob",3,{p:[
 {t:"p",x:"A **spur** is an unwanted tone. The **spurious-free dynamic range** (SFDR) is how far the strongest spur sits below the signal, measured in dB."},
 {t:"p",x:"With the signal fixed, making the strongest spur larger shrinks that gap, even if the total unwanted power stays the same."},
 {t:"take",x:"SINAD tracks the combined unwanted power. SFDR matters when a single false tone could be mistaken for a real signal."}],
 g:{at:1,q:"Fix the signal and total unwanted power. The strongest spur takes a bigger share. What happens to SFDR?",o:[
  ["It shrinks",1,"The signal stays fixed while the largest unwanted tone grows, bringing the two levels closer."],
  ["It stays the same",0,"The total unwanted power stays fixed, but the strongest spur now carries more of it."]]}});

/* 4 · Compare pair, Fill "lower". Usual Gaussian-noise convention: peak-to-peak ≈ 6.6σ, so log2(6.6) = 2.722 bits. */
rc98("adc-enob",4,{p:[
 {t:"p",x:"**Effective resolution** takes the base-two log of input range divided by RMS noise. Root mean square (RMS) measures typical noise size."},
 {t:"p",x:"**Noise-free resolution** uses the spread between the low and high noise limits, called peak-to-peak noise. This gives a [[lower]] bit count."},
 {t:"p",x:"The bit loss is the base-two log of the noise ratio. Each doubling costs one bit."},
 [{t:"pc",l:"Peak-to-peak noise",c:"common Gaussian convention",v:"≈ 6.6 × RMS"},
  {t:"pc",l:"Noise-free resolution",c:"vs. effective resolution",v:"−2.72 bits"}]]});

/* 5 · Scaling, Guess (RMS noise halves). Four independent samples give σ/√4 = σ/2; log2(2) = 1 bit. */
rc98("adc-enob",5,{p:[
 {t:"p",x:"**Oversampling** takes readings faster than the signal bandwidth requires. Average nearby samples while the signal level is effectively steady."},
 {t:"p",x:"With equally noisy, independent readings, averaging divides RMS noise by the square root of the sample count. Four readings halve it."},
 {t:"take",x:"Halving RMS noise gains one bit at the same input range. An error repeated in every reading stays in the average."}],
 g:{at:1,q:"Average four equally noisy readings with independent errors. How does the RMS noise change?",o:[
  ["One quarter",0,"That is the change in noise power. RMS noise amplitude falls by the square root of that factor."],
  ["One half",1,"Independent noise powers add, so the RMS of the average falls by the square root of the sample count."]]}});

/* 6 · Workplace terms, no interaction. 16 bits and about 13 ENOB are illustrative nominal and measured resolutions. */
rc98("adc-enob",6,{p:[
 {t:"p",x:"“It's a 16-bit part but our sine test gives about 13.” The output word has 16 bits. The measured SINAD matches an ideal ADC with about 13 bits."},
 {t:"p",x:"Ask for the ENOB at your input frequency. For a slow measurement, check whether the datasheet quotes effective or noise-free bits."}]});

/* ---------- adc-driving · Driving a SAR input ---------- */
/* 0 · Plain text, no interaction. */
rc98("adc-driving",0,{p:[
 {t:"p",x:"An analog-to-digital converter (ADC) turns a voltage into a code."},
 {t:"p",x:"A **successive approximation register** (SAR) ADC holds the sample while finding its code one bit at a time."},
 {t:"p",x:"Its **driver** is the circuit that feeds it. The input must **settle**, or get close enough to the intended voltage, before the ADC holds the sample."}]});

/* 1 · Plain text, Fill "briefly". */
rc98("adc-driving",1,{p:[
 {t:"p",x:"A switch connects the input to a **sampling capacitor**, which stores the sample voltage."},
 {t:"p",x:"When the switch closes, current [[briefly]] flows as the voltage on the capacitor moves toward the input voltage."},
 {t:"take",x:"This short surge, called **charge kickback**, can disturb the voltage right at the ADC pin."}]});

/* 2 · Process chain, Guess (the nearby capacitor supplies the initial charge). */
rc98("adc-driving",2,{p:[
 {t:"p",x:"Put a small **RC network**, a series resistor and a capacitor to ground, at the ADC input pin."},
 {t:"p",x:"The local capacitor supplies much of the initial charge. The driver amplifier then refills it through the resistor."},
 {t:"chain",items:["Close","Cap feeds","Refill"],hl:1},
 {t:"p",x:"**Acquisition** is the time the switch stays closed to take the sample. The capacitor voltage must settle before the switch opens."}],
 g:{at:1,q:"In that circuit, what acts as the local charge reservoir right at the pin?",o:[
  ["Series resistor",0,"The resistor limits the current between the amp and pin. The capacitor stores the charge."],
  ["Local capacitor",1,"It stores charge at the input pin and can supply it when the sampling switch closes."]]}});

/* 3 · Legend → formula → value rows, no interaction. Full-scale step error e^(−t/τ) ≤ 1/2^(N+1); (12+1)ln 2 = 9.011; (16+1)ln 2 = 11.78. The simple RC demo uses τ = RC. */
rc98("adc-driving",3,{p:[
 {t:"p",x:"During acquisition, let the input settle within half an LSB, or half a code step."},
 {t:"vars",vars:[["t","acquisition time"],["τ","settling time constant (resistance × capacitance for a simple RC)"],["N","ADC bits"],["ln","natural logarithm"]]},
 {t:"eq",lab:"Minimum settling time",eq:"t/τ ≥ (N + 1) ln 2",cap:"full-scale step, single-time-constant settling"},
 [{t:"vt",l:"12-bit ADC",v:"t ≥ 9.01 τ",u:""},
  {t:"vt",l:"16-bit ADC",v:"t ≥ 11.8 τ",u:""}]]});

/* 4 · Compare pair, Guess (the filter response shifts with input voltage). Filter corner f_c = 1/(2πRC) for an ideal single-pole RC. */
rc98("adc-driving",4,{p:[
 {t:"p",x:"C0G and X7R are types of ceramic capacitors. An X7R's capacitance, how much charge it stores per volt, can change with the voltage across it."},
 {t:"p",x:"That changes the filter's **corner frequency**, where it begins to roll off. The filter then shapes different parts of a wave differently and adds distortion."},
 {t:"take",x:"With C0G, capacitance stays much steadier as voltage changes, keeping the filter response more constant."}],
 g:{at:1,q:"If the X7R capacitance changes as the input swings, what happens to the RC filter's corner?",o:[
  ["It can shift",1,"Both the resistor and capacitor set the corner, so changing capacitance moves it."],
  ["It stays fixed",0,"A fixed resistor alone doesn't fix the corner. The capacitance matters too."]]}});

/* 5 · Process chain, no interaction. */
rc98("adc-driving",5,{p:[
 {t:"p",x:"The **reference** sets the voltage scale used during the bit trials. Each trial can draw a short burst of charge from the reference pin."},
 {t:"p",x:"If the pin voltage briefly falls, or **droops**, the trial levels shift and codes can be wrong, including near the top of the range."},
 {t:"take",x:"A local capacitor supplies charge at the pin. A **reference buffer** is an amplifier that helps keep the reference steady while supplying current."}]});

/* 6 · Workplace terms, Fill "more time". */
rc98("adc-driving",6,{p:[
 {t:"p",x:"“Is the driver settling in the acquisition window?” If the input is still far from its target when the switch opens, the circuit needs [[more time]] to recover."},
 {t:"p",x:"Lengthen acquisition if you can, or choose a driver that settles faster after kickback."},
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
 {t:"take",x:"The tools build the registers and the logic paths that connect them. Those paths can operate at the same time."}]});

/* 2 · Terms → value row, Guess (16 storage bits for a four-input, one-output LUT). There are 2^4 = 16 input patterns, each with one output bit. */
rc98("logic-fpga-flow",2,{p:[
 {t:"p",x:"**Synthesis** turns RTL into a **netlist**, a list of cells and connections. A **flip-flop** is a common FPGA cell that stores one bit on a clock edge."},
 {t:"p",x:"Another common cell is a **lookup table** (LUT). A single-output LUT stores one result bit per input pattern."},
 {t:"vt",l:"4 inputs, 1 output",v:"16",u:"stored bits"},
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
 {t:"p",x:"A functional **simulation** runs the RTL in software. A **testbench** tries example inputs and checks the results. A **reset** puts the circuit in a known state."},
 {t:"p",x:"Test reset in simulation first. A small test can catch bugs before the tools spend time building the physical design."},
 [{t:"chain",items:["RTL","Simulate","Synthesize"],hl:1},
  {t:"chain",items:["Place","Route","Check timing"],hl:2}],
 {t:"p",x:"When timing passes, generate the bitstream."}],
 g:{at:1,q:"Which observation can functional simulation give you before synthesis?",o:[
  ["A reset keeps an old value",1,"A testbench can trigger a reset and compare the resulting value with the expected starting state."],
  ["A routed wire is too slow",0,"That result needs a placed and routed design. Functional simulation exercises what the RTL does."]]}});

/* 6 · Workplace terms, no interaction. */
rc98("logic-fpga-flow",6,{p:[
 {t:"p",x:"“It passes in sim but we haven't closed timing.” The simulated cases behaved as expected. The physical design still misses a timing requirement."},
 {t:"p",x:"“Synthesis inferred a latch.” A latch follows its input while enabled and holds it otherwise. It can appear when logic leaves an output without a new value in some cases."},
 {t:"p",x:"“Flash the new bitstream” means load the new configuration, often through the board's configuration memory."}]});

/* ---------- logic-timing · Setup, hold and slack ---------- */
/* 0 · Plain text, no interaction. */
rc98("logic-timing",0,{p:[
 {t:"p",x:"A clock sets when a circuit stores its next value. A **clock edge** is when that clock changes state."},
 {t:"p",x:"Signals take time to travel. One **clock period** is the time between successive active edges. It must leave enough time for the next value to arrive."}]});

/* 1 · Terms, Fill "before". */
rc98("logic-timing",1,{p:[
 {t:"p",x:"A **flip-flop** captures a bit at its active clock edge, usually when the clock rises."},
 {t:"p",x:"Its input must be stable [[before]] the edge. The required interval is the **setup time**."},
 {t:"p",x:"The input must also stay stable just after the edge. That required interval is the **hold time**."}]});

/* 2 · Legend → formula, no interaction. The next edge at T must be t_s or more after arrival t_cq + t_L. */
rc98("logic-timing",2,{p:[
 {t:"p",x:"A launching flip-flop sends a new value. The receiving flip-flop needs it in time for the next clock edge."},
 {t:"vars",vars:[["T","clock period"],["t_{cq}","clock-to-output delay of the launching flip-flop"],["t_L","delay through logic and wiring"],["t_s","setup time at the receiver"]]},
 {t:"eq",lab:"Register-to-register setup",eq:"T ≥ t_{cq} + t_L + t_s",cap:"shared clock with aligned edges, worst-case data delays"}]});

/* 3 · Formula → value row, Guess (setup slack negative for late arrival). 10−10.3 = −0.300 ns; 1/(10.3 ns) = 97.09 MHz. */
rc98("logic-timing",3,{p:[
 {t:"p",x:"**Setup slack** is the required arrival time minus the actual arrival time. Zero or positive meets the setup check."},
 [{t:"p",x:"Equivalently, subtract the total time needed, including setup, from the clock period."},
  {t:"step",f:"10.0 ns − 10.3 ns",v:"−0.300",u:"ns"}],
 [{t:"eq",lab:"Setup-limited clock rate",eq:"f_{max} = 1/T_{min}",cap:"single aligned clock, worst path with delays fixed",vars:[["f_{max}","highest clock frequency"],["T_{min}","shortest period setup allows"]]},
  {t:"vt",l:"Limiting path needs 10.3 ns",v:"97.1",u:"MHz"}]],
 g:{at:1,q:"The clock gives 10.0 ns, but a path needs 10.3 ns including setup. What is its setup slack?",o:[
  ["+0.300 ns",0,"That subtracts the available time from the needed time. Setup slack is available time minus needed time."],
  ["−0.300 ns",1,"The path needs more time than the clock allows, so the difference is negative."]]}});

/* 4 · Compare pair, Guess (short-path hold check is unaffected by raising period). The same-edge hold check compares minimum data delay against t_hold; period cancels. */
rc98("logic-timing",4,{p:[
 {t:"p",x:"The **hold** check asks whether a new value launched on this edge arrives too soon at the receiver. Both flip-flops use that same edge."},
 {t:"p",x:"Increasing the period moves the next edge. This hold check still uses the same edge, so its margin stays the same."},
 {t:"take",x:"Adding data delay can fix hold by making the signal arrive later. That costs setup margin, so check setup again."}],
 g:{at:1,q:"Slow the shared clock while keeping its paths and delays the same. What happens to this hold margin?",o:[
  ["It stays the same",1,"Both sides use the same edge. Moving the next edge doesn't change this check."],
  ["It grows",0,"A longer period gives setup more time. This hold check uses the capture edge that already happened."]]}});

/* 5 · Workplace terms, Fill "splits". −200 ps × (1 ns / 1000 ps) = −0.200 ns. */
rc98("logic-timing",5,{p:[
 {t:"p",x:"“Worst setup slack is minus 200 ps” means the least slack of all the setup checks is −0.200 ns. At that path, the data misses its setup deadline."},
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
 {t:"p",x:"For each equal increment of settling time, the chance the output is still unsettled falls by about the same **factor**. That's exponential decay."},
 {t:"take",x:"With the same clocks, input activity and hardware, the **mean time between failures** (MTBF) grows exponentially with settling time."}],
 g:{at:1,q:"For equal increments of extra time, how does the chance of still being unsettled fall?",o:[
  ["By a fixed factor",1,"The unresolved fraction decays exponentially, so equal time increments multiply it by the same fraction."],
  ["By a fixed amount",0,"That would be a straight-line decrease. With more time, the same fraction comes off a smaller remaining probability."]]}});

/* 3 · Process chain, Fill "receiving". Two stages give roughly one receiving period between active edges, less propagation and setup overhead. */
rc98("logic-cdc",3,{p:[
 {t:"p",x:"A **synchronizer** can transfer a single bit that stays valid long enough to be sampled. Use two flip-flops in a row on the [[receiving]] clock."},
 {t:"chain",items:["Input","Flop 1","Flop 2"],hl:2},
 {t:"p",x:"The first can go metastable. It gets just under one period of the receiving clock to settle before the second samples it."},
 {t:"take",x:"A short pulse can pass entirely between edges. Use a different crossing circuit if every pulse must be captured."}]});

/* 4 · Worked comparison, Guess (independent synchronizers can produce a mixed word). 011 XOR 100 = 111, so all 3 bits change; 000 takes the old high bit and the new low bits. */
rc98("logic-cdc",4,{p:[
 {t:"p",x:"A **bus** is several bits treated as one word. Try crossing a binary counter that steps from $011$ to $100$, using a separate synchronizer for each bit."},
 {t:"p",x:"All three bits change. If the two rightmost bits update before the leftmost bit, the receiver can see $000$ for a cycle."},
 {t:"take",x:"The bits can arrive on different cycles, so the receiver can see a mixed word from a different count."}],
 g:{at:1,q:"Which value can appear even though it wasn't sent in that step?",o:[
  ["011",0,"That's the old value, so it was sent. Borrowing some bits from the new value can create a third word."],
  ["000",1,"It combines the old high bit with the two new low bits. Separate synchronizers can capture the changes on different cycles."],
  ["100",0,"That's the new value, so it was sent. A mixture is possible while only some of the bits have updated."]]}});

/* 5 · Compare cases, Guess (one bit changes in adjacent Gray counts). Gray encoding g = b XOR (b >> 1): binary 011 → Gray 010 and binary 100 → Gray 110; their XOR is 100. */
rc98("logic-cdc",5,{p:[
 {t:"p",x:"The binary count can change several bits at once. Try a different code to help a receiver distinguish adjacent counts."},
 {t:"p",x:"With **Gray code**, exactly one bit changes per step. Synchronize the bits and limit differences in their travel times so successive changes reach the receiver in order."},
 [{t:"p",x:"A **handshake** holds a word steady until the receiver acknowledges it."},
  {t:"p",x:"For a stream, an **asynchronous FIFO** is a first-in, first-out queue with separate read and write clocks. Its pointers (queue positions) can cross in Gray code."}]],
 g:{at:1,q:"How many bits should change per step to avoid a mixed word between adjacent counts?",o:[
  ["Exactly one",1,"When the changing bit resolves, either state gives a valid word for that step."],
  ["Two or more",0,"With multiple changing bits, the receiver could see a mix. Gray code avoids that on each adjacent step."]]}});

/* 6 · Workplace terms, Fill "as a group". */
rc98("logic-cdc",6,{p:[
 {t:"p",x:"“Don't double-flop a bus” means transfer the bits [[as a group]] so the receiver captures a word the sender actually sent."},
 {t:"p",x:"A **clock-domain crossing** (CDC) checker flags unsafe transfers. To **assert reset** is to force a known state. Reset can assert immediately, without waiting for a clock edge."},
 {t:"take",x:"**Release reset** on the receiving clock so its registers resume together."}]});
