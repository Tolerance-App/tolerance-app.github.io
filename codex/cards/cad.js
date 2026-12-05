/* ===== CAD reveal cards (staged against b158) =====
   1. All 33 cards of the 8 CAD lessons (cad-modeling-1…4, cad-sketch-constraints-1…4) as reveal cards
      (rc98, format in v98.js; style catalogue in docs/LEARNING_DESIGN.md).
      Guess on 11 cards, Fill on 10, 12 with neither.
      Seven cards have an LFIG17 figure. The figures carry the diagrams and none of those cards has an interaction. */

/* ---------- cad-modeling-1 · Sketches and constraints ---------- */
/* 0 · Terms, Guess (store a geometric relationship). A plane needs 2 coordinates; space needs 3. A tangent line meets a circle once. */
rc98("cad-modeling-1",0,{p:[
 {t:"p",x:"A **sketch** is a flat drawing you can use to make a 3D shape."},
 {t:"p",x:"A **dimension** sets a size or position. A **geometric constraint** sets how shapes relate."},
 {t:"take",x:"Use a **tangent** constraint to keep the line touching the circle at one point without crossing it."}],
 g:{at:2,q:"A line must stay in contact with a circle that can change size. What should you constrain?",o:[
  ["The line's length",0,"A line of that length could still miss the circle."],
  ["How the shapes relate",1,"A tangent relation keeps the line in contact as the size changes."],
  ["The line's angle",0,"A line at that angle could still shift away from the circle."]]}});

/* 1 · Terms, no interaction. Point 2; segment 2 + 2 = 4; circle 2 + 1 = 3; general ellipse 2 + 2 + 1 = 5. */
rc98("cad-modeling-1",1,{p:[
 {t:"p",x:"A **degree of freedom** (DOF) is one way an object can move or change shape independently of its other motions."},
 {t:"p",x:"A free point has **2** DOF, its horizontal and vertical coordinates. A free segment has **4**, since each endpoint needs both coordinates."},
 {t:"p",x:"A free circle has **3**. Its center takes two coordinates and its radius takes one."},
 {t:"p",x:"A free ellipse with unequal axes has **5**. It needs two center coordinates, its long and short radii, and an angle to say which way it points."}]});

/* 2 · Plain text, Fill "can shift". Fully defined means 0 independent freedoms remain. */
rc98("cad-modeling-1",2,{p:[
 {t:"p",x:"A sketch is **under-defined** when its rules leave some degrees of freedom."},
 {t:"p",x:"Changing a related feature [[can shift]] an under-defined sketch."},
 {t:"take",x:"An unconstrained direction gives the sketch room to move. A **fully defined** sketch has zero free motion at its current settings."}]});

/* 3 · Constraint count, no interaction. Four segments give 4·4 = 16; four joins remove 4·2 = 8; four directions remove 4; 16 − 8 − 4 = 4. */
rc98("cad-modeling-1",3,{p:[
 {t:"p",x:"Four separate segments have 16 freedoms. Joining the four corners removes 8, two at each join."},
 {t:"p",x:"Two horizontal and two vertical edges remove 4 more. Set width, height and both coordinates of one corner."}]});

/* ---------- cad-modeling-2 · Features and design intent ---------- */
/* 0 · Terms, no interaction. A flat profile gives the 2D cross-section of a 3D solid. */
rc98("cad-modeling-2",0,{p:[
 {t:"p",x:"A **feature** is a modeling operation. The **feature tree** lists the operations in the order that builds the part."},
 {t:"p",x:"A **profile** is a flat outline. An **extrude** pushes it straight out. A **revolve** spins it around a line called an axis, as when you model a shaft."},
 {t:"p",x:"A **sweep** carries a profile along a path. A **loft** blends between separate cross-sections."},
 {t:"p",x:"A **cut** removes material, a **fillet** rounds an edge, and a **pattern** repeats a feature."}]});

