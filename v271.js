/* ===== v271 (2026-12-07): paywall screen E, "Get more with Premium", behind FLAG("paywall") (off for everyone) =====
   docs/LAUNCH_PLAN.md Phase 6, design/paywall/mockups2.html #E (Seth picked E), docs/PAYWALL_RESEARCH.md.
   One full-screen sheet serves three placements, all live only when FLAG("paywall") is on (off for everyone, and v219
   hard-offs it in the app while APP.iap is false, so nothing here can show to a user yet):
     (a) the soft, skippable offer once, right after the first lesson in onboarding (before the daily-goal sheet),
     (b) the hard stop on a locked unit: replaces v176's paySheet176 (the stop UI that open176 / startId / labOpen call),
         "No thanks" just closes, the unit stays locked, the path is unchanged,
     (c) a "Premium" row in Settings.
   Seth's rule: Free must not look like it does a lot. Premium-only rows first (dash under Free), the only Free check
   last, no extra rows where Free gets a check, the course count comes from LS at runtime.
   No purchase code in this build: buy271(plan) and restore271() are stubs that show a toast. st.prem is never set here.
   Prices live in PRICE271 only; setPrices271() is the single place the store's localized strings (RevenueCat
   offerings, v1.1) replace the defaults. No "$" in any markup. Reads open176, never replaces it (v270 tester grants
   open the gate through it). New st field: st.pw271 (add-only, "the onboarding offer was shown"). */

/* ---------- 1. prices: one object, one setter ---------- */
const PRICE271={yearly:"$44.99",yearlyMo:"$3.75",monthly:"$4.99",trialDays:7};/* decided defaults (LAUNCH_PLAN Phase 6) */
function setPrices271(o){/* v1.1: call with {yearly,yearlyMo,monthly,trialDays} built from the store's localized product strings */
 try{if(o&&typeof o=="object")["yearly","yearlyMo","monthly","trialDays"].forEach(k=>{if(o[k]!=null&&o[k]!=="")PRICE271[k]=o[k]})}catch(e){}return PRICE271}

/* ---------- 2. look: app tokens only (dark and light) ---------- */
try{const s=document.createElement("style");s.id="css271";s.textContent=`
.sheet.pw271{max-width:none;width:100%;height:100vh;height:100dvh;max-height:none;border-radius:0;border:0;background:var(--bg);padding:0;overflow-y:auto;overflow-x:hidden;
 display:flex;flex-direction:column;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none}
.sheet.pw271::-webkit-scrollbar{display:none}
.pw271 .grabzone{display:none}
.pw271 .pwx{position:sticky;top:0;z-index:3;align-self:flex-end;flex:none;width:44px;height:44px;margin:calc(8px + env(safe-area-inset-top)) 8px -52px 0;display:grid;place-items:center;color:var(--mu);border-radius:50%}
.pw271 .pwx svg{width:22px;height:22px}
.pw271 .pwb{flex:1 0 auto;display:flex;flex-direction:column;width:100%;max-width:460px;margin:0 auto;padding:calc(56px + env(safe-area-inset-top)) 24px calc(14px + env(safe-area-inset-bottom))}
.pw271 .pwic{display:block;width:64px;height:64px;border-radius:15px;margin:clamp(0px,4vh,32px) auto 0}
.pw271 h2.pwt{margin:20px 0 0;font-size:28px;line-height:1.15;font-weight:800;letter-spacing:-.02em;text-align:center;color:var(--tx)}
.pw271 .pwtab{margin-top:28px;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--s1)}
.pw271 .pwr{display:grid;grid-template-columns:1fr 56px 84px;align-items:center;min-height:52px;padding:0 14px;border-top:1px solid var(--line);font-size:15px;color:var(--tx)}
.pw271 .pwr.h{min-height:0;border-top:0;padding:12px 16px 8px;font-size:12px;font-weight:700;letter-spacing:.05em;color:var(--fa)}
.pw271 .pwr>span+span{text-align:center;display:flex;justify-content:center}
.pw271 .pwr.h .pp{background:var(--blue);color:#fff;border-radius:99px;padding:3px 0;display:block;width:100%}
.pw271 .pwr svg{width:17px;height:17px;stroke-width:3}
.pw271 .pwr .ck{color:var(--blue)}.pw271 .pwr .ck.f{color:var(--mu)}.pw271 .pwr .ds{color:var(--fa)}
.pw271 .pwsp{flex:1 1 24px;min-height:24px}
.pw271 .pwpl{display:flex;align-items:center;gap:12px;width:100%;text-align:left;position:relative;margin-top:12px;padding:13px 16px;border:1.5px solid var(--line);border-radius:14px;background:var(--s1);color:var(--tx)}
.pw271 .pwpl.on{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 9%,var(--s1))}
.pw271 .pwpl:first-of-type{margin-top:14px}
.pw271 .pwrd{width:22px;height:22px;border-radius:50%;border:2px solid var(--line);flex:none;display:grid;place-items:center;color:#fff}
.pw271 .pwrd svg{width:12px;height:12px;stroke-width:4;opacity:0}
.pw271 .on .pwrd{border-color:var(--blue);background:var(--blue)}.pw271 .on .pwrd svg{opacity:1}
.pw271 .pwpl b{flex:1;font-size:16px;font-weight:600}
.pw271 .pwpr{text-align:right;font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-variant-numeric:tabular-nums}
.pw271 .pwpr i{display:block;font-style:normal;font-weight:600;font-size:16px}.pw271 .pwpr small{display:block;font-size:13px;color:var(--mu)}
.pw271 .pwtag{position:absolute;top:-11px;right:14px;font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--blue);color:#fff}
.pw271 .pwmo{display:none}.pw271.all .pwmo{display:flex}
.pw271 .pwall{display:block;text-align:center;width:100%;min-height:44px;margin-top:4px;font-size:15px;color:var(--mu)}.pw271.all .pwall{display:none}
.pw271 .pwcta{position:sticky;bottom:0;z-index:2;margin-top:4px;padding:8px 0 4px;background:linear-gradient(transparent,var(--bg) 14px)}
.pw271 .pwno{display:block;text-align:center;width:100%;min-height:44px;margin-top:2px;font-size:15px;font-weight:600;color:var(--mu)}
.pw271 .pwfine{margin:6px 0 0;font-size:12px;line-height:1.5;color:var(--fa);text-align:center}
.pw271 .pwfine button,.pw271 .pwfine a{color:var(--mu);text-decoration:underline;font:inherit;padding:6px 2px}
@media (max-height:700px){.pw271 .pwb{padding-top:calc(44px + env(safe-area-inset-top))}.pw271 .pwic{margin-top:0}.pw271 h2.pwt{margin-top:14px;font-size:26px}.pw271 .pwtab{margin-top:18px}.pw271 .pwr{min-height:46px}.pw271 .pwsp{flex-basis:12px;min-height:12px}}
`;document.head.appendChild(s)}catch(e){}

