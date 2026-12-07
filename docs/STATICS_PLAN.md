# Statics course: plan for Sonnet

**Status (2026-12-06):** plan written by Opus; loader ready (b182 prep, `phys/kit.js` carries course `st`). Chunk 1 shipped; chunks 2–6
not started. Each chunk, when shipped, gets `✓ bNNN (date)` on its line in "Chunks" below.

Why this course: `docs/NEW_CONTENT.md` item 1 (P0, score 9). Statics is the course sophomores fail most
(`design/playtest/personas/behind-statics.md`), and the base for mechanics of materials, dynamics and every structure.
Today the app has only scattered pieces (Physics 1 torque and equilibrium, Civil trusses, Mechanical beams).

## Decisions (made; don't reopen)

- **New course** `sub:"statics"`, name "Statics", field **Mechanical**, colour `#F59E0B`. 6 units × 4 lessons = 24.
- **Built on the physics module loader**, not stacked BUNDLE layers: lessons are born as reveal cards (`rc` array),
  figures live in the lesson, units start `ready:false` (dev host only) and flip to `ready:true` to ship.
  `phys/kit.js` already has `COURSE.st = {a:{sub:"statics", n:"Statics", f:"Mechanical", g:"Mechanics and structures"}}`:
  one track, field Mechanical, equations go to the Eqns-tab group "Mechanics and structures". Checked headless
  2026-12-06: a stub `st-fm-99` loaded with sub/field right, no `PH.errs`, Physics unchanged.
- **Files:** `statics/st-<unit>.js` (lesson data, `PH.unit({course:"st", …}, [...])`) and `statics/demos-<system>.js`
  (demo factories, same pattern as `phys/demos-torque.js`). Script tags go **right after `phys/p1-th.js`** in
  `index.html`, demos file before the unit file that uses it. These files are edited in place later (module rule,
  like `phys/`); each shipped chunk still gets its own `vNN.js` for `FB.ver`, version.json and NEWS (`new-build` skill).
- **Ids (permanent):** `st-<unit>-<n>`, unit codes `fm eq tr dl vm fr`. Path order within a unit comes from `lv`.
- **Lessons appear only in Statics.** Don't cross-list Physics/Civil lessons; link them in words where useful
  ("you met torque in Physics 1").
- **Free unit:** the paywall already makes unit 1 of a picked course free. Nothing to do.
- **Pick 3 pre-ticks (REC176) stay as they are.** Statics shows in the course grid on its own. Seth can add it to the
  Student pre-picks later.

## Teaching rules (on top of `docs/LEARNING_DESIGN.md` and the `lesson-cards` skill)

Use `docs/PHYSICS.md` → "Teaching rules for physics" as written (picture before equation, name the misconception and
break it with a Guess, multiple representations, one worked example per numeric lesson, question mix), with these
statics-specific settings:

1. **One problem routine for the whole course**, shown in every worked example: **picture → FBD → knowns and unknowns
   → equilibrium equations (pick the moment point to kill unknowns) → solve in symbols → numbers → check** (units, sign,
   does it make sense, a second moment equation as a check).
2. **Sign conventions, stated once in `st-fm-1`/`st-fm-2` and never changed:** x right, y up, counterclockwise moment
   positive. Truss members: tension positive. Beams (unit vm): positive shear turns the segment clockwise, positive
   moment makes the beam sag (concave up). Each card that uses a convention says it in its `cap`.
3. **g = 9.81 m/s²** (engineering courses use 9.81; Physics 1 uses 9.8, so say it on every card that uses it).
   SI units, 3 significant figures, `tol` 0.02 on most fills. Re-derive every number with Python and leave the
   arithmetic in a comment next to the card or question.
4. **Exam-shaped practice.** The persona wants "practice that looks like her exam": lesson 4 of every unit ends with
   one multi-step fill question shaped like a textbook problem (a figure plus a number to find), and each unit has at
   least one `spot` question with a student solution that drops a sign or puts a moment arm wrong.
5. **Question mix per lesson (8–10):** ≥ 3 conceptual `mc`, ≥ 2 numeric `fill`, 1 `spot`, 1 `order` (a ranking task),
   1 `match`; a question with a picture (`q.fig`, a demo frame or `plot`) wherever the question talks about a
   structure. No `say`/`decode`, no classmate/professor framing.
