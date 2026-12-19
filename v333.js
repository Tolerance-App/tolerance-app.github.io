/* ===== v333 (2026-12-10): first run "Flow A" (docs/ONBOARDING_RESEARCH.md) =====
   Seth: "Let's redo the onboarding so it's actually clean." Decision (HANDOFF_2026-12-09): build Flow A.
   New installs (fresh176) and Settings -> Replay intro see 3 pages instead of 4:
     1 nozzle teaser (v302/v310, unchanged; the slider label reads "Drag to open the bell" and the thumb nudges once,
       never under reduced motion)
     2 "What do you want Tolerance to help with?"  one chip; "Get through a class" reveals "Which one?"
     3 "Here's your start": 3 course rows with a quiet reason, Engineering Basics as the free extra, "Change courses"
       (today's full Pick 3 list, kept as a hidden 4th pager page), the daily goal as one row of 4 chips, "Start lesson 1".
   "Which describes you?" is gone for new users (st.who stays unset; it only drove the pre-ticks). No exam answer.
   Answers write NEW add-only fields: st.why ("class"|"rusty"|"work"|"field"|"curious"|"other"), st.whyC (the class sub).
   Everything else is saved by the unchanged FR302.finish (picks, subj, goal, Keychain kcSync304, ob176, fr302...), and
   Keychain picks still win (kcApply302). Home shows one quiet line "For: Statics" when st.why is set.
   Look: variant by localStorage tol_var333 = "a" (default: tile grid + compact rows) | "b" (full-width list rows + cards).
   Minutes per XP are unmeasured, so the goal shows XP only. */

const V333={pages:["nz","why","start","pick"],why:null,whyC:null,pickFrom:2,allow:0,nud:0};
const vr333=()=>{try{return localStorage.getItem("tol_var333")=="b"?"b":"a"}catch(e){return"a"}};
const rm333=()=>{try{return matchMedia("(prefers-reduced-motion:reduce)").matches}catch(e){return false}};

/* ---------- the answers: what each really changes (research table) ---------- */
const WHY333=[
 ["class","Get through a class","Get through a class","One I'm taking now"],
 ["rusty","Brush up on fundamentals","Brush up on fundamentals","Gone rusty: statics, materials, calculus"],
 ["work","Feel less lost at work","Feel less lost at work","Or an internship: shop vocab, drawings"],
 ["field","Understand another field","Understand another field","Not mine. You choose the courses"],
 ["curious","Curious how things work","Curious how things work","Starts with Engineering Basics"],
 ["other","Something else","Something else","A good general start"]];
const CLS333=[["phys1a","Physics 1"],["calc1","Calculus I"],["calc2","Calculus II"],["calc3","Calculus III"],["diffeq","Differential equations"],["linalg","Linear algebra"],
 ["statics","Statics"],["mom","Mechanics of materials"],["ctrl","Controls"],["numm","Numerical methods"],["code","Programming"],["other","Another"]];
const NEAR333={phys1a:["calc1","statics"],calc1:["calc2","phys1a"],calc2:["calc1","calc3"],calc3:["calc2","diffeq"],diffeq:["calc3","linalg"],linalg:["calc2","numm"],
 statics:["mom","calc1"],mom:["statics","mech"],ctrl:["diffeq","elec"],numm:["calc2","code"],code:["cs","numm"]};
const DEF333=["mech","phys1a","calc1"];
function plan333(){const w=V333.why,c=V333.whyC;
 if(w=="class"){if(c&&c!="other"&&NEAR333[c])return{picks:[c].concat(NEAR333[c]),basics:false,goal:30};return{picks:DEF333,basics:false,goal:30}}
 if(w=="rusty")return{picks:["statics","mom","calc1"],basics:false,goal:10};
 if(w=="work")return{picks:["vocab","gdt","design"],basics:false,goal:10};
 if(w=="field")return{picks:[],basics:true,goal:10};
 if(w=="curious")return{picks:["aero","mech","phys1a"],basics:true,goal:10};
 return{picks:DEF333,basics:false,goal:30}}
function reason333(i,id){const w=V333.why,c=V333.whyC,cn=(CLS333.find(x=>x[0]==c)||[])[1];
 if(w=="class"&&c&&c!="other")return i==0?"Your class":"Goes with "+cn;
 return({rusty:"Fundamentals to refresh",work:"Common on the job",curious:"How machines and rockets work",field:"Your pick"})[w]||"A good starting set"}
