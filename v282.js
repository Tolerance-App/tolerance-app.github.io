/* ===== v282 (2026-12-07): launch polish from the b272 design review (design/review-1207/measure.md) =====
   Low-risk only: hit areas, token contrast, motion durations, loading and status truth, two overflow fixes, Field calc
   Recent. Nothing moves and no new component. Wrap-only layer: no FB.ver, NEWS or version.json here.
   1. Tap targets. v170 already gives most small header and footer buttons a 44 px hit area (an absolute ::after), which
      the audit could not see (it measured element boxes). Added here, same looks: Guide (unit header), keypad keys,
      demo pills and Explain, the lab model's back and previous/next, More (teaser), blanks (sideways only), the
      paywall's fine-print links, Skip on the welcome lab, and definition terms (vertical padding inside the line
      pitch, so a term never reaches the next line's term). Pills, terms and blanks stop at their neighbours: an
      overlapping hit area is worse than a small one. The flag's hit area moves 1 px left off the You button.
   2. Contrast. Dim text --fa reaches 4.5:1 on --bg, --s1 and --s2 (dark #606C7B -> #7C8999; light #96A0AE -> #657080);
      light --mu goes a step darker (#5A6676 -> #4B5666) so dim stays clearly dimmer than secondary in both themes.
      Light theme: orange used as TEXT gets a darker orange (fills keep the bright one); unit-coloured text (current
      lesson label, Start bubble, Test out, Guide) is clamped to OKLCH lightness 0.50. Primary button untouched.
   3. Bottom clearance: measured with 34 px / 47 px insets at 390x844 and 320x568, web and app: every screen's last
      line already clears the floating bar (>= 47 px), so nothing changes here.
   4. Motion. Settings sub-page slides use the fast token (0.27 s, was 0.41 s); toast and definition pop-up 0.22 s
      (were 0.41 s); day card 0.28 s (was 0.55 s). The tab bar no longer animates its size while a tab switch is
      drawing (the scroll-driven shrink on Learn keeps its morph). Coach spotlight left as is (it changes size).
   5. Lab tab first open: see the note at section 5 below.
   6. Loading text and spinner wait 200 ms (a fast boot never flashes them), then stay at least 400 ms, and never show
      while the v281 splash is up.
   7. Settings profile line: "Backed up online" only when the last cloud save worked and the device is online;
      otherwise "Saved on this device · will back up when online" (grey dot, no error style).
   8. Learn at narrow widths: path labels are narrowed to end 8 px inside the screen (they wrap instead).
   9. Welcome lab: the guess line can take two or three lines (was clipped at 40 px).
   10. Field calc: the Undo toast sits above the keypad; Recent shows × and ÷ (the stored line is unchanged); a line
       whose answer is not a number (∞, NaN) is not kept in tol_fc276.
   No st fields added or removed. */
