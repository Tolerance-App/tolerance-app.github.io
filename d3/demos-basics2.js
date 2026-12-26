/* d3/demos-basics2.js: line-style pictures, wave 5 (2026-12-13). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   ph-ruler   A yellow pencil laid against a steel ruler (1 cm or 1 mm marks) or held in a caliper; the zoom window is kept.
   ph-power   A stair tower and a 1.75 m climber at one true scale (remade b351): h adds flights, mass changes the climber's build.
   rate278    A brass tap over a steel barrel cut open at the front; the water level sits at the graph's height (one litre
              scale), and the kept graph draws itself. Water and stream are 2D shapes on the cut plane (they animate).
   graph278   A walker on a street slab with a post every 10 m; the distance-time graph and its drag strip are kept.
   ph-fermi   Not drawn: the demo is a powers-of-ten axis, there is no physical object.
   Helpers here (could move to the kit): fit (scale a scene to fill a frame), comb (many scale marks as a few paths). */
(function(){
"use strict";
if(typeof K3!="object")return;
const PHK=(typeof PH!="undefined"&&PH)||{};
const f1=x=>String(Math.round(x*10)/10);
const T=PHK.T||((x,y,s,o)=>`<text x="${x}" y="${y}" text-anchor="${(o&&o.a)||"middle"}" style="font-size:${(o&&o.fs)||11}px;fill:${(o&&o.c)||"var(--tx)"}">${s}</text>`);
const Ln=PHK.Ln||((x1,y1,x2,y2,c,w,dash)=>`<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" style="stroke:${c||"currentColor"};stroke-width:${w||1.5}"${dash?` stroke-dasharray="${dash}"`:""}/>`);
const fx=(x,d)=>(+x).toFixed(d),num2=x=>String(+(+x).toFixed(1));
const MONO="font-family:'JetBrains Mono',monospace;";
const R=(x,y,w,h,st,a)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${a||""} style="${st}"/>`;
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
const TINT=(c,p)=>`color-mix(in srgb,${c} ${p}%,var(--s1))`;
/* dry-run a scene at s=1 to see where the worst-case 3D points land, then build it at the scale that fits mw x mh px,
   centred on (tx,ty). The points must not depend on the sliders, so the scale stays put. */
function fit(opt,pts,mw,mh,tx,ty,smax){
 const S0=K3.scene(Object.assign({},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return K3.scene(Object.assign({},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}

/* ===== ph-ruler: how many digits can you read? =====
   The pencil (yellow body in brass, wood cone, graphite tip, ferrule and eraser) lies on the bench against the marked edge of
   a steel ruler, eraser end at 0. Caliper: the same beam with a fixed jaw at 0 and a sliding head whose jaw meets the tip.
   Marks every 1 cm or 1 mm, numbers beyond the far edge (never on the steel). Blue frame = the zoomed stretch; the zoom
   window underneath is the old 2D one. Units: 1 = 1 cm. */
const INS=[{n:"1 cm ruler",d:1,dec:0},{n:"1 mm ruler",d:.1,dec:1},{n:"Caliper",d:.01,dec:2}];
const HEX=[0,1,2,3,4,5].map(i=>[.346*Math.cos(i*Math.PI/3),.346*Math.sin(i*Math.PI/3)]);
K3.pic("ph-ruler",(v,r)=>{
 const ins=Math.max(0,Math.min(2,+v.ins||0)),I=INS[ins],len=+v.len,rd=Math.round(len/I.d)*I.d,cal=ins==2;
 const tr=.36,rw=1.6,zc=.346,yc=.3,hd=1.6;
 const S=K3.scene({W:300,H:172,s:17,at:[7.7,0,-.4],yaw:-6,pitch:55,d:0,cx:150,cy:61,line:true,nt:true});
 const flat=th=>K3.tf([0,th/2,0],90,0,0);           /* extrude a plan profile (x, z): local (x,y,z) -> world (x,-z,y) */
 if(!cal)S.box([7.5,tr/2,-rw/2],[15.8,tr,rw],{c:"steel",ds:"contact:pencil",ew:.9});
 else{
  S.extrude([[-.5,-rw],[len,-rw],[len,0],[0,0],[0,1],[-.5,1]],tr,{c:"steel",ds:"contact:pencil",ew:.9,tf:flat(tr)});
  S.extrude([[len,-rw-.15],[len+hd,-rw-.15],[len+hd,.15],[len+.5,.15],[len+.5,1],[len,1]],.5,{c:"alu",ds:"contact:pencil",ew:.9,tf:flat(.5)});
  S.box([(len+hd+15.9)/2,tr/2,-rw/2],[15.9-len-hd,tr,rw],{c:"steel",ew:.9});
  S.box([len+hd/2+.05,.53,-rw/2-.1],[1,.06,.8],{c:"rubber",zb:2})}
 /* scale marks on the top face, from the near edge: a few comb-shaped paths instead of 150 lines */
 const ty=tr+.004,z0=-.06,tick=[];
 for(let k=0;k<=150;k++){const c=k/10,maj=k%10==0;if(!maj&&I.d>=1)continue;if(cal&&c>len-.04&&c<len+hd+.04)continue;tick.push([c,maj?1:k%5==0?.62:.4,maj])}
 const comb=(tk,w)=>{for(let i=0;i<tk.length;i+=12){const run=tk.slice(i,i+13),pts=[];let px=null;
   run.forEach(([c,h])=>{if(px!=null&&c-px>1.05&&pts.length){S.path(pts.splice(0),"mu",w,null,{zb:1.5})}pts.push([c,ty,z0],[c,ty,-h],[c,ty,z0]);px=c});
   if(pts.length)S.path(pts,"mu",w,null,{zb:1.5})}};
 if(I.d>=1)comb(tick,1.1);else{comb(tick.filter(q=>!q[2]),.6);tick.filter(q=>q[2]).forEach(([c,h])=>S.line([c,ty,z0],[c,ty,-h],"mu",1.2,null,{zb:1.6}))}
 for(let c=0;c<=14;c+=2){if(cal&&c>len-.45&&c<len+hd+.45)continue;S.label([c,tr,-rw],String(c),{dy:-5,fs:9,mono:1,c:"mu"})}
 if(!cal||len+hd<14.6)S.label([15.25,tr,-rw],"cm",{dy:-5,a:"start",fs:9,c:"mu"});
 /* the pencil, always in front of the ruler (zb) */
 const pm=c=>({c,dp:"pencil",zb:3}),xe=len-1.15;
 S.cyl([.02,yc,zc],[.3,yc,zc],.27,pm("copper"),{n:14});
 S.cyl([.3,yc,zc],[.75,yc,zc],.31,pm("alu"),{n:14});
 S.extrude(HEX,xe-.75,Object.assign(pm("brass"),{tf:K3.tf([(xe+.75)/2,yc,zc],0,90,0)}));
 S.cyl([xe,yc,zc],[len-.3,yc,zc],.3,pm("copper"),{r2:.11,n:14});
 S.cyl([len-.3,yc,zc],[len,yc,zc],.11,pm("iron"),{r2:.012,n:14});
 if(!cal)S.line([len,yc,zc],[len,tr+.01,-1.2],"orange",1.4,null,{top:true});
 /* zoomed stretch: a frame lying over the tip, with leaders to the window (reading aids) */
 const W=[3,1,.2][ins],c0=Math.max(0,Math.min(15-W,len-W/2)),zn=cal?1.2:.95,zf=-rw-.12,fy=tr+.02;
 S.path([[c0,fy,zf],[c0+W,fy,zf],[c0+W,fy,zn],[c0,fy,zn],[c0,fy,zf]],"blue",1,null,{top:true});
 const A=S.P([c0,fy,zn]),B=S.P([c0+W,fy,zn]),ZX=c=>20+(c-c0)/W*260,ZY=122;
 let s=T(4,12,"Measure",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,I.n+": read to the nearest mark",{a:"end",fs:10,c:"var(--mu)"});
 s+=Ln(A[0],A[1],20,ZY-28,"var(--line)",1,"3 3")+Ln(B[0],B[1],280,ZY-28,"var(--line)",1,"3 3");
 s+=R(14,ZY-28,272,78,"fill:var(--s1);stroke:var(--blue)",' rx="6"');
 s+=R(20,ZY-18,Math.max(0,ZX(len)-20),14,`fill:${TINT("#c8a24c",42)};stroke:#c8a24c;stroke-width:.8`)+Ln(ZX(len),ZY-22,ZX(len),ZY+2,"var(--orange)",1.6);
 const st=I.d;for(let c=Math.ceil(c0/st-1e-9)*st;c<=c0+W+1e-9;c+=st){const k=Math.round(c/.01),maj=k%100==0,mid=k%10==0,h=maj?16:mid?11:7;
  s+=Ln(ZX(c),ZY,ZX(c),ZY+h,"currentColor",maj?1.4:1);
  const lab=I.d>=1?maj:I.d>=.1?k%20==0:k%5==0;if(lab)s+=T(ZX(c),ZY+28,c.toFixed(I.dec),{fs:10,mono:1,c:maj?"currentColor":"var(--mu)"})}
 s+=Ln(20,ZY,280,ZY,"var(--mu)",1)+T(150,ZY+44,"zoom: the nearest mark is "+rd.toFixed(I.dec)+" cm",{fs:10.5,c:"var(--blue)",w:700});
 return S.svg(`<g data-line="skip">${s}</g>`)});

