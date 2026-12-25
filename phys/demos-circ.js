/* ===== Physics demos: circular motion and gravity (unit "circ", 2026-12-04) =====
   ph-circle   Top view of a ball on a string moving in a circle at constant speed. Velocity is tangent, acceleration
               v²/r points to the centre. "Cut at the top": the string lets go and the ball flies off along the
               tangent in a straight line (no outward force).
   ph-curve    Front view of a 1000 kg car on a curve, flat or banked at θ. The net force must point at the centre
               (mv²/r); gravity, the normal force and friction supply it. Friction needed vs μₛN = 0.7N says whether
               the car holds, skids outward or slides down the bank.
   ph-loop     A 60 kg rider on a vertical loop, at the top or the bottom. N = m(v²/r − g) at the top, m(v²/r + g) at
               the bottom. Below √(gr) at the top the track can't push, and the car leaves it.
   ph-gravity  Gravity against distance from Earth's centre: g = 9.8 (R/d)², with the ISS and geostationary heights
               marked, and your weight at height h.
   ph-orbit    A satellite in a circular orbit at height h: v = √(GM/r), period 2πr/v, drawn to scale with the
               geostationary orbit. The satellite's mass changes nothing. */
(function(){
const {T,Ln,Ar,f1,frame,ctl}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,deg=Math.PI/180;
const cl=(L,mx)=>Math.min(L,mx||110);
function force(x,y,L,ang,c,lab,o){if(L<3)return "";const ux=Math.cos(ang*deg),uy=-Math.sin(ang*deg),ex=x+L*ux,ey=y+L*uy;
 return Ar(x,y,ex,ey,c,2.6)+(lab?T(ex+ux*11+(o&&o.dx||0),ey+uy*11+4+(o&&o.dy||0),lab,{a:Math.abs(ux)<.3?"middle":ux>0?"start":"end",fs:11,w:700,c}):"")}
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;

/* ---------- ph-circle ---------- */
function circle(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("cut","String",[[0,"Holding"],[1,"Cut at the top"]],cfg.cut||0)+slider("r","Radius r",1,10,.5,cfg.r)+slider("v","Speed v",1,20,.5,cfg.v)+slider("t","Time t",0,8,.02,0)+ctl(),
 ro:()=>rof([["Acceleration v²/r","a"],["One lap takes","T"],["Net force points","n"]]),
 run(v){const r=v.r,sp=v.v,w=sp/r,acc=sp*sp/r,P=2*Math.PI*r/sp,cx=150,cy=112,R=78,t=v.t,tc=Math.PI/2/w,free=+v.cut&&t>tc;
  let s=T(4,12,"top view · constant speed",{a:"start",fs:10,c:"var(--mu)",w:700})+`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:var(--mu);stroke-width:1.2" stroke-dasharray="4 4"/>`+dot(cx,cy,3,"var(--mu)");
  const Lv=16+44*sp/20,La=12+48*acc/(acc+25);let x,y,ux,uy;
  if(free){x=Math.max(-30,cx-R/r*sp*(t-tc));y=cy-R;ux=-1;uy=0;s+=Ln(cx,cy-R,x,y,"var(--orange)",1.5,"3 3");
   if(x>-10)s+=Ar(x,y,x-Lv,y,"var(--blue)",2.6)+T(x-Lv-6,y+4,"v",{a:"end",fs:11,w:700,c:"var(--blue)"});
   s+=T(cx,cy-R-10,"string cut here",{fs:10,c:"var(--orange)",w:700})+T(cx,cy+R+20,"no force now: a straight line",{fs:10.5,w:700,c:"var(--orange)"})}
  else{const a=w*t;x=cx+R*Math.cos(a);y=cy-R*Math.sin(a);ux=-Math.sin(a);uy=-Math.cos(a);
   s+=Ln(cx,cy,x,y,"var(--mu)",1.5);
   s+=Ar(x,y,x+Lv*ux,y+Lv*uy,"var(--blue)",2.6)+T(x+(Lv+11)*ux,y+(Lv+11)*uy+4,"v",{fs:11,w:700,c:"var(--blue)"});
   const ax=(cx-x)/R,ay=(cy-y)/R;s+=Ar(x,y,x+La*ax,y+La*ay,"var(--orange)",2.6)+T(x+(La+10)*ax-ay*9,y+(La+10)*ay+ax*9+4,"a",{fs:11,w:700,c:"var(--orange)"})}
  s+=dot(x,y,7,"var(--blue)");
  return {svg:`<svg viewBox="0 0 300 220">${s}</svg>`,lab:{r:fx(r)+" m",v:fx(sp)+" m/s",t:fx(t,2)+" s"},
   out:{a:free?"0":fx(acc,acc<10?2:1)+" m/s²",T:fx(P,2)+" s",n:free?"nowhere (no force)":"toward the centre"}}}}}

/* ---------- ph-curve ---------- */
function curve(cfg){const m=1000,us=.7;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("th","Bank angle θ",0,40,1,cfg.th)+slider("v","Speed v",5,40,1,cfg.v)+slider("r","Curve radius r",20,200,5,cfg.r),
 ro:()=>rof([["Net force needed, mv²/r","need"],["Friction needed","f"],["Most friction μₛN","fm"],["Fastest safe speed","vm"],["The car","st"]]),
 run(v){const th=v.th*deg,c=Math.cos(th),sn=Math.sin(th),ac=v.v*v.v/v.r,need=m*ac,f=m*(ac*c-g*sn),N=m*(g*c+ac*sn),fm=us*N;
  const ok=Math.abs(f)<=fm+1e-6,st=ok?"holds the curve":f>0?"skids outward":"slides down the bank";
  const vm=c>us*sn?Math.sqrt(v.r*g*(sn+us*c)/(c-us*sn)):Infinity;
  let s=T(4,12,"front view · car 1000 kg · μₛ = 0.7",{a:"start",fs:10,c:"var(--mu)",w:700})+T(4,30,"← centre of the curve",{a:"start",fs:10.5,c:"var(--orange)",w:700});
  const px=160,py=150,ux=c,uy=-sn,nx=-sn,ny=-c,Lr=150;
  s+=`<path d="M${f1(px-Lr*ux)} ${f1(py-Lr*uy)}L${f1(px+Lr*ux)} ${f1(py+Lr*uy)}L${f1(px+Lr*ux)} 220L${f1(px-Lr*ux)} 220Z" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`;
  const bw=64,bh=26,P=(a,b)=>`${f1(px+a*ux+b*nx)} ${f1(py+a*uy+b*ny)}`;
  s+=`<path d="M${P(-bw/2,4)}L${P(bw/2,4)}L${P(bw/2,bh)}L${P(-bw/2,bh)}Z" style="fill:var(--blue);stroke:none"/>`+dot(px+(-20)*ux+3*nx,py+(-20)*uy+3*ny,4,"var(--mu)")+dot(px+20*ux+3*nx,py+20*uy+3*ny,4,"var(--mu)");
  const k=55/(m*g),cx=px+15*nx,cy=py+15*ny;
  s+=force(cx,cy,cl(m*g*k),270,"var(--bad)","mg",{dx:12,dy:-4});
  s+=force(cx,cy,cl(N*k),90+v.th,"var(--ok)","N");
  if(Math.abs(f)*k>3){const fa=f>0?180+v.th:v.th,L=cl(Math.min(Math.abs(f),fm*1.6)*k,90);s+=force(px,py,L,fa,ok?"var(--blue)":"var(--bad)","f",{dy:12})}
  const ny0=py+36;s+=Ar(px+30,ny0,px+30-cl(need*k,120),ny0,"var(--orange)",2.4)+T(px+36,ny0+4,"net force",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
  s+=T(296,30,st,{a:"end",fs:11,w:700,c:ok?"var(--ok)":"var(--bad)"});
  return {svg:`<svg viewBox="0 0 300 214">${s}</svg>`,lab:{th:v.th+"°"+(v.th?"":" (flat)"),v:v.v+" m/s",r:v.r+" m"},
   out:{need:fx(need/1000,2)+" kN",f:Math.abs(f)<1?"none":fx(Math.abs(f)/1000,2)+" kN "+(f>0?(v.th?"inward, down the bank":"toward the centre"):"outward, up the bank"),fm:fx(fm/1000,2)+" kN",vm:vm>500?"any":fx(vm)+" m/s",st}}}}}

/* ---------- ph-loop ---------- */
function loop(cfg){const m=60;return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("at","Car at",[[0,"Top"],[1,"Bottom"]],cfg.at||0)+slider("v","Speed there v",0,30,.5,cfg.v)+slider("r","Loop radius r",5,20,.5,cfg.r),
 ro:()=>rof([["Track pushes, N","n"],["Rider feels","fe"],["Slowest speed at the top, √(gr)","vm"]]),
 run(v){const top=!+v.at,ac=v.v*v.v/v.r,Nraw=top?m*(ac-g):m*(ac+g),off=top&&Nraw<0,N=Math.max(0,Nraw),vm=Math.sqrt(g*v.r);
  const cx=150,cy=112,R=82;let s=T(4,12,"rider 60 kg · g = 9.8 m/s²",{a:"start",fs:10,c:"var(--mu)",w:700})+`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:var(--mu);stroke-width:4"/>`;
  const y=top?cy-R+9:cy+R-9,k=34/(m*g);
  if(off){const sc=R/v.r;let d=`M${cx} ${y}`;for(let i=1;i<=20;i++){const tt=i*.06;d+=`L${f1(cx+v.v*tt*sc)} ${f1(y+g*tt*tt/2*sc)}`}s+=`<path d="${d}" style="stroke:var(--bad);stroke-width:1.6;fill:none" stroke-dasharray="4 3"/>`+T(296,30,"leaves the track",{a:"end",fs:11,w:700,c:"var(--bad)"})}
  s+=`<rect x="${cx-15}" y="${y-7}" width="30" height="14" rx="4" style="fill:var(--blue);stroke:none"/>`;
  s+=force(cx-9,y,cl(m*g*k,90),270,"var(--bad)","mg");
  if(N*k>2)s+=force(cx+9,y,cl(N*k,90),top?270:90,"var(--ok)","N");
  const net=top?m*g+N:N-m*g;if(Math.abs(net)*k>2&&!off)s+=Ar(cx+46,y,cx+46,y+(top?1:-1)*cl(Math.abs(net)*k,90),"var(--orange)",2.4)+T(cx+52,y+(top?24:-18),"net",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
  s+=T(cx,cy+4,top?"top of the loop":"bottom of the loop",{fs:10.5,c:"var(--mu)",w:700});
  return {svg:`<svg viewBox="0 0 300 222">${s}</svg>`,lab:{v:fx(v.v)+" m/s",r:fx(v.r)+" m"},
   out:{n:off?"0 (too slow)":fx(N,0)+" N",fe:off?"falling":fx(N/(m*g),2)+" × own weight",vm:fx(vm)+" m/s"}}}}}

/* ---------- ph-gravity ---------- */
function gravity(cfg){const RE=6371;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("h","Height above the ground h",0,36000,100,cfg.h)+slider("m","Your mass m",40,120,5,cfg.m),
 ro:()=>rof([["Gravity there, g","g"],["Your weight","w"],["Distance from Earth's centre","d"]]),
 run(v){const d=RE+v.h,x=d/RE,gg=g/(x*x);
  const Fr=frame({x:"distance from Earth's centre (Earth radii)",y:"g (m/s²)",xr:[0,7],yr:[0,10],xs:1,ys:2,h:150,L:42,R:292,Tp:12}),X=Fr.X,Y=Fr.Y;
  let s=T(4,12,"g = 9.8 at the ground, then 1/d²",{a:"start",fs:10,c:"var(--mu)",w:700});
  const ER=X(1)-X(0),sy=64;s+=`<circle cx="${f1(X(0))}" cy="${sy}" r="${f1(ER)}" style="fill:var(--blue);opacity:.45;stroke:none"/>`+T(X(0)+4,sy+4,"Earth",{a:"start",fs:10,w:700,c:"#fff"});
  s+=Ln(X(1),sy,X(7),sy,"var(--mu)",1,"2 4")+dot(X(x),sy,5,"var(--orange)")+T(X(x)+(x<1.6?8:0),sy+(x<1.6?18:-11),"you",{a:x<1.6?"start":"middle",fs:10,w:700,c:"var(--orange)"});
  let p="";for(let i=0;i<=60;i++){const xx=1+6*i/60;p+=(i?"L":"M")+f1(X(xx))+" "+f1(Y(g/(xx*xx)))}
  let gb=`<path d="${p}" style="stroke:var(--blue);stroke-width:2.2;fill:none"/>`;
  const mk=(h,l,dy,a)=>{const xx=(RE+h)/RE;return dot(X(xx),Y(g/(xx*xx)),3,"var(--mu)")+T(X(xx)+(a?-2:6),Y(g/(xx*xx))+dy,l,{a:a||"start",fs:9.5,c:"var(--mu)"})};
  gb+=mk(400,"ISS",-6)+mk(35786,"geostationary",-9,"end")+dot(X(x),Y(gg),4.5,"var(--orange)");
  s+=`<g transform="translate(0,110)">${Fr.g}${gb}${Fr.ax}</g>`;
  return {svg:`<svg viewBox="0 0 300 278">${s}</svg>`,lab:{h:v.h.toLocaleString("en-US")+" km",m:v.m+" kg"},
   out:{g:fx(gg,gg<1?3:2)+" m/s²",w:fx(v.m*gg,0)+" N",d:Math.round(d).toLocaleString("en-US")+" km ("+fx(x,2)+" R)"}}}}}

