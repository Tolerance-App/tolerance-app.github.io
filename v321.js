/* ===== v321 (2026-12-10): the tab bar folds into the Field calc orb, and the orb takes you back exactly where you were =====
   ON for everyone, the iOS app included (switch off: admin row, ?flag=navfoldoff, cfg/app navfold:false). Switched off,
   nothing here runs and no old behaviour changes.
   Seth: "the field calculator navigation should condense when you click on the calc. Retapping should take you exactly
   where you were, not just the vicinity. Then we can use the bottom space on the field calc."
   1. Fold. Tap the round Field calc button (v254): the Learn / Practice / Lab island bubbles into it (tab widths and
      padding go to 0, the same idea as v254's nmin254) and the orb's icon crossfades from the calculator to the icon of
      the tab you came from with a small ‹ (aria-label "Back to Learn"). The nav's own height does not change (the orb
      sets it), so v280's curTop280 and v313's fcFit276 see the same nav.
   2. The freed space. The four Field calc tabs (Calculator, Units, Equations, Graph) move into the place the island
      left, beside the orb, and the strip they used at the top of the screen collapses; fcFit276 then runs again so the
      keypad / Recent / tool page use that height. While the phone's own keyboard is up (Equations search, kb254) the
      strip is back at the top, so the tabs stay reachable. Phones 360 px and wider only.
   3. Back, exactly. Tapping the orb while folded returns to the screen you left: same tab and screen, same scroll
      position (restored after layout with smooth scrolling and snap off for the moment), Lab: same course, search text,
      and the same open model with its sliders and pills. Not restored: a bottom sheet (the sheet's scrim covers the tab bar,
      so a sheet cannot be open when the orb is tapped), a playing demo's animation phase, a lesson in progress.
   4. Long-press the orb while folded: Learn / Practice / Lab fan out above it for a direct jump (fresh screen, not a
      restore). Tap outside or Escape closes it.
   5. Motion: ~280 ms (v254's spring token). Reduced motion: no movement, the icons and the strip crossfade (150 ms).
      One light haptic on fold and one on unfold (HAP266: silent under reduced motion or st.haptics === false).
   No st fields, no stored data. */
try{FB.ver="b321"}catch(e){}
/* on by default everywhere, the app included (Seth, 2026-12-10). Off switches, like v265's nav2: admin Try new features → Off
   (stores "navfoldoff" in tol_f239, this device), ?flag=navfoldoff, or cfg/app navfold:false. v289 makes FLAG("navfoldoff")
   false in the app, so the app is always on. */
function navfoldOff321(){try{return fOn239("navfoldoff")||(typeof CFG142=="object"&&CFG142&&CFG142.navfold===false)||FLAG("navfoldoff")}catch(e){return false}}
const nf321=()=>{try{return nav254()&&!navfoldOff321()}catch(e){return false}};
try{if(nf321())NEWS.unshift({d:"2026-12-10",t:["Field calc folds the tab bar into its button; tap the button again to land exactly where you were. Press and hold it to jump to Learn, Practice or Lab."]})}catch(e){}

const NF321={snap:null,from:null,rest:0,lp:0,hold:0,fan:null};
const tabOf321=v=>v=="learn"||v=="sections"||v=="guide"?"learn":v=="practice"?"practice":v=="lab"||v=="labdemo"||v=="explore"?"lab":null;
const NAME321={learn:"Learn",practice:"Practice",lab:"Lab"};
const ICON321=k=>k=="learn"?IC.path:k=="practice"?IC.loop:IC.flask;
const rm321=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches||(typeof reduced=="function"&&reduced())}catch(e){return false}};
const hap321=()=>{try{HAP266.fire("light",0)}catch(e){}};
let GU321=null;
try{const _gu321=guide;guide=function(ui){GU321=ui;return _gu321.apply(this,arguments)}}catch(e){}

