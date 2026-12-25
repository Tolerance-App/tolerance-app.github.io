/* ===== Physics demos: friction, inclines, pulleys, springs and drag (unit "app", 2026-12-04) =====
   ph-friction  A box on a level floor, pushed sideways with force F. Static friction matches the push (only as much
                as needed) up to μₛN; past that the box slides and kinetic friction is μₖN, smaller. Graph: friction
                against push, with the current point.
   ph-incline   A block on a ramp at angle θ. Weight split along the slope (mg sinθ) and into it (mg cosθ); N = mg cosθ.
                With friction (μₖ = ⅔ μₛ): it stays put while mg sinθ ≤ μₛN (θ up to tan⁻¹μₛ), then slides with a = g(sinθ − μₖcosθ).
   ph-atwood    Two masses on a light string over a light, frictionless pulley (Atwood machine), or a cart on a
                frictionless table pulled by a hanging mass. a = (driving weight)/(total mass); T from one mass's FBD.
   ph-drag      Spring: a mass hangs from a spring of stiffness k; it stretches x = mg/k (Hooke's law, F = kx).
                Drag: a skydiver falls with air drag F = cv² (c from body position). Speed climbs toward the terminal
                speed √(mg/c), where drag equals weight and the net force is zero. */
(function(){
const {T,Ln,Ar,f1,step,num,frame,ctl}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const g=9.8,deg=Math.PI/180;
/* a slider that does nothing in the current mode is hidden (the style rides in the picture, so it goes when the mode changes) */
const HS=ks=>"<style>"+ks.map(k=>`.sl:has(>input[data-k="${k}"])`).join(",")+"{display:none!important}</style>";   /* !important: the lab panel (lab/panel.js) gives slider rows a display of its own */
function force(x,y,L,ang,c,lab,o){if(L<3)return "";const ux=Math.cos(ang*deg),uy=-Math.sin(ang*deg),ex=x+L*ux,ey=y+L*uy;
 return Ar(x,y,ex,ey,c,2.6)+(lab?T(ex+ux*11+(o&&o.dx||0),ey+uy*11+4+(o&&o.dy||0),lab,{a:Math.abs(ux)<.3?"middle":ux>0?"start":"end",fs:11,w:700,c}):"")}

/* ---------- ph-friction ---------- */
function friction(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("F","Push F",0,60,1,cfg.F)+slider("m","Mass m",2,10,.5,cfg.m)+slider("us","Static coefficient μₛ",.2,.9,.05,cfg.us)+slider("uk","Kinetic coefficient μₖ",.1,.8,.05,cfg.uk),
 ro:()=>rof([["Friction","f"],["Most static friction μₛN","fm"],["The box","st"],["Acceleration","a"]]),
 run(v){const uk=Math.min(v.uk,v.us),N=v.m*g,fm=v.us*N,slide=v.F>fm,f=slide?uk*N:v.F,a=slide?(v.F-f)/v.m:0;
  let s=T(4,12,"Level floor · g = 9.8 m/s²",{a:"start",fs:10,c:"var(--mu)",w:700});
  const sm=Math.cbrt(v.m/5),FY=70,bw=50*sm,bh=30*sm,cx=150;s+=Ln(20,FY,280,FY,"var(--mu)",2);for(let x=24;x<280;x+=10)s+=Ln(x,FY,x-6,FY+6,"var(--mu)",1);
  s+=`<rect x="${cx-bw/2}" y="${FY-bh}" width="${bw}" height="${bh}" rx="3" style="fill:var(--blue);stroke:none"/>`;
  const k=1.4;s+=force(cx-bw/2-2-v.F*k,FY-bh/2,v.F*k,0,"var(--orange)","").replace("","")+(v.F>0?T(cx-bw/2-6-v.F*k,FY-bh/2+4,"F",{a:"end",fs:11,w:700,c:"var(--orange)"}):"");
  if(f>0)s+=force(cx+bw/2,FY-2,f*k,0,"var(--bad)","").replace(/^/,"")+"";
  /* friction acts on the box backward, drawn along the bottom face pointing left */
  s=s.replace(/$/,"");if(f>0){s+=Ar(cx+10,FY+12,cx+10-f*k,FY+12,"var(--bad)",2.6)+T(cx+14,FY+16,"f",{a:"start",fs:11,w:700,c:"var(--bad)"})}
  s+=T(cx,FY-bh-8,slide?"sliding":"not moving",{fs:10.5,w:700,c:slide?"var(--orange)":"var(--mu)"});
  /* graph: friction vs push */
  const Fmax=70,fy=Math.max(fm,10)*1.15,Fr=frame({x:"push F (N)",y:"friction f (N)",xr:[0,Fmax],yr:[0,fy],h:130,Tp:20}),X=Fr.X,Y=Fr.Y;
  const P=`M${f1(X(0))} ${f1(Y(0))}L${f1(X(fm))} ${f1(Y(fm))}L${f1(X(fm))} ${f1(Y(uk*N))}L${f1(X(Fmax))} ${f1(Y(uk*N))}`;
  let gb=`<path d="${P}" style="stroke:var(--blue);stroke-width:2.2;fill:none"/>`+Ln(X(fm),Y(fm),X(Fmax),Y(fm),"var(--mu)",1,"3 3")+T(X(Fmax)-2,Y(fm)-5,"μₛN = "+fx(fm,0)+" N",{a:"end",fs:10,c:"var(--mu)"})+T(X(Fmax)-2,Y(uk*N)+14,"μₖN = "+fx(uk*N,0)+" N",{a:"end",fs:10,c:"var(--blue)"});
  gb+=`<circle cx="${f1(X(v.F))}" cy="${f1(Y(f))}" r="4.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`;
  s+=`<g transform="translate(0,104)">${Fr.g}${gb}${Fr.ax}</g>`;
  return {svg:`<svg viewBox="0 0 300 236">${s}</svg>`,lab:{F:fx(v.F,0)+" N",m:fx(v.m)+" kg",us:fx(v.us,2),uk:fx(uk,2)+(v.uk>v.us?" (≤ μₛ)":"")},
   out:{f:fx(f)+" N",fm:fx(fm)+" N",st:slide?"slides":"stays put",a:fx(a,2)+" m/s²"}}}}}

/* ---------- ph-incline ---------- */
function incline(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("th","Ramp angle θ",0,60,1,cfg.th)+slider("m","Mass m",1,10,.5,cfg.m)+slider("mu","Friction μₛ (0 = none)",0,1,.05,cfg.mu||0),
 ro:()=>rof([["Along the slope, mg sinθ","al"],["Normal force N = mg cosθ","n"],["Friction","f"],["Acceleration down the slope","a"]]),
 run(v){const th=v.th*deg,m=v.m,W=m*g,al=W*Math.sin(th),N=W*Math.cos(th),us=+v.mu||0,uk=us*2/3,fr=us>0;
  let f=0,a=al/m,st="slides";if(fr){if(al<=us*N+1e-9){f=al;a=0;st="stays put"}else{f=uk*N;a=(al-f)/m}}else if(al<1e-9){a=0;st="stays put"}
  /* ramp from (30,190) rising to the right */
  const x0=34,y0=150,L=Math.min(230,(y0-22)/Math.max(Math.sin(th),.01)),x1=x0+L*Math.cos(th),y1=y0-L*Math.sin(th);
  let s=`<path d="M${x0} ${y0}L${f1(x1)} ${f1(y1)}L${f1(x1)} ${y0}Z" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`;
  s+=T(4,12,fr?"μₛ = "+fx(us,2)+", μₖ = "+fx(uk,2):"frictionless ramp",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,"θ = "+v.th+"°",{a:"end",fs:10,c:"var(--mu)",w:700});
  /* block centred 55% up the ramp, drawn in the ramp frame */
  const d=L*.55,ux=Math.cos(th),uy=-Math.sin(th),nx=-Math.sin(th),ny=-Math.cos(th),bw=40,bh=26;
  const bx=x0+d*ux,by=y0+d*uy,cx=bx+nx*bh/2,cy=by+ny*bh/2;
  const P=(a,b)=>`${f1(bx+a*ux+b*nx)} ${f1(by+a*uy+b*ny)}`;
  s+=`<path d="M${P(-bw/2,0)}L${P(bw/2,0)}L${P(bw/2,bh)}L${P(-bw/2,bh)}Z" style="fill:var(--blue);stroke:none"/>`;
  const k=70/Math.max(W,1),deg0=-v.th;/* direction up the slope: angle θ */
  s+=force(cx,cy,W*k,270,"var(--orange)","mg",{dy:2});   /* b400: the same scheme as the 3D picture: weight and its part along the slope orange, N and f in the text colour (no red/green) */
  s+=force(cx,cy,N*k,90+v.th,"var(--tx)","N");
  /* weight components, dashed */
  if(al*k>=14){/* night read: two dash periods at least (was 4 px, a stub with a full label) */const ex=cx-al*k*ux,ey=cy-al*k*uy;s+=Ln(cx,cy,ex,ey,"var(--orange)",1.6,"4 3")+T(ex-ux*6+nx*-10,ey-uy*6+ny*-10+4,"mg sinθ",{a:"end",fs:10,c:"var(--orange)"})}
  if(f>0){const sx=bx+bw/2*ux*.2,sy=by+bw/2*uy*.2;s+=Ar(sx,sy,sx+f*k*ux,sy+f*k*uy,"var(--tx)",2.6)+T(sx+f*k*ux+ux*8,sy+f*k*uy+uy*8+12,"f",{a:"start",fs:11,w:700,c:"var(--tx)"})}
  s+=`<path d="M${x0+30} ${y0}A30 30 0 0 0 ${f1(x0+30*ux)} ${f1(y0+30*uy)}" style="stroke:var(--mu);fill:none;stroke-width:1.3"/>`+T(x0+40,y0-5,"θ",{a:"start",fs:11,c:"var(--mu)",w:700});
  s+=T(296,y0-6,st,{a:"end",fs:11,w:700,c:st=="slides"?"var(--orange)":"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 228">${s}</svg>`,lab:{th:v.th+"°",m:fx(m)+" kg",mu:fx(us,2)},out:{al:fx(al)+" N",n:fx(N)+" N",f:fr?fx(f)+" N":"none",a:fx(a,2)+" m/s²"}}}}}

/* ---------- ph-atwood ---------- */
function atwood(cfg){const TT=3;
 const acc=v=>+v.su?{a:v.m2*g/(v.m1+v.m2),T:v.m1*v.m2*g/(v.m1+v.m2)}:{a:(v.m2-v.m1)*g/(v.m1+v.m2),T:2*v.m1*v.m2*g/(v.m1+v.m2)};
 return {t:cfg.title,hint:cfg.hint,
  ui:()=>pickc("su","Setup",[[0,"Two hanging"],[1,"Cart on a table"]],cfg.su||0)+slider("m1",cfg.su?"Mass m₁ (left or cart)":"Mass m₁",.5,10,.5,cfg.m1)+slider("m2","Mass m₂ (hanging, right)",.5,10,.5,cfg.m2)+slider("t","Time t",0,TT,.02,0)+ctl(),
  ro:()=>rof([["Acceleration","a"],["Tension T","T"],["Weight of m₂","w2"]]),
  run(v){const {a,T:Tn}=acc(v),tab=+v.su,t=v.t;let x=a*t*t/2;const lim=tab?2:.9;x=Math.max(-lim,Math.min(lim,x));const sc=52;
   let s=T(4,12,"light string, frictionless pulley · g = 9.8",{a:"start",fs:10,c:"var(--mu)",w:700});
   const blk=(cx,cy,m,c)=>{const w=18+m*2.6,h=14+m*1.6;return `<rect x="${f1(cx-w/2)}" y="${f1(cy)}" width="${f1(w)}" height="${f1(h)}" rx="3" style="fill:${c};stroke:none"/>`+T(cx,cy+h/2+4,fx(m,1).replace(".0","")+" kg",{fs:9.5,w:700,c:"#fff"})};
   if(!tab){const px=150,py=40,r=22;s+=`<circle cx="${px}" cy="${py}" r="${r}" style="fill:var(--s2);stroke:var(--mu);stroke-width:2"/>`+Ln(px,18,px,py,"var(--mu)",2)+Ln(110,18,190,18,"var(--mu)",3);
    const y1=110-x*sc,y2=110+x*sc;/* a > 0: the heavier m₂ goes down, m₁ up */s+=Ln(px-r,py,px-r,y1,"var(--mu)",1.5)+Ln(px+r,py,px+r,y2,"var(--mu)",1.5)+blk(px-r,y1,v.m1,"var(--blue)")+blk(px+r,y2,v.m2,"var(--orange)");
    if(Math.abs(a)>.01){const dir=a>0?1:-1;s+=Ar(88,120,88,120-dir*22,"var(--ok)",2.2)+T(80,128,"a",{a:"end",fs:11,w:700,c:"var(--ok)"})+Ar(212,120,212,120+dir*22,"var(--ok)",2.2)}}
   else{const ty=90,px=246,r=14;s+=`<rect x="20" y="${ty}" width="${px-20}" height="8" style="fill:var(--mu);opacity:.5;stroke:none"/><rect x="${px-24}" y="${ty+8}" width="10" height="90" style="fill:var(--mu);opacity:.3;stroke:none"/>`;
    s+=`<circle cx="${px}" cy="${ty+r-2}" r="${r}" style="fill:var(--s2);stroke:var(--mu);stroke-width:2"/>`;
    const cxp=110+x*sc;const w=18+v.m1*2.6,h=14+v.m1*1.6;s+=blk(cxp,ty-h,v.m1,"var(--blue)")+Ln(cxp+w/2,ty-2-0,px,ty-2,"var(--mu)",1.5);
    const y2=ty+30+x*sc;s+=Ln(px+r,ty+r-2,px+r,y2,"var(--mu)",1.5)+blk(px+r,y2,v.m2,"var(--orange)");
    if(a>.01)s+=Ar(cxp-20,ty-h-10,cxp+8,ty-h-10,"var(--ok)",2.2)+T(cxp+12,ty-h-6,"a",{a:"start",fs:11,w:700,c:"var(--ok)"})}
   return {svg:`<svg viewBox="0 0 300 206">${s}</svg>`,lab:{m1:fx(v.m1)+" kg",m2:fx(v.m2)+" kg",t:fx(t,2)+" s"},
    out:{a:fx(Math.abs(a),2)+" m/s²"+(Math.abs(a)<.01?"":tab?"":a>0?" (m₂ down)":" (m₁ down)"),T:fx(Tn)+" N",w2:fx(v.m2*g)+" N"}}}}}

/* ---------- ph-drag ---------- */
const POS=[["Spread out",.25],["Head down",.06]];
function drag(cfg){const TT=20;
 return {t:cfg.title,hint:cfg.hint,
  ui:()=>pickc("md","Show",[[0,"Spring"],[1,"Falling with drag"]],cfg.md||0)+pickc("p","Skydiver position",POS.map((p,i)=>[i,p[0]]),0)
   +slider("m","Mass m",cfg.md?50:.2,cfg.md?100:2,cfg.md?5:.1,cfg.m)+slider("k","Spring constant k",10,100,5,cfg.k)+slider("t","Time t",0,TT,.05,6)+ctl(),
  ro:()=>rof([["Force","f"],["Speed or stretch","x"],["Net force","n"]]),
  run(v){if(!+v.md){/* b312: the one Mass slider serves both views. Its range is set once (50-100 kg when the demo opens on drag,
     0.2-2 kg when it opens on the spring), so the other view rescales it instead of clamping it to one value
     (Spring used to read 2.0 kg at every position): 50-100 kg on the slider is 1.0-2.0 kg on the spring. */
    const m=cfg.md?v.m/50:v.m,F=m*g,x=F/v.k;
    let s=T(4,12,"Hooke's law: F = kx",{a:"start",fs:10,c:"var(--mu)",w:700})+Ln(90,24,210,24,"var(--mu)",3);
    /* b312: drawn at 160 px per metre (was 400): at k = 10 N/m the 1.96 m stretch made the picture 1007 px tall */
    const L0=60,px=150,y0=24,y1=y0+L0+x*160,coils=12;let d=`M${px} ${y0}`;for(let i=1;i<=coils*2;i++){d+=`L${px+(i%2?10:-10)} ${f1(y0+8+(y1-y0-16)*i/(coils*2))}`}d+=`L${px} ${f1(y1)}`;
    s+=`<path d="${d}" style="stroke:var(--mu);stroke-width:1.8;fill:none"/>`;
    const bw=22+m*10;s+=`<rect x="${f1(px-bw/2)}" y="${f1(y1)}" width="${f1(bw)}" height="${f1(16+m*6)}" rx="3" style="fill:var(--blue);stroke:none"/>`;
    s+=Ln(60,y0+L0,240,y0+L0,"var(--mu)",1,"4 4")+T(56,y0+L0+4,"unstretched",{a:"end",fs:9.5,c:"var(--mu)"});
    s+=Ln(232,y0+L0,232,y1,"var(--orange)",2)+T(238,(y0+L0+y1)/2+4,"x = "+fx(x*100,1)+" cm",{a:"start",fs:10.5,mono:1,w:700,c:"var(--orange)"});
    return {svg:`<svg viewBox="0 0 300 ${Math.max(150,f1(y1+50))}">${HS(["p"])}${s}</svg>`,lab:{m:fx(m)+" kg",k:v.k+" N/m",t:"—"},out:{f:fx(F,2)+" N (= mg)",x:fx(x*100,1)+" cm",n:"0 (hanging still)"}}}
   const m=cfg.md?v.m:v.m*50,c=POS[+v.p||0][1],vt=Math.sqrt(m*g/c),V=s=>vt*Math.tanh(g*s/vt),t=v.t,vv=V(t),D=c*vv*vv;
   let s=T(4,12,"drag F = cv², weight mg",{a:"start",fs:10,c:"var(--mu)",w:700});
   const cx=60,cy=86;s+=`<g stroke="none"><circle cx="${cx}" cy="${cy-18}" r="7" style="fill:var(--blue)"/><rect x="${cx-7}" y="${cy-10}" width="14" height="26" rx="5" style="fill:var(--blue)"/></g>`;
   const k=.07;s+=force(cx,cy+4,m*g*k,270,"var(--bad)","mg")+force(cx,cy-4,D*k,90,"var(--ok)","drag");
   const P=[];for(let i=0;i<=60;i++){const s2=TT*i/60;P.push([s2,V(s2)])}
   const Fr=frame({x:"t (s)",y:"v (m/s)",xr:[0,TT],yr:[0,Math.ceil(Math.max(vt,10)*1.15/10)*10],xs:5,h:170,L:136,R:292,Tp:30,note:"terminal "+fx(vt,0)+" m/s"}),X=Fr.X,Y=Fr.Y,path=Q=>Q.map((p,i)=>(i?"L":"M")+f1(X(p[0]))+" "+f1(Y(p[1]))).join("");
   s+=Fr.g+Ln(X(0),Y(vt),X(TT),Y(vt),"var(--orange)",1.2,"4 4")+`<path d="${path(P)}" style="stroke:var(--mu);stroke-width:1.5;fill:none;opacity:.6" stroke-dasharray="4 4"/><path d="${path(P.filter(p=>p[0]<=t+1e-9).concat([[t,vv]]))}" style="stroke:var(--blue);stroke-width:2.4;fill:none"/><circle cx="${f1(X(t))}" cy="${f1(Y(vv))}" r="4" style="fill:var(--blue);stroke:var(--s1);stroke-width:1.5"/>`+Fr.ax;
   return {svg:`<svg viewBox="0 0 300 176">${HS(["k"])}${s}</svg>`,lab:{m:fx(m,0)+" kg",k:"—",t:fx(t,1)+" s"},out:{f:"drag "+fx(D,0)+" N",x:fx(vv)+" m/s",n:fx(m*g-D,0)+" N down"}}}}}

Object.assign(DEMOS,{
 "ph-friction":friction({title:"Static and kinetic friction",F:20,m:5,us:.6,uk:.4,
  hint:"Push gently: the box doesn't move, and friction is exactly as big as your push, not μₛN. Push past μₛN and the box breaks free; friction drops to μₖN, which is why it's easier to keep something sliding than to start it."}),
 "ph-incline":incline({title:"A block on a ramp",mu:0,th:25,m:5,
  hint:"Tilt the ramp: the part of the weight along the slope (mg sinθ) grows and the normal force (mg cosθ) shrinks, so N is less than mg on any slope. Slide friction up to μₛ = 0.60 (then μₖ = 0.40): the block holds until about 31°, where tanθ = μₛ."}),
 "ph-atwood":atwood({title:"Masses on a pulley",su:0,m1:3,m2:5,
  hint:"Equal masses: no acceleration. Make one heavier: both move with the same acceleration, and the tension sits between the two weights. The hanging block's tension is less than its weight while it accelerates down."}),
 "ph-drag":drag({title:"Springs and drag",md:1,m:80,k:50,
  hint:"Drag: play it. Drag grows with speed until it matches the weight; then the net force is zero and the speed stops rising: terminal speed. Head down makes c smaller and terminal speed bigger. Spring: double the mass, double the stretch."})
});
})();
