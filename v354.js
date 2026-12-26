/* ===== v354 (2026-12-15): gear labs turn on the iPhone =====
   Seth, phone, TestFlight 1.0.2 (53), with a screen recording: "The demos still don't move for the gears. Why. Fix this asap.
   Do not break any more code." and "My reduce motion is off".
   Cause: the line-picture gears (d3/demos-mech.js: gears180p, gears180s, gears180h, gears) turn as a flipbook: a few <g>
   frames, each with <animate attributeName="display" calcMode="discrete">. Desktop Chrome and desktop WebKit switch the
   frames; the iPhone does not repaint them, so the first frame stays (other SMIL, like the bevel teeth's `d`, does run there).
   Fix: this layer takes those flipbooks over. It reads each frame's own values / keyTimes / dur, removes that <animate>,
   and sets the frame's display attribute from the picture's own SMIL clock. Same frames, same speed, same order; nothing else is touched.
   With Reduce Motion on it does nothing (the pictures already draw one still frame then).
   No st fields, no storage. */
try{FB.ver="b354"}catch(e){}

const FB354={live:null,on:[],t:0};
function fbAdopt354(){try{const L=FB354.live||(FB354.live=document.getElementsByTagName("animate"));if(!L.length)return;
 const take=[];for(let i=0;i<L.length;i++){const a=L[i];if(a.getAttribute("attributeName")=="display"&&a.getAttribute("calcMode")=="discrete")take.push(a)}
 for(const a of take){const g=a.parentNode;if(!g||!g.setAttribute)continue;
  const vals=(a.getAttribute("values")||"").split(";").map(s=>s.trim()),kt=(a.getAttribute("keyTimes")||"").split(";").map(Number),dur=parseFloat(a.getAttribute("dur"));
  if(!(dur>0)||vals.length<2||kt.length!=vals.length||kt.some(x=>!isFinite(x)))continue;   /* not a shape we know: leave it alone */
  a.remove();FB354.on.push({g,vals,kt,dur,cur:null})}}catch(e){}}
function fbTick354(){try{if(document.hidden)return;
 try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){}
 fbAdopt354();const A=FB354.on;if(!A.length)return;
 const now=performance.now()/1000;let w=0;
 for(let i=0;i<A.length;i++){const o=A[i];if(!o.g.isConnected)continue;A[w++]=o;
  let t=now;try{const sv=o.g.ownerSVGElement;if(!o.wall&&sv&&sv.getCurrentTime){const c=sv.getCurrentTime();if(isFinite(c)&&c>=0){t=c;   /* the picture's own clock, so marks that still ride on SMIL stay in step */
    if(c!==o.c0){o.c0=c;o.n0=now}else if(now-o.n0>.3)o.wall=1}}}catch(e){}   /* that clock is not running: use the wall clock from here on */
  if(o.wall)t=now;
  const p=(t%o.dur)/o.dur;let k=0;for(let j=0;j<o.kt.length;j++)if(o.kt[j]<=p)k=j;
  const v=o.vals[k];if(v!==o.cur){o.cur=v;o.g.setAttribute("display",v)}}
 A.length=w}catch(e){}}
try{FB354.t=setInterval(fbTick354,33)}catch(e){}

try{NEWS.unshift({d:"2026-12-15",t:["Gear labs turn on the iPhone again (spur gears, gear ratio, helical, gear train)."]})}catch(e){}
try{TF48.unshift({b:"b354",k:"gears354",t:"Gears turn on the iPhone",c:"Lab, Mechanical: Parts of a spur gear, then Gear ratio, speed and torque, then Helical and herringbone gears. In each, both gears turn steadily and the teeth mesh. Change a slider: they keep turning.",go:["lab","gears180p"]})}catch(e){}
