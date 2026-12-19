/* ===== v301 (2026-12-08): the Premium screen, mockup A (docs/FINAL_BUILD.md M2, M3, S3, S4, M6) =====
   Seth picked mockup A (glass compare table, Yearly and Monthly side by side). One screen for every placement:
   paywall271(where,cb) keeps its signature, so Settings → Premium, the onboarding soft offer and the unit/lab hard
   stop (paySheet176) all open it.
   1. Layout (M2): full screen, safe area counted once, the status-bar cover (body::before, z 65) hidden while it is
      open, opens at the top. Classes are pm-/pwm- because app CSS hits short names (.r .h .no).
   2. Prices (S3/S4): only from the store (offers291 → setPrices271 / RC291st.pk). The last store answer is kept in
      localStorage tol_px301 (display only, grants nothing) so the screen opens with prices. Unknown = "Loading prices…",
      disabled. Save % = round((1 − yearly/(12·monthly))·100) from the store numbers, hidden when it can't be computed.
      Trial wording only when the store says the account is eligible.
   3. Speed (M3): offerings are fetched right after Purchases is configured at start-up; trial eligibility for the
      cached product id runs alongside getOfferings; a customerInfo answer under 60 s old is reused instead of asking
      again (paywall open, the uid poll). Timing in TIM301 and the console ("[pw301] …").
   4. Buying: v291's buy271/restore271 do the work (busy guard, queue, ent273Set via info291). This layer adds the
      busy state, one-line inline results and the "You're Premium" screen, shown only when ent273() is true.
   Who is premium is unchanged: ent273Set (via info291) stays the only setter. Website (APP.iap false): unchanged
   behaviour (buy271/restore271 are v271's "not on yet" toasts). st is never touched. */

/* ---------- 1. timing ---------- */
const TIM301={};
function tim301(k,v){try{const t=Math.round(performance.now());TIM301[k]=v===undefined?t:v;console.log("[pw301] "+k+" "+(v===undefined?t+" ms":JSON.stringify(v)))}catch(e){}}
window.TIM301=TIM301;

/* ---------- 2. Purchases pass-through: timing, fresh customerInfo reuse, eligibility alongside offerings ---------- */
const RCW301={w:null,real:null,ci:null,ciAt:0,ciUid:"",el:null};
const pxGet301=()=>{try{const o=JSON.parse(localStorage.getItem("tol_px301")||"null");return o&&typeof o=="object"&&(o.y||o.m)?o:null}catch(e){return null}};
function tm301(k,p){const s=Math.round(performance.now());TIM301[k+"Start"]=s;
 return Promise.resolve(p).then(r=>{tim301(k,[s,Math.round(performance.now())]);return r},e=>{tim301(k+"Fail",[s,Math.round(performance.now())]);throw e})}
function wrap301(){try{
 if(!(typeof rcOn291=="function"&&rcOn291()))return false;
 const C=window.Capacitor&&Capacitor.Plugins;if(!C)return false;const real=C.Purchases;if(!real)return false;
 if(RCW301.w&&real===RCW301.w)return true;
 const own={
  configure(a){RCW301.ci=null;return tm301("configure",real.configure(a))},
  logIn(a){RCW301.ci=null;return tm301("logIn",real.logIn(a))},
  getCustomerInfo(a){const u=(typeof RC291st!="undefined"&&RC291st.uid)||"";
   if(RCW301.ci&&RCW301.ciUid===u&&Date.now()-RCW301.ciAt<60e3){tim301("customerInfoReused");return Promise.resolve(RCW301.ci)}
   return tm301("customerInfo",real.getCustomerInfo(a)).then(r=>{RCW301.ci=r;RCW301.ciAt=Date.now();RCW301.ciUid=(typeof RC291st!="undefined"&&RC291st.uid)||"";return r})},
  getOfferings(a){RCW301.el=null;
   try{const c=pxGet301();if(c&&c.yid&&typeof real.checkTrialOrIntroductoryPriceEligibility=="function"){
    const p=tm301("eligibility",real.checkTrialOrIntroductoryPriceEligibility({productIdentifiers:[c.yid]}));p.catch(()=>{});
    RCW301.el={id:c.yid,at:Date.now(),p}}}catch(e){}
   return tm301("offerings",real.getOfferings(a))},
  checkTrialOrIntroductoryPriceEligibility(a){const ids=(a&&a.productIdentifiers)||[],el=RCW301.el;RCW301.el=null;
   if(el&&ids.length==1&&ids[0]===el.id&&Date.now()-el.at<60e3){tim301("eligibilityShared");return el.p}
   return tm301("eligibility",real.checkTrialOrIntroductoryPriceEligibility(a))},
  purchasePackage(a){RCW301.ci=null;return tm301("purchase",real.purchasePackage(a))},
  restorePurchases(a){RCW301.ci=null;return tm301("restore",real.restorePurchases(a))}};
 const w=new Proxy(own,{get(t,k){if(k==="then")return undefined;if(Object.prototype.hasOwnProperty.call(t,k))return t[k];
  const v=real[k];return typeof v=="function"?v.bind(real):v}});
 C.Purchases=w;if(C.Purchases!==w)return false;RCW301.w=w;RCW301.real=real;return true}catch(e){return false}}
