/* ===== v318 (2026-12-10): graphs in the labs settle back to fit the curve when a slider comes back down =====
   Seth: "We need to get graphs rescaling when the sliders drop the equation back down. Make it feel natural, not robotic."
   Before: yHold (index.html ~2545) either fixed the y-axis to the extremes of every slider combination, or let it only
   grow (a "seen" ratchet that never shrank), so sliding a value up and back down left a flat line on a huge axis.
   Now (plan: docs/archive/GRAPH_RESCALE_PLAN.md), per plot and per choice-pill combination:
     1. First draw fits the curve(s) and reference lines: top rounded up to a nice step; log axes use whole decades.
     2. While a finger is on a slider the axis never shrinks. If the curve would clip it grows at once, with 25% extra room.
     3. After release (slider change / pointerup / touchend, 120 ms later) if the curve fills under half the height, the
        axis eases (320 ms, ease-out cubic) to the fit. Touching a slider mid-ease cancels it and holds the in-between range.
     4. prefers-reduced-motion (or the app's own reduced()): no ease, the axis jumps.
     5. Lock scale (Seth: "a lock scale button on the graph so you can see how different two values are"): a padlock button
        (aria-pressed) over the plot's top-right corner. Locked = the axis holds exactly: no grow, no shrink, no ease, and a
        muted triangle marks an edge where a curve runs off. Per plot, unlocked again when the demo is mounted again, not saved.
        Unlocking eases to the fit. The button is a plain button, so v266's delegated light haptic covers it.
     6. Untrusted events (tools/check.py sweeps) get the settled fit at once, so checks see a settled plot.
   Replaces the global yHold (plotSVG looks it up at call time). The v17 mk2D engine (author-written view) is untouched.
   The ease re-runs demoU(p) from requestAnimationFrame (no event), so no haptics (v242 listens to input) and no user input.
   window.RS318 = {trustAll, settle(p), state()} is for tests: trustAll=true makes untrusted events behave like fingers. */
