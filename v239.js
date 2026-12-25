/* ===== v239 (2026-12-07): calculator chip feedback and partial-word blanks, both behind flags (off) =====
   docs/FLAGS_PLAN.md → B1, B3. Nothing changes for testers until a flag is on: ?flag=chipfb / ?flag=partial for one
   visit, cfg/app, or the admin "Try new features" toggles in Settings (only where "Test recent fixes" shows).
   B1 (chipfb). Seth: "when they try to solve for a variable and they don't get it right … the bad chips light up a
      little bit red and shake and the good ones don't do anything … wrong two times in a row it should turn into a
      reveal card … when they tap, it should reveal those two … questions that take more than one calculation always
      show the first one and then the second one, and make sure old ones are set up this way."
      1. Answer key, worked out per question (no content edits, so every old question is covered where it can be):
         try the question's numbers in its mapped equations (QD30) until one reproduces the stored answer, numbers as
         written or in SI. If no single equation does, try two equations chained through a shared symbol (q = ½ρV²,
         then L = qS·CL). Time-boxed (150 ms) and cached; a question with no key just behaves as before.
      2. Solver: a Solve whose result misses the key marks each box holding a wrong number red, with one shake. Right
         boxes stay as they are. Two misses in a row add a "Tap to show the right numbers" row: it fills the wrong
         boxes and clears the unknown so you press Solve yourself. That counts like Poke (no Flawless).
      3. Two-step questions open step 1's equation first ("Step 1 of 2"). A right step-1 result shows a "Step 2" button
         that opens the next equation with that result already in its box.
   B3 (partial). Seth: "could we do partial words for the reveal chips? Base it on how easy the word is to guess and
      how obvious it is in the sentence." A card's hidden word shows its first letters: none for short, common or
      already-used words; 1–3 for long technical ones (LEARNING_DESIGN: generation effect, show as little as still
      lets people produce the word). */
try{FB.ver="b239"}catch(e){}

/* ---------- flags: admin toggles kept per device ---------- */
const F239=["chipfb","partial"];
function fOn239(n){try{return (localStorage.getItem("tol_f239")||"").split(",").includes(n)}catch(e){return false}}
try{const _fl239=FLAG;FLAG=function(name){try{if(F239.includes(name)&&fOn239(name)&&!(window.APP&&APP.native))return true}catch(e){}return _fl239.apply(this,arguments)}}catch(e){}
function fSet239(n,on){try{const s=new Set((localStorage.getItem("tol_f239")||"").split(",").filter(Boolean));on?s.add(n):s.delete(n);localStorage.setItem("tol_f239",[...s].join(","))}catch(e){}
 document.querySelectorAll(`.f239[data-f="${n}"] button`).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.on=="1"==!!on)))}
try{const _set239=settings;settings=function(){const r=_set239.apply(this,arguments);
 try{if(typeof tfOn48=="function"&&tfOn48()&&!$("#f239")){const g=$("#anc175")||$("#tf48row");
  const row=(n,t,s)=>{const on=fOn239(n);return `<div class="row" style="display:block"><span><b>${t}</b><small>${s}</small></span><div class="anc175 f239" data-f="${n}"><button data-on="0" aria-pressed="${!on}" onclick="fSet239('${n}',false)">Off</button><button data-on="1" aria-pressed="${on}" onclick="fSet239('${n}',true)">On</button></div></div>`};
  const h=`<div class="group" id="f239">${row("chipfb","Calculator chip feedback","Wrong boxes go red, reveal after 2 misses, two-step questions in order · only on your devices")}${row("partial","Hint letters in card blanks","Hidden words show their first letters · only on your devices")}</div>`;
  if(g)g.insertAdjacentHTML("afterend",h)}}catch(e){}return r}}catch(e){}

