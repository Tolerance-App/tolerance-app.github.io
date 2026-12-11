/* ===== v159 (2026-12-04): Codex content: Measurement and data, fixes for Measurement and data =====
   Staged by Codex (codex/README.md), reviewed by a second Codex pass, shipped by Claude with tools/ship_codex.py.
   Cards only add rc98 entries; fixes edit questions in place (ids and question order unchanged).
   Reports: origin/codex-cards-daq:codex/cards/daq.md */
try{FB.ver="b159"}catch(e){}

/* ======== cards · daq (from origin/codex-cards-daq, fe80a9c) ======== */
/* ===== Measurement and data · reveal cards staged against b142 =====
   All 39 cards in 6 lessons (rc98, format in v98.js; style catalogue in docs/LEARNING_DESIGN.md).
   Guess on 12 cards, Fill on 12, 15 with neither. Card indices below are zero-based. */

/* ---------- daq-chain · The measurement chain ---------- */
/* 0 · Plain text → process chain, Fill "before". */
rc98("daq-chain",0,{p:[
 {t:"p",x:"A data acquisition system (DAQ) records a physical quantity, such as temperature, as numbers a computer can use."},
 {t:"p",x:"The system prepares the sensor signal [[before]] turning it into numbers."},
 {t:"chain",items:["sense","condition","digitize","scale","store"],hl:3},
 {t:"p",x:"Conditioning prepares the signal. Digitizing turns it into numbers, and scaling expresses those numbers in physical units."}]});

/* 1 · Terms + Guess (a resistive sensor needs excitation to give a voltage reading). */
rc98("daq-chain",1,{p:[
 {t:"p",x:"A **transducer** turns a physical quantity into an electrical change. In a resistive temperature sensor, warming changes the sensor's resistance."},
 {t:"p",x:"To read that resistance as a voltage, drive a current through it. That electrical input is called **excitation**."}],
 g:{at:1,q:"With just a voltmeter connected, can this resistive sensor produce a temperature-dependent voltage of its own?",o:[
  ["Yes",0,"It changes resistance. A voltage drop across it requires current."],
  ["No",1,"Its resistance changes. Supply a current to turn that change into a voltage you can measure."]]}});

/* 2 · Rule in words → worked values + Guess. 41 µV/K × 100 K ≈ 4.10 mV; 600 × 4.10 mV ≈ 2.46 V. */
rc98("daq-chain",2,{p:[
 {t:"p",x:"A type K **thermocouple** uses two metals to produce a voltage from a temperature difference. A 100 °C span near room temperature gives roughly 4.10 mV."},
 {t:"p",x:"The **analog-to-digital converter** (ADC) turns voltage readings into numbers. Suppose its input range is 0–3.3 V."},
 {t:"p",x:"Amplify the voltage so it uses more of the input range. **Gain** is the factor the amplifier multiplies it by."},
 {t:"vt",l:"4.10 mV × 600",v:"2.46",u:"V"},
 {t:"p",x:"This is **signal conditioning**. It can also filter out unwanted frequencies or protect the input from voltage spikes."}],
 g:{at:2,q:"How should you change this voltage to use more of the converter's range?",o:[
  ["Amplify it",1,"Multiplying the signal by a gain greater than one makes it span more of the input range."],
  ["Attenuate it",0,"Attenuation makes the voltage smaller. The sensor already uses very little of the range."]]}});

/* 3 · Process in words, Fill "at regular intervals". */
rc98("daq-chain",3,{p:[
 {t:"p",x:"At a fixed **sample rate**, the ADC reads the conditioned voltage [[at regular intervals]]."},
 {t:"p",x:"The time between readings stays the same. Each reading is a **sample**, stored by the ADC as an integer called a **raw count**."},
 {t:"p",x:"Software multiplies counts by a scale factor and adds a starting value, or offset. This gives **engineering units**, such as kilopascals or degrees Celsius."}]});

/* 4 · Terms → value row, no interaction. 1 kHz = 1,000 Hz = 1,000 readings/s; usable baseband ends below 500 Hz by Nyquist. */
rc98("daq-chain",4,{p:[
 {t:"p",x:"A **channel** is one measurement path. Its **sample rate** is the number of readings it takes each second."},
 {t:"vt",l:"One channel · 1,000 readings/s",v:"1",u:"kHz"},
 {t:"p",x:"**Bandwidth** describes the span of usable signal frequencies. For a band starting at zero, sampling at 1 kHz puts the upper limit at 500 Hz. In practice the usable band ends below that."}]});

