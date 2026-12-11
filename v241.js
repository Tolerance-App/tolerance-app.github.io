/* ===== v241 (2026-12-06): overnight demo upgrades, batch 1: colliding carts, skate track, gear train, bonus tolerance at MMC, climbing stairs =====
   Seth: "Find and beef up some of the worst demos. Keep working towards better and better visuals and graphics. More
   detailed and interesting. Do this for a lot of the demos. Make them high quality." The ranking (every Lab demo
   mounted, gradients/animations/filled shapes counted, weighted by how many lessons use it and how early) is in
   design/demos-overnight/RANKING.md; before/after 2x shots sit beside it. Each demo keeps its idea, sliders, ranges,
   readouts and physics; only the picture is redrawn (PIC121 `full`), re-deriving every number it shows.
   1. ph-carts: rail with sleepers and a metre scale, shaded carts on spinning wheels (wheel angle follows distance
      rolled), bumpers or the spring, velocity arrows with m/s labels, and gradient momentum / KE bars with the
      before bars ghosted and values written on them.
   2. ph-skate: a concrete bowl or ramps with depth, a skater on a board leaning with the slope, a speed trail, and
      KE / PE / heat / total as filled gauge columns with values.
   3. gears: shaded steel gears with spoke cut-outs, shafts on bearing blocks, curved speed arrows and torque labels
      on each gear (same tooth ratio, spin speed and meshing as before).
   4. mmc: a plate with the real hole (size drawn exaggerated), the gauge pin at MMC, and the position zone growing with
      the hole; a gauge column shows where the hole sits between MMC and LMC.
   5. ph-power: a flight of stairs in section with a climber whose legs swing, a power dial, and the energy bar.
   Helpers carry the suffix DX so later builds can reuse them. */
try{FB.ver="b241"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Five Lab demos got a much richer picture: colliding carts on a rail, a skater in a bowl, meshing steel gears, a hole and its tolerance zone, and a climber on stairs."]})}catch(e){}

try{TF48.unshift({b:"b241",k:"demos241",t:"Five demos redrawn",c:"Colliding carts, skate bowl, gear train, hole tolerance (MMC) and climbing stairs have new pictures. Same sliders; check nothing overlaps and the numbers match the readouts.",go:["lab","p1-mom-2"]})}catch(e){}

/* ---------- helpers ---------- */
const hiDX=(c,p)=>`color-mix(in srgb,#fff ${p}%,${c})`,loDX=(c,p)=>`color-mix(in srgb,#000 ${p}%,${c})`,mixDX=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"transparent"})`;
const nDX=(x,d)=>H85.n(x,d==null?1:d);
const STEELDX=[[0,"color-mix(in srgb,var(--tx) 38%,var(--s2))"],[.45,"color-mix(in srgb,var(--tx) 22%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 8%,var(--s2))"]];
/* vertical (default) or horizontal objectBoundingBox gradient from a base colour: light top, base, dark bottom */
const shadeDX=(c,h)=>G119([[0,hiDX(c,32)],[.5,c],[1,loDX(c,34)]],h?0:0,h?1:0,0,h?0:1);
const tDX=(x,y,s,a,c,fs,mono)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="${c?`fill:${c};`:""}${fs?`font-size:${fs}px;`:""}${mono?"font-family:ui-monospace,'JetBrains Mono',monospace;":""}">${s}</text>`;
const rDX=(x,y,w,h,fill,rx,stroke,sw)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" rx="${rx||0}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${sw||1}"`:""}/>`;
const cDX=(x,y,r,fill,stroke,sw)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${Math.max(0,r).toFixed(1)}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${sw||1}"`:""}/>`;
const pDX=(d,fill,stroke,sw,extra)=>`<path d="${d}" fill="${fill||"none"}"${stroke?` stroke="${stroke}" stroke-width="${sw||1}"`:""}${extra||""}/>`;
/* soft elliptical contact shadow */
const shadowDX=(x,y,rx,ry,op)=>`<ellipse cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#000" opacity="${op||.28}"/>`;
const wheelDX=(x,y,r,ang)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang%360).toFixed(1)})">${cDX(0,0,r,"#141922","var(--fa)",.8)}${cDX(0,0,r*.55,"color-mix(in srgb,var(--tx) 30%,var(--s2))")}`+
 [0,60,120].map(a=>`<path d="M${(-r*.9*Math.cos(a*Math.PI/180)).toFixed(2)} ${(-r*.9*Math.sin(a*Math.PI/180)).toFixed(2)}L${(r*.9*Math.cos(a*Math.PI/180)).toFixed(2)} ${(r*.9*Math.sin(a*Math.PI/180)).toFixed(2)}" stroke="var(--fa)" stroke-width=".9"/>`).join("")+cDX(0,0,r*.2,"var(--bg)")+`</g>`;