try{wrap301()}catch(e){}

/* ---------- 3. prices for display: store answer, else the cached last answer, else unknown (website: v271 defaults) ---------- */
const num301=s=>{const m=String(s||"").replace(/[^\d.,]/g,"").replace(/,(\d{2})$/,".$1").replace(/,/g,"");const n=parseFloat(m);return isFinite(n)&&n>0?n:0};
function px301(){try{
 if(!(typeof rcOn291=="function"&&rcOn291())){const P=PRICE271;return {y:P.yearly,ym:P.yearlyMo,m:P.monthly,yn:num301(P.yearly),mn:num301(P.monthly),t:P.trialDays|0,src:"web"}}
 const pk=RC291st.pk;
 if(pk){const yp=pk.y&&pk.y.product,mp=pk.m&&pk.m.product,P=PRICE271;
  return {y:yp?yp.priceString:"",ym:yp?(P.yearlyMo&&P.yearlyMo!=="…"?P.yearlyMo:""):"",m:mp?mp.priceString:"",yn:yp?+yp.price||0:0,mn:mp?+mp.price||0:0,t:RC291st.trial|0,
   yid:yp&&yp.identifier||"",src:"store"}}
 const c=pxGet301();if(c)return Object.assign({},c,{src:"cache"});
 return null}catch(e){return null}}
function pxSave301(){try{const p=px301();if(!p||p.src!="store")return;
 localStorage.setItem("tol_px301",JSON.stringify({y:p.y,ym:p.ym,m:p.m,yn:p.yn,mn:p.mn,t:p.t,yid:p.yid,at:Date.now()}))}catch(e){}}
const save301=p=>{try{if(p&&p.yn>0&&p.mn>0){const s=Math.round((1-p.yn/(12*p.mn))*100);return s>=1&&s<100?s:0}}catch(e){}return 0};
/* offers291 calls setPrices271 just before it stores RC291st.pk: refresh the screen and the cache right after */
try{const _sp301=setPrices271;setPrices271=function(){const r=_sp301.apply(this,arguments);
 setTimeout(()=>{try{if(RC291st&&RC291st.pk){pxSave301();tim301("pricesReady")}upd301()}catch(e){}},0);return r}}catch(e){}

/* ---------- 4. prefetch: right after start-up configures Purchases (v291's netInit refresh is queued first) ---------- */
let PRE301=null;
function pre301(){try{if(!(typeof rcOn291=="function"&&rcOn291())||!RC291.key||!rcP291()||!uid270())return null;wrap301();
 if(RC291st.pk)return Promise.resolve(RC291st.pk);if(PRE301)return PRE301;
 PM301.err=0;tim301("pricesAsk");
 return PRE301=offers291().then(r=>{PRE301=null;upd301();return r},e=>{PRE301=null;PM301.err=1;tim301("pricesFail");upd301();throw e})}catch(e){return null}}
try{const _ni301=netInit;netInit=async function(){try{return await _ni301.apply(this,arguments)}finally{try{const p=pre301();p&&p.catch(()=>{})}catch(e){}}}}catch(e){}
try{addEventListener("online",()=>{setTimeout(()=>{try{if(!RC291st.pk){const p=pre301();p&&p.catch(()=>{})}}catch(e){}},2500)})}catch(e){}

