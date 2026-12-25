/* ===== d3/demos-phys-forces.js: 3D pictures for Physics 1, forces through momentum (see d3/kit.js) =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   ph-incline   A block on a real ramp, camera nearly side-on so weight, normal force and friction lie in the screen plane.
   ph-atwood    Real pulley on a frame (or a cart on a table); the pulley turns as the string runs.
   ph-curve     A car seen from the front on a banked road slab; forces in the plane of the cross-section.
   ph-carts     Carts on a rail, true edge positions, momentum and KE bars kept below as 2D.
   ph-circle    Ball on a string on a table seen from above and to the side; cut the string and it leaves on the tangent.
   ph-loop      A loop of rail with a car at the top or bottom and the forces on the rider.
   ph-pair      Two skaters on ice pushing off. */
(function(){
if(typeof K3=="undefined")return;
const deg=Math.PI/180,g=9.8;
const HS=s=>(String(s).match(/<style[\s\S]*?<\/style>/)||[""])[0];/* keeps the 'hide this slider' style the 2D demo puts in its picture */
const fx=(x,d)=>{d=d==null?1:d;return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace("-","−")};
const tx=(x,y,s,o)=>{o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" style="font-size:${o.fs||10}px;${o.c?"fill:"+o.c+";":""}${o.w?"font-weight:"+o.w+";":""}${o.mono?"font-family:'JetBrains Mono',monospace;":""}stroke:none">${s}</text>`};
const V=K3.v;
const along=(p,u,k)=>[p[0]+u[0]*k,p[1]+u[1]*k,p[2]+u[2]*k];

/* ---------- ph-incline ---------- */
K3.pic("ph-incline",(v)=>{
 const th=v.th*deg,m=v.m,W=m*g,c=Math.cos(th),sn=Math.sin(th),al=W*sn,N=W*c,us=+v.mu||0,uk=us*2/3,fr=us>0;
 let f=0,st="slides";
 if(fr){if(al<=us*N+1e-9){f=al;st="stays put"}else f=uk*N}else if(al<1e-9)st="stays put";
 const Ls=7.6,Lc=Ls*c,Lh=Ls*sn;
 const S=K3.scene({W:300,H:228,s:22,at:[Ls/2,2.2,0],yaw:-14,pitch:13,d:0,cy:124,line:true,nt:true});
 S.extrude([[0,-1.0],[Lc,-1.0],[Lc,Lh],[0,0]],3.2,{c:"iron",ds:"contact:block",ew:.9,zb:-50});
 /* block, built in the ramp's own frame */
 const R=K3.tf([0,0,0],0,0,v.th),bw=2.4+.05*m,bh=1.6+.04*m,d=Ls*.55;
 /* ground hatch on the slab's front face (y -1..0), drawn at every angle and mass (it used to switch on and off at a
    threshold, so it flickered while a slider moved). Only the bits of line under the mg arrow and its label are left out,
    so a low block's mg never sits on the hatch and the gap grows smoothly as the label slides in. Same lines as S.hatch. */
 {const st=7/22,cb=R([d,bh/2+.02,1.62]),tx0=cb[0],ty0=cb[1]-1.6+1,yb=cb[1]+1,
   cut=[[tx0-.4,tx0+1.95,ty0-.65,ty0+.45],[tx0-.4,tx0+.4,ty0-.65,yb]];   /* [x0,x1,y0,y1] in the strip (y from its bottom): mg's label, its shaft (+ room for the kit's minimum length) */
  for(let k=-1+st/2;k<Lc;k+=st){let iv=[[Math.max(0,-k),Math.min(1,Lc-k)]];if(iv[0][1]-iv[0][0]<1e-6)continue;
   for(const q of cut){const lo=Math.max(q[0]-k,q[2]),hi=Math.min(q[1]-k,q[3]);if(hi<=lo)continue;
    iv=iv.flatMap(([b0,b1])=>hi<=b0||lo>=b1?[[b0,b1]]:[[b0,Math.min(b1,lo)],[Math.max(b0,hi),b1]].filter(z=>z[1]-z[0]>.04))}
   iv.forEach(([b0,b1])=>S.line([k+b0,-1+b0,1.602],[k+b1,-1+b1,1.602],"mu",.8,null,{zb:.02}))}}
 S.box([d,bh/2+.01,0],[bw,bh,1.8],{c:"blue",dp:"block",tf:R});
 const cw=R([d,bh/2+.02,1.62]),u=[c,sn,0],nn=[-sn,c,0],k=1.6/W;/* arrows 1.6 units per weight: short enough that mg stays inside a flat ramp's face */
 /* the angle arc on the front face */
 const arc=[];for(let i=0;i<=14;i++){const a=th*i/14;arc.push([1.9*Math.cos(a),1.9*Math.sin(a),1.62])}
 if(v.th>2){S.path(arc,"mu",1.3);S.label([1.9*Math.cos(th/2),1.9*Math.sin(th/2),1.62],"θ",{dx:-48,dy:-6,c:"mu",w:700,a:"end",lead:true})}
 /* b400: no red/green coding (weight and its slope part orange, the surface's forces N and f in the text colour). N starts on
    the block's top face, on the normal through the centre, so its whole tail shows outside the block at every angle (it used
    to start at the centre and the block's outline ate the tail: it read as a bare head). */
 const TX="var(--tx)";
 S.arrow(cw,along(cw,[0,-1,0],W*k),"orange");
 S.label(along(cw,[0,-1,0],W*k),"mg",{dx:14,dy:0,a:"start",c:"orange",w:700});
 const nt=along(cw,nn,bh/2+.05),ne=along(nt,nn,Math.max(N*k,.2));
 S.arrow(nt,ne,TX);
 S.label(ne,"N",{dx:-10,dy:-4,a:"end",c:TX,w:700});
 /* night read: the slope part is a headless dashed line (dash 4 3), so it reads as a line only from two dash periods, 14 px
    (.66 units at s 22): below that (θ under about 24°, mass does not matter since k = 1.6/W) neither line nor label is drawn;
    the value stays in the "Along the slope" readout. It was drawn from .15 units (3 px), a stub with a full-size label. */
 if(al*k>=.66){const e=along(cw,u,-al*k);S.line(cw,e,"orange",1.9,"4 3",{top:1});S.label(e,"mg sinθ",{dx:-34,dy:-26,a:"end",c:"orange",lead:true})}
 if(f>0){const o=along(cw,u,bw/2*.0);S.arrow(o,along(o,u,f*k),TX);S.label(along(o,u,f*k),"f",{dx:30,dy:-44,a:"start",c:TX,w:700,lead:true})}
 const ex=tx(4,12,fr?"μₛ = "+fx(us,2)+", μₖ = "+fx(uk,2):"frictionless ramp",{a:"start",c:"var(--mu)",w:700})
  +tx(296,12,"θ = "+v.th+"°",{a:"end",c:"var(--mu)",w:700})+tx(296,28,st,{a:"end",fs:11,w:700,c:st=="slides"?"var(--orange)":"var(--mu)"});
 return S.svg(ex)});

/* ---------- ph-atwood ---------- */
K3.pic("ph-atwood",(v)=>{
 const tab=+v.su,a=tab?v.m2*g/(v.m1+v.m2):(v.m2-v.m1)*g/(v.m1+v.m2),t=v.t;
 let x=a*t*t/2;const lim=tab?2:.9;x=Math.max(-lim,Math.min(lim,x));
 const S=K3.scene({W:300,H:206,s:tab?23:27,at:tab?[.2,-1.2,0]:[0,1,0],yaw:-24,pitch:tab?14:9,d:0,cy:tab?112:114,line:true,nt:true});
 const hdr=`<g data-line="skip">`+tx(4,12,"light string, frictionless pulley · g = 9.8",{a:"start",c:"var(--mu)",w:700})+`</g>`;
 const kg=m=>fx(m,1).replace(".0","")+" kg";
 const spokes=(c,r,ang)=>{for(let i=0;i<3;i++){const q=ang+i*2.094;S.line([c[0],c[1],c[2]],[c[0]+r*Math.cos(q),c[1]+r*Math.sin(q),c[2]],"iron",1.6)}};
 const rope=(pts)=>S.tube(pts,.05,{c:"mu",dp:"rope",ds:"contact:pulley",zb:1},6);
 if(!tab){
  const Tr=x*1.2,py=2.9,r=1.0,fl=-2.25;
  S.cyl([-3.9,fl,0],[-3.9,4.1,0],.22,{c:"iron",dp:"frame",zb:-20},{n:12});S.cyl([3.9,fl,0],[3.9,4.1,0],.22,{c:"iron",dp:"frame",zb:-20},{n:12});
  S.box([0,4.2,0],[8.6,.34,.7],{c:"iron",dp:"frame"});
  S.cyl([0,py,-.5],[0,4.05,-.5],.12,{c:"steel",ds:"contact:pulley"},{n:8});S.cyl([0,py,.5],[0,4.05,.5],.12,{c:"steel",ds:"contact:pulley"},{n:8});
  S.cyl([0,py,-.3],[0,py,.3],r,{c:"steel",dp:"pulley"},{n:24});
  spokes([0,py,.32],r*.85,-Tr/r);
  const mk=(sx,m,col,top)=>{const w=.9+.08*m,h=.8+.08*m;
   rope([[sx*r,py,.33],[sx*r,top-.1,.33]]);
   S.box([sx*r,top-h/2-.08,.33],[w,h,.9],{c:col,dp:"mass",ds:"contact:rope"});
   return {y:top-h/2,w,h}};
  const b1=mk(-1,v.m1,"blue",.8+Tr),b2=mk(1,v.m2,"orange",.8-Tr);
  S.label([-r,.8+Tr+.45,.33],kg(v.m1),{dx:-9,dy:4,a:"end",c:"blue",w:700,mono:true});
  S.label([r,.8-Tr+.45,.33],kg(v.m2),{dx:9,dy:4,a:"start",c:"orange",w:700,mono:true});
  if(Math.abs(a)>.01){const dir=a>0?1:-1;
   S.arrow([-4.7,.5,0],[-4.7,.5+dir*1.6,0],"ok",{w:2.6});S.arrow([4.7,.5,0],[4.7,.5-dir*1.6,0],"ok",{w:2.6});
   S.label([-4.7,.5+dir*.8,0],"a",{dx:-9,dy:4,a:"end",c:"ok",w:700})}
 }else{
  const Tr=x*.9,yt=0,px=4.8,py=.2,r=.55,fl=-3.3;
  S.box([-.4,yt-.25,0],[9,.5,3],{c:"iron",dp:"table",zb:-50});
  [-4.3,2.4].forEach(lx=>[-1.1,1.1].forEach(lz=>S.box([lx,(yt-.5+fl)/2,lz],[.4,yt-.5-fl,.4],{c:"iron",dp:"table",zb:-60})));
  S.box([4.075,.125,0],[.35,.25,.3],{c:"steel",dp:"table"});
  S.cyl([px,py,-.2],[px,py,.2],r,{c:"steel",dp:"pulley",ds:"contact:table"},{n:24});
  spokes([px,py,.22],r*.8,-Tr/r);
  const w=1.1+.12*v.m1,cxp=-2.6+Tr,ch=1;
  S.box([cxp,.03+ch/2,0],[w,ch,1.5],{c:"blue",dp:"cart",ds:"contact:table"});
  const top=-.8-Tr,h=.6+.08*v.m2,hx=px+r;
  S.tube([[cxp+w/2,.75,.34],[px-.25,.75,.34]],.05,{c:"mu",dp:"rope",ds:"contact:cart",zb:1},6);
  rope([[hx,py,.34],[hx,top-.1,.34]]);
  S.box([hx,top-h/2-.08,.34],[.9,h,.9],{c:"orange",dp:"mass",ds:"contact:rope"});
  S.label([cxp,.03+ch,0],kg(v.m1),{dx:-24,dy:-26,a:"end",c:"blue",w:700,mono:true,lead:true});
  S.label([hx,top-h-.1,0],kg(v.m2),{dx:0,dy:26,a:"middle",c:"orange",w:700,mono:true});
  if(a>.01){S.arrow([cxp+w/2+.4,1.9,0],[cxp+w/2+2.2,1.9,0],"ok",{w:2.6});S.label([cxp+w/2+2.2,1.9,0],"a",{dx:8,dy:-8,a:"start",c:"ok",w:700})}
 }
 return S.svg(hdr)});

/* ---------- ph-curve ---------- */
K3.pic("ph-curve",(v)=>{
 const m=1000,us=.7,th=v.th*deg,c=Math.cos(th),sn=Math.sin(th),ac=v.v*v.v/v.r,need=m*ac,f=m*(ac*c-g*sn),N=m*(g*c+ac*sn),fm=us*N;
 const ok=Math.abs(f)<=fm+1e-6,st=ok?"holds the curve":f>0?"skids outward":"slides down the bank";
 const S=K3.scene({W:300,H:214,s:21,at:[0,1.3,0],yaw:-9,pitch:9,d:0,cy:110,line:true,nt:true});
 const R=K3.tf([0,0,0],0,0,v.th),Lr=5.2;
 S.extrude([[-Lr*c,-Lr*sn],[Lr*c,Lr*sn],[Lr*c,-Lr*sn-.5],[-Lr*c,-Lr*sn-.5]],4,{c:"iron",dp:"road",ds:"contact:car",ew:.9,zb:-50});
 /* the car, front toward the viewer: body and cabin in blue, rubber wheels standing on the road surface */
 S.box([0,1.12,0],[2.7,.8,3.2],{c:"blue",dp:"car",tf:R});
 S.box([0,1.92,-.3],[2.3,.8,1.7],{c:"blue",dp:"car",tf:R,zb:.6});
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,z])=>S.cyl([sx*1.28-.18,.35,z],[sx*1.28+.18,.35,z],.35,{c:"rubber",dp:"car",tf:R},{n:14}));
 /* force arrows, in the plane of the cross-section just in front of the car */
 const zf=1.75,k=2.6/(m*g),cap=x=>Math.min(x,2.9),o=R([0,1.2,0]);o[2]=zf;
 const up=[-sn,c,0];
 S.arrow(o,[o[0],o[1]-cap(m*g*k),zf],"bad",{w:2.8});S.label([o[0],o[1]-cap(m*g*k),zf],"mg",{dx:6-S.P([o[0],o[1]-cap(m*g*k),zf])[0],dy:0,a:"start",c:"bad",w:700,lead:true});
 S.arrow(o,[o[0]+up[0]*cap(N*k),o[1]+up[1]*cap(N*k),zf],"ok",{w:2.8});S.label([o[0]+up[0]*cap(N*k),o[1]+up[1]*cap(N*k),zf],"N",{dx:sn>.1?-9:-8,dy:sn>.1?6:9,a:"end",c:"ok",w:700});   /* b399: left of the tip on a bank too: above it, the net-force arrow (b392 length) ran into the letter */
 if(Math.abs(f)*k>.12){const dir=f>0?[-c,-sn,0]:[c,sn,0],L=cap(Math.min(Math.abs(f),fm*1.6)*k),p0=R([0,.2,0]);p0[2]=zf;
  S.arrow(p0,[p0[0]+dir[0]*L,p0[1]+dir[1]*L,zf],ok?"blue":"bad",{w:2.8});S.label([p0[0]+dir[0]*L,p0[1]+dir[1]*L,zf],"f",{dx:6-S.P([p0[0]+dir[0]*L,p0[1]+dir[1]*L,zf])[0],dy:0,a:"start",c:ok?"blue":"bad",w:700,lead:true})}
 const yN=o[1]+up[1]*cap(N*k),t0=[o[0],Math.max(o[1]+2.5,yN+.8),zf],tl=[o[0]-4.2*(1-Math.exp(-need/6000)),t0[1],zf];/* its own soft scale: 2, 5 and 20 kN all read differently */
 S.arrow(t0,tl,"orange",{w:2.6});S.label([t0[0]+.3,t0[1],zf],"net force",{dx:6,dy:4,a:"start",c:"orange",w:700});
 const ex=tx(4,12,"front view · car 1000 kg · μₛ = 0.7",{a:"start",c:"var(--mu)",w:700})+tx(4,28,"← centre of the curve",{a:"start",c:"var(--orange)",w:700})+tx(296,28,st,{a:"end",fs:11,w:700,c:ok?"var(--ok)":"var(--bad)"});
 return S.svg(ex)});

