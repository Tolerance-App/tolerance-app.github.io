/* ===== v177 (2026-12-06): rocket nozzle lab — the first-run hook, and a featured model in the Lab =====
   docs/REDESIGN_PLAN.md → O4. Seth: "Nozzle, but lets also introduce bell effects, with different shaped nozzles we
   can click through. The graph should darken all the nozzles we aren't using and make the one brighter … The other
   vars like throat and nozzle change similarly with all other nozzles simultaneously. Make the fluid particles
   extremely good. Make under and over expansion on it."
   Model (stated in the footnote on screen):
   - Quasi-1D isentropic flow of hot combustion gas: γ = 1.20, R = 8314/22 ≈ 378 J/(kg·K), Tc = 3300 K, pc = 7.0 MPa.
     Local Mach from the area ratio (r/rt)², subsonic before the throat, supersonic after.
   - Air pressure from the standard atmosphere (0–30 km).
   - Flow leaves the wall where its pressure falls below 0.4 × air pressure (Summerfield criterion, approximate).
     Thrust then counts the nozzle only up to that point.
   - Thrust F = C_F·pc·At with C_F = λ·(momentum term) + (pe − pa)·ε/pc. λ = (1 + cos θe)/2 from the exit lip angle:
     exact for the 15° cone (0.983); the bell lip angles (9°, 15°) are typical values, so their λ is approximate.
   - Bells are Rao's parabolic approximation. Dual bell: an 80 % bell to ε_b = 0.3 ε, then a steeper extension; at
     low altitude the flow leaves at the inflection on purpose (a smaller nozzle), at altitude it fills the extension.
   - The plume (cells, Mach disks) is drawn for the idea, not to scale.
   Intro mode (intro177(done), called from v176's first run): a guess, then the flow starts, then the shapes. */
try{FB.ver="b177"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["New in the Lab: a rocket nozzle. Tap through bell shapes, change the altitude and watch the exhaust go over- and under-expanded."]})}catch(e){}

try{const s=document.createElement("style");s.id="css177";s.textContent=`
.nz177{margin:0 0 6px}
.nzc177{position:relative;width:100%;height:220px;border-radius:14px;overflow:hidden;background:radial-gradient(120% 90% at 30% 50%,color-mix(in srgb,var(--s2) 70%,var(--bg)),var(--bg));border:1px solid var(--line)}
.nzc177 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.nzp177{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0 4px}
.nzp177 button{text-align:center;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--s1);color:var(--mu);font-weight:700;font-size:13px;line-height:1.1;padding:4px 2px}
.nzp177 button[aria-pressed=true]{border-color:var(--blue);color:var(--blue);background:color-mix(in srgb,var(--blue) 13%,var(--s1))}
.nzg177{margin-top:8px}
.nzg177 .cap{display:flex;justify-content:space-between;color:var(--mu);font-size:12px;font-weight:700;margin:0 2px 2px}
.nzg177 svg{width:100%;height:auto;display:block;overflow:visible}
.nzg177 svg text{font-family:var(--mono,ui-monospace,monospace);font-size:10px;fill:var(--mu);stroke:none}
.nzs177{margin-top:8px}
.nzs177 label{display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--tx);margin:10px 2px 2px}
.nzs177 label b{font-family:var(--mono,ui-monospace,monospace);color:var(--blue);font-weight:700}
.nzs177 input[type=range]{width:100%}
.nzr177{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:12px}
.nzr177 div{padding:8px 10px;border-radius:10px;background:var(--s1);border:1px solid var(--line)}
.nzr177 small{display:block;color:var(--mu);font-size:11.5px;font-weight:600}
.nzr177 b{font-family:var(--mono,ui-monospace,monospace);font-size:15px}
.nzr177 .wide{grid-column:1/-1}
.nzr177 .reg{font-family:inherit;font-size:14px}
.nzr177 .over{color:var(--orange)}.nzr177 .under{color:var(--blue)}.nzr177 .ideal{color:var(--ok,#3fbf7f)}
.nzn177{margin:12px 2px 0;color:var(--fa,var(--mu));font-size:11.5px;line-height:1.45}
.nzq177 h2{font-size:20px;line-height:1.3;margin:12px 0 10px}
.nzq177 .opts{display:flex;flex-direction:column;gap:8px}
.nzq177 .opts button{min-height:52px;padding:10px 14px;border-radius:12px;border:2px solid var(--line);background:var(--s1);text-align:left;font-weight:700;color:var(--tx)}
.nzq177 .opts button.ok{border-color:var(--ok,#3fbf7f);color:var(--ok,#3fbf7f)}
.nzq177 .opts button.no{border-color:var(--bad,#e5534b);color:var(--bad,#e5534b)}
.nzq177 .opts button:disabled:not(.ok):not(.no){opacity:.5}
.nza177{margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--s1);border:1px solid var(--line);font-size:15px;line-height:1.45}
.nzf177{display:block;margin:18px 0 8px}
.nzfeat177{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 14px;padding:12px 14px;border-radius:14px;border:1px solid color-mix(in srgb,var(--orange) 45%,var(--line));background:linear-gradient(120deg,color-mix(in srgb,var(--orange) 12%,var(--s1)),var(--s1));text-align:left;color:var(--tx)}
.nzfeat177 .grow{flex:1;min-width:0}.nzfeat177 small{display:block;color:var(--mu);font-size:13px;font-weight:600}
.nzfeat177 .pic{flex:none;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--orange) 18%,transparent);color:var(--orange)}
.nzfeat177 .pic .i{width:24px;height:24px}`;
document.head.appendChild(s)}catch(e){}

