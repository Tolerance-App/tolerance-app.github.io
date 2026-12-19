/* ===== v216 (2026-12-06): nozzle lab tells the pressure story, shock diamonds off (docs/GEARS_PLAN.md → N1) =====
   Seth: "We should probably not show the shock in the exhaust after the nozzle … for the intro it's too much
   information. I'd rather show how the pressure changes through the nozzle, and then over- and under-expanded at the
   edge of the nozzle, where it starts to separate and where it starts to expand past."
   1. No shock diamonds or Mach disks by default: the jet is a smooth shape. The Lab (not the first run) has an
      Off/On pill to bring them back.
   2. The graph shows pressure along the nozzle (log scale) with the air pressure marked; Mach is one tap away.
   3. The lip is labelled: jet pinches in (over), balloons out (under), straight (matched), or leaves the wall inside
      the bell (below 0.4 × air pressure, Summerfield). Dashed lines show the jet's edge.
   The model and numbers are v177's, unchanged. */
try{FB.ver="b216"}catch(e){}

try{const s=document.createElement("style");s.id="css216";s.textContent=`
.nzpill216{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 2px 0;font-size:13px;font-weight:700;color:var(--tx)}
.nzpill216 div{display:flex;gap:6px}
.nzpill216 button{min-width:56px;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--mu);font-weight:700;font-size:13px;padding:4px 10px}
.nzpill216 button[aria-pressed=true]{border-color:var(--blue);color:var(--blue);background:color-mix(in srgb,var(--blue) 13%,var(--s1))}`;document.head.appendChild(s)}catch(e){}

/* ---------- 1. a smooth jet unless shock diamonds are switched on ---------- */
try{const _jet216=jet177;jet177=function(S,xi,r0){if(NZ177&&NZ177.shock)return _jet216(S,xi,r0);
  const grow=1+.04*xi,k=1-Math.exp(-1.6*xi);
  if(S.preg=="under")return r0*(1+Math.min(.75,.3*Math.log(S.q)+.18)*k)*grow;
  if(S.preg=="ideal")return r0*grow;
  const a=S.preg=="sep"?.3:Math.min(.36,.5*(1-S.q)+.08);return r0*(1-a*k)*grow}}catch(e){}
try{const _disk216=disk177;disk177=function(S,xi){return NZ177&&NZ177.shock?_disk216(S,xi):0}}catch(e){}

function nzPill216(label,key,opts){return `<div class="nzpill216" data-k="${key}"><span>${label}</span><div role="group" aria-label="${label}">${opts.map(([v,t])=>`<button type="button" aria-pressed="${(NZ177[key]||opts[0][0])==v}" onclick="nzPick216('${key}','${v}')">${t}</button>`).join("")}</div></div>`}
function nzPick216(key,v){if(!NZ177)return;NZ177[key]=v=="off"?false:v;
 NZ177.root.querySelectorAll(`.nzpill216[data-k="${key}"] button`).forEach(b=>b.setAttribute("aria-pressed",b.getAttribute("onclick").includes(`'${v}'`)));
 nzDraw177(true)}
try{const _html216=nzHTML177;nzHTML177=function(intro){let h=_html216.apply(this,arguments);
 h=h.replace('<div class="nzg177">',nzPill216("Graph","gm",[["p","Pressure"],["m","Mach"]])+'<div class="nzg177">');
 if(!intro)h=h.replace('<div class="nzr177"',nzPill216("Shock diamonds","shock",[["off","Off"],["on","On"]])+'<div class="nzr177"');
 return h}}catch(e){}
/* the pill for shocks stores false for off, so its pressed state starts on "Off" */

