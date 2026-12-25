/* ===== v316 (2026-12-09): the bevel gears are redrawn as a real, turning bevel pair =====
   Seth, about the Gears unit every new Mechanical player starts in: "The bevel gears need to be redone. Make it
   better looking, even if it takes some time."
   Before (v180, lab gears180x, Type: Bevel): two flat trapezoids with fan lines. No teeth, nothing turned except
   two dashed rings, and the pinion read as a disc. It was the only bevel drawing in the app.
   1. Geometry (straight bevel, shaft angle 90°, same numbers as the lab's hint: 15 → 30 teeth, 2 : 1):
        pitch cone angles   tan δ1 = N1/N2 = 15/30  →  δ1 = 26.565°, δ2 = 90° − δ1 = 63.435°
        both pitch cones share one apex, where the two shaft axes cross
        cone distance A; pitch radii r = A·sin δ (r1 = 0.4472 A, r2 = 0.8944 A); module at the big end m = 2 r1/N1
        face width b = 0.32 A (the usual limit is A/3), teeth taper to the apex (every tooth edge is a line
        through it), addendum m and dedendum 1.25 m at the big end, as everywhere else in this unit
        tooth profile on the back cone (Tredgold): the involute of a spur gear with N/cos δ teeth
        (16.77 and 67.08) and pitch radius A·tan δ, 20° pressure angle, wrapped back round the real axis
   2. Drawing: one orthographic view from the pinion's big-end side, a little above. Every tooth is a small solid
      (two flanks, top land, both ends) projected from 3D, hidden faces dropped, drawn far to near, so depth comes
      from what covers what plus a few flat tints per colour (no gradients). Same palette variables, outline
      weights, hub circle and spoke marker as the spur gears beside it (gear180).
   3. Motion: the picture repeats every tooth pitch, so each tooth "slot" morphs to the next slot's position (SMIL
      on the path's d, linear between 3-4 exact keyframes) and loops; the spokes and the dashed rings turn with CSS
      at the true rates (pinion one turn in T, gear one in 2T, both moving the same way where they mesh). No timers,
      no rAF, nothing to clean up; reduced motion gets the still drawing. The whole string is built once and reused
      (only durations change).
   4. Dragging Input speed re-times the live picture instead of rebuilding it, in every view (retime316).
   5. Worm view: the worm has a real thread that meshes with the wheel (worm316).
   6. Rack and Planetary views: same pictures, redrawn about 60 times faster (defs316).
   Every idea of the old drawings is kept: input shaft from the left, output shaft down at 90°, turning rings on both
   shafts, the Type pills, the Input speed slider, the three readouts and the hint; the worm on its shaft above a
   40-tooth wheel with a spoke. Display only: nothing is saved. */
try{FB.ver="b316"}catch(e){}
try{NEWS.unshift({d:"2026-12-09",t:["The bevel gears in the Gears unit are redrawn: two real cone-shaped gears with teeth that mesh and turn at 2 : 1.","The worm now has a real thread that meshes with its wheel, and the rack and planetary pictures keep up with the speed slider on slower phones."]})}catch(e){}

