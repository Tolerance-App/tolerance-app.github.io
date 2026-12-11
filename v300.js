/* ===== v300 (2026-12-08): two-step Work it out answers right, no unit-conversion toasts, a lesson bar that never
   goes back, no "Have a progress code?" sheet, one show-around at a time =====
   From the build 14 phone test (docs/PHONE_TESTS.md).
   1. M1, Work it out on a question with 2+ steps (mech-gear-1#2 "da = ?", m = 2.5 mm, N = 32: d = m·N = 80 mm,
      da = d + 2m = 85 mm) put 80 in the answer box. Step 2's legend (da = d + 2·m) has no units, so v97 pasted the
      m chip as SI (2.5e-3) next to step 1's written-unit 80: da = 80.005, judge277 rejected it and emptied the box,
      and then Ans off/on (carryTog) pushed the rejected or step-1 value in anyway. Now:
      a. On a multi-step question a Given chip tapped into a solver box pastes the value in the mode the steps are
         keyed in (ks277: "raw" = as written, "si" = SI), the same in every step, so step results and chips agree.
         SI pastes go into siSet97 like v97's.
      b. The last step's result goes into the answer box in the answer's unit (a result in SI is divided by the
         answer unit's factor only when it matches the answer in SI); v97's own conversions stand down for it.
      c. A result judge277 kept out of the answer box (wrong, or a step result that isn't the answer) is remembered;
         Ans off/on never carries it.
      d. A step gets every earlier step's result it needs, not only the previous one (gdt-form-4#1 and ctrl-exam-2#2
         use step 1's result in step 3).
   2. S1: the floating unit-conversion notice ("20 mΩ → 0.02 Ω", "… → 3 MPa in the answer box") is gone; the
      conversion itself still happens. Only messages shaped "<number> <unit> → <number> <unit>…" are dropped.
   3. S6: the lesson bar never goes backwards (Back a card, or from question 1 back to the last card, used to shrink
      it). It draws the session's high-water mark and steps forward (no animation: it competed with demo loads). aria-valuenow keeps
      the true percent. Placement keeps its own bar.
   4. M4: a. the first-run "Played Tolerance before? / Have a progress code?" sheet (ask204, app only) never shows.
      Settings → Account and progress → Restore progress is unchanged.
      b. The flag tip (fbTip) never shows during the first run, while a show-around (coach) or sheet is up, or on a
      question where the Work it out show-around is about to point at the button. A show-around that starts while
      the flag tip is up closes the tip and re-arms it for a later question. The tip says "the flag" (it is grey). */
try{FB.ver="b300"}catch(e){}
try{NEWS.unshift({d:"2026-12-08",t:["Two-step Work it out questions put the right answer in the answer box, and Ans on/off no longer drops in a step's result.","No more pop-up notes when a chip's units are converted; the conversion still happens.","The lesson bar only moves forward."]})}catch(e){}
try{TF48.unshift(
 {b:"b300",k:"ms300",t:"Two-step Work it out gives the right answer",c:"mech-gear-1, the tip diameter question (da = ?): Work it out. Step 1: tap m, the 2.5 mm chip, N, the 32 chip, Solve (d = 80). Step 2: tap m, the 2.5 chip (it pastes 2.5), Solve: da = 85 and the answer box says 85. Ans off then on: still 85.",go:["q","mech-gear-1",2,1]},
 {b:"b300",k:"toast300",t:"No unit-conversion pop-up",c:"elec-power-2, the 20 mΩ cell question: Work it out, tap R, then the 20 mΩ chip: R shows 20 × 10⁻³ with no note floating up. Fill I from the 10 A chip, Solve: P = 2.",go:["q","elec-power-2",3,1]})}catch(e){}

/* ---------- 1. M1: multi-step Work it out ---------- */
function ms300(x){try{if(!x||!x.key||(SS&&SS.kind=="place"))return null;const K=ks277(x);return K&&K.steps&&K.steps.length>1?K:null}catch(e){return null}}
/* a Given chip's paste in mode m: {v, si} */
function chipVal300(n,m){try{const raw=svNum(String(n.v).replace(/[−–]/g,"-"));if(raw===null)return null;
 const u=String(n.u||"").trim(),f=typeof U97=="object"&&U97[u];if(m!="si"||!f||f[1]==1)return {v:String(n.v),si:m=="si"};
 const p=Math.round(Math.log10(f[1])),pow=Math.abs(Math.pow(10,p)-f[1])<=f[1]*1e-9;
 return {v:pow&&!/e/i.test(String(n.v))?String(n.v).replace(/,/g,"")+"e"+p:String(+(raw*f[1]).toPrecision(10)),si:true}}catch(e){return null}}