/* ---------- ph-carts ---------- */
K3.pic("ph-carts",(v,r)=>{
 const L=3,E=2,ty=+v.ty,m1=v.m1,m2=v.m2,w1=.16+.06*m1,w2=.16+.06*m2;let u1=v.v1,u2=v.v2,x1=.6,x2=2.0,tc=Infinity,a1,a2;
 if(ty==2){u1=0;u2=0;x1=1.5-w1/2;x2=1.5+w2/2;tc=.3;a1=-Math.sqrt(2*E*m2/(m1*(m1+m2)));a2=Math.sqrt(2*E*m1/(m2*(m1+m2)))}
 else{const gap=x2-x1-(w1+w2)/2,cl=u1-u2;if(cl>1e-9)tc=gap/cl;
  if(ty==0){a1=a2=(m1*u1+m2*u2)/(m1+m2)}else{a1=((m1-m2)*u1+2*m2*u2)/(m1+m2);a2=((m2-m1)*u2+2*m1*u1)/(m1+m2)}
  if(tc===Infinity){a1=u1;a2=u2}}
 const t=v.t,hit=t>=tc,p1=hit?x1+u1*tc+a1*(t-tc):x1+u1*t,p2=hit?x2+u2*tc+a2*(t-tc):x2+u2*t,n1=hit?a1:u1,n2=hit?a2:u2;
 const K=3.2,X=q=>(q-1.5)*K;
 const S=K3.scene({W:300,H:206,s:26,at:[0,.8,0],yaw:-16,pitch:12,d:0,cx:150,cy:58,line:true,nt:true});
 const cart=(l,r,m,col)=>{const W=r-l,h=.9+.05*m,cxm=(l+r)/2;
  S.box([cxm,.3+h/2,0],[W,h,1.3],{c:col,dp:"cart"});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>S.cyl([cxm+sx*W*.3,.22,sz*.65],[cxm+sx*W*.3,.22,sz*.85],.22,{c:"rubber",dp:"cart",zb:sz>0?1:-1},{n:12}));
  return {cx:cxm,top:.3+h}};
 const vis=(x,w)=>x+w/2>-.2&&x-w/2<L+.2,Wv1=.9+.3*m1,Wv2=.9+.3*m2;let c1=null,c2=null;
 const e1=X(p1+w1/2),e2=X(p2-w2/2);
 if(vis(p1,w1))c1=cart(e1-Wv1,e1,m1,"blue");if(vis(p2,w2))c2=cart(e2,e2+Wv2,m2,"orange");
 /* the track only claims a cart (rule 10) while one is in view */
 S.box([0,-.14,0],[11.8,.28,1.8],Object.assign({c:"iron",dp:"track",ew:.9,zb:-50},(c1||c2)?{ds:"contact:cart"}:{}));
 const near=c1&&c2&&Math.abs(c1.cx-c2.cx)<2.6,cp=x=>Math.max(-4.6,Math.min(4.6,x));
 if(c1)S.label([cp(c1.cx),c1.top,0],fx(m1)+" kg",{dx:near?-6:0,dy:-8,a:near?"end":"middle",c:"blue",w:700,mono:true});
 if(c2)S.label([cp(c2.cx),c2.top,0],fx(m2)+" kg",{dx:near?6:0,dy:-8,a:near?"start":"middle",c:"orange",w:700,mono:true});
 const va=(c,u,col)=>{if(!c||Math.abs(u)<.05)return;S.arrow([c.cx,-.35,1.25],[c.cx+u*1.1,-.35,1.25],col,{w:2.6})};
 va(c1,n1,"blue");va(c2,n2,"orange");
 if(ty==2&&!hit)S.label([X(1.5),-.5,.8],"spring · 2 J",{dy:30,c:"mu"});
 /* bars, as in the 2D demo */
 const P0=m1*u1+m2*u2,K0=.5*m1*u1*u1+.5*m2*u2*u2,K1=.5*m1*a1*a1+.5*m2*a2*a2,P1=m1*a1+m2*a2;
 const sP=Math.min(14,36/Math.max(Math.abs(P0),Math.abs(P1),.1)),sK=Math.min(10,36/Math.max(K0,K1,.1)),by=158,bar=(x,val,sc,c,l,ghost)=>{const h=val*sc;return `<rect x="${x}" y="${Math.round((h>=0?by-h:by)*10)/10}" width="26" height="${Math.round(Math.abs(h)*10)/10}" rx="2" style="${ghost?"fill:none;stroke:"+c+";stroke-width:1.4;stroke-dasharray:3 2":"fill:"+c+";stroke:none"}"/>`+tx(x+13,203,l,{fs:9,c:"var(--mu)"})};
 let ex=`<g data-line="skip">`+tx(4,12,"frictionless track",{a:"start",c:"var(--mu)",w:700})+`<path d="M20 ${by}L280 ${by}" style="stroke:var(--mu);stroke-width:1;fill:none"/>`+tx(70,110,"total momentum",{fs:10,w:700,c:"var(--blue)"})+tx(220,110,"total KE",{fs:10,w:700,c:"var(--orange)"});
 ex+=bar(40,P0,sP,"var(--blue)","before")+bar(74,P1,sP,"var(--blue)","after",!hit)+bar(190,K0,sK,"var(--orange)","before")+bar(224,K1,sK,"var(--orange)","after",!hit);
 if(Math.abs(P0)<.01&&Math.abs(P1)<.01)ex+=tx(70,by-6,"zero",{fs:10,c:"var(--blue)"});
 ex+=`</g>`;
 return S.svg(HS(r.svg)+ex)});

