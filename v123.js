/* ===== v123 (2026-11-28): electronics pictures: electrons you can see, bulbs, a divider meter, a glowing power line, op-amp swing, diode, pull-up button, calmer aliasing =====
   Seth's b120 flags, Electrical. Pictures via PIC121 (v121). Sliders, readouts and ideas unchanged.
   1. elec2 Series and parallel: redrawn as copper wires with electrons drifting from − to +. Dots are evenly
      spaced in every wire and move at a speed proportional to that wire's current, so the R1 wire (all the current)
      runs fastest and the branches split the flow by 1/R. Orange arrows show conventional current (+ to −).
      Seth: "Hard to see current in wires. Make it more obvious." / "a current depiction of electrons moving".
   2. elec-circuits-1: two bulbs in series and two in parallel on the same 12 V supply, each glowing by its power
      (series: I²R, the bigger resistor glows more; parallel: V²/R, the smaller one does). Seth: "show lights with
      resistance changing their brightness".
   3. elec-circuits-2 divider: the circuit with the load beside R2 and a meter showing Vout against the unloaded
      mark. 4. elec-circuits-3: a power station, a line on towers and a house; the line glows red with its loss and
      current dots move faster at low voltage. 5. elec-circuits-4: the Thévenin source with its Rth heating up, the
      load lamp glowing by its share of the maximum, and the split of the power drawn (efficiency).
   6. elec4 op-amp: input and output voltages as two bars swinging in opposite directions on the same scale, the
      output flattening at the ±12 V rails. Seth: "Maybe a visual to show in and out volt?"
   7. elec1 diode: the diode in a wire with its polarity; forward it conducts (current dots, faster on a log scale),
      reverse it blocks. Seth: "Simple visual would do wonders."
   8. elec-mcu-1 pull-up: Vcc, the pull-up, a button that presses and releases on a slow loop, and the pin reading
      HIGH/LOW; current flows only while pressed; a weak pull-up shows noise on the wire. Seth: "Maybe a visual?"
   9. elec-sensors-4 aliasing: one panel instead of two and no crossing rings. The real wave fades out on a slow
      loop to leave only the dots, then the alias is all you can draw through them. Seth: "feels super busy.
      Give it a try simplifying it but if it loses info it's not worth it" (both captions are kept).
   Electron/current dots: along123 (piecewise constant speed along a polyline, evenly spaced in time). */
try{FB.ver="b123"}catch(e){}
try{NEWS.unshift({d:"2026-11-28",t:["Electronics demos show what is happening: electrons drifting through the wires, bulbs glowing in series and parallel, a diode letting current through or blocking it, an op-amp's input and output swinging, and a pull-up button."]})}catch(e){}

/* dots along a polyline, speed sp[i] (px/s) on segment i, n dots evenly spaced in time */
function along123(pts,sp,n,r,fill,off){const tk=[0];for(let i=1;i<pts.length;i++)tk.push(tk[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])/Math.max(.5,sp[i-1]));
 const T=Math.min(90,tk[tk.length-1]);if(!(T>0)||n<1)return {g:"",css:""};
 const K=K122(pts.map((p,i)=>`${(tk[i]/tk[tk.length-1]*100).toFixed(3)}%{transform:translate(${p[0]}px,${p[1]}px)}`).join(""));let g="";
 for(let k=0;k<n;k++){const d=(ph122(T)-(k+(off||0))/n*T).toFixed(2);g+=`<circle class="m119" r="${r||2.2}" fill="${fill||"var(--blue)"}" style="transform:translate(${pts[0][0]}px,${pts[0][1]}px);animation:${K.nm} ${T.toFixed(2)}s linear ${d}s infinite"/>`}
 return {g,css:K.css}}
