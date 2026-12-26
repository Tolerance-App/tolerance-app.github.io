/* ===== v327 (2026-12-10): daily reminder at the learned time, with rotating messages ===== (docs/LAUNCH_PLAN.md → Phase 9)
   Seth: "lets make sure we have good notifications, and that they are timed right for now. Then build 1 and 2."
   (1 = time learned from history, skip if done, back-off; 2 = rotating messages with a recency penalty, after Duolingo's
   "sleeping, recovering bandit", Yancey & Settles, KDD 2020, without the learning part.)
   v228 keeps everything it did (ask, Settings, permission, tap-to-open, the 1,2,3,5 then 7 day back-off, skip when
   practiced today). Its functions are private, so this layer schedules the same ids (7001–7007) about 1.2 s after every
   moment v228 schedules: iOS replaces a pending notification with the same id, so there are never two.
   1. Timing: practice times come from every finished session (st.rem.ts327, last 30, new field) topped up with
      st.doneAt. Recent ones count more (0.9 per step back). The busiest hour (with its neighbours at half weight) wins;
      the reminder goes 20 min before the median time in that window, rounded down to 5 min, kept in 08:00–21:30.
      Fewer than 3 times known: 19:00. A time the user picked in Settings still wins.
   2. Messages: 9 calm templates. Each day's reminder picks the eligible one with the best weight × freshness
      (1 − e^(−days since last shown / 3)); never the same one two reminders running. What was shown is remembered in
      st.rem.shown327 {template: time}. Day 7 keeps the pause note. extra.t names the template (for later stats).
   Does nothing on the website (APP.native). Nothing is sent to a server. */
try{FB.ver="b327"}catch(e){}

