/* ===== v269 (2026-12-07): Settings hub, option B (docs/SETTINGS_PLAN.md, TestFlight round P7) =====
   Seth picked B ("a category hub with sub-pages") and asked for less squished rows, a couple more categories and the
   most important first; "make it feel professional". The avatar + You sheet (v255) stay; only the page settings()
   opens is redone.
   How: settings() is wrapped by 21 older layers that inject rows. This layer runs after them and RE-HOMES the nodes they
   made (moves them, keeping ids, onclick handlers and listeners such as v49's 7-tap on #copyline) into one hidden page
   per category. It never rebuilds a row, so whatever an old layer does to its row still works.
   - Hub: profile card (avatar, name, backup status) → Account page, then 8 category cards in this order:
     Account and progress, Courses, Daily learning, Appearance, Help and feedback, Tools, Privacy and legal,
     Developer (admin only). Footer: build + the copyright line. A category with no rows (web vs app, tester vs admin)
     is not shown.
   - Sub-pages: "‹ Settings" back control, browser/Android back (history entry), a left-edge swipe and Escape.
     A toggle that calls settings() again re-renders the same sub-page. Tapping the gear, You → Settings or a tab-bar
     tab starts at the hub next time.
   - Two-state rows (the old switches and the admin Bottom/Top, Off/On pairs) are drawn as Off/On pills.
   Hook for later layers (P8 tester access, P9 premium), use either:
     1. SET269.add(cat, node, {sec, label}) inside your settings wrapper (after the inner call returns). A `.row` goes
        into that page's section group (made, with an optional heading, if missing); anything else is appended.
     2. Put data-cat269="<cat>" (and optional data-sec269="<section>") on a row or group you insert anywhere in the
        Settings page; a sweep after the whole settings() call moves it into that page.
     cat is one of SET269.CATS[].k: account, courses, daily, appearance, help, tools, privacy, dev (unknown → "more").
     SET269.open(cat) opens a page; SET269.page(cat) returns its element. Rows nobody claims land on a "More" page, so
     nothing is ever lost. */

const SET269={cur:null,hubY:0,
 CATS:[
  {k:"account",t:"Account and progress",ic:"user",c:"#3B8BFF"},
  {k:"courses",t:"Courses",ic:"book",c:"#FF8A3D"},
  {k:"daily",t:"Daily learning",ic:"clock",c:"#8B5CF6"},
  {k:"appearance",t:"Appearance",ic:"spark",c:"#14B8A6"},
  {k:"help",t:"Help and feedback",ic:"flag",c:"#E5484D"},
  {k:"tools",t:"Tools",ic:"calc",c:"#0EA5E9"},
  {k:"privacy",t:"Privacy and legal",ic:"lock",c:"#64748B"},
  {k:"dev",t:"Developer",ic:"wrench",c:"#64748B"},
  {k:"more",t:"More",ic:"sliders",c:"#64748B"}],
 SECS:{account:[["main",""],["friends","Friends"],["home","Home Screen"]],daily:[["main",""],["phone","On this phone"]],appearance:[["main",""],["feel",""]],
  tools:[["main",""],["author","Author tools"]],dev:[["a",""],["b","Cards"],["c","Try new features"]]}};