/* 1 · Process chain, Guess (a missing input breaks its dependent feature). */
rc98("cad-modeling-2",1,{p:[
 {t:"p",x:"A plate has a hole cut from its own sketch. A separate solid later in the tree uses a different sketch and shares no references with the plate."},
 {t:"take",x:"The hole cut loses its input. The separate solid can still rebuild because its sketch is intact."},
 {t:"chain",items:["Hole sketch","Hole cut"],hl:1},
 {t:"p",x:"That reference makes the sketch a **parent** and the cut its **child**. Changing a parent can move its children, and deleting a parent can break them."}],
 g:{at:1,q:"You delete the hole sketch. Which later feature loses an input?",o:[
  ["The separate solid only",0,"Its own sketch still exists. Being later in the tree does not make it depend on the hole sketch."],
  ["Both the cut and the solid",0,"The solid does not use the deleted sketch or the cut."],
  ["The hole cut only",1,"The cut uses the deleted sketch. The solid has its own input."]]}});

/* 2 · Compare pair, Guess (midpoint follows width). 75/2 = 37.50 mm; 90/2 = 45.00 mm; the midpoint moves 7.500 mm. */
rc98("cad-modeling-2",2,{p:[
 {t:"p",x:"**Design intent** is how a model should respond to edits. Align a hole with the **midpoint**, halfway along a 75 mm edge."},
 [{t:"vt",l:"Midpoint after widening",v:"45.0",u:"mm"},
  {t:"vt",l:"Fixed offset after widening",v:"37.5",u:"mm"}]],
 g:{at:1,q:"The edge grows to 90 mm. How far from one end is the hole center across the width?",o:[
  ["37.5 mm",0,"That keeps the old offset from the end. A midpoint follows the new width."],
  ["45.0 mm",1,"The midpoint is halfway along the new 90 mm edge."],
  ["52.5 mm",0,"That adds the full width increase to the old offset. The midpoint moves by half as much."]]}});

/* 3 · Process chain + worked step, Fill "after". Full turn = 360°; 360°/6 = 60.0°. */
rc98("cad-modeling-2",3,{p:[
 {t:"p",x:"A **chamfer** bevels a sharp edge. Put chamfers and fillets [[after]] the main shape and cuts so fewer later operations depend on their edges."},
 {t:"chain",items:["Extrude plate","Cut first hole","Pattern hole","Fillet edges"],hl:3},
 {t:"p",x:"A **bolt circle** passes through the hole centers. For six evenly spaced holes, split one full turn into six equal angles."},
 {t:"step",f:"360° / 6",v:"60°",fin:1}]});

/* ---------- cad-modeling-3 · Assemblies and mates ---------- */
/* 0 · Terms, Guess (point-to-point distance). 3 slides + 3 spins = 6; 6 − 1 = 5 for nonzero distance; fixed leaves 0. */
rc98("cad-modeling-3",0,{p:[
 {t:"p",x:"An **assembly** brings parts together. A free rigid part can slide along and spin about each of three axes, for six freedoms."},
 {t:"take",x:"Five freedoms remain. The point has two ways to move on a sphere around the anchor. The part can still turn about the point in three ways."},
 {t:"p",x:"A **mate** is a rule that relates parts, like the fixed distance here. A **fixed** part has no free motion."}],
 g:{at:1,q:"One point on the part stays a fixed, nonzero distance from a stationary anchor. How many freedoms remain?",o:[
  ["None",0,"That would fix the part in place. Its point can still move around the fixed point."],
  ["Five",1,"The sphere gives the point two freedoms, and the part keeps three rotations about its point."],
  ["Six",0,"The distance rules out movement toward or away from the fixed point."]]}});

/* 1 · Terms, no interaction. Face: 1 slide + 2 tilts removed; axis: 2 slides + 2 tilts removed; seating removes only 1 more. */
rc98("cad-modeling-3",1,{p:[
 {t:"p",x:"A **coincident** face mate keeps flat faces in the same plane. It removes motion away from the plane and two tilts."},
 {t:"p",x:"A **concentric** mate puts two axes on the same line. It removes two sideways shifts and two tilts, leaving slide and spin along the axis."}]});

