/* ===== Physics demos: units, estimates and vectors (unit "vec", 2026-12-04) =====
   ph-ruler   Measure: a pencil against a 1 cm ruler, a 1 mm ruler or a caliper (0.1 mm). The zoom window shows the
              marks near the tip; the reading keeps only the digits that instrument can read (± half a mark).
   ph-units   (figure frames in p1-vec-1) a line, square or cube of side L metres split into 10 cm pieces; the same size in m and cm,
              and the factor (100, 100², 100³): area and volume conversions use the squared and cubed factor.
   ph-fermi   A Fermi estimate (heartbeats in a lifetime): heart rate and lifetime sliders, the steps as readouts,
              and a powers-of-ten axis with a band for every reasonable choice. Whatever you pick, it's about 10⁹.
   ph-vec     One vector: magnitude and angle (counterclockwise from +x). Components drawn dashed with their signs:
              A_x = A cos θ, A_y = A sin θ.
   ph-vecadd  Two vectors added tip to tail, or by components. Readouts compare |A + B| with |A| + |B|. */
(function(){
const {T,Ln,Ar,f1,num}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const sup=n=>String(n).replace(/-/g,"⁻").replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
const sci=(x,d)=>{if(!x)return "0";const e=Math.floor(Math.log10(Math.abs(x))+1e-9),m=x/Math.pow(10,e);return (e>=-2&&e<=4)?String(+x.toPrecision(d||3)).replace(/\B(?=(\d{3})+(?!\d))/g," "):m.toFixed((d||3)-1)+" × 10"+sup(e)};
const R=(x,y,w,h,fill,o)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${o&&o.rx?` rx="${o.rx}"`:""} style="fill:${fill};stroke:${o&&o.st||"none"};${o&&o.op?`opacity:${o.op};`:""}"/>`;

/* ---------- ph-ruler ---------- */
const INS=[{n:"1 cm ruler",d:1,dec:0},{n:"1 mm ruler",d:.1,dec:1},{n:"Caliper",d:.01,dec:2}];
function ruler(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("ins","Instrument",[[0,"1 cm ruler"],[1,"1 mm ruler"],[2,"Caliper"]],cfg.ins==null?1:cfg.ins)+slider("len","Pencil length (true value hidden)",4,14,.001,cfg.len||12.347),
 ro:()=>rof([["Reading","r"],["Significant figures","s"],["Uncertainty","u"]]),
 run:meas}}
function units(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sh","Shape",[[1,"Line"],[2,"Square"],[3,"Cube"]],cfg.sh||2)+slider("L","Side L",.5,3,.1,cfg.L||1),
 ro:()=>rof([["Same size in cm","r"],["Factor","s"]]),
 run:conv}}
function meas(v){const I=INS[+v.ins||0],len=v.len,rd=Math.round(len/I.d)*I.d,sf=String(rd.toFixed(I.dec)).replace(".","").replace(/^0+/,"").length;
 const X=c=>20+c*17.33,Y0=58;let s=T(4,12,"Measure",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,I.n+": read to the nearest mark",{a:"end",fs:10,c:"var(--mu)"});
 /* pencil */
 s+=`<g stroke="none">${R(X(0),26,X(len)-X(0)-10,12,"var(--orange)",{rx:2})}<path d="M${f1(X(len)-10)} 26L${f1(X(len))} 32L${f1(X(len)-10)} 38Z" style="fill:#E8C9A0"/><path d="M${f1(X(len)-3)} 30.4L${f1(X(len))} 32L${f1(X(len)-3)} 33.6Z" style="fill:#333"/>${R(X(0),26,6,12,"var(--mu)",{rx:2})}</g>`;
 /* ruler body */
 s+=R(X(0)-6,Y0-2,X(15)-X(0)+12,26,"var(--s2)",{rx:3,st:"var(--line)"});
 for(let k=0;k<=150;k++){const c=k/10,maj=k%10==0;if(!maj&&I.d>=1)continue;const h=maj?11:k%5==0?7:4;s+=Ln(X(c),Y0-2,X(c),Y0-2+h,"var(--mu)",maj?1.2:.6);if(maj&&k%20==0)s+=T(X(c),Y0+20,num(c),{fs:9,mono:1,c:"var(--mu)"})}
 s+=T(X(15)+2,Y0+20,"cm",{a:"start",fs:9,c:"var(--mu)"});
 /* zoom window around the tip */
 const W=[3,1,.2][+v.ins||0],c0=Math.max(0,Math.min(15-W,len-W/2)),ZX=c=>20+(c-c0)/W*260,ZY=122;
 s+=Ln(X(c0),Y0+24,20,ZY-28,"var(--line)",1,"3 3")+Ln(X(c0+W),Y0+24,280,ZY-28,"var(--line)",1,"3 3");
 s+=R(X(c0),Y0-4,X(c0+W)-X(c0),30,"none",{st:"var(--blue)"});
 s+=R(14,ZY-28,272,78,"var(--s1)",{rx:6,st:"var(--blue)"});
 s+=`<g stroke="none">${R(20,ZY-18,Math.max(0,ZX(len)-20),14,"var(--orange)",{op:.85})}</g>`+Ln(ZX(len),ZY-22,ZX(len),ZY+2,"var(--orange)",1.6);
 const st=I.d;for(let c=Math.ceil(c0/st-1e-9)*st;c<=c0+W+1e-9;c+=st){const k=Math.round(c/.01),maj=k%100==0,mid=k%10==0;const h=maj?16:mid?11:7;
  s+=Ln(ZX(c),ZY,ZX(c),ZY+h,"currentColor",maj?1.4:1);
  const lab=I.d>=1?maj:I.d>=.1?k%20==0:k%5==0;if(lab)s+=T(ZX(c),ZY+28,c.toFixed(I.dec),{fs:10,mono:1,c:maj?"currentColor":"var(--mu)"})}
 s+=Ln(20,ZY,280,ZY,"var(--mu)",1)+T(150,ZY+44,"zoom: the nearest mark is "+rd.toFixed(I.dec)+" cm",{fs:10.5,c:"var(--blue)",w:700});
 return {svg:`<svg viewBox="0 0 300 172">${s}</svg>`,lab:{len:"?"},out:{r:rd.toFixed(I.dec)+" cm",s:String(sf),u:"± "+(I.d/2)+" cm"}}}
function conv(v){const n=+v.sh||2,L=v.L,fac=Math.pow(100,n),u=["","m","m²","m³"][n],uc=["","cm","cm²","cm³"][n];
 let s=T(4,12,"Convert",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,"grey lines every 10 cm",{a:"end",fs:10,c:"var(--mu)"});
 const cx=150,cy=n==1?70:80,LY=152;
 if(n==1){const px=L*43,k10=px/(L*10);s+=Ln(cx-px,cy,cx+px,cy,"var(--blue)",3);for(let i=0;i<=L*10+1e-9;i++)s+=Ln(cx-px+2*i*k10,cy-5,cx-px+2*i*k10,cy+5,"var(--mu)",i%10==0?1.4:.8)}
 else if(n==2){const a=36+L*24,x0=cx-a/2,y0=cy-a/2;s+=R(x0,y0,a,a,"var(--blue)",{op:.18});const g=a/(L*10);for(let i=0;i<=L*10+1e-9;i++){s+=Ln(x0+i*g,y0,x0+i*g,y0+a,"var(--mu)",.6)+Ln(x0,y0+i*g,x0+a,y0+i*g,"var(--mu)",.6)}s+=R(x0,y0,a,a,"none",{st:"var(--blue)"})}
 else{const a=24+L*18,d=a*.45,x0=cx-a/2-d/2,y0=cy-a/2+d/2,g=a/(L*10),gd=d/(L*10);
  s+=`<path d="M${f1(x0)} ${f1(y0)}h${f1(a)}v${f1(a)}h${f1(-a)}Z" style="fill:var(--blue);fill-opacity:.2;stroke:var(--blue)"/><path d="M${f1(x0)} ${f1(y0)}l${f1(d)} ${f1(-d)}h${f1(a)}l${f1(-d)} ${f1(d)}Z" style="fill:var(--blue);fill-opacity:.32;stroke:var(--blue)"/><path d="M${f1(x0+a)} ${f1(y0)}l${f1(d)} ${f1(-d)}v${f1(a)}l${f1(-d)} ${f1(d)}Z" style="fill:var(--blue);fill-opacity:.12;stroke:var(--blue)"/>`;
  for(let i=1;i<L*10-1e-9;i++){s+=Ln(x0+i*g,y0,x0+i*g,y0+a,"var(--mu)",.5)+Ln(x0,y0+i*g,x0+a,y0+i*g,"var(--mu)",.5)+Ln(x0+i*g,y0,x0+i*g+d,y0-d,"var(--mu)",.5)+Ln(x0+i*gd,y0-i*gd,x0+i*gd+a,y0-i*gd,"var(--mu)",.5)}}
 s+=T(cx,LY,"L = "+fx(L)+" m",{fs:11,w:700});
 const vm=Math.pow(L,n);s+=T(150,174,fx(vm,n==1?1:2)+" "+u+"  =  "+sci(vm*fac)+" "+uc,{fs:12,mono:1,w:700,c:"var(--blue)"});
 return {svg:`<svg viewBox="0 0 300 184">${s}</svg>`,lab:{L:fx(L)+" m"},out:{r:sci(vm*fac)+" "+uc,s:"1 "+u+" = "+sci(fac)+" "+uc}}}

/* ---------- ph-fermi ---------- */
function fermi(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("hr","Heart rate (beats per minute)",50,100,1,70)+slider("yr","Lifetime (years)",50,100,1,80),
 ro:()=>rof([["Beats per second","bs"],["Lifetime in seconds","ls"],["Beats in a lifetime","b"],["Nearest power of ten","p"]]),
 run(v){const bs=v.hr/60,ls=v.yr*365.25*24*3600,b=bs*ls,X=e=>16+e*24,AY=104;
  let s=T(4,12,"Powers of ten",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=Ln(X(0),AY,X(11),AY,"var(--mu)",1.6);
  for(let e=0;e<=11;e++)s+=Ln(X(e),AY-4,X(e),AY+4,"var(--mu)",1.2)+(e%2==0?T(X(e),AY+17,"10"+sup(e),{fs:10,mono:1,c:"var(--mu)"}):"");
  const mk=[[v.hr*60*24,"1 day"],[v.hr*60*24*365.25,"1 year"],[b,"lifetime"]];
  mk.forEach(([x,l],i)=>{const e=Math.log10(x),c=i==2?"var(--blue)":"var(--orange)",up=i==2?30:0;s+=Ln(X(e),AY-30-up,X(e),AY,c,1.4,i==2?"":"3 3")+`<circle cx="${f1(X(e))}" cy="${AY}" r="${i==2?5:3.5}" style="fill:${c};stroke:none"/>`+T(X(e),AY-35-up,l,{fs:10.5,w:700,c})+T(X(e),AY-48-up,sci(x,2),{fs:9.5,mono:1,c})});
  /* band: every choice the sliders allow */
  const lo=Math.log10(50/60*50*3.15576e7),hi=Math.log10(100/60*100*3.15576e7);
  /* the band sits on the axis itself (a translucent bar) with a bracket under it, so it reads as a range of powers of ten, not a stray dot */
  s+=R(X(lo),AY-6,X(hi)-X(lo),12,"var(--blue)",{rx:3,op:.3})+`<path d="M${f1(X(lo))} ${AY+24}v6H${f1(X(hi))}v-6" style="stroke:var(--blue);stroke-width:1.4;fill:none"/>`+T((X(lo)+X(hi))/2+10,AY+46,"every choice the sliders allow",{a:"end",fs:10,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 164">${s}</svg>`,lab:{hr:v.hr+" /min",yr:v.yr+" yr"},
   out:{bs:fx(bs,2),ls:sci(ls,2)+" s",b:sci(b,2),p:"10"+sup(Math.round(Math.log10(b)))}}}}}

