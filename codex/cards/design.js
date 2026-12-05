/* ===== Reveal cards for Design review (design), made against b143 =====
   All 42 cards of the 9 Design review lessons as reveal cards (rc98, format in v98.js; style catalogue in
   docs/LEARNING_DESIGN.md). Guess on 13 cards, Fill on 13, 16 with neither. */

/* ---------- design1 · Corners and edges ---------- */
/* 0 · Terms, no interaction. The existing bracket figure shows the sharp inside corner. */
rc98("design1",0,{p:[
 {t:"p",x:"A **stress concentration** is a local rise in stress where a part's shape changes abruptly, such as at a sharp inside corner."},
 {t:"p",x:"A loaded hole near an edge leaves a narrow strip of material to carry the force. A crack can start there or at the sharp corner."}]});

/* 1 · Rule in words, no interaction. Edge distance ≈ 2d is a layout rule of thumb; the figure's hole spans 3.5 − 2.5 = 1 drawing unit, and its centre is 3 − 1 = 2 units from the edge. */
rc98("design1",1,{p:[
 {t:"p",x:"Add a **fillet**, a rounded transition at the inside corner, to reduce the local stress peak."},
 {t:"p",x:"For a loaded bolt hole, start with about two hole diameters from its centre to the edge. Check the actual load, material and joint rules for the final spacing."}]});
