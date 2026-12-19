/* ===== v343 (2026-12-13): Codex content audits, part 1: Statics and Mechanics of materials =====
   Audit fixes staged by Codex (codex/README.md) on the local branches codex-audit-statics and codex-audit-mom, built
   with tools/ship_codex.py. Fixes edit questions and reveal cards in place: lesson ids and question positions are
   unchanged, nothing is reordered or inserted. Before shipping, four content-checker passes re-derived every numeric
   fix: none was dropped; five got a wording touch-up (st-tr-1#2, st-tr-2#5, st-vm-2#2, st-vm-2#8, st-fr-4#8: answers
   and numbers unchanged). Part 2 (Physics 1) is v344.js: one layer would be over the 400 KB cap of tools/sanity.py.
   Both parts ship in the same push, so testers only ever see b344.
   Reports: codex-audit-statics:codex/audit/statics.md; codex-audit-mom:codex/audit/mom.md
   No st fields, no storage. */
try{FB.ver="b343"}catch(e){}

/* ======== fix · statics (from codex-audit-statics, 98e7d61) ======== */
/* Statics content audit against b339. The existing question positions key learner progress. */
{
  // Calculator links and structured solver steps are guarded by the prompt's hash.
  function setPrompt(key, q, text) {
    const previous = QH30(q.q);
    const next = QH30(text);
    for (const map of [QD30, QD263, MS277]) {
      const entry = map[key];
      if (entry && entry[0] === previous) entry[0] = next;
    }
    q.q = text;
  }

  // Forces as vectors
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #0: 500 cos(35°) = 409.6 N
     #1: 120 cos(25°) = 108.8 N
     #5: hypot(400 cos(30°) + 250 cos(135°), 400 sin(30°) + 250 sin(135°)) = 413.2 N
     #9: sqrt(100² − 60²) = 80 N
  */
  // st-fm-1#0 · critical
  // 500 cos(35°) = 409.6 N
  qfix("st-fm-1", 0, /^A cable pulls on an anchor with 500 N at 35° above the/, q => {
    setPrompt("st-fm-1#0", q, "A cable pulls on an anchor with 500 N at 35° above the horizontal. What is the size of its horizontal component?");
  });
  // st-fm-1#1 · critical
  // 120 cos(25°) = 108.8 N
  qfix("st-fm-1", 1, /^A rope pulls with 120 N at 25° from the vertical\. What is its/, q => {
    setPrompt("st-fm-1#1", q, "A rope pulls with 120 N at 25° from the vertical. What is the size of its vertical component?");
  });
  // st-fm-1#2 · major
  qfix("st-fm-1", 2, /^A 30 N force and a 40 N force act on one point at right angles\./, q => {
    q.why = "The forces are perpendicular, so √(30² + 40²) = 50 N. Adding the sizes gives 70 N for forces pointing the same way. Subtracting gives 10 N for opposite forces. Averaging the sizes gives 35 N and ignores both directions.";
  });
  // st-fm-1#3 · major
  qfix("st-fm-1", 3, /^Which three things fix what a force does to a rigid body\?/, q => {
    q.why = "Size and direction give the push, and where it acts determines its turning effect. Size and direction alone omit the turning effect. Mass affects how the body responds. Time describes how long the force acts.";
  });
  // st-fm-1#4 · major
  qfix("st-fm-1", 4, /^Two forces of 60 N act on a ring in exactly opposite directions\./, q => {
    q.why = "The two forces cancel. Adding their sizes gives 120 N. Counting just one gives 60 N. Combining them as perpendicular forces gives about 85 N.";
  });
  // st-fm-1#5 · major
  // Full-precision Python: Rₓ = 169.6335 N, Rᵧ = 376.7767 N, R = 413.2024 N. The displayed 346 − 177 equals 169 N.
  qfix("st-fm-1", 5, /^The pin shown is pulled by 400 N at 30° and 250 N at 135°, both/, q => {
    q.why = "Rₓ = 400 cos 30° + 250 cos 135° ≈ 169.6 N. Rᵧ = 400 sin 30° + 250 sin 135° ≈ 376.8 N. The resultant is √(Rₓ² + Rᵧ²) ≈ 413.2 N. 650 N adds the sizes as if both pulls pointed the same way.";
  });
  // st-fm-1/card2 · major
  rc98("st-fm-1", 2, {
    p: [
      {"t": "eq", "eq": "F_x = F cos θ", "cap": "θ counterclockwise from +x · x right, y up"},
      {"t": "eq", "eq": "F_y = F sin θ", "cap": "same θ"},
      {"t": "vt", "l": "200 N at 30° above +x", "v": "F_x = 173, F_y = 100", "u": "N"},
    ],
  });
  // st-fm-1/card3 · major
  // 120 sin(25°) = 50.71 N, 120 cos(25°) = 108.8 N
  rc98("st-fm-1", 3, {
    p: [
      {"t": "p", "x": "Check which axis the angle is measured from."},
      {"t": "p", "x": "Measured from the **vertical**, the sine and cosine [[swap]]: the side next to the angle gets the cosine."},
      {"t": "take", "x": "120 N at 25° from upward vertical gives 50.7 N sideways in magnitude and 109 N up."},
    ],
  });
  // st-fm-1/card4 · major
  // Rₓ = 100 cos(30°) + 80 cos(120°) = 46.60 N. Rᵧ = 100 sin(30°) + 80 sin(120°) = 119.3 N. atan2(Rᵧ,Rₓ) = 68.66°.
  rc98("st-fm-1", 4, {
    p: [
      {"t": "p", "x": "A hook is pulled by 100 N at 30° and 80 N at 120°, both from +x."},
      {"t": "step", "f": "R_x = 86.6 − 40.0", "v": "46.6", "u": "N"},
      {"t": "step", "f": "R_y = 50.0 + 69.3", "v": "119", "u": "N"},
      {"t": "step", "f": "R = √{R_x^2 + R_y^2}", "v": "128", "u": "N", "fin": 1},
      {"t": "take", "x": "Both components are positive here, so θ = arctan(R_y / R_x) = 68.7° from +x."},
    ],
  });
  // st-fm-1/card5 · major
  // √(3² + 4² + 12²) = 13. 260(3, 4, 12)/13 = (60.0, 80.0, 240) N.
  rc98("st-fm-1", 5, {
    p: [
      {"t": "p", "x": "In 3D, add a z component. The **direction cosines** are the cosines of the angles to the positive x, y and z axes."},
      {"t": "eq", "eq": "F_x = F cos θ_x", "cap": "likewise y and z · cos²θ_x + cos²θ_y + cos²θ_z = 1"},
      {"t": "vt", "l": "260 N along (3, 4, 12), a length of 13", "v": "60, 80, 240", "u": "N"},
      {"t": "p", "x": "Closer alignment with either direction of an axis gives a [[larger]] component magnitude along it."},
    ],
  });

  // Moment of a force
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #0: 200 × 0.30 = 60 N·m
     #1: 80 × 0.25 sin(60°) = 17.32 N·m
     #5: |0.50 × 300 sin(−25°) − 0.25 × 300 cos(−25°)| = 131.4 N·m
     #9: 90/0.45 = 200 N
  */
  // st-fm-2#0 · critical
  // 200 × 0.30 = 60.0 N·m
  qfix("st-fm-2", 0, /^A 200 N force acts at right angles to a bracket arm, 0\.30 m from/, q => {
    setPrompt("st-fm-2#0", q, "A 200 N force acts at right angles to a bracket arm, 0.30 m from the wall point. What is the size of its moment about that point?");
  });
  // st-fm-2#2 · major
  qfix("st-fm-2", 2, /^A force's line of action passes straight through point P\. What/, q => {
    q.why = "The line passes through P, so the perpendicular arm is zero. The distance to the application point is irrelevant. Any force size times zero gives zero, while half the maximum would require half the maximum arm.";
  });
  // st-fm-2#3 · major
  qfix("st-fm-2", 3, /^With x right, y up and counterclockwise positive, a force pushes/, q => {
    q.why = "With x positive and Fᵧ negative, xFᵧ is negative, so the turn is clockwise. A positive moment would need the opposite turn. Zero would require a zero arm or force. The sides and directions given determine the sign without magnitudes.";
  });
  // st-fm-2#4 · major
  qfix("st-fm-2", 4, /^You may slide a force along its line of action\. What happens to/, q => {
    q.why = "Sliding keeps the same line of action and force direction, so the lever arm and turning sense stay the same. Moving farther along the line cannot lengthen the perpendicular arm. The moment is zero only if the line already goes through O.";
  });
  // st-fm-2#5 · major
  // Fx = 271.9 N, Fy = −126.8 N. M = 0.50Fy − 0.25Fx = −131.4 N·m.
  // (0.25 × 300 cos(25°)) − (0.50 × 300 sin(25°)) = 4.5803 N·m
  qfix("st-fm-2", 5, /^A 300 N force at −25° from \+x acts at the end of the bracket/, q => {
    setPrompt("st-fm-2#5", q, "A 300 N force at −25° from +x acts 0.50 m right and 0.25 m above O. What is the size of its moment about O?");
    q.why = "Fₓ = 271.9 N and Fᵧ = −126.8 N. M = 0.50(−126.8) − 0.25(271.9) ≈ −131.4 N·m, clockwise. If the two terms partly cancel because of a sign error, the magnitude is 4.58 N·m.";
  });
  // st-fm-2/card1 · major
  rc98("st-fm-2", 1, {
    p: [
      {"t": "eq", "eq": "|M| = F d", "cap": "magnitude of the moment about a point"},
      {"t": "p", "x": "$d$ is the perpendicular distance from the point to the force's **line of action**. Move the same force's line farther away and the moment's magnitude gets [[bigger]]."},
    ],
  });
  // st-fm-2/card2 · major
  // 100 N × 0.20 m = 20.0 N·m
  rc98("st-fm-2", 2, {
    p: [
      {"t": "p", "x": "A 100 N force acts at the end of a bracket, 0.36 m from the wall point O in a straight line."},
      {"t": "p", "x": "Its line of action passes 0.20 m from O."},
      {"t": "take", "x": "|M| = 100 × 0.20 = 20.0 N·m. Use the perpendicular distance to the force's line."},
    ],
    g: {"at": 2, "q": "Which distance goes in |M| = Fd?", "o": [["0.20 m, to the line", 1, "d is the shortest distance from O to the force's line."], ["0.36 m, to the point", 0, "That only works if the force is at right angles to the line from O."]]},
  });

  // Couples
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #0: 25 × 0.40 = 10 N·m
     #1: 48/0.25 = 192 N
     #5: 80 × 0.50 sin(30°) = 20 N·m
     #9: |40(0.30) − 40(0.50)| = 8 N·m
  */
  // st-fm-3#2 · major
  qfix("st-fm-3", 2, /^About which point is the moment of a couple largest\?/, q => {
    q.why = "The forces have zero resultant, so shifting the reference point adds zero net moment. On either force line one force contributes Fd. Halfway between them two moments of Fd/2 turn the same way. Farther away their opposing moments still leave Fd in magnitude.";
  });
  // st-fm-3#3 · major
  qfix("st-fm-3", 3, /^What is the resultant force of a couple\?/, q => {
    q.why = "The equal and opposite forces sum to zero. One force leaves out its partner. Twice the force adds the sizes and drops the directions. Fd is the magnitude of a moment, in N·m.";
  });
  // st-fm-3#5 · critical
  // 80 × 0.50 sin(30°) = 20.0 N·m
  qfix("st-fm-3", 5, /^Two opposite 80 N forces act on a plate at points 0\.50 m apart\./, q => {
    setPrompt("st-fm-3#5", q, "Two opposite 80 N forces act on a plate at points 0.50 m apart. The line joining the points is at 30° to the forces. What is the size of the couple's moment?");
  });
  // st-fm-3#7 · major
  qfix("st-fm-3", 7, /^Match each situation to the idea\./, q => {
    q.pairs = [["equal and opposite tangential pushes on opposite sides of a wheel", "an everyday couple"], ["move a couple elsewhere on the body", "same moment (free vector)"], ["add the two forces", "zero resultant"], ["double d, keep F", "moment doubles"]];
  });
  // st-fm-3/card0 · major
  rc98("st-fm-3", 0, {
    p: [
      {"t": "p", "x": "On opposite sides of a steering wheel, one hand pushes up and the other pulls down with equal force."},
      {"t": "p", "x": "The wheel turns with no net push. The two forces form a **couple**."},
    ],
  });
  // st-fm-3/card1 · major
  // 40 × 0.30 = 12.0 N·m
  rc98("st-fm-3", 1, {
    p: [
      {"t": "p", "x": "A couple is two forces that are **equal** in size, **opposite** in direction and **parallel**, on different lines."},
      {"t": "eq", "eq": "|M| = F d", "cap": "d = perpendicular distance between the two lines"},
      {"t": "vt", "l": "40 N each, 0.30 m apart", "v": "12", "u": "N·m"},
    ],
  });
  // st-fm-3/card3 · major
  rc98("st-fm-3", 3, {
    p: [
      {"t": "p", "x": "The upward force acts at $x=0$ and the downward force at $x=d$. Take moments about $x=p$, with counterclockwise positive."},
      {"t": "step", "f": "M = F(0 − p) − F(d − p)", "v": "−F d", "fin": 1},
      {"t": "p", "x": "The point $p$ [[cancels]] out."},
    ],
  });

  // Equivalent force–couple systems
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #0: 150 × 0.60 = 90 N·m
     #4: [300(1) + 100(2) + 200(4)]/(300 + 100 + 200) = 2.167 m
     #5: 100/250 = 0.4 m
     #9: [150(0.50) + 250(1.20) + 100(2.00)]/(150 + 250 + 100) = 1.15 m
  */
  // st-fm-4#0 · critical
  // 150 × 0.60 = 90.0 N·m clockwise
  qfix("st-fm-4", 0, /^A 150 N force pushes down 0\.60 m right of point A\. What couple/, q => {
    setPrompt("st-fm-4#0", q, "A 150 N force pushes down 0.60 m right of point A. What is the size of the couple you must add if you move the force to A?");
  });
  // st-fm-4#1 · major
  qfix("st-fm-4", 1, /^Which change to a force leaves its effect on a rigid body/, q => {
    q.why = "Sliding preserves both the force vector and its line. Moving sideways preserves the vector but changes the moment. Reversing or rotating the force changes the vector.";
  });
  // st-fm-4#2 · major
  qfix("st-fm-4", 2, /^When are two force systems equivalent\?/, q => {
    q.why = "The resultant force and moment both have to match. Force alone can miss a turning effect. Moment alone can miss a net push. The count of forces tells you neither. When the resultants match, checking the moments at one point is enough.";
  });
  // st-fm-4#3 · major
  qfix("st-fm-4", 3, /^A single force of 400 N replaces several downward loads\. What/, q => {
    q.why = "The 400 N force must make the same moment as the loads it replaces. The midpoint, the largest load's position and the average of positions all ignore how the complete set of forces weights the positions.";
  });
  // st-fm-4#6 · critical
  // 500 × 0.05 = 25.0, 100 × 0.40 = 40.0, 200 × 0.30 = 60.0, 150 × 0.60 = 90.0 N·m
  qfix("st-fm-4", 6, /^Rank these loads by the couple needed to move each to point A,/, q => {
    setPrompt("st-fm-4#6", q, "Each force acts at the given perpendicular distance from A. Rank the loads by the size of the couple needed to move each force to A, smallest first.");
  });
  // st-fm-4#7 · major
  qfix("st-fm-4", 7, /^Match each step of reducing loads to a resultant\./, q => {
    setPrompt("st-fm-4#7", q, "For parallel loads perpendicular to a beam with a nonzero resultant, match each part of the reduction to its meaning.");
  });
  // st-fm-4#8 · critical
  // R = 100 + 300 = 400 N down. |M| = 100(1) + 300(3) = 1000 N·m. x = 1000/400 = 2.500 m.
  qfix("st-fm-4", 8, /^A student reduces loads of 100 N at 1 m and 300 N at 3 m from A\./, q => {
    setPrompt("st-fm-4#8", q, "A student reduces two downward loads, 100 N at 1 m and 300 N at 3 m to the right of A. Which line first goes wrong?");
  });
  // st-fm-4/card0 · major
  rc98("st-fm-4", 0, {
    p: [
      {"t": "p", "x": "A bridge deck can carry many wheels at once. To balance its forces and moments as a whole, engineers can represent the wheel loads with one force and one moment."},
      {"t": "p", "x": "Two systems are **equivalent** when their total forces, and their moments about any point, [[match]]."},
    ],
  });
  // st-fm-4/card4 · major
  // 600/400 = 1.500 m
  rc98("st-fm-4", 4, {
    p: [
      {"t": "p", "x": "Put R where it alone makes that moment:"},
      {"t": "eq", "eq": "x = M_A / R", "cap": "parallel loads perpendicular to the beam · R ≠ 0"},
      {"t": "vt", "l": "here", "v": "x = 600/400 = 1.50", "u": "m"},
      {"t": "p", "x": "If the loads are symmetric, R lands in the [[middle]]."},
    ],
  });
  // st-fm-4/card5 · major
  // (300×1 + 100×2 + 200×4)/(300+100+200) = 2.167 m.
  rc98("st-fm-4", 5, {
    p: [
      {"t": "p", "x": "Downward loads of 300, 100 and 200 N act at 1, 2 and 4 m from A."},
      {"t": "step", "f": "R = 300 + 100 + 200", "v": "600", "u": "N"},
      {"t": "step", "f": "x = (300 + 200 + 800) / 600", "v": "2.17", "u": "m", "fin": 1},
      {"t": "take", "x": "Check: x must lie [[between]] the first and last load."},
    ],
  });

  // Supports and their reactions
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: len((Fx, Fy, M)) = 3 unknowns
     #4: 200 sin(30°) = 100 N
     #5: 200 × 1.5 = 300 N·m
  */
  // st-eq-1#0 · major
  qfix("st-eq-1", 0, /^A beam end rests on a roller on a level floor\. Which way can the/, q => {
    q.why = "A level floor can push an ideal roller straight up. A horizontal or angled reaction would need a tangential force, and a roller cannot transmit a separate couple.";
  });
  // st-eq-1#2 · major
  qfix("st-eq-1", 2, /^A sign hangs from a thin cable\. What can the cable do to the/, q => {
    q.why = "An ideal cable pulls along its length. It goes slack under compression, cannot push across its length, and cannot transmit a couple to hold the sign's angle.";
  });
  // st-eq-1#9 · major
  qfix("st-eq-1", 9, /^A ladder's top leans on a smooth wall\. What does the wall do to/, q => {
    q.why = "A smooth vertical wall pushes horizontally away from itself. A slanted or upward force requires friction, and pulling toward the wall would require an attachment.";
  });
  // st-eq-1/card2 · major
  rc98("st-eq-1", 2, {
    p: [
      {"t": "p", "x": "An ideal **roller** stops motion into its surface and can lift off."},
      [{"t": "pc", "l": "Roller", "c": "force normal to the surface", "v": "1 unknown"}, {"t": "pc", "l": "Pin", "c": "F_x and F_y", "v": "2 unknowns"}],
      {"t": "p", "x": "Tilt the surface under a roller and its force [[tilts]] with it, staying perpendicular to the surface."},
    ],
  });
  // st-eq-1/card5 · major
  rc98("st-eq-1", 5, {
    p: [
      {"t": "p", "x": "Count the unknown reaction components in a 2D model before writing equations."},
      {"t": "tbl", "head": ["Support", "Unknowns"], "rows": [["roller, cable, smooth", "1"], ["pin", "2"], ["fixed", "3"]]},
      {"t": "p", "x": "The more motions a support stops, the more unknowns it adds."},
    ],
  });

  // Drawing the free-body diagram
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #4: 25 × 9.81 = 245.2 N
     #5: 18 × 9.81 = 176.6 N
  */
  // st-eq-2#1 · major
  qfix("st-eq-2", 1, /^What replaces a support when you cut a body free from it\?/, q => {
    q.why = "Draw the forces and any couple that the support exerts on the body. Leaving the cut bare misses them. The support's weight and the body's push act on the support.";
  });
  // st-eq-2#2 · major
  qfix("st-eq-2", 2, /^Why are internal forces left off the FBD of a whole beam\?/, q => {
    q.why = "Internal forces may be large. Their equal and opposite partners cancel on the whole beam. The forces from the supports act from outside and do go on its diagram.";
  });
  // st-eq-2#3 · major
  qfix("st-eq-2", 3, /^You drew a reaction pointing left and solved F = −80 N\. What/, q => {
    q.why = "The magnitude is 80 N. The minus sign is valid and means the force points right, opposite the leftward arrow. Zero would mean no force, and a positive value would mean the force points left.";
  });
  // st-eq-2#8 · major
  qfix("st-eq-2", 8, /^A student draws the FBD of the beam shown\. Which line first goes/, q => {
    setPrompt("st-eq-2#8", q, "A box rests on a beam with a pin at A and a roller on a level floor at B. A student draws the beam's free-body diagram. Which line first goes wrong?");
  });
  // st-eq-2#9 · major
  qfix("st-eq-2", 9, /^A 30 kg crate rests on a level floor\. Which two forces make its/, q => {
    q.why = "The crate has weight down and the floor's push up. The floor's push alone leaves out the weight. Both the crate's push on the floor and the Earth's force on the floor act on the floor.";
  });
  // st-eq-2/card0 · major
  rc98("st-eq-2", 0, {
    p: [
      {"t": "p", "x": "A shelf with a motor on it, a bracket and two screws: which forces do you solve for first?"},
      {"t": "p", "x": "A **free-body diagram** (FBD) shows one body drawn alone, with every force and couple acting on it from [[outside]]."},
    ],
  });
  // st-eq-2/card1 · major
  rc98("st-eq-2", 1, {
    p: [
      {"t": "chain", "items": ["pick a body", "cut it free", "draw forces and couples", "add axes", "write equations"], "hl": 1},
      {"t": "p", "x": "Wherever you cut a support away, draw its reactions [[in its place]]."},
    ],
  });

  // Equilibrium in 2D
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #0: 900(2.0)/6.0 = 300 N
     #1: 900 − 900(2.0)/6.0 = 600 N
     #5: [500(2.0) + 700(6.0)]/8.0 = 650 N
  */
  // st-eq-3#0 · major
  // 900(2.0)/6.0 = 300 N
  qfix("st-eq-3", 0, /^The light beam shown spans 6\.0 m with a 900 N load 2\.0 m from A\./, q => {
    setPrompt("st-eq-3#0", q, "A light 6.0 m beam is simply supported at A and B. A 900 N load acts downward 2.0 m from A. What is the reaction at B?");
  });
  // st-eq-3#1 · major
  // 900 − 900(2.0)/6.0 = 600 N
  qfix("st-eq-3", 1, /^For the same 6\.0 m beam with 900 N at 2\.0 m from A, what is the/, q => {
    setPrompt("st-eq-3#1", q, "A light 6.0 m beam is simply supported at A and B. A 900 N load acts downward 2.0 m from A. What is the reaction at A?");
  });
  // st-eq-3#2 · major
  qfix("st-eq-3", 2, /^A beam has unknowns Ax, Ay and By\. Where is the best point for/, q => {
    setPrompt("st-eq-3#2", q, "A horizontal beam has unknown reactions Ax, Ay and By. Which point lets you solve for By directly from a moment equation?");
    q.why = "Moments about A remove Ax and Ay because their lines go through A. Moments about B remove By itself. Midspan and a point left of A leave both vertical reactions in the equation.";
  });
  // st-eq-3#3 · major
  qfix("st-eq-3", 3, /^A body in a plane has 4 unknown reaction components and no other/, q => {
    q.why = "A planar body has only three independent equilibrium equations. Another moment point adds no independent equation. Four unknowns can include a redundant support, and an unknown can be zero only for a separate physical reason.";
  });
  // st-eq-3#4 · critical
  qfix("st-eq-3", 4, /^A point load on a simply supported beam moves from A toward B\./, q => {
    setPrompt("st-eq-3#4", q, "A fixed downward point load moves from A to B on a light, simply supported beam with no other loads. What happens to the reaction at A?");
    q.why = "For fixed P and L, R_A = P(L − a)/L decreases at a constant rate. It passes P/2 at midspan and keeps falling to zero at B.";
  });
  // st-eq-3#5 · major
  // (500(2.0) + 700(6.0))/8.0 = 650 N
  qfix("st-eq-3", 5, /^On the beam shown, 500 N acts at 2\.0 m and 700 N at 6\.0 m from/, q => {
    setPrompt("st-eq-3#5", q, "A light 8.0 m beam is simply supported at A and B. Downward loads of 500 N and 700 N act 2.0 m and 6.0 m from A, respectively. What is the reaction at B?");
  });
  // st-eq-3#8 · critical
  // RB(4.0) − 600(1.0) = 0, so RB = 150 N.
  qfix("st-eq-3", 8, /^A student finds the reaction at B for the 4\.0 m beam with 600 N/, q => {
    setPrompt("st-eq-3#8", q, "A 4.0 m light beam is simply supported at A and B. A 600 N load acts downward 1.0 m from A. A student assumes an upward reaction at B. Which line first goes wrong?");
  });
  // st-eq-3#9 · major
  qfix("st-eq-3", 9, /^You may take moments about a point that is not a support\. True/, q => {
    q.why = "In static equilibrium both net force and net moment are zero. Shifting the moment point only adds a term proportional to the net force, so points at supports, off the beam, and at or away from the centre of gravity all work.";
  });
  // st-eq-3#10 · major
  qfix("st-eq-3", 10, /^A beam is fixed at both ends\. What do you need, besides the/, q => {
    setPrompt("st-eq-3#10", q, "In a 2D model, a beam is fixed at both ends. What do you need besides the equilibrium equations to find all its reactions?");
    q.why = "A 2D fixed end gives three reactions, so two fixed ends give six unknowns and equilibrium gives three equations. A finer value of g changes the load, and another moment point adds no equation. The beam's stiffness and the restrained end displacements and rotations complete the model.";
  });
  // st-eq-3/card1 · major
  rc98("st-eq-3", 1, {
    p: [
      {"t": "p", "x": "A rigid body in static equilibrium in a plane satisfies three equations."},
      {"t": "eq", "eq": "ΣF_x = 0, ΣF_y = 0, ΣM = 0", "cap": "x right, y up · CCW + · M about any point"},
      {"t": "take", "x": "Three independent equations, so they can solve for at most three unknowns. Extra moment points add no new information."},
    ],
    g: {"at": 2, "q": "Can a second moment point give you a 4th independent equation?", "o": [["No: only three exist", 1, "Once forces and one moment balance, every other moment equation follows from them."], ["Yes: each point is new", 0, "Another point can replace a force equation, but it can't add one."]]},
  });
  // st-eq-3/card2 · major
  rc98("st-eq-3", 2, {
    p: [
      {"t": "p", "x": "Take moments where two unknown **force lines** meet. They pass through that point, so both moments are zero."},
      {"t": "p", "x": "The point need not be a support. Any point is [[allowed]]."},
      {"t": "take", "x": "With three unknowns, this can leave one equation with one unknown."},
    ],
  });
  // st-eq-3/card3 · major
  // R_B = 600(1.0)/4.0 = 150 N. R_A = 600 − 150 = 450 N. ΣM_B = −450(4.0) + 600(3.0) = 0.
  rc98("st-eq-3", 3, {
    p: [
      {"t": "p", "x": "A light 4.0 m beam has a pin at A and a roller on a level floor at B. A 600 N load acts down 1.0 m from A."},
      {"t": "p", "x": "Moments about A first, then forces up and down."},
      {"t": "step", "f": "R_B = 600(1.0) / 4.0", "v": "150", "u": "N"},
      {"t": "step", "f": "R_A = 600 − 150", "v": "450", "u": "N", "fin": 1},
      {"t": "take", "x": "Check with ΣM_B: −450(4.0) + 600(3.0) = 0. A_x = 0 because the other forces are vertical."},
    ],
  });
  // st-eq-3/card4 · major
  // W = 30×9.81 = 294.3 N. R_B = 467.15 N and R_A = 227.15 N before display rounding.
  rc98("st-eq-3", 4, {
    p: [
      {"t": "p", "x": "A uniform 30 kg, 5.0 m horizontal beam has a pin at A and a roller on level ground at B. A 400 N load acts down 4.0 m from A. Use g = 9.81 m/s²."},
      {"t": "step", "f": "W = 30 × 9.81, at mid-span 2.5 m", "v": "294.3", "u": "N"},
      {"t": "step", "f": "R_B = [294.3(2.5) + 400(4.0)] / 5.0", "v": "467", "u": "N"},
      {"t": "step", "f": "R_A = W + 400 − R_B", "v": "227", "u": "N", "fin": 1},
    ],
  });

  // Two-force members and 3D equilibrium
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #4: 250 × 0.30/hypot(0.30, 0.40) = 150 N
     #5: 120 × 9.81/3 = 392.4 N
     #9: 450(2.4)/[1.6 sin(35°)] = 1177 N
  */
  // st-eq-4#0 · major
  qfix("st-eq-4", 0, /^A light curved link is pinned at both ends and loaded nowhere/, q => {
    setPrompt("st-eq-4#0", q, "A light curved link has nonzero forces applied only at its two end pins. What determines their direction?");
    q.why = "Moment balance about one pin puts the force at the other along the pin-to-pin line. The tangent and normal follow the shape of the link. The force is vertical only if the pins line up vertically.";
  });
  // st-eq-4#1 · major
  qfix("st-eq-4", 1, /^Which member is a two-force member\?/, q => {
    q.wrong[0] = "A light beam pinned at both ends with a midspan load";
  });
  // st-eq-4#2 · major
  qfix("st-eq-4", 2, /^How many independent equilibrium equations does a rigid body/, q => {
    q.why = "Three force sums and three moment sums give six equations. Three counts planar equilibrium. Four could add a third force direction while still missing two moment axes. Nine counts more conditions than the three translations and three rotations require.";
  });
  // st-eq-4#3 · major
  qfix("st-eq-4", 3, /^What reactions does an ideal ball-and-socket joint give\?/, q => {
    q.why = "The joint prevents translation in three directions and allows all rotations. It supplies three force components, with no moment components. A couple would imply a restrained rotation, and a single force component would leave two translations unrestrained.";
  });
  // st-eq-4#4 · critical
  // AB = hypot(0.30,0.40) = 0.500 m. 250(0.30/0.500) = 150 N.
  qfix("st-eq-4", 4, /^The link shown carries 250 N at each pin\. B is 0\.30 m right and/, q => {
    setPrompt("st-eq-4#4", q, "A two-force member carries an axial force of magnitude 250 N. B is 0.30 m right and 0.40 m above A. What is the size of the horizontal force component at B?");
  });
  // st-eq-4#9 · major
  // 450(2.4)/(1.6 sin(35°)) = 1177 N
  qfix("st-eq-4", 9, /^Exam style: the light beam shown is 2\.4 m long, pinned at A,/, q => {
    setPrompt("st-eq-4#9", q, "A light horizontal beam is pinned at A. A 450 N load hangs 2.4 m from A. A pin-ended strut meets the beam 1.6 m from A at 35° to the beam. What is the size of the force in the strut?");
  });
  // st-eq-4/card3 · critical
  // The moment balance is 1200 N·m on each side. F = 600(2.0)/(1.5 sin 40°) = 1245 N. A_x = −953.4 N, A_y = −200 N.
  rc98("st-eq-4", 3, {
    p: [
      {"t": "p", "x": "A light horizontal beam is pinned at A. A pin-ended strut rises at 40° to the beam and meets it 1.5 m from A. A 600 N load hangs 2.0 m from A."},
      {"t": "step", "f": "F = 600(2.0) / (1.5 sin 40°)", "v": "1245", "u": "N"},
      {"t": "step", "f": "A_x = −F cos 40°", "v": "−953", "u": "N"},
      {"t": "step", "f": "A_y = 600 − F sin 40°", "v": "−200", "u": "N", "fin": 1},
      {"t": "p", "x": "A negative A_y means the pin pulls [[down]]."},
    ],
  });
  // st-eq-4/card4 · major
  rc98("st-eq-4", 4, {
    p: [
      {"t": "p", "x": "A rigid body in 3D equilibrium satisfies **six** independent equations: three for forces and three for moments."},
      {"t": "eq", "eq": "ΣF_x = ΣF_y = ΣF_z = 0", "cap": "forces"},
      {"t": "eq", "eq": "ΣM_x = ΣM_y = ΣM_z = 0", "cap": "moments about the x, y, z axes"},
      {"t": "p", "x": "That allows up to six unknowns."},
    ],
  });

  // Method of joints
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: (1200/2) × hypot(2.0, 1.5)/1.5 = 1000 N
     #4: (1200/2) × 3.0/4.0 = 450 N
  */
  // st-tr-1#0 · major
  qfix("st-tr-1", 0, /^Why does an ideal truss member carry only axial force\?/, q => {
    q.why = "A straight member loaded at two frictionless pins has equal and opposite end forces along the member. The material can bend under other loads. A weld can transmit a moment. Loads at the joints can act in any direction.";
  });
  // st-tr-1#1 · major
  // Python: abs(-300) = 300 N.
  qfix("st-tr-1", 1, /^A member's solved force is −300 N with tension taken positive\./, q => {
    q.why = "A negative result under a tension-positive convention means 300 N of compression. Tension would be positive and an unloaded member would read zero. Ideal truss members carry axial force only.";
  });
  // st-tr-1#2 · critical
  qfix("st-tr-1", 2, /^A member in tension pulls on the joint at its end in which/, q => {
    q.wrong[2] = "Straight down regardless of the member’s angle";
    q.wrong[0] = "Along the member, away from its other end";   /* b343 polish: the old "Toward the joint, along the member" could be read as the same direction */
    q.ans = "Along the member toward its other end";
    q.why = "A member in tension pulls the joint toward the member’s other end. Compression pushes the joint in the reverse direction. The pull follows the member axis, so it points down only for a member extending straight down.";
  });
  // st-tr-1#3 · major
  // (1200/2) × hypot(2.0,1.5)/1.5 = 1000 N
  qfix("st-tr-1", 3, /^The truss shown carries 1200 N at C\. What is the size of the/, q => {
    setPrompt("st-tr-1#3", q, "A light triangular truss has simple supports at A and B, 4.0 m apart. The apex C is 1.5 m above midspan and carries 1200 N downward. What is the size of the force in AC?");
  });
  // st-tr-1#4 · major
  // (1200/2)(3.0/4.0) = 450 N tension
  qfix("st-tr-1", 4, /^The truss shown carries 1200 N at C\. What is the force in the/, q => {
    setPrompt("st-tr-1#4", q, "A light triangular truss has simple supports at A and B, 6.0 m apart. The apex C is 4.0 m above midspan and carries 1200 N downward. What is the force in the bottom member AB?");
  });
  // st-tr-1#5 · major
  qfix("st-tr-1", 5, /^Which joint should you solve first\?/, q => {
    q.ans = "One with at most two independent unknown forces";
    q.why = "Once reactions are known, choose a joint with at most two unknown member forces. Their lines must differ if there are two. Load size, joint height and total member count do not tell you how many forces are unknown.";
  });
  // st-tr-1#6 · major
  qfix("st-tr-1", 6, /^Put the method of joints in order\./, q => {
    setPrompt("st-tr-1#6", q, "In the reactions-first method of joints, what order do these steps go in?");
  });
  // st-tr-1#7 · critical
  qfix("st-tr-1", 7, /^Match each idea to its meaning\./, q => {
    q.pairs = [["tension’s action on a joint", "pulls the joint toward the other end"], ["compression’s action on a joint", "pushes the joint away from the other end"], ["positive solved sign", "the assumed force arrow was right"], ["negative solved sign", "reverse the assumed force arrow"]];
    setPrompt("st-tr-1#7", q, "Match each member action or solved sign to its meaning.");
    q.why = "Tension pulls a joint toward the member’s other end and compression pushes it away. A positive solved value agrees with the arrow drawn on the free-body diagram. A negative value reverses that arrow.";
  });
  // st-tr-1#9 · major
  qfix("st-tr-1", 9, /^Four straight bars are pinned into a square with no diagonal\./, q => {
    setPrompt("st-tr-1#9", q, "Four rigid bars are pinned into a square with no diagonal. Its bottom bar is held still. What happens if you push the top bar sideways in the square’s plane?");
    q.why = "The pins let the corners rotate, so the square can slide into a rhombus with its sides still straight and the same length. A triangle has fixed angles when its side lengths are fixed.";
  });
  // st-tr-1/card3 · major
  rc98("st-tr-1", 3, {
    p: [
      {"t": "p", "x": "**Method of joints:** each pin is a point at rest."},
      {"t": "chain", "items": ["support reactions", "pick a joint with ≤ 2 unknowns", "ΣF_x, ΣF_y = 0", "next joint"], "hl": 1},
      {"t": "p", "x": "Start with [[at most two]] unknown forces. If there are two, their lines must differ."},
    ],
  });
  // st-tr-1/card4 · major
  // 900/2 = 450 N, hypot(2.0,1.5) = 2.50 m, F_AC = −450/(1.5/2.5) = −750 N, F_AB = −F_AC(2.0/2.5) = 600 N.
  rc98("st-tr-1", 4, {
    p: [
      {"t": "p", "x": "Symmetric truss. 900 N down at C, 450 N up at each support."},
      {"t": "p", "x": "AC: 2.0 m across, 1.5 m up, 2.5 m long. So sine = 0.6, cosine = 0.8."},
      {"t": "step", "f": "A, y: 450 + 0.6 F_{AC} = 0", "v": "−750", "u": "N"},
      {"t": "step", "f": "A, x: F_{AB} + 0.8 F_{AC} = 0", "v": "600", "u": "N", "fin": 1},
      {"t": "take", "x": "AC: 750 N compression. AB: 600 N tension."},
    ],
  });

  // Zero-force members and the method of sections
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #4: 400(4.0)/1.5 = 1067 N
     #5: 400(2.0)/1.5 = 533.3 N
     #9: (900 − 600)/0.60 = 500 N
  */
  // st-tr-2#0 · critical
  qfix("st-tr-2", 0, /^A joint has two members not in line and no load or support\. What/, q => {
    q.wrong[0] = "Equal and opposite, both nonzero";
    q.why = "Two nonzero forces can cancel only along the same line. This joint has no support reaction, and a lone nonzero member force would leave it unbalanced.";
  });
  // st-tr-2#1 · critical
  qfix("st-tr-2", 1, /^A joint has three members, two of them in one straight line, and/, q => {
    setPrompt("st-tr-2#1", q, "An unloaded, unsupported joint has three members. Two lie in one straight line and the third is at an angle. Which must have zero force?");
    q.why = "Only the angled member can supply a component across the straight line, so its force must be zero. The two in-line forces balance one another and can both be nonzero.";
  });
  // st-tr-2#2 · critical
  qfix("st-tr-2", 2, /^Why keep zero-force members in a real structure\?/, q => {
    q.wrong[0] = "They carry a nonzero axial force in this calculation";
    q.ans = "They can brace members or carry other loads";
    q.why = "Its axial force is zero in this case, so it contributes no force to this equilibrium calculation. It may restrain buckling or carry force under another load. Both cases need checking before removal.";
  });
  // st-tr-2#3 · major
  qfix("st-tr-2", 3, /^How many unknown members can one section cut usefully solve\?/, q => {
    setPrompt("st-tr-2#3", q, "What is the maximum number of independent unknown member forces you can find from the equilibrium equations for one planar section?");
    q.why = "A planar free body has two force equations and one moment equation. These can determine up to three independent unknowns. Two leaves an equation for checking, while four or more need additional information.";
  });
  // st-tr-2#4 · major
  // 400(4.0)/1.5 = 1067 N tension
  qfix("st-tr-2", 4, /^The truss shown carries 1200 N at bottom joint E, so RA = 400 N\./, q => {
    setPrompt("st-tr-2#4", q, "A light truss has a 400 N upward reaction at A and a downward load at E. Cut DF, CF and CE and keep the left side. F is 4.0 m to the right of A and 1.5 m above horizontal member CE. The left side carries no applied load. What is the force in CE?");
  });
  // st-tr-2#5 · critical
  // Python: 400*2.0/1.5 = 533.3333 N.
  qfix("st-tr-2", 5, /^For the same truss and load, what is the size of the force in/, q => {
    setPrompt("st-tr-2#5", q, "A truss has a 400 N upward reaction at A. A cut crosses DF, CF and CE. On the left piece, C lies 2.0 m to the right of A and 1.5 m below the top chord DF, with no other applied load on that piece. What is the magnitude of the force in DF?");
  });
  // st-tr-2#6 · major
  qfix("st-tr-2", 6, /^Put the method of sections in order\./, q => {
    setPrompt("st-tr-2#6", q, "Put the reactions-first method of sections in order. The other two cut force lines meet away from the force you want.");
  });
  // st-tr-2#9 · major
  // (900−600)/0.600 = 500 N tension
  qfix("st-tr-2", 9, /^The truss shown carries 900 N at C, so RA = 600 N\. Cut DF, CF/, q => {
    setPrompt("st-tr-2#9", q, "A light truss has a 600 N upward reaction at A and a 900 N downward load at C. Cut the horizontal chords DF and CE and the diagonal CF, then keep the left side. Both forces act on this side. What is the force in CF? (The sine of its angle to the horizontal is 0.600.)");
  });
  // st-tr-2/card1 · major
  rc98("st-tr-2", 1, {
    p: [
      {"t": "p", "x": "At a joint with **no load or support**:"},
      {"t": "giv", "lab": "Zero-force rules", "rows": [["2 members", "not in line", "both zero"], ["3 members", "two in line, one angled", "angled one zero"]]},
      {"t": "p", "x": "The third member has nothing to balance its [[sideways]] part."},
    ],
  });
  // st-tr-2/card2 · major
  rc98("st-tr-2", 2, {
    p: [
      {"t": "p", "x": "The member carries zero axial force in this load case."},
      {"t": "take", "x": "It may brace another member against buckling or carry force under a different load."},
    ],
    g: {"at": 1, "q": "Is zero force in one load case enough to remove the member?", "o": [["No", 1, "Check bracing and other load cases first."], ["Yes", 0, "The calculation covers this load case only."]]},
  });
  // st-tr-2/card3 · major
  rc98("st-tr-2", 3, {
    p: [
      {"t": "p", "x": "**Method of sections:** cut the truss through at [[most]] **three** members, keep one side, and treat it as one rigid body."},
      {"t": "p", "x": "Use $ΣF_x = 0$, $ΣF_y = 0$ and $ΣM = 0$. Three cut forces can be solved if their lines neither all meet nor all run parallel."},
      {"t": "take", "x": "If two cut lines cross off the third line, moments at the crossing isolate the third force."},
    ],
  });
  // st-tr-2/card4 · major
  // Moments about C give −600(2.0)/1.5 = −800 N in DF. Moments about F give [600(4.0) − 900(2.0)]/1.5 = 400 N in CE.
  rc98("st-tr-2", 4, {
    p: [
      {"t": "p", "x": "Cut DF, CF and CE. Keep the left side: 900 N down at C, 600 N up at A. Panels are 2 m wide and 1.5 m high."},
      {"t": "step", "f": "F_{DF} = −600(2.0) / 1.5", "v": "−800", "u": "N"},
      {"t": "step", "f": "F_{CE} = [600(4.0) − 900(2.0)] / 1.5", "v": "400", "u": "N", "fin": 1},
      {"t": "p", "x": "CF and CE pass through C: they [[drop out]] about C."},
    ],
  });

  // Frames
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 600(1.25)/2.00 = 375 N
     #4: 600(1.0 − 0.25)/1.0 = 450 N
     #9: [(1000/2)(1.0) − (1000/2)(0.50)]/1.0 = 250 N
  */
  // st-tr-3#0 · major
  qfix("st-tr-3", 0, /^What makes a structure a frame rather than a truss\?/, q => {
    q.why = "A frame has a member loaded by more than two forces or by a couple. The ideal truss has only two-force members. Either structure can use steel and have supports.";
  });
  // st-tr-3#1 · major
  // Python: F2y = -50 N.
  qfix("st-tr-3", 1, /^A pin joins members 1 and 2\. If it pushes member 1 up with 50 N,/, q => {
    setPrompt("st-tr-3#1", q, "A light pin joins only members 1 and 2, with no other load on the pin. If it pushes member 1 up with 50 N, what does it do to member 2?");
    q.why = "The two member forces on the light pin balance. The pin therefore pushes down on member 2 with the full 50.0 N. Pushing in the same direction, with half the force or with zero force would leave the pin unbalanced.";
  });
  // st-tr-3#2 · major
  qfix("st-tr-3", 2, /^Why can't whole-frame equations give the pin force at an/, q => {
    q.why = "The two forces at an internal pin cancel when you draw the whole frame. The individual forces can be nonzero. This cancellation applies regardless of the number of pins, and both force and moment balance apply to each isolated member.";
  });
  // st-tr-3#3 · major
  // 600(1.25)/2.0 = 375 N
  qfix("st-tr-3", 3, /^The A-frame shown carries 600 N on its bar, 0\.25 m from D\. What/, q => {
    setPrompt("st-tr-3#3", q, "A weightless, symmetric A-frame has feet A and B 2.0 m apart on a smooth level floor and a 1.0 m crossbar DE centred between them. A 600 N load acts down on the bar 0.25 m from D, the left pin. What is the floor force at A?");
  });
  // st-tr-3#4 · major
  // 600(1.0−0.25)/1.0 = 450 N
  qfix("st-tr-3", 4, /^For the same bar \(1\.0 m long, 600 N at 0\.25 m from D\), what/, q => {
    setPrompt("st-tr-3#4", q, "A light horizontal bar DE, 1.0 m long, is pinned at both ends. A 600 N load acts down 0.25 m from D. What upward force does pin D give the bar?");
  });
  // st-tr-3#5 · major
  qfix("st-tr-3", 5, /^In the A-frame with a load on the bar, the floor is smooth\. What/, q => {
    q.why = "The smooth floor cannot supply horizontal friction. The apex pin lets the legs rotate, and the weight acts down. The crossbar supplies the inward pull that holds the legs together.";
  });
  // st-tr-3#6 · major
  qfix("st-tr-3", 6, /^Put the frame method in order\./, q => {
    setPrompt("st-tr-3#6", q, "In the whole-frame-first method, in what order do you find the reactions and internal pin forces?");
  });
  // st-tr-3#9 · major
  // [(1000/2)(1.0)−(1000/2)(0.50)]/1.0 = 250 N
  qfix("st-tr-3", 9, /^The A-frame shown carries 1000 N at mid-bar\. What is the tension/, q => {
    setPrompt("st-tr-3#9", q, "A light, symmetric A-frame stands on a smooth level floor. Its feet are 2.0 m apart and the apex pin is 2.0 m high. Crossbar DE is pinned halfway up the legs, with a 1000 N downward load at its centre. What is the crossbar's axial tension?");
  });
  // st-tr-3/card1 · major
  rc98("st-tr-3", 1, {
    p: [
      {"t": "p", "x": "A **frame** has at least one **multi-force** member: loaded at three or more points, or carrying a couple."},
      {"t": "take", "x": "A planar pin can transmit horizontal and vertical force. Its force need not point along a multi-force member."},
    ],
    g: {"at": 1, "q": "Is the loaded bar's pin force along the bar?", "o": [["No: it can point any way", 1, "With a load between its pins, the bar must also get vertical support at the pins."], ["Yes: like a truss member", 0, "That holds only for two-force members, with nothing between the pins."]]},
  });
  // st-tr-3/card3 · major
  // Python: 800/2 = 400 N at each foot and each end of the bar.
  rc98("st-tr-3", 3, {
    p: [
      {"t": "p", "x": "A symmetric A-frame on a smooth floor has feet 2.0 m apart and an apex 2.0 m high. The bar DE is halfway up. Ignore member weight. An 800 N load acts at mid-bar."},
      {"t": "step", "f": "floor: each foot, by symmetry", "v": "400", "u": "N"},
      {"t": "step", "f": "bar: D_y = E_y = 800 / 2", "v": "400", "u": "N", "fin": 1},
    ],
  });

  // Machines
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 60(0.160)/0.040 = 240 N
     #4: 60 + 60(0.160)/0.040 = 300 N
     #9: 150 × (0.400/0.040) × (0.050/0.025) = 3000 N
  */
  // st-tr-4#0 · major
  qfix("st-tr-4", 0, /^What does a longer handle on pliers do, for the same hand force\?/, q => {
    setPrompt("st-tr-4#0", q, "For the same hand force and jaw moment arm, what does a longer hand-force moment arm do on ideal pliers?");
    q.why = "Grip force equals hand force times the ratio of hand moment arm to jaw moment arm. Increasing only the numerator increases that ratio and the grip magnitude. A smaller or unchanged grip would require another change.";
  });
  // st-tr-4#1 · critical
  // Python: 8/1 = 8, using equal input and output work.
  // Python: 1/8 = 0.125, 8**2 = 64.
  qfix("st-tr-4", 1, /^If a machine has a mechanical advantage of 8, how does the hand/, q => {
    setPrompt("st-tr-4#1", q, "An ideal, lossless pair of pliers multiplies hand force by 8 at this position. For a small motion, how far does the hand move compared with the jaw?");
    q.why = "Input and output work are equal. The larger jaw force moves one eighth as far as the hand. One eighth reverses the ratio, equal travel ignores the force multiplication, and 64 squares the ratio.";
  });
  // st-tr-4#2 · critical
  qfix("st-tr-4", 2, /^On one half of the pliers, how do the pin force, hand force F/, q => {
    setPrompt("st-tr-4#2", q, "One half of an ideal pair of pliers has three forces on it. The hand force F and jaw reaction Q point in the same direction. What is the magnitude of the pin force?");
    q.why = "The pin opposes the hand force and jaw reaction, so it balances F + Q. A difference would require the forces to oppose each other. Balancing F alone leaves Q unbalanced, and a zero pin force leaves both forces unbalanced.";
  });
  // st-tr-4#3 · major
  // 60(0.160)/0.040 = 240 N
  qfix("st-tr-4", 3, /^Pliers have the hand 160 mm from the pin and the nut 40 mm from/, q => {
    setPrompt("st-tr-4#3", q, "On one half of ideal pliers, the hand and jaw moment arms about the pin are 160 mm and 40 mm. A hand force of 60 N is applied. What is the grip force from this jaw?");
  });
  // st-tr-4#4 · critical
  // Python: 60*.160/.040 = 240 N jaw reaction, 60+240 = 300 N pin force.
  // 60 × 0.160/0.040 + 60 = 300 N
  qfix("st-tr-4", 4, /^For the same pliers, what force does the pin carry\?/, q => {
    setPrompt("st-tr-4#4", q, "On one half of ideal pliers, a 60.0 N hand force has a 160 mm moment arm and the jaw reaction has a 40.0 mm moment arm. These forces point in the same direction. What force does the pin carry?");
    q.why = "The jaw reaction is 60.0 × 160/40.0 = 240 N. It points the same way as the 60.0 N hand force, so the pin balances their sum, 300 N.";
  });
  // st-tr-4#6 · major
  qfix("st-tr-4", 6, /^Match each term\./, q => {
    q.why = "Mechanical advantage is output force divided by input force. In an ideal force-multiplying lever, greater output force comes with less output travel for equal work. Friction reduces useful output work.";
  });
  // st-tr-4#8 · major
  // Python: 2*(1/2) = 1.
  qfix("st-tr-4", 8, /^A frictionless linkage doubles force\. What happens to the work/, q => {
    setPrompt("st-tr-4#8", q, "An ideal linkage doubles force at this position, with no change in stored or kinetic energy. For a small motion, how does its output work compare with its input work?");
    q.why = "The output force doubles and the output moves half as far, so output work equals input work. Doubling or halving the work omits one factor. The ideal work balance is independent of pin size.";
  });
  // st-tr-4#9 · major
  // 150(0.400/0.040)(0.050/0.025) = 3000 N
  qfix("st-tr-4", 9, /^Exam style: on the bolt cutter shown, 150 N at the handle drives/, q => {
    setPrompt("st-tr-4#9", q, "An ideal bolt cutter has two levers. A 150 N hand force with a 400 mm moment arm drives a link at a 40 mm arm. The link drives the second lever with a 50 mm arm, and the jaw has a 25 mm arm. What is the cutting force Q?");
  });
  // st-tr-4/card0 · major
  rc98("st-tr-4", 0, {
    p: [
      {"t": "p", "x": "Pliers with a longer hand moment arm than jaw moment arm multiply the grip force."},
      {"t": "p", "x": "Levers and pins let these **machines** change a force’s size or direction."},
    ],
  });
  // st-tr-4/card1 · major
  rc98("st-tr-4", 1, {
    p: [
      {"t": "p", "x": "Take one half of the pliers and cut at the pin."},
      {"t": "eq", "eq": "Q = F b / a", "cap": "moments about the pin · negligible friction"},
      {"t": "p", "x": "$b$ and $a$ are the perpendicular moment arms of hand and jaw forces. Reducing $a$ with $F$ and $b$ fixed makes grip [[larger]]."},
    ],
  });
  // st-tr-4/card2 · major
  rc98("st-tr-4", 2, {
    p: [
      {"t": "p", "x": "For this ideal lever, $b/a$ is the **mechanical advantage**."},
      {"t": "take", "x": "For a small motion, the hand moves farther than the jaw by the same ratio. Input work equals output work."},
    ],
    g: {"at": 1, "q": "Does a machine that multiplies force create energy?", "o": [["No: it trades distance", 1, "Ideally the work in, F times its distance, equals the work out."], ["Yes: more force comes out", 0, "The output moves proportionally less, so no energy is gained."]]},
  });

  // Distributed loads
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #1: 300 × 6.0 = 1800 N
     #2: 900 × 4.0/2 = 1800 N
     #3: 2 × 4.0/3 = 2.667 m
  */
  // st-dl-1#0 · major
  qfix("st-dl-1", 0, /^What does the area under a load-per-metre graph give\?/, q => {
    q.why = "Multiplying load per metre by length gives a resultant force in N. A moment also needs a lever arm, and pressure is force per area. The graph can include loading beyond the beam’s own weight.";
  });
  // st-dl-1#2 · major
  // Python: .5*900*4.0 = 1800 N.
  qfix("st-dl-1", 2, /^A load rises from zero at A to 900 N\/m at B over 4\.0 m\. What is/, q => {
    setPrompt("st-dl-1#2", q, "A load rises linearly from zero at A to 900 N/m at B over 4.0 m. What is the resultant force?");
  });
  // st-dl-1#3 · major
  // Python: 2*4.0/3 = 2.666667 m.
  qfix("st-dl-1", 3, /^For the same load \(zero at A, 900 N\/m at B, 4\.0 m\), how far from/, q => {
    setPrompt("st-dl-1#3", q, "A triangular load rises from zero at A to 900 N/m at B over 4.0 m. How far from A does its resultant act?");
  });
  // st-dl-1#4 · major
  // Python: 1/2 = 0.500, 2/3 = 0.6667.
  qfix("st-dl-1", 4, /^Simply supported beam AB\. Two loads, each over the whole span,/, q => {
    q.why = "The uniform resultant acts halfway along the beam and puts one half of the total on B. The triangular resultant acts two thirds of the span from A, so B takes two thirds. The larger lever arm gives a larger, nonzero reaction at B.";
  });
  // st-dl-1#5 · major
  qfix("st-dl-1", 5, /^A student replaces a distributed load with its resultant and/, q => {
    q.why = "The resultant matches the total force and moment on the whole beam. A cut inside the loaded span sees only the load on the section you kept, so substituting a point load can change the bending moment at that cut.";
  });
  // st-dl-1#8 · critical
  // Python: R = .5*600*3 = 900 N, x = 2*3/3 = 2.00 m, R_B = 900*2/3 = 600 N.
  qfix("st-dl-1", 8, /^A student finds the reaction at B for 600 N\/m at B falling to/, q => {
    setPrompt("st-dl-1#8", q, "A simply supported beam AB carries a triangular load over its 3.0 m span, from zero at A to 600 N/m at B. A student finds the reaction at B. Which line first goes wrong?");
  });
  // st-dl-1#9 · major
  // Python: 2.0/2 = 1.00 m.
  qfix("st-dl-1", 9, /^A 2\.0 m shelf is evenly loaded with books\. Where does the/, q => {
    q.why = "Equal lengths carry equal load, which places the resultant 1.00 m from either end. Placing it at an end would concentrate the load there. The one-third offset is for a triangular load.";
    q.wrong[0] = "At the left end";
    q.wrong[1] = "One third of the shelf length from an end";
  });
  // st-dl-1/card1 · major
  // Python: 500*4.0 = 2000 N.
  rc98("st-dl-1", 1, {
    p: [
      {"t": "p", "x": "For equilibrium, one force can stand in for the whole spread."},
      {"t": "eq", "eq": "R = area under w", "cap": "parallel forces · whole-beam equilibrium"},
      {"t": "vt", "l": "uniform 500 N/m over 4.0 m", "v": "2000", "u": "N"},
    ],
  });
  // st-dl-1/card2 · major
  rc98("st-dl-1", 2, {
    p: [
      {"t": "p", "x": "Now the load rises in a straight line from zero at one end to $w$ at the other: a **triangle**."},
      {"t": "take", "x": "R = wL/2, acting L/3 from the **heavy** end, at the centroid of the triangle."},
    ],
    g: {"at": 1, "q": "Where does the resultant of a triangular load act?", "o": [["Nearer the heavy end", 1, "More load sits there, so the balance point moves that way: L/3 from it."], ["At the middle", 0, "A symmetric load would give the midpoint. This triangle puts more load nearer the heavy end."]]},
  });
  // st-dl-1/card4 · major
  // Python: A_r = 200*3 = 600 N, A_t = (800-200)*3/2 = 900 N, R = 1500 N, x = (600*1.5+900*2)/1500 = 1.800 m.
  rc98("st-dl-1", 4, {
    p: [
      {"t": "p", "x": "A parallel load rises linearly from 200 to 800 N/m over 3.0 m. Split it into a rectangle and a triangle. Measure from the light end."},
      {"t": "step", "f": "R = 200×3 + 600×3/2", "v": "1500", "u": "N"},
      {"t": "step", "f": "x = (600×1.5 + 900×2.0) / 1500", "v": "1.80", "u": "m", "fin": 1},
    ],
  });
  // st-dl-1/card5 · major
  rc98("st-dl-1", 5, {
    p: [
      {"t": "p", "x": "The single force preserves total force and moment. It gives the same support reactions when equilibrium determines them."},
      {"t": "p", "x": "To find forces inside the beam, make a cut and use the load on the section you [[keep]]."},
    ],
  });

  // Centroids of composite areas
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: [(0.020 × 0.080)(0.040) + (0.100 × 0.020)(0.090)]/0.00360, converted from m = 67.78 mm
     #4: [(0.020 × 0.120)(0.010) + (0.100 × 0.020)(0.070)]/0.00440, converted from m = 37.27 mm
     #5: [0.000100(0) + 0.000300(0.100)]/0.000400, converted from m = 75 mm
  */
  // st-dl-2#0 · major
  qfix("st-dl-2", 0, /^What goes into x̄ = Σ\(Ax\)\/ΣA for each part\?/, q => {
    q.why = "Use each part’s area as its weight and its centroid coordinate from one shared origin. Width and perimeter measure lengths, and the left edge does not locate the part’s centroid. A plain average would give all parts equal weight.";
  });
  // st-dl-2#1 · major
  qfix("st-dl-2", 1, /^A uniform rectangular plate has a hole to the right of its/, q => {
    q.why = "Removing area on the right subtracts its positive first moment about the plate’s old centre. The remaining centroid shifts left, away from the hole’s centre.";
  });
  // st-dl-2#2 · major
  qfix("st-dl-2", 2, /^A rectangle with a symmetric notch cut at the top centre: where/, q => {
    q.why = "Left and right portions mirror one another, so their first moments cancel about the symmetry line. This determines the horizontal position without dimensions.";
  });
  // st-dl-2#6 · major
  qfix("st-dl-2", 6, /^Put the steps for a composite centroid in order\./, q => {
    q.items = ["Mark one origin on the full shape", "Split the marked shape into simple parts", "Find each part's area and centroid in those coordinates", "Sum A·x and A", "Divide the sum of A·x by the total area"];
    setPrompt("st-dl-2#6", q, "Order this coordinate-first workflow for a composite centroid.");
  });
  // st-dl-2#9 · major
  qfix("st-dl-2", 9, /^A uniform flat part's centre of gravity and its area centroid/, q => {
    setPrompt("st-dl-2#9", q, "In uniform gravity, a flat part has uniform thickness and density. How does the projection of its centre of gravity onto the part’s plane compare with its area centroid?");
    q.why = "Equal areas have equal weight, so both coordinates come from the same area-weighted average. Their positions coincide in the plane for any outline, including shapes other than squares.";
  });
  // st-dl-2/card0 · major
  rc98("st-dl-2", 0, {
    p: [
      {"t": "p", "x": "Cut a rectangle from uniform card. It balances where the diagonals meet, at its **centroid**."},
      {"t": "p", "x": "Beam sections, gate faces and brackets all need it."},
    ],
  });
  // st-dl-2/card2 · major
  rc98("st-dl-2", 2, {
    p: [
      {"t": "eq", "eq": "x̄ = Σ(A x) / ΣA", "cap": "x = each part's own centroid · same for ȳ"},
      {"t": "p", "x": "Use parts that do not overlap. Measure every coordinate from the [[same]] origin."},
    ],
  });
  // st-dl-2/card4 · major
  // Python: A_h = pi*(.040/2)**2 = 0.001256637 m², x = (.020*.100-A_h*.150)/(.020-A_h) = .09664778 m.
  rc98("st-dl-2", 4, {
    p: [
      {"t": "p", "x": "A hole counts as **negative area**. A 200 × 100 mm plate has a circular hole 40.0 mm in diameter. Its centre is 150 mm from the left edge."},
      {"t": "step", "f": "x̄ = (20000·100 − 1257·150) / 18743", "v": "96.6", "u": "mm", "fin": 1},
      {"t": "p", "x": "The centroid moves away from the hole."},
    ],
  });

  // Area moment of inertia
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 0.040(0.100)³/12, converted from m⁴ = 3.333e+06 mm⁴
     #4: 6.670×10⁻⁸ + 0.00200(0.0600)², converted from m⁴ = 7.267e+06 mm⁴
     #9: 0.020(0.080)³/12 + 0.00160(0.040 − ȳ)² + 0.100(0.020)³/12 + 0.00200(0.090 − ȳ)², with ȳ = 0.0678 m, converted from m⁴ = 3.142e+06 mm⁴
  */
  // st-dl-3#0 · major
  qfix("st-dl-3", 0, /^Why is a plank stiffer on edge than flat\?/, q => {
    q.why = "Turning the same rectangular plank on edge sends more of its area farther from the bending axis. The second moment weights that distance squared. The plank keeps the same area, material and length.";
  });
  // st-dl-3#1 · major
  // Python: (1*2**3/12)/(1*1**3/12) = 8.
  // Python: 2**1,2**2,2**3,2**4 = 2,4,8,16.
  qfix("st-dl-3", 1, /^Doubling the height h of a rectangle \(same width\) multiplies I/, q => {
    setPrompt("st-dl-3#1", q, "About the centroidal axis parallel to width b, what happens to a rectangle’s I when you double its height h and keep b fixed?");
    q.why = "The factor is 2³ = 8 because I = bh³/12 about this axis. A factor of 2 would be linear, 4 would be quadratic, and 16 would use a fourth power.";
  });
  // st-dl-3#2 · major
  // Python: (2*1**3/12)/(1*1**3/12) = 2.
  // Python: 2**3 = 8, 2**2 = 4, 2**.5 = 1.414214.
  qfix("st-dl-3", 2, /^Doubling the width b \(same height\) multiplies I by…/, q => {
    setPrompt("st-dl-3#2", q, "About the centroidal axis parallel to width b, what happens to a rectangle’s I when you double b and keep its height h fixed?");
    q.why = "Width enters linearly, so I doubles. A factor of 8 cubes the width ratio, 4 squares it, and 1.41 takes its square root.";
  });
  // st-dl-3#5 · critical
  qfix("st-dl-3", 5, /^Where is an I-beam's material mostly placed, and why\?/, q => {
    setPrompt("st-dl-3#5", q, "Why do the flanges sit far from an I-beam’s horizontal centroidal axis?");
    q.ans = "Their distance gives their area a large contribution to I";
    q.why = "Distance from the axis enters squared. Area closer in contributes less, equal areas can give different I, and moving the flanges leaves the material’s modulus the same.";
    q.wrong[0] = "Area contributes most when it is close to the axis";
    q.wrong[1] = "Placement has no effect if the total area stays the same";
    q.wrong[2] = "Their position changes the material’s modulus";
  });
  // st-dl-3#6 · major
  // Python: b*h**3/12 gives 5.333e4, 2.133e5 and 8.533e5 mm⁴.
  qfix("st-dl-3", 6, /^Rank by I about the horizontal axis, smallest first \(same area\)\./, q => {
    setPrompt("st-dl-3#6", q, "Rank these equal-area rectangles by I about each horizontal centroidal axis, smallest first. Dimensions are in mm.");
  });
  // st-dl-3/card2 · major
  // Python: .080*.020**3/12 = 5.333e-8 m⁴; .020*.080**3/12 = 8.533e-7 m⁴.
  rc98("st-dl-3", 2, {
    p: [
      {"t": "eq", "eq": "I = b h^3 / 12", "cap": "rectangle · centroidal axis parallel to b · h perpendicular to axis"},
      [{"t": "pc", "l": "Flat", "c": "b 80, h 20 mm", "v": "53 300 mm⁴"}, {"t": "pc", "l": "On edge", "c": "b 20, h 80 mm", "v": "853 000 mm⁴"}],
    ],
  });
  // st-dl-3/card5 · major
  // Python: 2*(.100*.010**3/12+(.100*.010)*.095**2)+.010*.180**3/12 = 2.292667e-5 m⁴. Area = .003800 m², so square I = .0038**2/12 = 1.203333e-6 m⁴.
  rc98("st-dl-3", 5, {
    p: [
      {"t": "p", "x": "A symmetric I-section has two 100 × 10 mm flanges and a 10 × 180 mm web. About its horizontal centroidal axis, $I = 22.9 × 10^6$ mm⁴. A solid square of the same area has $I = 1.20 × 10^6$ mm⁴."},
      {"t": "take", "x": "That is why beams are I-shaped: flanges sit [[far]] from the axis. How much load a section can take still depends on its material and what it's rated for."},
    ],
  });

  // Fluid pressure on walls and gates
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 1000 × 9.81 × 5.0, converted from Pa = 49.05 kPa
     #4: (1000 × 9.81 × 1.5²/2) × 4.0, converted from N = 44.15 kN
     #9: (1000 × 9.81 × 2.4²/2) × 1.2 × (2/3), converted from N = 22.6 kN
  */
  // st-dl-4#0 · critical
  qfix("st-dl-4", 0, /^How does water pressure on a wall vary with depth\?/, q => {
    setPrompt("st-dl-4#0", q, "How does gauge pressure in still water vary with depth below an open surface?");
    q.why = "In still water at constant density, gauge pressure is ρgh. It starts at zero and increases linearly, so it neither stays flat nor falls. Squared depth applies to total force on a fixed-width wall.";
  });
  // st-dl-4#1 · major
  // Python: 1 - (2/3) = 0.3333, measuring fraction of height above bottom.
  qfix("st-dl-4", 1, /^Where does the total water force act on a vertical rectangular/, q => {
    setPrompt("st-dl-4#1", q, "A vertical rectangular wall has still water up to its top on one side and air on the other. Where does the net water force act?");
    q.why = "The pressure triangle is widest at the bottom. Its centroid is one third above the bottom. Halfway up fits a uniform load, the bottom is too low, and one third below the top measures from the wrong end.";
  });
  // st-dl-4#2 · critical
  // Python: 2**2 = 4 at constant width and fluid density.
  // Python: 2**2 = 4; 2**3 = 8.
  qfix("st-dl-4", 2, /^Water depth against a wall doubles\. The total force becomes…/, q => {
    setPrompt("st-dl-4#2", q, "Still water is twice as deep against the same vertical rectangular wall. Its width is fixed and the other side is open to air. What happens to the water force?");
    q.why = "Average gauge pressure and wetted area both double, so force quadruples. Doubling counts only one of those factors. A factor of eight fits the base moment, which also picks up a doubled lever arm. Force cannot stay the same as both its factors grow.";
  });
  // st-dl-4#3 · major
  // 1000×9.81×5.0 = 49 050 Pa = 49.05 kPa
  qfix("st-dl-4", 3, /^What is the gauge pressure 5\.0 m below the surface of still/, q => {
    setPrompt("st-dl-4#3", q, "What is the gauge pressure 5.0 m below the surface of still water, in kPa? Use ρ = 1000 kg/m³ and g = 9.81 m/s².");
  });
  // st-dl-4#4 · major
  // Python: 1000*9.81*1.5**2*4.0/2 = 44145 N = 44.145 kN.
  qfix("st-dl-4", 4, /^A tank wall 4\.0 m wide holds water 1\.5 m deep\. What total force/, q => {
    setPrompt("st-dl-4#4", q, "A vertical rectangular tank wall is 4.0 m wide, with still water 1.5 m deep on one side and air on the other. What is the net horizontal force, in kN? Use ρ = 1000 kg/m³ and g = 9.81 m/s².");
  });
  // st-dl-4#7 · major
  // Python: 2*2/3 = 1.3333 m below hinge, 29.4*(2*2/3)/2 = 19.6 kN.
  qfix("st-dl-4", 7, /^A student finds the stop force at the bottom of a gate hinged at/, q => {
    setPrompt("st-dl-4#7", q, "A vertical gate is 2.0 m high, hinged at the top and held by a horizontal stop at the bottom. Still water reaches the top and the resultant is 29.4 kN. Which line first goes wrong in the calculation?");
  });
  // st-dl-4#8 · major
  qfix("st-dl-4", 8, /^Why are dams built thicker at the bottom\?/, q => {
    setPrompt("st-dl-4#8", q, "Why is a gravity dam generally built thicker at the bottom?");
    q.why = "Water pressure increases down the wetted face, and the base resists the overturning moment. The standard calculation uses constant water density and integrates pressure over the whole wetted face.";
  });
  // st-dl-4#9 · major
  // Python: F = 1000*9.81*2.4**2*1.2/2 = 33903.36 N, S = F*2/3 = 22602.24 N.
  qfix("st-dl-4", 9, /^Exam style: the gate shown is 2\.4 m high and 1\.2 m wide, hinged/, q => {
    setPrompt("st-dl-4#9", q, "A vertical rectangular gate is 2.4 m high and 1.2 m wide, hinged at the top and held by a horizontal stop at the bottom. Still water reaches the top on one side, with air on the other. What force does the stop provide, in kN?");
  });
  // st-dl-4/card2 · major
  rc98("st-dl-4", 2, {
    p: [
      {"t": "p", "x": "On a vertical wall of constant width, the water load per metre forms a triangle, starting at zero gauge pressure at the surface."},
      {"t": "take", "x": "The resultant acts a third of the water depth above the **bottom** (two thirds of the way down)."},
    ],
    g: {"at": 1, "q": "At what depth does the total force act?", "o": [["Two thirds of the depth", 1, "The pressure triangle's centroid is a third up from the bottom."], ["Half the depth", 0, "That would need the same pressure at every depth."]]},
  });
  // st-dl-4/card3 · major
  // 1000×9.81×3.0²×2.0/2 = 88 290 N = 88.29 kN. The pressure resultant is 3.0/3 = 1.00 m above the bottom.
  rc98("st-dl-4", 3, {
    p: [
      {"t": "eq", "eq": "F = ρ g h^2 b / 2", "cap": "vertical rectangle · still water on one side, air on the other · width b, depth h"},
      {"t": "step", "f": "3.0 m deep, 2.0 m wide: 88 290 N ≈", "v": "88.3", "u": "kN", "fin": 1},
      {"t": "take", "x": "It acts 1.0 m above the bottom."},
    ],
  });
  // st-dl-4/card4 · major
  // Python: F = 1000*9.81*2**2*1.5/2 = 29430 N, S = F*2/3 = 19620 N, hinge = F-S = 9810 N.
  rc98("st-dl-4", 4, {
    p: [
      {"t": "p", "x": "A vertical gate is 2.0 m high and 1.5 m wide. Still water reaches its top hinge, with air behind it. A horizontal stop holds the bottom. Ignore gate weight."},
      {"t": "step", "f": "F = 1000·9.81·2²·1.5 / 2", "v": "29.4", "u": "kN"},
      {"t": "step", "f": "stop: S(2.0) = F(2.0 − 0.667)", "v": "19.6", "u": "kN", "fin": 1},
      {"t": "p", "x": "The hinge takes the rest, 9.81 kN. The force acts below mid-height, so the bottom support carries [[more]]."},
    ],
  });
  // st-dl-4/card5 · major
  // For F = ρgbh²/2, F(2h)/F(h) = 2² = 4.
  rc98("st-dl-4", 5, {
    p: [
      {"t": "p", "x": "For the same vertical wall width and water density, [[double]] the water depth and the force grows **four** times."},
      {"t": "take", "x": "Its moment about the base grows eight times. Compare these loads with what the gate and hinges are rated for."},
    ],
  });

  // Internal forces at a cut
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 600(4.0 − 1.0)/4.0 = 450 N
     #4: 450(2.0) − 600(2.0 − 1.0) = 300 N·m
     #5: 450 − 600 = -150 N
  */
  // st-vm-1#0 · major
  qfix("st-vm-1", 0, /^What does a cut face in a beam supply in 2D\?/, q => {
    q.why = "A planar beam cut can transmit N along the beam, V across it, and a bending couple M. A lone normal force misses shear and turning. A lone moment misses both forces. Two normal forces still miss the transverse force and bending couple.";
  });
  // st-vm-1#1 · major
  qfix("st-vm-1", 1, /^Positive bending moment in this course means the beam…/, q => {
    q.why = "Positive M is sagging and stretches the bottom fibres. Hogging stretches the top. Tension through the whole depth is axial tension, and twisting is torsion.";
  });
  // st-vm-1#2 · major
  qfix("st-vm-1", 2, /^Are the internal forces the same everywhere along a loaded beam\?/, q => {
    q.ans = "No. They can vary with the cut location.";
    setPrompt("st-vm-1#2", q, "Must the internal forces have the same values at every cut in a loaded beam?");
    q.why = "A cut sees the loads and reactions on the piece you keep. Their forces and lever arms can change with position, so a beam need not have one value or a fixed moment. Steel does not change that equilibrium.";
  });
  // st-vm-1#3 · major
  // R_A = 600(4−1)/4 = 450 N; V(0.60) = R_A = 450 N.
  qfix("st-vm-1", 3, /^For the beam shown \(600 N at 1\.0 m on a 4\.0 m span\), what is V/, q => {
    setPrompt("st-vm-1#3", q, "A simply supported beam carries 600 N downward at 1.0 m from A on a 4.0 m span. What is V at a cut 0.60 m from A?");
  });
  // st-vm-1#4 · major
  // R_A = 600(4−1)/4 = 450 N; M(2) = 450(2)−600(2−1) = 300 N·m.
  qfix("st-vm-1", 4, /^For the beam shown, what is the bending moment at the cut 2\.0 m/, q => {
    setPrompt("st-vm-1#4", q, "A simply supported beam carries 600 N downward at 1.0 m from A on a 4.0 m span. What is the bending moment at a cut 2.0 m from A?");
  });
  // st-vm-1#5 · major
  // R_A = 600(4−1)/4 = 450 N; V(3) = 450−600 = −150 N.
  qfix("st-vm-1", 5, /^For the beam shown, what is V at 3\.0 m from A, with its sign\?/, q => {
    setPrompt("st-vm-1#5", q, "A simply supported beam carries 600 N downward at 1.0 m from A on a 4.0 m span. What is V at a cut 3.0 m from A, with its sign?");
  });
  // st-vm-1#6 · major
  qfix("st-vm-1", 6, /^Put the method for internal forces in order\./, q => {
    setPrompt("st-vm-1#6", q, "Use a reactions-first method. Put the steps for finding the internal forces at a specified cut in order.");
    q.why = "Find the reactions for the whole beam first in this method. Then choose the cut, draw one piece with its internal resultants and apply equilibrium to it.";
  });
  // st-vm-1#7 · major
  qfix("st-vm-1", 7, /^Match each term to its meaning\./, q => {
    q.why = "N acts along the beam, V crosses the cut and M bends the beam. Opposite cut faces exert equal and opposite forces and moments on each other.";
  });
  // st-vm-1#9 · major
  qfix("st-vm-1", 9, /^A horizontal beam carries only vertical loads on a pin and/, q => {
    setPrompt("st-vm-1#9", q, "A horizontal beam with a pin support and a roller on a level floor carries only vertical loads. What is N along the beam?");
    q.why = "With a vertical roller reaction, horizontal equilibrium gives zero axial reaction at the pin, so N = 0. Total vertical load and V come from vertical balance. Dividing M by a length does not establish an axial force.";
  });
  // st-vm-1/card3 · major
  // R_A = 600(4−1)/4 = 450 N; V = 450−600 = −150 N; M = 450×2−600×1 = 300 N·m.
  rc98("st-vm-1", 3, {
    p: [
      {"t": "p", "x": "A simply supported 4.0 m beam carries 600 N downward, 1.0 m from A. R_A = 450 N. Cut at 2.0 m and keep the left piece."},
      {"t": "step", "f": "V = 450 − 600", "v": "−150", "u": "N"},
      {"t": "step", "f": "M = 450(2.0) − 600(1.0)", "v": "300", "u": "N·m", "fin": 1},
      {"t": "take", "x": "Moments taken at the cut, so N and V [[drop]] out of that equation."},
    ],
  });

  // Shear and moment diagrams
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: [900(6.0 − 2.0) + 300(6.0 − 4.0)]/6.0 − 900 = -200 N
     #4: 700(2.0) = 1400 N·m
     #9: 600(6.0 − 2.0)(2.0)/6.0 = 800 N·m
  */
  // st-vm-2#0 · major
  qfix("st-vm-2", 0, /^What happens to the shear diagram at a downward point load\?/, q => {
    q.why = "A downward point force makes V jump down. An upward force makes it jump up. A distributed load produces a slope, and no change would omit the point force.";
  });
  // st-vm-2#1 · critical
  qfix("st-vm-2", 1, /^With only point loads, what shape is M between them\?/, q => {
    q.ans = "A sloping straight line";
    setPrompt("st-vm-2#1", q, "Between point forces, a span has nonzero shear and no distributed load or applied couple. What shape is the moment diagram there?");
    q.why = "V is constant and nonzero, so M has a constant nonzero slope. A flat moment diagram would need zero shear. A parabola or circular arc would have changing slope.";
  });
  // st-vm-2#2 · critical
  // For equal downward point loads P at a and L−a, R_A = R_B = P and V = P−P = 0 between the loads. M = Pa throughout the plateau.
  qfix("st-vm-2", 2, /^Where does M reach its peak on a simply supported beam with/, q => {
    q.ans = "Where V changes from positive to negative (possibly across a zero-shear stretch)";
    setPrompt("st-vm-2#2", q, "A simply supported beam carries downward loads with no applied couples. Where is M largest?");
    q.why = "M rises for positive V, stays flat for zero V, and falls for negative V. Midspan and the largest load need not be where this happens. The simple ends have zero moment.";
  });
  // st-vm-2#3 · major
  // R_B = (900×2+300×4)/6 = 500 N; R_A = 1200−500 = 700 N; V = 700−900 = −200 N.
  qfix("st-vm-2", 3, /^The beam shown spans 6\.0 m with 900 N at 2\.0 m and 300 N at 4\.0/, q => {
    setPrompt("st-vm-2#3", q, "A simply supported beam spans 6.0 m and carries downward loads of 900 N at 2.0 m from A and 300 N at 4.0 m. What is V between the loads, with its sign?");
  });
  // st-vm-2#4 · major
  // R_A = 900+300−(900×2+300×4)/6 = 700 N; V becomes negative at x=2.0 m; M_max = 700×2 = 1400 N·m.
  qfix("st-vm-2", 4, /^For the beam shown, what is the largest bending moment\?/, q => {
    setPrompt("st-vm-2#4", q, "A simply supported beam spans 6.0 m and carries downward loads of 900 N at 2.0 m from A and 300 N at 4.0 m. What is the largest bending moment?");
  });
  // st-vm-2#5 · major
  qfix("st-vm-2", 5, /^Put drawing the diagrams in order\./, q => {
    setPrompt("st-vm-2#5", q, "For a simply supported beam with no end couples, put the shear-first diagram method in order.");
  });
  // st-vm-2#6 · major
  qfix("st-vm-2", 6, /^Match each feature\./, q => {
    q.pairs = [["point load", "jump in V"], ["V positive", "M rising"], ["V goes from positive to negative", "maximum M"], ["pin or roller end", "M = 0"]];
    setPrompt("st-vm-2#6", q, "Match the diagram features for a simply supported beam with downward loads and no applied couples.");
    q.why = "Point forces jump V. Positive shear increases M. Going from positive to negative shear caps that rise. Simple ends with no applied couple have zero moment.";
  });
  // st-vm-2#7 · critical
  // R_A = R_B = 600/2 = 300 N; V changes from +300 N to 300−600 = −300 N.
  qfix("st-vm-2", 7, /^A student draws V for 600 N at mid-span of a 4 m beam\. Which/, q => {
    setPrompt("st-vm-2#7", q, "A simply supported 4.0 m beam carries a 600 N downward load at midspan. Which line first goes wrong?");
  });
  // st-vm-2#8 · major
  qfix("st-vm-2", 8, /^V is positive on a stretch of beam\. What is M doing there\?/, q => {
    q.why = "Positive V makes M increase. Negative V would make it fall, zero V would hold M constant (not necessarily at zero), and a concentrated couple could jump the moment diagram.";
  });
  // st-vm-2/card2 · major
  // R_B = (900×2+300×4)/6 = 500 N; R_A = 700 N. Successive shear values are 700, −200, −500, 0 N.
  rc98("st-vm-2", 2, {
    p: [
      {"t": "p", "x": "A simply supported 6.0 m beam carries 900 N down at 2.0 m and 300 N down at 4.0 m. R_A = 700 N, R_B = 500 N."},
      {"t": "tbl", "head": ["$x (m)$", "$V (N)$"], "rows": [["0 to 2", "+700"], ["2 to 4", "−200"], ["4 to 6", "−500"]]},
      {"t": "take", "x": "At B, R_B = 500 brings V back to zero: a built-in check."},
    ],
  });
  // st-vm-2/card4 · major
  // R_A = 1600−(600×1+500×3+500×4)/6 = 916.6667 N. M(1) = 916.6667 N·m; M(3) = 916.6667×3−600×2 = 1550 N·m.
  rc98("st-vm-2", 4, {
    p: [
      {"t": "p", "x": "A simply supported 6.0 m beam has downward loads of 600 N at 1.0 m, 500 N at 3.0 m and 500 N at 4.0 m."},
      {"t": "take", "x": "M peaks at 3.0 m (1550 N·m) where V goes from positive to negative. Under the biggest load, M is 917 N·m."},
    ],
    g: {"at": 1, "q": "Where is the largest moment?", "o": [["Where V changes sign", 1, "M grows while V is positive and falls once V turns negative."], ["Under the biggest load", 0, "The load's size alone doesn't decide it; the reactions and other loads matter."]]},
  });
  // st-vm-2/card5 · major
  rc98("st-vm-2", 5, {
    p: [
      {"t": "p", "x": "With only point loads, M is a chain of straight segments, kinked at each load."},
      {"t": "take", "x": "The [[steeper]] the moment line, the larger the shear magnitude."},
    ],
  });

  // Load, shear and moment relations
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 400(6.0)²/8 = 1800 N·m
     #4: 400(3.0)(6.0 − 1.5)/6.0 = 900 N
     #5: 900/400 = 2.25 m
     #9: 900(900/400)/2 = 1012 N·m
  */
  // st-vm-3#0 · major
  qfix("st-vm-3", 0, /^What is the slope of the moment diagram equal to\?/, q => {
    setPrompt("st-vm-3#0", q, "On a smooth part of the moment diagram, what is its slope equal to?");
    q.why = "The slope of M is V. The load w sets the slope of V. A support reaction is an external force that can jump V. M has zero slope only where V is zero.";
  });
  // st-vm-3#1 · major
  qfix("st-vm-3", 1, /^Under no load between two supports, what does V do\?/, q => {
    q.why = "Without distributed or point forces on the stretch, V stays constant. A downward slope needs distributed load, a parabola needs linearly varying load and a drop needs a downward point force.";
  });
  // st-vm-3#2 · major
  qfix("st-vm-3", 2, /^Where a uniform load starts on a beam, the shear diagram…/, q => {
    setPrompt("st-vm-3#2", q, "Where a downward uniform load starts on a beam, with no point force there, the shear diagram…");
    q.why = "The downward distributed load makes the shear slope negative. Only a point force jumps V up or down. Starting a distributed load does not reset the shear to zero.";
  });
  // st-vm-3#4 · major
  // Resultant = 400×3 = 1200 N at 1.5 m from A; R_A = 1200(6−1.5)/6 = 900 N.
  qfix("st-vm-3", 4, /^On a 6\.0 m beam, 400 N\/m covers the first 3\.0 m from A\. What is/, q => {
    setPrompt("st-vm-3#4", q, "On a 6.0 m simply supported beam, 400 N/m acts downward over the first 3.0 m from A. What is the reaction at A?");
  });
  // st-vm-3#5 · major
  // R_A = (400×3)(6−1.5)/6 = 900 N; V is 900−400x in the loaded region, so x = 2.250 m.
  qfix("st-vm-3", 5, /^For the beam shown, how far from A does the shear cross zero\?/, q => {
    setPrompt("st-vm-3#5", q, "A 6.0 m simply supported beam carries 400 N/m downward over its first 3.0 m from A. How far from A does the shear cross zero?");
  });
  // st-vm-3#6 · major
  // PL/4 or wL²/8 yields 300, 400, 600 and 1200 N·m.
  qfix("st-vm-3", 6, /^Rank these by the largest moment, smallest first: 4 m simply/, q => {
    setPrompt("st-vm-3#6", q, "Rank the largest bending moments from smallest to largest on a 4.0 m simply supported beam. All loads act downward and each uniform load covers the full span.");
  });
  // st-vm-3#7 · major
  qfix("st-vm-3", 7, /^Match each condition to what the diagrams do\./, q => {
    q.pairs = [["no load", "V flat, M straight"], ["uniform load", "V sloped, M parabola"], ["point load", "V jumps, M kinks"], ["V = 0", "M has zero slope"]];
    setPrompt("st-vm-3#7", q, "Match each condition to its diagram features on stretches with no applied couples.");
    q.why = "No load keeps V flat and M linear. A uniform load gives linear V and quadratic M. A point force jumps V, which kinks M. Zero V makes the slope of M zero.";
  });
  // st-vm-3/card0 · major
  rc98("st-vm-3", 0, {
    p: [
      {"t": "p", "x": "Uniform snow on a beam gives no single point where V jumps. Between the supports, V slopes down steadily."},
      {"t": "p", "x": "Two slope rules connect load, shear and moment."},
    ],
  });
  // st-vm-3/card1 · major
  rc98("st-vm-3", 1, {
    p: [
      {"t": "eq", "eq": "dV/dx = −w", "cap": "between point forces · w downward positive"},
      {"t": "eq", "eq": "dM/dx = V", "cap": "no applied couples · slope of M is the shear"},
      {"t": "p", "x": "Read them as: where the load is heavier, V falls [[faster]]."},
    ],
  });
  // st-vm-3/card3 · major
  // R_A = R_B = (300×4)/2 = 600 N; x = 600/300 = 2.00 m; M_max = 600×2/2 = 600 N·m.
  rc98("st-vm-3", 3, {
    p: [
      {"t": "p", "x": "A simply supported 4.0 m beam carries 300 N/m downward over the full span. R_A = R_B = 600 N."},
      {"t": "step", "f": "V(x) = 600 − 300x, zero at x =", "v": "2.0", "u": "m"},
      {"t": "step", "f": "M_max = area of V triangle = 600×2 / 2", "v": "600", "u": "N·m", "fin": 1},
      {"t": "take", "x": "Matches wL²/8 = 300 × 4² / 8."},
    ],
  });
  // st-vm-3/card4 · major
  rc98("st-vm-3", 4, {
    p: [
      {"t": "p", "x": "**Area method:** between point forces and couples, V changes by minus the area under w. M changes by the area under the [[shear]] diagram."},
      {"t": "take", "x": "With piecewise constant w, rectangles and triangles give the areas."},
    ],
  });
  // st-vm-3/card5 · major
  rc98("st-vm-3", 5, {
    p: [
      {"t": "tbl", "head": ["load", "V", "M"], "rows": [["none", "flat", "straight"], ["point", "jump", "kink"], ["uniform", "sloped", "parabola"]]},
      {"t": "p", "x": "On a uniformly loaded stretch, V is linear and M is [[quadratic]]."},
    ],
  });

  // Cantilevers and overhangs
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 500(2.0) = 1000 N·m
     #4: 200(1.5)²/2 = 225 N·m
     #8: 300(6.0 − 4.0)²/2 = 600 N·m
  */
  // st-vm-4#0 · critical
  // For x measured from the wall, M(x) = −P(L−x); M(0) = −PL and M(L) = 0.
  qfix("st-vm-4", 0, /^Where is the bending moment largest in a tip-loaded cantilever\?/, q => {
    setPrompt("st-vm-4#0", q, "Where is the bending moment magnitude largest in a cantilever with a downward tip load?");
    q.why = "The load has its longest lever arm at the fixed end, half that arm at midspan and zero arm at the tip. The changing arm means the moment varies along the beam.";
  });
  // st-vm-4#1 · major
  qfix("st-vm-4", 1, /^A negative moment over a support means the beam there…/, q => {
    q.why = "Negative M is hogging, which stretches the top fibres. Sagging stretches the bottom. A nonzero moment creates bending stress, so this is neither stress-free nor pure shear.";
  });
  // st-vm-4#2 · major
  qfix("st-vm-4", 2, /^A support reaction comes out negative on an overhanging beam\./, q => {
    setPrompt("st-vm-4#2", q, "Take upward reactions as positive. A support reaction comes out negative on an overhanging beam. What does that mean?");
    q.why = "The negative sign reverses the assumed upward reaction. The external load can still point down. The support is needed to maintain this equilibrium, but a roller that can only push up would lose contact.";
  });
  // st-vm-4#5 · major
  // Absolute P L values are 100, 150, 300 and 500 N·m.
  qfix("st-vm-4", 5, /^Rank by wall moment, smallest first: cantilever with a tip load\./, q => {
    setPrompt("st-vm-4#5", q, "Rank by wall moment magnitude, smallest first, for cantilevers with downward tip loads.");
  });
  // st-vm-4#6 · major
  qfix("st-vm-4", 6, /^Match each beam to its moment\./, q => {
    q.pairs = [["cantilever, tip load", "largest magnitude at the wall, negative"], ["simply supported ends", "zero moment"], ["upward roller reaction calculated negative", "the beam would lift off an unrestrained roller"], ["midspan, loaded simple beam", "positive moment"]];
    setPrompt("st-vm-4#6", q, "Match each beam condition to its effect. Loads act downward and there are no applied end couples.");
    q.why = "The downward tip load hogs the cantilever most at the wall. Simple ends with no applied couple have zero moment. The roller cannot pull down, so the assumed contact needs a hold-down. Downward loads within a simply supported span cause sagging.";
  });
  // st-vm-4#7 · major
  // |M_wall| = 500×2.0 = 1000 N·m, and M_tip = 0.
  qfix("st-vm-4", 7, /^A student finds the wall moment of a 2\.0 m cantilever with 500 N/, q => {
    q.lines = ["The moment magnitude is largest where the lever arm is longest.", "The load is 2.0 m from the wall.", "So the moment magnitude is largest at the free end."];
    setPrompt("st-vm-4#7", q, "A student finds the wall moment of a 2.0 m cantilever with 500 N downward at the tip. Which line first goes wrong?");
    q.why = "The load is 2.0 m from the wall, giving a moment magnitude of 1000 N·m there. The lever arm at the tip is zero.";
  });
  // st-vm-4/card0 · major
  rc98("st-vm-4", 0, {
    p: [
      {"t": "p", "x": "A uniform diving board with a tip load curves [[most]] sharply near its fixed end."},
      {"t": "p", "x": "A beam fixed at only one end is a **cantilever**."},
    ],
  });
  // st-vm-4/card1 · major
  // M_wall = −500×2.0 = −1000 N·m; M_tip = 0.
  rc98("st-vm-4", 1, {
    p: [
      {"t": "p", "x": "A 2.0 m cantilever carries 500 N downward at its free end."},
      {"t": "take", "x": "M is zero at the tip and −1000 N·m at the wall (hogging)."},
    ],
    g: {"at": 1, "q": "Where is the moment magnitude largest?", "o": [["At the wall", 1, "The load's lever arm is longest there."], ["At the free end", 0, "The load has no arm at the tip, so M is zero there."]]},
  });
  // st-vm-4/card2 · major
  // w(2L)²/2 = 4(wL²/2) for fixed w.
  rc98("st-vm-4", 2, {
    p: [
      {"t": "eq", "eq": "M = −P L", "cap": "at the wall · downward tip load"},
      {"t": "eq", "eq": "M = −w L^2 / 2", "cap": "at the wall · uniform downward load over the full span"},
      {"t": "p", "x": "At the same load per metre, doubling L makes the wall moment [[four]] times as large."},
    ],
  });
  // st-vm-4/card5 · major
  rc98("st-vm-4", 5, {
    p: [
      {"t": "p", "x": "A uniform beam in bending is worked hardest where |M| is largest, whatever its sign."},
      {"t": "take", "x": "For a homogeneous, linearly elastic beam in pure bending, σ = Mc/I gives the outer-fibre stress. A safety check also needs loads, material limits and relevant failure modes."},
    ],
  });

  // Sliding or tipping
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 0.30 × 40 × 9.81 = 117.7 N
     #4: 300(0.40/2)/0.80 = 75 N
     #9: 0.50/(2 × 0.35) = 0.7143 m
  */
  // st-fr-1#0 · critical
  // For horizontal equilibrium f = P_x = 30 N; unused friction capacity = 100−30 = 70 N.
  qfix("st-fr-1", 0, /^A box with μs·N = 100 N is pushed with 30 N and stays still\./, q => {
    setPrompt("st-fr-1#0", q, "A box with μs·N = 100 N is pushed horizontally with 30 N and stays still. What is the friction magnitude?");
    q.why = "Static friction balances the 30 N horizontal push. The 100 N figure is the limit and 70 N is the unused margin. Zero friction would leave the push unbalanced.";
  });
  // st-fr-1#1 · major
  qfix("st-fr-1", 1, /^When does static friction equal μs·N\?/, q => {
    q.why = "Static friction reaches μs·N at impending sliding. Below that limit, a body can stay at rest with smaller friction. Once it slides, kinetic friction applies.";
  });
  // st-fr-1#2 · major
  qfix("st-fr-1", 2, /^You raise the height of a push on a crate\. What happens to the/, q => {
    setPrompt("st-fr-1#2", q, "A horizontal push acts on a crate with enough grip to tip first. If you raise the push height on the same crate, what happens to the tipping force?");
    q.why = "A higher push gives a longer lever arm, so a smaller force balances the same weight moment. A shorter arm would raise the threshold. The threshold changes with height and remains positive at any finite height.";
  });
  // st-fr-1#3 · critical
  // N = mg = 40×9.81 = 392.4 N; μsN = 117.72 N.
  qfix("st-fr-1", 3, /^A 40 kg crate rests on a floor with μs = 0\.30\. What horizontal/, q => {
    setPrompt("st-fr-1#3", q, "A 40 kg crate rests on a level floor with μs = 0.30. A horizontal push is low enough that it slides before tipping. What push starts sliding? (g = 9.81 m/s²)");
  });
  // st-fr-1#4 · critical
  // P_tip = 300×0.40/(2×0.80) = 75.0 N. If μs = 0.10, for example, sliding starts at 0.10×300 = 30.0 N.
  qfix("st-fr-1", 4, /^A uniform crate weighs 300 N, is 0\.40 m wide and is pushed 0\.80/, q => {
    setPrompt("st-fr-1#4", q, "A uniform crate weighs 300 N and has a 0.40 m base in the push direction. A horizontal push acts 0.80 m above the level floor. There is enough grip to prevent sliding. What push starts tipping?");
  });
  // st-fr-1#5 · major
  // μs mg yields 39.24, 78.48, 137.34 and 235.44 N with g = 9.81 m/s².
  qfix("st-fr-1", 5, /^Rank by the push needed to slide, smallest first \(same floor, μs/, q => {
    setPrompt("st-fr-1#5", q, "Rank the horizontal pushes needed to start sliding, smallest first. All boxes are on the same level floor (μs = 0.40) and are pushed low enough to slide first.");
  });
  // st-fr-1#7 · major
  // N = 196.2 N; μsN = 98.10 N; f = P = 50 N at rest.
  qfix("st-fr-1", 7, /^A 20 kg box, μs = 0\.5, is pushed with 50 N and does not move\./, q => {
    setPrompt("st-fr-1#7", q, "A 20 kg box on a level floor with μs = 0.50 is pushed horizontally with 50 N and does not move. Use g = 9.81 m/s². Which line first goes wrong?");
  });
  // st-fr-1#8 · major
  qfix("st-fr-1", 8, /^A narrow, tall box on a very rough floor, pushed near the top,/, q => {
    q.why = "Tipping is likely because the high push and narrow base lower the tipping threshold while high friction raises the sliding threshold. A horizontal push does not lift the box straight up. Increasing the push can reach at least one threshold.";
  });
  // st-fr-1#9 · major
  // h = 0.50/(2×0.35) = 0.714285714 m.
  qfix("st-fr-1", 9, /^A uniform crate is 0\.50 m wide on a floor with μs = 0\.35\. Above/, q => {
    setPrompt("st-fr-1#9", q, "A uniform crate has a 0.50 m base in the direction of a horizontal push. The level floor has μs = 0.35. Above what push height does it tip before sliding?");
    q.why = "At the tie, μsW = Wb/(2h). The weight cancels and h = b/(2μs) = 0.50/0.70 ≈ 0.714 m.";
  });
  // st-fr-1/card1 · major
  // 20×9.81 = 196.2 N; μsN = 98.1 N; f = 50 N.
  rc98("st-fr-1", 1, {
    p: [
      {"t": "p", "x": "A 20 kg box (W ≈ 196 N) is pushed horizontally with 50 N on a level floor with μs = 0.50. It stays still."},
      {"t": "take", "x": "Friction is 50 N: just enough to balance. μs·N = 98 N is only its **limit**."},
    ],
    g: {"at": 1, "q": "How big is the friction force now?", "o": [["50 N", 1, "Static friction matches the push, up to its limit."], ["98 N", 0, "98 N is the most it can give. Giving that against 50 N would push the box backward."]]},
  });
  // st-fr-1/card3 · major
  rc98("st-fr-1", 3, {
    p: [
      {"t": "p", "x": "Tipping starts when the floor's push has moved right to the front bottom corner."},
      {"t": "eq", "eq": "P h = W b / 2", "cap": "uniform crate on a level floor · horizontal push at height h · base width b along push"},
      {"t": "p", "x": "A higher push gives a longer arm, so a [[smaller]] P tips it."},
    ],
  });
  // st-fr-1/card4 · major
  // m g=490.5 N; μs m g=196.2 N; m g b/(2h)=147.15 N.
  rc98("st-fr-1", 4, {
    p: [
      {"t": "p", "x": "A 50.0 kg uniform crate has a 0.600 m base along a horizontal push at 1.00 m. The level floor has μs = 0.400. W ≈ 490.5 N."},
      {"t": "step", "f": "slide: 0.400 × 490.5", "v": "196", "u": "N"},
      {"t": "step", "f": "tip: 490.5 × 0.600 / (2 × 1.00)", "v": "147", "u": "N", "fin": 1},
      {"t": "take", "x": "The smaller one happens first: it tips."},
    ],
  });
  // st-fr-1/card5 · major
  rc98("st-fr-1", 5, {
    p: [
      {"t": "p", "x": "For a uniform crate on a level floor, compare the sliding and tipping thresholds."},
      {"t": "take", "x": "With a horizontal push, the thresholds tie at $h = b / (2 μ_s)$, where $b$ is base width along the push. Higher pushes tip; lower pushes slide."},
    ],
  });

  // Ladders and two contacts
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: 0.25 × 5.0 tan(60°) = 2.165 m
     #4: 600(2.0)/[5.0 tan(60°)] = 138.6 N
     #9: atan(1/0.35) in degrees = 70.71 °
  */
  // st-fr-2#0 · major
  qfix("st-fr-2", 0, /^What forces does a smooth wall put on a ladder\?/, q => {
    q.why = "A smooth vertical wall supplies a horizontal normal force. Either upward option needs vertical friction, and a single smooth point contact cannot transmit a couple.";
  });
  // st-fr-2#1 · critical
  qfix("st-fr-2", 1, /^A climber moves up a ladder\. What happens to the friction needed/, q => {
    setPrompt("st-fr-2#1", q, "A climber moves slowly up a ladder leaning against a smooth wall, without the ladder moving. What happens to the friction needed at the floor?");
    q.why = "On a smooth wall, the wall push balances the weight moments about the foot. The climber’s moment grows with distance up the ladder, so the wall push and floor friction increase and do not drop to zero at the top.";
  });
  // st-fr-2#2 · critical
  qfix("st-fr-2", 2, /^Does a light ladder's maximum climb depend on how heavy the/, q => {
    setPrompt("st-fr-2#2", q, "A light ladder leans against a smooth wall on a rough floor. Does the maximum climb distance depend on the climber’s weight?");
    q.why = "The climber’s weight multiplies both the required floor friction and its limit, so it cancels. Increasing weight neither helps nor hurts. Roughness changes the limit through μs.";
  });
  // st-fr-2#3 · major
  // s = 0.25×5×tan(60°) = 2.16506351 m. Measuring 60° from the wall gives 0.72168784 m.
  qfix("st-fr-2", 3, /^The light 5\.0 m ladder shown stands at 60° with μs = 0\.25 at the/, q => {
    setPrompt("st-fr-2#3", q, "A light 5.0 m ladder makes a 60° angle with the floor. The floor has μs = 0.25 and the wall is smooth. How far up the ladder can a climber go before it slips?");
  });
  // st-fr-2#4 · major
  // f = 600×2×cos(60°)/(5×sin(60°)) = 138.564065 N.
  qfix("st-fr-2", 4, /^A 600 N climber stands 2\.0 m up a light 5\.0 m ladder at 60°,/, q => {
    setPrompt("st-fr-2#4", q, "A 600 N climber stands 2.0 m up a light 5.0 m ladder at rest. The ladder makes 60° with the floor and the wall is smooth. What friction does the floor supply?");
  });
  // st-fr-2#5 · major
  // μs tan θ = 0.346410, 0.746410, 0.857803 and 1.492820. Take min(1, μs tan θ) for the physical climb distance.
  qfix("st-fr-2", 5, /^Rank these ladders by how far up one can climb, shortest first/, q => {
    q.why = "Use the slip threshold μs L tan θ and cap it at the top of the ladder. The climb distances are 0.346L, 0.746L, 0.858L and 1.00L.";
  });
  // st-fr-2#8 · major
  qfix("st-fr-2", 8, /^Which way does floor friction on a leaning ladder point\?/, q => {
    q.why = "The foot tends to slide away from the wall, so friction acts horizontally toward the wall. Away from the wall would aid slipping. Up and down are normal to the floor.";
  });
  // st-fr-2#10 · major
  qfix("st-fr-2", 10, /^A ladder has friction at both the wall and the floor and is/, q => {
    setPrompt("st-fr-2#10", q, "A rigid ladder is about to slip while maintaining contact with a rough vertical wall and a rough level floor. What do you assume?");
    q.why = "With both contacts maintained, the foot moves out as the top moves down. Each rough contact reaches its full static-friction limit, so the wall friction is upward and floor friction is toward the wall.";
  });
  // st-fr-2/card2 · major
  rc98("st-fr-2", 2, {
    p: [
      {"t": "p", "x": "For a light ladder against a smooth vertical wall, the floor normal equals weight $W$ and the friction equals the wall push."},
      {"t": "eq", "eq": "f = W s cos θ / (L sin θ)", "cap": "L = ladder length · θ above level floor · s along ladder"},
      {"t": "p", "x": "Friction needed grows as the climber goes [[higher]]."},
    ],
  });
  // st-fr-2/card3 · critical
  // Example: for μs=.40 and θ=75°, μs tan θ=1.492820, so the climb reaches L. The card’s 60° example gives 0.25×5×tan(60°)=2.165064 m.
  rc98("st-fr-2", 3, {
    p: [
      {"t": "eq", "eq": "s_max = min(L, μ_s L tan θ)", "cap": "light ladder · smooth wall · θ above level floor"},
      {"t": "step", "f": "5.0 m, 60°, μs = 0.25: 0.25 × 5.0 × 1.732", "v": "2.17", "u": "m", "fin": 1},
      {"t": "take", "x": "The climber’s weight cancels. When the slip threshold lies beyond the top, the whole ladder can be climbed in this model."},
    ],
  });
  // st-fr-2/card4 · major
  rc98("st-fr-2", 4, {
    p: [
      {"t": "p", "x": "A steeper ladder raises the slip threshold [[up]] to the top of the ladder."},
      {"t": "take", "x": "A ladder's own weight and a rough wall change the numbers; add them to the FBD the same way."},
    ],
  });
  // st-fr-2/card5 · major
  rc98("st-fr-2", 5, {
    p: [
      {"t": "p", "x": "If a rigid ladder is about to slide while touching a vertical wall and level floor, both rough contacts reach their friction limits together."},
      {"t": "take", "x": "Floor friction acts toward the wall. Wall friction acts upward."},
    ],
  });

  // Wedges
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: atan(0.25) in degrees = 14.04 °
     #4: 3000[tan(8° + atan(0.25)) + 0.25] = 1964 N
     #9: 1500[tan(12° + atan(0.15)) + 0.15] = 786.7 N
  */
  // st-fr-3#0 · major
  // tan(π/4) = 1.
  qfix("st-fr-3", 0, /^What is the friction angle φ\?/, q => {
    q.why = "At impending slip, tan φ = μs. The wedge angle describes wedge geometry and the load angle describes load direction. A 45° friction angle requires μs = 1.";
  });
  // st-fr-3#1 · critical
  // At impending removal, tan(α−φ_top) = μ_floor = tan φ_floor, so α = φ_top+φ_floor, giving 2φ only when equal.
  qfix("st-fr-3", 1, /^A wedge is self-locking when…/, q => {
    setPrompt("st-fr-3#1", q, "A light wedge on a level floor supports a guided load. The guide is frictionless and both wedge faces have the same static friction angle. The wedge is self-locking when…");
    q.why = "In this model the two equal friction angles hold the wedge up to α = 2φ. Load weight cancels and the angle depends on friction. Smooth faces give φ = 0, so they cannot self-lock a wedge of positive angle.";
  });
  // st-fr-3#2 · major
  // d(tan u)/du = sec² u > 0 for 0 < u < π/2.
  qfix("st-fr-3", 2, /^What happens to the push needed if the wedge angle is made/, q => {
    setPrompt("st-fr-3#2", q, "With the load and friction fixed and α + φ below 90°, what happens to the required push if the wedge angle is made smaller?");
    q.why = "Reducing α lowers tan(α + φ), so the push decreases. It remains positive for a positive wedge angle. Fixing the load and friction does not keep the push fixed when the geometry changes.";
  });
  // st-fr-3#4 · major
  // atan(0.25) = 14.0362435°; 3000×(tan(8°+atan(0.25))+0.25) = 1964.28672 N.
  qfix("st-fr-3", 4, /^A guided 3000 N load is raised by an 8° wedge with μs = 0\.25 on/, q => {
    q.why = "φ ≈ 14.04° and tan(8° + φ) ≈ 0.4048, so P ≈ 1964 N.";
  });
  // st-fr-3#7 · major
  // 2 atan(0.20) = 22.6198649°, below 30°.
  qfix("st-fr-3", 7, /^A student checks a 30° wedge with μs = 0\.20 on both faces\. Which/, q => {
    setPrompt("st-fr-3#7", q, "A light 30° wedge on a level floor supports a guided load with a frictionless guide. Both faces have μs = 0.20. Which line first goes wrong?");
  });
  // st-fr-3#8 · major
  qfix("st-fr-3", 8, /^Why add a stop even to a self-locking wedge\?/, q => {
    q.ans = "Oil can reduce grip and vibration can start slip";
    q.why = "Self-locking works while the contacts can resist motion. Oil can reduce the friction coefficient and vibration can start slip. A stop blocks movement independently and does not reduce the driving force.";
  });
  // st-fr-3#9 · major
  // atan(0.15) = 8.53076561°; tan(12°+atan(0.15)) = 0.374496825; P = 786.745238 N.
  qfix("st-fr-3", 9, /^Exam style: a guided 1500 N load sits on a 12° wedge, μs = 0\.15/, q => {
    q.why = "φ ≈ 8.531° and tan(12° + φ) ≈ 0.3745, so the required push is about 786.7 N.";
  });
  // st-fr-3/card2 · major
  // atan(0.20) = 11.3099325°.
  rc98("st-fr-3", 2, {
    p: [
      {"t": "p", "x": "At impending slip, the contact force tilts from the normal by the static friction angle $φ$."},
      {"t": "eq", "eq": "tan φ = μ_s", "cap": "static friction has reached μ_sN"},
      {"t": "vt", "l": "μs = 0.20", "v": "11.3", "u": "°"},
    ],
  });
  // st-fr-3/card3 · major
  // 2000[tan(10°+atan(0.20))+0.20] = 1180.16685 N.
  rc98("st-fr-3", 3, {
    p: [
      {"t": "p", "x": "A guided 2000 N load sits on a 10° wedge on a level floor, μs = 0.20 on both wedge faces."},
      {"t": "eq", "eq": "P = W [tan(α + φ) + μ_s]", "cap": "start of upward motion · smooth guide · light wedge · same μ_s on each face"},
      {"t": "step", "f": "P = 2000 [tan(10° + 11.3°) + 0.20]", "v": "1180", "u": "N", "fin": 1},
      {"t": "take", "x": "The push is [[smaller]] than the load it lifts."},
    ],
  });
  // st-fr-3/card4 · major
  // α_limit = φ_top + φ_base relative to level floor. With μs=.20 on both faces, 2 atan(.20) = 22.6198649°.
  rc98("st-fr-3", 4, {
    p: [
      {"t": "p", "x": "For the same light wedge with equal friction at both faces, $α ≤ 2φ$ is the **self-locking** condition."},
      {"t": "p", "x": "A steeper wedge gets [[squeezed out]]."},
      {"t": "vt", "l": "μs = 0.20: self-locking up to", "v": "22.6", "u": "°"},
    ],
  });
  // st-fr-3/card5 · major
  rc98("st-fr-3", 5, {
    p: [
      {"t": "p", "x": "Oil can [[lower]] the friction that holds a self-locking wedge. Vibration can start slip."},
      {"t": "take", "x": "Don't rely on it for anything that must not move: add a positive stop."},
    ],
  });

  // Belt friction
  /* Numeric fills re-derived in Python (angles in degrees unless marked rad).
     #3: exp(0.30π) = 2.566
     #4: 3000/exp(0.30 × 1.5 × 2π) = 177.5 N
     #9: 400 exp(0.35 × 160π/180) = 1063 N
  */
  // st-fr-4#0 · major
  // 2π rad = 360° = 1 turn.
  qfix("st-fr-4", 0, /^In T₂ = T₁e\^\(μβ\), what units must β have\?/, q => {
    q.why = "The exponent uses wrap angle in radians. Multiply turns by 2π or degrees by π/180 first. A length in metres does not describe a wrap angle.";
  });
  // st-fr-4#1 · critical
  // For r = exp(μβ), doubling β gives r². At r = 2 exactly, r² = 2r.
  // r_max = exp(μ β); r_max(2β) = exp(2μ β) = r_max(β)².
  qfix("st-fr-4", 1, /^Doubling the number of wraps does what to the tension ratio\?/, q => {
    setPrompt("st-fr-4#1", q, "As a general rule, what does doubling a positive wrap angle do to the largest tension ratio before slip when μ is fixed and positive?");
    q.why = "Doubling β doubles the exponent, so the limiting ratio multiplies by itself. The ratio therefore rises for positive friction and wrap. It doubles only if the original ratio happens to equal 2.";
    q.wrong[0] = "Always doubles it";
  });
  // st-fr-4#2 · major
  qfix("st-fr-4", 2, /^A thicker post, same μ and wrap angle: the tension ratio…/, q => {
    setPrompt("st-fr-4#2", q, "Use the ideal flexible-rope model. A thicker post has the same positive friction coefficient and wrap angle. The largest tension ratio before slip…");
    q.why = "Radius cancels in this model. A thicker post neither raises nor lowers the limiting ratio. That ratio is greater than one for positive μ and a positive wrap angle.";
  });
  // st-fr-4#5 · major
  // d(exp(μβ))/dβ = μ exp(μβ), strictly positive when μ > 0.
  qfix("st-fr-4", 5, /^Rank by tension ratio, smallest first \(same μ\)\./, q => {
    setPrompt("st-fr-4#5", q, "Rank by maximum tension ratio on a fixed post, smallest first, for the same positive μ.");
    q.why = "The maximum ratio rises with the wrap angle when μ is positive.";
  });
  // st-fr-4#8 · major
  qfix("st-fr-4", 8, /^Which side of a slipping rope carries the larger tension T₂\?/, q => {
    setPrompt("st-fr-4#8", q, "A rope is about to slip around a fixed post while one end is pulled harder. Which side carries the larger tension T₂?");
    q.wrong[0] = "The side that is held still";   /* b343 polish: the new stem names no hand */
    q.why = "The stronger pull sets the impending slip direction. Friction balances the nonzero tension difference. Which end is held or which loose segment is shorter cannot determine the tight side.";
  });
  // st-fr-4/card1 · major
  rc98("st-fr-4", 1, {
    p: [
      {"t": "eq", "eq": "T_2 = T_1 e^{μ β}", "cap": "flexible rope · constant μ · impending slip · β in radians · T_2 larger"},
      {"t": "p", "x": "Half a turn is β = π; two full turns are 4π. Degrees must be [[converted]] first."},
    ],
  });
  // st-fr-4/card4 · major
  rc98("st-fr-4", 4, {
    p: [
      {"t": "p", "x": "The post's **diameter** doesn't appear in the formula."},
      {"t": "take", "x": "For an ideal flexible rope at impending slip, only μ and wrap angle set the ratio. Real ropes can be affected by tight bends."},
    ],
  });
  // st-fr-4/card5 · major
  rc98("st-fr-4", 5, {
    p: [
      {"t": "p", "x": "With slack-side tension and friction coefficient fixed, a larger wrap lets a belt carry more tension difference before slipping."},
      {"t": "take", "x": "Idler pulleys are placed to wrap the belt [[further]] round the driver."},
    ],
  });
}

