
/* ===== v325 (2026-12-10): "3D Lab", a pinned group in the Lab course picker (owner / flag only) =====
   docs/D3.md, docs/SHOWPIECES.md. Seth: browse every d3 demo in the app. The d3 scripts (kit.js, demos-*, show-*) load only for
   the owner in the iOS app with the v324 switch On, or on web with the d3 flag / a dev host. This layer adds, on top of v320's
   picker: one pinned row "3D Lab" above "All courses", and a Lab list for it: the showpieces (x-*) first, then the demos that
   have a 3D version, grouped by area. Each row: demo title + the first sentence of its hint. Opening one shows the 3D demo
   with its own sliders (same labdemo screen as a model set).
   Gate (all must hold, else nothing is added and nothing changes):
   - K3 is loaded (so the d3 scripts ran);
   - iOS app: d3Want324() (owner doc + v298 switch + the "3D demos (preview)" switch); web: the d3 flag is on, or a dev host;
   - premium: prem176() or own297() (owners and testers count) or the paywall flag is off.
   No st fields, no storage, no Firestore, no lesson ids or question positions touched. The group is a pseudo course id "x:3d". */
try{FB.ver="b325"}catch(e){}

const D3ID325="x:3d";
const d3Dev325=()=>{try{return /^https?:$/.test(location.protocol)&&!window.Capacitor&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)}catch(e){return false}};
function d3Ok325(){try{
 if(typeof K3!="object"||!K3||!DEMOS["x-pi"])return false;
 const native=!!(window.APP&&APP.native);
 if(native){if(typeof d3Want324!="function"||!d3Want324())return false}
 else if(!(K3.on()||d3Dev325()))return false;
 return !!(prem176()||own297()||!FLAG("paywall"))}catch(e){return false}}

/* areas: id -> area, in the order they show */
const D3AREAS325=[["Statics",/^st-/],["Mechanics of materials",/^(mo-|cantilever$)/],["Machine elements",/^(gears180|key$|bolt$)/],
 ["Forces and motion",/^ph-(incline|atwood|curve|carts|circle|loop|pair|vec|vecadd|river|proj|acc|suvat|vel|pos|work)/],
 ["Torque and rotation",/^ph-(wrench|seesaw|pulley|skater|spring|pendulum|race|shadows)/],
 ["Calculus and vectors",/^(c2|c3|proj)/],["Aerospace and manufacturing",/^(mach32|am32|mold32|lift$|turnstall$|nozzle$|venturi$)/],["Units and basics",/./]];
const D3SHOW325=["x-pi","x-brach","x-flip","x-wave","x-double","x-lorenz","x-gyro","x-galton"];
const d3Id325=id=>{const e=(K3.NEW&&K3.NEW[id])?id:id;return (!K3.on()&&DEMOS[id+"@3d"])?id+"@3d":e};
function d3Hint325(d){let h=String(d.hint||d.t||"").replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim();
 const m=/^(.{20,}?[.!?])(\s|$)/.exec(h);if(m)h=m[1];return h.length>150?h.slice(0,147).replace(/\s+\S*$/,"")+"…":h}
function d3Items325(){
 const show=D3SHOW325.filter(id=>DEMOS[id]).map(id=>({id,t:DEMOS[id].t||id,h:d3Hint325(DEMOS[id])}));
 const ids=Object.keys(K3.NEW||{}).filter(id=>!/^x-/.test(id)&&DEMOS[id]);
 const groups=D3AREAS325.map(a=>({n:a[0],re:a[1],it:[]}));
 ids.forEach(id=>{const g=groups.find(g=>g.re.test(id)),d=K3.NEW[id]||DEMOS[id];g.it.push({id,t:d.t||id,h:d3Hint325(d)})});
 groups.forEach(g=>g.it.sort((a,b)=>a.t.localeCompare(b.t)));
 return {show,groups:groups.filter(g=>g.it.length)}}
const d3Count325=()=>{const D=d3Items325();return D.show.length+D.groups.reduce((n,g)=>n+g.it.length,0)};

