/* ===== Statics demos: beams (unit "eq", 2026-12-06; unit "vm" extends this file) =====
   Conventions: x right, y up, counterclockwise moment positive; x measured from the left end A.
   STB.react(loads, xa, xb)   reactions of a beam on two supports at xa and xb. loads: [[x, P], …], P down in newtons.
   STB.draw(o)                SVG of the beam, its supports and loads, in a 300-wide box (shared with unit vm).
   st-beam   Simply supported 4 m beam: drag a point load, reactions update, pick the moment point.
   v.q = 1 draws the givens only (question figures); v.L, v.P2, v.a2, v.W (beam weight at mid-span) are optional. */
var STB=(function(){
const {T,Ln,Ar,f1}=PH;
function react(loads,xa,xb){const R=loads.reduce((s,l)=>s+l[1],0),M=loads.reduce((s,l)=>s+l[1]*(l[0]-xa),0),B=M/(xb-xa);return {A:R-B,B}}
/* o:{L, X0, X1, y, loads:[[x,P,label,colour]], xa, xb, labels:true} → {svg, X(x)} */
function draw(o){const X=x=>o.X0+x/o.L*(o.X1-o.X0),y=o.y,xa=X(o.xa||0),xb=X(o.xb==null?o.L:o.xb);let s="";
 s+=`<rect x="${f1(o.X0)}" y="${y}" width="${f1(o.X1-o.X0)}" height="9" rx="3" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.3"/>`;
 s+=`<polygon points="${f1(xa)},${y+9} ${f1(xa-11)},${y+27} ${f1(xa+11)},${y+27}" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`+Ln(xa-18,y+27,xa+18,y+27,"var(--mu)",2.5);
 s+=`<circle cx="${f1(xb)}" cy="${y+18}" r="8" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`+Ln(xb-18,y+27,xb+18,y+27,"var(--mu)",2.5);
 s+=T(xa-18,y+8,"A",{fs:11,w:700})+T(xb+18,y+8,"B",{fs:11,w:700});
 (o.loads||[]).forEach(([x,P,l,c,h])=>{const px=X(x),L=h||34;s+=Ar(px,y-L,px,y,c||"var(--orange)",3)+T(px,y-L-5,l,{fs:11,w:700,c:c||"var(--orange)"})});
 return {svg:s,X}}
/* dimension line from x0 to x1 (pixels) at height y */
const dim=(x0,x1,y,l)=>Ln(x0,y,x1,y,"var(--mu)",1)+Ln(x0,y-5,x0,y+5,"var(--mu)",1)+Ln(x1,y-5,x1,y+5,"var(--mu)",1)+T((x0+x1)/2,y-5,l,{fs:10,w:700});
return {react,draw,dim}})();

