/* ===== v400 (2026-12-23): livelier opening labs, Calculus I unit 1 (the boring-lab audit, design/.. 2026-12-23-boring) =====
   The physics labs of the same round (ph-vecadd, ph-vec, ph-work, ph-incline) are edited in place in their modules
   (phys/demos-vectors.js, phys/demos-energy.js, d3/demos-phys-motion.js, d3/demos-basics.js, d3/demos-phys-forces.js).
   These two calculus labs are v17 spec labs (reg17 in v74 / v351), so this layer wraps them: same controls, same readouts
   and numbers, a new picture.
   1. c1func (calc1-functions-1) "Input in, output out": a strip on top reads x -> rule -> f(x); in the plot a marker on the
      x axis, an orange bar up (or down) to the curve, a dashed line across to the y axis with a marker there, and the value
      pair beside the point. Dragging x moves all of it. Axis ends are whole numbers (x -3.5 to 3.5 kept, y -6 to 8).
   2. c1hole (calc1-limits-2) "A removable hole": Play (hidden time t, 0 to 4 s) walks d from 1 down to 0.001 on a log
      scale; a zoom inset round the hole doubles its zoom each time the points get too close, so they stay visible while
      their values close in on 2a, and the hole stays open (f(a) is never defined). t = 0 is the rest state (the slider's d).
   Nothing stored, no lesson or question change, no FB.ver change. */
(function(){
const f1=(x,d)=>{const s=(+x).toFixed(d==null?1:d);return /^-0\.?0*$/.test(s)?s.slice(1):s};
const fm=(x,d)=>f1(Math.abs(x)<1e-12?0:x,d).replace("-","−");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const tx=(x,y,s,o)=>{o=o||{};return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a||"middle"}"${o.h?' class="h52"':""} style="fill:${o.c||"var(--tx)"};font-size:${o.fs||10.5}px;${o.w?"font-weight:"+o.w+";":""}${o.mono?"font-family:'JetBrains Mono',monospace;":""}stroke:none">${esc(s)}</text>`};
const ln=(x1,y1,x2,y2,c,w,dash)=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" style="fill:none;stroke:${c};stroke-width:${w||1}"${dash?` stroke-dasharray="${dash}"`:""}/>`;
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:none"/>`;
const ring=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:var(--bg);stroke:${c};stroke-width:1.8"/>`;
let uid=0;

/* a small label placer: segments to keep clear of, labels placed so far; put() tries the offsets in order and takes the
   first one at least 3 px clear of everything (else the clearest), inside the box bx = [x0, y0, x1, y1] */
function placer(bx){const S=[],L=[];
 const rd=(px,py,r)=>Math.hypot(Math.max(r[0]-px,0,px-r[2]),Math.max(r[1]-py,0,py-r[3]));
 const segd=(a,b,r)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3));let m=1e9;for(let i=0;i<=n;i++)m=Math.min(m,rd(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,r));return m};
 return {seg(a,b){S.push([a,b])},poly(P){for(let i=1;i<P.length;i++)S.push([P[i-1],P[i]])},
  put(x,y,s,cands,o){o=o||{};const fs=o.fs||10.5,w=String(s).length*fs*(o.mono?.6:.56)+2,h=fs*.78;let best=null;
   for(const [dx,dy,a] of cands){const X=x+dx,Y=y+dy,l=a=="start"?X:a=="end"?X-w:X-w/2,r=[l-1,Y-h-1,l+w+1,Y+2];
    if(r[0]<bx[0]||r[2]>bx[2]||r[1]<bx[1]||r[3]>bx[3])continue;
    let m=1e9;for(const g of S)m=Math.min(m,segd(g[0],g[1],r));
    for(const q of L)m=Math.min(m,Math.hypot(Math.max(q[0]-r[2],0,r[0]-q[2]),Math.max(q[1]-r[3],0,r[1]-q[3])));
    if(!best||m>best.m+.01)best={m,X,Y,a,r};if(m>=3)break}
   if(!best)return "";L.push(best.r);return tx(best.X,best.Y,s,Object.assign({},o,{a:best.a}))}}}