(function(){
const doc=document.documentElement;
const narrow=()=>Math.min(innerWidth,screen.width||innerWidth)<380;

/* ---------- CSS ---------- */
try{const s=document.createElement("style");s.id="css282";s.textContent=`
/* 1. hit areas: same looks, 44 px where the neighbours allow */
.unit .ubar .gbk,.kb .k,button.pill:not(.ang29),button.sk46,.seek46>button.back,button.more246,button.bl98,.pw271 .pwfine a,.pw271 .pwfine button,button.wl-skip{position:relative}
.unit .ubar .gbk::after,button.wl-skip::after{content:"";position:absolute;left:50%;top:50%;width:max(100%,44px);height:max(100%,44px);transform:translate(-50%,-50%)}
.kb .k::after{content:"";position:absolute;inset:-2px}
.fc276 .kb .k::after,#scrim .sheet.tools29 .tbody.full .kb .k::after{content:none}
button.pill.fcdeg276::after{inset:auto -2px;top:50%;height:44px;transform:translateY(-50%)}
button.pill:not(.ang29)::after{content:"";position:absolute;inset:-2px}
button.sk46::after{content:"";position:absolute;inset:-4px}
.seek46>button.back::after{content:"";position:absolute;left:0;right:0;top:-2px;bottom:-2px}
body.fit268 .p6b::after{inset:-8px -4px}
button.more246::after{content:"";position:absolute;left:-4px;right:-4px;top:50%;height:44px;transform:translateY(-50%)}
button.bl98::after{content:"";position:absolute;top:0;bottom:0;left:-6px;right:-6px}
.pw271 .pwfine a::after,.pw271 .pwfine button::after{content:"";position:absolute;left:-3px;right:-3px;top:50%;height:44px;transform:translateY(-50%)}
.df67{padding-top:2px;padding-bottom:3px;background-position:50% calc(100% - 2px)}
button.fbflag::after{left:calc(50% - 1px)}
/* 2. contrast tokens */
:root{--fa:#7C8999;--orange-tx282:var(--orange)}
:root[data-theme=light]{--fa:#657080;--mu:#4B5666;--orange-tx282:#A04F00}
.btn:disabled{color:color-mix(in srgb,var(--fa) 85%,var(--s3))}
:root[data-theme=light] .stat.fire,:root[data-theme=light] .topbar .stat.flame64,:root[data-theme=light] .kb .k.sp,:root[data-theme=light] .kb .k.del,
:root[data-theme=light] .btn.orange,:root[data-theme=light] .ang,:root[data-theme=light] .brow .st8,:root[data-theme=light] .hb-msg.warn,
:root[data-theme=light] .hb-streak,:root[data-theme=light] .rvqh .bs,:root[data-theme=light] .useans small,:root[data-theme=light] .svmsg.bad,
:root[data-theme=light] .wl .wl-note,:root[data-theme=light] .free176,:root[data-theme=light] .nzr177 .over,:root[data-theme=light] .eq55 .ty55 span,
:root[data-theme=light] .gv98.up b,:root[data-theme=light] .pc98.warn b,:root[data-theme=light] body.fit268 .p6b .p6s,:root[data-theme=light] .prow47.hot47 .go47{color:var(--orange-tx282)}
:root[data-theme=light] .nw:not(.rv) .nlab.cur b,:root[data-theme=light] .nw:not(.rv) .bubble,:root[data-theme=light] button.tout179,:root[data-theme=light] .unit .ubar .gbk,:root[data-theme=light] .unit .ubar small{
 color:color-mix(in srgb,var(--uc) 55%,#000);color:oklch(from var(--uc) min(l,.5) c h)}
:root[data-theme=light] .nw.rv .nlab.cur b,:root[data-theme=light] .rv .bubble{color:color-mix(in srgb,var(--gold) 50%,#000);color:oklch(from var(--gold) min(l,.5) c h)}
/* 4. motion */
.in269f{animation:in171f var(--sp-fast-t,.27s) var(--sp-fast,cubic-bezier(.2,.8,.2,1))}
.in269b{animation:in171b var(--sp-fast-t,.27s) var(--sp-fast,cubic-bezier(.2,.8,.2,1))}
.t172,.pop67.in172{animation-duration:.22s;animation-timing-function:var(--sp-fast,cubic-bezier(.2,.8,.2,1))}
.day174.open .dc174{transition:transform var(--sp-sheet-t,.28s) var(--sp-sheet,cubic-bezier(.2,.8,.2,1)),opacity .2s,visibility 0s}
body.nsw282 .isl254,body.nsw282 .isl254 .tab,body.nsw282 .orb254{transition:none!important}
/* 6. loading: wait 200 ms before showing */
.ld282 .spin32,.ld282 .kick,.ld282 .hero p{opacity:0;transition:opacity .15s ease-out}
.ld282.on282 .spin32,.ld282.on282 .kick,.ld282.on282 .hero p{opacity:1}
.prof269 small.off282,.prof269 small.off282 span{white-space:normal;overflow:visible;text-overflow:clip}
#ov282{position:fixed;inset:0;z-index:9000;background:var(--bg);transition:opacity .15s ease-out}
#ov282.out{opacity:0}
/* 9. welcome guess line: room for three lines (the collapse still animates) */
.wl-ask69{max-height:90px}
@media (prefers-reduced-motion:reduce){.ld282 .spin32,.ld282 .kick,.ld282 .hero p,#ov282{transition:none}}
`;document.head.appendChild(s)}catch(e){}

/* ---------- 4. tab switch: no size animation while the new screen draws ---------- */
let nswT=0;
document.addEventListener("pointerdown",e=>{try{const t=e.target&&e.target.closest&&e.target.closest(".nav .tab");if(!t)return;
 document.body.classList.add("nsw282");clearTimeout(nswT);nswT=setTimeout(()=>document.body.classList.remove("nsw282"),450)}catch(x){}},true);
document.addEventListener("click",e=>{try{const t=e.target&&e.target.closest&&e.target.closest(".nav .tab");if(!t)return;
 document.body.classList.add("nsw282");clearTimeout(nswT);nswT=setTimeout(()=>document.body.classList.remove("nsw282"),450)}catch(x){}},true);

/* ---------- 6. loading screens: 200 ms delay, 400 ms minimum, never under the splash ---------- */
const LD={el:null,vis:0,t:0};
function isLoading(){try{if(view=="boot32")return true;
 return view=="onboard"&&app.textContent.length<200&&/Loading your progress/.test(app.textContent)}catch(e){return false}}
function markLoad(){try{if(!isLoading())return;const scr=app.querySelector(".screen")||app.firstElementChild;if(!scr)return;
 scr.classList.add("ld282");LD.el=scr;LD.vis=0;clearTimeout(LD.t);
 const reveal=()=>{if(!scr.isConnected)return;if(document.getElementById("spl281")){LD.t=setTimeout(reveal,60);return}
  scr.classList.add("on282");LD.vis=performance.now()};
 LD.t=setTimeout(reveal,200)}catch(e){}}
/* the loading screen goes away however the next screen is drawn (bare, shell, innerHTML): watch #app */
function gone282(){try{const prev=LD.el;if(!prev||prev.isConnected)return;LD.el=null;clearTimeout(LD.t);
 const left=LD.vis?400-(performance.now()-LD.vis):0;
 if(left>16){let ov=document.getElementById("ov282");if(ov)ov.remove();ov=document.createElement("div");ov.id="ov282";ov.setAttribute("aria-hidden","true");
  ov.appendChild(prev);document.body.appendChild(ov);
  setTimeout(()=>{ov.classList.add("out");setTimeout(()=>ov.remove(),170)},left)}}catch(e){}}
try{new MutationObserver(gone282).observe(app,{childList:true})}catch(e){}
try{const _b282=bare;bare=function(){const r=_b282.apply(this,arguments);try{gone282();markLoad()}catch(e){}return r}}catch(e){}

/* ---------- 7. Settings: say "Backed up online" only when it is true ---------- */
function backed282(){try{
 if(!(window.NET&&NET.uid))return false;
 if(navigator.onLine===false)return false;
 if(NET.saveErr||NET.dead136)return false;
 const F=window.TOLFB||{};if(F.state=="offline")return false;
 return !!(NET.saveOK||NET.cg32)}catch(e){return false}}
function prof282(){try{const p=document.querySelector(".prof269");if(!p)return;const sp=p.querySelector("small span"),dot=p.querySelector(".dot269");if(!sp)return;
 const t=sp.textContent;
 if(/^Backed up online/.test(t)&&!backed282()){const nt="Saved on this device · will back up when online";sp.textContent=nt;if(dot)dot.classList.remove("on");sp.parentNode.classList.add("off282");
  const a=p.getAttribute("aria-label");if(a)p.setAttribute("aria-label",a.replace(t,nt))}
 else if(/^Saved on this device · will back up when online/.test(t)&&backed282()){sp.textContent="Backed up online"+(!(window.APP&&APP.native)&&typeof g66Sheet=="function"?" · not signed in":"");sp.parentNode.classList.remove("off282");if(dot)dot.classList.add("on")}
 if(!p.__mo282){p.__mo282=new MutationObserver(()=>{p.__mo282.disconnect();prof282();try{p.__mo282.observe(p,{childList:true,subtree:true})}catch(e){}});
  try{p.__mo282.observe(p,{childList:true,subtree:true})}catch(e){}}}catch(e){}}
window.backed282=backed282;
try{const _s282=settings;settings=function(){const r=_s282.apply(this,arguments);prof282();return r}}catch(e){}
try{const _pp282=pushProgress;pushProgress=async function(){try{return await _pp282.apply(this,arguments)}finally{prof282()}}}catch(e){}
addEventListener("online",()=>setTimeout(prof282,0));
addEventListener("offline",()=>setTimeout(prof282,0));
addEventListener("tolfb",()=>setTimeout(prof282,0));

/* ---------- 8. Learn path labels never run past a narrow screen ---------- */
function fitLabels282(again){try{if(view!="learn")return;const W=Math.min(innerWidth,screen.width||innerWidth,document.documentElement.clientWidth||innerWidth),m=8,ls=[...document.querySelectorAll(".nlab")];if(!ls.length)return;
 const fix=[];
 for(const l of ls){if(l.style.width&&!l.dataset.w282)continue;const r=l.getBoundingClientRect();if(!r.width)continue;
  const base=l.dataset.w282?+l.dataset.w282:r.width;
  if(l.classList.contains("r")){const w=Math.min(base,W-m-r.left);fix.push([l,w,base])}
  else if(l.classList.contains("l")){const w=Math.min(base,r.right-m);fix.push([l,w,base])}}
 for(const [l,w,base] of fix){if(w<base-.5){l.dataset.w282=base;l.style.width=Math.max(72,Math.floor(w))+"px"}else if(l.dataset.w282){l.style.width="";delete l.dataset.w282}}
 if(!again&&fix.some(([l,w,b])=>w<b-.5))requestAnimationFrame(()=>fitLabels282(true))}catch(e){}}
window.fitLabels282=fitLabels282;
try{const _l282=learn;learn=function(){const r=_l282.apply(this,arguments);if(narrow())requestAnimationFrame(fitLabels282);return r}}catch(e){}
let rzT=0;addEventListener("resize",()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(view=="learn")fitLabels282()},150)});

