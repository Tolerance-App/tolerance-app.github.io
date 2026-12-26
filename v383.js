/* ===== v383 (2026-12-22): lab fixes from the phone pass (Tol Beta build 80 = b380) =====
   Seth's iPhone pass on build 80 (screenshots in tol-session-shots/2026-12-22-review/phone/). Lab pictures, the 3D Lab
   screen and the owner-only Test recent fixes list. No st fields, no Firestore paths, no lesson or question change.
   The torque-arrow fix (item 2) lives in the d3 modules, edited in place: d3/demos-mech2.js (shaft110),
   d3/demos-mech.js (key), d3/demos-mom2.js arc() (mo-power, mo-hollow). */

/* ---------- 1. Worm gear lab (gears180x, Type Worm) turns visibly faster, and Input speed changes the speed you see.
   Seth: "The worm gear can turn faster. The whole thing is to show the high ratio so allow the worm to spin 3x faster
   ish. I don't love the 'shown x times slower' because it takes the point away but I understand we can't show it at
   full speed. But the slider really only changes the x number not the speed."
   Before: VIS350 (v180.js, b351) draws every type at 5 / 10 / 20 rpm for 60 / 1500 / 3000 rpm. The worm is seen from
   the side, so a turn is its thread sliding one pitch (11.9 px): 1, 2 and 4 px a second. The speed did change, but
   too little to see, so only the "N× slower" number seemed to move.
   Now, for the worm only: 10 rpm at 60, 30 rpm at 1500 (3× before), 60 rpm at 3000 (3× before's top), log-even below
   1500 and in proportion above (one turn a second at the top). Monotonic. The wheel still turns at worm / 40
   (gear180 is given T·40), so the ratio is what you see. The note keeps telling the truth: slowTxt350 reads the same
   VIS350, so it says 6.0× at 60 rpm and 50× from 1500 to 3000 rpm (b380 placement, bottom left on two lines).
   Bevel, rack and planetary keep VIS350 unchanged (they share the same 5 to 20 rpm mapping; not changed here).
   Reduce Motion: still, as before (RM180, and .wt316 has no animation under prefers-reduced-motion). */
function VISW383(n){n=Math.max(1,+n||1500);return n<=1500?10*Math.pow(3,Math.max(0,Math.log(n/60))/Math.log(25)):30*n/1500}   /* worm rpm as drawn: 10 to 60 */
function worm383(f,self,args){const o=VIS350;VIS350=VISW383;try{return f.apply(self,args)}finally{VIS350=o}}
try{const D383=DEMOS.gears180x,_r383=D383.run;D383.run=function(v){return Math.round(v.ty)==1?worm383(_r383,this,arguments):_r383.apply(this,arguments)}}catch(e){}
/* a finger on the slider re-times the running picture (v316 retime316, v350 note text, v380 note layout) */
try{const _rt383=retime316;retime316=function(g,n){return g&&g.dataset&&g.dataset.ty=="1"?worm383(_rt383,this,arguments):_rt383.apply(this,arguments)}}catch(e){}

/* ---------- 3. 3D Lab showpieces: no "3D Lab · showpiece" card under the lab.
   Seth: the card after "The story behind it" (kick "3D Lab · showpiece", the lab's name again, "Drag sideways on the
   picture to turn it · double-tap to reset") is clutter. For the showpieces (D3SHOW325) it is removed after v325 and
   v377 have built the screen; ordinary labs keep their "How it works / Open the lesson" card (labOpen, untouched) and
   the 3D demos outside the showpiece list keep theirs. The turn hint is not lost: it is added once to the end of each
   showpiece's Explain text (DEMOS[id].hint), the lab's own "how it works" line (x-lorenz already ends "Drag to turn it."). The d3 files load after this layer on
   the web, so the hint is added when a showpiece is opened. */
const TURN383=" Drag sideways on the picture to turn it; double-tap to reset.";
function turnHint383(id){try{const d=DEMOS[id];if(d&&typeof d.hint=="string"&&d.hint.indexOf(TURN383.trim())<0&&!/drag to turn/i.test(d.hint))d.hint=d.hint.replace(/\s+$/,"")+TURN383}catch(e){}}
try{const _do383=d3Open325;d3Open325=function(id){const sh=typeof D3SHOW325!="undefined"&&D3SHOW325.includes(id);if(sh)turnHint383(id);
 const r=_do383.apply(this,arguments);
 try{if(sh&&view=="labdemo"){const n=document.querySelector(".pad > .labnext");if(n)n.remove()}}catch(e){}return r}}catch(e){}

