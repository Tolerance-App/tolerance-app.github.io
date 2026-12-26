/* ===== d3/demos-phys-motion.js: 3D pictures for Physics 1, "Describing motion" (see d3/kit.js) =====
   Same sliders, readouts and numbers as the 2D demos (K3.pic keeps them); only the picture changes.
   ph-vec                         a vector as a thick arrow lying on a floor grid, components dashed on the floor (ph-vecadd: flat, phys/demos-vectors.js)
   ph-pos/ph-vel/ph-acc/ph-suvat  a real cart on a rail with ground and shadow; the old graph is kept underneath
   ph-proj, ph-shadows, ph-proj-h a ball over a ground grid (cliff, wall, shadows); the flight lies across the screen
   ph-river                       a boat crossing a river seen from above at an angle, current streaks on the water
   Local helpers (could move to the kit): arr3 (thick 3D arrow), arc3 (arc on a plane). */
(function(){
if(typeof K3=="undefined"||typeof PH=="undefined")return;
const V=K3.v,deg=Math.PI/180,G=9.8;
const f1=PH.f1,num=PH.num,step=PH.step;
const fx=(x,d)=>f1(x,d==null?1:d).replace("-","−");
/* a real subscript: dy, not baseline-shift, 0.74 x the size (docs/LINE_STYLE.md "Lab notation standard"); rest = text after it, back on the line */
const SB=(b,x,fs,rest)=>{fs=fs||11;return b+`<tspan dy="${(fs*.28).toFixed(1)}" style="font-size:${(fs*.74).toFixed(1)}px">${x}</tspan>`+(rest?`<tspan dy="${(-fs*.28).toFixed(1)}">${rest}</tspan>`:"")};

/* thick arrow a→b: round shaft plus a cone head (line style: flat tints, part colour c) */
function arr3(S,a,b,c,r,op){op=op||{};const d=V.sub(b,a),L=V.len(d);if(L<1e-6)return;
 const hl=Math.min(L*.55,r*4.4),u=V.mul(d,1/L),m=V.sub(b,V.mul(u,hl)),mat={c,ew:op.ew||.9};if(op.role!=null)mat.role=op.role;   /* b400: op.role (fill tint) and op.ew (edge) draw a ghost arrow */
 if(L>hl+1e-6)S.cyl(a,m,r,mat,{n:op.n||10,caps:false});
 S.cyl(m,b,r*2.3,mat,{r2:0,n:op.n||10})}
/* arc of radius R from angle a0 to a1 (degrees) in a plane: p(angle)→point */
function arc3(S,fn,a0,a1,c,w){const n=Math.max(2,Math.ceil(Math.abs(a1-a0)/8)),P=[];for(let i=0;i<=n;i++)P.push(fn(a0+(a1-a0)*i/n));S.path(P,c,w||1.4)}
/* axes of the lesson's xy plane lying on the page, with a tick every `st` units (no floor, no grid) */
function axes3(S,xr,yr,st){S.line([xr[0],0,0],[xr[1],0,0],"mu",1.2);S.line([0,0,-yr[0]],[0,0,-yr[1]],"mu",1.2);
 const tk=.22;for(let k=Math.ceil(xr[0]/st)*st;k<=xr[1]+1e-9;k+=st)if(k)S.line([k,0,-tk],[k,0,tk],"mu",1);
 for(let k=Math.ceil(yr[0]/st)*st;k<=yr[1]+1e-9;k+=st)if(k)S.line([-tk,0,-k],[tk,0,-k],"mu",1)}

/* ---------------- vectors: ph-vec ---------------- */
/* world: x right, vector-y goes away from the viewer along −z, so the lesson's xy plane lies on the page */
K3.pic("ph-vec",(v)=>{
 /* b400: the components are the vector's shadows on the two axes (a thick orange line on each axis, a dashed drop line from the
    tip square onto each axis). Play (hidden time t, 0 to 6 s) turns the vector once round from the set angle, the same angle
    as VTH in phys/demos-vectors.js, so the bands grow, shrink and change side as the tip crosses an axis. */
 const t=+v.t||0,th=t>0&&t<6?(v.th+60*t)%360:v.th%360;   /* 360° is the same direction as 0°: no arc */
 const A=v.A,ax0=A*Math.cos(th*deg),ax=Math.abs(ax0)<1e-9?0:ax0,ay0=A*Math.sin(th*deg),ay=Math.abs(ay0)<1e-9?0:ay0,s=10.2;/* sin(360°) is 1e-16, not 0: clamp it so the label sits on the right side */
 const S=K3.scene({W:300,H:224,s,at:[0,0,-.4],yaw:-6,pitch:58,d:0,cy:112,line:true});
 axes3(S,[-14,14],[-10,10],2);
 S.label([14,0,0],"+x",{dx:-8,dy:-8,c:"mu",fs:10,a:"end"});S.label([0,0,-10],"+y",{dx:14,dy:3,c:"mu",fs:10,a:"start"});
 if(A>0){const h=.25,SH={zb:-1e3};   /* on the floor, under everything: painted first */
  /* shadows: a thick orange line lying on each axis, x on the x axis, y on the y axis */
  if(Math.abs(ax)>.05)S.line([0,.01,0],[ax,.01,0],"orange",5,null,SH);
  if(Math.abs(ay)>.05)S.line([0,.01,0],[0,.01,-ay],"orange",5,null,SH);
  if(th>12)arc3(S,a=>[2.6*Math.cos(a*deg),.03,-2.6*Math.sin(a*deg)],0,Math.min(th,240),"mu",1.4);/* a small arc, never a closed ring */
  if(th>12){const am=Math.min(th,240)/2*deg;S.label([3.3*Math.cos(am),0,-3.3*Math.sin(am)],"θ",{dx:4,dy:4,c:"mu",fs:11,w:700})}
  /* drop lines from the tip square onto each axis (reading aids) */
  if(Math.abs(ay)>.05)S.line([ax,h,-ay],[ax,.02,0],"mu",1,"3 3");
  if(Math.abs(ax)>.05)S.line([ax,h,-ay],[0,.02,-ay],"mu",1,"3 3");
  arr3(S,[0,h,0],[ax,h,-ay],"blue",h);
  S.dot([0,h,0],3,"blue",{top:false});
  const ux=Math.cos(th*deg),uy=Math.sin(th*deg);
  S.label([ax,h,-ay],"A",{dx:ux*13,dy:-uy*7+4,c:"blue",fs:12,w:700});
  if(Math.abs(ax)>.4)S.label([ax/2,0,0],SB("A","x",10.5," = "+fx(ax,2)),{dy:ay>=0?17:-10,c:"orange",fs:10.5,w:700,mono:1});
  if(Math.abs(ay)>.4)S.label([0,0,-ay/2],SB("A","y",10.5," = "+fx(ay,2)),{dx:ax>=0?-9:9,dy:4,a:ax>=0?"end":"start",c:"orange",fs:10.5,w:700,mono:1})}
 return S.svg()});
try{K3.NEW["ph-vec"].joints="none: one free vector arrow drawn from the origin; the model has no supports or loads"}catch(e){}

/* ---------------- vector addition: ph-vecadd ---------------- */
/* b402: no 3D picture any more. Adding two vectors is a flat x-y figure; it is drawn face-on in phys/demos-vectors.js (vadd)
   and that picture is the lab's only one. v402.js takes the id out of LINE330 (v330.js), so the 3D line checks skip it. */

/* helper (could move to the kit): label at world point p, put at the free spot among 16 offsets around it.
   segs = world segments to keep clear of, used = earlier label boxes; returns the box so later labels avoid it */
function freeLab(S,p,txt,segs,used,op,wpx,H){H=H||226;const q=S.P(p),w=(wpx||txt.length*6.3)/2+5,hh=10,CAP=6,
 SG=segs.map(g=>{const a=S.P(g[0]),b=S.P(g[1]);return [a,b,Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1]),Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/9))]});
 const dseg=(cx,cy,g)=>{if(g[2]>cx+w+CAP||g[3]<cx-w-CAP||g[4]>cy+hh+CAP||g[5]<cy-hh-CAP)return CAP;let m=1e9;const n=g[6];
  for(let i=0;i<=n;i++){const x=g[0][0]+(g[1][0]-g[0][0])*i/n,y=g[0][1]+(g[1][1]-g[0][1])*i/n,
   dx=Math.max(Math.abs(x-cx)-w,0),dy=Math.max(Math.abs(y-cy)-hh,0);m=Math.min(m,Math.hypot(dx,dy))}return m};
 let best=null;
 const pass=(rads,na)=>{for(const rad of rads)for(let k=0;k<na;k++){const an=k*2*Math.PI/na,ox=Math.cos(an)*(rad+w*.6),oy=-Math.sin(an)*rad,cx=q[0]+ox,cy=q[1]+oy;
  if(cx-w<4||cx+w>296||cy-hh<14||cy+hh>H-8)continue;
  let sc=CAP;for(let i=0;i<SG.length&&sc>-1e8;i++)sc=Math.min(sc,dseg(cx,cy,SG[i]));
  used.forEach(u=>{const ex=Math.max(Math.abs(cx-u[0])-w-u[2],0),ey=Math.max(Math.abs(cy-u[1])-hh-7,0);sc=Math.min(sc,Math.hypot(ex,ey))});
  const tot=(sc>=2.5?sc*10:sc*50-60)-rad*.12;if(!best||tot>best.tot)best={sc,tot,ox,oy,cx,cy}}};
 pass([13,20,28,38,50,64,80,100],24);
 if(!best||best.sc<2.5)pass([24,34,44,56,72,90,110,130],36);
 if(!best||best.sc<2.5){const r3=[];for(let r=18;r<=170;r+=8)r3.push(r);pass(r3,60)}
 if(!best)return;used.push([best.cx,best.cy,w]);
 S.label(p,txt,Object.assign({dx:best.ox,dy:best.oy+4,a:"middle"},op))}
