/* d3/demos-design.js: line-style pictures, wave 6, Design review (2026-12-13). See docs/LINE_STYLE.md and docs/LINE_WAVE6.md
   obracket  L-shaped aluminium bracket clamped at the left, load at the tip of the upright, orange hot spot at the sharp inside corner.
   cast      A casting section (thin wall and a thick boss) with the freeze-time graph kept.
   trace     A copper trace on a board with its heating, width and copper weight. */
(function(){
"use strict";
if(typeof K3!="object")return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fx=(x,d)=>{d=d==null?1:d;return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace("-","−")};
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
function fit(opt,pts,mw,mh,tx,ty,smax){
 const S0=K3.scene(Object.assign({W:300,H:200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:300,H:200},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}}
const box8=(x0,x1,y0,y1,z0,z1)=>[x0,x1].flatMap(x=>[y0,y1].flatMap(y=>[z0,z1].map(z=>[x,y,z])));


/* small 2D plot (kept graphs are redrawn by hand, as the 2D frame is not reachable from here): axes, grid, labels. o:{xr,yr,xs,ys,top,h,xl,yl,xd,yd} */
function frame(o){const L=40,R=290,Tp=o.top,h=o.h,X=q=>L+(R-L)*(q-o.xr[0])/(o.xr[1]-o.xr[0]),Y=q=>Tp+h-h*(q-o.yr[0])/(o.yr[1]-o.yr[0]);
 let g=`<path d="M${L} ${Tp}V${Tp+h}H${R}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`;
 for(let q=o.yr[0];q<=o.yr[1]+1e-9;q+=o.ys)g+=`<path d="M${L-3} ${Y(q).toFixed(1)}H${R}" style="fill:none;stroke:var(--line);stroke-width:.6"/>`+TXT(L-6,Y(q)+3,fx(q,o.yd||0),"end","var(--mu)",600,9);
 for(let q=o.xr[0];q<=o.xr[1]+1e-9;q+=o.xs)g+=TXT(X(q),Tp+h+12,fx(q,o.xd||0),"middle","var(--mu)",600,9);
 return {g:g+TXT((L+R)/2-10,Tp+h+25,o.xl,"middle","var(--mu)",600,9)+TXT(L,Tp-6,o.yl,"start","var(--mu)",600,9),X,Y}}

/* ===== obracket: sharp inside corner =====
   The 2D picture's L (horizontal arm left, upright right, inside corner at (200,120) with a fillet of radius 11 px per mm), as an
   aluminium plate 36 thick, its left end going into a hatched wall. An orange line follows the fillet on the front face (heavier for
   a higher Kt) and an orange arrow pushes on the tip of the upright. Kt and the peak stress are written as in 2D. */
K3.pic("obracket",(v,r)=>{try{
 const rr=+v.r,d=+v.d,sn=+v.sn,Kt=1+2*Math.sqrt(d/rr),pk=Kt*sn,lim=96;
 const rp=Math.max(1.5,rr*11),X=x=>x-160,Y=y=>100-y,TH=36,zf=TH/2;
 const xc=200,L=16,Rr=304,T0=14,B=176,yc=94+6.5*d;   /* notch depth d: the upright stands d x 6.5 px higher above the arm top (d = 4 draws the original shape) */
 const arc=[];for(let i=0;i<=12;i++){const a=i/12*Math.PI/2;arc.push([xc-rp+rp*Math.cos(a),yc-rp+rp*Math.sin(a)])}
 const poly=[[L,B],[Rr,B],[Rr,T0],[xc,T0],...arc,[L,yc]].map(p=>[X(p[0]),Y(p[1])]);
 const H=222;
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-30,pitch:20,d:0,line:true,nt:true},box8(X(L-20),X(Rr+30),Y(B),Y(T0),-zf,zf),268,152,150,118,4);
 S.wall([X(L-8),Y((yc+B)/2),0],[16,Math.max(70,B-yc+30),TH+10],"bracket",{face:"+x",zb:-100});
 S.box([X(L-3),Y((yc+B)/2),0],[12,B-yc,TH],{c:"alu",dp:"bracket",zb:-200});
 S.extrude(poly,TH,{c:"alu",dp:"bracket"});
 const ar=arc.map(p=>[X(p[0]),Y(p[1]),zf+.4]);
 S.path(ar,"orange",cl(1.5+Kt*.5,2,6),null,{top:true});
 S.line([ar[6][0],ar[6][1],-zf],[ar[6][0],ar[6][1],zf],"orange",cl(1.2+Kt*.25,1.6,3.4),null,{top:true,behind:"hide"});
 S.arrow([X(Rr+34),Y(T0+22),0],[X(Rr+2),Y(T0+22),0],"orange",{w:3,head:9});
 const hx=X(xc-rp+rp*Math.cos(Math.PI/4)),hy=Y(yc-rp+rp*Math.sin(Math.PI/4));
 S.label([hx,hy,zf],"r = "+rr.toFixed(2)+" mm",{dx:-62,dy:-70,a:"middle",c:"mu",w:700,mono:1,fs:10.5,lead:true});
 const ok=pk<=lim;
 return S.svg(TXT(8,22,"Kt ≈ "+Kt.toFixed(2),"start","var(--tx)",700,11)+TXT(8,38,"peak ≈ "+Math.round(pk)+" MPa","start","var(--orange)",700,11)+TXT(8,H-8,ok?"below the fatigue limit (96 MPa)":"above the limit: expect cracking","start",ok?"var(--ok)":"var(--bad)",700,10))}catch(e){return ""}});
J("obracket","");try{delete K3.NEW.obracket.joints}catch(e){}

/* ===== cast: a thin wall and a thick boss freezing =====
   Aluminium casting at 2 mm per unit: a thin plate (thickness tw) with a round boss (diameter t) standing on it. The boss is orange
   (still liquid when the wall has frozen); the freeze-time curve is redrawn under the picture. */
K3.pic("cast",(v,r)=>{try{
 const t=+v.t,tw=+v.tw,H=300,PL=120,PD=60,BH=28,k=(t/tw)**2;
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-28,pitch:22,d:0,line:true,nt:true},box8(-PL/2,PL/2,-tw-2,BH+2,-PD/2,PD/2),272,120,150,88,4);
 S.box([0,-tw/2,0],[PL,tw,PD],{c:"alu",dp:"wall"});
 S.cyl([0,0,0],[0,BH,0],t/2,{c:"orange",dp:"boss",role:30},{n:20});
 S.label([-PL/2,-tw/2,PD/2],"thin wall "+fx(tw,1)+" mm",{dx:-4,dy:26+tw*2.4,a:"start",c:"mu",w:700,mono:1,fs:10});
 const F=frame({xr:[2,40],yr:[0,Math.max(10,Math.ceil((40/tw)**2/4)*4)],xs:10,ys:Math.max(10,Math.ceil((40/tw)**2/4)*4)/4,top:176,h:96,xl:"section thickness (mm)",yl:"freeze time relative to the thin wall"});
 let p="";for(let i=0;i<=60;i++){const x=2+38*i/60;p+=(i?"L":"M")+F.X(x).toFixed(1)+" "+F.Y((x/tw)**2).toFixed(1)}
 const g=F.g+`<path d="${p}" style="fill:none;stroke:var(--blue);stroke-width:2.2"/><circle cx="${F.X(t).toFixed(1)}" cy="${F.Y(k).toFixed(1)}" r="4.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`;
 return S.svg(TXT(8,16,"boss "+fx(t,0)+" mm · freezes "+fx(k,k<10?1:0)+"× later than the wall","start","var(--orange)",700,10.5)+`<g data-line="skip">${g}</g>`)}catch(e){return ""}});