try{const s=document.createElement("style");s.id="css239";s.textContent=`
.sv .eq60 .s60.bad239,.sv .slot.bad239 input{background:color-mix(in srgb,var(--bad) 24%,var(--s2))!important;box-shadow:0 0 0 2px var(--bad)!important}
.sv .eq60 .s60.shk239,.sv .slot.shk239{animation:shk239 .42s ease}
@keyframes shk239{0%,100%{transform:translateX(0)}20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
.sv .eq60 .s60.fix239,.sv .slot.fix239 input{box-shadow:0 0 0 2.5px var(--blue)!important;background:color-mix(in srgb,var(--blue) 20%,var(--s2))!important}
.rev239{display:block;width:100%;margin:10px 0 2px;padding:12px;border:1.5px dashed var(--blue);border-radius:12px;background:color-mix(in srgb,var(--blue) 8%,transparent);color:var(--blue);font:inherit;font-weight:700;cursor:pointer}
.nx239{display:block;width:100%;margin:10px 0 2px}
.stp239{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:700;color:var(--blue);background:color-mix(in srgb,var(--blue) 14%,transparent);vertical-align:1px}
.note239{display:block;margin-top:6px;font-size:13px;color:var(--mu)}
.bl98:not(.open) .hn239{color:var(--mu)}
@media (prefers-reduced-motion:reduce){.sv .eq60 .s60.shk239,.sv .slot.shk239{animation:none}}`;document.head.appendChild(s)}catch(e){}

/* ---------- B1.1 answer key ---------- */
const K239={};
function near239(a,b,t){return a!==null&&b!==null&&isFinite(a)&&isFinite(b)&&Math.abs(a-b)<=t*Math.max(Math.abs(b),1e-12)}
function chips239(x){try{return qNums(x.q).map(n=>{const raw=svNum(String(n.v).replace(/[−–]/g,"-"));if(raw===null)return null;
 const u=String(n.u||"").trim(),f=typeof U97=="object"&&U97[u];return {raw,si:f?raw*f[1]:raw,u}}).filter(Boolean)}catch(e){return []}}
function solve239(q,unk,scope){try{if(unk==q.l)return svEval(q,scope);const t=scope[q.lk],uk=svKey(q,unk);
 return svRoot(v=>{const r=svEval(q,{...scope,[uk]:v});return r===null?null:r-t},t)}catch(e){return null}}
/* every injective assignment of chips to syms (cap), calling fn(asg) with asg[sym]=chip index */
function perms239(syms,n,cap,fn,okc,used,asg,i){used=used||new Set();asg=asg||{};i=i||0;if(cap.n<=0)return;
 if(i==syms.length){cap.n--;fn(asg);return}
 for(let c=0;c<n;c++){if(used.has(c)||(okc&&!okc(syms[i],c)))continue;used.add(c);asg[syms[i]]=c;perms239(syms,n,cap,fn,okc,used,asg,i+1);used.delete(c);if(cap.n<=0)break}}
/* what the wording pins down: "ρ = 1.0 kg/m³" labels a number with its symbol; a symbol named without a number
   ("what is lift L in N?") is what's asked. Round numbers make coincidences common (L = q when S·CL = 1), so a
   labelled number only goes in its own symbol's box, and when the question names unknowns, the answer is one of them. */
