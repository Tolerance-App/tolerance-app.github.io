/* ===== d3/demos-aero-mfg.js: 3D pictures for aerospace and manufacturing demos (see d3/kit.js) =====
   Same sliders, readouts and numbers as the 2D demos (K3 keeps them); only the picture changes.
   venturi    revolved pipe cut open down the middle: streaks stretch in the throat, water columns show the drop
   lift       a real extruded wing with angle of attack, lift and weight arrows, streamlines in the end plane
   turnstall  an aircraft seen from behind, banked: the lift arrow tilts and grows to n·W
   nozzle     a converging nozzle cut open: temperature colour, streak length = speed, jet arrow = exit speed
   mach32     spherical sound waves left along the flight path and the cone they pile up on
   am32over   a printed wall in layers: blue rests on the layer below, red hangs in air
   mold32flow the mold cavity cut open: hot core, frozen skins growing in from both walls
   Pictures for demos that draw a graph under the picture (venturi, lift, turnstall, nozzle) are stacked above the
   old graph, as the PIC121 registry does; the 2D picture is untouched when the d3 flag is off. */
(function(){
if(typeof K3=="undefined")return;
const deg=Math.PI/180,mixc=K3.mix,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const sm=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const ICON=H=>`<path d="M281 ${H-9}a6 6 0 1 1 9 -3m0 -4v4h-4" style="fill:none;stroke:var(--mu);stroke-width:1.2;opacity:.55"/>`;
const fx=(x,d)=>{x=+x;return Math.abs(x)>=100?String(Math.round(x)):x.toFixed(d==null?1:d)};

/* LINE STYLE (docs/LINE_STYLE.md, wave 4): all seven pictures are line-style scenes (flat tints by face role, outlines on
   real edges only). Cutaways are labelled; fluids are drawn as thin streamlines and arrows, never as fills. */
const TXT=(x,y,t,a,c,fs)=>`<text x="${x}" y="${y}" text-anchor="${a}" style="fill:${c};font-size:${fs}px;font-weight:700;stroke:none">${t}</text>`;

/* picture above the old graph (spec demos whose picture lives in PIC121): same stacking as PIC121; the old graph is
   kept as it was and marked data-line="skip" for the colour check */
function stackPic(id,H,draw,joints){
 if(typeof PIC121=="undefined"||typeof stack119!="function")return;
 K3.reg(id,old=>{
  const raw=v=>{const s=PIC121[id];PIC121[id]=null;try{return old.run(v)}finally{PIC121[id]=s}};
  return Object.assign({},old,{run(v){const r=raw(v),o=draw(v,r),b=typeof o=="string"?o:o.body();
   r.svg=stack119(b+ICON(H),H,r.svg,"","").replace(/^<svg viewBox="([^"]*)"/,'<svg viewBox="$1" data-k3="1" data-nt="1" style="touch-action:pan-y"').replace('<g transform="translate(0 '+H+')">','<g data-line="skip" transform="translate(0 '+H+')">');return r}})});
 try{K3.NEW[id].run.p121=1;K3.NEW[id].joints=joints}catch(e){}}

/* a pipe of radius Rf(x) about the x axis, CUTAWAY: the back half-shell in steel, cut open at the mid-plane. The open
   edges (the cut rim and the two end rings) are outlined by the kit. */
function cutPipe(S,Rf,x0,x1){
 S.surf((u,w)=>{const x=x0+(x1-x0)*u,a=Math.PI*w,r=Rf(x);return [x,r*Math.cos(a),-r*Math.sin(a)]},16,6,{c:"steel"})}
/* flow streaks: short line segments whose length grows with the local speed; colour by col(x) */
function streaks(S,Rf,fr,xs,x1,step,len,col){
 fr.forEach(f=>{for(let xi=xs;xi<=x1;xi+=step){const l=len(xi);S.line([xi-l/2,f*Rf(xi),-.05],[xi+l/2,f*Rf(xi),-.05],col(xi),1.4,null,{zb:.6})}})}

/* ------------------------------------------------------------------ venturi */
stackPic("venturi",150,(v)=>{
 const V1=+v.V1,ar=Math.max(1,+v.ar),R1=1.2,R2=R1/Math.sqrt(ar),X0=-3.9,X1=3.9;
 const Rf=x=>x<=-2.1?R1:x<=-.6?R1+(R2-R1)*sm(-2.1,-.6,x):x<=.6?R2:R2+(R1-R2)*sm(.6,3,x);
 const spd=x=>V1*(R1/Rf(x))**2,dp=.5*1.225*V1*V1*(ar*ar-1),dh=dp/9.81;
 const S=K3.scene({W:300,H:150,s:30,at:[0,.2,0],yaw:-20,pitch:20,d:0,cy:80,line:true});
 cutPipe(S,Rf,X0,X1);
 streaks(S,Rf,[-.7,-.35,0,.35,.7],-3.65,3.7,.8,xi=>Math.min(.52,.08+.0038*spd(xi)),()=>"blue");
 /* two water columns on the wall taps (inlet, throat): tube walls, a thin column line, the level mark */
 const xa=-2.9,xb=0,yt=R1+1.3,lvA=R1+.9,room=lvA-R2-.2,lvB=lvA-room*dh/(dh+120);
 [[xa,lvA,R1],[xb,lvB,R2]].forEach(([x,lv,b])=>{S.line([x-.14,b,0],[x-.14,yt,0],"mu",1);S.line([x+.14,b,0],[x+.14,yt,0],"mu",1);
  S.line([x,b,0],[x,lv,0],"blue",1.2);S.line([x-.14,lv,0],[x+.14,lv,0],"blue",2.4)});
 S.line([xa+.14,lvA,0],[xb+.7,lvA,0],"mu",1,"3 3");S.line([xb+.14,lvB,0],[xb+.7,lvB,0],"mu",1,"3 3");
 if(lvA-lvB>.12)S.arrow([xb+.6,lvA,0],[xb+.6,lvB,0],"orange",{w:2.2});
 S.label([xb+.7,(lvA+lvB)/2,0],`Δh = ${dh>=1000?(dh/1000).toFixed(2)+" m":fx(dh,dh<10?1:0)+" mm"}`,{dx:14,dy:4,a:"start",c:"orange",w:700,fs:10.5,mono:true});
 S.label([xa,yt,0],"p1",{dx:-9,dy:2,a:"end",c:"mu"});S.label([xb,yt,0],"p2",{dx:-9,dy:2,a:"end",c:"mu"});
 S.label([-3.2,-R1,.2],`V1 ${fx(V1,0)} m/s`,{dx:-4,dy:14,a:"start",c:"blue",w:700,mono:true});
 S.label([2.4,-R1,.2],`V2 ${fx(V1*ar,V1*ar<100?1:0)} m/s`,{dx:34,dy:14,a:"end",c:"orange",w:700,mono:true});
 return S.body()+TXT(8,142,"cutaway: pipe cut open","start","var(--mu)",8.5)+TXT(292,12,"Δh in mm of water, gap drawn squeezed","end","var(--mu)",8.5)},
 "none: pipe flow only, the model has no supports or loads");

/* ------------------------------------------------------------------ lift */
stackPic("lift",170,(v)=>{
 const rho=+(v.rho||1.225),V=+v.V,cl_=+v.cl,W=1e4,L=.5*rho*V*V*16*cl_,aoa=cl((cl_-.35)/.1,-2,14),ra=aoa*deg;
 const c=4.4,yt=x=>5*.12*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1015*x**4),yc=x=>x<.4?.04/.16*(.8*x-x*x):.04/.36*(.2+.8*x-x*x);
 const qx=.25*c,R=(x,y)=>{const px=x*c-qx,py=y*c;return [px*Math.cos(ra)+py*Math.sin(ra),-px*Math.sin(ra)+py*Math.cos(ra)]};
 const up=[],lo=[];for(let i=0;i<=34;i+=1){const x=(1-Math.cos(Math.PI*i/34))/2;up.push(R(x,yc(x)+yt(x)));lo.push(R(x,yc(x)-yt(x)))}
 const prof=up.concat(lo.slice().reverse().slice(1,-1));
 const S=K3.scene({W:300,H:170,s:35,at:[0,.55,0],yaw:-22,pitch:12,d:0,cy:92,line:true});
 const span=3.4;
 /* the wing: one extruded section in aluminium */
 S.extrude(prof,span,{c:"alu"});
 /* streamlines in the end plane in front of the wing, hugging the section */
 const z0=span/2+.3,xle=up[0][0],xte=up[34][0],yte=up[34][1],dw=Math.tan((2+3*cl_)*deg);
 const ys=(x,top)=>{const a=top?up:lo;let b=a[0];for(const p of a)if(Math.abs(p[0]-x)<Math.abs(b[0]-x))b=p;return b[1]};
 const line=d=>{const pts=[],tp=d>0,k=Math.exp(-Math.abs(d)/1.1);for(let x=-3.6;x<=3.6;x+=.24){let y;
  if(x<xle)y=d+(ys(xle,tp)*Math.exp(-(xle-x)/.8))*k;else if(x<=xte)y=ys(x,tp)+d;else y=yte+d-(x-xte)*dw*(tp?.4:.9);
  pts.push([x,y,z0])}return pts};
 [.5,1.0,1.5,-.55].forEach(d=>S.path(line(d),"blue",1,null,{zb:-5}));
 /* incoming air: arrow length is the speed */
 const sa=Math.max(.15,V*.014);[-.55,.2,.95].forEach(y=>S.arrow([-3.6,y+.1,z0],[-3.6+sa,y+.1,z0],"blue",{w:2.2}));
 S.label([-3.6,.95,z0],`V = ${V} m/s`,{dx:-2,dy:-16,a:"start",c:"blue",w:700,mono:true});
 /* lift up from the section, weight down from it: 0.8 unit = 10 kN */
 const Lu=Math.min(2.4,L/1e4*.8),Wu=.8,ax=0;
 if(Lu>.1)S.arrow([ax,.6,0],[ax,.6+Lu,0],"ok",{w:3.2});
 S.arrow([ax,-.4,0],[ax,-.4-Wu,0],"bad",{w:3.2});
 S.label([ax,.6+Math.max(Lu,.25),0],`lift ${(L/1e3).toFixed(1)} kN`,{dx:12,dy:-3,a:"start",c:"ok",w:700,mono:true});
 S.label([ax,-.4-Wu,0],`weight 10 kN`,{dx:12,dy:2,a:"start",c:"bad",w:700,mono:true});
 const verdict=L>W*1.02?"lift > weight: climbs":L<W*.98?"lift < weight: sinks":"lift = weight: level";
 return S.body()+(TXT(8,12,`angle of attack ≈ ${Math.round(aoa)}°`,"start","var(--mu)",10)+TXT(292,12,verdict,"end",L>W*1.02?"var(--ok)":L<W*.98?"var(--bad)":"var(--orange)",10))},
 "none: a wing in free flight; lift and weight arrows only, no supports");

/* ------------------------------------------------------------------ turnstall */
function jet(S,tf){ /* a small trainer in its own axes: flies toward -z, wings along x; wings and tail in halves so each sorts on its own */
 S.cyl([0,0,2.1],[0,0,-1.7],.3,{c:"alu",tf},{n:14});
 S.cyl([0,0,-1.7],[0,0,-2.6],.3,{c:"alu",tf},{n:14,r2:.02});
 [-1,1].forEach(sg=>{
  S.box([sg*1.75,-.02,-.15],[2.9,.1,1.5],{c:"blue",tf,zb:0});
  S.box([sg*.9,.04,1.85],[1.2,.07,.7],{c:"steel",tf,zb:0})});
 S.box([0,.65,1.7],[.08,.7,.8],{c:"steel",tf})}
stackPic("turnstall",170,(v)=>{
 const Vs=+v.Vs,ph=+v.ph,r=ph*deg,n=1/Math.cos(r);
 const S=K3.scene({W:300,H:170,s:28,at:[0,.15,0],yaw:-30,pitch:15,d:0,cy:90,line:true});
 jet(S,K3.tf([0,0,0],0,0,ph));
 const sc=.6,tx=-Math.sin(r),ty=Math.cos(r),O=[0,.1,.1];
 /* weight down (1 W), lift along the wing normal (n·W), and the part of lift that turns the aircraft */
 S.arrow([0,-.1,.1],[0,-.1-sc,.1],"bad",{w:3.2});
 S.arrow(O,[tx*n*sc,.1+ty*n*sc,.1],"ok",{w:3.4});
 if(ph>3){S.line(O,[0,.1+sc,.1],"ok",1.2,"3 3");S.line([0,.1+sc,.1],[tx*n*sc,.1+sc,.1],"ok",1.2,"3 3");S.label([tx*n*sc*.5,.1+sc,.1],"turns it",{dx:0,dy:-8,c:"mu",fs:9.5})}
 S.label([tx*n*sc,.1+ty*n*sc,.1],`lift = ${n.toFixed(2)}·W`,{dx:tx<-.15?-8:8,dy:-4,a:tx<-.15?"end":"start",c:"ok",w:700,mono:true});
 S.label([0,-.1-sc,.1],"W",{dx:10,dy:6,a:"start",c:"bad",w:700});
 return S.body()+(TXT(8,12,`bank ${ph}°`,"start","var(--mu)",10)+TXT(292,12,`stall ${fx(Vs/Math.sqrt(Math.cos(r)))} m/s (level ${Vs})`,"end","var(--orange)",10))},
 "none: an aircraft in a steady banked turn; lift and weight arrows only, no supports");

/* ------------------------------------------------------------------ nozzle */
stackPic("nozzle",150,(v)=>{
 const dh=+v.dh,V1=+v.V1,V2=Math.sqrt(V1*V1+2*dh*1000),R1=1.2,R2=.48,X0=-3,X1=2;
 const g=x=>sm(-1.9,.1,x),Rf=x=>R1+(R2-R1)*g(x),Vl=x=>V1+(V2-V1)*g(x);
 const S=K3.scene({W:300,H:150,s:36,at:[.7,0,0],yaw:-20,pitch:20,d:0,cy:80,line:true});
 const cool=cl(dh/170,0,1);
 cutPipe(S,Rf,X0,X1);
 /* hot gas (orange) turns blue as enthalpy becomes speed; streak length = local speed */
 streaks(S,Rf,[-.7,-.35,0,.35,.7],-2.75,1.9,.66,xi=>Math.min(.44,.05+.0007*Vl(xi)),xi=>(cool*g(xi)*.95+.03*(1-cool))>.45?"blue":"orange");
 /* arrows: length is the speed (1 unit = 220 m/s) */
 const a1=V1/220,a2=V2/220;
 if(a1>.1)S.arrow([X0-a1-.15,0,0],[X0-.15,0,0],"orange",{w:3});
 S.arrow([X1+.15,0,0],[X1+.15+Math.max(.2,a2),0,0],"blue",{w:3.4});
 return S.body()+TXT(8,14,`in ${V1} m/s, hot`,"start","var(--orange)",10)+TXT(292,14,`out ${fx(V2,0)} m/s, cooler`,"end","var(--blue)",10)+TXT(150,136,`${dh} kJ/kg of enthalpy became speed`,"middle","var(--mu)",9.5)+TXT(8,136,"cutaway","start","var(--mu)",8.5)},
 "none: gas flow only, the model has no supports or loads");

/* ------------------------------------------------------------------ mach32 */
K3.pic("mach32",(v,r)=>{
 const a=Math.sqrt(1.4*287*(+v.T)),M=v.M!=null?+v.M:(+v.V)/a,n=6,u=Math.min(.25,4.5/(Math.max(1,M)*n));
 const S=K3.scene({W:300,H:200,s:42,at:[-1.7,0,0],yaw:-30,pitch:20,d:0,cy:96,cx:140,line:true});
 /* each sound wave is a sphere left on the flight path: drawn as its two great circles (side and top) */
 const circ=(cx,rr,pl)=>{const q=[];for(let k=0;k<=36;k++){const t=k/36*2*Math.PI;q.push(pl?[cx+rr*Math.cos(t),rr*Math.sin(t),0]:[cx+rr*Math.cos(t),0,rr*Math.sin(t)])}return q};
 for(let i=n;i>=1;i--){S.path(circ(-M*i*u,i*u,1),"blue",1,null,{zb:.5});S.path(circ(-M*i*u,i*u,0),"blue",.8,null,{zb:.5})}
 if(M>1){const mu=Math.asin(1/M),Lc=n*u*Math.sqrt(M*M-1)+.08,bx=-Lc*Math.cos(mu),br=Lc*Math.sin(mu);
  S.line([bx,br,0],[0,0,0],"orange",2.2,null,{zb:.6});S.line([bx,-br,0],[0,0,0],"orange",2.2,null,{zb:.6});
  const base=[];for(let k=0;k<=36;k++){const t=k/36*2*Math.PI;base.push([bx,br*Math.cos(t),br*Math.sin(t)])}S.path(base,"orange",1.2,"4 3",{zb:.6});
  S.label([bx*.55,br*.55,0],"μ = "+(mu/deg).toFixed(1)+"°",{dx:-6,dy:-34,a:"middle",c:"orange",w:700,mono:true,lead:true})}
 /* the aircraft sits at the apex, flying to the right: fuselage, nose, two wing halves */
 S.cyl([-.9,0,0],[.25,0,0],.09,{c:"alu"},{n:12});S.cyl([.25,0,0],[.7,0,0],.09,{c:"alu"},{n:12,r2:.01});
 [-1,1].forEach(sg=>S.extrude([[0,.08],[-.6,.62],[-.76,.62],[-.64,.08]],.035,{c:"steel",tf:K3.tf([0,-.02,0],sg>0?90:-90,0,0),zb:sg*.3}));
 S.arrow([.9,0,0],[1.9,0,0],"mu",{w:2.2});S.label([1.9,0,0],"V",{dx:5,dy:-7,a:"start",c:"mu",w:700});
 const t=M>1?"supersonic: waves pile up on the cone":M>.99?"Mach 1: waves pile up in front":"subsonic: waves run ahead of the aircraft";
 return S.svg(TXT(150,192,t,"middle","var(--mu)",10)+TXT(8,192,"waves: side and top circles","start","var(--mu)",8.5))});
try{K3.NEW.mach32.joints="none: an aircraft in free flight; the model is sound waves only, no supports or loads"}catch(e){}

/* ------------------------------------------------------------------ am32over */
K3.pic("am32over",(v)=>{
 const th=+v.th,lh=+v.lh,ew=+v.ew,st=lh*Math.tan(th*deg),sup=cl(1-st/ew,0,1),N=6,Kw=3,h=lh*Kw,w=ew*Kw,dx0=st*Kw,dx=Math.min(dx0,w*.94),x0=-2.4,depth=2.4;
 const S=K3.scene({W:300,H:200,s:28,at:[.4,1.5,0],yaw:-24,pitch:16,d:0,cy:134,line:true,nt:true});
 /* layers touch (no gap): blue rests on the layer below, orange hangs in air. Layer i holds layer i+1 (contact). */
 let top=0,nl=0;
 for(let i=0;i<N;i++){if(x0+i*dx+w>5.5||i*h>3.3)break;nl=i+1}
 for(let i=0;i<nl;i++){const x=x0+i*dx,y=i*h+h/2;
  const s=i==0?w:Math.max(0,Math.min(w,(x0+(i-1)*dx+w)-x)),mk=c=>i<nl-1?{c,dp:"L"+i,ds:"contact:L"+(i+1)}:{c,dp:"L"+i};
  if(s>.001)S.box([x+s/2,y,0],[s,h,depth],mk("blue"));
  if(s<w-.001)S.box([x+s+(w-s)/2,y,0],[w-s,h,depth],mk("orange"));
  top=i}
 S.line([x0,0,depth/2+.02],[x0,(top+1)*h+.5,depth/2+.02],"mu",1,"3 3");
 const hx=x0+top*dx+w/2,hy=(top+1)*h;
 S.cyl([hx,hy+.4,0],[hx,hy+.01,0],.22,{c:"brass"},{r2:.06,n:14});S.cyl([hx,hy+.4,0],[hx,hy+.85,0],.22,{c:"alu"},{n:14});
 S.label([x0,(top+1)*h+.5,depth/2],"vertical",{dx:-8,dy:2,a:"end",c:"mu",fs:10});
 S.label([x0+w*.5,h/2,depth/2],"rests on the layer below",{dx:50,dy:44,a:"start",c:"blue",w:700,fs:10,lead:true});
 if(sup<.8&&top>=1)S.label([x0+dx+w*.9,h*1.5,depth/2],"hangs in air",{dx:70,dy:46,a:"start",c:"orange",w:700,fs:10,lead:true});
 const T=(x,y,t,a,c,fs,wt)=>`<text x="${x}" y="${y}" text-anchor="${a}" style="fill:${c};font-size:${fs}px;font-weight:${wt||700};stroke:none">${t}</text>`;
 return S.svg(T(150,16,`θ = ${th}° · step ${st.toFixed(3)} mm per layer`,"middle","currentColor",10)+T(8,29,`layers drawn ${Math.round(Kw*28)}× size`+(dx<dx0?", step drawn shorter":""),"start","var(--mu)",9.5,600))});

/* ------------------------------------------------------------------ mold32flow */
K3.pic("mold32flow",(v)=>{
 const s=+v.s,Tm=+v.Tm,Tw=+v.Tw,u=+v.u,Lf=+v.Lf;
 const kT=Math.max(.2,(Tm-Tw)/190),reach=Math.max(10,95*s*kT*(.55+.45*u/100)*Math.sqrt(s/1.5)),L=Math.min(reach,Lf),ok=reach>=Lf;
 const k=6.4/Lf,hh=.2+.12*s,x0=-3.2,zw=1.5,Lc=Lf*k;
 const S=K3.scene({W:300,H:140,s:30,at:[-.25,-.2,0],yaw:-28,pitch:17,d:0,cy:50,line:true});
 /* mold CUTAWAY at the mid-plane: lower half (with a front lip) and back wall in iron; the melt sits in the cavity */
 const mc={c:"iron",ds:"contact:melt",ew:.9};
 S.box([x0+Lc/2,-hh-.3,.3],[Lc+1.2,.6,zw*2+.6],Object.assign({},mc,{zb:-5}));
 S.box([x0+Lc/2,-(hh+.6)/2,-zw-.3],[Lc+1.2,hh+.6,.6],Object.assign({},mc,{zb:-6}));
 /* melt, lower half: frozen skin (blue) grows up from the wall, hot core (orange) on top, up to the cut plane */
 const sk=x=>Math.min(1,Math.pow(Math.max(0,x)/reach,1.3))*hh,NP=14,m0=x=>x0+x*k;
 const skin=[],core=[];let xe=L;
 for(let i=0;i<=NP;i++){const x=L*i/NP;skin.push([m0(x),-hh+sk(x)])}
 for(let i=NP;i>=0;i--)skin.push([m0(L*i/NP),-hh]);
 S.extrude(skin,zw*2,{c:"blue",dp:"melt",zb:-.3});
 for(let i=0;i<=NP;i++){const x=L*i/NP;if(hh-sk(x)<.02){xe=x;break}}
 if(xe>0){const top=[],bot=[];for(let i=0;i<=NP;i++){const x=xe*i/NP;top.push([m0(x),0]);bot.push([m0(x),-hh+sk(x)])}
  S.extrude(top.concat(bot.reverse()),zw*2,{c:"orange",dp:"melt",zb:.15})}
 /* the part of the cavity the melt has not reached: dashed outline only */
 if(!ok){const xa=m0(L),xb=x0+Lc,ring=[[xa,0,-zw],[xb,0,-zw],[xb,0,zw],[xa,0,zw],[xa,0,-zw]];S.path(ring,"bad",1.4,"4 3",{zb:.5});
  S.label([(xa+xb)/2,0,0],"empty",{dx:0,dy:-26,c:"bad",w:800,lead:true})}
 /* gate: the melt enters here (an arrow, the melt is a fluid) */
 S.arrow([x0-1.9,-hh/2,0],[x0-.05,-hh/2,0],"orange",{w:3});
 S.label([x0-1.2,-hh/2+.2,0],"gate",{dx:-2,dy:-15,a:"middle",c:"orange",w:700,lead:true});
 S.label([x0+Lc,0,-zw],"far corner",{dx:-2,dy:-14,a:"end",c:"mu",w:700,lead:true});
 return S.svg(TXT(6,128,"■ hot melt","start","var(--orange)",10)+TXT(76,128,"■ frozen skin, growing from the wall","start","var(--blue)",10)+TXT(294,138,"cutaway at the mid-plane, wall drawn thicker","end","var(--mu)",8.5))});
})();
