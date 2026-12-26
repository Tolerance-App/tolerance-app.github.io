/* ===== Mechanics of materials demos: bending (unit "be", 2026-12-06) =====
   Positive moment sags the beam (bottom fibres in tension), as in Statics. mm, kN, kN·m, MPa.
   Hand checks: rectangle 50×100: I = 50·100³/12 = 4.167e6, S = I/50 = 83 333, Q(NA) = 50·50·25 = 62 500.
   I-section, flanges 80×10, web 10×140, 160 deep: I = (80·160³ − 70·140³)/12 = 11.30e6, S = I/80 = 141 250,
   Q(NA) = 80·10·75 + 10·70·35 = 84 500, area 3000.
   mo-bend       Simply supported beam, centre load: linear σ across the section.
   mo-section    Four shapes with the same 3000 mm² area: I, S and the stress.
   mo-shear      Shear stress profile τ = VQ/(It) beside the section.
   mo-composite  Timber with a steel plate on the bottom, top or middle: transformed section and neutral axis. */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const rect=(x,y,w,h,fill,stroke,dash)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" style="fill:${fill||"var(--s2)"};stroke:${stroke||"var(--mu)"};stroke-width:1.2"${dash?` stroke-dasharray="${dash}"`:""}/>`;
const support=(x,y)=>`<path d="M${x} ${y}l-7 11h14z" style="fill:var(--mu);stroke:none"/>`;
const poly=(pts,c)=>`<path d="M${pts.map(p=>f1(p[0])+" "+f1(p[1])).join("L")}Z" style="fill:${c};fill-opacity:.25;stroke:${c};stroke-width:1.8"/>`;
/* the I-section as outline path, centred on (cx,cy), scale k px/mm */
const ibeam=(cx,cy,k,fill)=>{const P=[[-40,-80],[40,-80],[40,-70],[5,-70],[5,70],[40,70],[40,80],[-40,80],[-40,70],[-5,70],[-5,-70],[-40,-70]];return `<path d="M${P.map(p=>f1(cx+p[0]*k)+" "+f1(cy+p[1]*k)).join("L")}Z" style="fill:${fill||"var(--s2)"};stroke:var(--mu);stroke-width:1.2"/>`};