/* ---------- 4a. Test recent fixes: Open lands on the thing.
   v48's tfGo48 sends ["lab", id] to labOpen, which only knows lesson ids: anything else falls back to lab(), the Lab
   tab. So b380's worm card (["lab","gears180x"], a demo id) and the 3D Lab cards (["lab","x-drop"], ["lab","x-pi"]: showpieces have no
   lesson) opened the Lab tab. Questions landed only when the question was in the lesson's pick (see "q" below). Now a "lab" target that is not a lesson or a
   model set is opened by what it is: a 3D Lab showpiece (or any x- 3D picture) through d3Open325; a demo id through
   the first lesson that shows it (as v344's "demo"). Nothing is written to st. tools/fixcards.py taps every Open. */
function tfLab383(id){try{
 if(typeof D3SHOW325!="undefined"&&(D3SHOW325.includes(id)||/^x-/.test(id))&&DEMOS[id]&&typeof d3Open325=="function"&&d3Ok325()){d3Open325(id);return true}
 const l=LS.find(x=>{try{return lessonDemo(x)==id}catch(e){return false}});if(l){labOpen(l.id);return true}}catch(e){}return false}
try{const _tg383=tfGo48;tfGo48=function(i){const it=TF48[i],g=it&&it.go;
 try{if(Array.isArray(g)&&g[0]=="lab"&&g[1]&&!LS.some(l=>l.id==g[1])&&!(typeof XD39!="undefined"&&XD39.some(z=>z.id==g[1]))){
  try{closeSheet(true)}catch(e){}SS=null;if(!tfLab383(g[1]))toast48("Couldn't open that one");return}}catch(e){}
 /* ["q", lessonId, i, calc]: a lesson session runs a pick of its questions (mech-gear-1 runs 5 of its 10), so a
    question left out of the pick was not found: v48 said "That question isn't in this lesson any more" and stayed on
    question 1 (b380's two solver cards). Now the question is put at the front of the run and shown. */
 try{if(Array.isArray(g)&&g[0]=="q"&&g[1]!=null){const key=g[1]+"#"+g[2];
  if(QX[key]&&LS.some(l=>l.id==g[1])){try{closeSheet(true)}catch(e){}SS=null;startId(g[1]);if(!SS)return;SS.logged34=1;
   let n=0;while(SS&&!SS.qs&&n++<40)nextCard();if(!SS||!SS.qs)return;
   let j=SS.qs.findIndex(q=>q.key==key);if(j<0){SS.qs.unshift(prep({...QX[key].q,key}));j=0}
   SS.i=j;SS.logged34=1;showQ();if(g[3])setTimeout(()=>tools(),60);return}}}catch(e){}
 return _tg383.apply(this,arguments)}}catch(e){}

/* ---------- 4b. Test recent fixes starts fresh at b380, and the cards say exactly what to check.
   Seth wants the list cleared and "super detailed explanations of what to look for in each". Entries older than b380
   are taken out of the list (kept in TF48OLD383; the old layer files are untouched). Ticks live in localStorage
   tol_tf48 as {key: time}; nothing here reads or writes them, so old ticks stay where they are.
   Card format (b380 on): 3 to 6 short lines, each starting with a label:
     Where: exact taps to get there (or "tap Open").  Do: what to do there.  Pass: what right looks like.
     Fail: what wrong looks like.  Also: optional, one more place to look.
   Lines are separated by \n; the card text keeps them (white-space:pre-line). */
var TF48OLD383=[];
try{const bn=x=>+(String(x&&x.b||"").replace(/\D/g,""))||0,keep=TF48.filter(x=>bn(x)>=380);
 TF48OLD383=TF48.filter(x=>bn(x)<380);TF48.splice(0,TF48.length,...keep)}catch(e){}