try{const s=document.createElement("style");s.id="css321";s.textContent=`
@media (max-width:959px){
/* the orb holds two icons: the calculator, and (folded) the tab you came from with a small back chevron */
body.nf321 .orb254 .tab{position:relative;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}
.bk321{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transform:scale(.6);pointer-events:none;color:var(--blue)}
.orb254 .bk321 .i{width:24px;height:24px}
.bk321 .chv321{width:10px;height:16px;flex:0 0 auto;margin-right:-2px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
body.nf321.fold321 .orb254 .tab>svg.i{opacity:0;transform:scale(.6)}
body.nf321.fold321 .orb254 .bk321{opacity:1;transform:none}
/* the island folds away */
body.nf321 .isl254 .tab{max-width:120px}
body.nf321.n254.fold321 .isl254{padding-left:0;padding-right:0;gap:0;margin-right:-10px;border-color:transparent;box-shadow:none;opacity:0;visibility:hidden;pointer-events:none}
body.nf321.n254.fold321 .isl254 .tab{max-width:0;min-width:0;padding-left:0;padding-right:0;opacity:0;overflow:hidden}
/* the Field calc tabs take the island's place */
body.nf321.n254 .fcs321{display:flex;flex:0 1 0;min-width:0;opacity:0;visibility:hidden;pointer-events:none;gap:2px;padding:4px 0;border-radius:30px;overflow:hidden;
 background:color-mix(in srgb,var(--s1) 66%,transparent);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);
 border:1px solid color-mix(in srgb,var(--tx) 12%,transparent);box-shadow:0 8px 28px rgba(0,0,0,.38),inset 0 1px 0 color-mix(in srgb,#fff 9%,transparent)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){body.nf321.n254 .fcs321{background:var(--s1)}}
@media (prefers-reduced-transparency:reduce){body.nf321.n254 .fcs321{background:var(--s1);backdrop-filter:none;-webkit-backdrop-filter:none}}
body.nf321.n254.fold321 .fcs321{flex:1 1 0;opacity:1;visibility:visible;pointer-events:auto;padding:4px}
.fcs321 button{flex:1 1 0;min-width:0;min-height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border:0;border-radius:26px;
 background:none;color:var(--mu);font:inherit;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap}
.fcs321 button .i{width:22px;height:22px;flex:0 0 auto}
.fcs321 button.on{background:color-mix(in srgb,var(--blue) 18%,transparent);color:var(--blue)}
/* the strip's old row at the top of the screen gives its height to the keypad / tool page (not while the phone keyboard is up) */
body.nf321.fold321:not(.kb254) .fc276.dk321 .fct276{height:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden;visibility:hidden}
/* motion (only while it runs; body.nsw282 would switch the island's transitions off, so these are !important) */
body.nf321.n254.anim321 .isl254{transition:padding .28s var(--spring,ease),gap .28s var(--spring,ease),margin-right .28s var(--spring,ease),opacity .22s ease,border-color .22s ease,box-shadow .22s ease,visibility .28s linear!important}
body.nf321.n254.anim321 .isl254 .tab{transition:max-width .28s var(--spring,ease),min-width .28s var(--spring,ease),padding .28s var(--spring,ease),opacity .2s ease!important}
body.nf321.n254.anim321 .fcs321{transition:flex-grow .28s var(--spring,ease),opacity .24s ease .04s,visibility .28s linear,padding .28s var(--spring,ease)!important}
body.nf321.anim321 .orb254 .tab>svg.i{transition:opacity .2s ease,transform .28s var(--spring,ease)!important}
body.nf321.anim321 .bk321{transition:opacity .22s ease .06s,transform .28s var(--spring,ease)!important}
/* long-press fan */
#fanbg321{position:fixed;inset:0;z-index:71;background:rgba(0,0,0,.34);animation:fanbg321 .2s ease both;-webkit-tap-highlight-color:transparent}
#fan321{position:fixed;z-index:72;display:flex;flex-direction:column;align-items:flex-end;gap:10px}
#fan321 button{display:flex;align-items:center;gap:10px;padding:0;border:0;background:none;color:var(--tx);font:inherit;font-size:14px;font-weight:700;cursor:pointer;
 animation:fan321 .26s var(--spring,cubic-bezier(.2,.8,.2,1)) both}
#fan321 button span{padding:9px 14px;border-radius:20px}
#fan321 button i{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;color:var(--blue)}
#fan321 button span,#fan321 button i{background:color-mix(in srgb,var(--s1) 94%,transparent);
 border:1px solid color-mix(in srgb,var(--tx) 14%,transparent);box-shadow:0 8px 28px rgba(0,0,0,.38),inset 0 1px 0 color-mix(in srgb,#fff 9%,transparent)}
#fan321 button i .i{width:24px;height:24px}
#fan321 button.on i{background:color-mix(in srgb,var(--blue) 22%,var(--s1))}
#fan321.out button{animation:fano321 .12s ease both}
@keyframes fanbg321{from{opacity:0}to{opacity:1}}
@keyframes fan321{from{opacity:0;transform:translateY(14px) scale(.86)}to{opacity:1;transform:none}}
@keyframes fano321{to{opacity:0}}
}
@media (prefers-reduced-motion:reduce){
 body.nf321.n254.anim321 .isl254,body.nf321.n254.anim321 .isl254 .tab{transition:none!important}
 body.nf321.n254.anim321 .fcs321{transition:opacity .15s ease!important}
 body.nf321.anim321 .orb254 .tab>svg.i,body.nf321.anim321 .bk321{transition:opacity .15s ease!important}
 body.nf321.fold321 .orb254 .tab>svg.i,.bk321,body.nf321.fold321 .orb254 .bk321{transform:none}
 #fan321 button{animation:fanf321 .15s ease both}
 @keyframes fanf321{from{opacity:0}to{opacity:1}}
}
`;document.head.appendChild(s)}catch(e){}

