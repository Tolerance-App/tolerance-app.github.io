/* ===== v244 (2026-12-06): overnight demo upgrades, batch 3: beam deflection, heated bar between walls, twisted shaft =====
   Seth: "Find and beef up some of the worst demos ... More detailed and interesting." Same controls, ranges, maths and
   readouts as the mechanics-of-materials demos; only the pictures change (ranked in design/demos-overnight/RANKING.md).
   1. mo-deflect (PIC121 full redraw, same Y(x) curves as mom/demos-deflect.js): a steel beam of true relative depth
      (depth h shown in the drawing), shaded, with the undeflected outline dashed, hatched wall or pin and roller
      supports, point or distributed load arrows, a dimension line for L, and the largest deflection marked by an arrow.
   2. mo-thermal (POSTDX): hatched concrete walls, a shaded bar that glows with its temperature, heat shimmer rising from
      it, and a thermometer filling with ΔT.
   3. mo-twist (POSTDX): hatched wall, a shaded cylindrical shaft with a collar at the loaded end (the helical lines that
      show the twist are the demo's own), and a shaded disc for the end view.
   Uses POSTDX / instPostDX from v243 and the DX helpers from v241. */
try{FB.ver="b244"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["Beam deflection, the heated bar between two walls and the twisted shaft have better pictures: shaded steel, hatched walls, a thermometer and supports."]})}catch(e){}
try{TF48.unshift({b:"b244",k:"demos244",t:"Beam, heated bar and shaft redrawn",c:"Mechanics of materials demos: same numbers, new pictures. Check the beam at 4 m and 200 mm deep, and the bar at 80 K.",go:["lab","mo-de-1"]})}catch(e){}

