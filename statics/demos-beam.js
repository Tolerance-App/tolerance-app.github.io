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

function beam(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Load P",100,1000,50,cfg.P)+slider("a","Load position from A",0,4,.25,cfg.a)+pickc("pt","Take moments about",[[0,"A"],[1,"B"],[2,"the load"]],0),
 ro:()=>rof([["Reaction at A (up)","ra"],["Reaction at B (up)","rb"],["Moment equation","eq"],["Check: R_A + R_B","sum"]]),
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
  if(!v.q){s+=Ar(X0,y+120,X0,y+88,"var(--blue)",3)+T(X0+7,y+112,"R_A = "+fx(R.A,0)+" N",{a:"start",fs:11,w:700,c:"var(--blue)"});
   s+=Ar(X1,y+120,X1,y+88,"var(--blue)",3)+T(X1-7,y+112,"R_B = "+fx(R.B,0)+" N",{a:"end",fs:11,w:700,c:"var(--blue)"});h=y+128}
  const pt=+v.pt||0,eq=pt==0?`R_B(${fx(L,0)}) = ${P}(${fx(a,2)})`:pt==1?`R_A(${fx(L,0)}) = ${P}(${fx(L-a,2)})`:`R_B(${fx(L-a,2)}) = R_A(${fx(a,2)})`;
  return {svg:`<svg viewBox="0 0 300 ${h}">${s}</svg>`,lab:{P:P+" N",a:fx(a,2)+" m"},
   out:{ra:fx(R.A,0)+" N",rb:fx(R.B,0)+" N",eq,sum:fx(R.A+R.B,0)+" N = load"}}}}}

Object.assign(DEMOS,{
 "st-beam":beam({title:"Reactions on a beam",P:600,a:1,
  hint:"Slide the load toward a support and that support takes more of it. Change the point you take moments about: the equation changes, the reactions don't."})
});
})();
