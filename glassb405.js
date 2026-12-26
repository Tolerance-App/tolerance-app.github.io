/* ===== glassb405 (2026-12-25): the bridge that lets the iPhone app draw the floating controls with real Liquid Glass =====
Seth: "real glass not the css frosty look". Research: tol-session-shots/day1225/glass/research.md. A native UIGlassEffect view
above the web view refracts the page, but web content cannot sit on top of a native view, so what is ON the glass (labels,
icons, the selected-tab pill) is drawn natively too. The web stays the single source of truth: each floating element in PANES
keeps its layout, its taps and its accessibility; this file describes how it looks as a small display list, a host paints it,
and only after the host confirms does the web make its own drawing of that pane invisible. The native host
(app/ios/App/App/CapacitorView.swift, TolGlassHost) is a dumb painter: changing the chrome later needs no native code.

GATE GLB405(): localStorage "tol_glass" "0" off | "1" on | unset: on when G404() (Tol Beta, owners) and a host said glass:true.
Off, or no host (the website, Android, iOS below 26): nothing here runs (no style, no class, no observer, no element; checked by
tools/glasscheck.py against the same tree with this file left out). Settings > Developer > Real glass sets "tol_glass" (owners).

PROTOCOL v1 (JSON string; CSS px = points; origin = top left of the web view, i.e. of the visual viewport):
 web -> host  {v:1,hello:1}                                   once at load: "answer window.__glbHello({glass:true|false})"
 web -> host  {v:1,seq,dpr,theme:"dark"|"light",spacing,panes:[{id,x,y,w,h,r,alpha,tint,items:[...]}],images:{hash:dataURL}}
              items (positions relative to the pane):
                {k:"img",img:hash,x,y,w,h,tint} tint "#rrggbbaa": use the image's alpha as a mask, paint it this colour
                                                tint null: paint the image as it is
                {k:"fill",x,y,w,h,r,color,line} color "#rrggbbaa"; line null or [width, "#rrggbbaa"] (a border)
              (the hash key is "img", not "h": "h" is the height)
              an image's data is sent once per hash (until the next hello), later scenes refer to it by hash.
              Pane order = paint order (last on top). r >= h/2 means a capsule.
 host -> web  window.__glbHello({glass, scale})  scale = the screen's points-to-pixels (3, or 2 on iPhone SE/XR/11);
              images are drawn at it, so the host shows them pixel for pixel (no resampling: text stays as sharp
              and as heavy as the web's)
 host -> web  window.__glbAck({seq, panes:[ids it is now drawing]})
FAIL-SAFE: a pane's web drawing is made invisible only while the host's last ack lists it, the pane is in the scene, and no scene
sent more than 500 ms ago is still unacked. Invisible = class glbh405: filter:opacity(0) and no backdrop filter. Still tappable
(filter does not change hit testing), still measurable, and opacity/visibility/display/transform stay the app's.
DEBUG HOST: window.__glbDebugHost = {} (or {noAck:1}) before load: an in-page host that paints the same scene on a fixed
overlay in today's frosted look, from the same images, and acks. With it on, the app should look almost the same as with it
off (tools/glasscheck.py measures how close). */
(function(){
const K=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
/* ---------------- panes: what floats, by selector (not the header, not sheets) ---------------- */
const PANES=[
 {id:"tabs",sel:"nav.nav .isl254"},          /* the floating tab island (v254, v321, v326) */
 {id:"orb",sel:"nav.nav .orb254"},           /* the round Field calc button */
 {id:"cont",sel:"#cnt254"},                  /* "Continue · <lesson>" chip, shown while the island is shrunk */
 {id:"unit",sel:"#uis405"}                   /* the unit island (ubar405.js) */
];
/* Toasts are not glass (research: toasts, sheets and the lesson action bar stay solid for contrast): the web draws them. A
   native pane is above the whole web view, so a pane that a visible toast overlaps (with its shadow) leaves the scene while
   the toast shows: the host takes that glass away and the web draws the pane under the toast as it always has. */
const TOASTS="#toasts172>.t172",TPAD=6;
const SPACING=0;      /* UIGlassContainerEffect spacing: 0 = panes never melt into each other */
let DPR=3;            /* images are drawn at the host's screen scale (hello's "scale"; 3 until a host says otherwise) */
const STALE=500;      /* ms an unacked scene may wait before the web shows its own drawing again */
const CAP=800;        /* ms of per-frame tracking after a transition or animation starts */

/* ---------------- host ---------------- */
let HOST=null;                 /* {glass:bool} once a host answered */
const NAT=()=>{try{return window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.tolGlass||null}catch(e){return null}};
let DBG=null;                  /* the debug host, if asked for */
function GLB405(){const o=K("tol_glass");if(o==="0")return false;if(o==="1")return true;
 try{return !!(HOST&&HOST.glass&&typeof G404=="function"&&G404())}catch(e){return false}}
window.GLB405=GLB405;
function post(s){try{if(DBG)DBG.recv(s);else{const n=NAT();if(n)n.postMessage(s)}}catch(e){}}
const hasHost=()=>!!(DBG||NAT());
window.__glbHello=function(o){HOST={glass:!!(o&&o.glass)};const sc=+(o&&o.scale);if(sc>=1&&sc<=4&&sc!==DPR){DPR=sc;IMG.clear()}
 SENT.clear();lastKey="";refresh();kick()};   /* the host also says hello again to get every image resent (its cache) */
window.__glbAck=function(a){try{if(!a||typeof a.seq!="number"||(ACK&&a.seq<ACK.seq))return;ACK={seq:a.seq,panes:new Set(a.panes||[])};
 if(a.seq>=seq)unacked=null;else{const t=SENTAT.get(a.seq+1);unacked=t==null?unacked:t}
 for(const k of [...SENTAT.keys()])if(k<=a.seq)SENTAT.delete(k);hide()}catch(e){}};

/* ---------------- state ---------------- */
let on=false,seq=0,lastKey="",ACK=null,unacked=null,raf=0,mo=null,staleT=0,frameN=0;
const SENT=new Set(),SENTAT=new Map(),IMG=new Map(),HID=new Set(),LOOK={};   /* IMG: hash -> {url} (or null: could not draw) */
let tStart=0,tRun=0,tTail=0,capped=false,lastScene=null,PEEK=false,BARE=false;
const LOG=[];   /* debug host only: [{seq,f,t,bytes,panes:{id:[x,y,w,h]}}] */
const ELS=new Map();           /* pane id -> element, from the last build */
const TID=new WeakMap();let tn=0;

/* ---------------- colour ---------------- */
let cv1=null;
function rgba(c){if(!c)return null;let m=/^rgba?\(([^)]*)\)/.exec(c);
 const num=(s,k)=>s.endsWith("%")?parseFloat(s)/100*(k||1):parseFloat(s);
 if(m){const p=m[1].split(/[\s,\/]+/).filter(Boolean);return [num(p[0],255)/255,num(p[1],255)/255,num(p[2],255)/255,p.length>3?num(p[3]):1]}
 m=/^color\(srgb ([^)]*)\)/.exec(c);if(m){const p=m[1].split(/[\s\/]+/).filter(Boolean);return [num(p[0]),num(p[1]),num(p[2]),p.length>3?num(p[3]):1]}
 if(c=="transparent")return [0,0,0,0];
 try{cv1=cv1||document.createElement("canvas");cv1.width=cv1.height=1;const x=cv1.getContext("2d",{willReadFrequently:true});x.clearRect(0,0,1,1);x.fillStyle=c;x.fillRect(0,0,1,1);
  const d=x.getImageData(0,0,1,1).data;return d[3]?[d[0]/255,d[1]/255,d[2]/255,d[3]/255]:[0,0,0,0]}catch(e){return null}}