/* 2 · Plain text, Fill "free". */
rc98("cad-modeling-3",2,{p:[
 {t:"p",x:"An assembly can model the motions the real parts need to make. Think of a door on a hinge."},
 {t:"p",x:"Leave the hinge's rotation [[free]] so you can drag the door through its travel."},
 {t:"take",x:"Check the opening range and the **clearance** (gap) to nearby parts. If the parts overlap anywhere, that's **interference**."}]});

/* 3 · Legend → formula → worked step, no interaction. Four-bar: 3(4 − 1) − 2·4 = 9 − 8 = 1. */
rc98("cad-modeling-3",3,{p:[
 {t:"vars",lab:"First, the symbols",vars:[["M","mobility, the number of free motions"],["n","rigid links, including the fixed ground link"],["j","number of pin or slider joints"]]},
 {t:"eq",lab:"Grübler's planar count",eq:"M = 3(n − 1) − 2j",cap:"Pin or slider joints only. Constraints are independent."},
 {t:"p",x:"Each moving link gets two slides and a turn. Each pin or slider must remove two motions the other joints allow."},
 {t:"p",x:"A four-bar has four links, including ground, and four pins."},
 {t:"step",f:"3(4 − 1) − 2·4",v:"M = 1",fin:1}]});

/* ---------- cad-modeling-4 · Robust parametric models ---------- */
/* 0 · Rule in words, no interaction. Span W − 2e with equal margins e; n ≥ 2 evenly spaced holes make n − 1 gaps. */
rc98("cad-modeling-4",0,{p:[
 {t:"p",x:"A **parameter** is a named value that drives the model. Subtract both end margins from the width to get the span between the outer hole centers."},
 {t:"p",x:"For equally spaced holes, **pitch** is the span divided by the number of gaps. Count one fewer gap than holes."}]});

/* 1 · Plain text, Guess (use a stable reference). */
rc98("cad-modeling-4",1,{p:[
 {t:"p",x:"A **reference** is geometry a feature uses to locate itself. A **fillet** rounds a sharp edge."},
 {t:"p",x:"Locate the hole from the layout sketch. A rounded edge could split or disappear when the fillet changes."},
 {t:"p",x:"If a fillet loses its edge as the model rebuilds, place it late and select edges that survive the edits you expect."},
 {t:"take",x:"Use base sketches, planes and axes when they express what needs to stay fixed through an edit."}],
 g:{at:1,q:"You need to locate a hole even when the corner rounding changes. Which geometry is the more stable reference?",o:[
  ["An edge made by the rounding",0,"Changing the fillet can replace or split that edge, leaving the hole without its reference."],
  ["The base layout sketch",1,"The layout exists before the fillet, so edits to the rounding leave the hole reference intact."]]}});

/* 2 · Terms + value row, Fill "together". Example lengths in 25 mm steps: 50, 50 + 25 = 75, 75 + 25 = 100; 3·2 = 6 variants. */
rc98("cad-modeling-4",2,{p:[
 {t:"p",x:"A **configuration** is a saved variant of one model. Each variant can use its own bracket length or hole pattern."},
 {t:"p",x:"Variants that use a shared feature update [[together]] when you edit it."},
 {t:"p",x:"For example, keep lengths of 50, 75 and 100 mm in the same model. An edit to a shared rib carries across all lengths."},
 {t:"vt",l:"3 lengths × 2 patterns",v:"6",u:"variants"}]});

/* 3 · Plain text, Fill "on the model". */
rc98("cad-modeling-4",3,{p:[
 {t:"p",x:"A **tolerance** is the allowed variation from a target. People making and checking a part need the same dimensions, tolerances and notes."},
 {t:"p",x:"With **model-based definition** (MBD), people read the controlling requirements [[on the model]]."},
 {t:"take",x:"The 3D model carries the notes and dimensions used for design, inspection and computer-aided manufacturing (CAM)."}]});