/* ---------------- cart on a rail: ph-pos, ph-vel, ph-acc, ph-suvat ---------------- */
const niceR=(lo,hi,minSpan)=>{if(Math.abs(lo)<1e-9)lo=0;if(Math.abs(hi)<1e-9)hi=0;const sp=hi-lo;if(hi)hi+=sp*.06;if(lo)lo-=sp*.06;if(hi-lo<minSpan){const m=(hi+lo)/2;lo=m-minSpan/2;hi=m+minSpan/2}const s=step(hi-lo,4);return [Math.floor(lo/s-1e-9)*s,Math.ceil(hi/s+1e-9)*s,s]};
function cartPic(id){K3.pic(id,(v,r)=>{
 const TT=6,x0=v.x0||0,v0=v.v0,a=v.a,t=v.t,c=PH.mode()=="c",X=q=>x0+v0*q+a*q*q/2,Vv=q=>v0+a*q;
 const old=r.svg,i0=old.indexOf('<g transform="translate(0,82)">'),i1=old.lastIndexOf("</svg>");if(i0<0)return "";
 const graph=old.slice(i0,i1),ts=a?-v0/a:-1;
 let lo=Math.min(x0,X(TT)),hi=Math.max(x0,X(TT));if(ts>0&&ts<TT){lo=Math.min(lo,X(ts));hi=Math.max(hi,X(ts))}
 lo=Math.min(lo,0);hi=Math.max(hi,0);const [s0,s1,ss]=niceR(lo,hi,10),U=10,W=q=>((24+(q-s0)/(s1-s0)*252)-150)/U;   /* x metres → world (1 unit = 10 px) */
 const S=K3.scene({W:300,H:262,s:U,at:[0,0,0],yaw:-5,pitch:15,d:0,cy:58,line:true,nt:true});
 const wx=W(X(t));
 /* line style: an iron track bed with two steel rails on it; a blue cart whose rubber wheels sit on the rails */
 S.box([0,-.2,0],[28.6,.3,1.9],{c:"iron",ew:.9,zb:-300});
 S.box([0,0,.6],[28.6,.1,.2],{c:"steel",ds:"contact:cart",ew:.9,zb:-200});S.box([0,0,-.6],[28.6,.1,.2],{c:"steel",ds:"contact:cart",ew:.9,zb:-200});
 for(let k=Math.ceil(s0/ss-1e-9)*ss;k<=s1+1e-9;k+=ss){const px=W(k),z=Math.abs(k)<1e-9;
  S.poly([[px-.08,-.045,-.85],[px+.08,-.045,-.85],[px+.08,-.045,.85],[px-.08,-.045,.85]],{c:z?"orange":"steel",role:z?38:30,zb:-250});
  S.label([px,-.35,.95],num(k),{dy:9,c:z?"orange":"mu",fs:9.5,mono:1,w:z?700:400})}
 /* strobe: a mark on the track every 0.5 s */
 for(let q=0;q<t-1e-9;q+=.5)S.cyl([W(X(q)),0,0],[W(X(q)),.06,0],.3,{c:"mu",role:30,zb:-100},{n:8});
 /* cart: body, roof, four rubber wheels resting on the rails */
 S.box([wx,.8,0],[2.7,.7,.92],{c:"blue",dp:"cart"});S.box([wx+.25,1.35,0],[1.3,.4,.8],{c:"alu",dp:"cart"});
 [-.85,.85].forEach(d=>[-.6,.6].forEach(z=>S.cyl([wx+d,.43,z-.09],[wx+d,.43,z+.09],.38,{c:"rubber",dp:"cart",ew:.9},{n:14})));
 /* velocity and acceleration arrows above the cart */
 const arrow=(len,y,col,txt)=>{if(Math.abs(len)<=3)return;len=Math.sign(len)*Math.max(Math.abs(len),40);   /* b399: the letter goes past the arrow as drawn (b392 draws at least 39 px) */
  const px=wx*U+150,tip=Math.max(8,Math.min(292,px+len)),d=tip>px?1:-1,room=d>0?296-tip:tip-4,q=tip-150;
  S.arrow([wx,y,0],[q/U,y,0],col,{w:2.2});
  S.label([q/U,y,0],txt,room>=12?{dx:d*7,dy:4,a:d>0?"start":"end",c:col,w:700}:{dx:-d*(Math.abs(len)+8),dy:4,a:d>0?"end":"start",c:col,w:700})};
 arrow(Vv(t)*7,2.7,"blue","v");arrow(a*14,3.7,"orange","a");
 S.label([-14,2.4,0],"Track",{a:"start",c:"mu",fs:10,w:700,dy:-34,dx:0});
 S.label([14.2,2.4,0],c?"x(t) = x₀ + v₀t + ½at²":"position x in m",{a:"end",c:"mu",fs:10,dy:-34});
 return S.svg(`<g data-line="skip">${graph}</g>`)})}