/* ---------- 5. look (mockup A) ---------- */
try{const s=document.createElement("style");s.id="css301";s.textContent=`
/* final pass: No thanks gets a 44 px tap area even where it is drawn 40 px tall */
.pm-no{position:relative}.pm-no::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}

.scrim:has(>.sheet.pwm){padding:0!important;align-items:stretch!important}
html #scrim.scrim:has(>.sheet.pwm){bottom:0}/* v36 runs the phone scrim 120 px past the bottom edge */
body:has(.sheet.pwm)::before{display:none!important}
html:has(#scrim .sheet.pwm){background:var(--bg)}
.sheet.pwm{max-width:none;width:100%;height:100vh;height:100dvh;max-height:none;border-radius:0;border:0;background:var(--bg);padding:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;transform:none;box-shadow:none;opacity:1;overscroll-behavior:contain}
.sheet.pwm::-webkit-scrollbar{display:none}
.sheet.pwm>.grabzone{display:none}
.pwm-root{--bl:#3B8BFF;--bld:#1F5FCC;--or:#FF8A3D;position:relative;isolation:isolate;min-height:100%;display:flex;flex-direction:column}
.pwm-root button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:none;min-height:0;width:auto}
.pwm-root button:focus:not(:focus-visible){outline:none}
.pwm-root .mono{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-variant-numeric:tabular-nums}
.pmA .pm-glow,.pmS .pm-glow{position:absolute;inset:0;z-index:-1;pointer-events:none}
.pmA .pm-glow{background:radial-gradient(70% 30% at 78% 36%,rgba(59,139,255,.26),transparent 72%),radial-gradient(45% 22% at 12% 46%,rgba(255,138,61,.09),transparent 70%),radial-gradient(90% 40% at 50% 0%,rgba(59,139,255,.10),transparent 70%)}
.pmA .pmx{position:absolute;z-index:3;top:calc(2px + env(safe-area-inset-top));right:6px;width:44px;height:44px;display:grid;place-items:center;color:var(--mu);border-radius:50%}
.pmA .pmx svg{width:20px;height:20px}
.pmA .pmb{flex:1 0 auto;display:flex;flex-direction:column;width:100%;max-width:440px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top)) 20px calc(8px + env(safe-area-inset-bottom))}
.pmA .pm-sp{flex:1 1 0;min-height:12px}
.pmA .pm-sp.pm-a{max-height:40px}.pmA .pm-sp.pm-b{max-height:40px}.pmA .pm-sp.pm-c{max-height:48px}.pmA .pm-sp.pm-top{min-height:0;max-height:44px}
.pmA .pmic{display:block;width:48px;height:48px;border-radius:11px;margin:0 auto;box-shadow:0 8px 28px rgba(59,139,255,.28)}
.pmA h2{margin:10px 0 0;font-size:26px;line-height:1.15;font-weight:800;letter-spacing:-.02em;text-align:center;color:var(--tx)}
.pmA .pm-glass{position:relative;border-radius:20px;background:linear-gradient(165deg,rgba(255,255,255,.09),rgba(255,255,255,.025) 42%,rgba(255,255,255,.045));
 border:1px solid rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -1px 0 rgba(0,0,0,.3),0 16px 36px -14px rgba(0,0,0,.7);
 -webkit-backdrop-filter:blur(20px) saturate(160%);backdrop-filter:blur(20px) saturate(160%)}
.pmA .pm-glass::before{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;pointer-events:none;
 background:linear-gradient(165deg,rgba(255,255,255,.38),rgba(255,255,255,0) 30%,rgba(255,255,255,0) 72%,rgba(59,139,255,.45));
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.pmA .pm-tab{padding:4px 0 6px}
.pmA .pm-lane{position:absolute;top:6px;bottom:6px;right:8px;width:80px;border-radius:14px;background:linear-gradient(180deg,rgba(59,139,255,.34),rgba(59,139,255,.12) 55%,rgba(59,139,255,.18));
 box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 0 0 1px rgba(110,170,255,.35),0 6px 18px -6px rgba(59,139,255,.45)}
.pmA .pm-r{position:relative;display:grid;grid-template-columns:1fr 52px 80px;align-items:center;min-height:40px;padding:0 8px 0 16px;font-size:15px;font-weight:500;color:var(--tx)}
.pmA .pm-r+.pm-r{border-top:1px solid rgba(255,255,255,.06)}
.pmA .pm-r.pm-h{min-height:30px;font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--fa)}
.pmA .pm-r.pm-h+.pm-r{border-top:0}
.pmA .pm-r>span+span{display:flex;justify-content:center}
.pmA .pm-r.pm-h .pm-pp{color:#fff}
.pmA .pm-r svg{width:17px;height:17px}
.pmA .pm-ck{color:#CFE2FF}.pmA .pm-ck svg{filter:drop-shadow(0 0 6px rgba(59,139,255,.8))}
.pmA .pm-ck.pm-f{color:var(--mu);filter:none}.pmA .pm-ck.pm-f svg{filter:none}
.pmA .pm-ds{width:12px;height:2px;border-radius:1px;background:var(--fa);opacity:.7}
.pmA .pm-plans{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pmA .pm-plans.pm-one{grid-template-columns:1fr}
.pmA .pm-plan{position:relative;display:flex;flex-direction:column;align-items:flex-start;text-align:left;padding:12px 12px 11px;border-radius:16px;min-height:96px;min-width:0;
 background:linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.02));border:1.5px solid rgba(255,255,255,.10);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
.pwm-root .pm-plan{border:1.5px solid rgba(255,255,255,.10)}
.pmA .pm-plan.pm-on{border-color:var(--bl);background:linear-gradient(165deg,rgba(59,139,255,.22),rgba(59,139,255,.07));box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 8px 22px -10px rgba(59,139,255,.6)}
.pmA .pm-pn{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:var(--tx)}
.pmA .pm-rd{width:18px;height:18px;border-radius:50%;border:2px solid rgba(255,255,255,.22);display:grid;place-items:center;color:#0B0E13;flex:none}
.pmA .pm-rd svg{width:11px;height:11px;opacity:0}
.pmA .pm-on .pm-rd{border-color:var(--bl);background:var(--bl)}.pmA .pm-on .pm-rd svg{opacity:1}
.pmA .pm-pr{margin-top:8px;color:var(--tx);white-space:nowrap}
.pmA .pm-pr b{font-size:22px;font-weight:700;letter-spacing:-.02em}
.pmA .pm-pr i{font-style:normal;font-size:13px;color:var(--tx);margin-left:1px}
.pmA .pm-ps{margin-top:3px;font-size:12px;color:var(--mu);white-space:nowrap}
.pmA .pm-ps .mono{font-size:11.5px}
.pmA .pm-tag{position:absolute;top:-10px;right:10px;font-size:11px;font-weight:700;line-height:1;padding:5px 8px;border-radius:99px;background:var(--or);color:#0B0E13;box-shadow:0 2px 8px rgba(255,138,61,.35)}
.pmA .pm-cta{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:52px;border-radius:14px;background:var(--bl);color:#0B0E13;font-size:17px;font-weight:700;
 box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 4px 0 var(--bld);margin-bottom:4px}
.pwm-root .pm-cta{width:100%;color:#0B0E13;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 4px 0 var(--bld)}
.pwm-root .pm-cta[disabled]{opacity:.55;cursor:default}
.pmA .pm-msg{margin:4px 0 0;font-size:13px;line-height:18px;font-weight:600;color:var(--tx);text-align:center}
.pmA .pm-msg:empty{display:none}
.pmA .pm-no{display:block;width:100%;text-align:center;min-height:44px;font-size:15px;font-weight:600;color:var(--mu)}
.pmA .pm-fine{margin:0;font-size:11.5px;line-height:1.45;color:var(--fa);text-align:center}
.pmA .pm-links{margin:2px 0 0;font-size:12px;line-height:18px;color:var(--fa);text-align:center}
.pmA .pm-links button,.pmA .pm-links a{color:var(--mu);text-decoration:underline;font:inherit;padding:6px 2px;display:inline-block;position:relative}
.pmA .pm-links button::after,.pmA .pm-links a::after{content:"";position:absolute;left:-3px;right:-3px;top:50%;height:44px;transform:translateY(-50%)}
.pmA .pm-spin{width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(11,14,19,.25);border-top-color:#0B0E13;animation:pmspin .8s linear infinite;display:none;flex:none}
@keyframes pmspin{to{transform:rotate(360deg)}}
.pwm-root.busy .pm-spin{display:block}
.pwm-root.busy .pm-dim{opacity:.38;pointer-events:none;transition:opacity .2s}
.pwm-root.busy .pm-cta{pointer-events:none}
@media (min-height:780px){
 .pmA .pmic{width:64px;height:64px;border-radius:15px}
 .pmA h2{margin-top:16px;font-size:28px}
 .pmA .pm-r{min-height:48px}.pmA .pm-r.pm-h{min-height:34px}
 .pmA .pm-plan{min-height:108px;padding:14px 14px 13px}
 .pmA .pm-pr b{font-size:24px}
 .pmA .pm-cta{height:56px}
}
@media (max-height:700px){.pmA .pm-no{min-height:40px}.pmA .pm-sp{min-height:10px}.pmA .pm-sp.pm-top{min-height:0}}
@media (max-width:350px){
 .pmA .pmb{padding-left:16px;padding-right:16px}
 .pmA .pm-plans{gap:8px}.pmA .pm-plan{padding:11px 10px 10px}
 .pmA .pm-pr b{font-size:19px}.pmA .pm-pr i{font-size:12px}
 .pmA h2{font-size:23px}
 .pmA .pm-ps .pm-sep{display:none}.pmA .pm-ps .pm-tr{display:block}
 .pmA .pm-r{font-size:14px;grid-template-columns:1fr 46px 76px}.pmA .pm-lane{width:76px}
}
/* success */
.pmS .pm-glow{background:radial-gradient(60% 34% at 50% 38%,rgba(59,139,255,.30),transparent 72%),radial-gradient(90% 40% at 50% 0%,rgba(59,139,255,.08),transparent 70%)}
.pmS .pmb{flex:1 0 auto;display:flex;flex-direction:column;align-items:center;width:100%;max-width:440px;margin:0 auto;padding:calc(16px + env(safe-area-inset-top)) 24px calc(16px + env(safe-area-inset-bottom))}
.pmS .pm-sp{flex:1 1 0}
.pmS .pm-badge{position:relative;width:96px;height:96px;border-radius:50%;display:grid;place-items:center;color:#fff;
 background:linear-gradient(165deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 50%,rgba(59,139,255,.18));border:1px solid rgba(255,255,255,.10);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -1px 0 rgba(0,0,0,.3),0 14px 40px -10px rgba(59,139,255,.65);
 -webkit-backdrop-filter:blur(20px) saturate(160%);backdrop-filter:blur(20px) saturate(160%);animation:pmpop .5s cubic-bezier(.2,.9,.3,1.2) both}
.pmS .pm-badge i{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:var(--bl);color:#0B0E13;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 0 22px rgba(59,139,255,.7)}
.pmS .pm-badge svg{width:30px;height:30px}
@keyframes pmpop{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.pmS .pm-badge{animation:none}.pmA .pm-spin{animation-duration:2s}}
.pmS h2{margin:28px 0 0;font-size:28px;line-height:1.15;font-weight:800;letter-spacing:-.02em;text-align:center;color:var(--tx)}
.pmS p{margin:10px 0 0;font-size:16px;line-height:1.45;color:var(--mu);text-align:center}
.pmS .pm-cta{display:flex;align-items:center;justify-content:center;width:100%;height:56px;border-radius:14px;background:var(--bl);color:#0B0E13;font-size:17px;font-weight:700;margin-bottom:4px}
/* light theme: the glass is tuned for dark; keep it readable */
[data-theme=light] .pmA .pm-glass,[data-theme=light] .pmA .pm-plan{background:rgba(255,255,255,.75);border-color:var(--line)}
[data-theme=light] .pmA .pm-r+.pm-r{border-top-color:var(--line)}
[data-theme=light] .pmA .pm-ck{color:var(--bl)}[data-theme=light] .pmA .pm-ck svg{filter:none}[data-theme=light] .pmA .pm-ck.pm-f{color:var(--mu)}
[data-theme=light] .pmA .pm-rd{border-color:var(--line)}[data-theme=light] .pmA .pm-r.pm-h .pm-pp{color:var(--bl)}
[data-theme=light] .pmA .pm-plan.pm-on{background:color-mix(in srgb,var(--bl) 10%,#fff);border-color:var(--bl)}
[data-theme=light] .pmS .pm-badge{background:rgba(255,255,255,.8);border-color:var(--line)}
`;document.head.appendChild(s)}catch(e){}