/* ---------- 10. Field calc ---------- */
/* toast: above the keypad (the stack sits under the top bar elsewhere, v253) */
try{const _t282=toast172;toast172=function(){const r=_t282.apply(this,arguments);
 try{const b=document.getElementById("toasts172");if(b){
  const kb=view=="field"&&!document.querySelector("#scrim.in")?document.querySelector(".fc276 .kb, .fc276 #kb"):null;
  if(kb){const q=kb.getBoundingClientRect();if(q.height>0){b.style.top="auto";b.style.bottom=Math.round(innerHeight-q.top+8)+"px"}}
  else b.style.bottom=""}}catch(e){}return r}}catch(e){}
/* Recent rows show the operators the keypad shows; a slash between letters (km/h) stays a slash */
const pretty282=t=>t.replace(/\*/g,"×").replace(/\//g,(m,i,s)=>/[A-Za-z]/.test(s[i-1]||"")&&/[A-Za-z]/.test(s[i+1]||"")?"/":"÷");
window.pretty282=pretty282;
try{if(typeof fcRows276=="function"){const _fr282=fcRows276;fcRows276=function(){const h=_fr282.apply(this,arguments);
 try{return String(h).replace(/(<button class="fce276"[^>]*>)([^<]*)(<\/button>)/g,(m,a,t,b)=>a+pretty282(t)+b)}catch(e){return h}}}}catch(e){}
/* only lines with a real answer are kept on the device */
try{if(typeof fcSave276=="function"&&typeof show276=="function"){fcSave276=function(){try{
 const a=CALC.hist.filter(r=>{if(!r||r.err||typeof r.e!="string")return false;try{const d=show276(r.out,r.e);return !(d&&d.bad)}catch(e){return true}}).slice(-FC276N)
  .map(r=>({e:String(r.e).slice(0,500),out:String(r.out).slice(0,500),ang:r.ang||null}));localStorage.setItem(FC276K,JSON.stringify(a))}catch(e){}}}}catch(e){}

/* ---------- 5. the "tab to Lab" frame drop ----------
   Profiled (CDP trace of feel.py's tab order, design/review-1207/polish/prof_tab.py): the 117-149 ms frame is not the
   Lab screen. It is math.js (about 600 kB) being evaluated, 84 ms of EvaluateScript at 1x, which Field calc requests on
   open (v276) and which runs the moment the download ends, on top of whatever tap comes next (often the Lab tab).
   Now the file is downloaded first (preload, same integrity check) and run when the screen is still: no touch for
   800 ms and no animation running, or at once when = is pressed before that. A tap and the move it starts never
   share a frame with it. */
let lastIn282=0,mjNow282=null;
["pointerdown","keydown","touchstart"].forEach(k=>addEventListener(k,()=>{lastIn282=performance.now()},{capture:true,passive:true}));
try{if(typeof loadMath=="function"&&typeof SRI137!="undefined"){loadMath=function(){if(window.math)return Promise.resolve(MJ=window.math);if(MJP)return MJP;
 MJP=new Promise(res=>{let done=false;const fin=v=>{if(!done){done=true;res(v)}};let added=false;
  const add=()=>{if(added)return;added=true;const sc=document.createElement("script");sc.src=SRI137.math[0];sri137(sc,"math");sc.async=true;
   sc.onload=()=>{MJ=window.math||null;fin(MJ)};sc.onerror=()=>fin(null);document.head.appendChild(sc)};
  const idle=()=>{const t0=performance.now();const go=()=>{const n=performance.now();const busy=n-lastIn282<800||document.getAnimations().some(a=>a.playState=="running"&&isFinite(a.effect.getComputedTiming().endTime));if(busy){setTimeout(go,200);return}add()};mjNow282=add;
   if(window.requestIdleCallback)requestIdleCallback(go,{timeout:600});else setTimeout(go,200)};
  try{const l=document.createElement("link");l.rel="preload";l.as="script";l.href=SRI137.math[0];sri137(l,"math");l.onload=idle;l.onerror=add;document.head.appendChild(l)}catch(e){add()}
  setTimeout(()=>fin(window.math||null),8000)});
 MJP.then(()=>{const s=$("#mjst");if(s)s.textContent=MJ?"Units and matrices on":"Basic mode (offline)"});return MJP}}}catch(e){}
/* someone asks for an answer before the screen went still: run it now (the next = gets units) */
try{const _cr282=calcRun;calcRun=function(){try{if(!window.math&&mjNow282)mjNow282()}catch(e){}return _cr282.apply(this,arguments)}}catch(e){}
})();
