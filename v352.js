/* ===== v352 (2026-12-15): lab sweep round 2: leftover labs fixed, last six 3D line pictures, UI spacing pass =====
   Seth, 2026-12-15: "Can you work through and fix the other bad labs? The ones that are left over. Double check your fixes worked
   how you expected… send screen shots of every menu little section everything you can to sonnets to have them find issues with
   spacing or stuff", and "Can you get those last few labs good enough to ship?" Plan and status: docs/LAB_SWEEP_2.md.
   1. Line pictures: the last candidates are public (LINE330): rocket and mohr32 (new, d3/demos-aero-mfg.js), st-inertia,
      ph-doppler, ph-gravity, ph-orbit (redrawn; they were held back in b349). ph-pipe stays 2D on purpose.
   2. Labs fixed in their modules (d3/*.js, phys/*.js): ph-buoy sunk cube, ph-spring, ph-skater, st-ladder, st-wedge,
      st-resultant, mo-composite, pinshear, torque label, "mass cancels" notes.
   3. 5.pa / 5.pb: patch sections for layered and x: labs (each fix has its own comment).
   4. 5.ui: spacing, contrast and wrapping fixes found by the UI tour (tools/uitour.py screenshots every screen and sheet).
   tools/labtour.py now compares colours too and skips hidden sliders (round 1 flagged colour-only changes and hidden sliders).
   No st fields, no storage. */
try{LINE330.push("rocket","mohr32","st-inertia","ph-doppler","ph-gravity","ph-orbit")}catch(e){}
try{FB.ver="b352"}catch(e){}

/* ====================== 5.pa layered labs (CS, design talk, calculus, controls) ====================== */
/* b352 group pa: lab fixes for labs defined in index.html / v*.js layers (patch layer, loads after v351.js).
   Every statement is its own try so one failure cannot break the app. */

/* fixPa352(id, fn): wrap run of the 2D entry and of the 3D (K3) entry of a demo (same idea as fixLb351, but with its own
   flag pa352, so a lab that v351 already patched can be patched again on top). fn(result, values) edits the result. */
var fixPa352=function(id,fn){const wrap=D=>{try{if(!D||D.run.pa352)return;const _r=D.run,f=function(v){const r=_r.apply(this,arguments);try{fn(r,v||{})}catch(e){}return r};
  for(const k in _r)f[k]=_r[k];f.pa352=1;D.run=f}catch(e){}};
 /* v351 patches must be on first, so ours sit on top of them */
 const go=()=>{try{(fixLb351.L||[]).forEach(g=>g())}catch(e){}wrap(DEMOS[id]);try{wrap(K3.NEW[id])}catch(e){}};go();(fixPa352.L=fixPa352.L||[]).push(go)};
try{const _du352a=demoU;demoU=function(){try{(fixPa352.L||[]).forEach(g=>g())}catch(e){}return _du352a.apply(this,arguments)}}catch(e){}
try{const _ap352a=apply330;apply330=function(){try{(fixPa352.L||[]).forEach(g=>g())}catch(e){}return _ap352a.apply(this,arguments)}}catch(e){}

/* ochain: the four boxes were only labels; none of the four sliders changed the picture. Above each box now sits its own mini
   drawing: sensor level against a 0-100 mV frame, amplified level against the 5 V ADC frame (orange cap when it clips),
   one cell per ADC bit, and one bar per stored sample (more bars = faster rate, taller bars = more bytes per sample). */
