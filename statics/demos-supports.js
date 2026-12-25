/* ===== Statics demos: supports, free-body diagrams, two-force members (unit "eq", 2026-12-06) =====
   Conventions for the whole course: x right, y up, counterclockwise moment positive.
   st-supports   Pick a support at the end of a beam: its reactions are drawn and counted. Roller, smooth contact and
                 cable also have a tilt.
   st-fbd        A beam with a box on it (one body). Switch candidate arrows on and off to build its free-body diagram.
   st-twoforce   A bent link pinned at both ends: the two forces always lie on the pin-to-pin line, however it bends.
   st-strut      A beam held by a pin and a straight strut (a two-force member): strut force and pin reactions.
   v.q = 1 draws the bare picture with its givens, for question figures.
   st-supports arrows (b402, same rule as the 3D picture in d3/demos-statics.js): no arrow lies across the beam. A push sits outside
   the beam with its head at the point it acts on (R from under the surface, Ay from below, Ax from the left); the cable's pull T
   has its tail on the beam; M is an arc about the wall end. */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const deg=Math.PI/180;
/* b402: a real subscript, one size down (docs/LINE_STYLE.md "Lab notation standard") */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const bar=(x,y,w,h)=>`<rect x="${f1(x)}" y="${f1(y-h/2)}" width="${f1(w)}" height="${h}" rx="3" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.3"/>`;
const hatchV=(x,y0,y1)=>{let s=Ln(x,y0,x,y1,"var(--mu)",2.5);for(let y=y0+8;y<=y1;y+=12)s+=Ln(x-9,y+4,x,y-5,"var(--mu)",1);return s};
/* curved moment arrow, counterclockwise on screen */
function curl(cx,cy,r,c){const P=[];for(let i=0;i<=40;i++){const a=(22+90*i/40)*deg;P.push([cx+r*Math.cos(a),cy-r*Math.sin(a)])}
 return PH.Curl(P,c)}   /* b392: the phys kit's flat curl (PH.Curl) (one arrow standard); b402: a 90 degree arc from 22 degrees, about the wall end */

/* ---------- st-supports ---------- */
const SUP={roller:["Roller",1,"moving into the surface","No: push only"],
 smooth:["Smooth contact",1,"moving into the surface","No: push only"],
 cable:["Cable",1,"moving away along the cable","Pull only"],
 pin:["Pin",2,"moving any way in the plane","Yes: any direction"],
 fixed:["Fixed",3,"moving any way, and turning","Yes, plus a couple"]};
