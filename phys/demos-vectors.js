/* ===== Physics demos: units, estimates and vectors (unit "vec", 2026-12-04) =====
   ph-ruler   Measure: a pencil against a 1 cm ruler, a 1 mm ruler or a caliper (0.1 mm). The zoom window shows the
              marks near the tip; the reading keeps only the digits that instrument can read (± half a mark).
   ph-units   (figure frames in p1-vec-1) a line, square or cube of side L metres split into 10 cm pieces; the same size in m and cm,
              and the factor (100, 100², 100³): area and volume conversions use the squared and cubed factor.
   ph-fermi   A Fermi estimate (heartbeats in a lifetime): heart rate and lifetime sliders, the steps as readouts,
              and a powers-of-ten axis with a band for every reasonable choice. Whatever you pick, it's about 10⁹.
   ph-vec     One vector: magnitude and angle (counterclockwise from +x). Components drawn dashed with their signs:
              A_x = A cos θ, A_y = A sin θ.
   ph-vecadd  Two vectors added tip to tail, or by components, on a flat x-y grid (b402: the only picture of this lab; its 3D
              version in d3/demos-phys-motion.js is gone). Readouts compare |A + B| with |A| + |B|. */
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
/* b400: Play turns the vector once round (hidden time t, 0 to 6 s, 60°/s from the set angle back to it); the components follow. */
/* a real subscript (dy, 0.74 x the size; docs/LINE_STYLE.md "Lab notation standard"), rest back on the line; the components print to 2 decimals, as the readouts */
const sbv=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const VTH=v=>{const t=+v.t||0;return t>0&&t<6?(v.th+60*t)%360:v.th};
function vec(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("A","Magnitude A",0,10,.5,cfg.A)+slider("th","Angle θ (from +x, counterclockwise)",0,360,5,cfg.th)+slider("t","Time t",0,6,.01,0)+PH.ctl(),
 ro:()=>rof([["x-component, A cos θ","ax"],["y-component, A sin θ","ay"]]),
 run(v){const A=v.A,th=VTH(v),ax=A*Math.cos(th*deg),ay=A*Math.sin(th*deg),cx=150,cy=112,sc=9.5;
  let s=axes(cx,cy,140,100,sc,2);const tx=cx+ax*sc,ty=cy-ay*sc;
  if(A>0){
   if(Math.abs(ax)>.05)s+=Ln(cx,cy,tx,cy,"var(--orange)",2.4,"5 4");
   if(Math.abs(ay)>.05)s+=Ln(tx,cy,tx,ty,"var(--orange)",2.4,"5 4");
   s+=arc(cx,cy,22,0,th,"var(--mu)");const am=th/2*deg;if(th>12)s+=T(cx+33*Math.cos(am),cy-33*Math.sin(am)+4,"θ",{fs:11,c:"var(--mu)",w:700});
   s+=Ar(cx,cy,tx,ty,"var(--blue)",2.8);
   /* labels outside the component lines */
   if(Math.abs(ax)>.4)s+=T((cx+tx)/2,ay>=0?cy+15:cy-7,sbv("A","x",10.5," = "+fx(ax,2)),{fs:10.5,mono:1,c:"var(--orange)",w:700});
   if(Math.abs(ay)>.4)s+=T(ax>=0?tx+6:tx-6,(cy+ty)/2+4,sbv("A","y",10.5," = "+fx(ay,2)),{a:ax>=0?"start":"end",fs:10.5,mono:1,c:"var(--orange)",w:700});
   const ux=Math.cos(th*deg),uy=Math.sin(th*deg);s+=T(tx+ux*12-uy*0,ty-uy*12+4,"A",{fs:12,w:700,c:"var(--blue)"});
  }
  return {svg:`<svg viewBox="0 0 300 224">${s}</svg>`,lab:{A:fx(A),th:Math.round(th)+"°",t:fx(+v.t||0,2)+" s"},out:{ax:fx(ax,2),ay:fx(ay,2)}}}}}