const h2=v=>Math.max(0,Math.min(255,Math.round(v*255))).toString(16).padStart(2,"0");
const hex=(q,a)=>q?"#"+h2(q[0])+h2(q[1])+h2(q[2])+h2(q[3]*(a==null?1:a)):null;
/* ---------------- hash (two FNV-1a 32 bit lanes) ---------------- */
function hash(s){let a=0x811c9dc5,b=0x01000193^s.length;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,2246822519)}
 return (a>>>0).toString(36)+(b>>>0).toString(36)}
const R2=v=>Math.round(v*100)/100;

/* ---------------- visibility and cover ---------------- */
function alphaOf(e){let a=1;for(let n=e;n&&n.nodeType==1;n=n.parentElement){const c=getComputedStyle(n);if(c.display=="none")return 0;a*=+c.opacity}return a}
const VV=()=>{const v=window.visualViewport;return v?{x:v.offsetLeft,y:v.offsetTop,s:v.scale||1,w:v.width,h:v.height}:{x:0,y:0,s:1,w:innerWidth,h:innerHeight}};
/* covered: something that is not the pane is on top at its centre or near a corner (inset past the rounding) */
function covered(e,R,r){const cs=getComputedStyle(e);const pe=cs.pointerEvents=="none"||[...e.querySelectorAll("*")].some(x=>getComputedStyle(x).pointerEvents=="none");
 if(pe)e.classList.add("glbpe405");
 try{const k=Math.min(R.width/2,R.height/2,r*.3+2),pts=[[R.left+R.width/2,R.top+R.height/2],[R.left+k,R.top+k],[R.right-k,R.top+k],[R.left+k,R.bottom-k],[R.right-k,R.bottom-k]];
  for(const [x,y] of pts){if(x<0||y<0||x>=innerWidth||y>=innerHeight)continue;const h=document.elementFromPoint(x,y);if(h&&h!==e&&!e.contains(h))return true}
  return false}finally{if(pe)e.classList.remove("glbpe405")}}

