/* ===== v277 (2026-12-07): chip feedback, ordered multi-step questions and hint letters, on for everyone =====
   docs/FLAGS_PLAN.md Track B (B1-B4). v239 built chip feedback (chipfb) and partial-word blanks (partial) behind
   admin-only flags. This layer finishes them and turns both on for everyone, web and app.
   Kill path (either one turns a feature off): cfg/app chipfb:false / partial:false (remote, read by v164's FLAG), or
   the admin "Try new features" rows in Settings → Off (stores "chipfboff" / "partialoff" in tol_f239, this device).
   A. Chip feedback (Seth: "the bad chips light up a little bit red and shake and the good ones don't do anything …
      wrong two times in a row it should turn into a reveal card like the lesson card and when they tap the screen,
      it should reveal those two … questions that take more than one calculation always show the first one and then
      the second one").
      1. A Solve whose result misses the question's answer key turns each box holding a wrong number red with one
         shake (reduced motion: colour only). Right boxes stay still. One haptic (hap171 "bad"). The wrong result
         is kept out of the answer box. Solve again re-solves the same box (no need to clear it first).
      2. Two misses in a row on the same equation turn the solver into a reveal card: the wrong boxes become dashed
         blanks and "Tap to reveal the right numbers"; a tap anywhere on it fills them (blue), clears the unknown, and
         you press Solve yourself. Once revealed, later steps of the same question open as reveal cards too.
         A revealed question counts as a miss under the existing rules: checking it goes through feedback(false)
         (no score, st.miss entry, stats "miss" key, no Flawless), with a note instead of the blocked Continue.
      3. Multi-step questions: MS277 (written and proven by tools/multistep.py) lists the ordered steps of every
         question that needs more than one equation, with which given goes in which box. Their QD30 maps are put in
         step order, so Work it out opens step 1 (also with chip feedback off), and the Equations tab and Poke list
         the steps in order. With chip feedback on: "Step 1 of 2", and a right step result shows a "Step 2" button
         that opens the next equation with that result already in its box. Questions not in MS277 fall back to
         v239's answer-key search (one equation, or two through a shared symbol).
      v239's own hooks stand down (onQ239 returns null); its helpers (key239, chips239, solve239 …) are reused.
   B. Hint letters (Seth: "partial words for the reveal chips … based on how easy the word is to guess and how
      obvious it is in the sentence"). HL277 (tools/hintletters.py, RoBERTa sees what is on screen when the blank
      opens) sets how many first letters each card blank shows: none when the sentence makes the word likely, or
      when it is a real either-or choice (faster vs slower: one letter would decide it), or for short words; 1-3 for
      long, unlikely words. Never more than 40% of the word. Blanks not in the table use v239's length rule.
   C. numm-opt-2 and the variable-order scan: see section 4. */

/* ---------- 0. flags: on for everyone, with the kill path ---------- */
const F277=["chipfb","partial"];
function off277(n){try{return fOn239(n+"off")||(typeof CFG142=="object"&&CFG142&&CFG142[n]===false)}catch(e){return false}}
try{const _fl277=FLAG;FLAG=function(name){if(F277.includes(name))return !off277(name);return _fl277.apply(this,arguments)}}catch(e){}
/* the admin rows (v239) store On as "chipfb"; Off has to be remembered now that the default is On */
try{const _fs277=fSet239;fSet239=function(n,on){const r=_fs277.apply(this,arguments);
 try{if(F277.includes(n)){_fs277(n+"off",!on);document.querySelectorAll(`.f239[data-f="${n}"] button`).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.on=="1"==!!on)))}}catch(e){}return r}}catch(e){}
try{const _set277=settings;settings=function(){const r=_set277.apply(this,arguments);
 try{F277.forEach(n=>{const on=FLAG(n);document.querySelectorAll(`.f239[data-f="${n}"] button`).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.on=="1"==on)))});
  document.querySelectorAll('.f239[data-f="chipfb"]').forEach(g=>{const s=g.parentElement&&g.parentElement.querySelector("small");if(s)s.textContent="Wrong boxes go red, reveal after 2 misses, multi-step questions in order · on for everyone; Off is this device only"});
  document.querySelectorAll('.f239[data-f="partial"]').forEach(g=>{const s=g.parentElement&&g.parentElement.querySelector("small");if(s)s.textContent="Hidden words show their first letters · on for everyone; Off is this device only"})}catch(e){}return r}}catch(e){}

try{const s=document.createElement("style");s.id="css277";s.textContent=`
.sv .eq60 .s60.blk277,.sv .slot.blk277 input{color:transparent!important;background:var(--s3)!important;box-shadow:none!important;border-bottom:2px dashed var(--blue)!important;border-radius:4px}
.sv .eq60 .s60.blk277 *{color:transparent!important}
.sv.rv277{cursor:pointer}
.rvh277{display:block;width:100%;margin:10px 0 2px;padding:12px;border:1.5px dashed var(--blue);border-radius:12px;background:color-mix(in srgb,var(--blue) 8%,transparent);color:var(--blue);font:inherit;font-weight:700;text-align:center;cursor:pointer}
.rvh277 small{display:block;font-weight:500;color:var(--mu);margin-top:2px}
.foot .rvn277{display:block;margin-top:4px;font-size:14px;color:var(--mu)}`;document.head.appendChild(s)}catch(e){}

