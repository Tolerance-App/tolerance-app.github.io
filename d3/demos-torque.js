/* ===== d3/demos-torque.js: 3D pictures for Physics 1 rotation, torque and oscillations =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   ph-wrench   An open-end spanner on a hex bolt in a block, seen from above and to the side so the push, the handle and
               the lever arm all read at once. The force arrow stays in the plane the wrench turns in.
   ph-seesaw   A real plank on a wedge fulcrum, two kids (taller with mass), tilts by the net torque.
   ph-pulley   A solid wheel on a fixed axle under a ceiling beam, string and a hanging block; spokes show the spin.
   ph-skater   Skater on ice seen from above and in front: arms (with weights) swing in and out, ω arrow on the ice.
   ph-spring   Block on a rail with a real coil spring (S.tube); the 2D graph and KE/PE bars stay underneath.
   ph-pendulum Bob on a string under a ceiling bar, with its shadow on the floor and the release arc.
   ph-race     Four lanes on one tilted ramp: sliding block, sphere, disk and hoop with marks that show the rolling.
   Local helpers (could move to the kit): lerpP, scrn (screen direction of a 3D vector), ring (circle path). */
(function(){
if(typeof K3=="undefined")return;
const deg=Math.PI/180,g=9.8;
const f1=x=>String(Math.round(x*10)/10),fx=(x,d)=>(+x).toFixed(d==null?1:d).replace("-","−");
const lerpP=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const txt=(x,y,s,o)=>{o=o||{};return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a||"middle"}" style="font-size:${o.fs||10}px;${o.w?"font-weight:"+o.w+";":""}${o.c?"fill:"+o.c+";":""}stroke:none">${s}</text>`};
const ring=(c,r,n,y)=>{const p=[];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI;p.push([c[0]+r*Math.cos(a),y==null?c[1]:y,c[2]-r*Math.sin(a)])}return p};

/* ---------------------------------------------------------------- ph-wrench */
K3.pic("ph-wrench",(v)=>{
 const r=v.r,th=v.th*deg,F=v.F,U=10;                 /* U: world units per metre (handle 0.42 m → 4.2) */
 const S=K3.scene({W:300,H:200,s:41,at:[1.85,0,0],yaw:-16,pitch:54,cy:112,line:true,nt:true});
 /* line style: iron block (top face y = 0) under a brass hex bolt; a steel open-end spanner grips the head's two flats */
 S.box([0,-.3,0],[1.7,.6,1.7],{c:"iron",ds:"contact:bolt",ew:.9,zb:-300});
 const hx=[];for(let i=0;i<6;i++)hx.push([.29*Math.cos(i*Math.PI/3),.29*Math.sin(i*Math.PI/3)]);
 S.cyl([0,0,0],[0,.05,0],.42,{c:"steel",ds:"contact:bolt",dp:"bolt",ew:.9,zb:-250},{n:24});
 S.extrude(hx,.225,{c:"brass",dp:"bolt",ds:"contact:wrench",tf:K3.tf([0,.1625,0],90,0,0)});
 S.extrude(hx,.115,{c:"brass",dp:"bolt",zb:200,tf:K3.tf([0,.3325,0],90,0,0)});
 S.cyl([0,.39,0],[0,.4,0],.2,{c:"brass",dp:"bolt",role:30,zb:300},{n:16});
 /* open-end spanner: profile in local x-y (jaw opens toward −x), plate lying in the x-z plane at head height */
 const R0=.66,P=[],a2=a=>[R0*Math.cos(a*deg),R0*Math.sin(a*deg)];
 for(let a=24;a<=150;a+=18)P.push(a2(a));
 P.push([-.6,.256],[.3,.256],[.3,-.256],[-.6,-.256]);
 for(let a=210;a<=336;a+=18)P.push(a2(a));
 P.push([.95,-.19],[2.6,-.16],[4.0,-.15],[4.28,-.09],[4.36,0],[4.28,.09],[4.0,.15],[2.6,.16],[.95,.19]);
 S.extrude(P,.15,{c:"steel",dp:"wrench",tf:K3.tf([0,.2,0],90,0,0)});
 /* hand point and force, in the turning plane */
 const y=.33,hp=[r*U,y,0],ux=Math.cos(th),uz=-Math.sin(th),L=F*.022;
 /* r: distance from the bolt axis to the hand, as a dimension line in front of the handle */
 const zd=1.5;S.line([0,y,zd],[hp[0],y,zd],"mu",1,null);S.line([0,y,zd-.14],[0,y,zd+.14],"mu",1);S.line([hp[0],y,zd-.14],[hp[0],y,zd+.14],"mu",1);
 S.dot(hp,3.2,"orange");
 if(L>.08){const tail=[hp[0]-L*ux,y,hp[2]-L*uz];
  S.arrow(tail,hp,"orange",{w:2.8});
  S.line([hp[0]-2.1*ux,y,hp[2]-2.1*uz],[hp[0]+2.1*ux,y,hp[2]+2.1*uz],"orange",1,"2 4");
  /* labels: tried at 24 spots around their point; take the one furthest from the spanner, the arrow, the line of action and the block */
  const sg=(q,a0,b0)=>{const dx=b0[0]-a0[0],dy=b0[1]-a0[1],l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((q[0]-a0[0])*dx+(q[1]-a0[1])*dy)/l2));return Math.hypot(q[0]-a0[0]-t*dx,q[1]-a0[1]-t*dy)};
  const h0=S.P([0,.2,0]),h1=S.P([4.36,.2,0]),l0=S.P([hp[0]-2.1*ux,y,hp[2]-2.1*uz]),l1=S.P([hp[0]+2.1*ux,y,hp[2]+2.1*uz]),dm0=S.P([0,y,zd]),dm1=S.P([hp[0],y,zd]),bk=S.P([0,0,0]),ph=S.P(hp),pt0=S.P(tail);
  const pick=(pt,extra)=>{let best=null;for(let i=0;i<12;i++)for(const R of [15,22,30,40,50]){const an=i*Math.PI/6,q=[pt[0]+R*Math.cos(an),pt[1]+R*Math.sin(an)],sc=Math.min(q[0]-10,290-q[0],q[1]-20,190-q[1],sg(q,h0,h1)-9,sg(q,l0,l1)-3,sg(q,dm0,dm1)-4,Math.hypot(q[0]-bk[0],q[1]-bk[1])-52,extra?extra(q):9)-R*.05;
   if(!best||sc>best.sc)best={sc,q}}return best};
  const bf=pick(pt0,q=>sg(q,pt0,ph)-4);
  S.label(tail,"F",{dx:bf.q[0]-pt0[0],dy:bf.q[1]-pt0[1]+4,c:"orange",w:700});
  if(Math.abs(Math.sin(th))>.02){const t0=-hp[0]*ux,ft=[hp[0]+t0*ux,y,t0*uz];
   S.line([0,y,0],ft,"blue",2.2,"4 3",{top:1});{const mp=S.P(lerpP([0,y,0],ft,.5)),bl=pick(mp,q=>sg(q,S.P([0,y,0]),S.P(ft))-9),ok=false;S.label(ok?lerpP([0,y,0],ft,.5):[0,y,0],"lever arm",ok?{dx:bl.q[0]-mp[0],dy:bl.q[1]-mp[1]+4,c:"blue",w:700}:{dx:-8,dy:-58,a:"end",c:"blue",w:700})}}}
 S.label([0,.35,0],"bolt",{dx:-62,dy:-30,a:"end",c:"mu",lead:true});
 return S.svg(`<text x="296" y="14" text-anchor="end" style="font-size:11px;font-weight:700;fill:var(--mu);font-family:'JetBrains Mono',monospace;stroke:none">r = ${fx(r,2)} m</text>`)});