/* 5 · Terms in context, no interaction. Channel 3 is a label. */
rc98("daq-chain",5,{p:[
 {t:"p",x:"“Channel 3 is **railed**.” The reading is pinned at the high or low limit. The reading alone can't tell you how far the signal has gone past that limit."},
 {t:"p",x:"“What's the sample rate on the strain channels?” How often do we record how much the parts stretch?"},
 {t:"p",x:"“Raw counts or engineering units?” Check whether the file still holds the ADC integers or has been scaled."}]});

/* ---------- data-sample-rate · Choosing a sample rate ---------- */
/* 0 · Plain text, no interaction. */
rc98("data-sample-rate",0,{p:[
 {t:"p",x:"A **channel** is one measurement path, such as the input from one sensor. Its **sample rate** tells you how many readings it gets each second."},
 {t:"p",x:"Sample too slowly and fast changes can look slow or go unnoticed. Sample faster and the file grows."},
 {t:"take",x:"Pick a rate for the changes you need to see and the amount of data you can store."}]});

/* 1 · Rule in words → formula, Fill "more than twice". For a baseband signal, Nyquist limit = f_s/2; require f_max < f_s/2. */
rc98("data-sample-rate",1,{p:[
 {t:"p",x:"**Aliasing** is when sampling makes a fast oscillation look slower. An **anti-alias filter** reduces unwanted high frequencies before sampling."},
 {t:"p",x:"For a band starting at zero frequency, Nyquist's rule is to sample at [[more than twice]] the highest frequency left."},
 {t:"vars",vars:[["f_s","sample rate per channel"],["f_{max}","highest frequency in the filtered signal"]]},
 {t:"eq",eq:"f_s > 2 f_{max}",cap:"evenly spaced samples, signal band starts at zero"}]});

/* 2 · Rule → value row + Guess. 210/100 = 2.10 samples/cycle; 1,000/100 = 10. Rule of thumb: 10 × 100 Hz = 1 kHz. */
rc98("data-sample-rate",2,{p:[
 {t:"p",x:"A part vibrates in a 100 Hz sine wave. You want to see its peaks and timing by plotting the samples directly."},
 {t:"p",x:"Aim for about ten samples per cycle of the fastest wave you want to see. Just clearing Nyquist can leave a sparse plot."},
 {t:"vt",l:"Sample rate for 100 Hz vibration",v:"1",u:"kHz"}],
 g:{at:1,q:"Which rate will show the shape more clearly on a plot of the samples?",o:[
  ["210 Hz",0,"It clears Nyquist for this signal, but gives only 2.10 samples per cycle. A plot can miss the peaks."],
  ["1 kHz",1,"This gives ten samples per cycle and traces the peaks and timing more closely."]]}});

/* 3 · Worked example, no interaction. 16/8 = 2 B/sample; 8 × 2 × 1,000 = 16,000 B/s; × 3,600 = 57,600,000 B = 57.6 MB. */
rc98("data-sample-rate",3,{p:[
 {t:"p",x:"For uncompressed readings with no headers or timestamps, multiply the channel count, bytes per reading, readings per second per channel, and seconds."},
 {t:"giv",lab:"16-bit samples · one hour (3,600 s)",rows:[["","8","channels"],["","2","B per sample"],["","1,000","samples/s each"]]},
 {t:"step",f:"8 × 2 × 1,000",v:"16,000",u:"B/s"},
 {t:"step",f:"16,000 × 3,600",v:"57.6",u:"MB",fin:1},
 {t:"rel",x:"One MB is one million bytes."}]});

/* 4 · Rule in words → formula → value row, Fill "shared". 1 kS/s = 1,000 samples/s; 100 kS/s ÷ 4 = 25.0 kS/s per channel. */
rc98("data-sample-rate",4,{p:[
 {t:"p",x:"A **multiplexed** recorder switches one analog-to-digital converter (ADC) between inputs. The total, or **aggregate**, sample rate is [[shared]] by the channels."},
 {t:"vars",vars:[["f_{ch}","sample rate per channel"],["f_{tot}","aggregate sample rate"],["n","number of channels"]]},
 {t:"eq",eq:"f_{ch} = f_{tot} / n",cap:"each channel sampled equally often"},
 [{t:"vt",l:"100 kS/s · four channels",v:"25.0",u:"kS/s each"},
  {t:"rel",x:"One kS/s is 1,000 samples per second."}]]});