/* ---------- 1. answer key: ordered steps ---------- */
/* a relation two heat-transfer questions need as their last step (v263's eqPut263 registers it in EQB, EQX and the index) */
try{eqPut263("heat",["Temperature from a rise","Ts = Ta + dT","Ts surface or source temperature, Ta air or ambient temperature, dT temperature rise across the path (K)"])}catch(e){}
/* MS277 START */
const MS277={
 "mech-gear-1#2":["1w9vqrg","raw",[["d = m · N","d",{"m":0,"N":1}],["da = d + 2·m","da",{"d":"s0","m":0}]]],
 "mech-gear-4#3":["cvovlf","raw",[["i = 1 + Zr / Zs","i",{"Zr":1,"Zs":0}],["nout = nin / i","nout",{"i":"s0","nin":2}]]],
 "mech-beams-2#1":["1t426wb","raw",[["Mmax = PL","Mmax",{"P":1,"L":0}],["σ = M·y/I","σ",{"M":"s0","y":4,"I":3}]]],
 "mech-machine-2#1":["yj6oz3","si",[["r = d / 2","r",{"d":0}],["τ = T·ρ/J","τ",{"ρ":"s0","T":1,"J":3}]]],
 "mech-shear-1#0":["puap2s","si",[["A = π·d^2/4","A",{"d":0}],["τ = V / A","τ",{"A":"s0","V":1}]]],
 "mech-shear-1#1":["12uqe3d","si",[["A = π·d^2/4","A",{"d":1}],["τ = F/(2·A)","τ",{"A":"s0","F":0}]]],
 "mech-shear-2#0":["1tnlugc","si",[["A = b · h","A",{"b":0,"h":1}],["τm = 3·V/(2·A)","τm",{"A":"s0","V":2}]]],
 "mech-shear-2#2":["s3v6l9","si",[["A = π·d^2/4","A",{"d":0}],["τm = 4·V/(3·A)","τm",{"A":"s0","V":1}]]],
 "mech-thermodynamics-3#1":["1fhxqrd","si",[["ws = h1 − h2 + (V1² − V2²)/2","ws",{"h1":0,"h2":"k0","V1":1,"V2":2}],["Ps = ṁ · ws","Ps",{"ws":"s0","mdot":3}]]],
 "mech-thermodynamics-4#0":["1twvct2","raw",[["ηmax = 1 − Tc/Th","ηmax",{"Tc":1,"Th":0}],["W = ηmax·Qh","W",{"ηmax":"s0","Qh":2}]]],
 "mech-heat-transfer-2#0":["19ytkw5","raw",[["Rtotal = R1 + R2 + R3","Rtotal",{"R3":"k0","R1":0,"R2":1}],["Q̇ = ΔT / R","Qdot",{"R":"s0","ΔT":2}]]],
 "mech-heat-transfer-2#1":["kumykr","raw",[["Rconv = 1 / (hA)","Rconv",{"h":3,"A":2}],["Q̇ = ΔT / R","ΔT",{"R":"s0","Qdot":0}],["Ts = Ta + dT","Ts",{"dT":"s1","Ta":1}]]],
 "mech-heat-transfer-3#0":["1rtvsu9","raw",[["τ = mc / (hA)","τ",{"m":0,"c":1,"h":2,"A":3}],["θ = θ0·exp(−t/τ)","t",{"θ":"k0.1","θ0":"k1","τ":"s0"}]]],
 "mech-heat-transfer-4#0":["1j774mn","raw",[["Req = 1/(1/R1 + 1/R2)","Req",{"R1":2,"R2":2}],["Rtotal = R1 + R2 + R3","Rtotal",{"R1":1,"R2":"s0","R3":"k0"}],["Q̇ = ΔT / R","ΔT",{"Qdot":0,"R":"s1"}],["Ts = Ta + dT","Ts",{"dT":"s2","Ta":3}]]],
 "mech-vibration-resonance-4#2":["14nza4d","raw",[["fn = √(k/m)/(2π)","fn",{"k":0,"m":1}],["Nc = 60fn","Nc",{"fn":"s0"}]]],
 "mech-vibration-resonance-5#2":["o7vxu","raw",[["U = m·e","U",{"m":0,"e":1}],["mc = U/rc","mc",{"U":"s0","rc":2}]]],
 "mech-vibration-resonance-5#3":["8mdoqo","raw",[["ω = 2πn / 60","ω",{"n":1}],["Fu = U·ω²","Fu",{"ω":"s0","U":0}]]],
 "gdt-form-4#1":["qh079y","si",[["ω = 2πn / 60","ω",{"n":2}],["U = m·e","U",{"m":0,"e":1}],["Fu = U·ω²","Fu",{"U":"s1","ω":"s0"}]]],
 "aero-aerodynamics-2#0":["1r979lc","raw",[["q = ½ρV²","q",{"ρ":1,"V":0}],["L = qS·CL","L",{"q":"s0","S":2,"CL":3}]]],
 "aero-aerodynamics-2#1":["8tp6wl","raw",[["q = ½ρV²","q",{"ρ":2,"V":1}],["L = qS·CL","CL",{"q":"s0","L":0,"S":3}]]],
 "aero-aerodynamics-4#0":["2rkkpk","raw",[["CL = √(CD0 / k)","CL",{"CD0":3,"k":4}],["L = qS·CL","q",{"CL":"s0","L":0,"S":1}],["q = ½ρV²","V",{"q":"s1","ρ":2}]]],
 "aero-stability-control-4#0":["7j7uex","raw",[["q = ½ρV²","q",{"ρ":0,"V":1}],["M = qt·St·CLt·lt","CLt",{"qt":"s0","M":4,"St":2,"lt":3}]]],
 "aero-stability-control-4#1":["1qnnt7k","raw",[["Lw = W + Ft","Lw",{"W":0,"Ft":1}],["L = qS·CL","CL",{"L":"s0","q":2,"S":3}]]],
 "elec-sensors-2#0":["ar8bs6","raw",[["s = (V2 − V1) / (x2 − x1)","s",{"V2":2,"V1":0,"x2":3,"x1":1}],["x = (V − b) / s","x",{"V":4,"b":0,"s":"s0"}]]],
 "elec-motors-drives-2#0":["yuul1","raw",[["τ = kt·I","I",{"τ":4,"kt":2}],["V = R·I + ke·ω","ω",{"I":"s0","V":0,"R":1,"ke":3}]]],
 "elec-motors-drives-2#1":["1s5mg2a","raw",[["τ = kt·I","I",{"τ":3,"kt":1}],["V = R·I + ke·ω","V",{"I":"s0","R":0,"ke":2,"ω":4}]]],
 "elec-motors-drives-3#0":["tycngg","raw",[["τ = kt·I","τ",{"kt":0,"I":1}],["Dw = (τm − τl)·t/J","t",{"τm":"s0","Dw":3,"τl":0,"J":2}]]],
 "elec-motors-drives-4#0":["1fg8jaj","raw",[["V = R·I + ke·ω","I",{"V":0,"R":1,"ke":2,"ω":3}],["P = V·I","P",{"I":"s0","V":0}]]],
 "elec-mcu-2#1":["1mlm3kn","raw",[["T = 1 / f","T",{"f":0}],["ton = D·T","ton",{"D":"k0.4","T":"s0"}]]],
 "ctrl-exam-2#1":["1weksb5","raw",[["ζ = Kd/(2·√(J·Kp))","ζ",{"Kd":2,"J":0,"Kp":1}],["OS = 100·exp(−π·ζ/√(1 − ζ²))","OS",{"ζ":"s0"}]]],
 "ctrl-exam-2#2":["qss8ls","raw",[["ωn = √(Kp/J)","ωn",{"Kp":1,"J":0}],["ζ = Kd/(2·√(J·Kp))","ζ",{"Kd":2,"J":0,"Kp":1}],["ts = 4/(ζ·ωn)","ts",{"ζ":"s1","ωn":"s0"}]]],
 "ctrl-exam-4#2":["1vd67d3","raw",[["ζ = a/√(a² + b²)","ζ",{"a":"k4","b":"k2"}],["OS = 100·exp(−π·ζ/√(1 − ζ²))","OS",{"ζ":"s0"}]]],
 "ml-learning-2#1":["1ncmk8r","raw",[["g = 2·(w − t)","g",{"w":1,"t":0}],["wn = w − η·g","wn",{"g":"s0","w":1,"η":2}]]],
 "gdt-datums-3#0":["1f6cq7v","raw",[["bonus = actual − MMC","bonus",{"actual":3,"MMC":0}],["tp = t0 + b","tp",{"t0":2,"b":"s0"}]]],
 "cam-feeds-speeds-2#0":["1fk9oz8","raw",[["vf = n·z·fz","vf",{"n":1,"z":0,"fz":2}],["tm = 60·L/vf","tm",{"vf":"s0","L":3}]]],
 "cam-feeds-speeds-2#1":["1j8yrcn","raw",[["fz = vf / (n·z)","fz",{"z":"k2","vf":1,"n":0}],["vf = n·z·fz","vf",{"n":2,"z":"k4","fz":"s0"}]]],
 "cam-feeds-speeds-3#2":["1y4tom3","raw",[["vf = n·z·fz","vf",{"z":"k6","n":0,"fz":1}],["pct = 100·fa/ft","pct",{"fa":2,"ft":"s0"}]]],
 "p1-2d-3#1":["6eafni","raw",[["t = √(2·h/g)","t",{"g":"k9.8","h":0}],["x = vx·t","x",{"t":"s0","vx":1}]]],
 "p1-rot-3#5":["1o5wfb3","raw",[["I = m·r²","I",{"m":0,"r":1}],["KE = ½·I·ω²","KE",{"I":"s0","ω":2}]]],
 "p1-td-4#2":["kl28i6","si",[["Q = m·L","Q",{"m":0,"L":2}],["dS = Q/T","dS",{"Q":"s0","T":1}]]],
 "st-fr-3#4":["iwwdfa","raw",[["φ = atan(μ)","φ",{"μ":2}],["P = W·(tan(α + φ) + μ)","P",{"φ":"s0","W":0,"α":1,"μ":2}]]],
 "st-fr-3#9":["12kh4yf","raw",[["φ = atan(μ)","φ",{"μ":2}],["P = W·(tan(α + φ) + μ)","P",{"φ":"s0","W":0,"α":1,"μ":2}]]],
 "mo-ax-1#0":["mmrtv4","si",[["A = π · d^2 / 4","A",{"d":0}],["σ = P/A","σ",{"A":"s0","P":1}]]],
 "mo-to-1#1":["16r0gyw","si",[["J = π·d^4/32","J",{"d":0}],["τ = T·ρ/J","τ",{"J":"s0","T":1,"ρ":2}]]],
 "mo-to-2#0":["1ertjze","si",[["J = π·d^4/32","J",{"d":2}],["φ = 180 · T · L / (π · G · J)","φ",{"T":3,"L":0,"J":"s0","G":1}]]],
 "mo-to-3#2":["1j0u9d7","si",[["T = 60 · P / (2 · π · n)","T",{"P":0,"n":1}],["τ = 16·T/(π·d^3)","d",{"T":"s0","τ":2}]]],
 "mo-de-3#1":["1c40q84","si",[["δa = L / k","δa",{"L":0,"k":2}],["u = δ / δa","u",{"δ":1,"δa":"s0"}]]],
 "basics-force-4#3":["1qez50p","raw",[["E = m · g · h","E",{"m":0,"g":3,"h":1}],["P = E / t","P",{"E":"s0","t":2}]]]};
/* MS277 END */
function fa277(x){return (typeof U97=="object"&&U97[String(x.unit||"").trim()]||[0,1])[1]}
function tol277(x){return Math.max(+x.tol||.01,.003)}
function ms277(x){const r=x&&x.key&&MS277[x.key];if(!r||r[0]!==QH30(x.q))return null;return r}
/* one box's value for asg entry a: chip index, "sN" (step N's result) or "kV" (a constant) */
function av277(a,C,vals,m){if(typeof a=="number"){const c=C[a];return c?c[m]:null}
 if(typeof a=="string"&&/^s\d+$/.test(a)){const v=vals&&vals[+a.slice(1)];return v==null?null:v}
 if(typeof a=="string"&&/^k/.test(a)){const v=+a.slice(1);return isFinite(v)?v:null}return null}
