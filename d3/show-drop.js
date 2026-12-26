/* ===== d3/show-drop.js: showpiece demos (see d3/kit.js, docs/D3.md; b379) =====
   x-drop   The spring that holds it up (the falling slinky). A brass mass hangs from a soft spring with real mass. Pull the
            bottom pin: the mass drops at once. Pull the top pin: the mass hangs in mid-air until the collapse front running
            down the spring reaches it. Honest simulation, precomputed per (M, m): 40 coils of mass m/40 joined by ideal
            springs (natural length = coil contact gap), semi-implicit Euler at 20 µs, perfectly inelastic coil contact (pool-
            adjacent-violators on each touching run: momentum kept, coils never pass), starting from the exact hanging
            equilibrium. The spring is drawn as vector paths of a projected helix (back half, then the solids, then the front
            half), never as a bitmap. tools/dropcheck.py asserts hover, centre-of-mass and floor times.
   x-roche  The Roche limit. A moon of boulders orbits a planet; move it inside the limit and it comes apart into a ring.
            Sketch, not N-body: whether it breaks comes from the Roche formula picked (fluid 2.44, rigid 1.26 =
            2^(1/3)); a fluid moon outside the limit shows the small-tide (linear) elongation; once broken, each boulder
            follows its own circular Kepler orbit, so the inner ones run ahead and the debris shears into a ring. */