try{window.SET269=SET269}catch(e){} // also reachable as window.SET269
try{const s=document.createElement("style");s.id="css269";s.textContent=`
.hub269[hidden],.pg269[hidden]{display:none!important}
.prof269{display:flex;align-items:center;gap:14px;width:100%;margin:18px 0 0;padding:16px;border:1px solid var(--line);border-radius:var(--r);background:var(--s1);text-align:left;color:inherit;font:inherit;cursor:pointer}
.prof269 .av255{width:52px;height:52px;font-size:19px}
.prof269 .av255 .i{width:28px;height:28px}
.prof269>span:nth-child(2){flex:1;min-width:0}
.prof269 b{display:block;font-size:18px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.prof269 small{display:flex;align-items:center;gap:6px;margin-top:3px;color:var(--mu);font-size:13px;font-weight:500}
.prof269 small span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dot269{flex:none;width:7px;height:7px;border-radius:50%;background:var(--fa)}
.dot269.on{background:var(--ok,#2FBF71)}
.prof269>.i,.cat269>.i{flex:none;width:18px;height:18px;color:var(--fa)}
.cats269{display:flex;flex-direction:column;gap:10px;margin-top:22px}
.cats269 .group{margin:0}
.cat269{min-height:62px;padding:12px 14px;gap:14px;font:inherit;color:inherit}
.cats269 .cat269>.ic269,.ic269{flex:0 0 34px;width:34px;height:34px;border-radius:8px;display:grid;place-items:center;color:#fff}
.ic269 svg{width:19px;height:19px}
.cat269 .t269{flex:1;min-width:0;font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cat269 .v269{flex:none;color:var(--mu);font-size:15px;font-weight:500}
.cat269 .v269.mono{font-family:var(--mono,ui-monospace,monospace);font-variant-numeric:tabular-nums;font-size:14px}
.foot269{margin:30px 0 8px;text-align:center}
.foot269 .copyl{color:var(--mu)}
.foot269 .ver269{margin:0 0 6px;color:var(--mu);font-size:12.5px;font-family:var(--mono,ui-monospace,monospace)}
.bk269{display:inline-flex;align-items:center;gap:2px;min-height:44px;margin:2px 0 0 -8px;padding:0 10px 0 2px;border:0;background:none;color:var(--blue);font:inherit;font-size:16px;font-weight:600;cursor:pointer}
.bk269 svg{width:20px;height:20px;transform:scaleX(-1)}
.pg269 .h1{margin-top:2px}
.pg269 .group .row{min-height:56px}
.pg269 .gl{margin-top:26px}
.pg269 .group+.group{margin-top:12px}
.pg269>p:not(.gl):not(.h1),.pg269>small{display:block;margin:8px 6px 0;color:var(--mu);font-size:13px;line-height:1.45}
.pg269 .row .val{color:var(--mu);font-weight:500;font-size:15px}
.pg269 .row .val.mono{font-family:var(--mono,ui-monospace,monospace)}
.pg269 .row>.tog{display:none}
.seg269,.pg269 .anc175,.pg269 .seg220{flex:none;display:flex;gap:4px;margin:0;padding:3px;border-radius:99px;background:var(--s2)}
.seg269 i,.pg269 .anc175 button,.pg269 .seg220 button{flex:none;width:auto;margin:0;min-width:46px;min-height:34px;display:grid;place-items:center;padding:0 10px;border:0;border-radius:99px;background:transparent;color:var(--mu);font:inherit;font-style:normal;font-size:13px;font-weight:700;box-shadow:none}
.seg269 i.on,.pg269 .anc175 button[aria-pressed=true],.pg269 .seg220 button.on{background:var(--blue);color:#0B0E13}
[data-theme=light] .seg269 i.on,[data-theme=light] .pg269 .anc175 button[aria-pressed=true],[data-theme=light] .pg269 .seg220 button.on{color:#fff}
.pg269 #del136 b{color:var(--bad,#F0524F)}
.pg269 #anc175 .row,.pg269 #f239 .row{display:flex!important;align-items:center;gap:12px}
.pg269 #anc175 .row>span,.pg269 #f239 .row>span{flex:1;min-width:0}
.in269f{animation:in171f var(--sp-snap-t,.24s) var(--sp-snap,cubic-bezier(.2,.8,.2,1))}
.in269b{animation:in171b var(--sp-snap-t,.24s) var(--sp-snap,cubic-bezier(.2,.8,.2,1))}
`;document.head.appendChild(s)}catch(e){}

/* ---- where each existing node goes ---- */
const oc269=e=>(e&&e.getAttribute&&e.getAttribute("onclick"))||"";
const q269=(e,s)=>!!(e&&e.matches&&(e.matches(s)||e.querySelector(s)));
function dc269(e){const d=e&&e.dataset;return d&&d.cat269?[d.cat269,d.sec269||"main"]:null}
function groupCat269(g){
 const d=dc269(g);if(d)return d;
 if(g.id=="tf48row")return["dev","a"];if(g.id=="anc175")return["dev","b"];if(g.id=="f239")return["dev","c"];
 if(g.id=="priv136")return["privacy","main"];if(g.classList.contains("hsgroup"))return["account","home"];
 if(q269(g,'[onclick^="st.dev="]'))return["tools","author"];
 if(g.id)return["more","main"]; // an unknown group with an id stays whole so the id survives
 return null}