function chain277(spec,C,m){const vals=[];for(const [f,unk,asg] of spec){const q=EQX[f];if(!q)return null;const sc={};
  for(const s of svSyms(q)){if(s==unk)continue;const v=av277(asg[s],C,vals,m);if(v==null||!isFinite(v))return null;sc[svKey(q,s)]=v}
  const v=solve239(q,unk,sc);if(v===null||!isFinite(v))return null;vals.push(v)}return vals}
/* {ms, steps:[{f,unk,alts:[{asg,m}]}], vals:{raw,si}} or null. Cached per question text. */
const KS277={};
/* a question given in degrees is keyed in DEG, whatever the calculator is set to right now (v263 opens its trig
   equation in DEG); the key is worked out once and cached, so it must not depend on that moment's setting */
function ks277(x){const d0=CALC.deg;try{if(x&&x.key&&!(x.key+"|"+QH30(x.q) in KS277))CALC.deg=/°/.test(String(x.q||"")+" "+String(x.unit||""));return ks277a(x)}finally{CALC.deg=d0}}
function ks277a(x){if(!x||!x.key||x.t!="fill"||typeof x.a!="number")return null;const ck=x.key+"|"+QH30(x.q);if(ck in KS277)return KS277[ck];let out=null;
 try{const C=chips239(x),fa=fa277(x),tol=tol277(x),r=ms277(x);
  if(r&&r[2].every(s=>EQX[s[0]])){const m=r[1],spec=r[2],vals={raw:chain277(spec,C,"raw"),si:chain277(spec,C,"si")},mine=vals[m];
   if(mine&&near239(mine[mine.length-1],m=="si"?x.a*fa:x.a,tol))out={ms:1,steps:spec.map(([f,unk,asg])=>({f,unk,alts:[{asg,m}]})),vals}}
  if(!out){const k=key239(x);
   if(k&&k.one&&k.one.length){const g={};k.one.forEach(o=>{const id=o.f+"|"+o.unk;(g[id]=g[id]||{f:o.f,unk:o.unk,alts:[]}).alts.push({asg:o.asg,m:o.m})});
    out={ms:0,one:Object.values(g),steps:[Object.values(g)[0]],vals:null}}
   else if(k&&k.two){const [a,b]=k.two,asgB={...b.asg,[b.mid]:"s0"},sp=[[a.f,a.unk,a.asg],[b.f,b.unk,asgB]];
    out={ms:0,steps:[{f:a.f,unk:a.unk,alts:[{asg:a.asg,m:a.m}]},{f:b.f,unk:b.unk,alts:[{asg:asgB,m:b.m}]}],vals:{raw:chain277(sp,C,"raw"),si:chain277(sp,C,"si")}}}
   if(k&&k.part)return out}}   /* time-boxed search: don't cache a partial answer */
 catch(e){}
 return KS277[ck]=out}
/* which step equation f (solved for unk) is: {n, last, step} */
function which277(K,f,unk){if(!K)return null;const n=K.steps.findIndex(s=>s.f==f&&(!unk||s.unk==unk));
 if(n>=0)return {n,last:n==K.steps.length-1,step:K.steps[n]};
 if(K.one){const g=K.one.find(s=>s.f==f&&(!unk||s.unk==unk));if(g)return {n:0,last:true,step:g}}return null}
function targets277(x,K,w){if(w.last)return [x.a,x.a*fa277(x)];const v=K.vals||{};return [v.raw&&v.raw[w.n],v.si&&v.si[w.n]].filter(t=>t!=null&&isFinite(t))}

/* ---------- 2. chip feedback in the solver ---------- */
try{onQ239=function(){return null}}catch(e){}
function onQ277(){try{if(!FLAG("chipfb"))return null;const x=trayQ();return x&&x.t=="fill"&&typeof x.a=="number"&&x.key&&SS&&SS.kind!="place"?x:null}catch(e){return null}}
function qid277(x){return x.key+"|"+SS.i+"|"+(SS.t0||0)}   /* t0 survives a resume (st.resume), so a marker never leaks into a later session */
function miss277(x,f){const k=qid277(x)+"|"+f;if(!CALC.m277||CALC.m277.k!=k)CALC.m277={k,n:0};return CALC.m277}
/* revealed: kept on SS and in localStorage, so closing the app and resuming doesn't drop it */
function revQ277(x){try{return !!(SS&&x&&(SS.rv277===qid277(x)||localStorage.getItem("tol_rv277")===qid277(x)))}catch(e){return !!(SS&&x&&SS.rv277===qid277(x))}}
function revSet277(x){SS.rv277=qid277(x);try{localStorage.setItem("tol_rv277",qid277(x))}catch(e){}}
/* the values a box may hold for step w: every alt's value, in either mode */
function okVals277(K,w,s,C){const out=[];w.step.alts.forEach(al=>{const a=al.asg[s];if(a==null)return;
 ["raw","si"].forEach(m=>{const v=av277(a,C,K.vals&&K.vals[m],m);if(v!=null&&isFinite(v))out.push({v,step:typeof a=="string"&&a[0]=="s"})})});return out}
function boxOk277(K,w,s,v,C,tol){if(v===null)return false;return okVals277(K,w,s,C).some(o=>near239(v,o.v,o.step?tol:1e-6))}
/* Solve: remember what was asked, keep a wrong result out of the answer box, then judge */
try{const _ss277=svSolve;svSolve=function(){let pre=null;const sv0=CALC.sv;
 try{const x=onQ277();if(sv0&&x){const q=EQX[sv0.f],syms=svSyms(q);let e=syms.filter(s=>!String(sv0.vals[s]||"").trim());
   /* Solve again: the box the solver filled last time is solved again (it still holds the solver's own result) */
   if(!e.length&&sv0.last277&&sv0.last277.f==sv0.f&&String(sv0.vals[sv0.last277.s]||"")===sv0.last277.v){sv0.vals[sv0.last277.s]="";e=[sv0.last277.s]}
   if(e.length==1){const a=$("#ans");pre={x,f:sv0.f,unk:e[0],syms,vals:{...sv0.vals},ans:a?a.value:null}}}}catch(e){}
 const r=_ss277.apply(this,arguments);
 try{if(pre)judge277(pre)}catch(e){}return r}}catch(e){}
function judge277(p){const sv=CALC.sv;if(!sv||sv.f!=p.f)return;const res=svNum(sv.vals[p.unk]);if(res===null)return;
 sv.last277={f:p.f,s:p.unk,v:String(sv.vals[p.unk])};
 const K=ks277(p.x),w=which277(K,p.f,p.unk);if(!w)return;const tol=tol277(p.x),M=miss277(p.x,p.f),C=chips239(p.x);
 sv.bad277=null;sv.note277="";sv.fix277=null;sv.next277=null;
 const T=targets277(p.x,K,w);
 if(T.some(t=>near239(res,t,tol))){M.n=0;sv.rv277=false;
  if(!w.last){const nx=K.steps[w.n+1];sv.next277={n:w.n+1,f:nx.f,link:Object.entries(nx.alts[0].asg).filter(([s,a])=>a==="s"+w.n).map(([s])=>s),val:String(sv.vals[p.unk])};
   /* a step result is not the answer: undo the carry into the answer box */
   undoCarry277(p)}
  svDraw();return}
 undoCarry277(p);
 const bad=p.syms.filter(s=>s!=p.unk&&!boxOk277(K,w,s,svNum(p.vals[s]),C,tol));
 M.n++;sv.bad277={syms:bad,t:Date.now()};sv.rv277=M.n>=2||revQ277(p.x);
 if(!bad.length)sv.note277="Those are the question's numbers. Check their units: written values and SI values don't mix.";
 try{hap171("bad")}catch(e){}
 svDraw()}
function undoCarry277(p){try{const a=$("#ans");if(a&&p.ans!=null&&a.value!==p.ans){a.value=p.ans;if(typeof canCheck=="function")canCheck();if(typeof trayDraw=="function")trayDraw()}}catch(e){}}
/* editing a box clears its red mark and the "Solve again" memory for it */
try{const _svs277=svSet;svSet=function(s){try{const sv=CALC.sv;if(sv){if(sv.bad277&&sv.bad277.syms.includes(s)){sv.bad277.syms=sv.bad277.syms.filter(z=>z!=s);sv.bad277.t=0}
  if(sv.fix277)sv.fix277.syms=sv.fix277.syms.filter(z=>z!=s)}}catch(e){}return _svs277.apply(this,arguments)}}catch(e){}