/* ---------------------------------------------------------------- ph-seesaw (line style) */
/* An aluminium plank pinned between two iron side plates (a clevis pin of steel through the plank); two kids stand on it:
   blue = left (counterclockwise torque), orange = right. Weights as arrows from the feet. The plank tilts by the net torque. */
K3.pic("ph-seesaw",(v,r)=>{
 const n=v.m1*g*v.d1-v.m2*g*v.d2,bal=Math.abs(n)<.5,phi=bal?0:Math.max(-10,Math.min(10,n/40));
 const S=K3.scene({W:300,H:184,s:52,at:[0,-.05,0],yaw:-14,pitch:14,cy:108,line:true,nt:true});
 const Y0=-1.0,HL=2.2,zp=.36,NS=8,sw=HL*2/NS;
 [-1,1].forEach(q=>S.extrude([[-.62,Y0],[.62,Y0],[.17,.17],[-.17,.17]],.1,{c:"iron",ds:"pin:plank",ew:.9,zb:q<0?-3:-1,tf:K3.tf([0,0,q*(zp+.05)],0,0,0)}));
 [[-.53,-.46],[-.46,-.36],[-.36,.36],[.36,.46],[.46,.53]].forEach((q,i)=>S.cyl([0,0,q[0]],[0,0,q[1]],.07,{c:"steel",ds:"pin:plank",ew:.9,zb:[-4,-3.4,-2.5,-1.4,.3][i]},{n:10,caps:i==0||i==4}));
 const T=K3.tf([0,0,0],0,0,phi),rot=(x,y)=>T([x,y,0]);
 const xs=[-v.d1,v.d2],seg=x=>Math.max(0,Math.min(NS-1,Math.floor((x+HL)/sw)));
 for(let i=0;i<NS;i++){const x0=-HL+(i+.5)*sw,ds=i==seg(xs[0])?"contact:kidL":i==seg(xs[1])?"contact:kidR":null;
  S.box([x0,0,0],[sw+.005,.15,zp*2],Object.assign({c:"alu",dp:"plank",zb:-2,tf:T},ds?{ds}:{}))}
 const kid=(x,m,col,nm,sg)=>{const b=rot(x,.1),h=.5+m*.011,p=dy=>[b[0],b[1]+dy,b[2]];
  S.cyl(p(0),p(h),.2,{c:col,dp:nm,zb:5},{n:14});S.sphere(p(h+.17),.19,{c:col,dp:nm,zb:5},12);
  {const q=dy=>[b[0],b[1]+dy,zp+.18];S.arrow(q(-.2),q(-.2-m*.016),col)}   /* b392: in front of the plank and the stand, so the whole weight arrow shows */
  S.label(p(h+.17),m+" kg",{dx:sg*17,dy:4,a:sg<0?"end":"start",c:col,w:700,mono:true})};
 kid(-v.d1,v.m1,"blue","kidL",-1);kid(v.d2,v.m2,"orange","kidR",1);
 return S.svg(txt(150,16,bal?"balanced":n>0?"tips left":"tips right",{fs:12,w:700,c:bal?"var(--ok)":"var(--bad)"}))});

