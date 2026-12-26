/* ===== Physics demos: torque and angular momentum (unit "tq", 2026-12-04) =====
   ph-wrench   A force F pushes on a wrench at distance r from the bolt, at angle θ to the handle. Torque τ = rF sinθ;
               the dashed lever arm r sinθ is the perpendicular distance from the bolt to the force's line.
   ph-seesaw   Two children on a light seesaw pivoted at its middle. Clockwise and counterclockwise torques mgd; the
               seesaw balances only when they're equal, and tips toward the bigger one otherwise.
   ph-pulley   A block hangs from a string wrapped round a solid-disk pulley (I = ½MR²) on a fixed axle. The pulley's
               inertia slows the fall: a = mg/(m + M/2); the string tension spins the pulley, τ = TR = Iα.
   ph-skater   Top view of a spinning skater. Pulling the arms in lowers I; with no outside torque, L = Iω stays the
               same, so ω rises. Her spin KE rises too: her arms do work pulling in. */
(function(){
const {T,Ln,Ar,f1,ctl}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,deg=Math.PI/180;
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;

/* ---------- ph-wrench ---------- */
function wrench(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F","Force F",0,100,5,cfg.F)+slider("r","Distance from the bolt r",.05,.4,.05,cfg.r)+slider("th","Angle θ to the handle",0,180,5,cfg.th),
 ro:()=>rof([["Lever arm r sinθ","la"],["Torque τ = rF sinθ","tq"],["Turns the bolt","dir"]]),
 run(v){const S=560,bx=44,by=120,r=v.r,th=v.th*deg,px=bx+r*S,tq=r*v.F*Math.sin(th),la=r*Math.sin(th);
  let s=T(4,12,"top view of a wrench on a bolt",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<rect x="${bx}" y="${by-7}" width="${.42*S}" height="14" rx="7" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`;
  s+=`<polygon points="${[0,1,2,3,4,5].map(i=>f1(bx+14*Math.cos(i*Math.PI/3))+","+f1(by+14*Math.sin(i*Math.PI/3))).join(" ")}" style="fill:var(--mu);stroke:none"/>`+dot(bx,by,4,"var(--s1)");
  const L=v.F*.7,ux=Math.cos(th),uy=-Math.sin(th);
  if(L>2){const sx=px-L*ux,sy=by-L*uy;s+=Ar(sx,sy,px,by,"var(--orange)",2.8)+T((sx+px)/2+uy*12,(sy+by)/2-ux*12+4,"F",{fs:11,w:700,c:"var(--orange)"});
   /* line of action and lever arm */
   s+=Ln(px-200*ux,by-200*uy,px+200*ux,by+200*uy,"var(--orange)",1,"2 4");
   if(Math.abs(Math.sin(th))>.02){const t0=(bx-px)*ux+(by-by)*uy,fx0=px+t0*ux,fy0=by+t0*uy;s+=Ln(bx,by,fx0,fy0,"var(--blue)",2,"4 3")+T((bx+fx0)/2+8,(by+fy0)/2-12,"lever arm",{a:"start",fs:10,w:700,c:"var(--blue)"})}}
  s+=dot(px,by,4,"var(--orange)")+Ln(bx,by+22,px,by+22,"var(--mu)",1)+T((bx+px)/2,by+36,"r = "+fx(r,2)+" m",{fs:10,c:"var(--mu)",w:700});
  return {svg:`<svg viewBox="0 0 300 200">${s}</svg>`,lab:{F:v.F+" N",r:fx(r,2)+" m",th:v.th+"°"},
   out:{la:fx(la,3)+" m",tq:fx(Math.abs(tq),1)+" N·m",dir:Math.abs(tq)<.05?"no turning":tq>0?"counterclockwise":"clockwise"}}}}}

/* ---------- ph-seesaw ---------- */
function seesaw(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("m1","Left child mass",15,60,1,cfg.m1)+slider("d1","Left child's distance",.2,2,.1,cfg.d1)+slider("m2","Right child mass",15,60,1,cfg.m2)+slider("d2","Right child's distance",.2,2,.1,cfg.d2),
 ro:()=>rof([["Counterclockwise torque (left)","t1"],["Clockwise torque (right)","t2"],["Net torque","n"],["Pivot pushes up with","pv"]]),
 run(v){const t1=v.m1*g*v.d1,t2=v.m2*g*v.d2,n=t1-t2,bal=Math.abs(n)<.5,ang=bal?0:-Math.max(-10,Math.min(10,n/40))*deg;/* n > 0 tips the left end down */
  const cx=150,cy=130,S=62,c=Math.cos(ang),sn=Math.sin(ang),P=x=>[cx+x*S*c,cy+x*S*sn];
  let s=T(4,12,"light seesaw, pivot in the middle · g = 9.8",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<polygon points="${cx},${cy+4} ${cx-16},${cy+40} ${cx+16},${cy+40}" style="fill:var(--mu);stroke:none"/>`+Ln(30,cy+40,270,cy+40,"var(--mu)",1.5);
  const a=P(-2.1),b=P(2.1);s+=Ln(a[0],a[1],b[0],b[1],"var(--s2)",9)+Ln(a[0],a[1],b[0],b[1],"var(--mu)",1.2);
  const kid=(x,m,col,lab)=>{const p=P(x),h=10+m*.35;return `<rect x="${f1(p[0]-9)}" y="${f1(p[1]-6-h)}" width="18" height="${f1(h)}" rx="5" style="fill:${col};stroke:none"/>`+dot(p[0],p[1]-12-h,7,col)+T(p[0],p[1]-24-h,lab,{fs:10,w:700,c:col})+Ar(p[0],p[1]+6,p[0],p[1]+6+m*.6,col,2)};
  s+=kid(-v.d1,v.m1,"var(--blue)",v.m1+" kg")+kid(v.d2,v.m2,"var(--orange)",v.m2+" kg");
  s+=T(cx,30,bal?"balanced":n>0?"tips left":"tips right",{fs:12,w:700,c:bal?"var(--ok)":"var(--bad)"});
  return {svg:`<svg viewBox="0 0 300 184">${s}</svg>`,lab:{m1:v.m1+" kg",d1:fx(v.d1)+" m",m2:v.m2+" kg",d2:fx(v.d2)+" m"},
   out:{t1:fx(t1,0)+" N·m",t2:fx(t2,0)+" N·m",n:bal?"0 (balanced)":fx(Math.abs(n),0)+" N·m "+(n>0?"counterclockwise":"clockwise"),pv:fx((v.m1+v.m2)*g,0)+" N"}}}}}

/* ---------- ph-pulley ---------- */
function pulley(cfg){const R=.1;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("m","Hanging mass m",.5,5,.5,cfg.m)+slider("M","Pulley mass M (solid disk)",0,10,.5,cfg.M)+slider("t","Time t",0,1.5,.01,0)+ctl(),
 ro:()=>rof([["Acceleration of the block","a"],["String tension T","T"],["Pulley's angular acceleration","al"]]),
 run(v){const a=v.m*g/(v.m+v.M/2),Tn=v.M/2*a,al=a/R,t=v.t,y=Math.min(1.2,a*t*t/2),th=y/R;
  const cx=110,cy=56,rp=32+v.M*1.2;let s=T(4,12,"fixed axle · light string · R = 10 cm",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=Ln(cx,cy,cx,22,"var(--mu)",2)+Ln(70,22,150,22,"var(--mu)",3);
  s+=`<circle cx="${cx}" cy="${cy}" r="${f1(rp)}" style="fill:var(--s2);stroke:var(--mu);stroke-width:2"/>`;
  for(let i=0;i<3;i++){const a2=-th+i*2*Math.PI/3;s+=Ln(cx,cy,cx+rp*Math.cos(a2),cy+rp*Math.sin(a2),"var(--mu)",1.4)}
  s+=dot(cx,cy,4,"var(--mu)");const sx=cx+rp,by=cy+44+y*90;
  s+=Ln(sx,cy,sx,by,"var(--mu)",1.5)+`<rect x="${f1(sx-14)}" y="${f1(by)}" width="28" height="${f1(16+v.m*3)}" rx="3" style="fill:var(--orange);stroke:none"/>`;
  if(a>.01)s+=Ar(sx+24,by+6,sx+24,by+30,"var(--ok)",2.2)+T(sx+30,by+22,"a",{a:"start",fs:11,w:700,c:"var(--ok)"});
  s+=T(296,40,"free fall: 9.8 m/s²",{a:"end",fs:10,c:"var(--mu)"})+T(296,56,"this block: "+fx(a,2)+" m/s²",{a:"end",fs:10.5,w:700,c:"var(--ok)"});
  return {svg:`<svg viewBox="0 0 300 ${f1(Math.max(206,cy+44+1.2*90+40))}">${s}</svg>`,lab:{m:fx(v.m)+" kg",M:fx(v.M)+" kg",t:fx(t,2)+" s"},
   out:{a:fx(a,2)+" m/s²",T:fx(Tn,2)+" N",al:fx(al,1)+" rad/s²"}}}}}

/* ---------- ph-skater ---------- */
function skater(cfg){const Iout=4,Iin=1.2;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("w0","Spin with arms out",1,5,.5,cfg.w0)+slider("arm","Arms: out (0) to in (1)",0,1,.05,cfg.arm)+slider("t","Time t",0,6,.01,0)+ctl(),
 ro:()=>rof([["Moment of inertia I","I"],["Angular speed ω","w"],["Angular momentum L = Iω","L"],["Spin KE ½Iω²","ke"]]),
 run(v,b){const I=Iout+(Iin-Iout)*v.arm,L=Iout*v.w0,w=L/I,ke=I*w*w/2,cx=150,cy=104;
  /* b393: the drawn angle is integrated, a += ω·dt, so moving the arms mid-spin (a live control, b387) changes how fast
     she turns from that moment on and never makes her jump. Kept per lab (key: its start values b); time going back
     (restart, a scrub back, a fresh lab) starts again from the closed form ω·t, which is the same thing at constant ω. */
  const SK=skater.st||(skater.st=new WeakMap()),o=b&&typeof b=="object"?SK.get(b):null;let a;
  if(o&&v.t>=o.t&&v.w0==o.w0){a=o.a+(v.t-o.t)*.35*(v.t>o.t?o.w:w)}else a=w*v.t*.35;
  if(b&&typeof b=="object")SK.set(b,{t:v.t,a,w,w0:v.w0});
  let s=T(4,12,"top view · no outside torque"+(v.t?" · shown slowed down":""),{a:"start",fs:10,c:"var(--mu)",w:700});
  const reach=26+52*(1-v.arm),c=Math.cos(a),sn=Math.sin(a);
  s+=`<circle cx="${cx}" cy="${cy}" r="78" style="fill:none;stroke:var(--mu);stroke-width:1;opacity:.4" stroke-dasharray="3 5"/>`;
  s+=Ln(cx-reach*c,cy+reach*sn,cx+reach*c,cy-reach*sn,"var(--blue)",6);
  s+=dot(cx-reach*c,cy+reach*sn,6,"var(--orange)")+dot(cx+reach*c,cy-reach*sn,6,"var(--orange)");
  s+=`<ellipse cx="${cx}" cy="${cy}" rx="20" ry="14" transform="rotate(${f1(-a*180/Math.PI)} ${cx} ${cy})" style="fill:var(--blue);stroke:none"/>`+dot(cx,cy,9,"#f2c9a0");
  {const P=[],h=Math.asin(44/84);for(let i=0;i<=24;i++){const a=h-(2*h+.1)*i/24;P.push([cx+84*Math.sin(a),cy+1.5-84*Math.cos(a)])}s+=PH.Curl(P,"var(--ok)")}   /* b392: the phys kit's flat curl (PH.Curl) (one arrow standard) */
  return {a393:a,svg:`<svg viewBox="0 0 300 200">${s}</svg>`,lab:{w0:fx(v.w0)+" rad/s",arm:v.arm<.05?"out":v.arm>.95?"in":fx(v.arm,2),t:fx(v.t,2)+" s"},
   out:{I:fx(I,2)+" kg·m²",w:fx(w,2)+" rad/s",L:fx(L,1)+" kg·m²/s (constant)",ke:fx(ke,1)+" J"}}}}}

Object.assign(DEMOS,{
 "ph-wrench":wrench({title:"Torque on a wrench",F:50,r:.3,th:90,
  hint:"Push at right angles near the end of the handle for the most torque. Slide your hand toward the bolt, or tilt the push toward the handle, and the lever arm (blue) shrinks, so the torque does too. Push straight along the handle: no torque at all."}),
 "ph-seesaw":seesaw({title:"Balancing a seesaw",m1:40,d1:1.5,m2:30,d2:1.5,
  hint:"The heavier child tips it. Slide the heavier child inward until the torques match: 40 kg at 1.5 m balances 30 kg at 2.0 m. Weight × distance is what counts, not weight alone."}),
 "ph-pulley":pulley({title:"A pulley with mass",m:2,M:4,
  hint:"With a massless pulley the block would fall freely. A heavy pulley has to be spun up too, so the block falls slower and the string pulls on the pulley with tension T. Make the pulley heavier: the acceleration drops."}),
 "ph-skater":skater({title:"A spinning skater",w0:2,arm:0,
  hint:"Play it, then pull the arms in. I drops, and because nothing twists her from outside, L = Iω stays the same, so she spins faster. Watch the spin energy: it goes up. Her arm muscles supply it."})
});
})();