try{const _td300=trayDraw;trayDraw=function(){const r=_td300.apply(this,arguments);try{const x=trayQ();if(!x)return r;const Q=qNums(x.q);
 [...document.querySelectorAll("#tray .qchip:not(.res)")].forEach((c,i)=>{if(c.dataset.c300||c.dataset.v==null)return;c.dataset.c300=1;const prev=c.onclick,n=Q[i];
  c.onclick=function(ev){try{const k=svIdx97(),sv=CALC.sv,y=trayQ(),K=k>=0&&sv&&n&&String(n.v)===c.dataset.v?ms300(y):null,w=K&&which277(K,sv.f);
    if(w){const m=(K.steps[0].alts[0]||{}).m||w.step.alts[0].m,cv=chipVal300(n,m);
     if(cv){if(cv.si)siSet97().add(cv.v);qIns(cv.v);return}}}catch(e){}
   return prev?prev.call(this,ev):qIns(c.dataset.v)}})}catch(e){}return r}}catch(e){}

/* b. the last step's result into the answer box, in the answer's unit */
CALC.fin300=null;
try{const _ss300=svSolve;svSolve=function(){let ctx=null;try{const sv=CALC.sv,x=trayQ(),K=sv&&ms300(x);
  if(K&&x.t=="fill"&&typeof x.a=="number"){const syms=svSyms(EQX[sv.f]);let e=syms.filter(s=>!String(sv.vals[s]||"").trim());
   if(!e.length&&sv.last277&&sv.last277.f==sv.f)e=[sv.last277.s];const w=e.length==1&&which277(K,sv.f,e[0]);if(w&&w.last)ctx={x}}}catch(e){}
 const f0=CALC.fin300;CALC.fin300=ctx;try{return _ss300.apply(this,arguments)}finally{CALC.fin300=f0}}}catch(e){}
try{const _ac300=ansCarry;ansCarry=function(v){const c=CALC.fin300;if(!c||!c.x)return _ac300.apply(this,arguments);
 let w=v;try{const x=c.x,n=+v,tol=tol277(x),fa=fa277(x);if(isFinite(n)&&fa!=1&&!near239(n,x.a,tol)&&near239(n,x.a*fa,tol))w=String(+(n/fa).toPrecision(6))}catch(e){}
 const a=CALC.svU97,b=CALC.siRun97;CALC.svU97=null;CALC.siRun97=false;try{return _ac300.call(this,w)}finally{CALC.svU97=a;CALC.siRun97=b}}}catch(e){}

/* c. what judge277 kept out of the answer box stays out (Ans off/on) */
function kept300(){const k=CALC.trayK||"";if(!CALC.kept300||CALC.kept300.k!==k)CALC.kept300={k,s:new WeakSet()};return CALC.kept300.s}
try{const _uc300=undoCarry277;undoCarry277=function(p){try{const sv=CALC.sv,t=CALC.tray&&CALC.tray[0];
  if(sv&&p&&t){const n=numOut(String(sv.vals[p.unk]||""));if(n&&String(n.v)===String(t.v))kept300().add(t)}}catch(e){}
 return _uc300.apply(this,arguments)}}catch(e){}
try{const _ct300=carryTog;carryTog=function(){let skip=false,ctx=null;
 try{const t=CALC.tray&&CALC.tray[0];if(st.carry===false&&t){skip=kept300().has(t);if(!skip){const x=trayQ();if(ms300(x)&&x.t=="fill"&&typeof x.a=="number")ctx={x}}}}catch(e){}
 if(skip){const T=CALC.tray;CALC.tray=[];try{_ct300.apply(this,arguments)}finally{CALC.tray=T}try{trayDraw()}catch(e){}return}
 const f0=CALC.fin300;CALC.fin300=ctx||f0;try{return _ct300.apply(this,arguments)}finally{CALC.fin300=f0}}}catch(e){}

/* d. every earlier step's result goes into the step that uses it */
try{const _j300=judge277;judge277=function(p){const r=_j300.apply(this,arguments);try{const sv=CALC.sv;
  if(sv&&sv.next277&&p&&p.x){const K=ks277(p.x),w=which277(K,p.f,p.unk);if(w){const k=qid277(p.x);
   if(!CALC.res300||CALC.res300.k!==k)CALC.res300={k,v:{}};CALC.res300.v[w.n]=sv.next277.val}}}catch(e){}return r}}catch(e){}