/* 5 · Timing comparison + Guess (sequential samples can make aligned waves appear offset). */
rc98("data-sample-rate",5,{p:[
 {t:"p",x:"Two motion sensors produce identical waves. The recorder reads one, then the other. **Phase** describes where one wave is in its cycle relative to the other."},
 {t:"p",x:"Reading channels in turn adds a **time skew** between samples. Treating them as simultaneous can make aligned waves look offset."},
 {t:"p",x:"**Simultaneous sampling** captures every input at the same instant, using separate ADCs or circuits that hold each voltage for conversion."}],
 g:{at:1,q:"If you plot the readings as if they were taken together, what can the delay look like?",o:[
  ["A phase shift",1,"The converter reads different points in the wave cycle, even though the inputs are aligned."],
  ["A gain change",0,"The converter reads at different times. It doesn't multiply one channel by a different factor."]]}});

/* 6 · Terms in context, no interaction. The ten-times guideline gives ten samples per cycle at the highest frequency of interest. */
rc98("data-sample-rate",6,{p:[
 {t:"p",x:"“Aggregate or per-channel?” Ask whether the advertised rate is the total or the rate each input gets."},
 {t:"p",x:"“We need simultaneous sampling on the accelerometers.” Capture those acceleration readings at the same instant so you can compare timing."},
 {t:"p",x:"“Ten times the bandwidth.” Bandwidth is the span of usable frequencies. For a band starting at zero, sample at about ten times its upper end to plot the shape directly."}]});

/* ---------- cond-amplify · Gain and range ---------- */
/* 0 · Plain text, Fill "fit". */
rc98("cond-amplify",0,{p:[
 {t:"p",x:"A sensor may send only a few millivolts to an analog-to-digital converter (ADC) built to measure several volts."},
 {t:"p",x:"An amplifier changes the voltage to [[fit]] the converter's range. **Gain** is the factor it multiplies the signal by."},
 {t:"p",x:"The same sensor change now moves the reading through a larger part of the input range."}]});

/* 1 · Definition → worked values + Guess. 2¹² = 4,096; 3.3 V/4,096 = 0.806 mV; halving to 1.65 V gives 0.403 mV. 10/0.80566 = 12.4; 10/0.40283 = 24.8. */
rc98("cond-amplify",1,{p:[
 {t:"p",x:"A 12-bit ADC has 4,096 codes, the whole numbers it can report. In voltage units, one **LSB** (least significant bit) is one code step."},
 {t:"p",x:"Each ideal code step is the voltage range divided by the number of codes. Halve the range and the signal spans about twice as many codes."},
 [{t:"vt",l:"3.3 V / 4,096 codes",v:"0.806",u:"mV per step"},
  {t:"vt",l:"10 mV / 0.806 mV per step",v:"≈ 12",u:"codes"},
  {t:"vt",l:"10 mV signal · 1.65 V range",v:"≈ 25",u:"codes"}]],
 g:{at:1,q:"The signal fits both ranges. If you halve the ADC range, it uses…",o:[
  ["about twice as many codes",1,"The number of available codes is fixed. They span half the voltage, so the same signal covers more of them."],
  ["about half as many codes",0,"The voltage per step halves. The same signal now crosses more steps because the steps are smaller."]]}});

/* 2 · Legend → formula → worked step, no interaction. 20.0 mV = 0.0200 V; 2.50/0.0200 = 125. */
rc98("cond-amplify",2,{p:[
 {t:"vars",vars:[["G","voltage gain"],["V_{ADC}","ADC voltage span"],["V_s","sensor voltage span"]]},
 {t:"eq",eq:"G = V_{ADC} / V_s",lab:"Gain for an exact fit",cap:"linear gain; both ranges start at zero"},
 {t:"p",x:"The sensor spans 0 to 20.0 mV. The ADC accepts 0 to 2.50 V."},
 {t:"step",f:"G = 2.50 / 0.0200",v:"125",u:"",fin:1}]});

