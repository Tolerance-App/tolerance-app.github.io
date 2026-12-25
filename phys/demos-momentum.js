/* ===== Physics demos: momentum and collisions (unit "mom", 2026-12-04) =====
   ph-impulse  A crash-test passenger (mass m, speed v) is brought to rest in a time Δt. The change in momentum mv is
               fixed; the force–time curve can be tall and thin (dashboard) or low and wide (airbag), same area.
   ph-carts    Two carts on a frictionless track: they stick together, bounce elastically, or are pushed apart by a
               spring (an "explosion" with 2 J of spring energy). Bars show total momentum and total KE before and
               after: momentum is always the same; KE is kept only in the elastic case.
   ph-com      Top view of an air-hockey table: puck A (1 kg) hits puck B at rest off-centre, elastically. Each puck
               turns, but the centre of mass (×) carries straight on at constant velocity; equal masses split at 90°. */
(function(){
const {T,Ln,Ar,f1,frame,ctl}=PH;
/* a slider that does nothing in the current mode is hidden (the style rides in the picture, so it goes when the mode changes) */
const HS=ks=>"<style>"+ks.map(k=>`.sl:has(>input[data-k="${k}"])`).join(",")+"{display:none!important}</style>";   /* !important: the lab panel (lab/panel.js) gives slider rows a display of its own */
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;

/* ---------- ph-impulse ---------- */
function impulse(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("m","Passenger mass m",40,100,5,cfg.m)+slider("v","Speed before the crash",5,30,1,cfg.v)+slider("dt","Stopping time Δt",.01,.3,.01,cfg.dt),
 ro:()=>rof([["Momentum before, mv","p"],["Impulse needed, Δp","j"],["Average force Δp/Δt","f"],["Times their weight","w"]]),
 run(v){const p=v.m*v.v,F=p/v.dt,pk=F*Math.PI/2/1000,top=Math.max(10,Math.ceil(p/.04*Math.PI/2/1000/10)*10),clip=pk>top;
  const Fr=frame({x:"time (s)",y:"force (kN)",xr:[0,.32],yr:[0,top],xs:.1,ys:top/5,h:180,L:42,R:290,Tp:40}),X=Fr.X,Y=Fr.Y;
  let d="",n=40;for(let i=0;i<=n;i++){const t=v.dt*i/n;d+=(i?"L":"M")+f1(X(t))+" "+f1(Y(Math.min(top,pk*Math.sin(Math.PI*t/v.dt))))}
  let gb=`<path d="${d}L${f1(X(v.dt))} ${f1(Y(0))}Z" style="fill:var(--orange);opacity:.3;stroke:none"/><path d="${d}" style="stroke:var(--orange);stroke-width:2.2;fill:none"/>`;
  gb+=Ln(X(0),Y(Math.min(top,F/1000)),X(v.dt),Y(Math.min(top,F/1000)),"var(--blue)",1.6,"4 3");if(clip)gb+=T(X(v.dt)+6,Y(top)+12,"peak "+fx(pk,0)+" kN, off the chart",{a:"start",fs:10,w:700,c:"var(--orange)"});
  const s=T(4,12,"bringing a passenger to rest · shaded area = Δp",{a:"start",fs:10,c:"var(--mu)",w:700})+T(4,27,"dashed: average force",{a:"start",fs:10,w:700,c:"var(--blue)"})+Fr.g+gb+Fr.ax;
  return {svg:`<svg viewBox="0 0 300 222">${s}</svg>`,lab:{m:v.m+" kg",v:v.v+" m/s",dt:fx(v.dt,2)+" s"},
   out:{p:fx(p,0)+" kg·m/s",j:fx(p,0)+" N·s",f:fx(F/1000,2)+" kN",w:fx(F/(v.m*9.8),0)+" ×"}}}}}

/* ---------- ph-carts ---------- */
function carts(cfg){const L=3,E=2;
 return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("ty","Collision",[[0,"Stick together"],[1,"Bounce (elastic)"],[2,"Spring apart"]],cfg.ty||0)+slider("m1","Cart 1 mass",.5,4,.5,cfg.m1)+slider("m2","Cart 2 mass",.5,4,.5,cfg.m2)
  +slider("v1","Cart 1 velocity",0,3,.1,cfg.v1)+slider("v2","Cart 2 velocity",-3,3,.1,cfg.v2)+slider("t","Time t",0,3,.01,0)+ctl(),
 ro:()=>rof([["Cart 1 after","a1"],["Cart 2 after","a2"],["Total momentum","p"],["Total KE, before → after","ke"]]),
 run(v){const ty=+v.ty,m1=v.m1,m2=v.m2,w1=.16+.06*m1,w2=.16+.06*m2;let u1=v.v1,u2=v.v2,x1=.6,x2=2.0,tc=Infinity,a1,a2;
  if(ty==2){u1=0;u2=0;x1=1.5-w1/2;x2=1.5+w2/2;tc=.3;a1=-Math.sqrt(2*E*m2/(m1*(m1+m2)));a2=Math.sqrt(2*E*m1/(m2*(m1+m2)))}
  else{const gap=x2-x1-(w1+w2)/2,cl=u1-u2;if(cl>1e-9)tc=gap/cl;
   if(ty==0){a1=a2=(m1*u1+m2*u2)/(m1+m2)}else{a1=((m1-m2)*u1+2*m2*u2)/(m1+m2);a2=((m2-m1)*u2+2*m1*u1)/(m1+m2)}
   if(tc===Infinity){a1=u1;a2=u2}}
  const t=v.t,hit=t>=tc,p1=hit?x1+u1*tc+a1*(t-tc):x1+u1*t,p2=hit?x2+u2*tc+a2*(t-tc):x2+u2*t,n1=hit?a1:u1,n2=hit?a2:u2;
  const X=q=>10+q/L*280,ty0=72,cw=q=>q/L*280;
  let s=T(4,12,"frictionless track",{a:"start",fs:10,c:"var(--mu)",w:700})+Ln(10,ty0,290,ty0,"var(--mu)",2);
  const cart=(x,w,m,c,lab)=>{const xl=X(x-w/2),W=cw(w),h=16+m*3;return `<rect x="${f1(xl)}" y="${f1(ty0-h-4)}" width="${f1(W)}" height="${f1(h)}" rx="3" style="fill:${c};stroke:none"/>`+dot(xl+5,ty0-3,3,"var(--mu)")+dot(xl+W-5,ty0-3,3,"var(--mu)")+T(xl+W/2,ty0-h/2-0,lab,{fs:9.5,w:700,c:"#fff"})};
  const vis=(x,w)=>x+w/2>-.2&&x-w/2<L+.2;
  if(vis(p1,w1))s+=cart(p1,w1,m1,"var(--blue)",fx(m1)+" kg");if(vis(p2,w2))s+=cart(p2,w2,m2,"var(--orange)",fx(m2)+" kg");
  if(ty==2&&!hit)s+=`<path d="M${f1(X(1.5)-8)} ${ty0-14}l4 -5l4 10l4 -10l4 5" style="stroke:var(--mu);stroke-width:1.5;fill:none"/>`;
  const va=(x,w,u,c,y)=>Math.abs(u)<.05||!vis(x,w)?"":Ar(X(x),y,X(x)+u*22,y,c,2.2);
  s+=va(p1,w1,n1,"var(--blue)",ty0-46)+va(p2,w2,n2,"var(--orange)",ty0-52);
  /* bars: momentum and KE, before and after */
  const P0=m1*u1+m2*u2,K0=.5*m1*u1*u1+.5*m2*u2*u2,K1=.5*m1*a1*a1+.5*m2*a2*a2,P1=m1*a1+m2*a2;
  const by=170,bp=Math.min(14,64/Math.max(.01,Math.abs(P0),Math.abs(P1))),bk=Math.min(8,64/Math.max(.01,K0,K1)),bar=(x,val,sc,c,l,ghost)=>{const h=val*sc;return `<rect x="${x}" y="${f1(h>=0?by-h:by)}" width="26" height="${f1(Math.abs(h))}" rx="2" style="${ghost?'fill:none;stroke:'+c+';stroke-width:1.4;stroke-dasharray:3 2':'fill:'+c+';stroke:none'}"/>`+T(x+13,by+30,l,{fs:9,c:"var(--mu)"})};
  s+=Ln(20,by,280,by,"var(--mu)",1)+T(70,100,"total momentum",{fs:10,w:700,c:"var(--blue)"})+T(220,100,"total KE",{fs:10,w:700,c:"var(--orange)"});
  /* the final bar is there from the start (dashed outline) and fills in at the collision, on the same scale as "before" */
  s+=bar(40,P0,bp,"var(--blue)","before")+bar(74,P1,bp,"var(--blue)","after",!hit);
  s+=bar(190,K0,bk,"var(--orange)","before")+bar(224,K1,bk,"var(--orange)","after",!hit);
  if(Math.abs(P0)<.01&&Math.abs(P1)<.01)s+=T(70,by-6,"zero",{fs:10,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 206">${ty==2?HS(["v1","v2"]):""}${s}</svg>`,lab:{m1:fx(m1)+" kg",m2:fx(m2)+" kg",v1:ty==2?"—":fx(v.v1)+" m/s",v2:ty==2?"—":fx(v.v2)+" m/s",t:fx(t,2)+" s"},
   out:{a1:fx(a1,2)+" m/s",a2:fx(a2,2)+" m/s",p:fx(P0,2)+" kg·m/s",ke:fx(K0,2)+" J → "+fx(K1,2)+" J"}}}}}

/* ---------- ph-com ---------- */
function com(cfg){const R=.12,m1=1;
 return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("b","Aim offset (0 = head-on)",0,.9,.05,cfg.b)+slider("m2","Mass of puck B",.5,3,.5,cfg.m2)+slider("t","Time t",0,2,.01,0)+ctl(),
 ro:()=>rof([["Puck A after","a"],["Puck B after","bb"],["Angle between their paths","ang"],["Centre of mass velocity","vc"]]),
 run(v){const m2=v.m2,u=1,b=v.b*2*R,y0=b,x0=-1;/* A starts at (x0,y0) moving +x; B at the origin */
  const tc=(-x0-Math.sqrt(4*R*R-b*b))/u,cx=-Math.sqrt(4*R*R-b*b),nx=-cx/(2*R),ny=-y0/(2*R);/* n from A to B at contact */
  const k=2*m2/(m1+m2)*(u*nx),A=[u-k*nx,-k*ny],kb=2*m1/(m1+m2)*(u*nx),B=[kb*nx,kb*ny];
  const t=v.t,pa=t<tc?[x0+u*t,y0]:[cx+A[0]*(t-tc),y0+A[1]*(t-tc)],pb=t<tc?[0,0]:[B[0]*(t-tc),B[1]*(t-tc)];
  const vcx=m1*u/(m1+m2),M=m1+m2,pc=[(m1*pa[0]+m2*pb[0])/M,(m1*pa[1]+m2*pb[1])/M];
  const S=120,O=[150,120],P=q=>[O[0]+q[0]*S,O[1]-q[1]*S];
  let s=T(4,12,"top view · elastic · puck A 1 kg",{a:"start",fs:10,c:"var(--mu)",w:700});
  const tr=(f,c,t0,t1)=>{let d="";for(let i=0;i<=30;i++){const q=P(f(t0+(t1-t0)*i/30));d+=(i?"L":"M")+f1(q[0])+" "+f1(q[1])}return `<path d="${d}" style="stroke:${c};stroke-width:1.4;fill:none;opacity:.55" stroke-dasharray="3 3"/>`};
  const fa=q=>q<tc?[x0+u*q,y0]:[cx+A[0]*(q-tc),y0+A[1]*(q-tc)],fb=q=>q<tc?[0,0]:[B[0]*(q-tc),B[1]*(q-tc)],fc=q=>{const a=fa(q),bq=fb(q);return [(m1*a[0]+m2*bq[0])/M,(m1*a[1]+m2*bq[1])/M]};
  if(t>0){s+=tr(fa,"var(--blue)",0,t)+tr(fb,"var(--orange)",0,t)+tr(fc,"var(--mu)",0,t)}
  const qa=P(pa),qb=P(pb),qc=P(pc),r=R*S;
  s+=`<circle cx="${f1(qa[0])}" cy="${f1(qa[1])}" r="${f1(r)}" style="fill:var(--blue);stroke:none"/><circle cx="${f1(qb[0])}" cy="${f1(qb[1])}" r="${f1(r)}" style="fill:var(--orange);stroke:none"/>`;
  s+=T(qa[0],qa[1]+4,"A",{fs:10,w:700,c:"#fff"})+T(qb[0],qb[1]+4,"B",{fs:10,w:700,c:"#fff"});
  s+=Ln(qc[0]-5,qc[1]-5,qc[0]+5,qc[1]+5,"var(--text,#fff)",2)+Ln(qc[0]-5,qc[1]+5,qc[0]+5,qc[1]-5,"var(--text,#fff)",2);
  s+=T(296,214,"× centre of mass",{a:"end",fs:10,w:700,c:"var(--mu)"});
  const sp=q=>Math.hypot(q[0],q[1]),an=q=>Math.atan2(q[1],q[0])*180/Math.PI,dir=q=>sp(q)<.005?"":" at "+fx(Math.abs(an(q)),0)+"° "+(an(q)>=0?"left":"right");
  const ang=sp(A)<.005||sp(B)<.005?"—":fx(Math.abs(an(A)-an(B)),0)+"°";
  return {svg:`<svg viewBox="0 0 300 222">${s}</svg>`,lab:{b:fx(v.b,2),m2:fx(m2)+" kg",t:fx(t,2)+" s"},
   out:{a:fx(sp(A),2)+" m/s"+dir(A),bb:fx(sp(B),2)+" m/s"+dir(B),ang,vc:fx(vcx,2)+" m/s, straight on"}}}}}

Object.assign(DEMOS,{
 "ph-impulse":impulse({title:"Impulse and stopping time",m:70,v:15,dt:.1,
  hint:"The passenger's momentum mv has to go to zero either way, so the area under the force curve is fixed. Stretch the stopping time, as an airbag or crumple zone does, and the force drops: ten times the time, a tenth of the force."}),
 "ph-carts":carts({title:"Colliding carts",ty:0,m1:1,m2:1,v1:2,v2:0,
  hint:"Watch the momentum bars: the total never changes, whatever the collision. The KE bars only match in the elastic case; when carts stick, some KE goes into crumpling and heat. Spring apart: the total momentum stays zero, but KE appears from the spring."}),
 "ph-com":com({title:"Glancing collisions",b:.5,m2:1,
  hint:"Head-on, A stops dead and B takes its velocity. Off-centre with equal masses, they leave at 90° to each other. Either way, the centre of mass (×) keeps going in a straight line at the same speed: no outside force acts."})
});
})();