function apply333(){const p=plan333(),L=p.picks.filter(has302);DEF333.forEach(x=>{if(L.length<3&&p.picks.length&&!L.includes(x)&&has302(x))L.push(x)});
 FR302.sel=new Set(L.slice(0,3));FR302.basics=!!p.basics&&has302(BASICS176);FR302.goal=p.goal;kcApply302()}
FR302.setWhy=function(k){V333.why=k;if(k!="class")V333.whyC=null;
 if(k=="class"&&!V333.whyC)FR302.sel=new Set();else apply333();FR302.paint("why",1);FR302.paint("pick");FR302.paint("start");FR302.foot();
 if(k=="class"&&!V333.whyC)setTimeout(()=>{const e=document.getElementById("w333c");if(e)e.scrollIntoView({block:"nearest",behavior:rm333()?"auto":"smooth"})},60)};
FR302.setWhyC=function(c){V333.whyC=c;apply333();FR302.paint("why",1);FR302.paint("pick");FR302.paint("start");FR302.foot()};
FR302.change=function(){V333.pickFrom=FR302.i;V333.allow=1;FR302.go(3);V333.allow=0};

/* ---------- pages ---------- */
function why333(){const v=vr333(),cls=V333.why=="class";
 const chips=cls?`<div class="w3-which" id="w333c"><p class="w3-lab">Which one?</p><div class="w3-pills" role="radiogroup" aria-label="Which class">${CLS333.map(([id,n])=>{const on=V333.whyC==id;return `<button class="w3-pill" role="radio" aria-checked="${on}" onclick="FR302.setWhyC('${id}')">${E302(n)}</button>`}).join("")}</div></div>`:"";
 const one=w=>{const on=V333.why==w[0];
  return v=="a"?`<button class="w3-tile" role="radio" aria-checked="${on}" onclick="FR302.setWhy('${w[0]}')">${E302(w[1])}${on?`<span class="w3-bd">${ICX302("check")}</span>`:""}</button>`
   :`<button class="w3-li" role="radio" aria-checked="${on}" onclick="FR302.setWhy('${w[0]}')"><span class="w3-lt">${E302(w[2])}<small>${E302(w[3])}</small></span><span class="w3-rad">${on?ICX302("check"):""}</span></button>`};
 return `<h1>What do you want Tolerance to help with?</h1><p class="f-sub">Pick one. It sets up your first courses.</p>
 ${v=="a"?`<div class="w3-grid" role="radiogroup" aria-label="What you want help with">${WHY333.map(one).join("")}</div>${chips}`
 :`<div class="w3-list" role="radiogroup" aria-label="What you want help with">${WHY333.map(w=>one(w)+(w[0]=="class"?chips:"")).join("")}</div>`}`}
function start333(){const v=vr333(),L=kcL302(),sel=[...FR302.sel],B=sub302(BASICS176),hasB=B&&has302(B.id);
 const rows=sel.map((id,i)=>{const s=sub302(id);if(!s)return"";const n=LS.filter(l=>l.sub==id).length,why=L.includes(id)?"Picked on this iPhone before":reason333(i,id);
  return v=="a"?`<div class="w3-row${i==0&&!FR302.basics?" w3-first":""}"><span class="w3-ic">${sIcon(s)}</span><span class="w3-gr"><b>${E302(s.n)}</b><small>${E302(why)}</small></span><span class="w3-n">${n} lessons</span></div>`
   :`<div class="w3-card${i==0&&!FR302.basics?" w3-first":""}"><span class="w3-ic">${sIcon(s)}</span><span class="w3-gr"><b>${E302(s.n)}</b><small>${E302(why)}</small><small class="w3-m">${n} lessons${i==0&&!FR302.basics?" · lesson 1 starts here":""}</small></span></div>`}).join("");
 const bas=hasB?`<button class="w3-bas${v=="b"?" w3-cardb":""}" role="checkbox" aria-checked="${FR302.basics}" onclick="FR302.tog('${BASICS176}')"><span class="w3-ic">${sIcon(B)}</span><span class="w3-gr"><b>${E302(B.n)}</b><small><b class="w3-fr">Free extra</b> · ${FR302.basics?"lesson 1 starts here":"add it before lesson 1"}</small></span><span class="w3-tick">${FR302.basics?ICX302("check"):""}</span></button>`:"";
 return `<h1>Here's your start</h1><p class="f-sub">${L.length>=3?"Your free courses stay the same on this iPhone.":"Three courses, picked from your answer."}</p>
 ${FR302.replay?`<p class="f-note">A replay: your courses stay as they are.</p>`:""}
 <div class="w3-rows w3-${v}">${rows}${bas}</div>
 ${L.length>=3?"":`<button class="w3-link" onclick="FR302.change()">Change courses</button>`}
 <p class="w3-lab">Daily goal</p>
 <div class="w3-goals" role="radiogroup" aria-label="Daily goal">${GOALS302.map(([g,n])=>{const on=FR302.goal==g;return `<button class="w3-g" role="radio" aria-checked="${on}" onclick="FR302.setGoal(${g})"><b>${g}</b><small>${E302(n)}</small>${on?`<span class="w3-bd">${ICX302("check")}</span>`:""}</button>`}).join("")}</div>
 <p class="w3-hint">XP a day. Change it any time.</p>`}