const TFTXT383={
 worm380:"Where: tap Open (Lab → Mechanical → Gears → Bevel, worm, rack and planetary), then Type: Worm.\nDo: look at the bottom-left corner of the picture, then drag Input speed slowly from 60 to 3000 rpm.\nPass: “motion shown” on one line and “N× slower” under it, both in the bottom-left corner, clear of every wheel tooth, the whole way.\nFail: the note touches a tooth, sits bottom right, or runs on one long line.\nAlso: Bevel, Rack and Planetary keep their note at the bottom right.",
 wr380:"Where: tap Open (Lab → Mechanical → Machine elements → Bolt torque and preload).\nDo: watch the nut on the right for three strokes. Then turn on Reduce Motion (iPhone Settings → Accessibility → Motion) and look again.\nPass: the spanner fades in, turns the nut clockwise, the way the orange arrow points, fades out and comes back. It never swings backwards. With Reduce Motion nothing moves.\nFail: the spanner rocks back and forth, turns against the arrow, or moves with Reduce Motion on.",
 drop380:"Where: tap Open (Lab → 3D Lab → The spring that holds it up).\nDo: pick Pull: Bottom pin and move End mass and Spring mass to both ends. Then drag the picture fully left and right, and pick Pull: Both.\nPass: “CM accel., start” for Bottom pin reads 0 at every setting. Each “s” stays on the line with its number. Turned, the floor is a flat plate and the rig stays off the “t =” line and the graph. In Both the two captions stay apart.\nFail: a start acceleration that is not 0 (it was 3.2), a unit alone on a line, the rig over text, or captions touching.",
 cam380:"Where: tap Open (Lab → 3D Lab → Counting collisions gives π).\nDo: drag the picture fully left, then fully right. Then open The Roche limit and do the same.\nPass: the π track stops at the line above “Why π?”, and the counter and “small block” keep their order. Roche: the orbit never covers the header or the inset.\nFail: any part of either picture drawn over text, the counter or the inset.",
 fcdeg380:"Where: Tol Beta only. Tap the calculator button (bottom right) to open Field calc.\nDo: set it to RAD. Open any question that uses degrees, tap Work it out, close it, then open Field calc again from the button.\nPass: the angle chip in Field calc still says RAD.\nFail: it says DEG (it took the lesson's setting).",
 svkb380:"Where: Tol Beta only. Tap Open: Spur gears and their parts, the tip diameter question, with Work it out open.\nDo: on the solver card tap the box for m, then the box for N, then m again.\nPass: no iPhone keyboard comes up, the screen does not jump, and no text cursor blinks in the box. The app's own keys stay, and typing 2.5 on them lands in the box.\nFail: the iPhone keyboard slides up, the page jumps, or a cursor blinks in the box.",
 svrow380:"Where: Tol Beta only, on an iPhone SE-size screen. Tap Open: the tip diameter question with Work it out open.\nDo: solve step 1, then give a wrong answer twice.\nPass: the card above the keys ends on a whole row: no half row of chips and no line of text cut through. The question bar above it gets shorter first.\nFail: a row of chips or a line of text cut in half where the keys start.",
 gev380:"Where: Tol Beta only. Tap Open (Field calc), then Graph.\nDo: graph floor(x), Analyze → Integral from −9.7 to 9.9. Then graph y = 0 → Zero, and the same curve twice → Intersect. Then sin(1/x): drag an Integral fast. Last, type 7 and copy an Analyze result.\nPass: the area is −7.9 exactly. y = 0 and the two same curves each give a sentence, not rings. The fast drag stays smooth and the area shows when you let go. The line reads 7× and the value.\nFail: another area, hundreds of rings, a stutter, or 7 run into the number (like 71.5).",
 ms380:"Where: tap Open (Engineering Basics → Forces and energy → Power, last question).\nDo: tap Work it out. Close it, answer, come back to the question so its numbers change, and tap Work it out again.\nPass: both times it opens on Step 1 of 2, and the last step ends on the question's answer.\nFail: a plain solver with no steps, or the steps end on a different number.\nAlso: the shear question and Heat transfer 2 and 3 open their steps the same way."};
try{TF48.forEach(it=>{if(TFTXT383[it.k])it.c=TFTXT383[it.k]})}catch(e){}
try{const s=document.createElement("style");s.id="css383";s.textContent=".tf48 small{white-space:pre-line}";document.head.appendChild(s)}catch(e){}