/* ---------- mo-bend ---------- */
function bend(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Centre load P",1,20,1,cfg.P)+slider("L","Span L",1,4,.5,cfg.L)+slider("b","Section width b",30,100,10,cfg.b)+slider("h","Section depth h",60,200,10,cfg.h),
 ro:()=>rof([["Largest moment M = P·L/4","M"],["Second moment I","I"],["Largest bending stress","s"]]),
 run(v){const M=v.P*v.L/4,I=v.b*v.h**3/12,s=M*1e6*v.h/2/I,x0=28,x1=272,mid=150,y=64,sag=Math.min(16,s*.25);
  let g=note("simply supported beam, load at midspan");
  let top="",bot="";for(let k=0;k<=24;k++){const u=k/24,x=x0+(x1-x0)*u,d=sag*Math.sin(Math.PI*u);top+=(k?"L":"M")+f1(x)+" "+f1(y-6+d);bot="L"+f1(x)+" "+f1(y+6+d)+bot}
  g+=`<path d="${top}${bot}Z" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.2"/>`+support(x0,y+6)+support(x1,y+6);
  g+=Ar(mid,26,mid,y-8+sag,"var(--orange)",3)+T(mid+8,34,v.P+" kN",{a:"start",fs:11,w:700,c:"var(--orange)"})+T(mid,y+44,"L = "+fx(v.L,1)+" m",{fs:11,w:700});
  if(v.q){g+=rect(116,126,v.b*.5,v.h*.4)+T(180,150,"b = "+v.b+" mm",{a:"start",fs:11,w:700})+T(180,170,"h = "+v.h+" mm",{a:"start",fs:11,w:700});
   return {svg:`<svg viewBox="0 0 300 216">${g}</svg>`,lab:{},out:{}}}
  const k=Math.min(.5,92/v.h),cy=172,hh=v.h*k/2,bw=v.b*k,sx=62,ax=190,W=Math.min(66,14+s*.8);
  g+=T(4,124,"section at midspan",{a:"start",fs:10,w:700,c:"var(--mu)"});
  g+=rect(sx-bw/2,cy-hh,bw,2*hh)+Ln(sx-bw/2-6,cy,sx+bw/2+6,cy,"var(--ok)",1.4,"5 3");
  g+=Ln(ax,cy-hh,ax,cy+hh,"var(--mu)",1.4)+poly([[ax,cy],[ax-W,cy-hh],[ax,cy-hh]],"var(--orange)")+poly([[ax,cy],[ax+W,cy+hh],[ax,cy+hh]],"var(--blue)");
  g+=T(ax+8,cy-hh+11,"compression",{a:"start",fs:10.5,w:700,c:"var(--orange)"})+T(ax-8,cy+hh-3,"tension",{a:"end",fs:10.5,w:700,c:"var(--blue)"});
  g+=T(296,cy+hh+18,"σ_max = "+fx(s)+" MPa",{a:"end",fs:12,w:700,c:"var(--blue)"})+T(4,cy+hh+18,"neutral axis (dashed)",{a:"start",fs:10,c:"var(--ok)"});
  return {svg:`<svg viewBox="0 0 300 244">${g}</svg>`,lab:{P:v.P+" kN",L:fx(v.L,1)+" m",b:v.b+" mm",h:v.h+" mm"},
   out:{M:fx(M,2)+" kN·m",I:fx(I/1e6,2)+"×10⁶ mm⁴",s:fx(s)+" MPa"}}}}}

/* ---------- mo-section ---------- */
const SH={1:["flat 100 × 30",100*30**3/12,15],2:["upright 30 × 100",30*100**3/12,50],3:["square tube, 90 mm",(90**4-(8100-3000)**2)/12,45],4:["I-section, 160 deep",11.3e6,80]};
function section(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sh","Shape (all 3000 mm²)",[[1,"Flat"],[2,"Upright"],[3,"Tube"],[4,"I-beam"]],cfg.sh)+slider("M","Bending moment M",.5,5,.5,cfg.M),
 ro:()=>rof([["Second moment I","I"],["Section modulus S = I/c","S"],["Stress σ = M/S","s"]]),
 run(v){const [nm,I,c]=SH[v.sh],S=I/c,s=v.M*1e6/S,cx=88,cy=108,k=.9;
  let g=note(nm+" · same area");
  if(v.sh==1)g+=rect(cx-45,cy-13.5,90,27);else if(v.sh==2)g+=rect(cx-13.5,cy-45,27,90);
  else if(v.sh==3){const i=Math.sqrt(8100-3000)*k;g+=rect(cx-40.5,cy-40.5,81,81)+rect(cx-i/2,cy-i/2,i,i,"var(--s1)")}else g+=ibeam(cx,cy,.8);
  g+=Ln(cx-58,cy,cx+58,cy,"var(--ok)",1.4,"5 3");
  g+=T(160,78,"M = "+fx(v.M,1)+" kN·m",{a:"start",fs:11.5,w:700,c:"var(--orange)"});
  if(v.q)return {svg:`<svg viewBox="0 0 300 184">${g}</svg>`,lab:{},out:{}};
  g+=T(160,104,"S = "+fx(S/1000,0)+"×10³ mm³",{a:"start",fs:11.5,w:700})+T(160,130,"σ = "+fx(s)+" MPa",{a:"start",fs:13,w:700,c:"var(--blue)"});
  const W=270*S/141250;g+=T(14,190,"S compared with the I-beam",{a:"start",fs:10,c:"var(--mu)",w:700})+rect(14,196,270,9,"var(--s2)","var(--s2)")+rect(14,196,W,9,"var(--blue)","var(--blue)");
  return {svg:`<svg viewBox="0 0 300 214">${g}</svg>`,lab:{M:fx(v.M,1)+" kN·m"},
   out:{I:fx(I/1e6,2)+"×10⁶ mm⁴",S:fx(S/1000,1)+"×10³ mm³",s:fx(s)+" MPa"}}}}}