(function(){
const {T,Ln,Ar,f1}=PH,{react,draw,dim}=STB;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sb() in statics/demos-supports.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");

function beam(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Load P",100,1000,50,cfg.P)+slider("a","Load position from A",0,4,.25,cfg.a)+pickc("pt","Take moments about",[[0,"A"],[1,"B"],[2,"the load"]],0),
 ro:()=>rof([["Reaction at A (up)","ra"],["Reaction at B (up)","rb"],["Moment equation","eq"],["Check: R<sub>A</sub> + R<sub>B</sub>","sum"]]),
 run(v){const L=v.L||4,a=v.a,P=v.P,loads=[[a,P]];if(v.P2)loads.push([v.a2,v.P2]);if(v.W)loads.push([L/2,v.W]);
  const R=react(loads,0,L),X0=40,X1=260,y=82;
  const arrows=[[a,P,P+" N","var(--orange)"]];if(v.P2)arrows.push([v.a2,v.P2,v.P2+" N","var(--orange)"]);
  if(v.W)arrows.push([L/2,v.W,"weight "+fx(v.W,0)+" N","var(--mu)",56]);
  const D=draw({L,X0,X1,y,loads:arrows});
  let s=note(v.q?"beam on a pin (A) and a roller (B)":"pin at A, roller at B · up and CCW +")+D.svg;
  if(a>0)s+=dim(X0,D.X(a),y+46,fx(a,2)+" m");
  if(v.P2)s+=dim(X0,D.X(v.a2),y+68,fx(v.a2,2)+" m");
  s+=dim(X0,X1,y+(v.P2?90:68),fx(L,2)+" m");
  let h=y+(v.P2?96:74);
  if(!v.q){s+=Ar(X0,y+120,X0,y+88,"var(--blue)",3)+T(X0+7,y+112,sb("R","A",11," = "+fx(R.A,0)+" N"),{a:"start",fs:11,w:700,c:"var(--blue)"});
   s+=Ar(X1,y+120,X1,y+88,"var(--blue)",3)+T(X1-7,y+112,sb("R","B",11," = "+fx(R.B,0)+" N"),{a:"end",fs:11,w:700,c:"var(--blue)"});h=y+128}
  const pt=+v.pt||0,eq=pt==0?`R_B(${fx(L,0)}) = ${P}(${fx(a,2)})`:pt==1?`R_A(${fx(L,0)}) = ${P}(${fx(L-a,2)})`:`R_B(${fx(L-a,2)}) = R_A(${fx(a,2)})`;
  return {svg:`<svg viewBox="0 0 300 ${h}">${s}</svg>`,lab:{P:P+" N",a:fx(a,2)+" m"},
   out:{ra:fx(R.A,0)+" N",rb:fx(R.B,0)+" N",eq,sum:fx(R.A+R.B,0)+" N = load"}}}}}

Object.assign(DEMOS,{
 "st-beam":beam({title:"Reactions on a beam",P:600,a:1,
  hint:"Slide the load toward a support and that support takes more of it. Change the point you take moments about: the equation changes, the reactions don't."})
});
})();

/* ===== unit "vm": internal forces and diagrams (2026-12-06) =====
   Sign convention: positive V turns the segment clockwise (up forces on the left side count +), positive M makes the
   beam sag (concave up). x from the left end.
   STB.vm(b)  b = {L, fixed:true | xa, xb, pts:[[x,P]], udl:[[x1,x2,w]]} → {V(x), M(x), RA, RB, M0}
   Hand checks: 4 m, 600 N at 1 m: V +450 / −150, M(1) = 450. 4 m, 300 N/m: V(0) = 600, M(2) = 600.
   2 m cantilever, 500 N at the tip: V = 500, M(0) = −1000. Overhang (supports 0, 4; 400 N at 5): RA −100, M(4) = −400.
   st-cut  Slide a cut along a beam; N, V and M on the left piece.
   st-vm   Beam with live V and M diagrams: point loads, uniform load, cantilever, overhang. */
STB.vm=function(b){const pts=b.pts||[],udl=b.udl||[],xa=b.xa||0,xb=b.xb==null?b.L:b.xb;
 const all=pts.concat(udl.map(([x1,x2,w])=>[(x1+x2)/2,w*(x2-x1)]));
 const F=all.reduce((s,l)=>s+l[1],0);let RA,RB=0,M0=0;
 if(b.fixed){RA=F;M0=all.reduce((s,l)=>s+l[0]*l[1],0)}else{const R=STB.react(all,xa,xb);RA=R.A;RB=R.B}
 const sup=b.fixed?[[0,RA]]:[[xa,RA],[xb,RB]];
 const V=x=>sup.reduce((s,[p,R])=>s+(x>=p?R:0),0)-pts.reduce((s,[p,P])=>s+(x>p?P:0),0)-udl.reduce((s,[x1,x2,w])=>s+w*Math.max(0,Math.min(x,x2)-x1),0);
 const M=x=>sup.reduce((s,[p,R])=>s+(x>p?R*(x-p):0),0)-M0-pts.reduce((s,[p,P])=>s+(x>p?P*(x-p):0),0)-udl.reduce((s,[x1,x2,w])=>{const d=Math.max(0,Math.min(x,x2)-x1);return s+w*d*(x-x1-d/2)},0);
 return {V,M,RA,RB,M0}};

