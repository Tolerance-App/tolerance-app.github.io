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
     S.box(c,[sx,sy,sz],m)           S.cyl(a,b,r,m,{r2,n,caps,hex})    S.sphere(c,r,m,n)
     S.extrude(pts2,depth,m)         profile in local x-y, centred on local z (use m.tf to place it)
     S.revolve([[r,y],…],m,n)        profile spun about local y
     S.tube(path,r,m,n)              round bar along 3D points (r may be i=>radius): bent beams, springs, ropes
     S.surf((u,v)=>p,nu,nv,m)        two-sided sheet over u,v in 0..1 (m.cf colours each patch)
     S.poly(pts,m)                   one flat two-sided face
   Lines and marks: S.line(a,b,c,w,dash,{top}), S.path(pts,c,w,dash,{top}), S.arrow(a,b,c,{tick,exact,flow,fix,v,val,max,len,top:false}) and S.curl(centre,axis,r,{v,val}) (b392: one arrow standard, K3.ARW; w and head are ignored in line style),
     S.dot(p,r,c), S.ground(y,{x:[a,b],z:[a,b],step,fill}), S.shadow(c,rx,rz,y,a)
   Marks behind a solid (rule 13, line style): every S.arrow and every {top} line/path is cut where a nearer face
     covers it. The covered part is left out, or drawn thin and dashed when that would lose the mark (its head is
     covered, or under 40 % shows). Force it with {behind:"hide"|"dash"}; {grp:"name"} dashes a set together;
     K3.hide=false draws every mark whole (the check's self-test, check.py line --layers --nohide).
   Text: S.label(p,"text",{dx,dy,a,c,fs,w,mono,lead:true})  always on top; offsets are screen px. Keep labels off
     the solids (dx/dy + lead) so the demo checker stays clean. A lead stops short of its own text (3 px outside its box).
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
/* loaded twice (v324 and v330 can both inject this file): keep the first K3, so OLD / NEW / VIEW survive */
var K3=(typeof K3=="object"&&K3&&K3.NEW)?K3:(function(){
const R=Math.PI/180,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 len=a=>Math.hypot(a[0],a[1],a[2]),norm=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},
 lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const f=x=>String(Math.round(x*10)/10),f2=f;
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
const css=c=>typeof c=="string"&&(c[0]=="#"||/^(var|rgb|oklch|color-mix)/.test(c)||c=="currentColor"||c=="none")?c:VAR[c]?`var(${VAR[c]})`:(c=rgb(c),`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`);
/* blend two colours (t 0..1): for stress or temperature maps */
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);t=cl(t,0,1);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};

/* local → world placement: rotate (degrees, about x then y then z) then move to o */
function tf(o,rx,ry,rz){o=o||[0,0,0];const a=(rx||0)*R,b=(ry||0)*R,c=(rz||0)*R,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cc=Math.cos(c),sc=Math.sin(c);
 return p=>{let x=p[0],y=p[1]*ca-p[2]*sa,z=p[1]*sa+p[2]*ca;const x2=x*cb+z*sb,z2=-x*sb+z*cb;return [x2*cc-y*sc+o[0],x2*sc+y*cc+o[1],z2+o[2]]}}
/* any unit vector at right angles to u */
const perp=u=>norm(Math.abs(u[1])<.9?cross(u,[0,1,0]):cross(u,[1,0,0]));

/* ---------- orbit state (per mounted demo prefix) ---------- */
const VIEW={};

/* ---------- day-hsr prototype: an exact paint order (K3.exact, line style only; off = today's painter's sort) ----------
   Faces are screen polygons [[x, y, depth]]; depth is scaled by sc so all three are px. For every pair whose screen
   polygons really overlap (area over XA px²; faces of one convex solid never do), the two depth planes are compared over
   the overlap polygon: one nearer everywhere gives an edge of the order; nearer in part (they cross) splits one face by
   the other's plane and the pieces are tested again. A topological sort (nearest-last, ties by centroid depth then
   drawing order) gives the order; a cycle splits a face of it by another's plane, and only if that fails is it broken. */
const XE=.25,XA=.5,XS=2.5,XSM=5;   /* fix round: two faces that cross by no more than XS svg units of depth on one side (or up to XSM when that is under 12 % of the other side) touch: no split, the one mostly in front is painted over it (a plate seated on a roller, a strut corner a hair into a flange) */
const xa2=q=>{let a=0;for(let i=0,n=q.length;i<n;i++){const p=q[i],r=q[(i+1)%n];a+=p[0]*r[1]-r[0]*p[1]}return a};
function xclip(P,Q){const o=xa2(Q)>0?1:-1;let out=P;   /* Sutherland–Hodgman: P clipped by convex Q */
 for(let i=0,n=Q.length;i<n&&out.length;i++){const a=Q[i],b=Q[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1],s=p=>o*(ex*(p[1]-a[1])-ey*(p[0]-a[0])),inp=out;out=[];
  for(let j=0,m=inp.length;j<m;j++){const p=inp[j],r=inp[(j+1)%m],sp=s(p),sr=s(r);if(sp>=0)out.push(p);if((sp>=0)!=(sr>=0)){const t=sp/(sp-sr);out.push([p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t])}}}
 return out}
function xtri(P){const o=xa2(P)>0?1:-1,V=P.map((p,i)=>i),T=[];let g=0;   /* ear clipping (a concave cap) */
 const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 while(V.length>3&&g++<5000){let ok=false;for(let i=0;i<V.length;i++){const a=P[V[(i+V.length-1)%V.length]],b=P[V[i]],c=P[V[(i+1)%V.length]];if(o*cr(a,b,c)<=1e-9)continue;
   let e=true;for(const k of V){const p=P[k];if(p===a||p===b||p===c)continue;if(o*cr(a,b,p)>0&&o*cr(b,c,p)>0&&o*cr(c,a,p)>0){e=false;break}}
   if(e){T.push([a,b,c]);V.splice(i,1);ok=true;break}}if(!ok)break}
 if(V.length>=3)T.push(V.map(k=>P[k]));return T}
function xprep(f,sc){const q=f.q,n=q.length;let nx=0,ny=0,nz=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,cx=0,cy=0,cz=0;
 for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],az=a[2]*sc,bz=b[2]*sc;nx+=(a[1]-b[1])*(az+bz);ny+=(az-bz)*(a[0]+b[0]);nz+=(a[0]-b[0])*(a[1]+b[1]);
  x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1]);cx+=a[0]/n;cy+=a[1]/n;cz+=az/n}
 const p2=q.map(p=>[p[0],p[1]]),nl=Math.hypot(nx,ny,nz);f.ar=Math.abs(xa2(p2))/2;f.z0=Math.min(...q.map(p=>p[2]*sc));f.z1=Math.max(...q.map(p=>p[2]*sc));f.bb=[x0,y0,x1,y1];f.c=[cx,cy,cz];f.k=cz;f.p2=p2;
 if(!nl||Math.abs(nz)/nl<.02||f.ar<.3){f.deg=1;return f}f.deg=0;
 f.A=-nx/nz;f.B=-ny/nz;f.C=cz-f.A*cx-f.B*cy;
 let sg=0,cv=true;for(let i=0;i<n&&cv;i++){const a=p2[i],b=p2[(i+1)%n],c=p2[(i+2)%n],x=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(x)<1e-7)continue;if(!sg)sg=Math.sign(x);else if(Math.sign(x)!=sg)cv=false}
 f.parts=cv?[p2]:xtri(p2);return f}
/* a closed 2D outline is convex (collinear points allowed) */
function xcvx(P){let sg=0;const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],c=P[(i+2)%n],x=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(x)<1e-9)continue;if(!sg)sg=Math.sign(x);else if(Math.sign(x)!=sg)return 0}return 1}
const xz=(f,x,y)=>f.A*x+f.B*y+f.C;
/* relation of f and g: 0 none, 1 f nearer, -1 g nearer, 2 they cross */
function xrel(f,g){let ar=0,dn=1e9,dx=-1e9;
 for(const P of f.parts)for(const Q of g.parts){const R=xclip(P,Q);if(R.length<3)continue;const a=Math.abs(xa2(R))/2;if(a<1e-3)continue;ar+=a;
  for(const p of R){const d=xz(f,p[0],p[1])-xz(g,p[0],p[1]);if(d<dn)dn=d;if(d>dx)dx=d}}
 if(ar<XA)return 0;if(dx>XE&&dn<-XE){const m=Math.min(dx,-dn),M=Math.max(dx,-dn);return m>Math.max(XS,Math.min(XSM,.12*M))?2:dx>-dn?1:-1}if(dx>XE)return 1;if(dn<-XE)return -1;if(f.zb!=g.zb)return f.zb>g.zb?1:-1;if(Math.abs(dx+dn)>.04)return dx+dn>0?1:-1;if(f.zb!=g.zb)return f.zb>g.zb?1:-1;return f.i<g.i?-1:1}   /* one plane (within XE): the lab's depth bias (zb) first, then the side it leans to (a pin flush with a plate), then drawing order */
function xsplit(f,g,sc){const s=f.q.map(p=>p[2]*sc-xz(g,p[0],p[1]));if(Math.max(...s)<=XE||Math.min(...s)>=-XE)return null;
 const A=[],B=[],n=f.q.length;for(let i=0;i<n;i++){const p=f.q[i],r=f.q[(i+1)%n],a=s[i],b=s[(i+1)%n];if(a>=0)A.push(p);if(a<=0)B.push(p);
  if((a>0&&b<0)||(a<0&&b>0)){const t=a/(a-b),m=[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t,p[2]+(r[2]-p[2])*t];A.push(m);B.push(m)}}
 const R=[A,B].filter(q=>q.length>=3).map(q=>xprep({q,i:f.i,sid:f.sid,cvx:0,ref:f.ref,sp:1,zb:f.zb},sc)).filter(x=>!x.deg);
 const C=A.filter(p=>B.includes(p));if(C.length==2)R.cut=C;return R}
/* the stretch of a 3D screen segment [a, b] inside face g's screen polygon (Cyrus-Beck per convex part) */
function xinside(a,b,g){const out=[];for(const P of g.parts){const o=xa2(P)>0?1:-1;let t0=0,t1=1;
  for(let i=0,n=P.length;i<n&&t0<t1;i++){const p=P[i],q=P[(i+1)%n],ex=q[0]-p[0],ey=q[1]-p[1],s=u=>o*(ex*(u[1]-p[1])-ey*(u[0]-p[0])),sa=s(a),sb=s(b);
   if(sa<0&&sb<0){t1=-1;break}if(sa<0)t0=Math.max(t0,sa/(sa-sb));else if(sb<0)t1=Math.min(t1,sa/(sa-sb))}
  if(t1-t0>1e-6){const L=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];out.push([L(t0),L(t1)])}}return out}
function xpairs(L,S){const out=[],O=L.slice().sort((a,b)=>a.bb[0]-b.bb[0]),act=[];   /* S: only pairs with a face in S (new pieces); a sweep over x */
 for(const f of O){let w=0;for(let k=0;k<act.length;k++){const g=act[k];if(g.bb[2]<=f.bb[0]+.25)continue;act[w++]=g;
   if(f.sid===g.sid&&f.cvx)continue;if(S&&!S.has(f)&&!S.has(g))continue;if(f.bb[3]<=g.bb[1]+.25||g.bb[3]<=f.bb[1]+.25)continue;
   const r=xrel(f,g);if(r)out.push([f,g,r])}
  act.length=w;act.push(f)}
 return out}
function xpip(P,x,y){let s=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])s=!s}return s}
/* F: faces {q, i, sid, cvx, ref}; PT: points {x, y, z, i, s} (an item with one depth: a ball's disc, a dot). -> paint order */
function xorder(F,PT,sc,st){const t0=performance.now();let L=[];const pts=PT.map(p=>Object.assign({pt:1,k:p.z*sc},p));
 for(const f of F){xprep(f,sc);if(f.deg)pts.push({pt:1,f,x:f.c[0],y:f.c[1],z:f.c[2]/sc,k:f.c[2],i:f.i});else L.push(f)}
 const cap=L.length*4+300;let pairs=null;st.splits=0;st.forced=0;st.ix=[];st.faces=L.length;
 pairs=xpairs(L);st.np=pairs.length;st.pairms=performance.now()-t0;
 for(let pass=0;pass<12;pass++){const cut=new Map();
  for(const [f,g,r] of pairs){if(r!=2||cut.has(f)||cut.has(g)||L.length+cut.size>cap)continue;let s=xsplit(f,g,sc),w=f;if(!s||s.length<2){s=xsplit(g,f,sc);w=g}if(s&&s.length>=1){cut.set(w,s);st.splits++;if(s.cut)for(const sg of xinside(s.cut[0],s.cut[1],w===f?g:f))st.ix.push({s:sg,ref:w.ref,sid:w.sid})}}
  if(!cut.size)break;L=L.flatMap(f=>cut.get(f)||[f]);const nw=new Set([].concat(...cut.values()));
  pairs=pairs.filter(([f,g])=>!cut.has(f)&&!cut.has(g)).concat(xpairs(L,nw))}   /* only the new pieces are tested again */
 st.splitms=performance.now()-t0-st.pairms; for(let round=0;;round++){const nodes=L.concat(pts),adj=new Map(),ind=new Map();nodes.forEach(n=>{adj.set(n,[]);ind.set(n,0)});
  const edge=(a,b)=>{adj.get(a).push(b);ind.set(b,ind.get(b)+1)};   /* a before b */
  for(const [f,g,r] of pairs){if(r==1)edge(g,f);else if(r==-1)edge(f,g)}
  if(pts.length){const G=new Map(),C=32;L.forEach(f=>{for(let gx=Math.floor(f.bb[0]/C);gx<=Math.floor(f.bb[2]/C);gx++)for(let gy=Math.floor(f.bb[1]/C);gy<=Math.floor(f.bb[3]/C);gy++){const k=gx*100003+gy;(G.get(k)||G.set(k,[]).get(k)).push(f)}});
   for(const p of pts){for(const f of G.get(Math.floor(p.x/C)*100003+Math.floor(p.y/C))||[]){if(p.x<f.bb[0]||p.x>f.bb[2]||p.y<f.bb[1]||p.y>f.bb[3]||!xpip(f.p2,p.x,p.y))continue;
     const d=xz(f,p.x,p.y)-p.z*sc;if(d>XE||(d>=-XE&&f.i>p.i))edge(p,f);else edge(f,p)}}}
  /* Kahn, a binary heap on (centroid depth, drawing order) */
  const H=[],lt=(a,b)=>a.k<b.k-1e-9||(Math.abs(a.k-b.k)<=1e-9&&a.i<b.i),
   hp=n=>{H.push(n);let i=H.length-1;while(i){const j=(i-1)>>1;if(!lt(H[i],H[j]))break;[H[i],H[j]]=[H[j],H[i]];i=j}},
   hq=()=>{const t=H[0],e=H.pop();if(H.length){H[0]=e;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<H.length&&lt(H[l],H[m]))m=l;if(r<H.length&&lt(H[r],H[m]))m=r;if(m==i)break;[H[i],H[m]]=[H[m],H[i]];i=m}}return t};
  nodes.forEach(n=>{if(!ind.get(n))hp(n)});const out=[],done=new Set();
  while(out.length<nodes.length){if(!H.length){/* a cycle: split a face of it once (up to 6 rounds), else break it at its farthest node */
    const R=nodes.filter(n=>!done.has(n)&&!n.pt);let fix=null;
    if(round<6&&L.length<cap)for(const f of R){for(const g of adj.get(f)){if(done.has(g)||g.pt)continue;let s=xsplit(f,g,sc),w=f;if(!s||s.length<2){s=xsplit(g,f,sc);w=g}if(s&&s.length>=2){fix=[w,s];break}}if(fix)break}
    if(fix){st.splits++;const [w,s]=fix;L=L.flatMap(f=>f===w?s:[f]);pairs=xpairs(L);break}
    let b=null;for(const n of nodes)if(!done.has(n)&&(!b||lt(n,b)))b=n;st.forced++;ind.set(b,0);hp(b)}
   const n=hq();if(done.has(n))continue;done.add(n);out.push(n);for(const m of adj.get(n)){ind.set(m,ind.get(m)-1);if(!ind.get(m)&&!done.has(m))hp(m)}}
  if(out.length==nodes.length){st.pieces=L.length;st.pairs=pairs;st.L=L;st.ms=performance.now()-t0;if(K3._xkeep)K3._xlast={L,pairs,out,xrel};return out}}}


function scene(o){o=o||{};CS=null;
 const LN=!!o.line,W=o.W||300,H=o.H||200,cx=o.cx==null?W/2:o.cx,cy=o.cy==null?H/2:o.cy,sc=o.s||40,at=o.at||[0,0,0],D=LN||o.d===0?0:(o.d||14);
 const vw=(!o.lock&&K3._p&&VIEW[K3._p])||{y:0,p:0},SN=K3._sn=(K3._sn||0)+1;   /* {lock:true}: a flat, face-on picture that never turns (no orbit mark, no drag) */
 /* turned (day-spin, 2026-12-25): never past YL deg either side of face-on (o.yl; a home view outside it is kept), so a picture is
    never seen edge-on or from behind (x would point left), and never tipped further than PL deg from above (o.pl, default 45,
    or the home pitch if that is more): a tall part then stays in its frame and off a plot under it. The home view is untouched. */
 const TL=(K3.TURN&&K3.TURN[K3._cur])||[],Y0=o.yaw==null?-28:o.yaw,P0=o.pitch==null?20:o.pitch,YL=o.yl||TL[0]||65,PL=Math.max(P0,o.pl||TL[1]||45),TRN=!!(vw.y||vw.p);
 const NL=K3.NOLIM&&TRN;   /* day-hsr prototype, measuring only (tools/hsrmeasure.py): turn past the limits */
 if(K3._lim)K3._lim({Y0,P0,YL,PL});
 const yaw=(NL?Y0+vw.y:TRN?cl(Y0+vw.y,Math.min(Y0,-YL),Math.max(Y0,YL)):Y0)*R,pit=(NL?cl(P0+vw.p,-85,85):TRN?cl(P0+vw.p,Math.min(P0,-10),PL):cl(P0,-10,88))*R;
 const cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 const rot=p=>{const x1=p[0]*cyw+p[2]*syw,z1=-p[0]*syw+p[2]*cyw;return [x1,p[1]*cp-z1*sp,p[1]*sp+z1*cp]};
 const view=p=>rot(sub(p,at));
 const pr=v=>{const k=D?D/Math.max(.2,D-v[2]):1;return [cx+sc*k*v[0],cy-sc*k*v[1],v[2]]};
 const P=p=>pr(view(p));
 const Lt=norm(o.light||[-.45,.8,.6]);
 const items=[],labels=[];let seq=0;
 const XM=LN?K3.xmode():0,EX=!!(XM&&!K3.XOPT[K3._cur]),XF=[],XP=[],XED=new Map(),LIN=[];let SID=0,CVX=0;   /* K3 exact order (b405): faces, one-depth items, real edges */
 const push=(z,s)=>items.push({z,s,i:seq++});
 /* rule 13 (docs/LINE_STYLE.md): marks drawn on top (arrows, lines/arcs with {top}) are cut where a nearer face of a
    solid covers them, in line style only. FC = the drawn faces as screen polygons with a depth plane; MK = the marks,
    drawn at body() time once every face is known. */
 const FC=[],MK=[],CY=[],GR=new Map(),GC=24,WP=[],WLD=[];let XT="";   /* WP: world points of the drawn solids and marks, only while turned (fit) */   /* CY: every S.cyl drawn so far (world ends and radii), for a curl's clearance */
 function occ(q){const N=q.length;if(N<3)return;let nx=0,ny=0,nz=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,z0=1e9,z1=-1e9;
  for(let i=0;i<N;i++){const a=q[i],b=q[(i+1)%N];nx+=(a[1]-b[1])*(a[2]+b[2]);ny+=(a[2]-b[2])*(a[0]+b[0]);nz+=(a[0]-b[0])*(a[1]+b[1]);
   x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2])}
  const nl=Math.hypot(nx,ny,nz);if(!nl||Math.abs(nz)/nl<.02)return;   /* edge-on: covers nothing */
  const c=q.reduce((s,p)=>[s[0]+p[0]/N,s[1]+p[1]/N,s[2]+p[2]/N],[0,0,0]);FC.push({q,x0,y0,x1,y1,z0,z1,c,a:nx/nz,b:ny/nz,sid:SID})}
 /* the grid is built only when the picture has marks (a redraw with none pays nothing more) */
 const gk=(gx,gy)=>(gx+2048)*4096+gy+2048;
 let GB=0;function grid(){if(GB)return;GB=1;for(const o of FC)for(let gx=Math.floor(o.x0/GC);gx<=Math.floor(o.x1/GC);gx++)for(let gy=Math.floor(o.y0/GC);gy<=Math.floor(o.y1/GC);gy++){const k=gk(gx,gy);(GR.get(k)||GR.set(k,[]).get(k)).push(o)}}
 const pip=(q,x,y)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])s=!s}return s};
 const EPS=1.5/sc;   /* a face covers a mark when nearer by more than 1.5 svg units (the gate tests 2) */
 function hid(x,y,z){const L=GR.get(gk(Math.floor(x/GC),Math.floor(y/GC)));if(!L)return false;
  for(const o of L){if(x<o.x0||x>o.x1||y<o.y0||y>o.y1)continue;const zf=cl(o.c[2]-o.a*(x-o.c[0])-o.b*(y-o.c[1]),o.z0,o.z1);if(zf>z+EPS&&pip(o.q,x,y))return true}return false}
 /* a screen polyline [[x,y,depth],…] -> runs [{h, pts}] of visible / covered stretches (sampled every 1 px; a visible stretch
    under 3 px between covered ones is covered too, so a mark doesn't flicker) */
 /* the faces that may cover some of segment a-b: screen boxes overlap, and the face's clamped depth can be nearer than the
    segment by more than EPS somewhere: the plane's gap is linear along a straight segment (so it peaks at an end) and the
    clamped depth is at most the larger of the plane and z0. A superset of what hid() finds, so runs() comes out the same */
 function cands(a,b,T){T=T==null?EPS:T;const x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),y0=Math.min(a[1],b[1]),y1=Math.max(a[1],b[1]),out=[],seen=new Set();
  for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const L=GR.get(gk(gx,gy));if(!L)continue;
   for(const o of L){if(seen.has(o))continue;seen.add(o);if(x1<o.x0||x0>o.x1||y1<o.y0||y0>o.y1||o.z1<=Math.min(a[2],b[2])+T)continue;
    const g=p=>o.c[2]-o.a*(p[0]-o.c[0])-o.b*(p[1]-o.c[1])-p[2];if(g(a)>T||g(b)>T||o.z0>Math.min(a[2],b[2])+T)out.push(o)}}return out}
 function hidIn(L,x,y,z){for(const o of L){if(x<o.x0||x>o.x1||y<o.y0||y>o.y1)continue;const zf=cl(o.c[2]-o.a*(x-o.c[0])-o.b*(y-o.c[1]),o.z0,o.z1);if(zf>z+EPS&&pip(o.q,x,y))return true}return false}
