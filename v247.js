/* ===== v247 (2026-12-07): round-2 overnight tester fixes (design/playtest/overnight/CLUSTERS-b246.md) =====
   A. First-run nozzle teaser: after the answer only one slider and a plain caption show; "Open the full model" brings the
      rest (shapes, Mach graph, three sliders, footnote). The Lab keeps the full demo.
   B. Basics "SI units and prefixes": a prefix slider early (idea 3), kg·m/s² in plain words, 10⁴ / 10⁶ explained where
      area and volume first appear.
   C. Revealed Fill blanks no longer look like defined words (no underline); a tap on one now means "go on".
   D. The first tap on the open lesson node, with a coach bubble showing, dismisses it and opens the lesson.
   E. Predict card: after answering, the "Tap to continue" cue shows like on other cards.
   F. Tips never cover the keypad or the answer box; none at all during Test out.
   G. Test out questions say "Test out · N of 8"; the result hides the safety-factor line.
   H. A definition card opened from feedback leaves Continue reachable.
   I. Lab tab: one tip at a time, pointing at a model from the user's course.
   J. Fill keypad: one-time hint for k, M and ×10ⁿ.
   K. Controls: damping ratio wording.
   Text and presentation only: no ids, question positions, storage or progress changes. */
try{FB.ver="b247"}catch(e){}

/* ---- A. first-run teaser: simplified view ---- */
try{const _an247=inAns177;inAns177=function(i,ok){const r=_an247.apply(this,arguments);
 try{const A=document.getElementById("nza177");if(A&&!A.querySelector(".mini247")){
  const rest=A.querySelector(".nzrest177");if(rest)rest.hidden=true;
  const kick=A.querySelector(".nzf177");if(kick)kick.textContent="Try it: make the bell wider";
  const e0=(NZ177&&NZ177.eps)||9;
  const m=document.createElement("div");m.className="mini247";
  m.innerHTML=`<label>How wide the bell opens<b id="mv247">${e0}× the throat's area</b></label><input type="range" min="5" max="80" step="1" value="${e0}" aria-label="How wide the bell opens, as a multiple of the throat area" oninput="mini247(this.value)"><p id="mc247" class="mc247"></p><button type="button" class="btn ghost" onclick="full247()">Open the full model</button>`;
  if(kick)kick.insertAdjacentElement("afterend",m);else A.appendChild(m);mini247(e0)}}catch(e){}
 return r}}catch(e){}
function mini247(v){try{nzSet177("eps",+v);const S=NZ177.S,ve=Math.round(S.ve/10)*10,b=document.getElementById("mv247"),c=document.getElementById("mc247");
 if(b)b.textContent=(+v)+"× the throat's area";if(c)c.textContent=`A wider bell lets the gas spread out more, so it leaves faster: about ${f177(ve,0)} m/s.`}catch(e){}}
function full247(){try{const m=document.querySelector(".mini247"),rest=document.querySelector("#nza177 .nzrest177");if(m)m.remove();
 const k=document.querySelector("#nza177 .nzf177");if(k)k.textContent="The full model: shapes, altitude and the graph";
 if(rest){rest.hidden=false;nzDraw177(true);rest.scrollIntoView({block:"nearest",behavior:reduced()?"auto":"smooth"})}}catch(e){}}
try{document.head.insertAdjacentHTML("beforeend",`<style id="css247">.mini247{margin:10px 0 4px}.mini247 label{display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--mu)}.mini247 label b{color:var(--tx);font-family:var(--mono,monospace)}
.mini247 input{width:100%;margin:8px 0}.mc247{margin:4px 0 10px;font-size:15px}.mini247 .btn.ghost{width:100%}</style>`)}catch(e){}

