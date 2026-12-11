/* ===== v268 (2026-12-07): labs and demos fit one phone screen (TestFlight round P6) =====
   Seth (TestFlight): "instead of the orange explanation tab at the bottom we can add an expand menu or something. I want
   these labs and demos to sit on one phone screen better. Not having to scroll would be really nice."
   Layout only: no demo maths, defaults, ranges, labels or text change; no st fields, no storage.
   Everything sits under one switch, the body class `fit268` (on by default). To judge or revert: FIT268.on(false)
   in the console (live), or set FIT268.def=0 below. Measured with tools/demofit.py (before/after table).
   1. The orange explanation (.insight) folds into an "Explain" chip on the demo's title row. Tapping it opens the full
      text inline under the title (the same orange-edged panel); tapping again closes it. Closed by default.
      The "Interactive ·" prefix of the title hides (the flask icon stays) so title and chip share one row.
   2. Slider rows: label, track and value on one 44 px row. Four or more sliders: two columns (label + value above a
      full-width track, 44 px touch height kept). Off/On and other pill rows put the label and pills on one line.
   3. Readouts: a tighter grid; label and value share a line when they fit.
   4. The picture is capped to the height left on screen (aspect kept, centred), never below FIT268.minScale of its
      natural height or below FIT268.minPx for its smallest label. Lab screen and lesson demo card only (not the
      bare demo-check host). The bottom edge is measured from whatever is fixed at the bottom (tab bar or floating
      island, lesson foot), so it follows the P3 island and safe areas without fixed numbers.
   5. Trims: smaller demo padding and margins; the lesson demo card's duplicate "<lesson> · try it" line hides (the
      demo's own title row and the breadcrumb stay). */
const FIT268={def:1,minScale:.8,minPx:10.5,
 on(v){document.body.classList.toggle("fit268",!!v);document.querySelectorAll(".demo").forEach(fitBox268)}};
(function(){
const css=`
body.fit268 .demo{padding:8px 12px 10px}
body.fit268 #labd .demo,body.fit268 .lesson #demo .demo{margin-top:6px}
body.fit268 .lesson .lbody>p.kick.dk:first-child{display:none}
body.fit268 .demo .dsvg{margin-top:2px}
body.fit268 .demo .dsvg>svg{max-height:var(--fit268,none)}
/* 1. explanation behind a chip on the title row */
.p6b,.p6pre{display:none}
body:not(.fit268) .p6pre{display:inline}
body.fit268 .demo.p6{display:flex;flex-direction:column}
body.fit268 .demo.p6>*{order:3}
body.fit268 .demo.p6>.kick{order:0;display:flex;align-items:center;gap:6px;min-height:32px;margin:0}
body.fit268 .demo.p6>.kick>.p6t{flex:1 1 auto;min-width:0}
body.fit268 .demo.p6>.insight{order:1;margin:4px 0 4px}
body.fit268 .demo.p6:not(.p6o)>.insight{display:none}
body.fit268 .p6b{display:inline-flex;align-items:center;gap:4px;flex:none;margin-left:auto;position:relative;height:30px;padding:0 8px 0 9px;
 border-radius:99px;background:var(--s2);border:1px solid var(--line);color:var(--mu);font:700 12.5px Inter,sans-serif;letter-spacing:0}
body.fit268 .p6b::after{content:"";position:absolute;inset:-7px -4px}
body.fit268 .p6b .i{width:14px;height:14px}
body.fit268 .p6b .p6s{color:var(--orange)}
body.fit268 .p6b .p6c{transition:transform .18s;display:inline-flex}
body.fit268 .demo.p6o .p6b{color:var(--tx);border-color:color-mix(in srgb,var(--orange) 45%,transparent)}
body.fit268 .demo.p6o .p6b .p6c{transform:rotate(180deg)}
/* 2. sliders */
body.fit268 .sls{gap:2px;margin-top:4px}
body.fit268 .sl:has(>input[type=range]){grid-template-columns:minmax(0,40%) minmax(0,1fr) auto;grid-template-areas:"l t v";column-gap:8px;min-height:42px}
body.fit268 .sl:has(>input[type=range])>span{grid-area:l;font-size:12.5px;line-height:1.2}
body.fit268 .sl:has(>input[type=range])>b{grid-area:v;font-size:12.5px;text-align:right;min-width:3em}
body.fit268 .sl:has(>input[type=range])>input[type=range]{grid-area:t;height:44px;margin:-1px 0}
body.fit268 .sls.p6g{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:14px;row-gap:0}
body.fit268 .sls.p6g>*{grid-column:1/-1}
body.fit268 .sls.p6g>.sl:has(>input[type=range]){grid-column:auto;display:flex;flex-wrap:wrap;align-items:baseline;column-gap:6px;min-height:0;min-width:0}
body.fit268 .sls.p6g>.sl:has(>input[type=range])>span{font-size:12px;line-height:15px}
body.fit268 .sls.p6g>.sl:has(>input[type=range])>b{min-width:0;font-size:12px;line-height:15px;margin-left:auto}
body.fit268 .sls.p6g>.sl:has(>input[type=range])>input[type=range]{flex:1 0 100%;width:100%;margin:-9px 0 -6px}
body.fit268 .sl:has(>.chipsel){display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}
body.fit268 .sl:has(>.chipsel)>b:empty{display:none}
body.fit268 .sl:has(>.chipsel)>span{font-size:12.5px;line-height:1.2}
body.fit268 .sl>.chipsel{margin:0;gap:4px}
body.fit268 .sl>.chipsel .pill{padding:7px 10px}
/* 3. readouts */
body.fit268 .ro{gap:4px;margin-top:6px}
body.fit268 .ro>div{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;column-gap:6px;padding:4px 8px;min-width:0}
body.fit268 .ro>div>small{display:inline;line-height:1.3}
body.fit268 .ro>div>b{font-size:13.5px;line-height:1.3;margin-left:auto}
`;
const s=document.createElement("style");s.id="fit268css";s.textContent=css;document.head.appendChild(s);
if(FIT268.def&&!window.FIT268_OFF)document.body.classList.add("fit268");
})();
/* the visible bottom edge: the top of anything fixed or sticky along the bottom (tab bar, island, lesson foot) */
function visBot268(){const H=innerHeight;let bot=H;
 document.querySelectorAll("body>*,#app>*,.lesson>*,.screen>nav,nav.nav").forEach(e=>{const s=getComputedStyle(e);
  if(s.position!="fixed"&&s.position!="sticky"||s.display=="none"||s.visibility=="hidden")return;const b=e.getBoundingClientRect();
  if(b.height>0&&b.height<H*.4&&b.bottom>=H-2&&b.top>H*.5)bot=Math.min(bot,b.top)});return bot}
