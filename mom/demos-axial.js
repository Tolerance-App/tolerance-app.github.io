/* ===== Mechanics of materials demos: axial load (unit "ax", 2026-12-06) =====
   Course conventions: tension positive; lengths in mm, force in kN, stress in MPa (= N/mm²).
   Steel E = 200 GPa, α = 12e-6 /K. Aluminium 6061 E = 69 GPa, α = 23e-6 /K. Stretches are drawn exaggerated.
   mo-axial    A rod fixed at one end, pulled. Load, diameter, length, material → stress, strain, stretch.
   mo-stepped  Two-segment bar with a load at the step and one at the tip; internal force diagram and the stretches add.
   mo-indet    Steel and aluminium side by side under a rigid plate: equal stretch, load shared by stiffness.
   mo-walls    A bar between rigid walls with a load partway: the two wall reactions.
   mo-thermal  A bar heated toward a wall with a gap: free growth, contact, then stress. */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const MAT={1:["steel",200,12],2:["aluminium",69,23]};
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sb() in statics/demos-supports.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const wall=(x,y,h,side)=>`<rect x="${side>0?x:x-8}" y="${y}" width="8" height="${h}" style="fill:var(--mu);stroke:none"/>`;
const box=(x,y,w,h,fill)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(1,w))}" height="${f1(h)}" rx="2" style="fill:${fill||"var(--s2)"};stroke:var(--mu);stroke-width:1.2"/>`;
const ghost=(x,y,w,h,c)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(1,w))}" height="${f1(h)}" rx="2" style="fill:none;stroke:${c};stroke-width:1.4" stroke-dasharray="4 3"/>`;
const dim=(x1,x2,y,s)=>Ln(x1,y,x2,y,"var(--mu)",1)+Ln(x1,y-5,x1,y+5,"var(--mu)",1)+Ln(x2,y-5,x2,y+5,"var(--mu)",1)+T((x1+x2)/2,y+14,s,{fs:10.5,w:700,c:"var(--mu)"});

/* ---------- mo-axial ---------- */
function axial(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("P","Pulling load P",2,40,1,cfg.P)+slider("d","Rod diameter d",8,24,1,cfg.d)+slider("L","Length L",.5,2,.25,cfg.L)+pickc("m","Material",[[1,"Steel"],[2,"Aluminium"]],cfg.m),
 ro:()=>rof([["Area A","A"],["Stress σ = P/A","s"],["Strain ε = σ/E","e"],["Stretch δ = ε·L","dl"]]),
 run(v){const M=MAT[v.m],A=Math.PI*v.d*v.d/4,s=v.P*1000/A,e=s/(M[1]*1000),dl=e*v.L*1000;
  const x0=34,w=70+v.L*75,h=8+v.d*1.5,cy=70,ext=Math.min(34,dl*8),L=20+v.P*.7;
  let g=note(M[0]+" rod · stretch drawn exaggerated");
  g+=wall(x0,cy-34,68,-1)+box(x0,cy-h/2,w,h)+(ext>.5?ghost(x0,cy-h/2,w+ext,h,"var(--orange)"):"");
  const tip=x0+w+ext;g+=Ar(tip,cy,Math.min(292,tip+L),cy,"var(--orange)",3)+T(Math.min(270,tip+L/2),cy-h/2-8,v.P+" kN",{fs:11,w:700,c:"var(--orange)"});
  g+=dim(x0,x0+w,cy+h/2+14,"L = "+fx(v.L,2)+" m");
  if(v.q)g+=T(x0,cy+h/2+48,"d = "+v.d+" mm",{a:"start",fs:11,w:700});
  else g+=T(x0,cy+h/2+48,"σ = "+fx(s)+" MPa",{a:"start",fs:12,w:700,c:"var(--blue)"})+T(296,cy+h/2+48,"δ = "+fx(dl,2)+" mm",{a:"end",fs:12,w:700,c:"var(--orange)"});
  const hot=!v.q&&s>(v.m==1?250:276);if(hot)g+=T(x0,cy+h/2+66,"past yield: δ = PL/AE no longer holds",{a:"start",fs:10.5,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 ${f1(cy+h/2+(hot?74:58))}">${g}</svg>`,lab:{P:v.P+" kN",d:v.d+" mm",L:fx(v.L,2)+" m"},
   out:{A:fx(A)+" mm²",s:fx(s)+" MPa",e:fx(e*1e6,0)+" µε",dl:fx(dl,2)+" mm"}}}}}