J("cast","none: a casting section free in space; the model is freeze time ~ (volume/area)^2, no supports or loads");

/* ===== trace: a PCB trace heating =====
   Board slab (iron) with a copper trace across it (width and height follow w and the copper weight, exaggerated: 1 unit = 12 mil
   wide). Blue arrow = the current, orange arrows rise off the trace (longer and wider for a bigger rise). The rise-against-width
   curve is redrawn under the picture and kept. */
K3.pic("trace",(v,r)=>{try{
 const I=+v.I,w=+v.w,oz=+v.oz,dT=Math.pow(I/(.048*Math.pow(w*1.37*oz,.725)),1/.44),H=314;
 const wu=cl(w/12,2.6,26),hu=1.6+oz*1.6,BL=170,BW=72,BT=8;
 const {S}=fit({W:300,H,at:[0,0,0],yaw:-30,pitch:24,d:0,line:true,nt:true},box8(-BL/2,BL/2,-BT,hu+52,-BW/2,BW/2),282,124,150,88,4);
 S.box([0,-BT/2,0],[BL,BT,BW],{c:"iron",dp:"board"});
 S.box([0,hu/2,0],[BL,hu,wu],{c:"copper",dp:"trace"});
 const aL=8+Math.min(40,dT*.4),aw=cl(1.6+dT/40,1.8,5);
 if(dT>.5)[-54,-18,18,54].forEach(x=>S.arrow([x,hu+3,0],[x,hu+3+aL,0],"orange",{flow:aw,head:6+aw*.7}));
 S.arrow([-70,.4,wu/2+9],[70,.4,wu/2+9],"blue",{w:2.4,head:8});
 const F=frame({xr:[0,300],yr:[0,150],xs:100,ys:50,top:176,h:96,xl:"trace width (mil)",yl:"temperature rise (°C)"});
 let p="",pen=false;for(let i=0;i<=80;i++){const x=5+295*i/80,y=Math.pow(I/(.048*Math.pow(x*1.37*oz,.725)),1/.44);
  if(y>150){pen=false;continue}p+=(pen?"L":"M")+F.X(x).toFixed(1)+" "+F.Y(y).toFixed(1);pen=true}   /* the curve stops where it leaves the chart (not clipped flat) */
 const g=F.g+`<path d="${p}" style="fill:none;stroke:var(--blue);stroke-width:2.2"/><circle cx="${F.X(w).toFixed(1)}" cy="${F.Y(Math.min(150,dT)).toFixed(1)}" r="4.5" style="fill:${dT>150?"var(--s1)":"var(--orange)"};stroke:${dT>150?"var(--orange)":"var(--s1)"};stroke-width:1.5"/>`+(dT>150?TXT(F.X(w)+(F.X(w)>180?-8:8),F.Y(150)+12,"↑ off the chart: "+fx(dT,0)+" °C",F.X(w)>180?"end":"start","var(--orange)",700,9.5):"");
 const ty=TXT(8,16,"rise ≈ "+fx(dT,dT<10?1:0)+" °C","start","var(--orange)",700,11)+TXT(8,32,"I = "+fx(I,1)+" A · w = "+w+" mil · "+fx(oz,1)+" oz copper","start","var(--mu)",600,10);
 return S.svg(ty+`<g data-line="skip">${g}</g>`)}catch(e){return ""}});
J("trace","none: a copper trace lying on a board; the model is the IPC-2221 temperature-rise rule, no supports or loads");
})();