/* ---------- cad-sketch-constraints-1 · Degrees of freedom ---------- */
/* 0 · Plain text, Fill "stays put". Pinning both coordinates of a free point leaves 2 − 2 = 0. */
rc98("cad-sketch-constraints-1",0,{p:[
 {t:"p",x:"A **degree of freedom** is one way a sketch can move or change shape on its own. A circle, for example, can change size without moving its center."},
 {t:"p",x:"A **constraint** sets a relationship or dimension. It's **independent** when it removes motion the other rules allow."},
 {t:"p",x:"Pin both coordinates of a free point and it [[stays put]]."},
 {t:"take",x:"Both coordinates are fixed, so no free motion remains."}]});

/* 1 · Terms, no interaction. The figure shows x and y for the point (2 DOF) and radius for the circle (2 + 1 = 3 DOF). */
rc98("cad-sketch-constraints-1",1,{p:[
 {t:"p",x:"A point in the sketch plane has two independent coordinates. The horizontal coordinate is $x$ and the vertical coordinate is $y$."},
 {t:"p",x:"A free circle needs both coordinates for its center and one more value, its radius $r$, to set its size."}]});

/* 2 · Plain text, Guess (slide along the guide). One fixed vertical coordinate leaves 2 − 1 = 1 freedom. */
rc98("cad-sketch-constraints-1",2,{p:[
 {t:"p",x:"A **construction line** is a guide for positioning sketch geometry. A point must stay on a fixed, horizontal guide."},
 {t:"take",x:"The point can slide along the guide. The line sets its vertical coordinate, leaving its horizontal coordinate free."},
 {t:"p",x:"A constraint removes only the motion it actually prevents."}],
 g:{at:1,q:"How can the point still move?",o:[
  ["Along the guide",1,"Sliding changes only the horizontal coordinate, so the point stays on the guide."],
  ["Across the guide",0,"That would change the vertical coordinate and take the point off the guide."]]}});

/* 3 · Plain text, Fill "the same freedom". Fixing the center leaves 3 − 2 = 1; diameter = 2 radii. */
rc98("cad-sketch-constraints-1",3,{p:[
 {t:"p",x:"Pin a circle's center to the **origin**, where the sketch axes cross. This fixes both center coordinates."},
 {t:"p",x:"Size can still change. The radius and diameter describe [[the same freedom]]."},
 {t:"take",x:"The **diameter** is twice the radius. Set either one to remove the last freedom."}]});

/* ---------- cad-sketch-constraints-2 · Symmetry and geometric relations ---------- */
/* 0 · Terms, Fill "stay equal". */
rc98("cad-sketch-constraints-2",0,{p:[
 {t:"p",x:"A **geometric relation** links shapes as a sketch changes. With **symmetry**, each point has a mirror position across a line."},
 {t:"p",x:"Two circles can use separate radius dimensions. Edit one and their sizes can differ."},
 {t:"p",x:"Give the circles a shared radius dimension and their sizes [[stay equal]] as it changes."},
 {t:"take",x:"Use an **equal-radius** relation and set just one radius. The same size then drives both circles."}]});

/* 1 · Legend → formula, Guess (both move outward). Symmetric pairs sit half their separation from the centerline. */
rc98("cad-sketch-constraints-2",1,{p:[
 {t:"p",x:"Measure position $x$ rightward from the plate centerline. $W$ is the plate width and $p$ is the spacing between two mirrored hole centers."},
 {t:"take",x:"Both centers move away from the centerline. Each takes half the change in spacing."},
 {t:"eq",lab:"Left and right positions",eq:"x_L = −p/2,  x_R = p/2",cap:"Fixed centerline at x = 0. Hole centers lie inside the plate."},
 {t:"p",x:"The plate edges stay at $−W/2$ and $W/2$ as long as the width stays fixed."}],
 g:{at:1,q:"Increase the hole spacing but keep the plate width fixed. How do the centers move?",o:[
  ["Both toward the centerline",0,"That would make the distance between them smaller."],
  ["Both away from the centerline",1,"The centerline stays halfway between them while their separation grows."],
  ["Both in the same direction",0,"That would shift the pair sideways and move its midpoint off the centerline."]]}});

