/* ===== v353 (2026-12-15): motion fixes from the first motion tour (docs/MOTION_FINDINGS.md) =====
   Seth, 2026-12-15: "Yes, fix the first five and ship to TestFlight… get these fixes out asap."
   Found by tools/motiontour.py (filmstrips of the app while it moves). Each fix was re-recorded with
   `python tools/motiontour.py OUT app --only <name>` and the strip looked at.
   1. Settings sections: the tab bar dropped 18 px for the length of the slide, then snapped back.
   2. Home after 15+ minutes away: Home was painted once at the top, then again at the current lesson.
   3. Lab Explain and lesson Poke opened and closed in one frame: one shared height animation (hAnim353 / grow353).
   4. Premium screen: opening was a one-frame cut; closing sat still for 260 ms, then cut. Layout and copy untouched.
   No st fields, no storage. */
try{FB.ver="b353"}catch(e){}

/* ---------- 1. Settings section slide: no sideways overflow ----------
   A section slides in from translateX(24px) (in269f). For those 270 ms the page was 8 px wider than the screen, so the
   browser laid out a 398 x 862 viewport and everything fixed to the bottom (tab bar, calculator orb) sat 18 px lower,
   then snapped back when the slide ended. Clipping the settings pad sideways keeps the viewport at the screen size.
   `clip` (not `hidden`) so the pad does not become a scroll container: sticky rows and page scroll are unchanged. */
try{const _sh353=show269;show269=function(){try{const p=pad269();if(p&&p.style.overflowX!="clip")p.style.overflowX="clip"}catch(e){}
 return _sh353.apply(this,arguments)}}catch(e){}

/* ---------- 2. Home after time away: first paint is already at the current lesson ----------
   home() scrolls to the current node in a setTimeout(0). On the always-Home path b350 turned the entrance fade off, so
   the frame before that timeout was visible: Home at the top of the path, then a jump to the current lesson about
   200 ms later. Do the same scroll before the first paint; home()'s own timeout then changes nothing. */
try{const _gh353=goHome347;goHome347=function(){const r=_gh353.apply(this,arguments);
 if(r)try{const c=document.querySelector(".nw.cur");c&&c.scrollIntoView({block:"center",behavior:"instant"})}catch(e){}
 return r}}catch(e){}

/* ---------- 3. One height animation for things that open in place (lab Explain, lesson Poke) ----------
   200 ms, inside the 250 ms "small" budget of docs/FEEL.md. Off with Reduce Motion. The animation has no fill, so the
   element ends in exactly the state the old code left it in. */
const H353={ms:200,ease:"cubic-bezier(.2,.8,.2,1)",P:["height","paddingTop","paddingBottom","marginTop","marginBottom","borderTopWidth","borderBottomWidth"]};
function ok353(el){try{return !!(el&&el.animate)&&!(typeof reduced=="function"&&reduced())}catch(e){return false}}
function run353(el,frames){try{const ov=el.style.overflow;el.style.overflow="clip";if(el.style.overflow!="clip")el.style.overflow="hidden";/* clip: no new margin-collapse context, so nothing steps at the end */
 const a=el.animate(frames,{duration:H353.ms,easing:H353.ease});const fin=()=>{try{el.style.overflow=ov}catch(e){}};
 a.addEventListener("finish",fin);a.addEventListener("cancel",fin);return a}catch(e){return null}}
/* el keeps its content; only its height glides from h0 to h1 (offsetHeight values) */
function hAnim353(el,h0,h1){try{if(!ok353(el)||Math.abs(h1-h0)<2)return null;
 const cs=getComputedStyle(el);let ex=0;if(cs.boxSizing!="border-box")ex=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0)+(parseFloat(cs.borderTopWidth)||0)+(parseFloat(cs.borderBottomWidth)||0);
 return run353(el,[{height:Math.max(0,h0-ex)+"px"},{height:Math.max(0,h1-ex)+"px"}])}catch(e){return null}}
/* el appears from nothing or shrinks to nothing (height, padding, margin, border and opacity together) */
function nat353(el){const cs=getComputedStyle(el),o={};H353.P.forEach(p=>{o[p]=cs[p]});return o}
function grow353(el,open,nat){try{if(!ok353(el))return null;nat=nat||nat353(el);
 const z={opacity:0},f={opacity:1};H353.P.forEach(p=>{z[p]="0px";f[p]=nat[p]});
 return run353(el,open?[z,f]:[f,z])}catch(e){return null}}

/* 3a. Poke: the #poke slot changes height when the hint opens, hides or comes back. Height is measured to the next
   sibling, so the hint's bottom margin (which collapses through the slot) is inside the animated height. */
