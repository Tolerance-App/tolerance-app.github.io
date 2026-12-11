/* ===== v319 (2026-12-10): bug-fix batch for 1.0.1 =====
   1. Cloud save on backgrounding (v305): (a) a hidden/pagehide flush that finds a push already in flight used to re-arm the
      5-minute gap, so answers made after that push read the doc were not saved until much later. Now one follow-up push
      runs as soon as the in-flight one settles (v305's run() still decides whether anything is dirty; read, merge, then
      write as before, so sync only adds). (b) The "online" handler used dirty305(), which is false while NET305.sig is
      null (no push has completed yet); it now asks v305's own run() the same question the timer does.
   2. Delete my account: a push that started before "Delete my account" could land after progress.delete() and recreate
      data/users/{uid}/progress (or people/{uid}). Delete now waits (max 8 s) for in-flight progress / friend-card / stats
      pushes before it deletes, and v305's write path re-checks NET.dead136 right before set().
   3. Field calc: "9.81*75 N m" showed "= 735.8 J" (math.js folds N*m into J). A line that ends in the unit N m or lbf ft
      now answers in that unit, as torque. Typing J (or "to J") still gives J.
   4. Field calc: the Equations keypad entry no longer inherits the Calculator/Units text. The sheet's entry keeps its own
      draft; Calculator and Units still share theirs (type a number, then pick its unit).
   5. Field calc: field() reset the tab to Calculator on any re-render (cloud pull). Now only when Field calc is opened
      from another view. */
try{FB.ver="b319"}catch(e){}
(function(){
const S=window.NET305,INF=new Set();let q=0;
/* ---- 1 + 2: watch every push ---- */
function track(name){try{const o=window[name];if(typeof o!="function")return;
 window[name]=function(){const p=Promise.resolve(o.apply(this,arguments));INF.add(p);
  const fin=()=>{INF.delete(p);if(q&&!INF.size&&S&&S.flush){q=0;try{S.flush(0)}catch(e){}}};p.then(fin,fin);return p};
 }catch(e){}}
try{track("pushProgress");track("pushPeople");track("evFlush34")}catch(e){}
function backgrounded(){if(S&&S.pushing)q=1}   /* v305's own listener ran first: it found the push in flight and re-armed the gap */
document.addEventListener("visibilitychange",()=>{if(document.hidden)backgrounded()});
addEventListener("pagehide",backgrounded);
addEventListener("online",()=>{try{if(S&&S.flush)S.flush(1500)}catch(e){}});   /* run() skips it when nothing is dirty */
try{const _de=del136Ev;del136Ev=async function(){
 try{if(INF.size)await Promise.race([Promise.allSettled([...INF]),new Promise(r=>setTimeout(r,8000))])}catch(e){}
 return _de.apply(this,arguments)}}catch(e){}
})();

/* ---- 3: N m stays torque ---- */
try{const _ce=calcEval;calcEval=function(src){const r=_ce.apply(this,arguments);
 try{const s=String(src==null?"":src).trim(),m=/[\d)]\s*(N m|lbf ft)$/.exec(s);
  if(m&&!/\bto\b/.test(s)&&/\bJ$/.test(String(r))&&MJ)return _ce.call(this,s+" to "+m[1])}catch(e){}
 return r}}catch(e){}

try{const _pv=prev276;prev276=function(src){const r=_pv.apply(this,arguments);
 try{const s=String(src==null?"":src).trim(),m=/[\d)]\s*(N m|lbf ft)$/.exec(s);
  if(m&&r&&r.k=="ok"&&!/\bto\b/.test(s)&&/\bJ$/.test(String(r.out)))return _pv.call(this,s+" to "+m[1])}catch(e){}
 return r}}catch(e){}

/* ---- 4 + 5: Field calc entries and tab survive ---- */
const D319={sheet:"",calc:""};
try{const _pk=fcPark276;fcPark276=function(){const was=FC276.parked;const r=_pk.apply(this,arguments);
 try{if(!was&&FC276.parked){D319.calc=CALC.draft||"";CALC.draft=D319.sheet||""}}catch(e){}return r}}catch(e){}
try{const _up=fcUnpark276;fcUnpark276=function(){
 try{if(FC276.parked){D319.sheet=CALC.draft||"";CALC.draft=D319.calc||""}}catch(e){}return _up.apply(this,arguments)}}catch(e){}
