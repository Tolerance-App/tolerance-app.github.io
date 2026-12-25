/* ===== v254 (2026-12-07): floating "glass island" tab bar, behind FLAG("nav2") (off for everyone) =====
   docs/NAV_PLAN.md → N1. Seth picked option A from design/nav/: "Learn | Practice | Lab" in a floating pill on the left,
   Field calc as its own round button on the right (where iOS 26 puts Search). On Learn, when today's lesson scrolls off
   screen, the pill shrinks to the active tab and a "Continue · <lesson>" pill appears (it replaces the #fab jump button).
   Phones only (< 960 px); the desktop sidebar is unchanged. The same tab buttons are reused (data-tab, onclick, badge,
   aria-current), only regrouped, so every older nav wrapper (v174 keys, v252 Practice tab and badge) still applies.
   Turn on: Settings → "Try new features" (admin rows, v239) → Floating tab bar, or cfg/app nav2, or ?flag=nav2. */
try{FB.ver="b254"}catch(e){}
try{if(typeof F239!="undefined"&&!F239.includes("nav2"))F239.push("nav2")}catch(e){}
const nav254=()=>{try{return FLAG("nav2")&&innerWidth<960}catch(e){return false}};

try{const s=document.createElement("style");s.id="css254";s.textContent=`
@media (max-width:959px){
body.n254 .nav{background:none!important;border:0!important;padding:0!important;pointer-events:none;bottom:0;left:0;right:0}
body.n254 .nav .nav-in{display:flex;align-items:flex-end;gap:10px;max-width:560px;margin:0 auto;padding:0 16px calc(14px + env(safe-area-inset-bottom))}
body.n254 .nav .brand{display:none}
.isl254,.orb254,.cnt254{pointer-events:auto;background:color-mix(in srgb,var(--s1) 66%,transparent);
 -webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);
 border:1px solid color-mix(in srgb,var(--tx) 12%,transparent);box-shadow:0 8px 28px rgba(0,0,0,.38),inset 0 1px 0 color-mix(in srgb,#fff 9%,transparent)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.isl254,.orb254,.cnt254{background:var(--s1)}}
@media (prefers-reduced-transparency:reduce){.isl254,.orb254,.cnt254{background:var(--s1);backdrop-filter:none;-webkit-backdrop-filter:none}}
.isl254{display:flex;gap:2px;padding:4px;border-radius:30px;transition:padding .25s var(--spring,ease)}
.isl254 .tab{flex:0 0 auto;min-width:64px;min-height:52px;padding:6px 10px;border-radius:26px!important;gap:2px;flex-direction:column;justify-content:center;font-size:11px;
 transition:min-width .25s var(--spring,ease),padding .25s var(--spring,ease),opacity .2s}
.isl254 .tab.on{background:color-mix(in srgb,var(--blue) 18%,transparent)!important;color:var(--blue)}
.isl254 .tab .badge{left:calc(50% + 4px)}
.orb254{margin-left:auto;flex:0 0 auto;width:62px;height:62px;border-radius:50%;display:grid;place-items:center;transition:width .25s var(--spring,ease),height .25s var(--spring,ease)}
.orb254 .tab{width:100%;height:100%;min-height:0;padding:0;border-radius:50%!important;color:var(--orange,#FF8A1F);justify-content:center}
.orb254 .tab span:not(.badge){position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.orb254 .tab .i{width:26px;height:26px}
.orb254 .tab.on{color:var(--blue);background:color-mix(in srgb,var(--blue) 18%,transparent)!important}
.cnt254{display:none;flex:1 1 auto;min-width:0;height:52px;border-radius:26px;align-items:center;gap:10px;padding:0 16px;color:var(--tx);font:inherit;font-size:13.5px;font-weight:600;text-align:left;cursor:pointer}
.cnt254 b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
.cnt254 small{display:block;color:var(--mu);font-size:11px;font-weight:600}
.cnt254 .i{color:var(--orange,#FF8A1F);width:18px;height:18px;flex:0 0 auto;transition:transform .2s}
.cnt254.up254 .i{transform:rotate(180deg)}
/* shrunk: on Learn with today's lesson off screen */
body.n254.nmin254 .isl254 .tab:not(.on){min-width:0;width:0;padding:0;opacity:0;pointer-events:none;overflow:hidden}
body.n254.nmin254 .isl254 .tab.on span:not(.badge){display:none}
body.n254.nmin254 .isl254 .tab.on{min-width:44px}
body.n254.nmin254 .orb254{width:54px;height:54px}
body.n254.nmin254 .cnt254{display:flex;animation:in254 .25s var(--spring,ease)}
@keyframes in254{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:none}}
body.n254 #fab{display:none!important}
body.n254.kb254 .nav{transform:translateY(160%);transition:transform .2s}
}
@media (prefers-reduced-motion:reduce){.isl254 .tab,.orb254,.cnt254{transition:none!important;animation:none!important}}
`;document.head.appendChild(s)}catch(e){}

