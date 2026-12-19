/* ===== Physics demos: temperature and heat (unit "th", 2026-12-04) =====
   ph-expand   A bridge deck fixed at one end with an expansion gap of 60 mm at 20 °C. ΔL = αL₀ΔT; the deck is drawn
               at scale except its length change, shown 1 px per mm. Too hot and the gap closes.
   ph-gas      0.10 mol of gas in a box with a movable wall: pV = nRT. Dots move at a speed ∝ √T (slowed down).
   ph-calor    A hot metal block dropped into 20 °C water in an insulated cup; both temperatures approach the
               mixing temperature (m₁c₁T₁ + m₂c₂T₂)/(m₁c₁ + m₂c₂). The time scale is only illustrative.
   ph-phase    0.20 kg of ice at −20 °C heated to steam at 120 °C: temperature against heat added, with the
               flat steps at melting and boiling (latent heat).
   ph-conduct  Heat conducted through a 10 m² wall: P = kAΔT/d, with the temperature falling steadily across it. */
(function(){
const {T,Ln,Ar,f1,frame,ctl}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const path=(pts,X,Y)=>pts.map((p,i)=>(i?"L":"M")+f1(X(p[0]))+" "+f1(Y(p[1]))).join("");
const SUP={"-":"⁻","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};
const sci=x=>{const e=Math.floor(Math.log10(x)),m=x/Math.pow(10,e);return f1(m,2)+" × 10"+String(e).split("").map(c=>SUP[c]).join("")};

/* ---------- ph-expand ---------- */
const MAT=[["Steel",12e-6],["Concrete",12e-6],["Aluminium",23e-6]];
function expand(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("mt","Deck",MAT.map((q,i)=>[i,q[0]]),0)+slider("L","Deck length L₀",10,100,5,cfg.L)+slider("T","Temperature",-20,50,1,cfg.T),
 ro:()=>rof([["Change in length ΔL = αL₀ΔT","dl"],["Expansion gap","gap"],["In kelvin","k"]]),
 run(v){const a=MAT[+v.mt||0][1],dT=v.T-20,dl=a*v.L*dT*1000,gap=60-dl,jam=gap<=0;
  const y=96,x0=40,W=50+(v.L-10)/90*90,xe=x0+W+Math.min(60,dl),wall=x0+W+60;
  let s=T(4,12,"gap 60 mm at 20 °C · length change drawn 1 px per mm",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<rect x="${x0-20}" y="${y}" width="20" height="56" style="fill:var(--mu);opacity:.6;stroke:none"/><rect x="${wall}" y="${y}" width="40" height="56" style="fill:var(--mu);opacity:.6;stroke:none"/>`;
  s+=`<rect x="${x0}" y="${y}" width="${f1(xe-x0)}" height="14" rx="1" style="fill:${jam?"var(--bad)":"var(--blue)"};stroke:none"/>`;
  s+=Ln(x0+W,y-8,x0+W,y+22,"var(--mu)",1,"2 2")+T(x0+W,y-12,"20 °C end",{fs:9,c:"var(--mu)"});
  if(!jam)s+=Ln(xe,y+28,wall,y+28,"var(--orange)",1.2)+Ln(xe,y+24,xe,y+32,"var(--orange)",1.2)+Ln(wall,y+24,wall,y+32,"var(--orange)",1.2)+T((xe+wall)/2,y+44,fx(gap,0)+" mm",{fs:10,w:700,c:"var(--orange)"});
  else s+=T(wall-40,y+44,"gap closed: the deck pushes on the abutment",{a:"end",fs:10,w:700,c:"var(--bad)"});
  /* thermometer */
  const tx=270,tb=62,tt=24,ty=t=>tb-(t+20)/70*(tb-tt);s+=`<rect x="${tx-4}" y="${tt-2}" width="8" height="${tb-tt+4}" rx="4" style="fill:none;stroke:var(--mu);stroke-width:1.2"/><rect x="${tx-2}" y="${f1(ty(v.T))}" width="4" height="${f1(tb-ty(v.T)+2)}" style="fill:var(--orange);stroke:none"/>`+dot(tx,tb+5,5,"var(--orange)")+T(tx-10,f1(ty(v.T)+3),v.T+" °C",{a:"end",fs:10,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 168">${s}</svg>`,lab:{L:v.L+" m",T:v.T+" °C"},
   out:{dl:(dl>=0?"+":"")+fx(dl,1)+" mm",gap:jam?"closed (needs "+fx(-gap,0)+" mm more)":fx(gap,0)+" mm",k:fx(v.T+273.15,2)+" K"}}}}}

/* ---------- ph-gas ---------- */
const R=8.314,NMOL=.1,NDOT=30;
const SEED=Array.from({length:NDOT},(_,i)=>{const r=k=>{const x=Math.sin((i+1)*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)};const a=r(3)*2*Math.PI;return [r(1),r(2),Math.cos(a),Math.sin(a),.6+.8*r(4)]});
const tri=x=>{const m=((x%2)+2)%2;return m<1?m:2-m};
function gas(cfg){const TT=10;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("T","Temperature T",100,600,10,cfg.T)+slider("V","Volume V",1,5,.25,cfg.V)+slider("t","Time t (slowed down)",0,TT,.01,0)+ctl(),
 ro:()=>rof([["Pressure p = nRT/V","p"],["Average KE per molecule, (3/2)kT","ke"],["Typical speed (nitrogen)","vr"]]),
 run(v){const p=NMOL*R*v.T/(v.V/1000)/1000,ke=1.5*1.381e-23*v.T,vr=Math.sqrt(3*R*v.T/.028);
  const x0=20,y0=30,H=120,W=v.V*46,sp=.06*Math.sqrt(v.T/300);
  let s=T(4,12,"0.10 mol of gas · box 1 m deep into the screen, not to scale",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<path d="M${x0+W} ${y0}L${x0} ${y0}L${x0} ${y0+H}L${x0+W} ${y0+H}" style="stroke:var(--mu);stroke-width:2;fill:none"/>`;
  s+=`<rect x="${f1(x0+W)}" y="${y0-4}" width="8" height="${H+8}" rx="2" style="fill:var(--orange);stroke:none"/>`+Ln(x0+W+8,y0+H/2,x0+W+30,y0+H/2,"var(--orange)",3);
  SEED.forEach(q=>{const x=x0+5+tri(q[0]+q[2]*q[4]*sp*v.t*300/W)*(W-10),y=y0+5+tri(q[1]+q[3]*q[4]*sp*v.t*300/H)*(H-10);s+=dot(x,y,3,"var(--blue)")});
  /* pressure gauge bar on the right */
  const gx=274,gb=150,gh=p=>Math.min(1,p/520)*110;s+=`<rect x="${gx}" y="${f1(gb-gh(p))}" width="14" height="${f1(gh(p))}" rx="2" style="fill:var(--blue);stroke:none"/>`+Ln(gx-3,gb,gx+17,gb,"var(--mu)",1)+T(gx+7,gb+12,"p",{fs:10,w:700,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 166">${s}</svg>`,lab:{T:v.T+" K ("+fx(v.T-273.15,0)+" °C)",V:fx(v.V,2)+" L",t:fx(v.t,2)+" s"},
   out:{p:fx(p,0)+" kPa",ke:sci(ke)+" J",vr:fx(vr,0)+" m/s"}}}}}

/* ---------- ph-calor ---------- */
const MET=[["Aluminium",900],["Iron",450],["Copper",385]];
function calor(cfg){const TT=60,TW=20,CW=4186,tau=10;return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("mt","Metal block",MET.map((q,i)=>[i,q[0]]),0)+slider("m","Block mass",.1,1,.05,cfg.m)+slider("Th","Block starts at",50,200,5,cfg.Th)+slider("mw","Water mass (at 20 °C)",.1,1,.05,cfg.mw)+slider("t","Time t",0,TT,.1,0)+ctl(5),
 ro:()=>rof([["Final temperature","tf"],["Heat passed to the water","q"],["Block now, water now","now"]]),
 run(v){const c=MET[+v.mt||0][1],C1=v.m*c,C2=v.mw*CW,Tf=(C1*v.Th+C2*TW)/(C1+C2),e=Math.exp(-v.t/tau),Tb=Tf+(v.Th-Tf)*e,Tw=Tf+(TW-Tf)*e,Q=C2*(Tf-TW);
  const Fr=frame({x:"t (s)",y:"T (°C)",xr:[0,TT],yr:[0,200],xs:10,ys:50,h:160,L:36,R:290,Tp:32}),X=Fr.X,Y=Fr.Y,a=[],b=[];
  for(let i=0;i<=120;i++){const t=TT*i/120;if(t>v.t)break;const ee=Math.exp(-t/tau);a.push([t,Tf+(v.Th-Tf)*ee]);b.push([t,Tf+(TW-Tf)*ee])}a.push([v.t,Tb]);b.push([v.t,Tw]);
  let g=Ln(X(0),Y(Tf),X(TT),Y(Tf),"var(--mu)",1,"3 3")+T(X(TT)-2,Y(Tf)-4,"final "+fx(Tf,1)+" °C",{a:"end",fs:9.5,c:"var(--mu)",w:700});
  g+=`<path d="${path(a,X,Y)}" style="stroke:var(--orange);stroke-width:2.2;fill:none"/><path d="${path(b,X,Y)}" style="stroke:var(--blue);stroke-width:2.2;fill:none"/>`+dot(X(v.t),Y(Tb),3.5,"var(--orange)")+dot(X(v.t),Y(Tw),3.5,"var(--blue)");
  const s=T(4,12,"insulated cup · time scale only illustrative",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,"block",{a:"end",fs:10,w:700,c:"var(--orange)"})+T(256,12,"water",{a:"end",fs:10,w:700,c:"var(--blue)"})+Fr.g+g+Fr.ax;
  return {svg:`<svg viewBox="0 0 300 206">${s}</svg>`,lab:{m:fx(v.m,2)+" kg",Th:v.Th+" °C",mw:fx(v.mw,2)+" kg",t:fx(v.t,0)+" s"},
   out:{tf:fx(Tf,1)+" °C",q:fx(Q/1000,1)+" kJ",now:fx(Tb,1)+" °C, "+fx(Tw,1)+" °C"}}}}}

