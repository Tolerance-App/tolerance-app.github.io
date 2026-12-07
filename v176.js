/* ===== v176 (2026-12-06): first run — Who → Pick 3 → hook lab → home tour → first lesson → daily goal =====
   docs/REDESIGN_PLAN.md → O3. Seth: "On intro it should ask you to pick … topics. Those first units are unlocked …
   We should have them go straight into a lesson right after they enter the app." "We should ask them questions,
   then give them the cool lab, then take them to the home screen, show them around, and make them do their first
   lesson." Placement test removed from the first run (per-unit Test out replaces it, v179).
   Brand-new players only (no courses, nothing done, no XP). Existing saves never see any of this.
   1. Who are you: High school / Engineering student / Working engineer / Not an engineer → st.who (the beta
      "Which describes you?" field; "hs" added to its list), so that sheet never asks again.
   2. Pick 3 courses, pre-ticked from Who. Engineering basics (when that course exists) is free and extra.
      → st.subj, st.picks (new, set once: the paywall's 3 free first units), st.cur = st.focus = first pick.
   3. The hook lab (intro177 from v177 when present), then st.welcomed + st.placed (old placement never shows).
   4. Learn with a 2-step tour (coach176: spotlight + bubble, tap anywhere), ending in the first lesson.
   5. Back on Learn after that lesson: a daily-goal sheet. st.ob176 = "tour" | "goal" | "done" survives reloads.
   6. Unlock model open176(l), live only when FLAG("paywall") is on (off for everyone now): Basics, unit 1 of each
      picked course, anything already done, or Premium (st.prem; RevenueCat later). Locked circles get a lock and a
      "Premium" sheet. Saves without st.picks use their 3 most-played courses (computed, never written). */
try{FB.ver="b176"}catch(e){}
try{if(!FB.who.some(w=>w[0]=="hs"))FB.who.push(["hs","High school"])}catch(e){}

try{const s=document.createElement("style");s.id="css176";s.textContent=`
.ob176 .h1{margin-top:6px}
.cnt176{display:inline-block;margin-left:6px;padding:2px 8px;border-radius:9px;background:var(--s2);color:var(--mu);font-size:13px;font-weight:700}
.cnt176.ok{background:color-mix(in srgb,var(--blue) 18%,var(--s2));color:var(--blue)}
.lab176{margin:18px 0 6px;color:var(--mu);font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.free176{margin-left:auto;padding:2px 8px;border-radius:8px;background:color-mix(in srgb,var(--orange) 16%,transparent);color:var(--orange);font-size:12px;font-weight:800;flex:none}
.o173 .ck{flex:none}
/* coach marks */
.co176{position:fixed;inset:0;z-index:90;cursor:pointer}
.co176 .hole{position:fixed;border-radius:18px;box-shadow:0 0 0 9999px rgba(4,6,10,.72);transition:all .3s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.co176 .hole::after{content:"";position:absolute;inset:-4px;border-radius:22px;border:2px solid var(--blue);animation:pulse176 1.6s ease-in-out infinite}

.co176 .hole.rd::after{border-radius:50%}
@keyframes pulse176{50%{opacity:.35;transform:scale(1.03)}}
.co176 .bub{position:fixed;left:16px;right:16px;max-width:420px;margin:0 auto;padding:14px 16px;border-radius:14px;background:var(--s1);border:1px solid var(--line);box-shadow:var(--shadow);color:var(--tx);transition:top .3s,opacity .2s}
.co176 .bub b{display:block;font-size:16px;margin-bottom:3px}
.co176 .bub p{margin:0;color:var(--mu);font-size:14px;line-height:1.4}
.co176 .bub small{display:block;margin-top:8px;color:var(--blue);font-weight:700;font-size:13px}
@media (prefers-reduced-motion:reduce){.co176 .hole,.co176 .bub{transition:none}.co176 .hole::after{animation:none}}
/* paywall locks (only with FLAG paywall) */
.node.pw176{background:var(--lock)!important;color:var(--lockI)!important;box-shadow:0 6px 0 var(--lockD)!important}
.nw .pwb176{position:absolute;right:-4px;top:-6px;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#1A0E02;display:grid;place-items:center;pointer-events:none}
.nw .pwb176 .i{width:14px;height:14px}`;
document.head.appendChild(s)}catch(e){}