/* ---------- 6. the screen ---------- */
let PM301={on:false,where:"",cb:null,plan:"y",busy:0,err:0,done:0};
const CK301=w=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const on301=()=>{try{return PM301.on&&!!document.querySelector("#scrim .sheet.pwm .pmA")}catch(e){return false}};
const iap301=()=>{try{return typeof rcOn291=="function"&&rcOn291()}catch(e){return false}};
function html301(){const n=pwN271(),ck=`<span class="pm-ck">${CK301(3.2)}</span>`,no=`<span><i class="pm-ds" aria-label="Not included"></i></span>`;
 const row=(t,free)=>`<div class="pm-r" role="row"><span>${t}</span>${free?`<span class="pm-ck pm-f">${CK301(3.2)}</span>`:no}${ck}</div>`;
 return `<div class="pwm-root pmA pw271">
 <div class="pm-glow"></div>
 <button type="button" class="pmx pm-dim" aria-label="Close" onclick="close301()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="pmb">
  <div class="pm-sp pm-top"></div>
  <img class="pmic" src="icon-192.png" alt="" width="64" height="64">
  <h2>Get more with Premium</h2>
  <div class="pm-sp pm-a"></div>
  <div class="pm-glass pm-tab pm-dim" role="table" aria-label="Free and Premium compared">
   <div class="pm-lane" aria-hidden="true"></div>
   <div class="pm-r pm-h" role="row"><span></span><span>FREE</span><span class="pm-pp">PREMIUM</span></div>
   ${row(n?`All ${n} courses`:"Every course",0)}${row("Every unit and level",0)}${row("Every lab",0)}${row("Unit 1 of 3 courses",1)}
  </div>
  <div class="pm-sp pm-b"></div>
  <div class="pm-plans pm-dim" role="radiogroup" aria-label="Plan">
   <button type="button" class="pm-plan pm-on" id="pm301y" role="radio" aria-checked="true" onclick="pick301('y')"><span class="pm-tag" hidden></span>
    <span class="pm-pn"><span class="pm-rd">${CK301(4)}</span>Yearly</span>
    <span class="pm-pr mono"><b>…</b><i>/year</i></span>
    <span class="pm-ps">&nbsp;</span></button>
   <button type="button" class="pm-plan" id="pm301m" role="radio" aria-checked="false" onclick="pick301('m')">
    <span class="pm-pn"><span class="pm-rd">${CK301(4)}</span>Monthly</span>
    <span class="pm-pr mono"><b>…</b><i>/month</i></span>
    <span class="pm-ps">&nbsp;</span></button>
  </div>
  <div class="pm-sp pm-c"></div>
  <button type="button" class="pm-cta" id="pm301go" onclick="go301()"><span class="pm-spin" aria-hidden="true"></span><span class="pm-lbl">Loading prices…</span></button>
  <p class="pm-msg" id="pm301msg" role="status" aria-live="polite"></p>
  <button type="button" class="pm-no pm-dim" onclick="close301()">No thanks</button>
  <p class="pm-fine pm-dim" id="pm301fine"></p>
  <p class="pm-links pm-dim"><button type="button" onclick="rest301()">Restore purchases</button> · <a href="terms.html">Terms</a> · <a href="privacy.html" id="pm301priv">Privacy</a></p>
 </div>
</div>`}
const E301=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function upd301(){try{if(!on301())return;const p=px301(),y=document.getElementById("pm301y"),m=document.getElementById("pm301m"),g=document.getElementById("pm301go"),
 f=document.getElementById("pm301fine"),pl=document.querySelector(".pmA .pm-plans");if(!y||!m||!g)return;
 const hasY=!p||!!p.y,hasM=!p||!!p.m;
 if(p&&!hasY&&PM301.plan=="y")PM301.plan="m";if(p&&!hasM&&PM301.plan=="m")PM301.plan="y";
 y.hidden=!hasY;m.hidden=!hasM;if(pl)pl.classList.toggle("pm-one",!(hasY&&hasM));
 const t=p?p.t|0:0,sv=save301(p),tag=y.querySelector(".pm-tag");
 if(tag){tag.textContent=sv?`Save ${sv}%`:"";tag.hidden=!sv}
 y.querySelector(".pm-pr b").textContent=p&&p.y?p.y:"…";m.querySelector(".pm-pr b").textContent=p&&p.m?p.m:"…";
 const ys=y.querySelector(".pm-ps");ys.innerHTML=p&&p.y?`${p.ym?`<span class="mono">${E301(p.ym)}/mo</span><span class="pm-sep"> · </span>`:""}<span class="pm-tr">${t?`${t} days free`:"Billed yearly"}</span>`:"&nbsp;";
 m.querySelector(".pm-ps").textContent=p&&p.m?"Billed monthly":" ";
 [["y",y],["m",m]].forEach(([k,b])=>{b.classList.toggle("pm-on",PM301.plan==k);b.setAttribute("aria-checked",PM301.plan==k)});
 const avail=!iap301()||(RC291.key&&rcP291());
 if(!PM301.busy){const lb=g.querySelector(".pm-lbl");
  if(!p){lb.textContent=!avail?"Not available right now":PM301.err?"Try again":"Loading prices…";g.disabled=!PM301.err||!avail;
   /* never "Loading prices…" forever (offline first open, a store call that never answers): after 8 s say so */
   if(avail&&!PM301.err&&!PM301.wd)PM301.wd=setTimeout(()=>{PM301.wd=0;try{if(!(typeof px301=="function"?px301():RC291st.pk)&&document.getElementById("pm301go")){PM301.err=1;upd301()}}catch(e){}},8000)}
  else{lb.textContent=PM301.plan=="y"?(t?`Try ${t} days free`:`Subscribe for ${p.y}/year`):`Subscribe for ${p.m}/month`;g.disabled=!avail}}
 if(iap301()&&!avail)msg301("Purchases aren’t available right now.");
 else if(PM301.err&&!p)msg301("Couldn’t reach the App Store. Try again.");
 if(f){const rn="Renews automatically unless cancelled at least 24 hours before the end of the period. Manage in your Apple ID settings.";
  f.textContent=!p?"Prices load from the App Store when you’re online.":PM301.plan=="y"?`${t?`${t} days free, then `:""}${p.y}/year. ${rn}`:`${p.m}/month. ${rn}`}
}catch(e){try{console.warn("upd301",e)}catch(x){}}}
function msg301(s){const e=document.getElementById("pm301msg");if(e)e.textContent=s||""}
function pick301(k){if(PM301.busy)return;PM301.plan=k=="m"?"m":"y";try{PW271.plan=PM301.plan}catch(e){}if(!PM301.err)msg301("");upd301()}
function busy301(on,label){PM301.busy=on?1:0;clearTimeout(PM301.bt);
 /* a purchase or restore that never comes back must not trap the user: after 90 s the screen can be closed again
    (v291's own busy flag still stops a second purchase while the first is in flight) */
 if(on)PM301.bt=setTimeout(()=>{try{if(PM301.busy){PM301.busy=0;busy301(false)}}catch(e){}},90000);const r=document.querySelector(".pmA"),g=document.getElementById("pm301go");if(!r)return;
 r.classList.toggle("busy",!!on);r.setAttribute("aria-busy",on?"true":"false");
 r.querySelectorAll(".pm-dim").forEach(e=>{if(on)e.setAttribute("inert","");else e.removeAttribute("inert")});
 if(g){if(on){g.querySelector(".pm-lbl").textContent=label||"Opening App Store…";g.setAttribute("aria-disabled","true")}else{g.removeAttribute("aria-disabled");upd301()}}}
