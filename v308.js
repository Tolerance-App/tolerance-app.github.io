/* ===== v308 (2026-12-09): paywall and account wording/placement polish (Seth, 2026-12-08) =====
   Wording, labels and placement only. Who can open what is unchanged: open176 / prem176 / own297 decide, every locked
   path still ends at paySheet176 → paywall271("unit"). What gets deleted, and how, is unchanged (v136 del136Go chain).
   1. "A locked lesson's preview should plainly say it's Premium (button and a11y label)." The path sheet already does
      (v303 lk303: "Part of Premium", "Unlock with Premium"). The Lab tab rows of a locked lesson (v204 lk204, v280
      lsn280) still said "Open the model: X" / "Start the lesson: X": they now say Premium, and the lesson button reads
      "Premium · N questions". Taps unchanged (labOpen/startId → paywall).
   2. "The soft offer and the hard stop are the same screen, so No thanks on the hard stop gives no sign the lesson
      stayed locked." Only for the hard stop (paywall271("unit"): locked lesson, unit, course, lab, review, test out)
      the heading reads "It’s part of Premium" and the dismiss reads "Not now, keep it locked". Soft offer ("onboard")
      and Settings → Premium are unchanged. Same layout, same sizes.
   3. Footer (Restore · Terms · Privacy) below the fold: not reproduced on the current screen (v301): visible at 390×844
      and 375×667 with safe areas, prices loaded, loading, and an error line. Only change: the Terms and Privacy tap
      areas are at least 44 px wide as well as tall (they were 42 and 48 wide → 36+6 was under 44).
   4. "Delete my account belongs under Account, not under Privacy and legal." The #del136 row moves (same node, id and
      handler) to the bottom of Settings → Account and progress, in its own group.
   5. "Replace type DELETE with a plain Are you sure? with very clear buttons; the safe choice is the default." The
      v136 sheet keeps its text and v294's subscriber notice; the typed box becomes a hidden armed field (v136's
      del136Go still checks it, so the delete chain v136→v219/v228/v270/v273/v297 runs unchanged). Buttons: "Keep my
      account" (primary, focused) and "Delete my account" (red outline). Keep is disabled while deleting and becomes
      "Close" if the sign-in record step fails (b289 honest failure: data is already gone then). */
try{FB.ver="b308"}catch(e){}

/* ---------- 1. Lab rows of a locked lesson say Premium ---------- */
function labLk308(){try{if(!FLAG("paywall"))return;
 document.querySelectorAll("#labres .labrow.lk204").forEach(row=>{
  const go=row.querySelector(".labgo"),fl=row.querySelector(".labflask"),ls=row.querySelector(".lsn280");
  const t=((go&&go.querySelector("b"))||{}).textContent||"";
  if(go)go.setAttribute("aria-label",`${t}, part of Premium`);
  if(fl)fl.setAttribute("aria-label",`Model for ${t}: locked, part of Premium`);
  if(ls){ls.setAttribute("aria-label",`Lesson: ${t}, part of Premium`);const s=ls.querySelector("span");
   if(s&&!s.dataset.lk308){s.dataset.lk308="1";s.textContent=s.textContent.replace(/^Lesson(?= · )/,"Premium")}}})}catch(e){}}
try{const _lr308=labRender;labRender=function(){const r=_lr308.apply(this,arguments);labLk308();return r}}catch(e){}

/* ---------- 2. hard stop says the thing stays locked ---------- */
try{const _h308=html301;html301=function(){let h=_h308.apply(this,arguments);
 try{if(PM301&&PM301.where=="unit")h=h.replace("<h2>Get more with Premium</h2>","<h2>It’s part of Premium</h2>")
  .replace(`onclick="close301()">No thanks</button>`,`onclick="close301()">Not now, keep it locked</button>`)}catch(e){}return h}}catch(e){}

