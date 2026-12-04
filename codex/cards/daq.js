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