function close301(){if(PM301.busy)return;const cb=PM301.cb;PM301.cb=null;PM301.on=false;try{PW271.live=false}catch(e){}try{closeSheet()}catch(e){}if(cb){try{setTimeout(cb,360)}catch(e){}}}
function show301(){sheet(html301(),null,"pwm");
 const sh=document.querySelector("#scrim .sheet.pwm");
 if(sh){sh.scrollTop=0;
  /* full-screen page: no pull-down-to-close (v172), which would skip the onboarding callback or close mid-purchase */
  const r=sh.querySelector(".pwm-root");r&&r.addEventListener("touchstart",e=>e.stopPropagation(),{passive:true})}}
function open301(where,cb){
 try{wrap301()}catch(e){}
 PM301={on:true,where:where||"",cb:typeof cb=="function"?cb:null,plan:"y",busy:0,err:0,done:0};
 try{PW271={plan:"y",where:where||"",cb:null,live:false}}catch(e){}/* live:false: v291's done291 must not close this screen */
 show301();tim301("open");upd301();
 if(iap301()){try{if(!RC291st.pk){const p=pre301();p&&p.catch(()=>{})}
  if(Date.now()-Math.max(RC291st.last||0,RCW301.ciAt||0)>60e3)refresh291()}catch(e){}}}