/* the tap on the reveal card */
function rev277(){try{const sv=CALC.sv,x=onQ277();if(!sv||!x)return;const K=ks277(x),q=EQX[sv.f],syms=svSyms(q);
 let w=null,unk=null;const e=syms.filter(s=>!String(sv.vals[s]||"").trim());
 if(e.length==1)w=which277(K,sv.f,e[0]);if(!w&&sv.last277&&sv.last277.f==sv.f)w=which277(K,sv.f,sv.last277.s);if(!w)w=which277(K,sv.f);if(!w)return;unk=w.step.unk;
 const C=chips239(x),tol=tol277(x);
 /* the alt that agrees with most boxes already filled, in its own mode */
 const agree=al=>syms.filter(s=>s!=unk&&al.asg[s]!=null&&boxOk277(K,{step:{alts:[al]}},s,svNum(sv.vals[s]),C,tol)).length;
 const al=w.step.alts.slice().sort((a,b)=>agree(b)-agree(a))[0],fixed=[];
 syms.forEach(s=>{if(s==unk||al.asg[s]==null)return;if(boxOk277(K,{step:{alts:[al]}},s,svNum(sv.vals[s]),C,tol))return;
  const v=av277(al.asg[s],C,K.vals&&K.vals[al.m],al.m);if(v!=null&&isFinite(v)){sv.vals[s]=String(+(+v).toPrecision(6));fixed.push(s)}});
 sv.vals[unk]="";sv.last277=null;sv.msg="Now press Solve.";sv.bad277=null;sv.rv277=false;sv.note277="";sv.fix277={syms:fixed};
 CALC.m277&&(CALC.m277.n=0);revSet277(x);SS.poked=true;
 svDraw()}catch(e){}}
function go277(){try{const sv=CALC.sv,n=sv&&sv.next277;if(!n||!EQX[n.f])return;svOpen(n.f);const s2=CALC.sv;if(!s2)return;
 n.link.forEach(s=>{s2.vals[s]=n.val});s2.msg="";const x=onQ277();
 /* a revealed question walks through: the next step opens as a reveal card */
 if(x&&revQ277(x)){const K=ks277(x),w=which277(K,n.f),C=chips239(x),tol=tol277(x);
  if(w){const syms=svSyms(EQX[n.f]),bad=syms.filter(s=>s!=w.step.unk&&!boxOk277(K,w,s,svNum(s2.vals[s]),C,tol));if(bad.length){s2.bad277={syms:bad,t:0};s2.rv277=true}}}
 svDraw()}catch(e){}}
try{const _svd277=svDraw;svDraw=function(){const r=_svd277.apply(this,arguments);try{const sv=CALC.sv,box=$(".sv"),x=onQ277();if(!sv||!box||!x)return r;
  const K=ks277(x);if(!K)return r;const syms=svSyms(EQX[sv.f]);
  const mark=(s,c)=>{const i=syms.indexOf(s);if(i<0)return;box.querySelectorAll(`.s60-${i}`).forEach(el=>el.classList.add(c));
   const inp=box.querySelector("#sv"+i),lb=inp&&inp.closest(".slot");if(lb)lb.classList.add(c)};
  const w=which277(K,sv.f),h=box.querySelector(".svh b");
  if(w&&K.steps.length>1&&h&&!h.querySelector(".stp239"))h.insertAdjacentHTML("beforeend",`<span class="stp239">Step ${w.n+1} of ${K.steps.length}</span>`);
  if(sv.bad277){const rv=!!sv.rv277,shake=!rv&&Date.now()-sv.bad277.t<600&&!(typeof reduced=="function"&&reduced());
   sv.bad277.syms.forEach(s=>{mark(s,rv?"blk277":"bad239");if(shake)mark(s,"shk239")})}
  if(sv.fix277)sv.fix277.syms.forEach(s=>mark(s,"fix239"));
  /* Solve again: the Solve button stays live when the only full box is the solver's own last result */
  const bt=box.querySelector(".solve63")||box.querySelector(".svg2 .btn");
  if(bt&&bt.disabled&&sv.last277&&sv.last277.f==sv.f&&String(sv.vals[sv.last277.s]||"")===sv.last277.v&&syms.every(s=>String(sv.vals[s]||"").trim()))bt.disabled=false;
  const after=box.querySelector(".eqw63")||box.querySelector(".svg2")||box.lastElementChild;let add="";
  if(sv.note277)add+=`<span class="note239" role="status">${esc(sv.note277)}</span>`;
  if(sv.rv277)add+=`<button type="button" class="rvh277" onclick="rev277()">Tap to reveal the right numbers<small>The boxes that were wrong fill in. A revealed question counts as a miss.</small></button>`;
  if(sv.next277&&EQX[sv.next277.f])add+=`<button type="button" class="btn nx239" onclick="go277()">Step ${sv.next277.n+1}: ${esc(EQX[sv.next277.f].n||sv.next277.f)} →</button>`;
  if(add&&after)after.insertAdjacentHTML("afterend",add);
  if(sv.rv277){box.classList.add("rv277");box.addEventListener("click",ev=>{const t=ev.target;if(t&&t.closest&&t.closest(".svbtns"))return;ev.preventDefault();ev.stopPropagation();rev277()},true)}
 }catch(e){}return r}}catch(e){}
/* Work it out opens step 1 of a multi-step question */
try{const _tools277=tools;tools=function(tab){const r=_tools277.apply(this,arguments);try{
 if(tab&&tab!="calc")return r;if(view!="lesson"||!SS||!SS.qs||SS.kind=="place")return r;const x=SS.qs[SS.i];if(!x||x.t!="fill")return r;
 const K=ms277(x)?ks277(x):(FLAG("chipfb")?ks277(x):null);if(!K||K.steps.length<2)return r;
 const a=K.steps[0],sv=CALC.sv;if(sv&&K.steps.some(s=>s.f==sv.f))return r;if(sv&&Object.values(sv.vals||{}).some(v=>String(v||"").trim()))return r;
 const g=SS.i+"|"+x.key+"|277";if(CALC.a277===g)return r;CALC.a277=g;svOpen(a.f)}catch(e){}return r}}catch(e){}
/* a revealed question counts as a miss: the check goes through the existing wrong-answer path */
try{const _fb277=feedback;feedback=function(good,ex,c){let rv=false;
 try{const x=SS&&SS.qs&&SS.qs[SS.i];rv=!!(good&&x&&SS.kind!="place"&&revQ277(x))}catch(e){}
 try{const x=SS&&SS.qs&&SS.qs[SS.i];if(x&&localStorage.getItem("tol_rv277")===qid277(x))localStorage.removeItem("tol_rv277")}catch(e){}
 if(!rv)return _fb277.apply(this,arguments);
 const r=_fb277.call(this,false,ex,c);
 /* the typed value is right but was revealed: no green box under a "miss" verdict */
 try{const a=$("#ans");if(a)a.classList.remove("right")}catch(e){}
 try{const f=$("#foot"),t=f&&f.querySelector(".fbt"),g=$("#go");
  const tn=t&&[...t.childNodes].find(n=>n.nodeType==3&&n.textContent.trim());if(tn)tn.textContent="Revealed, so it counts as a miss";
  if(t&&!f.querySelector(".rvn277"))t.insertAdjacentHTML("afterend",`<span class="rvn277">The calculator revealed the values, so this one counts as a miss and comes back in review.</span>`);
  /* the explanation was walked through on the reveal card: Continue isn't held */
  if(g){g.classList.remove("hold");g.style.removeProperty("--hold");g.onclick=null;g.setAttribute("onclick","nextQ()");g.textContent=SS.i+1<SS.qs.length?"Continue":"Finish"}}catch(e){}
 return r}}catch(e){}

/* ---------- 3. multi-step maps in step order (Work it out, Equations, Poke) ---------- */
function ms277Order(){try{Object.entries(MS277).forEach(([k,v])=>{const fs=[...new Set(v[2].map(s=>s[0]))];if(!fs.every(f=>EQX[f]))return;
  const o=QD30[k],rest=o&&o[0]===v[0]?(o[1]||[]).filter(f=>!fs.includes(f)):[];QD30[k]=[v[0],fs.concat(rest)]})}catch(e){}}
/* exact maps for a few unmapped formula questions, each proven by tools/eqcover.py (the givens through the equation
   reproduce the answer); keyed to the question's text hash like v263's QD263. ml-learning-4#2 (accuracy) loses its
   v263 map: Acc and Pr can't give it from the givens (it needs TN = 1000 − 10 − 12 first), so it fails its own proof. */
const QD277={"vocab1#2":["1gsbct7",["T = F · r"]],"p1-th-2#0":["1576cw1",["p = n·R·T/V"]],"translated-jobs#5":["qbwwq2",["pct = 100 · part / whole"]],"daq-chain#5":["15bb4qb",["Nb = fs·t"]]};
try{if(typeof QD263=="object")delete QD263["ml-learning-4#2"]}catch(e){}
function qd277(){try{const o=QD30["ml-learning-4#2"];if(o&&o[0]==="bkgldo")delete QD30["ml-learning-4#2"];
 Object.entries(QD277).forEach(([k,v])=>{const c=QD30[k];if(c&&c[0]===v[0]&&(c[1]||[]).some(f=>EQX[f]))return;if(v[1].every(f=>EQX[f]))QD30[k]=[v[0],v[1].slice()]})}catch(e){}}
