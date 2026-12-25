/* ===== v290 (2026-12-07): App Review second-pass polish (docs/APPSTORE_REVIEW_PLAN.md) =====
   1. Settings → Help and feedback: "Contact support" row (web and app). Shows tolerance.app.help@gmail.com; a tap copies
      it and shows the usual toast. No mailto: (no other row uses one; the iPhone app has no mail handler guarantee).
   2. Settings → Privacy and legal: "Open-source licences" row, opened like the Privacy and Terms rows (about.html#licences).
   3. APP only: the first-run sheet hsAsk (v219 "Played Tolerance before?") loses its website wording: "Have a progress code?",
      and "I'm new here" is the primary button. The web sheet is unchanged.
   4. Web and app: "Settings → Progress" in sheets and messages becomes "Settings → Account and progress" (the real category
      label, v269). Done in a sheet() wrapper plus the one textContent message in sorryCopy43, and in old NEWS text.
   5. APP only: the Settings footer shows "Backed up online" / "Saved on this device. It will back up when you're online."
      (no uid, no error codes). The web keeps the v274 diagnostic.
   6. Off/On pills (.seg220 button, 46x34) get a 44 px tall hit area (transparent ::after, same looks, same layout).
      Test out (.tout179), Guide (.gbk) and the feedback flag already have 44 px ::after boxes (v170/v179/v282): measured, unchanged. */

try{FB.ver="b290"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:["Settings → Help and feedback has a Contact support row: tap it to copy our support email."]})}catch(e){}

const SUP290="tolerance.app.help@gmail.com";
const APP290=!!(window.APP&&APP.native);

/* ---------- 4. the real path text (web and app) ---------- */
function path290(s){return typeof s=="string"?s.replace(/Settings → Progress/g,"Settings → Account and progress"):s}
try{const _sh290=sheet;sheet=function(h){
 try{
  if(APP290&&typeof h=="string"&&h.includes("Played Tolerance before?")&&h.includes("If you played on the website")){
   h=`<p class="kick blue">Welcome</p><h2 class="sht">Have a progress code?</h2><p class="body">Paste it here to bring your progress over.</p><button class="btn" onclick="closeSheet()">I’m new here</button><button class="btn ghost" onclick="closeSheet();restoreSheet27()">Paste my progress code</button>`}
  h=path290(h)}catch(e){}
 const a=Array.prototype.slice.call(arguments);a[0]=h;return _sh290.apply(this,a)}}catch(e){}
try{const _sc290=sorryCopy43;sorryCopy43=async function(){const r=await _sc290.apply(this,arguments);try{const m=document.getElementById("sorrym43");if(m)m.textContent=path290(m.textContent)}catch(e){}return r}}catch(e){}
try{NEWS.forEach(n=>{if(n&&Array.isArray(n.t))n.t=n.t.map(path290)})}catch(e){}

/* ---------- 1 + 2 + 5. Settings rows and footer ---------- */
async function copySup290(){
 let ok=false;try{await navigator.clipboard.writeText(SUP290);ok=true}catch(e){}
 if(!ok){try{const t=document.createElement("textarea");t.value=SUP290;t.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(t);t.select();ok=document.execCommand("copy");t.remove()}catch(e){}}
 try{toast48(ok?"Copied":"Couldn’t copy. The address is "+SUP290)}catch(e){}}
window.copySup290=copySup290;
function foot290(p){if(!p||p.dataset.o290)return;p.dataset.o290=1;
 const fix=()=>{try{const raw=String(typeof window.cloudText274=="function"?window.cloudText274():"");
  const want=/^Cloud: connected/.test(raw)?"Backed up online":"Saved on this device. It will back up when you’re online.";
  if(p.textContent!==want){mo.disconnect();p.textContent=want;mo.observe(p,{childList:true,characterData:true,subtree:true})}}catch(e){}};
 const mo=new MutationObserver(fix);fix()}
try{const _set290=settings;settings=function(){const r=_set290.apply(this,arguments);try{
 const pad=document.querySelector(".pad");
 if(pad&&!pad.querySelector("#sup290")&&window.SET269){
  const b=document.createElement("button");b.className="row";b.id="sup290";b.type="button";b.setAttribute("onclick","copySup290()");
  b.innerHTML=`<span><b>Contact support</b><small>${SUP290}</small></span><span class="val">Copy</span>`;
  SET269.add("help",b,{sec:"main"})}
 const g=document.getElementById("priv136");
 if(g&&!g.querySelector("#lic290")){
  const t=g.querySelector("button.row[onclick*=\"terms.html\"]");
  const b=document.createElement("button");b.className="row";b.id="lic290";b.type="button";b.setAttribute("onclick","location.href='about.html#licences'");
  b.innerHTML=`<span><b>Open-source licences</b><small>Libraries and fonts Tolerance uses</small></span>${IC.chevR}`;
  if(t)t.after(b);else g.appendChild(b)}
 if(APP290)foot290(document.getElementById("cloud274"))}catch(e){}return r}}catch(e){}

/* ---------- 6. 44 px hit area on the Off/On pills ---------- */
try{const s=document.createElement("style");s.id="css290";s.textContent=`.seg220 button{position:relative}
.seg220 button::after{content:"";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}`;document.head.appendChild(s)}catch(e){}