/* ---- regroup the tab buttons ---- */
try{const _nv254=nav;nav=function(){const html=_nv254.apply(this,arguments);
 try{document.body.classList.toggle("n254",nav254());if(!nav254())return html;
  const t=document.createElement("template");t.innerHTML=html;const f=t.content,inn=f.querySelector(".nav-in");if(!inn)return html;
  const F=inn.querySelector('.tab[data-tab="field"]'),tabs=[...inn.querySelectorAll(".tab")].filter(b=>b!==F);
  if(!F||!tabs.length)return html;
  const isl=document.createElement("div");isl.className="isl254";tabs.forEach(b=>isl.appendChild(b));
  const cnt=document.createElement("button");cnt.className="cnt254";cnt.id="cnt254";cnt.setAttribute("onclick","toCur()");cnt.setAttribute("aria-label","Back to your next lesson");
  cnt.innerHTML=`${IC.down}<span style="min-width:0;flex:1"><small>Continue</small><b id="cnt254t"></b></span>`;
  const orb=document.createElement("div");orb.className="orb254";F.setAttribute("aria-label","Field calculator");orb.appendChild(F);
  inn.appendChild(isl);inn.appendChild(cnt);inn.appendChild(orb);
  const d=document.createElement("div");d.appendChild(f);return d.innerHTML}catch(e){return html}}}catch(e){}

/* ---- shrink on Learn when today's lesson is off screen (same signal as the old #fab) ---- */
let obs254=null;
function min254(on){try{document.body.classList.toggle("nmin254",!!on&&view=="learn")}catch(e){}}
function wire254(){try{if(obs254){obs254.disconnect();obs254=null}
  if(!(nav254()&&view=="learn"&&"IntersectionObserver" in window))return min254(false);
  const c=$("#curnode");if(!c)return min254(false);
  const b=c.querySelector(".nlab b"),tt=$("#cnt254t");if(tt&&b)tt.textContent=b.textContent;
  obs254=new IntersectionObserver(e=>{const x=e[e.length-1];min254(!x.isIntersecting);try{$("#cnt254").classList.toggle("up254",x.boundingClientRect.top<0)}catch(_){}});obs254.observe(c)}catch(e){}}
try{const _sh254=shell;shell=function(){const r=_sh254.apply(this,arguments);
 try{if(obs254){obs254.disconnect();obs254=null}min254(false)}catch(e){}return r}}catch(e){}
/* later learn layers rebuild parts of the path after shell(), so watch #curnode once learn() has finished */
try{const _le254=learn;learn=function(){const r=_le254.apply(this,arguments);try{setTimeout(wire254,60)}catch(e){}return r}}catch(e){}

/* ---- keyboard up (phones): get out of the way ---- */
try{const typing=e=>{const t=e.target;return t&&(t.tagName=="INPUT"||t.tagName=="TEXTAREA"||t.isContentEditable)&&!/^(button|checkbox|radio|range)$/.test(t.type||"")};
 const coarse=()=>matchMedia("(pointer:coarse)").matches;
 document.addEventListener("focusin",e=>{if(coarse()&&typing(e))document.body.classList.add("kb254")});
 document.addEventListener("focusout",()=>document.body.classList.remove("kb254"))}catch(e){}

/* ---- admin toggle row next to v239's ---- */
try{const _set254=settings;settings=function(){const r=_set254.apply(this,arguments);
 try{const g=$("#f239");if(g&&!g.querySelector('[data-f="nav2"]')){const on=fOn239("nav2");
  g.insertAdjacentHTML("beforeend",`<div class="row" style="display:block"><span><b>Floating tab bar</b><small>Learn, Practice and Lab float at the bottom; Field calc gets its own button · only on your devices</small></span><div class="anc175 f239" data-f="nav2"><button data-on="0" aria-pressed="${!on}" onclick="fSet239('nav2',false)">Off</button><button data-on="1" aria-pressed="${on}" onclick="fSet239('nav2',true)">On</button></div></div>`)}}catch(e){}
 return r}}catch(e){}
