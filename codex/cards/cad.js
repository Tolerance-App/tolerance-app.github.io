/* ===== CAD reveal cards (staged against b158) =====
   1. All 33 cards of the 8 CAD lessons (cad-modeling-1…4, cad-sketch-constraints-1…4) as reveal cards
      (rc98, format in v98.js; style catalogue in docs/LEARNING_DESIGN.md).
      Guess on 11 cards, Fill on 10, 12 with neither.
      Seven cards have an LFIG17 figure. The figures carry the diagrams and none of those cards has an interaction. */

/* ---------- cad-modeling-1 · Sketches and constraints ---------- */
/* 0 · Terms, Guess (store a geometric relationship). A plane needs 2 coordinates; space needs 3. */
rc98("cad-modeling-1",0,{p:[
 {t:"p",x:"A **sketch** is a 2D outline that a modeling operation can turn into 3D geometry."},
 {t:"p",x:"A **dimension** sets a size or position with a number. A **geometric constraint** sets a rule for how shapes fit together."},
 {t:"take",x:"Use a **tangent** constraint to keep the line touching the circle without crossing it. Dragging the line into place only sets its starting position."}],
 g:{at:2,q:"A line must stay touching a circle as the circle changes size. Which rule should the sketch store?",o:[
  ["How long the line is",0,"Line length does not control where the line sits relative to the circle."],
  ["How the line touches the circle",1,"Tangency preserves contact even when you change the circle's radius."],
  ["How large the circle is",0,"A dimension could set the size, but by itself it would not keep the line in contact."]]}});

/* 1 · Terms, no interaction. Point 2; segment 2 + 2 = 4; circle 2 + 1 = 3; general ellipse 2 + 2 + 1 = 5. */
rc98("cad-modeling-1",1,{p:[
 {t:"p",x:"A **degree of freedom** (DOF) is one way an object can move or change shape independently of its other motions."},
 {t:"p",x:"A free point has **2** DOF, its horizontal and vertical coordinates. A free segment has **4**, since each endpoint needs both coordinates."},
 {t:"p",x:"A free circle has **3**. Its center takes two coordinates and its radius takes one."},
 {t:"p",x:"A free ellipse with unequal axes has **5**. It needs a center, two half-axis lengths (from center to rim), and an angle to set its orientation."}]});

/* 2 · Plain text, Fill "can shift". Fully defined means 0 independent freedoms remain. */
rc98("cad-modeling-1",2,{p:[
 {t:"p",x:"A sketch is **under-defined** when its rules leave some degrees of freedom."},
 {t:"p",x:"An under-defined sketch [[can shift]] when you edit something else."},
 {t:"take",x:"A **fully defined** sketch has zero free motion. Its geometry stays put for the current dimensions and constraints."}]});

/* 3 · Constraint count, no interaction. Four segments give 4·4 = 16; four joins remove 4·2 = 8; four directions remove 4; 16 − 8 − 4 = 4. */
rc98("cad-modeling-1",3,{p:[
 {t:"p",x:"Start with 16 freedoms from four separate line segments. Joining the corners removes 8 because each join makes two endpoint coordinates agree."},
 {t:"p",x:"Making each edge horizontal or vertical removes 4 more. Use width and height for size, then locate one corner to fix the rectangle."}]});

