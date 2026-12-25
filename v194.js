/* ===== v194 (2026-12-06): Design, Digital and DAQ cards get more Fill words =====
   Courses through the audits (docs/LEARNING_DESIGN.md → "Auditing cards"). Seth: "start away, and chug along".
   Every change judged by hand.
   1. 13 cards rewritten as rc98 overrides (Design 4, Digital 5, DAQ 4). Cards only: `cards`, `qs`, lesson ids and
      question order untouched. Each card's comment says what changed.
   2. Fill: Design 21% → 31%, Digital 33% → 38% (one free blank dropped), DAQ 31% → 38%. Much of these courses is
      review vocabulary and "how it sounds at work" quotes, which stay without blanks.
   No values changed. */
try{FB.ver="b194"}catch(e){}
try{TF48.unshift({b:"b194",k:"dd194",t:"Design, Digital, DAQ: more fill-ins",c:"13 cards reworded or given a fill-in word (a tone above Nyquist folds to a lower frequency; more bits put the steps closer). See if the blanks feel fair.",go:["lesson","adc-sampling"]})}catch(e){}

/* design1 card 2: Fill */
rc98("design1",1,{"p": [{"t": "p", "x": "Add a **fillet**, a rounded transition at the inside corner, to [[reduce]] the local stress peak."}, {"t": "p", "x": "For a loaded bolt hole, start with about two hole diameters from its centre to the edge. Check the actual load, material and joint rules for the final spacing."}]});
/* design2 card 1: Fill */
rc98("design2",0,{"p": [{"t": "p", "x": "A pocket is a recess cut into a solid part. An **end mill** is a round, rotating cutter. It leaves curved inside corners in the pocket."}, {"t": "p", "x": "Give the corner a radius a little [[larger]] than the cutter's radius so the tool can sweep around it. To get a sharp corner, use a different process or a second operation."}]});
/* design3 card 1: Fill */
rc98("design3",0,{"p": [{"t": "p", "x": "A filament 3D printer builds a part in layers. A pull across the layers can split the bonds between them."}, {"t": "p", "x": "For a bracket that splits this way, rotate it for printing so the main pull runs [[along]] the layers. Adding **infill**, the pattern inside the part, still leaves the bonds carrying the pull across the layers."}]});
/* case-bracket card 5: Fill */
rc98("case-bracket",4,{"p": [{"t": "p", "x": "A mounting hole is 4.50 mm across. Its centre is only 4.00 mm from the edge, leaving a narrow strip of metal to carry the load."}, {"t": "p", "x": "As a starting point, allow about two hole diameters from centre to edge."}, {"t": "step", "f": "2 × 4.50 mm", "v": "9.00", "u": "mm", "fin": 1}, {"t": "p", "x": "Move the centre [[farther]] in if the layout allows. Confirm the needed distance for the actual joint and load."}]});
/* adc-quantization card 1: Fill */
rc98("adc-quantization",0,{"p": [{"t": "p", "x": "An analog-to-digital converter (ADC) measures voltage in fixed steps, like a ruler with marked divisions."}, {"t": "p", "x": "Rounding leaves a small error. For the same voltage range, more bits put the steps [[closer]] together and reduce the maximum error."}]});
/* adc-sampling card 1: Fill */
rc98("adc-sampling",0,{"p": [{"t": "p", "x": "An analog-to-digital converter (ADC) takes **samples**, snapshots of a signal at regular times."}, {"t": "p", "x": "A wave can slip through extra cycles between snapshots and look like a [[slower]] wave in the recorded data."}]});
/* adc-sampling card 3: Fill */
rc98("adc-sampling",2,{"p": [{"t": "p", "x": "A tone above Nyquist **folds back** to an apparent [[lower]] frequency called an **alias**."}, {"t": "vars", "vars": [["f", "input tone frequency"], ["f_s", "sample rate"], ["k", "whole number nearest to $f/f_s$"], ["f_a", "frequency seen in the samples"]]}, {"t": "eq", "lab": "Alias frequency", "eq": "f_a = |f − k f_s|", "cap": "uniform samples of a real tone"}, {"t": "take", "x": "The absolute difference falls between zero and the Nyquist frequency, including the endpoints."}]});
/* adc-driving card 6: Fill */
rc98("adc-driving",5,{"p": [{"t": "p", "x": "The **reference** sets the voltage scale used during the bit trials. Each trial can draw a short burst of charge from the reference pin."}, {"t": "p", "x": "If the pin voltage briefly [[falls]], or **droops**, the trial levels shift and codes can be wrong, including near the top of the range."}, {"t": "take", "x": "A local capacitor supplies charge at the pin. A **reference buffer** is an amplifier that helps keep the reference steady while supplying current."}]});
/* logic-cdc card 2: drop: free blank */
rc98("logic-cdc",1,{"p": [{"t": "p", "x": "A **flip-flop** stores one bit at a clock edge. Its input needs to be steady just before the edge (setup) and just after it (hold)."}, {"t": "p", "x": "If the input changes in that window, the output can take longer than usual to reach a valid logic level."}, {"t": "take", "x": "That's **metastability**. The output can linger between the voltages for zero and one."}]});
/* data-sample-rate card 1: Fill */
rc98("data-sample-rate",0,{"p": [{"t": "p", "x": "A **channel** is one measurement path, such as the input from one sensor. Its **sample rate** tells you how many readings it gets each second."}, {"t": "p", "x": "Sample too slowly and fast changes can look slow or go unnoticed. Sample faster and the file [[grows]]."}, {"t": "take", "x": "Pick a rate for the changes you need to see and the amount of data you can store."}]});
/* cond-bridge card 5: Fill */
rc98("cond-bridge",4,{"p": [{"t": "p", "x": "A direct resistance reading has to resolve a tiny change on top of the gauge's starting resistance. A balanced bridge [[removes]] that baseline before amplification."}, {"t": "giv", "lab": "Quarter bridge · small tensile strain", "rows": [["V_{ex}", "10.0", "V"], ["GF", "2.00", "gauge factor"], ["ε", "500", "µε"]]}, {"t": "step", "f": "10 × 2 × 0.0005 / 4", "v": "2.50", "u": "mV", "fin": 1}]});
/* daq-chain card 5: Fill */
rc98("daq-chain",4,{"p": [{"t": "p", "x": "A **channel** is one measurement path. Its **sample rate** is the number of readings it takes each second."}, {"t": "vt", "l": "One channel · 1,000 readings/s", "v": "1", "u": "kHz"}, {"t": "p", "x": "**Bandwidth** describes the span of usable signal frequencies. For a band starting at zero, sampling at 1 kHz puts the upper limit at 500 Hz. In practice the usable band ends [[below]] that."}]});
/* cond-4-20 card 1: fluency (long) */
rc98("cond-4-20",0,{"p": [{"t": "p", "x": "An industrial **transmitter** converts a sensor reading into a signal for a remote recorder."}, {"t": "p", "x": "In a **4–20 mA loop**, the transmitter signals by controlling the current through the circuit. That works even over long factory cables, if the supply can support the loop."}]});
