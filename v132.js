/* ===== v132 (2026-11-28): machining demos get a spinning end mill: tool size and rpm, teeth and chip load, the cut's depth and width against spindle power, chip thinning =====
   Seth: "Please produce more visuals for the app." The six feeds-and-speeds demos that were only a plot. Pictures
   above the existing plots via PIC121 (top view of the cutter unless noted); formulas are the demos' own.
   Shared: mill132 draws an end mill seen down its axis with z teeth, spinning at a rate that follows the rpm (slowed
   for the eye), cutting a slot in the stock as it feeds.
   1. cam-feeds-1: the cutter at diameter D needing rpm = 1000·Vc/(πD); past the spindle maximum the ring turns red
      and the label gives the cutting speed you actually get.
   2. cam-feeds-2 and cam-feeds-speeds-2: z teeth; each tooth leaves a scallop fz further on (marks drawn ×100);
      the cutter feeds along at vf = n·z·fz.
   3. cam-feeds-3: side view of the cut, ap deep and ae wide in the chosen material, and a power bar against the
      spindle's; over it, the bar is red: the cut stalls.
   4. cam-feeds-4: the cutter on the stock edge at ae/D; the arc of contact in orange, and the real chip against the
      programmed one (thinner below half engagement).
   5. cam-feeds-speeds-1: the cutter at D and n with the edge's speed drawn as an arrow of length ∝ π·D·n. */
