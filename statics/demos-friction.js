/* ===== Statics demos: friction (unit "fr", 2026-12-06) =====
   st-tip      A crate pushed at height h: it slides when P = μs·W, tips when P·h = W·b/2. The smaller wins.
   st-ladder   Light ladder, smooth wall, rough floor: slips when the climber is higher than s = μs·L·tanθ.
   st-wedge    A wedge raising a guided load, friction on the floor and on the wedge's top face:
               P = W·(tan(α + φ) + μ), tan φ = μ. Stays put when released if α ≤ 2φ.
   st-capstan  Rope round a post: T_load = T_hold·e^(μβ).
   v.q = 1 draws the givens only. g = 9.81 m/s². */
(function(){
const {T,Ln,Ar,f1}=PH;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
const deg=Math.PI/180;
/* a real subscript in a picture label of size fs (docs/LINE_STYLE.md "Lab notation standard"; as sb() in statics/demos-supports.js) */
const sb=(b,s,fs,rest)=>b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${s}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"");
const dot=(x,y,r,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${c};stroke:var(--s1);stroke-width:1.5"/>`;
const note=s=>T(4,12,s,{a:"start",fs:10,c:"var(--mu)",w:700});
const dim=(x0,x1,y,l)=>Ln(x0,y,x1,y,"var(--mu)",1)+Ln(x0,y-5,x0,y+5,"var(--mu)",1)+Ln(x1,y-5,x1,y+5,"var(--mu)",1)+T((x0+x1)/2,y-5,l,{fs:10,w:700});
const ground=(x0,x1,y)=>{let s=Ln(x0,y,x1,y,"var(--mu)",2.5);for(let x=x0+8;x<x1;x+=14)s+=Ln(x,y+9,x+8,y+1,"var(--mu)",1);return s};

/* ---------- st-tip ---------- */
function tip(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("h","Push height h",.2,1.2,.05,cfg.h)+slider("mu","Friction coefficient μ<sub>s</sub>",.1,.8,.05,cfg.mu)+slider("b","Crate width b",.3,1,.05,cfg.b),
 ro:()=>rof([["Push to slide μ<sub>s</sub>·W","s"],["Push to tip W·b/2h","t"],["What happens first","w"]]),
 run(v){const W=v.W||490.5,Ps=v.mu*W,Pt=W*v.b/(2*v.h),tips=Pt<Ps-.05,S=100,x=130,y=176,w=v.b*S,H=130;
  const hy=y-v.h*S*1.05;
  let s=note(v.q?"crate on a level floor":"50 kg crate (W = 490 N), push slowly harder")+ground(30,270,y);
  s+=`<rect x="${x}" y="${y-H}" width="${f1(w)}" height="${H}" rx="3" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`;
  s+=Ar(x-48,hy,x-1,hy,"var(--orange)",3)+T(x-26,hy-7,"P",{fs:12,w:700,c:"var(--orange)"});
  if(!v.noh)s+=Ln(24,hy,24,y,"var(--mu)",1)+Ln(19,hy,29,hy,"var(--mu)",1)+T(30,(hy+y)/2+4,"h "+fx(v.h,2),{a:"start",fs:10,w:700});
  s+=dim(x,x+w,y+26,"b "+fx(v.b,2)+" m");
  if(!v.q){s+=Ar(x+w/2,y-H/2-14,x+w/2,y-H/2+26,"var(--bad)",2.4)+T(x+w/2+7,y-H/2,"W",{a:"start",fs:11,w:700,c:"var(--bad)"});
   if(tips)s+=dot(x+w,y,5,"var(--blue)");
   s+=T(296,32,tips?"tips first":"slides first",{a:"end",fs:13,w:700,c:"var(--blue)"})}
  return {svg:`<svg viewBox="0 0 300 208">${s}</svg>`,lab:{h:fx(v.h,2)+" m",mu:fx(v.mu,2),b:fx(v.b,2)+" m"},
   out:{s:fx(Ps,0)+" N",t:fx(Pt,0)+" N",w:Math.abs(Ps-Pt)<.5?"both at once":tips?"it tips":"it slides"}}}}}

/* ---------- st-ladder ---------- */
function ladder(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("s","Climber's distance up the ladder",0,5,.25,cfg.s)+slider("mu","Floor friction μ<sub>s</sub>",.1,.6,.05,cfg.mu)+slider("th","Ladder angle from the floor",45,80,5,cfg.th),
 ro:()=>rof([["Friction needed at the floor","f"],["Friction available μ<sub>s</sub>·N","a"],["Farthest climb s","m"]]),
 run(v){const L=5,W=686.7,th=v.th*deg,S=34,x0=80,y0=196,tx=x0+L*S*Math.cos(th),ty=y0-L*S*Math.sin(th),need=W*v.s*Math.cos(th)/(L*Math.sin(th)),avail=v.mu*W,sm=Math.min(L,v.mu*L*Math.tan(th)),holds=need<=avail+.01;
  const px=x0+v.s*S*Math.cos(th),py=y0-v.s*S*Math.sin(th);
  let s=note(v.q?"light ladder · smooth wall":"light 5 m ladder, smooth wall, 70 kg climber")+ground(30,tx+10,y0);
  s+=Ln(tx,24,tx,y0,"var(--mu)",3)+Ln(x0,y0,tx,ty,"var(--mu)",7)+Ln(x0,y0,tx,ty,"var(--s2)",4);
  s+=dot(px,py,6,"var(--orange)")+T(px-12,py-6,"climber",{a:"end",fs:10,w:700,c:"var(--orange)"});
  s+=T(x0+24,y0-8,v.th+"°",{a:"start",fs:10,w:700});
  if(!v.q){s+=Ar(tx-2,ty,tx-36,ty,"var(--blue)",2.6)+T(tx-40,ty+4,"wall "+fx(need,0),{a:"end",fs:10.5,w:700,c:"var(--blue)"});
   s+=Ar(x0-34,y0-3,x0-2,y0-3,"var(--blue)",2.6)+T(x0-36,y0-12,"f",{fs:12,w:700,c:"var(--blue)"});
   s+=T(296,196,holds?"holds":"slips",{a:"end",fs:14,w:700,c:holds?"var(--ok)":"var(--bad)"})}
  return {svg:`<svg viewBox="0 0 300 210">${s}</svg>`,lab:{s:fx(v.s,2)+" m",mu:fx(v.mu,2),th:v.th+"°"},
   out:{f:fx(need,0)+" N",a:fx(avail,0)+" N",m:fx(sm,2)+" m"}}}}}

