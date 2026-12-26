/* ===== v317 (2026-12-10): a reusable 3D-in-SVG kit (S3D317), and the bevel gears with no see-through =====
   Seth, about b316's bevel pair: "The background has to be cleaned up bc you can see through the gear at times. But
   the action and motion its perfect." Plan: docs/DEMO_KIT_PLAN.md (K2, K3).
   1. S3D317: b316's way of drawing solids in an SVG (orthographic camera, faces with outward normals, back faces
      dropped, far to near painting, SMIL morphing of each face's path over one repeat of the motion), lifted out of
      bev316 into one documented helper, so the next 3D lab (worm, universal joint, cam, crank-slider) starts from it.
   2. Why b316 could be seen through (found by drawing every face in its own flat colour and comparing the painter's
      order with a depth-buffer render of the same faces, at 6-12 moments of the tooth cycle): the pinion's root cone
      was painted as one piece just under the nearest teeth, so every pinion tooth, including the ones on the far side
      of the pinion, and the crown teeth near the mesh were painted over it. Through the gaps between the pinion's
      near teeth you saw orange crown-tooth edges and the far pinion teeth where its dark root cone should be: about
      6-22 px² of wrong colour per frame, moving as the teeth turn. Fixed by painting each pinion tooth under its root
      cone while its foot is on the side turned away from the eye, and over it otherwise (as b316 already did for the
      crown's far teeth); the depth-buffer comparison then differs only at single edge pixels.
      Also checked: b316's keyframes folded a face that turns toward the eye between keyframes onto one corner, so it
      grew from a point instead of from edge-on. That costs a few px at most; S3D317.loop now puts a keyframe pair
      either side of every face's edge-on moment (to 1e-4 of the cycle), so a face is drawn whole or not at all.
      Everything else (geometry, view, colours, rates, spokes, rings, reduced-motion still, speed slider re-timing)
      is b316's, unchanged.
   Display only: nothing is saved. */
try{FB.ver="b317"}catch(e){}
try{NEWS.unshift({d:"2026-12-10",t:["The bevel gears no longer show gaps you could see through while they turn."]})}catch(e){}

/* ---------------------------------------------------------------------------------------------------------------
   S3D317: solids in SVG, no renderer. Orthographic view; all units are the SVG's user units.
   S3D317.cam({az, el, scale=1, ox, oy})  az, el in degrees; world z is up. Returns a camera C with
       C.R, C.U, C.V   unit vectors: screen right, screen up, toward the eye (depth: larger dot(p, V) = nearer)
       C.x(p), C.y(p)  screen position of 3D point p ([x, y, z]); C.z(p) depth; C.pp(p) "x y" (1 decimal)
       C.path(pts)     "Mx yLx y…Z" for a polygon of 3D points
   S3D317.face(pts, inside, cls)  a polygon with its Newell normal n pointed away from the point `inside` (any point
       inside the solid), centroid c and CSS class. S3D317.facing(C, F) = n·V (> 0: seen; back faces are dropped).
   S3D317.sort(C, items, key)  far to near (key defaults to the centroid depth of a face); stable.
   S3D317.loop(C, parts, o)  the whole picture as one SVG string, ordered far to near, animated over one repeat.
       parts: [{layer, z, svg}] static pieces, or [{layer, z, at}] moving ones, where at(φ) gives the part's faces at
       phase φ ∈ [0, 1] (same faces, same corner counts at every φ; φ = 1 must look like φ = 0 for the whole picture).
       z: a number or z(φ) (default: mean centroid depth). Pieces paint by (layer, z), far to near.
       o: {n: evenly spaced keyframes per repeat (4), timing: attributes of each <animate> ('dur="@Ds" begin="@Bs"
       repeatCount="indefinite"'), orders: how many parts of the repeat get their own paint order (1; above 1, a part
       whose place changes is drawn twice with a discrete visibility animation; costly, so only when a frames check shows
       a wrong overlap), still: φ (draw that moment, no SMIL), each: F => SVG (with still: one element per face, for checks)}.
       Between keyframes SMIL moves every corner in a straight line, so keyframes are also added just before and after
       each moment a face turns edge-on: every face is drawn whole or not at all, never as a shrunken wedge.
   Usage (a cube turning a quarter turn per repeat, which looks the same at φ = 0 and 1):
     const C=S3D317.cam({az:-30,el:20,ox:150,oy:100});
     const cube=φ=>{const a=φ*Math.PI/2,P=(x,y,z)=>[40*(x*Math.cos(a)-y*Math.sin(a)),40*(x*Math.sin(a)+y*Math.cos(a)),40*z];
       const q=(a,b,c,d)=>S3D317.face([a,b,c,d],[0,0,0],"pb"),v=[-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>P(x,y,z))));
       return [q(v[0],v[1],v[3],v[2]),q(v[4],v[6],v[7],v[5]),q(v[0],v[4],v[5],v[1]),q(v[2],v[3],v[7],v[6]),
               q(v[0],v[2],v[6],v[4]),q(v[1],v[5],v[7],v[3])]};
     svg.innerHTML=S3D317.loop(C,[{layer:0,z:0,at:cube}],{timing:'dur="2s" repeatCount="indefinite"'});
   --------------------------------------------------------------------------------------------------------------- */