/* ---------- ph-phase ---------- */
const M=.2,CI=2100,LF=334000,CWA=4186,LV=2.26e6,CS=2010;
const SEG=[[M*CI*20,-20,0,"warming ice"],[M*LF,0,0,"melting"],[M*CWA*100,0,100,"warming water"],[M*LV,100,100,"boiling"],[M*CS*20,100,120,"warming steam"]];
const QT=SEG.reduce((a,q)=>a+q[0],0);
function phase(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("t","Heat added Q (kJ)",0,620,1,0)+ctl(40),
 ro:()=>rof([["Temperature","T"],["What's happening","ph"],["Heat for this step","seg"]]),
 run(v){const Q=Math.min(v.t*1000,QT);let q=Q,Tn=-20,ph="",sg=0,frac=0;
  for(const s2 of SEG){if(q<=s2[0]+1e-9){frac=q/s2[0];Tn=s2[1]+(s2[2]-s2[1])*frac;ph=s2[3];sg=s2[0];break}q-=s2[0]}
  const Fr=frame({x:"Q (kJ)",y:"T (°C)",xr:[0,620],yr:[-20,120],xs:100,ys:20,h:170,L:36,R:290,Tp:32}),X=Fr.X,Y=Fr.Y;
  const pts=[[0,-20]];let acc=0;SEG.forEach(s2=>{acc+=s2[0];pts.push([acc/1000,s2[2]])});
  let g=`<path d="${path(pts,X,Y)}" style="stroke:var(--mu);stroke-width:1.2;fill:none;opacity:.6"/>`;
  const done=[[0,-20]];acc=0;for(const s2 of SEG){if(acc+s2[0]<Q){acc+=s2[0];done.push([acc/1000,s2[2]])}else{done.push([Q/1000,Tn]);break}}
  g+=`<path d="${path(done,X,Y)}" style="stroke:var(--blue);stroke-width:2.6;fill:none"/>`+dot(X(Q/1000),Y(Tn),4,"var(--orange)");
  g+=T(X(36),Y(0)-6,"melting",{fs:9.5,w:700,c:"var(--mu)"})+T(X(380),Y(100)-6,"boiling",{fs:9.5,w:700,c:"var(--mu)"});
  const s=T(4,12,"0.20 kg of ice at −20 °C, heated steadily",{a:"start",fs:10,c:"var(--mu)",w:700})+Fr.g+g+Fr.ax;
  const pf=ph=="melting"?" ("+f1(frac*100,0)+"% melted)":ph=="boiling"?" ("+f1(frac*100,0)+"% boiled off)":"";
  return {svg:`<svg viewBox="0 0 300 216">${s}</svg>`,lab:{t:fx(Q/1000,0)+" kJ"},
   out:{T:fx(Tn,1)+" °C",ph:ph+pf,seg:fx(sg/1000,1)+" kJ"}}}}}

