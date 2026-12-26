/* ===== v402 (2026-12-23): release b402 = b401 + the Supports and Adding vectors labs redrawn, in textbook notation =====
   Seth, on the two redraws: "They look a lot better. Why aren't we using standard notation such as force result a sub X a sub
   y. There are standards that we should be following; just because we're a new app doesn't mean we shouldn't be following
   engineering standards."
   Merged onto b401 (next-build): wk-blind (tools/blindread.py), wk-vec402 (ph-vecadd: a flat, face-on x-y picture,
   phys/demos-vectors.js) and wk-sup402 (st-supports: a flat textbook side view, d3/demos-statics.js and the 2D fallback
   statics/demos-supports.js; K3.scene({lock:true}) in d3/kit.js). The notation (docs/LINE_STYLE.md "Lab notation standard":
   A_x, A_y, M_A, N_A, T, P, M; R = A + B, R_x, R_y, |A|, θ_A; real subscripts, signed θ) and the review fixes are made in
   those modules, which are edited in place. This layer is the release line:
   1. FB.ver b402 (version.json matches).
   2. NEWS: one 2026-12-23 entry in plain words.
   3. ph-vecadd leaves LINE330 (v330.js). It has no 3D picture any more, so it is not a line picture: the 3D line checks that
      walk LINE330 skip it, and apply330's "every listed id has a 3D picture" test is true again once d3 is loaded.
   4. Test recent fixes: sup402 and vad402 replace sup401 and vad401 (moved to the hidden list, ticks in tol_tf48 untouched),
      so the changed labs get a fresh check; the list stays at 16. Card text is plain (escaped) text, so it names the labels
      in words rather than with subscripts.
   Polish round (the owner on the notation shot: "So much better. Don't overdo the naming scheme of the vectors. If you include
   complex names make sure they check that you've taught the ideas they show." and "Why are there blue halos around the
   sliders? Can you take those out?"):
   5. A lab uses only names its lesson (or an earlier one in the course) teaches: ph-vecadd is back to plain A, B, R, "Size of
      A", "Angle of A" (no over-arrows, no |A|, no θ_A); st-supports names the applied force F (was P) and its hint says what
      N and T are. tools/notation.py checks it (LINE_STYLE "Lab notation standard").
   6. The resting halo round every slider thumb is gone, app-wide: index.html's thumb rule drew a 5 px ring of 18 % blue
      (box-shadow "0 0 0 5px") on every range input. This layer overrides that box-shadow with the thumb's own 2 px lower edge
      only. Kept: the 44 px touch target (.sl input[type=range] height), the keyboard focus ring (the global :focus-visible
      outline), Field calc's slider (#fr302, its own rule, no halo).
   7. Test recent fixes: halo402 added; gear393 (an old lab-speed card) moves to the hidden list so the list stays at 16.
   No st fields, no Firestore paths, no lesson id or question position change. */
try{FB.ver="b402"}catch(e){}

try{const s=document.createElement("style");s.id="css402";
 s.textContent="input[type=range]::-webkit-slider-thumb{box-shadow:0 2px 0 var(--blueD)}";
 document.head.appendChild(s)}catch(e){}

try{NEWS.unshift({d:"2026-12-23",t:[
 "The Supports and Adding vectors labs use the names their lessons teach, with real subscripts, and their pictures are clearer. Slider knobs no longer have a pale blue ring."]})}catch(e){}

try{const i=LINE330.indexOf("ph-vecadd");if(i>=0)LINE330.splice(i,1)}catch(e){}

const TF402=[
 C389("b402","sup402","Supports: textbook names",["lab","st-eq-1"],"the Supports and their reactions lab (tap Open)",
  "set Support to Pin and Load to Across, then Load to Along; then Support to Fixed and Load to Twist; then Support to Roller and move Tilt to −25",
  "every reaction name has a small subscript (A with x or y below it, M with A below it) and the support point is marked A; the applied force reads F and the applied couple M; a zero reaction is four dots with \"= 0\" beside them, and on the fixed end the A-x one sits on the beam beside A; the picture shows θ = −25°, the slider −25°",
  "a name written run together (Ax), the letter P or the word \"load\" on the picture, a zero name out left of the wall, the triangle's tip not on the pin circle, or the picture's θ sign differing from the slider's"),
 C389("b402","vad402","Adding vectors: plain names",["lab","p1-vec-4"],"the Adding vectors lab (tap Open)",
  "set Show to Components, Angle of A to 195 and Angle of B to 60; then Show to Tip to tail, Angle of A to 30 and Angle of B to 35",
  "sliders read Size of A, Angle of A, Size of B, Angle of B; the picture says A, B and R = A + B in plain letters (when crowded the sum may read A + B, or R with R = A + B at the top), and the dashed legs say R with a small x or y below, each name right beside its own line (none up in a corner); at 30 and 35 all three arrowheads stand apart",
  "an arrow over a letter, bars round a letter, θ with a letter below it, a name away from its line or across another arrow from it, a name run together (Rx), or two arrowheads printed as one"),
 C389("b402","halo402","Sliders: no blue halo",["lab","p1-vec-4"],"the Adding vectors lab, then the Supports and their reactions lab (tap Open)",
  "look at each slider knob, then drag one; do the same in light mode",
  "each knob is a plain blue dot with no pale blue ring round it, at rest or while you drag, and the knob is as easy to grab as before",
  "a pale blue ring round any knob, or a knob that is harder to grab")];
try{const out=["sup401","vad401","gear393"],gone=[];
 for(let i=TF48.length-1;i>=0;i--)if(TF48[i]&&out.includes(TF48[i].k))gone.unshift(...TF48.splice(i,1));
 if(typeof TF48OLD383!="undefined")TF48OLD383.unshift(...gone);
 TF48.unshift(...TF402)}catch(e){}