const CU123="color-mix(in srgb,#c87533 72%,var(--s2))";
const wire123=(d,w)=>`<path d="${d}" stroke="${CU123}" stroke-width="${w||5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#f3c08f" stroke-opacity=".45" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const res123=(x,y,vert,hot)=>{const w=vert?16:44,h=vert?44:16;return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="4" fill="${hot?`color-mix(in srgb,var(--bad) ${Math.round(hot*70)}%,var(--s1))`:"var(--s1)"}" stroke="var(--tx)" stroke-width="1.5"/>`};
const chev123=(x,y,a,c)=>`<path d="M-4 -4.5L2.5 0L-4 4.5" transform="translate(${x} ${y}) rotate(${a})" stroke="${c||"var(--orange)"}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const gnd123=(x,y)=>`<path d="M${x-9} ${y}H${x+9}M${x-6} ${y+4}H${x+6}M${x-3} ${y+8}H${x+3}" stroke="var(--fa)" stroke-width="1.6" fill="none"/>`;
/* bulb with glow b 0..1 */
function bulb123(x,y,b,R){const gl=R119([[0,"#ffb347",.9],[.5,"#ffb347",.35],[1,"#ffb347",0]]);b=Math.max(0,Math.min(1,b));
 return `<defs>${gl.def}</defs><circle cx="${x}" cy="${y}" r="${R||24}" fill="url(#${gl.id})" opacity="${(b*.95).toFixed(2)}"/><circle cx="${x}" cy="${y}" r="9" fill="color-mix(in srgb,#ffcf70 ${Math.round(b*85)}%,var(--s2))" stroke="var(--fa)" stroke-width="1"/><path d="M${x-4} ${y+1}l2 -3 2 3 2 -3 2 3" stroke="${b>.15?"#fff3d6":"var(--mu)"}" stroke-width="1" fill="none"/><rect x="${x-4}" y="${y+8}" width="8" height="5" rx="1" fill="var(--fa)"/>`}
const mA123=i=>i>=1000?sig(i/1000,3)+" A":i>=1?sig(i,3)+" mA":sig(i*1000,3)+" µA";

/* ---------- 1. elec2: electrons in the wires ---------- */
PIC121.circuit=function(v){const V=+v.V,R1=+v.R1,R2=+v.R2,R3=+v.R3,Rp=R2*R3/(R2+R3),I=V/(R1+Rp)*1000,Vp=I*Rp/1000,I2=Vp/R2*1000,I3=Vp/R3*1000;
 const vs=i=>Math.max(3,Math.min(240,40*i/54.5)),S=16,N=vs(I)/S;
 const P2=[[40,108],[40,160],[180,160],[180,40],[40,40],[40,96]],P3=[[40,108],[40,160],[180,160],[250,160],[250,40],[180,40],[40,40],[40,96]];
 const t2=[52,140,120,140,56].reduce((s,l,i)=>s+l/[vs(I),vs(I),vs(I2),vs(I),vs(I)][i],0),t3=[52,140,70,120,70,140,56].reduce((s,l,i)=>s+l/[vs(I),vs(I),vs(I3),vs(I3),vs(I3),vs(I),vs(I)][i],0);
 const A2=along123(P2,[vs(I),vs(I),vs(I2),vs(I),vs(I)],Math.min(40,Math.round(N*I2/I*Math.min(90,t2))),2.3,"#9cc8ff"),
  A3=along123(P3,[vs(I),vs(I),vs(I3),vs(I3),vs(I3),vs(I),vs(I)],Math.min(40,Math.round(N*I3/I*Math.min(90,t3))),2.3,"#9cc8ff");
 let g=wire123("M40 96V40H250V160H40V108")+wire123("M180 40V160")+A2.g+A3.g;
 g+=res123(110,40,0)+res123(180,100,1)+res123(250,100,1);
 g+=`<rect x="24" y="86" width="32" height="32" rx="4" fill="var(--s1)"/><path d="M28 96H52" stroke="var(--tx)" stroke-width="2.4"/><path d="M34 108H46" stroke="var(--tx)" stroke-width="4.5"/>`;
 g+=H85.t(60,94,"+","start","var(--tx)",11)+H85.t(60,116,"−","start","var(--tx)",11)+H85.t(20,106,`${V} V`,"end","var(--mu)",10);
 g+=H85.t(110,24,`R1 · ${R1} Ω`,"middle","var(--tx)",10)+H85.t(192,97,"R2","start","var(--tx)",10)+H85.t(192,110,`${R2} Ω`,"start","var(--mu)",9.5)+H85.t(262,97,"R3","start","var(--tx)",10)+H85.t(262,110,`${R3} Ω`,"start","var(--mu)",9.5);
 g+=chev123(40,68,-90)+chev123(70,40,0)+chev123(180,138,90)+chev123(250,138,90)+chev123(110,160,180);
 g+=H85.t(30,72,"I","end","var(--orange)",10.5)+H85.t(170,142,"I₂","end","var(--orange)",10.5)+H85.t(240,142,"I₃","end","var(--orange)",10.5);
 g+=`<circle cx="12" cy="184" r="2.6" fill="#9cc8ff"/>`+H85.t(20,187.5,"electrons drift − to +, faster where more current flows","start","var(--mu)",9.5);
 g+=chev123(12,200,0)+H85.t(20,203.5,`current + to −: ${mA123(I)} = ${mA123(I2)} + ${mA123(I3)}`,"start","var(--mu)",9.5);
 return {full:`<svg viewBox="0 0 300 210">`,g,css:A2.css+A3.css}};

