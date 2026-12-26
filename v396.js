/* ===== v396 (2026-12-22): lab pictures match their physics (mechanical side): the one shared fix =====
   Every other b396 fix lives in the lab's own function (d3/demos-*.js, v119/v124/v125/v126/v128/v351/v352, the rc
   demo in index.html); see docs/REFERENCE.md "b396 decisions". This layer holds the fix that has no single home.

   The turn-back icon. Every K3 picture ends with a small grey arc-arrow in its bottom-right corner (d3/kit.js S.svg,
   and the same path in six files that stack a picture on a chart: v351, d3/demos-aero-mfg, -ctrl, -elec, -mech3,
   -mech4). It says "you turned this picture; double-tap puts it back". Audit 395 row 41: in about 20 labs it sat on
   the chart's lock button (nozzle, slab, resnet, lumped, firstlaw, piston, bolt47) or on a caption or axis number
   (mo-*, ph-calor "60", ph-pos / vel / acc).
   Two causes, both handled after every demoU, in the DOM, so no picture string has to change:
   1. The lock button (v318) is placed from its marker rect at first render; a later layout change (the p6 header,
      a stacked picture) left it up to 13 px above its marker, on the icon. It is put back on the marker here.
   2. The icon is moved when its box (2 px margin) touches any text of the picture, the lock glyph or any drawn stroke or fill (a plot curve, an axis): first straight
      up in 5-unit steps, then left, then both, to the first place that is free of text, of the lock and of every drawn
      shape (hit-tested on a 9 x 9 grid, not bounding boxes). A place that was found is kept while it stays free, so the icon does
      not hop during a slider drag. If nothing is free it is hidden: the double-tap works without it.
   No timers; one rAF re-check per demoU (the first render is laid out before the box has its final width). */
(function(){
"use strict";
if(typeof demoU!="function")return;
const SEL='path[d*="a6 6 0 1 1 9 -3m0 -4v4h-4"]',MEM={},PEND={};
const hit=(a,b,p)=>a.left<b.right+p&&a.right>b.left-p&&a.top<b.bottom+p&&a.bottom>b.top-p;
const shift=(r,dx,dy)=>({left:r.left+dx,right:r.right+dx,top:r.top+dy,bottom:r.bottom+dy,width:r.width,height:r.height});
/* a drawn shape of the picture under rect r (client px)? a 9 x 9 grid of sample points over the box and a 2 px margin, real geometry (a thin curve must not slip between) */
function solid(svg,r,skip){
 const pts=[];for(let i=0;i<9;i++)for(let j=0;j<9;j++)pts.push([r.left-2+i*(r.width+4)/8,r.top-2+j*(r.height+4)/8]);
 let pt;try{pt=svg.createSVGPoint()}catch(e){return false}
 const els=svg.querySelectorAll("path,polygon,polyline,line,rect,circle,ellipse");
 for(let i=0;i<els.length;i++){const e=els[i];if(e===skip||e.hasAttribute("data-lk318"))continue;
  const b=e.getBoundingClientRect();if((!b.width&&!b.height)||!hit(b,r,0))continue;
  if(e.closest("defs,clipPath,mask"))continue;
  const cs=getComputedStyle(e);if(cs.display=="none"||cs.visibility=="hidden"||+cs.opacity<.05)continue;
  const fill=cs.fill!="none"&&+cs.fillOpacity>.05,stroke=cs.stroke!="none"&&parseFloat(cs.strokeWidth)>0;if(!fill&&!stroke)continue;
  const m=e.getScreenCTM();if(!m)continue;const inv=m.inverse();
  for(let k=0;k<pts.length;k++){pt.x=pts[k][0];pt.y=pts[k][1];const q=pt.matrixTransform(inv);
   try{if((fill&&e.isPointInFill(q))||(stroke&&e.isPointInStroke(q)))return true}catch(x){return true}}}
 return false}
function place396(p){try{
 const box=document.querySelector('.demo[data-p="'+p+'"]');if(!box)return;
 /* 1. the lock back on its marker */
 const mk=box.querySelector("rect[data-lk318]"),b=box.querySelector(".lk318");
 if(mk&&b){const br=box.getBoundingClientRect(),mr=mk.getBoundingClientRect();
  if(mr.width){const L=Math.max(0,Math.min(br.width-44,mr.left-br.left+mr.width/2-22))+"px",T=(mr.top-br.top+mr.height/2-22)+"px";
   if(b.style.left!=L)b.style.left=L;if(b.style.top!=T)b.style.top=T}}
 /* 2. the turn-back icon clear of text, lock and shapes */
 const ic=box.querySelector("svg[data-k3] "+SEL);if(!ic)return;
 const svg=ic.ownerSVGElement,sr=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;if(!sr.width||!vb||!vb.width)return;
 const k=sr.width/vb.width;ic.removeAttribute("transform");ic.style.display="";
 const r0=ic.getBoundingClientRect();if(!r0.width)return;
 const obs=[];svg.querySelectorAll("text").forEach(t=>{if(!t.textContent.trim())return;const q=t.getBoundingClientRect();if(q.width&&q.height)obs.push(q)});
 const g=b&&b.querySelector("svg");if(g){const q=g.getBoundingClientRect();if(q.width)obs.push(q)}
 const clash=r=>obs.some(o=>hit(r,o,2))||solid(svg,r,ic);   /* a curve or axis under the icon counts too, not only text */
 const id=box.dataset.id||"",mem=MEM[p]&&MEM[p].id==id?MEM[p]:null;
 if(!clash(r0)&&!mem){return}
 const ok=(dx,dy)=>{const r=shift(r0,dx*k,dy*k);if(r.left<sr.left+2||r.top<sr.top+2)return false;return !clash(r)};
 const set=(dx,dy)=>{ic.setAttribute("transform","translate("+dx+" "+dy+")");MEM[p]={id,dx,dy}};
 if(mem&&ok(mem.dx,mem.dy)){set(mem.dx,mem.dy);return}
 if(!clash(r0)){delete MEM[p];return}
 const c=[];for(let i=1;i<=12;i++)c.push([0,-5*i]);for(let i=1;i<=10;i++)c.push([-8*i,0]);
 for(let j=1;j<=12;j++)for(let i=1;i<=10;i++)c.push([-8*i,-5*j]);
 for(let i=0;i<c.length;i++)if(ok(c[i][0],c[i][1])){set(c[i][0],c[i][1]);return}
 ic.style.display="none";delete MEM[p]}catch(e){}}
try{const _du396=demoU;demoU=function(p){const r=_du396.apply(this,arguments);
  try{place396(p);if(!PEND[p]&&typeof requestAnimationFrame=="function"){PEND[p]=1;requestAnimationFrame(()=>{PEND[p]=0;place396(p)})}}catch(e){}
  return r}}catch(e){}
try{window.place396=place396}catch(e){}
})();

/* ---------- release b396: the release line (moved from v390.js). Last layer of the release: FB.ver here, then
   rel389() (v389.js) makes one NEWS entry and one Test recent fixes list; the separate builds' cards (v390, v391)
   move to the hidden list. */
/* (moved to the end of v398.js, the last layer of release b398) */