const coilDX=(x0,x1,y,n,amp)=>{let d=`M${x0.toFixed(1)} ${y}`;const w=(x1-x0)/n;for(let i=0;i<n;i++)d+=`L${(x0+w*(i+.25)).toFixed(1)} ${y-amp}L${(x0+w*(i+.75)).toFixed(1)} ${y+amp}`;return d+`L${x1.toFixed(1)} ${y}`};

/* ---------- 1. ph-carts ---------- */
PIC121["ph-carts"]=function(v){const ty=+v.ty,m1=+v.m1,m2=+v.m2,w1=.16+.06*m1,w2=.16+.06*m2,L=3,E=2;
 let u1=+v.v1,u2=+v.v2,x1=.6,x2=2.0,tc=Infinity,a1,a2;
 if(ty==2){u1=0;u2=0;x1=1.5-w1/2;x2=1.5+w2/2;tc=.3;a1=-Math.sqrt(2*E*m2/(m1*(m1+m2)));a2=Math.sqrt(2*E*m1/(m2*(m1+m2)))}
 else{const gap=x2-x1-(w1+w2)/2,cl=u1-u2;if(cl>1e-9)tc=gap/cl;
  if(ty==0){a1=a2=(m1*u1+m2*u2)/(m1+m2)}else{a1=((m1-m2)*u1+2*m2*u2)/(m1+m2);a2=((m2-m1)*u2+2*m1*u1)/(m1+m2)}
  if(tc===Infinity){a1=u1;a2=u2}}
 const t=+v.t,hit=t>=tc,p1=hit?x1+u1*tc+a1*(t-tc):x1+u1*t,p2=hit?x2+u2*tc+a2*(t-tc):x2+u2*t,n1=hit?a1:u1,n2=hit?a2:u2;
 const X=q=>10+q/L*280,ty0=88,css=[];
 const gc=shadeDX("var(--blue)"),go=shadeDX("var(--orange)"),gr=G119([[0,hiDX("var(--mu)",35)],[1,loDX("var(--mu)",30)]],0,0,0,1),gb=G119([[0,"var(--blue)",.95],[1,"var(--blue)",.45]],0,0,0,1),gk=G119([[0,"var(--orange)",.95],[1,"var(--orange)",.45]],0,0,0,1);
 let g=`<defs>${gc.def}${go.def}${gr.def}${gb.def}${gk.def}</defs>`;
 /* legend */
 g+=cDX(14,11,4,"var(--blue)")+tDX(22,14.5,`cart 1 · ${nDX(m1)} kg`,"start","var(--blue)",10)+cDX(168,11,4,"var(--orange)")+tDX(176,14.5,`cart 2 · ${nDX(m2)} kg`,"start","var(--orange)",10);
 /* ground, sleepers, rail, scale */
 g+=rDX(4,ty0+4,292,12,"color-mix(in srgb,var(--tx) 6%,var(--s2))",3);
 for(let q=0;q<=L*10;q++){const x=X(q/10);g+=rDX(x-1.6,ty0+5,3.2,9,"color-mix(in srgb,var(--tx) 14%,var(--s2))",1)}
 g+=rDX(4,ty0,292,4.5,`url(#${gr.id})`,2)+pDX(`M4 ${ty0+.6}H296`,"none",hiDX("var(--mu)",50),.8);
 for(let q=0;q<=L;q+=.5){const x=X(q),big=Number.isInteger(q);g+=pDX(`M${x.toFixed(1)} ${ty0+17}v${big?5:3}`,"none","var(--mu)",big?1.2:.8);if(big)g+=tDX(x,ty0+32,q+" m","middle","var(--mu)",9,1)}
 const vis=(x,w)=>x+w/2>-.25&&x-w/2<L+.25;
 const cart=(x,w,m,gid,col,lab,u,dir)=>{const xl=X(x-w/2),W=w/L*280,h=14+m*3.2,R=4.6,y=ty0-h-R+1.5,ang=(x*280/L)/R*180/Math.PI;
  let s=shadowDX(xl+W/2,ty0+1.5,W*.62,2.2,.35);
  s+=wheelDX(xl+W*.24,ty0-R+.6,R,ang)+wheelDX(xl+W*.76,ty0-R+.6,R,ang);
  s+=rDX(xl,y,W,h,`url(#${gid})`,3,loDX(col,40),.9)+rDX(xl+1.5,y+1.4,W-3,2.4,"#fff",1.2).replace('fill="#fff"','fill="#fff" opacity=".28"');
  s+=rDX(xl+2,y+h-4.2,W-4,2.6,loDX(col,55),1,null);
  s+=tDX(xl+W/2,y+h*.52+3,nDX(m),"middle","#fff",9.5,1);
  /* bumper pad on the side facing the other cart */
  s+=rDX(dir>0?xl+W-1.4:xl-1.2,y+h-9,2.6,6,"#141922",1);
  return s};
 if(vis(p1,w1))g+=cart(p1,w1,m1,gc.id,"var(--blue)","","",1);
 if(vis(p2,w2))g+=cart(p2,w2,m2,go.id,"var(--orange)","","",-1);
 if(ty==2&&!hit){const xm=X(1.5);g+=pDX(coilDX(xm-8,xm+8,ty0-14,3,4.5),"none","var(--tx)",1.6)}
 if(ty==0&&hit){const xm=(X(p1+w1/2)+X(p2-w2/2))/2;g+=rDX(xm-3,ty0-13.5,6,5,"var(--ok)",1.5)}
 /* velocity arrows */
 const va=(x,w,u,c,y,tag)=>{if(Math.abs(u)<.05||!vis(x,w))return "";const x0=X(x),x1a=x0+u*22,lx=(x0+x1a)/2;return H85.a(x0,y,x1a,y,c,2.4)+tDX(lx,y-5,`${tag} ${nDX(u,1).replace("-","−")} m/s`,"middle",c,9.5,1)};
 g+=va(p1,w1,n1,"var(--blue)",ty0-40,"v₁")+va(p2,w2,n2,"var(--orange)",ty0-58,"v₂");
 /* bars */
 const P0=m1*u1+m2*u2,K0=.5*m1*u1*u1+.5*m2*u2*u2,K1=.5*m1*a1*a1+.5*m2*a2*a2,P1=m1*a1+m2*a2,Pn=hit?P1:P0,Kn=hit?K1:K0;
 const by=192,room=30,sp=room/Math.max(1,Math.abs(P0),Math.abs(P1)),sk=room/Math.max(1,K0,K1);
 g+=pDX(`M14 ${by}H286`,"none","var(--mu)",1)+tDX(80,148,"momentum p (kg·m/s)","middle","var(--blue)",10)+tDX(222,148,"kinetic energy (J)","middle","var(--orange)",10);
 const bar=(x,val,sc,gid,col,ghost,lab)=>{const h=val*sc,y=h>=0?by-h:by,hh=Math.max(.8,Math.abs(h));
  let s=ghost?rDX(x,y,28,hh,mixDX(col,16),2,col,1).replace('stroke-width="1"','stroke-width="1" stroke-dasharray="3 2"'):rDX(x,y,28,hh,`url(#${gid})`,2,loDX(col,25),.8);
  s+=tDX(x+14,h>=0?y-3:y+hh+9.5,nDX(val,2).replace("-","−"),"middle",col,9.5,1);return s};
 g+=bar(36,P0,sp,gb.id,"var(--blue)",1)+bar(70,Pn,sp,gb.id,"var(--blue)",0);
 g+=bar(178,K0,sk,gk.id,"var(--orange)",1)+bar(212,Kn,sk,gk.id,"var(--orange)",0);
 g+=tDX(50,by+44,"before","middle","var(--mu)",9)+tDX(84,by+44,"now","middle","var(--mu)",9)+tDX(192,by+44,"before","middle","var(--mu)",9)+tDX(226,by+44,"now","middle","var(--mu)",9);
 if(ty==1&&hit)g+=tDX(150,by+60,"KE conserved","middle","var(--ok)",9);else if(ty==0&&hit&&K1<K0-1e-6)g+=tDX(150,by+60,"KE → heat, sound","middle","var(--mu)",9);else if(ty==2&&hit)g+=tDX(150,by+60,"spring energy → KE","middle","var(--mu)",9);
 return {full:`<svg viewBox="0 0 300 ${hit?256:240}">`,g,css:css.join("")}};

