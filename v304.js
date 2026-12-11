/* ===== v304 (2026-12-08): the 3 free courses survive delete and reinstall (iOS Keychain) =====
   Seth: "Can people just re-download the app and get another free 3 topics? ... this needs to be a very high priority."
   They could: deleting the app wipes the web view's storage and native Preferences, so the reinstall gets a new anonymous
   uid, runs first run again and picks 3 new courses (a progress code brings back XP and done marks, but v273 holds those
   lessons, so the only gain is 3 new free first units each time; unit 2+ was never reachable).
   Fix: the picks are also kept in the iOS Keychain, which survives deleting the app. CapacitorView.swift (b304 native
   build) answers webkit.messageHandlers.tolKc: {op:"get",k:"picks"} and a write-once {op:"add",k:"picks",v}.
   1. Boot: read the Keychain once. If it holds picks, they are this phone's picks: st.picks is set to them (order kept).
      If it holds none and this device has real st.picks (an existing install, or picks made before this build), they are
      written there once.
   2. Pick 3 on a phone that picked before: the stored courses come ticked and can't be unticked; the screen says why.
      Basics stays a free extra as before. A phone that never picked sees today's screen, unchanged.
   3. After Pick 3 saves, the picks are written to the Keychain (write-once: native "add" never replaces).
   Older native builds have no tolKc handler and the website has no webkit: everything here is a no-op there, as today.
   Nothing here touches done, xp, days or any other progress; st.picks is the only field set, and only to this phone's
   own first picks. Accepted limit: a new phone set up as new (not restored from a backup) or an erased phone starts
   fresh. Only course ids are stored (no uid, nothing personal). */
try{FB.ver="b304"}catch(e){}

const KC304={h:false,read:false,v:null,wait:null,busy:0};
const kcH304=()=>{try{return (window.APP&&APP.native&&window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.tolKc)||null}catch(e){return null}};
/* one call to the native handler; null on any failure or after 2 s (a hang must never block first run) */
function kcAsk304(m){const h=kcH304();if(!h)return Promise.resolve(null);
 return Promise.race([Promise.resolve().then(()=>h.postMessage(m)).catch(()=>null),new Promise(r=>setTimeout(()=>r(null),2000))])}
const kcParse304=raw=>{try{const p=JSON.parse(raw);const a=Array.isArray(p)?p:(p&&p.p);const v=picksClean292(a);return v.length?v:null}catch(e){return null}};
const kcPicks304=()=>KC304.v||[];
const same304=(a,b)=>JSON.stringify(a||[])==JSON.stringify(b||[]);

/* ---- 1. read once; then make st.picks and the Keychain agree ---- */
function kcLoad304(){if(KC304.wait)return KC304.wait;
 KC304.wait=(async()=>{if(!kcH304()){KC304.read=true;return null}KC304.h=true;
  KC304.v=kcParse304(await kcAsk304({op:"get",k:"picks"}));KC304.read=true;await kcSync304();return KC304.v})();
 return KC304.wait}
async function kcSync304(){if(!KC304.h||!KC304.read||KC304.busy||typeof st=="undefined"||!st)return;KC304.busy=1;
 try{if(KC304.v){/* 1-2 stored (a course was retired): they stay first and fixed; the pick made around them fills to 3 (v302) */
   const want=KC304.v.length>=3?KC304.v.slice():picksClean292(KC304.v.concat((Array.isArray(st.picks)?st.picks:[]).filter(x=>!KC304.v.includes(x))));
   if(!same304(st.picks,want)){st.picks=want;try{save()}catch(e){}}}
  else{const own=Array.isArray(st.picks)?picksClean292(st.picks):[];
   if(own.length){await kcAsk304({op:"add",k:"picks",v:JSON.stringify({p:own,at:Date.now()})});
    const back=kcParse304(await kcAsk304({op:"get",k:"picks"}));
    if(back){KC304.v=back;if(!same304(st.picks,back)){st.picks=back.slice();try{save()}catch(e){}}}}}}
 catch(e){}KC304.busy=0}
