# Demo ranking (2026-12-06, overnight demo upgrade)
Every Lab demo (463) was mounted at 375 px and its SVG measured: gradients, CSS/SMIL animations, filled shapes, total shapes.
- richness = 3 x gradients + 4 x animations + 0.5 x filled shapes (max 40) + 0.15 x shapes (max 80)
- weight = lessons using the demo + 0.6 x (7 - lowest level) + (1200 - earliest lesson index) / 600
- weakness score = 10 x weight x max(0, 30 - richness) / 30   (higher = worse and more seen)
- 383 of 463 demos have no gradient and no animation at all; 378 have no PIC121 picture.
- `python tools/check.py demos` (label layout) is run per batch before shipping; it does not rank.
- Maths-course demos (calc, linalg, diffeq) stay plots by an earlier decision unless a real object fits; they rank high here only because they are early and plain.

| # | demo | course | lessons | lowest lv | gradients | animations | filled | score | title |
|---|---|---|---|---|---|---|---|---|---|
| 1 | linmap | linalg | 5 | 1 | 0 | 0 | 3 | 90.6 | A matrix as a map of the plane |
| 2 | riemann | calc1 | 3 | 1 | 0 | 0 | 4 | 74.3 | Sums that become an integral |
| 3 | ph-carts | phys1a | 3 | 1 | 0 | 0 | 0 | 74.1 | Colliding carts |
| 4 | gears | mech | 2 | 1 | 0 | 0 | 4 | 68.6 | Gear train |
| 5 | ph-power | phys1a | 2 | 1 | 0 | 0 | 0 | 67.6 | Climbing stairs |
| 6 | newton | calc1 | 3 | 2 | 0 | 0 | 3 | 67.4 | Newton’s method, step by step |
| 7 | mmc | vocab | 2 | 2 | 0 | 0 | 1 | 66.8 | Bonus tolerance at MMC |
| 8 | ph-skate | phys1a | 2 | 1 | 0 | 0 | 0 | 66.7 | Energy on a skate track |
| 9 | oreqverb | design | 2 | 1 | 0 | 0 | 4 | 66.1 | How strongly each word binds |
| 10 | fold | daq | 2 | 1 | 0 | 0 | 3 | 65.7 | Where a tone lands after sampling |
| 11 | proj | calc3 | 2 | 1 | 0 | 0 | 3 | 64.6 | Dot product and projection |
| 12 | taylor | calc2 | 2 | 2 | 0 | 0 | 0 | 63.9 | Taylor polynomials |
| 13 | delay | cs | 1 | 1 | 0 | 0 | 1 | 62.5 | Transmission and propagation |
| 14 | read210h | gdt | 1 | 1 | 0 | 0 | 0 | 62.1 | Read a hole callout |
| 15 | proc214v | design | 1 | 1 | 0 | 0 | 2 | 62.1 | Pass or fail? |
| 16 | power208r | elec | 1 | 1 | 0 | 0 | 2 | 61.4 | Linear or buck? |
| 17 | calib | elec | 1 | 1 | 0 | 0 | 1 | 60.9 | Two-point calibration |
| 18 | x:cad-modeling-2 | cad | 1 | 1 | 0 | 0 | 1 | 60.9 | Bolt circle pattern |
| 19 | x:gdt-datums-2 | gdt | 1 | 1 | 0 | 0 | 2 | 60.8 | Accept or reject a hole |
| 20 | x:math-found-2 | math | 1 | 1 | 0 | 0 | 1 | 60.8 | Scaling a pendulum |
| 21 | ph-engine | phys1a | 2 | 2 | 0 | 0 | 0 | 60.4 | Heat engines and fridges |
| 22 | dechar | diffeq | 1 | 1 | 0 | 0 | 0 | 60.1 | Characteristic roots set the motion |
| 23 | c2improper | calc2 | 1 | 1 | 0 | 0 | 1 | 59.9 | Integrals to infinity |
| 24 | x:mfg-sheet-2 | mfg | 1 | 1 | 0 | 0 | 2 | 59.9 | Bend allowance |
| 25 | cmArmijo | numm | 2 | 2 | 0 | 0 | 2 | 59.7 | Backtracking finds sufficient decrease |
| 26 | x:gdt-form-1 | gdt | 1 | 1 | 0 | 0 | 2 | 59.7 | Flatness from measured points |
| 27 | gainrange | daq | 1 | 1 | 0 | 0 | 2 | 59.2 | Gain and ADC range |
| 28 | c1implicit | calc1 | 1 | 1 | 0 | 0 | 1 | 59.1 | Implicit differentiation on an ellipse |
| 29 | x:adc-quantization | dig | 1 | 1 | 0 | 0 | 1 | 58.9 | Ideal SNR against bits |
| 30 | c1mvt | calc1 | 1 | 1 | 0 | 0 | 1 | 58.8 | Mean value theorem |
| 31 | c2radius | calc2 | 1 | 1 | 0 | 0 | 1 | 58.6 | Radius of convergence |
| 32 | c3limit | calc3 | 1 | 1 | 0 | 0 | 1 | 58.4 | Limits along different paths |
| 33 | c3hess | calc3 | 1 | 1 | 0 | 0 | 1 | 58.4 | Classify a critical point with the Hessian |
| 34 | delap | diffeq | 1 | 1 | 0 | 0 | 1 | 58.4 | What a Laplace transform measures |
| 35 | c2parts | calc2 | 1 | 1 | 0 | 0 | 2 | 58.1 | Integration by parts as two areas |
| 36 | c3order | calc3 | 1 | 1 | 0 | 0 | 1 | 58.1 | Switching the order of integration |
| 37 | ph-inertia | phys1a | 1 | 1 | 0 | 0 | 0 | 58.0 | Moment of inertia |
| 38 | mo-power | mom | 1 | 1 | 0 | 0 | 0 | 58.0 | Power, speed and size |
| 39 | tangent | calc1 | 1 | 1 | 0 | 0 | 2 | 57.9 | From secant to tangent |
| 40 | ph-pendulum | phys1a | 1 | 1 | 0 | 0 | 0 | 57.9 | The pendulum |
| 41 | ph-standing | phys1a | 1 | 1 | 0 | 0 | 0 | 57.8 | Standing waves |
| 42 | x:cad-sketch-constraints-2 | cad | 1 | 1 | 0 | 0 | 3 | 57.8 | Symmetric hole placement |
| 43 | omargin | vocab | 1 | 1 | 0 | 0 | 3 | 57.6 | Factor of safety, margin and derating |
| 44 | ph-incline | phys1a | 1 | 1 | 0 | 0 | 0 | 57.5 | A block on a ramp |
| 45 | mo-section | mom | 1 | 1 | 0 | 0 | 0 | 57.4 | Same area, different shape |
| 46 | proc214w | design | 1 | 1 | 0 | 0 | 5 | 57.3 | Dig for the cause |
| 47 | st-centroid | statics | 1 | 1 | 0 | 0 | 0 | 57.1 | Centroid of a shape |
| 48 | deshoot | diffeq | 2 | 3 | 0 | 0 | 1 | 56.9 | Shooting for a boundary value |
| 49 | mo-deflect | mom | 1 | 1 | 0 | 0 | 0 | 56.8 | Beam deflection |
| 50 | c1cont | calc1 | 1 | 1 | 0 | 0 | 3 | 56.7 | Continuity at a point |
| 51 | lumped | mech | 1 | 2 | 0 | 0 | 2 | 56.6 | Lumped cooling |
| 52 | st-couple | statics | 1 | 1 | 0 | 0 | 0 | 56.5 | A couple |
| 53 | mo-thermal | mom | 1 | 1 | 0 | 0 | 0 | 56.5 | Heating a trapped bar |
| 54 | c3vec | calc3 | 1 | 1 | 0 | 0 | 2 | 56.4 | Components and length of a vector |
| 55 | ph-pair | phys1a | 1 | 1 | 0 | 0 | 0 | 56.4 | Equal and opposite |
| 56 | ph-buoy | phys1a | 1 | 1 | 0 | 0 | 0 | 56.4 | Floating and sinking |
| 57 | mo-indet | mom | 1 | 1 | 0 | 0 | 0 | 56.4 | Sharing a load |
| 58 | layers | design | 1 | 2 | 0 | 0 | 1 | 56.3 | 3D print strength and layer angle |
| 59 | c2between | calc2 | 1 | 1 | 0 | 0 | 3 | 56.3 | Area between two curves |
| 60 | ph-curve | phys1a | 1 | 1 | 0 | 0 | 0 | 56.3 | A car on a curve |