/* one-time DOM prep of a mounted demo: chip, title prefix, slider/readout classes (all inert without body.fit268) */
function prep268(box){if(!box||box.dataset.p6)return;box.dataset.p6=1;
 try{const k=box.querySelector(":scope>.kick"),ins=box.querySelector(":scope>.insight");
  if(k){for(const n of [...k.childNodes]){if(n.nodeType==3&&/^\s*Interactive\s*·\s*/.test(n.nodeValue)){const m=/^\s*Interactive\s*·\s*/.exec(n.nodeValue)[0];
     const a=document.createElement("span");a.className="p6pre";a.textContent=m;const t=document.createElement("span");t.className="p6t";t.textContent=n.nodeValue.slice(m.length);
     k.replaceChild(t,n);k.insertBefore(a,t);break}}}
  if(k&&ins){box.classList.add("p6");const b=document.createElement("button");b.type="button";b.className="p6b";b.setAttribute("aria-expanded","false");
   b.innerHTML=`<span class="p6s">${IC.spark}</span>Explain<span class="p6c">${IC.chevD}</span>`;
   b.onclick=e=>{e.stopPropagation();const o=box.classList.toggle("p6o");b.setAttribute("aria-expanded",o?"true":"false");
    if(o){const r=ins.getBoundingClientRect();if(r.bottom>visBot268())ins.scrollIntoView({block:"nearest",behavior:"smooth"})}};
   k.appendChild(b)}
  const sl=box.querySelector(":scope>.sls");if(sl&&sl.querySelectorAll(":scope>.sl>input[type=range]").length>=4)sl.classList.add("p6g");}catch(e){}}
/* cap the picture to the height left on screen */
function fitBox268(box){try{prep268(box);const svg=box.querySelector(".dsvg>svg");box.style.removeProperty("--fit268");
 if(!document.body.classList.contains("fit268")||!svg||box.querySelectorAll(".dsvg>svg").length>1||!box.closest("#labd,.lesson"))return;
 if(/^none/.test(svg.getAttribute("preserveAspectRatio")||""))return;
 const sr=svg.getBoundingClientRect(),nat=sr.height;if(nat<60)return;
 const below=box.getBoundingClientRect().bottom-sr.bottom,top=sr.top+scrollY;
 const avail=visBot268()-top-below-6;if(avail>=nat-1)return;
 let fs=99;const vb=svg.viewBox&&svg.viewBox.baseVal,sc=vb&&vb.width?sr.width/vb.width:1;
 [...svg.querySelectorAll("text")].slice(0,60).forEach(t=>{const f=parseFloat(getComputedStyle(t).fontSize);if(f&&(t.textContent||"").trim())fs=Math.min(fs,f)});
 const eff=fs==99?12:fs*sc,floor=nat*Math.max(FIT268.minScale,Math.min(1,FIT268.minPx/eff));
 box.style.setProperty("--fit268",Math.round(Math.max(floor,avail))+"px")}catch(e){}}
try{const _md268=mountDemo;mountDemo=function(el,id){const r=_md268.apply(this,arguments);
 try{const box=el&&el.querySelector(".demo");if(box){fitBox268(box);requestAnimationFrame(()=>fitBox268(box))}}catch(e){}return r}}catch(e){}
try{let t268=0;addEventListener("resize",()=>{clearTimeout(t268);t268=setTimeout(()=>document.querySelectorAll("#labd .demo,.lesson .demo").forEach(fitBox268),120)})}catch(e){}
