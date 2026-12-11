/* ===== v320 (2026-12-10): Lab course picker, rebuilt (Seth picked mockup A) =====
   Before: the Lab tab had two stacked course buttons (top-bar pill = Learn's sheet, .labsel chip = Lab's sheet) and the
   Lab sheet was three separately scrolling lists (v39 added "Model sets", v204 moved it down).
   Now:
   1. labPick() is ONE sheet with ONE scroll container: title + Done, a search field, an "All courses" row, then sticky
      section headers "Your courses" (from Learn), "More courses", "Model sets". Rows are 56 px: flat tinted icon tile (32 px,
      18 px glyph, no candy shadow; Seth: "less childish, a bit smaller"), name, "N labs" counted from the real
      lab lists (each lesson with a model, shared or not, plus the one "Model sets" row a course's list adds; All = every lesson with a model plus every model-set item), a check
      on the current one, a lock where every lesson of the course is locked by open176 (display only; who can open what is
      unchanged), else a chevron. Grab handle, scrim tap, Escape and drag-to-close are sheet()'s own. Always opens at the
      large height (no medium detent: less risk, and the search needs the room).
   2. On the Lab tab the top-bar pill becomes the Lab course control (small LAB kicker + course, opens this sheet) and the old
      .labsel row is removed. "Back to <Learn course>" (when the Lab shows another course) is the first row of the sheet; the
      kicker says "same as Learn" otherwise. The pill has an orange edge while the Lab differs from Learn. Inside a lab model
      (view labdemo, incl. model sets and the nozzle) the same pill stays in the header. Other tabs: the pill is untouched.
   3. Picking a course closes the sheet (slides down over the new list) and shows that course's Lab list at the top.
      It never goes to Learn. The Lab search text is cleared so the new list is not silently filtered.
   4. The first-time coach tip (coach176) is held back while a sheet is open and dismissed when the picker opens.
   Icons go through lpIco320(), which uses sIcon(): a new icon set swaps in automatically (CSS here only re-tints). */
try{FB.ver="b320"}catch(e){}

let LP320=null;
const lpGrid320=ic('<rect x="4.5" y="4.5" width="6" height="6" rx="1.6"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.6"/><rect x="4.5" y="13.5" width="6" height="6" rx="1.6"/><rect x="13.5" y="13.5" width="6" height="6" rx="1.6"/>');
const lpPl320=(n,w)=>n+" "+w+(n==1?"":"s");
/* the one icon helper for this picker and the Lab pill */
function lpIco320(id){const s=SUB.find(x=>x.id==id);
 if(s)return sIcon(s);
 if(id=="all"&&IC.all323)return `<span class="sico">${IC.all323}</span>`;  /* b323: outline tile from v323 */
 return `<span class="sico lp-neutral">${String(id).startsWith("x:")?IC.flask:lpGrid320}</span>`}
function lpName320(id){if(id=="all")return "All courses";const s=SUB.find(x=>x.id==id);if(s)return s.n;const x=XS39.find(z=>z.id==id);return x?x.n:"All courses"}

/* ---------- data: every number comes from the real lists ---------- */
function lpData320(){
 /* b322: lessons that have a model each get one entry in the Lab list, shared or not */
 const models=ls=>{let n=0;ls.forEach(l=>{try{if(lessonDemo(l))n++}catch(e){}});return n};
 const locked=ls=>{try{return !!(typeof FLAG=="function"&&FLAG("paywall")&&ls.length&&ls.every(l=>!open176(l)))}catch(e){return false}};
 const subs=SUB.filter(s=>LS.some(l=>l.sub==s.id)),by={};let tl=0,tm=0;
 subs.forEach(s=>{const ls=LS.filter(l=>l.sub==s.id);let m=models(ls);tl+=ls.length;tm+=models(ls);
  try{if(XSC127[s.id])m+=1}catch(e){}  /* that course's list adds one "Model sets" row */
  by[s.id]={id:s.id,n:s.n,f:(typeof fieldOf=="function"?fieldOf(s):"")||"",c:s.c,les:ls.length,mod:m,lock:locked(ls)}});
 const sets=XS39.map(x=>({id:x.id,n:x.n,f:"model set",c:"var(--blue)",les:0,mod:xItems39(x.id,"").length,lock:false,set:1})).filter(r=>r.mod>0);
 sets.forEach(r=>{tm+=r.mod});
 const mine=(st.subj||[]).map(id=>by[id]).filter(Boolean),rest=subs.filter(s=>!(st.subj||[]).includes(s.id)).map(s=>by[s.id]);
 return {all:{id:"all",n:"All courses",f:"",c:"var(--blue)",les:tl,mod:tm,lock:false,all:1},mine,rest,sets}}