/* ---------------------------------------------------------------- ph-pulley (line style) */
/* Steel wheel on a steel axle held by two iron plates that hang from an iron beam; light string to an orange block.
   One blue spoke shows the spin. Same numbers and geometry as before. */
K3.pic("ph-pulley",(v,r)=>{
 const a=v.m*g/(v.m+v.M/2),t=v.t,y=Math.min(1.2,a*t*t/2),R=.1,th=y/R;
 const rp=.85,hz=.1+.006*v.M,S=K3.scene({W:300,H:264,s:50,at:[0,-.8,0],yaw:-22,pitch:9,cx:112,cy:140,line:true,nt:true});
 const yb=rp+.6;
 S.box([0,yb,0],[2.4,.16,.7],{c:"iron",ds:"contact:plate",ew:.9,world:"fixed",mf:"-y"});
 S.box([0,(yb-.08-.25)/2,-.19],[.3,yb-.08+.25,.1],{c:"iron",dp:"plate",ds:"fixed:axle",ew:.9,zb:-.3});
 [[-.23,-hz],[-hz,hz],[hz,hz+.1]].forEach((q,i)=>S.cyl([0,0,q[0]],[0,0,q[1]],.06,{c:"steel",dp:"axle",ds:"bearing:wheel",ew:.9,zb:[-.5,-.2,3][i]},{n:12,caps:i!=1}));
 S.cyl([0,0,-hz],[0,0,hz],rp,{c:"steel",dp:"wheel",ds:"contact:string",ew:.9},{n:32});/* R is fixed (10 cm): a heavier pulley is a thicker disk */
 for(let i=0;i<3;i++)[1,-1].forEach(sg=>S.box([sg*(.065+rp*.9/2),0,hz+.012],[rp*.9,.075,.02],{c:i?"alu":"blue",dp:"wheel",zb:1.5,tf:K3.tf([0,0,0],0,0,-th/deg+i*60)}));
 const top=-(rp+.4)-y*1.2,bh=.34+.07*v.m,bw=.64;
 S.tube([[rp+.022,0,0],[rp+.022,top+.08,0]],.022,{c:"alu",dp:"string",zb:.5},5);
 S.box([rp+.022,top-bh/2,0],[bw,bh,.5],{c:"orange",dp:"block",ds:"contact:string"});
 S.cyl([rp+.022,top,0],[rp+.022,top+.1,0],.05,{c:"alu",dp:"string"},{n:8});
 if(a>.01){const ax=rp+.022+bw/2+.3,ay=top-bh/2;S.arrow([ax,ay+.55,0],[ax,ay-.25,0],"ok",{w:2.4,top:false});S.label([ax,ay+.2,0],"a",{dx:10,dy:2,a:"start",c:"ok",w:700})}
 S.label([-rp*.7,-rp*.7,.2],"pulley",{dx:-34,dy:30,a:"end",c:"mu",lead:true});
 const tx=txt(296,12,"fixed axle · light string · R = 10 cm",{a:"end",fs:10,c:"var(--mu)",w:700})+txt(296,40,"free fall: 9.8 m/s²",{a:"end",fs:10,c:"var(--mu)"})+txt(296,56,"this block: "+fx(a,2)+" m/s²",{a:"end",fs:10.5,w:700,c:"var(--ok)"});
 return S.svg(tx)});

