/* Mechanics of materials · Bending stress (unit "be"). Lesson data only; format in docs/PHYSICS.md, course plan in
   docs/MOM_PLAN.md. Written by Claude 2026-12-06. Demos and question pictures: mom/demos-bending.js (section
   property hand checks are in that file's header).
   Convention: positive moment sags the beam (as in Statics), so the bottom fibres are in tension. σ = M·y/I is
   given as a size and the tension side is named in words.
   mo-be-1 demo mo-bend, mo-be-2 demo mo-section, mo-be-3 demo mo-shear, mo-be-4 demo mo-composite */
PH.unit({course:"mo",section:"Beams",branch:"Bending stress",ready:true,
 eqb:{"mo-be":["Bending stress",[
 ["Bending stress","σ = M·y/I","σ size of the stress (MPa), M moment (N·mm), y distance from the neutral axis (mm), I second moment (mm⁴); elastic, slender beam"],
 ["Second moment of a rectangle","I = b·h^3/12","I about the centroidal axis (mm⁴), b width (mm), h depth in the bending direction (mm)"],
 ["Section modulus","S = I/c","S section modulus (mm³), I second moment (mm⁴), c distance to the far face (mm)"],
 ["Largest bending stress","σ = M/S","σ (MPa), M moment (N·mm), S section modulus (mm³)"],
 ["Transverse shear stress","τ = V·Q/(I·t)","τ shear stress (MPa), V shear force (N), Q first moment of the area beyond the level (mm³), I (mm⁴), t width at that level (mm)"],
 ["Peak shear in a rectangle","τ = 1.5·V/A","τ at the neutral axis (MPa), V shear (N), A area (mm²); rectangular section only"],
 ["Modular ratio","n = E2/E1","n modular ratio, E2 stiffer material, E1 reference material (same units)"]]]}},[

{id:"mo-be-1",lv:1,title:"Bending stress",demo:"mo-bend",eqs:["mo-be"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Bend a rubber eraser and look at it: the outside of the curve stretches and the inside squashes."},
      {t:"p",x:"A beam does the same, but the change is too small to see."}]},
  /* 1 · plane sections */
  {p:[{t:"p",x:"Flat cross-sections stay flat as the beam bends, so strain varies in a straight line from one face to the other."},
      {t:"p",x:"Our convention: a positive moment makes the beam **sag**, so the bottom is in **tension** and the top in compression."},
      {t:"p",x:"In between lies a layer that is neither stretched nor squashed, the **neutral axis**, through the [[centroid]]."}]},
  /* 2 · where · Guess */
  {p:[{t:"p",x:"A beam bends under a load at its middle."},
      {t:"take",x:"Stress is zero at the neutral axis and largest at the top and bottom faces."}],
   g:{at:1,q:"Which part of the section works hardest?",o:[
    ["The top and bottom faces",1,"They're farthest from the neutral axis, so they stretch or squash the most."],
    ["The middle of the depth",0,"The middle sits on the neutral axis, where bending strain is zero."]]}},
  /* 3 · formula */
  {p:[{t:"vars",vars:[["M","bending moment at the section","N·mm"],["y","distance from the neutral axis","mm"],["I","second moment of area","mm^4"]]},
      {t:"eq",eq:"σ = M y / I",cap:"elastic, slender beam, plane sections · gives the size; say which side is in tension"},
      {t:"eq",eq:"σ_{max} = M c / I",cap:"c = distance to the far face"}]},
  /* 4 · worked. SS 2 m, P 4 kN: M = PL/4 = 2 kN·m; 50×100: I = 4.17e6; σ = 2e6×50/4.167e6 = 24.0 */
  {p:[{t:"p",x:"A 2 m beam on two supports carries 4 kN at midspan. Section 50 × 100 mm, depth 100."},
      {t:"step",f:"M = P L / 4",v:"2.00",u:"kN·m"},
      {t:"step",f:"I = 50 × 100^3 / 12",v:"4.17×10^6",u:"mm^4"},
      {t:"step",f:"σ = 2.00×10^6 × 50 / I",v:"24.0",u:"MPa",fin:1},
      {t:"take",x:"Tension at the bottom, compression at the top."}]},
  /* 5 · cantilever */
  {p:[{t:"p",x:"A shelf bracket or diving board is held at one end and bends the opposite way under a downward load (it **hogs**)."},
      {t:"p",x:"The moment is negative there, and the [[top]] is in tension."},
      {t:"take",x:"Always look at which side stretches."}]}
 ],
 qs:[
  /* 40×80: I = 1.707e6; σ = 1.5e6×40/I = 35.16 */
  {t:"fill",q:"A 40 mm wide, 80 mm deep rectangular beam carries a moment of 1.5 kN·m. What is the largest bending stress?",a:35.16,tol:0.02,unit:"MPa",
   why:"I = 40 × 80³/12 = 1.71×10⁶ mm⁴, σ = 1.5×10⁶ × 40/1.71×10⁶ = 35.2 MPa. 70.3 MPa uses y = 80 mm, the full depth."},
  /* y=20: 17.58 */
  {t:"fill",q:"In the same beam (40 × 80 mm, 1.5 kN·m), what is the stress 20 mm from the neutral axis?",a:17.58,tol:0.02,unit:"MPa",
   why:"σ is proportional to y: 20 mm is half of 40 mm, so 17.6 MPa. 35.2 MPa is the value at the face."},
  {t:"mc",q:"A simply supported beam with a load in the middle sags. Which side is in tension?",ans:"The bottom",wrong:["The top","The neutral axis","Both faces"],
   why:"Sagging stretches the bottom fibres. The top is squashed, and the neutral axis carries no bending stress."},
  {t:"mc",q:"Where is the bending stress zero across a symmetric section?",ans:"On the neutral axis",wrong:["On the top face","On the bottom face","Nowhere"],
   why:"The neutral axis is the layer with no strain. Both faces carry the largest stress."},
  {t:"mc",q:"Which assumption does σ = My/I rest on?",ans:"Plane sections stay plane, elastic",wrong:["The material is yielding","Shear is the only load","The beam is very short and deep"],
   why:"The straight-line strain comes from flat sections staying flat. Yielding or a short deep beam breaks it."},
  /* M = 6×3/4 = 4.5; I = 60×120³/12 = 8.64e6; σ = 4.5e6×60/I = 31.25 */
  {t:"fill",q:"For the beam shown, what is the largest bending stress?",a:31.25,tol:0.02,unit:"MPa",
   why:"M = 6 × 3/4 = 4.5 kN·m, I = 8.64×10⁶ mm⁴, σ = 4.5×10⁶ × 60/I = 31.3 MPa. 62.5 MPa uses M = PL/2.",
   fig:{cap:"Beam with a centre load",demo:"mo-bend",v:{q:1,P:6,L:3,b:60,h:120}}},
  {t:"order",q:"In one section, rank these points by bending stress size, smallest first.",items:["On the neutral axis","10 mm from the axis","25 mm from the axis","50 mm from the axis (the face)"],
   why:"σ grows in proportion to y, from zero at the axis."},
  {t:"match",q:"Match each symbol to its meaning.",pairs:[["M","bending moment"],["y","distance from the neutral axis"],["I","second moment of area"],["c","distance to the far face"]],
   why:"c is the value of y that gives the largest stress."},
  {t:"spot",q:"A student finds the peak stress for M = 2 kN·m, I = 4.17×10⁶ mm⁴, depth 100 mm. Which line first goes wrong?",lines:["M = 2×10⁶ N·mm.","The distance c is the full depth, 100 mm.","σ = Mc/I gives 48 MPa."],bad:1,
   why:"c runs from the neutral axis to the face: half the depth, 50 mm, giving 24 MPa."},
  {t:"mc",q:"A balcony beam is built into the wall at one end and loaded at the free end. Which side is in tension at the wall?",ans:"The top",wrong:["The bottom","Neither side","Both sides equally"],
   why:"A cantilever under a downward load hogs: the top stretches. The bottom is squashed, and only the neutral axis is unstrained."}
 ]},

