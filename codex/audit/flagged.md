# Flagged question fixes

23 questions updated in place against the b162 lesson export.

## Differential equations

- `diffeq-first-order-1#4` now asks which checks verify an initial-value solution. Either check can come first.
- `diffeq-first-order-4#3` asks about solution conditions and explains why continuity alone cannot guarantee uniqueness.
- `diffeq-second-order-1#0` names the second solution as time times the exponential, `t exp(rt)`.
- `diffeq-second-order-2#0` specifies multiplying by `tᵐ`, with `m` the overlapping root’s multiplicity.
- `diffeq-systems-2#0` explains that zero-real-part modes prevent asymptotic stability through persistence or polynomial growth.
- `diffeq-systems-3#0` specifies that no eigenvalue has positive real part and explains why one positive real part proves instability.
- `diffeq-numerical-series-1#3` labels the match “Multistage Runge–Kutta method” and describes its stage evaluations.

## Linear algebra

- `linalg-svd-1#1` specifies the only eigenvalues of `AᵀA`. Their square roots are 3 and 2, so the keyed maximum stays 3.
- `linalg-determinants-1#4` gives both labeled diagonal products and grades the signed result `ad − bc`, allowing either calculation order.

## Mechanical engineering

- `mech1#2` specifies a conical countersink and explains how a socket head can sit flush in a counterbore.
- `mech2#0` defines interference using the smallest allowed shaft and the largest allowed hole.
- `mech-thermodynamics-3#3` specifies steady flow and negligible elevation change. With equal speeds and no heat transfer, `ṁΔh = 0.500 × 40,000 = 2.00 × 10⁴ W`.
- `mech-fluids-1#3` gives all four stationary fluids the same surface pressure.
- `mech-fluids-3#2` specifies a horizontal Venturi with steady incompressible flow and negligible losses.
- `mech-fluids-4#2` gives both pipes equal lengths and approximately equal Darcy friction factors. At fixed volumetric flow, `v₂/v₁ = 1/4` and `Δp₂/Δp₁ ≈ (1/2)(1/4)² = 0.03125`.
- `mech-fluids-4#4` supplies kinematic viscosities. In SI units, `vD/ν` gives `1.00 × 10⁵`, `2.50 × 10⁴`, `1.00 × 10³`, and `1.00 × 10²` in the keyed order.
- `mech-machine-2#2` specifies a solid circular shaft and maximum torsional shear. At fixed torque, `τmax = 16T/(πd³)`, giving `2⁻³ = 0.125` of the original stress.
- `mech-machine-2#3` limits sizing to torsional stress for solid circular shafts with the same allowable stress. At equal power, `Tout/Tin = ωin/ωout = 10`, giving a minimum diameter ratio of `10^(1/3) = 2.154`.
- `mech-machine-4#3` replaces the relative-stiffness distractor with the claim that the gasket increases the bolt’s own stiffness.
- `mech-machine-4#4` describes a bolt force change. `C × 10,000 N` gives `6.00 × 10³`, `4.00 × 10³`, `2.50 × 10³`, and `1.00 × 10³ N` in the keyed order.
- `mech-shear-2#1` defines `Q` as a first moment of area and explains why it peaks at the neutral axis and vanishes at both faces.
- `mech-vibration-resonance-2#2` labels the first and last selected same-side peaks. `ln(0.00800/0.00200)/5 = 0.2773`, dimensionless.
- `mech-mohr-1#3` asks for shear magnitude and identifies `|τ| = R` at both extrema. The revised point-X distractor tests whether the x face always gives that magnitude.

The three JavaScript files parse. All 23 guards match the export and reject altered stems. Browser verification is pending with Claude.
