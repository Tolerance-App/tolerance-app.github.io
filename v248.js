/* ===== v248 (2026-12-07): CI fixes (run 47775588481, first full run since the b238 split) =====
   1. A stale "update pending" no longer reloads the app. v42 checks version.json 3 s after the start. On a slow load (a
      slow phone, a busy test runner) that timer fires while later layers are still loading, when FB.ver is still old, so it
      saw "newer" and later (at the first calm screen) reloaded the page onto the very same build. apply42 now drops a
      pending version that is not newer than the build that is actually running. A real newer build still updates.
   2. Predict card: the "Tap anywhere to go on" line (b247 layer E) only shows when it fits above Continue. On six cards
      it pushed the finished card 12-53 px under the Continue bar.
   3. Units picture (p1-vec-1, idea 5): the b246 slider sits on one row (label, value, slider) so the card fits again.
   4. Term chips with two or more characters (Ah, Wh on elec-power-1) use a smaller size so they stay inside their square.
   The Skaters card (p1-mom-2, idea 3) is shortened in place in phys/p1-mom.js (physics is edited in place). */
try{FB.ver="b248"}catch(e){}

/* ---- 1. stale pending update ---- */
try{const _ap248=apply42;apply42=function(){
 try{const v=UPD42.pend;if(v&&bnum42(v)<=bnum42(FB.ver)){UPD42.pend=null;if(UPD42.timer){clearInterval(UPD42.timer);UPD42.timer=null}return}}catch(e){}
 return _ap248.apply(this,arguments)}}catch(e){}

/* ---- 2. predict cue only when it fits ---- */
try{const _up248=upd98;upd98=function(){const r=_up248.apply(this,arguments);
 try{const R=RV98;if(R&&document.body.contains(R.box)&&!R.all&&R.ans!=null){const h=R.box.parentElement.querySelector(".hint98");
  if(h&&h.classList.contains("live247")&&!h.hidden){const f=document.querySelector(".lesson .foot"),top=f?f.getBoundingClientRect().top:innerHeight;
   const fit=()=>{try{if(h.hidden)return;const se=document.scrollingElement||document.documentElement;if(h.getBoundingClientRect().bottom+se.scrollTop>Math.min(top+se.scrollTop,innerHeight+se.scrollTop)+1)h.hidden=true}catch(e){}};
   fit();setTimeout(fit,450)}}}catch(e){}return r}}catch(e){}

/* ---- 4. two-character term chips ---- */
function sym248(){try{document.querySelectorAll(".term98 .sym:not(.w248)").forEach(e=>{if(e.textContent.trim().length>1)e.classList.add("w248")})}catch(e){}}
try{const _u2=upd98;upd98=function(){const r=_u2.apply(this,arguments);sym248();return r}}catch(e){}
try{const _cs248=cardScreen;cardScreen=function(){const r=_cs248.apply(this,arguments);sym248();return r}}catch(e){}

/* ---- 3. shorter caption under the Units picture (one line instead of two) ---- */
function cap248(){try{const c=document.querySelector(".fig17.fs246 figcaption"),b=document.querySelector(".fig17.fs246 .sl246 b");
 if(c&&b)c.textContent=`A ${(parseFloat(b.textContent)||1).toFixed(1)} m square. Each grey square is 10 cm × 10 cm.`}catch(e){}}
try{const _f246=fs246;fs246=function(){const r=_f246.apply(this,arguments);cap248();return r}}catch(e){}
try{const _cs2=cardScreen;cardScreen=function(){const r=_cs2.apply(this,arguments);cap248();return r}}catch(e){}

/* ---- 3 and 4. layout ---- */
try{document.head.insertAdjacentHTML("beforeend",`<style id="css248">
.fig17.fs246 .sl246{display:flex;align-items:center;gap:8px;margin:2px 0 0}
.fig17.fs246 .sl246 span{flex:none}.fig17.fs246 .sl246 b{flex:none;order:3;min-width:3.4em;text-align:right}
.fig17.fs246 .sl246 input{flex:1;min-width:0;margin:0}
.term98 .sym.w248{font-size:19px;letter-spacing:-.02em}
</style>`)}catch(e){}

/* ---- news and checks for Seth ---- */
try{TF48.unshift({b:"b248",k:"ci248",t:"CI fixes",c:"Units picture (Physics 1, Units and significant figures, idea 5) shows the slider on one row; Battery card shows the Wh chip whole; predict cards still show Tap anywhere only when it fits.",go:["lesson","p1-vec-1"]})}catch(e){}