const lpSub320=r=>r.set?lpPl320(r.mod,"model"):lpPl320(r.mod,"lab");

function lpRow320(r,cur){const on=cur==r.id,sub=lpSub320(r);
 return `<button class="lp-r${on?" on":""}" style="--rc:${r.c}" onclick="labSet320('${esc(r.id)}')" aria-label="${esc(r.n)}, ${esc(sub)}${r.lock?", part of Premium":""}${on?", showing now":""}"${on?' aria-current="true"':""}>${lpIco320(r.id)}<span class="lp-t"><b>${esc(r.n)}</b><small>${esc(sub)}</small></span>${on?`<span class="lp-end ck">${IC.check}</span>`:r.lock?`<span class="lp-end lk">${IC.lock}</span>`:`<span class="lp-end">${IC.chevR}</span>`}</button>`}
function lpList320(q){const P=LP320;if(!P)return "";q=(q||"").trim().toLowerCase();
 const D=P.D,cur=P.cur,hit=r=>!q||(r.n+" "+r.f).toLowerCase().indexOf(q)>=0||(r.set&&(()=>{try{return xItems39(r.id,q).length>0}catch(e){return false}})());
 const sec=(t,right,rows)=>rows.length?`<section class="lp-g"><h3 class="lp-gh"><span>${t}</span>${right?`<small>${right}</small>`:""}</h3>${rows.map(r=>lpRow320(r,cur)).join("")}</section>`:"";
 const mine=D.mine.filter(hit),rest=D.rest.filter(hit),sets=D.sets.filter(hit);
 const L=curSub(),away=LABSUB!=null&&cur!=L.id;
 let h="";
 if(!q&&away)h+=`<button class="lp-r lp-back" style="--rc:${L.c}" onclick="labSet320(null)" aria-label="Back to ${esc(L.n)}, your Learn course"><span class="sico lp-neutral">${IC.back}</span><span class="lp-t"><b>Back to ${esc(L.n)}</b><small>Your Learn course</small></span></button>`;
 if(hit(D.all))h+=`<section class="lp-g lp-top">${lpRow320(D.all,cur)}</section>`;
 h+=sec("Your courses","from Learn",mine)+sec("More courses",q?"":String(rest.length),rest)+sec("Model sets","",sets);
 return h||`<p class="lp-none">No course matches “${esc(q)}”.</p>`}
function lpFilter320(v){const b=$("#lp320s");if(!b)return;b.innerHTML=lpList320(v);b.scrollTop=0}

/* ---------- the sheet ---------- */
labPick=function(){
 try{coachEnd176(true)}catch(e){}
 const cur=labCur();LP320={cur,D:lpData320()};
 const away=LABSUB!=null&&cur!=curSub().id;
 sheet(`<div class="lp-h"><div><p class="kick">Lab${away?"":" · same as Learn"}</p><h2 class="sht" id="lp320t" tabindex="-1">Choose a course</h2></div><button class="lp-done" onclick="closeSheet()" aria-label="Done, close the course list">Done</button></div>
<div class="lp-s"><label class="lp-f">${IC.search}<input id="lpq320" type="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Search courses and model sets" oninput="lpFilter320(this.value)" onkeydown="if(event.key==='Enter')this.blur()" aria-label="Search courses and model sets"></label></div>
<div class="lp-sc" id="lp320s">${lpList320("")}</div>`,"var(--blue)","lp320");
 try{const d=$("#scrim .sheet");d.setAttribute("aria-labelledby","lp320t");
  setTimeout(()=>{try{const t=$("#lp320t");if(t&&$("#scrim .lp320"))t.focus({preventScroll:true})}catch(e){}},100)}catch(e){}}