(function(){
if(typeof K3=="undefined")return;
const PI=Math.PI;
const f=(x,d)=>{const s=(+x).toFixed(d==null?1:d);return /^-0\.?0*$/.test(s)?s.slice(1):s};
const sig=(x,n)=>{if(!isFinite(x))return "—";const a=Math.abs(x);if(a===0)return "0";const d=Math.max(0,n-1-Math.floor(Math.log10(a)));return (+x).toFixed(d)};
const MONO="font-family:'JetBrains Mono',monospace;";
const tx=(x,y,s,o)=>{o=o||{};return `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||"start"}" style="${o.c?`fill:${o.c};`:""}font-size:${o.fs||10}px;${o.mono?MONO:""}${o.w?`font-weight:${o.w};`:""}${o.op!=null?`opacity:${o.op};`:""}stroke:none">${s}</text>`};
const ln=(x1,y1,x2,y2,c,w,o,dash)=>`<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" style="fill:none;stroke:${c};stroke-width:${w||1}${o!=null?`;opacity:${o}`:""}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:""}/>`;
const STEEL="#93a0b5",BRASS="#c8a24c",ROCK="#9a8f80";
const sFront=`color-mix(in srgb,${STEEL} 72%,var(--tx))`,sBack=`color-mix(in srgb,${STEEL} 50%,var(--s1))`,brassL=`color-mix(in srgb,${BRASS} 80%,var(--tx))`;
/* b380: a turned camera (drag on the picture) could carry the 3D scene over the header line, the side numbers and the
   graph or inset below. Turned, the scene is clipped to its own band; unturned it is drawn exactly as before. */
const turned=()=>{try{const v=K3._p&&K3.VIEW[K3._p];return !!(v&&(v.y||v.p))}catch(e){return false}};
let CL380=0;
const band=(r,inner)=>{if(!turned())return inner;const id="cl380d_"+(++CL380);
 return `<defs><clipPath id="${id}"><rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`};

/* =====================================================================================================
   x-drop
   ===================================================================================================== */
const g=9.81,KS=8,NC=40,LC=.06,Y0=1.2,EYE=.03,TEND=.6,DT=2e-5,REC=50;   /* KS: whole-spring stiffness (N/m); LC: coil stack length */
const DC={};
const mHt=M=>.06+.07*Math.cbrt(M/.5),mRad=M=>.075+.065*Math.cbrt(M/.5);   /* mHt is physical (the mass lands on its underside); mRad and the coil radius are drawn wide, not to scale */
/* mode 0: top pin pulled, 1: bottom pin pulled. Nodes 0..NC-1 are coils (top first), node NC is the bottom pin of the mass. */
function dropRun1(M,m,mode){const N=NC,mc=m/N,NK=N*KS,c=LC/N,Hm=mHt(M);
 const y=new Float64Array(N+1),v=new Float64Array(N+1),w=new Float64Array(N+1),fx=new Uint8Array(N+1),lk=new Uint8Array(N),F=new Float64Array(N+1);
 const ms=i=>i<N?mc:M;
 y[0]=Y0;for(let i=0;i<N;i++){lk[i]=1;const T=g*(M+(N-1-i)*mc);y[i+1]=y[i]-c-T/NK}
 if(mode==1){fx[0]=1;lk[N-1]=0}
 const y0=Array.from(y),fr=[],nf=Math.round(TEND/(DT*REC))+1;let tFront=null,tLand=null,front=[];
 const BS=new Int32Array(N+2),BE=new Int32Array(N+2),BW=new Float64Array(N+2),BV=new Float64Array(N+2);
 function pava(i,j){let nb=0;
  for(let k=i;k<=j;k++){BS[nb]=k;BE[nb]=k;BW[nb]=w[k];BV[nb]=v[k];nb++;
   while(nb>1&&BV[nb-2]<BV[nb-1]-1e-14){const a=nb-2,b=nb-1,W=BW[a]+BW[b];BV[a]=(BW[a]*BV[a]+BW[b]*BV[b])/W;BW[a]=W;BE[a]=BE[b];nb--}}
  for(let q=0;q<nb;q++){if(BE[q]==BS[q])continue;let sw=0,sy=0,sk=0,fix=-1;
   for(let k=BS[q];k<=BE[q];k++){v[k]=BV[q];sw+=w[k];sy+=w[k]*y[k];sk+=w[k]*k;if(fx[k])fix=k}
   if(fix>=0){for(let k=BS[q];k<=BE[q];k++){y[k]=y[fix]-(k-fix)*c;v[k]=0}}
   else{const yb=sy/sw,kb=sk/sw;for(let k=BS[q];k<=BE[q];k++)y[k]=yb+(kb-k)*c}}}
 function resolve(){let i=0;while(i<N){if(!(lk[i]&&y[i]-y[i+1]<=c+1e-12)){i++;continue}
   let j=i;while(j<N&&lk[j]&&y[j]-y[j+1]<=c+1e-12)j++;pava(i,j);i=j+1}}
 const rec=t=>{const a=new Float32Array(N+1);for(let i=0;i<=N;i++)a[i]=y[i];fr.push(a);
  /* the collapse front: the lowest coil of the stack that started at the top (mode 0) */
  let k=0;if(mode==0){while(k<N-1&&y[k]-y[k+1]<=c+1e-9)k++}else{k=N-1;while(k>0&&y[k-1]-y[k]<=c+1e-9)k--}front.push(k)};
 for(let i=0;i<=N;i++)w[i]=fx[i]?1e12:ms(i);
 rec(0);
 const steps=Math.round(TEND/DT);
 for(let s=1;s<=steps;s++){const t=s*DT;
  for(let i=0;i<=N;i++)F[i]=-ms(i)*g;
  for(let i=0;i<N;i++)if(lk[i]){const L=y[i]-y[i+1];if(L>c){const T=NK*(L-c);F[i]-=T;F[i+1]+=T}}
  for(let i=0;i<=N;i++)if(!fx[i]){v[i]+=F[i]/ms(i)*DT;y[i]+=v[i]*DT}
  if(!fx[N]&&y[N]-EYE-Hm<=0){y[N]=EYE+Hm;v[N]=0;fx[N]=1;w[N]=1e12;tLand=t}
  resolve();
  if(mode==0&&tFront==null&&y[N-1]-y[N]<=c+1e-9)tFront=t;
  if(s%REC==0)rec(t)}
 return {fr,front,y0,tFront,tLand,Hm,N,mc,M,m,mode}}
function dropSim(M,m){M=Math.round(M*100)/100;m=Math.round(m*100)/100;const key=M+"|"+m;if(DC[key])return DC[key];
 const A=dropRun1(M,m,0),B=dropRun1(M,m,1),tot=M+m;
 const com=R=>R.fr.map(a=>{let s=0;for(let i=0;i<R.N;i++)s+=R.mc*a[i];return (s+M*a[R.N])/tot});
 A.com=com(A);B.com=com(B);
 const th=Math.sqrt((m/KS)*(M+m/3)/(M+m)),stretch=g*(M+m*(NC-1)/(2*NC))/KS;
 const h0=A.y0[NC]-EYE-A.Hm;   /* drop height of the mass's underside */
 /* bottom pin, centre-of-mass acceleration at the start (b380). Until the collapse front running up the spring reaches the
    top coil, the top pin still carries (M+m)g, so the net outside force is zero and the centre of mass starts at rest: the
    mass falls at g and the lower coils fly up with the same momentum. Averaged over half the time the front takes to reach
    the top (b379 averaged over 0.1 s, which a light spring's front beats: 3.2 m/s² at M 0.5 kg, m 0.05 kg). */
 const c0=LC/NC,L0=B.fr[0][0]-B.fr[0][1];let kT=B.fr.findIndex(a=>Math.abs(a[0]-a[1]-L0)>.01*(L0-c0));if(kT<0)kT=B.fr.length-1;   /* top coil's stretch changes: the pin feels it */
 const k1=Math.max(2,Math.min(Math.round(.1/(DT*REC)),Math.floor(kT/2))),w1=k1*DT*REC,aB=2*(B.com[0]-B.com[k1])/(w1*w1);
 return DC[key]={A,B,th,stretch,h0,tFree:Math.sqrt(2*h0/g),aB,tTopB:kT*DT*REC,len:Y0-A.y0[NC]}}
/* frame at time t (linear between stored frames) */
function frameAt(R,t){const u=Math.max(0,Math.min(TEND,t))/(DT*REC),i=Math.min(R.fr.length-2,Math.floor(u)),r=u-i,a=R.fr[i],b=R.fr[i+1],o=new Float64Array(a.length);
 for(let k=0;k<a.length;k++)o[k]=a[k]+r*(b[k]-a[k]);return {y:o,front:R.front[Math.min(R.front.length-1,Math.round(u))],com:R.com[i]+r*(R.com[i+1]-R.com[i])}}

/* the spring as vector paths: back half and front half of a projected helix, plus its two eyes */
function springPaths(S,x0,ys,eyeTop,eyeBot,w){const N=ys.length,K=14,SPT=24,R=.085,re=.016,B=[],Fp=[];
 const axd=y=>S.P([x0,y,0])[2];
 const add=(pts)=>{for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],mid=(a[2]+b[2])/2-(a[3]+b[3])/2,L=mid>=0?Fp:B,s=`M${f(a[0],2)} ${f(a[1],2)}L${f(b[0],2)} ${f(b[1],2)}`;
  if(L.length&&L[L.length-1].e===i-1+pts.id*1e6){const q=L[L.length-1];q.d+=`L${f(b[0],2)} ${f(b[1],2)}`;q.e=i+pts.id*1e6}else L.push({d:s,e:i+pts.id*1e6})}};
 const P3=(p,yAx)=>{const q=S.P(p);return [q[0],q[1],q[2],axd(yAx)]};
 const yAt=s=>{const u=s*(N-1),i=Math.min(N-2,Math.floor(u)),r=u-i;return ys[i]+r*(ys[i+1]-ys[i])};
 const H=[];for(let k=0;k<=K*SPT;k++){const s=k/(K*SPT),ph=2*PI*K*s,yy=yAt(s);H.push(P3([x0+R*Math.cos(ph),yy,R*Math.sin(ph)],yy))}H.id=1;
 /* leads: from the first/last coil (at φ = 0, on +x) in to the eye on the axis */
 const eye=(yc,id)=>{const E=[];for(let k=0;k<=24;k++){const b=2*PI*k/24;E.push(P3([x0,yc+re*Math.cos(b),re*Math.sin(b)],yc))}E.id=id;return E};
 const lt=[P3([x0+R,ys[0],0],ys[0]),P3([x0+R*.3,(ys[0]+eyeTop-re)/2,0],ys[0]),P3([x0,eyeTop-re,0],eyeTop)];lt.id=2;
 const lb=[P3([x0+R,ys[N-1],0],ys[N-1]),P3([x0+R*.3,(ys[N-1]+eyeBot+re)/2,0],ys[N-1]),P3([x0,eyeBot+re,0],eyeBot)];lb.id=3;
 [H,lt,lb,eye(eyeTop,4),eye(eyeBot,5)].forEach(add);
 const path=(L,c,ww)=>L.length?`<path d="${L.map(q=>q.d).join("")}" style="fill:none;stroke:${c};stroke-width:${f(ww,2)}" stroke-linecap="round" stroke-linejoin="round"/>`:"";
 return {back:path(B,sBack,w*.85),front:path(Fp,sFront,w)}}

