/* ===== Statics demos: forces and moments (unit "fm", 2026-12-06) =====
   Conventions for the whole course: x right, y up, counterclockwise moment positive.
   st-resultant  Two or three forces from one pin. Components are listed and added; the resultant is drawn in orange.
   st-moment     A force at the end of an L-shaped bracket, at any angle. The moment about the wall point O comes out
                 the same from the perpendicular distance (F·d) and from the components (x·Fy − y·Fx).
   st-couple     Two equal, opposite, parallel forces on a bar. Slide the reference point: the two moments change,
                 their sum stays −F·d.
   st-equiv      "move": slide a downward force along a bar and see the couple needed to keep the same effect at A.
                 "three": three downward loads reduced to one resultant and a couple at A, then to one force at x. */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>{const s=f1(x,d==null?1:d);return s.replace("-","−")};
const deg=Math.PI/180;
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
/* curved moment arrow; ccw = counterclockwise on screen */
function curl(cx,cy,r,ccw,c){const a0=ccw?-30:210,a1=ccw?210:-30,P=a=>[cx+r*Math.cos(a*deg),cy-r*Math.sin(a*deg)],s=P(a0),e=P(a1),d=ccw?1:-1,
  tx=-Math.sin(a1*deg)*d,ty=-Math.cos(a1*deg)*d;
 return `<path d="M${f1(s[0])} ${f1(s[1])}A${r} ${r} 0 1 ${ccw?0:1} ${f1(e[0])} ${f1(e[1])}" style="fill:none;stroke:${c};stroke-width:2.2"/>`+Ar(e[0]-tx*3,e[1]-ty*3,e[0]+tx*6,e[1]+ty*6,c,2)}

/* ---------- st-resultant ---------- */
function resultant(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F1","Force 1 size",0,100,5,cfg.F1)+slider("a1","Force 1 angle from +x",0,360,5,cfg.a1)+slider("F2","Force 2 size",0,100,5,cfg.F2)+slider("a2","Force 2 angle from +x",0,360,5,cfg.a2)+slider("F3","Force 3 size",0,100,5,cfg.F3)+slider("a3","Force 3 angle from +x",0,360,5,cfg.a3),
 ro:()=>rof([["Components of force 1 (x, y)","c1"],["Components of force 2 (x, y)","c2"],["Components of force 3 (x, y)","c3"],["Sum of components (Rx, Ry)","s"],["Resultant size and angle","r"]]),
 run(v){const cx=150,cy=118,cols=["var(--blue)","var(--ok)","var(--mu)"];
  const F=[[v.F1,v.a1],[v.F2,v.a2],[v.F3,v.a3]].map(([m,a])=>[m*Math.cos(a*deg),m*Math.sin(a*deg),m]);
  const rx=F.reduce((a,f)=>a+f[0],0),ry=F.reduce((a,f)=>a+f[1],0),R=Math.hypot(rx,ry),th=R<.05?0:(Math.atan2(ry,rx)/deg+360)%360;
  const S=84/Math.max(60,R,v.F1,v.F2,v.F3); /* px per N: the longest arrow fills the plot */
  let s=note("forces on one pin · x right, y up");
  s+=Ln(40,cy,260,cy,"var(--line)",1)+Ln(cx,24,cx,212,"var(--line)",1)+T(266,cy+4,"x",{fs:10,c:"var(--mu)"})+T(cx+8,30,"y",{fs:10,c:"var(--mu)"});
  /* tip-to-tail chain, dashed */
  let px=cx,py=cy;F.forEach((f,i)=>{const nx=px+f[0]*S,ny=py-f[1]*S;if(i&&f[2]&&!v.q)s+=Ln(px,py,nx,ny,cols[i],1.2,"3 4");px=nx;py=ny});
  F.forEach((f,i)=>{if(!f[2])return;const ex=cx+f[0]*S,ey=cy-f[1]*S;s+=Ar(cx,cy,ex,ey,cols[i],2.4);
   const u=f[0]/f[2],w=-f[1]/f[2],a=[v.a1,v.a2,v.a3][i];s+=T(ex+u*(v.q?6:11),ey+w*11+4,v.q?f[2]+" N at "+a+"°":String(i+1),{a:v.q?(u<-.2?"end":u>.2?"start":"middle"):"middle",fs:11,w:700,c:cols[i]})});
  if(R>.5&&!v.q)s+=Ar(cx,cy,cx+rx*S,cy-ry*S,"var(--orange)",3.4)+T(296,206,"R = "+fx(R)+" N",{a:"end",fs:11,w:700,c:"var(--orange)"});
  s+=dot(cx,cy,4,"var(--mu)");
  const c=f=>fx(f[0])+", "+fx(f[1])+" N";
  return {svg:`<svg viewBox="0 0 300 216">${s}</svg>`,lab:{F1:v.F1+" N",a1:v.a1+"°",F2:v.F2+" N",a2:v.a2+"°",F3:v.F3+" N",a3:v.a3+"°"},
   out:{c1:c(F[0]),c2:c(F[1]),c3:c(F[2]),s:fx(rx)+", "+fx(ry)+" N",r:R<.05?"zero":fx(R)+" N at "+fx(th,0)+"°"}}}}}

