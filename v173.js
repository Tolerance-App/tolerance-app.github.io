/* ===== v173 (2026-12-06): onboarding (docs/UI_POLISH_PLAN.md) =====
   New users only: courses → main focus (if more than one) → daily goal → find your level → "Your plan".
   1. The intro's dots count all three screens. 2. Step dots on every step. 3. Main focus, saved as st.focus
   (a new field; sync already carries it: newer copy wins, else the copy that has it). 4. Daily goal (the same
   st.goal as the streak sheet). 5. "Your plan", no waiting. 6. Steps slide forward. */
try{FB.ver="b173"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["New players now pick a main focus and a daily goal, then see their plan before the first lesson."]})}catch(e){}

try{const s=document.createElement("style");s.id="css173";s.textContent=`
.wl.screen.dir171f,.onb.screen.dir171f,.plan173.screen.dir171f{animation:in171f .24s cubic-bezier(.2,.8,.2,1)}
.obd173{justify-content:center;margin:4px 0 14px}
.wl-intro .wl-dots{position:absolute;top:calc(22px + env(safe-area-inset-top));left:50%;transform:translateX(-50%)}
.wl-intro{position:relative}
.ob173 .h1{margin-top:8px}
.opts173{display:flex;flex-direction:column;gap:8px;margin-top:14px}
.o173{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:10px 14px;border-radius:12px;border:2px solid var(--line);background:var(--s1);text-align:left;font-weight:800}
.o173 .grow{flex:1;min-width:0}
.o173 small{display:block;color:var(--mu);font-weight:600;font-size:13px}
.o173[aria-checked=true],.o173.on{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 10%,var(--s1))}
.o173 .ck{width:22px;flex:none;color:var(--blue)}
.o173 .ck .i{width:22px;height:22px}
.o173 b.mono{font-size:18px;min-width:40px}
.tag173{color:var(--blue);font-size:12px;font-weight:800}
.note173{color:var(--mu);font-size:13px;margin-top:14px}
@media (prefers-reduced-motion:reduce){.wl.screen.dir171f,.onb.screen.dir171f,.plan173.screen.dir171f{animation:none}}
`;document.head.appendChild(s)}catch(e){}

let OB173=null;   /* set only while a brand-new user is being set up: {focus, goal} */
const dots173=(i,n,word)=>`<div class="wl-dots obd173" role="img" aria-label="${word} ${i} of ${n}">${Array.from({length:n},(_,k)=>`<i class="${k+1==i?"on":""}"></i>`).join("")}</div>`;
const fwd173=()=>{try{const s=$("#app .screen")||$(".screen");if(s)s.classList.add("dir171f")}catch(e){}};
const new173=()=>{try{return !st.placed&&!RETAKE&&!Object.keys(st.done||{}).length&&!(+st.xp>0)}catch(e){return false}};

/* ---- 1. intro: three screens, three dots ---- */
try{const _wp173=wlPage;wlPage=function(){const r=_wp173.apply(this,arguments);
 try{const old=$(".wl .wl-top .wl-dots"),d=dots173(WL.p+1,3,"Page").replace(" obd173","");
  if(old)old.outerHTML=d;else{const b=$(".wl-intro");if(b&&!b.querySelector(".wl-dots"))b.insertAdjacentHTML("afterbegin",d)}}catch(e){}return r}}catch(e){}
try{const _wg173=wlGo;wlGo=function(){const r=_wg173.apply(this,arguments);fwd173();return r}}catch(e){}

/* ---- 2. step dots on the course picker (on bare: the picker can be drawn from inside an older layer) ---- */
try{const _bare173=bare;bare=function(){const r=_bare173.apply(this,arguments);
 try{const o=view=="onboard"&&!OBEDIT&&new173()&&$(".onb");if(o&&o.querySelector(".obl")&&!o.querySelector(".obd173"))o.insertAdjacentHTML("afterbegin",dots173(1,5,"Step"))}catch(e){}return r}}catch(e){}
try{const _ob173=obGo;obGo=function(){
 const first=!OBEDIT&&new173(),picked=[...sel];
 const r=_ob173.apply(this,arguments);
 try{if(first&&st.subj.length){OB173={focus:picked.find(id=>st.subj.includes(id))||st.subj[0]};st.subj.length>1?focus173():goal173()}}catch(e){}
 return r}}catch(e){}

/* ---- 3. main focus ---- */
function step173(i,h,sub,body,btn){view="onboard";
 bare(`<div class="screen onb ob173">${dots173(i,5,"Step")}<h1 class="h1">${h}</h1><p class="sub">${sub}</p>${body}</div><div class="footfix"><div>${btn}</div></div>`);fwd173()}