try{fixPa352("ochain",(r,v)=>{if(!r||!r.svg)return;
 const mv=+v.mv,g=+v.g,N=Math.round(+v.N),fs=+v.fs,V=mv*g/1000,H=34,y0=50,cx=i=>8.4+73.2*i+31.2,f1=x=>(+x).toFixed(1);
 let s='<g data-pa352="1" stroke="none">';
 const fr=(i,w)=>`<rect x="${f1(cx(i)-w/2)}" y="${y0-H}" width="${w}" height="${H}" rx="1.5" fill="none" stroke="var(--line)" stroke-width="1"/>`;
 s+=fr(0,18)+fr(1,18);
 const hs=Math.max(1.5,Math.min(H,mv/100*H));
 s+=`<rect x="${f1(cx(0)-9)}" y="${f1(y0-hs)}" width="18" height="${f1(hs)}" rx="1.5" fill="var(--blue)" fill-opacity=".6"/>`;
 const clip=V>5,hv=Math.max(1.5,Math.min(H,V/5*H));
 s+=`<rect x="${f1(cx(1)-9)}" y="${f1(y0-hv)}" width="18" height="${f1(hv)}" rx="1.5" fill="${clip?"var(--orange)":"var(--blue)"}" fill-opacity=".6"/>`;
 if(clip)s+=`<rect x="${f1(cx(1)-9)}" y="${y0-H-3}" width="18" height="2.5" fill="var(--orange)"/>`;
 const cw=Math.max(1.2,(58-(N-1)*1)/N);
 for(let i=0;i<N;i++){const h=4+24*i/Math.max(1,N-1);s+=`<rect x="${f1(cx(2)-29+i*(cw+1))}" y="${f1(y0-h)}" width="${f1(cw)}" height="${f1(h)}" fill="var(--blue)" fill-opacity=".6"/>`}
 const ns=Math.max(3,Math.min(16,Math.round(4+12*Math.log10(Math.max(fs,100)/100)/3))),bps=Math.ceil(N/8),bw=2,gp=3.6;
 for(let i=0;i<ns;i++)s+=`<rect x="${f1(cx(3)-ns*gp/2+i*gp+.8)}" y="${f1(y0-4*bps)}" width="${bw}" height="${4*bps}" fill="var(--blue)" fill-opacity=".7"/>`;
 s+='</g>';
 r.svg=r.svg.replace(/<\/g><\/svg>\s*$/,s+"</g></svg>")})}catch(e){}

/* heapbst: "Keep the k largest" only changed a number. Two bars under the chart now: log2 n (cost of one heap insert) and
   log2 k (cost per item when only the top k are kept); the k bar is shorter the smaller k is. */
try{fixPa352("heapbst",(r,v)=>{if(!r||!r.svg||r.svg.indexOf('viewBox="0 0 300 200"')<0)return;
 const n=Math.max(2,+v.n),k=Math.max(1,+v.k),W=190,m=Math.log2(1000),f1=x=>(+x).toFixed(1),a=Math.log2(n),b=Math.log2(k);
 const T=(x,y,t,an)=>`<text x="${x}" y="${y}" text-anchor="${an}" style="fill:var(--mu);font-size:12px;stroke:none">${t}</text>`;
 const s='<g data-pa352="1">'+T(6,199,"log₂ n","start")+`<rect x="44" y="191" width="${f1(W*a/m)}" height="8" rx="2" fill="var(--ok)" fill-opacity=".7"/>`+T(f1(48+W*a/m),199,a.toFixed(2),"start")+
  T(6,216,"log₂ k","start")+`<rect x="44" y="208" width="${f1(Math.max(1,W*b/m))}" height="8" rx="2" fill="var(--ok)" fill-opacity=".4"/>`+T(f1(48+W*b/m),216,b.toFixed(2),"start")+'</g>';
 r.svg=r.svg.replace('viewBox="0 0 300 200"','viewBox="0 0 300 226"').replace(/<\/svg>\s*$/,s+"</svg>")})}catch(e){}

/* retry: the sequence picture never changed; both sliders only changed the caption numbers. A bar for double charges per day
   (log scale, 1 to 5000) now sits under the caption: it grows with requests and with the loss rate; with keys it stays at 0. */
try{fixPa352("retry",(r,v)=>{if(!r||!r.svg||r.svg.indexOf('viewBox="0 0 320 256"')<0)return;
 const dup=+v.N*(+v.p)/100,W=230,w=dup>0?W*Math.log10(1+dup)/Math.log10(5001):0,f1=x=>(+x).toFixed(1);
 const T=(x,y,t,an,c)=>`<text x="${x}" y="${y}" text-anchor="${an}" style="fill:${c};font-size:10.5px;stroke:none">${t}</text>`;
 const s='<g data-pa352="1">'+T(37,264,"no key","end","var(--bad)")+`<rect x="40" y="256" width="${W}" height="9" rx="2" fill="var(--line)" fill-opacity=".5"/>`+
  (w>0?`<rect x="40" y="256" width="${f1(Math.max(2,w))}" height="9" rx="2" fill="var(--bad)" fill-opacity=".75"/>`:"")+
  T(37,277,"keys","end","var(--ok)")+`<rect x="40" y="269" width="${W}" height="9" rx="2" fill="var(--line)" fill-opacity=".5"/>`+
  T(160,292,"double charges per day, log scale","middle","var(--mu)")+'</g>';
 r.svg=r.svg.replace('viewBox="0 0 320 256"','viewBox="0 0 320 298"').replace(/<\/svg>\s*$/,s+"</svg>")})}catch(e){}