if(window.APP&&APP.native){(function(){
const IDS=[1,2,3,5,7].map(d=>7000+d);
const rem=()=>st.rem||(st.rem={});
const LN=()=>{try{return (window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications)||null}catch(e){return null}};
const pad2=n=>String(n).padStart(2,"0");
const clampM=v=>Math.max(8*60,Math.min(21*60+30,v));
const fmt=v=>pad2(Math.floor(v/60))+":"+pad2(v%60);
const strip=t=>{t=String(t||"");try{t=new DOMParser().parseFromString(t,"text/html").body.textContent||""}catch(e){t=t.replace(/<[^>]*>/g,"")}return t.trim().replace(/[.!?:;,]+$/,"")};

/* ---------- 1. learned time ---------- */
function times327(){const r=rem(),a=(Array.isArray(r.ts327)?r.ts327:[]).filter(t=>+t>0).map(Number);
 /* doneAt is written by the same finish as ts327, ms apart: skip any within 60 s of one already counted */
 Object.values(st.doneAt||{}).forEach(t=>{t=+t;if(t>0&&!a.some(x=>Math.abs(x-t)<6e4))a.push(t)});
 return a.sort((x,y)=>y-x).slice(0,30)}/* newest first */
function learned327(){const ts=times327();if(ts.length<3)return null;
 const pts=ts.map((t,i)=>{const d=new Date(t);return {m:d.getHours()*60+d.getMinutes(),w:Math.pow(.9,i)}}).filter(p=>!isNaN(p.m));
 if(pts.length<3)return null;
 const hw=new Array(24).fill(0);pts.forEach(p=>hw[Math.floor(p.m/60)]+=p.w);
 let best=0,bs=-1;for(let h=0;h<24;h++){const s=hw[h]+.5*(hw[(h+23)%24]+hw[(h+1)%24]);if(s>bs+1e-9){bs=s;best=h}}
 /* window of ±90 min around the busiest hour, unwrapped around midnight so 23:50 and 00:10 sit side by side */
 const c=best*60+30,win=pts.map(p=>{let d=((p.m-c)%1440+2160)%1440-720;return {m:c+d,w:p.w,d}}).filter(p=>Math.abs(p.d)<=90);
 win.sort((x,y)=>x.m-y.m);const W=win.reduce((s,p)=>s+p.w,0);let acc=0,med=c;
 for(const p of win){acc+=p.w;if(acc>=W/2){med=p.m;break}}
 return clampM(((Math.floor((med-20)/5)*5)%1440+1440)%1440)}
function time327(){const t=rem().time;if(t&&/^\d\d:\d\d$/.test(t))return t;const m=learned327();return m==null?"19:00":fmt(m)}
window.remTime327=time327;

/* ---------- 2. what to say ---------- */
function next327(){try{const ord=s=>{let best=null;tree(s).forEach(sec=>sec.units.forEach(u=>u.ls.forEach(l=>{if(!isDone(l)&&isOpen(l)&&(!best||l.lv<best.lv))best=l})));return best};
 let l=ord(curSub().id);if(!l)for(const s of st.subj||[]){l=ord(s);if(l)break}return l||null}catch(e){return null}}
function facts327(){const f={streak:+st.streak||0,title:"",unitLeft:0,unit:"",pct:0,course:"",last:"",lesson:"",miss:0};
 try{f.miss=Object.keys(st.miss||{}).filter(k=>typeof QX!="undefined"&&QX[k]).length}catch(e){}
 const l=next327();
 if(l){f.title=strip(l.title);f.lesson=l.id;f.course=strip(l.subName);
  try{let all=0,done=0;tree(l.sub).forEach(sec=>sec.units.forEach(u=>{u.ls.forEach(x=>{all++;if(isDone(x))done++});
    if(u.ls.includes(l)){f.unit=strip(u.br);f.unitLeft=u.ls.filter(x=>!isDone(x)).length}}));
   f.pct=all?Math.round(100*done/all):0}catch(e){}}
 try{const id=Object.keys(st.doneAt||{}).sort((a,b)=>st.doneAt[b]-st.doneAt[a])[0],x=id&&LS.find(y=>y.id==id);if(x)f.last=strip(x.title)}catch(e){}
 return f}
/* ok(f,day): can it be said. w: how good it usually is. text(f) */
const TPL=[
 {t:"streak",w:1.3,ok:(f,d)=>d==1&&f.streak>1&&f.title,text:f=>`Day ${f.streak+1}. Next up: ${f.title}.`},
 {t:"unit",w:1.2,ok:f=>f.title&&f.unit&&f.unitLeft>0&&f.unitLeft<=2,text:f=>f.unitLeft==1?`One lesson left in ${f.unit}: ${f.title}.`:`Two lessons left in ${f.unit}. Next: ${f.title}.`},
 {t:"miss",w:1.15,ok:f=>f.miss>0,text:f=>`${f.miss} mistake${f.miss==1?" is":"s are"} ready to review.`},
 {t:"back",w:1.1,ok:(f,d)=>d>=3&&f.title,text:f=>`Pick up where you left off: ${f.title}.`},
 {t:"course",w:1,ok:f=>f.title&&f.course&&f.pct>=10&&f.pct<=95,text:f=>`You’re ${f.pct}% through ${f.course}. Next: ${f.title}.`},
 {t:"start",w:1,ok:f=>f.title&&f.course&&f.pct<10,text:f=>`Next in ${f.course}: ${f.title}.`},
 {t:"next",w:1,ok:f=>f.title,text:f=>`Your next lesson: ${f.title}.`},
 {t:"last",w:.95,ok:f=>f.title&&f.last&&f.last!=f.title,text:f=>`Last time: ${f.last}. Next: ${f.title}.`},
 {t:"short",w:.6,ok:()=>true,text:()=>"A short lesson is ready when you are."}];
const PAUSE="These reminders don’t seem to help, so we’ll pause them. Turn them back on anytime in Settings.";
/* pick per day: eligible, best weight × freshness, not the one just before */
function pick327(days,f,now){const shown=Object.assign({},rem().shown327||{}),out={};let prev="";
 days.forEach(x=>{if(x.d==7){out[7]={t:"pause",body:PAUSE};return}
  let best=null,bs=-1;TPL.forEach(T=>{if(!T.ok(f,x.d)||T.t==prev)return;
   const ago=shown[T.t]?(x.at-shown[T.t])/864e5:1e9,s=T.w*(1-Math.exp(-Math.max(0,ago)/3));
   if(s>bs+1e-9){bs=s;best=T}});
  if(!best)best=TPL[TPL.length-1];out[x.d]={t:best.t,body:best.text(f)};shown[best.t]=+x.at;prev=best.t});
 return out}

/* ---------- 3. the plan: same days as v228 (1,2,3,5 after the last practice, then the day-7 pause) ---------- */
function plan327(now){const r=rem(),mid=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
 let a=st.last?mid(st.last):null;if(r.from){const f=mid(r.from);f.setDate(f.getDate()-1);if(!a||isNaN(a)||f>a)a=f}
 if(!a||isNaN(a)){a=mid(now);a.setDate(a.getDate()-1)}
 const [h,m]=time327().split(":").map(Number);
 const days=[1,2,3,5,7].map(d=>{const at=new Date(a);at.setDate(at.getDate()+d);at.setHours(h,m,0,0);return {d,at}}).filter(x=>x.at>now);
 const f=facts327(),said=pick327(days,f,now);
 return days.map(x=>({id:7000+x.d,title:"Tolerance",body:said[x.d].body,schedule:{at:x.at,allowWhileIdle:true},
  extra:{lesson:x.d<7&&f.lesson?f.lesson:"",t:said[x.d].t}}))}
window.remPlan327=plan327;

/* reminders whose time has passed were shown: remember them for the freshness score */
function markShown(now){const r=rem(),p=Array.isArray(r.plan327)?r.plan327:[];let ch=false;
 r.shown327=r.shown327||{};p.forEach(x=>{if(x&&x.t&&x.at<=+now&&(!r.shown327[x.t]||r.shown327[x.t]<x.at)){r.shown327[x.t]=x.at;ch=true}});
 const left=p.filter(x=>x&&x.at>+now);if(left.length!=p.length){r.plan327=left;ch=true}return ch}

let CH=Promise.resolve(),T=0;
function run327(){CH=CH.then(async()=>{try{const N=LN();if(!N)return;const now=new Date();
 /* deleting the account: touch nothing (save() would write st back before the reload) */
 if(!rem().on||(typeof NET!="undefined"&&NET.dead136)){await N.cancel({notifications:IDS.map(id=>({id}))});return}
 const p=await N.checkPermissions();if(!p||p.display!="granted")return;
 if(typeof NET!="undefined"&&NET.dead136)return;
 markShown(now);
 const list=plan327(now);await N.cancel({notifications:IDS.map(id=>({id}))});
 if(list.length)await N.schedule({notifications:list});
 if(typeof NET!="undefined"&&NET.dead136)return;rem().plan327=list.map(n=>({t:n.extra.t,at:+n.schedule.at}));save()}catch(e){}});return CH}
/* after v228 has scheduled (its chain is a few native calls; 1.2 s leaves room) */
const soon=(ms)=>{clearTimeout(T);T=setTimeout(run327,ms||1200)};
window.remRun327=run327;

/* every finished session is a practice time (kept to the last 30) */
try{const _f327=finishSession;finishSession=function(){const kind=SS&&SS.kind;const r=_f327.apply(this,arguments);
 try{if(kind!="place"){const x=rem();x.ts327=(Array.isArray(x.ts327)?x.ts327:[]).concat(Date.now()).slice(-30);save()}soon()}catch(e){}return r}}catch(e){}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)soon()});
