/* ===== v252 (2026-12-07): navigation refinement — Practice is a tab again, the flame opens your week =====
   docs/REFINE_PLAN.md → b252. The Today card (#day174), its pill and v199's scroll glide are retired: they held
   five things on one scrolling screen and fought the scroll. Now:
   1. No #day174 / pill: day174HTML returns "", day174Wire/day174Open do nothing, v199's scroll listeners are off.
      Learn scrolls natively.
   2. Four tabs: Field calc · Learn · Practice · Lab. Practice carries the mistake-count badge and lights itself.
      Opened as a tab it has no "Back to path" and no "Continue your path" row (Learn is a tab).
   3. The flame and the XP chip open the streak sheet: streak message, week, daily goal, Friends row.
   4. Resume row (b141) sits at the top of Practice too (the 15-minute return still lands on Learn with it).
   5. Course menu gets a Sections row (the old Section button lived in the Today card).
   6. Show-arounds and orange dots point at the Practice tab and the flame. A coach step whose target is missing
      is skipped, never shown on nothing.
   No storage shapes change. */
try{FB.ver="b252"}catch(e){}
try{NEWS.unshift({d:"2026-12-07",t:["Practice is a tab again: Field calc, Learn, Practice, Lab. A number on it counts mistakes waiting.","Tap the flame (or XP) for your week, daily goal, streak and Friends. The Today card is gone, so Learn just scrolls."]})}catch(e){}

try{const s=document.createElement("style");s.id="css252";s.textContent=`
.nav .tab[data-tab="practice"] .i{width:28px;height:28px}
.nav .tab{position:relative}
.topbar .stat.flame64,.topbar .stat.xp{position:relative;cursor:pointer;min-height:44px}
.topbar .stat.xp{background:none;border:0;font-family:inherit}
.topbar .stat .dot178{top:6px;left:auto;right:2px}
body.learn174 .unit:not(.bu) .ubar{top:calc(var(--tb174,50px) + 6px)}
.pad>.rs141{position:static;margin:0 0 14px}
.fr252,.sc252{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;margin-top:10px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--s2);color:var(--tx);text-align:left;font-size:15px}
.fr252 .i,.sc252 .i{width:22px;height:22px;flex:none;color:var(--blue)}
.fr252 span,.sc252 span{flex:1;min-width:0;display:flex;flex-direction:column;font-weight:700}
.fr252 small,.sc252 small{color:var(--mu);font-weight:500;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fr252 .i:last-child,.sc252 .i:last-child{width:16px;height:16px;color:var(--mu)}
.sht252{margin:0 0 12px}
`;document.head.appendChild(s)}catch(e){}

/* ---- 1. retire the Today card and the scroll glide ---- */
try{day174HTML=function(){return ""}}catch(e){}
try{day174Wire=function(){try{off199()}catch(e){}}}catch(e){}
try{day174Open=function(){}}catch(e){}
try{const _sh252=shell;shell=function(){try{if(typeof off199=="function")off199()}catch(e){}return _sh252.apply(this,arguments)}}catch(e){}
try{const _le252=learn;learn=function(){const r=_le252.apply(this,arguments);
 try{if(view=="learn"){const tb=$(".screen>header.topbar");if(tb)document.documentElement.style.setProperty("--tb174",Math.round(tb.getBoundingClientRect().height)+"px");
  document.querySelectorAll("#day174").forEach(n=>n.remove());document.documentElement.classList.remove("snap174")}}catch(e){}return r}}catch(e){}

/* ---- 2. four tabs ---- */
try{const _nv252=nav;nav=function(){const html=_nv252.apply(this,arguments);
 try{const t=document.createElement("template");t.innerHTML=html;const f=t.content,L=f.querySelector('.tab[data-tab="learn"]');
  if(!L||f.querySelector('.tab[data-tab="practice"]'))return html;
  const on=view=="practice",m=miss174();
  if(on){L.classList.remove("on");L.removeAttribute("aria-current")}
  const b=document.createElement("button");b.className="tab"+(on?" on":"");b.setAttribute("data-tab","practice");b.setAttribute("onclick","practice(true)");
  if(on)b.setAttribute("aria-current","page");
  b.innerHTML=`${IC.loop}<span>Practice</span>${m?`<span class="badge" aria-label="${m} to fix">${m>99?"99+":m}</span>`:""}`;
  L.after(b);const d=document.createElement("div");d.appendChild(f);return d.innerHTML}catch(e){return html}}}catch(e){}

/* Practice opened from the tab bar: no way-back row, no "Continue your path" (Learn is a tab) */
try{const _pr252=practice;practice=function(tab){const r=_pr252.apply(this,arguments);
 try{const p=$(".screen .pad");if(p){
  if(tab===true){const bk=p.querySelector(":scope>.back");if(bk)bk.remove();const c=$("#cont172");if(c)c.remove()}
  if(!p.querySelector("#rs141")&&typeof rsLive141=="function"&&rsLive141()){const h=rsCard141();if(h)p.insertAdjacentHTML("afterbegin",h)}}}catch(e){}
 return r}}catch(e){}