/* ---------- ph-circle ---------- */
K3.pic("ph-circle",(v)=>{
 const r=v.r,sp=v.v,w=sp/r,acc=sp*sp/r,t=v.t,tc=Math.PI/2/w,free=+v.cut&&t>tc,R=1.4+(r-1)/9*2.2;/* the path grows with r; the table, peg and ball keep their size */
 const S=K3.scene({W:300,H:220,s:27,at:[0,0,0],yaw:-12,pitch:42,d:0,cy:104,line:true,nt:true});
 S.cyl([0,-1,0],[0,0,0],4.6,{c:"iron",dp:"table",ds:"contact:ball",zb:-50},{n:28});
 const ring=[];for(let i=0;i<=48;i++){const a=i/48*2*Math.PI;ring.push([R*Math.cos(a),0,-R*Math.sin(a)])}
 S.path(ring,"mu",1.2,"4 4");
 S.cyl([0,0,0],[0,.55,0],.2,{c:"steel",dp:"peg",ds:"contact:table"},{n:12});
 let b,ux,uz;const Lv=(16+44*sp/20)/31*1.2,La=(12+48*acc/(acc+25))/31*1.2;
 if(free){b=[Math.max(-2.8,-(R/r)*sp*(t-tc)),0,-R];ux=-1;uz=0;S.line([0,0,-R],b,"orange",1.5,"3 3");}
 else{const a=w*t;b=[R*Math.cos(a),0,-R*Math.sin(a)];ux=-Math.sin(a);uz=-Math.cos(a);
  {const q=(R-.52)/R;S.tube([[0,.58,0],[b[0]*q/2,.56,b[2]*q/2],[b[0]*q,.55,b[2]*q]],.04,{c:"mu",dp:"string",ds:"contact:ball",zb:1},5)}}
 const bc=[b[0],.55,b[2]];S.sphere([b[0],.5,b[2]],.55,{c:"blue",dp:"ball"},14);
 /* b350: v and a start on top of the ball (seen from above), not at its centre, where the ball hid them (rule 13) */
 const bt=[b[0],1.1,b[2]];
 if(!free||b[0]-Lv>-4.7){S.arrow(bt,[bt[0]+ux*Lv,1.1,bt[2]+uz*Lv],"blue",{w:2.8});
  if(!free){const ax=-b[0]/R,az=-b[2]/R;S.arrow(bt,[bt[0]+ax*La,1.1,bt[2]+az*La],"orange",{w:2.8});0}}
 const ex=`<g data-line="skip">`+tx(4,12,"v  velocity",{a:"start",c:"var(--blue)",w:700})+(free?tx(296,12,"string cut: straight line",{a:"end",fs:10.5,w:700,c:"var(--orange)"}):tx(296,12,"a  toward the centre",{a:"end",c:"var(--orange)",w:700}))+tx(4,214,"seen from above",{a:"start",c:"var(--mu)",w:700})+`</g>`;
 return S.svg(ex)});