/* ---------------------------------------------------------------- ph-skater (line style) */
/* Seen from above and in front. Grey body, orange arms, iron weights, aluminium head; no ice is drawn.
   The arms (and weights) swing in and out, the head turns with the spin; the green arc is ω. */
K3.pic("ph-skater",(v,r)=>{
 const Iout=4,Iin=1.2,I=Iout+(Iin-Iout)*v.arm,w=Iout*v.w0/I,A=r&&isFinite(r.a393)?r.a393:w*v.t*.35;   /* b393: the 2D run's integrated angle */
 const reach=.6+1.3*(1-v.arm),S=K3.scene({W:300,H:200,s:44,at:[0,.3,0],yaw:0,pitch:44,cy:112,line:true,nt:true});
 S.box([0,.07,0],[.5,.14,.3],{c:"rubber",dp:"skater",zb:-.4});
 S.cyl([-.08,.14,0],[-.08,.78,0],.09,{c:"iron",dp:"skater",zb:-.3},{n:12});S.cyl([.08,.14,0],[.08,.78,0],.09,{c:"iron",dp:"skater",zb:-.3},{n:12});
 const T=K3.tf([0,0,0],0,A/deg,0);
 S.cyl([0,.7,0],[0,1.35,0],.23,{c:"steel",dp:"skater"},{n:16,r2:.25});
 S.sphere([0,1.5,0],.17,{c:"alu",dp:"skater",tf:T},12);
 S.box([.17,1.48,0],[.1,.07,.07],{c:"iron",dp:"skater",tf:T});
 const hy=1.28,hand=s=>[s*reach*Math.cos(A),hy,-s*reach*Math.sin(A)];
 [1,-1].forEach(s=>{const h=hand(s);S.cyl([s*.235*Math.cos(A),hy,-s*.235*Math.sin(A)],lerpP(h,[0,hy,0],.2/Math.max(reach,.3)),.07,{c:"orange",dp:"skater",zb:.1},{n:12,caps:false});S.cyl(lerpP(h,[0,hy,0],.2/Math.max(reach,.3)),h,.13,{c:"iron",dp:"skater",zb:.1},{n:14})});
 S.path(ring([0,hy,0],reach,32),"orange",1,"3 4");
 /* b350: the arc runs round the near side (it ran round the back, its head behind the arm), traversed the other way
    so it shows the same sense of turning */
 /* b392: the kit's curl; the head end advances with ω = I₀ω₀/I over the sliders' own range */
 S.curl([0,.02,0],[0,1,0],.95,{col:"ok",v,val:q=>Iout*q.w0/(Iout+(Iin-Iout)*q.arm),from:[.95*Math.cos(147*deg),.02,.95*Math.sin(147*deg)]});
 return S.svg(txt(4,12,"seen from above · no outside torque"+(v.t?" · shown slowed down":""),{a:"start",fs:10,c:"var(--mu)",w:700})+txt(4,26,"ω = "+fx(w,1)+" rad/s",{a:"start",fs:10,c:"var(--ok)",w:700,mono:1}))});