const gateSl=(id,m)=>{try{document.querySelectorAll('.demo[data-id="'+id+'"]').forEach(b=>b.querySelectorAll("input[data-k]").forEach(i=>{const k=i.dataset.k;if(k in m){const sl=i.closest(".sl");if(sl)sl.style.display=m[k]?"":"none"}}))}catch(e){}};   /* hide a slider the current mode does not use (b351) */
function supports(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("k","Support",Object.keys(SUP).map((k,i)=>[i,SUP[k][0]]),Object.keys(SUP).indexOf(cfg.k))+slider("th","Tilt θ (counterclockwise +)",-45,45,5,cfg.th),
 ro:()=>rof([["Unknowns","n"],["Stops the end from","s"],["Can it pull?","p"]]),
 run(v){const k=SUP[v.k]?v.k:Object.keys(SUP)[+v.k]||"pin",S=SUP[k],px=100,py=88,th=v.th*deg,c="var(--blue)";gateSl("st-supports",{th:k=="roller"||k=="smooth"||k=="cable"});
  let s=v.q?"":note("forces on the beam");
  s+=bar(px,py,170,10);
  /* unit normal of the tilted surface, pointing into the beam; screen y is down */
  const nx=-Math.sin(th),ny=-Math.cos(th);
  const R=(x,y,L,ux,uy,l,lx,ly,a)=>Ar(x,y,x+ux*L,y+uy*L,c,3)+T(lx,ly,l,{a:a||"middle",fs:12,w:700,c});
  if(k=="roller"||k=="smooth"){const tx=Math.cos(th),ty=-Math.sin(th),off=k=="roller"?20:6,sx=px-nx*off,sy=py-ny*off;
   if(k=="roller")s+=dot(px-nx*12,py-ny*12,6,"var(--mu)");
   else s+=Ln(px,py+5,sx,sy,"var(--mu)",3);
   s+=Ln(sx-tx*38,sy-ty*38,sx+tx*38,sy+ty*38,"var(--mu)",2.5);
   for(let i=-3;i<=3;i++){const bx=sx+tx*i*11,by=sy+ty*i*11;s+=Ln(bx,by,bx-tx*6-nx*8,by-ty*6-ny*8,"var(--mu)",1)}
   s+=R(sx-nx*44,sy-ny*44,42,nx,ny,sb("N","A",12,v.q?" = "+(v.R||200)+" N":""),sx-nx*53,sy-ny*53+4);
   if(v.th){const r=30;s+=`<path d="M${f1(sx)} ${f1(sy+r)}A${r} ${r} 0 0 ${v.th>0?0:1} ${f1(sx-nx*r)} ${f1(sy-ny*r)}" style="fill:none;stroke:var(--mu);stroke-width:1.2"/>`+Ln(sx,sy,sx,sy+48,"var(--mu)",1,"3 4")+T(sx+(v.th>0?-8:8),sy+46,"θ = "+fx(v.th,0)+"°",{a:v.th>0?"end":"start",fs:11,w:700})}}
  else if(k=="cable"){const ux=-Math.sin(th),uy=-Math.cos(th),L=70/Math.cos(th),ex=px+ux*L,ey=py+uy*L;
   s+=Ln(px,py,ex,ey,"var(--mu)",1.8)+Ln(ex-24,ey,ex+24,ey,"var(--mu)",2.5)+dot(px,py,3.5,"var(--mu)");
   s+=Ar(px,py,px+ux*46,py+uy*46,c,3)+T(px+ux*46-12,py+uy*46,"T",{fs:12,w:700,c});}
  else if(k=="pin"){s+=`<polygon points="${px},${py} ${px-14},${py+24} ${px+14},${py+24}" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`+Ln(px-24,py+24,px+24,py+24,"var(--mu)",2.5)+dot(px,py,4.5,"var(--s1)");
   s+=R(px-56,py,50,1,0,sb("A","x",12),px-64,py+4,"end")+R(px,py+62,56,0,-1,sb("A","y",12),px+8,py+62,"start")+T(px-12,py-9,"A",{a:"end",fs:12,w:700,c:"var(--mu)"})}
  else{s+=hatchV(px,py-44,py+44);
   /* b403: A_y 17 px off the wall face, as the 3D picture (.5 units at 33 px; it was 14 px) */
   s+=R(px-58,py,50,1,0,sb("A","x",12),px-64,py+4,"end")+R(px+17,py+60,53,0,-1,sb("A","y",12),px+25,py+60,"start")+curl(px,py,52,c)+T(px+42,py-44,sb("M","A",12),{a:"start",fs:12,w:700,c})+T(px+6,py-9,"A",{a:"start",fs:12,w:700,c:"var(--mu)"})}
  if(!v.q)s+=T(296,166,S[1]+(S[1]>1?" unknowns":" unknown"),{a:"end",fs:12,w:700,c});
  return {svg:`<svg viewBox="0 0 300 ${v.q?164:174}">${s}</svg>`,lab:{th:fx(v.th,0)+"°"},out:{n:String(S[1]),s:S[2],p:S[3]}}}}}

