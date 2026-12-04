/* ===== Measurement and data · reveal cards staged against b142 =====
   All 39 cards in 6 lessons (rc98, format in v98.js; style catalogue in docs/LEARNING_DESIGN.md).
   Guess on 12 cards, Fill on 12, 15 with neither. Card indices below are zero-based. */

/* ---------- daq-chain · The measurement chain ---------- */
/* 0 · Plain text → process chain, Fill "in order". */
rc98("daq-chain",0,{p:[
 {t:"p",x:"A data acquisition system (DAQ) records a physical quantity, such as temperature, as numbers a computer can use."},
 {t:"p",x:"The signal goes through these stages [[in order]] before you can read the saved measurements."},
 {t:"chain",items:["sense","condition","digitize","scale","store"],hl:3},
 {t:"p",x:"Conditioning prepares the signal. Digitizing turns it into numbers, and scaling expresses those numbers in physical units."}]});

/* 1 · Terms + Guess (a resistive sensor needs excitation to give a voltage reading). */
rc98("daq-chain",1,{p:[
 {t:"p",x:"A **transducer** turns a physical quantity into an electrical signal. A resistive temperature sensor changes its resistance as it warms."},
 {t:"p",x:"To read that resistance as a voltage, drive a current through it. That electrical input is called **excitation**."}],
 g:{at:1,q:"With just a voltmeter connected, can this resistive sensor produce a temperature-dependent voltage of its own?",o:[
  ["Yes",0,"It changes resistance. A voltage drop across it requires current."],
  ["No",1,"A resistive sensor needs excitation, such as a supplied current, to produce a voltage drop you can measure."]]}});

/* 2 · Rule in words → worked values + Guess. Near room temperature, 41 µV/°C × 100 °C ≈ 4.10 mV; 3.3/0.00410 ≈ 805. */
rc98("daq-chain",2,{p:[
 {t:"p",x:"A type K **thermocouple** uses two metals to produce a voltage from a temperature difference. A 100 °C span gives roughly 4.10 mV near room temperature."},
 {t:"vt",l:"To use much of a 0–3.3 V input",v:"gain ≈ 800",u:""},
 {t:"p",x:"**Signal conditioning** can boost the voltage, filter out unwanted changes and protect the input from voltage spikes."}],
 g:{at:1,q:"How should you change this voltage before measuring it on a 0–3.3 V input?",o:[
  ["Amplify it",1,"A gain of several hundred makes a few millivolts use a useful share of the range."],
  ["Attenuate it",0,"Attenuation makes the voltage smaller. The sensor already uses very little of the range."]]}});

/* 3 · Process in words, Fill "at regular intervals". */
rc98("daq-chain",3,{p:[
 {t:"p",x:"The **analog-to-digital converter** (ADC) reads the conditioned voltage [[at regular intervals]] when set to a fixed sample rate."},
 {t:"p",x:"Each **sample** is one reading. The ADC represents each reading with an integer called a **raw count**."},
 {t:"p",x:"Software uses the sensor's scale and offset to turn raw counts into **engineering units**, such as kilopascals or degrees Celsius."}]});

/* 4 · Terms → value row, no interaction. 1 kHz = 1,000 Hz = 1,000 readings/s; usable baseband ends below 500 Hz by Nyquist. */
rc98("daq-chain",4,{p:[
 {t:"p",x:"A **channel** is one measurement path. Its **sample rate** is the number of readings it takes each second."},
 {t:"vt",l:"One channel · 1,000 readings/s",v:"1",u:"kHz"},
 {t:"p",x:"**Bandwidth** is the range of signal frequencies the system can use. At 1 kHz sampling, usable frequencies are below 500 Hz for a signal starting at zero frequency."}]});

/* 5 · Terms in context, no interaction. Channel 3 is a label. */
rc98("daq-chain",5,{p:[
 {t:"p",x:"“Channel 3 is **railed**.” The reading is pinned at the high or low limit. You can't tell how far the signal went beyond it."},
 {t:"p",x:"“What's the sample rate on the strain channels?” How often do we record how much the parts stretch?"},
 {t:"p",x:"“Raw counts or engineering units?” Check whether the file still holds the ADC integers or has been scaled."}]});

/* ---------- data-sample-rate · Choosing a sample rate ---------- */
/* 0 · Plain text, no interaction. */
rc98("data-sample-rate",0,{p:[
 {t:"p",x:"The sample rate tells you how often the recorder takes a reading on each channel."},
 {t:"p",x:"Sample too slowly and fast changes can look slow or go unnoticed. Sample faster and the file grows."},
 {t:"take",x:"Pick a rate for the changes you need to see and the amount of data you can store."}]});