/* ---- B. Basics "SI units and prefixes": hands-on early, plain words ---- */
/* idea 2 (table): the newton explained in plain words (one Fill on the card, so no Guess). */
rc98("basics-units-1",1,{p:[
 {t:"p",x:"SI gives everyone the same base units."},
 {t:"tbl",head:["Quantity","Unit","Symbol"],rows:[["Length","metre","m"],["Mass","kilogram","kg"],["Time","second","s"],["Current","ampere","A"],["Temperature","kelvin","K"]]},
 {t:"take",x:"Other units are built from these. A [[newton]] is the push that speeds up 1 kg by 1 m/s every second: mass × acceleration, written $kg·m/s^2$."}]});
/* 1 m² = 100 × 100 = 10⁴ cm²; 1 m³ = 100³ = 10⁶ cm³ */
rc98("basics-units-1",3,{p:[
 {t:"p",x:"Convert by asking how many of one unit make the other."},
 {t:"vt",l:"3.2 km, at 1000 m per km",v:"3200",u:"m"},
 {t:"vt",l:"45 mm, at 1000 mm per m",v:"0.045",u:"m"},
 {t:"rel",x:"Bigger unit, smaller number. Smaller unit, bigger number."},
 {t:"take",x:"Areas and volumes square or cube the factor: 1 m² = 100 × 100 = 10 000 cm². In the demo, 10⁴ means 1 followed by four zeros (10 000) and 10⁶ means 1 followed by six zeros (1 000 000)."}],
 g:{at:2,q:"Going from mm to m, does the number get bigger or smaller?",o:[["Smaller",1,"Right: a metre is a bigger unit, so you need fewer of them."],["Bigger",0,"That's the way from m to mm. Fewer big units fit into the same length."]]}});
try{if(DEMOS["ph-units"])DEMOS["ph-units"].hint=DEMOS["ph-units"].hint+" In the readout, 10⁴ means 1 followed by four zeros (10 000) and 10⁶ means 1 followed by six zeros (1 000 000)."}catch(e){}
/* idea 3: a prefix slider above the prefix table */
const PF247=[[-6,"µ",-6],[-5,"µ",-6],[-4,"µ",-6],[-3,"m",-3],[-2,"m",-3],[-1,"m",-3],[0,"",0],[1,"",0],[2,"",0],[3,"k",3],[4,"k",3],[5,"k",3],[6,"M",6]];
const PFX247={"µ":"µ (micro) means ÷ 1 000 000","m":"m (milli) means ÷ 1000","":"No prefix: the base unit itself","k":"k (kilo) means × 1000","M":"M (mega) means × 1 000 000"};
function pfm247(e){if(e>=0){const s="1"+"0".repeat(e);return s.replace(/\B(?=(\d{3})+(?!\d))/g," ")}return "0."+"0".repeat(-e-1)+"1"}
function pf247(v){try{const e=+v,row=PF247.find(r=>r[0]==e),amt=pfm247(e-row[2]),b=document.getElementById("pfv247"),x=document.getElementById("pfx247");
 if(b)b.textContent=`${amt} ${row[1]}m`;if(x)x.textContent=`= ${pfm247(e)} m. ${PFX247[row[1]]}.`;
 document.querySelectorAll(".pf247 .pfk247 span").forEach(s=>s.classList.toggle("on",s.dataset.p===row[1]))}catch(e){}}
try{const _cs247=cardScreen;cardScreen=function(){const r=_cs247.apply(this,arguments);
 try{if(SS&&SS.l&&SS.l.id=="basics-units-1"&&SS.ci==2&&!SS.qs&&!document.querySelector(".pf247")){const box=document.querySelector(".lesson .cardbox");
  if(box)box.insertAdjacentHTML("beforebegin",`<figure class="fig fig17 pf247"><div class="pfr247"><b id="pfv247"></b><span id="pfx247"></span></div>
   <input type="range" min="-6" max="6" step="1" value="0" aria-label="A length, from one millionth of a metre to a million metres" oninput="pf247(this.value)">
   <div class="pfk247">${["µ","m","","k","M"].map(p=>`<span data-p="${p}">${p||"–"}</span>`).join("")}</div>
   <figcaption>Slide the length. The prefix changes, the length stays the same size. Each step is a factor of 10.</figcaption></figure>`);pf247(0)}}catch(e){}return r}}catch(e){}