/* ======== fix · mom (from codex-audit-mom, 2353b4c) ======== */
/* Mechanics of materials content audit, b339.
   Each question edit is guarded by its exported prompt. Full replacement card specs
   preserve the existing reveal order and interactions. */

/* mo-ax-1#3 · major */
qfix("mo-ax-1", 3, /^Under our sign convention, what does a normal stress of −40 MPa mean\?$/, q => {
  q.why = "Negative normal stress is compression. Positive normal stress would be tension. Shear acts along the face, and yielding depends on the stress state and the material's yield strength.";
});

/* mo-ax-1#4 · major */
qfix("mo-ax-1", 4, /^Two rods of the same steel carry the same load\. One has twice the diameter\. How does its stress compare\?$/, q => {
  q.why = "The area grows with diameter squared, so twice the diameter gives four times the area and one quarter of the stress. One half treats area as proportional to diameter. Twice gets the direction wrong. An unchanged stress would require the same area at this load.";
});

/* mo-ax-1#5 · major */
qfix("mo-ax-1", 5, /^The same steel rod is pulled twice as hard, still elastic\. What happens to its strain\?$/, q => {
  q.why = "Doubling the load doubles the stress and, with E fixed in the linear elastic range, doubles the strain. An unchanged strain ignores the load increase. Quadrupling assumes a squared dependence. Halving assumes an inverse dependence.";
});

