# Multi-step question audit (B2, b226, 2026-12-06, read-only)

Question: which numeric fill questions need more than one equation, and do they already go step 1 → step 2?

**Caveat:** QD30 also lists related equations, so some questions in list A need only one (aero1#2 does). Treat both lists
as candidates.

**Answer:** none of them do in the app. There is no step sequencing: the tools show all of a question's mapped equations
together (Poke shows the first two). The last column only says whether the prompt's wording itself leads through steps
(first / then / hence / derive). Fixing this is B1 (Opus); this file is its work list. No questions were changed.

Scanned 945 numeric fill questions: **268** have 2+ equations mapped in QD30; **85** more have an explanation that
looks like it chains results (3+ equals signs and then/thus/hence/so). The second list is a script guess, not read by hand.

## A. Two or more mapped equations

| question | prompt | mapped equations | prompt leads in steps |
|---|---|---|---|
| mech2#2 | A 15-tooth pinion at 1800 rpm drives a 45-tooth gear. Output speed in rpm? | ωout = ωin · Nin / Nout ; Tout = Tin · Nout / Nin | no |
| aero1#2 | Same wing and air, but you double airspeed. Lift becomes how many times larger? | q = ½ρV² ; L = qS·CL | no |
| aero2#1 | ve = 3000 m/s, m0 = 10 t, mf = 2 t. Find Δv in m/s. | Δv = ve · ln(m0 / mf) ; ve = Isp · g0 ; Dv = Dv1 + Dv2 | no |
| mech4#2 | A rectangular section is 20.0 mm wide and 40.0 mm tall in the bending direction. Using I =… | I = bh³ / 12 ; I = πd⁴ / 64 ; σ = Mc / I | no |
| mech-beams-2#1 | A cantilever 500 mm long carries a 100 N tip load. Its section is 40 mm tall with I = 106,… | σ = Mc / I ; Mmax = PL | no |
| aero-aerodynamics-1#1 | Air has density ρ = 1.2 kg/m³ and speed V = 10 m/s. What is its dynamic pressure q in Pa? | q = ½ρV² ; p0 = p + q | no |
| aero-aerodynamics-2#0 | A wing flies at V = 20 m/s in air of density ρ = 1.0 kg/m³. With area S = 2 m² and lift co… | L = qS·CL ; q = ½ρV² ; D = qS·CD | no |
| aero-aerodynamics-2#1 | An aircraft weighs W = 600 N and flies steadily and level at V = 20 m/s in air with ρ = 1.… | L = qS·CL ; q = ½ρV² ; D = qS·CD | no |
| aero-aerodynamics-2#2 | A wing has CL = 0.6 and CD = 0.03 using the same reference area. If its lift is L = 1000 N… | D = qS·CD ; L = qS·CL ; CD = CD0 + k·CL² | no |
| aero-aerodynamics-3#0 | An aircraft stalls at Vstall = 20 m/s in straight, level flight. At unchanged density and … | Vstall = √(2nW / (ρS·CL,max)) ; n = 1/cos(φ) | no |
| aero-aerodynamics-3#2 | An aircraft’s straight-and-level stall speed is 20 m/s. It flies at 30 m/s with unchanged … | Vstall = √(2nW / (ρS·CL,max)) ; n = 1/cos(φ) | no |
| aero-aerodynamics-4#0 | An aircraft has W = 4000 N, S = 10 m², ρ = 1.0 kg/m³, CD0 = 0.02, and k = 0.08. Assuming t… | CL = √(CD0 / k) ; L = qS·CL ; q = ½ρV² | no |
| cs-data-structures-3#0 | A chained hash table holds n = 600 entries in m = 200 buckets. It grows to 800 buckets wit… | α = n / m ; O(1 + α) | no |
| mech-thermodynamics-1#2 | A closed system receives heat Q = 90 J and does work W = 30 J. Neglecting kinetic and pote… | ΔU = Q − W ; W = pΔV ; ΔU = m·cv·ΔT | no |
| mech-thermodynamics-2#0 | An ideal gas expands at p = 100 kPa from 0.02 to 0.05 m³ while receiving Q = 8 kJ. Boundar… | ΔU = Q − W ; W = pΔV | no |
| mech-thermodynamics-2#1 | A rigid tank contains m = 2 kg of ideal gas with cv = 0.75 kJ/(kg·K). It receives Q = 30 k… | ΔU = m·cv·ΔT ; ΔU = Q − W | no |
| mech-thermodynamics-2#2 | An adiabatic closed system receives 12 kJ of shaft work. It contains m = 2 kg of ideal gas… | ΔU = m·cv·ΔT ; ΔU = Q − W | no |
| mech-thermodynamics-3#0 | An adiabatic nozzle has no shaft work. Enthalpy falls by 20 kJ/kg, inlet speed V1 is negli… | ws = h1 − h2 + (V1² − V2²)/2 ; h = u + pv | no |
| mech-thermodynamics-3#1 | An adiabatic turbine has h1 − h2 = 100 kJ/kg, V1 = 200 m/s, V2 = 100 m/s, and ṁ = 2 kg/s. … | ws = h1 − h2 + (V1² − V2²)/2 ; Ps = ṁ · ws | no |
| mech-thermodynamics-4#0 | An engine operates only between reservoirs at Th = 600 K and Tc = 300 K. It receives Qh = … | W = ηmax·Qh ; ηmax = 1 − Tc/Th | no |
| mech-thermodynamics-4#2 | A cyclic engine receives Qh = 120 kJ at Th = 600 K and rejects Qc = 80 kJ at Tc = 300 K. W… | Sgen = Qc/Tc − Qh/Th ; ηmax = 1 − Tc/Th | no |
| elec-sensors-2#0 | A linear pressure sensor produces 0.5 V at 0 kPa and 4.5 V at 200 kPa. What pressure x in … | x = (V − b) / s ; s = (V2 − V1) / (x2 − x1) ; V = s·x + b | no |
| elec-sensors-2#1 | A linear temperature sensor produces 1 V at 10 °C and 3 V at 50 °C. What output V in volts… | V = s·x + b ; s = (V2 − V1) / (x2 − x1) ; x = (V − b) / s | no |
| elec-sensors-2#2 | A pressure sensor has sensitivity s = 0.02 V/kPa. A zero-pressure check now reads 0.7 V. A… | x = (V − b) / s ; V = s·x + b | no |
| elec-sensors-3#0 | Two independent temperature measurements have standard uncertainties ua = 0.3 K and ub = 0… | u = √(ua² + ub²) ; um = u/√N | no |
| elec-sensors-4#0 | A sensor samples at fs = 1000 Hz. Interference at f = 900 Hz is not filtered out. Using fa… | fa = abs(f − k·fs) ; fs > 2B | no |
| mech-heat-transfer-1#1 | A slab has k = 2 W/(m·K), area A = 1 m², thickness L = 0.1 m, and temperature difference Δ… | Q̇ = kAΔT / L ; Rcond = L / (kA) ; Q̇ = ΔT / R | no |
| mech-heat-transfer-2#0 | Two layers in series have thermal resistances R1 = 0.2 K/W and R2 = 0.3 K/W. Their outer f… | Q̇ = ΔT / R ; Rtotal = R1 + R2 + R3 | no |
| mech-heat-transfer-2#1 | A surface rejects Qdot = 60 W to air at Tair = 25 °C. Its area is A = 0.2 m² and convectio… | Q̇ = ΔT / R ; Rconv = 1 / (hA) | no |
| mech-heat-transfer-2#2 | A wall has layers R1 = 0.1 K/W and R2 = 0.4 K/W between faces at 100 °C and 20 °C. R1 touc… | Q̇ = ΔT / R ; Rtotal = R1 + R2 + R3 | no |
| mech-heat-transfer-3#0 | A lumped object has m = 0.2 kg, c = 500 J/(kg·K), h = 20 W/(m²·K), and exposed area A = 0.… | θ = θ0·exp(−t/τ) ; τ = mc / (hA) | no |
| mech-heat-transfer-4#0 | A source generates P = 20 W through shared contact resistance Rc = 0.5 K/W. Downstream pat… | Q̇ = ΔT / R ; Rtotal = R1 + R2 + R3 ; Req = 1/(1/R1 + 1/R2) | no |
| mech-heat-transfer-4#2 | A source must stay at or below Ts = 65 °C in Ta = 25 °C air while generating P = 20 W. Sha… | Q̇ = ΔT / R ; Req = 1/(1/R1 + 1/R2) ; Rtotal = R1 + R2 + R3 | no |
| cs-networking-2#0 | A 1500-byte packet crosses a 12 Mb/s link with propagation delay tp = 2 ms. Ignore other d… | tx = L / R ; tp = d / v | no |
| cs-networking-2#1 | A 1000-byte packet crosses two 8 Mb/s links through a store-and-forward router. Each link … | T = k·(L/R + tp) ; tx = L / R ; tp = d / v | no |
| cs-networking-2#2 | A 2000-byte packet uses a 16 Mb/s link over d = 200 km. Signal speed is v = 2 × 10⁸ m/s. I… | tx = L / R ; tp = d / v | no |
| cs-networking-3#0 | A connection has bottleneck rate R = 20 Mb/s, usable window W = 50,000 bytes, and RTT = 0.… | Rw = 8·W/RTT ; ≤ min(R, 8W / RTT) ; W = R·RTT/8 | no |
| cs-networking-3#1 | A connection must fully utilize R = 40 Mb/s with RTT = 0.05 s. Ignoring losses and overhea… | W = R·RTT/8 ; ≤ min(R, 8W / RTT) | no |
| gdt-datums-3#0 | A hole’s size limits are Ø8.0–8.3, with Ø0.2 position at MMC. It measures Ø8.25. What posi… | tp = t0 + b ; bonus = actual − MMC | no |
| gdt-datums-3#1 | A hole has MMC Ø12.0 and Ø0.3 position at MMC. What is its virtual condition, in mm? | VC = MMC − tol ; smallest allowed hole | no |
| gdt-datums-4#0 | Five dimensions in a chain each carry ±0.05 mm. What is the worst-case tolerance on the re… | tw = n·t ; tr = t·√n | no |
| gdt-datums-4#1 | For the same chain, what is the RSS tolerance on the gap, in ±mm? | tr = t·√n ; tw = n·t | no |
| cam-feeds-1#0 | Vc = 150 m/min and D = 12 mm. What spindle speed is needed, in rpm? | n = 1000·Vc / (π·D) ; Vc = π·D·n / 1000 | no |
| cam-feeds-1#3 | A 20 mm cutter runs at 800 rpm. What cutting speed is that, in m/min? | Vc = π·D·n / 1000 ; n = 1000·Vc / (π·D) | no |
| cam-feeds-2#0 | 4000 rpm, 4 flutes, 0.04 mm per tooth. What is the feed rate, in mm/min? | vf = n·z·fz ; fz = vf / (n·z) | no |
| cam-feeds-3#0 | ap = 2 mm, ae = 8 mm, vf = 900 mm/min. What is Q, in mm³/min? | Q = ap·ae·vf ; P = Q·u | no |
| cam-feeds-3#1 | A cut with ap = 2 mm, ae = 8 mm and vf = 900 mm/min is in steel with u = 3 W·s/mm³. What c… | P = Q·u ; Q = ap·ae·vf | no |
| cam-feeds-4#0 | fz = 0.06 mm per tooth at ae/D = 0.1. What is the actual maximum chip thickness, in mm? | hm = fz·2·√((ae/D)·(1 − ae/D)) ; vf = n·z·fz | no |
| ml-learning-2#0 | L = (w − 3)², starting at w = 0 with η = 0.1. What is w after two steps? | wn = w − η·g ; g = 2·(w − t) | no |
| ml-learning-2#1 | L = (w − 5)², w = 1, η = 0.25. What is w after one step? | wn = w − η·g ; g = 2·(w − t) | no |
| ctrl-feedback-2#0 | τ = 5 s and the final change is 100 °C. How far has the output risen after 5 s, in °C? | y = Dy·(1 − exp(−t/τ)) ; ts = 4·τ | no |
| ctrl-feedback-2#2 | After 2τ, what percentage of the final change has been reached? | y = Dy·(1 − exp(−t/τ)) ; ts = 4·τ | no |
| ctrl-feedback-4#0 | What is the percent overshoot for ζ = 0.5? | OS = 100·exp(−π·ζ/√(1 − ζ^2)) ; ts2 = 4/(ζ·ωn) | no |
| ctrl-feedback-4#1 | With ζ = 0.5 and ωn = 4 rad/s, what is the approximate 2% settling time, in s? | ts2 = 4/(ζ·ωn) ; OS = 100·exp(−π·ζ/√(1 − ζ^2)) | no |
| mfg-additive-2#0 | Layer height is 0.2 mm and a wall leans 60° from vertical. How far does each layer step ou… | st = t·tan(θ·π/180) ; θ = atan(w/(2·t))·180/π | no |
| mfg-additive-2#3 | Extrusion width 0.4 mm and layer height 0.2 mm. At what angle from vertical does each laye… | θ = atan(w/(2·t))·180/π ; st = t·tan(θ·π/180) | no |
| math-found-3#1 | Two forces add to Fx = 30 N and Fy = 40 N. What is the resultant magnitude, in N? | F = √(Fx^2 + Fy^2) ; n = √(x^2 + y^2 + z^2) | no |
| math-found-4#2 | r = (0.3, 0) m and F = (0, 20) N. What is the moment about the origin, in N·m (countercloc… | Mo = rx·Fy − ry·Fx ; c = a·d − b·e | no |
| code-matlab-1#4 | x = linspace(0, 10, 6). What is x(3)? | xk = a + (k − 1)·(b − a)/(Np − 1) ; cnt = (hi − lo)/st + 1 | no |
| mat-basics-1#0 | A 10 kN load acts on a rod with a 50 mm² cross-section. What is the stress, in MPa? | σ = F / A ; σ = Eε | no |
| mat-basics-1#1 | Aluminum (E = 70 GPa) carries 140 MPa. What is the strain? | σ = Eε ; ε = δ / L | no |
| mat-basics-2#0 | A shaft has a yield strength of 350 MPa and sees 140 MPa. What is the safety factor agains… | FS = Sy/σ ; σa = Sy/FS | no |
| mat-basics-2#3 | Required safety factor is 2 and yield strength is 250 MPa. What is the maximum allowed wor… | σa = Sy/FS ; FS = Sy/σ | no |
| mat-basics-3#0 | Steel has E = 200 GPa and ρ = 7850 kg/m³. What is E/ρ, in MPa·m³/kg? | SE = E/ρ ; M = √E/ρ | no |
| mat-basics-3#3 | Aluminum: E = 70 GPa, ρ = 2700 kg/m³. Steel: E = 200 GPa, ρ = 7850 kg/m³. What is aluminum… | M = √E/ρ ; SE = E/ρ | no |
| mat-basics-4#0 | A polished steel sample has an ultimate strength of 600 MPa. Using the half rule, what is … | Se = 0.5·Su ; σmax = Kt · σnom | no |
| code-c-1#1 | `uint8_t x = 200; x = x + 100;` What is x? | r = (a + b) mod 2^n ; 0 to 2ⁿ − 1 | no |
| code-c-4#0 | In Q15, what integer stores 0.25? | N = x·2^f ; res = 1/2^f | no |
| code-c-4#1 | Q8.8 uses 8 fraction bits. What is the smallest step it can represent? | res = 1/2^f ; N = x·2^f | no |
| elec-circuits-1#0 | What is 220 Ω in series with 330 Ω, in Ω? | R = R1 + R2 ; R = R1R2 / (R1 + R2) | no |
| elec-circuits-1#1 | What is 300 Ω in parallel with 600 Ω, in Ω? | R = R1R2 / (R1 + R2) ; R = R1 + R2 | no |
| elec-circuits-2#0 | Vin = 9 V, R₁ = 2 kΩ (top), R₂ = 1 kΩ (bottom). What is Vout, in V? | Vout = Vin · R2 / (R1 + R2) ; V = IR | no |
| elec-circuits-2#1 | Currents of 2 A and 3 A flow into a node. Only one other wire connects to it. What current… | Iout = I1 + I2 ; V = IR | no |
| elec-circuits-2#4 | You want 3.3 V from 5 V with R₂ = 3.3 kΩ on the bottom. What top resistor R₁ is needed, in… | Vout = Vin · R2 / (R1 + R2) ; V = IR | no |
| elec-circuits-3#0 | A 100 Ω resistor has 5 V across it. How much power does it dissipate, in W? | P = V²/R ; P = V·I ; P = I²·R | no |
| elec-circuits-3#1 | A heater draws 10 A through wires totaling 0.1 Ω. How much power is lost in the wires, in … | P = I²·R ; P = V·I ; P = V²/R | no |
| elec-circuits-4#0 | A 12 V source with R₁ = 4 kΩ on top and R₂ = 4 kΩ on the bottom. What is the Thévenin resi… | Rth = R1·R2/(R1 + R2) ; R = R1R2 / (R1 + R2) ; Vout = Vin · R2 / (R1 + R2) | no |
| elec-circuits-4#1 | A battery reads 9.0 V open-circuit and 8.4 V while supplying 0.3 A. What is its internal r… | Rint = (Voc − Vl)/I ; V = IR | no |
| elec-circuits-4#4 | Vth = 10 V and Rth = 5 Ω feed a 5 Ω load. How much power does the load get, in W? | PL = Vth^2·RL/(Rth + RL)^2 ; P = I²·R ; R = R1 + R2 | no |
| mech-fluids-1#0 | What is the gauge pressure 5 m below the surface of fresh water, in kPa? Use ρ = 1000 kg/m… | p = ρgh ; p0 = p + ½·ρ·V² + ρ·g·z | no |
| mech-fluids-1#2 | A tire gauge reads 220 kPa. What is the absolute pressure, in kPa? Use 101 kPa for the atm… | pabs = pg + patm ; p = ρgh | no |
| mech-fluids-2#0 | Water flows at 2 m/s in a pipe that then halves its diameter. What is the speed in the nar… | V2 = A1·V1/A2 ; Q = A·V ; ṁ = ρAV | yes |
| mech-fluids-2#1 | A pipe has a 0.01 m² cross-section and water moves at 3 m/s. What is Q, in L/s? | Q = A·V ; ṁ = ρAV ; V2 = A1·V1/A2 | no |
| mech-fluids-3#0 | A tank drains through a hole 5 m below the water surface. What is the exit speed, in m/s? … | v = √(2·g·h) ; p0 = p + ½·ρ·V² + ρ·g·z ; Dp = ρ·(V2^2 − V1^2)/2 | no |
| mech-fluids-3#1 | Water speeds up from 1 m/s to 3 m/s in a level pipe. How much does pressure drop, in kPa? … | Dp = ρ·(V2^2 − V1^2)/2 ; p0 = p + ½·ρ·V² + ρ·g·z ; q = ½ρV² | no |
| mech-fluids-4#0 | Water (ρ = 1000 kg/m³, μ = 0.001 Pa·s) flows at 0.5 m/s in a 20 mm pipe. What is Re? | Re = ρVD / μ ; ṁ = ρAV | no |
| mech-fluids-4#1 | Laminar flow has Re = 1000. What is the Darcy friction factor f? | f = 64/Re ; Re = ρVD / μ | no |
| aero-propulsion-1#0 | A jet takes in 80 kg/s and speeds it from 250 m/s to 600 m/s. What is the thrust, in kN? I… | F = mdot·(Ve − V0) ; F = mdot·ve | no |
| aero-propulsion-1#1 | A rocket burns 50 kg/s with an exhaust speed of 3000 m/s. What is its thrust, in kN? Ignor… | F = mdot·ve ; F = mdot·(Ve − V0) | no |
| aero-propulsion-2#0 | An engine has Isp = 300 s. What is its effective exhaust speed, in m/s? Use g₀ = 9.81. | ve = Isp · g0 ; Isp = F/(mdot·g0) | no |
| aero-propulsion-2#1 | An engine makes 200 kN of thrust while burning 70 kg/s. What is its Isp, in s? | Isp = F/(mdot·g0) ; ve = Isp · g0 | no |
| aero-propulsion-3#0 | A stage has Ve = 3000 m/s, starts at 100 t and burns out at 25 t. What Δv does it give, in… | Δv = ve · ln(m0 / mf) ; ve = Isp · g0 ; Dv = Dv1 + Dv2 | no |
| aero-propulsion-3#1 | Two stages give 4.2 km/s and 5.1 km/s. What is the total Δv, in km/s? | Dv = Dv1 + Dv2 ; Δv = ve · ln(m0 / mf) | no |
| aero-propulsion-4#0 | A jet flies at 250 m/s with an average exhaust speed of 350 m/s. What is its propulsive ef… | ηp = 2·V0/(V0 + Ve) ; F = mdot·(Ve − V0) | no |
| aero-propulsion-4#1 | A turbofan has a core flow of 50 kg/s and a bypass flow of 500 kg/s. What is its bypass ra… | BPR = mb/mc ; ηp = 2·V0/(V0 + Ve) | no |
| mfg-sheet-1#1 | Sheet thickness is 2 mm and K = 0.4. How far is the neutral axis from the inside surface, … | ya = K·t ; BA = (θ·π/180)·(R + K·t) | no |
| mfg-sheet-2#0 | A 90° bend has R = 2 mm, t = 2 mm and K = 0.4. What is the bend allowance, in mm? | BA = (θ·π/180)·(R + K·t) ; ya = K·t | no |
| mfg-sheet-2#1 | An L-bracket has flat segments of 30 mm and 20 mm and one bend with BA = 4.4 mm. What is t… | Lb = s1 + s2 + BA ; BA = (θ·π/180)·(R + K·t) | no |
| mfg-sheet-4#3 | Air bending mild steel with V = 24 mm, the inside radius forms at about 16% of V. Roughly … | r = 0.16·V ; F = 1.33·L·t^2·UTS/V | no |
| ml-nn-1#1 | A neuron has w = (0.5, −1), b = 0.2 and input x = (2, 1). What is its ReLU output? | z = w1·x1 + w2·x2 + b ; yh = w·x + b | no |
| ml-nn-2#0 | w = 2.0, ∂L/∂w = 0.5 and η = 0.1. What is w after one gradient step? | wn = w − η·g ; g = 2·(w − t) | no |
| ctrl-pid-3#0 | At the 0 dB crossover, the open-loop phase is −135°. What is the phase margin, in degrees? | PM = 180 + φ ; GM = −G | no |
| ctrl-pid-3#1 | At −180° phase, the open-loop gain is −12 dB. What is the gain margin, in dB? | GM = −G ; PM = 180 + φ | no |
| ctrl-pid-4#0 | A loop runs at 1 kHz. Treating the hold as half a sample of delay, what delay is that, in … | Td = Ts/2 ; T = 1 / f | no |
| ctrl-pid-4#1 | The closed-loop bandwidth is 20 Hz. Using 20× as the rule of thumb, what sample rate is ne… | fs = 20·fb ; Td = Ts/2 | no |
| gdt-form-2#0 | A 0.05 mm perpendicularity zone applies to a face 50 mm tall. What is the largest tilt it … | θ = atan(t/h)·180/π ; m = 1000·t/L | no |
| gdt-form-2#3 | A 0.1 mm parallelism zone over a 200 mm long surface allows what tilt, in mm per meter? | m = 1000·t/L ; θ = atan(t/h)·180/π | no |
| gdt-form-3#3 | A CMM finds a point 0.12 mm outside nominal on a surface with a 0.2 mm profile, equally di… | ex = dev − t/2 ; dev = t/2 | no |
| gdt-form-4#1 | A 2 kg rotor has its center of mass 0.05 mm off-axis and spins at 3000 rpm. What is the un… | Fu = U·ω² ; U = m·e ; ω = 2πn / 60 | no |
| mech-machine-1#0 | An M10 bolt (d = 10 mm) needs 20 kN preload with K = 0.2. What torque is required, in N·m? | T = K·Fi·d ; Fp = At · Sp ; Fi = 0.75·Fp | no |
| mech-machine-1#1 | The same bolt is torqued to 40 N·m, but it is lubricated so K = 0.14. What preload results… | T = K·Fi·d ; Fi = 0.75·Fp ; Fp = At · Sp | no |
| mech-machine-2#0 | A motor delivers 15 kW at a shaft speed of 150 rad/s. What is the shaft torque, in N·m? | P = Tω ; ω = 2πn / 60 | no |
| mech-machine-2#1 | A solid 25 mm shaft carries 100 N·m. Its polar moment is J = πd⁴/32 = 38,350 mm⁴. What is … | τ = Tr / J ; J = πd⁴ / 32 | no |
| mech-machine-3#1 | A ball bearing with C = 20 kN carries P = 2 kN, so L10 = 1000 million revolutions. It runs… | Lh = L10·1000000/(60·n) ; L10 = (C/P)^3 | no |
| mech-machine-4#0 | Bolt stiffness kb = 200 kN/mm and member stiffness km = 800 kN/mm. What is the joint const… | Cj = kb/(kb + km) ; Fb = Fi + Cj·P | no |
| mech-machine-4#1 | With C = 0.2, a 10 kN external load is applied to a joint preloaded to 20 kN. What is the … | Fb = Fi + Cj·P ; Cj = kb/(kb + km) ; Ps = Fi/(1 − Cj) | no |
| mech-machine-4#2 | With C = 0.2 and a 20 kN preload, at what external load does the joint separate, in kN? | Ps = Fi/(1 − Cj) ; Fb = Fi + Cj·P ; Cj = kb/(kb + km) | no |
| civil-struct-1#0 | Floor beams are spaced 3 m apart, span 6 m and carry 5 kPa total. What is the total load o… | W = w·s·L ; wl = q·b | no |
| civil-struct-1#3 | A 1 m wide strip of floor carries 4 kPa over a 5 m span. What is the uniform load on the s… | wl = q·b ; W = w·s·L | no |
| civil-struct-3#0 | A pinned steel column has E = 200 GPa, I = 8 × 10⁶ mm⁴ and L = 4 m. What is Pcr, in kN? | Pcr = π²EI / (KL)² ; I = bh³ / 12 | no |
| civil-struct-4#1 | A steel beam’s nominal moment capacity is 90 kN·m, with φ = 0.9. What is its design capaci… | Md = φ·Mn ; Mu = 1.2·MD + 1.6·ML | no |
| elec-mcu-1#0 | A 3.3 V pull-up of 10 kΩ goes to a button to ground. How much current flows while it’s pre… | V = IR ; P = V²/R | no |
| elec-mcu-1#2 | An LED (2.0 V drop) runs from a 3.3 V pin at 5 mA. What series resistor is needed, in Ω? | R = (Vs − Vf) / I ; V = IR | no |
| elec-mcu-2#1 | A 1 kHz PWM signal is at 40% duty. How long is it high each period, in ms? | ton = D·T ; T = 1 / f | no |
| elec-mcu-2#3 | A timer has 8-bit resolution. How many duty-cycle steps does it offer? | Ns = 2^n ; 2ⁿ | no |
| elec-mcu-3#0 | A 10-bit ADC uses Vref = 5 V. What voltage is one step, in mV? | LSB = Vref/2^n ; 2ⁿ | no |
| elec-mcu-3#1 | A 12-bit ADC with Vref = 3.3 V reads 2048. What voltage is that, in V? | V = code·Vref/2^n ; LSB = Vref/2^n | no |
| elec-mcu-4#0 | At 9600 baud with 8N1 framing, how many bytes per second can a UART send? | Rb = baud/Nf ; tmsg = nB·Nf/baud | no |
| elec-mcu-4#1 | A 1 kB (1024 byte) message goes out at 115,200 baud, 8N1. How long does it take, in ms? | tmsg = nB·Nf/baud ; Rb = baud/Nf | no |
| cam-feeds-speeds-1#1 | A tool has D = 20 mm and n = 1500 revolutions per minute. What is Vc in m/min? | Vc = π·D·n / 1000 ; n = 1000·Vc / (π·D) | no |
| cam-feeds-speeds-2#0 | A tool has z = 4 teeth and runs at n = 2500 revolutions per minute. With fz = 0.04 mm/toot… | vf = n·z·fz ; tm = 60·L/vf | no |
| cam-feeds-speeds-2#1 | A two-tooth tool runs at n = 3000 revolutions per minute and vf = 300 mm/min. A four-tooth… | fz = vf / (n·z) ; vf = n·z·fz | no |
| cam-feeds-speeds-3#0 | A 10 mm tool requests Vc = 200 m/min, but nmax = 5000 revolutions per minute. For z = 4 an… | vf = n·z·fz ; n = 1000·Vc / (π·D) | no |
| cam-feeds-speeds-3#2 | A six-tooth tool runs at 5000 revolutions per minute. Target fz is 0.04 mm/tooth, but actu… | pct = 100·fa/ft ; vf = n·z·fz | no |
| cam-feeds-speeds-4#0 | A cut has ae = 5 mm, ap = 2 mm, vf = 600 mm/min, and u = 2 J/mm³. At n = 300 revolutions p… | P = Tω ; P = Q·u ; Q = ap·ae·vf | no |
| cam-feeds-speeds-4#2 | A model allows Pcut = 300 W with u = 3 J/mm³, ae = 4 mm, and ap = 2 mm. What maximum feed … | P = Q·u ; Q = ap·ae·vf | no |
| elec-motors-drives-2#0 | A motor has V = 12 V, R = 2 Ω, kt = 0.1 N·m/A, and ke = 0.1 V·s/rad. At electromagnetic to… | V = R·I + ke·ω ; τ = kt·I | no |
| elec-motors-drives-2#1 | A motor has R = 1 Ω, ke = 0.05 V·s/rad, and kt = 0.05 N·m/A. What terminal voltage V is re… | V = R·I + ke·ω ; τ = kt·I | no |
| elec-motors-drives-3#0 | A motor has kt = 0.1 N·m/A, current I = 4 A, opposing torque τload = 0.1 N·m, and J = 0.01… | Dw = (τm − τl)·t/J ; τ = kt·I | no |
| elec-motors-drives-3#1 | A drive has Vmax = 24 V and Imax = 4 A. The motor has R = 2 Ω and ke = 0.1 V·s/rad. At wha… | V = R·I + ke·ω ; τ = kt·I | no |
| elec-motors-drives-4#0 | A motor has V = 12 V, R = 2 Ω, ke = 0.1 V·s/rad, and ω = 140 rad/s. Using current positive… | P = V·I ; V = R·I + ke·ω | no |
| elec-motors-drives-4#1 | At ω = 140 rad/s, a motor has kt = 0.1 N·m/A, I = −1 A, and R = 2 Ω. Ignoring other losses… | P = Tω ; τ = kt·I | no |
| aero-stability-control-1#1 | Using M = −kΔα with k = 10 N·m/rad and Δα = 0.1 rad, what is M in N·m? | M = −k·da ; Cma = −CLa·(xnp − xcg)/c | no |
| aero-stability-control-2#0 | An aircraft has c = 2 m, xnp = 1.2 m, xcg = 1.0 m, and CLα = 5 rad⁻¹. What is Cmα in rad⁻¹… | Cma = −CLa·(xnp − xcg)/c ; SM = (xnp − xcg)/c ; Cma = −CLa·SM | no |
| aero-stability-control-2#1 | An aircraft initially has SM = 0.15 and chord c = 200 mm. Its center of gravity moves aft … | SM = (xnp − xcg)/c ; Cma = −CLa·SM ; Cma = −CLa·(xnp − xcg)/c | no |
| aero-stability-control-3#0 | Using Cm = Cm0 − SM CL + Cδδ, take Cm0 = 0.02, SM = 0.1, CL = 0.5, and Cδ = −0.01 per degr… | Cm = Cm0 − SM·CL + Cd·δ ; SM = (xnp − xcg)/c | no |
| aero-stability-control-3#1 | An aircraft has Cm0 = 0.02, SM = 0.2, and Cδ = −0.01 per degree. Its most negative elevato… | Cm = Cm0 − SM·CL + Cd·δ ; SM = (xnp − xcg)/c | no |
| aero-stability-control-4#0 | A tail has ρ = 1 kg/m³, Vt = 20 m/s, St = 0.5 m², and lt = 2 m. What /CLt/ is needed to ba… | M = qt·St·CLt·lt ; q = ½ρV² ; L = qS·CL | no |
| aero-stability-control-4#1 | An aircraft weighs W = 1000 N and requires a downward tail force Ft = 100 N for trim. Wing… | Lw = W + Ft ; L = qS·CL ; M = qt·St·CLt·lt | no |
| adc-what#1 | A 12-bit ADC uses a 4.096 V reference. How big is one LSB? | LSB = Vref/2^n ; 2ⁿ | no |
| adc-sampling#0 | A 7 kHz tone is sampled at 10 kHz. At what frequency does it appear in the data? | fa = abs(f − k·fs) ; fs > 2B | no |
| cond-4-20#0 | A 4–20 mA signal reads 12 mA. What percentage of the range is that? | pct = 100·(I − 4)/16 ; P = Pfs·(I − 4)/16 | no |
| cond-4-20#4 | What voltage appears across a 250 Ω receiver resistor at 20 mA? | V = IR ; P = V²/R | no |
| talk-margin#0 | A material yields at 300 MPa and the working stress is 120 MPa. What is the factor of safe… | FS = Sy/σ ; σa = Sy/FS | no |
| mech-vibration-resonance-2#3 | For an underdamped viscous mode with dimensionless logarithmic decrement δ = 0.2773, calcu… | ζ = δ/√(4π² + δ²) ; δ = ln(x1/x2)/n | no |
| mech-vibration-resonance-3#2 | A linear base-excited isolator has dimensionless frequency ratio r = 3.00 and damping rati… | TR = √((1 + (2ζr)²)/((1 − r²)² + (2ζr)²)) ; r = f/fn | no |
| mech-vibration-resonance-4#2 | A simplified non-gyroscopic rotor has effective lateral stiffness 200000 N/m and modal mas… | Nc = 60fn ; fn = √(k/m)/(2π) | no |
| mech-vibration-resonance-4#3 | A predicted critical speed is 2400 rpm and maximum operating speed is 1800 rpm. The projec… | sep = (Nc − Nmax)/Nmax ; Nc = 60fn | no |
| mech-vibration-resonance-5#2 | A known single-plane unbalance comes from 12.0 g at radius 40.0 mm. What added correction … | mc = U/rc ; U = m·e | no |
| mech-vibration-resonance-5#3 | An unbalance magnitude U = 0.000480 kg·m rotates at 3000 rpm. Find rotating-force amplitud… | Fu = U·ω² ; ω = 2πn / 60 ; U = m·e | no |
| calc1-functions-1#1 | f(x) = x² − 4. What is f(5)? | y = a·x^2 + b·x + c ; y = a·x + b | no |
| calc1-limits-1#2 | Let f(u) = √u and g(x) = x − 4. What is the smallest real x for which f(g(x)) is defined? | y = √(x − c) ; y = 1/x | no |
| calc1-limits-2#0 | Find lim as x → 2 of (x² − 4)/(x − 2). | L = 2·c ; q = 2·x + h | no |
| calc1-limits-3#0 | f(x) = 2x + 1 for x < 3, and f(x) = 10 for x ≥ 3. What is the left-hand limit of f at x = … | y = a·x + b ; q = 2·x + h | no |
| calc1-continuity-1#1 | Set f(x)=(x²−9)/(x−3) for x≠3. Which dimensionless value f(3) makes f continuous? | L = 2·c ; y = a·x + b | no |
| calc1-continuity-3#1 | For dimensionless f(x)=x(2−x) on [0,2], what is its absolute maximum value? | yv = c − b^2/(4·a) ; xv = −b/(2·a) | no |
| calc1-derivative-rules-2#1 | For dimensionless f(x)=x²(x+1), evaluate f′(2). | d = p·v + u·q ; d = n·x^(n − 1) | no |
| calc1-derivative-rules-3#1 | For dimensionless f(x)=(3x+1)², evaluate f′(1). | d = n·u^(n − 1)·du ; d = n·x^(n − 1) | no |
| calc1-derivative-rules-4#1 | For dimensionless f(x)=x⁴, evaluate the second derivative f″(2). | d2 = n·(n − 1)·x^(n − 2) ; d = n·x^(n − 1) | no |
| calc1-implicit-4#1 | For dimensionless A(t)=πr(t)², at r=3 and r′=2, what is A′? | v = 2·π·r·u ; v = 4·π·r^2·u | no |
| calc1-applications-1#1 | For dimensionless f(x)=x² on [1,3], find the point c where f′(c) equals the endpoint avera… | m = (v − u)/(b − a) ; d = n·x^(n − 1) | no |
| calc1-applications-2#1 | For dimensionless f(x)=x³−3x, evaluate f at its local maximum x=−1. | d = n·x^(n − 1) ; x = −b/(2·a) | no |
| calc1-applications-3#1 | Linearize dimensionless f(x)=√x at x=4. Estimate f(4.10). | p = y + d·h ; p = y + d·h + c·h^2/2 | no |
| calc1-integrals-1#1 | For dimensionless f(x)=x on [0,2], use two equal subintervals and right endpoints. What is… | I = h·S ; I = c·(b − a) | no |
| calc1-integrals-4#1 | For dimensionless f(x)=x² on [0,3], calculate the average value. | v = I/(b − a) ; I = (b^(n + 1) − a^(n + 1))/(n + 1) | no |
| calc2-integration-2#1 | For radian x, evaluate ∫ from 0 to π of sin²(x) dx. | I = (b − a)/2 − (sin(2·b) − sin(2·a))/4 ; I = (b − a)/2 + (sin(2·b) − sin(2·a))/4 | no |
| calc2-integration-3#1 | With dimensionless x=5 sin(θ) and θ=π/6, calculate x. | x = a·sin(θ) ; x = a·tan(θ) | no |
| calc2-improper-numerical-3#1 | Approximate ∫ from 0 to 2 of dimensionless x² dx with Simpson’s rule using two subinterval… | I = h·(u + 4·v + w)/3 ; I = h·(u + v)/2 | no |
| calc2-improper-numerical-4#1 | A smooth-integrand Simpson calculation has estimated leading error 0.0160. Under fourth-or… | e = E/q^p ; R = (q^p·F − C)/(q^p − 1) | no |
| calc2-applications-1#1 | For dimensionless x on [0,1], find the area between y=x and y=x². | I = (b^(n + 1) − a^(n + 1))/(n + 1) ; A = h·w | no |
| calc2-applications-2#1 | Rotate the dimensionless region 0≤y≤x, 0≤x≤1 about the x-axis. Find its volume. | I = (b^(n + 1) − a^(n + 1))/(n + 1) ; V = π·r^2·h | no |
| calc2-series-1#1 | Find the sum of the dimensionless geometric series 3+1.5+0.75+… . | S = a/(1 − r) ; S = a·(1 − r^n)/(1 − r) | no |
| calc2-series-2#1 | Using the integral test, the tail of Σ1/n² after n=10 is at most ∫10∞ x^(−2)dx. Evaluate t… | E = n^(1 − p)/(p − 1) ; E = 1/(n + 1) | no |
| calc2-series-3#1 | For the alternating harmonic series Σ from n=1 of (−1)^(n+1)/n, give the standard error bo… | E = 1/(n + 1) ; E = n^(1 − p)/(p − 1) | no |
| calc2-power-series-1#1 | For dimensionless x, find the convergence radius of Σ from n=0 of ((x−2)/3)^n. | R = 1/abs(a) ; S = 1/(1 − x) | no |
| calc2-power-series-2#1 | Evaluate the degree-three Maclaurin polynomial 1+x+x²/2+x³/6 for exp(x) at dimensionless x… | P = f + d·h + q·h^2/2 + r·h^3/6 ; P = f + d·h + q·h^2/2 | no |
| calc2-power-series-4#1 | For dimensionless x, find lim as x→0 of [exp(x)−1−x]/x². | P = f + d·h + q·h^2/2 ; P = f + d·h + q·h^2/2 + r·h^3/6 | no |
| calc2-parametric-polar-2#1 | For dimensionless x(t)=3cos(t), y(t)=3sin(t), find arc length for 0≤t≤π. | L = r·θ ; v = √(p^2 + q^2) | no |
| calc2-parametric-polar-4#1 | For dimensionless r=6/(1+0.5cos(θ)), evaluate r at θ=0. | r = p/(1 + e·cos(θ)) ; x = r·cos(θ) | no |
| calc3-geometry-2#1 | For dimensionless vectors a=(1,2,3) and b=(4,−1,2), calculate a·b. | d = a·x + b·y + c·z ; p = d/n | no |
| calc3-geometry-4#1 | A circle has dimensionless radius 4. What is its curvature? | κ = 1/r ; a = v^2/r | no |
| calc3-partials-2#1 | For dimensionless f(x,y)=x²y+3y, calculate ∂f/∂x at (2,4). | d = n·x^(n − 1) ; d = p·u + q·v | no |
| calc3-partials-3#1 | At a dimensionless point, gradient=(3,4) and unit direction=(0,1). Find the directional de… | d = p·u + q·v ; g = √(p^2 + q^2) | no |
| calc3-partials-4#1 | For dimensionless z=x²+y² with x=t and y=2t, find dz/dt at t=1. | d = p·u + q·v ; d = p·u + q·v | no |
| calc3-optimization-2#1 | Minimize dimensionless x²+y² subject to x+y=4. What is the minimizing x-coordinate? | x = s/2 ; x = b·s/(a + b) | no |
| calc3-optimization-3#1 | Minimize dimensionless (x−3)² subject to x≤1. Find the minimizing x. | x = min(xs, xb) ; h = −g/H | no |
| calc3-optimization-4#1 | A dimensionless local quadratic model is q(h)=5+2h+(1/2)(6)h². Evaluate q(0.1). | P = f + d·h + q·h^2/2 ; P = f + p·h + q·k + (a·h^2 + 2·b·h·k + c·k^2)/2 | no |
| calc3-multiple-integrals-1#1 | Integrate dimensionless f(x,y)=x+y over the square 0≤x≤1, 0≤y≤1. | I = f·w·h ; A = h·w | no |
| calc3-multiple-integrals-2#1 | Using dimensionless coordinates, integrate f=1 over the disk r≤2. Give the area. | J = r ; V = 4·π·r^3/3 | no |
| calc3-multiple-integrals-3#1 | Find the dimensionless volume of a cylinder of radius 2 and height 3. | J = r ; V = π·r^2·h | no |
| calc3-multiple-integrals-4#1 | For spherical ρ=2 and polar angle φ=π/2, evaluate the dimensionless Jacobian factor ρ²sin(… | J = ρ^2·sin(φ) ; J = r | no |
| calc3-line-integrals-1#1 | A dimensionless constant field F=(2,0) acts along a straight path from (0,0) to (3,0). Fin… | W = a·h + b·k ; I = f·L | no |
| calc3-line-integrals-2#1 | A dimensionless potential is φ(x,y)=x²+y². Find the work of its gradient from (1,0) to (2,… | W = v − u ; W = a·h + b·k | no |
| calc3-line-integrals-3#1 | For dimensionless F=(−y/2,x/2), scalar curl is 1. Find counterclockwise circulation around… | C = k·A ; c = q − p | no |
| calc3-line-integrals-4#1 | For dimensionless F=(−y/(x²+y²),x/(x²+y²)), its dot product with the unit-circle tangent p… | C = 2·π·a ; C = k·A | no |
| calc3-surface-theorems-1#1 | A dimensionless constant field (0,0,3) crosses an upward-oriented flat region of area 2. F… | Φ = F·A·cos(θ) ; C = k·A | no |
| calc3-surface-theorems-2#1 | For dimensionless F=(x,y,z), divergence is 3. Find outward flux through a closed surface e… | Φ = d·V ; d = a + b + c | no |
| calc3-surface-theorems-3#1 | A dimensionless curl field is constant (0,0,2). Find its flux through an upward flat disk … | C = k·A ; Φ = F·A·cos(θ) | yes |
| calc3-surface-theorems-4#1 | For dimensionless F=(2x,3y,4z), find its divergence. | d = a + b + c ; Φ = d·V | no |
| diffeq-first-order-1#1 | For dimensionless y′=2y and y(0)=3, find y at t=ln(2). | y = y0·exp(k·t) ; y = K/(1 + (K/y0 − 1)·exp(−r·t)) | no |
| diffeq-first-order-2#1 | For dimensionless logistic y′=y(1−y/10), calculate the rate at y=2. | v = r·y·(1 − y/K) ; y = K/(1 + (K/y0 − 1)·exp(−r·t)) | no |
| diffeq-first-order-3#1 | Solve dimensionless y′+2y=6 with y(0)=1. Evaluate y at t=ln(2)/2. | y = q/p + (y0 − q/p)·exp(−p·t) ; μ = exp(p·t) | no |
| diffeq-second-order-1#1 | For dimensionless y″−3y′+2y=0, find the larger characteristic root. | r = (−b + √(b^2 − 4·a·c))/(2·a) ; r = (−b − √(b^2 − 4·a·c))/(2·a) | no |
| diffeq-second-order-2#1 | For dimensionless y″+4y=8, find a constant particular solution. | y = q/k ; ω = √(k/m) | no |
| diffeq-second-order-3#1 | For dimensionless y″+4y=0, find the angular natural frequency. | ω = √(k/m) ; ζ = c/(2·√(m·k)) | no |
| diffeq-laplace-1#1 | For dimensionless transform variable s=2, evaluate the Laplace transform 1/s of the consta… | Y = a/s ; Y = 1/(s − a) | no |
| diffeq-laplace-2#1 | For dimensionless g(t)=u(t−2)(t−2)², where u is the unit step, evaluate g(5). | G = exp(−a·s)·F ; Y = 1/(s − a) | no |
| diffeq-laplace-3#1 | For dimensionless h(t)=exp(−t) and unit-step input, the zero-state response is 1−exp(−t). … | y = K·(1 − exp(−t/τ)) ; H = k/(s + a) | no |
| diffeq-laplace-4#1 | For dimensionless transfer H(s)=2/(s+4), find the zero-frequency gain H(0). | H = k/(s + a) ; Y = 1/(s − a) | no |
| diffeq-systems-1#1 | For dimensionless y″+3y′+2y=0, let x1=y and x2=y′. At x1=1,x2=2, find x2′. | v = −a·x − b·y + u ; s = a + d | no |
| diffeq-systems-2#1 | For dimensionless diagonal system x′=diag(−2,−5)x, find the slower-decaying mode’s positiv… | τ = −1/λ ; z = z0·exp(λ·t) | no |
| diffeq-systems-3#1 | For dimensionless y′=y−y², evaluate the derivative of the right side at equilibrium y=1. | λ = r·(1 − 2·y/K) ; τ = −1/λ | no |
| diffeq-systems-4#1 | For dimensionless A=diag(−1,−2), find the first diagonal entry of exp(A t) at t=ln(2). | z = z0·exp(λ·t) ; τ = −1/λ | yes |
| diffeq-numerical-series-1#1 | For dimensionless y′=y, start at y=1 and take one forward Euler step of size 0.1. Find the… | z = y + h·f ; g = 1 + h·λ | no |
| diffeq-numerical-series-2#1 | For dimensionless y′=−10y, forward Euler has multiplier 1−10h. At h=0.15, find the multipl… | g = 1 + h·λ ; z = y + h·f | no |
| diffeq-pde-1#1 | A dimensionless periodic signal is f(x)=3cos(x)+2sin(2x). What is its cos(x) Fourier coeff… | c = I/N ; a = A·cos(ω·t) + B·sin(ω·t) | no |
| diffeq-pde-2#1 | For dimensionless X″+λX=0 on 0<x<π with X(0)=X(π)=0, find the smallest positive eigenvalue… | λ = (n·π/L)^2 ; ω = c·k | no |
| diffeq-pde-3#1 | For dimensionless diffusion with diffusivity 1, a mode sin(3x) has amplitude exp(−9t). Eva… | a = a0·exp(−α·k^2·t) ; a = A·cos(ω·t) + B·sin(ω·t) | no |
| linalg-matrices-1#1 | For dimensionless A=[[1,2],[3,4]] and x=(2,1), find the first component of Ax. | y = a·x + b·z ; c = a·x + b·y | yes |
| linalg-matrices-2#1 | Solve dimensionless x+y=5 and x−y=1. What is x? | m = b/a ; dnew = d − m·c | no |
| linalg-matrices-3#1 | A consistent dimensionless linear system has 5 unknowns and coefficient rank 3. How many f… | f = n − r ; N = m·n | no |
| linalg-matrices-4#1 | For dimensionless A=[[1,1],[0,1]] and B=[[2,0],[0,3]], find entry (1,2) of AB using one-ba… | c = a·x + b·y ; y = a·x + b·z | no |
| linalg-spaces-1#1 | In dimensionless R³, what is the dimension of the span of (1,0,0),(0,1,0),(1,1,0)? | n = r + k ; k = n − d | no |
| linalg-spaces-2#1 | For dimensionless matrix A=[[1,2]], the null vector (x,1) satisfies A(x,1)=0. Find x. | x = −b·y/a ; x = p + t·v | no |
| linalg-spaces-3#1 | A dimensionless 4-by-7 matrix has rank 3. Find its nullity. | n = r + k ; k = m − r | no |
| linalg-spaces-4#1 | A dimensionless basis is b1=(1,1), b2=(1,−1). A vector has basis coordinates (3,2). Find i… | x = a·u + b·v ; x = p + t·v | yes |
| linalg-determinants-1#1 | For dimensionless A=[[2,1],[3,4]], find det(A). | D = a·d − b·c ; Dnew = s·D | no |
| linalg-determinants-2#1 | For dimensionless diagonal A=diag(2,5), solve Ax=(6,10). What is x2? | x = b/a ; r = b − a·x − c·y | no |
| linalg-determinants-3#1 | For dimensionless A=[[2,1],[4,3]], eliminate entry (2,1) without pivoting. What multiplier… | m = b/a ; x = (p·d − b·q)/(a·d − b·c) | no |
| linalg-determinants-4#1 | For dimensionless diagonal A=diag(1,0.01), find its Euclidean condition number. | κ = a/b ; κ = smax/smin | no |
| linalg-eigenvalues-1#1 | For dimensionless A=diag(2,5), vector v=(0,3) is an eigenvector. Find its eigenvalue. | y = λ·x ; s = a + d | no |
| linalg-eigenvalues-2#1 | For dimensionless A=diag(2,3), find the second diagonal entry of A³. | p = λ^n ; y = λ·x | no |
| linalg-eigenvalues-3#1 | For dimensionless A=[[1,1],[0,1]], find the upper-right entry of A³. | c = n·λ^(n − 1) ; p = λ^n | no |
| linalg-eigenvalues-4#1 | For dimensionless Q=diag(2,3) and x=(1,2), calculate xᵀQx. | q = a·x^2 + 2·b·x·y + c·y^2 ; y = λ·x | no |
| linalg-orthogonality-1#1 | Project dimensionless b=(3,4) onto the x-axis. What is the norm of the residual? | r = √(b^2 − p^2) ; c = d/N | no |
| linalg-orthogonality-2#1 | Orthogonalize dimensionless v=(1,1) against q=(1,0). What is the second component of the n… | q = x/n ; c = d/N | no |
| linalg-orthogonality-3#1 | Fit one dimensionless constant c to data 1,2,6 by minimizing (c−1)²+(c−2)²+(c−6)². Find c. | c = S/n ; c = (w1·y1 + w2·y2)/(w1 + w2) | no |
| linalg-orthogonality-4#1 | Two independent dimensionless measurements are 2 with variance 1 and 8 with variance 4. Fi… | c = (w1·y1 + w2·y2)/(w1 + w2) ; w = 1/σ^2 | no |
| linalg-svd-2#1 | Find the minimum-Euclidean-norm dimensionless solution of x1+x2=4. What is x1? | x = b/σ ; σ = √(λ) | no |
| linalg-svd-3#1 | A dimensionless matrix has singular values 5,3,1. What is the spectral-norm error of its b… | Es = sk ; E = √(a^2 + b^2) | no |
| linalg-svd-4#1 | Minimize dimensionless (2x−4)²+x². What is the regularized minimizer? | x = a·b/(a^2 + λ) ; x = b/σ | no |
| mech-shear-1#0 | A 10 mm diameter pin carries 8 kN in single shear. What is the average shear stress, in MP… | τ = V / A ; A = π·d^2/4 | no |
| mech-shear-1#1 | The same 8 kN load goes through the same 10 mm pin, now in double shear. What is the avera… | τ = F/(2·A) ; τ = V / A ; A = π·d^2/4 | no |
| mech-shear-2#0 | A rectangular beam 50 mm wide and 100 mm tall carries a shear force V = 10 kN. What is the… | τm = 3·V/(2·A) ; τ = V / A | no |
| mech-shear-2#2 | A solid round shaft 20 mm in diameter carries a transverse shear force of 6 kN. What is th… | τm = 4·V/(3·A) ; τ = V / A ; A = π·d^2/4 | no |
| mech-mohr-1#2 | With C = 50 MPa and R = 50 MPa, what is the largest principal stress σ1, in MPa? | σ1 = C + R ; σ2 = C − R | no |
| mech-mohr-1#5 | Pure shear: σx = σy = 0 and τxy = 30 MPa. What is σ1, in MPa? | R = √(((σx − σy)/2)² + τxy²) ; σ1 = C + R | no |
| aero-aerodynamics-5#0 | At 217 K the speed of sound is 295 m/s. An airliner cruises at 250 m/s. What is its Mach n… | M = V/a ; a = √(γ·R·T) | no |
| aero-aerodynamics-5#1 | For air at 288 K, a = √(1.4 × 287 × 288). What is the speed of sound, in m/s? | a = √(γ·R·T) ; M = V/a | no |
| aero-aerodynamics-5#2 | A jet flies at Mach 2. What is the half-angle of its Mach cone, in degrees? | μ = asin(1/M)·180/π ; M = V/a | no |
| numm-opt-1#1 | For dimensionless f(x₁,x₂)=3x₁²+2x₂² at x=(2,-1), use p=-∇f, α=0.08 and μ₁=0.02. Calculate… | s = −(g1² + g2²) ; fT = f0 + μ1·α·s | no |
| numm-opt-1#2 | A dimensionless calibration objective is f(q)=4(q-3)². At q=1, hold p=-f′(1) fixed; start … | αk = α0·ρ^k ; fT = f0 + μ1·α·s | yes |
| numm-opt-4#1 | For dimensionless f=(x-1)² and g=x+3≤0, minimize the clipped augmented objective with μ=4 … | x = (2·x0 − μ·c − λ)/(2 + μ) ; λn = λ + μ·g | yes |
| numm-reg-1#0 | Fit the dimensionless model ŷ=a₀+a₁x by ordinary least squares with an intercept. For n=5,… | a1 = (n·Sxy − Sx·Sy)/(n·Sxx − Sx²) ; a0 = (Sy − a1·Sx)/n | no |
| ctrl-exam-2#0 | An ideal undamped spacecraft axis has J=8 kg·m², Kp=32 N·m/rad and rate gain Kd=16 N·m·s/r… | ζ = Kd/(2·√(J·Kp)) ; ωn = √(Kp/J) | yes |
| ctrl-exam-2#1 | For a rigid axis with J=6 kg·m², Kp=24 N·m/rad and Kd=12 N·m·s/rad, starting at rest, calc… | ζ = Kd/(2·√(J·Kp)) ; OS = 100·exp(−π·ζ/√(1 − ζ²)) | no |
| ctrl-exam-2#2 | A rigid-axis PD model has J=7.5 kg·m², Kp=30 N·m/rad and Kd=12 N·m·s/rad. Check that it is… | ts = 4/(ζ·ωn) ; ζ = Kd/(2·√(J·Kp)) ; ωn = √(Kp/J) | yes |
| ctrl-exam-4#2 | For a zero-free standard second-order system with poles -4±2j s⁻¹ and zero initial conditi… | ζ = a/√(a² + b²) ; OS = 100·exp(−π·ζ/√(1 − ζ²)) | yes |

## B. Explanation looks chained (heuristic)

| question | prompt | mapped equations | prompt leads in steps |
|---|---|---|---|
| mech-gear-2#0 | A 20-tooth gear drives a 50-tooth gear at 1200 rpm. What is the output speed? | — | no |
| mech-gear-2#1 | Same pair (20 → 50 teeth). The input torque is 12 N·m. Ignoring losses, what is the output… | — | no |
| mech-gear-3#3 | A helical gear has a tangential force of 5.0 kN and an axial thrust of 1.82 kN. What is th… | — | no |
| mech-gear-4#3 | A planetary set has a 20-tooth sun and a 70-tooth ring. The ring is held, the sun turns at… | — | no |
| ctrl-feedback-3#1 | What loop gain Kp·K gives a 2% steady-state error? | ess = 1/(1 + L) | no |
| math-found-1#0 | How many mm² are in 0.5 m²? | Amm = Am·10^6 | no |
| code-matlab-4#1 | A = [2 0; 0 4] and b = [6; 8]. What is the second element of A \ b? | x = b/a | no |
| calc1-integrals-3#1 | For dimensionless G(x)=∫ from 0 to x² of t³ dt, evaluate G′(2). | G = f·du | no |
| calc2-integration-4#1 | For dimensionless x, 1/[x(x+1)]=A/x+B/(x+1). What is B? | B = 1/xr | no |
| numm-opt-1#0 | For dimensionless f(x₁,x₂)=3x₁²+2x₂² at x=(2,-1), form p=-∇f. What is p₁? | s = −(g1² + g2²) | no |
| numm-opt-2#0 | For dimensionless f=4x₁²+3x₂² at x=(1.5,-2), take one gradient-descent step with α=0.06. D… | xn = (1 − 2·a·α)·x | yes |
| numm-opt-2#1 | For dimensionless f=5(x₁-2)²+2(x₂+3)², start at x=(-1,1). Solve Hp=-∇f for a full Newton s… | p = −gi/hi | no |
| numm-opt-3#0 | Minimize dimensionless f=(x₁+2)²+3x₂² with g=x₁+4≤0. At candidate (-4,0), calculate σ from… | σ = −fg/gg | no |
| numm-opt-3#2 | Minimize dimensionless f=2(x₁-1)²+x₂² with g=x₁+2≤0. Use stationarity, feasibility, σ≥0 an… | σ = −fg/gg | no |
| numm-opt-4#0 | For dimensionless f=(x-1)², g=x+3≤0 and μ=6, minimize f̂=f+(μ/2)max(0,g)². What is the min… | x = (2·x0 − μ·c)/(2 + μ) | no |
| numm-opt-4#2 | A dimensionless constrained calibration has f=3(x-2)² and g=x+1≤0. What multiplier estimat… | σ = −fg/gg | no |
| numm-reg-1#2 | A fixed dimensionless polynomial has coefficient vector a=[1;2;0.5]. On held-out inputs x=… | RMSE = √(SSE/n) | no |
| ctrl-exam-1#2 | For unity feedback around K/[s(s+3)(s+7)] with rates 3 and 7 s⁻¹, at what frequency does t… | — | no |
| ctrl-exam-3#0 | An ideal vertical vehicle has mass m=1.8 kg and g=9.81 m/s². Its stable PD thrust is T=Kp(… | e = m·g/Kp | no |
| ctrl-exam-3#1 | A stable PD altitude loop uses Kp=50 N/m and gravity feedforward m_hat g. Actual mass is 2… | e = (m − mh)·g/Kp | no |
| ctrl-exam-4#0 | For a standard zero-free second-order step response, maximum overshoot is 15%. Convert it … | ζ = −ln(M)/√(π² + ln(M)²) | no |
| p1-vec-1#1 | A tabletop has an area of 2.5 m². What is its area in cm²? | — | no |
| p1-vec-4#3 | A = (3.0, −2.0) m and B = (−7.0, 5.0) m. What is the magnitude of A + B? | — | no |
| p1-vec-4#4 | A plane flies 20.0 km at 30°, then 15.0 km at 120° (angles from +x). What is the magnitude… | — | yes |
| p1-1d-3#3 | The graph shows a cart's velocity on a straight track. What is its acceleration? | — | no |
| p1-nl-3#1 | A 3.0 kg box rests on a level table with nothing else touching it. What is the normal forc… | — | no |
| p1-nl-3#2 | A 10 kg box on a level floor is pushed with 50 N directed 30° below the horizontal. What i… | — | no |
| p1-app-2#5 | A crate on a tilting truck bed has μₛ = 0.45. At what angle does it start to slide? | — | no |
| p1-app-3#1 | Same machine (2.0 kg and 3.0 kg, a = 1.96 m/s²). What is the tension in the string? | — | no |
| p1-circ-1#4 | A car on a curve of radius 75 m has a centripetal acceleration of 3.0 m/s². How fast is it… | — | no |
| p1-circ-2#5 | A curve of radius 120 m is banked at 15°. At what speed does a car need no friction at all… | — | no |
| p1-circ-2#6 | Engineers want cars at 25 m/s to need no friction on a curve of radius 200 m. What bank an… | — | no |
| p1-circ-3#3 | A 70 kg rider passes the top of a loop of radius 10 m at 14 m/s. How hard does the track p… | — | no |
| p1-circ-3#5 | A car drives over a hump with a 30 m radius. At what speed do the passengers feel weightle… | — | no |
| p1-circ-5#6 | GPS satellites orbit once every 11.97 hours. How far are they from Earth's centre, in km? … | — | no |
| p1-en-1#0 | You push a cart 8.0 m along the floor with a steady 50 N horizontal force. How much work d… | — | no |
| p1-en-3#3 | A skateboarder moving at 6.0 m/s at the bottom of a frictionless ramp rolls up it. How hig… | — | no |
| p1-en-4#4 | A 10 kg box starts from rest and slides 4.0 m down a ramp, dropping 2.0 m in height. Frict… | — | no |
| p1-mom-1#1 | A 0.45 kg football is kicked from rest to 25 m/s. The boot touches it for 0.010 s. What is… | — | no |
| p1-mom-1#5 | A hockey stick gives a 0.40 kg puck at rest an impulse of 2.0 N·s. How fast does the puck … | — | no |
| p1-mom-2#0 | A 60 kg skater and a 40 kg skater push off each other from rest. The 40 kg skater moves of… | — | no |
| p1-mom-2#1 | A 500 kg cannon fires a 5.0 kg ball at 150 m/s. How fast does the cannon recoil? | — | no |
| p1-mom-2#4 | A 90 kg astronaut (with suit), at rest in space, throws a 2.0 kg wrench at 9.0 m/s. How fa… | — | no |
| p1-mom-2#6 | A 0.20 kg cart and a 0.40 kg cart are held together with a squeezed spring, then released.… | — | yes |
| p1-mom-3#4 | A 10 g bullet at 300 m/s embeds in a 2.0 kg wooden block at rest on ice. How fast does the… | — | no |
| p1-rot-2#3 | A wheel spinning at 8.0 rad/s slows steadily and stops after turning 20 rad. What is the s… | — | no |
| p1-rot-4#4 | A hoop rolls without slipping down a ramp 1.5 m high, from rest. How fast is it going at t… | — | no |
| p1-tq-2#1 | A 30 kg child sits 1.6 m from the pivot. Where must a 40 kg child sit to balance? | — | no |
| p1-tq-2#5 | Same beam (6.0 m, 120 N load 2.0 m from the left, right support 40 N). What force does the… | — | no |
| p1-tq-4#1 | A skater spins at 2.0 rad/s with I = 3.5 kg·m², then pulls in her arms so I = 1.4 kg·m². W… | — | yes |
| p1-tq-4#6 | A merry-go-round with I = 200 kg·m² turns at 1.0 rad/s. A 50 kg child, at rest beforehand,… | — | no |
| p1-osc-2#4 | A 0.50 kg mass on that spring (k = 50 N/m, A = 0.10 m). What is its top speed? | — | no |
| p1-osc-3#6 | What is the frequency of a pendulum 0.25 m long? | — | no |
| p1-wav-2#5 | What tension makes waves travel at 200 m/s on a string with μ = 0.0050 kg/m? | — | no |
| p1-wav-3#4 | A pipe 0.25 m long is closed at one end. What is its lowest frequency? (Sound: 343 m/s.) | — | no |
| p1-wav-5#6 | An approaching siren's true pitch is 440 Hz, but you hear 480 Hz. How fast is it moving? (… | — | no |
| p1-fl-1#6 | How deep in water do you need to go for the gauge pressure to equal one atmosphere (101.3 … | — | no |
| p1-fl-2#6 | A crown weighs 25.0 N in air and 23.0 N fully under water. What is its density? | — | no |
| p1-fl-3#4 | Water leaves a nozzle 1.0 cm in diameter at 0.30 L/s. How fast is it moving? | — | no |
| p1-fl-3#6 | Blood flows at 0.30 m/s through an artery with an area of 0.50 cm². How fast does it flow … | — | no |
| p1-fl-4#4 | Water flows up a pipe of constant width that rises 4.0 m. The pressure at the bottom is 25… | — | no |
| st-fm-1#5 | The pin shown is pulled by 400 N at 30° and 250 N at 135°, both from +x. What is the size … | — | no |
| st-fm-2#1 | An 80 N force acts 0.25 m from a point, at 60° to the line joining them. What is the size … | — | no |
| st-fm-3#5 | Two opposite 80 N forces act on a plate at points 0.50 m apart. The line joining the point… | — | no |
| st-tr-1#3 | The truss shown carries 900 N at C. What is the size of the force in AC? | — | no |
| st-tr-1#4 | The truss shown carries 1200 N at C. What is the force in the bottom member AB? | — | no |
| st-tr-3#9 | The A-frame shown carries 1000 N at mid-bar. What is the tension in the bar DE? | — | no |
| st-dl-4#9 | Exam style: the gate shown is 2.4 m high and 1.2 m wide, hinged at the top, with water to … | — | no |
| st-vm-2#3 | The beam shown spans 6.0 m with 900 N at 2.0 m and 300 N at 4.0 m. What is V between the t… | — | no |
| st-vm-2#9 | A 600 N load sits 2.0 m from A on a 6.0 m simply supported beam. What is the largest bendi… | — | no |
| mo-ax-1#0 | A rod of 16 mm diameter carries a 20 kN tensile load. What is the axial stress? | — | no |
| mo-ax-2#5 | For the steel bar shown (E = 200 GPa), a 15 kN load at B and a 25 kN load at C both pull r… | — | no |
| mo-de-4#10 | A pinned steel bar 20 × 40 mm is 1.5 m long. What is its slenderness about the weak axis? | — | no |
| numm-fin-2#3 | No drag, x(T) = vT − gT²/2 with g = 9.81 m/s², T = 2 s, target 10 m. What residual does th… | — | no |
| numm-fin-3#1 | Same problem at x = [4, 1]: ∇f = [2x₁, 8x₂] and ∇g = [−1, −1]. Solve stationarity ∇f + σ∇g… | — | no |
| numm-fin-4#5 | Evaluate g₁ = 1 − πr²l for the tank at r = 0.4 m, l = 2.5 m. | — | no |
| numm-fin-6#3 | Fit y = a₀ + a₁x to (0, 1), (1, 3), (2, 4) by least squares. What is a₁? | — | no |
| numm-fin-6#4 | For that fit (a₀ = 1.167, a₁ = 1.5), what is r²? | — | no |
| numm-fin-8#0 | m = tanh(wx + b), l = (m − y)², x = 0.1, y = 0.4, w = 0.2, b = 0.3. What is ∂l/∂b? | — | no |
| numm-fin-9#1 | Continue: the next point from 2 and 0.5 (f(0.5) = −1.5). | — | no |
| numm-fin-11#4 | Newton on f(x) = x³ − 2 from x0 = 2. What is x2? | — | no |
| numm-fin-12#4 | For ẍ = 0.05(x − 20), x(0) = 40, x(10) = 200, the exact answer is y = x − 20 = 20 cosh(kt)… | — | no |
| numm-fin-12#6 | Implicit Euler on ẋ = −100x, x(0) = 1, h = 0.05. What is x after one step? | — | no |
| numm-fin-13#4 | Minimize x₁² + x₂² with x₁ + 2x₂ = 4 and x₁ ≥ 1. What is f at the solution? | — | no |
| basics-units-1#3 | A bracket is 350 mm long. What is that in metres? | — | no |