/* ---------- st-fbd ---------- */
function fbd(cfg){
 const C=[["w","1: weight, down on beam + box",1],["a","2: pin force at A (A<sub>x</sub>, A<sub>y</sub>)",1],["b","3: roller force at B",1],["x","4: beam's push on the roller",0],["i","5: force inside the beam",0]];
 return {t:cfg.title,hint:cfg.hint,
 ui:()=>C.map(([k,l])=>pickc(k,l,[[0,"Off"],[1,"On"]],0).replace(/aria-label="([^"]*)"/,(m,a)=>'aria-label="'+a.replace(/<[^>]+>/g,"")+'"')).join(""),   /* b403: a row name may carry <sub>; the aria-label gets the plain text */
 ro:()=>rof([["Needed arrows on","g"],["Wrong arrows on","bad"],["Verdict","v"]]),
 run(v){const ax=50,bx=250,y=96;
  let s=v.q?"":note("which arrows go on the beam + box FBD?");
  s+=bar(ax,y,bx-ax,10)+`<rect x="130" y="${y-37}" width="42" height="32" rx="3" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.3"/>`;
  /* the picture: pin at A, roller at B */
  s+=`<polygon points="${ax},${y+5} ${ax-13},${y+26} ${ax+13},${y+26}" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`+Ln(ax-22,y+26,ax+22,y+26,"var(--mu)",2.5);
  s+=dot(bx,y+12,7,"var(--mu)")+Ln(bx-22,y+26,bx+22,y+26,"var(--mu)",2.5);
  s+=T(ax,y-11,"A",{fs:11,w:700})+T(bx,y-11,"B",{fs:11,w:700});
  if(v.q)return {svg:`<svg viewBox="0 0 300 136">${s}</svg>`,lab:{},out:{}};
  const col=k=>+v[k]?(C.find(c=>c[0]==k)[2]?"var(--ok)":"var(--bad)"):"var(--fa)";
  const num=(x,yy,n,k)=>T(x,yy,n,{fs:12,w:700,c:col(k)});
  s+=Ar(151,26,151,y-39,col("w"),+v.w?3:1.6)+num(163,34,"1","w");
  s+=Ar(ax-34,y,ax-8,y,col("a"),+v.a?3:1.6)+Ar(ax,y+62,ax,y+28,col("a"),+v.a?3:1.6)+num(ax-38,y+4,"2","a")+num(ax+12,y+58,"2","a");
  s+=Ar(bx,y+62,bx,y+28,col("b"),+v.b?3:1.6)+num(bx+12,y+58,"3","b");
  s+=Ar(bx-16,y+6,bx-16,y+44,col("x"),+v.x?3:1.6)+num(bx-28,y+42,"4","x");
  s+=Ar(96,y,124,y,col("i"),+v.i?3:1.6)+Ar(124,y+0,96,y,col("i"),+v.i?3:1.6)+num(110,y-12,"5","i");
  const g=["w","a","b"].filter(k=>+v[k]).length,bad=["x","i"].filter(k=>+v[k]).length;
  return {svg:`<svg viewBox="0 0 300 170">${s}</svg>`,lab:{},out:{g:g+" of 3",bad:String(bad),v:bad?"remove the red ones":g==3?"complete FBD":"something is missing"}}}}}

/* ---------- st-twoforce ---------- */
function twoforce(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F","Pull at each pin",50,400,10,cfg.F)+slider("bend","How far the link bends",-60,60,10,cfg.bend)+slider("ang","Angle of the pin-to-pin line",0,90,5,cfg.ang),
 ro:()=>rof([["Force at each pin","f"],["x, y components at B","c"],["Direction","d"]]),
 run(v){const L=130,cx=150,cy=118,a=(v.q?Math.atan2(v.h||.4,v.w||.3):v.ang*deg),ux=Math.cos(a),uy=-Math.sin(a),A=[cx-ux*L/2,cy-uy*L/2],B=[cx+ux*L/2,cy+uy*L/2];
  const q=[cx+uy*-v.bend*1.4,cy-ux*-v.bend*1.4];
  let s=note(v.q?"light link, pinned at A and B":"light link, pins at both ends");
  const d=`M${f1(A[0])} ${f1(A[1])}Q${f1(q[0])} ${f1(q[1])} ${f1(B[0])} ${f1(B[1])}`;
  s+=`<path d="${d}" style="fill:none;stroke:var(--mu);stroke-width:12;stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:var(--s2);stroke-width:9;stroke-linecap:round"/>`;
  s+=Ln(A[0],A[1],B[0],B[1],"var(--orange)",1.2,"3 4");
  const len=24+v.F*.08;
  s+=Ar(B[0],B[1],B[0]+ux*len,B[1]+uy*len,"var(--orange)",3)+Ar(A[0],A[1],A[0]-ux*len,A[1]-uy*len,"var(--orange)",3);
  s+=dot(A[0],A[1],4.5,"var(--blue)")+dot(B[0],B[1],4.5,"var(--blue)")+T(A[0]+uy*16,A[1]-ux*16+4,"A",{fs:11,w:700})+T(B[0]+uy*16,B[1]-ux*16+4,"B",{fs:11,w:700});
  if(v.q){s+=T(4,206,"B is "+fx(v.w||.3,2)+" m right and "+fx(v.h||.4,2)+" m above A",{a:"start",fs:11,w:700})}
  else s+=T(4,206,"dashed: the line through the two pins",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 212">${s}</svg>`,lab:{F:v.F+" N",bend:v.bend==0?"straight":fx(v.bend,0),ang:v.ang+"°"},
   out:{f:v.F+" N",c:(b=>fx(v.F*Math.cos(b))+", "+fx(v.F*Math.sin(b))+" N")(a+(+v.side&&!v.q?SIDE*deg:0)),d:+v.side&&!v.q?"off line AB: the link turns":"along line AB"}}}}}