/* mo-ax-1#6 · critical · EA = Eπd²/4 = 62.83, 21.68, 15.71 and 5.419 MN in the listed order. Stretch is inversely proportional to EA. */
qfix("mo-ax-1", 6, /^Four equal-length rods carry the same load\. Rank by stretch, smallest first\.$/, q => {
  q.q = "Four equal-length rods carry the same tensile load. Take E = 200 GPa for steel and 69 GPa for aluminium. Rank the rods by stretch, smallest first.";
});

/* mo-ax-1#7 · critical, major */
qfix("mo-ax-1", 7, /^Match each quantity to its unit\.$/, q => {
  q.pairs = [["stress σ", "axial force divided by area"], ["strain ε", "length change divided by original length"], ["modulus E", "axial stress divided by elastic strain"], ["stretch δ", "change in length"]];
  q.q = "Match each quantity to its definition.";
  q.why = "Stress measures load per area. Strain measures the fractional length change. In linear elasticity, E is the slope of stress versus strain. Stretch is the length change itself.";
});

/* mo-ax-1/card0 · major */
rc98("mo-ax-1", 0, {
  p: [
    {"t": "p", "x": "Hang the same load from two equally long steel wires. The thinner wire stretches farther."},
    {"t": "p", "x": "Mechanics of materials asks two things: how hard is the material working, and how far does the part move?"},
  ],
});