/* msd: the header was three caption lines, the last one crowding the "k = ..." and "m = ..." labels under it. The third line
   ("still frame ...") is shortened and moved to the bottom row beside the damper label. */
try{fixPa352("msd",(r,v)=>{if(!r||!r.svg)return;
 const re=/<text x="150(?:\.0)?" y="38(?:\.0)?"[^>]*>still frame[^<]*<\/text>/g;if(!r.svg.match(re))return;
 r.svg=r.svg.replace(re,"").replace("</svg>",'<text x="156" y="146" text-anchor="start" style="fill:var(--mu);font-size:9.5px;font-weight:500;stroke:none">dashed: rest position</text></svg>')})}catch(e){}

/* c1product: the "v·du" label was wider than the thin orange strip and was cut off by its edges. When the strip is narrower
   than the label, the label moves to the right of the strip. */
try{fixPa352("c1product",(r,v)=>{if(!r||!r.svg)return;
 const m=r.svg.match(/<path d="M([\d.]+) [\d.]+L([\d.]+) [\d.]+L[^"]*" stroke="var\(--orange\)"/);if(!m)return;
 const l=+m[1],rt=+m[2];if(rt-l>=30)return;
 r.svg=r.svg.replace(/<text x="[\d.]+" y="([\d.]+)" text-anchor="middle" class="m">v·du<\/text>/,(a,y)=>`<text x="${(rt+4).toFixed(1)}" y="${y}" text-anchor="start" class="m">v·du</text>`)})}catch(e){}

/* c2cycloid: the left axis tick printed floating-point noise (8.88e-16) for 0. */
try{fixPa352("c2cycloid",(r,v)=>{if(r&&r.svg)r.svg=r.svg.replace(/>-?\d(?:\.\d+)?e-1\d</g,">0<")})}catch(e){}

/* diode: the vertical axis rescaled as soon as the voltage went negative (the marker sat on -1e-11 mA), so the curve jumped.
   The plotted current is now clamped at 0 so the axis never changes; the leakage readout shows 10 fA instead of -1.00e-11 mA. */
try{const D=DEMOS.diode;if(D&&D.spec&&D.spec.y&&D.spec.y[0]&&D.spec.y[0][1].indexOf("max(0,")<0)D.spec.y[0][1]="max(0,"+D.spec.y[0][1]+")"}catch(e){}
try{fixPa352("diode",(r,v)=>{if(!r||!r.out)return;const I=1e-11*(Math.exp(+v.V/0.02585)-1);
 if(Math.abs(I)>=1e-3){return}
 const a=Math.abs(I)*1e-3,u=[[1e-6,"µA",1e6],[1e-9,"nA",1e9],[1e-12,"pA",1e12],[0,"fA",1e15]].find(x=>a>=x[0]);
 const t=a===0?"0 mA":(I<0?"-":"")+(+(a*u[2]).toPrecision(3))+" "+u[1];r.out.r0=t})}catch(e){}

/* c2alt: the caption above the picture ran to the edge of the box at some settings; it is centred and a little smaller. */
try{fixPa352("c2alt",(r,v)=>{if(r&&r.svg)r.svg=r.svg.replace(/<text x="30(?:\.0)?" y="12(?:\.0)?"([^>]*?)font-size="9\.5"([^>]*>after )/,'<text x="150" y="12"$1font-size="8.8"$2').replace(/(<text x="150" y="12"[^>]*?)text-anchor="start"/,'$1text-anchor="middle"')})}catch(e){}

/* ctRouth: the "K = 30 crossing" label started on top of the "jω" axis label; moved 10 units right. */
try{fixPa352("ctRouth",(r,v)=>{if(r&&r.svg)r.svg=r.svg.replace(/<text x="([\d.]+)"([^>]*>K = 30 crossing<)/,(a,x,t)=>'<text x="'+(+x+10)+'"'+t)})}catch(e){}

/* campbell: when the forward mode line rose close to the 1x line, the "forward" label sat on the "1×" label; it moves 48 units left. */
try{fixPa352("campbell",(r,v)=>{if(!r||!r.svg)return;
 const g=t=>{const m=r.svg.match(new RegExp('<text x="[\\d.]+" y="([\\d.]+)"[^>]*>'+t+'<\\/text>'));return m?+m[1]:null},y1=g("1×"),yf=g("forward");
 if(y1==null||yf==null||Math.abs(yf-y1)>=34)return;
 r.svg=r.svg.replace(/<text x="([\d.]+)"( y="[\d.]+"[^>]*>forward<\/text>)/,(a,x,t)=>'<text x="'+(+x-48).toFixed(1)+'"'+t)})}catch(e){}

