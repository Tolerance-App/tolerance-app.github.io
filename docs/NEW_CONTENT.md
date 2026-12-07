# New content: blind-spot audit and build order

**Status (2026-12-06):** first audit written. Nothing here is built yet. When a unit ships, mark it `✓ bNNN` and
move on down the list. Re-run the audit when ~50 lessons have landed.

This is a topic-level audit (courses and units), not a question review. It's based on the live lesson list
(410 lessons in `content-export/tolerance-lessons.jsonl`, exported 2026-12-06), `docs/PHYSICS.md`, the planned
Engineering Basics course (`docs/REDESIGN_PLAN.md` S1) and the playtest personas. It compares that against what an
engineering student is taught in years 1–3 and what a working engineer uses. The FE exam topic list (Mechanical) is used
as a rough check of "what every ME is expected to know"; that list is from memory, not re-checked against NCEES.

## How to read the priorities

Each item gets three scores, 1–3, added up (3–9):

- **Reach:** how many of our users need it (students in core courses and working MEs/AEs = 3; one discipline = 2;
  niche = 1).
- **Gap:** how missing it is today (nothing at all = 3; scattered pieces = 2; mostly there, needs depth = 1).
- **Fit:** how well it suits short phone lessons with demos (numbers, pictures and decisions = 3; mostly reading = 1).

| Tier | Score | Meaning |
|---|---|---|
| **P0** | 9 | Build next. A core course students are failing right now, and we have almost nothing. |
| **P1** | 8 | Build after P0. Core, but partly covered or one discipline. |
| **P2** | 6–7 | Depth for existing courses and practical skills. |
| **P3** | ≤5 | Nice to have, new audiences, later. |

Within a tier, the order listed is the build order. Spring semester starts mid-January and launch is ~Jan 20
(`docs/MARKET.md`), so P0 is the content that helps someone with a midterm in February.

Format notes for whoever builds it: units are 4 lessons (the house size), levels shown are the `lv` 1–6 content
levels, each unit needs demos (`demo-visual` skill) and must reuse ideas from existing demos where they exist.
New courses also need a course table entry, an icon, and a place in the Pick 3 grid (`REDESIGN_PLAN` → Pick 3).

---

## Summary table

| # | Item | Where | Reach | Gap | Fit | Score | Tier |
|---|---|---|---|---|---|---|---|
| 1 | Statics | new course | 3 | 3 | 3 | 9 | P0 |
| 2 | Mechanics of materials | new course (absorbs scattered lessons) | 3 | 3 | 3 | 9 | P0 |
| 3 | Thermodynamics: 2nd law, tables, cycles | Mechanical (or own course) | 3 | 2 | 3 | 8 | P1 |
| 4 | Engineering dynamics (rigid bodies) | new course | 3 | 2 | 3 | 8 | P1 |
| 5 | Probability and statistics | new course | 3 | 3 | 2 | 8 | P1 |
| 6 | Reading engineering drawings | Drawings and GD&T, new unit 1 | 3 | 3 | 2 | 8 | P1 |
| 7 | Physics 1 thermodynamics unit (`td`) | Physics 1 (planned) | 3 | 2 | 3 | 8 | P1 |
| 8 | Physics 2: electricity and magnetism | `phys2a`/`phys2c` (planned) | 3 | 3 | 2 | 8 | P1 |
| 9 | AC circuits and complex numbers | Electrical + Engineering math | 2 | 3 | 3 | 8 | P1 |
| 10 | Fluids: control volumes, external flow, pumps | Mechanical / Fluids | 3 | 2 | 3 | 8 | P1 |
| 11 | Orbital mechanics and flight performance | Aerospace | 2 | 3 | 3 | 8 | P1 |
| 12 | Simulation sanity: FEA and CFD | new course | 3 | 3 | 1 | 7 | P2 |
| 13 | Materials science (structure, heat treatment, failure) | Materials | 3 | 2 | 2 | 7 | P2 |
| 14 | Design process: concepts, FMEA, test | Design review | 3 | 2 | 2 | 7 | P2 |
| 15 | Batteries and power for projects | Electrical | 2 | 3 | 2 | 7 | P2 |
| 16 | Welding, joining and machining basics | Manufacturing | 2 | 3 | 2 | 7 | P2 |
| 17 | Heat transfer depth (fins, exchangers, radiation) | Mechanical / Heat transfer | 2 | 2 | 3 | 7 | P2 |
| 18 | Controls depth (block diagrams, root locus, Bode) | Controls | 2 | 2 | 3 | 7 | P2 |
| 19 | Engineering economics, ethics and safety | new course "Engineering practice" | 3 | 3 | 1 | 7 | P2 |
| 20 | Git, debugging and data handling | Programming | 2 | 3 | 2 | 7 | P2 |
| 21 | Signals: Fourier, FFT and filters | Measurement and data | 2 | 2 | 2 | 6 | P2 |
| 22 | Pneumatics, hydraulics and mechanisms | Mechanical | 2 | 3 | 1 | 6 | P2 |
| 23 | Civil depth (concrete, steel, soils) | Civil and structures | 1 | 2 | 2 | 5 | P3 |
| 24 | Energy systems and renewables | new course | 1 | 3 | 1 | 5 | P3 |
| 25 | New disciplines (chemical, biomedical, industrial) | new courses | 1 | 3 | 1 | 5 | P3 |

