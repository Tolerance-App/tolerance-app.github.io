/* ===== Physics demos: work and energy (unit "en", 2026-12-04) =====
   ph-work    A box moves a distance d while a force F acts at angle θ to the motion. Only the part along the motion,
              F cosθ, does work: W = Fd cosθ, positive below 90°, zero at 90°, negative past it.
   ph-brake   A 1200 kg car brakes to a stop, dry (μ = 0.7) or wet (μ = 0.4). Friction's work takes away the kinetic
              energy, so the stopping distance is v²/(2μg): double the speed, four times the distance.
   ph-skate   A 50 kg skater on a bowl or on straight ramps, released from height h. Energy bars: KE, PE, thermal and
              the total. Without friction KE + PE stays constant and the bottom speed is √(2gh) whatever the shape;
              with friction (μ = 0.15) the lost mechanical energy shows up as thermal energy.
   ph-power   Climbing stairs: the energy mgh is the same however fast you go; power is energy ÷ time. */
(function(){
const {T,Ln,Ar,f1,frame,ctl}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,deg=Math.PI/180;
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const J=e=>Math.abs(e)>=1e4?fx(e/1000,0)+" kJ":Math.abs(e)>=1000?fx(e/1000,2)+" kJ":fx(e,0)+" J";

/* ---------- ph-work ---------- */
/* b400: Play slides the box over d (hidden time t, 0 to 2 s). t = 0 is the rest state and shows the whole move (box at d, bar full),
   so a change while paused (PLAY387 puts t back to 0) keeps the full picture. WP = share of d covered. */
const WP=v=>{const t=+v.t||0;return t>0?Math.min(1,t/2):1};
function work(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F","Force F",0,50,1,cfg.F)+slider("th","Angle θ to the motion",0,180,5,cfg.th)+slider("d","Distance moved d",1,10,.5,cfg.d)+slider("t","Time t",0,2,.01,0)+ctl(),
 ro:()=>rof([["Part along the motion, F cosθ","fa"],["Work W = Fd cosθ","w"],["So the work is","sg"]]),
 run(v){const c=Math.cos(v.th*deg),fa=v.F*c,W=fa*v.d,pp=WP(v),FY=104,bw=34,bh=24,x0=34,x1=x0+v.d*20*pp,cx=x1+bw/2,cy=FY-bh/2;
  let s=T(4,12,"the box moves right, a distance d",{a:"start",fs:10,c:"var(--mu)",w:700})+Ln(10,FY,290,FY,"var(--mu)",2);
  s+=`<rect x="${x0}" y="${FY-bh}" width="${bw}" height="${bh}" rx="3" style="fill:none;stroke:var(--mu);stroke-width:1.2" stroke-dasharray="3 3"/><rect x="${f1(x1)}" y="${FY-bh}" width="${bw}" height="${bh}" rx="3" style="fill:var(--blue);stroke:none"/>`;
  s+=Ar(x0+bw/2,FY+14,cx,FY+14,"var(--mu)",1.8)+T((x0+cx)/2+bw/4,FY+28,"d = "+fx(v.d)+" m",{fs:10,c:"var(--mu)",w:700});
  const k=1.5,L=v.F*k,ex=cx+L*Math.cos(v.th*deg),ey=cy-L*Math.sin(v.th*deg);
  if(L>3)s+=Ar(cx,cy,ex,ey,"var(--orange)",2.6)+T(ex+Math.cos(v.th*deg)*10,ey-Math.sin(v.th*deg)*10+4,"F",{a:"middle",fs:11,w:700,c:"var(--orange)"});
  if(Math.abs(fa)*k>3)s+=Ln(ex,ey,cx+fa*k,cy,"var(--mu)",1,"2 3")+Ar(cx,cy+2,cx+fa*k,cy+2,"var(--orange)",2).replace("stroke-width:","stroke-dasharray:4 3;stroke-width:");
  /* work bar, −500 … +500 J */
  const by=172,sc=120/500;s+=Ln(150,by-12,150,by+12,"var(--mu)",1.5)+Ln(30,by,270,by,"var(--mu)",1,"2 4");
  if(Math.abs(W*pp)>.5)s+=`<rect x="${f1(W>0?150:150+W*pp*sc)}" y="${by-8}" width="${f1(Math.abs(W*pp)*sc)}" height="16" rx="3" style="fill:var(--blue);stroke:none"/>`;
  s+=T(150,by+28,"W = "+fx(W*pp,0)+" J",{fs:11,w:700,mono:1,c:"var(--tx)"})+T(32,by-14,"−",{fs:11,c:"var(--mu)"})+T(268,by-14,"+",{fs:11,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 210">${s}</svg>`,lab:{F:v.F+" N",th:v.th+"°",d:fx(v.d)+" m",t:fx(+v.t||0,2)+" s"},
   out:{fa:fx(fa)+" N",w:fx(W,0)+" J",sg:Math.abs(W)<.5?"zero":W>0?"positive":"negative"}}}}}

/* ---------- ph-brake ---------- */
function brake(cfg){const m=1200,MU=[.7,.4];return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("rd","Road",[[0,"Dry, μ = 0.7"],[1,"Wet, μ = 0.4"]],cfg.rd||0)+slider("v","Speed when braking starts",5,40,1,cfg.v)+slider("t","Time t",0,12,.02,0)+ctl(),
 ro:()=>rof([["Speed now","vn"],["Kinetic energy now","ke"],["Stopping distance v²/(2μg)","d"],["Time to stop","ts"]]),
 run(v){const mu=MU[+v.rd||0],a=mu*g,ts=v.v/a,d=v.v*v.v/(2*a),t=Math.min(v.t,ts),x=v.v*t-a*t*t/2,vn=v.v-a*t;
  const D=v.v*v.v/(2*MU[1]*g)*1.08,X=q=>20+q/D*262,ry=52;
  let s=T(4,12,"car 1200 kg · brakes locked from the start",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<rect x="10" y="${ry-16}" width="282" height="32" style="fill:var(--s2);stroke:none"/>`+Ln(10,ry,292,ry,"var(--mu)",1,"8 6");
  s+=Ln(X(d),ry-22,X(d),ry+22,"var(--bad)",2)+T(X(d),ry+34,"stops: "+fx(d)+" m",{a:X(d)>230?"end":"middle",fs:10,w:700,c:"var(--bad)"})+Ln(X(0),ry-22,X(0),ry+22,"var(--mu)",1.2);
  if(+v.rd==0){const dw=v.v*v.v/(2*MU[1]*g);s+=Ln(X(dw),ry-16,X(dw),ry+16,"var(--mu)",1,"3 3")+T(X(dw),ry-20,"wet",{fs:9,c:"var(--mu)",a:"end"})}
  s+=`<rect x="${f1(X(x)-14)}" y="${ry-8}" width="24" height="14" rx="3" style="fill:var(--blue);stroke:none"/>`;
  const Fr=frame({x:"speed when braking starts (m/s)",y:"stopping distance (m)",xr:[0,40],yr:[0,220],xs:10,ys:50,h:136,L:36,R:290,Tp:14}),GX=Fr.X,GY=Fr.Y;
  const par=mu=>{let p="";for(let i=0;i<=40;i++)p+=(i?"L":"M")+f1(GX(i))+" "+f1(GY(Math.min(220,i*i/(2*mu*g))));return p};
  let gb=`<path d="${par(.4)}" style="stroke:var(--mu);stroke-width:1.6;fill:none" stroke-dasharray="4 3"/><path d="${par(.7)}" style="stroke:var(--blue);stroke-width:2.2;fill:none"/>`;
  gb+=T(GX(40)-2,GY(190),"wet",{a:"end",fs:10,c:"var(--mu)"})+T(GX(40)-2,GY(126),"dry",{a:"end",fs:10,c:"var(--blue)"})+dot(GX(v.v),GY(d),4.5,"var(--orange)");
  s+=`<g transform="translate(0,92)">${Fr.g}${gb}${Fr.ax}</g>`;
  return {svg:`<svg viewBox="0 0 300 254">${s}</svg>`,lab:{v:v.v+" m/s",t:fx(v.t,2)+" s"},
   out:{vn:fx(vn)+" m/s",ke:J(m*vn*vn/2),d:fx(d)+" m",ts:fx(ts,2)+" s"}}}}}

/* ---------- ph-skate ---------- */
function skate(cfg){const m=50,W=10,H=10,mu=.15,DT=.004;
 const Y=(sh,x)=>sh?H*Math.abs(x)/W:H*(x/W)*(x/W),Yp=(sh,x)=>sh?(x>0?1:x<0?-1:0)*H/W:2*H*x/(W*W);
 return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sh","Track",[[0,"Bowl"],[1,"Straight ramps"]],cfg.sh||0)+pickc("fr","Friction",[[0,"Off"],[1,"On"]],cfg.fr||0)+slider("h","Start height h",1,10,.5,cfg.h)+slider("t","Time t",0,15,.02,0)+ctl(),
 ro:()=>rof([["Speed","sp"],["Height","y"],["Kinetic energy ½mv²","ke"],["Potential energy mgh","pe"],["Thermal energy","th"]])+`<style>${["ke","pe","th"].map(k=>`.ro div:has(>#${CUR_P}o_${k})>small`).join(",")}{flex-basis:100%}</style>`,/* the energy values always sit on their own line: a value that wrapped once it grew (0 J -> 175 J) made the tiles and controls jump up and down while it played */
 run(v){const sh=+v.sh,fr=+v.fr,h=v.h,E0=m*g*h;let x=sh?-h*W/H:-W*Math.sqrt(h/H),u=0,Q=0;
  const n=Math.round(v.t/DT);
  for(let i=0;i<n;i++){const p=Yp(sh,x),q=Math.sqrt(1+p*p),gs=-g*p/q,gn=g/q;
   if(fr){if(Math.abs(u)<.02&&Math.abs(gs)<=mu*gn){u=0;continue}
    const a=gs-(u!==0?Math.sign(u):Math.sign(gs))*mu*gn;const u2=u+a*DT;if(u!==0&&Math.sign(u2)!==Math.sign(u)&&Math.abs(gs)<=mu*gn){u=0}else u=u2;Q+=mu*m*gn*Math.abs(u)*DT}
   else u+=gs*DT;
   x+=u/q*DT;x=Math.max(-W,Math.min(W,x))}
  const y=Y(sh,x);let ke=m*u*u/2,pe=m*g*y;if(!fr){ke=Math.max(0,E0-pe);}
  const sp=Math.sqrt(2*ke/m);
  const PX=q=>104+q*9,PY=q=>196-q*15;
  let s=T(4,12,"skater 50 kg"+(fr?" · μ = 0.15":" · no friction"),{a:"start",fs:10,c:"var(--mu)",w:700});
  let d="";for(let i=0;i<=80;i++){const xx=-W+2*W*i/80;d+=(i?"L":"M")+f1(PX(xx))+" "+f1(PY(Y(sh,xx)))}
  s+=`<path d="${d}" style="stroke:var(--mu);stroke-width:3;fill:none"/>`+Ln(PX(-W),PY(h),PX(W),PY(h),"var(--mu)",1,"3 4")+T(PX(0),PY(h)-5,"start height",{fs:9,c:"var(--mu)"});
  const p=Yp(sh,x),q=Math.sqrt(1+p*p);s+=dot(PX(x)-p/q*7,PY(y)-7/q,6.5,"var(--orange)");
  /* bars */
  const bx=[212,232,252,274],B=e=>e/(m*g*H)*140,base=196,bars=[[ke,"var(--blue)","KE"],[pe,"var(--ok)","PE"],[Q,"var(--orange)","heat"],[ke+pe+Q,"var(--mu)","total"]];
  bars.forEach((b,i)=>{const hh=Math.max(0,B(b[0]));s+=`<rect x="${bx[i]}" y="${f1(base-hh)}" width="16" height="${f1(hh)}" rx="2" style="fill:${b[1]};stroke:none"/>`+T(bx[i]+8,base+13,b[2],{fs:9,w:700,c:b[1]})});
  s+=Ln(206,base,296,base,"var(--mu)",1)+Ln(206,base-B(E0),296,base-B(E0),"var(--mu)",1,"2 3");
  return {svg:`<svg viewBox="0 0 300 214">${s}</svg>`,lab:{h:fx(h)+" m",t:fx(v.t,2)+" s"},
   out:{sp:fx(sp,2)+" m/s",y:fx(y,2)+" m",ke:fx(ke,0)+" J",pe:fx(pe,0)+" J",th:fx(Q,0)+" J"}}}}}

/* ---------- ph-power ---------- */
function power(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("m","Your mass m",40,100,5,cfg.m)+slider("h","Height climbed h",3,30,1,cfg.h)+slider("T","Time taken",2,40,.5,cfg.T)+slider("t","Time t",0,40,.05,0)+ctl(),
 ro:()=>rof([["Energy needed, mgh","e"],["Power = energy ÷ time","p"],["In horsepower (746 W)","hp"]]),
 run(v){const E=v.m*g*v.h,P=E/v.T,fr=Math.min(1,v.t/v.T),N=12,x0=40,y0=196,sw=19,sh=14;
  let s=T(4,12,"g = 9.8 m/s²",{a:"start",fs:10,c:"var(--mu)",w:700});let d=`M${x0-20} ${y0}`;
  for(let i=0;i<N;i++)d+=`L${x0+i*sw} ${y0-i*sh}L${x0+i*sw} ${y0-(i+1)*sh}`;d+=`L${x0+N*sw+20} ${y0-N*sh}`;
  s+=`<path d="${d}" style="stroke:var(--mu);stroke-width:2;fill:none"/>`+Ln(x0+N*sw+14,y0,x0+N*sw+14,y0-N*sh,"var(--orange)",1.5)+T(x0+N*sw+20,y0-N*sh/2+4,"h = "+v.h+" m",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
  const k=fr*N,px=x0+k*sw,py=y0-k*sh-14;s+=`<g stroke="none"><circle cx="${f1(px)}" cy="${f1(py-12)}" r="6" style="fill:var(--blue)"/><rect x="${f1(px-5)}" y="${f1(py-6)}" width="10" height="18" rx="4" style="fill:var(--blue)"/></g>`;
  s+=T(296,12,fr>=1?"at the top":"climbing…",{a:"end",fs:10,c:"var(--mu)",w:700});
  /* power meter */
  const pm=Math.min(1,P/2000);s+=`<rect x="20" y="34" width="120" height="10" rx="5" style="fill:var(--s2);stroke:none"/><rect x="20" y="34" width="${f1(120*pm)}" height="10" rx="5" style="fill:var(--orange);stroke:none"/>`+T(20,28,"power "+fx(P,0)+" W",{a:"start",fs:10.5,w:700,mono:1,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 206">${s}</svg>`,lab:{m:v.m+" kg",h:v.h+" m",T:fx(v.T)+" s",t:fx(v.t,2)+" s"},
   out:{e:J(E),p:fx(P,0)+" W",hp:fx(P/746,2)+" hp"}}}}}

Object.assign(DEMOS,{
 "ph-work":work({title:"Work done by a force",F:40,th:30,d:5,
  hint:"Only the part of the force along the motion does work. Tilt the force to 90°: it still pushes, but does no work. Past 90° it works against the motion, and the work is negative, like friction."}),
 "ph-brake":brake({title:"Braking distance",rd:0,v:20,
  hint:"Friction does negative work F·d until the kinetic energy ½mv² is gone. Double the speed and there's 4 times the energy to remove, so 4 times the distance. On a wet road friction is weaker, so it takes longer still."}),
 "ph-skate":skate({title:"Energy on a skate track",sh:0,fr:0,h:6,
  hint:"No friction: KE and PE trade back and forth, but the total bar never moves. Switch to straight ramps: the speed at the bottom is the same, √(2gh). Friction on: the heat bar grows by exactly what KE + PE lose."}),
 "ph-power":power({title:"Climbing stairs",m:60,h:3,T:4,
  hint:"The energy is mgh however fast you climb. Take less time and the power, energy per second, goes up. A fit person can manage about 400 W up stairs for a few seconds; 1 horsepower is 746 W."})
});
})();