/* ---------- mo-stepped: wall | segment 1 (500 mm, A1) | step B | segment 2 (400 mm, A2) | tip C ---------- */
function stepped(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("PB","Load at the step B (+ pulls right)",-40,40,5,cfg.PB)+slider("PC","Load at the tip C (+ pulls right)",-40,40,5,cfg.PC)+slider("A1","Area of the thick part A<sub>1</sub>",300,800,50,cfg.A1)+slider("A2","Area of the thin part A<sub>2</sub>",100,300,50,cfg.A2),
 ro:()=>rof([["Internal force next to the wall N<sub>1</sub>","n1"],["Internal force in the outer part N<sub>2</sub>","n2"],["Stretch of part 1","d1"],["Stretch of part 2","d2"],["Total stretch","dt"]]),
 run(v){const N2=v.PC,N1=v.PB+v.PC,d1=N1*1000*500/(v.A1*2e5),d2=N2*1000*400/(v.A2*2e5);
  const x0=30,xB=30+130,xC=xB+104,cy=62,h1=10+v.A1*.045,h2=10+v.A2*.045;
  let g=note("steel bar · tension positive");
  g+=wall(x0,cy-34,68,-1)+box(x0,cy-h1/2,130,h1)+box(xB,cy-h2/2,104,h2);
  /* load arrows: B above the bar, C on the tip */
  if(v.PB){const dir=v.PB>0?1:-1,L=14+Math.abs(v.PB)*.7;g+=Ar(xB-dir*L/2,cy-h1/2-8,xB+dir*L/2,cy-h1/2-8,"var(--orange)",3)+T(xB,cy-h1/2-16,Math.abs(v.PB)+" kN at B",{fs:10.5,w:700,c:"var(--orange)"})}
  if(v.PC){const dir=v.PC>0?1:-1,L=Math.min(26,10+Math.abs(v.PC)*.5);g+=Ar(dir>0?xC:xC+L,cy,dir>0?xC+L:xC,cy,"var(--orange)",3)+T(296,cy-h2/2-10,Math.abs(v.PC)+" kN at C",{a:"end",fs:10.5,w:700,c:"var(--orange)"})}
  g+=dim(x0,xB,cy+30,"500 mm")+dim(xB,xC,cy+30,"400 mm");
  if(v.q){g+=T((x0+xB)/2,cy+66,sb("A","1",10.5," = "+v.A1+" mm²"),{fs:10.5,w:700})+T((xB+xC)/2,cy+80,sb("A","2",10.5," = "+v.A2+" mm²"),{fs:10.5,w:700});
   return {svg:`<svg viewBox="0 0 300 150">${g}</svg>`,lab:{},out:{}}}
  const y0=180,S=.45;g+=T(4,122,"internal force N (kN)",{a:"start",fs:10,w:700,c:"var(--mu)"})+Ln(x0,y0,xC,y0,"var(--mu)",1.2);
  const seg=(a,b,N)=>{if(!N)return T((a+b)/2,y0-5,"0",{fs:11,w:700});const hh=Math.abs(N)*S,up=N>0;return `<rect x="${a}" y="${f1(up?y0-hh:y0)}" width="${b-a}" height="${f1(hh)}" style="fill:${up?"var(--blue)":"var(--orange)"};fill-opacity:.25;stroke:${up?"var(--blue)":"var(--orange)"};stroke-width:1.5"/>`+T((a+b)/2,up?y0-hh-5:y0+hh+13,(N>0?"+":"−")+Math.abs(N),{fs:11,w:700,c:up?"var(--blue)":"var(--orange)"})};
  g+=seg(x0,xB,N1)+seg(xB,xC,N2);
  g+=T(4,246,"total stretch = "+fx(d1+d2,3)+" mm",{a:"start",fs:11.5,w:700,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 254">${g}</svg>`,lab:{PB:fx(v.PB,0)+" kN",PC:fx(v.PC,0)+" kN",A1:v.A1+" mm²",A2:v.A2+" mm²"},
   out:{n1:fx(N1,0)+" kN",n2:fx(N2,0)+" kN",d1:fx(d1,3)+" mm",d2:fx(d2,3)+" mm",dt:fx(d1+d2,3)+" mm"}}}}}

