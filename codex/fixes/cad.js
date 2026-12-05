/* CAD review: question fixes apply in place through the existing guarded qfix layer. */

/* cad-modeling-1#1 · ask for the independent freedoms of a nondegenerate rectangle */
qfix("cad-modeling-1",1,/^A rectangle has joined corners/,q=>{
  q.q="Four segments form a rectangle with joined corners and horizontal and vertical sides. How many independent settings are still needed to fix its size and position?";
  q.why="The joins and directions leave width, height and the two coordinates of one corner. The count is 16 − 8 − 4 = 4.";
});

/* cad-modeling-1#2 · zero free motion applies at the current settings */
qfix("cad-modeling-1",2,/^What does a fully defined sketch guarantee/,q=>{
  q.q="What can you conclude when CAD marks a sketch as fully defined?";
  q.ans="Its geometry has zero free motion at the current settings";
  q.why="Its dimensions and constraints remove the remaining motion. Meshing and extrusion also depend on the shape and the operation, and a fixed construction line can still be part of the sketch.";
});

/* cad-modeling-1#4 · the five-DOF ellipse must have unequal axes */
qfix("cad-modeling-1",4,/^Rank these sketch entities/,q=>{
  q.items[0]="Ellipse with unequal axes";
  q.why="The ellipse has 5 freedoms: two center coordinates, two axis lengths and an angle. The segment has 4 from its endpoints, the circle 3 from its center and radius, and the point 2 from its coordinates.";
});

/* cad-modeling-2#0 · clarify centering across the width and distinguish the alternatives */
qfix("cad-modeling-2",0,/^A bracket’s hole must stay centered/,q=>{
  q.ans="Align the hole center with the midpoint of the width";
  q.why="The midpoint follows both ends as the width changes. A fixed offset of 25 mm from either edge only centers the hole at 50 mm wide. Placing it by eye and fixing it keeps a position without following the width.";
});

/* cad-modeling-2#1 · explain why references account for the rebuild failure */
qfix("cad-modeling-2",1,/^You delete an early sketch/,q=>{
  q.why="Deleting the sketch removes geometry those features use. The feature tree rebuilds by feature order and dependencies. Changing the material or saving the file cannot restore the missing input.";
});

/* cad-modeling-2#2 · an axially extruded circular profile could also make a shaft */
qfix("cad-modeling-2",2,/^Which feature makes a shaft/,q=>{
  q.q="A sketch shows the side outline of a stepped round shaft, from its centerline to its outside surface. Which feature makes the solid from that profile and centerline?";
  q.why="A revolve turns the side profile around the centerline. Extruding pushes the same profile in a straight line, sweeping follows a path, and lofting needs separate cross-sections.";
});

/* cad-modeling-2#4 · the finishing requirement fixes the fillet's place in the order */
qfix("cad-modeling-2",4,/^Order these features for a robust model/,q=>{
  q.q="You are modeling a mounting plate. Treat the outer rounding as a finishing operation on the completed, drilled plate. In what order should the features rebuild?";
  q.why="The plate must exist before you cut material from it, and the first hole must exist before you repeat it. The finishing operation goes after the hole pattern.";
});

/* cad-modeling-3#0 · count relative motion, with the concentric mate's rotation unlocked */
qfix("cad-modeling-3",0,/^A part is mated concentric to a shaft/,q=>{
  q.q="A part has a concentric mate to a shaft, with rotation unlocked and no other mates. How many degrees of freedom remain relative to the shaft?";
  q.why="The part can slide along the shaft axis and rotate about it. The mate removes two sideways shifts and two tilts, leaving 6 − 4 = 2.";
});

/* cad-modeling-3#1 · the mobility count needs independent joint constraints */
qfix("cad-modeling-3",1,/^A planar linkage has 5 links/,q=>{
  q.q="A planar linkage has 5 links, including ground, and 5 pin joints whose constraints are independent. What is its mobility M?";
  q.why="The four moving links contribute 3 motions each and each pin removes 2. M = 3(5 − 1) − 2 × 5 = 2.";
});

/* cad-modeling-3#2 · the mating faces are perpendicular to the shaft axis */
qfix("cad-modeling-3",2,/^A shaft sits in a bore/,q=>{
  q.q="A shaft has an unlocked concentric mate to a fixed housing bore. Its shoulder is face-mated to the housing on a plane perpendicular to the shaft axis. What can the shaft still do?";
  q.why="The shoulder mate stops sliding along the axis. The concentric mate already stops tilting, and neither mate fixes the shaft's angle about its axis.";
});

/* cad-modeling-3#3 · tie each alternative to what a mate actually controls */
qfix("cad-modeling-3",3,/^Why leave a hinge’s rotation unconstrained/,q=>{
  q.why="Leaving the hinge free to swing lets you check its range and clearance. CAD can lock its rotation, but doing so would hide that motion. File size and drawing views do not determine the mate.";
});

/* cad-modeling-3#4 · specify fixed counterparts and a nonzero point distance */
qfix("cad-modeling-3",4,/^A free part has 6 DOF/,q=>{
  q.q="Apply each mate separately between a free part and fixed geometry. Leave rotation unlocked for the concentric mate. Rank the mates by how much freedom the part keeps, most first.";
  q.items[0]="Nonzero distance between two points";
  q.why="The point distance allows two motions on a sphere and three rotations. The coincident faces allow two slides and a spin. The concentric axes allow an axial slide and spin. A fixed part has no free motion.";
});

/* cad-modeling-4#0 · ask for a two-hole center distance and define the edge measurements */
qfix("cad-modeling-4",0,/^Plate width W = 120 mm/,q=>{
  q.q="A plate is 120 mm wide. Along that width there are two holes, each with its center 15 mm from its own end. How far apart are the hole centers, in mm?";
  q.why="Subtract the two center-to-end distances from the width. The centers are 120 − 2 × 15 = 90.0 mm apart.";
});

