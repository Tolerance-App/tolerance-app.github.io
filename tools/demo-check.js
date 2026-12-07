/* Demo layout check (dev tool, not loaded by the app).
   Load it into a running copy of the app (local server, phone-width viewport, 375 px), then:
     await demoCheck()                    // every demo
     await demoCheck(["bear50","fo51"])   // some demo ids
     await demoCheck(null,{lessons:["ctrl-feedback-2"]})  // demos by lesson id
     await demoCheck(null,{shard:[0,4]})  // every 4th demo (parallel runs)
   Each demo is mounted at the width it has on a 375 px phone and swept: default; every slider at min, 25, 50, 75 %
   and max (others at default); every pill option; 16 seeded random combinations of all sliders and pills; for
   animated demos, 6 frames at default and at 2 combinations. It reports:
     text-text       two labels overlap
     text-crowd      two labels closer than about 4 px side by side (they read as one on a phone)
     text-line       a label sits on a straight horizontal or vertical line (grid, marker, guide, axis)
     text-stroke     a label crosses any other stroked shape (curve, circle, arc, arrow, outline, dashed or not)
     text-fill-edge  a label sits half on, half off a filled shape (or under one)
     clipped         a label runs past the edge of the picture
     overflow        the demo is wider than its card at 375 or 360 px
     html-text       HTML text inside the demo overlaps other HTML text or a label in the picture
   Exemptions (nothing broader):
     - h52 halo labels may cross THIN lines (stroke up to 2 px) : the line breaks around them (v52). A halo does not excuse a label half on a filled shape.
     - a legend label beside its own key swatch (rect up to 12 x 4, KEY115) ignores that swatch.
     - shapes inside defs / marker / clipPath / mask / pattern are not painted where they sit.
     - a label's own background: an opaque shape drawn after a line and before the label, covering the whole label,
       hides the line. A label wholly inside a filled box, pill or circle is fine.
     - an axis tick number under a data marker dot (circle up to 18 px): it is obvious where the axis crosses (Seth,
       2026-12-07).
     - labels hidden by display, visibility or opacity 0.
   Clip-paths (b53): a line cut by a clip-path counts only where it shows; a label clipped away entirely is skipped if it
   lies over 16 px outside the clip (it labels something off screen); a label cut by the clip edge counts as clipped.
   It cannot see canvas drawings. Returns [{id, title, issues:["<state> <kind>: …"], worst:[state, state]}] for demos
   with issues; a state is "default" or "key=value,key2=value2" (set it with demoState). */
(function(){
const GEO="path,line,polyline,polygon,rect,circle,ellipse",SKIP="defs,marker,clipPath,mask,pattern";
const W375=327,W360=312;   // width of the .demo card in a lesson on a 375 / 360 px phone
const OV=(a,b)=>{const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);return w>0&&h>0?w*h:0};
const box=(l,t,r,b)=>({left:l,top:t,right:r,bottom:b,width:r-l,height:b-t});
const shrink=(r,d)=>box(r.left+d,r.top+d,r.right-d,r.bottom-d);
const inR=(x,y,r)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
/* a gradient fill counts as solid only if no stop fades out (soft glows are not shapes a label can be "half on") */
const gradA=(c,svg)=>{const m=c.match(/#([^)"']+)/),g=m&&svg.querySelector('[id="'+m[1]+'"]');if(!g)return 1;
 const st=[...g.querySelectorAll("stop")];if(!st.length)return 1;return Math.min(...st.map(s=>{const cs=getComputedStyle(s);return alpha(cs.stopColor)*+cs.stopOpacity}))};
const alpha=c=>{if(!c||c=="none"||c=="transparent")return 0;if(c.startsWith("url"))return 1;let m=c.match(/\/\s*([\d.]+)(%?)\s*\)/);if(m)return m[2]?m[1]/100:+m[1];
 m=c.match(/^rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)/);return m?+m[1]:1};
