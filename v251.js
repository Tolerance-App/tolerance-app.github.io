/* ===== v251 (2026-12-07): overnight demo upgrades, batch 4: rolling race, mass on a spring, shaft power, beam reactions =====
   Seth: "Keep working towards better and better visuals and graphics. More detailed and interesting." Same sliders, ranges,
   maths and readouts; only the pictures change. POSTDX / helpers from v243-v250.
   1. ph-race: four lanes of ramp (shaded plank, chequered finish post) with a glossy sliding block, sphere, disk and hoop
      that turn as they roll, each with a faint trail behind it.
   2. ph-spring: a hatched wall, floor slab, a metallic coil and a shaded block carrying its mass; shaded energy bars.
   3. mo-power: the shaft end as a shaded disc with a keyway, tinted towards the rim (where the shear stress is highest),
      and a ring that turns at a rate that follows the speed n.
   4. st-beam: a steel beam with a lit top edge, a pin on a hatched base and a roller on a hatched base. */
try{FB.ver="b251"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:["Four more Lab demos look the part: the rolling race, the mass on a spring, the power shaft and the beam with its supports."]})}catch(e){}
try{TF48.unshift({b:"b251",k:"demos251",t:"Rolling race, spring, shaft and beam redrawn",c:"Same sliders and numbers. Press Play on the race and the spring.",go:["lab","p1-rot-4"]})}catch(e){}

/* ---------- 1. ph-race ---------- */
POSTDX["ph-race"]=function(svg,v){const tx=txs249(svg);if(tx.length<5)return null;
 const g9=9.81,deg=Math.PI/180,sn=Math.sin(v.th*deg),L=v.h/sn,t=+v.t,RC=[["var(--mu)",0],["var(--blue)",.4],["var(--ok)",.5],["var(--orange)",1]];
 let d="<defs>",s="";
 RC.forEach(([c,k],i)=>{const a=g9*sn/(1+k),d0=Math.min(L,a*t*t/2),fr=d0/L,y0=34+i*44,x0=24,x1=262,dy=22,X=x0+(x1-x0)*fr,Y=y0+dy*fr,ang=Math.atan2(dy,x1-x0),deg2=ang*180/Math.PI;
  const gp=G119([[0,`color-mix(in srgb,${c} 30%,var(--s2))`],[1,`color-mix(in srgb,${c} 8%,var(--s2))`]],0,0,0,1),gs=radG249([[0,hiDX(c,60)],[.45,c],[1,loDX(c,48)]],.34,.3,.72);d+=gp.def+gs.def;
  /* plank (a thin wedge along the slope), top lit edge, chequered finish post, trail */
  s+=pDX(`M${x0} ${y0+9}L${x1} ${y0+dy+9}L${x1} ${y0+dy+14}L${x0} ${y0+14}Z`,`url(#${gp.id})`,"var(--mu)",1,' stroke-linejoin="round"')+pDX(`M${x0} ${y0+9}L${x1} ${y0+dy+9}`,"none","#fff",1,' opacity=".35"');
  for(let q=0;q<4;q++)s+=rDX(x1+3,y0+dy-6+q*4.5,3,4.5,q%2?"var(--tx)":"var(--s1)",0,"none",0)+rDX(x1+6,y0+dy-6+q*4.5,3,4.5,q%2?"var(--s1)":"var(--tx)",0,"none",0);
  s+=pDX(`M${x0} ${y0+8}L${x1} ${y0+dy+8}`,"none","none",0)+(fr>0?pDX(`M${x0} ${y0+1}L${X.toFixed(1)} ${(Y+1).toFixed(1)}`,"none",c,3,` opacity=".28" stroke-linecap="round"`):"");
  const cx=X,cy=Y+1,rot=fr*(x1-x0)/8;
  s+=shadowDX(cx+1,cy+8.5,9,2,.3).replace("/>",` transform="rotate(${deg2.toFixed(1)} ${cx.toFixed(1)} ${(cy+8.5).toFixed(1)})"/>`);
  if(i==0)s+=`<g transform="rotate(${deg2.toFixed(1)} ${cx.toFixed(1)} ${(cy).toFixed(1)})">`+rDX(cx-9,cy-6,18,13,`url(#${gs.id})`,2.5,loDX("var(--mu)",50),1)+pDX(`M${cx-6} ${cy-3.5}h12`,"none","#fff",1,' opacity=".4" stroke-linecap="round"')+`</g>`;
  else if(i==1)s+=cDX(cx,cy,8,`url(#${gs.id})`,loDX(c,50),1)+pDX(`M${cx} ${cy}L${(cx+6.4*Math.cos(-rot)).toFixed(1)} ${(cy+6.4*Math.sin(-rot)*-1).toFixed(1)}`,"none","#fff",1.5,' stroke-linecap="round"')+cDX(cx+5.2*Math.cos(-rot),cy-5.2*Math.sin(-rot)*-1,1.3,"#fff","none",0)+cDX(cx-2.5,cy-2.8,1.6,"#fff","none",0).replace("/>",' opacity=".5"/>');
  else if(i==2)s+=cDX(cx,cy,8,`url(#${gs.id})`,loDX(c,50),1)+cDX(cx,cy,5.2,"none","#fff",.8).replace("/>",' opacity=".25"/>')+pDX(`M${cx} ${cy}L${(cx+7*Math.cos(-rot)).toFixed(1)} ${(cy-7*Math.sin(-rot)*-1).toFixed(1)}`,"none","#fff",1.5,' stroke-linecap="round"')+cDX(cx,cy,1.6,"#0b0e13","none",0);
  else s+=cDX(cx,cy,8,"none",loDX(c,35),3.4)+cDX(cx,cy,8.1,"none",hiDX(c,35),1.3).replace("/>",' opacity=".8"/>')+pDX(`M${(cx+5.4*Math.cos(-rot)).toFixed(1)} ${(cy-5.4*Math.sin(-rot)*-1).toFixed(1)}L${(cx+10.6*Math.cos(-rot)).toFixed(1)} ${(cy-10.6*Math.sin(-rot)*-1).toFixed(1)}`,"none","#fff",1.4,' stroke-linecap="round"')});
 return `<svg viewBox="0 0 300 214">${d}</defs><g stroke="none">${s}</g>${tx.join("")}</svg>`};

