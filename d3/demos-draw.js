/* d3/demos-draw.js: line-style pictures, wave 5 (2026-12-13). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   Demos: gears, mmc, read210v, read210s, read210t, read210h
   gears     Spur pair on shafts in bearings (gsWheel, copied from d3/demos-mech.js): steel driver, blue driven gear. An orange
             mark on each top face steps round with the teeth, so the bigger gear is seen to turn slower.
   Helpers here (could move to the kit): gsWheel/gsBuild (spur wheels on S3D317). */
(function(){
"use strict";
if(typeof K3!="object")return;
const R=Math.PI/180,TAU=2*Math.PI,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fx=(x,d)=>(+x).toFixed(d==null?1:d);
const sgn=v=>typeof sig=="function"?sig(v):String(Math.round(v*100)/100);
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${fx(x)}" y="${fx(y)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;
const J=(id,k)=>{try{K3.NEW[id].joints=k}catch(e){}};

/* ================= gears: spur pair (S3D317, as gears180s in d3/demos-mech.js) ================= */
const PA=20*R,inv=a=>Math.tan(a)-a;
function fitGears(xs,rr,hh,W){const xa=Math.min(...xs.map((x,i)=>x-rr[i])),xb=Math.max(...xs.map((x,i)=>x+rr[i])),Dz=2*Math.max(...rr),yaw=-12,pit=40;
 const s=Math.min(.97*W/((xb-xa)*Math.cos(yaw*R)+Dz*Math.sin(-yaw*R)),150/(Dz*Math.sin(pit*R)+hh*Math.cos(pit*R)));
 return {s,at:[(xa+xb)/2,0,0],yaw,pitch:pit}}
/* one wheel's faces (axis = z, up): per tooth the two flanks, the tip land and a root strip; back walls are never built */
function gsWheel(C,cx,N,m,ph,fw){
 const V=C.V,dotp=S3D317.dot,face=S3D317.face,facing=S3D317.facing,rp=m*N/2,rb=rp*Math.cos(PA),ra=rp+m,rf=rp-1.25*m,half=Math.PI/(2*N)-.05*m/rp,i0=inv(PA);
 const psi=rho=>Math.max(.001,half+i0-inv(Math.acos(Math.min(1,rb/rho)))),r0=Math.max(rb,rf+.01),K=N<16?4:3,rh=[rf,r0];for(let j=1;j<=K;j++)rh.push(r0+(ra-r0)*j/K);
 const hz=fw/2,P=(rho,a,z)=>[cx+rho*Math.cos(a),rho*Math.sin(a),z],Lt=[-.45,-.55,.7],ps0=psi(r0),psA=rh.map((r,j)=>psi(j?r:r0)),pst=psi(ra);
 const role=f=>{const d=dotp(f.n,Lt);return d>.3?"pl":d<-.3?"pd":"pb"},seen=f=>facing(C,f)>0;
 /* a wall is built only if it faces the viewer and is at least 0.35 px wide on screen (thinner slivers only confuse the paint order) */
 const ce=Math.hypot(V[0],V[1])||1,sw=(a,b,mx,my)=>{let nx=b[1]-a[1],ny=a[0]-b[0];if(nx*(mx-cx)+ny*my<0){nx=-nx;ny=-ny}return (nx*V[0]+ny*V[1])*C.k/ce>.35};
 const pcs=[];
 const wall=(pr,k)=>{const T=pr.map(([rho,a])=>P(rho,a,hz)),B=pr.map(([rho,a])=>P(rho,a,-hz)),f=face([...T,...B.slice().reverse()],null,"");f.cls=k||role(f);
  f.e=k=="ph"?[B]:[[T[0],B[0]],[T[T.length-1],B[B.length-1]],B];return f};
 const xy=(rho,a)=>[cx+rho*Math.cos(a),rho*Math.sin(a)];
 for(let i=0;i<N;i++){const c=ph*R+TAU*i/N,cn=c+TAU/N,cm=P(rp,c,0),F=[];
  const flank=sg=>{const pr=rh.map((rho,j)=>[rho,c+sg*psA[j]]),a=xy(pr[0][0],pr[0][1]),b=xy(pr[K+1][0],pr[K+1][1]);if(sw(a,b,(a[0]+b[0])/2,(a[1]+b[1])/2))F.push(wall(pr))};
  flank(-1);flank(1);
  const ta=xy(ra,c-pst),tb=xy(ra,c+pst);if(sw(ta,tb,(ta[0]+tb[0])/2,(ta[1]+tb[1])/2))F.push(wall([[ra,c-pst],[ra,c+pst]],"pt"));
  if(F.length)pcs.push({F,z:dotp(cm,V)});
  const ca=c+ps0,cb=cn-ps0,cmid=c+Math.PI/N,ra2=xy(rf,ca),rb2=xy(rf,cb);
  if(sw(ra2,rb2,(ra2[0]+rb2[0])/2,(ra2[1]+rb2[1])/2))pcs.push({F:[wall([[rf,ca],[rf,cmid],[rf,cb]],"ph")],z:dotp(P(rf,cmid,0),V),root:1})}
 const cap=z=>{const pts=[];for(let i=0;i<N;i++){const c=ph*R+TAU*i/N;
   for(let j=0;j<rh.length;j++)pts.push(P(rh[j],c-psA[j],z));
   pts.push(P(ra,c-pst,z));pts.push(P(ra,c+pst,z));for(let j=rh.length-1;j>=0;j--)pts.push(P(rh[j],c+psA[j],z));
   pts.push(P(rf,c+Math.PI/N,z))}
  const f=face(pts,[cx,0,0],"pm");f.per=2*rh.length+3;return f};
 return {pcs,cap,seen,hz}}

let GSNM=0;   /* set by the depth hook: every face as its own path, so the check can match recorded faces */
/* the pair as SVG: body = teeth and top faces (what turns), hard = hub rings, shafts and bearings (drawn once, over every frame).
   marks[j] = SVG painted on wheel j's top face, under its shaft (so the shaft hides it as it passes behind) */
function gsBuild(ns,xs,phs,m,fw,marks){
 const rr=ns.map(n=>(n/2+1)*m),F=fitGears(xs,rr,fw+8*m,282),k=F.s;
 const C=S3D317.cam({az:F.yaw,el:F.pitch,scale:k,ox:0,oy:0}),pm=[F.at[0],0,0];C.ox=150-k*S3D317.dot(pm,C.R);C.oy=98+k*S3D317.dot(pm,C.U);
 const V=C.V,nm=ns.map((_,j)=>"g"+j),pp=C.pp;
 const ringAt=(cx,z,rho,cls,at)=>{const o=[];for(let q=0;q<32;q++){const t=q/32*TAU;o.push([cx+rho*Math.cos(t),rho*Math.sin(t),z])}return `<path class="${cls}"${at||""} d="${C.path(o)}"/>`};
 /* bearing ring the shaft passes through: far half first, then the shaft piece, then the near half */
 const brg=(cx,z,rho,sh,part)=>{const arc=sg=>{const o=[];for(let q=0;q<=32;q++){const t=q/32*TAU,p=[cx+rho*Math.cos(t),rho*Math.sin(t),z];if(sg*((p[0]-cx)*V[0]+p[1]*V[1])>=-1e-9)o.push(p)}
   const j=o.findIndex((p,q)=>q&&Math.hypot(p[0]-o[q-1][0],p[1]-o[q-1][1])>rho*.3),L=j>0?[...o.slice(j),...o.slice(1,j)]:o;
   return `<path class="rg" data-sup="bearing:${part}" d="M${L.map(pp).join("L")}"/>`};return arc(-1)+sh+arc(1)};
 const band=(cx,z0,z1,rs,part)=>{const pl=[cx-rs*C.R[0],-rs*C.R[1]],pr=[cx+rs*C.R[0],rs*C.R[1]];
  return `<path class="sh" data-part="${part}" d="${C.path([[pl[0],pl[1],z0],[pr[0],pr[1],z0],[pr[0],pr[1],z1],[pl[0],pl[1],z1]])}"/>`};
 const order=ns.map((_,j)=>j).sort((a,b)=>S3D317.dot([xs[a],0,0],V)-S3D317.dot([xs[b],0,0],V));
 const G=ns.map((n,j)=>gsWheel(C,xs[j],n,m,phs[j],fw)),rsj=ns.map(n=>Math.min(2.4*m,Math.max(.8*m,n*m/2*.14))),ztj=rsj.map(r=>fw/2+3.4*r);
 const dn=j=>j==0?"g1":nm[j-1],att=j=>` data-part="${nm[j]}" data-sup="contact:${dn(j)}"`;
 const ol=ns.map(()=>[]),CH=7;   /* outlines in short stroked paths (one long outline is slow in the app's label halo pass) */
 const flush=(L,e)=>{const o=L.length&&L[L.length-1];if(o&&o.n<CH){o.d+=e;o.n++}else L.push({d:e,n:1})};
 const draw=(f,j)=>{if(f.e&&f.e.length)flush(ol[j],f.e.map(L=>"M"+L.map(pp).join("L")).join(""));return `<path class="${f.cls}"${att(j)} d="${C.path(f.pts)}"/>`};
 const rim=f=>{let o="";for(let i=0;i<f.pts.length;i+=f.per*4){const q=f.pts.slice(i,Math.min(f.pts.length,i+f.per*4)+1);if(i+f.per*4>=f.pts.length)q.push(f.pts[0]);o+=`<path class="ke" d="M${q.map(pp).join("L")}"/>`}return o};
 let top="",hard="";const walls=[];
 order.forEach(j=>G[j].pcs.forEach(p=>walls.push({z:p.z,j,p})));
 walls.sort((a,b)=>a.z-b.z);
 /* consecutive faces with the same tint (pt = pl = 30, ph = pd = 10) go into one path, which halves the path count */
 const grp={pt:"pl",ph:"pd"};let wl="",cur=null;const fin=()=>{if(cur)wl+=`<path class="${cur.c} gc${cur.j}"${att(cur.j)} d="${cur.d}"/>`;cur=null};
 const emit=(f,j)=>{if(f.e&&f.e.length)flush(ol[j],f.e.map(L=>"M"+L.map(pp).join("L")).join(""));
  if(GSNM){fin();wl+=`<path class="${f.cls} gc${j}"${att(j)} d="${C.path(f.pts)}"/>`;return}
  const c=grp[f.cls]||f.cls;if(cur&&cur.c==c&&cur.j==j)cur.d+=C.path(f.pts);else{fin();cur={c,j,d:C.path(f.pts)}}};
 walls.forEach(w=>{const j=w.j,L=w.p.root?w.p.F:S3D317.sort(C,w.p.F.slice(0,2)).concat(w.p.F.slice(2));L.forEach(f=>emit(f,j))});fin();
 order.forEach(j=>{const cx=xs[j],rs=rsj[j],g=G[j],capT=g.cap(g.hz);
  top+=`<g class="gc${j}">`+ol[j].map(o=>`<path class="k" d="${o.d}"/>`).join("")+(g.seen(capT)?draw(capT,j)+rim(capT):"")+`</g>`;
  hard+=`<g class="gc${j}">`+ringAt(cx,g.hz,rs*1.55,"hb")+(marks&&marks[j]||"")+
   brg(cx,ztj[j]-2*rs,rs*1.9,band(cx,g.hz,ztj[j],rs,nm[j])+ringAt(cx,ztj[j],rs,"sd",` data-part="${nm[j]}"`),nm[j])+`</g>`});
 return {C,F,k,body:wl+top,hard,nm,ztj,rsj,V,pp}}
const GSCOL={blue:"var(--blue)",steel:"#93a0b5",orange:"var(--orange)"};
function gsCss(cols){const mix=p=>`color-mix(in srgb,var(--gc) ${p}%,var(--s1))`,tint={pb:21,pl:30,pd:10,pt:30,ph:10,pm:18,hb:10,hc:24};
 return `<style>.gdx path{stroke-linejoin:round;stroke-linecap:round}`+cols.map((c,j)=>`.gdx .gc${j}{--gc:${GSCOL[c]}}`).join("")+Object.entries(tint).map(([c,p])=>`.gdx .${c}{fill:${mix(p)};stroke:none}`).join("")+
  `.gdx path.k{fill:none;stroke:var(--gc);stroke-width:1}.gdx path.ke{fill:none;stroke:var(--gc);stroke-width:1.2}.gdx .hb,.gdx .hc{stroke:var(--gc);stroke-width:1}`+
  `.gdx .sh{fill:color-mix(in srgb,var(--mu) 26%,var(--s1));stroke:var(--mu);stroke-width:.9}.gdx .sd{fill:color-mix(in srgb,var(--mu) 14%,var(--s1));stroke:var(--mu);stroke-width:.9}.gdx .rg{fill:none;stroke:var(--mu);stroke-width:1.6;opacity:.8}</style>`}

/* the turning pair: NF frames over one tooth pitch (each wheel advances exactly one tooth, so the loop is seamless), switched with a
   discrete SMIL `display` animation. The orange mark on each wheel steps with the frames over a whole turn (N x NF places), so its
   speed is the wheel's speed. Reduced motion or a still check (v.still, v.ph) draws one frame. Cached by geometry. */
const GDF={k:null,r:null};
function gdFlip(n1,n2,v){
 const m=1,fw=7,ns=[n1,n2],xs=[0,(n1+n2)/2],phs=[0,180+180/n2],dirs=[-1,1];
 const mo=!(typeof RM180=="function"&&RM180())&&!v.still,NF=cl(Math.floor(330/(n1+n2)),3,8),ph=v.ph||0,ck=[n1,n2,mo,ph,GSNM].join("|");
 if(GDF.k==ck)return GDF.r;
 const fr=k=>gsBuild(ns,xs,phs.map((p0,j)=>p0+dirs[j]*k/NF*360/ns[j]),m,fw,mk);
 /* mark positions: a probe build gives the camera, then each wheel's mark circle (dur/begin are filled in per redraw: @D0, @D1) */
 const B0=gsBuild(ns,xs,phs,m,fw,null),C=B0.C,rsj=B0.rsj;
 const at=(j,a)=>{const rd=(1.55*rsj[j]+ns[j]/2-1.25)/2+.1,p=[xs[j]+rd*Math.cos(a),rd*Math.sin(a),fw/2];return [C.x(p),C.y(p)]};
 const mk=ns.map((N,j)=>{const a0=(phs[j]+dirs[j]*ph*360/N)*R,p0=at(j,a0);let an="";
  if(mo){const n=N*NF,xv=[],yv=[];for(let q=0;q<n;q++){const p=at(j,a0+dirs[j]*q/n*TAU);xv.push(fx(p[0]));yv.push(fx(p[1]))}
   an=`<animate attributeName="cx" values="${xv.join(";")}" calcMode="discrete" dur="@D${j}s" repeatCount="indefinite"/><animate attributeName="cy" values="${yv.join(";")}" calcMode="discrete" dur="@D${j}s" repeatCount="indefinite"/>`}
  return `<circle class="mk" cx="${fx(p0[0])}" cy="${fx(p0[1])}" r="2.6">${an}</circle>`});
 let B,body="";
 if(!mo){B=gsBuild(ns,xs,phs.map((p0,j)=>p0+dirs[j]*ph*360/ns[j]),m,fw,mk);body=B.body+B.hard}
 else{for(let k=0;k<NF;k++){const b=fr(k);if(!B)B=b;
   const kt=k?`0;${(k/NF).toFixed(4)};${((k+1)/NF).toFixed(4)};1`:`0;${(1/NF).toFixed(4)};1`,vals=k?"none;inline;none;none":"inline;none;none";
   body+=`<g display="${k?"none":"inline"}"><animate attributeName="display" values="${vals}" keyTimes="${kt}" calcMode="discrete" dur="@DTs" repeatCount="indefinite"/>${b.body}</g>`}
  body+=B.hard}
 return GDF.k=ck,GDF.r={B,body,mo,NF,xs,ns,fw}}

K3.pic("gears",v=>{const n1=Math.round(v.n1),n2=Math.round(v.n2),w=+v.w,FL=gdFlip(n1,n2,v),{B,NF,xs,ns,fw}=FL,{C,ztj}=B,f1=t=>t.toFixed(1);
 /* real time per tooth = 60/(w n1) s; never faster than 31 ms a frame, so fast pairs are shown slowed by `slow` */
 const Tt=60/(w*n1),slow=Math.max(1,NF*.031/Tt),DT=Tt*slow;
 const body=FL.body.replace(/@DT/g,DT.toFixed(4)).replace(/@D0/g,(DT*n1).toFixed(4)).replace(/@D1/g,(DT*n2).toFixed(4));
 /* b392 curl clearance: the curl floats just above the shaft top and runs round the back of the shaft (left, far side, right); its
    open third faces the viewer, where the old one ran along the bearing ring. Radius: at least the shaft's + 10 px on screen. */
 const crad=(rad,rs)=>Math.max(rad,rs*1.3,rs+10/B.k)+2/B.k;   /* b399: +2 px: the b392 rings sat 4.8 to 5.3 px from the hub edges (rule 6) */
 const CUE={};
 const arc=(cx,rad,col,cw,zz,j)=>{rad=crad(rad,B.rsj[j]);const pts=[],a0=cw?210:330,sw=cw?-240:240,zc=zz+1.2;   /* b374: z is up here and the view is from above, so the angle growing is counter-clockwise on screen; clockwise = the angle falling. Before b374 both arrows pointed against the wheels and the ↻ ↺ labels. */
  /* b399: a wheel too small for the hub curl gets a short rotation cue just outside its tip circle on the far side (as gears180s) */
  const A=K3.ARW,rt=ns[j]/2-1.25;if(rad+A.CGAP/B.k>rt||C.y([cx,rad,zc])<C.y([cx,rt,fw/2])+A.CGAP){   /* the ring floats above the face: test its far side on screen too */const fs=Math.max(.3,Math.abs(C.y([cx,0,fw/2])-C.y([cx,1,fw/2]))/B.k),R0=ns[j]/2+1+(A.CCLR+2)/(B.k*fs),h=Math.min(70,Math.max(35,(A.H*(A.TAIL+1)+6)/(R0*B.k)*90/Math.PI));CUE[j]=R0;
   const a0c=90+(j==0?25:-25);   /* centred 25° away from the mesh, so two cues' heads don't meet over it */
   for(let q=0;q<=24;q++){const a=(a0c+(cw?h:-h)-(cw?2*h:-2*h)*q/24)*R;pts.push([cx+R0*Math.cos(a),R0*Math.sin(a),fw/2])}
   /* b401: the cue says which wheel it is about (centre and the two screen radii of its circle), for tools/arrowdir.py: a short arc
       seen at an angle has no sure centre, and beside a bigger wheel the check read that wheel's turn instead */
    const tc=[C.x([cx,0,fw/2]),C.y([cx,0,fw/2])];
    return `<g data-turn="${tc[0].toFixed(1)} ${tc[1].toFixed(1)} ${Math.abs(C.x([cx+R0,0,fw/2])-tc[0]).toFixed(1)} ${Math.abs(C.y([cx,R0,fw/2])-tc[1]).toFixed(1)}">`+K3.curl2(pts.map(q=>[C.x(q),C.y(q)]),col)+"</g>"}
 for(let q=0;q<=48;q++){const a=(a0+sw*q/48)*R;pts.push([cx+rad*Math.cos(a),rad*Math.sin(a),zc])}
  return K3.curl2(pts.map(q=>[C.x(q),C.y(q)]),col)};   /* b392: the kit's flat curl (one arrow standard: 2 px, 11 px head; a direction-only curl is 240°) */
 const lab=(j,txt,col)=>{const cu=CUE[j],p=[xs[j],cu||ns[j]/2+1,fw/2],x=C.x(p),y=C.y(p)+(cu?6:0);return (cu?"":`<path d="M${f1(x)} ${f1(y-2)}L${f1(x)} ${f1(y-10)}" style="stroke:${col};stroke-width:.8;fill:none;opacity:.7"/>`)+TXT(x,y-14,txt,"middle",col,700,10)};
 const ov=arc(xs[0],cl(n1*.16,3,8),"var(--mu)",true,ztj[0]-.6,0)+arc(xs[1],cl(n2*.16,3,8),"var(--blue)",false,ztj[1]-.6,1)+lab(0,"driver "+n1+" teeth","var(--mu)")+lab(1,"driven "+n2+" teeth","var(--blue)");
 const note=!FL.mo?"shown still":slow<1.05?"turning at real speed":"shown "+sgn(slow)+"× slower";
 return `<svg viewBox="0 0 300 212">${gsCss(["steel","blue"])}<style>.gdx .mk{fill:var(--orange);stroke:none}</style><g class="gdx">${body}<g data-line="skip">${ov}</g></g>`+
  TXT(8,190,"Input ↻ "+sgn(w)+" rpm","start","var(--mu)",700,10.5)+TXT(292,190,"Output ↺ "+sgn(w*n1/n2)+" rpm","end","var(--blue)",700,10.5)+
  TXT(150,205,"ratio "+sgn(n2/n1)+" : 1 · orange marks show each turn · "+note,"middle","var(--mu)",500,9)+`</svg>`});

/* depth hook for the check (rule 4): the merged paths hold several faces, so the hook draws the same faces unmerged, in the same paint order */
function gdDepth(id){return (v,ph)=>{const cam0=S3D317.cam,REC=new Map();S3D317.cam=o=>{const C=cam0(o),p0=C.path;C.path=pts=>{const s=p0(pts);REC.set("D"+s,pts.map(p=>[C.x(p),C.y(p),C.z(p)]));return s};return C};
 let r;GSNM=1;try{try{DEMOS[id].run(Object.assign({},v,{still:1,ph:(ph+.5)%1}),v)}catch(e){}REC.clear();r=DEMOS[id].run(Object.assign({},v,{still:1,ph}),v)}finally{S3D317.cam=cam0;GSNM=0}
 if(!r||!r.svg||!REC.size)return null;
 const box=document.createElement("div");box.style.cssText="position:absolute;visibility:hidden";document.body.appendChild(box);box.innerHTML=r.svg;const svg=box.querySelector("svg"),F=[],keep=[];
 for(const e of svg.querySelectorAll("path")){const pts=REC.get("D"+e.getAttribute("d")),cs=getComputedStyle(e);
  if(!pts||cs.fill=="none"){keep.push([e,-1]);continue}F.push({cls:e.getAttribute("class")+(e.closest("[class^=gc]")?e.closest("[class^=gc]").getAttribute("class"):""),col:[0,0,0],p:pts});keep.push([e,F.length-1])}
 for(const [e,k] of keep){if(k<0){e.remove();continue}e.removeAttribute("class");e.setAttribute("style",`fill:rgb(${k%256},${k>>8},0);stroke:none;opacity:1`)}
 svg.querySelectorAll("style,text,circle,rect,line,polyline").forEach(x=>x.remove());
 const vb=svg.getAttribute("viewBox"),inner=svg.innerHTML;box.remove();return {vb,svg:inner,F,hook:1}}}
try{if(K3.NEW.gears){S3D317.depth=S3D317.depth||{};["gears","gears@3d"].forEach(i=>{S3D317.depth[i]=gdDepth(i)})}}catch(e){}

try{K3.NEW.gears.run.p121=1}catch(e){}   /* v241's 2D picture must not replace this one */

/* ================= blocks with holes (K3 line scene), drawn face by face in a fixed paint order =================
   K3 sorts faces by centre depth, which is wrong for the inside of a hole seen through its opening. So every face here gets its
   own layer (zb = 1000 x paint index): hole insides bottom-up, then the top face (with the openings cut out of it), the side
   face and the front face (cut out where a hole meets it). That order is exact for a convex block seen from the front, above
   and one side, because the inside is seen only through the openings. The picture does not turn by drag (no data-k3). */
const LT=(()=>{const l=Math.hypot(.45,.8,.6);return [-.45/l,.8/l,.6/l]})();
function painter(S){let k=0;const P={
 f(pts,c,role,m){S.poly(pts,Object.assign({c,role,ew:.001,zb:1e3*(++k)},m||{}));return P},
 l(pts,c,w,dash,op){S.path(pts,c,w||1,dash||null,Object.assign({zb:1e3*(++k)},op||{}));return P},
 z(){return 1e3*(++k)}};return P}
const arcA=(a0,a1,st)=>{const n=Math.max(1,Math.ceil((a1-a0)/(st||.22)-1e-6)),o=[];for(let i=0;i<=n;i++)o.push(a0+(a1-a0)*i/n);return o};
/* 45 degree hatching over a polygon pg = [[x,y],…] in the plane z (lines y - x = k, on one grid for every piece) */
function hatchPoly(Pn,pg,z,col,st){const ks=pg.map(p=>p[1]-p[0]),k1=Math.max(...ks);
 for(let k=Math.ceil(Math.min(...ks)/st+1e-6)*st;k<k1;k+=st){const xs=[];
  for(let i=0;i<pg.length;i++){const a=pg[i],b=pg[(i+1)%pg.length],fa=a[1]-a[0]-k,fb=b[1]-b[0]-k;if((fa>0)!=(fb>0))xs.push(a[0]+(b[0]-a[0])*fa/(fa-fb))}
  xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)if(xs[i+1]-xs[i]>.08)Pn.l([[xs[i],xs[i]+k,z],[xs[i+1],xs[i+1]+k,z]],col,.8)}}
/* B = {x0,x1,y0,y1 (top),zb (back),zc (front face),yaw,pitch,c (material),fc (front face colour),hc (hole colour),hatch (colour or
   null),hs (hatch step),topOnly (no side or front face: the caller draws them),holes:[{x,z,p:[[r,depth],…]}]}. A hole is a profile spun about a vertical axis, from the top face down:
   [r,0] … ; a level step is a floor, a slanted one a cone, r = 0 closes a blind hole. Every hole sits on the same z.
   Where the front plane cuts a hole (|zc - z| < r) the hole shows as a gap in the front face. Cones are exact only for zc = z. */
function holeBlock(S,Pn,B){
 const {x0,x1,y0,y1,zb,zc}=B,c=B.c||"steel",fc=B.fc||c,yw=B.yaw*R,sp=Math.sin(B.pitch*R),cp=Math.cos(B.pitch*R),PI=Math.PI;
 const holes=(B.holes||[]).slice().sort((a,b)=>a.x-b.x),zs=holes.length?holes[0].z:zc,T=Object.assign({top:30,front:21,side:13,floor:16},B.tint||{});
 const HP=(h,r,a,d)=>[h.x+r*Math.cos(a),y1-d,h.z-r*Math.sin(a)];
 /* the angles of a circle of radius r that are behind the front plane: [a0, a1, whole circle?] (a = 90 deg is the far side) */
 const rng=(h,r)=>{const e=zc-h.z;if(r<=0||e<=-r+1e-9)return null;if(e>=r-1e-9)return [-PI/2,1.5*PI,1];const s=Math.asin(e/r);return [-s,PI+s,0]};
 /* 1. the inside of each hole, bottom-up */
 holes.forEach(h=>{const p=h.p,hc=h.c||B.hc||"blue";
  for(let i=p.length-2;i>=0;i--){const [ra,da]=p[i],[rb,db]=p[i+1];
   if(Math.abs(db-da)<1e-9){const ro=Math.max(ra,rb),ri=Math.min(ra,rb),Ro=rng(h,ro);if(!Ro)continue;const Ri=ri>0?rng(h,ri):null;
    let pts=arcA(Ro[0],Ro[1]).map(a=>HP(h,ro,a,da));
    if(Ri){const M=[h.x,y1-da,zc],inn=arcA(Ri[0],Ri[1]).reverse().map(a=>HP(h,ri,a,da));pts=Ri[2]&&!Ro[2]?pts.concat([M],inn,[M]):pts.concat(inn)}
    Pn.f(pts,hc,T.floor)}
   else{const nr=-(db-da),ny=ra-rb,q=ny*sp/(Math.abs(nr)*cp),as=q>=1?PI/2:Math.asin(q),Rm=rng(h,Math.min(ra,rb)||Math.max(ra,rb));if(!Rm)continue;
    const v0=Math.max(Rm[0],-yw-as),v1=Math.min(Rm[1],PI-yw+as);if(v1-v0<.02)continue;
    const A=arcA(v0,v1,.27),ln=Math.hypot(nr,ny);
    for(let j=0;j<A.length-1;j++){const am=(A[j]+A[j+1])/2,t=(nr*Math.cos(am)*LT[0]+ny*LT[1]-nr*Math.sin(am)*LT[2])/ln;
     Pn.f([HP(h,ra,A[j],da),HP(h,ra,A[j+1],da),HP(h,rb,A[j+1],db),HP(h,rb,A[j],db)],hc,t>.35?16:t>-.1?10:5)}}}
  for(let i=1;i<p.length;i++){const [r,d]=p[i];if(r<=0)continue;const Rr=rng(h,r);if(Rr)Pn.l(arcA(Rr[0],Rr[1]).map(a=>HP(h,r,a,d)),hc,.9)}
  if(h.after)h.after(HP,rng)});
 /* 2. top face: behind the hole centres, then in front of them; the openings are notches in the shared edge */
 const zf=Math.min(zc,zs);let pb=[[x0,y1,zb],[x1,y1,zb],[x1,y1,zf]];
 holes.slice().reverse().forEach(h=>{const r=h.p[0][0],Rr=rng(h,r);if(Rr)pb=pb.concat(arcA(Math.max(0,Rr[0]),Math.min(PI,Rr[1])).map(a=>HP(h,r,a,0)))});
 pb.push([x0,y1,zf]);Pn.f(pb,c,T.top);
 if(zc>zs+1e-9){let pf=[[x0,y1,zs]];
  holes.forEach(h=>{const r=h.p[0][0],Rr=rng(h,r);if(!Rr)return;const s=Rr[2]?PI/2:-Rr[0];pf=pf.concat(arcA(PI,PI+s).map(a=>HP(h,r,a,0)),arcA(2*PI-s,2*PI).map(a=>HP(h,r,a,0)))});
  pf.push([x1,y1,zs],[x1,y1,zc],[x0,y1,zc]);Pn.f(pf,c,T.top)}
 Pn.l([[x0,y1,zc],[x0,y1,zb],[x1,y1,zb],[x1,y1,zc]],c,1);
 holes.forEach(h=>{const r=h.p[0][0],Rr=rng(h,r);if(Rr)Pn.l(arcA(Rr[0],Rr[1]).map(a=>HP(h,r,a,0)),h.c||B.hc||"blue",1.1)});
 /* 3. the side face that is seen */
 if(B.topOnly)return {};
 const xs=B.yaw<0?x1:x0;Pn.f([[xs,y0,zb],[xs,y0,zc],[xs,y1,zc],[xs,y1,zb]],c,T.side);Pn.l([[xs,y1,zb],[xs,y0,zb],[xs,y0,zc]],c,1);
 /* 4. the front face: material between the gaps where the plane cuts a hole */
 const H=y1-y0;let left=[[x0,y1],[x0,y0]],topL=[[x0,y1]];const pieces=[],gaps=[];
 holes.forEach(h=>{const e=Math.abs(zc-h.z),p=h.p;if(p[0][0]<=e+1e-9)return;const w=r=>Math.sqrt(Math.max(0,r*r-e*e)),sec=[[w(p[0][0]),0]];let thr=true;
  for(let i=1;i<p.length;i++){const [r,d]=p[i];if(r>e+1e-9)sec.push([w(r),d]);else{const [rp,dp]=p[i-1];sec.push([0,Math.abs(d-dp)<1e-9?d:dp+(d-dp)*(rp-e)/(rp-r)]);thr=false;break}}
  if(thr&&sec[sec.length-1][1]<H-1e-9){sec.push([0,sec[sec.length-1][1]]);thr=false}
  const L=sec.map(([w1,d])=>[h.x-w1,y1-d]),Rt=sec.map(([w1,d])=>[h.x+w1,y1-d]);gaps.push({h,sec,thr});
  if(thr){pieces.push(topL.concat(L,left.slice(1).reverse()));left=Rt;topL=[Rt[0]]}else topL=topL.concat(L,Rt.slice().reverse())});
 pieces.push(topL.concat([[x1,y1],[x1,y0]],left.slice(1).reverse()));
 pieces.forEach(pg=>{const q=pg.map(([x,y])=>[x,y,zc]);Pn.f(q,fc,T.front,B.hatch?{cut:1,hc:B.hatch}:null);if(B.hatch&&!S.ex)hatchPoly(Pn,pg,zc,B.hatch,B.hs||2);Pn.l(q.concat([q[0]]),fc,1)});   /* new drawing: the kit's section lining on the cut face (same colour) instead of hatchPoly */
 return {pieces,gaps}}
const wrapS=(S,extra,nt)=>`<svg viewBox="0 0 ${S.W} ${S.H}"${nt?' data-nt="1"':""}>${S.body()}${extra||""}</svg>`;
/* a label at a fixed screen x, with a leader back to the 3D point p */
const tag=(S,p,x,dy,s,o)=>{const q=S.P(p);S.label(p,s,Object.assign({dx:x-q[0],dy:dy||0,a:x<q[0]?"end":"start",lead:true,w:700,fs:10,c:"mu"},o||{}))};
/* the same, at a fixed screen x and y */
const tagAt=(S,p,x,y,s,o)=>tag(S,p,x,y-S.P(p)[1],s,o);

/* ================= read210h: hole callouts for M6 screws in a 20 mm plate =================
   A piece of the plate sawn through the hole centre: steel, hatched on the cut; the hole's own surfaces are blue.
   M6: clearance 6.6, counterbore 11 x 6.5, countersink 12.4 at 90 deg (2.9 deep), tap drill 5.0 x 15 deep, thread 12 deep (as v210).
   The drawing callout (symbols and sizes) stays on top, the caption below. */
K3.pic("read210h",v=>{const k=Math.round(v.k),yaw=-28,pitch=20;
 const S=K3.scene({W:300,H:212,s:4.6,at:[0,10,-6],yaw,pitch,d:0,cx:206,cy:114,line:true}),Pn=painter(S);
 const prof=[[[3.3,0],[3.3,20]],[[5.5,0],[5.5,6.5],[3.3,6.5],[3.3,20]],[[6.2,0],[3.3,2.9],[3.3,20]],[[2.5,0],[2.5,15],[0,15]]][k];
 const h={x:0,z:0,p:prof};
 if(k==3)h.after=(HP,rng)=>{for(let d=1;d<=12;d+=1)Pn.l(arcA(-yaw*R,Math.PI).map(a=>HP(h,2.5,a,d)),"blue",.6)};   /* thread crests, pitch 1.0 */
 holeBlock(S,Pn,{x0:-19,x1:19,y0:0,y1:20,zb:-12,zc:0,yaw,pitch,c:"steel",hatch:"steel",hs:1.7,holes:[h]});
 if(k==3)[-3,3].forEach(x=>Pn.l([[x,20,.02],[x,8,.02]],"orange",1.4));   /* thread major diameter, as a drawing shows it */
 Pn.l([[0,24,0],[0,-4,0]],"mu",.8,"9 2.5 1.5 2.5");
 const X=108;
 if(k==0)tag(S,[-3.3,10,0],X,0,"Ø6.6 through");
 if(k==1){tag(S,[-5.5,17,0],X,-8,"recess Ø11 × 6.5");tag(S,[-3.3,7,0],X,8,"Ø6.6 through")}
 if(k==2){tag(S,[-4.7,18.5,0],X,-8,"90° cone to Ø12.4");tag(S,[-3.3,9,0],X,8,"Ø6.6 through")}
 if(k==3){tag(S,[-3,14,0],X,-8,"thread, 12 deep",{c:"orange"});tag(S,[-2.5,6.5,0],X,10,"drill Ø5.0 × 15")}
 const T=TX210,tx=(x,s_)=>T(x,24,s_,"start","var(--tx)",700,14);let g="";
 if(k==0)g+=tx(120,"Ø6.6");
 if(k==1)g+=tx(55,"Ø6.6")+SYM210.cb(101,24)+tx(117,"Ø11")+SYM210.dp(155,24)+tx(168,"6.5");
 if(k==2)g+=tx(62,"Ø6.6")+SYM210.cs(108,24)+tx(125,"Ø12.4 × 90°");
 if(k==3)g+=tx(80,"M6×1.0")+SYM210.dp(152,24)+tx(166,"12");
 g+=T(150,204,["a plain through hole","counterbore: head sits below the surface","countersink: flat head sits flush","drill Ø5.0, then cut the thread"][k],"middle","var(--mu)",600,10);
 return wrapS(S,`<g data-line="skip">${g}</g>`,1)});
J("read210h","none: one piece of plate, sawn open to show the hole; no loads or supports in the model");

/* ================= mmc: bonus tolerance at MMC =================
   Top: a piece of the plate sawn through the hole, with a fixed gauge pin at true position. The pin is the hole's virtual size,
   Ø10.0 - Ø0.1 = Ø9.9, so the gap round it (orange) is the room the hole has to be off position: Ø0.1 at MMC, more as the hole
   is made bigger. Differences from Ø10 are drawn 20x larger. Below, kept from the 2D picture: the position zone at 1500x with the
   base Ø0.10 zone dashed, the MMC-to-LMC gauge and the sum. */
K3.pic("mmc",v=>{const d=+v.d,bonus=d-10,tol=.1+bonus,yaw=-28,pitch=32,rh=5+bonus*10,rp=4,Y0=138;
 const S=K3.scene({W:300,H:292,s:4.4,at:[0,5,-6],yaw,pitch,d:0,cx:134,cy:64,line:true}),Pn=painter(S);
 holeBlock(S,Pn,{x0:-20,x1:20,y0:0,y1:10,zb:-12,zc:0,yaw,pitch,c:"steel",hatch:"steel",hs:1.9,holes:[{x:0,z:0,p:[[rh,0],[rh,10]]}]});
 [-1,1].forEach(sg=>Pn.l([[sg*rp,10,.03],[sg*rh,10,.03]],"orange",2.6));
 S.cyl([0,-3,0],[0,13,0],rp,{c:"iron",zb:Pn.z()},{n:20});
 Pn.l([[0,13,0],[0,22,0]],"mu",.8,"9 2.5 1.5 2.5");Pn.l([[0,-5.8,0],[0,-8,0]],"mu",.8,"9 2.5 1.5 2.5");
 S.label([0,22,0],"true position",{dx:6,dy:5,a:"start",c:"mu",w:700,fs:10});
 tagAt(S,[rp*.75,13,-rp*.66],172,30,"fixed pin Ø9.90");
 tagAt(S,[(rp+rh)/2,10,0],232,44,"play Ø"+tol.toFixed(2),{c:"orange",mono:true});
 tagAt(S,[-rh,4,0],102,110,"hole Ø"+d.toFixed(2),{c:"blue",mono:true,a:"end"});
 /* kept 2D part */
 const cx=90,cy=Y0+64,K=150,zr=tol*K,bx=232,by0=Y0+22,by1=Y0+108,Yd=q=>by1-(q-10)/.2*(by1-by0),hx=cx+Math.cos(-.7)*zr*.9,hy=cy+Math.sin(-.7)*zr*.9;
 let g=TXT(8,Y0-8,"gaps drawn 20× larger","start","var(--mu)",500,9)+
  `<circle cx="${cx}" cy="${cy}" r="${fx(zr)}" style="fill:color-mix(in srgb,var(--ok) 22%,var(--s1));stroke:var(--ok);stroke-width:2"/>`+
  `<path d="M${cx-58} ${cy}H${cx+58}M${cx} ${cy-54}V${cy+54}" style="fill:none;stroke:var(--fa);stroke-width:1" stroke-dasharray="6 3 1 3"/>`+
  `<circle cx="${cx}" cy="${cy}" r="${.1*K}" style="fill:none;stroke:var(--blue);stroke-width:1.4" stroke-dasharray="4 3"/>`+
  `<path d="M${fx(hx-5)} ${fx(hy)}H${fx(hx+5)}M${fx(hx)} ${fx(hy-5)}V${fx(hy+5)}" style="fill:none;stroke:var(--orange);stroke-width:1.6"/>`+
  TXT(cx,cy+68,"position zone, drawn 1500×","middle","var(--mu)",500,9)+
  `<path d="M${bx} ${by0}V${by1}" style="fill:none;stroke:var(--line);stroke-width:8" stroke-linecap="round"/><path d="M${bx} ${by1}V${fx(Yd(d))}" style="fill:none;stroke:var(--blue);stroke-width:8" stroke-linecap="round"/>`+
  TXT(bx+12,by0+3.5,"LMC Ø10.2","start","var(--mu)",600,9.5)+TXT(bx+12,by1+3.5,"MMC Ø10.0","start","var(--mu)",600,9.5)+TXT(bx-12,Yd(d)+3.5,"Ø"+d.toFixed(2),"end","var(--blue)",700,10)+
  TXT(150,Y0+146,"position tol Ø0.10 + bonus Ø"+bonus.toFixed(2)+" = Ø"+tol.toFixed(2)+" mm","middle","var(--ok)",700,10);
 return wrapS(S,`<g data-line="skip">${g}</g>`,1)});
try{K3.NEW.mmc.run.p121=1}catch(e){}
J("mmc","none: a gauge pin stands in the hole with clearance all round; nothing is loaded or held");

/* ================= read210v: views of one part =================
   The part itself as a solid: 60 x 40 x 40 with the right half only 20 tall, and a Ø12 hole down through the tall half (blue: the
   feature that turns into dashed lines in the views). Part = just the solid. Front, Top, Right = the solid with an orange arrow
   along the line of sight, beside that flat view. All = the three views laid out as before (third or first angle) with the solid
   in the free corner. The flat views are v210's own VIEW210 drawings. World: x right, y up, front face at z = +20. */
function drawL(S,Pn,yaw,pitch){const c="steel",h={x:15,z:0,p:[[6,0],[6,40]]};
 h.after=()=>Pn.l([[15,40,0],[15,28,0]],"mu",.8,"9 2.5 1.5 2.5");
 holeBlock(S,Pn,{x0:0,x1:30,y0:0,y1:40,zb:-20,zc:20,yaw,pitch,c,topOnly:1,holes:[h]});
 Pn.l([[15,40,0],[15,49,0]],"mu",.8,"9 2.5 1.5 2.5");
 Pn.f([[30,20,-20],[30,20,20],[30,40,20],[30,40,-20]],c,13).l([[30,40,-20],[30,20,-20],[30,20,20]],c,1);
 Pn.f([[30,20,-20],[60,20,-20],[60,20,20],[30,20,20]],c,30).l([[30,20,-20],[60,20,-20],[60,20,20]],c,1);
 Pn.f([[60,0,-20],[60,0,20],[60,20,20],[60,20,-20]],c,13).l([[60,20,-20],[60,0,-20],[60,0,20]],c,1);
 const F=[[0,0,20],[60,0,20],[60,20,20],[30,20,20],[30,40,20],[0,40,20]];Pn.f(F,c,21).l(F.concat([F[0]]),c,1)}
K3.pic("read210v",v=>{if(typeof VIEW210=="undefined")return "";
 const k=Math.round(v.v),third=Math.round(v.a)==3,yaw=-30,pitch=24,T=TX210;
 const sc=(s,cx,cy)=>K3.scene({W:300,H:212,s,at:[30,18,0],yaw,pitch,d:0,cx,cy,line:true});
 let S,g="";
 if(k==0){S=sc(2.8,150,106);drawL(S,painter(S),yaw,pitch);
  S.label([20,0,20],"front face",{dx:-6,dy:18,c:"mu",w:600,fs:11});
  tagAt(S,[19.5,40,-4.5],198,34,"Ø12 hole, through",{c:"blue"})}
 else if(k<4){S=sc(1.7,74,106);drawL(S,painter(S),yaw,pitch);
  const A=[[[30,18,70],[30,18,25]],[[22,74,0],[22,45,0]],[[82,10,0],[64,10,0]]][k-1],n=["front","top","right"][k-1];
  S.arrow(A[0],A[1],"orange",{w:2.6});
  const s=2,w=(k==3?40:60)*s;g=VIEW210[n](224-w/2,62,s)+T(224,168,n.toUpperCase()+" VIEW","middle","var(--tx)",700,12)+T(78,196,"you look along the arrow","middle","var(--orange)",600,10)}
 else{const s=1.35,fw=60*s,hh=40*s;
  if(third){const X=66,Y=106;S=sc(1.25,232,50);g=VIEW210.front(X,Y,s)+VIEW210.top(X,Y-hh-24,s)+VIEW210.right(X+fw+30,Y,s)+T(X+fw/2,Y+hh+16,"front")+T(X-8,Y-hh-24+hh/2,"top","end")+T(X+fw+30+20*s,Y+hh+16,"right")+
    cone210(266,150,true)+T(266,176,"third angle","middle","var(--mu)",600,9)}
  else{const X=164,Y=30;S=sc(1.25,76,152);g=VIEW210.front(X,Y,s)+VIEW210.top(X,Y+hh+24,s)+VIEW210.right(X-40*s-30,Y,s)+T(X+fw/2,Y-12,"front")+T(X+fw+8,Y+hh+24+hh/2,"top","start")+T(X-30-20*s,Y-12,"right")+
    cone210(40,48,false)+T(40,74,"first angle","middle","var(--mu)",600,9)}
  drawL(S,painter(S),yaw,pitch)}
 return wrapS(S,`<g data-line="skip">${g}</g>`,1)});
J("read210v","none: one part, shown so its drawing views can be read; no loads or supports in the model");

/* ================= read210s: slide the cutting plane =================
   The block (60 x 40 x 30, Ø14 through hole at x = 18, Ø10 hole 18 deep at x = 44, both 20 mm back) with the part in front of
   the plane sawn off: what is left shows the cut face (blue, hatched: the thing asked about), with a gap wherever the saw met a
   hole. The orange line A-A with its arrows is the cutting-plane line of the old top view; the dashed outline on the ground is
   where the sawn-off part stood. SECTION A-A below is v210's flat view, unchanged. */
K3.pic("read210s",v=>{if(typeof hatch210=="undefined")return "";
 const c=+v.c,yaw=-12,pitch=25,zc=20-c,wa=Math.abs(c-20)<7?Math.sqrt(49-(c-20)**2):0,wb=Math.abs(c-20)<5?Math.sqrt(25-(c-20)**2):0;
 const S=K3.scene({W:300,H:264,s:2.8,at:[30,15,0],yaw,pitch,d:0,cx:150,cy:74,line:true}),Pn=painter(S);
 Pn.l([[0,0,zc],[0,0,20],[60,0,20],[60,0,zc]],"mu",1,"4 3");
 holeBlock(S,Pn,{x0:0,x1:60,y0:0,y1:30,zb:-20,zc,yaw,pitch,c:"steel",fc:"blue",hc:"steel",hatch:"blue",hs:2.6,
  holes:[{x:18,z:0,p:[[7,0],[7,30]]},{x:44,z:0,p:[[5,0],[5,18],[0,18]]}]});
 Pn.l([[-9,30,zc],[69,30,zc]],"orange",2,"12 3 3 3");
 [-9,69].forEach(x=>{S.arrow([x,30,zc],[x,30,zc-11],"orange",{w:2,head:7});
  S.label([x,30,zc],"A",{dx:x<0?-9:9,dy:5,c:"orange",w:700,fs:13})});
 S.label([30,0,20],"sawn off: "+c+" mm",{dy:17,c:"mu",w:600,fs:10});
 /* SECTION A-A, as v210 draws it */
 const s=2.6,x0=72,X=a=>x0+a*s,sy=166,Z=z=>sy+(30-z)*s,rects=[];let from=0,g="";
 if(wa){rects.push([from,0,18-wa-from,30]);from=18+wa}
 if(wb){rects.push([from,0,44-wb-from,30]);rects.push([44-wb,0,2*wb,12]);from=44+wb}
 rects.push([from,0,60-from,30]);
 g+=hatch210(rects.map(([x,z,w,h])=>[X(x),Z(z+h),w*s,h*s]))+P210(`M${X(0)} ${Z(0)}H${X(60)}V${Z(30)}H${X(0)}Z`);
 if(wa)g+=P210(`M${X(18-wa)} ${Z(30)}V${Z(0)}M${X(18+wa)} ${Z(30)}V${Z(0)}`);
 if(wb)g+=P210(`M${X(44-wb)} ${Z(30)}V${Z(12)}H${X(44+wb)}V${Z(30)}`);
 g+=TX210(150,sy+30*s+16,"SECTION A–A","middle","var(--tx)",700,11);
 return wrapS(S,`<g data-line="skip">${g}</g>`,1)});
J("read210s","none: one block, sawn at the cutting plane; no loads or supports in the model");

/* ================= read210t: is the hole in tolerance? =================
   A plate with the Ø10.00 hole (blue), seen from above. The hole is drawn at its measured size with the error from 10.00 made 30x
   larger; the two dashed green circles are the smallest and largest hole the tolerance allows, so "in tolerance" is the rim lying
   between them. The dimension is written on the part as a drawing would. The number line below is v210's, unchanged. */
K3.pic("read210t",v=>{if(typeof P210=="undefined")return "";
 const t=+v.t,d=Math.round(v.d*100)/100,ok=d>=10-t-1e-9&&d<=10+t+1e-9,yaw=-28,pitch=32,KX=15,r=5+(d-10)*KX;
 const S=K3.scene({W:300,H:252,s:4.2,at:[0,4,0],yaw,pitch,d:0,cx:150,cy:62,line:true}),Pn=painter(S);
 holeBlock(S,Pn,{x0:-18,x1:18,y0:0,y1:8,zb:-12,zc:12,yaw,pitch,c:"steel",holes:[{x:0,z:0,p:[[r,0],[r,8]]}]});
 const ring=q=>arcA(0,2*Math.PI,.2).map(a=>[q*Math.cos(a),8.02,-q*Math.sin(a)]),lo=5-t*KX,hi=5+t*KX;
 Pn.l(ring(lo),"ok",1.1,"4 3").l(ring(hi),"ok",1.1,"4 3");
 tagAt(S,[r*.82,8,-r*.57],186,15,"Ø10.00"+(t==.05?" ±0.05":""),{c:"mu",fs:12,a:"start"});
 tagAt(S,[-hi*.94,8,-hi*.34],84,14,"limits",{c:"ok",a:"end"});
 tagAt(S,[-r*.5,8,r*.87],122,114,"measured Ø"+d.toFixed(2),{c:"blue",mono:true,a:"end"});
 /* number line */
 const DY=78,X=m=>20+(m-9.85)/.3*260,col=ok?"var(--ok)":"var(--bad)";
 let g=TXT(8,128,"size error drawn 30× larger","start","var(--mu)",500,9)+
  `<rect x="${X(10-t)}" y="${86+DY}" width="${X(10+t)-X(10-t)}" height="30" rx="4" style="fill:color-mix(in srgb,var(--ok) 22%,var(--s2));stroke:none"/>`+P210(`M20 ${101+DY}H280`,"var(--mu)",1.2);
 [9.9,9.95,10,10.05,10.1].forEach(m=>{g+=P210(`M${X(m)} ${96+DY}V${106+DY}`,"var(--mu)",1.2)+TX210(X(m),132+DY,m.toFixed(2))});
 g+=`<path d="M${X(d)} ${84+DY}l-6 -11h12z" style="fill:${col};stroke:none"/>`+TX210(X(d),65+DY,d.toFixed(2),"middle",col,700,13)+TX210(150,162+DY,ok?"in tolerance":"out of tolerance","middle",col,700,13);
 return wrapS(S,`<g data-line="skip">${g}</g>`,1)});
J("read210t","none: one plate with one hole; no loads or supports in the model");

})();