/* hatched wall: x,y,w,h; the face towards the part is at the right when dir>0 */
const wallDX=(x,y,w,h)=>{const cp="wlDX"+(++N119),gw=G119([[0,"color-mix(in srgb,var(--tx) 20%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 10%,var(--s2))"]],0,1,0,0);let s=`<defs>${gw.def}<clipPath id="${cp}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>${rDX(x,y,w,h,`url(#${gw.id})`,0)}<g clip-path="url(#${cp})">`;
 for(let k=-h;k<w+h;k+=6)s+=pDX(`M${x+k} ${y+h}l${h} ${-h}`,"none","color-mix(in srgb,var(--tx) 28%,transparent)",.9);return s+`</g>`+rDX(x,y,w,h,"none",0,"var(--fa)",1)};

/* ---------- 1. mo-deflect ---------- */
PIC121["mo-deflect"]=function(v){const E=2e5,k=+v.k,L=+v.L*1000,hh=+v.h,I=50*hh**3/12,EI=E*I,load=k==3?+v.F:+v.F*1000,fx=(x,d)=>H85.n(x,d==null?1:d),
 Y={1:(x,P,L,EI)=>P*x*x*(3*L-x)/(6*EI),2:(x,P,L,EI)=>{const s=x<=L/2?x:L-x;return P*s*(3*L*L-4*s*s)/(48*EI)},3:(x,w,L,EI)=>w*x*(L**3-2*L*x*x+x**3)/(24*EI)};
 const xm=k==1?L:L/2,d=Y[k](xm,load,L,EI),x0=40,x1=40+v.L*60,y0=74,S=Math.min(60,d*5),t=8+hh*.09;
 const NM={1:"cantilever, load at the tip",2:"simply supported, centre load",3:"simply supported, uniform load"};
 const gs=G119([[0,hiDX("var(--blue)",30)],[.5,"var(--blue)"],[1,loDX("var(--blue)",35)]],0,0,0,1);
 let g=`<defs>${gs.def}</defs>`+tDX(4,12,NM[k]+" · steel","start","var(--mu)",10);
 const off=u=>S*Y[k](u*L,load,L,EI)/d;
 /* ground / supports */
 if(k==1)g+=wallDX(x0-12,y0-30,12,t+60);
 else{const tri=(x,roller)=>pDX(`M${x} ${y0+t}l-9 13h18z`,mixDX("var(--tx)",20,"var(--s2)"),"var(--fa)",1.1,' stroke-linejoin="round"')+(roller?cDX(x-4,y0+t+16.5,2.2,"var(--fa)")+cDX(x+4,y0+t+16.5,2.2,"var(--fa)"):rDX(x-12,y0+t+13,24,3,"var(--fa)",1));g+=tri(x0,0)+tri(x1,1)}
 /* undeflected outline and the deflected beam as a shaded band of depth t */
 g+=rDX(x0,y0,x1-x0,t,"none",1,"var(--mu)",1).replace("/>",' stroke-dasharray="4 3"/>');
 let top="",bot="";for(let i=0;i<=48;i++){const u=i/48,x=x0+(x1-x0)*u,o=off(u);top+=(i?"L":"M")+x.toFixed(1)+" "+(y0+o).toFixed(1);bot=`L${x.toFixed(1)} ${(y0+t+o).toFixed(1)}`+bot}
 g+=pDX(top+bot+"Z",`url(#${gs.id})`,loDX("var(--blue)",45),1.1,' stroke-linejoin="round"')+pDX(top,"none",hiDX("var(--blue)",55),1.2,' opacity=".7"');
 /* loads */
 const orange="var(--orange)";
 if(k==1)g+=H85.a(x1,y0-40,x1,y0-3,orange,3)+tDX(x1>230?x1-8:x1+8,y0-28,v.F+" kN",x1>230?"end":"start",orange,11);
 else if(k==2)g+=H85.a((x0+x1)/2,y0-40,(x0+x1)/2,y0-3,orange,3)+tDX((x0+x1)/2+9,y0-28,v.F+" kN","start",orange,11);
 else{g+=pDX(`M${x0} ${y0-20}H${x1}`,"none",orange,1.6);for(let i=0;i<=8;i++){const x=x0+(x1-x0)*i/8;g+=H85.a(x,y0-20,x,y0-4+off(i/8)*0,orange,1.6)}g+=tDX(x1,y0-26,v.F+" kN/m","end",orange,11)}
 /* deflection mark: undeflected underside to deflected underside at the largest point */
 const xx=k==1?x1-3:(x0+x1)/2,yb=y0+t;
 g+=pDX(`M${xx} ${yb}V${(yb+S).toFixed(1)}`,"none","var(--bad)",1.6)+(S>5?`<path d="M${xx} ${(yb+S).toFixed(1)}l-3 -6h6z" fill="var(--bad)" stroke="none"/>`:"")+pDX(`M${xx-5} ${yb}h10`,"none","var(--bad)",1);
 /* dimension of L */
 const yd=Math.max(y0+t+S+30,y0+t+44);
 g+=pDX(`M${x0} ${yd}H${x1}M${x0} ${yd-4}v8M${x1} ${yd-4}v8`,"none","var(--mu)",1.1)+tDX((x0+x1)/2,yd+13,"L = "+fx(v.L,1)+" m · section 50 × "+hh+" mm","middle","currentColor",10.5);
 if(!v.q){const sg=(k==1?load*L:k==2?load*L/4:load*L*L/8)*hh/2/I;
  g+=tDX(x0,yd+33,"max deflection "+fx(d,2)+" mm","start","var(--blue)",12.5);
  if(d>L/50||sg>250)g+=tDX(x0,yd+49,"outside small, elastic range","start","var(--orange)",11)}
 const H=v.q?yd+22:Math.round(yd+((d>L/50||(k==1?load*L:k==2?load*L/4:load*L*L/8)*hh/2/I>250)?58:42));
 return {full:`<svg viewBox="0 0 300 ${H}">`,g,css:""}};

/* ---------- 2. mo-thermal ---------- */
POSTDX["mo-thermal"]=function(svg,v){const wl=svg.match(/<rect x="(\d+)" y="(\d+)" width="8" height="64" style="fill:var\(--mu\);stroke:none"\/>/g),
  bm=svg.match(/<rect x="34\.0" y="54\.0" width="([\d.]+)" height="24\.0" rx="2" style="fill:(color-mix\([^;]*\));stroke:var\(--mu\);stroke-width:1\.2"\/>/);
 if(!wl||wl.length<2||!bm)return null;
 const dT=+v.dT,hot=Math.min(1,dT/80),bw=+bm[1],gm=G119([[0,"#fff",.42],[.35,"#fff",.06],[.8,"#000",.0],[1,"#000",.32]],0,0,0,1);
 const Kh=K122("0%{transform:translateY(0);opacity:0}25%{opacity:.8}100%{transform:translateY(-12px);opacity:0}");
 let g=`<defs>${gm.def}<style>${Kh.css}</style></defs>`;
 wl.forEach((m,i)=>{const mm=m.match(/x="(\d+)" y="(\d+)"/),x=+mm[1];g+=wallDX(i==0?x-8:x,+mm[2],16,64)});
 /* glowing bar */
 g+=rDX(34,54,bw,24,bm[2],2,"var(--mu)",1.2)+rDX(34,54,bw,24,`url(#${gm.id})`,2)+pDX(`M36 60h${bw-4}`,"none","#fff",1,' opacity=".25"');
 if(hot>.05)for(let i=0;i<6;i++){const x=48+i*(bw-30)/5;g+=`<path class="m119" d="M${x.toFixed(1)} 52q3 -3 0 -6t0 -6" fill="none" stroke="var(--orange)" stroke-width="1.2" opacity="0" style="animation:${Kh.nm} ${(2.2+i%3*.5).toFixed(1)}s ease-out ${(ph122(3)-i*.45).toFixed(2)}s infinite"/>`}
 /* thermometer */
 const tx=286,ty0=26,th=52,fill=th*hot;
 g+=rDX(tx-4,ty0,8,th,mixDX("var(--tx)",8,"var(--s2)"),4,"var(--fa)",1)+rDX(tx-2.4,ty0+th-fill,4.8,fill,"var(--bad)",2.4)+cDX(tx,ty0+th+5,7,"var(--bad)","var(--fa)",1);
 return svg.replace(wl[0],"").replace(wl[1],"").replace(bm[0],"").replace(/^<svg[^>]*>/,mm=>mm+g)};

/* ---------- 3. mo-twist ---------- */
POSTDX["mo-twist"]=function(svg){const wm=svg.match(/<rect x="26" y="26" width="8" height="60" style="fill:var\(--mu\);stroke:none"\/>/),
  sm=svg.match(/<rect x="34" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.2"\/>/),
  dm=svg.match(/<circle cx="150\.0" cy="168\.0" r="46\.0" style="fill:var\(--s2\);stroke:var\(--mu\);stroke-width:1\.4"\/>/);
 if(!wm||!sm)return null;
 const sy=+sm[1],sw=+sm[2],sh=+sm[3],gcyl=G119([[0,hiDX("var(--mu)",35)],[.3,"color-mix(in srgb,var(--tx) 34%,var(--s2))"],[.7,"color-mix(in srgb,var(--tx) 14%,var(--s2))"],[1,loDX("var(--mu)",20)]],0,0,0,1),gd=R119([[0,"color-mix(in srgb,var(--tx) 26%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 8%,var(--s2))"]]);
 let g=`<defs>${gcyl.def}${gd.def}</defs>`+wallDX(16,26,18,60);
 g+=rDX(34,sy,sw,sh,`url(#${gcyl.id})`,0,"var(--mu)",1.2)+rDX(34+sw,sy-3,7,sh+6,`url(#${gcyl.id})`,2,"var(--mu)",1.2)+pDX(`M${34+sw+3.5} ${sy-3}v${sh+6}`,"none","var(--fa)",.8);
 const out=svg.replace(wm[0],"").replace(sm[0],"").replace(dm?dm[0]:"","").replace(/^<svg[^>]*>/,mm=>mm+g);
 if(!dm)return out;
 /* end-view disc, shaded, with a bore line and quarter marks */
 const dg=cDX(150,168,46,`url(#${gd.id})`,"var(--mu)",1.4)+cDX(150,168,46-5,"none","color-mix(in srgb,var(--tx) 18%,transparent)",.8)+[0,90,180,270].map(a=>pDX(`M${(150+Math.sin(a*Math.PI/180)*40).toFixed(1)} ${(168-Math.cos(a*Math.PI/180)*40).toFixed(1)}L${(150+Math.sin(a*Math.PI/180)*46).toFixed(1)} ${(168-Math.cos(a*Math.PI/180)*46).toFixed(1)}`,"none","var(--fa)",1.2)).join("");
 return out.replace(/(<path d="M150\.0 168\.0L150\.0 122\.0")/,dg+"$1")};

instPostDX();