/* ---------------- physics ---------------- */
const G177=1.2,R177=8314.46/22,TC177=3300,PC177=7e6,SEP177=0.4,XC177=-3.2,RC177=2;
const AR177=M=>(1/M)*Math.pow((2/(G177+1))*(1+(G177-1)/2*M*M),(G177+1)/(2*(G177-1)));
function mach177(a,sup){if(a<=1.0000001)return 1;let lo=sup?1:1e-4,hi=sup?25:1;
 for(let k=0;k<60;k++){const m=(lo+hi)/2,f=AR177(m);if(sup?(f<a):(f>a))lo=m;else hi=m}return (lo+hi)/2}
const PR177=M=>Math.pow(1+(G177-1)/2*M*M,-G177/(G177-1));
const TR177=M=>1/(1+(G177-1)/2*M*M);
function cfm177(pr){const g=G177;return Math.sqrt(2*g*g/(g-1)*Math.pow(2/(g+1),(g+1)/(g-1))*(1-Math.pow(pr,(g-1)/g)))}
function isa177(h){if(h<=11000){const T=288.15-.0065*h;return 101325*Math.pow(T/288.15,5.2559)}
 if(h<=20000)return 22632*Math.exp(-(h-11000)/6341.6);const T=216.65+.001*(h-20000);return 5474.9*Math.pow(T/216.65,-34.163)}

/* nozzle shapes (lengths in throat radii; throat at x = 0) */
const NZT177=[{k:"cone",n:"Cone 15°",te:15,lam:(1+Math.cos(15*Math.PI/180))/2},{k:"b80",n:"Bell 80%",tn:30,te:9,f:.8,lam:.985},{k:"b60",n:"Bell 60%",tn:36,te:15,f:.6,lam:.98},{k:"dual",n:"Dual bell",te:9,lam:.985}];
const rad177=d=>d*Math.PI/180,LC177=e=>(Math.sqrt(e)-1)/Math.tan(rad177(15));
function bez177(x0,r0,a0,x2,r2,a2){const t0=Math.tan(rad177(a0)),t2=Math.tan(rad177(a2));let x1=(r2-t2*x2-r0+t0*x0)/(t0-t2);
 if(!(x1>x0&&x1<x2))x1=(x0+x2)/2;const r1=r0+t0*(x1-x0),pts=[];
 for(let i=0;i<=120;i++){const t=i/120,u=1-t;pts.push([u*u*x0+2*u*t*x1+t*t*x2,u*u*r0+2*u*t*r1+t*t*r2])}return pts}