/* 3 · Plain text + Guess (extra gain can flatten peaks). */
rc98("cond-amplify",3,{p:[
 {t:"p",x:"You set the gain so a sensor's largest expected voltage just reaches the ADC's upper limit. Then the machine briefly exceeds that expected peak."},
 {t:"p",x:"The reading hits the limit and **clips**. Different voltages beyond the limit end up as the same reading, so the lost peak can't be recovered."},
 {t:"take",x:"Leave **headroom**, room between the expected peak and the input limit, for brief surges called transients."}],
 g:{at:1,q:"What happens to the recorded peak?",o:[
  ["It flattens at the limit",1,"Once the input goes beyond the range, the reading pins at the top code."],
  ["It keeps rising past the limit",0,"The ADC has no higher code. It keeps reporting the top code until the voltage returns to range."]]}});

/* 4 · Rule in words → formula → value rows, Fill "shared by both". 80 dB gives 10^(80/20) = 10,000; 1.00 V/10,000 = 100 µV. */
rc98("cond-amplify",4,{p:[
 {t:"p",x:"An **instrumentation amplifier** boosts the difference between its input voltages. Interference [[shared by both]] inputs can still leak into the reading."},
 {t:"p",x:"When both inputs shift by the same voltage, that's a **common-mode** shift. CMRR compares gain for the voltage difference with gain for that shared shift."},
 {t:"eq",eq:"10^{d/20}",lab:"Common-mode rejection ratio",cap:"d is CMRR in decibels at the interference frequency. Inputs stay in range."},
 {t:"p",x:"Divide the shared shift by this ratio to get the error expressed as a voltage at the input."},
 {t:"vt",l:"1.00 V ÷ 10,000 (80 dB)",v:"100",u:"µV"}]});

/* 5 · Terms in context, no interaction. Fraction 1/10 of the codes loses log₂(10) = 3.322 bits of code span. 60 Hz is a mains frequency. */
rc98("cond-amplify",5,{p:[
 {t:"p",x:"“We're only using the bottom tenth of the range.” The signal spans one tenth of the codes, equivalent to about 3.32 fewer bits across the signal."},
 {t:"p",x:"“Leave headroom. It'll clip on transients.” Allow room for short peaks when you set the gain."},
 {t:"p",x:"“What's the CMRR at 60 Hz?” Rejection depends on frequency. Here the concern is interference at the local power-line frequency."}]});

/* ---------- cond-bridge · Bridges and strain gauges ---------- */
/* 0 · Definition + Guess (stretch changes the gauge's resistance). */
rc98("cond-bridge",0,{p:[
 {t:"p",x:"**Strain** is the length change divided by the original length. A thin metal strip bonded to the part stretches along with it."},
 {t:"p",x:"The strip is a **strain gauge**. Stretch changes its electrical resistance, how strongly it opposes current."},
 {t:"take",x:"A bridge circuit turns that tiny resistance change into a voltage you can measure."}],
 g:{at:1,q:"When the strip stretches, which quantity can you measure to find the stretch?",o:[
  ["Its electrical resistance",1,"Stretch changes the strip's dimensions and how easily current flows through it."],
  ["Its generated voltage",0,"The strip is a resistor. To get a voltage from it, you need to supply the circuit with electrical power."]]}});

/* 1 · Legend → formula, Fill "in proportion". GF ≈ 2 is a typical specified value for a metal-foil gauge, not a constant of all gauges. */
rc98("cond-bridge",1,{p:[
 {t:"p",x:"For small stretches at a steady temperature, a bonded metal-foil gauge's fractional resistance change grows [[in proportion]] to strain."},
 {t:"vars",vars:[["R","starting resistance"],["ΔR","change in resistance"],["ε","strain"],["GF","gauge factor, about 2 for metal foil"]]},
 {t:"eq",lab:"Strain gauge response",eq:"ΔR / R = GF · ε",cap:"small strain at steady temperature"}]});

/* 2 · Worked example, no interaction. 1 µε = 10⁻⁶ strain; 1,000 µε = 0.00100; 2 × 0.00100 = 0.00200 = 0.200%; 350 × 0.00200 = 0.700 Ω. */
rc98("cond-bridge",2,{p:[
 {t:"p",x:"One **microstrain** (µε) is a change of one millionth of the starting length."},
 {t:"giv",lab:"Metal-foil gauge in tension",rows:[["R","350","Ω"],["GF","2.00","gauge factor"],["ε","1,000","µε"]]},
 {t:"step",f:"ΔR/R = 2 × 0.001",v:"0.200",u:"%"},
 {t:"step",f:"ΔR = 350 × 0.002",v:"0.700",u:"Ω",fin:1}]});