/* mo-ax-1/card4 · major */
rc98("mo-ax-1", 4, {
  p: [
    {"t": "p", "x": "In the linear elastic range, stress is proportional to strain. Unload and the part springs back."},
    {"t": "eq", "eq": "σ = E ε", "cap": "linear elastic · small strains"},
    [{"t": "pc", "l": "Steel", "c": "E", "v": "200 GPa"}, {"t": "pc", "l": "Aluminium 6061", "c": "E", "v": "69 GPa"}],
    {"t": "p", "x": "At the same stress, aluminium strains [[more]] than steel."},
  ],
});

/* mo-ax-2#1 · major */
qfix("mo-ax-2", 1, /^A rod's length doubles while its load, area and material stay the same\. Its stretch…$/, q => {
  q.why = "Stretch is proportional to length with load, area and modulus fixed. Halving reverses this relation. An unchanged stretch ignores length. Four times would require a squared dependence.";
});

/* mo-ax-2#2 · major */
qfix("mo-ax-2", 2, /^A rod's diameter doubles with load, length and material fixed\. Its stretch becomes…$/, q => {
  q.why = "Double the diameter and the area grows by four, so the stretch drops to one quarter. One half treats area as proportional to diameter. Double gets the direction wrong. One eighth uses a cubic dependence.";
});

