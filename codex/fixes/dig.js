/* Digital hardware question review, staged against b140. Keys and question types stay in place. */

/* adc-what#0 · 2^10 = 1024. Explain the three code-count distractors. */
qfix("adc-what",0,/^How many different codes can a 10-bit ADC report\?$/,q=>{
 q.why="Each bit has two states, so 2^10 = 1024 codes. 1000 only rounds that count. 512 is 2^9, one bit short. 100 treats the binary count like a decimal place value.";
});

/* adc-what#2 · The code-bin width is nominal. Inputs closer than one LSB can straddle a boundary. */
qfix("adc-what",2,/^Match each term to what it means\.$/,q=>{
 q.pairs=[["Resolution","Number of bits in the output code"],["LSB","Nominal voltage width of one code interval"],["Full scale","Upper input limit in this example"],["Reference","Voltage used to set the converter's scale"]];
 q.why="Resolution counts bits. One LSB is the nominal voltage per step. Full scale marks the top of the input range, and the reference sets the voltage scale.";
});

/* adc-what#3 · A same-bin width is different from a minimum detectable change. */
qfix("adc-what",3,/two voltages that are closer than about a millivolt/,q=>{
 q.q="“Each nominal code interval is about a millivolt wide.”";
 q.why="The LSB is the code step size. Offset shifts code boundaries. Full scale marks the top of the range. The noise floor describes background noise.";
});

/* adc-what#4 · 2^12 − 1 = 4095. The last bin starts below full scale in the ideal uniform-bin model. */
qfix("adc-what",4,/4095 no matter what I do/,q=>{
 q.q="“Our ideal 12-bit ADC spans zero to the reference voltage. A steady input keeps reading 4095.”";
 q.ans="The input is near the upper limit or above it";
 q.why="4095 is the highest code. It covers the last in-range interval and persists beyond the upper limit. Near zero gives a low code. Noise and sample rate do not set the top code.";
});

/* adc-quantization#1 · Ideal rounding: 5/1024 = 4.883 mV, half is 2.441 mV, RMS is 1.410 mV, twice is 9.766 mV. */
qfix("adc-quantization",1,/^A 10-bit ADC has a 5 V reference\./,q=>{
 q.q="An ideal 10-bit ADC spans 0 to 5 V and rounds an in-range input to the nearest level. What is the largest error magnitude on one reading?";
 q.ans="2.44 mV";
 q.wrong=["4.88 mV","1.41 mV","9.77 mV"];
 q.why="The code step is 5 V / 1024 = 4.88 mV. The largest error magnitude is half that, 2.44 mV. 1.41 mV is the RMS error for uniform rounding error. 9.77 mV uses two full steps.";
});

/* adc-quantization#2 · 2 × 20 log10(2) = 12.04 dB, with the same full-scale input. */
qfix("adc-quantization",2,/^Going from 12 to 14 bits/,q=>{
 q.q="For a full-scale sine, going from 12 to 14 bits improves the ideal SNR by about how much?";
 q.why="Each added bit gains 6.02 dB, so two bits gain 12.04 dB. 2 counts bits, 6 dB counts one added bit, and 24 dB would take four added bits.";
});

/* adc-quantization#3–4 · Specify the uniform error model and the dominant noise source. */
qfix("adc-quantization",3,/^One LSB is 1\.2 mV\./,q=>{
 q.q="One LSB is 1.2 mV, and the rounding error is spread evenly across a step. What is the RMS quantization noise?";
});
qfix("adc-quantization",4,/quantization-limited on this channel/,q=>{
 q.why="The step size sets the floor when rounding dominates. A quieter amplifier then helps little. Aliasing and reference drift are separate error sources. Smaller steps or averaging sufficiently uncorrelated errors can reduce noise.";
});