try{K3.NEW["ph-skater"].joints="none: a spinning skater on frictionless ice with no outside torque; the ice is not drawn and the model has no supports"}catch(e){}

/* ---------------------------------------------------------------- ph-spring (line style) */
/* Steel coil from an iron wall (hatched) to a blue block that slides on an iron rail. The old graph and KE/PE bars stay underneath. */
K3.pic("ph-spring",(v,r)=>{
 const TT=6,w=Math.sqrt(v.k/v.m),t=v.t,x=v.A*Math.cos(w*t),E=v.k*v.A*v.A/2,pe=v.k*x*x/2,ke=E-pe,K=7;
 const S=K3.scene({W:300,H:240,s:34,at:[-.3,.3,0],yaw:0,pitch:22,cy:66,line:true,nt:true});
 const xw=-3.55,xb=x*K,bw=.6+.15*v.m,bh=.36+.1*v.m,xl=xb-bw/2;/* a heavier block is a bigger block */
 S.box([-.3,-.2,0],[7.6,.4,1.3],{c:"iron",ds:"contact:block",ew:.9,zb:-200,world:"ground",mf:"+y"});
 S.wall([xw-.2,.55,0],[.4,1.5,1.3],"spring",{face:"+x",gm:1,nw:1});   /* nw: no world word (new drawing): the frame has no spot the coil, the -A..A marks and the captions leave clear at every slider position */   /* gm: the new drawing keeps the hatch (K3.GROUNDMARK): plain, the wall read as a post */
 const ks=Math.max(0,Math.min(1,((+v.k||40)-5)/95)),turns=6+6*ks,N=4*Math.round(turns*1.5),rw=.03+.04*ks,x0=xw-.2;/* a stiffer spring: thicker wire, more tightly wound */
 const Lc=xl+.15-x0;
 const pt=i=>{const u=i/N,rr=.27*Math.min(1,u/.05,(1-u)/.05),ph=2*Math.PI*turns*u;return [x0+u*Lc,.45+rr*Math.cos(ph),rr*Math.sin(ph)]};
 for(let k=0;k<4;k++){const p=[];for(let i=k*N/4;i<=(k+1)*N/4;i++)p.push(pt(i));S.tube(p,rw,{c:"steel",dp:"spring",ds:"contact:block"},4)}
 S.box([xb,.2+bh/2,0],[bw,bh,.8],{c:"blue",dp:"block",ds:"contact:spring"});
 const hiA=v.A*K*34<26?2.0:1.5;/* small A: lift the A labels (and their ticks) so they stand clear of the "0" */
 [[0,"0",1.5,1.1],[v.A*K,"A",hiA,hiA-.4],[-v.A*K,"−A",hiA,hiA-.4]].forEach((q,i)=>{S.line([q[0],0,0],[q[0],q[3],0],"mu",1,"2 3");S.label([q[0],q[2],0],q[1],i==0?{dy:-5,fs:10,w:700,c:"mu"}:{dx:i==1?3:-3,dy:-5,a:i==1?"start":"end",fs:10,w:700,c:"mu"})});/* A / −A stand out to either side of the 0 */
 const Fr=PH.frame({x:"t (s)",y:"x (m)",xr:[0,TT],yr:[-.3,.3],xs:1,ys:.15,h:118,L:36,R:226,Tp:8}),X=Fr.X,Y=Fr.Y,pts=[];
 for(let i=0;i<=200;i++){const q=TT*i/200;if(q>t)break;pts.push([q,v.A*Math.cos(w*q)])}pts.push([t,x]);
 const pth=pts.map((p,i)=>(i?"L":"M")+f1(X(p[0]))+" "+f1(Y(p[1]))).join("");
 let gb=pts.length>1?`<path d="${pth}" style="stroke:var(--blue);stroke-width:2;fill:none"/>`:"";
 gb+=`<circle cx="${f1(X(t))}" cy="${f1(Y(x))}" r="3.5" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.5"/>`;
 const B=e=>e/E*84,bx2=244,base=204;
 let bars=[[ke,"var(--blue)","KE"],[pe,"var(--ok)","PE"]].map((q,i)=>`<rect x="${bx2+i*26}" y="${f1(base-B(q[0]))}" width="18" height="${f1(B(q[0]))}" rx="2" style="fill:${q[1]};stroke:none"/>`+txt(bx2+9+i*26,base+12,q[2],{fs:9,w:700,c:q[1]})).join("");
 bars+=`<path d="M238 ${base}L294 ${base}M238 ${f1(base-B(E))}L294 ${f1(base-B(E))}" style="stroke:var(--mu);stroke-width:1;fill:none"/>`;
 const ex=txt(4,12,"frictionless floor · x = 0 is where the spring is relaxed",{a:"start",fs:10,c:"var(--mu)",w:700})+bars+`<g transform="translate(0,108)">${Fr.g}${gb}${Fr.ax}</g>`;
 return S.svg(`<g data-line="skip">${ex}</g>`)});

