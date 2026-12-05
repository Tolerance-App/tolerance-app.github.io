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

/* ---------- design2 · Make it buildable ---------- */
/* 0 · Plain text, no interaction. The existing figure compares corner and cutter radii. */
rc98("design2",0,{p:[
 {t:"p",x:"A pocket is a recess cut into a solid part. A round end mill leaves a curved inside corner when it cuts the pocket walls."},
 {t:"p",x:"Give the corner a radius a little larger than the cutter's radius so the tool can sweep around it. A sharp corner needs another operation."}]});

/* 1 · Plain text + Guess (less heating when wider). With current, length, thickness and material fixed, R falls as width rises, so I²R falls. */
rc98("design2",1,{p:[
 {t:"p",x:"A **trace** is a strip of copper that carries current on a printed circuit board (PCB). Its resistance turns some electrical energy into heat."},
 {t:"take",x:"At the same current, a wider trace has less resistance and generates less heat."},
 {t:"p",x:"A **copper pour**, a broad area of copper connected to the trace, can give that current more room to flow."}],
 g:{at:1,q:"Same current and copper thickness. If you widen the trace without changing its length, it generates…",o:[
  ["less heat",1,"Wider copper offers more area for current to flow through. Lower resistance means less heat at the same current."],
  ["more heat",0,"The increased area lowers resistance. The trace generates less heat when the current stays fixed."]]}});
