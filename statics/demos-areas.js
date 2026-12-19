/* ===== Statics demos: distributed loads and areas (unit "dl", 2026-12-06) =====
   st-distload  Load varying in a straight line from w1 to w2: resultant = area, at the area's centroid.
   st-centroid  L, T and holed plate built from rectangles and a circle: the centroid dot moves.
   st-inertia   Second moment of area of a flat bar, the same bar upright, a square and an I-section of like area.
   st-gate      Water against a vertical gate hinged at the top: pressure triangle, resultant, stop and hinge forces.
   v.q = 1 draws the givens only. g = 9.81 m/s², water 1000 kg/m³. */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const rect=(x,y,w,h,f)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" style="fill:${f||"var(--s2)"};stroke:var(--mu);stroke-width:1.3"/>`;
const dim=(x0,x1,y,l)=>Ln(x0,y,x1,y,"var(--mu)",1)+Ln(x0,y-5,x0,y+5,"var(--mu)",1)+Ln(x1,y-5,x1,y+5,"var(--mu)",1)+T((x0+x1)/2,y-5,l,{fs:10,w:700});

/* ---------- st-distload ---------- */
function distload(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("w1","Load per metre at A",0,900,100,cfg.w1)+slider("w2","Load per metre at B",0,900,100,cfg.w2)+slider("L","Length",2,6,.5,cfg.L),
 ro:()=>rof([["Resultant R","R"],["Distance from A","x"],["Reaction at A, B","r"]]),
 run(v){const L=v.L,w1=v.w1,w2=v.w2,R=(w1+w2)/2*L,x=R?L*(w1+2*w2)/(3*(w1+w2)):L/2,X0=40,X1=260,y=104,k=.06,X=s=>X0+s/L*(X1-X0);
  let s=note(v.q?"load varying in a straight line":"load per metre (N/m) · resultant in orange");
  s+=rect(X0,y,X1-X0,9);
  s+=`<path d="M${X0} ${y}L${X0} ${f1(y-w1*k)}L${X1} ${f1(y-w2*k)}L${X1} ${y}Z" style="fill:var(--blue);fill-opacity:.18;stroke:var(--blue);stroke-width:1.5"/>`;
  for(let i=0;i<=8;i++){const px=X0+i*(X1-X0)/8,w=w1+(w2-w1)*i/8;if(w*k>9)s+=Ar(px,y-w*k,px,y-1,"var(--blue)",1.4)}
  s+=`<polygon points="${X0},${y+9} ${X0-10},${y+26} ${X0+10},${y+26}" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`+dot(X1,y+17,7,"var(--mu)")+Ln(X0-16,y+26,X0+16,y+26,"var(--mu)",2.5)+Ln(X1-16,y+26,X1+16,y+26,"var(--mu)",2.5);
  s+=T(X0-18,y+8,"A",{fs:11,w:700})+T(X1+18,y+8,"B",{fs:11,w:700});
  s+=T(X0,y-w1*k-6,w1+" N/m",{a:"start",fs:11,w:700,c:"var(--blue)"})+T(X1,y-w2*k-6,w2+" N/m",{a:"end",fs:11,w:700,c:"var(--blue)"});
  s+=dim(X0,X1,y+46,fx(L)+" m");
  if(!v.q&&R){const px=X(x);s+=Ar(px,y+62,px,y+100,"var(--orange)",3.4);const left=px>170;
   s+=T(px+(left?-8:8),y+80,"R = "+fx(R,0)+" N",{a:left?"end":"start",fs:11,w:700,c:"var(--orange)"})+T(px+(left?-8:8),y+95,fx(x,2)+" m from A",{a:left?"end":"start",fs:11,w:700,c:"var(--orange)"})}
  const B=R*x/L;
  return {svg:`<svg viewBox="0 0 300 ${v.q?156:210}">${s}</svg>`,lab:{w1:w1+" N/m",w2:w2+" N/m",L:fx(L)+" m"},
   out:{R:fx(R,0)+" N",x:R?fx(x,2)+" m":"no load",r:fx(R-B,0)+" N, "+fx(B,0)+" N"}}}}}

/* ---------- st-centroid ---------- */
/* parts: [x0,y0,w,h] rectangles; circle hole {c:[x,y],d}. mm. */
function parts(v){const k=+v.k||0;
 if(k==0)return {r:[[0,0,20,120],[20,0,v.foot-20,20]],W:v.foot,H:120,name:"L: upright 20 × 120, foot 20 thick"};
 if(k==1)return {r:[[(v.flg-20)/2,0,20,80],[0,80,v.flg,20]],W:v.flg,H:100,name:"T: web 20 × 80, flange 20 thick"};
 return {r:[[0,0,200,100]],hole:{c:[v.hx,50],d:40},W:200,H:100,name:"plate 200 × 100, hole ⌀40"}}