/* exact order only: runs() for a straight edge, worked out instead of sampled. Covered where it is inside a candidate face's
   outline and that face's plane is nearer by more than EPS; a visible piece under 3 px between covered ones is covered, and a
   visible piece gives up 1.5 px at an end next to a covered one (as runs). -> the visible pieces [[a, b], ...] */
 /* fix round: an edge (own = the faces it bounds) and a face within XS of it in depth, or nearer by less than EPS: the paint
    order decides (the face painted over the edge's own face hides it; a face the edge's face is painted over does not), so an
    edge on a face that is flush with another part's face goes under it as the face does, and two parts that touch keep both
    outlines. Nearer than XS, or another face (no overlap, a deep crossing): by depth, as before. */
 let XPR=null;const XRC=new Map();function xr(own,o){const g=o.ref&&o.ref.xf;if(!g||g.deg||!g.parts||own.includes(o.ref))return 0;let m=XRC.get(g);if(!m)XRC.set(g,m=new Map());
  let r=0;for(const F of own){let v=m.get(F);if(v===undefined){const f=F.xf;v=!f||f.deg||!f.parts?0:XPR&&XPR.L.has(f)&&XPR.L.has(g)?((XPR.m.get(f)||new Map()).get(g)||0):xrel(f,g);m.set(F,v)}if(v==1){r=1;break}if(v==-1)r=-1}return r}
 function xvis(a,b,own){const TL=-(XSM/sc+EPS),C=cands(a,b,own?TL:EPS);if(!C.length)return [[a,b]];const dx=b[0]-a[0],dy=b[1]-a[1],Lp=Math.hypot(dx,dy);if(Lp<1e-9)return [];
  const I=[];
  const zm=Math.min(a[2],b[2]),ox=own&&own[0].xf,osid=ox&&ox.cvx?ox.sid:null;for(const o of C){if(own){const of=o.ref&&o.ref.xf;if(of&&osid!=null&&of.sid===osid||own.includes(o.ref))continue}   /* the edge's own faces, and the other faces of its own convex solid, never hide it */
   const ga=own?o.c[2]-o.a*(a[0]-o.c[0])-o.b*(a[1]-o.c[1])-a[2]:0,gb=own?o.c[2]-o.a*(b[0]-o.c[0])-o.b*(b[1]-o.c[1])-b[2]:0,far=own&&(ga>gb?ga:gb)<=TL&&o.z0<=zm+TL;
   if(far)continue;
   /* speed (review 2): the paint order (xr, a polygon clip) is asked only when the face is within the touch band of the edge:
      past it on the far side the face cannot hide the edge, past it on the near side it hides it whatever the order */
   const rl=!own?0:(ga<gb?ga:gb)>-TL?-2:xr(own,o);   /* -2: nearer than the band, covers as any face (no order question, no shared-edge stretch) */
   const Th=rl==-1?TL:rl>0?1e9:EPS,g0=o.c[2]-o.a*(a[0]-o.c[0])-o.b*(a[1]-o.c[1])-a[2]-Th,g1=o.c[2]-o.a*(b[0]-o.c[0])-o.b*(b[1]-o.c[1])-b[2]-Th;   /* plane nearer by Th where g > 0 */
   if(rl==-1&&o.ref&&o.ref.xe){for(const [qa,qb] of o.ref.xe){const ex=qb[0]-qa[0],ey=qb[1]-qa[1],el=Math.hypot(ex,ey);if(el<1e-9||Math.abs(dx*ey-dy*ex)>.02*Lp*el)continue;   /* the edge runs along a drawn edge of a face painted over its own (a bar resting on a post): that stretch is the face's edge, not this one. Only a drawn edge: a smooth face's outline (a thin wall's rim) draws nothing there (review 2, nozzle) */
     const dl=p=>Math.abs((p[0]-qa[0])*ey-(p[1]-qa[1])*ex)/el;if(dl(a)>.4||dl(b)>.4)continue;const tp=p=>((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(Lp*Lp);let u0=tp(qa),u1=tp(qb);if(u0>u1){const s=u0;u0=u1;u1=s}u0=Math.max(0,u0);u1=Math.min(1,u1);if(u1-u0>1e-6)I.push([u0,u1])}}
   let t0=0,t1=1;if(g0<=0&&g1<=0){if(o.z0<=Math.min(a[2],b[2])+Th)continue}else if(g0<=0)t0=g0/(g0-g1);else if(g1<=0)t1=g0/(g0-g1);
   if(g0<=0&&g1<=0)continue;
   const T=[t0,t1],q=o.q;for(let i=0,j=q.length-1;i<q.length;j=i++){const ex=q[i][0]-q[j][0],ey=q[i][1]-q[j][1],den=dx*ey-dy*ex;if(Math.abs(den)<1e-12)continue;
    const t=((q[j][0]-a[0])*ey-(q[j][1]-a[1])*ex)/den,u=((q[j][0]-a[0])*dy-(q[j][1]-a[1])*dx)/den;if(u>=0&&u<=1&&t>t0&&t<t1)T.push(t)}
   T.sort((x,y)=>x-y);for(let k=0;k<T.length-1;k++){const m=(T[k]+T[k+1])/2;if(T[k+1]-T[k]>1e-9&&pip(q,a[0]+dx*m,a[1]+dy*m))I.push([T[k],T[k+1]])}}
  if(!I.length)return [[a,b]];I.sort((x,y)=>x[0]-y[0]);
  const U=[];for(const v of I){const l=U[U.length-1];if(l&&v[0]<=l[1]+3/Lp)l[1]=Math.max(l[1],v[1]);else U.push(v.slice())}   /* a gap under 3 px is covered too */
  if(U[0][0]*Lp<3)U[0][0]=0;if((1-U[U.length-1][1])*Lp<3)U[U.length-1][1]=1;   /* and so is a short end */
  const out=[],cut=1.5/Lp,P=t=>lerp(a,b,t);let s=0;
  for(const v of U){const e=v[0]-(v[0]>0?cut:0),s2=s+(s>0?cut:0);if(e-s2>1e-9)out.push([P(s2),P(e)]);s=v[1]}
  if(s<1){const s2=s+cut;if(1-s2>1e-9)out.push([P(s2),b])}return out}
 function runs(q){const D=[],H=[],CS=[];let any=false;
  for(let i=0;i<q.length-1;i++){const C=cands(q[i],q[i+1]);CS.push(C);if(C.length||!isFinite(q[i][0]+q[i][1]+q[i+1][0]+q[i+1][1]))any=true}   /* a NaN point takes the long way (and throws there, as before) */
  if(!any){   /* nothing can cover any of it: one visible run, built as the long way would (same points, same length sum) */
   const P=[];for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));for(let k=0;k<n;k++)P.push(lerp(a,b,k/n))}
   P.push(q[q.length-1]);let L=0;for(let i=0;i<P.length-1;i++)L+=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);
   const pts=[P[0]];let j=0;for(let i=0;i<q.length-1;i++){if(i)pts.push(P[j]);j+=Math.max(1,Math.ceil(Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1])))}pts.push(q[q.length-1]);
   return [{h:false,pts,L}]}
  for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));
   const C=CS[i];if(!C.length&&n===n){for(let k=0;k<n;k++){D.push({p:lerp(a,b,k/n),o:k==0});H.push(false)}continue}   /* no face can cover this segment: all of it shows (exact: the depth gap is linear along it) */
   const h=k=>{const m=lerp(a,b,(k+.5)/n);return hidIn(C,m[0],m[1],m[2])},seg=new Array(n);
   /* test every 4th 1-px sample, and each sample between two that differ (the same as testing all of them, except
      for a face under 4 px across that sits between two equal samples) */
   for(let k=0;k<n;k+=4)seg[k]=h(k);if(seg[n-1]===undefined)seg[n-1]=h(n-1);
   for(let k=0;k<n-1;k+=4){const e=Math.min(k+4,n-1);if(seg[k]===seg[e])for(let j=k+1;j<e;j++)seg[j]=seg[k];else for(let j=k+1;j<e;j++)seg[j]=h(j)}
   for(let k=0;k<n;k++){D.push({p:lerp(a,b,k/n),o:k==0});H.push(seg[k])}}
  D.push({p:q[q.length-1],o:true});
  const SL=new Float64Array(D.length);for(let i=0;i<D.length-1;i++)SL[i]=Math.hypot(D[i+1].p[0]-D[i].p[0],D[i+1].p[1]-D[i].p[1]);const sl=i=>SL[i];   /* each 1 px piece's length once */
  for(let pass=0;pass<2;pass++){let i=0;while(i<H.length){let j=i,L=0;while(j<H.length&&H[j]==H[i]){L+=sl(j);j++}
   if(L<3&&!H[i]&&(i>0||j<H.length))for(let k=i;k<j;k++)H[k]=true;i=j}}   /* only a short visible stretch is merged (hidden): never show a covered bit */
  const R=[];let cur=null;
  for(let i=0;i<H.length;i++){if(!cur||cur.h!=H[i]){if(cur)cur.pts.push(D[i].p);cur={h:H[i],pts:[D[i].p],L:0};R.push(cur)}else if(D[i].o)cur.pts.push(D[i].p);cur.L+=sl(i)}
  if(cur)cur.pts.push(D[D.length-1].p);
  /* err on the side of hiding: a visible stretch next to a covered one gives up 1.5 px at that end */
  const cut=(pts,fromEnd)=>{let k=1.5;const P=fromEnd?pts.slice().reverse():pts.slice();while(P.length>1){const a=P[0],b=P[1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>k){P[0]=lerp(a,b,k/l);break}k-=l;P.shift()}return fromEnd?P.reverse():P};
  R.forEach((r,i)=>{if(r.h)return;if(i>0&&R[i-1].h)r.pts=cut(r.pts,false);if(i<R.length-1&&R[i+1].h)r.pts=cut(r.pts,true)});
  return R}
 const pd=pts=>NEWK?K3.pdS(pts):pts.map((p,i)=>(i?"L":"M")+f(p[0])+" "+f(p[1])).join("");
 const HDASH="3 2.5",ADASH="3.5 3",HOP={top:true,behind:"hide",nofit:1};
 /* b392 arrow standard numbers (svg units; a picture narrower than ASMALL units scales stroke and head together) */
 const ASC=W<K3.ARW.ASMALL?Math.max(.6,W/K3.ARW.ASMALL):1,ATAIL=K3.ARW.TAIL;
 const acls=op=>op.flow!=null?{cls:"f",w:op.flow*ASC,h:(op.head||6+op.flow*.7)*ASC,hw:(op.head||6+op.flow*.7)*ASC*8/11}:op.tick?{cls:op.exact?"x":"t",w:K3.ARW.TW*ASC,h:K3.ARW.TH*ASC,hw:K3.ARW.THW*ASC}:{cls:op.exact?"x":"s",w:K3.ARW.W*ASC,h:K3.ARW.H*ASC,hw:K3.ARW.HW*ASC};
 /* b392, the one arrow standard (docs/LINE_STYLE.md "Arrows: one standard"). An arrow's shape is settled here, once every face is
    known. Straight: stroke AW, head AH long x AHW wide (ticks: the small class for load and stress fields), never shorter than
    ATAIL x head of shaft plus the head: a shorter arrow is drawn at that length (its number carries the value), kept at the end
    that touches a part (tip on a part: the tail moves out; otherwise the tail stays), and pulled back inside the frame.
    {flow:w}: a flow band whose WIDTH is the quantity (heat flow, a picked arrow in a quiz): stroke w, head from w; the tail rule still holds.
    {exact:1}: both ends are geometry (a vector triangle, a displacement), so the stroke and head scale down together instead.
    Curl: the screen polyline ends at the tip; the head lies along the last chord. */
 /* is this end on a part: a face under the point that is at its depth or nearer (a part far behind the point does not count) */
 const onS=(x,y,z)=>{const L=GR.get(gk(Math.floor(x/GC),Math.floor(y/GC)));if(!L)return false;for(const o of L){if(x<o.x0||x>o.x1||y<o.y0||y>o.y1)continue;const zf=cl(o.c[2]-o.a*(x-o.c[0])-o.b*(y-o.c[1]),o.z0,o.z1);if(zf>z-6/sc&&pip(o.q,x,y))return true}return false};
 /* b392 curl clearance (LINE_STYLE "Curl clearance"): where a curl's ring goes so that it never runs along an edge of the part it
    turns round. n = unit axis, c = the station the lab asked for, r = the radius it asked for. The part is every S.cyl drawn so far
    on the same axis, plus op.rims = [[t, R], …] (rims the kit cannot know: t = distance along the axis from c, R = radius) and
    op.part (the part's radius when it is not an S.cyl). Rules: radius = part radius x CRAD, at least part + CCLR px (and not under
    the lab's r); the ring stays CCLR px on screen from every rim (end face, shoulder): the lab's station if that is clear, else
    mid-length of its plain section, else the clear spot nearest mid-length, else beyond the end face; a wider ring is the last
    resort. Returns {c, r, R (part radius at the ring; 0 = none)}. */
 function cplace(c,n,r,op){const A=K3.ARW,rims=[],spans=[];
  CY.forEach(y=>{const ua=sub(y.b,y.a),L=Math.hypot(ua[0],ua[1],ua[2]);if(!(L>1e-9)||Math.abs(dot(ua,n))/L<.995)return;
   const d=sub(y.a,c),ta=dot(d,n),o=sub(d,mul(n,ta));if(Math.hypot(o[0],o[1],o[2])>Math.max(y.r,y.r2)*.2+1e-6)return;
   const tb=dot(sub(y.b,c),n);rims.push([ta,y.r],[tb,y.r2]);spans.push(ta<tb?[ta,tb,y.r,y.r2]:[tb,ta,y.r2,y.r])});
  (op.rims||[]).forEach(q=>rims.push(q));
  if(op.part==null&&!(op.rims||[]).length&&!spans.some(s=>s[0]<=1e-9&&s[1]>=-1e-9))return {c,r,R:0};   /* the station is on no part the kit knows: left as asked */
  const Rat=t=>{let x=0;spans.forEach(s=>{if(t>=s[0]-1e-9&&t<=s[1]+1e-9)x=Math.max(x,s[2]+(s[3]-s[2])*(s[1]>s[0]?(t-s[0])/(s[1]-s[0]):0))});
   if(!x&&op.part!=null)x=op.part;if(!x){let bd=1e9;rims.forEach(q=>{const d=Math.abs(q[0]-t);if(d<bd-1e-9||Math.abs(d-bd)<1e-9&&q[1]>x){bd=d;x=q[1]}})}return x};
  const e1=perp(n),e2=cross(n,e1),N=64,cs=[],sn=[];for(let j=0;j<N;j++){cs.push(Math.cos(j/N*2*Math.PI));sn.push(Math.sin(j/N*2*Math.PI))}
  /* a circle about the axis on screen; each point carries its direction along the curve (q[3], q[4]) */
  const circ=(t,rr)=>{const o=add(c,mul(n,t)),q=[];for(let j=0;j<N;j++)q.push(P(add(o,add(mul(e1,rr*cs[j]),mul(e2,rr*sn[j])))));
   return q.map((a,j)=>{const b=q[(j+1)%N],d=q[(j+N-1)%N],l=Math.hypot(b[0]-d[0],b[1]-d[1])||1;return [a[0],a[1],a[2],(b[0]-d[0])/l,(b[1]-d[1])/l]})};
  const p0=P(c),p1=P(add(c,n)),ax=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),axd=[(p1[0]-p0[0])/(ax||1),(p1[1]-p0[1])/(ax||1)];   /* screen px per unit along the axis, and its direction */
  /* only what is drawn solid counts. A rim: the end of a cylinder nearer the eye shows whole, the farther end only its half away
     from the body. The ring: its near half, and the part of the far half outside the part's outline. */
  const RM=[];
  spans.forEach(s=>{const zl=P(add(c,mul(n,s[0])))[2],zh=P(add(c,mul(n,s[1])))[2];[[s[0],s[2],zl>=zh,-1],[s[1],s[3],zh>zl,1]].forEach(e=>{if(!(e[1]>0))return;
    const te=e[0]+e[3]*1e-6;if(e[2]&&spans.some(o=>o!=s&&te>o[0]&&te<o[1]&&Math.max(o[2],o[3])>=e[1]-1e-9))return;   /* a near end with another part of the same or a larger radius carrying on in front of it: hidden */
    let q=circ(e[0],e[1]);
    if(!e[2]&&ax>.5){const o=P(add(c,mul(n,e[0])));q=q.filter(a=>((a[0]-o[0])*axd[0]+(a[1]-o[1])*axd[1])*e[3]>=-.5)}RM.push(q)})});
  (op.rims||[]).forEach(q=>{if(q[1]>0)RM.push(circ(q[0],q[1]))});
  const clr=(t,rr)=>{const o=P(add(c,mul(n,t))),Rpx=Rat(t)*sc+1,g=circ(t,rr).filter(a=>a[2]>=o[2]-1e-6||Math.abs((a[0]-o[0])*axd[1]-(a[1]-o[1])*axd[0])>Rpx);let m=1e9;for(const k of RM)for(const a of g)for(const b of k){const d=(a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1]);if(d<m&&Math.abs(a[3]*b[3]+a[4]*b[4])>=.8)m=d}return Math.sqrt(m)};   /* running alongside counts; a crossing does not */
  const rad=(t,ex)=>{const x=Rat(t);return Math.max(r,Math.min(x*A.CRAD,x+A.CRMAX/sc),x+A.CCLR/sc)+(ex+(op.grow||0))/sc};
  const ts=rims.map(q=>q[0]).sort((a,b)=>a-b);let lo=null,hi=null;ts.forEach(t=>{if(t<=1e-9)lo=t;if(t>=-1e-9&&hi==null)hi=t});
  if(lo!=null&&hi!=null&&hi-lo<1e-9){lo=null;ts.forEach(t=>{if(t<hi-1e-9)lo=t});if(lo==null){hi=null}else{}}   /* the station is on a rim itself */
  const OK=A.CCLR;let best=null,top=null;   /* centre to centre: the 6 px gap, the two half strokes and a margin */
  const tryT=(t,ex)=>{const rr=rad(t,ex),g=clr(t,rr);best={g,t,rr};if(!top||g>top.g+.5)top=best;return g>=OK};
  const done=()=>({c:add(c,mul(n,best.t)),r:best.rr,R:Rat(best.t),t:best.t,lo,hi,rad,Rat});
  const side=ax>.87*sc;   /* seen from the side (the ring is a narrow ellipse): only then can a ring sit beyond the end face without lying over it */
  const tmin=ts.length?ts[0]:0,tmax=ts.length?ts[ts.length-1]:0,out=op.out||(Math.abs(tmax)<=Math.abs(tmin)?1:-1);   /* beyond the end face nearer the station */
  const beyond=()=>{for(let k=0;k<=12;k++){const d=(A.CCLR+k*4)/ax;if(tryT(out>0?tmax+d:tmin-d,0))return true}return false};
  if(op.where=="beyond"&&ax>.5&&beyond())return done();   /* op.where "beyond": always past the end face (a lab whose plain length comes and goes with a slider) */
  if(op.keep){tryT(0,0);return done()}   /* op.keep: the lab's station stays (two parts side by side must match); only the radius rule applies */
  if(op.at==null&&tryT(0,0))return done();
  if(ax>.5&&lo!=null&&hi!=null){const f=op.at==null?.5:op.at,mid=lo+(hi-lo)*f,hw=(hi-lo)*Math.max(f,1-f);if(tryT(mid,0))return done();   /* op.at: where along the plain section to look first (0..1; mid-length unless given) */
   for(let k=1;k<=10;k++){for(const t of [mid+hw*k/10.5,mid-hw*k/10.5]){if(t>lo&&t<hi&&tryT(t,0))return done()}}}
  /* no room along the part (a short part, or one seen nearly end-on): a ring in the plane of the nearest rim, concentric with it,
     wide enough that the gap holds all the way round; then a wider ring at the lab's own station */
  const near=[hi,lo].filter(t=>t!=null).sort((a,b)=>Math.abs(a)-Math.abs(b));
  for(const ex of [0,4,8,12,16,20])for(const t of near.concat([0])){if(tryT(t,ex))return done()}
  const on=top;if(side&&beyond())return done();
  best=on;return done()}   /* nowhere is clear: the clearest spot found (tools/arrowstd.py will say HUG or TANGENT) */
 function afin(m){const A=m.arw,op=m.op;let w=A.w,h=A.h,hw=A.hw,p,q;
  if(A.pts){const T=A.pts,n=T.length-1;q=T[n];let k=n-1;while(k>0&&Math.hypot(T[k][0]-q[0],T[k][1]-q[1])<h)k--;
   const a=T[k],b=T[k+1],da=Math.hypot(a[0]-q[0],a[1]-q[1]),db=Math.hypot(b[0]-q[0],b[1]-q[1]),t=da>h&&da!=db?cl((da-h)/(da-db),0,1):0;p=lerp(a,b,t);
   m.q=T.slice(0,k+1).concat([p])}
  else{p=A.p;q=A.q;let dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);const ux=dx/L,uy=dy/L,dz=(q[2]-p[2])/L,at=(o,t)=>[o[0]+ux*t,o[1]+uy*t,o[2]+dz*t],Lm=(ATAIL+1)*h+1.5;
   if(op.exact){if(L<Lm){const s=Math.max(.2,L/Lm);w*=s;h*=s;hw*=s}}
   else{const M=2,inx=o=>o[0]>=M&&o[0]<=W-M&&o[1]>=M&&o[1]<=H-M;
    /* how far along +-u from o the frame edge is */
    const room=(o,sg)=>{let t=1e9;if(ux*sg>1e-6)t=Math.min(t,(W-M-o[0])/(ux*sg));if(ux*sg<-1e-6)t=Math.min(t,(M-o[0])/(ux*sg));if(uy*sg>1e-6)t=Math.min(t,(H-M-o[1])/(uy*sg));if(uy*sg<-1e-6)t=Math.min(t,(M-o[1])/(uy*sg));return t};
    if(inx(p)&&!inx(q)){const t=room(p,1);q=at(p,Math.max(0,t));L=Math.max(0,t)}else if(inx(q)&&!inx(p)){const t=room(q,-1);p=at(q,-Math.max(0,t));L=Math.max(0,t)}
    let fix=op.fix;if(!fix){const tipOn=onS(q[0]+ux*2.5,q[1]+uy*2.5,q[2]+dz*2.5),tailOn=onS(p[0]-ux*2.5,p[1]-uy*2.5,p[2]-dz*2.5);fix=tipOn&&!tailOn?"tip":"tail"}
    const grow=need=>{if(fix=="tip"){const g=Math.min(need,Math.max(0,room(p,-1)));p=at(p,-g);if(g<need)q=at(q,Math.min(need-g,Math.max(0,room(q,1))))}
     else{const g=Math.min(need,Math.max(0,room(q,1)));q=at(q,g);if(g<need)p=at(p,-Math.min(need-g,Math.max(0,room(p,-1))))}};
    const p0=p,q0=q;
    /* {v,val}: the length carries the quantity across the lab's own slider range (as S.curl's sweep): the minimum length at the smallest value, op.max (default 2.4 minimums) at the largest */
    if(op.len||op.val&&op.v){let x=0,want=Math.max(Lm,+op.len||0);   /* {len}: the drawn length in px, when the lab works it out itself */
     if(!op.len){try{x=Math.abs(op.val(op.v))}catch(e){}const rg=K3.vrange(op.val,op.v);want=Lm+K3.sweepF(x,rg[0],rg[1])*Math.max(0,(op.max||2.4*Lm)-Lm)}
     if(want<L){if(fix=="tip")p=at(q,-want);else q=at(p,want)}else grow(want-L);L=Math.hypot(q[0]-p[0],q[1]-p[1])}
    if(L<Lm)grow(Lm-L);
    /* the tail rule counts what shows: a stretch a nearer part covers (an arrow that starts on its own body) is made up at the free end */
    if(op.behind!="hide")for(let k=0;k<3;k++){const b=at(q,-h),rr=runs([p,b]),vis=rr.filter(r=>!r.h).reduce((s,r)=>s+r.L,0),lack=ATAIL*h+(rr.some(r=>r.h)?2.2:.5)-vis;   /* a cut gives up 1.5 px of the stretch that shows */if(lack<=.3)break;const l0=Math.hypot(q[0]-p[0],q[1]-p[1]);grow(lack+1);if(Math.hypot(q[0]-p[0],q[1]-p[1])-l0<.3)break}
    /* a label that sat at an end rides with that end */
    [[p0,p,q0],[q0,q,p0]].forEach(([a,b,o])=>{const mx=b[0]-a[0],my=b[1]-a[1];if(Math.hypot(mx,my)<1)return;
     labels.forEach(l=>{if(l.op.lead)return;const tw=String(l.s).replace(/<[^>]*>/g,"").length*(l.op.fs||11)*.58,an=l.op.a||"middle",x0=l.q[0]+(l.op.dx||0),x1=x0+(an=="start"?tw:an=="end"?-tw:0),x=cl(a[0],Math.min(x0,x1)-(an=="middle"?tw/2:0),Math.max(x0,x1)+(an=="middle"?tw/2:0)),y=l.q[1]+(l.op.dy||0)-4,d=Math.hypot(x-a[0],y-a[1]);if(d<26&&d<Math.hypot(x-o[0],y-o[1])&&!l.rid){l.rid=1;l.mv=[mx,my]}})})}

   dx=q[0]-p[0];dy=q[1]-p[1];L=Math.hypot(dx,dy)||1;const b=[q[0]-dx/L*h,q[1]-dy/L*h,q[2]+(p[2]-q[2])*h/L];m.q=[p,b];p=b}
  const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,g=hw/2;
  m.w=w;m.head={d:`M${f(q[0])} ${f(q[1])}L${f(p[0]-uy*g)} ${f(p[1]+ux*g)}L${f(p[0]+uy*g)} ${f(p[1]-ux*g)}Z`,c:[q[0]-ux*h*2/3,q[1]-uy*h*2/3,q[2]+(p[2]-q[2])*2/3],b:p,t:q};
  if(K3._rec13)K3._rec13(m.id,A.pts?m.q.concat([q]):[m.q[0],q],true)}   /* b401: a curl's whole arc (its chord gave check.py line wrong depths) */
 function wword(){if(!WLD.length||typeof window!="undefined"&&window.K3NW)return;   /* K3NW: words off (dev checks) */const KD={};for(const w of WLD){if(w.nw||!w.k||w.k=="-"||WNOW[(K3._cur||K3._pid||"")+"|"+w.k])continue;(KD[w.k]=KD[w.k]||[]).push(w)}const NM=labels.filter(l=>!l.op.c||l.op.c=="mu").map(l=>String(l.s).replace(/<[^>]*>/g,"").trim().toLowerCase());
   for(const m of (XT||"").matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g))if(!/fill|--(blue|orange|ok|bad)/.test(m[1])||/--mu\b/.test(m[1]))NM.push(m[2].replace(/<[^>]*>/g,"").trim().toLowerCase());   /* the lab's own muted captions count too */
   if(NM.some(s=>/(^|[^\w])(wall|fixed)\b/.test(s)))delete KD.fixed;if(NM.some(s=>/(^|[^\w])(floor|ground|bank|table)\b/.test(s)))delete KD.ground;   /* the lab names it already: no second word */
   if(!Object.keys(KD).length)return;
   /* review 5: the spot chosen once per lab, picture and view (yaw to 10 deg) from a sweep of the sliders (tools/k3words.py
      --write fills WSPOT): one place clear at every setting, which moves only rigidly with its own part */
   const SW=K3._wsw,vb=Math.abs(vw.p)<3?Math.round(vw.y/10)*10:null,wid0=(K3._cur||K3._pid||"")+"|",wid=k=>wid0+W+"x"+H+"|"+KD[k].length+"|"+k,   /* a picture is told by its size and its count of world parts of the kind (several pictures per lab share an entry when they match: the sweep then keeps the place clear in all of them) */
    wpt=(w,fi,ui)=>{const C=w.C||(w.C=w.P.map(P)),F=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]][fi],uv=[[.5,.5],[.15,.15],[.85,.15],[.15,.85],[.85,.85],[.5,.15],[.5,.85],[.15,.5],[.85,.5]][ui],uu=uv[0],vv=uv[1];
     return [0,1,2].map(d=>C[F[0]][d]*(1-uu)*(1-vv)+C[F[1]][d]*uu*(1-vv)+C[F[2]][d]*uu*vv+C[F[3]][d]*(1-uu)*vv)},
    wlog=(k,w,key,q,op)=>{if(!K3._wlog)return;const C=w.C||w.P.map(P),c=[0,1].map(d=>C.reduce((s,v)=>s+v[d],0)/8);K3._wlog.push({id:wid(k),sc,k,wi:KD[k].indexOf(w),key:key.join(","),q:[q[0],q[1]],off:[q[0]-c[0],q[1]-c[1]],oc:[[0,1],[2,1],[0,3],[2,3]].map(([i,j])=>{const X=C.map(v=>v[0]),Y=C.map(v=>v[1]),bb=[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)];return [q[0]-bb[i],q[1]-bb[j]]}),vb})};   /* oc: offset from each corner of the part's screen box, so a part that grows with a slider is held to its nearest end */
   if(!SW&&vb!=null)for(const k in KD){const e=WSPOT[wid(k)],key=e&&e[vb];if(!key)continue;const w=KD[k][key[0]];if(!w)continue;
    const p=wpt(w,key[1],key[2]);if(hid(p[0],p[1],p[2]))continue;
    const ux=Math.cos(key[3]*Math.PI/4),uy=Math.sin(key[3]*Math.PI/4),L=key[4],op={dx:ux*L,dy:uy*L+(uy>.3?8.4:uy<-.3?0:4.2),a:ux>.3?"start":ux<-.3?"end":"middle",c:"mu",fs:12,w:600,lead:true,dot:1};
    labels.push({q:[p[0],p[1]],s:k,op,mv:[0,0]});wlog(k,w,key,p,op);delete KD[k]}
   if(!Object.keys(KD).length)return;
   /* fast path: the same view and the same anchor-part outline as the last draw of this lab -> the same spot, checked only
     against what can move into it (faces, marks, labels); no search, no grids. This is every slider frame of a lab whose
     fixed parts do not move */
   const fs0=12,sig=k=>KD[k].map(w=>w.P.map(P).map(q=>Math.round(q[0]*2)+","+Math.round(q[1]*2)).join(" ")).join("|")+"|"+W+"x"+H,HIT={},
    wbox=(q,op)=>{const tw=op.s.length*fs0*.58,x=q[0]+op.dx,y=q[1]+op.dy,x0=op.a=="start"?x:op.a=="end"?x-tw:x-tw/2;return [x0-2,y-fs0*.8-2,x0+tw+2,y+fs0*.3+2]},
    /* how much is in the word's glyph area: non-world faces (sample points), labels, marks. The search can accept a spot
       with some of this when nothing better exists, so the fast path compares with the count at placement, not with zero */
    busy=(b,k)=>{let n=0;for(const o of FC){if(o.x1<b[0]||o.x0>b[2]||o.y1<b[1]||o.y0>b[3]||o.ref&&o.ref.world)continue;
       for(let X=b[0]+2;X<=b[2]-2;X+=3)for(let Y=b[1]+2;Y<=b[3]-2;Y+=2.5)if(X>=o.x0&&X<=o.x1&&Y>=o.y0&&Y<=o.y1&&pip(o.q,X,Y))n++}
      for(const l of labels){if(l.s===k)continue;const L=l.op,f=L.fs||11,tw=String(l.s).replace(/<[^>]*>/g,"").length*f*.58,an=L.a||"middle",x=l.q[0]+l.mv[0]+(L.dx||0),y=l.q[1]+l.mv[1]+(L.dy||0),x0=an=="start"?x:an=="end"?x-tw:x-tw/2;
       if(!(x0+tw+4<b[0]||x0-4>b[2]||y+f*.3+3<b[1]||y-f*.8-3>b[3]))n+=100}
      for(const m of MK){const q=m.q;if(!q)continue;for(let i=0;i+1<q.length;i++){const a=q[i],c=q[i+1],N=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/2));
       for(let j=0;j<=N;j++){const X=a[0]+(c[0]-a[0])*j/N,Y=a[1]+(c[1]-a[1])*j/N;if(X>=b[0]+1&&X<=b[2]-1&&Y>=b[1]+1&&Y<=b[3]-1)n+=10}}}
      return n};
     for(const k in KD){const s=sig(k),h=SW||typeof window!="undefined"&&window.K3WSLOW?null:(WFAST.get((K3._p||"")+"|"+k)||[]).find(e=>e.sig===s);if(!h)continue;   /* K3WSLOW: fast path off (timing); a lab with several pictures keeps one entry per picture */
     if(!hid(h.q[0],h.q[1],h.z)&&busy(wbox(h.q,Object.assign({s:k},h.op)),k)<=h.n0)HIT[k]=h}
     for(const k in HIT){labels.push({q:HIT[k].q.slice(),s:k,op:Object.assign({},HIT[k].op),mv:[0,0]});if(K3._wlog)K3._wlog.push({id:wid(k),k,key:"fast",q:HIT[k].q.slice(),vb});delete KD[k]}
    if(typeof window!="undefined")window.K3WHIT=(window.K3WHIT||0)+Object.keys(HIT).length;
    if(!Object.keys(KD).length)return;
    for(const k in KD)KD[k].sig=sig(k)
  grid();
 const CS=4,OC=new Set(),ck=(x,y)=>(Math.floor(x/CS)+256)*8192+Math.floor(y/CS)+256,fs=12;
 const seg=(a,b,r)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/CS));for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++)OC.add(ck(x+u*CS,y+v*CS))}};
 for(const m of MK){const q=m.q;if(q)for(let i=0;i+1<q.length;i++)seg(q[i],q[i+1],m.arw?2:1);if(m.head)seg(m.head.t,m.head.b,2)}
 const bx=(x,y,s,an)=>{const tw=String(s).replace(/<[^>]*>/g,"").length*fs*.58,x0=an=="start"?x:an=="end"?x-tw:x-tw/2;return [x0-2,y-fs*.8-2,x0+tw+2,y+fs*.3+2]};
  const fill=b=>{for(let x=b[0];x<=b[2]+CS;x+=CS)for(let y=b[1];y<=b[3]+CS;y+=CS)OC.add(ck(x,y))};
  /* review 5: a word keeps 12 px from every label, 20 px above or below one (the two would read as one phrase), and 48 px along
     the line from a muted one (same grey, same line) */
  const lfill=(x0,y,tw,f,mu)=>{const t0=y-f*.8,t1=y+f*.3;fill([x0-14,t0-14,x0+tw+14,t1+14]);fill([x0-2,t0-24,x0+tw+2,t1+24]);if(mu)fill([x0-52,t0-2,x0+tw+52,t1+2])};   /* a little over 12 / 20 / 48: text boxes here are estimates */
 for(const l of labels){const L=l.op,tw=String(l.s).replace(/<[^>]*>/g,"").length*(L.fs||11)*.58,an=L.a||"middle",x=l.q[0]+l.mv[0]+(L.dx||0),y=l.q[1]+l.mv[1]+(L.dy||0),x0=an=="start"?x:an=="end"?x-tw:x-tw/2;lfill(x0,y,tw,L.fs||11,!L.c||L.c=="mu");
 if(L.lead)seg([l.q[0],l.q[1]],[x,y],0)}
   /* what the lab adds after the kit (svg(extra)): its text boxes and straight paths count as taken too */
   if(XT){const TS=[[0,0]];for(const m of XT.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<path\b([^>]*)>/g)){const o=TS[TS.length-1];
     if(m[0]=="</g>"){if(TS.length>1)TS.pop();continue}
     if(m[1]!=null){const r=m[1].match(/translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/);TS.push(r?[o[0]+ +r[1],o[1]+ +r[2]]:o);if(/\/\s*$/.test(m[1]))TS.pop();continue}
     const A=m[2]!=null?m[2]:m[4],g=n=>{const r=A.match(new RegExp('(?:^|\\s)'+n+'="([^"]*)"'))||A.match(new RegExp(n+":\\s*([\\d.]+)"));return r?r[1]:null};
     if(m[2]!=null){const x=+g("x")+o[0],y=+g("y")+o[1];if(!isFinite(x)||!isFinite(y))continue;
      const fz=+(g("font-size")||11)||11,tw=m[3].replace(/<[^>]*>/g,"").length*fz*.58,an=g("text-anchor")||"start",x0=an=="start"?x:an=="end"?x-tw:x-tw/2;lfill(x0,y,tw,fz,!/fill|--(blue|orange|ok|bad)/.test(A)||/--mu\b/.test(A))}
     else{const d=g("d")||"";if(/[^MLml\d\s.,-]/.test(d))continue;const n=(d.match(/-?[\d.]+/g)||[]).map(Number);if(n.length>40){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=0;k+1<n.length;k+=2){x0=Math.min(x0,n[k]);x1=Math.max(x1,n[k]);y0=Math.min(y0,n[k+1]);y1=Math.max(y1,n[k+1])}fill([x0+o[0],y0+o[1],x1+o[0],y1+o[1]]);continue}   /* a long path (a graph curve): its box */
      for(let k=0;k+3<n.length;k+=2)seg([n[k]+o[0],n[k+1]+o[1]],[n[k+2]+o[0],n[k+3]+o[1]],1)}}}
 const G2=new Map();for(const o of FC)for(let gx=Math.floor(o.x0/GC);gx<=Math.floor(o.x1/GC);gx++)for(let gy=Math.floor(o.y0/GC);gy<=Math.floor(o.y1/GC);gy++){const k=gk(gx,gy);(G2.get(k)||G2.set(k,[]).get(k)).push(o)}   /* its own grid of every face: GR can be built before the last parts are added */
    let WK=null;const raw=(x,y)=>{const L=G2.get(gk(Math.floor(x/GC),Math.floor(y/GC)));if(!L)return 0;let r=0;for(const o of L){if(x<o.x0||x>o.x1||y<o.y0||y>o.y1||!pip(o.q,x,y))continue;if(o.ref&&o.ref.world)r=o.ref.wk;else return 1}return r},
    FM=new Map(),onF=(x,y)=>{const i=Math.floor(x/CS),j=Math.floor(y/CS),k=(i+256)*8192+j+256;let r=FM.get(k);if(r===undefined){r=raw((i+.5)*CS,(j+.5)*CS);FM.set(k,r)}return r===0?0:r===1||r===WK?40:6};   /* one look per 4 px cell */   /* over another world part: allowed at a cost; over the part it names or any other part: not */
 const FQ=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]],UV=[[.5,.5],[.15,.15],[.85,.15],[.15,.85],[.85,.85],[.5,.15],[.5,.85],[.15,.5],[.85,.5]],D=[];for(let a=0;a<8;a++)D.push([Math.cos(a*Math.PI/4),Math.sin(a*Math.PI/4)]);
  /* one candidate: part w, face fi, point ui, direction di, leader L; its full cost (box, margin, leader) */
  const cand=(w,fi,ui,di,L,k,cap)=>{const C=w.C,F=FQ[fi],[uu,vv]=UV[ui],p=[0,1,2].map(d=>C[F[0]][d]*(1-uu)*(1-vv)+C[F[1]][d]*uu*(1-vv)+C[F[2]][d]*uu*vv+C[F[3]][d]*(1-uu)*vv);
   if(p[0]<4||p[0]>W-4||p[1]<4||p[1]>H-4||hid(p[0],p[1],p[2]))return null;WK=w.wk;
   const [ux,uy]=D[di],an=ux>.3?"start":ux<-.3?"end":"middle",dx=ux*L,dy=uy*L+(uy>.3?fs*.7:uy<-.3?0:fs*.35),b=bx(p[0]+dx,p[1]+dy,k,an);
   let c=L*.05+(b[0]<3||b[2]>W-3||b[1]<2||b[3]>H-2?1e3:0);
   for(let s=.25;s<.95;s+=.15){const X=p[0]+dx*s,Y=p[1]+(dy-(uy>.3?fs*.7:0))*s;if(OC.has(ck(X,Y)))c+=1e3;c+=onF(X,Y)>6?40:0}
   for(let X=b[0]-4;X<=b[2]+4&&c<cap;X+=CS)for(let Y=b[1]-4;Y<=b[3]+4;Y+=CS){const ins=X>=b[0]&&X<=b[2]&&Y>=b[1]&&Y<=b[3];if(ins&&OC.has(ck(X,Y)))c+=1e3;const v=onF(X,Y);c+=ins?v:v>1?4:0}   /* the margin (4 px) round the word keeps it off part edges too */
   return {c,p,dx,dy,an,key:[w.i,fi,ui,di,L]}};
   for(const k in KD){let best=null;const ws=KD[k];ws.forEach((w,i)=>{w.C=w.P.map(P);w.i=i});
    if(SW){const out={};for(const w of ws)for(let fi=0;fi<6;fi++)for(let ui=0;ui<UV.length;ui++)for(let di=0;di<8;di++)for(const L of [12,22]){const r=cand(w,fi,ui,di,L,k,1e9);if(r)out[[w.i,fi,ui,di,L].join(",")]=Math.round(r.c*10)/10}
     SW.out.push({id:wid(k),vb,costs:out})}
   /* the spot from the last draw of this lab, kept while it is still clean: no search, and the word does not jump as a slider moves */
   const wkey=(K3._p||"")+"|"+k,old=WCACHE.get(wkey);
   if(old&&ws[old[0]]){const A=cand(ws[old[0]],old[1],old[2],old[3],old[4],k,1e9);if(A&&A.c<old[4]*.05+20)best=A}   /* clean: nothing hard, no text over a part, at most a few edge-margin cells */
   if(!best){const CAND=[];
    for(const w of ws){const SEEN=new Set();WK=w.wk;   /* anchor: a point on one of the part's faces that shows (never one a nearer face hides) */
     for(let fi=0;fi<6;fi++)for(let ui=0;ui<UV.length;ui++){const F=FQ[fi],[uu,vv]=UV[ui],C=w.C,p=[0,1,2].map(d=>C[F[0]][d]*(1-uu)*(1-vv)+C[F[1]][d]*uu*(1-vv)+C[F[2]][d]*uu*vv+C[F[3]][d]*(1-uu)*vv),sk=Math.round(p[0]/8)*4096+Math.round(p[1]/8);
      if(SEEN.has(sk)||p[0]<4||p[0]>W-4||p[1]<4||p[1]>H-4||hid(p[0],p[1],p[2]))continue;SEEN.add(sk);   /* anchors within ~8 px of one tried already are skipped */
      for(let di=0;di<8;di++)for(const L of [12,22]){const [ux,uy]=D[di],an=ux>.3?"start":ux<-.3?"end":"middle",dx=ux*L,dy=uy*L+(uy>.3?fs*.7:uy<-.3?0:fs*.35),b=bx(p[0]+dx,p[1]+dy,k,an);   /* a cheap score first: 9 points of the box */
       let c=L*.05+(b[0]<3||b[2]>W-3||b[1]<2||b[3]>H-2?1e3:0);const mx=(b[0]+b[2])/2,my=(b[1]+b[3])/2;
       for(let ix=0;ix<3;ix++){const X=ix?ix>1?b[2]:mx:b[0];for(let iy=0;iy<3;iy++){const Y=iy?iy>1?b[3]:my:b[1];if(OC.has(ck(X,Y)))c+=1e3;c+=onF(X,Y)}}
       CAND.push({c,w,fi,ui,di,L})}}}
    CAND.sort((a,b)=>a.c-b.c);
    for(const A of CAND.slice(0,12)){const r=cand(A.w,A.fi,A.ui,A.di,A.L,k,best?best.c:1e9);if(r&&(!best||r.c<best.c))best=r}   /* then the full cost for the best twelve */
    if(best)WCACHE.set(wkey,best.key)}
   if(best){const op={dx:best.dx,dy:best.dy,a:best.an,c:"mu",fs,w:600,lead:true,dot:1};labels.push({q:[best.p[0],best.p[1]],s:k,op,mv:[0,0]});wlog(k,ws[best.key[0]],best.key,best.p,op);
     {const fk=(K3._p||"")+"|"+k,E=(WFAST.get(fk)||[]).filter(e=>e.sig!==ws.sig);E.unshift({sig:ws.sig,q:[best.p[0],best.p[1]],z:best.p[2],op:Object.assign({},op),wk:ws[best.key[0]].wk,n0:busy(wbox(best.p,Object.assign({s:k},op)),k)});WFAST.set(fk,E.slice(0,6))}fill(bx(best.p[0]+best.dx,best.p[1]+best.dy,k,best.an));seg(best.p,[best.p[0]+best.dx,best.p[1]+best.dy],0)}}}
 function marks(){if(!MK.length)return [];const out=[];grid();
  for(const m of MK){if(m.arw)afin(m);m.R=runs(m.q);const tot=m.R.reduce((s,r)=>s+r.L,0)||1,vis=m.R.filter(r=>!r.h).reduce((s,r)=>s+r.L,0);
   m.hh=m.head?hid(m.head.c[0],m.head.c[1],m.head.c[2])||hid(m.head.b[0],m.head.b[1],m.head.b[2]):false;   /* centre or base covered: the head is covered */
   /* auto: an arrow whose head shows keeps only what shows (its head says which way and where); a covered head would
      lose the load, so that arrow is dashed. A line or arc without a head is dashed only when under 40 % of it shows. */
   m.auto=m.R.some(r=>r.h)||m.hh?(m.arw||m.hh||(!m.head&&vis/tot<.4)?"dash":"hide"):"none";   /* b392: a standard arrow is always dashed where a part covers it */
   /* a straight arrow that comes out of its own part: the covered stretch at its tail is left out, not dashed (dashes are for
      a stretch that passes behind a part, or a covered head) */
   if(m.arw&&!m.arw.pts&&!m.hh&&m.op.behind!="dash"&&m.R.length>1&&m.R[0].h)m.R[0].skip=1;
   m.cov=m.R.filter(r=>r.h&&!r.skip).reduce((s,r)=>s+r.L,0)}

  const G={};for(const m of MK)if(m.op.grp&&m.auto=="dash")G[m.op.grp]=1;
  for(const m of MK){let md=K3.hide===false?"show":m.op.behind||(m.op.grp&&G[m.op.grp]?"dash":m.auto);if(md=="none")md="hide";if(K3._toprep&&md=="show"&&m.cov>2)K3._toprep({id:m.id,cov:m.cov,c:m.c,top:!!m.op.top});   /* tools/k3order.py: a line drawn whole over a nearer solid (report only) */ /* K3.hide=false: the check's self-test (draw every mark whole) */
   const da=m.dash?` stroke-dasharray="${m.dash}"`:"",dm=` data-m="${m.id}"`+(m.arw?` data-arw="${m.arw.cls}" data-cov="${f(m.cov)}"${m.op.behind?` data-bh="${m.op.behind}"`:""}`:""),cap=m.R.some(r=>r.h)&&md!="show"&&!(EX&&m.dash)?"butt":"round";let s="";   /* a cut mark ends flat at the silhouette (a round cap pokes 1 px over the solid). Fix round, new drawing: a dashed line keeps round caps (its dashes are drawn with them: pt51's drain stream became square dashes) */
   for(const r of m.R){if(r.pts.length<2)continue;
    if(!r.h||md=="show")s+=`<path${dm} d="${pd(r.pts)}" style="fill:none;stroke:${m.c};stroke-width:${m.w}" stroke-linecap="${cap}" stroke-linejoin="round"${da}/>`;
    else if(md=="dash"&&!r.skip)s+=`<path${dm} data-hid="1" d="${pd(r.pts)}" style="fill:none;stroke:${m.c};stroke-width:${m.arw?Math.min(m.w,1.2):Math.max(.9,m.w*.5)}" stroke-dasharray="${m.arw?ADASH:HDASH}"/>`}
   if(m.head){if(!m.hh||md=="show")s+=`<path${dm} d="${m.head.d}" style="fill:${m.c};stroke:none"/>`;
    else if(md=="dash")s+=`<path${dm} data-hid="1" d="${m.head.d}" style="fill:none;stroke:${m.c};stroke-width:1" stroke-linejoin="round"/>`}
   out.push({z:m.op._z||1e9,s,i:m.i})}
  return out}
 /* a mark: q = screen points with depth; head = {d, c:[x,y,depth]} for an arrow. Checks get its 3D line (K3._rec13). */
 function mark(q,c,w,dash,op,head){const id=MK.length;MK.push({id,q,c,w,dash,op:op||{},head,i:seq++});if(K3._rec13)K3._rec13(id,head?[q[0],head.t]:q,!!head)}
 /* line style: faces of one solid are collected, then real edges (crease, open edge, silhouette) are found */
 /* round parts read as round (b351; Seth, phone: "making round things look round and not hexagonal… get those lines running down the body
    away and add a nice curve shade… a shaft drawn in this style not a hexagonal bolt"): in line style the number of sides of a round solid
    follows its size on screen (just enough that the outline is within about half a pixel of a true circle, 10 to 28; the demo's own n is ignored), so the silhouette is smooth; two
    curved faces of the same surface never get an outline between them (no lines along the body, whatever the angle); and curved faces
    take one of six tints by how they face the light (flat faces keep the four role tints). A prism on purpose (a hex head or nut)
    says so: S.cyl(a,b,r,m,{n:6,hex:1}).
    b386 (Seth, iPhone 3x: "The balls are so pixelated"): the side count is set for the phone's pixels, not the svg's units: chord
    error under half a DEVICE pixel (0.45), at the picture's size on a phone (up to about 400 css px wide, so x 400/W) times devicePixelRatio
    (capped at 3), 10 to 72 sides (tube 8 to 48). In line style a sphere is one smooth ball: its facets stay (they sort against
    the parts around it and cover marks) but all of them, and a disc behind them at the centre's depth that rounds the
    silhouette, are painted with one radial shade of the six curve tints, and the outline is a true circle. */
 /* check hook (tools/roundcheck.py): K3._seg(kind, radius in svg units, angle step in radians, W, smooth) per round solid */
 const SEG=(k,r,st,sm)=>{if(K3._seg)try{K3._seg(k,Math.abs(r)*sc,st,W,!!sm)}catch(e){}};
 /* the ten 3D Lab showpieces (x-*, d3/show-*.js) and x-hline keep the b351 drawing (another owner; flipbook budgets): K3._cur is the
    id of the K3.add entry being drawn */
 const NEWK=!/^x-/.test(K3._cur||"");
 const DPX=Math.min(3,Math.max(1,(typeof devicePixelRatio=="number"&&devicePixelRatio)||1))*Math.max(1,400/W);
 const RND=(n,r,lo,hi,tol)=>NEWK?cl(Math.ceil(Math.PI*Math.sqrt(Math.abs(r)*sc*DPX/(2*(tol||.45)))),lo||10,hi||72):
  LN?cl(Math.ceil(Math.PI*Math.sqrt(Math.abs(r)*sc/(2*(tol||.5)))),lo||10,Math.min(hi||28,28)):n;
 /* b386: a closed outline whose corners turn evenly (an arc or circle drawn as chords; same test as pdS) gets points added on a
    smooth curve through its corners until each chord is within about half a device pixel of the curve (S.poly, S.extrude) */
 const TOL=.45;
 function evenArcs(P,closed){P=P.filter((p,i)=>!i||len(sub(p,P[i-1]))>1e-9);if(closed&&P.length>2&&len(sub(P[0],P[P.length-1]))<1e-9)P=P.slice(0,-1);const N=P.length,g=i=>P[((i%N)+N)%N],M=closed?N:N-1;if(N<4)return null;
  let n=[0,0,0];for(let i=0;i<N;i++){const a=g(i),b=g(i+1);n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])}
  if(len(n)<1e-12)return null;n=norm(n);
  const L=[],T=[];for(let i=0;i<M;i++)L[i]=len(sub(g(i+1),g(i)));
  const tn=i=>{const a=sub(g(i),g(i-1)),b=sub(g(i+1),g(i));return Math.atan2(dot(cross(a,b),n),dot(a,b))};
  for(let i=closed?0:1;i<(closed?N:N-1);i++)T[i]=tn(i);
  const {cv,th}=arcSegs(T,L,N,closed);
  return {cv,th,L,g,M}}
 function dens(P,closed){if(!NEWK)return P;const A=evenArcs(P,closed);if(!A||!A.cv.some(x=>x))return P;const {cv,th,L,g,M}=A,k=sc*DPX,out=[];
  for(let i=0;i<M;i++){const a=g(i),b=g(i+1);out.push(a);if(!cv[i])continue;
   const t=th[i],R=L[i]/(2*Math.sin(t/2)),sg=R*(1-Math.cos(t/2))*k,m=Math.min(4,Math.ceil(Math.sqrt(sg/TOL)));if(m<2)continue;
   const p0=cv[((i-1)%M+M)%M]&&(closed||i>0)?g(i-1):sub(mul(a,2),b),p3=cv[(i+1)%M]&&(closed||i+1<M)?g(i+2):sub(mul(b,2),a);
   for(let j=1;j<m;j++){const u=j/m,u2=u*u,u3=u2*u;out.push([0,1,2].map(c=>.5*(2*a[c]+(-p0[c]+b[c])*u+(2*p0[c]-5*a[c]+4*b[c]-p3[c])*u2+(-p0[c]+3*a[c]-3*b[c]+p3[c])*u3)))}}
  if(!closed)out.push(g(M));return out}
 /* largest chord error (device px) of the even arcs in a polyline: S.surf picks its grid from it */
 function arcErr(P,closed){const A=evenArcs(P,closed);if(!A)return 0;let e=0;for(let i=0;i<A.M;i++)if(A.cv[i]){const t=A.th[i],R=A.L[i]/(2*Math.sin(t/2));e=Math.max(e,R*(1-Math.cos(t/2))*sc*DPX)}return e}
 let SOL=null;const LtV=rot(Lt),sb=()=>{if(LN){SOL=[];SID++;CVX=0}},se=()=>{if(LN&&SOL){fin(SOL);SOL=null}};
 const kq=v=>Math.round(v[0]*1e4)+","+Math.round(v[1]*1e4)+","+Math.round(v[2]*1e4);   /* same string as map/join, faster */
 function fin(F){const E={},KQ=F.map(F1=>F1.vp.map(kq));F.forEach((F1,i)=>{const N=F1.vp.length,K=KQ[i];for(let k=0;k<N;k++){const a=K[k],b=K[(k+1)%N],key=a<b?a+"|"+b:b+"|"+a;(E[key]=E[key]||[]).push(i)}});
  F.forEach((F1,i)=>{if(F1.cull)return;const N=F1.noe?0:F1.vp.length;let d="";
   for(let k=0;k<N;k++){const a=F1.vp[k],b=F1.vp[(k+1)%N],ka=KQ[i][k],kb=KQ[i][(k+1)%N],sh=E[ka<kb?ka+"|"+kb:kb+"|"+ka].filter(j=>j!=i);
    const real=!sh.length||sh.some(j=>F[j].cull||(!(F1.cg&&F[j].cg===F1.cg)&&dot(F[j].n,F1.n)<.883));
    if(real&&EX){const pa=pr(a),pb=pr(b);(F1.xe=F1.xe||[]).push([pa,pb]);const k=(ka<kb?ka+"|"+kb:kb+"|"+ka)+"|"+F1.ec+"|"+F1.ew;const x=XED.get(k);if(!x)XED.set(k,{a:pa,b:pb,c:F1.ec,w:F1.ew,sid:SID,own:[F1]});else if(!x.own.includes(F1))x.own.push(F1)}
    else if(real){const p=pr(a),q=pr(b);d+="M"+f(p[0])+" "+f(p[1])+"L"+f(q[0])+" "+f(q[1])}}
   if(EX){XF.push(F1.xf={q:F1.vp.map(pr),i:seq++,sid:SID,cvx:CVX,ref:F1,zb:F1.zb});return}
   push(F1.z,F1.s+(d?`<path d="${d}" style="fill:none;stroke:${F1.ec};stroke-width:${F1.ew}" stroke-linecap="round"/>`:""))})}

 /* one lit face. out = outward direction (world) for faces of a closed solid; closed solids drop faces turned away */
 function face(pts,m,out,closed,col,cv){m=m||{};const vp=pts.map(view),n0=[0,0,0],c=[0,0,0],N=vp.length;
  for(let i=0;i<N;i++){const a=vp[i],b=vp[(i+1)%N];n0[0]+=(a[1]-b[1])*(a[2]+b[2]);n0[1]+=(a[2]-b[2])*(a[0]+b[0]);n0[2]+=(a[0]-b[0])*(a[1]+b[1]);c[0]+=a[0]/N;c[1]+=a[1]/N;c[2]+=a[2]/N}
  let n=norm(n0);if(out&&dot(n,rot(out))<0)n=mul(n,-1);
  const eye=D?norm([-c[0],-c[1],D-c[2]]):[0,0,1],see=m.a!=null&&m.a<1;
  if(LN){if(dot(n,eye)<0){if(closed&&out){if(SOL)SOL.push({vp,n,cull:1});return}n=mul(n,-1)}
   const C=css(col||m.c||"steel"),q=dot(n,LtV),pc=m.role!=null?m.role:cv?(q>.8?30:q>.5?26:q>.22?21:q>-.05?18:q>-.35?14:10):q>.62?30:q>.22?21:q>-.2?18:10,
 fl=m._fill||(EX&&m.world?wfill(pc):`color-mix(in srgb,${C} ${pc}%,var(--s1))`);   /* world parts (new drawing): the world tone, shaded as parts are */
   const ps=vp.map(v=>{const q2=pr(v);return f(q2[0])+","+f(q2[1])}).join(" ");
   if(K3._rec&&!EX)K3._rec(ps,vp.map(v=>{const q2=pr(v);return [q2[0],q2[1],v[2]]}),0,vp);
   const oc=FC.length;occ(vp.map(pr));if(TRN)WP.push(...pts);
   const s=`<polygon${m.dp?` data-part="${m.dp}"`:""}${m.ds?` data-sup="${m.ds}"`:""} points="${ps}" style="fill:${fl};stroke:${fl};stroke-width:.6"/>`;
   const rec={vp,n,cg:cv||0,noe:!!m._fill,z:c[2]+(m.zb||0),zb:m.zb||0,s,ec:m.edge&&m.edge!==true?css(m.edge):C,ew:m.ew||1};
   if(EX){rec.fl=fl;rec.dp=m.dp;rec.ds=m.ds;rec.ps=ps;rec.world=m.world;rec.wk=m.wk;if(m.cut)lining(vp,n,m)}
   if(FC.length>oc)FC[oc].ref=rec;   /* exact order: an edge near this face asks the paint order (xvis) */
   if(SOL)SOL.push(rec);else{SOL=[rec];fin(SOL);SOL=null}return}
  if(dot(n,eye)<0){if(closed&&out&&!see)return;n=mul(n,-1)}
  const base=rgb(col||m.c||"steel");let r=base[0],g=base[1],b=base[2];
  if(!m.flat){const I=(m.amb==null?.44:m.amb)+.62*Math.max(0,dot(n,Lt)),sp=m.spec?m.spec*Math.pow(Math.max(0,dot(n,norm(add(Lt,eye)))),m.sh||28)*255:0;
   r=cl(r*I+sp,0,255);g=cl(g*I+sp,0,255);b=cl(b*I+sp,0,255)}
  const fill=`rgb(${r|0},${g|0},${b|0})`,st=m.edge?(m.edge===true?`rgb(${r*.55|0},${g*.55|0},${b*.55|0})`:css(m.edge)):see?"none":fill;
  const ps=vp.map(v=>{const q=pr(v);return f(q[0])+","+f(q[1])}).join(" ");
  if(K3._rec)K3._rec(ps,vp.map(v=>{const q=pr(v);return [q[0],q[1],D?-1/Math.max(.2,D-v[2]):v[2]]}),D,vp);  /* checks only (tools/line-check.js) */
  push(c[2]+(m.zb||0),`<polygon${m.dp?` data-part="${m.dp}"`:""}${m.ds?` data-sup="${m.ds}"`:""} points="${ps}" style="fill:${fill};stroke:${st};stroke-width:${m.ew||(m.edge?.8:.6)}${see?";fill-opacity:"+m.a:""}"/>`)}