qd277();ms277Order();
try{const _b277=build;build=function(){const r=_b277.apply(this,arguments);qd277();ms277Order();return r}}catch(e){}

/* ---------- 3b. Work it out on number-choice questions ---------- */
/* v264 shows it only on typed-number questions. A choice question whose options are all numbers and whose prompt has
   2+ givens is a calculation too (elec2#0, mat-basics-1#3 …): same button, same sheet. Nothing is carried into an
   answer box there (ansCarry only fills typed answers) and chip feedback stays on typed questions. */
function numMc277(x){try{if(!x||!(x.t=="mc"||x.t=="say")||!x.ans||!Array.isArray(x.wrong))return false;
 const o=[x.ans,...x.wrong].map(s=>String(s).trim());if(!o.every(s=>/^[−\-+]?\d[\d,]*(\.\d+)?(\s*(×\s*10\S*|e[−\-]?\d+))?(\s*[^\d\s][^\s]{0,8})?$/.test(s))||o.some(s=>/^\d+\s*×\s*\d+$/.test(s)))return false;   /* "3×3" is a matrix size, not a number */
 return qNums(x.q).length>=2}catch(e){return false}}
try{const _sq277=showQ;showQ=function(){const r=_sq277.apply(this,arguments);try{
 const x=SS&&SS.qs&&SS.qs[SS.i],pr=$(".lesson .prompt");if(!x||!pr||SS.kind=="place"||$(".lesson .workbtn")||!numMc277(x))return r;
 const ns=qNums(x.q).slice(0,4),nb=$(".lesson .nb264"),at=$("#poke")||pr;if(nb)nb.remove();
 at.insertAdjacentHTML("afterend",`<button class="workbtn" onclick="tools('calc')">${IC.calc}<span>Work it out</span><small>${ns.map(n=>esc(n.v)+(n.u?" "+esc(n.u):"")).join("<i class=wsep></i>")}</small></button>`)}catch(e){}return r}}catch(e){}