/* ---------- 2. elec-circuits-1: bulbs ---------- */
PIC121["x:elec-circuits-1"]=function(v){const R1=+v.R1,R2=+v.R2,V=12,Is=V/(R1+R2),s1=Is*Is*R1,s2=Is*Is*R2,p1=V*V/R1,p2=V*V/R2,pm=Math.max(p1,p2),B=p=>Math.sqrt(p/pm);
 const W=p=>p>=1?sig(p,3)+" W":sig(p*1000,3)+" mW";
 let g=wire123("M10 40H160",3)+bulb123(46,40,B(s1))+bulb123(124,40,B(s2));
 g+=wire123("M180 22H250M180 64H250M180 22V64M250 22V64",3)+bulb123(215,22,B(p1),20)+bulb123(215,64,B(p2),20);
 g+=H85.t(46,70,`R₁ ${W(s1)}`,"middle","var(--mu)",9.5)+H85.t(124,70,`R₂ ${W(s2)}`,"middle","var(--mu)",9.5)+H85.t(83,8,"series on 12 V","middle","var(--tx)",10);
 g+=H85.t(258,26,`R₁ ${W(p1)}`,"start","var(--mu)",9.5)+H85.t(258,68,`R₂ ${W(p2)}`,"start","var(--mu)",9.5)+H85.t(230,94,"parallel on 12 V","middle","var(--tx)",10);
 g+=H85.t(83,94,"brightness = power each bulb takes","middle","var(--mu)",9);
 return {below:`<g transform="translate(0 6)">${g}</g>`,h:106}};