6. **Cards:** 5–7 per lesson, card 0 is the hook (something they've felt: a shelf bracket, a bike, a crane, a bridge).
   Fill on 50–60% of cards, Guess on about a quarter, never both on one card. Run `tools/fillpick.py` and
   `tools/fluency.py` on the unit after `python tools/check.py export`.
7. **Stress is never a safety verdict** (CLAUDE.md). Statics gives forces and moments; when a lesson mentions what a
   member can carry, it says "compare with what the member is rated for", never "safe".
8. **Every lesson has a demo** (`demo:"st-…"`), drawn with the `demo-visual` skill and the `PH` helpers
   (`PH.T/Ln/Ar/plot/ctl`). Keep ideas from existing demos where they overlap: `ph-wrench` and `ph-seesaw`
   (`phys/demos-torque.js`), `ph-fbd` (`phys/demos-forces.js`), the Civil truss and tributary-load demos
   (`civil-struct-1`, `civil-struct-2`, v17 data demos in `index.html`), Mechanical "Hydrostatic pressure" and
   "Cantilevers, stiffness and section orientation" (`mech4`).

## Syllabus

Sections: **Forces and equilibrium** (fm, eq), **Structures** (tr, dl, vm), **Friction** (fr).
Equation bank per unit in `meta.eqb` (key `st-<unit>`); solver formulas have one variable alone on the left and plain
names (PHYSICS.md → "Lesson format").

### Unit `fm` · "Forces and moments" (section Forces and equilibrium)

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| st-fm-1 | 1 | Forces as vectors | force = magnitude, direction, point of application; components; resultant of several forces in 2D; 3D components with direction cosines (one card) | adding magnitudes; sin/cos swapped for the angle given | st-resultant: drag 2–3 forces, resultant drawn, components listed |
| st-fm-2 | 1 | Moment of a force | M = F·d⊥ about a point; r × F in 2D as M = x·F_y − y·F_x; Varignon (sum of the components' moments) | using the distance to where the force acts instead of the perpendicular distance | st-moment: bracket with a force at an angle, moment by d⊥ and by components, both equal |
| st-fm-3 | 2 | Couples | two equal, opposite, parallel forces; moment F·d is the same about every point; a couple is a free vector | "a couple has a resultant force" / "its moment depends on where you take it" | st-couple: slide the reference point, moment stays F·d |
| st-fm-4 | 3 | Equivalent force–couple systems | moving a force adds a couple F·d; reduce several forces to one resultant plus a couple, then to one force at a location | "you can slide a force anywhere"; only along its own line | st-equiv: move a force to a new point, couple appears; reduce three loads to one resultant |

### Unit `eq` · "Rigid-body equilibrium"

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| st-eq-1 | 1 | Supports and their reactions | roller (1 force), pin (2 forces), fixed (2 forces + couple), cable (tension along it), smooth contact (normal) | a pin resists turning; a roller can pull | st-supports: pick a support type, its reactions are drawn and counted |
| st-eq-2 | 2 | Drawing the free-body diagram | isolate the body, replace every support by its reactions, include weight at the centre of gravity, guess directions and let the sign decide | forces the body exerts on others drawn on its FBD; internal forces drawn | st-fbd: a loaded bracket; tap which arrows belong on its FBD |
| st-eq-3 | 2 | Equilibrium in 2D | ΣFx = 0, ΣFy = 0, ΣM = 0; three unknowns at most; take moments where two unknowns meet; statically indeterminate in one card | "the moment point must be a support"; more equations by taking more moment points | st-beam: simply supported beam, drag a point load, reactions live; pick the moment point |
| st-eq-4 | 3 | Two-force members and 3D equilibrium | a member loaded only at two pins carries force along the line between them; 3D: six equations, ball-and-socket and bearings (two cards, kept light) | a bent two-force member's force follows its shape | st-twoforce: bent link pinned at both ends, force arrow along the pin-to-pin line |

### Unit `tr` · "Trusses, frames and machines" (section Structures)

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| st-tr-1 | 1 | Method of joints | truss assumptions (pins, loads at joints, light members → two-force members); joint by joint; tension pulls away from the joint | why members carry only axial force (the persona's exact gap); "compression arrows point away" | st-truss: Pratt/Warren truss, drag the load joint, members coloured tension (blue) / compression (orange) with values |
| st-tr-2 | 2 | Zero-force members and the method of sections | spotting zero-force members; cut through ≤ 3 members, one moment equation finds one member | zero-force members are useless (they brace and carry other load cases) | st-truss variant: cut line slides across, the three cut forces shown |
| st-tr-3 | 2 | Frames | multi-force members; take the frame apart at pins, equal and opposite pin forces | treating every member as a two-force member | st-frame: A-frame with a loaded crossbar, pin forces on each part |
| st-tr-4 | 3 | Machines | input and output forces through pins: pliers, bolt cutters, a linkage; mechanical advantage from moment arms | "a machine creates force" (it trades distance for force) | st-pliers: hand force and grip position, grip force and ratio |

The truss demo needs a small general solver (method of joints as a linear system over the joints; 2·joints equations).
Build it once in `statics/demos-truss.js` and reuse it for tr-1, tr-2 and question figures.

### Unit `dl` · "Distributed loads and centroids"

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| st-dl-1 | 1 | Distributed loads | w in N/m; resultant = area under w; acts at the centroid of that area (L/2 uniform, L/3 from the big end triangular) | resultant at the middle of a triangular load | st-distload: uniform/triangular/trapezoid, resultant arrow moves to the centroid |
| st-dl-2 | 2 | Centroids of composite areas | x̄ = Σ(A·x)/ΣA; holes as negative area; symmetry | averaging the parts' centroids without weighting by area | st-centroid: L, T and plate-with-hole shapes, drag dimensions, centroid dot |
| st-dl-3 | 3 | Area moment of inertia | I = ∫y²dA in words (how far the area sits from the axis); bh³/12; parallel-axis I = Ī + A·d²; why I-beams | "same area, same stiffness"; forgetting A·d² | st-inertia: rectangle flat vs upright, then an I-section, I values live (reuse mech4 idea) |
| st-dl-4 | 3 | Fluid pressure on walls and gates | p = ρgh, triangular pressure; resultant on a rectangular wall at 2/3 depth; gate hinge reactions | resultant at half depth | st-gate: water depth slider, pressure triangle and resultant on a hinged gate |

### Unit `vm` · "Internal forces and beam diagrams"

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| st-vm-1 | 1 | Internal forces at a cut | cut the member, FBD of one side: normal force N, shear V, moment M; sign convention (rule 2 above) | internal forces are the same everywhere in a member | st-cut: slide a cut along a loaded beam, N, V and M at the cut |
| st-vm-2 | 2 | Shear and moment diagrams | V(x) and M(x) by sections for point loads; jumps in V at point loads; M is zero at pin/roller ends | the max moment is under the biggest load (it's where V crosses zero) | st-vm: beam with draggable point loads, live V and M diagrams under it |
| st-vm-3 | 3 | Load, shear and moment relations | dV/dx = −w and dM/dx = V in words (slope of M = V; change in M = area under V); area method for distributed loads | M curve straight under a distributed load | st-vm variant with a uniform load, areas shaded |
| st-vm-4 | 3 | Cantilevers and overhangs | fixed-end moment; negative moment over a support; reading where a beam is worked hardest; link to Mechanical "Beam calculations" (stress there, never a verdict here) | the cantilever's max moment is at the free end | st-vm variant: cantilever and overhang presets |

### Unit `fr` · "Friction" (section Friction)

| id | lv | Title | Teach | Misconception to break | Demo |
|---|---|---|---|---|---|
| st-fr-1 | 1 | Sliding or tipping | f ≤ μs·N, impending motion; a pushed crate slides or tips depending on push height and width; check both | friction always equals μs·N | st-tip: crate, push height and μs; which happens first |
| st-fr-2 | 2 | Ladders and two contacts | impending slip at two surfaces; smooth wall vs rough floor; how far up you can climb | adding friction at a "smooth" surface | st-ladder: climber position, floor μs, slips or holds |
| st-fr-3 | 2 | Wedges | FBDs of wedge and load, friction on every sliding face, self-locking | friction direction drawn the same on both faces | st-wedge: wedge angle and μs, push force needed, self-locking marker |
| st-fr-4 | 3 | Belt friction | T₂ = T₁·e^(μβ); wrap angle in radians; capstans, belt drives, a rope round a post | doubling the wrap doubles the holding force (it multiplies) | st-capstan: wraps and μ, the force ratio |

## Chunks (one Sonnet session each, in order)

Every chunk ends the same way: content-checker clean, `check.py` clean, 2× screenshots looked at, `PH.errs` and
`PH.needs` empty for the unit, unit flipped to `ready:true`, new `vNN.js` build (new-build skill: FB.ver,
version.json, NEWS line for testers, TF48, codemap), commit and push, then this file's chunk line marked `✓ bNNN`.

1. ✓ b191 (2026-12-06) **Course setup + unit fm.** Create `statics/`, `statics/demos-forces.js` (st-resultant, st-moment, st-couple,
   st-equiv) and `statics/st-fm.js`. Add the script tags. Confirm Statics shows in the course list under Mechanical,
   in the Pick 3 grid and on Home with its colour and a sensible course icon (find how other courses get theirs; the
   Engineering Basics course in `v181.js` is the newest example), and that the Eqns tab lists `st-fm`.
   Remove nothing from Physics.
2. ✓ b215 (2026-12-06) **Unit eq.** `statics/demos-supports.js` (st-supports, st-fbd, st-twoforce) and `statics/demos-beam.js` with
   st-beam (write the beam code so unit vm can extend it). `statics/st-eq.js`.
3. ✓ b218 (2026-12-06) **Unit tr.** `statics/demos-truss.js` with the general truss solver (st-truss + cut variant, st-frame, st-pliers).
   Test the solver against two hand-solved trusses in a comment. `statics/st-tr.js`.
4. ✓ b220 (2026-12-06) **Unit dl.** `statics/demos-areas.js` (st-distload, st-centroid, st-inertia, st-gate). `statics/st-dl.js`.
5. ✓ b224 (2026-12-06) **Unit vm.** Extend `statics/demos-beam.js` (st-cut, st-vm with point/uniform/cantilever/overhang presets).
   Check the diagrams against hand calcs for 3 load cases. `statics/st-vm.js`.
6. ✓ b227 (2026-12-06) **Unit fr + course wrap-up.** `statics/demos-friction.js` (st-tip, st-ladder, st-wedge, st-capstan),
   `statics/st-fr.js`. Then the whole course: `fluency.py` and `fillpick.py` on `statics`, act on what's worth it;
   run the `playtester` agent as `behind-statics` with `--home Statics` and fix what it finds (raise big things with
   Seth); mark item 1 done in `docs/NEW_CONTENT.md`; add a "Statics course" note to `docs/REFERENCE.md`.

If a chunk runs long, ship the lessons that are done and checked (a unit can go live with 2–3 lessons and gain the
rest later, since new ids are added at the end and path order comes from `lv`), mark the chunk "partial: <ids left>",
and the next session finishes it before starting the next chunk.

## Checks (exact commands)

- `python tools/check.py lessons st-fm-1 st-fm-2 …` (or `course Statics`): must report 0 issues.
- `python tools/check.py cards course Statics`: reveal-card fit and Guess/Fill rules.
- `python tools/check.py demolessons st-fm-1 …` and `demos st-resultant …`: empty report.
- `python tools/check.py eval "JSON.stringify({e:PH.errs,n:PH.needs})"`: both empty.
- `python tools/check.py cardshot <id> <ci> end <scratchpad>/c.png` on a sample of cards, and `shot <id>` for demos,
  at 2× for anything with small labels. Look at them.
- `python tools/sanity.py`, `python tools/progress_test.py` before committing.
- `content-checker` agent on every lesson of the unit (it re-derives the numbers); fix what it finds.

## Paste-ready prompt for Sonnet

The same prompt works for every chunk: it picks the first chunk not marked ✓.

```
Read CLAUDE.md, then docs/STATICS_PLAN.md in full. You're building the Statics course one chunk per session.
Do the first chunk in "Chunks" that isn't marked ✓ (or finish a chunk marked "partial" first). Decisions in the
plan are made; don't reopen them.

Before writing: read docs/LEARNING_DESIGN.md, the lesson-cards and demo-visual skills, docs/PHYSICS.md sections
"The module", "Lesson format" and "Teaching rules for physics", and use phys/p1-tq.js (lessons) and
phys/demos-torque.js (demos) as the pattern. phys/kit.js already carries course "st" (ids st-<unit>-<n>).

Then: write the unit's demos and its 4 lessons as ready:false, re-deriving every number with Python in comments.
Run the content-checker agent on all 4 lessons and fix what it finds. Run every check in the plan's "Checks"
section until clean, and look at 2x screenshots of the demos and a sample of cards. Flip the unit to ready:true,
ship it as the next vNN.js build (new-build skill), then commit and push. Run git status first: if another
session has uncommitted work in the checkout, commit only your own files. Mark the chunk ✓ bNNN in the plan and
commit that too.

Post a one-line status about every 10 minutes. Ask me questions at the start if anything is unclear, not
mid-work. Finish with what shipped, what ran, and what's unverified.
```