try{const _go300=go277;go277=function(){const n=CALC.sv&&CALC.sv.next277;const r=_go300.apply(this,arguments);
 try{const s2=CALC.sv,x=onQ277();if(!n||!s2||s2.f!==n.f||!x)return r;const K=ks277(x),R=CALC.res300,stp=K&&K.steps[n.n];if(!stp||!R||R.k!==qid277(x))return r;
  let add=0;Object.entries(stp.alts[0].asg).forEach(([s,a])=>{if(typeof a!="string"||!/^s\d+$/.test(a))return;const v=R.v[+a.slice(1)];
   if(v!=null&&!String(s2.vals[s]||"").trim()){s2.vals[s]=v;add++}});
  if(!add)return r;
  if(revQ277(x)){const w=which277(K,n.f),C=chips239(x),tol=tol277(x);
   if(w){const syms=svSyms(EQX[n.f]),bad=syms.filter(s=>s!=w.step.unk&&!boxOk277(K,w,s,svNum(s2.vals[s]),C,tol));s2.bad277=bad.length?{syms:bad,t:0}:null;s2.rv277=!!bad.length}}
  svDraw()}catch(e){}return r}}catch(e){}

/* ---------- 2. S1: no unit-conversion toasts ---------- */
const CONV300=/^[−\-]?[\d.,]+(e[+\-]?\d+)? \S+ → [−\-]?[\d.,]+(e[+\-]?\d+)? \S+/i;
try{const _t48300=toast48;toast48=function(s){try{if(CONV300.test(String(s)))return}catch(e){}return _t48300.apply(this,arguments)}}catch(e){}
try{const _t172300=toast172;toast172=function(s){try{if(CONV300.test(String(s)))return null}catch(e){}return _t172300.apply(this,arguments)}}catch(e){}

/* ---------- 3. S6: the lesson bar never goes back ---------- */
try{const _bare300=bare;bare=function(){const r=_bare300.apply(this,arguments);
 try{if(view=="lesson"&&SS&&SS.kind!="place"){const b=document.querySelector(".lesson .lhead .pbar[role=progressbar]"),i=b&&b.querySelector("i"),raw=i&&ppRaw262();
  if(raw!=null&&isFinite(raw)){const t=SS.t0||0;if(!SS.pp300||SS.pp300.t!==t)SS.pp300={t,v:0,w:""};const P=SS.pp300;
   P.v=Math.max(P.v,Math.max(0,Math.min(1,raw)));const w=(ppShow262(P.v)*100).toFixed(1)+"%",prev=P.w;P.w=w;
   /* no glide: a width or transform animation here competed with the next card's demo load and dropped frames (feel.py,
      lesson card advance 3: 83 → 117 ms). b299's bar never animated either (it is re-drawn per screen). It only steps forward. */
   void prev;i.style.transition="none";i.style.width=w}}}catch(e){}
 return r}}catch(e){}

/* ---------- 4. M4 ---------- */
/* a. ask204 lives in a block in v219 (its timer calls that block's copy), so the sheet itself is stopped */
try{const _sh300=sheet;sheet=function(h){try{if(typeof h=="string"&&h.includes("Played Tolerance before?")&&h.includes("If you played on the website"))return}catch(e){}
 return _sh300.apply(this,arguments)}}catch(e){}
try{if(typeof window.ask204=="function")window.ask204=function(){}}catch(e){}
/* b. one show-around at a time */
function coachUp300(){try{return !!(document.querySelector(".co176")||(typeof CO176!="undefined"&&CO176)||$("#coach")||$("#scrim"))}catch(e){return false}}
function calcCoachDue300(){try{const x=SS&&SS.qs&&SS.qs[SS.i];return !!(x&&x.t=="fill"&&typeof x.a=="number"&&$(".lesson .workbtn")&&typeof seen178=="function"&&!seen178("calc")&&!(st.tips&&st.tips.tools)&&st.ob176!="tour")}catch(e){return false}}
try{const _ft300=fbTip;fbTip=function(){try{if(coachUp300()||(st.ob176&&st.ob176!="done")||calcCoachDue300())return}catch(e){}
 const r=_ft300.apply(this,arguments);try{const b=document.querySelector(".fbtip b"),t=b&&b.nextSibling;if(t&&t.nodeType==3)t.textContent=t.textContent.replace("the red flag","the flag")}catch(e){}return r}}catch(e){}
try{const _co300=coach176;coach176=function(){try{const t=document.querySelector(".fbtip");if(t){t.remove();if(st.tips)st.tips.flag=0;save()}}catch(e){}return _co300.apply(this,arguments)}}catch(e){}
