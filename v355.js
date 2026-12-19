/* ===== v355 (2026-12-16): gear flipbooks driven by CSS animation, plus an owner-only readout =====
   Seth, on his iPhone, TestFlight 1.0.2 (54), Settings shows b354, Reduce Motion off: "The gears still don't spin."
   b354 switched the flipbook frames with a script timer (v354). That works in desktop Chrome and desktop WebKit (as the
   website, as the owner app loads the d3 files, and with APP.native faked on) but not on the phone, and the cause is
   not known. The bevel lab (v180) does move on the phone: it uses CSS animations whose delay is set from the wall clock.
   This build drives the flipbook frames the same way:
     - v354's timer is stopped. Each frame <g> (the ones holding <animate attributeName="display" calcMode="discrete">)
       loses its <animate>, gets display="inline", and a CSS opacity animation (step-end, 1 while its slice of the loop
       is on, 0 otherwise), with a negative delay taken from the wall clock so a redraw never restarts the loop.
     - Reduced motion: the pictures are drawn as one still frame (no <animate>), so nothing is adopted. Unchanged.
   Owner-only readout (own297() true, a picture on screen): one small line at the top of the screen that says what the
   picture is doing on this device, so one phone look gives the cause if the gears are still frozen. Nobody else sees it.
   REMOVE the readout in the next build once the gears are confirmed.
   No st fields, no storage, no lesson or demo source changes. */
try{FB.ver="b355"}catch(e){}
try{clearInterval(FB354.t)}catch(e){}
const FB355={live:null,on:[],n:0,ticks:0,css:{},st:null,dg:null,t:0};
function fbKf355(a,b){const k="fb355_"+Math.round(a*1e4)+"_"+Math.round(b*1e4);if(FB355.css[k])return k;
 if(!FB355.st){FB355.st=document.createElement("style");document.head.appendChild(FB355.st)}
 const A=(a*100).toFixed(2),B=(b*100).toFixed(2);
 FB355.st.appendChild(document.createTextNode("@keyframes "+k+"{"+(a>0?"0%{opacity:0}"+A+"%{opacity:1}":"0%{opacity:1}")+(b<1?B+"%{opacity:0}100%{opacity:0}":"100%{opacity:1}")+"}"));
 FB355.css[k]=1;return k}
function fbAdopt355(){try{const L=FB355.live||(FB355.live=document.getElementsByTagName("animate"));if(!L.length)return;
 const take=[];for(let i=0;i<L.length;i++){const a=L[i];if(a.getAttribute("attributeName")=="display"&&a.getAttribute("calcMode")=="discrete")take.push(a)}
 if(!take.length)return;
 const now=performance.now()/1000;let got=0;
 for(const a of take){const g=a.parentNode;if(!g||!g.setAttribute||!g.style)continue;
  const vals=(a.getAttribute("values")||"").split(";").map(s=>s.trim()),kt=(a.getAttribute("keyTimes")||"").split(";").map(Number),dur=parseFloat(a.getAttribute("dur"));
  if(!(dur>0)||vals.length<2||kt.length!=vals.length||kt.some(x=>!isFinite(x)))continue;
  const on=[];for(let j=0;j<vals.length;j++)if(vals[j]=="inline")on.push(j);
  if(on.length!=1)continue;   /* one "on" slice per frame is the only shape the pictures make; anything else keeps its own animation */
  const j=on[0],p0=kt[j],p1=j+1<kt.length?kt[j+1]:1;if(!(p1>p0))continue;
  a.remove();g.setAttribute("display","inline");
  g.style.animation=fbKf355(p0,p1)+" "+dur+"s step-end "+(-(now%dur)).toFixed(3)+"s infinite";
  FB355.on.push(g);got++}
 if(got)FB355.n++}catch(e){}}
function fbDiag355(){try{
 let own=false;try{own=typeof own297=="function"&&own297()}catch(e){}
 const pic=own&&document.querySelector(".demo svg");
 if(!pic){if(FB355.dg&&FB355.dg.parentNode)FB355.dg.remove();return}
 if(!FB355.dg){const d=FB355.dg=document.createElement("div");
  d.style.cssText="position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);z-index:99999;pointer-events:none;font:9px/1.3 ui-monospace,Menlo,monospace;color:#7CFC8A;background:rgba(0,0,0,.72);padding:2px 6px;white-space:nowrap;overflow:hidden"}
 if(!FB355.dg.parentNode)document.body.appendChild(FB355.dg);
 const A=FB355.on;let vis="";for(const g of A)vis+=(+getComputedStyle(g).opacity>.5?1:0);
 let an="?";try{an=document.getAnimations().filter(x=>x.playState=="running").length}catch(e){}
 let rm="?";try{rm=matchMedia("(prefers-reduced-motion: reduce)").matches?1:0}catch(e){}
 let nat="?";try{nat=APP.native?1:0}catch(e){}
 FB355.dg.textContent=FB.ver+" fb="+A.length+" vis="+(vis||"-")+" adopt="+FB355.n+" css="+an+" smil="+document.querySelectorAll(".demo animate,.demo animateTransform").length+
  " svg="+document.querySelectorAll(".demo svg").length+" rm="+rm+" app="+nat+" t="+(FB355.ticks%100)}catch(e){}}
function fbTick355(){try{FB355.ticks++;if(document.hidden)return;
 fbAdopt355();
 const A=FB355.on;let w=0;for(let i=0;i<A.length;i++)if(A[i].isConnected)A[w++]=A[i];A.length=w;
 if(FB355.ticks%3==0)fbDiag355()}catch(e){}}
try{FB355.t=setInterval(fbTick355,80)}catch(e){}

try{NEWS.unshift({d:"2026-12-16",t:["Gear labs: the turning is drawn a different way, the same way the bevel gear lab moves."]})}catch(e){}
try{TF48.unshift({b:"b355",k:"gears355",t:"Gears turn on the iPhone (second try)",c:"Lab, Mechanical: Parts of a spur gear. Both gears turn steadily. If they are still frozen, screenshot the small green line at the top of the screen.",go:["lab","gears180p"]})}catch(e){}
