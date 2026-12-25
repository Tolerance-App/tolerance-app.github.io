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
 const vw=(!o.lock&&K3._p&&VIEW[K3._p])||{y:0,p:0};   /* {lock:true}: a flat, face-on picture that never turns (no orbit mark, no drag) */
 const yaw=((o.yaw==null?-28:o.yaw)+vw.y)*R,pit=cl((o.pitch==null?20:o.pitch)+vw.p,-10,88)*R;
 const cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 const rot=p=>{const x1=p[0]*cyw+p[2]*syw,z1=-p[0]*syw+p[2]*cyw;return [x1,p[1]*cp-z1*sp,p[1]*sp+z1*cp]};
 const view=p=>rot(sub(p,at));
 const pr=v=>{const k=D?D/Math.max(.2,D-v[2]):1;return [cx+sc*k*v[0],cy-sc*k*v[1],v[2]]};
 const P=p=>pr(view(p));
 const Lt=norm(o.light||[-.45,.8,.6]);
 const items=[],labels=[];let seq=0;
 const push=(z,s)=>items.push({z,s,i:seq++});
 /* rule 13 (docs/LINE_STYLE.md): marks drawn on top (arrows, lines/arcs with {top}) are cut where a nearer face of a
    solid covers them, in line style only. FC = the drawn faces as screen polygons with a depth plane; MK = the marks,
    drawn at body() time once every face is known. */
 const FC=[],MK=[],CY=[],GR=new Map(),GC=24;   /* CY: every S.cyl drawn so far (world ends and radii), for a curl's clearance */
 function occ(q){const N=q.length;if(N<3)return;let nx=0,ny=0,nz=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,z0=1e9,z1=-1e9;
  for(let i=0;i<N;i++){const a=q[i],b=q[(i+1)%N];nx+=(a[1]-b[1])*(a[2]+b[2]);ny+=(a[2]-b[2])*(a[0]+b[0]);nz+=(a[0]-b[0])*(a[1]+b[1]);
   x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1]);z0=Math.min(z0,a[2]);z1=Math.max(z1,a[2])}
  const nl=Math.hypot(nx,ny,nz);if(!nl||Math.abs(nz)/nl<.02)return;   /* edge-on: covers nothing */
  const c=q.reduce((s,p)=>[s[0]+p[0]/N,s[1]+p[1]/N,s[2]+p[2]/N],[0,0,0]);FC.push({q,x0,y0,x1,y1,z0,z1,c,a:nx/nz,b:ny/nz})}
 /* the grid is built only when the picture has marks (a redraw with none pays nothing more) */
 const gk=(gx,gy)=>(gx+2048)*4096+gy+2048;
 function grid(){for(const o of FC)for(let gx=Math.floor(o.x0/GC);gx<=Math.floor(o.x1/GC);gx++)for(let gy=Math.floor(o.y0/GC);gy<=Math.floor(o.y1/GC);gy++){const k=gk(gx,gy);(GR.get(k)||GR.set(k,[]).get(k)).push(o)}}
 const pip=(q,x,y)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])s=!s}return s};
 const EPS=1.5/sc;   /* a face covers a mark when nearer by more than 1.5 svg units (the gate tests 2) */
 function hid(x,y,z){const L=GR.get(gk(Math.floor(x/GC),Math.floor(y/GC)));if(!L)return false;
  for(const o of L){if(x<o.x0||x>o.x1||y<o.y0||y>o.y1)continue;const zf=cl(o.c[2]-o.a*(x-o.c[0])-o.b*(y-o.c[1]),o.z0,o.z1);if(zf>z+EPS&&pip(o.q,x,y))return true}return false}
 /* a screen polyline [[x,y,depth],…] -> runs [{h, pts}] of visible / covered stretches (sampled every 1 px; a visible stretch
    under 3 px between covered ones is covered too, so a mark doesn't flicker) */
 function runs(q){const D=[],H=[];
  for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])));
   const h=k=>{const m=lerp(a,b,(k+.5)/n);return hid(m[0],m[1],m[2])},seg=new Array(n);
   /* test every 4th 1-px sample, and each sample between two that differ (the same as testing all of them, except
      for a face under 4 px across that sits between two equal samples) */
   for(let k=0;k<n;k+=4)seg[k]=h(k);if(seg[n-1]===undefined)seg[n-1]=h(n-1);
   for(let k=0;k<n-1;k+=4){const e=Math.min(k+4,n-1);if(seg[k]===seg[e])for(let j=k+1;j<e;j++)seg[j]=seg[k];else for(let j=k+1;j<e;j++)seg[j]=h(j)}
   for(let k=0;k<n;k++){D.push({p:lerp(a,b,k/n),o:k==0});H.push(seg[k])}}
  D.push({p:q[q.length-1],o:true});
  const sl=i=>Math.hypot(D[i+1].p[0]-D[i].p[0],D[i+1].p[1]-D[i].p[1]);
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
 const HDASH="3 2.5",ADASH="3.5 3";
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
  for(const m of MK){let md=K3.hide===false?"show":m.op.behind||(m.op.grp&&G[m.op.grp]?"dash":m.auto);if(md=="none")md="hide";   /* K3.hide=false: the check's self-test (draw every mark whole) */
   const da=m.dash?` stroke-dasharray="${m.dash}"`:"",dm=` data-m="${m.id}"`+(m.arw?` data-arw="${m.arw.cls}" data-cov="${f(m.cov)}"${m.op.behind?` data-bh="${m.op.behind}"`:""}`:""),cap=m.R.some(r=>r.h)&&md!="show"?"butt":"round";let s="";   /* a cut mark ends flat at the silhouette (a round cap pokes 1 px over the solid) */
   for(const r of m.R){if(r.pts.length<2)continue;
    if(!r.h||md=="show")s+=`<path${dm} d="${pd(r.pts)}" style="fill:none;stroke:${m.c};stroke-width:${m.w}" stroke-linecap="${cap}" stroke-linejoin="round"${da}/>`;
    else if(md=="dash"&&!r.skip)s+=`<path${dm} data-hid="1" d="${pd(r.pts)}" style="fill:none;stroke:${m.c};stroke-width:${m.arw?Math.min(m.w,1.2):Math.max(.9,m.w*.5)}" stroke-dasharray="${m.arw?ADASH:HDASH}"/>`}
   if(m.head){if(!m.hh||md=="show")s+=`<path${dm} d="${m.head.d}" style="fill:${m.c};stroke:none"/>`;
    else if(md=="dash")s+=`<path${dm} data-hid="1" d="${m.head.d}" style="fill:none;stroke:${m.c};stroke-width:1" stroke-linejoin="round"/>`}
   out.push({z:1e9,s,i:m.i})}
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
 let SOL=null;const LtV=rot(Lt),sb=()=>{if(LN)SOL=[]},se=()=>{if(LN&&SOL){fin(SOL);SOL=null}};
 const kq=v=>v.map(x=>Math.round(x*1e4)).join(",");
 function fin(F){const E={};F.forEach((F1,i)=>{const N=F1.vp.length;for(let k=0;k<N;k++){const a=kq(F1.vp[k]),b=kq(F1.vp[(k+1)%N]),key=a<b?a+"|"+b:b+"|"+a;(E[key]=E[key]||[]).push(i)}});
  F.forEach((F1,i)=>{if(F1.cull)return;const N=F1.noe?0:F1.vp.length;let d="";
   for(let k=0;k<N;k++){const a=F1.vp[k],b=F1.vp[(k+1)%N],ka=kq(a),kb=kq(b),sh=E[ka<kb?ka+"|"+kb:kb+"|"+ka].filter(j=>j!=i);
    const real=!sh.length||sh.some(j=>F[j].cull||(!(F1.cg&&F[j].cg===F1.cg)&&dot(F[j].n,F1.n)<.883));
    if(real){const p=pr(a),q=pr(b);d+="M"+f(p[0])+" "+f(p[1])+"L"+f(q[0])+" "+f(q[1])}}
   push(F1.z,F1.s+(d?`<path d="${d}" style="fill:none;stroke:${F1.ec};stroke-width:${F1.ew}" stroke-linecap="round"/>`:""))})}

 /* one lit face. out = outward direction (world) for faces of a closed solid; closed solids drop faces turned away */
 function face(pts,m,out,closed,col,cv){m=m||{};const vp=pts.map(view),n0=[0,0,0],c=[0,0,0],N=vp.length;
  for(let i=0;i<N;i++){const a=vp[i],b=vp[(i+1)%N];n0[0]+=(a[1]-b[1])*(a[2]+b[2]);n0[1]+=(a[2]-b[2])*(a[0]+b[0]);n0[2]+=(a[0]-b[0])*(a[1]+b[1]);c[0]+=a[0]/N;c[1]+=a[1]/N;c[2]+=a[2]/N}
  let n=norm(n0);if(out&&dot(n,rot(out))<0)n=mul(n,-1);
  const eye=D?norm([-c[0],-c[1],D-c[2]]):[0,0,1],see=m.a!=null&&m.a<1;
  if(LN){if(dot(n,eye)<0){if(closed&&out){if(SOL)SOL.push({vp,n,cull:1});return}n=mul(n,-1)}
   const C=css(col||m.c||"steel"),q=dot(n,LtV),pc=m.role!=null?m.role:cv?(q>.8?30:q>.5?26:q>.22?21:q>-.05?18:q>-.35?14:10):q>.62?30:q>.22?21:q>-.2?18:10,fl=m._fill||`color-mix(in srgb,${C} ${pc}%,var(--s1))`;
   const ps=vp.map(v=>{const q2=pr(v);return f(q2[0])+","+f(q2[1])}).join(" ");
   if(K3._rec)K3._rec(ps,vp.map(v=>{const q2=pr(v);return [q2[0],q2[1],v[2]]}),0,vp);
   occ(vp.map(pr));
   const s=`<polygon${m.dp?` data-part="${m.dp}"`:""}${m.ds?` data-sup="${m.ds}"`:""} points="${ps}" style="fill:${fl};stroke:${fl};stroke-width:.6"/>`;
   const rec={vp,n,cg:cv||0,noe:!!m._fill,z:c[2]+(m.zb||0),s,ec:m.edge&&m.edge!==true?css(m.edge):C,ew:m.ew||1};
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
  poly(pts,m){sb();face(dens(pts.map(TP(m)),true),m);se();return S},
  box(c,s,m){sb();const t=TP(m),tv=TV(m),h=mul(s,.5),q=(i,j,k)=>t([c[0]+i*h[0],c[1]+j*h[1],c[2]+k*h[2]]);
   [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]].forEach(([ax,sg])=>{const a=(ax+1)%3,b=(ax+2)%3,k=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const e=[0,0,0];e[ax]=sg;e[a]=u;e[b]=v;return q(e[0],e[1],e[2])});
    const od=[0,0,0];od[ax]=sg;face(k,m,tv(od),true)});se();return S},
  cyl(a,b,r,m,op){sb();op=op||{};const t=TP(m);a=t(a);b=t(b);CY.push({a,b,r,r2:op.r2==null?r:op.r2});const u=norm(sub(b,a)),e1=perp(u),e2=cross(u,e1),r2=op.r2==null?r:op.r2,n=op.hex?(op.n||6):RND(op.n||22,Math.max(r,r2));if(!op.hex)SEG("cyl",Math.max(r,r2),2*Math.PI/n);
   const ring=(c,rr,i)=>{const th=i/n*2*Math.PI;return add(c,add(mul(e1,rr*Math.cos(th)),mul(e2,rr*Math.sin(th))))};
   for(let i=0;i<n;i++){const th=(i+.5)/n*2*Math.PI,od=add(mul(e1,Math.cos(th)),mul(e2,Math.sin(th)));
    face(r2>1e-6?[ring(a,r,i),ring(a,r,i+1),ring(b,r2,i+1),ring(b,r2,i)]:[ring(a,r,i),ring(a,r,i+1),b],m,od,true,null,!op.hex)}
   if(op.caps!==false){const A=[],B=[];for(let i=0;i<n;i++){A.push(ring(a,r,i));B.push(ring(b,r2,i))}
    face(A,m,mul(u,-1),true);if(r2>1e-6)face(B,m,u,true)}se();return S},
  sphere(c,r,m,n){sb();m=m||{};const t=TP(m);c=t(c);n=RND(n||14,r,8,16,.6);const k=Math.max(LN?4:6,n>>1);
   if(LN&&NEWK){/* b386: one smooth ball (see RND above). The shade's id is a hash of what it draws, so a redraw gives the same svg. */
    const q0=P(c),R=Math.abs(r)*sc,C=css(m.c||"steel"),fx=q0[0]+R*.5*LtV[0],fy=q0[1]-R*.5*LtV[1],ew=m.ew||1,ec=m.edge&&m.edge!==true?css(m.edge):C;
    const st=m.role!=null?[[0,m.role],[1,m.role]]:[[0,30],[.3,26],[.55,21],[.76,18],[.9,14],[1,11]];
    let h=5381;for(const ch of [W,H,f(q0[0]),f(q0[1]),f(R),C,m.role,f(fx),f(fy)].join("|"))h=(h*33+ch.charCodeAt(0))>>>0;const id="k3b"+h.toString(36);
    push(q0[2]-1e-6+(m.zb||0),`<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f(q0[0])}" cy="${f(q0[1])}" r="${f(R)}" fx="${f(fx)}" fy="${f(fy)}">${st.map(([o,p])=>`<stop offset="${o}" style="stop-color:color-mix(in srgb,${C} ${p}%,var(--s1))"/>`).join("")}</radialGradient></defs>`+
     `<circle cx="${f(q0[0])}" cy="${f(q0[1])}" r="${f(R)}" style="fill:url(#${id});stroke:none"/><circle cx="${f(q0[0])}" cy="${f(q0[1])}" r="${f(R+ew/2)}" style="fill:none;stroke:${ec};stroke-width:${ew}"/>`);
    m=Object.assign({},m,{_fill:`url(#${id})`});SEG("sphere",r,0,1)}
   else SEG("sphere",r,Math.max(2*Math.PI/n,Math.PI/k));
   const pt=(i,j)=>{const th=i/n*2*Math.PI,ph=j/k*Math.PI;return add(c,[r*Math.sin(ph)*Math.cos(th),r*Math.cos(ph),r*Math.sin(ph)*Math.sin(th)])};
   for(let j=0;j<k;j++)for(let i=0;i<n;i++){const q=j==0?[pt(i,0),pt(i,1),pt(i+1,1)]:j==k-1?[pt(i,j),pt(i,j+1),pt(i+1,j)]:[pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)];
    face(q,m,sub(pt(i+.5,j+.5),c),true,null,1)}se();return S},
  extrude(p2,d,m){sb();p2=dens(p2.map(q=>[q[0],q[1],0]),true).map(q=>[q[0],q[1]]);const t=TP(m),tv=TV(m);let ar=0;const N=p2.length;for(let i=0;i<N;i++){const a=p2[i],b=p2[(i+1)%N];ar+=a[0]*b[1]-b[0]*a[1]}
   const pp=ar<0?p2.slice().reverse():p2,h=d/2;
   for(let i=0;i<N;i++){const a=pp[i],b=pp[(i+1)%N];face([t([a[0],a[1],-h]),t([b[0],b[1],-h]),t([b[0],b[1],h]),t([a[0],a[1],h])],m,tv([b[1]-a[1],a[0]-b[0],0]),true)}
   face(pp.map(q=>t([q[0],q[1],h])),m,tv([0,0,1]),true);face(pp.map(q=>t([q[0],q[1],-h])),m,tv([0,0,-1]),true);se();return S},
  revolve(pf,m,n){sb();const t=TP(m),tv=TV(m);n=RND(n||24,Math.max(...pf.map(q=>q[0])));SEG("revolve",Math.max(...pf.map(q=>q[0])),2*Math.PI/n);const pt=(q,i)=>{const th=i/n*2*Math.PI;return [q[0]*Math.cos(th),q[1],q[0]*Math.sin(th)]};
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
   if(LN&&op&&op.top){mark(q,css(c||"mu"),w||1.5,dash,op);return S}

   push(z,`<path d="${pd(q)}" style="fill:none;stroke:${css(c||"mu")};stroke-width:${w||1.5}" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:""}/>`);return S},
  arrow(a,b,c,op){op=op||{};const p=P(a),q=P(b),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);if(L<2)return S;
   const ux=dx/L,uy=dy/L,w=op.w||(LN?2.6:2.4),h=Math.min(op.head||9,L*.6),bx=q[0]-ux*h,by=q[1]-uy*h,col=css(c||"orange");
   if(LN){MK.push({id:MK.length,arw:Object.assign({p,q},acls(op)),q:[p,q],c:col,op,i:seq++});return S}   /* b392: one standard; op.w / op.head are ignored in line style */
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
   out.push(`<text x="${f(x)}" y="${f(y)}" text-anchor="${op.a||"middle"}"${op.cls?` class="${op.cls}"`:""} style="${op.c?`fill:${css(op.c)};`:""}font-size:${op.fs||11}px;${op.mono?"font-family:'JetBrains Mono',monospace;":""}${op.w?`font-weight:${op.w};`:""}stroke:none">${s}</text>`);return out.join("")},
  body(){const all=items.concat(marks()).sort((a,b)=>a.z-b.z||a.i-b.i);return `<g stroke="none" stroke-linejoin="round">${all.map(i=>i.s).join("")}</g>${labels.map(l=>S._label(l.q,l.s,l.op,l.mv)).join("")}`},
  svg(extra){return `<svg viewBox="0 0 ${W} ${H}" data-k3="1"${o.lock?' data-lock="1"':""}${o.nt||K3.nt?' data-nt="1"':""} style="touch-action:pan-y">${S.body()}${extra||""}${o.lock?"":`<path d="M${W-19} ${H-9}a6 6 0 1 1 9 -3m0 -4v4h-4" style="fill:none;stroke:var(--mu);stroke-width:1.2;opacity:.55"/>`}</svg>`}};
 return S}