/* ---------- 3. elec-circuits-2: divider with a meter ---------- */
PIC121["x:elec-circuits-2"]=function(v){const Vin=+v.Vin,R1=+v.R1,R2=+v.R2,RL=+v.RL,Rp=R2*RL/(R2+RL),Vo=Vin*Rp/(R1+Rp),V0=Vin*R2/(R1+R2),q=Vo/Vin,q0=V0/Vin;
 let g=wire123("M34 34V14H110V128H34V62",4)+wire123("M110 71H186V128H110",4)+res123(110,42,1)+res123(110,100,1)+res123(186,100,1,RL<R2?Math.min(1,R2/RL/10):0);
 g+=`<rect x="20" y="30" width="28" height="36" rx="4" fill="var(--s1)"/><path d="M24 42H44" stroke="var(--tx)" stroke-width="2.4"/><path d="M29 54H39" stroke="var(--tx)" stroke-width="4.5"/>`+H85.t(16,52,`${Vin} V`,"end","var(--mu)",10);
 g+=H85.t(122,40,"R₁","start","var(--tx)",10)+H85.t(122,53,`${R1} kΩ`,"start","var(--mu)",9)+H85.t(122,98,"R₂","start","var(--tx)",10)+H85.t(122,111,`${R2} kΩ`,"start","var(--mu)",9);
 g+=H85.t(186,62,`load ${RL} kΩ`,"middle",RL<R2?"var(--orange)":"var(--tx)",9.5)+`<circle cx="110" cy="71" r="3.5" fill="var(--tx)"/>`+gnd123(110,132);
 /* meter */
 const cx=266,cy=56,r=28,ang=t=>(210-240*t)*Math.PI/180,P=(t,rr)=>[cx+rr*Math.cos(ang(t)),cy-rr*Math.sin(ang(t))];
 const [ax,ay]=P(0,r),[bx,by]=P(1,r);g+=`<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}A${r} ${r} 0 1 1 ${bx.toFixed(1)} ${by.toFixed(1)}" stroke="var(--fa)" stroke-width="3" fill="none"/>`;
 const [ux,uy]=P(q0,r+5),[ux2,uy2]=P(q0,r-6);g+=`<path d="M${ux.toFixed(1)} ${uy.toFixed(1)}L${ux2.toFixed(1)} ${uy2.toFixed(1)}" stroke="var(--mu)" stroke-width="1.6" stroke-dasharray="2 1.5"/>`;
 const [nx,ny]=P(q,r-4);g+=`<path d="M${cx} ${cy}L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="var(--orange)" stroke-width="2.4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="var(--orange)"/>`;
 g+=H85.t(cx,cy+30,`Vout ${sig(Vo,3)} V`,"middle","var(--orange)",10.5)+H85.t(cx,cy+47,`no load ${sig(V0,3)} V`,"middle","var(--mu)",9)+H85.t(cx-r-4,cy+18,"0","end","var(--mu)",8.5);
 g+=`<path d="M186 71H222" stroke="var(--mu)" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`;
 return {g,h:142}};

/* ---------- 4. elec-circuits-3: power line ---------- */
PIC121["x:elec-circuits-3"]=function(v){const P=+v.P,R=+v.R,V=+v.V,I=P/V,loss=Math.min(P,I*I*R),fr=loss/P,hot=Math.min(1,fr*4);
 const wire=`M58 34C110 58 190 58 246 34`,pts=[];for(let i=0;i<=12;i++){const t=i/12,x=(1-t)**3*58+3*(1-t)**2*t*110+3*(1-t)*t*t*190+t**3*246,y=(1-t)**3*34+3*(1-t)**2*t*58+3*(1-t)*t*t*58+t**3*34;pts.push([+x.toFixed(1),+y.toFixed(1)])}
 const spd=Math.max(4,Math.min(160,14*Math.log10(1+I)*3)),A=along123(pts,pts.slice(1).map(()=>spd),Math.max(3,Math.min(24,Math.round(Math.log10(1+I)*7))),2,"var(--blue)");
 const Kh=K122("0%,100%{opacity:.15}50%{opacity:.7}");
 let g=`<rect x="8" y="34" width="42" height="40" rx="3" fill="var(--s3)" stroke="var(--fa)"/><rect x="16" y="14" width="8" height="22" fill="var(--s3)" stroke="var(--fa)"/><path d="M14 54h28M14 62h28" stroke="var(--fa)"/>`;
 g+=`<path d="M246 46L268 28L290 46V74H246Z" fill="var(--s3)" stroke="var(--fa)"/><rect x="262" y="56" width="10" height="18" fill="var(--s1)" stroke="var(--fa)"/>`;
 [110,190].forEach(x=>{g+=`<path d="M${x-10} 92L${x} 40L${x+10} 92M${x-8} 52H${x+8}M${x-5} 70H${x+5}" stroke="var(--fa)" stroke-width="1.3" fill="none"/>`});
 g+=`<path d="${wire}" stroke="color-mix(in srgb,var(--bad) ${Math.round(hot*100)}%,${CU123})" stroke-width="${(3+hot*2).toFixed(1)}" fill="none"/>`;
 if(hot>.05)g+=`<path class="m119" d="${wire}" stroke="var(--bad)" stroke-width="${(6+hot*8).toFixed(1)}" fill="none" opacity=".3" style="filter:blur(3px);animation:${Kh.nm} 5s ease-in-out ${ph122(5).toFixed(2)}s infinite"/>`;
 g+=A.g;
 g+=H85.t(150,12,`${V} V · I = ${f119(I,I<10?2:0)} A`,"middle","var(--blue)",10.5)+H85.t(150,84,`line loss ${f119(loss,loss<10?2:0)} W = ${f119(fr*100,fr<.01?2:1)}% of the power`,"middle",fr>.05?"var(--bad)":"var(--mu)",10);
 g+=H85.t(29,92,"plant","middle","var(--mu)",9)+H85.t(268,92,"home","middle","var(--mu)",9);
 return {g,h:100,css:A.css+Kh.css}};