/* ---------- mo-shear ---------- */
function shear(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("sh","Section",[[1,"Rectangle 50×100"],[2,"I-section 160 deep"]],cfg.sh)+slider("V","Shear force V",5,40,1,cfg.V),
 ro:()=>rof([["Largest τ (at the neutral axis)","tm"],["Average τ = V/A","av"],["Ratio largest ÷ average","r"]]),
 run(v){const rectS=v.sh==1,c=rectS?50:80,I=rectS?50*100**3/12:11.3e6,A=rectS?5000:3000;
  const tau=y=>{const a=Math.abs(y);if(rectS)return v.V*1000*50*(2500-a*a)/2/(I*50);
   if(a>69.9999)return v.V*1000*80*(6400-a*a)/2/(I*80);return v.V*1000*(80*10*75+10*(4900-a*a)/2)/(I*10)};
  const tm=tau(0),cy=122,k=rectS?1.5:.95,sx=56,ax=150,W=Math.min(110,100*tm/(rectS?12:34));
  let g=note(rectS?"rectangle 50 × 100 mm":"I-section: flanges 80 × 10, web 10");
  g+=rectS?rect(sx-37,cy-75,75,150):ibeam(sx,cy,.95);
  g+=Ln(sx-45,cy,sx+45,cy,"var(--ok)",1.4,"5 3");
  g+=T(sx,cy+95,"V = "+v.V+" kN",{fs:11.5,w:700,c:"var(--orange)"});
  if(v.q)return {svg:`<svg viewBox="0 0 300 228">${g}</svg>`,lab:{},out:{}};
  const pts=[[ax,cy-c*k]];const ys=rectS?[...Array(21)].map((_,i)=>-50+5*i):[-80,-75,-70,-69.999,-52,-35,-17,0,17,35,52,69.999,70,75,80];
  ys.forEach(y=>pts.push([ax+W*tau(y)/tm,cy+y*k]));pts.push([ax,cy+c*k]);
  g+=Ln(ax,cy-c*k,ax,cy+c*k,"var(--mu)",1.4)+poly(pts,"var(--blue)");
  g+=T(ax+8,cy-c*k-8,"τ = VQ/(It)",{a:"start",fs:10.5,w:700,c:"var(--mu)"})+T(ax,cy+95,"peak "+fx(tm)+" MPa",{a:"start",fs:12,w:700,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 228">${g}</svg>`,lab:{V:v.V+" kN"},out:{tm:fx(tm,2)+" MPa",av:fx(v.V*1000/A,2)+" MPa",r:fx(tm/(v.V*1000/A),2)+"×"}}}}}

/* ---------- mo-composite: timber 100 × 200 (E 11 GPa) and a steel plate 100 × t (E 200 GPa) ---------- */
function comp(t,pos,Mk){const n=200/11,At=20000,Ap=n*100*t,yt=100+(pos==1?t:0),yp=pos==1?t/2:pos==2?200+t/2:100,H=200+(pos==3?0:t);
 const yb=(At*yt+Ap*yp)/(At+Ap),I=100*200**3/12+At*(yt-yb)**2+n*100*t**3/12+Ap*(yp-yb)**2,M=Mk*1e6;
 const tb=pos==1?t:0,tt=pos==2?200:H,sTim=M*Math.max(Math.abs(tb-yb),Math.abs(tt-yb))/I,sSt=t?n*M*Math.max(Math.abs(yp-t/2-yb),Math.abs(yp+t/2-yb))/I:0;
 return {n,yb,I,H,sTim,sSt,yp}}
function composite(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("pos","Steel plate",[[1,"Bottom"],[2,"Top"],[3,"Middle"]],cfg.pos)+slider("t","Plate thickness t",0,10,1,cfg.t)+slider("M","Sagging moment M",2,20,1,cfg.M),
 ro:()=>rof([["Neutral axis above the bottom","y"],["Transformed I (as timber)","I"],["Largest stress in the timber","st"],["Largest stress in the steel","ss"]]),
 run(v){const r=comp(v.t,v.pos,v.M),k=.7,base=198,x=60,w=50,pt=Math.max(v.t?3:0,v.t*k),yy=y=>base-y*k;
  let g=note("timber 100×200, steel plate 100 × t");
  const tb=v.pos==1?v.t:0;g+=rect(x,yy(tb+200),w,200*k,"color-mix(in srgb,var(--orange) 25%,var(--s2))");
  if(v.t)g+=rect(x,yy(r.yp)-pt/2,w,pt,"var(--blue)","var(--blue)");
  g+=T(x-8,yy(tb+100),"timber",{a:"end",fs:10.5,w:700,c:"var(--mu)"});
  g+=T(150,40,"M = "+v.M+" kN·m",{a:"start",fs:11.5,w:700,c:"var(--orange)"});
  if(v.q){g+=T(150,66,"plate "+v.t+" mm, "+["on the bottom","on top","at mid-depth"][v.pos-1],{a:"start",fs:11,w:700});return {svg:`<svg viewBox="0 0 300 214">${g}</svg>`,lab:{},out:{}}}
  g+=Ln(x-10,yy(r.yb),x+w+14,yy(r.yb),"var(--ok)",2,"5 3")+T(x+w+18,yy(r.yb)+4,"NA "+fx(r.yb,0)+" mm up",{a:"start",fs:11,w:700,c:"var(--ok)"});
  /* transformed outline: the plate made n times wider (width capped for the screen) */
  if(v.t)g+=T(150,66,"plate counts as timber",{a:"start",fs:10.5,c:"var(--mu)"})+T(150,80,fx(r.n,1)+" × wider",{a:"start",fs:10.5,w:700,c:"var(--blue)"});
  g+=T(296,172,"timber "+fx(r.sTim,1)+" MPa",{a:"end",fs:12,w:700,c:"var(--orange)"})+T(296,192,v.t?"steel "+fx(r.sSt,1)+" MPa":"no steel",{a:"end",fs:12,w:700,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 214">${g}</svg>`,lab:{t:v.t+" mm",M:v.M+" kN·m"},
   out:{y:fx(r.yb,1)+" mm",I:fx(r.I/1e6,1)+"×10⁶ mm⁴",st:fx(r.sTim,1)+" MPa",ss:fx(r.sSt,1)+" MPa"}}}}}

Object.assign(DEMOS,{
 "mo-bend":bend({title:"Stress across a bent beam",P:4,L:2,b:50,h:100,
  hint:"Stress is zero on the neutral axis and largest at the two faces. This beam sags, so the bottom stretches and the top squashes. Doubling the depth quarters the stress; doubling the width only halves it."}),
 "mo-section":section({title:"Same area, different shape",sh:1,M:2,
  hint:"Turn the plank on edge and S grows about 3.3 times. Move the material out to flanges, away from the neutral axis, and it climbs again, all with the same 3000 mm² of steel."}),
 "mo-shear":shear({title:"Shear stress profile",sh:1,V:10,
  hint:"Shear stress is zero at the top and bottom faces and peaks at the neutral axis, the opposite of bending stress. Switch to the I-section: the thin web carries nearly all of it."}),
 "mo-composite":composite({title:"Timber with a steel plate",pos:1,t:6,M:10,
  hint:"Steel is about 18 times stiffer than this timber, so a thin plate counts as a very wide strip of wood. Put it at the bottom or top and I roughly doubles. Put it at mid-depth and it does almost nothing."})
});
})();
