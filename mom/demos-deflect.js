/* ===== Mechanics of materials demos: deflection and buckling (unit "de", 2026-12-06) =====
   Steel E = 200 GPa. Lengths mm inside, kN and kN/m in the controls (1 kN/m = 1 N/mm). Deflections drawn downward,
   exaggerated. Curve shapes used (x from the left end), checked against the table maxima at 3 points each with
   a numeric double integration of M/EI (see the lesson file):
     cantilever, end load P:  y = P·x²·(3L − x)/(6EI)              max PL³/(3EI) at x = L
     simply supported, centre: y = P·x·(3L² − 4x²)/(48EI), x ≤ L/2  max PL³/(48EI)
     simply supported, uniform: y = w·x·(L³ − 2Lx² + x³)/(24EI)     max 5wL⁴/(384EI)
     simply supported, load at a: y = P·b·x·(L² − b² − x²)/(6·L·EI), x ≤ a, b = L − a (mirrored beyond a)
   mo-deflect    Pick a case; see the shape and the largest deflection.
   mo-superpose  A point load and a uniform load on one beam: both curves and their sum.
   mo-limits     Stress and deflection compared with their limits as the span grows.
   mo-buckle     Pinned/fixed column: critical load, buckled shape, weak or strong axis. */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const E=2e5;
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sb() in statics/demos-supports.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const support=(x,y)=>`<path d="M${x} ${y}l-7 11h14z" style="fill:var(--mu);stroke:none"/>`;
const wall=(x,y,h)=>`<rect x="${x-8}" y="${y}" width="8" height="${h}" style="fill:var(--mu);stroke:none"/>`;
const curve=(f,x0,x1,y0,c,w,dash)=>{let d="";for(let k=0;k<=48;k++){const u=k/48;d+=(k?"L":"M")+f1(x0+(x1-x0)*u)+" "+f1(y0+f(u))}return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w}"${dash?` stroke-dasharray="${dash}"`:""}/>`};
const udl=(x0,x1,y,c)=>{let g=Ln(x0,y-18,x1,y-18,c,1.6);for(let k=0;k<=8;k++){const x=x0+(x1-x0)*k/8;g+=Ar(x,y-18,x,y-4,c,1.6)}return g};
const rect=(b,h)=>b*h**3/12;
/* deflection (mm) at x for each case */
const Y={1:(x,P,L,EI)=>P*x*x*(3*L-x)/(6*EI),2:(x,P,L,EI)=>{const s=x<=L/2?x:L-x;return P*s*(3*L*L-4*s*s)/(48*EI)},
 3:(x,w,L,EI)=>w*x*(L**3-2*L*x*x+x**3)/(24*EI),4:(x,P,L,EI,a)=>{const b=L-a;return x<=a?P*b*x*(L*L-b*b-x*x)/(6*L*EI):P*a*(L-x)*(L*L-a*a-(L-x)*(L-x))/(6*L*EI)}};
const NM={1:"cantilever, load at the tip",2:"simply supported, centre load",3:"simply supported, uniform load"};

