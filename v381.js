/* ===== v381 (2026-12-22): the new Field calc, Graph Analyze, the Work it out calculator and the solver keypad on for everyone =====
   Seth's rule: "whatever I clear in Tol Beta ships to the App Store". These were behind FC2on() (calc/ui.js), true only in
   the Tol Beta build (window.TOL_BETA). This layer opens them for every web and store user.
   1. window.FC2ALL = 1, read by FC2on() (calc/ui.js:20, now !!(W.TOL_BETA||W.FC2ALL), edited in place). Every reader of
      FC2on() runs at call time: the wrappers in v363-v380 run on taps and renders, calc/eqtab.js warms up 3 s after load,
      calc/geval.js checks on each Graph open, and the boot line (applyTheme();build();home();netInit()) runs after every
      script. So setting the flag here, after v380.js and before calc/eqfix.js, is early enough (checked by a run that
      records every gate-off read of FC2on() during load: none before this file). TOL_BETA and tol_geval keep working.
   2. Checks can force the old calculator back with tools/gate_off.js (an init script that makes FC2ALL a read-only 0, so the
      line below does nothing). The app itself has no switch to turn it off.
   Progress: no st field, no Firestore path, no lesson or question change. The new calculator copies the old history
   (tol_fc276) and recent equations (tol_fc64) into tol_fc2 once and never writes the old keys; DEG stays tol_fcdeg284. */
/* FB.ver: set once for the release by the last layer (v389.js, release block) */
try{window.FC2ALL=1}catch(e){}
try{NEWS.unshift({d:"2026-12-22",t:["A new Field calc: bigger keys you can move, a 2nd key for more functions, history you can tap to reuse, and Units on its own tab.","Graph has Analyze: find zeros, minimums and maximums, where two curves cross, slopes and areas.","Work it out on a question opens the same calculator, with the numbers from the question ready to tap.","The equation solver uses the same keys as Field calc."]})}catch(e){}
try{TF48.unshift(
 {b:"b381",k:"fc2all381",t:"New Field calc for everyone",c:"Store app (not Tol Beta): tap the orb. The new Field calc opens (Calculator, Units, Graph and Equations tabs, 2nd key, DEG chip). Your old history rows are in the list. Settings → Theme has Field calc keys. Open a number question → Work it out: the same keys. Graph → Analyze works.",go:["field"]},
 {b:"b381",k:"oldtab381",t:"No old tab row at the top of Field calc",c:"Open Settings (any page), then tap the orb: Field calc shows Calc, Units, Equations and Graph as bubbles at the bottom, nothing at the top, and the orb shows a gear. Tap the orb: back to Settings. Also try Settings → Theme → Field calc keys → Customise, and this card's Open button.",go:["field"]})}catch(e){}

/* ---------- 3. Old top tab row on Field calc from Settings (Seth, phone, Tol Beta 80: "Make sure that old top row is
   completely wiped and gone. It shouldn't show up anywhere.")
   Cause: v321's field() wrapper docks the bottom bubbles (.nav .fcs321, dock321) and folds the island only when
   snap321() returns a snapshot, and snap321 returns null for a view without a Learn/Practice/Lab tab (tabOf321): Settings
   (every page of it), so the orb, Customise and Test recent fixes → Open all landed on Field calc with the old segmented
   row (.fct276.seg313, v313) at the top and the plain island at the bottom. Fix: with the new screen (FC2on()) and the
   fold on (nf321()), a view without a tab gets a snapshot too (k "settings": gear icon, "Back to Settings"; any other
   tab-less view goes back to Learn as v321's default), then v321's own dock + fold run. The orb leads back to the
   Settings page the person was on.
   Belt and braces: while the new screen is docked (.fc276.dk321.fc2host) the old row is display:none, also with the
   phone keyboard up (v321 brought it back at the top then). Part 4 covers the widths and switches v321 left out. */
try{NAME321.settings="Settings"}catch(e){}
function noTab381(){try{return FC2on()&&nf321()&&view!="field"&&!tabOf321(view)}catch(e){return false}}
try{const _fd381=field;field=function(){
 const pre=noTab381()?{v:view,k:view=="settings"?"settings":"learn",y:Math.round(window.scrollY),sec:view=="settings"&&window.SET269?SET269.cur:null}:null;
 const r=_fd381.apply(this,arguments);
 try{if(pre&&view=="field"&&!NF321.snap){NF321.snap=pre;NF321.from=pre.k;bk321();dock321();
  if(document.body.classList.contains("fold321"))refit321();else foldSoon321()}}catch(e){}
 return r}}catch(e){}
