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