/* adc-sampling#1–4 · Distinguish analog filtering and the example chain from arbitrary processing order. */
qfix("adc-sampling",1,/^Where must an anti-alias filter go\?$/,q=>{
 q.q="Where must a filter go to keep an unwanted input tone from aliasing at the ADC's first sampling step?";
 q.ans="In the analog path, before sampling";
 q.why="The analog filter reduces the high tone while it is still at its original frequency. Firmware and filters after decimation see samples that may already contain the alias. The reference pin sets the scale, outside the signal path.";
});
qfix("adc-sampling",2,/^60 Hz mains hum leaks/,q=>{
 q.why="The tone folds to |60 − 50| = 10 Hz. 60 Hz is the original tone, 25 Hz is the Nyquist limit, and 110 Hz adds the sampling rate instead of folding into the 0–25 Hz band.";
});
qfix("adc-sampling",3,/^Put the signal chain in order, from the physical world to the data\.$/,q=>{
 q.q="In this example, the analog front end amplifies the sensor signal before filtering it. Put the full signal chain in order.";
});
qfix("adc-sampling",4,/3 kHz spur isn’t real/,q=>{
 q.why="Folding describes an above-Nyquist tone appearing at 3 kHz. Clipping changes a waveform, sensor resonance can create a real tone, and missing codes leave gaps in the converter output.";
});

/* adc-architectures#0–5 · Qualify basic architectures, nominal resolution and filter memory. */
qfix("adc-architectures",0,/^How many comparators does an 8-bit flash ADC need\?$/,q=>{
 q.q="How many comparators does an 8-bit full-flash ADC need?";
});
qfix("adc-architectures",1,/^A lab balance needs 24-bit readings/,q=>{
 q.q="A lab balance needs a low-noise ADC with a nominal 24-bit output at ten readings per second. Which architecture is the usual starting point?";
 q.why="Precision sigma-delta parts trade speed for low noise. Flash uses parallel comparators and pipeline overlaps stages for speed. A basic SAR starts each conversion fresh, which helps when switching inputs. Check measured noise bits separately from the output word length.";
});
qfix("adc-architectures",2,/^One ADC is switched rapidly between eight sensors\./,q=>{
 q.why="A basic SAR starts fresh once the new input settles. A sigma-delta filter may still include the last channel. A SAR still needs a reference and can draw input charge when it samples. Its advantage here is settling after a switch.";
});
qfix("adc-architectures",3,/^Rank these by typical top sample rate, fastest first\.$/,q=>{
 q.q="Rank the textbook architectures from highest to lowest throughput in the lesson's comparison.";
 q.why="Full flash compares in parallel, pipeline overlaps stages, SAR compares one bit at a time, and low-rate precision sigma-delta filters many internal samples per output. Real parts can overlap in speed.";
});
qfix("adc-architectures",4,/^How many comparison steps does a 12-bit SAR take per conversion\?$/,q=>{
 q.q="How many comparison steps does a basic 12-bit SAR take per conversion if it decides one bit per comparison?";
});
qfix("adc-architectures",5,/mind the settling when you switch channels/,q=>{
 q.ans="Its digital filter can still include readings from the old channel";
 q.why="The filter has memory. Wait for it to settle after the switch using the device's specified timing. The remark points to that filter history, separate from input-capacitor behavior, reference warm-up or comparator calibration.";
});

/* adc-enob#0–4 · State the full-scale sine test, the peak-to-peak convention and the independent-noise model. */
qfix("adc-enob",0,/^An ADC measures SINAD = 74 dB\./,q=>{
 q.q="An ADC measures SINAD = 74 dB with a full-scale sine. What is its ENOB?";
});
qfix("adc-enob",1,/^A 24-bit converter’s datasheet lists 21\.5 bits/,q=>{
 q.q="A 24-bit ADC reports 21.5 effective bits from RMS noise. If peak-to-peak noise is 6.6 times RMS, about how many noise-free bits is that?";
 q.why="Subtract log₂(6.6) ≈ 2.72 bits to get 18.8. 21.5 leaves the noise unchanged, 24 is the nominal word length, and 20.5 assumes the noise only doubles.";
});
qfix("adc-enob",2,/biggest false tone the converter creates is 90 dB/,q=>{
 q.wrong=["SNR is 90 dB.","SINAD is 90 dB.","The noise floor is 90 dB below the signal."];
 q.why="SFDR looks at the strongest spur. SNR uses total noise. SINAD uses total noise and distortion. The noise floor is the background level, which a single spur does not identify.";
});
qfix("adc-enob",3,/^Noise is random and white\./,q=>{
 q.q="You average 16 readings of a steady input. Their random errors are independent and have the same RMS size. About how many bits of effective resolution do you gain?";
 q.why="RMS noise drops by √16 = 4, giving log₂(4) = 2 bits. 4 is the noise ratio, 16 is the sample count, and 1 bit would come from averaging four readings.";
});
qfix("adc-enob",4,/16-bit part but we only get about 13 bits/,q=>{
 q.q="“It's a 16-bit part, but the full-scale sine test gives about 13 effective bits.”";
 q.why="The waveform's noise and distortion give the SINAD of an ideal 13-bit ADC. The test describes signal quality rather than disconnected pins, a different reference setting or a firmware bit shift.";
});