try{const s=document.createElement("style");s.id="css316";s.textContent=`
.bv316 path{stroke-linejoin:round;stroke-linecap:round}
.bv316 .pb{fill:color-mix(in srgb,var(--blue) 18%,var(--s1));stroke:var(--blue);stroke-width:1}
.bv316 .pt{fill:color-mix(in srgb,var(--blue) 40%,var(--s1));stroke:var(--blue);stroke-width:1}
.bv316 .pd{fill:color-mix(in srgb,var(--blue) 10%,var(--s1));stroke:var(--blue);stroke-width:1.2}
.bv316 .pm{fill:color-mix(in srgb,var(--blue) 18%,var(--s1));stroke:var(--blue);stroke-width:1.2}
.bv316 .pl{fill:color-mix(in srgb,var(--blue) 27%,var(--s1));stroke:var(--blue);stroke-width:1.2}
.bv316 .gb{fill:color-mix(in srgb,var(--orange) 16%,var(--s1));stroke:var(--orange);stroke-width:1}
.bv316 .gt{fill:color-mix(in srgb,var(--orange) 38%,var(--s1));stroke:var(--orange);stroke-width:1}
.bv316 .gd{fill:color-mix(in srgb,var(--orange) 9%,var(--s1));stroke:var(--orange);stroke-width:1.2}
.bv316 .gm{fill:color-mix(in srgb,var(--orange) 16%,var(--s1));stroke:var(--orange);stroke-width:1.2}
.bv316 .gl{fill:color-mix(in srgb,var(--orange) 25%,var(--s1));stroke:var(--orange);stroke-width:1.2}
.bv316 .ph{fill:color-mix(in srgb,var(--blue) 5%,var(--s1));stroke:var(--blue);stroke-width:1}
.bv316 .gh{fill:color-mix(in srgb,var(--orange) 5%,var(--s1));stroke:var(--orange);stroke-width:1}
.bv316 .sh{fill:var(--s3);stroke:var(--line);stroke-width:1}
@keyframes wt316{to{transform:translateX(11.938px)}}
.wt316{animation:wt316 linear infinite}
@media (prefers-reduced-motion:reduce){.wt316{animation:none}}
.bv316 .cl{fill:none;stroke:var(--mu);stroke-width:.8;stroke-dasharray:9 2.5 1.5 2.5;stroke-linecap:butt;opacity:.75}`;document.head.appendChild(s)}catch(e){}

