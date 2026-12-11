/* ===== v299 (2026-12-08): store build words "Device ID", not "Tester access" (App Review 2.2 / 3.1.1) =====
   In the App Store build the v270 row said "Tester access · Copy your ID to ask for tester access" and its sheet said
   "Testers get every course free. To ask for it, copy your ID…". A reviewer can read that as a beta inside a store app
   (2.2) or a way to unlock paid content without buying (3.1.1). In the app only (APP.native):
   1. The row reads "Device ID · Copy it if support asks for it"; its right side shows "Premium" only while a grant
      (tester list, v270) is on, otherwise nothing.
   2. The sheet is a plain device-ID sheet: the ID, Copy, and one line about support. No offer of free access.
   3. The copied text says "Tolerance device ID: …".
   Nothing about how grants work changes: same uid, same testers/{uid} and owners/{uid} lists, same checks.
   The website keeps v270's wording. Row id stays "tst270" (v297/v298 place the owner row next to it). */
try{FB.ver="b299"}catch(e){}
const app299=()=>{try{return !!(window.APP&&APP.native)}catch(e){return false}};

try{const _row299=row270;row270=function(){if(!app299())return _row299.apply(this,arguments);const on=tester270();
 return `<button class="row" id="tst270" onclick="tstSheet270()"><span><b>Device ID</b><small>Copy it if support asks for it</small></span><span class="val">${on?"Premium":""}</span>${IC.chevR}</button>`}}catch(e){}

try{const _sh299=tstSheet270;tstSheet270=function(){if(!app299())return _sh299.apply(this,arguments);const u=uid270(),on=tester270();
 sheet(`<p class="kick blue">Device ID</p><h2 class="sht">This phone’s ID</h2>
 <p class="body">${on?"Premium is on for this device. ":""}If you contact support, this ID lets us find your progress. It doesn’t contain your name or anything about you.</p>
 ${u?`<div class="fc32"><code id="tsid270" class="mono" style="white-space:normal;word-break:break-all;font-size:13px">${esc(u)}</code><button class="btn ghost sm" onclick="tstCopy270(this)">Copy</button></div>`:`<p class="body">No ID yet: connect to the internet and open this again.</p>`}
 <button class="btn" onclick="closeSheet()">Done</button>`,"var(--blue)")}}catch(e){}

try{const _id299=idText270;idText270=function(){if(!app299())return _id299.apply(this,arguments);const u=uid270();return `Tolerance device ID: ${u} · iOS app`}}catch(e){}