/* ---------- B. hint letters in card blanks ---------- */
/* HL277 START */
const HL277={
 "mech-gear-1":"teeth:1,twice as:1,bigger:0,deeper:0,steady:1",
 "mech-gear-2":"slower:0,minus:1,same way:0",
 "mech-gear-3":"quieter:0,cancel:1",
 "mech-gear-4":"slow-down:2,quieter:0,hold:0,small:0",
 "mech1":"domed:1",
 "mech2":"smaller:0",
 "mech3":"little:1,lowers:1",
 "elec-power-1":"falls:0,more:0",
 "elec-power-2":"sooner:0,less:0",
 "elec-power-3":"amp-hours:2,the same:0,weakest:2",
 "elec-power-4":"wasting:2,below:0,faster:0,quieter:0",
 "elec1":"one way:0",
 "elec2":"default:2",
 "elec4":"much higher:0",
 "aero1":"cancel:1,faster:0",
 "aero2":"exponentially:0",
 "cs1":"stays flat:1",
 "cs2":"doubles:0,wraps around:1",
 "vocab1":"perpendicular:3",
 "vocab2":"at an angle:0",
 "vocab3":"relative to:2",
 "vocab4":"one way:0,smallest:0",
 "design-proc-1":"cheap:1,more:0",
 "design-proc-2":"before:1,never:0",
 "design-proc-3":"deepest:2,evidence:2,largest:0",
 "design-proc-4":"need:0,requirement:3,fail:0,before:0",
 "design1":"reduce:0",
 "design2":"larger:0",
 "design3":"along:0",
 "design4":"repeated:2",
 "mech4":"less:0,cubically:0,one quarter:0",
 "mech-beams-2":"more:0,cubic:1,the same:0,farther:0,separately:3",
 "aero-aerodynamics-1":"speeds up:1",
 "aero-aerodynamics-3":"rises:0",
 "aero-aerodynamics-4":"with the square of:0,grows:0",
 "cs-data-structures-1":"one node at a time:0",
 "cs-data-structures-2":"back:0,wraps:1",
 "cs-data-structures-3":"the same:0,constant:0",
 "cs-data-structures-4":"short:1,shifting:2",
 "mech-thermodynamics-1":"can:0",
 "mech-thermodynamics-2":"subtract:1,doubles:0",
 "mech-thermodynamics-3":"includes:2",
 "mech-thermodynamics-4":"difference:0,below:0",
 "elec-sensors-1":"same:0",
 "elec-sensors-3":"partly cancel:1,halves:0",
 "elec-sensors-4":"the same:0,more than twice:0,faster:0",
 "mech-heat-transfer-1":"halves:0",
 "mech-heat-transfer-2":"less:0,add:0",
 "mech-heat-transfer-3":"small:0",
 "mech-heat-transfer-4":"add:0,adds to:0",
 "cs-networking-1":"between networks:2,adds:0",
 "cs-networking-3":"wait:0,slowest:2",
 "cs-networking-4":"no longer:0,again:0",
 "mfg-injection-molding-1":"high volume:0,shrinks:2",
 "mfg-injection-molding-2":"square:1,late:0",
 "mfg-injection-molding-3":"apart:0,cancels:0",
 "mfg-injection-molding-4":"different:1,weaker:0",
 "gdt-read-1":"opposite:0,before:0",
 "gdt-read-2":"enlarges:2,solid:0,bigger:0",
 "gdt-read-3":"acceptable:3,without:2,old:0",
 "gdt-read-4":"below:0,rougher:0",
 "gdt-datums-1":"both be right:0,completely:3",
 "gdt-datums-2":"no tolerance:0,half:0,rejected:2,round:1",
 "gdt-datums-3":"smallest:2,farther:0",
 "gdt-datums-4":"short:1",
 "code-python-1":"keeps:1,the same:0",
 "code-python-2":"once for each:0,stops before:1",
 "code-python-3":"shares:1,shared:1",
 "code-python-4":"within:0,by position:0,from the right:0",
 "cam-feeds-1":"relative to:1",
 "cam-feeds-2":"too thin:0",
 "cam-feeds-3":"per second:0",
 "cam-feeds-4":"as a fraction of:0,narrower:0,divide by:1",
 "ml-learning-1":"average:1",
 "ml-learning-2":"downhill:2,smaller:0",
 "ml-learning-3":"low:0,lowest:0,more flexible:0",
 "ml-learning-4":"among flagged parts:1",
 "ctrl-feedback-1":"slow down:0,oscillate:2",
 "ctrl-feedback-2":"fastest:0,same factor:0",
 "ctrl-feedback-3":"more push:0,nonzero:2",
 "ctrl-feedback-4":"less:0,slow:0",
 "cad-modeling-1":"can shift:0",
 "cad-modeling-2":"after:1",
 "cad-modeling-3":"free:0",
 "cad-modeling-4":"fewer:0,together:2,on the model:0",
 "mfg-additive-1":"more:0",
 "mfg-additive-2":"steeper:0,sag:0",
 "mfg-additive-3":"drops:0,along:1",
 "mfg-additive-4":"warp:0",
 "math-found-1":"cancel:1",
 "math-found-2":"the same:0,can't:0,dimensionless:3",
 "math-found-4":"perpendicular:3,nothing:2",
 "code-matlab-1":"at or below:0,starts at:1,fewer:0",
 "code-matlab-2":"position by position:2,different:2",
 "code-matlab-3":"all at once:0,before:1,running:2",
 "code-matlab-4":"for each coefficient:0,amplified:2",
 "mat-basics-1":"proportional:3,below:0",
 "mat-basics-2":"thins:1,little warning:1",
 "mat-basics-3":"higher:1,more than:0",
 "mat-basics-4":"well below:0,finite:1,lowers:1",
 "code-c-1":"twice as many:0,wraps around:1",
 "code-c-2":"through:1,a whole element:0,copies:1",
 "code-c-3":"one at a time:0,in groups:0",
 "code-c-4":"slower:1,finer:1",
 "elec-circuits-1":"the same:0,add:0,half:0",
 "elec-circuits-2":"sags:0",
 "elec-circuits-3":"quadruples:3,half:0",
 "elec-circuits-4":"series:0",
 "mech-fluids-1":"more:0,relative to:1,perpendicular:0",
 "mech-fluids-2":"the same:0,fourfold:2",
 "mech-fluids-3":"drops:0,slowly:0",
 "mech-fluids-4":"inversely:0",
 "aero-propulsion-1":"backward:0,drops out:1",
 "aero-propulsion-2":"far below:0,more than ten times:0",
 "aero-propulsion-3":"low:0,adds:0,short:1",
 "aero-propulsion-4":"around:0,slow:0,slower:0",
 "mfg-sheet-1":"compresses:3,across:0",
 "mfg-sheet-3":"overbend:2,too close:0",
 "mfg-sheet-4":"raises:0,more:0",
 "ml-nn-1":"adds:0,unchanged:2,per output:0",
 "ml-nn-2":"multiplies:3,overshoot:2,shrinks:2",
 "ml-nn-3":"at every position:0,expands:2",
 "ml-nn-4":"repeatedly:3",
 "ctrl-pid-1":"growing:1,long:0,small:1",
 "ctrl-pid-2":"brakes:1,high:0",
 "ctrl-pid-3":"reinforces:3,rise:0,in proportion to:0",
 "ctrl-pid-4":"half:0,before:1",
 "gdt-form-1":"also cap:0",
 "gdt-form-2":"slide:1",
 "gdt-form-3":"uniform width:2",
 "gdt-form-4":"total:1,twice:1",
 "mech-machine-1":"in proportion:0,below:1",
 "mech-machine-2":"rim:0,inversely:0",
 "mech-machine-3":"at least:0,faster:0",
 "mech-machine-4":"little:1,proportional:0",
 "civil-struct-1":"breaks:1",
 "civil-struct-2":"most:0,holds:1,fewer:0",
 "civil-struct-3":"far below:0,shorter:0,halves:0",
 "civil-struct-4":"down:0,rarely:1",
 "elec-mcu-1":"below:0,weakly:1",
 "elec-mcu-2":"almost no:1,finer:1",
 "elec-mcu-3":"under a third:1,clip:0",
 "elec-mcu-4":"much less:0",
 "cad-sketch-constraints-1":"stays put:1,the same freedom:0",
 "cad-sketch-constraints-2":"stay equal:0",
 "cad-sketch-constraints-3":"sum:0,follows:2",
 "cad-sketch-constraints-4":"moves down:1",
 "cam-feeds-speeds-1":"multiplied by:2",
 "cam-feeds-speeds-2":"divide by:0",
 "cam-feeds-speeds-3":"before:0,lower:1",
 "cam-feeds-speeds-4":"low:0,per second:0,varies with:1",
 "ml-overfitting-validation-1":"fresh:1,less reliable:0",
 "ml-overfitting-validation-2":"same:0,before:0",
 "ml-overfitting-validation-3":"better:0,without refitting:2",
 "ml-overfitting-validation-4":"optimistic:3,none passes:0,untouched:2",
 "code-functions-1":"feed:0",
 "code-functions-2":"by naming:0,left out:0",
 "code-functions-3":"same:0,new:0,fresh:1",
 "code-functions-4":"when called:0",
 "elec-motors-drives-1":"proportional:0,less:0",
 "elec-motors-drives-2":"less:0",
 "elec-motors-drives-3":"changes in:2,fall:0",
 "elec-motors-drives-4":"generate:0,negative:0,rises:0",
 "aero-stability-control-1":"pushes back:1,opposes:2",
 "aero-stability-control-2":"ahead of:0,more negative:0,nose-down:2",
 "aero-stability-control-3":"negative:0,up:0",
 "aero-stability-control-4":"long:0,more lift than:0",
 "adc-what":"within:0,at the top:0",
 "adc-quantization":"closer:0,smaller:0,dominate:2",
 "adc-sampling":"slower:0,below:0,lower:0,more room:0",
 "adc-architectures":"across:1,in parallel:0",
 "adc-enob":"combined:0,lower:0",
 "adc-driving":"briefly:2,falls:0,more time:0",
 "logic-fpga-flow":"between:2,depends on:1",
 "logic-timing":"before:1,splits:1",
 "logic-cdc":"receiving:2,as a group:0",
 "daq-chain":"before:0,at regular intervals:0,below:0",
 "data-sample-rate":"grows:0,more than twice:0,shared:1",
 "cond-amplify":"fit:0,shared by both:1",
 "cond-bridge":"in proportion:0,cancel:1,removes:2",
 "cond-grounding":"grows:0,more evenly:0",
 "cond-4-20":"in proportion:0,also powers:0",
 "review-types":"earlier:1,before:0",
 "review-language":"must meet:0",
 "case-load-cell":"directly:1,together:2",
 "case-bracket":"steady:1,farther:2",
 "case-logger":"temporarily:3,longest:0",
 "talk-margin":"more than:0,divided by:2,below:0",
 "talk-numbers":"different:1,varies:0,on either side:0",
 "translated-jobs":"fit together:0,inside:0,one by one:0",
 "translated-words":"outside:0,above and below:0,same:0",
 "mech-vibration-resonance-1":"can differ:0,more efficiently:0",
 "mech-vibration-resonance-2":"smaller:0",
 "mech-vibration-resonance-3":"amplify:2,amplification:3,higher than:0,in proportion:0",
 "mech-vibration-resonance-4":"matches:1,smaller:0",
 "mech-vibration-resonance-5":"reduce:1,more:0",
 "mech-vibration-resonance-6":"divided by:2,same:0",
 "calc1-functions-1":"exactly one:2,depends on:1,input:1",
 "calc1-limits-1":"allowed input:2,outputs:1,inside out:0,positive:0",
 "calc1-limits-2":"missing:2,removable:2",
 "calc1-limits-3":"different:0,agree:1,without bound:2",
 "calc1-limits-4":"share:0,both bounds:0",
 "calc1-continuity-1":"actual value:1,equal:1,different:2",
 "calc1-continuity-2":"intermediate value:3,between:2,jump:0",
 "calc1-continuity-3":"attained:2,inside:0,lower:0",
 "calc1-continuity-4":"shared:1,common tolerance:1,smaller steps:0",
 "calc1-derivative-rules-1":"instantaneous:3,divided by:2",
 "calc1-derivative-rules-2":"each factor:0",
 "calc1-derivative-rules-3":"multiply:2",
 "calc1-derivative-rules-4":"single local rate:1,implies:1",
 "calc1-implicit-1":"changes:1",
 "calc1-implicit-2":"reciprocal:3",
 "calc1-implicit-3":"sums:0",
 "calc1-implicit-4":"rates:1,afterward:2",
 "calc1-applications-1":"attained:2,equals:0,matches:2",
 "calc1-applications-2":"rate changes:0,compare:1,no change:0",
 "calc1-applications-3":"best:0,worse:0",
 "calc1-applications-4":"different:1,farther:0",
 "calc1-integrals-1":"sign:0,shrinks:2,cancellation:3",
 "calc1-integrals-2":"arbitrary offset:2,differ:0,vertical offset:2",
 "calc1-integrals-3":"undo:0,local integrand:1",
 "calc1-integrals-4":"new variable:0,reverses:2",
 "calc2-integration-1":"easier:1,swapped:2,subtract:1",
 "calc2-integration-2":"twice:0,separately:2",
 "calc2-integration-3":"depends on:1,before:1",
 "calc2-integration-4":"simpler:2,lower:0",
 "calc2-improper-numerical-1":"finite:1,grows:0",
 "calc2-improper-numerical-2":"look like:0,independently:2,diverges:2",
 "calc2-improper-numerical-3":"half weight:0",
 "calc2-improper-numerical-4":"agree:1,grows:0",
 "calc2-applications-1":"difference:0,switch:1",
 "calc2-applications-2":"across:1,perpendicular:0",
 "calc2-applications-4":"divided by:2,constant:0",
 "calc2-series-1":"approach:2,cancels:2",
 "calc2-series-2":"affect:1,above:0",
 "calc2-series-3":"cancels:0,larger:0,preserves:2",
 "calc2-series-4":"grow:0,less than one:0",
 "calc2-power-series-1":"below:0,separately:3",
 "calc2-power-series-2":"matches:2,approximation:3",
 "calc2-power-series-3":"large:0,most:0,equals:1",
 "calc2-power-series-4":"before:0,can change:0,lowest:0",
 "calc2-parametric-polar-1":"divide again:0",
 "calc2-parametric-polar-2":"depends on:2,adds:0",
 "calc2-parametric-polar-3":"opposite:0,first:1,same fraction:0",
 "calc2-parametric-polar-4":"varies:0,perpendicular:2",
 "calc3-geometry-1":"perpendicular:3,divide:0",
 "calc3-geometry-2":"perpendicular:0",
 "calc3-geometry-3":"perpendicular:0,reverses:2,along:0",
 "calc3-geometry-4":"with respect to time:0,turns:0",
 "calc3-partials-1":"different:1",
 "calc3-partials-2":"fixed:1,steepest:2",
 "calc3-partials-3":"linearly:0,faster:0",
 "calc3-partials-4":"pass through:0,outputs:2",
 "calc3-optimization-1":"higher:0,twice:1,minimum:2",
 "calc3-optimization-2":"improve:2,parallel:0,perpendicular:3",
 "calc3-optimization-3":"positive:0,most:0",
 "calc3-optimization-4":"farther:0,different:1",
 "calc3-multiple-integrals-1":"fixed:1,same:0",
 "calc3-multiple-integrals-2":"proportional:2,greater:0",
 "calc3-multiple-integrals-3":"later:1,unchanged:1",
 "calc3-multiple-integrals-4":"different:0,absolute value:2",
 "calc3-line-integrals-1":"flips:1",
 "calc3-line-integrals-2":"only on the endpoints:0",
 "calc3-line-integrals-3":"interior:1,equals:1,opposite:0",
 "calc3-line-integrals-4":"global:1,within:0,before:0",
 "calc3-surface-theorems-1":"positive:0,flips:1",
 "calc3-surface-theorems-2":"interior:2,cancel:0",
 "calc3-surface-theorems-3":"equates:2,opposite:0",
 "calc3-surface-theorems-4":"closed:0,higher:0",
 "diffeq-first-order-1":"rate of change:0,nonlinear:2,twice:1",
 "diffeq-first-order-2":"separately:3,falls:0",
 "diffeq-first-order-3":"a product:0,every term:1",
 "diffeq-first-order-4":"linear:1,exactly one:2",
 "diffeq-second-order-1":"absent:1,multiplies:0",
 "diffeq-second-order-2":"add:0,subtract:2",
 "diffeq-second-order-3":"persists:1,decays:1,grow:0",
 "diffeq-second-order-4":"highest:0,vary with time:0",
 "diffeq-laplace-1":"algebraically:3,lower:0",
 "diffeq-laplace-2":"piece by piece:1,multiplies:3",
 "diffeq-laplace-3":"added together:1",
 "diffeq-laplace-4":"algebraically:3,grow:0",
 "diffeq-systems-1":"depends on:1,predict:0",
 "diffeq-systems-2":"adding:1,exponentially:0",
 "diffeq-systems-3":"nearby:1,decay:1,inconclusive:3",
 "diffeq-systems-4":"adding:1,drops:0",
 "diffeq-numerical-series-1":"estimate:2,scales with:1",
 "diffeq-numerical-series-2":"grows with:0,larger:0,halves:0",
 "diffeq-numerical-series-3":"near:0",
 "diffeq-numerical-series-4":"different locations:1,shrink:1,grow:0",
 "diffeq-pde-1":"whole-number multiples:3,average:2",
 "diffeq-pde-2":"multiplied together:3,smallest:0,unchanged:1",
 "diffeq-pde-3":"faster:0,proportional:0",
 "diffeq-pde-4":"sum:0",
 "linalg-matrices-1":"as many:0,add:0",
 "linalg-matrices-2":"subtract:1,along with:1,reversible:3",
 "linalg-matrices-3":"freely:1,unique:1",
 "linalg-matrices-4":"change:0,equal:1",
 "linalg-spaces-1":"dependent:2,redundant:2,same:0",
 "linalg-spaces-2":"closed:0,within:0",
 "linalg-spaces-3":"perpendicular:3",
 "linalg-spaces-4":"combine:2",
 "linalg-determinants-1":"scales:1,collapses:2",
 "linalg-determinants-2":"reciprocating:3,reuse:1",
 "linalg-determinants-3":"above:0,in the same order:0,large:0",
 "linalg-determinants-4":"large:0,weakly stretched:1",
 "linalg-eigenvalues-1":"multiples:2,same:0,not invertible:0",
 "linalg-eigenvalues-2":"compatible:3",
 "linalg-eigenvalues-3":"flipping:2,too few:0",
 "linalg-eigenvalues-4":"real:0,separate:2",
 "linalg-orthogonality-1":"closest:1,subtract:2,smaller:0",
 "linalg-orthogonality-2":"before:0,same:0",
 "linalg-orthogonality-3":"within:1",
 "linalg-orthogonality-4":"reciprocal:3,separately:3,smaller:0",
 "linalg-svd-1":"square:0",
 "linalg-svd-2":"smaller:0,left out:0,improve:1",
 "linalg-svd-3":"before:0",
 "linalg-svd-4":"larger:0,smaller:0,restore:2",
 "req-lang-1":"separately:2,consistently:3",
 "req-lang-2":"the same:0,why it matters:0",
 "req-lang-3":"whole:0,among:0,back to:0",
 "req-lang-4":"takes priority:1,easy to miss:0,same:0",
 "req-lang-5":"on hold:0,before production:1",
 "req-lang-6":"exactly at:2,at every reading:0,who does it:0",
 "mech-shear-1":"parallel:0,halves:0,average:2",
 "mech-shear-2":"mid-depth:2,inversely:0,larger:0,greater than:0",
 "mech-mohr-1":"change with:1,half:0,twice:0",
 "aero-aerodynamics-5":"subsonic:0,weak:0",
 "numm-opt-1":"fall:0,sufficiently:3,exceeds:2,below:0",
 "numm-opt-2":"rescales:2,exactly:2",
 "numm-opt-3":"outside:0,active:1,fails:0,zero:0",
 "numm-opt-4":"extra:1,leaves:1,linearly:2,reduces:1,opposite:2",
 "numm-reg-1":"minimizes:2,increasing:3,held out:0",
 "ctrl-exam-1":"grow:0,unstable:0,stable:0",
 "ctrl-exam-2":"swinging past:2,spring:1",
 "ctrl-exam-3":"below:0,exactly:2,zero:0",
 "ctrl-exam-4":"inside:0,left half:0,to the left:0",
 "mech-fluids-re-1":"sooner:0,turbulent:0",
 "cool-roche-1":"harder:0,closer:1,farther:0",
 "p1-vec-1":"built from:1,stays the same:1,more precision:0",
 "p1-vec-2":"barely moves:1,the same:0,might:0",
 "p1-vec-3":"next to:0,negative:0",
 "p1-vec-4":"wider:0,separately:3",
 "p1-1d-1":"which side:0,negative:0",
 "p1-1d-2":"at one instant:0,faster:0,is changing:0,decreasing:3",
 "p1-1d-3":"twice the:0,larger:0,subtracts from:2",
 "p1-1d-4":"the same:0,positive:0",
 "p1-1d-5":"together:0,the same:0",
 "p1-2d-1":"the same way:0,steady:0,combine:2",
 "p1-2d-2":"tie:0,falls:0,longest:2",
 "p1-2d-3":"positive:0,less than:0",
 "p1-2d-4":"depends on:2,subtract:2,where you land:1",
 "p1-nl-1":"stops:1,from a distance:0,the same:0,steady:0,hardly slows:1",
 "p1-nl-2":"much faster:0,half the:0,the same:0",
 "p1-nl-3":"only gravity:0",
 "p1-nl-4":"backward:0,opposite:0,different:1,equal:1",
 "p1-nl-5":"heavier:0,pushes up:1,more:0,together:2",
 "p1-app-1":"easier:0,not always:0,smaller than:0,shorter:0",
 "p1-app-2":"along with:1,perpendicular:0,bigger:0,slides:1",
 "p1-app-3":"easier:0,both:0,constant:0",
 "p1-app-4":"levels off:1,doubles:0,twice as far:1,higher:0",
 "p1-circ-1":"turning:2,centre:0,more often:0",
 "p1-circ-2":"straight on:2,to the centre:0,friction:1,toward the centre:0",
 "p1-circ-3":"float up:1,gravity:2,slower:0,drops:0",
 "p1-circ-4":"the same:0,weaker:0,together:0",
 "p1-circ-5":"faster:0,slower:0,stays above:0",
 "p1-en-1":"no work:0,along the motion:1,less than:0,doesn't change:1",
 "p1-en-2":"net:0,dominates:2",
 "p1-en-3":"stored:1,changes:0,mass:0,the same way:0",
 "p1-en-4":"lower:0,thermal:1,stays:1",
 "p1-en-5":"harder:0,rate:0,how fast:0",
 "p1-mom-1":"how long:0,hard:0,longer:0,different:1",
 "p1-mom-2":"opposite:0,outside:0,the same:0",
 "p1-mom-3":"survives:2,direction:2,barely matter:1",
 "p1-mom-4":"barely move:1,bounces back:2,faster:0,as fast as:0",
 "p1-mom-5":"smooth:1,heavier:2,separately:3",
 "p1-rot-1":"more distance:0,depends on:0",
 "p1-rot-2":"steadily:2",
 "p1-rot-3":"harder:0,squared:1,more mass:0",
 "p1-rot-4":"wins:0,no work:0,half:0",
 "p1-tq-1":"barely moves:1,perpendicular:0,half the:0,doubles:0,longer:0",
 "p1-tq-2":"cancel:0,torque:0,lighter:0,more:0",
 "p1-tq-3":"just as hard:0,moment of inertia:1",
 "p1-tq-4":"faster:0,torque:1,bigger:0,triples:0",
 "p1-osc-1":"the same:0,farther:0,doesn't depend on:1",
 "p1-osc-2":"more slowly:0,fastest:0,stopped:2",
 "p1-osc-3":"the same:0,longer:0,more slowly:0",
 "p1-osc-4":"big:0,shrink:0,soak up:0",
 "p1-wav-1":"stays where it is:1",
 "p1-wav-2":"faster:1,constructive:3,opposite:0,swells and fades:1",
 "p1-wav-3":"fit:0,node:0,at once:0",
 "p1-wav-4":"squash:1,multiplies:3,less:0",
 "p1-wav-5":"drops:0,shorter:0,more often:0",
 "p1-fl-1":"deeper:0,more pressure:0",
 "p1-fl-2":"floats:0,grows:0,displaced:1,equals:1",
 "p1-fl-3":"smaller:0,faster:0",
 "p1-fl-4":"lower:0,dropped:2",
 "p1-th-1":"grows:0,more thermal:0,leave room:1",
 "p1-th-2":"puffs up:1,kelvin:1",
 "p1-th-3":"more energy:0,slowly:0,equals:1",
 "p1-th-4":"hotter:0,constant:0,gives up:1",
 "p1-th-5":"out:0,stay hot:0",
 "p1-td-1":"energy:1,work:0",
 "p1-td-2":"route:0,shape:1,area:0",
 "p1-td-3":"can't:0,refrigerator:3",
 "p1-td-4":"direction:2,decreases:0",
 "st-fm-1":"weaker:0,swap:0,larger:0",
 "st-fm-2":"bigger:0,equals:0,zero:0",
 "st-fm-3":"cancels:2,anywhere:2,half:0",
 "st-fm-4":"match:1,middle:0,between:0",
 "st-eq-1":"far less:0,tilts:0,pull:0",
 "st-eq-2":"outside:0,in its place:0,cancel:1,negligible:3,opposite:0",
 "st-eq-3":"more:0,allowed:2",
 "st-eq-4":"zero:0,down:0",
 "st-tr-1":"folds:1,at most two:0,matching:2",
 "st-tr-2":"shorter:2,sideways:2,most:0,drop out:0",
 "st-tr-3":"equal and opposite:0,stretched:2",
 "st-tr-4":"larger:0,their sum:1,bigger:0",
 "st-dl-1":"grows:0,later:0",
 "st-dl-2":"it:0",
 "st-dl-3":"far more:0,far too small:0,far:0",
 "st-dl-4":"deeper:0,grows:0,more:0,double:0",
 "st-vm-1":"turning:2,counterclockwise:3,drop:0,fewer:0",
 "st-vm-2":"constant:0,zero:0,steeper:0",
 "st-vm-3":"faster:0,shear:1,higher:0",
 "st-vm-4":"most:0,four:0,hold the beam down:0",
 "st-fr-1":"largest:2,smaller:0",
 "st-fr-2":"higher:0,up:0",
 "st-fr-3":"larger:0,smaller:0,squeezed out:2,lower:0",
 "st-fr-4":"converted:2,further:2",
 "mo-ax-1":"different:0,more:0",
 "mo-ax-2":"twice:0,shortens:2",
 "mo-ax-3":"deforms:2,squeezes:2",
 "mo-ax-4":"no:0,touches:1",
 "mo-to-1":"doubles:0,far:0",
 "mo-to-2":"doubles:0,too much:0",
 "mo-to-3":"rises:0",
 "mo-to-4":"not:0",
 "mo-be-1":"centroid:2,top:0",
 "mo-be-2":"far:0,buckle:1",
 "mo-be-3":"half again:0,shear:1",
 "mo-be-4":"wider:0",
 "mo-de-1":"half:0,far more:0",
 "mo-de-2":"sum:0",
 "mo-de-3":"nothing:1,higher:0",
 "mo-de-4":"smallest:2,overpredicts:3",
 "mo-cf-1":"half:0",
 "mo-cf-2":"compression:0",
 "mo-cf-3":"change:0,zero:0,twice:0",
 "mo-cf-4":"conservative:3,ultimate:2",
 "mo-cf-5":"geometry:2,higher:0",
 "numm-fin-1":"turns:1,first-order:2,shrinks:2",
 "numm-fin-2":"higher:0",
 "numm-fin-3":"less than or equal to:0,same:0",
 "numm-fin-4":"at most:0",
 "numm-fin-5":"fails:0,turns:1",
 "numm-fin-6":"higher:0",
 "numm-fin-7":"iteratively:3,rebuilt:2,linear:1,discourages:3",
 "numm-fin-8":"reuses:1",
 "numm-fin-9":"more than:0,builds up:1",
 "numm-fin-11":"inside:0,early:1",
 "numm-fin-12":"average:2,blows up:1",
 "numm-fin-13":"constant:0,shrinks:2",
 "basics-units-1":"newton:1,bigger:0",
 "basics-units-2":"more:0,fewest:1",
 "basics-units-3":"divides:1,faster:0",
 "basics-units-4":"steeper:0",
 "basics-force-2":"higher:0,far higher:0",
 "basics-force-3":"move:0",
 "basics-force-4":"more:0,slower:0,multiplied by:3",
 "basics-how-1":"equally:2",
 "basics-how-2":"farther:0,slower:0",
 "basics-how-3":"little:1,stiffer:0",
 "basics-how-4":"lowers:1"};