/* ---------- 3. Terms / Privacy: 44 px wide tap areas too ---------- */
try{const s=document.createElement("style");s.id="css308";s.textContent=`
.pmA .pm-links button::after,.pmA .pm-links a::after{left:50%;right:auto;width:max(100% + 6px,44px);transform:translate(-50%,-50%)}
#del136go.dz308{background:transparent!important;color:var(--bad)!important;border:2px solid var(--bad)!important;box-shadow:none!important}
`;document.head.appendChild(s)}catch(e){}

/* ---------- 4. Delete my account → Settings, Account and progress ---------- */
try{const _set308=settings;settings=function(){const r=_set308.apply(this,arguments);
 try{const d=document.getElementById("del136"),pg=window.SET269&&SET269.page&&SET269.page("account");
  if(d&&!(pg&&pg.contains(d))&&window.SET269&&SET269.add)SET269.add("account",d,{sec:"del308"})}catch(e){}return r}}catch(e){}

/* ---------- 5. Are you sure? ---------- */
function conf308(){const i=document.getElementById("del136in"),go=document.getElementById("del136go");if(!i||!go)return;
 const sh=go.closest(".sheet")||document;
 const h=sh.querySelector("h2.sht");if(h)h.textContent="Are you sure?";
 const k=sh.querySelector(".kick");if(k)k.textContent="Delete my account and data";
 [...sh.querySelectorAll("p.body")].forEach(p=>{if(/^\s*Type\s+DELETE\s+to confirm\.?\s*$/i.test(p.textContent))p.remove()});
 i.type="hidden";i.value="DELETE";i.removeAttribute("aria-label");i.removeAttribute("oninput");
 go.textContent="Delete my account";go.classList.add("dz308");
 const c=[...sh.querySelectorAll("button.btn.ghost")].find(b=>(b.getAttribute("onclick")||"")=="closeSheet()");
 if(c){c.textContent="Keep my account";c.classList.remove("ghost");c.id="keep308";go.before(c);
  setTimeout(()=>{try{if(document.getElementById("keep308")===c)c.focus({preventScroll:true})}catch(e){}},60)}
 del136Arm()}
try{const _ds308=del136Sheet;del136Sheet=function(){const r=_ds308.apply(this,arguments);try{conf308()}catch(e){}return r}}catch(e){}
/* Keep can't close the sheet while the delete is running (its status and Retry live there) */
try{const _da308=del136Arm;del136Arm=function(){const r=_da308.apply(this,arguments);
 try{const c=document.getElementById("keep308");if(c)c.disabled=!!DEL136.busy}catch(e){}return r}}catch(e){}
/* the sign-in record step failed: the data is already gone, so "Keep my account" would be wrong */
try{const _df308=del136Fail;del136Fail=function(){const r=_df308.apply(this,arguments);
 try{const c=document.getElementById("keep308");if(c){c.disabled=false;c.textContent="Close"}}catch(e){}return r}}catch(e){}

try{NEWS.unshift({d:"2026-12-09",t:["Delete my account is now in Settings → Account and progress, and asks “Are you sure?” instead of making you type DELETE.","Tapping something that’s part of Premium now says so, and “Not now, keep it locked” closes the offer."]})}catch(e){}
try{TF48.unshift(
 {b:"b308",k:"del308",t:"Delete account: under Account, Are you sure?",c:"Settings → Account and progress: Delete my account and data is the last row (red). Tap it: “Are you sure?”, the same text as before, a blue Keep my account and a red-outlined Delete my account. No typing. Tap Keep my account (don't delete on your main phone). Privacy and legal no longer has the row.",go:["settings"]},
 {b:"b308",k:"hard308",t:"Hard stop says it stays locked",c:"On Learn tap a unit-2 lesson → Unlock with Premium: the Premium screen says “It’s part of Premium” and “Not now, keep it locked”. The offer after lesson 1 and Settings → Premium still say “Get more with Premium” and “No thanks”. Restore purchases · Terms · Privacy visible without scrolling.",go:["learn"]})}catch(e){}