/* ---------- 2. ph-spring ---------- */
POSTDX["ph-spring"]=function(svg,v){
 const wall=svg.match(/<path d="M14(?:\.0)? ([\d.-]+)L14(?:\.0)? ([\d.-]+)" style="stroke:var\(--mu\);stroke-width:3"\/>/),floor=svg.match(/<path d="M14(?:\.0)? ([\d.-]+)L286(?:\.0)? [\d.-]+" style="stroke:var\(--mu\);stroke-width:1\.5"\/>/),
  coil=svg.match(/<path d="(M14 [^"]+)" style="stroke:var\(--mu\);stroke-width:1\.6;fill:none"\/><rect x="([\d.-]+)" y="([\d.-]+)" width="30" height="30" rx="3" style="fill:var\(--blue\);stroke:none"\/>/);
 if(!wall||!floor||!coil)return null;
 const gf=G119([[0,"color-mix(in srgb,var(--tx) 20%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 6%,var(--s2))"]],0,0,0,1),gb=G119([[0,hiDX("var(--blue)",32)],[.5,"var(--blue)"],[1,loDX("var(--blue)",36)]],0,0,0,1),
  ge=[["var(--blue)"],["var(--ok)"]].map(c=>G119([[0,hiDX(c[0],28)],[1,loDX(c[0],25)]],0,1,0,0)),fy=+floor[1],bx=+coil[2],by=+coil[3];
 let d=`<defs>${gf.def}${gb.def}${ge[0].def}${ge[1].def}</defs>`,out=svg;
 out=out.replace(wall[0],wallDX(6,+wall[1],8,+wall[2]-+wall[1]+8));
 out=out.replace(floor[0],rDX(10,fy,278,7,`url(#${gf.id})`,1.5,"var(--fa)",.9)+pDX(`M12 ${fy+1.3}H286`,"none","#fff",.8,' opacity=".3"'));
 out=out.replace(coil[0],pDX(coil[1],"none",loDX("var(--mu)",35),3.6,' stroke-linejoin="round" stroke-linecap="round"')+pDX(coil[1],"none",hiDX("var(--mu)",45),1.5,' stroke-linejoin="round" stroke-linecap="round"')+
  shadowDX(bx+15,fy+.5,17,1.6,.3).replace("/>"," />")+rDX(bx,by,30,30,`url(#${gb.id})`,3.5,loDX("var(--blue)",50),1)+pDX(`M${bx+3} ${by+3}h24`,"none","#fff",1,' opacity=".4" stroke-linecap="round"')+tDX(bx+15,by+19,(+v.m).toFixed(1)+" kg","middle","#fff",7.5,1).replace("<text",'<text stroke="none"'));
 /* energy bars: shaded fills */
 [0,1].forEach(i=>{const m=out.match(new RegExp(`<rect x="${244+i*26}" y="([\\d.-]+)" width="18" height="([\\d.-]+)" rx="2" style="fill:var\\(--(?:blue|ok)\\);stroke:none"\\/>`));
  if(m)out=out.replace(m[0],rDX(244+i*26,+m[1],18,+m[2],`url(#${ge[i].id})`,2.5,"none",0))});
 return out.replace(/^<svg[^>]*>/,m=>m+d)};