/* mo-ax-2#3 · major */
qfix("mo-ax-2", 3, /^What is the internal force at a cut in a bar\?$/, q => {
  q.ans = "Balance all axial forces on one side of the cut";
  q.q = "A bar carries only axial loads and is in equilibrium. How do you find the signed axial force at a cut?";
  q.why = "Keep one side and balance its signed axial loads and any support reactions against the cut force. Picking the largest load or the nearest load can miss other forces on that side. Adding all the loads and reactions on the whole bar gives the overall balance, which cannot give the internal force.";
});

/* mo-ax-2#4 · major */
qfix("mo-ax-2", 4, /^A stepped bar has a segment in compression and one in tension\. How do you find the total length change\?$/, q => {
  q.why = "Add the signed length changes. A compressed segment shortens, so adding magnitudes erases the cancellation. Using only the longer segment drops the other change. Each segment needs its own internal force.";
});

/* mo-ax-2#6 · major · PL/A in SI is 50.0, 100, 150 and 200 MN/m. Divide by 200 GPa to obtain 0.250, 0.500, 0.750 and 1.00 mm. */
qfix("mo-ax-2", 6, /^Rank these steel rods by stretch, smallest first\.$/, q => {
  q.why = "With E fixed, stretch is proportional to PL/A. For steel with E = 200 GPa, the stretches are 0.250, 0.500, 0.750 and 1.00 mm, in that order.";
});

/* mo-ax-2/card1 · major */
rc98("mo-ax-2", 1, {
  p: [
    {"t": "p", "x": "Put $σ = P / A$ and $ε = δ / L$ into Hooke's law:"},
    {"t": "eq", "eq": "δ = P L / (A E)", "cap": "uniform bar, constant P, linear elastic, away from the ends"},
    {"t": "p", "x": "At fixed load, area and modulus, doubling the length makes the stretch [[twice]] as large."},
  ],
});

/* mo-ax-2/card4 · major */
rc98("mo-ax-2", 4, {
  p: [
    {"t": "p", "x": "With several parts, find each internal force from a cut, then add the stretches:"},
    {"t": "eq", "eq": "δ = Σ N L / (A E)", "cap": "uniform linear-elastic segments · constant N in each · tension positive"},
    {"t": "p", "x": "A part in compression [[shortens]] the total."},
  ],
});

/* mo-ax-3#0 · major */
qfix("mo-ax-3", 0, /^Why can't statics alone find the forces in a bar between two walls\?$/, q => {
  q.why = "Axial equilibrium gives one equation for the two wall reactions. Even a known applied load leaves two unknowns. Both walls restrain the bar. The difference between force and stress does not determine how many equilibrium equations apply.";
});

/* mo-ax-3#1 · major */
qfix("mo-ax-3", 1, /^Which condition is compatibility for a bar between rigid walls\?$/, q => {
  q.why = "The walls stay fixed, so the signed length changes add to zero. Equal wall reactions or an even load split would require additional symmetry. The two segments can have different stresses.";
});

/* mo-ax-3#2 · critical, major */
qfix("mo-ax-3", 2, /^Two equal-length bars share a load through a rigid plate\. Which takes more force\?$/, q => {
  q.q = "Two equal-length linear-elastic bars share a load through a rigid plate that stays level. Which takes more force?";
  q.why = "A level plate imposes equal stretch. With equal lengths, a larger EA gives a larger force. Yield strength does not set elastic stiffness, the bars have equal lengths, and the split is even only if their stiffnesses match.";
});

/* mo-ax-3#3 · major */
qfix("mo-ax-3", 3, /^A steel rod is swapped for a higher-strength steel of the same size\. What happens to the load shares in a parallel assembly\?$/, q => {
  q.ans = "They stay about the same";
  q.q = "In a linear-elastic parallel assembly, a steel rod is swapped for a same-size rod of higher yield strength and about the same E. The applied load is fixed. What happens to the load shares?";
  q.why = "Each share depends on EA/L. With the same dimensions and nearly the same E, the replacement takes about the same share. A larger or smaller share would require its stiffness relative to the other rods to change. The total applied load is fixed.";
});

/* mo-ax-3#4 · critical · P_s = 80 kN × 200/(200 + 69) = 59.48 kN. */
qfix("mo-ax-3", 4, /^Equal-area steel \(200 GPa\) and aluminium \(69 GPa\) bars of equal length share 80 kN through a rigid plate\. How much does the steel carry\?$/, q => {
  q.q = "Equal-area steel (200 GPa) and aluminium (69 GPa) bars of equal length share 80 kN through a rigid plate that stays level. How much does the steel carry?";
});

/* mo-ax-3#5 · major · R_L = −90 kN × 0.800 m / 1.200 m = −60.0 kN with right positive. Compatibility gives |R_L| × 0.400 m = |R_R| × 0.800 m. The reaction magnitudes add to 90.0 kN. */
qfix("mo-ax-3", 5, /^A 1200 mm uniform bar between rigid walls gets 90 kN to the right, 400 mm from the left wall\. What is the left wall's force\?$/, q => {
  q.q = "A 1200 mm uniform bar between rigid walls gets a 90 kN load to the right, 400 mm from the left wall. What is the magnitude of the left wall's reaction?";
  q.why = "The short left segment is stiffer. The left wall pulls left with 60.0 kN. Using the left segment's length in the numerator gives 30.0 kN and swaps the reactions. An equal split would give 45.0 kN.";
});

/* mo-ax-3#6 · major · EA values are 40.0 MN and 55.2 MN, so P_Al = 120 kN × 55.2/95.2 = 69.58 kN. */
qfix("mo-ax-3", 6, /^The plate shown spreads 120 kN between steel \(200 GPa, 200 mm²\) and aluminium \(69 GPa, 800 mm²\)\. What force does the aluminium take\?$/, q => {
  q.q = "Equal-length steel (200 GPa, 200 mm²) and aluminium (69 GPa, 800 mm²) bars share 120 kN through the rigid plate shown, which stays level. What force does the aluminium take?";
});

/* mo-ax-3#7 · critical · Steel's fractions are 0.3257, 0.5917, 0.7435 and 0.9355. */
qfix("mo-ax-3", 7, /^Equal lengths, rigid plate\. Rank by the fraction of load the steel takes, smallest first\.$/, q => {
  q.q = "Equal-length bars act through a rigid plate that stays level. Use E = 200 GPa for steel and 69 GPa for aluminium. Rank by steel's share of the load, smallest first.";
});

/* mo-ax-3#8 · major */
qfix("mo-ax-3", 8, /^Match each condition to its equation or idea\.$/, q => {
  q.pairs = [["axial equilibrium", "wall reaction magnitudes add up to P"], ["both walls stay fixed", "total δ = 0"], ["parallel bars under a level rigid plate", "equal δ"], ["axial stiffness of a uniform bar", "E·A/L"]];
});

/* mo-ax-3#9 · critical · 90 kN × 200/269 = 66.91 kN. */
qfix("mo-ax-3", 9, /^A student splits 90 kN between equal-length steel and aluminium bars of equal area under a rigid plate\. Which line first goes wrong\?$/, q => {
  q.q = "A student splits 90 kN between equal-length steel and aluminium bars of equal area under a rigid plate that stays level. Use E = 200 GPa for steel and 69 GPa for aluminium. Which line first goes wrong?";
});

/* mo-ax-3/card3 · major · The positive magnitudes satisfy N_L × 0.300 m = N_R × 0.600 m and N_L + N_R = 60.0 kN, giving 40.0 kN tension and 20.0 kN compression. */
rc98("mo-ax-3", 3, {
  p: [
    {"t": "p", "x": "A 900 mm uniform bar between rigid walls gets a 60 kN load to the right, 300 mm from the left wall. Use force magnitudes."},
    {"t": "step", "f": "N_{left} × 300 = N_{right} × 600", "v": "N_{left} = 2 N_{right}"},
    {"t": "step", "f": "N_{left} + N_{right} = 60", "v": "40, 20", "u": "kN", "fin": 1},
    {"t": "take", "x": "The short side is stiffer, so it takes the larger share (40 kN in tension, 20 kN in compression)."},
  ],
});

/* mo-ax-3/card4 · major · 200 GPa × 300 mm² = 60.0 MN. 69 GPa × 600 mm² = 41.4 MN. 60.0/101.4 = 0.5917. */
rc98("mo-ax-3", 4, {
  p: [
    {"t": "p", "x": "Now put a steel bar (300 mm²) beside an aluminium bar (600 mm²) under a rigid plate that stays level."},
    {"t": "p", "x": "Same length, same stretch."},
    {"t": "take", "x": "The axial stiffness is $EA/L$. Here $L$ is equal, so compare $EA$: 60.0 MN for steel and 41.4 MN for aluminium. Steel takes 59.2%."},
  ],
  g: {at: 2, q: "Which bar carries more of the load?", o: [
    ["The steel, though thinner", 1, "With equal lengths, compare EA. Steel has 60.0 MN, and aluminium has 41.4 MN."],
    ["The aluminium: twice the area", 0, "Twice the area still gives less EA because this aluminium's modulus is about one third of steel's."],
  ]},
});

/* mo-ax-4#1 · major · ΔT = −30.0 K. σ = −EαΔT = −200 GPa × 12×10⁻⁶ K⁻¹ × (−30.0 K) = +72.0 MPa. */
qfix("mo-ax-4", 1, /^A steel rod held between rigid walls cools by 30 K\. What is the size of the stress \(E = 200 GPa, α = 12×10⁻⁶ \/K\)\?$/, q => {
  q.why = "Cooling would shorten the free rod. Fixed walls prevent that, so mechanical strain is tensile and the stress magnitude is 72.0 MPa.";
});

/* mo-ax-4#2 · major */
qfix("mo-ax-4", 2, /^A steel bar clamped between rigid walls is heated\. Which stress appears\?$/, q => {
  q.why = "The fixed walls block the bar's free expansion, so they push on it and produce axial compression. Tension would result from restrained cooling. Free heating would give zero stress. Centred axial restraint produces normal stress instead of shear.";
});

/* mo-ax-4#3 · critical, major · With zero total strain, σ = −EαΔT. The length cancels. */
qfix("mo-ax-4", 3, /^A restrained bar is made twice as long, same heating\. Its thermal stress is…$/, q => {
  q.q = "A linear-elastic bar between rigid walls is made twice as long. The material and uniform temperature rise stay the same. Its axial thermal stress is…";
  q.why = "The free expansion and axial flexibility both double, so the compressive stress is unchanged. Doubling or quadrupling the stress treats the extra free expansion as extra mechanical strain. Halving it counts the added flexibility alone.";
});