function wall177(T,e){const Re=Math.sqrt(e);let pts=[],extra={};
 if(T.k=="cone"){const L=LC177(e);pts=[[0,1],[L,Re]]}
 else if(T.k=="dual"){const eb=e>12?Math.min(10,.6*e):Math.max(3,.6*e),Rb=Math.sqrt(eb),Lb=.8*LC177(eb);
  pts=bez177(0,1,30,Lb,Rb,9);const Lx=Math.max(1.2,.75*(LC177(e)-LC177(eb)));pts=pts.concat(bez177(Lb,Rb,16,Lb+Lx,Re,5).slice(1));extra={xb:Lb,eb}}
 else{const L=T.f*LC177(e);pts=bez177(0,1,T.tn,L,Re,T.te)}
 return {pts,L:pts[pts.length-1][0],...extra}}
function rAt177(pts,x){if(x<=0)return x<-2?RC177:1+(RC177-1)*(1-Math.cos(Math.PI*(-x)/2))/2;
 for(let i=1;i<pts.length;i++)if(pts[i][0]>=x){const a=pts[i-1],b=pts[i],t=(x-a[0])/((b[0]-a[0])||1);return a[1]+t*(b[1]-a[1])}return pts[pts.length-1][1]}

/* everything one nozzle needs, sampled on a uniform x grid */
function solve177(T,e,pa){const w=wall177(T,e),N=160,x0=XC177,dx=(w.L-x0)/(N-1),xs=[],rs=[],Ms=[],ps=[];
 for(let i=0;i<N;i++){const x=x0+i*dx,r=rAt177(w.pts,x),M=mach177(r*r,x>0);xs.push(x);rs.push(r);Ms.push(M);ps.push(PR177(M)*PC177)}
 let iS=-1;   // first grid point where the flow leaves the wall
 const pe=ps[N-1];
 if(pe<SEP177*pa){if(T.k=="dual"){const ib=Math.round((w.xb-x0)/dx);iS=ps[ib]>=SEP177*pa?ib:ps.findIndex((p,i)=>xs[i]>0&&p<SEP177*pa)}
  else iS=ps.findIndex((p,i)=>xs[i]>0&&p<SEP177*pa)}
 const iE=iS>0?iS:N-1,eE=rs[iE]*rs[iE],pE=ps[iE],ME=Ms[iE],lam=T.lam;
 const CF=lam*cfm177(pE/PC177)+(pE-pa)*eE/PC177,ve=ME*Math.sqrt(G177*R177*TC177*TR177(ME));
 const q=pE/pa,reg=iS>0?"sep":q<.9?"over":q>1.1?"under":"ideal",preg=q<.9?(iS>0?"sep":"over"):q>1.1?"under":"ideal";
 return {T,w,xs,rs,Ms,ps,dx,N,iS,iE,eE,pE,ME,CF,ve,q,reg,preg,lam,L:w.L}}