/* "Side force" On (a control the 3D picture adds): both pin forces tilt SIDE degrees off line AB (still equal and opposite), so they form a couple F·L·sin(SIDE) */
const SIDE=25;

/* ---------- st-strut ---------- */
/* beam AB pinned to a wall at A, held by a straight strut from lower on the wall to D (d from A), th above horizontal;
   load P down at the tip B (L from A). About A: F sinθ·d = P·L. Ax = −F cosθ, Ay = P − F sinθ. */
function strut(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Load at the tip",100,800,50,cfg.P)+slider("d","Strut meets the beam at d",.6,2,.1,cfg.d)+slider("th","Strut angle above horizontal",25,60,5,cfg.th),
 ro:()=>rof([["Strut force (compression)","F"],["Pin force Ax","x"],["Pin force Ay","y"]]),
 run(v){const L=v.L||2,S=190/L,ax=46,y=74,dx=ax+v.d*S,tx=ax+L*S,th=v.th*deg,F=v.P*L/(v.d*Math.sin(th)),Ax=-F*Math.cos(th),Ay=v.P-F*Math.sin(th);
  const run=v.d*S,by=Math.min(y+run*Math.tan(th),y+120),bx=dx-(by-y)/Math.tan(th);
  let s=note("pin at A, straight strut under the beam");
  s+=hatchV(ax,y-30,y+132)+bar(ax,y,tx-ax,9)+Ln(bx,by,dx,y,"var(--mu)",6)+Ln(bx,by,dx,y,"var(--s2)",3.5)+dot(ax,y,4.5,"var(--blue)")+dot(dx,y,4,"var(--blue)")+dot(bx,by,4,"var(--blue)");
  if(bx>ax+4)s+=Ln(ax,by,bx,by,"var(--mu)",1.5);
  s+=Ar(tx,y-36,tx,y-5,"var(--orange)",3)+T(tx,y-42,v.P+" N",{fs:11,w:700,c:"var(--orange)"});
  s+=T(ax+8,y-9,"A",{a:"start",fs:11,w:700})+T(dx,y-11,"D",{fs:11,w:700})+T(dx+(bx-dx)/2+16,(y+by)/2+16,v.th+"°",{a:"start",fs:11,w:700});
  s+=Ln(ax,224,dx,224,"var(--mu)",1)+Ln(ax,219,ax,229,"var(--mu)",1)+Ln(dx,219,dx,229,"var(--mu)",1)+T((ax+dx)/2,219,"AD "+fx(v.d,1)+" m",{fs:10,w:700});
  s+=Ln(ax,244,tx,244,"var(--mu)",1)+Ln(ax,239,ax,249,"var(--mu)",1)+Ln(tx,239,tx,249,"var(--mu)",1)+T((ax+tx)/2,239,"AB "+fx(L,1)+" m",{fs:10,w:700});
  if(!v.q)s+=T(296,200,"F = "+fx(F,0)+" N",{a:"end",fs:11.5,w:700,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 254">${s}</svg>`,lab:{P:v.P+" N",d:fx(v.d,1)+" m",th:v.th+"°"},
   out:{F:fx(F,0)+" N",x:fx(Ax,0)+" N",y:fx(Ay,0)+" N"}}}}}

Object.assign(DEMOS,{
 "st-supports":supports({title:"What a support can do",k:"pin",th:25,
  hint:"A support pushes back only where it stops a motion. A roller stops one direction, so it gives one force. A pin stops two, so two. A fixed end also stops turning, so it adds a couple. A dotted line marked = 0 is a reaction the support can give but this load does not call on."}),
 "st-fbd":fbd({title:"Build the free-body diagram",
  hint:"Treat beam and box as one body and keep only forces acting on it from outside. The beam's push on the roller acts on the roller, and forces inside the beam cancel in pairs."}),
 "st-twoforce":twoforce({title:"A two-force member",F:200,bend:40,ang:20,
  hint:"Bend the link however you like: the pin forces stay on the dashed line from pin to pin. Otherwise one force would have a moment about the other pin with nothing to balance it."}),
 "st-strut":strut({title:"Beam on a strut",P:600,d:1.5,th:40,
  hint:"The straight strut is a two-force member, so its force lies along it. One moment equation about A gives its size. Move D toward A and the strut force grows."})
});
})();