/* ---------- 2. ph-skate ---------- */
const fx2DX=x=>String(Math.round(x));
PIC121["ph-skate"]=function(v){const m=50,W=10,H=10,mu=.15,DT=.004,g9=9.8,sh=+v.sh,fr=+v.fr,h=+v.h,E0=m*g9*h;
 const Y=(s,x)=>s?H*Math.abs(x)/W:H*(x/W)*(x/W),Yp=(s,x)=>s?(x>0?1:x<0?-1:0)*H/W:2*H*x/(W*W);
 let x=sh?-h*W/H:-W*Math.sqrt(h/H),u=0,Q=0;const n=Math.round(+v.t/DT);
 for(let i=0;i<n;i++){const p=Yp(sh,x),q=Math.sqrt(1+p*p),gs=-g9*p/q,gn=g9/q;
  if(fr){if(Math.abs(u)<.02&&Math.abs(gs)<=mu*gn){u=0;continue}
   const a=gs-(u!==0?Math.sign(u):Math.sign(gs))*mu*gn;const u2=u+a*DT;if(u!==0&&Math.sign(u2)!==Math.sign(u)&&Math.abs(gs)<=mu*gn){u=0}else u=u2;Q+=mu*m*gn*Math.abs(u)*DT}
  else u+=gs*DT;
  x+=u/q*DT;x=Math.max(-W,Math.min(W,x))}
 const y=Y(sh,x);let ke=m*u*u/2,pe=m*g9*y;if(!fr)ke=Math.max(0,E0-pe);
 const sp=Math.sqrt(2*ke/m),PX=q=>100+q*8.6,PY=q=>190-q*14.2;
 const gc=G119([[0,"color-mix(in srgb,var(--tx) 26%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 6%,var(--s2))"]],0,0,0,1);
 let d="";for(let i=0;i<=80;i++){const xx=-W+2*W*i/80;d+=(i?"L":"M")+PX(xx).toFixed(1)+" "+PY(Y(sh,xx)).toFixed(1)}
 let s=`<defs>${gc.def}</defs>`+tDX(4,13,"skater 50 kg"+(fr?" · μ = 0.15":" · no friction"),"start","var(--mu)",10);
 /* concrete bowl: fill under the curve, lip highlight, floor line */
 s+=pDX(`${d}L${PX(W).toFixed(1)} 206L${PX(-W).toFixed(1)} 206Z`,`url(#${gc.id})`)+pDX(d,"none",hiDX("var(--mu)",35),3.2,' stroke-linejoin="round"');
 s+=pDX(`M${PX(-W)-6} 206H${PX(W)+6}`,"none","var(--fa)",1.2);
 for(let i=1;i<7;i++){const yy=PY(0)+i*3.2;s+=pDX(`M${PX(-W)+4} ${yy}H${PX(W)-4}`,"none","color-mix(in srgb,var(--tx) 7%,transparent)",.6)}
 /* start height */
 s+=pDX(`M${PX(-W)} ${PY(h).toFixed(1)}H${PX(W)}`,"none","var(--mu)",1,' stroke-dasharray="3 4"')+tDX(PX(0),PY(h)-5,"h = "+nDX(h)+" m","middle","var(--mu)",9.5,1);
 /* skater */
 const p=Yp(sh,x),ang=Math.max(-55,Math.min(55,Math.atan2(-14.2*p,8.6)*180/Math.PI)),bx=PX(x),by=PY(y);
 if(sp>.35){const dir=u>0?-1:1,L=Math.min(26,sp*3.2);for(let k=0;k<3;k++){const yy=by-8-k*5;s+=pDX(`M${(bx+dir*10).toFixed(1)} ${yy.toFixed(1)}h${(dir*(L-k*5)).toFixed(1)}`,"none","var(--mu)",1.2,` opacity="${(.65-k*.18).toFixed(2)}"`)}}
 s+=shadowDX(bx,by+1.5,11,2,.3);
 s+=`<g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(1.3)"><g transform="rotate(${ang.toFixed(1)})">${rDX(-10,-6.5,20,2.6,"var(--orange)",1.3,loDX("var(--orange)",35),.7)}${cDX(-6,-2.4,2.4,"#141922","var(--fa)",.7)}${cDX(6,-2.4,2.4,"#141922","var(--fa)",.7)}`+
  `<g transform="rotate(${(-ang*.55).toFixed(1)} 0 -7)">${pDX("M-3 -7L-2.4 -15M3 -7L2.4 -15","none",loDX("var(--blue)",45),3,' stroke-linecap="round"')}${pDX("M0 -14L0 -23","none","var(--blue)",5,' stroke-linecap="round"')}${pDX("M0 -21L-6 -16.5M0 -21L6 -17.5","none",hiDX("var(--blue)",20),2,' stroke-linecap="round"')}${cDX(0,-27.5,3.4,"#f1c9a3")}${pDX("M-3.4 -28.6A3.4 3.4 0 0 1 3.4 -28.6Z","var(--orange)")}</g></g></g>`;
 /* gauge columns */
 const bx0=[203,227,251,275],B=e=>e/(m*g9*H)*128,base=192,bars=[[ke,"var(--blue)","KE"],[pe,"var(--ok)","PE"],[Q,"var(--orange)","heat"],[ke+pe+Q,"var(--mu)","total"]];
 const gg=[0,1,2,3].map(i=>G119([[0,hiDX(bars[i][1],28)],[1,loDX(bars[i][1],18)]],0,0,0,1));
 s+=`<defs>${gg.map(q=>q.def).join("")}</defs>`;
 bars.forEach((b,i)=>{const hh=Math.max(0,Math.min(132,B(b[0])));s+=rDX(bx0[i],base-132,18,132,"color-mix(in srgb,var(--tx) 5%,var(--s2))",4,"var(--line)",.8)+(hh>.4?rDX(bx0[i],base-hh,18,hh,`url(#${gg[i].id})`,4):"")+tDX(bx0[i]+9,base+12,b[2],"middle",b[1],9)+tDX(bx0[i]+9,Math.min(base-4,base-hh-3),fx2DX(b[0]),"middle",b[1],8.5,1)});
 s+=pDX(`M${bx0[0]-4} ${base-B(E0)}H${bx0[3]+22}`,"none","var(--mu)",1,' stroke-dasharray="2 3"');
 return {full:`<svg viewBox="0 0 300 212">`,g:s,css:""}};