/* ---------------- items ---------------- */
function radius(cs,w,h){const v=cs.borderTopLeftRadius||"0";const p=v.split(" ")[0];return p.endsWith("%")?parseFloat(p)/100*Math.min(w,h)*1:parseFloat(p)||0}
function isect(a,b){const l=Math.max(a.l,b.l),t=Math.max(a.t,b.t),r=Math.min(a.r,b.r),bt=Math.min(a.b,b.b);return {l,t,r,b:bt}}
const BOX=R=>({l:R.left,t:R.top,r:R.right,b:R.bottom});
/* text: one image per line box, glyphs drawn where the browser put them (Range per character), baseline from the font metrics */
const TL=new WeakMap();   /* text node -> {sig, lines:[{x0,y0,w,h,gl:[[ch,dx,cw]]}]} */
const LTX=new WeakMap();  /* text node -> per line: the last image {k0,h,ox,oy,w,hh} (reused while moving) */
let MOV=false;            /* a transition or animation is being tracked (set per frame) */
let mcv=null;
function mctx(){mcv=mcv||document.createElement("canvas");return mcv.getContext("2d")}
function tx(ch,tt,first){return tt=="uppercase"?ch.toUpperCase():tt=="lowercase"?ch.toLowerCase():tt=="capitalize"&&first?ch.toUpperCase():ch}
const FL=new Set();
function textItems(node,pe,cs,clip,a,PR,out,ix){const t=node.textContent;if(!t||!/\S/.test(t))return true;
 const col=rgba(cs.color);if(!col||col[3]*a<.01)return true;
 const rg=document.createRange();rg.selectNodeContents(node);const rs=[...rg.getClientRects()].filter(r=>r.width>.5&&r.height>.5);if(!rs.length)return true;
 const font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,ls=parseFloat(cs.letterSpacing)||0;
 /* the face must be loaded, or canvas draws a fallback font: load it and leave the pane out until then */
 try{if(document.fonts&&!document.fonts.check(font,t.trim())){const k=font+"|"+t.trim();if(!FL.has(k)){FL.add(k);document.fonts.load(font,t.trim()).then(()=>{FL.delete(k);kick()},()=>{})}return false}}catch(e){}
 const sig=t+"|"+font+"|"+ls+"|"+cs.textTransform+"|"+rs.map(r=>R2(r.width)+"x"+R2(r.height)).join(",");
 let L=TL.get(node);
 if(!L||L.sig!==sig){const lines=rs.map(r=>({x0:r.left,y0:r.top,w:r.width,h:r.height,gl:[]}));let prev=" ";
  for(let i=0;i<t.length;){const cp=t.codePointAt(i),n=cp>0xffff?2:1,ch=String.fromCodePoint(cp);
   rg.setStart(node,i);rg.setEnd(node,i+n);const b=rg.getBoundingClientRect();
   if(b.width>0&&/\S/.test(ch)){const cy=b.top+b.height/2;let li=lines.findIndex(l=>cy>=l.y0-.5&&cy<=l.y0+l.h+.5);if(li<0)li=0;
    const l=lines[li];l.gl.push([tx(ch,cs.textTransform,/\s/.test(prev)),b.left-l.x0,b.width])}
   prev=ch;i+=n}
  L={sig,lines};TL.set(node,L)}
 /* where the node is now (it may have moved since the layout was cached) */
 const dx=rs[0].left-L.lines[0].x0,dy=rs[0].top-L.lines[0].y0;
 const ell=cs.textOverflow=="ellipsis"||getComputedStyle(pe).textOverflow=="ellipsis";
 const x=mctx();x.font=font;const m=x.measureText("Hg"),asc=m.fontBoundingBoxAscent||parseFloat(cs.fontSize)*.8,desc=m.fontBoundingBoxDescent||parseFloat(cs.fontSize)*.2;
 L.lines.forEach((l,k)=>{let gl=l.gl;if(!gl.length)return;const X=l.x0+dx,Y=l.y0+dy;
  let c=isect(clip,{l:X,t:Y,r:X+l.w,b:Y+l.h});
  if(ell&&X+l.w>clip.r+.5){const ew=x.measureText("…").width;const keep=gl.filter(g=>X+g[1]+g[2]<=clip.r-ew+.5);
   const last=keep[keep.length-1];gl=keep.concat([["…",last?last[1]+last[2]:0,ew]])}
  if(c.r-c.l<.5||c.b-c.t<.5)return;
  const pad=Math.ceil(parseFloat(cs.fontSize)*.3);
  /* the image covers the line box plus a pad (overhang), cut to the clip */
  const bx={l:Math.max(X-pad,clip.l),t:Math.max(Y-pad,clip.t),r:Math.min(X+l.w+pad,clip.r),b:Math.min(Y+l.h+pad,clip.b)};
  if(bx.r-bx.l<.5||bx.b-bx.t<.5)return;
  const base=(l.h-(asc+desc))/2+asc,k0=font+"|"+ls+"|"+gl.map(g=>g[0]+"@"+R2(g[1])).join(" ");
  /* moving (a transition or animation is being tracked): reuse this line's last image at the exact position, so motion makes
     no new images (it may sit between pixels for those frames); only if the clip does not cut it */
  let LT=LTX.get(node);if(!LT)LTX.set(node,LT=[]);const pv=LT[k];
  if(MOV&&pv&&pv.k0===k0&&X-pv.ox>=clip.l-.5&&Y-pv.oy>=clip.t-.5&&X-pv.ox+pv.w<=clip.r+.5&&Y-pv.oy+pv.hh<=clip.b+.5){
   out.push({ix,it:{k:"img",img:pv.h,x:R2(X-pv.ox-PR.left),y:R2(Y-pv.oy-PR.top),w:pv.w,h:pv.hh,tint:hex(col,a)}});return}
  /* at rest: the image box starts on the host's pixel grid (1/scale pt) and the fraction is drawn into the image, so the host
     shows it pixel for pixel (an image between pixels is filtered: soft text) */
  const sn=v=>Math.floor(v*DPR+1e-6)/DPR,sc=v=>Math.ceil(v*DPR-1e-6)/DPR,bb={l:sn(bx.l),t:sn(bx.t),r:sc(bx.r),b:sc(bx.b)};
  const ox=X-bb.l,oy=Y-bb.t;
  const key="t|"+font+"|"+ls+"|"+R2(bb.r-bb.l)+"x"+R2(bb.b-bb.t)+"|"+R2(ox)+","+R2(oy+base)+"|"+gl.map(g=>g[0]+"@"+R2(g[1])+"/"+R2(g[2])).join(" ");
  const h=hash(key);
  if(!IMG.has(h)){const W=Math.max(1,Math.round((bb.r-bb.l)*DPR)),H=Math.max(1,Math.round((bb.b-bb.t)*DPR));const c2=document.createElement("canvas");c2.width=W;c2.height=H;
   const g=c2.getContext("2d");g.scale(DPR,DPR);g.font=font;g.fillStyle="#fff";g.textBaseline="alphabetic";
   /* glyph origins on whole host pixels, as the browser draws its own text (canvas would keep the fraction: softer stems) */
   for(const [ch,gx,cw] of gl){const mw=g.measureText(ch).width;g.fillText(ch,Math.round((ox+gx+Math.max(0,(cw-ls-mw)/2)*(ch=="\u2026"?0:1))*DPR)/DPR,oy+base)}
   IMG.set(h,{url:c2.toDataURL("image/png"),w:W,h:H})}
  LT[k]={k0,h,ox,oy,w:R2(bb.r-bb.l),hh:R2(bb.b-bb.t)};
  out.push({ix,it:{k:"img",img:h,x:R2(bb.l-PR.left),y:R2(bb.t-PR.top),w:R2(bb.r-bb.l),h:R2(bb.b-bb.t),tint:hex(col,a)}})});return true}