/* ---- picker: pinned row ---- */
const d3Cube325=ic('<path d="M12 3.5 19.5 7.7v8.6L12 20.5 4.5 16.3V7.7z"/><path d="M4.5 7.7 12 12l7.5-4.3M12 12v8.5"/>');
try{const _nm=lpName320;lpName320=function(id){return id==D3ID325?"3D Lab":_nm.apply(this,arguments)}}catch(e){}
try{const _ic=lpIco320;lpIco320=function(id){return id==D3ID325?`<span class="sico" style="--sc:var(--orange)">${d3Cube325}</span>`:_ic.apply(this,arguments)}}catch(e){}
try{const _ll=lpList320;lpList320=function(q){const base=_ll.apply(this,arguments);
 try{if(!d3Ok325())return base;const P=LP320,cur=P&&P.cur,n=d3Count325(),s=(q||"").trim().toLowerCase();
  if(s&&"3d lab showpiece premium".indexOf(s)<0&&!/^\d/.test(s))return base;
  const on=cur==D3ID325,sub=n+" demos · premium preview";
  const row=`<section class="lp-g lp-top"><button class="lp-r${on?" on":""}" style="--rc:var(--orange)" onclick="labSet320('${D3ID325}')" aria-label="3D Lab, ${sub}${on?", showing now":""}"${on?' aria-current="true"':""}>${lpIco320(D3ID325)}<span class="lp-t"><b>3D Lab</b><small>${sub}</small></span>${on?`<span class="lp-end ck">${IC.check}</span>`:`<span class="lp-end">${IC.chevR}</span>`}</button></section>`;
  return row+base.replace('<p class="lp-none">','<p class="lp-none" hidden>')}catch(e){return base}}}catch(e){}

/* ---- Lab list for the group ---- */
const d3Row325=(it,uc)=>`<div class="labrow d3r325" style="--uc:${uc}"><button class="labgo" onclick="d3Open325('${esc(it.id)}')"><span class="grow"><b>${esc(it.t)}</b><small>${esc(it.h)}</small></span></button><button class="labflask" onclick="d3Open325('${esc(it.id)}')" aria-label="Open the 3D demo: ${esc(it.t)}">${IC.flask}</button></div>`;
function d3List325(q){const D=d3Items325();q=(q||"").trim().toLowerCase();
 const hit=it=>!q||(it.t+" "+it.h).toLowerCase().indexOf(q)>=0;
 let h="";const sh=D.show.filter(hit);
 if(sh.length)h+=`<div class="fieldh"><h2>Showpieces</h2><small>${sh.length}</small></div><div class="labu" style="--uc:var(--orange)">${sh.map(i=>d3Row325(i,"var(--orange)")).join("")}</div>`;
 D.groups.forEach(g=>{const it=g.it.filter(hit);if(it.length)h+=`<div class="fieldh"><h2>${esc(g.n)}</h2><small>${it.length}</small></div><div class="labu" style="--uc:var(--blue)">${it.map(i=>d3Row325(i,"var(--blue)")).join("")}</div>`});
 return h||`<p class="sub" style="padding:18px 2px">Nothing matches “${esc(LABQ)}”.</p>`}
try{const _lr=labRender;labRender=function(){
 if(labCur()==D3ID325){if(!d3Ok325()){LABSUB=null;return _lr.apply(this,arguments)}const box=$("#labres");if(box)box.innerHTML=d3List325(LABQ);return}
 return _lr.apply(this,arguments)}}catch(e){}
/* a stale selection (switch turned Off, owner lost) falls back to the Learn course */
try{const _lab=lab;lab=function(){try{if(LABSUB==D3ID325&&!d3Ok325())LABSUB=null}catch(e){}return _lab.apply(this,arguments)}}catch(e){}

/* ---- open one ---- */
function d3Open325(id){const d=DEMOS[id];if(!d||!d3Ok325())return lab();
 try{if(view=="lab")LABY25=scrollY;LAB25=null}catch(e){}LABX39=null;view="labdemo";
 const sh=D3SHOW325.includes(id);
 shell(topbar(curSub())+`<div class="pad"><button class="back" onclick="lab()">${IC.back}Back to 3D Lab</button><div id="labd"></div><div class="labnext"><p class="kick">3D Lab · ${sh?"showpiece":"3D demo"}</p><b>${esc(d.t||id)}</b><small>Drag sideways on the picture to turn it · double-tap to reset</small></div></div>`);
 mountDemo($("#labd"),d3Id325(id));try{lpDemo320()}catch(e){}window.scrollTo(0,0)}

try{const s=document.createElement("style");s.id="css325";s.textContent=`
.d3r325 small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
`;document.head.appendChild(s)}catch(e){}
try{TF48.unshift({b:"b325",k:"d3lab325",t:"3D Lab (owner only)",c:"Lab tab > course pill > 3D Lab (top row). Showpieces first, then the 3D demos by area. Open a few, move the sliders, drag the picture sideways to turn it. Needs Settings > Developer > 3D demos (preview) On.",go:["lab",null]})}catch(e){}
