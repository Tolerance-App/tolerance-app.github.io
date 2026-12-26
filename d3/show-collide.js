/* ===== d3/show-collide.js: showpiece demos (see d3/kit.js, docs/D3.md) =====
   x-pi     Counting collisions gives the digits of π. A 1 kg block sits between a wall and a block of mass base^(2n) kg.
            Exact event-driven simulation (every collision solved in closed form, cached per mass), a time warp that
            slows the burst near the wall, and the "why" plot: speeds scaled by √mass stay on a circle (energy) and
            every hit steps 2θ round it, θ = arctan√(m/M), so the count is the number of steps that fit: about π/θ.
   x-brach  The fastest slide is not the straight line. Four beads race down a straight ramp, a steep-then-flat path,
            a circular arc and the cycloid between the same two points. Times from energy conservation, integrated
            along each curve (exact for each short chord, 2400 chords, cached per L and H). Second mode: the
            tautochrone, beads on a cycloid bowl from different heights all reach the bottom at π√(r/g). */
(function(){
if(typeof K3=="undefined")return;
const g=9.8,PI=Math.PI;
const SUP="⁰¹²³⁴⁵⁶⁷⁸⁹",sup=n=>String(n).split("").map(d=>SUP[+d]).join("");
const f=(x,d)=>{const s=(+x).toFixed(d==null?1:d);return /^-0\.?0*$/.test(s)?s.slice(1):s};
const sig=(x,n)=>{if(!isFinite(x))return "—";const a=Math.abs(x);if(a===0)return "0";const d=Math.max(0,n-1-Math.floor(Math.log10(a)));return (+x).toFixed(d)};
const grp=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
/* b380: with the camera turned (drag on the picture) x-pi's track ran into the "Why π" panel and its wall went behind the
   counter (the label tidy then lifted "small block" into "collisions"). Turned, the scene is clipped to its band: below
   the legend, above the panel, clear of the counter (two rects; the label tidy reads the first). Unturned: as before. */
const turned=()=>{try{const v=K3._p&&K3.VIEW[K3._p];return !!(v&&(v.y||v.p))}catch(e){return false}};
let CL380=0;
const band=(rs,inner)=>{if(!turned())return inner;const id="cl380c_"+(++CL380);
 return `<defs><clipPath id="${id}">${rs.map(r=>`<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`).join("")}</clipPath></defs><g clip-path="url(#${id})">${inner}</g>`};
const MONO="font-family:'JetBrains Mono',monospace;";
const tx=(x,y,s,o)=>{o=o||{};return `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a||"start"}" style="${o.c?`fill:${o.c};`:""}font-size:${o.fs||10}px;${o.mono?MONO:""}${o.w?`font-weight:${o.w};`:""}${o.op!=null?`opacity:${o.op};`:""}stroke:none">${s}</text>`};
/* b385: a ball is one vector circle with a gradient (BALL385, v385.js), not the kit's faceted lit sphere */
const ball=(S,c,r,col,op)=>{if(typeof BALL385=="function")BALL385(S,c,r,col,op);else S.sphere(c,r,{c:col,spec:.7,sh:30,zb:(op&&op.zb)||0},16)};
const bdefs=S=>typeof BALL385=="function"?BALL385.defs(S):"";
const ln=(x1,y1,x2,y2,c,w,o)=>`<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" style="fill:none;stroke:${c};stroke-width:${w||1}${o!=null?`;opacity:${o}`:""}" stroke-linecap="round"/>`;

/* =====================================================================================================
   x-pi
   ===================================================================================================== */
const BASES=[10,4,2],PIC={},TMAX=12,W0=.14,S0=.55,B0=1.25;
/* every collision, exactly: positions are left faces (small block [s, s+w], big block starts at b), wall face x = 0 */
function piSim(base,n){const key=base+"|"+n;if(PIC[key])return PIC[key];
 const M=Math.pow(base,2*n),eps=1e-13;let s=S0,b=B0,v1=0,v2=-1,t=0,top=0;
 const T=[],S=[],B=[],V1=[],V2=[],K=[];
 while(T.length<4e5){let tw=Infinity,tb=Infinity;
  if(v1<-eps)tw=s/-v1;
  if(v1-v2>eps)tb=Math.max(0,b-s-W0)/(v1-v2);
  if(tw==Infinity&&tb==Infinity)break;
  if(tw<tb){t+=tw;b+=v2*tw;s=0;v1=-v1;K.push(0)}
  else{t+=tb;s+=v1*tb;b=s+W0;const a=((1-M)*v1+2*M*v2)/(1+M),c=((M-1)*v2+2*v1)/(1+M);v1=a;v2=c;K.push(1)}
  top=Math.max(top,Math.abs(v1));T.push(t);S.push(s);B.push(b);V1.push(v1);V2.push(v2)}
 const N=T.length,tl=N?T[N-1]:0,bl=N?B[N-1]:B0,vl=N?V2[N-1]:1,tE=tl+Math.min(3,Math.max(.6,(1.62-bl)/Math.max(.15,vl)));
 /* time warp: the slider moves through α·(time) + (1−α)·(collision index), so a dense burst gets slider room */
 const warp=al=>{const U=new Float64Array(N);for(let k=0;k<N;k++)U[k]=al*T[k]/tE+(1-al)*(k+1)/N;return U};
 const th=Math.atan(Math.sqrt(1/M));
 return PIC[key]={M,N,T,S,B,V1,V2,K,tE,top,th,U:[warp(1),warp(.3)]}}
/* slider fraction u → [physical time, collisions so far] */
function u2t(R,U,u){const N=R.N,T=R.T;if(!N)return [u*R.tE,0];
 if(u<U[0])return [T[0]*u/U[0],0];
 if(u>=U[N-1]){const r=Math.min(1,(u-U[N-1])/Math.max(1e-12,1-U[N-1]));return [T[N-1]+r*(R.tE-T[N-1]),N]}
 let lo=0,hi=N-1;while(hi-lo>1){const m=(lo+hi)>>1;if(U[m]<=u)lo=m;else hi=m}
 const r=(u-U[lo])/Math.max(1e-15,U[hi]-U[lo]);return [T[lo]+r*(T[hi]-T[lo]),lo+1]}
const massTxt=(base,n)=>{const M=Math.pow(base,2*n);return base==10?(n<2?grp(M):n==2?"10 000":"10"+sup(2*n)):grp(M)};
/* a small angle as 1.00×10⁻⁴ rad, so the line stays inside the picture */
const thSci=th=>{const [m,e]=th.toExponential(2).split("e");return m+"×10⁻"+sup(-e)+" rad"};
const star=(x,y,k,c)=>{let s="";for(let i=0;i<8;i++){const a=i*PI/4+PI/8,r0=4,r1=4+9*k*(i%2?.7:1);s+=ln(x+r0*Math.cos(a),y+r0*Math.sin(a),x+r1*Math.cos(a),y+r1*Math.sin(a),c,1.6,.35+.65*k)}
 return s+`<circle cx="${f(x)}" cy="${f(y)}" r="${f(2+3*k)}" style="fill:${c};opacity:${f(.25+.6*k,2)};stroke:none"/>`};

function piRun(v){const bi=Math.max(0,Math.min(2,v.b|0)),base=BASES[bi],n=Math.max(0,Math.min(4,v.n|0)),R=piSim(base,n),slow=v.sl!=0;
 const U=R.U[slow?1:0],u=Math.max(0,Math.min(1,(v.t||0)/TMAX)),[t,c]=u2t(R,U,u);
 let s,b,v1,v2;if(!c){s=S0;b=B0-t;v1=0;v2=-1}else{const k=c-1,dt=t-R.T[k];s=R.S[k]+R.V1[k]*dt;b=R.B[k]+R.V2[k]*dt;v1=R.V1[k];v2=R.V2[k]}
 s=Math.max(0,s);b=Math.max(s+W0,b);
 const sB=.16+.07*n,H=310;
 /* ---- 3D scene: wall, polished track, two blocks ---- */
 const S=K3.scene({W:300,H,s:122,at:[.9,.2,0],yaw:-24,pitch:17,d:7,cx:150,cy:118});
 S.ground(0,{x:[-.1,2.2],z:[-.4,.4],step:.25,fill:"s2",fa:.55});
 S.box([1.05,-.03,0],[2.3,.06,.74],{c:"#2b3342",spec:.5,sh:40,zb:-60});
 /* b374: the two guide lines go down in short pieces, so each piece sorts by its own depth and a block hides the line behind it (one long line was painted over the blue block) */
 [-.2,.2].forEach(z=>{for(let i=0;i<44;i++)S.line([i*.05,.002,z],[(i+1)*.05+.004,.002,z],"steel",1.2)});
 S.box([-.07,.26,0],[.14,.52,.8],{c:"concrete",edge:true,zb:-1});
 S.box([-.15,.03,0],[.3,.06,.9],{c:"iron",zb:-2});
 [[.38,-.26],[.38,.26]].forEach(([y,z])=>S.cyl([0,y,z],[.018,y,z],.028,{c:"steel",spec:.6},{n:18}));
 S.shadow([s+W0/2,0,0],W0*.75,W0*.6,.001,.3).shadow([b+sB/2,0,0],sB*.72,sB*.6,.001,.32);
 S.box([s+W0/2,W0/2,0],[W0,W0,W0],{c:"blue",spec:.45,edge:true});
 S.box([b+sB/2,sB/2,0],[sB,sB,sB],{c:"iron",spec:.35,edge:true});
 /* b385: velocity arrows above the blocks (toggle, on by default). One common scale would not do: the small block's
    top speed is √(M/m) times the big block's first speed (100× at M = 10 000 kg). Each arrow is its block's speed × √mass,
    as a share of the big block's first value: exactly the two coordinates of the dot in the plot below (V across, v up),
    so the two arrows trade length while the sum of their squares stays put (energy). At M = m it is plain speed. */
 if(v.vv!=0){const AL=.36,ya=h=>h+.055;
  [[s+W0/2,ya(W0),v1/Math.sqrt(R.M),"v"],[b+sB/2,ya(sB),v2,"V"]].forEach(([xc,yy,q,nm])=>{const dx=AL*Math.max(-1,Math.min(1,q)),p0=S.P([xc,yy,0]);
   if(p0[0]>290)return;   /* the big block has left the picture: no arrow, no stray letter at the edge */
   if(Math.abs(dx)*122<3)S.dot([xc,yy,0],1.8,"orange");else S.arrow([xc,yy,0],[xc+dx,yy,0],"orange",{w:2,head:6});
   S.label([xc,yy,0],nm,{dy:-6,fs:9.5,w:700,c:"orange"})})}   /* the letter sits over its own block, at the arrow's tail */
 /* labels: mass tags as a legend, the counter top right */
 let x2=tx(6,15,"■",{c:"var(--blue)",fs:11})+tx(17,15,"m = 1 kg",{fs:10,w:700})+tx(76,15,"■",{c:K3.css("iron"),fs:11})+tx(87,15,"M = "+massTxt(base,n)+" kg",{fs:10,w:700});
 x2+=tx(6,29,"block sizes not to scale · no friction",{fs:8.5,c:"var(--mu)"});
 if(v.vv!=0)x2+=tx(6,41,"arrows: speed × √mass (the plot's V and v)",{fs:8.5,c:"var(--orange)"});
 x2+=tx(294,46,grp(c),{a:"end",fs:30,w:700,mono:1,c:c==R.N&&t>R.T[R.N-1]?"var(--ok)":"currentColor"})+tx(294,60,"collisions",{a:"end",fs:9.5,c:"var(--mu)"});
 x2+=tx(294,73,"small block: "+sig(Math.abs(v1),3)+" m/s",{a:"end",fs:9,mono:1,c:"var(--mu)"});
 /* click flash at the latest hits */
 const win=slow?.006:.004;
 for(let j=c-1,seen={};j>=0&&j>=c-2;j--){const ty=R.K[j];if(seen[ty])continue;seen[ty]=1;const U0=U[j],age=u-U0;if(age>win||age<0)continue;
  const k=1-age/win,p=S.P(ty?[R.S[j]+W0,W0*.55,W0*.5]:[0,W0*.55,W0*.5]);x2+=star(p[0],p[1],k,ty?"#ffb347":"#ffd166")}
 /* ---- the why panel: phase plot ---- */
 const cx=56,cy=247,Rr=45,X=v2,Y=v1/Math.sqrt(R.M),Px=x=>cx+Rr*x,Py=y=>cy-Rr*y;
 let p=ln(4,186,296,186,"var(--line)",1);
 p+=ln(cx-Rr-6,cy,cx+Rr+6,cy,"var(--mu)",.8,.5)+ln(cx,cy-Rr-6,cx,cy+Rr+6,"var(--mu)",.8,.5);
 p+=`<circle cx="${cx}" cy="${cy}" r="${Rr}" style="fill:none;stroke:var(--mu);stroke-width:1"/>`;
 const th=R.th,wx=Px(Math.cos(th)),wy=Py(Math.sin(th));
 p+=`<path d="M${cx} ${cy}L${f(Px(1))} ${cy}A${Rr} ${Rr} 0 0 0 ${f(wx,2)} ${f(wy,2)}Z" style="fill:var(--ok);fill-opacity:.4;stroke:var(--ok);stroke-width:${th<.05?1.4:.8}"/>`;
 if(PI/th<40)for(let k=0;k*2*th<PI+1e-9;k++)[1,-1].forEach(sg=>{const a=PI-sg*2*k*th;p+=ln(Px(.92*Math.cos(a)),Py(.92*Math.sin(a)),Px(1.08*Math.cos(a)),Py(1.08*Math.sin(a)),"var(--mu)",1)});
 /* swept angle so far (both halves) */
 const ph=Math.abs(Math.atan2(Y,X));
 if(PI-ph>1e-4)[1,-1].forEach(sg=>{const ex=Px(Math.cos(ph)),ey=Py(sg*Math.sin(ph));p+=`<path d="M${Px(-1)} ${cy}A${Rr} ${Rr} 0 0 ${sg>0?1:0} ${f(ex,2)} ${f(ey,2)}" style="fill:none;stroke:var(--blue);stroke-width:3;opacity:.85" stroke-linecap="round"/>`});
 /* the zig-zag: the last 200 hits */
 const k0=Math.max(0,c-200);
 /* b397: the hits before those 200 are chords packed so tight they fill the disk from V = -1 to the first drawn hit: drawn as that filled segment (at M = 10^8 the last 200 alone span 2 px and read as one line) */
 if(k0>0){const xk=Math.max(-1,Math.min(1,R.V2[k0])),yk=Math.sqrt(Math.max(0,1-xk*xk));p+=`<path d="M${f(Px(xk),2)} ${f(Py(yk),2)}A${Rr} ${Rr} 0 ${xk>0?1:0} 0 ${f(Px(xk),2)} ${f(Py(-yk),2)}Z" style="fill:var(--orange);fill-opacity:.55;stroke:none"/>`}let d=k0==0?`M${f(Px(-1),2)} ${cy}`:"";
 for(let k=k0;k<c;k++){const xx=Px(R.V2[k]),yy=Py(R.V1[k]/Math.sqrt(R.M));d+=(d?"L":"M")+f(xx,2)+" "+f(yy,2)}
 if(d.length>12)p+=`<path d="${d}" style="fill:none;stroke:var(--orange);stroke-width:${c>60?.7:1.2};opacity:.9" stroke-linejoin="round"/>`;
 p+=`<circle cx="${f(Px(-1))}" cy="${cy}" r="2.6" style="fill:var(--mu);stroke:none"/>`;
 p+=`<circle cx="${f(Px(X),2)}" cy="${f(Py(Y),2)}" r="3.8" style="fill:var(--orange);stroke:var(--s1);stroke-width:1.2"/>`;
 p+=tx(cx+Rr+8,cy+4,"V",{fs:9.5,w:700,c:"var(--mu)"})+tx(cx+4,cy-Rr-4,"v",{fs:9.5,w:700,c:"var(--mu)"});
 const L0=132,ly=201,lh=13.4,pi_th=PI/th;
 p+=tx(L0,ly,"Why π? Speeds × √mass:",{fs:10,w:700})+
  tx(L0,ly+lh,"energy keeps the dot on the circle",{fs:9})+
  tx(L0,ly+2*lh,"each hit: next dot, 2θ further round",{fs:9})+
  tx(L0,ly+3*lh,"θ = arctan√(m/M) = "+(th>.01?f(th*180/PI,2)+"°":th>.005?sig(th,3)+" rad":thSci(th)),{fs:th>.005?9:8.2,mono:1})+
  tx(L0,ly+4*lh,"hits stop in the green wedge",{fs:9})+
  tx(L0,ly+5*lh,"2π ÷ 2θ = π/θ = "+(pi_th<1e4?f(pi_th,2):f(pi_th,1)),{fs:9,mono:1})+
  tx(L0,ly+6*lh,"→ "+grp(R.N)+(base==10?" hits":" = "+R.N.toString(base)+" in base "+base),{fs:10,w:700,mono:1,c:"var(--blue)"});
  /* turned, the counter's two lines stay where they are (the label tidy took the clipped wall behind them for a reason to move) */
 try{if(typeof PIN257=="object"){if(turned())PIN257["x-pi"]=["collisions","small block"];else delete PIN257["x-pi"]}}catch(e){}
 const svg=`<svg viewBox="0 0 300 ${H}" data-k3="1" style="touch-action:pan-y">${band([[0,80,300,106],[0,35,176,45]],S.body())}${x2}${p}</svg>`;
 const tot=base==10?grp(R.N):grp(R.N)+" (base "+base+": "+R.N.toString(base)+")";
 return {svg,lab:{n:"M = "+massTxt(base,n)+" kg",t:sig(t,3)+" s"},
  out:{c:grp(c),tot,mr:grp(R.M)+" (√ = "+grp(Math.round(Math.sqrt(R.M)))+")",th:sig(th,4)+" rad",pt:sig(pi_th,7)}}}

K3.add("x-pi",{t:"Counting collisions gives π",
 hint:"Play it and count the clicks. With M = 1, 100, 10 000 or 1 000 000 kg the count is 3, 31, 314, 3141: the digits of π. Slow motion stretches the burst near the wall. Why: in the plot the speeds are scaled by √mass, so kinetic energy keeps the dot on a circle, and each hit moves it 2θ further round, θ = arctan√(m/M). Hits stop when the dot reaches the green wedge, after about π/θ hits. Try base 4: the counts are π written in base 4 (3.021…). The orange arrows on the blocks are those same two scaled speeds, so they are the dot's two coordinates. Assumes perfectly elastic hits, no friction and point-like contact; block sizes are not to scale.",
 ui:()=>pickc("b","Count in base",[[0,"10"],[1,"4"],[2,"2"]],0)+slider("n","Big block's mass",0,4,1,2)+pickc("sl","Slow motion near the wall",[[1,"On"],[0,"Off"]],1)+pickc("vv","Velocity arrows",[[1,"On"],[0,"Off"]],1)+slider("t","Time",0,TMAX,.001,0)+PH.ctl(),
 view385:["vv"],
 ro:()=>rof([["Collisions so far","c"],["Total for this mass","tot"],["Mass ratio M/m","mr"],["θ = arctan√(m/M)","th"],["π/θ","pt"]]),
 run:piRun});

/* =====================================================================================================
   x-brach
   ===================================================================================================== */
const BRC={},NB=2400,NAMES=["Straight ramp","Steep, then flat","Circle arc","Cycloid"],SHORT=["straight","steep-then-flat","circle","cycloid"];
const COLS=["steel","orange","#3fb97a","blue"];
/* a track from samples fn(u), u 0..1; time per chord is exact for uniform acceleration along it: dt = 2ds/(v0+v1) */
function track(fn){const X=new Float64Array(NB+1),Y=new Float64Array(NB+1),Tm=new Float64Array(NB+1),Sa=new Float64Array(NB+1);let ymin=0;
 for(let i=0;i<=NB;i++){const p=fn(i/NB);X[i]=p[0];Y[i]=p[1];ymin=Math.min(ymin,p[1])}
 for(let i=1;i<=NB;i++){const ds=Math.hypot(X[i]-X[i-1],Y[i]-Y[i-1]),va=Math.sqrt(2*g*Math.max(0,-Y[i-1])),vb=Math.sqrt(2*g*Math.max(0,-Y[i]));
  Sa[i]=Sa[i-1]+ds;Tm[i]=Tm[i-1]+(va+vb>0?2*ds/(va+vb):0)}
 /* 40 display points evenly spaced by arc length */
 const D=[],L=Sa[NB];let j=0;for(let k=0;k<=40;k++){const sv=L*k/40;while(j<NB-1&&Sa[j+1]<sv)j++;const r=(sv-Sa[j])/Math.max(1e-12,Sa[j+1]-Sa[j]);D.push([X[j]+r*(X[j+1]-X[j]),Y[j]+r*(Y[j+1]-Y[j])])}
 return {X,Y,Tm,Sa,t:Tm[NB],len:L,ymin,D}}
/* position at time t: uniform acceleration inside the chord */
function at(tr,t){const {X,Y,Tm}=tr;if(t>=tr.t)return {x:X[NB],y:Y[NB],tx:X[NB]-X[NB-1],ty:Y[NB]-Y[NB-1],done:1};
 let lo=0,hi=NB;while(hi-lo>1){const m=(lo+hi)>>1;if(Tm[m]<=t)lo=m;else hi=m}
 const ds=Math.hypot(X[hi]-X[lo],Y[hi]-Y[lo]),va=Math.sqrt(2*g*Math.max(0,-Y[lo])),a=g*(Y[lo]-Y[hi])/Math.max(1e-12,ds),tt=t-Tm[lo],sv=va*tt+.5*a*tt*tt,r=Math.max(0,Math.min(1,sv/Math.max(1e-12,ds)));
 return {x:X[lo]+r*(X[hi]-X[lo]),y:Y[lo]+r*(Y[hi]-Y[lo]),tx:X[hi]-X[lo],ty:Y[hi]-Y[lo]}}
function cycPhi(q){let a=1e-7,b=2*PI-1e-7;for(let i=0;i<200;i++){const m=(a+b)/2;if((m-Math.sin(m))/(1-Math.cos(m))<q)a=m;else b=m}return (a+b)/2}
function brSim(L,H){const key=L+"|"+H;if(BRC[key])return BRC[key];
 const kx=.2*L,R=(L*L+H*H)/(2*L),aB=Math.atan2(H,R-L),pB=cycPhi(L/H),r=H/(1-Math.cos(pB));
 const tr=[track(u=>{const q=u*u;return [q*L,-q*H]}),
  track(u=>{if(u<=.5){const q=(u/.5)*(u/.5);return [q*kx,-q*H]}const q=(u-.5)/.5;return [kx+q*(L-kx),-H]}),
  track(u=>{const a=aB*u*u;return [R-R*Math.cos(a),-R*Math.sin(a)]}),
  track(u=>{const p=pB*u*u;return [r*(p-Math.sin(p)),-r*(1-Math.cos(p))]})];
 const exact=[2*Math.hypot(L,H)/Math.sqrt(2*g*H),2*Math.hypot(kx,H)/Math.sqrt(2*g*H)+(L-kx)/Math.sqrt(2*g*H),null,pB*Math.sqrt(r/g)];
 const order=[0,1,2,3].sort((a,b)=>tr[a].t-tr[b].t);
 return BRC[key]={tr,exact,order,pB,r,dip:Math.max(0,-H-tr[3].ymin),depth:-Math.min(...tr.map(q=>q.ymin))}}
/* tautochrone: bowl x = r(φ − sinφ) − πr, y = −r(1 − cosφ); arc length from the bottom s = 4r cos(φ/2), SHM with ω = √(g/4r).
   Height above the bottom h = s²/(8r). The sliders: L = the bowl's half-width πr (so r = L/π and the time π√(r/g) changes),
   H = how high the top bead starts, as a share of the bowl's depth 2r (H/1.5: the top of the slider is the rim), so no
   part of the slider is dead; the other three start at ¾, ½ and ¼ of that. */
const TAU_F=[1,.75,.5,.25];
function tauPt(r,s){const q=Math.max(-1,Math.min(1,s/(4*r))),p=q>=0?2*Math.acos(q):2*PI-2*Math.acos(-q);return [r*(p-Math.sin(p))-PI*r,-r*(1-Math.cos(p)),p]}
const ORD=["1st","2nd","3rd","4th"],pct=x=>f(x*100,x<.0995?1:0);
const dotc=(x,y,c)=>`<circle cx="${f(x)}" cy="${f(y)}" r="3.6" style="fill:${K3.css(c)};stroke:none"/>`;
const bar=(x,y,w,c,o)=>w>.2?`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="4" rx="2" style="fill:${c};opacity:${o};stroke:none"/>`:"";

function brRun(v){const tau=v.mode==1,L=v.L,H=v.H,t=v.t||0,VH=298;
 const yaw=-14,pitch=15;let sp,box,tracks,beads=[],dip=0,info;
 if(!tau){const B=brSim(L,H);sp=Math.max(L,B.depth);tracks=B.tr.map(q=>q.D);
  B.tr.forEach((q,i)=>{const a=at(q,t);beads.push(Object.assign(a,{done:t>=q.t}))});
  dip=B.dip;info=B;
  box=[[-.11*sp,L+.07*sp],[-B.depth-.14*sp,.09*sp]]}
 else{const r=L/PI,dep=2*r,hT=dep*H/1.5,TB=PI*Math.sqrt(r/g),w=Math.sqrt(g/(4*r)),Bv=L+.2*(3-L);sp=2*Bv;
  /* the camera zooms in on a small bowl (at one fixed scale a 0.5 m bowl would be 50 px wide), but less than the bowl shrinks: the 0.5 m floor squares show the real size (b378: zoom .3 -> .2, the 0.5 m bowl filled only 40 % of the width, now 50 %) */
  const D=[];for(let k=0;k<=40;k++){const p=2*PI*k/40;D.push([r*(p-Math.sin(p))-PI*r,-r*(1-Math.cos(p))])}
  tracks=[D,D,D,D];
  TAU_F.forEach(fr=>{const h0=hT*fr,s0=Math.min(4*r,Math.sqrt(8*r*h0)),s=s0*Math.cos(w*t),q=tauPt(r,s),q2=tauPt(r,s0*Math.cos(w*t+1e-3)),p0=tauPt(r,s0);
   beads.push({x:q[0],y:q[1],tx:q2[0]-q[0]||1e-9,ty:q2[1]-q[1],done:t>=TB-1e-9,h0,s0,x0:-p0[0],y0:p0[1]})});
  beads.forEach(b=>{if(b.tx<0){b.tx=-b.tx;b.ty=-b.ty}});
  info={TB,r,dep,hT,n:Math.floor((t/TB+1)/2+1e-9)};box=[[-Bv-.06*sp,Bv+.06*sp],[-dep-.1*sp,.06*sp]]}
 const dz=.13*sp,zs=[-1.5,-.5,.5,1.5].map(k=>k*dz),wR=.075*sp,rb=tau?Math.min(.04*sp,.3*info.r):.04*sp,yF=box[1][0];
 /* fit: project the box with a unit scene, then scale it into the picture area */
 const Q=K3.scene({W:300,H:VH,s:1,cx:0,cy:0,d:0,yaw,pitch});let qx=[1e9,-1e9],qy=[1e9,-1e9];
 for(const x of box[0])for(const y of box[1])for(const z of [-2.2*dz,2.2*dz]){const q=Q.P([x,y,z]);qx=[Math.min(qx[0],q[0]),Math.max(qx[1],q[0])];qy=[Math.min(qy[0],q[1]),Math.max(qy[1],q[1])]}
 const sc=Math.min(284/(qx[1]-qx[0]),(tau?160:168)/(qy[1]-qy[0]));
 const S=K3.scene({W:300,H:VH,s:sc,d:0,yaw,pitch,cx:150-sc*(qx[0]+qx[1])/2,cy:(tau?118:113)-sc*(qy[0]+qy[1])/2});
 S.ground(yF,{x:[box[0][0],box[0][1]],z:[-2.3*dz,2.3*dz],step:tau?.5:sp/6,fill:"s2",fa:.5});
 /* backboard behind the lanes, start block, finish gate */
 const bz=-2.3*dz,bx0=box[0][0],bx1=box[0][1],yT=box[1][1]-.02*sp;
 S.poly([[bx0,yF,bz],[bx1,yF,bz],[bx1,yT,bz],[bx0,yT,bz]],{c:"s2",flat:true,zb:-50});
 if(!tau){S.box([-.06*sp,(yF+.03*sp)/2,0],[.07*sp,.03*sp-yF,4.4*dz],{c:"wood",edge:true,zb:-2});
  S.poly([[L,yF,-2.1*dz],[L,yF,2.1*dz],[L,-H+.2*sp,2.1*dz],[L,-H+.2*sp,-2.1*dz]],{c:"white",a:.16,flat:true,zb:-3});
  S.box([L,-H+.2*sp,0],[.02*sp,.02*sp,4.3*dz],{c:"white",zb:-3});S.label([L,-H+.2*sp,-2.2*dz],"finish",{dy:-7,fs:9,c:"mu"})}
 else S.poly([[0,yF,-2.1*dz],[0,yF,2.1*dz],[0,yT,2.1*dz],[0,yT,-2.1*dz]],{c:"white",a:.12,flat:true,zb:-3});
 /* tracks: a lit ribbon per lane, coloured edge on the near side */
 tracks.forEach((D,i)=>{const z=zs[i],col=tau?"steel":COLS[i],K=D.length-1;
  S.surf((u,w)=>{const k=Math.min(K-1,Math.floor(u*K)),r=u*K-k,p=[D[k][0]+r*(D[k+1][0]-D[k][0]),D[k][1]+r*(D[k+1][1]-D[k][1])];return [p[0],p[1],z+(w-.5)*wR]},K,1,{c:K3.mix(col,"#1d2027",.45),spec:.3,zb:-.02*sp});
  S.path(D.map(p=>[p[0],p[1],z+wR/2]),col,tau?1.2:1.6,0,{zb:-.01*sp})});
 /* bowl: each bead's start level, across to the same height on the far side */
 /* b378: from the bead's right edge (2 bead radii in), not its centre: the line was painted over the bead it starts in */
 if(tau)beads.forEach((b,i)=>{if(b.x0>.02*sp&&b.x0>2*rb)S.line([-b.x0+2*rb,b.y0,zs[i]],[b.x0,b.y0,zs[i]],COLS[i],.8,"2 3")});
 /* beads riding on the ribbon, shadows on the floor */
 beads.forEach((b,i)=>{const L2=Math.hypot(b.tx,b.ty)||1,nx=-b.ty/L2,ny=b.tx/L2,c=[b.x+nx*rb,b.y+ny*rb,zs[i]];
  S.shadow([c[0],yF,c[2]],rb*1.2,rb*.9,yF+.001,.28);
  ball(S,c,rb,COLS[i],{zb:.04*sp})});
 /* ---- 2D overlay: clock, results table, notes ---- */
 const hd=(x,y,s,a)=>tx(x,y,s,{a:a||"end",fs:8,c:"var(--mu)"}),num=(x,y,s,o)=>tx(x,y,s,Object.assign({a:"end",fs:9.5,mono:1},o||{}));
 let x2=tx(6,17,"t = "+f(t,3)+" s",{fs:14,w:700,mono:1})+tx(108,17,"shown at half speed",{fs:8.5,c:"var(--mu)"});
 x2+=ln(4,205,296,205,"var(--line)",1);
 const ry=i=>231+13*i;
 if(!tau){const B=info,tw=B.tr[B.order[0]].t,tm=B.tr[B.order[3]].t;
  x2+=hd(17,218,"track","start")+hd(208,218,"time")+hd(258,218,"slower by")+hd(294,218,"place");
  B.tr.forEach((q,i)=>{const y=ry(i),fin=t>=q.t,pl=B.order.indexOf(i),win=pl==0,o=fin?null:.6;
   x2+=dotc(10,y-3.3,COLS[i])+tx(17,y,NAMES[i],{fs:9.5});
   x2+=bar(100,y-5.3,62*q.t/tm,"var(--mu)",.22)+bar(100,y-5.3,62*Math.min(t,q.t)/tm,fin&&win?"var(--ok)":"var(--mu)",.85);
   x2+=num(208,y,sig(q.t,3)+" s",{w:700,op:o,c:fin&&win?"var(--ok)":null})+num(258,y,win?"fastest":"+"+pct(q.t/tw-1)+" %",{op:o,c:fin&&win?"var(--ok)":null})
    +num(294,y,fin?ORD[pl]:"…",{w:700,c:fin?(win?"var(--ok)":null):"var(--mu)"})});
  x2+=tx(6,283,dip>.002*sp?"The cycloid dips "+sig(dip,2)+" m below the finish, and still wins.":"Shortest path ≠ fastest: drop steeply first to gain speed.",{fs:9,w:700,c:"var(--blue)"});
  x2+=tx(6,294,"no friction · start at rest · g = 9.8 m/s² · speed kept round the kink",{fs:8.5,c:"var(--mu)"})}
 else{const I=info;
  x2+=tx(294,17,"floor squares 0.5 m",{a:"end",fs:8.5,c:"var(--mu)"});
  x2+=tx(6,30,"bowl half-width "+sig(L,3)+" m · top bead starts "+sig(I.hT,3)+" m up ("+f(100*I.hT/I.dep,0)+" % of depth)",{fs:8.5,c:"var(--mu)"});
  x2+=hd(76,218,"start height")+hd(146,218,"path length")+hd(222,218,"average speed")+hd(294,218,"time to bottom");
  beads.forEach((b,i)=>{const y=ry(i);
   x2+=dotc(10,y-3.3,COLS[i])+num(76,y,sig(b.h0,3)+" m")+num(146,y,sig(b.s0,3)+" m")+num(222,y,sig(b.s0/I.TB,3)+" m/s")
    +num(294,y,sig(I.TB,3)+" s",{w:700,c:b.done?"var(--ok)":null})});
  x2+=tx(6,283,"Higher start: longer path, but faster. Same time for all.",{fs:9,w:700,c:"var(--blue)"});
  x2+=tx(6,294,"T = π√(r/g), r = L/π = "+sig(I.r,3)+" m · no friction · g = 9.8 m/s²",{fs:8.5,c:"var(--mu)"})}
 const svg=`<svg viewBox="0 0 300 ${VH}" data-k3="1" style="touch-action:pan-y">${S.body()}${bdefs(S)}${x2}</svg>`;
 let out;
 if(!tau){const B=info,o=B.order,w=o[0],l=o[3];out={ord:o.map(i=>SHORT[i]).join(", "),w:NAMES[w]+", "+sig(B.tr[w].t,3)+" s",
   sl:NAMES[l]+", "+sig(B.tr[l].t,3)+" s (+"+pct(B.tr[l].t/B.tr[w].t-1)+" %)",r:sig(B.r,3)+" m"+(dip>1e-4?", dips "+sig(dip,3)+" m below the finish":"")}}
 else{const I=info;out={ord:"all four together"+(I.n>1?", "+I.n+" times so far":""),w:"all four, "+sig(I.TB,3)+" s = π√(r/g)",
   sl:"none: same time from every height",r:sig(I.r,3)+" m = L/π, bowl "+sig(I.dep,3)+" m deep"}}
 return {svg,lab:{L:f(L,2)+" m",H:tau?sig(info.hT,3)+" m":f(H,2)+" m",t:f(t,3)+" s"},out}}

K3.add("x-brach",{t:"The fastest slide isn't the straight line",
 hint:"Four beads start together at rest and slide without friction to the same finish. The straight ramp is the shortest path, but the cycloid always wins: it drops steeply first, so the bead is fast for most of the trip. Make the run long and shallow: the cycloid dips below the finish and still wins. Then try the same-time bowl: on a cycloid every bead reaches the bottom in π√(r/g), whatever height it starts from. There the distance slider sets the bowl's half-width (a wider bowl is slower) and the drop slider sets how high the top bead starts (the top of the slider is the rim). Assumes no friction, no rolling, and beads keep their speed round the kink.",
 ui:()=>pickc("mode","Show",[[0,"Race"],[1,"Same-time bowl"]],0)+slider("L","Horizontal distance",.5,3,.05,1.5)+slider("H","Drop",.3,1.5,.05,1)+slider("t","Time",0,3,.001,0)+PH.ctl(),
 ro:()=>rof([["Finish order","ord"],["Fastest","w"],["Slowest","sl"],["Cycloid's rolling-circle radius r","r"]]),
 rate(v){if(v.mode==1)return .5;const B=brSim(v.L,v.H);return (v.t||0)>Math.max(...B.tr.map(q=>q.t))+.25?6:.5},
 run:brRun});
/* for checks: the cached simulations */
try{DEMOS["x-pi"]._sim=piSim;DEMOS["x-brach"]._sim=brSim}catch(e){}
})();