/* b405 section lining (new drawing only, docs/REFERENCE.md "K3 exact order"): a face made by a cut ({cut:1}, or -1 for the
   neighbouring part, which is lined the other way) gets thin 45 degree lines in its own plane, so they turn with the part:
   45 degrees to the part's axis (m.hx, a model direction; default model x, else y) as seen in the face, every LSP svg units
   (about 5.5 px on a phone), 0.5 wide (outlines are 0.9 to 1), stopped at the outline and cut where a nearer face covers
   them. Faces turned near edge-on fade out (|n.z| 0.45 to 0.2) and are left plain below that, so the lines never close up
   into a moire. ASME Y14.2 / Y14.3, ISO 128-50 (see REFERENCE). */
 const LSP=5;
 function lining(vp,n,m){const nz=Math.abs(n[2]);if(nz<.2||vp.length<3)return;
  /* fix round: a cut face thinner on screen than two spacings keeps the plain cut-face tone (thickness = 2 x area / perimeter, svg
     units: a strip's width, also for a U of three walls; a square counts half its side) */
  {const s2=vp.map(pr);let A=0,Pm=0;for(let i=0;i<s2.length;i++){const a=s2[i],b=s2[(i+1)%s2.length];A+=a[0]*b[1]-b[0]*a[1];Pm+=Math.hypot(b[0]-a[0],b[1]-a[1])}if(Pm>0&&Math.abs(A)/Pm<2*LSP)return}const op=Math.min(1,(nz-.2)/.25);
  const inpl=v=>{const r=rot(v),d=dot(r,n);return sub(r,mul(n,d))};let r=inpl(m.hx||[1,0,0]);if(len(r)<.3)r=inpl([0,1,0]);if(len(r)<.3)r=inpl([0,0,1]);r=norm(r);
  const w=norm(cross(n,r)),g=m.cut<0?-1:1,d=norm(add(r,mul(w,g))),e=norm(sub(w,mul(r,g))),o=mul(n,dot(vp[0],n)),stp=LSP/sc;   /* d along the lines, e across */
  const UV=vp.map(p=>{const q=sub(p,o);return [dot(q,d),dot(q,e)]}),E0=Math.min(...UV.map(q=>q[1])),E1=Math.max(...UV.map(q=>q[1]));
  const col=op<1?`color-mix(in srgb,${css(m.hc||"mu")} ${Math.round(op*100)}%,transparent)`:css(m.hc||"mu");
  for(let k=Math.ceil(E0/stp-1e-9)*stp;k<E1;k+=stp){const X=[];   /* o: the plane's point nearest the view origin, so cut faces of one part in one plane share one grid */
   for(let i=0,N=UV.length;i<N;i++){const a=UV[i],b=UV[(i+1)%N];if((a[1]<k)!=(b[1]<k)){const t=(k-a[1])/(b[1]-a[1]);X.push(a[0]+(b[0]-a[0])*t)}}
   X.sort((x,y)=>x-y);for(let j=0;j+1<X.length;j+=2){if(X[j+1]-X[j]<1e-6)continue;const P3=u=>pr(add(o,add(mul(d,u),mul(e,k))));
    LIN.push({q:[P3(X[j]),P3(X[j+1])],c:col})}}}   /* drawn with the edges in _xbody: cut where covered, one path per colour */
 const TP=m=>(m&&m.tf)||(p=>p),TV=m=>{const t=TP(m),o0=t([0,0,0]);return v=>sub(t(v),o0)};

 const S={W,H,P,turned:TRN,ex:EX,   /* ex: the new drawing (exact order, lining only on cut faces); lab helpers that hatch check it */
    /* turned: the reader has dragged this picture away from its home view (day-spin) */
  poly(pts,m){sb();face(dens(pts.map(TP(m)),true),m);se();return S},
  box(c,s,m){sb();CVX=1;const wk=EX&&m&&m.world?{}:null,t=TP(m),tv=TV(m),h=mul(s,.5),q=(i,j,k)=>t([c[0]+i*h[0],c[1]+j*h[1],c[2]+k*h[2]]);
   [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]].forEach(([ax,sg])=>{const a=(ax+1)%3,b=(ax+2)%3,k=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const e=[0,0,0];e[ax]=sg;e[a]=u;e[b]=v;return q(e[0],e[1],e[2])});
    const od=[0,0,0];od[ax]=sg;face(k,EX&&m&&m.world?Object.assign({},m,{wk,edge:"var(--k3we)",ew:m.mf&&"xyz".indexOf(m.mf[1])==ax&&(m.mf[0]=="-"?-1:1)==sg?WEW:.9}):m,tv(od),true)});se();
   if(EX&&m&&m.world){const P8=[];for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])P8.push(q(i,j,k));WLD.push({k:m.world,nw:m.nw,P:P8,wk,E:[0,1,2].map(d=>Math.round((Math.max(...P8.map(v=>v[d]))-Math.min(...P8.map(v=>v[d])))*20)).join("x")})}   /* world part: its mounting face (m.mf, e.g. "+y") gets the heavier outline; the word is placed in _xbody */
   return S},
  cyl(a,b,r,m,op){sb();CVX=1;op=op||{};const t=TP(m);a=t(a);b=t(b);CY.push({a,b,r,r2:op.r2==null?r:op.r2});const u=norm(sub(b,a)),e1=perp(u),e2=cross(u,e1),r2=op.r2==null?r:op.r2,n=op.hex?(op.n||6):RND(op.n||22,Math.max(r,r2));if(!op.hex)SEG("cyl",Math.max(r,r2),2*Math.PI/n);
   const ring=(c,rr,i)=>{const th=i/n*2*Math.PI;return add(c,add(mul(e1,rr*Math.cos(th)),mul(e2,rr*Math.sin(th))))};
   for(let i=0;i<n;i++){const th=(i+.5)/n*2*Math.PI,od=add(mul(e1,Math.cos(th)),mul(e2,Math.sin(th)));
    face(r2>1e-6?[ring(a,r,i),ring(a,r,i+1),ring(b,r2,i+1),ring(b,r2,i)]:[ring(a,r,i),ring(a,r,i+1),b],m,od,true,null,!op.hex)}
   if(op.caps!==false){const A=[],B=[];for(let i=0;i<n;i++){A.push(ring(a,r,i));B.push(ring(b,r2,i))}
    face(A,m,mul(u,-1),true);if(r2>1e-6)face(B,m,u,true)}se();return S},
  sphere(c,r,m,n){sb();CVX=1;m=m||{};const t=TP(m);c=t(c);n=RND(n||14,r,8,16,.6);const k=Math.max(LN?4:6,n>>1);
   if(LN&&NEWK){/* b386: one smooth ball (see RND above). The shade's id is a hash of what it draws, so a redraw gives the same svg. */
    const q0=P(c),R=Math.abs(r)*sc,C=css(m.c||"steel"),fx=q0[0]+R*.5*LtV[0],fy=q0[1]-R*.5*LtV[1],ew=m.ew||1,ec=m.edge&&m.edge!==true?css(m.edge):C;
    const st=m.role!=null?[[0,m.role],[1,m.role]]:[[0,30],[.3,26],[.55,21],[.76,18],[.9,14],[1,11]];
    let h=5381;for(const ch of [W,H,f(q0[0]),f(q0[1]),f(R),C,m.role,f(fx),f(fy)].join("|"))h=(h*33+ch.charCodeAt(0))>>>0;const id="k3b"+h.toString(36);
    (EX?(z,s)=>XP.push({x:q0[0],y:q0[1],z:q0[2]-1e-6,i:seq++,s}):push)(q0[2]-1e-6+(m.zb||0),`<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f(q0[0])}" cy="${f(q0[1])}" r="${f(R)}" fx="${f(fx)}" fy="${f(fy)}">${st.map(([o,p])=>`<stop offset="${o}" style="stop-color:color-mix(in srgb,${C} ${p}%,var(--s1))"/>`).join("")}</radialGradient></defs>`+
     `<circle cx="${f(q0[0])}" cy="${f(q0[1])}" r="${f(R)}" style="fill:url(#${id});stroke:none"/><circle cx="${f(q0[0])}" cy="${f(q0[1])}" r="${f(R+ew/2)}" style="fill:none;stroke:${ec};stroke-width:${ew}"/>`);
    m=Object.assign({},m,{_fill:`url(#${id})`});SEG("sphere",r,0,1)}
   else SEG("sphere",r,Math.max(2*Math.PI/n,Math.PI/k));
   const pt=(i,j)=>{const th=i/n*2*Math.PI,ph=j/k*Math.PI;return add(c,[r*Math.sin(ph)*Math.cos(th),r*Math.cos(ph),r*Math.sin(ph)*Math.sin(th)])};
   for(let j=0;j<k;j++)for(let i=0;i<n;i++){const q=j==0?[pt(i,0),pt(i,1),pt(i+1,1)]:j==k-1?[pt(i,j),pt(i,j+1),pt(i+1,j)]:[pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)];
    face(q,m,sub(pt(i+.5,j+.5),c),true,null,1)}se();return S},
  extrude(p2,d,m){sb();p2=dens(p2.map(q=>[q[0],q[1],0]),true).map(q=>[q[0],q[1]]);const t=TP(m),tv=TV(m);let ar=0;const N=p2.length;for(let i=0;i<N;i++){const a=p2[i],b=p2[(i+1)%N];ar+=a[0]*b[1]-b[0]*a[1]}
   const pp=ar<0?p2.slice().reverse():p2,h=d/2;CVX=xcvx(pp);   /* exact order: a convex outline makes a convex solid (its faces never cover each other) */
   for(let i=0;i<N;i++){const a=pp[i],b=pp[(i+1)%N];face([t([a[0],a[1],-h]),t([b[0],b[1],-h]),t([b[0],b[1],h]),t([a[0],a[1],h])],m,tv([b[1]-a[1],a[0]-b[0],0]),true)}
   face(pp.map(q=>t([q[0],q[1],h])),m,tv([0,0,1]),true);face(pp.map(q=>t([q[0],q[1],-h])),m,tv([0,0,-1]),true);se();return S},
  revolve(pf,m,n){sb();CVX=pf.length>2&&Math.abs(pf[0][0])<1e-6&&Math.abs(pf[pf.length-1][0])<1e-6&&xcvx(pf.concat(pf.slice(1,-1).reverse().map(q=>[-q[0],q[1]])));const t=TP(m),tv=TV(m);n=RND(n||24,Math.max(...pf.map(q=>q[0])));SEG("revolve",Math.max(...pf.map(q=>q[0])),2*Math.PI/n);const pt=(q,i)=>{const th=i/n*2*Math.PI;return [q[0]*Math.cos(th),q[1],q[0]*Math.sin(th)]};
   for(let k=0;k<pf.length-1;k++){const a=pf[k],b=pf[k+1],dr=b[0]-a[0],dy=b[1]-a[1];
    for(let i=0;i<n;i++){const th=(i+.5)/n*2*Math.PI,od=[dy*Math.cos(th),-dr,dy*Math.sin(th)],q=[];
     if(a[0]>1e-6)q.push(t(pt(a,i)),t(pt(a,i+1)));else q.push(t([0,a[1],0]));
     if(b[0]>1e-6)q.push(t(pt(b,i+1)),t(pt(b,i)));else q.push(t([0,b[1],0]));
     if(q.length>2)face(q,m,tv(od),true,null,k+1)}}se();return S},
  tube(path,r,m,n){sb();const t=TP(m),pts=path.map(t),K=pts.length;const rr=typeof r=="function"?r:()=>r;n=RND(n||10,rr(K>>1,K),8,NEWK?48:20);SEG("tube",rr(K>>1,K),2*Math.PI/n);
   let e1=null;const rings=[];
   for(let i=0;i<K;i++){const u=norm(sub(pts[Math.min(K-1,i+1)],pts[Math.max(0,i-1)]));
    e1=e1?norm(sub(e1,mul(u,dot(e1,u)))):perp(u);const e2=cross(u,e1),ri=rr(i,K),row=[];
    for(let j=0;j<n;j++){const th=j/n*2*Math.PI;row.push([add(pts[i],add(mul(e1,ri*Math.cos(th)),mul(e2,ri*Math.sin(th)))),add(mul(e1,Math.cos(th)),mul(e2,Math.sin(th)))])}
    rings.push({row,u})}
   for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=rings[i].row,b=rings[i+1].row,j2=(j+1)%n;
    face([a[j][0],a[j2][0],b[j2][0],b[j][0]],m,add(a[j][1],a[j2][1]),true,null,1)}
   face(rings[0].row.map(q=>q[0]),m,mul(rings[0].u,-1),true);face(rings[K-1].row.map(q=>q[0]),m,rings[K-1].u,true);se();return S},
  surf(fn,nu,nv,m){sb();const t=TP(m);nu=nu||12;nv=nv||12;const g=[];
   if(NEWK){const lineU=w=>{const o=[];for(let i=0;i<=nu;i++)o.push(t(fn(i/nu,w)));return o},lineV=u=>{const o=[];for(let j=0;j<=nv;j++)o.push(t(fn(u,j/nv)));return o};
    const cl1=o=>len(sub(o[0],o[o.length-1]))<1e-9?[o.slice(0,-1),true]:[o,false];
    const eu=Math.max(...[0,.5,1].map(w=>{const [o,c]=cl1(lineU(w));return arcErr(o,c)})),ev=Math.max(...[0,.5,1].map(u=>{const [o,c]=cl1(lineV(u));return arcErr(o,c)}));
    /* at most 3 x the faces (redraw time): a coarse ring gets up to 3 x its steps, a coarse sheet up to 2 x each way */
    const mu=eu>TOL?Math.min(3,Math.ceil(Math.sqrt(eu/TOL))):1,mv=ev>TOL?Math.min(3,Math.ceil(Math.sqrt(ev/TOL))):1,k=mu*mv>3?Math.sqrt(3/(mu*mv)):1;
    nu=Math.min(96,Math.max(nu,Math.round(nu*mu*k)));nv=Math.min(96,Math.max(nv,Math.round(nv*mv*k)))}for(let i=0;i<=nu;i++){g.push([]);for(let j=0;j<=nv;j++)g[i].push(t(fn(i/nu,j/nv)))}
   for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)face([g[i][j],g[i+1][j],g[i+1][j+1],g[i][j+1]],m,null,false,m&&m.cf?m.cf((i+.5)/nu,(j+.5)/nv):null);se();return S},
  line(a,b,c,w,dash,op){return S.path([a,b],c,w,dash,op)},
  path(pts,c,w,dash,op){const q=pts.map(P),z=op&&op.top?1e9:q.reduce((s,p)=>s+p[2],0)/q.length+((op&&op.zb)||0);
   if(EX&&!(op&&op.top)){mark(q,css(c||"mu"),w||1.5,dash,Object.assign({},op,{behind:"hide",_z:1e8}));return S}   /* exact order: a plain line is cut where a nearer face covers it (so one lying on a face draws over that face), and painted under the marks and dots that are on top (as before). Fix round: a line the lab sinks (zb < 0) is no longer painted before every face: it went under the face it lay on (fits, osc50) */
   if(LN&&op&&op.top){mark(q,css(c||"mu"),w||1.5,dash,op);if(TRN&&!op.nofit)WP.push(...pts);return S}

   push(z,`<path d="${pd(q)}" style="fill:none;stroke:${css(c||"mu")};stroke-width:${w||1.5}" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:""}/>`);return S},
  arrow(a,b,c,op){op=op||{};const p=P(a),q=P(b),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);if(L<2)return S;
   const ux=dx/L,uy=dy/L,w=op.w||(LN?2.6:2.4),h=Math.min(op.head||9,L*.6),bx=q[0]-ux*h,by=q[1]-uy*h,col=css(c||"orange");
   if(LN){MK.push({id:MK.length,arw:Object.assign({p,q},acls(op)),q:[p,q],c:col,op,i:seq++});if(TRN)WP.push(a,b);return S}   /* b392: one standard; op.w / op.head are ignored in line style */
   push(op.top===false?Math.max(p[2],q[2])+.05:1e9,`<path d="M${f(p[0])} ${f(p[1])}L${f(bx)} ${f(by)}" style="fill:none;stroke:${col};stroke-width:${w}" stroke-linecap="round"/><path d="M${f(q[0])} ${f(q[1])}L${f(bx-uy*h*.5)} ${f(by+ux*h*.5)}L${f(bx+uy*h*.5)} ${f(by-ux*h*.5)}Z" style="fill:${col};stroke:none"/>`);return S},
  /* b392 curl arrow (torque, moment, rotation) round a ring: centre c, axis (right-hand rule: thumb along axis, the arrow follows
     the fingers), radius r in world units (at least 16 px drawn). The tail is fixed where the ring comes onto the near side; the head
     end advances with the value: sweep = the smallest that leaves ATAIL x head of shaft (never under CMIN deg) up to CMAX deg, by
     K3.sweepF over the lab's own range. op: {val:number | v=>number, v (the lab's values, for a function val), lo, hi (only when
     there is no control to read), frac:0..1 (given straight), col, from:[x,y,z] (where the tail starts, instead of the near side),
     behind}. No val and no frac: a direction-only curl (CFIX deg). A negative val turns the other way; zero draws nothing.
     Returns {tail,tip,top,sweep} (3D points; top = highest ring point on screen, for a label) or null. */
  curl(c,axis,r,op){op=op||{};let val=op.val,fr=op.frac;
   if(typeof val=="function"){const g=val,rg=op.lo!=null&&op.hi!=null?[op.lo,op.hi]:K3.vrange(g,op.v||{});val=g(op.v||{});fr=K3.sweepF(Math.abs(val),rg[0],rg[1])}
   else if(val!=null&&fr==null&&op.hi!=null)fr=K3.sweepF(Math.abs(val),op.lo||0,op.hi);
   if(val!=null&&!(Math.abs(val)>1e-12))return null;
   let u=norm(axis),Rp=0;if(K3._cov)op=Object.assign({},op,K3._cov);   /* K3._cov: a test hook (tools try placements with it); never set in the app */
    const cL=c,uL=u,rL=r;let pl=null;
    if(op.place!==false){pl=cplace(c,u,r,op);c=pl.c;r=pl.r;Rp=pl.R}if(val<0)u=mul(u,-1);r=Math.max(r,16/sc);
    const e1=perp(u),e2=cross(u,e1),pt=a=>add(c,add(mul(e1,r*Math.cos(a)),mul(e2,r*Math.sin(a))));let c0=P(c);const z1=P(add(c,e1))[2]-c0[2],z2=P(add(c,e2))[2]-c0[2];
   let a0;const flat=Math.hypot(z1,z2)<.26;   /* the ring is seen nearly face-on: nothing of it is behind its own part */
   if(op.from){const d=sub(op.from,c);a0=Math.atan2(dot(d,e2),dot(d,e1))}
   else if(flat){let by=-1e9;for(let j=0;j<72;j++){const a=j/72*2*Math.PI,y=P(pt(a))[1];if(y>by){by=y;a0=a}}}   /* tail at the bottom of the ring */
    else a0=Math.atan2(z2,z1)-Math.PI/2+K3.ARW.CIN*R;   /* the near side starts 90 deg before the nearest point */
    /* b401 best placement: K3.BEST holds, per picture and curl (in drawing order), the best of the candidate placements
       (station along the free length tf, extra radius ex px, start angle turned da deg) as tools/arrowbest.py measured them
       on the finished picture over every slider state: one choice per lab, so nothing jumps as a slider moves */
    if(pl&&LN){const B=K3.BEST[K3._pid],d=B&&B[K3._cn];K3._cn++;
     if(d){const fre=d.tf!=null&&pl.lo!=null&&pl.hi!=null&&pl.hi>pl.lo,t=fre?pl.lo+d.tf*(pl.hi-pl.lo):pl.t||0,ex=d.ex||0;
      if(fre||ex){c=add(cL,mul(uL,t));r=Math.max(pl.rad?pl.rad(t,ex):rL+ex/sc,16/sc);if(pl.Rat)Rp=pl.Rat(t);c0=P(c)}if(d.da&&!op.from)a0+=d.da*R}}
   const st=2*R,cls=acls(op),need=(ATAIL+1)*cls.h+1.5;let n=Math.round(K3.ARW.CMIN*R/st),len=0,prev=P(pt(a0));const T=[prev];
   const nmax=Math.round(K3.ARW.CMAX*R/st);
   for(let i=1;i<=nmax;i++){const q=P(pt(a0+i*st));len+=Math.hypot(q[0]-prev[0],q[1]-prev[1]);T.push(q);prev=q;if(len<need&&i>=n)n=Math.min(nmax,i+1)}
   let sw=fr==null?Math.max(n,Math.min(nmax,Math.round(K3.ARW.CFIX*R/st))):Math.round(n+(nmax-n)*cl(fr,0,1));   /* b399: a direction-only curl stays within CMAX too, so CMAX alone switches */
   /* the head never lands on the part's outline: where the ring crosses the silhouette of the part it turns round, the sweep stops
      just short of it (or, when that would leave too little tail, carries on just past it) */
   if(Rp>0&&!flat){const a1=P(add(c,u)),ax=a1[0]-c0[0],ay=a1[1]-c0[1],al=Math.hypot(ax,ay)||1,side=q=>Math.abs((q[0]-c0[0])*ay-(q[1]-c0[1])*ax)/al-Rp*sc,cum=[0];
    for(let i=1;i<T.length;i++)cum.push(cum[i-1]+Math.hypot(T[i][0]-T[i-1][0],T[i][1]-T[i-1][1]));
    for(let i=1;i<T.length;i++){if(side(T[i])>0==side(T[i-1])>0)continue;const Lc=cum[i],Ls=cum[sw];const hp=K3.ARW.HPAD;if(Lc<=Ls-cls.h-hp||Lc>=Ls+hp)continue;   /* b401: the head keeps HPAD from the outline it crosses (was 3.5 px) */
     let k=sw;while(k>n&&cum[k]>Lc-hp)k--;if(cum[k]<=Lc-hp&&cum[k]>=need){sw=k;break}
     k=sw;while(k<nmax&&cum[k]<Lc+cls.h+hp)k++;if(cum[k]>=Lc+cls.h+hp){sw=k}break}}
   cls.cls="c";MK.push({id:MK.length,arw:Object.assign({pts:T.slice(0,sw+1)},cls),q:T.slice(0,sw+1),c:css(op.col||"orange"),op,i:seq++});
   let top=pt(a0),ty=1e9;for(let j=0;j<72;j++){const a=j/72*2*Math.PI,y=P(pt(a))[1];if(y<ty){ty=y;top=pt(a)}}
   return {tail:pt(a0),tip:pt(a0+sw*st),top,sweep:sw*2}},
  dot(p,r,c,op){const q=P(p);(EX&&op&&op.top===false?(z,s)=>XP.push({x:q[0],y:q[1],z:q[2],i:seq++,s,dot:r||3}):push)(op&&op.top===false?q[2]+.05:1e9,`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${r||3}" style="fill:${css(c||"orange")};stroke:var(--s1);stroke-width:1.2"/>`);return S},
  ground(y,op){if(LN)return S;op=op||{};const X=op.x||[-3,3],Z=op.z||[-2,2],st=op.step||1,c=css(op.c||"line");let s="";
   if(op.fill){const q=[[X[0],y,Z[0]],[X[1],y,Z[0]],[X[1],y,Z[1]],[X[0],y,Z[1]]].map(P);s+=`<polygon points="${q.map(p=>f(p[0])+","+f(p[1])).join(" ")}" style="fill:${css(op.fill)};fill-opacity:${op.fa||.5};stroke:none"/>`}
   const ln=(a,b)=>{const p=P(a),q=P(b);s+=`<path d="M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}" style="fill:none;stroke:${c};stroke-width:.8"/>`};
   for(let x=X[0];x<=X[1]+1e-9;x+=st)ln([x,y,Z[0]],[x,y,Z[1]]);for(let z=Z[0];z<=Z[1]+1e-9;z+=st)ln([X[0],y,z],[X[1],y,z]);
   push(-1e9,s);return S},
  shadow(c,rx,rz,y,a){if(LN)return S;const q=[];for(let i=0;i<18;i++){const th=i/18*2*Math.PI;q.push(P([c[0]+rx*Math.cos(th),y==null?0:y,c[2]+(rz==null?rx:rz)*Math.sin(th)]))}
   push(-1e9+1,`<polygon points="${q.map(p=>f(p[0])+","+f(p[1])).join(" ")}" style="fill:#000;fill-opacity:${a||.22};stroke:none"/>`);return S},
  /* ---- supports (line style), see header ---- */
  hatch(p0,du,dv,c,step,op){if(EX&&!(op&&op.gm&&K3.GROUNDMARK)){if(op&&op.cut){const t=TP(op),V=[p0,add(p0,du),add(add(p0,du),dv),add(p0,dv)].map(q=>view(t(q))),n=norm(cross(sub(V[1],V[0]),sub(V[3],V[0])));lining(V,n[2]<0?mul(n,-1):n,Object.assign({hc:c},op))}return S}   /* new drawing: hatching is section lining on a cut face only ({cut:1|-1}); a ground or support hatch is left out */
   const ua=norm(du),vb=norm(dv),st=step||9;   /* 45° lines every `step` screen px */
   /* day-spin: px per unit along each side. Home: the scale s (as built). Turned: what the side measures on screen, blended in
      over the first 15 deg, so a face turned edge-on keeps its spacing on screen instead of closing up into a dark fill */
   const sl=u=>{const a=P(p0),b=P(add(p0,u));return Math.max(.05*sc,Math.hypot(b[0]-a[0],b[1]-a[1]))},tb=TRN&&LN?Math.min(1,(Math.abs(vw.y)+Math.abs(vw.p))/15):0,
    su=sc+(sl(ua)-sc)*tb,sv=sc+(sl(vb)-sc)*tb,A=len(du)*su,B=len(dv)*sv,pt=(U,V)=>add(p0,add(mul(ua,U/su),mul(vb,V/sv)));
   for(let k=-B+st/2;k<A;k+=st){const b0=Math.max(0,-k),b1=Math.min(B,A-k);if(b1-b0<1e-6*sc)continue;
    S.line(pt(k+b0,b0),pt(k+b1,b1),c||"mu",.8,null,LN&&TRN?HOP:{zb:.02})}return S},
  /* day-spin: in line style a hatch is a mark (rule 13) left out wherever a nearer face covers it, so it never shows through
     a part in front or through its own block when that face is turned away (was: a plain line sorted at its own depth). Only
     while turned: the home view keeps the plain lines, so it stays as checked */
  wall(c,sz,part,op){op=op||{};const fc=op.face||"+x",ax="xyz".indexOf(fc[1]),sg=fc[0]=="-"?-1:1;
   S.box(c,sz,EX?{c:op.c||"iron",ds:"fixed:"+part,ew:.9,zb:op.zb||0,world:op.world===undefined?"fixed":op.world,nw:op.nw,mf:op.mf||fc}:{c:op.c||"iron",ds:"fixed:"+part,ew:.9,zb:op.zb||0});if(EX&&!(op.gm&&K3.GROUNDMARK))return S;   /* new drawing: a wall is a world part ("fixed", or op.world) */const GM=op.gm?{gm:1}:undefined;   /* new drawing: a plain block (no hatch: it is not a cut); the part's entry line is a real edge */
   const h=mul(sz,.5),u=(ax+1)%3,w2=(ax+2)%3,o0=c.slice();o0[ax]+=sg*h[ax]*1.001;o0[u]-=h[u];o0[w2]-=h[w2];
   const du=[0,0,0],dv=[0,0,0];du[u]=sz[u];dv[w2]=sz[w2];
   /* hatch the visible faces other than the one the part goes into: front (z) face */
   const fz=c.slice();fz[2]+=h[2]*1.002;const p0=[c[0]-h[0],c[1]-h[1],fz[2]];
   /* day-spin: turned, the face toward the eye (+z, else -z) is hatched as at home, and so is the other face (not the
      part's) that shows the most area when it shows more than that one, so the block always reads as fixed */
   const nz=(a,g)=>{const n=[0,0,0];n[a]=g;return rot(n)[2]};
   const hf=(a,g)=>{const u2=(a+1)%3,w3=(a+2)%3,q=c.slice(),d1=[0,0,0],d2=[0,0,0];q[a]+=g*h[a]*1.002;q[u2]-=h[u2];q[w3]-=h[w3];d1[u2]=sz[u2];d2[w3]=sz[w3];S.hatch(q,d1,d2,op.hc||"mu",op.step,GM)};
   if(!TRN||!LN){S.hatch(p0,[sz[0],0,0],[0,sz[1],0],op.hc||"mu",op.step,GM);return S}
   const isP=(a,g)=>a==ax&&g==sg,F=[];[0,1,2].forEach(a=>[1,-1].forEach(g=>{if(!isP(a,g))F.push([a,g,nz(a,g)])}));
   const ar=x=>x[2]*sz[(x[0]+1)%3]*sz[(x[0]+2)%3],zf=F.filter(x=>x[0]==2&&x[2]>.05).sort((x,y)=>y[1]-x[1])[0];if(zf)hf(2,zf[1]);
   const o2=F.filter(x=>x!==zf&&x[2]>.2).sort((x,y)=>ar(y)-ar(x))[0];if(o2&&(!zf||ar(o2)>ar(zf)))hf(o2[0],o2[1]);return S},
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
  label(p,s,op){labels.push({q:P(p),s,op:op||{},mv:[0,0]});return S},
  /* b392: a label is written at body() time, so one that sat at an arrow's end can ride with that end when the arrow standard moves it (mv) */
  _label(q,s,op,mv){const out=[];q=[q[0]+mv[0],q[1]+mv[1]];const fs0=op.fs||11,tw=String(s).replace(/<[^>]*>/g,"").length*fs0*.58,an=op.a||"middle",
    lo=an=="start"?3:an=="end"?tw+3:tw/2+3,hi=an=="start"?W-tw-3:an=="end"?W-3:W-tw/2-3;   /* keep the text inside the picture */
   const x=lo<hi?cl(q[0]+(op.dx||0),lo,hi):q[0]+(op.dx||0),y=q[1]+(op.dy||0);
   if(op.lead&&Math.hypot(op.dx||0,op.dy||0)>10){const L=Math.hypot(op.dx||0,op.dy||0),k=(L-7)/L;let ex=q[0]+(op.dx||0)*k,ey=q[1]+(op.dy||0)*k+(op.dy>0?-6:0);
    /* b350: a lead that ends under its own text (a label off to the side) stops 3 px outside the text box instead */
    const bx0=(an=="start"?x:an=="end"?x-tw:x-tw/2)-3,bx1=bx0+tw+6,by0=y-fs0*.8-3,by1=y+fs0*.3+3,inb=(u,w)=>u>bx0&&u<bx1&&w>by0&&w<by1;
    if(inb(ex,ey)){const dx=ex-q[0],dy=ey-q[1],n=Math.ceil(Math.hypot(dx,dy)*2);let j=n;while(j>0&&inb(q[0]+dx*j/n,q[1]+dy*j/n))j--;ex=q[0]+dx*j/n;ey=q[1]+dy*j/n}
    if(Math.hypot(ex-q[0],ey-q[1])>3)out.push(`<path data-lead="1" d="M${f(q[0])} ${f(q[1])}L${f(ex)} ${f(ey)}" style="fill:none;stroke:var(--mu);stroke-width:.8"/>`)}
   if(op.dot)out.push(`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="1.6" style="fill:var(--mu);stroke:none"/>`);   /* a world word's leader ends in a dot on the part */
   out.push(`<text x="${f(x)}" y="${f(y)}" text-anchor="${op.a||"middle"}"${op.cls?` class="${op.cls}"`:""} style="${op.c?`fill:${css(op.c)};`:""}font-size:${op.fs||11}px;${op.mono?"font-family:'JetBrains Mono',monospace;":""}${op.w?`font-weight:${op.w};`:""}stroke:none">${s}</text>`);return out.join("")},
  /* turned only (day-spin): the drawing is scaled about (cx, cy) so it reaches no further past the frame (4 px in) than
     the home view did on each side; S.fk = that scale (1 when not turned), S.PF(p) = a world point where it is drawn */
  fit(){if(S.fk!=null)return S.fk;let k=1;if(TRN&&LN&&WP.length){const a=[1e9,1e9,-1e9,-1e9],b=[1e9,1e9,-1e9,-1e9],M=4,
    cy0=Math.cos(Y0*R),sy0=Math.sin(Y0*R),pc=cl(P0,-10,88)*R,cp0=Math.cos(pc),sp0=Math.sin(pc);
    for(const p of WP){const q=P(p),d=sub(p,at),x1=d[0]*cy0+d[2]*sy0,z1=-d[0]*sy0+d[2]*cy0,h=[cx+sc*x1,cy-sc*(d[1]*cp0-z1*sp0)];
     a[0]=Math.min(a[0],q[0]);a[1]=Math.min(a[1],q[1]);a[2]=Math.max(a[2],q[0]);a[3]=Math.max(a[3],q[1]);
     b[0]=Math.min(b[0],h[0]);b[1]=Math.min(b[1],h[1]);b[2]=Math.max(b[2],h[0]);b[3]=Math.max(b[3],h[1])}
    const lim=(al,t)=>t>al+.01&&t>0?al/t:1;
    const F=o.box||[0,0,W,H];   /* o.box [x0,y0,x1,y1]: the part of the svg the solids may use (a picture stacked on a plot) */
    k=Math.min(lim(cx-Math.min(F[0]+M,b[0]),cx-a[0]),lim(Math.max(F[2]-M,b[2])-cx,a[2]-cx),lim(cy-Math.min(F[1]+M,b[1]),cy-a[1]),lim(Math.max(F[3]-M,b[3])-cy,a[3]-cy));
    k=cl(k,.5,1)}return S.fk=k},
  PF(p){const q=P(p),k=S.fit();return [cx+(q[0]-cx)*k,cy+(q[1]-cy)*k,q[2]]},
  /* day-hsr: the exact order (xorder), then every real edge once, cut where a nearer face covers it (as marks are), then the marks */
  _xbody(){const st={sc,touch:XSM/sc};K3._xstat=st;const t0=performance.now();grid();
   /* fix round: a dot ({top:false}) is a small ball r px across: when no face is nearer than its front at its centre and four
      rim points, it is painted with the lines (drawing order), so a line drawn before it never covers it (ph-vec's origin
      dot under the arrow's tail); otherwise it sorts with the faces as before */
   const XQ=[];for(const p of XP){if(p.dot){const r=p.dot,z=p.z+r/sc;if(![[0,0],[r,0],[-r,0],[0,r],[0,-r]].some(d=>hid(p.x+d[0],p.y+d[1],z))){items.push({z:1e8,s:p.s,i:p.i});continue}}XQ.push(p)}
   const ord=xorder(XF,XQ,sc,st),o=[];XPR={m:new Map(),L:new Set(st.L)};for(const [f,g,r] of st.pairs){(XPR.m.get(f)||XPR.m.set(f,new Map()).get(f)).set(g,r);(XPR.m.get(g)||XPR.m.set(g,new Map()).get(g)).set(f,-r)}st.pairs=st.L=null;   /* xr reads the order's own pair answers */
   for(const n of ord){if(n.pt&&!n.f){o.push(n.s);continue}const f=n.pt?n.f:n,r=f.ref,ps=f.sp?f.q.map(p=>f2(p[0])+","+f2(p[1])).join(" "):r.ps,
     fl=r.fl;   /* hidden-line modes: a meaning colour keeps a light tint, a material face goes to the card */
    if(K3._rec)K3._rec(ps,f.q.map(p=>[p[0],p[1],p[2]]),0);
    o.push(!f.sp?r.s:`<polygon${r.dp?` data-part="${r.dp}"`:""}${r.ds?` data-sup="${r.ds}"`:""} points="${ps}" style="fill:${fl};stroke:${fl};stroke-width:.6"/>`)}
   const t1=performance.now();grid();const E=new Map();if(K3._xkeep&&K3._xlast)Object.assign(K3._xlast,{FC,XED:[...XED.values()],EPS,sc});   /* tools only (debug) */
   /* review 5: a world outline stops 2 px short of any label it would run through (labels are drawn unscaled over the scaled body) */
   let LBX=null;const lbx=()=>{if(LBX)return LBX;LBX=[];const k=S.fit(),u=v=>[cx+(v[0]-cx)/k,cy+(v[1]-cy)/k];
    for(const l of labels){const L=l.op,f=L.fs||11,tw=String(l.s).replace(/<[^>]*>/g,"").length*f*.58,an=L.a||"middle",q=[l.q[0]+l.mv[0],l.q[1]+l.mv[1]],x=q[0]+(L.dx||0)/k,y=q[1]+(L.dy||0)/k,x0=an=="start"?x:an=="end"?x-tw/k:x-tw/2/k;
     LBX.push([x0-2/k,y-(f*.8+2)/k,x0+(tw+2)/k,y+(f*.3+2)/k])}
    if(XT)for(const m of XT.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)){const A=m[1],g=n=>{const r=A.match(new RegExp('(?:^|\\s)'+n+'="([^"]*)"'))||A.match(new RegExp(n+":\\s*([\\d.]+)"));return r?r[1]:null};
     const x=+g("x"),y=+g("y");if(!isFinite(x)||!isFinite(y)||/transform/.test(A))continue;const f=+(g("font-size")||11)||11,tw=m[2].replace(/<[^>]*>/g,"").length*f*.58,an=g("text-anchor")||"start",x0=an=="start"?x:an=="end"?x-tw:x-tw/2,a=u([x0-2,y-f*.8-2]),b=u([x0+tw+2,y+f*.3+2]);LBX.push([a[0],a[1],b[0],b[1]])}
    return LBX};
   const cut=(a,b)=>{let iv=[[0,1]];const dx=b[0]-a[0],dy=b[1]-a[1];for(const B of lbx()){let t0=0,t1=1;for(const [p,q] of [[-dx,a[0]-B[0]],[dx,B[2]-a[0]],[-dy,a[1]-B[1]],[dy,B[3]-a[1]]]){if(Math.abs(p)<1e-9){if(q<0){t0=1;t1=0}continue}const r=q/p;if(p<0)t0=Math.max(t0,r);else t1=Math.min(t1,r)}
     if(t1>t0)iv=iv.flatMap(([s0,s1])=>t1<=s0||t0>=s1?[[s0,s1]]:[[s0,Math.min(s1,t0)],[Math.max(s0,t1),s1]].filter(z=>z[1]-z[0]>1e-3))}
    return iv.map(([s0,s1])=>[[a[0]+dx*s0,a[1]+dy*s0],[a[0]+dx*s1,a[1]+dy*s1]])};
   const add=(c,w,sid,pts,own)=>{const k=c+"|"+w,g=E.get(k)||E.set(k,{c,w,d:"",h:""}).get(k);
    if(pts.length==2){for(const v0 of xvis(pts[0],pts[1],own))for(const v of c=="var(--k3we)"?cut(v0[0],v0[1]):[v0])g.d+="M"+f2(v[0][0])+" "+f2(v[0][1])+"L"+f2(v[1][0])+" "+f2(v[1][1]);return}
    for(const r of runs(pts)){if(r.pts.length<2)continue;const d=r.pts.map((p,i)=>(i?"L":"M")+f2(p[0])+" "+f2(p[1])).join("");if(!r.h)g.d+=d}};
   for(const l of LIN)add(l.c,.5,0,l.q);   /* section lining first, so the outlines sit over its ends */
   for(const e of XED.values())add(e.c,e.w,e.sid,[e.a,e.b],e.own);
   for(const x of st.ix)add(x.ref.ec,x.ref.ew,x.sid,x.s);   /* where two solids meet: the line along which they cross */
   for(const g of E.values()){if(g.d)o.push(`<path d="${g.d}" style="fill:none;stroke:${g.c};stroke-width:${g.w}" stroke-linecap="round"/>`)}
   const t2=performance.now(),all=items.concat(marks()).sort((a,b)=>a.z-b.z||a.i-b.i),mk=all.filter(i=>i.z>-1e9).map(i=>i.s).join(""),pre=all.filter(i=>i.z<=-1e9).map(i=>i.s).join("");
   st.ordms=t1-t0;st.edgems=t2-t1;st.markms=performance.now()-t2;wword();
   return pre+o.join("")+mk},
  /* the world word (new drawing): one upright muted word per kind ("ground", "fixed") on a short leader ending in a dot on a
     visible point of one of its world parts, put where it covers no face, mark, arrow, dimension or other label (cost search:
     36 points on the parts' edges x 8 directions x 2 leader lengths) */
  _wq:null,
  body(){if(EX){const k=S.fit(),T=k<.999?` transform="translate(${f(cx*(1-k))} ${f(cy*(1-k))}) scale(${Math.round(k*1000)/1000})"`:"";
    return `<g stroke="none" stroke-linejoin="round"${T}>${S._xbody()}</g>${labels.map(l=>S._label(T?[cx+(l.q[0]-cx)*k,cy+(l.q[1]-cy)*k]:l.q,l.s,l.op,l.mv)).join("")}`}
   const all=items.concat(marks()).sort((a,b)=>a.z-b.z||a.i-b.i),k=S.fit(),T=k<.999?` transform="translate(${f(cx*(1-k))} ${f(cy*(1-k))}) scale(${Math.round(k*1000)/1000})"`:"";
   return `<g stroke="none" stroke-linejoin="round"${T}>${all.map(i=>i.s).join("")}</g>${labels.map(l=>S._label(T?[cx+(l.q[0]-cx)*k,cy+(l.q[1]-cy)*k]:l.q,l.s,l.op,l.mv)).join("")}`},
  svg(extra){XT=extra||"";return `<svg viewBox="0 0 ${W} ${H}" data-k3="1"${o.lock?' data-lock="1"':""}${o.nt||K3.nt?' data-nt="1"':""} style="touch-action:pan-y">${S.body()}${extra||""}${o.lock?"":'<g data-k3m="1"></g>'}</svg>`}};   /* b404: data-k3m = one turnable kit picture (tools/doubles.py counts it); the grey corner mark is gone, see "turning is shown" below */
 return S}