/* ---------- 3. gears ---------- */
PIC121.gears=function(v){const n1=+v.n1,n2=+v.n2,w=+v.w,m=Math.min(190/(Math.max(n1,n2)+2.5),290/(n1+n2+2.5)),r1=m*n1/2,r2=m*n2/2,cx1=6+r1+m,cx2=cx1+r1+r2,cy=100,T1=60/w,T2=T1*n2/n1,sg=window.sig||nDX;
 const base=198,col=["var(--blue)","var(--orange)"],gr=[0,1].map(i=>R119([[0,mixDX(col[i],34,"var(--s2)")],[.62,mixDX(col[i],20,"var(--s2)")],[1,mixDX(col[i],40,"var(--s2)")]])),gp=G119([[0,hiDX("var(--mu)",25)],[1,loDX("var(--mu)",35)]],0,1,0,0);
 let g=`<defs>${gr[0].def}${gr[1].def}${gp.def}</defs>`;
 /* base plate and bearing pedestals behind the gears */
 g+=rDX(2,base,296,7,`url(#${gp.id})`,2);
 [[cx1,r1],[cx2,r2]].forEach(([cx,r],i)=>{g+=rDX(cx-6,cy,12,base-cy,mixDX("var(--tx)",14,"var(--s2)"),2,"var(--fa)",.8)+rDX(cx-10,base-9,20,9,mixDX("var(--tx)",20,"var(--s2)"),2,"var(--fa)",.8)});
 const gear=(cx,N,r,T,rev,off,i)=>{const c=col[i],ring=r*.74,holes=r>=24?5:0;
  let s=`<g transform="translate(${cx.toFixed(1)} ${cy})"><g class="spin ${rev?"rev":""}" style="animation-duration:${T}s"><g transform="rotate(${off})">`+
   `<path d="${gearPath(N,r,m)}" fill="url(#${gr[i].id})" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`+
   cDX(0,0,ring,"none",mixDX(c,55),1)+cDX(0,0,r*.2+1.5,"none",mixDX(c,55),1);
  for(let k=0;k<holes;k++){const a=k*2*Math.PI/holes;s+=cDX(Math.cos(a)*r*.47,Math.sin(a)*r*.47,r*.13,"var(--bg)",mixDX(c,70),1)}
  s+=cDX(0,0,Math.max(3,r*.2),"color-mix(in srgb,var(--tx) 30%,var(--s2))",c,1.2)+pDX(`M${(r*.2).toFixed(1)} 0H${(r*.88).toFixed(1)}`,"none","#fff",2.4,' opacity=".75"')+cDX(r*.88,0,Math.max(1.4,r*.03),"#fff");
  return s+`</g></g></g>`};
 g+=gear(cx1,n1,r1,T1,0,0,0)+gear(cx2,n2,r2,T2,1,180+180/n2,1);
 /* rotation arrows on the hubs (cw for the driver, ccw for the driven) */
 [[cx1,r1,1,0],[cx2,r2,-1,1]].forEach(([cx,r,d,i])=>{if(r<17)return;const R=r*.3,a0=-2.4,a1=1.0,ex=cx+R*Math.cos(d>0?a1:Math.PI-a1),ey=cy+R*Math.sin(d>0?a1:Math.PI-a1);
  g+=pDX(`M${(cx+R*Math.cos(d>0?a0:Math.PI-a0)).toFixed(1)} ${(cy+R*Math.sin(d>0?a0:Math.PI-a0)).toFixed(1)}A${R.toFixed(1)} ${R.toFixed(1)} 0 1 ${d>0?1:0} ${ex.toFixed(1)} ${ey.toFixed(1)}`,"none","var(--tx)",1.6);
  const ea=d>0?a1:Math.PI-a1,tx=-Math.sin(ea)*d,ty=Math.cos(ea)*d,nx=-ty,ny=tx;
  g+=`<path d="M${(ex+tx*5).toFixed(1)} ${(ey+ty*5).toFixed(1)}L${(ex+nx*3).toFixed(1)} ${(ey+ny*3).toFixed(1)}L${(ex-nx*3).toFixed(1)} ${(ey-ny*3).toFixed(1)}Z" fill="var(--tx)" stroke="none"/>`});
 /* readouts per gear */
 const out=w*n1/n2,tq=10*n2/n1;
 g+=cDX(14,215,4,col[0])+tDX(22,219,`driving · ${n1} teeth`,"start",col[0],10)+tDX(22,233,`${sg(w)} rpm · 10 N·m in`,"start","var(--tx)",9.5,1);
 g+=cDX(166,215,4,col[1])+tDX(174,219,`driven · ${n2} teeth`,"start",col[1],10)+tDX(174,233,`${sg(out)} rpm · ${sg(tq)} N·m`,"start","var(--tx)",9.5,1);
 return {full:`<svg viewBox="0 0 300 242">`,g,css:""}};