try{FB.ver="b132"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Feeds and speeds demos show a spinning end mill: tool size against rpm, teeth and chip load, the cut against spindle power, and chip thinning."]})}catch(e){}

function mill132(cx,cy,R,z,rpm,hot){const per=Math.max(.35,Math.min(8,2.4*3000/Math.max(100,rpm))),K=K122("from{transform:rotate(0deg)}to{transform:rotate(360deg)}"),G=R119([[0,"color-mix(in srgb,var(--tx) 40%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 14%,var(--s2))"]]);
 let t="";for(let i=0;i<z;i++){const a=2*Math.PI*i/z,b=a+.55;t+=`<path d="M${(cx+R*Math.cos(a)).toFixed(1)} ${(cy+R*Math.sin(a)).toFixed(1)}A${R} ${R} 0 0 1 ${(cx+R*Math.cos(b)).toFixed(1)} ${(cy+R*Math.sin(b)).toFixed(1)}L${(cx+R*.45*Math.cos(a+.2)).toFixed(1)} ${(cy+R*.45*Math.sin(a+.2)).toFixed(1)}Z" fill="var(--s1)" opacity=".9"/><path d="M${(cx+R*Math.cos(a)).toFixed(1)} ${(cy+R*Math.sin(a)).toFixed(1)}L${(cx+R*.45*Math.cos(a+.2)).toFixed(1)} ${(cy+R*.45*Math.sin(a+.2)).toFixed(1)}" stroke="var(--orange)" stroke-width="1.4"/>`}
 return {g:`<defs>${G.def}</defs><g class="m119" style="transform-box:view-box;transform-origin:${cx}px ${cy}px;animation:${K.nm} ${per.toFixed(2)}s linear ${ph122(per).toFixed(2)}s infinite"><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${G.id})" stroke="${hot?"var(--bad)":"var(--tx)"}" stroke-width="${hot?2.4:1.2}"/>${t}<circle cx="${cx}" cy="${cy}" r="${Math.max(2,R*.18).toFixed(1)}" fill="var(--s1)" stroke="var(--fa)"/></g>`,css:K.css}}
const stock132=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="color-mix(in srgb,${c||"var(--blue)"} 22%,var(--s2))" stroke="var(--fa)"/>`;

/* ---------- 1. tool size and rpm ---------- */
PIC121["x:cam-feeds-1"]=function(v){const Vc=+v.Vc,D=+v.D,mx=+v.mx,n=1000*Vc/(Math.PI*D),cap=n>mx,Vreal=Math.PI*D*Math.min(n,mx)/1000,R=6+30*(D-1)/24,cx=70,cy=52;
 const M=mill132(cx,cy,R,3,Math.min(n,mx),cap);let g=M.g;
 g+=H85.a(cx,cy-R-4,cx+26,cy-R-4,"var(--ok)",1.8)+H85.t(cx+30,cy-R,`edge ${f119(Vreal,0)} m/min`,"start","var(--ok)",9);
 g+=H85.t(150,40,`D ${D} mm needs ${f119(n,0)} rpm`,"start","var(--tx)",10.5)+H85.t(150,58,cap?`spindle tops out at ${mx}: edge only ${f119(Vreal,0)} m/min`:`spindle max ${mx} rpm: fine`,"start",cap?"var(--bad)":"var(--ok)",10);
 g+=H85.t(150,76,"spin slowed for the eye","start","var(--mu)",8.5);
 return {g,h:100,css:M.css}};

/* ---------- 2. teeth, chip load and feed ---------- */
function feed132(n,z,fz){const vf=n*z*fz,R=22,cy=50,D=6,travel=150,x0=50,M=mill132(0,0,R,z,n,0),Kt=K122(`0%{transform:translateX(${x0}px)}100%{transform:translateX(${x0+travel}px)}`);
 const sc=fz*100*3.2;let marks="";for(let x=x0;x<=x0+travel+R;x+=Math.max(2.4,sc))marks+=`<path d="M${x.toFixed(1)} ${cy-R}a${R} ${R} 0 0 1 0 ${2*R}" stroke="var(--fa)" stroke-width=".8" fill="none" opacity=".7"/>`;
 let g=stock132(10,cy-R-14,280,2*R+28)+`<rect x="10" y="${cy-R}" width="${x0+travel-10}" height="${2*R}" fill="var(--bg)" opacity=".55"/>`+marks;
 g+=`<g class="m119" style="transform:translateX(${x0+travel}px);animation:${Kt.nm} ${D}s linear ${ph122(D).toFixed(2)}s infinite"><g transform="translate(0 ${cy})">${M.g.replace(/transform-origin:0px 0px/,"transform-origin:0px 0px")}</g></g>`;
 g+=H85.t(10,12,`${n} rpm × ${z} teeth × ${fz} mm = ${f119(vf,0)} mm/min`,"start","var(--tx)",10)+H85.t(290,cy+R+28,`scallops ${fz} mm apart, drawn ×100`,"end","var(--mu)",8.5);
 return {g,h:cy+R+34,css:M.css+Kt.css}}
PIC121["x:cam-feeds-2"]=v=>feed132(+v.n,+v.z,+v.fz);
PIC121["x:cam-feeds-speeds-2"]=v=>feed132(+v.rpm,+v.teeth,+v.fz);

/* ---------- 3. depth, width and spindle power (side view) ---------- */
PIC121["x:cam-feeds-3"]=function(v){const ap=+v.ap,ae=+v.ae,vf=+v.vf,Pm=+v.Pm,u=+v.u,P=ap*ae*vf/60*u/1000,over=P>Pm,mat=u<1?"Aluminum":u<4?"Mild steel":"Stainless",mc=u<1?"#9fb4c8":u<4?"#8c8f96":"#c9cfd6";
 const top=30,k=4,cutH=ap*k,cutW=ae*k,x0=60;
 let g=`<rect x="20" y="${top}" width="200" height="70" fill="color-mix(in srgb,${mc} 40%,var(--s2))" stroke="var(--fa)"/><rect x="${x0}" y="${top}" width="${cutW}" height="${cutH}" fill="var(--bg)" stroke="var(--orange)" stroke-dasharray="3 2"/>`;
 const Ks=K122("from{transform:translateY(0)}to{transform:translateY(-8px)}");
 g+=`<rect x="${x0+2}" y="${top-40}" width="${cutW-4}" height="${cutH+40}" rx="3" fill="color-mix(in srgb,var(--tx) 30%,var(--s2))" stroke="var(--tx)"/><g class="m119" style="animation:${Ks.nm} .6s linear ${ph122(.6).toFixed(2)}s infinite"><path d="M${x0+2} ${top-30}l${cutW-4} 8M${x0+2} ${top-14}l${cutW-4} 8M${x0+2} ${top+2}l${cutW-4} 8M${x0+2} ${top+18}l${cutW-4} 8" stroke="var(--fa)" stroke-width="1.2" opacity=".8"/></g>`;
 g+=H85.t(x0+cutW+6,top+cutH/2+4,`ap ${ap}`,"start","var(--orange)",9)+H85.t(x0+cutW/2,top+cutH+12,`ae ${ae}`,"middle","var(--orange)",9)+H85.t(120,top+64,mat,"middle","var(--mu)",9);
 const bx=236,bh=80,by=top+70,mxP=Math.max(Pm,P)*1.15,hP=bh*P/mxP,hM=bh*Pm/mxP;
 g+=`<rect x="${bx}" y="${by-bh}" width="22" height="${bh}" rx="3" fill="var(--s2)" stroke="var(--fa)"/><rect x="${bx}" y="${(by-hP).toFixed(1)}" width="22" height="${hP.toFixed(1)}" rx="3" fill="${over?"var(--bad)":"var(--ok)"}" opacity=".8"/><path d="M${bx-6} ${(by-hM).toFixed(1)}H${bx+28}" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="3 2"/>`;
 g+=H85.t(bx+11,by+14,`${f119(P,2)} kW`,"middle",over?"var(--bad)":"var(--ok)",9.5)+H85.t(bx+30,by-hM+4,`${Pm}`,"start","var(--orange)",9);
 g+=H85.t(20,12,over?"asks for more than the spindle has: it stalls":`${f119(ap*ae*vf/1000,1)} cm³/min removed`,"start",over?"var(--bad)":"var(--tx)",10);
 return {g,h:by+20,css:Ks.css}};

/* ---------- 4. chip thinning ---------- */
PIC121["x:cam-feeds-4"]=function(v){const fz=+v.fz,r=+v.r,hx=fz*2*Math.sqrt(r*(1-r)),R=36,cx=90,cy=56,edge=cy-R+2*R*r,M=mill132(cx,cy,R,3,2000,0);
 const th=Math.acos(1-2*r),a0=-Math.PI/2-th,a1=-Math.PI/2+th;/* engagement measured from the top: stock below y = edge? use stock above */
 let g=`<rect x="20" y="0" width="160" height="${(cy-R+2*R*r).toFixed(1)}" fill="color-mix(in srgb,var(--blue) 22%,var(--s2))" stroke="var(--fa)"/>`+M.g;
 const P=a=>[cx+R*Math.cos(a),cy+R*Math.sin(a)],[x0,y0]=P(a0),[x1,y1]=P(a1);g+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="var(--orange)" stroke-width="4" fill="none"/>`;
 g+=H85.t(cx+R+8,edge+4,`ae/D ${r}`,"start","var(--orange)",9.5);
 const bw=100,bx=190,sc=bw/.2;g+=`<rect x="${bx}" y="36" width="${(fz*sc).toFixed(1)}" height="10" rx="2" fill="var(--mu)" opacity=".6"/><rect x="${bx}" y="62" width="${(hx*sc).toFixed(1)}" height="10" rx="2" fill="var(--orange)"/>`;
 g+=H85.t(bx,30,`programmed ${fz} mm`,"start","var(--mu)",9)+H85.t(bx,56,`real chip ${f119(hx,3)} mm`,"start","var(--orange)",9)+H85.t(bx,92,r<.5?`feed ×${f119(1/(2*Math.sqrt(r*(1-r))),2)} to fix`:"full chip at half engagement","start",r<.5?"var(--bad)":"var(--ok)",9.5);
 return {g,h:112,css:M.css}};