function rig(S,x0,R,fm,t,M,m,both){const N=NC,y=fm.y,yN=y[N],Hm=mHt(M),Rm=mRad(M),top=R.mode==0,on=t>1e-6,yt=yN-EYE;
 const pin0=Y0+.022;
 /* top clevis on the beam, top pin (orange = the one that is pulled; out to the side once pulled) */
 [-1,1].forEach(sg=>S.box([x0+sg*.03,Y0+.043,0],[.012,.042,.045],{c:"iron"}));
 const ot=top&&on?.11:0;S.cyl([x0-.052+ot,pin0,0],[x0+.052+ot,pin0,0],.0075,{c:top?"orange":"steel"},{n:12});
 /* mass: brass cylinder with its clevis and the bottom pin */
 S.cyl([x0,yt,0],[x0,yt-Hm,0],Rm,{c:"brass"});
 [-1,1].forEach(sg=>S.box([x0+sg*.03,(yt+yN+.016)/2,0],[.012,yN+.016-yt,.04],{c:"brass"}));
 const ob=!top&&on?.11:0,yb=!top&&on?R.y0[N]:yN;
 if(top||!both||t<.05)S.cyl([x0-.052+ob,yb,0],[x0+.052+ob,yb,0],.0075,{c:top?"steel":"orange"},{n:12});
 const eyeTop=top?y[0]+.022:pin0,eyeBot=top?yN:y[N-1]-(R.y0[N-1]-R.y0[N]);
 const w=.9+1.1*(m-.05)/.35;
 return {sp:springPaths(S,x0,Array.from(y.slice(0,N)),eyeTop,eyeBot,w),yt,yN,Hm,Rm,pin0,ob,ot,yb}}