/* ---------------------------------------------------------------- ph-pendulum (line style) */
/* Orange bob on a light string from a steel pin held by two iron plates under an iron ceiling bar. */
K3.pic("ph-pendulum",(v,r)=>{
 const L=v.L,a0=v.a*deg,DT=.004,n=Math.round(v.t/DT);let th=a0,om=0;const fa=q=>-g/L*Math.sin(q);
 for(let i=0;i<n;i++){const k1=fa(th),l1=om,k2=fa(th+l1*DT/2),l2=om+k1*DT/2,k3=fa(th+l2*DT/2),l3=om+k2*DT/2,k4=fa(th+l3*DT),l4=om+k3*DT;th+=DT*(l1+2*l2+2*l3+l4)/6;om+=DT*(k1+2*k2+2*k3+k4)/6}
 const PS=66,S=K3.scene({W:300,H:210,s:PS,at:[0,0,0],yaw:-24,pitch:11,cx:150,cy:52,line:true,nt:true});
 const br=.11+.05*Math.sqrt(v.m);
 S.box([0,.14,0],[1.5,.2,.7],{c:"iron",ew:.9});
 const bob=[L*Math.sin(th),-L*Math.cos(th),0];
 const arc=[];for(let i=0;i<=24;i++){const a=-a0+2*a0*i/24;arc.push([L*Math.sin(a),-L*Math.cos(a),0])}
 S.path(arc,"mu",1,"3 3");S.line([0,0,0],[0,-L-.12,0],"mu",1,"2 4");
 [-1,1].forEach(q=>S.box([0,-.105,q*.28],[.2,.3,.06],{c:"iron",ds:"pin:string",ew:.9,zb:q<0?-3:-1}));
 [[-.335,-.31],[-.31,-.25],[-.25,.25],[.25,.31],[.31,.335]].forEach((q,i)=>S.cyl([0,0,q[0]],[0,0,q[1]],.035,{c:"steel",ds:"pin:string",ew:.9,zb:[-4,-3.4,-2.5,-1.4,.3][i]},{n:12,caps:i==0||i==4}));
 S.cyl([0,0,-.29],[0,0,.29],.06,{c:"alu",dp:"string",zb:-2},{n:14});
 S.tube([[0,-.075,0],bob],.012,{c:"alu",dp:"string",zb:-1.5},4);
 S.sphere(bob,br,{c:"orange",dp:"bob",ds:"contact:string"},16);
 S.label([L*Math.sin(a0),-L*Math.cos(a0),0],"θ₀",{dx:Math.round(br*PS+10),dy:4,a:"start",c:"mu",w:700});
 return S.svg(txt(4,12,"g = 9.8 m/s² · no air drag",{a:"start",fs:10,c:"var(--mu)",w:700})+txt(296,12,"θ₀ = "+v.a+"°",{a:"end",fs:10,c:"var(--mu)",w:700}))});

