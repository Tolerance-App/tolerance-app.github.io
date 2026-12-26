/* ===== v348 (2026-12-14): label fixes in eight labs (found by the b347 store-tier demo sweep) =====
   `check.py demos` flagged labels touching lines or shapes at some slider positions. Six fixes are in the d3 files,
   edited in place (ph-pair, ph-skate, ph-wrench, st-strut, gears180s, c3lagrange, c2centroid labels); two need a layer
   because the old code lives in v259 and v133. Same ideas, sliders, numbers and wording.
   Left: c2centroid@3d still fails the depth paint-order gate (it did before this build; labels only were fixed), and
   x:elec-mcu-1 was flagged once and did not reproduce in three runs. */
try{FB.ver="b348"}catch(e){}
(function(){

/* ph-skate: v259's FIX259 moved the energy numbers into one row at y=50 (over the bar tops, and 4-digit numbers crowd).
   d3/demos-phys3.js now staggers the numbers under the bar names (two rows), so v259 only keeps its "h = " nudge. */
try{FIX259["ph-skate"]=(q,v)=>{if(+v.h<3)q(/^h = /).forEach(t=>set259(t,190,null,"end"))}}catch(e){}

/* x:mfg-injection-molding-1: the falling parts drop through the "parts" tag under the bin (text-fill-edge "parts" x rect at
   n=16). The tag moves to the right of the bin, level with it, where nothing falls. Wraps the v133 PIC121 entry. */
try{const _im=PIC121["x:mfg-injection-molding-1"];PIC121["x:mfg-injection-molding-1"]=function(v){const r=_im.apply(this,arguments),n=Math.round(+v.n),W=Math.min(4,n)*18+8,H=Math.ceil(n/Math.min(4,n))*14+8,mx=140,my=12;
 if(r&&typeof r.g=="string")r.g=r.g.replace(/<text x="[^"]*" y="[^"]*" text-anchor="middle"( style="fill:var\(--mu\)" font-size="8.5">parts<\/text>)/,`<text x="${mx+W+34}" y="${my+H+60}" text-anchor="start"$1`);
 return r}}catch(e){}

})();

try{NEWS.unshift({d:"2026-12-14",t:["Tidier labels in eight labs: the skate-track energy bars, the two skaters, the wrench, the strut, the gear pair and three more no longer have a label sitting on a line."]})}catch(e){}
try{TF48.unshift({b:"b348",k:"lab348",t:"Label fixes in eight labs",c:"Lab, Physics: Energy on a skate track (h = 10: the numbers under KE, PE, heat, total do not touch), Push off on ice (heaviest skaters: mass tags beside the heads), Torque wrench (F label clear of the dashed line). Statics: the strut (F label off the ground line). Mechanical: Gear train, spur (driver label clear of the big wheel).",go:["demo","ph-skate"]})}catch(e){}
