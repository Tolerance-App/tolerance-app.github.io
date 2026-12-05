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
