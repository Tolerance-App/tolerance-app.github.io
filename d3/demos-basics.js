/* ===== d3/demos-basics.js: 3D pictures for the Engineering Basics demos (v278.js) =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   weight278  Mannequin on a bathroom scale, cable to a big dial. Needle and the orange weight arrow follow W = m g.
   press278   A square foot sinking into a snow block. Side of the foot = sqrt(area), dent depth follows p = F / A.
   units278   A rod, a tile and a cube of the same side L, cut into 10 cm pieces; one orange piece each.
   spec278    A caliper on a pin whose width is exaggerated: the fixed jaw stays, the sliding head moves; the tolerance band stays 2D underneath. */
(function(){
if(typeof K3=="undefined")return;
const T=(typeof PH!="undefined"&&PH.T)?PH.T:(x,y,s,o)=>`<text x="${x}" y="${y}" text-anchor="${(o&&o.a)||"middle"}" style="font-size:${(o&&o.fs)||11}px;fill:${(o&&o.c)||"var(--tx)"}">${s}</text>`;
const fx=(x,d)=>(+x).toFixed(d),grp=n=>Math.abs(+n)<1e4?String(n):String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const f1=x=>String(Math.round(x*10)/10);

/* ---------- weight278: mass vs weight ---------- */
K3.pic("weight278",(v)=>{
 const g=+v.g,m=+v.m,W=g*m,where=g>9?"Earth":g>3?"Mars":"Moon";
 const S=K3.scene({W:300,H:152,s:30,at:[.5,2.0,0],yaw:-22,pitch:11,d:0,cy:77,line:true,nt:true});
 const px=-2.1,b=.78+.5*m/100;
 /* line style: person (blue, the mass) stands on an aluminium scale; a rubber cable runs into the iron stand of a steel dial; weight = orange */
 S.tube([[px+1.3,.07,.2],[px+1.9,.07,.3],[2.2,.07,.2],[2.4,.07,.05]],.05,{c:"rubber",dp:"cable",ds:"contact:scale"},6);
 S.box([px,.15,0],[2.6,.3,1.8],{c:"alu",ds:"contact:person",dp:"scale",ew:.9});
 const pm={c:"blue",dp:"person"};
 [-.34,.34].forEach(o=>S.cyl([px+o*b,.3,0],[px+o*b,1.55,0],.2*b,pm,{n:20}));
 S.cyl([px,1.5,0],[px,2.75,0],.66*b,pm,{r2:.52*b,n:20});
 S.sphere([px,3.05,0],.33,pm,16);
 [-1,1].forEach(o=>S.cyl([px+o*.6*b,2.55,0],[px+o*.88*b,1.7,0],.13,pm,{n:16}));
 /* dial on a stand */
 const C=[2.9,2.45,0],Fz=.25;
 S.cyl([2.9,0,0],[2.9,.14,0],1.0,{c:"iron",dp:"stand",ew:.9},{n:20});
 S.cyl([2.9,.14,0],[2.9,1.06,0],.22,{c:"steel",dp:"stand"},{n:20,caps:false});
 S.cyl([C[0],C[1],-.25],[C[0],C[1],.21],1.42,{c:"steel",dp:"stand",ew:1.2},{n:28});
 S.cyl([C[0],C[1],.2],[C[0],C[1],Fz],1.28,{c:"alu",dp:"stand",zb:1},{n:28});
 const ang=q=>(-225+q/1000*270)*Math.PI/180,pt=(q,rr)=>[C[0]+Math.cos(ang(q))*rr,C[1]-Math.sin(ang(q))*rr,Fz+.02];
 for(let q=0;q<=1000;q+=100){const mj=q%500==0;S.line(pt(q,mj?.86:1.0),pt(q,1.2),"mu",mj?1.8:1,null,{top:1})}
 const aw=Math.min(W,1000),tip=pt(aw,1.0);
 S.line([C[0],C[1],Fz+.02],tip,"orange",2.8,null,{top:1});S.dot([C[0],C[1],Fz+.03],3.6,"orange");
 [[0,-8,10],[500,0,-6],[1000,8,10]].forEach(([q,dx,dy])=>S.label(pt(q,1.42),String(q),{dx:dx*1.6,dy:dy+(q==500?-4:6),fs:9.5,c:"mu",mono:1}));
 /* weight arrow beside the person: length follows W */
 const L=.3+Math.min(W,1000)/1000*2.4,ax=px-1.95;
 S.arrow([ax,3.05,.3],[ax,3.05-L,.3],"orange",{w:3.4,head:10});
 S.label([ax,3.05,.3],"W",{dx:-10,dy:2,c:"orange",w:800,fs:12});
 S.label([px,3.4,0],Math.round(m)+" kg",{dy:-20,mono:1,w:700,fs:11.5,c:"blue"});
 S.label([2.6,.1,0],grp(Math.round(W))+" N",{dx:-70,dy:-30,a:"middle",lead:true,mono:1,w:800,fs:12.5,c:"orange"});
 return S.svg(T(8,12,where+": g = "+g+" m/s²",{a:"start",fs:10,w:700,c:"var(--mu)"}))});

/* ---------- press278: same force, different area ---------- */
K3.pic("press278",(v)=>{
 const F=+v.F,A=+v.A,p=F/A/1000;                    /* kPa */
 const a=Math.sqrt(A)*12.5,hw=a/2+.27,sink=Math.min(1.6,.08+p*.03);
 const S=K3.scene({W:300,H:152,s:19,at:[0,-.7,0],yaw:-14,pitch:22,d:0,cy:96,cx:100,line:true,nt:true});
 const X=4.4,Z=3.0,Y0=-1.9;
 /* line style: a snow block (aluminium tint) with a pit under the blue foot; load orange */
 const snow={c:"alu",dp:"snow"};
 const wall=(q,nv)=>{const m=[0,1,2].map(i=>q.reduce((t,p)=>t+p[i],0)/4);if(S.P([m[0]+nv[0],m[1]+nv[1],m[2]+nv[2]])[2]>S.P(m)[2])S.poly(q,snow)};
 wall([[-X,Y0,Z],[X,Y0,Z],[X,0,Z],[-X,0,Z]],[0,0,1]);wall([[-X,Y0,-Z],[X,Y0,-Z],[X,0,-Z],[-X,0,-Z]],[0,0,-1]);
 wall([[X,Y0,-Z],[X,Y0,Z],[X,0,Z],[X,0,-Z]],[1,0,0]);wall([[-X,Y0,-Z],[-X,Y0,Z],[-X,0,Z],[-X,0,-Z]],[-1,0,0]);
 /* top sheet: 5x5 nodes; the middle square drops by `sink` with straight walls (steep pit walls) */
 const nx=[-X,-hw,-hw+.12,hw-.12,hw,X],nz=[-Z,-hw,-hw+.12,hw-.12,hw,Z],ins=(i,j)=>i>=2&&i<=3&&j>=2&&j<=3;
 S.surf((u,w)=>{const i=Math.round(u*5),j=Math.round(w*5);return [nx[i],ins(i,j)?-sink:0,nz[j]]},5,5,snow);
 /* the foot: a blue plate, bearing on the pit floor */
 const top=-sink+.3;
 S.box([0,-sink+.13,0],[a,.34,a],{c:"blue",dp:"foot",ds:"contact:snow",ew:1.2});
 const L=1.9+F/1000*.5-top-.15;
 S.arrow([0,top+.15+L,0],[0,top+.04,0],"orange",{w:3.6,head:11});
 S.label([0,top+.15+L,0],"F = "+Math.round(F)+" N",{dx:10,dy:-2,a:"start",c:"orange",w:700,mono:1,fs:11});
 /* inset: pressure against area for this force */
 const PX=q=>226+(q-.01)/.09*64,PY=q=>56-Math.min(q,100)/100*30;let pl="";
 for(let i=0;i<=40;i++){const q=.01+.09*i/40;pl+=(i?"L":"M")+f1(PX(q))+" "+f1(PY(F/q/1000))}
 const insx=`<g data-line="skip"><rect x="206" y="12" width="90" height="62" rx="5" style="fill:var(--s1);stroke:none"/>`
  +`<path d="M226 26V56H290" style="fill:none;stroke:var(--mu);stroke-width:1"/><path d="${pl}" style="fill:none;stroke:var(--blue);stroke-width:1.8"/>`
  +`<circle cx="${f1(PX(A))}" cy="${f1(PY(p))}" r="3.5" style="fill:var(--orange);stroke:none"/>`
  +T(221,24,"p",{a:"end",fs:9.5,c:"var(--mu)",w:700})+T(290,68,"area",{a:"end",fs:9.5,c:"var(--mu)",w:700})+`</g>`;
 return S.svg(T(8,16,"Soft snow (dent not to scale)",{a:"start",fs:10,c:"var(--mu)",w:700})+T(8,30,"Foot area "+(A*1e4>=100?grp(Math.round(A*1e4)):fx(A*1e4,0))+" cm²",{a:"start",fs:10.5,mono:1,c:"var(--blue)",w:700})+insx)});

/* ---------- units278: length, area, volume, one side L ---------- */
K3.pic("units278",(v)=>{
 const L=+v.L,n=Math.max(1,Math.round(L*10)),a=1.0+1.25*L,p=a/n,one=n==1;
 const S=K3.scene({W:300,H:192,s:20,at:[0,.9,0],yaw:32,pitch:18,d:0,cy:72,cx:150,line:true,nt:true});
 /* line style: rod, tile and cube of the same side L touch end to end (1D, 2D, 3D); blue = the measure, orange = one 10 cm piece */
 const th=.16,rh=.3,x0=-1.5*a;
 const vis=(c,nv)=>S.P([c[0]+nv[0],c[1]+nv[1],c[2]+nv[2]])[2]>S.P(c)[2];
 const grid=(cc,ax,sz,sgs)=>sgs.forEach(sg=>{            /* lines every p on the face whose outward axis is ax (0 x, 1 y, 2 z), sign sg */
  const c=cc.slice();c[ax]+=sg*sz/2;const nv=[0,0,0];nv[ax]=sg;if(!vis(c,nv))return;const u=(ax+1)%3,w=(ax+2)%3;
  for(let k=1;k<n;k++){[[u,w],[w,u]].forEach(([s1,s2])=>{const A0=c.slice(),B0=c.slice();A0[s1]=c[s1]-sz/2+k*p;B0[s1]=A0[s1];A0[s2]=c[s2]-sz/2;B0[s2]=c[s2]+sz/2;
   S.line(A0,B0,"var(--s1)",.7,null,{zb:.15})})}});
 /* length: a rod of n pieces */
 for(let k=0;k<n;k++)S.box([x0+(k+.5)*p,rh/2,0],[p,rh,rh],{c:k==0?"orange":"blue",dp:"rod"});
 /* area: a flat tile, one corner square orange */
 const xt=x0+a+a/2;
 S.box([xt,th/2,0],[a,th,a],{c:one?"orange":"blue",dp:"tile"});
 grid([xt,0,0],1,th*0+0,[]);grid([xt,th/2,0],1,th,[1]);
 if(!one)S.box([xt-a/2+p/2,th+.015,a/2-p/2],[p,.03,p],{c:"orange",zb:2,dp:"tile"});
 /* volume: a cube, one corner cube orange */
 const xc=x0+2*a+a/2,cV=[xc,a/2,0];
 S.box(cV,[a,a,a],{c:one?"orange":"blue",dp:"cube"});
 grid(cV,1,a,[1]);grid(cV,0,a,[-1,1]);grid(cV,2,a,[1]);
 if(!one){const q=S.ex?.07:0;S.box([xc-a/2+p/2-.01-q,a-p/2+.01+q,a/2-p/2+.03+q],[p+.04,p+.04,p+.04],{c:"orange",zb:3,dp:"cube"})}   /* new drawing: 0.07 more proud, past the depth a line on a face keeps (EPS), so the grid lines under it are hidden (review 2) */
 S.label([x0+a/2,rh,0],"Length",{dx:-10,dy:-20,c:"mu",w:700,fs:10.5,lead:true});
 S.label([xt,0,a/2],"Area",{dy:22,dx:-8,c:"mu",w:700,fs:10.5});
 S.label([xc-a/2,a*.8,0],"Volume",{dx:-26,dy:-12,c:"mu",w:700,fs:10.5,a:"end",lead:true});
 /* text rows under the picture, like the old demo */
 const vm=[L,L*L,L*L*L],un=["m","m²","m³"],uc=["cm","cm²","cm³"],pc=[n+(n==1?" piece":" pieces"),grp(n*n)+(n==1?" square":" squares"),grp(n*n*n)+(n==1?" cube":" cubes")];
 let ex="";["Length","Area","Volume"].forEach((h,i)=>{const y=138+i*14;
  ex+=T(8,y,h,{a:"start",fs:10.5,c:"var(--mu)",w:700})+T(62,y,fx(vm[i],i+1)+" "+un[i],{a:"start",fs:11.5,mono:1,w:700,c:"var(--blue)"})
   +T(150,y,grp(Math.round(vm[i]*Math.pow(100,i+1)))+" "+uc[i],{a:"start",fs:10,mono:1,c:"var(--tx)"})+T(292,y,pc[i],{a:"end",fs:10,w:700,c:"var(--orange)"})});
 ex+=T(150,186,"Orange: one 10 cm piece. Lines every 10 cm.",{fs:9.5,c:"var(--mu)"});
 return S.svg(ex)});
try{K3.NEW.units278.joints="none: three measuring shapes of the same side L, no loads or supports in the model"}catch(e){}

/* ---------- spec278: caliper on a pin, in spec or out ---------- */
K3.pic("spec278",(v)=>{
 const m=+v.m,tol=+v.tol,off=m-10,ok=Math.abs(off)<=tol+1e-9;
 const D=Math.max(.8,2.1+2.2*off),r=D/2;           /* drawn width of the pin: the change is exaggerated, but the pin stays a pin between the jaws */
 const S=K3.scene({W:300,H:172,s:25.5,at:[3.03,0,0],yaw:-17,pitch:12,d:0,cy:98,cx:146,line:true,nt:true});
 const jt=.42,jz=.5,hz=.8,yB=2.3,yT=2.7,hw=1.9,xE=6.75,ph=1.5;
 /* line style: steel caliper (fixed jaw and beam stay put), aluminium sliding head that moves with the reading, dark display;
    blue pin (the thing measured) standing between the jaws; no bench plate. Paint order: fixed jaw, pin, sliding head (zb). */
 S.cyl([r,0,0],[r,ph,0],r,{c:"blue",dp:"pin"},{n:28});
 S.extrude([[-jt,.25],[0,.25],[0,yB],[D,yB],[D,yT],[-jt,yT]],jz,{c:"steel",ds:"contact:pin",zb:-20});
 S.extrude([[D,.25],[D+jt,.25],[D+jt,yB-.2],[D+hw,yB-.2],[D+hw,yT+.2],[D,yT+.2]],hz,{c:"alu",ds:"contact:pin",zb:20});
 S.box([(D+hw+xE)/2,(yB+yT)/2,0],[xE-D-hw,yT-yB,jz],{c:"steel",zb:21});
 S.box([D+hw/2+.1,yT+.27,0],[hw-.6,.14,.56],{c:"rubber",zb:22});
 S.label([D+hw+.2,yT+.28,0],fx(m,2)+" mm",{dy:1,a:"start",mono:1,w:700,fs:11.5,c:"tx"});
 const q0=S.P([r-.6*r,0,.8*r]),qj=S.P([-jt,.25,jz/2]);
 S.label([r-.6*r,0,.8*r],"pin",{dx:qj[0]-7-q0[0],dy:qj[1]+13-q0[1],a:"end",c:"blue",w:700,fs:10.5,lead:true});
 /* 2D tolerance band and verdict stamp, as the old demo */
 const X=q=>30+(q-9.5)*240,BY=122,cx=150;let ex="";
 ex+=T(6,12,"Size change exaggerated",{a:"start",fs:10,c:"var(--mu)",w:700});
 ex+=`<rect x="30" y="${BY}" width="240" height="9" rx="2" style="fill:var(--s2);stroke:none"/><rect x="${f1(X(10-tol))}" y="${BY}" width="${f1(X(10+tol)-X(10-tol))}" height="9" style="fill:var(--ok);fill-opacity:.45;stroke:none"/>`;
 ex+=`<path d="M${f1(X(10))} ${BY-4}V${BY+13}" style="stroke:var(--fa);stroke-width:1;stroke-dasharray:3 2"/>`;
 const mx=X(cl(m,9.5,10.5));ex+=`<path d="M${f1(mx)} ${BY-1}l-5 -8h10Z" style="fill:var(--orange);stroke:none"/><path d="M${f1(mx)} ${BY}V${BY+9}" style="stroke:var(--orange);stroke-width:2"/>`;
 ex+=T(30,BY+23,"9.5",{a:"start",fs:9.5,mono:1,c:"var(--mu)"})+T(X(10),BY+23,"10.00",{fs:9.5,mono:1,c:"var(--mu)"})+T(270,BY+23,"10.5 mm",{a:"end",fs:9.5,mono:1,c:"var(--mu)"});
 const c=ok?"var(--ok)":"var(--bad,#E5484D)",lab=ok?"IN SPEC":"OUT OF SPEC";
 ex+=`<rect x="${cx-48}" y="150" width="96" height="18" rx="9" style="fill:${c};fill-opacity:.16;stroke:${c};stroke-width:1.4"/>`+T(cx,163,lab,{fs:11,w:800,c});
 return S.svg(`<g data-line="skip">${ex}</g>`)});

/* ---------- ph-work: a crate pulled along the floor (basics-force-3; phys/demos-energy.js) ---------- */
K3.pic("ph-work",(v)=>{
 /* b400: Play slides the crate over d (hidden time t, 0 to 2 s; t = 0 is the rest state = the whole move, see WP in
    phys/demos-energy.js). F rides on the crate; F cos θ is F's shadow on the track (a drop line from F's tip, the part along
    the track drawn on the track); the work bar fills as the crate moves. One bar colour with a sign, no green/red. */
 const th=v.th*Math.PI/180,c=Math.abs(Math.cos(th))<1e-9?0:Math.cos(th),sn=Math.sin(th),fa=v.F*c,W=fa*v.d,k=.06,u=.62;
 const t=+v.t||0,pp=t>0?Math.min(1,t/2):1,Wn=W*pp;
  const xs=-5.8,xe=xs+v.d*u*pp,xd=xs+v.d*u,h=.9,zf=.95,L=v.F*k;
 /* centre what the whole move can reach: the start outline and a backward F at the start, the end crate and a forward F at the end */
 const lo=Math.min(xs-.9,xs-.9+L*Math.min(c,0))-.1,hi=Math.max(xd+.9,xd+.9+L*Math.max(c,0))+.4;   /* +.4: the crate's side face */
 const S=K3.scene({W:300,H:204,s:25.5,at:[(lo+hi)/2-.2,1.5,0],yaw:-14,pitch:14,d:0,cy:72.5,line:true,nt:true});/* F acts in the crate's front plane: on its front face when it pulls forward or square, on its back face when it pulls back */
 /* line style: the crate (blue, the thing asked about); dashed outline where it started; no floor */
 const ring=(x,y)=>[[x-.9,y,-.95],[x+.9,y,-.95],[x+.9,y,.95],[x-.9,y,.95],[x-.9,y,-.95]];
 S.path(ring(xs,0),"mu",1,"3 3");S.path(ring(xs,1.8),"mu",1,"3 3");
 [[-.9,-.95],[.9,-.95],[.9,.95],[-.9,.95]].forEach(([dx,dz])=>S.line([xs+dx,0,dz],[xs+dx,1.8,dz],"mu",1,"3 3"));
 S.box([xe,h,0],[1.8,1.8,1.9],{c:"blue",dp:"crate"});
 const fx0=c<0?xe-.9:xe+.9,P0=[fx0,h,zf];
 S.arrow([xs,.02,3.4],[xd,.02,3.4],"mu",{top:false});   /* the distance, in front of the track so F's shadow and its label sit clear above it */
 S.label([(xs+xd)/2,0,3.4],"d = "+(+v.d).toFixed(1)+" m",{dy:16,c:"mu",w:700,fs:10});
 if(L>.12){const tip=[fx0+L*c,h+L*sn,zf];
  S.arrow(P0,tip,"orange");
  if(L<1.3&&c>=0)S.label([tip[0]+.55,tip[1]+.3,zf],"F",{c:"orange",w:800,fs:12});else if(Math.abs(c)<.35)S.label(tip,"F",{dx:c<0?-9:9,dy:6,a:c<0?"end":"start",c:"orange",w:800,fs:12,cls:"h52"});/* near square: F beside the tip, clear of the header */else if(c<0){const Lm=Math.max(L,1.6)/2;S.label([fx0+c*Lm+sn*.5,h+sn*Lm-c*.5,zf],"F",{dy:4,c:"orange",w:800,fs:12,cls:"h52"})}/* backward pull: F over the middle of its drawn arrow (at least the 40 px minimum), away from the crate and the shadow */else S.label(tip,"F",{dx:c*11,dy:-sn*11+4,c:"orange",w:800,fs:12});
  if(Math.abs(fa)*k>.12){const g0=[fx0,.02,zf],g1=[fx0+fa*k,.02,zf];
   if(sn>.05)S.line(tip,[tip[0],.02,zf],"mu",1,"2 3",{top:1});   /* the light ray: F's tip straight down to its shadow */
   S.arrow(g0,g1,"orange");
   S.label([fa*k<1.9&&fa>=0?fx0:fx0+fa*k/2,0,zf],"F cos θ",{dy:fa<0?-5:13,dx:fa<0?0:fa*k<1.9?4:0,a:fa*k<1.9&&fa>=0?"start":"middle",c:"orange",w:700,fs:9.5,cls:"h52"})}}
 const hd=c>0?"the box moves right, a distance d":c==0?"F is square to the motion: no work":"F pulls back: something else moves the box";
 const by=174,sc=120/500;let ex=T(4,12,hd,{a:"start",fs:10,c:"var(--mu)",w:700});
 ex="<g data-line=\"skip\">"+ex+`<path d="M150 ${by-12}V${by+12}" style="stroke:var(--mu);stroke-width:1.5;fill:none"/><path d="M30 ${by}H270" style="stroke:var(--mu);stroke-width:1;stroke-dasharray:2 4;fill:none"/>`;
 if(Math.abs(Wn)>.5)ex+=`<rect x="${f1(Wn>0?150:150+Wn*sc)}" y="${by-8}" width="${f1(Math.abs(Wn)*sc)}" height="16" rx="3" style="fill:var(--blue);stroke:none"/>`;
 ex+=T(150,by+24,"W = "+fx(Wn,0).replace("-","−")+" J",{fs:11,w:700,mono:1,c:"var(--tx)"})+T(32,by-14,"−",{fs:11,c:"var(--mu)"})+T(268,by-14,"+",{fs:11,c:"var(--mu)"});
 return S.svg(ex+"</g>")});
try{K3.NEW["ph-work"].joints="none: one crate; the floor is not drawn and the model has no supports"}catch(e){}
})();