/* wrap a spec lab: extra controls after its own, a picture of our own; run(v) keeps the old readouts */
function wrap(id,ui,draw,vv){const D=DEMOS[id];if(!D||D.b400||typeof D.run!="function")return;D.b400=1;
 const _r=D.run,_u=D.ui;
 if(ui&&typeof _u=="function")D.ui=function(){return _u.apply(this,arguments)+ui()};
 D.run=function(v){const w=vv?vv(v):v,a=[].slice.call(arguments);a[0]=w;const r=_r.apply(this,a);try{const s=draw(v,w,r);if(s)r.svg=s;if("t" in v){r.lab=r.lab||{};r.lab.t=(+v.t||0).toFixed(2)+" s"}
  /* 2026-12-25: a slider's label is its handle. Play sweeps a value (c1hole: d) for the picture and readouts only, so a
     swept key keeps the label the lab prints for the set value; the live value is on the drawing (d = …). */
  if(w!==v&&r.lab){const sw=Object.keys(w).filter(k=>k!="t"&&w[k]!==v[k]&&k in r.lab);if(sw.length){a[0]=v;const r0=_r.apply(this,a);sw.forEach(k=>{if(r0.lab&&k in r0.lab)r.lab[k]=r0.lab[k]})}}}catch(e){}return r}}

/* ---------- 1. c1func ---------- */
const RULE=["2x + 1","x² − 4","3 sin(2x)","|x| − 2"];
const FN=[x=>2*x+1,x=>x*x-4,x=>3*Math.sin(2*x),x=>Math.abs(x)-2];
wrap("c1func",null,(v)=>{
 const c=Math.max(0,Math.min(3,Math.round(+v.c||0))),fn=FN[c],a=+v.a,y=fn(a);
 const W=300,H=214,x0=34,x1=292,y0=40,y1=186,vx=[-3.5,3.5],vy=[-6,8];
 const X=q=>x0+(q-vx[0])/(vx[1]-vx[0])*(x1-x0),Y=q=>y1-(q-vy[0])/(vy[1]-vy[0])*(y1-y0);
 const id="c4"+(++uid);let s=`<defs><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}"/></clipPath></defs>`;
 /* the machine strip: input -> rule -> output */
 const sy=20,xs=fm(a,1),ys=fm(y,2);
 s+=`<rect x="6" y="${sy-13}" width="78" height="20" rx="10" style="fill:none;stroke:var(--orange);stroke-width:1.4"/>`+tx(45,sy+1,"x = "+xs,{mono:1,w:700,c:"var(--orange)",fs:10.5});
 s+=tx(97,sy+1,"→",{c:"var(--mu)",fs:13});
 s+=`<rect x="110" y="${sy-13}" width="82" height="20" rx="4" style="fill:none;stroke:var(--blue);stroke-width:1.4"/>`+tx(151,sy+1,RULE[c],{w:700,c:"var(--blue)",fs:10.5});
 s+=tx(205,sy+1,"→",{c:"var(--mu)",fs:13});
 s+=tx(294,sy+1,"f(x) = "+ys,{a:"end",mono:1,w:700,c:"var(--orange)",fs:10.5});
 /* frame, axes, ticks, whole-number axis labels */
 s+=`<path d="M${x0} ${y0}V${y1}H${x1}" style="fill:none;stroke:var(--line);stroke-width:1"/>`;
 const X0=X(0),Y0=Y(0);s+=ln(x0,Y0,x1,Y0,"var(--mu)",1)+ln(X0,y0,X0,y1,"var(--mu)",1);
 const P=placer([x0+2,y0+2,x1-2,y1-2]);P.seg([x0,Y0],[x1,Y0]);P.seg([X0,y0],[X0,y1]);
 for(let k=-3;k<=3;k++){if(k)s+=ln(X(k),Y0-3,X(k),Y0+3,"var(--mu)",1);s+=tx(X(k),y1+13,String(k).replace("-","−"),{c:"var(--mu)",fs:9.5,mono:1})}
 for(let k=-6;k<=8;k+=2){if(k)s+=ln(X0-3,Y(k),X0+3,Y(k),"var(--mu)",1);s+=tx(x0-5,Y(k)+3.5,String(k).replace("-","−"),{a:"end",c:"var(--mu)",fs:9.5,mono:1})}
 /* the curve */
 const C=[];for(let i=0;i<=240;i++){const q=vx[0]+(vx[1]-vx[0])*i/240,z=fn(q);C.push([X(q),Math.max(y0-40,Math.min(y1+40,Y(z)))])}
 s+=`<path clip-path="url(#${id})" d="${C.map((p,i)=>(i?"L":"M")+f1(p[0])+" "+f1(p[1])).join("")}" style="fill:none;stroke:var(--blue);stroke-width:2.2"/>`;
 P.poly(C.filter(p=>p[1]>=y0-2&&p[1]<=y1+2));
 /* input -> output: marker on the x axis, bar to the curve, line across to the y axis, marker there */
 const xa=X(a),ya=Math.max(y0,Math.min(y1,Y(y)));
 if(Math.abs(ya-Y0)>1)s+=`<path d="M${f1(xa)} ${f1(Y0)}V${f1(ya)}" style="fill:none;stroke:var(--orange);stroke-width:3;stroke-opacity:.55"/>`;
 if(Math.abs(xa-X0)>4)s+=ln(xa,ya,X0,ya,"var(--orange)",1.4,"4 3");
 P.seg([xa,Y0],[xa,ya]);P.seg([xa,ya],[X0,ya]);
 s+=`<path d="M${f1(xa)} ${f1(Y0)}l-5 ${y>=0?8:-8}h10Z" style="fill:var(--orange);stroke:none"/>`;
 if(Math.abs(xa-X0)>4)s+=`<path d="M${f1(X0)} ${f1(ya)}l${a>=0?-8:8} -5v10Z" style="fill:var(--orange);stroke:none"/>`;
 s+=dot(xa,ya,4.2,"var(--orange)");
 P.seg([xa-5,Y0],[xa+5,Y0+(y>=0?8:-8)]);
 /* values: x under (or over) its marker, f(x) beside its marker, the pair beside the point */
 let L="";
 L+=P.put(xa,Y0,xs,y>=0?[[0,19,"middle"],[0,-6,"middle"],[8,19,"start"],[-8,19,"end"]]:[[0,-8,"middle"],[0,19,"middle"],[8,-8,"start"],[-8,-8,"end"]],{mono:1,w:700,c:"var(--orange)",fs:10});
 if(Math.abs(ya-Y0)>11&&Math.abs(xa-X0)>4)L+=P.put(X0,ya,ys,a>=0?[[-11,4,"end"],[-6,-6,"end"],[-6,14,"end"],[11,4,"start"]]:[[11,4,"start"],[6,-6,"start"],[6,14,"start"],[-11,4,"end"]],{mono:1,w:700,c:"var(--orange)",fs:10});
 const pr="("+xs+", "+ys+")",o=8;
 L+=P.put(xa,ya,pr,[[o,-o,"start"],[-o,-o,"end"],[o,o+8,"start"],[-o,o+8,"end"],[0,-12,"middle"],[0,20,"middle"],[o+6,4,"start"],[-o-6,4,"end"]],{mono:1,w:700,c:"var(--tx)",fs:10});
 return `<svg viewBox="0 0 ${W} ${H}">${s}${L}</svg>`});

