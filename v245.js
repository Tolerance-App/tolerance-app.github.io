/* ===== v245 (2026-12-07): overnight demo upgrades, batch 4: centroid of a shape, car on a banked curve, aliasing in time =====
   Seth: "Find and beef up some of the worst demos ... Make them high quality." Ranked in design/demos-overnight/RANKING.md.
   Both are rewrites of parts of the demos' own SVG (POSTDX from v243), so numbers, arrows and labels stay as they were.
   1. st-centroid: shaded plate with one gradient across the whole shape, a drilled hole with a bevel, dashed guides from
      the centroid to the axes and a pin under it (the shape balances there). Question figures (q) stay unmarked.
   2. ph-curve: asphalt with a centre line and a kerb, the road tilted by the bank angle, and a front-view car (body, glass,
      tyres, headlights) sitting on it; the force arrows are the demo's own.
   3. fold (PIC121 above the spectrum): the tone, its samples as stems and dots, and the lower-frequency wave the samples
      actually describe (exact through every sample), so aliasing is seen in time as well as in the spectrum. */
try{FB.ver="b245"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:["The centroid demo shows a shaded plate balanced on a pin at its centroid, the banked-curve demo draws a real road and a car, and the sampling demo shows the samples in time."]})}catch(e){}
try{TF48.unshift({b:"b245",k:"demos245",t:"Centroid, banked curve and sampling redrawn",c:"Same sliders and numbers. Try the plate with a hole and a 40 degree bank.",go:["lab","st-dl-2"]})}catch(e){}

