/* ===== v255 (2026-12-07): slim top bar and the "You" sheet, behind FLAG("nav2") =====
   docs/NAV_PLAN.md → N2. With the flag on, the top bar is course, streak, feedback flag (kept while there are testers)
   and an avatar. The XP chip and the Settings gear move behind the avatar. The You sheet only links to screens and
   sheets that already exist (streakSheet, friendsSheet, newsSheet, fbSheet, g66Sheet, settings). No new storage. */
try{FB.ver="b255"}catch(e){}
const you255=()=>{try{return !!FLAG("nav2")}catch(e){return false}};

try{const s=document.createElement("style");s.id="css255";s.textContent=`
body.n255 .topbar .stat.xp,body.n255 .topbar .gear64{display:none}
.you255{flex:none;width:44px;height:44px;display:grid;place-items:center;padding:0;background:none;border:0;cursor:pointer;position:relative}
.av255{position:relative;overflow:hidden;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;flex:none;
 background:linear-gradient(145deg,#5AA2FF,#1F63D6);color:#fff;font-size:13px;font-weight:700;letter-spacing:.02em}
.av255 .i{width:19px;height:19px}
.av255 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.yh255{display:flex;align-items:center;gap:14px}
.yh255 .av255{width:52px;height:52px;font-size:19px}
.yh255 .av255 .i{width:28px;height:28px}
.yh255 div{min-width:0}
.yh255 .sht{margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.yh255 small{display:block;color:var(--mu);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ys255{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:16px}
.ys255 div{border:1px solid var(--line);border-radius:12px;background:var(--s2);padding:10px 4px;text-align:center}
.ys255 b{display:block;font:700 18px/1.2 var(--mono,ui-monospace,monospace);font-variant-numeric:tabular-nums}
.ys255 small{display:block;color:var(--mu);font-size:11.5px;font-weight:600;margin-top:2px}
.yg255{margin-top:14px}
.yg255 .row>.i:first-child{width:22px;height:22px;flex:none;color:var(--blue)}
.yg255 .row>span{flex:1;min-width:0}
.yg255 .row>.i:last-child{width:16px;height:16px;flex:none;color:var(--mu)}
`;document.head.appendChild(s)}catch(e){}

const IU255='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8.2" r="3.8"/><path d="M4.8 20c.8-3.8 3.6-5.8 7.2-5.8s6.4 2 7.2 5.8"/></svg>';
function me255(){let u=null,em=null;try{u=g66User();em=g66Google()}catch(e){}
 const name=String(st.nick||(NET.uid&&NET.names[NET.uid])||(em&&u&&u.displayName)||"").trim();
 return {name,email:em,photo:em&&u&&/^https:\/\//.test(u.photoURL||"")?u.photoURL:""}}
function avatar255(m){return `<span class="av255" aria-hidden="true">${m.name?esc(initials(m.name)):IU255}${m.photo?`<img src="${esc(m.photo)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}</span>`}

/* ---- 1. top bar ---- */
try{const _sh255=shell;shell=function(){const r=_sh255.apply(this,arguments);
 try{const on=you255();document.body.classList.toggle("n255",on);const tb=$(".screen>header.topbar")||$(".topbar");
  if(on&&tb&&!tb.querySelector(".you255"))tb.insertAdjacentHTML("beforeend",`<button class="you255" onclick="youSheet255()" aria-label="You: stats, friends and settings">${avatar255(me255())}</button>`)}catch(e){}return r}}catch(e){}

/* ---- 2. the You sheet ---- */
function youSheet255(){try{hInit()}catch(e){}
 const m=me255(),native=!!(window.APP&&APP.native);
 let done=0;try{done=LS.filter(l=>isDone(l)).length}catch(e){}
 const nf=(st.friends||[]).length;
 const sub=m.email?m.email:NET.uid&&NET.saveOK?"Progress backed up online":"Progress saved on this device";
 const row=(id,go,icon,t,s)=>`<button class="row" id="${id}" onclick="${go}">${icon||""}<span><b>${t}</b><small>${s}</small></span>${IC.chevR}</button>`;
 const tile=(v,t)=>`<div><b>${v}</b><small>${t}</small></div>`;
 sheet(`<div class="yh255">${avatar255(m)}<div><h2 class="sht">${esc(m.name||"You")}</h2><small>${esc(sub)}</small></div></div>
 <div class="ys255">${tile(+st.xp||0,"XP")}${tile(streakNow(),"Streak")}${tile(+st.best||0,"Best")}${tile(done,"Lessons")}</div>
 <div class="group yg255">
 ${row("yweek255","streakSheet()",IC.flame,"Week and daily goal",`${st.gx&&st.gx.xp||0} of ${st.goal||30} XP today`)}
 ${row("yfr255","friendsSheet()",IC.users||IC.star,"Friends",nf?`${nf} friend${nf==1?"":"s"} · your name and code`:"Add a friend with their code")}
 ${row("ynews255","newsSheet()",IC.spark,"What’s new","Recent changes")}
 ${row("yfb255","fbSheet()",IC.flag,native?"Report a problem":"Send feedback","Bugs, confusing lines, ideas")}
 ${native?"":row("yacct255","g66Sheet()",IU255,m.email?"Account":"Sign in with Google",m.email?"Signed in with Google":"Keep your progress on any device")}
 ${row("yset255","closeSheet(true);settings()",IC.gear,"Settings","Theme, keyboard, progress")}
 </div>`,"var(--blue)")}

try{TF48.unshift({b:"b255",k:"nav255",t:"Avatar and You sheet",c:"With Floating tab bar on (Settings → Try new features): the top bar is course, flame, flag and your avatar. Tap the avatar for XP, stats, friends, what's new, feedback, sign-in and Settings.",go:["learn"]})}catch(e){}