/* ---------- ph-loop ---------- */
K3.pic("ph-loop",(v)=>{
 const m=60,top=!+v.at,ac=v.v*v.v/v.r,Nraw=top?m*(ac-g):m*(ac+g),off=top&&Nraw<0,N=Math.max(0,Nraw),R=2.5+(v.r-5)/15*1.1,cy=R+.6;/* loop radius grows with r, bottom of the rail stays on the ground */
 const S=K3.scene({W:300,H:222,s:22,at:[0,3.9,0],yaw:-18,pitch:8,d:0,cy:118,line:true,nt:true});
 /* the loop: one round steel rail (a tube bent into a circle), with the car running on its inside face */
 const NS=40,Ro=R+.3;
 S.tube([...Array(NS+1)].map((_,i)=>{const a=i/NS*2*Math.PI;return [Ro*Math.sin(a),cy-Ro*Math.cos(a),0]}),.3,{c:"steel",dp:"track",ds:"contact:car",ew:.9},8);
 /* car: two rubber wheels on the track, body above them; rider's head. Offsets are measured into the loop from the rail */
 const ybt=top?cy+R:cy-R,sg=top?-1:1,pos=o=>ybt+sg*o,wx=.6,wo=wx*wx/(2*R)+.23;
 [-1,1].forEach(sx=>[-.38,.38].forEach(z=>S.cyl([sx*wx,pos(wo),z-.1],[sx*wx,pos(wo),z+.1],.2,{c:"rubber",dp:"car"},{n:12})));
 S.box([0,pos(wo+.5),0],[1.9,.5,.8],{c:"blue",dp:"car"});
 S.cyl([0,pos(wo+1.11),-.3],[0,pos(wo+1.11),.3],.36,{c:"alu",dp:"car",zb:0},{n:16});
 const y=pos(wo+.5);
 const k=1.6/(m*g),cap=x=>Math.min(x,Math.min(3.5,2*R-3.2)),z0=.8,yb=y;
 S.arrow([-.4,yb,z0],[-.4,yb-cap(m*g*k),z0],"bad",{w:2.8});S.label([-.4,yb-cap(m*g*k),z0],"mg",{dx:-8,dy:8,a:"end",c:"bad",w:700});
 if(N*k>.07){const Ln=cap(N*k),d2=top?-1:1;S.arrow([.4,yb,z0],[.4,yb+d2*Ln,z0],"ok",{w:2.8});S.label([.4,yb+d2*Ln,z0],"N",{dx:Ln<1?13:9,dy:top?(Ln<1?20:8):-3,a:"start",c:"ok",w:700})}
 const net=top?m*g+N:N-m*g;
 if(!off&&Math.abs(net)*k>.07){const d3=top?-1:1,Ln=cap(Math.abs(net)*k);S.arrow([1.5,yb,z0],[1.5,yb+(top?-1:1)*Ln,z0],"orange",{w:2.6});S.label([1.5,yb+(top?-1:1)*Ln,z0],"net",{dx:Ln<1?(top?34:4):0,dy:top?(Ln<1?10:13):(Ln<1?-22:-7),a:Ln<1?"start":"middle",c:"orange",lead:Ln<1})}
 let ex=tx(4,12,"rider 60 kg · g = 9.8 m/s² · "+(top?"top of the loop":"bottom of the loop"),{a:"start",c:"var(--mu)",w:700});
 if(off){const pts=[];const sc=R/v.r;for(let i=0;i<=20;i++){const tt=i*.06;pts.push([v.v*tt*sc*.5,y-g*tt*tt/2*sc*.5,z0])}S.path(pts,"bad",1.8,"4 3");ex+=tx(296,28,"leaves the track",{a:"end",fs:11,w:700,c:"var(--bad)"})}
 return S.svg(ex)});