/* 3 · Rule in words → legend → formula, Fill "cancel". Balanced arms give Vex/2 at both midpoints; first-order quarter-bridge output magnitude is Vex·(ΔR/R)/4. */
rc98("cond-bridge",3,{p:[
 {t:"p",x:"A **Wheatstone bridge** reads the voltage between the midpoints of two resistor pairs. A quarter bridge uses one active gauge."},
 {t:"p",x:"At zero strain with equal resistances, both midpoints sit at the same voltage. Their voltages [[cancel]] in the output."},
 {t:"vars",vars:[["V_o","bridge output voltage"],["V_{ex}","excitation voltage powering the bridge"],["GF","gauge factor"],["ε","strain"]]},
 {t:"eq",eq:"V_o ≈ V_{ex} · GF · ε / 4",cap:"zero output at rest; small strain, positive in tension"}]});

/* 4 · Worked value, no interaction. 500 µε = 0.000500 strain; 10.0 × 2.00 × 0.000500/4 = 0.00250 V = 2.50 mV. */
rc98("cond-bridge",4,{p:[
 {t:"p",x:"A direct resistance reading has to resolve a tiny change on top of the gauge's starting resistance. A balanced bridge removes that baseline before amplification."},
 {t:"giv",lab:"Quarter bridge · small tensile strain",rows:[["V_{ex}","10.0","V"],["GF","2.00","gauge factor"],["ε","500","µε"]]},
 {t:"step",f:"10 × 2 × 0.0005 / 4",v:"2.50",u:"mV",fin:1}]});

/* 5 · Scaling table + Guess (4× output). Equal strain magnitudes and additive wiring: N contributions of Vex·GF·ε/4 give ratios 1, 2 and 4 for N = 1, 2 and 4. */
rc98("cond-bridge",5,{p:[
 {t:"p",x:"Hold excitation and gauge factor fixed. In bending, put matched gauges where equal stretches and compressions can add to the output."},
 {t:"tbl",head:["Bridge","Active gauges","Output"],rows:[["Quarter","1","1×"],["Half","2","2×"],["Full","4","4×"]],hi:[2,2]},
 {t:"p",x:"These ratios hold at small strain when the gauges are wired to add. Matched gauges at the same temperature can also cancel thermal shifts."}],
 g:{at:1,q:"At small strain, how does the output of four gauges wired to add compare with one gauge at the same strain magnitude?",o:[
  ["2×",0,"Two equal contributions would double it. Here all four contribute."],
  ["4×",1,"The four equal contributions add. The circuit puts opposing strains in arms that make their signals reinforce."]]}});

/* 6 · Terms in context, no interaction. Rated sensitivity 2.00 mV/V × 5.00 V = 10.0 mV at rated load. */
rc98("cond-bridge",6,{p:[
 {t:"p",x:"“Let's go **ratiometric**.” Use the bridge supply as the ADC's voltage reference. At fixed load the bridge output scales with that supply, so their ratio stays steady."},
 {t:"p",x:"A **load cell** measures force using strain gauges. “2 mV per volt” means each volt of excitation gives 2 mV of output at rated load."},
 {t:"vt",l:"At rated load · 5 V excitation",v:"10.0",u:"mV"}]});

/* ---------- cond-grounding · Ground loops and hum ---------- */
/* 0 · Plain text, no interaction. */
rc98("cond-grounding",0,{p:[
 {t:"p",x:"An instrument's **ground** is the point it uses as its zero-voltage reference. Two instruments can use different ground points."},
 {t:"p",x:"The voltage between those points is a **ground potential difference**. If it varies at the power-line frequency, it can show up in the reading as **hum**."}]});

/* 1 · Rule in words → formula → value row, Fill "grows". 50.0 mΩ = 0.0500 Ω; 2.00 A × 0.0500 Ω = 0.100 V = 100 mV. */
rc98("cond-grounding",1,{p:[
 {t:"p",x:"A ground wire has some resistance. The voltage drop along it [[grows]] with the current it carries, even over a short run."},
 {t:"vars",vars:[["V","voltage drop along the wire"],["I","current through it"],["R","wire resistance"]]},
 {t:"eq",eq:"V = I R",cap:"fixed wire resistance"},
 {t:"vt",l:"2.00 A through a 50.0 mΩ return path",v:"100",u:"mV"}]});