/* ---------- drag to turn ---------- */
let drag=null,rq=0;
function redraw(p){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;try{if(typeof demoU=="function")demoU(p)}catch(e){}})}
try{if(typeof demoU=="function"){const _du=demoU;demoU=function(p){const q=K3._p;K3._p=p;try{return _du.apply(this,arguments)}finally{K3._p=q;try{TC.drew(p)}catch(x){}}}}}catch(e){}
function boxOf(e){const s=e.target&&e.target.closest&&e.target.closest("svg[data-k3]");return s&&!s.dataset.lock&&s.closest(".demo[data-p]")}
document.addEventListener("pointerdown",e=>{try{const b=boxOf(e);if(!b)return;const p=b.dataset.p;TC.stop(p);const v=VIEW[p]||(VIEW[p]={y:0,p:0});
 drag={p,x:e.clientX,y:e.clientY,y0:v.y,p0:v.p,id:e.pointerId,m:e.pointerType=="mouse"}}catch(x){}});
document.addEventListener("pointermove",e=>{if(!drag||e.pointerId!=drag.id)return;const v=VIEW[drag.p];
 v.y=cl(drag.y0+(e.clientX-drag.x)*.5,-80,80);if(drag.m)v.p=cl(drag.p0+(e.clientY-drag.y)*.4,-25,50);
 if(Math.abs(e.clientX-drag.x)>=12||(drag.m&&Math.abs(e.clientY-drag.y)>=12))TC.learnt();redraw(drag.p)});   /* b404: a real turn (12 px), not the jitter of a scroll */
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,e=>{if(drag&&e.pointerId==drag.id)drag=null}));
document.addEventListener("dblclick",e=>{try{const b=boxOf(e);if(!b)return;TC.home(b.dataset.p)}catch(x){}});   /* b404: eases back (TC.home) */