/* ---- the snapshot: what to put back ---- */
function demoSnap321(){try{const box=document.querySelector("#labd .demo");if(!box)return null;
 return [...box.querySelectorAll("[data-k]")].map(i=>{const o={k:i.dataset.k,v:i.value,t:i.type};
  if(i.type=="hidden"){const ps=[...i.parentNode.querySelectorAll(".pill")];o.pi=ps.findIndex(b=>b.classList.contains("on"))}return o})}catch(e){return null}}
function snap321(){const v=view,k=tabOf321(v);if(!k)return null;
 const s={v,k,y:Math.round(window.scrollY)};
 try{if(k=="lab"){s.sub=LABSUB;s.q=LABQ}
  if(v=="labdemo"){s.x=typeof LABX39!="undefined"&&!!LABX39;s.id=s.x?LABX39:LAB25;s.demo=demoSnap321()}
  if(v=="guide")s.ui=GU321;
  if(v=="explore")s.exq=EXQ}catch(e){}
 return s}
function demoRest321(d){try{if(!d||!d.length)return;const box=document.querySelector("#labd .demo");if(!box)return;
 d.filter(o=>o.t=="hidden"&&o.pi>=0).forEach(o=>{const h=box.querySelector(`input[type=hidden][data-k="${o.k}"]`);if(!h)return;
  const b=[...h.parentNode.querySelectorAll(".pill")][o.pi];if(b&&!b.classList.contains("on"))b.click()});
 d.filter(o=>o.t!="hidden").forEach(o=>{const i=box.querySelector(`input[data-k="${o.k}"]`);if(!i||i.value===o.v)return;
  i.value=o.v;i.dispatchEvent(new Event("input",{bubbles:true}))})}catch(e){}}
/* scroll after layout: smooth scrolling and snap off for the moment, a few tries because some screens scroll themselves
   a beat after drawing (Learn jumps to today's lesson), and the first touch or key press ends it */
function scrollRest321(y,v){const de=document.documentElement,sb=de.style.scrollBehavior,ss=de.style.scrollSnapType;
 de.style.scrollBehavior="auto";de.style.scrollSnapType="none";let stop=false,end=0;const ev=["touchstart","wheel","pointerdown","keydown"],ab=()=>{stop=true};
 ev.forEach(n=>addEventListener(n,ab,{capture:true,passive:true}));
 const go=()=>{if(!stop&&view==v)window.scrollTo({top:y,left:0,behavior:"auto"})};
 const fin=()=>{ev.forEach(n=>removeEventListener(n,ab,{capture:true}));de.style.scrollBehavior=sb;de.style.scrollSnapType=ss};
 requestAnimationFrame(()=>{go();requestAnimationFrame(go)});[70,170,330,600].forEach(t=>setTimeout(go,t));setTimeout(fin,650)}
function back321(){const s=NF321.snap;if(!s)return;NF321.snap=null;NF321.rest=1;
 try{if(s.k=="lab"){LABSUB=s.sub;LABQ=s.q}
  switch(s.v){
   case "learn":learn(false);break;
   case "sections":sections();break;
   case "guide":if(s.ui!=null&&UNITS[s.ui])guide(s.ui);else learn(false);break;
   case "practice":practice(true);break;
   case "lab":lab();break;
   case "labdemo":if(s.x&&typeof labX39=="function")labX39(s.id);else labOpen(s.id);break;
   case "explore":try{EXQ=s.exq||""}catch(e){}explore();break;
   default:learn()}}
 catch(e){try{learn()}catch(x){}}
 finally{NF321.rest=0}
 try{if(view=="labdemo")demoRest321(s.demo)}catch(e){}
 scrollRest321(s.y,view)}