/* 1 · Rule in words → formula, Fill "more than twice". For a baseband signal, Nyquist limit = f_s/2; require f_max < f_s/2. */
rc98("data-sample-rate",1,{p:[
 {t:"p",x:"**Aliasing** is when samples make a fast oscillation look like a slower one. Filter out unwanted high frequencies before sampling."},
 {t:"p",x:"Nyquist's rule for a signal that extends down to zero frequency is to sample at [[more than twice]] the highest frequency left."},
 {t:"vars",vars:[["f_s","sample rate per channel"],["f_{max}","highest frequency in the filtered signal"]]},
 {t:"eq",eq:"f_s > 2 f_{max}"}]});

/* 2 · Rule → value row + Guess. 210/100 = 2.10 samples/cycle; 1,000/100 = 10. Rule of thumb: 10 × 100 Hz = 1 kHz. */
rc98("data-sample-rate",2,{p:[
 {t:"p",x:"A vibration tops out at 100 Hz. You want to see its peaks and timing by plotting the samples directly."},
 {t:"p",x:"Aim for about ten samples per cycle of the fastest wave you want to see. Just clearing Nyquist can leave a sparse plot."},
 {t:"vt",l:"100 Hz vibration · about ten samples per cycle",v:"1",u:"kHz"}],
 g:{at:1,q:"Which rate will show the shape more clearly on a plot of the samples?",o:[
  ["210 Hz",0,"It clears Nyquist for this signal, but gives only 2.10 samples per cycle. A plot can miss the peaks."],
  ["1 kHz",1,"This gives ten samples per cycle and traces the peaks and timing more closely."]]}});

/* 3 · Worked example, no interaction. 16/8 = 2 B/sample; 8 × 2 × 1,000 = 16,000 B/s; × 3,600 = 57,600,000 B = 57.6 MB. */
rc98("data-sample-rate",3,{p:[
 {t:"p",x:"Raw file size is channel count × bytes per reading × readings per second per channel × seconds. This leaves out file headers and timestamps."},
 {t:"giv",lab:"One hour · 3,600 s",rows:[["","8","channels"],["","2","B per sample"],["","1,000","samples/s each"]]},
 {t:"step",f:"8 × 2 × 1,000",v:"16,000",u:"B/s"},
 {t:"step",f:"16,000 × 3,600",v:"57.6",u:"MB",fin:1}]});

/* 4 · Rule in words → formula → value row, Fill "shared". 100 kS/s ÷ 4 = 25.0 kS/s per channel. */
rc98("data-sample-rate",4,{p:[
 {t:"p",x:"A **multiplexed** recorder switches one ADC from channel to channel. The ADC's total, or **aggregate**, sample rate is [[shared]] by the channels."},
 {t:"vars",vars:[["f_{ch}","sample rate per channel"],["f_{tot}","aggregate sample rate"],["n","number of channels"]]},
 {t:"eq",eq:"f_{ch} = f_{tot} / n",cap:"each channel sampled equally often"},
 {t:"vt",l:"100 kS/s total across four channels",v:"25.0",u:"kS/s each"}]});

/* 5 · Timing comparison + Guess (sequential samples can make aligned waves appear offset). */
rc98("data-sample-rate",5,{p:[
 {t:"p",x:"Two motion sensors produce identical repeating signals. You compare their **phase**, the timing of one wave relative to the other within a cycle."},
 {t:"p",x:"Reading channels in turn adds a **time skew** between samples. Treating them as simultaneous can make aligned waves look offset."},
 {t:"p",x:"**Simultaneous sampling** captures every input at the same instant, using separate ADCs or circuits that hold each voltage for conversion."}],
 g:{at:1,q:"If you plot readings from the same scan at the same time, what can the delay between channels look like?",o:[
  ["A phase shift",1,"The converter reads different points in the wave cycle, even though the inputs are aligned."],
  ["A gain change",0,"The converter reads at different times. It doesn't multiply one channel by a different factor."]]}});

/* 6 · Terms in context, no interaction. The ten-times guideline gives ten samples per cycle at the highest frequency of interest. */
rc98("data-sample-rate",6,{p:[
 {t:"p",x:"“Aggregate or per-channel?” Ask whether the advertised rate is the total or the rate each input gets."},
 {t:"p",x:"“We need simultaneous sampling on the accelerometers.” Capture those acceleration readings at the same instant so you can compare timing."},
 {t:"p",x:"“Ten times the bandwidth.” For a band starting at zero frequency, that's the rule of thumb for plotting the shape directly."}]});