/* ---------- ph-conduct ---------- */
const WM=[["Brick",.60],["Glass",.80],["Wood",.12],["Fibreglass",.04]];
function conduct(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("mt","Wall material",WM.map((q,i)=>[i,q[0]]),0)+slider("d","Thickness d",1,30,1,cfg.d)+slider("To","Outside temperature",-10,15,1,cfg.To),
 ro:()=>rof([["Conductivity k","k"],["Heat flow P = kAΔT/d","P"],["Energy lost per day","E"]]),
 run(v){const k=WM[+v.mt||0][1],dT=20-v.To,P=k*10*dT/(v.d/100),E=P*24/1000;
  const wx=110,ww=Math.max(6,v.d*3),y0=30,H=110,id=`cg${f1(v.d,0)}`;
  let s=T(4,12,"10 m² wall · inside kept at 20 °C",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style="stop-color:var(--orange)"/><stop offset="1" style="stop-color:var(--blue)"/></linearGradient></defs>`;
  s+=`<rect x="${wx}" y="${y0}" width="${ww}" height="${H}" style="fill:url(#${id});stroke:var(--mu);stroke-width:1"/>`;
  s+=T(wx/2,y0+H/2-8,"inside",{fs:10,w:700,c:"var(--orange)"})+T(wx/2,y0+H/2+8,"20 °C",{fs:11,w:700,c:"var(--orange)",mono:1});
  const ox=wx+ww+(300-wx-ww)/2;s+=T(ox,y0+H/2-8,"outside",{fs:10,w:700,c:"var(--blue)"})+T(ox,y0+H/2+8,v.To+" °C",{fs:11,w:700,c:"var(--blue)",mono:1});
  const aw=Math.max(1.2,Math.min(7,1.2+Math.log10(1+P)*1.6));
  for(const yy of[y0+22,y0+H-22])s+=Ar(wx-30,yy,wx+ww+30,yy,"var(--orange)",aw);
  s+=T(wx+ww/2,y0+H+16,"d = "+v.d+" cm",{fs:10,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 164">${s}</svg>`,lab:{d:v.d+" cm",To:v.To+" °C"},
   out:{k:fx(k,2)+" W/(m·K)",P:dT?fx(P,0)+" W, inside to outside":"0 W: no temperature difference",E:fx(E,1)+" kWh"}}}}}

