/* ===== v246 (2026-12-07): overnight mock-tester fixes (design/playtest/overnight/CLUSTERS.md) =====
   1. First-run nozzle teaser: feedback is short and plain (the Mach / expansion detail sits behind "More"); the first
      option no longer uses the river idiom. Text only, the question has no ids.
   2. Pick 3 courses: when Engineering basics is ticked, its row says it is free and not counted in the 3.
   3. Home Screen install sheet: never in the first session (no lesson done yet), never over a sheet, coach tip or
      lesson, and never within 1.5 s of a tap (so it can't eat a tap meant for something else).
   5. Basics "SI units and prefixes" idea 2: the blank was "built from" (nothing to learn from); it is now "newton".
   6. A tap on empty space while a PREDICT is open now pulses the answers and says so.
   7. Test out: the result screen says Test out and Continue returns to the Learn path (was the Practice hub).
   8. Nozzle lab: a little more room under the last control.
   9. Units figure (Physics 1, Units and significant figures, idea 5): a slider for the side L.
  10. ctrl-exam-1: poles named clearly, "oscillations grow" qualified. */
try{FB.ver="b246"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:["The first-run rocket question now explains its answer in a few plain lines, the course picker says Engineering basics is free and doesn't count toward your 3, and Test out results say so and take you back to your path."]})}catch(e){}
try{TF48.unshift({b:"b246",k:"night246",t:"Overnight tester fixes",c:"Nozzle teaser feedback, Pick 3 label, Home Screen sheet timing, predict-card tap hint, Test out result, a slider on the Units picture, Routh card wording.",go:["lesson","p1-vec-1"]})}catch(e){}

/* ---- 1. teaser feedback ---- */
try{const _in246=intro177;intro177=function(){const r=_in246.apply(this,arguments);
 try{const b=document.querySelector(".nzq177 .opts button");if(b&&/river/.test(b.textContent))b.textContent="Slows down"}catch(e){}return r}}catch(e){}
try{const _an246=inAns177;inAns177=function(i,ok){const r=_an246.apply(this,arguments);
 try{const S=NZ177&&NZ177.S,box=document.querySelector("#nza177 .nza177");if(box&&S){
  const ve=f177(Math.round(S.ve/10)*10,0);
  box.innerHTML=`<b>${ok?"Right.":"It speeds up."}</b> In the narrow throat the hot gas is already moving as fast as sound. Past it, the bell gives the gas room to spread out and cool, and the heat it loses turns into speed. Here it leaves at about ${ve} m/s. <button type="button" class="more246" aria-expanded="false" onclick="more246(this)">More</button><span class="det246" hidden> Below the speed of sound (Mach 1), a wider passage slows a gas down, like a river widening. At the throat, with enough chamber pressure, the gas reaches Mach 1, and past it that flips: the gas expands, its pressure and temperature fall, and that energy goes into speed. Here it leaves at Mach ${f177(S.ME,1)}.</span>`}}catch(e){}return r}}catch(e){}
function more246(b){try{const d=b.nextElementSibling,open=d.hidden;d.hidden=!open;b.textContent=open?"Less":"More";b.setAttribute("aria-expanded",open)}catch(e){}}
try{document.head.insertAdjacentHTML("beforeend",`<style id="css246">.more246{border:0;background:none;color:var(--blue);font:inherit;font-weight:700;padding:4px 2px;cursor:pointer;min-height:32px}
.sl246{margin-top:8px}.nz177{padding-bottom:24px}</style>`)}catch(e){}

/* ---- 2. Pick 3 label ---- */
try{const _pk246=pick176;pick176=function(){const r=_pk246.apply(this,arguments);
 try{if(typeof OB176!="undefined"&&OB176&&OB176.basics){const l=document.querySelector(".pick176 .lab176");if(l&&/Start here/.test(l.textContent))l.textContent="Start here · free, not counted in your 3";
  const f=document.querySelector(".pick176 .free176");if(f)f.textContent="Free · not counted"}}catch(e){}return r}}catch(e){}

/* ---- 3. Home Screen sheet ---- */
let TAP246=0;addEventListener("pointerdown",()=>{TAP246=Date.now()},true);
try{const _hs246=hsAsk;hsAsk=function(){
 try{if(!st.done||!Object.keys(st.done).length)return;
  if(view!="learn"||document.querySelector("#scrim,.coach,.fbtip")||(typeof CO176!="undefined"&&CO176)||Date.now()-TAP246<1500)return}catch(e){return}
 return _hs246.apply(this,arguments)}}catch(e){}

/* ---- 5. blank in the SI units card ---- */
try{rc98("basics-units-1",1,{"p": [{"t": "p", "x": "SI gives everyone the same base units."}, {"t": "tbl", "head": ["Quantity", "Unit", "Symbol"], "rows": [["Length", "metre", "m"], ["Mass", "kilogram", "kg"], ["Time", "second", "s"], ["Current", "ampere", "A"], ["Temperature", "kelvin", "K"]]}, {"t": "take", "x": "Other units are built from these. A [[newton]] is $kg·m/s^2$."}]})}catch(e){}

