/* ===== v243 (2026-12-06): overnight demo upgrades, batch 2: ramp and block, floating cube, seesaw =====
   Seth: "Find and beef up some of the worst demos ... More detailed and interesting ... Make them high quality." Ranked
   in design/demos-overnight/RANKING.md; before/after 2x shots are beside it. Same sliders, ranges and readouts.
   POSTDX[key](svg,v,r) rewrites parts of a demo's own SVG (keeps its force arrows, labels and physics untouched);
   PIC121 full redraws a demo whose picture is entirely its own.
   1. ph-incline: stone ramp with hatching and a ground slab, rough teeth on the surface that grow with μₛ (a glossy
      line when frictionless), and a shaded block with bolts and its mass written on it, tilted with the ramp.
   2. ph-buoy: tank with depth-shaded liquid (colour follows the density), a moving wave line, rising bubbles, light
      rays, sand on the floor; the cube is shaded and shows its density, its submerged part tinted by the liquid.
   3. ph-seesaw: a wooden plank with grain and half-metre ticks on a steel fulcrum, children who sit on it with legs
      and arms, weight arrows with their value in N, and "balanced / tips left / tips right".
   Helpers from v241 (hiDX, loDX, mixDX, nDX, tDX, rDX, cDX, pDX, shadowDX, wheelDX) are reused. */
