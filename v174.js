/* ===== v174 (2026-12-06): home redesign — 3 tabs, day card, bigger path, Lab-tab brightness fix =====
   docs/REDESIGN_PLAN.md → O1. Seth: "remove the friend, todays lesson, Section 1 cards in the home screen …
   a chip that comes down with a cool animation … when you scroll all the way down for the day. The scroll should
   smoothly stop you there … larger circles for lessons … remove the practice tab … 3, Learn in the middle with
   field calc on the left and lab on the right … put the friends and the practice in that card."
   1. Lab tab "brighter sometimes": .tab:hover stuck on touch screens (a Continue tap lands where Lab sits on the
      next screen). Hover colour now only on devices with a real pointer.
   2. Tabs: Field calc | Learn | Lab. Practice opens from the day card; Learn stays lit on Practice.
   3. Home loses the section header, Today's lesson card and friends row (all still built by old layers, removed
      here after render). The backup-failing banner (#bn32) stays.
   4. Day card #day174: week strip, daily goal, streak message, Practice (mistake count), Friends, Section, and the
      Resume row when there is one. Open while today's lesson is in view; a pill otherwise (tap to open).
      Soft stop at today's lesson: CSS scroll-snap (proximity) on #curnode only — native, iOS-safe, a hard swipe
      passes through into the finished lessons. Never body{position:fixed}.
   5. Bigger lesson circles (72×66, was 58×52) with more space between them. */
try{FB.ver="b174"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["A calmer Learn screen: bigger lesson circles, and a Today card that drops down at your next lesson with your streak, goal, Practice and Friends.","Three tabs now: Field calc, Learn and Lab. Practice lives in the Today card."]})}catch(e){}