/* svg: clone with the computed presentation styles written onto every node, drawn to a canvas. One colour -> a mask + tint */
const SP=["fill","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-dasharray","stroke-dashoffset","stroke-opacity",
 "fill-opacity","fill-rule","opacity","display","visibility","font-family","font-size","font-weight","text-anchor","dominant-baseline","paint-order","vector-effect","transform","transform-origin","transform-box"];
const PEND=new Set();
function svgItem(svg,clip,a,PR,out,ix){const R=svg.getBoundingClientRect();if(R.width<.5||R.height<.5)return true;
 const c=isect(clip,BOX(R));if(c.r-c.l<.5||c.b-c.t<.5)return true;
 const rcs=getComputedStyle(svg),lw=parseFloat(rcs.width)||R.width,lh=parseFloat(rcs.height)||R.height;
 const nodes=[svg,...svg.querySelectorAll("*")],sty=[],cols=new Set();
 nodes.forEach((n,i)=>{const s=getComputedStyle(n);const v=SP.map(p=>{let x=s.getPropertyValue(p);if(i==0&&(p=="transform"||p=="transform-origin"))x="";return x?p+":"+x:""}).filter(Boolean);
  sty.push(v);if(s.display!="none"&&s.visibility=="visible")["fill","stroke"].forEach(p=>{const x=s.getPropertyValue(p);if(x&&x!="none"&&!/url\(/.test(x)){const q=rgba(x);if(q&&q[3]>0)cols.add(h2(q[0])+h2(q[1])+h2(q[2]))}})});
 const one=cols.size==1;let tint=null;
 if(one)tint="#"+[...cols][0]+h2(a);
 /* the svg's own transform (the Continue arrow flips with one) is drawn in; ancestors' are in its box */
 const M=rcs.transform&&rcs.transform!="none"?new DOMMatrix(rcs.transform):null;
 const sig=svg.outerHTML+"|"+sty.map(v=>v.join(";")).join("|")+"|"+(one?"1":R2(a))+"|"+R2(lw)+"x"+R2(lh)+"|"+(M?M.toString()+rcs.transformOrigin:"");
 const h=hash(sig);
 if(!IMG.has(h)){if(!PEND.has(h)){PEND.add(h);
   const cl=svg.cloneNode(true),cn=[cl,...cl.querySelectorAll("*")];
   cn.forEach((n,i)=>{let v=sty[i]||[];if(one)v=v.map(d=>/^(fill|stroke):/.test(d)&&!/none|url\(/.test(d)?d.replace(/:(.*)$/,(m0,x)=>{const q=rgba(x);return ":rgba(0,0,0,"+(q?q[3]:1)+")"}):d);n.setAttribute("style",v.join(";"));n.removeAttribute("class")});
   cl.querySelectorAll("use").forEach(u=>{const id=(u.getAttribute("href")||u.getAttribute("xlink:href")||"").replace(/^#/,"");const t=id&&document.getElementById(id);
    if(t&&!cl.querySelector("#"+CSS.escape(id))){let d=cl.querySelector("defs");if(!d){d=document.createElementNS("http://www.w3.org/2000/svg","defs");cl.prepend(d)}d.appendChild(t.cloneNode(true))}});
   cl.setAttribute("xmlns","http://www.w3.org/2000/svg");cl.setAttribute("width",lw);cl.setAttribute("height",lh);
   const im=new Image();const src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(cl));
   im.onload=()=>{try{const W=Math.max(1,Math.ceil(R.width*DPR)),H=Math.max(1,Math.ceil(R.height*DPR));const c2=document.createElement("canvas");c2.width=W;c2.height=H;
     const g=c2.getContext("2d");g.scale(W/R.width,H/R.height);if(!one)g.globalAlpha=a;
     if(M){/* box -> its transformed box: p' = O + M(p - O), shifted so the bounding box starts at 0 */
      const o=rcs.transformOrigin.split(" ").map(parseFloat),T=new DOMMatrix().translate(o[0],o[1]).multiply(M).translate(-o[0],-o[1]);
      const cs4=[[0,0],[lw,0],[0,lh],[lw,lh]].map(([x,y])=>T.transformPoint(new DOMPoint(x,y)));const mx=Math.min(...cs4.map(p=>p.x)),my=Math.min(...cs4.map(p=>p.y));
      const sx=R.width/(Math.max(...cs4.map(p=>p.x))-mx||1),sy=R.height/(Math.max(...cs4.map(p=>p.y))-my||1);
      g.scale(sx,sy);g.translate(-mx,-my);g.transform(T.a,T.b,T.c,T.d,T.e,T.f)}
     else g.scale(R.width/lw,R.height/lh);
     g.drawImage(im,0,0,lw,lh);IMG.set(h,{url:c2.toDataURL("image/png"),w:W,h:H})}catch(e){IMG.set(h,null)}PEND.delete(h);kick()};
   im.onerror=()=>{IMG.set(h,null);PEND.delete(h);kick()};im.src=src}
  return false}
 if(IMG.get(h)===null)return true;   /* could not draw it: leave it out rather than block the pane */
 /* an svg cut by a clip (rows rolling in the unit island) is shown whole while at least half of it is inside, else left out */
 if((c.r-c.l)*(c.b-c.t)<.5*R.width*R.height)return true;
 out.push({ix,it:{k:"img",img:h,x:R2(R.left-PR.left),y:R2(R.top-PR.top),w:R2(R.width),h:R2(R.height),tint}});return true}
function fillItem(e,cs,clip,a,PR,out,ix){const bg=rgba(cs.backgroundColor),bw=parseFloat(cs.borderTopWidth)||0,bc=bw?rgba(cs.borderTopColor):null;
 const hasBg=bg&&bg[3]*a>.003,hasLn=bw>0&&bc&&bc[3]*a>.003&&cs.borderTopStyle!="none";if(!hasBg&&!hasLn)return;
 const R=e.getBoundingClientRect();const c=isect(clip,BOX(R));if(c.r-c.l<.5||c.b-c.t<.5)return;
 out.push({ix,it:{k:"fill",x:R2(c.l-PR.left),y:R2(c.t-PR.top),w:R2(c.r-c.l),h:R2(c.b-c.t),r:R2(Math.min(radius(cs,R.width,R.height),Math.min(R.width,R.height)/2)),color:hasBg?hex(bg,a):"#00000000",line:hasLn?[R2(bw),hex(bc,a)]:null}})}
/* walk a pane in paint order (DOM order; good enough for these small controls) */
function walk(el,clip,a,PR,out,st0){let ready=true;
 for(const n of el.childNodes){
  if(n.nodeType==3){const cs=getComputedStyle(el);if(cs.visibility=="visible"&&!textItems(n,el,cs,clip,a,PR,out,st0.i++))ready=false;continue}
  if(n.nodeType!=1)continue;const cs=getComputedStyle(n);if(cs.display=="none")continue;const ca=a*(+cs.opacity);if(ca<.01)continue;
  if(n instanceof SVGSVGElement){if(cs.visibility=="visible"&&!svgItem(n,clip,ca,PR,out,st0.i++))ready=false;continue}
  if(n instanceof SVGElement||n.tagName=="CANVAS"||n.tagName=="IMG"||n.tagName=="VIDEO")continue;
  if(cs.visibility=="visible")fillItem(n,cs,clip,ca,PR,out,st0.i++);
  let c=clip;if(cs.overflowX!="visible"||cs.overflowY!="visible"){const R=n.getBoundingClientRect(),bl=parseFloat(cs.borderLeftWidth)||0,bt=parseFloat(cs.borderTopWidth)||0;
   c=isect(clip,{l:R.left+bl,t:R.top+bt,r:R.right-(parseFloat(cs.borderRightWidth)||0),b:R.bottom-(parseFloat(cs.borderBottomWidth)||0)})}
  if(!walk(n,c,ca,PR,out,st0))ready=false}
 return ready}

/* ---------------- the scene ---------------- */
function theme(){const q=rgba(getComputedStyle(document.body).backgroundColor);if(!q||q[3]<.5)return document.documentElement.classList.contains("light")?"light":"dark";
 return .2126*q[0]+.7152*q[1]+.0722*q[2]>.5?"light":"dark"}
function paneEls(){const L=[];for(const p of PANES){const es=p.many?[...document.querySelectorAll(p.sel)]:[document.querySelector(p.sel)].filter(Boolean);
  es.forEach(e=>{let id=p.id;if(p.many){if(!TID.has(e))TID.set(e,p.id+(++tn));id=TID.get(e)}L.push([id,e])})}return L}
function toastBoxes(){const L=[];for(const t of document.querySelectorAll(TOASTS)){if(alphaOf(t)<.01||getComputedStyle(t).visibility!="visible")continue;
  const R=t.getBoundingClientRect();if(R.width>0&&R.height>0)L.push({l:R.left-TPAD,t:R.top-TPAD,r:R.right+TPAD,b:R.bottom+TPAD})}return L}
function build(){const vv=VV(),panes=[],imgs={},TB=toastBoxes();ELS.clear();
 for(const [id,e] of paneEls()){ELS.set(id,e);const a=alphaOf(e);if(a<.5)continue;const cs=getComputedStyle(e);if(cs.visibility!="visible")continue;
  const R=e.getBoundingClientRect();if(R.width<1||R.height<1||R.right<=0||R.bottom<=0||R.left>=innerWidth||R.top>=innerHeight)continue;
  if(TB.some(b=>b.l<R.right&&b.r>R.left&&b.t<R.bottom&&b.b>R.top))continue;   /* under a toast: the web draws it */
  const r=Math.min(radius(cs,R.width,R.height),Math.min(R.width,R.height)/2);
  if(covered(e,R,r))continue;
  if(!HID.has(e)&&!BARE)LOOK[id]={bg:cs.backgroundColor,bgi:cs.backgroundImage,bd:cs.borderTopWidth+" "+cs.borderTopStyle+" "+cs.borderTopColor,sh:cs.boxShadow,bf:cs.backdropFilter||cs.webkitBackdropFilter||"none",cs:cs.getPropertyValue("corner-shape")||""};
  const out=[];const ready=walk(e,BOX(R),1,R,out,{i:0});if(!ready)continue;
  const items=out.map(o=>o.it);
  items.forEach(it=>{if(it.k=="img"&&!SENT.has(it.img)){const m=IMG.get(it.img);if(m)imgs[it.img]=m.url}});
  const s=vv.s;
  panes.push({id,x:R2((R.left-vv.x)*s),y:R2((R.top-vv.y)*s),w:R2(R.width*s),h:R2(R.height*s),r:R2(r*s),alpha:R2(a),tint:null,
   items:s==1?items:items.map(it=>Object.assign({},it,{x:R2(it.x*s),y:R2(it.y*s),w:R2(it.w*s),h:R2(it.h*s)},it.r!=null?{r:R2(it.r*s)}:{}))})}
 return {v:1,seq:0,dpr:DPR,theme:theme(),spacing:SPACING,panes,images:imgs}}

/* ---------------- hide / show the web drawing ---------------- */
let CSSD=0;
function css(){if(CSSD)return;CSSD=1;const s=document.createElement("style");s.id="css-glb405";
 s.textContent=".glbh405{filter:opacity(0)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}"+
 ".glbpe405,.glbpe405 *{pointer-events:auto!important}"+
 /* tests only (__glb.bare): the panes' own background, rim and shadow off, to compare the items alone */
 ".glbt405{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.glbt405::before,.glbt405::after{display:none!important}";document.head.appendChild(s)}
function hide(){const now=performance.now(),stale=unacked!=null&&now-unacked>STALE,ids=new Set((lastScene&&lastScene.panes||[]).map(p=>p.id));
 const want=new Set();if(on&&ACK&&!stale&&!PEEK)for(const [id,e] of ELS)if(ids.has(id)&&ACK.panes.has(id))want.add(e);
 for(const e of [...HID])if(!want.has(e)){e.classList.remove("glbh405");HID.delete(e)}
 for(const e of want)if(!HID.has(e)){e.classList.add("glbh405");HID.add(e)}
 if(mo)mo.takeRecords()}
function armStale(){clearTimeout(staleT);if(unacked==null)return;const left=STALE-(performance.now()-unacked);staleT=setTimeout(()=>{hide();if(unacked!=null&&performance.now()-unacked<=STALE)armStale()},Math.max(0,left)+10)}

/* ---------------- sending ---------------- */
function frame(ts){raf=0;if(!on)return;frameN++;const now=performance.now();
 let sc;try{sc=build()}catch(e){sc={v:1,seq:0,dpr:DPR,theme:"dark",spacing:SPACING,panes:[],images:{}}}
 const key=JSON.stringify([sc.theme,sc.spacing,sc.panes]);
 if(key!==lastKey){lastKey=key;sc.seq=++seq;for(const h in sc.images)SENT.add(h);const s=JSON.stringify(sc);lastScene=sc;
  SENTAT.set(seq,now);if(unacked==null)unacked=now;armStale();
  if(DBG)LOG.push({seq,f:frameN,t:ts||now,bytes:s.length,nimg:Object.keys(sc.images).length,panes:Object.fromEntries(sc.panes.map(p=>[p.id,[p.x,p.y,p.w,p.h]]))});
  post(s)}
 hide();
 /* keep tracking while a transition or animation runs (capped), plus two frames after the last one ends */
 let anim=false;if(!capped)for(const e of ELS.values()){try{if(e.getAnimations({subtree:true}).some(x=>x.playState=="running")){anim=true;break}}catch(_){}}
 if((tRun>0||tTail>0||anim)&&!capped){if(!tStart)tStart=now;if(now-tStart>CAP){capped=true;tStart=0;tRun=0;tTail=0;MOV=false;kick();return}if(tTail>0&&tRun<=0)tTail--;MOV=true;raf=requestAnimationFrame(frame)}
 else{tStart=0;if(MOV){MOV=false;kick()}}}
function kick(){if(on&&!raf)raf=requestAnimationFrame(frame)}
const isOurs=n=>{for(let e=n&&n.nodeType==1?n:n&&n.parentElement;e;e=e.parentElement)if(e.id=="glbd405")return true;return false};
function trig(){capped=false;kick()}
function trun(e){if(isOurs(e.target))return;capped=false;tRun++;if(!tStart)tStart=performance.now();tTail=2;kick()}
function tend(e){if(isOurs(e.target))return;tRun=Math.max(0,tRun-1);tTail=2;capped=false;kick()}
const EV=[["transitionrun",trun],["animationstart",trun],["transitionend",tend],["transitioncancel",tend],["animationend",tend],["animationcancel",tend]];
function start(){if(on)return;on=true;css();
 mo=new MutationObserver(rs=>{if(rs.some(r=>!isOurs(r.target)&&!(r.type=="attributes"&&r.attributeName=="class"&&r.target.classList&&(r.oldValue||"").replace(/\s*glb(h|pe)405/g,"")==(r.target.className||"").replace(/\s*glb(h|pe)405/g,""))))trig()});
 mo.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeOldValue:true,attributeFilter:["class","style","hidden","open","aria-hidden"]});
 EV.forEach(([n,f])=>document.addEventListener(n,f,true));
 addEventListener("resize",trig);addEventListener("scroll",trig,{passive:true});
 if(window.visualViewport){visualViewport.addEventListener("resize",trig);visualViewport.addEventListener("scroll",trig)}
 trig()}