/* ---------------- state + screen ---------------- */
let NZ177=null;
function calc177(){const Z=NZ177;Z.pa=isa177(Z.alt*1000);Z.all=NZT177.map(T=>solve177(T,Z.eps,Z.pa));Z.S=Z.all[Z.sel];Z.geomKey=Math.random()}
function nzHTML177(intro){return `<div class="nz177"><div class="nzc177"><canvas class="bk"></canvas><canvas class="fr"></canvas></div>
 <div class="nzrest177" ${intro?"hidden":""}><div class="nzp177" role="group" aria-label="Nozzle shape">${NZT177.map((T,i)=>`<button aria-pressed="${i==NZ177.sel}" onclick="nzSel177(${i})">${T.n}</button>`).join("")}</div>
 <div class="nzg177"><div class="cap"><span>Mach number</span><span id="nzgk177"></span></div><div id="nzg177"></div></div>
 <div class="nzs177"><label>Expansion ratio ε (exit area ÷ throat area)<b id="nzv_eps">${NZ177.eps}</b></label><input type="range" min="5" max="80" step="1" value="${NZ177.eps}" aria-label="Expansion ratio" oninput="nzSet177('eps',+this.value)">
 <label>Throat radius<b id="nzv_rt">${NZ177.rt} mm</b></label><input type="range" min="5" max="50" step="1" value="${NZ177.rt}" aria-label="Throat radius in millimetres" oninput="nzSet177('rt',+this.value)">
 <label>Altitude<b id="nzv_alt">${NZ177.alt} km</b></label><input type="range" min="0" max="30" step="0.5" value="${NZ177.alt}" aria-label="Altitude in kilometres" oninput="nzSet177('alt',+this.value)"></div>
 <div class="nzr177" id="nzr177"></div>
 <p class="nzn177">Model: 1-D isentropic flow, γ = 1.20, chamber 3300 K and 7.0 MPa, standard atmosphere. Ideal gas, constant γ, no friction or heat loss (a kerosene/oxygen-like engine). Flow leaves the wall below 0.4 × air pressure (approximate). Bell angles and divergence factors are fixed typical values (cone 0.983, bells about 0.98–0.985). Plume not to scale.</p></div></div>`}
function nzSel177(i){NZ177.sel=i;NZ177.S=NZ177.all[i];document.querySelectorAll(".nzp177 button").forEach((b,k)=>b.setAttribute("aria-pressed",k==i));nzDraw177(true)}
function nzSet177(k,v){NZ177[k]=v;const e=$("#nzv_"+k);if(e)e.textContent=k=="eps"?v:k=="rt"?v+" mm":(+v).toFixed(1).replace(".0","")+" km";if(k!="rt")calc177();nzDraw177(k!="rt")}
const f177=(v,d)=>v.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
function nzRead177(){const Z=NZ177,S=Z.S,box=$("#nzr177");if(!box)return;const At=Math.PI*Math.pow(Z.rt/1000,2),F=S.CF*PC177*At;
 const lbl={sep:S.q<.9?["over","Over-expanded: the flow leaves the wall (dashed on the graph)"]:["ideal","The flow leaves the wall at the inflection, so the short base nozzle does the work (dashed on the graph)"],over:["over","Over-expanded: exit pressure below the air's"],ideal:["ideal","About ideal: exit pressure matches the air's"],under:["under","Under-expanded: exit pressure above the air's"]}[S.reg];
 box.innerHTML=`<div class="wide"><small>Exhaust</small><b class="reg ${lbl[0]}">${lbl[1]}</b></div>
 <div><small>${S.iS>0?"Mach where it leaves the wall":"Exit Mach"}</small><b>${f177(S.ME,2)}</b></div><div><small>${S.iS>0?"Jet speed":"Exit speed"}</small><b>${f177(Math.round(S.ve/10)*10,0)} m/s</b></div>
 <div><small>${S.iS>0?"Pressure where it leaves":"Exit pressure"}</small><b>${f177(S.pE/1000,1)} kPa</b></div><div><small>Air pressure</small><b>${f177(Z.pa/1000,1)} kPa</b></div>
 <div><small>Thrust</small><b>${F>=1e4?f177(F/1000,1):f177(F/1000,2)} kN</b></div><div><small>Nozzle length</small><b>${f177(S.L*Z.rt,0)} mm</b></div>`}