function dropDraw(v){const mode=v.p|0,M=+v.ma||.3,m=+v.sm||.3,t=Math.max(0,Math.min(TEND,v.t||0)),D=dropSim(M,m),both=mode==2,DY=18,H=356+DY;
 const S=K3.scene({W:300,H,s:140,at:[0,0,0],yaw:-18,pitch:13,cx:both?150:108,cy:205,line:true,nt:true});
 const xs=both?[-.56,.56]:[0],Rs=both?[D.A,D.B]:[mode==1?D.B:D.A];
 const bw=both?1.62:.5;S.box([0,Y0+.089,0],[bw,.05,.1],{c:"iron"});
 const fa=S.P([both?-.85:-.36,0,0]),fb=S.P([both?.85:.36,0,0]);let flo="";   /* the floor: a line with hatching under it (2D, quiet) */
 const hatch=(a,b,n)=>{let o=ln(a[0],a[1],b[0],b[1],"var(--mu)",1.2);for(let k=0;k<=1;k+=1/n){const x=a[0]+k*(b[0]-a[0]),y=a[1]+k*(b[1]-a[1]);o+=ln(x,y+1,x-5,y+6,"var(--mu)",.8,.7)}return o};
 if(!turned())flo=hatch(fa,fb,both?24:10);
 else{/* b380, turned: the 2D line shrank to a stray diagonal stroke. Now a floor plate in 3D under the rigs: a faint
   outline, and the hatched line along whichever edge is nearest the eye */
  const X=both?.85:.36,Z=.3,C=[[-X,-Z],[X,-Z],[X,Z],[-X,Z]].map(c=>S.P([c[0],0,c[1]]));
  flo=`<path d="M${C.map(p=>f(p[0])+" "+f(p[1])).join("L")}Z" style="fill:var(--mu);fill-opacity:.06;stroke:var(--mu);stroke-width:.8;stroke-opacity:.55" stroke-linejoin="round"/>`;
  let e=0,dz=-1e9;for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4],z=a[2]+b[2],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len>20&&z>dz){dz=z;e=i}}
  const a=C[e],b=C[(e+1)%4],L=a[0]<=b[0]?[a,b]:[b,a];flo+=hatch(L[0],L[1],Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/10)))}
 const rigs=Rs.map((R,i)=>({R,fm:frameAt(R,t),x0:xs[i]}));
 rigs.forEach(q=>q.r=rig(S,q.x0,q.R,q.fm,t,M,m,both));
 let back="",front="",lab="";
 rigs.forEach(q=>{back+=q.r.sp.back;front+=q.r.sp.front});
 /* labels right of a rig: one column, kept in top-to-bottom order and spaced 12.5 px; the collapse front gives way
    (it slides between its neighbours) so the pin and mass labels never jump; only when there is no room between them
    (a short spring) does the front take its own row. A thin leader joins a label to its thing. */
 const column=(L,colX,yMax)=>{const G=12.5,stack=F=>{let prev=-1e9;F.forEach(o=>{o.y=Math.max(o.ay,prev+G);prev=o.y});
   if(yMax!=null)for(let i=F.length-1,nx=yMax+G;i>=0;i--){F[i].y=Math.min(F[i].y,nx-G);nx=F[i].y}};
  stack(L.filter(o=>!o.fr));let room=true;
  L.forEach((o,i)=>{if(!o.fr)return;let lo=-1e9,hi=1e9;for(let j=i-1;j>=0;j--)if(!L[j].fr){lo=L[j].y+G;break}for(let j=i+1;j<L.length;j++)if(!L[j].fr){hi=L[j].y-G;break}
   if(lo>hi)room=false;else o.y=Math.max(lo,Math.min(hi,o.ay))});
  if(!room)stack(L);
  L.forEach(o=>{const gx=colX-o.ax,gy=o.y-o.ay;if(gx>6||Math.abs(gy)>3.5)lab+=ln(o.ax+2,o.ay,colX-3,o.y,o.c||"var(--mu)",.7,.6);
   lab+=tx(colX,o.y+3.2,o.s,{fs:9,c:o.c||"var(--mu)",w:o.w,mono:o.mono})})};
 /* marks: collapse front (orange) and centre of mass (blue; on a top-pin rig only, where it is the point of the lab) */
 rigs.forEach(q=>{const R=q.R,fm=q.fm,x0=q.x0,ax=S.P([x0,0,0])[0];q.L=[];
  if(R.mode==0&&t>0&&(R.tFront==null||t<R.tFront)){const yf=fm.y[fm.front],a=S.P([x0-.11,yf,0]),b=S.P([x0+.11,yf,0]);
   front+=ln(a[0],a[1],b[0],b[1],"var(--orange)",2.2);q.L.push({ax:b[0],ay:b[1],s:"front",c:"var(--orange)",w:700,fr:1,k:1})}
  if(R.mode==0){const pc=S.P([x0-.14,fm.com,0]);front+=`<path d="M${f(pc[0])} ${f(pc[1]-3.6)}l3.6 3.6l-3.6 3.6l-3.6 -3.6z" style="fill:var(--blue);stroke:none"/>`;
   lab+=tx(pc[0]-6,pc[1]+3,both?"CM":"centre of mass",{fs:9,a:"end",c:"var(--blue)",w:700})}
  q.ax=ax});
 if(!both){const q=rigs[0],r=q.r,x0=q.x0,top=q.R.mode==0;
  const pt=S.P([x0+.052+r.ot,r.pin0,0]),pb=S.P([x0+.052+r.ob,r.yb,0]),pm=S.P([x0+r.Rm,r.yt-r.Hm/2,0]);
  q.L.push({ax:pt[0],ay:pt[1]+3,s:top?"top pin, pulled":"top pin",c:top?"var(--orange)":null,w:top?700:null,k:0});
  q.L.push({ax:pb[0],ay:pb[1],s:top?"bottom pin":"bottom pin, pulled",c:top?null:"var(--orange)",w:top?null:700,k:2});
  q.L.push({ax:pm[0],ay:pm[1],s:"M = "+f(M,2)+" kg",mono:1,k:3});
  q.L.sort((a,b)=>a.k-b.k);const cX=q.ax+28,uF=(cX-fa[0])/(fb[0]-fa[0]);column(q.L,cX,fa[1]+uF*(fb[1]-fa[1])-9);   /* keep clear of the floor */
  /* the story in two numbers, right of the rig */
  const R=q.R,hv=top?R.tFront:0,fl=R.tLand;
  lab+=tx(294,70,"mass waits",{a:"end",fs:9,c:"var(--mu)"})+tx(294,88,sig(hv||0,3)+" s",{a:"end",fs:16,w:700,mono:1,c:top&&t>=hv?"var(--orange)":null});
  lab+=tx(294,110,"mass hits floor",{a:"end",fs:9,c:"var(--mu)"})+tx(294,126,fl?sig(fl,3)+" s":"—",{a:"end",fs:13,w:700,mono:1,c:fl&&t>=fl?"var(--ok)":null})}
 else{/* b380: a turned camera brings the two rigs together on screen; their captions keep 100 px apart (unturned they are 157 apart) */
  const cx2=rigs.map(q=>q.ax),gap=cx2[1]-cx2[0];if(Math.abs(gap)<100){const mid=Math.max(52,Math.min(248,(cx2[0]+cx2[1])/2)),sg=gap<0?-1:1;cx2[0]=mid-50*sg;cx2[1]=mid+50*sg}
  rigs.forEach((q,i)=>{if(q.L.length)column(q.L,q.ax+20);lab+=tx(cx2[i],205+DY+3,i?"bottom pin pulled":"top pin pulled",{a:"middle",fs:9,w:700,c:"var(--orange)"})})}
 let hd=tx(6,14,"t = "+f(t,3)+" s",{fs:13,w:700,mono:1})+tx(92,14,"shown at 1/10 speed",{fs:8.5,c:"var(--mu)"})+tx(294,14,"sizes not to scale",{a:"end",fs:8.5,c:"var(--mu)"});
 /* ---- graph: height against time ----
    b385 ("the graph is really busy"): it had four traces, a front line and a four-entry legend strip in 48 px. Now two
    traces at most, each named on the plot in its own colour, in the corner the curves never reach (everything has
    landed by then): Both = the mass under each pin (the comparison the lab is about); Top pin = the top of the spring
    falling onto the waiting mass; Bottom pin = the mass. The centre of mass keeps its blue mark on the rig and its
    readout; its trace is gone. */
 const gx0=32,gx1=292,gy0=236+DY,gy1=284+DY,TX=u=>gx0+(gx1-gx0)*u/TEND,YM=mode==0?Y0+.12:1,TY=h=>gy1-(gy1-gy0)*Math.max(0,h)/YM;   /* the mass never starts above 0.93 m: only the spring's top needs 1.2 m */
 const GR=both||mode==0?D.A:D.B,step=3;
 let gp=ln(4,219+DY,296,219+DY,"var(--line)",1);
 gp+=tx(6,230+DY,"height above the floor (m) against time",{fs:8,c:"var(--mu)"});
 gp+=ln(gx0,gy1,gx1,gy1,"var(--mu)",.8,.6)+ln(gx0,gy0-2,gx0,gy1,"var(--mu)",.8,.6);
 [0,.2,.4,.6].forEach(u=>gp+=tx(TX(u)-(u==.6?10:0),gy1+10,u?f(u,1)+(u==.6?" s":""):"0",{a:"middle",fs:8,mono:1,c:"var(--mu)"}));
 [0,1].forEach(h=>gp+=tx(gx0-3,TY(h)+3,String(h),{a:"end",fs:8,mono:1,c:"var(--mu)"}));
 const trace=(R,fn,c,w,dash)=>{let d="";for(let k=0;k<R.fr.length;k+=step){const tt=k*DT*REC;d+=(d?"L":"M")+f(TX(tt),2)+" "+f(TY(fn(R,k)),2)}return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w}" stroke-linejoin="round" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:""}/>`};
 const fTop=(R,k)=>R.fr[k][0],fMass=(R,k)=>R.fr[k][NC]-EYE-R.Hm;
 const kx=both?183:mode==0?222:196,key=(row,s,c,dash,wd)=>{const y=gy0+3+10*row;return `<path d="M${kx} ${y-2.6}h13" style="fill:none;stroke:${c};stroke-width:${wd}"${dash?` stroke-dasharray="${dash}"`:""}/>`+tx(kx+17,y,s,{fs:8,c})};
 let fl=null;   /* b385: x-range of the "front arrives" label; the time cursor stops short of it and of the keys, or the label-tidy layers push them aside as it passes */
 if(GR.mode==0&&GR.tFront){const xf=TX(GR.tFront),lf=xf+56>kx;fl=lf?[xf-54,xf]:[xf,xf+54];gp+=ln(xf,gy0-2,xf,gy1,"var(--orange)",1,null,"3 2.5")+tx(lf?xf-3:xf+3,gy0+4,"front arrives",{fs:8,c:"var(--orange)",a:lf?"end":"start"})}
 if(both)gp+=trace(D.B,fMass,sFront,1.4,"4 2.5")+trace(D.A,fMass,brassL,1.9)+key(0,"mass, top pin pulled",brassL,null,1.9)+key(1,"mass, bottom pin pulled",sFront,"4 2.5",1.4);
 else if(mode==0)gp+=trace(D.A,fTop,sFront,1.4)+trace(D.A,fMass,brassL,1.9)+key(0,"top of spring",sFront,null,1.4)+key(1,"mass",brassL,null,1.9);
 else gp+=trace(D.B,fMass,brassL,1.9)+key(0,"mass: falls at once",brassL,null,1.9);
 const xc=TX(t),yc=xc>=kx-3?gy0+(mode==1?9:19):fl&&xc>fl[0]-3&&xc<fl[1]+3?gy0+9:gy0-2;gp+=ln(xc,yc,xc,gy1,"var(--tx)",.8,.5);
 /* ---- results table ---- */
 const tr=(y,a,b,c2,d2,on)=>tx(6,y,a,{fs:9,w:on?700:400})+tx(150,y,b,{a:"end",fs:9,mono:1,w:on?700:400})+tx(222,y,c2,{a:"end",fs:9,mono:1,w:on?700:400})+tx(294,y,d2,{a:"end",fs:9,mono:1,w:on?700:400});
 let tb=ln(4,303+DY,296,303+DY,"var(--line)",1);
 tb+=tx(6,314+DY,"pin pulled",{fs:8,c:"var(--mu)"})+tx(150,314+DY,"mass waits",{a:"end",fs:8,c:"var(--mu)"})+tx(222,314+DY,"hits floor",{a:"end",fs:8,c:"var(--mu)"})+tx(294,314+DY,"CM accel., start",{a:"end",fs:8,c:"var(--mu)"});
 tb+=tr(327+DY,"Top pin",sig(D.A.tFront,3)+" s",sig(D.A.tLand,3)+" s","g",mode!=1);
 tb+=tr(340+DY,"Bottom pin","0 s",sig(D.B.tLand,3)+" s",(Math.abs(D.aB)<.05?"0":f(D.aB,1)+" m/s²"),mode!=0);
 tb+=tx(6,353+DY,"no air drag · ideal spring · 1D motion · g = 9.81 m/s² · k = "+KS+" N/m",{fs:8,c:"var(--mu)"});
 const svg=`<svg viewBox="0 0 300 ${H}" data-k3="1" style="touch-action:pan-y">${band([0,19,300,219+DY-19],`<g stroke="none">${flo}${back}</g>${S.body()}<g stroke="none">${front}</g>`)}${lab}${hd}${gp}${tb}</svg>`;
 const Rc=mode==1?D.B:D.A,fm=frameAt(Rc,t);
 return {svg,lab:{ma:f(M,2)+" kg",sm:f(m,2)+" kg",t:f(t,3)+" s"},
  /* b380: a number keeps its unit on its line (no-break space); the floor times wrapped at 375 px and left "s" alone */
  out:{h:sig(D.A.tFront,3)+"\u00a0s",hf:sig(D.th,3)+"\u00a0s",fs:sig(D.len/D.A.tFront,3)+"\u00a0m/s",
   fl:sig(D.A.tLand,3)+"\u00a0s / "+sig(D.B.tLand,3)+"\u00a0s",cd:sig(Rc.com[0]-fm.com,3)+"\u00a0m",
   sl:sig(D.len,3)+"\u00a0m · "+KS+"\u00a0N/m"}}}