try{FB.ver="b318"}catch(e){}
const RS318={trustAll:false,drawn:new Set(),all:new Set(),ez:{},tm:0,down:false,lastP:null,curP:null,clip:null};
try{
 const log=sp=>!!sp.ylog,nice=rg=>{const s=Math.pow(10,Math.floor(Math.log10(rg/4)));const m=rg/4/s;return s*(m>5?10:m>2?5:m>1?2:1)};
 const up=(v,lo)=>{const st=nice(Math.max(v-lo,1e-12))/2;return lo+Math.ceil((v-lo)/st-1e-9)*st},dn=(v,hi)=>{const st=nice(Math.max(hi-v,1e-12))/2;return hi-Math.ceil((hi-v)/st-1e-9)*st};
 const fitOf=(sp,c)=>{if(log(sp)){const a=Math.floor(2*c[0]+1e-9)/2,b=Math.max(Math.ceil(2*c[1]-1e-9)/2,a+1);return [a,b]}
  let lo=Math.min(0,c[0]),hi=c[1];if(!(hi-lo>1e-12))hi=lo+1;const f0=lo<0?dn(lo,hi):0;return [f0,up(hi,f0)]};
 const out=(sp,s)=>log(sp)?[Math.pow(10,s[0]),Math.pow(10,s[1])]:[s[0],s[1]];
 const trusted=e=>!!e&&(e.isTrusted||RS318.trustAll);
 yHold=function(sp,v,ys){
  if(!sp||!sp.s||!sp.s.length||!sp.x||!sp.y)return ys;
  const fin=ys.filter(y=>isFinite(y)&&(!log(sp)||y>0));if(!fin.length)return ys;
  let lo=Math.min(...fin),hi=Math.max(...fin);const c=log(sp)?[Math.log10(lo),Math.log10(hi)]:[Math.min(0,lo),hi];
  const ck=JSON.stringify((sp.c||[]).map(a=>v[a[0]]));sp._r318=sp._r318||{};RS318.all.add(sp);
  let h=sp._r318[ck];const ev=window.event,fit=fitOf(sp,c);
  if(!h){h=sp._r318[ck]={c,s:fit.slice(),a:null,sp};if(sp._lk318&&sp._last318)h.s=sp._last318.s.slice()}
  sp._last318=h;sp._p318=RS318.curP;h.c=c;RS318.drawn.add(h);
  if(sp._lk318){RS318.clip=[c[0]<h.s[0]-1e-9,c[1]>h.s[1]+1e-9];RS318.rng=log(sp)?[h.s[0],h.s[1]]:[h.s[0],h.s[1]+(h.s[1]-h.s[0])*.08];h.a=null;return out(sp,h.s)}
  if(ev&&!trusted(ev)){h.s=fit.slice();h.a=null;return out(sp,h.s)}
  if(h.a)return out(sp,h.a);
  let [s0,s1]=h.s;
  if(log(sp)){if(c[1]>s1)s1=Math.ceil(2*c[1]-1e-9)/2;if(c[0]<s0)s0=Math.floor(2*c[0]+1e-9)/2}
  else{if(c[1]>s1)s1=up(c[1]+.25*(c[1]-s0),s0);if(c[0]<s0)s0=dn(c[0]-.25*(s1-c[0]),s1)}
  h.s=[s0,s1];return out(sp,h.s)};
 const reduced318=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches||(typeof reduced=="function"&&reduced())}catch(e){return false}};
 const cancel318=p=>{clearTimeout(RS318.tm);const z=RS318.ez[p];if(z){cancelAnimationFrame(z.raf);delete RS318.ez[p];z.hs.forEach(h=>{if(h.a){h.s=h.a;h.a=null}})}};
 const settle318=(p,force)=>{
  const hs=[...RS318.drawn].filter(h=>{if(h.sp._lk318)return false;const f=fitOf(h.sp,h.c),s=h.s,fill=(h.c[1]-(log(h.sp)?h.c[0]:Math.min(0,h.c[0])))/(s[1]-s[0]);return (force||fill<.5)&&(Math.abs(f[1]-s[1])>1e-9||Math.abs(f[0]-s[0])>1e-9)});
  RS318.drawn.clear();if(!hs.length)return false;cancel318(p);
  if(reduced318()){hs.forEach(h=>{h.s=fitOf(h.sp,h.c)});demoU(p);return true}
  const from=hs.map(h=>h.s.slice()),to=hs.map(h=>fitOf(h.sp,h.c)),t0=performance.now(),z=RS318.ez[p]={hs,raf:0};
  const step=now=>{const t=Math.min(1,(now-t0)/320),k=1-Math.pow(1-t,3);
   hs.forEach((h,i)=>{h.a=[from[i][0]+(to[i][0]-from[i][0])*k,from[i][1]+(to[i][1]-from[i][1])*k]});
   if(t>=1){hs.forEach((h,i)=>{h.s=to[i];h.a=null});delete RS318.ez[p];demoU(p);RS318.drawn.clear();return}
   demoU(p);z.raf=requestAnimationFrame(step)};
  z.raf=requestAnimationFrame(step);return true};
 RS318.settle=settle318;
 RS318.state=()=>[...RS318.all].map(sp=>sp._r318);
 const pOf=e=>{const d=e.target&&e.target.closest&&e.target.closest(".demo[data-p]");return d?d.dataset.p:RS318.lastP};
 const isSl=e=>e.target&&e.target.matches&&e.target.matches('.demo input[type=range]');
 const rel=e=>{if(!trusted(e)||!RS318.down&&e.type!=="change")return;const p=pOf(e);if(!p)return;if(e.type!=="change")RS318.down=false;
  clearTimeout(RS318.tm);RS318.tm=setTimeout(()=>settle318(p),120)};
 const grab=e=>{if(!trusted(e)||!isSl(e))return;RS318.down=true;RS318.lastP=pOf(e);cancel318(RS318.lastP)};
 document.addEventListener("pointerdown",grab,true);document.addEventListener("touchstart",grab,true);
 document.addEventListener("input",grab,true);
 ["change","pointerup","touchend","pointercancel"].forEach(t=>document.addEventListener(t,rel,true));
 /* ---- lock scale: a button over the plot's top-right corner (HTML, so demoU's svg redraws never wipe it) ---- */
 try{const st=document.createElement("style");st.textContent=".lk318{position:absolute;width:44px;height:44px;margin:0;padding:0;border:0;background:none;display:flex;align-items:center;justify-content:center;color:var(--mu);cursor:pointer;-webkit-tap-highlight-color:transparent}.lk318[aria-pressed=true]{color:#3B8BFF}.lk318 svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}";document.head.appendChild(st)}catch(e){}
 const spOf=p=>[...RS318.all].find(sp=>sp._p318===p),glyph=l=>`<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="${l?"M5 7V5a3 3 0 0 1 6 0v2":"M5 7V5a3 3 0 0 1 5.6-1.5"}"/></svg>`;
 const lockBtn318=p=>{const box=document.querySelector(`.demo[data-p="${p}"]`);if(!box)return;const m=box.querySelector("[data-lk318]");let b=box.querySelector(".lk318");
  if(!m){if(b)b.remove();return}
  const sp=spOf(p),L=!!(sp&&sp._lk318);
  if(!b){b=document.createElement("button");b.type="button";b.className="lk318";b.addEventListener("click",()=>toggle318(p));if(getComputedStyle(box).position==="static")box.style.position="relative";box.appendChild(b)}
  if(b.getAttribute("aria-pressed")!==String(L)||!b.firstChild){b.setAttribute("aria-pressed",String(L));b.setAttribute("aria-label",L?"Unlock scale":"Lock scale");b.innerHTML=glyph(L)}
  const br=box.getBoundingClientRect(),mr=m.getBoundingClientRect();if(mr.width){b.style.left=Math.max(0,Math.min(br.width-44,mr.left-br.left+mr.width/2-22))+"px";b.style.top=(mr.top-br.top+mr.height/2-22)+"px"}};
 const toggle318=p=>{const sp=spOf(p);if(!sp)return;cancel318(p);sp._lk318=!sp._lk318;
  if(!sp._lk318){if(sp._last318)RS318.drawn.add(sp._last318);if(reduced318()||!settle318(p,true))demoU(p)}else demoU(p);lockBtn318(p)};
 RS318.toggle=toggle318;
 window.addEventListener("resize",()=>document.querySelectorAll(".demo[data-p]").forEach(d=>{try{lockBtn318(d.dataset.p)}catch(e){}}));
 /* plotSVG: an invisible marker for the button, and a muted triangle where a locked axis clips a curve */
 try{const _pl318=plotSVG;plotSVG=function(sp,v){RS318.clip=null;const s=_pl318.apply(this,arguments);
   try{if(!sp||!sp.s||!sp.s.length||!sp.x||!sp.y)return s;const c=RS318.clip;let a='<rect data-lk318="1" x="280" y="3" width="10" height="10" fill="none" stroke="none"/>';
    if(c&&c[1])a+='<path d="M280.5 27l3.5-6.5 3.5 6.5z" style="fill:var(--mu)" stroke="none"/>';
    if(c&&c[0])a+='<path d="M280.5 161l3.5 6.5 3.5-6.5z" style="fill:var(--mu)" stroke="none"/>';
    let o=s;
    if(c&&(c[0]||c[1])&&RS318.rng){const W=300,H=200,l=44,r=10,t=14,b=30,[x0,x1]=sp.x.r,[y0,y1]=RS318.rng,lg=!!sp.ylog,N=110;
     const ev=(f,x)=>{try{return miniEval(String(f),{...v,x},true)}catch(e){return NaN}};
     const X=x=>l+(x-x0)/(x1-x0)*(W-l-r),Y=y=>{const yy=lg?Math.log10(Math.max(y,1e-300)):y;return t+(1-(yy-y0)/(y1-y0))*(H-t-b)};
     let k=0;o=o.replace(/<path d="[^"]*" stroke="([^"]+)" stroke-width="(?:2|2\.6)" fill="none"\/>/g,(m,col)=>{const f=sp.y[k++];if(!f)return m;let d="",pen=false;
      for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=ev(f[1],x);if(!isFinite(y)||(lg&&y<=0)){pen=false;continue}const py=Math.max(-1e5,Math.min(1e5,Y(y)));d+=(pen?"L":"M")+X(x).toFixed(1)+" "+py.toFixed(1);pen=true}
      return `<path d="${d}" stroke="${col}" stroke-width="${k>1?2:2.6}" fill="none" clip-path="url(#clp318)"/>`});
     if(sp.mark!=null){const mx=ev(sp.mark,0);sp.y.forEach((f,i)=>{const yv=ev(f[1],mx);if(isFinite(yv)&&(!lg||yv>0)){const py=Y(yv);if(py<t-.5||py>H-b+.5){const col=CC[i%5].replace(/[()|]/g,"\\$&");o=o.replace(new RegExp('<circle [^>]*fill="'+col+'"[^>]*/>'),"")}}})}
     a+=`<defs><clipPath id="clp318"><rect x="${l}" y="${t}" width="${W-l-r}" height="${H-t-b}"/></clipPath></defs>`}
    return o.replace(/<\/svg>\s*$/,a+"</svg>")}catch(e){return s}}}catch(e){}
 /* a fresh demo (new .demo element) starts from a fresh fit, never from the last visit's range */
 const seen=new WeakSet();
 try{const _du318=demoU;demoU=function(p){try{const box=document.querySelector(`.demo[data-p="${p}"]`);
   if(box&&!seen.has(box)){seen.add(box);RS318.all.forEach(sp=>{sp._r318={};sp._lk318=false;sp._last318=null});RS318.drawn.clear()}}catch(e){}
   RS318.curP=p;const r=_du318.apply(this,arguments);try{lockBtn318(p)}catch(e){}return r}}catch(e){}
}catch(e){}
try{NEWS.unshift({d:"2026-12-10",t:["Lab graphs now settle back to fit the curve when you slide a value back down. Tap the lock on a graph to hold its scale and compare two settings."]})}catch(e){}
try{TF48.unshift({b:"b318",k:"rescale318",t:"Lab graphs rescale when a slider comes back down",c:"Open a graph demo (Key shear stress, Venturi). Tap the padlock at the top right of the graph to lock the scale: sliders should then move the curve without the axis changing, and a small triangle shows where it runs off. Unlock and it eases back to fit. Drag a slider to its top: the axis grows if the curve would clip. Drag it back down and let go: the axis should ease back so the curve fills the graph again. Nothing should jump while your finger is down.",go:["lab","key"]})}catch(e){}