Object.assign(DEMOS,{
 "ph-expand":expand({title:"Thermal expansion",L:60,T:35,
  hint:"Heat the deck and it grows: ΔL = αL₀ΔT. A longer deck grows more for the same temperature change. Try aluminium at 100 m on a 50 °C day: it outgrows the gap. Cold days open the gap wider."}),
 "ph-gas":gas({title:"Gas in a box",T:300,V:2.5,
  hint:"Play it. Heat the gas and the molecules speed up, hitting the walls harder and more often: the pressure rises. Halve the volume at the same temperature and the pressure doubles. Temperature is the average kinetic energy of the molecules."}),
 "ph-calor":calor({title:"Mixing hot and cold",m:.5,Th:100,mw:.5,
  hint:"Play it. The block cools and the water warms until they meet. Water has a huge specific heat, so the final temperature sits close to the water's start. Swap aluminium for copper: same mass, much less heat stored."}),
 "ph-phase":phase({title:"Heating curve of water",
  hint:"Play it. Watch the flat steps: while ice melts, and again while water boils, the heater keeps adding energy but the temperature doesn't move. That energy breaks the bonds between molecules. Boiling takes far more than anything else."}),
 "ph-conduct":conduct({title:"Heat through a wall",d:10,To:0,
  hint:"Heat always flows from hot to cold, here from inside to out. Double the thickness and the flow halves. Swap brick for fibreglass, 15 times worse at conducting, and the loss drops 15 times. That's what insulation does."})
});
})();