K3.add("x-drop",{t:"The spring that holds it up",
 hint:"A brass mass hangs from a soft spring that has mass of its own. Pull the bottom pin and the mass drops at once. Pull the top pin and the top of the spring rushes down, but the mass stays in mid-air until the collapse front reaches it, then everything falls together. The centre of mass (blue) falls at exactly g from the first instant: the spring's top falls faster than g and the mass not at all, and they average out. A heavier spring waits longer, close to √((m/k)(M + m/3)/(M + m)). Simulation: 40 coils on ideal springs, coils that touch move together, no air drag, 1D motion, g = 9.81 m/s²; shown at 1/10 speed.",
 ui:()=>pickc("p","Pull",[[0,"Top pin"],[1,"Bottom pin"],[2,"Both"]],2)+slider("ma","End mass M",.05,.5,.05,.3)+slider("sm","Spring mass m",.05,.4,.05,.3)+slider("t","Time",0,TEND,.001,0)+PH.ctl(),
 ro:()=>rof([["Mass waits (top pin)","h"],["Formula √((m/k)(M+m/3)/(M+m))","hf"],["Collapse front speed (average)","fs"],["Mass hits floor: top / bottom pin","fl"],["Centre of mass has dropped","cd"],["Stretched length · stiffness k","sl"]]),
 rate:()=>.1,
 run:dropDraw});

/* =====================================================================================================
   x-roche
   ===================================================================================================== */
const CF=2.44,CR=Math.cbrt(2),RM=.25,SPREAD=1.8,NBO=48;   /* moon radius in planet radii; debris spreads to SPREAD moon radii */
const lim=(rr,rigid)=>(rigid?CR:CF)*Math.cbrt(rr),qOf=(rr,d)=>2*rr/(d*d*d);
/* boulders: a ball of NBO points (golden spiral shells), deterministic */
const BO=(()=>{const o=[];for(let i=0;i<NBO;i++){const r=i<1?0:i<13?.52:.9,n=i<1?1:i<13?12:NBO-13,j=i<1?0:i<13?i-1:i-13,
 z=1-2*(j+.5)/n,a=j*2.39996+(i<13?.4:0),s=Math.sqrt(Math.max(0,1-z*z));o.push([r*s*Math.cos(a),r*s*Math.sin(a),r*z,.13+.05*((i*7)%3)/2])}return o})();
/* examples, every number from NASA NSSDC fact sheets / sources in docs/SHOWPIECE_STUDIES.md; limits recomputed here */
const EX=[["Moon (Earth)",384400/6371,5514/3344,"far outside"],["Phobos (Mars)",9378/3389.5,3934/1876,"inside; rock holds"],
 ["Saturn's rings",null,687/917,"mostly inside"],["SL9 (Jupiter)",1.3,null,"broke into 21"]];
/* b385, Moon view (picker View: Orbit / Moon). The same picture and the same sketch, with the camera on the moon and
   turning with the orbit: the planet is to the left at true scale (it comes into view as the orbit shrinks), the orbit
   runs up the screen. One loose piece of 1 kg rests on the near side. Two pulls act on it along the planet line:
     the moon's own gravity      g_m = G m / r²                              (toward the moon's centre)
     the planet's tide           a_t = G M [1/(d − r)² − 1/d²] ≈ 2 G M r / d³   (toward the planet; r ≪ d)
   With m = (4/3)π ρm r³ and M = (4/3)π ρp R³:  a_t / g_m = 2 (ρp/ρm)(R/d)³ = q, the "tide ÷ self-gravity" number the lab
   already shows (qOf). The piece lifts off when q > 1, d < R (2 ρp/ρm)^(1/3) = 1.260 R (ρp/ρm)^(1/3): the rigid limit
   (CR). Assumptions: a round, rigid, non-spinning moon, no cohesion, r ≪ d (the drawn moon, 0.25 R, is oversize so it can
   be seen; the newtons are for a 100 km moon). A moon that keeps one face to the planet adds the centrifugal term
   G M r / d³, which makes the factor 3^(1/3) = 1.442; not modelled. The arrows are drawn to one scale, so the orange one
   passes the blue tick (the moon's pull, mirrored) exactly at the limit; the two bars under the picture say the same.
   A fluid moon gives way while q is still 0.14 (it stretches first), so there the arrows do not cross: the panel says so.
   The orbit is also slower on Play (4 s an orbit, was 1.3 s), and the distance slider starts at 1.3 R (at 1.2 R the
   drawn moon reached into the planet). */
