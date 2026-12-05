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

/* ---------- design3 · Process limits ---------- */
/* 0 · Plain text, no interaction. The existing figure compares loading along and across layers; 3D means three spatial dimensions. */
rc98("design3",0,{p:[
 {t:"p",x:"A filament 3D printer builds a part in layers. A pull across the layers can split the bonds between them."},
 {t:"p",x:"For a bracket that splits this way, rotate it for printing so the main pull runs along the layers. **Infill**, the pattern inside the part, leaves the pull across those bonds if the orientation stays the same."}]});

/* 1 · Plain text + Guess (bending distorts the hole). */
rc98("design3",1,{p:[
 {t:"p",x:"The **bend line** marks where flat sheet metal will be bent. Around the bend, the outside stretches and the inside compresses."},
 {t:"p",x:"A hole in the bend zone can stretch out of round or tear as the metal changes shape."},
 {t:"take",x:"Leave a few sheet thicknesses between the hole edge and the bend line as a starting point. Check the shop's limit for that material, bend radius and tooling."}],
 g:{at:1,q:"If the bend runs through a round hole, what can happen to the hole?",o:[
  ["It distorts",1,"The surrounding sheet stretches and compresses, so the hole can change shape or tear."],
  ["It stays round",0,"The hole would stay round in a nearby flat region. In the bend zone, the metal around it deforms."]]}});

/* ---------- design4 · Casting and cycles ---------- */
/* 0 · Plain text, no interaction. The existing figure shows the thick boss and the hollow made to even out wall thickness. */
rc98("design4",0,{p:[
 {t:"p",x:"A **boss** is a raised block or pad. A thick boss in a casting usually freezes after the thin wall next to it."},
 {t:"p",x:"As the thick spot shrinks, it can leave a hollow inside unless more liquid metal feeds it. Keep walls more even by hollowing out the boss and blending thickness changes gradually."}]});

/* 1 · Plain text + process chain, Fill "repeated". */
rc98("design4",1,{p:[
 {t:"p",x:"A sharp notch is a **stress raiser**, a spot where the shape makes stress higher than in the surrounding material."},
 {t:"p",x:"**Fatigue** is damage from [[repeated]] loading. A short test can end before a crack at the notch grows enough to break the part."},
 {t:"chain",items:["Load cycles","Crack starts","Crack grows","Part breaks"],hl:2},
 {t:"take",x:"Round the notch to lower the local stress and strain. Test for the cycles the part is expected to see in service."}]});