/* mo-ax-4#4 · major */
qfix("mo-ax-4", 4, /^Why do long welded rails need care on hot days\?$/, q => {
  q.why = "Fixings and ballast resist expansion, so heating builds compressive stress that can contribute to buckling. The immediate mechanism is restraint, even with unchanged steel strength. The rail would lengthen if free, and warm air adds no downward load that explains the compression.";
});

/* mo-ax-4#6 · major · EαΔT = 31.74, 48.00, 63.48 and 96.00 MPa in the keyed order. Eα = 1.587 MPa/K for aluminium and 2.400 MPa/K for steel. */
qfix("mo-ax-4", 6, /^Fully restrained bars\. Rank by thermal stress, smallest first \(aluminium: 69 GPa, 23×10⁻⁶; steel: 200 GPa, 12×10⁻⁶\)\.$/, q => {
  q.q = "Rank the magnitudes of the compressive thermal stresses in these fully restrained bars, smallest first. Aluminium has E = 69 GPa and α = 23×10⁻⁶ /K. Steel has E = 200 GPa and α = 12×10⁻⁶ /K.";
  q.why = "With full restraint, the stress magnitude is EαΔT. At the same temperature rise, the aluminium in this example has the smaller Eα product.";
});

/* mo-ax-4/card2 · major · Zero total strain requires σ/E + αΔT = 0. For +40 K, σ = −200 GPa × 12×10⁻⁶ K⁻¹ × 40 K = −96.0 MPa. */
rc98("mo-ax-4", 2, {
  p: [
    {"t": "p", "x": "Now hold both ends so the length can't change. The wall has to squash back everything the heat tried to add."},
    {"t": "eq", "eq": "σ = −E α ΔT", "cap": "uniform heating or cooling · fully restrained · linear elastic"},
    {"t": "vt", "l": "steel, E = 200 GPa, +40 K", "v": "−96.0", "u": "MPa"},
  ],
});

/* mo-ax-4/card3 · major · σ = −200 GPa × 12×10⁻⁶ K⁻¹ × 40 K = −96.0 MPa for each bar. */
rc98("mo-ax-4", 3, {
  p: [
    {"t": "p", "x": "Two steel bars between rigid walls, one 1 m and one 4 m, are both heated by 40 K."},
    {"t": "take", "x": "Both reach 96.0 MPa in compression. At the same temperature rise, both need the same compressive strain to cancel their free expansion."},
  ],
  g: {at: 1, q: "Which bar has more stress?", o: [
    ["Both the same", 1, "With full restraint, σ = −EαΔT. The stress is independent of length."],
    ["The longer one", 0, "It grows more, but spreads that over more length, so the strain is the same."],
  ]},
});

/* mo-ax-4/card4 · major · 200 GPa × (12×10⁻⁶ K⁻¹ × 60 K − 0.000500 m/2.00 m) = 94.0 MPa. */
rc98("mo-ax-4", 4, {
  p: [
    {"t": "p", "x": "With a gap, the bar grows freely until it [[touches]] the wall."},
    {"t": "eq", "eq": "|σ| = E (α ΔT L − g) / L", "cap": "compressive magnitude after contact · rigid wall · linear elastic"},
    {"t": "vt", "l": "2 m steel, g = 0.50 mm, +60 K", "v": "94.0", "u": "MPa"},
  ],
});

/* mo-ax-4/card5 · major · 96.0 MPa × 500 mm² = 48.0 kN per wall. */
rc98("mo-ax-4", 5, {
  p: [
    {"t": "p", "x": "The steel bar has 96.0 MPa of compressive stress and an area of 500 mm²."},
    {"t": "step", "f": "F = |σ| A", "v": "48.0", "u": "kN", "fin": 1},
    {"t": "take", "x": "Compare the stress with what the material is rated for. Cooling a restrained part puts it in tension instead."},
  ],
});

/* mo-be-1#1 · critical · I = 1.707×10⁻⁶ m⁴. |σ| = 1500 N·m × 0.0200 m/I = 17.58 MPa. */
qfix("mo-be-1", 1, /^In the same beam \(40 × 80 mm, 1\.5 kN·m\), what is the stress 20 mm from the neutral axis\?$/, q => {
  q.q = "A rectangular beam is 40 mm wide and 80 mm deep and carries a bending moment of 1.5 kN·m. What is the magnitude of bending stress 20 mm from the neutral axis?";
});

/* mo-be-1#2 · major */
qfix("mo-be-1", 2, /^A simply supported beam with a load in the middle sags\. Which side is in tension\?$/, q => {
  q.why = "Sagging puts the lower fibres in tension and the upper fibres in compression. The neutral axis has zero bending stress. The two faces strain in opposite directions.";
});

/* mo-be-1#3 · major */
qfix("mo-be-1", 3, /^Where is the bending stress zero across a symmetric section\?$/, q => {
  q.q = "A symmetric beam section carries a nonzero bending moment with no axial load. Where is the bending stress zero?";
  q.why = "Bending stress is proportional to distance from the neutral axis. It is zero there and nonzero at both faces when a moment acts.";
});

/* mo-be-1#4 · major */
qfix("mo-be-1", 4, /^Which assumption does σ = My\/I rest on\?$/, q => {
  q.why = "In the elastic bending model for a slender beam, plane sections stay plane and stress follows the resulting linear strain. Yielding breaks the elastic stress relation. Shear alone does not produce this bending stress, and a short, deep beam can violate the slender-beam assumptions.";
});

/* mo-be-1#8 · major · A centroidal axis gives c = 0.0500 m and |σ| = 2000 N·m × 0.0500 m / (4.17×10⁻⁶ m⁴) = 23.98 MPa. */
qfix("mo-be-1", 8, /^A student finds the peak stress for M = 2 kN·m, I = 4\.17×10⁶ mm⁴, depth 100 mm\. Which line first goes wrong\?$/, q => {
  q.q = "A student finds the peak bending stress in a homogeneous rectangular beam. The moment is 2 kN·m, I = 4.17×10⁶ mm⁴ and the depth is 100 mm. Which line first goes wrong?";
});

/* mo-be-1#9 · critical */
qfix("mo-be-1", 9, /^A balcony beam is built into the wall at one end and loaded at the free end\. Which side is in tension at the wall\?$/, q => {
  q.q = "A balcony beam is built into the wall at one end. A downward load acts at the free end. Which side is in tension at the wall?";
});

/* mo-be-1/card1 · major */
rc98("mo-be-1", 1, {
  p: [
    {"t": "p", "x": "In slender-beam bending, plane sections stay plane, so strain varies linearly over the depth."},
    {"t": "p", "x": "Our convention: a positive moment makes the beam **sag**, so the bottom is in **tension** and the top in compression."},
    {"t": "p", "x": "For a homogeneous beam in elastic bending with no axial load, the **neutral axis** passes through the centroid."},
  ],
});

/* mo-be-1/card2 · major */
rc98("mo-be-1", 2, {
  p: [
    {"t": "p", "x": "A simply supported, homogeneous rectangular beam carries a downward load at midspan."},
    {"t": "take", "x": "Bending stress is zero at mid-depth. Its magnitude is largest at the top and bottom faces."},
  ],
  g: {at: 1, q: "Which part of the section works hardest?", o: [
    ["The top and bottom faces", 1, "They're farthest from the neutral axis, so they stretch or squash the most."],
    ["The middle of the depth", 0, "The middle sits on the neutral axis, where bending strain is zero."],
  ]},
});

/* mo-be-1/card4 · major · M = 4000×2/4 = 2000 N·m, I = 4.167×10⁻⁶ m⁴, σ = 24.00 MPa. */
rc98("mo-be-1", 4, {
  p: [
    {"t": "p", "x": "A simply supported 2 m beam carries 4 kN at midspan. It has a rectangular section 50 mm wide and 100 mm deep."},
    {"t": "step", "f": "M = P L / 4", "v": "2.00", "u": "kN·m"},
    {"t": "step", "f": "I = 50 × 100^3 / 12", "v": "4.17×10^6", "u": "mm^4"},
    {"t": "step", "f": "σ = 2.00×10^6 × 50 / I", "v": "24.0", "u": "MPa", "fin": 1},
    {"t": "take", "x": "Tension at the bottom, compression at the top."},
  ],
});

/* mo-be-2#3 · major */
qfix("mo-be-2", 3, /^Why does an I-beam use steel efficiently in bending\?$/, q => {
  q.why = "At equal area and material, flanges far from the neutral axis raise I and allow a larger moment for the same peak stress. A larger area or stronger steel is unnecessary for that comparison. The web carries much of the transverse shear, while the flanges contribute most of the bending resistance.";
});

/* mo-be-2#4 · major · S changes from 6.250×10⁻⁵ to 1.875×10⁻⁴ m³. The ratio of I is (1/3) × 3³ = 9. */
qfix("mo-be-2", 4, /^A rectangular plank is turned from flat \(b = 150, h = 50\) to upright \(b = 50, h = 150\)\. Its S…$/, q => {
  q.why = "Rotating the plank swaps width and depth. Since S = bh²/6, multiplying depth by three while dividing width by three triples S. Leaving S unchanged counts area alone. Doubling uses the wrong dimensional ratio. Nine is the ratio for I, which has a cubic depth term.";
});

/* mo-be-2#5 · major */
qfix("mo-be-2", 5, /^Double only the depth of a rectangle\. Its largest stress under a fixed M becomes…$/, q => {
  q.why = "At fixed width and moment, doubling depth quadruples S and cuts peak stress to one quarter. One half uses a linear depth dependence. One eighth uses the cubic dependence of I and leaves out the change in distance to the face. The stress cannot stay the same when S increases.";
});

/* mo-be-2#6 · critical · The two rectangles give 1.500×10⁻⁵ and 5.000×10⁻⁵ m³. For the tube, S = (0.0900⁴ − 0.00510²)/(12 × 0.0450) = 7.333×10⁻⁵ m³. For the I-section, I = 1.130×10⁻⁵ m⁴ and c = 0.0800 m, so S = 1.413×10⁻⁴ m³. */
qfix("mo-be-2", 6, /^All four have 3000 mm²\. Rank by section modulus, smallest first\.$/, q => {
  q.q = "Rank by elastic section modulus about the horizontal centroidal axis, smallest first. All four sections have 3000 mm² area. The square tube has a uniform wall. The I-section has two 80 × 10 mm flanges and a 10 × 140 mm web.";
});

/* mo-be-2/card1 · major */
rc98("mo-be-2", 1, {
  p: [
    {"t": "eq", "eq": "S = I / c", "cap": "c is the distance to the far face"},
    {"t": "eq", "eq": "σ_{max} = M / S", "cap": "elastic bending · bigger S lowers stress at fixed M"},
    {"t": "vt", "l": "rectangle · horizontal centroidal axis", "v": "S = b h^2 / 6"},
  ],
});

/* mo-be-2/card2 · major · S_upright = 1.875×10⁻⁴ m³, S_flat = 6.250×10⁻⁵ m³, and their ratio is 3.000. */
rc98("mo-be-2", 2, {
  p: [
    {"t": "p", "x": "A 50 × 150 mm plank, same wood, same moment."},
    {"t": "take", "x": "Upright, $S$ = 188×10^3 mm^3. Flat, $S$ = 62.5×10^3 mm^3. Upright, it can carry three times the moment at the same allowable bending stress."},
  ],
  g: {at: 1, q: "Which orientation takes more moment at the same allowable bending stress?", o: [
    ["Upright", 1, "S = b h²/6, and the depth h is squared."],
    ["They take the same", 0, "Bending depends on how far the material sits from the neutral axis, not just how much."],
  ]},
});

/* mo-be-2/card3 · major · I for the I-section is 1.130×10⁻⁵ m⁴ and c = 0.0800 m. The horizontal section moduli are 1.413×10⁻⁴ and 5.000×10⁻⁵ m³. Their ratio is 2.825. */
rc98("mo-be-2", 3, {
  p: [
    {"t": "p", "x": "This I-section puts more of its area [[far]] from the neutral axis."},
    [{"t": "pc", "l": "30 × 100 rectangle", "c": "3000 mm^2", "v": "50.0×10^3 mm^3"}, {"t": "pc", "l": "I-section", "c": "3000 mm^2", "v": "141×10^3 mm^3"}],
    {"t": "take", "x": "About 2.83 times the moment about the horizontal axis at the same allowable stress."},
  ],
});

/* mo-be-2/card4 · major · S_min = 1.500 kN·m/8.000 MPa = 1.875×10⁻⁴ m³. The candidate moduli are 5.017×10⁻⁵, 1.241×10⁻⁴ and 2.144×10⁻⁴ m³. */
rc98("mo-be-2", 4, {
  p: [
    {"t": "p", "x": "For elastic bending about the board's horizontal axis, choose $S ≥ M / σ_{allow}$."},
    {"t": "p", "x": "M = 1.5 kN·m and an allowable stress of 8 MPa need S ≥ 188×10^3 mm^3."},
    {"t": "tbl", "head": ["board on edge (mm)", "S (10^3 mm^3)"], "rows": [["38 × 89", "50.2"], ["38 × 140", "124"], ["38 × 184", "214"]]},
    {"t": "take", "x": "The 38 × 184 first meets the bending need. Shear, deflection and sideways support still need checking."},
  ],
});

/* mo-be-3#2 · major */
qfix("mo-be-3", 2, /^At the very top face of a loaded beam \(nothing glued above\), the transverse shear stress is…$/, q => {
  q.q = "At a free top face of a rectangular beam carrying transverse shear, what is the transverse shear stress?";
  q.why = "A free top face has no cross-sectional area above it, so Q and τ are zero there. In a rectangular beam the maximum is at the neutral axis, the average is V/A, and half the peak occurs inside the section.";
});

/* mo-be-3#3 · major */
qfix("mo-be-3", 3, /^In an I-beam, which part carries most of the shear force\?$/, q => {
  q.q = "In a typical thin-web I-beam, which region carries most of the transverse shear force?";
  q.why = "The web spans most of the depth and carries large shear stress where Q is large and the width is small. Either flange alone, or both together, carry less shear force in a typical thin-web I-section.";
  q.wrong[2] = "Both flanges together";
});

/* mo-be-3#4 · major */
qfix("mo-be-3", 4, /^What sets t in τ = VQ\/\(It\)\?$/, q => {
  q.why = "At the level being checked, t is the section's width along the cut. Depth runs across the levels, and span runs along the beam. In an I-section web, t is the web thickness. In a flange, t is the local flange width.";
});

/* mo-be-3#7 · major */
qfix("mo-be-3", 7, /^Match each stress to where it peaks in a rectangle\.$/, q => {
  q.q = "Match each bending or shear quantity to its location or value in a rectangular beam carrying bending and transverse shear.";
});

/* mo-be-3/card3 · major · τ_max = 1.5 × 10.0 kN/(0.0500 m × 0.100 m) = 3.000 MPa. */
rc98("mo-be-3", 3, {
  p: [
    {"t": "p", "x": "In a rectangle the profile is a parabola."},
    {"t": "eq", "eq": "τ_{max} = 1.5 V / A", "cap": "rectangular, elastic, prismatic beam"},
    {"t": "vt", "l": "50 × 100 mm, V = 10 kN", "v": "3.00", "u": "MPa"},
    {"t": "p", "x": "That's [[half again]] more than the average V/A."},
  ],
});

/* mo-be-3/card4 · major · I = 1.130×10⁻⁵ m⁴, Q = 8.450×10⁻⁵ m³, so τ_max = 22.43 MPa. V/A_web = 21.43 MPa. */
rc98("mo-be-3", 4, {
  p: [
    {"t": "p", "x": "I-section: 80 × 10 mm flanges and 10 × 140 mm web. The beam carries 30 kN of shear."},
    {"t": "step", "f": "τ_{max} = 30 000 × 84 500 / (11.3×10^6 × 10)", "v": "22.4", "u": "MPa"},
    {"t": "step", "f": "V / web area = 30 000 / 1400", "v": "21.4", "u": "MPa", "fin": 1},
    {"t": "take", "x": "For this thin-web I-section, dividing V by the web area gives a quick estimate of the peak."},
  ],
});

/* mo-be-4#1 · critical, major · With the stated n = 18.2, b_trans = 18.2 × 0.0800 m = 1.456 m. The original 1455 mm is within the stored ±2%. 18.2 × 0.0800 m = 1.456 m. */
qfix("mo-be-4", 1, /^A steel plate 80 mm wide is bonded to timber \(n = 18\.2\)\. How wide is it in the transformed timber section\?$/, q => {
  q.a = 1456;
  q.why = "Multiply the width by the modular ratio to get 1456 mm. Keep the thickness and each fibre's distance from the neutral axis in the transformed geometry.";
});

/* mo-be-4#2 · major */
qfix("mo-be-4", 2, /^In a transformed section, which dimension of the stiff part is multiplied by n\?$/, q => {
  q.why = "Multiply the width at a given height by n. Changing depth would alter the strain at the fibres, so increasing depth or both width and depth gives the wrong distribution. Changing length does not transform the cross-sectional area.";
});

/* mo-be-4#3 · major */
qfix("mo-be-4", 3, /^Where should a steel plate go to stiffen a beam most\?$/, q => {
  q.q = "A steel plate can be bonded fully to a timber beam at different depths. For the same plate, where does it add the most bending stiffness?";
  q.why = "Farther from the neutral axis, the plate contributes a larger parallel-axis term to bending stiffness. Mid-depth and locations near the neutral axis give a smaller contribution. Equal area can contribute different stiffness at different heights.";
});

/* mo-be-4#4 · major */
qfix("mo-be-4", 4, /^Why do reinforcing bars sit near the tension face of a concrete beam\?$/, q => {
  q.why = "Concrete cracks at relatively low tensile stress, so reinforcement near the tension face carries the tensile force. Steel can also carry compression. The chosen location follows the bending stresses, and reduction in weight is not the reason for placing the bars there.";
});

/* mo-be-4#6 · major · Timber alone: 6.667×10⁻⁵ m⁴. Mid-depth: add (200/11 − 1) × (0.100 × 0.006³/12), yielding 6.670×10⁻⁵ m⁴. Bottom: transformed centroid is 0.06965 m from the base and I = 1.416×10⁻⁴ m⁴ by the parallel-axis theorem. The mid-depth strip replaces timber. The bottom plate adds area and shifts the neutral axis, so I must be taken about the new centroid. */
qfix("mo-be-4", 6, /^Same timber beam with a 6 mm steel plate\. Rank by transformed I, smallest first\.$/, q => {
  q.q = "A 100 mm wide, 200 mm deep timber beam has E = 11 GPa. A 100 mm wide, 6 mm thick steel plate (E = 200 GPa) can replace a horizontal strip at mid-depth or be bonded to the bottom. Rank by transformed I using timber as the reference, smallest first.";
  q.why = "At mid-depth the steel adds little because it is close to the neutral axis. The plate on the bottom adds a large parallel-axis term. The transformed moments are 66.67, 66.70 and 141.6 million mm⁴ in that order.";
});

/* mo-be-4/card1 · major */
rc98("mo-be-4", 1, {
  p: [
    {"t": "p", "x": "In a fully bonded, elastic beam, materials share strain at the same height. The stiffer material carries more stress there."},
    {"t": "eq", "eq": "n = E_2 / E_1", "cap": "E₂ is the material being transformed · E₁ is the reference"},
    {"t": "vt", "l": "steel 200 GPa, timber 11 GPa", "v": "n = 18.2"},
  ],
});

/* mo-be-4/card3 · major · n = 200/11. About the transformed centroid, I = 1.416×10⁻⁴ m⁴ with a bottom plate and 6.670×10⁻⁵ m⁴ at mid-depth. */
rc98("mo-be-4", 3, {
  p: [
    {"t": "p", "x": "A 100 × 200 mm timber beam gets a 100 × 6 mm steel plate. At mid-depth the plate replaces a strip of timber."},
    {"t": "take", "x": "Bottom plate: $I$ = 142×10^6 mm^4. Mid-depth: 66.7×10^6 mm^4, close to timber alone."},
  ],
  g: {at: 1, q: "Does the plate's position matter much?", o: [
    ["Yes: faces beat the middle", 1, "A plate far from the neutral axis adds a large area × distance² term."],
    ["No: same steel, same effect", 0, "At mid-depth it sits on the neutral axis, where it hardly strains."],
  ]},
});

/* mo-be-4/card4 · major · ȳ = 0.06965 m, I = 1.416×10⁻⁴ m⁴, and the respective stress magnitudes are 9.630 and 89.44 MPa. */
rc98("mo-be-4", 4, {
  p: [
    {"t": "p", "x": "Bottom plate, M = 10 kN·m. The transformed areas are 20,000 mm² at 106 mm and 10,909 mm² at 3 mm."},
    {"t": "step", "f": "y = (20 000×106 + 10 909×3) / 30 909", "v": "69.6", "u": "mm"},
    {"t": "step", "f": "|σ_{timber}| = M (206 − 69.6) / I", "v": "9.63", "u": "MPa"},
    {"t": "step", "f": "|σ_{steel}| = n M × 69.6 / I", "v": "89.4", "u": "MPa", "fin": 1},
    {"t": "take", "x": "Multiply by n only for the steel, the part you widened."},
  ],
});

/* mo-cf-1#2 · major · t = 3.000 MPa × 0.2500 m/(150.0 MPa) = 5.000 mm. r/t = 50.0. */
qfix("mo-cf-1", 2, /^A cylinder of radius 250 mm holds 3 MPa and the hoop stress must not exceed 150 MPa\. What wall thickness does that need\?$/, q => {
  q.q = "Using the thin-wall model, what wall thickness gives a hoop stress of 150 MPa in a cylinder of radius 250 mm under 3 MPa gauge pressure?";
});

/* mo-cf-1#3 · critical, major */
qfix("mo-cf-1", 3, /^In a pressurised thin cylinder, which stress is larger\?$/, q => {
  q.q = "Far from the ends of a thin, closed cylinder that carries its own pressure thrust, which membrane stress is larger?";
  q.why = "The wall carries p r/t around the hoop and p r/(2t) axially. The axial stress is half the hoop stress, so the reversed ratio is wrong. The two values are equal in a sphere. Radial stress is small compared with the membrane stresses in a thin wall.";
});

/* mo-cf-1#4 · major */
qfix("mo-cf-1", 4, /^When does thin-wall theory apply\?$/, q => {
  q.q = "Away from openings and end effects, which rule of thumb supports using thin-wall theory for a pressurised cylinder or sphere?";
  q.why = "A radius around ten wall thicknesses or more makes stress variation through the wall relatively small. An arbitrary thickness or r/t below five can have substantial variation. The pressure may come from a gas or a liquid.";
});

/* mo-cf-1#5 · major */
qfix("mo-cf-1", 5, /^For the same radius, wall and pressure, which vessel has the lowest wall stress\?$/, q => {
  q.q = "For the same radius, wall thickness and pressure, which thin-walled shape has the smaller maximum membrane stress away from end effects?";
  q.why = "A sphere's maximum membrane stress is pr/(2t), and the cylindrical hoop stress is pr/t. They differ by a factor of two. Enclosed volume does not enter this comparison at fixed radius, thickness and pressure.";
  q.wrong = ["A closed cylinder", "Both have the same maximum", "Whichever has the greater enclosed volume"];
});

/* mo-cf-1#7 · major · Relative to pr/t the three magnitudes are 0.5000, 1.000 and 2.000. */
qfix("mo-cf-1", 7, /^All thin-walled, same p, r and t\. Rank by largest wall stress, smallest first\.$/, q => {
  q.q = "All vessels are thin-walled and have the same radius and thickness. Use pressure p unless specified otherwise. Rank by largest membrane stress, smallest first.";
});

/* mo-cf-1#8 · major */
qfix("mo-cf-1", 8, /^Match each to its formula\.$/, q => {
  q.why = "These relations apply to a thin closed cylinder away from its caps. For the same specified stress limit in both directions, the hoop stress controls the membrane thickness calculation.";
});

/* mo-cf-1/card2 · major · σ_h = pr/t and σ_a = pr/(2t), so σ_h/σ_a = 2.000. */
rc98("mo-cf-1", 2, {
  p: [
    {"t": "p", "x": "A thin, closed cylinder holds pressure. Its wall carries the end thrust."},
    {"t": "take", "x": "The hoop stress is twice the axial, so it tends to split along its length."},
  ],
  g: {at: 1, q: "Which membrane stress is larger away from the caps?", o: [
    ["Around the circle (hoop)", 1, "σ = pr/t, twice the lengthwise value."],
    ["Along the cylinder (axial)", 0, "The wall carries the cap thrust over the full circumference. Axial stress is half the hoop stress."],
  ]},
});

/* mo-cf-1/card3 · major · r/t = 0.300/0.00600 = 50.0. Hoop and axial stresses are 100.0 MPa and 50.00 MPa. */
rc98("mo-cf-1", 3, {
  p: [
    {"t": "p", "x": "A closed cylinder of diameter 600 mm and wall 6 mm has 2 MPa gauge pressure. Its $r/t$ is 50."},
    {"t": "step", "f": "σ_{hoop} = 2 × 300 / 6", "v": "100", "u": "MPa"},
    {"t": "step", "f": "σ_{axial} = 2 × 300 / 12", "v": "50.0", "u": "MPa", "fin": 1},
    {"t": "take", "x": "Compare with what the material and welds are rated for."},
  ],
});

/* mo-cf-1/card4 · major · For the same pressure, radius and allowable membrane stress, t_sphere/t_cylinder = (pr/(2σ))/(pr/σ) = 0.5000. */
rc98("mo-cf-1", 4, {
  p: [
    {"t": "p", "x": "A thin spherical wall has the same membrane stress in every tangent direction."},
    {"t": "eq", "eq": "σ = p r / (2 t)", "cap": "thin sphere"},
    {"t": "p", "x": "At the same radius, pressure and allowable membrane stress, the sphere needs [[half]] the thickness from the cylindrical hoop-stress equation."},
  ],
});

/* mo-cf-2#1 · critical · I = 1.080×10⁻⁶ m⁴. P/A = 8.333 MPa and Pec/I = 8.333 MPa, for 16.67 MPa in compression. */
qfix("mo-cf-2", 1, /^A 60 × 60 mm post is loaded with 30 kN of compression, 10 mm off centre\. What is the size of the compressive stress on the near face, the side the load is offset toward\?$/, q => {
  q.q = "A 60 × 60 mm post carries 30 kN of compression. The load is offset 10 mm from the centroid toward the midpoint of one face. What is the magnitude of the compressive stress on that near face?";
});