/* the orb's back icon: a gear for Settings (v321 draws Learn / Practice / Lab icons only) */
try{const _bk381=bk321;bk321=function(){const r=_bk381.apply(this,arguments);
 try{const b=document.querySelector(".orb254 .tab .bk321");if(b&&NF321.from=="settings"&&b.dataset.g381!="1"&&typeof IC!="undefined"&&IC.gear){
  b.dataset.g381="1";b.innerHTML=`<svg class="chv321" viewBox="0 0 10 16" aria-hidden="true"><path d="M8 2 2.5 8 8 14"/></svg>${IC.gear}`}
  else if(b&&NF321.from!="settings"&&b.dataset.g381=="1"){b.dataset.g381="";b.dataset.k="";_bk381.apply(this,arguments)}}catch(e){}return r}}catch(e){}
/* back to Settings (v321's back321 knows Learn, Practice and Lab screens only) */
try{const _bc381=back321;back321=function(){const s=NF321.snap;
 if(!s||s.v!="settings")return _bc381.apply(this,arguments);
 NF321.snap=null;NF321.rest=1;
 try{settings();if(s.sec&&window.SET269&&SET269.open)setTimeout(()=>{try{if(view=="settings"&&SET269.cur==null)SET269.open(s.sec)}catch(e){}},60)}catch(e){try{learn()}catch(x){}}
 finally{NF321.rest=0}}}catch(e){}
try{const s=document.createElement("style");s.id="css-fc381";
 s.textContent=".fc276.dk321.fc2host>.fct276{display:none!important}";document.head.appendChild(s)}catch(e){}

/* ---- 4. b381 round 2: the bottom tabs at every width (coordinator, 2026-12-22: "it shouldn't show up anywhere") ----
   Why v321 kept the old row in three cases, and what this does instead:
   - Under 360 px: dock321 returned early. The folded island (4 tabs) sits beside the 62 px orb inside 16 px side padding,
     so at 280 px each tab got ~40 px, under the 44 px target. Now: below 360 px the folded nav tightens (8 px sides,
     6 px gap, no gap between tabs) and the tabs drop to icons (aria-label keeps the name): 47 px each at 280 px.
   - Navfold off (admin "Try new features", ?flag=navfoldoff, cfg/app navfold:false; not a Reduce Motion path: v321
     already crossfades under reduced motion): nothing in v321 ran. With the new calc on, the fold is how the tabs reach
     the bottom, so the switch is ignored while FC2on().
   - From 960 px (desktop web, iPad landscape) and with the floating tab bar off (nav2off): there is no island at all;
     v254's nav is a side rail (or the old bottom bar) and v363 hides docked tabs in the rail on purpose. Now the four tabs
     float in their own glass pill at the bottom of the Field calc column (#fcs381, the same buttons), and FC2UI.fit
     leaves room for it (calc/ui.js fit). No orb there: the side rail is the way back.
   The old row (.fct276) is hidden whenever the new calc is on screen. */
try{const _nfo381=navfoldOff321;navfoldOff321=function(){try{if(FC2on())return false}catch(e){}return _nfo381.apply(this,arguments)}}catch(e){}
const FCS381=[["calc","Calc"],["units","Units"],["eq","Equations"],["graph","Graph"]];
function fcsIcons381(){return{calc:IC.calc,units:typeof UNIC276!="undefined"?UNIC276:"",eq:IC.sigma||"",graph:IC.graph||""}}
function fcsHTML381(){const ic=fcsIcons381();return FCS381.map(([k,n])=>`<button role="tab" data-t="${k}" aria-label="${n}" onclick="fcTab313('${k}')">${ic[k]}<span>${n}</span></button>`).join("")}
/* v321's dock321 without its width limits (same markup, plus aria-labels for the icon-only narrow case) */
dock321=function(){try{const r=document.getElementById("fc276"),inn=document.querySelector(".nav .nav-in");
 if(!nf321()||view!="field"||!r||!inn||innerWidth>=960)return;
 let s=inn.querySelector(".fcs321");
 if(!s){s=document.createElement("div");s.className="fcs321";s.setAttribute("role","tablist");s.setAttribute("aria-label","Field calc tools");
  s.innerHTML=fcsHTML381();inn.insertBefore(s,inn.querySelector(".cnt254")||inn.querySelector(".orb254"))}
 r.classList.add("dk321");seg321()}catch(e){}};
