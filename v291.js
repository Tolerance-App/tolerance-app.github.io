/* ===== v291 (2026-12-08): purchases (RevenueCat), docs/PAYWALL_BUILD.md W1 =====
   Turns the v271 paywall stubs into real purchases in the iOS app. Does nothing on the website (APP.native false).
   Seth's top rule: no backdoors. Fail closed: no key, no plugin, no answer = locked.
   1. APP.iap is set here, from the native iOS build only. Never from a flag, URL, storage or Firestore. (v219 hard-offs
      FLAG("paywall") while APP.iap is false; v289 bakes it on only with APP.iap.)
   2. RC291 is the one config object: the public iOS SDK key (appl_..., made to ship in apps), the entitlement id and the offering.
   3. Identity: Purchases.configure with appUserID = NET.uid once it exists; logIn if the uid changes later.
   4. Premium comes from one place: ent273Set(active, until), after getCustomerInfo (start, resume, purchase, restore).
      A definite "not active" answer clears it; an error (offline) leaves the cache alone. Unknown expiry = 3 days.
   5. buy271 / restore271 replace the v271 stubs. One purchase in flight at a time, cancel is quiet.
   6. Prices come from the store's offering (setPrices271); until it answers the app shows "…", never a hard-coded "$".
   7. Settings → Premium: status, renewal date, Manage subscription, Restore.
   Nothing here lowers or removes progress. st is never touched. */

/* ---------- 1. config + iap ---------- */
const RC291={key:"appl_yEZUwyKJpcLrQfVuGjePnVkxnjl",/* RevenueCat public iOS SDK key (public by design; Project Tolerance → API keys). Empty = purchases off. */
 ent:"premium",offering:"default",pkg:{y:["$rc_annual","ANNUAL"],m:["$rc_monthly","MONTHLY"]},GRACE:3*864e5,
 manage:"https://apps.apple.com/account/subscriptions"};
try{if(window.APP&&APP.native&&APP.platform=="ios")APP.iap=true}catch(e){}
const rcOn291=()=>{try{return !!(window.APP&&APP.native&&APP.iap)}catch(e){return false}};
const rcP291=()=>{try{return (window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Purchases)||null}catch(e){return null}};
const RC291st={cfg:0,uid:"",q:Promise.resolve(),busy:0,pk:null,loading:null,ci:null,last:0,until:0,trial:0};
const q291=f=>{const p=RC291st.q.then(f,f);RC291st.q=p.catch(()=>{});return p};/* purchases calls run one at a time */
const say291=s=>{try{toast48(s)}catch(e){}};
const rcErr291=e=>({cancel:!!(e&&(e.userCancelled===true||e.code==="1"||e.code===1)),pending:!!(e&&(e.code==="20"||e.code===20))});