/* ---------- 2. pressure along the nozzle ---------- */
try{const _gr216=nzGraph177;nzGraph177=function(){const Z=NZ177,box=$("#nzg177");if(!box)return;
 const cap=box.parentElement.querySelector(".cap span");
 if(Z.gm=="m"){if(cap)cap.textContent="Mach number";return _gr216.apply(this,arguments)}
 if(cap)cap.textContent="Pressure (kPa, log scale)";
 const W=340,H=160,l=36,r=8,t=8,b=22,xmax=Math.max(...Z.all.map(S=>S.L)),xmin=XC177,lo=0,hi=4;
 const X=x=>l+(x-xmin)/(xmax-xmin)*(W-l-r),Y=p=>H-b-(Math.max(lo,Math.min(hi,Math.log10(p/1000)))-lo)/(hi-lo)*(H-t-b);
 let g=`<line x1="${X(0)}" y1="${t}" x2="${X(0)}" y2="${H-b}" stroke="var(--line)" stroke-dasharray="3 3"/><line x1="${l}" y1="${H-b}" x2="${W-r}" y2="${H-b}" stroke="var(--line)"/>`;
 ["1","10","100","1000","10000"].forEach((s,i)=>g+=`<text x="${l-5}" y="${Y(1000*Math.pow(10,i))+3.5}" text-anchor="end">${s}</text>`);
 const step=xmax*Z.rt>400?200:xmax*Z.rt>160?100:xmax*Z.rt>60?50:20;
 for(let mm=0;mm<=xmax*Z.rt;mm+=step)g+=`<text x="${X(mm/Z.rt)}" y="${H-b+13}" text-anchor="middle">${mm}</text>`;
 g+=`<text x="${X(0)+4}" y="${H-b-5}">throat</text><text x="${l+4}" y="${Y(PC177)-5}">chamber</text>`;
 const ya=Y(Z.pa);g+=`<line x1="${l}" y1="${ya}" x2="${W-r}" y2="${ya}" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="6 3"/><text x="${l+4}" y="${ya-4}" style="fill:var(--orange)">air outside</text>`;
 const path=(S,a,c)=>{let d="",d2="";for(let i=0;i<S.N;i++){const x=X(S.xs[i]).toFixed(1);
   if(S.iS>0&&i>S.iS){const y=Y(S.ps[S.iS]).toFixed(1);if(!d2)d2=`M${X(S.xs[S.iS]).toFixed(1)} ${y}`;d2+=`L${x} ${y}`}else d+=(d?"L":"M")+x+" "+Y(S.ps[i]).toFixed(1)}
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${a?2.6:1.4}" stroke-linejoin="round" opacity="${a?1:.3}"/>`+(d2?`<path d="${d2}" fill="none" stroke="${c}" stroke-width="${a?2:1.2}" stroke-dasharray="4 3" opacity="${a?.9:.25}"/>`:"")};
 Z.all.forEach((S,i)=>{if(i!=Z.sel)g+=path(S,0,"var(--mu)")});g+=path(Z.S,1,"var(--blue)");
 const S=Z.S;g+=`<circle cx="${X(S.xs[S.iE])}" cy="${Y(S.pE)}" r="3.5" fill="var(--blue)" stroke="none"/>`;
 box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Pressure along the nozzle for four shapes, with the outside air pressure">${g}</svg>`;
 const k=$("#nzgk177");if(k)k.textContent="from throat (mm)"}}catch(e){}

/* ---------- 3. the jet's edge and a plain label at the lip ---------- */
function nzLip216(S){return S.reg=="sep"?(S.q<.9?["--orange","Flow leaves the wall inside the bell"]:["--ok","Flow leaves at the step, as designed"]):
 S.reg=="over"?["--orange","Over-expanded: the air pinches the jet in"]:
 S.reg=="under"?["--blue","Under-expanded: the jet balloons out"]:["--ok","Matched: the jet leaves straight"]}
try{const _fr216=nzFront177;nzFront177=function(){const r=_fr216.apply(this,arguments);
 try{const Z=NZ177,cv=Z&&Z.root&&Z.root.querySelector("canvas.fr"),m=Z&&Z.map;if(!cv||!m||!Z.flow)return r;
  const c=cv.getContext("2d"),S=Z.S,[v,txt]=nzLip216(S),cs=getComputedStyle(document.documentElement),col=cs.getPropertyValue(v).trim()||"#3FBF7F";
  const xJ=S.xs[S.iE],rJ=S.rs[S.iE],X=x=>m.x0+x*m.s;
  c.strokeStyle=col;c.fillStyle=col;c.lineWidth=2;c.setLineDash([5,4]);
  [-1,1].forEach(sg=>{c.beginPath();for(let i=0;i<=30;i++){const xi=i/30*2.2,x=X(xJ+xi*2*rJ),y=m.cy+sg*jet177(S,xi,rJ)*m.s;i?c.lineTo(x,y):c.moveTo(x,y);if(x>m.w-4||y<6||y>m.h-24)break}c.stroke()});
  c.setLineDash([]);[-1,1].forEach(sg=>{c.beginPath();c.arc(X(xJ),m.cy+sg*rJ*m.s,3.2,0,Math.PI*2);c.fill()});
  c.font="700 12px Inter,system-ui,sans-serif";c.textAlign="right";c.textBaseline="alphabetic";
  c.lineWidth=3.5;c.strokeStyle=cs.getPropertyValue("--bg").trim()||"#0B0E13";c.strokeText(txt,m.w-8,m.h-8);c.fillText(txt,m.w-8,m.h-8)}catch(e){}return r}}catch(e){}
/* the first run starts the flow after the guess: draw the lip then */
try{const _ans216=inAns177;inAns177=function(){const r=_ans216.apply(this,arguments);try{nzFront177()}catch(e){}return r}}catch(e){}

try{TF48.unshift({b:"b216",k:"nz216",t:"Nozzle: pressure and the lip",c:"Lab → Rocket nozzle: no shock diamonds unless you switch them on, a pressure graph with the air pressure marked, and a label at the nozzle lip. Slide the altitude.",go:["lab",null]})}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Rocket nozzle: follow the pressure down the nozzle and see the jet pinch in or balloon out at the lip."]})}catch(e){}
