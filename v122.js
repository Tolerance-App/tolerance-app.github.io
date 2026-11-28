/* ===== v122 (2026-11-28): fluids get real pictures: a tank under pressure, flow through a contraction, a venturi with pressure columns =====
   Seth (b120 flags): mech-fluids-2 "Definitely needs a visual asap. Should be easy but make it high quality. This is a
   show off piece"; mech-fluids-3 "Visuals visuals visuals. All of fluids. Super important."; mech-fluids-1 "Visual";
   aero-aerodynamics-1 "this lab already has a flag saying it needs a visual in the fluids" (same venturi demo).
   Pictures above the existing plots (PIC121, v121). Plots, sliders, readouts and ideas unchanged.
   1. mech-fluids-1 hydrostatics: a tank of the chosen fluid (oil amber, water blue, brine teal, mercury silver, by
      density), darker with depth, a slow surface ripple and rising bubbles. A small cube at depth h is squeezed from
      all four sides by arrows that grow with depth, and the right wall carries the triangular ρgh load.
   2. mech-fluids-2 continuity: a pipe drawn to the chosen diameters with tracer particles. Particles are released at
      equal time steps, so they crowd where the flow is slow and stretch apart where it is fast; their speed in each
      section is V1·(D1/D)². The fluid colour runs blue (inlet speed) to orange (fastest).
   3. venturi (mech-fluids-3 Bernoulli and aero-aerodynamics-1): the same flow picture through a venturi tube
      (throat area A1/A2 smaller), plus two water columns at the wall taps. The throat column stands lower by
      Δh = Δp/(ρw·g); the gap is drawn on a squeezed scale and labelled with the real value in mm of water.
   Motion: CSS keyframes, phase kept across slider drags (v119 clock delay), stopped by prefers-reduced-motion (m119). */