/* ---------- 3. the screen ---------- */
let PW271={plan:"y",where:"",cb:null,live:false};
const pwN271=()=>{try{return new Set(LS.map(l=>l.sub)).size}catch(e){return 0}};
const pwE271=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function paywall271(where,cb){try{
 const P=PRICE271,n=pwN271(),d=P.trialDays;
 PW271={plan:"y",where:where||"",cb:typeof cb=="function"?cb:null,live:true};
 const row=(t,free)=>`<div class="pwr"><span>${t}</span><span>${free?`<i class="ck f">${IC.check}</i>`:`<i class="ds" aria-label="Not included">—</i>`}</span><span><i class="ck">${IC.check}</i></span></div>`;
 sheet(`<div class="pwx"><button type="button" class="pwxb" onclick="pw271Close()" aria-label="Close" style="width:44px;height:44px;display:grid;place-items:center;color:var(--mu)">${IC.x}</button></div>
<div class="pwb">
 <img class="pwic" src="icon-192.png" alt="" width="64" height="64">
 <h2 class="pwt">Get more with Premium</h2>
 <div class="pwtab" role="table" aria-label="Free and Premium compared">
  <div class="pwr h" role="row"><span></span><span>FREE</span><span><b class="pp">PREMIUM</b></span></div>
  ${row(n?`All ${n} courses`:"Every course",0)}${row("Every unit and level",0)}${row("Every lab",0)}${row("Unit 1 of 3 courses",1)}
 </div>
 <div class="pwsp"></div>
 <button type="button" class="pwpl on" id="pw271y" role="radio" aria-checked="true" onclick="pw271Pick('y')"><span class="pwtag">${d} days free</span><span class="pwrd">${IC.check}</span><b>Yearly</b><span class="pwpr"><i>${pwE271(P.yearly)}</i><small>${pwE271(P.yearlyMo)}/mo</small></span></button>
 <button type="button" class="pwpl pwmo" id="pw271m" role="radio" aria-checked="false" onclick="pw271Pick('m')"><span class="pwrd">${IC.check}</span><b>Monthly</b><span class="pwpr"><i>${pwE271(P.monthly)}</i></span></button>
 <button type="button" class="pwall" onclick="pw271All()">See all plans</button>
 <div class="pwcta"><button type="button" class="btn" id="pw271go" onclick="buy271(PW271.plan)">Try ${d} days free</button></div>
 <button type="button" class="pwno" onclick="pw271Close()">No thanks</button>
 <p class="pwfine" id="pw271fine"></p>
 <p class="pwfine" style="margin-top:0"><button type="button" onclick="restore271()">Restore purchases</button> · <a href="terms.html">Terms</a> · <a href="privacy.html">Privacy</a></p>
</div>`,null,"pw271");
 pw271Fine()}catch(e){try{console.warn("paywall271",e)}catch(x){}}}