/* ---- 3. flame and XP open the streak sheet ---- */
try{const _sh2=shell;shell=function(){const r=_sh2.apply(this,arguments);
 try{const x=document.querySelector(".topbar .stat.xp");if(x&&!x.getAttribute("onclick")){x.setAttribute("onclick","streakSheet()");x.setAttribute("role","button");x.setAttribute("tabindex","0");x.setAttribute("aria-label",st.xp+" XP, open your week and daily goal");x.setAttribute("onkeydown","if(event.key=='Enter'||event.key==' '){event.preventDefault();streakSheet()}")}}catch(e){}return r}}catch(e){}
try{const _ss252=streakSheet;streakSheet=function(){const r=_ss252.apply(this,arguments);
 try{const sh=document.querySelector("#scrim .sheet");if(!sh||sh.querySelector(".fr252"))return r;
  const m=typeof msg174=="function"?msg174():"";
  const body=sh.querySelector("p.body");if(m&&body){const t=document.createElement("div");t.innerHTML=m;const mp=t.firstElementChild;if(mp){body.textContent=mp.textContent}}
  const fr=document.createElement("button");fr.className="fr252";fr.setAttribute("onclick","friendsSheet()");
  fr.innerHTML=`${IC.users||IC.star}<span>Friends<small>${esc(ppl174()||"Streaks")}</small></span>${IC.chevR||""}`;
  const k=Array.from(sh.querySelectorAll("p.kick")).find(n=>/Daily goal/.test(n.textContent));
  const g=sh.querySelector(".goals");(g||sh.lastElementChild).after(fr)}catch(e){}return r}}catch(e){}

/* ---- 5. Sections row in the course menu ---- */
try{const _sb252=subSheet;subSheet=function(){const r=_sb252.apply(this,arguments);
 try{const sh=document.querySelector("#scrim .sheet"),sc=sec174();if(!sh||!sc||sh.querySelector(".sc252"))return r;
  const b=document.createElement("button");b.className="sc252";b.setAttribute("onclick","closeSheet(true);sections()");
  b.innerHTML=`${IC.book||IC.path}<span>Sections<small>Section ${sc.i+1} of ${sc.n} · ${esc(sc.name)}</small></span>${IC.chevR||""}`;
  const h=sh.querySelector("h2.sht");if(h)h.after(b)}catch(e){}return r}}catch(e){}

/* ---- 6. show-arounds: skip steps with no target ---- */
try{const _cs252=coachShow176;coachShow176=function(){const C=CO176;
 try{if(C){while(C.i<C.steps.length){const s=C.steps[C.i];let el=null;
   try{el=typeof s.el=="function"?s.el():$(s.el);if(!el&&s.before){try{s.before()}catch(e){}el=typeof s.el=="function"?s.el():$(s.el)}}catch(e){}
   if(el)break;C.i++}
  if(C.i>=C.steps.length){coachEnd176();return}}}catch(e){}
 return _cs252.apply(this,arguments)}}catch(e){}
try{tour176=function(){if(st.ob176!="tour"||view!="learn")return;
 coach176([
  {el:".topbar .stat.flame64, .topbar .stat.fire, .topbar .stat.off",scroll:false,t:"Your streak",p:"Tap the flame for your week, daily goal and friends."},
  {el:'.nav .tab[data-tab="practice"]',scroll:false,t:"Practice",p:"Questions you miss come back here until you get them right."},
  {el:"#curnode .node",round:true,pad:14,t:"Start here",p:"Each circle is one short lesson: an idea, something to play with, then a few questions.",cta:"Tap to start your first lesson"}
 ],()=>{st.ob176="goal";save();const l=first176();l?startId(l.id):learn()})}}catch(e){}
/* practice tour looks at the first row; friends tour points at the flame sheet */
try{const _d252=dots178;dots178=function(){try{_d252.apply(this,arguments)}catch(e){}
 try{if((+st.opens178||0)<5||st.ob176=="tour")return;
  [['.nav .tab[data-tab="practice"]',"practice"],['.topbar .stat.flame64, .topbar .stat.fire, .topbar .stat.off',"friends"]].forEach(([sel,k])=>{const b=document.querySelector(sel);if(!b)return;const has=b.querySelector(".dot178");
   if(seen178(k)){if(has)has.remove();return}if(!has)b.insertAdjacentHTML("beforeend",`<i class="dot178" aria-hidden="true"></i>`)})}catch(e){}}}catch(e){}

try{TF48.unshift({b:"b252",k:"nav252",t:"Practice tab and the flame",c:"Four tabs: Field calc, Learn, Practice, Lab (a number on Practice = mistakes waiting). Tap the flame or XP for your week, daily goal and Friends. The Today card is gone.",go:["learn"]})}catch(e){}
