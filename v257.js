/* ===== v257 (2026-12-07): demo labels move off the drawing =====
   Seth: overlapping text "makes the app look really cheap". TIDY53 (v53) only knew straight lines and other labels.
   FREE257 runs after every demo redraw: a label that crosses a line, curve, circle or arrow, sits half on a filled
   shape, touches another label or runs off the picture moves to the nearest free spot (normally within 26 px across and 22 px up or
   down; failing that, the other side of what it names). A label inside a box stays inside it, legend labels stay by their swatch (KEY115), and a label already clear is
   never touched. The choice is remembered per label, so labels do not jitter while a slider moves.
   Checked by tools/demo-check.js (same geometry rules). */
try{FB.ver="b257"}catch(e){}

const MEM257={},OFF257=[[0,0]];
(function(){for(const dx of [0,4,-4,8,-8,12,-12,18,-18,26,-26])for(const dy of [0,-3,3,-6,6,-9,9,-12,12,-16,16,-22,22])if(dx||dy)OFF257.push([dx,dy]);
 OFF257.sort((a,b)=>Math.hypot(a[0],a[1]*1.15)-Math.hypot(b[0],b[1]*1.15))})();
const alpha257=(c,svg)=>{if(!c||c=="none"||c=="transparent")return 0;
 if(c.startsWith("url")){const m=c.match(/#([^)"']+)/),g=m&&svg.querySelector('[id="'+m[1]+'"]'),st=g?[...g.querySelectorAll("stop")]:[];
  return st.length?Math.min(...st.map(s=>{const cs=getComputedStyle(s);return alpha257(cs.stopColor,svg)*+cs.stopOpacity})):1}
 let m=c.match(/\/\s*([\d.]+)(%?)\s*\)/);if(m)return m[2]?m[1]/100:+m[1];m=c.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)/);return m?+m[1]:1};

/* labels that must stay where the demo put them (moving them made them name the wrong thing) */
const PIN257={bolt:["gap"],c1shape:["inflection","valley","peak"],c3ineq:["target"],lanull:["particular"],deshoot:["target"],
 "x:cad-sketch-constraints-4":["h ="],"x:cad-modeling-4":["pitch"],"ph-spring":["kg"]};
