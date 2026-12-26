/* ===== v384 (2026-12-22): reminder prompt when notifications are off (iOS app only) =====
   Seth: "Can we use ones like 'engineering's already too hard, let us remind you'. I would like a popup that comes up
   quite often in the app if they don't have notifications on. If they have them on it shouldn't come up."
   1. When: on Home (view "learn") a moment after a finished lesson, only when reminders are off (iOS permission never
      asked, denied, or the in-app Reminder switch off). Never on the website, in a lesson, during the first run, or over
      another sheet (paywall, Field calc, goal sheet...). At most once a day, not before 2 finished lessons, once a week
      after 3 "Not now" in a row, never again on a day reminders were turned on. v228's own first ask counts as that
      day's prompt (and is dropped if this one already showed today), so there are never two in a day.
   2. "Turn on reminders": never asked → v228's real permission request (remYes). Denied → iOS can't ask again, so it
      opens the app's page in iOS Settings ("app-settings:" URL: Capacitor hands non-app URLs to UIApplication.open)
      and shows one line saying where the switch is. Back from Settings with notifications allowed → switched on.
   3. Counters live in their own localStorage key (tol_remprompt384), not in st/tol3: nothing is synced.
   The app's own sheet (no fake system dialog); its motion already follows Reduce Motion (v353). No extra haptics.
   4. Reminder time (Seth: "Nobody asks when you want to be reminded ... around 7 o'clock at night"): 19:00 local,
      or the usual study time once there are 5+ study days in the last 21 (v327's method), kept in 08:00–21:30.
      v228/v327 still pick the days (1, 2, 3, 5 after the last practice, pause note on 7, none on a studied day);
      this layer rewrites time and words where they reach iOS (same ids, so an open replaces the old schedule).
   5. New words from the phone's own data (title + body, rotating), 6. weekly recap (id 7010, Sunday 19:00, against the
      week before, none for an empty week; it takes that Sunday's daily slot so there is still one a day).
      The full list is in docs/NOTIFICATIONS.md. */