/* graph: Mach along the nozzle for all four shapes; the chosen one bright */
function nzGraph177(){const Z=NZ177,box=$("#nzg177");if(!box)return;const W=340,H=150,l=26,r=8,t=8,b=22;
 const xmax=Math.max(...Z.all.map(S=>S.L)),xmin=XC177,mmax=Math.ceil(Math.max(...Z.all.map(S=>S.Ms[S.N-1]))+.3);
 const X=x=>l+(x-xmin)/(xmax-xmin)*(W-l-r),Y=m=>H-b-m/mmax*(H-t-b);
 let g=`<line x1="${l}" y1="${Y(1)}" x2="${W-r}" y2="${Y(1)}" stroke="var(--line)" stroke-dasharray="3 3"/><line x1="${X(0)}" y1="${t}" x2="${X(0)}" y2="${H-b}" stroke="var(--line)" stroke-dasharray="3 3"/>`;
 for(let m=0;m<=mmax;m++)g+=`<text x="${l-6}" y="${Y(m)+3.5}" text-anchor="end">${m}</text>`;
 g+=`<line x1="${l}" y1="${H-b}" x2="${W-r}" y2="${H-b}" stroke="var(--line)"/>`;
 const step=xmax*Z.rt>400?200:xmax*Z.rt>160?100:xmax*Z.rt>60?50:20;
 for(let mm=0;mm<=xmax*Z.rt;mm+=step)g+=`<text x="${X(mm/Z.rt)}" y="${H-b+13}" text-anchor="middle">${mm}</text>`;
 g+=`<text x="${X(0)+4}" y="${t+9}">throat</text>`;
 const path=(S,a,c)=>{let d="",d2="";for(let i=0;i<S.N;i++){const p=`${X(S.xs[i]).toFixed(1)} ${Y(S.Ms[i]).toFixed(1)}`;
   if(S.iS>0&&i>S.iS){if(!d2)d2=`M${X(S.xs[S.iS]).toFixed(1)} ${Y(S.Ms[S.iS]).toFixed(1)}`;d2+=`L${X(S.xs[i]).toFixed(1)} ${Y(S.Ms[S.iS]).toFixed(1)}`}else d+=(d?"L":"M")+p}
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${a?2.6:1.4}" stroke-linejoin="round" opacity="${a?1:.3}"/>`+(d2?`<path d="${d2}" fill="none" stroke="${c}" stroke-width="${a?2:1.2}" stroke-dasharray="4 3" opacity="${a?.9:.25}"/>`:"")};
 Z.all.forEach((S,i)=>{if(i!=Z.sel)g+=path(S,0,"var(--mu)")});g+=path(Z.S,1,"var(--blue)");
 const S=Z.S,ex=X(S.xs[S.iE]),ey=Y(S.ME);g+=`<circle cx="${ex}" cy="${ey}" r="3.5" fill="var(--blue)" stroke="none"/>`;
 box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mach number along the nozzle for four shapes">${g}</svg>`;
 const k=$("#nzgk177");if(k)k.textContent="distance from throat (mm)"}

/* ---------------- canvas: walls (front) + particles (back) ---------------- */
function nzCol177(){const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim();return {bg:v("--bg")||"#0B0E13",mu:v("--mu")||"#8A94A3",blue:v("--blue")||"#3B8BFF",line:v("--line")||"#2A3344"}}
function nzMap177(cv){const Z=NZ177,w=cv.clientWidth,h=cv.clientHeight;const xmax=Math.max(...Z.all.map(S=>S.L)),rmax=Math.max(RC177,Math.sqrt(Z.eps));
 const s=Math.min(w*.66/(xmax-XC177+.4),h*.43/rmax);return {w,h,s,x0:8+(-XC177)*s,cy:h/2,xEnd:(w-8-(8+(-XC177)*s))/s}}
function nzSize177(cv){const d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return false;
 if(cv.width!=Math.round(w*d)||cv.height!=Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}const c=cv.getContext("2d");c.setTransform(d,0,0,d,0,0);return c}
function nzFront177(){const Z=NZ177,root=Z.root;if(!root)return;const cv=root.querySelector("canvas.fr"),c=nzSize177(cv);if(!c)return;const m=nzMap177(cv),C=nzCol177();Z.map=m;
 c.clearRect(0,0,m.w,m.h);const X=x=>m.x0+x*m.s,Y=r=>m.cy-r*m.s;
 const outline=(S,top)=>{c.beginPath();for(let i=0;i<S.N;i++){const x=X(S.xs[i]),y=top?Y(S.rs[i]):m.cy+S.rs[i]*m.s;i?c.lineTo(x,y):c.moveTo(x,y)}};
 Z.all.forEach((S,i)=>{if(i==Z.sel)return;c.globalAlpha=.32;c.strokeStyle=C.mu;c.lineWidth=1.2;[1,0].forEach(tp=>{outline(S,tp);c.stroke()})});c.globalAlpha=1;
 const S=Z.S,th=Math.max(3,.28*m.s);
 [1,0].forEach(tp=>{c.beginPath();for(let i=0;i<S.N;i++){const x=X(S.xs[i]),y=tp?Y(S.rs[i]):m.cy+S.rs[i]*m.s;i?c.lineTo(x,y):c.moveTo(x,y)}
  for(let i=S.N-1;i>=0;i--){const x=X(S.xs[i]),y=tp?Y(S.rs[i])-th:m.cy+S.rs[i]*m.s+th;c.lineTo(x,y)}c.closePath();
  const gr=c.createLinearGradient(0,tp?Y(Math.sqrt(Z.eps))-th:m.cy,0,tp?m.cy:m.cy+Math.sqrt(Z.eps)*m.s+th);
  gr.addColorStop(0,tp?"#5a2c12":"#d98a4a");gr.addColorStop(1,tp?"#d98a4a":"#5a2c12");c.fillStyle=gr;c.fill();c.strokeStyle="rgba(255,190,140,.55)";c.lineWidth=1;c.stroke()});

 if(S.T.k=="dual"&&S.w.xb){const xb=X(S.w.xb);c.strokeStyle=C.mu;c.globalAlpha=.6;c.setLineDash([2,3]);c.beginPath();c.moveTo(xb,Y(Math.sqrt(S.w.eb))-th-6);c.lineTo(xb,Y(Math.sqrt(S.w.eb))-th-1);c.stroke();c.setLineDash([]);c.globalAlpha=1}}

/* particles */
const PAL177=[[255,246,218],[255,214,120],[255,170,64],[255,122,31],[222,72,22],[150,36,12]];
function heat177(tau){const k=Math.max(0,Math.min(PAL177.length-1.001,(1-tau)*1.6*(PAL177.length-1)));const i=Math.floor(k),f=k-i,a=PAL177[i],b=PAL177[i+1];return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}
function jet177(S,xi,r0){/* plume radius at xi diameters past the jet start; cells drawn for the idea, not to scale */
 const cell=1.15,tri=1-Math.abs(((xi/cell)%1)*2-1),grow=1+.07*xi;
 if(S.preg=="under"){const a=Math.min(.55,.22*Math.log(S.q)+.08);return r0*(1+a*tri)*grow}
 if(S.preg=="ideal")return r0*(1+.03*tri)*grow;
 const a=Math.min(.42,S.preg=="sep"?.32:.5*(1-S.q)+.05);return r0*(1-a*tri)*grow}
function disk177(S,xi){/* brightness boost at shock positions */const cell=1.15,u=xi/cell;
 const d=S.preg=="under"?Math.abs(u-Math.round(u)):Math.abs(u-(Math.floor(u)+.5));
 const str=S.preg=="ideal"?.12:S.preg=="under"?Math.min(.55,.25*Math.log(S.q)+.2):S.preg=="sep"?.5:Math.min(.6,(1-S.q)*.8+.12);
 return str*Math.exp(-d*d/0.004)*Math.max(0,1-xi/7)}
function nzSpawn177(p,first){const Z=NZ177;p.x=first?XC177+Math.random()*(Z.map?Z.map.xEnd-XC177:20):XC177+Math.random()*.4;p.f=(Math.random()*2-1)*.96;p.px=null;p.j=Math.random()}
function nzBack177(dt){const Z=NZ177,root=Z.root;const cv=root.querySelector("canvas.bk"),c=nzSize177(cv);if(!c||!Z.map)return;const m=Z.map,S=Z.S;
 const C=nzCol177();c.globalCompositeOperation="source-over";c.globalAlpha=Z.flow?.30:1;c.fillStyle=C.bg;c.fillRect(0,0,m.w,m.h);c.globalAlpha=1;
 if(!Z.flow)return;
 c.globalCompositeOperation="lighter";
 const iE=S.iE,xJ=S.xs[iE],rJ=S.rs[iE],ve=S.ve,uE=S.ME*Math.sqrt(TR177(S.ME));const buckets=new Map();
 const xMax=m.xEnd;for(const p of Z.P){
  let u,tau,R,al=1;
  if(p.x<xJ){const i=Math.max(0,Math.min(S.N-1,Math.round((p.x-XC177)/S.dx)));u=S.Ms[i]*Math.sqrt(TR177(S.Ms[i]));tau=TR177(S.Ms[i])*.93;R=S.rs[i];if(p.x<-.4)al=.45}
  else{const xi=(p.x-xJ)/(2*rJ);R=jet177(S,xi,rJ);u=uE*(1-.05*xi);tau=TR177(S.ME)+disk177(S,xi);al=Math.max(0,1-xi/(S.preg=="under"?6:5))}
  al*=1-.45*p.f*p.f;const spd=(60+120*u)/m.s;const ox=p.x;p.x+=spd*dt*(.85+.3*p.j);
  if(p.x>xMax||al<=0){nzSpawn177(p);continue}
  const X=m.x0+p.x*m.s,Yp=m.cy+p.f*R*m.s;
  if(p.px!=null&&Math.abs(X-p.px)<60){const col=heat177(Math.min(1,tau));const q=Math.round(col[0]/24)+"|"+Math.round(col[1]/24)+"|"+Math.round(col[2]/24)+"|"+Math.round(al*4);
   let B=buckets.get(q);if(!B){B={c:`rgba(${col[0]|0},${col[1]|0},${col[2]|0},${(.18+.62*al).toFixed(2)})`,s:[]};buckets.set(q,B)}B.s.push(p.px,p.py,X,Yp)}
  p.px=X;p.py=Yp}
 c.lineCap="round";c.lineWidth=1.6;
 buckets.forEach(B=>{c.strokeStyle=B.c;c.beginPath();for(let i=0;i<B.s.length;i+=4){c.moveTo(B.s[i],B.s[i+1]);c.lineTo(B.s[i+2],B.s[i+3])}c.stroke()});
 /* Mach disks / shock diamonds as soft glows on top */
 if(S.preg!="ideal"){const cell=1.15;for(let k=0;k<6;k++){const xi=S.preg=="under"?k+1:(k+.5);const xx=xJ+xi*cell*2*rJ;if(xx>xMax)break;
  const R=jet177(S,xi*cell,rJ),X=m.x0+xx*m.s,str=disk177(S,xi*cell);if(str<.03)continue;
  const g=c.createRadialGradient(X,m.cy,0,X,m.cy,Math.max(4,R*m.s*.9));g.addColorStop(0,`rgba(255,240,200,${(str*.55).toFixed(2)})`);g.addColorStop(1,"rgba(255,140,40,0)");
  c.fillStyle=g;c.beginPath();c.ellipse(X,m.cy,Math.max(3,R*m.s*.28),Math.max(4,R*m.s*.85),0,0,Math.PI*2);c.fill()}}
 c.globalCompositeOperation="source-over"}
function nzLoop177(ts){const Z=NZ177;if(!Z||!Z.root||!document.body.contains(Z.root)){if(Z)Z.raf=0;return}
 if(document.hidden){Z.raf=requestAnimationFrame(nzLoop177);Z.t=0;return}
 const dt=Z.t?Math.min(.05,(ts-Z.t)/1000):1/60;Z.t=ts;
 Z.ft=(Z.ft||16)*.95+dt*1000*.05;if(Z.ft>26&&Z.P.length>380&&!Z.cut){Z.cut=1;Z.P.length=380}
 try{nzBack177(reduced()?dt*.5:dt)}catch(e){}
 Z.raf=requestAnimationFrame(nzLoop177)}
function nzDraw177(geom){if(!NZ177||!NZ177.root)return;if(geom)nzFront177();nzGraph177();nzRead177()}
function nzMount177(el,o){o=o||{};const keep=NZ177&&NZ177.raf;if(keep)cancelAnimationFrame(NZ177.raf);
 NZ177={sel:o.sel!=null?o.sel:1,eps:o.eps||25,rt:o.rt||20,alt:o.alt!=null?o.alt:0,flow:o.flow!==false,P:[],t:0};calc177();
 el.innerHTML=nzHTML177(o.intro);NZ177.root=el.querySelector(".nz177");
 nzFront177();for(let i=0;i<650;i++){const p={};nzSpawn177(p,true);NZ177.P.push(p)}nzDraw177(false);
 NZ177.ro=new ResizeObserver(()=>{try{nzFront177()}catch(e){}});NZ177.ro.observe(NZ177.root.querySelector(".nzc177"));
 NZ177.raf=requestAnimationFrame(nzLoop177)}

/* ---------------- intro mode (first run) ---------------- */
let IN177=null;
function intro177(done){IN177={done,ans:null};view="onboard";
 bare(`<div class="screen onb ob173 nzq177">${typeof dots173=="function"?dots173(3,3,"Step"):""}<p class="kick">One question before you start</p><div id="nzi177"></div>
 <h2>This is a rocket nozzle. Past the narrow throat it gets wider. What does the hot gas do there?</h2>
 <div class="opts">${[["Slows down, like a river that widens",0],["Speeds up",1],["Keeps the same speed",0]].map((o,i)=>`<button onclick="inAns177(${i},${o[1]})">${o[0]}</button>`).join("")}</div><div id="nza177"></div></div>
 <div class="footfix"><div><button class="btn" id="go" style="display:none" onclick="inDone177()">Continue</button></div></div>`);
 nzMount177($("#nzi177"),{intro:1,flow:false,sel:1,eps:9,alt:0});try{fwd173()}catch(e){}}
function inAns177(i,ok){if(!IN177||IN177.ans!=null)return;IN177.ans=i;const S=NZ177.S;
 document.querySelectorAll(".nzq177 .opts button").forEach((b,k)=>{b.disabled=true;if(k==1)b.classList.add("ok");else if(k==i)b.classList.add("no")});
 if(!ok)try{buzz&&buzz()}catch(e){}
 NZ177.flow=true;
 $("#nza177").innerHTML=`<div class="nza177"><b>${ok?"Right.":"It speeds up."}</b> Below Mach 1 a wider passage slows gas down, like a river. At the throat (with enough chamber pressure) the gas reaches Mach 1, and past it that flips: the widening lets the gas expand, its pressure and temperature fall, and that energy goes into speed. Here it leaves at Mach ${f177(S.ME,1)}, about ${f177(Math.round(S.ve/10)*10,0)} m/s.</div>
 <p class="kick nzf177">Now try the shapes and the altitude</p>`;
 const r=NZ177.root.querySelector(".nzrest177");if(r){$("#nza177").appendChild(r);r.hidden=false;nzDraw177(true)}
 const g=$("#go");if(g)g.style.display="";
 setTimeout(()=>{try{$("#nza177").scrollIntoView({block:"nearest",behavior:reduced()?"auto":"smooth"})}catch(e){}},60)}
function inDone177(){const d=IN177&&IN177.done;IN177=null;d?d():home()}

/* ---------------- the Lab: a featured card + its own screen ---------------- */
function nzOpen177(){view="labdemo";shell(topbar(curSub())+`<div class="pad"><button class="back" onclick="lab()">${IC.back}Back to the lab</button><p class="kick blue dk">${IC.flask}Interactive · Rocket nozzle</p><div id="nzl177"></div></div>`);
 nzMount177($("#nzl177"),{});window.scrollTo(0,0)}
try{const _lab177=lab;lab=function(){const r=_lab177.apply(this,arguments);
 try{const p=$(".pad .labbar");if(p&&!$(".nzfeat177"))p.insertAdjacentHTML("afterend",`<button class="nzfeat177" onclick="nzOpen177()"><span class="pic">${IC.flask}</span><span class="grow"><b>Rocket nozzle</b><small>Bell shapes, altitude, over- and under-expansion</small></span>${IC.chevR}</button>`)}catch(e){}return r}}catch(e){}