/* ---------- vector drawing helpers ---------- */
const deg=Math.PI/180;
function arc(cx,cy,r,a0,a1,c){if(Math.abs(a1-a0)<.5)return "";const p=a=>[cx+r*Math.cos(a*deg),cy-r*Math.sin(a*deg)],[x0,y0]=p(a0),[x1,y1]=p(a1);return `<path d="M${f1(x0)} ${f1(y0)}A${r} ${r} 0 ${Math.abs(a1-a0)>180?1:0} 0 ${f1(x1)} ${f1(y1)}" style="stroke:${c};stroke-width:1.4;fill:none"/>`}
function axes(cx,cy,w,h,sc,step){let g="";for(let u=-20;u<=20;u+=step){const x=cx+u*sc,y=cy-u*sc;if(x>cx-w&&x<cx+w)g+=Ln(x,cy-h,x,cy+h,"var(--line)",.8);if(y>cy-h&&y<cy+h)g+=Ln(cx-w,y,cx+w,y,"var(--line)",.8)}
 return g+Ln(cx-w,cy,cx+w,cy,"var(--mu)",1.3)+Ln(cx,cy-h,cx,cy+h,"var(--mu)",1.3)+T(cx+w-2,cy-5,"+x",{a:"end",fs:10,c:"var(--mu)"})+T(cx+5,cy-h+10,"+y",{a:"start",fs:10,c:"var(--mu)"})}