/* ---------- 5. Showpiece studies ("The story behind it", v377/v379): formulas as real maths.
   Seth: "The equations in the explanation are one line and hard to find where the / ends or (). If we can expand
   those and make them look better let's do that."
   Each formula in the studies is a <span class="mono eq377"> holding plain text. When a sheet opens, every such span
   is drawn by KaTeX (the app's maths renderer, loadKatex60: vendor copy in the app, the pinned CDN copy with SRI on
   the web). Formulas with a fraction inside brackets or a root, and whole equations of that kind, go on their own
   centred line (stacked fractions, real roots and powers), with a one-line "where" under it when it has more than two
   symbols not named just before. Short ones (n·p, e^(λ·t), 2·θ) stay in the sentence, drawn by KaTeX inline. The
   words around them are unchanged; a full stop or comma right after a display formula moves onto its line, and the
   two commas between Lorenz's three equations go (they become one aligned block). The plain "2^(1/3)" in the Roche
   study is drawn the same way. Numbers and formulas are the study's own (docs/SHOWPIECE_STUDIES.md), only typeset.
   If KaTeX cannot load, the spans stay as they were. A wide formula is scaled down to the sheet's width (375 px). */
const STEX383={
 "0.5·m·v² + 0.5·M·V²":["0.5\\,m v^2 + 0.5\\,M V^2"],"√(M)·V":["\\sqrt{M}\\,V"],"√(m)·v":["\\sqrt{m}\\,v"],"2·θ":["2\\theta"],
 "θ = arctan(√(m/M))":["\\theta = \\arctan\\sqrt{\\dfrac{m}{M}}",1,"θ: the step round the circle at each hit · m: the 1 kg block · M: the heavy block"],
 "2·π":["2\\pi"],"π/θ":["\\pi/\\theta"],"M/m = 100ᵏ":["M/m = 100^k"],"10⁻ᵏ":["10^{-k}"],
 "4·m·M/(m+M)²":["\\dfrac{4\\,m M}{(m+M)^2}",1],
 "v = √(2·g·y)":["v = \\sqrt{2 g y}"],
 "d²s/dt² = -(g/(4·r))·s":["\\dfrac{d^2 s}{dt^2} = -\\dfrac{g}{4r}\\,s",1,"s: distance along the curve from the bottom · t: time · g: gravity · r: radius of the rolling circle"],
 "π·√(r/g)":["\\pi\\sqrt{\\dfrac{r}{g}}",1],
 "e^(λ·t)":["e^{\\lambda t}"],
 "λ = ω₂·√((I₂ - I₁)·(I₃ - I₂)/(I₁·I₃))":["\\lambda = \\omega_2\\sqrt{\\dfrac{(I_2 - I_1)(I_3 - I_2)}{I_1 I_3}}",1,"λ: how fast the wobble grows · ω₂: spin rate about axis 2 · I₁ < I₂ < I₃: the three moments of inertia"],
 "T = 2·π·√(L/g)":["T = 2\\pi\\sqrt{\\dfrac{L}{g}}",1,"T: period · L: length · g: gravity"],
 "gap(t) = gap(0)·e^(λ·t)":["\\text{gap}(t) = \\text{gap}(0)\\,e^{\\lambda t}"],
 "dx/dt = σ·(y - x)":["\\begin{aligned}\\frac{dx}{dt} &= \\sigma(y - x)\\\\[2pt] \\frac{dy}{dt} &= x(\\rho - z) - y\\\\[2pt] \\frac{dz}{dt} &= x y - \\beta z\\end{aligned}",1,"x: how fast the roll turns · y, z: the temperature · σ, β: held constant · ρ: heating strength"],
 "dy/dt = x·(ρ - z) - y":[null],"dz/dt = x·y - β·z":[null],
 "e^(0.9·t)":["e^{0.9\\,t}"],"τ = m·g·r":["\\tau = m g r"],"L = I·ω":["L = I\\omega"],
 "Ω = τ/L = m·g·r/(I·ω)":["\\Omega = \\dfrac{\\tau}{L} = \\dfrac{m g r}{I\\omega}",1,"Ω: how fast the axle circles · m: mass · r: pivot to wheel · I: moment of inertia · ω: spin rate"],
 "P(k) = C(n,k)·pᵏ·(1-p)^(n-k)":["P(k) = C(n,k)\\,p^k\\,(1-p)^{\\,n-k}",1,"n: rows of pegs · k: times the ball went right · p: chance to go right"],
 "n·p":["n p"],"√(n·p·(1-p))":["\\sqrt{n p (1-p)}"],
 "t = √((m/k)·(M + m/3)/(M + m))":["t = \\sqrt{\\dfrac{m}{k}\\cdot\\dfrac{M + m/3}{M + m}}",1,"t: the wait · m: spring mass · k: stiffness · M: end mass"],
 "√(m/(3·k))":["\\sqrt{\\dfrac{m}{3k}}",1],"√(E/ρ)":["\\sqrt{E/\\rho}"],"ρ·c·Δv":["\\rho\\, c\\,\\Delta v"],
 "2·G·Mₚ·r/d³":["\\dfrac{2\\,G M_p\\, r}{d^3}",1,"G: gravitational constant · Mₚ, Mₘ: planet and moon mass · r: moon radius · d: distance between their centres"],
 "G·Mₘ/r²":["\\dfrac{G M_m}{r^2}",1],
 "2·(ρₚ/ρₘ)·(R/d)³":["2\\left(\\dfrac{\\rho_p}{\\rho_m}\\right)\\left(\\dfrac{R}{d}\\right)^{3}",1,"ρₚ, ρₘ: planet and moon density · R: planet radius"],
 "d = 1.26·R·(ρₚ/ρₘ)^(1/3)":["d = 1.26\\,R\\left(\\dfrac{\\rho_p}{\\rho_m}\\right)^{1/3}",1],
 "d = 2.44·R·(ρₚ/ρₘ)^(1/3)":["d = 2.44\\,R\\left(\\dfrac{\\rho_p}{\\rho_m}\\right)^{1/3}",1]};
