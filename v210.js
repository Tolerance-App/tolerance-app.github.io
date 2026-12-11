/* ===== v210 (2026-12-06): Reading drawings, the new first unit of Drawings and GD&T =====
   docs/FIRST_UNITS_PLAN.md → chunk 2. The course opened on datums, jargon first; you are handed a drawing on day one.
   1. Four new lessons, new ids gdt-read-1 … 4, section Drawings → branch "Reading drawings". A build wrapper moves
      them ahead of the first Drawings and GD&T lesson (b180 pattern). Existing lessons, ids and keys are untouched.
   2. Four demos: read210v views of a block (third and first angle), read210s sliding cutting plane,
      read210t limits of a hole, read210h hole callouts.
   3. EQB.drawings.
   Numbers re-derived in comments next to each card and question. */
try{FB.ver="b210"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Drawings and GD&T starts with a new Reading drawings unit: views, sections, dimensions and the title block, then hole and thread callouts."]})}catch(e){}

const TX210=(x,y,s,a="middle",c="var(--mu)",w=600,fs=10)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" style="fill:${c};font-size:${fs}px;font-weight:${w}">${s}</text>`;
const P210=(d,c="var(--tx)",w=1.5,dash="",fill="none")=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:""}/>`;
const HID210="4 3",CEN210="10 3 2 3";
/* 45 degree hatching inside the given rectangles [x,y,w,h] */
function hatch210(rects){const id=gid16();let g=`<defs><clipPath id="${id}">${rects.map(([x,y,w,h])=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/>`).join("")}</clipPath></defs>`,d="";
 for(let k=-400;k<460;k+=7)d+=`M${k} 400L${k+400} 0`;
 return g+`<g clip-path="url(#${id})">${P210(d,"var(--blue)",.9)}</g>`}

/* ---------- demo 1: views of an L block ----------
   60 wide, 40 deep, 40 tall; right half only 20 tall; 12 mm vertical through hole at x = 15, y = 20 */
const VIEW210={
 /* each view: drawn with its top-left corner at (x,y), s px per mm */
 front:(x,y,s)=>{const X=a=>x+a*s,Z=z=>y+(40-z)*s;
  return P210(`M${X(0)} ${Z(0)}H${X(60)}V${Z(20)}H${X(30)}V${Z(40)}H${X(0)}Z`)+P210(`M${X(9)} ${Z(40)}V${Z(0)}M${X(21)} ${Z(40)}V${Z(0)}`,"var(--mu)",1.1,HID210)+P210(`M${X(15)} ${Z(43)}V${Z(-3)}`,"var(--orange)",.9,CEN210)},
 top:(x,y,s)=>{const X=a=>x+a*s,Y=b=>y+(40-b)*s;
  return P210(`M${X(0)} ${Y(0)}H${X(60)}V${Y(40)}H${X(0)}ZM${X(30)} ${Y(0)}V${Y(40)}`)+`<circle cx="${X(15)}" cy="${Y(20)}" r="${6*s}" fill="none" stroke="var(--tx)" stroke-width="1.5"/>`+P210(`M${X(5)} ${Y(20)}H${X(25)}M${X(15)} ${Y(10)}V${Y(30)}`,"var(--orange)",.9,CEN210)},
 right:(x,y,s)=>{const Y=b=>x+b*s,Z=z=>y+(40-z)*s;
  return P210(`M${Y(0)} ${Z(0)}H${Y(40)}V${Z(40)}H${Y(0)}ZM${Y(0)} ${Z(20)}H${Y(40)}`)+P210(`M${Y(14)} ${Z(40)}V${Z(0)}M${Y(26)} ${Z(40)}V${Z(0)}`,"var(--mu)",1.1,HID210)+P210(`M${Y(20)} ${Z(43)}V${Z(-3)}`,"var(--orange)",.9,CEN210)}};
/* oblique picture of the block: x to the right, depth up and to the right */
function iso210(x0,y0,s){const P=(x,y,z)=>`${(x0+(x+y*.5)*s).toFixed(1)} ${(y0-(z+y*.35)*s).toFixed(1)}`,face=(pts,op)=>`<path d="M${pts.map(p=>P(...p)).join("L")}Z" fill="color-mix(in srgb,var(--blue) ${op}%,var(--s1))" stroke="var(--tx)" stroke-width="1.2" stroke-linejoin="round"/>`;
 const hole=[...Array(25)].map((_,i)=>{const a=i/24*2*Math.PI;return P(15+6*Math.cos(a),20+6*Math.sin(a),40)}).join("L");
 return face([[0,0,40],[30,0,40],[30,40,40],[0,40,40]],26)+face([[30,0,20],[60,0,20],[60,40,20],[30,40,20]],26)+face([[30,0,20],[30,0,40],[30,40,40],[30,40,20]],12)+
  face([[60,0,0],[60,40,0],[60,40,20],[60,0,20]],12)+face([[0,0,0],[60,0,0],[60,0,20],[30,0,20],[30,0,40],[0,0,40]],18)+`<path d="M${hole}Z" fill="var(--bg,var(--s2))" stroke="var(--tx)" stroke-width="1.1"/>`}
function cone210(cx,cy,third){const tr=x=>P210(`M${x} ${cy-4}L${x+18} ${cy-9}V${cy+9}L${x} ${cy+4}Z`,"var(--tx)",1.2),ci=x=>[4,9].map(r=>`<circle cx="${x}" cy="${cy}" r="${r}" fill="none" stroke="var(--tx)" stroke-width="1.2"/>`).join("");
 return third?ci(cx-14)+tr(cx+2):tr(cx-23)+ci(cx+13)}
try{DEMOS.read210v={t:"Views of one part",
 hint:"An L-shaped block with one hole. Solid lines are edges you can see, dashed lines are edges hidden behind material, and the long-short lines mark the hole's centre. Third angle (usual in the US) puts the top view above the front and the right view to its right. First angle (usual in Europe) puts the same pictures on the opposite sides.",
 ui:()=>pickc("v","Show",[[0,"Part"],[1,"Front"],[2,"Top"],[3,"Right"],[4,"All"]],0)+pickc("a","Layout of All",[[3,"Third angle"],[1,"First angle"]],3),
 ro:()=>rof([["Looking","l"],["Hidden lines","h"]]),
 run(v){const k=Math.round(v.v),third=Math.round(v.a)==3;let g="";
  if(k==0){g=iso210(62,182,2)+TX210(120,203,"front face","middle","var(--tx)",600,11)}
  else if(k<4){const s=2.8,n=["front","top","right"][k-1],w=(k==3?40:60)*s;g=VIEW210[n]((300-w)/2,44,s)+TX210(150,190,n.toUpperCase()+" VIEW","middle","var(--tx)",700,12)}
  else{const s=1.35,fw=60*s,h=40*s;
   if(third){const fx=66,fy=106;g=VIEW210.front(fx,fy,s)+VIEW210.top(fx,fy-h-24,s)+VIEW210.right(fx+fw+30,fy,s)+TX210(fx+fw/2,fy+h+16,"front")+TX210(fx-8,fy-h-24+h/2,"top","end")+TX210(fx+fw+30+20*s,fy+h+16,"right")}
   else{const fx=164,fy=30;g=VIEW210.front(fx,fy,s)+VIEW210.top(fx,fy+h+24,s)+VIEW210.right(fx-40*s-30,fy,s)+TX210(fx+fw/2,fy-12,"front")+TX210(fx+fw+8,fy+h+24+h/2,"top","start")+TX210(fx-30-20*s,fy-12,"right")}
   g+=cone210(third?252:50,third?40:150,third)+TX210(third?252:50,third?64:174,third?"third angle":"first angle","middle","var(--mu)",600,9)}
  return {svg:`<svg viewBox="0 0 300 212">${g}</svg>`,lab:{},out:{l:["at the whole part","from the front","straight down","from the right","three views"][k],h:k==1||k==3?"the hole, dashed":k==4?"front and right":"none"}}}}}catch(e){}

/* ---------- demo 2: cutting plane through a block ----------
   60 x 40 x 30; through hole d14 at x=18; blind hole d10, 18 deep, at x=44; both at y=20.
   cut at c: half-chord w = sqrt(r^2 - (c-20)^2); at c=20 w = 7 and 5 */
try{DEMOS.read210s={t:"Slide the cutting plane",
 hint:"A block with a 14 mm hole right through and a 10 mm hole 18 mm deep. The section view shows what you'd see after sawing at line A–A and looking the way the arrows point. Only solid material that the saw touched is hatched. Move the plane off the hole centres and the gaps get narrower, then vanish.",
 ui:()=>slider("c","Cut position from front face (mm)",4,36,1,20),
 ro:()=>rof([["Through hole gap","a"],["Blind hole gap","b"]]),
 run(v){const c=v.c,s=2.6,x0=72,ty=12,X=a=>x0+a*s,Y=b=>ty+(40-b)*s,wa=Math.abs(c-20)<7?Math.sqrt(49-(c-20)**2):0,wb=Math.abs(c-20)<5?Math.sqrt(25-(c-20)**2):0;
  let g=P210(`M${X(0)} ${Y(0)}H${X(60)}V${Y(40)}H${X(0)}Z`);
  [[18,7],[44,5]].forEach(([x,r])=>{g+=`<circle cx="${X(x)}" cy="${Y(20)}" r="${r*s}" fill="none" stroke="var(--tx)" stroke-width="1.5"/>`});
  g+=P210(`M${X(-8)} ${Y(c)}H${X(68)}`,"var(--orange)",2,"12 3 3 3");
  [-8,68].forEach(a=>{g+=P210(`M${X(a)} ${Y(c)}v-14`,"var(--orange)",2)+`<path d="M${X(a)} ${Y(c)-19}l-4 8h8z" fill="var(--orange)" stroke="none"/>`+TX210(X(a)+(a<0?-9:9),Y(c)+4,"A","middle","var(--orange)",700,13)});
  const sy=146,Z=z=>sy+(30-z)*s;
  const rects=[];let from=0;
  if(wa){rects.push([from,0,18-wa-from,30]);from=18+wa}
  if(wb){rects.push([from,0,44-wb-from,30]);rects.push([44-wb,0,2*wb,12]);from=44+wb}
  rects.push([from,0,60-from,30]);
  g+=hatch210(rects.map(([x,z,w,h])=>[X(x),Z(z+h),w*s,h*s]));
  g+=P210(`M${X(0)} ${Z(0)}H${X(60)}V${Z(30)}H${X(0)}Z`);
  if(wa)g+=P210(`M${X(18-wa)} ${Z(30)}V${Z(0)}M${X(18+wa)} ${Z(30)}V${Z(0)}`);
  if(wb)g+=P210(`M${X(44-wb)} ${Z(30)}V${Z(12)}H${X(44+wb)}V${Z(30)}`);
  g+=TX210(150,sy+30*s+18,"SECTION A–A","middle","var(--tx)",700,11);
  return {svg:`<svg viewBox="0 0 300 246">${g}</svg>`,lab:{c:c+" mm"},out:{a:wa?sig(2*wa,3)+" mm":"not cut",b:wb?sig(2*wb,3)+" mm":"not cut"}}}}}catch(e){}

/* ---------- demo 3: is the hole in tolerance? Ø10.00 ---------- */
try{DEMOS.read210t={t:"Is the hole in tolerance?",
 hint:"A hole dimensioned Ø10.00. With its own tolerance of ±0.05 it must measure 9.95 to 10.05 mm. With no tolerance written, the title block's default applies; this example block says ±0.10 for two decimals, giving 9.90 to 10.10. Limits count as in. Defaults differ between drawings, so read each title block.",
 ui:()=>pickc("t","Tolerance",[[.05,"±0.05 on it"],[.1,"Title block ±0.10"]],.05)+slider("d","Measured diameter (mm)",9.85,10.15,.01,10.07),
 ro:()=>rof([["Lower limit","l"],["Upper limit","u"],["Result","r"]]),
 run(v){const t=v.t,d=Math.round(v.d*100)/100,ok=d>=10-t-1e-9&&d<=10+t+1e-9,X=m=>20+(m-9.85)/.3*260,c=ok?"var(--ok)":"var(--bad)";
  let g=`<rect x="${X(10-t)}" y="86" width="${X(10+t)-X(10-t)}" height="30" rx="4" fill="color-mix(in srgb,var(--ok) 22%,var(--s2))" stroke="none"/>`+P210("M20 101H280","var(--mu)",1.2);
  [9.9,9.95,10,10.05,10.1].forEach(m=>{g+=P210(`M${X(m)} 96V106`,"var(--mu)",1.2)+TX210(X(m),132,m.toFixed(2))});
  g+=`<path d="M${X(d)} 84l-6 -11h12z" fill="${c}" stroke="none"/>`+TX210(X(d),65,d.toFixed(2),"middle",c,700,13)+
   TX210(150,28,"Ø10.00"+(t==.05?" ±0.05":""),"middle","var(--tx)",700,17)+TX210(150,162,ok?"in tolerance":"out of tolerance","middle",c,700,13);
  return {svg:`<svg viewBox="0 0 300 176">${g}</svg>`,lab:{d:d.toFixed(2)+" mm"},out:{l:(10-t).toFixed(2)+" mm",u:(10+t).toFixed(2)+" mm",r:ok?"in":"out"}}}}}catch(e){}

/* ---------- demo 4: hole callouts ----------
   M6: clearance 6.6, counterbore 11 x 6.5, countersink 12.4 at 90 deg (depth (12.4-6.6)/2 = 2.9), tap drill 5.0, thread 12 deep */
const SYM210={cb:(x,y)=>P210(`M${x} ${y-9}V${y}H${x+11}V${y-9}`,"var(--tx)",1.5),cs:(x,y)=>P210(`M${x} ${y-9}L${x+6} ${y}L${x+12} ${y-9}`,"var(--tx)",1.5),
 dp:(x,y)=>P210(`M${x} ${y-11}H${x+9}M${x+4.5} ${y-11}V${y}M${x+1} ${y-4}L${x+4.5} ${y}L${x+8} ${y-4}`,"var(--tx)",1.4)};
try{DEMOS.read210h={t:"Read a hole callout",
 hint:"Cut-through views of four holes for M6 screws in a 20 mm plate. Counterbore: a flat-bottomed recess that hides a socket head. Countersink: a cone for a flat head (90° metric, 82° common in the US). Tapped: threaded; M6×1.0 means 6 mm diameter, 1.0 mm pitch. Typical values, not a design standard.",
 ui:()=>pickc("k","Hole",[[0,"Clearance"],[1,"Counterbore"],[2,"Countersink"],[3,"Tapped"]],1),
 ro:()=>rof([["Hole made","d"],["Screw head","h"]]),
 run(v){const k=Math.round(v.k),s=5,cx=150,y0=62,h=20*s,L=cx-95,R=cx+95;const T=TX210,tx=(x,s_)=>T(x,34,s_,"start","var(--tx)",700,14);
  let g="",rects=[],edge="",head="";
  if(k==0){const w=6.6*s/2;rects=[[L,y0,cx-w-L,h],[cx+w,y0,R-cx-w,h]];edge=`M${L} ${y0}H${R}V${y0+h}H${L}ZM${cx-w} ${y0}V${y0+h}M${cx+w} ${y0}V${y0+h}`;g+=tx(120,"Ø6.6")}
  else if(k==1){const w=6.6*s/2,W=11*s/2,dp=6.5*s;rects=[[L,y0,cx-W-L,h],[cx+W,y0,R-cx-W,h],[cx-W,y0+dp,W-w,h-dp],[cx+w,y0+dp,W-w,h-dp]];edge=`M${L} ${y0}H${R}V${y0+h}H${L}ZM${cx-W} ${y0}V${y0+dp}H${cx+W}V${y0}M${cx-w} ${y0+dp}V${y0+h}M${cx+w} ${y0+dp}V${y0+h}`;
   g+=tx(55,"Ø6.6")+SYM210.cb(101,34)+tx(117,"Ø11")+SYM210.dp(155,34)+tx(168,"6.5")}
  else if(k==2){const w=6.6*s/2,W=12.4*s/2,dp=2.9*s;g+=hatch210([[L,y0,cx-W-L,h],[cx+W,y0,R-cx-W,h]]);
   const id=gid16();let d="";for(let a=-400;a<460;a+=7)d+=`M${a} 400L${a+400} 0`;
   [[-1,cx-W],[1,cx+W]].forEach(([dir,xe],i)=>{const pts=`M${xe} ${y0}L${cx+dir*w} ${y0+dp}V${y0+h}H${xe}Z`;g+=`<defs><clipPath id="${id}${i}"><path d="${pts}"/></clipPath></defs><g clip-path="url(#${id}${i})">${P210(d,"var(--blue)",.9)}</g>`+P210(`M${xe} ${y0}L${cx+dir*w} ${y0+dp}V${y0+h}H${xe}`)});
   edge=`M${L} ${y0}H${R}V${y0+h}H${L}ZM${cx-w} ${y0+dp}H${cx+w}`;g+=tx(62,"Ø6.6")+SYM210.cs(108,34)+tx(125,"Ø12.4 × 90°")}
  else{const w=5*s/2,dd=15*s;rects=[[L,y0,cx-w-L,dd],[cx+w,y0,R-cx-w,dd],[L,y0+dd,190,h-dd]];edge=`M${L} ${y0}H${R}V${y0+h}H${L}ZM${cx-w} ${y0}V${y0+dd}H${cx+w}V${y0}`;
   g+=tx(80,"M6×1.0")+SYM210.dp(152,34)+tx(166,"12")}
  if(rects.length)g+=hatch210(rects);
  if(edge)g+=P210(edge);
  if(k==3){const W=6*s/2,dt=12*s;g+=P210(`M${cx-W} ${y0}V${y0+dt}M${cx+W} ${y0}V${y0+dt}M${cx-W} ${y0+dt}H${cx+W}`,"var(--orange)",1.4)}
  g+=P210(`M${cx} ${y0-8}V${y0+h+8}`,"var(--orange)",.9,CEN210);
  const names=["a plain through hole","counterbore: head sits below the surface","countersink: flat head sits flush","drill Ø5.0, then cut the thread"];
  g+=TX210(150,184,names[k],"middle","var(--mu)",600,10);
  return {svg:`<svg viewBox="0 0 300 194">${g}</svg>`,lab:{},out:{d:["Ø6.6 through","Ø6.6 + Ø11 recess","Ø6.6 + 90° cone","Ø5.0 drill, M6 tap"][k],h:["sits on top","below the surface","flush","screw threads in"][k]}}}}}catch(e){}

/* ---------- equations ---------- */
try{EQB.drawings={t:"Reading drawings",e:[["Scale","drawn size = scale × real size","2:1 is drawn twice real size"],["Limits","d = nominal ± t","bilateral tolerance t"],
 ["Tolerance width","upper − lower","total variation allowed"],["Tap drill (metric coarse)","drill ≈ D − P","D thread diameter, P pitch, mm; a common shop rule"]]}}catch(e){}

/* ---------- lessons ---------- */
const L210=(id,lv,title,req,plain,demo,cards,qs)=>({id,sub:"gdt",subName:"Drawings and GD&T",field:"Mechanical",section:"Drawings",branch:"Reading drawings",lv,title,req,plain,cards,eqs:["drawings"],demo,qs});
const XL210=[
/* ===== read 1: views ===== */
L210("gdt-read-1",1,"Views of a part",[],"A drawing shows a 3D part as a few flat views, each looking straight at one side.","read210v",[
 "The usual views are the front, the top and the right side. Each is what you see looking straight at that face, with no perspective.",
 "Solid lines are edges you can see. Dashed lines are edges hidden behind material. A long-short dashed line marks a centre, such as the axis of a hole.",
 "In third-angle projection, usual in the US, the top view sits above the front view and the right view sits to its right. In first angle, usual in Europe, they sit on the opposite sides.",
 "A small cone symbol in or near the title block says which one the drawing uses. Check it before reading."],[
 /* 0 */ {t:"mc",q:"You look straight down at a phone lying on a desk and draw what you see. Which view is that?",ans:"Top view",wrong:["Front view","Right-side view","Section view"],why:"Looking straight down gives the top view. Front and right-side views look horizontally at a face, and a section view shows the inside after a cut."},
 /* 1 · top view of 80 x 50 x 20 is 80 x 50 */ {t:"fill",q:"A box is 80 mm wide, 50 mm deep (front to back) and 20 mm tall. Its top view is a rectangle 80 mm wide by how many mm?",a:50,tol:.01,unit:"mm",why:"Looking down you see width and depth: 80 × 50. 20 mm is the height, which shows in the front and side views."},
 /* 2 */ {t:"match",q:"Match each line to what it means.",pairs:[["Solid line","Edge you can see"],["Evenly dashed line","Edge hidden behind material"],["Long-short dashed line","Centre or axis"]],why:"Hidden edges are short even dashes. Centrelines alternate long and short so they don't get mistaken for edges."},
 /* 3 */ {t:"mc",q:"On a third-angle drawing, where is the top view?",ans:"Above the front view",wrong:["Below the front view","Right of the front view","Left of the front view"],why:"Third angle puts each view on the same side you looked from: top above. Below is first angle, and right is where the right-side view goes."},
 /* 4 */ {t:"mc",q:"A hole goes down through a block. In the front view it appears as…",ans:"Two dashed lines with a centreline between them",wrong:["A circle","Two solid lines","Nothing at all"],why:"From the front the hole's walls are inside the material, so they are hidden lines. It looks like a circle only from above, and drawings show hidden features rather than omitting them."},
 /* 5 */ {t:"mc",q:"A drawing from a European supplier uses first angle. The view placed below the front view is…",ans:"The view from the top",wrong:["The view from the bottom","The view from the back","A section through the part"],why:"First angle puts each view on the far side, so the top view sits below. Reading it as a bottom view is the classic third-angle habit."},
 /* 6 */ {t:"mc",q:"What does the small cone symbol on a drawing tell you?",ans:"Whether the views are laid out in third or first angle",wrong:["That the part is tapered","The drawing scale","The units used"],why:"The cone is only a test shape showing how views are placed. It says nothing about the part's shape, and scale and units have their own title block fields."}]),
/* ===== read 2: sections and details ===== */
L210("gdt-read-2",1,"Sections and details",["gdt-read-1"],"When the inside matters, or a feature is tiny, a drawing cuts the part open or blows up a corner.","read210s",[
 "A section view shows the part as if it were sawn along a cutting line, so inner features become solid lines instead of a tangle of dashed ones.",
 "The cutting line is marked with letters and arrows, such as A–A. The arrows point the way you look, and the view is labelled SECTION A–A.",
 "Hatching, thin parallel lines usually at 45°, marks material that the cut passed through. Holes and empty space are left blank.",
 "A detail view enlarges a small area, circled and lettered, at a stated scale: DETAIL B, 4:1 draws everything four times real size."],[
 /* 0 */ {t:"mc",q:"What do the thin slanted lines inside a section view show?",ans:"Material the cut passed through",wrong:["A rough surface finish","Hidden edges","Paint or coating"],why:"Hatching marks cut material. Finish has its own symbol, hidden edges are dashed lines, and coatings are called out in a note."},
 /* 1 */ {t:"mc",q:"What do the arrows at the ends of a cutting line A–A tell you?",ans:"The direction you look at the cut face",wrong:["The direction the saw moves","The grain direction of the material","The direction the part moves in use"],why:"They give the viewing direction. The cut is imaginary, so there is no saw motion, grain or service motion to show."},
 /* 2 · 2.5 × 4 = 10 */ {t:"fill",q:"A groove is 2.5 mm wide. How wide is it drawn in a detail view at 4:1?",a:10,tol:.01,unit:"mm",why:"4:1 draws four times real size: 4 × 2.5 = 10 mm. Dividing gives 0.625, which would be 1:4, a reduction."},
 /* 3 · 10 / 5 = 2 */ {t:"fill",q:"In a 5:1 detail view, a chamfer measures 10 mm on the printed sheet. What is its real size?",a:2,tol:.01,unit:"mm",why:"Real = drawn / 5 = 2 mm. Multiplying gives 50 mm. On a real job use the written dimension, since prints can be rescaled."},
 /* 4 */ {t:"mc",q:"Why would a designer add a section view to a valve body?",ans:"To show internal passages clearly and dimension them",wrong:["To show how it looks from outside","To make the drawing smaller","To list the material"],why:"Sections turn hidden internal features into visible ones you can dimension. Outside shape is the ordinary views, and material belongs in the title block."},
 /* 5 */ {t:"spot",q:"Which line about this section view is wrong?",lines:["The cutting line is lettered A–A","Arrows show the viewing direction","The hole is hatched like the metal around it","The view is labelled SECTION A–A"],bad:2,why:"A hole is empty space, so the cut passes through nothing there and it stays blank. Only solid material gets hatching."}]),
/* ===== read 3: dimensions, tolerances, title block ===== */
L210("gdt-read-3",1,"Dimensions, tolerances and the title block",["gdt-read-2"],"No part is made exactly. The drawing says what size to aim for and how far off is still acceptable.","read210t",[
 "A tolerance is the allowed variation. Ø10.00 ±0.05 accepts any diameter from 9.95 to 10.05 mm. A limit dimension writes those two values directly, 10.05 over 9.95.",
 "A basic dimension sits in a box: it is the theoretically exact value, and the allowed error comes from a geometric tolerance instead. A reference dimension in parentheses is for information only.",
 "The title block gives the units, scale, material, revision and default tolerances for any dimension that has none written on it.",
 "Check the revision before making anything: an old print can look right and still be wrong. Use written dimensions, never a ruler on the printout."],[
 /* 0 */ {t:"mc",q:"A rod is dimensioned 20 ±1 mm. Which length passes?",ans:"20.5 mm",wrong:["18 mm","21.5 mm","25 mm"],why:"The limits are 19 and 21 mm, and only 20.5 is inside. 18 is below the lower limit; 21.5 and 25 are above the upper one."},
 /* 1 · 12 + 0.02 = 12.02 */ {t:"fill",q:"A hole is Ø12.00 ±0.02 mm. What is the largest diameter that passes?",a:12.02,tol:.0005,unit:"mm",why:"Upper limit = 12.00 + 0.02 = 12.02 mm. 12.2 misreads the decimal place, and 11.98 is the lower limit."},
 /* 2 · 25.10 - 24.90 = 0.20 */ {t:"fill",q:"A limit dimension reads 25.10 over 24.90 mm. What is the total tolerance (width of the allowed range)?",a:.2,tol:.01,unit:"mm",why:"25.10 − 24.90 = 0.20 mm. 0.10 is the half-width, as in ±0.10."},
 /* 3 */ {t:"match",q:"Match each way of writing a dimension to its meaning.",pairs:[["40 ±0.1","Anything from 39.9 to 40.1 passes"],["40 in a box","Exact target; error set by a geometric tolerance"],["(40)","For information only"]],why:"A box means basic, parentheses mean reference. Neither is a free pass to ignore the feature: a basic dimension is controlled by its feature control frame."},
 /* 4 */ {t:"mc",q:"A dimension has no tolerance written next to it. Where do you look?",ans:"The default tolerances in the title block or drawing notes",wrong:["It must be exact","Any value is fine","Ask the machine's accuracy"],why:"General tolerances cover untoleranced dimensions. Nothing can be made exact, any value is not acceptable, and the machine's capability does not set the requirement."},
 /* 5 */ {t:"mc",q:"Why check the revision letter before making a part?",ans:"An older revision may have different dimensions or features",wrong:["It sets the scale of the print","It names the material supplier","It gives the part's weight"],why:"The revision tracks changes. Scale, material and mass have their own title block fields."},
 /* 6 */ {t:"mc",q:"A hole position is given by dimensions in boxes. What controls how far off the hole may be?",ans:"A geometric tolerance in a feature control frame",wrong:["The title block's default ± tolerance","Nothing: it must be exact","The reference dimensions"],why:"Boxed (basic) dimensions are exact targets, and the geometric tolerance sets the allowed zone. Default tolerances don't apply to basic dimensions, nothing is made exactly, and reference dimensions control nothing."},
 /* 7 */ {t:"mc",q:"Your print says revision B and the released drawing is at revision D. What do you do?",ans:"Get revision D before making the part",wrong:["Use B, since the changes are probably small","Average the two sets of dimensions","Measure an old part and copy it"],why:"Only the released revision is the requirement. Guessing the changes are small, blending numbers or copying an old part can all make a part that is already out of date."}]),
/* ===== read 4: callouts ===== */
L210("gdt-read-4",2,"Hole, thread and finish callouts",["gdt-read-3"],"A short line of symbols tells the machinist exactly what kind of hole and surface to make.","read210h",[
 "⌴ means counterbore: a flat-bottomed recess that hides a socket head. ⌵ means countersink: a cone for a flat head. ↧ means depth.",
 "Ø6.6 ⌴Ø11 ↧6.5 reads: a 6.6 mm through hole, with an 11 mm counterbore 6.5 mm deep.",
 "M6×1.0 is a metric thread: 6 mm major diameter, 1.0 mm pitch (distance from one thread to the next). A common tap drill is about D − P, here 5.0 mm.",
 "Surface finish is given as Ra, a mean roughness height in micrometres (µm). A bigger number is rougher: about 3.2 µm is an ordinary machined face, 0.4 µm a fine ground one."],[
 /* 0 */ {t:"mc",q:"A socket-head screw should sit below the surface in a flat-bottomed recess. Which feature is that?",ans:"Counterbore",wrong:["Countersink","Chamfer","Tapped hole"],why:"A counterbore has a flat bottom for a cylindrical head. A countersink is a cone for a flat head, a chamfer breaks an edge, and tapping cuts threads."},
 /* 1 · 10 - 1.5 = 8.5 */ {t:"fill",q:"Using drill ≈ D − P, what tap drill suits an M10×1.5 thread?",a:8.5,tol:.01,unit:"mm",why:"10 − 1.5 = 8.5 mm. Drilling 10 mm leaves nothing to cut a thread into."},
 /* 2 · 8 - 1.25 = 6.75 */ {t:"fill",q:"What does D − P give for an M8×1.25 thread? (Shops round it to 6.8.)",a:6.75,tol:.01,unit:"mm",why:"8 − 1.25 = 6.75 mm, drilled as 6.8 mm. Adding gives 9.25 mm, larger than the thread itself."},
 /* 3 */ {t:"mc",q:"In M12×1.75, what is the 1.75?",ans:"Pitch: 1.75 mm from one thread to the next",wrong:["Thread depth in mm","Number of threads","Tolerance in mm"],why:"The number after × is the pitch. Depth is shown with ↧, the count follows from depth divided by pitch, and thread tolerance class is written separately (such as 6H)."},
 /* 4 */ {t:"mc",q:"Which surface is the roughest?",ans:"Ra 6.3 µm",wrong:["Ra 0.4 µm","Ra 0.8 µm","Ra 1.6 µm"],why:"Ra measures roughness height, so the biggest number is roughest. Picking 0.4 treats it like a quality grade where small means poor."},
 /* 5 */ {t:"match",q:"Match each symbol to its meaning.",pairs:[["⌴","Counterbore"],["⌵","Countersink"],["↧","Depth"],["Ø","Diameter"]],why:"The shapes follow the features: the square-bottomed cup is the counterbore, the V is the countersink, and the arrow down to a bar means depth."},
 /* 6 */ {t:"mc",q:"A sealing face is called out as Ra 0.8 µm and the machine leaves 3.2 µm. What does the face need?",ans:"A finer process, because it is too rough",wrong:["Nothing, 3.2 is higher quality","A rougher pass to add grip","Only a thicker coat of paint"],why:"3.2 µm is a larger roughness than the 0.8 µm allowed, so it needs finer machining or grinding. A bigger Ra is not better, roughing makes it worse, and paint changes the surface the seal needs."}])];
try{XL210.forEach(l=>{if(!BUNDLE.some(b=>b&&b.id==l.id))BUNDLE.push(l)})}catch(e){}

/* ---------- reveal cards (index 0 is the plain card) ---------- */
rc98("gdt-read-1",0,{p:[
 {t:"p",x:"A drawing shows a 3D part as a few flat views."},
 {t:"take",x:"Each view looks straight at one side, with no perspective."}]});
rc98("gdt-read-1",1,{p:[
 {t:"p",x:"The usual three views are the **front**, the **top** and the **right side**."},
 {t:"p",x:"A box 60 mm wide, 40 mm deep and 30 mm tall:"},
 {t:"vt",l:"Top view shows",v:"60 × 40",u:"mm"},
 {t:"rel",x:"Looking down hides the height."}]});
rc98("gdt-read-1",2,{p:[
 {t:"pc",l:"Solid line",c:"an edge you can see",v:"───"},
 {t:"pc",l:"Dashed line",c:"an edge hidden behind material",v:"– – –"},
 {t:"pc",l:"Long-short line",c:"a centre or axis",v:"—‐—"}],
 g:{at:1,q:"A hole runs down through a block. In the front view its walls are…",o:[["Dashed lines",1,"Right: they are inside the material, so you can't see them."],["Solid lines",0,"Solid means visible. From the front the hole is hidden inside the block."]]}});
rc98("gdt-read-1",3,{p:[
 {t:"p",x:"Where the views go depends on the projection."},
 {t:"pc",l:"Third angle",c:"usual in the US",v:"top view above"},
 {t:"pc",l:"First angle",c:"usual in Europe",v:"top view below",warn:1},
 {t:"take",x:"Same pictures, placed on [[opposite]] sides."}]});
rc98("gdt-read-1",4,{p:[
 {t:"p",x:"A small **cone symbol** near the title block says which projection the drawing uses."},
 {t:"p",x:"Third angle: the circles sit to the left of the cone's side view. First angle: to its right."},
 {t:"take",x:"Check it [[before]] reading the views."}]});

rc98("gdt-read-2",0,{p:[
 {t:"p",x:"Sometimes the inside matters, or a feature is tiny."},
 {t:"take",x:"Then the drawing cuts the part open, or [[enlarges]] a corner."}]});
rc98("gdt-read-2",1,{p:[
 {t:"p",x:"A **section view** shows the part as if sawn along a line."},
 {t:"p",x:"Inner features turn into [[solid]] lines you can dimension, instead of a tangle of dashed ones."}]});
rc98("gdt-read-2",2,{p:[
 {t:"p",x:"The cutting line gets letters and arrows, such as **A–A**."},
 {t:"p",x:"The view of the cut face is labelled **SECTION A–A**."},
 {t:"rel",x:"The arrows point the way you look."}],
 g:{at:2,q:"The arrows on cutting line A–A show…",o:[["Which way you look",1,"Right: they aim at the cut face you're shown."],["Which way the saw moves",0,"The cut is imaginary. The arrows only give the viewing direction."]]}});
rc98("gdt-read-2",3,{p:[
 {t:"p",x:"**Hatching** is a set of thin parallel lines, usually at 45°."},
 {t:"pc",l:"Metal",c:"the cut passed through it",v:"hatched"},
 {t:"pc",l:"Holes",c:"empty space, nothing was cut",v:"blank"},
 {t:"take",x:"Hatching means the cut passed through [[solid]] material there."}]});
/* 4 x 1.5 = 6 */
rc98("gdt-read-2",4,{p:[
 {t:"p",x:"A **detail view** circles a small area and redraws it [[bigger]]."},
 {t:"vt",l:"DETAIL B, scale",v:"4:1",u:""},
 {t:"vt",l:"1.5 mm groove is drawn",v:"6",u:"mm wide"},
 {t:"rel",x:"The part doesn't change: written dimensions give the real size."}]});

rc98("gdt-read-3",0,{p:[
 {t:"p",x:"No part is made exactly."},
 {t:"take",x:"The drawing says what size to aim for and how far off is still [[acceptable]]."}]});
/* 10 - 0.05 = 9.95; 10 + 0.05 = 10.05 */
rc98("gdt-read-3",1,{p:[
 {t:"eq",eq:"Ø10.00 ±0.05",cap:"mm; a tolerance is the allowed variation"},
 {t:"vt",l:"Smallest that passes",v:"9.95",u:"mm"},
 {t:"vt",l:"Largest that passes",v:"10.05",u:"mm"},
 {t:"take",x:"A **limit dimension** writes those two numbers directly."}]});
rc98("gdt-read-3",2,{p:[
 {t:"pc",l:"Basic: boxed",c:"theoretically exact; error comes from a geometric tolerance",v:"[40]"},
 {t:"pc",l:"Reference: parentheses",c:"information only, not inspected",v:"(40)"},
 {t:"take",x:"Neither carries its own ± tolerance."}],
 g:{at:1,q:"A dimension written (40) is…",o:[["For information only",1,"Right: parentheses mark a reference dimension."],["The most important one",0,"Parentheses mean the opposite: nobody inspects it."]]}});
rc98("gdt-read-3",3,{p:[
 {t:"p",x:"The **title block**, usually bottom right, says:"},
 {t:"chain",items:["Units","Scale","Material","Revision"]},
 {t:"p",x:"It also gives **default tolerances** for any dimension [[without]] its own."}]});
rc98("gdt-read-3",4,{p:[
 {t:"p",x:"Check the **revision** before making anything."},
 {t:"p",x:"An [[old]] print can look right and still be wrong."},
 {t:"take",x:"Use the written dimensions, never a ruler on the printout."}]});

rc98("gdt-read-4",0,{p:[
 {t:"p",x:"A short line of symbols can describe a whole hole."},
 {t:"take",x:"It tells the machinist what to cut, and how smooth to leave the surface."}]});
rc98("gdt-read-4",1,{p:[
 {t:"term",s:"⌴",x:"**Counterbore**: flat-bottomed recess for a socket head."},
 {t:"term",s:"⌵",x:"**Countersink**: cone-shaped recess for a flat head."},
 {t:"term",s:"↧",x:"**Depth** of the feature that follows."},
 {t:"take",x:"Both recesses let a screw head sit [[below]] or level with the surface."}]});
rc98("gdt-read-4",2,{p:[
 {t:"eq",eq:"Ø6.6  ⌴ Ø11  ↧ 6.5",cap:"mm, a typical counterbore for an M6 socket head"},
 {t:"vt",l:"Through hole",v:"Ø6.6",u:"mm"},
 {t:"vt",l:"Counterbore",v:"Ø11",u:"mm"},
 {t:"vt",l:"Counterbore depth",v:"6.5",u:"mm"}]});
/* 6 - 1 = 5 */
rc98("gdt-read-4",3,{p:[
 {t:"p",x:"**M6×1.0**: 6 mm diameter, 1.0 mm **pitch** (thread to thread)."},
 {t:"eq",eq:"drill ≈ D − P",cap:"common shop rule for metric tap drills"},
 {t:"vt",l:"M6×1.0",v:"5.0",u:"mm drill"},
 {t:"rel",x:"Drill smaller than the thread, so the tap has metal to cut."}],
 g:{at:1,q:"Is the tap drill bigger or smaller than 6 mm?",o:[["Smaller",1,"Right: the tap cuts the thread out of the metal that's left."],["Bigger",0,"A hole bigger than the screw leaves nothing for threads to grip."]]}});
rc98("gdt-read-4",4,{p:[
 {t:"p",x:"**Ra** is average roughness height, in µm."},
 {t:"vt",l:"Ordinary machined face",v:"≈ 3.2",u:"µm"},
 {t:"vt",l:"Fine ground face",v:"≈ 0.4",u:"µm"},
 {t:"take",x:"A bigger Ra is [[rougher]]. A smoother finish usually costs more."}]});

/* ---------- Reading drawings is unit 1 of Drawings and GD&T ---------- */
try{const _bu210=build;build=function(){const r=_bu210.apply(this,arguments);
 try{const g=LS.filter(l=>/^gdt-read-\d$/.test(l.id));if(g.length){LS=LS.filter(l=>!g.includes(l));const i=LS.findIndex(l=>l.sub=="gdt");LS.splice(i<0?LS.length:i,0,...g)}}catch(e){}
 return r}}catch(e){}