/* ---------- b404: turning is shown, not hidden ----------
   Seth, 2026-12-25, on the grey corner mark: "I had no idea you could turn the photos. Nobody will know this. Remove that
   logo and show somewhere that you can turn it!" A turnable picture is svg[data-k3] without data-lock in a .demo (what
   the drag above takes). Until someone turns a picture once (localStorage tol_turned = "1": its own key, never tol3 or
   Firestore, so everyone starts without it), a picture that comes on screen makes one slow small turn and back (±14°,
   1.4 s, eased in and out), once per lab opening, never with Reduce Motion, while a finger is down, while the lab plays
   (#p+"play".on), while something else redraws it or while it moves by itself, and "Drag to turn" sits at its bottom edge. While a picture is
   turned away from home a quiet "Reset view" button (44 px) sits in its corner; it and the double tap ease home.
   Both live in one host per picture (div.k3c inside .dsvg, the same node put back on each redraw before paint), placed at
   the first place clear of picture text, the box's buttons and drawn shapes (bottom edge right, left, inward; the top
   edge; then rows upward; under the 3D part when a chart sits below it); a place that stays clear of text is kept, so it
   does not hop during a drag. A label with no clear place is not shown (7 of 138 turnable labs at 390 px, b404).
   Idle: nothing runs. One rAF per redraw (placing), the turn's own rAF loop ends, one IntersectionObserver until learnt. */