/* ---------- cad-modeling-2 · Features and design intent ---------- */
/* 0 · Terms, no interaction. A flat profile gives the 2D cross-section of a 3D solid. */
rc98("cad-modeling-2",0,{p:[
 {t:"p",x:"A **feature** is a modeling operation. The **feature tree** lists the operations in the order that builds the part."},
 {t:"p",x:"An **extrude** pushes a flat profile straight out to form a solid. A **revolve** spins a profile around an axis, as when you model a shaft."},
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

/* 2 · Compare pair, Guess (midpoint follows width). 75/2 = 37.50 mm; 90/2 = 45.00 mm. */
rc98("cad-modeling-2",2,{p:[
 {t:"p",x:"**Design intent** is how the model should behave when dimensions change. A hole centered on a 75 mm edge starts 37.5 mm from either end."},
 {t:"take",x:"Use a **midpoint** relation. The midpoint is halfway between the endpoints, wherever they move."},
 [{t:"vt",l:"Midpoint after widening",v:"45.0",u:"mm"},
  {t:"vt",l:"Fixed offset after widening",v:"37.5",u:"mm"}]],
 g:{at:1,q:"The edge grows to 90 mm. Which rule keeps the hole centered?",o:[
  ["Offset 37.5 mm from an end",0,"The old offset is still measured from one end. Half the new width is 45 mm."],
  ["Follow the edge midpoint",1,"The midpoint follows both endpoints and moves to half of 90 mm."]]}});

/* 3 · Process chain + worked step, Fill "after". Full turn = 360°; 360°/6 = 60.0°. */
rc98("cad-modeling-2",3,{p:[
 {t:"p",x:"A **chamfer** bevels a sharp edge. Put chamfers and fillets [[after]] the main shape and cuts so fewer later operations depend on their edges."},
 {t:"chain",items:["Extrude plate","Cut first hole","Pattern hole","Fillet edges"],hl:3},
 {t:"p",x:"For equally spaced holes on a bolt circle, divide one full turn by the hole count to get the angle between neighbors."},
 {t:"step",f:"360° / 6",v:"60°",fin:1}]});

/* ---------- cad-modeling-3 · Assemblies and mates ---------- */
/* 0 · Terms, Guess (point-to-point distance). 3 slides + 3 spins = 6; 6 − 1 = 5 for nonzero distance; fixed leaves 0. */
rc98("cad-modeling-3",0,{p:[
 {t:"p",x:"An **assembly** puts parts together. A free rigid part has six motions: slide along each of three axes and spin about each axis."},
 {t:"p",x:"A **mate** is a rule that relates two parts. A fixed part has no free motion."},
 {t:"take",x:"Five freedoms remain. The moving point can travel on a sphere, and the part can still turn about that point."}],
 g:{at:2,q:"One point on the free part must stay a given nonzero distance from a fixed point. How many freedoms are left?",o:[
  ["None",0,"That would fix the part in place. Its point can still move around the fixed point."],
  ["Five",1,"The sphere gives the point two freedoms, and the part keeps three rotations about its point."],
  ["Six",0,"The distance rules out movement toward or away from the fixed point."]]}});

/* 1 · Terms, no interaction. Face: 1 slide + 2 tilts removed; axis: 2 slides + 2 tilts removed; seating removes only 1 more. */
rc98("cad-modeling-3",1,{p:[
 {t:"p",x:"A **coincident** face mate keeps planar faces in the same plane. It removes three freedoms: motion away from the plane and two tilts."},
 {t:"p",x:"A **concentric** mate puts two axes on the same line. It removes four freedoms: two sideways shifts and two tilts."}]});

/* 2 · Plain text, Fill "free". */
rc98("cad-modeling-3",2,{p:[
 {t:"p",x:"An assembly can model the motions the real parts need to make. Think of a door on a hinge."},
 {t:"p",x:"Leave the hinge's rotation [[free]] so you can drag the door through its travel."},
 {t:"take",x:"Check the opening range and the **clearance** (gap) to nearby parts. If the parts overlap anywhere, that's **interference**."}]});

/* 3 · Legend → formula → worked step, no interaction. Four-bar: 3(4 − 1) − 2·4 = 9 − 8 = 1. */
rc98("cad-modeling-3",3,{p:[
 {t:"vars",lab:"First, the symbols",vars:[["M","mobility, the number of free motions"],["n","links (rigid members), including the fixed ground link"],["j","pin joints that turn or slider joints that slide"]]},
 {t:"eq",lab:"Planar mobility",eq:"M = 3(n − 1) − 2j",cap:"Grübler's count with independent joint constraints"},
 {t:"p",x:"Each moving link gets two slides and a turn. Each pin or slider takes away two motions."},
 {t:"step",f:"3(4 − 1) − 2·4",v:"M = 1",fin:1},
 {t:"rel",x:"A four-bar needs one input at regular positions."}]});

/* ---------- cad-modeling-4 · Robust parametric models ---------- */
/* 0 · Rule in words, no interaction. Span subtracts two e margins; n holes make n − 1 gaps, so pitch = (W − 2e)/(n − 1). */
rc98("cad-modeling-4",0,{p:[
 {t:"p",x:"A **parameter** is a named value that drives the model. Link hole locations to plate width and the distance from each end to the nearest hole center."},
 {t:"p",x:"Subtract both end distances from the width to get the span between outer hole centers. **Pitch** is that span divided by the number of equal gaps."}]});

/* 1 · Plain text, Guess (use a stable reference). */
rc98("cad-modeling-4",1,{p:[
 {t:"p",x:"A **reference** is the piece of geometry a feature uses to locate itself. A rounded edge can disappear or be split when earlier geometry changes."},
 {t:"p",x:"Locate the hole from the original layout sketch. For a fillet that fails during rebuild, put it late and select edges that survive the edits you expect."},
 {t:"take",x:"Use base sketches, planes and axes when they express what needs to stay fixed through an edit."}],
 g:{at:1,q:"You need to locate a hole even when the corner rounding changes. Which geometry is the more stable reference?",o:[
  ["An edge made by the rounding",0,"Changing the fillet can replace or split that edge, leaving the hole without its reference."],
  ["The base layout sketch",1,"The layout exists before the fillet, so edits to the rounding leave the hole reference intact."]]}});

/* 2 · Terms + value row, Fill "together". Example lengths in 25 mm steps: 50, 50 + 25 = 75, 75 + 25 = 100; 3·2 = 6 variants. */
rc98("cad-modeling-4",2,{p:[
 {t:"p",x:"A **configuration** is a saved variant of one model. Each variant can use its own bracket length or hole pattern."},
 {t:"p",x:"The variants update [[together]] when you edit shared geometry."},
 {t:"p",x:"For example, keep lengths of 50, 75 and 100 mm in the same model. An edit to a shared rib carries across all lengths."},
 {t:"vt",l:"Each of 3 lengths with 2 patterns",v:"6",u:"variants"}]});

/* 3 · Plain text, Fill "on the model". */
rc98("cad-modeling-4",3,{p:[
 {t:"p",x:"A **tolerance** is the allowed variation from a target. People making and checking a part need the same dimensions, tolerances and notes."},
 {t:"p",x:"With **model-based definition** (MBD), the authoritative requirements live [[on the model]]."},
 {t:"take",x:"The annotated 3D model gives the designer, inspector and CAM (software for planning machining) a common source."}]});

/* ---------- cad-sketch-constraints-1 · Degrees of freedom ---------- */
/* 0 · Plain text, Fill "drops". Pinning both coordinates of a free point leaves 2 − 2 = 0. */
rc98("cad-sketch-constraints-1",0,{p:[
 {t:"p",x:"A **degree of freedom** is one way a sketch can move or change shape on its own. A circle, for example, can change size without moving its center."},
 {t:"p",x:"A **constraint** says what must stay true, through a geometric relationship or a dimension. The freedom count [[drops]] each time a new rule rules out a free motion."},
 {t:"take",x:"Fix both coordinates of a free point and it has no motion left."}]});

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

/* 3 · Plain text, Fill "can still change". Center fixed at the origin removes 2 of 3 freedoms; diameter is twice the radius. */
rc98("cad-sketch-constraints-1",3,{p:[
 {t:"p",x:"Pin a circle's center to the **origin**, where the sketch axes cross. This fixes both center coordinates."},
 {t:"p",x:"The size [[can still change]]."},
 {t:"take",x:"Set either radius or diameter to remove that last freedom. Diameter is twice the radius, so both dimensions describe the same size."}]});

/* ---------- cad-sketch-constraints-2 · Symmetry and geometric relations ---------- */
/* 0 · Terms, Fill "stay equal". */
rc98("cad-sketch-constraints-2",0,{p:[
 {t:"p",x:"A **geometric relation** links features as the sketch changes. **Symmetry** keeps positions mirrored, at matching distances on either side of a line."},
 {t:"p",x:"An **equal-radius** relation makes the two radii [[stay equal]] when you edit the size."},
 {t:"p",x:"Two separate radius dimensions can start with matching values. Edit only one and the circles can become different sizes."}]});

/* 1 · Legend → formula, Guess (both move outward). Symmetric pairs sit half their separation from the centerline. */
rc98("cad-sketch-constraints-2",1,{p:[
 {t:"p",x:"Measure horizontal position $x$ from the centerline of a plate of width $W$, positive to the right. Two hole centers mirror each other with spacing $p$."},
 {t:"take",x:"Both centers move away from the centerline. Each takes half the change in spacing."},
 {t:"eq",lab:"Left and right hole centers",eq:"x_L = −p/2,  x_R = p/2",cap:"Hole centers symmetric about x = 0"},
 {t:"p",x:"The plate edges stay at $−W/2$ and $W/2$ as long as the width stays fixed."}],
 g:{at:1,q:"Increase the hole spacing but keep the plate width fixed. How do the centers move?",o:[
  ["Both toward the centerline",0,"That would make the distance between them smaller."],
  ["Both away from the centerline",1,"The centerline stays halfway between them while their separation grows."],
  ["Both in the same direction",0,"That would shift the pair sideways and move its midpoint off the centerline."]]}});

/* 2 · Rule in words, no interaction. The figure shows W = e + p + e, so e = (W − p)/2; material to edge = e − r. */
rc98("cad-sketch-constraints-2",2,{p:[
 {t:"p",x:"The center spacing uses part of the width. Symmetry splits the unused width equally into the two center-to-edge distances, labeled $e$."},
 {t:"p",x:"To keep $e$ fixed as the plate widens, subtract both margins from the new width to get the new spacing."},
 {t:"p",x:"For the material left beyond either hole, subtract the hole radius $r$ from $e$."}]});

/* 3 · Worked example, no interaction. 60/2 = 30.0 mm; (100 − 60)/2 = 20.0 mm; 20 − 5 = 15.0 mm. */
rc98("cad-sketch-constraints-2",3,{p:[
 {t:"giv",lab:"Centered plate · symmetric holes",rows:[["W","100","mm"],["p","60","mm"],["r","5","mm"]]},
 {t:"step",f:"Hole centers: ±p/2",v:"±30.0",u:"mm"},
 {t:"step",f:"e = (W − p)/2",v:"20.0",u:"mm"},
 {t:"step",f:"Material left: e − r",v:"15.0",u:"mm",fin:1}]});

/* ---------- cad-sketch-constraints-3 · Redundant and conflicting constraints ---------- */
/* 0 · Terms, Guess (the extra angle is redundant). Perpendicular axes meet at 90°; doubling x + y = 10 gives 2x + 2y = 20. */
rc98("cad-sketch-constraints-3",0,{p:[
 {t:"p",x:"A **redundant** constraint repeats a rule the sketch already follows. A **conflicting** constraint demands a shape that the other rules don't allow."},
 {t:"take",x:"The right-angle rule is redundant. A horizontal edge and a vertical edge already meet at a right angle."},
 {t:"p",x:"For a point with coordinates $x$ and $y$, $2x + 2y = 20$ doubles both sides of $x + y = 10$. Both rules leave the same line of possible positions."}],
 g:{at:1,q:"You add a 90° angle between two joined edges already constrained horizontal and vertical. What does the new rule do?",o:[
  ["Adds an independent requirement",0,"The two directions already set the angle. This rule fixes no new motion."],
  ["Repeats an existing requirement",1,"Horizontal and vertical directions already meet at 90°."],
  ["Conflicts with an existing requirement",0,"The directions and the right angle can both hold. A different angle would conflict."]]}});

/* 1 · Rule in words, no interaction. With B between A and C, AC = AB + BC; the figure uses 30 + 20 = 50 mm. */
rc98("cad-sketch-constraints-3",1,{p:[
 {t:"p",x:"Points are **collinear** when they lie on the same straight line. Put $B$ between $A$ and $C$."},
 {t:"p",x:"The whole distance is the sum of the two segments. A change to either segment changes the whole by the same amount when the other stays fixed."}]});

/* 2 · Terms, Fill "reports". */
rc98("cad-sketch-constraints-3",2,{p:[
 {t:"p",x:"A **driving dimension** tells the sketch solver (the part of CAD that applies the rules) what size the geometry must have."},
 {t:"p",x:"A **reference dimension**, also called **driven** in SolidWorks, [[reports]] a size the geometry already has."},
 {t:"take",x:"Use a reference dimension to read a length. When you edit the geometry, its displayed value follows the edit without adding a constraint."}]});

/* 3 · Worked example, Guess (55 mm conflicts). 30 + 20 = 50.0 mm; 55 − 50 = 5.00 mm. */
rc98("cad-sketch-constraints-3",3,{p:[
 {t:"giv",lab:"A, B and C on a line · B in between",rows:[["AB","30","mm"],["BC","20","mm"]]},
 {t:"p",x:"Driving $AC$ to 55 mm conflicts with the two lengths. Setting it to 50 mm would repeat information."},
 {t:"step",f:"AC = AB + BC",v:"50.0",u:"mm",fin:1}],
 g:{at:1,q:"A third driving dimension demands AC = 55 mm. How does it affect the sketch?",o:[
  ["Adds a free choice of length",0,"The two existing lengths already set AC at 50 mm."],
  ["Repeats a requirement",0,"The request is 5 mm above the 50 mm already required by the segment lengths."],
  ["Conflicts with a requirement",1,"The distances must sum to 50 mm. They cannot satisfy 55 mm at the same time."]]}});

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
 {t:"p",x:"An **isosceles triangle** has two equal sides of length $L$. Center its horizontal base of length $b$ at the origin."},
 {t:"p",x:"The signed height $h$ locates the **apex**, the corner opposite the base."},
 {t:"eq",eq:"h = ±√{L^2 − (b/2)^2}",cap:"Use Pythagoras on either half of a valid triangle."}]});

