/* ===== v193 (2026-12-06): GD&T, CAD and CAM cards: more Fill words, smoother sentences =====
   Courses through the audits (docs/LEARNING_DESIGN.md → "Auditing cards"). Seth: "start away, and chug along".
   Every change judged by hand.
   1. 14 cards rewritten as rc98 overrides (GD&T 7, CAD 2, CAM 5). Cards only: `cards`, `qs`, lesson ids and
      question order untouched. Each card's comment says what changed.
   2. Fill: GD&T 24% → 42%, CAD 30% → 36%, CAM 28% → 36%. These are procedure-heavy courses; most remaining cards
      have no relation word worth blanking. 5 long or tangled sentences split or reordered.
   No values changed. */
try{FB.ver="b193"}catch(e){}
try{TF48.unshift({b:"b193",k:"gcc193",t:"GD&T, CAD, CAM: smoother cards",c:"14 cards: shorter sentences and a few fill-ins (position uses a round zone; actual rpm is the lower of the two). See if they read in one pass.",go:["lesson","gdt-datums-2"]})}catch(e){}

/* gdt-datums-1 card 4: Fill */
rc98("gdt-datums-1",3,{"p": [{"t": "p", "x": "A loose rigid part has 6 degrees of freedom: 3 slides and 3 rotations. The 3-2-1 idea removes them all."}, {"t": "tbl", "head": ["Datum plane", "Touches at", "Removes"], "rows": [["Primary", "3 points", "3"], ["Secondary", "2 points", "2"], ["Tertiary", "1 point", "1"]]}, {"t": "take", "x": "3 + 2 + 1 = 6: three datum planes at right angles hold the part [[completely]] when it's pressed against them."}]});
/* gdt-datums-2 card 3: Fill */
rc98("gdt-datums-2",2,{"p": [{"t": "eq", "eq": "Ø = 2√{Δx^2 + Δy^2}", "cap": "Δx, Δy: measured axis offsets from true position", "lab": "Actual position"}, {"t": "giv", "rows": [["Δx", "0.03", "mm"], ["Δy", "0.04", "mm"], ["tol", "Ø0.08", "mm"]]}, {"t": "step", "f": "√{0.03^2 + 0.04^2}", "v": "0.05", "u": "mm"}, [{"t": "step", "f": "Ø = 2 × 0.05", "v": "0.10", "u": "mm", "fin": 1}, {"t": "p", "x": "The factor 2 turns the radial offset into a diameter. 0.10 > 0.08, so this hole is [[rejected]]."}]]});
/* gdt-datums-2 card 4: fluency (long); Fill */
rc98("gdt-datums-2",3,{"p": [{"t": "p", "x": "Separate ±0.1 mm limits on x and y allow 0.141 mm of offset at the square's corners. Straight along x, they allow only 0.1 mm."}, {"t": "p", "x": "A mating pin doesn't care which direction the hole is off. Only the distance matters."}, {"t": "take", "x": "So position uses a [[round]] zone: the same limit in every direction."}]});
/* gdt-datums-3 card 3: Fill */
rc98("gdt-datums-3",2,{"p": [{"t": "p", "x": "Why it's fair: the mating pin has a fixed size."}, {"t": "p", "x": "A bigger hole leaves more room around that pin, so the hole can sit [[farther]] off position and the pin still clears."}, {"t": "take", "x": "The assembly still works, and more good parts pass inspection."}]});
/* gdt-form-2 card 2: Fill */
rc98("gdt-form-2",1,{"p": [{"t": "p", "x": "The zone is two parallel planes, or a cylinder for an axis, set at the exact angle to the datum."}, {"t": "p", "x": "It keeps that angle but may [[slide]] to wherever the feature is."}, {"t": "take", "x": "A perpendicular hole can still be in the wrong place: position or profile locates it."}]});
/* gdt-form-3 card 4: fluency (long, word order) */
rc98("gdt-form-3",3,{"p": [{"t": "p", "x": "A Ⓤ modifier makes the split unequal."}, {"t": "p", "x": "The number after Ⓤ is the part of the zone on the material-adding side. 0.4 Ⓤ 0.1: 0.1 mm on that side, 0.3 mm on the side that removes material."}, {"t": "take", "x": "0.4 Ⓤ 0.4 puts the whole zone on the material-adding side, as for a casting face that must always leave stock to machine."}]});
/* gdt-form-4 card 2: Fill */
rc98("gdt-form-4",1,{"p": [{"t": "p", "x": "A runout reading mixes three errors relative to the spin axis: out-of-round, tilt and offset."}, {"t": "p", "x": "The indicator can't tell them apart, so one reading gives the combined, worst-case wobble. Tilt shows fully only in [[total]] runout."}, {"t": "take", "x": "Runout checks the surface geometry a rotating part spins with. Balance also depends on how the mass is spread."}]});
/* cad-modeling-4 card 1: Fill */
rc98("cad-modeling-4",0,{"p": [{"t": "p", "x": "A **parameter** is a named value that drives the model. Subtract both end margins from the width to get the span between the outer hole centers."}, {"t": "p", "x": "For equally spaced holes, **pitch** is the span divided by the number of gaps. Count one [[fewer]] gap than holes."}]});
/* cad-sketch-constraints-3 card 2: Fill */
rc98("cad-sketch-constraints-3",1,{"p": [{"t": "p", "x": "Points are **collinear** when they lie on the same straight line. Put $B$ between $A$ and $C$."}, {"t": "p", "x": "A **driving dimension** sets a size. A **driven** or **reference dimension** reads the size the sketch already has."}, {"t": "p", "x": "Here $AC$ is the whole distance. It is the [[sum]] of lengths $AB$ and $BC$."}]});
/* cam-feeds-4 card 2: fluency (long) */
rc98("cam-feeds-4",1,{"p": [{"t": "p", "x": "**Programmed chip load** $f_z$ is how far the cutter advances per tooth, in mm/tooth."}, {"t": "p", "x": "Take a round cutter with a small advance per tooth. A cut at least half a diameter wide includes the angle where the chip reaches that full thickness."}]});
/* cam-feeds-4 card 3: Fill */
rc98("cam-feeds-4",2,{"p": [{"t": "p", "x": "In a light side cut, each tooth passes through a short arc of material."}, {"t": "p", "x": "If the cut is [[narrower]] than half the diameter, that arc misses the angle where the chip would reach full programmed thickness."}, {"t": "p", "x": "The maximum thickness $h_{ex}$ is smaller than $f_z$. This is **radial chip thinning**."}]});
/* cam-feeds-speeds-2 card 3: fluency (long) */
rc98("cam-feeds-speeds-2",2,{"p": [{"t": "p", "x": "More tooth passages per minute require faster feed to preserve the same advance per tooth."}, {"t": "p", "x": "The programmed advance can stay the same while the chip gets thinner. In a shallow side cut, the tooth travels a shorter arc and can miss the point of full chip thickness."}], "g": {"at": 1, "q": "Keep the tool, rpm and feed fixed. Can a shallower cut into the side of the work make each chip thinner?", "o": [["Yes", 1, "A shallower side cut changes which part of the cutter's circular path is in the material."], ["No", 0, "Fixed feed and rpm hold the advance per tooth steady. The actual chip also depends on the engaged part of the cutter."]]}});
/* cam-feeds-speeds-3 card 2: Fill */
rc98("cam-feeds-speeds-3",1,{"p": [{"t": "p", "x": "For a round tool of diameter $D$ in mm and target edge speed $V_c$ in m/min, first find the required rpm $n_{req}$."}, {"t": "eq", "eq": "n_{req} = 1000 V_c / (πD)", "cap": "For edge speed at the tool rim"}, {"t": "p", "x": "Actual spindle speed $n$ is the [[lower]] of the requested speed $n_{req}$ and the limit $n_{max}$."}, {"t": "p", "x": "Find the required feed $v_f$ in mm/min from $n$, tooth count $z$, and target advance $f_z$ in mm/tooth."}, {"t": "eq", "eq": "v_f = f_z zn", "cap": "Use actual rpm and check this feed against the machine limit"}]});
/* cam-feeds-speeds-4 card 1: Fill */
rc98("cam-feeds-speeds-4",0,{"p": [{"t": "p", "x": "**Torque** is the twisting effort needed to turn the tool. **Power** is the energy delivered each second."}, {"t": "p", "x": "Check how much of each the spindle can deliver at the planned rpm."}, {"t": "take", "x": "A cut can need less than the spindle's rated power and still demand too much torque at [[low]] rpm."}, {"t": "p", "x": "To estimate cutting power, use **specific cutting energy** $u$, the energy needed per volume removed, in $J/mm^3$."}]});
