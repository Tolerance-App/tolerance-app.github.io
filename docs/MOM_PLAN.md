# Mechanics of materials course: plan for Sonnet

**Status (2026-12-06):** plan written by Opus. All 5 chunks shipped (b213, b217, b221, b225, b230). Each chunk, when shipped, gets `✓ bNNN (date)`
on its line in "Chunks" below.

Why this course: `docs/NEW_CONTENT.md` item 2 (P0, score 9). It's the next core course after Statics (being built from
`docs/STATICS_PLAN.md` by another session), and most ME design work rests on it. Today the pieces are scattered
(Materials stress–strain, Mechanical shear, Mohr's circle, shafts in torsion, beam calculations, Civil buckling) and the
spine is missing: axial deformation, bending stress, deflection, pressure vessels, failure theories.

## Decisions (made by Seth or Opus; don't reopen)

- **New course** `sub:"mom"`, name "Mechanics of materials", field **Mechanical**, Eqns-tab group "Mechanics and
  structures" (same as Statics). 5 units, 21 lessons. Colour: `#A3E635` (lime) unless `Object.values(SC)` already has
  it, then the nearest unused bright colour; set it with `SC.mom=…` inside `mom/mo-ax.js`, not in `phys/`.
- **Own lessons only** (Seth, 2026-12-06). Don't cross-list existing lessons. Mention them in words where useful ("you
  sized a shaft in Mechanical's Shafts in torsion") and reuse the ideas of their demos.
- **Built on the physics module loader**, like Statics: lessons are born as reveal cards (`rc` array), units start
  `ready:false` (dev host only) and flip to `ready:true` to ship. Each shipped chunk gets its own `vNN.js` for
  `FB.ver`, version.json and NEWS (`new-build` skill).
- **The one allowed edit in `phys/`** (Seth OK'd it, 2026-12-06; the Physics job owns that folder): in `phys/kit.js`,
  add `mo:{a:{sub:"mom",n:"Mechanics of materials",f:"Mechanical",g:"Mechanics and structures"}}` to `COURSE`
  (line ~38), and add `mo` to the id check in `unit()` (`/^(p\d|st|mo)([ac]?)-…/`). Nothing else in `phys/`, in its
  own commit. If the Physics job has changed those lines meanwhile, rebase and re-apply by hand.
- **Files:** `mom/mo-<unit>.js` (lesson data, `PH.unit({course:"mo", …}, [...])`) and `mom/demos-<system>.js`.
  Script tags go **right after the last `statics/` script tag** in `index.html`, demos file before the unit file
  that uses it. Edited in place later (module rule).
- **Ids (permanent):** `mo-<unit>-<n>`, unit codes `ax to be de cf`. Path order within a unit comes from `lv`.
- **Statics files are read-only here** (another session is writing them). If a Statics demo helper would help (the
  beam drawing in `statics/demos-beam.js`, the section/inertia demo in `statics/demos-areas.js`), copy the idea into
  `mom/`, don't import or edit. Lessons link to Statics in words ("you drew shear and moment diagrams in Statics").
- **Free unit** and Pick 3 pre-ticks: nothing to do (same as Statics).

## Teaching rules (on top of `docs/LEARNING_DESIGN.md` and the `lesson-cards` skill)

Use `docs/PHYSICS.md` → "Teaching rules for physics" and `docs/STATICS_PLAN.md` → "Teaching rules" (one problem
routine, exam-shaped practice, question mix, cards 5–7 with a felt hook on card 0, Fill 50–60 %, Guess about a quarter,
never both, a demo on every lesson) with these course-specific settings:

1. **Problem routine for every worked example:** picture → FBD and internal force at the cut (from Statics) → the
   stress or deformation formula, with what it assumes → numbers → check (units, order of magnitude, which side is in
   tension).
2. **Sign conventions, stated once in `mo-ax-1` and `mo-be-1` and never changed:** normal stress tension positive.
   Bending: positive moment sags the beam (as in Statics), so the bottom fibres are in tension; cards give
   σ = M·y/I as a size and name the tension side in words rather than juggling a minus sign. Torque by the right-hand
   rule. Mohr's circle: the same convention as the existing Mohr demo in `index.html` (τxy plotted upward for the
   x face); say it in the card's `cap` and note that some textbooks flip it.
3. **Material values, stated on every card that uses them:** structural steel E = 200 GPa, G = 77 GPa,
   α = 12 × 10⁻⁶ /K; aluminium 6061 E = 69 GPa, G = 26 GPa, α = 23 × 10⁻⁶ /K (Materials' stress–strain lesson uses
   70 GPa as a round number; say "about 70 GPa" if a card compares with it). g = 9.81 m/s². SI, 3 significant figures,
   `tol` 0.02 on most fills. Re-derive every number with Python and leave the arithmetic in a comment.
4. **Every formula card says what it assumes:** linear elastic, small deformations, prismatic member, load away from
   the ends (Saint-Venant), round solid or hollow shaft for τ = T·c/J, slender beam and plane sections for σ = M·y/I,
   thin wall (r/t ≥ 10) for pressure vessels, ideal pin ends and a straight column for Euler.
5. **Stress is never a safety verdict** (CLAUDE.md), and this course is where it matters most. Cards and questions
   compare a stress with "what the material or part is rated for" or give a factor of safety **against a stated
   criterion** ("n = 2.4 against yield by von Mises"). Never "safe", "OK", "fails" or "overstressed" as a verdict.
   Don't copy the `flag` wording of the existing shaft-sizing demo (`mech-machine-2`).
6. **Misconceptions to break with a Guess** are in the syllabus column; each gets a Guess before the piece that
   answers it.
7. **Demos** (`demo:"mo-…"`) with the `demo-visual` skill and the `PH` helpers (`PH.T/Ln/Ar/plot/ctl`). Keep the ideas
   of the overlapping existing demos: `mat-basics-1` (same load, different materials), `mech-machine-2` (shaft
   sizing), `mech4` (cantilever and section orientation), `mech-shear-2` (transverse shear), `mech-mohr-1` (Mohr's
   circle), `civil-struct-3` (Euler buckling), `mech-beams-2` (beam calculations).

## Syllabus

Sections: **Axial and torsion** (ax, to), **Beams** (be, de), **Combined loads** (cf). Equation bank per unit in
`meta.eqb` (key `mo-<unit>`); solver formulas have one variable alone on the left and plain names (PHYSICS.md →
"Lesson format").

### Unit `ax` · "Axial load" (section Axial and torsion)

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| mo-ax-1 | 1 | Stress, strain and Hooke's law | σ = P/A (MPa = N/mm²), ε = δ/L (unitless, often µε), σ = E·ε in the elastic range; sign convention | "a thicker rod is stiffer because the material is stronger" (area, not material) | mo-axial: rod with load, area and material; σ, ε and stretch live |
| mo-ax-2 | 1 | Axial deformation | δ = P·L/(A·E); stepped bars and several loads: δ = Σ PᵢLᵢ/(AᵢEᵢ), internal force per segment from a cut | using the applied load in every segment instead of the internal force at each cut | mo-stepped: two- or three-segment bar, internal force diagram, segment stretches add up |
| mo-ax-3 | 2 | Statically indeterminate bars | equilibrium alone isn't enough; compatibility (total δ = 0 between rigid walls, or equal δ for side-by-side bars); the stiffer part takes more load | "load splits evenly" / "the stronger material takes more" (stiffness E·A/L decides) | mo-indet: bar fixed at both ends with a load partway, or steel and aluminium in parallel; load shares live |
| mo-ax-4 | 2 | Thermal stress | free expansion δ = α·ΔT·L; fully restrained σ = E·α·ΔT, independent of length and area; rails, pipes, gaps | "a longer restrained bar gets more thermal stress" | mo-thermal: heat a bar between walls, gap slider; free growth, contact, then stress |

### Unit `to` · "Torsion"

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| mo-to-1 | 1 | Shear stress in a round shaft | τ = T·ρ/J, max at the surface τ = T·c/J, J = π·d⁴/32; stress grows linearly from zero at the centre | "stress is the same across the section" | mo-torsion: shaft with a torque, grid lines twist, linear τ profile across the radius |
| mo-to-2 | 2 | Angle of twist | φ = T·L/(G·J) in radians; stepped shafts add; stiffness vs strength (a shaft can be strong enough and still twist too much) | doubling diameter halves the twist (it's ÷16) | mo-twist: length, diameter and material; twist angle live, degrees and radians |
| mo-to-3 | 2 | Power transmission | P = T·ω, ω = 2π·n/60; slow shafts carry more torque for the same power; link to Gears in words | "a faster shaft needs to be thicker" | mo-power: power and rpm; torque, then the diameter that keeps τ at a chosen allowable (reuse the mech-machine-2 idea, no verdict flag) |
| mo-to-4 | 3 | Hollow vs solid shafts | J = π(dₒ⁴ − dᵢ⁴)/32; the core carries little torque, so a tube saves mass; same mass comparison | "removing the core loses most of the strength" | mo-hollow: inner diameter slider, J, max τ and mass relative to solid |

### Unit `be` · "Bending stress" (section Beams)

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| mo-be-1 | 1 | Bending stress | plane sections stay plane; strain and stress linear in y, zero at the neutral axis (through the centroid); σ = M·y/I, max σ = M·c/I; which side is in tension | "the middle of the beam carries the most stress" | mo-bend: beam under load, section view with the linear σ profile, tension/compression coloured |
| mo-be-2 | 2 | Section modulus and choosing a section | S = I/c, σmax = M/S; flat vs upright plank (bh²/6 vs hb²/6), I-beams put area far from the neutral axis; pick from a short table by S | "same area, same bending strength" | mo-section: rectangle flat/upright, tube, I-section at the same area; I, S and σmax live (keep mech4's idea) |
| mo-be-3 | 3 | Transverse shear in beams | τ = V·Q/(I·t); parabolic in a rectangle, max 1.5·V/A at the neutral axis; I-beam web carries most of the shear | "shear stress is biggest at the top and bottom, like bending stress" | mo-shear: rectangle and I-section, parabolic τ profile beside the linear σ profile |
| mo-be-4 | 4 | Composite beams | transformed section with n = E₂/E₁; steel plate on timber, reinforced concrete in words; stress in each material from the transformed I | "the stiffer material sits wherever it likes" (where it goes changes I a lot) | mo-composite: timber with a steel plate on the bottom or top, transformed width drawn, neutral axis moves |

### Unit `de` · "Deflection and buckling"

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| mo-de-1 | 2 | Beam deflection from tables | cantilever end load P·L³/(3EI), simply supported centre load P·L³/(48EI), uniform load 5wL⁴/(384EI); EI is the flexural rigidity; L³ dominates | "double the length, double the deflection" (×8 for a point load) | mo-deflect: case picker, load, length and section; deflected shape and max deflection |
| mo-de-2 | 3 | Superposition | linear elastic, so deflections from separate loads add; a point load plus self-weight; when it doesn't apply (yielding, large deflection) | adding max deflections that happen at different places | mo-superpose: two loads on a simply supported beam, each curve and the sum |
| mo-de-3 | 3 | Stiffness limits vs strength limits | serviceability limits (L/360 floors, tighter for machine frames and optics); a long span is often governed by deflection, not stress; E matters for stiffness, strength for stress | "a stronger steel grade stiffens the beam" (same E) | mo-limits: span slider; stress ratio vs deflection ratio, which limit is reached first |
| mo-de-4 | 3 | Column buckling | Pcr = π²·E·I/(K·L)²; buckles about the weak axis (smallest I); K = 1 pinned–pinned, 0.5 fixed–fixed, 0.7 fixed–pinned, 2 fixed–free; slenderness K·L/r | "a column fails when stress reaches yield" (long ones buckle first) / "buckles about the strong axis" | mo-buckle: length, end conditions, section orientation; Pcr and the buckled shape (keep civil-struct-3's idea) |

### Unit `cf` · "Combined loads and failure" (section Combined loads)

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| mo-cf-1 | 3 | Thin-walled pressure vessels | hoop σ = p·r/t, axial σ = p·r/(2t), hoop is twice axial (why pipes split lengthwise); spheres p·r/(2t) both ways; thin wall r/t ≥ 10 | "the end caps see the most stress" / "a long pipe splits around its circumference" | mo-vessel: pressure, radius, wall; hoop and axial arrows on a cylinder element, sphere toggle |
| mo-cf-2 | 3 | Combined loading at a point | superpose axial, bending and torsion stresses at one point; eccentric axial load P/A ± P·e·c/I; a sign post or crank arm | "add the largest stress of each load wherever it happens" | mo-combined: eccentric load on a short post, σ across the section, where it crosses zero |
| mo-cf-3 | 4 | Stress transformation and principal stresses | the same state looks different on a rotated element; principal stresses σ₁, σ₂ and max in-plane shear from the formulas; Mohr's circle as the picture (convention rule 2) | "the biggest stress is always on the x or y face" | mo-mohr: rotate the element, stresses on its faces, the point moving on Mohr's circle (keep mech-mohr-1's idea) |
| mo-cf-4 | 4 | Failure theories: von Mises and Tresca | ductile metals yield on distortion: von Mises σ' = √(σ₁² − σ₁σ₂ + σ₂²), Tresca max shear; factor of safety n = Sy/σ' against yield; Tresca is the more conservative; brittle materials use max normal stress (one card) | "compare the largest principal stress with yield and you're done" | mo-failure: σ₁–σ₂ plane with the von Mises ellipse and Tresca hexagon, the load point and n against each |
| mo-cf-5 | 4 | Stress concentrations | holes, fillets and notches raise local stress: σmax = Kt·σnom; Kt ≈ 3 for a small hole in a wide plate; bigger fillet radius lowers Kt; matters most for fatigue and brittle parts (link Materials' fatigue lesson in words) | "a smaller hole has a smaller Kt" (a small hole in a wide plate is still ~3) | mo-kt: plate with a hole or a stepped bar with a fillet; Kt from a curve, stress lines crowding |

## Chunks (one Sonnet session works through them in order, one build each)

Every chunk ends the same way: content-checker clean, `check.py` clean, 2× screenshots looked at, `PH.errs` and
`PH.needs` empty for the unit, unit flipped to `ready:true`, new `vNN.js` build (new-build skill: FB.ver,
version.json, NEWS line for testers, TF48, codemap), commit and push, then this file's chunk line marked `✓ bNNN`.

1. **Course setup + unit ax.** ✓ b213 (2026-12-06) The `phys/kit.js` edit (Decisions), in its own commit. Create `mom/`,
   `mom/demos-axial.js` (mo-axial, mo-stepped, mo-indet, mo-thermal) and `mom/mo-ax.js`. Script tags. Confirm the
   course shows under Mechanical in the course list, in the Pick 3 grid and on Home with its colour and a sensible
   course icon (see how b191 gave Statics its icon), and that the Eqns tab lists `mo-ax`. Physics and Statics
   unchanged (`check.py course Statics` still clean).
2. **Unit to.** ✓ b217 (2026-12-06) `mom/demos-torsion.js` (mo-torsion, mo-twist, mo-power, mo-hollow), `mom/mo-to.js`.
3. **Unit be.** ✓ b221 (2026-12-06) `mom/demos-bending.js` (mo-bend, mo-section, mo-shear, mo-composite), `mom/mo-be.js`. Check the
   section properties (I, S, Q, transformed-section neutral axis) against hand calcs for 2 sections in a comment.
4. **Unit de.** ✓ b225 (2026-12-06) `mom/demos-deflect.js` (mo-deflect, mo-superpose, mo-limits, mo-buckle), `mom/mo-de.js`. Check the
   deflection curves against the table formulas at 3 points each.
5. **Unit cf + course wrap-up.** ✓ b230 (2026-12-06) `mom/demos-combined.js` (mo-vessel, mo-combined, mo-mohr, mo-failure, mo-kt),
   `mom/mo-cf.js`. Then the whole course: `fluency.py` and `fillpick.py` on `mom`, act on what's worth it; run the
   `playtester` agent as `behind-statics` and as `working-engineer` with `--home "Mechanics of materials"` and fix what
   they find (raise big things with Seth); mark item 2 ✓ in `docs/NEW_CONTENT.md`; add a "Mechanics of materials
   course" note to `docs/REFERENCE.md`.

If a chunk runs long, ship the lessons that are done and checked (a unit can go live with 2–3 lessons and gain the
rest later, since new ids are added at the end and path order comes from `lv`), mark the chunk "partial: <ids left>",
and the next session finishes it first.

## Checks (exact commands)

- `python tools/check.py lessons mo-ax-1 mo-ax-2 …` (or `course "Mechanics of materials"`): 0 issues.
- `python tools/check.py cards course "Mechanics of materials"`: reveal-card fit and Guess/Fill rules.
- `python tools/check.py demolessons mo-ax-1 …` and `demos mo-axial …`: empty report.
- `python tools/check.py eval "JSON.stringify({e:PH.errs,n:PH.needs})"`: both empty.
- `python tools/check.py cardshot <id> <ci> end <scratchpad>/c.png` on a sample of cards, and `shot <id>` for demos,
  at 2× for anything with small labels. Look at them.
- `python tools/sanity.py`, `python tools/progress_test.py` before committing.
- `content-checker` agent on every lesson of the unit (it re-derives the numbers); fix what it finds. Ask it to
  check rule 5 (no safety verdicts) explicitly.

## Prompt for each Sonnet session

```
Read CLAUDE.md, then docs/MOM_PLAN.md in full. You're building the Mechanics of materials course, one chunk per
build. Do the first chunk in "Chunks" that isn't marked ✓ (or finish a "partial" one first), then keep going in
order while time allows. Decisions in the plan are made; don't reopen them.

Before writing: read docs/LEARNING_DESIGN.md, the lesson-cards and demo-visual skills, docs/PHYSICS.md sections
"The module", "Lesson format" and "Teaching rules for physics", docs/STATICS_PLAN.md "Teaching rules", and use
statics/st-fm.js + statics/demos-forces.js as the pattern. The only file you may touch in phys/ is the 2-line
phys/kit.js edit in chunk 1. statics/ is read-only.

Per chunk: write the unit's demos and lessons as ready:false, re-deriving every number with Python in comments.
Run the content-checker agent on the unit and fix what it finds. Run every check in the plan's "Checks" section
until clean, and look at 2x screenshots of the demos and a sample of cards. Flip the unit to ready:true, ship it
as the next vNN.js build (new-build skill; rebase on origin/main before pushing and renumber if someone shipped
meanwhile), commit and push to main. Mark the chunk ✓ bNNN in the plan and commit that too.

Post a one-line status about every 10 minutes. Ask questions at the start, not mid-work. Finish with what
shipped, what ran, and what's unverified.
```
