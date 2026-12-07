/* ===== v199 (2026-12-06): Today card follows the scroll =====
   docs/SCROLL_PLAN.md → S1. Seth: "It takes a bunch of force to pull down and hide the friends card … there really
   shouldn't be any resistive force. Just hide the card when I scroll up or down. Then when I'm passing back through by
   the main lesson unit, gently land me there. … Each swipe should take you farther, with less friction."
   1. No CSS scroll-snap. Any scroll of more than 8 px hides the card.
   2. When scrolling settles near the next lesson, one eased glide lands on it and the card opens. Once per pass: it
      re-arms (and a manual fold resets) only after the lesson has left the capture zone. Touch, wheel or a key
      cancels the glide. Native momentum is left alone.
   3. Compact card, no backdrop blur, lessons a little closer together (more per swipe). */
try{FB.ver="b199"}catch(e){}
try{NEWS.unshift({d:"2026-12-06",t:["The Today card tucks away as soon as you scroll and comes back when you settle on your next lesson. It's smaller, and each swipe goes farther down the path."]})}catch(e){}

try{const s=document.createElement("style");s.id="css199";s.textContent=`
html.snap174{scroll-snap-type:none}
html.snap174 #curnode{scroll-snap-align:none}
body.learn174 .path{gap:28px}
body.learn174 .nw.cur{margin-top:40px}
.dc174{padding:7px 10px 0;background:color-mix(in srgb,var(--s1) 98%,transparent);backdrop-filter:none;-webkit-backdrop-filter:none}
.pl174::before{background:color-mix(in srgb,var(--s1) 98%,transparent);backdrop-filter:none;-webkit-backdrop-filter:none}
.dc174 .hb-msg{margin:0 0 3px;font-size:12px;line-height:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tr199{display:flex;align-items:center;gap:12px}
.tr199 .wk{flex:1;min-width:0;gap:3px}
.tr199 .wk span{line-height:11px;margin-bottom:2px}
.tr199 .hb-goal{flex:none;width:96px;margin:0}
.tr199 .hb-gl{flex-direction:column;align-items:flex-end;line-height:12px;font-size:10.5px;white-space:nowrap}
.tr199 .hb-gl b{font-size:11px}
.tr199 .meter{margin-top:3px}
.dc174 .dg174{margin-top:5px;gap:6px}
.dc174 .db174{flex-direction:row;gap:6px;min-height:44px;height:44px;padding:0 4px;white-space:nowrap}
.dc174 .db174 .i{width:18px;height:18px;flex:none}
.dc174 .db174 small{display:none}
.dc174 .db174 .badge{top:-4px;right:-3px}
.dc174 .dh174{height:20px;width:100%;min-width:44px;margin:0}
.dc174 .rs141{margin:0 0 6px;padding:2px 2px 2px 10px}
.dc174 .rs141 .rs141m{display:none}
.dc174 .rs141x{height:40px}
`;document.head.appendChild(s)}catch(e){}

/* week dots and goal share one row (before v174 measures the card) */
function row199(){const dc=document.querySelector("#day174 .dc174");if(!dc||dc.querySelector(".tr199"))return;
 const w=dc.querySelector(".wk"),g=dc.querySelector(".hb-goal");if(!w||!g)return;
 const r=document.createElement("div");r.className="tr199";w.before(r);r.append(w,g);
 const m=dc.querySelector(".hb-msg");if(m)m.title=m.textContent}

/* ---- follow the scroll ---- */
let AC199=null,S199={y0:0,armed:1,busy:0,raf:0,tm:0,touch:0,moved:0};
const zone199=()=>innerHeight*.45;
/* scrollY that centres the next lesson in the room between the open card and the tab bar */
function target199(){const c=$("#curnode"),dc=$("#day174 .dc174");if(!c||!dc)return null;
 const tb=$(".screen>header.topbar"),th=tb?tb.getBoundingClientRect().height:50;
 let bot=innerHeight;const nv=$(".nav");if(nv){const r=nv.getBoundingClientRect();if(r.top>innerHeight/2)bot=r.top}
 const top=th+6+dc.offsetHeight,r=c.getBoundingClientRect(),
  max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
 return Math.round(Math.min(max,Math.max(0,scrollY+r.top+r.height/2-(top+bot)/2)))}
const isOpen199=()=>{const d=$("#day174");return !!d&&d.classList.contains("open")};
function open199(){if(!DAY174.shut&&!isOpen199())day174Open(true)}
function stop199(){if(S199.raf)cancelAnimationFrame(S199.raf);S199.raf=0;S199.busy=0}
function glide199(T){stop199();const y=scrollY,t0=performance.now();S199.busy=1;
 const step=now=>{const k=Math.min(1,Math.max(0,(now-t0)/420)),e=1-Math.pow(1-k,3);
  window.scrollTo({top:y+(T-y)*e,behavior:"instant"});
  if(k<1){S199.raf=requestAnimationFrame(step);return}
  S199.raf=0;S199.busy=0;S199.y0=scrollY;open199()};
 S199.raf=requestAnimationFrame(step)}
function settle199(){clearTimeout(S199.tm);
 if(!S199.moved||S199.touch||S199.busy||view!="learn"||document.querySelector(".co176,.sheet"))return;
 S199.moved=0;
 const T=target199();if(T==null)return;const d=Math.abs(T-scrollY);
 if(d>=zone199())return;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){open199();return}
 if(S199.armed){S199.armed=0;if(d>4){glide199(T);return}open199()}
 else if(d<=12)open199()}
function wait199(){clearTimeout(S199.tm);S199.tm=setTimeout(settle199,140)}
function scroll199(){if(S199.busy||view!="learn")return;
 S199.moved=1;
 if(isOpen199()&&Math.abs(scrollY-S199.y0)>8)day174Open(false);
 const T=target199();if(T!=null&&Math.abs(T-scrollY)>=zone199()){S199.armed=1;DAY174.shut=0}
 if(!S199.touch)wait199()}
function off199(){if(AC199)AC199.abort();AC199=null;clearTimeout(S199.tm);stop199();S199.touch=0;S199.moved=0}
function on199(){off199();AC199=new AbortController();const o={passive:true,signal:AC199.signal};
 const cut=()=>{if(S199.busy){stop199();S199.moved=1}};
 addEventListener("scroll",scroll199,o);
 if("onscrollend" in window)addEventListener("scrollend",settle199,o);
 addEventListener("touchstart",()=>{S199.touch=1;clearTimeout(S199.tm);cut()},o);
 const up=e=>{if(e.touches&&e.touches.length)return;S199.touch=0;if(S199.moved)wait199()};
 addEventListener("touchend",up,o);addEventListener("touchcancel",up,o);
 addEventListener("wheel",cut,o);addEventListener("keydown",cut,o)}

try{const _op199=day174Open;day174Open=function(o){if(o)S199.y0=scrollY;return _op199.apply(this,arguments)}}catch(e){}
try{const _w199=day174Wire;day174Wire=function(){try{row199()}catch(e){}
 const r=_w199.apply(this,arguments);
 try{if(OBS174){OBS174.disconnect();OBS174=null}
  on199();S199.armed=1;
  setTimeout(()=>{try{if(view!="learn")return;const T=target199();
   if(T!=null&&Math.abs(T-scrollY)<zone199()){S199.armed=0;open199()}}catch(e){}},260)}catch(e){}
 return r}}catch(e){}
try{const _sh199=shell;shell=function(){try{if(view!="learn")off199()}catch(e){}return _sh199.apply(this,arguments)}}catch(e){}