/* ---------- mo-deflect ---------- */
function deflect(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("k","Case",[[1,"Cantilever"],[2,"Centre load"],[3,"Uniform load"]],cfg.k)+slider("F","Load (kN, or kN/m if uniform)",1,10,1,cfg.F)+slider("L","Length L",1,4,.5,cfg.L)+slider("h","Depth h (width 50 mm)",60,200,10,cfg.h),
 ro:()=>rof([["Flexural rigidity E·I","EI"],["Largest deflection","d"],["Span ÷ deflection","r"]]),
 run(v){const L=v.L*1000,I=rect(50,v.h),EI=E*I,load=v.k==3?v.F:v.F*1000,xm=v.k==1?L:L/2,d=Y[v.k](xm,load,L,EI),x0=40,x1=40+v.L*60,y=70,S=Math.min(60,d*5);
  let g=note(NM[v.k]+" · steel");
  g+=curve(()=>0,x0,x1,y,"var(--mu)",1.4,"4 3");
  g+=curve(u=>S*Y[v.k](u*L,load,L,EI)/d,x0,x1,y,"var(--blue)",5);
  if(v.k==1)g+=wall(x0,y-26,52)+Ar(x1,y-36,x1,y-4,"var(--orange)",3)+T(x1>230?x1-6:x1+6,y-26,v.F+" kN",{a:x1>230?"end":"start",fs:11,w:700,c:"var(--orange)"});
  else{g+=support(x0,y+2)+support(x1,y+2);if(v.k==2)g+=Ar((x0+x1)/2,y-36,(x0+x1)/2,y-4,"var(--orange)",3)+T((x0+x1)/2+8,y-26,v.F+" kN",{a:"start",fs:11,w:700,c:"var(--orange)"});
   else g+=udl(x0,x1,y,"var(--orange)")+T(x1,y-24,v.F+" kN/m",{a:"end",fs:11,w:700,c:"var(--orange)"})}
  g+=T(x0,158,"L = "+fx(v.L,1)+" m, section 50 × "+v.h+" mm",{a:"start",fs:11,w:700});
  if(!v.q)g+=T(x0,178,"max deflection "+fx(d,2)+" mm",{a:"start",fs:12.5,w:700,c:"var(--blue)"});
  const sg=(v.k==1?load*L:v.k==2?load*L/4:load*L*L/8)*v.h/2/I;
  if(!v.q&&(d>L/50||sg>250))g+=T(x0,196,"outside small, elastic range",{a:"start",fs:11,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 204">${g}</svg>`,lab:{F:v.F+(v.k==3?" kN/m":" kN"),L:fx(v.L,1)+" m",h:v.h+" mm"},
   out:{EI:fx(EI/1e9,1)+" kN·m²",d:fx(d,2)+" mm",r:"L/"+fx(L/d,0)}}}}}

/* ---------- mo-superpose: 3 m simply supported steel beam 50 × 100 ---------- */
function superpose(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Point load P",0,8,1,cfg.P)+slider("a","Where P acts, from the left",.5,2.5,.25,cfg.a)+slider("w","Uniform load w",0,4,.5,cfg.w),
 ro:()=>rof([["Midspan: from P alone","p"],["Midspan: from w alone","u"],["Midspan: both together","s"]]),
 run(v){const L=3000,EI=E*rect(50,100),a=v.a*1000,P=v.P*1000,yp=x=>Y[4](x,P,L,EI,a),yw=x=>Y[3](x,v.w,L,EI),x0=30,x1=270,y=62,S=100/12;
  let g=note("3 m steel beam, 50 × 100 mm");
  g+=curve(()=>0,x0,x1,y,"var(--mu)",1.4)+support(x0,y+2)+support(x1,y+2);
  if(v.w)g+=udl(x0,x1,y,"var(--mu)");
  const px=x0+(x1-x0)*v.a/3;if(v.P)g+=Ar(px,22,px,y-3,"var(--orange)",3)+T(px+(px>200?-6:6),28,v.P+" kN",{a:px>200?"end":"start",fs:11,w:700,c:"var(--orange)"});
  if(v.w)g+=T(296,12,"w = "+v.w+" kN/m",{a:"end",fs:10.5,w:700,c:"var(--mu)"});
  if(v.q)return {svg:`<svg viewBox="0 0 300 100">${g+T(x0,92,"P acts "+fx(v.a,2)+" m from the left",{a:"start",fs:11,w:700})}</svg>`,lab:{},out:{}};
  const yb=96;g+=curve(()=>0,x0,x1,yb,"var(--mu)",1)+curve(u=>S*yp(u*L),x0,x1,yb,"var(--orange)",1.8,"5 3")+curve(u=>S*yw(u*L),x0,x1,yb,"var(--ok)",1.8,"2 3")+curve(u=>S*(yp(u*L)+yw(u*L)),x0,x1,yb,"var(--blue)",3);
  g+=T(30,206,"P alone",{a:"start",fs:10.5,w:700,c:"var(--orange)"})+T(110,206,"w alone",{a:"start",fs:10.5,w:700,c:"var(--ok)"})+T(190,206,"both (sum)",{a:"start",fs:10.5,w:700,c:"var(--blue)"});
  const m=L/2;
  return {svg:`<svg viewBox="0 0 300 214">${g}</svg>`,lab:{P:v.P+" kN",a:fx(v.a,2)+" m",w:v.w+" kN/m"},
   out:{p:fx(yp(m),2)+" mm",u:fx(yw(m),2)+" mm",s:fx(yp(m)+yw(m),2)+" mm"}}}}}

