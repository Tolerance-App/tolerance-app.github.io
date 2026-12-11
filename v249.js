/* ===== v249 (2026-12-07): lift demo drags smoothly; overnight demo upgrades, batch 2 =====
   1. Lift and speed (`lift`): tools/feel.py measured ~30 ms of JS per slider input at --cpu 4 (100 of 317 frames over
      20 ms). Profile of one redraw (headless Chrome, 1x): 7.5 ms, of which the picture's 42 animated dots (a new <style>
      of keyframes and 42 new CSS animations on every redraw) cost ~3.3 ms and TIDY53 (v53 label tidy-up, forced layout)
      ~2.7 ms. The look is unchanged; the work is spread out:
      - a real (trusted) slider input is batched to one redraw per animation frame;
      - while a finger is dragging, the redraw patches the existing svg in place (attributes and text only). The animated
        dots and their <style> are left running, and the nudges the last tidy-up found are re-applied by label text, so
        labels do not jump. A full redraw (the whole earlier chain: new dots, tidy-up) runs at most every 450 ms during a
        drag and 110 ms after the last input, so the final picture is exactly what it was.
      Synthetic inputs (tools/check.py) and every other caller still redraw immediately and in full. Only ids in FAST249. */
try{FB.ver="b249"}catch(e){}

