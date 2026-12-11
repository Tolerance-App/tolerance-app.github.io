/* ===== d3/kit.js: K3, a small 3D drawing kit for demos (2026-12-10) =====
   A module edited in place (like phys/), not a stacked layer. No outside library: it draws lit, shaded solids as
   plain SVG polygons (painter's sort), so a 3D picture is still just the `svg` string a demo's run(v) returns.
   Cards, question pictures, the Lab and tools/check.py all work unchanged.

   OFF for everyone by default. K3.reg / K3.pic keep the old 2D demo as DEMOS[id] unless the "d3" flag is on
   (localStorage tol_f239 contains "d3", or ?flag=d3). On a dev host the 3D version is also at DEMOS["<id>@3d"]
   so `python tools/check.py demos <id>@3d` and `demosheet <id>@3d` can check it without the flag.
   If a 3D draw throws, the old picture is shown.

   Files: d3/kit.js (this), d3/demos-<area>.js (one area per file; each calls K3.pic / K3.reg).

   World axes: x right, y up, z toward the viewer. Units are whatever the demo likes; `s` = px per unit.

   const S=K3.scene({W:300,H:200, s:40, at:[0,0,0], yaw:-28, pitch:20, d:14, cx, cy});   d:0 = no perspective
   Solids (m = material {c:"steel"|"blue"|"#hex"|[r,g,b], a:opacity, edge:true|colour, spec:0..1, flat:true (unlit),
                          dp:"beam" (this solid is part "beam"), ds:"fixed:beam" (this solid supports "beam" as a fixed end;
                          kinds in docs/LINE_STYLE.md rule 10, checked by check.py line),
                          tf: local→world function from K3.tf, zb: depth bias, cf:(u,v)=>colour for surf}):
     S.box(c,[sx,sy,sz],m)           S.cyl(a,b,r,m,{r2,n,caps})        S.sphere(c,r,m,n)
     S.extrude(pts2,depth,m)         profile in local x-y, centred on local z (use m.tf to place it)
     S.revolve([[r,y],…],m,n)        profile spun about local y
     S.tube(path,r,m,n)              round bar along 3D points (r may be i=>radius): bent beams, springs, ropes
     S.surf((u,v)=>p,nu,nv,m)        two-sided sheet over u,v in 0..1 (m.cf colours each patch)
     S.poly(pts,m)                   one flat two-sided face
   Lines and marks: S.line(a,b,c,w,dash,{top}), S.path(pts,c,w,dash,{top}), S.arrow(a,b,c,{w,top:false}),
     S.dot(p,r,c), S.ground(y,{x:[a,b],z:[a,b],step,fill}), S.shadow(c,rx,rz,y,a)
   Text: S.label(p,"text",{dx,dy,a,c,fs,w,mono,lead:true})  always on top; offsets are screen px. Keep labels off
     the solids (dx/dy + lead) so the demo checker stays clean.
   LINE STYLE (the app standard, docs/LINE_STYLE.md): K3.scene({…, line:true}). Then every solid is drawn as flat tints by
     the face's role (lit side 30 %, side 21 %, end/away 18 %, underside 10 % of the part colour over --s1; m.role:p
     forces one), outlined in the part colour only on real edges (creases > 28°, open edges, silhouettes), with no
     lighting, translucency, floors or shadows (ground/shadow draw nothing). Perspective is off. Part colours: blue =
     asked about, orange = load/change, materials (steel, iron, alu, brass, copper, rubber) for hardware.
     Supports, drawn as their boundary condition and tagged for check.py line rule 10 (part = the dp name it holds):
       S.wall(c,[sx,sy,sz],part,{face:"+x"})       fixed end: hatched block; put the part's end INSIDE it
       S.pin(c,axis,r,len,part,{w,c,pc,zb})            pin: clevis plates (c) either side plus a pin (pc) through the part
       S.roller(c,axis,r,len,part,{n,base,c,zb})       roller: n rollers under the part on a hatched base
       S.bearing(c,axis,r,part)                     bearing ring around a shaft (part passes through)
   S.P(p) → [x,y,depth] screen point.  S.body() → inner SVG;  S.svg(extra) → whole <svg> (extra = 2D SVG on top).
   Redraw time: scene({nt:true}) (or K3.nt=true to try it) tells v330 that the label-tidy layers (v53/v257/v259) must not measure this
     picture's solids (they dominate redraw time on busy pictures: bear50 91 ms -> 13 ms). Labels then stay where S.label puts
     them (and still avoid each other, nested plots and `extra`), so use dx/dy to keep them clear and re-run `check.py demos <id>@3d`.
   Drag sideways on the picture to turn it (mouse: also up/down); double-tap puts it back. */