/* ---------- 5. elec-circuits-4: max power ---------- */
PIC121["x:elec-circuits-4"]=function(v){const V=+v.V,Rt=+v.Rt,RL=+v.RL,I=V/(Rt+RL),PL=I*I*RL,Pt=I*I*Rt,Pm=V*V/(4*Rt),eff=RL/(Rt+RL);
 let g=`<rect x="6" y="8" width="128" height="74" rx="8" fill="none" stroke="var(--mu)" stroke-width="1" stroke-dasharray="4 3"/>`+H85.t(70,96,"the source","middle","var(--mu)",9);
 g+=wire123("M30 30V18H200V36M200 56V72H30V54",4)+`<rect x="16" y="28" width="28" height="28" rx="4" fill="var(--s1)"/><path d="M20 38H40" stroke="var(--tx)" stroke-width="2.4"/><path d="M25 48H35" stroke="var(--tx)" stroke-width="4.5"/>`;
 g+=res123(96,18,0,Math.min(1,Pt/Math.max(Pm,1e-9)/2))+H85.t(96,42,`Rth ${Rt} Ω`,"middle","var(--tx)",9.5)+H85.t(96,54,`heat ${f119(Pt,2)} W`,"middle","var(--bad)",9);
 g+=bulb123(200,46,Math.sqrt(PL/Pm),26)+H85.t(226,40,`load ${RL} Ω`,"start","var(--tx)",9.5)+H85.t(226,53,`${f119(PL,3)} W`,"start","var(--orange)",10)+H85.t(226,66,`${f119(PL/Pm*100,3)}% of max`,"start","var(--mu)",9);
 const x0=150,W=144,y=86;g+=`<rect x="${x0}" y="${y}" width="${(W*eff).toFixed(1)}" height="9" rx="2" fill="var(--orange)" opacity=".85"/><rect x="${(x0+W*eff).toFixed(1)}" y="${y}" width="${(W*(1-eff)).toFixed(1)}" height="9" rx="2" fill="var(--bad)" opacity=".55"/>`;
 g+=H85.t(x0,y+21,`load ${f119(eff*100,3)}%`,"start","var(--orange)",9)+H85.t(x0+W,y+21,`lost ${f119((1-eff)*100,3)}%`,"end","var(--bad)",9);
 return {g,h:116}};