function stop(){if(!on)return;on=false;if(raf)cancelAnimationFrame(raf);raf=0;if(mo){mo.disconnect();mo=null}
 EV.forEach(([n,f])=>document.removeEventListener(n,f,true));removeEventListener("resize",trig);removeEventListener("scroll",trig);
 if(window.visualViewport){visualViewport.removeEventListener("resize",trig);visualViewport.removeEventListener("scroll",trig)}
 for(const e of HID)e.classList.remove("glbh405");HID.clear();clearTimeout(staleT);
 /* tell the host to take its glass away */
 seq++;lastScene={panes:[]};lastKey="";post(JSON.stringify({v:1,seq,dpr:DPR,theme:theme(),spacing:SPACING,panes:[],images:{}}))}
function refresh(){if(GLB405()&&hasHost())start();else stop()}
window.glb405=refresh;
/* test hooks (read-only views of the state) */
window.__glb={log:LOG,look:LOOK,hidden:()=>[...ELS].filter(([,e])=>HID.has(e)).map(([id])=>id),scene:()=>lastScene,on:()=>on,frame:()=>frameN,
 /* tests: show the web drawing and hide the debug overlay (true), or back (false), in one go */
 peek:v=>{PEEK=!!v;const o=document.getElementById("glbd405");if(o)o.style.visibility=PEEK?"hidden":"";hide()},
 bare:v=>{BARE=!!v;for(const e of ELS.values())e.classList.toggle("glbt405",BARE);if(mo)mo.takeRecords();lastKey="";kick()}};