try{document.head.insertAdjacentHTML("beforeend",`<style id="css247b">.pf247{padding:12px 14px}.pfr247{display:flex;flex-direction:column;gap:2px;margin-bottom:6px}.pfr247 b{font-family:var(--mono,monospace);font-size:26px;color:var(--blue)}.pfr247 span{font-size:14px;color:var(--mu)}
.pf247 input{width:100%;margin:6px 0}.pfk247{display:flex;justify-content:space-between;font-family:var(--mono,monospace);font-size:13px;color:var(--fa);padding:0 2px}.pfk247 span.on{color:var(--blue);font-weight:700}
.bl98.open{border-bottom-color:transparent;cursor:default}
.hint98.live247{color:var(--mu);font-weight:600}
.coach.cmp247 p{display:none}.coach.cmp247{width:auto;max-width:240px;padding:10px 14px}
.kph247{margin:8px 2px 0;padding:8px 12px;border-radius:10px;background:var(--s2);font-size:13px;line-height:1.4;color:var(--mu);display:flex;gap:10px;align-items:center}.kph247 button{flex:none;border:0;background:none;color:var(--blue);font:inherit;font-weight:700;padding:6px 4px;cursor:pointer}</style>`)}catch(e){}

/* ---- C. revealed blanks: no underline like a definition; a tap on one means "go on" ---- */
document.addEventListener("click",e=>{try{const b=e.target&&e.target.closest&&e.target.closest(".lesson .bl98.open");if(!b||typeof RV98=="undefined"||!RV98||view!="lesson"||SS&&SS.qs||document.getElementById("scrim"))return;
 e.stopPropagation();if(typeof pop98!="undefined"&&pop98){return}adv98()}catch(x){}},true);

/* ---- D. coach bubble: a tap on the highlighted spot (last step, no end action) dismisses and passes through ---- */
document.addEventListener("click",e=>{try{const C=typeof CO176!="undefined"&&CO176;if(!C||!C.o.contains(e.target)||C.i<C.steps.length-1||C.end)return;
 const h=C.o.querySelector(".hole");if(!h)return;const r=h.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
 e.preventDefault();e.stopPropagation();coachEnd176(true);const el=document.elementFromPoint(e.clientX,e.clientY);if(el&&el.click)el.click()}catch(x){}},true);

/* ---- E. predict card: say how to go on after answering ---- */
try{const _up247=upd98;upd98=function(){const r=_up247.apply(this,arguments);
 try{const R=RV98;if(R&&document.body.contains(R.box)&&!R.all&&R.ans!=null){const h=R.box.parentElement.querySelector(".hint98");
  if(h&&!fin98(R)&&!blocked98(R)){h.hidden=false;h.classList.add("live247");h.textContent="Tap anywhere to go on"}else if(h&&fin98(R))h.hidden=true}}catch(e){}return r}}catch(e){}

/* ---- F. tips: none in a Test out; the Tools tip is one short line that goes away by itself ---- */
try{const _sc247=showCoach;showCoach=function(){if(SS&&SS.tout179)return;const r=_sc247.apply(this,arguments);
 try{const c=document.getElementById("coach");if(c){c.classList.add("cmp247");const t=c.querySelector("b");if(t)t.textContent="Calculator and equations are here";
  setTimeout(()=>{try{if(document.getElementById("coach")===c){st.tips.tools=1;save();hideCoach()}}catch(e){}},6000)}}catch(e){}return r}}catch(e){}
try{const _ft247=fbTip;fbTip=function(){if(SS&&SS.tout179)return;return _ft247.apply(this,arguments)}}catch(e){}
try{const _t178=tour178;tour178=function(k,steps){if(SS&&SS.tout179&&k=="calc")return;
 /* ---- I. Lab: one tip, pointing at a model from the user's own course ---- */
 if(k=="lab")steps=[{el:()=>document.querySelector(".labflask"),t:"Models from your course",p:"Tap a flask to open that lesson's model on its own, without the questions. The rocket nozzle above is a featured one to try."}];
 return _t178.apply(this,[k,steps].concat([].slice.call(arguments,2)))}}catch(e){}