["ph-pos","ph-vel","ph-acc","ph-suvat"].forEach(cartPic);

/* ---------------- projectiles: ph-proj, ph-shadows, ph-proj-h ---------------- */
function projPic(id){K3.pic(id,(v)=>{
 const drop=id=="ph-proj-h",sh=id=="ph-shadows",gh=id=="ph-proj"&&+v.gh,hasH=v.h0!=null;
 const th=drop?0:v.th,vx=v.v0*Math.cos(th*deg),vy=v.v0*Math.sin(th*deg),h0=hasH?v.h0:0,tf=Math.max(.05,(vy+Math.sqrt(vy*vy+2*G*h0))/G);
 const t=v.t*tf,X=q=>vx*q,Y=q=>h0+vy*q-G*q*q/2,R=X(tf),tp=Math.max(0,vy/G),H=Y(tp);
 let xm=Math.max(R,8),ym=Math.max(H,5);
 const gv=gh?{vx:v.v0*Math.cos((90-th)*deg),vy:v.v0*Math.sin((90-th)*deg)}:null;
 if(gv){const tg=2*gv.vy/G;xm=Math.max(xm,gv.vx*tg);ym=Math.max(ym,gv.vy*gv.vy/(2*G))}
 if(sh){xm=Math.max(v.v0*v.v0/G,8);ym=Math.max(v.v0*v.v0/(2*G),5)}
 if(drop){xm=Math.max(xm,36);ym=Math.max(ym,42)}/* tower demo: a fixed 36 m by 42 m frame (until the range outgrows it), so 20 m and 40 m towers differ on screen */
 ym=Math.max(ym,xm*.2);
 const cliff=h0>0,pad=Math.max(xm*.11,1.5),zh=Math.max(xm*.2,2.5),st=step(xm,4);
 const s=Math.min(212/(xm*.93+pad+zh*.37),172/(ym*.91+2*zh*.41),drop?158/ym:1e9);
 /* b350: the dropped ball starts at the top (Y = ym); centred at .4 ym the frame ended at about .93 ym and cut it in half.
    Now about 82 px above the centre for the ball and its arrow and 74 px below for the ground and its numbers. */
 const S=K3.scene({W:300,H:200,s,at:[(xm-pad)/2+xm*.03,ym*(drop?.47:.4),0],yaw:0,pitch:0,d:0,cy:100,line:true,nt:true,lock:true});   /* day-spin: locked, a flat x-y graph of the flight (face-on, axes with ticks): turned it only foreshortens the axes and piles the tick numbers */
 const rb=7/s;
 /* ground: one thin line with ticks (no floor, no grid), at the height where the ball (centre Y=0) rests on it;
    a cliff or a wall is a hatched profile, drawn as lines */
 const gy=-rb,segs=[],seg=(p,q)=>segs.push([p,q]),used=[];
 const gx1=Math.ceil(xm/st)*st,cx0=-rb*1.3,hat=(xa,xb,y0,y1)=>{if(S.ex){S.box([(xa+xb)/2,(y0+y1)/2,-.02],[xb-xa,y1-y0,.01],{c:"iron",ew:0,zb:-300,world:"fixed",nw:1});return}   /* new drawing: the hatch's area in the world tone (review 5; no word in a flat graph) */const g=12/s,W=xb-xa,H=y1-y0;
  for(let c=-H+g/2;c<W;c+=g){const u0=Math.max(0,c),u1=Math.min(W,c+H);if(u1-u0>1e-6)S.line([xa+u0,y0+u0-c,0],[xa+u1,y0+u1-c,0],"mu",.8)}};
 S.line([cliff?cx0-pad:-pad,gy,0],[gx1,gy,0],"mu",1.4);seg([-pad,gy,0],[gx1,gy,0]);
 for(let k=0;k<=xm+1e-9;k+=st){S.line([k,gy,0],[k,gy-.08*pad,0],"mu",1);if(!((sh||t<tf-1e-6&&vy-G*t<-.3)&&Math.abs(k-X(t))*s<13)){S.label([k,gy,0],num(k),{dy:15,c:"mu",fs:9,mono:1});const tp_=S.P([k,gy,0]);used.push([tp_[0],tp_[1]+11,num(k).length*3.4+2])}}
 if(cliff){const ct=h0+gy;S.path([[cx0-pad,gy,0],[cx0-pad,ct,0],[cx0,ct,0],[cx0,gy,0]],"mu",1.4);hat(cx0-pad,cx0,gy,ct);[0,.33,.66,1].forEach(f=>seg([cx0-pad*f,gy,0],[cx0-pad*f,ct,0]))}
 const wr=-pad*.55+rb*.4,wt=ym*1.04;
 if(sh){S.path([[wr,gy,0],[wr,wt,0]],"mu",1.4);hat(wr-pad*.35,wr,gy,wt);S.line([wr-pad*.35,gy,0],[wr-pad*.35,wt,0],"mu",1.4);[0,.33,.66,1].forEach(f=>seg([wr-pad*.35*f,gy,0],[wr-pad*.35*f,wt,0]))}
 /* flight path: whole, then travelled */
 const path=(a,b,n,fx_,fy_)=>{const P=[];for(let i=0;i<=n;i++){const q=a+(b-a)*i/n;P.push([fx_(q),fy_(q),0])}return P};
 const keep=P=>{for(let i=0;i<P.length-1;i++)seg(P[i],P[i+1])};
 let gvl=null;
 if(gv){const tg=2*gv.vy/G,P=path(0,tg,40,q=>gv.vx*q,q=>gv.vy*q-G*q*q/2);S.path(P,"orange",1.8,"5 4");keep(P.filter((_,i)=>i%2==0));
  const tm=tg*.5;gvl=[[gv.vx*tm,gv.vy*tm-G*tm*tm/2,0],(90-th)+"°"]}
 S.line([0,gy,0],[R,gy,0],"mu",2.4,"1 5");
 const FP=path(0,tf,48,X,Y);S.path(FP,"mu",1.5,"4 4");keep(FP.filter((_,i)=>i%2==0));
 if(t>0)S.path(path(0,t,36,X,Y),"blue",2.6);
 const dt=tf/12,bx=X(t),by=Math.max(0,Y(t));
 seg([bx,by,0],[bx,gy,0]);seg([bx-rb*1.3,by,0],[bx+rb*1.3,by,0]);seg([bx,by-rb*1.3,0],[bx,by+rb*1.3,0]);if(tp>0&&tp<tf)seg([X(tp),H,0],[X(tp),gy,0]);
 /* velocity components from the ball */
 const vyn=vy-G*t,k=3.2/s,ar=[],aL=u=>Math.sign(u)*Math.max(Math.abs(u)*k,42/s+rb);   /* b392: never shorter than the arrow standard draws it (40 px of arrow clear of the ball), so the labels are placed off the drawn arrow */
 if(t<tf-1e-6){if(Math.abs(vx)>.3){ar.push([[bx,by,0],[bx+aL(vx),by,0],"x"]);seg([bx,by,0],[bx+aL(vx),by,0])}
  if(Math.abs(vyn)>.3){ar.push([[bx,by,0],[bx,by+aL(vyn),0],"y"]);seg([bx,by,0],[bx,by+aL(vyn),0])}}
 let thl=null;
 if(th>4&&!drop){const Rr=Math.max(xm*.1,1.6),ap=a=>[Rr*Math.cos(a*deg),h0+Rr*Math.sin(a*deg),0];arc3(S,ap,0,th,"mu",1.4);for(let a=0;a<th;a+=Math.max(4,th/6))seg(ap(a),ap(Math.min(th,a+Math.max(4,th/6))));
  const am=th/2*deg;thl=[(Rr)*Math.cos(am),h0+Rr*Math.sin(am),0]}
 /* strobe dots */
 for(let q=0;q<t-1e-9;q+=dt){S.dot([X(q),Y(q),0],2.3,"mu",{top:false});
  if(sh)S.dot([X(q),gy,0],2.3,"orange",{top:false})}
 /* the line to the ground */
 if(by>rb*1.5)S.line([bx,by,0],[bx,gy,0],"mu",1,"2 3");
 if(sh){S.line([bx,by,0],[wr,by,0],"orange",1,"2 3");S.line([bx,gy,0],[bx,by,0],"orange",1,"2 3");
  S.dot([wr,by,0],4.4,"orange");S.dot([bx,gy,0],4.4,"orange");
  seg([bx,by,0],[wr,by,0])}
 if(thl)freeLab(S,thl,"θ",segs,used,{c:"mu",fs:12,w:700},14);
 if(gvl)freeLab(S,gvl[0],gvl[1],segs,used,{c:"orange",fs:10.5,w:700},26);
 /* the dropped ball (ph-proj-h) is a ring: a mark, not a second solid */
 if(drop){const dby=by,ring=[];for(let i=0;i<=20;i++){const a2=i/20*2*Math.PI;ring.push([rb*.2+rb*Math.cos(a2),dby+rb*Math.sin(a2),0])}
  S.path(ring,"mu",1.8);S.line([rb*.2,dby,0],[bx,dby,0],"mu",1,"3 3");seg([rb*.2,dby,0],[bx,dby,0]);
  for(let q=0;q<t-1e-9;q+=dt)S.dot([rb*.2,Y(q),0],2,"mu",{top:false})}
 S.sphere([bx,by,0],rb,{c:"blue",ew:.9},12);
 /* labels of the two shadows come after the arrows and their labels, so they pick a spot clear of v_x, v_y and the tick numbers */
 ar.forEach(([p,q,w])=>{S.arrow(p,q,"ok",{w:2.2});
  if(w=="x")freeLab(S,q,SB("v","x"),segs,used,{c:"ok",fs:11,w:700},12);else freeLab(S,q,SB("v","y"),segs,used,{c:"ok",fs:11,w:700},22)});
 if(tp>0&&tp<tf)S.line([X(tp),H,0],[X(tp),gy,0],"mu",1,"2 4");
 /* the two shadow dots are named in a key at the top, not with leaders that cross the axis and its numbers */
 return S.svg(sh?`<g data-line="skip"><circle cx="134" cy="9" r="3.6" style="fill:var(--orange);stroke:none"/><text x="141" y="12.5" style="font-size:10px;font-weight:700;fill:var(--orange);stroke:none">wall shadow</text><circle cx="208" cy="9" r="3.6" style="fill:var(--orange);stroke:none"/><text x="215" y="12.5" style="font-size:10px;font-weight:700;fill:var(--orange);stroke:none">ground shadow</text></g>`:"")})}