/* ---- fold / unfold ---- */
function bk321(){try{const t=document.querySelector(".orb254 .tab");if(!t)return;let b=t.querySelector(".bk321");
 if(!b){b=document.createElement("i");b.className="bk321";b.setAttribute("aria-hidden","true");t.appendChild(b)}
 const k=NF321.from;if(k&&b.dataset.k!=k){b.dataset.k=k;b.innerHTML=`<svg class="chv321" viewBox="0 0 10 16" aria-hidden="true"><path d="M8 2 2.5 8 8 14"/></svg>${ICON321(k)}`}
 const f=document.body.classList.contains("fold321");t.setAttribute("aria-label",f&&k?"Back to "+NAME321[k]:"Field calculator")}catch(e){}}
let AT321=0;
function anim321(){const b=document.body;b.classList.add("anim321");clearTimeout(AT321);AT321=setTimeout(()=>b.classList.remove("anim321"),460)}
function refit321(){try{if(view!="field")return;if(typeof fcEmb313=="function"&&fcEmb313()){fcPlace313();try{fit29()}catch(e){}}else fcFit276()}catch(e){}}
function dock321(){try{const r=document.getElementById("fc276"),inn=document.querySelector(".nav .nav-in");
 if(!nf321()||view!="field"||!r||!inn||innerWidth<360||innerWidth>=960)return;
 let s=inn.querySelector(".fcs321");
 if(!s){s=document.createElement("div");s.className="fcs321";s.setAttribute("role","tablist");s.setAttribute("aria-label","Field calc tools");
  const ic={calc:IC.calc,units:typeof UNIC276!="undefined"?UNIC276:"",eq:IC.sigma||"",graph:IC.graph||""},nm={calc:"Calc",units:"Units",eq:"Equations",graph:"Graph"};
  s.innerHTML=["calc","units","eq","graph"].map(k=>`<button role="tab" data-t="${k}" onclick="fcTab313('${k}')">${ic[k]}<span>${nm[k]}</span></button>`).join("");
  inn.insertBefore(s,inn.querySelector(".cnt254")||inn.querySelector(".orb254"))}
 r.classList.add("dk321");seg321()}catch(e){}}
function seg321(){try{const s=document.querySelector(".nav .fcs321");if(!s)return;const cur=typeof fcCur313=="function"?fcCur313():"calc";
 s.querySelectorAll("button").forEach(b=>{const on=b.dataset.t==cur;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false")})}catch(e){}}
try{const _sg321=fcSeg313;fcSeg313=function(){const r=_sg321.apply(this,arguments);seg321();return r}}catch(e){}
function fold321(on){const b=document.body;if(on===b.classList.contains("fold321"))return;anim321();b.classList.toggle("fold321",on);bk321();hap321()}
/* two frames after the new screen is drawn, so the island starts full (or folded) and the change animates */
function foldSoon321(){requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!nf321()||view!="field"||!NF321.snap)return;fold321(true);refit321()}))}
function unfoldSoon321(){requestAnimationFrame(()=>requestAnimationFrame(()=>{if(view=="field"&&NF321.snap)return;fold321(false)}))}

try{const _fd321=field;field=function(){const on=nf321();
 if(on&&view!="field"){const s=snap321();NF321.snap=s;NF321.from=s?s.k:null}
 const r=_fd321.apply(this,arguments);
 try{if(on&&view=="field"&&NF321.snap){bk321();dock321();if(document.body.classList.contains("fold321"))refit321();else foldSoon321()}}catch(e){}
 return r}}catch(e){}
/* every other screen: the nav is new and starts folded (the body class stays), then unfolds */
try{const _sh321=shell;shell=function(){const r=_sh321.apply(this,arguments);
 try{const on=nf321();document.body.classList.toggle("nf321",on);
  if(!on){document.body.classList.remove("fold321","anim321");NF321.snap=null}
  else if(view!="field"){if(!NF321.rest)NF321.snap=null;bk321();if(document.body.classList.contains("fold321"))unfoldSoon321()}
  else bk321()}catch(e){}return r}}catch(e){}
try{const _br321=bare;bare=function(){const r=_br321.apply(this,arguments);
 try{if(document.body.classList.contains("fold321")){document.body.classList.remove("fold321","anim321")}if(view!="field")NF321.snap=null}catch(e){}return r}}catch(e){}
/* the phone's keyboard moves the tool strip back to the top (the nav slides away); put the layout right either way */
try{const k321=()=>setTimeout(()=>{if(view=="field"&&document.body.classList.contains("fold321"))refit321()},30);
 document.addEventListener("focusin",k321);document.addEventListener("focusout",k321)}catch(e){}
try{addEventListener("resize",()=>{if(view=="field"&&nf321())dock321()})}catch(e){}