/* ---------- 1. st-centroid ---------- */
POSTDX["st-centroid"]=function(svg,v){const re=/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.3"\/>/g,rs=[...svg.matchAll(re)];
 if(!rs.length)return null;
 const x0=Math.min(...rs.map(m=>+m[1])),x1=Math.max(...rs.map(m=>+m[1]+ +m[3])),y0=Math.min(...rs.map(m=>+m[2])),y1=Math.max(...rs.map(m=>+m[2]+ +m[4]));
 const gp=G119([[0,"color-mix(in srgb,var(--tx) 26%,var(--s2))"],[.5,"color-mix(in srgb,var(--tx) 16%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 8%,var(--s2))"]],x0,x0,y0,y1,1),gpin=G119([[0,hiDX("var(--mu)",35)],[1,loDX("var(--mu)",25)]],0,1,0,0);
 let g=`<defs>${gp.def}${gpin.def}</defs>`,out=svg;
 rs.forEach(m=>{g+=rDX(+m[1],+m[2],+m[3],+m[4],`url(#${gp.id})`,1,"var(--mu)",1.1)+pDX(`M${+m[1]+1} ${+m[2]+1.2}h${+m[3]-2}`,"none","#fff",1,' opacity=".22"');out=out.replace(m[0],"")});
 /* seams between parts: cover the shared edge so the plate reads as one piece */
 const hm=out.match(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" style="fill:var\(--s1\);stroke:var\(--mu\);stroke-width:1\.3"\/>/);
 let hole="";if(hm){out=out.replace(hm[0],"");hole=cDX(+hm[1],+hm[2],+hm[3]+1.6,"none","color-mix(in srgb,var(--tx) 40%,var(--s2))",1.6)+cDX(+hm[1],+hm[2],+hm[3],"#0b0e13","var(--fa)",1)+cDX(+hm[1],+hm[2]+.8,+hm[3]-2,"none","#fff",.7).replace("/>",' opacity=".12"/>')}
 /* the centroid dot is drawn by the demo at r=5.5; read it to place the guides and the pin */
 const cm=out.match(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="5\.5" style="fill:var\(--orange\)/);
 let guide="";if(cm&&!v.q){const cx=+cm[1],cy=+cm[2];
  guide=pDX(`M${cx} ${cy}V${y1}`,"none","var(--orange)",1,' stroke-dasharray="3 3" opacity=".8"')+pDX(`M${cx} ${cy}H${x0-8}`,"none","var(--orange)",1,' stroke-dasharray="3 3" opacity=".8"')+
   pDX(`M${cx} ${y1+0.5}l-6 8h12z`,`url(#${gpin.id})`,"var(--fa)",1,' stroke-linejoin="round"')}
 out=out.replace(/^<svg[^>]*>/,mm=>mm+g+hole);
 /* guides go above the plate but below the centroid dot: insert before the dot */
 if(cm)out=out.replace(cm[0],guide+cm[0]);
 return out};

/* ---------- 2. ph-curve ---------- */
POSTDX["ph-curve"]=function(svg,v){const rm=svg.match(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)L([\d.-]+) 220L([\d.-]+) 220Z" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.5"\/>/),
  cm=svg.match(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)Z" style="fill:var\(--blue\);stroke:none"\/>/),
  dots=[...svg.matchAll(/<circle cx="[\d.-]+" cy="[\d.-]+" r="4" style="fill:var\(--mu\);stroke:[^"]*"\/>/g)];
 if(!rm||!cm)return null;
 const th=+v.th*Math.PI/180,ux=Math.cos(th),uy=-Math.sin(th),nx=-Math.sin(th),ny=-Math.cos(th),px=160,py=150,Lr=150;
 const ga=G119([[0,"color-mix(in srgb,var(--tx) 22%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 6%,var(--s2))"]],0,0,0,1),gc=G119([[0,hiDX("var(--blue)",32)],[.55,"var(--blue)"],[1,loDX("var(--blue)",36)]],0,0,0,1);
 const P=(a,b)=>[px+a*ux+b*nx,py+a*uy+b*ny],pt=q=>q.map(z=>z.toFixed(1)).join(" ");
 let g=`<defs>${ga.def}${gc.def}</defs>`;
 /* road slab with a kerb on the high side and dashed centre line */
 g+=pDX(`M${px-Lr*ux} ${py-Lr*uy}L${px+Lr*ux} ${py+Lr*uy}L${px+Lr*ux} 220L${px-Lr*ux} 220Z`,`url(#${ga.id})`,"var(--mu)",1.5,' stroke-linejoin="round"');
 g+=pDX(`M${pt(P(-Lr,0))}L${pt(P(Lr,0))}`,"none",hiDX("var(--mu)",25),2.4)+pDX(`M${pt(P(-Lr+6,-5))}L${pt(P(Lr-6,-5))}`,"none","color-mix(in srgb,var(--tx) 10%,transparent)",.8);
 /* car, front view, tilted with the road */
 const body=(pts,fill,stroke,sw)=>pDX("M"+pts.map(q=>pt(P(q[0],q[1]))).join("L")+"Z",fill,stroke,sw,' stroke-linejoin="round"');
 g+=shadowDX(px,py+1,36,2,.35).replace("/>",` transform="rotate(${(-Math.sin(th)*180/Math.PI).toFixed(1)} ${px} ${py})"/>`);
 g+=body([[-32,8],[32,8],[33,18],[28,26],[-28,26],[-33,18]],`url(#${gc.id})`,loDX("var(--blue)",45),1);
 g+=body([[-22,26],[-18,40],[18,40],[22,26]],hiDX("var(--blue)",5),loDX("var(--blue)",45),1)+body([[-19,28],[-16,38],[16,38],[19,28]],"#0b0e13","none",0).replace("/>",' opacity=".8"/>');
 g+=body([[-30,12],[-22,12],[-22,16],[-30,16]],"#ffe9a8","none",0)+body([[22,12],[30,12],[30,16],[22,16]],"#ffe9a8","none",0)+body([[-14,9],[14,9],[14,12],[-14,12]],"#0b0e13","none",0).replace("/>",' opacity=".55"/>');
 [-22,22].forEach(a=>{const c=P(a,8);g+=cDX(c[0],c[1],8.5,"#141922","var(--fa)",1)+cDX(c[0],c[1],4,"color-mix(in srgb,var(--tx) 28%,var(--s2))")+cDX(c[0],c[1],1.4,"#0b0e13")});
 let out=svg.replace(rm[0],"").replace(cm[0],"");dots.forEach(d=>{out=out.replace(d[0],"")});
 return out.replace(/^<svg[^>]*>/,mm=>mm+g)};

/* ---------- 3. fold: the samples in time, above the spectrum ---------- */
PIC121.fold=function(v){const f=+v.f,fs=+v.fs,fc=+v.fc,o=+v.o,H=1/Math.sqrt(1+Math.pow(f/fc,2*o)),amp=34*Math.max(H,.03),N=12,x0=18,x1=290,W=x1-x0,cy=54,ph=.9,
  d=f-fs*Math.round(f/fs),al=f>fs/2+1e-9,X=t=>x0+t/(N/fs)*W,tone=t=>cy-amp*Math.sin(2*Math.PI*f*t+ph),back=t=>cy-amp*Math.sin(2*Math.PI*d*t+ph);
 let g=rDX(x0-4,14,W+8,80,mixDX("var(--tx)",4,"var(--s2)"),5,"var(--line)",.8)+pDX(`M${x0-4} ${cy}H${x1+4}`,"none","var(--line)",1);
 const line=(fn,c,sw,dash,op)=>{let q="";for(let i=0;i<=420;i++){const t=N/fs*i/420;q+=(i?"L":"M")+X(t).toFixed(1)+" "+fn(t).toFixed(1)}return pDX(q,"none",c,sw,(dash?` stroke-dasharray="${dash}"`:"")+(op?` opacity="${op}"`:""))};
 if(f*N/fs<=26)g+=line(tone,"var(--blue)",1.6);else g+=rDX(x0,cy-amp,W,2*amp,mixDX("var(--blue)",22),0,"var(--blue)",.8);
 if(al)g+=line(back,"var(--orange)",2,"5 3");
 for(let k=0;k<=N;k++){const t=k/fs,x=X(t),y=tone(t);g+=pDX(`M${x.toFixed(1)} ${cy}V${y.toFixed(1)}`,"none","var(--mu)",1)+cDX(x,y,3,"var(--tx)","var(--bg)",.8)}
 g+=cDX(24,8,3,"var(--blue)")+tDX(30,11,"tone","start","var(--blue)",9)+cDX(72,8,3,"var(--tx)")+tDX(78,11,"samples","start","var(--tx)",9)+(al?cDX(134,8,3,"var(--orange)")+tDX(140,11,"what the samples say","start","var(--orange)",9):cDX(134,8,3,"var(--ok)")+tDX(140,11,"samples keep the tone","start","var(--ok)",9));
 g+=tDX(x1,106,"one sample every "+nDX(1000/fs,fs>=20?0:fs>=5?0:0)+" µs","end","var(--mu)",9,1);
 return {g,h:112,css:""}};

instPostDX();