/* ---------- 3. mo-power ---------- */
POSTDX["mo-power"]=function(svg,v){const cm=svg.match(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.-]+)" style="fill:var\(--s2\);stroke:var\(--blue\);stroke-width:1\.4"\/>/);
 if(!cm||v.q)return null;
 const cx=+cm[1],cy=+cm[2],r=+cm[3],dur=Math.min(20,Math.max(1.6,12000/+v.n)).toFixed(1);
 const gd=radG249([[0,"color-mix(in srgb,var(--tx) 18%,var(--s2))"],[.55,"color-mix(in srgb,var(--blue) 18%,var(--s2))"],[1,"color-mix(in srgb,var(--blue) 52%,var(--s2))"]],.4,.35,.75);
 let g=`<defs>${gd.def}</defs><style>@keyframes spin251{to{transform:rotate(360deg)}}.sp251{transform-box:fill-box;transform-origin:center;animation:spin251 ${dur}s linear infinite}</style>`;
 g+=cDX(cx,cy,r,`url(#${gd.id})`,"var(--blue)",1.4)+cDX(cx,cy,r-2.5,"none","#fff",.8).replace("/>",' opacity=".18"/>');
 /* keyway at the top, a centre hole, and a ring of marks that turns with the speed */
 g+=rDX(cx-Math.max(1.5,r*.07),cy-r-.6,Math.max(3,r*.14),Math.max(2.4,r*.14),"var(--s1)",1,"var(--blue)",1)+cDX(cx,cy,2,"#0b0e13","none",0);
 let ring="";for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i%3?2.4:4.5;ring+=pDX(`M${(cx+(r*.78)*Math.cos(a)).toFixed(1)} ${(cy+(r*.78)*Math.sin(a)).toFixed(1)}l${(l*Math.cos(a)).toFixed(1)} ${(l*Math.sin(a)).toFixed(1)}`,"none","#fff",1,i%3?' opacity=".35"':' opacity=".7"')}
 g+=`<g class="sp251">${ring}</g>`;
 return svg.replace(cm[0],g)};

/* ---------- 4. st-beam ---------- */
POSTDX["st-beam"]=function(svg,v){const bm=svg.match(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.-]+)" height="9" rx="3" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.3"\/>/),
  pn=svg.match(/<polygon points="([\d.-]+),([\d.-]+) ([\d.-]+),([\d.-]+) ([\d.-]+),([\d.-]+)" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.5"\/>/),
  rl=svg.match(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="8" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.5"\/>/),
  gl=[...svg.matchAll(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) \2" style="stroke:var\(--mu\);stroke-width:2\.5"\/>/g)];
 if(!bm||!pn||!rl)return null;
 const gB=G119([[0,hiDX("var(--mu)",50)],[.4,"color-mix(in srgb,var(--tx) 28%,var(--s2))"],[1,loDX("var(--mu)",30)]],0,0,0,1),gS=G119([[0,hiDX("var(--blue)",30)],[1,loDX("var(--blue)",30)]],0,0,0,1),gR=radG249([[0,hiDX("var(--mu)",55)],[.5,"color-mix(in srgb,var(--tx) 30%,var(--s2))"],[1,loDX("var(--mu)",30)]],.35,.3,.75);
 let d=`<defs>${gB.def}${gS.def}${gR.def}</defs>`,out=svg;
 const bx=+bm[1],by=+bm[2],bw=+bm[3];
 out=out.replace(bm[0],shadowDX(bx+bw/2,by+12,bw/2,1.8,.25)+rDX(bx,by,bw,9,`url(#${gB.id})`,3,"var(--fa)",1.1)+pDX(`M${bx+3} ${by+2}H${bx+bw-3}`,"none","#fff",1,' opacity=".4" stroke-linecap="round"')+pDX(`M${bx+3} ${by+7}H${bx+bw-3}`,"none","#000",.8,' opacity=".25" stroke-linecap="round"'));
 const ax=+pn[1],ay=+pn[2];
 out=out.replace(pn[0],`<polygon points="${pn[1]},${pn[2]} ${pn[3]},${pn[4]} ${pn[5]},${pn[6]}" fill="url(#${gS.id})" stroke="${loDX("var(--blue)",45)}" stroke-width="1.2" stroke-linejoin="round"/>`+cDX(ax,ay,2.6,"#0b0e13","var(--fa)",.9));
 out=out.replace(rl[0],cDX(+rl[1],+rl[2],8,`url(#${gR.id})`,"var(--fa)",1.2)+cDX(+rl[1],+rl[2],2.2,"#0b0e13","none",0).replace("/>",' opacity=".6"/>'));
 gl.forEach(m=>{out=out.replace(m[0],wallDX(+m[1]-4,+m[2],+m[3]-+m[1]+8,5))});
 return out.replace(/^<svg[^>]*>/,m=>m+d)};