/* ====================== 5.pb x: labs, chart lock band, log ticks ====================== */
/* ===== b352 group pb: model-set labs (x:...) round 2. Patch layer: pasted into v352.js by the lead (loads after v351.js). =====
   Uses from v351.js: xbReg351 / xbFix351 (spec hooks), PIC121 (picture overrides, looked up at call time). */

/* ---- C. generic chart fixes for every x: lab, applied after each demoU (DOM, so no other layer's string match breaks):
   1. the lock icon (top-right of a chart) sat on the end of a caption/legend/label: the plot gets an 18-unit band of its own,
      under the picture and above the title row, and the lock is centred in it;
   2. log-axis ticks "10^3" become 10 with a small raised 3 (narrower, no longer touching the chart title or legend);
      the single-series title is squeezed to the plot width if it is very long;
   3. fixed label rewrites for readouts that wrapped (LBL352pb). ---- */
var F352pb={},LBL352pb={"x:logic-timing":[["Minimum period","Min. period"]]};
function post352pb(p){try{const box=document.querySelector('.demo[data-p="'+p+'"]'),id=box&&box.dataset.id;if(!box||!id||id.indexOf("x:")!=0)return;
 (LBL352pb[id]||[]).forEach(([a,b])=>{box.querySelectorAll(".ro small").forEach(e=>{if(e.textContent==a)e.textContent=b})});
 const s=document.getElementById(p+"svg"),svg=s&&s.querySelector("svg"),mk=svg&&svg.querySelector("rect[data-lk318]");if(!svg||!mk||svg.dataset.hd352)return;
 svg.dataset.hd352="1";const B=18,vb=(svg.getAttribute("viewBox")||"").trim().split(/\s+/).map(Number),par=mk.parentNode;if(vb.length!=4||vb.some(isNaN))return;
 if(par===svg){svg.setAttribute("viewBox",vb[0]+" "+(vb[1]-B)+" "+vb[2]+" "+(vb[3]+B));mk.setAttribute("y",String(vb[1]-B+4))}
 else{const m=/translate\(0 ([\d.]+)\)/.exec(par.getAttribute("transform")||"");if(!m)return;par.setAttribute("transform","translate(0 "+(+m[1]+B)+")");svg.setAttribute("viewBox",vb[0]+" "+vb[1]+" "+vb[2]+" "+(vb[3]+B));mk.setAttribute("y",String(4-B))}
 svg.querySelectorAll("text.m").forEach(t=>{const q=/^10\^(-?\d+)$/.exec(t.textContent);if(q)t.innerHTML='10<tspan dy="-3" font-size="7">'+q[1].replace("-","−")+"</tspan>"});
 svg.querySelectorAll('text.m[x="44"][y="11"]').forEach(t=>{try{if(t.getComputedTextLength()>240){t.setAttribute("textLength","240");t.setAttribute("lengthAdjust","spacingAndGlyphs")}}catch(e){}});
 if(id=="x:mat-basics-2"){const bar=svg.querySelector("g.m119");if(bar&&bar.parentNode){const w=document.createElementNS("http://www.w3.org/2000/svg","g");w.setAttribute("transform","translate(150 0) scale(.7 1) translate(-150 0)");bar.parentNode.insertBefore(w,bar);w.appendChild(bar)}
  svg.querySelectorAll("text").forEach(t=>{if(t.textContent=="stretch exaggerated")t.setAttribute("font-size","9.5")})}  /* room for the stretch: bar drawn at 70 % width at rest */
 lk352pb(box,mk);try{requestAnimationFrame(()=>{lk352pb(box,mk);requestAnimationFrame(()=>lk352pb(box,mk))})}catch(e){}  /* first render: the box is not at its final width yet, so place the lock again once after layout settles */
}catch(e){}}
function lk352pb(box,mk){try{const b=box.querySelector(".lk318");if(b&&mk.isConnected){const br=box.getBoundingClientRect(),mr=mk.getBoundingClientRect();if(mr.width){b.style.left=Math.max(0,Math.min(br.width-44,mr.left-br.left+mr.width/2-22))+"px";b.style.top=(mr.top-br.top+mr.height/2-22)+"px"}}}catch(e){}}
/* per-lab run fixes (F352pb[id]=fn(r,v)): wrapped once per demo object just before each render */
try{const _du352pb=demoU;demoU=function(p){try{const box=document.querySelector('.demo[data-p="'+p+'"]'),id=box&&box.dataset.id,f=id&&F352pb[id],D=id&&DEMOS[id];
 if(f&&D&&typeof D.run=="function"&&!D.f352pb){D.f352pb=1;const run=D.run;D.run=function(v){const r=run.apply(this,arguments);try{f(r,v)}catch(e){}return r}}}catch(e){}
 const r=_du352pb.apply(this,arguments);try{post352pb(p)}catch(e){}return r}}catch(e){}