/* ---------------- Settings > Developer > Real glass (owners) ---------------- */
function note(){const o=K("tol_glass");return o==="0"?"Off on this device":o==="1"?"On on this device"+(hasHost()?"":" (no glass host here)"):
 "Automatic: "+(GLB405()?"on":"off")+(HOST?HOST.glass?" (iOS 26 glass host)":" (host has no glass)":" (no glass host here)")}
window.devGlb405=function(v){try{if(v)localStorage.setItem("tol_glass",v);else localStorage.removeItem("tol_glass")}catch(e){}
 try{document.querySelectorAll("#devglb405 button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v==(K("tol_glass")||""))))}catch(e){}
 try{const n=document.getElementById("devglb405n");if(n)n.textContent=note()}catch(e){}refresh()};
try{const _sg=settings;settings=function(){const r=_sg.apply(this,arguments);
 try{if(view!="settings"||typeof own297!="function"||!own297()||document.getElementById("devglb405"))return r;
  const now=K("tol_glass")||"",opts=[["","Automatic"],["0","Off"],["1","On"]];const w=document.createElement("div");
  w.innerHTML=`<div class="group" id="devglb405"><div class="row" style="display:block"><span><b>Real glass</b><small id="devglb405n">${esc(note())}</small></span><div class="anc175">${opts.map(([v,t])=>`<button data-v="${v}" aria-pressed="${v==now}" onclick="devGlb405(this.dataset.v)">${t}</button>`).join("")}</div></div></div>`;
  const g=w.firstElementChild,host=document.getElementById("dev404");
  if(host){const rw=g.firstElementChild;rw.id="devglb405";g.removeAttribute("id");host.appendChild(rw)}
  else if(window.SET269&&typeof SET269.add=="function")SET269.add("dev",g,{sec:"a"});else{const h=document.querySelector(".pad .h1");if(h)h.after(g)}}catch(e){}
 return r}}catch(e){}

/* ---------------- debug host (tests only) ---------------- */
function DebugHost(opt){const ov=document.createElement("div");ov.id="glbd405";ov.setAttribute("aria-hidden","true");
 ov.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;contain:layout style";
 const P=new Map(),IM={};let att=false;
 function el(t,css){const e=document.createElement(t);e.style.cssText=css;return e}
 function recv(str){const sc=JSON.parse(str);if(sc.hello){setTimeout(()=>window.__glbHello({glass:true,scale:window.devicePixelRatio||1}),0);return}
  if(!att){document.body.appendChild(ov);att=true}Object.assign(IM,sc.images||{});const seen=new Set();
  sc.panes.forEach((p,pi)=>{seen.add(p.id);let d=P.get(p.id);if(!d){d={e:el("div","position:absolute;box-sizing:border-box;overflow:visible"),c:el("div","position:absolute;inset:0;overflow:hidden"),k:[]};d.e.appendChild(d.c);P.set(p.id,d)}
   if(ov.children[pi]!==d.e)ov.insertBefore(d.e,ov.children[pi]||null);
   const L=BARE?{bg:"transparent",bgi:"none",bd:"0px none transparent",sh:"none",bf:"none",cs:""}:LOOK[p.id]||{},r=p.r>=p.h/2-.01?p.h/2:p.r,vv=VV();
   /* back to page CSS px (the overlay is in the layout viewport) */
   Object.assign(d.e.style,{left:(p.x/vv.s+vv.x)+"px",top:(p.y/vv.s+vv.y)+"px",width:p.w/vv.s+"px",height:p.h/vv.s+"px",borderRadius:r/vv.s+"px",backgroundColor:L.bg||"rgba(19,24,32,.66)",backgroundImage:L.bgi&&L.bgi!="none"?L.bgi:"none",
    border:L.bd||"none",boxShadow:L.sh||"none",backdropFilter:L.bf||"none",webkitBackdropFilter:L.bf||"none",opacity:p.alpha});
   if(L.cs)d.e.style.setProperty("corner-shape",L.cs);d.c.style.borderRadius=d.e.style.borderRadius;if(L.cs)d.c.style.setProperty("corner-shape",L.cs);
   const bw=parseFloat(L.bd)||0;d.c.style.inset=(-bw)+"px";
   p.items.forEach((it,i)=>{const key=JSON.stringify(it);if(d.k[i]&&d.k[i].key===key)return;let n;
    if(it.k=="img"){n=it.tint?el("div",`position:absolute;background:${it.tint.slice(0,7)};opacity:${parseInt(it.tint.slice(7,9),16)/255};-webkit-mask:url("${IM[it.img]}") 0 0/100% 100% no-repeat;mask:url("${IM[it.img]}") 0 0/100% 100% no-repeat`)
     :el("img","position:absolute");if(!it.tint)n.src=IM[it.img]}
    else n=el("div",`position:absolute;box-sizing:border-box;background:${it.color};border-radius:${it.r}px;${it.line?`border:${it.line[0]}px solid ${it.line[1]}`:""}`);
    /* by transform, so an item can sit between device pixels as the web's text does (no will-change: a layer of its own at a
       fractional offset is resampled, which blurs it) */
    Object.assign(n.style,{left:"0",top:"0",transform:`translate(${it.x}px,${it.y}px)`,width:it.w+"px",height:it.h+"px"});
    if(d.k[i])d.c.replaceChild(n,d.k[i].n);else d.c.appendChild(n);d.k[i]={key,n}});
   while(d.k.length>p.items.length){const x=d.k.pop();x.n.remove()}});
  for(const [id,d] of P)if(!seen.has(id)){d.e.remove();P.delete(id)}
  if(!opt.noAck){const ids=sc.panes.map(p=>p.id),s=sc.seq;setTimeout(()=>window.__glbAck({seq:s,panes:ids}),0)}}
 return {recv}}

/* ---------------- start ---------------- */
try{if(window.__glbDebugHost){DBG=DebugHost(window.__glbDebugHost||{})}
 if(hasHost())post(JSON.stringify({v:1,hello:1}))}catch(e){}
})();
