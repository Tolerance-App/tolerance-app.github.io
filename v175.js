/* ===== v175 (2026-12-06): reveal cards land each new piece in the same spot =====
   docs/REDESIGN_PLAN.md → O2. Seth: "Could we make the new section of the lesson card show up in the same part of
   the screen every time? … when you scroll to old content (up), and then tap for new content … refocus the newest
   … and display the next card when you click again." "For now do the bottom, but in the future I want to try out
   the top of the screen."
   1. v98's scrollIntoView({block:"nearest"}) after each piece is replaced (only while upd98 runs) by one anchor
      scroll, done once after v121's extra upd98 passes:
      - bottom (default): only when the newest piece would end below the line innerHeight − 132 px (clear of the
        thumb and of the Continue bar that appears at the end), scroll so its bottom sits on that line. A piece
        taller than the room gets its top just under the lesson header instead.
      - top (admin-only toggle in Settings, this device only): the newest piece's top always sits at 28 % of the
        screen height. A spacer under the card makes that reachable while the card is still revealing; it goes
        when the card is done, so the "finished card fits one screen" rule (card-check, fit121) is untouched.
        Bottom mode gets a 132 px spacer while revealing too, so the line is reachable on short screens.
   2. Refocus: if the newest piece isn't where the anchor would put it (you scrolled away), a tap scrolls back to it
      and stops there; the next tap reveals the next piece. Cards already seen this session (R.all) are skipped.
   Positions use offsetTop (layout), so the 8 px slide-in transform of a new piece doesn't skew them. */
try{FB.ver="b175"}catch(e){}

try{const s=document.createElement("style");s.id="css175";s.textContent=`
.lbody.sp175{padding-bottom:var(--sp175,0px)!important}
.anc175{display:flex;gap:8px;margin-top:8px}
.anc175 button{flex:1;min-height:44px;border-radius:10px;border:1px solid var(--line);background:var(--s2);color:var(--mu);font-weight:700}
.anc175 button[aria-pressed=true]{border-color:var(--blue);color:var(--blue);background:color-mix(in srgb,var(--blue) 13%,var(--s2))}`;
document.head.appendChild(s)}catch(e){}

const ANC175={A:132,TOP:.28,tol:8};
function mode175(){try{return localStorage.getItem("tol_anchor175")=="top"?"top":"bottom"}catch(e){return "bottom"}}
function docTop175(el){let y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y}
function newest175(R){const its=R.box.querySelectorAll(".it98:not(.hid):not(.gone)");return its[its.length-1]||null}
function headH175(){const h=document.querySelector(".lesson .lhead");return h?Math.max(0,h.getBoundingClientRect().bottom):0}
/* where the page should be scrolled for the newest piece, or null when it's already fine (bottom mode only) */
function target175(R){const el=newest175(R);if(!el)return null;const t=docTop175(el),h=el.offsetHeight,y=scrollY,H=innerHeight;
 if(mode175()=="top")return Math.max(0,t-Math.round(H*ANC175.TOP));
 const line=H-ANC175.A,room=line-headH175()-12;
 if(h>room)return Math.max(0,t-headH175()-12);          // too tall: show its start
 if(t+h-y>line)return t+h-line;                           // ends below the line
 if(t-y<headH175())return Math.max(0,t+h-line);           // scrolled past it (above)
 return null}
function spacer175(R){try{const lb=R.box.closest(".lbody");if(!lb)return;const on=!R.all&&!fin98(R);
 lb.classList.toggle("sp175",on);if(on)lb.style.setProperty("--sp175",(mode175()=="top"?Math.round(innerHeight*.75):ANC175.A)+"px")}catch(e){}}
/* v121's figure fit measures the page without the spacer */
try{const _fit175=fit121;fit121=function(){const lb=document.querySelector(".lbody.sp175");if(lb)lb.classList.remove("sp175");
 try{return _fit175.apply(this,arguments)}finally{if(lb)lb.classList.add("sp175")}}}catch(e){}
function go175(y){try{const top=Math.round(Math.min(y,max175()));if(Math.abs(top-scrollY)<2)return;BUSY175=performance.now()+(reduced()?60:480);
 window.scrollTo({top,behavior:reduced()?"auto":"smooth"})}catch(e){try{window.scrollTo(0,y)}catch(x){}}}
function max175(){return Math.max(0,document.documentElement.scrollHeight-innerHeight)}
let BUSY175=0;
function there175(R){if(performance.now()<BUSY175)return true;   // our own scroll is still moving: a tap now is a normal tap
 const y=target175(R);if(y==null)return true;return Math.abs(Math.min(y,max175())-scrollY)<=ANC175.tol}

/* ---- 1. one anchor scroll per update ---- */
let IN175=0;
try{const _u175=upd98;upd98=function(){const R=RV98;IN175++;const sv=Element.prototype.scrollIntoView;
 if(IN175==1)Element.prototype.scrollIntoView=function(){};
 let r;try{r=_u175.apply(this,arguments)}finally{if(IN175==1)Element.prototype.scrollIntoView=sv;IN175--}
 try{if(IN175==0&&R&&R===RV98&&document.body.contains(R.box)&&!R.all){spacer175(R);
  requestAnimationFrame(()=>{try{if(R!==RV98)return;const y=target175(R);if(y!=null)go175(y)}catch(e){}})}}catch(e){}
 return r}}catch(e){}

/* ---- 2. refocus before revealing ---- */
try{const _a175=adv98;adv98=function(){const R=RV98;
 try{if(R&&!R.all&&document.body.contains(R.box)&&!there175(R)){const y=target175(R);if(y!=null){go175(y);return}}}catch(e){}
 return _a175.apply(this,arguments)}}catch(e){}

/* ---- admin toggle: Settings, only where "Test recent fixes" shows ---- */
function anc175(m){try{localStorage.setItem("tol_anchor175",m)}catch(e){}document.querySelectorAll(".anc175 button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==m))}
try{const _set175=settings;settings=function(){const r=_set175.apply(this,arguments);
 try{if(typeof tfOn48=="function"&&tfOn48()&&!$("#anc175")){const g=$("#tf48row");const m=mode175();
  const h=`<div class="group" id="anc175"><div class="row" style="display:block"><span><b>Card reveal spot</b><small>Where each new piece of a card lands · only on your devices</small></span><div class="anc175"><button data-m="bottom" aria-pressed="${m=="bottom"}" onclick="anc175('bottom')">Bottom</button><button data-m="top" aria-pressed="${m=="top"}" onclick="anc175('top')">Top</button></div></div></div>`;
  if(g)g.insertAdjacentHTML("afterend",h)}}catch(e){}return r}}catch(e){}