/* ---- x:civil-struct-2: the apex load arrow never changed with P (30 units always), and above 39 degrees the truss height stopped growing.
   Arrow length now 8..30 units with P (1..50 kN); height follows the angle all the way (66 units at 33 deg, then slowly to 72); picture 16 taller so the arrow is not cut off ---- */
try{PIC121["x:civil-struct-2"]=function(v){const P=+v.P,th=+v.th,a=th*Math.PI/180,F=P/(2*Math.sin(a)),H=P/(2*Math.tan(a)),
 /* b396: the members are drawn at the slider's angle at every setting: two members of one fixed length (72 units), so half-span =
    72 cos(th) and height = 72 sin(th) (tan = height / half-span). Before, the span was fixed at 200 and the height capped near 72,
    so past 33 degrees the drawing stayed near 36 degrees while the label read up to 85. */
 Lm=72,half=Lm*Math.cos(a),ht=Lm*Math.sin(a),cx=150,yb=108,ax=cx,ay=yb-ht,sw=Math.min(9,half*.8);
 const q=Math.min(1,F/(4*P)),col=`color-mix(in srgb,var(--bad) ${Math.round(q*100)}%,var(--blue))`,wd=2+8*q;
 let g=`<path d="M${(cx-half).toFixed(1)} ${yb}L${ax} ${ay.toFixed(1)}L${(cx+half).toFixed(1)} ${yb}" stroke="${col}" stroke-width="${wd.toFixed(1)}" fill="none" stroke-linejoin="round"/>`;
 [cx-half,cx+half].forEach(x=>{g+=`<path d="M${x.toFixed(1)} ${yb}l${(-sw).toFixed(1)} 12h${(2*sw).toFixed(1)}z" fill="var(--s3)" stroke="var(--fa)"/><path d="M${(x-sw*1.5).toFixed(1)} ${yb+12}H${(x+sw*1.5).toFixed(1)}" stroke="var(--fa)" stroke-width="2"/>`});
 const AL=8+22*(Math.max(1,Math.min(50,P))-1)/49;
 g+=H85.a(ax,ay-4-AL,ax,ay-4,"var(--orange)",2.4)+H85.t(ax+8,ay-4-AL/2+3,`P ${P} kN`,"start","var(--orange)",10);
 const L=Math.min(46,10+H/P*14);g+=H85.a(cx-half-4,yb-8,cx-half-4-L,yb-8,"var(--mu)",1.6)+H85.a(cx+half+4,yb-8,cx+half+4+L,yb-8,"var(--mu)",1.6);
 g+=H85.t(cx-half/2-6,yb-ht/2-5-wd/2,`${f119(F,1)} kN`,"end",col,10.5)+H85.t(cx-half,yb+28,`thrust ${f119(H,1)} kN`,"middle","var(--mu)",9);
 g+=H85.t(cx+half+sw*1.5+4,yb+17,`${th}°`,"start","var(--mu)",9.5);   /* b396: beside the right support, never on a member */
 return {g,h:yb+34}}}catch(e){}

/* ---- x:aero-propulsion-2: the picture looked the same for every Thrust and Isp. Pipes now get thicker with propellant flow (they were
   always 3) and an exhaust arrow gets longer with exhaust speed Isp*g0 (24..124 units for 1.9..4.6 km/s) ---- */