/* mo-cf-2#2 · major · For a rectangle with one-axis offset, σ_far = −P/(bh) + Pe(h/2)/(bh³/12) = (P/A)(−1 + 6e/h). */
qfix("mo-cf-2", 2, /^An axial compressive load is moved off centre\. What can happen on the far face\?$/, q => {
  q.q = "An axial compressive load on a rectangular post moves off centre toward one face, along a section axis. What can happen on the far face?";
  q.why = "As the offset grows, the bending contribution relieves compression on the far face and can put it in tension. Compression does not increase there, and the normal stress changes even at small offsets. This offset creates bending normal stress, not pure shear.";
});

/* mo-cf-2#3 · major · 40.0 + 10.0 = 50.0 MPa. The magnitude from perpendicular components would be √(40² + 10²) = 41.23 MPa. */
qfix("mo-cf-2", 3, /^At one point you have 40 MPa tension from bending and 10 MPa tension from axial load\. The total normal stress is…$/, q => {
  q.why = "The two tensile stresses act along the same axis at the same point, so add them to get 50 MPa. Subtracting would treat one contribution as compression. The square-root combination treats the contributions as perpendicular, and multiplying would give stress squared.";
});

/* mo-cf-2#4 · major */
qfix("mo-cf-2", 4, /^At a point there is σ = 60 MPa from bending and τ = 40 MPa from torsion\. What should you do\?$/, q => {
  q.why = "Normal stress and shear stress are different components of the same stress state. Use stress transformation or an appropriate failure criterion when assessing them together. Adding or subtracting the numbers by themselves has no physical meaning. Keeping only the larger one drops the shear contribution.";
});

/* mo-cf-2#5 · major */
qfix("mo-cf-2", 5, /^On the surface of a round shaft that is bent and twisted, where is the bending stress zero while the torsional shear stays at its peak\?$/, q => {
  q.q = "A circular shaft bends about a horizontal centroidal axis and is also in elastic torsion. Where on its surface is bending stress zero while torsional shear has its peak magnitude?";
  q.why = "The two sides meet the neutral axis at the surface, so bending stress there is zero and torsional shear has its peak magnitude. The top and bottom carry peak bending stress magnitudes. The centre has zero torsional shear and is inside the shaft.";
});

/* mo-cf-2#7 · major · σ_far/(P/A) = −1 + 6e/(60 mm), giving −1.000, −0.5000, 0 and +1.000. */
qfix("mo-cf-2", 7, /^Same compressive load, 60 mm post\. Rank by far-face stress from most compressive to most tensile\.$/, q => {
  q.q = "A 60 × 60 mm post carries the same compressive force in each case. The force is offset by e toward one face along a section axis. Rank the far-face stress from most compressive to most tensile.";
});

/* mo-cf-2#9 · major · For I = 1.080×10⁻⁶ m⁴, σ_direct = −13.89 MPa and σ_bend,far = +27.78 MPa. The sum is +13.89 MPa. */
qfix("mo-cf-2", 9, /^A student finds the far-face stress for a 50 kN push at e = 20 mm on a 60 × 60 mm post\. Which line first goes wrong\?$/, q => {
  q.q = "A student finds the far-face stress for a 50 kN push on a 60 × 60 mm post. The load is offset 20 mm from the centre toward one face, along a section axis. Which line first goes wrong?";
});

/* mo-cf-2/card1 · major */
rc98("mo-cf-2", 1, {
  p: [
    {"t": "p", "x": "For linear elasticity and small deflections, add matching stress components at the **same point**."},
    {"t": "p", "x": "Resolve torsional and transverse shear into components on the same face and axes before adding them."},
    {"t": "take", "x": "Then use the combined stress state for principal stresses or an appropriate failure criterion."},
  ],
});

/* mo-cf-2/card2 · major */
rc98("mo-cf-2", 2, {
  p: [
    {"t": "p", "x": "A force offset by $e$ from the centroid is the same as the force at the centre plus a moment $P e$."},
    {"t": "eq", "eq": "σ = N/A ± |M| c/I", "cap": "elastic bending · N positive in tension · ± by face"},
  ],
});

/* mo-cf-2/card3 · major · Direct stress = −13.89 MPa. The bending stress magnitude is 27.78 MPa, giving −41.67 MPa near and +13.89 MPa far. */
rc98("mo-cf-2", 3, {
  p: [
    {"t": "p", "x": "A 60 × 60 mm post carries 50 kN of compression, offset 20 mm toward the midpoint of the near face."},
    {"t": "step", "f": "−P/A = −50 000 / 3600", "v": "−13.9", "u": "MPa"},
    {"t": "step", "f": "P e c / I = 50 000 × 20 × 30 / 1.08×10^6", "v": "27.8", "u": "MPa"},
    {"t": "step", "f": "near face, far face", "v": "−41.7, +13.9", "u": "MPa", "fin": 1},
    {"t": "take", "x": "A compressive load put the far face into tension."},
  ],
});

/* mo-cf-2/card4 · major */
rc98("mo-cf-2", 4, {
  p: [
    {"t": "p", "x": "A round shaft bends about a horizontal axis and twists elastically. Bending stress peaks in magnitude at the top and bottom. Torsional shear peaks all around the surface."},
    {"t": "take", "x": "Combine the values at one point. The biggest of each load need not be at the same spot."},
  ],
  g: {at: 1, q: "Where should you evaluate bending and torsion to combine them?", o: [
    ["At the same point", 1, "Stresses belong to a point; take them at the same place."],
    ["At each load's separate peak", 0, "Separate peaks may act on different bits of material."],
  ]},
});

/* mo-cf-2/card5 · major · σ_far = (P/A)(−1 + 6e/h), so the no-tension limit for h = 0.0600 m is e = 0.0100 m. */
rc98("mo-cf-2", 5, {
  p: [
    {"t": "p", "x": "For a rectangular section with compression offset along one axis, $e ≤ h/6$ keeps the section free of [[tension]]. At the limit, the far face is unstressed."},
    {"t": "vt", "l": "60 mm post", "v": "e ≤ 10", "u": "mm"},
  ],
});

/* mo-cf-3#3 · major */
qfix("mo-cf-3", 3, /^On a principal plane, the shear stress is…$/, q => {
  q.why = "The principal planes have zero shear, where Mohr's circle crosses the normal-stress axis. Maximum in-plane shear appears at the top and bottom of the circle. The normal stress σ1 is a different component, and R measures maximum in-plane shear rather than shear on a principal plane.";
});

/* mo-cf-3#4 · major */
qfix("mo-cf-3", 4, /^What does the radius of Mohr's circle give\?$/, q => {
  q.why = "The radius gives the largest in-plane shear magnitude. The centre gives the average normal stress, and σ1 equals the centre plus the radius. Yield strength is a material property outside the stress transformation.";
});

/* mo-cf-3#5 · major · 2 × 30.0° = 60.0°. A 90.0° circle turn corresponds to 45.0° on the element. */
qfix("mo-cf-3", 5, /^You turn the element 30°\. How far does the point move round Mohr's circle\?$/, q => {
  q.why = "Mohr's circle turns through twice the physical angle, so a 30° turn of the element moves the point 60°. The 30° option uses the physical angle unchanged. The 15° option halves it, and 90° would require a 45° physical turn.";
});

/* mo-cf-4#3 · major */
qfix("mo-cf-4", 3, /^Between von Mises and Tresca, which never gives the larger n\?$/, q => {
  q.why = "Tresca's equivalent stress is at least as large as von Mises' for the same stress state. At the same tensile yield strength, its factor of safety is therefore at most as large. The two can tie for some stress states and differ for others. Using the largest principal stress alone is a different criterion.";
});

/* mo-cf-4#4 · major */
qfix("mo-cf-4", 4, /^Which materials are these two yield criteria meant for\?$/, q => {
  q.why = "Both describe the onset of yielding in ductile metals. Brittle ceramics and concrete in tension typically crack. Rubber can undergo large nonlinear elastic strains, which these metal-yield rules do not describe.";
});

/* mo-cf-4#5 · major · σ_VM = √[(200 MPa)²] = 200.0 MPa; τ_max = 100.0 MPa. A pure shear of 200 MPa would give √3 × 200 MPa = 346.4 MPa. */
qfix("mo-cf-4", 5, /^For uniaxial tension σ = 200 MPa, the von Mises stress is…$/, q => {
  q.why = "In uniaxial tension, the von Mises stress equals the applied tensile stress. Halving it confuses equivalent stress with maximum shear. Multiplying by √3 would apply to pure shear. Zero could occur for equal principal stresses in all three directions, rather than a uniaxial state.";
});

/* mo-cf-4#8 · major */
qfix("mo-cf-4", 8, /^Match each term\.$/, q => {
  q.pairs = [["von Mises", "distortion energy"], ["Tresca", "largest shear"], ["maximum normal stress criterion", "checks principal extremes against normal stress limits"], ["n", "strength divided by equivalent stress"]];
});

/* mo-cf-4#9 · critical · σ_VM = √(150² − 150×(−100) + (−100)²) MPa = 217.9 MPa. n_VM = 1.147 and n_Tresca = 1.000. */
qfix("mo-cf-4", 9, /^A student checks a ductile part with σ1 = 150 and σ2 = −100 MPa and S_y = 250 MPa\. Which line first goes wrong\?$/, q => {
  q.q = "A student checks a ductile part in plane stress with in-plane principal stresses of 150 MPa and −100 MPa, and S_y = 250 MPa. Which line first goes wrong?";
});

/* mo-cf-4/card4 · critical · σ_VM = √((88.3 MPa)² − (88.3 MPa)(−28.3 MPa) + (−28.3 MPa)²) = 105.3407 MPa. 250/105.3407 = 2.373, and 250/116.6 = 2.144. */
rc98("mo-cf-4", 4, {
  p: [
    {"t": "p", "x": "Same state:"},
    {"t": "step", "f": "σ' = √{88.3^2 − 88.3×(−28.3) + 28.3^2}", "v": "105.3", "u": "MPa"},
    {"t": "step", "f": "n = 250 / 105.3", "v": "2.37", "u": ""},
    {"t": "step", "f": "Tresca: n = 250 / 116.6", "v": "2.14", "u": "", "fin": 1},
  ],
});

/* mo-cf-4/card5 · major */
rc98("mo-cf-4", 5, {
  p: [
    {"t": "p", "x": "Brittle materials such as cast iron or glass can break with little yielding. The maximum-normal-stress rule checks the largest tensile and compressive principal stresses."},
    {"t": "take", "x": "Compare each with its matching [[ultimate]] strength."},
  ],
});

/* mo-cf-5#3 · major · In the lesson approximation, d/W → 0 gives Kt → 2 + 1³ = 3.000. */
qfix("mo-cf-5", 3, /^A very small round hole in a very wide plate in tension has Kt of about…$/, q => {
  q.why = "A small circular hole in a very wide plate under remote uniaxial tension approaches Kt = 3. A value of 1 would mean uniform stress, 1.5 underestimates the circular-hole peak, and 10 would require a much stronger concentration than this geometry gives.";
});

/* mo-cf-5#4 · major */
qfix("mo-cf-5", 4, /^How do you lower Kt at a shoulder on a shaft\?$/, q => {
  q.why = "A larger fillet radius smooths the shoulder transition and lowers its elastic stress concentration for the same shaft dimensions and loading. A sharper corner raises it. Stronger steel does not change this geometry. A keyway introduces an additional stress concentration.";
});

/* mo-cf-5#5 · major */
qfix("mo-cf-5", 5, /^Where does a stress concentration matter most\?$/, q => {
  q.why = "Under repeated loading, peak stress can help initiate fatigue cracks. A brittle material offers little plastic redistribution, while a ductile one under a steady load can sometimes redistribute a local peak. Without load there is no applied stress to amplify, and the effect is not specific to rubber in compression.";
});

/* mo-cf-5#7 · major · Kt = 2 + (1−d/W)³. A value of 2.941 comes from d/W = 0.0200; the question gives only the limiting case d/W → 0. */
qfix("mo-cf-5", 7, /^Rank these by Kt on the net section, smallest first\.$/, q => {
  q.why = "The fit decreases as the hole takes up more of the width. The three specified holes give Kt values of 2.064, 2.216 and 2.512 in the listed order. For a tiny hole the ratio approaches 3.";
});

/* mo-cf-5#8 · major */
qfix("mo-cf-5", 8, /^Match each term\.$/, q => {
  q.pairs = [["σ_nom", "average stress on the specified section"], ["Kt", "ratio of peak to nominal stress"], ["fillet", "rounded inside corner"], ["notch", "cut or indentation in a section"]];
});

/* mo-cf-5#9 · major · Gross-section calculation alone gives 50.00 MPa. Multiplying by the net-section factor yields the intentionally wrong 125.6 MPa before rounding. A_net = 8.000×10⁻⁴ m², σ_net = 62.50 MPa, and Kt = 2.512 gives 157.0 MPa. */
qfix("mo-cf-5", 9, /^A student finds the peak stress at a 20 mm hole in a 100 × 10 plate carrying 50 kN\. Which line first goes wrong\?$/, q => {
  q.lines = ["Use gross area for this Kt: A = 1000 mm² and σ_nom = 50 MPa.", "Take Kt = 2.51 from the net-section fit.", "Peak stress = 2.51 × 50 = 126 MPa."];
  q.q = "A student uses a net-section Kt to find the peak stress at a 20 mm central hole in a 100 mm wide, 10 mm thick plate carrying 50 kN in tension. Which line first goes wrong?";
});

/* mo-cf-5/card1 · major */
rc98("mo-cf-5", 1, {
  p: [
    {"t": "eq", "eq": "σ_{max} = K_t σ_{nom}", "cap": "elastic · K_t from charts or analysis"},
    {"t": "p", "x": "Use the **nominal stress** definition that goes with the chosen $K_t$. A hole chart may use the remaining net area."},
    {"t": "p", "x": "$K_t$ depends on the geometry and the type of loading."},
  ],
});

/* mo-cf-5/card2 · major */
rc98("mo-cf-5", 2, {
  p: [
    {"t": "p", "x": "A tiny round hole in a wide plate under tension."},
    {"t": "take", "x": "K_t is about 3, however small the hole, as long as it is small next to the plate."},
  ],
  g: {at: 1, q: "Does a very small hole have a smaller Kt?", o: [
    ["No: still about 3", 1, "The ratio approaches 3 as the hole diameter becomes small relative to the plate width."],
    ["Yes: it's tiny", 0, "The disturbance is smaller in area, but the peak ratio at its edge is the same."],
  ]},
});

/* mo-cf-5/card3 · major · A_net = 8.000×10⁻⁴ m², σ_nom = 62.50 MPa, Kt ≈ 2.512 and σ_max ≈ 157.0 MPa. */
rc98("mo-cf-5", 3, {
  p: [
    {"t": "p", "x": "A 100 mm wide, 10 mm thick plate has a central 20 mm round hole and 50 kN of tension. Use the net-section fit $K_t ≈ 2 + (1 − d/W)^3$."},
    {"t": "step", "f": "σ_{nom} = 50 000 / (80 × 10)", "v": "62.5", "u": "MPa"},
    {"t": "step", "f": "K_t = 2 + 0.8^3", "v": "2.51"},
    {"t": "step", "f": "σ_{max} = 2.51 × 62.5", "v": "157", "u": "MPa", "fin": 1},
  ],
});

/* mo-cf-5/card5 · major */
rc98("mo-cf-5", 5, {
  p: [
    {"t": "p", "x": "Under a steady load, a ductile material can sometimes redistribute a local stress peak by yielding."},
    {"t": "take", "x": "Stress peaks can help start fatigue cracks or trigger brittle fracture. The loading history and material resistance also matter."},
  ],
});

/* mo-de-1#3 · major · δ_max = 5wL⁴/(384EI), so the factor is 2⁴ = 16. */
qfix("mo-de-1", 3, /^A uniformly loaded beam's span doubles, same w per length\. Its midspan deflection is multiplied by…$/, q => {
  q.q = "A simply supported beam's span doubles. The uniform load per metre, E and cross-section stay the same. Its midspan deflection is multiplied by…";
  q.why = "At fixed w and EI, deflection scales as L⁴. The factor eight uses the cubic span dependence for a fixed point load. Four uses an L² dependence, and two assumes direct proportionality to span.";
});

/* mo-de-1#4 · major · I = bh³/12 so I doubles cubically and δ_new/δ_old = 1/2³ = 0.125. */
qfix("mo-de-1", 4, /^Doubling the depth of a rectangular beam \(same load\) changes its deflection by…$/, q => {
  q.q = "Only the depth of a rectangular beam doubles. Width, span, material, supports and load stay the same. What is the factor on its deflection?";
});

/* mo-de-1#6 · major · δL = P a²(3L−a)/(6EI). For a = L/2 this gives 5PL³/(48EI), between the simple-span PL³/(48EI) and the cantilever-tip PL³/(3EI). */
qfix("mo-de-1", 6, /^Same beam, same load P and span \(cantilever length equals span\)\. Rank by deflection, smallest first\.$/, q => {
  q.q = "The same beam and point load P are used with the supports and load positions below. Rank by maximum deflection magnitude, smallest first.";
  q.why = "The simply supported beam peaks at midspan. The cantilever peaks at its free tip in both cases. The midpoint load gives less tip sag than the same load at the tip.";
});

/* mo-de-1/card1 · major */
rc98("mo-de-1", 1, {
  p: [
    {"t": "p", "x": "Maximum sag for slender, linear-elastic beams with constant $EI$ and small deflections."},
    {"t": "eq", "eq": "δ = P L^3 / (3 E I)", "cap": "cantilever, load at the free end"},
    {"t": "eq", "eq": "δ = P L^3 / (48 E I)", "cap": "simply supported, load at midspan"},
    {"t": "eq", "eq": "δ = 5 w L^4 / (384 E I)", "cap": "simply supported, uniform load w per length"},
  ],
});

/* mo-de-1/card2 · major */
rc98("mo-de-1", 2, {
  p: [
    {"t": "p", "x": "All three assume a linear elastic, slender beam with small deflections."},
    {"t": "p", "x": "$EI$ is the **flexural rigidity**. For the same span, loading and supports, doubling it makes the sag [[half]] as large."},
  ],
});

/* mo-de-1/card3 · major · δ_new/δ_old = (2L/L)³ = 8.000. */
rc98("mo-de-1", 3, {
  p: [
    {"t": "p", "x": "Double the span of a simply supported beam. Keep its centre load and $EI$ the same."},
    {"t": "take", "x": "The deflection grows 8 times, because it goes as L^3."},
  ],
  g: {at: 1, q: "What happens to the sag?", o: [
    ["It grows 8 times", 1, "δ ∝ L³: 2³ = 8."],
    ["It doubles", 0, "Deflection isn't linear in span; the longer beam also has a longer lever arm."],
  ]},
});

/* mo-de-1/card4 · major · I = 4.167×10⁻⁶ m⁴ and δ = 4000 N × (3.000 m)³/(48 × 200 GPa × I) = 2.700 mm. */
rc98("mo-de-1", 4, {
  p: [
    {"t": "p", "x": "A simply supported 3 m steel beam (50 × 100 mm, E = 200 GPa) carries 4 kN at midspan."},
    {"t": "step", "f": "δ = 4000 × 3000^3 / (48 × 200 000 × 4.17×10^6)", "v": "2.70", "u": "mm", "fin": 1},
    {"t": "take", "x": "Use N, mm and MPa and δ comes out in mm."},
  ],
});

/* mo-de-2#0 · major */
qfix("mo-de-2", 0, /^Which condition makes superposition of deflections valid\?$/, q => {
  q.why = "Small deflections and linear elasticity keep the load-to-deflection relation linear if the supports stay the same. Yielding changes the material response. Large deflection changes the geometry. Using different materials for separate load cases would change the system being added.";
});

/* mo-de-2#1 · major · 0.00310 m + 0.00140 m = 0.00450 m. */
qfix("mo-de-2", 1, /^At midspan one load alone gives 3\.1 mm and another gives 1\.4 mm\. What is the total there\?$/, q => {
  q.q = "On a linear-elastic beam with small deflections, one load alone gives 3.1 mm downward at midspan and another gives 1.4 mm downward there. What is the total downward deflection?";
});

/* mo-de-2#3 · critical, major */
qfix("mo-de-2", 3, /^Two downward loads: A peaks at 1 m and B peaks at 2 m from one end\. The true maximum deflection of both together is…$/, q => {
  q.q = "Two downward loads on a simply supported beam give small elastic deflections. Each load alone gives a unique downward peak at a different interior point. How does the maximum downward deflection with both loads compare?";
  q.ans = "Greater than either peak, less than their sum";
  q.why = "Each load adds some downward deflection where the other peaks, so the total exceeds each single-load peak. Their sum is unattainable since the peaks are at different points. The two downward responses cannot cancel.";
});

/* mo-de-2#4 · major */
qfix("mo-de-2", 4, /^You double every load on an elastic beam\. The deflections…$/, q => {
  q.q = "You double all loads on a linear-elastic beam, and deflections remain small with the same supports. Its deflections…";
  q.why = "A linear response doubles with the load. It cannot stay constant when a nonzero load response is doubled. Factors of four and eight would require quadratic and cubic load dependences.";
});

/* mo-de-2#5 · major */
qfix("mo-de-2", 5, /^Which is a case where superposition should not be used\?$/, q => {
  q.q = "Which case violates the assumptions for adding beam deflections?";
  q.why = "The yielded beam has left the linear elastic range. Two small point loads, a point load plus self-weight, or three loads can all be added when those cases stay linear with the same supports.";
  q.wrong = ["Two small point loads with linear-elastic response", "A small, linear-elastic response to a point load and self-weight", "Three loads with small, linear-elastic response"];
});

/* mo-de-2#6 · critical · With I = 4.167×10⁻⁶ m⁴, δ_w = 2.531 mm, δ_P = 2.700 mm and the sum is 5.231 mm. */
qfix("mo-de-2", 6, /^At midspan of the 3 m, 50 × 100 steel beam, rank these by deflection, smallest first\.$/, q => {
  q.q = "A simply supported steel beam is 3 m long, 50 mm wide and 100 mm deep, with E = 200 GPa. Rank the downward deflections at midspan, smallest first.";
});

/* mo-de-2#8 · major · For the lesson example (simply supported, L = 3 m, EI = 8.333×10⁵ N·m², P = 4 kN at 0.750 m), δ_P(a) = 1.519 mm and δ_P(L/2) = 1.856 mm. With δ_w = 2.531 mm, δ_total = 4.387 mm. */
qfix("mo-de-2", 8, /^A point load at 0\.75 m sags the beam 1\.52 mm under itself; the uniform load sags midspan 2\.53 mm\. A student wants the midspan total\. Which line first goes wrong\?$/, q => {
  q.why = "To add deflections at midspan, use both load cases evaluated at midspan. The given 1.52 mm is at the point load, so it cannot be added to the given midspan value.";
});

/* mo-de-2/card2 · major · I = 4.167×10⁻⁶ m⁴, giving δ_P = 2.700 mm, δ_w = 2.531 mm and δ_sum = 5.231 mm. */
rc98("mo-de-2", 2, {
  p: [
    {"t": "p", "x": "A simply supported 3 m steel beam (E = 200 GPa, 50 × 100 mm) carries 4 kN at midspan and 2 kN/m along the span."},
    {"t": "eq", "eq": "δ_P = P L^3 / (48 E I)", "cap": "centre load · small elastic deflection"},
    {"t": "step", "f": "δ_P at midspan", "v": "2.70", "u": "mm"},
    {"t": "step", "f": "δ_w = 5 w L^4 / (384 E I)", "v": "2.53", "u": "mm"},
    {"t": "step", "f": "δ = δ_P + δ_w", "v": "5.23", "u": "mm", "fin": 1},
  ],
});

/* mo-de-2/card4 · major */
rc98("mo-de-2", 4, {
  p: [
    {"t": "p", "x": "With linear elasticity, small deflections and unchanged supports, bending stresses add at the same point."},
    {"t": "take", "x": "The same linearity covers reactions, moments, slopes and deflections."},
  ],
});

/* mo-de-3#2 · critical · δ_lim = 3.000 m/360 = 8.333×10⁻³ m. I_min = 8000 N × (3.000 m)³/(48 × 200 GPa × δ_lim) = 2.700×10⁻⁶ m⁴. */
qfix("mo-de-3", 2, /^A 3 m steel beam \(E = 200 GPa\) carries 8 kN at midspan with a limit of L\/360\. What is the smallest I needed\?$/, q => {
  q.q = "A simply supported steel beam spans 3 m (E = 200 GPa) and carries 8 kN at midspan. What is the smallest I that meets an L/360 midspan deflection limit?";
});

/* mo-de-3#3 · major */
qfix("mo-de-3", 3, /^Swapping to a higher-strength steel of the same size, the deflection…$/, q => {
  q.why = "At the same load and dimensions, deflection is inversely proportional to E. A higher yield strength generally leaves E nearly unchanged. Halving would require twice E, doubling would require half E, and a finite E cannot make a loaded beam perfectly rigid.";
});

/* mo-de-3#4 · major */
qfix("mo-de-3", 4, /^Which change cuts deflection most for the same material and weight budget\?$/, q => {
  q.q = "For a rectangular beam with the same material, span, loading and cross-sectional area, which change reduces bending deflection?";
  q.why = "For a rectangle at fixed area, I = Ah²/12. A deeper section raises I and reduces bending deflection. A wider, shallower rectangle lowers I. A stronger grade with similar E or a smoother surface leaves the elastic bending stiffness essentially unchanged.";
});

/* mo-de-3#5 · major */
qfix("mo-de-3", 5, /^What does a serviceability limit protect\?$/, q => {
  q.why = "Serviceability limits address performance during use, such as excessive movement, cracked finishes or poor alignment. Breaking and yielding are strength concerns. Paint colour is an appearance choice rather than a deflection or vibration criterion.";
});