["ph-proj","ph-shadows","ph-proj-h"].forEach(projPic);
try{K3.NEW["ph-proj-h"].joints="none: one free ball in flight; the dropped ball is a ring mark and the model has no supports"}catch(e){}
try{K3.NEW["ph-proj"].joints="none: one free ball in flight; the ground is drawn as a line only"}catch(e){}
try{K3.NEW["ph-shadows"].joints="none: one free ball in flight; ground and wall are drawn as lines only"}catch(e){}

/* ---------------- river: ph-river ---------------- */
/* line style: no banks as blocks and no water fill; each bank is one hatched edge line, the water is blue streaks,
   the boat is one steel hull with an alu cabin (the cabin rests on the hull), the three velocities are flat arrows */
K3.pic("ph-river",(v)=>{
 const Wd=60,ph=v.ph*deg,ax=v.vb*Math.sin(ph)+v.u,ay=v.vb*Math.cos(ph),tc=Wd/ay,t=v.t*tc,drift=ax*tc;
/* b397: s 2.15 -> 1.9 and H 226 -> 248 so the plan-to-scale river (taller on screen) leaves room for the arrows and labels */
 const bank=14,s=1.9,mx=25,xmin=-42,xmax=92;/* fixed scale and frame: banks never tilt or move; a drift past the frame is cut off and hinted */
 const qlim=ax>1e-9?xmax/ax:ax<-1e-9?xmin/ax:1e9,qe=Math.min(tc,qlim),over=qlim<tc-1e-9;
 /* b397: plan to scale (planometric): the 50° view squeezed the river's width to 0.77, so the track sloped 1.74 instead of
    drift/width = 1.33. Every ground-plane z is stretched by 1/sin 50° before the camera, so the plan reads true; heights stay. */
 const S0=K3.scene({W:300,H:248,s,at:[mx,0,-4],yaw:0,pitch:50,d:0,cy:135,line:true,nt:true}),zk=1/Math.sin(50*deg),st=p=>[p[0],p[1],p[2]*zk],
  S=Object.assign(Object.create(S0),{line:(a,b,...r)=>S0.line(st(a),st(b),...r),arrow:(a,b,...r)=>S0.arrow(st(a),st(b),...r),P:p=>S0.P(st(p)),label:(p,...r)=>S0.label(st(p),...r)});
 const hx=170/s,XA=mx-hx,XB=mx+hx,zs=Wd/2,zf=-Wd/2,segs=[],seg=(a,b)=>segs.push([a,b]),used=[];
 /* banks: an edge line with hatch ticks on the land side */
 const tk=7/s,gap=13/s;
 [[zs,1],[zf,-1]].forEach(([z,sg])=>{S.line([XA,0,z],[XB,0,z],"mu",1.4);seg([XA,0,z],[XB,0,z]);seg([XA,0,z+sg*tk*.8/zk],[XB,0,z+sg*tk*.8/zk]);seg([XA,0,z+sg*tk*1.6/zk],[XB,0,z+sg*tk*1.6/zk]);
  if(!S.ex||K3.GROUNDMARK)for(let x=XA+gap/2;x<XB;x+=gap)S.line([x,0,z],[x+tk,0,z+sg*tk*1.6/zk],"mu",.8);
 else{const d=tk*1.6/zk,hy=6/s;S0.box(st([(XA+XB)/2,-hy/2,z+sg*d/2]),[XB-XA,hy,d*zk],{c:"iron",ew:.9,zb:-200,world:"ground",mf:"+y"})}});   /* new drawing: the tick band becomes a thin land slab (world part): the tick line's length, the ticks' depth, 6 px thick *//* b397: hatch ticks keep their drawn length (z is stretched) */
 /* current: flat streaks along the flow */
 if(v.u>0)for(let r=0;r<4;r++)for(let c=0;c<4;c++){const z=zf+Wd*(r+.5)/4,x=XA+(2*hx)*(c+.15+(r%2)*.22)/4.2,L=(28+v.u*3)/s,bq=Math.min(t,qlim),hb=30/s;if(Math.abs(z-(zs-ay*bq))<hb&&x<ax*bq+hb&&x+L>ax*bq-hb)continue;   /* b392: no streak under the boat (it would show as a head with no tail) */
  S.arrow([x,0,z],[x+L,0,z],"blue",{tick:1,behind:"hide"});seg([x,0,z],[x+L,0,z])}
 /* the boat's track over the ground: whole crossing, then so far */
 const B=q=>[ax*q,0,zs-ay*q];const tcd=Math.min(t,qlim);
 /* the track is cut where the hull sits on it (rule 12): it carries on past the boat */
 const gq=(46/s*.62)/(Math.hypot(ax,ay)||1),tq=tcd;
 const dsh=(a,b)=>{if(b>a+1e-9){S.line(B(a),B(b),"mu",1.5,"4 4");seg(B(a),B(b))}};
 dsh(0,tq-gq);dsh(tq+gq,qe);
 if(tq-gq>0)S.line(B(0),B(tq-gq),"ok",2.6);
 /* hull, pointing along the heading (through the water) */
 const bp=B(tcd),dx=Math.sin(ph),dz=-Math.cos(ph),Lb=46/s;
 const hull=[[1,0],[.45,.36],[-1,.36],[-1,-.36],[.45,-.36]].map(([a,b])=>[Lb*.5*(a*dx-b*dz*1.0),Lb*.5*(a*dz+b*dx)]);
 S.extrude(hull.map(([a,b])=>[a,b*zk]),Lb*.2,{c:"steel",dp:"hull",ew:.9,tf:K3.tf([bp[0],.1*Lb,bp[2]*zk],90,0,0)});
 const cab=[[.1,0],[-.1,.2],[-.75,.2],[-.75,-.2],[-.1,-.2]].map(([a,b])=>[Lb*.5*(a*dx-b*dz),Lb*.5*(a*dz+b*dx)]);
 S.extrude(cab.map(([a,b])=>[a,b*zk]),Lb*.2,{c:"alu",ds:"contact:hull",ew:.9,tf:K3.tf([bp[0],.3*Lb,bp[2]*zk],90,0,0)});
 /* arrows: boat through the water (blue), water (orange), over the ground (green) */
 /* b399: one scale for the three (a vector triangle stays a triangle), b392's 12 px per m/s at most, smaller when the sum or the
    boat's own arrow would leave the frame (all sliders high put the boat at the right edge and the arrows ran 40 px past it) */
 const top=.45*Lb+.2,P0=[bp[0],top,bp[2]],p0=S.P(P0),kfit=w=>{const q=S.P(V.add(P0,w)),dx=q[0]-p0[0],dy=q[1]-p0[1];
  return Math.min(dx>0?(296-p0[0])/dx:dx<0?(p0[0]-4)/-dx:1e9,dy<0?(p0[1]-20)/-dy:dy>0?(244-p0[1])/dy:1e9)};
 const k=Math.max(0,Math.min(12/s,kfit([v.vb*Math.sin(ph),0,-v.vb*Math.cos(ph)]),kfit([ax,0,-ay]))),Vb=[v.vb*Math.sin(ph)*k,0,-v.vb*Math.cos(ph)*k],Uw=[v.u*k,0,0],Vg=[ax*k,0,-ay*k],T=V.add(P0,Vb);
 S.arrow(P0,T,"blue",{exact:1});seg(P0,T);   /* b392: a vector triangle: both ends are geometry (exact) */
 if(v.u>0){S.arrow(T,V.add(T,Uw),"orange",{exact:1});seg(T,V.add(T,Uw))}
 S.arrow(P0,V.add(P0,Vg),"ok",{exact:1});seg(P0,V.add(P0,Vg));
 [[-1,-.6],[-1,.6],[1,0]].forEach(([a,b])=>seg([bp[0]+Lb*.5*(a*dx-b*dz),0,bp[2]+Lb*.5*(a*dz+b*dx)],[bp[0],0,bp[2]]));
 S.line([mx+112/s,0,zs],[mx+112/s,0,zf],"mu",1.2,"3 3");seg([mx+112/s,0,zs],[mx+112/s,0,zf]);
 const dimLab=()=>freeLab(S,[mx+112/s,0,0],"60 m",segs,used,{c:"mu",fs:10,mono:1,w:700},28,248);/* named last, at the free spot beside the dimension line */
 freeLab(S,[mx+120/s,0,zf-bank*.3],"far bank",segs,used,{c:"mu",fs:10},44,248);
 freeLab(S,[mx+120/s,0,zs+bank*.3],"start bank",segs,used,{c:"mu",fs:10},56,248);
 dimLab();
 const leg=`<text x="4" y="12" style="font-size:9.5px;fill:var(--mu);stroke:none"><tspan style="fill:var(--blue)">blue: boat through water</tspan> · <tspan style="fill:var(--orange)">orange: water</tspan> · <tspan style="fill:var(--ok)">green: sum</tspan></text>`;
 if(over)freeLab(S,B(qlim),ax>0?"drift → off the picture":"← drift off the picture",segs,used,{c:"orange",fs:9.5,w:700},116,248);
 return S.svg(leg)});
try{K3.NEW["ph-river"].joints="none: the cabin rests on the hull; the river has no supports or loads in the model"}catch(e){}
})();
