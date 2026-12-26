/* ===== v137 (2026-12-03): lock down every way outside data gets into the app =====
   Seth: "How good are we when people try to hack this app. Its not if, its when ... make sure its locked down tight."
   Outside data can only arrive through: a friend's card (fixed in b135), an #import= link, a pasted progress code,
   pasted Author-tools lessons, and the two math libraries from cdnjs. Each is closed here.
   1. #import= LINKS (with boot137.js, which runs before v33). The link used to be merged into st silently, whole,
      so a stranger's link could plant HTML/script (Author-tools lessons hold HTML) and the backup would spread it.
      Now: only progress numbers are taken (the same fields as a progress code), and the app asks first.
   2. PROGRESS CODES (restoreMerge27, used by Restore progress and by 1): every field is type-checked; keys must look
      like lesson/question ids or dates, values must be numbers. Old behaviour copied miss/blind/days objects as is.
   3. AUTHOR-TOOLS LESSONS (imp, and st.custom already saved): HTML in pasted lessons is cleaned before it's kept:
      no script/iframe/object/embed/link/meta/base/form tags, no on* attributes, no javascript:/data: links. Lesson
      formatting (b, i, sub, sup, spans, svg drawing) stays. Strings without tags are left exactly as they were.
   4. CDN LIBRARIES: mathjs and KaTeX now load with Subresource Integrity (sha512 from cdnjs, checked against the
      files on 2026-12-03), so a tampered copy on the CDN won't run. If the check fails the calculator falls back to
      basic mode and equations to plain text, as offline. sw.js lets these integrity loads skip old opaque copies.
   Also in this build: index.html CSP meta (object-src 'none'; base-uri 'self'), firestore.rules (fb/ shape and
   size, only the known docs under data/users/{uid}). */
FB.ver="b137";

/* ---------- 2. progress codes: type-checked ---------- */
const KEY137=/^[A-Za-z0-9_.:#\/+\- ]{1,160}$/,DAY137=/^\d{4}-\d{2}-\d{2}$/;
function num137(v,max){v=+v;return Number.isFinite(v)?Math.max(0,Math.min(v,max||1e15)):0}
function map137(o,keyRe,val){const r={};if(!o||typeof o!="object"||Array.isArray(o))return r;let n=0;
 for(const k of Object.keys(o)){if(n>=50000)break;if(!keyRe.test(k))continue;const v=val(o[k]);if(v===undefined)continue;r[k]=v;n++}return r}
function clean137Code(p){if(!p||typeof p!="object"||p.tolerance!="progress")return p;
 const t=Date.parse(typeof p.last=="string"?p.last.slice(0,40):"");
 return {tolerance:"progress",xp:num137(p.xp,1e8),streak:num137(p.streak,1e5),best:num137(p.best,1e5),last:isNaN(t)?"":String(p.last).slice(0,40),
  done:map137(p.done,KEY137,v=>num137(v)),miss:map137(p.miss,KEY137,v=>num137(v)),days:map137(p.days,DAY137,v=>num137(v)||1),
  blind:map137(p.blind,KEY137,v=>typeof v=="boolean"?v:typeof v=="number"&&Number.isFinite(v)?v:undefined)}}
try{const _rm137=restoreMerge27;restoreMerge27=function(p){return _rm137.call(this,clean137Code(p))}}catch(e){}

/* ---------- 1. #import= links: progress only, and ask first ---------- */
let IMP137=null;
try{const raw=sessionStorage.getItem("tol_imp137");if(raw){sessionStorage.removeItem("tol_imp137");
 let b=raw.replace(/-/g,"+").replace(/_/g,"/");b+="===".slice((b.length+3)%4);
 const p=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b),c=>c.charCodeAt(0))));
 if(p&&p.tolerance==="move"&&p.st&&typeof p.st=="object"){const s=p.st;
  const code=clean137Code({tolerance:"progress",xp:s.xp,streak:s.streak,best:s.best,last:s.last,done:s.done,miss:s.miss,days:s.days,blind:s.blind});
  IMP137={code,lessons:Object.keys(code.done).length,xp:code.xp}}
 else IMP137={bad:1}}}catch(e){IMP137={bad:1}}
function imp137Sheet(){const r=IMP137;if(!r||r.shown)return;r.shown=1;
 if(r.bad){sheet(`<h2 class="sht">That link didn’t work</h2><p class="body">It wasn’t a Tolerance progress link, so nothing was changed.</p><button class="btn" onclick="closeSheet()">OK</button>`);return}
 sheet(`<p class="kick blue">Progress link</p><h2 class="sht">Add progress from this link?</h2><p class="body">It adds ${r.lessons} finished lesson${r.lessons==1?"":"s"} and ${r.xp} XP to this device. Your own progress never goes down.</p><p class="body">Only use a link you made yourself with the old app’s Move button.</p><button class="btn" onclick="imp137Go()">Add my progress</button><button class="btn ghost" onclick="closeSheet()">Don’t add</button>`,"var(--blue)")}