const TC=(function(){
 const KEY="tol_turned",AMP=14,DUR=1400,HOME=260,last={},seen={},anim={},spot={},wait={},HOST={},held=new Set();let ours=0,io=null,pend=new Set(),rq=0,known=null;
 const isL=()=>{if(known==null)try{known=localStorage.getItem(KEY)=="1"}catch(e){known=false}return known};
 const rm=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
 const boxP=p=>document.querySelector('.demo[data-p="'+p+'"]');
 const picOf=box=>{const s=box&&(box.querySelector(".dsvg svg[data-k3]")||box.querySelector("svg[data-k3]"));return s&&!s.dataset.lock&&!s.closest("[data-lock]")?s:null};
 const atHome=p=>{const v=VIEW[p];return !v||(Math.abs(v.y)<.5&&Math.abs(v.p)<.5)};
 const playing=p=>{const b=document.getElementById(p+"play");return !!(b&&b.classList&&b.classList.contains("on"))};
 /* a picture that moves by itself (SMIL or CSS, cruise51's car): a redraw would restart it, so no cue turn there (label only) */
 const moves=svg=>{try{return !!(svg.querySelector("animate,animateMotion,animateTransform,set")||(svg.getAnimations&&svg.getAnimations({subtree:true}).some(a=>a.playState=="running")))}catch(e){return false}};
 function draw(p){ours++;try{if(typeof demoU=="function")demoU(p)}finally{ours--}}
 function css(){if(document.getElementById("k3c404"))return;const s=document.createElement("style");s.id="k3c404";
  s.textContent=".k3c{position:absolute;pointer-events:none;z-index:2;margin:0;padding:0}.k3c[hidden],.k3c>[hidden]{display:none!important}"+
   ".k3c>*{position:absolute;left:0;top:0;margin:0;font:600 12px/1 Inter,system-ui,-apple-system,'Segoe UI',sans-serif;letter-spacing:0;font-style:normal;white-space:nowrap}"+
   ".k3c-l{color:var(--mu);padding:4px 2px}"+
   ".k3c-r{pointer-events:auto;height:44px;min-width:44px;padding:0;border:0;background:none;display:flex;align-items:center;justify-content:center;color:var(--mu);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}"+
   ".k3c-r span{display:block;padding:7px 11px;border:1px solid var(--line);border-radius:99px;background:var(--s1)}"+
   ".k3c-r:active span{background:var(--s2)}"+
   'svg[data-k3] path[d*="a6 6 0 1 1 9 -3m0 -4v4h-4"]{display:none!important}';   /* the old grey mark, still drawn by v351's chart picture */
  (document.head||document.documentElement).appendChild(s)}
 /* the host for this picture, re-added after a redraw wiped .dsvg (sync, so it never misses a frame), at its last place */
 function host(box,svg){const p=box.dataset.p,par=svg.parentNode;let h=HOST[p];
  if(!h){css();h=HOST[p]=document.createElement("div");h.className="k3c";h.hidden=true;
   h.innerHTML='<span class="k3c-l" hidden>Drag to turn</span><button type="button" class="k3c-r" hidden><span>Reset view</span></button>';
   if(getComputedStyle(box).position==="static")box.style.position="relative";   /* as v318's lock button: the box holds what sits on the picture */
   Object.keys(HOST).forEach(q=>{if(q!=p&&!boxP(q))delete HOST[q]})}   /* drop the hosts of closed labs */
  if(h.parentNode!==par)par.appendChild(h);   /* the same node, so its place and state survive the redraw */
  return h}
 /* what the label or button must not cover: picture text and the box's buttons (their glyph), as client rects */
 function obst(svg,box){const o=[];svg.querySelectorAll("text").forEach(t=>{if(!t.textContent.trim())return;const q=t.getBoundingClientRect();if(q.width)o.push(q)});
  box.querySelectorAll("button").forEach(b=>{if(b.closest(".k3c"))return;const q=(b.firstElementChild||b).getBoundingClientRect();if(q.width)o.push(q)});return o}
 const hit=(q,r,pad)=>q.left<r.right+pad&&q.right>r.left-pad&&q.top<r.bottom+pad&&q.bottom>r.top-pad;
 /* a drawn shape of the picture under rect r: real hit tests on a 9 x 3 grid over it and a 4 px margin (a thin line must not slip between) */
 function shape(svg,r){const sr=svg.getBoundingClientRect();
  for(let i=0;i<9;i++)for(let j=0;j<3;j++){const x=r.left-4+i*(r.width+8)/8,y=r.top-3+j*(r.height+6)/2;let st=[];try{st=document.elementsFromPoint(x,y)}catch(e){}
   for(const el of st){if(el===svg)break;if(!svg.contains(el)||el.tagName=="svg"||el.tagName=="g")continue;
    const b=el.getBoundingClientRect();if(b.width>sr.width*.9&&b.height>sr.height*.9)continue;   /* a background panel */
    return true}}
  return false}
 function place(p){const box=boxP(p);if(!box)return;const svg=picOf(box);let h=HOST[p];
  if(!svg){if(h)h.hidden=true;return}
  const wantL=!isL(),wantR=!atHome(p)&&!anim[p];if(!wantL&&!wantR){if(h)h.hidden=true;return}
  h=host(box,svg);const el=h.querySelector(wantR?".k3c-r":".k3c-l"),other=h.querySelector(wantR?".k3c-l":".k3c-r");other.hidden=true;
  const op=h.offsetParent||box,sr=svg.getBoundingClientRect(),orr=op.getBoundingClientRect();if(!sr.width||!sr.height||!op.offsetWidth){h.hidden=true;return}
  const sx=orr.width/op.offsetWidth||1,sy=orr.height/op.offsetHeight||1;   /* an ancestor scaled (a sheet opening): place in its own px */
  const W=sr.width/sx,H=sr.height/sy;
  const css="left:"+Math.round((sr.left-orr.left)/sx-op.clientLeft+op.scrollLeft)+"px;top:"+Math.round((sr.top-orr.top)/sy-op.clientTop+op.scrollTop)+"px;width:"+Math.round(W)+"px;height:"+Math.round(H)+"px";
  if(h.style.cssText!=css)h.style.cssText=css;h.hidden=false;el.hidden=false;
  const vis=wantR?el.firstElementChild:el,w=el.offsetWidth,ht=el.offsetHeight,vw=vis.offsetWidth,vh=vis.offsetHeight,dx=(w-vw)/2,dy=(ht-vh)/2,m=4;
  if(w+2*m>W||ht>H){el.hidden=true;return}
  /* the visible part (label text, button chip) m px inside the picture; the 44 px button box itself stays inside too */
  /* rows: the picture's bottom edge, then its top, then upward from the bottom in 12 px steps; a 3D part over a chart (its kit
     group ends above 70 % of the height, 90+ px over the bottom): start just under the 3D part instead of the chart's bottom.
     Each row: right end, left end, then inward from the right in 12 px steps. The first place clear of text and shapes wins;
     a label with none is not shown, the button takes the first place clear of text (its chip has a background). */
  const g=svg.querySelector('g[stroke="none"][stroke-linejoin="round"]'),gb=g&&g.getBoundingClientRect(),stk=gb&&gb.height&&gb.bottom<sr.top+.7*sr.height&&sr.bottom-gb.bottom>90*sy;
  const y0=Math.min(H-vh-m-dy,stk?(gb.bottom-sr.top)/sy+2-dy:1e9),rows=[y0,m-dy];for(let y=y0-12;y>m-dy+6;y-=12)rows.push(y);
  const xr=W-vw-m-dx,xl=m-dx,C=[];rows.forEach(y=>{C.push([xr,y],[xl,y]);for(let x=xr-12;x>xl+6;x-=12)C.push([x,y])});
  C.forEach(c=>{c[0]=Math.max(0,Math.min(W-w,c[0]));c[1]=Math.max(0,Math.min(H-ht,c[1]))});
  const R=(x,y)=>({left:sr.left+(x+dx)*sx,top:sr.top+(y+dy)*sy,right:sr.left+(x+dx+vw)*sx,bottom:sr.top+(y+dy+vh)*sy,width:vw*sx,height:vh*sy});
  const O=obst(svg,box),free=(x,y)=>{const r=R(x,y);return !O.some(q=>hit(q,r,3))};
  const k=wantR?"r":"l",mem=spot[p]&&spot[p].k==k?spot[p]:null;let pick=null;
  if(mem&&free(mem.x,mem.y))pick=mem;
  else{const ok=C.filter(([x,y])=>free(x,y));
   for(let i=0;i<ok.length&&i<(wantR?12:40)&&!pick;i++)if(!shape(svg,R(ok[i][0],ok[i][1])))pick={x:ok[i][0],y:ok[i][1]};
   if(!pick&&wantR&&ok.length)pick={x:ok[0][0],y:ok[0][1]}}
  if(!pick){el.hidden=true;delete spot[p];return}
  spot[p]={k,x:pick.x,y:pick.y};const tf="translate("+Math.round(pick.x)+"px,"+Math.round(pick.y)+"px)";if(el.style.transform!=tf)el.style.transform=tf}
 function flush(){rq=0;const ps=[...pend];pend.clear();ps.forEach(p=>{try{place(p)}catch(e){}})}
 function later(p){pend.add(p);if(!rq)rq=requestAnimationFrame(flush)}
 /* after every demoU: note who drew, put the host back at once, place it next frame, watch for the first turn */
 function drew(p){if(!ours)last[p]=performance.now();const box=boxP(p);if(!box)return;const svg=picOf(box);
  if(svg&&(!isL()||!atHome(p)))host(box,svg);else if(HOST[p])HOST[p].hidden=true;
  if(svg||HOST[p])later(p);if(svg&&!isL()&&!seen[p])watch(box)}
 function watch(box){if(rm()||typeof IntersectionObserver!="function")return;const d=box.querySelector(".dsvg")||box;if(d._k3w)return;d._k3w=1;
  if(!io)io=new IntersectionObserver(es=>es.forEach(en=>{const t=en.target,b=t.closest(".demo[data-p]");if(!t.isConnected||!b){if(io)io.unobserve(t);return}const p=b.dataset.p;
   if(!en.isIntersecting||en.intersectionRatio<.6){clearTimeout(wait[p]);delete wait[p];return}
   later(p);if(!wait[p])wait[p]=setTimeout(()=>tryTurn(p,0),700)}),{threshold:[0,.6]});
  io.observe(d)}
 function unwatch(p){clearTimeout(wait[p]);delete wait[p];const b=boxP(p),d=b&&(b.querySelector(".dsvg")||b);if(io&&d)io.unobserve(d)}
 function tryTurn(p,n){delete wait[p];const box=boxP(p);
  if(isL()||rm()||seen[p]||!box||!box.isConnected||!picOf(box)||moves(picOf(box))){unwatch(p);return}
  const now=performance.now(),d=box.querySelector(".dsvg")||box,r=d.getBoundingClientRect(),vh=innerHeight||1;
  if(!r.height||(Math.min(r.bottom,vh)-Math.max(r.top,0))/r.height<.6){unwatch(p);if((seen[p+"v"]=(seen[p+"v"]||0)+1)<6){d._k3w=0;watch(box)}return}   /* scrolled away meanwhile: wait for it again */
  if(held.size||drag||anim[p]||playing(p)||document.hidden||now-(last[p]||0)<1200||!atHome(p)){if(n<12)wait[p]=setTimeout(()=>tryTurn(p,n+1),800);return}   /* 1.2 s with nobody else drawing; give up after ~10 s */
  seen[p]=1;unwatch(p);const t0=now,a={t0,raf:0};anim[p]=a;
  const step=t=>{if(anim[p]!==a)return;const b=boxP(p);
   if(!b||held.size||drag||playing(p)||(last[p]||0)>t0){stop(p);   /* only someone else drew (a loader, a layer): try again later, twice at most */
    if(b&&!held.size&&!drag&&!playing(p)&&(last[p]||0)>t0&&(a.n=(seen[p+"#"]=(seen[p+"#"]||0)+1))<3){delete seen[p];wait[p]=setTimeout(()=>tryTurn(p,0),1200)}return}
   const k=Math.max(0,Math.min(1,(t-t0)/DUR)),e=(1-Math.cos(Math.PI*k))/2;
   if(k>=1){delete anim[p];delete VIEW[p];draw(p);return}
   VIEW[p]={y:AMP*Math.sin(2*Math.PI*e),p:0};draw(p);a.raf=requestAnimationFrame(step)};
  a.raf=requestAnimationFrame(step)}
 /* stop the cue's turn or a reset ease (a finger came down): the cue's turn goes straight home, a reset stays where it is */
 function stop(p){const a=anim[p];if(!a)return;cancelAnimationFrame(a.raf);delete anim[p];if(a.cue!==false&&!drag){delete VIEW[p];draw(p)}}
 function home(p){const v=VIEW[p];const a0=anim[p];if(a0){cancelAnimationFrame(a0.raf);delete anim[p]}
  if(!v){draw(p);return}
  if(rm()){delete VIEW[p];draw(p);return}
  const y0=v.y,p0=v.p,t0=performance.now(),a={t0,raf:0,cue:false};anim[p]=a;later(p);
  const step=t=>{if(anim[p]!==a)return;const k=Math.min(1,(t-t0)/HOME),e=1-Math.pow(1-k,3);
   if(k>=1){delete anim[p];delete VIEW[p];draw(p);return}
   VIEW[p]={y:y0*(1-e),p:p0*(1-e)};draw(p);a.raf=requestAnimationFrame(step)};
  a.raf=requestAnimationFrame(step)}
 /* the first own turn: the label and the cue stop for good, on every picture */
 function learnt(){if(isL())return;known=true;try{localStorage.setItem(KEY,"1")}catch(e){}
  document.querySelectorAll(".k3c-l").forEach(l=>{l.hidden=true});Object.keys(wait).forEach(p=>{clearTimeout(wait[p]);delete wait[p]});
  if(io){io.disconnect();io=null}document.querySelectorAll(".dsvg").forEach(d=>{d._k3w=0})}
 /* a finger on a slider or anywhere: no cue turn starts, and a running one stops */
 document.addEventListener("pointerdown",e=>{held.add(e.pointerId);const b=e.target&&e.target.closest&&e.target.closest(".demo[data-p]");if(b&&anim[b.dataset.p]&&anim[b.dataset.p].cue!==false&&!boxOf(e))stop(b.dataset.p)},true);
 ["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,e=>{held.delete(e.pointerId)},true));
 document.addEventListener("click",e=>{const r=e.target&&e.target.closest&&e.target.closest(".k3c-r"),b=r&&r.closest(".demo[data-p]");if(b){e.stopPropagation();home(b.dataset.p)}});   /* Reset view: one listener for all */
 try{css()}catch(e){}
 return {drew,stop:p=>{const a=anim[p];if(a){cancelAnimationFrame(a.raf);delete anim[p]}},home,learnt,place,key:KEY,learntNow:isL,_anim:anim}})();

/* ---------- the flag and the swap ---------- */
function on(){try{if(window.D3APP)return true;if(/[?&]flag=d3\b/.test(location.search))return true;return (localStorage.getItem("tol_f239")||"").split(",").includes("d3")}catch(e){return false}}
const ON=on(),OLD={},NEW={};
/* reg(id, old => newEntry): a whole new entry (keep the old slider keys: lesson figures pass them by name) */
/* A d3 file can run twice (the iOS owner loader v324 and v330's line loader both inject it). Wrap the real 2D demo
   (OLD[id]) then, never the 3D one already in DEMOS: wrapping a 3D picture drew it twice (key, bolt, b350). REGN counts
   registrations for `check.py doubles`. */
const REGN={};
function reg(id,make){try{REGN[id]=(REGN[id]||0)+1;
  /* the web path loads d3 after v121 has stacked its 2D pictures (PIC121) onto the old demos, and the 3D draws read that
     stacked picture. The iOS owner app loads d3 first: stack now, so both paths draw the same (b350) */
  if(!OLD[id]&&typeof inst121=="function"&&DEMOS[id]&&!DEMOS[id].k3)try{inst121()}catch(x){}
  const old=OLD[id]||DEMOS[id];if(!old){if(DEV)console.warn("K3.reg: no demo "+id);return}
  const e=make(old),run=e.run;e.k3=1;
  e.run=function(v){const q=K3._cur,q2=K3._sn;K3._cur=id;K3._sn=0;try{return run.apply(e,arguments)}catch(x){if(DEV)console.warn("K3 "+id+": "+x.message);return old.run.apply(old,arguments)}finally{K3._cur=q;K3._sn=q2}};   /* b392: K3._cur also for converted pictures (S.curl reads the lab's slider limits) */
  e.run.p121=1;   /* a 3D entry draws its own picture: v121 must never stack a 2D one on it */
  OLD[id]=old;NEW[id]=e;if(DEV)DEMOS[id+"@3d"]=e;if(ON)DEMOS[id]=e}catch(x){if(DEV)console.warn("K3.reg "+id+": "+x.message)}}
/* pic(id, (v, r) => svg): keep everything the old demo does (sliders, readouts, numbers) and replace only its
   picture. r is the old run(v) result, so the old numbers are right there. Return "" to keep the old picture. */
function pic(id,draw){reg(id,old=>Object.assign({},old,{run(v){K3._cn=0;K3._sn=0;K3._pid=id;const r=old.run.apply(old,arguments),s=draw(v,r,old,arguments[1]);if(s)r.svg=s;return r}}))}
/* a brand new demo (no 2D twin): registered always, like any DEMOS entry */
function add3(id,e){try{e.k3=1;const r0=e.run;if(typeof r0=="function"&&!r0.cur386){e.run=function(){const q=K3._cur,q2=K3._sn;K3._cur=id;K3._sn=0;try{return r0.apply(this,arguments)}finally{K3._cur=q;K3._sn=q2}};
  Object.keys(r0).forEach(k=>{e.run[k]=r0[k]});e.run.cur386=1}DEMOS[id]=e}catch(x){}}   /* b386: K3._cur = which entry draws (scene's NEWK) */

/* set(true|false): swap every converted demo to its 3D (true) or old 2D (false) version at run time (iOS app owner switch, v324) */
function setOn(t){Object.keys(NEW).forEach(id=>{DEMOS[id]=t?NEW[id]:OLD[id]})}
/* b386: which segments of a polyline belong to an even arc (a circle or arc drawn as chords). From any corner s turning 2 to
   50 degrees the run goes on while each corner turns the same way, within 40 % (+1 degree) of s's turn, and each side is 0.6 to
   1.67 x the side before s; 3+ corners make an arc (the test tools/roundcheck.js flags with, so what it flags is smoothed). Two
   45-degree corners (a hexagon, a trapezoid) are not an arc. T[v] = turn at corner v (null at an open end), L[i] = side i. */
function arcSegs(T,L,N,closed){const M=closed?N:N-1,cv=new Array(M).fill(false),th=new Array(M).fill(0),w=i=>((i%M)+M)%M;
 for(let s=0;s<N;s++){const t0=T[s];if(t0==null||Math.abs(t0)<.035||Math.abs(t0)>.873)continue;const ref=closed?L[w(s-1)]:L[s-1];if(!(ref>.05))continue;
  let c=0,sum=0;while(c<N){const v=closed?(s+c)%N:s+c,t=T[v];if(t==null||Math.sign(t)!=Math.sign(t0)||Math.abs(t-t0)>.4*Math.abs(t0)+.0175)break;
   const l=closed?L[w(v)]:L[v];if(!(l>=.6*ref&&l<=1.67*ref))break;sum+=t;c++}
  if(c>=3){const a=Math.abs(sum)/c;for(let j=-1;j<c;j++){const k=closed?w(s+j):s+j;if(k>=0&&k<M){cv[k]=true;th[k]=Math.max(th[k],a)}}}}
 return {cv,th}}
/* b386: screen points [[x,y],…] -> path d. A stretch of 4+ points that turns evenly one way (an arc or circle drawn as
   chords, arcSegs) is drawn as one
   smooth curve through the same points (Catmull-Rom as cubic Beziers); every other corner stays a sharp L. */
function pdS(P){P=P.filter((p,i)=>!i||Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>.01);const F=x=>String(Math.round(x*10)/10);
 let N=P.length;if(N<4)return P.map((p,i)=>(i?"L":"M")+F(p[0])+" "+F(p[1])).join("");
 const closed=N>4&&Math.hypot(P[0][0]-P[N-1][0],P[0][1]-P[N-1][1])<.05;if(closed){P=P.slice(0,-1);N--}   /* a loop: the arc may run through its start */
 const g=i=>P[((i%N)+N)%N],M=closed?N:N-1,L=[],T=[];for(let i=0;i<M;i++){const a=g(i),b=g(i+1);L[i]=Math.hypot(b[0]-a[0],b[1]-a[1])}
 for(let i=closed?0:1;i<(closed?N:N-1);i++){const a=g(i-1),b=g(i),c=g(i+1),ax=b[0]-a[0],ay=b[1]-a[1],bx=c[0]-b[0],by=c[1]-b[1];T[i]=Math.atan2(ax*by-ay*bx,ax*bx+ay*by)}
 const {cv}=arcSegs(T,L,N,closed);   /* cv[i]: side i (P[i] to P[i+1]) is part of an even arc */
 let d="M"+F(P[0][0])+" "+F(P[0][1]);
 for(let i=0;i<M;i++){const a=g(i),b=g(i+1);if(!cv[i]){d+="L"+F(b[0])+" "+F(b[1]);continue}
  const p0=cv[((i-1)%M+M)%M]&&(closed||i>0)?g(i-1):a,p3=cv[(i+1)%M]&&(closed||i+1<M)?g(i+2):b;
  d+="C"+F(a[0]+(b[0]-p0[0])/6)+" "+F(a[1]+(b[1]-p0[1])/6)+" "+F(b[0]-(p3[0]-a[0])/6)+" "+F(b[1]-(p3[1]-a[1])/6)+" "+F(b[0])+" "+F(b[1])}
 return d}
/* b392: the one sweep rule. 0..1 over [lo, hi]: linear, or log when the range spans more than 20x (lo > 0). */
function sweepF(x,lo,hi){if(!(hi>lo))return 1;x=cl(x,lo,hi);return lo>0&&hi/lo>20?Math.log(x/lo)/Math.log(hi/lo):(x-lo)/(hi-lo)}
/* the lab's own slider limits, read from its controls (DEMOS[id].ui()): {key:[min,max]} */
const RG={};
function ranges(id){if(RG[id])return RG[id];const o={};try{const e=OLD[id]||NEW[id]||DEMOS[id],h=e&&typeof e.ui=="function"?String(e.ui()):"";
  h.replace(/<input[^>]*type="range"[^>]*>/g,t=>{const k=/data-k="([^"]+)"/.exec(t),a=/min="([^"]*)"/.exec(t),b=/max="([^"]*)"/.exec(t);if(k&&a&&b&&isFinite(+a[1])&&isFinite(+b[1])&&k[1]!="t")o[k[1]]=[+a[1],+b[1]]})}catch(x){}
 return RG[id]=o}
/* smallest and largest |fn(v)| over the lab's slider limits (every corner, plus each slider's ends from the current values);
   controls that are not sliders keep their current value. Nobody types a limit in. */
function vrange(fn,v,id){id=id||K3._cur;const rg=ranges(id),ks=Object.keys(rg).filter(k=>k in v).slice(0,8),key=id+"|"+Object.keys(v).filter(k=>!(k in rg)).map(k=>k+"="+v[k]).join(","),C=vrange.C||(vrange.C={});
 if(C[key]&&C[key].f==String(fn))return C[key].r;let lo=1e300,hi=0;const w=Object.assign({},v),see=()=>{let x;try{x=Math.abs(fn(w))}catch(e){return}if(isFinite(x)){lo=Math.min(lo,x);hi=Math.max(hi,x)}};
 for(let m=0;m<(1<<ks.length);m++){ks.forEach((k,j)=>{w[k]=rg[k][m>>j&1]});see()}
 ks.forEach(k=>{Object.assign(w,v);for(const f of [0,.25,.5,.75,1]){w[k]=rg[k][0]+(rg[k][1]-rg[k][0])*f;see()}});
 const r=hi>0?[lo,hi]:[0,1];C[key]={f:String(fn),r};return r}
/* b392: the same arrow standard for a flat (2D) picture or overlay, as an SVG string. Screen points in svg units.
   arrow2(x1,y1,x2,y2,colour,{tick, exact, fix:"tip"|"tail" (the end that stays when a short arrow is drawn at the minimum length;
   default tail), k (scale for a picture under ASMALL wide)}); curl2([[x,y],…],colour,{tick,k}): a polyline that ends at the tip.
   b401: {behind:1} on either = the arrow is behind a part here (a flat picture has no depth, so the lab says so): the same look
   as a covered 3D arrow, dashed 3.5 3 at 1.2 px with an outline head (rule 13). */
function a2(op){const A=K3.ARW,k=op.k||1;return op.tick?{c:"t",w:A.TW*k,h:A.TH*k,hw:A.THW*k}:{c:op.exact?"x":"s",w:A.W*k,h:A.H*k,hw:A.HW*k}}
function head2(q,b,g,col,c,hid){const dx=q[0]-b[0],dy=q[1]-b[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
 return `<path data-arw="${c}"${hid?' data-hid="1"':""} d="M${f(q[0])} ${f(q[1])}L${f(b[0]-uy*g)} ${f(b[1]+ux*g)}L${f(b[0]+uy*g)} ${f(b[1]-ux*g)}Z" style="${hid?"fill:none;stroke:"+col+";stroke-width:1":"fill:"+col+";stroke:none"}"${hid?' stroke-linejoin="round"':""}/>`}
const hid2=(op,w)=>op.behind?` data-hid="1" stroke-dasharray="3.5 3" style="fill:none;stroke-width:${Math.min(1.2,w)};stroke:`:` style="fill:none;stroke-width:${f(w*100)/100};stroke:`;
function arrow2(x1,y1,x2,y2,col,op){op=op||{};const s=a2(op);let dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return "";const ux=dx/L,uy=dy/L,Lm=(K3.ARW.TAIL+1)*s.h+.5;
 if(L<Lm){if(op.exact){const z=Math.max(.2,L/Lm);s.w*=z;s.h*=z;s.hw*=z}else if(op.fix=="tip"){x1=x2-ux*Lm;y1=y2-uy*Lm}else{x2=x1+ux*Lm;y2=y1+uy*Lm}}
 const b=[x2-ux*s.h,y2-uy*s.h];col=css(col||"orange");
 return `<path data-arw="${s.c}" d="M${f(x1)} ${f(y1)}L${f(b[0])} ${f(b[1])}"${hid2(op,s.w)}${col}" stroke-linecap="round"/>`+head2([x2,y2],b,s.hw/2,col,s.c,op.behind)}
function curl2(P,col,op){op=op||{};const s=a2(op),n=P.length-1,q=P[n];let k=n-1;while(k>0&&Math.hypot(P[k][0]-q[0],P[k][1]-q[1])<s.h)k--;
 const a=P[k],b=P[k+1],da=Math.hypot(a[0]-q[0],a[1]-q[1]),db=Math.hypot(b[0]-q[0],b[1]-q[1]),t=da>s.h&&da!=db?cl((da-s.h)/(da-db),0,1):0,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 col=css(col||"orange");
 return `<path data-arw="c" d="${pdS(P.slice(0,k+1).concat([p]))}"${hid2(op,s.w)}${col}" stroke-linecap="round" stroke-linejoin="round"/>`+head2(q,p,s.hw/2,col,"c",op.behind)}
/* b405 K3 exact order, the gate (docs/REFERENCE.md "K3 exact order"): the new drawing (exact paint order, section lining only on
   cut faces) is ON for Tol Beta and owners (as v404's G404: window.TOL_BETA, or owner access), OFF for everyone else (their
   pictures stay byte-identical). Owner override, localStorage tol_k3x (its own key, never tol3): "0" today's drawing, "1" or
   unset the new drawing. K3.exact = true / false forces it (tools; null = the gate). Dev hosts only: window.TOL_K3X = 0 | 1 (the checks: TOL_INIT env in tools/check.py).
   Read at each draw, so a Settings change shows on the next redraw. */
function XMODE(){try{if(K3.exact!=null)return K3.exact?1:0;
 if(DEV&&window.TOL_K3X!=null)return String(window.TOL_K3X)=="0"?0:1;
 if(!(window.TOL_BETA||(typeof G404=="function"&&G404())))return 0;
 let v=null;try{v=localStorage.getItem("tol_k3x")}catch(e){}return v=="0"?0:1}catch(e){return 0}}
/* labs that keep today's painter's sort with exact order on (id -> reason); docs/REFERENCE.md "K3 exact order" */
const XOPT={
 bear50:"the housing is a solid block with no bore: exact order hides the bearing at turned views (needs a bored housing in the lab)",
 piston:"open half-shell cutaway: from behind, the closed far shell hides the gas (needs a real cut in the model)",
 "ph-piston":"open half-shell cutaway, as piston",
 mach32:"the aircraft is painted over the wave circles and cone lines that run through it (its zb 20); exact order draws their near halves over the fuselage and wings",
 "ph-river":"look (review 5): a river bank is the edge of a map, not a block; as slabs the banks read as floating planks and the scene fit smaller, so this lab keeps today's hatched bank lines",
 "x-drop":"the clevis tabs are modelled sunk into the beam; today's order paints them over it, exact order hides them inside it (showpiece owner)",
 "bolt":"speed: slider-sweep redraw 24.2 ms (today 15.7 ms), 1.53x, IQR 1.45-1.59; 15 pairs at 4x throttle (review 4: over 16.7 ms and over 1.3x)",
 "st-twoforce":"speed: slider-sweep redraw 18.7 ms (today 13.2 ms), 1.41x, IQR 1.38-1.46; 15 pairs at 4x throttle (review 4: over 16.7 ms and over 1.3x)",
 "st-distload":"speed: slider-sweep redraw 23.9 ms (today 17.6 ms), 1.37x, IQR 1.33-1.44; 15 pairs at 4x throttle (review 4: over 16.7 ms and over 1.3x)",
 "st-capstan":"speed: slider-sweep redraw 64.7 ms (today 47.5 ms), 1.39x, IQR 1.32-1.40; 15 pairs at 4x throttle (review 4: over 16.7 ms and over 1.3x)"};
/* fix round: 1 = the new drawing keeps the ground and support marks a lab asks to keep ({gm:1} on S.wall / S.hatch, and the labs
   that test it: st-supports, ph-river), 0 = they are left out as in phase 1. Walls that are real 3D blocks stay plain either way */
/* review 5: parts that get no word because no single place clears every label at every slider setting and view (k3words.py --write sweep); tone and outline stay */
const WNOW={"msd|fixed":"stacked picture: the wall sits on the picture's bottom edge","mo-combined|fixed":"the wall sits on the picture's bottom edge at yaw 0 and +40","gears180p|fixed":"at -40 every place touches a gear or a label","st-supports|ground":"the angle label sweeps the whole floor as the slider moves","mo-axial|fixed":"the stress label moves along the wall with P and d","st-strut|fixed":"the wall grows with d and the angle, and at +40 no place keeps one offset from either end","st-ladder|ground":"at home the only place clear of the labels is past the picture's bottom edge","mo-stepped|fixed":"the wall grows with A1 (a constant wall crossed the load label)","obracket|fixed":"the wall follows the notch depth (a constant wall crossed the r label)","cantilever|fixed":"the L label is moved by the label solver after the word is placed and lands under the word at short L"};
/*WSPOT>*/const WSPOT={"beamsec|300x180|1|fixed":{"-70":[0,3,8,4,22],"-60":[0,3,2,6,12],"-50":[0,3,2,5,22],"-40":[0,3,2,7,12],"-30":[0,3,4,7,22],"-20":[0,3,0,6,12],"-10":[0,3,0,6,12],"0":[0,3,3,7,12],"10":[0,3,3,7,12],"20":[0,1,1,0,22],"30":[0,1,0,1,12],"40":[0,3,6,7,12],"50":[0,3,6,7,22],"60":[0,3,3,7,12],"70":[0,5,6,1,22]},"firstlaw|300x150|1|fixed":{"-70":[0,5,3,4,22],"-60":[0,5,1,3,12],"-50":[0,2,4,4,12],"-40":[0,2,4,3,12],"-30":[0,5,5,4,12],"-20":[0,5,5,3,12],"-10":[0,5,0,3,12],"0":[0,1,7,4,22],"10":[0,5,2,3,12],"20":[0,0,1,4,12],"30":[0,0,1,5,12],"40":[0,0,0,3,12],"50":[0,0,1,5,12],"60":[0,0,7,4,22],"70":[0,4,5,4,12]},"mo-hollow|300x200|1|fixed":{"-70":[0,3,2,6,12],"-60":[0,3,2,6,12],"-50":[0,3,2,6,12],"-40":[0,3,2,6,12],"-30":[0,3,0,6,12],"-20":[0,3,2,5,12],"-10":[0,3,1,5,12],"0":[0,3,1,5,12],"10":[0,3,1,6,12],"20":[0,3,5,5,12],"30":[0,3,1,5,12],"40":[0,3,1,5,12],"50":[0,3,1,5,12],"60":[0,0,1,4,12],"70":[0,3,1,6,22]},"mo-indet|300x200|1|fixed":{"-70":[0,4,8,0,22],"-60":[0,4,0,0,12],"-50":[0,3,3,7,22],"-40":[0,3,3,7,12],"-30":[0,1,3,7,22],"-20":[0,1,3,7,22],"-10":[0,1,3,7,12],"0":[0,3,3,0,22],"10":[0,3,3,0,22],"20":[0,5,7,2,22],"30":[0,5,7,2,12],"40":[0,5,7,2,22],"50":[0,3,1,4,22],"60":[0,3,1,4,22],"70":[0,0,3,5,12]},"mo-stepped|300x200|1|fixed":{"-70":[0,4,3,0,22],"-60":[0,5,1,4,22],"-50":[0,5,1,4,12],"-40":[0,5,1,4,12],"-30":[0,5,1,4,12],"-20":[0,5,1,4,12],"-10":[0,3,2,5,12],"0":[0,3,2,5,12],"10":[0,3,1,5,12],"20":[0,3,3,6,12],"30":[0,3,3,6,12],"40":[0,3,1,6,12],"50":[0,3,1,5,22],"60":[0,3,1,5,22],"70":[0,0,7,4,12]},"mo-thermal|300x200|2|fixed":{"-70":[0,4,1,0,12],"-60":[1,1,1,0,22],"-50":[1,1,1,0,22],"-40":[0,5,1,3,22],"-30":[0,5,1,3,12],"-20":[1,1,1,0,22],"-10":[1,1,1,0,22],"0":[1,1,1,7,22],"10":[1,1,1,0,12],"20":[1,1,1,0,12],"30":[1,5,3,0,12],"40":[0,3,7,6,12],"50":[0,3,6,6,22],"60":[0,3,3,6,12],"70":[0,3,1,5,22]},"obracket|300x222|1|fixed":{"-70":[0,2,3,1,12],"-60":[0,4,0,7,12],"-50":[0,2,4,3,12],"-40":[0,5,1,3,12],"-30":[0,5,1,4,12],"-20":[0,5,1,3,12],"-10":[0,5,1,3,12],"0":[0,5,0,3,12],"10":[0,5,1,4,12],"20":[0,3,2,3,12],"30":[0,3,1,3,12],"40":[0,0,6,7,12],"50":[0,3,5,6,12],"60":[0,3,7,5,12],"70":[0,0,3,3,12]},"ph-expand|300x200|2|fixed":{"-70":[1,1,3,0,22],"-60":[0,5,1,5,22],"-50":[0,5,1,5,12],"-40":[0,5,1,5,12],"-30":[0,3,8,4,12],"-20":[1,1,1,0,22],"-10":[1,5,7,1,12],"0":[1,5,1,1,22],"10":[1,5,3,2,22],"20":[0,3,2,6,12],"30":[0,3,5,6,12],"40":[0,3,3,6,12],"50":[0,3,3,6,12],"60":[0,3,7,6,12],"70":[0,3,1,5,22]},"ph-impulse|300x344|1|fixed":{"-70":[0,3,2,5,22],"-60":[0,1,7,0,22],"-50":[0,1,7,0,22],"-40":[0,1,3,0,22],"-30":[0,3,3,7,22],"-20":[0,3,3,7,22],"-10":[0,3,3,7,22],"0":[0,1,3,0,22],"10":[0,1,1,7,12],"20":[0,3,3,0,22],"30":[0,5,4,0,22],"40":[0,5,4,0,22],"50":[0,5,4,0,22],"60":[0,5,3,7,22],"70":[0,5,3,7,22]},"ph-resonance|300x318|1|fixed":{"-70":[0,4,0,0,12],"-60":[0,5,0,3,12],"-50":[0,5,0,4,12],"-40":[0,5,1,3,12],"-30":[0,5,1,3,12],"-20":[0,1,7,0,22],"-10":[0,1,3,0,22],"0":[0,1,3,0,22],"10":[0,1,3,0,12],"20":[0,1,3,0,12],"30":[0,3,3,0,12],"40":[0,3,3,6,12],"50":[0,3,3,7,12],"60":[0,3,3,6,12],"70":[0,3,3,7,12]},"pinshear|300x150|1|fixed":{"-70":[0,5,3,4,22],"-60":[0,5,1,3,12],"-50":[0,2,4,4,12],"-40":[0,2,4,3,12],"-30":[0,5,5,4,12],"-20":[0,5,5,3,12],"-10":[0,5,0,3,12],"0":[0,1,7,4,22],"10":[0,5,2,3,12],"20":[0,0,1,4,12],"30":[0,0,1,5,12],"40":[0,0,0,3,12],"50":[0,0,1,5,12],"60":[0,0,7,4,22],"70":[0,4,5,4,12]},"st-fbd|300x176|2|ground":{"-70":[0,5,1,3,12],"-60":[0,5,1,3,12],"-50":[1,1,2,1,12],"-40":[0,5,7,3,22],"-30":[0,1,1,0,12],"-20":[0,1,1,0,12],"-10":[0,0,2,2,12],"0":[0,0,5,3,12],"10":[0,0,2,2,12],"20":[0,0,2,2,12],"30":[0,0,2,3,12],"40":[0,0,1,4,22],"50":[0,0,2,3,12],"60":[0,0,1,2,12],"70":[0,0,1,3,12]},"st-ladder|300x242|1|ground":{"-70":[0,1,1,2,22],"-60":[0,1,2,2,22],"-50":[0,1,2,2,22],"-40":[0,1,2,2,22],"-30":[0,5,1,2,22],"-20":[0,5,3,2,12],"-10":[0,5,1,2,12],"0":[0,0,2,2,22],"10":[0,0,1,2,22],"20":[0,0,1,2,22],"30":[0,0,1,5,12],"40":[0,0,3,4,22],"50":[0,0,3,4,22],"60":[0,0,3,4,22],"70":[0,0,3,4,22]},"st-tip|300x208|1|ground":{"-70":[0,4,0,0,12],"-60":[0,1,1,1,12],"-50":[0,1,0,2,22],"-40":[0,1,1,1,12],"-30":[0,1,2,1,12],"-20":[0,1,1,1,12],"-10":[0,1,2,2,12],"0":[0,1,1,0,12],"10":[0,1,1,0,12],"20":[0,1,0,0,12],"30":[0,3,3,6,12],"40":[0,5,1,1,12],"50":[0,5,1,1,22],"60":[0,5,3,1,12],"70":[0,5,1,1,22]},"st-vm-c|300x282|1|fixed":{"-70":[0,1,2,4,12],"-60":[0,5,0,3,12],"-50":[0,5,1,3,12],"-40":[0,5,1,3,12],"-30":[0,5,1,3,12],"-20":[0,5,1,3,12],"-10":[0,5,1,4,22],"0":[0,5,1,4,22],"10":[0,5,1,3,12],"20":[0,0,0,3,12],"30":[0,0,1,3,12],"40":[0,0,1,3,12],"50":[0,0,1,3,12],"60":[0,0,1,4,22],"70":[0,0,1,4,12]},"st-wedge|300x208|1|ground":{"-70":[0,4,2,7,22],"-60":[0,1,1,0,12],"-50":[0,5,2,5,22],"-40":[0,5,2,5,22],"-30":[0,5,2,5,22],"-20":[0,5,2,5,22],"-10":[0,5,2,5,22],"0":[0,5,2,5,22],"10":[0,5,3,1,22],"20":[0,5,3,1,22],"30":[0,5,3,2,22],"40":[0,5,3,2,12],"50":[0,5,3,1,12],"60":[0,3,1,5,22],"70":[0,0,1,3,12]}};/*<WSPOT*/   /* written by tools/k3words.py --write: "lab|picture|word" -> {yaw: [part, face, point, direction, leader]} */
const WCACHE=new Map(),WFAST=new Map();   /* WFAST: lab|word -> spot for one view + anchor outline (fast path in wword) */   /* lab|word -> the world word's last spot (part, face, point, direction, leader) */
const GROUNDMARK=0;   /* review 3: ground marks gave way to world parts (WTONE + word); 1 brings the {gm:1} hatch back */
/* world tone (new drawing): a warm neutral "concrete", mixed into the card (oklab) at the face's shade + WPC %, so it shades and
   follows the theme like any part; three candidates of chroma (hue 78), K3.WT picks one for a quick swap */
/* review 4: darker, so the world recedes behind the parts: d1-d3 are three lightness steps at chroma .010; a-c (review 3,
   brighter) stay as named candidates. Each: [chroma, dark card lit end, dark end, light card lit end, dark end] */
const WTONE={a:[.008,.52,.34,.82,.66],b:[.014,.52,.34,.82,.66],c:[.020,.52,.34,.82,.66],
   d1:[.010,.34,.24,.86,.74],d2:[.010,.37,.26,.84,.72],d3:[.010,.40,.28,.82,.70]},WH=78,WDEF="d2",WEW=1.8,WE={dark:.50,light:.76};   /* WE: world outline lightness (review 5: never brighter than the parts' outlines) */
/* each face mixes the lit end and the dark end in oklab by its shade (the same 10-30 shade parts get), so hue and chroma stay put
   and only lightness moves; the ends are CSS variables per theme (one small style, added once), so a theme switch needs no redraw */
const wcss=()=>{const r=(th)=>Object.keys(WTONE).map(k=>{const v=WTONE[k],i=th=="dark"?1:3;return `--k3w1${k}:oklch(${v[i]} ${v[0]} ${WH});--k3w0${k}:oklch(${v[i+1]} ${v[0]} ${WH})`}).join(";");
 return `:root{${r("dark")};--k3we:oklch(${WE.dark} .010 ${WH})}[data-theme=light]{${r("light")};--k3we:oklch(${WE.light} .010 ${WH})}`};
try{if(typeof document!="undefined"&&!document.getElementById("k3w")){const s=document.createElement("style");s.id="k3w";s.textContent=wcss();(document.head||document.documentElement).appendChild(s)}}catch(e){}
const wfill=pc=>{const k=WTONE[K3.WT]!=null?K3.WT:WDEF,t=Math.round(Math.max(0,Math.min(1,(pc-10)/20))*100);return `color-mix(in oklab,var(--k3w1${k}) ${t}%,var(--k3w0${k}))`};
return {xmode:XMODE,exact:null,XOPT,GROUNDMARK,scene,tf,mix,rgb,css,reg,pic,add:add3,set:setOn,on:()=>ON,OLD,NEW,VIEW,REGN,_p:null,_pid:null,_cn:0,
 /*BEST<*/BEST:{"mo-hollow":{"0":{"ex":3},"1":{"ex":3}},
  "mo-power":{"0":{"tf":0.35,"ex":6,"da":-20}},
  "mo-torsion":{"0":{"ex":2,"da":-20}},
  "mo-twist":{"0":{"tf":0.8,"ex":2}},
  "ph-inertia":{"0":{"ex":6}},
  "shaft110":{"0":{"da":20}}},/*>BEST*/
 /* day-spin: per picture, how far it may turn: [yaw limit either side of face-on, highest pitch] (deg; the scene's own o.yl / o.pl
    win). Set where the spin tour (tools/spintour.py) showed labels piling up or a part running into the plot past that angle. */
 TURN:{"st-truss":[45],"st-truss-cut":[45],"st-frame":[45],"st-beam":[45],"st-fbd":[45],"st-cut":[45],"st-distload":[45],"st-equiv":[45],
  "st-pliers":[50,30],"st-gate":[45,30],"st-inertia":[45],"st-centroid":[50,35],"st-tip":[0,30],
  "key":[50],"nozzle":[50],"resnet":[45,30],"bolt":[0,30],"slab":[45],"firstlaw":[45,30],"bottleneck":[45],"msd":[45],"beamshear":[50],"pinshear":[0,30],
  "mo-stepped":[45],"ph-pos":[35],"ph-vel":[35],"ph-acc":[35],"ph-suvat":[35],"ph-ruler":[35],"ph-impulse":[0,30],"ph-brake":[0,30],
  "cast":[45],"osc50":[45],"pt51":[45],"spec278":[45],"venturi":[45],"lift":[45],"weight278":[0,30]},
 pdS,sweepF,ranges,vrange,arrow2,curl2,
 /* b392 arrow standard: stroke, head length x width, tick class, tail rule, small-picture size, curl sweep limits (degrees) */
 /* CMAX (b399: the one switch for an open owner decision): 300 = as built, at high values the head end passes behind the part and
    is drawn dashed; about 172 = the sweep ends while the ring is still on the near side (the tail starts 90 - CIN deg before the
    nearest point), so the head is always solid in front. arrowstd on the 12 curl labs (b399): 300 clean; 172 (and 180) one miss,
    mo-power at P = 2 kW, tail 25.5 px < 27.6 (the head can no longer carry on past the shaft's outline), to fix if 172 is picked. */
 ARW:{W:2,H:11,HW:8,TW:1.4,TH:7.7,THW:5.6,TAIL:2.5,ASMALL:240,CMIN:90,CMAX:300,CFIX:240,CIN:8,CRAD:1.3,CRMAX:18,CCLR:10,CGAP:6,PAD:6,HPAD:8},   /* PAD / HPAD: px a shaft / a head keeps from a line alongside (LINE_STYLE rule B; tools/arrowstd.py measures) */
 v:{add,sub,mul,dot,cross,len,norm,lerp,perp}};
})();
