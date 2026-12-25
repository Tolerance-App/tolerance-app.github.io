/* ===== v258 (2026-12-07): demo label hand fixes (docs/OVERLAP_PLAN.md step 4) ===== */
try{FB.ver="b258"}catch(e){}

/* ---------- 1. a finer search for FREE257: 3 px steps, so labels fit narrow gaps (truss triangles) ---------- */
try{OFF257.length=1;for(let dx=-27;dx<=27;dx+=3)for(let dy=-24;dy<=24;dy+=3)if(dx||dy)OFF257.push([dx,dy]);
 OFF257.sort((a,b)=>Math.hypot(a[0],a[1]*1.15)-Math.hypot(b[0],b[1]*1.15))}catch(e){}

/* ---------- 2. chip thinning (cam-feeds-4): each bar sits close under its own label, with space before the next;
   "ae/D" sits below the stock's edge instead of on it; the legend clears the stock. Same numbers and bar scale. ---------- */
try{const _c4=PIC121["x:cam-feeds-4"];PIC121["x:cam-feeds-4"]=function(v){const o=_c4.apply(this,arguments),r=+v.r,edge=20+72*r;
 o.g=o.g.replace(/<rect x="20" y="0" width="160"/,'<rect x="20" y="0" width="150"')
  .replace(/<text x="[\d.]+" y="[\d.-]+"([^>]*)>ae\/D /,`<text x="132" y="${(edge+14).toFixed(1)}"$1>ae/D `)
  .replace(/<rect x="190" y="36"/,'<rect x="182" y="27"').replace(/<rect x="190" y="62"/,'<rect x="182" y="64"')
  .replace(/<text x="190.0" y="30.0"/,'<text x="182" y="21"').replace(/<text x="190.0" y="56.0"/,'<text x="182" y="58"').replace(/<text x="190.0" y="92.0"/,'<text x="182" y="96"');
 return o}}catch(e){}