/* ---------- 6. op-amp: in and out ---------- */
PIC121.opamp=function(v){const Rin=+v.Rin,Rf=+v.Rf,A=+v.A,G=Rf/Rin,cy=52,sc=38/12;
 const fr=(fn)=>{let s="";for(let i=0;i<=24;i++){const val=fn(2*Math.PI*i/24);s+=`${(i/24*100).toFixed(2)}%{transform:scaleY(${(val*sc).toFixed(3)})}`}return s};
 const Ki=K122(fr(t=>A*Math.sin(t))),Ko=K122(fr(t=>Math.max(-12,Math.min(12,-G*A*Math.sin(t))))),ph=ph122(4).toFixed(2),clip=G*A>12;
 const bar=(x,K,c)=>`<rect class="m119" x="${x-7}" y="${cy-1}" width="14" height="1" fill="${c}" style="transform-box:view-box;transform-origin:${x}px ${cy}px;animation:${K.nm} 4s linear ${ph}s infinite"/>`;
 const scale=x=>`<rect x="${x-10}" y="${cy-40}" width="20" height="80" rx="4" fill="var(--s2)" stroke="var(--fa)" stroke-width="1"/><path d="M${x-12} ${cy-38}H${x+12}M${x-12} ${cy+38}H${x+12}" stroke="var(--bad)" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M${x-12} ${cy}H${x+12}" stroke="var(--fa)" stroke-width="1"/>`;
 let g=scale(30)+bar(30,Ki,"var(--blue)")+scale(270)+bar(270,Ko,"var(--orange)");
 g+=`<path d="M128 22L128 82L184 52Z" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.6"/>`+H85.t(136,41,"−","middle","var(--tx)",12)+H85.t(136,72,"+","middle","var(--tx)",11);
 g+=wire123("M40 38H70M100 38H128M114 38V12H150M178 12H222V52H184M222 52H260",3)+wire123("M128 68H116V90",3)+gnd123(116,92);
 g+=res123(85,38,0)+res123(164,12,0)+H85.t(85,60,`Rin ${Rin}k`,"middle","var(--mu)",9)+H85.t(196,28,`Rf ${Rf}k`,"middle","var(--mu)",9);
 g+=H85.t(30,cy+56,`in ±${f119(A,2)} V`,"middle","var(--blue)",10)+H85.t(270,cy+56,clip?"out hits ±12 V":`out ∓${f119(G*A,3)} V`,"middle",clip?"var(--bad)":"var(--orange)",10);
 g+=H85.t(150,cy+56,`gain −${f119(G,3)}: flipped and ${G>=1?"bigger":"smaller"}`,"middle","var(--mu)",9.5)+H85.t(30,8,"±12 V","middle","var(--bad)",8.5)+H85.t(270,8,"±12 V","middle","var(--bad)",8.5);
 return {g,h:118,css:Ki.css+Ko.css}};

/* ---------- 7. diode ---------- */
PIC121.diode=function(v){const V=+v.V,I=1e-11*(Math.exp(V/.02585)-1),b=I>0?Math.max(0,Math.min(1,(Math.log10(I)+4)/5)):0,cy=40;
 const on=b>.05,spd=8+70*b,pts=[[16,cy],[284,cy]],A=on?along123(pts,[spd],Math.round(268/16),2.3,"var(--orange)"):{g:"",css:""};
 const gl=R119([[0,"var(--orange)",.8],[1,"var(--orange)",0]]);
 let g=`<defs>${gl.def}</defs>`+wire123(`M16 ${cy}H284`,4)+A.g;
 g+=`<circle cx="150" cy="${cy}" r="30" fill="url(#${gl.id})" opacity="${(b*.9).toFixed(2)}"/>`;
 g+=`<path d="M136 ${cy-14}L136 ${cy+14}L160 ${cy}Z" fill="var(--s1)" stroke="var(--tx)" stroke-width="1.8"/><path d="M161 ${cy-14}V${cy+14}" stroke="var(--tx)" stroke-width="2.6"/>`;
 if(!on&&V<0)for(let i=0;i<4;i++)g+=`<circle cx="${124-i*12}" cy="${cy}" r="2.3" fill="var(--orange)" opacity="${(.8-i*.15).toFixed(2)}"/>`;
 const sL=V>=0?"+":"−",sR=V>=0?"−":"+";
 g+=H85.t(16,cy-12,sL,"middle","var(--tx)",13)+H85.t(284,cy-12,sR,"middle","var(--tx)",13)+H85.t(150,cy-22,"anode → cathode","middle","var(--mu)",9);
 const msg=V<0?"reverse: it blocks (only a tiny leak)":on?(b>.6?`forward: conducting, ${mA123(I)}`:`forward: starting to conduct, ${mA123(I)}`):`forward but under ~0.6 V: almost nothing`;
 g+=H85.t(150,cy+34,msg,"middle",V<0?"var(--bad)":on?"var(--orange)":"var(--mu)",10.5);
 return {g,h:86,css:A.css}};

