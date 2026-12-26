/* d3/demos-ctrl.js: line-style pictures, wave 5 (2026-12-13). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   Demos: cruise51, fo51, pt51, osc50
   cruise51  One car on a road that turns into a hill (iron wedge, slope from the hill slider); the car drives along it in
             step with the plots. Dial, throttle bar and both plots are the old ones, kept.
   fo51      A steel pot of water on a hot plate (orange = the heat going in). Thermometer, gap bars and the plot are kept.
   pt51      A tank cut open at the front: water level, inlet pipe with a brass valve through the wall, drain under the floor.
             Controller box, signal lines and the offset plot are kept.
   osc50     Linear stage: motor, lead screw, carriage (blue) on a rail, setpoint mark on the rail, peak outline. Plot kept.
   Helpers here (could move to the kit): parts (split a v50/v51 picture from its nested plot), shell (svg wrapper with the
   turn icon at a chosen spot). */
(function(){
"use strict";
if(typeof K3!="object")return;
const R=Math.PI/180,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const f1=x=>String(Math.round(x*10)/10);
/* a real subscript in a picture label of size fs (docs/LINE_STYLE.md "Lab notation standard"); a thin space keeps the
   integral sign off a subscript in front of it */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
const sg=(x,n)=>typeof sig=="function"?sig(x,n):String(+(+x).toPrecision(n||3));
const RM=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
const noStack=id=>{try{K3.NEW[id].run.p121=1}catch(e){}};
const ICON=(x,y)=>'<g data-k3m="1"></g>';   /* b404: the grey turn mark is gone; data-k3m marks one turnable picture (d3/kit.js "turning is shown") */
const shell=(H,aria,inner)=>`<svg viewBox="0 0 300 ${H}" data-k3="1" data-nt="1" role="img" aria-label="${aria}" style="touch-action:pan-y">${inner}</svg>`;
/* a v50/v51 picture is <svg><g stroke="none">PICTURE</g><svg x="0" y="N" …>PLOT</svg></svg>: split it */
function parts(svg){const s=String(svg),a=s.indexOf('<g stroke="none">'),b=s.indexOf('<svg x="0" y="');if(a<0||b<a)return null;
 return {g:s.slice(a+17,b-4),nest:s.slice(b,s.length-6)}}

/* ===== cruise51: cruise control on a hill =====
   World units = the old picture's px: the car's path starts at x = 0, the hill starts at x = 42 and rises with slope
   tn = 0.16 dd/20 (as before). Road = one iron wedge, 30 deep. The car is the body colour of its curve (blue = cruise on,
   orange = pedal held), aluminium cabin, rubber tyres. Moving: the car is its own group on an animateMotion along the
   road's screen path (same keyPoints as the old picture, re-spaced for the projection). Still (checks) or reduced
   motion: the car is drawn in the scene at that phase. */
K3.pic("cruise51",(v,r)=>{
 const on=+v.cc==1,tn=.16*(+v.dd)/20,s0=String(r.svg);
 const i0=s0.indexOf('<path d="M12 50A28 28'),i1=s0.indexOf('<rect x="77.0" y="116"'),i2=s0.lastIndexOf("</g></svg>");
 if(i0<0||i1<i0||i2<i1)return "";
 const DY=22,H=300+DY,col=on?"blue":"orange";
 const opt={W:300,H,s:.9,at:[136,8,0],yaw:18,pitch:13,d:0,cx:150,cy:100,line:true,nt:true};
 const S=K3.scene(opt);
 const top=[[-26,0],[42,0]];for(let k=1;k<=6;k++){const t=k/6;top.push([42+28*t,14*tn*t*t])}top.push([298,242*tn]);
 S.extrude(top.concat([[298,-8],[-26,-8]]),30,{c:"iron",ds:"contact:car",zb:-500,ew:.9});
 const pth=[[0,0]].concat(top.slice(1,8),[[272,216*tn]]),n=pth.length-1,Q=pth.map(p=>S.P([p[0],p[1],0])),L3=[0],L2=[0];
 for(let i=1;i<=n;i++){L3.push(L3[i-1]+Math.hypot(pth[i][0]-pth[i-1][0],pth[i][1]-pth[i-1][1]));L2.push(L2[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]))}
 const at=fr=>{const s=cl(fr,0,1)*L3[n];let i=1;while(i<n&&L3[i]<s)i++;const u=(s-L3[i-1])/(L3[i]-L3[i-1]||1),a=pth[i-1],b=pth[i];
  return {p:[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],ang:Math.atan2(b[1]-a[1],b[0]-a[0])/R,f2:(L2[i-1]+(L2[i]-L2[i-1])*u)/L2[n]}};
 const car=(Sc,o,ang)=>{const tf=K3.tf([o[0],o[1],0],0,0,ang),m=c=>({c,tf,dp:"car"});
  [-12.5,12.5].forEach(x=>[-1,1].forEach(sd=>Sc.cyl([x,4.6,sd*9.05],[x,4.6,sd*11.6],5,{c:"rubber",edge:"mu",tf,dp:"car",ew:.9,zb:sd*8},{n:14})));
  Sc.extrude([[-22,6],[22,6],[22,12.5],[20,14.5],[-20,14.5],[-22,12.5]],18,m(col));
  Sc.extrude([[-10,14.5],[14,14.5],[8,21.5],[-5,21.5]],15,m("alu"))};
 const kp=((/keyPoints="([^"]*)"/.exec(s0)||[])[1]||"1").split(";").map(Number),kt=(/keyTimes="([^"]*)"/.exec(s0)||[])[1],dur=(/ dur="([\d.]+s)"/.exec(s0)||[])[1];
 const mo=!v.still&&!RM()&&kp.length>3&&kt&&dur;let mv="";
 if(mo){const S2=K3.scene(Object.assign({},opt,{at:[0,0,0],cx:0,cy:0}));car(S2,[0,0],0);
  const a0=Math.atan2(Q[1][1]-Q[0][1],Q[1][0]-Q[0][0])/R;
  mv=`<g transform="translate(${f1(Q[0][0])} ${f1(Q[0][1])})"><g><g transform="rotate(${(-a0).toFixed(2)})">${S2.body()}</g><animateMotion path="${Q.map((q,i)=>(i?"L":"M")+f1(q[0]-Q[0][0])+" "+f1(q[1]-Q[0][1])).join("")}" keyPoints="${kp.map(k=>at(k).f2.toFixed(4)).join(";")}" keyTimes="${kt}" calcMode="linear" rotate="auto" dur="${dur}" repeatCount="indefinite"/></g></g>`}
 else{const N=kp.length-2,c=at(v.still&&N>0?kp[Math.min(N,Math.round(cl(+v.ph||0,0,1)/(12/14)*N))]:kp[kp.length-1]);car(S,c.p,c.ang)}
 /* the plot's "on the hill" label moves to the end with a halo, so the time cursor breaks around it */
 let pl=s0.slice(i1,i2),hill="";pl=pl.replace(/<text [^>]*>on the hill<\/text>/,m=>{hill=m.replace("<text ",'<text class="h52" ');return ""});
 return shell(H,"A car drives onto a hill with cruise control "+(on?"on":"off")+", with speed and throttle over time",
  S.body()+mv+`<g data-line="skip" stroke="none">${s0.slice(i0,i1)}<g transform="translate(0 ${DY})">${pl}${hill}</g></g>`+ICON(281,126))});
noStack("cruise51");

/* ===== fo51: a pot heating on a hot plate =====
   Steel pot (open top, water surface seen from above) on an orange heater disc on an iron base. The water stays blue:
   its temperature is read on the kept thermometer. Steam wisps appear as it heats, as before. */
K3.pic("fo51",(v,r)=>{
 const P=parts(r.svg);if(!P)return "";
 const i0=P.g.indexOf('<rect x="12" y="98"'),i1=P.g.indexOf('<rect x="106" y="16"');if(i0<0||i1<i0)return "";
 const fr=1-Math.exp(-v.t/v.tau),yaw=-24,Ro=30,Ri=28,Hp=40,hw=33,N=14;
 const S=K3.scene({W:300,H:318,s:1,at:[0,0,0],yaw,pitch:22,d:0,cx:52,cy:88,line:true,nt:true});
 S.cyl([0,-10,0],[0,-6,0],36,{c:"iron",ew:.9},{n:N});
 S.cyl([0,-6,0],[0,0,0],33,{c:"orange",ds:"contact:pot"},{n:N});
 S.cyl([0,0,0],[0,Hp,0],Ro,{c:"steel",dp:"pot"},{n:N,caps:false});
 const a=u=>(yaw+180+180*u)*R;
 S.surf((u,w)=>[Ri*Math.cos(a(u)),hw+(Hp-hw)*w,Ri*Math.sin(a(u))],7,1,{c:"steel",dp:"pot"});
 const wp=[];for(let i=0;i<N;i++){const b=i/N*2*Math.PI;wp.push([(Ri-.05)*Math.cos(b),hw,(Ri-.05)*Math.sin(b)])}
 S.poly(wp,{c:"blue",zb:-6});
 S.surf((u,w)=>{const b=u*2*Math.PI,rr=Ri+(Ro-Ri)*w;return [rr*Math.cos(b),Hp,rr*Math.sin(b)]},N,1,{c:"steel",dp:"pot"});
 const th=K3.tf([0,Hp-6,0],0,-yaw,0);[-1,1].forEach(sd=>S.box([sd*(Ro+3),0,0],[8,3.5,9],{c:"iron",dp:"pot",tf:th,ew:.9}));
 let w="";for(let k=0;k<3;k++){const op=Math.max(0,(fr-.25-k*.2)/.4);if(op>0){const q=S.P([-14+k*14,Hp+3,0]);
  w+=`<path d="M${f1(q[0])} ${f1(q[1])}q-4 -4 0 -8q4 -4 0 -8" fill="none" stroke="var(--mu)" stroke-width="1.5" stroke-linecap="round" opacity="${Math.min(1,op).toFixed(2)}"/>`}}
 return shell(318,"A pot heating on a hot plate, a thermometer and the gap left after each time constant, above the step-response graph",
  S.body()+`<g data-line="skip" stroke="none">${P.g.slice(0,i0)}${P.g.slice(i1)}${w}</g><g data-line="skip">${P.nest}</g>`+ICON(3,114))});
noStack("fo51");

/* ===== pt51: a draining tank with a P-controlled inflow =====
   Tank 80 wide, 96 tall, 40 deep, cut open at the front (aluminium walls 3 thick). Water level = h % of the setpoint
   height (80), as before. Inlet: a steel pipe with a brass valve passes through the left wall near the top; the drain
   is a stub under the floor. Blue dashed line across the cut = setpoint; orange bracket = error. */
K3.pic("pt51",(v,r)=>{
 const P=parts(r.svg);if(!P)return "";
 const pi=+v.md==1,h=pi?100:100*v.L/(1+v.L),e=100-h,mo=!v.still&&!RM(),hy=h*.8,W2=40,Z2=20,T=3,HT=96,yp=89;
 const S=K3.scene({W:300,H:350,s:1,at:[0,48,0],yaw:24,pitch:15,d:0,cx:170,cy:70,line:true,nt:true});
 const al={c:"alu"};
 S.box([0,-T/2,0],[2*W2,T,2*Z2],al);
 S.box([0,HT/2,-Z2+T/2],[2*W2,HT,T],al);
 S.box([-W2+T/2,HT/2,T/2],[T,HT,2*Z2-T],{c:"alu",ds:"contact:inlet"});
 S.box([W2-T/2,HT/2,T/2],[T,HT,2*Z2-T],al);
 if(S.ex){const L={cut:1,hx:[0,1,0]},zc=Z2+.001;S.hatch([-W2,0,zc],[T,0,0],[0,HT,0],"mu",0,L);S.hatch([W2-T,0,zc],[T,0,0],[0,HT,0],"mu",0,L);S.hatch([-W2,-T,zc],[2*W2,0,0],[0,T,0],"mu",0,L)}   /* new drawing: section lining on the tank's cut faces (the two side walls and the floor, at the front) */
 /* water: the cut face and the surface */
 if(hy>.4){const xa=-W2+T,xb=W2-T,za=-Z2+T,zb=Z2-.02;
  S.poly([[xa,0,zb],[xb,0,zb],[xb,hy,zb],[xa,hy,zb]],{c:"blue"});
  S.poly([[xa,hy,za],[xb,hy,za],[xb,hy,zb],[xa,hy,zb]],{c:"blue",role:38})}
 /* inlet pipe, valve, stub inside the tank */
 const st={c:"steel",dp:"inlet",zb:4},br={c:"brass",dp:"inlet",zb:4};
 S.cyl([-118,yp,0],[-104,yp,0],3.5,st,{n:14});
 S.cyl([-104,yp,0],[-88,yp,0],6.5,br,{n:14});
 S.cyl([-96,yp+6.5,0],[-96,yp+14,0],2,br,{n:10});
 S.cyl([-96,yp+14,0],[-96,yp+16,0],7,{c:"iron",dp:"inlet",zb:4},{n:14});
 S.cyl([-88,yp,0],[-W2,yp,0],3.5,st,{n:14});
 S.cyl([-W2+T,yp,0],[-24,yp,0],3.5,{c:"steel",dp:"inlet",zb:-14},{n:14});
 /* drain stub under the floor */
 S.cyl([22,-T-10,10],[22,-T,10],3.5,{c:"steel"},{n:14});
 /* streams: inflow = outflow, width grows with the flow */
 const sw=1+5*h/100;
 if(h>=.5){S.line([-24,yp-3.5,0],[-24,hy,0],"blue",sw,"5 3");S.line([22,-T-10,10],[22,-T-32,10],"blue",sw,"5 3")}
 /* setpoint across the cut, error bracket */
 S.line([-W2+T,80,Z2+.1],[W2-T,80,Z2+.1],"blue",1.4,"4 3",{top:1});
 if(e>.5){S.line([28,hy,Z2+.1],[28,80,Z2+.1],"orange",2,null,{top:1});S.line([24,hy,Z2+.1],[32,hy,Z2+.1],"orange",1.5,null,{top:1});S.line([24,80,Z2+.1],[32,80,Z2+.1],"orange",1.5,null,{top:1})}
 S.label([-96,yp+16,0],"valve "+sg(h,2)+"% open",{dx:-14,dy:-10,a:"end",c:"var(--tx)",w:600,fs:9,lead:true});
 /* 2D parts kept from the old picture: labels at the cut's right edge, controller box, signal lines, captions */
 const X=S.P([W2,80,Z2])[0]+7,ys=S.P([W2,80,Z2])[1],yw=S.P([W2,hy,Z2])[1],y15=S.P([W2,12,Z2])[1],sen=S.P([-W2,hy,2]),vb=S.P([-96,yp-6.5,0]),dr=S.P([22,-T-24,10]);
 let g=TXT(X,ys-2,"setpoint","start","var(--blue)",700,9)+TXT(X,h<15?y15:yw+12,"level "+sg(h,3)+"%","start","var(--tx)",700,9);
 g+=e>.5?(e>=14?TXT(X,(ys+yw)/2+3,"error "+sg(e,3)+"%","start","var(--orange)",700,9):TXT(X,yw+23,"error "+sg(e,2)+"%","start","var(--orange)",700,9)):TXT(X,yw+23,"error 0","start","var(--ok)",700,9);
 g+=TXT(dr[0]+9,dr[1]+3,"drain","start","var(--mu)",500,9);
 g+=`<rect x="8" y="64" width="80" height="30" rx="4" style="fill:var(--s2);stroke:var(--line)"/>`+TXT(48,77,pi?"u = "+sb("K","p",9,"·e + ")+sb("K","i",9,"\u2009∫e"):"u = "+sb("K","p",9,"·e"),"middle","var(--tx)",700,9)+TXT(48,88,"controller","middle","var(--mu)",500,8.5);
 g+=`<path d="M${f1(sen[0])} ${f1(sen[1])}L88 80" style="fill:none;stroke:var(--fa);stroke-width:1" stroke-dasharray="3 2"/><circle cx="${f1(sen[0])}" cy="${f1(sen[1])}" r="2.5" style="fill:var(--fa)"/>`;
 g+=`<path d="M62 64L${f1(vb[0])} ${f1(vb[1]+1)}" style="fill:none;stroke:var(--fa);stroke-width:1" stroke-dasharray="3 2"/>`;
 g+=pi?TXT(8,110,"The integral holds the","start","var(--ok)",600,9)+TXT(8,121,"valve open at zero error.","start","var(--ok)",600,9)
      :TXT(8,110,"The valve only opens","start","var(--orange)",600,9)+TXT(8,121,"while there is error.","start","var(--orange)",600,9);
 g+=TXT(8,144,"tank cut open · steady: inflow = outflow","start","var(--mu)",500,9);
 let b=S.body();
 if(mo&&h>=.5)b=b.split('stroke-dasharray="5 3"/>').join(`stroke-dasharray="5 3"><animate attributeName="stroke-dashoffset" values="16;0" dur="${(.25+.6*(1-h/100)).toFixed(2)}s" repeatCount="indefinite"/></path>`);
 return shell(350,"A draining tank with a controlled inflow valve, above the offset-versus-loop-gain graph",
  b+`<g data-line="skip" stroke="none">${g}</g><g data-line="skip">${P.nest}</g>`+ICON(281,18))});
noStack("pt51");

/* ===== osc50: positioning stage step response =====
   World x = the old picture's px (start 52, setpoint 152, 100 per unit step). Steel rail, iron motor and end block, steel
   lead screw, blue carriage with an orange index line. Moving: the carriage is its own group on an animateTransform
   along the rail's screen direction, in step with the plot cursor. Still or reduced motion: drawn in the scene. */
K3.pic("osc50",(v,r)=>{
 const P=parts(r.svg);if(!P)return "";
 const z=+v.z,w=+v.wn,wd=w*Math.sqrt(1-z*z),phi=Math.acos(z),y=t=>1-Math.exp(-z*w*t)/Math.sqrt(1-z*z)*Math.sin(wd*t+phi);
 const Mp=Math.exp(-z*Math.PI/Math.sqrt(1-z*z)),x0=52,x1=152,D=7.5,f=.8,N=120,mo=!v.still&&!RM();
 let ts=null;for(let k=1200;k>=0;k--){const t=6*k/1200;if(Math.abs(y(t)-1)>.02){ts=k<1200?6*(k+1)/1200:null;break}}
 const opt={W:300,H:296,s:1,at:[150,8,0],yaw:-18,pitch:17,d:0,cx:150,cy:50,line:true,nt:true},S=K3.scene(opt);
 const ph=cl(+v.ph||0,0,1),xc=mo?x0:v.still?x0+100*y(ph<f?6*ph/f:6):x1;
 S.box([150,-2.5,0],[292,5,30],{c:"steel",ds:"contact:stage",zb:-500});
 S.box([15,11,0],[22,22,26],{c:"iron",ew:.9});
 S.box([293,8,0],[6,16,26],{c:"iron",ew:.9});
 const scr={c:"steel"};
 if(mo)S.cyl([26,11,0],[290,11,0],2.2,scr,{n:14,caps:false});
 else{if(xc-16>27)S.cyl([26,11,0],[xc-16,11,0],2.2,scr,{n:14,caps:false});if(xc+16<289)S.cyl([xc+16,11,0],[290,11,0],2.2,scr,{n:14,caps:false})}
 /* marks on the rail: start (grey) and setpoint (blue), across the top and down the front face */
 S.path([[x0,.03,-15],[x0,.03,15],[x0,-5,15.03]],"mu",1,"3 3",{zb:-20});
 S.path([[x1,.03,-15],[x1,.03,15],[x1,-5,15.03]],"blue",1.4,"3 3",{zb:-20});
 const stage=(Sc,x,stub)=>{Sc.box([x,10,0],[32,20,26],{c:"blue",dp:"stage"});Sc.line([x,.6,13.05],[x,19.4,13.05],"orange",2,null,{zb:.6});
  if(stub)Sc.cyl([x+16,11,0],[x+32,11,0],2.2,scr,{n:14,caps:false})};
 let mv="";
 if(mo){const S2=K3.scene(opt);stage(S2,x0,1);const O=S.P([0,0,0]),U=S.P([1,0,0]),ux=U[0]-O[0],uy=U[1]-O[1],vals=[],kt=[];
  for(let k=0;k<=N;k++){const d=100*y(6*k/N);vals.push((d*ux).toFixed(1)+" "+(d*uy).toFixed(1));kt.push((f*k/N).toFixed(4))}vals.push(vals[N]);kt.push("1");
  mv=`<g>${S2.body()}<animateTransform attributeName="transform" type="translate" values="${vals.join(";")}" keyTimes="${kt.join(";")}" dur="${D}s" repeatCount="indefinite"/></g>`}
 else stage(S,xc,0);
 const px=x1+Mp*100;
 if(Mp>.005){S.path([[px-16,0,13.05],[px+16,0,13.05],[px+16,20,13.05],[px-16,20,13.05],[px-16,0,13.05]],"orange",1.2,"3 2",{top:1});
  S.label([px-16,20,13.05],"peak +"+sg(100*Mp,2)+"%",{dx:2,dy:-13,a:"start",c:"orange",w:700,fs:9})}
 S.label([4,-5,15],"motor",{dx:0,dy:11,a:"start",c:"mu",w:500,fs:8.5});
 S.label([x0,-5,15],"start",{dx:0,dy:11,c:"mu",w:500,fs:9});
 S.label([x1,-5,15],"setpoint",{dx:0,dy:11,c:"blue",w:700,fs:9});
 let g="";
 if(ts!=null)g=mo?`<g opacity="0">${TXT(296,12,"within 2%","end","var(--ok)",700,9.5)}<animate attributeName="opacity" values="0;1" keyTimes="0;${(f*ts/6).toFixed(4)}" calcMode="discrete" dur="${D}s" repeatCount="indefinite"/></g>`
  :TXT(296,12,"within 2% at "+sg(ts,2)+" s","end","var(--ok)",700,9.5);
 return shell(296,"Positioning stage moving to its setpoint, above the step-response graph",
  S.body()+mv+`<g data-line="skip" stroke="none">${g}</g><g data-line="skip">${P.nest}</g>`+ICON(4,16))});
noStack("osc50");
})();
