/* mech1#2 · critical · The head must match the specified countersink. */
qfix("mech1", 2, /^A screw head has to sit flush with the surface\. Which head do you pick\?$/, q => {
  q.q = "A screw head must sit flush in a matching conical countersink. Which head do you pick?";
  q.why = "The conical underside of a flat head seats in a countersink. A button head and a hex head stand above the surface on their usual seats. A socket head cap screw can sit flush in a deep enough counterbore, which has a cylindrical recess.";
});

/* mech2#0 · critical · Fit class depends on the tolerance limits. */
qfix("mech2", 0, /^A shaft is slightly larger than its hole and is pressed in\. This is a…$/, q => {
  q.q = "The smallest allowed shaft diameter exceeds the largest allowed hole diameter. What type of fit is this?";
  q.why = "Even the smallest shaft is larger than the largest hole, so every allowed pair has interference. A transition fit can give either clearance or interference. Clearance and sliding fits leave room for the shaft.";
});

/* mech-thermodynamics-3#3 · critical · Steady flow with negligible elevation change gives 2.00 × 10⁴ W. */
qfix("mech-thermodynamics-3", 3, /^An adiabatic compressor raises enthalpy by 40 kJ\/kg\. Its inlet and outlet speeds are equal, and ṁ = 0\.5 kg\/s\. What shaft power input is required\?$/, q => {
  q.q = "A steady-flow adiabatic compressor raises enthalpy by 40 kJ/kg at ṁ = 0.5 kg/s. The inlet and outlet speeds are equal and the elevation change is negligible. What shaft power input is required?";
  q.why = "With no heat transfer or change in kinetic or potential energy, multiply the enthalpy rise by the mass flow rate to get 20 kJ/s, or 20 kW. Using 40 kW skips mass flow. Dividing by mass flow gives 80. Dividing 20 by 1,000 again gives 0.02 kW.";
});

/* mech-fluids-1#3 · critical · Equal surface pressures let density determine the ordering. */
qfix("mech-fluids-1", 3, /^At the same depth, which fluid gives the highest pressure\?$/, q => {
  q.q = "Four fluids are at rest and have the same surface pressure. At the same depth below each surface, which fluid has the highest pressure?";
  q.why = "The pressure rise below the surface is ρgh. At equal depth and surface pressure, the densest fluid has the highest pressure. Mercury is denser than seawater, fresh water, and oil.";
});

/* mech-fluids-3#2 · critical · Equal elevation and negligible losses isolate the speed effect. */
qfix("mech-fluids-3", 2, /^Where is static pressure lowest in a Venturi tube\?$/, q => {
  q.q = "Where is static pressure lowest in a horizontal Venturi tube with steady incompressible flow and negligible losses?";
  q.why = "The same flow rate passes through each section, so the fluid moves fastest in the narrow throat. With equal elevation and negligible losses, Bernoulli gives the lowest static pressure at the highest speed. The wider inlet and outlet are slower and have higher static pressure.";
});

/* mech-fluids-4#2 · critical · At fixed Q, L, and f, Δp₂/Δp₁ = 2⁻⁵ = 0.03125. */
qfix("mech-fluids-4", 2, /^For the same turbulent flow rate, the pipe diameter is doubled\. Roughly how does the pressure drop change\?$/, q => {
  q.q = "The same fluid flows turbulently through two pipes of equal length at the same volumetric flow rate. The second pipe has twice the diameter and about the same Darcy friction factor. How does its pressure drop compare?";
  q.why = "At fixed flow rate, doubling the diameter quarters the speed. Darcy–Weisbach gives Δp = f(L/D)ρv²/2. The speed-squared term gives a factor of 1/16 and the length-to-diameter term adds a factor of 1/2, for about 1/32 overall.";
});

/* mech-fluids-4#4 · critical · Specified kinematic viscosities determine the Reynolds numbers. */
qfix("mech-fluids-4", 4, /^Rank these flows by Reynolds number, highest first\.$/, q => {
  q.q = "Water has kinematic viscosity 1.00 × 10⁻⁶ m²/s and the oil has 1.00 × 10⁻⁵ m²/s. Rank these flows by Reynolds number, highest first.";
  q.why = "Re = vD/ν. The water flows have Reynolds numbers of 100,000, 25,000, and 1,000 in descending order. The oil flow has the same speed and diameter as the slowest water flow but ten times its kinematic viscosity, giving Re = 100.";
});