if(window.APP&&APP.native){(function(){
/* ---------- tuning ---------- */
const RP={KEY:"tol_remprompt384",
 MIN_LESSONS:2,       /* finished lessons before the first prompt */
 MIN_DAYS:5,          /* study days in the last 21 before the reminder uses their own time */
 DEFAULT:"19:00",     /* otherwise (local time) */
 SLOW_AFTER:3,        /* "Not now" in a row before it slows down */
 SLOW_DAYS:7,         /* then at most once every this many days */
 DELAY:2600,          /* ms after Home opens (v228's ask waits 1800) */
 SETTINGS_WAIT:30*60e3,/* a trip to iOS Settings counts if they come back within this */
 HEADS:["Engineering is already hard enough. Let us do the reminding.",
  "You have enough to remember. We’ll handle this one.",
  "Formulas are your job. Reminders are ours.",
  "One less thing to keep in your head.",
  "Good habits need a nudge. We’ll keep it to one a day."]};
window.RP384=RP;

const load=()=>{try{const o=JSON.parse(localStorage.getItem(RP.KEY)||"{}");return o&&typeof o=="object"?o:{}}catch(e){return {}}};
const keep=o=>{try{localStorage.setItem(RP.KEY,JSON.stringify(o))}catch(e){}};
const rem=()=>(typeof st!="undefined"&&st.rem)||{};
const LN=()=>{try{return (window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications)||null}catch(e){return null}};
async function perm(){try{const N=LN();if(!N)return "none";const p=await N.checkPermissions();return (p&&p.display)||"none"}catch(e){return "none"}}
/* off = the in-app switch is off, or iOS isn't allowing them */
async function state(){const d=await perm();return {off:!(rem().on&&d=="granted"),denied:d=="denied",perm:d}}
const lessons=()=>{try{return Object.keys(st.doneAt||{}).length}catch(e){return 0}};
function calm(){try{return view=="learn"&&!document.hidden&&!document.getElementById("scrim")&&!document.getElementById("fr302")
 &&!document.querySelector(".co176,#coach")&&!(typeof CO176!="undefined"&&CO176)&&(!st.ob176||st.ob176=="done")}catch(e){return false}}
function due(s,now){now=now||Date.now();const t=today();
 if(lessons()<RP.MIN_LESSONS||s.day==t||s.onDay==t)return false;
 if((s.nots||0)>=RP.SLOW_AFTER&&s.last&&now-s.last<RP.SLOW_DAYS*864e5-36e5)return false;/* an hour of slack for DST */
 return true}
window.rpDue384=()=>due(load());

/* ---------- the sheet ---------- */
let PEND=false,DECIDED=false,WATCH=0;
function head(s){const n=Math.max(0,(s.shown||1)-1);return RP.HEADS[n%RP.HEADS.length]}
function show(denied){const s=load();s.day=today();s.last=Date.now();s.shown=(s.shown||0)+1;keep(s);DECIDED=false;
 const t=time384(),own=!!(rem().time&&/^\d\d:\d\d$/.test(rem().time));
 sheet(`<div class="rp384" data-denied="${denied?1:0}"><p class="kick blue">Reminders</p><h2 class="sht">${head(s)}</h2>
<p class="body">At most one a day, around ${clock384(t)}, ${own?"the time you picked":learned384()!=null?"when you usually study":"until we see when you usually study"}. None on days you’ve practiced, and they pause if you ignore them.</p>
<p class="body rp384n" hidden>In the iPhone’s Settings, open this app, then Notifications, and switch on Allow Notifications.</p>
<button class="btn" id="rp384y" onclick="rp384Yes()">Turn on reminders</button><button class="btn ghost" id="rp384x" onclick="rp384No()">Not now</button></div>`,"var(--blue)")}
window.rp384Show=show;

/* switched on: today is done, the "Not now" run resets */
function wasOn(){const s=load();s.onDay=today();s.nots=0;s.set=0;keep(s)}
function watchOn(){clearInterval(WATCH);let n=0;WATCH=setInterval(()=>{n++;if(rem().on){clearInterval(WATCH);perm().then(d=>{if(d=="granted")wasOn()})}else if(n>=1200)clearInterval(WATCH)},500)}
function openSettings(){try{const a=document.createElement("a");a.href="app-settings:";a.style.display="none";document.body.appendChild(a);a.click();a.remove()}catch(e){}}
window.rp384Yes=async function(){DECIDED=true;const x=await state();
 if(!x.off){try{closeSheet()}catch(e){}wasOn();return}
 if(x.denied){const s=load();s.set=Date.now();keep(s);openSettings();
  try{const n=document.querySelector("#scrim .rp384n"),y=document.getElementById("rp384y"),q=document.getElementById("rp384x");
   if(n)n.hidden=false;if(q)q.remove();if(y){y.textContent="Done";y.setAttribute("onclick","closeSheet()")}}catch(e){}
  return}
 watchOn();try{window.remYes()}catch(e){}};/* v228: closes the sheet, asks iOS (or just switches on if allowed) */
window.rp384No=function(){DECIDED=true;const s=load();s.nots=(s.nots||0)+1;keep(s);closeSheet()};
/* dragged down or tapped outside: a "Not now". Replaced by another sheet (closeSheet(true)): not counted. */
try{const _cs=closeSheet;closeSheet=function(now){try{if(!now&&!DECIDED&&document.querySelector("#scrim .rp384")){DECIDED=true;const s=load();s.nots=(s.nots||0)+1;keep(s)}}catch(e){}
 return _cs.apply(this,arguments)}}catch(e){}

/* ---------- reminder time (replaces v327's rule; a time picked in Settings still wins) ----------
   Seth: "Nobody asks when you want to be reminded. We should use the data we collect to send one maybe around 7
   o'clock at night." At least 5 study days in the last 21 → the usual time (v327's busiest-hour median, 20 min
   early, rounded down to 5 min); otherwise 19:00. Always kept in 08:00–21:30 local. Uses st.rem.ts327 + st.doneAt. */
const pad2=n=>String(n).padStart(2,"0"),fmt=v=>pad2(Math.floor(v/60))+":"+pad2(v%60);
/* release b389: a time shown in words follows the phone's 12/24-hour setting ("7 pm" in the US, "19:00" in a 24-hour locale);
   the Settings <input type=time> and the schedule keep "HH:MM" */
function clock384(hm){try{const [h,m]=String(hm).split(":").map(Number);if(!(h>=0)||!(m>=0))return hm;
 if(!new Intl.DateTimeFormat(undefined,{hour:"numeric"}).resolvedOptions().hour12)return pad2(h)+":"+pad2(m);
 return new Date(2000,0,1,h,m).toLocaleTimeString(undefined,{hour:"numeric",minute:m?"2-digit":undefined}).replace(/[\s\u202f]*([AaPp])\.?\s*[Mm]\.?$/,(x,c)=>" "+c.toLowerCase()+"m")}catch(e){return hm}}
window.clock384=clock384;
const clampM=v=>Math.max(8*60,Math.min(21*60+30,v));
function times384(now){const r=rem(),from=(now||Date.now())-21*864e5,a=(Array.isArray(r.ts327)?r.ts327:[]).map(Number).filter(t=>t>0);
 try{Object.values(st.doneAt||{}).forEach(t=>{t=+t;if(t>0&&!a.some(x=>Math.abs(x-t)<6e4))a.push(t)})}catch(e){}
 return a.filter(t=>t>=from&&t<=(now||Date.now())+6e4).sort((x,y)=>y-x).slice(0,30)}
function learned384(now){const ts=times384(now);if(new Set(ts.map(t=>new Date(t).toDateString())).size<RP.MIN_DAYS)return null;
 const pts=ts.map((t,i)=>{const d=new Date(t);return {m:d.getHours()*60+d.getMinutes(),w:Math.pow(.9,i)}});
 const hw=new Array(24).fill(0);pts.forEach(p=>hw[Math.floor(p.m/60)]+=p.w);
 let best=0,bs=-1;for(let h=0;h<24;h++){const s=hw[h]+.5*(hw[(h+23)%24]+hw[(h+1)%24]);if(s>bs+1e-9){bs=s;best=h}}
 const c=best*60+30,win=pts.map(p=>{const d=((p.m-c)%1440+2160)%1440-720;return {m:c+d,w:p.w,d}}).filter(p=>Math.abs(p.d)<=90).sort((x,y)=>x.m-y.m);
 const W=win.reduce((s,p)=>s+p.w,0);let acc=0,med=c;for(const p of win){acc+=p.w;if(acc>=W/2){med=p.m;break}}
 return clampM(((Math.floor((med-20)/5)*5)%1440+1440)%1440)}
function time384(now){const t=rem().time;if(t&&/^\d\d:\d\d$/.test(t))return t;const m=learned384(now);return m==null?RP.DEFAULT:fmt(m)}
window.remTime384=time384;

/* ---------- what the reminders say: written here from the phone's own data (v228/v327's text is replaced) ----------
   Seth picked the voice: "Your professor will get to trusses eventually. You could get there tonight." and "One lesson.
   Shorter than the meeting you just sat through." A small wry line about their real life, concrete topic names, no
   guilt, no "Ready to", no exclamation marks. Rules from him: only name a topic from a course they picked (their next
   lesson, its unit, its course); no line about past mistakes; plain sentences only (no colon, dash, semicolon or
   ellipsis anywhere: a name that has one is left out and the line falls back). Title = the next lesson (or its course),
   body = the line. Title <= 35 chars, body <= 90. Rotation: never the same template two reminders running, never the
   same title + text twice within 14 days (a day with nothing new is skipped); history in tol_remprompt384, not st.
   Full list in docs/NOTIFICATIONS.md. */
const DAILY=[1,2,3,5,7].map(d=>7000+d),RECAP=7010,DAY=864e5;
const PUNCT=/[:;…–—‒―]|\s-|-\s|--/;/* colon, semicolon, ellipsis, dashes; hyphens inside words are fine */
window.RP384PUNCT=PUNCT;
const nm=(s,n)=>{s=String(s==null?"":s);try{s=new DOMParser().parseFromString(s,"text/html").body.textContent||""}catch(e){s=s.replace(/<[^>]*>/g,"")}
 s=s.replace(/\s+/g," ").trim().replace(/[.!?,]+$/,"");return !s||/[$\\{}=]|undefined|null|#\d/.test(s)||PUNCT.test(s)||s.length>n?"":s};
const low=s=>s&&/^[A-Z][a-z]/.test(s)&&!/^[A-Z][a-z]*[A-Z]/.test(s.split(" ")[0])?s[0].toLowerCase()+s.slice(1):s;
/* the next lesson in a course they picked (current course first, then their other courses); only its own names are used */
function facts384(){const f={title:"",course:"",unit:"",topic:"",left:0,pct:-1,lesson:"",sub:""};
 try{const picked=(st.subj||[]).slice(),ord=s=>{let best=null;tree(s).forEach(sec=>sec.units.forEach(u=>u.ls.forEach(l=>{if(!isDone(l)&&isOpen(l)&&(!best||l.lv<best.lv))best=l})));return best};
  let l=null;const c=curSub&&curSub();if(c&&picked.includes(c.id))l=ord(c.id);if(!l)for(const s of picked){l=ord(s);if(l)break}
  if(l&&picked.includes(l.sub)){f.lesson=l.id;f.sub=l.sub;f.title=nm(l.title,35);f.course=nm(String(l.subName||"").replace(/\s*\([^)]*\)\s*$/,""),24);/* "Physics 1 (algebra)" → "Physics 1" */let all=0,done=0;
   tree(l.sub).forEach(sec=>sec.units.forEach(u=>{u.ls.forEach(x=>{all++;if(isDone(x))done++});if(u.ls.includes(l)){f.unit=/,/.test(u.br||"")?"":nm(u.br,22);/* "Trusses, frames and machines" reads badly mid-sentence */f.left=u.ls.filter(x=>!isDone(x)).length}}));
   f.pct=all?Math.round(100*done/all):-1;f.topic=low(f.unit||nm(l.title,22))}}catch(e){}
 return f}
/* who they are (Seth: "Working engineers need different motivation than students then other people"): st.who from the
   old first run / beta sheet / Settings "I am" (hs, stu, eng, adult, young; "+"-joined allowed), else st.help358 from
   first run v2 ("class" = Pass my classes). eng → engineer; stu, or no who and "class" → student; anything else or
   nothing → neutral. Lines never claim more than that (no "your exam", "your boss"). */
function group384(){try{const w=String(st.who||"").split("+");if(w.includes("eng"))return "eng";if(w.includes("stu"))return "stu";
 if(!st.who&&Array.isArray(st.help358)&&st.help358.includes("class"))return "stu"}catch(e){}return "any"}
window.rpGroup384=group384;
/* per group: short (2, no names), course, topic (needs a topic; `ev` = evening send), unit 1 or 2 left, back, progress */
const SAY={
 stu:{short:["Got 5 minutes? That’s one lesson.","Five minutes between classes counts."],
  course:(C,ev)=>ev?`${C} before bed. One lesson, then you’re done.`:`${C} before class. One lesson, then you’re done.`,
  topic:(t,ev)=>`Your professor will get to ${t} eventually. You could get there ${ev?"tonight":"today"}.`,
  unit1:U=>`${U} is one lesson from done. Close it out.`,unit2:U=>`Two lessons and ${U} is done.`,
  back:U=>`${U} hasn’t moved. Neither has the syllabus.`,
  back2:(C,n)=>`${C} has been waiting ${n} days. It’s not mad, just disappointed.`,   /* release b389: Seth's pick, first choice */
  pct:(p,C)=>`${p}% through ${C}. The other ${100-p}% isn’t going anywhere.`},
 eng:{short:["One lesson. Shorter than the meeting you just sat through.","Five minutes to keep the fundamentals warm."],
  course:(C,ev)=>`Five minutes of ${C}. Cheaper than relearning it on a deadline.`,
  topic:(t,ev)=>`Five minutes on ${t}. Cheaper than finding out on the job.`,
  unit1:U=>`Last one in ${U}. Sign it off.`,
  unit1b:U=>`${U}, one lesson to go. You’ve sat through longer stand ups.`,   /* release b389: Seth's pick, first choice */unit2:U=>`Two lessons and ${U} is signed off.`,
  back:U=>`${U} is where you left it. No ticket required.`,
  pct:(p,C)=>`${p}% through ${C}. The rest is five minutes at a time.`},
 any:{short:["Got 5 minutes? That’s one lesson.","Five minutes, and you’ll know how one more thing works."],
  course:(C,ev)=>`${C} isn’t going to learn itself. 5 minutes?`,
  topic:(t,ev)=>`Next up is ${t}. Five minutes, and it makes more sense.`,
  unit1:U=>`One lesson left in ${U}. Then you can say you get it.`,unit2:U=>`Two lessons and ${U} is done.`,
  back:U=>`${U} is right where you left it.`,
  pct:(p,C)=>`${p}% through ${C}. The other ${100-p}% isn’t going anywhere.`}};
/* release b389: one hand-written curious hook per course (Seth picked "Five minutes and you'll know why bridges have
   triangles in them"; a generated hook source was tried and dropped). The 8 courses the first run suggests most
   (REC176 + SUG358: mech, phys1a, design, vocab, aero, gdt, statics, mfg), each from a real early lesson in it.
   Said only when the next lesson is in that course, and each line at most once in 30 days (words384 below). */
const HOOK384={
 mech:"Five minutes and you’ll know why a small gear turning a big one gains twisting force.",          /* mech-gear-2 */
 phys1a:"Five minutes and you’ll know why 3 blocks plus 4 blocks can leave you 5 blocks away.",          /* p1-vec-4 */
 design:"Five minutes and you’ll know why a risk score of 40 can come before one of 147.",              /* design-proc-2 */
 vocab:"Five minutes and you’ll know why H7 is always a hole and g6 is always a shaft.",                 /* vocab2 */
 aero:"Five minutes and you’ll know why flying twice as fast gives four times the lift.",                 /* aero1 */
 gdt:"Five minutes and you’ll know why an old print can look right and make the wrong part.",       /* gdt-read-3 */
 statics:"Five minutes and you’ll know why the same force twists harder the farther out it acts.",       /* st-fm-2 */
 mfg:"Five minutes and you’ll know why thick plastic parts get dents as they cool."};                    /* mfg-injection-molding-2 */
window.HOOK384=HOOK384;
/* every line that can be said on a day `away` days after the last practice, sent at hour `hr`: {t, w, title, body} */
function lines384(f,away,g,hr){const S=SAY[g||group384()]||SAY.any,T=f.title||f.course||"Tolerance",ev=(hr==null?19:hr)>=17,o=[],add=(t,w,title,body)=>o.push({t,w,title,body});
 S.short.forEach(b=>add("short",.8,T,b));
 if(f.course)add("course",1,T,S.course(f.course,ev));
 if(f.topic)add("topic",1.15,T,S.topic(f.topic,ev));
 if(f.sub&&HOOK384[f.sub])add("hook",1.25,T,HOOK384[f.sub]);
 if(f.unit&&f.left==1){if(S.unit1b)add("unit",1.4,T,S.unit1b(f.unit));add("unit",1.3,T,S.unit1(f.unit))}
 if(f.unit&&f.left==2)add("unit",1.1,T,S.unit2(f.unit));
 if(away>=3&&(f.unit||f.course)){if(S.back2&&f.course&&away>=2)add("back",1.2,T,S.back2(f.course,away));add("back",1.1,T,S.back(f.unit||f.course))}
 if(f.course&&f.pct>=10&&f.pct<=90)add("pct",.9,T,S.pct(f.pct,f.course));
 return o.filter(x=>x.title.length<=35&&x.body.length<=90&&!PUNCT.test(x.title+" "+x.body))}
window.rpLines384=lines384;window.rpFacts384=facts384;window.RP384SAY=SAY;
const PAUSE={t:"pause",title:"Pausing these",body:"They don’t seem to help, so we’ll stop. Switch them back on in Settings anytime."};
function words384(list,now){const k=load(),f=facts384(),last=(()=>{const d=new Date(st.last||NaN);return isNaN(d)?null:d})();
 /* what was planned and is now in the past went out: keep 30 days of it */
 const sent=(Array.isArray(k.sent)?k.sent:[]).concat((Array.isArray(k.plan)?k.plan:[]).filter(x=>x&&x.at<=now)).filter(x=>x&&x.at>now-30*DAY).slice(-40);
 const plan=[],items=list.filter(x=>x&&DAILY.includes(x.id)&&x.schedule).sort((a,b)=>new Date(a.schedule.at)-new Date(b.schedule.at));
 for(const x of items){const at=+new Date(x.schedule.at),all=sent.concat(plan),prev=all.length?all[all.length-1].t:"";let pick;
  if(x.id==7007)pick=PAUSE;else{
   const away=last?Math.round((new Date(at).setHours(0,0,0,0)-new Date(last).setHours(0,0,0,0))/DAY):1;
   const used=t=>Math.max(0,...all.filter(y=>y.t==t).map(y=>y.at)),fresh=c=>{const u=used(c.t);return u?1-Math.exp(-Math.max(0,at-u)/DAY/3):1};
   const said=c=>all.some(y=>y.x==c.title+"|"+c.body&&at-y.at<14*DAY)||c.t=="hook"&&all.some(y=>String(y.x).endsWith("|"+c.body)&&at-y.at<30*DAY);
   const C=lines384(f,away,null,new Date(at).getHours());
   let ok=C.filter(c=>c.t!=prev&&!said(c));if(!ok.length)ok=C.filter(c=>!said(c));
   const fb=c=>{const u=Math.max(0,...all.filter(y=>String(y.x).endsWith("|"+c.body)).map(y=>y.at));return u?1-Math.exp(-Math.max(0,at-u)/DAY/7):1};
   const sc=c=>c.w*fresh(c)*(.4+.6*fb(c));/* a line not seen lately beats one seen yesterday under another title */
   pick=ok.sort((a,b)=>sc(b)-sc(a))[0];
   /* every line was said in the last 14 days (same next lesson for two weeks): skip that day rather than repeat */
   if(!pick){list.splice(list.indexOf(x),1);continue}}
  x.title=pick.title;x.body=pick.body;x.extra=Object.assign({},x.extra||{},{t:pick.t,lesson:x.id==7007?"":(f.lesson||(x.extra&&x.extra.lesson)||"")});
  plan.push({t:pick.t,x:pick.title+"|"+pick.body,at})}
 k.sent=sent;k.plan=plan;keep(k)}

/* ---------- weekly recap: Sunday 19:00, this Monday-Sunday against the week before; nothing for a week with none ---------- */
function recap384(now){now=new Date(now||Date.now());const sun=new Date(now);sun.setDate(sun.getDate()+(7-sun.getDay())%7);sun.setHours(19,0,0,0);
 if(sun<=now)sun.setDate(sun.getDate()+7);
 const mon=new Date(sun);mon.setDate(mon.getDate()-6);mon.setHours(0,0,0,0);const pm=new Date(mon);pm.setDate(pm.getDate()-7);
 const all=Object.values((typeof st!="undefined"&&st.doneAt)||{}).map(Number),ts=all.filter(t=>t>=+mon&&t<=+now);
 if(!ts.length)return null;const n=ts.length,d=new Set(ts.map(t=>new Date(t).toDateString())).size,p=all.filter(t=>t>=+pm&&t<+mon).length;
 const L=k=>`${k} lesson${k==1?"":"s"}`;
 const body=p&&n>p?`${L(n)} this week, ${n-p} more than the week before. Nice.`:p&&n==p?`${L(n)} this week, same as the week before.`:`${L(n)} on ${d} day${d==1?"":"s"} this week.`;
 return {id:RECAP,title:"Your week",body,schedule:{at:sun,allowWhileIdle:true},extra:{lesson:"",t:"recap"}}}
window.rpRecap384=recap384;

/* the rewrite, in place (v327 reads its own list back for st.rem.plan327): new time, new words, recap, one a day */
function fix384(list,now){now=now||Date.now();if(!Array.isArray(list)||!list.some(x=>x&&DAILY.includes(x.id)))return list;
 const own=!!(rem().time&&/^\d\d:\d\d$/.test(rem().time)),[h,m]=time384(now).split(":").map(Number);
 for(const x of list){if(!x||!DAILY.includes(x.id))continue;
  if(!own&&x.schedule&&x.schedule.at){const a=new Date(x.schedule.at);a.setHours(h,m,0,0);x.schedule.at=a}}
 for(let i=list.length-1;i>=0;i--){const x=list[i];if(x&&(x.id==RECAP||DAILY.includes(x.id)&&x.schedule&&+new Date(x.schedule.at)<=now+6e4))list.splice(i,1)}
 const r=recap384(now),day=x=>new Date(x.schedule.at).toDateString();
 if(r&&!list.some(x=>x.id==7007&&day(x)==day(r))){for(let i=list.length-1;i>=0;i--)if(day(list[i])==day(r))list.splice(i,1);list.push(r)}
 try{words384(list,now)}catch(e){}
 return list}
window.rpFix384=fix384;
/* hand-off point: Capacitor.Plugins.LocalNotifications is read fresh on every call (v228 plug204, v327 LN, v361's getter) */
try{const P=window.Capacitor&&Capacitor.Plugins,d=P&&Object.getOwnPropertyDescriptor(P,"LocalNotifications");if(d){
 let src=null,wr=null,real=d.value;const prev=()=>d.get?d.get.call(P):real;
 const wrap=R=>new Proxy({},{get(_,k){const v=R[k];
  if(k==="schedule"&&typeof v=="function")return function(o){try{if(o&&o.notifications){fix384(o.notifications);if(!o.notifications.length)return Promise.resolve()}}catch(e){}return v.apply(R,arguments)};
  if(k==="cancel"&&typeof v=="function")return function(o){try{const l=o&&o.notifications;if(Array.isArray(l)&&l.some(x=>x&&x.id==7001)&&!l.some(x=>x&&x.id==RECAP))l.push({id:RECAP})}catch(e){}return v.apply(R,arguments)};
  return typeof v=="function"?v.bind(R):v}});
 Object.defineProperty(P,"LocalNotifications",{configurable:true,enumerable:true,
  get(){const r=prev();if(!r)return r;if(src!==r){src=r;wr=wrap(r)}return wr},set(v){if(d.set)d.set.call(P,v);else real=v}})}}catch(e){}
/* the Settings field and v228's ask show this time, not v327's */
try{const _set=settings;settings=function(){const out=_set.apply(this,arguments);try{
 const i=document.querySelector('#phone220 + .group input[type=time]');if(i&&!(rem().time))i.value=time384()}catch(e){}return out}}catch(e){}

/* ---------- when ---------- */
async function tryShow(){try{if(!PEND||!calm())return;const s=load();if(!due(s)){PEND=false;return}
 const x=await state();if(!x.off){PEND=false;return}
 if(!calm()||!due(load()))return;PEND=false;show(x.denied)}catch(e){}}
window.rp384Try=tryShow;
try{const _f=finishSession;finishSession=function(){const kind=SS&&SS.kind;const r=_f.apply(this,arguments);try{if(kind=="lesson")PEND=true}catch(e){}return r}}catch(e){}
try{const _l=learn;learn=function(){const r=_l.apply(this,arguments);try{if(PEND)setTimeout(tryShow,RP.DELAY)}catch(e){}return r}}catch(e){}

/* v228's first ask is that day's prompt; if this one already showed today, v228's is dropped */
try{const _sh=sheet;sheet=function(h){try{if(typeof h=="string"&&h.indexOf("remYes()")>=0&&h.indexOf("rp384")<0){const s=load();
 if(s.day==today())return;s.day=today();s.last=Date.now();keep(s);
 const r=_sh.apply(this,arguments);try{const b=document.querySelector("#scrim .sheet .body");if(b&&!(rem().time))b.textContent=b.textContent.replace(/\(\d\d:\d\d\)/,"("+clock384(time384())+")")}catch(e){}return r}}catch(e){}
 return _sh.apply(this,arguments)}}catch(e){}

/* Settings switch turned on: counts as turned on today */
try{const _s=window.remSet;window.remSet=async function(v){const r=await _s.apply(this,arguments);try{if(v&&rem().on&&await perm()=="granted")wasOn()}catch(e){}return r}}catch(e){}

/* back from iOS Settings: allowed now → switch reminders on (no prompt: iOS answers at once) */
document.addEventListener("visibilitychange",()=>{if(document.hidden)return;const s=load();if(!s.set||Date.now()-s.set>RP.SETTINGS_WAIT)return;
 perm().then(d=>{if(d!="granted")return;const o=load();o.set=0;keep(o);
  if(rem().on){wasOn();try{closeSheet()}catch(e){}}else{DECIDED=true;watchOn();try{window.remYes()}catch(e){}}})});
})()}