const WHO176=[["hs","High school","Curious about how things work"],["stu","Engineering student","In a program now"],["eng","Working engineer","Engineering is my job"],["adult","Not an engineer","Working with engineers, or just curious"]];
const REC176={hs:["phys1a","mech","aero"],stu:["phys1a","calc1","mech"],eng:["mech","design","gdt"],adult:["vocab","plain","mech"]};
const BASICS176="basics";
let OB176=null;   /* {who, sel:Set, basics:bool} while the first run is on screen */
const has176=id=>SUB.some(s=>s.id==id);
function fresh176(){try{return !(st.subj&&st.subj.length)&&!st.placed&&!Object.keys(st.done||{}).length&&!(+st.xp>0)&&!st.ob176}catch(e){return false}}
const dots176=i=>typeof dots173=="function"?dots173(i,3,"Step"):"";

/* entry points: the intro's first page and the course picker, both only for a brand-new player */
try{const _wp176=wlPage;wlPage=function(){try{if(!WL.replay&&WL.p==0&&fresh176())return who176()}catch(e){}return _wp176.apply(this,arguments)}}catch(e){}
try{const _ob176=onboard;onboard=function(){try{if(!OBEDIT&&fresh176())return who176()}catch(e){}return _ob176.apply(this,arguments)}}catch(e){}

/* ---- 1. who ---- */
function who176(){OB176=OB176||{who:null,sel:new Set(),basics:false};view="onboard";
 bare(`<div class="screen onb ob173 ob176">${dots176(1)}<h1 class="h1">Which describes you?</h1><p class="sub">We'll suggest courses to start with. You choose.</p>
 <div class="opts173" role="radiogroup" aria-label="Which describes you">${WHO176.map(w=>{const on=OB176.who==w[0];return `<button class="o173" role="radio" aria-checked="${on}" onclick="whoPick176('${w[0]}')"><span class="grow">${esc(w[1])}<small>${esc(w[2])}</small></span><span class="ck">${on?IC.check:""}</span></button>`}).join("")}</div></div>
 <div class="footfix"><div><button class="btn" ${OB176.who?"":"disabled"} onclick="pick176()">Continue</button></div></div>`);try{fwd173()}catch(e){}}
function whoPick176(k){const was=OB176.who;OB176.who=k;if(was!=k){OB176.sel=new Set((REC176[k]||[]).filter(has176).slice(0,3));OB176.basics=has176(BASICS176)&&(k=="hs"||k=="adult")}
 document.querySelectorAll(".ob176 .o173").forEach((b,i)=>{const on=WHO176[i][0]==k;b.setAttribute("aria-checked",on);b.querySelector(".ck").innerHTML=on?IC.check:""});
 const g=$(".footfix .btn");if(g)g.disabled=false}

/* ---- 2. pick 3 ---- */
function row176(s,on,extra){return `<button class="o173" role="checkbox" aria-checked="${on}" data-id="${esc(s.id)}" onclick="tog176('${esc(s.id)}')">${sIcon(s)}<span class="grow">${esc(s.n)}<small>${LS.filter(l=>l.sub==s.id).length} lessons</small></span>${extra||""}<span class="ck">${on?IC.check:""}</span></button>`}
function pick176(){if(!OB176||!OB176.who)return who176();view="onboard";const y=window.scrollY,re=!!$(".pick176");
 const rec=(REC176[OB176.who]||[]).filter(has176),n=OB176.sel.size;
 const B=SUB.find(s=>s.id==BASICS176);
 const rest=typeof obGroups=="function"?obGroups().map(([f,subs])=>[f,subs.filter(s=>s.id!=BASICS176&&!rec.includes(s.id))]).filter(g=>g[1].length):[["All courses",SUB.filter(s=>s.id!=BASICS176&&!rec.includes(s.id))]];
 bare(`<div class="screen onb ob173 ob176 pick176">${dots176(2)}<h1 class="h1">Pick 3 courses <span class="cnt176 ${n==3?"ok":""}">${n} of 3</span></h1><p class="sub">Your first unit in each is yours to keep. You can add more later.</p>
 ${B?`<p class="lab176">Start here</p><div class="opts173">${row176(B,OB176.basics,`<span class="free176">Free extra</span>`)}</div>`:""}
 <p class="lab176">Suggested for you</p><div class="opts173">${rec.map(id=>row176(SUB.find(s=>s.id==id),OB176.sel.has(id))).join("")}</div>
 ${rest.map(([f,subs])=>`<p class="lab176">${esc(f)}</p><div class="opts173">${subs.map(s=>row176(s,OB176.sel.has(s.id))).join("")}</div>`).join("")}</div>
 <div class="footfix"><div><button class="btn" ${n==3?"":"disabled"} onclick="save176()">${n==3?"Continue":`Pick ${3-n} more`}</button></div></div>`);
 if(re){const sc=$(".pick176");if(sc)sc.style.animation="none";window.scrollTo(0,y)}else try{fwd173()}catch(e){}}