/* view and size of the bevel picture (viewBox 0 0 300 212) */
var BVP316={az:-32,el:17,A:122,k:.68,ox:185,oy:60,N1:15,N2:30,w:1.5};
var BVC316={};
function bev316(mo){const Q=BVP316,ck=(mo?1:0)+JSON.stringify(Q);if(BVC316.k==ck)return BVC316.s;
 const PI=Math.PI,rad=PI/180,PA=20*rad,inv=a=>Math.tan(a)-a,N1=Q.N1,N2=Q.N2,A=Q.A,kf=Q.k;
 const az=Q.az*rad,el=Q.el*rad,ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el);
 const R=[ca,sa,0],U=[-sa*se,ca*se,ce],V=[sa*ce,-ca*ce,se];   /* screen right, screen up, toward the eye */
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],lin=(a,s,b,t)=>[a[0]*s+b[0]*t,a[1]*s+b[1]*t,a[2]*s+b[2]*t];
 const f=x=>{const s=x.toFixed(1);return s=="-0.0"?"0.0":s},pp=p=>f(Q.ox+dot(p,R))+" "+f(Q.oy-dot(p,U));
 const d1=Math.atan(N1/N2),d2=PI/2-d1,m=2*A*Math.sin(d1)/N1,HF=-1.25*m,HA=m;
 /* a gear: axis a from the apex into the gear, e(θ) = cos θ·u + sin θ·w with θ = 0 at the mesh */
 const mk=(N,dl,a,u,w,c)=>{const G={N,dl,a,u,w,c,cd:Math.cos(dl),sd:Math.sin(dl),p:2*PI/N};
  G.e=t=>lin(u,Math.cos(t),w,Math.sin(t));
  G.ax=(s,r,t)=>lin(a,s,G.e(t),r);                                   /* point at axial s, radius r */
  G.pt=(s,h,t)=>G.ax(s*(A*G.cd-h*G.sd),s*(A*G.sd+h*G.cd),t);        /* s = 1 big end … k small end; h above pitch cone */
  const rbv=A*Math.tan(dl),Nv=N/G.cd,base=rbv*Math.cos(PA),bl=.05*m;
  const half=h=>(PI/(2*Nv)-bl/rbv+inv(PA)-inv(Math.acos(Math.min(1,base/Math.max(rbv+h,base)))))/G.cd;
  const h0=Math.max(HF,base-rbv);
  G.hs=h0>HF+.1*m?[HF,h0,(h0+HA)/2,HA]:[HF,HF+(HA-HF)*.5,HA];G.ps=G.hs.map(half);
  G.sR=A*G.cd-HF*G.sd;G.rR=A*G.sd+HF*G.cd;                           /* root cone at the big end */
  const hb=HF-.8*m;G.sB=A*G.cd-hb*G.sd;G.rB=A*G.sd+hb*G.cd;         /* back-cone rim */
  G.av=dot(a,V);return G};
 const GP=mk(N1,d1,[-1,0,0],[0,0,-1],[0,-1,0],"p"),GG=mk(N2,d2,[0,0,-1],[-1,0,0],[0,1,0],"g");
 /* a band of a solid of revolution from (sA,rA) to (sB,rB): the part facing the eye, as one path */
 const band=(G,sA,rA,sB,rB,cls,flip)=>{const S=48,ds=sB-sA,dr=rB-rA,L=Math.hypot(ds,dr)||1;let ne=ds/L,na=-dr/L;if(flip){ne=-ne;na=-na}
  const cA=[],cB=[],fc=[];for(let i=0;i<S;i++){const t=2*PI*i/S;cA.push(pp(G.ax(sA,rA,t)));cB.push(pp(G.ax(sB,rB,t)));fc.push(ne*dot(G.e(t+PI/S),V)+na*G.av>1e-6)}
  if(!fc.some(x=>x))return "";let d="";
  if(fc.every(x=>x)){if(rA>.01)d+="M"+cA.join("L")+"Z";if(rB>.01)d+="M"+cB.join("L")+"Z"}
  else for(let i=0;i<S;i++)if(fc[i]&&!fc[(i+S-1)%S]){let j=i,a=[cA[i]],b=[cB[i]];while(fc[j%S]&&j<i+S){j++;a.push(cA[j%S]);b.push(cB[j%S])}
   d+="M"+a.join("L")+"L"+b.reverse().join("L")+"Z"}
  return `<path class="${cls}" fill-rule="evenodd" d="${d}"/>`};
 /* one tooth centred on θc: the faces that can be seen, as path data */
 const faces=(G,tc)=>{const n=G.hs.length-1,Lh=[],Rh=[],Lt=[],Rt=[];
  for(let i=0;i<=n;i++){Lh.push(G.pt(1,G.hs[i],tc-G.ps[i]));Rh.push(G.pt(1,G.hs[i],tc+G.ps[i]));Lt.push(G.pt(kf,G.hs[i],tc-G.ps[i]));Rt.push(G.pt(kf,G.hs[i],tc+G.ps[i]))}
  /* which faces look at the eye: true normals (Newell), pointed away from the tooth's middle. The taper matters:
     seen from the small end, both flanks of a tooth show at once. */
  const C=G.pt((1+kf)/2,(HF+HA)/2,tc),face=pts=>{let nx=0,ny=0,nz=0,c=[0,0,0];const L=pts.length;
   for(let i=0;i<L;i++){const a=pts[i],b=pts[(i+1)%L];nx+=(a[1]-b[1])*(a[2]+b[2]);ny+=(a[2]-b[2])*(a[0]+b[0]);nz+=(a[0]-b[0])*(a[1]+b[1]);c=lin(c,1,a,1/L)}
   const nn=[nx,ny,nz],l=Math.hypot(nx,ny,nz)||1,sg=dot(nn,lin(c,1,C,-1))<0?-1:1;return [sg*dot(nn,V)/l,pts]};
  return [face(Lh.concat(Lt.slice().reverse())),face(Rh.concat(Rt.slice().reverse())),face(Lh.concat(Rh.slice().reverse())),
   face(Lt.concat(Rt.slice().reverse())),face([Lh[n],Rh[n],Rt[n],Lt[n]])]};
 const D=pts=>"M"+pts.map(pp).join("L")+"Z";
 const teeth=(G,K,dir,off)=>{const out=[];
  for(let j=0;j<G.N;j++){const fr=[];for(let q=0;q<=K;q++)fr.push(faces(G,off+(j+dir*q/K)*G.p));
   /* per face: 2 = faces the eye for the whole slot, 1 = turns away part-way, 0 = never seen. A face that has turned
      away at a keyframe is folded onto its first corner there, so at the instant the loop restarts every face is
      either fully drawn in both slots that share that instant or drawn in neither: nothing can pop. Faces that turn
      away are also drawn first, so the faces that stay in front cover their hidden edges in between. */
   const vis=fr[0].map((x,i)=>fr.every(F=>F[i][0]>0)?2:fr.some(F=>F[i][0]>0)?1:0);if(!vis.some(x=>x))continue;
   const an=v=>mo?`<animate attributeName="d" dur="@Ds" begin="@Bs" repeatCount="indefinite" values="${v.join(";")}"/>`:"";
   const DF=x=>x[0]>0?D(x[1]):D(x[1].map(()=>x[1][0]));
   const P=(cls,pick)=>{const v=fr.map(F=>F.filter((x,i)=>pick(i)).map(DF).join(""));return v[0]?`<path class="${G.c+cls}" d="${v[0]}">${an(v)}</path>`:""};
   const s=P("b",i=>i<4&&vis[i]==1)+P("t",i=>i==4&&vis[i]==1)+P("b",i=>i<4&&vis[i]==2)+P("t",i=>i==4&&vis[i]==2);
   /* far = somewhere in its slot the tooth's foot is past the horizon of its own cone */
   let far=false;for(let q=0;q<=K;q++)for(const sg of [-1,0,1]){const tq=off+(j+dir*q/K)*G.p+sg*G.ps[0];if(-G.sd*G.av+G.cd*dot(G.e(tq),V)<.02)far=true}
   const tm=off+(j+dir*.5)*G.p;out.push({key:dot(G.pt((1+kf)/2,0,tm),V),tm,s,G,far})}
  return out};
 /* things drawn on a flat face, in the face's own plane (local x = u, y = w), so CSS can turn them about the axis */
 const plane=(G,s,inner)=>{const C=G.ax(s,0,0),mx=[dot(G.u,R),-dot(G.u,U),dot(G.w,R),-dot(G.w,U),Q.ox+dot(C,R),Q.oy-dot(C,U)].map(x=>x.toFixed(3)).join(" ");return `<g transform="matrix(${mx})">${inner}</g>`};
 const NS='vector-effect="non-scaling-stroke"',colOf=G=>G.c=="p"?"var(--blue)":"var(--orange)";
 /* hub circle and spoke (the spur gears' marker) */
 const marker=(G,s,r0,r1,tok)=>plane(G,s,`<circle r="${f(r0)}" fill="var(--s2)" stroke="${colOf(G)}" stroke-width="1.2" ${NS}/><g ${tok}><path d="M${f(r0)} 0L${f(r1)} 0" stroke="${colOf(G)}" stroke-width="2" fill="none" ${NS}/></g>`);
 /* the pinion's back: five lightening holes through the web, and a keyway in the hub, both turning with it */
 const holes=(G,s,rc,rh,tok)=>{let h="";for(let i=0;i<5;i++){const a=2*PI*(i+.5)/5;h+=`<circle cx="${f(rc*Math.cos(a))}" cy="${f(rc*Math.sin(a))}" r="${f(rh)}" class="${G.c}h" ${NS}/>`}return plane(G,s,`<g ${tok}>${h}</g>`)};
 const keyway=(G,s,r0,tok)=>plane(G,s,`<g ${tok}><path d="M${f(r0-.6)} -1.9L${f(r0+3.4)} -1.9L${f(r0+3.4)} 1.9L${f(r0-.6)} 1.9Z" fill="var(--s3)" stroke="${colOf(G)}" stroke-width="1" ${NS}/></g>`);
 const ring=(G,s,r,dir,tok)=>{const col=G.c=="p"?"var(--blue)":"var(--orange)",a=[];for(let i=0;i<40;i++)a.push(pp(G.ax(s,r,dir*2*PI*i/40)));
  return `<path d="M${a.join("L")}Z" fill="none" stroke="${col}" stroke-width="2" ${tok}/>`};
 /* bodies */
 const body=G=>{const c=G.c,pin=c=="p",rs=6,rh=pin?G.rB*.38:G.rB*.45,sH=pin?G.sB+.9*m:G.sB+2*m,sE=pin?PE:GE,toe=G.av<0,o={};
  o.shaft=band(G,sH,rs,sE,rs,"sh")+band(G,sE,0,sE,rs,"sh",1);
  o.hub=band(G,G.sB,rh,sH,rh,c+"l")+band(G,sH,0,sH,rh,c+"m",1);
  o.back=band(G,G.sB,0,G.sB,G.rB,c+"m",1);
  o.rim=band(G,G.sR,G.rR,G.sB,G.rB,c+"l");
  o.root=band(G,kf*G.sR,kf*G.rR,G.sR,G.rR,c+"d");
  o.toe=band(G,kf*G.sR,0,kf*G.sR,kf*G.rR,c+"m");
  const tok=pin?"@MP":"@MG";
  /* seen from the toothed side: hub circle and spoke on the flat middle. Seen from the back: holes in the web, then
     the hub boss with its keyway on top */
  o.mark=toe?marker(G,kf*G.sR,rs+2,kf*G.rR*.8,tok):"";
  o.web=toe?"":holes(G,G.sB,(rh+G.rB)/2,(G.rB-rh)*.27,tok);
  o.key=toe?"":keyway(G,sH,rs,tok);
  return o};
 const PE=(Q.ox-7)/ca,GE=GG.sB+63;   /* shaft ends: the left edge of the picture, and 63 beyond the gear's back */
 const BP=body(GP),BG=body(GG);
 /* order: gear body, then teeth far to near with the pinion's cone slipped in under its own teeth, then whatever
    of the pinion faces the eye. The gear is always seen from its toothed side (el > 0). */
 const TP=teeth(GP,3,1,0),TG=teeth(GG,2,-1,PI/N2).sort((a,b)=>a.key-b.key),all=TP.concat(TG.filter(t=>!t.far)).sort((a,b)=>a.key-b.key);
 /* the gear's far teeth stand beyond the horizon of its own cone: they go in before the flat middle, which hides their feet */
 let s=BG.shaft+BG.hub+BG.back+BG.rim+BG.root+TG.filter(t=>t.far).map(t=>t.s).join("")+BG.toe+BG.mark;
 const near=all.filter(t=>t.G==GP||Math.abs(Math.atan2(Math.sin(t.tm),Math.cos(t.tm)))<Q.w*GG.p),kB=Math.min.apply(null,near.map(t=>t.key));
 const pin0=GP.av>0?BP.root:BP.shaft+BP.hub+BP.rim+BP.root+BP.toe+BP.mark,pin1=GP.av>0?BP.rim+BP.back+BP.web+BP.hub+BP.key+BP.shaft:"";
 let put=0;for(const t of all){if(!put&&t.key>=kB){s+=pin0;put=1}s+=t.s}
 s+=pin1;
 /* turning rings on both shafts (the old drawing's idea), centre lines to the shared apex, right-angle mark */
 s+=ring(GP,PE-24,12,1,"@RP")+ring(GG,GE-13,14,-1,"@RG");
 const q=7;
 s+=`<path class="cl" d="M${pp(GP.ax(PE,0,0))}L${pp(GP.ax(-18,0,0))}M${pp(GG.ax(GE+5,0,0))}L${pp(GG.ax(-18,0,0))}"/>`+
  `<path d="M${pp(GP.ax(q,0,0))}L${pp(lin(GP.a,q,GG.a,q))}L${pp(GG.ax(q,0,0))}" fill="none" stroke="var(--mu)" stroke-width=".9"/>`+
  `<circle cx="${f(Q.ox)}" cy="${f(Q.oy)}" r="1.8" fill="var(--mu)" stroke="none"/>`;
 BVC316.k=ck;BVC316.s=s;return s}