{id:"mo-be-2",lv:2,title:"Section modulus and choosing a section",demo:"mo-section",eqs:["mo-be"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A ruler bends easily when laid flat but hardly at all on its edge. Only the way it faces has changed."},
      {t:"p",x:"Where the material sits matters as much as how much there is."}]},
  /* 1 · S */
  {p:[{t:"eq",eq:"S = I / c",cap:"section modulus · symmetric section"},
      {t:"eq",eq:"σ_{max} = M / S",cap:"bigger S, lower stress for the same M"},
      {t:"vt",l:"rectangle",v:"S = b h^2 / 6"}]},
  /* 2 · flat/upright · Guess. 50×150: upright 187 500; flat 62 500 */
  {p:[{t:"p",x:"Compare a 50 × 150 mm plank laid flat and on its edge, with the same wood and the same moment."},
      {t:"take",x:"Upright, S = 188×10^3 mm^3. Flat, 62.5×10^3. Same area, three times the strength in bending."}],
   g:{at:1,q:"Is it equally strong either way up?",o:[
    ["No: upright is stronger",1,"S = b h²/6, and the depth h is squared."],
    ["Yes: same area",0,"Bending depends on how far the material sits from the neutral axis, not only on how much there is."]]}},
  /* 3 · I-beam. rect equal area 30×100 S=50000; I-section 141250 */
  {p:[{t:"p",x:"An I-beam puts most of its area in the flanges, [[far]] from the neutral axis."},
      [{t:"pc",l:"30 × 100 rectangle",c:"3000 mm^2",v:"S = 50×10^3"},{t:"pc",l:"I-section",c:"3000 mm^2",v:"S = 141×10^3"}],
      {t:"take",x:"The same steel does about 2.8 times the work."}]},
  /* 4 · choose. M=1.5 kN·m, allow 8 MPa: S ≥ 187 500; 38×89 50 166, 38×140 124 133, 38×184 214 421 */
  {p:[{t:"p",x:"To choose a board, find the S you need: $S ≥ M / σ_{allow}$."},
      {t:"p",x:"M = 1.5 kN·m and an allowable stress of 8 MPa need S ≥ 188×10^3 mm^3."},
      {t:"tbl",head:["board, on edge","S (10^3 mm^3)"],rows:[["38 × 89","50"],["38 × 140","124"],["38 × 184","214"]]},
      {t:"take",x:"The 38 × 184 is the first board that meets the bending need. Shear, deflection and sideways support still need checking."}]},
  /* 5 · other direction */
  {p:[{t:"p",x:"A deep thin section is strong in one direction but weak in the other, and it can [[buckle]] sideways if nothing holds the compression edge."},
      {t:"take",x:"Check S about both axes, and check what holds the compression edge."}]}
 ],
 qs:[
  /* 40×120²/6 = 96 000 */
  {t:"fill",q:"What is S for a rectangle 40 mm wide and 120 mm deep, bending about its horizontal axis?",a:96000,tol:0.02,unit:"mm³",
   why:"S = bh²/6 = 40 × 120²/6 = 96 000 mm³. 32 000 swaps b and h."},
  /* 3e6/96000 = 31.25 */
  {t:"fill",q:"A section with S = 96×10³ mm³ carries 3.0 kN·m. What is the largest bending stress?",a:31.25,tol:0.02,unit:"MPa",
   why:"σ = M/S = 3.0×10⁶/96 000 = 31.3 MPa."},
  /* 2.4e6/120 = 20 000 */
  {t:"fill",q:"A moment of 2.4 kN·m must stay at or below 120 MPa. What is the smallest section modulus needed?",a:20000,tol:0.02,unit:"mm³",
   why:"S = M/σ = 2.4×10⁶/120 = 20 000 mm³."},
  {t:"mc",q:"Why does an I-beam use steel efficiently in bending?",ans:"Most of its area is far from the neutral axis",wrong:["It has more area than a rectangle","Its web carries all the bending","Its steel is stronger"],
   why:"Material near the neutral axis is hardly stressed. The comparison is at equal area and equal steel."},
  {t:"mc",q:"A rectangular plank is turned from flat (b = 150, h = 50) to upright (b = 50, h = 150). Its S…",ans:"triples",wrong:["stays the same","doubles","goes up nine times"],
   why:"S = bh²/6 goes from 150×50² to 50×150²: three times. Nine times would be I."},
  {t:"mc",q:"Double only the depth of a rectangle. Its largest stress under a fixed M becomes…",ans:"one quarter",wrong:["one half","one eighth","the same"],
   why:"S goes as h², so σ falls to a quarter. One eighth is how deflection falls, which depends on I (h³)."},
  /* S: flat 15k, upright 50k, tube 73k, I 141k */
  {t:"order",q:"All four have 3000 mm². Rank by section modulus, smallest first.",items:["100 × 30 rectangle, flat","30 × 100 rectangle, upright","90 mm square tube","I-section, 160 mm deep"],
   why:"S is about 15, 50, 73 and 141×10³ mm³, because more of the material sits farther out."},
  {t:"match",q:"Match each quantity to its formula or role.",pairs:[["I","b h³/12 for a rectangle"],["S","I divided by c"],["σ_max","M divided by S"],["allowable stress","the limit you design to"]],
   why:"I measures the spread of area; S adds the distance to the face."},
  {t:"spot",q:"A student picks a section for M = 5 kN·m with 100 MPa allowed. Which line first goes wrong?",lines:["Required S = M/σ.","M = 5 kN·m = 5000 N·mm.","So S ≥ 50 mm³."],bad:1,
   why:"5 kN·m is 5×10⁶ N·mm, so S ≥ 50 000 mm³."},
  /* M=2, tube: S=73 333 → 27.27 */
  {t:"fill",q:"Exam style: the square tube shown has S = 73.3×10³ mm³. What is the largest bending stress under the moment shown?",a:27.27,tol:0.02,unit:"MPa",
   why:"σ = 2.0×10⁶/73 300 = 27.3 MPa.",
   fig:{cap:"Square tube in bending",demo:"mo-section",v:{q:1,sh:3,M:2}}}
 ]},