try{PIC121["x:aero-propulsion-2"]=function(v){const F=+v.F,I=+v.I,ve=I*9.81,md=F*1000/ve,cy=46,fr=Math.min(1,Math.log10(1+md)/2.5);
 const feed=n=>Math.max(2,Math.min(12,Math.round(2+10*fr)));let g="",css="";
 [[28,24,"var(--blue)","oxidiser"],[28,70,"var(--orange)","fuel"]].forEach(([x,y,c,t])=>{g+=`<circle cx="${x}" cy="${y}" r="17" fill="color-mix(in srgb,${c} 30%,var(--s2))" stroke="var(--fa)"/>`+H85.t(x,y+4,t,"middle","var(--mu)",8);
  const A=along123([[x+17,y],[96,y],[104,cy]],[14+40*fr,14+40*fr],feed(),2,c);g+=wire123(`M${x+17} ${y}H96L104 ${cy}`,2+4*fr)+A.g;css+=A.css});
 const vo=Math.max(30,Math.min(240,ve/12));for(let i=0;i<4;i++){const y=cy-9+i*6,A=lane125(y,142,[[296,vo]],8,1.8,"#ffd59a");g+=A.g;css+=A.css}
 g+=`<path d="M104 ${cy-14}H126L144 ${cy-6}L166 ${cy-20}V${cy+20}L144 ${cy+6}L126 ${cy+14}H104Z" fill="var(--s3)" stroke="var(--tx)" stroke-width="1.2"/>`+H85.t(120,cy+4,"burn","middle","var(--bad)",8.5);
 const AL=24+100*Math.max(0,Math.min(1,(ve-1900)/2700));g+=H85.a(172,cy+20,172+AL,cy+20,"var(--orange)",2.2);
 g+=H85.t(296,12,`ve = Isp·g0 = ${f119(ve,0)} m/s`,"end","var(--orange)",10.5)+H85.t(296,cy+36,`burns ${f119(md,md<10?2:0)} kg/s for ${F} kN`,"end","var(--blue)",10.5);
 return {g,h:96,css}}}catch(e){}

/* ---- x:mat-basics-2: Modulus E did not show in the bar. The drawn stretch is exaggerated but was clamped to 1.5 % for every elastic case;
   it now grows with the real strain (0.005 + strain %, capped 0.25) on a bar drawn at 70 % width so it stays in the box; E = 50 vs 220 GPa at 140 MPa differs by about 40 px ---- */
F352pb["x:mat-basics-2"]=function(r,v){const E=+v.E,Sy=+v.Sy,Su=Math.max(+v.Su,Sy),s=+v.s,brk=s>=Su&&s>Sy,yl=s>Sy;
 const el=Math.min(s,Sy)/(E*10),pl=yl&&!brk?-4*Math.log(1-(s-Sy)/Math.max(1e-9,Su-Sy)):0,e=el+pl,exO=Math.min(.22,Math.max(.015,e/20*.25)),exN=Math.min(.25,Math.max(exO,.005+e));
 if(!(exN>exO+1e-9)||typeof r.svg!="string")return;const exPO=yl?Math.max(0,exO-.015):0,exPN=yl?Math.max(0,exN-.015):0;
 r.svg=r.svg.replace(/scaleX\(([\d.]+)\)/g,(m,x)=>{x=+x;if(Math.abs(x-(1+exO))<1e-12)return "scaleX("+(1+exN)+")";if(yl&&exPO>0&&Math.abs(x-(1+exPO))<1e-12)return "scaleX("+(1+exPN)+")";return m})};

/* ---- x:ctrl-pid-2: the log axis rescaled with Kd so the curves looked identical for every Kd (only the tick numbers changed). Axis held
   over the whole range (1e-3 .. 1e4: Kd 0.001..0.1 x frequency up to 1e5) so both curves slide with Kd and the corner with the filter.
   The noise traces on top are normalised to the pure-derivative peak: Kd scales both traces equally, so they correctly do not change. ---- */
try{xbFix351("x:ctrl-pid-2",[1e-3,1e4])}catch(e){}

/* ---- x:code-matlab-4: Error in b only changed a readout. A dashed line "possible swing in x" (= error in b / eps, the readout) is drawn
   on the same log axis; the axis is held (1e-4 .. 1e13) so the line visibly rises with the error and with a smaller eps ---- */
try{xbReg351("x:code-matlab-4",null,function(){try{const sp=this.spec;if(sp&&!sp._ref352){sp._ref352=1;sp.ref=[["possible swing in x","db/pow(10,ep)"]];sp._fix351=[1e-4,1e13]}}catch(e){}})}catch(e){}

