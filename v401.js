/* ===== v401 (2026-12-23): release b401 = b399 + arrows round 3 + twelve livelier opening labs =====
   Three finished branches merged onto b399 (next-build): wk-arrows401 (an arrow behind a part is dashed with a hollow head,
   6 / 8 px padding, best curl placement from tools/arrowbest.py in K3.BEST; d3/kit.js), wk-lively-st (six Statics labs:
   st-couple, st-beam, st-twoforce, st-equiv, st-resultant, st-supports; d3/demos-statics.js) and wk-lively-ph (ph-vecadd,
   ph-vec, ph-work, ph-incline in their modules; c1func and c1hole in v400.js). The lab changes live in those files; this layer
   is the release line only.
   1. FB.ver b401 (version.json matches).
   2. NEWS: one 2026-12-23 entry in plain words.
   3. Test recent fixes: the list stays at 16. Two cards that cover the least risk leave the list (moon389: the Roche Moon view,
      unchanged since b389; story394: the showpiece stories, text only), moved to the hidden list like every older card (ticks
      in tol_tf48 untouched). Two cards for the labs go on top: Supports (Push the end) and Adding vectors (Swap order).
   No st fields, no Firestore paths, no lesson or question change. */
try{FB.ver="b401"}catch(e){}

try{NEWS.unshift({d:"2026-12-23",t:[
 "Arrows follow one standard: they stand clear of the part, and an arrow behind a part is dashed with a hollow head.",
 "Formulas use Tolerance’s own maths font.",
 "Twelve opening labs in Statics, Physics 1 and Calculus I now move or respond when you change them."]})}catch(e){}

const TF401=[
 C389("b401","sup401","Supports: the end holds or lets go",["lab","st-eq-1"],"the Supports and their reactions lab (tap Open)","set Support to Roller and Push the end to Along, then set Support to Pin","the roller rolls away with no blue arrow; the pin holds with one blue arrow pushing back","the beam does not move, a blue arrow on the roller, or the pin lets go"),
 C389("b401","vad401","Adding vectors: swap order, same tip",["lab","p1-vec-4"],"the Adding vectors lab (tap Open)","set Swap order to On, then drag Angle of B from end to end","the thin B then A route always ends on the same tip as A + B","the two routes end apart, an arrow with no tail, or a label on an arrow")];
try{const out=["moon389","story394"],gone=[];
 for(let i=TF48.length-1;i>=0;i--)if(TF48[i]&&out.includes(TF48[i].k))gone.unshift(...TF48.splice(i,1));
 if(typeof TF48OLD383!="undefined")TF48OLD383.unshift(...gone);
 TF48.unshift(...TF401)}catch(e){}