/* ---------- ph-vec ---------- */
function vec(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("A","Magnitude A",0,10,.5,cfg.A)+slider("th","Angle θ (from +x, counterclockwise)",0,360,5,cfg.th),
 ro:()=>rof([["x-component, A cos θ","ax"],["y-component, A sin θ","ay"]]),
 run(v){const A=v.A,th=v.th,ax=A*Math.cos(th*deg),ay=A*Math.sin(th*deg),cx=150,cy=112,sc=9.5;
  let s=axes(cx,cy,140,100,sc,2);const tx=cx+ax*sc,ty=cy-ay*sc;
  if(A>0){
   if(Math.abs(ax)>.05)s+=Ln(cx,cy,tx,cy,"var(--orange)",2.4,"5 4");
   if(Math.abs(ay)>.05)s+=Ln(tx,cy,tx,ty,"var(--orange)",2.4,"5 4");
   s+=arc(cx,cy,22,0,th,"var(--mu)");const am=th/2*deg;if(th>12)s+=T(cx+33*Math.cos(am),cy-33*Math.sin(am)+4,"θ",{fs:11,c:"var(--mu)",w:700});
   s+=Ar(cx,cy,tx,ty,"var(--blue)",2.8);
   /* labels outside the component lines */
   if(Math.abs(ax)>.4)s+=T((cx+tx)/2,ay>=0?cy+15:cy-7,"A_x = "+fx(ax),{fs:10.5,mono:1,c:"var(--orange)",w:700}).replace("A_x",'A<tspan baseline-shift="sub" style="font-size:8px">x</tspan>');
   if(Math.abs(ay)>.4)s+=T(ax>=0?tx+6:tx-6,(cy+ty)/2+4,"A_y = "+fx(ay),{a:ax>=0?"start":"end",fs:10.5,mono:1,c:"var(--orange)",w:700}).replace("A_y",'A<tspan baseline-shift="sub" style="font-size:8px">y</tspan>');
   const ux=Math.cos(th*deg),uy=Math.sin(th*deg);s+=T(tx+ux*12-uy*0,ty-uy*12+4,"A",{fs:12,w:700,c:"var(--blue)"});
  }
  return {svg:`<svg viewBox="0 0 300 224">${s}</svg>`,lab:{A:fx(A),th:th+"°"},out:{ax:fx(ax,2),ay:fx(ay,2)}}}}}