/* ---------- st-moment ---------- */
function moment(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F","Force F",20,200,10,cfg.F)+slider("th","Direction of F from +x",-180,180,5,cfg.th)+slider("x","End point, across x",.1,.4,.05,cfg.x)+slider("y","End point, up y",0,.3,.05,cfg.y),
 ro:()=>rof([["Components Fx, Fy","c"],["Perpendicular distance d","d"],["Size of F·d","fd"],["x·Fy − y·Fx","m"],["Turns about O","dir"]]),
 run(v){const S=Math.min(420,168/v.x),ox=56,oy=190,ex=ox+v.x*S,ey=oy-v.y*S,th=v.th*deg,ux=Math.cos(th),uy=Math.sin(th),Fx=v.F*ux,Fy=v.F*uy,M=v.x*Fy-v.y*Fx,d=Math.abs(M)/v.F;
  let s=note("bracket fixed at O · counterclockwise +");
  s+=`<rect x="${ox-14}" y="${oy-30}" width="10" height="46" style="fill:var(--mu);stroke:none"/>`;
  s+=Ln(ox,oy,ox,ey,"var(--s2)",11)+Ln(ox,ey,ex,ey,"var(--s2)",11)+Ln(ox,oy,ox,ey,"var(--mu)",1.2)+Ln(ox,ey,ex,ey,"var(--mu)",1.2);
  /* line of action and the foot of the perpendicular from O */
  const t=(ox-ex)*ux+(oy-ey)*(-uy),qx=ex+t*ux,qy=ey-t*uy;
  /* line of action, kept below the two text rows at the top */
  const cut=k=>Math.abs(uy)<1e-6?k:uy>0?Math.min(k,(ey-34)/uy):Math.max(k,(ey-34)/uy),k0=cut(-320),k1=cut(320);
  s+=Ln(ex+k0*ux,ey-k0*uy,ex+k1*ux,ey-k1*uy,"var(--orange)",1,"2 4");
  if(v.q)s+=T((ox+ex)/2,ey-9,fx(v.x,2)+" m",{fs:11,w:700})+T(ox-9,(oy+ey)/2+4,fx(v.y,2)+" m",{a:"end",fs:11,w:700})+T(296,246,v.F+" N at "+fx(v.th,0)+"° from +x",{a:"end",fs:11,w:700,c:"var(--orange)"});
  else if(d>.004)s+=Ln(ox,oy,qx,qy,"var(--blue)",2,"5 3")+T(4,28,"d = "+fx(d,3)+" m (dashed blue)",{a:"start",fs:10.5,w:700,c:"var(--blue)"});
  const L=20+v.F*.12;s+=Ar(ex,ey,ex+L*ux,ey-L*uy,"var(--orange)",3)+T(ex+(L+4)*ux+9*uy,ey-(L+4)*uy+9*ux+4,"F",{fs:12,w:700,c:"var(--orange)"});
  s+=dot(ox,oy,5,"var(--blue)")+T(ox+2,oy+20,"O",{fs:11,w:700})+dot(ex,ey,3.5,"var(--orange)");
  return {svg:`<svg viewBox="0 0 300 254">${s}</svg>`,lab:{F:v.F+" N",th:fx(v.th,0)+"°",x:fx(v.x,2)+" m",y:fx(v.y,2)+" m"},
   out:{c:fx(Fx)+", "+fx(Fy)+" N",d:fx(d,3)+" m",fd:fx(v.F*d)+" N·m",m:fx(M)+" N·m",dir:Math.abs(M)<.05?"no turning":M>0?"counterclockwise":"clockwise"}}}}}