const FREE257=function(svg,mem,id){
 if(id=="gears180s")return;   // already clear, and its gear outlines are slow to measure
 const pins=PIN257[id]||[];
 const R=svg.getBoundingClientRect();if(!R.width)return;
 const T=[],G=[],seen={},op=new Map();
 const opac=el=>{if(el===svg.parentNode||!el||!el.getAttribute)return 1;let v=op.get(el);if(v===undefined){const cs=getComputedStyle(el);v=cs.display=="none"||cs.visibility=="hidden"?0:+cs.opacity*opac(el.parentNode);op.set(el,v)}return v};
 const clip=el=>{for(let e=el.parentNode;e&&e!==svg;e=e.parentNode){const cp=e.getAttribute("clip-path"),m=cp&&cp.match(/url\(["']?#([^)"']+)/);if(!m)continue;const c=svg.querySelector('[id="'+m[1]+'"] rect'),M=e.getScreenCTM();if(!c||!M)return null;
   const x=+c.getAttribute("x")||0,y=+c.getAttribute("y")||0,w=+c.getAttribute("width"),h=+c.getAttribute("height"),ax=M.a*x+M.e,ay=M.d*y+M.f,bx=M.a*(x+w)+M.e,by=M.d*(y+h)+M.f;
   return {l:Math.min(ax,bx),r:Math.max(ax,bx),t:Math.min(ay,by),b:Math.max(ay,by)}}return null};
 [...svg.querySelectorAll("text,path,line,polyline,polygon,rect,circle,ellipse")].forEach((el,ord)=>{
  if(el.closest("defs,marker,clipPath,mask,pattern"))return;const o=opac(el);if(o<=.05)return;
  const r=el.getBoundingClientRect();
  if(el.tagName=="text"){const s=el.textContent.trim();if(!s||r.width<1)return;
   const low=/[gjpqy(),;_]/.test(s)?.93:.84,turned=r.height>r.width&&s.length>2;
   const b=turned?{l:r.left+r.width*.2,r:r.right-r.width*.16,t:r.top+.8,b:r.bottom-.8}:{l:r.left+.8,r:r.right-.8,t:r.top+r.height*.2,b:r.top+r.height*low};
   const k=s.replace(/[\d.−-]+/g,"#"),n=seen[k]=(seen[k]||0)+1,sw=el.previousElementSibling;
   const key=!!(sw&&sw.tagName=="rect"&&+sw.getAttribute("width")<=12&&+sw.getAttribute("height")<=4);
   T.push({el,s,b,ord,key,id:k+"|"+n,halo:el.classList.contains("h52"),cb:clip(el)});return}
  const cs=getComputedStyle(el),M=el.getScreenCTM();if(!M||!(M.a*M.d-M.b*M.c))return;
  const w=parseFloat(cs.strokeWidth)||0,sc=Math.sqrt(Math.abs(M.a*M.d-M.b*M.c));
  const sa=w>0?alpha257(cs.stroke,svg)*+cs.strokeOpacity*o:0,fa=el.tagName=="line"?0:alpha257(cs.fill,svg)*+cs.fillOpacity*o;
  if(sa<.12&&fa<.15)return;
  if(el.tagName=="rect"&&+el.getAttribute("width")<=12&&+el.getAttribute("height")<=4)return;
  const hw=w*(cs.vectorEffect=="non-scaling-stroke"?1:sc)/2;
  G.push({el,M,iM:M.inverse(),sc,hw,sa,fa,ord,P:null,cb:clip(el),box:el.tagName=="rect"&&!M.b&&!M.c,
   r:{l:r.left,r:r.right,t:r.top,b:r.bottom}})});
 if(!T.length)return;
 const pt=svg.createSVGPoint();
 const points=g=>{if(g.P)return g.P;g.P=[];try{
   const d=g.el.tagName=="path"?g.el.getAttribute("d")||"":"";
   /* long straight-segment outlines (gears): walk the d text, getPointAtLength is far too slow on them */
   if(d.length>300&&!/[HVCSQTA]|[a-df-y]/.test(d)){let px,py,sx,sy;const add=(x,y)=>{const X=g.M.a*x+g.M.c*y+g.M.e,Y=g.M.b*x+g.M.d*y+g.M.f;if(!g.cb||(X>=g.cb.l&&X<=g.cb.r&&Y>=g.cb.t&&Y<=g.cb.b))g.P.push(X,Y)};
    const line=(x,y)=>{const n=Math.max(1,Math.ceil(Math.hypot(x-px,y-py)*g.sc/2));for(let i=1;i<=n;i++)add(px+(x-px)*i/n,py+(y-py)*i/n);px=x;py=y};
    for(const seg of d.match(/[MLZ][^MLZ]*/g)||[]){const c=seg[0],v=(seg.slice(1).match(/-?[\d.]+(e-?\d+)?/g)||[]).map(Number);
     if(c=="Z"){if(sx!==undefined)line(sx,sy);continue}
     for(let i=0;i+1<v.length;i+=2){if(c=="M"&&!i){px=sx=v[0];py=sy=v[1];add(px,py)}else line(v[i],v[i+1])}}
    return g.P}const L=g.el.getTotalLength(),n=Math.min(500,Math.max(2,Math.ceil(L*g.sc/2)));
   for(let i=0;i<=n;i++){const q=g.el.getPointAtLength(L*i/n),x=g.M.a*q.x+g.M.c*q.y+g.M.e,y=g.M.b*q.x+g.M.d*q.y+g.M.f;
    if(!g.cb||(x>=g.cb.l&&x<=g.cb.r&&y>=g.cb.t&&y<=g.cb.b))g.P.push(x,y)}}catch(e){}return g.P};
 const frac=(g,b)=>{const a=g.r;if(b.r<a.l||b.l>a.r||b.b<a.t||b.t>a.b)return 0;
  if(g.box)return Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t))/((b.r-b.l)*(b.b-b.t));
  let n=0;for(let i=0;i<5;i++)for(let j=0;j<3;j++){pt.x=b.l+(b.r-b.l)*i/4;pt.y=b.t+(b.b-b.t)*j/2;try{if(g.el.isPointInFill(pt.matrixTransform(g.iM)))n++}catch(e){}}return n/15};
 const mv=(b,x,y)=>({l:b.l+x,r:b.r+x,t:b.t+y,b:b.b+y});
 T.forEach((t,i)=>{
  const el=t.el,P=el.parentNode.getScreenCTM&&el.parentNode.getScreenCTM();
  if(t.key||pins.some(x=>t.s.includes(x))||!P||Math.abs(P.b)>1e-6||Math.abs(P.c)>1e-6||!P.a||!P.d)return;
  const b0=t.b,tick=/^([−-]?[\d.,]+( m)?|10\^[−-]?\d+)$/.test(t.s),win={l:b0.l-32,r:b0.r+32,t:b0.t-28,b:b0.b+28};
  const near=G.filter(g=>!(tick&&g.el.tagName=="circle"&&g.r.r-g.r.l<=18)&&!(g.r.r+g.hw<win.l||g.r.l-g.hw>win.r||g.r.b+g.hw<win.t||g.r.t-g.hw>win.b));
  const home=near.filter(g=>g.fa>=.15&&frac(g,b0)>.97);   // boxes the label sits wholly inside
  const B=t.cb?{l:Math.max(R.left,t.cb.l),r:Math.min(R.right,t.cb.r),t:Math.max(R.top,t.cb.t),b:Math.min(R.bottom,t.cb.b)}:{l:R.left,r:R.right,t:R.top,b:R.bottom};
  const cost=(b,lim)=>{let c=0;
   if(b.l<B.l-.5||b.r>B.r+.5||b.t<B.t-.5||b.b>B.b+.5)c+=100;
   for(let j=0;j<T.length;j++){if(j===i)continue;const o=T[j].b;
    if(b.t<o.b+.5&&b.b>o.t-.5&&b.l<o.r+3.6&&b.r>o.l-3.6)c+=(b.l<o.r&&b.r>o.l&&b.t<o.b&&b.b>o.t)?50:12}
   for(const g of near){if(c>=lim)return c;
    const inHome=home.includes(g),f=g.fa>=.15?frac(g,b):0;
    if(inHome&&g.box&&f<.9)c+=30;
    else if(!inHome&&f>.1&&f<.9)c+=9;
    else if(f>=.9&&g.fa>.6&&g.ord>t.ord)c+=20;
    if(g.sa<.12)continue;
    if(home.some(h=>h!==g&&h.fa>.6&&h.ord>g.ord&&h.ord<t.ord))continue;
    const pad=Math.min(5,g.hw+.7),l=b.l-pad,r=b.r+pad,u=b.t-pad,d=b.b+pad;
    if(g.r.r<l||g.r.l>r||g.r.b<u||g.r.t>d)continue;
    const Q=points(g);let n=0;for(let k=0;k<Q.length;k+=2)if(Q[k]>=l&&Q[k]<=r&&Q[k+1]>=u&&Q[k+1]<=d&&++n>=2)break;
    if(n>=2)c+=g.ord<t.ord&&g.hw<=1.05*g.sc?(t.halo?0:5):10}
   return c};
  const kept=mem&&mem[t.id];
  let best=null;
  if(kept&&!cost(mv(b0,kept[0],kept[1]),1))best=kept;
  else{let bc=cost(b0,1e9);if(!bc){if(mem)delete mem[t.id];return}
   const c0=bc;
   /* a cut-off label first slides back inside; if nothing near is free, try the other side of what it is anchored to */
   const fx=b0.r>B.r?B.r-b0.r-.2:b0.l<B.l?B.l-b0.l+.2:0,fy=b0.b>B.b?B.b-b0.b-.2:b0.t<B.t?B.t-b0.t+.2:0,w=b0.r-b0.l+10;
   const tryAt=(x,y,far)=>{const d=Math.hypot(x,y)*.04+(far||0),c=cost(mv(b0,x,y),bc-d)+d;if(c<bc-.01){bc=c;best=[x,y]}return c<1.2+(far||0)};
   let done=false;
   for(const [x,y] of OFF257)if(tryAt(x+fx,y+fy)){done=true;break}
   if(!done&&bc>=4)for(const [x,y] of [[-w,0],[w,0],[-w,-6],[w,-6],[-w,6],[w,6],[-w/2,-14],[w/2,-14],[-w/2,14],[w/2,14],[0,-28],[0,28]])if(tryAt(x,y,1.5))break;
   if(best&&bc>c0-3)best=null;
   /* still on a thin line behind it: a halo breaks the line around the letters */
   if((bc>=4)&&!t.halo&&!home.length&&near.some(g=>g.sa>=.12&&g.ord<t.ord&&g.hw<=1.05*g.sc))el.classList.add("h52")}
  if(!best||(!best[0]&&!best[1]))return;
  const dx=best[0]/P.a,dy=best[1]/P.d,tr=el.getAttribute("transform")||"";
  el.setAttribute("transform",`translate(${dx.toFixed(1)} ${dy.toFixed(1)})${tr?" "+tr:""}`);
  el.dataset.t53x=el.dataset.t53x||0;el.dataset.t53y=el.dataset.t53y||0;   // v249's drag redraw keeps moved labels this way
  t.b=mv(t.b,best[0],best[1]);if(mem)mem[t.id]=best})};

try{const _du257=demoU;demoU=function(p){const r=_du257.apply(this,arguments);
 try{const s=document.getElementById(p+"svg");if(s)s.querySelectorAll("svg").forEach((v,i)=>{if(!v.parentNode.closest("svg"))FREE257(v,MEM257[p+i]||(MEM257[p+i]={}),v.closest(".demo")&&v.closest(".demo").dataset.id)})}catch(e){}return r}}catch(e){}

try{NEWS.unshift({d:"2026-12-07",t:["Labels in the Lab pictures no longer sit on lines, curves or each other."]})}catch(e){}
try{TF48.unshift({b:"b257",k:"labels257",t:"Demo labels moved off the drawings",c:"Drag the sliders in Chip thinning: labels should stay clear and not jitter.",go:["lab","cam-feeds-4"]})}catch(e){}