function rowCat269(r){
 const d=dc269(r);if(d)return d;const o=oc269(r)+" "+(r.querySelector?[...r.querySelectorAll("[onclick],[onchange]")].map(x=>oc269(x)+(x.getAttribute("onchange")||"")).join(" "):"");
 const id=r.id||"";
 if(/^(gsrow66|rsrow27|cprow28)$/.test(id)||/g66Sheet|restoreSheet27|codeSheet28/.test(o))return["account","main"];
 if(/friendsSheet/.test(o))return["account","friends"];
 if(/coursesEdit|RETAKE/.test(o))return["courses","main"];
 if(/st\.oneday/.test(o))return["daily","main"];
 if(/remSet|remAt/.test(o))return["daily","phone"];
 if(/hapSet/.test(o))return["appearance","feel"];
 if(/themeSheet|st\.amb|wlReplay|ambT/.test(o)||id=="wlrow")return["appearance","main"];
 if(/fbSheet|newsSheet|upTap56|whoSheet/.test(o)||id=="uprow56")return["help","main"];
 if(/tools\(|st\.ownkb/.test(o))return["tools","main"];
 if(/privacy\.html|terms\.html|del136/.test(o)||id=="del136")return["privacy","main"];
 if(/tfSheet48/.test(o))return["dev","a"];
 return null}
function noteCat269(n){if(n.id=="syn28")return["account","main"];if(n.id=="ev34")return["privacy","main"];return dc269(n)}

function CHEV269(){try{return IC.chevR||""}catch(e){return ""}}
function icon269(k){try{if(k=="user"&&typeof IU255=="string")return IU255;return IC[k]||IC.gear||""}catch(e){return ""}}
function catOf269(k){return SET269.CATS.find(c=>c.k==k)||SET269.CATS.find(c=>c.k=="more")}
function pad269(){return document.querySelector("#app .screen>.pad")||document.querySelector(".pad")}
SET269.page=function(k){const p=pad269();return p&&p.querySelector(`.pg269[data-cat="${k}"]`)};

/* a section group inside a page (made on first use, in the page's section order) */
function sec269(page,sec,label){
 let g=page.querySelector(`:scope>[data-sec269="${sec}"]`);if(g)return g;
 const order=(SET269.SECS[page.dataset.cat]||[["main",""]]).map(x=>x[0]);
 const lab=label!=null?label:((SET269.SECS[page.dataset.cat]||[]).find(x=>x[0]==sec)||[])[1]||"";
 const frag=document.createDocumentFragment();
 if(lab){const h=document.createElement("p");h.className="gl";h.textContent=lab;h.dataset.lab269=sec;frag.appendChild(h)}
 g=document.createElement("div");g.className="group";g.dataset.sec269=sec;g.dataset.m269="1";frag.appendChild(g);
 // insert before the first later section, else at the end
 const i=order.indexOf(sec);let before=null;
 if(i>=0)for(const s of order.slice(i+1)){const l=page.querySelector(`:scope>[data-lab269="${s}"]`)||page.querySelector(`:scope>[data-sec269="${s}"]`);if(l){before=l;break}}
 page.insertBefore(frag,before);return g}

function newPage269(pad,c){
 const p=document.createElement("div");p.className="pg269";p.dataset.cat=c.k;p.hidden=true;
 p.innerHTML=`<button class="bk269" type="button" aria-label="Back to Settings" onclick="SET269.back()">${CHEV269()}Settings</button><h1 class="h1">${c.t}</h1>`;
 pad.appendChild(p);return p}

/* put one node into its page */
function place269(pad,cat,sec,el,kind,label){
 const c=catOf269(cat);let page=SET269.page(c.k)||newPage269(pad,c);
 if(kind=="row"){sec269(page,sec,label).appendChild(el)}
 else if(kind=="group"){el.dataset.sec269=el.dataset.sec269||sec;
  const lab=label!=null?label:((SET269.SECS[c.k]||[]).find(x=>x[0]==sec)||[])[1]||"";
  const after=[...page.querySelectorAll(`:scope>[data-sec269="${sec}"]`)].pop();
  if(after){after.after(el)}else{page.appendChild(el);if(lab){const h=document.createElement("p");h.className="gl";h.textContent=lab;h.dataset.lab269=sec;el.before(h)}}}
 else{const last=[...page.querySelectorAll(`:scope>[data-sec269="${sec}"]`)].pop();
  // notes sit right after their section (after any notes already there)
  let at=last;while(at&&at.nextElementSibling&&!at.nextElementSibling.matches(".gl,.group"))at=at.nextElementSibling;
  if(at)at.after(el);else page.appendChild(el)}
 toggle269(el)}

/* Off/On pills for a two-state row that still uses the old switch (the row's own onclick does the toggling) */
function toggle269(root){try{(root.matches&&root.matches(".row")?[root]:[...root.querySelectorAll(".row")]).forEach(r=>{
 const t=r.querySelector(":scope>.tog");if(!t||r.querySelector(".seg269"))return;
 const on=t.classList.contains("on"),s=document.createElement("span");s.className="seg269";s.setAttribute("aria-hidden","true");
 s.innerHTML=`<i class="${on?"":"on"}" data-v="0">Off</i><i class="${on?"on":""}" data-v="1">On</i>`;
 s.addEventListener("click",e=>{const v=e.target&&e.target.dataset&&e.target.dataset.v;if(v!=null&&(v=="1")==t.classList.contains("on")){e.stopPropagation();e.preventDefault()}});
 t.after(s)})}catch(e){}}

/* ---- build the hub from whatever the older layers left in .pad ---- */
function build269(){
 const pad=pad269();if(!pad||pad.querySelector(":scope>.hub269"))return null;
 let h1=null,copy=null,last=null,phone=null;const items=[];
 for(const ch of [...pad.children]){
  if(!h1&&ch.matches("h1")){h1=ch;continue}
  if(ch.id=="copyline"){copy=ch;continue}
  if(ch.id=="phone220"){phone=ch;continue}
  if(ch.matches(".group")){const g=groupCat269(ch);if(g){items.push([g,ch,"group"]);last=g;continue}
   const inh=dc269(ch);
   for(const r of [...ch.children]){const c=rowCat269(r)||inh||["more","main"];items.push([c,r,"row"]);last=c}
   ch.remove();continue}
  if(ch.matches("p.gl")&&!ch.id){ch.remove();continue}
  if(ch.matches("p.gl")){items.push([dc269(ch)||["more","main"],ch,"note"]);continue}
  items.push([noteCat269(ch)||last||["more","main"],ch,"note"])}
 // pages in hub order
 SET269.CATS.forEach(c=>newPage269(pad,c));
 // new row: daily goal (the goal lives in the week sheet)
 if(typeof streakSheet=="function"){const b=document.createElement("button");b.className="row";b.id="goal269";b.setAttribute("onclick","streakSheet()");
  b.innerHTML=`<span><b>Daily goal</b><small>Set it in your week view</small></span><span class="val mono">${+st.goal||30} XP</span>${CHEV269()}`;
  items.push([["daily","main"],b,"row"])}
 // rows and groups first, then the notes that sit under them
 for(const [c,el,kind] of items)if(kind!="note")place269(pad,c[0],c[1],el,kind);
 for(const [c,el,kind] of items)if(kind=="note")place269(pad,c[0],c[1],el,kind);
 // v228's "Phone" heading (#phone220) becomes the "On this phone" section heading, keeping its id
 if(phone){const pg=SET269.page("daily"),l=pg&&pg.querySelector(':scope>[data-lab269="phone"]');
  phone.textContent="On this phone";phone.dataset.lab269="phone";if(l)l.replaceWith(phone);else{phone.hidden=true;pg.appendChild(phone)}}
 // the hub
 const hub=document.createElement("div");hub.className="hub269";hub.dataset.m269="1";
 if(h1)hub.appendChild(h1);
 const prof=document.createElement("button");prof.className="prof269";prof.type="button";prof.dataset.m269="1";prof.setAttribute("onclick","SET269.open('account')");
 hub.appendChild(prof);
 const list=document.createElement("div");list.className="cats269";list.dataset.m269="1";
 list.innerHTML=SET269.CATS.map(c=>`<div class="group" data-m269="1" data-hubcat="${c.k}"><button class="row cat269" type="button" onclick="SET269.open('${c.k}')"><span class="ic269" style="background:${c.c}">${icon269(c.ic)}</span><span class="t269">${c.t}</span><span class="v269"></span>${CHEV269()}</button></div>`).join("");
 hub.appendChild(list);
 const foot=document.createElement("div");foot.className="foot269";foot.dataset.m269="1";
 foot.innerHTML=`<p class="ver269">Build ${(typeof FB!="undefined"&&FB.ver)||""}</p>`;if(copy)foot.appendChild(copy);
 hub.appendChild(foot);
 pad.insertBefore(hub,pad.firstChild);
 refresh269();return hub}

/* profile card text, category values, and hide categories with no rows */
function refresh269(){const pad=pad269();if(!pad)return;
 const prof=pad.querySelector(".prof269");
 if(prof){let m={name:"",email:null,photo:""};try{m=me255()}catch(e){}
  const native=!!(window.APP&&APP.native),saved=!!(window.NET&&NET.uid&&NET.saveOK!==false);
  let s=m.email?("Signed in · "+m.email):saved?"Backed up online":"Saved on this device";
  if(!m.email&&!native&&typeof g66Sheet=="function")s+=" · not signed in";
  const av=typeof avatar255=="function"?avatar255(m):`<span class="ic269" style="background:#3B8BFF">${icon269("user")}</span>`;
  prof.innerHTML=`${av}<span><b>${esc(m.name||"You")}</b><small><i class="dot269 ${saved||m.email?"on":""}"></i><span>${esc(s)}</span></small></span>${CHEV269()}`;
  prof.setAttribute("aria-label",(m.name||"You")+", "+s+". Account and progress")}
 const val=(k,v)=>{const e=pad.querySelector(`[data-hubcat="${k}"] .v269`);if(!e)return;e.textContent=v||"";e.classList.toggle("mono",/\d/.test(v||""))};
 try{val("courses",String((st.subj||[]).length))}catch(e){}
 try{val("appearance",cap(st.theme||"dark"))}catch(e){}
 try{const v=pad.querySelector('.pg269 button.row[onclick="newsSheet()"] .val');val("help",v?v.textContent.trim():"")}catch(e){}
 // values on the right: numbers monospace, words in the normal font
 pad.querySelectorAll(".pg269 .row .val").forEach(v=>v.classList.toggle("mono",/^[\sb\d.:·%XP-]+$/.test(v.textContent.trim())&&/\d/.test(v.textContent)));
 SET269.CATS.forEach(c=>{const p=SET269.page(c.k),h=pad.querySelector(`[data-hubcat="${c.k}"]`);
  const n=p?p.querySelectorAll(".row,[data-cat269]").length:0;if(h)h.hidden=!n;
  if(p)p.querySelectorAll(":scope>.group[data-m269]").forEach(g=>{if(!g.children.length){const l=g.previousElementSibling;if(l&&l.dataset.lab269==g.dataset.sec269)l.remove();g.remove()}})})}

/* rows a later layer added after us (data-cat269, or anything left loose in .pad) */
function sweep269(){try{if(view!="settings")return;const pad=pad269();if(!pad||!pad.querySelector(":scope>.hub269"))return;let moved=0;
 pad.querySelectorAll("[data-cat269]").forEach(el=>{const pg=el.closest(".pg269");if(pg&&pg.dataset.cat==el.dataset.cat269)return;
  if(el.parentElement&&el.parentElement.closest("[data-cat269]"))return;
  place269(pad,el.dataset.cat269,el.dataset.sec269||"main",el,el.matches(".row")?"row":el.matches(".group")?"group":"note");moved++});
 for(const ch of [...pad.children]){if(ch.matches(".hub269,.pg269"))continue;
  if(ch.matches("p.gl")&&!ch.id){ch.remove();continue}
  if(ch.matches(".group")){const g=groupCat269(ch);if(g){place269(pad,g[0],g[1],ch,"group")}else{for(const r of [...ch.children]){const c=rowCat269(r)||["more","main"];place269(pad,c[0],c[1],r,"row")}ch.remove()}}
  else{const c=noteCat269(ch)||["more","main"];place269(pad,c[0],c[1],ch,ch.matches(".row")?"row":"note")}moved++}
 const hub=pad.querySelector(":scope>.hub269");
 if(hub)for(const ch of [...hub.children]){if(ch.dataset.m269||ch.matches("h1"))continue;const c=rowCat269(ch)||noteCat269(ch)||["more","main"];place269(pad,c[0],c[1],ch,ch.matches(".row")?"row":ch.matches(".group")?"group":"note");moved++}
 if(moved){refresh269();show269(SET269.cur&&SET269.page(SET269.cur)&&SET269.page(SET269.cur).querySelector(".row,[data-cat269]")?SET269.cur:null)}}catch(e){}}

SET269.add=function(cat,node,o){o=o||{};const pad=pad269();if(!pad||!node)return;
 if(!pad.querySelector(":scope>.hub269")){node.dataset.cat269=cat;if(o.sec)node.dataset.sec269=o.sec;if(!node.isConnected)pad.appendChild(node);return}
 place269(pad,cat,o.sec||"main",node,node.matches(".row")?"row":node.matches(".group")?"group":"note",o.label);refresh269();
 if(SET269.cur)show269(SET269.cur)};

/* ---- showing pages ---- */
function show269(k,dir){const pad=pad269();if(!pad)return;const hub=pad.querySelector(":scope>.hub269");if(!hub)return;
 const pg=k&&SET269.page(k);if(k&&!pg)k=null;
 hub.hidden=!!k;pad.querySelectorAll(":scope>.pg269").forEach(p=>p.hidden=p.dataset.cat!==k);
 const el=k?pg:hub;if(dir&&!(typeof reduced=="function"&&reduced())){el.classList.remove("in269f","in269b");void el.offsetWidth;el.classList.add(dir=="f"?"in269f":"in269b")}}
SET269.open=function(k){const pg=SET269.page(k);if(!pg||!pg.querySelector(".row,[data-cat269]"))return;
 if(!SET269.cur)SET269.hubY=window.scrollY;SET269.cur=k;show269(k,"f");window.scrollTo(0,0);
 try{history.pushState({s269:k},"")}catch(e){}
 try{const b=pg.querySelector(".bk269");b&&b.focus({preventScroll:true})}catch(e){}};
function hub269(){if(!SET269.cur)return;SET269.cur=null;show269(null,"b");window.scrollTo(0,SET269.hubY||0)}
SET269.back=function(){try{if(history.state&&history.state.s269){history.back();return}}catch(e){}hub269()};
window.addEventListener("popstate",()=>{try{if(view=="settings"&&SET269.cur)hub269()}catch(e){}});
document.addEventListener("keydown",e=>{try{if(e.key=="Escape"&&view=="settings"&&SET269.cur&&!document.querySelector("#scrim.in,.scrim.in"))SET269.back()}catch(x){}});
/* left-edge swipe on a sub-page, like iOS */
(()=>{let x0=null,y0=0;
 document.addEventListener("touchstart",e=>{try{x0=null;if(view!="settings"||!SET269.cur||e.touches.length!=1)return;const t=e.touches[0];if(t.clientX<=24){x0=t.clientX;y0=t.clientY}}catch(x){}},{passive:true});
 document.addEventListener("touchend",e=>{try{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=Math.abs(t.clientY-y0);x0=null;if(dx>70&&dy<60)SET269.back()}catch(x){}},{passive:true})})();
/* explicit entry points start at the hub */
document.addEventListener("click",e=>{try{const t=e.target;if(t&&t.closest&&t.closest(".gear64,#yset255,.nav .tab,.nav-in button"))SET269.cur=null}catch(x){}},true);

try{const _set269=settings;SET269._inner=_set269; // _inner: the page as the older layers draw it (tools audit)
settings=function(){const r=_set269.apply(this,arguments);
 try{if(build269()){const k=SET269.cur;const pg=k&&SET269.page(k);show269(pg&&pg.querySelector(".row,[data-cat269]")?k:null);if(!SET269.page(k)||SET269.page(k).hidden)SET269.cur=null}}catch(e){try{console.error("v269",e)}catch(x){}}
 try{queueMicrotask(sweep269)}catch(e){setTimeout(sweep269,0)}
 return r}}catch(e){}