/* ---------- drag to turn ---------- */
let drag=null,rq=0;
function redraw(p){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;try{if(typeof demoU=="function")demoU(p)}catch(e){}})}
try{if(typeof demoU=="function"){const _du=demoU;demoU=function(p){const q=K3._p;K3._p=p;try{return _du.apply(this,arguments)}finally{K3._p=q}}}}catch(e){}
function boxOf(e){const s=e.target&&e.target.closest&&e.target.closest("svg[data-k3]");return s&&!s.dataset.lock&&s.closest(".demo[data-p]")}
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
  e.run=function(v){const q=K3._cur;K3._cur=id;try{return run.apply(e,arguments)}catch(x){if(DEV)console.warn("K3 "+id+": "+x.message);return old.run.apply(old,arguments)}finally{K3._cur=q}};   /* b392: K3._cur also for converted pictures (S.curl reads the lab's slider limits) */
  e.run.p121=1;   /* a 3D entry draws its own picture: v121 must never stack a 2D one on it */
  OLD[id]=old;NEW[id]=e;if(DEV)DEMOS[id+"@3d"]=e;if(ON)DEMOS[id]=e}catch(x){if(DEV)console.warn("K3.reg "+id+": "+x.message)}}
/* pic(id, (v, r) => svg): keep everything the old demo does (sliders, readouts, numbers) and replace only its
   picture. r is the old run(v) result, so the old numbers are right there. Return "" to keep the old picture. */