function pw271Fine(){const f=document.getElementById("pw271fine");if(!f)return;const P=PRICE271;
 f.textContent=PW271.plan=="y"?`${P.trialDays} days free, then ${P.yearly}/year. Renews automatically; cancel anytime in your Apple ID settings.`
  :`${P.monthly}/month. Renews automatically; cancel anytime in your Apple ID settings.`}
function pw271Pick(p){PW271.plan=p;const y=document.getElementById("pw271y"),m=document.getElementById("pw271m"),g=document.getElementById("pw271go");
 if(y){y.classList.toggle("on",p=="y");y.setAttribute("aria-checked",p=="y")}if(m){m.classList.toggle("on",p=="m");m.setAttribute("aria-checked",p=="m")}
 if(g)g.textContent=p=="y"?`Try ${PRICE271.trialDays} days free`:"Subscribe";pw271Fine()}
function pw271All(){const s=document.querySelector(".sheet.pw271");if(s){s.classList.add("all");const m=document.getElementById("pw271m");m&&m.scrollIntoView({block:"nearest",behavior:"smooth"})}}
function pw271Close(){const cb=PW271.cb;PW271.cb=null;PW271.live=false;try{closeSheet()}catch(e){}if(cb){try{setTimeout(cb,360)}catch(e){}}}

/* ---------- 4. stubs: no purchase code until RevenueCat (v1.1, APP.iap) ---------- */
function buy271(plan){try{toast48("Purchases aren’t on yet.")}catch(e){}}/* v1.1: start the RevenueCat purchase for plan "y"|"m" here */
function restore271(){try{toast48("Nothing to restore yet.")}catch(e){}}/* v1.1: RevenueCat restorePurchases */

/* ---------- 5. placements (all behind FLAG("paywall")) ---------- */
const pwOn271=()=>{try{return !!FLAG("paywall")&&!(typeof prem176=="function"&&prem176())}catch(e){return false}};
/* (b) hard stop on a locked unit or lab: replace the stop UI that open176 callers use; read open176, never replace it */
try{const _ps271=paySheet176;paySheet176=function(){if(FLAG("paywall"))return paywall271("unit");return _ps271.apply(this,arguments)}}catch(e){}
/* (a) soft offer once after the first lesson, before the daily-goal sheet; "No thanks" carries on to the goal sheet */
try{const _g271=goal176;goal176=function(){try{
  if(pwOn271()&&st.ob176=="goal"&&view=="learn"&&!$("#scrim")&&Object.keys(st.done||{}).length&&!st.pw271){
   st.pw271=1;save();const self=this,a=arguments;paywall271("onboard",()=>{try{_g271.apply(self,a)}catch(e){}});return}}catch(e){}
  return _g271.apply(this,arguments)}}catch(e){}
/* (c) Settings → Premium row, flag on only. v269 (Settings hub) may expose a hook; otherwise insert into the current DOM. */
function pwRow271(){const act=(typeof prem176=="function"&&prem176());
 return `<button class="row" id="pw271row" onclick="${act?"toast48('You have Premium.')":"paywall271('settings')"}"><span><b>Premium</b><small>${act?"Active":"Every course, every unit, every lab"}</small></span>${IC.chevR}</button>`}
try{const _set271=settings;settings=function(){const r=_set271.apply(this,arguments);try{
  if(FLAG("paywall")&&!document.getElementById("pw271row")){
   if(typeof window.addSettingsRow=="function"){try{window.addSettingsRow({id:"pw271row",html:pwRow271(),after:"top"})}catch(e){}}
   if(!document.getElementById("pw271row")){const pad=document.querySelector(".pad"),pv=document.getElementById("priv136"),gl=pv&&pv.previousElementSibling;
    const h=`<p class="gl">Premium</p><div class="group">${pwRow271()}</div>`;
    if(gl&&gl.classList&&gl.classList.contains("gl"))gl.insertAdjacentHTML("beforebegin",h);else if(pad)pad.insertAdjacentHTML("beforeend",h)}}
 }catch(e){}return r}}catch(e){}
