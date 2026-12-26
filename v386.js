/* ===== v386 (2026-12-22): crisp round shapes in every lab =====
   Seth, iPhone (3x screen): "The balls are so pixelated… get away from this weird pixelated look for anything circular."
   Found by tools/roundcheck.py (every lab, every slider end and picker option, every lesson and question picture, at
   393 x 852 css px, deviceScaleFactor 3). The root fixes are in d3/kit.js (b386 notes there): side counts for the
   phone's device pixels, smooth balls, arcs drawn as curves, extra points on round outlines. This layer fixes the old
   2D pictures the kit does not draw, by wrapping, and the one canvas that was capped below the phone's pixels.
   Display only: no st fields, no Firestore paths, no lesson or question change.
   1. Rocket nozzle lab (v177): its two canvases were sized at devicePixelRatio capped at 2, so on a 3x iPhone the walls
      and particles were drawn at two thirds of the screen's pixels and scaled up. Now capped at 3, as the kit is.
   2. Old 2D pictures whose curves are chords (c3plane surface lines, the von Mises ellipse in mo-failure, the wavy
      surface in x:gdt-form-1): a run of 3+ corners that turn evenly one way (2 to 50 degrees each) becomes one smooth
      curve through the same points (Catmull-Rom as cubic Beziers). Sharp corners (the Tresca hexagon) stay sharp.
      Only pictures with no SMIL, so no morph changes its point count. */
try{NEWS.unshift({d:"2026-12-22",t:["Round things in the labs are drawn round and smooth on sharp phone screens: balls, wheels, shafts, arcs and curves."]})}catch(e){}

/* ---------- 1. nozzle canvases at the screen's pixels (cap 3) ---------- */
try{nzSize177=function(cv){const d=Math.min(3,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return false;
 if(cv.width!=Math.round(w*d)||cv.height!=Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}const c=cv.getContext("2d");c.setTransform(d,0,0,d,0,0);return c}}catch(e){}

/* ---------- 2. smooth the chord curves of a few old 2D pictures ---------- */
/* the run test of d3/kit.js arcSegs (and tools/roundcheck.js): 3+ corners turning one way evenly, 2 to 50 degrees */
function arcSegs386(T,L,N,closed){const M=closed?N:N-1,cv=new Array(M).fill(false),w=i=>((i%M)+M)%M;
 for(let s=0;s<N;s++){const t0=T[s];if(t0==null||Math.abs(t0)<.035||Math.abs(t0)>.873)continue;const ref=closed?L[w(s-1)]:L[s-1];if(!(ref>.05))continue;
  let c=0;while(c<N){const v=closed?(s+c)%N:s+c,t=T[v];if(t==null||Math.sign(t)!=Math.sign(t0)||Math.abs(t-t0)>.4*Math.abs(t0)+.0175)break;
   const l=closed?L[w(v)]:L[v];if(!(l>=.6*ref&&l<=1.67*ref))break;c++}
  if(c>=3)for(let j=-1;j<c;j++){const k=closed?w(s+j):s+j;if(k>=0&&k<M)cv[k]=true}}
 return {cv}}
/* P = [[x,y],…] -> path data; closed: the last point joins the first (the run may wrap round) */
function pd386(P,closed){P=P.filter((p,i)=>!i||Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>.01);const N=P.length,F=x=>String(Math.round(x*10)/10),g=i=>P[((i%N)+N)%N],M=closed?N:N-1;
 const lin=()=>"M"+P.map(p=>F(p[0])+" "+F(p[1])).join("L")+(closed?"Z":"");if(N<5)return lin();
 const L=[],T=[];for(let i=0;i<M;i++){const a=g(i),b=g(i+1);L[i]=Math.hypot(b[0]-a[0],b[1]-a[1])}
 for(let i=closed?0:1;i<(closed?N:N-1);i++){const a=g(i-1),b=g(i),c=g(i+1),ax=b[0]-a[0],ay=b[1]-a[1],bx=c[0]-b[0],by=c[1]-b[1];T[i]=Math.atan2(ax*by-ay*bx,ax*bx+ay*by)}
 const {cv}=arcSegs386(T,L,N,closed);
 if(!cv.some(x=>x))return null;
 let d="M"+F(P[0][0])+" "+F(P[0][1]);
 for(let i=0;i<M;i++){const a=g(i),b=g(i+1);if(!cv[i]){d+=(closed&&i==M-1?"":"L"+F(b[0])+" "+F(b[1]));continue}
  const pv=cv[((i-1)%M+M)%M]&&(closed||i>0),nv=cv[(i+1)%M]&&(closed||i+1<M),p0=pv?g(i-1):a,p3=nv?g(i+2):b;
  d+="C"+F(a[0]+(b[0]-p0[0])/6)+" "+F(a[1]+(b[1]-p0[1])/6)+" "+F(b[0]-(p3[0]-a[0])/6)+" "+F(b[1]-(p3[1]-a[1])/6)+" "+F(b[0])+" "+F(b[1])}
 return d+(closed?"Z":"")}
/* every <path d> made only of absolute M / L (and Z) is re-drawn through pd386 */
function smooth386(svg){if(typeof svg!="string"||/<animate|<set\b/.test(svg))return svg;
 return svg.replace(/(<path\b[^>]*?\sd=")([^"]*)(")/g,(m,a,d,b)=>{if(!/^[\sMLZ\d.,eE+-]*$/.test(d)||!/L/.test(d))return m;
  const subs=d.split(/(?=M)/).filter(s=>s.trim());let out="",any=false;
  for(const s of subs){const closed=/Z\s*$/.test(s),nums=(s.match(/-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi)||[]).map(Number),P=[];
   for(let k=0;k+1<nums.length;k+=2)P.push([nums[k],nums[k+1]]);
   if(closed&&P.length>2&&Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1])<.01)P.pop();
   const r=P.length>=5?pd386(P,closed):null;if(r){out+=r;any=true}else out+=s}
  return any?a+out+b:m})}
const IDS386=["c3plane","mo-failure","x:gdt-form-1"];
function wrap386(){try{for(const id of IDS386){const D=DEMOS[id];if(!D||typeof D.run!="function"||D.run.s386)continue;const r0=D.run;
  D.run=function(){const r=r0.apply(this,arguments);try{if(r&&typeof r.svg=="string")r.svg=smooth386(r.svg)}catch(e){}return r};
  Object.keys(r0).forEach(k=>{D.run[k]=r0[k]});D.run.s386=1}}catch(e){}}
/* the mom module and the x: pictures can register after this file runs: wrap when a picture is drawn */
try{const _md386=mountDemo;mountDemo=function(){wrap386();return _md386.apply(this,arguments)}}catch(e){}
try{const _fg386=figSVG17;figSVG17=function(){wrap386();return _fg386.apply(this,arguments)}}catch(e){}
try{wrap386()}catch(e){}
