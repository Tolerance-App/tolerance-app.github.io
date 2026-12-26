/* ===== Mechanics of materials demos: combined loads and failure (unit "cf", 2026-12-06) =====
   Tension positive. Mohr's circle: τxy plotted upward for the x face (as the Mechanical course's Mohr demo does),
   so turning the element counterclockwise by θ moves the x-face point clockwise on the circle by 2θ.
   mo-vessel    Thin-walled cylinder or sphere: hoop and axial stress.
   mo-combined  Off-centre push on a square post: P/A and P·e·c/I add across the section.
   mo-mohr      Turn an element; read its face stresses and watch the point go round Mohr's circle.
   mo-failure   σ1–σ2 plane: von Mises ellipse and Tresca hexagon for Sy = 250 MPa, and the factors of safety.
   mo-kt        Plate with a central hole: Kt on the net section, about 2 + (1 − d/W)³ (Heywood's fit). */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const deg=Math.PI/180;
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sb() in statics/demos-supports.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const rect=(x,y,w,h,fill,stroke,rx)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx||0}" style="fill:${fill||"var(--s2)"};stroke:${stroke||"var(--mu)"};stroke-width:1.2"/>`;
const circ=(x,y,r,fill,stroke,w)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${fill};stroke:${stroke};stroke-width:${w||1.4}"/>`;