function pkH353(el){try{const n=el.nextElementSibling;if(n)return n.getBoundingClientRect().top-el.getBoundingClientRect().top}catch(e){}return el.offsetHeight}
try{const pk353=f=>function(){const el=document.getElementById("poke"),h0=el?pkH353(el):0;const r=f.apply(this,arguments);
  try{if(el&&ok353(el)){const h1=pkH353(el);
   /* an explicit height stops margins collapsing through the slot: measure that difference once and take it out */
   const keep=el.style.height;el.style.height=h1+"px";const off=pkH353(el)-h1;el.style.height=keep;
   hAnim353(el,h0-off,h1-off)}}catch(e){}return r};
 poke=pk353(poke);
 ["pokeHide71","pokeShow71"].forEach(n=>{try{if(typeof window[n]=="function")window[n]=pk353(window[n])}catch(e){}})}catch(e){}

/* 3b. Lab Explain: v268's button handler toggles .p6o on the demo box, which shows or hides .insight with
   display:none. Run that handler from here (capture phase, then stop the event so it does not run twice; the handler
   stops propagation itself) and start the animation in the same task, so no frame is painted in between. */
try{document.addEventListener("click",e=>{try{const b=e.target&&e.target.closest&&e.target.closest(".p6b");if(!b||typeof b.onclick!="function")return;
  const box=b.closest(".demo.p6"),ins=box&&box.querySelector(":scope>.insight");if(!ins||!ok353(ins))return;
  const was=box.classList.contains("p6o"),nat=was?nat353(ins):null,disp=was?getComputedStyle(ins).display:"";
  e.stopPropagation();b.onclick(e);
  const now=box.classList.contains("p6o");if(now==was)return;
  if(now){grow353(ins,true);return}
  ins.style.display=disp;const a=grow353(ins,false,nat),fin=()=>{try{ins.style.display=""}catch(x){}};
  if(a){a.addEventListener("finish",fin);a.addEventListener("cancel",fin)}else fin()}catch(x){}},true)}catch(e){}

/* ---------- 4. Premium screen: it rises in and drops out ----------
   v301 made the full-screen sheet `transform:none;opacity:1`, so it appeared in one frame, and closeSheet() left it
   standing for its 260 ms removal timer. Now it fades and rises 28 px in (260 ms) and out (200 ms, done before the
   timer removes it). Keyframes only: at rest the sheet is still transform:none, as v301 needs. */
try{const _cs353=closeSheet;closeSheet=function(now){try{if(!now){const d=document.getElementById("scrim");
  if(d&&d.querySelector(":scope>.sheet.pwm"))d.classList.add("out353")}}catch(e){}return _cs353.apply(this,arguments)}}catch(e){}
try{let s=document.getElementById("mo353");if(!s){s=document.createElement("style");s.id="mo353";document.head.appendChild(s)}
 s.textContent=`@media (prefers-reduced-motion:no-preference){
#scrim:not(.out353)>.sheet.pwm{animation:pwIn353 .26s cubic-bezier(.2,.8,.2,1)}
#scrim.out353>.sheet.pwm{animation:pwOut353 .2s cubic-bezier(.3,.7,.3,1) forwards}
@keyframes pwIn353{from{opacity:0;transform:translateY(28px)}}
@keyframes pwOut353{to{opacity:0;transform:translateY(28px)}}}`}catch(e){}

try{NEWS.unshift({d:"2026-12-15",t:["Settings: the tab bar no longer dips when you open a section.","Coming back after a while: Home opens at your current lesson without jumping.","Explain in a lab and Poke in a lesson now open and close smoothly.","The Premium screen now slides in and out."]})}catch(e){}
try{TF48.unshift({b:"b353",k:"pw353",t:"Premium screen slides in and out",c:"Without Premium: tap a locked unit or lab. The Premium screen fades and rises in. Tap X or Not now: it drops away at once, no pause.",go:["home"]})}catch(e){}
try{TF48.unshift({b:"b353",k:"open353",t:"Explain and Poke open smoothly",c:"Lab: tap Explain. The note grows open and the picture slides down; tap again and it closes the same way. Lesson question: tap Poke, then Hide. Nothing jumps.",go:["lab","cantilever"]})}catch(e){}
try{TF48.unshift({b:"b353",k:"away353",t:"Home after time away",c:"Start a lesson, leave the app for 15+ minutes, come back. Home appears already at your current lesson, with no jump.",go:["home"]})}catch(e){}
try{TF48.unshift({b:"b353",k:"nav353",t:"Settings: tab bar stays put",c:"Settings, tap any section (Account, Courses…). The tab bar at the bottom stays where it is while the section slides in.",go:["settings"]})}catch(e){}
