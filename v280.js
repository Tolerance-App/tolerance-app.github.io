/* ===== v280 (2026-12-07): Learn and Lab from Seth's TestFlight form (docs/TESTFLIGHT_FORM_FEEDBACK.md) =====
   F10 Learn re-tap: tapping Learn while on Learn glides to your current lesson chip (same smooth scroll as before),
       centred between the top bar and the floating tab bar. No current chip (course done): the end card. toCur uses
       the same centre, so the "Continue" pill lands in the same place.
   F6  End of a course: "More lessons arrive as content is added" becomes an invitation with 2-3 courses to try
       (not started first; Basics, your own picks and the same field lead). Also shown when the whole course is done
       but Learn sits on an earlier section. Nothing left anywhere: a mixed review button.
   F12 Lesson chips: not done = a raised, unpressed button tinted with the unit colour (top highlight, ledge, engraved
       lock); done = pressed in (sits 3 px lower on a 3 px ledge) and filled. A lesson that just finished presses down
       when Learn opens (translate + opacity, 260 ms; reduced motion: none). Same size and place as before.
   F5  Lab course: the Lab opens on your Learn course each time you come to it from another tab; its header names the
       course with the course icon ("Same as Learn"). Switching to another course gives the picker an orange edge and a
       "<- <Learn course>" pill (one tap back); leaving the Lab tab resets it. Within one list a model shared by several lessons shows its beaker once; the other lessons
       stay listed ("Same model as ...").
   F7  The featured rocket nozzle card shows only in Aerospace and All courses (first run untouched: it uses intro177).
   F14 Lab rows: the model is the main action (whole row + a 56 px beaker tile); the lesson is a small "Lesson" link.
   F16 Beaker: liquid clipped to the glass with a clean meniscus, level = progress (empty, tried 40 %, done full);
       the tile goes from dark unit tint (not tried) to solid unit colour (done). "Tried" = model opened on this
       device (localStorage tol_lab280, never in st). */

/* ---------- shared ---------- */
const V280={fresh:null,tried:null};
function tried280(){if(V280.tried)return V280.tried;let a=[];try{a=JSON.parse(localStorage.getItem("tol_lab280")||"[]")}catch(e){}V280.tried=new Set(Array.isArray(a)?a:[]);return V280.tried}
function try280(k){try{const s=tried280();if(s.has(k))return;s.add(k);localStorage.setItem("tol_lab280",JSON.stringify([...s].slice(-2000)))}catch(e){}}

/* ---------- F10: Learn re-tap lands on the current chip ---------- */
function curTop280(){const c=$("#curnode");if(!c)return null;
 const n=c.querySelector(".node")||c,r=n.getBoundingClientRect(),b=c.querySelector(".bubble");
 const vt=b?Math.min(r.top,b.getBoundingClientRect().top):r.top-12,vb=r.bottom+16;  /* bubble on top, ring + ledge below */
 const tb=$("header.topbar"),top=tb?tb.getBoundingClientRect().bottom:0;
 let bot=innerHeight;const bar=document.querySelector(".isl254")||document.querySelector(".nav .tab.on");
 if(bar){const q=bar.getBoundingClientRect();if(q.top>innerHeight/2)bot=q.top}
 const max=document.documentElement.scrollHeight-innerHeight;
 return Math.max(0,Math.min(max,Math.round(scrollY+(vt+vb)/2-(top+bot)/2)))}
function glide280(){const t=curTop280();const beh=reduced()?"auto":"smooth";
 if(t!=null){scrollTo({top:t,behavior:beh});return}
 const e=$(".end280");if(e){const tb=$("header.topbar"),h=tb?tb.getBoundingClientRect().bottom:0;scrollTo({top:Math.max(0,scrollY+e.getBoundingClientRect().top-h-12),behavior:beh});return}
 scrollTo({top:0,behavior:beh})}