function imp137Go(){const r=IMP137;if(!r||!r.code)return;try{const n=restoreMerge27(r.code);st.moved33=Date.now();try{FR32=false}catch(e){}save();closeSheet();
 setTimeout(()=>{build();home();sheet(`<h2 class="sht">Progress added</h2><p class="body">${n.lessons} lesson${n.lessons==1?"":"s"} added${n.xp?`, +${n.xp} XP`:""}. It’s backed up automatically from now on.</p><button class="btn" onclick="closeSheet()">OK</button>`)},300)}
 catch(e){closeSheet()}}
try{const _home137=home;home=function(){const r=_home137.apply(this,arguments);if(IMP137&&!IMP137.shown)setTimeout(imp137Sheet,700);return r}}catch(e){}

/* ---------- 3. Author-tools lessons: clean the HTML ---------- */
const BADTAG137=/^(script|iframe|frame|frameset|object|embed|link|meta|base|form|style|noscript|template|portal)$/i;
function html137(s){if(typeof s!="string"||!/<[a-zA-Z!\/?]/.test(s))return s;
 try{const t=document.createElement("template");t.innerHTML=s;
  t.content.querySelectorAll("*").forEach(el=>{if(BADTAG137.test(el.localName)){el.remove();return}
   for(const a of [...el.attributes]){const n=a.name.toLowerCase(),v=String(a.value||"").replace(/[\s\u0000-\u001f]+/g,"").toLowerCase();
    if(n.startsWith("on")||n=="srcdoc"||n=="formaction"||n=="action"||(/(^|:)(href|src)$|^(xlink:href|poster|data)$/.test(n)&&/^(javascript|vbscript|data):/.test(v)&&!/^data:image\/(png|jpe?g|gif|webp);/.test(v)))el.removeAttribute(a.name)}});
  return t.innerHTML}catch(e){return s.replace(/</g,"&lt;")}}
function deep137(o,d){if(d>12)return o;if(typeof o=="string")return html137(o);if(Array.isArray(o))return o.map(x=>deep137(x,d+1));
 if(o&&typeof o=="object"){const r={};for(const k of Object.keys(o))r[k]=deep137(o[k],d+1);return r}return o}
try{if(Array.isArray(st.custom)&&st.custom.length)st.custom=deep137(st.custom,0)}catch(e){}
try{const _imp137=imp;imp=function(){try{const el=$("#js");if(el){const d=JSON.parse(el.value);el.value=JSON.stringify(deep137(d,0))}}catch(e){}return _imp137.apply(this,arguments)}}catch(e){}

/* ---------- 4. CDN libraries with integrity checks ---------- */
const SRI137={
 math:["https://cdnjs.cloudflare.com/ajax/libs/mathjs/15.2.0/math.min.js","sha512-fXYcvkpBkUf6HH0SGZZT5vkzEnwrABdGem+z4oR5OaOXHHeyIN/Pf47liC6BgEY0rAqG+RR36O9wPzkeLwZjKw=="],
 kxjs:["https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js","sha512-LQNxIMR5rXv7o+b1l8+N1EZMfhG7iFZ9HhnbJkTp4zjNr5Wvst75AqUeFDxeRUa7l5vEDyUiAip//r+EFLLCyA=="],
 kxcss:["https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css","sha512-fHwaWebuwA7NSF5Qg/af4UeDx9XqUpYpOGgubo3yWu+b2IQR4UeQwbb42Ti7gVAjNtVoI/I9TEoYeu9omwcC6g=="]};
function sri137(el,k){el.integrity=SRI137[k][1];el.crossOrigin="anonymous";el.referrerPolicy="no-referrer"}
try{loadMath=function(){if(window.math)return Promise.resolve(MJ=window.math);if(MJP)return MJP;
 MJP=new Promise(res=>{const sc=document.createElement("script");sc.src=SRI137.math[0];sri137(sc,"math");sc.async=true;
  sc.onload=()=>{MJ=window.math||null;res(MJ)};sc.onerror=()=>res(null);document.head.appendChild(sc);setTimeout(()=>res(window.math||null),8000)});
 MJP.then(()=>{const s=$("#mjst");if(s)s.textContent=MJ?"Units and matrices on":"Basic mode (offline)"});return MJP}}catch(e){}
try{loadKatex60=function(){if(window.katex)return Promise.resolve(KX60=window.katex);if(KXP60)return KXP60;
 KXP60=new Promise(res=>{const l=document.createElement("link");l.rel="stylesheet";l.href=SRI137.kxcss[0];sri137(l,"kxcss");document.head.appendChild(l);
  const s=document.createElement("script");s.src=SRI137.kxjs[0];sri137(s,"kxjs");s.async=true;
  s.onload=()=>{KX60=window.katex||null;res(KX60)};s.onerror=()=>{KXP60=null;res(null)};document.head.appendChild(s)});return KXP60}}catch(e){}