/* ---------- st-wedge ---------- */
function wedge(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("al","Wedge angle α",4,30,2,cfg.al)+slider("mu","Friction μ<sub>s</sub> on sliding faces",.05,.4,.05,cfg.mu),
 ro:()=>rof([["Push to raise 2000 N","P"],["Friction angle φ","phi"],["Stays put when released?","sl"]]),
 run(v){const W=v.W||2000,a=v.al*deg,phi=Math.atan(v.mu),P=W*(Math.tan(a+phi)+v.mu),lock=a<=2*phi,x0=62,x1=232,y=178,h=Math.tan(a)*(x1-x0);
  /* thin end on the left */
  let s=note("wedge pushed left under a guided load")+ground(30,276,y);
  s+=`<path d="M${x0} ${y}L${x1} ${y}L${x1} ${f1(y-14-h)}L${x0} ${y-14}Z" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`;
  /* guided block resting on the sloped face (rises toward the right end) */
  const bx=104,bw=56,yl=y-14-(bx-x0)/(x1-x0)*h,yr=y-14-(bx+bw-x0)/(x1-x0)*h;
  s+=`<path d="M${bx} ${f1(yl)}L${bx+bw} ${f1(yr)}L${bx+bw} ${f1(yr-34)}L${bx} ${f1(yr-34)}Z" style="fill:var(--s2);stroke:var(--mu);stroke-width:1.5"/>`;
  s+=Ln(bx-5,yr-48,bx-5,yl,"var(--mu)",2)+Ln(bx+bw+5,yr-48,bx+bw+5,yr,"var(--mu)",2);
  s+=Ar(bx+bw/2,yr-64,bx+bw/2,yr-36,"var(--bad)",2.8)+T(bx+bw/2+8,yr-54,"W "+W+" N",{a:"start",fs:11,w:700,c:"var(--bad)"});
  s+=Ar(280,y-20,x1+3,y-20,"var(--orange)",3)+T(280,y-30,"P",{fs:12,w:700,c:"var(--orange)"});
  s+=T(x0+8,y+24,"α = "+v.al+"°",{a:"start",fs:11,w:700});
  if(!v.q)s+=T(296,40,lock?"stays put":"squeezed back out",{a:"end",fs:12,w:700,c:lock?"var(--ok)":"var(--bad)"});
  return {svg:`<svg viewBox="0 0 300 210">${s}</svg>`,lab:{al:v.al+"°",mu:fx(v.mu,2)},
   out:{P:fx(P,0)+" N",phi:fx(phi/deg,1)+"°",sl:lock?"yes (α ≤ 2φ)":"no (α > 2φ)"}}}}}

