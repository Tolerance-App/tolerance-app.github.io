/* ===== Physics demos: thermodynamics (unit "td", 2026-12-04) =====
   ph-piston  First law for 0.40 mol of monatomic gas under a piston, starting at 300 K: ΔU = Q − W, with W the work
              done BY the gas. Energy bars for Q, W and ΔU; the new temperature from ΔU = (3/2)nRΔT.
   ph-pv      A p–V diagram from A (1.0 L, 200 kPa, 300 K, monatomic). Isobaric, isochoric, isothermal or adiabatic
              (γ = 5/3), by a chosen factor. Work by the gas is the shaded area; Q and ΔU from the first law.
   ph-engine  Engine: Q_h in from the hot reservoir, W out, Q_c to the cold one, as a percentage of the Carnot limit
              1 − T_c/T_h, plus the entropy change per cycle. Fridge: W in moves Q_c from cold to hot. */
(function(){
const {T,Ln,Ar,f1,frame}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const sg=(x,d)=>(x>0?"+":"")+fx(x,d);
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sb() in statics/demos-supports.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const path=(pts,X,Y)=>pts.map((p,i)=>(i?"L":"M")+f1(X(p[0]))+" "+f1(Y(p[1]))).join("");
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;

/* ---------- ph-piston ---------- */
function piston(cfg){const NR=.4*8.314;return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("Q","Heat into the gas Q",-600,1000,50,cfg.Q)+slider("W","Work done by the gas W",-600,1000,50,cfg.W),
 ro:()=>rof([["ΔU = Q − W","dU"],["Gas temperature","T"],["What happened","w"]]),
 run(v){const dU=v.Q-v.W,T2=300+dU/(1.5*NR);
  const cx=20,cw=100,cb=170,ph=Math.max(40,Math.min(110,72+v.W/15)),py=cb-ph,hot=Math.max(0,Math.min(1,(T2-150)/400));
  let s=T(4,12,"0.40 mol of monatomic gas · starts at 300 K",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<path d="M${cx} ${cb-130}L${cx} ${cb}L${cx+cw} ${cb}L${cx+cw} ${cb-130}" style="stroke:var(--mu);stroke-width:2;fill:none"/>`;
  s+=`<rect x="${cx+2}" y="${f1(py)}" width="${cw-4}" height="${f1(ph-2)}" style="fill:var(--orange);fill-opacity:${f1(.12+.5*hot,2)};stroke:none"/>`;
  s+=`<rect x="${cx+1}" y="${f1(py-10)}" width="${cw-2}" height="10" rx="2" style="fill:var(--mu);stroke:none"/>`+Ln(cx+cw/2,py-10,cx+cw/2,py-40,"var(--mu)",4);
  if(v.W)s+=v.W>0?Ar(cx+cw/2+18,py-14,cx+cw/2+18,py-38,"var(--blue)",2.2):Ar(cx+cw/2+18,py-38,cx+cw/2+18,py-14,"var(--blue)",2.2);
  if(v.Q)s+=v.Q>0?Ar(cx+cw/2,cb+24,cx+cw/2,cb+4,"var(--orange)",2.4):Ar(cx+cw/2,cb+4,cx+cw/2,cb+24,"var(--blue)",2.4);
  s+=T(cx+cw/2,py+ph/2,fx(T2,0)+" K",{fs:12,w:700,mono:1});
  /* energy bars */
  const bx=150,base=110,K=.07,bars=[["Q",v.Q,"var(--orange)"],["W",v.W,"var(--blue)"],["ΔU",dU,"var(--ok)"]];
  s+=Ln(bx-6,base,bx+140,base,"var(--mu)",1);
  bars.forEach((q,i)=>{const x=bx+i*48,h=q[1]*K;s+=`<rect x="${x}" y="${f1(Math.min(base,base-h))}" width="34" height="${f1(Math.abs(h))}" rx="2" style="fill:${q[2]};stroke:none"/>`+T(x+17,base+(q[1]<0?Math.abs(h)+14:14),q[0],{fs:10,w:700,c:q[2]})+T(x+17,(q[1]<0?base+Math.abs(h)+26:base-Math.max(0,h)-5),sg(q[1],0),{fs:9.5,c:q[2],mono:1})});
  s+=T(bx+70,base+70,"joules · ΔU = Q − W",{fs:9.5,c:"var(--mu)"});
  const w=(v.Q>0?"heat in":v.Q<0?"heat out":"no heat")+", "+(v.W>0?"gas expands":v.W<0?"gas compressed":"no work");
  return {svg:`<svg viewBox="0 0 300 200">${s}</svg>`,lab:{Q:sg(v.Q,0)+" J",W:sg(v.W,0)+" J"},
   out:{dU:sg(dU,0)+" J",T:fx(T2,0)+" K"+(T2<0?" (impossible)":""),w}}}}}

/* ---------- ph-pv ---------- */
const PR=[["Constant p"],["Constant V"],["Constant T"],["No heat"]];
function pv(cfg){const p1=200,V1=1,G=5/3;return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("pr","Process",PR.map((q,i)=>[i,q[0]]),cfg.pr||0)+slider("k","Change by a factor",1,4,.25,cfg.k),
 ro:()=>rof([["Work by the gas W","W"],["Heat in Q","Q"],["ΔU","dU"],["End temperature","T2"]]),
 run(v){const pr=+v.pr||0,k=v.k,N=60;let pts=[],W,dU,V2,p2;
  if(pr==0){V2=V1*k;p2=p1;pts=[[V1,p1],[V2,p2]];W=p1*(V2-V1)}
  else if(pr==1){V2=V1;p2=p1*k;pts=[[V1,p1],[V2,p2]];W=0}
  else if(pr==2){V2=V1*k;for(let i=0;i<=N;i++){const V=V1+(V2-V1)*i/N;pts.push([V,p1*V1/V])}p2=p1/k;W=p1*V1*Math.log(k)}
  else{V2=V1*k;for(let i=0;i<=N;i++){const V=V1+(V2-V1)*i/N;pts.push([V,p1*Math.pow(V1/V,G)])}p2=p1*Math.pow(1/k,G);W=1.5*(p1*V1-p2*V2)}
  dU=1.5*(p2*V2-p1*V1);const Q=dU+W,T2=300*p2*V2/(p1*V1);
  const Fr=frame({x:"V (L)",y:"p (kPa)",xr:[0,4.5],yr:[0,850],xs:1,ys:200,h:180,L:40,R:290,Tp:32}),X=Fr.X,Y=Fr.Y;
  let g="";const iso=[];for(let i=0;i<=80;i++){const V=.3+4.2*i/80;iso.push([V,Math.min(850,200/V)])}
  g+=`<path d="${path(iso,X,Y)}" style="stroke:var(--mu);stroke-width:1;fill:none;opacity:.5" stroke-dasharray="3 3"/>`+T(X(4.4),Y(200/4.4)-5,"300 K",{a:"end",fs:9,c:"var(--mu)"});
  if(pts.length>1&&V2!=V1)g+=`<path d="${path(pts,X,Y)}L${f1(X(V2))} ${f1(Y(0))}L${f1(X(V1))} ${f1(Y(0))}Z" style="fill:var(--blue);fill-opacity:.18;stroke:none"/>`;
  g+=`<path d="${path(pts,X,Y)}" style="stroke:var(--blue);stroke-width:2.6;fill:none"/>`+dot(X(V1),Y(p1),4,"var(--orange)")+dot(X(V2),Y(p2),4,"var(--orange)")+T(X(V1)-6,Y(p1)+4,"A",{a:"end",fs:10,w:700,c:"var(--orange)"})+T(X(V2)+7,Y(p2)-4,"B",{a:"start",fs:10,w:700,c:"var(--orange)"});
  const s=T(4,12,"monatomic gas · A: 1.0 L, 200 kPa, 300 K",{a:"start",fs:10,c:"var(--mu)",w:700})+T(296,12,"area = W",{a:"end",fs:10,w:700,c:"var(--blue)"})+Fr.g+g+Fr.ax;
  return {svg:`<svg viewBox="0 0 300 226">${s}</svg>`,lab:{k:"× "+fx(k,2)+(pr==1?" (pressure)":" (volume)")},
   out:{W:sg(W,0)+" J",Q:sg(Q,0)+" J",dU:sg(dU,0)+" J",T2:fx(T2,0)+" K"}}}}}

/* ---------- ph-engine ---------- */
function engine(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>pickc("md","Machine",[[0,"Engine"],[1,"Fridge"]],cfg.md||0)+slider("Th","Hot side T<sub>h</sub>",280,1000,10,cfg.Th)+slider("Tc","Cold side T<sub>c</sub>",200,400,5,cfg.Tc)+slider("g","How good: % of the ideal",20,100,5,cfg.g),
 ro:()=>rof([["Ideal limit","lim"],["This machine","eff"],["Energy per cycle W, Q<sub>c</sub>","en"],["Entropy change per cycle","S"]]),
 run(v){const fr=+v.md,ok=v.Tc<v.Th,cx=150;let Qh,Qc,W,lim,eff;
  if(fr){const cop=ok?v.Tc/(v.Th-v.Tc):0;Qc=1000;W=ok?Qc/(cop*v.g/100):0;Qh=Qc+W;lim="best COP "+fx(cop,2);eff="COP "+fx(cop*v.g/100,2)}
  else{const e=ok?1-v.Tc/v.Th:0;Qh=1000;W=Qh*e*v.g/100;Qc=Qh-W;lim="Carnot "+fx(e*100,1)+"%";eff=fx(e*v.g,1)+"% efficient"}
  const dS=fr?Qh/v.Th-Qc/v.Tc:Qc/v.Tc-Qh/v.Th;
  let s=T(4,12,fr?"fridge: moves 1000 J out of the cold side each cycle":"engine: takes 1000 J from the hot side each cycle",{a:"start",fs:10,c:"var(--mu)",w:700});
  s+=`<rect x="70" y="22" width="160" height="30" rx="4" style="fill:var(--orange);fill-opacity:.85;stroke:none"/>`+T(cx,42,"hot  "+sb("T","h",11," = "+v.Th+" K"),{fs:11,w:700,c:"var(--s1)"});
  s+=`<rect x="70" y="178" width="160" height="30" rx="4" style="fill:var(--blue);fill-opacity:.85;stroke:none"/>`+T(cx,198,"cold  "+sb("T","c",11," = "+v.Tc+" K"),{fs:11,w:700,c:"var(--s1)"});
  s+=`<circle cx="${cx}" cy="115" r="26" style="fill:var(--s2);stroke:var(--mu);stroke-width:2"/>`+T(cx,119,fr?"fridge":"engine",{fs:10,w:700});
  if(!ok){s+=T(cx,240,"needs "+sb("T","h",11," above ")+sb("T","c",11),{fs:11,w:700,c:"var(--bad)"});return {svg:`<svg viewBox="0 0 300 250">${s}</svg>`,lab:{Th:v.Th+" K",Tc:v.Tc+" K",g:v.g+"%"},out:{lim:"—",eff:"—",en:"—",S:"—"}}}
  const wd=q=>Math.max(1.5,q/1000*9);
  if(!fr){s+=Ar(cx,54,cx,87,"var(--orange)",wd(Qh))+Ar(cx,143,cx,176,"var(--blue)",wd(Qc))+Ar(cx+28,115,cx+90,115,"var(--ok)",wd(W))}
  else{s+=Ar(cx,87,cx,Math.min(76,54+wd(Qh)*.55),"var(--orange)",wd(Qh))+Ar(cx,176,cx,143,"var(--blue)",wd(Qc))+Ar(cx+90,115,cx+28,115,"var(--ok)",wd(W))}
  s+=T(cx-9-wd(Qh)*.9,72,sb("Q","h",10," "+fx(Qh,0)+" J"),{a:"end",fs:10,w:700,c:"var(--orange)"})+T(cx-12,164,sb("Q","c",10," "+fx(Qc,0)+" J"),{a:"end",fs:10,w:700,c:"var(--blue)"})+T(cx+60,Math.min(106,108-wd(W)),"W "+fx(W,0)+" J",{fs:10,w:700,c:"var(--ok)"});
  s+=T(cx,232,sb("Q","h",10," = W + ")+sb("Q","c",10),{fs:10,c:"var(--mu)"});
  return {svg:`<svg viewBox="0 0 300 242">${s}</svg>`,lab:{Th:v.Th+" K",Tc:v.Tc+" K",g:v.g+"%"},
   out:{lim,eff,en:fx(W,0)+" J, "+fx(Qc,0)+" J",S:sg(dS,2)+" J/K"+(Math.abs(dS)<.005?" (ideal)":"")}}}}}

Object.assign(DEMOS,{
 "ph-piston":piston({title:"The first law",Q:500,W:200,
  hint:"ΔU = Q − W. Heat in raises the gas's energy; work done by the gas (pushing the piston up) takes energy out. Try Q = 0 with negative W: squash the gas with no heat flow and it still heats up, like a bike pump."}),
 "ph-pv":pv({title:"Processes on a p–V diagram",pr:0,k:2,
  hint:"The shaded area under the path is the work done by the gas. Constant volume: no area, no work. Compare constant T and no heat for the same expansion: with no heat coming in, the pressure falls faster and the gas does less work, cooling as it goes."}),
 "ph-engine":engine({title:"Heat engines and fridges",md:0,Th:800,Tc:300,g:60,
  hint:"No engine beats the Carnot limit 1 − T_c/T_h: there's always heat dumped to the cold side. Raise T_h or lower T_c to raise the limit. At 100% of ideal, the entropy change is zero; any real engine makes entropy. Switch to Fridge: it needs work to push heat uphill."})
});
})();
