/* ===== v259 (2026-12-07): demo label hand fixes, physics and statics (docs/OVERLAP_PLAN.md step 4) =====
   FIX259[id](q, v, svg) runs after every redraw, after FREE257. q(re) lists the picture's labels whose text matches;
   set259 puts one at an exact spot (dropping any nudge). Labels placed here are added to PIN257 so FREE257 leaves them.
   Labels only: no numbers, scales or physics change. */
try{FB.ver="b259"}catch(e){}

const FIX259={};
const set259=(t,x,y,a)=>{if(!t)return;t.removeAttribute("transform");delete t.dataset.t53x;delete t.dataset.t53y;
 if(x!=null)t.setAttribute("x",(+x).toFixed(1));if(y!=null)t.setAttribute("y",(+y).toFixed(1));if(a)t.setAttribute("text-anchor",a)};
const pin259=(id,...s)=>{try{(PIN257[id]=PIN257[id]||[]).push(...s)}catch(e){}};
try{const _du259=demoU;demoU=function(p){const r=_du259.apply(this,arguments);
 try{const s=document.getElementById(p+"svg"),box=document.querySelector(`.demo[data-p="${p}"]`),f=box&&FIX259[box.dataset.id],v=f&&s&&s.querySelector("svg");
  if(v)f(re=>[...v.querySelectorAll("text")].filter(t=>re.test(t.textContent)),demoVals(p),v)}catch(e){}return r}}catch(e){}

/* skater: energy numbers in one row above the bars; "h = …" above the skater when h is low */
FIX259["ph-skate"]=(q,v)=>{q(/^\d+$/).forEach(t=>{if(+t.getAttribute("x")>200)set259(t,null,50)});
 if(+v.h<3)q(/^h = /).forEach(t=>set259(t,190,null,"end"))};

/* ramp: the block's mass in its top left quarter, clear of the force arrows; the bolt dots and shine stripe made room */
FIX259["ph-incline"]=(q,v,svg)=>{q(/^[\d.]+$/).forEach(t=>{const g=t.parentNode,k=g.querySelector("rect");if(!k)return;
 g.querySelectorAll("circle").forEach(c=>c.remove());g.querySelectorAll("rect").forEach(r=>{if(r!==k)r.remove()});
 set259(t,9.5,-+k.getAttribute("height")+10,"middle");t.style.fontSize="9px"})};
pin259("ph-incline",...Array.from({length:19},(_,i)=>String(1+i/2)));

/* engine: the heat shimmer no longer rises through the hot reservoir's label */
FIX259["ph-engine"]=(q,v,svg)=>{q(/^hot/).forEach(t=>set259(t));svg.querySelectorAll('path.m119[d^="M"]').forEach(p=>{const x=parseFloat(p.getAttribute("d").slice(1));if(x>98&&x<202)p.remove()})};

/* spring: a wider block, so its mass fits inside it */
FIX259["ph-spring"]=(q,v,svg)=>{q(/ kg$/).forEach(t=>{const x=+t.getAttribute("x"),b=[...svg.querySelectorAll("rect")].find(r=>+r.getAttribute("height")==30&&(+r.getAttribute("width")==30||+r.getAttribute("width")==44));
 if(b){b.setAttribute("x",x-22);b.setAttribute("width",44);const hl=b.nextElementSibling;if(hl&&hl.tagName=="path")hl.setAttribute("d",`M${x-19} ${+b.getAttribute("y")+3}h38`)}
 t.style.fontSize="10px";set259(t,x,null)})};
pin259("ph-spring","kg");
pin259("ph-engine","hot");

/* ---------- halo for thin lines ---------- where a thin line (up to 2 px: guides, dashed limits, axes) still crosses a
   label after FREE257, the label is drawn on top with the v52 halo, so the line breaks around the letters. */
