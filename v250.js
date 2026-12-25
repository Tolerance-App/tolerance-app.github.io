/* ===== v250 (2026-12-07): overnight demo upgrades, batch 3: sharing a load, section modulus, a couple, transmission and propagation =====
   Seth: "Keep working towards better and better visuals and graphics. More detailed and interesting." Same sliders, ranges,
   maths and readouts; only the pictures change (ranked in design/demos-overnight/RANKING.md). POSTDX / helpers from v243-v249.
   1. mo-indet: a hatched ceiling, a steel bar (blue) and an aluminium bar (orange) as shaded cylinders with washers, a plate
      with bolts, and the load-share bar with rounded ends.
   2. mo-section: the cross-section as a short length of beam (extruded), tinted blue on top (compression) and orange
      below (tension), stronger as the stress rises; the neutral axis stays dashed.
   3. st-couple: a steel bar with bolt holes, bolts where the two forces act, and a shaded pivot wedge on a base plate.
   4. delay: pillars for sender and receiver, a gradient band for the packet whose edges stream towards the receiver,
      and rounded bars for transmission and propagation time. */
try{FB.ver="b250"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:["Four more Lab demos look the part: two bars sharing a load, the section-modulus beam, a couple on a bar, and a packet crossing a link."]})}catch(e){}
try{TF48.unshift({b:"b250",k:"demos250",t:"Sharing a load, section modulus, couple and packet delay redrawn",c:"Same sliders and numbers. Try the I-beam at 5 kN·m and the link at 1 Mb/s.",go:["lab","mo-ax-3"]})}catch(e){}

