/* ===== v371 (2026-12-19): new Field calc round 7: keys you can arrange, and several graph lines (owner gate only) =====
   docs/FIELD_CALC_BUILD_BRIEF.md "Round 7" is the full list; the work is in calc/edit.js (new) and calc/ui.js (edited in
   place). This file holds the version and the glue that has to wrap older layers.
   Gate: everything below calls straight through unless the new screen (FC2on(), calc/ui.js) is mounted.
   1. Graph curves keep their line's colour. Seth: several curves, colour coded, up to 10, each with an on/off. The old
      drawGraph (v57) colours curves by their place in CALC.g from a 5-colour list, so a hidden or unfinished line would
      shift every colour after it. While the new screen's Graph draws, each curve's stroke and trace dot take the colour
      FC2UI.graphPaint() gives for its line (10 colours, blue and orange first), and the trace readout names the line it
      reads (the first shown curve with a value there): "y₃ = 6.25 at x = 2.5". Old layers are not edited.
   2. Settings → Theme (and haptics): "Field calc keys" with Customise (opens Field calc with the keys in
      edit mode) and Reset (asks once). Only while FC2on().
   Load order: after v364.js, before calc/eqfix.js. No st fields, no Firestore paths; the key layout is in localStorage
   tol_fc2keys and the edit hint flag in tol_fc2kh, both on this device only. */
try{FB.ver="b371"}catch(e){}
try{TF48.unshift({b:"b371",k:"fc2371",t:"New Field calc, round 7 (owner switch)",c:"Settings → Developer → New Field calc: On, then open Field calc from the orb. Keys: hold any key but ⌫ for a moment: Edit keys opens (the key does not type). Drag a key onto another to swap them; tap a key for Size (1×1, Wide, Tall, Big), its 2nd function, and Remove; tap a chip under More keys, then an empty spot or a key, to add it. ⌫, =, the digits, . and Ans can't be removed. Done keeps it; Reset (tap twice) puts every key back. Settings → Theme → Field calc keys does the same. Graph: type x², =: a new y₂ line opens; type sin(x), =; up to 10 lines, each in its own colour; tap a yₙ label to hide or show its curve; ⌫ on an empty line removes it.",go:["field"]})}catch(e){}

/* ---- 1. curve colours tied to their line, and a readout that names the line ---- */
try{const _dg371=drawGraph;drawGraph=function(){
 let P=null;try{P=typeof FC2UI=="object"&&FC2UI.graphPaint?FC2UI.graphPaint():null}catch(e){P=null}
 if(!P)return _dg371.apply(this,arguments);
 const cv=document.getElementById("gcv");let c=null;try{c=cv&&cv.getContext("2d")}catch(e){}
 if(!c)return _dg371.apply(this,arguments);
 /* v57 strokes each curve at lineWidth 2.5 (nothing else is 2.5) and draws each trace dot as arc(…, 4.5) */
 let k=0;const gm=CALC.gm,dots=[];
 if(gm!==undefined)P.at.forEach((f,j)=>{const y=f(gm);if(y!=null&&isFinite(y))dots.push(j)});
 let d=0;
 c.stroke=function(){if(this.lineWidth===2.5&&k<P.cols.length)this.strokeStyle=P.cols[k++];return CanvasRenderingContext2D.prototype.stroke.apply(this,arguments)};
 c.arc=function(x,y,r){if(r===4.5&&d<dots.length)this.fillStyle=P.cols[dots[d++]];return CanvasRenderingContext2D.prototype.arc.apply(this,arguments)};
 let r;
 try{r=_dg371.apply(this,arguments)}finally{delete c.stroke;delete c.arc}
 try{const rd=document.getElementById("gread"),gx=CALC.gx,gy=CALC.gya||[-1,1];
  if(rd&&gm!==undefined&&gx&&gm>=gx[0]&&gm<=gx[1]){
   const rx=(gx[1]-gx[0])/200,ry=(gy[1]-gy[0])/200,xr=Math.min(rx,Math.abs(gm)/100||rx);
   const f=v=>{const s=fmt57(v,Math.min(ry,Math.abs(v)/100||ry));return s.replace(/^-/,"−")},fx=v=>fmt57(v,xr).replace(/^-/,"−");
   if(dots.length){const j=dots[0];rd.textContent=`${P.names[j]} = ${f(P.at[j](gm))} at x = ${fx(gm)}`}
   else rd.textContent=`x = ${fx(gm)}: no curve there`}}catch(e){}
 return r}}catch(e){}

/* ---- 2. Settings: Field calc keys (Customise, Reset) ---- */
function fc2Keys371(a,btn){
 if(a=="reset"){
  if(!btn||btn.dataset.arm!="1"){if(btn){btn.dataset.arm="1";btn.textContent="Tap again to reset";setTimeout(()=>{try{btn.dataset.arm="";btn.textContent="Reset"}catch(e){}},4000)}return}
  try{CalcLayout.reset()}catch(e){}
  try{btn.dataset.arm="";btn.textContent="Keys reset"}catch(e){}
  try{if(FC2UI.mounted())FC2UI._x.renderPad(),FC2UI.fit()}catch(e){}
  return}
 /* through Learn, so Field calc opens as from the orb (the island folds; the orb leads back to Learn) */
 try{if(view!="field"){learn();field()}}catch(e){}
 setTimeout(()=>{try{if(!FC2UI.mounted())return;if(FC2UI.tab()!="calc"&&FC2UI.tab()!="graph")fcTab313("calc");FC2Edit.open("settings")}catch(e){}},60)}
try{const s=document.createElement("style");s.id="css-fc2set371";s.textContent=`.fc2set371{display:flex;gap:8px;margin-top:10px}
.fc2set371 button{flex:1;min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 10px;border-radius:10px;border:1px solid var(--line);background:var(--s2);color:var(--tx);font:600 15px Inter,system-ui,sans-serif}
.fc2set371 button[data-arm="1"]{border-color:var(--orange);color:var(--orange)}`;document.head.appendChild(s)}catch(e){}
try{const _set371=settings;settings=function(){const r=_set371.apply(this,arguments);try{
 if(view!="settings"||typeof FC2on!="function"||!FC2on()||!window.FC2Edit||document.getElementById("fc2keys371"))return r;
 const w=document.createElement("div");
 w.innerHTML=`<div class="group g362"><div class="row" id="fc2keys371" style="display:block"><span><b>Field calc keys</b><small>Move keys, change their size and 2nd functions · only on this device</small></span><div class="fc2set371"><button type="button" onclick="fc2Keys371('edit',this)">Customise</button><button type="button" onclick="fc2Keys371('reset',this)">Reset</button></div></div></div>`;
 const g=w.firstElementChild;
 if(window.SET269&&typeof SET269.add=="function")SET269.add("appearance",g,{sec:"main"});   /* g362: v362 leaves a group of its own style alone (a plain group makes it lay the page out again) */
 else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}}catch(e){}return r}}catch(e){}