function tog176(id){if(id==BASICS176){OB176.basics=!OB176.basics;return pick176()}
 if(OB176.sel.has(id))OB176.sel.delete(id);
 else if(OB176.sel.size>=3){try{toast48("That's 3. Untick one to swap it.")}catch(e){}try{const b=document.querySelector(`.o173[data-id="${id}"]`);b&&b.animate&&b.animate([{transform:"translateX(0)"},{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}],{duration:250})}catch(e){}return}
 else OB176.sel.add(id);
 pick176()}
function save176(){if(!OB176||OB176.sel.size!=3)return;const order=[...OB176.sel];
 st.picks=order.slice();st.subj=(OB176.basics?[BASICS176]:[]).concat(order).filter(has176);
 st.cur=st.focus=order[0];if(OB176.who)st.who=OB176.who;if(!st.seenNews)try{st.seenNews=NEWS[0].d}catch(e){}
 hInit();save();
 const go=()=>done176();
 if(typeof intro177=="function"){try{return intro177(go)}catch(e){}}go()}

/* ---- 3. into the app ---- */
function done176(){st.welcomed=WLLOC;st.placed=1;st.splash=today();st.ob176="tour";OB176=null;save();learn();setTimeout(tour176,700)}

/* ---- coach marks: spotlight + bubble; tap anywhere to go on ---- */
let CO176=null;
function coach176(steps,end){coachEnd176(true);if(!steps||!steps.length){end&&end();return}
 const o=document.createElement("div");o.className="co176";o.setAttribute("role","dialog");o.setAttribute("aria-live","polite");
 o.innerHTML=`<div class="hole"></div><div class="bub"><b></b><p></p><small></small></div>`;document.body.appendChild(o);
 CO176={o,steps,i:0,end};o.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();coachNext176()});
 const k=e=>{if(CO176&&(e.key=="Enter"||e.key==" "||e.key=="Escape")){e.preventDefault();e.key=="Escape"?coachEnd176():coachNext176()}};CO176.k=k;document.addEventListener("keydown",k,true);
 coachShow176()}
function coachShow176(){const C=CO176;if(!C)return;const s=C.steps[C.i];const t=typeof s.el=="function"?s.el():$(s.el);
 if(s.before)try{s.before()}catch(e){}
 const place=()=>{if(!CO176||CO176!==C)return;const el=typeof s.el=="function"?s.el():$(s.el),h=C.o.querySelector(".hole"),b=C.o.querySelector(".bub");
  b.querySelector("b").textContent=s.t;b.querySelector("p").textContent=s.p||"";b.querySelector("small").textContent=s.cta||(C.i<C.steps.length-1?"Tap to continue":"Tap to finish");
  if(!el){h.style.cssText="left:50%;top:50%;width:0;height:0";b.style.top="40%";return}
  const r=el.getBoundingClientRect(),pad=s.pad==null?8:s.pad;
  h.style.left=(r.left-pad)+"px";h.style.top=(r.top-pad)+"px";h.style.width=(r.width+pad*2)+"px";h.style.height=(r.height+pad*2)+"px";h.style.borderRadius=(s.round?"50%":"18px");h.classList.toggle("rd",!!s.round);
  const bh=b.getBoundingClientRect().height||110,below=r.bottom+pad+14,above=r.top-pad-14-bh;
  b.style.top=(below+bh<innerHeight-90||above<60?Math.min(below,innerHeight-bh-90):above)+"px"};
 if(t&&s.scroll!==false){try{t.scrollIntoView({block:"center",behavior:"instant"})}catch(e){}}
 place();setTimeout(place,350);C.re=place;
 if(!C.rs){C.rs=()=>CO176&&CO176.re&&CO176.re();addEventListener("resize",C.rs);addEventListener("scroll",C.rs,{passive:true})}}
function coachNext176(){const C=CO176;if(!C)return;C.i++;if(C.i>=C.steps.length)return coachEnd176();coachShow176()}
function coachEnd176(quiet){const C=CO176;if(!C)return;CO176=null;try{C.o.remove();document.removeEventListener("keydown",C.k,true);removeEventListener("resize",C.rs);removeEventListener("scroll",C.rs)}catch(e){}if(!quiet&&C.end)try{C.end()}catch(e){}}