function fc2Up381(){try{return view=="field"&&FC2on()&&window.FC2UI&&FC2UI.mounted()}catch(e){return false}}
function seg381(){try{const e=document.getElementById("fcs381");if(!e)return;const t=FC2UI.tab();
 e.querySelectorAll("button").forEach(b=>{const on=b.dataset.t==t;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false")})}catch(e){}}
function place381(){try{const e=document.getElementById("fcs381"),h=document.getElementById("fc276");if(!e||!h)return;
 const r=h.getBoundingClientRect(),w=Math.min(r.width-16,440),nav=document.querySelector(".nav");
 let bot=16;if(nav&&innerWidth<960){const t=nav.getBoundingClientRect().top;if(t>innerHeight*.5&&t<innerHeight)bot=innerHeight-t+8}
 e.style.width=Math.max(200,w)+"px";e.style.left=Math.round(r.left+r.width/2)+"px";e.style.bottom=`calc(${bot}px + env(safe-area-inset-bottom))`}catch(e){}}
function ensure381(){try{
 let e=document.getElementById("fcs381");
 if(!fc2Up381()||nav254()){if(e)e.remove();
  /* phone island: make sure it is folded (e.g. rotated down from 960 px, or a route v321 did not fold) */
  if(fc2Up381()&&nf321()&&!document.body.classList.contains("fold321")){
   if(!NF321.snap){NF321.snap={v:"learn",k:"learn",y:0};NF321.from="learn"}
   bk321();dock321();fold321(true);refit321()}
  return}
 if(!e){e=document.createElement("div");e.id="fcs381";e.className="fcs321 fcs381";e.setAttribute("role","tablist");e.setAttribute("aria-label","Field calc tools");
  e.innerHTML=fcsHTML381();document.body.appendChild(e);place381();seg381();refit321();return}
 place381();seg381()}catch(e){}}
try{const _fd381b=field;field=function(){const r=_fd381b.apply(this,arguments);setTimeout(ensure381,90);return r}}catch(e){}
try{const _sh381=shell;shell=function(){try{const e=document.getElementById("fcs381");if(e)e.remove()}catch(e){}return _sh381.apply(this,arguments)}}catch(e){}
try{const _br381=bare;bare=function(){try{const e=document.getElementById("fcs381");if(e)e.remove()}catch(e){}return _br381.apply(this,arguments)}}catch(e){}
try{const _sg381=fcSeg313;fcSeg313=function(){const r=_sg381.apply(this,arguments);seg381();return r}}catch(e){}
try{const _ft381=fcTab313;fcTab313=function(){const r=_ft381.apply(this,arguments);seg381();return r}}catch(e){}
try{let rt381=0;addEventListener("resize",()=>{clearTimeout(rt381);rt381=setTimeout(()=>{if(view=="field")ensure381()},120)})}catch(e){}
try{const s=document.createElement("style");s.id="css-fc381b";s.textContent=`
.fc276.fc2host>.fct276{display:none!important}
#fcs381{position:fixed;z-index:30;transform:translateX(-50%);display:flex;gap:2px;padding:4px;border-radius:30px;box-sizing:border-box;
 background:color-mix(in srgb,var(--s1) 66%,transparent);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);
 border:1px solid color-mix(in srgb,var(--tx) 12%,transparent);box-shadow:0 8px 28px rgba(0,0,0,.38),inset 0 1px 0 color-mix(in srgb,#fff 9%,transparent)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){#fcs381{background:var(--s1)}}
@media (prefers-reduced-transparency:reduce){#fcs381{background:var(--s1);backdrop-filter:none;-webkit-backdrop-filter:none}}
body.kb254 #fcs381{display:none}
#fcs381 button{flex:1 1 0;min-width:44px;min-height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border:0;border-radius:26px;
 background:none;color:var(--mu);font:inherit;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap}
#fcs381 button .i{width:22px;height:22px;flex:0 0 auto}
#fcs381 button.on{background:color-mix(in srgb,var(--blue) 18%,transparent);color:var(--blue)}
#fcs381 button:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}
@media (max-width:359px){
 body.nf321.n254.fold321 .nav .nav-in{padding-left:8px;padding-right:8px;gap:6px}
 body.nf321.n254.fold321 .isl254{margin-right:-6px}
 body.nf321.n254.fold321 .fcs321{gap:0}
 .fcs321 button{min-width:44px}
 .fcs321 button span{display:none}}
/* item 3: "Clear units" fits its key on a 280 px Fold; the solver's Clear / Close get a 44 px tall tap area */
@media (max-width:339px){.fc2-root .fc2-ubar .fc2-key[data-id=clearUnits]{font-size:13px}}
.sv .svh .x{position:relative}
.sv .svh .x::after{content:"";position:absolute;left:-4px;right:-4px;top:50%;height:44px;transform:translateY(-50%)}
`;document.head.appendChild(s)}catch(e){}