/* ---------- 4. mmc ---------- */
PIC121.mmc=function(v){const d=+v.d,bonus=d-10,tol=.1+bonus,cx=90,cy=98,zr=tol*150,hr=14+bonus*45,pr=14,ang=-.7;
 const gp=G119([[0,hiDX("var(--mu)",18)],[1,loDX("var(--mu)",22)]],0,0,0,1),gh=R119([[.55,"#05070a"],[.9,"#10151c"],[1,"#2a323d"]]),gt=G119([[0,"var(--blue)",.3],[.5,"var(--blue)"],[1,"var(--blue)",.6]],0,0,0,1),gps=R119([[0,hiDX("var(--blue)",45)],[1,loDX("var(--blue)",30)]]);
 let g=`<defs>${gp.def}${gh.def}${gt.def}${gps.def}</defs>`;
 /* plate */
 g+=rDX(8,28,164,140,mixDX("var(--tx)",9,"var(--s2)"),6,"var(--fa)",1.2)+rDX(10,30,160,5,"#fff",3).replace('fill="#fff"','fill="#fff" opacity=".1"');
 g+=pDX(`M${cx-72} ${cy}H${cx+72}M${cx} ${cy-66}V${cy+66}`,"none","var(--fa)",1,' stroke-dasharray="6 3 1 3"');
 /* the hole, with its axis at the edge of the zone */
 const hx=cx+Math.cos(ang)*zr*.9,hy=cy+Math.sin(ang)*zr*.9;
 g+=cDX(hx,hy,hr+2.2,"none","color-mix(in srgb,var(--tx) 40%,var(--s2))",2.2)+cDX(hx,hy,hr,`url(#${gh.id})`,"var(--fa)",1);
 g+=cDX(hx,hy,pr,"none",hiDX("var(--blue)",20),1.2).replace("/>",' stroke-dasharray="3 2"/>');
 g+=pDX(`M${hx-6} ${hy}H${hx+6}M${hx} ${hy-6}V${hy+6}`,"none","var(--orange)",1.6);
 /* tolerance zone: base Ø0.10 (dashed) and the zone with the bonus added */
 g+=cDX(cx,cy,tol*150,mixDX("var(--ok)",22),"var(--ok)",2)+cDX(cx,cy,15,"none","var(--blue)",1.4).replace("/>",' stroke-dasharray="4 3"/>');
 g+=tDX(cx,46,"true position","middle","var(--mu)",9.5);
 g+=tDX(cx,186,"hole drawn larger than true scale","middle","var(--mu)",9)+tDX(cx,199,"zone drawn 1500× scale","middle","var(--mu)",9);
 /* gauge column: hole size from MMC (bottom) to LMC (top) */
 const bx=232,by0=44,by1=162,Yd=q=>by1-(q-10)/.2*(by1-by0);
 g+=rDX(bx-6,by0-6,12,by1-by0+12,mixDX("var(--tx)",7,"var(--s2)"),6,"var(--line)",1)+rDX(bx-6,Yd(d),12,by1+6-Yd(d),`url(#${gt.id})`,6)+cDX(bx,Yd(d),8,`url(#${gps.id})`,loDX("var(--blue)",35),1.2);
 for(let k=0;k<=4;k++){const yy=by1-k/4*(by1-by0);g+=pDX(`M${bx+8} ${yy}h4`,"none","var(--mu)",1)}
 g+=tDX(bx+15,by0+3.5,"LMC Ø10.2","start","var(--mu)",9.5)+tDX(bx+15,by1+3.5,"MMC Ø10.0","start","var(--mu)",9.5)+tDX(bx-14,Yd(d)+3.5,"Ø"+d.toFixed(2),"end","var(--blue)",10,1);
 g+=pDX(`M${bx+10} ${by1}V${Yd(d)}`,"none","var(--ok)",2.4).replace("/>",' opacity=".9"/>');
 g+=tDX(150,218,`position tol Ø0.10 + bonus Ø${bonus.toFixed(2)} = Ø${tol.toFixed(2)} mm`,"middle","var(--ok)",10,1);
 return {full:`<svg viewBox="0 0 300 226">`,g,css:""}};