/* HL277 END */
function hl277(lid,w){try{const t=HL277[lid];if(t==null)return null;const m=new RegExp("(?:^|,)"+w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+":(\\d)").exec(t);return m?+m[1]:0}catch(e){return null}}
try{partial239=function(){try{if(!FLAG("partial"))return;const bs=[...document.querySelectorAll(".lesson .bl98:not([data-h239])")];if(!bs.length)return;
 const box=bs[0].closest(".lesson"),ctx=ctx239(box),lid=SS&&SS.l&&SS.l.id;
 bs.forEach(b=>{b.dataset.h239=1;if(b.classList.contains("open"))return;const w=b.textContent.trim();if(!w)return;
  let n=lid?hl277(lid,w):null;
  /* not in the table (new content): v239's rule, first word only */
  if(n==null){const fw=w.split(/\s+/)[0];n=hint239(fw,ctx)}
  const fw=w.split(/\s+/)[0];n=Math.max(0,Math.min(n,3,Math.floor(fw.length*0.4)));if(!n)return;
  const i=b.textContent.indexOf(fw);if(i<0)return;const txt=b.textContent;
  b.innerHTML=esc(txt.slice(0,i))+`<span class="hn239">${esc(fw.slice(0,n))}</span>`+esc(txt.slice(i+n));
  b.setAttribute("aria-label",`Hidden word, starts with ${fw.slice(0,n)}. Tap to show.`)})}catch(e){}}}catch(e){}