const SCM=104,MX=212,MY=114,A0=24;
const arw=(x1,y1,x2,y2,c,w)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);if(l<1.5)return `<circle cx="${f(x1)}" cy="${f(y1)}" r="1.4" style="fill:${c};stroke:none"/>`;
 const ux=dx/l,uy=dy/l,h=Math.min(6.5,l*.6),bx=x2-ux*h,by=y2-uy*h;
 return `<path d="M${f(x1)} ${f(y1)}L${f(bx)} ${f(by)}" style="fill:none;stroke:${c};stroke-width:${w}" stroke-linecap="round"/><path d="M${f(x2)} ${f(y2)}L${f(bx-uy*h*.55)} ${f(by+ux*h*.55)}L${f(bx+uy*h*.55)} ${f(by-ux*h*.55)}Z" style="fill:${c};stroke:none"/>`};
let CL385=0;
function rocheDraw(v){const rigid=v.k==1,mv=v.vw==1,d=+v.d||3,rr=+v.rr||1.5,t=Math.max(0,v.t||0),L=lim(rr,rigid),Lo=lim(rr,!rigid),q=qOf(rr,d),brk=d<L,H=362;
 const th0=2*PI*t,PT=30,SC=mv?SCM:29.5,mc=[d*Math.cos(th0),0,-d*Math.sin(th0)],kw=mv?1.7:1;
 const S=K3.scene({W:300,H,s:SC,at:mv?mc:[0,0,0],yaw:mv?-th0*180/PI:0,pitch:PT,cx:mv?MX:150,cy:mv?MY:110,line:true,nt:true});
 /* the planet, drawn flat (2D): a disc with a few cloud bands (front halves of latitude circles), so it reads round, not faceted */
 const pc0=S.P([0,0,0]),sp=Math.sin(PT*PI/180),cp=Math.cos(PT*PI/180),TAN="#c4a77d";
 let planet=`<circle cx="${f(pc0[0])}" cy="${f(pc0[1])}" r="${SC}" style="fill:color-mix(in srgb,${TAN} 34%,var(--s1));stroke:color-mix(in srgb,${TAN} 90%,var(--tx));stroke-width:1.2"/>`;
 [-.55,-.2,.15,.45].forEach((h,i)=>{const r=Math.sqrt(1-h*h),cy0=pc0[1]-SC*h*cp;let d="";for(let k=0;k<=32;k++){const a=PI*k/32,x=pc0[0]+SC*r*Math.cos(a),y=cy0+SC*r*sp*Math.sin(a);d+=(k?"L":"M")+f(x,2)+" "+f(y,2)}
  planet+=`<path d="${d}" style="fill:none;stroke:color-mix(in srgb,${TAN} ${i%2?55:75}%,var(--s1));stroke-width:${(i%2?1:2.2)*kw}" stroke-linecap="round"/>`});
 const P=p=>S.P(p),ring=(r,c,w,dash)=>{let B="",F="",lb=-9,lf=-9;for(let k=0;k<96;k++){const a0=2*PI*k/96,a1=2*PI*(k+1)/96,p=P([r*Math.cos(a0),0,-r*Math.sin(a0)]),q2=P([r*Math.cos(a1),0,-r*Math.sin(a1)]),s=`M${f(p[0],2)} ${f(p[1],2)}L${f(q2[0],2)} ${f(q2[1],2)}`;
  const bk=p[2]+q2[2]<0,seg=(bk?lb:lf)===k-1?`L${f(q2[0],2)} ${f(q2[1],2)}`:s;if(bk){B+=seg;lb=k}else{F+=seg;lf=k}}const st=`style="fill:none;stroke:${c};stroke-width:${w}"${dash?` stroke-dasharray="${dash}"`:""}`;return [B?`<path d="${B}" ${st}/>`:"",F?`<path d="${F}" ${st}/>`:""]};
 const rL=ring(L,"var(--orange)",1.5,"5 3"),rO=mv?["",""]:ring(Lo,"var(--mu)",.9,"2 3"),rOrb=ring(d,"var(--mu)",.8);
 let back=rO[0]+rL[0]+rOrb[0],front=rO[1]+rL[1]+rOrb[1];
 /* moon / debris */
 const eps=!rigid&&!brk?15/8*q:0,ramp=Math.min(1,t/.5),Smax=Math.max(1,Math.min(SPREAD,(d-1.08)/RM));
 const place=b=>{let x=b[0]*RM,y=b[1]*RM,z=b[2]*RM*.6,dth=0;
  if(brk){const S1=1+(Smax-1)*ramp,dx=x*S1;
   /* shear: ∫(ω_i − ω₀)dt, ω ∝ r^(-3/2), with the radial offset growing over the first half orbit */
   const n=20,T=t;let I=0;for(let k=0;k<n;k++){const tt=T*(k+.5)/n,s1=1+(Smax-1)*Math.min(1,tt/.5),di=d+x*s1;I+=(Math.pow(d/di,1.5)-1)*T/n}
   dth=2*PI*I;x=dx;y=y*(1+.4*ramp)}
  else{x*=1+2*eps/3;y*=1-eps/3;z*=1-eps/3}
  const r=d+x,a=th0+dth+y/d;return [r*Math.cos(a),z,-r*Math.sin(a)]};
 const pts=BO.map(b=>({p:place(b),s:b[3]}));
 const dots=pts.map(o=>{const q2=P(o.p);return {x:q2[0],y:q2[1],z:q2[2],r:o.s*SC*RM*1.8}}).sort((a,b)=>a.z-b.z);
 const zm=mv?P(mc)[2]:0;   /* behind / in front of the planet in the orbit view; of the moon's centre in the moon view */
 const dot=o=>`<circle cx="${f(o.x,2)}" cy="${f(o.y,2)}" r="${f(o.r,2)}" style="fill:color-mix(in srgb,${ROCK} ${o.z<zm?34:52}%,var(--s1));stroke:color-mix(in srgb,${ROCK} 85%,var(--tx));stroke-width:${mv?1:.7}"/>`;
 dots.forEach(o=>{if(o.z<zm)back+=dot(o);else front+=dot(o)});
 let lab="",top="";
 if(mv){/* the loose piece on the near side, and the two pulls on it */
  const pm=P(mc),pp=P(place([-1.13,0,0])),dx=pc0[0]-pm[0],dy=pc0[1]-pm[1],l=Math.hypot(dx,dy)||1,U=[dx/l,dy/l],near=Math.hypot(pp[0]-pm[0],pp[1]-pm[1])<2.3*SC*RM;
  top+=`<circle cx="${f(pp[0],2)}" cy="${f(pp[1],2)}" r="4.6" style="fill:color-mix(in srgb,${ROCK} 72%,var(--s1));stroke:var(--tx);stroke-width:1.3"/>`;
  if(near){const E=5.5,tk=[pp[0]+U[0]*(E+A0),pp[1]+U[1]*(E+A0)];   /* both arrows start at the piece's edge */
   top+=`<path d="M${f(tk[0]+U[1]*6)} ${f(tk[1]-U[0]*6)}L${f(tk[0]-U[1]*6)} ${f(tk[1]+U[0]*6)}" style="fill:none;stroke:var(--blue);stroke-width:1.6" stroke-linecap="round"/>`;
   top+=arw(pp[0]-U[0]*E,pp[1]-U[1]*E,pp[0]-U[0]*(E+A0),pp[1]-U[1]*(E+A0),"var(--blue)",2.4);
   top+=arw(pp[0]+U[0]*E,pp[1]+U[1]*E,pp[0]+U[0]*(E+A0*q),pp[1]+U[1]*(E+A0*q),"var(--orange)",2.4)}
  /* a small map, top right: the planet, the limit, the orbit and where the moon is on it, seen from above */
  const mx=268,my=63,ms=5.1,ma=[mx+d*ms*Math.cos(th0),my-d*ms*Math.sin(th0)];
  top+=`<rect x="${mx-27}" y="${my-27}" width="54" height="54" rx="6" style="fill:var(--bg);stroke:var(--line);stroke-width:.8"/>`
   +`<circle cx="${mx}" cy="${my}" r="${f(d*ms,2)}" style="fill:none;stroke:var(--mu);stroke-width:.7"/>`
   +`<circle cx="${mx}" cy="${my}" r="${f(L*ms,2)}" style="fill:none;stroke:var(--orange);stroke-width:1" stroke-dasharray="2.5 2"/>`
   +`<circle cx="${mx}" cy="${my}" r="${ms}" style="fill:color-mix(in srgb,${TAN} 34%,var(--s1));stroke:color-mix(in srgb,${TAN} 90%,var(--tx));stroke-width:.8"/>`
   +`<circle cx="${f(ma[0],2)}" cy="${f(ma[1],2)}" r="2.2" style="fill:color-mix(in srgb,${ROCK} 72%,var(--s1));stroke:var(--tx);stroke-width:.9"/>`}
 let hd=tx(6,14,"t = "+f(t,2)+" orbits",{fs:13,w:700,mono:1})+tx(294,14,brk?"inside the limit: coming apart":"outside the limit: holds",{a:"end",fs:9,w:700,c:brk?"var(--orange)":"var(--ok)"});
 hd+=tx(6,28,(rigid?"rigid":"fluid")+" limit "+f(L,2)+" R",{fs:9,w:700,c:"var(--orange)"})+tx(100,28,mv?"dashed · Moon view: the planet is on the left":"dashed · "+(rigid?"fluid":"rigid")+" "+f(Lo,2)+" R dotted · moon radius "+RM+" R",{fs:8,c:"var(--mu)"});
 const G=6.674e-11,rp=5514,rm=rp/rr,gs=4/3*PI*G*rm*1e5,gt=8/3*PI*G*rp*1e5/(d*d*d);
 /* ---- inset: tide against self-gravity at the moon's surface ---- */
 const ix=72,iy=242,ir=20;let ins=ln(4,196,296,196,"var(--line)",1);
 if(!mv){const ex=1+(brk?.5:2*eps/3),ey=1-(brk?.2:eps/3);
  ins+=`<ellipse cx="${ix}" cy="${iy}" rx="${f(ir*ex,2)}" ry="${f(ir*ey,2)}" style="fill:color-mix(in srgb,${ROCK} 30%,var(--s1));stroke:color-mix(in srgb,${ROCK} 85%,var(--tx));stroke-width:1"${brk?' stroke-dasharray="3 2"':""}/>`;
  ins+=tx(6,209,"at the moon's surface",{fs:8.5,w:700})+tx(8,iy+3,"◀",{fs:8,c:"var(--mu)"})+tx(8,iy+14,"planet",{fs:7.5,c:"var(--mu)"});
  const ar=(x1,x2,y,c,w)=>{const dx=x2-x1;if(Math.abs(dx)<1.2)return `<circle cx="${f(x1)}" cy="${f(y)}" r="1.3" style="fill:${c};stroke:none"/>`;const sg=Math.sign(dx),h=Math.min(5,Math.abs(dx)*.6);
   return ln(x1,y,x2-sg*h,y,c,w)+`<path d="M${f(x2)} ${f(y)}l${f(-sg*h)} ${-h*.55}v${h*1.1}z" style="fill:${c};stroke:none"/>`};
  const B0=16,qa=Math.min(q,2.8),xn=ix-ir*ex,xf=ix+ir*ex;
  ins+=ar(xn,xn+B0,iy-5,"var(--blue)",2)+ar(xf,xf-B0,iy-5,"var(--blue)",2);   /* self-gravity pulls in */
  ins+=ar(xn,xn-B0*qa,iy+5,"var(--orange)",2)+ar(xf,xf+B0*qa,iy+5,"var(--orange)",2);   /* the tide pulls the two sides apart */
  ins+=tx(6,286,"self-gravity",{fs:8.5,c:"var(--blue)",w:700})+tx(66,286,"tide",{fs:8.5,c:"var(--orange)",w:700})+tx(88,286,q>2.8?"(arrow capped)":"",{fs:7.5,c:"var(--mu)"})}
 else{/* Moon view: the two pulls on the 1 kg piece as two bars to one scale; the tide bar passes the line at the limit */
  const bx=6,BL=56,cap=2.3,bw=BL*Math.min(q,cap),won=q>=1;
  const bar=(y,w,c)=>`<rect x="${bx}" y="${y}" width="${f(Math.max(1,w))}" height="6" rx="1.5" style="fill:${c};stroke:none"/>`;
  ins+=tx(6,209,"pull on a 1 kg surface piece",{fs:8.5,w:700});
  ins+=tx(6,222,"moon's own gravity",{fs:8,w:700,c:"var(--blue)"})+tx(141,222,sig(gs,2)+" N",{a:"end",fs:8,mono:1})+bar(226,BL,"var(--blue)");
  ins+=tx(6,246,"planet's tide",{fs:8,w:700,c:"var(--orange)"})+tx(141,246,sig(gt,2)+" N",{a:"end",fs:8,mono:1})+bar(250,bw,"var(--orange)");
  ins+=ln(bx+BL,224,bx+BL,259,"var(--mu)",.8,null,"2 2");
  ins+=tx(6,271,won?"tide > gravity: the piece lifts off":brk?"fluid moon: it gives way first":"tide < gravity: the piece stays",{fs:8.5,w:700,c:won||brk?"var(--orange)":"var(--ok)"});
  ins+=tx(6,284,"100 km moon"+(q>cap?" · bar capped":""),{fs:7.5,c:"var(--mu)"})}
 const rx=150;
 ins+=tx(rx,209,"tide ÷ self-gravity",{fs:8.5,c:"var(--mu)"})+tx(296,209,sig(q,2),{a:"end",fs:12,w:700,mono:1,c:q>=1?"var(--orange)":null});
 ins+=tx(rx,224,"breaks at (this model)",{fs:8.5,c:"var(--mu)"})+tx(296,224,rigid?"1.00":sig(qOf(1,CF),2),{a:"end",fs:10,w:700,mono:1});
 ins+=tx(rx,240,"moon at "+f(d,2)+" R",{fs:8.5,c:"var(--mu)"})+tx(296,240,(d>=L?"+":"−")+f(Math.abs(d/L-1)*100,0)+" %",{a:"end",fs:10,w:700,mono:1,c:brk?"var(--orange)":"var(--ok)"});
 ins+=tx(rx,256,rigid?"Rigid: breaks only when the tide":"Fluid: it stretches, which grows",{fs:8.5})+tx(rx,268,rigid?"beats self-gravity at the surface.":"the tide, so it breaks at a 0.14 ratio.",{fs:8.5});
 if(brk){const n=lapOrbits(d,Smax);ins+=tx(rx,282,"debris laps itself in ≈ "+sig(n,2)+" orbits",{fs:8.5,w:700,c:"var(--orange)"})}
 /* ---- real examples ---- */
 let tb=ln(4,292,296,292,"var(--line)",1);
 tb+=tx(6,303,"real case",{fs:8,c:"var(--mu)"})+tx(156,303,"where",{a:"end",fs:8,c:"var(--mu)"})+tx(214,303,"fluid limit",{a:"end",fs:8,c:"var(--mu)"})+tx(294,303,"what happens",{a:"end",fs:8,c:"var(--mu)"});
 EX.forEach((e,i)=>{const y=315+11.5*i,wh=e[1]==null?"1.24–2.27 R":f(e[1],e[1]>10?1:2)+" R",lm=e[2]==null?"—":f(CF*Math.cbrt(e[2]),2)+" R";
  tb+=tx(6,y,e[0],{fs:8.5})+tx(156,y,wh,{a:"end",fs:8.5,mono:1})+tx(214,y,lm,{a:"end",fs:8.5,mono:1})+tx(294,y,e[3],{a:"end",fs:8.5})});
 tb+=tx(6,H-3,"R = that planet's radius · ice 917 kg/m³ · sketch, not N-body",{fs:7.5,c:"var(--mu)"});
 /* the moon view always stays in its band (the planet is bigger than the band); the orbit view only when turned (b380) */
 /* Moon view: data-nt, with the scene as the svg's first group, tells the label-tidy layers (v330) not to measure the scene:
    they took the clipped-away planet for a reason to move the header and the panel title. */
 const scene=`${back}${planet}${front}${top}`,cid="cl385r_"+(++CL385);
 const svg=mv?`<svg viewBox="0 0 300 ${H}" data-k3="1" data-nt="1" style="touch-action:pan-y"><g stroke="none" clip-path="url(#${cid})">${scene}</g><defs><clipPath id="${cid}"><rect x="0" y="31" width="300" height="165"/></clipPath></defs>${lab}${hd}${ins}${tb}</svg>`
  :`<svg viewBox="0 0 300 ${H}" data-k3="1" style="touch-action:pan-y">${band([0,31,300,165],`<g stroke="none">${scene}</g>`)}${lab}${hd}${ins}${tb}</svg>`;
 return {svg,lab:{d:f(d,2)+" R",rr:f(rr,2),t:f(t,2)+" orbits"},
  out:{L:f(L,2)+" R; the other model "+f(Lo,2)+" R",w:brk?"inside by "+f((1-d/L)*100,0)+" %":"outside by "+f((d/L-1)*100,0)+" %",
   q:sig(q,3)+" (breaks at "+(rigid?"1.00":sig(qOf(1,CF),3))+")",a:sig(gt,2)+" vs "+sig(gs,2)+" m/s²",e:rigid?"none (rigid)":brk?"broken":sig(eps*100,2)+" % longer toward the planet"}}}