const HALO259=svg=>{const E=[...svg.querySelectorAll("text,path,line,polyline,circle,rect,ellipse,polygon")].filter(e=>!e.closest("defs,marker,clipPath,mask,pattern"));
 const T=E.filter(e=>e.tagName=="text"&&e.textContent.trim());if(!T.length)return;
 const G=E.filter(e=>e.tagName!="text").map(el=>{const cs=getComputedStyle(el),M=el.getScreenCTM();if(!M||cs.stroke=="none"||cs.display=="none")return null;
  const w=parseFloat(cs.strokeWidth)||0;if(!w||w>2.05||+cs.strokeOpacity<.12)return null;return {el,M,sc:Math.sqrt(Math.abs(M.a*M.d-M.b*M.c)),r:el.getBoundingClientRect(),P:null}}).filter(Boolean);
 for(const t of T){const k=t.previousElementSibling;if(k&&k.tagName=="rect"&&+k.getAttribute("width")<=12&&+k.getAttribute("height")<=4)continue;
  const r=t.getBoundingClientRect();if(!r.width)continue;const l=r.left-1,R=r.right+1,u=r.top+r.height*.15,d=r.bottom-r.height*.05;
  const hit=G.some(g=>{const b=g.r;if(b.right<l||b.left>R||b.bottom<u||b.top>d)return false;
   if(!g.P){g.P=[];try{const L=g.el.getTotalLength(),n=Math.min(300,Math.max(2,Math.ceil(L*g.sc/2.5)));for(let i=0;i<=n;i++){const q=g.el.getPointAtLength(L*i/n);g.P.push(g.M.a*q.x+g.M.c*q.y+g.M.e,g.M.b*q.x+g.M.d*q.y+g.M.f)}}catch(e){}}
   for(let i=0;i<g.P.length;i+=2)if(g.P[i]>=l&&g.P[i]<=R&&g.P[i+1]>=u&&g.P[i+1]<=d)return true;return false});
  if(hit){t.classList.add("h52");t.parentNode.appendChild(t)}}};
try{const _du259h=demoU;demoU=function(p){const r=_du259h.apply(this,arguments);
 try{const box=document.querySelector(`.demo[data-p="${p}"]`),s=document.getElementById(p+"svg");
  if(s&&box.dataset.id!="gears180s")s.querySelectorAll("svg").forEach(v=>{if(!v.parentNode.closest("svg"))HALO259(v)})}catch(e){}return r}}catch(e){}

/* two short lines in place of one long label (same words) */
const two259=(t,a,b,dy)=>{if(!t)return;const x=t.getAttribute("x");t.textContent="";[a,b].forEach((s,i)=>{const n=document.createElementNS("http://www.w3.org/2000/svg","tspan");
 n.setAttribute("x",x);if(i)n.setAttribute("dy",dy||13);n.textContent=s;t.appendChild(n)})};
/* bottleneck: the floor note beside the chip box, on two lines */
FIX259.bottleneck=q=>q(/from Rc alone$/).forEach(t=>{const m=t.textContent.match(/^(.*?) (from Rc alone)$/);if(!m)return;set259(t,296,10,"end");two259(t,m[1],m[2])});
pin259("bottleneck","from Rc alone");
/* delay: "L/R" on two lines, left of the sender and clear of its dots */
FIX259.delay=q=>q(/^L\/R /).forEach(t=>{set259(t,46,Math.max(46,+t.getAttribute("y")-6),"end");two259(t,"L/R",t.textContent.slice(4))});
pin259("delay","L/R");
/* tool size: the spindle warning on two lines, clear of the tool */
FIX259["x:cam-feeds-1"]=q=>{q(/^spindle tops out/).forEach(t=>{const m=t.textContent.match(/^(.*?:) (.*)$/);if(!m)return;set259(t,130);two259(t,m[1],m[2],12);
  q(/^spin slowed/).forEach(u=>set259(u,null,+u.getAttribute("y")+8))})};
pin259("x:cam-feeds-1","spindle tops out","spin slowed");
/* bend radius: the three notes move to the empty top left once the bend grows into the right side */
FIX259["x:mfg-sheet-1"]=(q,v)=>{if(+v.Rt>=3)q(/^(outside stretched|inside squeezed|under the|over the)/).forEach(t=>set259(t,4,null,"start"))};
pin259("x:mfg-sheet-1","outside stretched","inside squeezed","under the","over the");
pin259("c1product","v·du","u·dv");

/* chip thinning: at wide cuts "ae/D" drops below the chip bars; braking: the stopping distance keeps its place */
FIX259["x:cam-feeds-4"]=(q,v)=>{if(+v.r>.4)q(/^ae\/D/).forEach(t=>set259(t,132,20+72*+v.r+30))};
pin259("x:cam-feeds-4","ae/D");
pin259("ph-brake","stops:");