if(rcOn291()){
/* the paywall is live in the app because the build has purchases (APP.iap), not because a remote flag says so.
   v289 bakes FLAG("paywall") to "APP.iap and the remote flag", and the remote flag is off, so decide it here. Website: unchanged (false). */
try{const _fl291=FLAG;FLAG=function(name){if(name=="paywall")return !!(window.APP&&APP.native&&APP.iap);return _fl291.apply(this,arguments)}}catch(e){}
/* prices are blank until the store answers: no hard-coded "$" in the app */
try{PRICE271.yearly=PRICE271.yearlyMo=PRICE271.monthly="…";PRICE271.trialDays=0}catch(e){}

/* ---------- 3. configure / log in ---------- */
async function cfg291(){const P=rcP291(),u=uid270();if(!P||!RC291.key||!u)return null;
 if(!RC291st.cfg){await P.configure({apiKey:RC291.key,appUserID:u});RC291st.cfg=1;RC291st.uid=u}
 else if(RC291st.uid!==u){await P.logIn({appUserID:u});RC291st.uid=u;RC291st.pk=null}
 return P}

/* ---------- 4. entitlement: the only road to ent273Set ---------- */
function info291(ci,u){try{if(u&&uid270()!==u)return null;/* the account changed while we waited */
 const act=ci&&ci.entitlements&&ci.entitlements.active;if(!act||typeof act!="object")return null;/* no answer = no change */
 const e=act[RC291.ent];let on=!!(e&&e.isActive!==false),until;
 if(on){const t=e.expirationDate?Date.parse(e.expirationDate):NaN;
  if(isFinite(t)){if(t<=Date.now())on=false;else until=t}else until=Date.now()+RC291.GRACE}
 const was=ent273();ent273Set(on,until);RC291st.ci=ci;RC291st.until=on?until||0:0;
 if(was!==ent273()){try{if(!(SS&&SS.qs)&&view!="lesson"&&view!="calc")rerender()}catch(x){}}
 return on}catch(x){return null}}
function refresh291(force){if(!force&&Date.now()-RC291st.last<15e3)return Promise.resolve();RC291st.last=Date.now();
 return q291(async()=>{const u=uid270();
  if(!RC291.key||!rcP291()){ent273Set(false);return}/* fail closed */
  const P=await cfg291();if(!P)return;const r=await P.getCustomerInfo();info291(r&&r.customerInfo,u)}).catch(()=>{})}

/* ---------- 6. offering and prices ---------- */
const days291=ip=>{if(!ip||ip.price!==0)return 0;const n=+ip.periodNumberOfUnits||0;
 return {DAY:n,WEEK:n*7,MONTH:n*30}[ip.periodUnit]||0};
const find291=(pk,k)=>pk.find(p=>RC291.pkg[k].includes(p.identifier)||RC291.pkg[k].includes(p.packageType));
const money291=(n,cur)=>{try{return new Intl.NumberFormat(undefined,{style:"currency",currency:cur}).format(n)}catch(e){return ""}};
function offers291(force){if(RC291st.pk&&!force)return Promise.resolve(RC291st.pk);if(RC291st.loading)return RC291st.loading;
 return RC291st.loading=q291(async()=>{const P=await cfg291();if(!P)throw new Error("off");
  const o=await P.getOfferings(),off=(o&&o.all&&o.all[RC291.offering])||(o&&o.current);
  const ps=(off&&off.availablePackages)||[],y=find291(ps,"y"),m=find291(ps,"m");if(!y&&!m)throw new Error("none");
  let trial=0;try{const id=y&&y.product&&y.product.identifier;
   if(id&&days291(y.product.introPrice)){const el=await P.checkTrialOrIntroductoryPriceEligibility({productIdentifiers:[id]});
    const s=el&&el[id]&&el[id].status;if(s===2||s==="INTRO_ELIGIBILITY_STATUS_ELIGIBLE")trial=days291(y.product.introPrice)}}catch(e){}
  const yp=y&&y.product,mp=m&&m.product,o2={};
  if(yp){o2.yearly=yp.priceString;o2.yearlyMo=yp.pricePerMonthString||money291(yp.price/12,yp.currencyCode)||""}
  if(mp)o2.monthly=mp.priceString;o2.trialDays=trial;
  setPrices271(o2);RC291st.pk={y,m};RC291st.trial=trial;return RC291st.pk})
  .finally(()=>{RC291st.loading=null}).then(r=>{try{pwFix291()}catch(e){}return r},e=>{try{pwFix291()}catch(x){}throw e})}

/* ---------- 5. buy and restore ---------- */
function lock291(on){try{document.querySelectorAll("#pw271go,.pw271 .pwpl,.pw271 .pwfine button").forEach(b=>{b.disabled=!!on})}catch(e){}}
buy271=async function(plan){
 if(RC291st.busy)return;
 if(!RC291.key||!rcP291()){say291("Purchases aren’t available right now.");return}
 RC291st.busy=1;lock291(true);const u=uid270();
 try{
  if(!u){say291("Connect to the internet once, then try again.");return}
  const pk=await offers291().catch(()=>null),a=pk&&pk[plan=="m"?"m":"y"];
  if(!a){say291("Couldn’t reach the App Store. Check your connection and try again.");return}
  let r;try{r=await q291(async()=>(await cfg291()).purchasePackage({aPackage:a}))}
  catch(e){const k=rcErr291(e);
   if(k.cancel)return;
   if(k.pending){say291("Your purchase is waiting for approval. Premium turns on when it’s approved.");return}
   /* it may have gone through even though the call failed: ask once before saying anything */
   const ok=await q291(async()=>info291((await (await cfg291()).getCustomerInfo()).customerInfo,u)).catch(()=>null);
   if(ok!==true)say291("That didn’t go through. Try again, or tap Restore purchases.");else done291();
   return}
  if(info291(r&&r.customerInfo,u)===true)done291();
  else say291("Your purchase is waiting for approval. Premium turns on when it’s approved.")
 }finally{RC291st.busy=0;lock291(false)}}
function done291(){say291("Premium is on. Thank you.");try{if(PW271.live)pw271Close()}catch(e){}try{if(!(SS&&SS.qs))rerender()}catch(e){}}
restore271=async function(){
 if(RC291st.busy)return;
 if(!RC291.key||!rcP291()){say291("Purchases aren’t available right now.");return}
 RC291st.busy=1;lock291(true);const u=uid270();
 try{if(!u){say291("Connect to the internet once, then try again.");return}
  const r=await q291(async()=>(await cfg291()).restorePurchases()),on=info291(r&&r.customerInfo,u);
  if(on===true)done291();else if(on===false)say291("No purchases found.");else say291("Couldn’t check. Try again.")
 }catch(e){say291("Couldn’t reach the App Store. Check your connection and try again.")}
 finally{RC291st.busy=0;lock291(false)}}

/* ---------- 8. screen E: store prices, plain terms ---------- */
const term291="Payment is charged to your Apple ID when you confirm. It renews automatically unless you cancel at least 24 hours before the period ends. Manage or cancel in your Apple ID settings.";
function pwFix291(){try{if(!(PW271&&PW271.live)||!document.querySelector(".sheet.pw271"))return;
 const P=PRICE271,d=P.trialDays|0,ok=!!RC291st.pk,y=document.getElementById("pw271y"),m=document.getElementById("pw271m"),g=document.getElementById("pw271go");
 if(y){const t=y.querySelector(".pwtag");if(t){t.textContent=`${d} days free`;t.style.display=d?"":"none"}
  const i=y.querySelector(".pwpr i"),s=y.querySelector(".pwpr small");if(i)i.textContent=P.yearly;if(s){s.textContent=ok&&P.yearlyMo?`${P.yearlyMo}/mo`:"";s.style.display=s.textContent?"":"none"}}
 if(m){const i=m.querySelector(".pwpr i");if(i)i.textContent=P.monthly}
 if(g){g.textContent=PW271.plan=="y"&&d?`Try ${d} days free`:"Subscribe";g.disabled=!!RC291st.busy||!RC291.key}
 pw271Fine()}catch(e){}}
try{const _pf291=pw271Fine;pw271Fine=function(){_pf291.apply(this,arguments);try{const f=document.getElementById("pw271fine");if(!f)return;
 const P=PRICE271,d=P.trialDays|0;
 if(!RC291.key||!rcP291()){f.textContent="Purchases aren’t available right now.";return}
 if(!RC291st.pk){f.textContent="Prices load from the App Store when you’re online.";return}
 f.textContent=(PW271.plan=="y"?`${d?d+" days free, then ":""}${P.yearly} per year. `:`${P.monthly} per month. `)+term291}catch(e){}}}catch(e){}
try{const _pp291=pw271Pick;pw271Pick=function(){const r=_pp291.apply(this,arguments);pwFix291();return r}}catch(e){}
try{const _pw291=paywall271;paywall271=function(){const r=_pw291.apply(this,arguments);
 try{pwFix291();if(!RC291st.pk)offers291().catch(()=>{});refresh291()}catch(e){}return r}}catch(e){}

/* ---------- 7. Settings → Premium ---------- */
const own291=()=>{try{return ent273()&&!tester270()}catch(e){return false}};
function until291(){try{return RC291st.until?new Date(RC291st.until).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}):""}catch(e){return ""}}
try{const _row291=pwRow271;pwRow271=function(){let act=false;try{act=prem176()}catch(e){}
 if(!act)return _row291.apply(this,arguments);
 const tester=!own291();
 return `<button class="row" id="pw271row" onclick="${tester?"toast48('You have tester access.')":"sub291()"}"><span><b>Premium</b><small>${tester?"Tester access":"Active. Manage or restore"}</small></span>${IC.chevR}</button>`}}catch(e){}