/* ---------- mo-limits: uniform load on a simply supported 50 × 100 steel beam ---------- */
function limits(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("L","Span L",1,7,.25,cfg.L)+slider("w","Uniform load w",.5,4,.5,cfg.w),
 ro:()=>rof([["Bending stress","s"],["Deflection","d"],["Limit L/360","lim"]]),
 run(v){const L=v.L*1000,I=rect(50,100),S=I/50,M=v.w*L*L/8,s=M/S,d=5*v.w*L**4/(384*E*I),lim=L/360,rs=s/150,rd=d/lim;
  let g=note("steel 50 × 100 · uniform load");
  const x0=30,x1=270,y=52;g+=curve(()=>0,x0,x1,y,"var(--s2)",6)+support(x0,y+3)+support(x1,y+3)+udl(x0,x1,y,"var(--orange)");
  g+=T(30,90,"span "+fx(v.L,2)+" m, w = "+v.w+" kN/m",{a:"start",fs:11,w:700});
  if(v.q)return {svg:`<svg viewBox="0 0 300 100">${g}</svg>`,lab:{},out:{}};
  const bar=(yy,lab,r,c)=>{const W=Math.min(1.6,r)*130;return T(30,yy-5,lab,{a:"start",fs:10.5,w:700,c:"var(--mu)"})+`<rect x="30" y="${yy}" width="208" height="12" rx="3" style="fill:var(--s2);stroke:none"/><rect x="30" y="${yy}" width="${f1(W)}" height="12" rx="3" style="fill:${c};stroke:none"/>`+T(296,yy+10,fx(100*r,0)+" %",{a:"end",fs:11,w:700,c})};
  g+=bar(118,"stress ÷ 150 MPa design limit",rs,rs>1?"var(--orange)":"var(--blue)")+bar(160,"deflection ÷ L/360 limit",rd,rd>1?"var(--orange)":"var(--ok)");
  g+=Ln(160,114,160,176,"var(--tx)",1.4,"3 3")+T(160,190,"limit",{fs:10,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 198">${g}</svg>`,lab:{L:fx(v.L,2)+" m",w:v.w+" kN/m"},
   out:{s:fx(s)+" MPa",d:fx(d,2)+" mm",lim:fx(lim,2)+" mm"}}}}}