/* ---------- 5. edge speed ---------- */
PIC121["x:cam-feeds-speeds-1"]=function(v){const D=+v.diam,n=+v.rpm,Vc=Math.PI*D*n/1000,R=6+30*(D-5)/35,cx=60,cy=54,M=mill132(cx,cy,R,4,n,0),L=Math.min(200,Vc/3.2);
 let g=M.g+H85.a(cx,cy-R-6,cx+L,cy-R-6,"var(--ok)",2.2)+H85.t(Math.min(290,cx+L+6),cy-R-2,`${f119(Vc,0)} m/min`,cx+L>230?"end":"start","var(--ok)",10);
 g+=H85.t(130,64,`D ${D} mm at ${n} rpm`,"start","var(--tx)",10)+H85.t(130,80,"same rpm, bigger tool: faster edge","start","var(--mu)",9);
 return {g,h:100,css:M.css}};

LD121.push("cam-feeds-1","cam-feeds-2","cam-feeds-3","cam-feeds-4","cam-feeds-speeds-1","cam-feeds-speeds-2");
inst121();
try{[
 {b:"b132",k:"m1_132",t:"End mill rpm",c:"Spindle speed demo: shrink the tool and the rpm climbs past the spindle max (red ring).",go:["lab","cam-feeds-1"]},
 {b:"b132",k:"m2_132",t:"Teeth and scallops",c:"Feed rate demo: the cutter feeds along leaving scallops fz apart (×100).",go:["lab","cam-feeds-2"]},
 {b:"b132",k:"m3_132",t:"Cut vs spindle power",c:"Removal rate demo: side view of the cut and a power bar; go deep in stainless and it stalls.",go:["lab","cam-feeds-3"]},
 {b:"b132",k:"m4_132",t:"Chip thinning",c:"Radial chip thinning: arc of contact and real vs programmed chip.",go:["lab","cam-feeds-4"]},
 {b:"b132",k:"m5_132",t:"Edge speed arrow",c:"Cutting speed: bigger tool at the same rpm, longer edge-speed arrow.",go:["lab","cam-feeds-speeds-1"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