const SUB239={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9"};
function at239(t,sym){const r=[];if(!sym)return r;let i=t.indexOf(sym);while(i>=0){const a=t[i-1]||" ",b=t[i+sym.length]||" ";
 if(!/[A-Za-z0-9_Ͱ-Ͽ]/.test(a)&&!/[A-Za-z0-9_Ͱ-Ͽ]/.test(b))r.push(i);i=t.indexOf(sym,i+1)}return r}
function lab239(x,C,syms){const t=String(x.q||"").replace(/[₀-₉]/g,c=>SUB239[c]).replace(/\$/g,""),lab={},asked=new Set(),taken=new Set();
 for(const s of syms){let given=false,named=false;for(const i of at239(t,s)){named=true;const m=/^\s*=\s*([−\-]?\d[\d.,]*)/.exec(t.slice(i+s.length));
   if(m){const v=svNum(m[1].replace(/[−]/g,"-"));const c=C.findIndex((z,k)=>!taken.has(k)&&near239(z.raw,v,1e-9));if(c>=0){lab[s]=c;taken.add(c);given=true;break}}}
  if(named&&!given)asked.add(s)}
 const byC={};Object.entries(lab).forEach(([s,c])=>byC[c]=s);return {lab,byC,asked}}
function pcount239(n,k){let p=1;for(let i=0;i<k;i++)p*=(n-i);return k>n?0:p}
function key239(x){if(!x||x.t!="fill"||typeof x.a!="number"||!x.key)return null;if(x.key in K239)return K239[x.key];
 const out=K239[x.key]={one:[],two:null},t0=performance.now(),late=()=>{if(performance.now()-t0>300){out.part=1;return true}return false};
 try{const fs=(mapped30(x)||[]).filter(f=>EQX[f]).slice(0,5),C=chips239(x);if(!fs.length||!C.length)return out;
  const fa=(typeof U97=="object"&&U97[String(x.unit||"").trim()]||[0,1])[1],tol=Math.max(+x.tol||.01,.003);
  const modes=[["raw",x.a],["si",x.a*fa]];
  const all=[...new Set(fs.flatMap(f=>svSyms(EQX[f])))],L=lab239(x,C,all);
  const okc=syms=>(s,c)=>{const sc=L.byC[c];if(sc!=null&&syms.includes(sc)&&sc!=s)return false;if(L.lab[s]!=null&&L.lab[s]!=c)return false;return true};
  const finOk=s=>L.lab[s]==null&&(!L.asked.size||L.asked.has(s));
  /* one equation */
  for(const f of fs){const q=EQX[f],syms=svSyms(q);
   for(const unk of syms){if(!finOk(unk))continue;const oth=syms.filter(s=>s!=unk);if(oth.length>C.length)continue;
    const root=unk!=q.l,np=pcount239(C.length,oth.length);if(np>(root?400:4000))continue;
    for(const [m,tg] of modes){if(late())return out;
     {const cp={n:4000};perms239(oth,C.length,cp,asg=>{if(late()){cp.n=0;return}const sc={};oth.forEach(s=>sc[svKey(q,s)]=C[asg[s]][m]);
      if(near239(solve239(q,unk,sc),tg,tol))out.one.push({f,unk,m,asg:{...asg}})},okc(syms))}}}}
  if(out.one.length)return out;
  /* two equations through a shared symbol */
  for(const f1 of fs)for(const f2 of fs){if(f1==f2)continue;const q1=EQX[f1],q2=EQX[f2],s1=svSyms(q1),s2=svSyms(q2);
   for(const mid of s1.filter(s=>s2.includes(s)&&L.lab[s]==null)){const o1=s1.filter(s=>s!=mid);if(o1.length>C.length)continue;
    if(pcount239(C.length,o1.length)>(mid!=q1.l?200:2000))continue;
    for(const [m,tg] of modes){const mids=[];
     {const cp={n:2000};perms239(o1,C.length,cp,asg=>{if(mids.length>=24||late()){cp.n=0;return}const sc={};o1.forEach(s=>sc[svKey(q1,s)]=C[asg[s]][m]);const v=solve239(q1,mid,sc);
      if(v!==null&&isFinite(v)&&!mids.some(z=>near239(z.v,v,1e-9)))mids.push({v,asg:{...asg}})},okc(s1))}
     for(const unk of s2){if(unk==mid||!finOk(unk))continue;const o2=s2.filter(s=>s!=unk&&s!=mid);if(o2.length>C.length)continue;
      const root=unk!=q2.l;if(pcount239(C.length,o2.length)>(root?100:1500))continue;
      for(const z of mids){if(late())return out;
       {const cp={n:1500};perms239(o2,C.length,cp,asg=>{if(out.two||late()){cp.n=0;return}const sc={[svKey(q2,mid)]:z.v};o2.forEach(s=>sc[svKey(q2,s)]=C[asg[s]][m]);
        if(near239(solve239(q2,unk,sc),tg,tol))out.two=[{f:f1,unk:mid,m,asg:z.asg,v:z.v},{f:f2,unk,m,asg:{...asg},mid,v:z.v}]},okc(s2))}
       if(out.two)return out}}}}}
 }catch(e){}
 return out}
/* what the key says about equation f solved for unk: {fin, matches:[{asg,m,midSym?,midV?}], targets:[…]} */
function step239(x,f,unk){const k=key239(x);if(!k||k.part)return null;const fa=(typeof U97=="object"&&U97[String(x.unit||"").trim()]||[0,1])[1];
 const one=k.one.filter(o=>o.f==f&&o.unk==unk);if(one.length)return {fin:1,matches:one,targets:[x.a,x.a*fa]};
 if(k.two){const [a,b]=k.two,C=chips239(x);
  if(a.f==f&&a.unk==unk)return {fin:0,n:1,matches:[a],targets:[a.v],next:b};
  if(b.f==f&&b.unk==unk)return {fin:1,n:2,matches:[b],targets:[x.a,x.a*fa],mid:b.mid,midV:[a.v,(()=>{/* the other mode's step-1 value */try{const q1=EQX[a.f],sc={};svSyms(q1).filter(s=>s!=a.unk).forEach(s=>sc[svKey(q1,s)]=C[a.asg[s]][a.m=="raw"?"si":"raw"]);return solve239(q1,a.unk,sc)}catch(e){return null}})()]}}
 return null}
function stepNo239(x,f){try{const k=key239(x);if(!k||!k.two)return 0;return k.two[0].f==f?1:k.two[1].f==f?2:0}catch(e){return 0}}

/* ---------- B1.2 solver feedback ---------- */
function onQ239(){if(!FLAG("chipfb"))return null;const x=trayQ();return x&&x.t=="fill"&&typeof x.a=="number"&&x.key&&SS.kind!="place"?x:null}
function miss239(x,f){const k=x.key+"|"+SS.i+"|"+f;if(!CALC.m239||CALC.m239.k!=k)CALC.m239={k,n:0};return CALC.m239}
try{const _ss239=svSolve;svSolve=function(){let pre=null;try{const sv=CALC.sv,x=onQ239();if(sv&&x){const q=EQX[sv.f],syms=svSyms(q),e=syms.filter(s=>!String(sv.vals[s]||"").trim());
  if(e.length==1)pre={x,f:sv.f,unk:e[0],syms,vals:{...sv.vals}}}}catch(e){}
 /* step 1 of a two-step question: its result is not the answer, so it doesn't go into the answer box */
 try{CALC.nc239=!!(pre&&stepNo239(pre.x,pre.f)==1)}catch(e){}
 let r;try{r=_ss239.apply(this,arguments)}finally{CALC.nc239=false}
 try{if(pre)judge239(pre)}catch(e){}return r}}catch(e){}
try{const _ac239=ansCarry;ansCarry=function(){if(CALC.nc239)return false;return _ac239.apply(this,arguments)}}catch(e){}
function judge239(p){const sv=CALC.sv;if(!sv||sv.f!=p.f)return;const res=svNum(sv.vals[p.unk]);if(res===null)return;
 const S=step239(p.x,p.f,p.unk);if(!S)return;const tol=Math.max(+p.x.tol||.01,.003),M=miss239(p.x,p.f);
 sv.bad239=null;sv.note239="";sv.fix239=null;
 if(S.targets.some(t=>near239(res,t,tol))){M.n=0;sv.rev239=false;
  if(S.next){sv.next239={f:S.next.f,sym:S.next.mid,val:sv.vals[p.unk]}}svDraw();return}
 const C=chips239(p.x),ok=(s,v)=>{if(v===null)return false;if(S.mid&&s==S.mid)return S.midV.some(t=>near239(v,t,tol));
  return S.matches.some(mm=>mm.asg[s]!=null&&[C[mm.asg[s]].raw,C[mm.asg[s]].si].some(t=>near239(v,t,1e-6)))};
 const bad=p.syms.filter(s=>s!=p.unk&&!ok(s,svNum(p.vals[s])));
 M.n++;sv.bad239={syms:bad,t:Date.now()};sv.rev239=M.n>=2;sv.next239=null;
 if(!bad.length)sv.note239="Those are the question's numbers. Check their units: written values and SI values don't mix.";
 try{if(navigator.vibrate)navigator.vibrate(20)}catch(e){}
 svDraw()}
try{const _svs239=svSet;svSet=function(s){try{const sv=CALC.sv;if(sv&&sv.bad239&&sv.bad239.syms.includes(s)){sv.bad239.syms=sv.bad239.syms.filter(z=>z!=s);sv.bad239.t=0}}catch(e){}return _svs239.apply(this,arguments)}}catch(e){}
function rev239(){try{const sv=CALC.sv,x=onQ239();if(!sv||!x)return;const q=EQX[sv.f],syms=svSyms(q);
 const e=syms.filter(s=>!String(sv.vals[s]||"").trim());let unk=e.length==1?e[0]:null;
 if(!unk){const k=key239(x),o=k&&(k.one.find(o=>o.f==sv.f)||(k.two&&k.two.find(o=>o.f==sv.f)));unk=o?o.unk:null}if(!unk)return;
 const S=step239(x,sv.f,unk);if(!S)return;const C=chips239(x),tol=Math.max(+x.tol||.01,.003);
 /* pick the matching assignment that agrees with most of the boxes already filled */
 const agree=mm=>syms.filter(s=>s!=unk&&mm.asg[s]!=null&&[C[mm.asg[s]].raw,C[mm.asg[s]].si].some(t=>near239(svNum(sv.vals[s]),t,1e-6))).length;
 const mm=S.matches.slice().sort((a,b)=>agree(b)-agree(a))[0],fixed=[];
 const useSi=mm.m=="si";
 syms.forEach(s=>{if(s==unk)return;let want=null;
  if(S.mid&&s==S.mid){const v=svNum(sv.vals[s]);if(S.midV.some(t=>near239(v,t,tol)))return;want=S.midV[useSi?1:0]??S.midV[0]}
  else if(mm.asg[s]!=null){const c=C[mm.asg[s]],v=svNum(sv.vals[s]);if([c.raw,c.si].some(t=>near239(v,t,1e-6)))return;want=useSi?c.si:c.raw}
  if(want!=null&&isFinite(want)){sv.vals[s]=String(+(+want).toPrecision(6));fixed.push(s)}});
 sv.vals[unk]="";sv.msg="Now press Solve.";sv.bad239=null;sv.rev239=false;sv.note239="";sv.fix239={syms:fixed,t:Date.now()};
 CALC.m239&&(CALC.m239.n=0);SS.poked=true;svDraw()}catch(e){}}
function go239(){try{const sv=CALC.sv,n=sv&&sv.next239;if(!n)return;svOpen(n.f);if(CALC.sv){CALC.sv.vals[n.sym]=n.val;CALC.sv.msg="";svDraw()}}catch(e){}}
try{const _svd239=svDraw;svDraw=function(){const r=_svd239.apply(this,arguments);try{const sv=CALC.sv,box=$(".sv"),x=onQ239();if(!sv||!box||!x)return r;
  const syms=svSyms(EQX[sv.f]),mark=(s,c)=>{const i=syms.indexOf(s);if(i<0)return;box.querySelectorAll(`.s60-${i}`).forEach(el=>el.classList.add(c));
   const inp=box.querySelector("#sv"+i),lb=inp&&inp.closest(".slot");if(lb)lb.classList.add(c)};
  const n=stepNo239(x,sv.f),h=box.querySelector(".svh b");if(n&&h&&!h.querySelector(".stp239"))h.insertAdjacentHTML("beforeend",`<span class="stp239">Step ${n} of 2</span>`);
  if(sv.bad239){sv.bad239.syms.forEach(s=>{mark(s,"bad239");if(Date.now()-sv.bad239.t<600)mark(s,"shk239")})}
  if(sv.fix239&&Date.now()-sv.fix239.t<2500)sv.fix239.syms.forEach(s=>mark(s,"fix239"));
  const after=box.querySelector(".eqw63")||box.querySelector(".svg2")||box.lastElementChild;
  let add="";if(sv.note239)add+=`<span class="note239" role="status">${esc(sv.note239)}</span>`;
  if(sv.rev239)add+=`<button type="button" class="rev239" onclick="rev239()">Tap to show the right numbers</button>`;
  if(sv.next239&&EQX[sv.next239.f])add+=`<button type="button" class="btn nx239" onclick="go239()">Step 2: ${esc(EQX[sv.next239.f].n)} →</button>`;
  if(add&&after)after.insertAdjacentHTML("afterend",add)}catch(e){}return r}}catch(e){}

/* B1.3 two-step questions open step 1 first */
try{const _tools239=tools;tools=function(tab){const r=_tools239.apply(this,arguments);try{
 if(tab&&tab!="calc")return r;const x=onQ239();if(!x||view!="lesson")return r;const k=key239(x);if(!k||!k.two||k.one.length)return r;
 const a=k.two[0],sv=CALC.sv;if(sv&&sv.f==a.f)return r;if(sv&&Object.values(sv.vals||{}).some(v=>String(v||"").trim()))return r;
 const g=SS.i+"|"+x.key+"|237";if(CALC.a239===g)return r;CALC.a239=g;svOpen(a.f)}catch(e){}return r}}catch(e){}

/* ---------- B3 partial-word blanks ---------- */
const EASY239=new Set("less more larger smaller bigger half double twice zero same higher lower faster slower up down rises falls increase increases decrease decreases one two three four five ten quarter third positive negative".split(" "));
function hint239(w,ctx){if(!/^[A-Za-z][A-Za-z’'\-]*$/.test(w))return 0;const L=w.length;if(L<=4)return 0;
 const lw=w.toLowerCase(),seen=ctx.includes(lw.slice(0,Math.min(5,L-1)));
 if(EASY239.has(lw))return 0;
 let n=L>=11?3:L>=7?2:1;if(seen)n--;return Math.max(0,Math.min(n,L-2))}
function ctx239(box){try{const c=box.cloneNode(true);c.querySelectorAll(".bl98").forEach(b=>b.remove());let t=c.textContent||"";
 const l=SS&&SS.l;if(l){for(let i=0;i<(SS.ci||0);i++){t+=" "+(typeof l.cards[i]=="string"?l.cards[i]:"");if(l.rc&&l.rc[i])t+=" "+JSON.stringify(l.rc[i]).replace(/\[\[[^\]]*\]\]/g,"")}}
 return t.toLowerCase()}catch(e){return ""}}
function partial239(){try{if(!FLAG("partial"))return;const bs=[...document.querySelectorAll(".lesson .bl98:not([data-h239])")];if(!bs.length)return;
 const box=bs[0].closest(".lesson"),ctx=ctx239(box);
 bs.forEach(b=>{b.dataset.h239=1;if(b.classList.contains("open"))return;const w=b.textContent;let any="";
  let left=3;const h=w.split(/(\s+)/).map(p=>{if(/^\s+$/.test(p)||!p)return esc(p);const n=Math.min(left,hint239(p,ctx));left-=n;if(n){any+=(any?" … ":"")+p.slice(0,n);return `<span class="hn239">${esc(p.slice(0,n))}</span>${esc(p.slice(n))}`}return esc(p)}).join("");
  if(any){b.innerHTML=h;b.setAttribute("aria-label",`Hidden word, starts with ${any}. Tap to show.`)}})}catch(e){}}
try{const _cs239=cardScreen;cardScreen=function(){const r=_cs239.apply(this,arguments);try{partial239()}catch(e){}return r}}catch(e){}

/* ---------- test list for Seth ---------- */
try{[
 {b:"b239",k:"chipfb239",t:"Chip feedback (turn it on first)",c:"Settings → Calculator chip feedback: On. Open Tools on this question, put 40 in b and 20 in h, Solve: both boxes go red and shake. Solve wrong again: tap the dashed row to fix them.",go:["q","mech4",2]},
 {b:"b239",k:"two239",t:"Two-step question in order",c:"With chip feedback on: Tools opens q = ½ρV² first (Step 1 of 2). Solve it right and a Step 2 button opens L = qS·CL with q filled in.",go:["q","aero-aerodynamics-2",0]},
 {b:"b239",k:"part239",t:"Hint letters in blanks (turn it on first)",c:"Settings → Hint letters in card blanks: On. Hidden words like “cubically” show their first letters; short or common words don't.",go:["lesson","mech4"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