/* 5. Worm (Type: Worm). Before: the worm was a plain rounded box drawn over the wheel's top teeth, with slanted
   lines sliding across it, so nothing meshed. Now the worm is a root cylinder with a real thread: its section along
   the shaft is a rack (pitch π·m, 20° flanks, addendum m, dedendum 1.25 m), and each turn is drawn as crest and two
   flanks along the helix (x = x0 + p·θ/2π, y = yw − ρ·cos θ). The wheel (still 40 teeth, 1 start, 40 : 1) is drawn in
   front, so its teeth sit in the thread's gaps and the thread shows between them. The worm's pitch line touches the
   wheel's pitch circle, the thread moves one pitch per input turn and the wheel one tooth, in step, so the mesh holds
   at any speed. Wheel module 3 → 3.8 px so the teeth can be seen (same 40 teeth; the picture fills the same box). */
var WMP316={m:3.8,N:40,cx:150,yw:42,rw:12,x0:58,x1:242};var WMC316=null;
function worm316(){if(WMC316)return WMC316;const Q=WMP316,PI=Math.PI,m=Q.m,p=PI*m,yw=Q.yw,ta=Math.tan(20*PI/180),ro=Q.rw+m,rf=Q.rw-1.25*m,wc=p/2-2*m*ta,wr=p/2+2.5*m*ta,f=x=>x.toFixed(2);
 const te=Math.acos(rf/ro),pt=(x,rho,off,th)=>f(x+off+p*th/(2*PI))+" "+f(yw-rho*Math.cos(th));
 const run=(x,a,b,rho,off)=>{const S=10,A=[];for(let i=0;i<=S;i++)A.push(pt(x,rho,off,a+(b-a)*i/S));return A.join("L")};
 let th="",cr="";
 /* a thread crest sits at θ = 0 (top) over x = cx + k·p, and at θ = π (bottom) half a pitch on: the gap under the
    wheel's top tooth is centred on cx when both animations are at their start. One turn = the rack tooth at the top
    edge, down the front of the cylinder between its two foot lines, the rack tooth at the bottom edge; the crest is
    a lighter band along the middle. */
 for(let x=Q.cx-Math.ceil((Q.cx-Q.x0)/p+2)*p;x<Q.x1+p;x+=p){
  th+="M"+pt(x,rf,-wr/2,0)+"L"+pt(x,ro,-wc/2,0)+"L"+pt(x,ro,wc/2,0)+"L"+run(x,0,PI,rf,wr/2)+"L"+pt(x,ro,wc/2,PI)+"L"+pt(x,ro,-wc/2,PI)+"L"+run(x,PI,0,rf,-wr/2)+"Z";
  cr+="M"+run(x,0,PI,ro,-wc/2)+"L"+run(x,PI,0,ro,wc/2)+"Z"}
 const ch=10;   /* the thread runs out over the last 10 px at each end, as a cut worm's does */
 WMC316=`<defs><clipPath id="cl316w"><path d="M${Q.x0} ${f(yw-rf)}L${Q.x0+ch} ${f(yw-ro-2)}L${Q.x1-ch} ${f(yw-ro-2)}L${Q.x1} ${f(yw-rf)}L${Q.x1} ${f(yw+rf)}L${Q.x1-ch} ${f(yw+ro+2)}L${Q.x0+ch} ${f(yw+ro+2)}L${Q.x0} ${f(yw+rf)}Z"/></clipPath></defs>`+
  `<rect class="sh" x="8" y="${yw-5}" width="284" height="10" rx="1"/>`+
  `<rect class="pb" x="${Q.x0}" y="${f(yw-rf)}" width="${Q.x1-Q.x0}" height="${f(2*rf)}" style="stroke-width:1.2"/>`+
  `<g clip-path="url(#cl316w)"><g @W><path class="pm" style="stroke-width:1" d="${th}"/><path class="pt" style="stroke:none" d="${cr}"/></g></g>`;
 return WMC316}

