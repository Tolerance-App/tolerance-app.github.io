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

/* ---------- vocab2 · Edges and fits ---------- */
/* 0 · Terms → compare, Fill "at an angle". */
rc98("vocab2",0,{p:[
 {t:"p",x:"A sharp edge can be shaped to ease assembly or remove the sharp corner."},
 {t:"p",x:"A **chamfer** cuts the edge [[at an angle]]."},
 {t:"p",x:"In cross-section the chamfer is a straight bevel. A **fillet** makes a rounded blend where surfaces meet."}]});

/* 1 · Terms → compare → Guess (clearance). H7 and g6 are ISO class labels: 7 and 6 are tolerance grades. A g shaft's upper deviation is negative and an H hole's lower deviation is zero. */
rc98("vocab2",1,{p:[
 {t:"p",x:"Fit codes such as **H7/g6** name the allowed size bands around a common nominal size, the reference dimension."},
 {t:"p",x:"Uppercase **H** is for the hole and lowercase **g** is for the shaft. The letter places the band. The number grades its width."},
 {t:"p",x:"Even the largest g6 shaft is smaller than the smallest H7 hole. There is always a gap, so this is a **clearance fit**."},
 {t:"p",x:"An **interference fit** always has size overlap. A **transition fit** can give a gap or overlap depending on the actual sizes."}],
 g:{at:2,q:"With H7/g6, how do the allowed hole and shaft sizes compare?",o:[
  ["Always a gap",1,"The smallest H hole is at nominal size. Even the largest g shaft is below nominal."],
  ["Gap or overlap",0,"That can happen when size bands overlap. The H hole's band lies above the g shaft's band."],
  ["Always overlap",0,"That would require the shaft to be larger than the hole. The g shaft is below nominal."]]}});

/* ---------- vocab3 · Gears and drawings ---------- */
/* 0 · Definition → consequence, Guess (lost motion on reversal). */
rc98("vocab3",0,{p:[
 {t:"p",x:"**Backlash** is clearance between mating tooth flanks, the sides of gear teeth. A little clearance helps the gears turn without binding."},
 {t:"p",x:"On reversal the driving gear moves through the gap before the opposite tooth flanks meet. The driven gear can briefly stay still."},
 {t:"take",x:"That delay in picking up the load is lost motion."}],
 g:{at:1,q:"Reverse the driving gear under a light resisting load. When does the driven gear start to follow?",o:[
  ["After a short delay",1,"The driving teeth cross the clearance before pushing on the opposite flanks."],
  ["As soon as it reverses",0,"The flanks that were touching separate first. The opposite flanks still have a gap to close."]]}});

/* 1 · Terms → example, Fill "relative to". */
rc98("vocab3",1,{p:[
 {t:"p",x:"A **datum feature** is a real part surface or shape picked as a reference, such as the flat base of a bracket."},
 {t:"p",x:"A **datum** is the ideal reference taken from that feature, such as a perfectly flat plane established from the base."},
 {t:"p",x:"Inspectors check other features [[relative to]] the datums called out on the drawing."},
 {t:"p",x:"For example, inspectors can set the base on a flat plate and check a hole's height from that plane."}]});

/* ---------- vocab4 · Manufacturing talk ---------- */
/* 0 · Definition → example, Fill "only in the correct orientation". */
rc98("vocab4",0,{p:[
 {t:"p",x:"**Poka-yoke** means mistake-proofing. A physical design feature can stop an assembly error before it happens."},
 {t:"p",x:"A keyed plug fits [[only in the correct orientation]]."},
 {t:"p",x:"A raised tab on the plug lines up with a matching slot. Turn the plug the wrong way and the tab blocks it."}]});

/* 1 · Compare terms, no interaction. The existing MMC figure covers the hole case. */
rc98("vocab4",1,{p:[
 {t:"p",x:"**Maximum material condition** (MMC) is the allowed size that leaves the most material in the part."},
 {t:"p",x:"A hole leaves the most material when it is smallest. A shaft contains the most material when it is largest."}]});
