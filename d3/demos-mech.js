/* ===== d3/demos-mech.js: 3D pictures for the Mechanical course (see d3/kit.js) =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   gears180p  Spur gears as real extruded involute wheels on shafts, seen from above at 50°; tooth part picked by the pills.
   gears180s  The same wheels for the ratio demo (idler optional): the wheel sizes ARE the ratio.
   gears180h  One helical/herringbone wheel on a shaft seen from the front: the slant lies across the screen, Ft and Fa arrows.
   cantilever A steel bar bent from a wall: bar, ghost of the start, load arrow, shear and moment diagrams kept below.
   key        Shaft, hub (cut open) and key; the key tints from blue to orange by shear stress; shear plane marked.
   bolt       Two plates clamped by a bolt, pulled apart by P; the gap opens when the clamp force is gone; graph kept below.
   Helpers here (could move to the kit): gearPts (involute outline), splitPic (keep a 2D plot under a 3D scene). */
(function(){
if(typeof K3=="undefined")return;
const R=Math.PI/180,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fx=(x,d)=>(+x).toFixed(d==null?1:d);
const sgn=v=>typeof sig=="function"?sig(v):String(Math.round(v*100)/100);
/* a real subscript in a picture (docs/LINE_STYLE.md "Lab notation standard"; as sym() in d3/demos-statics.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const TXT=(x,y,s,a,c,w,fs)=>`<text x="${fx(x)}" y="${fx(y)}" text-anchor="${a||"middle"}" style="fill:${c||"var(--mu)"};font-size:${fs||10}px;font-weight:${w||600};stroke:none">${s}</text>`;

/* ---------- involute spur-gear outline (module m in world units), same maths as v180's gp180 ---------- */
const PA=20*R,inv=a=>Math.tan(a)-a;
function gearPts(N,m,ph,o){o=o||{};const r=m*N/2,rb=r*Math.cos(PA),ra=r+m,rf=r-1.25*m,half=Math.PI/(2*N)-(o.bl||0)/r,i0=inv(PA);
 const psi=rho=>Math.max(.001,half+i0-inv(Math.acos(Math.min(1,rb/rho))));
 const r0=Math.max(rb,rf+.01),K=2,fl=[];for(let j=0;j<=K;j++){const rho=r0+(ra-r0)*j/K;fl.push([rho,psi(rho)])}
 const pt=(rho,a)=>[rho*Math.cos(a),rho*Math.sin(a)],out=[],p0=ph*R,tooth=[];
 const ks=o.one!=null?[o.one]:[...Array(N).keys()];
 ks.forEach(k=>{const c=p0+2*Math.PI*k/N,t=[];t.push(pt(rf,c-psi(r0)));fl.forEach(([rho,p])=>t.push(pt(rho,c-p)));
  for(let j=K;j>=0;j--)t.push(pt(fl[j][0],c+fl[j][1]));t.push(pt(rf,c+psi(r0)));
  if(o.one==null)t.push(pt(rf,c+Math.PI/N));out.push(...t);if(o.one!=null)tooth.push(t)});
 return out}
/* part of a tooth only: from pitch circle out to the tip (the addendum) */
function addPts(N,m,ph,k,bl){const r=m*N/2,rb=r*Math.cos(PA),ra=r+m,half=Math.PI/(2*N)-(bl||0)/r,i0=inv(PA);
 const psi=rho=>Math.max(.001,half+i0-inv(Math.acos(Math.min(1,rb/rho)))),c=ph*R+2*Math.PI*k/N,L=[],Rr=[];
 for(let j=0;j<=3;j++){const rho=r+(ra-r)*j/3;L.push([rho*Math.cos(c-psi(rho)),rho*Math.sin(c-psi(rho))]);Rr.push([rho*Math.cos(c+psi(rho)),rho*Math.sin(c+psi(rho))])}
 return L.concat(Rr.reverse())}
/* cx cy and scale so a row of gears of radii r[], axes at xs[] fills the frame */
function fitGears(xs,rr,hh,W){const xa=Math.min(...xs.map((x,i)=>x-rr[i])),xb=Math.max(...xs.map((x,i)=>x+rr[i])),Dz=2*Math.max(...rr),yaw=-12,pit=40;
 const s=Math.min(.97*W/((xb-xa)*Math.cos(yaw*R)+Dz*Math.sin(-yaw*R)),150/(Dz*Math.sin(pit*R)+hh*Math.cos(pit*R)));
 return {s,at:[(xa+xb)/2,0,0],yaw,pitch:pit}}

/* ===== gears180s: ratio, speed, torque (line style, 2026-12-10) =====
   Drawn like x-hline on S3D317 (z is up here, so each wheel's axis is z): spur, so no twist and one piece per tooth side
   (left flank, right flank, tip land, root strip), painted far to near per wheel, then the top end face over them.
   Each wheel sits on its own shaft that passes through a bearing ring either side; meshing wheels touch at the pitch
   circle (contact:). Helpers local to this block: gsDraw (one wheel's faces as SVG) and gsLab (leader label). */
function gsWheel(C,cx,N,m,ph,fw,cls,part,sup,rs){
 const V=C.V,dotp=S3D317.dot,face=S3D317.face,facing=S3D317.facing,rp=m*N/2,rb=rp*Math.cos(PA),ra=rp+m,rf=rp-1.25*m,half=Math.PI/(2*N)-.05*m/rp,i0=inv(PA);
 const psi=rho=>Math.max(.001,half+i0-inv(Math.acos(Math.min(1,rb/rho)))),r0=Math.max(rb,rf+.01),K=3,rh=[rf,r0];for(let j=1;j<=K;j++)rh.push(r0+(ra-r0)*j/K);
 const hz=fw/2,P=(rho,a,z)=>[cx+rho*Math.cos(a),rho*Math.sin(a),z],Lt=[-.45,-.55,.7],ps0=psi(r0),psA=rh.map((r,j)=>psi(j?r:r0)),pst=psi(ra);
 const role=f=>{const d=dotp(f.n,Lt);return d>.3?"pl":d<-.3?"pd":"pb"},seen=f=>facing(C,f)>0;
 /* a vertical wall over a 2D polyline: its facing is the chord's perpendicular (exact for an extrusion), so back walls are never built */
 const sw=(a,b,mx,my)=>{let nx=b[1]-a[1],ny=a[0]-b[0];if(nx*(mx-cx)+ny*my<0){nx=-nx;ny=-ny}return nx*V[0]+ny*V[1]>0};
 const pcs=[],roots=[];
 const wall=(pr,k)=>{const T=pr.map(([rho,a])=>P(rho,a,hz)),B=pr.map(([rho,a])=>P(rho,a,-hz)),f=face([...T,...B.slice().reverse()],null,"");f.cls=k||role(f);
  f.e=k=="ph"?[B]:[[T[0],B[0]],[T[T.length-1],B[B.length-1]],B];return f};
 const xy=(rho,a)=>[cx+rho*Math.cos(a),rho*Math.sin(a)];
 for(let i=0;i<N;i++){const c=ph*R+2*Math.PI*i/N,cn=c+2*Math.PI/N,cm=P(rp,c,0),F=[];
  const flank=sg=>{const pr=rh.map((rho,j)=>[rho,c+sg*psA[j]]),a=xy(pr[0][0],pr[0][1]),b=xy(pr[K+1][0],pr[K+1][1]);if(sw(a,b,(a[0]+b[0])/2,(a[1]+b[1])/2))F.push(wall(pr))};
  flank(-1);flank(1);
  const ta=xy(ra,c-pst),tb=xy(ra,c+pst);if(sw(ta,tb,(ta[0]+tb[0])/2,(ta[1]+tb[1])/2))F.push(wall([[ra,c-pst],[ra,c+pst]],"pt"));
  if(F.length)pcs.push({F,z:dotp(cm,V)});
  const ca=c+ps0,cb=cn-ps0,cmid=c+Math.PI/N,ra2=xy(rf,ca),rb2=xy(rf,cb);
  if(sw(ra2,rb2,(ra2[0]+rb2[0])/2,(ra2[1]+rb2[1])/2))pcs.push({F:[wall([[rf,ca],[rf,cmid],[rf,cb]],"ph")],z:dotp(P(rf,cmid,0),V),root:1})}
 const cap=z=>{const pts=[];for(let i=0;i<N;i++){const c=ph*R+2*Math.PI*i/N;
   for(let j=0;j<rh.length;j++)pts.push(P(rh[j],c-psA[j],z));
   pts.push(P(ra,c-pst,z));pts.push(P(ra,c+pst,z));for(let j=rh.length-1;j>=0;j--)pts.push(P(rh[j],c+psA[j],z));
   pts.push(P(rf,c+Math.PI/N,z))}
  const f=face(pts,[cx,0,0],"pm");f.per=2*rh.length+3;return f};
 return {pcs,roots,cap,seen,hz,z:dotp([cx,0,0],V)}}

let GSNM=0;   /* set by the depth hook below: draw every face as its own path so the check can match recorded faces */
function gsBuild(ns,xs,cols,phs,m,fw){
 const rr=ns.map(n=>(n/2+1)*m),F=fitGears(xs,rr,fw+8*m,282),k=F.s;
 const C=S3D317.cam({az:F.yaw,el:F.pitch,scale:k,ox:0,oy:0}),pm=[F.at[0],0,0];C.ox=150-k*S3D317.dot(pm,C.R);C.oy=98+k*S3D317.dot(pm,C.U);
 const V=C.V,nm=ns.map((_,j)=>"g"+j),ccol={blue:"var(--blue)",iron:"var(--mu)",orange:"var(--orange)"};
 const pp=C.pp,f1=t=>t.toFixed(1);
 const ringAt=(cx,z,rho,cl,at)=>{const o=[];for(let q=0;q<32;q++){const t=q/32*2*Math.PI;o.push([cx+rho*Math.cos(t),rho*Math.sin(t),z])}return `<path class="${cl}"${at||""} d="${C.path(o)}"/>`};
 /* bearing ring the shaft passes through: far half first, then the shaft piece, then the near half */
 const brg=(cx,z,rho,sh,part)=>{const arc=sg=>{const o=[];for(let q=0;q<=32;q++){const t=q/32*2*Math.PI,p=[cx+rho*Math.cos(t),rho*Math.sin(t),z];if(sg*((p[0]-cx)*V[0]+p[1]*V[1])>=-1e-9)o.push(p)}
   const j=o.findIndex((p,q)=>q&&Math.hypot(p[0]-o[q-1][0],p[1]-o[q-1][1])>rho*.3),L=j>0?[...o.slice(j),...o.slice(1,j)]:o;
   return `<path class="rg" data-sup="bearing:${part}" d="M${L.map(pp).join("L")}"/>`};return arc(-1)+sh+arc(1)};
 const band=(cx,z0,z1,rs,part)=>{const pl=[cx-rs*C.R[0],-rs*C.R[1]],pr=[cx+rs*C.R[0],rs*C.R[1]];
  return `<path class="sh" data-part="${part}" d="${C.path([[pl[0],pl[1],z0],[pr[0],pr[1],z0],[pr[0],pr[1],z1],[pl[0],pl[1],z1]])}"/>`};
 const order=ns.map((_,j)=>j).sort((a,b)=>S3D317.dot([xs[a],0,0],V)-S3D317.dot([xs[b],0,0],V));
 const G=ns.map((n,j)=>gsWheel(C,xs[j],n,m,phs[j],fw)),rsj=ns.map(n=>Math.min(2.4*m,Math.max(.8*m,n*m/2*.14))),ztj=rsj.map(r=>fw/2+3.4*r);   /* slim shafts; the ring sits low enough that the shaft hides its far arc */
 const dn=j=>j==0?"g1":nm[j-1],att=j=>` data-part="${nm[j]}" data-sup="contact:${dn(j)}"`;
 const ol=ns.map(()=>[]),CH=7;   /* outlines in short stroked paths (a path's box is what the app's label halo tests, so one long outline over the whole wheel is slow) */
 const flush=(L,e)=>{const o=L.length&&L[L.length-1];if(o&&o.n<CH){o.d+=e;o.n++}else L.push({d:e,n:1})};
 const draw=(f,j)=>{if(f.e&&f.e.length)flush(ol[j],f.e.map(L=>"M"+L.map(pp).join("L")).join(""));return `<path class="${f.cls}"${att(j)} d="${C.path(f.pts)}"/>`};
 const rim=(f)=>{let o="";for(let i=0;i<f.pts.length;i+=f.per*4){const q=f.pts.slice(i,Math.min(f.pts.length,i+f.per*4)+1);if(i+f.per*4>=f.pts.length)q.push(f.pts[0]);o+=`<path class="ke" d="M${q.map(pp).join("L")}"/>`}return o};
 let low="",walls=[],top="",rt="";
 order.forEach(j=>{const cx=xs[j],rs=rsj[j];
  const g=G[j];
  g.pcs.forEach(p=>walls.push({z:p.z,j,p}));

  });
 walls.sort((a,b)=>a.z-b.z);
 /* consecutive faces with the same tint (pt = pl = 30, ph = pd = 10) go into one path, which halves the path count */
 const grp={pt:"pl",ph:"pd"};let wl="",cur=null,curj=-1;const fin=()=>{if(cur)wl+=`<path class="${cur.c}"${att(cur.j)} d="${cur.d}"/>`;cur=null};
 const emit=(f,j)=>{if(GSNM){const cc=f.cls;if(f.e&&f.e.length)flush(ol[j],f.e.map(L=>"M"+L.map(pp).join("L")).join(""));fin();wl+=`<path class="${cc}"${att(j)} d="${C.path(f.pts)}"/>`;return}if(f.e&&f.e.length)flush(ol[j],f.e.map(L=>"M"+L.map(pp).join("L")).join(""));const c=grp[f.cls]||f.cls;if(cur&&cur.c==c&&cur.j==j)cur.d+=C.path(f.pts);else{fin();cur={c,j,d:C.path(f.pts)}}};
 walls.forEach(w=>{const j=w.j,L=w.p.root?w.p.F:S3D317.sort(C,w.p.F.slice(0,2)).concat(w.p.F.slice(2));L.forEach(f=>emit(f,j))});fin();
 order.forEach(j=>{const cx=xs[j],rs=rsj[j],g=G[j],capT=g.cap(g.hz);
  top+=`<g class="gc${j}">`+ol[j].map(o=>`<path class="k" d="${o.d}"/>`).join("")+(g.seen(capT)?draw(capT,j)+rim(capT):"")+ringAt(cx,g.hz,rs*1.55,"hb")+
   brg(cx,ztj[j]-2*rs,rs*1.9,band(cx,g.hz,ztj[j],rs,nm[j])+ringAt(cx,ztj[j],rs,"sd",` data-part="${nm[j]}"`),nm[j])+`</g>`});
 const body=wl+top;
 return {C,F,k,body,nm,ztj,rsj,V,pp,f1,G}}

/* turning, for the ratio pair: NF frames over one tooth pitch (every wheel advances exactly one tooth, so the loop is seamless), switched with a
   discrete SMIL `display` animation like x-hline. Reduced motion or a still check (v.still, v.ph) draws one frame. Cached by geometry. */
const GSF={k:null,r:null};
/* b393: the flipbook turns every wheel one tooth per TP = 0.5 s at any Input speed, so the driver is drawn at 60/(0.5·N1) rpm
   (12 teeth: 10 rpm, 40 teeth: 3 rpm); the gears180s note says how many times slower that is than the slider's speed
   (it said "turning slowly" at every speed, which a playtester read as wrong at 3000 rpm). */
/* b357: frames per tooth pitch. 4 keeps the flipbook budget (docs/LINE_STYLE.md: 300 KB, 60 ms). 12 is smoother but 2 to 2.5 times over the size budget, so it is
   owner-only (own297) until Seth has judged it on his phone. */
const GNF=()=>{try{return typeof own297=="function"&&own297()?12:4}catch(e){return 4}};
function gsFlip(ns,xs,cols,phs,m,fw,dirs,v,ovf,ok){   /* ovf(phases,B) = extra marks that turn with the wheels, drawn in every frame (b351, gears180p); ok = its cache key */
 const mo=!(typeof RM180=="function"&&RM180())&&!v.still,NF=GNF(),TP=.5,ck=[NF,ns,xs,mo,v.ph||0,fw,m,GSNM,ok||""].join("|");
 if(GSF.k==ck)return GSF.r;
 const at=k=>phs.map((p0,j)=>p0+dirs[j]*k*360/ns[j]),fr=k=>{const b=gsBuild(ns,xs,cols,at(k),m,fw);if(ovf)b.body+=ovf(at(k),b);return b};
 let B,body="";
 if(!mo){B=fr(v.ph||0);body=B.body}
 else{for(let k=0;k<NF;k++){const b=fr(k/NF);if(!B)B=b;   /* b356: k/NF of a pitch per frame (was k whole teeth: every frame the same picture) */
   const kt=k?`0;${(k/NF).toFixed(4)};${((k+1)/NF).toFixed(4)};1`:`0;${(1/NF).toFixed(4)};1`,vals=k?"none;inline;none;none":"inline;none;none";
   body+=`<g display="${k?"none":"inline"}"><animate attributeName="display" values="${vals}" keyTimes="${kt}" calcMode="discrete" dur="${TP}s" repeatCount="indefinite"/>${b.body}</g>`}}
 return GSF.k=ck,GSF.r={B,body,mo}}

K3.pic("gears180s",(v)=>{const N1=Math.round(v.N1),N2=Math.round(v.N2),Ni=20,idl=Math.round(v.id)==1,m=1,fw=7;
 const xs=[0],ns=[N1],cols=["blue"],phs=[0];
 if(idl){xs.push((N1+Ni)/2);ns.push(Ni);cols.push("iron");phs.push(180+180/Ni);xs.push(xs[1]+(Ni+N2)/2);ns.push(N2);cols.push("orange");phs.push(180)}
 else{xs.push((N1+N2)/2);ns.push(N2);cols.push("orange");phs.push(180+180/N2)}
 const FL=gsFlip(ns,xs,cols,phs,m,fw,idl?[-1,1,-1]:[-1,1],v),B=FL.B,body=FL.body,{C,F,k,nm,ztj,V,pp,f1}=B,i=N2/N1,eta=Math.pow(.98,idl?2:1),ccol={blue:"var(--blue)",iron:"var(--mu)",orange:"var(--orange)"};

 /* arrows and labels (2D overlay, not parts) */
 /* b392 curl clearance: the curl floats just above the shaft top and runs round the back of the shaft (left, far side, right); its
    open third faces the viewer, where the old one ran along the bearing ring. Radius: at least the shaft's + 10 px on screen. */
 const crad=(rad,rs)=>Math.max(rad,rs*1.3,rs+10/B.k)+2/B.k;   /* b399: +2 px: the b392 rings sat 4.8 to 5.3 px from the hub edges (rule 6) */
 const CUE={};
 const arc=(cx,rad,col,cw,zz,j)=>{rad=crad(rad,B.rsj[j]);const pts=[],a0=cw?210:330,sw=cw?-240:240,zc=zz+1.2;   /* b374: z is up here and the view is from above, so the angle growing is counter-clockwise on screen; clockwise = the angle falling. Before b374 both arrows pointed against the wheels and the ↻ ↺ labels. */
  /* b399: a wheel too small for the hub curl (its ring would run over the teeth: ring + CGAP past the root circle) gets a short
     rotation cue instead: an arc with one head just outside the tip circle on the far side (the free side: the frame is tight
     left and right, the mesh is beside it), CCLR px clear of the tips, long enough for the tail rule (TAIL x H + H + 6 px) */
  const A=K3.ARW,rt=ns[j]/2-1.25*m;if(rad+A.CGAP/B.k>rt||C.y([cx,rad,zc])<C.y([cx,rt,fw/2])+A.CGAP){   /* the ring floats above the face, so on screen its far side climbs: test there too */const fs=Math.max(.3,Math.abs(C.y([cx,0,fw/2])-C.y([cx,1,fw/2]))/B.k),R0=ns[j]/2+m+(A.CCLR+2)/(B.k*fs),h=Math.min(70,Math.max(35,(A.H*(A.TAIL+1)+6)/(R0*B.k)*90/Math.PI));CUE[j]=R0;
   const a0c=90+(j==0?25:-25);   /* centred 25° away from the mesh, so two cues' heads don't meet over it */
   for(let q=0;q<=24;q++){const a=(a0c+(cw?h:-h)-(cw?2*h:-2*h)*q/24)*R;pts.push([cx+R0*Math.cos(a),R0*Math.sin(a),fw/2])}
   /* b401: the cue says which wheel it is about (centre and the two screen radii of its circle), for tools/arrowdir.py: a short arc
       seen at an angle has no sure centre, and beside a bigger wheel the check read that wheel's turn instead */
    const tc=[C.x([cx,0,fw/2]),C.y([cx,0,fw/2])];
    return `<g data-turn="${tc[0].toFixed(1)} ${tc[1].toFixed(1)} ${Math.abs(C.x([cx+R0,0,fw/2])-tc[0]).toFixed(1)} ${Math.abs(C.y([cx,R0,fw/2])-tc[1]).toFixed(1)}">`+K3.curl2(pts.map(q=>[C.x(q),C.y(q)]),col)+"</g>"}
 for(let q=0;q<=48;q++){const a=(a0+sw*q/48)*R;pts.push([cx+rad*Math.cos(a),rad*Math.sin(a),zc])}   /* b386: 48 steps (was 16): smooth on a 3x phone */
  return K3.curl2(pts.map(q=>[C.x(q),C.y(q)]),col)};   /* b392: the kit's flat curl (one arrow standard: 2 px, 11 px head; a direction-only curl is 240°) */
 /* label above the wheel's far rim, clear of every solid, with a short leader down to the rim (b399: above the cue, no leader, when the wheel has one) */
 const lab=(j,txt,col)=>{const cu=CUE[j],p=[xs[j],cu||ns[j]/2+m,fw/2],x=C.x(p),y=C.y(p)+(cu?6:0);return (cu?"":`<path d="M${f1(x)} ${f1(y-2)}L${f1(x)} ${f1(y-10)}" style="stroke:${col};stroke-width:.8;fill:none;opacity:.7"/>`)+(j==0?TXT(Math.max(x-4,txt.length*4.8+4),y-14,txt,"end",col,700,10):TXT(x,y-14,txt,"middle",col,700,10))};
 const last=ns.length-1,no=v.n/i;
 const ov=arc(xs[0],Math.max(3.2,N1*.2),"var(--blue)",true,ztj[0],0)+arc(xs[last],Math.max(3.2,N2*.2),"var(--orange)",idl,ztj[last],last)+
  lab(0,"driver "+N1+" teeth","var(--blue)")+lab(last,"driven "+N2+" teeth","var(--orange)")+(idl?lab(1,"idler","var(--mu)"):"");
 const mix=p=>`color-mix(in srgb,var(--gc) ${p}%,var(--s1))`,tint={pb:21,pl:30,pd:10,pt:30,ph:10,pm:18,hb:10,hc:24};
 const css=`<style>.gsx path{stroke-linejoin:round;stroke-linecap:round}`+cols.map((c,j)=>`.gsx .gc${j}{--gc:${ccol[c]}}`).join("")+Object.entries(tint).map(([c,p])=>`.gsx .${c}{fill:${mix(p)};stroke:none}`).join("")+
  `.gsx path.k{fill:none;stroke:var(--gc);stroke-width:1}.gsx path.ke{fill:none;stroke:var(--gc);stroke-width:1.2}.gsx .hb,.gsx .hc{stroke:var(--gc);stroke-width:1}`+
  `.gsx .sh{fill:color-mix(in srgb,var(--mu) 26%,var(--s1));stroke:var(--mu);stroke-width:.9}.gsx .sd{fill:color-mix(in srgb,var(--mu) 14%,var(--s1));stroke:var(--mu);stroke-width:.9}.gsx .rg{fill:none;stroke:var(--mu);stroke-width:1.6;opacity:.8}</style>`;
 return `<svg viewBox="0 0 300 212">${css}<g class="gsx">${body}<g data-line="skip">${ov}</g></g>`+TXT(8,190,"Input ↻ "+sgn(v.n)+" rpm","start","var(--blue)",700,10.5)+TXT(292,190,"Output "+(idl?"↻ ":"↺ ")+sgn(no)+" rpm","end","var(--orange)",700,10.5)+TXT(150,205,"ratio "+sgn(i)+" : 1 · torque ×"+sgn(i*eta)+(FL.mo?" · shown "+(k=>k<10?k.toFixed(1):sgn(Math.round(k)))(v.n/(60/(.5*N1)))+"× slower":" · shown still"),"middle","var(--mu)",500,9)+`</svg>`});

function gsCss(cols,kk){const ccol={blue:"var(--blue)",iron:"var(--mu)",orange:"var(--orange)"},mix=p=>`color-mix(in srgb,var(--gc) ${p}%,var(--s1))`,tint={pb:21,pl:30,pd:10,pt:30,ph:10,pm:18,hb:10,hc:24};
 return `<style>.gsx path{stroke-linejoin:round;stroke-linecap:round}`+cols.map((c,j)=>`.gsx .gc${j}{--gc:${ccol[c]}}`).join("")+Object.entries(tint).map(([c,p])=>`.gsx .${c}{fill:${mix(p)};stroke:none}`).join("")+
  `.gsx path.k{fill:none;stroke:var(--gc);stroke-width:1}.gsx path.ke{fill:none;stroke:var(--gc);stroke-width:1.2}.gsx .hb,.gsx .hc{stroke:var(--gc);stroke-width:1}`+
  `.gsx .sh{fill:color-mix(in srgb,var(--mu) 26%,var(--s1));stroke:var(--mu);stroke-width:.9}.gsx .sd{fill:color-mix(in srgb,var(--mu) 14%,var(--s1));stroke:var(--mu);stroke-width:.9}.gsx .rg{fill:none;stroke:var(--mu);stroke-width:1.6;opacity:.8}</style>`}

/* ===== gears180p: parts of a spur gear (line style, 2026-12-10): the gsBuild pair, tilted 40 deg, with the named part
   marked in orange on the top faces (a 2D overlay in data-line="skip", projected from true 3D circles/teeth) ===== */
K3.pic("gears180p",(v)=>{const m=v.m,N1=Math.round(v.N1),N2=Math.round(v.N2),hl=Math.round(v.hl)||0,fw=6*m;
 const r1=m*N1/2,r2=m*N2/2,a=r1+r2,ph2=180+180/N2,xs=[0,a],ns=[N1,N2],cols=["blue","iron"],phs=[0,ph2];
 const zt=fw/2+.05*m,O="var(--orange)";
 /* b351 (Seth, phone: "now nothing spins in the gears"): the pair turns like gears180s (a 4-frame flipbook over one tooth pitch). The marks
    that sit on teeth (Tooth, Addendum, Dedendum) are drawn in every frame at that frame's phase; the pitch circles and the backlash ring do not turn. */
 const FL=gsFlip(ns,xs,cols,phs,m,fw,[-1,1],v,(P,b)=>{const s=tooth(P[1],b);return s?`<g data-line="skip">${s}</g>`:""},"p"+hl),B=FL.B,{C,k,ztj,pp,f1}=B,body=FL.body;
 const ring=(cx,rho,z)=>{const o=[];for(let q=0;q<96;q++){const t=q/96*2*Math.PI;o.push([cx+rho*Math.cos(t),rho*Math.sin(t),z])}return C.path(o)};
 let ov="";
 function st(w,d){return `style="fill:none;stroke:${O};stroke-width:${w}"${d?` stroke-dasharray="${d}"`:""}`}
 function fl(){return `style="fill:color-mix(in srgb,${O} 55%,var(--s1));stroke:${O};stroke-width:1"`}
 function tooth(p2,b){const pq=b.pp,rg=(cx,rho,z)=>{const o=[];for(let q=0;q<96;q++){const t=q/96*2*Math.PI;o.push([cx+rho*Math.cos(t),rho*Math.sin(t),z])}return b.C.path(o)},
   pl=(pts,z,cx)=>"M"+pts.map(q=>pq([cx+q[0],q[1],z])).join("L")+"Z";
  if(hl==0){const kk=Math.round((135-ph2)/(360/N2)),ii=((kk%N2)+N2)%N2;return `<path ${fl()} d="${pl(gearPts(N2,m,p2,{one:ii,bl:.05*m}),zt,a)}"/>`}
  if(hl==2){let o="",dd="";for(let q=0;q<N2;q++){dd+=pl(addPts(N2,m,p2,q,.05*m),zt,a);if(q%6==5||q==N2-1){o+=`<path ${fl()} d="${dd}"/>`;dd=""}}return o}
  if(hl==3){return `<path style="fill:color-mix(in srgb,${O} 55%,var(--s1));fill-rule:evenodd;stroke:${O};stroke-width:1" d="${rg(a,r2,zt)}${rg(a,r2-1.25*m,zt)}"/>${(()=>{const P=gearPts(N2,m,p2,{bl:.05*m}).map(q=>pq([a+q[0],q[1],zt+.02])),n=P.length,CH=Math.ceil(n/Math.max(1,Math.ceil(N2/6)));let o="";for(let i=0;i<n;i+=CH)o+=`<path ${st(.9)} d="M${P.slice(i,i+CH+1).concat(i+CH>=n?[P[0]]:[]).join("L")}"/>`;return o})()}`}
  return ""}
 if(hl==1){ov=`<path ${st(1.8,"5 3")} d="${ring(0,r1,zt)}"/><path ${st(1.8,"5 3")} d="${ring(a,r2,zt)}"/><circle cx="${f1(C.x([r1,0,zt]))}" cy="${f1(C.y([r1,0,zt]))}" r="3.2" style="fill:${O};stroke:none"/>`}
 if(hl==4){const px=r1,rr=Math.max(2.4*m,3);ov=`<path ${st(2)} d="${ring(px,rr,zt)}"/><circle cx="${f1(C.x([px,0,zt]))}" cy="${f1(C.y([px,0,zt]))}" r="2.6" style="fill:${O};stroke:none"/>`}
 const lab=(j,txt,col)=>{const p=[xs[j],ns[j]*m/2+m,fw/2],x=C.x(p),y=C.y(p);return `<path d="M${f1(x)} ${f1(y-2)}L${f1(x)} ${f1(y-10)}" style="stroke:${col};stroke-width:.8;fill:none;opacity:.7"/>`+TXT(x,y-14,txt,"middle",col,700,10)};
 const cap=["Tooth: each one pushes a tooth of the mating gear","Pitch circles roll on each other: d = m·N","Addendum: tooth height above the pitch circle, m","Dedendum: depth below the pitch circle, 1.25 m","Backlash: a small gap so mating teeth don't jam"][hl];
 const Lm=[2,5,10,20,50,100,200].find(l=>l*k>=30)||200,Lp=Lm*k;
 return `<svg viewBox="0 0 300 212">${gsCss(cols)}<g class="gsx">${body}<g data-line="skip">${ov}</g></g>`+lab(0,"pinion N₁ = "+N1,"var(--blue)")+lab(1,"gear N₂ = "+N2,"var(--tx)")+
  TXT(150,186,cap,"middle","var(--orange)",600,10)+`<g data-line="skip"><path d="M10 200.5H${fx(10+Lp)}" style="stroke:var(--mu);stroke-width:3;fill:none"/></g>`+TXT(16+Lp,203,Lm+" mm","start","var(--mu)",500,9)+TXT(290,203,"blue: pinion · grey: gear","end","var(--mu)",500,9)+`</svg>`});

/* depth hook for the check (docs/LINE_STYLE.md rule 4): the merged paths above hold several faces, so the hook draws the same
   faces unmerged, in the same paint order, and returns them as the check's flat-colour render. */
function gsDepth(id){return (v,ph)=>{const cam0=S3D317.cam,REC=new Map();S3D317.cam=o=>{const C=cam0(o),p0=C.path;C.path=pts=>{const s=p0(pts);REC.set("D"+s,pts.map(p=>[C.x(p),C.y(p),C.z(p)]));return s};return C};
 let r;GSNM=1;try{try{DEMOS[id].run(Object.assign({},v,{still:1,ph:(ph+.5)%1}),v)}catch(e){}REC.clear();r=DEMOS[id].run(Object.assign({},v,{still:1,ph}),v)}finally{S3D317.cam=cam0;GSNM=0}
 if(!r||!r.svg||!REC.size)return null;
 const box=document.createElement("div");box.style.cssText="position:absolute;visibility:hidden";document.body.appendChild(box);box.innerHTML=r.svg;const svg=box.querySelector("svg"),F=[],keep=[];
 for(const e of svg.querySelectorAll("path")){const pts=REC.get("D"+e.getAttribute("d")),cs=getComputedStyle(e);
  if(!pts||cs.fill=="none"){keep.push([e,-1]);continue}F.push({cls:e.getAttribute("class")+(e.closest("[class^=gc]")?e.closest("[class^=gc]").getAttribute("class"):""),col:[0,0,0],p:pts});keep.push([e,F.length-1])}
 for(const [e,k] of keep){if(k<0){e.remove();continue}e.removeAttribute("class");e.setAttribute("style",`fill:rgb(${k%256},${k>>8},0);stroke:none;opacity:1`)}
 svg.querySelectorAll("style,text,circle,rect,line,polyline").forEach(x=>x.remove());
 const vb=svg.getAttribute("viewBox"),inner=svg.innerHTML;box.remove();return {vb,svg:inner,F,hook:1}}}
try{S3D317.depth=S3D317.depth||{};["gears180s","gears180p"].forEach(i=>{S3D317.depth[i]=gsDepth(i);S3D317.depth[i+"@3d"]=gsDepth(i+"@3d")})}catch(e){}

/* K3.pic drops the demo's second run argument (the starting values b), so demos that need it use wrapB: register
   with K3.reg, then replace run on the same entry with one that passes (v,b) through. */
function wrapB(id,draw){K3.reg(id,old=>Object.assign({},old,{run(v){return old.run(v)}}));
 const e=K3.NEW[id];if(!e)return;const old=K3.OLD[id];
 e.run=function(v,b){const q=K3._cur;K3._cur=id;try{const r=old.run(v,b);try{const s=draw(v,r,b);if(s)r.svg=s}catch(x){if(location.hostname=="localhost")console.warn("d3 "+id+": "+x.message)}return r}finally{K3._cur=q}}}   /* review 5: K3._cur names the lab while it draws (its word table and no-word list are keyed by it) */
/* 3D scene on top, then the demo's own 2D plot under it. The plot is read from the old svg: the old picture may or may
   not already be stacked above it (PIC121), so look for the translated group. Returns {plot, h} or null. */
function plotOf(svg){const m=String(svg).match(/^<svg viewBox="0 0 ([\d.]+) ([\d.]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);if(!m)return null;
 const t=m[3].match(/<g transform="translate\(0 ([\d.]+)\)">([\s\S]*)<\/g>$/);
 if(t&&/^(<style>[\s\S]*?<\/style>)?<g stroke="none">/.test(m[3]))return {inner:t[2],h:+m[2]-+t[1]};
 return {inner:m[3],h:+m[2]}}
/* picture stacked on its own plot: ph = height of the 3D part, draw(S, W, H) fills the scene */
function stackPlot(svg,ph,mk,extra){const pl=plotOf(svg);if(!pl)return "";const S=mk(300,ph+pl.h);
 return S.svg(`<g transform="translate(0 ${ph})">${pl.inner}</g>`+(extra||""))}
/* stop PIC121 (v121) from stacking the old 2D picture on top of this one when the d3 flag is on */
function noStack(id){const e=K3.NEW[id];if(e)e.run.p121=1}

/* ===== cantilever: Bend a cantilever (the steel-bar bending lab) ===== */
/* b393 (Seth picked option C): the view rescales in steps so the bar always fits and keeps moving. Steps CV393.S =
   ×1, ×0.5, ×0.25, ×0.1, ×0.05, ×0.025, ×0.01 … (ratio 2, 2, 2.5 per decade, as far as the slider corners need:
   δ max 742 m at P 2000 N, L 2 m, h 5, b 10, aluminium). The drawn deflection is δ·s px and never passes K = 70 px.
   Hysteresis: step out the moment δ·s > K; step back in only when δ·s_bigger ≤ 0.9 K, so a drag that hovers at a
   boundary cannot flicker. A step change zooms 250 ms (ease in-out, geometric between the scales) by redrawing the lab
   on rAF; Reduce Motion cuts at once. Both flash the orange "view ×" label (CSS, 0.8 s). State per lab (key: its DBASE
   object), so a fresh lab (or a check calling run) starts at the smallest step that fits. */
const CV393={K:70,HY:.9,MS:250,S:[...Array(24)].map((_,i)=>[1,.5,.25][i%3]*10**-Math.floor(i/3)),W:new WeakMap(),
 fit(d){let i=0;while(i<CV393.S.length-1&&d*CV393.S[i]>CV393.K)i++;return i},
 rm(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}},
 lab(b){try{for(const p in DBASE)if(DBASE[p]===b)return p}catch(e){}return null},
 /* returns {k: step, s: scale to draw now, fl: ms since the last step change or -1} */
 step(d,b){const W=CV393.W,S=CV393.S,K=CV393.K,now=performance.now();let o=b&&typeof b=="object"?W.get(b):null;
  if(!o){const k=CV393.fit(d);o={k,t0:-1e9,s0:S[k]};if(b&&typeof b=="object")W.set(b,o);return {k,s:S[k],fl:-1}}
  let k=o.k;if(d*S[k]>K)k=CV393.fit(d);else while(k>0&&d*S[k-1]<=CV393.HY*K)k--;
  if(k!=o.k){const cur=CV393.now(o,now);o.s0=Math.max(.4*K,Math.min(1.05*K,d*cur))/Math.max(d,1e-9);o.k=k;o.t0=now;o.tf=now;
   const p=CV393.lab(b);if(!p||CV393.rm())o.t0=now-CV393.MS;else if(typeof demoU=="function"&&!o.raf){const tick=()=>{o.raf=0;if(!document.querySelector(`.demo[data-p="${p}"]`))return;
     try{demoU(p)}catch(e){}if(performance.now()-o.t0<CV393.MS)o.raf=requestAnimationFrame(tick)};o.raf=requestAnimationFrame(tick)}}
  return {k,s:CV393.now(o,now),fl:o.tf!=null&&now-o.tf<800?now-o.tf:-1}},
 now(o,t){const s1=CV393.S[o.k],u=Math.min(1,Math.max(0,(t-o.t0)/CV393.MS));if(u>=1)return s1;const e=u<.5?4*u*u*u:1-(-2*u+2)**3/2;return o.s0*(s1/o.s0)**e},
 tick(s){const raw=18/s,p=10**Math.floor(Math.log10(raw));for(const m of [1,2,5,10])if(m*p>=raw-1e-9)return m*p;return 10*p},
 num(s){return s>=1?"1":String(+s.toPrecision(2))}};
try{window.CV393=CV393}catch(e){}   /* for the sweep check */
try{if(!document.getElementById("css393")){const e=document.createElement("style");e.id="css393";e.textContent="@keyframes fl393{0%,50%{opacity:.2}25%,100%{opacity:1}}";document.head.appendChild(e)}}catch(e){}   /* the scale line's flash, once in <head> (a <style> inside the picture made every redraw recalc the page's styles) */
wrapB("cantilever",(v,r,b)=>{b=b||{P:500,L:1,h:20,b:20,E:200};
 const E=v.E*1e3,Lm=v.L*1e3,I=v.b*v.h**3/12,d=v.P*Lm**3/(3*E*I),db=b.P*(b.L*1e3)**3/(3*b.E*1e3*(b.b*b.h**3/12));
 const VS=CV393.step(Math.max(d,db),b),sc=VS.s,sk=CV393.S[VS.k];
 const len=L=>46+140*(L-.2)/1.8,Lp=len(v.L),Lb=len(b.L),K=CV393.K,dd=Math.min(d*sc,K*1.05),ddb=Math.min(db*sc,K*1.05);
 CV393.last={d,k:VS.k,s:sc,dd};
 const hp=6+v.h*.55,bp=5+v.b*.5,yaw=-16,cyw=Math.cos(yaw*R);
 const S=K3.scene({W:300,H:282,s:1,at:[0,0,0],yaw,pitch:13,d:0,cx:34,cy:80,line:true});
 const yc=(x,D)=>-D*x*x*(3-x)/2,al=n=>Math.atan2(-D3(n),1);
 const curve=(D,Lx,u)=>[u*Lx,yc(u,D)];
 const dy=(x,D)=>-D*(6*x-3*x*x)/2;                                /* d(yc)/du */
 const sect=(D,Lx,u,sy,sz)=>{const [X,Y]=curve(D,Lx,u),sl=dy(u,D)/Lx,a=Math.atan(sl),nx=-Math.sin(a),ny=Math.cos(a);return [X+nx*sy*hp/2,Y+ny*sy*hp/2,sz*bp/2]};
 /* wall (line style): a hatched fixed support; the bar runs 12 px into it (the clamped length; the model's
    fixed end is still x = 0, so nothing about the numbers changes) */
 S.box([-6,0,0],[12,hp,bp],{c:"blue",dp:"beam",zb:-200});
 S.wall([-17,-6,0],[34,176,86],"beam",{zb:-100});
 /* ghost of the starting beam */
 if(Math.abs(d-db)>.02||Math.abs(Lp-Lb)>.5){const g=[];for(let i=0;i<=24;i++)g.push([i/24*Lb,yc(i/24,ddb)+hp/2*0+0,bp/2+.4]);S.path(g,"mu",1.3,"4 4",{top:1})}
 /* ghost of the starting bar (dashed), as in the old lab */
 if(Math.abs(d-db)>.02||Math.abs(Lp-Lb)>.5){const g=[];for(let i=0;i<=24;i++)g.push([i/24*Lb,yc(i/24,ddb),bp/2+.4]);S.path(g,"mu",1.4,"4 4",{top:1})}
 /* the bar: four sheets and an end cap */
 const nu=22,mat={c:"blue",dp:"beam"};
 const face=(sy,sz,sy2,sz2)=>S.surf((u,vv)=>{const A=sect(dd,Lp,u,sy,sz),B=sect(dd,Lp,u,sy2,sz2);return [A[0]+(B[0]-A[0])*vv,A[1]+(B[1]-A[1])*vv,A[2]+(B[2]-A[2])*vv]},nu,1,mat);
 face(1,-1,1,1);face(-1,-1,-1,1);face(1,1,-1,1);face(1,-1,-1,-1);
 S.poly([sect(dd,Lp,1,1,-1),sect(dd,Lp,1,1,1),sect(dd,Lp,1,-1,1),sect(dd,Lp,1,-1,-1)],{c:"blue",dp:"beam",zb:2});
 /* load and deflection */
 const tip=curve(dd,Lp,1),al_=16+34*v.P/2000,top=tip[1]+hp/2;
 S.arrow([tip[0],top+al_+8,0],[tip[0],top+1,0],"orange",{w:1.4+1.6*v.P/2000});
 S.label([tip[0],top+al_*.5+4,0],"P = "+sgn(v.P)+" N",{dx:12,dy:4,a:"start",c:"orange",w:700});
 const ty=tip[1]-hp/2,xg=Lp+9;
 S.line([0,0,bp/2+.4],[xg+3,0,bp/2+.4],"mu",.9,"3 3",{top:1});
 if(dd>5)S.arrow([xg,0,bp/2+.4],[xg,ty-hp/2+hp/2,bp/2+.4],"orange",{tick:1,exact:1});   /* b399: the δ marker is a displacement (both ends are geometry), drawn thin: under b392's standard size it read as a second load arrow */
 /* length */
 const xl=Lp*cyw+34;
 /* b393: true δ always; the scale line (orange once the view has stepped out, flashing on a step change); the small-
    deflection marker past δ = L/10; a grid behind the picture with its lines at mm ticks (drawn at the live scale, so
    they crowd together when the view steps out) labelled in a column at the right */
 const zl=sk<1?"view ×"+CV393.num(sk)+" · 1 mm = "+CV393.num(sk)+" px":"drawn 1 mm = 1 px";
 let ex=TXT(44,16,"δ = "+sgn(d)+" mm","start","var(--orange)",700,12)+
  (VS.fl>=0?`<g style="animation:fl393 .8s linear ${-Math.round(VS.fl)}ms both">`:"<g>")+
  TXT(44,29,zl,"start",sk<1?"var(--orange)":"var(--mu)",sk<1?700:500,9)+"</g>"+
  (d>Lm/10?TXT(44,41,"δ over L/10: past small-deflection theory","start","var(--mu)",500,9):"")+`<path d="M34 176H${fx(xl)}M34 172v8M${fx(xl)} 172v8" style="fill:none;stroke:var(--fa);stroke-width:1"/>`+TXT((34+xl)/2,171,"L = "+v.L.toFixed(2)+" m","middle","var(--mu)",600,10);
 /* section inset: b × h with the load along h */
 const cx=262,cy=34,k=.62,bw=(14+v.b*.9)*k,bh=(10+v.h*1)*k,aw=1.2+1.2*v.P/2000;
 ex+=TXT(cx,10,"section","middle","var(--mu)",600,9.5)+`<path d="M${cx} 13V${fx(cy-bh/2-3)}" style="stroke:var(--orange);stroke-width:${fx(aw)}"/><path d="M${cx} ${fx(cy-bh/2-1)}l-3.5 -6h7z" style="fill:var(--orange);stroke:none"/>`+
  `<rect x="${fx(cx-bw/2)}" y="${fx(cy-bh/2)}" width="${fx(bw)}" height="${fx(bh)}" style="fill:color-mix(in srgb,var(--blue) 18%,transparent);stroke:var(--blue);stroke-width:1.6"/>`+
  TXT(cx,cy+bh/2+11,"b = "+v.b,"middle","var(--mu)",600,9.5)+TXT(cx+bw/2+5,cy+3,"h = "+v.h,"start","var(--mu)",600,9.5);
 /* shear and moment diagrams, as before, under the bar */
 const X0=34,X1=34+Lp*cyw,vh=Math.max(4,Math.min(22,22*v.P/1000)),hm=Math.max(4,Math.min(40,40*v.P*v.L/1500));
 ex+=TXT(16,192,"Shear V = P = "+sgn(v.P)+" N","start","var(--tx)",600,10)+`<path d="M${X0} 220H${fx(X1)}" style="stroke:var(--fa);stroke-width:1.2"/><rect x="${X0}" y="${fx(220-vh)}" width="${fx(X1-X0)}" height="${fx(vh)}" style="fill:color-mix(in srgb,var(--blue) 26%,transparent);stroke:var(--blue);stroke-width:1.4"/>`+
  TXT(16,240,"Moment M, max PL = "+sgn(v.P*v.L)+" N·m at the wall","start","var(--tx)",600,10)+`<path d="M${X0} 278H${fx(X1)}" style="stroke:var(--fa);stroke-width:1.2"/><path d="M${X0} 278V${fx(278-hm)}L${fx(X1)} 278z" style="fill:color-mix(in srgb,var(--orange) 26%,transparent);stroke:var(--orange);stroke-width:1.4"/>`;
 /* grid (b393): world plane of the ghost, from the wall to past the tip; tick labels skip the P label's box */
 const tk=CV393.tick(sc),zg=bp/2+.4,pl=S.P([tip[0],top+al_*.5+4,0]),pw=String("P = "+sgn(v.P)+" N").length*11*.58,
  px0=Math.max(3,Math.min(pl[0]+12,300-pw-3)),py=pl[1]+4,xe=x=>{const a=S.P([0,0,zg]),c=S.P([1,0,zg]);return (x-a[0])/(c[0]-a[0])};
 let gr="",un=0;for(let i=0;i<12&&!S.turned&&i*tk*sc<=K*1.05+1e-6;i++){   /* day-spin: the mm grid reads only at the home view (its labels sit in a fixed column); turned, it is left out */const m=i*tk,y=-m*sc,a=S.P([0,y,zg]),c=S.P([xe(254),y,zg]);
  gr+=`<path d="M${fx(a[0])} ${fx(a[1])}L${fx(c[0])} ${fx(c[1])}" style="fill:none;stroke:var(--mu);stroke-width:.6;opacity:.45"/>`;
  const ty=c[1]+3.5,tl=Number(+m.toPrecision(3)).toLocaleString("en-US")+(un?"":" mm"),tw=tl.length*9*.56;
  if(!(px0<297&&px0+pw>297-tw&&ty>py-11&&ty-9<py+3)){gr+=TXT(297,ty,tl,"end","var(--mu)",500,9);un=1}}
 return S.svg('<g data-line="skip">'+ex+'</g>').replace(/^(<svg[^>]*>)/,'$1<g data-line="skip" data-grid393="1">'+gr+'</g>')});


/* ===== key: shaft key in shear (mech1), with the τ-vs-length plot kept below ===== */
K3.pic("key",(v,r)=>{const T=+v.T,d=+v.d,w=+v.w,L=+v.L,tau=2*T*1000/d/(w*L);
 const Lh=L+16,Ls=Lh+60,Rin=d/2,Rout=d*.95,hk=w*.9,yaw=-28,pit=26,ph=184,pl=plotOf(r.svg);if(!pl)return "";
 const Wx=Ls*Math.cos(yaw*R)+2*Rout*Math.sin(-yaw*R),Hy=2*Rout*Math.cos(pit*R)+Ls*Math.sin(-yaw*R)*Math.sin(pit*R)+Rin*.6;
 const sc=Math.min(.86*300/Wx,.96*(ph-34)/Hy);   /* b392: room on the right for the torque curl */
 const S=K3.scene({W:300,H:ph+pl.h,s:sc,at:[9+10/sc,Rin*.35,0],yaw,pitch:pit,d:0,cy:ph*.5+14,line:true,nt:true});
 const xs=18;   /* b392: the shaft sticks out further on the near (right) side, so the torque curl has a plain length clear of the hub (curl clearance) */
 S.cyl([-Ls/2+xs,0,0],[Ls/2+xs,0,0],Rin,{c:"steel",dp:"shaft",ds:"contact:key"},{n:12});
 /* hub: the near half is cut away so the key shows; far half shell only (angles a0..180 deg on the far side) */
 const pa=Math.max(35,Math.min(75,Math.asin(Math.min(.95,(w/2+3)/Rin))/R+8))*R,pb=Math.PI,ang=u=>pa+(pb-pa)*u,hm={c:"alu",dp:"hub",ds:"contact:key",zb:-40},X=q=>-Lh/2+Lh*q;
 const hp=(rr,a,x)=>[x,rr*Math.cos(a),-rr*Math.sin(a)];
 S.surf((u,vv)=>hp(Rout,ang(u),X(vv)),10,3,hm);
 S.surf((u,vv)=>hp(Rin*1.003,ang(u),X(vv)),8,3,hm);
 [0,1].forEach(e=>S.surf((u,vv)=>hp(Rin+(Rout-Rin)*vv,ang(u),X(e)),10,1,hm));
 [pa,pb].forEach(a=>S.surf((u,vv)=>hp(Rin+(Rout-Rin)*u,a,X(vv)),1,3,Object.assign({cut:1,hx:[1,0,0]},hm)));   /* the hub's two cut faces: section lining in the new drawing (shaft and key, cut along their length, stay plain) */
 /* the key (asked about): blue, sitting in the shaft's keyway */
 const yb=Math.sqrt(Rin*Rin-w*w/4),yt=Rin+hk/2;S.box([0,(yb+yt)/2,0],[L,yt-yb,w],{c:"blue",dp:"key",ds:"contact:shaft",zb:20});
 const y0=Rin,rect=[[-L/2,y0,-w/2],[L/2,y0,-w/2],[L/2,y0,w/2],[-L/2,y0,w/2],[-L/2,y0,-w/2]];
 S.path(rect,"var(--tx)",1.6,"4 3",{top:1});   /* the shear plane: neutral dashes, no red verdict colour in the picture (lab colour rule) */
 const a1=Math.min(24,10+w*1.2);
 S.arrow([L*.24,y0+hk*.36,-w/2-a1-6],[L*.24,y0+hk*.36,-w/2-1],"orange");S.arrow([-L*.24,y0+hk*.14,w/2+a1+6],[-L*.24,y0+hk*.14,w/2+1],"orange");   /* b392: the pair sits a quarter key apart along the shaft, both above the shaft surface, so neither arrow covers the other */
 /* torque T: an arc wrapped round the shaft, 300° from the near side (+z) round the back to the near side, so the arrowhead
    is in front; the kit leaves out the far half where the shaft covers it (rule 13, as shaft110) */
 S.curl([Lh/2+30,0,0],[1,0,0],Rin+9,{v,val:q=>+q.T,rims:[[-30,Rout]]});   /* on the bare shaft end (past its end face when the shaft is too thick for a clear ring there); the hub's end face is a rim the kit cannot see (curl clearance) */   /* b392: the kit's curl; tail fixed on the near side, the head end advances with T */
 S.label([-Lh/2,Rout*.5,-Rout*.8],"hub (half cut)",{dx:-30,dy:-20,a:"end",c:"mu",w:700,lead:true});
 S.label([-Ls/2+xs+6,-Rin,0],"shaft",{dx:-22,dy:34,a:"end",c:"mu",w:700,lead:true});   /* b392: under the far end, clear of the curl */
 S.label([0,yt,w/2],"key",{dx:-8,dy:-46,a:"middle",c:"blue",w:700,lead:true});
 return S.svg('<g data-line="skip"><g transform="translate(0 '+ph+')">'+pl.inner+'</g>'+TXT(8,14,"shear plane "+w+"×"+L+" mm","start","var(--tx)",600,10)+TXT(8,27,"τ "+sgn(tau)+" MPa","start","var(--orange)",700,11)+TXT(292,14,"T = "+sgn(T)+" N·m","end","var(--orange)",600,10)+'</g>').replace(/(<path d="M\d+(?:\.\d+)? )[\d.]+(a6 6 0 1 1 9 -3m0 -4v4h-4")/,"$1"+(ph-9)+"$2")});   /* the turn-back icon sits at the 3D picture's own bottom-right corner, above the plot, so it never lands on the plot's last axis number ("80") */
noStack("key");

/* ===== bolt: preloaded bolted joint (mech-machine-1 / bolt), with the force-vs-load plot kept below (line style) ===== */
K3.pic("bolt",(v,r)=>{const Fi=+v.Fi,C=+v.C,P=+v.P,Fb=Math.max(Fi+C*P,P),Fc=Math.max(0,Fi-(1-C)*P),sep=Fc<=0&&P>0,q=Math.min(1,Fb/30);
 /* b396: the plates touch while any clamp force is left; past separation (P > Fi/(1-C), clamp force 0) the joint opens by
    (P - Fi/(1-C))/kb, drawn exaggerated as a gap that grows with P (it stayed closed under "separated", contradicting the caption) */
 const th=17,gap=sep?2.5+Math.min(5,(P-Fi/(1-C))*.45):0;
 /* local copy of stackPlot: the kept 2D plot goes in a data-line="skip" group (line style ignores it) */
 const pl=plotOf(r.svg);if(!pl)return "";const ph=184,cl=Math.max(0,Math.min(20,20*Fc/20));
 return ((W,H)=>{
  const S=K3.scene({W,H,s:1.24,at:[0,2,0],yaw:-22,pitch:19,d:0,cy:ph*.5+14,line:true,nt:true});
  const yT=th/2+gap/2,yB=-th/2-gap/2,top=th+gap/2,bot=-th-gap/2;
  S.box([0,yB,0],[196,th,60],{c:"alu",dp:"pb",ds:sep?undefined:"bolted:pt"});S.box([0,yT,0],[196,th,60],{c:"alu",dp:"pt",ds:sep?undefined:"bolted:pb"});
  /* bolt: shank passes through both plates, hex head on top, hex nut under, washers against the plates */
  S.cyl([0,bot-9,0],[0,top+8,0],6,sep?{c:"blue",dp:"bolt",zb:-100}:{c:"blue",dp:"bolt"},{n:16});   /* open joint: the shank sits mid-plate, behind the plates' front faces */
  S.cyl([0,top,0],[0,top+2.2,0],13,{c:"alu",dp:"wt",ds:"bolted:pt"},{n:20});S.cyl([0,top+2.2,0],[0,top+10,0],11.5,{c:"blue",dp:"bolt",ds:"bolted:wt"},{n:6,hex:1});
  S.cyl([0,bot-2.2,0],[0,bot,0],13,{c:"alu",dp:"wb",ds:"bolted:pb"},{n:20});S.cyl([0,bot-11,0],[0,bot-2.2,0],11.5,{c:"blue",dp:"bolt",ds:"bolted:wb"},{n:6,hex:1});
  /* external load P pulls the plates apart; the clamp force pushes them together under head and nut */
  const pa=8+24*P/30;if(P>0)[-80,80].forEach(x=>{S.arrow([x,top,0],[x,top+pa,0],"orange",{w:2.6});S.arrow([x,bot,0],[x,bot-pa,0],"orange",{w:2.6})});
  if(cl>1)[-34,34].forEach(x=>{S.arrow([x,top+cl+4,0],[x,top+2,0],"ok",{w:2.4});S.arrow([x,bot-cl-4,0],[x,bot-2,0],"ok",{w:2.4})});
  S.label([13,top+6,0],"bolt "+sgn(Fb)+" kN",{dx:34,dy:-28,a:"start",c:q>.6?"bad":"blue",w:700,lead:true});
  return S})(300,ph+pl.h).svg('<g data-line="skip"><g transform="translate(0 '+ph+')">'+pl.inner+'</g>'+TXT(8,16,sep?"separated: the bolt takes all of P":cl>1?"clamp "+sgn(Fc)+" kN left":"clamp nearly gone","start",sep?"var(--bad)":"var(--ok)",700,10.5)+TXT(292,16,"P "+P+" kN","end","var(--orange)",700,10.5)+'</g>')});
noStack("bolt");

/* ===== x-hline (2026-12-10, prototype, not in the Lab): gears180h drawn in the bevel's line-and-tint style =====
   The reference for the app's "line style" (docs/LINE_STYLE.md). Built on S3D317 (v317) and the bevel's palette (v316):
   - every face is filled with a flat tint picked by its ROLE (flank up/down, top land, end face, root), and outlined
     in the part's colour only along REAL edges (tooth tips, roots, end profiles), never along construction seams;
   - curved surfaces are cut into short pieces along the face (≤ 0.3 rad of twist each) so each piece is nearly flat:
     its Newell normal is right for culling and its centre is right for sorting. Pieces get a seam-coloured stroke
     (same as their fill) so no background shows between them, and outline strokes go on top as open polylines;
   - painted far to near: root strips and tooth pieces together, each by its centre depth (a root strip by its middle on
     the root circle, a tooth piece by its pitch-line centre; flanks, then top land). Painting every root strip first
     let far lower teeth show over near root strips (check.py line, 2026-12-10);
     end faces last/first by which way they face; hardware (shaft, rings, centre line) split at the gear;
   - turning: a flipbook of NF = 8 frames over one tooth pitch (SMIL on `display`, so hidden frames cost no layout) (the picture repeats every pitch), switched with SMIL;
     reduced motion or a still check gets frame 0. */
const HLC={k:null,g:null};   /* last built gear (frames depend only on type and ψ, not on Fₜ) */
function hlineSvg(v){
 const ty=Math.round(v.ty),psi=ty?v.psi:0,tn=Math.tan(psi*R),Ft=v.Ft,Fa=Ft*tn;
 const N=12,rp=2.8,m=2*rp/N,ra=rp+m,rf=rp-1.25*m,F=6.2,A=20*R,inv=a=>Math.tan(a)-a,hb=Math.PI/(2*N)+inv(A),rb=rp*Math.cos(A);
 const C=S3D317.cam({az:-20,el:16,scale:21,ox:150,oy:110}),face=S3D317.face,V=C.V,dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const seen=f=>S3D317.facing(C,f)>0;
 const tw=x=>ty==2?tn*Math.abs(x)/rp:tn*x/rp;
 const K=7,fl=[[rf,hb]],r0=Math.max(rb,rf);for(let k=0;k<=K;k++){const rr=r0+(ra-r0)*k/K;fl.push([rr,hb-inv(Math.acos(Math.min(1,rb/rr)))])}
 const at=fl[fl.length-1][1],halves=ty==2?[[-F/2,0],[0,F/2]]:[[-F/2,F/2]];
 const nseg=(x0,x1)=>Math.max(1,Math.ceil(Math.abs(tn*(x1-x0)/rp)/.3));
 /* one face: fill polygon pts, outline polylines e (3D), role class */
 const fc=(pts,inside,cls,e)=>{const f=face(pts,inside,cls);f.e=e||[];return f};
 const draw=f=>`<path class="${f.cls}" d="${C.path(f.pts)}"/>`+(f.e.length?`<path class="k" d="${f.e.map(L=>"M"+L.map(C.pp).join("L")).join("")}"/>`:"");
 function gear(rot){
  const P=(rr,th,x)=>{const a=th+rot+tw(x);return [x,-rr*Math.sin(a),rr*Math.cos(a)]};
  const pcs=[];
  for(let i=0;i<N;i++){const c=i*2*Math.PI/N,cn=c+2*Math.PI/N;
   for(const [x0,x1] of halves){const S=nseg(x0,x1);
    for(let j=0;j<S;j++){const xa=x0+(x1-x0)*j/S,xb=x0+(x1-x0)*(j+1)/S,ea=j==0,eb=j==S-1,xm=(xa+xb)/2,ax=[xm,0,0];
     const prof=(x,sg)=>fl.map(([rr,a])=>P(rr,c+sg*a,x)),T=[];
     for(const sg of [-1,1]){const rA=P(rf,c+sg*hb,xa),rB=P(rf,c+sg*hb,xb),tA=P(ra,c+sg*at,xa),tB=P(ra,c+sg*at,xb);
      const pB=eb?prof(xb,sg):[rB,tB],pA=ea?prof(xa,sg).reverse():[tA,rA];
      const e=[[rA,rB],[tB,tA]];if(eb)e.push(prof(xb,sg));if(ea)e.push(prof(xa,sg));
      const f=fc([...pB,...pA],P(rp*.9,c,xm),"",e);f.cls=f.n[2]>.25?"pl":f.n[2]<-.35?"pd":"pb";T.push(f)}
     const tl=[P(ra,c-at,xa),P(ra,c-at,xb),P(ra,c+at,xb),P(ra,c+at,xa)];
     T.push(fc(tl,ax,"pt",[[tl[0],tl[1]],[tl[2],tl[3]],...(eb?[[tl[1],tl[2]]]:[]),...(ea?[[tl[3],tl[0]]]:[])]));
     pcs.push({F:T,z:dot(P(rp,c,xm),V)});
     pcs.push({F:[fc([P(rf,c+hb,xa),P(rf,c+hb,xb),P(rf,cn-hb,xb),P(rf,cn-hb,xa)],ax,"ph")],z:dot(P(rf,c+Math.PI/N,xm),V),root:1})}}}
  const cap=x=>{const pts=[];for(let i=0;i<N;i++){const c=i*2*Math.PI/N;fl.forEach(([rr,a])=>pts.push(P(rr,c-a,x)));fl.slice().reverse().forEach(([rr,a])=>pts.push(P(rr,c+a,x)))}return fc(pts,[0,0,0],"pm ke")};  /* every edge of an end face is real: stroke the face itself (no second path) */
  const cL=cap(-F/2),cR=cap(F/2),[near,far]=seen(cL)?[cL,cR]:[cR,cL],xn=near==cL?-F/2:F/2;
  const ring=(x,rr,cls)=>{const o=[];for(let k=0;k<40;k++){const t=k/40*2*Math.PI;o.push([x,rr*Math.cos(t),rr*Math.sin(t)])}return `<path class="${cls}" d="${C.path(o)}"/>`};
  const sv=L=>S3D317.sort(C,L.filter(seen));
  return (seen(far)?draw(far):"")+
   pcs.sort((a,b)=>a.z-b.z).map(p=>(p.root?p.F.filter(seen):[...sv(p.F.slice(0,2)),...p.F.slice(2).filter(seen)]).map(draw).join("")).join("")+
   draw(near)+ring(xn,rf*.58,"hb")+ring(xn,rf*.58*.72,"hc")}
 /* hardware: shaft as a silhouette band + end disc, bearing rings, centre line; far side before the gear, near after */
 const ring=(x,rr,cls)=>{const o=[];for(let k=0;k<40;k++){const t=k/40*2*Math.PI;o.push([x,rr*Math.cos(t),rr*Math.sin(t)])}return `<path class="${cls}" d="${C.path(o)}"/>`};
 const sd=[0,V[2],-V[1]],sl=Math.hypot(sd[1],sd[2]),rs=.5,s1=[0,sd[1]/sl*rs,sd[2]/sl*rs];
 const shaft=(x0,x1,xe)=>`<path class="sh" data-part="shaft" d="${C.path([[x0,s1[1],s1[2]],[x1,s1[1],s1[2]],[x1,-s1[1],-s1[2]],[x0,-s1[1],-s1[2]]])}"/>`+(xe==null?"":ring(xe,rs,"sd").replace("<path ",'<path data-part="shaft" '));
 /* a bearing ring the shaft passes through: its far half before the shaft, its near half after (rule 10) */
 const brg=(x,rr,sh)=>{const arc=sg=>{const o=[];for(let k=0;k<=40;k++){const t=k/40*2*Math.PI,p=[x,rr*Math.cos(t),rr*Math.sin(t)];if(sg*(p[1]*V[1]+p[2]*V[2])>=-1e-9)o.push(p)}
   const j=o.findIndex((p,i)=>i&&Math.hypot(p[1]-o[i-1][1],p[2]-o[i-1][2])>rr*.3);const L=j>0?[...o.slice(j),...o.slice(1,j)]:o;   /* join the arc across t = 0 */
   return `<path class="rg" data-sup="bearing:shaft" d="M${L.map(C.pp).join("L")}"/>`};return arc(-1)+sh+arc(1)};
 const xe=F/2+3.6,xr=F/2+2.2,nl=V[0]<0?-1:1;               /* nl: the end of the shaft nearer the eye */
 const cl=(a,b)=>`<path class="cl" d="M${C.pp([a,0,0])}L${C.pp([b,0,0])}"/>`;
 const back=brg(-nl*xr,1.05,shaft(-nl*F/2,-nl*xe,null))+cl(-nl*F/2,-nl*(xe+.9));
 const front=brg(nl*xr,1.05,shaft(nl*xe,nl*F/2,nl*xe))+cl(nl*F/2,nl*(xe+.9));
 /* forces */
 const arr=(p,q,col)=>K3.arrow2(C.x(p),C.y(p),C.x(q),C.y(q),col);   /* b392: the kit's flat arrow (one arrow standard) */
 let fz="";const AL=F=>Math.max(.35,.33*F),fl2=AL(Ft);fz+=arr([0,-ra-.1,.15],[0,-ra-.1,.15-fl2],"var(--blue)");
 const yA=-ra*.3,zA=ra*.55;
 if(ty==1)fz+=arr([F/2+.3,yA,zA],[F/2+.3+AL(Fa),yA,zA],"var(--orange)");
 if(ty==2){const L2=AL(Fa/2);fz+=arr([F/2+.3,yA,zA],[F/2+.3+L2,yA,zA],"var(--orange)")+arr([-F/2-.3,yA,zA],[-F/2-.3-L2,yA,zA],"var(--orange)")}
 /* turning: NF frames over one tooth pitch */
 const mo=!(typeof RM180=="function"&&RM180())&&!v.still,NF=GNF(),TP=.4,pitch=2*Math.PI/N,ck=[NF,ty,psi,mo,v.ph||0].join("|");
 let g=HLC.k==ck?HLC.g:null;if(g==null&&!mo)g=gear(-(v.ph||0)*pitch);
 if(g==null){g="";for(let k=0;k<NF;k++){const kt=k?`0;${(k/NF).toFixed(4)};${((k+1)/NF).toFixed(4)};1`:`0;${(1/NF).toFixed(4)};1`,vals=k?"none;inline;none;none":"inline;none;none";
  g+=`<g display="${k?"none":"inline"}"><animate attributeName="display" values="${vals}" keyTimes="${kt}" calcMode="discrete" dur="${TP}s" repeatCount="indefinite"/>${gear(-k/NF*pitch)}</g>`}}
 HLC.k=ck;HLC.g=g;
 const tint={pb:21,pl:30,pd:10,pt:42,ph:5,pm:18,hb:10,hc:24},mix=p=>`color-mix(in srgb,var(--blue) ${p}%,var(--s1))`;
 const css=`<style>.hlx path{stroke-linejoin:round;stroke-linecap:round}`+Object.entries(tint).map(([k,p])=>`.hlx .${k}{fill:${mix(p)};stroke:${mix(p)};stroke-width:.6}`).join("")+
  `.hlx path.k{fill:none;stroke:var(--blue);stroke-width:1}.hlx path.ke{stroke:var(--blue);stroke-width:1.2}.hlx .hb,.hlx .hc{stroke:var(--blue);stroke-width:1}`+
  `.hlx .sh{fill:color-mix(in srgb,var(--mu) 26%,var(--s1));stroke:var(--mu);stroke-width:.9}.hlx .sd{fill:color-mix(in srgb,var(--mu) 14%,var(--s1));stroke:var(--mu);stroke-width:.9}`+
  `.hlx .rg{fill:none;stroke:var(--mu);stroke-width:1.6;opacity:.8}.hlx .cl{fill:none;stroke:var(--mu);stroke-width:.8;stroke-dasharray:9 2.5 1.5 2.5;opacity:.75}</style>`;
 const cap2=ty==0?"teeth straight across: load all at once":ty==1?"slanted teeth: quieter, but they push along the shaft":"opposite slants: thrusts cancel";
 const lg=TXT(10,16,"Fₜ = "+sgn(Ft)+" kN (down the face)","start","var(--blue)",700,10.5)+TXT(290,16,ty==0?"Fₐ = 0":ty==1?"Fₐ = "+sgn(Fa)+" kN along the shaft":"each half "+sgn(Fa/2)+" kN, net 0","end",ty?"var(--orange)":"var(--mu)",700,10.5);
 return `<svg viewBox="0 0 300 212">${css}<g class="hlx">${back}${g}${front}${fz}</g>${lg}${TXT(150,206,cap2,"middle","var(--mu)",500,9.5)}</svg>`}
/* gears180h: the public picture is the reference drawing, driven by gears180h's own sliders (ty, psi, Ft); x-hline stays as the lab copy */
K3.pic("gears180h",(v)=>hlineSvg(v));
K3.add("x-hline",Object.assign({},DEMOS.gears180h,{t:"Helical gear (line style reference)",run(v){const r=DEMOS.gears180h.run(v);r.svg=hlineSvg(v);return r}}));

/* rule 10 (docs/LINE_STYLE.md): the bevel pair's model is kinematic (ratio and speeds, no loads), so it has no
   supports to draw; a demo with no joints says so, and a reviewer checks the reason on the sheet. */
try{DEMOS.gears180x.joints="none: ratio and speeds only, no loads or supports in the model"}catch(e){}
/* ===== bear50: Bearing loads and life (mech-machine-3), line style =====
   A deep-groove ball bearing on a shaft (axis toward the viewer): inner ring on the shaft, nine balls between the rings
   (each touches both races), outer ring seated in a housing wall (hatched). Radial load Fr pushes the shaft down, thrust
   Fa along the shaft; the balls glow orange with their share of load (lower balls carry Fr, thrust spreads over all).
   P, L10 and the life-vs-load graph are the old numbers (r) and the old plot, kept in a data-line="skip" group. */
K3.pic("bear50",(v,r)=>{const e=.3,th=v.Fa/v.Fr>e,P=th?.56*v.Fr+1.5*v.Fa:v.Fr,Lh=Math.pow(v.C/P,3)*1e6/(60*v.n),ok=Lh>=2e4,Z=9;
 const pm=String(r.svg).match(/<svg x="0" y="136"[^>]*>[\s\S]*<\/svg>(?=<\/svg>\s*$)/);if(!pm)return "";const pl={inner:pm[0].replace('y="136"','y="0"').replace(/>10\^(-?\d+)</g,'>10<tspan dy="-.51em" style="font-size:.74em">$1</tspan><'),h:200},ph=206;   /* b403: the log axis prints real powers (10 with a raised 6), not "10^6" */
 return ((W,H)=>{
  const S=K3.scene({W,H,s:1.5,at:[0,2,28],yaw:-28,pitch:20,d:0,cx:172,cy:ph*.5+26,line:true,nt:true});
  const ax=K3.tf([0,0,0],90,0,0),zc=(a,b,rr,m,n)=>S.cyl([0,0,a],[0,0,b],rr,m,{n:n||24});
  /* housing wall (hatched), the outer ring's seat inside it, and the shaft end inside it */
  S.cyl([0,0,-14],[0,0,-5],38,{c:"steel",dp:"oring",zb:-200});   /* b386: round (was an octagon, {n:8,hex:1}) */
  /* the wall is S.wall's block, but its hatch is cut where the bearing (r 38) sits in front of it (rule 12) */
  S.box([0,0,-17.8],[100,100,25.6],{c:"iron",ds:"fixed:oring",ew:.9,zb:-100});
  {const zH=-17.8+12.8*1.002,st=34/1.5,A=100,B=100,Rc=39.5;
   for(let k=-B+st/2;k<A;k+=st){const b0=Math.max(0,-k),b1=Math.min(B,A-k);if(b1-b0<1e-6)continue;
    const P=b=>[-50+k+b,-50+b,zH],px=-50+k,py=-50,qa=2,qb=2*(px*1+py*1),qc=px*px+py*py-Rc*Rc,d=qb*qb-4*qa*qc,seg=(a,b)=>{if(b-a>1e-6)S.line(P(a),P(b),"mu",.8,null,{zb:.02})};
    if(d<=0)seg(b0,b1);else{const r1=(-qb-Math.sqrt(d))/(2*qa),r2=(-qb+Math.sqrt(d))/(2*qa);seg(b0,Math.min(b1,r1));seg(Math.max(b0,r2),b1)}}}
  /* bearing: outer ring, inner ring (tf turns revolve's y axis to z), balls touching both races */
  S.revolve([[30.6,-5],[38,-5],[38,5],[30.6,5],[30.6,-5]],{c:"steel",dp:"oring",ds:"contact:ball",tf:ax},32);
  S.revolve([[19.4,-5],[19.4,5],[12,5]],{c:"steel",dp:"iring",ds:"bearing:shaft",tf:ax},32);
  for(let k=0;k<Z;k++){const a=k*2*Math.PI/Z,x=25*Math.cos(a),y=-25*Math.sin(a),q=Math.min(1,(5*v.Fr/Z*Math.pow(Math.max(0,-y/25),1.5)+3.9*v.Fa/Z)/(5*15/Z));
   S.sphere([x,y,0],5.4,{c:q>.3?"orange":"steel",dp:"ball",ds:"contact:iring"},20)}
  /* shaft out of the bearing toward the viewer */
  S.cyl([0,0,-12],[0,0,5],11.9,{c:"steel",dp:"shaft",zb:-200});zc(5,60,12,{c:"steel",dp:"shaft"},10);
  /* loads: radial down on the shaft, thrust along it (pushing toward the bearing), rpm arc around the shaft */
  const lr=14+30*v.Fr/30;S.arrow([0,12+lr,52],[0,12.5,52],"orange",{w:2.6});S.label([0,12+lr,52],sb("F","r",11),{dx:-48,dy:-36,a:"end",lead:true,c:"orange",w:700});   /* b392: a steeper leader (was dx -70, dy -12, which ran along the speed curl's tail) */
  if(v.Fa>0){const la=10+30*v.Fa/15;S.arrow([0,0,60+la+4],[0,0,60.6],"orange",{w:2.6});S.label([0,0,60+la+4],sb("F","a",11),{dx:-12,dy:10,a:"end",c:"orange",w:700})}
  S.curl([0,0,60],[0,0,-1],13,{col:"blue",v,val:q=>+q.n,part:12,rims:[[0,12],[55,19.4],[55,30.6],[55,38]]});   /* the shaft end and the bearing rings' edges are rims the kit cannot see (curl clearance) */   /* b392: the kit's curl round the shaft (was a bent two-step arrow); the head end advances with the speed */
  
  return S})(300,ph+pl.h).svg('<g data-line="skip"><g transform="translate(0 '+ph+')">'+pl.inner+'</g>'+
   TXT(8,16,v.n+" rpm","start","var(--blue)",700,10.5)+TXT(8,29,"(drawn still)","start","var(--mu)",500,9)+
   TXT(292,16,"P "+sig(P)+" kN","end","var(--orange)",700,11)+TXT(292,29,sb("L","10",11," "+sig(Lh)+" h"),"end","var(--tx)",700,11)+
   TXT(8,42,sb("F","a",9,"/")+(th?sb("F","r",9,">.3: 0.56·")+sb("F","r",9,"+1.5·")+sb("F","a",9):sb("F","r",9,"≤.3: P = ")+sb("F","r",9)),"start","var(--mu)",500,9)+'</g>').replace(/(<path d="M)[\d.]+ [\d.]+(a6 6 0 1 1 9 -3m0 -4v4h-4")/,"$1"+10+" "+(ph-9)+"$2")});   /* the turn-back icon sits at the 3D picture's own bottom-left corner, above the plot, so it never lands beside the plot's last axis number ("30"), as key does (bottom-right is under the plot's Lock scale button, which hides it) */
noStack("bear50");

})();