**Before adding, tidy what's there (not new content, but it decides where new units go):**
- Two near-duplicate CAM units ("Feeds and speeds" and "Speeds and machine limits") teach the same four ideas.
- Two ML overfitting units ("Learning from data" lesson 3 and the whole "Overfitting and validation" unit).
- Two CAD sketch units that overlap ("Sketches and features" and "Sketch constraints").
- Mechanical/Fluids has "Reynolds number and pipe losses" and "Reynolds number: laminar or turbulent".
- Old lessons with no course name (`subName` empty): Mechanical machine elements (3), Electrical (4), Aerospace (2),
  CS (2), vocab (4), design (4). Decide whether they stay as their own units or fold into the newer units.
- Mechanics of materials is spread over five places (Materials, Mechanical/Structures, Shear, Combined stress,
  Civil/buckling). Item 2 gathers it.

Lesson ids and question positions are permanent, so "merge" means hide or re-home, never renumber (CLAUDE.md rule 4).

---

## P0: build next

### 1. Statics (new course, `sub: statics`) — score 9
**Plan:** `docs/STATICS_PLAN.md` (6 units × 4 lessons, Sonnet chunks). **✓ Done 2026-12-06 (b227): all 24 lessons live.**
**Why:** the course sophomores fail most (the `behind-statics` persona exists for this), and the base for mechanics of
materials, dynamics and every structure. Today: one "static equilibrium" lesson in Physics 1, one truss lesson in
Civil, two beam lessons in Mechanical. No FBDs of rigid bodies, no supports, no frames, no centroids, no
shear/moment diagrams.

| Unit | Lessons (4 each, lv) |
|---|---|
| Forces and moments | force vectors in 2D/3D; moment of a force (r × F, perpendicular distance); couples; equivalent force–couple systems (lv 1–2) |
| Rigid-body equilibrium | supports and the reactions they give (pin, roller, fixed); FBD of a rigid body; 2D equilibrium (3 equations, pick the moment point); 3D equilibrium and two-force members (lv 1–3) |
| Trusses, frames and machines | method of joints (zero-force members); method of sections; frames vs trusses (multi-force members); machines: pliers and linkages (lv 2–3) |
| Distributed loads and centroids | distributed load → resultant and where it acts; centroids of composite areas; area moment of inertia and the parallel-axis theorem; hydrostatic loads on walls/gates (lv 2–3) |
| Internal forces and friction | internal forces at a cut; shear and moment diagrams (relations w, V, M); dry friction: tipping vs sliding; wedges and belt friction (capstan) (lv 2–4) |

Demos: the existing Physics `ph-wrench`, `ph-seesaw`, `ph-fbd` and the truss lesson's demo are the start. New ones
worth it: a drag-the-load truss with member forces coloured tension/compression; a live V–M diagram under a draggable
point/distributed load.