/* ---------- ph-vecadd ---------- */
/* b402 (the owner on his phone: "So busy"; blind readers could not tell the arrows apart): a flat, face-on x-y figure, the way a
   textbook draws vector addition. x is horizontal, y vertical and the grid is square, so a 60° slider reads as 60° on screen.
   One idea per view:
     Tip to tail   A, then B from the tip of A, and A + B from the start.
     + Swap order  (Tip to tail only) the B-then-A route, thin and dashed with hollow heads: the other two sides of the
                   parallelogram, ending on the same tip. In Components the Swap control is dimmed, set to Off and draws nothing.
     Components    the same triangle plus the two dashed legs R_x and R_y of the sum.
   No circle (the readouts "Size of A + B" and "Sizes added" already say the sum never beats the two lengths together).
   Arrows on one line (same or opposite direction, or a zero vector) would hide each other, so they are drawn side by side:
   A + B stays on the true line from the start, A moves one lane (10 px) off it and B one lane (same way) or two (pointing back).
   The caption says so. The move fades in over the last 10 px of separation, so nothing jumps while a slider is dragged.
   Every label is placed by vPlace: beside its own arrow, 3.5 px or more from every arrow, leg, axis and other label. No leader lines: a label
   that finds no near spot moves further out along the same search (leaders through a thin triangle read as more arrows).
   The label-tidy layers are kept off these labels: they nudge a label by their own rules and remember the nudge in the next
   state, which fights vPlace. data-nt on the svg (v330) hides its lines from them and PIN257 (v257) pins every label; the label
   boxes here are the real text boxes (16 px high for a 12 px letter) and 8 px apart, so v53 finds no two labels touching.
   Budget in every state: 5 arrows, 7 labels, 1 dashed shape (tools/blindread.py). */
let VAG=0;
const VA_A="color-mix(in srgb,var(--tx) 62%,var(--mu))",VA_B="var(--orange)",VA_R="var(--blue)";   /* A grey, B orange, the sum blue */
/* an exact vector arrow p -> q (the arrow standard's "exact" class: true length, stroke and head scale down together when it is
   shorter than 39 px, never up). ghost = the secondary look: dashed 3.5 3 at 1.2 px with an outline head, as K3.arrow2({behind:1}). */
function vArw(p,q,c,ghost){const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);if(L<2)return "";
 const K=(typeof K3=="object"&&K3&&K3.ARW)||{W:2,H:11,HW:8,TAIL:2.5},z=Math.min(1,Math.max(.2,L/((K.TAIL+1)*K.H+.5))),w=K.W*z,h=K.H*z,g=K.HW*z/2,ux=dx/L,uy=dy/L,bx=q[0]-ux*h,by=q[1]-uy*h;
 const sh=`M${f1(p[0],2)} ${f1(p[1],2)}L${f1(bx,2)} ${f1(by,2)}`,hd=`M${f1(q[0],2)} ${f1(q[1],2)}L${f1(bx-uy*g,2)} ${f1(by+ux*g,2)}L${f1(bx+uy*g,2)} ${f1(by-ux*g,2)}Z`;
 return ghost?`<path data-arw="x" data-hid="1" d="${sh}" stroke-dasharray="3.5 3" style="fill:none;stroke:${c};stroke-width:${f1(Math.min(1.2,w),2)}"/><path data-arw="x" data-hid="1" d="${hd}" stroke-linejoin="round" style="fill:none;stroke:${c};stroke-width:1"/>`
  :`<path data-arw="x" d="${sh}" stroke-linecap="round" style="fill:none;stroke:${c};stroke-width:${f1(w,2)}"/><path data-arw="x" d="${hd}" style="fill:${c};stroke:none"/>`}
/* centre for a w x h label beside the line p -> q, on side `pref` (±1, the left normal) if it can. Spots are tried nearest
   first: beside the line 6 and 9 px off, then in line just past its head or before its tail, then further out (moved into the frame). The nearest ring
   with a spot 3.5 px clear of every segment in O.seg ([x1,y1,x2,y2,halfWidth]) and box in O.box ([cx,cy,halfW,halfH]), inside the
   frame F, wins; within a ring: clear, on the wanted side, near the middle. A point (p = q) takes the four corners round it.
   The chosen box joins O.box, so later labels keep clear of it. */