/* ---------- 1. mo-indet ---------- */
POSTDX["mo-indet"]=function(svg,v){
 const bars=[...svg.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="2" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.2"\/>/g)];
 if(bars.length<2)return null;
 const top=svg.match(/<rect x="60" y="22" width="180" height="8" style="fill:var\(--mu\);stroke:none"\/>/),plate=svg.match(/<rect x="70" y="122" width="160" height="12" rx="3" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.2"\/>/);
 if(!top||!plate)return null;
 const cols=["color-mix(in srgb,var(--blue) 62%,var(--mu))","color-mix(in srgb,var(--orange) 62%,var(--mu))"];
 const gb=cols.map(c=>G119([[0,hiDX(c,40)],[.35,hiDX(c,10)],[1,loDX(c,42)]],0,1,0,0)),gp=G119([[0,hiDX("var(--mu)",35)],[1,loDX("var(--mu)",30)]],0,0,0,1);
 let d="<defs>"+gb.map(q=>q.def).join("")+gp.def+"</defs>",out=svg;
 bars.forEach((m,i)=>{const x=+m[1],y=+m[2],w=+m[3],h=+m[4];
  out=out.replace(m[0],rDX(x,y,w,h,`url(#${gb[i].id})`,2,loDX(cols[i],50),1)+pDX(`M${(x+w*.2).toFixed(1)} ${y+3}V${y+h-3}`,"none","#fff",1.2,' opacity=".35" stroke-linecap="round"')+rDX(x-3,y,w+6,4,`url(#${gp.id})`,1.5,"var(--fa)",.8)+rDX(x-3,y+h-4,w+6,4,`url(#${gp.id})`,1.5,"var(--fa)",.8))});
 out=out.replace(top[0],wallDX(60,22,180,8));
 out=out.replace(plate[0],rDX(70,122,160,12,`url(#${gp.id})`,3,"var(--fa)",1.1)+pDX("M73 123.4H227","none","#fff",.9,' opacity=".35"')+bars.map(m=>cDX(+m[1]+ +m[3]/2,128,2.4,"#0b0e13","var(--fa)",.8)).join(""));
 /* the load-share bar: rounded ends and a seam */
 const sb=svg.match(/<rect x="30" y="190" width="([\d.]+)" height="16" style="fill:var\(--blue\);stroke:none"\/><rect x="([\d.]+)" y="190" width="([\d.]+)" height="16" style="fill:var\(--orange\);stroke:none"\/>/);
 if(sb){const w1=+sb[1],w2=+sb[3],gs=G119([[0,hiDX("var(--blue)",25)],[1,loDX("var(--blue)",25)]],0,0,0,1),ga=G119([[0,hiDX("var(--orange)",25)],[1,loDX("var(--orange)",25)]],0,0,0,1);
  d=d.replace("</defs>",gs.def+ga.def+"</defs>");
  out=out.replace(sb[0],rDX(30,190,240,16,"color-mix(in srgb,var(--tx) 10%,var(--s2))",4)+rDX(30,190,Math.max(4,w1),16,`url(#${gs.id})`,4)+rDX(30+w1,190,Math.max(4,w2),16,`url(#${ga.id})`,4)+pDX(`M${(30+w1).toFixed(1)} 189V207`,"none","var(--s1)",1.6)+pDX(`M33 192H${(27+w1).toFixed(1)}`,"none","#fff",1,' opacity=".3"'))}
 return out.replace(/^<svg[^>]*>/,m=>m+d)};

/* ---------- 2. mo-section ---------- */
POSTDX["mo-section"]=function(svg,v){const tx=txs249(svg);if(tx.length<2)return null;
 const sh=+v.sh,C={1:15,2:50,3:45,4:80},I={1:100*30**3/12,2:30*100**3/12,3:(90**4-(8100-3000)**2)/12,4:11.3e6},c=C[sh],S=I[sh]/c,s=v.M*1e6/S,cx=88,cy=108,k=.9;
 if(!c)return null;
 const half=sh==1?13.5:sh==2?45:sh==3?40.5:64,pct=Math.round(18+Math.min(1,s/300)*55);
 const R=(sh==1?[[cx-45,cy-13.5,90,27]]:sh==2?[[cx-13.5,cy-45,27,90]]:sh==3?[[cx-40.5,cy-40.5,81,81]]:[[cx-32,cy-64,64,8],[cx-4,cy-56,8,112],[cx-32,cy+56,64,8]]);
 const gf=G119([[0,`color-mix(in srgb,var(--blue) ${pct}%,var(--s2))`],[.5,"color-mix(in srgb,var(--tx) 12%,var(--s2))"],[1,`color-mix(in srgb,var(--orange) ${pct}%,var(--s2))`]],0,0,cy-half,cy+half,1),gd=G119([[0,"color-mix(in srgb,var(--tx) 8%,var(--s2))"],[1,"color-mix(in srgb,#000 35%,var(--s2))"]],0,0,0,1);
 let g=`<defs>${gf.def}${gd.def}</defs>`;
 /* extruded body: stacked copies stepping back and up */
 for(let j=11;j>=1;j--)R.forEach(r=>{g+=rDX(r[0]+j*.95,r[1]-j*.62,r[2],r[3],`url(#${gd.id})`,sh==3?3:1.5,"color-mix(in srgb,var(--tx) 14%,transparent)",.4)});
 R.forEach(r=>{g+=rDX(r[0],r[1],r[2],r[3],`url(#${gf.id})`,sh==3?3:1.5,"var(--mu)",1.1)});
 if(sh==3){const i=Math.sqrt(8100-3000)*k;g+=rDX(cx-i/2,cy-i/2,i,i,"var(--s1)",2,"var(--mu)",1.1)+pDX(`M${cx-i/2+1} ${cy-i/2+1}h${i-2}`,"none","#000",1,' opacity=".25"')}
 g+=pDX(`M${cx-58} ${cy}H${cx+58}`,"none","var(--ok)",1.4,' stroke-dasharray="5 3"');
 /* compression / tension marks at the top and bottom faces */
 g+=tDX(cx-52,cy-half+5,"−","end","var(--blue)",14,1)+tDX(cx-52,cy+half+3,"+","end","var(--orange)",14,1);
 let out=`<g stroke="none">${g}</g>`;
 if(!v.q){const W=270*S/141250,gb=G119([[0,hiDX("var(--blue)",25)],[1,loDX("var(--blue)",25)]],0,0,0,1);
  out+=`<defs>${gb.def}</defs>`+rDX(14,196,270,9,"color-mix(in srgb,var(--tx) 10%,var(--s2))",4.5)+rDX(14,196,Math.max(4,W),9,`url(#${gb.id})`,4.5)}
 return `<svg viewBox="0 0 300 ${v.q?184:214}">${out}${tx.join("")}</svg>`};

/* ---------- 3. st-couple ---------- */
POSTDX["st-couple"]=function(svg,v){const bar=svg.match(/<rect x="20" y="103" width="260" height="10" rx="5" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.2"\/>/),
  wd=[...svg.matchAll(/<path d="M([\d.-]+) 115l-8 14h16z" style="fill:var\(--blue\);stroke:none"\/>/g)];
 if(!bar)return null;
 const S=150,x0=88,cy=108,x1=x0+v.d*S,px=x0+v.p*S,gb=G119([[0,hiDX("var(--mu)",45)],[.5,"color-mix(in srgb,var(--tx) 22%,var(--s2))"],[1,loDX("var(--mu)",25)]],0,0,0,1),gw=G119([[0,hiDX("var(--blue)",30)],[1,loDX("var(--blue)",30)]],0,1,0,0);
 let b=`<defs>${gb.def}${gw.def}</defs>`+shadowDX(150,cy+8,128,2.2,.28)+rDX(20,cy-5,260,10,`url(#${gb.id})`,5,"var(--mu)",1.1)+pDX(`M25 ${cy-3}H275`,"none","#fff",.9,' opacity=".3" stroke-linecap="round"');
 for(let x=34;x<=270;x+=16)b+=cDX(x,cy,1.5,"#0b0e13","none",0).replace("/>",' opacity=".55"/>');
 [x0,x1].forEach(x=>{b+=cDX(x,cy,3.8,"#0b0e13","var(--orange)",1.4)+cDX(x,cy,1.2,"var(--orange)","none",0)});
 let out=svg.replace(bar[0],`<g stroke="none">${b}</g>`);
 wd.forEach(m=>{const x=+m[1];out=out.replace(m[0],`<path d="M${x} 115l-8 14h16z" fill="url(#${gw.id})" stroke="${loDX("var(--blue)",45)}" stroke-width="1" stroke-linejoin="round"/>`+pDX(`M${x-12} 130H${x+12}`,"none","var(--fa)",2.6,' stroke-linecap="round"')+pDX(`M${x-2} 120l-3 7`,"none","#fff",1,' opacity=".4" stroke-linecap="round"'))});
 return out};

/* ---------- 4. delay ---------- */
POSTDX["delay"]=function(svg,v){
 const pil=[...svg.matchAll(/<path d="M(60|236)\.0 ([\d.]+)L\1\.0 ([\d.]+)" stroke="var\(--tx\)" stroke-width="1\.6" fill="none"\/>/g)],
  par=svg.match(/<path d="M60\.0 ([\d.]+)L236\.0 ([\d.]+)L236\.0 ([\d.]+)L60\.0 ([\d.]+)Z" stroke="var\(--blue\)" stroke-width="1\.2" fill="[^"]*"\/>/),
  ob=svg.match(/<path d="M52 ([\d.]+)V([\d.]+)" stroke="var\(--orange\)" stroke-width="2" fill="none"\/>/),gb=svg.match(/<path d="M244 ([\d.]+)V([\d.]+)" stroke="var\(--ok\)" stroke-width="2" fill="none"\/>/);
 if(pil.length<2||!par)return null;
 const gp=G119([[0,"color-mix(in srgb,var(--blue) 55%,var(--s2))"],[1,"color-mix(in srgb,var(--blue) 18%,var(--s2))"]],60,236,0,0,1),gl=G119([[0,hiDX("var(--mu)",35)],[1,loDX("var(--mu)",25)]],0,1,0,0),ga=G119([[0,hiDX("var(--orange)",30)],[1,loDX("var(--orange)",20)]],0,1,0,0),gk=G119([[0,hiDX("var(--ok)",30)],[1,loDX("var(--ok)",20)]],0,1,0,0);
 let d=`<defs>${gp.def}${gl.def}${ga.def}${gk.def}</defs><style>@keyframes flow250{to{stroke-dashoffset:-14}}.fl250{stroke-dasharray:3 4;animation:flow250 1.4s linear infinite}</style>`,out=svg;
 pil.forEach(m=>{const x=+m[1],y1=+m[2],y2=+m[3];out=out.replace(m[0],rDX(x-3,y1,6,y2-y1,`url(#${gl.id})`,3,"var(--fa)",.9))});
 const y0=+par[1],yr=+par[2],yr2=+par[3],y02=+par[4];
 out=out.replace(par[0],`<path d="M60 ${y0}L236 ${yr}L236 ${yr2}L60 ${y02}Z" fill="url(#${gp.id})" stroke="var(--blue)" stroke-width="1.2" stroke-linejoin="round"/>`+
  `<path class="fl250" d="M60 ${y0}L236 ${yr}" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/><path class="fl250" d="M60 ${y02}L236 ${yr2}" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>`+
  cDX(60,y0,3.2,"var(--blue)","var(--s1)",1)+cDX(236,yr,3.2,"var(--blue)","var(--s1)",1)+cDX(60,y02,3.2,"var(--blue)","var(--s1)",1)+cDX(236,yr2,3.2,"var(--blue)","var(--s1)",1));
 if(ob)out=out.replace(ob[0],rDX(50.5,+ob[1],3,Math.max(2,ob[2]-ob[1]),`url(#${ga.id})`,1.5,"none",0));
 if(gb)out=out.replace(gb[0],rDX(242.5,+gb[1],3,Math.max(2,gb[2]-gb[1]),`url(#${gk.id})`,1.5,"none",0));
 /* a long label on a short bar would run off the left edge: put it above the bar, starting at the edge */
 out=out.replace(/<text x="48" y="([\d.]+)" text-anchor="end"([^>]*)>(L\/R [^<]*)<\/text>/,(m,y,at,tx)=>tx.length*5.3>44?`<text x="3" y="${ob?Math.max(28,+ob[1]-4):y}" text-anchor="start"${at}>${tx}</text>`:m);
 return out.replace(/^<svg[^>]*>/,m=>m+d)};