/* ---------- 5. ph-power ---------- */
PIC121["ph-power"]=function(v){const m=+v.m,h=+v.h,Tt=+v.T,t=+v.t,E=m*9.8*h,P=E/Tt,fr=Math.min(1,t/Tt),N=12,x0=40,y0=196,sw=18,sh=11;
 const gs=G119([[0,"color-mix(in srgb,var(--tx) 22%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 7%,var(--s2))"]],0,0,0,1);let g=`<defs>${gs.def}</defs>`;
 g+=tDX(4,12,"g = 9.8 m/s²","start","var(--mu)",10)+tDX(296,12,fr>=1?"at the top":"climbing…","end","var(--mu)",10);
 /* stairs: solid body, tread highlights, handrail */
 let d=`M${x0-24} ${y0+6}L${x0-24} ${y0}L${x0} ${y0}`;for(let i=0;i<N;i++)d+=`L${x0+i*sw} ${y0-(i+1)*sh}L${x0+(i+1)*sw} ${y0-(i+1)*sh}`;
 d+=`L${x0+N*sw+14} ${y0-N*sh}L${x0+N*sw+14} ${y0+6}Z`;
 g+=pDX(d,`url(#${gs.id})`,"var(--fa)",1.2,' stroke-linejoin="round"');
 for(let i=0;i<N;i++){g+=pDX(`M${x0+i*sw} ${y0-(i+1)*sh+1}h${sw}`,"none",hiDX("var(--mu)",60),1.4)+(i>0?pDX(`M${x0+i*sw} ${y0-i*sh}v${sh}`,"none","color-mix(in srgb,var(--tx) 18%,transparent)",.7):"")}
 const rx=i=>x0+i*sw+sw/2,ry=i=>y0-(i+1)*sh-30;
 g+=pDX(`M${rx(0)} ${ry(0)}L${rx(N-1)} ${ry(N-1)}`,"none","var(--fa)",2);
 for(let i=0;i<N;i+=3)g+=pDX(`M${rx(i)} ${y0-(i+1)*sh}V${ry(i)}`,"none","var(--fa)",1.4);
 /* height dimension on the left */
 g+=pDX(`M14 ${y0}V${y0-N*sh}M10 ${y0}h8M10 ${y0-N*sh}h8`,"none","var(--orange)",1.5)+tDX(20,120,"h = "+nDX(h,0)+" m","start","var(--orange)",10,1);
 /* climber: bobbing with the stride, legs swinging */
 const k=fr*N,i0=Math.min(N-1,Math.floor(k)),fz=k-i0,e0=Math.min(1,fz/.35),ez=e0*e0*(3-2*e0),px=x0+k*sw,fy=y0-sh*(i0+ez),stride=fr>=1?0:Math.sin(k*Math.PI*2)*26;
 g+=shadowDX(px,fy+1,9,1.8,.3)+`<g transform="translate(${px.toFixed(1)} ${fy.toFixed(1)}) scale(1.25)">`+
  pDX(`M0 -15L${(Math.sin(stride*Math.PI/180)*8).toFixed(1)} 0`,"none",loDX("var(--blue)",45),3.2,' stroke-linecap="round"')+pDX(`M0 -15L${(-Math.sin(stride*Math.PI/180)*8).toFixed(1)} -1`,"none",loDX("var(--blue)",30),3.2,' stroke-linecap="round"')+
  pDX("M0 -14L1 -25","none","var(--blue)",5.4,' stroke-linecap="round"')+rDX(-5.5,-25,5,9,"var(--orange)",2)+pDX("M1 -23L6 -17","none",hiDX("var(--blue)",20),2.1,' stroke-linecap="round"')+cDX(1.4,-29,3.4,"#f1c9a3")+pDX("M-2 -29.6A3.6 3.6 0 0 1 4.8 -29.6Z","var(--orange)")+`</g>`;
 /* power dial */
 const cx=74,cy=66,R=34,A=a=>[cx+R*Math.cos(Math.PI-a*Math.PI),cy-R*Math.sin(Math.PI-a*Math.PI)],arc=(a,b,c)=>{const p=A(a),q=A(b);return pDX(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${R} ${R} 0 0 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`,"none",c,6,' stroke-linecap="butt"')};
 const pm=Math.min(1,P/2000);
 g+=arc(0,1,mixDX("var(--tx)",9,"var(--s2)"))+arc(0,Math.min(1,pm),pm<.5?"var(--blue)":pm<.85?"var(--orange)":"var(--bad)");
 for(let q=0;q<=4;q++){const a=q/4,p=A(a),p2=[cx+(R+8)*Math.cos(Math.PI-a*Math.PI),cy-(R+8)*Math.sin(Math.PI-a*Math.PI)];g+=pDX(`M${(cx+(R+4)*Math.cos(Math.PI-a*Math.PI)).toFixed(1)} ${(cy-(R+4)*Math.sin(Math.PI-a*Math.PI)).toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`,"none","var(--mu)",1)}
 const na=Math.PI-pm*Math.PI;g+=pDX(`M${cx} ${cy}L${(cx+(R-6)*Math.cos(na)).toFixed(1)} ${(cy-(R-6)*Math.sin(na)).toFixed(1)}`,"none","var(--tx)",2.2)+cDX(cx,cy,3.4,"var(--tx)");
 g+=tDX(cx-R-1,cy+12,"0","middle","var(--mu)",9,1)+tDX(cx+R+1,cy+12,"2 kW","middle","var(--mu)",9,1)+tDX(cx,cy+24,`${nDX(P,0)} W`,"middle","var(--orange)",12,1)+tDX(cx,cy+38,`E = ${nDX(E,0)} J`,"middle","var(--mu)",9.5,1);
 return {full:`<svg viewBox="0 0 300 206">`,g,css:""}};