function vPlace(O,p,q,w,h,pref,F,ink,nb){ink=ink||h;   /* h = the text box (label to label), ink = the height of the glyphs (label to line): a capital has no descender */const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),pt=L<.5,ux=pt?1:dx/L,uy=pt?0:dy/L,nx=-uy,ny=ux,ext=Math.abs(nx)*w/2+Math.abs(ny)*ink/2,exu=Math.abs(ux)*w/2+Math.abs(uy)*ink/2;
 /* b402 polish: every line is sampled once per call (every 2.5 px, [x, y, halfWidth] flat), and a sample more than 20 px
    from the box is skipped: only gaps under 16 px matter (the score stops at 8), so a gap is reported as at most 16 */
 const smp=segs=>{const a=[];for(const g of segs){const n=Math.max(1,Math.ceil(Math.hypot(g[2]-g[0],g[3]-g[1])/2.5));for(let i=0;i<=n;i++)a.push(g[0]+(g[2]-g[0])*i/n,g[1]+(g[3]-g[1])*i/n,g[4]||0)}return a};
 const gapTo=(S,cx,cy,cap)=>{let m=cap;const hw=w/2,hh=ink/2;for(let i=0;i<S.length;i+=3){const ex=Math.abs(S[i]-cx)-hw,ey=Math.abs(S[i+1]-cy)-hh;if(ex>m+4||ey>m+4)continue;const d=Math.hypot(Math.max(ex,0),Math.max(ey,0))-S[i+2];if(d<m)m=d}return m};
 const SA=smp(O.seg);
 const clr=(cx,cy)=>{let m=gapTo(SA,cx,cy,16);
  for(const b of O.box)m=Math.min(m,Math.hypot(Math.max(Math.abs(b[0]-cx)-w/2-b[2],0),Math.max(Math.abs(b[1]-cy)-h/2-b[3],0))-4.5);return m};   /* 8 px between two labels */
 const TS=[.5,.38,.62,.26,.74,.15,.85];let best=null,any=null;if(!pt&&L<Math.max(30,w)){const e=(w/2+5)/L;TS.push(-e,1+e)}if(!pt)for(let d=4;d<w/2+5;d+=4)TS.push(-d/L,1+d/L);   /* b402 polish: and, for every line, every 4 px up to there, so a label can sit beside a line just past its end (it jumped 40 px clear, or found no spot when the line was boxed in along its length) */   /* a line shorter than its label (b402: its own width, was 30 px, so a 50 px R_x leg on the axis no longer puts R_x on the axis): also beside it just past either end, so the label need not straddle what the line meets */
 /* b402 polish: own = the gap from the box to its own line; a spot beside the line (ring g > 0) counts only while that gap is
    at most g + 4, so a spot "beside" the line's extension, well past its end, no longer passes for one beside the line */
 const SO=pt?[]:smp([[p[0],p[1],q[0],q[1],0]]),own=(cx,cy)=>pt?0:gapTo(SO,cx,cy,1e9);
 /* and no other arrow or leg may be nearer the label than its own line (a label past B read as B's): oth = the gap to the
    nearest line that is not on this one (axes, hw <= .5, do not count) */
 const OTH=pt?[]:O.seg.filter(g=>(g[4]==null||g[4]>.5)&&!(Math.abs((g[0]-p[0])*uy-(g[1]-p[1])*ux)<1.5&&Math.abs((g[2]-p[0])*uy-(g[3]-p[1])*ux)<1.5));
 const ST=smp(OTH),oth=(cx,cy,cap)=>gapTo(ST,cx,cy,cap);
 /* A spot nearer another line still beats one far out: if no ring up to 13 px has a spot nearer its own line, the nearest
    clear spot is taken anyway (best2, marked 2 so the label search tries another order first; colour still ties it). */
 /* and never with another line between the label and its own (the label past B's dashed copy read as the copy's) */
 const X=(a,b,c,d)=>{const r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],den=r[0]*s[1]-r[1]*s[0];if(Math.abs(den)<1e-9)return false;
  const t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/den,u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/den;return t>.02&&t<.98&&u>.02&&u<.98};
 const across=(cx,cy)=>{if(pt)return false;const t=Math.max(0,Math.min(1,((cx-p[0])*dx+(cy-p[1])*dy)/(L*L))),np=[p[0]+dx*t,p[1]+dy*t];return OTH.some(g=>X(np,[cx,cy],[g[0],g[1]],[g[2],g[3]]))};
 /* in line past an end: the box centre goes along the line until the box is gp clear of the end point (it was put gp out
    along the line, which for a slanted line and a wide label left a corner gp out but the near edge 17 px from the head) */
 const tIn=gp=>{let t=0;for(;t<240;t++){if(Math.hypot(Math.max(Math.abs(ux*t)-w/2,0),Math.max(Math.abs(uy*t)-ink/2,0))>=gp)break}return t};
 let G=0,best2=null,best3=null;const tryAt=(cx,cy,pen)=>{cx=Math.max(F[0]+w/2,Math.min(F[2]-w/2,cx));cy=Math.max(F[1]+h/2,Math.min(F[3]-h/2,cy));const c=clr(cx,cy),sc=Math.min(c,G<=0?6:8)-pen;   /* in line past the head, 6 px clear of other marks is enough: the label stays close to its head */
  if(c<3.5){if(!any||c>any[2])any=[cx,cy,c];return}const og=own(cx,cy);
  if((pt||G<=0||og<=G+4)&&!across(cx,cy)){
   /* a box centred behind the tail is kept aside and marked 3, the last choice before "any" (blind readers, 4 of 12: "R = A + B" left of the origin read as away from R) */
   if(nb&&!pt&&(cx-p[0])*dx+(cy-p[1])*dy<0){if(!best3||sc>best3[2])best3=[cx,cy,sc,3]}
   else if(pt||G<=0||og<=oth(cx,cy,og+2)+2){   /* in line past the head reads as the line's own, even where other heads meet it */if(!best||sc>best[2])best=[cx,cy,sc]}else if(!best2)best2=[cx,cy,sc,2]}if(!any||c>any[2])any=[cx,cy,c]};
 for(const g of [6,9,0,13,18,-1,24,31,40,52,66,84]){G=g;   /* 0 = in line past the head, -1 = in line before the tail (a label there reads as belonging to whatever the tail meets) */
  if(pt){if(g<=0)continue;for(const [a,b] of [[1,1],[-1,1],[1,-1],[-1,-1]])tryAt(p[0]+a*(g+w/2),p[1]+b*(g+h/2),a*pref<0?1:0)}
  else if(g<=0){for(const e of [0,1.5,3,4.5,6]){const t=tIn((g?6:8)+e);if(!g)tryAt(q[0]+ux*t,q[1]+uy*t,e/3);else tryAt(p[0]-ux*t,p[1]-uy*t,e/3)}}
  else for(const sd of [pref,-pref])for(const t of TS)tryAt(p[0]+dx*t+nx*sd*(g+ext),p[1]+dy*t+ny*sd*(g+ext),(sd==pref?0:1.5)+Math.min(2.5,Math.abs(t-.5)*5));
  if(best){if(g<0)best[3]=3;break}if(g==13&&(best2||best3)){best=best2||best3;break}}
 best=best||best3;
 best=best||(any&&[any[0],any[1],any[2],1]);if(best)O.box.push([best[0],best[1],w/2,h/2]);return best}