try{FB.ver="b122"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Fluids now show the real thing: a tank squeezing a cube harder with depth, particles speeding through a pipe contraction, and a venturi with pressure columns."]})}catch(e){}

/* keyframes with a visible name, so many dots can share one rule with their own delays */
function K122(frames){const nm="k122_"+(++N119);return {nm,css:`@keyframes ${nm}{${frames}}`}}
const ph122=d=>-((performance.now()/1000)%d);
/* fluid colour by density */
function fc122(rho){return rho>=2500?"#b8c2cc":rho>=1080?"#2bb3a3":rho>=950?"var(--blue)":"#d89a2b"}
function fn122(rho){return rho>=2500?"mercury-like":rho>=1080?"brine-like":rho>=950?"water":"oil"}

/* ---------- 1. tank ---------- */
PIC121["x:mech-fluids-1"]=function(v){const rho=+v.rho,h=+v.h,c=fc122(rho),x0=58,x1=214,y0=30,y1=152,Y=d=>y0+d/50*(y1-y0),yh=Y(h);
 const G=G119([[0,c,.2],[1,c,.62]],0,0,0,1),clip="t122_"+(++N119);
 const Kw=K122("from{transform:translateX(0)}to{transform:translateX(-40px)}"),Kb=K122("0%{transform:translateY(0);opacity:0}10%{opacity:.7}85%{opacity:.5}100%{transform:translateY(-118px);opacity:0}");
 let g=`<defs>${G.def}<clipPath id="${clip}"><rect x="${x0}" y="${y0-8}" width="${x1-x0}" height="${y1-y0+8}"/></clipPath></defs>`;
 /* water with a slow ripple on top */
 let wave=`M${x0-40} ${y0}`;for(let x=x0-40;x<=x1+40;x+=4)wave+=`L${x} ${(y0+1.6*Math.sin((x-x0)/40*2*Math.PI)).toFixed(2)}`;wave+=`L${x1+40} ${y1}L${x0-40} ${y1}Z`;
 g+=`<g clip-path="url(#${clip})"><path class="m119" d="${wave}" fill="url(#${G.id})" style="animation:${Kw.nm} 6s linear ${ph122(6).toFixed(2)}s infinite"/>`;
 [[84,0],[178,2.2],[120,4.1]].forEach(([bx,dl])=>{g+=`<circle class="m119" cx="${bx}" cy="${y1-6}" r="2.2" fill="none" stroke="color-mix(in srgb,var(--tx) 55%,transparent)" stroke-width=".9" style="opacity:0;animation:${Kb.nm} 6.5s ease-in ${(ph122(6.5)-dl).toFixed(2)}s infinite"/>`});
 g+=`</g>`;
 g+=`<path d="M${x0} ${y0-10}V${y1}H${x1}V${y0-10}" stroke="var(--fa)" stroke-width="2" fill="none"/>`;
 /* depth ruler */
 for(let d=0;d<=50;d+=10)g+=`<path d="M${x0-6} ${Y(d).toFixed(1)}H${x0}" stroke="var(--fa)" stroke-width="1"/>`+H85.t(x0-9,Y(d)+3.5,d+(d==50?" m":""),"end","var(--mu)",9);
 /* wall load: triangle of arrows onto the right wall */
 const Lm=46;g+=`<path d="M${x1} ${y0}L${x1+Lm} ${y1}H${x1}Z" fill="${c}" opacity=".12"/>`;
 for(let d=10;d<=50;d+=10){const L=Lm*d/50,y=Y(d);g+=H85.a(x1+L+2,y,x1+3,y,"var(--mu)",1.3)}
 g+=H85.t(x1+Lm+4,y1-4,"ρgh","start","var(--mu)",10);
 /* the squeezed cube at depth h */
 const cx=136,s=7,a=5+11*h/50,col="var(--orange)";
 g+=`<path d="M${cx-80} ${yh.toFixed(1)}H${cx-s-a-4}" stroke="var(--mu)" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
 g+=`<rect x="${cx-s}" y="${(yh-s).toFixed(1)}" width="${2*s}" height="${2*s}" rx="2" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.2"/>`;
 g+=H85.a(cx-s-a-2,yh,cx-s-1,yh,col,1.8)+H85.a(cx+s+a+2,yh,cx+s+1,yh,col,1.8)+H85.a(cx,yh-s-a-2,cx,yh-s-1,col,1.8)+H85.a(cx,yh+s+a+2,cx,yh+s+1,col,1.8);
 const pk=rho*9.81*h/1000,ly=Math.max(y0+12,Math.min(y1-6,yh+4));
 g+=H85.t(cx+s+a+8,ly,`${f119(pk,pk<100?1:0)} kPa`,"start","var(--orange)",11);
 g+=H85.t(x0,10,`${fn122(rho)} · ${rho} kg/m³`,"start",c,10)+H85.t(x1+Lm,10,`depth ${f119(h,1)} m`,"end","var(--mu)",10);
 return {g,h:178,css:Kw.css+Kb.css}};

/* ---------- 2 and 3. flow through a pipe of changing size ---------- */
/* prof: [[x, half-height]...] (piecewise linear), cy centre line, base: inlet particle speed px/s.
   Speed ∝ 1/h² (area ∝ D², flow constant). Returns {g,css}. */
function flow122(prof,cy,base){const h1=prof[0][1],sp=hh=>Math.min(700,base*(h1/hh)**2);
 const vmax=Math.max(...prof.map(p=>sp(p[1]))),q=hh=>vmax>base*1.01?(sp(hh)-base)/(vmax-base):0;
 const col=hh=>`color-mix(in srgb,var(--orange) ${Math.round(100*Math.min(1,Math.max(0,q(hh))))}%,var(--blue))`;
 const G=G119(prof.map(([x,hh])=>[(x-prof[0][0])/(prof[prof.length-1][0]-prof[0][0]),col(hh),.42]),prof[0][0],prof[prof.length-1][0],0,0,1);
 const top=prof.map(([x,hh])=>`${x} ${(cy-hh).toFixed(1)}`),bot=prof.slice().reverse().map(([x,hh])=>`${x} ${(cy+hh).toFixed(1)}`);
 let g=`<defs>${G.def}</defs><path d="M${top.join("L")}L${bot.join("L")}Z" fill="url(#${G.id})"/>`;
 g+=`<path d="M${top.join("L")}" stroke="var(--tx)" stroke-width="2" fill="none"/><path d="M${prof.map(([x,hh])=>`${x} ${(cy+hh).toFixed(1)}`).join("L")}" stroke="var(--tx)" stroke-width="2" fill="none"/>`;
 /* time to cross each segment: ∫dx·h²/(h1²·base), exact for a linear taper */
 const tk=[0];for(let i=1;i<prof.length;i++){const [xa,ha]=prof[i-1],[xb,hb]=prof[i],dx=xb-xa,hm2=(ha*ha+ha*hb+hb*hb)/3;
  let dt=dx*hm2/(h1*h1*base);const vs=dx/dt;if(vs>700)dt=dx/700;tk.push(tk[i-1]+dt)}
 const O=K122(`0%,100%{opacity:0}2%,98%{opacity:.9}`),T=tk[tk.length-1],css=[O.css],n=Math.max(4,Math.min(14,Math.round(T/(22/base))));
 [-.68,-.22,.22,.68].forEach((r,j)=>{const fr=prof.map(([x,hh],i)=>`${(tk[i]/T*100).toFixed(2)}%{transform:translate(${x}px,${(cy+r*hh).toFixed(1)}px)}`).join("");
  const K=K122(fr);css.push(K.css);
  for(let k=0;k<n;k++){const d=(ph122(T)-(k/n+j*.13)*T).toFixed(2);g+=`<circle class="m119" r="2.1" fill="var(--tx)" style="transform:translate(${prof[0][0]}px,${cy}px);opacity:0;animation:${K.nm} ${T.toFixed(2)}s linear ${d}s infinite,${O.nm} ${T.toFixed(2)}s linear ${d}s infinite"/>`}});
 return {g,css:css.join(""),sp}}

PIC121["x:mech-fluids-2"]=function(v){const V1=+v.V1,D1=+v.D1,D2=+v.D2,H=D=>4+34*D/200,h1=H(D1),h2=H(D2),cy=58,V2=V1*(D1/D2)**2;
 const prof=[[6,h1],[96,h1],[136,h2],[186,h2],[226,h1],[294,h1]],F=flow122(prof,cy,16+24*(V1-.5)/4.5);
 let g=F.g;
 g+=H85.t(50,cy-Math.max(h1,h2)-8,`V1 = ${f119(V1,V1<10?2:1)} m/s`,"middle","var(--blue)",10.5);
 g+=H85.t(161,cy-Math.max(h1,h2)-8,`V2 = ${f119(V2,V2<10?2:1)} m/s`,"middle",V2>V1*1.05?"var(--orange)":"var(--blue)",10.5);
 g+=H85.t(260,cy-Math.max(h1,h2)-8,`×${f119(V2/V1,V2/V1<10?2:0)}`,"middle","var(--mu)",10);
 g+=H85.t(150,cy+Math.max(h1,h2)+16,"same flow every section: dots crowd where it is slow","middle","var(--mu)",9.5);
 return {g,h:122,css:F.css}};

PIC121.venturi=function(v){const V1=+v.V1,ar=Math.max(1,+v.ar),h1=24,h2=h1/Math.sqrt(ar),cy=80,dp=.5*1.225*V1*V1*(ar*ar-1),dh=dp/(1000*9.81)*1000;
 const prof=[[6,h1],[64,h1],[112,h2],[146,h2],[244,h1],[294,h1]],F=flow122(prof,cy,16+26*(V1-5)/55);
 /* wall taps: water columns, inlet at x=38, throat at x=129 */
 const xa=38,xb=129,lvA=18,room=cy-h1-lvA-6,drop=room*dh/(dh+120),lvB=lvA+drop,tube=(x,lv,base)=>`<rect x="${x-4}" y="8" width="8" height="${(base-8).toFixed(1)}" rx="3" fill="var(--s2)" stroke="var(--fa)" stroke-width="1"/><rect x="${x-3}" y="${lv.toFixed(1)}" width="6" height="${(base-lv).toFixed(1)}" fill="var(--blue)" opacity=".75"/>`;
 let g=tube(xa,lvA,cy-h1+1)+tube(xb,lvB,cy-h2+1)+F.g;
 g+=`<path d="M${xa+6} ${lvA}H${xb+10}M${xb+6} ${lvB.toFixed(1)}H${xb+10}" stroke="var(--mu)" stroke-width="1" stroke-dasharray="2 2" fill="none"/>`;
 if(drop>3)g+=H85.a(xb+10,lvA,xb+10,lvB-.5,"var(--orange)",1.4);
 g+=H85.t(xb+16,(lvA+lvB)/2+4,`Δh = ${dh>=1000?f119(dh/1000,2)+" m":f119(dh,dh<10?1:0)+" mm"} of water`,"start","var(--orange)",10);
 g+=H85.t(xb+16,(lvA+lvB)/2+17,"(gap drawn squeezed)","start","var(--mu)",8.5);
 g+=H85.t(xa,cy+h1+15,`V1 ${f119(V1,0)} m/s`,"middle","var(--blue)",10)+H85.t(xb,cy+h1+15,`V2 ${f119(V1*ar,V1*ar<100?1:0)} m/s`,"middle",ar>1.02?"var(--orange)":"var(--blue)",10);
 g+=H85.t(xa-8,14,"p1","end","var(--mu)",9.5)+H85.t(xb-8,14,"p2","end","var(--mu)",9.5);
 return {g,h:134,css:F.css}};

LD121.push("mech-fluids-1","mech-fluids-2","mech-fluids-3");
inst121();
try{[
 {b:"b122",k:"tank122",t:"Tank and depth",c:"Hydrostatics demo: tank of the chosen fluid, cube squeezed harder with depth, ρgh wall load; slide density through oil, water, mercury.",go:["lab","mech-fluids-1"]},
 {b:"b122",k:"pipe122",t:"Pipe contraction flow",c:"Continuity demo: particles crowd in the wide pipe and stretch out in the throat; shrink D2 to half and they go 4× faster.",go:["lab","mech-fluids-2"]},
 {b:"b122",k:"vent122",t:"Venturi columns",c:"Venturi demo (fluids and aero): particles speed up in the throat and its water column drops; raise the area ratio.",go:["lab","mech-fluids-3"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