/* ---------- 2. c1hole ---------- */
const DPLAY=v=>{const t=+v.t||0;return t>0?Math.pow(10,-3*Math.min(t,4)/4):null};
wrap("c1hole",()=>slider("t","Time t",0,4,.01,0)+PH.ctl(),(v,w)=>{
 const a=+v.a,d=+w.d,L2=2*a;
 const W=300,H=200,x0=34,x1=292,y0=8,y1=176,vx=[-4,4],vy=[-5,5];
 const X=q=>x0+(q-vx[0])/(vx[1]-vx[0])*(x1-x0),Y=q=>y1-(q-vy[0])/(vy[1]-vy[0])*(y1-y0);
 const id="c5"+(++uid);let s=`<defs><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}"/></clipPath></defs>`;
 s+=`<path d="M${x0} ${y0}V${y1}H${x1}" style="fill:none;stroke:var(--line);stroke-width:1"/>`;
 const X0=X(0),Y0=Y(0);s+=ln(x0,Y0,x1,Y0,"var(--mu)",1)+ln(X0,y0,X0,y1,"var(--mu)",1);
 for(let k=-4;k<=4;k++){if(k)s+=ln(X(k),Y0-3,X(k),Y0+3,"var(--mu)",1);if(k%2==0)s+=tx(X(k),y1+13,String(k).replace("-","−"),{c:"var(--mu)",fs:9.5,mono:1})}
 for(let k=-4;k<=4;k+=2){if(k)s+=ln(X0-3,Y(k),X0+3,Y(k),"var(--mu)",1);s+=tx(x0-5,Y(k)+3.5,String(k).replace("-","−"),{a:"end",c:"var(--mu)",fs:9.5,mono:1})}
 /* the curve: f(x) = (x² − a²)/(x − a) = x + a, with the hole at x = a */
 s+=`<path clip-path="url(#${id})" d="M${f1(X(vx[0]))} ${f1(Y(vx[0]+a))}L${f1(X(vx[1]))} ${f1(Y(vx[1]+a))}" style="fill:none;stroke:var(--blue);stroke-width:2.2"/>`;
 const hx=X(a),hy=Y(L2);
 s+=`<g clip-path="url(#${id})">`+dot(X(a+d),Y(a+d+a),4.2,"var(--orange)")+dot(X(a-d),Y(a-d+a),4.2,"var(--orange)")+`</g>`+ring(hx,hy,4.2,"var(--blue)");

 s+=tx(x0+6,y0+12,"x = a ± d",{a:"start",c:"var(--mu)",fs:10,w:700})+tx(x0+6,y0+26,"d = "+(d<.01?d.toFixed(4):d.toFixed(3)),{a:"start",c:"var(--mu)",fs:10,mono:1,w:700});
 /* zoom inset, lower right (the curve stays above it: at a = −2 it passes 3 px over its top-left corner) */
 const ix0=192,iy0=113,iw=98,ih=61,icx=ix0+iw/2,icy=iy0+ih/2,k0=(x1-x0)/(vx[1]-vx[0]);
 const k0y=(y1-y0)/(vy[1]-vy[0]);let Z=1;while(d*k0*Z*2<=iw/2-8&&Z<4096)Z*=2;   /* doubles until the points sit in the outer half of the inset */
 while(d*k0*Z>iw/2-7&&Z>.25)Z/=2;   /* b401: a wide gap (d over about 1.3) zooms out to ×½ or ×¼, so both points stay whole inside the inset */
 const IX=q=>icx+(q-a)*k0*Z,IY=q=>icy-(q-L2)*k0y*Z,id2="c6"+uid;   /* same aspect as the plot, so the line keeps its slope */
 s+=`<defs><clipPath id="${id2}"><rect x="${ix0}" y="${iy0}" width="${iw}" height="${ih}"/></clipPath></defs>`;
 s+=`<rect x="${ix0}" y="${iy0}" width="${iw}" height="${ih}" rx="4" style="fill:var(--bg);stroke:var(--mu);stroke-width:1"/>`;
 s+=`<g clip-path="url(#${id2})">`+ln(ix0,icy,ix0+iw,icy,"var(--mu)",1,"3 3")
  +`<path d="M${f1(IX(a-60/k0/Z))} ${f1(IY(L2-60/k0/Z))}L${f1(IX(a+60/k0/Z))} ${f1(IY(L2+60/k0/Z))}" style="fill:none;stroke:var(--blue);stroke-width:2.2"/>`
  +dot(IX(a+d),IY(L2+d),4.2,"var(--orange)")+dot(IX(a-d),IY(L2-d),4.2,"var(--orange)")+ring(icx,icy,4.2,"var(--blue)")+`</g>`;
 s+=tx(ix0+5,iy0+12,"zoom ×"+(Z==.5?"½":Z==.25?"¼":Z),{a:"start",c:"var(--mu)",fs:9.5,mono:1,w:700});
 s+=tx(ix0+iw-5,iy0+ih-6,"2a = "+fm(L2,1),{a:"end",c:"var(--tx)",fs:9.5,mono:1,w:700});
 /* where the inset looks, in the plot (only while it is a small box) */
 const hb=iw/2/Z,hh=ih/2/Z,rb=Z>=2&&hb>=6;if(rb)s+=`<rect x="${f1(hx-hb)}" y="${f1(hy-hh)}" width="${f1(2*hb)}" height="${f1(2*hh)}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`;
 s+=rb?tx(hx-hb-4,hy+4,"hole",{a:"end",w:700,c:"var(--tx)",fs:10.5}):tx(hx-9,hy-9,"hole",{a:"end",w:700,c:"var(--tx)",fs:10.5});
 return `<svg viewBox="0 0 ${W} ${H}">${s}</svg>`},
 v=>{const dp=DPLAY(v);return dp==null?v:Object.assign({},v,{d:dp})});
})();