/* 2 · Rule in words, no interaction. The figure shows W = e + p + e, so e = (W − p)/2; material to edge = e − r. */
rc98("cad-sketch-constraints-2",2,{p:[
 {t:"p",x:"Each margin $e$ runs from a hole center to its side edge. Hold both margins fixed and subtract them from the new width to get the new spacing."},
 {t:"p",x:"For a hole of radius $r$ inside the plate, the gap from its rim to that side edge is $e − r$."}]});

/* 3 · Worked example, no interaction. 60/2 = 30.0 mm; (100 − 60)/2 = 20.0 mm; 20 − 5 = 15.0 mm. */
rc98("cad-sketch-constraints-2",3,{p:[
 {t:"giv",lab:"Centered plate · symmetric holes",rows:[["W","100","mm"],["p","60","mm"],["r","5","mm"]]},
 {t:"step",f:"x_L, x_R: ±p/2",v:"±30.0",u:"mm"},
 {t:"step",f:"e = (W − p)/2",v:"20.0",u:"mm"},
 {t:"step",f:"Rim to side: e − r",v:"15.0",u:"mm",fin:1}]});

/* ---------- cad-sketch-constraints-3 · Redundant and conflicting constraints ---------- */
/* 0 · Terms, Guess (the extra angle is redundant). Perpendicular axes meet at 90°; doubling x + y = 10 gives 2x + 2y = 20. */
rc98("cad-sketch-constraints-3",0,{p:[
 {t:"p",x:"A **redundant** constraint repeats a rule the sketch already follows. A **conflicting** constraint demands a shape that the other rules don't allow."},
 {t:"take",x:"The right-angle rule is redundant. A horizontal edge and a vertical edge already meet at a right angle."},
 {t:"p",x:"For a point with coordinates $x$ and $y$, $2x + 2y = 20$ doubles both sides of $x + y = 10$. Both rules leave the same line of possible positions."}],
 g:{at:1,q:"One edge is horizontal and its neighbor is vertical. What would adding a 90° angle dimension between them do?",o:[
  ["Adds an independent requirement",0,"The two directions already set the angle. This rule fixes no new motion."],
  ["Repeats an existing requirement",1,"Horizontal and vertical directions already meet at 90°."],
  ["Conflicts with an existing requirement",0,"The directions and the right angle can both hold. A different angle would conflict."]]}});

/* 1 · Rule in words, no interaction. With B between A and C, AC = AB + BC; the figure uses 30 + 20 = 50 mm. */
rc98("cad-sketch-constraints-3",1,{p:[
 {t:"p",x:"Points are **collinear** when they lie on the same straight line. Put $B$ between $A$ and $C$."},
 {t:"p",x:"A **driving dimension** sets a size. A **driven** or **reference dimension** reads the size the sketch already has."},
 {t:"p",x:"Here $AC$ is the whole distance. It is the sum of lengths $AB$ and $BC$."}]});

/* 2 · Terms, Fill "follows". */
rc98("cad-sketch-constraints-3",2,{p:[
 {t:"p",x:"The **sketch solver** is the part of CAD that applies the sketch's rules. A driving dimension is one of those rules."},
 {t:"p",x:"When you edit the sketch, a **reference dimension** [[follows]] the new geometry."},
 {t:"take",x:"It works like a ruler. Measure the updated sketch without adding a constraint."}]});

/* 3 · Worked example, Guess (58 mm conflicts). 32 + 24 = 56.0 mm; 58 − 56 = 2.00 mm. */
rc98("cad-sketch-constraints-3",3,{p:[
 {t:"giv",lab:"A, B and C in order on a line",rows:[["AB","32","mm"],["BC","24","mm"]]},
 [{t:"step",f:"AC = AB + BC",v:"56.0",u:"mm",fin:1},
  {t:"p",x:"Driving $AC$ to 58 mm conflicts with the two lengths. A 56 mm rule would repeat information."}]],
 g:{at:1,q:"A third driving dimension requires AC = 58 mm. What effect does it have?",o:[
  ["Adds an independent rule",0,"The two existing lengths already set AC, so there is no length left to choose."],
  ["Repeats an existing rule",0,"The requested length is 2 mm higher than the value the sketch already satisfies."],
  ["Conflicts with a rule",1,"The distances add up to 56 mm. They cannot also total 58 mm."]]}});