(function(){
const {T,Ln,Ar,f1}=PH,{dim}=STB;
const fx=(x,d)=>{const s=f1(x,d==null?0:d).replace("-","−");return s};
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
/* a real subscript in a picture label of size fs (as sb() in the unit "eq" part above) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const X0=36,X1=264;

/* beam with supports and loads at height y */
function picture(b,y){const X=x=>X0+x/b.L*(X1-X0);let s=`<rect x="${X0}" y="${y}" width="${X1-X0}" height="8" rx="3" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.3"/>`;
 if(b.fixed){s+=Ln(X0,y-20,X0,y+28,"var(--mu)",3);for(let k=0;k<4;k++)s+=Ln(X0-9,y-8+k*11,X0,y-17+k*11,"var(--mu)",1)}
 else{const xa=X(b.xa||0),xb=X(b.xb==null?b.L:b.xb);
  s+=`<polygon points="${f1(xa)},${y+8} ${f1(xa-9)},${y+22} ${f1(xa+9)},${y+22}" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`+dot(xb,y+15,6,"var(--mu)")+Ln(xa-14,y+22,xa+14,y+22,"var(--mu)",2)+Ln(xb-14,y+22,xb+14,y+22,"var(--mu)",2);
  s+=T(xa-15,y+20,"A",{fs:10,w:700})+T(xb+15,y+20,"B",{fs:10,w:700})}
 (b.udl||[]).forEach(([x1,x2,w])=>{const a=X(x1),c=X(x2);s+=Ln(a,y-16,c,y-16,"var(--orange)",1.5);for(let i=0;i<=8;i++){const px=a+(c-a)*i/8;s+=Ar(px,y-16,px,y-1,"var(--orange)",1.4)}s+=T((a+c)/2,y-21,w+" N/m",{fs:11,w:700,c:"var(--orange)"})});
 (b.pts||[]).forEach(([x,P])=>{if(!P)return;s+=Ar(X(x),y-32,X(x),y-1,"var(--orange)",2.8)+T(X(x),y-37,P+" N",{fs:11,w:700,c:"var(--orange)"})});
 return {svg:s,X}}

/* one diagram: baseline y0, half-height h; f(x); breaks = x positions with possible jumps */
function diagram(b,f,y0,h,col,name,unit){const X=x=>X0+x/b.L*(X1-X0),pos=[];const br=[0,b.L,b.xa||0,b.xb==null?b.L:b.xb,...(b.pts||[]).map(p=>p[0]),...(b.udl||[]).flatMap(u=>[u[0],u[1]])];
 for(let i=0;i<=120;i++)pos.push(b.L*i/120);br.forEach(x=>pos.push(Math.max(0,x-1e-6),Math.min(b.L,x+1e-6)));
 const xs=pos.filter(x=>x>0&&x<b.L).sort((p,q)=>p-q);xs.unshift(1e-6);xs.push(b.L-1e-6);
 const vs=xs.map(f),max=Math.max(1,...vs.map(Math.abs)),Y=v=>y0-v/max*h;
 let s=`<path d="M${X0} ${y0}${xs.map((x,i)=>`L${f1(X(x))} ${f1(Y(vs[i]))}`).join("")}L${X1} ${y0}Z" style="fill:${col};fill-opacity:.18;stroke:${col};stroke-width:1.8"/>`;
 s+=Ln(X0,y0,X1,y0,"var(--mu)",1.2)+T(4,y0+4,name,{a:"start",fs:12,w:700,c:col});
 const hi=Math.max(...vs),lo=Math.min(...vs),at=v=>{const i=vs.findIndex(u=>Math.abs(u-v)<max*1e-3);return Math.min(X1-20,Math.max(X0+22,X(xs[i])))};
 if(hi>max*.02)s+=T(at(hi),Y(hi)-4,"+"+fx(hi)+" "+unit,{fs:10.5,w:700,c:col,cls:"h52"});
 if(lo<-max*.02)s+=T(at(lo),Y(lo)+12,fx(lo)+" "+unit,{fs:10.5,w:700,c:col,cls:"h52"});
 return {svg:s,hi,lo}}

const PRE=["Point loads","Uniform load","Cantilever","Overhang"];
function build(v){if(v.b)return v.b;const k=+v.k||0,P=v.P,a=v.a;
 if(k==0)return {L:6,pts:[[a,P],[4,300]]};
 if(k==1)return {L:4,udl:[[0,4,v.w]]};
 if(k==2)return {L:4,fixed:true,pts:[[a>0?a:4,P]]};
 return {L:6,xa:0,xb:4,pts:[[6,P]]}}
const gateSl=(id,m)=>{try{document.querySelectorAll('.demo[data-id="'+id+'"]').forEach(b=>b.querySelectorAll("input[data-k]").forEach(i=>{const k=i.dataset.k;if(k in m){const sl=i.closest(".sl");if(sl)sl.style.display=m[k]?"":"none"}}))}catch(e){}};   /* hide a slider the current mode does not use (b351) */
function vmd(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("k","Beam",PRE.map((n,i)=>[i,n]),cfg.k)+slider("P","Load P (point, cantilever, overhang)",100,900,100,cfg.P)+slider("a","P's position (point loads, cantilever)",.5,4,.5,cfg.a)+slider("w","Load per metre (uniform beam)",100,600,50,cfg.w),
 ro:()=>rof([["Reaction at the left","ra"],["Largest |V|","v"],["Largest moment","m"]]),
 run(v){const k3=+v.k||0;["st-vm","st-vm-u","st-vm-c"].forEach(id=>gateSl(id,{P:k3!=1,a:k3==0||k3==2,w:k3==1}));const b=build(v),R=STB.vm(b),pic=picture(b,58);let s=(v.q?"":note("V + turns a piece clockwise · M + sags"))+pic.svg;
  if(v.q){s+=dim(X0,X1,112,fx(b.L,b.L%1?1:0)+" m");const marks=[...new Set([...(b.pts||[]).map(p=>p[0]),...(b.udl||[]).flatMap(u=>[u[0],u[1]]),...(b.xb!=null?[b.xb]:[])])].filter(x=>x>0&&x<b.L).sort((p,q)=>p-q);
   marks.forEach((x,i)=>{s+=dim(X0,pic.X(x),132+i*20,fx(x,x%1?1:0)+" m")});
   return {svg:`<svg viewBox="0 0 300 ${122+marks.length*20}">${s}</svg>`,lab:{},out:{}}}
  const V=diagram(b,R.V,146,32,"var(--blue)","V","N"),M=diagram(b,R.M,236,32,"var(--ok)","M","N·m");
  s+=V.svg+M.svg;
  const big=Math.abs(M.lo)>M.hi?M.lo:M.hi;
  return {svg:`<svg viewBox="0 0 300 282">${s}</svg>`,lab:{P:v.P+" N",a:fx(v.a,1)+" m",w:v.w+" N/m"},
   out:{ra:fx(Math.abs(R.RA))+(R.RA<-.5?" N down":" N up")+(b.fixed?", "+fx(R.M0)+" N·m couple":""),v:fx(Math.max(V.hi,-V.lo))+" N",m:fx(big)+" N·m"+(big<-.5?" (hogging)":" (sagging)")}}}}}

/* ---------- st-cut ---------- */
function cut(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("x","Cut position from A",.2,3.8,.2,cfg.x)+slider("H","Axial pull at the roller end",0,600,100,cfg.H),
 ro:()=>rof([["Normal force N","n"],["Shear force V","v"],["Bending moment M","m"]]),
 run(v){const b={L:4,pts:[[v.a||1,v.P||600]]},R=STB.vm(b),x=v.x,V=R.V(x),M=R.M(x),N=v.H||0,pic=picture(b,58),X=pic.X;
  let s=(v.q?"":note("pin at A, roller at B"))+pic.svg+Ln(X(x),30,X(x),96,"var(--ok)",2,"5 3");
  if(N)s+=Ar(X1+2,62,X1+32,62,"var(--bad)",2.6)+T(X1+30,52,fx(N),{a:"end",fs:10,w:700,c:"var(--bad)"});
  if(v.q){s+=dim(X0,X(x),116,fx(x,1)+" m to cut")+dim(X0,X1,138,"4 m")+T(X0,156,"load at "+fx(v.a||1,1)+" m from A",{a:"start",fs:10,w:700});return {svg:`<svg viewBox="0 0 300 162">${s}</svg>`,lab:{},out:{}}}
  /* the left piece */
  const y=168,xc=X(x);
  s+=T(4,118,"left piece, with the forces at the cut",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<rect x="${X0}" y="${y}" width="${f1(xc-X0)}" height="8" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.3"/>`;
  s+=Ar(X0,y+36,X0,y+9,"var(--blue)",2.8)+T(X0,y+48,sb("R","A",10.5," "+fx(R.RA)),{fs:10.5,w:700,c:"var(--blue)"});
  if(x>(v.a||1))s+=Ar(X(v.a||1),y-26,X(v.a||1),y-1,"var(--orange)",2.4);
  /* positive V on the right face of a left piece points down; positive M turns it counterclockwise */
  if(Math.abs(V)>.5)s+=Ar(xc+8,V>0?y-16:y+24,xc+8,V>0?y+24:y-16,"var(--ok)",2.8);
  s+=T(xc+8,y+40,"V "+fx(V),{fs:10.5,w:700,c:"var(--ok)"});
  if(Math.abs(M)>.5){const cx=xc+30,cy=y+4,r=11;const P=[];for(let i=0;i<=24;i++){const a=(-90+200*i/24)*Math.PI/180;P.push([cx+r*Math.cos(a),cy-r*Math.sin(a)])}s+=PH.Curl(P,"var(--ok)",.7)}   /* b392: the phys kit's flat curl (PH.Curl); 0.7 size, the ring is only 22 px across */
  s+=T(Math.min(xc+30,270),y-18,"M "+fx(M),{fs:10.5,w:700,c:"var(--ok)"});
  if(N)s+=Ar(X0,y+4,X0-28,y+4,"var(--bad)",2.6);
  if(N)s+=Ar(xc,y+58,xc+30,y+58,"var(--bad)",2.6)+T(xc+34,y+62,"N "+fx(N),{a:"start",fs:10.5,w:700,c:"var(--bad)"});
  return {svg:`<svg viewBox="0 0 300 236">${s}</svg>`,lab:{x:fx(x,1)+" m",H:v.H+" N"},
   out:{n:fx(N)+" N"+(N?" (tension)":""),v:fx(V)+" N",m:fx(M)+" N·m"}}}}}

Object.assign(DEMOS,{
 "st-cut":cut({title:"Cut the beam",x:2,H:0,
  hint:"Imagine cutting the beam and keeping the left piece. The cut face must supply whatever N, V and M keep that piece at rest, and they change as you move the cut."}),
 "st-vm":vmd({title:"Shear and moment diagrams",k:0,P:900,a:2,w:300,
  hint:"V jumps at each point load. M is the running area under V, so its peak is where V crosses zero. Try the cantilever and the overhang: M goes negative there."}),
 "st-vm-u":vmd({title:"Uniform load",k:1,P:900,a:2,w:300,
  hint:"Under a uniform load V falls in a straight line and M curves into a parabola. M peaks where V crosses zero."}),
 "st-vm-c":vmd({title:"Cantilevers and overhangs",k:2,P:500,a:4,w:300,
  hint:"The moment is negative where the beam arches: largest at a cantilever's wall, and over the support next to an overhang."})
});
})();