var K3=(function(){
const R=Math.PI/180,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 len=a=>Math.hypot(a[0],a[1],a[2]),norm=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},
 lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const f=x=>String(Math.round(x*10)/10);
const DEV=/^https?:$/.test(location.protocol)&&!window.Capacitor&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);  /* not the iPhone app (capacitor://localhost) */

/* ---------- colours: names, theme variables, hex → [r,g,b] ---------- */
const MAT={steel:"#93a0b5",iron:"#5d6675",alu:"#c3cad6",brass:"#c8a24c",copper:"#c77b4a",wood:"#b08556",rubber:"#30343d",
 concrete:"#9a9a94",glass:"#a8d4ff",white:"#e9edf3",black:"#1d2027",red:"#e5484d",green:"#3fb97a",yellow:"#f2c744",purple:"#9b7bff"};
const VAR={blue:"--blue",orange:"--orange",ok:"--ok",bad:"--bad",mu:"--mu",line:"--line",s1:"--s1",s2:"--s2",bg:"--bg"};
let CS=null;
function rgb(c){if(Array.isArray(c))return c;let s=MAT[c]||String(c||"steel"),m;const vn=VAR[c]||(/^var\((--[\w-]+)\)/.exec(s)||[])[1];
 if(vn){try{CS=CS||getComputedStyle(document.documentElement);s=CS.getPropertyValue(vn).trim()}catch(e){s=""}}
 if(m=/^#([0-9a-f]{3})$/i.exec(s))return [...m[1]].map(h=>parseInt(h+h,16));
 if(m=/^#([0-9a-f]{6})/i.exec(s))return [0,2,4].map(i=>parseInt(m[1].substr(i,2),16));
 if(m=/rgba?\(([^)]+)\)/.exec(s))return m[1].split(/[\s,\/]+/).slice(0,3).map(Number);
 return [147,160,181]}
const css=c=>typeof c=="string"&&(c[0]=="#"||/^(var|rgb)/.test(c)||c=="currentColor"||c=="none")?c:VAR[c]?`var(${VAR[c]})`:(c=rgb(c),`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`);
/* blend two colours (t 0..1): for stress or temperature maps */
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);t=cl(t,0,1);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};

/* local → world placement: rotate (degrees, about x then y then z) then move to o */
function tf(o,rx,ry,rz){o=o||[0,0,0];const a=(rx||0)*R,b=(ry||0)*R,c=(rz||0)*R,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cc=Math.cos(c),sc=Math.sin(c);
 return p=>{let x=p[0],y=p[1]*ca-p[2]*sa,z=p[1]*sa+p[2]*ca;const x2=x*cb+z*sb,z2=-x*sb+z*cb;return [x2*cc-y*sc+o[0],x2*sc+y*cc+o[1],z2+o[2]]}}
/* any unit vector at right angles to u */
const perp=u=>norm(Math.abs(u[1])<.9?cross(u,[0,1,0]):cross(u,[1,0,0]));

/* ---------- orbit state (per mounted demo prefix) ---------- */
const VIEW={};