/* adc-driving#0–1 · Full-scale first-order steps need (N + 1) ln 2 time constants. */
qfix("adc-driving",0,/^How many time constants does a 12-bit input need/,q=>{
 q.q="A 12-bit ADC input settles with one time constant after a full-scale step. How many time constants does it need to get within half an LSB?";
});
qfix("adc-driving",1,/^A 16-bit SAR has a 500 ns acquisition time\./,q=>{
 q.q="A 16-bit SAR has 500 ns to acquire a full-scale step. For single-time-constant settling, what is the largest time constant that gets within half an LSB?";
 q.why="A 16-bit full-scale step needs 17 ln 2 ≈ 11.8 time constants, so 500 ns / 11.8 ≈ 42.4 ns. 500 ns allows only one time constant. 72 ns gives about 6.94, too few. 31 ns gives about 16.1, which is more than needed.";
});

/* adc-driving#2 · Settling needs a measurement or a stated model. Gain-bandwidth alone is insufficient. */
qfix("adc-driving",2,/^Front-end notes for a 16-bit, 1 MSPS SAR channel\./,q=>{
 q.q="These are validation notes for a precision SAR input. Which line fails the checks in this lesson?";
 q.lines=["Reference: stable during conversion","Driver: still two LSBs from target at acquisition end","Input capacitor: voltage-stable C0G type","Reference capacitor: fitted as the ADC datasheet specifies"];
 q.ans=q.lines[1];
 q.wrong=q.lines.filter((_,i)=>i!==1);
 q.why="Two LSBs is four times the half-LSB settling budget. A stable reference, a voltage-stable input capacitor and the recommended reference capacitor all support accurate conversion.";
});
qfix("adc-driving",3,/^Why is C0G preferred over X7R/,q=>{
 q.ans="Its capacitance is steadier as voltage changes";
 q.why="A steadier capacitance keeps the filter response steadier and reduces distortion. X7R offers higher capacitance per volume. The series resistor limits the current surge, and leakage does not cancel input bias.";
});
qfix("adc-driving",4,/reference droops during conversion/,q=>{
 q.wrong=["The reference is set too low between conversions","The reference shifts slowly as the board warms","The input driver clips before sampling"];
 q.why="Each bit trial can draw a burst of charge. A reference circuit that cannot supply it fast enough briefly sags. An incorrect setpoint or thermal drift shifts the scale, and clipping occurs in the signal path.";
});

/* logic-fpga-flow#0–4 · Clarify what simulation, synthesis and setup checks establish. */
qfix("logic-fpga-flow",0,/^Put the FPGA build flow in order\.$/,q=>{
 q.q="Put this FPGA build flow in order, with functional simulation before implementation.";
 q.why="Write the RTL, exercise it with test cases, then synthesize the cells and connections. Place and route the design, check timing, then generate the bitstream for the board.";
});
qfix("logic-fpga-flow",1,/^Match each term to its meaning\.$/,q=>{
 q.why="RTL describes the registers and their logic. A netlist lists cells and connections. A LUT stores results for input patterns. The bitstream configures the device.";
});
qfix("logic-fpga-flow",2,/^A 4-input LUT can implement any function of 4 inputs\./,q=>{
 q.q="How many result bits does a 4-input, single-output LUT store?";
 q.why="2^4 = 16 input patterns each need one result bit. 4 counts inputs, 8 counts patterns from three inputs, and 64 would store four bits per pattern.";
});
qfix("logic-fpga-flow",3,/^What does synthesis produce\?$/,q=>{
 q.why="Synthesis maps RTL to a netlist. The bitstream configures a placed and routed design, timing reports check delays, and waveforms come from simulation.";
});
qfix("logic-fpga-flow",4,/We haven’t closed timing yet/,q=>{
 q.q="“The timing report shows negative setup slack at our target clock.”";
 q.why="Negative setup slack means a data path needs more time than the target clock allows. That is a physical timing result, separate from simulation progress, clock-source choice or build scheduling.";
});

