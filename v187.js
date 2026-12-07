/* ===== v187 (2026-12-06): Aerospace cards read better, with more Fill words =====
   Third course through the audits (docs/LEARNING_DESIGN.md → "Auditing cards"; b185 Machine elements, b186
   Electrical). Seth: "start away, and chug along". Every change judged by hand.
   1. 16 Aerospace cards (incl. the Roche limit lesson) rewritten as rc98 overrides. Cards only: `cards`, `qs`,
      lesson ids and question order untouched. Each card's comment says what changed.
   2. Fill 27% → 50% of the course's 64 cards (20 keep their Guess, never both).
   Relations checked: D₀ = qSC_D0 with q ∝ V² grows with speed; SM = 0.1 → CG a tenth of a chord ahead of the
   neutral point; negative δ = trailing edge up; rigid-moon Roche distance 1.26 vs fluid 2.44 (closer). */
try{FB.ver="b187"}catch(e){}
try{TF48.unshift({b:"b187",k:"aero187",t:"Aerospace: more fill-ins",c:"16 cards given a fill-in word (forces cancel in pairs, flow stays subsonic, a rigid moon holds on closer). See if the blanks feel fair.",go:["lesson","aero-stability-control-2"]})}catch(e){}

/* aero1 card 1: Fill */
rc98("aero1",0,{"p": [{"t": "p", "x": "Four forces act on an airplane: lift up, weight down, thrust forward, drag back."}, {"t": "p", "x": "In **steady level flight**, speed and height don't change, so nothing accelerates."}, {"t": "take", "x": "So the forces [[cancel]] in pairs: lift equals weight, thrust equals drag (thrust along the flight path)."}]});
/* aero-aerodynamics-4 card 2: Fill (q ∝ V²) */
rc98("aero-aerodynamics-4",1,{"p": [{"t": "eq", "lab": "Drag in level flight", "eq": "D = qSC_{D0} + kW^2/(qS)", "cap": "steady level flight, lift = weight W"}, [{"t": "p", "x": "The first term [[grows]] with speed; the induced term shrinks. Drag is lowest where they're equal:"}, {"t": "eq", "eq": "C_L^2 = C_{D0} / k"}]]});
/* aero-propulsion-1 card 1: Fill */
rc98("aero-propulsion-1",0,{"p": [{"t": "p", "x": "An engine makes thrust by pushing mass [[backward]]. Thrust is the momentum it adds each second."}, {"t": "vars", "lab": "First, the symbols", "vars": [["ṁ", "mass flow, kg/s"], ["V_e", "exhaust speed"], ["V_0", "flight speed"]]}, {"t": "eq", "lab": "Thrust", "eq": "F = ṁ (V_e − V_0)", "cap": "exhaust at ambient pressure; otherwise add a pressure term"}]});
/* aero-propulsion-3 card 1: Fill; reworded */
rc98("aero-propulsion-3",0,{"p": [{"t": "eq", "lab": "Rocket equation", "eq": "Δv = V_e ln(m_0 / m_f)", "cap": "constant V_e, no gravity or drag losses", "vars": [["m_0", "mass at ignition"], ["m_f", "mass at burnout"]]}, {"t": "p", "x": "Empty tanks and engines stay in $m_f$. They keep being accelerated after their propellant is gone, which keeps the mass ratio [[low]]."}]});
/* aero-propulsion-3 card 4: Fill (9.4 needed vs ≤ 7.6 from one stage) */
rc98("aero-propulsion-3",3,{"p": [{"t": "p", "x": "Low orbit needs about 7.8 km/s of orbital speed, plus what gravity and drag take on the way up."}, [{"t": "vt", "l": "Low orbit, with losses", "v": "Δv ≈ 9.4", "u": "km/s"}, {"t": "vt", "l": "One kerosene stage", "v": "≤ 7.6", "u": "km/s"}], {"t": "rel", "x": "With $V_e$ ≈ 3.3 km/s and 10 % structure: nearly 2 km/s [[short]], so orbital rockets use two or more stages."}]});
/* aero-propulsion-4 card 1: Fill */
rc98("aero-propulsion-4",0,{"p": [{"t": "p", "x": "A turbofan splits the air it takes in. The **core** stream goes through the compressor, burners and turbine."}, {"t": "p", "x": "The **bypass** stream goes [[around]] the core, pushed by the fan alone."}, {"t": "take", "x": "Bypass ratio = bypass flow ÷ core flow. A ratio of 10 sends 10 kg around the core for each 1 kg through it."}]});
/* aero-propulsion-4 card 3: Fill */
rc98("aero-propulsion-4",2,{"p": [{"t": "p", "x": "A high bypass ratio moves a lot of air in a big, [[slow]] jet, making thrust with less waste."}, [{"t": "pc", "l": "Airliner", "c": "cruise near Mach 0.8", "v": "BPR 9–12"}, {"t": "pc", "l": "Fighter", "c": "compact, flies supersonic", "v": "BPR 0.3–1"}], {"t": "p", "x": "A low-bypass engine is slim, and its fast jet still makes thrust at high flight speed."}]});
/* aero-stability-control-1 card 4: Fill */
rc98("aero-stability-control-1",3,{"p": [{"t": "giv", "lab": "Local pitch model", "rows": [["k", "10", "N·m/rad"], ["Δα", "0.1", "rad"]]}, {"t": "step", "f": "M = −k Δα = −10 × 0.1", "v": "−1", "u": "N·m", "fin": 1}, {"t": "p", "x": "Negative means nose-down: the moment [[opposes]] the disturbance. On its own that doesn't show the oscillations will decay."}]});
/* aero-stability-control-2 card 2: Fill */
rc98("aero-stability-control-2",1,{"p": [{"t": "eq", "lab": "Static margin", "eq": "SM = (x_{np} − x_{cg}) / c", "cap": "both positions measured aft from the same reference", "vars": [["x_{np}", "neutral point"], ["x_{cg}", "center of gravity"], ["c", "mean aerodynamic chord"]]}, {"t": "p", "x": "$SM$ = 0.1: the center of gravity is a tenth of a chord [[ahead of]] the neutral point."}]});
/* aero-stability-control-2 card 4: Fill (sign → direction) */
rc98("aero-stability-control-2",3,{"p": [{"t": "giv", "lab": "Fixed controls", "rows": [["c", "2", "m"], ["x_{np}", "1.2", "m"], ["x_{cg}", "1.0", "m"], ["C_{Lα}", "5", "rad^{-1}"]]}, {"t": "step", "f": "SM = (1.2 − 1.0) / 2", "v": "0.1", "u": ""}, {"t": "step", "f": "C_{mα} = −0.1 × 5", "v": "−0.5", "u": "rad^{-1}", "fin": 1}, {"t": "p", "x": "Negative slope: more angle of attack brings a [[nose-down]] moment."}]});
/* aero-stability-control-3 card 3: Fill */
rc98("aero-stability-control-3",2,{"p": [{"t": "p", "x": "Signs: positive $δ$ is trailing edge down, in degrees. That lifts the tail and pitches the nose down, so $C_δ$ is [[negative]]."}, {"t": "p", "x": "Set $C_m$ = 0 and solve for the elevator angle:"}, {"t": "eq", "eq": "δ = (SM·C_L − C_{m0})/C_δ", "cap": "linear model, angles in degrees"}]});
/* aero-stability-control-3 card 4: Fill (sign → direction) */
rc98("aero-stability-control-3",3,{"p": [{"t": "giv", "lab": "Trim at one lift coefficient", "rows": [["C_{m0}", "0.02", ""], ["SM", "0.1", ""], ["C_L", "0.5", ""], ["C_δ", "−0.01", "per °"]]}, {"t": "step", "f": "SM · C_L − C_{m0} = 0.05 − 0.02", "v": "0.03", "u": ""}, {"t": "step", "f": "δ = 0.03 / (−0.01)", "v": "−3", "u": "°", "fin": 1}, {"t": "p", "x": "Negative: trailing edge [[up]]. That pushes the tail down and adds the nose-up moment needed."}]});
/* aero-stability-control-4 card 1: Fill */
rc98("aero-stability-control-4",0,{"p": [{"t": "p", "x": "An aft tail balances pitch with a modest force on a [[long]] lever arm."}, {"t": "p", "x": "That force also counts in the vertical balance, so it changes how much lift the wing must make."}]});
/* aero-aerodynamics-5 card 1: Fill */
rc98("aero-aerodynamics-5",0,{"p": [{"t": "eq", "lab": "Mach number", "eq": "M = V / a", "vars": [["V", "flight speed"], ["a", "local speed of sound"]]}, {"t": "p", "x": "For a typical wing, below about Mach 0.8 the flow stays [[subsonic]] everywhere around the aircraft. Above Mach 1, the aircraft is supersonic."}, {"t": "vt", "l": "250 m/s in 217 K air", "v": "M ≈ 0.85", "u": ""}]});
/* cool-roche-1 card 3: swap: 'between' was free (p 0.97) */
rc98("cool-roche-1",2,{"p": [{"t": "vars", "lab": "First, the symbols", "vars": [["R", "planet's radius"], ["ρ_p", "planet's density"], ["ρ_m", "moon's density"]]}, {"t": "eq", "lab": "Fluid moon", "eq": "d ≈ 2.44 R (ρ_p / ρ_m)^{1/3}", "cap": "circular orbit, moon held together by gravity alone"}, [{"t": "eq", "lab": "Rigid moon", "eq": "d ≈ 1.26 R (ρ_p / ρ_m)^{1/3}"}, {"t": "p", "x": "A rigid moon holds on [[closer]]. Real moons fall between the two."}]]});
/* cool-roche-1 card 5: Fill */
rc98("cool-roche-1",4,{"p": [{"t": "giv", "lab": "Earth and the Moon · fluid limit", "rows": [["R", "6,371", "km"], ["ρ_p", "5,514", "kg/m^3"], ["ρ_m", "3,344", "kg/m^3"]]}, {"t": "step", "f": "(5,514 / 3,344)^{1/3}", "v": "1.181", "u": ""}, {"t": "step", "f": "d = 2.44 R × 1.181", "v": "≈ 18,400", "u": "km", "fin": 1}, {"t": "p", "x": "The Moon orbits at 384,400 km, about 21 times [[farther]] out. Saturn's bright rings sit near or inside its Roche limit, where loose ice can't gather into a moon."}]});
