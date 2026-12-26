/* ===== Physics demos: motion in two dimensions (unit "2d", 2026-12-04) =====
   proj(): a ball launched at speed v₀ and angle θ from height h₀, no air resistance, g = 9.8 m/s².
     x = v₀cosθ·t (steady), y = h₀ + v₀sinθ·t − ½gt² (free fall). Strobe dots at equal times, the velocity's
     components as arrows from the ball (vₓ never changes, vᵧ falls by 9.8 m/s each second).
     Options per variant: shadows (the ball's shadow on the ground moves steadily; its shadow on the wall rises and
     falls like a ball thrown straight up), ghost (the path at 90° − θ: same range on level ground), drop (a second
     ball dropped from the same height at the same moment: they stay level and land together).
   river(): a boat crossing a 60 m river. Its velocity relative to the water plus the current's velocity is its
     velocity over the ground. Crossing time = width ÷ the across part; drift = the along part × that time. */
(function(){
const {T,Ln,Ar,f1,step,num}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,deg=Math.PI/180;
const SUB=(b,x)=>b+`<tspan baseline-shift="sub" style="font-size:8px">${x}</tspan>`;

/* ---------- projectile ---------- */
function proj(cfg){
 const fl=v=>{const th=cfg.drop?0:v.th,vx=v.v0*Math.cos(th*deg),vy=v.v0*Math.sin(th*deg),h0=cfg.h?v.h0:0;
  return {th,vx,vy,h0,tf:Math.max(.05,(vy+Math.sqrt(vy*vy+2*g*h0))/g)}};
 return {t:cfg.title,hint:cfg.hint,
  ui:()=>(cfg.sh?pickc("sh","Shadows",[[0,"Off"],[1,"On"]],1):"")+(cfg.gh?pickc("gh","Compare 90° − θ",[[0,"Off"],[1,"On"]],0):"")
   +slider("v0",cfg.drop?"Throw speed (sideways) v₀":"Launch speed v₀",cfg.drop?0:2,cfg.drop?20:30,.5,cfg.v0)
   +(cfg.drop?"":slider("th","Launch angle θ",0,90,1,cfg.th))+(cfg.h?slider("h0","Launch height h₀",cfg.drop?5:0,40,1,cfg.h0):"")
   +slider("t","Time t",0,1,.002,cfg.t0==null?1:cfg.t0)+PH.ctl(),
  ro:()=>rof(cfg.ro.map(k=>[{t:"Time t",x:"Across x",y:"Height y",vx:"vₓ (never changes)",vy:"vᵧ",tf:"Time of flight",R:"Range",H:"Highest point"}[k],k])),
  rate:v=>{const tf=fl(v).tf;return 1/tf*(tf>6?tf/6:1)},
  run(v){const F=fl(v),{th,vx,vy,h0,tf}=F,t=v.t*tf,X=s=>vx*s,Y=s=>h0+vy*s-g*s*s/2,R=X(tf),tp=Math.max(0,vy/g),H=Y(tp);
   /* fit the whole flight (and the ghost) in the box */
   let xm=Math.max(R,8),ym=Math.max(H,5);
   const gv=cfg.gh&&+v.gh?{vx:v.v0*Math.cos((90-th)*deg),vy:v.v0*Math.sin((90-th)*deg)}:null;
   if(gv){const tg=2*gv.vy/g;xm=Math.max(xm,gv.vx*tg);ym=Math.max(ym,gv.vy*gv.vy/(2*g))}
   /* shadows demo: axes depend on v₀ only (longest range, highest point), so turning θ visibly changes the path */
   if(cfg.sh){xm=Math.max(v.v0*v.v0/g,8);ym=Math.max(v.v0*v.v0/(2*g),5)}
   /* tower demos: one fixed frame (60 m by 42 m, the slider maxima), so a taller tower is drawn taller and nothing rescales */
   if(cfg.h){xm=Math.max(xm,60);ym=Math.max(ym,42)}
   ym=Math.max(ym,xm*.42);const L=38,B=204,sc=Math.min(248/xm,168/ym),Xp=x=>L+x*sc,Yp=y=>B-y*sc;
   let s="";const xs=step(xm,4),ys=step(ym,3);
   for(let k=xs;k<=xm*1.02+1e-9&&Xp(k)<294;k+=xs)s+=Ln(Xp(k),B,Xp(k),Yp(ym),"var(--line)",.8)+(Xp(k)<262?T(Xp(k),B+13,num(k),{fs:9.5,mono:1,c:"var(--mu)"}):"");
   for(let k=ys;k<=ym*1.02+1e-9;k+=ys)s+=Ln(L,Yp(k),Math.min(294,Xp(xm)),Yp(k),"var(--line)",.8)+T(L-5,Yp(k)+3.5,num(k),{a:"end",fs:9.5,mono:1,c:"var(--mu)"});
   s+=Ln(L-6,B,296,B,"var(--mu)",1.6)+Ln(L,B,L,Yp(ym)-4,"var(--mu)",1.2)+T(296,B+13,"x (m)",{a:"end",fs:9.5,c:"var(--mu)"})+T(4,Yp(ym)-10,"y (m)",{a:"start",fs:10,w:700});
   if(h0>0)s+=`<rect x="${L-6}" y="${f1(Yp(h0))}" width="8" height="${f1(B-Yp(h0))}" style="fill:var(--mu);opacity:.35;stroke:none"/>`;
   const path=(a,b,n,fxx,fyy)=>{let d="";for(let i=0;i<=n;i++){const s2=a+(b-a)*i/n;d+=(i?"L":"M")+f1(Xp(fxx(s2)))+" "+f1(Yp(fyy(s2)))}return d};
   if(gv){const tg=2*gv.vy/g;s+=`<path d="${path(0,tg,60,s2=>gv.vx*s2,s2=>gv.vy*s2-g*s2*s2/2)}" style="stroke:var(--orange);stroke-width:1.8;fill:none" stroke-dasharray="5 4"/>`;
    const tm=tg*.5;s+=T(Xp(gv.vx*tm)+6,Yp(gv.vy*tm-g*tm*tm/2)-6,(90-th)+"°",{a:"start",fs:10.5,w:700,c:"var(--orange)"})}
   s+=`<path d="${path(0,tf,60,X,Y)}" style="stroke:var(--mu);stroke-width:1.5;fill:none;opacity:.6" stroke-dasharray="4 4"/>`;
   if(t>0)s+=`<path d="${path(0,t,40,X,Y)}" style="stroke:var(--blue);stroke-width:2.4;fill:none"/>`;
   if(cfg.sh&&th>0){const r=th<35?46:26,a=th*deg;s+=`<path d="M${L+r} ${B}A${r} ${r} 0 0 0 ${f1(L+r*Math.cos(a))} ${f1(B-r*Math.sin(a))}" style="stroke:currentColor;stroke-width:1.5;fill:none"/>`+(th<10?"":T(L+(r+13)*Math.cos(a/2),B-(r+13)*Math.sin(a/2)+4,"θ",{fs:12,w:700,cls:"h52"}))}
   const dt=tf/12,sh=cfg.sh&&+v.sh;
   for(let k=0;k<t-1e-9;k+=dt){s+=`<circle cx="${f1(Xp(X(k)))}" cy="${f1(Yp(Y(k)))}" r="2.4" style="fill:var(--mu);opacity:.55;stroke:none"/>`;
    if(sh)s+=`<circle cx="${f1(Xp(X(k)))}" cy="${B}" r="2.4" style="fill:var(--orange);opacity:.6;stroke:none"/><circle cx="${L}" cy="${f1(Yp(Y(k)))}" r="2.4" style="fill:var(--orange);opacity:.6;stroke:none"/>`}
   const bx=Xp(X(t)),by=Yp(Math.max(0,Y(t)));
   if(sh)s+=Ln(bx,by,bx,B,"var(--orange)",1,"2 3")+Ln(bx,by,L,by,"var(--orange)",1,"2 3")+`<circle cx="${f1(bx)}" cy="${B}" r="4.5" style="fill:var(--orange);stroke:none"/><circle cx="${L}" cy="${f1(by)}" r="4.5" style="fill:var(--orange);stroke:none"/>`;
   if(cfg.drop){const dy=Yp(Math.max(0,Y(t)));s+=Ln(L+8,dy,bx,dy,"var(--mu)",1,"3 3")+`<circle cx="${L+8}" cy="${f1(dy)}" r="5.5" style="fill:var(--mu);stroke:none"/>`;
    for(let k=0;k<t-1e-9;k+=dt)s+=`<circle cx="${L+8}" cy="${f1(Yp(Y(k)))}" r="2.2" style="fill:var(--mu);opacity:.5;stroke:none"/>`}
   s+=`<circle cx="${f1(bx)}" cy="${f1(by)}" r="6" style="fill:var(--blue);stroke:var(--s1);stroke-width:1.5"/>`;
   /* velocity components from the ball */
   const vyn=vy-g*t,k=3.2;
   if(t<tf-1e-6){if(Math.abs(vx)>.3){s+=Ar(bx,by,bx+vx*k,by,"var(--ok)",2.2);s+=T(bx+vx*k+4,by+4,SUB("v","x"),{a:"start",fs:11,w:700,c:"var(--ok)"})}
    if(Math.abs(vyn)>.3){s+=Ar(bx,by,bx,by-vyn*k,"var(--ok)",2.2);s+=T(vyn>0?bx-5:bx+6,by-vyn*k+(vyn>0?6:4),SUB("v","y"),{a:vyn>0?"end":"start",fs:11,w:700,c:"var(--ok)"})}}
   if(tp>0&&tp<tf)s+=Ln(Xp(X(tp)),Yp(H),Xp(X(tp)),B,"var(--mu)",1,"2 4");
   const out={t:fx(t,2)+" s",x:fx(X(t))+" m",y:fx(Math.max(0,Y(t)))+" m",vx:fx(vx)+" m/s",vy:fx(t>=tf-1e-6?vy-g*tf:vyn)+" m/s",tf:fx(tf,2)+" s",R:fx(R)+" m",H:fx(H,2)+" m"};
   const vy0=Math.floor(Yp(ym)-24);return {svg:`<svg viewBox="0 ${vy0} 300 ${222-vy0}">${s}</svg>`,lab:{v0:fx(v.v0)+" m/s",th:th+"°",h0:fx(h0,0)+" m",t:fx(t,2)+" s"+(tf>6?" (sped up)":"")},out}}}}

/* ---------- river crossing ---------- */
function river(cfg){const W=60;
 const fl=v=>{const ph=v.ph*deg,ax=v.vb*Math.sin(ph)+v.u,ay=v.vb*Math.cos(ph);return {ax,ay,tc:W/ay}};
 return {t:cfg.title,hint:cfg.hint,
  ui:()=>slider("vb","Boat speed through the water",1,6,.5,cfg.vb)+slider("u","Water speed",0,4,.5,cfg.u)
   +slider("ph","Heading (0° = across, − = upstream)",-60,60,5,cfg.ph)+slider("t","Time t",0,1,.002,.45)+PH.ctl(),
  ro:()=>rof([["Crossing time","tc"],["Drift downstream","d"],["Speed over the ground","sg"]]),
  rate:v=>{const tc=fl(v).tc;return 1/tc*(tc/6)},
  run(v){const {ax,ay,tc}=fl(v),t=v.t*tc,drift=ax*tc;
   const x0=Math.min(0,drift),x1=Math.max(0,drift),sc=Math.min(150/W,236/Math.max(x1-x0,1)),cx=150-((x0+x1)/2)*sc,B0=196,Yp=y=>B0-y*sc,Xp=x=>cx+x*sc,top=Yp(W);
   let s=`<rect x="0" y="${f1(top)}" width="300" height="${f1(B0-top)}" style="fill:var(--blue);opacity:.13;stroke:none"/>`;
   s+=`<rect x="0" y="${f1(top-14)}" width="300" height="14" style="fill:var(--ok);opacity:.18;stroke:none"/><rect x="0" y="${B0}" width="300" height="14" style="fill:var(--ok);opacity:.18;stroke:none"/>`;
   /* current streaks */
   if(v.u>0)for(let r=0;r<4;r++)for(let c=0;c<4;c++){const y=top+(B0-top)*(r+.5)/4,x=20+c*75+(r%2)*36;s+=Ar(x,y,x+8+v.u*5,y,"var(--blue)",1.2).replace(/style="/g,'style="opacity:.45;')}
   s+=T(296,top-3,"far bank",{a:"end",fs:9.5,c:"var(--mu)"})+T(296,B0+11,"start bank · river 60 m wide",{a:"end",fs:9.5,c:"var(--mu)"});
   s+=Ln(Xp(0),B0,Xp(drift),top,"var(--mu)",1.5,"4 4");
   if(t>0)s+=Ln(Xp(0),B0,Xp(ax*t),Yp(ay*t),"var(--ok)",2.4);
   const bx=Xp(ax*t),by=Yp(ay*t),ang=Math.atan2(v.vb*Math.cos(v.ph*deg),v.vb*Math.sin(v.ph*deg));
   const ca=Math.cos(ang),sa=Math.sin(ang),P=(a,b)=>`${f1(bx+a*ca-b*sa)} ${f1(by-(a*sa+b*ca))}`;
   s+=`<path d="M${P(11,0)}L${P(-7,5)}L${P(-7,-5)}Z" style="fill:currentColor;stroke:none"/>`;
   const k=9;s+=Ar(bx,by,bx+v.vb*Math.sin(v.ph*deg)*k,by-v.vb*Math.cos(v.ph*deg)*k,"var(--blue)",2.2);
   if(v.u>0)s+=Ar(bx+v.vb*Math.sin(v.ph*deg)*k,by-v.vb*Math.cos(v.ph*deg)*k,bx+ax*k,by-ay*k,"var(--orange)",2.2);
   s+=Ar(bx,by,bx+ax*k,by-ay*k,"var(--ok)",2.6);
   s+=T(4,12,"blue: boat through water · orange: water · green: sum",{a:"start",fs:9.5,c:"var(--mu)"});
   return {svg:`<svg viewBox="0 0 300 214">${s}</svg>`,lab:{vb:fx(v.vb)+" m/s",u:fx(v.u)+" m/s",ph:v.ph+"°",t:fx(t,1)+" s"},
    out:{tc:fx(tc)+" s",d:fx(drift)+" m",sg:fx(Math.hypot(ax,ay),2)+" m/s"}}}}}

Object.assign(DEMOS,{
 "ph-shadows":proj({title:"Two motions at once",sh:1,t0:.3,v0:16,th:55,ro:["x","y","vx","vy"],
  hint:"Play it with shadows on. The shadow on the ground moves the same distance every step: steady sideways speed. The shadow on the wall slows, stops and falls back, exactly like a ball thrown straight up. The two motions don't affect each other."}),
 "ph-proj":proj({title:"Projectile on level ground",gh:1,t0:.3,v0:15,th:45,ro:["tf","R","H","vy"],
  hint:"Find the angle with the longest range (45° on level ground). Turn on 90° − θ: 30° and 60° land at the same spot, the higher one taking longer. The green vₓ arrow never changes; vᵧ shrinks to zero at the top and grows downward."}),
 "ph-proj-h":proj({title:"Dropped or thrown sideways",drop:1,h:1,t0:.55,v0:8,h0:20,ro:["tf","R","x","y"],
  hint:"The grey ball is dropped; the blue one is thrown sideways at the same moment. They stay level the whole way down and land together. Throw faster: the blue ball lands further away, but not a moment sooner."}),
 "ph-river":river({title:"Crossing a river",vb:3,u:2,ph:0,
  hint:"Head straight across and the water carries you downstream, but the crossing time only depends on the across part of your velocity. Point upstream until the green arrow points straight across: you land opposite, but it takes longer."})
});
})();