function scene(o){o=o||{};CS=null;
 const LN=!!o.line,W=o.W||300,H=o.H||200,cx=o.cx==null?W/2:o.cx,cy=o.cy==null?H/2:o.cy,sc=o.s||40,at=o.at||[0,0,0],D=LN||o.d===0?0:(o.d||14);
 const vw=(K3._p&&VIEW[K3._p])||{y:0,p:0};
 const yaw=((o.yaw==null?-28:o.yaw)+vw.y)*R,pit=cl((o.pitch==null?20:o.pitch)+vw.p,-10,88)*R;
 const cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 const rot=p=>{const x1=p[0]*cyw+p[2]*syw,z1=-p[0]*syw+p[2]*cyw;return [x1,p[1]*cp-z1*sp,p[1]*sp+z1*cp]};
 const view=p=>rot(sub(p,at));
 const pr=v=>{const k=D?D/Math.max(.2,D-v[2]):1;return [cx+sc*k*v[0],cy-sc*k*v[1],v[2]]};
 const P=p=>pr(view(p));
 const Lt=norm(o.light||[-.45,.8,.6]);
 const items=[],labels=[];let seq=0;
 const push=(z,s)=>items.push({z,s,i:seq++});
 /* line style: faces of one solid are collected, then real edges (crease, open edge, silhouette) are found */
 let SOL=null;const LtV=rot(Lt),sb=()=>{if(LN)SOL=[]},se=()=>{if(LN&&SOL){fin(SOL);SOL=null}};
 const kq=v=>v.map(x=>Math.round(x*1e4)).join(",");
 function fin(F){const E={};F.forEach((F1,i)=>{const N=F1.vp.length;for(let k=0;k<N;k++){const a=kq(F1.vp[k]),b=kq(F1.vp[(k+1)%N]),key=a<b?a+"|"+b:b+"|"+a;(E[key]=E[key]||[]).push(i)}});
  F.forEach((F1,i)=>{if(F1.cull)return;const N=F1.vp.length;let d="";
   for(let k=0;k<N;k++){const a=F1.vp[k],b=F1.vp[(k+1)%N],ka=kq(a),kb=kq(b),sh=E[ka<kb?ka+"|"+kb:kb+"|"+ka].filter(j=>j!=i);
    const real=!sh.length||sh.some(j=>F[j].cull||dot(F[j].n,F1.n)<.883);
    if(real){const p=pr(a),q=pr(b);d+="M"+f(p[0])+" "+f(p[1])+"L"+f(q[0])+" "+f(q[1])}}
   push(F1.z,F1.s+(d?`<path d="${d}" style="fill:none;stroke:${F1.ec};stroke-width:${F1.ew}" stroke-linecap="round"/>`:""))})}

 /* one lit face. out = outward direction (world) for faces of a closed solid; closed solids drop faces turned away */
 function face(pts,m,out,closed,col){m=m||{};const vp=pts.map(view),n0=[0,0,0],c=[0,0,0],N=vp.length;
  for(let i=0;i<N;i++){const a=vp[i],b=vp[(i+1)%N];n0[0]+=(a[1]-b[1])*(a[2]+b[2]);n0[1]+=(a[2]-b[2])*(a[0]+b[0]);n0[2]+=(a[0]-b[0])*(a[1]+b[1]);c[0]+=a[0]/N;c[1]+=a[1]/N;c[2]+=a[2]/N}
  let n=norm(n0);if(out&&dot(n,rot(out))<0)n=mul(n,-1);
  const eye=D?norm([-c[0],-c[1],D-c[2]]):[0,0,1],see=m.a!=null&&m.a<1;
  if(LN){if(dot(n,eye)<0){if(closed&&out){if(SOL)SOL.push({vp,n,cull:1});return}n=mul(n,-1)}
   const C=css(col||m.c||"steel"),q=dot(n,LtV),pc=m.role!=null?m.role:q>.62?30:q>.22?21:q>-.2?18:10,fl=`color-mix(in srgb,${C} ${pc}%,var(--s1))`;
   const ps=vp.map(v=>{const q2=pr(v);return f(q2[0])+","+f(q2[1])}).join(" ");
   if(K3._rec)K3._rec(ps,vp.map(v=>{const q2=pr(v);return [q2[0],q2[1],v[2]]}),0,vp);
   const s=`<polygon${m.dp?` data-part="${m.dp}"`:""}${m.ds?` data-sup="${m.ds}"`:""} points="${ps}" style="fill:${fl};stroke:${fl};stroke-width:.6"/>`;
   const rec={vp,n,z:c[2]+(m.zb||0),s,ec:m.edge&&m.edge!==true?css(m.edge):C,ew:m.ew||1};
   if(SOL)SOL.push(rec);else{SOL=[rec];fin(SOL);SOL=null}return}
  if(dot(n,eye)<0){if(closed&&out&&!see)return;n=mul(n,-1)}
  const base=rgb(col||m.c||"steel");let r=base[0],g=base[1],b=base[2];
  if(!m.flat){const I=(m.amb==null?.44:m.amb)+.62*Math.max(0,dot(n,Lt)),sp=m.spec?m.spec*Math.pow(Math.max(0,dot(n,norm(add(Lt,eye)))),m.sh||28)*255:0;
   r=cl(r*I+sp,0,255);g=cl(g*I+sp,0,255);b=cl(b*I+sp,0,255)}
  const fill=`rgb(${r|0},${g|0},${b|0})`,st=m.edge?(m.edge===true?`rgb(${r*.55|0},${g*.55|0},${b*.55|0})`:css(m.edge)):see?"none":fill;
  const ps=vp.map(v=>{const q=pr(v);return f(q[0])+","+f(q[1])}).join(" ");
  if(K3._rec)K3._rec(ps,vp.map(v=>{const q=pr(v);return [q[0],q[1],D?-1/Math.max(.2,D-v[2]):v[2]]}),D,vp);  /* checks only (tools/line-check.js) */
  push(c[2]+(m.zb||0),`<polygon${m.dp?` data-part="${m.dp}"`:""}${m.ds?` data-sup="${m.ds}"`:""} points="${ps}" style="fill:${fill};stroke:${st};stroke-width:${m.ew||(m.edge?.8:.6)}${see?";fill-opacity:"+m.a:""}"/>`)}
 const TP=m=>(m&&m.tf)||(p=>p),TV=m=>{const t=TP(m),o0=t([0,0,0]);return v=>sub(t(v),o0)};

 const S={W,H,P,
  poly(pts,m){sb();face(pts.map(TP(m)),m);se();return S},
  box(c,s,m){sb();const t=TP(m),tv=TV(m),h=mul(s,.5),q=(i,j,k)=>t([c[0]+i*h[0],c[1]+j*h[1],c[2]+k*h[2]]);
   [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]].forEach(([ax,sg])=>{const a=(ax+1)%3,b=(ax+2)%3,k=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const e=[0,0,0];e[ax]=sg;e[a]=u;e[b]=v;return q(e[0],e[1],e[2])});
    const od=[0,0,0];od[ax]=sg;face(k,m,tv(od),true)});se();return S},
  cyl(a,b,r,m,op){sb();op=op||{};const t=TP(m);a=t(a);b=t(b);const u=norm(sub(b,a)),e1=perp(u),e2=cross(u,e1),n=op.n||22,r2=op.r2==null?r:op.r2;
   const ring=(c,rr,i)=>{const th=i/n*2*Math.PI;return add(c,add(mul(e1,rr*Math.cos(th)),mul(e2,rr*Math.sin(th))))};
   for(let i=0;i<n;i++){const th=(i+.5)/n*2*Math.PI,od=add(mul(e1,Math.cos(th)),mul(e2,Math.sin(th)));
    face(r2>1e-6?[ring(a,r,i),ring(a,r,i+1),ring(b,r2,i+1),ring(b,r2,i)]:[ring(a,r,i),ring(a,r,i+1),b],m,od,true)}
   if(op.caps!==false){const A=[],B=[];for(let i=0;i<n;i++){A.push(ring(a,r,i));B.push(ring(b,r2,i))}
    face(A,m,mul(u,-1),true);if(r2>1e-6)face(B,m,u,true)}se();return S},
  sphere(c,r,m,n){sb();const t=TP(m);c=t(c);n=n||14;const k=Math.max(6,n>>1),pt=(i,j)=>{const th=i/n*2*Math.PI,ph=j/k*Math.PI;return add(c,[r*Math.sin(ph)*Math.cos(th),r*Math.cos(ph),r*Math.sin(ph)*Math.sin(th)])};
   for(let j=0;j<k;j++)for(let i=0;i<n;i++){const q=j==0?[pt(i,0),pt(i,1),pt(i+1,1)]:j==k-1?[pt(i,j),pt(i,j+1),pt(i+1,j)]:[pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)];
    face(q,m,sub(pt(i+.5,j+.5),c),true)}se();return S},
  extrude(p2,d,m){sb();const t=TP(m),tv=TV(m);let ar=0;const N=p2.length;for(let i=0;i<N;i++){const a=p2[i],b=p2[(i+1)%N];ar+=a[0]*b[1]-b[0]*a[1]}
   const pp=ar<0?p2.slice().reverse():p2,h=d/2;
   for(let i=0;i<N;i++){const a=pp[i],b=pp[(i+1)%N];face([t([a[0],a[1],-h]),t([b[0],b[1],-h]),t([b[0],b[1],h]),t([a[0],a[1],h])],m,tv([b[1]-a[1],a[0]-b[0],0]),true)}
   face(pp.map(q=>t([q[0],q[1],h])),m,tv([0,0,1]),true);face(pp.map(q=>t([q[0],q[1],-h])),m,tv([0,0,-1]),true);se();return S},
  revolve(pf,m,n){sb();const t=TP(m),tv=TV(m);n=n||24;const pt=(q,i)=>{const th=i/n*2*Math.PI;return [q[0]*Math.cos(th),q[1],q[0]*Math.sin(th)]};
   for(let k=0;k<pf.length-1;k++){const a=pf[k],b=pf[k+1],dr=b[0]-a[0],dy=b[1]-a[1];
    for(let i=0;i<n;i++){const th=(i+.5)/n*2*Math.PI,od=[dy*Math.cos(th),-dr,dy*Math.sin(th)],q=[];
     if(a[0]>1e-6)q.push(t(pt(a,i)),t(pt(a,i+1)));else q.push(t([0,a[1],0]));
     if(b[0]>1e-6)q.push(t(pt(b,i+1)),t(pt(b,i)));else q.push(t([0,b[1],0]));
     if(q.length>2)face(q,m,tv(od),true)}}se();return S},
  tube(path,r,m,n){sb();const t=TP(m),pts=path.map(t),K=pts.length;n=n||10;const rr=typeof r=="function"?r:()=>r;
   let e1=null;const rings=[];
   for(let i=0;i<K;i++){const u=norm(sub(pts[Math.min(K-1,i+1)],pts[Math.max(0,i-1)]));
    e1=e1?norm(sub(e1,mul(u,dot(e1,u)))):perp(u);const e2=cross(u,e1),ri=rr(i,K),row=[];
    for(let j=0;j<n;j++){const th=j/n*2*Math.PI;row.push([add(pts[i],add(mul(e1,ri*Math.cos(th)),mul(e2,ri*Math.sin(th)))),add(mul(e1,Math.cos(th)),mul(e2,Math.sin(th)))])}
    rings.push({row,u})}
   for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=rings[i].row,b=rings[i+1].row,j2=(j+1)%n;
    face([a[j][0],a[j2][0],b[j2][0],b[j][0]],m,add(a[j][1],a[j2][1]),true)}
   face(rings[0].row.map(q=>q[0]),m,mul(rings[0].u,-1),true);face(rings[K-1].row.map(q=>q[0]),m,rings[K-1].u,true);se();return S},
  surf(fn,nu,nv,m){sb();const t=TP(m);nu=nu||12;nv=nv||12;const g=[];for(let i=0;i<=nu;i++){g.push([]);for(let j=0;j<=nv;j++)g[i].push(t(fn(i/nu,j/nv)))}
   for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)face([g[i][j],g[i+1][j],g[i+1][j+1],g[i][j+1]],m,null,false,m&&m.cf?m.cf((i+.5)/nu,(j+.5)/nv):null);se();return S},
  line(a,b,c,w,dash,op){return S.path([a,b],c,w,dash,op)},
  path(pts,c,w,dash,op){const q=pts.map(P),z=op&&op.top?1e9:q.reduce((s,p)=>s+p[2],0)/q.length+((op&&op.zb)||0);
   push(z,`<path d="${q.map((p,i)=>(i?"L":"M")+f(p[0])+" "+f(p[1])).join("")}" style="fill:none;stroke:${css(c||"mu")};stroke-width:${w||1.5}" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:""}/>`);return S},
  arrow(a,b,c,op){op=op||{};const p=P(a),q=P(b),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);if(L<2)return S;
   const ux=dx/L,uy=dy/L,w=op.w||(LN?2.6:2.4),h=Math.min(op.head||9,L*.6),bx=q[0]-ux*h,by=q[1]-uy*h,col=css(c||"orange");
   push(op.top===false?Math.max(p[2],q[2])+.05:1e9,`<path d="M${f(p[0])} ${f(p[1])}L${f(bx)} ${f(by)}" style="fill:none;stroke:${col};stroke-width:${w}" stroke-linecap="round"/><path d="M${f(q[0])} ${f(q[1])}L${f(bx-uy*h*.5)} ${f(by+ux*h*.5)}L${f(bx+uy*h*.5)} ${f(by-ux*h*.5)}Z" style="fill:${col};stroke:none"/>`);return S},
  dot(p,r,c,op){const q=P(p);push(op&&op.top===false?q[2]+.05:1e9,`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${r||3}" style="fill:${css(c||"orange")};stroke:var(--s1);stroke-width:1.2"/>`);return S},
  ground(y,op){if(LN)return S;op=op||{};const X=op.x||[-3,3],Z=op.z||[-2,2],st=op.step||1,c=css(op.c||"line");let s="";
   if(op.fill){const q=[[X[0],y,Z[0]],[X[1],y,Z[0]],[X[1],y,Z[1]],[X[0],y,Z[1]]].map(P);s+=`<polygon points="${q.map(p=>f(p[0])+","+f(p[1])).join(" ")}" style="fill:${css(op.fill)};fill-opacity:${op.fa||.5};stroke:none"/>`}
   const ln=(a,b)=>{const p=P(a),q=P(b);s+=`<path d="M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}" style="fill:none;stroke:${c};stroke-width:.8"/>`};
   for(let x=X[0];x<=X[1]+1e-9;x+=st)ln([x,y,Z[0]],[x,y,Z[1]]);for(let z=Z[0];z<=Z[1]+1e-9;z+=st)ln([X[0],y,z],[X[1],y,z]);
   push(-1e9,s);return S},
  shadow(c,rx,rz,y,a){if(LN)return S;const q=[];for(let i=0;i<18;i++){const th=i/18*2*Math.PI;q.push(P([c[0]+rx*Math.cos(th),y==null?0:y,c[2]+(rz==null?rx:rz)*Math.sin(th)]))}
   push(-1e9+1,`<polygon points="${q.map(p=>f(p[0])+","+f(p[1])).join(" ")}" style="fill:#000;fill-opacity:${a||.22};stroke:none"/>`);return S},
  /* ---- supports (line style), see header ---- */
  hatch(p0,du,dv,c,step){const A=len(du),B=len(dv),ua=norm(du),vb=norm(dv),st=(step||9)/sc;   /* 45° lines every `step` screen px */
   for(let k=-B+st/2;k<A;k+=st){const b0=Math.max(0,-k),b1=Math.min(B,A-k);if(b1-b0<1e-6)continue;
    S.line(add(p0,add(mul(ua,k+b0),mul(vb,b0))),add(p0,add(mul(ua,k+b1),mul(vb,b1))),c||"mu",.8,null,{zb:.02})}return S},
  wall(c,sz,part,op){op=op||{};const fc=op.face||"+x",ax="xyz".indexOf(fc[1]),sg=fc[0]=="-"?-1:1;
   S.box(c,sz,{c:op.c||"iron",ds:"fixed:"+part,ew:.9,zb:op.zb||0});
   const h=mul(sz,.5),u=(ax+1)%3,w2=(ax+2)%3,o0=c.slice();o0[ax]+=sg*h[ax]*1.001;o0[u]-=h[u];o0[w2]-=h[w2];
   const du=[0,0,0],dv=[0,0,0];du[u]=sz[u];dv[w2]=sz[w2];
   /* hatch the visible faces other than the one the part goes into: front (z) face */
   const fz=c.slice();fz[2]+=h[2]*1.002;const p0=[c[0]-h[0],c[1]-h[1],fz[2]];S.hatch(p0,[sz[0],0,0],[0,sz[1],0],op.hc||"mu",op.step);return S},
  pin(c,axis,r,len,part,op){op=op||{};const u=norm(axis),w=op.w||len*.22,pl=op.plate||[r*3.2,r*4.2];
   const e1=perp(u),hp=len/2;
   [-1,1].forEach(sg=>{const pc=add(c,mul(u,sg*(hp-w/2)));const ab=Math.abs;
    const sz=[ab(u[0])>.5?w:pl[0],ab(u[1])>.5?w:pl[1],ab(u[2])>.5?w:pl[0]];S.box(add(pc,[0,-pl[1]*.35,0]),sz,{c:op.c||"iron",ds:"pin:"+part,ew:.9,zb:op.zb||0})});
   /* the pin is cut at every plate face, so each piece sorts on its own (one long pin through both plates sorts wrong) */
   const cuts=[-hp-r*.6,-hp,-hp+w,hp-w,hp,hp+r*.6];
   for(let i=0;i<5;i++)S.cyl(add(c,mul(u,cuts[i])),add(c,mul(u,cuts[i+1])),r*(i==1||i==3?.999:1),{c:op.pc||"steel",ds:"pin:"+part,ew:.9,zb:op.zb||0},{n:16,caps:i==0||i==4});return S},
  roller(c,axis,r,len,part,op){op=op||{};const u=norm(axis),n=op.n||2,gap=op.gap||r*2.6,sd=perp(u);
   const along=Math.abs(u[2])>.5?[1,0,0]:[0,0,1];
   for(let i=0;i<n;i++){const o=add(c,mul(along,(i-(n-1)/2)*gap));S.cyl(add(o,mul(u,-len/2)),add(o,mul(u,len/2)),r,{c:op.c||"steel",ds:"roller:"+part,ew:.9,zb:op.zb||0},{n:16})}
   if(op.base!==false){const bh=op.bh||r*.9,bw=n*gap+r*2,b=[c[0],c[1]-r-bh/2,c[2]],sz=Math.abs(u[2])>.5?[bw,bh,len*1.1]:[len*1.1,bh,bw];
    S.box(b,sz,{c:"iron",ew:.9,zb:op.zb||0})}return S},
  bearing(c,axis,r,part,op){op=op||{};const u=norm(axis),t=op.t||r*.5;S.cyl(add(c,mul(u,-t/2)),add(c,mul(u,t/2)),r*1.9,{c:op.c||"iron",ds:"bearing:"+part,ew:.9},{n:24});return S},
  label(p,s,op){op=op||{};const q=P(p),fs0=op.fs||11,tw=String(s).replace(/<[^>]*>/g,"").length*fs0*.58,an=op.a||"middle",
    lo=an=="start"?3:an=="end"?tw+3:tw/2+3,hi=an=="start"?W-tw-3:an=="end"?W-3:W-tw/2-3;   /* keep the text inside the picture */
   const x=lo<hi?cl(q[0]+(op.dx||0),lo,hi):q[0]+(op.dx||0),y=q[1]+(op.dy||0);
   if(op.lead&&Math.hypot(op.dx||0,op.dy||0)>10){const L=Math.hypot(op.dx||0,op.dy||0),k=(L-7)/L;labels.push(`<path d="M${f(q[0])} ${f(q[1])}L${f(q[0]+(op.dx||0)*k)} ${f(q[1]+(op.dy||0)*k+(op.dy>0?-6:0))}" style="fill:none;stroke:var(--mu);stroke-width:.8"/>`)}
   labels.push(`<text x="${f(x)}" y="${f(y)}" text-anchor="${op.a||"middle"}"${op.cls?` class="${op.cls}"`:""} style="${op.c?`fill:${css(op.c)};`:""}font-size:${op.fs||11}px;${op.mono?"font-family:'JetBrains Mono',monospace;":""}${op.w?`font-weight:${op.w};`:""}stroke:none">${s}</text>`);return S},
  body(){items.sort((a,b)=>a.z-b.z||a.i-b.i);return `<g stroke="none" stroke-linejoin="round">${items.map(i=>i.s).join("")}</g>${labels.join("")}`},
  svg(extra){return `<svg viewBox="0 0 ${W} ${H}" data-k3="1"${o.nt||K3.nt?' data-nt="1"':""} style="touch-action:pan-y">${S.body()}${extra||""}<path d="M${W-19} ${H-9}a6 6 0 1 1 9 -3m0 -4v4h-4" style="fill:none;stroke:var(--mu);stroke-width:1.2;opacity:.55"/></svg>`}};
 return S}