/* mo-de-3#6 · major · δ/(L/360) = 5×360×wL³/(384EI). Relative to 2 m, the ratios grow by factors 1.000, 3.375, 8.000 and 27.00. */
qfix("mo-de-3", 6, /^The same uniform load per metre: rank these spans by deflection ÷ \(L\/360\), smallest first\.$/, q => {
  q.q = "Simply supported beams have the same EI and the same uniform load per metre. Rank the spans by midspan deflection divided by L/360, smallest first.";
});

/* mo-de-3/card2 · critical · In the small-deflection elastic model, σ/σ_allow ∝ L² and δ/(L/360) ∝ L³. The order of limit crossings depends on the coefficients. */
rc98("mo-de-3", 2, {
  p: [
    {"t": "p", "x": "Lengthen a simply supported beam at fixed section, material and uniform load per metre. Bending stress grows as $L^2$."},
    {"t": "p", "x": "Deflection grows as L^4 while the limit L/360 only grows as L."},
    {"t": "take", "x": "So long beams are often governed by deflection."},
  ],
  g: {at: 2, q: "Which grows faster with span, relative to its limit?", o: [
    ["Deflection", 1, "Deflection divided by its L/360 limit grows as L³."],
    ["Stress", 0, "Stress divided by its fixed limit grows as L², slower than L³."],
  ]},
});

/* mo-de-3/card3 · major · For 3.000 m, σ = 27.00 MPa and δ = 2.531 mm, or 30.38% of L/360. For 6.000 m, σ = 108.0 MPa and δ = 40.50 mm, or 243.0%. */
rc98("mo-de-3", 3, {
  p: [
    {"t": "p", "x": "Simply supported steel beam, 50 × 100 mm, E = 200 GPa, w = 2 kN/m. Limits are 150 MPa and L/360."},
    {"t": "tbl", "head": ["span", "stress", "deflection"], "rows": [["3 m", "27 MPa (18 %)", "2.53 mm (30.4 %)"], ["6 m", "108 MPa (72 %)", "40.5 mm (243 %)"]]},
    {"t": "take", "x": "At 6 m the stress limit is not reached, yet the deflection limit is far exceeded."},
  ],
});

/* mo-de-3/card4 · major */
rc98("mo-de-3", 4, {
  p: [
    {"t": "p", "x": "A higher-strength steel can raise the stress limit. Its $E$ is still close to 200 GPa."},
    {"t": "p", "x": "With the same loads, geometry and supports, deflection stays [[about the same]]."},
  ],
});

/* mo-de-3/card5 · major */
rc98("mo-de-3", 5, {
  p: [
    {"t": "p", "x": "For stiffness: add depth, shorten the span, add a support, or use a material with a [[higher]] E."},
    {"t": "take", "x": "For a rectangular section at fixed width, $I$ grows with the cube of the depth."},
    {"t": "eq", "eq": "δ_P = P L^3 / (48 E I)", "cap": "simply supported, centre point load"},
    {"t": "eq", "eq": "δ_w = 5 w L^4 / (384 E I)", "cap": "simply supported, uniform load · both assume constant EI and small elastic deflections"},
  ],
});

/* mo-de-4#3 · critical */
qfix("mo-de-4", 3, /^About which axis does a column buckle\?$/, q => {
  q.q = "A slender column has the same effective length about both principal axes. About which axis does it first buckle in Euler's model?";
});

/* mo-de-4#4 · major */
qfix("mo-de-4", 4, /^A very slender steel column is made from higher-strength steel\. Its Euler load…$/, q => {
  q.q = "A very slender elastic steel column is made from higher-strength steel. Its dimensions and supports stay the same. Its Euler load…";
  q.why = "For a slender elastic column, the Euler load depends on E, I and effective length. At unchanged geometry and supports, a higher yield strength does not increase this load. The similar steel modulus also rules out a meaningful drop or a doubling.";
});

/* mo-de-4#5 · major */
qfix("mo-de-4", 5, /^Halving a column's effective length multiplies P_cr by…$/, q => {
  q.why = "Euler load is inversely proportional to effective length squared. Halving it gives four times the load. A factor of two uses a first power, eight uses a cube, and one half reverses the dependence.";
});

/* mo-de-4#7 · major */
qfix("mo-de-4", 7, /^Match each end condition to its K\.$/, q => {
  q.why = "These K values assume ideal end conditions. A fixed end prevents lateral translation and rotation, a pinned end allows rotation, and a free end allows both. Use the actual restraint when the ideal conditions do not apply.";
});

/* mo-de-4#8 · major · I_weak = 0.0400 × 0.0200³/12 = 2.667×10⁻⁸ m⁴. I_strong = 0.0200 × 0.0400³/12 = 1.067×10⁻⁷ m⁴. */
qfix("mo-de-4", 8, /^A student finds the buckling load of a 20 × 40 column\. Which line first goes wrong\?$/, q => {
  q.q = "A student finds the Euler load of a column with a 20 × 40 mm rectangular section and the same effective length about both axes. Which line first goes wrong?";
});

/* mo-de-4/card1 · major */
rc98("mo-de-4", 1, {
  p: [
    {"t": "eq", "eq": "P_{cr} = π^2 E I / (K L)^2", "cap": "straight, slender, elastic column, load along the axis"},
    {"t": "p", "x": "Compare the Euler load for each axis. With the same effective length, the smallest $I$ gives the [[lowest]] load."},
  ],
});

/* mo-de-4/card3 · major · I values are 2.667×10⁻⁸ and 1.067×10⁻⁷ m⁴, so the strong-axis Euler load is four times the weak-axis load for equal K·L. */
rc98("mo-de-4", 3, {
  p: [
    {"t": "p", "x": "A 20 × 40 mm bar in compression can bow two ways. Both axes have the same effective length."},
    {"t": "take", "x": "It buckles about the weak axis, the one with the smaller I."},
  ],
  g: {at: 1, q: "Which way does it go?", o: [
    ["About the weak axis", 1, "The smaller I gives the lower critical load, which is reached first."],
    ["About the strong axis", 0, "With the same effective length, the strong axis has a higher critical load."],
  ]},
});

/* mo-de-4/card5 · major */
rc98("mo-de-4", 5, {
  p: [
    {"t": "eq", "eq": "r = √{I / A}", "cap": "radius of gyration · use I about the axis being checked"},
    {"t": "p", "x": "The **slenderness** $K L / r$ helps identify when Euler applies. Stocky columns can yield before the Euler load."},
  ],
});

/* mo-to-1#2 · major */
qfix("mo-to-1", 2, /^At the centre of a solid shaft in torsion, the shear stress is…$/, q => {
  q.why = "Shear stress is zero on the axis because τ = Tρ/J and ρ = 0. The maximum is at the surface. Half the surface stress occurs at half the radius. A uniform value would ignore the change with radius.";
});

/* mo-to-1#3 · critical, major · At fixed T, τ_max = 16T/(πd³), so the ratio is 1/2³ = 0.125. */
qfix("mo-to-1", 3, /^A shaft's diameter doubles at the same torque\. Its surface shear stress becomes…$/, q => {
  q.q = "A solid round shaft's diameter doubles at the same torque. Its surface shear stress becomes…";
  q.why = "The surface stress varies as 1/d³. One quarter uses area scaling, one half treats the relation as inverse diameter, and one sixteenth uses the d⁴ dependence of J without including the increase in surface radius.";
});

/* mo-to-1/card1 · major */
rc98("mo-to-1", 1, {
  p: [
    {"t": "p", "x": "In a round shaft under elastic torsion, each section turns like a rigid disc. Points farther from the axis move farther."},
    {"t": "take", "x": "Zero at the centre, largest at the surface, in a straight line."},
  ],
  g: {at: 1, q: "Where is the shear stress largest?", o: [
    ["At the surface", 1, "Points farthest from the axis are sheared the most."],
    ["The same everywhere", 0, "Pure tension is uniform across a bar. Twisting isn't: the core barely deforms."],
  ]},
});

/* mo-to-1/card2 · major */
rc98("mo-to-1", 2, {
  p: [
    {"t": "vars", "vars": [["T", "torque", "N·mm"], ["ρ", "radius of the point", "mm"], ["J", "polar second moment", "mm^4"]]},
    {"t": "eq", "eq": "τ = T ρ / J", "cap": "round shaft, elastic · away from the ends"},
    {"t": "p", "x": "In the same section at fixed torque, doubling $ρ$ [[doubles]] the shear stress."},
  ],
});

/* mo-to-1/card3 · major */
rc98("mo-to-1", 3, {
  p: [
    {"t": "eq", "eq": "J = π d^4 / 32", "cap": "solid round shaft · the surface is at c = d/2"},
    {"t": "vt", "l": "d = 25 mm", "v": "38.3×10^3", "u": "mm^4"},
    {"t": "p", "x": "With the same length and material, a larger diameter makes the shaft [[stiffer]] in twist because $J$ grows as $d^4$."},
  ],
});

/* mo-to-1/card4 · major */
rc98("mo-to-1", 4, {
  p: [
    {"t": "p", "x": "At the surface, $ρ = c$:"},
    {"t": "eq", "eq": "τ_{max} = 16 T / (π d^3)", "cap": "solid round shaft · linear elastic · away from the ends"},
    {"t": "vt", "l": "200 N·m on d = 25 mm", "v": "65.2", "u": "MPa"},
  ],
});

/* mo-to-2#1 · major */
qfix("mo-to-2", 1, /^What are the units of φ from φ = TL\/\(GJ\)\?$/, q => {
  q.why = "With consistent units, TL/(GJ) is dimensionless and gives an angle in radians. Convert that angle to degrees by multiplying by 180/π. Millimetres measure length and MPa measure stress.";
});

/* mo-to-2#10 · critical, major */
qfix("mo-to-2", 10, /^A stepped shaft carries one torque through a thick part and a thin part of equal length\. Which part gives more twist\?$/, q => {
  q.q = "One torque passes through the thick and thin solid round segments of a shaft. The segments are made of the same material and have equal lengths. Which segment twists more?";
  q.why = "With the same torque, length and G, the smaller J gives more twist. The thick part has the larger J. Equal length does not make the twists equal, and total length alone leaves out the diameter of each segment.";
});

/* mo-to-2#2 · major · φ_Al/φ_steel = 77/26 = 2.962. */
qfix("mo-to-2", 2, /^A steel shaft is swapped for an aluminium one of the same size and torque\. Its twist…$/, q => {
  q.q = "A solid steel shaft (G = 77 GPa) is swapped for an aluminium one (G = 26 GPa) with the same dimensions and torque. Its twist…";
  q.why = "Twist is inversely proportional to G, so the new twist is about three times the old one. An unchanged twist ignores the material change. One third reverses the ratio. Double would require the shear modulus to be halved.";
});

/* mo-to-2#3 · critical, major */
qfix("mo-to-2", 3, /^Same change, steel to aluminium\. What happens to the surface shear stress\?$/, q => {
  q.q = "A solid steel shaft is replaced by a solid aluminium shaft of the same dimensions at the same torque. Both are linear elastic. What happens to the surface shear stress?";
  q.why = "The same torque, outer radius and polar second moment give the same surface stress. The modulus ratio changes the twist, so multiplying or dividing the stress by that ratio changes the wrong quantity. The shaft still carries torque, so the surface stress stays nonzero.";
});

/* mo-to-2#4 · major */
qfix("mo-to-2", 4, /^Which is a stiffness requirement rather than a strength one\?$/, q => {
  q.why = "A twist limit restricts deformation, so it is a stiffness requirement. A shear stress limit and avoiding yield are strength checks. Surviving a shock is a loading or failure requirement without a stated deformation limit.";
});

/* mo-to-2/card5 · major */
rc98("mo-to-2", 5, {
  p: [
    {"t": "p", "x": "For a stepped shaft, find the torque in each part, then add the twists:"},
    {"t": "eq", "eq": "φ = Σ T L / (G J)", "cap": "uniform elastic segments · each has a constant signed torque"},
    {"t": "take", "x": "With equal length, material and torque, the thinner segment twists more."},
  ],
});

/* mo-to-3#3 · major */
qfix("mo-to-3", 3, /^At the same power, doubling a shaft's speed…$/, q => {
  q.why = "At fixed power, multiplying speed by two divides torque by two. Doubling torque reverses the dependence. An unchanged torque would require power to double. Quartering would require an inverse-square relation.";
});

/* mo-to-3#4 · major */
qfix("mo-to-3", 4, /^Why is the low-speed output shaft of a reduction gearbox usually thicker\?$/, q => {
  q.why = "At comparable transmitted power, the lower output speed gives higher torque. The output turns slower, its power is reduced by losses, and the torque increase does not require a weaker steel grade.";
});

/* mo-to-3#7 · major */
qfix("mo-to-3", 7, /^Match each quantity to its unit\.$/, q => {
  q.why = "Torque times angular speed gives power. To get watts from torque in N·m, use angular speed in rad/s. Convert rev/min to rad/s first.";
});

/* mo-to-3/card4 · major · The ratio is 10^(1/3) = 2.154. Using 15 kW at 1500 and 150 rev/min gives 22.99 and 49.54 mm. */
rc98("mo-to-3", 4, {
  p: [
    {"t": "p", "x": "Choose the **allowable** shear stress (the most your design permits), then size a solid shaft:"},
    {"t": "eq", "eq": "d = (16 T / (π τ))^{1/3}", "cap": "solid round shaft, elastic torsion only"},
    {"t": "vt", "l": "τ = 40 MPa, T = 95.5 and 955 N·m", "v": "23.0 and 49.5", "u": "mm"},
    {"t": "take", "x": "At the same allowable stress, ten times the torque needs about 2.15 times the diameter."},
  ],
});

/* mo-to-4#1 · critical · J = π(0.050⁴ − 0.040⁴)/32 = 3.623×10⁻⁷ m⁴. τ = 800 N·m × 0.0250 m/J = 55.21 MPa. */
qfix("mo-to-4", 1, /^The same 50\/40 mm tube carries 800 N·m\. What is its maximum shear stress\?$/, q => {
  q.q = "A hollow round shaft with a 50 mm outer diameter and a 40 mm inner diameter carries 800 N·m. What is its maximum shear stress?";
});

/* mo-to-4#10 · critical, major */
qfix("mo-to-4", 10, /^A tube and a solid rod have the same mass and length\. At the same peak shear stress, which takes more torque\?$/, q => {
  q.q = "A round tube and a solid round rod have the same material, mass and length. For elastic torsion at the same peak shear stress, which carries more torque?";
  q.why = "The tube puts equal area farther from the axis and has the larger torsional section modulus J/c. The solid rod's smaller diameter leaves the material closer to the axis. Equal mass fixes the area in this case, while torque capacity also depends on where that area sits.";
});

/* mo-to-4#11 · major · J/c = 8.590×10⁻⁶ m³ for the tube and 3.637×10⁻⁶ m³ for the solid rod using d = 26.46 mm. Their ratio is 2.362. */
qfix("mo-to-4", 11, /^A 40\/30 mm tube has the same area as a solid 26\.46 mm rod\. At the same peak stress, the tube's torque is how many times the rod's\?$/, q => {
  q.why = "At the same peak shear stress, torque is proportional to J/c. Dividing the two torsional section moduli gives 2.362. Comparing J alone forgets that the peak stress is taken at a different radius in each section.";
});

/* mo-to-4#2 · critical · The common density and length cancel. A_tube/A_solid = 1 − (48/60)² = 0.360. */
qfix("mo-to-4", 2, /^A tube has 60 mm outer and 48 mm inner diameter\. Its mass is what percentage of a solid 60 mm shaft of the same length\?$/, q => {
  q.q = "A tube has 60 mm outer and 48 mm inner diameter. What percentage of the mass of a solid 60 mm shaft does it have if both have the same material and length?";
});

/* mo-to-4#3 · major */
qfix("mo-to-4", 3, /^Why does removing a shaft's core cost little torsional strength\?$/, q => {
  q.q = "Why does removing a small central core at fixed outside diameter cost little elastic torque capacity?";
  q.why = "Material close to the axis carries little torque because both its shear stress and its moment arm are small. The core has mass. The steel need not vary in strength across the section. Although torque enters at the ends, stresses carry it through every cross-section.";
});

/* mo-to-4#5 · major */
qfix("mo-to-4", 5, /^What limits making the wall extremely thin\?$/, q => {
  q.why = "A thin wall can lose its shape by buckling or denting. At fixed outer diameter, J and mass both fall as the wall thins, but J remains positive for any positive thickness. A thin wall can still transmit torque within its limits.";
});

/* mo-to-4/card1 · major */
rc98("mo-to-4", 1, {
  p: [
    {"t": "eq", "eq": "J = π (d_o^4 − d_i^4) / 32", "cap": "hollow round shaft · c = d_o / 2"},
    {"t": "p", "x": "In elastic torsion, the peak is still $τ = T c / J$. At the same outer diameter, the hollow shaft has the smaller $J$."},
  ],
});

/* mo-to-4/card4 · major · Area equality gives d_s = √(0.040² − 0.030²) m = 26.46 mm. The elastic torque ratio at equal peak shear is 2.362. */
rc98("mo-to-4", 4, {
  p: [
    {"t": "p", "x": "Compare the tube with a solid rod of the same material, length and mass. The rod is about 26.5 mm across."},
    [{"t": "pc", "l": "Solid 26.5 mm", "c": "torque at the same τ", "v": "1×"}, {"t": "pc", "l": "Tube 40 / 30 mm", "c": "torque at the same τ", "v": "2.36×"}],
    {"t": "take", "x": "Pushing material outward pays."},
  ],
});

/* Python fill-answer verification for b339. Calculations use SI internally.
   Each entry shows the Python expression, converted to the question's answer unit.
   mm = 1e-3 m, mm2 = mm**2, mm3 = mm**3, mm4 = mm**4,
   kN = 1e3 N, MPa = 1e6 Pa and GPa = 1e9 Pa.
   A(d) = pi*(d*mm)**2/4; J(d,di=0) = pi*((d*mm)**4-(di*mm)**4)/32;
   I(b,h) = (b*mm)*(h*mm)**3/12; S(b,h) = I(b,h)/(h*mm/2).
   stretch(p,l,a,e) = p*kN*l/(a*mm2*e*GPa)/mm;
   stress(p,a) = p*kN/(a*mm2)/MPa; twist(t,l,d,g) = t*l/(g*GPa*J(d));
   tau(t,d,di=0,r=d/2) = t*r*mm/J(d,di)/MPa.
   omega(n) = 2*pi*n/60; torque(p,n) = p*kN/omega(n);
   dia(t,ta) = (16*t/(pi*ta*MPa))**(1/3)/mm.
   beam(p,l,e,i,c) = p*l**3/(c*e*GPa*i)/mm;
   udl(w,l,e,i) = 5*w*l**4/(384*e*GPa*i)/mm;
   euler(e,i,l,k) = pi**2*(e*GPa)*i/(k*l)**2/kN.
   y8 is the area-weighted centroid of the transformed 8 mm steel plate
   and timber: (0.0200*0.108 + (200/11)*0.0008*0.004)/(0.0200 + (200/11)*0.0008) m.
   ps(x,y,t) gives (C+R,C-R,R), C=(x+y)/2, R=sqrt(((x-y)/2)**2+t**2).
   vm(x,y) = sqrt(x*x-x*y+y*y); kt(d,w) = 2+(1-d/w)**3;
   peak(d,w,t,p) = kt(d,w)*stress(p,(w-d)*t).

   mo-ax-1#0: stress(20,A(16)/mm2) = 99.47 MPa
   mo-ax-1#1: 1.2*mm/.8*1e6 = 1500 µε
   mo-ax-1#2: 69*GPa*800e-6/MPa = 55.2 MPa
   mo-ax-1#9: stretch(15,1.5,A(12)/mm2,69) = 2.883 mm

   mo-ax-2#0: stretch(18,1.5,250,69) = 1.565 mm
   mo-ax-2#5: stretch(15+25,.5,500,200)+stretch(25,.4,250,200) = 0.4 mm
   mo-ax-2#9: abs(25-40) = 15 kN

   mo-ax-3#4: 80*200/(200+69) = 59.48 kN
   mo-ax-3#5: 90*(1.2-.4)/1.2 = 60 kN
   mo-ax-3#6: 120*(69*800)/(200*200+69*800) = 69.58 kN

   mo-ax-4#0: 23e-6*50*3/mm = 3.45 mm
   mo-ax-4#1: 200*GPa*12e-6*30/MPa = 72 MPa
   mo-ax-4#5: 200*GPa*12e-6*25*500*mm2/kN = 30 kN
   mo-ax-4#9: 69*GPa*(23e-6*60-.5*mm/1.5)/MPa = 72.22 MPa

   mo-to-1#0: tau(400,30) = 75.45 MPa
   mo-to-1#1: tau(500,40,r=10) = 19.89 MPa
   mo-to-1#5: tau(120,20) = 76.39 MPa

   mo-to-2#0: degrees(twist(500,2,40,77)) = 2.961 °
   mo-to-2#5: degrees(twist(300,1,30,26)) = 8.314 °
   mo-to-2#6: degrees(twist(150,.5,30,77)+twist(150,.3,20,77)) = 2.833 °

   mo-to-3#0: torque(7.5,900) = 79.58 N·m
   mo-to-3#1: 250*omega(600)/kN = 15.71 kW
   mo-to-3#2: dia(torque(22,1000),50) = 27.76 mm
   mo-to-3#5: dia(torque(30,600),40) = 39.32 mm

   mo-to-4#0: J(50,40)/mm4 = 3.623e+05 mm⁴
   mo-to-4#1: tau(800,50,40) = 55.21 MPa
   mo-to-4#2: 100*(A(60)-A(48))/A(60) = 36 %
   mo-to-4#9: tau(400,40,32) = 53.91 MPa
   mo-to-4#11: (J(40,30)/(20*mm))/(J(26.46)/(26.46*mm/2)) = 2.362 ×

   mo-be-1#0: 1500/S(40,80)/MPa = 35.16 MPa
   mo-be-1#1: 1500*(20*mm)/I(40,80)/MPa = 17.58 MPa
   mo-be-1#5: (6000*3/4)/S(60,120)/MPa = 31.25 MPa

   mo-be-2#0: S(40,120)/mm3 = 9.6e+04 mm³
   mo-be-2#1: 3000/(96e3*mm3)/MPa = 31.25 MPa
   mo-be-2#2: 2400/(120*MPa)/mm3 = 2e+04 mm³
   mo-be-2#9: 2000/(73.3e3*mm3)/MPa = 27.29 MPa

   mo-be-3#0: 1.5*stress(12,40*120) = 3.75 MPa
   mo-be-3#1: (50*50*mm2)*(25*mm)/mm3 = 6.25e+04 mm³
   mo-be-3#5: 20000*84500*mm3/(11.3e6*mm4*10*mm)/MPa = 14.96 MPa

   mo-be-4#0: 200/10 = 20
   mo-be-4#1: 18.2*80 = 1456 mm
   mo-be-4#5: 18*12000*60*mm/(150e6*mm4)/MPa = 86.4 MPa
   mo-be-4#9: 18.18*8000*64.2*mm/(157.8e6*mm4)/MPa = 59.17 MPa
   mo-be-4#10: y8/mm = 64.21 mm

   mo-de-1#0: beam(500,.5,69,I(40,20),3) = 11.32 mm
   mo-de-1#1: beam(10000,4,200,20e6*mm4,48) = 3.333 mm
   mo-de-1#5: udl(3000,4,200,I(50,150)) = 3.556 mm

   mo-de-2#1: (3.1*mm+1.4*mm)/mm = 4.5 mm
   mo-de-2#2: beam(12000,4,200,20e6*mm4,48)+udl(3000,4,200,20e6*mm4) = 6.5 mm
   mo-de-2#9: (1.86*mm+2.53*mm)/mm = 4.39 mm

   mo-de-3#0: 5.4/360/mm = 15 mm
   mo-de-3#1: 12*mm/(3.6/360) = 1.2
   mo-de-3#2: 8000*3**3/(48*200*GPa*(3/360))/mm4 = 2.7e+06 mm⁴
   mo-de-3#9: udl(2000,4,200,4.17e6*mm4) = 7.994 mm

   mo-de-4#0: euler(200,5e4*mm4,1.5,1) = 43.86 kN
   mo-de-4#1: euler(200,5e4*mm4,1.5,2) = 10.97 kN
   mo-de-4#2: 2/(10*mm) = 200
   mo-de-4#9: euler(200,I(30,30),2.5,.7) = 43.51 kN
   mo-de-4#10: 1.5/sqrt(I(40,20)/(800*mm2)) = 259.8

   mo-cf-1#0: 1.5*MPa*.4/(8*mm)/MPa = 75 MPa
   mo-cf-1#1: .8*MPa*1/(2*10*mm)/MPa = 40 MPa
   mo-cf-1#2: 3*MPa*.25/(150*MPa)/mm = 5 mm
   mo-cf-1#6: 2.5*MPa*.4/(8*mm)/MPa = 125 MPa

   mo-cf-2#0: stress(-36,60**2) = -10 MPa
   mo-cf-2#1: stress(30,60**2)+30000*10*mm*30*mm/I(60,60)/MPa = 16.67 MPa
   mo-cf-2#6: stress(-40,60**2)+40000*20*mm*30*mm/(1.08e6*mm4)/MPa = 11.11 MPa

   mo-cf-3#0: ps(60,20,15)[0] = 65 MPa
   mo-cf-3#1: ps(60,20,15)[2] = 25 MPa
   mo-cf-3#2: ps(0,0,50)[0] = 50 MPa
   mo-cf-3#6: ps(80,-20,30)[1] = -28.31 MPa

   mo-cf-4#0: vm(100,40) = 87.18 MPa
   mo-cf-4#1: sqrt(60**2+3*40**2) = 91.65 MPa
   mo-cf-4#2: 250/105.4 = 2.372
   mo-cf-4#6: 250/(160-(-60)) = 1.136

   mo-cf-5#0: 2.5*60 = 150 MPa
   mo-cf-5#1: stress(24,(80-16)*6) = 62.5 MPa
   mo-cf-5#2: peak(16,80,6,24) = 157 MPa
   mo-cf-5#6: peak(40,100,10,30) = 110.8 MPa

   78 of 78 independently calculated values within the original tolerances.
*/