/* ---- G. Test out: label and progress; no safety-factor quip on the result ---- */
try{const _sq247=showQ;showQ=function(){const r=_sq247.apply(this,arguments);
 try{const T=SS&&SS.tout179;if(T&&SS.qs){const k=document.querySelector(".lesson .lbody .kick");
  if(k)k.textContent=`Test out · ${SS.i+1} of ${SS.qs.length} · `+k.textContent.replace(/^Practice\s*·\s*/,"");
  const c=document.querySelector(".lesson .crumb");if(c)c.remove()}}catch(e){}return r}}catch(e){}
try{const _fin247=finishSession;finishSession=function(){const T=SS&&SS.tout179;const r=_fin247.apply(this,arguments);
 try{if(T){document.querySelectorAll(".result .quip").forEach(q=>q.remove())}}catch(e){}return r}}catch(e){}

/* ---- H. a definition card never sits over Continue ---- */
try{const _sh247=show67;show67=function(sp){const r=_sh247.apply(this,arguments);
 try{const d=pop67,f=document.querySelector("#foot,.lesson .foot,.footfix");if(d&&f&&sp){const fr=f.getBoundingClientRect(),dr=d.getBoundingClientRect(),sr=sp.getBoundingClientRect();
  if(dr.bottom>fr.top-8&&dr.top<fr.bottom){let top=sr.top-8-dr.height;if(top<8)top=Math.max(8,fr.top-8-dr.height);d.style.top=top+"px"}}}catch(e){}return r}}catch(e){}

/* ---- J. keypad: a one-time hint for k, M and ×10ⁿ ---- */
try{const _sq247b=showQ;showQ=function(){const r=_sq247b.apply(this,arguments);
 try{const kw=document.getElementById("kbwrap");if(kw&&!(SS&&SS.tout179)&&!(st.tips&&st.tips.kp247)){st.tips=st.tips||{};st.tips.kp247=1;save();
  kw.insertAdjacentHTML("afterend",`<div class="kph247" role="note"><span><b>k</b> = ×1000, <b>M</b> = ×1 000 000, <b>×10ⁿ</b> = a power of ten: 3 ×10ⁿ 4 means 3 × 10⁴.</span><button type="button" onclick="this.parentNode.remove()">Got it</button></div>`)}}catch(e){}return r}}catch(e){}
try{const _fb247=feedback;feedback=function(){try{document.querySelectorAll(".kph247").forEach(n=>n.remove())}catch(e){}return _fb247.apply(this,arguments)}}catch(e){}

/* ---- K. Controls: damping ratio, stated precisely ---- */
rc98("ctrl-feedback-4",0,{p:[
 {t:"p",x:"Many closed loops behave, to a good approximation, like a mass, spring and damper. Two numbers describe their step response."},
 [{t:"term",s:"ζ",x:"**Damping ratio**: the damping divided by the critical damping, the least that gives no overshoot. It has no units. Below 1 the response overshoots; at 1 and above it doesn't."},
  {t:"term",s:"ωₙ",x:"**Natural frequency**: how fast it would oscillate with no damping, in rad/s."}],
 {t:"take",x:"Higher ζ, [[less]] overshoot. Higher ω_n, faster response."}]});

/* ---- news and checks for Seth ---- */
try{NEWS.unshift({d:"2026-12-07",t:["The first-run rocket question now shows one slider and a plain line, with the full model a tap away. SI units starts with a prefix slider, Test out is labelled with its question count, and tips stay out of the way of the keypad."]})}catch(e){}
try{TF48.unshift({b:"b247",k:"night247",t:"Second overnight round",c:"Nozzle teaser simple view, SI units prefix slider, revealed blanks without underline, Predict cue, Test out labels, Lab tip, keypad hint, damping ratio wording.",go:["lesson","basics-units-1"]})}catch(e){}
