/* lab/setup.js: settings for single labs, on top of the live look (lab/looks.js). Keys are demo ids (the data-id of
   the lab's .demo box; LabPanel.model(box).id in the console). Every option is listed in lab/panel.js, section 2.
   Common ones:
     results:{pin:["k"]}      keep that result up front (k = the readout's key, see LabPanel.model(box).stats)
     results:{drop:["k"]}     always behind the Numbers drop-down
     results:{numbers:"show"} no drop-down in this lab
     results:{cols:3}         three results a row
     sliders:{cols:1}         one slider a row, whatever their number
     sliders:{wide:["k"]}     that slider takes the full row when the others sit two a row (a long name stays whole)
     names:{k:"Shorter name"} a shorter name for a slider or pill row (whole words, only notation the lesson has taught)
     results:{names:{k:"…"}}  the same for a result (results have their own keys: a slider and a result can share one)
     order:["controls","results","play"]
     pic:"free"               the picture always at the card's full width, never shrunk to fit (the card may scroll);
     pic:300                  the picture never taller than 300 px (it still shrinks to fit). Default "fit": as large
                              as the card's width allows while the whole lab still fits the screen
   tools/labpanel.py lists every lab whose names are cut short or whose parts do not fit. */
(function(){
var LP=window.LabPanel;if(!LP)return;
LP.setup({
/* 3D Lab showpieces */
"x-flip":{names:{wob:"Tiny starting wobble"}},                                   // NAME_CUT: "(tilt off the axis)" repeats the value "0.8° off the axis"
"x-galton":{results:{pin:["fit"]}},                                              // headline: Pile matches the binomial
/* Aerospace */
"lift":{results:{pin:["b"]}},                                                    // headline: Lift L
"mach32":{results:{pin:["d","c"]}},                                              // headline: Mach number M = V/a, Cone half-angle μ
/* CAD */
"x:cad-sketch-constraints-2":{results:{pin:["r0"]}},                             // headline: Right hole coordinate
/* Calculus I */
"c1avg":{results:{pin:["r1"]}},                                                  // headline: Average value
"c1box":{results:{pin:["r2","r3"]}},                                             // headline: Max volume, Linear guess at x + 0.1
"c1chain":{results:{pin:["r2"]}},                                                // headline: Product = slope
"c1evt":{results:{pin:["r0","r2"]}},                                             // headline: Max value, Min value
"c1family":{results:{pin:["r0"]}},                                               // headline: C
"c1ftc":{results:{pin:["r0","r1"]}},                                             // headline: A(x), f(x) = A′(x)
"c1implicit":{results:{pin:["r2"]}},                                             // headline: Slope dy/dx
"c1inverse":{results:{pin:["r1"]}},                                              // headline: (f⁻¹)′ at f(a)
"c1ivt":{results:{pin:["r2"]}},                                                  // headline: A crossing c
"c1mvt":{results:{pin:["r0"]}},                                                  // headline: Average slope
"c1product":{results:{pin:["r3"]}},                                              // headline: Total growth
"c1unif":{results:{pin:["r0","r1"]}},                                            // headline: δ needed at x₀, δ needed at x₀/2
"riemann":{results:{pin:["a","b"]}},                                             // headline: Estimate, Exact
"tangent":{results:{pin:["a","b"]}},                                             // headline: Secant slope, Derivative f′(a)
/* Calculus II */
"c2arc":{results:{pin:["r0","r1"]}},                                             // headline: Chord sum, Exact ∫√(1 + x²)
"c2between":{results:{pin:["r2"]}},                                              // headline: Area
"c2centroid":{results:{pin:["r1","r2"]}},                                        // headline: x̄, ȳ
"c2cycloid":{results:{pin:["r0"]}},                                              // headline: Length so far
"c2local":{results:{pin:["r1","r2"]}},                                           // headline: Series at x = 1, N terms, sin(1)/1
"c2paramd":{results:{pin:["r2"]}},                                               // headline: dy/dx
"c2parts":{results:{pin:["r0"]}},                                                // headline: ∫₁ᵇ ln x dx
"c2polar":{results:{pin:["r0"]}},                                                // headline: Area swept
"c2pv":{results:{pin:["r2"]}},                                                   // headline: Total ln(ε₁/ε₂)
"c2radius":{results:{pin:["r0","r1"]}},                                          // headline: Partial sum at x = 0.9, −ln(0.1)
"c2trig":{results:{pin:["r0"]}},                                                 // headline: ∫₀^π sinⁿx dx
"c2trigsub":{results:{pin:["r3"]}},                                              // headline: Shaded area
/* Calculus III */
"c3choose":{results:{pin:["r0","r1"]}},                                          // headline: Circulation (curl × area), Outward flux (div × area)
"c3cons":{results:{pin:["r0","r1"]}},                                            // headline: Work along this path, φ(B) − φ(A)
"c3curv":{results:{pin:["r0","r1"]}},                                            // headline: Curvature κ, Radius 1/κ
"c3cyl":{results:{pin:["r1"]}},                                                  // headline: Volume πR²H/2
"c3div":{results:{pin:["r0","r1"]}},                                             // headline: Outward flux, div F × area
"c3grad":{results:{pin:["r2"]}},                                                 // headline: |∇f|
"c3green":{results:{pin:["r0","r1"]}},                                           // headline: Circulation ∮F·dr, Curl × area
"c3hole":{results:{pin:["r0"]}},                                                 // headline: Circulation
"c3jac":{results:{pin:["r0","r1"]}},                                             // headline: Exact patch area, r·Δr·Δθ
"c3lagrange":{results:{pin:["r0","r1"]}},                                        // headline: f = xy here, Best possible r²/2
"c3plane":{results:{pin:["r2"]}},                                                // headline: Slope along u
"c3polarint":{results:{pin:["r0","r1"]}},                                        // headline: ∬ e^(−r²) dA, Limit as R → ∞ (π)
"c3sph":{results:{pin:["r0"]}},                                                  // headline: Cap volume
"c3vec":{results:{pin:["r2"]}},                                                  // headline: |v|
"c3work":{results:{pin:["r0"]}},                                                 // headline: Work around the circle
"proj":{results:{pin:["c"]}},                                                    // headline: Projection length
/* Controls */
"cruise51":{results:{pin:["c"]}},                                                 // headline: Hill speed, cruise on (one pin: two lose the one-screen fit)
"ctAttitude":{results:{pin:["r2"]}},                                             // headline: Overshoot
"fo51":{results:{pin:["r1"]}},                                                   // headline: Percent of final
"x:ctrl-pid-4":{results:{pin:["r1"]}},                                           // headline: Phase lost
/* Differential equations */
"deeigbc":{results:{pin:["r1"]}},                                                // headline: Nearest allowed λ
"deimp":{results:{pin:["r1"]}},                                                  // headline: Response peak
"delap":{results:{pin:["r0"]}},                                                  // headline: F(s) = area
"deseries":{results:{pin:["r1"]}},                                               // headline: Recursion
"deshoot":{results:{pin:["r1"]}},                                                // headline: Miss
"desys4":{results:{pin:["r0"]}},                                                 // headline: Settles at F/k
"deunique":{results:{pin:["r0"]}},                                               // headline: Leaves y = 0 at
"dewave":{results:{pin:["r0","r1"]}},                                            // headline: Each half has moved, Heat peak height
"firstorder":{results:{pin:["r0"]}},                                             // headline: Time constant τ
"heat":{results:{pin:["r0","r1"]}},                                              // headline: n = 1 amplitude, n = 3 amplitude
"logistic":{results:{pin:["r0","r1"]}},                                          // headline: Fastest growth rate, Time to reach K/2
/* Digital hardware */
"oenob":{results:{pin:["r1"]}},                                                  // headline: ENOB
"osar":{results:{pin:["r0"]}},                                                   // headline: Output code
"x:adc-what":{results:{pin:["r1"]}},                                             // headline: LSB
"x:logic-timing":{results:{pin:["r1"]}},                                         // headline: fmax
/* Drawings and GD&T */
"read210s":{results:{pin:["a","b"]}},                                            // headline: Through hole gap, Blind hole gap
"x:gdt-datums-4":{results:{pin:["r0","r1"]}},                                    // headline: Worst case, RSS
"x:gdt-form-2":{results:{pin:["r0"]}},                                           // headline: Allowed tilt
/* Electrical */
"calib":{results:{pin:["r0"]}},                                                  // headline: Pressure from reading
"circuit":{results:{pin:["a","b"]}},                                              // headline: Total resistance, Supply current
"power208p":{results:{pin:["w"]}},                                               // headline: Energy
"power208r":{results:{pin:["r0","r1"]}},                                         // headline: Linear heat, Buck heat
"rss":{results:{pin:["r1"]}},                                                    // headline: Combined
"scatter":{results:{pin:["a","b"]}},                                             // headline: Average error, Standard deviation
"x:elec-mcu-1":{results:{pin:["r0","r1"]}},                                      // headline: Current when pressed, Power wasted
"x:elec-mcu-4":{results:{pin:["r0"]}},                                           // headline: Transfer time
"x:elec-motors-drives-3":{results:{pin:["r1"]}},                                 // headline: Acceleration
"x:elec-motors-drives-4":{results:{pin:["r1"]}},                                 // headline: Electrical input
/* Engineering Basics */
"press278":{results:{hide:["pa"],pin:["p"]}},                                    // hide: "Same, in Pa" repeats the pressure above; headline: Pressure
"rate278":{results:{pin:["f"]}},                                                 // headline: Fills 200 L in
/* Engineering math */
"x:math-found-1":{results:{pin:["r0","r1"]}},                                    // headline: Area grows by, Volume grows by
"x:math-found-3":{results:{pin:["r0","r1"]}},                                    // headline: Fx, Fy
"x:math-found-4":{results:{pin:["r0","r1"]}},                                    // headline: a·b, |a × b|
/* Linear algebra */
"labasis":{results:{pin:["r0","r1"]}},                                           // headline: Coordinate along b₁, Coordinate along b₂
"lacond":{results:{pin:["r1"]}},                                                 // headline: Amplification = 1/sin(angle)
"lals":{results:{pin:["r0","r3"]}},                                              // headline: Your sum of squares, Best sum of squares
"lalu":{results:{pin:["r1","r3"]}},                                              // headline: U₂₂, no swap, U₂₂, swapped
"lanull":{results:{pin:["r0","r1"]}},                                            // headline: Solution x, Solution y
"lapca":{results:{pin:["r0","r1"]}},                                             // headline: Direction (°), Variance kept (approx. share)
"lapinv":{results:{pin:["r0","r1"]}},                                            // headline: This solution's length, Minimum length |b|/√5
"larank":{results:{pin:["r1"]}},                                                 // headline: Rank
"lareg":{results:{pin:["r2"]}},                                                  // headline: Error from truth
"lasolve":{results:{pin:["r1","r2"]}},                                           // headline: x₁, x₂
"lawls":{results:{pin:["r0"]}},                                                  // headline: Fitted slope
"linmap":{results:{pin:["a"]}},                                                  // headline: Determinant (area scale)
/* Machine learning */
"x:ml-learning-3":{results:{pin:["r0","r1"]}},                                   // headline: Validation error, Generalization gap
"x:ml-learning-4":{results:{pin:["r0"]}},                                        // headline: Precision
"x:ml-overfitting-validation-1":{results:{pin:["r0","r1"]}},                     // headline: Training error, Validation error
/* Manufacturing */
"x:mfg-additive-4":{results:{pin:["r0"]}},                                       // headline: Cost per part
"x:mfg-sheet-3":{results:{pin:["r0"]}},                                         // headline: Springback
/* Measurement and data */
/* Mechanical */
"beamsec":{results:{names:{n:"Deflection ÷ length (δ/L)"}}},                     // name: the value is δ/L in % with its small-deflection verdict
"bolt47":{results:{pin:["b","m"]}},                                              // headline: Bolt tension, Clamp force left
"key":{results:{pin:["r1"]}},                                                    // headline: Shear stress τ = F/(wL)
"kt":{results:{pin:["b","c"]}},                                                  // headline: Kt, Peak stress
"lumped":{results:{pin:["r1"]}},                                                 // headline: Temperature at t
"resnet":{results:{pin:["r0","r1"]}},                                            // headline: Heat rate, Interface temperature
"ringdown":{results:{pin:["c"]}},                                                // headline: ζ back from δ
"slab":{results:{pin:["r0"]}},                                                   // headline: Heat rate Q̇
"unbal":{results:{pin:["b"]}},                                                   // headline: Rotating force Fu = Uω²
"x:mech-vibration-resonance-3":{results:{pin:["r0"]}},                           // headline: TR at r = 3
/* Mechanics of materials */
"mo-bend":{results:{pin:["s"]}},                                                 // headline: Largest bending stress
"mo-deflect":{results:{pin:["d"]}},                                              // headline: Largest deflection
"mo-failure":{results:{pin:["v","tr"]}},                                         // headline: von Mises stress σ′, Tresca (largest difference)
"mo-hollow":{results:{pin:["tm","m"]}},                                          // headline: max shear stress and mass vs solid left the picture header
"mo-limits":{results:{pin:["s","d"]}},                                           // headline: Bending stress, Deflection
"mo-power":{results:{pin:["d"]}},                                                // headline: Smallest solid diameter
"mo-section":{results:{pin:["I"]}},                                              // headline: Second moment I
"mo-superpose":{results:{pin:["s"]}},                                            // headline: Midspan: both together
"mo-thermal":{results:{pin:["s"]}},                                              // headline: Compressive stress
"mo-torsion":{results:{pin:["tm"]}},                                             // headline: Max shear stress at the surface
"mo-twist":{results:{pin:["r"]}},                                                // headline: Angle of twist φ
/* Numerical methods */
"cmKKT":{results:{pin:["r1"]}},                                                  // headline: Boundary test
"cmR2":{results:{pin:["r2"]}},                                                   // headline: r²
/* Physics 1 (algebra) */
"ph-acc":{results:{pin:["v"]}},                                                  // headline: Velocity v
"ph-brake":{results:{pin:["d"]}},                                                // headline: Stopping distance v²/(2μg)
"ph-db":{results:{pin:["b"]}},                                                   // headline: Level β
"ph-doppler":{results:{pin:["fa","fb"]}},                                        // headline: Heard ahead, Heard behind
"ph-fermi":{results:{pin:["b"]}},                                                // headline: Beats in a lifetime
"ph-gas":{results:{pin:["p"]}},                                                  // headline: Pressure p = nRT/V
"ph-gravity":{results:{pin:["g"]}},                                              // headline: Gravity there, g
"ph-impulse":{results:{pin:["f"]}},                                              // headline: Average force Δp/Δt
"ph-incline":{results:{pin:["a"]}},                                              // headline: Acceleration down the slope
"ph-inertia":{results:{pin:["I"]}},                                              // headline: Moment of inertia
"ph-orbit":{results:{pin:["v","P"]}},                                            // headline: Orbit speed, One orbit takes
"ph-pair":{results:{pin:["fa","fb"]}},                                           // headline: Force on A, Force on B
"ph-pendulum":{results:{pin:["T0","T"]}},                                        // headline: Small-angle period 2π√(L/g), Actual period
"ph-proj":{results:{pin:["R"]}},                                                 // headline: Range
"ph-proj-h":{results:{pin:["tf","R"]}},                                          // headline: Time of flight, Range
"ph-puck":{results:{pin:["f","v"]}},                                             // headline: Net force, Velocity
"ph-river":{results:{pin:["tc","d"]}},                                           // headline: Crossing time, Drift downstream
"ph-shadows":{results:{pin:["vx","vy"]}},                                        // headline: vₓ (never changes), vᵧ
"ph-spring":{results:{pin:["T"]}},                                               // headline: Period T = 2π√(m/k)
"ph-standing":{results:{pin:["f"]}},                                             // headline: Frequency
"ph-tank":{results:{pin:["pg"]}},                                                // headline: Gauge pressure ρgh
"ph-vec":{results:{pin:["ax","ay"]}},                                            // headline: x-component, A cos θ, y-component, A sin θ
"ph-vecadd":{results:{pin:["r"]}},                                               // headline: Size of A + B
"ph-wheel":{results:{pin:["v"]}},                                                // headline: Ladybug's speed v = rω
/* Programming */
"bits":{extra:[".bs77"]},                                                         // the bit-row strip is the picture's own part, not a stray
"x:code-c-4":{results:{pin:["r0"]}},                                             // headline: Step size
"x:code-matlab-2":{results:{pin:["r0","r1"]}},                                   // headline: Elements in x'*x, x*x' for x = 1:n
"x:code-python-4":{results:{pin:["r1"]}},                                        // headline: Speedup
/* Statics */
"st-capstan":{results:{pin:["h"]}},                                              // headline: Hand force to hold 5000 N
"st-centroid":{results:{pin:["x","y"]}},                                         // headline: x̄ from the left, ȳ from the bottom
"st-cut":{results:{pin:["v","m"]}},                                              // headline: Shear force V, Bending moment M
"st-gate":{results:{pin:["F","z"]}},                                             // headline: Resultant on 1.5 m width, Acts above the bottom
"st-resultant":{results:{pin:["r"]}},                                            // headline: Resultant size and angle
"st-supports":{results:{hide:["n"]}},                                            // hide: the caption under the picture says how many unknowns
"st-truss":{results:{pin:["t","c"]}},                                            // headline: Largest tension, Largest compression
});
})();