/* ---------- cad-sketch-constraints-4 · Branches and near-degenerate geometry ---------- */
/* 0 · Terms, Guess (two mirror positions). Two equal-radius circles meeting off the anchor line meet at two points. */
rc98("cad-sketch-constraints-4",0,{p:[
 {t:"p",x:"A point is the same fixed distance from two distinct anchors. One valid position sits above the line through the anchors."},
 {t:"take",x:"Reflect the point below the line. Both positions satisfy the same distances."},
 {t:"p",x:"A **fully constrained** sketch has no free motion at its solved position. It can still have separate solutions, called **branches**."}],
 g:{at:1,q:"If only those two distances are specified, how many positions satisfy both?",o:[
  ["Only one",0,"Distances to the anchors do not tell you which side of the line to use."],
  ["Two",1,"Mirroring preserves both distances. Each side has one valid point."],
  ["Infinitely many",0,"One distance alone would leave a circle of choices. The second limits the point to the circles' intersections."]]}});

/* 1 · Legend → formula, no interaction. Pythagoras on either half gives h² + (b/2)² = L². */
rc98("cad-sketch-constraints-4",1,{p:[
 {t:"p",x:"An **isosceles triangle** has two sides of length $L$ and base length $b$. Height $h$ locates the **apex**, the corner opposite the base."},
 {t:"eq",eq:"h = ±√{L^2 − (b/2)^2}",cap:"Horizontal base, fixed midpoint, 0 < b < 2L."}]});

/* 2 · Rule in words, Guess (no solution beyond the flat limit). At b = 2L, b/2 = L and h = 0; b/2 > L makes h² negative. */
rc98("cad-sketch-constraints-4",2,{p:[
 {t:"p",x:"At $b = 2L$, the equal sides lie flat along the base. The two solutions meet at zero height. This is the **degenerate** case."},
 {t:"take",x:"Beyond that limit there is no solution. The equal sides cannot reach across a base longer than their combined length."}],
 g:{at:1,q:"Keep the side lengths fixed and push the base beyond the flat case. How many solutions remain?",o:[
  ["None",1,"The base exceeds the sum of the other two sides."],
  ["One",0,"The merged, flat shape exists only at the limit."],
  ["Two",0,"The mirror pair needs each equal side to reach at least halfway across the base."]]}});

/* 3 · Rule in words → formula, Fill "moves down". At fixed L, h² = L² − b²/4 gives 2h dh/db = −b/2. */
rc98("cad-sketch-constraints-4",3,{p:[
 {t:"p",x:"Keep $L$ fixed and use the upper solution, where $h$ is positive. The slope $dh/db$ gives the change in height per unit of a small change in base length."},
 {t:"p",x:"Widen the base and the apex [[moves down]]."},
 {t:"eq",lab:"Slope on the upper branch",eq:"dh/db = −b/(4h)",cap:"Fixed side length L and 0 < b < 2L"},
 {t:"p",x:"The minus sign shows the drop. The **sensitivity** $|dh/db|$ grows as $h$ nears zero, so a small width edit causes a larger height change."}]});

/* 4 · Worked example, no interaction. 60/2 = 30.0 mm; h = ±√(50² − 30²) = ±√1600 = ±40.0 mm. */
rc98("cad-sketch-constraints-4",4,{p:[
 {t:"giv",lab:"Isosceles triangle · horizontal base",rows:[["L","50","mm"],["b","60","mm"]]},
 {t:"step",f:"b/2",v:"30.0",u:"mm"},
 {t:"step",f:"h = ±√{50^2 − 30^2}",v:"±40.0",u:"mm",fin:1},
 {t:"take",x:"Both heights fit the lengths. To keep the apex above the base through edits, add a rule that selects that side."}]});