/* ---------- first run: the goals page can't be skipped (web and app) ----------
   Seth: "Don't let them skip the onboarding." v358's goals page ("What should Tolerance help you with?") showed "Skip"
   with nothing ticked. Now its button is disabled and reads "Pick at least one" until the first tick; the button,
   FR302.next and a swipe all ask FR302.can (back still works). FR302.go itself is left alone (dev tools jump pages). Replay intro (FR302.replay), the other
   pages, Work it out's Skip, the tour's Skip and what FR302.finish writes are unchanged. So st.help358 is never empty
   for a new install, which also gives the reminders a group (v384 group384). */
try{if(typeof FR302!="undefined"&&typeof W358!="undefined"){
 const need=()=>!FR302.replay&&W358.goals.size==0;
 const _can=FR302.can;FR302.can=function(){try{if(FR302.pages[FR302.i]=="goals"&&need())return false}catch(e){}return _can.apply(this,arguments)};
 const _foot=FR302.foot;FR302.foot=function(){const r=_foot.apply(this,arguments);try{if(FR302.pages[FR302.i]=="goals"&&need()){
  const b=document.querySelector("#fr302foot .fr-btn");if(b){b.disabled=true;b.textContent="Pick at least one"}}}catch(e){}return r}}}catch(e){}

/* ---------- build wiring (FB.ver, version.json, NEWS and codemap at merge) ---------- */
try{TF48.unshift({b:"b384",k:"rp384",t:"Reminder prompt when notifications are off",c:"iPhone app only. With reminders off (fresh install, or Settings → Reminder Off, or notifications off in iOS Settings): finish 2 lessons, go Home. After about 3 s a sheet says \"Engineering is already hard enough. Let us do the reminding.\" with Turn on reminders and Not now. Not now: it closes and does not come back today. Tomorrow, after a lesson: a different headline. Turn on reminders: the real iOS question appears (or, if you said Don't Allow before, iOS Settings opens on this app with one line saying where the switch is; switch on and come back: the Reminder switch in Settings is On). With reminders on it never shows. Pending reminders now sit at 19:00 (or about 20 min before your usual study time after 5 study days) with new titles."})}catch(e){}
try{TF48.unshift({b:"b384",k:"ob384",t:"First run: pick at least one goal",c:"Fresh install (or a new Tol Beta account): on \"What should Tolerance help you with?\" the button reads Pick at least one and does nothing; swiping left does nothing. Tick one row: it says Continue and moves on. Back arrow still goes back. Settings → Replay intro is unchanged."})}catch(e){}
