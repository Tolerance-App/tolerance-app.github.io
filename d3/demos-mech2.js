/* d3/demos-mech2.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   beamsec    Cantilever with the chosen section (rect / flat / round / tube), tip load, deflection x12, neutral axis on the tip face.
   shaft110   Short steel shaft in torsion: end face banded by shear stress (tint grows with r), tau-r profile kept beside it.
   bolt47     Bolt and clamped members as two coil springs between two platens, force-vs-P graph kept below.
   pinshear   Lap joint, single or double shear: plates, pin, shear planes marked, load arrows.
   beamshear  Beam stub seen on its end face: bands tinted by transverse shear, tau(y) profile kept beside it.
   piston     Cylinder of gas and piston: gas tinted by heat, pressure arrow, heat arrow, p-V work area kept.
   Helpers here (could move to the kit): TXT, sweep stations for a bent bar. */
(function(){
"use strict";
if(typeof K3!="object")return;
const R=Math.PI/180,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fx=(x,d)=>(+x).toFixed(d==null?1:d);
const sgn=v=>typeof sig=="function"?sig(v):String(Math.round(v*100)/100);
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${fx(x)}" y="${fx(y)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
const DASHDOT="9 2.5 1.5 2.5";

/* ===== beamsec: same tip load, length and material, four sections (line style) =====
   Blue beam (the thing asked about) built into a hatched wall; its tip face shows the section and the dash-dot neutral axis.
   Deflection is drawn x12 (as in the 2D picture, capped), the dashed line is the undeflected axis. Orange arrow = tip load. */
K3.pic("beamsec",(v,r)=>{
 const k=+v.sec,P=+v.P,Lm=v.L*1e3,E=v.E*1e3,ks=1.2;
 const sd=k==1?{w:20,h:40,rd:0}:k==2?{w:40,h:20,rd:0}:k==3?{D:20,rd:1}:{D:25,di:15,rd:1};
 const I=k==1?20*40**3/12:k==2?40*20**3/12:k==3?Math.PI*20**4/64:Math.PI*(25**4-15**4)/64;
 const d=P*Lm**3/(3*E*I),dv=Math.min(d*12,80),Lp=70+100*(v.L-.2)/.8;
 const S=K3.scene({W:300,H:180,s:1,at:[0,0,0],yaw:-30,pitch:14,d:0,cx:40,cy:58,nt:true,line:true});
 const h2=sd.rd?sd.D*ks/2:sd.h*ks/2,w2=sd.rd?sd.D*ks/2:sd.w*ks/2;
 /* stations along the bent axis: y = -dv u^2 (3-u)/2 (tip-load cantilever shape), 12 steps */
 const NS=sd.rd?8:12,st=[];for(let i=0;i<=NS;i++){const u=i/NS,Y=-dv*u*u*(3-u)/2,sl=-dv*(6*u-3*u*u)/2/Lp;st.push({X:u*Lp,Y,a:Math.atan(sl)})}
 const pt=(s,sy,sz)=>[s.X-Math.sin(s.a)*sy,s.Y+Math.cos(s.a)*sy,sz];
 const mat={c:"blue",dp:"beam"};
 const sheet=(fn,nv)=>S.surf((u,t)=>{const s=st[Math.round(u*NS)],q=fn(t);return pt(s,q[0],q[1])},NS,nv,mat);
 /* wall: hatched block, the bar's stub runs 12 into it */
 if(sd.rd)S.cyl([-12,0,0],[0,0,0],h2,{c:"blue",dp:"beam",zb:-200},{n:14});else S.box([-6,0,0],[12,h2*2,w2*2],{c:"blue",dp:"beam",zb:-200});
 S.wall([-17,-36,0],[34,132,78],"beam",{zb:-100});
 if(sd.rd){
  sheet(t=>[h2*Math.cos(t*2*Math.PI),w2*Math.sin(t*2*Math.PI)],14);
  const e=st[NS];
  if(sd.di){const ri=sd.di*ks/2;
   sheet(t=>[ri*Math.cos(t*2*Math.PI),ri*Math.sin(t*2*Math.PI)],14);
   S.surf((u,t)=>{const rr=ri+(h2-ri)*u;return pt(e,rr*Math.cos(t*2*Math.PI),rr*Math.sin(t*2*Math.PI))},1,14,{c:"blue",dp:"beam",zb:2})}
  else{const cap=[];for(let i=0;i<14;i++){const a=i/14*2*Math.PI;cap.push(pt(e,h2*Math.cos(a),w2*Math.sin(a)))}S.poly(cap,{c:"blue",dp:"beam",zb:2})}
 }else{
  sheet(t=>[h2,-w2+2*w2*t],1);sheet(t=>[-h2,-w2+2*w2*t],1);sheet(t=>[h2-2*h2*t,w2],1);sheet(t=>[h2-2*h2*t,-w2],1);
  const e=st[NS];S.poly([pt(e,h2,-w2),pt(e,h2,w2),pt(e,-h2,w2),pt(e,-h2,-w2)],{c:"blue",dp:"beam",zb:2})}
 /* undeflected axis (dashed) and the neutral axis across the tip face (dash-dot) */
 S.path([[0,0,w2+.4],[Lp,0,w2+.4]],"mu",1.1,"4 4",{top:1});
 const e=st[NS];S.path([pt(e,0,-w2*1.08),pt(e,0,w2*1.08)],"tx",.9,DASHDOT,{top:1});
 /* tip load P (orange), pressing down on the top of the tip */
 const ty=e.Y+h2;S.arrow([Lp,ty+30,0],[Lp,ty+3,0],"orange",{w:2.6});
 S.label([Lp,ty+30,0],"P = "+P+" N",{dx:8,dy:-10,a:"start",c:"orange",w:700,fs:10.5});
 S.label(pt(e,0,w2),"neutral axis",{dx:40,dy:-4,a:"start",c:"mu",w:700,fs:10,lead:true});
 
 return S.svg(TXT(292,14,(sd.rd?(sd.di?"OD 25, ID 15 mm":"Ø20 mm"):"b "+sd.w+" × h "+sd.h+" mm"),"end","var(--blue)",700,10.5)+TXT(8,174,"δ drawn ×12 · "+sgn(d)+" mm","start","var(--mu)",600,10))});

/* ===== shaft110: stress across a twisted shaft (line style) =====
   A short steel shaft (bored when the Bore slider is above 0) with orange torque arcs at both ends. Its end face is cut into
   8 rings tinted in blue by shear stress, tau = T r / J, so the tint grows in a straight line with r; the tau-r profile is
   kept beside it. Same numbers as the 2D picture (tau_max, allowable line, colour scale tk = max(tau_max, allowable/0.75)). */
K3.pic("shaft110",(v,r)=>{
 const Tq=v.P*1000/(2*Math.PI*v.n/60),d=+v.d,k=v.q/100,di=d*k,J=Math.PI*(d**4-di**4)/32,tm=Tq*1000*(d/2)/J,ti=tm*k,ta=+v.ta;
 const tk=Math.max(tm,ta),Rs=26+17*(cl(d,10,100)-10)/90,Ls=52,ri=Rs*k,NB=8;
 const S=K3.scene({W:300,H:200,s:1,at:[0,0,0],yaw:-58,pitch:10,d:0,cx:90,cy:94,nt:true,line:true});   /* b392: a little smaller and further in, so the curl's ring (shaft radius + clearance) stays in the frame at d = 100 */
 const xe=Ls/2,A=(rr,t)=>[rr*Math.cos(t*2*Math.PI),rr*Math.sin(t*2*Math.PI)];
 /* steel body: smooth round outer wall (S.cyl, curve shade); a bored shaft also gets its bore wall and the far ring */
 S.cyl([-xe,0,0],[xe,0,0],Rs,{c:"steel",dp:"shaft"},{caps:false,n:32});
 if(k>0){S.cyl([-xe,0,0],[xe,0,0],ri,{c:"steel",dp:"shaft"},{caps:false,n:32});
  S.surf((u,t)=>{const a=A(ri+(Rs-ri)*u,t);return [-xe,a[0],a[1]]},1,32,{c:"steel",dp:"shaft"})}
 /* end face: rings tinted by tau at the ring's mid radius */
 for(let j=0;j<NB;j++){const f0=j/NB,f1=(j+1)/NB;if(f1<=k+1e-9)continue;const a0=Math.max(f0,k),fm=(a0+f1)/2,p=Math.round(7+38*Math.min(1,tm*fm/tk));
  S.surf((u,t)=>{const a=A(Rs*(a0+(f1-a0)*u),t);return [xe+.2,a[0],a[1]]},1,32,{c:"blue",dp:"shaft",role:p,ew:.01,zb:200})}
 const rim=[],rin=[];for(let i=0;i<=36;i++){const a=A(Rs,i/36),b=A(ri,i/36);rim.push([xe+.2,a[0],a[1]]);rin.push([xe+.2,b[0],b[1]])}
 S.path(rim,"blue",1.2,null,{top:1});if(k>0)S.path(rin,"blue",1.2,null,{top:1});
 /* torque: an arc wrapped round the shaft near each end (the same T both ends, opposite sense). 300° from the near
    side, round the back and back to the near side, so the arrowhead is in front; the kit leaves out the far half
    where the shaft covers it (rule 13; dashed read as clutter on a shaft this short). Near side = +z (a = 90°).
    Only the near end's ring is drawn: seen almost end-on the far ring landed on the near one (three arrowheads in a
    tangle, b350 review); the far end sits behind the shaft, so it is left out ("hiding … can be more informative"). */
 /* b392: the kit's curl (one arrow standard): tail fixed on the near side, the head end advances with T = P/ω over the sliders' own range, dashed behind the shaft */
 const arc=(x,s)=>{S.curl([x,0,0],[s,0,0],Rs+6,{v,val:q=>q.P*1000/(2*Math.PI*q.n/60)})};
 arc(xe-8,1);
 S.label([xe+12,0,Rs+7],"T = "+sgn(Tq)+" N·m",{dx:-6,dy:-72,a:"start",c:"orange",w:700,fs:10.5});
 /* kept tau-r profile (own drawing from the same numbers) */
 const O=176,cyp=150,Rp=92,top=Math.max(tm,ta)*1.15,X=t=>O+t/top*112,Yr=f=>cyp-Rp*f,M="var(--mu)";
 const ln=(x1,y1,x2,y2,c,w,da)=>`<path d="M${fx(x1)} ${fx(y1)}L${fx(x2)} ${fx(y2)}" style="fill:none;stroke:${c};stroke-width:${w}"${da?` stroke-dasharray="${da}"`:""}/>`;
 let g=ln(O,cyp,O,cyp-Rp-6,"var(--line)",1)+ln(O,cyp,290,cyp,"var(--line)",1)+TXT(O-4,cyp-Rp/2+3,"r","end",M,600,9)+TXT(290,cyp+12,"τ (MPa)","end",M,600,9)+TXT(O,cyp+12,"0","middle",M,600,9);
 g+=`<path d="M${fx(X(0))} ${fx(Yr(k))}L${fx(X(ti))} ${fx(Yr(k))}L${fx(X(tm))} ${fx(Yr(1))}L${fx(X(0))} ${fx(Yr(1))}Z" style="fill:color-mix(in srgb,var(--blue) 14%,var(--s1));stroke:none"/>`;
 g+=ln(X(ti),Yr(k),X(tm),Yr(1),"var(--blue)",2.6);
 g+=ln(X(ta),cyp+4,X(ta),Yr(1)-4,"var(--orange)",1.4,"5 4")+TXT(cl(X(ta),200,262),cyp+24,"allowable "+sgn(ta),"middle","var(--orange)",600,9);
 /* night read: the τmax label is centred over its point unless that puts it on the dashed allowable line (ta 20 put "17.2
    MPa" on it); then it sits beside the line, on the point's side when it fits (5.6 units a character, 6 clear of the line) */
 {const lt=sgn(tm)+" MPa",hw=lt.length*2.8,xa=X(ta);let lx=cl(X(tm),200,262),la="middle";
  if(Math.abs(lx-xa)<hw+6){const rt=xa+6,lf=xa-6,okR=rt+2*hw<=298,okL=lf-2*hw>=O+4;
   if((tm>ta&&okR)||!okL){lx=rt;la="start"}else{lx=lf;la="end"}}
  g+=`<circle cx="${fx(X(tm))}" cy="${fx(Yr(1))}" r="4" style="fill:var(--blue)"/>`+TXT(lx,Yr(1)-8,lt,la,"var(--tx)",600,9.5)}
 if(k>=.3)g+=TXT(X(ti)+6,Yr(k)+13,sgn(ti),"start",M,600,9);
 return S.svg('<g data-line="skip">'+g+'</g>'+TXT(8,192,"end face: stronger tint = more shear stress (0 at the centre)","start","var(--mu)",500,9.5))});
try{K3.NEW.shaft110.joints="none: a short free length of shaft with only the torque T on it; the model has no supports"}catch(e){}

/* ===== bolt47: load sharing in a bolted joint, drawn as the two-spring model (line style) =====
   Two platens (the clamped plates, aluminium) joined by two coil springs: the bolt (blue, stiffness kb, in tension) and the
   clamped members (steel, km, in compression). Orange arrows = external load P pulling the platens apart. Spring wire grows with
   stiffness; the dashed ticks mark each spring's free length, so a stretched bolt and a squeezed member read directly.
   Lengths are exaggerated and the graph of both forces against P is kept below.
   Same numbers as the 2D picture: C = kb/(kb+km), separation load Fi/(1-C).
   Night r3 (Seth, build 53: "plates do not move with Preload"): the gap between the plates is now the clamped members'
   squeezed length, Lm0 - dm, so more preload pulls the plates together (it used to push them apart, because the gap was the
   bolt's stretched length). dm = member squeeze Fm/km at 700 px per mm, db = bolt stretch Fb/kb at 300 px per mm, each eased
   to a cap (26 px) so they stay on the card; once the plates open the coil keeps its free length and the gap grows with the
   bolt's extra stretch (P - Ps)/kb. Dashed ticks: the coil's free length (above the top plate) and the bolt's unstretched
   length (on the shank). Drawing only: no number changed. */
K3.pic("bolt47",(v,r)=>{
 const C=v.kb/(v.kb+v.km),Ps=v.Fi/(1-C),sep=v.P>=Ps,Fb=sep?v.P:v.Fi+C*v.P,Fm=sep?0:v.Fi-(1-C)*v.P;
 const ease=(mm,s,cap)=>cap*(1-Math.exp(-Math.max(0,mm)*s/cap));
 const ph=220,H=308,Lm0=74,dm=ease(Fm/v.km,700,26),db=ease(Fb/v.kb,300,26),gap=sep?ease((v.P-Ps)/v.kb,300,10):0,G=Lm0-dm+gap,Lc=Lm0-dm;
 const S=K3.scene({W:300,H,s:.9,at:[0,52,0],yaw:-26,pitch:16,d:0,cx:150,cy:106,nt:true,line:true});   /* b392: a little smaller and 50 px taller, so the four P arrows (39 px at least) clear the caption and the graph */
 const tb=7,xb=-28,xm=30;
 /* plates (aluminium) and the real bolt between them (blue; shank radius grows with kb); the clamped members as a steel coil */
 S.box([0,-tb/2,0],[140,tb,46],{c:"alu",dp:"plate-bottom",ds:"bolted:bolt"});
 S.box([0,G+tb/2,0],[140,tb,46],{c:"alu",dp:"plate-top",ds:"bolted:bolt"});
 const rb=2+5.5*Math.sqrt(v.kb/1000);
 S.cyl([xb,.12,0],[xb,G-.12,0],rb,{c:"blue",dp:"bolt",zb:10},{n:14});
 S.cyl([xb,G+tb,0],[xb,G+tb+6,0],11,{c:"blue",dp:"bolt",zb:30},{n:6,hex:1});S.cyl([xb,-tb-6,0],[xb,-tb,0],11,{c:"blue",dp:"bolt",zb:-30},{n:6,hex:1});
 const coil=(cx0,rc,w,col)=>{const N=36,pts=[];for(let i=0;i<=N;i++){const a=i/9*2*Math.PI;pts.push([cx0+rc*Math.sin(a),i/N*Lc,rc*Math.cos(a)])}
  S.path(pts.slice(0,19),col,w,null);S.path(pts.slice(18),col,w,null)};
 coil(xm,8+6*Math.sqrt(v.km/3000),1+3.4*Math.sqrt(v.km/3000),"steel");
 /* free lengths: the coil's (fixed) and the bolt's unstretched length */
 const tick=(x,y,c)=>S.path([[x-24,y,20],[x+24,y,20]],c,1,"3 3",{top:1});
 tick(xm,Lm0,"mu");S.path([[xb-12,G-db,20],[xb+12,G-db,20]],"mu",1,"3 3",{top:1});
 /* external load P pulls the platens apart */
 if(v.P>0){const L=6+v.P/6;[-58,58].forEach(x=>{S.arrow([x,G+tb,0],[x,G+tb+L,0],"orange",{fix:"tail"});S.arrow([x,-tb,0],[x,-tb-L,0],"orange",{fix:"tail"})});
  S.label([-58,G+tb+L,0],"P = "+v.P+" kN",{dx:-13,dy:4,a:"end",c:"orange",w:700,fs:10.5})}
 S.label([xb,G*.5,-9],"bolt "+sgn(Fb)+" kN",{dx:-34,dy:0,a:"end",c:"blue",w:700,fs:10.5});
 S.label([xm,G*.5,13],"clamp "+sgn(Fm)+" kN",{dx:118,dy:0,a:"end",c:"mu",w:700,fs:10.5});
 /* kept graph: bolt force and clamp force against P */
 const gx=20,gy=ph+14,gw=266,gh=54,mx=Math.max(60,Fb,v.Fi)*1.05,X=p=>gx+gw*p/60,Yf=f=>gy+gh-gh*Math.min(1,f/mx);
 let pb="",pm="";for(let q=0;q<=60;q++){const s2=q>=Ps,b=s2?q:v.Fi+C*q,m=s2?0:v.Fi-(1-C)*q;pb+=(q?"L":"M")+fx(X(q))+" "+fx(Yf(b));pm+=(q?"L":"M")+fx(X(q))+" "+fx(Yf(m))}
 const ln=(x1,y1,x2,y2,c,w,da)=>`<path d="M${fx(x1)} ${fx(y1)}L${fx(x2)} ${fx(y2)}" style="fill:none;stroke:${c};stroke-width:${w}"${da?` stroke-dasharray="${da}"`:""}/>`;
 let g=ln(gx,gy+gh,gx+gw,gy+gh,"var(--line)",1)+ln(gx,gy,gx,gy+gh,"var(--line)",1)+(Ps<=60?ln(X(Ps),gy,X(Ps),gy+gh,"var(--fa)",1,"3 3"):"")+
  `<path d="${pb}" style="fill:none;stroke:var(--orange);stroke-width:2"/><path d="${pm}" style="fill:none;stroke:var(--blue);stroke-width:2"/>`+ln(X(v.P),gy,X(v.P),gy+gh,"var(--tx)",1.2)+
  TXT(gx+gw,gy+gh+13,"external load P (kN), 0–60","end","var(--mu)",600,10)+TXT(gx+4,gy+8,"force","start","var(--mu)",600,10)+
  TXT(gx+gw-4,gy+10,"bolt","end","var(--orange)",700,10)+TXT(gx+gw-4,gy+22,"clamp","end","var(--blue)",700,10);
 return S.svg('<g data-line="skip">'+g+'</g>'+TXT(8,14,sep?"plates open: bolt carries all of P":"clamped: "+sgn(C*v.P)+" kN of P goes to the bolt","start",sep?"var(--bad)":"var(--mu)",700,10)+TXT(292,28,"squeeze drawn exaggerated","end","var(--mu)",500,9.5))});

/* ===== pinshear: pin in single and double shear (line style) =====
   Lap joint of aluminium / steel plates held by a blue pin; orange arrows = the load F (F/2 on each outer plate in double shear).
   Dashed red rings on the pin mark the shear planes (1 or 2) where the plates slide on each other. Same numbers as the 2D
   picture: area n pi d^2/4, tau = F/A. Pin diameter drawn as 6 + 0.8 d px, as before. */
K3.pic("pinshear",(v,r)=>{
 const n=v.n==2?2:1,A=n*Math.PI*v.d*v.d/4,tau=v.F*1e3/A,bad=tau>v.ta,pr=(6+v.d*.8)/2,t=18,wz=40,px=-10,AL=14+.4*v.F,AI=14,ZF=wz/2+.6;   /* b392: each force starts on the plate's front face, AI in from its end, so its whole shaft shows */
 const S=K3.scene({W:300,H:178,s:1.1,at:[-10,26,0],yaw:-14,pitch:20,d:0,cx:150,cy:78,line:true});
 const Lp=[-110,20],Rp=[-40,90],box=(x0,x1,y0,m)=>S.box([(x0+x1)/2,y0+t/2,0],[x1-x0,t,wz],m);
 let top;
 if(n==1){
  box(Rp[0],Rp[1],0,{c:"steel",dp:"pb",ds:"bolted:pa",zb:-10});
  box(Lp[0],Lp[1],t,{c:"alu",dp:"pa",ds:"bolted:pb",zb:10});top=2*t;
  S.arrow([Lp[0]+AI,1.5*t,ZF],[Lp[0]-AL,1.5*t,ZF],"orange");S.label([Lp[0]-AL,1.5*t,0],"F",{dx:-2,dy:-9,a:"middle",c:"orange",w:700,fs:11});
  S.arrow([Rp[1]-AI,.5*t,ZF],[Rp[1]+AL,.5*t,ZF],"orange");S.label([Rp[1]+AL,.5*t,0],"F",{dx:2,dy:-9,a:"middle",c:"orange",w:700,fs:11});
 }else{
  box(Lp[0],Lp[1],0,{c:"alu",dp:"pu",ds:"bolted:pb",zb:-20});
  box(Rp[0],Rp[1],t,{c:"steel",dp:"pb",ds:"bolted:pt",zb:0});
  box(Lp[0],Lp[1],2*t,{c:"alu",dp:"pt",ds:"bolted:pb",zb:20});top=3*t;
  [.5,2.5].forEach(k=>{S.arrow([Lp[0]+AI,k*t,ZF],[Lp[0]-(AL-.2*v.F),k*t,ZF],"orange");S.label([Lp[0]-(AL-.2*v.F),k*t,0],"F/2",{dx:-4,dy:-9,a:"middle",c:"orange",w:700,fs:10.5})});
  S.arrow([Rp[1]-AI,1.5*t,ZF],[Rp[1]+AL,1.5*t,ZF],"orange");S.label([Rp[1]+AL,1.5*t,0],"F",{dx:2,dy:-9,a:"middle",c:"orange",w:700,fs:11});
 }
 /* pin: head on top, plain end below; the part inside the plates is hidden */
 S.cyl([px,top,0],[px,top+5,0],pr*1.45,{c:"blue",dp:"pin",zb:30},{n:14});
 S.cyl([px,-8,0],[px,0,0],pr,{c:"blue",dp:"pin",zb:-30},{n:14});
 /* shear planes: dashed rings on the pin at each plate interface */
 const ring=y=>{const q=[];for(let i=0;i<=16;i++){const a=i/16*2*Math.PI;q.push([px+(pr+4)*Math.cos(a),y,(pr+4)*Math.sin(a)])}S.path(q,"bad",bad?2.2:1.6,"3 2",{top:1})};
 for(let i=1;i<=n;i++)ring(i*t);
 S.label([px+pr+4,t,0],n==1?"shear plane":"shear planes",{dx:56,dy:-40,a:"start",c:"bad",w:700,fs:10,lead:true});
 S.label([px,top+5,pr*1.45],"pin Ø"+v.d+" mm",{dx:0,dy:-14,a:"middle",c:"blue",w:700,fs:10.5});
 /* b352: bar of tau (fixed 0-700 MPa scale) with the allowable value as a limit tick, so the allowable slider moves something */
 const bx0=8,bw=284,xt=bx0+bw*Math.min(tau,700)/700,xa=bx0+bw*Math.min(v.ta,700)/700;
 const gauge='<g data-line="skip"><rect x="'+bx0+'" y="130" width="'+bw+'" height="8" rx="2" style="fill:var(--s2);stroke:var(--line);stroke-width:1"/><rect x="'+bx0+'" y="130" width="'+Math.max(1,xt-bx0).toFixed(1)+'" height="8" rx="2" style="fill:'+(bad?"var(--bad)":"var(--blue)")+';opacity:.85"/><path d="M'+xa.toFixed(1)+' 125V143" style="stroke:var(--ok);stroke-width:2.4;fill:none"/></g>';
 return S.svg(gauge+TXT(8,150,"red dashes: shear planes · area cut = "+n+" × πd²/4","start","var(--mu)",600,10)+TXT(8,166,"τ = "+sgn(tau)+" MPa · "+(bad?"over allowable ":"within allowable ")+v.ta+" (green mark)","start",bad?"var(--bad)":"var(--mu)",700,10.5))});

/* ===== beamshear: transverse shear across a beam section (line style) =====
   A short length of steel beam cut free, its end face cut into 25 bands tinted in blue by the shear stress there,
   tau = V Q / (I t) (same slicing and numbers as the 2D picture); orange arrows are the shear force V on the two cut faces.
   The tau(y) profile and the V/A average line are kept beside it. */
K3.pic("beamshear",(v,r)=>{
 const s=v.s|0,h=+v.h,b=+v.b,Rr=h/2,tf=.12*h,tw=Math.max(1,.16*b),N=160,dy=h/N,V=+v.V;
 const wd=y=>s==0?b:s==2?2*Math.sqrt(Math.max(0,Rr*Rr-y*y)):(Math.abs(y)>h/2-tf?b:tw);
 const ys=[],ts=[];for(let i=0;i<N;i++){ys.push(h/2-(i+.5)*dy);ts.push(wd(h/2-(i+.5)*dy))}
 let I=0,A=0;ys.forEach((y,i)=>{I+=ts[i]*y*y*dy;A+=ts[i]*dy});let Q=0;
 const tau=ys.map((y,i)=>{Q+=ts[i]*y*dy*.5;const t=ts[i]>1e-9?V*1e3*Q/(I*ts[i]):0;Q+=ts[i]*y*dy*.5;return t});
 const tmax=Math.max(...tau),avg=V*1e3/A,sc=Math.min(100/h,.75),top=34,H=h*sc,Lb=64;
 const S=K3.scene({W:300,H:200,s:1,at:[0,0,0],yaw:-58,pitch:10,d:0,cx:64,cy:top+H/2,line:true});
 const bw=(s==2?h:b)*sc;
 /* body: the section extruded along x */
 let prof;
 if(s==0)prof=[[-b/2,-h/2],[b/2,-h/2],[b/2,h/2],[-b/2,h/2]];
 else if(s==1){const f=h/2-tf,w=tw/2,B=b/2;prof=[[-B,h/2],[B,h/2],[B,f],[w,f],[w,-f],[B,-f],[B,-h/2],[-B,-h/2],[-B,-f],[-w,-f],[-w,f],[-B,f]]}
 else{prof=[];for(let i=0;i<22;i++){const a=i/22*2*Math.PI;prof.push([Rr*Math.cos(a),Rr*Math.sin(a)])}}
 S.extrude(prof.map(q=>[q[0]*sc,q[1]*sc]),Lb,{c:"steel",dp:"beam",tf:K3.tf([0,0,0],0,90,0)});
 /* end face bands (25, tint = tau / tau_max in 7 steps) */
 const NB=18,xe=Lb/2+.15,wAt=y=>wd(y)*sc;
 for(let k=0;k<NB;k++){const y0=h/2-k*h/NB,y1=h/2-(k+1)*h/NB,ym=(y0+y1)/2,i=Math.min(N-1,Math.max(0,Math.floor((h/2-ym)/dy))),lv=Math.round(6*tau[i]/tmax),p=8+Math.round(lv*5.3);
  const w0=s==1?wAt(ym):wd(y0>Rr?Rr:y0)*sc,w1=s==1?wAt(ym):wd(y1<-Rr?-Rr:y1)*sc,a=s==2?2*Math.sqrt(Math.max(0,Rr*Rr-y0*y0))*sc:w0,c2=s==2?2*Math.sqrt(Math.max(0,Rr*Rr-y1*y1))*sc:w1;
  if(a<.1&&c2<.1)continue;
  S.poly([[xe,y0*sc,-a/2],[xe,y0*sc,a/2],[xe,y1*sc,c2/2],[xe,y1*sc,-c2/2]],{c:"blue",dp:"beam",role:p,ew:.01,zb:200})}
 /* shear force V on the two cut faces */
 const ah=12+.7*V,zr=-(bw/2+12);
 S.arrow([xe+3,ah/2,zr],[xe+3,-ah/2,zr],"orange",{w:2.6});
 S.arrow([-xe-3,-ah/2,-zr],[-xe-3,ah/2,-zr],"orange",{w:2.6});
 S.label([xe+3,0,zr],"V = "+V+" kN",{dx:0,dy:-ah/2-8,a:"middle",c:"orange",w:700,fs:10.5});
 /* kept tau(y) profile */
 const X=t=>166+t/(tmax*1.15)*120,ln=(x1,y1,x2,y2,c,w,da)=>`<path d="M${fx(x1)} ${fx(y1)}L${fx(x2)} ${fx(y2)}" style="fill:none;stroke:${c};stroke-width:${w}"${da?` stroke-dasharray="${da}"`:""}/>`;
 let pp="";for(let i=0;i<N;i+=4)pp+=(i?"L":"M")+fx(X(tau[i]))+" "+fx(top+(i+.5)*dy*sc);
 let g=ln(166,top,166,top+H,"var(--line)",1)+`<path d="${pp}" style="fill:none;stroke:var(--blue);stroke-width:2.4"/>`+ln(X(avg),top,X(avg),top+H,"var(--orange)",1.3,"5 4")+
  ln(166,top+H/2,290,top+H/2,"var(--mu)",.9,DASHDOT)+TXT(290,top+H/2+11,"neutral axis","end","var(--mu)",600,9.5)+
  TXT(X(avg),top+H+13,"V/A","middle","var(--orange)",700,9.5)+TXT(Math.min(X(tmax),262),top+H/2-18,sgn(tmax)+" MPa","middle","var(--tx)",700,10)+
  TXT(166,top+H+13,"0","middle","var(--mu)",600,9.5)+TXT(290,top+H+13,"τ","end","var(--mu)",600,9.5);
 return S.svg('<g data-line="skip">'+g+'</g>'+TXT(8,192,"tint = shear stress: 0 at top and bottom, peak at the neutral axis","start","var(--mu)",500,8.5))});
try{K3.NEW.beamshear.joints="none: one short length of beam cut free, with only the shear force V on its two cut faces; the model has no supports"}catch(e){}

/* ===== piston: constant-pressure expansion, closed-system energy balance (line style) =====
   Cutaway view: a half-pipe steel cylinder, an iron end cap and piston, the gas as a tinted block (orange when heat goes in, blue
   when it goes out). The piston sits at V2 (x = 1500 V px, as in the 2D picture), the dashed ring marks V1. Blue arrow = gas
   pressure on the piston, orange arrow = heat Q. The p-V work area is kept below. W = p (V2 - V1), dU = Q - W (kPa m^3 = kJ). */
K3.pic("piston",(v,r)=>{
 const p=+v.p,V1=+v.V1,V2=+v.V2,Q=+v.Q,W=p*(V2-V1),dU=Q-W,x1=V1*1500,x2=V2*1500,Rb=29,Rg=28.4,Lb=162,hot=Q>=0,gc=hot?"orange":"blue";
 const S=K3.scene({W:300,H:214,s:1.3,at:[102,0,0],yaw:-12,pitch:9,d:0,cx:150,cy:82,nt:true,line:true});
 const hp=(rr,xa,xb,m)=>S.surf((u,t)=>{const a=t*Math.PI;return [xa+(xb-xa)*u,rr*Math.cos(a),-rr*Math.sin(a)]},3,14,m);
 /* shell: back half of the barrel (cutaway) */
 hp(Rb,0,Lb,{c:"steel",ds:"contact:gas"});
 /* gas: back half plus the cut face in the middle plane */
 S.poly([[.5,-Rg+2.2,0],[x2-.3,-Rg+2.2,0],[x2-.3,Rg-2.2,0],[.5,Rg-2.2,0]],{c:gc,dp:"gas",role:24,zb:-2});
 /* end cap and piston */
 S.cyl([-7,0,0],[0,0,0],Rb+3,{c:"iron",ds:"contact:gas",zb:-60},{n:16});
 S.cyl([x2,0,0],[x2+9,0,0],Rg+.2,{c:"iron",ds:"contact:gas",zb:30},{n:16});
 /* V1 marker ring */
 const ring=[];for(let i=0;i<=18;i++){const a=i/18*2*Math.PI;ring.push([x1,Rg*Math.cos(a),Rg*Math.sin(a)])}S.path(ring,"mu",1.1,"4 3",{top:1});
 /* pressure on the piston, heat in/out */
 S.arrow([x2+52,0,0],[x2+12,0,0],"blue",{w:2.6});
 S.label([x2+52,0,0],"p = "+p+" kPa",{dx:0,dy:-50,a:"middle",c:"blue",w:700,fs:10.5,lead:true});
 if(Math.abs(Q)>=.5){const a=hot?[50,-Rb-19,0]:[50,-Rb-4,0],b=hot?[50,-Rb-4,0]:[50,-Rb-19,0];S.arrow(a,b,"orange",{w:2.6});
  S.label([50,-Rb-14,0],"Q = "+(Q>0?"+":"")+Q+" kJ",{dx:12,dy:4,a:"start",c:"orange",w:700,fs:10.5})}
 /* kept p-V diagram */
 const gx=40,gb=196,X=V=>gx+V*2300,Yp=q=>gb-q*.085,ln=(x1_,y1,x2_,y2,c,w,da)=>`<path d="M${fx(x1_)} ${fx(y1)}L${fx(x2_)} ${fx(y2)}" style="fill:none;stroke:${c};stroke-width:${w}"${da?` stroke-dasharray="${da}"`:""}/>`;
 const ax=X(Math.min(V1,V2)),bx=X(Math.max(V1,V2)),py=Yp(p);
 let g=ln(gx,gb,gx+232,gb,"var(--mu)",1)+ln(gx,gb,gx,gb-50,"var(--mu)",1)+TXT(gx+234,gb+4,"V","start","var(--mu)",600,9.5)+TXT(gx-4,gb-44,"p","end","var(--mu)",600,9.5)+
  `<path d="M${fx(ax)} ${fx(py)}H${fx(bx)}V${gb}H${fx(ax)}Z" style="fill:color-mix(in srgb,${W>=0?"var(--blue)":"var(--bad)"} 22%,var(--s1));stroke:${W>=0?"var(--blue)":"var(--bad)"};stroke-width:1.2"/>`+
  ln(gx,py,ax,py,"var(--fa)",.8,"2 2")+TXT(gx+232,gb-44,"W = p·ΔV = "+W.toFixed(2)+" kJ","end",W>=0?"var(--blue)":"var(--bad)",700,10);
 return S.svg('<g data-line="skip">'+g+'</g>'+TXT(8,12,"cutaway · dashed ring = start volume V₁","start","var(--mu)",500,9)+TXT(150,210,"ΔU = Q − W = "+dU.toFixed(2)+" kJ","middle",dU>=0?"var(--orange)":"var(--blue)",700,10.5))});
})();