try{const s=document.createElement("style");s.id="css174";s.textContent=`
/* 1. sticky hover on touch */
@media (hover:none){.nav .tab:not(.on):hover{color:var(--mu)}}
/* 5. path */
body.learn174 .path{gap:40px;padding:36px 0 42px}
body.learn174 .unit.bu .path{padding:48px 0 40px}
body.learn174 .nw{transform:translateX(calc(var(--x) * 1.15))}
body.learn174 .node{width:72px;height:66px;box-shadow:0 6px 0 var(--ucd)}
body.learn174 .node .i{width:31px;height:31px}
body.learn174 .node.avail{box-shadow:0 6px 0 var(--line),inset 0 0 0 3px var(--uc)}
body.learn174 .node.lock{box-shadow:0 6px 0 var(--lockD)}
body.learn174 .node:active{transform:translateY(5px);box-shadow:0 1px 0 var(--ucd)}
body.learn174 .nw.cur{margin-top:54px}
body.learn174 .nw.cur::before{inset:-11px -11px -16px;border-width:5px}
body.learn174 .nlab{width:128px}
body.learn174 .nlab.r{left:calc(100% + 16px)}body.learn174 .nlab.l{right:calc(100% + 16px)}
body.learn174 .nlab b{font-size:13.5px}
.screen .pad>.back{min-height:44px}
/* 4. soft stop */
html.snap174{scroll-snap-type:y proximity;scroll-padding-top:var(--sp174,120px);scroll-padding-bottom:calc(76px + env(safe-area-inset-bottom))}
html.snap174 #curnode{scroll-snap-align:center}
/* pathDown: unit banners stick at the top; leave room for the pill */
body.learn174 .unit:not(.bu) .ubar{top:calc(var(--tb174,50px) + 46px)}
/* 4. day card */
.day174{position:sticky;top:var(--tb174,50px);height:0;z-index:19}
.dc174{position:absolute;left:10px;right:10px;top:6px;padding:12px 12px 6px;border-radius:16px;border:1px solid color-mix(in srgb,var(--blue) 30%,var(--line));background:color-mix(in srgb,var(--s1) 96%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 14px 34px -14px rgba(0,0,0,.6);transform:translateY(calc(-100% - 70px));opacity:0;visibility:hidden;pointer-events:none;transition:transform .42s cubic-bezier(.2,1.25,.35,1),opacity .2s,visibility 0s .42s}
.day174.open .dc174{transform:none;opacity:1;visibility:visible;pointer-events:auto;transition:transform .42s cubic-bezier(.2,1.25,.35,1),opacity .2s,visibility 0s}
.dc174 .hb-msg{margin:0 0 8px;font-size:13px}
.dc174 .wk{margin:0}
.dc174 .hb-goal{margin-top:8px}
.dc174 .rs141{position:static;margin:0 0 10px;box-shadow:none}
.dg174{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.db174{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:58px;padding:8px 4px;border-radius:12px;border:1px solid var(--line);background:var(--s2);color:var(--tx);font-weight:700;font-size:13px;line-height:1.15;text-align:center}
.db174 .i{width:20px;height:20px;color:var(--blue)}
.db174 small{color:var(--mu);font-weight:600;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.db174 .badge{top:4px;left:auto;right:6px}
.db174:active{transform:scale(.97)}
.dh174{display:block;width:100%;height:44px;margin:-8px 0 -14px;border:0;background:none;cursor:pointer}
.dh174::before{content:"";display:block;width:38px;height:4px;margin:0 auto;border-radius:3px;background:var(--line)}
.pl174::before{content:"";position:absolute;inset:5px 0;z-index:-1;border-radius:17px;border:1px solid var(--line);background:color-mix(in srgb,var(--s1) 94%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 6px 18px -8px rgba(0,0,0,.55)}
.pl174{position:absolute;left:50%;top:1px;isolation:isolate;display:flex;align-items:center;gap:10px;height:44px;padding:0 14px;border:0;background:none;color:var(--tx);font-size:13px;font-weight:700;transform:translateX(-50%);transition:opacity .2s,transform .3s cubic-bezier(.2,1.2,.35,1)}
.pl174 .i{width:16px;height:16px;color:var(--blue)}
.pl174 span{display:flex;align-items:center;gap:5px}
.pl174 em{font-style:normal;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--orange);color:#1A0E02;font-size:11px;display:grid;place-items:center}
.pl174 .sep{width:1px;height:16px;background:var(--line)}
.pl174 .chev .i{width:14px;height:14px;color:var(--mu)}
.day174.open .pl174{opacity:0;visibility:hidden;transform:translate(-50%,-8px);pointer-events:none;transition:opacity .2s,transform .3s,visibility 0s .2s}
@media (prefers-reduced-motion:reduce){.dc174,.pl174{transition:opacity .15s}}
@media(min-width:960px){.dc174{left:16px;right:16px}}
`;document.head.appendChild(s)}catch(e){}

try{if(!IC.users)IC.users=`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.6-3.4 3.1-5.4 6.2-5.4s5.6 2 6.2 5.4"/><path d="M15.2 4.9a3.2 3.2 0 0 1 0 6.2M17.6 14.5c2 .7 3.3 2.4 3.7 5"/></svg>`}catch(e){}

/* ---- 2. three tabs ---- */
try{nav=function(){const on=k=>view==k||(k=="learn"&&(view=="sections"||view=="guide"||view=="practice"))||(k=="lab"&&(view=="labdemo"||view=="explore"));
 return `<nav class="nav" aria-label="Main"><div class="nav-in"><div class="brand">${LOGO}<span>Tolerance</span></div>`+[["field","Field calc",IC.calc],["learn","Learn",IC.path],["lab","Lab",IC.flask]].map(([k,t,i])=>`<button class="tab ${on(k)?"on":""}" data-tab="${k}" onclick="${k}()" ${on(k)?'aria-current="page"':""}>${i}<span>${t}</span></button>`).join("")+`</div></nav>`}}catch(e){}

/* body/html classes are set before the screen is drawn, so drawLinks() measures the new circle sizes */
try{const _sh174=shell;shell=function(){const L=view=="learn";
 try{document.body.classList.toggle("learn174",L);document.documentElement.classList.toggle("snap174",L);if(OBS174){OBS174.disconnect();OBS174=null}}catch(e){}
 return _sh174.apply(this,arguments)}}catch(e){}