/* ---------- mo-vessel ---------- */
function vessel(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sh","Vessel",[[1,"Cylinder"],[2,"Sphere"]],cfg.sh)+slider("p","Internal pressure p",.5,5,.5,cfg.p)+slider("r","Radius r",100,600,50,cfg.r)+slider("t","Wall thickness t",4,20,1,cfg.t),
 ro:()=>rof([["Radius ÷ thickness","rt"],["Hoop stress","h"],["Axial (lengthwise) stress","a"]]),
 run(v){const h=v.sh==1?v.p*v.r/v.t:v.p*v.r/(2*v.t),a=v.p*v.r/(2*v.t),rt=v.r/v.t,cx=84,cy=92;
  let g=note(v.sh==1?"closed cylinder, gauge pressure":"sphere, gauge pressure");
  if(v.sh==1)g+=rect(28,56,112,72,"var(--s2)","var(--mu)",30);else g+=circ(cx,cy,46,"var(--s2)","var(--mu)");
  g+=T(cx,cy+66,"p = "+fx(v.p,1)+" MPa",{fs:11,w:700,c:"var(--orange)"})+T(cx,cy+82,"r = "+v.r+", t = "+v.t+" mm",{fs:10.5,w:700});
  if(v.q)return {svg:`<svg viewBox="0 0 300 186">${g}</svg>`,lab:{},out:{}};
  /* wall element: arrow lengths keep the hoop : axial ratio */
  const ex=222,ey=92,s=22,k=v.sh==1?32:16,ka=16;
  g+=T(ex,30,"a patch of the wall",{fs:10,c:"var(--mu)",w:700})+rect(ex-s,ey-s,2*s,2*s);
  g+=Ar(ex,ey-s,ex,ey-s-k,"var(--blue)",3)+Ar(ex,ey+s,ex,ey+s+k,"var(--blue)",3)+Ar(ex+s,ey,ex+s+ka,ey,"var(--ok)",3)+Ar(ex-s,ey,ex-s-ka,ey,"var(--ok)",3);
  g+=T(ex,170,(v.sh==1?"hoop ":"")+fx(h)+" MPa",{fs:12,w:700,c:"var(--blue)"})+T(ex,186,(v.sh==1?"axial ":"also ")+fx(a)+" MPa",{fs:12,w:700,c:"var(--ok)"});
  if(rt<10)g+=T(4,30,"r/t < 10: not thin",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 194">${g}</svg>`,lab:{p:fx(v.p,1)+" MPa",r:v.r+" mm",t:v.t+" mm"},out:{rt:fx(rt,0),h:fx(h)+" MPa",a:fx(a)+" MPa"}}}}}

/* ---------- mo-combined: 60 × 60 mm post, compressive load P at offset e ---------- */
function combined(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Compressive load P",10,100,10,cfg.P)+slider("e","Offset e from the centre",0,30,2,cfg.e),
 ro:()=>rof([["Direct part −P/A","a"],["Bending part ±P·e·c/I","b"],["Face under the load","n"],["Far face","f"]]),
 run(v){const A=3600,I=60**4/12,a=-v.P*1000/A,b=v.P*1000*v.e*30/I,n=a-b,f=a+b,x0=60,x1=240,cx=150;
  let g=note("60 × 60 mm post, side view");
  const lx=cx+v.e*2;g+=rect(x0+30,48,120,50)+Ln(cx,44,cx,102,"var(--mu)",1,"4 3")+Ar(lx,22,lx,46,"var(--orange)",3)+T(lx+8,32,v.P+" kN",{a:"start",fs:11,w:700,c:"var(--orange)"})+T(cx,116,"e = "+v.e+" mm",{fs:11,w:700});
  if(v.q)return {svg:`<svg viewBox="0 0 300 128">${g}</svg>`,lab:{},out:{}};
  /* stress across the width: left = far face, right = loaded face */
  const y0=172,S=40/Math.max(20,Math.abs(n),Math.abs(f)),X0=x0+30,X1=x0+150,yf=y0-f*S,yn=y0-n*S;
  g+=T(4,132,"stress across the width",{a:"start",fs:10,w:700,c:"var(--mu)"})+Ln(X0-10,y0,X1+10,y0,"var(--mu)",1.2);
  if(f>0){const xz=X0+(X1-X0)*f/(f-n);g+=`<path d="M${X0} ${y0}L${X0} ${f1(yf)}L${f1(xz)} ${y0}Z" style="fill:var(--blue);fill-opacity:.25;stroke:var(--blue);stroke-width:1.8"/><path d="M${f1(xz)} ${y0}L${X1} ${f1(yn)}L${X1} ${y0}Z" style="fill:var(--orange);fill-opacity:.25;stroke:var(--orange);stroke-width:1.8"/>`}
  else g+=`<path d="M${X0} ${y0}L${X0} ${f1(yf)}L${X1} ${f1(yn)}L${X1} ${y0}Z" style="fill:var(--orange);fill-opacity:.25;stroke:var(--orange);stroke-width:1.8"/>`;
  g+=T(X0-6,Math.min(y0-4,yf+4),fx(f),{a:"end",fs:11.5,w:700,c:f>0?"var(--blue)":"var(--orange)"})+T(X1+6,yn+4,fx(n),{a:"start",fs:11.5,w:700,c:"var(--orange)"})+T(4,234,"MPa: + tension, − compression",{a:"start",fs:10,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 242">${g}</svg>`,lab:{P:v.P+" kN",e:v.e+" mm"},out:{a:fx(a)+" MPa",b:"±"+fx(b)+" MPa",n:fx(n)+" MPa",f:fx(f)+" MPa"}}}}}

/* ---------- mo-mohr ---------- */
function mohr(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("th","Turn the element θ (counterclockwise)",0,90,5,cfg.th)+slider("sx","σ<sub>x</sub>",-60,100,10,cfg.sx)+slider("sy","σ<sub>y</sub>",-60,100,10,cfg.sy)+slider("t","τ<sub>xy</sub>",-60,60,10,cfg.t),
 ro:()=>rof([["Stress on the turned x face σ<sub>x′</sub>","a"],["On the turned y face σ<sub>y′</sub>","b"],["Shear τ<sub>x′y′</sub>","c"],["Principal σ<sub>1</sub>, σ<sub>2</sub>","p"]]),
 run(v){const C=(v.sx+v.sy)/2,D=(v.sx-v.sy)/2,R=Math.hypot(D,v.t),c2=Math.cos(2*v.th*deg),s2=Math.sin(2*v.th*deg),sx=C+D*c2+v.t*s2,sy=2*C-sx,tt=-D*s2+v.t*c2,s1=C+R,s2p=C-R;
  let g=note("element turned θ = "+v.th+"°");
  const ex=62,ey=80,a=v.th*deg,s=24,P=(x,y)=>[ex+x*Math.cos(a)-y*Math.sin(a),ey-(x*Math.sin(a)+y*Math.cos(a))];
  const q=[P(-s,-s),P(s,-s),P(s,s),P(-s,s)];
  g+=`<path d="M${q.map(p=>f1(p[0])+" "+f1(p[1])).join("L")}Z" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.4"/>`;
  const arrow=(nx,ny,val,col)=>{if(Math.abs(val)<.5)return "";const L=10+Math.min(18,Math.abs(val)*.18),i=P(nx*(s+2),ny*(s+2)),o=P(nx*(s+2+L),ny*(s+2+L));return val>0?Ar(i[0],i[1],o[0],o[1],col,2.8):Ar(o[0],o[1],i[0],i[1],col,2.8)};
  g+=arrow(1,0,sx,"var(--blue)")+arrow(-1,0,sx,"var(--blue)")+arrow(0,1,sy,"var(--ok)")+arrow(0,-1,sy,"var(--ok)");
  g+=T(4,152,"x′ face: "+fx(sx)+" MPa",{a:"start",fs:11,w:700,c:"var(--blue)"})+T(4,168,"y′ face: "+fx(sy)+" MPa",{a:"start",fs:11,w:700,c:"var(--ok)"})+T(4,184,"shear: "+fx(tt)+" MPa",{a:"start",fs:11,w:700,c:"var(--orange)"});
  if(v.q)return {svg:`<svg viewBox="0 0 300 192">${g}</svg>`,lab:{},out:{}};
  const mx=212,my=96,k=Math.min(.9,64/Math.max(R,1),76/Math.max(Math.abs(C)+R,1)),X=u=>mx+(u-C)*k,Y=u=>my-u*k;
  g+=Ln(X(0),30,X(0),166,"var(--mu)",1,"4 3")+T(X(0)+4,40,"τ",{a:"start",fs:10,c:"var(--mu)"})+Ln(130,my,296,my,"var(--mu)",1.2)+T(296,my-6,"σ",{a:"end",fs:10,c:"var(--mu)"});
  g+=circ(X(C),my,Math.max(1,R*k),"none","var(--blue)",2)+Ln(X(sx),Y(tt),X(sy),Y(-tt),"var(--orange)",1.6);
  g+=circ(X(sx),Y(tt),5,"var(--blue)","var(--s1)")+circ(X(sy),Y(-tt),5,"var(--ok)","var(--s1)")+circ(X(s1),my,3.5,"var(--tx)","var(--s1)")+circ(X(s2p),my,3.5,"var(--tx)","var(--s1)");
  g+=T(212,184,sb("σ","1",10.5," = "+fx(s1)+", ")+sb("σ","2",10.5," = "+fx(s2p)),{fs:10.5,w:700})+T(212,20,"τ up for the x face",{fs:10,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 192">${g}</svg>`,lab:{th:v.th+"°",sx:v.sx+" MPa",sy:v.sy+" MPa",t:v.t+" MPa"},out:{a:fx(sx)+" MPa",b:fx(sy)+" MPa",c:fx(tt)+" MPa",p:fx(s1)+", "+fx(s2p)+" MPa"}}}}}

/* ---------- mo-failure: Sy = 250 MPa ---------- */
function failure(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("s1","Principal stress σ<sub>1</sub>",-250,250,10,cfg.s1)+slider("s2","Principal stress σ<sub>2</sub>",-250,250,10,cfg.s2),
 ro:()=>rof([["von Mises stress σ′","v"],["Tresca (largest difference)","tr"],["n against yield, von Mises","nv"],["n against yield, Tresca","nt"]]),
 run(v){const vm=Math.sqrt(v.s1**2-v.s1*v.s2+v.s2**2),tr=Math.max(Math.abs(v.s1-v.s2),Math.abs(v.s1),Math.abs(v.s2)),nv=vm?250/vm:null,nt=tr?250/tr:null;
  const cx=150,cy=130,k=.34,X=s=>cx+s*k,Y=s=>cy-s*k;
  let g=note("yield limits, "+sb("S","y",10," = 250 MPa"));
  g+=Ln(40,cy,262,cy,"var(--mu)",1)+Ln(cx,26,cx,236,"var(--mu)",1)+T(270,cy+4,sb("σ","1",11),{fs:11,w:700,c:"var(--mu)"})+T(cx+12,30,sb("σ","2",11),{fs:11,w:700,c:"var(--mu)"});
  let d="";for(let i=0;i<=72;i++){const a=i*5*deg,c=Math.cos(a),s=Math.sin(a),r=250/Math.sqrt(1-c*s);d+=(i?"L":"M")+f1(X(r*c))+" "+f1(Y(r*s))}
  g+=`<path d="${d}Z" style="fill:var(--blue);fill-opacity:.12;stroke:var(--blue);stroke-width:2"/>`;
  g+=`<path d="M${[[250,0],[250,250],[0,250],[-250,0],[-250,-250],[0,-250]].map(p=>f1(X(p[0]))+" "+f1(Y(p[1]))).join("L")}Z" style="fill:none;stroke:var(--orange);stroke-width:1.8" stroke-dasharray="5 4"/>`;
  g+=circ(X(v.s1),Y(v.s2),5.5,"var(--ok)","var(--s1)");
  g+=T(8,224,"von Mises",{a:"start",fs:10.5,w:700,c:"var(--blue)"})+T(8,240,"Tresca",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
  if(!v.q)g+=T(296,224,nv?"n = "+fx(nv,2)+" (von Mises)":"no stress",{a:"end",fs:11,w:700,c:"var(--blue)"})+T(296,240,nt?"n = "+fx(nt,2)+" (Tresca)":"",{a:"end",fs:11,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 248">${g}</svg>`,lab:{s1:fx(v.s1,0)+" MPa",s2:fx(v.s2,0)+" MPa"},out:{v:fx(vm)+" MPa",tr:fx(tr)+" MPa",nv:nv?fx(nv,2):"—",nt:nt?fx(nt,2):"—"}}}}}

/* ---------- mo-kt: plate 100 wide, 10 thick, central hole d ---------- */
function kt(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("d","Hole diameter d (plate 100 mm wide)",2,60,2,cfg.d)+slider("P","Tension P",10,80,5,cfg.P),
 ro:()=>rof([["Nominal stress on the net section","n"],["Stress concentration factor K<sub>t</sub>","k"],["Peak stress at the hole edge","m"]]),
 run(v){const sn=v.P*1000/((100-v.d)*10),K=2+(1-v.d/100)**3,sm=K*sn,cx=150,cy=96,H=100,r=Math.max(2,v.d/2*H/100);
  let g=note("plate 100 × 10 mm with a central hole");
  g+=rect(40,cy-H/2,220,H);
  /* flow lines bend round the hole */
  for(let i=-4;i<=4;i+=1){if(!i)continue;const y=cy+i*H/10,sg=Math.sign(i),yb=Math.abs(y-cy)<r+4+Math.abs(i)*2?cy+sg*(r+3+Math.abs(i)*2.2):y;
   g+=`<path d="M40 ${f1(y)}L${f1(cx-r-34)} ${f1(y)}C${f1(cx-r-8)} ${f1(y)} ${f1(cx-r*.8)} ${f1(yb)} ${cx} ${f1(yb)}C${f1(cx+r*.8)} ${f1(yb)} ${f1(cx+r+8)} ${f1(y)} ${f1(cx+r+34)} ${f1(y)}L260 ${f1(y)}" style="fill:none;stroke:var(--blue);stroke-width:1.1;opacity:.75"/>`}
  g+=circ(cx,cy,r,"var(--s1)","var(--orange)",2);
  g+=Ar(40,cy,8,cy,"var(--orange)",3)+Ar(260,cy,292,cy,"var(--orange)",3)+T(296,cy-12,v.P+" kN",{a:"end",fs:11,w:700,c:"var(--orange)"})+T(40,cy+H/2+18,"d = "+v.d+" mm",{a:"start",fs:11,w:700});
  if(!v.q)g+=T(40,cy+H/2+38,"net σ = "+fx(sn)+" MPa",{a:"start",fs:11.5,w:700,c:"var(--mu)"})+T(260,cy+H/2+38,"peak ≈ "+fx(sm,0)+" MPa",{a:"end",fs:12,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 ${cy+H/2+48}">${g}</svg>`,lab:{d:v.d+" mm",P:v.P+" kN"},out:{n:fx(sn)+" MPa",k:fx(K,2),m:fx(sm,0)+" MPa"}}}}}

Object.assign(DEMOS,{
 "mo-vessel":vessel({title:"Pressure vessel wall",sh:1,p:2,r:300,t:6,
  hint:"In a cylinder the hoop stress is twice the lengthwise stress, which is why a burst pipe usually splits along its length. A sphere shares the load equally both ways."}),
 "mo-combined":combined({title:"Off-centre load",P:50,e:20,
  hint:"With the load on the centre the whole section is squeezed evenly. Move it off and bending adds on one face and subtracts on the other. Past h/6 = 10 mm, the far face goes into tension."}),
 "mo-mohr":mohr({title:"Turn the element",th:0,sx:80,sy:-20,t:30,
  hint:"The stress state doesn't change, only the faces you look at. Turn until the shear vanishes: those face stresses are the principal stresses, the ends of the circle."}),
 "mo-failure":failure({title:"Yield criteria",s1:160,s2:-60,
  hint:"Inside the shape the material is below yield by that rule; the factor n is how many times the stresses could grow before touching it. Tresca's hexagon sits inside the von Mises ellipse, so it gives the smaller n."}),
 "mo-kt":kt({title:"Stress around a hole",d:20,P:50,
  hint:"Load has to squeeze past the hole, so stress crowds at its edge: about three times nominal for a small hole, easing toward two as the hole fills the width."})
});
})();