/* cad-modeling-4#1 · a failed fillet can have many causes; identify the lost-reference case */
qfix("cad-modeling-4",1,/^A fillet fails every time/,q=>{
  q.q="Editing a plate's base feature deletes an edge used by its fillet. The revised plate still has edges where the rounding belongs. What change best helps the fillet survive future edits?";
  q.why="Place the fillet late and use edges that survive the expected edits. Suppressing it hides the error, converting the model drops its editable feature history, and changing the radius cannot restore a missing edge.";
});

/* cad-modeling-4#2 · shared features carry changes across variants */
qfix("cad-modeling-4",2,/^Why use configurations instead of copied files/,q=>{
  q.why="Each configuration can use the same feature, so a shared change carries across the sizes. Copies can still have materials and appear in drawings and assemblies, but a change to one copy leaves the others alone. Part weight follows the geometry and material.";
});

/* cad-modeling-4#3 · model authority is the defining change */
qfix("cad-modeling-4",3,/^What does model-based definition mainly change/,q=>{
  q.ans="The annotated 3D model is the authority for part requirements";
  q.why="Manufacturing and inspection get their dimensions, tolerances and notes from the model. Sketches and mates still build geometry, and simulation checks behavior without setting the part requirements.";
});

/* cad-sketch-constraints-1#0 · fix the guide in space so it cannot carry the point */
qfix("cad-sketch-constraints-1",0,/^A sketch point is constrained to a horizontal construction line/,q=>{
  q.q="A sketch point must stay on a fixed horizontal construction line and has no other constraints. What motion remains?";
  q.why="The line sets the vertical coordinate, so the point can only move horizontally along it. The guide is fixed, and a point has no diameter to change.";
});

/* cad-sketch-constraints-1#2 · explain why all size-only options leave the center free */
qfix("cad-sketch-constraints-1",2,/^Which information fully defines an otherwise free circle/,q=>{
  q.why="A circle needs both center coordinates and one size. Radius and circumference give the same size information, as do area and diameter. A horizontal coordinate alone leaves the center's vertical position and the size free.";
});

/* cad-sketch-constraints-2#0–2 · distinguish the width-side edges from other plate boundaries */
qfix("cad-sketch-constraints-2",0,/^A centered plate has width W = 120 mm/,q=>{
  q.q="A plate is 120 mm wide. Two hole centers sit 80 mm apart, mirrored across the centerline along the width. How far is each center from the side edge on its own side, in mm?";
});
qfix("cad-sketch-constraints-2",1,/^A plate has width W = 100 mm/,q=>{
  q.q="A plate is 100 mm wide. Two mirrored hole centers are 60 mm apart along the width. Each hole has radius 5 mm. What thickness of material lies between a hole rim and the side edge on its own side, in mm?";
});
qfix("cad-sketch-constraints-2",2,/^A centered plate widens from 100 mm/,q=>{
  q.q="A plate widens from 100 mm to 120 mm. Keep the mirrored holes 20 mm from their respective side edges, measured to the centers along the width. What is the new center spacing?";
  q.why="Deduct the two 20 mm margins from the new 120 mm width to get 80 mm. A spacing of 60 mm or 40 mm leaves too much margin. A spacing of 100 mm leaves only 10 mm on each side.";
});
qfix("cad-sketch-constraints-2",3,/^Two circles must remain equal in size/,q=>{
  q.why="An equal-radius relation makes the sizes change together. Independent radius dimensions can come apart after an edit. Circles can touch or keep their centers a fixed distance apart while having different radii.";
});

/* cad-sketch-constraints-3#1 · tie the alternatives to what an angle can constrain */
qfix("cad-sketch-constraints-3",1,/^A rectangle already has horizontal and vertical/,q=>{
  q.why="The directions already require a right angle, so the new rule repeats a compatible requirement. It sets no size or absolute position. A different angle would conflict.";
});

/* cad-sketch-constraints-3#3 · the second equation fixes no size or position on the line */
qfix("cad-sketch-constraints-3",3,/^Two constraints on a point are x \+ y = 10/,q=>{
  q.why="Doubling the first equation gives the second, so both hold along the same line. Two different line equations can locate a point where they cross. A planar point needs two coordinates and has no size to set.";
});

/* cad-sketch-constraints-4#0 · 80 / (4 × 30) = 0.6667 mm/mm at this shape */
qfix("cad-sketch-constraints-4",0,/^An isosceles sketch has equal sides L = 50 mm/,q=>{
  q.q="An isosceles triangle has fixed sides of length L = 50 mm and a base b = 80 mm. The upper apex is h = 30 mm above the base. What is the sensitivity magnitude |dh/db| at this shape?";
  q.why="The sensitivity is b/(4h) = 80/(4 × 30) = 0.6667 mm/mm. A very small increase in base length lowers the apex at this rate. Use the height, not the half-base, for h.";
});

/* cad-sketch-constraints-4#1–2 · explain geometry vs precision and changes to base width */
qfix("cad-sketch-constraints-4",1,/^A solver rebuilds a triangle below its base/,q=>{
  q.why="The same side lengths allow the apex above or below the base. Repeating the base or equal-side rule still allows both shapes. Display precision changes the shown numbers without selecting a side.";
});
qfix("cad-sketch-constraints-4",2,/^For fixed L, why does a nearly flat/,q=>{
  q.why="With the side lengths fixed, |dh/db| = b/(4h) grows for the upper apex as it gets closer to the base. The existing side constraints still apply, the base midpoint can stay fixed, and base length has more effect on height near the flat limit.";
});