try{const _fd=field;field=function(){const keep=view=="field"?FC313.tab:null,bk=FC313.back;
 const r=_fd.apply(this,arguments);
 try{if(keep==null){D319.sheet="";D319.calc=""}else if(keep!="calc"&&document.getElementById("fc276")){FC313.tab=keep;FC313.back=bk;fcPanel313();fcSeg313();try{fcFit276()}catch(e){}}}catch(e){}
 return r}}catch(e){}

/* ---- 6: unbalance demo status line says what is true for the sliders ---- */
try{const _ub=PIC121.unbal;PIC121.unbal=function(v,r){const o=_ub.apply(this,arguments);
 try{const on=v.cw==null||+v.cw==1,U=v.m*v.e,w=2*Math.PI*v.rpm/60,Fu=U*1e-6*w*w,mc=U/v.rc;   /* U in g·mm = 1e-6 kg·m; Fu = m·e·ω² */
  if(o&&typeof o.g=="string"){
   if(on)o.g=o.g.replace("balanced: the two forces cancel, it runs still",`balanced: ${f119(mc,mc<10?1:0)} g at ${v.rc} mm cancels ${f119(Fu,Fu<1?2:1)} N`);
   else o.g=o.g.replace(/>([^<>]*?) N spins with it: the rotor shakes</,(m,a)=>`>${f119(Fu,Fu<1?2:1)} N spins with it: ${Fu<2?"barely shakes":Fu<50?"the rotor shakes":"the rotor shakes hard"}<`)}}catch(e){}
 return o}}catch(e){}

/* ---- 7: entering the Lab from another tab starts at the top (Learn's scroll position used to carry over) ---- */
let tab319=false;
try{addEventListener("click",e=>{try{const b=e.target.closest&&e.target.closest(".nav .tab");if(!b)return;
 const k=b.dataset.tab||(b.getAttribute("onclick")||"").replace(/\(.*$/,"");tab319=k=="lab"&&view!="lab"&&view!="labdemo"}catch(x){}},true)}catch(e){}
try{const _lb=lab;lab=function(){const go=tab319;tab319=false;const r=_lb.apply(this,arguments);
 if(go&&view=="lab"){try{window.scrollTo(0,0)}catch(e){}requestAnimationFrame(()=>{if(view=="lab")window.scrollTo(0,0)})}return r}}catch(e){}

/* ---- 8: the "Next topic" toast sits under the model bar (Back to the lab, n / N); the page keeps room under the last control ---- */
try{const _sk=seek46;seek46=function(){const r=_sk.apply(this,arguments);
 try{const b=document.getElementById("toasts172"),s=document.getElementById("seek46"),nv=document.querySelector(".nav");
  if(b&&s&&view=="labdemo"){const sb=Math.round(s.getBoundingClientRect().bottom+8),cs=nv&&getComputedStyle(nv),nt=nv&&cs.display!="none"&&cs.position=="fixed"?nv.getBoundingClientRect().top:0;
   if(nt>innerHeight*.5){b.style.top="auto";b.style.bottom=Math.round(innerHeight-nt+10)+"px"}else b.style.top=sb+"px"   /* above the tab bar (no controls there); under the model bar on a wide screen */
   setTimeout(()=>{if(b.isConnected){b.style.top="";b.style.bottom=""}},2700)}}catch(e){}
 return r}}catch(e){}
try{const s=document.createElement("style");s.id="css319";s.textContent=`.pad:has(>.seek46)::after{content:"";display:block;height:28px}`;document.head.appendChild(s)}catch(e){}

try{NEWS.unshift({d:"2026-12-10",t:["Saving: answers you give just before leaving the app are now backed up straight away. Deleting your account can no longer be undone by a late save.","Field calc: N m stays a torque (N·m) in the Units tab, and each tab keeps its own entry."]})}catch(e){}
try{TF48.unshift({b:"b319",k:"ub319",t:"Unbalance demo status line",c:"Lab, Unbalance and correction (Mechanical, Vibration, Unbalance vectors and correction planes). Correction weight On: the green line now gives the correction mass, its radius and the force it cancels, and changes with the sliders. Off: the red line says barely shakes, shakes, or shakes hard depending on the force Fu = m e w^2 (12 g, 40 mm, 3000 rpm: 47.4 N, and the On line reads balanced: 8 g at 60 mm cancels 47.4 N).",go:["lab","mech-vibration-resonance-5"]})}catch(e){}