/* ---------- 8. elec-mcu-1: pull-up and button ---------- */
PIC121["x:elec-mcu-1"]=function(v){const V=+v.V,R=+v.R,I=V/R,Pw=V*V/R,D=6,ph=ph122(D).toFixed(2);
 const Kp=K122("0%,42%{transform:rotate(-18deg)}50%,92%{transform:rotate(0deg)}100%{transform:rotate(-18deg)}"),Kon=K122("0%,46%{opacity:0}52%,90%{opacity:1}96%,100%{opacity:0}"),Koff=K122("0%,44%{opacity:1}50%,94%{opacity:0}100%{opacity:1}");
 const A=along123([[80,16],[80,62],[80,92]],[10+30*Math.min(1,I/1)+5,40],5,2.2,"var(--orange)");
 const weak=R>=47,noise=weak?`<path d="M80 62${Array.from({length:14},(_,i)=>`L${86+i*7} ${62+(i%2?-3:3)}`).join("")}L190 62" stroke="var(--bad)" stroke-width="1.2" fill="none" opacity=".8"/>`:"";
 let g=`<path d="M40 16H120" stroke="var(--bad)" stroke-width="2"/>`+H85.t(36,20,`${V} V`,"end","var(--bad)",10);
 g+=wire123("M80 16V92",3)+wire123("M80 62H190",3)+wire123("M80 108V118",3)+gnd123(80,120);
 g+=`<g class="m119" style="opacity:0;animation:${Kon.nm} ${D}s linear ${ph}s infinite">${A.g}</g>`;
 g+=res123(80,38,1)+H85.t(92,36,"pull-up","start","var(--tx)",9.5)+H85.t(92,48,`${R} kΩ`,"start","var(--mu)",9);
 g+=`<circle cx="80" cy="92" r="2.6" fill="var(--tx)"/><circle cx="80" cy="108" r="2.6" fill="var(--tx)"/><g class="m119" style="transform-box:view-box;transform-origin:80px 92px;transform:rotate(-18deg);animation:${Kp.nm} ${D}s ease-in-out ${ph}s infinite"><path d="M80 92L80 108" stroke="var(--tx)" stroke-width="2.4"/><path d="M80 100H96" stroke="var(--tx)" stroke-width="2"/><rect x="94" y="96" width="8" height="8" rx="2" fill="var(--blue)"/></g>`;
 g+=H85.t(104,116,"button","start","var(--mu)",9)+noise;
 g+=`<rect x="190" y="40" width="96" height="46" rx="6" fill="var(--s3)" stroke="var(--fa)"/>`+H85.t(238,56,"pin reads","middle","var(--mu)",9);
 g+=`<g class="m119" style="animation:${Koff.nm} ${D}s linear ${ph}s infinite">${H85.t(238,76,"HIGH","middle","var(--ok)",13)}</g><g class="m119" style="opacity:0;animation:${Kon.nm} ${D}s linear ${ph}s infinite">${H85.t(238,76,"LOW","middle","var(--blue)",13)}</g>`;
 g+=H85.t(238,104,`pressed: ${mA123(I)}, ${f119(Pw,3)} mW`,"middle","var(--orange)",9.5);
 g+=H85.t(238,118,weak?"weak pull-up: noise can flip it":R<=2?"strong pull-up: wastes current":"a sensible pull-up","middle",weak||R<=2?"var(--bad)":"var(--ok)",9.5);
 return {g,h:128,css:Kp.css+Kon.css+Koff.css+A.css}};