const gateSl=(id,m)=>{try{document.querySelectorAll('.demo[data-id="'+id+'"]').forEach(b=>b.querySelectorAll("input[data-k]").forEach(i=>{const k=i.dataset.k;if(k in m){const sl=i.closest(".sl");if(sl)sl.style.display=m[k]?"":"none"}}))}catch(e){}};   /* hide a slider the current mode does not use (b351) */
function centroid(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("k","Shape",[[0,"L"],[1,"T"],[2,"Plate with hole"]],cfg.k)+slider("foot","L: overall foot width",40,140,10,100)+slider("flg","T: flange width",40,140,10,100)+slider("hx","Hole centre from the left",40,160,10,150),
 ro:()=>rof([["Total area","A"],["x̄ from the left","x"],["ȳ from the bottom","y"]]),
 run(v){const P=parts(v);gateSl("st-centroid",{foot:(+v.k||0)==0,flg:+v.k==1,hx:+v.k==2});let A=0,Mx=0,My=0;P.r.forEach(([x,y,w,h])=>{const a=w*h;A+=a;Mx+=a*(x+w/2);My+=a*(y+h/2)});
  if(P.hole){const a=Math.PI*P.hole.d**2/4;A-=a;Mx-=a*P.hole.c[0];My-=a*P.hole.c[1]}
  const xb=Mx/A,yb=My/A,S=Math.min(1.35,190/P.W,140/P.H),x0=150-P.W*S/2,y0=182,X=x=>x0+x*S,Y=y=>y0-y*S;
  let s=note(P.name+" (mm)");
  P.r.forEach(([x,y,w,h])=>{s+=rect(X(x),Y(y+h),w*S,h*S)});
  if(P.hole)s+=`<circle cx="${f1(X(P.hole.c[0]))}" cy="${f1(Y(P.hole.c[1]))}" r="${f1(P.hole.d/2*S)}" style="fill:var(--s1);stroke:var(--mu);stroke-width:1.3"/>`;
  s+=dim(X(0),X(P.W),y0+22,fx(P.W,0)+" mm");
  if(!v.q)s+=dot(X(xb),Y(yb),5.5,"var(--orange)")+T(4,28,"● centroid ("+fx(xb)+", "+fx(yb)+") mm",{a:"start",fs:11,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 212">${s}</svg>`,lab:{foot:v.foot+" mm",flg:v.flg+" mm",hx:v.hx+" mm"},
   out:{A:fx(A,0)+" mm²",x:fx(xb)+" mm",y:fx(yb)+" mm"}}}}}

/* ---------- st-inertia ---------- */
/* shapes of area 1600 mm² except the I-section (3800 mm²): list [x,y,w,h] centred on (0,0) */
const SEC=[["Flat bar",[[-40,-10,80,20]]],["Same bar upright",[[-10,-40,20,80]]],["Square",[[-20,-20,40,40]]],["I-section, 3800 mm²",[[-50,90,100,10],[-5,-90,10,180],[-50,-100,100,10]]]];
const Isec=r=>r.reduce((s,[x,y,w,h])=>s+w*h**3/12+w*h*(y+h/2)**2,0);
function inertia(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("k","Cross-section",SEC.map((s,i)=>[i,s[0]]),cfg.k),
 ro:()=>rof([["Area","A"],["I about the dashed axis","I"],["Compared with the flat bar","r"]]),
 run(v){const k=+v.k||0,[name,r]=SEC[k],I=Isec(r),A=r.reduce((s,p)=>s+p[2]*p[3],0),S=k==3?.8:1.6,cx=100,cy=112;
  let s=note("cross-section · bending about the dashed line");
  r.forEach(([x,y,w,h])=>{s+=rect(cx+x*S,cy-(y+h)*S,w*S,h*S,"var(--s2)")});
  s+=Ln(20,cy,180,cy,"var(--orange)",1.5,"6 4");
  /* bars for I, log-free: share of the I-section */
  const max=Isec(SEC[3][1]);SEC.forEach(([n,rr],i)=>{const y=50+i*42,w=Math.max(2,84*Isec(rr)/max),on=i==k;
   s+=T(198,y,n,{a:"start",fs:10,w:on?700:500,c:on?"var(--blue)":"var(--mu)"})+`<rect x="198" y="${y+5}" width="${f1(w)}" height="9" rx="2" style="fill:${on?"var(--blue)":"var(--fa)"};stroke:none"/>`});
  return {svg:`<svg viewBox="0 0 300 214">${s}</svg>`,lab:{},
   out:{A:fx(A,0)+" mm²",I:(I/1e6).toFixed(3)+" × 10⁶ mm⁴",r:"× "+fx(I/Isec(SEC[0][1]),1)}}}}}