const FAST249=new Set(["lift"]),ST249={};
try{const _du249=demoU;
 /* patch the live svg to match the new one; animated dots (.m119) and <style> are left alone so their animations keep running */
 const morph249=(a,b)=>{if(a.nodeType!==1){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
  const tg=a.nodeName.toLowerCase();if(tg==="style"||(tg==="circle"&&a.classList.contains("m119")))return;
  for(const at of [...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);
  for(const at of b.attributes)if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value);
  kids249(a,b)};
 const kids249=(a,b)=>{const ac=[...a.childNodes],bc=[...b.childNodes];
  if(ac.length!==bc.length){a.replaceChildren(...bc);return}
  for(let i=0;i<ac.length;i++){if(ac[i].nodeType!==bc[i].nodeType||ac[i].nodeName!==bc[i].nodeName){a.replaceChild(bc[i],ac[i]);continue}morph249(ac[i],bc[i])}};
 const snap249=p=>{const s=ST249[p]||(ST249[p]={}),sv=document.getElementById(p+"svg"),m={};
  if(sv)sv.querySelectorAll("text").forEach(t=>{if(t.dataset.t53x!==undefined||t.dataset.h53||t.classList.contains("h52"))m[t.textContent]={tr:t.getAttribute("transform"),x:t.dataset.t53x,y:t.dataset.t53y,h:t.dataset.h53,hc:t.classList.contains("h52")}});s.snap=m};
 const full249=p=>{const s=ST249[p]||(ST249[p]={});clearTimeout(s.t);s.t=0;s.last=performance.now();_du249.call(window,p);snap249(p)};
 const fast249=p=>{const box=document.querySelector(`.demo[data-p="${p}"]`);if(!box)return;const D=DEMOS[box.dataset.id],v=demoVals(p);if(!DBASE[p])DBASE[p]={...v};
  const r=D.run(v,DBASE[p]),sv=document.getElementById(p+"svg");
  Object.entries(r.lab||{}).forEach(([k,t])=>{const e=document.getElementById(p+k+"v");if(e)e.textContent=t});
  Object.entries(r.out||{}).forEach(([k,t])=>{const e=document.getElementById(p+"o_"+k);if(e)e.textContent=t});
  if(!sv)return;const nw=document.createElement(sv.nodeName);nw.innerHTML=r.svg;
  try{nw.querySelectorAll("svg").forEach(KEY115)}catch(e){}
  const m=(ST249[p]||{}).snap;
  if(m)nw.querySelectorAll("text").forEach(t=>{const o=m[t.textContent];if(!o)return;if(o.x!==undefined){t.dataset.t53x=o.x;t.dataset.t53y=o.y}if(o.tr)t.setAttribute("transform",o.tr);if(o.h)t.dataset.h53=o.h;if(o.hc)t.classList.add("h52")});
  kids249(sv,nw)};
 demoU=function(p){const ev=window.event,box=document.querySelector(`.demo[data-p="${p}"]`),s=ST249[p]||(ST249[p]={});
  if(!box||!FAST249.has(box.dataset.id)||!ev||ev.type!=="input"||!ev.isTrusted){if(s.raf){cancelAnimationFrame(s.raf);s.raf=0}return _du249.apply(this,arguments)}
  if(s.raf)return;
  s.raf=requestAnimationFrame(()=>{s.raf=0;const due=performance.now()-(s.last||0)>450;
   if(due||!s.snap){full249(p);return}
   fast249(p);clearTimeout(s.t);s.t=setTimeout(()=>full249(p),110)})}
}catch(e){}

/* ---------- demo upgrades, batch 2 (b249): same sliders, ranges, maths and readouts; only pictures change ---------- */
try{NEWS.unshift({d:"2026-12-07",t:["The skaters, standing-wave, projectile and moment-of-inertia demos have better pictures: skaters on shaded ice, a monochord and a pipe full of air, a cannon under a sky, and shaded spinning shapes. The Lift and speed slider is smoother."]})}catch(e){}
try{TF48.unshift({b:"b249",k:"demos249",t:"Skaters, standing waves, projectile and spinning shapes redrawn",c:"Same sliders and numbers. Drag Lift and speed (Aerodynamics) to feel it: it should follow your finger.",go:["lab","p1-nl-4"]})}catch(e){}
const radG249=(stops,fx,fy,r)=>{const id="rg249_"+(++N119);return {id,def:`<radialGradient id="${id}" cx=".5" cy=".5" r="${r||.6}" fx="${fx}" fy="${fy}">${stops.map(s=>`<stop offset="${s[0]}" style="stop-color:${s[1]}"/>`).join("")}</radialGradient>`}};
const txs249=svg=>[...svg.matchAll(/<text[\s\S]*?<\/text>/g)].map(m=>m[0]);
const ink249="color-mix(in srgb,var(--tx) 30%,transparent)";

/* ---------- 1. ph-pair: two skaters on shaded ice ---------- */
POSTDX["ph-pair"]=function(svg,v){const fg=[...svg.matchAll(/<g stroke="none"><circle cx="([\d.-]+)" cy="([\d.-]+)" r="7" style="fill:([^"]+)"\/><rect [^>]*\/><\/g>/g)];
 if(fg.length<2)return null;
 const FY=120,on=+v.t<.5,xa=+fg[0][1],xb=+fg[1][1],ms=[+v.m1,+v.m2],xs=[xa,xb],cs=[fg[0][3],fg[1][3]],dirs=[1,-1];
 let out=svg.replace(/<rect x="0" y="120" width="300" height="8"[^>]*\/>/,"").replace(/<g stroke="none"><circle cx="[\d.-]+" cy="[\d.-]+" r="7" style="fill:[^"]+"\/><rect [^>]*\/><\/g>/g,"")
  .replace(/<path d="M[\d.-]+ [\d.-]+L[\d.-]+ [\d.-]+" style="stroke:var\(--(?:blue|orange)\);stroke-width:5[^>]*\/>/g,"").replace(/<circle cx="[\d.-]+" cy="[\d.-]+" r="4" style="fill:var\(--tx\);stroke:none"\/>/,"");
 const gi=G119([[0,"color-mix(in srgb,#cfeeff 40%,var(--s2))"],[1,"color-mix(in srgb,#9BD7F5 20%,var(--s2))"]],0,0,0,1),gf=G119([[0,"color-mix(in srgb,#9BD7F5 30%,var(--s2))"],[1,"color-mix(in srgb,#9BD7F5 8%,var(--s1))"]],0,0,0,1);
 let d=`<defs>${gi.def}${gf.def}`,g="";
 const gs=cs.map(c=>{const q=G119([[0,hiDX(c,32)],[.5,c],[1,loDX(c,36)]],0,1,0,0);d+=q.def;return q}),gl=cs.map(c=>{const q=G119([[0,hiDX(c,5)],[1,loDX(c,50)]],0,1,0,0);d+=q.def;return q});
 d+="</defs>";
 /* ice slab: lit top face, darker front face, scratches and glints */
 g+=rDX(0,FY,300,6,`url(#${gi.id})`,0)+rDX(0,FY+6,300,6,`url(#${gf.id})`,0)+pDX(`M0 ${FY+.5}H300`,"none","#fff",1,' opacity=".5"');
 for(let i=0;i<14;i++){const sx=(i*53+17)%290;g+=pDX(`M${sx} ${FY+2+(i%3)*1.6}h${6+(i%4)*3}`,"none","#fff",.7,' opacity=".28"')}
 /* trails from where each skater started */
 [[xa,150-24,"var(--blue)"],[xb,150+24,"var(--orange)"]].forEach(([x,x0,c])=>{if(Math.abs(x-x0)>2)g+=pDX(`M${x0} ${FY+3}H${x.toFixed(1)}`,"none",c,2,' stroke-linecap="round" opacity=".45"')+pDX(`M${x0} ${FY+3}H${x.toFixed(1)}`,"none","#fff",.6,' opacity=".5" stroke-dasharray="1 5"')});
 const hx=(xa+xb)/2,hy=FY-28;
 const fig=i=>{const x=xs[i],m=ms[i],c=cs[i],h=30+m*.32,w=10+m*.12,dr=dirs[i];let s="";
  s+=shadowDX(x,FY+2,w*.95,2.2,.3);
  /* legs, boots, blades */
  [-1,1].forEach(k=>{const lx=x+k*w*.2;s+=rDX(lx-w*.15,FY-h*.42,w*.3,h*.42-4,`url(#${gl[i].id})`,2)+rDX(lx-w*.22,FY-6,w*.44,4,"#262c38",1.5)+pDX(`M${(lx-w*.3).toFixed(1)} ${FY-1}H${(lx+w*.34).toFixed(1)}`,"none","#d8e2f0",1.4,' stroke-linecap="round"')});
  /* torso (jacket), with a light edge */
  s+=rDX(x-w/2,FY-h,w,h*.62,`url(#${gs[i].id})`,w/2.6)+pDX(`M${(x-w/2+1.8).toFixed(1)} ${(FY-h+5).toFixed(1)}V${(FY-h*.48).toFixed(1)}`,"none","#fff",1,' opacity=".25" stroke-linecap="round"')+rDX(x-w/2,FY-h*.46,w,2.4,loDX(c,45),1);
  /* arms */
  const sh=[x+dr*w*.3,FY-h+9];
  if(on)s+=pDX(`M${sh[0].toFixed(1)} ${sh[1].toFixed(1)}L${hx.toFixed(1)} ${hy}`,"none",loDX(c,48),6.6,' stroke-linecap="round"')+pDX(`M${sh[0].toFixed(1)} ${sh[1].toFixed(1)}L${hx.toFixed(1)} ${hy}`,"none",c,4.6,' stroke-linecap="round"');
  else s+=pDX(`M${(x-dr*w*.42).toFixed(1)} ${sh[1].toFixed(1)}L${(x-dr*(w*.5+3)).toFixed(1)} ${(FY-h*.5).toFixed(1)}`,"none",loDX(c,40),4.4,' stroke-linecap="round"');
  /* head with a beanie */
  const hyc=FY-h-7;s+=cDX(x,hyc,7,"#e9c7a8","var(--fa)",.8)+pDX(`M${x-7} ${hyc-.6}A7 7 0 0 1 ${x+7} ${hyc-.6}Z`,hiDX(c,6),loDX(c,45),.8)+cDX(x,hyc-7.4,2,hiDX(c,35))+cDX(x+dr*2.6,hyc+1.2,.9,"#222");
  return s};
 g+=fig(0)+fig(1);
 if(on)g+=cDX(hx,hy,4.2,hiDX("var(--mu)",75),"var(--fa)",1);
 return out.replace(/^<svg[^>]*>/,m=>m+d+`<g stroke="none">${g}</g>`)};

/* ---------- 2. ph-standing: monochord and a pipe full of air ---------- */
POSTDX["ph-standing"]=function(svg,v){const tx=txs249(svg);if(tx.length<2)return null;
 const sy=+v.sy||0,n=+v.n,h=sy==2?2*n-1:n,x0=20,W=260,my=72,Am=26,c=Math.cos(2*Math.PI*.5*v.t);
 const shape=sy==0?u=>Math.sin(n*Math.PI*u):sy==1?u=>Math.cos(n*Math.PI*u):u=>Math.sin(h*Math.PI*u/2);
 const gm=G119([[0,hiDX("var(--mu)",40)],[1,loDX("var(--mu)",25)]],0,1,0,0),gw=G119([[0,"#a8743a"],[.5,"#7a4e24"],[1,"#4b2f15"]],0,0,0,1),gp=G119([[0,"color-mix(in srgb,var(--tx) 30%,var(--s2))"],[.45,"color-mix(in srgb,var(--tx) 9%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 24%,var(--s2))"]],0,0,0,1);
 let g=`<defs>${gm.def}${gw.def}${gp.def}</defs>`;
 const curve=a=>{let d="";for(let i=0;i<=120;i++){const u=i/120;d+=(i?"L":"M")+(x0+u*W).toFixed(1)+" "+(my-a*shape(u)).toFixed(1)}return d};
 if(sy==0){
  g+=rDX(x0-14,my+36,W+28,6,`url(#${gw.id})`,2,"#3b2410",.8)+pDX(`M${x0-12} ${my+37.2}H${x0+W+12}`,"none","#fff",.8,' opacity=".25"');
  [x0-5,x0+W-1].forEach(x=>{g+=rDX(x,my-38,6,76,`url(#${gm.id})`,2,"var(--fa)",.9)+cDX(x+3,my-34,1.6,"var(--fa)","none",0)});
  g+=pDX(`M${x0+1} ${my}H${x0+W}`,"none",ink249,.6,' stroke-dasharray="2 4"')}
 else{
  g+=rDX(x0,my-38,W,76,`url(#${gp.id})`,5,"var(--mu)",1.2)+rDX(x0+2,my-35,W-4,70,"color-mix(in srgb,var(--blue) 5%,var(--s1))",3)+pDX(`M${x0+5} ${my-36.5}H${x0+W-5}`,"none","#fff",1,' opacity=".3" stroke-linecap="round"');
  if(sy==2)g+=rDX(x0-5,my-40,7,80,`url(#${gm.id})`,2,"var(--fa)",1)}
 /* envelope, then the air particles (pipes) and the glowing string */
 const env=s=>pDX(curve(s*Am),"none","var(--mu)",1,' stroke-dasharray="3 3"');g+=env(1)+env(-1);
 if(sy>0){for(let r=0;r<4;r++){const y=my-27+r*18;for(let i=0;i<=44;i++){const u=i/44;g+=`<circle cx="${(x0+4+u*(W-8)+7*c*shape(u)).toFixed(1)}" cy="${y}" r="1.45" fill="var(--blue)" opacity=".75"/>`}}}
 g+=pDX(curve(Am*c),"none","var(--blue)",7,' opacity=".13" stroke-linecap="round" stroke-linejoin="round"')+pDX(curve(Am*c),"none","var(--blue)",3.4,' opacity=".35" stroke-linecap="round" stroke-linejoin="round"')+pDX(curve(Am*c),"none",hiDX("var(--blue)",35),1.8,' stroke-linecap="round" stroke-linejoin="round"');
 /* nodes (orange, fixed) and antinodes (green rings on the moving curve) */
 const mk=(u,isN)=>{const x=x0+u*W;g+=isN?cDX(x,my,3.4,"var(--orange)","var(--s1)",1.2):cDX(x,my-Am*c*shape(u),3.4,"none","var(--ok)",1.8)};
 if(sy==0){for(let j=0;j<=n;j++)mk(j/n,1);for(let j=0;j<n;j++)mk((j+.5)/n,0)}
 else if(sy==1){for(let j=0;j<=n;j++)mk(j/n,0);for(let j=0;j<n;j++)mk((j+.5)/n,1)}
 else{for(let j=0;2*j<=h;j++)mk(2*j/h,1);for(let j=0;2*j+1<=h;j++)mk((2*j+1)/h,0)}
 return `<svg viewBox="0 0 300 146"><g stroke="none">${g}</g>${tx.join("")}</svg>`};

/* ---------- 3. ph-proj and ph-proj-h: sky, grass, a cannon, a shaded ball with its shadow ---------- */
POSTDX["ph-proj"]=POSTDX["ph-proj-h"]=function(svg,v){const vb=svg.match(/^<svg viewBox="0 (-?[\d.]+) 300 ([\d.]+)"/),bm=svg.match(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="6" style="fill:var\(--blue\);stroke:var\(--s1\);stroke-width:1\.5"\/>/);
 if(!vb||!bm)return null;
 const vy0=+vb[1],L=38,B=204,bx=+bm[1],by=+bm[2],hgt=Math.max(0,B-by),th=+v.th;
 const gs=G119([[0,"color-mix(in srgb,var(--blue) 14%,var(--s1))"],[1,"color-mix(in srgb,var(--blue) 3%,var(--s1))"]],0,0,0,1),gg=G119([[0,"color-mix(in srgb,var(--ok) 55%,var(--s2))"],[1,"color-mix(in srgb,var(--ok) 25%,var(--s2))"]],0,0,0,1),gb=radG249([[0,hiDX("var(--blue)",62)],[.45,"var(--blue)"],[1,loDX("var(--blue)",48)]],.34,.3,.7),gc=G119([[0,hiDX("var(--mu)",45)],[1,loDX("var(--mu)",35)]],0,0,0,1);
 let g=`<defs>${gs.def}${gg.def}${gb.def}${gc.def}</defs>`;
 g+=`<g stroke="none">${rDX(L,vy0+14,262,B-vy0-14,`url(#${gs.id})`,0)}`;
 g+=rDX(L-8,B-1.5,266,4.5,`url(#${gg.id})`,1)+`</g>`;
 for(let x=L;x<296;x+=5)g+=pDX(`M${x} ${B-1.5}l${(x%15?.8:-.8)} -2.6`,"none","color-mix(in srgb,var(--ok) 60%,var(--s2))",.9);
 /* cannon: barrel at the launch angle, spoked wheel (level-ground demo only; the drop demo starts from a ledge) */
 if(!isNaN(th)&&!+v.h0){const a=th*Math.PI/180,ux=Math.cos(a),uy=-Math.sin(a),bx0=L-2,by0=B-8;
  g+=`<g stroke="none">`+shadowDX(L+2,B+1.5,13,1.6,.3)+`</g>`+pDX(`M${bx0} ${by0}l${(ux*27).toFixed(1)} ${(uy*27).toFixed(1)}`,"none","#1a1f29",10,' stroke-linecap="round"')+pDX(`M${bx0} ${by0}l${(ux*27).toFixed(1)} ${(uy*27).toFixed(1)}`,"none",`url(#${gc.id})`,7.6,' stroke-linecap="round"')+pDX(`M${(bx0-uy*1.6).toFixed(1)} ${(by0+ux*1.6).toFixed(1)}l${(ux*24).toFixed(1)} ${(uy*24).toFixed(1)}`,"none","#fff",1.1,' opacity=".35" stroke-linecap="round"')+
   cDX(bx0-2,B-7,8,"#141922","var(--fa)",1)+cDX(bx0-2,B-7,2.8,"color-mix(in srgb,var(--tx) 40%,var(--s2))","none",0)+pDX(`M${bx0-2} ${B-14.5}v15M${bx0-9.5} ${B-7}h15`,"none","color-mix(in srgb,var(--tx) 30%,transparent)",.8)}
 const sh=`<g stroke="none">`+shadowDX(bx,B+1,5+Math.min(4,hgt/40),1.4+Math.min(.8,hgt/120),Math.max(.12,.4-hgt/260))+`</g>`;
 const ball=cDX(bx,by,6,`url(#${gb.id})`,loDX("var(--blue)",55),1)+cDX(bx-2,by-2.2,1.6,"#fff","none",0).replace("/>",' opacity=".7" stroke="none"/>');
 let out=svg.replace(bm[0],sh+ball);
 return out.replace(/^<svg[^>]*>/,m=>m+g)};

/* ---------- 4. ph-inertia: a spinning platform with shaded shapes ---------- */
POSTDX["ph-inertia"]=function(svg,v){const tx=txs249(svg);if(tx.length<2)return null;
 const k=+v.sh||0,cx=150,cy=112,rp=v.r*170,a=v.w*v.t*.25,c=Math.cos(a),sn=Math.sin(a),ms=6+v.M*1.2,thk=4+v.M*.5,BL="var(--blue)";
 const gp=radG249([[0,"color-mix(in srgb,var(--tx) 13%,var(--s2))"],[.85,"color-mix(in srgb,var(--tx) 5%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 15%,var(--s2))"]],.5,.5,.6),
  gb=radG249([[0,hiDX(BL,60)],[.45,BL],[1,loDX(BL,48)]],.34,.3,.72),gh=radG249([[0,hiDX("var(--mu)",50)],[1,loDX("var(--mu)",30)]],.4,.35,.7),gd=radG249([[0,hiDX(BL,34)],[.7,BL],[1,loDX(BL,40)]],.38,.32,.85);
 let g=`<defs>${gp.def}${gb.def}${gh.def}${gd.def}</defs>`;
 /* platform with a degree scale and metre rings */
 g+=cDX(cx,cy,92,`url(#${gp.id})`,"var(--fa)",1.2);
 for(let i=0;i<36;i++){const q=i*Math.PI/18,l=i%3?3:6;g+=pDX(`M${(cx+86*Math.cos(q)).toFixed(1)} ${(cy-86*Math.sin(q)).toFixed(1)}l${(-l*Math.cos(q)).toFixed(1)} ${(l*Math.sin(q)).toFixed(1)}`,"none",ink249,.8)}
 for(let r=17;r<=85;r+=17)g+=cDX(cx,cy,r,"none","color-mix(in srgb,var(--tx) 11%,transparent)",.7).replace("/>",' stroke-dasharray="2 4"/>');
 const spun=Math.min(.9,v.w*.045);
 const trail=(a0,r0,wd)=>{if(!(v.w>0&&v.t>0))return"";let d="";for(let j=0;j<=10;j++){const q=a+a0-spun*j/10;d+=(j?"L":"M")+(cx+r0*Math.cos(q)).toFixed(1)+" "+(cy-r0*Math.sin(q)).toFixed(1)}return pDX(d,"none",BL,wd,' opacity=".2" stroke-linecap="round"')};
 if(k==0){const p1=[cx-rp*c,cy+rp*sn],p2=[cx+rp*c,cy-rp*sn];
  g+=trail(0,rp,ms*1.5)+trail(Math.PI,rp,ms*1.5);
  g+=pDX(`M${p1[0].toFixed(1)} ${(p1[1]+2).toFixed(1)}L${p2[0].toFixed(1)} ${(p2[1]+2).toFixed(1)}`,"none","#000",5,' opacity=".25" stroke-linecap="round"')+pDX(`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`,"none","color-mix(in srgb,var(--tx) 22%,var(--s2))",5,' stroke-linecap="round"')+pDX(`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`,"none","#fff",1.1,' opacity=".35" stroke-linecap="round"');
  [p1,p2].forEach(p=>{g+=cDX(p[0]+1.4,p[1]+2.4,ms,"#000","none",0).replace("/>",' opacity=".25"/>')+cDX(p[0],p[1],ms,`url(#${gb.id})`,loDX(BL,55),1)})}
 else if(k==1){g+=trail(0,rp,thk*1.4);
  g+=cDX(cx+1.5,cy+2.4,rp,"none","#000",thk).replace("/>",' opacity=".22"/>')+cDX(cx,cy,rp,"none",loDX(BL,30),thk)+cDX(cx,cy,rp-thk*.18,"none",hiDX(BL,30),thk*.42).replace("/>",' opacity=".85"/>')+cDX(cx,cy,rp+thk/2,"none",loDX(BL,55),.8)+cDX(cx,cy,rp-thk/2,"none",loDX(BL,55),.8)+cDX(cx+rp*c,cy-rp*sn,3.8,"var(--orange)","var(--s1)",1.2)}
 else if(k==2){g+=cDX(cx+1.5,cy+2.4,rp,"#000","none",0).replace("/>",' opacity=".22"/>')+cDX(cx,cy,rp,`url(#${gd.id})`,loDX(BL,50),1.2);
  [.35,.6,.82].forEach(f=>{g+=cDX(cx,cy,rp*f,"none","#fff",.8).replace("/>",' opacity=".13"/>')});
  g+=pDX(`M${cx} ${cy}L${(cx+rp*c).toFixed(1)} ${(cy-rp*sn).toFixed(1)}`,"none","#fff",1.8,' stroke-linecap="round" opacity=".9"')+cDX(cx+rp*c*.94,cy-rp*sn*.94,3,"var(--orange)","var(--s1)",1)}
 else{g+=cDX(cx+1.5,cy+2.4,rp,"#000","none",0).replace("/>",' opacity=".22"/>')+cDX(cx,cy,rp,`url(#${gb.id})`,loDX(BL,50),1.2)+
  `<ellipse cx="${cx}" cy="${cy}" rx="${rp.toFixed(1)}" ry="${(rp*.24).toFixed(1)}" fill="none" stroke="#fff" stroke-width=".9" opacity=".28"/>`+
  `<ellipse cx="${cx}" cy="${cy}" rx="${Math.abs(rp*c).toFixed(1)}" ry="${rp.toFixed(1)}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".5"/>`+
  `<ellipse cx="${cx}" cy="${cy}" rx="${Math.abs(rp*sn).toFixed(1)}" ry="${rp.toFixed(1)}" fill="none" stroke="#fff" stroke-width=".9" opacity=".22"/>`+cDX(cx-rp*.3,cy-rp*.34,Math.max(1.5,rp*.08),"#fff","none",0).replace("/>",' opacity=".5"/>')}
 g+=pDX(`M${cx} ${cy}H${(cx+rp).toFixed(1)}`,"none","var(--orange)",1.3,' stroke-dasharray="3 3"')+cDX(cx,cy,4.6,`url(#${gh.id})`,"var(--fa)",1)+cDX(cx,cy,1.4,"#0b0e13","none",0);
 if(v.w>0)g+=tDX(4,208,"ω = "+v.w+" rad/s ↺","start","var(--blue)",10,1);
 return `<svg viewBox="0 0 300 214"><g stroke="none">${g}</g>${tx.join("")}</svg>`};

/* ---------- 5. piston: a cylinder of gas (more spread out as V grows, tinted by the heat), shaded piston, p-V area ---------- */
POSTDX["piston"]=function(svg,v){const tx=txs249(svg);if(tx.length<4)return null;
 const p=+v.p,V1=+v.V1,V2=+v.V2,Q=+v.Q,W=p*(V2-V1),X=V=>20+V*1500,x1=X(V1),x2=X(V2),hot=Q>=0,tint=Math.min(1,Math.abs(Q)/40),px0=236,py0=110,sx=700,sy=.12;
 const gw=G119([[0,"color-mix(in srgb,var(--tx) 34%,var(--s2))"],[1,"color-mix(in srgb,var(--tx) 8%,var(--s2))"]],0,0,0,1),gm=G119([[0,hiDX("var(--mu)",55)],[.5,"color-mix(in srgb,var(--tx) 40%,var(--s2))"],[1,loDX("var(--mu)",25)]],0,1,0,0),
  gg=G119([[0,`color-mix(in srgb,${hot?"var(--orange)":"var(--blue)"} ${Math.round(18+tint*34)}%,var(--s1))`],[1,`color-mix(in srgb,${hot?"var(--orange)":"var(--blue)"} ${Math.round(8+tint*20)}%,var(--s1))`]],0,0,0,1),
  gq=radG249([[0,hot?"var(--orange)":"var(--blue)"],[1,"transparent"]],.5,.5,.5),gwv=G119([[0,hiDX("var(--blue)",30)],[1,loDX("var(--blue)",20)]],0,0,0,1);
 let g=`<defs>${gw.def}${gm.def}${gg.def}${gq.def}${gwv.def}</defs>`;
 g+=`<ellipse cx="70" cy="97" rx="${(36+tint*10).toFixed(0)}" ry="8" fill="url(#${gq.id})" opacity="${(.1+tint*.5).toFixed(2)}"/>`;
 /* gas, particles, dashed start position */
 g+=rDX(20,34,Math.max(0,x2-20),52,`url(#${gg.id})`,0);
 for(let i=0;i<30;i++){const u=(Math.sin(i*12.9898+1.3)*43758.5453)%1,w=(Math.sin(i*78.233+.7)*12345.6789)%1,uu=Math.abs(u),ww=Math.abs(w);g+=cDX(24+uu*Math.max(4,x2-30),38+ww*44,1.7,hot?"#ffd9a6":"#cfe6ff","none",0).replace("/>",` opacity=".${hot?8:7}"/>`)}
 g+=pDX(`M${x1} 34V86`,"none","var(--fa)",1.3,' stroke-dasharray="3 3"');
 /* barrel walls and cap */
 g+=rDX(16,28,170,6,`url(#${gw.id})`,2,"var(--mu)",1)+rDX(16,86,170,6,`url(#${gw.id})`,2,"var(--mu)",1)+rDX(12,28,9,64,`url(#${gm.id})`,2,"var(--mu)",1);
 /* piston with rings and a handle */
 g+=rDX(x2,34,10,52,`url(#${gm.id})`,2,"var(--fa)",1)+[40,48,56,64,72,80].map(y=>pDX(`M${x2+.8} ${y}h8.4`,"none","#000",.7,' opacity=".25"')).join("");
 /* p-V diagram: shaded work area, with a grid */
 const ax=px0+Math.min(V1,V2)*sx,bx=px0+Math.max(V1,V2)*sx,py=py0-p*sy,gwa=G119([[0,hiDX(W>=0?"var(--blue)":"var(--bad)",15)],[1,loDX(W>=0?"var(--blue)":"var(--bad)",20)]],0,0,0,1);
 g+=`<defs>${gwa.def}</defs>`+[1,2,3].map(k=>pDX(`M${px0} ${py0-k*20}H310`,"none","var(--line)",.7)).join("")+rDX(ax,py,bx-ax,py0-py,`url(#${gwa.id})`,2,W>=0?"var(--blue)":"var(--bad)",1.2).replace(/\/>$/,' fill-opacity=".55"/>')+pDX(`M${px0} ${py0}H310M${px0} ${py0}V40`,"none","var(--mu)",1)+cDX(ax,py,2.6,"var(--tx)","none",0)+cDX(bx,py,2.6,"var(--tx)","none",0)+pDX(`M${ax} ${py}V${py0}M${bx} ${py}V${py0}`,"none","var(--fa)",.8,' stroke-dasharray="2 2"');
 /* arrows: pressure on the piston, heat in/out */
 g+=H85.a(x2+44,60,x2+13,60,"var(--blue)",1.8)+H85.a(70,118,70,94,"var(--orange)",1.8);
 return `<svg viewBox="0 0 320 154"><g stroke="none">${g}</g>${tx.join("")}</svg>`};

/*END249*/