function pick333(){return pick302().replace(/<p class="f-lab">Suggested for you<\/p><div class="f-rows"><\/div>/,"")}
BUILD302.why=why333;BUILD302.start=start333;BUILD302.pick=pick333;

/* ---------- pager wiring ---------- */
try{const _p=FR302.paint;FR302.paint=function(p,k){return _p.call(this,p=="goal"?"start":p,k)};
 const _g=FR302.go;FR302.go=function(i,anim){let t=Math.max(0,Math.min(3,i));
  if(t==3&&!V333.allow)t=2;
  if(t==2&&FR302.i<2&&FR302.sel.size<3&&!FR302.replay){V333.pickFrom=1;t=3}
  if(t==2&&FR302.i==3&&FR302.sel.size<3&&!FR302.replay)t=1;
  if(t==2)FR302.paint("start");
  return _g.call(this,t,anim)}}catch(e){}
FR302.top=function(){const t=document.getElementById("fr302top");if(!t)return;const i=FR302.i,d=Math.min(i,2),back=i==3?V333.pickFrom:i-1;
 t.innerHTML=(i?`<button class="f-back" aria-label="Back" onclick="FR302.go(${back})">${ICX302("back")}</button>`:"")+
  `<div class="f-dots" role="img" aria-label="Step ${d+1} of 3">${[0,1,2].map(k=>`<i class="${k==d?"f-on":k<d?"f-done":""}"></i>`).join("")}</div>`+
  (FR302.replay?`<button class="f-x" aria-label="Close" onclick="FR302.quit()">${ICX302("x")}</button>`:"")};
FR302.can=function(){const p=FR302.pages[FR302.i];
 if(p=="nz")return typeof FR302.ans_=="number";
 if(p=="why")return !!FR302.replay||!!V333.why&&(V333.why!="class"||!!V333.whyC);
 return FR302.replay&&p=="start"?true:(FR302.sel.size==3&&!kcPend302())};
FR302.foot=function(){const f=document.getElementById("fr302foot");if(!f)return;const p=FR302.pages[FR302.i],n=FR302.sel.size;let lab="Continue";
 if(p=="pick"&&n!=3)lab=`Pick ${3-n} more`;else if(p=="start")lab=FR302.replay?"Back to Settings":"Start lesson 1";
 f.innerHTML=`<button class="fr-btn" ${FR302.can()?"":"disabled"} onclick="FR302.next()">${lab}</button>`};
FR302.next=function(){if(!FR302.can())return;const p=FR302.pages[FR302.i];if(p=="start")return FR302.finish();FR302.go(p=="pick"?2:FR302.i+1)};
/* the one place an answer is saved: before the unchanged finish, only for a real new install */
try{const _f=FR302.finish;FR302.finish=function(){
 let mine=false;try{mine=!FR302.replay&&!FR302.busy&&!!V333.why&&FR302.sel.size==3&&fresh176()&&!kcPend302()}catch(e){}
 if(mine){st.why=V333.why;if(V333.why=="class"&&V333.whyC)st.whyC=V333.whyC}
 const r=_f.apply(this,arguments);
 try{if(mine&&!st.fr302){delete st.why;delete st.whyC}}catch(e){}return r}}catch(e){}