/* ---------- 9. aliasing: one calm panel ---------- */
PIC121.alias=function(v){const f=+v.f,fs=+v.fs,T0=.02,x0=14,x1=290,Am=42,cy=90,X=t=>x0+t/T0*(x1-x0),k=Math.round(f/fs),dd=f-k*fs,al=f>fs/2,col=al?"var(--orange)":"var(--blue)";
 const pth=(w,n)=>{let p="";for(let i=0;i<=n;i++){const t=T0*i/n;p+=(i?"L":"M")+X(t).toFixed(1)+" "+(cy-Am*w(t)).toFixed(1)}return p};
 const w1=t=>Math.sin(2*Math.PI*f*t),w2=t=>Math.sin(2*Math.PI*dd*t),D=9,ph=ph122(D).toFixed(2);
 const Kr=K122("0%,34%{opacity:1}46%,82%{opacity:.08}94%,100%{opacity:1}"),Kc1=K122("0%,36%{opacity:1}44%,86%{opacity:0}92%,100%{opacity:1}"),Kc2=K122("0%,38%{opacity:0}46%,84%{opacity:1}92%,100%{opacity:0}");
 let g=`<path d="M${x0} ${cy}H${x1}" stroke="var(--line)" stroke-width="1"/>`;
 g+=`<path class="m119" d="${pth(w1,Math.min(1400,Math.max(400,Math.round(f*T0*40))))}" stroke="var(--mu)" stroke-width="1.3" fill="none" style="animation:${Kr.nm} ${D}s ease-in-out ${ph}s infinite"/>`;
 g+=`<path d="${pth(w2,400)}" stroke="${col}" stroke-width="2.2" fill="none" ${al?'stroke-dasharray="5 3"':""}/>`;
 const n=Math.floor(T0*fs+1e-9);for(let j=0;j<=n;j++){const t=j/fs;g+=`<circle cx="${X(t).toFixed(1)}" cy="${(cy-Am*w1(t)).toFixed(1)}" r="3.4" fill="var(--tx)" stroke="var(--s1)" stroke-width="1"/>`}
 g+=`<g class="m119" style="animation:${Kc1.nm} ${D}s linear ${ph}s infinite">${H85.t(150,13,`real signal (gray) and ${al?"the alias (orange)":"what you rebuild (blue)"}`,"middle","var(--mu)",10)}</g>`;
 g+=`<g class="m119" style="opacity:0;animation:${Kc2.nm} ${D}s linear ${ph}s infinite">${H85.t(150,30,"what the ADC keeps: only the dots","middle","var(--mu)",10)}</g>`;
 g+=H85.t(150,cy+Am+24,al?`${f} Hz sampled at ${fs} Hz looks like ${Math.abs(dd)} Hz`:`${f} Hz is under fs/2 = ${fs/2} Hz: the dots trace it`,"middle",col,10.5);
 return {full:`<svg viewBox="0 0 300 ${cy+Am+34}">`,g,css:Kr.css+Kc1.css+Kc2.css}};

LD121.push("elec2","elec1","elec4","elec-circuits-1","elec-circuits-2","elec-circuits-3","elec-circuits-4","elec-mcu-1","elec-sensors-4");
inst121();
try{[
 {b:"b123",k:"el123",t:"Electrons in the wires",c:"Series/parallel circuit: copper wires, electrons drifting − to +, faster in the wire with more current; orange arrows = current.",go:["lab","elec2"]},
 {b:"b123",k:"bulb123",t:"Bulbs series vs parallel",c:"Two resistors demo: bulbs glow by power; series dimmer (bigger R brighter), parallel brighter (smaller R brighter).",go:["lab","elec-circuits-1"]},
 {b:"b123",k:"div123",t:"Divider meter",c:"Loading a divider: circuit with the load and a meter; drop the load toward R2 and the needle sags below the unloaded mark.",go:["lab","elec-circuits-2"]},
 {b:"b123",k:"grid123",t:"Power line glow",c:"High-voltage demo: at 120 V the line glows red and current races; raise V and it cools.",go:["lab","elec-circuits-3"]},
 {b:"b123",k:"mpt123",t:"Max power lamp",c:"Max power transfer: Rth heats, lamp glows by % of max, bar shows efficiency.",go:["lab","elec-circuits-4"]},
 {b:"b123",k:"op123",t:"Op-amp in and out",c:"Inverting amp: input and output bars swing opposite ways; push gain × amplitude past 12 V and the output flattens.",go:["lab","elec4"]},
 {b:"b123",k:"di123",t:"Diode picture",c:"Diode demo: forward it conducts (dots, glow), reverse it blocks.",go:["lab","elec1"]},
 {b:"b123",k:"pu123",t:"Pull-up button",c:"Pull-up demo: button presses on a loop, pin reads HIGH/LOW, current only while pressed; 100 kΩ shows noise.",go:["lab","elec-mcu-1"]},
 {b:"b123",k:"al123",t:"Calmer aliasing",c:"Aliasing demo: one panel, real wave fades to leave the dots, the alias stays.",go:["lab","elec-sensors-4"]}
].reverse().forEach(e=>TF48.unshift(e))}catch(e){}