/* ---------- st-capstan ---------- */
function capstan(cfg){return {t:cfg.title,hint:cfg.hint,
 ui:()=>slider("n","Wraps round the post",.5,3,.5,cfg.n)+slider("mu","Friction μ<sub>s</sub>",.1,.5,.05,cfg.mu),
 ro:()=>rof([["Wrap angle β","b"],["Tension ratio e<sup>μβ</sup>","r"],["Hand force to hold 5000 N","h"]]),
 run(v){const W=v.W||5000,b=v.n*2*Math.PI,r=Math.exp(v.mu*b),H=W/r,cx=150,cy=100,R=34;
  let s=note("rope wrapped round a fixed post, top view");
  s+=`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:var(--s2);stroke:var(--mu);stroke-width:2"/>`+dot(cx,cy,3,"var(--mu)");
  const turns=Math.ceil(v.n);for(let i=0;i<turns;i++){const rr=R+4+i*5,frac=Math.min(1,v.n-i);
   if(frac>=1)s+=`<circle cx="${cx}" cy="${cy}" r="${rr}" style="fill:none;stroke:var(--blue);stroke-width:2.4"/>`;
   else s+=`<path d="M${cx} ${cy-rr}A${rr} ${rr} 0 0 1 ${cx} ${cy+rr}" style="fill:none;stroke:var(--blue);stroke-width:2.4"/>`}
  /* load leaves leftward from the top; after n turns the hand end leaves rightward from the top (whole turns)
     or leftward from the bottom (half turns) */
  const top=cy-R-4,out=R+4+(turns-1)*5,half=v.n%1>0,hy=half?cy+out:cy-out,hx=half?cx-92:cx+92;
  s+=Ar(cx,top,44,top,"var(--bad)",3)+T(44,half?top-8:cy+4,"load "+W+" N",{a:"start",fs:11,w:700,c:"var(--bad)"});
  s+=Ar(cx,hy,hx,hy,"var(--orange)",3)+T(hx,half?hy+17:hy-8,v.q?"hand":"hand "+fx(H,0)+" N",{a:half?"start":"end",fs:11,w:700,c:"var(--orange)"});
  s+=T(4,206,fx(v.n,1)+" wraps · "+sb("μ","s",11," = "+fx(v.mu,2)),{a:"start",fs:11,w:700});
  return {svg:`<svg viewBox="0 0 300 212">${s}</svg>`,lab:{n:fx(v.n,1),mu:fx(v.mu,2)},
   out:{b:fx(b,2)+" rad",r:fx(r,1),h:fx(H,0)+" N"}}}}}

Object.assign(DEMOS,{
 "st-tip":tip({title:"Slide or tip?",h:1,mu:.4,b:.6,
  hint:"Push low and the crate slides when P reaches μs·W. Push high and the lever arm about the front corner grows until it tips first."}),
 "st-ladder":ladder({title:"Ladder and climber",s:1.5,mu:.25,th:60,
  hint:"The higher the climber, the harder the wall pushes back, and the more friction the floor must give. Past μs·N, it slips."}),
 "st-wedge":wedge({title:"Wedge",al:10,mu:.2,
  hint:"A thin wedge turns a modest push into a large lift. Keep α below twice the friction angle and it stays where you leave it."}),
 "st-capstan":capstan({title:"Rope round a post",n:2.5,mu:.25,
  hint:"Each extra wrap multiplies the load your hand can hold by the same factor, instead of adding a fixed amount."})
});
})();
