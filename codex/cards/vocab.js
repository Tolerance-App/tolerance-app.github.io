/* ===== Shop vocab · reveal cards staged against b162 =====
   All 57 cards in 12 lessons (rc98, format in v98.js; style catalogue in docs/LEARNING_DESIGN.md).
   Guess on 18 cards, Fill on 18, 21 with neither. Card indices below are zero-based. */

/* ---------- vocab1 · Parts and forces ---------- */
/* 0 · Definition → consequence, Guess (replace the sleeve). */
rc98("vocab1",0,{p:[
 {t:"p",x:"A **bushing** is a sleeve fitted into a housing to support a shaft as it turns or slides."},
 {t:"p",x:"The shaft runs against the sleeve. When the sleeve wears, you can replace it and keep the housing."},
 {t:"p",x:"This kind of support is a **plain bearing**. Its surfaces slide against each other."}],
 g:{at:1,q:"The shaft has worn its running surface. Which part is designed to be replaced?",o:[
  ["The housing",0,"The sleeve lines the housing, so the shaft runs on the sleeve's inner surface."],
  ["The sleeve",1,"The sleeve provides the running surface and can be replaced without changing the housing."]]}});

/* 1 · Rule in words → legend → formula, Fill "perpendicular". N × m = N·m. */
rc98("vocab1",1,{p:[
 {t:"p",x:"**Torque** measures how strongly a force tends to turn something about an axis. The force acts along an imaginary straight line."},
 {t:"p",x:"The lever arm is the [[perpendicular]] distance from the pivot to that line."},
 {t:"vars",vars:[["τ","torque magnitude, in N·m"],["F","force magnitude, in N"],["d","shortest distance from pivot to force line, in m"]]},
 {t:"eq",eq:"τ = Fd",cap:"Force and lever arm in the plane of rotation"}]});