/* 2 · Plain text + Guess (a second return path closes the loop). 50 Hz and 60 Hz are nominal mains frequencies. */
rc98("cond-grounding",2,{p:[
 {t:"p",x:"A sensor box and recorder already share a path through building ground. Their local ground voltages differ."},
 {t:"p",x:"A cable joining the two grounds completes a **ground loop**. The ground difference can then drive current in the cable return."},
 {t:"p",x:"The drop along that return can add to the measured signal. When driven by mains power, it often shows up as 50 or 60 Hz hum."}],
 g:{at:1,q:"Connect the two grounds through the cable return. What happens in that return path?",o:[
  ["Ground-loop current can flow",1,"The cable closes a second path. The ground difference can drive current around the loop."],
  ["Only the intended signal can flow",0,"The cable joins points at different voltages. That difference can drive extra current through the return."]]}});

/* 3 · Terms + Guess (an equal shift cancels in the voltage difference). (V₊ + a) − (V₋ + a) = V₊ − V₋. */
rc98("cond-grounding",3,{p:[
 {t:"p",x:"A **differential input** subtracts the voltage on one signal wire from the voltage on the other."},
 {t:"p",x:"An equal voltage shift on both wires is a **common-mode** shift. It cancels in ideal subtraction. Real inputs suppress it only in part, and their input voltages must stay within range."},
 {t:"p",x:"An **isolated** input passes the measurement across an electrical barrier, interrupting the conductive path through the signal input."}],
 g:{at:1,q:"Both signal wires rise by the same amount. In an ideal differential input, what happens to the reading?",o:[
  ["It stays the same",1,"Subtracting the same added voltage on both wires cancels it."],
  ["It rises",0,"The input subtracts the wire voltages. A rise on both wires leaves their difference unchanged."]]}});

/* 4 · Plain text, Fill "more evenly". */
rc98("cond-grounding",4,{p:[
 {t:"p",x:"A **twisted pair** swaps the positions of the two signal wires along the cable. That makes outside interference couple [[more evenly]] into them."},
 {t:"p",x:"With similar pickup on the two wires, the differential input can reject most of it."},
 {t:"p",x:"A **shield** is foil or braid around the pair. On a low-frequency sensor cable, connecting it to the equipment housing at one end can avoid a loop through the shield."}]});

/* 5 · Plain text, no interaction. A source-ground shift a adds to a single-ended reading and cancels in (V₊ + a) − (V₋ + a). */
rc98("cond-grounding",5,{p:[
 {t:"p",x:"A **single-ended input** measures one signal wire against the recorder's local ground."},
 {t:"p",x:"If the sensor's ground shifts relative to the recorder, that shift looks like part of the signal on a single-ended input."},
 {t:"take",x:"Use a differential input when the noise is shared by both signal wires. An isolated input can break the conductive loop at the recorder."}]});

/* 6 · Terms in context, no interaction. 60 Hz is one nominal mains frequency and a clue, not proof of a loop. */
rc98("cond-grounding",6,{p:[
 {t:"p",x:"“That 60 Hz could be a ground loop.” A matching frequency is a clue. Check the wiring for two paths between the grounds."},
 {t:"p",x:"“Go differential on that channel.” Read between the signal wires to reject interference they share."},
 {t:"p",x:"“Where's the shield terminated?” Check where the shield bonds to the chassis. The equipment's protective earth stays connected."}]});

/* ---------- cond-4-20 · The 4–20 mA loop ---------- */
/* 0 · Plain text, no interaction. 4 mA and 20 mA are the conventional endpoints. */
rc98("cond-4-20",0,{p:[
 {t:"p",x:"An industrial **transmitter** converts a sensor reading into a signal for a remote recorder."},
 {t:"p",x:"In a **4–20 mA loop**, the transmitter signals by controlling the current through the circuit, even over long factory cables when the supply can support the loop."}]});

/* 1 · Rule in words → formula → value row, Fill "in proportion". Span = 20 − 4 = 16 mA. (12 − 4)/16 = 50.0%; (16 − 4)/16 × 1.00 MPa = 0.750 MPa = 7.50 bar. */
rc98("cond-4-20",1,{p:[
 {t:"p",x:"The current rises from 4 to 20 mA. The amount above 4 mA grows [[in proportion]] to $F$, the fraction of the range used."},
 {t:"eq",eq:"F = (I − 4) / 16",cap:"linear transmitter within its range; current I in mA"},
 {t:"p",x:"To recover the measurement, multiply the fraction by the size of the range and add the bottom reading."},
 [{t:"vt",l:"12 mA · fraction of range",v:"50.0",u:"%"},
  {t:"vt",l:"16 mA · pressure range 0–1.00 MPa",v:"0.750",u:"MPa"}]]});