/* ---------- mo-buckle: steel column, 20 × 40 mm (weak I = 40·20³/12) or square 30 × 30 (sq:1) ---------- */
const SHAPE={1:u=>Math.sin(Math.PI*u),2:u=>(1-Math.cos(2*Math.PI*u))/2,3:u=>{const k=4.4934;return (Math.sin(k*u)-k*u+k*(1-Math.cos(k*u)))/6.5},4:u=>1-Math.cos(Math.PI*u/2)};
const K={1:1,2:.5,3:.7,4:2},ENDS={1:"pinned–pinned",2:"fixed–fixed",3:"fixed–pinned",4:"fixed–free"};
function buckle(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("L","Column length L",1,3,.25,cfg.L)+pickc("e","End conditions",[[1,"Pin–pin"],[2,"Fix–fix"],[3,"Fix–pin"],[4,"Fix–free"]],cfg.e)+pickc("ax","Bending about (20×40 bar)",[[1,"Weak axis"],[2,"Strong axis"]],cfg.ax),
 ro:()=>rof([["Effective length K·L","kl"],["Critical load P<sub>cr</sub>","p"],["Slenderness K·L/r","sl"],["Load at yield (250 MPa)","y"]]),
 run(v){const sq=!!v.sq,Yl=250,I=sq?30**4/12:v.ax==1?40*20**3/12:20*40**3/12,A=sq?900:800,k=K[v.e],Le=k*v.L*1000,P=Math.PI**2*E*I/(Le*Le),r=Math.sqrt(I/A);
  const x=80,top=54,bot=206,H=bot-top,amp=22,f=SHAPE[v.e];
  let g=note((sq?"steel 30 × 30 mm":"steel 20 × 40 mm")+" · "+ENDS[v.e]);
  let d="";for(let i=0;i<=40;i++){const u=i/40;d+=(i?"L":"M")+f1(x+amp*f(u))+" "+f1(bot-H*u)}
  const tx=x+amp*f(1);
  g+=Ln(x,top,x,bot,"var(--mu)",1.2,"4 3")+`<path d="${d}" style="fill:none;stroke:var(--blue);stroke-width:5"/>`;
  g+=`<rect x="${x-22}" y="${bot+(v.e==1?10:0)}" width="44" height="7" style="fill:var(--mu);stroke:none"/>`;
  if(v.e==1)g+=`<path d="M${x} ${bot}l-7 10h14z" style="fill:var(--mu);stroke:none"/>`;
  if(v.e==2)g+=`<rect x="${x-22}" y="${top-7}" width="44" height="7" style="fill:var(--mu);stroke:none"/>`;
  if(v.e==1||v.e==3)g+=`<circle cx="${f1(tx)}" cy="${top}" r="5" style="fill:var(--s1);stroke:var(--mu);stroke-width:2"/>`;
  g+=Ar(tx,v.e==2?top-28:top-26,tx,v.e==2?top-8:top-4,"var(--orange)",3)+T(tx+8,top-12,"P",{a:"start",fs:12,w:700,c:"var(--orange)"});
  g+=T(150,96,"L = "+fx(v.L,2)+" m",{a:"start",fs:11.5,w:700});
  if(!v.q)g+=T(150,122,"K = "+k,{a:"start",fs:11.5,w:700,c:"var(--mu)"})+T(150,148,sb("P","cr",13," = "+fx(P/1000,1)+" kN"),{a:"start",fs:13,w:700,c:P>Yl*A?"var(--mu)":"var(--blue)"})+T(150,170,P>Yl*A?"yields first: no Euler":sq?"":(v.ax==1?"weak axis: goes first":"only if braced"),{a:"start",fs:10.5,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 226">${g}</svg>`,lab:{L:fx(v.L,2)+" m"},
   out:{kl:fx(Le/1000,2)+" m",p:P>Yl*A?"above yield load":fx(P/1000,1)+" kN",sl:fx(Le/r,0),y:fx(250*A/1000,0)+" kN"}}}}}

Object.assign(DEMOS,{
 "mo-deflect":deflect({title:"Beam deflection",k:2,F:4,L:3,h:100,
  hint:"Length matters most: double it and a point-loaded beam sags 8 times as much, a uniformly loaded one 16 times. Depth helps by its cube, because I = b·h³/12."}),
 "mo-superpose":superpose({title:"Adding deflections",P:4,a:1.5,w:2,
  hint:"While the beam stays elastic and deflections are small, the two curves just add, point by point. Move P off centre: its biggest sag moves, so you can't simply add the two maxima."}),
 "mo-limits":limits({title:"Which limit comes first?",L:3,w:2,
  hint:"Stretch the span. Deflection passes its limit long before the stress reaches 150 MPa. A stronger steel grade would raise the stress limit but leave the deflection unchanged."}),
 "mo-buckle":buckle({title:"Column buckling",L:2,e:1,ax:1,
  hint:"Buckling happens about the weakest axis. Fixing the ends shortens the effective length and raises the critical load with its square: halving K·L gives four times P_cr."})
});
})();