/* ---------- st-couple ---------- */
function couple(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F","Each force F",10,100,5,cfg.F)+slider("d","Distance between the lines d",.1,.6,.05,cfg.d)+slider("p","Reference point, from the left force",-.4,1,.05,cfg.p),
 ro:()=>rof([["Net force","R"],["Moment of the left force","a"],["Moment of the right force","b"],["Total moment about the point","m"]]),
 run(v){const S=150,x0=88,cy=108,x1=x0+v.d*S,px=x0+v.p*S,L=24+v.F*.4;
  /* left force up at 0, right force down at d: M about p = F·(0 − p) + (−F)(d − p) = −F·d */
  const ma=v.F*(0-v.p),mb=-v.F*(v.d-v.p),m=ma+mb;
  let s=note("two equal, opposite forces · CCW +");
  s+=`<rect x="20" y="${cy-5}" width="260" height="10" rx="5" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.2"/>`;
  s+=Ar(x0,cy+L,x0,cy,"var(--orange)",3)+T(x0,cy+L+14,v.F+" N",{fs:11,w:700,c:"var(--orange)"});
  s+=Ar(x1,cy-L,x1,cy,"var(--orange)",3)+T(x1,cy-L-7,v.F+" N",{fs:11,w:700,c:"var(--orange)"});
  s+=Ln(x0,34,x1,34,"var(--mu)",1)+Ln(x0,29,x0,39,"var(--mu)",1)+Ln(x1,29,x1,39,"var(--mu)",1)+T((x0+x1)/2,29,"d = "+fx(v.d,2)+" m",{fs:10,c:"var(--mu)",w:700});
  if(v.q&&v.p<0)s+=`<path d="M${f1(px)} ${cy+7}l-8 14h16z" style="fill:var(--blue);stroke:none"/>`+T(px,cy+35,"point",{fs:10,w:700,c:"var(--blue)"})+Ln(px,178,x0,178,"var(--mu)",1)+Ln(px,173,px,183,"var(--mu)",1)+Ln(x0,173,x0,183,"var(--mu)",1)+T((px+x0)/2,194,fx(-v.p,2)+" m",{fs:11,w:700});
  if(!v.q)s+=`<path d="M${f1(px)} ${cy+7}l-8 14h16z" style="fill:var(--blue);stroke:none"/>`+T(150,200,"total about the ▲ point: "+fx(m)+" N·m",{fs:11.5,w:700,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 212">${s}</svg>`,lab:{F:v.F+" N",d:fx(v.d,2)+" m",p:fx(v.p,2)+" m"},
   out:{R:"0 N",a:fx(ma)+" N·m",b:fx(mb)+" N·m",m:fx(m)+" N·m (clockwise)"}}}}}

/* ---------- st-equiv ---------- */
function move(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F","Force F (downward)",50,300,10,cfg.F)+slider("x","Where F really acts, from A",0,1,.05,cfg.x),
 ro:()=>rof([["Force at A","f"],["Couple you must add at A","m"],["Moment about A, before and after","b"]]),
 run(v){const S=200,ax=60,px=ax+v.x*S,M=v.F*v.x,L=26+v.F*.12;
  let s=note("same effect, two ways · CCW +");
  const bar=y=>`<rect x="${ax-6}" y="${y}" width="${S+12}" height="9" rx="4" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.2"/>`+dot(ax,y+4.5,4.5,"var(--blue)")+T(ax-16,y+9,"A",{fs:11,w:700});
  s+=T(296,32,"original",{a:"end",fs:10,c:"var(--mu)",w:700})+bar(82)+Ar(px,82-L,px,82,"var(--orange)",3)+T(px+7,82-L+10,v.F+" N",{a:"start",fs:11,w:700,c:"var(--orange)"});
  if(v.x>0)s+=Ln(ax,102,px,102,"var(--mu)",1)+T((ax+px)/2,115,fx(v.x,2)+" m",{fs:10,c:"var(--mu)",w:700});
  if(v.q)return {svg:`<svg viewBox="0 0 300 128">${s}</svg>`,lab:{},out:{}};
  s+=T(296,142,"force moved to A",{a:"end",fs:10,c:"var(--mu)",w:700})+bar(188)+Ar(ax,188-L,ax,188,"var(--orange)",3)+T(ax+7,188-L+10,v.F+" N",{a:"start",fs:11,w:700,c:"var(--orange)"});
  if(M>0)s+=curl(ax,192.5,20,false,"var(--blue)")+T(ax+30,216,"couple "+fx(M)+" N·m clockwise",{a:"start",fs:11,w:700,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 224">${s}</svg>`,lab:{F:v.F+" N",x:fx(v.x,2)+" m"},
   out:{f:v.F+" N down",m:M>0?fx(M)+" N·m clockwise":"none",b:fx(-M)+" N·m both ways"}}}}}