{id:"mo-be-3",lv:3,title:"Transverse shear in beams",demo:"mo-shear",eqs:["mo-be"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Stack a few loose rulers and bend them: they slide over each other. Glue them and they act as one stiff beam."},
      {t:"p",x:"The glue resists a **shear** along the length."}]},
  /* 1 · formula */
  {p:[{t:"vars",vars:[["V","shear force at the section","N"],["Q","first moment of the area beyond the level","mm^3"],["t","width at that level","mm"]]},
      {t:"eq",eq:"τ = V Q / (I t)",cap:"elastic, prismatic beam · same τ along and across the beam"},
      {t:"p",x:"$Q$ is the area beyond the level you check, times the distance from its centroid to the neutral axis."}]},
  /* 2 · where · Guess */
  {p:[{t:"p",x:"A rectangular beam carries a shear force."},
      {t:"p",x:"At a free top or bottom face no area lies beyond, so Q = 0 there."},
      {t:"take",x:"Shear stress is zero at the faces and largest at the neutral axis, the opposite of bending stress."}],
   g:{at:2,q:"Where is the shear stress largest?",o:[
    ["At the neutral axis",1,"Q is largest there, because the whole half-section lies beyond it."],
    ["At the top and bottom",0,"That's bending stress. Shear stress is zero on a free face."]]}},
  /* 3 · rectangle. V=10kN, 50×100: 1.5×10000/5000 = 3.0; Q = 50×50×25 = 62 500; τ = 10000×62500/(4.167e6×50) = 3.0 */
  {p:[{t:"p",x:"In a rectangle, the shear stress profile over the depth is a parabola."},
      {t:"eq",eq:"τ_{max} = 1.5 V / A",cap:"rectangle only"},
      {t:"vt",l:"50 × 100, V = 10 kN",v:"3.00",u:"MPa"},
      {t:"p",x:"The peak is 50 % [[higher]] than the average V/A of 2.00 MPa."}]},
  /* 4 · I-beam. Q = 84 500, I = 11.30e6, t=10, V=30k: 22.4 MPa; V/(10×140) = 21.4 */
  {p:[{t:"p",x:"I-section (flanges 80 × 10, web 10 × 140), V = 30 kN. The thin web carries nearly all the shear."},
      {t:"step",f:"τ_{max} = 30 000 × 84 500 / (11.3×10^6 × 10)",v:"22.4",u:"MPa"},
      {t:"step",f:"V / web area = 30 000 / 1400",v:"21.4",u:"MPa",fin:1},
      {t:"take",x:"For a thin-web I-section, V over the web area is a good quick estimate."}]},
  /* 5 · why it matters */
  {p:[{t:"p",x:"Long beams are usually governed by bending. Short deep ones, glued timber and nailed or welded joints can be governed by [[shear]]."},
      {t:"take",x:"Compare each stress with what the material and the joint are rated for."}]}
 ],
 qs:[
  /* 1.5×12000/4800 = 3.75 */
  {t:"fill",q:"A rectangular beam 40 × 120 mm carries a shear force of 12 kN. What is the peak shear stress?",a:3.75,tol:0.02,unit:"MPa",
   why:"τ = 1.5V/A = 1.5 × 12 000/4800 = 3.75 MPa. 2.5 MPa is the average V/A."},
  /* 50×50×25 = 62500 */
  {t:"fill",q:"For a 50 mm wide, 100 mm deep rectangle, what is Q at the neutral axis?",a:62500,tol:0.02,unit:"mm³",
   why:"Area above the axis is 50 × 50 = 2500 mm², centroid 25 mm away: Q = 62 500 mm³. 125 000 uses the full 50 mm as the distance."},
  {t:"mc",q:"At the very top face of a loaded beam (nothing glued above), the transverse shear stress is…",ans:"zero",wrong:["the largest","equal to V/A","half the peak"],
   why:"No area lies beyond the face, so Q = 0."},
  {t:"mc",q:"In an I-beam, which part carries most of the shear force?",ans:"The web",wrong:["The top flange","The bottom flange","The two flanges equally with the web"],
   why:"The web has small width t where Q is large, and it spans most of the depth."},
  {t:"mc",q:"What sets t in τ = VQ/(It)?",ans:"The width at the level you're checking",wrong:["The beam's depth","The span","The flange thickness always"],
   why:"t is the width of material cut by the line at that level: the web thickness inside the web."},
  /* V=20: 20000×84500/(11.3e6×10) = 14.96 */
  {t:"fill",q:"The I-section shown carries 20 kN of shear (I = 11.3×10⁶ mm⁴, Q = 84 500 mm³ at the axis, web 10 mm). What is the peak shear stress?",a:14.96,tol:0.02,unit:"MPa",
   why:"τ = 20 000 × 84 500/(11.3×10⁶ × 10) = 15.0 MPa. 6.7 MPa spreads V over the whole 3000 mm² area.",
   fig:{cap:"I-section under shear",demo:"mo-shear",v:{q:1,sh:2,V:20}}},
  {t:"order",q:"In a rectangular section, rank these levels by shear stress, smallest first.",items:["Top face","40 mm above the axis (face at 50)","25 mm above the axis","The neutral axis"],
   why:"τ follows 1 − (y/c)²: 0, 36 %, 75 % and 100 % of the peak."},
  {t:"match",q:"Match each stress to where it peaks in a rectangle.",pairs:[["bending stress σ","top and bottom faces"],["transverse shear τ","neutral axis"],["average V/A","two thirds of the peak τ"],["τ at a free face","zero"]],
   why:"Bending stress peaks at the faces and shear stress at the neutral axis. In a rectangle the peak τ is 1.5 V/A, so V/A is two thirds of it, and τ is zero at a free face."},
  {t:"spot",q:"A student finds the peak shear stress in a rectangle with V = 8 kN, A = 4000 mm². Which line first goes wrong?",lines:["The average is V/A = 2 MPa.","The shear stress is uniform, so the peak is 2 MPa.","The peak is at the neutral axis."],bad:1,
   why:"The profile is parabolic, not uniform: the peak is 1.5 × 2 = 3 MPa."}
 ]},