/* ---------- ph-vecadd ---------- */
function vadd(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("vw","Show",[[0,"Tip to tail"],[1,"Components"]],cfg.vw||0)+slider("A","Magnitude A",0,10,.5,cfg.A)+slider("ta","Angle of A",0,360,5,cfg.ta)
  +slider("B","Magnitude B",0,10,.5,cfg.B)+slider("tb","Angle of B",0,360,5,cfg.tb),
 ro:()=>rof([["|A + B|","r"],["Angle of A + B","rt"],["|A| + |B|","s"],["Components of A + B","rc"]]),
 run(v){const A=[v.A*Math.cos(v.ta*deg),v.A*Math.sin(v.ta*deg)],B=[v.B*Math.cos(v.tb*deg),v.B*Math.sin(v.tb*deg)],Rv=[A[0]+B[0],A[1]+B[1]],rm=Math.hypot(...Rv);
  let rt=Math.atan2(Rv[1],Rv[0])/deg;if(rt<0)rt+=360;
  const xs=[0,A[0],Rv[0],B[0]],ys=[0,A[1],Rv[1],B[1]],x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const sc=6.2,cx=150,cy=118,P=p=>[cx+p[0]*sc,cy-p[1]*sc];
  let s="";const comp=+v.vw==1;
  /* light grid with axes through the start */
  for(let u=-30;u<=30;u+=2){const x=cx+u*sc,y=cy-u*sc;if(x>10&&x<290)s+=Ln(x,24,x,214,"var(--line)",.7);if(y>24&&y<214)s+=Ln(10,y,290,y,"var(--line)",.7)}
  if(cy>24&&cy<214)s+=Ln(10,cy,290,cy,"var(--mu)",1.1);if(cx>10&&cx<290)s+=Ln(cx,24,cx,214,"var(--mu)",1.1);
  const [ox,oy]=P([0,0]),[ax,ay]=P(A),[rx,ry]=P(Rv);
  if(comp){s+=Ln(ox,oy,rx,oy,"var(--orange)",2.2,"5 4")+Ln(rx,oy,rx,ry,"var(--orange)",2.2,"5 4");
   if(Math.abs(Rv[0])>.5)s+=T((ox+rx)/2,Rv[1]>=0?oy+15:oy-7,'R<tspan baseline-shift="sub" style="font-size:8px">x</tspan> = '+fx(Rv[0]),{fs:10.5,mono:1,c:"var(--orange)",w:700});
   if(Math.abs(Rv[1])>.5)s+=T(Rv[0]>=0?rx+6:rx-6,(oy+ry)/2+4,'R<tspan baseline-shift="sub" style="font-size:8px">y</tspan> = '+fx(Rv[1]),{a:Rv[0]>=0?"start":"end",fs:10.5,mono:1,c:"var(--orange)",w:700})}
  if(rm>.05)s+=Ar(ox,oy,rx,ry,"var(--ok)",3);
  if(v.A>0)s+=Ar(ox,oy,ax,ay,"var(--blue)",2.4);
  if(v.B>0)s+=Ar(ax,ay,rx,ry,"var(--orange)",2.4);
  /* letters at the middle of each arrow, pushed off to its left side */
  const lab=(p,q,t,c,side)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);if(L<14)return "";const nx=-dy/L*side,ny=dx/L*side;return T((p[0]+q[0])/2+nx*11,(p[1]+q[1])/2+ny*11+4,t,{fs:12,w:700,c})};
  s+=lab([ox,oy],[ax,ay],"A","var(--blue)",1)+lab([ax,ay],[rx,ry],"B","var(--orange)",1)+lab([ox,oy],[rx,ry],"A + B","var(--ok)",-1);
  s+=T(4,12,comp?"Add the x parts, add the y parts":"Tail of B on the tip of A",{a:"start",fs:10,c:"var(--mu)",w:700});
  return {svg:`<svg viewBox="0 0 300 224">${s}</svg>`,lab:{A:fx(v.A),ta:v.ta+"°",B:fx(v.B),tb:v.tb+"°"},
   out:{r:fx(rm,2),rt:rm>.05?fx(rt)+"°":"—",s:fx(v.A+v.B,1),rc:fx(Rv[0],2)+", "+fx(Rv[1],2)}}}}}