/* ---------- C · legends read in the equation's order ----------
   Seth: equations and their words should read in the order someone would write the maths: the left side first,
   then the right side left to right. numm-opt-2 was done in v223. This reorders the legend rows of the clear cases
   found by a scan of every rc98 legend against its card's equation (rows are moved, never changed). Ambiguous ones
   (functions listed before their gradients, integration variables, rows not in the equation) are left as they are. */
const ORD277={
 "gdt-datums-4|1":["T","t_i"],
 "numm-reg-1|2":["r^2","S_r","S_t"],
 "elec-sensors-2|0":["V","s","x","b"],
 "ctrl-feedback-2|1":["y","t","K","τ"],
 "aero-stability-control-3|1":["C_m","C_{m0}","SM","C_L","C_δ","δ"],
 "diffeq-laplace-4|1":["H(s)","Y(s)","U(s)","s"],
 "diffeq-systems-4|0":["x(t)","A","x_0"],
 "mech4|3":["I","b","h"],
 "mech-thermodynamics-4|0":["W","Q_h","Q_c"],
 "mech-machine-1|1":["T","K","F","d"],
 "mech-machine-2|1":["τ_{max}","T","d"],
 "mech-vibration-resonance-5|1":["U","m","e"],
 "mech-vibration-resonance-5|4":["m_c","U","r_c"],
 "adc-sampling|2":["f_a","f","k","f_s"],
 "ml-learning-1|0":["ŷ","w","x","b"],
 "ml-learning-2|0":["w","η","dL/dw","L"],
 "ml-nn-1|0":["z","w","x","b"],
 "ml-nn-2|0":["w","η","∂L/∂w","L"],
 "ml-nn-3|1":["N","p","k","s"],
 "cond-bridge|1":["ΔR","R","GF","ε"],
 "cond-4-20|4":["V","I","R"],
 "case-bracket|2":["σ_p","K_t","σ_n"],
 "cam-feeds-1|1":["n","V_c","D"],
 "cam-feeds-speeds-1|1":["V_c","D","n"]};
function ord277(){try{for(const k in ORD277){const [id,ci]=k.split("|"),c=RC98[id]&&RC98[id][ci],want=ORD277[k];
 const b=c&&(c.p||[]).find(x=>x.t==="vars"&&Array.isArray(x.vars));if(!b)continue;
 const names=b.vars.map(v=>String(v[0]));if(names.length!==want.length||!want.every(n=>names.includes(n)))continue; // content moved on: leave it
 b.vars=want.map(n=>b.vars[names.indexOf(n)])}}catch(e){}}
ord277();