{id:"mo-be-4",lv:4,title:"Composite beams",demo:"mo-composite",eqs:["mo-be"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"An old timber floor beam can be stiffened by bolting a steel plate along it. A little steel adds a lot of stiffness."},
      {t:"p",x:"Two materials, one bending shape."}]},
  /* 1 · n. 200/11 = 18.2 */
  {p:[{t:"p",x:"The layers share the same strain, but the stiffer one carries more stress for it."},
      {t:"eq",eq:"n = E_2 / E_1",cap:"stiffer over the reference material"},
      {t:"vt",l:"steel 200 GPa, timber 11 GPa",v:"n = 18.2"}]},
  /* 2 · transformed. 100×18.18 = 1818 */
  {p:[{t:"p",x:"**Transformed section:** draw the steel as timber, but n times [[wider]] (its thickness stays the same)."},
      {t:"vt",l:"100 mm plate",v:"1818 mm of timber"},
      {t:"p",x:"Then find the neutral axis and I as for one material."}]},
  /* 3 · placement · Guess. t=6: bottom I 141.6e6, middle 66.7e6, timber alone 66.7e6 */
  {p:[{t:"p",x:"A 100 × 200 timber beam gets a 100 × 6 steel plate."},
      {t:"take",x:"At the bottom, I = 142×10^6 mm^4. At mid-depth, 66.7×10^6, about the same as timber alone. On the faces it counts."}],
   g:{at:1,q:"Does the plate's position matter much?",o:[
    ["Yes: a face adds far more",1,"A plate far from the neutral axis adds a large area × distance² term."],
    ["No: same steel, same effect",0,"At mid-depth it sits on the neutral axis, where it hardly strains."]]}},
  /* 4 · worked t=6 bottom, M=10: yb=69.6, I=141.6e6, timber top = 10e6×136.4/I = 9.63; steel = 18.18×10e6×69.6/I = 89.4 */
  {p:[{t:"p",x:"Plate on the bottom, M = 10 kN·m. Areas as timber: 20 000 mm^2 at height 106, 10 909 at height 3."},
      {t:"step",f:"y = (20 000×106 + 10 909×3) / 30 909",v:"69.6",u:"mm"},
      {t:"step",f:"σ_{timber, top} = M (206 − 69.6) / I",v:"9.63",u:"MPa"},
      {t:"step",f:"σ_{steel} = n M × 69.6 / I",v:"89.4",u:"MPa",fin:1},
      {t:"take",x:"Multiply by n only for the steel, the part you widened."}]},
  /* 5 · concrete */
  {p:[{t:"p",x:"Reinforced concrete works the same way: concrete cracks in tension, so steel bars sit on the tension side."},
      {t:"p",x:"The method assumes the layers are bonded so they can't slip."}]}
 ],
 qs:[
  /* 200/10 = 20 */
  {t:"fill",q:"Steel (200 GPa) is bonded to a wood with E = 10 GPa. What is the modular ratio, with wood as reference?",a:20,tol:0.01,unit:"",
   why:"n = 200/10 = 20. 0.05 divides the wood's E by the steel's."},
  /* 18.18×80 = 1454.5 */
  {t:"fill",q:"A steel plate 80 mm wide is bonded to timber (n = 18.2). How wide is it in the transformed timber section?",a:1455,tol:0.02,unit:"mm",
   why:"Width becomes n × 80 = 1455 mm. The thickness stays the same, since depth sets the strain."},
  {t:"mc",q:"In a transformed section, which dimension of the stiff part is multiplied by n?",ans:"Its width",wrong:["Its depth","Both width and depth","Its length"],
   why:"Changing depth would move where the strain sits. Only the width changes."},
  {t:"mc",q:"Where should a steel plate go to stiffen a beam most?",ans:"On the top or bottom face",wrong:["At mid-depth","Anywhere, equally well","Inside near the neutral axis"],
   why:"Its contribution grows with the square of its distance from the neutral axis."},
  {t:"mc",q:"Why do reinforcing bars sit near the tension face of a concrete beam?",ans:"Concrete is weak in tension",wrong:["Steel is weak in compression","Bars can't be placed higher","It makes the beam lighter"],
   why:"The concrete cracks in tension, so steel takes that force where the stretching is."},
  /* 18×12e6×60/150e6 = 86.4 */
  {t:"fill",q:"A transformed section (n = 18, timber reference) has I = 150×10⁶ mm⁴ and the steel's far face is 60 mm from the neutral axis. M = 12 kN·m. What is the steel stress?",a:86.4,tol:0.02,unit:"MPa",
   why:"σ = nMy/I = 18 × 12×10⁶ × 60/150×10⁶ = 86.4 MPa. 4.8 MPa forgets n."},
  {t:"order",q:"Same timber beam with a 6 mm steel plate. Rank by transformed I, smallest first.",items:["Timber alone","Plate at mid-depth","Plate on the bottom"],
   why:"66.67×10⁶, 66.70×10⁶ and 141.6×10⁶ mm⁴."},
  {t:"match",q:"Match each term to its meaning.",pairs:[["n = E2/E1","how much stiffer"],["widen by n","transformed section"],["neutral axis","centroid of the transformed shape"],["stress in the steel","n times the transformed value"]],
   why:"Turn the beam into one material, solve, then convert back to the real steel stress."},
  {t:"spot",q:"A student finds the stress in a steel plate under a timber beam. Which line first goes wrong?",lines:["n = 200/11 = 18.2.","Widen the plate by n and find the neutral axis.","The steel stress is My/I, no change needed."],bad:2,
   why:"The transformed section gives timber stress. Multiply by n for the real steel."},
  /* t=8 bottom M=8: yb = 64.21, I = 157.8e6, steel = 59.18 */
  {t:"fill",q:"Exam style: for the beam shown, the neutral axis is 64.2 mm above the bottom and I = 157.8×10⁶ mm⁴ (n = 18.18). What is the steel stress at the bottom face under the moment shown?",a:59.18,tol:0.02,unit:"MPa",
   why:"σ = nMy/I = 18.18 × 8×10⁶ × 64.2/157.8×10⁶ = 59.2 MPa. 3.3 MPa forgets n.",
   fig:{cap:"Timber with a bottom plate",demo:"mo-composite",v:{q:1,pos:1,t:8,M:8}}},
  /* (20000×108 + 14545×4)/34545 = 64.21 */
  {t:"fill",q:"Timber 100 × 200 mm sits on an 8 mm steel plate 100 mm wide (n = 18.18). How high above the bottom of the plate is the neutral axis?",a:64.21,tol:0.02,unit:"mm",
   why:"Areas 20 000 mm² at 108 mm and 14 545 mm² at 4 mm: y = 64.2 mm. 56 mm is the plain average of the two heights."}
 ]}
]);