/* ---- x:cad-modeling-3, Linkage mode: the sliders (links, joints, contacts) changed only the number. Now every moving link is a group of
   3 squares (its 3 planar freedoms); each pin or slider joint blanks 2, each cam or gear contact blanks 1 (orange, crossed), the rest
   stay blue and are what is left: M. Too many constraints are counted in red. Mates mode is untouched (sliders hidden there in b351). ---- */
F352pb["x:cad-modeling-3"]=function(r,v){try{if(+v.mode!=1)return;const n=Math.round(+v.n),j=Math.round(+v.j),hj=Math.round(+v.hj),m=Math.max(1,n-1),tot=3*m,rem=2*j+hj,M=tot-rem,T=H85.t,sq=9,gp=2,gw=3*sq+2*gp,gg=8,W=m*gw+(m-1)*gg,x0=160-W/2;
 let g=T(160,14,"M = 3(n − 1) − 2j − h","middle","var(--mu)",10),k=0;
 for(let a=0;a<m;a++)for(let b=0;b<3;b++,k++){const x=x0+a*(gw+gg)+b*(sq+gp),y=24,gone=k<rem;
  g+=gone?`<rect x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2" fill="none" stroke="var(--orange)" stroke-width="1.2"/><path d="M${x+1.5} ${y+sq-1.5}L${x+sq-1.5} ${y+1.5}" stroke="var(--orange)" stroke-width="1.2"/>`
   :`<rect x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2" fill="color-mix(in srgb,var(--blue) 45%,transparent)" stroke="var(--blue)" stroke-width="1.2"/>`}
 g+=T(160,50,`${tot} freedoms from ${m} moving link${m>1?"s":""}`,"middle","var(--mu)",9.5)+T(160,64,`${j} joint${j==1?"":"s"} remove ${2*j}${hj?`, ${hj} contact${hj==1?"":"s"} remove ${hj}`:""}`,"middle","var(--mu)",9.5);
 if(rem>tot)g+=T(160,78,`${rem-tot} constraint${rem-tot==1?"":"s"} more than freedoms`,"middle","var(--bad)",9.5);
 g+=`<text x="160" y="118" text-anchor="middle" style="font:700 30px 'JetBrains Mono',monospace;fill:${M>0?"var(--ok)":"var(--bad)"}">M = ${M}</text>`+T(160,146,M>0?(M==1?"Mechanism: one input drives it":"Mechanism: needs "+M+" inputs"):"Structure: no motion","middle","var(--mu)",10);
 r.svg=`<svg viewBox="0 0 320 160">${g}</svg>`}catch(e){}};

/* ====================== 5.ui UI spacing pass ====================== */
/* b352 UI fixes (patch layer). Every statement in its own try/catch; CSS in <style id="ui352">. */
/* 1. Equation variable lists: once a ";" note starts, the rest of the text stays part of that note ("; elastic, slender beam") */
try{eqVars55=function(v){const parts=String(v||"").split(/,\s+/),rows=[];
 parts.forEach(p=>{const m=/^([A-Za-zΑ-ωΔΦΩΣΓΛ][^\s]*)\s+(.+)$/.exec(p.trim());const last=rows.length?rows[rows.length-1]:null;
  if(last&&last[1].indexOf(";")>=0)last[1]+=", "+p;
  else if(m&&rows.length<12)rows.push([m[1],m[2]]);else if(last)last[1]+=", "+p;else rows.push(["",p])});
 if(!rows.length||rows.some(r=>!r[0]))return v?`<small>${esc(v)}</small>`:"";
 return `<div class="vr55">${rows.map(([s,d])=>`<div><b>${esc(s)}</b><span>${esc(d)}</span></div>`).join("")}</div>`}}catch(e){}
/* CSS for every fix below goes into one style element */
var UI352CSS="";
/* 2. "Read the explanation" hold button: the timer fill lightens the unfilled part and sits UNDER the label, so the black label stays readable on both halves */
UI352CSS+=`.btn.hold{isolation:isolate}.btn.hold::after{z-index:-1;background:rgba(255,255,255,.3)}`;
/* 3. Resume card: "Question 1 of 8" -> "Q 1 of 8" so the total is not cut off (card height unchanged; aria-label keeps the full words) */
try{const _rc=rsCard141;rsCard141=function(){const r=_rc.apply(this,arguments);return typeof r=="string"?r.replace(/(<span class="mono">)Question /,"$1Q "):r}}catch(e){}

/* 7. Orphan last words in row subtitles and the paywall fine print */
UI352CSS+=`.row small{text-wrap:pretty}.pm-fine{text-wrap:balance}@supports not (text-wrap:pretty){.row small{text-wrap:balance}}`;