function stFit383(box){try{const k=box.querySelector(".katex");if(!k)return;k.style.fontSize="";const w=box.clientWidth,n=k.scrollWidth;
 if(w>0&&n>w)k.style.fontSize=(Math.max(.6,(w-2)/n)*1.1).toFixed(3)+"em"}catch(e){}}
function stTex383(root,K){
 const span=t=>{const s=document.createElement("span");s.className="kx383";s.innerHTML=K.renderToString(t,{throwOnError:true});return s};
 root.querySelectorAll(".eq377").forEach(e=>{try{const src=e.textContent.trim(),m=STEX383[src];if(!m)return;
  if(m[0]===null)return;   /* dy/dt and dz/dt: taken into the dx/dt block below */
  if(!m[1]){e.replaceWith(span(m[0]));return}
  let tex=m[0],last=e;
  /* Lorenz: "dx/dt = …, dy/dt = …, dz/dt = …." becomes one aligned block; the two commas and both spans go */
  if(src.indexOf("dx/dt")==0){let x=e.nextSibling;const gone=[];while(x){gone.push(x);if(x.nodeType==1&&x.textContent.indexOf("dz/dt")==0)break;x=x.nextSibling}
   if(x&&gone.every(g=>g.nodeType==1?/^d[yz]\/dt/.test(g.textContent):/^\s*,\s*$/.test(g.textContent))){gone.slice(0,-1).forEach(g=>g.remove());last=x}}
  const n=last.nextSibling;let pu="";
  if(n&&n.nodeType==3){const r=/^\s*([.,;:])/.exec(n.textContent);if(r){pu=r[1];n.textContent=n.textContent.slice(r[0].length).replace(/^\s+/,"")}}
  if(last!==e)last.remove();
  const d=document.createElement("div");d.className="eqd383";d.innerHTML=K.renderToString(pu?(tex.indexOf("\\end{aligned}")>0?tex.replace("\\end{aligned}","\\,\\text{"+pu+"}\\end{aligned}"):tex+"\\,\\text{"+pu+"}"):tex,{displayMode:true,throwOnError:true})+(m[2]?`<div class="eqw383">where ${esc(m[2])}</div>`:"");
  e.replaceWith(d)}catch(x){}});
 /* plain-text 2^(1/3) (Roche) */
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const hits=[];while(tw.nextNode()){if(tw.currentNode.textContent.indexOf("2^(1/3)")>=0&&!tw.currentNode.parentElement.closest(".katex"))hits.push(tw.currentNode)}
 hits.forEach(t=>{try{const i=t.textContent.indexOf("2^(1/3)"),a=t.textContent.slice(0,i),b=t.textContent.slice(i+7);const f=document.createDocumentFragment();
  f.append(a,span("2^{1/3}"),b);t.replaceWith(f)}catch(x){}});
 requestAnimationFrame(()=>root.querySelectorAll(".eqd383").forEach(stFit383))}
