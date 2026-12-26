/* ===== v361 (2026-12-17): Hide sits where Poke was; friendlier mistakes reminder =====
   1. Poke / Hide stay put. Seth: "The hide poke needs to stay in the same location."
      Before: Poke is a pill at the left under the question (#poke>.pokebtn, base + v264). Tapping it replaces the pill
      with the hint box (base poke), and v71 puts a small Hide button inside the box at its top-RIGHT corner, about
      290 px away. After Hide, v71's lit Poke pill comes back at the left (same spot as the first Poke).
      Now: while the hint is open, v71's Hide button is drawn as a pill of exactly the Poke pill's size, at the Poke
      pill's spot (top-left of #poke), and the hint box sits below it. Poke -> Hide -> Poke never moves under the finger.
      Done in CSS on the existing elements (no DOM moved), so v353's open/close height animation still measures the
      final height correctly: the pill is absolutely placed and #poke gets a top padding of pill height + 14 px (the
      pill's own bottom margin). The pill size is measured from the Poke pill just before it is replaced
      (--pkw361/--pkh361 on #poke), so text size and font changes keep the two the same size.
   2. Mistakes reminder wording. Seth: "3 mistakes are ready to review" "sounds like home work not fun or inviting."
      v228 (day-2 copy) and v327 (template "miss") build the text inside private closures, so this layer rewrites it
      where both hand it to iOS: LocalNotifications.schedule. Capacitor.Plugins.LocalNotifications is looked up fresh on
      every call by both layers (plug204 / LN), so it is replaced by a getter that returns a thin wrapper around the
      real plugin (a setter keeps a later registration). Only bodies that match the old sentence change:
        plural   "Ready for a rematch? N questions you missed are waiting."
        singular "Ready for a rematch? A question you missed is waiting."
      No length limit exists in either layer (checked: no slice/length cap on body). App only (APP.native).
   3. Locked lesson preview: checked, no change. b303 (v303 lk303 via openNode) already shows "Unlock with Premium" and
      "Part of Premium" for every lesson open176() closes, and path nodes say "locked, Premium". openNode is the only
      lesson-preview sheet (no other layer draws the lvchip head). Verified headless with --app on statics, mom, calc1.
   4. Premium screen footer: checked, no change. v301's flexible spacers already shrink: at 390 x 844 with iPhone safe
      areas (47 top, 34 bottom) and real prices/fine print, "Restore purchases · Terms · Privacy" ends at 802 px
      (visible bottom 810 px), also with v322's extra "Open it from …" line. */

/* ---------- 1. Hide in Poke's spot ---------- */
try{const _pk361=poke;poke=function(){
 try{const el=document.getElementById("poke"),b=el&&el.querySelector(":scope>.pokebtn");
  if(el&&b&&b.offsetWidth){el.style.setProperty("--pkw361",b.offsetWidth+"px");el.style.setProperty("--pkh361",b.offsetHeight+"px")}}catch(e){}
 const r=_pk361.apply(this,arguments);
 try{const h=document.querySelector("#poke .pokebox .pkhide71");
  if(h&&!h.classList.contains("pokebtn")){h.classList.add("pokebtn","hd361");h.innerHTML=`${IC.spark||IC.star}<span>Hide</span>`}}catch(e){}
 return r}}catch(e){}
try{const s=document.createElement("style");s.id="css361";s.textContent=`
#poke:has(>.pokebox:not([hidden])){display:block;margin-right:0;position:relative;padding-top:calc(var(--pkh361,35px) + 14px)}
#poke .pokebox{position:static}
#poke .pokebox>b:first-of-type{padding-right:0}
#poke .pkhide71.hd361{position:absolute;top:0;left:0;right:auto;margin:0;box-sizing:border-box;width:var(--pkw361,auto);height:var(--pkh361,auto);
 justify-content:center;padding:7px 12px;border-radius:99px;font-family:inherit;font-size:13px;font-weight:800;line-height:normal;
 background:color-mix(in srgb,var(--orange) 22%,var(--s1));border:1px solid color-mix(in srgb,var(--orange) 60%,var(--line));color:var(--tx)}`;
 document.head.appendChild(s)}catch(e){}

/* ---------- 2. mistakes reminder wording (iOS app) ---------- */
function miss361(t){try{const m=/^(\d+) mistakes? (?:is|are) ready to review\.$/.exec(String(t||"").trim());if(!m)return t;const n=+m[1];
 return n==1?"Ready for a rematch? A question you missed is waiting.":`Ready for a rematch? ${n} questions you missed are waiting.`}catch(e){return t}}
if(window.APP&&APP.native){try{const P=window.Capacitor&&Capacitor.Plugins;if(P){let real=P.LocalNotifications,wr=null,wf=null;
 const wrap=R=>new Proxy({},{get(_,k){const v=R[k];
  if(k==="schedule"&&typeof v=="function")return function(o){try{((o&&o.notifications)||[]).forEach(x=>{if(x&&typeof x.body=="string")x.body=miss361(x.body)})}catch(e){}return v.apply(R,arguments)};
  return typeof v=="function"?v.bind(R):v}});
 Object.defineProperty(P,"LocalNotifications",{configurable:true,enumerable:true,
  get(){if(!real)return real;if(wf!==real){wr=wrap(real);wf=real}return wr},set(v){real=v}})}}catch(e){}}

/* ---------- build wiring ---------- */
try{FB.ver="b361"}catch(e){}
try{NEWS.unshift({d:"2026-12-17",t:["Poke: Hide now sits exactly where Poke was, so you can open and close a hint without moving your finger.","The reminder about questions you missed is friendlier."]})}catch(e){}
try{TF48.unshift({b:"b361",k:"pk361",t:"Hide sits where Poke was",c:"Lesson question with Poke: tap Poke. The hint opens below and a Hide pill sits exactly where Poke was. Tap Hide: Poke is back in the same spot. Repeat a few times without moving your finger. Check dark and light.",go:["q","ctrl-pid-3",3]})}catch(e){}
