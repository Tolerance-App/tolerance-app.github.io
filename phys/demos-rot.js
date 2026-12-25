/* ===== Physics demos: rotational motion (unit "rot", 2026-12-04) =====
   ph-wheel    A 0.50 m wheel spinning with angular speed ω₀ and constant angular acceleration α. A ladybug at radius r:
               every point has the same ω, but v = rω, centripetal acceleration rω² and tangential acceleration rα grow
               with r.
   ph-inertia  Same mass, different shapes (two masses on a light rod, hoop, disk, solid sphere) spun about their
               centre. I = kMr² with k = 1, 1, ½, ⅖; rotational KE = ½Iω².
   ph-race     A sliding block (no friction) and a solid sphere, a disk and a hoop rolling without slipping, released
               together down the same ramp. a = g sinθ/(1 + k): mass and radius don't matter, only the shape. */
(function(){
const {T,Ln,Ar,f1,ctl}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,deg=Math.PI/180;
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;

/* ---------- ph-wheel ---------- */
function wheel(cfg){const R=.5;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("w0","Starting angular speed ω₀",0,10,.5,cfg.w0)+slider("al","Angular acceleration α",-2,2,.25,cfg.al)+slider("r","Ladybug's radius r",.05,.5,.05,cfg.r)+slider("t","Time t",0,6,.02,0)+ctl(),
 ro:()=>rof([["Angle turned θ","th"],["Angular speed ω","w"],["Ladybug's speed v = rω","v"],["Centripetal accel. rω²","ac"],["Tangential accel. rα","at"]]),
 run(v){const t=v.t,w=v.w0+v.al*t,th=v.w0*t+v.al*t*t/2,r=v.r,cx=112,cy=114,S=170,RP=R*S;
  let s=T(4,12,"wheel radius 0.50 m · angles in radians",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<circle cx="${cx}" cy="${cy}" r="${RP}" style="fill:var(--s2);stroke:var(--mu);stroke-width:2"/>`;
  for(let i=0;i<6;i++){const a=th+i*Math.PI/3;s+=Ln(cx,cy,cx+RP*Math.cos(a),cy-RP*Math.sin(a),"var(--mu)",1.2)}
  s+=dot(cx,cy,4,"var(--mu)");
  const bx=cx+r*S*Math.cos(th),by=cy-r*S*Math.sin(th),ux=-Math.sin(th),uy=-Math.cos(th),sg=w>=0?1:-1;
  const vv=r*Math.abs(w),ac=r*w*w,at=r*v.al,Lv=Math.min(70,vv*26),La=ac<.01?0:10+50*ac/(ac+4);
  if(Lv>3)s+=Ar(bx,by,bx+sg*Lv*ux,by+sg*Lv*uy,"var(--blue)",2.4)+T(bx+sg*(Lv+10)*ux,by+sg*(Lv+10)*uy+4,"v",{fs:11,w:700,c:"var(--blue)"});
  if(La>3){const dx=(cx-bx),dy=(cy-by),d=Math.hypot(dx,dy)||1;s+=Ar(bx,by,bx+La*dx/d,by+La*dy/d,"var(--orange)",2.2)}
  if(Math.abs(at)*20>3)s+=Ar(bx,by,bx+Math.sign(at)*Math.abs(at)*20*ux,by+Math.sign(at)*Math.abs(at)*20*uy,"var(--ok)",2.2);
  s+=`<circle cx="${f1(bx)}" cy="${f1(by)}" r="6" style="fill:var(--bad);stroke:var(--s1);stroke-width:1.5"/>`;
  /* legend */
  const lg=[["v","var(--blue)","velocity"],["a","var(--orange)","toward centre"],["a","var(--ok)","along the rim"]];
  lg.forEach((q,i)=>{s+=Ln(212,32+i*22,230,32+i*22,q[1],2.4)+T(234,36+i*22,q[2],{a:"start",fs:9.5,c:q[1],w:700})});
  return {svg:`<svg viewBox="0 0 300 206">${s}</svg>`,lab:{w0:fx(v.w0)+" rad/s",al:fx(v.al,2)+" rad/s²",r:fx(r,2)+" m",t:fx(t,2)+" s"},
   out:{th:fx(th,2)+" rad ("+fx(th/(2*Math.PI),2)+" rev)",w:fx(w,2)+" rad/s",v:fx(vv,2)+" m/s",ac:fx(ac,2)+" m/s²",at:fx(at,2)+" m/s²"}}}}}

/* ---------- ph-inertia ---------- */
const SH=[["Two masses on a rod",1,"I = Mr²"],["Hoop",1,"I = Mr²"],["Disk",.5,"I = ½Mr²"],["Solid sphere",.4,"I = ⅖Mr²"]];
function inertia(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sh","Shape",SH.map((q,i)=>[i,q[0]]),cfg.sh||0)+slider("M","Total mass M",1,10,.5,cfg.M)+slider("r","Radius r",.1,.5,.05,cfg.r)+slider("w","Angular speed ω",0,20,1,cfg.w)+slider("t","Time t",0,4,.01,0)+ctl(),
 ro:()=>rof([["Moment of inertia","I"],["Rotational KE ½Iω²","ke"]]),
 run(v){const q=SH[+v.sh||0],I=q[1]*v.M*v.r*v.r,ke=I*v.w*v.w/2,cx=150,cy=112,S=170,rp=v.r*S,a=v.w*v.t*.25;
  let s=T(4,12,"spinning about its centre"+(v.w?" (shown slowed down)":""),{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,q[2],{a:"end",fs:11,w:700,mono:1,c:"var(--orange)"});
  const k=+v.sh||0,c=Math.cos(a),sn=Math.sin(a),ms=6+v.M*1.2;
  if(k==0){s+=Ln(cx-rp*c,cy+rp*sn,cx+rp*c,cy-rp*sn,"var(--mu)",2)+dot(cx-rp*c,cy+rp*sn,ms,"var(--blue)")+dot(cx+rp*c,cy-rp*sn,ms,"var(--blue)")}
  else if(k==1){s+=`<circle cx="${cx}" cy="${cy}" r="${f1(rp)}" style="fill:none;stroke:var(--blue);stroke-width:${f1(4+v.M*.5)}"/>`+dot(cx+rp*c,cy-rp*sn,4,"var(--orange)")}
  else if(k==2){s+=`<circle cx="${cx}" cy="${cy}" r="${f1(rp)}" style="fill:var(--blue);opacity:.8;stroke:none"/>`+Ln(cx,cy,cx+rp*c,cy-rp*sn,"#fff",1.6)}
  else{s+=`<defs><radialGradient id="phsph" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#9cc4ff"/><stop offset="1" stop-color="#2f6fd6"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${f1(rp)}" style="fill:url(#phsph);stroke:none"/>`+`<ellipse cx="${cx}" cy="${cy}" rx="${f1(Math.abs(rp*c))}" ry="${f1(rp)}" style="fill:none;stroke:#fff;stroke-width:1.2;opacity:.6"/>`}
  s+=dot(cx,cy,3.5,"var(--mu)")+Ln(cx,cy,cx+rp,cy,"var(--orange)",1.2,"3 3")+T(cx+rp/2,cy+14,"r",{fs:10.5,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 214">${s}</svg>`,lab:{M:fx(v.M)+" kg",r:fx(v.r,2)+" m",w:v.w+" rad/s",t:fx(v.t,2)+" s"},
   out:{I:fx(I,3)+" kg·m²",ke:fx(ke,ke<10?2:1)+" J"}}}}}

/* ---------- ph-race ---------- */
const RC=[["Sliding block (no friction)",0,"var(--mu)"],["Solid sphere",.4,"var(--blue)"],["Disk",.5,"var(--ok)"],["Hoop",1,"var(--orange)"]];
function race(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("th","Ramp angle θ",5,40,1,cfg.th)+slider("h","Ramp height h",.5,3,.1,cfg.h)+slider("M","Mass of each",1,10,1,cfg.M)+slider("t","Time t",0,4,.01,0)+ctl(),
 ro:()=>rof(RC.map((q,i)=>[q[0],"r"+i]).concat([["Energy each starts with","E"]])),/* grows with the mass while the times stay: the mass slider shows that */
 run(v){const sn=Math.sin(v.th*deg),L=v.h/sn,t=v.t;const dy=8+(v.h-.5)/2.5*22;/* the ramp drop is drawn from h */
  let s=T(4,12,"released together from h = "+fx(v.h,1)+" m · no slipping",{a:"start",fs:10,c:"var(--mu)",w:700});const out={};
  RC.forEach((q,i)=>{const a=g*sn/(1+q[1]),Tb=Math.sqrt(2*L/a),d=Math.min(L,a*t*t/2),fr=d/L,y0=28+i*44,x0=24,x1=262,X=x0+(x1-x0)*fr,Y=y0+dy*fr,ang=Math.atan2(dy,x1-x0);
   s+=Ln(x0,y0+9,x1,y0+dy+9,"var(--mu)",1.6)+Ln(x1+4,y0+dy-6,x1+4,y0+dy+12,"var(--mu)",1.4,"2 2")+T(x0+2,y0+24,q[0].replace(" (no friction)",""),{a:"start",fs:9.5,w:700,c:q[2]});
   const nx=Math.sin(ang),ny=-Math.cos(ang),cxp=X,cyp=Y+9-8;
   if(i==0)s+=`<rect x="${f1(X-8)}" y="${f1(Y-6)}" width="16" height="13" rx="2" transform="rotate(${f1(ang*180/Math.PI)} ${f1(X)} ${f1(Y+1)})" style="fill:${q[2]};stroke:none"/>`;
   else{const rot=fr*(x1-x0)/8;s+=`<circle cx="${f1(cxp)}" cy="${f1(cyp)}" r="8" style="fill:${i==3?"none":q[2]};stroke:${q[2]};stroke-width:${i==3?3:0}"/>`+Ln(cxp,cyp,cxp+8*Math.cos(-rot),cyp+8*Math.sin(-rot)*-1,"#fff",1.4)}
   if(t>=Tb)s+=T(x1+8,y0+dy+4,fx(Tb,2)+" s",{a:"end",fs:9,w:700,c:q[2]});
   out["r"+i]=fx(Tb,2)+" s · "+fx(Math.sqrt(2*g*v.h/(1+q[1])),2)+" m/s"});
  const E=v.M*g*v.h;out.E=fx(E,E<100?1:0)+" J";
  return {svg:`<svg viewBox="0 0 300 214">${s}</svg>`,lab:{th:v.th+"°",h:fx(v.h)+" m",M:v.M+" kg",t:fx(t,2)+" s"},out}}}}

Object.assign(DEMOS,{
 "ph-wheel":wheel({title:"A spinning wheel",w0:2,al:0,r:.3,
  hint:"Every point on the wheel turns through the same angle, so ω is the same everywhere. Move the ladybug outward: it covers more distance per turn, so v = rω grows. Give it an angular acceleration α and a second, sideways acceleration rα appears."}),
 "ph-inertia":inertia({title:"Moment of inertia",sh:0,M:4,r:.3,w:6,
  hint:"Same mass, different I. A hoop keeps all its mass at the rim, so it's hardest to spin; a disk has mass near the axis too. Slide the radius out: I grows as r², and so does the spin energy at the same ω."}),
 "ph-race":race({title:"The rolling race",th:20,h:1,M:5,
  hint:"Play it. The sliding block wins: none of its energy goes into spinning. Then the sphere, the disk and the hoop, always in that order. Change the mass or the ramp: the order never changes, because it depends only on the shape."})
});
})();
