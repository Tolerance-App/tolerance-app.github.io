/* ===== v312 (2026-12-09): demo sliders hold still while you drag them =====
   PHONE_TESTS (before launch): "54 of 1023 sliders still move up or down while dragged because the picture or
   readouts change height." b293 fixed the sideways jump; this is the up/down one. Measured with tools/slidermove.py
   (Lab screen 390x844, every slider dragged min->max with the others at default and 2 random combinations):
   56 of 1033 sliders moved more than 1 px (tools/out/slider_move_before.txt). Three causes:
     a. the picture above changes height (its viewBox changes with the value): 37 sliders, up to 139 px;
     b. two-column slider grids (4+ sliders): a value that grows pushes itself onto its own line, so that grid row
        grows 15 px and the track under the finger moves with it: 11 sliders;
     c. one-line slider rows: the track is centred in its row, and the row (or its grid line) changes height when
        the value text wraps onto more lines in b293's fixed value column: 3 sliders, 2-11 px.
   1. Lock while the finger is down (general). Pointerdown on a demo slider freezes, until the finger lifts:
      - the picture box at its height. A taller picture scales down inside it (aspect kept, centred; the svg
        viewBox does this) and a shorter one sits centred in it, so nothing above the track moves, nothing is
        clipped and nothing overlaps. Only for a single svg with a viewBox (others keep the min-height only).
      - every block above the slider in the slider list at its height (min-height, so nothing shrinks).
      - two-column grids: a value that sat beside its label stays on that line (the label ends in "..." if the
        value outgrows it); a value that sat on its own line stays there.
      - the dragged track is pinned at its offset in its row (align-self:start + the same margin), so its row can
        grow downward without moving it.
      Pointerup, pointercancel, touchend, a resize or rotation, or the next pointerdown releases it (the picture
      takes its natural height once the finger is off). No observers; five listeners, added once.
   2. Per demo (the general lock would shrink these pictures to 25-42 %): code-python-3 and code-functions-3 draw one
      row per call, so the picture grew from 46 to 185 px. Their picture now always has room for the most calls the
      slider allows, and calls not made yet show as faint "call k" rows. Same rows, colours and idea as v86.
      cs2 "bits": the picture is HTML (bit boxes plus v32's sentence), so it cannot scale; its sentence grew from one
      line ("200 fits: the top is 255.") to two ("256 doesn't fit in 8 bits ..."). It now always keeps two lines.
      ph-drag (p1-app-4), Spring view: the spring was drawn at 400 px per metre, so at k = 10 N/m its 1.96 m stretch
      made the picture 1007 px tall (taller than the phone). Now 160 px per metre (phys/demos-friction.js, in place);
      the stretch still reads x = mg/k in cm, the picture tops out at about 490 px (the Lab's fit cap still applies). */
try{FB.ver="b312"}catch(e){}
try{const s=document.createElement("style");s.id="css312";s.textContent=`
.demo .dsvg.lk312{min-height:var(--lk312)}
.demo .dsvg.lk312s{display:flex;flex-direction:column;justify-content:center}
.demo .dsvg.lk312s>svg{max-height:var(--lk312v)!important;flex:none}
.demo .lk312h{min-height:var(--lk312h)!important}
.demo .sls.p6g>.sl.one312>span{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.demo .sls.p6g>.sl.one312>b{flex:none;white-space:nowrap}
.demo .sls.p6g>.sl.two312>b{flex:1 0 100%;text-align:right}
.demo .sl>input[type=range].pin312{align-self:start;margin-top:var(--pin312,0px)!important}
.demo .dsvg>.bw32{min-height:2lh}`;document.head.appendChild(s)}catch(e){}
var LK312={box:null,els:[]};
function unlock312(){const L=LK312;if(!L.box)return;
 for(const e of L.els){try{e.classList.remove("lk312","lk312s","lk312h","one312","two312","pin312");["--lk312","--lk312v","--lk312h","--pin312"].forEach(p=>e.style.removeProperty(p))}catch(x){}}
 L.box=null;L.els=[]}