function sub291(){const u=until291();
 sheet(`<p class="kick blue">Premium</p><h2 class="sht">Active</h2>
 <p class="body">Every course, unit and lab is open.${u?` Current period ends ${esc(u)}.`:""} It renews automatically unless you cancel at least 24 hours before then.</p>
 <button class="btn" onclick="manage291()">Manage subscription</button>
 <button class="btn ghost" onclick="restore271()">Restore purchases</button>
 <button class="btn ghost" onclick="closeSheet()">Done</button>`,"var(--blue)")}
function manage291(){try{if(typeof open204=="function"&&open204(RC291.manage))return}catch(e){}try{window.open(RC291.manage,"_blank")}catch(e){}}

/* ---------- lifecycle: start, resume, account switch ---------- */
try{const _ni291=netInit;netInit=async function(){try{return await _ni291.apply(this,arguments)}finally{try{refresh291(true)}catch(e){}}}}catch(e){}
try{document.addEventListener("visibilitychange",()=>{if(document.visibilityState=="visible")refresh291()})}catch(e){}
try{addEventListener("online",()=>{setTimeout(()=>refresh291(true),1500)})}catch(e){}
/* if the uid shows up or changes without a netInit (account deleted, new account), notice it */
{let last="";setInterval(()=>{try{const u=uid270();if(u&&u!==last){last=u;refresh291(true)}}catch(e){}},4000)}
}
