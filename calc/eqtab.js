/* ===== calc/eqtab.js (b363): the Equations list of the new Field calc screen (E-4, design/fieldcalc-clean/eq3.png) =====
   Used only by the new screen (calc/ui.js, behind FC2on()); loading this file changes nothing on its own.
   window.CalcEqTab = { mount(el, {onPick}), unmount(), map() }
   - el: a flex child that fills the space between the top of the screen and the bottom island. Inside it: a pinned
     search box (the one place the phone keyboard opens), row 1 chips (All + fields), row 2 chips (the picked field's
     courses, only when it has more than one), a one-line scope note while searching, and the list (the only scroller).
   - All: Recent (tol_fc64, equations solved lately) then From your lessons (topics of done lessons, newest first).
     A course: its topics with sticky headers and counts. Search looks inside the picked course (or field) and offers
     "Search all equations (n)"; results say which topic they are in.
   - The field -> course -> topic map comes from the data: a lesson points at EQB topic groups through LB30[l.id]
     (its questions' mapped equations, index.html) and l.eqs or BANK_OF[l.br] (the same links eqTopic30 uses, minus the
     whole-course SUBBANK fallback); its course is SUB[l.sub] and the course's field is fieldOf(course). A topic no
     lesson points at goes to an "Other" course in the field its EQG62 group (v62) belongs to.
   - onPick(eq) gets {n, f, v, k (topic key), t (topic name)} and returns true when it took the tap (b364: calc/ui.js puts
     the equation into the calculator line). Otherwise, the old way (fcOpen64, v64): the tools sheet with the solver for
     that equation. An equation the solver can't take (not in EQX) shows its variables instead.
   - b364: press and hold a row (500 ms) calls onHold(eq) (default: the old solver page), so another variable can be
     solved for; the click that follows the hold is dropped.
   - Rows are drawn in chunks: the first screenful at once, the rest a slice per frame. One haptic per tap (HAP266).
   No st fields, nothing stored (reads tol_fc64 only). */