/* ---------- st-gate ---------- */
function gate(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("h","Water depth",.2,2,.1,cfg.h),
 ro:()=>rof([["Pressure at the bottom","p"],["Resultant on 1.5 m width","F"],["Acts above the bottom","z"],["Stop force at bottom","s"],["Hinge force at top","hg"]]),
 run(v){const H=v.H||2,b=v.b||1.5,h=v.q?H:v.h,p=9810*h,F=.5*9810*h*h*b,z=h/3,stop=F*(H-z)/H,S=150/H,gx=170,yb=186,yt=yb-H*S,ys=yb-h*S,tri=p/9810/2*70*(v.q?2/H:1);
  let s=note("vertical gate, hinged at the top · water");
  s+=`<rect x="30" y="${f1(ys)}" width="${gx-30}" height="${f1(h*S)}" style="fill:var(--blue);fill-opacity:.16;stroke:none"/>`+Ln(30,ys,gx,ys,"var(--blue)",1.5);
  s+=rect(gx,yt,9,H*S)+dot(gx+4.5,yt,5,"var(--mu)")+rect(gx+10,yb-10,14,10,"var(--mu)")+Ln(30,yb,230,yb,"var(--mu)",2.5);
  /* pressure triangle, drawn on the water side */
  s+=`<path d="M${gx} ${f1(ys)}L${f1(gx-tri)} ${yb}L${gx} ${yb}Z" style="fill:var(--blue);fill-opacity:.3;stroke:var(--blue);stroke-width:1.3"/>`;
  s+=T(gx+14,yt-2,"hinge",{a:"start",fs:10,w:700})+T(gx+28,yb-2,"stop",{a:"start",fs:10,w:700});
  s+=Ln(246,yt,246,yb,"var(--mu)",1)+Ln(241,yt,251,yt,"var(--mu)",1)+Ln(241,yb,251,yb,"var(--mu)",1)+T(256,(yt+yb)/2,fx(H)+" m",{a:"start",fs:10,w:700});
  if(v.q)s+=T(34,ys+16,"water to the top",{a:"start",fs:10,w:700,c:"var(--blue)"})+T(34,ys+32,"width "+fx(b)+" m",{a:"start",fs:10,w:700});
  else{const yF=yb-z*S;s+=Ar(gx-tri-46,yF,gx-2,yF,"var(--orange)",3.2)+T(34,Math.max(40,ys-6),"depth "+fx(h)+" m",{a:"start",fs:10,w:700,c:"var(--blue)"})+T(296,206,"F = "+fx(F/1000,1)+" kN at "+fx(z,2)+" m up",{a:"end",fs:11,w:700,c:"var(--orange)"})}
  return {svg:`<svg viewBox="0 0 300 ${v.q?196:212}">${s}</svg>`,lab:{h:fx(h)+" m"},
   out:{p:fx(p/1000,1)+" kPa",F:fx(F/1000,2)+" kN",z:fx(z,2)+" m",s:fx(stop/1000,2)+" kN",hg:fx((F-stop)/1000,2)+" kN"}}}}}

Object.assign(DEMOS,{
 "st-distload":distload({title:"Distributed load",w1:0,w2:600,L:3,
  hint:"The resultant's size is the area under the load, and it acts at that area's centroid. Make the two ends equal and it sits in the middle; raise one end and it slides that way."}),
 "st-centroid":centroid({title:"Centroid of a shape",k:0,
  hint:"Each part counts in proportion to its area. A hole counts as negative area, so the centroid moves away from the hole."}),
 "st-inertia":inertia({title:"Where the area sits",k:1,
  hint:"The bar upright has the same area as flat but sixteen times the I, because its material sits farther from the axis. The I-section puts most of its area in the flanges."}),
 "st-gate":gate({title:"Water on a gate",h:1.6,
  hint:"Pressure grows with depth, so the push is bottom-heavy: it acts one third of the water depth above the bottom, not halfway."})
});
})();
