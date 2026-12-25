/* d3/demos-phys3.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   ph-drag     A mass on a spring (Hooke, stretch x kept as a dimension) or a skydiver in two poses (mg and drag arrows, v-t graph kept).
   ph-brake    A car with locked wheels stops on a dry or wet road; skid marks, stop line, stopping-distance graph kept.
   ph-skate    A skater on a board rides a bowl or straight ramps; the energy bars are kept.
   ph-impulse  A crash-test dummy in an open car stops against a wall; the crumple zone length is d = v dt / 2; force graph kept.
   ph-com      Air-hockey table seen from above at an angle: puck A hits puck B, trails and the centre of mass cross.
   ph-wheel    A wheel on a bearing with one marked spoke and a ladybug: v, centripetal and tangential arrows. */
(function(){
"use strict";
if(typeof K3!="object")return;
const R=Math.PI/180,g=9.8;
const HS=s=>(String(s).match(/<style[\s\S]*?<\/style>/)||[""])[0];/* keeps the 'hide this slider' style the 2D demo puts in its picture */
const fx=(x,d)=>{d=d==null?1:d;return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace("-","−")};
const tx=(x,y,s,o)=>{o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" style="font-size:${o.fs||10}px;${o.c?"fill:"+o.c+";":""}${o.w?"font-weight:"+o.w+";":""}${o.mono?"font-family:'JetBrains Mono',monospace;":""}stroke:none">${s}</text>`};
const mk=(cx,yaw)=>px=>(px-cx)/(10*Math.cos(yaw*R));
const f1=x=>String(Math.round(x*10)/10);
/* the first <text>...</text> of an old 2D picture (its title line) */
const title=old=>{const i=old.indexOf("<text"),j=old.indexOf("</text>",i);return i<0||j<0?"":old.slice(i,j+7)};

/* ---------- ph-brake ---------- */
K3.pic("ph-brake",(v,r)=>{try{
 const MU=[.7,.4],mu=MU[+v.rd||0],a=mu*g,ts=v.v/a,d=v.v*v.v/(2*a),t=Math.min(v.t,ts),x=v.v*t-a*t*t/2;
 const D=v.v*v.v/(2*MU[1]*g)*1.08,X=q=>62+q/D*224,wx=mk(150,-4);
 const S=K3.scene({W:300,H:254,s:10,cx:150,cy:58,at:[0,0,0],yaw:-4,pitch:10,d:0,line:true,nt:true});
 const len=wx(296)-wx(4);
 S.box([wx(150),-.25,0],[len,.5,3.8],{c:"iron",ds:"contact:car",ew:.9,zb:-50});
 S.hatch([wx(4),-.5,1.902],[len,0,0],[0,.5,0],"mu",7);
 const xf=wx(X(x));
 S.line([wx(X(0))-.98,.03,1.17],[xf-.98,.03,1.17],"rubber",2.4);S.line([wx(X(0))-.98,.03,-1.17],[xf-.98,.03,-1.17],"rubber",2.4);
 S.line([wx(X(0)),.03,-1.8],[wx(X(0)),.03,1.8],"mu",1.2);
 const xs=wx(X(d));
 S.line([xs,.03,-1.8],[xs,.03,1.8],"bad",2.4);
 S.label([xs,0,1.9],"stops: "+fx(d)+" m",{dy:18,a:X(d)>230?"end":"middle",c:"bad",w:700,mono:true,fs:10});
 if(+v.rd==0){const dw=v.v*v.v/(2*MU[1]*g),xw=wx(X(dw));S.line([xw,.03,-1.8],[xw,.03,1.8],"mu",1,"3 3");S.label([xw,0,-1.9],"wet",{dy:-6,a:"end",c:"mu",fs:9})}
 const P=o=>Object.assign({c:"blue",dp:"car",role:30},o||{}),k=1.3,cxw2=xf-1.8*k;
 S.box([cxw2,.65*k,0],[3.6*k,.7*k,1.8*k],P());
 S.extrude([[-1.35,1.0],[.95,1.0],[.45,1.75],[-.95,1.75]].map(p=>[p[0]*k,p[1]*k]),1.5*k,P({role:21,tf:K3.tf([cxw2,0,0])}));
 [.55,-.55].forEach(z=>S.box([xf+.08,.8*k,z*k],[.1,.2*k,.3*k],{c:"alu",dp:"car",ew:.9}));
 [1.05,-1.05].forEach(dx=>[1,-1].forEach(sg=>{const wxp=cxw2+dx*k,z=sg*.9*k;
  S.cyl([wxp,.4*k,z-.15*k],[wxp,.4*k,z+.15*k],.4*k,{c:"rubber",dp:"car",ew:.9,zb:sg},{n:14});S.cyl([wxp,.4*k,z+sg*.14*k],[wxp,.4*k,z+sg*.17*k],.18*k,{c:"steel",dp:"car",ew:.9,zb:sg*2},{n:10})}));
 const gr=r.svg.lastIndexOf('<g transform="translate(0,92)">'),e=r.svg.lastIndexOf("</svg>");
 return S.svg(`<g data-line="skip">${title(r.svg)}${gr<0?"":r.svg.slice(gr,e)}</g>`)}catch(e){return ""}});

/* ---------- ph-drag ---------- */
K3.pic("ph-drag",(v,r)=>{try{
 if(!+v.md){
  const m=v.m/50,F=m*g,x=F/v.k,L0=60,y0=24,y1=y0+L0+x*160,H=Math.max(150,Math.round(y1+50)),wx=mk(150,-20);
  const S=K3.scene({W:300,H,s:10,cx:150,cy:y0,at:[0,0,0],yaw:-20,pitch:8,d:0,line:true,nt:true});
  const top=-L0/10,bot=-(L0+x*160)/10,coils=7,pts=[[0,.4,0],[0,-.3,0]];
  const n=coils*7;for(let i=0;i<=n;i++){const u=i/n,a=u*coils*2*Math.PI,y=-.3+(bot+.3)*u;pts.push([Math.sin(a)*(i==0||i==n?0:1),y,Math.cos(a)*(i==0||i==n?0:1)])}
  pts.push([0,bot-.2,0]);
  S.wall([0,1,0],[5,2,2.4],"spring",{face:"-y"});
  S.tube(pts,.1,{c:"steel",dp:"spring",ds:"contact:mass",ew:.9},6);
  const bw=(22+m*10)/10,bh=(16+m*6)/10;
  S.box([0,bot-.2-bh/2,0],[bw,bh,bw*.7],{c:"blue",dp:"mass"});
  S.line([-5,top,0],[5,top,0],"mu",1,"4 4");S.label([-5,top,0],"unstretched",{dx:-3,dy:4,a:"end",c:"mu",fs:9.5});
  const dx=wx(208);S.line([dx,top,0],[dx,bot-.2,0],"orange",2);S.line([dx-.4,top,0],[dx+.4,top,0],"orange",1.4);S.line([dx-.4,bot-.2,0],[dx+.4,bot-.2,0],"orange",1.4);
  S.label([dx,(top+bot)/2,0],"x = "+fx(x*100,1)+" cm",{dx:8,dy:4,a:"start",c:"orange",w:700,mono:true,fs:10.5});
  return S.svg(`<g data-line="skip">${HS(r.svg)}${tx(4,12,"Hooke's law: F = kx",{a:"start",c:"var(--mu)",w:700})}</g>`)}
 /* skydiver */
 const m=v.m,c=[.25,.06][+v.p||0],vt=Math.sqrt(m*g/c),V=s=>vt*Math.tanh(g*s/vt),t=v.t,vv=V(t),D=c*vv*vv,spread=!(+v.p);
 const S=K3.scene({W:300,H:176,s:spread?11:10,cx:50,cy:100,at:[0,0,0],yaw:-28,pitch:spread?18:14,d:0,line:true,nt:true});
 const P=o=>Object.assign({c:"blue"},o||{});
 if(spread){
  S.box([0,0,0],[3.0,.8,1.2],P());
  S.sphere([-1.95,.1,0],.42,P(),12);
  [1,-1].forEach(sg=>{S.box([-1.0,.3,sg*.9],[1.2,.34,.4],P({zb:sg*10}));S.box([-2.15,.66,sg*.9],[1.2,.34,.4],P({zb:sg*10}));S.box([2.4,-.1,sg*.3],[1.6,.4,.4],P({zb:sg*10}));S.box([4.05,.28,sg*.3],[1.6,.4,.4],P({zb:sg*10}))})
 }else{
  S.box([0,0,0],[1.1,2.4,.8],P());
  S.sphere([0,1.8,0],.55,P(),12);
  [-1,1].forEach(sg=>{S.tube([[sg*.65,.9,0],[sg*.85,-.3,0]],.22,P(),8);S.tube([[sg*.25,-1.2,0],[sg*.25,-2.6,0]],.27,P(),8)})
 }
 const k=.04/10,up=spread?.9:2.6,dn=spread?-.9:-2.8,Lm=m*g*k*1.5,Ld=D*k*1.5;
 S.arrow([0,dn,0],[0,dn-Lm,0],"bad",{w:2.4});S.label([0,dn-Lm,0],"mg",{dx:12,dy:2,a:"start",c:"bad",w:700});
 if(Ld>2){S.arrow([0,up,0],[0,up+Ld,0],"ok",{w:2.4});S.label([0,up+Ld,0],"drag",{dx:12,dy:-2,a:"start",c:"ok",w:700})}
 const old=r.svg,i0=(()=>{const q=old.indexOf('stroke:var(--line)');return q<0?-1:old.lastIndexOf('<path',q)})(),e=old.lastIndexOf("</svg>");
 return S.svg(`<g data-line="skip">${HS(r.svg)}${tx(4,12,"drag F = cv², weight mg",{a:"start",c:"var(--mu)",w:700})}${i0<0?"":old.slice(i0,e)}</g>`)}catch(e){return ""}});
try{K3.NEW["ph-drag"].joints="none: spring mode is hung from a hatched ceiling; skydiver mode is free fall with no supports"}catch(e){}

/* ---------- ph-skate ---------- */
K3.pic("ph-skate",(v,r)=>{try{
 const m=50,W=10,H=10,mu=.15,DT=.004,sh=+v.sh,fr=+v.fr,h=v.h;
 const Y=x=>sh?H*Math.abs(x)/W:H*(x/W)*(x/W),Yp=x=>sh?(x>0?1:x<0?-1:0)*H/W:2*H*x/(W*W);
 let x=sh?-h*W/H:-W*Math.sqrt(h/H),u=0,Q=0;const n=Math.round(v.t/DT);
 for(let i=0;i<n;i++){const p=Yp(x),q=Math.sqrt(1+p*p),gs=-g*p/q,gn=g/q;
  if(fr){if(Math.abs(u)<.02&&Math.abs(gs)<=mu*gn){u=0;continue}
   const a=gs-(u!==0?Math.sign(u):Math.sign(gs))*mu*gn,u2=u+a*DT;if(u!==0&&Math.sign(u2)!==Math.sign(u)&&Math.abs(gs)<=mu*gn)u=0;else u=u2;Q+=mu*m*gn*Math.abs(u)*DT}
  else u+=gs*DT;
  x+=u/q*DT;x=Math.max(-W,Math.min(W,x))}
 const S=K3.scene({W:300,H:214,s:10,cx:118,cy:196,at:[0,0,0],yaw:-18,pitch:14,d:0,line:true,nt:true});
 const wx=q=>q*.9,wy=q=>q*1.5,N=sh?2:20;
 /* the track: a curved sheet one lane wide, edged on its open sides */
 S.surf((a,b)=>{const q=-W+2*W*a;return [wx(q),wy(Y(q)),(b-.5)*4]},sh?24:16,1,{c:"iron",ds:"contact:board",ew:.9});
 const hl=wy(h);S.line([wx(-W),hl,0],[wx(W),hl,0],"mu",1,"3 4");S.line([wx(-W)-1,0,0],[wx(-W)-1,hl,0],"orange",1.6);S.label([wx(-W)-1,hl/2,0],"h",{dx:-6,dy:4,a:"end",c:"orange",w:700});
 /* skater on a board, turned to the track */
 const p=Yp(x),ang=Math.atan2(15*p,9)/R,nn=[-p*.9/Math.hypot(p*.9,1)*0+0,0],o=(()=>{const L=Math.hypot(1.5*p,.9),sl=1.5*p/.9,k=sh?0:(1.5*2*H/(W*W)/.81)/Math.pow(1+sl*sl,1.5),c0=.14+k*1.02*1.02/2;return [wx(x)-c0*1.5*p/L,wy(Y(x))+c0*.9/L,.6]})()/* off the track along its normal, plus the sag of the curve between the wheels (was 0.1 straight up: on a steep or curved bit the board's low end dipped into the track) */,T0=K3.tf(o,0,0,ang),T=q=>T0([q[0]*1.7,q[1]*1.7,q[2]*1.7]);
 const B=c=>Object.assign({c:"alu",dp:"board",tf:T,ew:.9,zb:60},c||{}),Pm=()=>({c:"blue",dp:"skater",role:30,tf:T,zb:60});
 S.box([0,.22,0],[1.8,.1,.55],B());
 [-.6,.6].forEach(dx=>[-.22,.22].forEach(dz=>S.cyl([dx,.1,dz-.04],[dx,.1,dz+.04],.17,B({c:"rubber"}),{n:8})));
 [-.4,.4].forEach(dx=>S.box([dx,.78,0],[.22,.9,.22],Pm()));
 S.box([0,1.55,0],[.62,.8,.34],Pm());
 [-1,1].forEach(sg=>S.box([sg*.45,1.5,0],[.18,.7,.18],Pm()));
 S.sphere([0,2.18,0],.41,Pm(),10);
 const y=Y(x);let ke=m*u*u/2,pe=m*g*y;if(!fr)ke=Math.max(0,m*g*h-pe);
 const bx=[206,230,254,276],BH=e=>Math.max(0,e/(m*g*H)*130),base=178,E0=m*g*h,bars=[[ke,"blue","KE"],[pe,"ok","PE"],[Q,"orange","heat"],[ke+pe+Q,"mu","total"]];
 let bs=`<path d="M204 ${base}H298" style="fill:none;stroke:var(--mu);stroke-width:1"/><path d="M204 ${f1(base-BH(E0))}H298" style="fill:none;stroke:var(--mu);stroke-width:1;stroke-dasharray:2 3"/>`;
 bars.forEach((q,i)=>{const hh=BH(q[0]);bs+=`<rect x="${bx[i]}" y="${f1(base-hh)}" width="16" height="${f1(hh)}" rx="2" style="fill:color-mix(in srgb,var(--${q[1]}) 40%,var(--s1));stroke:var(--${q[1]});stroke-width:1"/>`+tx(bx[i]+8,base+12,q[2],{fs:9,w:700,c:"var(--"+q[1]+")"})+tx(bx[i]+8,base+23+(i%2)*10,Math.round(q[0]),{fs:8.5,mono:true,c:"var(--"+q[1]+")"})});
 return S.svg(`<g data-line="skip">${title(r.svg)}${bs}</g>`)}catch(e){return ""}});
try{K3.NEW["ph-skate"].joints=undefined}catch(e){}

/* ---------- ph-impulse ---------- */
K3.pic("ph-impulse",(v,r)=>{try{
 const d=v.v*v.dt/2,dC=Math.max(.3,d*2.2),xl=0,xw=6.6+dC;   /* crush distance of a half-sine force pulse: d = v dt / 2; 2.2 world units per metre */
 const S=K3.scene({W:300,H:344,s:12,cx:30,cy:88,at:[0,0,0],yaw:-14,pitch:10,d:0,line:true,nt:true});
 S.wall([xw+.9,2.5,0],[1.8,5,6],"crumple",{face:"-x"});
 S.box([xw-dC/2+.2,1.5,0],[dC+.4,1.3,3],{c:"orange",dp:"crumple",ds:"contact:cab",role:30});
 const C=o=>Object.assign({c:"steel",dp:"cab",ew:.9},o||{});
 S.box([xl+3.3,1.55,0],[6.6,1.5,3],C({ds:"contact:dummy",zb:-3}));
 S.extrude([[0,0],[.3,0],[.95,1.2],[.65,1.2]],2.6,C({c:"alu",tf:K3.tf([xl+4.8,2.3,0])}));
 S.box([xl+1.1,2.98,0],[.3,1.4,1.9],C({ds:"contact:dummy"}));
 [-1,1].forEach(sg=>{S.cyl([xl+1.3,.8,sg*1.5],[xl+1.3,.8,sg*1.9],.8,{c:"rubber",dp:"cab",ew:.9,zb:sg},{n:14});S.cyl([xl+5.3,.8,sg*1.5],[xl+5.3,.8,sg*1.9],.8,{c:"rubber",dp:"cab",ew:.9,zb:sg},{n:14})});
 const Dm=o=>Object.assign({c:"blue",dp:"dummy",role:30},o||{}),x0=xl+2;
 [-.45,.45].forEach(z=>{S.box([x0+1.1,2.56,z],[2.2,.46,.5],Dm());S.box([x0+2.3,2.8,z],[.45,.5,.5],Dm())});
 S.box([x0,3.6,0],[.8,1.6,1.3],Dm());
 S.cyl([x0,4.35,0],[x0,4.7,0],.22,Dm(),{n:8});S.sphere([x0,5.1,0],.5,Dm(),12);
 [-.75,.75].forEach(z=>S.tube([[x0,4.25,z*.85],[x0+.9,3.75,z],[x0+1.4,3.4,z]],.18,Dm(),8));
 S.arrow([x0,6.4,0],[x0+4,6.4,0],"ok",{w:2.4});S.label([x0+4,6.4,0],"v",{dx:8,dy:4,a:"start",c:"ok",w:700});
 const ys=-.6;S.line([xw-dC+.2,ys,0],[xw+.2,ys,0],"orange",2);[xw-dC+.2,xw+.2].forEach(x=>S.line([x,ys-.4,0],[x,ys+.4,0],"orange",1.4));
 S.label([xw-dC/2,ys,0],"crumple d = vΔt/2 = "+fx(d,2)+" m",{dy:22,c:"orange",w:700,mono:true,fs:10});
 const old=r.svg,i0=old.indexOf("<text"),e=old.lastIndexOf("</svg>");
 return S.svg(`<g data-line="skip"><g transform="translate(0,122)">${i0<0?"":old.slice(i0,e)}</g></g>`)}catch(e){return ""}});
try{K3.NEW["ph-impulse"].joints=undefined}catch(e){}

/* ---------- ph-com ---------- */
K3.pic("ph-com",(v,r)=>{try{
 const R0=.12,m1=1,m2=v.m2,u=1,b=v.b*2*R0,y0=b,x0=-1;
 const tc=(-x0-Math.sqrt(4*R0*R0-b*b))/u,cx=-Math.sqrt(4*R0*R0-b*b),nx=-cx/(2*R0),ny=-y0/(2*R0);
 const k=2*m2/(m1+m2)*(u*nx),A=[u-k*nx,-k*ny],kb=2*m1/(m1+m2)*(u*nx),B=[kb*nx,kb*ny],M=m1+m2,t=v.t;
 const fa=q=>q<tc?[x0+u*q,y0]:[cx+A[0]*(q-tc),y0+A[1]*(q-tc)],fb=q=>q<tc?[0,0]:[B[0]*(q-tc),B[1]*(q-tc)],fc=q=>{const a=fa(q),bq=fb(q);return [(m1*a[0]+m2*bq[0])/M,(m1*a[1]+m2*bq[1])/M]};
 const SP=Math.sin(40*R),W3=(q,y)=>[8.2*q[0],y||0,-8.2*q[1]/SP];
 const S=K3.scene({W:300,H:222,s:10,cx:150,cy:118,at:[0,0,0],yaw:-30,pitch:40,d:0,line:true,nt:true});
 /* the table: a slab, 2.3 m by 1.4 m */
 const lx=W3([-1.15,0])[0],hx=W3([1.15,0])[0],zb=W3([0,.62])[2],zf=W3([0,-.62])[2];
 S.box([0,-.8,(zb+zf)/2],[hx-lx,1.6,zf-zb],{c:"iron",ds:"contact:puck",ew:.9,zb:-50});
 S.hatch([lx,-1.6,zf+.002],[hx-lx,0,0],[0,1.6,0],"mu",8);
 const rp=R0*8.2,tr=(f,c,t1)=>{if(t<=0)return;const pts=[];for(let i=0;i<=16;i++)pts.push(W3(f(t1*i/16),.06));
  const cs=[W3(fa(t)),W3(fb(t))],ins=q=>cs.some(w=>Math.hypot(q[0]-w[0],(q[2]-w[2])*SP)<rp*1.1);
  let run=[];const fl=()=>{if(run.length>1)S.path(run,c,1.4,"3 3");run=[]};pts.forEach(q=>{if(ins(q))fl();else run.push(q)});fl()};
 tr(fa,"blue",t);tr(fb,"orange",t);tr(fc,"mu",t);
 const pa=fa(t),pb=fb(t),pc=fc(t);
 /* a heavier puck is taller (its footprint is fixed: the contact distance is 2R0 in the model) */
 const puck=(q,c,m)=>{const w=W3(q);S.cyl([w[0],0,w[2]],[w[0],.55+.25*m,w[2]],rp,{c,dp:"puck"},{n:24});return w};
 const wa=puck(pa,"blue",m1),wb=puck(pb,"orange",m2);

 const wc=W3(pc,Math.max(.85,.6+.25*m2));S.line([wc[0]-.5,wc[1],wc[2]-.5],[wc[0]+.5,wc[1],wc[2]+.5],"var(--tx)",2,null,{top:true});S.line([wc[0]-.5,wc[1],wc[2]+.5],[wc[0]+.5,wc[1],wc[2]-.5],"var(--tx)",2,null,{top:true});
 const sp=q=>Math.hypot(q[0],q[1]);
 return S.svg(`<g data-line="skip">${String(title(r.svg)).replace("top view","seen from above")}${tx(4,218,"× centre of mass",{a:"start",c:"var(--mu)",w:700})+tx(296,12,"A blue · B orange",{a:"end",c:"var(--mu)",w:700})}</g>`)}catch(e){return ""}});
try{K3.NEW["ph-com"].joints=undefined}catch(e){}

/* ---------- ph-wheel ---------- */
K3.pic("ph-wheel",(v,r)=>{try{
 const t=v.t,w=v.w0+v.al*t,th=v.w0*t+v.al*t*t/2,rr=v.r,RP=8.5,K=17;
 /* b350: s 10 -> 8.5, cy 114 -> 122: the rim plus a full-length velocity arrow reaches 94 px from the hub, under the
    top note (it reached it at w0=8, al=0.25, t=5.9) and left of the legend */
 const S=K3.scene({W:300,H:206,s:8.5,cx:112,cy:122,at:[0,0,0],yaw:-24,pitch:10,d:0,line:true,nt:true});
 const ring=[];for(let i=0;i<=40;i++){const a=i/40*2*Math.PI;ring.push([(RP-.55)*Math.cos(a),(RP-.55)*Math.sin(a),0])}
 S.tube(ring,.55,{c:"iron",dp:"wheel",ew:.9},6);
 for(let i=0;i<6;i++){const a=(th/R+i*60);S.box([4.39,0,0],[6.22,.5,.4],{c:i?"steel":"copper",dp:"wheel",ds:i?undefined:"contact:bug",ew:.9,tf:K3.tf([0,0,0],0,0,a)})}
 S.cyl([0,0,-.45],[0,0,.45],1.3,{c:"steel",dp:"wheel",ew:.9},{n:14});
 S.cyl([0,0,-.45],[0,0,-3.35],.5,{c:"steel",dp:"wheel",ew:.9},{n:10});S.cyl([0,0,-3.85],[0,0,-5],.5,{c:"steel",dp:"wheel",ew:.9},{n:10});
 S.bearing([0,0,-3.6],[0,0,1],.5,"wheel");
 const bx=K*rr*Math.cos(th),by=K*rr*Math.sin(th),z=.65;
 S.sphere([bx,by,z],.55,{c:"blue",dp:"bug",role:36},10);
 const tx_=-Math.sin(th),ty_=Math.cos(th),sg=w>=0?1:-1,vv=rr*Math.abs(w),ac=rr*w*w,at=rr*v.al,Lv=Math.min(70,vv*26)/10,La=(ac<.01?0:10+50*ac/(ac+4))/10;
 const zz=z+.6;
 if(Lv>.3){const e=[bx+sg*Lv*tx_,by+sg*Lv*ty_,zz];S.arrow([bx,by,zz],e,"blue",{w:2.4})}
 if(La>.3){const d=Math.hypot(bx,by)||1;S.arrow([bx,by,zz],[bx-La*bx/d,by-La*by/d,zz],"orange",{w:2.2})}
 if(Math.abs(at)*2>.3){S.arrow([bx,by,zz+.05],[bx+Math.sign(at)*Math.abs(at)*2*tx_,by+Math.sign(at)*Math.abs(at)*2*ty_,zz+.05],"ok",{w:2.2})}
 let lg="";[["v","var(--blue)","velocity"],["a","var(--orange)","toward centre"],["a","var(--ok)","along the rim"]].forEach((q,i)=>{lg+=`<path d="M212 ${32+i*22}H230" style="fill:none;stroke:${q[1]};stroke-width:2.4"/>`+tx(234,36+i*22,q[2],{a:"start",fs:9.5,c:q[1],w:700})});
 return S.svg(`<g data-line="skip">${title(r.svg)}${lg}</g>`)}catch(e){return ""}});
})();