### 2. Mechanics of materials (new course, `sub: mom`) — score 9
**✓ Done 2026-12-06 (b230): 21 lessons live.** Plan: `docs/MOM_PLAN.md`.
**Why:** the next core course after statics, and what most ME design work rests on. The pieces exist but are scattered
and lack the spine: axial deformation, bending stress, beam deflection, pressure vessels, failure theories. Existing
lessons (`mat` stress–strain, Mechanical Shear, Mohr's circle, Shafts in torsion, Civil buckling) can be listed in
this course too (lessons can appear in more than one place), so this is ~14 new lessons, not 20.

| Unit | Lessons |
|---|---|
| Axial load | stress and strain recap (link); axial deformation δ = PL/AE; statically indeterminate bars; thermal stress (lv 1–3) |
| Torsion | shafts in torsion (existing); angle of twist; power transmission (P = Tω, link to Gears); hollow vs solid shafts (lv 1–3) |
| Bending | bending stress σ = My/I; choosing a section (I-beam, link to Statics centroids); transverse shear (existing); composite and unsymmetric notes (lv 2–4) |
| Deflection and buckling | beam deflection by tables and superposition; stiffness vs strength limits; column buckling (existing, Civil); end conditions and effective length (lv 2–4) |
| Combined loads and failure | thin-walled pressure vessels; combined loading at a point; stress transformation and Mohr's circle (existing); von Mises and Tresca; stress concentrations (lv 3–5) |

Rule from CLAUDE.md applies hard here: stress is never a safety verdict. Failure-theory lessons give a factor of
safety against a stated criterion, not "safe".

---

## P1: core, partly covered

### 3. Thermodynamics: second law, property tables, cycles — score 8
**Today:** 4 Mechanical lessons (energy, closed systems, enthalpy, heat-engine feasibility). Missing the half of thermo
that's on every exam.
- Unit "Properties": phases and the T–v diagram; reading steam tables (quality x); ideal gas vs real; specific heats.
- Unit "Second law and entropy": Kelvin–Planck and Clausius in plain words; entropy change; isentropic efficiency of
  turbines/compressors/nozzles; why exergy matters (lv 4, optional).
- Unit "Cycles": Carnot as the ceiling; Rankine (power plant); Brayton (jet engine, link Aerospace propulsion);
  Otto/Diesel; vapor-compression refrigeration and COP.
Big enough to become its own "Thermodynamics" course, with the 4 existing lessons as unit 1. Do item 7 alongside so
Physics and Mechanical don't teach the same first law twice with different notation.

### 4. Engineering dynamics (new course, `sub: dyn`) — score 8
**Today:** Physics 1 covers particles well (motion, Newton, energy, momentum, rotation). Missing the engineering
course's rigid-body half.
- Unit "Particle kinematics in other coordinates": normal–tangential; polar/cylindrical; relative motion; dependent
  motion (pulley constraints).
- Unit "Rigid-body kinematics": rotation about a fixed axis; general plane motion v_B = v_A + ω × r; instant centre;
  rolling without slipping (link Physics rolling).
- Unit "Rigid-body kinetics": F = ma for rigid bodies (translation, fixed-axis, general); work–energy for rigid bodies;
  impulse–momentum and impact; linkages (four-bar demo).
- Vibration already has its own Mechanical unit; link it as unit 4.

### 5. Probability and statistics (new course, `sub: stats`) — score 8
**Today:** nothing, except `r²` in Numerical methods and uncertainty in Sensors. A required course for most engineering
majors, and used in tolerancing, testing, reliability, ML and lab reports.
- Unit "Describing data": mean/median, spread (σ, IQR), histograms, outliers; the normal distribution and z.
- Unit "Uncertainty": sample vs population; standard error; confidence intervals; propagation of error (link Sensors).
- Unit "Decisions from data": hypothesis tests and p-values in plain words; t-test; what "significant" doesn't mean;
  linear regression and residuals (link Numerical methods).
- Unit "Engineering uses": tolerance stack-ups worst-case vs RSS (link GD&T); reliability and MTBF; Weibull;
  Monte Carlo.

### 6. Reading engineering drawings (Drawings and GD&T, new unit before Datums) — score 8
**Today:** GD&T jumps straight to datums and position. Students and new engineers first need to read a drawing.
- Orthographic views and third vs first angle; sections and detail views; dimensions, tolerances (± and limits) and
  title block; thread callouts, hole callouts (⌴ ⌵), surface finish (Ra) and weld symbols (link item 16).
The Shop vocab "Gears and drawings" lesson has a little of this; reuse its ideas.

### 7. Physics 1 thermodynamics unit (`td`, 0/4) — score 8
Already planned in `docs/PHYSICS.md` (status "next"). Finishes Physics 1: first law, PV diagrams, heat engines,
entropy. Keep notation compatible with item 3.

### 8. Physics 2: electricity and magnetism — score 8
Planned in `docs/PHYSICS.md` (`phys2a` / `phys2c`), not started. The second first-year physics course for every
engineer. Units roughly: charge and Coulomb; electric field and Gauss's law; potential and capacitance; current and
DC circuits (link Electrical); magnetic fields and forces; induction (Faraday, Lenz) and motors/generators (link
Motors and drives); optics and EM waves (lv 2, shorter). Same module workflow as Physics 1.

### 9. AC circuits and complex numbers — score 8
**Today:** Electrical is all DC; no phasors, no transients, no complex numbers anywhere (Engineering math has 4
lessons).
- Engineering math, new unit "Complex numbers": rectangular/polar; Euler's formula; multiplying as rotate-and-scale;
  phasors (the bridge to AC, controls and vibration).
- Electrical, new unit "Capacitors, inductors and transients": RC charging and τ; RL; RLC and damping (link Diffeq);
  switching spikes and flyback diodes.
- Electrical, new unit "AC circuits": impedance; RMS; real/reactive power and power factor; filters and cutoff
  (Bode magnitude, link Signals); single- vs three-phase (lv 3).

### 10. Fluids: control volumes, external flow, pumps — score 8
**Today:** 5 Mechanical lessons (hydrostatics, continuity, Bernoulli, Reynolds ×2); Aerospace has flow basics.
- Unit "Momentum and control volumes": linear momentum equation; jet force on a plate/vane; nozzle and elbow forces.
- Unit "External flow": boundary layers; drag coefficient and drag vs speed; lift (link Aerospace); separation.
- Unit "Systems": Moody chart and minor losses (extend existing pipe losses); pump curves meet system curves; NPSH
  and cavitation; dimensional analysis and similitude (link Engineering math "Dimensional analysis").

### 11. Orbital mechanics and flight performance (Aerospace) — score 8
**Today:** Aerospace has aero, propulsion and stability units, plus one old "Orbits and rockets" lesson and the Roche
limit. For an aero-heavy first audience (CU), orbital mechanics and performance are big holes.
- Unit "Orbital mechanics": Kepler's laws and the vis-viva equation; Hohmann transfers and Δv budgets; plane changes;
  orbit types (LEO, GEO, Molniya, sun-synchronous) and ground tracks.
- Unit "Aircraft performance": standard atmosphere; range and endurance (Breguet); climb and glide; takeoff and
  landing distance.
- Later (P2): aerospace structures (thin-walled sections, buckling of skins); compressible nozzles and area–Mach.

---

## P2: depth and practical skills

### 12. Simulation sanity: FEA and CFD (new course) — score 7
Students and working engineers run SolidWorks/ANSYS simulations without knowing when to trust them. Phone-friendly as
decision lessons: what an element is; meshing and convergence (mesh study); boundary conditions and the "fixed face"
trap; singularities at sharp corners (link Design "Corners and edges"); hand-calc checks against the result; CFD:
y+, turbulence models in one sentence each, residuals vs real convergence. Mostly reading, so fewer lessons
(2 units).

### 13. Materials science — score 7
**Today:** 4 lessons, all mechanical properties. Missing why materials behave that way: crystal structures and
dislocations (why metals bend); phase diagrams (iron–carbon in plain words); heat treatment (quench, temper, anneal,
case hardening); hardness tests; polymers and composites (layup, anisotropy); corrosion and galvanic pairs;
fracture toughness, creep.

### 14. Design process — score 7
**Today:** Design review covers reviews, requirements words and three case files. Missing the process: design
process stages; concept generation and the Pugh/decision matrix; FMEA (severity × occurrence × detection); DFM/DFA
(partly in Design "Make it buildable"); test plans and verification vs validation; root-cause tools (5 whys,
fishbone). Senior design students need this.

### 15. Batteries and power for projects (Electrical) — score 7
Every student project team (rockets, rovers, drones) needs it, nothing covers it: cell chemistries and voltage curves;
capacity, C-rate and energy (Wh); series/parallel packs; BMS, fusing and thermal runaway; regulators (linear vs
buck/boost) and efficiency.

### 16. Welding, joining and machining basics (Manufacturing) — score 7
**Today:** injection molding, additive, sheet metal; CAM covers feeds/speeds only. Missing: machining processes
(mill, lathe, drill, what each makes; setups; tolerances you can actually hold); welding (MIG, TIG, stick; joint
types; distortion; weld symbols link item 6); adhesives and riveting; casting and forging basics (design has a little).

### 17. Heat transfer depth — score 7
**Today:** 4 lessons (mechanisms, resistance networks, transient, bottleneck decisions). Add: fins and fin efficiency;
convection correlations (Nu, forced vs natural); heat exchangers (LMTD and ε-NTU); radiation (emissivity, view
factor in plain words); electronics cooling (link Microcontrollers).

### 18. Controls depth — score 7
**Today:** 12 lessons, good PID coverage. Add: block-diagram algebra; transfer functions from physical systems (link
Diffeq Laplace); root locus by sketch; Bode plots built from pieces; state-space intro (link Linear algebra).

### 19. Engineering practice: economics, ethics, safety (new course) — score 7
FE-exam topics and real-job basics with nothing today: time value of money, NPV, payback and break-even; ethics cases
(codes of ethics, conflicts of interest, whistleblowing); lab and shop safety (LOTO, pressure, PPE, SDS); project
basics (schedules, critical path, budgets); technical writing (reports, emails that get answers). Must stay calm and
practical, not lecture-y.

### 20. Git, debugging and data handling (Programming) — score 7
**Today:** Python, MATLAB, C basics. Missing the practical day-one skills: Git (commit, branch, merge, conflicts);
reading an error/traceback and debugging; plotting data (matplotlib/MATLAB plot that a reviewer can read); reading CSV
data and cleaning it (pandas); Arduino-style embedded loop (link Microcontrollers).

### 21. Signals: Fourier, FFT and filters (Measurement and data) — score 6
Aliasing exists in three places, but frequency content doesn't: what a spectrum is; FFT bins and resolution;
windowing and leakage; digital filters (moving average, low-pass) and phase lag. Links Vibration and Sensors.

### 22. Pneumatics, hydraulics and mechanisms (Mechanical) — score 6
Hydraulic cylinders (F = pA, speed = Q/A); pumps and valves; pneumatics and compressibility; linkages, cams and
belts/chains (Gears unit covers gears only). Useful for robotics teams and industry.

---

## P3: later

### 23. Civil depth — score 5
Civil has 4 lessons. Our audience is mostly ME/AE, so this waits: reinforced concrete basics, steel connections,
soils and foundations, hydrology/drainage, surveying.

### 24. Energy systems and renewables — score 5
Solar (irradiance, panel efficiency), wind (power ∝ v³, Betz), grid basics, storage. Some overlaps with items 3 and 15.

### 25. New disciplines — score 5
Chemical (mass balances, reaction rates, separations), biomedical (biomechanics, biomaterials), industrial (queues,
lean, optimization). Only worth it once the core ME/AE/EE set above is solid; "nothing is too specialized" still
holds, so these are welcome when there's time.

---

## Covered well enough for now (no new units needed)

Calculus I–III, Differential equations, Linear algebra (24 lessons each), Physics 1 mechanics/waves/fluids/heat
(63 lessons), Numerical methods (exam-specific), Machine learning, CAD, GD&T form/orientation, Requirements language,
Microcontrollers, Motors and drives, ADCs and FPGA, Injection molding, Additive, Sheet metal, Gears, Vibration.
These can still get demos, Guess/Fill and polish (that work is tracked in `codex/` and LEARNING_DESIGN), just not
new topics.