try{toCur=function(){glide280()}}catch(e){}
try{addEventListener("click",e=>{try{
 const b=e.target.closest&&e.target.closest(".nav .tab");if(!b)return;
 const k=b.dataset.tab||(b.getAttribute("onclick")||"").replace(/\(.*$/,"");
 if(k=="lab"&&view!="lab"&&view!="labdemo"){LABSUB=null;return}   /* F5: the Lab opens on the Learn course */
 if(k!="learn"||view!="learn"||!b.classList.contains("on"))return;
 e.preventDefault();e.stopPropagation();   /* stops v170's scroll-to-top and the re-render; so give v266's one tap haptic here */
 try{if(e.isTrusted&&window.HAP266&&HAP266.fire)HAP266.fire("light",80)}catch(x){}
 glide280()
}catch(x){}},true)}catch(e){}

/* ---------- F6: end of the path leads on ---------- */
function sugg280(cur){const n=id=>LS.filter(l=>l.sub==id),dn=id=>n(id).filter(isDone).length;
 const lv=id=>{const a=n(id).slice(0,4);return a.reduce((s,l)=>s+l.lv,0)/(a.length||1)};
 const fo=s=>{const i=FIELD_ORDER.indexOf(fieldOf(s));return i<0?99:i};
 const c=SUB.filter(s=>s.id!=cur.id&&n(s.id).length>=4&&dn(s.id)<n(s.id).length);
 const fresh=c.filter(s=>!dn(s.id)),pool=fresh.length>=2?fresh:c,cf=fieldOf(cur),mine=st.subj||[];
 const key=s=>[s.id==BASICS176?0:1,mine.includes(s.id)?0:1,fieldOf(s)==cf?0:1,Math.round(lv(s.id)*2),fo(s),SUB.indexOf(s)];
 return pool.slice().sort((a,b)=>{const x=key(a),y=key(b);for(let i=0;i<x.length;i++)if(x[i]!=y[i])return x[i]-y[i];return 0}).slice(0,3)}
function end280(){const box=$(".nextsec");if(!box||view!="learn")return;const sub=curSub();if(!sub)return;
 let T,si;try{T=tree(sub.id);si=secIndex(T,sub.id)}catch(e){return}
 const all=LS.filter(l=>l.sub==sub.id),done=all.length&&all.every(isDone),last=si>=T.length-1;
 if(!last&&!done)return;
 const sg=sugg280(sub);
 const row=s=>{const ls=LS.filter(l=>l.sub==s.id),d=ls.filter(isDone).length;
  return `<button class="subrow" onclick="openCourse(${SUB.indexOf(s)})">${sIcon(s)}<span class="grow"><b>${esc(s.n)}</b><small>${d?`${d} of ${ls.length} done`:`${ls.length} lessons`} · ${esc(fieldOf(s))}</small></span>${IC.chevR}</button>`};
 const head=done?`<small>You finished ${esc(sub.n)}</small>`:`<small>Last section of ${esc(sub.n)}</small>`;
 const body=sg.length?`<b>${done?"Try another course next":"Then try another course"}</b><div class="sublist">${sg.map(row).join("")}</div>`
  :`<b>You've done every lesson we have so far</b><button class="btn" onclick="practice(true)">Keep it fresh with mixed review</button>`;
 box.classList.add("end280");
 box.innerHTML=head+body+(T.length>1?`<button class="btn ghost sm" onclick="sections()">See all sections</button>`:"")}

/* ---------- F12: a finished lesson presses its chip ---------- */
try{const _fin280=finishSession;finishSession=function(){const was=new Set(Object.keys(st.done||{}));const r=_fin280.apply(this,arguments);
 try{const nw=Object.keys(st.done||{}).filter(k=>!was.has(k));if(nw.length)V280.fresh={ks:nw.slice(0,12),t:Date.now()}}catch(e){}return r}}catch(e){}
function press280(){const f=V280.fresh;if(!f||view!="learn")return;
 if(Date.now()-f.t>10*60e3||reduced()){V280.fresh=null;return}
 const hit=[...document.querySelectorAll(".path .node.done[data-ix]")].filter(b=>{const n=NODES[+b.dataset.ix];return n&&f.ks.includes(n.k=="l"?n.l.id:n.u.rk)});
 if(!hit.length)return;V280.fresh=null;
 hit.forEach(b=>b.classList.add("fresh280"));
 setTimeout(()=>requestAnimationFrame(()=>hit.forEach(b=>{b.classList.add("go280");b.classList.remove("fresh280");setTimeout(()=>b.classList.remove("go280"),420)})),520)}

try{const _le280=learn;learn=function(){const r=_le280.apply(this,arguments);
 try{end280()}catch(e){}try{press280()}catch(e){}
 setTimeout(()=>{try{if(view=="learn"&&!$(".end280"))end280()}catch(e){}},90);return r}}catch(e){}

/* ---------- F5 + F7: Lab header and the nozzle ---------- */
function labBack280(){LABSUB=null;lab();scrollTo(0,0)}
try{const _lab280=lab;lab=function(){const r=_lab280.apply(this,arguments);
 try{const bar=$(".pad .labbar"),L=curSub(),c=labCur();
  if(bar&&L){const sp=bar.querySelector(".labsel span"),nm=sp?sp.textContent:labName(),s=SUB.find(x=>x.id==c),away=LABSUB!=null&&c!=L.id;
   bar.classList.add("lb280");
   bar.innerHTML=`<button class="labsel${away?" away280":""}" onclick="labPick()" aria-label="Lab shows ${esc(nm)}. Choose another course">${s?sIcon(s):`<span class="sico al280">${IC.flask}</span>`}<span>${esc(nm)}</span>${IC.chevD}</button>`+
    (away?`<button class="lbk280" onclick="labBack280()" aria-label="Back to ${esc(L.n)}, your Learn course">${IC.back}<span>${esc(L.n)}</span></button>`:`<span class="lbn280">Same as Learn</span>`)}
  const nz=$(".nzfeat177");if(nz&&c!="aero"&&c!="all")nz.remove()}catch(e){}return r}}catch(e){}
/* v247's Lab tip mentions "the rocket nozzle above": only true in Aerospace / All courses */
try{const _co280=coach176;coach176=function(steps){try{const c=labCur();if(Array.isArray(steps)&&c!="aero"&&c!="all")arguments[0]=steps.map(s=>s&&typeof s.p=="string"&&/rocket nozzle above/.test(s.p)?Object.assign({},s,{p:s.p.replace(/\s*The rocket nozzle above is a featured one to try\./,"")}):s)}catch(e){}return _co280.apply(this,arguments)}}catch(e){}

/* ---------- F14 + F16: rows and beakers ---------- */
const P280="M9.5 3h5M10.5 3v5.2L5.6 17.4A2.4 2.4 0 0 0 7.7 21h8.6a2.4 2.4 0 0 0 2.1-3.6L13.5 8.2V3";
let BK280=0;
function bk280(p){const id="bk280c"+(++BK280);let liq="";
 if(p>0){const y=+(20.6-p*(20.6-9.6)).toFixed(2);  /* full = just under the neck */
  liq=`<g clip-path="url(#${id})"><path class="lq280" d="M0 ${y-.45}Q12 ${y+.55} 24 ${y-.45}V24H0z"/><path class="mn280" d="M0 ${y-.45}Q12 ${y+.55} 24 ${y-.45}"/></g>`}
 return `<svg class="i bk280" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="${id}"><path d="M10.5 3v5.2L5.6 17.4A2.4 2.4 0 0 0 7.7 21h8.6a2.4 2.4 0 0 0 2.1-3.6L13.5 8.2V3z"/></clipPath></defs>${liq}<path class="gls280" d="${P280}"/></svg>`}
function rows280(){const box=$("#labres");if(!box)return;const q=(LABQ||"").trim();let seen={};
 [...box.children].forEach(el=>{if(el.classList.contains("fieldh")){seen={};return}if(!el.classList.contains("labu"))return;
  el.querySelectorAll(":scope > .labrow").forEach(row=>{try{fix280(row,seen,q)}catch(e){}})})}
function fix280(row,seen,q){if(row.classList.contains("r280"))return;row.classList.add("r280");
 const go=row.querySelector(".labgo"),f=row.querySelector(".labflask");if(!go)return;
 const m=/startId\('([^']+)'\)/.exec(go.getAttribute("onclick")||""),L=m&&LS.find(l=>l.id==m[1]);
 if(!f){row.classList.add("nom280");return}
 const fo=f.getAttribute("onclick")||"",mo=/labOpen\('([^']+)'\)/.exec(fo),mx=/labX39\('([^']+)'\)/.exec(fo);
 const title=(go.querySelector("b")||{}).textContent||"";
 if(L&&mo){const d=lessonDemo(L);
  if(d&&!q&&seen[d]){f.remove();row.classList.add("nom280");const sm=go.querySelector("small");if(sm)sm.textContent=`${L.qs.length} question${L.qs.length>1?"s":""} · same model as “${seen[d]}”`;return}
  if(d)seen[d]=title}
 const lk=row.classList.contains("lk204"),done=!!(L&&isDone(L)),tr=L?tried280().has(L.id):mx?tried280().has("x:"+mx[1]):false;
 const p=done?1:tr?.4:0;row.classList.add(done?"t2":tr?"t1":"t0");
 if(!lk){f.innerHTML=bk280(p);f.classList.remove("bk237")}
 f.setAttribute("aria-label",`Open the model: ${title}${done?" (lesson done)":tr?" (tried)":""}`);
 go.setAttribute("onclick",fo);go.setAttribute("aria-label",`Open the model: ${title}`);
 if(L&&mo){row.classList.add("hasl280");const sm=go.querySelector("small");if(sm)sm.remove();
  const ck=go.querySelector(":scope > svg");if(ck)ck.remove();
  go.insertAdjacentHTML("afterend",`<button class="lsn280" onclick="startId('${esc(L.id)}')" aria-label="Start the lesson: ${esc(title)}">${IC.book}<span>${done?"Lesson done":"Lesson"} · ${L.qs.length} question${L.qs.length>1?"s":""}</span></button>`)}}