/* ---------- ph-orbit ---------- */
function orbit(cfg){const RE=6371,GM=3.986e14,GEO=42164;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("h","Orbit height h",200,36000,100,cfg.h)+slider("m","Satellite mass",100,10000,100,cfg.m)+slider("t","Time t (hours)",0,24,.05,0)+ctl(),
 ro:()=>rof([["Orbit speed","v"],["One orbit takes","P"],["Gravity there, g","g"],["Gravity's pull on it","F"]]),/* the pull grows with the mass while v and the period stay: the mass slider shows that */
 run(v){const r=(RE+v.h)*1e3,sp=Math.sqrt(GM/r),P=2*Math.PI*r/sp,gg=GM/(r*r),a=2*Math.PI*v.t*3600/P;
  const cx=150,cy=116,S=98/GEO,R=(RE+v.h)*S;
  let s=T(4,12,"drawn to scale",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<circle cx="${cx}" cy="${cy}" r="${f1(GEO*S)}" style="fill:none;stroke:var(--mu);stroke-width:1;opacity:.5" stroke-dasharray="2 4"/>`+T(296,12,"geostationary orbit",{a:"end",fs:9.5,c:"var(--mu)"});
  s+=`<circle cx="${cx}" cy="${cy}" r="${f1(RE*S)}" style="fill:var(--blue);opacity:.55;stroke:none"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="${f1(R)}" style="fill:none;stroke:var(--blue);stroke-width:1.4" stroke-dasharray="4 3"/>`;
  const x=cx+R*Math.cos(a),y=cy-R*Math.sin(a),ux=-Math.sin(a),uy=-Math.cos(a),Lv=10+3*sp/1000,La=Math.min(30,8+2.4*gg);
  s+=Ar(x,y,x+Lv*ux,y+Lv*uy,"var(--blue)",2.4)+T(Math.min(292,Math.max(8,x+(Lv+10)*ux)),Math.min(204,Math.max(20,y+(Lv+10)*uy+4)),"v",{fs:11,w:700,c:"var(--blue)"});
  if(R>RE*S+La+6)s+=Ar(x,y,x+La*(cx-x)/R,y+La*(cy-y)/R,"var(--orange)",2.2);
  s+=dot(x,y,3.2,"var(--orange)");/* the mass changes nothing, so the dot never grows */
  s+=T(4,218,"mass cancels: same orbit",{a:"start",fs:9,c:"var(--mu)"});/* why the Satellite mass slider changes only its number */
  const Pt=P<3*3600?fx(P/60,1)+" min":fx(P/3600,2)+" h";
  return {svg:`<svg viewBox="0 0 300 222">${s}</svg>`,lab:{h:v.h.toLocaleString("en-US")+" km",m:v.m.toLocaleString("en-US")+" kg",t:fx(v.t,2)+" h"},
   out:{v:fx(sp/1000,2)+" km/s",P:Pt,g:fx(gg,2)+" m/s²",F:v.m*gg<1000?fx(v.m*gg,0)+" N":fx(v.m*gg/1000,2)+" kN"}}}}}

Object.assign(DEMOS,{
 "ph-circle":circle({title:"Moving in a circle",cut:0,r:4,v:6,
  hint:"Play it: the speed never changes, but the velocity arrow keeps turning, so there is an acceleration, v²/r toward the centre. Cut the string and the ball doesn't fly outward; it carries straight on along the tangent."}),
 "ph-curve":curve({title:"A car on a curve",th:0,v:20,r:80,
  hint:"On a flat road only friction can pull the car toward the centre. Go faster or tighten the curve and the friction needed grows as v²/r until the car skids. Bank the road and the normal force tips inward and does part of the job."}),
 "ph-loop":loop({title:"A roller-coaster loop",at:0,v:12,r:10,
  hint:"At the bottom the track must hold you up and turn you, so you feel heavy. At the top gravity already points at the centre, so the track pushes less. Slower than √(gr) at the top and gravity alone is too much: the car leaves the track."}),
 "ph-gravity":gravity({title:"Gravity with height",h:400,m:70,
  hint:"Gravity weakens as 1/d², but d is measured from Earth's centre, 6371 km down. At the ISS, 400 km up, g is still about 8.7 m/s². Astronauts float because they're falling, not because gravity is gone."}),
 "ph-orbit":orbit({title:"Satellite orbits",h:400,m:1000,
  hint:"Lower orbits are faster: the ISS laps Earth in about 92 minutes. Raise it to about 35,800 km and one orbit takes a day, so it hangs over one spot: geostationary. Change the satellite's mass: nothing else changes."})
});
})();
