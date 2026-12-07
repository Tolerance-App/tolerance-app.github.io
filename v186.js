/* ===== v186 (2026-12-06): Electrical cards read better, with more Fill words =====
   Second course through the audits (docs/LEARNING_DESIGN.md → "Auditing cards"; first was Machine elements, b185).
   Seth: "start away, and chug along". Every change judged by hand.
   1. 14 Electrical cards rewritten as rc98 overrides. Cards only: `cards`, `qs`, lesson ids and question order
      untouched. Each card's comment says what changed.
   2. Fill 27% → 46% of the course's 70 cards (23 keep their Guess, never both).
   New relation sentences checked: u_avg = u/√N (4 readings → half, 100 → a tenth); τ = k_t I; levels = 2^n (more
   bits, finer steps); Thévenin source in series with R_th; a real filter needs f_s above 2B with margin. */
try{FB.ver="b186"}catch(e){}
try{TF48.unshift({b:"b186",k:"elec186",t:"Electrical: smoother cards, more fill-ins",c:"14 cards reworded or given a fill-in word (conductances add, torque is proportional to current). See if the blanks feel fair.",go:["lesson","elec-circuits-1"]})}catch(e){}

/* elec-sensors-1 card 2: Fill */
rc98("elec-sensors-1",1,{"p": [{"t": "p", "x": "Measurement error is measured minus reference: $e = x_{meas} − x_{ref}$."}, {"t": "p", "x": "**Bias**: a consistent offset, the [[same]] size and sign every time."}, {"t": "p", "x": "**Repeatability**: how closely repeated readings group together."}]});
/* elec-sensors-3 card 2: fluency (dense) + Fill (u/√N) */
rc98("elec-sensors-3",1,{"p": [{"t": "p", "x": "For independent $a$ and $b$, the difference $d = a − b$ still adds uncertainty: $u_d = √{u_a^2 + u_b^2}$."}, [{"t": "eq", "lab": "Averaging N readings", "eq": "u_{avg} = u / √{N}", "cap": "independent random errors"}, {"t": "rel", "x": "Average 4 readings and the uncertainty [[halves]]; average 100 and it falls 10×."}]]});
/* elec-sensors-4 card 3: Fill; reworded */
rc98("elec-sensors-4",2,{"p": [{"t": "p", "x": "An analog anti-alias filter cuts unwanted frequencies before the signal is sampled."}, {"t": "p", "x": "A real filter can't cut off instantly, so sample [[faster]] than 2B to leave room for its roll-off."}, {"t": "vt", "l": "CD audio: B = 20 kHz", "v": "f_s = 44.1", "u": "kHz"}]});
/* elec-circuits-1 card 2: Fill */
rc98("elec-circuits-1",1,{"p": [{"t": "p", "x": "In parallel, every branch sees the same voltage, and **conductances** $1/R$ [[add]]."}, {"t": "eq", "lab": "Parallel", "eq": "1/R = 1/R_1 + 1/R_2", "cap": "same voltage across each branch"}, [{"t": "eq", "lab": "Two resistors", "eq": "R = R_1 R_2 / (R_1 + R_2)"}, {"t": "vt", "l": "2 kΩ ∥ 3 kΩ", "v": "R = 1.2", "u": "kΩ"}]]});
/* elec-circuits-1 card 3: fluency (grammar) */
rc98("elec-circuits-1",2,{"p": [{"t": "p", "x": "Each parallel branch is another path for current, so adding one lets more current through at the same voltage."}, [{"t": "vt", "l": "100 Ω ∥ 10 kΩ", "v": "R ≈ 99.0", "u": "Ω"}, {"t": "rel", "x": "No matter how many branches, the total stays below the smallest one."}]], "g": {"at": 1, "q": "Put 100 Ω in parallel with 10 kΩ. The total is…", "o": [["a bit under 100 Ω", 1, "The 10 kΩ path adds a little current, so the total drops just below the smaller branch: 99.0 Ω."], ["about 5 kΩ", 0, "That's roughly the average. Parallel totals fall below the smallest branch."], ["a bit over 10 kΩ", 0, "That treats it like series. A second path lowers the total."]]}});
/* elec-circuits-4 card 1: Fill */
rc98("elec-circuits-4",0,{"p": [{"t": "p", "x": "Seen from its two terminals, any linear circuit acts like one voltage source in [[series]] with one resistor."}, {"t": "eq", "lab": "Thévenin equivalent", "eq": "V = V_{th} − I R_{th}", "cap": "linear circuit, I the current drawn from the terminals", "vars": [["V_{th}", "Thévenin voltage"], ["R_{th}", "Thévenin resistance"]]}, {"t": "p", "x": "Every part inside, however many, collapses into those two numbers."}]});
/* elec-mcu-1 card 1: Fill (contrast with above) */
rc98("elec-mcu-1",0,{"p": [{"t": "p", "x": "General-purpose I/O (**GPIO**) pins are set in code as outputs or inputs."}, [{"t": "pc", "l": "Output", "c": "drives the pin", "v": "high or low"}, {"t": "pc", "l": "Input", "c": "reads the pin's voltage", "v": "1 or 0"}], {"t": "p", "x": "An input reads 1 above its high threshold and 0 [[below]] its low threshold (both in the datasheet)."}]});
/* elec-mcu-1 card 3: fluency (long) + Fill */
rc98("elec-mcu-1",2,{"p": [[{"t": "p", "x": "With the button pressed, the pull-up carries current from 3.3 V to ground:"}, {"t": "step", "f": "I = 3.3 V / 10 kΩ", "v": "0.33", "u": "mA", "fin": 1}], [{"t": "pc", "l": "1 kΩ", "c": "current when pressed", "v": "3.3 mA", "warn": 1}, {"t": "pc", "l": "1 MΩ", "c": "current when pressed", "v": "3.3 µA"}], {"t": "p", "x": "1 kΩ wastes 10× the current. 1 MΩ wastes almost none, but it holds the line so [[weakly]] that noise or leakage can flip it. 10 kΩ sits between."}]});
/* elec-mcu-2 card 4: Fill; reworded (levels = 2^n comes next) */
rc98("elec-mcu-2",3,{"p": [{"t": "p", "x": "More timer bits give [[finer]] duty-cycle steps."}, {"t": "eq", "lab": "Duty levels", "eq": "levels = 2^n", "cap": "n-bit timer counting its full range"}, [{"t": "vt", "l": "10-bit timer", "v": "1,024", "u": "levels"}, {"t": "rel", "x": "Each step is about 0.1 % duty."}]]});
/* elec-mcu-3 card 4: Fill */
rc98("elec-mcu-3",3,{"p": [{"t": "p", "x": "Inputs above $V_{ref}$ [[clip]]: they all read the top code (4,095 at 12 bits)."}, {"t": "p", "x": "Inputs above the supply can damage the pin. Scale them down first with a divider or an op-amp."}, [{"t": "p", "x": "0–10 V signal, divider 22 kΩ over 10 kΩ:"}, {"t": "step", "f": "10 × 10 / (22 + 10)", "v": "≈ 3.1", "u": "V", "fin": 1}], {"t": "p", "x": "Only 5 % under 3.3 V: use 1 % resistors so tolerance can't push it over."}]});
/* elec-motors-drives-1 card 1: Fill; reworded (τ = k_t I) */
rc98("elec-motors-drives-1",0,{"p": [{"t": "p", "x": "A permanent-magnet DC motor converts electrical input into rotation."}, {"t": "chain", "items": ["voltage", "current", "torque", "rotation"], "hl": 2}, {"t": "p", "x": "In a simple linear model, the electromagnetic torque is [[proportional]] to the winding current."}]});
/* elec-motors-drives-1 card 4: Fill */
rc98("elec-motors-drives-1",3,{"p": [{"t": "giv", "lab": "DC motor", "rows": [["k_t", "0.1", "N·m/A"], ["I", "2", "A"]]}, {"t": "step", "f": "τ = 0.1 × 2", "v": "0.2", "u": "N·m", "fin": 1}, {"t": "p", "x": "That's the electromagnetic torque. Friction and other losses take some, so the load gets a little [[less]]."}]});
/* elec-motors-drives-3 card 4: Fill */
rc98("elec-motors-drives-3",3,{"p": [{"t": "p", "x": "At low speed the drive can hold its current limit $I_{max}$. As speed rises, the back voltage $k_e ω$ grows until the drive runs out of voltage."}, {"t": "eq", "lab": "Where the current limit ends", "eq": "ω ≈ (V_{max} − I_{max} R) / k_e", "cap": "steady current, winding inductance ignored"}, [{"t": "vt", "l": "12 V, 2 Ω, $I_{max}$ = 4 A, $k_e$ = 0.1", "v": "ω ≈ 40", "u": "rad/s"}, {"t": "rel", "x": "Faster than that, current and torque [[fall]]."}]]});
/* elec-motors-drives-4 card 2: Fill */
rc98("elec-motors-drives-4",1,{"p": [{"t": "eq", "lab": "Motor voltage", "eq": "V = I R + k_e ω", "cap": "current I counted positive into the motor"}, [{"t": "vt", "l": "Electrical power in", "v": "P_{elec} = V I", "u": ""}, {"t": "vt", "l": "Electromagnetic power out, friction ignored", "v": "P_{mech} = k_t I ω", "u": ""}], {"t": "p", "x": "Either one turns [[negative]] when power flows the other way."}]});