/* 6. Rack and Planetary (and the worm's wheel) redraw quickly. Their pictures were fine; the cost was the label
   tidy-ups (v257 FREE257, v259 HALO259), which walk every long gear outline point by point on each redraw: 77 ms
   (Rack) and 184 ms (Planetary) per slider step on a laptop, about 0.4 s and 1 s on a phone four times slower. The
   outlines never change, so each one (and the ring's round rim, whose arcs are the slowest of all to measure) is
   now defined once in <defs> and drawn with <use> (same fill, stroke, transform and animation as before, pixel for
   pixel); the tidy-ups skip <defs>, as they already skip the whole spur-gear lab. The labels in these views are fixed in the corners, clear of the gears. */
var DF316={n:0,m:{}};
function defs316(svg){let defs="";const seen={};
 const out=svg.replace(/<path ((?:transform="[^"]*" )?)d="([^"]+)"([^>]*)\/>/g,(all,tr,d,rest)=>{if(d.length<400&&d.indexOf("A")<0)return all;let id=DF316.m[d];if(!id)id=DF316.m[d]="g316_"+(++DF316.n);
  if(!seen[id]){seen[id]=1;defs+=`<path id="${id}" d="${d}"/>`}return `<use ${tr}href="#${id}"${rest}/>`});
 return defs?out.replace(/^(<svg[^>]*>)/,"$1<defs>"+defs+"</defs>"):svg}

try{const D316=DEMOS.gears180x,_run316=D316.run;D316.run=function(v){const r=_run316.apply(this,arguments);
 try{const ty=Math.round(v.ty),T=SLOW180(v.n),mo=!RM180(),t=performance.now()/1000,da=`data-ty="${ty}" data-t="${T}" data-mo="${mo?1:0}"`,
   cs=(c,TT)=>mo?`class="${c}" style="animation-duration:${TT.toFixed(3)}s;animation-delay:${(-(t%TT)).toFixed(3)}s"`:"";
  if(ty==0){const Tp=T/BVP316.N1;
   const g=bev316(mo).split("@D").join(Tp.toFixed(4)).split("@B").join((-(t%Tp)).toFixed(4))
    .split("@MP").join(cs("spin",T)).split("@MG").join(cs("spin rev",2*T)).split("@RP").join(cs("da180",T/4)||'class="da180"').split("@RG").join(cs("da180",T/2)||'class="da180"');
   r.svg=`<svg viewBox="0 0 300 212"><g class="bv316" ${da}>${g}</g>`+TX180(8,18,"input shaft","start","var(--blue)",700,10)+TX180(BVP316.ox+22,BVP316.oy+119,"output, 90°","start","var(--orange)",700,10)+`</svg>`}
  else{if(ty==1){const Q=WMP316;
    r.svg=`<svg viewBox="0 0 300 212"><g class="bv316">${worm316().split("@W").join(cs("wt316",T))}</g>`+gear180(Q.cx,Q.yw+Q.rw+Q.m*Q.N/2,Q.N,Q.m,"var(--orange)",T*Q.N,0,0,{bl:.3})+
     TX180(8,18,"worm (input)","start","var(--blue)",700,10)+TX180(292,18,"wheel, 40 teeth","end","var(--orange)",700,10)+`</svg>`}
   if(typeof r.svg=="string"&&r.svg.indexOf("<svg ")==0)r.svg=defs316(r.svg).replace("<svg ",`<svg ${da} `)}}catch(e){}
 return r}}catch(e){}

/* 4. Dragging Input speed re-times the running picture in place, in every view. A full redraw replaces the whole
   picture and re-runs the label tidy-ups: for the bevel pair that was 80 of 360 frames over 20 ms at 4x slower CPU in
   tools/feel.py's drag (the old two-trapezoid drawing: 2). Like v249's fast path, only for a real finger on the slider
   (a trusted input event) while the same view is already on screen; every other caller, the Type pills and the
   checks still redraw in full through the whole chain. The bevel teeth keep their place in the cycle (new SMIL begin
   worked out from the svg clock) and everything turned by CSS changes speed through the animations' playback rate,
   so nothing jumps. The readouts update as before. If anything is missing it falls back to the full redraw. */
function retime316(g,n){const mo=!RM180();if(g.dataset.mo!=(mo?"1":"0"))return false;if(!mo)return true;
 const svg=g.ownerSVGElement||g,T=SLOW180(n),T0=+g.dataset.t,an=g.querySelectorAll("animate");
 if(!svg.getCurrentTime||!g.getAnimations||!(T0>0)||!(T>0))return false;
 const css=g.getAnimations({subtree:true});if(!css.length)return false;
 if(g.dataset.ty=="0"){if(!an.length)return false;const Tp=T/BVP316.N1,tau=svg.getCurrentTime(),b0=parseFloat(an[0].getAttribute("begin")),d0=parseFloat(an[0].getAttribute("dur"));
  if(!(d0>0)||!isFinite(b0)||!isFinite(tau)||!(Tp>0))return false;
  let ph=((tau-b0)/d0)%1;if(ph<0)ph+=1;const d=Tp.toFixed(4)+"s",b=(tau-ph*Tp).toFixed(4)+"s";
  for(const a of an){a.setAttribute("dur",d);a.setAttribute("begin",b)}}
 for(const a of css){if(a.updatePlaybackRate)a.updatePlaybackRate(T0/T);else a.playbackRate=T0/T}
 return true}
try{const _du316=demoU;demoU=function(p){
 try{const ev=window.event,box=document.querySelector(`.demo[data-p="${p}"]`);
  if(box&&box.dataset.id=="gears180x"&&ev&&ev.type=="input"&&ev.isTrusted){
   const sv=document.getElementById(p+"svg"),g=sv&&sv.querySelector("[data-ty]"),v=demoVals(p);
   if(g&&g.dataset.ty==String(Math.round(v.ty))&&retime316(g,v.n)){if(!DBASE[p])DBASE[p]={...v};const r=DEMOS.gears180x.run(v,DBASE[p]);
    Object.entries(r.lab||{}).forEach(([k,t])=>{const e=document.getElementById(p+k+"v");if(e)e.textContent=t});
    Object.entries(r.out||{}).forEach(([k,t])=>{const e=document.getElementById(p+"o_"+k);if(e)e.textContent=t});return}}}catch(e){}
 return _du316.apply(this,arguments)}}catch(e){}

/* the hint gains the one idea the new picture adds (the shared apex); everything else in it is v180's */
try{const D=DEMOS.gears180x,a="Bevel 15 → 30 teeth on shafts at 90°: 2 : 1.";
 if(D.hint.indexOf(a)>=0&&D.hint.indexOf("one point")<0)D.hint=D.hint.replace(a,a+" Both gears are cones whose tips meet at one point, where the two shaft lines cross (cone angles 26.6° and 63.4°, from tan δ = 15/30).")}catch(e){}
try{TF48.unshift({b:"b316",k:"gearlab316",t:"Worm meshes; rack and planetary keep up",c:"Same lab, Type: Worm. The worm has a thread, and the wheel's teeth sit in its gaps and move with it at any Input speed. Then Rack and Planetary: drag Input speed quickly from end to end; the picture should speed up and slow down under your finger with no stutter or jump.",go:["lab","mech-gear-4"]})}catch(e){}
try{TF48.unshift({b:"b316",k:"bevel316",t:"Bevel gears redrawn",c:"Bevel, worm, rack and planetary lab, Type: Bevel. Two cone-shaped gears, 15 and 30 teeth, meshing at 90° and turning; the small gear's spoke goes round twice for each turn of the big one. Drag Input speed from 60 to 3000 rpm: both speed up together and the teeth never pass through each other. Check dark and light.",go:["lab","mech-gear-4"]})}catch(e){}