setTimeout(run327,4000);/* v228 runs at 2.5 s */
/* switched on (after the permission prompt, which can sit open for minutes: watch up to 10 min), switched off, time changed */
const waitOn=()=>{let n=0;const iv=setInterval(()=>{n++;if(rem().on||n>=1200){clearInterval(iv);soon(600)}},500)};
try{const _y=window.remYes;window.remYes=function(){const r=_y.apply(this,arguments);waitOn();return r}}catch(e){}
try{const _s=window.remSet;window.remSet=async function(v){const r=await _s.apply(this,arguments);soon(300);return r}}catch(e){}
try{const _a=window.remAt;window.remAt=function(){const r=_a.apply(this,arguments);soon();return r}}catch(e){}
try{const _d=del136Go;del136Go=async function(){const r=await _d.apply(this,arguments);soon(300);return r}}catch(e){}

/* show the learned time where v228 shows its own (Settings field, the ask sheet) */
try{const _set=settings;settings=function(){const out=_set.apply(this,arguments);try{
 const i=document.querySelector('#phone220 + .group input[type=time]');if(i&&!rem().time)i.value=time327()}catch(e){}return out}}catch(e){}
try{const _sh=sheet;sheet=function(h){try{if(typeof h=="string"&&h.indexOf("remYes()")>=0)
 h=h.replace(/\(\d\d:\d\d\)/,"("+time327()+")");arguments[0]=h}catch(e){}return _sh.apply(this,arguments)}}catch(e){}
})()}