var S3D317=(function(){
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],lin=(a,s,b,t)=>[a[0]*s+b[0]*t,a[1]*s+b[1]*t,a[2]*s+b[2]*t];
 const f=x=>{const s=x.toFixed(1);return s=="-0.0"?"0.0":s},kt=x=>+x.toFixed(5);
 function cam(o){const r=Math.PI/180,az=o.az*r,el=o.el*r,ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el),k=o.scale||1;
  const C={R:[ca,sa,0],U:[-sa*se,ca*se,ce],V:[sa*ce,-ca*ce,se],k,ox:o.ox||0,oy:o.oy||0};
  C.x=p=>C.ox+k*dot(p,C.R);C.y=p=>C.oy-k*dot(p,C.U);C.z=p=>dot(p,C.V);
  C.pp=p=>f(C.x(p))+" "+f(C.y(p));C.path=pts=>"M"+pts.map(C.pp).join("L")+"Z";return C}
 function face(pts,inside,cls){let nx=0,ny=0,nz=0,c=[0,0,0];const L=pts.length;
  for(let i=0;i<L;i++){const a=pts[i],b=pts[(i+1)%L];nx+=(a[1]-b[1])*(a[2]+b[2]);ny+=(a[2]-b[2])*(a[0]+b[0]);nz+=(a[0]-b[0])*(a[1]+b[1]);c=lin(c,1,a,1/L)}
  let n=[nx,ny,nz];const l=Math.hypot(nx,ny,nz)||1;n=lin(n,(inside&&dot(n,lin(c,1,inside,-1))<0?-1:1)/l,n,0);
  return {pts,n,c,cls:cls||""}}
 const facing=(C,F)=>dot(F.n,C.V);
 function sort(C,items,key){key=key||(F=>dot(F.c,C.V));return items.map((x,i)=>[key(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])}
 const zOf=(C,p,ph)=>typeof p.z=="function"?p.z(ph):typeof p.z=="number"?p.z:p.at?p.at(ph).reduce((s,F)=>s+dot(F.c,C.V),0)/Math.max(1,p.at(ph).length):0;
 /* one moving part as SVG: its faces grouped into paths by class (faces that turn away somewhere first, faces always
    seen after, as b316 did), each path morphed through its own keyframes */
 function anim(C,p,o){const still=typeof o.still=="number";
  if(still&&o.each)return p.at(o.still).filter(x=>facing(C,x)>0).map(o.each).join("");
  if(still){const F=p.at(o.still),by={};const ord=[];F.forEach(x=>{if(facing(C,x)>0){if(!by[x.cls]){by[x.cls]=[];ord.push(x.cls)}by[x.cls].push(C.path(x.pts))}});
   return ord.map(c=>`<path class="${c}" d="${by[c].join("")}"/>`).join("")}
  const N=p.n||o.n||4,FN=o.fine||24,sm=[];for(let i=0;i<=FN;i++)sm.push(p.at(i/FN).map(x=>facing(C,x)));
  const nf=sm[0].length,flips=[],kind=[];
  for(let k=0;k<nf;k++){const fl=[];let any=false,all=true;
   for(let i=0;i<=FN;i++){if(sm[i][k]>0)any=true;else all=false}
   for(let i=0;i<FN;i++)if((sm[i][k]>0)!=(sm[i+1][k]>0)){let a=i/FN,b=(i+1)/FN;const sa=sm[i][k]>0;   /* bisect the edge-on moment */
    for(let it=0;it<14;it++){const m=(a+b)/2;if((facing(C,p.at(m)[k])>0)==sa)a=m;else b=m}fl.push((a+b)/2)}
   flips.push(fl);kind.push(all&&!fl.length?2:any||fl.length?1:0)}
  const cls=p.at(0).map(x=>x.cls),groups=[];
  for(const want of [1,2]){const by={},ord=[];for(let k=0;k<nf;k++)if(kind[k]==want){if(!by[cls[k]]){by[cls[k]]=[];ord.push(cls[k])}by[cls[k]].push(k)}ord.forEach(c=>groups.push([c,by[c]]))}
  const eps=o.eps||.002;let out="";
  for(const [c,ks] of groups){let ts=[];for(let i=0;i<=N;i++)ts.push(i/N);
   ks.forEach(k=>flips[k].forEach(t=>{ts.push(t-eps,t+eps)}));
   ts=ts.filter(t=>t>=0&&t<=1).map(kt).sort((a,b)=>a-b).filter((t,i,a)=>!i||t-a[i-1]>1e-4);
   if(ts[ts.length-1]!=1)ts[ts.length-1]=1;
   const vals=ts.map(t=>{const F=p.at(t);return ks.map(k=>facing(C,F[k])>0?C.path(F[k].pts):C.path(F[k].pts.map(()=>F[k].pts[0]))).join("")});
   out+=`<path class="${c}" d="${vals[0]}"><animate attributeName="d" ${o.timing} keyTimes="${ts.join(";")}" values="${vals.join(";")}"/></path>`}
  return out}
 /* shortest common supersequence of paint orders (LCS), each entry remembering which parts of the repeat use it */
 function merge(a,b,i){const n=a.length,m=b.length,L=[];for(let x=0;x<=n;x++)L.push(new Array(m+1).fill(0));
  for(let x=n-1;x>=0;x--)for(let y=m-1;y>=0;y--)L[x][y]=a[x].id==b[y]?L[x+1][y+1]+1:Math.max(L[x+1][y],L[x][y+1]);
  const r=[];let x=0,y=0;while(x<n||y<m){if(x<n&&y<m&&a[x].id==b[y]){a[x].on.push(i);r.push(a[x]);x++;y++}
   else if(y>=m||(x<n&&L[x+1][y]>=L[x][y+1]))r.push(a[x++]);else r.push({id:b[y++],on:[i]})}return r}
 function loop(C,parts,o){o=Object.assign({timing:'dur="@Ds" begin="@Bs" repeatCount="indefinite"'},o||{});
  const still=typeof o.still=="number",M=still?1:Math.max(1,o.orders||1);
  const order=ph=>parts.map((p,i)=>[typeof p.layer=="function"?p.layer(ph):p.layer||0,zOf(C,p,ph),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]).map(x=>x[2]);
  let seq=order(still?o.still:.5).map(id=>({id,on:[0]}));
  if(M>1){seq=order(.5/M).map(id=>({id,on:[0]}));for(let i=1;i<M;i++)seq=merge(seq,order((i+.5)/M),i)}
  const body={};let s="";
  for(const e of seq){const p=parts[e.id];if(!(e.id in body))body[e.id]=p.at?anim(C,p,o):p.svg||"";if(!body[e.id])continue;
   if(e.on.length==M)s+=body[e.id];
   else{const kts=[],vs=[];for(let i=0;i<M;i++){kts.push(kt(i/M));vs.push(e.on.indexOf(i)>=0?"visible":"hidden")}
    s+=`<g visibility="${vs[0]}"><animate attributeName="visibility" calcMode="discrete" ${o.timing} keyTimes="${kts.join(";")}" values="${vs.join(";")}"/>${body[e.id]}</g>`}}
  return s}
 return {cam,face,facing,sort,loop,path:(C,pts)=>C.path(pts),dot,lin,f}})();