/* ===== ph-power: climbing stairs (remade b351) =====
   Seth, phone, build 49: "Climbing stairs is not a good lab. Remake. It's bad when you move stuff because the stairs stay the same
   but the height gets bigger? And the person stays the same size. It's so off."
   Everything is drawn at ONE scale, in metres: a stair tower of F = round(h/3) equal flights (risers near 0.19 m, treads 0.28 m,
   a landing at every turn, two posts carrying the landings) and a 1.75 m climber. The scale is whatever fits the tower in the
   frame, so 3 m is one flight with a large climber and 30 m is ten storeys with a small one: h changes the drawing, and the
   climber is the yardstick. The ground stays on one screen line. Mass changes the climber's build (width goes with √m, the
   height does not). The climber stands on step j = floor(steps × t/T), so the height gained is the same fraction of h as before. */
K3.pic("ph-power",(v,r)=>{
 const m=+v.m,h=+v.h,P=m*9.8*h/v.T,fr=Math.min(1,(+v.t||0)/v.T);
 const F=Math.max(1,Math.round(h/3)),hs=h/F,n0=Math.max(8,Math.round(hs/.19)),tr0=.28,run=n0*tr0,
  n=F<=2?n0:Math.max(5,Math.round(n0*2.4/F)),ri=hs/n,tr=run/n,   /* a tall tower is small on screen: fewer, larger teeth (under 2 px each otherwise) */wz=1.1,ld=1.15,zl=wz/2+.06,th=.22;
 const o={W:300,H:206,at:[0,0,0],yaw:F>1?7:25,pitch:14,d:0,line:true,nt:true},zw=zl+wz/2;   /* a switchback is seen nearer side-on: the two lanes then sort cleanly in depth */
 /* fit: project the tower's corners (and the climber's head at the top) at scale 1, then fill 214 x 146 px with the ground on y = 196 */
 const S0=K3.scene(Object.assign({},o,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 [[-ld,-th,zw],[-ld,-th,-zw],[run+ld,-th,zw],[run+ld,-th,-zw],[-ld,h,-zw],[run+ld,h,-zw],[-ld,h+1.8,0],[run+ld,h+1.8,0],[run+ld+.3,0,0]].forEach(p=>{if(F<2&&p[0]<0&&p[1]>0)return;const u=S0.P(p);x0=Math.min(x0,u[0]);x1=Math.max(x1,u[0]);y0=Math.min(y0,u[1]);y1=Math.max(y1,u[1])});
 const s=Math.min(214/(x1-x0),146/(y1-y0),40);
 const S=K3.scene(Object.assign({},o,{s,cx:124-s*(x0+x1)/2,cy:196-s*y1}));
 const st={c:"alu",ds:"contact:climber",ew:.9};
 /* one flight: sawtooth top, sloped soffit; local x along the climb, y up, z across */
 const saw=[];for(let i=0;i<n;i++)saw.push([i*tr,i*ri],[i*tr,(i+1)*ri]);saw.push([run,hs],[run,hs-th]);
 const pf=[[th*tr/ri,0]].concat(saw),   /* an upper flight starts on its landing: its soffit meets the landing top, so no face lies inside the slab */
 pf0=[[0,-th],[-ld,-th],[-ld,0]].concat(saw);   /* the first flight carries the ground slab (one solid: no seam) */
 for(let i=0;i<F;i++){const up=i%2==0;S.extrude(i?pf:pf0,wz,Object.assign({tf:K3.tf([up?0:run,i*hs,up?zl:-zl],0,up?0:180,0),zb:(up?.25:-.25)*wz*s},st))   /* the near lane paints over the far one */}
 /* landings: one at every turn and at the top */
 for(let i=1;i<=F;i++){const atR=i%2==1,x=atR?run+ld/2:-ld/2;S.box([x,i*hs-th/2,0],[ld,th,2*zl+wz],st)}
 /* posts against the ends of the landings (they carry them: nothing floats; outside the slabs, so no solid runs through another) */
 const pw=.16;if(F>=1)S.box([run+ld+pw/2+.03,(F%2==1?F:F-1)*hs/2-th/2,0],[pw,(F%2==1?F:F-1)*hs-th,pw],st);
 if(F>=2)S.box([-ld-pw/2-.03,(F%2==0?F:F-1)*hs/2-th/2,0],[pw,(F%2==0?F:F-1)*hs-th,pw],st);
 /* climber, 1.75 m: legs, torso, head; width follows the mass */
 const N=F*n,j=fr>=1?N:Math.floor(fr*N+1e-6),fi=Math.min(F-1,Math.floor(j/n)),k=j-fi*n,up=fi%2==0,km=Math.sqrt(m/60);
 let px,py=fi*hs+k*ri,pz=up?zl:-zl;
 if(j>=N){const atR=F%2==1;px=atR?run+ld*.5:-ld*.5;py=h;pz=0}
 else{const lx=k==0?-.45:(k-.5)*tr;px=up?lx:run-lx}
 const cm={c:"blue",dp:"climber",zb:(j>=N?0:up?.25:-.25)*wz*s+.15*s},lw=.085*km;
 [-.1*km,.1*km].forEach(z=>S.cyl([px,py,pz+z],[px,py+.86,pz+z],lw,cm,{n:12}));
 S.cyl([px,py+.86,pz],[px,py+1.48,pz],.2*km,cm,{r2:.17*km,n:14});
 S.sphere([px,py+1.62,pz],.125,cm,14);
 /* height climbed, beside the tower */
 const xd=run+ld+10/s,zf=0;
 S.line([xd,0,zf],[xd,h,zf],"orange",1.5,null,{top:true});
 [0,h].forEach(y=>S.line([xd-4/s,y,zf],[xd+4/s,y,zf],"orange",1.5,null,{top:true}));
 S.label([xd,h/2,zf],"h = "+v.h+" m",{dx:7,dy:4,a:"start",c:"orange",w:700,fs:10.5});
 const pm=Math.min(1,P/2000);
 let sv=T(4,12,"g = 9.8 m/s²",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,fr>=1?"at the top":fr>0?"climbing…":F+(F>1?" flights":" flight")+" · climber 1.75 m",{a:"end",fs:10,c:"var(--mu)",w:700});
 sv+=`<rect x="20" y="34" width="120" height="10" rx="5" style="fill:var(--s2);stroke:none"/><rect x="20" y="34" width="${f1(120*pm)}" height="10" rx="5" style="fill:var(--orange);stroke:none"/>`
  +T(20,28,"power "+((r.out&&r.out.p)||fx(P,0)+" W"),{a:"start",fs:10.5,w:700,mono:1,c:"var(--orange)"});
 return S.svg(`<g data-line="skip">${sv}</g>`)});

/* ===== rate278: a tap fills a barrel =====
   Steel barrel cut open at the front (back half, floor and cut faces), brass tap above it on a pipe from the left.
   1 unit = 1 px; the inside is 140 px tall on screen, so the water level is at the graph's height for the same litres.
   Water (top surface, cut face) and the stream lie on the cut plane and are 2D shapes, so they can animate like the 2D
   picture: surface slides up, cut face grows, the graph draws itself. No drag-to-turn: the water would not follow. */
K3.pic("rate278",(v,r)=>{
 const Q=+v.Q,end=Q*10,P=9,X=t=>146+t*14.4,Y=l=>174-l*.7,yE=Y(end),dy=end*.7,w=1.5+Q*.2;
 const pit=12,cp=Math.cos(pit*Math.PI/180),sp=Math.sin(pit*Math.PI/180),Rb=35,Ri=32.5,tb=3,Hin=140/cp,n=14;
 const S=K3.scene({W:300,H:196,s:1,at:[0,0,0],yaw:0,pitch:pit,d:0,cx:50,cy:174,line:true,nt:true});
 const arc=(q,rev)=>{const a=[];for(let i=0;i<=n;i++){const th=(rev?n-i:i)/n*Math.PI;a.push([q*Math.cos(th),q*Math.sin(th)])}return a};
 const st={c:"steel",ew:.9};
 S.extrude(arc(Rb).concat(arc(Ri,1)),Hin,Object.assign({tf:p=>[p[0],p[2]+Hin/2,-p[1]]},st));
 S.extrude(arc(Rb),tb,Object.assign({tf:p=>[p[0],p[2]-tb/2,-p[1]]},st));
 if(S.ex){const L={cut:1,hx:[0,1,0]};[-1,1].forEach(g=>S.hatch([g<0?-Rb:Ri,0,.001],[Rb-Ri,0,0],[0,Hin,0],"mu",0,L));S.hatch([-Rb,-tb,.001],[2*Rb,0,0],[0,tb,0],"mu",0,L)}   /* new drawing: section lining on the barrel's cut faces (both walls and the floor) */
 /* tap: pipe from the left, spout over the axis, stem and handle */
 const y0=Hin+1/cp,br={c:"brass",ew:.9};
 S.cyl([0,y0,0],[0,y0+9,0],4,br,{n:14});
 S.cyl([-64,y0+5.4,0],[-4,y0+5.4,0],3.6,br,{n:14});
 S.cyl([0,y0+9,0],[0,y0+12.6,0],1.6,br,{n:14});
 S.cyl([-6,y0+14,0],[6,y0+14,0],1.4,br,{n:14});
 const kS=K119(`0%{transform:scaleY(0)}75%{transform:scaleY(1)}100%{transform:scaleY(1)}`),
  kT=K119(`0%{transform:translateY(${f1(dy)}px)}75%{transform:translateY(0px)}100%{transform:translateY(0px)}`),
  kl=K119(`0%{stroke-dashoffset:1;opacity:1}75%{stroke-dashoffset:0;opacity:1}90%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}`),
  kd=K119(`0%{transform:translate(-144px,${f1(dy)}px);opacity:1}75%{transform:translate(0px,0px);opacity:1}90%{transform:translate(0px,0px);opacity:1}100%{transform:translate(0px,0px);opacity:0}`),
  kk=K119(`0%{transform:translateY(${f1(dy)}px) scaleX(.287);opacity:1}75%{transform:translateY(0px) scaleX(1);opacity:1}90%{transform:translateY(0px) scaleX(1);opacity:1}100%{transform:translateY(0px) scaleX(1);opacity:0}`),
  ks=K119(`0%{opacity:1}74%{opacity:1}76%{opacity:0}100%{opacity:0}`),kf=K119(`to{stroke-dashoffset:-12}`),
  kt=K119(`0%{opacity:1}90%{opacity:1}97%{opacity:0}100%{opacity:0}`);
 let s=`<style>${[kS,kT,kl,kd,kk,ks,kf,kt].map(k=>k.css).join("")}</style>`;
 /* water on the cut plane: back half of the surface, the stream, then the cut face (it hides the stream below the level) */
 const xa=f1(50-Ri),xb=f1(50+Ri),wt=TINT("var(--blue)",42),wc=TINT("var(--blue)",27);
 s+=`<g data-front="1" class="m119" style="${kt.st(P)}">`
  +`<path d="M${xa} ${f1(yE)}A${Ri} ${f1(Ri*sp)} 0 0 1 ${xb} ${f1(yE)}Z" class="m119" style="fill:${wt};stroke:${wt};stroke-width:.6;${kT.st(P)}"/>`
  +`<g class="m119" style="${ks.st(P)}"><path d="M50 33V174" class="m119" stroke-dasharray="7 5" style="stroke:var(--blue);stroke-width:${f1(w)};fill:none;${kf.st(.5)}"/></g>`
  +`<path d="M${xa} ${f1(yE)}H${xb}V174H${xa}Z" class="m119" style="fill:${wc};stroke:${wc};stroke-width:.6;${TO119(50,174)}${kS.st(P)}"/>`
  +`<path d="M${xa} ${f1(yE)}H${xb}" class="m119" style="fill:none;stroke:var(--blue);stroke-width:1;${kT.st(P)}"/></g>`;
 /* the old 2D graph and live numbers (same litre scale as the barrel) */
 let g=T(6,10,"In the barrel",{a:"start",fs:10,c:"var(--mu)",w:700});
 g+=`<text x="76" y="10" text-anchor="start" class="m119" data-live278="v" data-p="${P}" data-v1="${end}" data-u="L" style="fill:var(--blue);font-size:11px;font-weight:700;${MONO}${kt.st(P)}">${fx(end,0)} L</text>`;
 g+=T(232,10,"Time",{a:"end",fs:10,c:"var(--mu)",w:700});
 g+=`<text x="294" y="10" text-anchor="end" class="m119" data-live278="t" data-p="${P}" data-t1="10" data-u="min" style="fill:var(--tx);font-size:11px;font-weight:700;${MONO}${kt.st(P)}">10.0 min</text>`;
 [100,200].forEach(l=>g+=Ln(88,Y(l),290,Y(l),"var(--line)",1));
 g+=Ln(146,34,146,174,"var(--mu)",1.2)+Ln(146,174,290,174,"var(--mu)",1.2);
 [5,10].forEach(t=>g+=Ln(X(t),174,X(t),178,"var(--mu)",1));
 g+=`<path d="M88 ${f1(yE)}H${f1(X(10))}" class="m119" stroke-dasharray="3 3" style="stroke:var(--blue);stroke-width:1;fill:none;${TO119(88,yE)}${kk.st(P)}"/>`;
 g+=`<path d="M${X(0)} 174L${X(10)} ${f1(yE)}" pathLength="1" stroke-dasharray="1 1" class="m119" style="stroke:var(--blue);stroke-width:2.6;fill:none;stroke-linecap:round;${kl.st(P)}"/>`;
 g+=`<circle cx="${X(10)}" cy="${f1(yE)}" r="4.5" class="m119" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5;${kd.st(P)}"/>`;
 g+=T(116,Y(200)-5,"200 L",{fs:9.5,mono:1,c:"var(--mu)",cls:"h52"})+T(116,Y(100)-5,"100 L",{fs:9.5,mono:1,c:"var(--mu)",cls:"h52"});
 g+=T(X(0),189,"0",{fs:9.5,mono:1,c:"var(--mu)"})+T(X(5),189,"5 min",{fs:9.5,mono:1,c:"var(--mu)"})+T(X(10)+4,189,"10 min",{a:"end",fs:9.5,mono:1,c:"var(--mu)"});
 g+=T(50,191,"barrel cut open",{fs:9,c:"var(--mu)"});
 return `<svg viewBox="0 0 300 196" data-nt="1">${S.body()}${s}<g data-line="skip">${g}</g></svg>`});
J("rate278","none: a tap filling an open barrel; the model is a steady flow rate, with no loads or supports");

/* ===== graph278: a walk and its distance-time graph =====
   Street: a slab 64 m long with a steel post every 10 m (numbers under it), the walker (blue, not to scale: about 7.5 m tall,
   as the 2D figure) at distance d, a green start mark at d0. The legs swing with the 2D picture's timing (each leg is
   its own small scene so it can turn about the hip). The graph underneath, with its drag strip, is the old one.
   The picture does not turn when dragged (the scene's yaw and pitch cancel K3's drag state): a drag on the graph must
   only set the time. data-k3 stays on the svg so the label-tidy layers still see the graph's lines. Units: 1 = 1 m. */
K3.pic("graph278",(v,r)=>{
 const d0=+v.d0,sp=+v.v,t=+v.t,d=d0+sp*t,P=Math.min(1.6,Math.max(.4,1.6/Math.max(sp,.01))),go=sp>0,mv=go&&!v.still;
 /* day-spin: locked ({lock:true}: no orbit mark, no drag) instead of cancelling the drag state here, which still showed the orbit mark on a picture that never turned */
 const opt={W:300,H:214,s:4.3,at:[30,0,0],yaw:9,pitch:14,d:0,cx:150,cy:53,line:true,nt:true,lock:true},S=K3.scene(opt),wz=.7;
 S.box([30,-.25,0],[64,.5,6],{c:"alu",ds:"contact:walker",ew:.9});
 for(let q=0;q<=60;q+=10){S.cyl([q,0,-2.2],[q,3.2,-2.2],.42,{c:"steel",zb:8,ew:.9},{n:14});
  S.label([q,-.5,3],q==60?"60 m":String(q),{dy:18,fs:9,mono:1,c:"mu"})}
 S.label([d,7.5,wz],fx(d,1)+" m",{dy:-5,fs:11,mono:1,w:700,c:"orange"});
 /* the walker, drawn mid-stride: far leg, body, near leg (no arms: a thin limb across the body trips the depth check).
    The leg that starts forward swings back and returns (48 degrees about the hip, on screen); the other one does the
    opposite. Standing still: a small stance. */
 const wm={c:"blue",dp:"walker"},kF=K119(`0%{transform:rotate(0deg)}50%{transform:rotate(48deg)}100%{transform:rotate(0deg)}`),
  kK=K119(`0%{transform:rotate(0deg)}50%{transform:rotate(-48deg)}100%{transform:rotate(0deg)}`);
 const inner=b=>b.replace(/^<g[^>]*>/,"").replace(/<\/g>$/,"");
 const limb=(top,bot,rad)=>{const L=K3.scene(opt);L.cyl(top,bot,rad,wm,{n:14});const h=S.P(top),k=bot[0]>top[0]?kF:kK;
  return mv?`<g class="m119" style="${TO119(f1(h[0]),f1(h[1]))}${k.st(P,"ease-in-out")}">${inner(L.body())}</g>`:inner(L.body())};
 const leg=(dz,sg)=>limb([d,3.1,wz+dz],[d+sg*(go?1.3:.9),0,wz+dz],.42);
 const B=K3.scene(opt);B.cyl([d,3.3,wz],[d,6,wz],.95,wm,{r2:.8,n:14});B.sphere([d,6.75,wz],.75,wm,16);
 const walker=(mv?`<style>${kF.css}${kK.css}</style>`:"")+leg(-.45,-1)+inner(B.body())+leg(.45,1);
 const mb=S.body(),kc=mb.indexOf("</g>");
 const e=S.P([d0,-.5,3]),flag=`<path d="M${f1(e[0])} ${f1(e[1]+1.5)}l-4.5 7h9Z" style="fill:var(--ok);stroke:none"/>`;
 /* the old 2D graph */
 const tX=q=>40+q*22,dY=q=>196-q*1.75;let s="";
 [20,40,60].forEach(q=>s+=Ln(40,dY(q),262,dY(q),"var(--line)",1));
 s+=Ln(tX(5),91,tX(5),196,"var(--line)",1)+Ln(tX(10),91,tX(10),196,"var(--line)",1);
 s+=Ln(40,91,40,196,"var(--mu)",1.2)+Ln(40,196,262,196,"var(--mu)",1.2);
 [0,20,40].forEach(q=>s+=T(35,dY(q)+3.5,String(q),{a:"end",fs:9.5,mono:1,c:"var(--mu)"}));s+=T(35,dY(60)+3.5,"60 m",{a:"end",fs:9.5,mono:1,c:"var(--mu)"});
 s+=T(tX(0),208,"0",{fs:9.5,mono:1,c:"var(--mu)"})+T(tX(5),208,"5",{fs:9.5,mono:1,c:"var(--mu)"})+T(tX(10),208,"10 s",{fs:9.5,mono:1,c:"var(--mu)"});
 s+=Ln(tX(0),dY(d0),tX(10),dY(d0+sp*10),"var(--blue)",2.6);
 const fw=t<=8,ta=fw?t:t-2,da=d0+sp*ta,tb=ta+2,db=da+2*sp;
 if(sp>0){s+=`<path d="M${f1(tX(ta))} ${f1(dY(da))}H${f1(tX(tb))}V${f1(dY(db))}" style="fill:none;stroke:var(--orange);stroke-width:1.6;stroke-linejoin:round"/>`;
  if(dY(da)-dY(db)>=13)s+=T(tX(tb)+5,(dY(da)+dY(db))/2+3.5,"+"+num2(2*sp)+" m",{a:"start",fs:9.5,mono:1,w:700,c:"var(--orange)"});
  if(dY(da)<=180)s+=T(tX(ta+1),dY(da)+12,"2 s",{fs:9.5,mono:1,w:700,c:"var(--orange)"})}
 else s+=T(tX(10),dY(d0)-7,"flat: standing still",{a:"end",fs:9.5,w:700,c:"var(--orange)"});
 s+=Ln(tX(t),dY(d),tX(t),196,"var(--orange)",1,"3 3")+Ln(40,dY(d),tX(t),dY(d),"var(--orange)",1,"3 3");
 s+=`<circle cx="${f1(tX(0))}" cy="${f1(dY(d0))}" r="4" style="fill:var(--ok);stroke:var(--s1);stroke-width:1.5"/>`;
 s+=`<circle cx="${f1(tX(t))}" cy="${f1(dY(d))}" r="5.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`;
 s+=`<rect x="34" y="84" width="234" height="118" data-drag278="t" data-x0="${tX(0)}" data-x1="${tX(10)}" data-v0="0" data-v1="10" style="fill:transparent;stroke:none;cursor:ew-resize;touch-action:none"/>`;
 return `<svg viewBox="0 0 300 214" data-k3="1" data-lock="1" data-nt="1">${mb.slice(0,kc)}${walker}</g>${mb.slice(kc+4)}${flag}<g data-line="skip">${s}</g></svg>`});
})();