try{const _st383=study377;study377=function(id){const r=_st383.apply(this,arguments);
 try{const root=document.querySelector(".st377");if(root&&STUDY377[id]&&typeof loadKatex60=="function")
  loadKatex60().then(K=>{if(K&&root.isConnected)stTex383(root,K)}).catch(()=>{})}catch(e){}return r}}catch(e){}
try{const s=document.createElement("style");s.id="css383b";s.textContent=`
.st377 .eqd383{margin:8px 0 10px;text-align:center;max-width:100%;overflow:hidden}
.st377 .eqd383 .katex-display{margin:0;overflow:hidden}
.st377 .eqd383 .katex{font-size:1.1em}
.st377 .eqw383{margin-top:2px;color:var(--mu);font-size:12.5px;line-height:1.4;text-align:center}
.st377 .kx383 .katex{font-size:1.02em}`;document.head.appendChild(s)}catch(e){}

try{NEWS.unshift({d:"2026-12-22",t:["Worm gear lab: the worm turns faster, and the Input speed slider now changes how fast you see it turn.","Shaft labs: the twisting arrow has one clean arrowhead again.","3D Lab: one card less under each showpiece; how to turn the picture is now in Explain.","3D Lab stories: the formulas are drawn as real maths, with stacked fractions and roots, on their own line."]})}catch(e){}
try{TF48.unshift(
 {b:"b383",k:"worm383",t:"Worm turns faster; the slider changes its speed",c:"Where: tap Open (Lab → Mechanical → Gears → Bevel, worm, rack and planetary), then Type: Worm.\nDo: watch the worm's thread at 1500 rpm, then drag Input speed to 60, then to 3000.\nPass: at 1500 the thread slides along about 3× faster than build 80 (one tooth gap every 2 s). At 60 it is clearly slower, at 3000 clearly faster (one gap a second). The wheel creeps round 40× slower than the worm. The note says 6.0× slower at 60 and 50× at 1500 and 3000.\nFail: the speed hardly changes while the number does, or it looks like build 80.\nAlso: Reduce Motion on: everything still.",go:["lab","mech-gear-4"]},
 {b:"b383",k:"arrow383",t:"One clean arrowhead on the torque arcs",c:"Where: tap Open (Lab → Mechanical → Machine elements → Shafts in torsion).\nDo: look at the orange arrow's head at the top left of the shaft's end, and move Outer diameter to both ends.\nPass: one arrowhead, with the curve running straight into it.\nFail: a second barb, or a short doubled line just behind the head.\nAlso: Mechanics of materials → Torsion → Power transmission and Hollow vs solid shafts, and Mechanical → Machine elements → Keys: the same.",go:["lab","mech-machine-2"]},
 {b:"b383",k:"show383",t:"3D Lab: no extra card under showpieces",c:"Where: tap Open (Lab → 3D Lab → Chaos: two double pendulums), then any other showpiece.\nDo: scroll to the bottom, then tap Explain at the top of the lab.\nPass: the last thing under the lab is “The story behind it”. Explain ends with “Drag sideways on the picture to turn it; double-tap to reset.”\nFail: the “3D Lab · showpiece” card is still there, or Explain has no turn hint.\nAlso: an ordinary lab still ends with How it works and Open the lesson.",go:["lab","x-double"]},
 {b:"b383",k:"eq383",t:"Story sheets: formulas as real maths",c:"Where: tap Open (Lab → 3D Lab → The Roche limit), scroll under the lab, tap The story behind it.\nDo: read Why it happens. Then do the same for The spring that holds it up, The fastest slide isn't the straight line and Chaos: the Lorenz butterfly.\nPass: each longer formula sits on its own centred line with stacked fractions and real roots, and a small grey “where …” line under it. Nothing runs off the right edge; the sheet scrolls inside and closes with a pull down. Light mode reads too.\nFail: a formula still in grey code type with / and brackets, a formula cut off at the edge, or the sheet scrolling sideways.",go:["lab","x-roche"]},
 {b:"b383",k:"tfgo383",t:"Test recent fixes: every Open lands",c:"Where: this list (Settings → Developer → Test recent fixes).\nDo: tap Open on each card, then come back.\nPass: each one lands on its exact lab, question or screen. The worm card opens the worm lab itself and the 3D Lab cards open their showpiece. The list starts at b380, and cards you ticked before are still ticked.\nFail: Open shows only the Lab tab, or says it couldn't open that one.",go:["settings"]})}catch(e){}
