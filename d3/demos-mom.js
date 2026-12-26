/* ===== d3/demos-mom.js: 3D pictures for Mechanics of materials (mom/demos-*.js) =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   mo-axial   Rod pulled from a wall: stretches and necks (both exaggerated), colour = stress, end face shows A.
   mo-indet   Steel and aluminium bars under a rigid plate: equal stretch, shares of load.
   mo-torsion Shaft with a torque: surface lines twist into helices, colour map centre → surface.
   mo-twist   Same shaft, long: the end flange turns by phi, with a pointer on a dial.
   mo-bend    Beam on two supports: compression on top (orange), tension below (blue), neutral axis.
   mo-deflect Cantilever / simply supported I-type beam deflecting, the curve is the beam.
   mo-section Four shapes, same 3000 mm²: extruded section with the stress colour map. */
(function(){
if(typeof K3=="undefined")return;
const deg=Math.PI/180,V=K3.v,mix=K3.mix;
const fx=(x,d)=>{let s=(+x).toFixed(d==null?1:d);if(/^-0\.?0*$/.test(s))s=s.slice(1);return s.replace("-","−")};
const MC={1:"steel",2:"alu"};
/* a real subscript in a picture label of size fs (docs/LINE_STYLE.md "Lab notation standard") */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");

/* ---------- mo-axial ---------- */
K3.pic("mo-axial",(v,r)=>{
 const M=v.m,E=M==1?200:69,A=Math.PI*v.d*v.d/4,sg=v.P*1000/A,dl=sg/(E*1000)*v.L*1000;
 const Lw=6.4*(.2+.8*v.L/2),ext=Math.min(.9,dl*.55),R=.3+v.d*.032,al=.5+v.P/40*.7;
 /* fixed scale and fixed wall: a longer rod is drawn longer (rule 1/2), nothing re-centres */
 const s=30,S=K3.scene({W:300,H:200,s,at:[4.5,-.1,0],yaw:-24,pitch:14,d:0,cy:100,line:true});
 const yl=M==1?250:276,hot=Math.min(1,sg/yl),neck=.16*hot+.03;
 /* line style: wall block with the rod running 0.5 INTO it; rod in its material, end face A in blue, load orange */
 const wh=R*2.6+.8,mat={c:MC[M],dp:"rod"};
 S.cyl([-.5,0,0],[0,0,0],R,{c:MC[M],dp:"rod",zb:-200},{n:20});
 S.wall([-.5,0,0],[1,wh,wh],"rod",{zb:-100});
 const tipx=Lw+ext;
 S.tube([...Array(11)].map((_,i)=>[i/10*tipx,0,0]),i=>R*(1-neck*(.45+.55*Math.sin(Math.PI*i/10))),mat,18);
 S.cyl([tipx-.06,0,0],[tipx+.2,0,0],R*1.35,mat,{n:18,caps:false});
 S.poly([...Array(18)].map((_,i)=>[tipx+.2,R*1.35*Math.cos(i/18*6.2832),R*1.35*Math.sin(i/18*6.2832)]),{c:"blue",dp:"rod",zb:3,role:30});
 const ring=(x,rr)=>[...Array(25)].map((_,i)=>[x,rr*Math.cos(i/24*6.2832),rr*Math.sin(i/24*6.2832)]);
 if(ext>.04)S.path(ring(Lw,R*1.45),"orange",1.3,"3 3");
 S.arrow([tipx+.25,0,0],[tipx+.25+al,0,0],"orange",{w:3.4});
 S.label([tipx+.25+al*.55,0,0],v.P+" kN",{dx:6,dy:24,c:"orange",w:700,fs:12,mono:1,a:"start"});
 S.label([Lw*.3,-R,0],"L = "+fx(v.L,2)+" m",{dy:62,dx:-44,c:"mu",mono:1,w:700,lead:true});
 if(!v.q){
  S.label([Lw*.4,R,0],"σ = "+fx(sg)+" MPa",{dx:6,dy:-42,c:"blue",w:700,mono:1,lead:true});
  S.label([tipx+.2,R*.8,0],"A = "+fx(A,0)+" mm²",{dx:14,dy:-40,c:"blue",w:700,mono:1,lead:true,a:"end"});
  if(ext>.04)S.label([Lw,-R*1.45,0],"δ = "+fx(dl,2)+" mm",{dx:-40,dy:40,c:"orange",w:700,mono:1,lead:true});
 }
 return S.svg(`<g data-line="skip"><text x="296" y="194" text-anchor="end" style="fill:var(--mu);font-size:9px">stretch and neck exaggerated</text></g>`)});

/* ---------- mo-indet ---------- */
K3.pic("mo-indet",(v,r)=>{
 const ks=200*v.As,ka=69*v.Aa,Fs=v.P*ks/(ks+ka),Fa=v.P-Fs,d=Fs*1000*500/(v.As*2e5);
 const S=K3.scene({W:300,H:200,s:30,at:[0,-.1,0],yaw:-30,pitch:17,d:0,cy:80,line:true});
 const rs=Math.sqrt(v.As/Math.PI)/17,ra=Math.sqrt(v.Aa/Math.PI)/17,top=1.75,bot=-1.55,sh=Math.min(.5,.12+d*.5);
 /* line style: both bars run 0.3 INTO the fixed block above and end on the rigid plate below */
 const xs=-1.7,xa=1.7,py=bot-sh-.25,mS={c:"steel",dp:"bars"},mA={c:"alu",dp:"bars"};
 S.cyl([xs,top+.3,0],[xs,top,0],rs,{c:"steel",dp:"bars",zb:-200},{n:20});
 S.cyl([xa,top+.3,0],[xa,top,0],ra,{c:"alu",dp:"bars",zb:-200},{n:20});
 S.wall([0,top+.3,0],[7.4,.6,2.4],"bars",{zb:-100,gm:1,mf:"-y"});   /* gm: the new drawing keeps the hatch (K3.GROUNDMARK): a plain plate read as a floating slab */
 S.cyl([xs,top,0],[xs,py+.25,0],rs,Object.assign({zb:-200},mS),{n:20,caps:false});
 S.cyl([xa,top,0],[xa,py+.25,0],ra,Object.assign({zb:-200},mA),{n:20,caps:false});
 S.box([0,py,0],[6.4,.5,2.2],{c:"iron",ds:"contact:bars",ew:.9,zb:-300});
 S.path([[-3.25,bot-.5,1.12],[3.25,bot-.5,1.12]],"orange",1.2,"3 3");   /* where the plate started */
 const al=.4+v.P/200*.4;
 S.arrow([0,py-.3,1.1],[0,py-.3-al,1.1],"orange",{w:3.4});   /* hangs from the plate's front edge: its underside centre is hidden behind the front face (rule 13) */
 S.label([0,py-.3-al,1.1],"P = "+v.P+" kN",{dx:9,dy:2,a:"start",c:"orange",w:700,mono:1});
 S.label([xs-rs,.7,0],"steel",{dx:-26,dy:-2,c:"mu",w:700,a:"end",lead:true});
 S.label([xs-rs,.7,0],v.As+" mm²",{dx:-26,dy:11,c:"mu",fs:10,a:"end"});
 S.label([xa+ra,.7,0],"aluminium",{dx:26,dy:-2,c:"mu",w:700,a:"start",lead:true});
 S.label([xa+ra,.7,0],v.Aa+" mm²",{dx:26,dy:11,c:"mu",fs:10,a:"start"});
 if(!v.q){S.label([xs-rs,-.7,0],fx(Fs)+" kN",{dx:-26,dy:4,c:"blue",w:700,mono:1,a:"end",fs:12,lead:true});
  S.label([xa+ra,-.7,0],fx(Fa)+" kN",{dx:26,dy:4,c:"blue",w:700,mono:1,a:"start",fs:12,lead:true});}
 return S.svg(`<g data-line="skip"><text x="4" y="195" style="fill:var(--mu);font-size:9px">stretch exaggerated</text></g>`)});

/* ---------- shared: a round shaft along +x with twisting surface lines and a stress colour map ----------
   o: Lw length, R radius, phi drawn twist (rad), lev 0..1 stress level, th0 angle of the reference line */
function shaft(S,o){
 const {Lw,R,phi,lev}=o,top=K3.mix("#e6ecf5","#2a6df0",.35+.65*lev),sc=top,N=6;
 S.box([-.3,0,0],[.6,R*2.6+.8,R*2.6+.8],{c:"iron",edge:"#00000033"});
 for(let i=0;i<N;i++)S.cyl([Lw*i/N,0,0],[Lw*(i+1)/N,0,0],R,{c:sc,spec:.45},{n:22,caps:false});
 /* end face: rings from the centre (no stress) to the rim (peak), colour = shear stress */
 const nr=5,ns=26;
 for(let k=0;k<nr;k++){const r0=R*k/nr,r1=R*(k+1)/nr,c=K3.mix("#e6ecf5","#2a6df0",((k+.5)/nr)*(.35+.65*lev));
  for(let j=0;j<ns;j++){const a0=j/ns*6.2832,a1=(j+1)/ns*6.2832,P=(r,a)=>[Lw,r*Math.cos(a),r*Math.sin(a)];
   S.poly(k?[P(r0,a0),P(r0,a1),P(r1,a1),P(r1,a0)]:[P(r1,a0),P(r1,a1),[Lw,0,0]],{c,flat:false,zb:.6,amb:.7})}}
 /* helical lines */
 const front=(()=>{let best=0,bd=-1e9;for(let j=0;j<16;j++){const a=j/16*6.2832,d=S.P([Lw/2,R*Math.cos(a),R*Math.sin(a)])[2];if(d>bd){bd=d;best=a}}return best})();
 const pt=(x,a,r)=>[x,r*Math.cos(a),r*Math.sin(a)];
 const vis=(x,a)=>S.P(pt(x,a,R))[2]>S.P([x,0,0])[2]+.01*R;
 const M=14;
 for(let j=0;j<8;j++){const a0=front+(j-3)*6.2832/8*0+ (j-3)*.5236*1;
  for(let i=0;i<M;i++){const xa=Lw*i/M,xb=Lw*(i+1)/M,aa=a0+phi*xa/Lw,ab=a0+phi*xb/Lw;
   if(vis((xa+xb)/2,(aa+ab)/2))S.line(pt(xa,aa,R*1.012),pt(xb,ab,R*1.012),"#0c1a33",1.2,null,{zb:.3})}}
 /* the straight line it started as */
 const a0=front;S.line(pt(0,a0,R*1.02),pt(Lw,a0,R*1.02),"orange",1.4,"4 3",{zb:.4});
 /* reference and turned radius on the end face */
 S.line([Lw,0,0],pt(Lw,front,R*1.22),"orange",1.4,"3 3",{top:1});
 S.line([Lw,0,0],pt(Lw,front+phi,R*1.22),"blue",3.2,null,{top:1});
 return {front}}
/* b392: the kit's curl, wrapped round the shaft just inside its free end (was a flat arc beyond the end) */
const arcTorque=(S,x,R,front,txt,v,at)=>{const c=S.curl([x-.45,0,0],[1,0,0],R+.2,{v,val:q=>+q.T,at});if(!c)return;const hi=c.top;
 S.label(hi,txt,{dy:-9,dx:14,c:"orange",w:700,mono:1,a:"middle"})};

/* ---------- mo-torsion ---------- */
K3.pic("mo-torsion",(v,r)=>{
 const j=Math.PI*v.d**4/32,tm=v.T*1000*(v.d/2)/j,Lw=5.2,R=.33+v.d*.0175;
 const phi=Math.min(80,Math.max(3,tm*.3))*Math.PI/180;
 const s=Math.min(44,250/(Lw+1.6)),S=K3.scene({W:300,H:200,s,at:[Lw/2+.45,-.1,0],yaw:-32,pitch:18,d:0,cy:96,line:true});
 /* line style: fixed end = hatched wall block, the shaft runs 0.5 INTO it; free end = where the torque acts */
 const wh=R*2.6+.8;
 S.cyl([-.5,0,0],[0,0,0],R,{c:"blue",dp:"shaft",zb:-200},{n:22});
 S.wall([-.5,0,0],[1,wh,wh],"shaft",{zb:-100});
 const pt=(x,a,rr)=>[x,rr*Math.cos(a),rr*Math.sin(a)],mat={c:"blue",dp:"shaft"};
 S.cyl([0,0,0],[Lw+.001,0,0],R,mat,{n:30});   /* one smooth shaft, no rings */
 const front=(()=>{let best=0,bd=-1e9;for(let k=0;k<16;k++){const a=k/16*6.2832,d=S.P([Lw/2,R*Math.cos(a),R*Math.sin(a)])[2];if(d>bd){bd=d;best=a}}return best})();
 const vis=(x,a)=>S.P(pt(x,a,R))[2]>S.P([x,0,0])[2]+.01*R,M=14;
 for(let k=0;k<8;k++){const a0=front+(k-3)*.5236;
  for(let i=0;i<M;i++){const xa=Lw*i/M,xb=Lw*(i+1)/M,aa=a0+phi*xa/Lw,ab=a0+phi*xb/Lw;
   if(vis((xa+xb)/2,(aa+ab)/2))S.line(pt(xa,aa,R*1.012),pt(xb,ab,R*1.012),"blue",1.1,null,{zb:.3})}}
 S.line(pt(0,front,R*1.02),pt(Lw,front,R*1.02),"orange",1.4,"4 3",{zb:.4});
 S.line([Lw,0,0],pt(Lw,front,R*1.22),"orange",1.4,"3 3",{top:1});
 S.line([Lw,0,0],pt(Lw,front+phi,R*1.22),"blue",3.2,null,{top:1});
 arcTorque(S,Lw,R,front,"T = "+v.T+" N·m",v);
 S.label([Lw*.12,-R,0],"d = "+v.d+" mm",{dx:-40,dy:50,c:"mu",w:700,mono:1,lead:true});
 S.label([-.5,wh/2,0],"fixed",{dx:-4,dy:-14,c:"mu",w:700,a:"middle",fs:10});
 if(!v.q){
  S.label([Lw,R*.92,0],"τ = "+fx(tm)+" MPa",{dx:6,dy:-62,c:"blue",w:700,mono:1,lead:true,a:"end"});
  S.label([Lw,0,0],"τ = 0 at the centre",{dx:-30,dy:44+Math.max(0,(R-.785)*s*1.4),c:"mu",w:700,lead:true,a:"end",fs:10});}
 return S.svg(`<g data-line="skip"><text x="4" y="194" style="fill:var(--mu);font-size:9px">twist exaggerated</text></g>`)});

/* ---------- mo-twist ---------- */
K3.pic("mo-twist",(v,r)=>{
 const G=v.m==1?77:26,j=Math.PI*v.d**4/32,ph=v.T*1000*v.L*1000/(G*1000*j),dg=ph*180/Math.PI,tm=v.T*1000*v.d/2/j;
 const Lw=6.2*(.2+.8*v.L/3),R=.3+v.d*.013,drawn=Math.min(100,dg*8)*Math.PI/180;
 /* fixed scale and wall (L runs 0.5..3 m -> Lw 3.25..6.5): a longer shaft is drawn longer, nothing re-centres */
 const s=36,S=K3.scene({W:300,H:200,s,at:[3.45,-.1,0],yaw:-32,pitch:18,d:0,cy:96,line:true,nt:true});
 /* line style (as mo-torsion): fixed end = hatched wall block, shaft 0.5 INTO it; material colour, twist lines blue */
 const wh=R*2.6+.8,mc=MC[v.m]||"steel",mat={c:mc,dp:"shaft"};
 S.cyl([-.5,0,0],[0,0,0],R,{c:mc,dp:"shaft",zb:-200},{n:22});
 S.wall([-.5,0,0],[1,wh,wh-.5],"shaft",{zb:-100});
 const pt=(x,a,rr)=>[x,rr*Math.cos(a),rr*Math.sin(a)];
 S.cyl([0,0,0],[Lw+.001,0,0],R,mat,{n:30});   /* one smooth shaft, no rings */
 const front=(()=>{let best=0,bd=-1e9;for(let k=0;k<16;k++){const a=k/16*6.2832,d=S.P([Lw/2,R*Math.cos(a),R*Math.sin(a)])[2];if(d>bd){bd=d;best=a}}return best})();
 const vis=(x,a)=>S.P(pt(x,a,R))[2]>S.P([x,0,0])[2]+.01*R,M=14;
 for(let k=0;k<8;k++){const a0=front+(k-3)*.5236;
  for(let i=0;i<M;i++){const xa=Lw*i/M,xb=Lw*(i+1)/M,aa=a0+drawn*xa/Lw,ab=a0+drawn*xb/Lw;
   if(vis((xa+xb)/2,(aa+ab)/2))S.line(pt(xa,aa,R*1.012),pt(xb,ab,R*1.012),"blue",1.1,null,{zb:.3})}}
 S.line(pt(0,front,R*1.02),pt(Lw,front,R*1.02),"orange",1.4,"4 3",{zb:.4});
 S.line([Lw,0,0],pt(Lw,front,R*1.22),"orange",1.4,"3 3",{top:1});
 S.line([Lw,0,0],pt(Lw,front+drawn,R*1.22),"blue",3.2,null,{top:1});
 arcTorque(S,Lw,R,front,"T = "+v.T+" N·m",v,.75);   /* three quarters of the way out: clear of the wall's edge at every length but the shortest (curl clearance) */
 S.label([Lw*.3,-R,0],"L = "+fx(v.L,2)+" m, d = "+v.d+" mm",{dx:-22,dy:62,c:"mu",w:700,mono:1,lead:true});
 S.label([-.5,-wh/2,0],"fixed",{dx:10,dy:26,c:"mu",w:700,a:"start",fs:10});
 if(!v.q){const o0=S.P([0,0,0]);S.label([0,0,0],"φ = "+fx(dg,1)+"°",{dx:296-o0[0],dy:174-o0[1],c:"blue",w:700,mono:1,fs:12,a:"end"})}   /* fixed corner: clear of the wall, the shaft and the torque arc at any size */
 return S.svg(`<g data-line="skip"><text x="4" y="194" style="fill:var(--mu);font-size:9px">twist drawn ×8 (capped) · blue = turned radius</text></g>`)});

/* ---------- shared: a rectangular beam along +x that can bend; cf(t,u) colours depth t (−1 bottom … +1 top) ---------- */
function prism(S,o){const L=o.L,b=o.b,h=o.h,nx=o.nx||14,ny=o.ny||8,yc=o.yc,cf=o.cf||(()=>null),m=Object.assign({spec:.3},o.m||{});
 const pt=(u,t,z)=>[u*L,yc(u)+t*h/2,z],mm=f=>Object.assign({},m,{cf:f});
 [b/2,-b/2].forEach(z=>S.surf((u,w)=>pt(u,2*w-1,z),nx,ny,mm((u,w)=>cf(2*w-1,u))));
 S.surf((u,w)=>pt(u,1,b/2-w*b),nx,1,mm(u=>cf(1,u)));
 S.surf((u,w)=>pt(u,-1,b/2-w*b),nx,1,mm(u=>cf(-1,u)));
 [0,1].forEach(e=>S.surf((u,w)=>[e*L,yc(e)+(2*u-1)*h/2,b/2-w*b],ny,1,mm(u=>cf(2*u-1,e))));
 return pt}
const shp=u=>{const q=u<=.5?u:1-u;return q*(3-4*q*q)*1};            /* simply supported, centre load, 1 at midspan */
const pin=(S,x,y,w,gy)=>{S.box([x,(gy+y-.55)/2,0],[1.1,y-.55-gy,w],{c:"iron",edge:"#00000033"});
 S.extrude([[-.55,0],[.55,0],[0,.55]],w-.1,{c:"steel",spec:.5,tf:K3.tf([x,y-.55,0])})};
const roller=(S,x,y,w,gy)=>{S.box([x,(gy+y-.6)/2,0],[1.1,y-.6-gy,w],{c:"iron",edge:"#00000033"});
 S.cyl([x,y-.3,-w/2+.05],[x,y-.3,w/2-.05],.3,{c:"steel",spec:.6},{n:16})};

/* pin support (line style): clevis plates either side of the beam, sorted front and back, pin end drawn as a disc */
function clevis(S,px,bw,rp){const pw=.5,ph=.9,w=.4,zn=bw/2+w/2,pm={c:"iron",ds:"pin:beam",ew:.9};
 S.box([px,-.25,-zn],[pw,ph,w],Object.assign({zb:-200},pm));S.box([px,-.25,zn],[pw,ph,w],Object.assign({zb:200},pm));
 S.cyl([px,0,-bw/2-w],[px,0,-bw/2],rp,{c:"steel",ds:"pin:beam",ew:.9,zb:-190},{n:16});
 S.poly([...Array(16)].map((_,k)=>[px+rp*Math.cos(k/16*6.2832),rp*Math.sin(k/16*6.2832),bw/2+w+.02]),{c:"steel",ds:"pin:beam",ew:.9,zb:230})}
/* ---------- mo-bend ---------- */
K3.pic("mo-bend",(v,r)=>{
 const M=v.P*v.L/4,I=v.b*v.h**3/12,sg=M*1e6*v.h/2/I,Lw=6.6*(.2+.8*v.L/4),bw=v.b*.016,hh=v.h*.016;
 const mag=Math.min(1,.3+.7*sg/150),sag=Math.min(.85,.1+sg/400);
 /* fixed scale, pin and axis (span 1..4 m -> Lw 3.6..6.6): a longer span is drawn longer, nothing re-centres */
 const s=27.5,S=K3.scene({W:300,H:200,s,at:[4.9,-.2,0],yaw:-22,pitch:11,d:0,cy:116,line:true,nt:true});
 const yc=u=>-sag*shp(u),rp=.2,rr=.28;
 /* line style: pin = clevis plates either side of the beam with a pin through it; roller = one roller under the other end */
 clevis(S,.6,bw,rp);
 S.roller([Lw-.15,-hh/2-rr,0],[0,0,1],rr,bw+.4,"beam",{n:1,bh:.25});
 const pt=prism(S,{L:Lw,b:bw,h:hh,yc,cf:()=>null,m:{c:"steel",dp:"beam"}});
 S.line(pt(0,0,bw/2+.02),pt(1,0,bw/2+.02),"ok",1.6,"5 3",{zb:.5});
 const mid=pt(.5,1,0),al=.7+v.P/20*.9;
 S.arrow([Lw/2,mid[1]+.2+al,0],[Lw/2,mid[1]+.02,0],"orange",{w:3.4});
 S.label([Lw/2,mid[1]+.2+al*.6,0],"P = "+v.P+" kN",{dx:12,dy:0,c:"orange",w:700,mono:1,a:"start"});
 /* b396: the stress profile is drawn at the midspan section, under P, where M = P*L/4 is largest (it was on the end face over the
    roller, where M = 0 and the bending stress is zero). Seen on the front face: a dashed section line, and what the right half does to
    the left half's cut face: compression pushes onto it (top, orange), tension pulls away from it (bottom, blue), length ~ distance
    from the neutral axis. */
 const zf=bw/2+.04,m0=t=>pt(.5,t,zf),top1=m0(.78),bot1=m0(-.78),lxm=232-S.P(pt(1,0,zf))[0];   /* the three stress labels stay at one screen x */
 S.line(m0(1),m0(-1),"mu",1.1,"3 3",{top:1});
 /* b399: b392's load-profile class ({tick:1,exact:1}: each arrow ends on the profile) on b396's midspan section.
    b396: arrows at least 8 px apart: three per side on a deep section, two or one on a shallow one */
 const hp=hh/2*s,TS=hp*.3>=8?[.78,.45,.15]:hp*.45>=8?[.78,.3]:[.6];
 /* b399: lengths are b392's (.5 + 1.3 t: at b396's .3 + .7 t the exact arrows came out 8 to 15 px, heads with almost no tail) */
 TS.forEach(t=>{const L2=.5+1.3*t*mag,q=m0(t);S.arrow([q[0]+.04+L2,q[1],zf],[q[0]+.04,q[1],zf],"orange",{tick:1,exact:1})});
 TS.map(t=>-t).forEach(t=>{const L2=.5+1.3*-t*mag,q=m0(t);S.arrow([q[0]+.04,q[1],zf],[q[0]+.04+L2,q[1],zf],"blue",{tick:1,exact:1})});
 const tipX=.54+1.3*.78*mag,lab=(p,s,c,dy)=>S.label(p,s,{dx:232-S.P(p)[0],dy,c,w:700,a:"start",lead:true,fs:10.5});
 lab([top1[0]+tipX,top1[1],zf],"compression","orange",-30+S.P(pt(1,0,zf))[1]-S.P([top1[0]+tipX,top1[1],zf])[1]);
 S.label(pt(.8,0,zf),"neutral axis",{dx:232-S.P(pt(.8,0,zf))[0],dy:2+S.P(pt(1,0,zf))[1]-S.P(pt(.8,0,zf))[1],c:"ok",w:700,a:"start",lead:true,fs:10.5});
 lab([bot1[0]+tipX,bot1[1],zf],"tension","blue",38+S.P(pt(1,0,zf))[1]-S.P([bot1[0]+tipX,bot1[1],zf])[1]);
 if(!v.q){const o0=S.P([0,0,0]);S.label([0,0,0],sb("σ","max",11," = "+fx(sg)+" MPa"),{dx:4-o0[0],dy:11-o0[1],c:"blue",w:700,mono:1,a:"start"})}   /* fixed corner: clear of the load arrow at any span or load */
 return S.svg(`<g data-line="skip"><text x="296" y="11" text-anchor="end" style="fill:var(--mu);font-size:9px">bend exaggerated · arrows = stress</text></g>`)});

/* ---------- mo-deflect ---------- */
const E0=2e5,Yd={1:(x,P,L,EI)=>P*x*x*(3*L-x)/(6*EI),2:(x,P,L,EI)=>{const q=x<=L/2?x:L-x;return P*q*(3*L*L-4*q*q)/(48*EI)},
 3:(x,w,L,EI)=>w*x*(L**3-2*L*x*x+x**3)/(24*EI)};
K3.pic("mo-deflect",(v,r)=>{
 const L=v.L*1000,I=50*v.h**3/12,EI=E0*I,load=v.k==3?v.F:v.F*1000,xm=v.k==1?L:L/2,d=Yd[v.k](xm,load,L,EI);
 const Lw=8*(.2+.8*v.L/4),bw=.8,hh=v.h*.016,Sx=Math.min(1.5,d*.2);
 const yc=u=>-Sx*Yd[v.k](u*L,load,L,EI)/d;
 /* fixed scale, support and axis (L 1..4 m -> Lw 4.2..7.2, h 60..200 mm): a longer or deeper beam is drawn so, nothing re-centres */
 const s=30,S=K3.scene({W:300,H:200,s,at:[3.95,-.3,0],yaw:-22,pitch:12,d:0,cy:108,line:true});
 /* line style: cantilever = wall block with the beam running 0.35 INTO it; simply supported = pin clevis + roller */
 const bb=-hh/2;
 if(v.k==1){S.box([-.3,0,0],[.6,hh,bw],{c:"steel",dp:"beam",zb:-200});S.wall([-.35,-.2,0],[.7,hh+1.6,2.4],"beam",{zb:-100})}
 else{clevis(S,.6,bw,.2);S.roller([Lw-.0,bb-.31,0],[0,0,1],.28,bw+.4,"beam",{n:1,bh:.25})}
 const pt=prism(S,{L:Lw,b:bw,h:hh,yc,nx:16,ny:1,m:{c:"steel",dp:"beam"},cf:()=>null});
 S.line([0,0,bw/2+.02],[Lw,0,bw/2+.02],"mu",1.2,"4 3",{zb:.5});     /* where the beam was */
 const top=u=>pt(u,1,0)[1];
 if(v.k==1){const al=.7+v.F/10*.9;S.arrow([Lw,top(1)+.15+al,0],[Lw,top(1)+.1,0],"orange",{w:3.4});
  S.label([Lw,top(1)+.1+al*.6,0],v.F+" kN",{dx:12,dy:0,c:"orange",w:700,mono:1,a:"start"})}
 else if(v.k==2){const al=.7+v.F/10*.9,y=top(.5);S.arrow([Lw/2,y+.15+al,0],[Lw/2,y+.1,0],"orange",{w:3.4});
  S.label([Lw/2,y+.1+al*.6,0],v.F+" kN",{dx:12,dy:0,c:"orange",w:700,mono:1,a:"start"})}
 else{for(let i=0;i<=8;i++){const u=i/8,y=top(u);S.arrow([u*Lw,y+.9,0],[u*Lw,y+.08,0],"orange",{tick:1})}
  S.path([0,.25,.5,.75,1].map(u=>[u*Lw,top(u)+.9,0]).concat(),"orange",1.8);
  S.label([Lw,top(1)+.9,0],v.F+" kN/m",{dx:4,dy:-8,c:"orange",w:700,mono:1,a:"end"})}
 if(!v.q){const um=v.k==1?1:.5,pm=pt(um,-1,0);
  S.line([um*Lw,0,bw/2+.04],[um*Lw,pm[1],bw/2+.04],"orange",1.8,"3 2",{top:1})}
 return S.svg((v.q?"":`<text x="4" y="12" style="fill:var(--blue);font-size:12px;font-weight:700;font-family:'JetBrains Mono',monospace">δ = ${fx(d,2)} mm</text>`)+`<text x="4" y="195" style="fill:var(--mu);font-size:9px">deflection exaggerated · dashed = unloaded</text>`)});

/* ---------- mo-section: same 3000 mm² in four shapes, colour = bending stress at the cut face ---------- */
K3.pic("mo-section",(v,r)=>{
 const SH={1:[100*30**3/12,15],2:[30*100**3/12,50],3:[(90**4-(8100-3000)**2)/12,45],4:[11.3e6,80]},[I,c]=SH[v.sh],sg=v.M*1e6*c/I;
 const kk=1/30,Lx=1.7,i=Math.sqrt(5100)/2,zh={1:50,2:15,3:45,4:40}[v.sh]*kk;
 const prof={1:[[-50,-15],[50,-15],[50,15],[-50,15]],2:[[-15,-50],[15,-50],[15,50],[-15,50]],3:[[-45,-45],[45,-45],[45,45],[-45,45]],
  4:[[-40,80],[40,80],[40,70],[5,70],[5,-70],[40,-70],[40,-80],[-40,-80],[-40,-70],[-5,-70],[-5,70],[-40,70]]}[v.sh].map(q=>[q[0]*kk,q[1]*kk]);
 const ext=(S0)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;prof.forEach(q=>[0,Lx].forEach(xx=>{const p=S0.P([xx,q[1],-q[0]]);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}));return {x0,x1,y0,y1}};
 const e0=ext(K3.scene({W:300,H:200,s:1,at:[Lx/2+.55,0,0],yaw:-58,pitch:12,d:0,cx:0,cy:0,line:true})),
  s=Math.min(52,135/(e0.x1-e0.x0),105/(e0.y1-e0.y0)),S=K3.scene({W:300,H:200,s,at:[Lx/2+.55,0,0],yaw:-58,pitch:12,d:0,cx:100-s*(e0.x0+e0.x1)/2,cy:100-s*(e0.y0+e0.y1)/2,line:true,nt:true});
 /* line style: one steel solid (no supports in the model); stress is shown by arrows on the cut face */
 S.extrude(prof,Lx,{c:"steel",dp:"section",ew:1,tf:K3.tf([Lx/2,0,0],0,90,0)});
 if(v.sh==3)S.poly([[-i,-i],[i,-i],[i,i],[-i,i]].map(q=>[Lx+.025,q[1]*kk,-q[0]*kk]),{c:"iron",role:5,dp:"section",zb:2});
 const mag=Math.min(1,.25+.75*sg/220),X=Lx+.05;
 S.line([X,0,-zh*1.15],[X,0,zh*1.15],"ok",1.2,"5 3",{top:true});
 /* arrow length in screen px, the same for every section (b350: at the I-section's smaller scale they were 4-6 px ticks) */
 [.85,.55,.25].forEach(t=>{const y=t*c*kk,L2=(.25+.7*t*mag)*52/s;
  S.arrow([X+L2,y,0],[X,y,0],"orange",{tick:1,exact:1});S.arrow([X,-y,0],[X+L2,-y,0],"blue",{tick:1,exact:1})});   /* b392: a stress profile: lengths are the distribution (exact), field weight (tick) */
 /* labels at screen positions measured from the shape's own outline, so they never sit on it */
 const {x0,x1,y0,y1}=ext(S);
 const O=S.P([0,0,0]),lab=(x,y,txt,o)=>S.label([0,0,0],txt,Object.assign({dx:x-O[0],dy:y-O[1],w:700},o));
 if(!v.q)lab(4,30,sb("σ","max",11," = "+fx(sg)+" MPa"),{c:"blue",mono:1,a:"start"});
 lab(x1+14,100-26,"compression",{c:"orange",a:"start",fs:10.5});
 lab(x1+14,100+34,"tension",{c:"blue",a:"start",fs:10.5});
 lab(4,180,["flat 100 × 30","upright 30 × 100","square tube, 90 mm","I-section, 160 deep"][v.sh-1],{c:"mu",fs:10.5,a:"start"});
 return S.svg(`<text x="296" y="15" text-anchor="end" style="fill:var(--orange);font-size:12px;font-weight:700;font-family:'JetBrains Mono',monospace">M = ${fx(v.M,1)} kN·m</text><text x="4" y="195" style="fill:var(--mu);font-size:9px">same 3000 mm² · arrows = bending stress</text>`)});
try{K3.NEW["mo-section"].joints="none: one beam section cut, no supports or loads on it in the model"}catch(e){}
})();
