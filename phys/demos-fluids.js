/* ===== Physics demos: fluids (unit "fl", 2026-12-04) =====
   ph-tank   Pressure at depth h in a still liquid, p = p₀ + ρgh, in three tank shapes. The probe's arrows show
             pressure pushing equally in all directions; the shape never changes the reading at a given depth.
   ph-buoy   A 20 cm cube of chosen density in a liquid. It floats with fraction ρ_obj/ρ_fluid under the surface,
             or sinks and rests on the floor. Weight, buoyant force (and the floor's push) drawn to scale.
   ph-pipe   Water flowing through a pipe that narrows (and can rise). Dots move at the local speed (A₁v₁ = A₂v₂);
             standpipes show the gauge pressure, from Bernoulli: p + ½ρv² + ρgh is the same along the pipe. */
(function(){
const {T,Ln,Ar,f1,ctl}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,P0=101.3;
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const poly=(pts,st)=>`<path d="${pts.map((p,i)=>(i?"L":"M")+f1(p[0])+" "+f1(p[1])).join("")}Z" style="${st}"/>`;
const WATER="fill:var(--blue);fill-opacity:.22;stroke:none";

/* ---------- ph-tank ---------- */
const LIQ=[["Water",1000],["Seawater",1025],["Mercury",13600]];
const SHP=[["Narrow",[70,120,70,120]],["Wide",[20,170,20,170]],["Wide at the top",[20,170,70,120]]];
function tank(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sh","Tank",SHP.map((q,i)=>[i,q[0]]),0)+pickc("lq","Liquid",LIQ.map((q,i)=>[i,q[0]]),0)+slider("h","Probe depth h",0,2,.05,cfg.h),
 ro:()=>rof([["Gauge pressure ρgh","pg"],["Absolute p₀ + ρgh","pa"],["Push on 1 cm² at the probe","F"]]),
 run(v){const rho=LIQ[+v.lq||0][1],[tl,tr,bl,br]=SHP[+v.sh||0][1],top=46,bot=166,S=60,pg=rho*g*v.h/1000,pmax=rho*g*2/1000;
  let s=T(4,12,"liquid 2.0 m deep · air above at p₀ = 101.3 kPa",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=poly([[tl,top],[tr,top],[br,bot],[bl,bot]],WATER);
  s+=Ln(tl,top-12,tl,top,"var(--mu)",2)+Ln(tl,top,bl,bot,"var(--mu)",2)+Ln(bl,bot,br,bot,"var(--mu)",2)+Ln(br,bot,tr,top,"var(--mu)",2)+Ln(tr,top,tr,top-12,"var(--mu)",2);
  s+=Ln(tl,top,tr,top,"var(--blue)",1.5);
  for(let x=tl+12;x<tr;x+=28)s+=Ar(x,top-16,x,top-3,"var(--mu)",1.4);
  const py=top+v.h*S,px=95,L=5+16*pg/pmax;
  s+=Ln(px+34,top,px+34,py,"var(--orange)",1,"2 2")+T(px+38,(top+py)/2+3,"h",{a:"start",fs:10,w:700,c:"var(--orange)"});
  if(v.h>0)s+=Ar(px,py-L-6,px,py-6,"var(--orange)",1.8)+Ar(px,py+L+6,px,py+6,"var(--orange)",1.8)+Ar(px-L-6,py,px-6,py,"var(--orange)",1.8)+Ar(px+L+6,py,px+6,py,"var(--orange)",1.8);
  s+=dot(px,py,4,"var(--orange)");
  /* pressure column on the right: absolute pressure scale */
  const bx=214,bw=26,pm=P0+pmax,Hb=120,yb=bot,bh=p=>p/pm*Hb;
  s+=`<rect x="${bx}" y="${f1(yb-bh(P0+pg))}" width="${bw}" height="${f1(bh(P0+pg))}" rx="2" style="fill:var(--blue);stroke:none"/>`+`<rect x="${bx}" y="${f1(yb-bh(P0))}" width="${bw}" height="${f1(bh(P0))}" rx="2" style="fill:var(--mu);opacity:.55;stroke:none"/>`;
  s+=Ln(bx-4,yb,bx+bw+4,yb,"var(--mu)",1)+T(bx+bw/2,yb+12,"p at probe",{fs:9,c:"var(--mu)"})+T(bx+bw+4,f1(yb-bh(P0)/2+3),"p₀",{a:"start",fs:9,c:"var(--mu)",w:700})+(pg>0?T(bx+bw+4,f1(yb-bh(P0)-bh(pg)/2+3),"ρgh",{a:"start",fs:9,c:"var(--blue)",w:700}):"");
  return {svg:`<svg viewBox="0 0 300 184">${s}</svg>`,lab:{h:fx(v.h,2)+" m"},
   out:{pg:fx(pg,1)+" kPa",pa:fx(P0+pg,1)+" kPa",F:fx((P0+pg)*1000*1e-4,2)+" N"}}}}}

/* ---------- ph-buoy ---------- */
const FL=[["Fresh water",1000],["Seawater",1025],["Oil",900]];
function buoy(cfg){const V=.008;return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("fl","Liquid",FL.map((q,i)=>[i,q[0]]),0)+slider("ro","Cube's density",100,3000,50,cfg.ro),
 ro:()=>rof([["Weight","W"],["Buoyant force","B"],["Result","r"]]),
 run(v){const rf=FL[+v.fl||0][1],ro=v.ro,W=ro*g*V,floats=ro<rf,fr=floats?ro/rf:1,B=rf*g*V*fr,N=W-B;
  const sy=62,by=188,side=60,cx=150,ty=floats?sy-(1-fr)*side:by-side,K=.3;
  let s=T(4,12,"a 20 cm cube (0.0080 m³) · "+FL[+v.fl||0][0].toLowerCase()+" "+rf+" kg/m³",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<rect x="40" y="${sy}" width="220" height="${by-sy}" style="${WATER}"/>`+Ln(40,sy-14,40,by,"var(--mu)",2)+Ln(40,by,260,by,"var(--mu)",2)+Ln(260,by,260,sy-14,"var(--mu)",2)+Ln(40,sy,260,sy,"var(--blue)",1.5);
  s+=`<rect x="${cx-side/2}" y="${f1(ty)}" width="${side}" height="${side}" rx="2" style="fill:var(--orange);fill-opacity:.85;stroke:none"/>`;
  const my=ty+side/2;
  s+=Ar(cx-10,my,cx-10,my+W*K,"var(--bad)",2.2)+T(cx-16,my+W*K-2,"W",{a:"end",fs:10,w:700,c:"var(--bad)"});
  s+=Ar(cx+10,my,cx+10,my-B*K,"var(--blue)",2.2)+T(cx+16,my-B*K+10,"B",{a:"start",fs:10,w:700,c:"var(--blue)"});
  if(!floats&&N>0)s+=Ar(cx+side/2+14,by,cx+side/2+14,by-N*K,"var(--ok)",2)+T(cx+side/2+18,by-N*K/2,"floor",{a:"start",fs:9.5,w:700,c:"var(--ok)"});
  if(floats)s+=T(cx+side/2+6,sy+fr*side/2+3,f1(fr*100,0)+"% under",{a:"start",fs:9.5,w:700,c:"currentColor"});
  return {svg:`<svg viewBox="0 0 300 ${f1(Math.max(by+8,my+W*K+6))}">${s}</svg>`,lab:{ro:ro+" kg/m³"},
   out:{W:fx(W,1)+" N",B:fx(B,1)+" N",r:floats?"floats, "+f1(fr*100,0)+"% under":ro==rf?"hovers, fully under":"sinks; feels "+fx(N,1)+" N"}}}}}

/* ---------- ph-pipe ---------- */
function pipe(cfg){const TT=4,d1=.04,A1=Math.PI*d1*d1/4,rho=1000,p1=150;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("q","Flow rate Q",.5,3,.25,cfg.q)+slider("r","Narrow area ÷ wide area",.2,1,.05,cfg.r)+slider("h","Narrow part raised by",0,3,.5,cfg.h)+slider("t","Time t (slowed down)",0,TT,.01,0)+ctl(),
 ro:()=>rof([["Speed, wide part","v1"],["Speed, narrow part","v2"],["Pressure, wide part","p1"],["Pressure, narrow part","p2"]]),
 run(v){const Q=v.q/1000,A2=A1*v.r,v1=Q/A1,v2=Q/A2,p2=p1+.5*rho*(v1*v1-v2*v2)/1000-rho*g*v.h/1000;
  /* geometry in px: wide 20–120, taper 120–160, narrow 160–290; half-height 18 px wide, 18√r narrow; rise 5.9 px per m */
  const yc0=150,H1=18,H2=18*Math.sqrt(v.r),rise=rho*g/1000*.6*v.h;/* same px per kPa as the standpipes: 0.6 px/kPa, so a metre of rise is 5.9 px */
  const hh=x=>x<120?H1:x<160?H1+(H2-H1)*(x-120)/40:H2,yc=x=>x<120?yc0:x<160?yc0-rise*(x-120)/40:yc0-rise;
  let top="",bt="";for(let x=20;x<=290;x+=5){top+=(x>20?"L":"M")+x+" "+f1(yc(x)-hh(x));}for(let x=290;x>=20;x-=5){bt+="L"+x+" "+f1(yc(x)+hh(x))}
  let s=T(4,12,"water · 4.0 cm pipe · gauge pressure "+p1+" kPa in the wide part",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<path d="${top}${bt}Z" style="${WATER}"/><path d="${top}" style="stroke:var(--mu);stroke-width:2;fill:none"/><path d="M${bt.slice(1)}" style="stroke:var(--mu);stroke-width:2;fill:none"/>`;
  /* dots: equally spaced in volume, moving with the flow (slowed down: 25 px per m/s in the wide part) */
  const xs=[],cum=[0];for(let x=20;x<=290;x++){xs.push(x);if(x>20)cum.push(cum[cum.length-1]+hh(x)*hh(x))}
  const tot=cum[cum.length-1],gap=tot/12,shift=(v.t*v1*25*H1*H1)%gap;
  for(let k=0;k<13;k++){const c=k*gap+shift;if(c>tot)break;let i=0;while(i<cum.length-1&&cum[i+1]<c)i++;const x=xs[i];
   for(const fy of[-.5,0,.5])s+=dot(x,yc(x)+fy*hh(x),2.2,"currentColor")}
  /* standpipes: column height ∝ gauge pressure, 150 kPa → 90 px (0.6 px per kPa, the same for both) */
  const sp=(x,p,l)=>{const y0=yc(x)-hh(x),hp=Math.max(0,p)*.6;return Ln(x-5,y0,x-5,y0-96,"var(--mu)",1.2)+Ln(x+5,y0,x+5,y0-96,"var(--mu)",1.2)+`<rect x="${x-4}" y="${f1(y0-hp)}" width="8" height="${f1(hp)}" style="fill:var(--blue);fill-opacity:.6;stroke:none"/>`+T(x+9,f1(y0-hp+4),l,{a:"start",fs:9.5,w:700,c:"var(--blue)"})};
  s+=sp(60,p1,"p₁")+sp(225,p2,"p₂");
  s+=T(70,yc0+H1+16,"v₁ = "+fx(v1,2)+" m/s",{fs:10,w:700,c:"var(--orange)"})+T(225,yc0-rise+H2+16,"v₂ = "+fx(v2,2)+" m/s",{fs:10,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 190">${s}</svg>`,lab:{q:fx(v.q,2)+" L/s",r:fx(v.r,2),h:fx(v.h,1)+" m",t:fx(v.t,2)+" s"},
   out:{v1:fx(v1,2)+" m/s",v2:fx(v2,2)+" m/s",p1:p1+" kPa",p2:fx(p2,1)+" kPa"}}}}}

Object.assign(DEMOS,{
 "ph-tank":tank({title:"Pressure at depth",h:1,
  hint:"Move the probe down: the pressure grows steadily with depth, ρgh on top of the air's p₀. Switch tank shapes at the same depth: the reading doesn't change. Only depth and the liquid's density matter. Try mercury, 13.6 times denser."}),
 "ph-buoy":buoy({title:"Floating and sinking",ro:600,
  hint:"Under 1000 kg/m³ the cube floats, with exactly ρ_cube/ρ_water of it under the surface, so B = W. Push it past the liquid's density and it sinks: the buoyant force is maxed out and the floor holds up the rest. Try seawater and oil."}),
 "ph-pipe":pipe({title:"Flow in a narrowing pipe",q:1.5,r:.4,h:0,
  hint:"Play it. The dots speed up in the narrow part: the same volume per second has to squeeze through a smaller area. And the standpipe there is lower: faster water, lower pressure. Raise the narrow part and the pressure drops further."})
});
})();