/* 2 · Rule in words, Guess (no solution beyond the flat limit). At b = 2L, b/2 = L and h = 0; b/2 > L makes h² negative. */
rc98("cad-sketch-constraints-4",2,{p:[
 {t:"p",x:"At $b = 2L$, the equal sides lie flat along the base and the upper and lower solutions meet at zero height."},
 {t:"take",x:"Beyond that limit there is no solution. The equal sides cannot reach across a base longer than their combined length."}],
 g:{at:1,q:"Keep the side lengths fixed and push the base beyond the flat case. How many solutions remain?",o:[
  ["None",1,"The base exceeds the sum of the other two sides."],
  ["One",0,"The merged, flat shape exists only at the limit."],
  ["Two",0,"The mirror pair needs each equal side to reach at least halfway across the base."]]}});

/* 3 · Rule in words → formula, Fill "more sensitive". Differentiate h² = L² − b²/4 at fixed L: 2h dh/db = −b/2. */
rc98("cad-sketch-constraints-4",3,{p:[
 {t:"p",x:"Keep $L$ fixed and use the upper solution, where $h$ is positive. The slope $dh/db$ gives the change in height per unit of a small change in base length."},
 {t:"p",x:"As the triangle flattens, the height gets [[more sensitive]] to a small edit to the base."},
 {t:"eq",lab:"Slope on the upper branch",eq:"dh/db = −b/(4h)",cap:"Fixed side length L and 0 < b < 2L"},
 {t:"p",x:"The minus sign means widening the base lowers the apex. As $h$ shrinks toward zero, the same small widening causes a larger drop in height."}]});

/* 4 · Worked example, no interaction. 60/2 = 30.0 mm; √(50² − 30²) = √1600 = 40.0 mm. */
rc98("cad-sketch-constraints-4",4,{p:[
 {t:"giv",lab:"Isosceles triangle · horizontal base",rows:[["L","50","mm"],["b","60","mm"]]},
 {t:"step",f:"b/2",v:"30.0",u:"mm"},
 {t:"step",f:"h = ±√{50^2 − 30^2}",v:"±40.0",u:"mm",fin:1},
 {t:"take",x:"Both heights fit the lengths. To keep the apex above the base through edits, add a rule that selects that side."}]});