/* 2 · Rule in words + Guess (too little voltage prevents full-scale current). Demo at 20 mA: 24.0 − 0.0200 × (50 + 250) = 18.0 V left. */
rc98("cond-4-20",2,{p:[
 {t:"p",x:"A **series loop** has one current path. The same current flows through the transmitter, wires and receiver. Extra wire resistance uses more supply voltage."},
 {t:"p",x:"The transmitter can only regulate current while it has enough voltage left across it. Below that minimum, the current can fall short of the intended value."},
 {t:"take",x:"Check the voltage left at the top of the current range, where the voltage drop in the wires is largest."}],
 g:{at:1,q:"A longer cable leaves the transmitter below its minimum operating voltage at full scale. What happens to the current there?",o:[
  ["It can fall short",1,"The transmitter needs enough voltage after the wires and receiver take their share."],
  ["It still reaches full scale",0,"Current is the same throughout the loop, but the transmitter needs voltage to hold it at the intended value."]]}});

/* 3 · Value panel + Guess (open wire → 0 mA). Open circuit has no path for current; 4 mA is the specified low endpoint. */
rc98("cond-4-20",3,{p:[
 {t:"p",x:"The transmitter reports the bottom of its range at 4 mA. Engineers call this a **live zero**."},
 {t:"pc",l:"Broken wire",c:"An open circuit interrupts the only current path",v:"0 mA",warn:1},
 {t:"p",x:"That separation lets the receiver tell an empty tank from a loss of loop current. A dead supply can also give 0 mA."}],
 g:{at:1,q:"The tank stays full but one loop wire breaks. What does the receiver read?",o:[
  ["0 mA",1,"A broken wire opens the circuit. Current has no complete path."],
  ["4 mA",0,"That would be a valid bottom-of-range reading from a powered transmitter on a closed loop."]]}});

/* 4 · Legend → formula → worked steps, no interaction. 0.00400 A × 250 Ω = 1.00 V; 0.0200 A × 250 Ω = 5.00 V. */
rc98("cond-4-20",4,{p:[
 {t:"p",x:"The receiver can read the loop current as a voltage across a precision resistor called a **shunt**."},
 {t:"vars",vars:[["I","loop current through the shunt"],["R","shunt resistance"],["V","voltage the receiver reads"]]},
 {t:"eq",eq:"V = I R",cap:"250 Ω shunt, negligible current into the voltage input"},
 {t:"step",f:"0.00400 A × 250 Ω",v:"1.00",u:"V"},
 {t:"step",f:"0.0200 A × 250 Ω",v:"5.00",u:"V",fin:1}]});

/* 5 · Terms in context, Fill "also powers". Two-wire means one pair for power and signal; 3.6 mA is the NAMUR NE 43 low-fault threshold when configured. */
rc98("cond-4-20",5,{p:[
 {t:"p",x:"In a two-wire transmitter, the current that carries the measurement [[also powers]] the circuit."},
 {t:"p",x:"“It's loop-powered.” The same pair of wires handles power and the measurement."},
 {t:"p",x:"“We're reading 3.6 mA.” A transmitter configured to signal faults at 3.6 mA or lower is reporting a fault. Check how it's configured."}]});

/* question fixes from review */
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
 q.q="A working loop. “We’re reading 3.6 milliamps on that loop.”";
 q.why="3.6 mA sits below the 4 mA live zero, where transmitters commonly signal a fault. The valid scale starts at 4 mA. An open wire would give 0 mA, and the shunt value affects the receiver voltage rather than the regulated current.";
});

try{NEWS.unshift({d:"2026-12-04",t:["Measurement and data cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word.", "Fixed answers and wording in Measurement and data."]})}catch(e){}
try{TF48.unshift({b:"b159",k:"cx159",t:"Codex: Measurement and data, fixes for Measurement and data",c:"Measurement and data cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word. Fixed answers and wording in Measurement and data.",go:["lesson","daq-chain"]})}catch(e){}