(function(){
"use strict";
const ESC=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* the app's globals (top-level consts of index.html and the vNN layers), read when needed */
const G={LS:()=>typeof LS!=="undefined"?LS:[],SUB:()=>typeof SUB!=="undefined"?SUB:[],EQB:()=>typeof EQB!=="undefined"?EQB:{},
 LB30:()=>typeof LB30!=="undefined"?LB30:{},BANK_OF:()=>typeof BANK_OF!=="undefined"?BANK_OF:{},FO:()=>typeof FIELD_ORDER!=="undefined"?FIELD_ORDER:[],
 EQG:()=>typeof EQG62!=="undefined"?EQG62:[],EQX:()=>typeof EQX!=="undefined"?EQX:{},st:()=>typeof st!=="undefined"?st:null,
 fieldOf:s=>typeof fieldOf==="function"?fieldOf(s):(s.field||"")};
const CHIP={Mathematics:"Math"};     /* short chip labels; everything else as fieldOf() names it */
const GRPF={"Physics":"Physics","Math":"Mathematics","Mechanics and structures":"Mechanical","Machine design and manufacturing":"Mechanical",
 "Thermal and fluids":"Mechanical","Aerospace":"Aerospace","Electrical and sensing":"Electrical","Controls":"Electrical","Optimization and computing":"Computing"};
const FIRST=12, SLICE=40;            /* rows drawn at once, then per frame */

/* ---------- data ---------- */
let D=null,DKEY="";
function topicsOf(l,LB,BO,EQB){
 return [...new Set([...(LB[l.id]||[]),...(l.eqs||BO[l.br]||[])])].filter(k=>EQB[k])}
function build(){
 const LS=G.LS(),SUB=G.SUB(),EQB=G.EQB(),FO=G.FO(),EQG=G.EQG(),LB=G.LB30(),BO=G.BANK_OF();
 const key=LS.length+"|"+Object.keys(EQB).length;if(D&&DKEY===key)return D;
 const T={},C={},order=[];
 Object.keys(EQB).forEach(k=>{const g=EQB[k],t=String(g.t||k),m=/^(.+?)\s+—\s+(.+)$/.exec(t),seen=new Set(),eqs=[];
  (g.e||[]).forEach(([n,f,v])=>{if(seen.has(f))return;seen.add(f);n=String(n);f=String(f);v=String(v||"");
   eqs.push({n,f,v,k,t:m?m[2]:t,ln:n.toLowerCase(),lf:f.toLowerCase(),lv:v.toLowerCase(),lt:t.toLowerCase()})});
  T[k]={k,t,short:m?m[2]:t,eqs,courses:[]}});
 const fOf=s=>{let f="";try{f=G.fieldOf(s)}catch(e){}return f||"Across disciplines"};
 LS.forEach((l,i)=>{const s=SUB.find(x=>x.id===l.sub);if(!s)return;
  let c=C[s.id];if(!c){c=C[s.id]={id:s.id,n:s.n,field:fOf(s),topics:[],ix:SUB.indexOf(s)};order.push(s.id)}
  topicsOf(l,LB,BO,EQB).forEach(k=>{if(!c.topics.includes(k))c.topics.push(k)})});
 /* topics no lesson points at: an "Other" course in their EQG62 group's field */
 const used=new Set();Object.values(C).forEach(c=>c.topics.forEach(k=>used.add(k)));
 const grpOf={};EQG.forEach(([name,keys])=>(keys||[]).forEach(k=>{if(!grpOf[k])grpOf[k]=name}));
 Object.keys(T).forEach(k=>{if(used.has(k))return;const fld=GRPF[grpOf[k]]||"Across disciplines",id="other:"+fld;
  let c=C[id];if(!c){c=C[id]={id,n:"Other",field:fld,topics:[],ix:999,other:true};order.push(id)}c.topics.push(k)});
 Object.values(C).forEach(c=>{c.topics.forEach(k=>T[k].courses.push(c.id));c.eqN=c.topics.reduce((a,k)=>a+T[k].eqs.length,0)});
 const F={};order.forEach(id=>{const c=C[id];if(!c.topics.length)return;(F[c.field]=F[c.field]||{name:c.field,label:CHIP[c.field]||c.field,courses:[]}).courses.push(id)});
 const TOP=["Mechanical","Mathematics","Physics","Electrical"];
 const fo=n=>{if(TOP.includes(n))return TOP.indexOf(n)-10;if(n==="Start here")return 200;let i=FO.indexOf(n);if(i<0&&n==="Mathematics")i=FO.indexOf("Math");return i<0?99:i};
 const fields=Object.values(F).sort((a,b)=>fo(a.name)-fo(b.name));
 fields.forEach(f=>f.courses.sort((a,b)=>(C[a].other?1:0)-(C[b].other?1:0)||C[a].ix-C[b].ix));
 /* search index: one entry per (topic, equation) */
 const all=[];Object.values(T).forEach(t=>t.eqs.forEach(e=>all.push(e)));
 DKEY=key;return D={T,C,fields,all,F}}
function map(){const d=build();return d.fields.map(f=>({field:f.name,courses:f.courses.map(id=>{const c=d.C[id];return {id,course:c.n,topics:c.topics.length,eqs:c.eqN,over60:c.eqN>60}})}))}

/* ---------- state (kept across mounts while the app is open) ---------- */
const S={field:null,course:{},q:""};
let el=null,opts={},gen=0,raf=0,styled=false,onInput=null,onClick=null,onKey=null,onPD=null,onPU=null,held=0,hT=0;

/* ---------- formula: plain text as the old list keeps it, upright, x^2 / x1 set as super / subscript ---------- */
function fx(f){let h=ESC(f);
 h=h.replace(/\^\(([^()]{1,14})\)/g,"<sup>$1</sup>").replace(/\^(−?[0-9.]+|[A-Za-zα-ωΑ-Ω])/g,"<sup>$1</sup>");
 h=h.replace(/(^|[^A-Za-zα-ωΑ-Ω0-9_&;])([A-Za-zα-ωΑ-Ω])(\d{1,2})(?![\d.])/g,"$1$2<sub>$3</sub>");
 return h}

/* ---------- views ---------- */
function curCourse(d){const f=S.field&&d.F[S.field];if(!f)return null;let id=S.course[f.name];
 if(!id||!f.courses.includes(id)){id=bestCourse(d,f);S.course[f.name]=id}return d.C[id]}
function bestCourse(d,f){/* the course of the person's latest done lesson in this field, else the first */
 try{const st=G.st(),LS=G.LS(),at=st&&st.doneAt||{};const ids=Object.keys(at).sort((a,b)=>at[b]-at[a]);
  for(const id of ids){const l=LS.find(x=>x.id===id);if(l&&f.courses.includes(l.sub))return l.sub}}catch(e){}
 return f.courses[0]}
function recent(){try{const a=JSON.parse(localStorage.getItem("tol_fc64")||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}}
function doneTopics(d){const st=G.st(),LS=G.LS();if(!st||!st.done)return[];const at=st.doneAt||{},LB=G.LB30(),BO=G.BANK_OF(),EQB=G.EQB();
 const ls=LS.filter(l=>st.done[l.id]!==undefined).sort((a,b)=>(at[b.id]||0)-(at[a.id]||0));const out=[];
 ls.forEach(l=>topicsOf(l,LB,BO,EQB).forEach(k=>{if(!out.includes(k)&&d.T[k])out.push(k)}));return out}
function find(list,q){const W=q.toLowerCase().split(/\s+/).filter(Boolean);if(!W.length)return[];
 return list.map(e=>{let s=0;for(const w of W){const a=e.ln.includes(w),b=e.lf.includes(w),c=e.lv.includes(w),t=e.lt.includes(w);if(!(a||b||c||t))return null;
  s+=(a?(e.ln.startsWith(w)?4:3):0)+(b?2:0)+(c?1:0)+(t?1:0)}return [s,e]}).filter(Boolean).sort((x,y)=>y[0]-x[0]).map(x=>x[1])}
function dedupe(list){const seen=new Set();return list.filter(e=>{if(seen.has(e.f))return false;seen.add(e.f);return true})}
function scope(d){const c=curCourse(d);if(c)return {name:c.n,list:dedupe(c.topics.flatMap(k=>d.T[k].eqs))};
 return {name:null,list:dedupe(d.all)}}

/* items: ["h", title, count] | ["r", eq, showTopic] | ["n", html] */
function items(d){const it=[];
 if(S.q.trim()){const sc=scope(d),hits=find(sc.list,S.q),allN=sc.name?find(dedupe(d.all),S.q).length:hits.length;
  return {it:hits.map(e=>["r",e,true]),note:sc.name?`${hits.length} in ${ESC(sc.name)}`+(allN>hits.length||!hits.length?` <span class="fq-nw">· <button type="button" class="fq-all" data-act="all">Search all equations (${allN})</button></span>`:""):`${hits.length} ${hits.length==1?"match":"matches"}`,
   empty:hits.length?"":`Nothing matches “${ESC(S.q.trim())}”. Try a symbol (ρ, V), a word (stress, drag) or a topic.`}}
 const c=curCourse(d);
 if(c){c.topics.forEach(k=>{const t=d.T[k];it.push(["h",t.short,t.eqs.length]);t.eqs.forEach(e=>it.push(["r",e,false]))});return {it}}
 /* All */
 const byF={};d.all.forEach(e=>{if(!byF[e.f])byF[e.f]=e});
 const rec=recent().map(f=>byF[f]).filter(Boolean);
 if(rec.length){it.push(["h","Recent",rec.length]);rec.forEach(e=>it.push(["r",e,true]))}
 const dt=doneTopics(d);
 if(dt.length){it.push(["n",`<p class="fq-sec">From your lessons</p>`]);
  dt.slice(0,8).forEach(k=>{const t=d.T[k];it.push(["h",t.short,t.eqs.length]);t.eqs.forEach(e=>it.push(["r",e,false]))});
  if(dt.length>8)it.push(["n",`<p class="fq-tip">Pick a field above for the rest.</p>`])}
 if(!rec.length&&!dt.length)it.push(["n",`<p class="fq-tip">Pick a field above to browse its equations, or search. Equations you solve and the ones from lessons you finish show up here.</p>`]);
 return {it}}

function rowHTML(x,i){if(x[0]==="h")return `<div class="fq-h" role="heading" aria-level="3"><span>${ESC(x[1])}</span><span class="fq-n">${x[2]}</span></div>`;
 if(x[0]==="n")return x[1];
 const e=x[1];return `<button type="button" class="fq-row${e.f.length>=SMALL?" fq-sm":""}" data-i="${i}"><span class="fq-nm"><b>${ESC(e.n)}</b>${x[2]?`<small>${ESC(e.t)}</small>`:""}</span><span class="fq-f" aria-label="${ESC(e.f)}">${fx(e.f)}</span></button>`}

let IT=[];
function draw(){if(!el)return;const d=build(),list=el.querySelector(".fq-list"),me=++gen;if(raf){cancelAnimationFrame(raf);raf=0}
 const r=items(d);IT=r.it;
 const note=el.querySelector(".fq-note");note.innerHTML=r.note||"";note.hidden=!r.note;
 list.scrollTop=0;
 list.innerHTML=r.empty?`<p class="fq-tip">${r.empty}</p>`:"";put(list,0,FIRST);
 let at=FIRST;const step=()=>{raf=0;if(me!==gen||!el)return;const end=Math.min(IT.length,at+SLICE);
  put(list,at,end);at=end;if(at<IT.length)raf=requestAnimationFrame(step)};
 if(at<IT.length)raf=requestAnimationFrame(step)}
/* items a..b into the list: rows after a header go in that header's group (a chunk may continue the last group) */
function put(list,a,b){b=Math.min(b,IT.length);let h="",open=false;const last=list.lastElementChild;
 let i=a;if(i<b&&IT[i][0]!=="h"&&last&&last.classList.contains("fq-g")){let s="";for(;i<b&&IT[i][0]!=="h";i++)s+=rowHTML(IT[i],i);last.insertAdjacentHTML("beforeend",s)}
 for(;i<b;i++){const x=IT[i];if(x[0]==="h"){if(open)h+="</div>";h+=`<div class="fq-g">`;open=true}else if(x[0]==="n"&&open){h+="</div>";open=false}h+=rowHTML(x,i)}
 if(open)h+="</div>";if(h)list.insertAdjacentHTML("beforeend",h)}
/* a long formula is set a step smaller (by its length, no measuring); one too wide for the row's right side
   wraps under the name by flex-wrap (CSS), so drawing never waits on layout reads */
const SMALL=23;

function chips(){const d=build(),c1=el.querySelector(".fq-c1"),c2=el.querySelector(".fq-c2");
 c1.innerHTML=`<button type="button" class="fq-chip${S.field?"":" on"}" data-f="" aria-pressed="${!S.field}">All</button>`+
  d.fields.map(f=>`<button type="button" class="fq-chip${S.field===f.name?" on":""}" data-f="${ESC(f.name)}" aria-pressed="${S.field===f.name}">${ESC(f.label)}</button>`).join("");
 const f=S.field&&d.F[S.field];
 if(f&&f.courses.length>1){const cc=curCourse(d);c2.hidden=false;
  c2.innerHTML=f.courses.map(id=>`<button type="button" class="fq-chip fq-cc${cc&&cc.id===id?" on":""}" data-c="${ESC(id)}" aria-pressed="${!!(cc&&cc.id===id)}">${ESC(d.C[id].n)}</button>`).join("")}
 else{c2.hidden=true;c2.innerHTML=""}
 const inp=el.querySelector(".fq-q"),cc=curCourse(d);inp.placeholder="Search "+(cc?(f.courses.length>1?cc.n:(CHIP[f.name]||f.name)):"equations");
 [c1,c2].forEach(row=>{const on=row.querySelector(".on");if(!on||row.scrollWidth<=row.clientWidth)return;const rb=row.getBoundingClientRect(),ob=on.getBoundingClientRect();
  if(ob.left<rb.left+16)row.scrollLeft-=rb.left+16-ob.left;else if(ob.right>rb.right-16)row.scrollLeft+=ob.right-(rb.right-16)})}

function hap(){try{if(window.HAP266&&HAP266.fire)HAP266.fire("light",80)}catch(e){}}
function pickDefault(e){const EQX=G.EQX();
 if(!EQX[e.f])return false;
 try{if(!document.querySelector("#scrim .sheet"))fcTool64("calc");svOpen(e.f)}catch(x){}   /* = fcOpen64 (v64) */
 return true}
function openVars(btn,e){/* the solver can't take it: show its variables under the row */
 const nx=btn.nextElementSibling;if(nx&&nx.classList.contains("fq-vars")){nx.remove();btn.setAttribute("aria-expanded","false");return}
 btn.insertAdjacentHTML("afterend",`<p class="fq-vars">${ESC(e.v||"No variable notes for this one.")}</p>`);btn.setAttribute("aria-expanded","true")}

function mount(target,o){unmount();el=target;opts=o||{};css();build();
 el.classList.add("fq");
 el.innerHTML=`<div class="fq-top"><label class="fq-s"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>
 <input class="fq-q" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Search equations" value="${ESC(S.q)}">
 <button type="button" class="fq-x" data-act="clear" aria-label="Clear search"${S.q?"":" hidden"}>×</button></label>
 <div class="fq-c1 fq-row1" role="group" aria-label="Field"></div><div class="fq-c2 fq-row1" role="group" aria-label="Course" hidden></div>
 <p class="fq-note" hidden></p></div><div class="fq-list"></div>`;
 const inp=el.querySelector(".fq-q");
 onInput=()=>{S.q=inp.value;el.querySelector(".fq-x").hidden=!S.q;draw()};inp.addEventListener("input",onInput);
 onKey=ev=>{if(ev.key==="Escape"&&S.q){inp.value="";onInput()}else if(ev.key==="Enter")inp.blur()};inp.addEventListener("keydown",onKey);
 onClick=ev=>{const t=ev.target.closest("button");if(!t||!el.contains(t))return;
  if(t.dataset.f!==undefined){hap();S.field=t.dataset.f||null;chips();draw();return}
  if(t.dataset.c!==undefined){hap();const d=build(),f=d.F[S.field];if(f)S.course[f.name]=t.dataset.c;chips();draw();return}
  if(t.dataset.act==="clear"){hap();inp.value="";onInput();try{inp.focus({preventScroll:true})}catch(x){}return}
  if(t.dataset.act==="all"){hap();S.field=null;chips();draw();return}
  if(t.classList.contains("fq-row")){if(Date.now()-held<600){ev.preventDefault();return}hap();const eq=eqAt(t);if(!eq)return;
   if(opts.onPick&&opts.onPick(eq))return;
   if(!pickDefault(eq))openVars(t,eq)}};
 el.addEventListener("click",onClick);
 /* press and hold a row: the old solver page (b364) */
 onPD=ev=>{const t=ev.target.closest&&ev.target.closest(".fq-row");clearTimeout(hT);if(!t||!el.contains(t))return;const x0=ev.clientX,y0=ev.clientY;
  const mv=e=>{if(Math.hypot(e.clientX-x0,e.clientY-y0)>10){clearTimeout(hT);el.removeEventListener("pointermove",mv)}};el.addEventListener("pointermove",mv);
  hT=setTimeout(()=>{el&&el.removeEventListener("pointermove",mv);const eq=eqAt(t);if(!eq)return;held=Date.now();
   try{if(window.HAP266&&HAP266.fire)HAP266.fire("medium",0)}catch(e){}
   if(!(opts.onHold&&opts.onHold(eq))&&!pickDefault(eq))openVars(t,eq)},500)};
 onPU=()=>clearTimeout(hT);
 el.addEventListener("pointerdown",onPD);el.addEventListener("pointerup",onPU);el.addEventListener("pointercancel",onPU);
 el.addEventListener("contextmenu",onCtx);
 chips();draw();if(!warmed)setTimeout(warm,250)}
/* the click a long press leaves behind is dropped before anyone (v266's haptic) sees it */
addEventListener("click",e=>{try{if(Date.now()-held<700){e.stopImmediatePropagation();e.preventDefault();held=0}}catch(x){}},true);
function eqAt(t){const x=IT[+t.dataset.i];if(!x||x[0]!=="r")return null;const e=x[1];return {n:e.n,f:e.f,v:e.v,k:e.k,t:e.t}}
function onCtx(e){if(e.target.closest&&e.target.closest(".fq-row"))e.preventDefault()}
function unmount(){if(raf){cancelAnimationFrame(raf);raf=0}gen++;clearTimeout(hT);
 if(el){el.removeEventListener("click",onClick);el.removeEventListener("pointerdown",onPD);el.removeEventListener("pointerup",onPU);el.removeEventListener("pointercancel",onPU);el.removeEventListener("contextmenu",onCtx);const i=el.querySelector(".fq-q");if(i){i.removeEventListener("input",onInput);i.removeEventListener("keydown",onKey)}
  el.innerHTML="";el.classList.remove("fq")}el=null;IT=[]}

function css(){if(styled||document.getElementById("css-fq"))return;styled=true;const s=document.createElement("style");s.id="css-fq";s.textContent=`
.fq{display:flex;flex-direction:column;min-height:0;overflow:hidden;color:var(--tx)}
.fq,.fq *{font-style:normal}
.fq-top{flex:none;padding:8px 16px 0}
.fq-s{display:flex;align-items:center;gap:8px;height:48px;padding:0 6px 0 14px;border-radius:14px;border:1px solid var(--line);background:var(--s2);box-sizing:border-box}
.fq-s:focus-within{border-color:var(--blue)}
.fq-s svg{flex:none;width:18px;height:18px;fill:none;stroke:var(--mu);stroke-width:2;stroke-linecap:round}
.fq-q{flex:1;min-width:0;height:100%;border:0;background:transparent;color:var(--tx);font-family:inherit;font-size:16px;font-weight:500;line-height:1.2;outline:none;-webkit-appearance:none;appearance:none}
.fq-q::placeholder{color:var(--mu);opacity:1}
.fq-q::-webkit-search-cancel-button{display:none}
.fq-x{flex:none;width:44px;height:44px;border:0;border-radius:99px;background:transparent;color:var(--mu);font-size:22px;line-height:1}
.fq-row1{display:flex;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;margin:0 -16px;padding:8px 16px 0}
.fq-row1::-webkit-scrollbar{display:none}
.fq-row1[hidden]{display:none}
.fq-chip{flex:none;min-width:44px;height:40px;padding:0 16px;border-radius:99px;border:1px solid var(--line);background:transparent;color:var(--tx);font-family:inherit;font-size:15px;font-weight:600;line-height:1;white-space:nowrap;opacity:.86}
.fq-chip.on{background:var(--blue);border-color:var(--blue);color:#fff;opacity:1}
.fq-cc{font-size:14px;font-weight:500;padding:0 14px}
.fq-cc.on{background:var(--s3);border-color:color-mix(in srgb,var(--tx) 22%,var(--line));color:var(--tx);font-weight:600}
.fq-note{margin:10px 2px 0;font-size:14px;line-height:1.4;color:var(--mu)}
.fq-note[hidden]{display:none}
.fq-nw{white-space:nowrap}
.fq-all{border:0;background:transparent;padding:6px 2px;margin:-6px 0;color:var(--blue);font:inherit;min-height:40px}
.fq-list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:10px 16px 12px;margin-top:2px}
.fq-g{margin-top:6px}.fq-g:first-child{margin-top:0}
.fq-h{position:sticky;top:-10px;z-index:1;display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0;padding:9px 8px;border-radius:6px;
 background:color-mix(in srgb,var(--s2) 92%,var(--bg));color:var(--mu);font-family:inherit;font-size:12px;font-weight:700;line-height:1.25;letter-spacing:.07em;text-transform:uppercase}
.fq-n{flex:none;font-family:"JetBrains Mono",ui-monospace,monospace;letter-spacing:0}
.fq-sec{margin:14px 2px 6px;font-size:13px;font-weight:600;color:var(--mu)}
.fq-sec:first-child{margin-top:2px}
.fq-tip{margin:14px 4px;color:var(--mu);font-size:15px;line-height:1.45}
.fq-row{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;display:flex;flex-wrap:wrap;align-items:center;column-gap:14px;row-gap:3px;width:100%;min-height:56px;padding:9px 8px;border:0;border-bottom:1px solid var(--line);
 background:transparent;color:var(--tx);text-align:left;font-family:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.fq-row:active{background:var(--s2)}
.fq-nm{flex:1 1 55%;min-width:0;display:flex;flex-direction:column;gap:2px}
.fq-nm b{font-weight:600;font-size:16px;line-height:1.25}
.fq-nm small{font-size:13px;line-height:1.25;color:var(--mu);font-weight:500}
.fq-f{flex:0 1 auto;min-width:0;max-width:100%;overflow-wrap:anywhere;text-align:left;color:var(--tx);
 font:400 18px/1.3 "Times New Roman",Times,"STIX Two Text","Cambria",serif;font-style:normal}
.fq-f sup,.fq-f sub{font-size:.68em;line-height:0}
.fq-row.fq-sm .fq-f{font-size:15.5px}
.fq-vars{margin:0;padding:6px 8px 12px;border-bottom:1px solid var(--line);color:var(--mu);font-size:14px;line-height:1.45}
@media (max-height:700px){.fq-top{padding-top:6px}.fq-s{height:44px}.fq-row{min-height:52px}}
`;document.head.appendChild(s)}

/* build the map ahead, in an idle moment, so the first open is a draw only (the new screen calls it; also on its own
   a few seconds after load when the new Field calc is switched on) */
/* the glyph warm-up: the first layout of Greek letters, √, ∫, ² in the formula font finds and loads the fallback fonts,
   which measured 50 to 190 ms at 4x CPU on its own; setting every character once off screen, ahead, moves that out of the tap */
let warmed=false;
function glyphs(){if(warmed)return;warmed=true;try{const d=build(),set=new Set();d.all.forEach(e=>{for(const c of e.f+e.n)set.add(c)});css();
 const x=document.createElement("div");x.className="fq";x.setAttribute("aria-hidden","true");
 x.style.cssText="position:absolute;left:-9999px;top:0;width:300px;visibility:hidden;pointer-events:none;contain:strict;height:10px";
 const t=[...set].join("");x.innerHTML=`<span class="fq-f">${ESC(t)}<sup>${ESC(t)}</sup></span><b class="fq-nm">${ESC(t)}</b>`;
 document.body.appendChild(x);void x.firstChild.getBoundingClientRect().width;setTimeout(()=>x.remove(),0)}catch(e){}}
function warm(){if(warmed)return;const go=()=>{try{build();glyphs()}catch(e){}};if(window.requestIdleCallback)requestIdleCallback(go,{timeout:2000});else setTimeout(go,1)}
addEventListener("load",()=>setTimeout(()=>{try{if(typeof FC2on==="function"&&FC2on())warm()}catch(e){}},3000));
window.CalcEqTab={mount,unmount,map,warm,_state:S,
 _lost:()=>{const d=build();return Object.keys(d.T).filter(k=>!d.T[k].courses.length)}};   /* EQB groups in no course: must be [] */
})();