function labSet320(id){
 const d=$("#scrim"),tgt=id===null?curSub().id:id;
 if(tgt==labCur()){if(id===null)LABSUB=null;closeSheet();return}
 try{LABY25=null}catch(e){}
 LABSUB=id;LABQ="";
 if(d)d.remove();                       /* lab() would remove the sheet at once: park it, draw the list, slide it away over it */
 try{lab();window.scrollTo(0,0);requestAnimationFrame(()=>window.scrollTo(0,0))}
 finally{if(d){document.body.appendChild(d);void d.offsetHeight;closeSheet()}}}
labSet=function(id){return labSet320(id)};

/* ---------- Lab top bar: one control ---------- */
function lpPill320(){try{
 const tb=$(".screen>header.topbar")||$("header.topbar"),b=tb&&tb.querySelector(".subpill");if(!b)return;
 const c=labCur(),nm=lpName320(c),L=curSub(),away=LABSUB!=null&&c!=L.id;
 b.className="subpill lp320p"+(away?" away":"");b.setAttribute("onclick","labPick()");b.setAttribute("aria-haspopup","dialog");
 b.setAttribute("aria-label",`Lab course: ${nm}${away?", not the same as Learn":""}. Change course`);
 b.innerHTML=`${lpIco320(c)}<span class="lpt"><small>Lab</small><b>${esc(nm)}</b></span>${IC.chevD}`}catch(e){}}
try{const _lab320=lab;lab=function(){const r=_lab320.apply(this,arguments);
 try{if(view=="lab"){const bb=$(".pad .labbar");if(bb)bb.remove();lpPill320()}}catch(e){}return r}}catch(e){}
const lpDemo320=()=>{try{if(view=="labdemo")lpPill320()}catch(e){}};
try{const _lo320=labOpen;labOpen=function(){const r=_lo320.apply(this,arguments);lpDemo320();return r}}catch(e){}
try{const _lx320=labX39;labX39=function(){const r=_lx320.apply(this,arguments);lpDemo320();return r}}catch(e){}
try{const _nz320=nzOpen177;nzOpen177=function(){const r=_nz320.apply(this,arguments);lpDemo320();return r}}catch(e){}

/* ---------- coach tip never sits over an open sheet ---------- */
try{const _co320=coach176;coach176=function(){const a=arguments,v=view;
 if(document.getElementById("scrim")){let n=0;const t=setInterval(()=>{n++;if(view!=v||n>30){clearInterval(t);return}
   if(!document.getElementById("scrim")){clearInterval(t);_co320.apply(null,a)}},400);return}
 return _co320.apply(this,arguments)}}catch(e){}