/* logic-timing#0–4 · Apply the aligned-clock setup and same-edge hold models explicitly. */
qfix("logic-timing",0,/^tcq = 0\.4 ns, logic delay = 4\.2 ns/,q=>{
 q.q="For an aligned-clock limiting path, clock-to-output is 0.4 ns, logic delay is 4.2 ns and setup time is 0.4 ns. What is the setup-limited maximum clock frequency?";
});
qfix("logic-timing",1,/^The clock period is 10 ns\. Data, including setup time, needs 8\.7 ns\./,q=>{
 q.q="The clock period is 10 ns. The data path needs 8.7 ns including setup time. What is the setup slack?";
});
qfix("logic-timing",2,/^A path has a hold violation\./,q=>{
 q.q="A path has a same-edge hold violation. If clock arrival times stay fixed, which change can fix it?";
 q.why="Data arrives too early, so add data delay and then recheck setup. Raising or lowering frequency moves the next edge. Removing logic can make the data arrive even earlier.";
});
qfix("logic-timing",3,/^At a 100 MHz target, the worst setup slack is −0\.3 ns\./,q=>{
 q.q="With a single aligned clock at 100 MHz, the worst setup slack is −0.3 ns. With the same delays, what is the approximate setup-limited clock frequency?";
 q.why="100 MHz gives 10 ns. The path needs 10.3 ns, so 1 / 10.3 ns = 97.1 MHz. 103 MHz goes in the wrong direction, 70 MHz overstates the loss, and 99.7 MHz subtracts a time directly from a frequency.";
});
qfix("logic-timing",4,/Worst negative slack is minus 200 picoseconds/,q=>{
 q.q="“The worst setup slack is minus 200 picoseconds.”";
 q.ans="The least slack among setup paths is a 0.200 ns shortfall";
 q.why="200 ps is 0.200 ns. The minus sign means the worst setup check misses its deadline. It gives neither a spare margin nor a clock shift at every flip-flop. A longer period can help a setup-limited path.";
});

/* logic-cdc#0–4 · Distinguish mixed words, same-edge capture and exponential settling. */
qfix("logic-cdc",0,/^An 8-bit binary counter crosses/,q=>{
 q.why="Different bits can be captured in different destination cycles, creating a mixed count. Uniform latency preserves the word. Area cost and reset behavior do not explain that loss of coherence.";
});
qfix("logic-cdc",2,/^Notes from a clock-domain-crossing review\./,q=>{
 q.lines=["A steady button level passes through a two-flop synchronizer","FIFO pointers have Gray encoding and timing-constrained synchronizers","12-bit sample bus is double-registered bit by bit into the 100 MHz domain","Reset asserts asynchronously and releases on the receiving clock"];
 q.ans=q.lines[2];
 q.wrong=q.lines.filter((_,i)=>i!==2);
 q.why="Independent synchronizers can deliver a mixed sample word. Use a FIFO or hold the whole word stable under a handshake. A steady single-bit level, properly synchronized Gray pointers and synchronous reset release address different crossings.";
});
qfix("logic-cdc",3,/^Giving a synchronizer twice as long to resolve/,q=>{
 q.q="Keep the same flip-flops, receiving clock and input toggle rate. In the usual model, how does mean time between failures grow with extra settling time?";
 q.ans="It grows exponentially";
 q.wrong=["It grows linearly","It grows as the square of the time","It stays about the same"];
 q.why="Equal time increments multiply MTBF by the same factor. Linear growth adds the same amount. A square-law has a changing multiplier for equal steps. A constant would ignore that more time lets more transitions settle.";
});
qfix("logic-cdc",4,/That flop can go metastable/,q=>{
 q.why="A data transition in the setup or hold window can leave the output between valid levels for a while. A missing clock, excess load or asserted reset describes a different fault.";
});