function focus173(){if(!OB173)return home();
 step173(2,"Which one matters most right now?","Your first lesson comes from it. The others stay on your list.",
  `<div class="opts173" role="radiogroup" aria-label="Main focus">${st.subj.map(id=>{const s=SUB.find(x=>x.id==id),on=OB173.focus==id;
   return `<button class="o173" role="radio" aria-checked="${on}" data-id="${esc(id)}" onclick="pick173(this)">${sIcon(s)}<span class="grow">${esc(s.n)}</span><span class="ck">${on?IC.check:""}</span></button>`}).join("")}</div>`,
  `<button class="btn" onclick="goal173()">Continue</button>`)}
function pick173(b){OB173.focus=b.dataset.id;document.querySelectorAll(".o173").forEach(x=>{const on=x==b;x.setAttribute("aria-checked",on);x.querySelector(".ck").innerHTML=on?IC.check:""})}

/* ---- 4. daily goal ---- */
function goal173(){if(!OB173)return home();st.focus=OB173.focus;st.cur=OB173.focus;hInit();save();
 step173(3,"Pick a daily goal","How much XP to aim for each day.",
  `<div class="opts173" role="radiogroup" aria-label="Daily goal">${GOALS.map(g=>{const on=st.goal==g[0];
   return `<button class="o173" role="radio" aria-checked="${on}" data-g="${g[0]}" onclick="goalPick173(this)"><b class="mono">${g[0]}</b><span class="grow">${g[1]}<small>XP a day</small></span><span class="ck">${on?IC.check:""}</span></button>`}).join("")}</div>`,
  `<button class="btn" onclick="level173()">Continue</button>`)}
function goalPick173(b){st.goal=+b.dataset.g;save();document.querySelectorAll(".o173").forEach(x=>{const on=x==b;x.setAttribute("aria-checked",on);x.querySelector(".ck").innerHTML=on?IC.check:""})}
function level173(){placeOffer();fwd173()}

/* the level step keeps its own two buttons; for a new user both lead to the plan */
try{const _po173=placeOffer;placeOffer=function(){const r=_po173.apply(this,arguments);
 try{if(OB173){const o=$(".onb");if(o&&!o.querySelector(".obd173"))o.insertAdjacentHTML("afterbegin",dots173(4,5,"Step"));
  const g=$(".footfix .btn.ghost");if(g)g.setAttribute("onclick","st.placed=1;save();plan173()")}}catch(e){}return r}}catch(e){}
try{const _ep173=endPlace;endPlace=function(){const r=_ep173.apply(this,arguments);
 try{if(OB173){const g=$(".footfix #go");if(g){g.textContent="See your plan";g.setAttribute("onclick","plan173()")}}}catch(e){}return r}}catch(e){}

/* ---- 5. your plan ---- */
function first173(){const open=s=>LS.find(l=>l.sub==s&&!isDone(l)&&isOpen(l));return open(st.focus)||st.subj.map(open).find(Boolean)}
function plan173(){if(!OB173)return learn();view="onboard";
 const f=st.focus,l=first173(),g=GOALS.find(x=>x[0]==st.goal),order=[f].concat(st.subj.filter(id=>id!=f));
 const rows=order.map(id=>{const s=SUB.find(x=>x.id==id);if(!s)return "";const lv=LS.filter(x=>x.sub==id&&!isDone(x)).map(x=>x.lv);
  return `<div class="o173 ${id==f?"on":""}">${sIcon(s)}<span class="grow">${esc(s.n)}<small>Starting at ${LV[lv.length?Math.min(...lv):0]}</small></span>${id==f&&order.length>1?`<span class="tag173">Main focus</span>`:""}</div>`}).join("");
 bare(`<div class="screen onb ob173 plan173">${dots173(5,5,"Step")}<h1 class="h1">Your plan</h1><div class="opts173">${rows}
  <div class="o173"><span class="grow">Daily goal<small>${st.goal} XP a day${g?" · "+g[1]:""}</small></span></div>
  ${l?`<div class="o173"><span class="grow">First lesson<small>${esc(l.title)}</small></span></div>`:""}</div>
  <p class="note173">Change courses in Settings. Tap the flame on Learn to change your goal.</p></div>
  <div class="footfix"><div><button class="btn" id="go" onclick="start173()">Start</button></div></div>`);fwd173()}
function start173(){const l=first173();OB173=null;st.splash=today();save();l?startId(l.id):learn()}
