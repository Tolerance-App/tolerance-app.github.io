/* d3/demos-phys2.js: line-style pictures, wave 4 (2026-12-11). See docs/LINE_STYLE.md and docs/LINE_WAVE4.md
   ph-fall      A ball thrown straight up beside a height ruler: rising dots left, falling dots right, graph kept.
   ph-puck      A puck on an ice / wood / carpet slab: friction f backward, velocity forward, v-t graph kept.
   ph-push      A wheeled cart on two rails pushed by F; size follows the mass, a arrow above, v-t graph kept.
   ph-fbd       A box on a scale on a frictionless floor, pulled by a rope or pushed by a pole; FBD panel kept.
   ph-elevator  A cage car with a person on a scale; v and a arrows left, FBD panel kept.
   ph-friction  A block on a slab pushed by F; static or kinetic friction f at the contact; graph kept. */
(function(){
"use strict";
if(typeof K3!="object")return;
const R=Math.PI/180,g=9.8;
const fx=(x,d)=>{d=d==null?1:d;return (Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d).replace("-","−")};
const tx=(x,y,s,o)=>{o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" style="font-size:${o.fs||10}px;${o.c?"fill:"+o.c+";":""}${o.w?"font-weight:"+o.w+";":""}${o.mono?"font-family:'JetBrains Mono',monospace;":""}stroke:none">${s}</text>`};
const niceR=(lo,hi,minSpan)=>{if(Math.abs(lo)<1e-9)lo=0;if(Math.abs(hi)<1e-9)hi=0;const sp=hi-lo;if(hi)hi+=sp*.06;if(lo)lo-=sp*.06;if(hi-lo<minSpan){const m=(hi+lo)/2;lo=m-minSpan/2;hi=m+minSpan/2}const s=PH.step(hi-lo,4);return [Math.floor(lo/s-1e-9)*s,Math.ceil(hi/s+1e-9)*s,s]};
/* the 2D part of the old picture, from its first axis line (var(--line)) to the end */
const tail=old=>{const i=old.indexOf("stroke:var(--line)"),j=i<0?-1:old.lastIndexOf("<path",i),e=old.lastIndexOf("</svg>");return j<0?"":old.slice(j,e)};
/* px of the 2D layout → world x for a scene with s=10 units per px*10 and the given yaw */
const mk=(cx,yaw)=>px=>(px-cx)/(10*Math.cos(yaw*R));

/* ---------- ph-fall ---------- */
K3.pic("ph-fall",(v,r)=>{try{
 const gg=v.gg,v0=v.v0,h0=v.h0,th=(v0+Math.sqrt(v0*v0+2*gg*h0))/gg,t=v.t*th;
 const Y=s=>h0+v0*s-gg*s*s/2,V=s=>v0-gg*s,tp=v0/gg,ym=v0>0?Y(tp):h0;
 const [,ytop,ys]=niceR(0,Math.max(ym,5),5),BX=34,wx=mk(0,-20),HY=y=>y/ytop*20.6;
 const S=K3.scene({W:300,H:262,s:10,cx:0,cy:236,at:[0,0,0],yaw:-20,pitch:0,d:0,line:true,nt:true});
 const rx=wx(20);
 S.line([rx,0,0],[rx,HY(ytop),0],"mu",1.2);
 for(let k=0;k<=ytop+1e-9;k+=ys){S.line([rx,HY(k),0],[rx+.45,HY(k),0],"mu",1.2);S.label([rx,HY(k),0],PH.num(k),{dx:-4,dy:3.5,a:"end",mono:true,c:"mu",fs:9.5})}
 const dt=th/Math.max(6,Math.min(16,Math.round(th/.25)));
 for(let s=0;s<t-1e-9;s+=dt){const up=V(s)>0;S.dot([wx(up?BX:BX+18),HY(Y(s)),0],2.3,"mu")}
 const bx=V(t)>0?BX:BX+18,by=HY(Y(t));
 S.sphere([wx(bx),by,0],.62,{c:"blue",dp:"ball"},14);
 const vl=-V(t)*2.2;
 if(Math.abs(vl)>3&&t<th-1e-6){S.arrow([wx(bx+14),by,0],[wx(bx+14),by-vl/10,0],"orange",{w:2.4});S.label([wx(bx+14),by-vl/10,0],"v",{dx:8,dy:vl<0?4:2,a:"start",c:"orange",w:700})}
 const ex=`<g data-line="skip">${tx(4,12,"Height",{a:"start",c:"var(--mu)",w:700})}${tail(r.svg)}</g>`;
 return S.svg(ex)}catch(e){return ""}});
try{K3.NEW["ph-fall"].joints="none: one ball in free flight; a height ruler drawn as lines, no supports or loads"}catch(e){}

/* ---------- ph-puck ---------- */
K3.pic("ph-puck",(v,r)=>{try{
 const SURF=[0,.1,.3],mu=SURF[+v.s||0],a=mu*g,ts=a?v.v0/a:1e9,TT=6;
 const V=s=>Math.max(0,v.v0-a*Math.min(s,ts)),X=s=>{const u=Math.min(s,ts);return v.v0*u-a*u*u/2},t=v.t;
 const xmax=Math.max(4,X(TT)),SX=x=>58+x/xmax*220,wx=mk(150,-5);
 const S=K3.scene({W:300,H:204,s:10,cx:150,cy:62,at:[0,0,0],yaw:-5,pitch:12,d:0,line:true,nt:true});
 const si=+v.s||0,mat=["var(--s3)","copper","iron"][si];
 S.box([wx(150),-.5,0],[wx(292)-wx(8),1,3.2],{c:mat,ds:"contact:puck",ew:.9,zb:-50});
 S.hatch([wx(8),-1,1.602],[wx(292)-wx(8),0,0],[0,1,0],"mu",7);
 for(let k=0;k<t-1e-9;k+=.5)S.dot([wx(SX(X(k))),.04,1.1],2,"mu");
 const px=SX(X(t)),cxw=wx(px);
 S.cyl([cxw,0,0],[cxw,.75,0],1.25,{c:"blue",dp:"puck",role:36},{n:16});
 const fr=V(t)>1e-6?mu*g:0;
 if(fr>0){const L=fr*14/10/Math.cos(5*R);S.arrow([cxw-1.3,.4,1.35],[cxw-1.3-L,.4,1.35],"orange",{w:2.6});S.label([cxw-1.3-L,.4,1.35],"f",{dx:-6,dy:-8,a:"end",c:"orange",w:700})}
 if(V(t)>1e-6){const L=Math.min(V(t)*8,286-px)/10/Math.cos(5*R);S.arrow([cxw,1.6,0],[cxw+L,1.6,0],"blue",{w:2.2});S.label([cxw+L/2,1.6,0],"v",{dy:-8,c:"blue",w:700})}
 const nm=["Ice","Wood","Carpet"][si];
 const gr=r.svg.lastIndexOf('<g transform="translate(0,82)">'),e=r.svg.lastIndexOf("</svg>");
 return S.svg(`<g data-line="skip">${tx(4,12,nm+": the only sideways force is friction",{a:"start",c:"var(--mu)",w:700})}${gr<0?"":r.svg.slice(gr,e)}</g>`)}catch(e){return ""}});


/* ---------- ph-push ---------- */
K3.pic("ph-push",(v,r)=>{try{
 const TT=6,on=s=>+v.p?s<2:true,a0=v.F/v.m,tp=+v.p?2:TT,Vv=s=>a0*Math.min(s,tp),X=s=>{const u=Math.min(s,tp);return a0*u*u/2+a0*tp*Math.max(0,s-tp)},t=v.t;
 const xmax=Math.max(4,X(TT)),SX=x=>84+x/xmax*190,w=14+v.m*2,YW=-6,wx=mk(150,-5),kx=1/(10*Math.cos(5*R));
 const S=K3.scene({W:300,H:206,s:10,cx:150,cy:64,at:[0,0,0],yaw:-5,pitch:12,d:0,line:true,nt:true});
 const len=wx(292)-wx(8);
 S.box([wx(150),0,.6],[len,.1,.2],{c:"steel",ds:"contact:cart",ew:.9,zb:-200});S.box([wx(150),0,-.6],[len,.1,.2],{c:"steel",ds:"contact:cart",ew:.9,zb:-200});
 for(let k=0;k<t-1e-9;k+=.5)S.dot([wx(SX(X(k))),.1,.9],2,"mu");
 const cx=SX(X(t)),c=wx(cx),bw=w*kx,bh=w*.07,by=.55;
 S.box([c,by+bh/2,0],[bw,bh,1],{c:"blue",dp:"cart",role:30});
 [-1,1].forEach(d=>[-.6,.6].forEach(z=>S.cyl([c+d*bw*.32,.43,z-.09],[c+d*bw*.32,.43,z+.09],.38,{c:"rubber",dp:"cart",ew:.9,zb:z>0?1:-1},{n:14})));
 const ym=by+bh/2;
 if(on(t)&&v.F>0){const L=v.F*2.6*kx,x1=c-bw/2-.2;S.arrow([x1-L,ym,0],[x1,ym,0],"orange",{w:2.6});S.label([x1-L,ym,0],"F",{dx:-5,dy:4,a:"end",c:"orange",w:700})}
 if(on(t)&&a0>0){const L=Math.min(Math.max(a0*6,40),150)*kx;   /* b399: label past the arrow as drawn (b392 draws at least 39 px) */S.arrow([c-.6,by+bh+1.1,0],[c-.6+L,by+bh+1.1,0],"ok",{w:2.2});if(S.P([c-.6+L,by+bh+1.1,0])[0]+16<=296)S.label([c-.6+L,by+bh+1.1,0],"a",{dx:6,dy:4,a:"start",c:"ok",w:700});else S.label([c-.6,by+bh+1.1,0],"a",{dx:-6,dy:4,a:"end",c:"ok",w:700})}   /* b399: behind the tail when the tip is at the right edge */
 const gr=r.svg.lastIndexOf('<g transform="translate(0,84)">'),e=r.svg.lastIndexOf("</svg>");
 return S.svg(`<g data-line="skip">${tx(4,12,"No friction · the push is the only sideways force",{a:"start",c:"var(--mu)",w:700})}${tx(296,12,"m = "+fx(v.m,1).replace(".0","")+" kg",{a:"end",mono:true,c:"var(--mu)",w:700})}${gr<0?"":r.svg.slice(gr,e)}</g>`)}catch(e){return ""}});

/* ---------- ph-fbd ---------- */
K3.pic("ph-fbd",(v,r)=>{try{
 const W=v.m*g,Fy=v.F*Math.sin(v.th*R),N=Math.max(0,W-Fy),lift=Fy>W,k=64/Math.max(30,W+Math.abs(Fy),v.F,W);
 const S=K3.scene({W:300,H:200,s:10,cx:80,cy:138,at:[0,0,0],yaw:-18,pitch:12,d:0,line:true,nt:true});
 S.box([0,-.45,0],[13.8,.9,5],{c:"iron",ds:"contact:scale",ew:.9,zb:-50});
 S.hatch([-6.9,-.9,2.502],[13.8,0,0],[0,.9,0],"mu",7);
 S.box([0,.75,0],[6.4,1.5,3.4],{c:"alu",dp:"scale",ds:lift?undefined:"contact:box",ew:.9});
 const sm=Math.cbrt(v.m/5),bw=4.6*sm,bh=3.4*sm,y0=1.5+(lift?1:0);/* a heavier box is a bigger box (volume follows mass) */
 S.box([0,y0+bh/2,0],[bw,bh,2.8*sm],{c:"blue",dp:"box",role:30});
 if(v.F>0){const th=v.th,d=[Math.cos(th*R),Math.sin(th*R)];
  let a,b;
  if(th>=0){a=[bw/2,y0+bh/2];b=[a[0]+d[0]*3,a[1]+d[1]*3];S.tube([[a[0]-.05,a[1],0],[b[0],b[1],0]],.1,{c:"steel",dp:"box"},8)}
  else{a=[-bw/2,y0+bh];b=[a[0]-d[0]*3.4,a[1]-d[1]*3.4];S.tube([[b[0],b[1],0],[a[0]+.05,a[1],0]],.2,{c:"steel",dp:"box"},8)}
  const L=v.F*.03;
  if(th>=0){S.arrow([b[0],b[1],0],[b[0]+d[0]*L,b[1]+d[1]*L,0],"orange",{w:2.6});S.label([b[0]+d[0]*L,b[1]+d[1]*L,0],"F",{dx:8,dy:-3,a:"start",c:"orange",w:700})}
  else{S.arrow([b[0]-d[0]*L,b[1]-d[1]*L,0],[b[0],b[1],0],"orange",{w:2.6});S.label([b[0]-d[0]*L,b[1]-d[1]*L,0],"F",{dx:-6,dy:-6,a:"end",c:"orange",w:700})}}
 {const sd=v.F>0&&v.th<0?1:-1;/* b392: a push comes in from the upper left, so the reading moves to the right of the scale */S.label([sd*Math.max(bw/2+.35,3.3),1.0,0],fx(N)+" N",{dx:sd*6,dy:-10,a:sd<0?"end":"start",mono:true,c:lift?"orange":"ok",w:700,fs:10});}
 const old=r.svg,i0=(()=>{const q=old.indexOf('stroke:var(--line)');return q<0?-1:old.lastIndexOf('<path',q)})(),e=old.lastIndexOf("</svg>");
 const ex=`<g data-line="skip">${tx(4,12,"The box on a frictionless floor",{a:"start",c:"var(--mu)",w:700})}${tx(296,12,"Free-body diagram",{a:"end",c:"var(--mu)",w:700})}${tx(72,178,lift?"lifted off the scale":"scale: apparent weight",{c:lift?"var(--orange)":"var(--mu)",w:700})}${tx(72,191,"true weight "+fx(W)+" N",{c:"var(--mu)"})}${i0<0?"":old.slice(i0,e)}</g>`;
 return S.svg(ex)}catch(e){return ""}});

/* ---------- ph-elevator ---------- */
K3.pic("ph-elevator",(v,r)=>{try{
 const m=60,N=Math.max(0,m*(g+v.a)),wx=mk(95,-16);
 const S=K3.scene({W:300,H:204,s:10,cx:95,cy:184,at:[0,0,0],yaw:-16,pitch:8,d:0,line:true,nt:true});
 S.box([0,-.4,0],[11,.8,5],{c:"iron",dp:"car",ds:"contact:scale",ew:.9});
 [-5.3,5.3].forEach(x=>[-2.2,2.2].forEach(z=>S.box([x,8.1,z],[.4,16.2,.4],{c:"steel",dp:"car"})));
 S.box([0,16.55,0],[11,.7,5],{c:"steel",dp:"car"});
 S.tube([[0,16.9,0],[0,18.4,0]],.2,{c:"steel",dp:"car"},10);
 S.box([0,.3,0],[4.6,.6,2.6],{c:"alu",dp:"scale",ds:"contact:person",ew:.9});
 const P=(o)=>Object.assign({c:"blue",dp:"person",role:30},o||{});
 [-.6,.6].forEach(x=>S.box([x,2.2,0],[.9,3.2,.9],P()));
 S.box([0,5.6,0],[2.4,3.6,1.4],P());
 [-1.5,1.5].forEach(x=>S.box([x,5.9,0],[.55,3,.55],P()));
 S.cyl([0,7.3,0],[0,7.8,0],.4,P(),{n:10});S.sphere([0,8.55,0],.95,P(),12);
 if(Math.abs(v.v)>.01){const x=wx(12),y=6;S.arrow([x,y,0],[x,y+v.v*1.4,0],"ok",{fix:"tail"});S.label([x,y,0],"v",{dx:-9,dy:4,a:"end",c:"ok",w:700})}   /* b392: label beside the fixed tail */
 if(Math.abs(v.a)>.01){const x=wx(30),y=6;S.arrow([x,y,0],[x,y+v.a*1,0],"orange",{fix:"tail"});S.label([x,y,0],"a",{dx:-9,dy:4,a:"end",c:"orange",w:700})}
 const old=r.svg,i0=old.search(/<text x="230/),e=old.lastIndexOf("</svg>");
 return S.svg(`<g data-line="skip">${i0<0?"":old.slice(i0,e)}</g>`)}catch(e){return ""}});

/* ---------- ph-friction ---------- */
K3.pic("ph-friction",(v,r)=>{try{
 const uk=Math.min(v.uk,v.us),N=v.m*g,fm=v.us*N,slide=v.F>fm,f=slide?uk*N:v.F,kk=1.4,wx=mk(150,-5),kx=1/(10*Math.cos(5*R));
 const S=K3.scene({W:300,H:236,s:10,cx:150,cy:70,at:[0,0,0],yaw:-5,pitch:12,d:0,line:true,nt:true});
 const len=wx(280)-wx(20);
 S.box([wx(150),-.5,0],[len,1,3.4],{c:"iron",ds:"contact:block",ew:.9,zb:-50});
 S.hatch([wx(20),-1,1.702],[len,0,0],[0,1,0],"mu",7);
 const sm=Math.pow(v.m/5,.25);/* a heavier block is a bigger block */
 S.box([wx(150),1.5*sm,0],[50*kx*sm,3*sm,2.4*sm],{c:"blue",dp:"block",role:30});
 if(v.F>0){const L=v.F*kk*kx,x1=wx(150)-25*kx*sm-.2;S.arrow([x1-L,1.5*sm,0],[x1,1.5*sm,0],"orange",{w:2.6});S.label([x1-L,1.5*sm,0],"F",{dx:-5,dy:4,a:"end",c:"orange",w:700})}
 if(f>0){const L=f*kk*kx,xr=wx(150)+25*kx*sm+.8;S.arrow([xr,.3,1.45],[xr-L,.3,1.45],"bad",{w:2.6});S.label([xr,.3,1.45],"f",{dx:8,dy:-12,a:"start",c:"bad",w:700})}
 const old=r.svg,gi=old.indexOf('<g transform="translate(0,104)">'),e=old.lastIndexOf("</svg>");
 return S.svg(`<g data-line="skip">${tx(4,12,"Level floor · g = 9.8 m/s²",{a:"start",c:"var(--mu)",w:700})}${tx(150,24,slide?"sliding":"not moving",{fs:10.5,w:700,c:slide?"var(--orange)":"var(--mu)"})}${gi<0?"":old.slice(gi,e).replace(/(<text x="[\d.]+" y=")([\d.]+)(" text-anchor="end"[^>]*>μₖN)/,(m,a,y,b)=>a+(+y>100?+y-19:y)+b).replace(/<text[^>]*>push F \(N\)<\/text>/,"").replace("friction f (N)","friction f (N) vs push F (N)")}</g>`)}catch(e){return ""}});
})();