function three(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F1","Load at 0.5 m",0,300,10,cfg.F1)+slider("F2","Load at 1.5 m",0,300,10,cfg.F2)+slider("F3","Load at 2.5 m",0,300,10,cfg.F3),
 ro:()=>rof([["Resultant R (downward)","R"],["Couple at A","m"],["One force alone goes at","x"]]),
 run(v){const S=76,ax=34,y=104,Fs=[v.F1,v.F2,v.F3],xs=[v.x1==null?.5:v.x1,v.x2==null?1.5:v.x2,v.x3==null?2.5:v.x3],R=v.F1+v.F2+v.F3,M=Fs.reduce((a,f,i)=>a+f*xs[i],0),xr=R?M/R:0;
  let s=note("three loads on a 3 m beam, measured from A");
  s+=`<rect x="${ax}" y="${y}" width="${3*S}" height="10" rx="4" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.2"/>`+dot(ax,y+5,4.5,"var(--blue)")+T(ax-12,y+10,"A",{fs:11,w:700});
  Fs.forEach((f,i)=>{if(!f)return;const px=ax+xs[i]*S,L=18+f*.16;s+=Ar(px,y-L,px,y,"var(--mu)",2.4)+T(px,y-L-6,f+" N",{fs:11,w:700,c:"var(--mu)"})});
  if(v.q)Fs.forEach((f,i)=>{s+=T(ax+xs[i]*S,y+44,xs[i].toFixed(2)+" m",{fs:10,w:700})});
  for(let k=0;k<=3;k++)s+=Ln(ax+k*S,y+14,ax+k*S,y+19,"var(--mu)",1)+T(ax+k*S,y+30,k+" m",{fs:10,c:"var(--mu)"});
  if(R&&!v.q){const px=ax+xr*S,y2=150;s+=Ar(px,y2,px,y2+44,"var(--orange)",3.4);const left=px>180;
   s+=T(px+(left?-8:8),y2+28,"R = "+R+" N",{a:left?"end":"start",fs:11,w:700,c:"var(--orange)"})+T(px+(left?-8:8),y2+43,"at "+fx(xr,2)+" m",{a:left?"end":"start",fs:11,w:700,c:"var(--orange)"})}
  return {svg:`<svg viewBox="0 0 300 ${v.q?154:204}">${s}</svg>`,lab:{F1:v.F1+" N",F2:v.F2+" N",F3:v.F3+" N"},
   out:{R:R+" N",m:fx(M)+" N·m clockwise",x:R?fx(xr,2)+" m from A":"no loads"}}}}}

Object.assign(DEMOS,{
 "st-resultant":resultant({title:"Adding forces",F1:80,a1:20,F2:60,a2:110,F3:0,a3:240,
  hint:"Each force splits into an x part and a y part. Add the x parts, add the y parts, and rebuild one force: that's the resultant (orange). Point two forces opposite ways and watch them cancel."}),
 "st-moment":moment({title:"Moment on a bracket",F:100,th:-40,x:.3,y:.2,
  hint:"The dashed blue line is d, the perpendicular distance from O to the force's line. F·d and x·Fy − y·Fx give the same size every time. Aim the force's line through O and the moment vanishes."}),
 "st-couple":couple({title:"A couple",F:40,d:.3,p:.5,
  hint:"Slide the reference point anywhere, even past either force. Each force's moment changes, but the total stays −F·d. Only F and d change it."}),
 "st-equiv-move":move({title:"Moving a force",F:150,x:.6,
  hint:"To move a force off its line of action and keep the same effect, add a couple equal to the moment it had about the new point. Put the force back at A and no couple is needed."}),
 "st-equiv":three({title:"Three loads, one resultant",F1:100,F2:200,F3:100,
  hint:"Add the forces to get R, and add their moments about A. Placing R where it makes the same moment (x = M / R) replaces all three. Make one end load bigger and R slides toward it."})
});
})();