try{const _s=FR302.start;FR302.start=function(replay){FR302.pages=V333.pages.slice();Object.assign(V333,{why:null,whyC:null,pickFrom:2,allow:0,nud:0});
 _s.apply(this,arguments);
 try{const el=document.getElementById("fr302");if(el)el.classList.add("v333"+vr333());
  if(replay&&st.why&&WHY333.some(w=>w[0]==st.why)){V333.why=st.why;V333.whyC=st.whyC||null}
  FR302.paint("why");FR302.paint("start");
  const l=document.getElementById("fr302l");if(l)l.textContent="Drag to open the bell";
  const r=document.getElementById("fr302r");if(r){const stop=()=>{V333.nud=2;const q=document.getElementById("fr302l");if(q)q.textContent="How wide the bell opens"};r.addEventListener("pointerdown",stop,{passive:true});r.addEventListener("input",stop)}
  nudge333();
  if(typeof kcLoad304=="function")kcLoad304().then(()=>{if(up302()){kcApply302();FR302.paint("pick");FR302.paint("start");FR302.foot()}}).catch(()=>{})}catch(e){}
 FR302.top();FR302.foot()}}catch(e){}

/* one nudge of the thumb on page 1: 9x -> 20x -> 9x over about a second; never with reduced motion, never after a touch */
function nudge333(){if(rm333()||V333.nud)return;V333.nud=1;const t0=performance.now()+1100,D=1000,A=11,base=FR302.sl;
 const tick=n=>{if(V333.nud!=1||!up302())return;if(n<t0)return requestAnimationFrame(tick);
  const k=Math.min(1,(n-t0)/D),v=Math.round(base+A*Math.sin(Math.PI*k)),r=document.getElementById("fr302r");
  if(FR302.sl!=v){FR302.setSl(v);if(r)r.value=v}
  if(k<1)requestAnimationFrame(tick);else V333.nud=3};
 requestAnimationFrame(tick)}

/* ---------- Home: one quiet line from the answer ---------- */
function line333(){try{const w=st.why;if(!w)return"";if(w=="class"){const c=(CLS333.find(x=>x[0]==st.whyC)||[])[1];return c&&st.whyC!="other"?"For: "+c:""}
 return({rusty:"For: a refresher",work:"For: work",field:"For: a new field",curious:"For: curiosity"})[w]||""}catch(e){return""}}

