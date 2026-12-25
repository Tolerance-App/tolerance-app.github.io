/* d3/demos-statics4.js: line-style pictures, wave 6, Statics and Mechanics of materials (2026-12-13).
   See docs/LINE_STYLE.md and docs/LINE_WAVE6.md
   st-centroid  L, T or holed plate as a thick steel plate; the centroid is an orange dot with dashed guides to the edges.
   st-inertia   The four cross-sections as short steel bars seen end-on at an angle, dashed bending axis, the I bars kept.
   mo-mohr      Stress element turned through an angle, with the Mohr circle kept. */
(function(){
"use strict";
if(typeof K3!="object")return;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const TAU=Math.PI*2;
const fx=(x,d)=>{d=d==null?1:d;return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace("-","−")};
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sym() in d3/demos-statics.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
const J=(m,k)=>{try{K3.NEW[m].joints=k}catch(e){}};
function fit(opt,pts,mw,mh,tx,ty,smax){
 const S0=K3.scene(Object.assign({W:300,H:200},opt,{s:1,cx:0,cy:0}));let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 pts.forEach(p=>{const q=S0.P(p);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
 const s=Math.min(smax||50,mw/Math.max(1e-6,x1-x0),mh/Math.max(1e-6,y1-y0));
 return {s,S:K3.scene(Object.assign({W:300,H:200},opt,{s,cx:tx-s*(x0+x1)/2,cy:ty-s*(y0+y1)/2}))}}
const box8=(x0,x1,y0,y1,z0,z1)=>[x0,x1].flatMap(x=>[y0,y1].flatMap(y=>[z0,z1].map(z=>[x,y,z])));

/* ===== st-centroid: L, T or holed plate =====
   Plate 14 mm thick, drawn in millimetres. The hole is a background-coloured disc on the front face with its back rim (as mo-kt). */
K3.pic("st-centroid",(v,r)=>{try{
 const k=+v.k||0;let poly,W,Hh,A=0,Mx=0,My=0,hole=null,rs;
 if(k==0){W=v.foot;Hh=120;poly=[[0,0],[W,0],[W,20],[20,20],[20,120],[0,120]];rs=[[0,0,20,120],[20,0,W-20,20]]}
 else if(k==1){W=v.flg;Hh=100;const a=(W-20)/2;poly=[[a,0],[a+20,0],[a+20,80],[W,80],[W,100],[0,100],[0,80],[a,80]];rs=[[a,0,20,80],[0,80,W,20]]}
 else{W=200;Hh=100;poly=[[0,0],[W,0],[W,Hh],[0,Hh]];rs=[[0,0,200,100]];hole={c:[v.hx,50],d:40}}
 rs.forEach(([x,y,w,h])=>{const a=w*h;A+=a;Mx+=a*(x+w/2);My+=a*(y+h/2)});
 if(hole){const a=Math.PI*hole.d**2/4;A-=a;Mx-=a*hole.c[0];My-=a*hole.c[1]}
 const xb=Mx/A,yb=My/A,T0=22,zf=T0/2;
 const {S}=fit({W:300,H:212,at:[0,0,0],yaw:-32,pitch:25,d:0,line:true,nt:true},box8(-6,W+6,-22,Hh+4,-zf,zf),270,150,150,112,5);
 S.extrude(poly,T0,{c:"steel",dp:"plate"});
 if(hole){const NH=28,Rh=hole.d/2,rim=z=>[...Array(NH)].map((_,i)=>[hole.c[0]+Rh*Math.cos(i/NH*TAU),hole.c[1]+Rh*Math.sin(i/NH*TAU),z]);
  S.poly(rim(zf+.05),{c:"s1",role:0,dp:"plate",zb:3});
  const O=S.P([hole.c[0],hole.c[1],0]),dv=[S.P([hole.c[0]+1,hole.c[1],0])[2]-O[2],S.P([hole.c[0],hole.c[1]+1,0])[2]-O[2]],arc=[];
  for(let j=0;j<=NH;j++){const t=j/NH*TAU;if(-(Math.cos(t)*dv[0]+Math.sin(t)*dv[1])>0)arc.push([hole.c[0]+Rh*Math.cos(t),hole.c[1]+Rh*Math.sin(t),-zf])}
  if(arc.length>1)S.path(arc,"mu",1,null,{top:true})}
 const zt=zf+.4;
 S.line([0,-12,zt],[W,-12,zt],"mu",1,null,{top:true});S.line([0,-16,zt],[0,-8,zt],"mu",1,null,{top:true});S.line([W,-16,zt],[W,-8,zt],"mu",1,null,{top:true});
 S.label([W/2,-12,zt],fx(W,0)+" mm",{dx:0,dy:16,c:"mu",w:700,mono:1,fs:10.5});
 if(!v.q){S.line([xb,yb,zt],[xb,0,zt],"orange",1,"3 3",{top:true});S.line([xb,yb,zt],[0,yb,zt],"orange",1,"3 3",{top:true});S.dot([xb,yb,zt],5.5,"orange")}
 const names=["L: upright 20 × 120, foot 20 thick","T: web 20 × 80, flange 20 thick","plate 200 × 100, hole ⌀40"];
 return S.svg(TXT(4,12,names[k]+" (mm)","start","var(--mu)",700,10)+(v.q?"":`<text x="4" y="28" style="fill:var(--orange);font-size:11px;font-weight:700;stroke:none">● centroid (${fx(xb)}, ${fx(yb)}) mm</text>`))}catch(e){return ""}});
J("st-centroid","none: a flat plate in free space; the model is the centroid of its area, no supports or loads");

/* ===== st-inertia: four cross-sections ===== 
   Each section is a 40 mm long steel stub seen at an angle (the flat bar, the bar upright, the square, the I-section at half the scale,
   as the 2D picture), with the bending axis as an orange dashed line on the front face. The bars of I stay on the right. */
const SEC4=[["Flat bar",[[-40,-10,80,20]]],["Same bar upright",[[-10,-40,20,80]]],["Square",[[-20,-20,40,40]]],["I-section, 3800 mm²",[[-50,90,100,10],[-5,-90,10,180],[-50,-100,100,10]]]];
const SPOLY=[[[-40,-10],[40,-10],[40,10],[-40,10]],[[-10,-40],[10,-40],[10,40],[-10,40]],[[-20,-20],[20,-20],[20,20],[-20,20]],
 [[-50,100],[50,100],[50,90],[5,90],[5,-90],[50,-90],[50,-100],[-50,-100],[-50,-90],[-5,-90],[-5,90],[-50,90]]];
const I4=r=>r.reduce((s,[x,y,w,h])=>s+w*h**3/12+w*h*(y+h/2)**2,0);
K3.pic("st-inertia",(v,r)=>{try{
 /* b352: the stub is turned more face-on; a blue arrow on its front face runs from the bending axis to the outer edge (c, how far the area reaches),
    and the I bar for the chosen section grows to scale against the I-section (its value is written above the bars). */
 const k=+v.k||0,sc=k==3?.8:1.6,D=30,H=214,cx=92,cy=118;
 const S=K3.scene({W:300,H,s:sc,at:[0,0,0],yaw:-20,pitch:14,d:0,cx,cy,line:true,nt:true});
 S.extrude(SPOLY[k],D,{c:"steel",dp:"bar"});
 const rr=SEC4[k][1],ymax=Math.max(...rr.map(([x,y,w,h])=>y+h)),xr=Math.max(...rr.map(([x,y,w,h])=>x+w)),wid=k==3?62:k==0?56:k==1?30:36,zt=D/2+.5;
 S.line([-wid,0,zt],[wid,0,zt],"orange",1.6,"6 4",{top:true});
 S.dot([0,0,zt],3.2,"orange");
 if(!v.q){S.arrow([xr+10,0,zt],[xr+10,ymax,zt],"blue",{w:2.2});S.label([Math.max(xr+10,wid)+4,ymax,zt],"c "+ymax+" mm",{dx:6,dy:-7,a:"start",c:"blue",w:700,fs:10.5})}
 const max=I4(SEC4[3][1]),Ik=I4(rr),A=rr.reduce((s,[x,y,w,h])=>s+w*h,0);let bars="";
 SEC4.forEach(([n,q],i)=>{const y=70+i*36,w=Math.max(2,84*I4(q)/max),on=i==k;
  bars+=TXT(198,y,n,"start",on?"var(--blue)":"var(--mu)",on?700:500,10)+`<rect x="198" y="${y+5}" width="${w.toFixed(1)}" height="9" rx="2" style="fill:color-mix(in srgb,${on?"var(--blue)":"var(--mu)"} ${on?55:30}%,transparent);stroke:${on?"var(--blue)":"var(--mu)"};stroke-width:${on?1.4:.8}"/>`});
 const head=TXT(198,30,"I = "+(Ik/1e6).toFixed(3)+" ×10⁶ mm⁴","start","var(--blue)",700,10.5)+TXT(198,44,"A = "+A+" mm²","start","var(--mu)",700,10);
 return S.svg(TXT(4,12,"cross-section · bending about the dashed line","start","var(--mu)",700,10)+`<g data-line="skip">${head}${bars}</g>`)}catch(e){return ""}});
J("st-inertia","none: a free section stub; the model is the second moment of area of its cross-section, no supports or loads");

/* ===== mo-mohr: stress element turned through an angle =====
   A 48 mm steel block (thickness 30) turned about z by theta (counterclockwise). Normal stress arrows on the turned faces: blue on the
   x' faces, green on the y' faces, pointing out for tension and in for compression (as the 2D arrows). The Mohr circle and the
   readout lines stay as the 2D demo drew them. */
const DEG=Math.PI/180;
K3.pic("mo-mohr",(v,r)=>{try{
 const C=(v.sx+v.sy)/2,Dd=(v.sx-v.sy)/2,R=Math.hypot(Dd,v.t),c2=Math.cos(2*v.th*DEG),s2=Math.sin(2*v.th*DEG),sx=C+Dd*c2+v.t*s2,sy=2*C-sx,tt=-Dd*s2+v.t*c2,s1=C+R,s2p=C-R;
 const a=v.th*DEG,s=15,TH=20,H=192;   /* b392: a smaller element, so four standard arrows (39 px at least) fit round it */
 const S=K3.scene({W:300,H,s:1.25,at:[0,0,0],yaw:-18,pitch:16,d:0,cx:78,cy:78,line:true,nt:true});
 S.extrude([[-s,-s],[s,-s],[s,s-6],[s-6,s],[-s,s]],TH,{c:"steel",dp:"element",tf:K3.tf([0,0,0],0,0,v.th)});   /* one corner (x′+, y′+) is cut, so the turned square cannot pass for the unturned one */
 const Pw=(x,y)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),0];
 const arrow=(nx,ny,val,col)=>{if(Math.abs(val)<.5)return;const L=8+Math.min(18,Math.abs(val)*.16),i=Pw(nx*(s+2),ny*(s+2)),o=Pw(nx*(s+2+L),ny*(s+2+L));val>0?S.arrow(i,o,col,{w:2.8,head:8}):S.arrow(o,i,col,{w:2.8,head:8})};
 arrow(1,0,sx,"blue");arrow(-1,0,sx,"blue");arrow(0,1,sy,"ok");arrow(0,-1,sy,"ok");
 /* the turned axes drawn on the front face, so the turn reads even though a square looks the same every 90 degrees */
 [[1,0,"blue","x\u2032"],[0,1,"ok","y\u2032"]].forEach(([ux,uy,col])=>{const z=TH/2+.5,p0=Pw(0,0),p1=Pw(ux*s*.62,uy*s*.62);p0[2]=z;p1[2]=z;S.arrow(p0,p1,col,{tick:1,behind:"hide"});});
 let g=`<g data-line="skip">`;
 const mx=212,my=96,k=Math.min(.9,64/Math.max(R,1),76/Math.max(Math.abs(C)+R,1)),X=u=>mx+(u-C)*k,Y=u=>my-u*k;
 const ln=(x0,y0,x1,y1,c,w,d)=>`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}" style="fill:none;stroke:${c};stroke-width:${w}${d?";stroke-dasharray:"+d:""}"/>`;
 const cc=(x,y,rr,f,st)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" style="fill:${f};stroke:${st};stroke-width:${f=="none"?2:1.5}"/>`;
 g+=ln(X(0),30,X(0),166,"var(--mu)",1,"4 3")+TXT(X(0)+4,40,"τ","start","var(--mu)",600,10)+ln(130,my,296,my,"var(--mu)",1.2)+TXT(296,my-6,"σ","end","var(--mu)",600,10);
 g+=cc(X(C),my,Math.max(1,R*k),"none","var(--blue)")+ln(X(sx),Y(tt),X(sy),Y(-tt),"var(--orange)",1.6);
 g+=cc(X(sx),Y(tt),5,"var(--blue)","var(--s1)")+cc(X(sy),Y(-tt),5,"var(--ok)","var(--s1)")+cc(X(s1),my,3.5,"var(--tx)","var(--s1)")+cc(X(s2p),my,3.5,"var(--tx)","var(--s1)");
 g+=TXT(212,184,sb("σ","1",10.5," = "+fx(s1)+", ")+sb("σ","2",10.5," = "+fx(s2p)),"middle","var(--tx)",700,10.5)+TXT(212,20,"τ up for the x face","middle","var(--mu)",600,10)+`</g>`;
 const tx=(y,t,c)=>`<text x="4" y="${y}" style="fill:${c};font-size:11px;font-weight:700;stroke:none">${t}</text>`;
 return S.svg(TXT(4,12,"element turned θ = "+v.th+"°","start","var(--mu)",700,10)+tx(152,"x′ face: "+fx(sx)+" MPa","var(--blue)")+tx(168,"y′ face: "+fx(sy)+" MPa","var(--ok)")+tx(184,"shear: "+fx(tt)+" MPa","var(--orange)")+(v.q?"":g))}catch(e){return ""}});
J("mo-mohr","none: a free stress element; the model is a plane stress state turned through an angle, no supports");
})();
