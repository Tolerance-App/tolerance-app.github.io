/* Feel probe (dev tool), injected by tools/feel.py before the app loads. window.FEEL.begin(label) ... FEEL.end() returns
   one record: input latency, frame gaps, long tasks, layout shift, animations that ran, vibrate calls. Not shipped. */
(()=>{
const F=window.FEEL={rec:null,vib:[],all:[]};
/* every navigator.vibrate call is logged (pattern + time), and the stub says "supported" so the app fires it */
try{Object.defineProperty(navigator,"vibrate",{configurable:true,writable:true,value:p=>{const r={t:performance.now(),p:Array.isArray(p)?p:[p]};F.vib.push(r);if(F.rec)F.rec.vib.push(r);return true}})}catch(e){}
const LAYOUT=/^(width|height|top|left|right|bottom|margin|padding|max-height|min-height|font-size|all)/;
let raf=null,last=0;
function tick(t){const R=F.rec;if(!R)return;if(last)R.frames.push(t-last);last=t;
 try{document.getAnimations().forEach(a=>{if(R.seen.has(a))return;R.seen.add(a);const e=a.effect,tm=e&&e.getTiming?e.getTiming():{},
  tg=e&&e.target,nm=a.animationName||a.transitionProperty||"(js)",kf=e&&e.getKeyframes?e.getKeyframes().flatMap(k=>Object.keys(k).filter(x=>!/^(offset|easing|composite|computedOffset)$/.test(x))):[];
  R.anims.push({n:nm,kind:a.constructor.name,dur:Math.round(tm.duration||0),delay:Math.round(tm.delay||0),ease:String(tm.easing||"").slice(0,48),iter:tm.iterations===Infinity?"inf":tm.iterations,
   el:tg&&tg.tagName?(tg.tagName.toLowerCase()+(tg.className&&typeof tg.className=="string"?"."+tg.className.split(" ")[0]:"")):"?",props:[...new Set(kf)].slice(0,6),t:Math.round(performance.now()-R.t0)})})}catch(e){}
 raf=requestAnimationFrame(tick)}
try{new PerformanceObserver(l=>{const R=F.rec;if(!R)return;l.getEntries().forEach(e=>R.long.push({t:Math.round(e.startTime-R.t0),d:Math.round(e.duration)}))}).observe({type:"longtask",buffered:false})}catch(e){}
/* long animation frames (> 50 ms) with the scripts that ran in them: names the culprit behind a dropped frame */
try{new PerformanceObserver(l=>{const R=F.rec;if(!R)return;l.getEntries().forEach(e=>R.loaf.push({t:Math.round(e.startTime-R.t0),d:Math.round(e.duration),block:Math.round(e.blockingDuration||0),rs:Math.round(e.renderStart?e.renderStart-e.startTime:0),
 sc:(e.scripts||[]).slice(0,3).map(x=>(x.invoker||x.name||"")+" "+String(x.sourceURL||"").split("/").pop()+":"+(x.sourceCharPosition>=0?x.sourceCharPosition:"")+" "+Math.round(x.duration)+"ms")}))}).observe({type:"long-animation-frame",buffered:false})}catch(e){}
try{new PerformanceObserver(l=>{const R=F.rec;if(!R)return;l.getEntries().forEach(e=>{if(!e.hadRecentInput)R.cls+=e.value})}).observe({type:"layout-shift",buffered:false})}catch(e){}
/* input latency: pointerdown/click timestamp -> first DOM change -> next paint (rAF then a macrotask, a close proxy for presentation) */
function onIn(e){const R=F.rec;if(!R||R.inp.length>=R.maxInp)return;const o={type:e.type,ts:e.timeStamp,dom:null,paint:null,anim:null};R.inp.push(o);
 const mo=new MutationObserver(()=>{if(o.dom===null)o.dom=Math.round(performance.now()-o.ts);mo.disconnect()});mo.observe(document.documentElement,{subtree:true,childList:true,attributes:true,characterData:true});
 requestAnimationFrame(()=>{const m=new MessageChannel();m.port1.onmessage=()=>{o.paint=Math.round(performance.now()-o.ts);mo.disconnect()};m.port2.postMessage(0)})}
["pointerdown","click"].forEach(t=>addEventListener(t,onIn,true));
F.begin=(label,maxInp)=>{F.rec={label,t0:performance.now(),frames:[],long:[],loaf:[],cls:0,anims:[],seen:new WeakSet(),vib:[],inp:[],maxInp:maxInp||4};last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
 F.rec.reduced=matchMedia("(prefers-reduced-motion:reduce)").matches};
F.end=()=>{const R=F.rec;F.rec=null;cancelAnimationFrame(raf);if(!R)return null;const fr=R.frames.slice().sort((a,b)=>a-b),q=p=>fr.length?+fr[Math.min(fr.length-1,Math.floor(p*fr.length))].toFixed(1):0;
 const bad=R.frames.filter(x=>x>20).length;
 R.anims.forEach(a=>{a.layout=a.props.filter(p=>LAYOUT.test(p))});
 return {label:R.label,ms:Math.round(performance.now()-R.t0),reduced:R.reduced,frames:fr.length,p50:q(.5),p95:q(.95),max:fr.length?+fr[fr.length-1].toFixed(1):0,over20:bad,over50:R.frames.filter(x=>x>50).length,
  long:R.long,loaf:R.loaf,cls:+R.cls.toFixed(4),anims:R.anims,vib:R.vib.map(v=>({at:Math.round(v.t-R.t0),p:v.p})),inp:R.inp.map(i=>({type:i.type,dom:i.dom,paint:i.paint}))}};
})();