/* ---------- ph-pair ---------- */
K3.pic("ph-pair",(v)=>{
 const TT=4,tp=.5,a1=v.F/v.m1,a2=v.F/v.m2,Xf=(a,s)=>{const u=Math.min(s,tp);return a*u*u/2+a*tp*Math.max(0,s-tp)},t=v.t,on=t<tp;
 const sc=70/Math.max(Xf(a1,TT),Xf(a2,TT),1),xa=(-24-Xf(a1,t)*sc)/20,xb=(24+Xf(a2,t)*sc)/20;
 const S=K3.scene({W:300,H:150,s:18,at:[0,2.0,0],yaw:-12,pitch:9,d:0,cy:100,line:true,nt:true});
 /* ice: a thin pale slab the skaters stand on (two halves, one per skater) */
 S.box([-4.1,-.14,0],[8.2,.28,2.6],{c:"s3",dp:"ice",ds:"contact:skaterA",ew:.9,zb:-50});
 S.box([4.1,-.14,0],[8.2,.28,2.6],{c:"s3",dp:"ice",ds:"contact:skaterB",ew:.9,zb:-50});
 const skater=(x,m,col,dir,nm)=>{const Z=1.8,h=(2.0+.012*m)*Z,rb=(.3+.0026*m)*Z;
  [-.34,.34].forEach(o=>{
   S.box([x+o+dir*.12,.07,0],[.95,.1,.12],{c:"steel",dp:nm});                       /* skate blade on the ice */
   S.box([x+o+dir*.06,.27,0],[.52,.3,.42],{c:"iron",dp:nm});                        /* boot */
   S.cyl([x+o,.4,0],[x+o,h*.46,0],.27,{c:"iron",dp:nm},{n:14})});
  S.cyl([x,h*.44,0],[x,h*.82,0],rb,{c:col,dp:nm},{n:16,r2:rb*.75});                 /* tapered torso */
  S.cyl([x,h*.82+.02,0],[x,h*.82+.42,0],.2,{c:"alu",dp:nm},{n:10});                  /* neck */
  const hy=h*.82+.72;
  S.cyl([x,hy,-.3],[x,hy,.3],.58,{c:"alu",dp:nm},{n:22});                           /* head: a plain disc */
  const hl=[];for(let k=0;k<=8;k++){const a=(105+k*8)*Math.PI/180;hl.push([x+.4*Math.cos(a),hy+.4*Math.sin(a),.31])}
  S.path(hl,"s1",1.4,null,{zb:5});
  const az=rb*.9+.08,sh=[x+dir*rb*.45,h*.74,az];
  if(on){const hx=(xa+xb)/2,hp=[hx,h*.62,az];S.tube([[x+dir*rb*.3,h*.74,rb*.8],sh,[(sh[0]+hp[0])/2,h*.66,az],hp],.2,{c:col,dp:nm,zb:3},12)}
  else S.tube([[x+dir*rb*.3,h*.74,rb*.8],sh,[sh[0]+dir*.25,h*.56,az],[sh[0]+dir*.45,h*.4,az]],.2,{c:col,dp:nm,zb:3},12);
  return h};
 const ha=skater(xa,v.m1,"blue",1,"skaterA"),hb=skater(xb,v.m2,"orange",-1,"skaterB");
 if(on){const L=v.F*.0075;S.arrow([xa-1.2,2.6,.9],[xa-1.2-L,2.6,.9],"blue",{w:2.6});S.label([xa-1.2-L,2.6,.9],"F on A",{dx:-4,dy:-8,a:"end",c:"blue",w:700});
  S.arrow([xb+1.2,2.6,.9],[xb+1.2+L,2.6,.9],"orange",{w:2.6});S.label([xb+1.2+L,2.6,.9],"F on B",{dx:4,dy:-8,a:"start",c:"orange",w:700})}
 else{const va=a1*tp,vb=a2*tp,ya=ha*.3,yb2=hb*.3;
  S.arrow([xa-1.2,ya,.9],[xa-1.7-va*.18,ya,.9],"blue",{w:2.2});S.label([xa-1.7-va*.18,ya,.9],fx(va,2)+" m/s",{dx:6,dy:-10,a:"end",c:"blue",mono:true});
  S.arrow([xb+1.2,yb2,.9],[xb+1.7+vb*.18,yb2,.9],"orange",{w:2.2});S.label([xb+1.7+vb*.18,yb2,.9],fx(vb,2)+" m/s",{dx:-6,dy:-10,a:"start",c:"orange",mono:true})}
 /* mass tags sit beside each head (above it they ran off the top of the picture for the heavy skaters) */
 S.label([xa,ha*.82+.72,0],v.m1+" kg",{dx:-15,dy:4,a:"end",c:"blue",mono:true,w:700});S.label([xb,hb*.82+.72,0],v.m2+" kg",{dx:15,dy:4,a:"start",c:"orange",mono:true,w:700});
 const ex=`<g data-line="skip">`+tx(4,12,"Ice: no friction",{a:"start",c:"var(--mu)",w:700})+tx(296,12,on?"pushing":"gliding",{a:"end",c:on?"var(--orange)":"var(--mu)",w:700})+`</g>`;
 return S.svg(ex)});
})();