function first176(){const s=(st.picks&&st.picks[0])||st.cur;return LS.find(l=>l.sub==s&&!isDone(l)&&isOpen(l))}
function tour176(){if(st.ob176!="tour"||view!="learn")return;
 coach176([
  {el:"#day174 .dc174",scroll:false,before:()=>{try{const c=$("#curnode");if(c)c.scrollIntoView({block:"center",behavior:"instant"});day174Open(true,1)}catch(e){}},t:"Your day",p:"Streak, daily goal, Practice and Friends live here. It drops down when you reach today's lesson."},
  {el:"#curnode .node",round:true,pad:14,before:()=>{try{day174Open(false,1)}catch(e){}},t:"Start here",p:"Each circle is one short lesson: an idea, something to play with, then a few questions.",cta:"Tap to start your first lesson"}
 ],()=>{st.ob176="goal";save();const l=first176();l?startId(l.id):learn()})}

/* ---- 5. daily goal, on Learn after the first lesson ---- */
function goal176(){if(st.ob176!="goal"||view!="learn"||$("#scrim")||!Object.keys(st.done||{}).length)return;
 sheet(`<p class="kick">First lesson done</p><h2 class="sht">Pick a daily goal</h2><p class="body">How much XP to aim for each day. Each right answer earns 10 XP. Change it any time from the flame.</p>
 <div class="opts173" role="radiogroup" aria-label="Daily goal">${GOALS.map(g=>{const on=st.goal==g[0];return `<button class="o173" role="radio" aria-checked="${on}" onclick="goalSet176(${g[0]})"><b class="mono">${g[0]}</b><span class="grow">${g[1]}<small>XP a day</small></span><span class="ck">${on?IC.check:""}</span></button>`}).join("")}</div>`,"var(--blue)")}
function goalSet176(g){st.goal=g;st.ob176="done";hInit();save();closeSheet();try{toast48(`Daily goal: ${g} XP`)}catch(e){}try{learn(false)}catch(e){}}
try{const _le176=learn;learn=function(){const r=_le176.apply(this,arguments);
 try{if(st.ob176=="goal")setTimeout(goal176,500);else if(st.ob176=="tour"&&!CO176)setTimeout(tour176,700)}catch(e){}
 try{if(FLAG("paywall"))lock176()}catch(e){}return r}}catch(e){}
/* no Home Screen sheet over the tour or the goal sheet */
try{const _hs176=hsAsk;hsAsk=function(){if(st.ob176=="tour"||st.ob176=="goal"||CO176)return;return _hs176.apply(this,arguments)}}catch(e){}

/* ---- 6. unlock model (paywall flag only) ---- */
function picks176(){if(Array.isArray(st.picks)&&st.picks.length)return st.picks;
 const n=id=>LS.filter(l=>l.sub==id&&isDone(l)).length;return (st.subj||[]).filter(id=>id!=BASICS176).slice().sort((a,b)=>n(b)-n(a)).slice(0,3)}
function unit1of176(l){try{const T=tree(l.sub);return !!(T[0]&&T[0].units[0]&&T[0].units[0].ls.some(x=>x.id==l.id))}catch(e){return false}}
function prem176(){return st.prem===1}
function open176(l){if(!l)return true;if(!FLAG("paywall"))return true;if(prem176()||l.sub==BASICS176||isDone(l))return true;
 return picks176().includes(l.sub)&&unit1of176(l)}
function lock176(){document.querySelectorAll(".path .node[data-ix]").forEach(b=>{const n=NODES[+b.dataset.ix];if(!n||n.k!="l"||open176(n.l))return;
 b.classList.add("pw176");const w=b.closest(".nw");if(w&&!w.querySelector(".pwb176"))w.insertAdjacentHTML("beforeend",`<span class="pwb176">${IC.lock}</span>`)})}
function paySheet176(){sheet(`<p class="kick">Premium</p><h2 class="sht">This unit is part of Premium</h2><p class="body">Your first unit in each of your 3 courses, the Basics course and everything you've finished stay free. Premium opens every unit.</p><button class="btn" onclick="closeSheet()">Not now</button>`,"var(--orange)")}
try{const _sid176=startId;startId=function(id){try{const l=LS.find(x=>x.id==id);if(l&&!open176(l)){paySheet176();return}}catch(e){}return _sid176.apply(this,arguments)}}catch(e){}

/* ---- 7. Settings: "Retake placement" goes (placement is retired; Test out per unit replaces it in v179) ---- */
try{const _set176=settings;settings=function(){const r=_set176.apply(this,arguments);
 try{const b=document.querySelector('.pad button.row[onclick^="RETAKE=true"]');if(b)b.remove()}catch(e){}return r}}catch(e){}