/* ---------- mo-indet: steel + aluminium in parallel, 500 mm long, rigid plate ---------- */
function parallel(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("As","Steel area",100,800,100,cfg.As)+slider("Aa","Aluminium area",100,800,100,cfg.Aa)+slider("P","Total load P",20,200,10,cfg.P),
 ro:()=>rof([["Force in the steel","Fs"],["Force in the aluminium","Fa"],["Stresses (steel, Al)","s"],["Stretch (the same for both)","d"]]),
 run(v){const ks=200*v.As,ka=69*v.Aa,Fs=v.P*ks/(ks+ka),Fa=v.P-Fs,d=Fs*1000*500/(v.As*2e5);
  const top=30,bot=122,w1=8+v.As*.04,w2=8+v.Aa*.04,x1=100,x2=200;
  let g=note("both bars 500 mm · plate stays level");
  g+=`<rect x="60" y="${top-8}" width="180" height="8" style="fill:var(--mu);stroke:none"/>`;
  g+=box(x1-w1/2,top,w1,bot-top,"var(--s2)")+box(x2-w2/2,top,w2,bot-top,"var(--s2)");
  g+=`<rect x="70" y="${bot}" width="160" height="12" rx="3" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.2"/>`;
  g+=T(x1-w1/2-6,68,"steel",{a:"end",fs:11,w:700})+T(x1-w1/2-6,82,v.As+" mm²",{a:"end",fs:10,c:"var(--mu)"})+T(x2+w2/2+6,68,"aluminium",{a:"start",fs:11,w:700})+T(x2+w2/2+6,82,v.Aa+" mm²",{a:"start",fs:10,c:"var(--mu)"});
  g+=Ar(150,bot+12,150,bot+44,"var(--orange)",3)+T(158,bot+36,"P = "+v.P+" kN",{a:"start",fs:11,w:700,c:"var(--orange)"});
  if(v.q)return {svg:`<svg viewBox="0 0 300 172">${g}</svg>`,lab:{},out:{}};
  const bw=240,y=190;g+=T(30,y-6,"load share",{a:"start",fs:10,c:"var(--mu)",w:700});
  g+=`<rect x="30" y="${y}" width="${f1(bw*Fs/v.P)}" height="16" style="fill:var(--blue);stroke:none"/><rect x="${f1(30+bw*Fs/v.P)}" y="${y}" width="${f1(bw*Fa/v.P)}" height="16" style="fill:var(--orange);stroke:none"/>`;
  g+=T(30,y+32,"steel "+fx(Fs)+" kN",{a:"start",fs:11,w:700,c:"var(--blue)"})+T(270,y+32,"Al "+fx(Fa)+" kN",{a:"end",fs:11,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 230">${g}</svg>`,lab:{As:v.As+" mm²",Aa:v.Aa+" mm²",P:v.P+" kN"},
   out:{Fs:fx(Fs)+" kN",Fa:fx(Fa)+" kN",s:fx(Fs*1000/v.As)+", "+fx(Fa*1000/v.Aa)+" MPa",d:fx(d,3)+" mm"}}}}}

/* ---------- mo-walls: same bar everywhere, load P at a from the left wall, total 900 mm ---------- */
function walls(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("a","Load position a from the left wall",100,800,50,cfg.a)+slider("P","Load P (pushes right)",10,100,5,cfg.P),
 ro:()=>rof([["Left wall pulls back with","L"],["Right wall pushes back with","R"],["Part left of the load","n1"],["Part right of the load","n2"]]),
 run(v){const L=900,b=L-v.a,RL=v.P*b/L,RR=v.P*v.a/L,x0=34,x1=266,xc=x0+(x1-x0)*v.a/L,cy=68;
  let g=note("one bar between rigid walls");
  g+=wall(x0,cy-30,60,-1)+wall(x1,cy-30,60,1)+box(x0,cy-9,x1-x0,18);
  g+=Ar(xc-22,cy-22,xc+22,cy-22,"var(--orange)",3)+T(xc,cy-30,"P = "+v.P+" kN",{fs:11,w:700,c:"var(--orange)"})+Ln(xc,cy-18,xc,cy+9,"var(--orange)",1.2,"3 3");
  g+=dim(x0,xc,cy+26,"a = "+v.a+" mm")+dim(xc,x1,cy+26,b+" mm");
  if(v.q)return {svg:`<svg viewBox="0 0 300 112">${g}</svg>`,lab:{},out:{}};
  g+=T(x0,cy+66,"tension "+fx(RL)+" kN",{a:"start",fs:11.5,w:700,c:"var(--blue)"})+T(x1,cy+66,"compression "+fx(RR)+" kN",{a:"end",fs:11.5,w:700,c:"var(--orange)"});
  return {svg:`<svg viewBox="0 0 300 142">${g}</svg>`,lab:{a:v.a+" mm",P:v.P+" kN"},
   out:{L:fx(RL)+" kN",R:fx(RR)+" kN",n1:fx(RL)+" kN tension",n2:fx(RR)+" kN compression"}}}}}

