/* ===== v385 (2026-12-22): showpiece polish after the owner's iPhone pass over the ten 3D Lab showpieces =====
   The drawings are in d3/show-chaos.js, show-collide.js, show-drop.js and show-spin.js (edited in place). This layer holds
   the two things they share. No st fields, no Firestore paths, no lesson or question change.

   1. BALL385(S, c, r, colour, {zb}): a ball as ONE vector circle with a radial gradient and a thin dark rim, depth-sorted
      through K3's S.dot. The kit's lit S.sphere is 10 x 6 flat polygons, each one flat colour with its own highlight step:
      at a 9 px radius the facets are 3 px patches, which is the "pixelated" ball on the cycloid ramps. The kit rounds
      spheres and cylinders by their size on screen only in line style (kit.js RND, LINE_STYLE rule 14); the lit showpieces
      got exactly the n they asked for. A circle has no facets at any device pixel ratio.
      - radius on screen: the three world axes of length r project to screen lengths whose squares add up to 2 r² s², so
        r_px = sqrt(sum / 2). Exact without perspective, the local scale with it.
      - zb (orthographic scenes only): the ball is sorted as if it were zb nearer, along the view axis, so it stays in
        front of the track it rides on. The screen position does not change.
      - BALL385.defs(S) returns the <defs> for the gradients that scene used; put it in the svg string.
      Colours are material colours (K3 names or hex), resolved now, so dark and light draw the same metal.
   2. A control changed while Play runs starts the run again at t = 0 and keeps playing (the showpieces only; an app-wide
      rule is being written elsewhere and this one is harmless next to it: both only set the time slider to its start).
      The owner: "it kind of glitches out if you hit play then change some variables". Cause: PH.play (phys/kit.js) only
      moves the time slider; a new mass, distance or model mid-run swapped the whole simulation under a clock that kept
      going, so the picture jumped to the middle of a different run (x-drop also computes a new 30 000-step run then).
      View-only controls do not restart: DEMOS[id].view385 lists their keys (camera, speed, arrows on/off). */
(function(){
"use strict";
function hex(c){return c.map(x=>("0"+Math.max(0,Math.min(255,Math.round(x))).toString(16)).slice(-2)).join("")}
function BALL385(S,c,r,col,op){op=op||{};
 const C=K3.rgb(col||"steel"),q=S.P(c);let s2=0;const n=[0,0,0];
 for(let i=0;i<3;i++){const e=c.slice();e[i]+=r;const p=S.P(e);s2+=(p[0]-q[0])*(p[0]-q[0])+(p[1]-q[1])*(p[1]-q[1]);n[i]=(p[2]-q[2])/r}
 const rp=Math.max(op.min||1.2,Math.sqrt(s2/2)),id="g385_"+hex(C),mx=(a,b,t)=>[0,1,2].map(i=>a[i]+(b[i]-a[i])*t),W=[255,255,255],K=[8,10,14];
 const G=S._g385||(S._g385={});
 if(!G[id])G[id]=`<radialGradient id="${id}" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#${hex(mx(C,W,.86))}"/><stop offset=".16" stop-color="#${hex(mx(C,W,.42))}"/><stop offset=".52" stop-color="#${hex(C)}"/><stop offset="1" stop-color="#${hex(mx(C,K,.62))}"/></radialGradient>`;
 const p=op.zb?[c[0]+n[0]*op.zb,c[1]+n[1]*op.zb,c[2]+n[2]*op.zb]:c;
 /* S.dot writes fill:<this>;stroke:var(--s1);stroke-width:1.2: the rim is set here with !important so it wins */
 S.dot(p,+rp.toFixed(2),`var(--k3-none,url(#${id}));stroke:#${hex(mx(C,K,.7))} !important;stroke-width:${rp<4?.4:.6}px !important`,{top:false});
 return rp}
BALL385.defs=S=>{const G=S&&S._g385;return G?`<defs>${Object.keys(G).map(k=>G[k]).join("")}</defs>`:""};
window.BALL385=BALL385;

/* ---------- 2. a control change during Play: back to t = 0, still playing ---------- */
const SHOW385=["x-pi","x-brach","x-flip","x-wave","x-double","x-lorenz","x-gyro","x-galton","x-drop","x-roche"];
function rs385(el,k){try{if(typeof PLAY387=="object"&&PLAY387&&!window.PLAY387_OFF)return;   /* release b389: v387's app-wide rule owns this (it holds while a finger drags; rewinding on every input strobed) */
 const box=el&&el.closest&&el.closest(".demo[data-p]");if(!box||!k||k=="t")return;
 const id=String(box.dataset.id||"").replace(/@3d$/,"");if(!SHOW385.includes(id))return;
 const D=typeof DEMOS=="object"&&DEMOS[id];if(D&&D.view385&&D.view385.includes(k))return;
 const p=box.dataset.p,b=document.getElementById(p+"play"),i=document.getElementById(p+"t");
 if(!b||!i||!b.classList.contains("on"))return;   /* not playing: nothing to restart */
 i.value=i.min   /* before the control's own handler draws; PH's loop then carries on from here */
}catch(e){}}
try{document.addEventListener("input",e=>{const t=e.target;if(t&&t.dataset)rs385(t,t.dataset.k)},true);
 document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest(".pill[onclick^='demoPick']");if(!b)return;
  const m=/demoPick\(this,'[^']*','([^']*)'/.exec(b.getAttribute("onclick")||"");if(m)rs385(b,m[1])},true)}catch(e){}
})();