/* Practice: no longer a tab, so it gets a way back */
try{const _pr174=practice;practice=function(){const r=_pr174.apply(this,arguments);
 try{const p=$(".screen .pad");if(p&&!p.querySelector(".back"))p.insertAdjacentHTML("afterbegin",`<button class="back" onclick="learn()">${IC.back}Back to path</button>`)}catch(e){}return r}}catch(e){}

/* ---- 4. day card ---- */
let OBS174=null,DAY174={shut:0};
function miss174(){try{return Object.keys(st.miss).filter(k=>QX[k]).length}catch(e){return 0}}
function msg174(){try{const t=document.createElement("div");t.innerHTML=dailyCard()||"";const m=t.querySelector(".hb-msg");return m?m.outerHTML:""}catch(e){return ""}}
function sec174(){try{const s=curSub(),T=tree(s.id);if(!T.length)return null;const i=secIndex(T,s.id);return {i,n:T.length,name:T[i].name}}catch(e){return null}}
function ppl174(){try{if(!NET.db)return "";const k=dayKey(),ps=NET.people.filter(p=>p.id!=NET.uid);if(!ps.length)return "Add a friend";return `${ps.filter(p=>p.today==k).length} of ${ps.length} today`}catch(e){return ""}}
function day174HTML(){const m=miss174(),sc=sec174();
 return `<div class="day174" id="day174"><div class="dc174" role="region" aria-label="Today">${msg174()}${weekStrip()}${goalBar()}
 <div class="dg174"><button class="db174" onclick="practice()">${IC.loop}Practice<small>${m?m+" to fix":"Mixed review"}</small>${m?`<span class="badge">${m}</span>`:""}</button>
 <button class="db174" onclick="friendsSheet()">${IC.users||IC.star}Friends<small>${esc(ppl174()||"Streaks")}</small></button>
 <button class="db174" onclick="sections()">${IC.book||IC.path}Section ${sc?sc.i+1:1}<small>${sc?esc(sc.name):"All sections"}</small></button></div>
 <button class="dh174" onclick="day174Open(false,1)" aria-label="Fold the Today card"></button></div>
 <button class="pl174" onclick="day174Open(true,1)" aria-label="Open the Today card${m?", "+m+" questions to fix":""}"><span>${IC.loop}Practice${m?`<em>${m}</em>`:""}</span><i class="sep"></i><span>${IC.users||IC.star}Friends</span><span class="chev">${IC.chevD}</span></button></div>`}
function day174Open(o,byHand){const d=$("#day174");if(!d)return;d.classList.toggle("open",!!o);if(byHand)DAY174.shut=o?0:1}
function day174Wire(){const d=$("#day174"),c=$("#curnode");if(!d)return;
 const tb=$(".screen>header.topbar"),th=tb?Math.round(tb.getBoundingClientRect().height):50;
 document.documentElement.style.setProperty("--tb174",th+"px");
 const dc=d.querySelector(".dc174"),ch=dc?Math.round(dc.getBoundingClientRect().height):190;
 /* the soft stop centres today's lesson in the room left under the open card */
 document.documentElement.style.setProperty("--sp174",(th+ch+14)+"px");
 if(!c||!("IntersectionObserver" in window)){setTimeout(()=>day174Open(!!c),260);return}
 OBS174=new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(!v)DAY174.shut=0;if(v&&DAY174.shut)return;day174Open(v)},{rootMargin:`-${th+40}px 0px -22% 0px`});
 setTimeout(()=>{try{if(OBS174)OBS174.observe(c)}catch(e){}},240)}

try{const _le174=learn;learn=function(){const r=_le174.apply(this,arguments);
 try{if(view!="learn")return r;
  document.querySelectorAll(".screen>.sechead,.screen>.daily").forEach(n=>n.remove());
  if(!$("#day174")){const tb=$(".screen>header.topbar");if(tb){tb.insertAdjacentHTML("afterend",day174HTML());
   const rs=$("#rs141"),dc=$("#day174 .dc174");if(rs&&dc){rs.style.top="";dc.insertBefore(rs,dc.firstChild)}}}
  day174Wire()}catch(e){}
 return r}}catch(e){}