/* after build(): SUB must hold every course before picksClean292 checks the stored ids (an early reply dropped real courses) */
try{const _bd304=build;build=function(){const r=_bd304.apply(this,arguments);try{kcLoad304()}catch(e){}return r}}catch(e){}
try{if(typeof LS!="undefined"&&LS&&LS.length)kcLoad304()}catch(e){}

/* ---- 2. Pick 3 with stored picks: ticked, fixed, explained ---- */
const kcSel304=()=>{try{const L=kcPicks304();if(!L.length||!OB176)return L;
 const rest=[...(OB176.sel||[])].filter(x=>!L.includes(x)&&x!=BASICS176);OB176.sel=new Set(L.concat(rest).slice(0,3));return L}catch(e){return []}};
try{const _pk304=pick176;pick176=function(){const a=arguments,me=this;
 if(kcH304()&&!KC304.read){kcLoad304().then(()=>{try{if(view=="onboard"||$(".ob176"))pick176.apply(me,a)}catch(e){}});return}
 const L=kcSel304();const r=_pk304.apply(this,arguments);
 try{const sc=$(".pick176");if(sc&&L.length){sc.classList.add("kc304");
  const h=sc.querySelector("h1"),sub=sc.querySelector("p.sub"),n=OB176?OB176.sel.size:L.length;
  if(L.length>=3){if(h)h.innerHTML=`Your 3 courses <span class="cnt176 ok">3 of 3</span>`;
   if(sub)sub.textContent="You picked these on this iPhone before, so your free first units stay the same. Premium opens every course.";
   /* only Basics and the 3 stay on screen: nothing else can be ticked */
   const keep=new Set(L.concat([BASICS176]));
   sc.querySelectorAll(".opts173").forEach(g=>{g.querySelectorAll(".o173[data-id]").forEach(b=>{if(!keep.has(b.dataset.id))b.remove()});
    if(!g.querySelector(".o173")){const lab=g.previousElementSibling;if(lab&&lab.classList.contains("lab176"))lab.remove();g.remove()}});
   const sug=[...sc.querySelectorAll(".lab176")].find(x=>/Suggested/.test(x.textContent));if(sug)sug.textContent="Your free first units";}
  else if(sub)sub.textContent=`Your earlier pick${L.length>1?"s":""} on this iPhone stay${L.length>1?"":"s"}. Pick ${Math.max(0,3-n)} more.`;
  L.forEach(id=>{const b=sc.querySelector(`.o173[data-id="${id}"]`);if(b)b.setAttribute("aria-disabled","true")})}}catch(e){}
 return r}}catch(e){}
try{const _tg304=tog176;tog176=function(id){try{const L=kcPicks304();
 if(L.length&&id!=BASICS176&&(L.includes(id)||L.length>=3)){try{toast48("Your free courses stay the same on this iPhone.")}catch(e){}return}}catch(e){}
 return _tg304.apply(this,arguments)}}catch(e){}

/* ---- 3. save: stored picks win; a first pick gets written ---- */
try{const _sv304=save176;save176=function(){try{kcSel304()}catch(e){}const r=_sv304.apply(this,arguments);try{kcSync304()}catch(e){}return r}}catch(e){}
/* picks that arrive another way before the Keychain has any (a progress code pasted on first open) get written too */
try{const _le304=learn;learn=function(){const r=_le304.apply(this,arguments);try{if(KC304.read&&KC304.h&&!KC304.v&&Array.isArray(st.picks)&&st.picks.length)kcSync304()}catch(e){}return r}}catch(e){}

try{document.head.insertAdjacentHTML("beforeend",`<style id="kc304css">.pick176.kc304 .o173[aria-disabled="true"]{cursor:default}</style>`)}catch(e){}