/* ---------------------------------------------------------------------------------------------------------------
   The bevel pair on S3D317. Geometry, view, classes, layering and motion are b316's (bev316, read that comment for
   the gear numbers); only the per-tooth keyframes come from S3D317.loop. bev317(mo, φ): φ given = the still drawing
   at that moment of the tooth cycle (reduced motion uses φ = 0; the checks use it as the exact reference).
   --------------------------------------------------------------------------------------------------------------- */
var BVC317={},BVD317=null;
function bev317(mo,phi){const Q=BVP316,still=typeof phi=="number"?phi:mo?null:0,ck=(mo?1:0)+"|"+still+JSON.stringify(Q);if(BVC317.k==ck&&!(typeof BVD317=="object"&&BVD317))return BVC317.s;
 const PI=Math.PI,rad=PI/180,PA=20*rad,inv=a=>Math.tan(a)-a,N1=Q.N1,N2=Q.N2,A=Q.A,kf=Q.k;
 const C=S3D317.cam({az:Q.az,el:Q.el,ox:Q.ox,oy:Q.oy}),R=C.R,U=C.U,V=C.V,ca=Math.cos(Q.az*rad);
 const dot=S3D317.dot,lin=S3D317.lin,f=S3D317.f,pp=C.pp;
 const d1=Math.atan(N1/N2),d2=PI/2-d1,m=2*A*Math.sin(d1)/N1,HF=-1.25*m,HA=m;
 const mk=(N,dl,a,u,w,c)=>{const G={N,dl,a,u,w,c,cd:Math.cos(dl),sd:Math.sin(dl),p:2*PI/N};
  G.e=t=>lin(u,Math.cos(t),w,Math.sin(t));
  G.ax=(s,r,t)=>lin(a,s,G.e(t),r);
  G.pt=(s,h,t)=>G.ax(s*(A*G.cd-h*G.sd),s*(A*G.sd+h*G.cd),t);
  const rbv=A*Math.tan(dl),Nv=N/G.cd,base=rbv*Math.cos(PA),bl=.05*m;
  const half=h=>(PI/(2*Nv)-bl/rbv+inv(PA)-inv(Math.acos(Math.min(1,base/Math.max(rbv+h,base)))))/G.cd;
  const h0=Math.max(HF,base-rbv);
  G.hs=h0>HF+.1*m?[HF,h0,(h0+HA)/2,HA]:[HF,HF+(HA-HF)*.5,HA];G.ps=G.hs.map(half);
  G.sR=A*G.cd-HF*G.sd;G.rR=A*G.sd+HF*G.cd;
  const hb=HF-.8*m;G.sB=A*G.cd-hb*G.sd;G.rB=A*G.sd+hb*G.cd;
  G.av=dot(a,V);return G};
 const GP=mk(N1,d1,[-1,0,0],[0,0,-1],[0,-1,0],"p"),GG=mk(N2,d2,[0,0,-1],[-1,0,0],[0,1,0],"g");
 /* checks only (BVD317 = {F:[]} before drawing): every face becomes its own flat-coloured path, its corners kept in
    BVD317.F, so a depth-buffer render of the same faces can be compared with what the painter order gives */
 const DBG=typeof BVD317=="object"&&BVD317?BVD317:null,dbg=(pts,cls)=>{const id=DBG.F.length;DBG.F.push({cls,p:pts.map(q=>[C.x(q),C.y(q),C.z(q)])});
  return `<path d="${C.path(pts)}" fill="rgb(${id%256},${id>>8},0)" stroke="none" shape-rendering="crispEdges"/>`};
 const band=(G,sA,rA,sB,rB,cls,flip)=>{const S=48,ds=sB-sA,dr=rB-rA,L=Math.hypot(ds,dr)||1;let ne=ds/L,na=-dr/L;if(flip){ne=-ne;na=-na}
  const cA=[],cB=[],fc=[];for(let i=0;i<S;i++){const t=2*PI*i/S;cA.push(pp(G.ax(sA,rA,t)));cB.push(pp(G.ax(sB,rB,t)));fc.push(ne*dot(G.e(t+PI/S),V)+na*G.av>1e-6)}
  if(DBG){let o="";for(let i=0;i<S;i++)if(fc[i]){const t0=2*PI*i/S,t1=2*PI*(i+1)/S;o+=dbg([G.ax(sA,rA,t0),G.ax(sA,rA,t1),G.ax(sB,rB,t1),G.ax(sB,rB,t0)],cls)}return o}
  if(!fc.some(x=>x))return "";let d="";
  if(fc.every(x=>x)){if(rA>.01)d+="M"+cA.join("L")+"Z";if(rB>.01)d+="M"+cB.join("L")+"Z"}
  else for(let i=0;i<S;i++)if(fc[i]&&!fc[(i+S-1)%S]){let j=i,a=[cA[i]],b=[cB[i]];while(fc[j%S]&&j<i+S){j++;a.push(cA[j%S]);b.push(cB[j%S])}
   d+="M"+a.join("L")+"L"+b.reverse().join("L")+"Z"}
  return `<path class="${cls}" fill-rule="evenodd" d="${d}"/>`};
 /* one tooth centred on θc as five S3D317 faces: two flanks, big end, small end (class ·b), top land (class ·t) */
 const tooth=(G,tc)=>{const n=G.hs.length-1,Lh=[],Rh=[],Lt=[],Rt=[];
  for(let i=0;i<=n;i++){Lh.push(G.pt(1,G.hs[i],tc-G.ps[i]));Rh.push(G.pt(1,G.hs[i],tc+G.ps[i]));Lt.push(G.pt(kf,G.hs[i],tc-G.ps[i]));Rt.push(G.pt(kf,G.hs[i],tc+G.ps[i]))}
  const Ci=G.pt((1+kf)/2,(HF+HA)/2,tc),b=G.c+"b",F=(pts,c)=>S3D317.face(pts,Ci,c);
  return [F(Lh.concat(Lt.slice().reverse()),b),F(Rh.concat(Rt.slice().reverse()),b),F(Lh.concat(Rh.slice().reverse()),b),
   F(Lt.concat(Rt.slice().reverse()),b),F([Lh[n],Rh[n],Rt[n],Lt[n]],G.c+"t")]};
 const key=(G,t)=>dot(G.pt((1+kf)/2,0,t),V);
 /* slot j of gear G (dir +1 pinion, −1 gear) at phase φ of the tooth cycle: b316's teeth(), one φ at a time */
 const slot=(G,dir,off,j)=>{const ang=ph=>off+(j+dir*ph)*G.p;
  const K=G==GP?3:2;let far=false;for(let q=0;q<=K;q++)for(const sg of [-1,0,1]){const tq=ang(q/K)+sg*G.ps[0];if(-G.sd*G.av+G.cd*dot(G.e(tq),V)<.02)far=true}
  const tm=ang(.5),near=G==GP||Math.abs(Math.atan2(Math.sin(tm),Math.cos(tm)))<Q.w*GG.p;   /* b316's near-mesh set (checks only) */
  return {G,far,near,n:G==GP?4:2,at:ph=>tooth(G,ang(ph)),z:ph=>key(G,ang(ph)),ang}};
 const plane=(G,s,inner)=>{const Cc=G.ax(s,0,0),mx=[dot(G.u,R),-dot(G.u,U),dot(G.w,R),-dot(G.w,U),Q.ox+dot(Cc,R),Q.oy-dot(Cc,U)].map(x=>x.toFixed(3)).join(" ");return `<g transform="matrix(${mx})">${inner}</g>`};
 const NS='vector-effect="non-scaling-stroke"',colOf=G=>G.c=="p"?"var(--blue)":"var(--orange)";
 const marker=(G,s,r0,r1,tok)=>plane(G,s,`<circle r="${f(r0)}" fill="var(--s2)" stroke="${colOf(G)}" stroke-width="1.2" ${NS}/><g ${tok}><path d="M${f(r0)} 0L${f(r1)} 0" stroke="${colOf(G)}" stroke-width="2" fill="none" ${NS}/></g>`);
 const holes=(G,s,rc,rh,tok)=>{let h="";for(let i=0;i<5;i++){const a=2*PI*(i+.5)/5;h+=`<circle cx="${f(rc*Math.cos(a))}" cy="${f(rc*Math.sin(a))}" r="${f(rh)}" class="${G.c}h" ${NS}/>`}return plane(G,s,`<g ${tok}>${h}</g>`)};
 const keyway=(G,s,r0,tok)=>plane(G,s,`<g ${tok}><path d="M${f(r0-.6)} -1.9L${f(r0+3.4)} -1.9L${f(r0+3.4)} 1.9L${f(r0-.6)} 1.9Z" fill="var(--s3)" stroke="${colOf(G)}" stroke-width="1" ${NS}/></g>`);
 const ring=(G,s,r,dir,tok)=>{const col=colOf(G),a=[];for(let i=0;i<40;i++)a.push(pp(G.ax(s,r,dir*2*PI*i/40)));
  return `<path d="M${a.join("L")}Z" fill="none" stroke="${col}" stroke-width="2" ${tok}/>`};
 const PE=(Q.ox-7)/ca,GE=GG.sB+63;
 const body=G=>{const c=G.c,pin=c=="p",rs=6,rh=pin?G.rB*.38:G.rB*.45,sH=pin?G.sB+.9*m:G.sB+2*m,sE=pin?PE:GE,toe=G.av<0,o={};
  o.shaft=band(G,sH,rs,sE,rs,"sh")+band(G,sE,0,sE,rs,"sh",1);
  o.hub=band(G,G.sB,rh,sH,rh,c+"l")+band(G,sH,0,sH,rh,c+"m",1);
  o.back=band(G,G.sB,0,G.sB,G.rB,c+"m",1);
  o.rim=band(G,G.sR,G.rR,G.sB,G.rB,c+"l");
  o.root=band(G,kf*G.sR,kf*G.rR,G.sR,G.rR,c+"d");
  o.toe=band(G,kf*G.sR,0,kf*G.sR,kf*G.rR,c+"m");
  const tok=pin?"@MP":"@MG";
  o.mark=toe?marker(G,kf*G.sR,rs+2,kf*G.rR*.8,tok):"";
  o.web=toe?"":holes(G,G.sB,(rh+G.rB)/2,(G.rB-rh)*.27,tok);
  o.key=toe?"":keyway(G,sH,rs,tok);
  return o};
 const BP=body(GP),BG=body(GG);
 const TP=[],TG=[];for(let j=0;j<N1;j++)TP.push(slot(GP,1,0,j));for(let j=0;j<N2;j++)TG.push(slot(GG,-1,PI/N2,j));
 /* paint order, as layers: 0 gear body, 1 gear teeth beyond its cone's horizon, 2 the gear's flat middle and spoke,
    3 the other crown teeth and the pinion's far-side teeth, far to near, 3.5 the pinion's root cone, 3.6 its near-side
    teeth, 4 whatever of the pinion faces the eye. Teeth sort by depth half-way through the cycle, as in b316 (orders 1:
    at 24 moments the animation matches the still drawn at that moment; orders 4 drew the same pixels with 219
    animations instead of 83, because it doubles every tooth whose depth rank moves, overlapping or not). */
 if(DBG){BP.web=BP.key=BP.mark=BG.mark=""}
 const pin0=GP.av>0?BP.root:BP.shaft+BP.hub+BP.rim+BP.root+BP.toe+BP.mark,pin1=GP.av>0?BP.rim+BP.back+BP.web+BP.hub+BP.key+BP.shaft:"";
 const parts=[{layer:0,z:0,svg:BG.shaft+BG.hub+BG.back+BG.rim+BG.root}];
 TG.forEach(t=>parts.push({layer:t.far?1:3,z:t.z,at:t.at,n:t.n}));
 parts.push({layer:2,z:0,svg:BG.toe+BG.mark});
 /* b316 painted the pinion's root cone just under the nearest teeth, so pinion teeth on the far side of their own
    cone were painted over it and showed through the gaps between the near teeth. Now a pinion tooth goes under the
    root cone while its foot is on the side of the cone turned away from the eye (as b316 did for the crown's far teeth),
    and over it otherwise (decided half-way through the cycle in the animation, at the moment itself in the still). */
 const foot=(G,t)=>-G.sd*G.av+G.cd*dot(G.e(t),V);
 if(DBG&&DBG.b316){   /* checks only: b316's order (root cone as one piece under the first near-mesh tooth), to show the bug */
  const near=TP.concat(TG.filter(t=>t.near&&!t.far));parts.push({layer:3,z:ph=>Math.min.apply(null,near.map(t=>t.z(ph)))-1e-6,svg:pin0});
  TP.forEach(t=>parts.push({layer:3,z:t.z,at:t.at,n:t.n}))}
 else{parts.push({layer:3.5,z:0,svg:pin0});
  TP.forEach(t=>parts.push({layer:ph=>GP.av>0&&foot(GP,t.ang(ph))<0?3:3.6,z:t.z,at:t.at,n:t.n}))}
 parts.push({layer:4,z:0,svg:pin1});
 let s=S3D317.loop(C,parts,still==null?{}:DBG?{still,each:F=>dbg(F.pts,F.cls)}:{still});
 if(DBG){DBG.svg=s;return s}
 s+=ring(GP,PE-24,12,1,"@RP")+ring(GG,GE-13,14,-1,"@RG");
 const q=7;
 s+=`<path class="cl" d="M${pp(GP.ax(PE,0,0))}L${pp(GP.ax(-18,0,0))}M${pp(GG.ax(GE+5,0,0))}L${pp(GG.ax(-18,0,0))}"/>`+
  `<path d="M${pp(GP.ax(q,0,0))}L${pp(lin(GP.a,q,GG.a,q))}L${pp(GG.ax(q,0,0))}" fill="none" stroke="var(--mu)" stroke-width=".9"/>`+
  `<circle cx="${f(Q.ox)}" cy="${f(Q.oy)}" r="1.8" fill="var(--mu)" stroke="none"/>`;
 BVC317.k=ck;BVC317.s=s;return s}