/* ---- tap = back; long press = fan ---- */
function closeFan321(now){const f=NF321.fan;if(!f)return;NF321.fan=null;const bg=document.getElementById("fanbg321"),el=document.getElementById("fan321");
 const kill=()=>{if(bg)bg.remove();if(el)el.remove()};if(now||!el||rm321())return kill();el.classList.add("out");setTimeout(kill,130)}
function fanGo321(k){closeFan321(true);if(k==NF321.from&&NF321.snap)return back321();NF321.snap=null;
 try{if(k=="lab"){LABSUB=null;lab()}else if(k=="practice")practice(true);else learn()}catch(e){}}
function openFan321(){if(NF321.fan||view!="field")return;const o=document.querySelector(".orb254");if(!o)return;const q=o.getBoundingClientRect(),W=document.documentElement.clientWidth;
 const bg=document.createElement("div");bg.id="fanbg321";bg.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();closeFan321()});
 const f=document.createElement("div");f.id="fan321";f.setAttribute("role","menu");f.setAttribute("aria-label","Go to");
 f.style.right=Math.round(W-q.right+(q.width-52)/2)+"px";f.style.bottom=Math.round(innerHeight-q.top+10)+"px";
 f.innerHTML=["learn","practice","lab"].map((k,i)=>`<button role="menuitem" data-k="${k}" class="${k==NF321.from?"on":""}" style="animation-delay:${rm321()?0:i*40}ms" onclick="fanGo321('${k}')"><span>${NAME321[k]}</span><i>${ICON321(k)}</i></button>`).join("");
 document.body.appendChild(bg);document.body.appendChild(f);NF321.fan=1;hap321();
 try{f.querySelector("button:last-child").focus({preventScroll:true})}catch(e){}}
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&NF321.fan){e.preventDefault();closeFan321()}},true);
(function(){let t=0,x=0,y=0;const orbOf=e=>e.target&&e.target.closest&&e.target.closest(".orb254 .tab");
 const live=()=>nf321()&&view=="field"&&NF321.snap&&document.body.classList.contains("fold321");
 document.addEventListener("pointerdown",e=>{if(!live()||!orbOf(e)||(e.pointerType=="mouse"&&e.button))return;x=e.clientX;y=e.clientY;clearTimeout(t);
  t=setTimeout(()=>{t=0;NF321.lp=1;openFan321()},420)},true);
 const cancel=()=>{clearTimeout(t);t=0;if(NF321.lp)setTimeout(()=>{NF321.lp=0},60)};   /* the click after a long press is swallowed; if none comes (the fan opened under the finger) forget it */
 document.addEventListener("pointerup",cancel,true);document.addEventListener("pointercancel",cancel,true);
 document.addEventListener("pointermove",e=>{if(t&&Math.hypot(e.clientX-x,e.clientY-y)>10)cancel()},true);
 document.addEventListener("contextmenu",e=>{if(orbOf(e)&&(NF321.lp||t)){e.preventDefault()}},true);
 document.addEventListener("click",e=>{if(!nf321()||!orbOf(e))return;
  if(NF321.lp){NF321.lp=0;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();return}
  if(live()){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();back321()}},true);
 document.addEventListener("keydown",e=>{if((e.key=="ArrowUp"||e.key=="ContextMenu")&&live()&&orbOf(e)){e.preventDefault();openFan321()}},true)})();

/* ---- admin toggle row next to v239's ---- */
try{const _fs321=fSet239;fSet239=function(n,on){const r=_fs321.apply(this,arguments);
 try{if(n=="navfold"){_fs321("navfoldoff",!on);document.querySelectorAll('.f239[data-f="navfold"] button').forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.on=="1"==!!on)))}}catch(e){}return r}}catch(e){}
try{const _set321=settings;settings=function(){const r=_set321.apply(this,arguments);
 try{const g=$("#f239");if(g&&!g.querySelector('[data-f="navfold"]')){const on=!navfoldOff321();
  g.insertAdjacentHTML("beforeend",`<div class="row" style="display:block"><span><b>Tab bar folds into Field calc</b><small>Tap the calculator button: the tab bar folds into it and the tool tabs sit beside it; tap it again to land exactly where you were · press and hold for a jump · only on your devices</small></span><div class="anc175 f239" data-f="navfold"><button data-on="0" aria-pressed="${!on}" onclick="fSet239('navfold',false)">Off</button><button data-on="1" aria-pressed="${on}" onclick="fSet239('navfold',true)">On</button></div></div>`)}}catch(e){}
 return r}}catch(e){}