/* ---------- CSS ---------- */
try{const s=document.createElement("style");s.id="css320";s.textContent=`
#scrim .sheet.lp320{display:flex;flex-direction:column;padding:0;overflow:hidden;height:min(92vh,calc(100vh - env(safe-area-inset-top,0px) - 10px));max-height:none}
@supports(height:1dvh){#scrim .sheet.lp320{height:min(92dvh,calc(100dvh - env(safe-area-inset-top,0px) - 10px))}}
@media(min-width:960px){#scrim .sheet.lp320{max-width:480px;height:min(86vh,720px)}}
.lp320 .grabzone{flex:none;margin:0;padding:10px 0 8px}
.lp320 .grab{margin:0 auto}
.lp-h{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 18px 8px}
.lp320 .kick{margin:0 0 2px}.lp320 .sht{margin:0;outline:none}
.lp-done{flex:none;min-height:44px;min-width:64px;padding:0 18px;border-radius:999px;background:color-mix(in srgb,var(--blue) 14%,transparent);color:var(--blue);font-weight:800;font-size:16px}
.lp-s{flex:none;padding:4px 18px 10px}
.lp-f{display:flex;align-items:center;gap:10px;min-height:46px;padding:0 14px;border-radius:13px;background:var(--s2);border:1px solid var(--line);color:var(--mu)}
.lp-f .i{flex:none;width:19px;height:19px}
.lp-f:focus-within{border-color:var(--blue)}
.lp-f input{flex:1;min-width:0;height:44px;background:none;border:0;outline:none;font:inherit;font-size:16px;color:var(--tx);-webkit-appearance:none;appearance:none}
.lp-f input::-webkit-search-cancel-button{-webkit-appearance:none}
.lp-sc{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))}
.lp-g{display:block}
.lp-gh{position:sticky;top:0;z-index:2;display:flex;align-items:baseline;justify-content:space-between;margin:0;padding:12px 18px 6px;background:var(--s1);font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mu)}
.lp-gh small{font-size:12px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--fa)}
.lp-r{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 18px;text-align:left;background:none;color:var(--tx);box-shadow:inset 3px 0 0 transparent}
.lp-r:hover{background:var(--s2)}
.lp-r.on{background:var(--s2);box-shadow:inset 3px 0 0 var(--rc,var(--blue))}
.lp-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.lp-t b{font-size:16px;font-weight:700;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lp-t small{font-size:13px;font-weight:500;color:var(--mu)}
.lp-end{flex:none;display:grid;place-items:center;width:24px;height:24px;color:var(--fa)}
.lp-end .i{width:18px;height:18px}
.lp-end.ck{color:var(--blue)}.lp-end.ck .i{width:20px;height:20px}
.lp-end.lk .i{width:17px;height:17px}
.lp-top{padding-top:2px}
.lp-back .lp-t b{color:var(--blue)}
.lp-none{padding:28px 18px;color:var(--mu);font-size:15px}
/* icon tile: flat, tinted, smaller (re-tints whatever sIcon() draws) */
#scrim .lp320 .sico,.lp320p .sico{flex:none;width:32px;height:32px;border-radius:9px;background:color-mix(in srgb,var(--sc,var(--blue)) 16%,transparent);color:color-mix(in srgb,var(--sc,var(--blue)) 80%,var(--tx));box-shadow:none}
#scrim .lp320 .sico .i,.lp320p .sico .i{width:18px;height:18px;color:inherit}
#scrim .lp320 .sico.lp-neutral,.lp320p .sico.lp-neutral{background:var(--s3);color:var(--tx)}
.lp320p .sico{width:30px;height:30px;border-radius:8px}
/* the Lab pill */
.subpill.lp320p{gap:10px;min-height:46px;padding:4px 12px 4px 6px;background:var(--s1);border:1px solid var(--line)}
.subpill.lp320p.away{border-color:var(--orange)}
.lp320p .lpt{display:flex;flex-direction:column;align-items:flex-start;min-width:0;line-height:1.12}
.lp320p .lpt small{font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--blue)}
.lp320p .lpt b{max-width:100%;font-size:16px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-theme=light] .lp320p .lpt small{color:#1F5FCC}
[data-theme=light] .lp-done,[data-theme=light] .lp-back .lp-t b{color:#1F5FCC}
`;document.head.appendChild(s)}catch(e){}

try{NEWS.unshift({d:"2026-12-10",t:["Lab: one course control. Tap the Lab course at the top to pick a course; the list has search, your courses first, then the rest and the model sets."]})}catch(e){}
try{TF48.unshift({b:"b320",k:"lp320",t:"Lab course picker",c:"Lab tab: the top-left pill now says LAB and your course. Tap it: one sheet with a search box, All courses, your courses, more courses, model sets. Pick one and the list shows it from the top (you stay in Lab). Try it inside a model too, and in the light theme.",go:["lab",null]})}catch(e){}