function lock312(inp){unlock312();const box=inp&&inp.closest&&inp.closest(".demo");if(!box)return;const L=LK312,px=n=>n.toFixed(2)+"px";
 try{L.box=box;const H=e=>e.getBoundingClientRect().height,keep=e=>{L.els.push(e);return e};
  /* the picture */
  box.querySelectorAll(".dsvg").forEach(d=>{if(d.contains(inp))return;const h=H(d);if(!h)return;keep(d).style.setProperty("--lk312",px(h));d.classList.add("lk312");
   const k=d.children,sv=k.length==1&&k[0].tagName.toLowerCase()=="svg"?k[0]:null;
   if(sv&&sv.getAttribute("viewBox")&&!/^none/.test(sv.getAttribute("preserveAspectRatio")||"")){d.style.setProperty("--lk312v",px(H(sv)));d.classList.add("lk312s")}});
  /* the slider list: blocks above the track keep their height; two-column rows keep their value line */
  const sls=inp.closest(".sls");
  if(sls){const g=sls.classList.contains("p6g");
   for(const c of sls.children){const h=H(c);if(!h)continue;keep(c).style.setProperty("--lk312h",px(h));c.classList.add("lk312h");
    if(g&&c.matches(".sl")&&c.querySelector(":scope>input[type=range]")){const sp=c.querySelector(":scope>span"),b=c.querySelector(":scope>b");
     if(sp&&b)c.classList.add(b.getBoundingClientRect().top>sp.getBoundingClientRect().top+3?"two312":"one312")}}}
  /* the dragged track: pinned at its offset in a one-line row */
  const row=inp.parentElement;
  if(row&&row.matches(".sl")&&getComputedStyle(row).display=="grid"){const y0=inp.getBoundingClientRect().top;keep(inp).classList.add("pin312");
   const m=parseFloat(getComputedStyle(inp).marginTop)||0,y1=inp.getBoundingClientRect().top;inp.style.setProperty("--pin312",px(m+y0-y1))}
 }catch(e){unlock312()}}
try{
 const isR=t=>t&&t.matches&&t.matches(".demo input[type=range]");
 const down=e=>{if(isR(e.target)){if(LK312.box&&e.type=="touchstart")return;lock312(e.target)}else if(LK312.box&&e.type=="pointerdown")unlock312()};
 document.addEventListener("pointerdown",down,true);
 document.addEventListener("touchstart",down,{capture:true,passive:true});
 ["pointerup","pointercancel","touchend","touchcancel"].forEach(t=>document.addEventListener(t,e=>{if(!LK312.box)return;
  if(e.touches&&e.touches.length)return;unlock312()},true));
 addEventListener("resize",unlock312);
}catch(e){}
/* 2. list pictures with room for every call */
try{const fix312=(id,k)=>{const o=PIC85[id];if(!o||o.fix312)return;const pic=o.pic;let N=0;
  o.pic=function(v){const s=pic.apply(this,arguments);try{
   if(!N){const l=LS.find(x=>x.id==id),sl=l&&l.demo&&(l.demo.sliders||[]).find(x=>x.k==k);N=sl?Math.round(+sl.max):0}
   const n=Math.round(+v[k]);if(!s||!(N>n))return s;let g="";
   for(let j=n+1;j<=N;j++)g+=H85.t(14,14+j*15+9,"call "+j,"start","color-mix(in srgb,var(--mu) 45%,transparent)",9);
   return s.replace(/viewBox="0 0 320 [\d.]+"/,`viewBox="0 0 320 ${30+N*15}"`).replace(/<\/svg>$/,g+"</svg>")}catch(e){return s}};o.fix312=1};
 fix312("code-python-3","n");fix312("code-functions-3","calls")}catch(e){}
try{NEWS.unshift({d:"2026-12-09",t:["Lab sliders stay under your finger while you drag: the picture and the rows above no longer change height mid-drag."]})}catch(e){}
try{TF48.unshift({b:"b312",k:"spring312",t:"Spring lab: the mass slider works",c:"Springs and drag lab, Show: Spring. Drag Mass m: it reads 1.0 to 2.0 kg, the block and the stretch change with it (1.0 kg at 50 N/m is 19.6 cm, 2.0 kg is 39.2 cm). Falling with drag still reads 50 to 100 kg.",go:["lab","p1-app-4"]})}catch(e){}
try{TF48.unshift({b:"b312",k:"slider312",t:"Sliders stay put mid-drag",c:"Beam shear lab: drag Height h from one end to the other. The slider should not move up or down; the picture shrinks inside its box while you drag and settles when you let go.",go:["lab","mech-shear-2"]})}catch(e){}