/* ---------- 7. buy / restore: v291 does the work, this shows it ---------- */
const MSG301=/^(Purchases aren|Connect to the internet|Couldn’t reach|Your purchase is waiting|That didn’t go through|Premium is on|No purchases found|Couldn’t check)/;
async function run301(kind,fn){
 if(PM301.busy)return;try{if(RC291st.busy)return}catch(e){}
 tim301(kind=="buy"?"tap":"restoreTap");msg301("");busy301(true,kind=="buy"?"Opening App Store…":"Checking purchases…");
 const got=[],t0=toast48,mine=function(s){try{if(PM301.on&&PM301.busy&&MSG301.test(String(s))){got.push(String(s));return}}catch(e){}return t0.apply(this,arguments)};
 toast48=mine;
 try{await fn()}catch(e){got.push("Couldn’t reach")}
 finally{if(toast48===mine)toast48=t0}
 tim301(kind+"End",got.slice());
 const has=re=>got.some(s=>re.test(s));
 if(!PM301.on){PM301.busy=0;return}
 /* info291/done291 re-render the path when Premium turns on, and every screen render (bare) closes the open sheet.
    Put the screen back in the same task (no frame in between), then show the result on it. */
 if(!on301()){show301();busy301(true);upd301()}
 if(has(/^Premium is on/)&&ent273()){
  if(kind=="restore"){busy301(false);msg301("Restored");setTimeout(()=>{if(on301())ok301()},700)}else ok301();return}
 busy301(false);
 let m="";
 if(has(/^Premium is on/))m="Couldn’t confirm Premium yet. Tap Restore purchases.";
 else if(has(/^No purchases found/))m="No purchases found";
 else if(has(/^Your purchase is waiting/))m="Waiting for approval. Premium turns on when it’s approved.";
 else if(has(/^That didn’t go through/))m="That didn’t go through. Try again.";
 else if(has(/^Connect to the internet/))m="Connect to the internet once, then try again.";
 else if(has(/^Purchases aren/))m="Purchases aren’t available right now.";
 else if(got.length)m="Couldn’t reach the App Store. Try again.";
 msg301(m)/* nothing said = cancelled: quiet reset */}