/* ---------- drag to turn ---------- */
let drag=null,rq=0;
function redraw(p){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;try{if(typeof demoU=="function")demoU(p)}catch(e){}})}
try{if(typeof demoU=="function"){const _du=demoU;demoU=function(p){const q=K3._p;K3._p=p;try{return _du.apply(this,arguments)}finally{K3._p=q}}}}catch(e){}
function boxOf(e){const s=e.target&&e.target.closest&&e.target.closest("svg[data-k3]");return s&&s.closest(".demo[data-p]")}
document.addEventListener("pointerdown",e=>{try{const b=boxOf(e);if(!b)return;const p=b.dataset.p,v=VIEW[p]||(VIEW[p]={y:0,p:0});
 drag={p,x:e.clientX,y:e.clientY,y0:v.y,p0:v.p,id:e.pointerId,m:e.pointerType=="mouse"}}catch(x){}});
document.addEventListener("pointermove",e=>{if(!drag||e.pointerId!=drag.id)return;const v=VIEW[drag.p];
 v.y=cl(drag.y0+(e.clientX-drag.x)*.5,-80,80);if(drag.m)v.p=cl(drag.p0+(e.clientY-drag.y)*.4,-25,50);redraw(drag.p)});
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,e=>{if(drag&&e.pointerId==drag.id)drag=null}));
document.addEventListener("dblclick",e=>{try{const b=boxOf(e);if(!b)return;delete VIEW[b.dataset.p];redraw(b.dataset.p)}catch(x){}});