/* ---------------------------------------------------------------- ph-race (line style) */
/* An iron ramp with four lanes; block (steel), sphere (brass), disk (copper), hoop (blue) released together. */
K3.pic("ph-race",(v,r)=>{
 const th=v.th*deg,sn=Math.sin(th),Ls=v.h/sn,t=v.t,LR=4+(v.h-.5)/2.5*3.4,Rr=.4,LANE=2.1,tot=LR-1.3;/* the drawn ramp grows with h (4 to 7.4 units long); its height is dimensioned */
 const RC=[["block",0,"steel"],["sphere",.4,"brass"],["disk",.5,"copper"],["hoop",1,"blue"]];
 const S=K3.scene({W:300,H:228,s:21,at:[-2.6,1.7,0],yaw:-10,pitch:36,cx:140,cy:126,line:true,nt:true});
 const T=K3.tf([0,0,0],0,0,-v.th);
 [-1,1].forEach(q=>S.extrude([[0,-.15],[-LR*Math.cos(th),-.15],[-LR*Math.cos(th),LR*sn-.15]],.1,{c:"iron",ew:.9,role:12,zb:-6,tf:K3.tf([0,0,q*4.25],0,0,0)}));
 S.line([-LR*Math.cos(th),-.15,4.5],[-LR*Math.cos(th),LR*sn-.15,4.5],"mu",1.2,"3 3");S.label([-LR*Math.cos(th),LR*sn/2,4.5],"h",{dx:-7,dy:4,a:"end",c:"mu",w:700});
 const lane=i=>(i-1.5)*LANE,legend=[];
 RC.forEach((q,i)=>{const z=lane(i),nm=q[0];
  for(let j=0;j<3;j++){const x0=-LR+(j+.5)*LR/3;S.box([x0,-.07,z],[LR/3+.01,.14,LANE],{c:"iron",ds:"contact:"+nm,ew:.9,role:30,zb:-3,tf:T})}
  const a=g*sn/(1+q[1]),Tb=Math.sqrt(2*Ls/a),d=Math.min(Ls,a*t*t/2),fr=d/Ls,xl=-LR+.8+fr*tot,rot=fr*tot/Rr/deg;
  const TR=p=>T(K3.tf([xl,Rr,z],0,0,-rot)(p));
  if(i==0)S.box([xl,.3,z],[.7,.6,.7],{c:q[2],dp:nm,zb:.3,tf:T});
  else if(i==1){S.sphere([xl,Rr,z],Rr,{c:q[2],dp:nm,zb:.3,tf:T},12);
   [0,120,240].forEach(p=>{const a2=(p-rot)*deg;S.sphere([xl+Rr*.84*Math.cos(a2),Rr+Rr*.84*Math.sin(a2),z+Rr*.56],.06,{c:"iron",dp:nm,zb:.35,tf:T},6)})}
  else if(i==2){S.cyl([xl,Rr,z-.17],[xl,Rr,z+.17],Rr,{c:q[2],dp:nm,ew:.9,zb:.3,tf:T},{n:16});
   S.box([0,0,.18],[Rr*1.8,.08,.02],{c:"alu",dp:nm,zb:.3,tf:TR})}
  else{const rg=[],mk=[],RH=Rr-.06,pp=a=>[RH*Math.cos(a),RH*Math.sin(a),0];for(let k=0;k<=12;k++)rg.push(pp(.35+k/12*(2*Math.PI-.7)));for(let k=0;k<=3;k++)mk.push(pp(-.35+k/3*.7));
   S.tube(rg,.06,{c:q[2],dp:nm,zb:.3,tf:TR},6);S.tube(mk,.06,{c:"alu",dp:nm,zb:.3,tf:TR},6)}
  legend.push(`<circle cx="289" cy="${33+i*15}" r="4" style="fill:${K3.css(q[2])};stroke:none"/>`+txt(280,36.5+i*15,q[0]+(t>=Tb?" "+fx(Tb,2)+" s":""),{a:"end",fs:10,w:700,c:"var(--mu)"}))});
 return S.svg(`<g data-line="skip">`+txt(4,12,"released together from h = "+fx(v.h,1)+" m · rolling, no slipping",{a:"start",fs:10,c:"var(--mu)",w:700})+legend.join("")+txt(4,222,"mass cancels: same race",{a:"start",fs:9,c:"var(--mu)"})+`</g>`)});
})();