function go301(){
 if(PM301.busy)return;
 if(!iap301()){try{buy271(PM301.plan)}catch(e){}return}/* website: v271's behaviour, unchanged */
 if(!px301()){/* prices unknown: the button only shows when the last ask failed ("Try again") */
  /* retry without the full busy state: the X stays usable, and a store call that never answers gives up after 8 s */
  PRE301=null;const p=pre301(),g=document.getElementById("pm301go");if(!p)return;
  if(g){g.disabled=true;g.querySelector(".pm-lbl").textContent="Loading prices…"}msg301("");PM301.err=0;
  let done=0;const fin=ok=>{if(done)return;done=1;if(!ok)PM301.err=1;upd301();if(!ok)msg301("Couldn’t reach the App Store. Try again.")};
  p.then(()=>fin(true),()=>fin(false));setTimeout(()=>{if(!px301())fin(false)},8000);return}
 try{wrap301()}catch(e){}
 run301("buy",()=>buy271(PM301.plan))}
function rest301(){if(PM301.busy)return;if(!iap301()){try{restore271()}catch(e){}return}try{wrap301()}catch(e){}run301("restore",()=>restore271())}

/* ---------- 8. "You're Premium" ---------- */
function ok301(){try{if(!ent273())return;const r=document.querySelector("#scrim .sheet.pwm .pmA");if(!r)return;PM301.done=1;PM301.busy=0;
 r.outerHTML=`<div class="pwm-root pmS"><div class="pm-glow"></div><div class="pmb"><div class="pm-sp"></div>
 <div class="pm-badge"><i>${CK301(3.4)}</i></div><h2>You’re Premium</h2><p>Every course, unit and lab is open.</p>
 <div class="pm-sp" style="flex-grow:1.4"></div><button type="button" class="pm-cta" id="pm301ok" onclick="start301()">Start learning</button></div></div>`;
 const sh=document.querySelector("#scrim .sheet.pwm");if(sh){sh.scrollTop=0;const n=sh.querySelector(".pmS");n&&n.addEventListener("touchstart",e=>e.stopPropagation(),{passive:true})}
 const b=document.getElementById("pm301ok");b&&b.focus({preventScroll:true});tim301("success")}catch(e){}}
function start301(){const cb=PM301.cb;PM301={on:false,where:"",cb:null,plan:"y",busy:0,err:0,done:0};try{closeSheet()}catch(e){}
 setTimeout(()=>{try{if(!(SS&&SS.qs))rerender()}catch(e){}if(cb){try{cb()}catch(e){}}},300)}

/* ---------- 9. every placement opens this screen ---------- */
try{const _pw301=paywall271;paywall271=function(where,cb){try{return open301(where,cb)}catch(e){try{console.warn("paywall301",e)}catch(x){}return _pw301.apply(this,arguments)}}}catch(e){}