/* ---- 6. tap ignored while a PREDICT is open ---- */
let CUE246=0;
try{const _adv246=adv98;adv98=function(){const R=RV98;
 try{if(R&&document.body.contains(R.box)&&!$("#scrim")&&blocked98(R)){
  const q=R.box.querySelector(".it98.gq:not(.hid) .q98");
  if(q){try{q.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}
   q.querySelectorAll(".o98").forEach((b,k)=>{try{b.animate([{boxShadow:"0 0 0 0 rgba(59,139,255,0)"},{boxShadow:"0 0 0 4px rgba(59,139,255,.5)"},{boxShadow:"0 0 0 0 rgba(59,139,255,0)"}],{duration:650,delay:k*90})}catch(e){}})}
  if(Date.now()-CUE246>2200){CUE246=Date.now();try{toast48("Pick an answer to go on")}catch(e){}}
  return}}catch(e){}
 return _adv246.apply(this,arguments)}}catch(e){}

/* ---- 7. Test out result ---- */
try{const _fin246=finishSession;finishSession=function(){const T=SS&&SS.tout179,n246=SS&&SS.qs?SS.qs.length:0,sc246=SS?SS.score:0;const r=_fin246.apply(this,arguments);
 try{if(T){const R=document.querySelector(".result");if(R){const pass=n246>0&&sc246>=Math.min(TOUT179.pass,n246-1),h=R.querySelector("h1"),p=R.querySelector("h1+p");
  if(h)h.textContent=pass?"Test out passed":"Test out: not this time";
  if(p)p.textContent=pass?`Unit ${T.n}, ${T.br}: every lesson is marked done.`:"Nothing changed: start at lesson 1. The test opens again tomorrow.";
  const go=R.querySelector("#go");if(go)go.setAttribute("onclick","learn()");
  R.querySelectorAll("button").forEach(b=>{if(/startPractice/.test(b.getAttribute("onclick")||""))b.remove()})}}}catch(e){}
 return r}}catch(e){}

/* ---- 9. slider on the Units picture ---- */
function fs246(v){try{const f=document.querySelector(".fig17.fs246");if(!f)return;const L=+v,d=DEMOS["ph-units"].run({sh:2,L}),svg=f.querySelector("svg");
 if(svg)svg.outerHTML=d.svg;const c=f.querySelector("figcaption");if(c)c.textContent=`A ${L.toFixed(1)} m square. Each grey square is 10 cm × 10 cm and holds 100 squares of 1 cm².`;
 const b=f.querySelector(".sl246 b");if(b)b.textContent=L.toFixed(1)+" m"}catch(e){}}
try{const _cs246=cardScreen;cardScreen=function(){const r=_cs246.apply(this,arguments);
 try{const l=SS&&SS.l,m=l&&typeof LFIG84!="undefined"&&LFIG84[l.id],s=m&&m[SS.ci]&&m[SS.ci].spec,f=document.querySelector(".fig17");
  if(f&&s&&s.demo=="ph-units"&&!f.classList.contains("fs246")){f.classList.add("fs246");
   f.insertAdjacentHTML("beforeend",`<label class="sl sl246"><span>Side L</span><b>${(+(s.v&&s.v.L)||1).toFixed(1)} m</b><input type="range" min="0.5" max="3" step="0.1" value="${(s.v&&s.v.L)||1}" aria-label="Side L in metres" oninput="fs246(this.value)"></label>`)}}catch(e){}return r}}catch(e){}

/* ---- 10. Controls: Routh lesson ---- */
rc98("ctrl-exam-1",0,{p:[
 {t:"p",x:"The **Routh table** is a small table that shows, without solving for the roots, whether a loop is stable."},
 {t:"p",x:"For the loop on the next card, raising the gain $K$ eventually makes oscillations [[grow]]. How high can $K$ go before the loop goes unstable?"}]});
rc98("ctrl-exam-1",1,{p:[
 {t:"p",x:"A controller with gain $K$ drives the **plant**: the thing being controlled, like a motor."},
 {t:"eq",lab:"Controller and plant, $G(s)$",eq:"K / [s(s + 1)(s + 5)]",vars:[["s","Laplace variable"],["0, −1, −5","the plant's poles: where s(s + 1)(s + 5) = 0, in s^{−1}"]]},
 {t:"p",x:"The output is measured and subtracted from the command: **unity negative feedback**."}]});
try{const _bu246=build;build=function(){try{const l=typeof bq32=="function"?bq32("ctrl-exam-1"):null;if(l&&/increasing feedback gain makes oscillations grow/.test(l.plain||""))l.plain="A small table shows the gain at which this feedback loop starts to oscillate with growing size."}catch(e){}return _bu246.apply(this,arguments)}}catch(e){}