try{FB.ver="b243"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Three more Lab demos look the part: a block on a rough or smooth ramp, a cube floating in a tank, and a seesaw with children on it."]})}catch(e){}
try{TF48.unshift({b:"b243",k:"demos243",t:"Ramp, floating cube and seesaw redrawn",c:"Same sliders and numbers; check the pictures look right at both ends of each slider.",go:["lab","p1-app-2"]})}catch(e){}

/* ---------- rewrite part of a demo's own svg ---------- */
const POSTDX={};
function instPostDX(){Object.keys(POSTDX).forEach(k=>{try{const D=DEMOS[k];if(!D||D.run.pDX)return;const run=D.run;
 const w=function(v){const r=run.apply(this,arguments);try{if(r&&r.svg){const s=POSTDX[k](r.svg,v,r);if(s)r.svg=s}}catch(e){}return r};w.pDX=1;D.run=w}catch(e){}})}
try{const _bu243=build;build=function(){const r=_bu243.apply(this,arguments);try{instPostDX()}catch(e){}return r}}catch(e){}
const defsDX=(svg,d)=>svg.replace(/^<svg[^>]*>/,m=>m+"<defs>"+d+"</defs>");

/* ---------- 1. ph-incline ---------- */
POSTDX["ph-incline"]=function(svg,v){const th=+v.th*Math.PI/180,mu=+v.mu||0,m=+v.m;
 const mr=svg.match(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)Z" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.5"\/>/),
  mb=svg.match(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)Z" style="fill:var\(--blue\);stroke:none"\/>/);
 if(!mr||!mb)return null;
 const x0=+mr[1],y0=+mr[2],x1=+mr[3],y1=+mr[4],ux=Math.cos(th),uy=-Math.sin(th),nx=Math.sin(th),ny=Math.cos(th),L=Math.hypot(x1-x0,y1-y0);
 const gr=G119([[0,"color-mix(in srgb,var(--tx) 24%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 7%,var(--s2))"]],0,0,0,1),gb=G119([[0,hiDX("var(--blue)",34)],[.5,"var(--blue)"],[1,loDX("var(--blue)",36)]],0,0,0,1),cp="cpDX"+(++N119);
 let g=`<defs>${gr.def}${gb.def}<clipPath id="${cp}"><path d="M${x0} ${y0}L${x1} ${y1}L${x1} ${y0}Z"/></clipPath></defs>`;
 /* ground slab and the ramp */
 g+=rDX(x0-22,y0,x1-x0+44,8,"color-mix(in srgb,var(--tx) 12%,var(--s2))",2,"var(--fa)",1)+pDX(`M${x0} ${y0}L${x1} ${y1}L${x1} ${y0}Z`,`url(#${gr.id})`,"var(--mu)",1.5,' stroke-linejoin="round"');
 g+=`<g clip-path="url(#${cp})">`;for(let i=1;i<=Math.ceil((y0-y1)/6)+14&&i<40;i++){const ax=x0+nx*i*9,ay=y0+ny*i*9;g+=pDX(`M${(ax-ux*12).toFixed(1)} ${(ay-uy*12).toFixed(1)}L${(ax+ux*L*1.15).toFixed(1)} ${(ay+uy*L*1.15).toFixed(1)}`,"none","color-mix(in srgb,var(--tx) 10%,transparent)",.8)}g+=`</g>`;
 /* the surface: teeth that grow with friction, a glossy line without */
 if(mu>0){const n=Math.round(12+mu*46);for(let i=0;i<=n;i++){const q=i/n,sx=x0+(x1-x0)*q,sy=y0+(y1-y0)*q,len=1.5+mu*3.2;g+=pDX(`M${sx.toFixed(1)} ${sy.toFixed(1)}l${(nx*len).toFixed(1)} ${(ny*len).toFixed(1)}`,"none","var(--fa)",1)}g+=pDX(`M${x0} ${y0}L${x1} ${y1}`,"none",hiDX("var(--mu)",25),2)}
 else g+=pDX(`M${x0} ${y0}L${x1} ${y1}`,"none",mixDX("var(--blue)",55,"#fff"),2.4,' opacity=".85"')+pDX(`M${(x0+(x1-x0)*.2).toFixed(1)} ${(y0+(y1-y0)*.2-2).toFixed(1)}l${(ux*14).toFixed(1)} ${(uy*14).toFixed(1)}`,"none","#fff",1.3,' opacity=".6"');
 /* block, tilted with the ramp */
 const A=[+mb[1],+mb[2]],B=[+mb[3],+mb[4]],D=[+mb[7],+mb[8]],w=Math.hypot(B[0]-A[0],B[1]-A[1]),h=Math.hypot(D[0]-A[0],D[1]-A[1]),ang=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI;
 g+=shadowDX(A[0]+(B[0]-A[0])/2+nx*-0.5,A[1]+(B[1]-A[1])/2+1,w*.55,2,.3).replace(/\/>$/,` transform="rotate(${ang.toFixed(1)} ${(A[0]+(B[0]-A[0])/2).toFixed(1)} ${(A[1]+(B[1]-A[1])/2).toFixed(1)})"/>`);
 g+=`<g transform="translate(${A[0]} ${A[1]}) rotate(${ang.toFixed(1)})">${rDX(0,-h,w,h,`url(#${gb.id})`,3,loDX("var(--blue)",45),1)}${rDX(2,-h+2,w-4,3,"#fff",1.5).replace('fill="#fff"','fill="#fff" opacity=".3"')}${cDX(5,-h+8,1.6,"#0b0e13","#fff",.5)}${cDX(w-5,-h+8,1.6,"#0b0e13","#fff",.5)}${tDX(w*.26,-h/2+4,nDX(m),"middle","#fff",10,1).replace("<text ","<text class=\"h52\" ")}</g>`;
 return svg.replace(mr[0],"").replace(mb[0],"").replace(/^<svg[^>]*>/,mm=>mm+g)};

/* ---------- 2. ph-buoy ---------- */
POSTDX["ph-buoy"]=function(svg,v){const wm=svg.match(/<rect x="40" y="62" width="220" height="126" style="fill:var\(--blue\);fill-opacity:\.22;stroke:none"\/>/),
  cm=svg.match(/<rect x="([\d.-]+)" y="([\d.-]+)" width="60" height="60" rx="2" style="fill:var\(--orange\);fill-opacity:\.85;stroke:none"\/>/);
 if(!wm||!cm)return null;
 const rf=(()=>{try{return FL[+v.fl||0][1]}catch(e){return 1000}})(),col=typeof fc122=="function"?fc122(rf):"var(--blue)",cx=+cm[1],ty=+cm[2],sy=62,by=188,ro=+v.ro;
 const gw=G119([[0,col,.2],[1,col,.62]],0,0,0,1),gc=G119([[0,hiDX("var(--orange)",34)],[.5,"var(--orange)"],[1,loDX("var(--orange)",34)]],0,0,0,1),gs=G119([[0,"#d9b97a",.8],[1,"#8f7340",.9]],0,0,0,1);
 const Kw=K122("from{transform:translateX(0)}to{transform:translateX(-22px)}"),Kb=K122("0%{transform:translateY(0);opacity:0}12%{opacity:.7}85%{opacity:.45}100%{transform:translateY(-110px);opacity:0}"),ph=ph122(7).toFixed(2);
 let wave=`M18 ${sy}`;for(let i=0;i<=14;i++)wave+=`Q${(18+i*22+5.5).toFixed(1)} ${sy-2.6}`+` ${(18+i*22+11).toFixed(1)} ${sy}T${(18+i*22+22).toFixed(1)} ${sy}`;
 const cl="cbDX"+(++N119);
 let g=`<defs>${gw.def}${gc.def}${gs.def}<clipPath id="${cl}"><rect x="41" y="${sy-5}" width="218" height="${by-sy+5}"/></clipPath><style>${Kw.css}${Kb.css}</style></defs>`;
 g+=`<g clip-path="url(#${cl})">${rDX(40,sy,220,by-sy,`url(#${gw.id})`,0)}`;
 for(let i=0;i<3;i++){const x=70+i*62;g+=pDX(`M${x} ${sy}L${x+34} ${by}L${x+52} ${by}L${x+16} ${sy}Z`,"#fff",null,0,' opacity=".05"')}
 g+=rDX(40,by-6,220,6,`url(#${gs.id})`,0);
 g+=`<path class="m119" d="${wave}V${sy+6}H18Z" fill="${col}" opacity=".45" style="animation:${Kw.nm} 7s linear ${ph}s infinite"/>`;
 for(let i=0;i<6;i++){const bx=64+i*34+(i%2)*8,d=4+(i%3)*1.2;g+=`<circle class="m119" cx="${bx}" cy="${by-12}" r="${(1.3+(i%3)*.5).toFixed(1)}" fill="none" stroke="#fff" stroke-width=".8" style="animation:${Kb.nm} ${d.toFixed(1)}s ease-in ${(ph122(d)-i*.9).toFixed(2)}s infinite"/>`}
 g+=`</g>`;
 /* cube */
 const sub=Math.max(0,Math.min(60,ty+60-sy));
 g+=shadowDX(cx+30,ty+60+1.5,32,2.4,ty+60>=by-1?.35:.0)+rDX(cx,ty,60,60,`url(#${gc.id})`,3,loDX("var(--orange)",45),1)+rDX(cx+3,ty+3,54,4,"#fff",2).replace('fill="#fff"','fill="#fff" opacity=".28"')+pDX(`M${cx+3} ${ty+20}h54M${cx+3} ${ty+40}h54`,"none","#000",.6,' opacity=".16"');
 g+=tDX(cx+7,ty+16,"ρ "+Math.round(ro),"start","#fff",9.5,1);
 if(sub>0)g+=rDX(cx,Math.max(sy,ty),60,sub,col,3).replace('fill="'+col+'"','fill="'+col+'" opacity=".28"');
 return svg.replace(wm[0],"").replace(cm[0],"").replace(/^<svg[^>]*>/,mm=>mm+g)};

/* ---------- 3. ph-seesaw ---------- */
PIC121["ph-seesaw"]=function(v){const g9=9.8,m1=+v.m1,d1=+v.d1,m2=+v.m2,d2=+v.d2,t1=m1*g9*d1,t2=m2*g9*d2,n=t1-t2,bal=Math.abs(n)<.5,ang=bal?0:-Math.max(-10,Math.min(10,n/40))*Math.PI/180;
 const cx=150,cy=112,S=62,c=Math.cos(ang),sn=Math.sin(ang),P=x=>[cx+x*S*c,cy+x*S*sn],deg=ang*180/Math.PI;
 const gw=G119([[0,"#d8b27a"],[.5,"#c19a62"],[1,"#8d6a3a"]],0,0,0,1),gf=G119([[0,hiDX("var(--mu)",30)],[1,loDX("var(--mu)",30)]],0,1,0,0),gg=G119([[0,"color-mix(in srgb,var(--ok) 28%,var(--s2))"],[1,"color-mix(in srgb,var(--ok) 8%,var(--s2))"]],0,0,0,1);
 let s=`<defs>${gw.def}${gf.def}${gg.def}</defs>`+tDX(4,12,"light seesaw, pivot in the middle · ticks every 0.5 m · g = 9.8","start","var(--mu)",9.5);
 s+=rDX(6,cy+50,288,8,`url(#${gg.id})`,3)+pDX(`M${cx-19} ${cy+50}L${cx-3} ${cy+5}H${cx+3}L${cx+19} ${cy+50}Z`,`url(#${gf.id})`,"var(--fa)",1.2,' stroke-linejoin="round"')+cDX(cx,cy,4.5,"color-mix(in srgb,var(--tx) 30%,var(--s2))","var(--fa)",1.2);
 /* plank */
 s+=`<g transform="translate(${cx} ${cy}) rotate(${deg.toFixed(2)})">${rDX(-2.1*S,-4.5,4.2*S,7,`url(#${gw.id})`,2,"#6b4d26",.9)}`;
 for(let q=-2;q<=2;q+=.5)s+=pDX(`M${(q*S).toFixed(1)} -4.5v${q%1==0?4:2.4}`,"none","#4a3418",.9);
 for(let i=0;i<5;i++)s+=pDX(`M${-2.1*S+8+i*34} -1.5q16 -1 30 0`,"none","#6b4d26",.5,' opacity=".5"');
 s+=`</g>`+cDX(cx,cy,2,"var(--bg)");
 const kid=(x,m,col,dir,lab)=>{const p=P(x),h=10+m*.35,top=p[1]-4.5,hx=p[0];
  let k=pDX(`M${hx.toFixed(1)} ${(top-4).toFixed(1)}L${(hx+dir*17).toFixed(1)} ${(top-4.5).toFixed(1)}`,"none",loDX(col,45),5,' stroke-linecap="round"')+rDX(hx-8,top-h-3,16,h,col,5,loDX(col,35),.8)+rDX(hx-6,top-h-1,12,3,"#fff",1.5).replace('fill="#fff"','fill="#fff" opacity=".25"');
  k+=pDX(`M${hx.toFixed(1)} ${(top-h+3).toFixed(1)}L${(hx+dir*10).toFixed(1)} ${(top-4-h*.35).toFixed(1)}`,"none",hiDX(col,25),3,' stroke-linecap="round"')+cDX(hx,top-h-10,6.8,"#f1c9a3")+pDX(`M${hx-7} ${(top-h-11).toFixed(1)}A7 7 0 0 1 ${hx+7} ${(top-h-11).toFixed(1)}Z`,"#4a3320")+cDX(hx+dir*2.6,top-h-9.5,.9,"#222");
  const tip=p[1]+6+m*.5;k+=H85.a(hx-dir*0,p[1]+6,hx,tip,col,2.2)+tDX(hx+dir*8,tip+3,nDX(m*g9,0)+" N","middle",col,9,1)+tDX(hx,top-h-21,lab,"middle",col,10);return k};
 s+=kid(-d1,m1,"var(--blue)",1,m1+" kg")+kid(d2,m2,"var(--orange)",-1,m2+" kg");
 s+=tDX(cx,32,bal?"balanced":n>0?"tips left":"tips right","middle",bal?"var(--ok)":"var(--bad)",12);
 return {full:`<svg viewBox="0 0 300 184">`,g:s,css:""}};

/* ---------- 4. ph-pendulum ---------- */
POSTDX["ph-pendulum"]=function(svg,v){const cm=svg.match(/<path d="M100\.0 24\.0L200\.0 24\.0" style="stroke:var\(--mu\);stroke-width:3"\/>/),
  bm=svg.match(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" style="fill:var\(--orange\);stroke:var\(--s1\);stroke-width:1\.5"\/>/);
 if(!cm||!bm)return null;
 const bx=+bm[1],by=+bm[2],r=+bm[3],px=150,py=24,Lp=+v.L*80,a0=+v.a*Math.PI/180,th=Math.atan2(bx-px,by-py),gb=R119([[0,hiDX("var(--orange)",70)],[.35,hiDX("var(--orange)",15)],[1,loDX("var(--orange)",48)]]);
 gb.def=gb.def.replace("<radialGradient ",'<radialGradient cx=".38" cy=".34" r=".7" ');
 const gc=G119([[0,"color-mix(in srgb,var(--tx) 30%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 10%,var(--s2))"]],0,0,0,1);
 let g=`<defs>${gb.def}${gc.def}</defs>`;
 /* ceiling beam with hatching, and the pivot */
 g+=rDX(110,15,80,9,`url(#${gc.id})`,2,"var(--fa)",1);for(let i=0;i<7;i++)g+=pDX(`M${117+i*10} 24l5 -9`,"none","color-mix(in srgb,var(--tx) 14%,transparent)",.9);
 g+=cDX(px,py,3.6,"color-mix(in srgb,var(--tx) 45%,var(--s2))","var(--fa)",1);
 /* swing wedge from the plumb line and ghost bobs at the release points */
 if(Math.abs(th)>.01){const R=30,x2=px+R*Math.sin(th),y2=py+R*Math.cos(th);g+=pDX(`M${px} ${py}L${px} ${py+R}A${R} ${R} 0 0 ${th>0?0:1} ${x2.toFixed(1)} ${y2.toFixed(1)}Z`,mixDX("var(--orange)",20),mixDX("var(--orange)",60),1)}
 [-1,1].forEach(sg=>{g+=cDX(px+sg*Lp*Math.sin(a0),py+Lp*Math.cos(a0),r,"none","var(--mu)",1).replace("/>",' stroke-dasharray="2 3" opacity=".6"/>')});

 g+=cDX(bx,by,r,`url(#${gb.id})`,loDX("var(--orange)",50),1.2)+cDX(bx-r*.32,by-r*.34,r*.18,"#fff","none").replace("/>",' opacity=".55"/>');
 return svg.replace(cm[0],"").replace(bm[0],"").replace(/^<svg[^>]*>/,mm=>mm+g)};

/* ---------- 5. ph-engine ---------- */
POSTDX["ph-engine"]=function(svg,v){const hm=svg.match(/<rect x="70" y="22" width="160" height="30" rx="4" style="fill:var\(--orange\);fill-opacity:\.85;stroke:none"\/>/),
  cm=svg.match(/<rect x="70" y="178" width="160" height="30" rx="4" style="fill:var\(--blue\);fill-opacity:\.85;stroke:none"\/>/),
  km=svg.match(/<circle cx="150" cy="115" r="26" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:2"\/>/);
 if(!hm||!cm||!km)return null;
 const fr=+v.md,ok=+v.Tc<+v.Th;let Qh=1000,W=0;
 if(ok){if(fr){const cop=v.Tc/(v.Th-v.Tc);W=1000/(cop*v.g/100)}else W=1000*(1-v.Tc/v.Th)*v.g/100}
 const per=ok&&W>1?Math.max(1.4,9-Math.min(1,W/500)*7.5):0,T0=(+v.Th-280)/720,C0=(400-(+v.Tc))/200;
 const gh=G119([[0,hiDX("var(--orange)",30)],[1,loDX("var(--orange)",32)]],0,0,0,1),gk=G119([[0,hiDX("var(--blue)",35)],[1,loDX("var(--blue)",30)]],0,0,0,1),gm=R119([[0,"color-mix(in srgb,var(--tx) 26%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 8%,var(--s2))"]]);
 const Kh=K122("0%{transform:translateY(0);opacity:0}20%{opacity:.7}100%{transform:translateY(-12px);opacity:0}"),Kc=K122("0%{transform:translateY(0);opacity:.15}50%{opacity:.7}100%{transform:translateY(0);opacity:.15}");
 let g=`<defs>${gh.def}${gk.def}${gm.def}<style>${Kh.css}${Kc.css}</style></defs>`;
 /* hot reservoir with heat shimmer, cold reservoir with ice crystals */
 g+=rDX(70,22,160,30,`url(#${gh.id})`,4,loDX("var(--orange)",40),1)+rDX(73,24,154,4,"#fff",2).replace('fill="#fff"','fill="#fff" opacity=".28"');
 for(let i=0;i<7;i++)g+=`<path class="m119" d="M${84+i*22} 50q4 -4 0 -8t0 -8" fill="none" stroke="#fff" stroke-width="1.3" opacity="0" style="animation:${Kh.nm} ${(2.2+i%3*.5).toFixed(1)}s ease-out ${(ph122(3)-i*.4).toFixed(2)}s infinite"/>`;
 g+=rDX(70,178,160,30,`url(#${gk.id})`,4,loDX("var(--blue)",40),1)+rDX(73,180,154,4,"#fff",2).replace('fill="#fff"','fill="#fff" opacity=".3"');
 for(let i=0;i<6;i++){const x=88+i*26;g+=`<g class="m119" style="animation:${Kc.nm} ${(3+i%3*.7).toFixed(1)}s ease-in-out ${(ph122(4)-i*.6).toFixed(2)}s infinite" stroke="#fff" stroke-width="1" fill="none"><path d="M${x} 209v6M${x-3} 211l6 2M${x+3} 211l-6 2"/></g>`}
 /* the machine: a turbine whose spin follows the work output */
 const sp=per?`class="spin${fr?" rev":""} m119" style="animation-duration:${per.toFixed(2)}s"`:"";
 g+=cDX(150,115,27,`url(#${gm.id})`,"var(--mu)",2)+`<g transform="translate(150 115)"><g ${sp}>`;
 for(let i=0;i<6;i++)g+=`<path d="M0 0L${(Math.cos(i*Math.PI/3)*22).toFixed(1)} ${(Math.sin(i*Math.PI/3)*22).toFixed(1)}" stroke="${i%2?"var(--blue)":"var(--orange)"}" stroke-width="3.2" stroke-linecap="round"/>`;
 g+=`</g></g>`+cDX(150,115,5,"var(--bg)","var(--fa)",1.2);
 return svg.replace(hm[0],"").replace(cm[0],"").replace(km[0],"").replace(/<text x="150\.0" y="119\.0"[^>]*>(engine|fridge)<\/text>/,"").replace(/^<svg[^>]*>/,mm=>mm+g)};

instPostDX();
