/* ===== Measurement and data · in-place question fixes ===== */

qfix("daq-chain",0,/^Put the measurement chain in order, starting from the physical world\.$/,q=>{
 q.q="This system saves scaled values. Put its measurement stages in order, starting from the physical world.";
 q.why="Sense the quantity, prepare the electrical signal, digitize it, scale the counts to physical units, then save the values.";
});
qfix("daq-chain",1,/^Match each term to its meaning\.$/,q=>{
 q.pairs[0][1]="Turns a physical quantity into an electrical change";
 q.pairs[1][1]="Electrical input supplied to a sensor so it can give a reading";
 q.why="The transducer responds to the quantity. Excitation is the electrical input it may need. The channel is the measurement path, and the sample rate is how often it reads.";
});
qfix("daq-chain",2,/^A type K thermocouple makes about 41 µV per °C\./,q=>{
 q.q="A type K thermocouple gives about 41 µV per °C of temperature difference. Over a 100 °C span, what helps it use more of a 0–3.3 V ADC range?";
 q.why="The voltage span is 4.10 mV, about 0.124% of full scale. Gain makes that span larger. Attenuation makes it smaller, faster sampling changes timing, and a high-pass filter can remove the steady signal.";
});
qfix("daq-chain",3,/^“We take a thousand readings every second\.”$/,q=>{
 q.q="“On this channel, we take a thousand readings every second.”";
 q.why="1,000 readings per second is a 1 kHz sample rate. Bandwidth and the smallest resolvable change describe other limits. A bit rate also needs the number of bits per reading.";
});
qfix("daq-chain",4,/^“Channel 3 is railed\.”$/,q=>{
 q.wrong[1]="Its reading is drifting slowly";
 q.why="The reading is pinned at the high or low limit. Railed refers to a voltage limit. It tells you nothing about the cable mount, the direction of drift or the sample rate.";
});

qfix("data-sample-rate",0,/^Eight channels of 16-bit data at 1 kHz each/,q=>{
 q.q="Eight channels log 16-bit samples at 1 kHz each for one hour. With no headers, timestamps or compression, how large is the file in decimal MB?";
 q.why="8 channels × 2 bytes per sample × 1,000 samples per second per channel × 3,600 s = 57,600,000 bytes, or 57.6 MB.";
});
qfix("data-sample-rate",1,/^You want to see the shape of a 100 Hz vibration waveform/,q=>{
 q.q="You join the recorded points on a plot to inspect a 100 Hz sine wave. Which rate will show its shape most clearly?";
 q.why="1 kHz gives 10 samples per cycle. At 100 or 200 Hz you can miss whole parts of the cycle repeatedly. At 210 Hz there are only 2.10 samples per cycle, too few for a clear plot of the peaks.";
});
qfix("data-sample-rate",2,/^A multiplexed DAQ card runs at 100 kS\/s/,q=>{
 q.q="A multiplexed DAQ card takes 100 kS/s total, divided evenly among four channels. What rate does each channel get?";
 q.why="Each channel gets one quarter of the total. 100 kS/s ÷ 4 = 25.0 kS/s per channel.";
});
qfix("data-sample-rate",3,/^Two accelerometers are read by a multiplexed ADC\./,q=>{
 q.q="One ADC samples two accelerometers in turn. If you treat the readings as simultaneous, what error can you see when comparing the waveforms?";
 q.why="One channel is sampled later in the cycle, making it appear phase-shifted. The time delay alone does not multiply the voltage, add a constant offset or double the noise.";
});
qfix("data-sample-rate",4,/^“We need simultaneous sampling on these channels\.”$/,q=>{
 q.why="Sample at the same instant so you can compare timing. Separate ADCs or circuits that hold each input can do that. Gain and file choice are separate, and one shared ADC alone reads inputs in turn.";
});

qfix("cond-amplify",0,/^A sensor outputs 0 to 10 mV\./,q=>{
 q.q="A sensor spans 0–10 mV. The ADC accepts 0–3.0 V. What linear gain with zero offset maps those endpoints exactly?";
 q.why="Divide the desired span by the original: 3.0 V ÷ 0.010 V = 300.";
});
qfix("cond-amplify",1,/^A 0 to 10 mV signal goes straight into a 12-bit ADC/,q=>{
 q.wrong=["About 124","About 41","About 3"];
 q.why="There are 4,096 codes. One step is 3.3 V ÷ 4,096 = 0.806 mV, so 10 mV spans about 12 steps. 124 shifts the decimal a place, 41 assumes a 1 V range, and 3 uses 10 bits.";
});
qfix("cond-amplify",2,/^An amplifier has a CMRR of 80 dB\./,q=>{
 q.q="An amplifier has 80 dB of CMRR at the interference frequency. Both inputs stay in range and share a 1.00 V shift. What is the equivalent error at the input?";
 q.why="The gain ratio is 10^(80/20) = 10,000. Divide the shared shift by that ratio to get the equivalent input error: 1.00 V ÷ 10,000 = 100 µV.";
});
qfix("cond-amplify",3,/^What happens if the gain is set too high\?$/,q=>{
 q.q="An amplifier's gain pushes the signal peaks beyond the ADC's input range. What happens to the recorded waveform?";
 q.why="The ADC reports its limit for values beyond its range, flattening the peaks. Overload alone sets neither the signal-to-noise ratio, the ADC's code step nor its sample rate.";
});
qfix("cond-amplify",4,/bottom tenth of the ADC range/,q=>{
 q.why="One tenth of the range spans one tenth of the codes, about 3.32 fewer bits across the signal. Suitable gain before conversion uses more codes. The quote implies neither clipping, a small reference range nor a slow sample rate.";
});