Object.assign(DEMOS,{
 "ph-ruler":ruler({title:"How many digits can you read?",ins:1,len:12.347,
  hint:"The pencil's true length is hidden. Each instrument reads only to its smallest mark, so the reading keeps that many digits and no more. Switch instruments without moving the pencil: same pencil, more digits, smaller uncertainty."}),
 "ph-units":units({title:"Converting length, area and volume",sh:2,L:1,
  hint:"A 1 m square holds 10 × 10 grey squares of 10 cm, and each of those holds 100 squares of 1 cm: 1 m² = 10 000 cm², not 100. A cube cubes the factor: 1 m³ = 1 000 000 cm³."}),
 "ph-fermi":fermi({title:"A Fermi estimate: heartbeats in a lifetime",
  hint:"Move both sliders as far as you like. The total moves a little along the axis but stays near 10⁹: rough inputs still give the right power of ten."}),
 "ph-vec":vec({title:"Components of a vector",A:8,th:35,
  hint:"Turn the angle past 90°: the x-component turns negative (it points left). Past 180° both are negative. With θ measured from the +x axis, the x-component is always A cos θ and the y-component A sin θ."}),
 "ph-vecadd":vadd({title:"Adding two vectors",vw:0,A:5,ta:0,B:8,tb:60,
  hint:"Turn B until it points the same way as A: only then does |A + B| equal |A| + |B|. Pointing opposite, the sum is the difference. Switch to Components: the x parts and the y parts add separately."})
});
})();