/* ---------- CSS ---------- */
try{const s=document.createElement("style");s.id="css333";s.textContent=`
#fr302 h1{font-size:27px;line-height:1.18}
#fr302 .f-sub{margin:0 0 20px}
#fr302 .w3-lab{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--fa);margin:22px 0 10px}
#fr302 .w3-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#fr302 .w3-tile,#fr302 .w3-g{position:relative}
#fr302 .w3-bd{position:absolute;top:-7px;right:-6px;width:20px;height:20px;border-radius:50%;background:var(--blue);color:#0B0E13;display:grid;place-items:center;box-shadow:0 0 0 2px var(--bg)}
#fr302 .w3-bd svg{width:12px;height:12px;stroke-width:3.4}
#fr302 .w3-tile{min-height:72px;padding:12px 14px;border-radius:var(--r-card,16px);border:1px solid var(--line);background:var(--s1);text-align:left;font-weight:700;font-size:15.5px;line-height:1.25;cursor:pointer;display:flex;align-items:center;transition:border-color .15s,background .15s}
#fr302 .w3-list{display:flex;flex-direction:column;gap:10px}
#fr302 .w3-li{display:flex;align-items:center;gap:12px;width:100%;min-height:68px;padding:12px 14px 12px 16px;border-radius:var(--r-card,16px);border:1px solid var(--line);background:var(--s1);text-align:left;font-weight:700;font-size:16px;line-height:1.25;cursor:pointer;transition:border-color .15s,background .15s}
#fr302 .w3-lt{flex:1;min-width:0}
#fr302 .w3-lt small{display:block;margin-top:2px;color:var(--mu);font-weight:500;font-size:13px}
#fr302 .w3-rad{flex:none;width:24px;height:24px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;color:#0B0E13;transition:background .15s,border-color .15s}
#fr302 .w3-rad svg{width:16px;height:16px;stroke-width:3}
#fr302 [aria-checked="true"].w3-tile,#fr302 [aria-checked="true"].w3-li{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--s1))}
#fr302 [aria-checked="true"] .w3-rad{background:var(--blue);border-color:var(--blue)}
#fr302 .w3-which{margin:0;animation:w3in .25s ease both}
#fr302 .w3-list .w3-which{padding:2px 4px 6px}
#fr302 .w3-pills{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#fr302 .w3-pill{min-height:44px;padding:4px 10px;text-align:center;line-height:1.2;border-radius:22px;border:1px solid var(--line);background:var(--s1);font-weight:700;font-size:14.5px;cursor:pointer;transition:border-color .15s,background .15s}
#fr302 .w3-pill[aria-checked="true"]{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 14%,var(--s1));color:var(--tx)}
@keyframes w3in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
#fr302 .w3-rows{display:flex;flex-direction:column;gap:10px}
#fr302 .w3-row,#fr302 .w3-card,#fr302 .w3-bas{display:flex;align-items:center;gap:12px;width:100%;border:1px solid var(--line);background:var(--s1);text-align:left}
#fr302 .w3-row{min-height:60px;padding:9px 14px;border-radius:14px}
#fr302 .w3-card{min-height:80px;padding:12px 16px;border-radius:var(--r-card,16px);gap:14px}
#fr302 .w3-first{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 9%,var(--s1))}
#fr302 .w3-bas{min-height:60px;padding:9px 14px;border-radius:14px;border-style:dashed;cursor:pointer;margin-top:4px;font:inherit}
#fr302 .w3-bas.w3-cardb{min-height:68px;padding:12px 16px;border-radius:var(--r-card,16px);gap:14px}
#fr302 .w3-bas[aria-checked="true"]{border-style:solid;border-color:var(--blue);background:color-mix(in srgb,var(--blue) 9%,var(--s1))}
#fr302 .w3-gr{flex:1;min-width:0;display:block}
#fr302 .w3-gr b{display:block;font-size:16px;font-weight:700;line-height:1.25}
#fr302 .w3-card .w3-gr b{font-size:17px}
#fr302 .w3-gr small{display:block;margin-top:1px;color:var(--mu);font-weight:500;font-size:13px;line-height:1.3}
#fr302 .w3-gr small b.w3-fr{display:inline;font-size:inherit;color:var(--orange);font-weight:700}
#fr302 .w3-gr small.w3-m{margin-top:3px;color:var(--fa);font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px}
#fr302 .w3-ic{flex:none;display:grid;place-items:center}
#fr302 .w3-card .w3-ic{margin:0 2px}#fr302 .w3-card .w3-ic .sico{transform:scale(1.15)}
#fr302 .w3-n{flex:none;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12.5px;color:var(--fa)}
#fr302 .w3-tick{flex:none;width:22px;height:22px;color:var(--blue);display:grid;place-items:center}
#fr302 .w3-tick svg{width:20px;height:20px}
#fr302 .w3-link{display:block;margin:6px auto 0;min-height:44px;padding:0 16px;border:0;background:none;color:var(--blue);font-weight:700;font-size:15px;cursor:pointer}
#fr302 .w3-goals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
#fr302 .w3-g{min-height:60px;border-radius:12px;border:1px solid var(--line);background:var(--s1);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;transition:border-color .15s,background .15s}
#fr302 .w3-g b{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:18px;font-weight:700}
#fr302 .w3-g small{font-size:12px;color:var(--mu);font-weight:600}
#fr302 .w3-g[aria-checked="true"]{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,var(--s1))}
#fr302 .w3-g[aria-checked="true"] small{color:var(--tx)}
#fr302 .w3-hint{margin:10px 0 0;color:var(--fa);font-size:13px;text-align:center}
#fr302.v333b .w3-g{min-height:68px;border-radius:var(--r-card,16px)}
@media (max-width:340px){#fr302 h1{font-size:24px}#fr302 .w3-tile,#fr302 .w3-g{position:relative}
#fr302 .w3-bd{position:absolute;top:-7px;right:-6px;width:20px;height:20px;border-radius:50%;background:var(--blue);color:#0B0E13;display:grid;place-items:center;box-shadow:0 0 0 2px var(--bg)}
#fr302 .w3-bd svg{width:12px;height:12px;stroke-width:3.4}
#fr302 .w3-tile{font-size:14.5px;padding:10px 12px}#fr302 .w3-g b{font-size:16px}}
@media (prefers-reduced-motion:reduce){#fr302 .w3-which{animation:none}#fr302 .w3-tile,#fr302 .w3-li,#fr302 .w3-pill,#fr302 .w3-g{transition:none}}`;document.head.appendChild(s)}catch(e){}

/* Home has no day card any more (v252), so the line sits on the first unit's header, the card at the foot of Learn: "Unit 1 · For: Statics" */
try{const _l=learn;learn=function(){const r=_l.apply(this,arguments);
 try{const t=line333();if(t&&view=="learn"){const sm=document.querySelector("#u0 .ubar small");if(sm&&!sm.querySelector(".why333"))sm.insertAdjacentHTML("beforeend",` · <span class="why333">${esc(t)}</span>`)}}catch(e){}return r}}catch(e){}