## Done overnight (before/after 2x shots: `<demoId>-before.png` / `-after.png` in this folder)
- b241: ph-carts, ph-skate, gears, mmc, ph-power
- b243: ph-incline, ph-buoy, ph-seesaw, ph-pendulum, ph-engine (b242 was the slider-haptics build from another session)
- b244: mo-deflect, mo-thermal, mo-twist
- b245: st-centroid, ph-curve, fold
Total 16 demos. Before shots come from a clean `origin/main` copy; after shots from the new build. Not shot: several demos
were also looked at in other slider states (light/dark and slider min/max are covered by `check.py demos`, which is empty).

- b249: ph-pair, ph-standing, ph-proj (and ph-proj-h), ph-inertia, piston; also the `lift` slider smoothness (see docs/REFERENCE.md, b249)
- b250: mo-indet, mo-section, st-couple, delay
- b251: ph-race, ph-spring, mo-power, st-beam
Total 29 demos tonight (16 + 13). Shots: `<demoId>-before.png` / `-after.png` (before shots come from a build without the new layer).

## Next candidates (same ranking, not done)
ph-superpose (a plot of waves; a pair of ripple sources would fit), st-vm and st-cut (their beam drawing is separate from the
st-beam one), lumped (a block cooling in air sits above a plot), read210h and power208r (already technical drawings; power208r
is a plot), layers, calib (plot); maths demos (linmap, riemann, newton, taylor, proj) only if a real object fits.
