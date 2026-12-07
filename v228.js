/* ===== v228 (2026-12-06): iOS app haptics and one daily reminder (docs/APP_LAYER_PLAN.md, Build B) =====
   Does nothing on the website (APP.native from the app shell layer).
   1. Haptics: calm taps for right/wrong answers, slider detents, calculator keys, lesson finished, streak day.
      Settings → Haptics (st.haptics, on unless false).
   2. Reminder: one local notification a day, asked for after the first finished lesson, never on first launch.
      Days 1, 2, 3, 5 after the last practice, a last "pausing" note on day 7, then nothing until they practice.
      Settings → Reminder (st.rem). Nothing is sent to a server. */
try{FB.ver="b228"}catch(e){}

if(window.APP&&APP.native){

/* v42's update check starts 3 s after v42 loads, which can be before the app shell replaced check42; it then saw an
   older FB.ver and reloaded the app on the next calm screen. The bundle never updates itself, so disarm the reload. */
try{apply42=function(){};clearInterval(UPD42.timer);UPD42.timer=null;UPD42.pend=null}catch(e){}

/* ---------- 1. haptics ---------- */
const hapOn=()=>st.haptics!==false;
function haptic(method,arg){try{if(!hapOn())return;const H=plug204("Haptics");if(!H)return;const p=H[method](arg);if(p&&p.catch)p.catch(()=>{})}catch(e){}}
const tapLight=()=>haptic("impact",{style:"LIGHT"});
/* the website's vibration calls (blocked Continue, a wrong match) become a light tap; iOS has no web vibration */
try{Object.defineProperty(navigator,"vibrate",{configurable:true,value:()=>{tapLight();return true}})}catch(e){}
try{hap171=function(kind){tapLight();if(kind=="bad")setTimeout(tapLight,90)}}catch(e){}
try{const _kb=kbKey;kbKey=function(){tapLight();return _kb.apply(this,arguments)}}catch(e){}

/* sliders: a detent when the thumb crosses one of ~10 marks (every step if the slider has few), at most 1 per 40 ms */
const SL={el:null,k:null,at:0};
const detent=r=>{const lo=+r.min||0,hi=r.max===""?100:+r.max,step=+r.step||1,n=(hi-lo)/step;return n<=20?Math.round((+r.value-lo)/step):Math.floor((+r.value-lo)/(hi-lo)*10)};
const isRange=t=>!!(t&&t.matches&&t.matches("input[type=range]"));
document.addEventListener("pointerdown",e=>{if(isRange(e.target)){SL.el=e.target;SL.k=detent(e.target);haptic("selectionStart")}},true);
document.addEventListener("input",e=>{try{const r=e.target;if(!isRange(r))return;const k=detent(r);if(SL.el!==r){SL.el=r;SL.k=k;return}
 if(k===SL.k)return;SL.k=k;if(Date.now()-SL.at<40)return;SL.at=Date.now();haptic("selectionChanged")}catch(x){}},true);
const slEnd=()=>{if(SL.el){SL.el=null;haptic("selectionEnd")}};
document.addEventListener("pointerup",slEnd,true);document.addEventListener("pointercancel",slEnd,true);

/* ---------- 2. reminder ---------- */
const IDS=[1,2,3,5,7].map(d=>7000+d);
const rem=()=>st.rem||(st.rem={});
const LN=()=>plug204("LocalNotifications");
const pad2=n=>String(n).padStart(2,"0");
function clampT(h,m){let v=h*60+m;v=Math.max(8*60,Math.min(21*60+30,v));return pad2(Math.floor(v/60))+":"+pad2(v%60)}
/* the hour lessons are most often finished (st.doneAt), else 19:00 */
function usualTime(){const c={};Object.values(st.doneAt||{}).forEach(t=>{const d=new Date(t);if(!isNaN(d))c[d.getHours()]=(c[d.getHours()]||0)+1});
 const best=Object.keys(c).sort((a,b)=>c[b]-c[a]||b-a)[0];return best===undefined?"19:00":clampT(+best,0)}
const remTime=()=>rem().time||usualTime();
function nextLesson(){try{const ord=s=>{let best=null;tree(s).forEach(sec=>sec.units.forEach(u=>u.ls.forEach(l=>{if(!isDone(l)&&isOpen(l)&&(!best||l.lv<best.lv))best=l})));return best};
 let l=ord(curSub().id);if(!l)for(const s of st.subj||[]){l=ord(s);if(l)break}return l||null}catch(e){return null}}
function copyFor(day){const l=nextLesson(),title=l?String(l.title).replace(/<[^>]*>/g,""):"",miss=Object.keys(st.miss||{}).filter(k=>typeof QX!="undefined"&&QX[k]).length;
 if(day==7)return "These reminders don’t seem to help, so we’ll pause them. Turn them back on anytime in Settings.";
 const streak=+st.streak||0;
 if(day==1&&streak>1&&title)return `Day ${streak+1}. Next up: ${title}.`;
 if(day==2&&miss)return `${miss} mistake${miss==1?" is":"s are"} ready to review.`;
 return title?`Your next lesson: ${title}.`:"A short lesson is ready when you are."}
/* the dates to schedule: counted from the last practice (or the day reminders were switched on, if later) */
function plan(now){const r=rem(),mid=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
 let a=st.last?mid(st.last):null;if(r.from){const f=mid(r.from);f.setDate(f.getDate()-1);if(!a||f>a)a=f}
 if(!a||isNaN(a)){a=mid(now);a.setDate(a.getDate()-1)}
 const [h,m]=remTime().split(":").map(Number),l=nextLesson();
 return [1,2,3,5,7].map(d=>{const at=new Date(a);at.setDate(at.getDate()+d);at.setHours(h,m,0,0);return {d,at}}).filter(x=>x.at>now)
  .map(x=>({id:7000+x.d,title:"Tolerance",body:copyFor(x.d),schedule:{at:x.at,allowWhileIdle:true},extra:{lesson:x.d<7&&l?l.id:""}}))}
let CHAIN=Promise.resolve();
function schedule(){CHAIN=CHAIN.then(async()=>{try{const N=LN();if(!N)return;
 await N.cancel({notifications:IDS.map(id=>({id}))});
 if(!rem().on||(typeof NET!="undefined"&&NET.dead136))return;
 const p=await N.checkPermissions();if(!p||p.display!="granted")return;
 const list=plan(new Date());if(list.length)await N.schedule({notifications:list})}catch(e){}});return CHAIN}
window.remPlan220=plan;
async function turnOn(){const N=LN();if(!N)return false;let ok=false;try{const p=await N.requestPermissions();ok=!!p&&p.display=="granted"}catch(e){}
 const r=rem();r.on=ok;if(ok)r.from=new Date().toDateString();save();await schedule();
 if(!ok)try{toast48("Notifications are off for Tolerance. Turn them on in the iPhone’s Settings.")}catch(e){}
 return ok}
function turnOff(){rem().on=false;save();schedule()}
window.remYes=()=>{closeSheet();turnOn()};

/* asked after the first finished lesson, once more 3 lessons after "Not now" at the earliest, never on first launch */
const due=()=>{const r=rem();return !r.on&&(r.asks||0)<2&&(r.n||0)>=(r.next||1)};
function ask(){try{if(view!="learn"||document.getElementById("scrim")||SS&&SS.qs&&view=="lesson"||st.ob176=="tour"||st.ob176=="goal"||!due())return;
 const r=rem();r.asks=(r.asks||0)+1;r.next=(r.n||0)+3;save();
 sheet(`<p class="kick blue">Reminder</p><h2 class="sht">Want a daily reminder?</h2><p class="body">One a day, at the time you usually practice (${remTime()}). You can change or turn it off in Settings.</p><button class="btn" onclick="remYes()">Yes, remind me</button><button class="btn ghost" onclick="closeSheet()">Not now</button>`,"var(--blue)")}catch(e){}}
try{const _le=learn;learn=function(){const r=_le.apply(this,arguments);setTimeout(ask,1800);return r}}catch(e){}

/* ---------- lesson finished: success tap, streak tap, reschedule ---------- */
try{const _fin=finishSession;finishSession=function(){const kind=SS&&SS.kind,l=SS&&SS.l,newDay=st.last!==today();const r=_fin.apply(this,arguments);
 try{if(kind!="place"){const passed=!document.querySelector(".result .medal.fail");
  if(passed)haptic("notification",{type:"SUCCESS"});
  if(newDay&&st.last===today())setTimeout(()=>haptic("impact",{style:"MEDIUM"}),450);
  if(kind=="lesson"&&passed&&l){rem().n=(rem().n||0)+1;save()}
  schedule()}}catch(e){}return r}}catch(e){}

/* ---------- open, resume, tap ---------- */
document.addEventListener("visibilitychange",()=>{if(!document.hidden)schedule()});
setTimeout(schedule,2500);
function openFrom(id){try{if(view=="lesson")return;/* never pull someone out of a lesson */
 const l=id&&LS.find(x=>x.id==id);if(l&&st.subj&&st.subj.includes(l.sub)){st.cur=st.focus=l.sub;save()}
 try{closeSheet(true)}catch(e){}SS=null;home()}catch(e){}}
try{const N=LN();if(N&&N.addListener)N.addListener("localNotificationActionPerformed",ev=>{const x=ev&&ev.notification&&ev.notification.extra;setTimeout(()=>openFrom(x&&x.lesson),300)})}catch(e){}
try{const _del=del136Go;del136Go=async function(){await _del.apply(this,arguments);try{if(NET.dead136){const N=LN();if(N)await N.cancel({notifications:IDS.map(id=>({id}))})}}catch(e){}}}catch(e){}

/* ---------- Settings ---------- */
try{document.head.insertAdjacentHTML("beforeend",`<style id="app220css">
.seg220{display:flex;gap:4px;padding:3px;border-radius:99px;background:var(--s2);flex:none}
.seg220 button{min-width:46px;min-height:34px;border-radius:99px;font:inherit;font-size:13px;font-weight:700;color:var(--mu);border:0;background:transparent}
.seg220 button.on{background:var(--blue);color:#fff}
.row220{display:flex;align-items:center;gap:12px;padding:12px 14px;text-align:left}
.row220 .grow{flex:1;min-width:0}.row220 b{display:block}.row220 small{display:block;color:var(--mu)}
.row220 input[type=time]{font:inherit;font-size:16px;background:var(--s2);color:var(--tx);border:1px solid var(--line);border-radius:10px;padding:6px 8px}
</style>`)}catch(e){}
const seg=(on,fn,label)=>`<span class="seg220" role="group" aria-label="${label}"><button type="button" class="${on?"":"on"}" aria-pressed="${!on}" onclick="${fn}(0)">Off</button><button type="button" class="${on?"on":""}" aria-pressed="${on}" onclick="${fn}(1)">On</button></span>`;
const redraw=()=>{const y=scrollY;settings();scrollTo(0,y)};
window.hapSet=v=>{st.haptics=!!v;save();if(v)tapLight();redraw()};
window.remSet=async v=>{if(v)await turnOn();else turnOff();redraw()};
window.remAt=v=>{const m=/^(\d\d):(\d\d)/.exec(v||"");if(!m)return;rem().time=clampT(+m[1],+m[2]);save();schedule();redraw()};
try{const _set=settings;settings=function(){const out=_set.apply(this,arguments);try{
 const first=document.querySelector(".pad .gl");if(first&&!document.getElementById("phone220")){const on=!!rem().on;
  first.insertAdjacentHTML("beforebegin",`<p class="gl" id="phone220">Phone</p><div class="group">
<div class="row row220"><span class="grow"><b>Reminder</b><small>One a day, scheduled on this phone</small></span>${seg(on,"remSet","Daily reminder")}</div>
${on?`<div class="row row220"><span class="grow"><b>Reminder time</b><small>Between 08:00 and 21:30</small></span><input type="time" aria-label="Reminder time" min="08:00" max="21:30" value="${remTime()}" onchange="remAt(this.value)"></div>`:""}
<div class="row row220"><span class="grow"><b>Haptics</b><small>Small taps for answers and sliders</small></span>${seg(hapOn(),"hapSet","Haptics")}</div></div>`)}}catch(e){}return out}}catch(e){}
}