/* ---------- mo-thermal ---------- */
function thermal(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("dT","Temperature rise ΔT",0,80,5,cfg.dT)+slider("gap","Gap before the right wall",0,2,.1,cfg.gap)+slider("L","Length L",1,4,.5,cfg.L)+pickc("m","Material",[[1,"Steel"],[2,"Aluminium"]],cfg.m),
 ro:()=>rof([["Free growth α·ΔT·L","f"],["Touches the wall at ΔT","c"],["Growth the wall blocks","b"],["Compressive stress","s"]]),
 run(v){const M=MAT[v.m],a=M[2]*1e-6,E=M[1]*1000,Lm=v.L*1000,free=a*v.dT*Lm,blocked=Math.max(0,free-v.gap),s=E*blocked/Lm,tc=v.gap/(a*Lm);
  const x0=34,w=190,K=18,xw=x0+w+v.gap*K,grow=Math.min(free,v.gap)*K,cy=66,hot=Math.min(1,v.dT/80);
  let g=note(M[0]+" bar · growth drawn exaggerated");
  g+=wall(x0,cy-32,64,-1)+wall(xw,cy-32,64,1)+box(x0,cy-12,w+grow,24,`color-mix(in srgb,var(--orange) ${Math.round(hot*60)}%,var(--s2))`);
  if(free>v.gap+.001&&!v.q)g+=ghost(x0,cy-12,w+Math.min(free*K,262-x0-w),24,"var(--orange)");
  g+=dim(x0,x0+w,cy+30,"L = "+fx(v.L,1)+" m");
  if(v.gap>0)g+=T(xw,cy-40,"gap "+fx(v.gap,1)+" mm",{a:"end",fs:10.5,w:700,c:"var(--mu)"});
  g+=T(x0,cy+70,"ΔT = "+v.dT+" K",{a:"start",fs:11.5,w:700,c:"var(--orange)"});
  if(!v.q)g+=T(296,cy+70,blocked>0?"σ = "+fx(s)+" MPa compression":"free: no stress yet",{a:"end",fs:11.5,w:700,c:"var(--blue)"});
  return {svg:`<svg viewBox="0 0 300 ${cy+80}">${g}</svg>`,lab:{dT:v.dT+" K",gap:fx(v.gap,1)+" mm",L:fx(v.L,1)+" m"},
   out:{f:fx(free,2)+" mm",c:tc>80?"above 80 K":fx(tc)+" K",b:fx(blocked,2)+" mm",s:fx(s)+" MPa"}}}}}

Object.assign(DEMOS,{
 "mo-axial":axial({title:"Stress, strain and stretch",P:15,d:12,L:1,m:1,
  hint:"Stress is load over area, so a fatter rod is stressed less. Switch to aluminium: the stress doesn't change, but the stretch grows about 2.9 times because E is smaller."}),
 "mo-stepped":stepped({title:"A stepped bar",PB:-30,PC:20,A1:400,A2:200,
  hint:"Cut the bar anywhere and add the loads beyond the cut: that's the internal force there. Each part stretches by N·L/(A·E), and the parts add up (a squeezed part counts negative)."}),
 "mo-indet":parallel({title:"Sharing a load",As:300,Aa:600,P:100,
  hint:"The plate forces both bars to stretch the same amount, so each takes load in proportion to E·A. Give the aluminium three times the steel's area and the shares come out nearly equal."}),
 "mo-walls":walls({title:"Between two walls",a:300,P:60,
  hint:"The walls can't move, so the left part's stretch must cancel the right part's squeeze. The shorter, stiffer side takes the bigger share of P."}),
 "mo-thermal":thermal({title:"Heating a trapped bar",dT:40,gap:.5,L:2,m:1,
  hint:"Nothing happens until the bar closes the gap. After that the wall blocks the rest of the growth and stress climbs. With no gap, change L: the stress stays the same."})
});
})();