/* 8. Home Screen sheet iPhone/Android control: centred labels, selected state like Settings' other segmented controls (.seg220: solid blue) */
UI352CSS+=`.hsseg button{text-align:center}.hsseg button.on{background:var(--blue);color:#0B0E13;box-shadow:none}[data-theme=light] .hsseg button.on{color:#fff}`;

/* 10. Light theme secondary buttons: the drag-clone rule ".ghost{box-shadow:var(--shadow)!important}" also hits .btn.ghost and wipes its border; give them a visible border and lip again */
UI352CSS+=`[data-theme=light] .btn.ghost{box-shadow:0 3px 0 var(--s3),inset 0 0 0 1px var(--fa)!important;border-color:transparent!important;opacity:1}`;

/* 11. Graph hint over the grid: the words sit on a solid chip in the surface colour, so grid lines and the axis don't run through them */
UI352CSS+=`#tbody.g288 #gread{position:relative;z-index:2}.hc352{background:var(--s1);padding:1px 8px;border-radius:6px;-webkit-box-decoration-break:clone;box-decoration-break:clone}`;
try{if(typeof HINT288=="string"){const _dg352=drawGraph;drawGraph=function(){const r=_dg352.apply(this,arguments);try{const g=document.getElementById("gread");if(g&&g.textContent===HINT288&&!g.querySelector(".hc352")){g.textContent="";const s=document.createElement("span");s.className="hc352";s.textContent=HINT288;g.appendChild(s)}}catch(e){}return r}}}catch(e){}

/* 12. Light theme paywall table: PREMIUM header sat at ~2.4:1 on the pale lane; same blue mixed toward the text colour (about 6:1) */
UI352CSS+=`[data-theme=light] .pmA .pm-r.pm-h .pm-pp,[data-theme=light] .pwr.h .pp{color:color-mix(in srgb,var(--blue) 55%,var(--tx))}[data-theme=light] .pmA .pm-h span:nth-child(2){color:var(--mu)}`;

/*END352*/
try{if(UI352CSS){let s=document.getElementById("ui352");if(!s){s=document.createElement("style");s.id="ui352";document.head.appendChild(s)}s.textContent=UI352CSS}}catch(e){}

try{NEWS.unshift({d:"2026-12-15",t:["Six more labs have the new 3D line picture: Rocket equation, Mohr's circle, Area moment of inertia, Doppler, Gravity and Orbits.","Buoyancy: a sunk cube now sits on the tank floor as a whole cube.","More labs where a slider now changes the picture, not just the numbers (ladder friction, pin shear, measurement chain, springs and others).","Chart labs: the lock icon has its own row, so it no longer sits on labels.","Tidier spacing and clearer buttons on several screens, most of all in light theme."]})}catch(e){}
try{TF48.unshift({b:"b352",k:"line352",t:"Six more 3D line pictures",c:"Lab: Rocket equation (Aerospace), Mohr's circle (Mechanical), Area moment of inertia (Statics), Doppler, Gravity and Orbits (Physics). Each shows a 3D line picture. Rocket: exhaust speed lengthens the plume, mass ratio fills the tank. Mohr: arrow lengths follow the stresses. Earth is one round ball.",go:["lab","rocket"]})}catch(e){}
try{TF48.unshift({b:"b352",k:"buoy352",t:"Buoyancy: sunk cube is whole",c:"Lab, Physics, Buoyancy. Raise the cube's density until it sinks: a whole cube rests on the tank floor with weight, buoyancy and floor arrows. Lower it: the cube floats with the waterline across it.",go:["lab","ph-buoy"]})}catch(e){}
try{TF48.unshift({b:"b352",k:"left352",t:"Leftover sliders now draw",c:"Lab, Statics, Ladder: Floor friction moves a 'max μN' mark that turns red when the ladder slips. Mechanical, Pin shear: Allowable shear moves a green mark on the stress bar. Physics, Spring: a stiffer spring is thicker with tighter coils.",go:["lab","st-ladder"]})}catch(e){}
try{TF48.unshift({b:"b352",k:"lock352",t:"Chart lock icon has its own row",c:"Lab, any chart lab from the newer courses (Civil: Column buckling, Controls: PID). The small lock sits in its own row between picture and chart and touches no label. It does not jump the first time you move a slider.",go:["lab","x:civil-struct-3"]})}catch(e){}