function opac(el,root){let o=1;for(let e=el;e&&e!==root;e=e.parentNode){if(!e.getAttribute)continue;const cs=getComputedStyle(e);if(cs.display=="none"||cs.visibility=="hidden")return 0;o*=+cs.opacity}return o}
const clipBox=(el,svg)=>{for(let e=el.parentNode;e&&e!==svg;e=e.parentNode){const cp=e.getAttribute&&e.getAttribute("clip-path"),m=cp&&cp.match(/url\(["']?#([^)"']+)/);if(!m)continue;const c=svg.querySelector('[id="'+m[1]+'"] rect'),M=e.getScreenCTM();if(!c||!M)return null;
 const x=+c.getAttribute("x")||0,y=+c.getAttribute("y")||0,w=+c.getAttribute("width"),h=+c.getAttribute("height"),P=[[x,y],[x+w,y+h]].map(([a,b])=>[M.a*a+M.c*b+M.e,M.b*a+M.d*b+M.f]);
 return box(Math.min(P[0][0],P[1][0]),Math.min(P[0][1],P[1][1]),Math.max(P[0][0],P[1][0]),Math.max(P[0][1],P[1][1]))}return null};
const say=s=>'"'+s.slice(0,32)+'"';
function shapeName(g,cs){const t=g.tagName;let n=t;if(t=="path"){const d=g.getAttribute("d")||"";n=/[CQAST]/i.test(d)?"curve":/Z/i.test(d)?"shape":"path"}
 return n+(cs.strokeDasharray&&cs.strokeDasharray!="none"?" dashed":"")}

function scanSvg(svg,add){const R=svg.getBoundingClientRect(),pt=svg.createSVGPoint();
 const all=[...svg.querySelectorAll("text,"+GEO)];
 const T=[],G=[];
 all.forEach((el,ord)=>{if(el.closest(SKIP))return;const o=opac(el,svg.parentNode);if(o<=0.05)return;
  if(el.tagName=="text"){const s=el.textContent.trim();if(!s)return;const r0=el.getBoundingClientRect();if(r0.width<1)return;
   let bb;try{bb=el.getBBox()}catch(e){return}const M=el.getScreenCTM();if(!M||!(M.a*M.d-M.b*M.c))return;
   // glyph box in the label's own axes (so rotated labels work): drop the font's empty top and bottom margins
   const x0=bb.x+.8,x1=bb.x+bb.width-.8,y0=bb.y+bb.height*.2,y1=bb.y+bb.height*(/[gjpqy(),;_]/.test(s)?.93:.84);
   const map=(x,y)=>[M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f];
   const C=[map(x0,y0),map(x1,y0),map(x1,y1),map(x0,y1)],xs=C.map(p=>p[0]),ys=C.map(p=>p[1]);
   const r=box(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys));
   const cb=clipBox(el,svg);if(cb&&!OV(r,box(cb.left-16,cb.top-16,cb.right+16,cb.bottom+16)))return;
   const nx=Math.max(8,Math.ceil((x1-x0)/4)),P=[];for(let i=0;i<=nx;i++)for(let j=0;j<=3;j++)P.push(map(x0+(x1-x0)*i/nx,y0+(y1-y0)*j/3));
   const iM=M.inverse(),ts=Math.sqrt(Math.abs(M.a*M.d-M.b*M.c))||1;
   T.push({el,s,r,r0:shrink(r0,.8),cb,P,ord,halo:el.classList.contains("h52"),
    has:(x,y,pad0)=>{const pad=pad0/ts,u=iM.a*x+iM.c*y+iM.e,v=iM.b*x+iM.d*y+iM.f;return u>=x0-pad&&u<=x1+pad&&v>=y0-pad&&v<=y1+pad}})}
  else{const cs=getComputedStyle(el),M=el.getScreenCTM();if(!M||!(M.a*M.d-M.b*M.c))return;const r=el.getBoundingClientRect();
   const sw=parseFloat(cs.strokeWidth)||0,scale=Math.sqrt(Math.abs(M.a*M.d-M.b*M.c))||1;
   const sa=sw>0?alpha(cs.stroke)*+cs.strokeOpacity*o:0,fa=el.tagName=="line"?0:(cs.fill.startsWith("url")?gradA(cs.fill,svg):alpha(cs.fill))*+cs.fillOpacity*o;
   if(sa<.12&&fa<.15)return;
   const d=el.tagName=="path"?el.getAttribute("d")||"":"";
   const straight=(el.tagName=="line"||/^\s*M[\d.\s,-]+([HVL][\d.\s,-]+)+\s*$/i.test(d))&&(r.width<3||r.height<3);
   const sbox=el.tagName=="rect"&&(+el.getAttribute("width"))<=12&&(+el.getAttribute("height"))<=4;
   G.push({el,cs,M,iM:M.inverse(),r,hw:sw*(cs.vectorEffect=="non-scaling-stroke"?1:scale)/2,scale,sa,fa,straight,sbox,ord,cb:clipBox(el,svg),P:null})}});
 const inFill=(g,x,y)=>{pt.x=x;pt.y=y;try{return g.el.isPointInFill(pt.matrixTransform(g.iM))&&(!g.cb||inR(x,y,g.cb))}catch(e){return false}};
 const stroke=g=>{if(g.P)return g.P;g.P=[];try{const L=g.el.getTotalLength(),n=Math.min(900,Math.max(2,Math.ceil(L*g.scale/1.5)));
   for(let i=0;i<=n;i++){const q=g.el.getPointAtLength(L*i/n),x=g.M.a*q.x+g.M.c*q.y+g.M.e,y=g.M.b*q.x+g.M.d*q.y+g.M.f;if(!g.cb||inR(x,y,g.cb))g.P.push([x,y])}}catch(e){}return g.P};
 for(let i=0;i<T.length;i++){const a=T[i];
  for(let j=i+1;j<T.length;j++){const b=T[j];
   if(OV(a.r0,b.r0)>3&&OV(a.r,b.r)>3)add("text-text",say(a.s)+" / "+say(b.s));
   else if(OV(box(a.r.left-3.4,a.r.top-.5,a.r.right+3.4,a.r.bottom+.5),b.r)>0)add("text-crowd",say(a.s)+" / "+say(b.s))}
  const B=a.cb?box(Math.max(R.left,a.cb.left),Math.max(R.top,a.cb.top),Math.min(R.right,a.cb.right),Math.min(R.bottom,a.cb.bottom)):R;
  if(a.r0.left<B.left-1||a.r0.right>B.right+1||a.r0.top<B.top-1||a.r0.bottom>B.bottom+1)add("clipped",say(a.s));
  const near=G.filter(g=>{const r=g.r,p=g.hw+1;return !(r.right+p<a.r.left||r.left-p>a.r.right||r.bottom+p<a.r.top||r.top-p>a.r.bottom)});
  if(!near.length)continue;
  const frac=new Map();for(const g of near){if(g.fa<.15||g.sbox)continue;let n=0;for(const [x,y] of a.P)if(inFill(g,x,y))n++;frac.set(g,n/a.P.length)}
  const covers=near.filter(g=>g.fa>.6&&frac.get(g)>.97);
  const tick=/^([−-]?[\d.,]+( m)?|10\^[−-]?\d+)$/.test(a.s);
  for(const g of near){
   if(g.sbox)continue;
   if(tick&&g.el.tagName=="circle"&&g.r.width<=18)continue;
   const f=frac.get(g)||0;
   const hidden=covers.some(c=>c!==g&&c.ord>g.ord&&c.ord<a.ord);
   if(hidden)continue;
   let hit=0;
   if(g.sa>=.12&&!(a.halo&&g.ord<a.ord&&g.hw<=1.05*g.scale)){const pad=Math.min(24,g.hw+.5);
    for(const [x,y] of stroke(g))if(a.has(x,y,pad)&&++hit>=2)break}
   if(hit>=2){add(g.straight?"text-line":"text-stroke",say(a.s)+" × "+shapeName(g.el,g.cs));continue}
   if(f>.12&&f<.88)add("text-fill-edge",say(a.s)+" × "+shapeName(g.el,g.cs));
   else if(f>=.88&&g.fa>.6&&g.ord>a.ord)add("text-fill-edge",say(a.s)+" under "+shapeName(g.el,g.cs))}}
 return T}

function scanHtml(demo,T,add){const H=[],w=document.createTreeWalker(demo,NodeFilter.SHOW_TEXT),rg=document.createRange();
 for(let n;(n=w.nextNode());){const el=n.parentElement,s=n.textContent.trim();if(!s||!el||el.closest("svg,script,style,canvas"))continue;
  if(!opac(el,demo.parentNode))continue;rg.selectNodeContents(n);
  for(const r of rg.getClientRects())if(r.width>1&&r.height>1)H.push({el,s,r:box(r.left+1,r.top+r.height*.2,r.right-1,r.bottom-r.height*.2)})}
 for(let i=0;i<H.length;i++){const a=H[i];
  for(let j=i+1;j<H.length;j++){const b=H[j];if(a.el!==b.el&&OV(a.r,b.r)>4)add("html-text",say(a.s)+" / "+say(b.s))}
  for(const t of T)if(OV(a.r,t.r)>4)add("html-text",say(a.s)+" / label "+say(t.s))}}

function overflow(host,add,w){const d=host.querySelector(".demo");if(!d)return;const D=d.getBoundingClientRect();
 for(const e of d.querySelectorAll("*")){if(e.closest("svg")&&e.tagName!="svg")continue;if(e.closest(".pills,[data-scroll]"))continue;const r=e.getBoundingClientRect();
  if(r.width&&(r.right>D.right+1||r.left<D.left-1)){add("overflow",`${(e.className&&e.className.baseVal===undefined&&e.className)||e.tagName.toLowerCase()} sticks out at ${w} px`);return}}}

const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};
function controls(host){return {
 ranges:[...host.querySelectorAll('input[type=range][data-k]')].map(i=>({i,k:i.dataset.k,min:+i.min||0,max:i.max===""?100:+i.max,v0:i.value})),
 pills:[...host.querySelectorAll('input[type=hidden][data-k]')].map(h=>({i:h,k:h.dataset.k,v0:h.value,
  opts:[...h.parentNode.querySelectorAll(".pill")].map(b=>(b.getAttribute("onclick")||"").match(/'([^']*)'\)$/)).filter(Boolean).map(m=>m[1])}))}}
/* set a state string ("k=v,k2=v2") on a mounted demo and redraw; controls not named go back to default */
window.demoState=function(host,state,C){C=C||host._c||(host._c=controls(host));const want={};let anim=null;
 if(state&&state!="default")for(const kv of state.split(",")){const [k,v]=kv.split("=");if(k=="anim")anim=+v;else want[k]=v}
 for(const c of [...C.pills,...C.ranges]){const v=c.k in want?want[c.k]:c.v0;c.i.value=v;
  if(c.opts)c.i.parentNode.querySelectorAll(".pill").forEach(b=>b.classList.toggle("on",(b.getAttribute("onclick")||"").endsWith("'"+v+"')")))}
 const d=host.querySelector(".demo");demoU(d.dataset.p);
 const svg=host.querySelector(".dsvg svg"),f=anim||0;
 try{d.getAnimations({subtree:true}).forEach(a=>{const t=a.effect.getComputedTiming(),dur=+t.duration;a.pause();if(isFinite(dur))a.currentTime=dur*f})}catch(e){}
 try{if(svg&&svg.querySelector("animate,animateTransform,animateMotion")){svg.pauseAnimations();svg.setCurrentTime(f*4)}}catch(e){}};
function states(id,C,d){const S=["default"],rnd=rng(hash(id)),fmt=v=>String(+v.toFixed(6));
 const at=(c,f)=>{const step=+c.i.step||1;let v=c.min+Math.round((c.max-c.min)*f/step)*step;return fmt(Math.min(c.max,v))};
 for(const c of C.ranges)for(const f of [0,.25,.5,.75,1])S.push(c.k+"="+at(c,f));
 for(const c of C.pills)for(const o of c.opts)if(o!=c.v0)S.push(c.k+"="+o);
 const combo=()=>[...C.ranges.map(c=>c.k+"="+at(c,rnd())),...C.pills.filter(c=>c.opts.length).map(c=>c.k+"="+c.opts[Math.floor(rnd()*c.opts.length)])].join(",");
 const combos=[];if(C.ranges.length+C.pills.length>1)for(let i=0;i<16;i++)combos.push(combo());S.push(...combos);
 // animated: a play/scrub timeline (kit.js, D.rate) or CSS / SMIL animation in the picture
 const D=DEMOS[id],tl=C.ranges.find(c=>c.k=="t"),css=d.getAnimations({subtree:true}).length>0||!!d.querySelector("animate,animateTransform,animateMotion");
 const base=["",...[combo(),combo()]];
 if(tl&&(D.rate||d.querySelector("[class*=play]")))for(const b of base)for(let i=0;i<6;i++)S.push([...b.split(",").filter(x=>x&&!x.startsWith("t=")),"t="+at(tl,(i+.5)/6)].join(","));
 if(css)for(const b of base)for(let i=1;i<6;i++)S.push((b?b+",":"")+"anim="+(i/6).toFixed(3));
 return [...new Set(S)]}

window.demoIds=function(ids,opt={}){
 try{LS.forEach(l=>lessonDemo(l))}catch(e){}
 if(opt.lessons)ids=opt.lessons.map(id=>lessonDemo(LS.find(l=>l.id==id))).filter(Boolean);
 ids=ids&&ids.length?ids:Object.keys(DEMOS);
 if(opt.shard)ids=ids.filter((x,i)=>i%opt.shard[1]==opt.shard[0]);
 return ids};
window.demoHost=function(w=W375){const h=document.createElement("div");h.style.cssText=`position:fixed;left:0;top:0;width:${w}px;pointer-events:none;z-index:-1;opacity:.99`;document.body.appendChild(h);return h};
window.demoCheck=async function(ids,opt={}){
 ids=demoIds(ids,opt);
 const rep=[];
 for(const id of ids){
  const host=demoHost();const seen=new Map(),per=new Map();let cur="default";
  const add=(k,m)=>{const key=k+": "+m;let s=seen.get(key);if(!s)seen.set(key,s={state:cur,n:0});s.n++;
   let p=per.get(cur);if(!p)per.set(cur,p=new Set());p.add(key)};
  try{
   mountDemo(host,id);const d=host.querySelector(".demo");if(!d)throw new Error("no .demo");
   const C=controls(host);demoState(host,"default",C);
   const S=opt.states&&opt.states[id]||states(id,C,d);
   for(const st of S){cur=st;demoState(host,st,C);const T=[];   // a demo can draw several pictures
    for(const svg of host.querySelectorAll(".dsvg svg"))if(!svg.parentNode.closest("svg"))T.push(...scanSvg(svg,add));
    if(st=="default"||st.includes(",")){scanHtml(d,T,add);overflow(host,add,375)}}
   cur="default";host.style.width=W360+"px";demoState(host,"default",C);overflow(host,add,360);
  }catch(e){add("error",e.message)}
  host.remove();
  if(seen.size){const score=st=>[...per.get(st)].reduce((a,k)=>a+(/^(text-text|clipped|overflow|html-text|error)/.test(k)?3:/^text-crowd/.test(k)?1:2),0);
   const worst=[...per.keys()].filter(s=>s!="default").sort((a,b)=>score(b)-score(a)).slice(0,2);
   rep.push({id,title:(DEMOS[id]||{}).t,issues:[...seen].map(([k,v])=>`${v.state} ${k}`),worst})}
  await new Promise(r=>setTimeout(r,0))}
 return rep};
})();