qfix("cond-bridge",0,/^Quarter bridge, Vex = 10 V/,q=>{
 q.q="A balanced quarter bridge uses 10.0 V excitation and a gauge factor of 2.00. At 500 µε, what is the small-strain output magnitude?";
 q.why="500 µε is 0.000500 strain. The output magnitude is approximately 10.0 V × 2.00 × 0.000500 ÷ 4 = 2.50 mV.";
});
qfix("cond-bridge",1,/^A 350 Ω gauge with GF = 2 sees 1000 µε\./,q=>{
 q.q="At steady temperature, a 350 Ω gauge with gauge factor 2.00 stretches by 1,000 µε. By how much does its resistance rise?";
 q.why="1,000 µε is 0.00100 strain. Multiply by the gauge factor and starting resistance: 350 Ω × 2.00 × 0.00100 = 0.700 Ω.";
});
qfix("cond-bridge",2,/^Compared with a quarter bridge at the same strain/,q=>{
 q.q="Four matched gauges feel equal strain magnitudes and are wired to add. At small strain and the same excitation, how does this full bridge compare with one active gauge?";
 q.why="Each gauge gives one equal contribution. One gives the quarter-bridge output, two double it, and four give four times that output. There are only four contributions.";
});
qfix("cond-bridge",3,/^Why use a bridge instead of measuring the gauge’s resistance directly\?$/,q=>{
 q.why="In a balanced bridge the midpoint voltages match before strain is applied. Subtracting them removes the nominal baseline. The gauge factor stays the same, and the signal can still contain noise or need amplification.";
});
qfix("cond-bridge",4,/go ratiometric/,q=>{
 q.why="At fixed load the bridge output tracks the excitation. Using that same voltage as the ADC reference makes their ratio steady. Gauge ratios and output dividers alone do not cancel excitation drift. Amplifier gain sets a separate scale.";
});

qfix("cond-grounding",0,/^A sensor is grounded at a machine/,q=>{
 q.why="A mains-frequency voltage between the grounds can add to a single-ended reading. Slow sampling can alias existing hum, and a low reference can clip a signal. Reversed thermocouple leads change its polarity.";
});
qfix("cond-grounding",1,/^A ground loop drives 2 A through a cable shield/,q=>{
 q.q="A ground loop drives 2.00 A through a cable shield with 50.0 mΩ of resistance. What voltage drops along the shield?";
 q.why="2.00 A × 0.0500 Ω = 0.100 V, or 100 mV. If the shield is also the single-ended signal return, this drop can appear in the measurement.";
});
qfix("cond-grounding",2,/^Wiring notes for a low-level, low-frequency sensor\./,q=>{
 q.q="The sensor and DAQ already share a path through protective earth. In this low-frequency setup, which wiring note adds a second ground path?";
 q.why="Bonding the shield at both ends adds a second path between chassis. A twisted pair, a differential input and routing away from interference do not themselves join the two grounds. Keep protective earth connected.";
});
qfix("cond-grounding",3,/disagree about what zero volts is/,q=>{
 q.why="Two different local ground voltages give a ground potential difference. Rejection is how an input suppresses shared pickup. A floating reference lacks a fixed tie, and crosstalk is coupling from another signal.";
});
qfix("cond-grounding",4,/^Which change best removes ground-loop hum from a measurement\?$/,q=>{
 q.q="Which input change directly reduces hum shared by both signal wires or breaks the loop through the recorder?";
 q.why="A differential input suppresses shared hum within range. Isolation can interrupt the loop. Another ground wire adds a path, gain can boost the hum, and averaging would act on the recorded data.";
});

qfix("cond-4-20",1,/^A 0 to 10 bar pressure transmitter/,q=>{
 q.q="A linear pressure transmitter maps 0–1.00 MPa to 4–20 mA. It outputs 16 mA. What is the pressure in MPa?";
 q.a=.750;
 q.unit="MPa";
 q.why="Subtract the 4 mA live zero, then divide by the 16 mA span. (16 − 4) ÷ 16 = 0.750, so the pressure is 0.750 MPa.";
});
qfix("cond-4-20",2,/^The receiver reads 0 mA from a 4–20 mA transmitter\./,q=>{
 q.ans="Loop current has been lost";
 q.why="An open wire, lost power or a failed transmitter can stop current. Zero on the measurement scale is 4 mA. A working transmitter that goes out of range can still send current, and a high reading is near the upper end.";
});
qfix("cond-4-20",3,/^Why does a 300 m cable not spoil a 4–20 mA reading\?$/,q=>{
 q.q="Why can a 4–20 mA transmitter send an accurate reading over a 300 m cable?";
 q.ans="It regulates current if the supply voltage is sufficient";
 q.wrong[1]="It raises the current as cable resistance increases";
 q.why="Wire resistance uses up some supply voltage. With enough left for the transmitter, it holds the same current through the whole loop. Neither negligible wire resistance, extra current nor propagation speed explains that.";
});
qfix("cond-4-20",5,/3\.6 milliamps on that loop/,q=>{
 q.q="A working loop uses a transmitter set to signal a fault at or below 3.6 mA. “We’re reading 3.6 milliamps on that loop.”";
 q.why="3.6 mA meets the configured fault threshold. The valid scale starts at 4 mA. An open wire would give 0 mA, and the shunt value affects the receiver voltage rather than the regulated current.";
});