/* checks only (`python tools/check.py depth <demoId>`): S3D317.depth[demoId](v, φ, o) returns {vb, svg, F} for the
   demo's values v at loop phase φ: svg = every face as its own flat-coloured path (fill rgb(id % 256, id >> 8, 0)) in
   the demo's own paint order, F[id] = {cls, p: [[x, y, depth], …]} the same faces' screen corners, so the check can
   render them with a depth buffer and compare. null = this view isn't drawn with S3D317. o.b316: b316's paint order.
   A new S3D317 demo registers here the same way. Nothing here runs unless a check calls it. */
try{S3D317.depth=S3D317.depth||{};S3D317.depth.gears180x=function(v,phi,o){if(Math.round(v.ty)!=0)return null;
 try{BVD317={F:[],b316:!!(o&&o.b316)};bev317(false,phi);return {vb:"0 0 300 212",svg:BVD317.svg,F:BVD317.F}}finally{BVD317=null}}}catch(e){}
/* b316's lab run wrapper calls bev316(mo) by name: route it here (b316's function stays as it was, unused) */
try{bev316=function(mo){return bev317(mo)}}catch(e){}

try{TF48.unshift({b:"b317",k:"bevel317",t:"Bevel gears: no see-through",c:"Bevel, worm, rack and planetary lab, Type: Bevel. Watch the two gears turn for 20 seconds at 60, 1500 and 3000 rpm: every tooth stays solid (no dark wedge or background showing through a tooth or between the small gear and the big one), and the motion looks the same as before. Check dark and light.",go:["lab","mech-gear-4"]})}catch(e){}