function pic(id,draw){reg(id,old=>Object.assign({},old,{run(v){K3._cn=0;K3._pid=id;const r=old.run.apply(old,arguments),s=draw(v,r,old,arguments[1]);if(s)r.svg=s;return r}}))}
/* a brand new demo (no 2D twin): registered always, like any DEMOS entry */
function add3(id,e){try{e.k3=1;const r0=e.run;if(typeof r0=="function"&&!r0.cur386){e.run=function(){const q=K3._cur;K3._cur=id;try{return r0.apply(this,arguments)}finally{K3._cur=q}};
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
return {scene,tf,mix,rgb,css,reg,pic,add:add3,set:setOn,on:()=>ON,OLD,NEW,VIEW,REGN,_p:null,_pid:null,_cn:0,
 /*BEST<*/BEST:{"mo-hollow":{"0":{"ex":3},"1":{"ex":3}},
  "mo-power":{"0":{"tf":0.35,"ex":6,"da":-20}},
  "mo-torsion":{"0":{"ex":2,"da":-20}},
  "mo-twist":{"0":{"tf":0.8,"ex":2}},
  "ph-inertia":{"0":{"ex":6}},
  "shaft110":{"0":{"da":20}}},/*>BEST*/
 pdS,sweepF,ranges,vrange,arrow2,curl2,
 /* b392 arrow standard: stroke, head length x width, tick class, tail rule, small-picture size, curl sweep limits (degrees) */
 /* CMAX (b399: the one switch for an open owner decision): 300 = as built, at high values the head end passes behind the part and
    is drawn dashed; about 172 = the sweep ends while the ring is still on the near side (the tail starts 90 - CIN deg before the
    nearest point), so the head is always solid in front. arrowstd on the 12 curl labs (b399): 300 clean; 172 (and 180) one miss,
    mo-power at P = 2 kW, tail 25.5 px < 27.6 (the head can no longer carry on past the shaft's outline), to fix if 172 is picked. */
 ARW:{W:2,H:11,HW:8,TW:1.4,TH:7.7,THW:5.6,TAIL:2.5,ASMALL:240,CMIN:90,CMAX:300,CFIX:240,CIN:8,CRAD:1.3,CRMAX:18,CCLR:10,CGAP:6,PAD:6,HPAD:8},   /* PAD / HPAD: px a shaft / a head keeps from a line alongside (LINE_STYLE rule B; tools/arrowstd.py measures) */
 v:{add,sub,mul,dot,cross,len,norm,lerp,perp}};
})();