function lapOrbits(d,Sm){const a=d-RM*Sm*.88,b=d+RM*Sm*.88;return 1/Math.abs(Math.pow(d/a,1.5)-Math.pow(d/b,1.5))}

K3.add("x-roche",{t:"The Roche limit",
 hint:"A moon held together only by its own gravity orbits a planet. The planet pulls its near side harder than its far side: that difference, the tide, stretches it. Move the orbit inside the dashed limit and the tide wins: the moon comes apart, and because inner pieces orbit faster than outer ones the debris shears into a ring. A fluid moon breaks at 2.44 R (ρp/ρm)^⅓ (Roche's value; Darwin refined it to 2.455) even though the tide there is only 14 % of its self-gravity, because stretching makes the tide grow. A rigid ball breaks only where the tide equals self-gravity at its surface, 1.26 R (ρp/ρm)^⅓ (no spin). Switch View to Moon to ride along: a loose 1 kg piece sits on the near side with the two pulls on it drawn to one scale, the moon's own gravity (blue) and the planet's tide (orange). Bring the orbit in: the orange arrow grows, passes the blue mark at the rigid limit, and the piece lifts off. Sketch, not N-body: the break-up follows the formula you picked, the stretch of an intact fluid moon is the small-tide estimate, and the pieces then follow circular orbits. The accelerations are for a 100 km moon round a planet of Earth's density.",
 ui:()=>pickc("vw","View",[[0,"Orbit"],[1,"Moon"]],0)+pickc("k","Moon is",[[1,"Rigid (1.26)"],[0,"Fluid (2.44)"]],1)+slider("d","Orbit distance",1.3,4.5,.05,3)+slider("rr","Density ratio ρp/ρm",.5,3,.05,1.5)+slider("t","Time",0,12,.01,0)+PH.ctl(),
 ro:()=>rof([["Roche limit (this model)","L"],["Where the moon is","w"],["Tide ÷ self-gravity at the surface","q"],["Tide vs self-gravity (100 km moon)","a"],["Stretch of the moon","e"]]),
 rate:()=>.25,   /* b385: 4 s an orbit (was 1.3 s: "orbiting too fast to see well") */
 view385:["vw"],
 run:rocheDraw});
/* for checks (tools/dropcheck.py) */
try{DEMOS["x-drop"]._sim=dropSim;DEMOS["x-drop"]._c={g,KS,NC,LC,Y0,EYE,TEND,DT,REC};DEMOS["x-roche"]._sim={lim,qOf,EX,CF,CR,lapOrbits}}catch(e){}
})();