/* mech-machine-2#2 · critical · Solid circular sections give τmax,2/τmax,1 = 2⁻³ = 0.125. */
qfix("mech-machine-2", 2, /^A shaft’s diameter is doubled\. How does the shear stress change for the same torque\?$/, q => {
  q.q = "The diameter of a solid circular shaft doubles. How does the maximum torsional shear stress change at the same torque?";
  q.why = "Maximum shear stress is τmax = T(d/2)/J. For a solid circular shaft, J = πd⁴/32. The radius contributes one power of d and J contributes four in the denominator, so doubling d reduces the maximum stress to 1/8.";
});

/* mech-machine-2#3 · critical · With equal allowable stress, minimum diameter scales as T^(1/3). */
qfix("mech-machine-2", 3, /^A 10:1 reducer follows a motor\. Which shaft must be thicker, ignoring losses\?$/, q => {
  q.q = "A lossless 10:1 speed reducer has solid circular shafts sized only for torsional stress, with the same allowable shear stress. Which shaft needs the larger minimum diameter?";
  q.why = "The output runs at one-tenth the input speed and transmits the same power, so it carries ten times the torque. The same stress limit requires a larger minimum diameter at higher torque. Shaft length affects twist and does not enter this torsional stress calculation.";
});

/* mech-machine-4#3 · critical · The gasket changes the clamped members’ stiffness. */
qfix("mech-machine-4", 3, /^Why does a gasket between the parts often hurt fatigue life\?$/, q => {
  q.wrong[1] = "It increases the bolt's own stiffness.";
  q.why = "A soft gasket lowers the stiffness of the clamped members. The bolt keeps its own stiffness and takes a larger share of each external load swing. The change comes from joint compliance. It does not require higher friction or preload, and the external load stays the same.";
});

/* mech-machine-4#4 · major · C times the external load swing is a force change. */
qfix("mech-machine-4", 4, /^The bolt carries C × the external load, so a 10 kN load swing moves the bolt by C × 10 kN\. Rank these joints by bolt load swing, largest first\.$/, q => {
  q.q = "The bolt takes a fraction C of a change in external load. A 10 kN external load swing changes the bolt force by C × 10 kN. Rank these joints by bolt force swing, largest first.";
  q.why = "Multiply each C by 10 kN. The bolt force swings are 6 kN for C = 0.6, 4 kN for 0.4, 2.5 kN for 0.25, and 1 kN for 0.1. A larger C gives a larger bolt force swing for the same external load swing.";
});

/* mech-shear-2#1 · major · Q is the first moment of area about the neutral axis. */
qfix("mech-shear-2", 1, /^Where across the height of a rectangular beam is transverse shear stress largest\?$/, q => {
  q.why = "Q is the area above the cut multiplied by its centroid’s distance from the neutral axis. At the top face the area is zero. At the bottom face the full area’s centroid is on the neutral axis, so Q is zero there too. For a rectangle, Q and the transverse shear stress both peak at the neutral axis.";
});

/* mech-vibration-resonance-2#2 · minor · Identify the first and last selected same-direction peaks. */
qfix("mech-vibration-resonance-2", 2, /^In a single-mode viscous ring-down, same-direction amplitudes fall from 8\.00 mm to 2\.00 mm over five complete cycles\. Calculate δ = ln\(x1\/x2\)\/n, the dimensionless logarithmic decrement\.$/, q => {
  q.q = "In a single-mode viscous ring-down, the first and last selected peaks are on the same side of rest, five complete cycles apart. Their amplitudes are x₁ = 8.00 mm and x₂ = 2.00 mm. Calculate the logarithmic decrement δ = ln(x₁/x₂)/n, where n is the cycle count.";
  q.why = "Use the natural log of the first peak amplitude divided by the last, then divide by the five cycles between them. The amplitude units cancel, giving a dimensionless decrement of 0.2773.";
});

/* mech-mohr-1#3 · major · The two extrema have opposite signs and the same shear magnitude. */
qfix("mech-mohr-1", 3, /^Where on Mohr’s circle is the largest in-plane shear stress\?$/, q => {
  q.q = "On Mohr’s circle with radius R > 0, where is the in-plane shear stress magnitude largest?";
  q.ans = "At the top and bottom of the circle, where |τ| = R";
  q.wrong[2] = "At point X on every Mohr’s circle";
  q.why = "Shear is the vertical coordinate. The top and bottom have opposite signed shear values and both are R from the σ axis. The σ-axis crossings and the center have zero shear. Point X represents the x face and can lie elsewhere on the circle.";
});