/* Swap order belongs to Tip to tail: in Components its row is dimmed, set to Off and cannot be tapped */
function vaSwap(){try{document.querySelectorAll('.sl[data-vad]').forEach(e=>{const bx=e.closest(".demo"),vw=bx&&bx.querySelector('input[data-k="vw"]'),h=e.querySelector('input[data-k="sw"]');if(!vw||!h)return;
 const off=+vw.value==1;if(off&&+h.value){h.value=0;e.querySelectorAll(".pill").forEach((b,i)=>b.classList.toggle("on",i==0))}
 e.style.opacity="";e.style.pointerEvents=off?"none":"";e.querySelectorAll(".pill").forEach(b=>{b.disabled=off;b.style.opacity=off?".38":""});if(off)e.setAttribute("aria-disabled","true");else e.removeAttribute("aria-disabled");
 /* b402: the dimmed row says why, in the value slot of its label line */
 const lb=e.querySelector(":scope>span"),rb=e.querySelector(":scope>b");if(lb)lb.style.opacity=off?".55":"";if(rb){rb.textContent=off?"Tip to tail only":"";rb.style.cssText=off?"color:var(--mu);font-weight:600;font-size:12px;font-family:inherit":""}})}catch(x){}}
const vaPin=()=>{try{PIN257["ph-vecadd"]=["A","B","R","x","y","grid","line"]}catch(e){}};vaPin();   /* every label of this picture holds one of these */
function vadd(cfg){return {t:cfg.title,hint:cfg.hint,
 /* b402 polish (the owner: "Don't overdo the naming scheme"): only names the lessons up to p1-vec-4 teach. Its cards write plain
    A, B and R, the parts R_x, R_y, and "magnitude"/"size" in words; θ has no subscript there and |A| bars are not used for A. */
 ui:()=>pickc("vw","Show",[[0,"Tip to tail"],[1,"Components"]],cfg.vw||0)+slider("A","Size of A",0,10,.5,cfg.A)+slider("ta","Angle of A",0,355,5,cfg.ta)
  +slider("B","Size of B",0,10,.5,cfg.B)+slider("tb","Angle of B",0,355,5,cfg.tb)+pickc("sw","Swap order",[[0,"Off"],[1,"On"]],cfg.sw||0).replace('<div class="sl"','<div class="sl" data-vad="sw"'),
 ro:()=>rof([["Size of A + B","r"],["Angle of A + B","rt"],["Sizes added","s"],["R<sub>x</sub>, R<sub>y</sub>","rc"]]),
 run(v){const A=[v.A*Math.cos(v.ta*deg),v.A*Math.sin(v.ta*deg)],B=[v.B*Math.cos(v.tb*deg),v.B*Math.sin(v.tb*deg)],Rv=[A[0]+B[0],A[1]+B[1]],rm=Math.hypot(...Rv);
  let rt=Math.atan2(Rv[1],Rv[0])/deg;if(rt<0)rt+=360;
  vaSwap();vaPin();
  const comp=+v.vw==1,swp=!comp&&+v.sw==1,W=300,H=270,cx=150,cy=140;
  /* the scale fits the longest sum these two lengths can make (|A| + |B| = 114 px), so turning an angle never rescales */
  const sc=Math.min(57,114/Math.max(.5,v.A+v.B)),gs=sc>=45?.5:sc>=7.5?1:2,P=p=>[cx+p[0]*sc,cy-p[1]*sc];   /* b403: capped at 57 px/m (was 30), so short vectors (sizes under 2 m) draw up to twice as big and their names stay beside them; 0.5 m squares past 45 px/m. Sums of 3.8 m or more are unchanged */
  /* light square grid (one path), axes through the start */
  let gd="";for(let u=-Math.floor(144/sc/gs)*gs;u*sc<=144;u+=gs){if(!u)continue;const x=cx+u*sc;gd+=`M${f1(x)} 20V266`}
  for(let u=-Math.floor(126/sc/gs)*gs;u*sc<=120;u+=gs){if(!u)continue;const y=cy-u*sc;gd+=`M6 ${f1(y)}H294`}
  const gid="vag"+(++VAG);   /* the grid is drawn through <use>: the label-tidy layers nudge a label off any path it crosses, and would chase the grid lines */
  let s=`<defs><path id="${gid}" d="${gd}"/></defs><use href="#${gid}" style="fill:none;stroke:var(--line);stroke-width:.7"/>`+Ln(6,cy,294,cy,"var(--mu)",1)+Ln(cx,4,cx,266,"var(--mu)",1);
  const O=P([0,0]),a=[A[0]*sc,-A[1]*sc],b=[B[0]*sc,-B[1]*sc],la=Math.hypot(...a),lb=Math.hypot(...b),lr=rm*sc,T1=[O[0]+a[0],O[1]+a[1]],T2=[T1[0]+b[0],T1[1]+b[1]],Tb=[O[0]+b[0],O[1]+b[1]];
  /* lanes: how far the shorter vector's far end stands off the other's line (px); under 10 px the arrows move apart */
  const big=la>=lb?a:b,lg=Math.max(la,lb),cr=a[0]*b[1]-a[1]*b[0],spread=la>.5&&lb>.5?Math.abs(cr)/lg:0,rr=[a[0]+b[0],a[1]+b[1]],lrr=Math.hypot(...rr),
   /* b402: B and the sum share a tip; within 5 degrees their heads print as one, so the lanes are full there and fade out by 10 degrees */
   fBR=lb>.5&&lrr>.5&&b[0]*rr[0]+b[1]*rr[1]>0?Math.asin(Math.min(1,Math.abs(b[0]*rr[1]-b[1]*rr[0])/(lb*lrr)))/deg:99,
   k=lg>2?Math.max(0,Math.min(1,Math.max(1-spread/10,(10-fBR)/5))):0;
  let n=lg>2?[-big[1]/lg,big[0]/lg]:[0,-1];
  /* side: where A's tip already stands off the line of A + B; exactly on it, up (left for a vertical line) */
  const r=[T2[0]-O[0],T2[1]-O[1]],c1=r[0]*a[1]-r[1]*a[0],c2=r[0]*n[1]-r[1]*n[0],
   sg=Math.abs(c1)>1e-6*(1+la*lr)&&Math.abs(c2)>1e-9?Math.sign(c1*c2):(n[1]<-1e-6||(Math.abs(n[1])<=1e-6&&n[0]<0)?1:-1);
  n=[n[0]*sg,n[1]*sg];
  const back=la>.5&&lb>.5?Math.max(0,Math.min(1,-(a[0]*b[0]+a[1]*b[1])/(la*lb)*3)):0,D=10*k;
  const sh=(p,m)=>[p[0]+n[0]*D*m,p[1]+n[1]*D*m];
  const pA=[sh(O,1),sh(T1,1)],pB=[sh(T1,1+back),sh(T2,1+back)],pR=[O,T2],gB=[sh(O,-1),sh(Tb,-1)],gA=[sh(Tb,-1-back),sh(T2,-1-back)];
  const OB={seg:[[6,cy,294,cy,.5],[cx,4,cx,266,.5]],box:[]},F=[6,21,296,251],seg=(p,q,hw)=>OB.seg.push([p[0],p[1],q[0],q[1],hw==null?1:hw]),
   arw=(pq,c,gh)=>{const L=Math.hypot(pq[1][0]-pq[0][0],pq[1][1]-pq[0][1]);if(L<2)return "";seg(pq[0],pq[1]);const h=Math.min(11,L*.3),t=1-h/L;seg([pq[0][0]+(pq[1][0]-pq[0][0])*t,pq[0][1]+(pq[1][1]-pq[0][1])*t],pq[1],3.5);return vArw(pq[0],pq[1],c,gh)};
  /* components of the sum: two dashed legs as one path */
  /* b402 polish: the legs go x first (O, along x, then up to the tip) or y first (O, along y, then across); the label search
     below tries both and keeps the one whose labels sit nearest their own lines (x first unless y first is clearly better) */
  const legs=comp&&Math.abs(Rv[0])*sc>=6&&Math.abs(Rv[1])*sc>=6;let C=[T2[0],O[1]],yf=0;
  const legPath=()=>legs?`<path d="M${f1(O[0])} ${f1(O[1])}L${f1(C[0])} ${f1(C[1])}L${f1(T2[0])} ${f1(T2[1])}" stroke-dasharray="5 4" style="fill:none;stroke:${VA_R};stroke-width:1.6"/>`:"";
  s+="\u0001";   /* the legs are drawn here, under the arrows, once the label search has picked their order */
  /* fixed text first, so the arrow labels keep clear of it */
  const note=comp?"":k>=.5?(spread<.5?"On one line: side by side":"Nearly in line: side by side"):swp?"Dashed: B first, then A":"Tail of B on the tip of A";   /* Components has no caption: its 7 labels are the axes, A, B, R and the two legs */
  s+=T(cx+6,13,"y",{a:"start",fs:11,c:"var(--mu)",w:700})+T(292,cy-6,"x",{a:"end",fs:11,c:"var(--mu)",w:700});OB.box.push([288,cy-9,5,8]);   /* metres: the grid note and every value say so */
  s+="\u0002";   /* the caption goes here once the labels are placed: if the sum is named plain R (the last resort below), the caption says R = A + B */
  if(!comp){s+=T(8,262,"grid: "+gs+" m squares",{a:"start",fs:9.5,c:"var(--mu)",cls:"h52"});OB.box.push([50,258,44,8])}
  let ar="";
  if(swp&&k<.5)ar+=arw(gB,VA_B,1)+arw(gA,VA_A,1);   /* on one line the other route is the same picture: not drawn */
  if(lr>=2)ar+=arw(pR,VA_R);
  ar+=arw(pA,VA_A)+arw(pB,VA_B);
  s+=ar+`<circle cx="${f1(O[0])}" cy="${f1(O[1])}" r="${lr<2?3:2.2}" style="fill:${lr<2?VA_R:"var(--mu)"};stroke:none"/>`;
  /* labels: one per arrow, on the outside of the triangle */
  const ctr=[(pA[0][0]+pA[1][0]+pB[1][0]+pR[1][0])/4,(pA[0][1]+pA[1][1]+pB[1][1]+pR[1][1])/4];
  const lab=(pq,txt,w,c,o,flip)=>{const L=Math.hypot(pq[1][0]-pq[0][0],pq[1][1]-pq[0][1]);if(L<2&&!o.pt)return "";
   const mx=(pq[0][0]+pq[1][0])/2,my=(pq[0][1]+pq[1][1])/2,nx=L>.5?-(pq[1][1]-pq[0][1])/L:0,ny=L>.5?(pq[1][0]-pq[0][0])/L:-1,dt=nx*(mx-ctr[0])+ny*(my-ctr[1]);
   const q=vPlace(OB,pq[0],pq[1],w,o.h||16,(Math.abs(dt)<.5?(ny<0||(!ny&&nx<0)?1:-1):Math.sign(dt))*(flip?-1:1),F,o.ink||11,o.nb);
   if(!q)return "";
   {const a=pq[0],b=pq[1],ik=o.ink||11,n=Math.max(1,Math.ceil(L/2.5));let m=1e9;   /* b402 polish: the gap from the label's box to its own line (was centre distance - w/4, which no wide label beside a steep line could meet) */
    for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;m=Math.min(m,Math.hypot(Math.max(Math.abs(x-q[0])-w/2,0),Math.max(Math.abs(y-q[1])-ik/2,0)))}far=Math.max(far,o.pt?0:m+(q[3]==2?6:q[3]==3?30:0),q[3]==1?99:0)}   /* q[3]: 1 = no valid spot was found, 2 = nearer another line, 3 = before the tail (blind readers: "R = A + B" left of the origin read as away from R) */
   return T(q[0],q[1]+(o.fs||12)*.35,txt,Object.assign({fs:12,w:700,c},o))};
  const sub=x=>`R<tspan dy="3" style="font-size:8px">${x}</tspan><tspan dy="-3"> = </tspan>`,VO={fs:10.5,mono:1,h:15,ink:13};   /* a real subscript (dy, not baseline-shift: same in every engine), as the supports lab */
  /* the labels are placed one after another, and the first ones take the best spots. Three orders are tried and the one whose
     worst label ends nearest its own line is drawn. */
  /* b402 polish: plain A, B and R, as the lesson cards write them (the over-arrows of b402 were not taught; the owner: "Don't
     overdo the naming scheme"). R_x and R_y keep their real subscripts (taught in p1-vec-4). */
  let far=0,short=0;const nB=OB.box.length;
  const subn=x=>`R<tspan dy="3" style="font-size:8px">${x}</tspan>`;
  const lA=()=>lab(pA,"A",11,VA_A,{}),lB=()=>lab(pB,"B",11,VA_B,{}),
   lS=()=>lr>=2?(short>2?lab(pR,"R",10,VA_R,{nb:1},1):short>1?lab(pR,"A + B",38,VA_R,{nb:1},1):lab(pR,"R = A + B",54,VA_R,{nb:1},1)):lab([O,O],"R = 0",32,VA_R,{pt:1}),
   lL=()=>{if(!(comp&&lr>=2))return "";const tX=fx(Rv[0])+" m",tY=fx(Rv[1])+" m",wX=short?16:(4.8+tX.length)*6.3,wY=short?16:(4.8+tY.length)*6.3,
     nX=short?subn("x"):sub("x")+tX,nY=short?subn("y"):sub("y")+tY;
    if(legs)return yf?lab([O,C],nY,wY,VA_R,VO)+lab([C,T2],nX,wX,VA_R,VO):lab([O,C],nX,wX,VA_R,VO)+lab([C,T2],nY,wY,VA_R,VO);
    if(Math.abs(Rv[0])>=Math.abs(Rv[1]))return lab(pR,nX,wX,VA_R,VO);   /* the sum lies along an axis: its one component is its length */
    return lab(pR,nY,wY,VA_R,VO)};
  let tx="",bf=1e9;
  /* b402: every order of the four is tried (the three fixed orders left the sum's name 40 px off it when A, B and R nearly line up),
     stopping at the first whose every label box is within 10 px of its own line. b402 polish: when no order manages that with the
     values on the legs (a crowded state, e.g. A 8 at 155°, B 7.5 at 235°), the legs carry their names only, R_x and R_y: the
     numbers are in the readout below, and a name beside its leg beats a value 50 px away from it. Last resort, when "R = A + B"
     itself finds no spot beside R that is nearer R than any other line (R squeezed between B and a leg), the sum is named R. */
  const ODS=[[lA,lL,lB,lS],[lA,lS,lL,lB],[lS,lL,lA,lB]];{const P4=[lA,lL,lB,lS],pm=(a,p)=>{if(!a.length){if(!ODS.some(o=>o.every((f,i)=>f==p[i])))ODS.push(p);return}a.forEach((f,i)=>pm(a.filter((_,j)=>j!=i),p.concat([f])))};pm(P4,[])}
  const nS=OB.seg.length;let lp="",lv=0;
  for(short=0;short<4;short++){if(short==1&&!(comp&&lr>=2))continue;if(short>=2&&lr<2)break;   for(yf=0;yf<(legs?2:1);yf++){C=yf?[O[0],T2[1]]:[T2[0],O[1]];OB.seg.length=nS;if(legs){seg(O,C);seg(C,T2)}let b1=1e9,t1="";
    for(const od of (short||yf)?ODS.slice(0,8):ODS){OB.box.length=nB;   /* the later tries take the first 8 orders only (time: a slider drag redraws every frame) */far=0;const r=od.map(f=>f()).join("");if(far<b1-1){b1=far;t1=r}if(b1<=10)break}
    const sc1=b1+8*short+(yf?1:0);   /* a shorter name costs 8 px a step, flipped legs 1: a value or "R = A + B" a little further out still wins */
    if(sc1<bf-1){bf=sc1;tx=t1;lp=legPath();lv=short}if(bf<=10)break}
   if(bf<=6+8*(short+1))break}   /* the next step cannot do better (no label sits nearer than 6 px) */
  const cap=(note?T(4,13,note,{a:"start",fs:10,c:"var(--mu)",w:700}):"")+(lv==3?T(292,13,"R = A + B",{a:"end",fs:10,c:"var(--mu)",w:700}):"");   /* top right: clear of the y label and the left caption */
  s=s.replace("\u0001",lp).replace("\u0002",cap)+tx;
  return {svg:`<svg viewBox="0 0 ${W} ${H}" data-nt="1">${s}</svg>`,lab:{A:fx(v.A)+" m",ta:v.ta+"°",B:fx(v.B)+" m",tb:v.tb+"°"},
   out:{r:fx(rm,2)+" m",rt:rm>.05?fx(rt)+"°":"—",s:fx(v.A+v.B,1)+" m",rc:"("+fx(Rv[0],2)+", "+fx(Rv[1],2)+") m"}}}}}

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
  hint:"Turn B until it points the same way as A: only then is the size of A + B the two sizes added. Pointing opposite, it is their difference. Switch to Components: the x parts and the y parts add separately."})
});
})();