/* ---------- the flag and the swap ---------- */
function on(){try{if(window.D3APP)return true;if(/[?&]flag=d3\b/.test(location.search))return true;return (localStorage.getItem("tol_f239")||"").split(",").includes("d3")}catch(e){return false}}
const ON=on(),OLD={},NEW={};
/* reg(id, old => newEntry): a whole new entry (keep the old slider keys: lesson figures pass them by name) */
function reg(id,make){try{const old=DEMOS[id];if(!old){if(DEV)console.warn("K3.reg: no demo "+id);return}
  const e=make(old),run=e.run;e.k3=1;
  e.run=function(v){try{return run.apply(e,arguments)}catch(x){if(DEV)console.warn("K3 "+id+": "+x.message);return old.run.apply(old,arguments)}};
  OLD[id]=old;NEW[id]=e;if(DEV)DEMOS[id+"@3d"]=e;if(ON)DEMOS[id]=e}catch(x){if(DEV)console.warn("K3.reg "+id+": "+x.message)}}
/* pic(id, (v, r) => svg): keep everything the old demo does (sliders, readouts, numbers) and replace only its
   picture. r is the old run(v) result, so the old numbers are right there. Return "" to keep the old picture. */
function pic(id,draw){reg(id,old=>Object.assign({},old,{run(v){const r=old.run.apply(old,arguments),s=draw(v,r,old,arguments[1]);if(s)r.svg=s;return r}}))}
/* a brand new demo (no 2D twin): registered always, like any DEMOS entry */
function add3(id,e){try{e.k3=1;DEMOS[id]=e}catch(x){}}

/* set(true|false): swap every converted demo to its 3D (true) or old 2D (false) version at run time (iOS app owner switch, v324) */
function setOn(t){Object.keys(NEW).forEach(id=>{DEMOS[id]=t?NEW[id]:OLD[id]})}
return {scene,tf,mix,rgb,css,reg,pic,add:add3,set:setOn,on:()=>ON,OLD,NEW,VIEW,_p:null,
 v:{add,sub,mul,dot,cross,len,norm,lerp,perp}};
})();