try{const _lr280=labRender;labRender=function(){const r=_lr280.apply(this,arguments);try{rows280()}catch(e){}return r}}catch(e){}
try{const _lo280=labOpen;labOpen=function(id){const r=_lo280.apply(this,arguments);try{if(view=="labdemo")try280(id)}catch(e){}return r}}catch(e){}
try{const _lx280=labX39;labX39=function(id){const r=_lx280.apply(this,arguments);try{if(view=="labdemo")try280("x:"+id)}catch(e){}return r}}catch(e){}

/* ---------- CSS ---------- */
try{const s=document.createElement("style");s.id="css280";s.textContent=`
/* F12 chips: raised = not done, pressed = done */
.path .node.lock:not(.pw176){background:color-mix(in srgb,var(--uc) 22%,#545C68);color:color-mix(in srgb,var(--uc) 22%,#1A1F27);
 box-shadow:0 6px 0 color-mix(in srgb,var(--uc) 30%,#151920),inset 0 2px 0 rgba(255,255,255,.16),inset 0 -2px 0 rgba(0,0,0,.10)}
.path .node.lock:not(.pw176) .i{opacity:.8}
.path .node.avail{background:color-mix(in srgb,var(--uc) 16%,var(--s2));box-shadow:0 6px 0 color-mix(in srgb,var(--uc) 45%,#000),inset 0 0 0 3px var(--uc),inset 0 5px 0 rgba(255,255,255,.08)}
.path .node.cur{box-shadow:0 6px 0 var(--ucd),inset 0 3px 0 rgba(255,255,255,.28)}
.path .node.done{translate:0 3px;box-shadow:0 3px 0 var(--ucd),inset 0 4px 0 rgba(0,0,0,.18)}
.path .node.done:active{transform:translateY(2px);box-shadow:0 1px 0 var(--ucd),inset 0 4px 0 rgba(0,0,0,.18)}
[data-theme=light] .path .node.lock:not(.pw176){background:color-mix(in srgb,var(--uc) 9%,#FFFFFF);color:color-mix(in srgb,var(--uc) 35%,#6B7480);
 box-shadow:0 6px 0 color-mix(in srgb,var(--uc) 25%,#66707C),inset 0 0 0 2px color-mix(in srgb,var(--uc) 25%,#66707C),inset 0 3px 0 #fff}
.path .node.fresh280{translate:0 0}
.path .node.fresh280::after{content:"";position:absolute;inset:0;border-radius:50%;background:color-mix(in srgb,var(--uc) 22%,#545C68);opacity:1}
[data-theme=light] .path .node.fresh280::after{background:color-mix(in srgb,var(--uc) 9%,#FFFFFF)}
.path .node.fresh280 .i{scale:.6}
.path .node.go280{transition:translate .26s var(--sp-snap,ease-out),transform var(--sp-snap-t,.2s) var(--sp-snap,ease-out)}
.path .node.go280 .i{transition:scale .26s var(--sp-snap,ease-out)}
.path .node.go280::after{content:"";position:absolute;inset:0;border-radius:50%;background:color-mix(in srgb,var(--uc) 22%,#545C68);opacity:0;transition:opacity .2s ease-out}
[data-theme=light] .path .node.go280::after{background:color-mix(in srgb,var(--uc) 9%,#FFFFFF)}
@media (prefers-reduced-motion:reduce){.path .node.go280,.path .node.go280 .i,.path .node.go280::after{transition:none}}
/* F6 end card */
.nextsec.end280{text-align:left}
.end280>small{display:block}
.end280>b{margin:2px 0 12px}
.end280 .sublist{gap:8px;margin:0 0 12px}
.end280 .subrow{background:var(--s2);min-height:56px;text-align:left}
.end280 .subrow .grow{flex:1;min-width:0}
.end280 .subrow small{display:block}
.end280 .subrow>.i{color:var(--mu);width:18px;height:18px}
.end280 .btn.sm{width:100%;min-height:44px}
/* F5 Lab header */
.labbar.lb280{display:flex;align-items:center;gap:12px;margin:2px 0 12px;min-height:48px}
.lb280 .labsel{min-height:48px;padding:6px 12px 6px 8px;gap:10px}
.lb280 .labsel .sico{width:32px;height:32px;border-radius:8px}
.lb280 .labsel .sico .i{width:19px;height:19px;color:#0E1115}
.lb280 .labsel .sico.al280{background:var(--s3)}
.lb280 .labsel .sico.al280 .i{color:var(--blue)}
.lb280 .labsel.away280{border-color:var(--orange)}
.lbn280{font-size:13px;font-weight:600;color:var(--mu)}
.lbk280{display:flex;align-items:center;gap:4px;min-height:48px;padding:0 14px 0 10px;border-radius:999px;background:color-mix(in srgb,var(--blue) 14%,transparent);color:var(--blue);font-size:14px;font-weight:700;white-space:nowrap;max-width:46%;overflow:hidden}
.lbk280 span{overflow:hidden;text-overflow:ellipsis}
.lbk280 .i{flex:none;width:16px;height:16px}
[data-theme=light] .lbk280{color:#1F5FCC}
/* F14 rows: the model leads */
.labrow.r280{position:relative;display:flex;align-items:center;gap:12px;padding:8px;margin-bottom:8px;background:var(--s1);border:1px solid var(--line);border-radius:calc(var(--r-card,16px)*var(--k253,1))}
.labrow.r280:hover{background:var(--s1)}
.labrow.r280 .labgo{flex:1;min-width:0;min-height:56px;padding:4px 0 4px 4px;gap:8px;background:none;border:0;border-radius:calc(var(--r-card,16px)*var(--k253,1) - 8px)}
.labrow.r280 .labgo:hover{background:none}
.labrow.r280 .labgo .lv{width:22px;flex:none}
.labrow.r280 .labgo b{font-size:15px;line-height:1.3}
.labrow.r280.hasl280 .labgo{align-items:flex-start;padding:6px 0 36px 4px}
.labrow.r280.hasl280 .labgo .lv{padding-top:2px}
.labrow.r280.nom280{padding:6px 8px}
.labrow.r280.nom280 .labgo{min-height:44px}
.lsn280{position:absolute;left:42px;bottom:8px;height:32px;display:flex;align-items:center;gap:6px;padding:0 10px 0 0;color:var(--mu);font-size:13px;font-weight:600;background:none;border:0;z-index:1}
.lsn280::after{content:"";position:absolute;left:-6px;right:-4px;top:-2px;bottom:-10px}
.lsn280{max-width:calc(100% - 118px)}
.lsn280 span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lsn280 .i{width:15px;height:15px;flex:none}
.lsn280:active{opacity:.6}
.labrow.r280 .labflask{flex:none;align-self:center;width:56px;height:56px;border:0;border-radius:calc(var(--r-card,16px)*var(--k253,1) - 8px)}
/* F16 beaker: not tried -> tried -> done */
.labrow.r280:not(.lk204) .labflask{background:color-mix(in srgb,var(--uc) 12%,var(--bg));color:color-mix(in srgb,var(--uc) 72%,var(--mu));box-shadow:0 3px 0 color-mix(in srgb,var(--uc) 22%,#05070A),inset 0 0 0 1px color-mix(in srgb,var(--uc) 40%,transparent)}
.labrow.r280.t1:not(.lk204) .labflask{background:color-mix(in srgb,var(--uc) 24%,var(--s1));color:var(--uc)}
.labrow.r280.t2:not(.lk204) .labflask{background:var(--uc);color:#0E1115;translate:0 2px;box-shadow:0 1px 0 color-mix(in srgb,var(--uc) 58%,#000),inset 0 3px 0 rgba(0,0,0,.16)}
.labrow.r280.t2{background:color-mix(in srgb,var(--uc) 7%,var(--s1))}
.labflask .bk280{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.bk280 .lq280{fill:var(--uc);stroke:none;opacity:.85}
.bk280 .mn280{fill:none;stroke:#fff;stroke-width:.8;opacity:.55}
.t2 .bk280 .lq280{fill:#0E1115;opacity:.78}
.t2 .bk280 .mn280{stroke:#fff;opacity:.5}
[data-theme=light] .labrow.r280:not(.lk204) .labflask{background:color-mix(in srgb,var(--uc) 12%,#fff);color:color-mix(in srgb,var(--uc) 68%,#000);box-shadow:0 3px 0 color-mix(in srgb,var(--uc) 30%,#A9B1BC),inset 0 0 0 1px color-mix(in srgb,var(--uc) 30%,transparent)}
[data-theme=light] .labrow.r280.t1:not(.lk204) .labflask{background:color-mix(in srgb,var(--uc) 22%,#fff)}
[data-theme=light] .labrow.r280.t2:not(.lk204) .labflask{background:var(--uc);color:#0E1115;box-shadow:0 1px 0 color-mix(in srgb,var(--uc) 58%,#000),inset 0 3px 0 rgba(0,0,0,.12)}
`;document.head.appendChild(s)}catch(e){}
