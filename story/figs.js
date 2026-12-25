/* ===== story/figs.js (b394): the drawn diagrams for "The story behind it" (story/story.js) =====
   Every picture is an SVG string built by code on one grid: 354 units wide (1 unit = 1 CSS px on a 390 px phone),
   labels 12 px Inter, numbers 11.5 px JetBrains Mono, three stroke weights (hair 1, ink 1.5, accent 2.25).
   Colours come from the classes in story/story.js (css394): ink, hairline, material tones (steel, brass, rock, ice),
   blue for the quantity being followed and orange for the key point. Nothing here animates.
   Curves are computed from the same formulas as the labs (see docs/SHOWPIECE_STUDIES.md → b394 derivations). */
const FIG394=(()=>{
const f=v=>String(Math.round(v*10)/10);
const S=(h,b,alt)=>`<svg class="f394" viewBox="0 0 354 ${h}" role="img" aria-label="${alt}">${b}</svg>`;
const L=(x1,y1,x2,y2,c)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${c||"k"}"/>`;
const P=(d,c)=>`<path d="${d}" class="${c||"k"}"/>`;
const PL=(p,c,z)=>P("M"+p.map(q=>f(q[0])+" "+f(q[1])).join("L")+(z?"Z":""),c);
const C=(x,y,r,c)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" class="${c||"k"}"/>`;
const R=(x,y,w,h,c,rx)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx||0}" class="${c||"k"}"/>`;
const T=(x,y,s,c,a)=>`<text x="${f(x)}" y="${f(y)}" class="${c||""}" text-anchor="${a||"start"}">${s}</text>`;
const N=s=>`<tspan class="n">${s}</tspan>`;
const fc=c=>c=="k2"?"fk2":"f"+c[0];
/* arrow with a slim solid head; hl = head length */
const A=(x1,y1,x2,y2,c,hl)=>{c=c||"k";const d=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/d,uy=(y2-y1)/d,h=hl||8.5,w=h*.38,bx=x2-ux*h,by=y2-uy*h;
 return L(x1,y1,bx+ux,by+uy,c)+`<path d="M${f(x2)} ${f(y2)}L${f(bx-uy*w)} ${f(by+ux*w)}L${f(bx+uy*w)} ${f(by-ux*w)}Z" class="${fc(c)}"/>`};
const HEAD=(x,y,ang,c,h)=>{h=h||8.5;const ux=Math.cos(ang),uy=Math.sin(ang),w=h*.38,bx=x-ux*h,by=y-uy*h;
 return `<path d="M${f(x)} ${f(y)}L${f(bx-uy*w)} ${f(by+ux*w)}L${f(bx+uy*w)} ${f(by-ux*w)}Z" class="${fc(c||"k")}"/>`};
const TICK=(x,y,c)=>L(x,y,x,y+4,c||"h");
/* a coil spring seen from the side: ys = the height of every half turn, top to bottom; far halves are dimmer */
const SPRING=(xc,ys,amp)=>{let back="",front="";const n=ys.length-1;
 for(let i=0;i<n;i++){const p=[];for(let j=0;j<=8;j++){const u=j/8;p.push([xc-amp*Math.cos(Math.PI*(i+u)),ys[i]+(ys[i+1]-ys[i])*u])}
  if(i%2)back+=PL(p,"sb");else front+=PL(p,"sl")}return back+front};
/* closed coils: a neat stack, one line per turn */
const STACK=(xc,yb,turns,amp)=>{const h=Math.max(2.4,turns*1.7);let s=G(R(xc-amp,yb-h,2*amp,h,"st",1.2),"sv");
 for(let y=yb-1.7;y>yb-h+.6;y-=1.7)s+=L(xc-amp+1.5,y,xc+amp-1.5,y,"sh");return s};
/* shaded fills: gradients live once per sheet (story.js, .df394); the class colour is the fallback */
const G=(el,id)=>el.replace("/>",` style="fill:url(#g394${id}) var(--${id.slice(0,2)}F,gray)"/>`);
const BALL=(x,y,r,m)=>G(C(x,y,r,m),m);

/* ---------- x-drop: an ideal spring (mass m, stiffness k) with a weight M on its end ----------
   s = share of the spring's mass above a point (0 at the top, 1 at the weight).
   Hanging: x(s) = (g/k)(M s + m(s − s²/2)) below the top. Collapse: the stack carries all the momentum,
   (m/k)[(M+m)s²/2 − m s³/3] = (M+m)t²/2, so the front reaches s at t(s) and the weight (s = 1) at
   t = √((m/k)(M+m/3)/(M+m)). */
const DR={M:.3,m:.3,k:8,g:9.81};
const dX=s=>DR.g/DR.k*(DR.M*s+DR.m*(s-s*s/2));
const dT=s=>Math.sqrt(DR.m/DR.k*(s*s-2*DR.m/(3*(DR.M+DR.m))*s*s*s));
const dS=t=>{let a=0,b=1;for(let i=0;i<40;i++){const c=(a+b)/2;dT(c)<t?a=c:b=c}return (a+b)/2};
const TW=dT(1),LEN=dX(1);

function drop1(){let s="";const n=18,y0=30,y1=132;
 [92,262].forEach((x,i)=>{
  s+=i?R(x-40,22,80,8,"h da",2):G(R(x-40,22,80,8,"st",2),"sv");
  const ys=[];for(let j=0;j<=n;j++)ys.push(y0+(y1-y0)*dX(j/n)/LEN);
  s+=SPRING(x,ys,12)+G(R(x-30,y1,60,34,"br",3),"br");
  s+=A(x+22,y1,x+22,y1-44,"b")+A(x,y1+34,x,y1+78,"b");
  s+=T(x+32,y1-30,"spring","tb")+T(x+32,y1-15,"2.94 N","n")+T(x+10,y1+58,"gravity","tb")+T(x+10,y1+73,"2.94 N","n");
  s+=T(x,246,i?"Just after letting go":"Hanging","",'middle');
  if(i)s+=T(x+50,18,"let go","to","start")});
 return S(252,s,"The weight hanging, and just after the top of the spring is let go. In both, the spring pulls up with 2.94 N and gravity pulls down with 2.94 N.")}

function drop2(){let s="";const n=28,amp=13,y0=30,sc=188/LEN,yw=y0+188,ts=[0,.05,.1,TW],xs=[50,134,218,302];
 s+=L(16,yw,338,yw,"h da");
 ts.forEach((t,i)=>{const x=xs[i],sf=i==3?1:dS(t),yf=y0+sc*dX(sf),ys=[],no=2*Math.round((1-sf)*n/2);
  for(let j=0;j<=no;j++)ys.push(y0+sc*dX(sf+(1-sf)*j/no));
  if(no)s+=SPRING(x,ys,amp);
  s+=G(R(x-21,yw,42,26,"br",3),"br");
  if(i)s+=STACK(x,yf,sf*n/2,amp)+L(x-24,yf,x+24,yf,"o");
  s+=T(x,yw+48,i==3?"0.158 s":i?t.toFixed(2)+" s":"0 s","n","middle")});
 s+=T(xs[1]+30,y0+sc*dX(dS(.05))+4,"front","to")+T(xs[0]+20,y0+4,"let go","d");
 return S(284,s,"The spring at 0, 0.05, 0.10 and 0.158 seconds after the top is let go. The closed coils form a stack whose lower edge, the front, moves down. The weight stays on one level until the front reaches it.")}

function drop3(){let s="";const X=t=>64+264*t/.22,Y=d=>44+170*d/.7,cm0=(DR.M*LEN+DR.m*DR.g/DR.k*(DR.M/2+DR.m/3))/(DR.M+DR.m);
 const top=[],cm=[];for(let j=0;j<=60;j++){const q=j/60;top.push([X(dT(q)),Y(dX(q))])}
 for(let j=0;j<=44;j++){const t=.22*j/44;cm.push([X(t),Y(cm0+DR.g*t*t/2)])}
 s+=L(64,Y(0),64,222,"h")+L(64,222,328,222,"h")+L(60,Y(0),64,Y(0),"h")+L(60,Y(LEN),64,Y(LEN),"h")+T(14,20,"distance below the hand","d");[0,.1,.2].forEach(t=>{s+=TICK(X(t),222)+T(X(t),240,t?t.toFixed(1)+(t>.15?" s":""):"0","n d","middle")});
 s+=T(56,Y(0)+4,"0","n d","end")+T(56,Y(LEN)+4,"0.55 m","n d","end");
 s+=PL(top,"k2")+L(X(0),Y(LEN),X(TW),Y(LEN),"k")+PL(cm,"b")+C(X(TW),Y(LEN),4.5,"ob");
 s+=T(X(.062),Y(.1),"top of the spring","d")+T(X(.008),Y(cm0)-10,"centre of mass","tb")+T(X(.008),Y(LEN)+18,"weight");
 s+=T(X(TW)+10,Y(LEN)-9,"0.158 s","n to")+T(X(.176),Y(.62)+22,"falling together","d","middle");
 return S(248,s,"Position against time, measured down from the hand. The top of the spring falls fast, the centre of mass follows a free-fall curve and the weight stays level. All three meet at 0.158 seconds and fall together afterwards.")}

function drop4(){let s="";
 s+=T(30,14,"Steel bar, struck on the left")+T(324,14,"5000 m/s","n","end");
 s+=G(R(30,34,294,18,"st",2),"sv")+A(4,43,27,43,"k")+L(196,24,196,60,"o")+L(196,25,210,25,"o1")+HEAD(218,25,0,"o",8);
 s+=T(113,76,"moving","d","middle")+T(260,76,"still at rest","d","middle");
 s+=T(30,116,"Water pipe, valve just closed")+T(324,116,"over 1000 m/s","n","end");
 s+=R(30,136,272,18,"wa")+L(30,136,302,136)+L(30,154,302,154)+G(R(302,130,7,30,"st",1.5),"sv");
 s+=L(150,126,150,162,"o")+L(150,127,136,127,"o1")+HEAD(128,127,Math.PI,"o",8);
 s+=A(46,145,74,145,"b1",7)+A(88,145,116,145,"b1",7);
 s+=T(90,178,"still flowing","d","middle")+T(226,178,"stopped, pressure up","d","middle");
 return S(186,s,"A struck steel bar and a water pipe with its valve just closed. In each, a front travels along, and the material beyond the front has not changed yet.")}

/* ---------- x-roche ---------- */
function roche1(){let s="";const px=46,mx=268,y=92,mr=56,rx=mx-mr-4.5;
 s+=BALL(px,y,36,"ga")+BALL(mx,y,mr,"rk")+C(px,y,1.6,"fk")+C(mx,y,1.6,"fk");
 s+=L(px,y,px+25.5,y-25.5,"k")+T(px+32,y-32,"R","n");
 s+=A(rx-5,y,rx-62,y,"o")+A(rx+5,y,mx-10,y,"b")+C(rx,y,4.5,"kb");
 s+=T(rx-34,y-10,"tide","to","middle")+T(mx-2,y-16,"moon's gravity","in","middle");
 s+=T(px,y+56,"planet","d","middle")+T(rx-2,y+24,"rock","d","end");
 s+=L(px,y+66,px,y+88,"h")+L(mx,y+62,mx,y+88,"h")+L(px+6,y+84,mx-6,y+84,"k2")+HEAD(px,y+84,Math.PI,"k2",7)+HEAD(mx,y+84,0,"k2",7)+T(157,y+79,"d","n","middle");
 return S(186,s,"A planet and a moon. A loose rock on the side of the moon facing the planet is pulled toward the moon by the moon's own gravity and away from it by the tide.")}

function roche2(){let s="";const X=v=>44+(v-1)*286/3,Y=r=>202-r*86,p=[];
 for(let j=0;j<=90;j++){const v=1+3*j/90;p.push([X(v),Y(2/(v*v*v))])}
 s+=L(44,202,330,202,"h");[1,2,3,4].forEach(v=>{s+=TICK(X(v),202)+T(X(v),220,v==4?"4 R":v,"n d","middle")});
 s+=L(44,Y(1),X(1.26),Y(1),"h da")+T(38,Y(1)+4,"1","n d","end")+T(38,Y(0)+4,"0","n d","end");
 s+=PL(p,"b")+C(X(1.26),Y(1),4.5,"ob")+C(X(2.44),Y(2/2.44**3),4.5,"ob");
 s+=T(60,30,"tide ÷ moon's gravity","d");
 s+=T(X(1.26)+11,Y(1)-2,"1.26 R","n to")+T(X(1.26)+11,Y(1)+13,"a solid moon sheds rock");
 s+=T(X(2.44)-4,Y(.1377)-33,"2.44 R","n to")+T(X(2.44)-4,Y(.1377)-18,"a fluid moon comes apart");
 s+=T(330,238,"distance from the planet's centre","d","end");
 return S(244,s,"The tide divided by the moon's own gravity, against distance in planet radii, for equal densities. It equals 1 at 1.26 radii and 0.14 at 2.44 radii.")}

function roche3(){let s="";const X=v=>64+(v-1)*88,rows=[44,114,184];
 [2,3,4].forEach(v=>{s+=T(X(v),228,v+" R","n d","middle")});
 s+=T(64,228,"1 R","n d","middle");
 const row=(y,m,name)=>BALL(26,y,15,m)+T(26,y+31,name,"","middle")+L(64,y,340,y,"h")+L(64,y-5,64,y+5,"k2")+[2,3,4].map(v=>L(X(v),y-3,X(v),y+3,"h")).join("");
 const lim=(y,v,t)=>L(X(v),y-9,X(v),y+9,"o")+T(X(v),y+25,t+" "+N(v.toFixed(2)),"to","middle");
 let y=rows[0];s+=P(`M${26-24.2} ${y+6.3}A25 6 -15 0 1 ${26+24.2} ${y-6.3}`,"k2")+row(y,"ga","Saturn")+P(`M${26+24.2} ${y-6.3}A25 6 -15 0 1 ${26-24.2} ${y+6.3}`,"k2");
 s+=G(R(X(1.24),y-4.5,X(2.27)-X(1.24),9,"ic",1.5),"ih")+T(X(1.24),y-15,"main rings "+N("1.24 to 2.27"))+lim(y,2.22,"limit for ice");
 y=rows[1];s+=row(y,"ma","Mars")+BALL(X(2.77),y,4.5,"rk")+T(X(2.77),y-15,"Phobos "+N("2.77"),"","middle")+lim(y,3.12,"limit");
 y=rows[2];s+=row(y,"ea","Earth")+G(R(X(1.063)-1,y-3,6,6,"st",1),"sv")+T(X(1.063)+1,y-15,"ISS "+N("1.06"))+lim(y,2.88,"limit")+A(306,y,340,y,"k2",7)+T(340,y-15,"Moon "+N("60"),"","end");
 return S(234,s,"Saturn's main rings from 1.24 to 2.27 radii with the limit for ice at 2.22. Phobos at 2.77 Mars radii, inside the limit at 3.12. The space station at 1.06 Earth radii, inside the limit at 2.88, and the Moon far outside at 60.")}

function roche4(){let s="";const cx=108,cy=112,Rp=26,rr=[2.3,2.7,3.1],an=[97.9,0,-67.4];
 s+=BALL(cx,cy,Rp,"ga");rr.forEach(r=>{s+=C(cx,cy,r*Rp,"h")});
 const q=(r,a)=>[cx+r*Rp*Math.cos(a*Math.PI/180),cy-r*Rp*Math.sin(a*Math.PI/180)];
 s+=HEAD(cx-2.7*Rp,cy+5,Math.PI/2,"k2",8);
 const a=q(rr[0],an[0]),b=q(rr[1],0),c=q(rr[2],an[2]);
 s+=L(a[0]+7,a[1],196,a[1],"h")+L(c[0]+7,c[1],196,c[1],"h");
 s+=C(q(rr[0],0)[0],cy,2.4,"kb")+C(q(rr[2],0)[0],cy,2.4,"kb");
 s+=BALL(a[0],a[1],4.2,"rk")+BALL(b[0],b[1],4.2,"rk")+BALL(c[0],c[1],4.2,"rk");
 s+=T(200,a[1]-3,"inner piece")+T(200,a[1]+12,"98° ahead","n to");
 s+=T(200,cy-3,"middle piece")+T(200,cy+12,"back at the start","d");
 s+=T(200,c[1]-3,"outer piece")+T(200,c[1]+12,"67° behind","n to");
 return S(212,s,"Three pieces on orbits of 2.3, 2.7 and 3.1 planet radii start in a line. After one orbit of the middle piece the inner piece is 98 degrees ahead and the outer piece 67 degrees behind.")}

/* ---------- x-pi ---------- */
/* exact elastic hits, light block m = 1 between a wall and a heavy block M that starts at V = −1 */
const piRun=M=>{let V=-1,v=0;const st=[[V,v]];for(let i=0;i<1e5;i++){if(v<0)v=-v;else if(V<v){const a=((M-1)*V+2*v)/(M+1),b=((1-M)*v+2*M*V)/(M+1);V=a;v=b}else break;st.push([V,v])}return st};
function pi1(){let s="";const M=4,cx=104,cy=104,r=76,st=piRun(M),q=p=>[cx+r*p[0],cy-r*p[1]/Math.sqrt(M)];
 s+=L(cx-r-12,cy,cx+r+12,cy,"h")+L(cx,cy-r-12,cx,cy+r+12,"h")+C(cx,cy,r,"k2");
 s+=PL(st.map(q),"b1");st.forEach((p,i)=>{const c=q(p);s+=i==0?C(c[0],c[1],4,"kb"):i==st.length-1?C(c[0],c[1],4.5,"ob"):C(c[0],c[1],2.6,"fb")});
 const a=q(st[0]),e=q(st[st.length-1]);
 s+=T(a[0]-2,a[1]-10,"start","d")+T(e[0]+11,e[1]-4,"no more hits","to");
 s+=T(cx+r+16,cy+18,"heavy block's speed","d")+T(cx+6,cy-r-16,"light block's speed","d");
 s+=L(214,150,236,172,"b1")+T(244,165,"blocks hit")+L(225,184,225,206,"b1")+T(244,199,"wall hit");
 return S(212,s,"The two speeds plotted against each other, each scaled by the square root of its block's mass. The point stays on a circle. Block hits move it along sloped lines and wall hits straight across, six hits in all for a mass ratio of 4.")}
function pi2(){let s="";const th=Math.atan(.1),cx=96,cy=96,r=78,n=Math.floor(Math.PI/th),q=a=>[cx+r*Math.cos(a),cy-r*Math.sin(a)];
 const e=q(n*2*th);s+=`<path d="M${cx} ${cy}L${f(e[0])} ${f(e[1])}A${r} ${r} 0 0 0 ${cx+r} ${cy}Z" class="fo" opacity=".4"/>`;
 for(let i=0;i<=n;i++){const p=q(i*2*th);s+=L(cx,cy,p[0],p[1],"h")}
 s+=C(cx,cy,r,"k")+L(cx+r+4,cy+4,198,cy+26,"h");
 s+=T(204,58,n+" steps fit")+T(204,73,"each is 2θ = "+(2*th).toFixed(3),"n d");
 s+=T(204,cy+24,"the gap left is","to")+T(204,cy+39,"too small for one more","to");
 return S(190,s,"A circle cut into 31 equal steps of 2 theta for a mass ratio of 100, with a small gap left over.")}
function pi3(){let s="";const rows=[["1 kg",1],["100 kg",100],["10 000 kg",1e4],["1 000 000 kg",1e6]];
 s+=T(34,16,"heavy block","d")+T(206,16,"hits","d");
 rows.forEach((w,i)=>{const y=46+i*32;s+=T(34,y,w[0],"n")+T(206,y+2,String(piRun(w[1]).length-1),"g")+L(34,y+12,320,y+12,"h")});
 s+=T(34,46+4*32+4,"π","d")+T(206,46+4*32+6,"3.14159…","g to");
 return S(186,s,"With a heavy block of 1, 100, 10 000 and 1 000 000 kilograms the hits number 3, 31, 314 and 3141, the leading digits of pi.")}
function pi4(){let s="";const X=r=>56+Math.log10(r)/2*268,Y=v=>190-v*150,F=r=>4*r/((1+r)*(1+r)),p=[];
 for(let j=0;j<=80;j++){const r=Math.pow(10,2*j/80);p.push([X(r),Y(F(r))])}
 s+=L(56,190,324,190,"h");[1,10,100].forEach(r=>{s+=TICK(X(r),190)+T(X(r),208,r,"n d","middle")});
 s+=T(46,Y(1)+4,"100 %","n d","end")+T(46,Y(0)+4,"0","n d","end");
 s+=PL(p,"b")+C(X(1),Y(1),4.5,"ob")+C(X(12),Y(F(12)),4.5,"ob");
 s+=T(X(1)+12,Y(1)-8,"hydrogen");
 s+=T(X(12)+2,Y(F(12))-27,"carbon","","middle")+T(X(12)+2,Y(F(12))-12,"28 %","n to","middle");
 s+=T(324,228,"mass of the nucleus ÷ mass of the neutron","d","end");
 return S(234,s,"The largest share of its energy a neutron can pass on in one head-on hit, against the mass of the nucleus it hits. All of it for hydrogen, 28 percent for carbon.")}

/* ---------- x-brach ---------- */
/* cycloid from (0,0) down to (X, Yd): x = r(φ − sin φ), y = r(1 − cos φ), φ = t√(g/r); g = 9.8 as in the lab */
const BR=(()=>{const g=9.8,X=3,Yd=.3;let a=Math.PI,b=2*Math.PI-1e-9;for(let i=0;i<60;i++){const c=(a+b)/2;(c-Math.sin(c))/(1-Math.cos(c))<X/Yd?a=c:b=c}
 const ph=(a+b)/2,r=Yd/(1-Math.cos(ph)),Ls=Math.hypot(X,Yd),as=g*Yd/Ls;return {g,X,Yd,ph,r,T:ph*Math.sqrt(r/g),Ls,as,Ts:Math.sqrt(2*Ls/as)}})();
function brach1(){let s="";const x0=27,y0=44,k=100,B=BR,cy=[];
 for(let j=0;j<=80;j++){const p=B.ph*j/80;cy.push([x0+k*B.r*(p-Math.sin(p)),y0+k*B.r*(1-Math.cos(p))])}
 const xe=x0+k*B.X,ye=y0+k*B.Yd,xl=x0+k*B.r*Math.PI,yl=y0+k*2*B.r;
 s+=L(xl-34,ye,xl+34,ye,"h da")+L(xl,ye+3,xl,yl-3,"k2")+HEAD(xl,ye,-Math.PI/2,"k2",6)+HEAD(xl,yl,Math.PI/2,"k2",6)+T(xl+8,(ye+yl)/2+6,(2*B.r-B.Yd).toFixed(2)+" m","n d");
 s+=L(x0,y0,xe,ye,"k")+PL(cy,"b");
 for(let i=1;i<=5;i++){const t=B.T*i/5,p=t*Math.sqrt(B.g/B.r),d=B.as*t*t/2/B.Ls,last=i==5;
  s+=C(x0+k*B.r*(p-Math.sin(p)),y0+k*B.r*(1-Math.cos(p)),last?4.5:3,last?"ob":"bb")+C(x0+(xe-x0)*d,y0+(ye-y0)*d,last?4.5:2.6,last?"ob":"kb")}
 const dl=B.as*B.T*B.T/2/B.Ls;
 s+=C(x0,y0,3.2,"fk")+T(x0+(xe-x0)*dl,y0-18,"ramp bead at "+B.T.toFixed(2)+" s","to","middle")+T(xe,ye-26,"straight ramp, "+B.Ts.toFixed(2)+" s","","end");
 s+=T(xe-4,yl-2,"cycloid, "+B.T.toFixed(2)+" s","tb","end");
 return S(162,s,"A straight ramp and a cycloid between the same two points, 3 metres across and 0.3 metres down, with both beads shown at the same five instants. The cycloid bead arrives at 1.15 seconds, when the ramp bead has covered about a fifth of its track.")}
function brach2(){let s="";const r=40,x0=51,y0=26,p=[];for(let j=0;j<=90;j++){const a=2*Math.PI*j/90;p.push([x0+r*(a-Math.sin(a)),y0+r*(1-Math.cos(a))])}
 s+=L(24,y0,330,y0,"k2")+PL(p,"b");
 [1.75,4.45].forEach((a,i)=>{const cx=x0+r*a,cy=y0+r,px=cx-r*Math.sin(a),py=cy-r*Math.cos(a);s+=C(cx,cy,r,"k")+L(cx,cy,px,py,"k2")+C(cx,cy,1.8,"fk")+C(px,py,4.5,"ob");
  if(!i)s+=T((cx+px)/2+4,(cy+py)/2-7,"r","n")});
 s+=A(x0+r*1.75-14,y0-10,x0+r*1.75+16,y0-10,"k2",7);
 return S(118,s,"A wheel rolling along the underside of a line. A point on its rim traces a cycloid.")}
function brach3(){let s="";const r=1.5/Math.PI,T4=Math.PI*Math.sqrt(r/9.8),w=Math.PI/2/T4,X=t=>70+t/.8*262,Y=v=>42+(1-v)*144;
 s+=T(14,20,"track left to the bottom","d")+L(70,Y(1)-8,70,Y(0),"h")+L(70,Y(0),332,Y(0),"h")+TICK(X(0),Y(0))+T(X(0),Y(0)+20,"0","n d","middle")+T(62,Y(0)+4,"0","n d","end");
 [1,.75,.5,.25].forEach(a=>{s+=L(66,Y(a),70,Y(a),"h")+T(62,Y(a)+4,(4*r*a).toFixed(2)+(a==1?" m":""),"n d","end")});
 [1,.75,.5,.25].forEach(a=>{const p=[];for(let j=0;j<=40;j++){const t=T4*j/40;p.push([X(t),Y(a*Math.cos(w*t))])}s+=PL(p,"b1")+C(X(0),Y(a),3,"bb")});
 s+=C(X(T4),Y(0),4.5,"ob")+T(X(T4),Y(0)+20,T4.toFixed(3)+" s","n to","middle");
 s+=T(X(.42),Y(.86),"four release points","d");
 return S(210,s,"The length of track left to the bottom of the bowl against time for four beads released 1.91, 1.43, 0.95 and 0.48 metres along the track. All four reach the bottom at 0.693 seconds.")}
function brach4(){let s="";const a=30,cx=177,y0=30,ch=[],pa=[];
 for(let j=0;j<=40;j++){const t=Math.PI*j/40;ch.push([a*(t-Math.sin(t)),a*(1-Math.cos(t))]);pa.push([a*(t+Math.sin(t)),a*(3+Math.cos(t))])}
 [1,-1].forEach(m=>{s+=G(P("M"+ch.map(q=>f(cx+m*q[0])+" "+f(y0+q[1])).join("L")+`L${f(cx+m*ch[40][0])} ${y0}Z`,"st"),"sv")});
 s+=G(R(cx-112,y0-8,224,8,"st",1.5),"sv");
 s+=PL(pa.map(q=>[cx-q[0],y0+q[1]]).reverse().concat(pa.map(q=>[cx+q[0],y0+q[1]])),"b1");
 s+=L(cx,y0,cx,y0+4*a,"h da")+C(cx,y0+4*a,7,"h da");
 const t=1.95,k=Math.round(t/Math.PI*40),bx=cx+a*(t+Math.sin(t)),by=y0+a*(3+Math.cos(t));
 s+=PL(ch.slice(0,k+1).map(q=>[cx+q[0],y0+q[1]]).concat([[bx,by]]),"k")+BALL(bx,by,7,"bz");
 s+=T(cx+ch[40][0]+10,y0+34,"cheek")+T(cx,y0+4*a+26,"the bob's path","tb","middle");
 return S(186,s,"A pendulum hung between two cycloid-shaped cheeks. The string wraps onto a cheek as it swings out, and the bob follows a cycloid.")}

/* ---------- x-flip ---------- */
const SPIN=(cx,cy,rx,ry,c)=>{const a0=-2.2,a1=2.5,p=[];for(let j=0;j<=24;j++){const a=a0+(a1-a0)*j/24;p.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}
 const e=p[24],d=p[23];return PL(p.slice(0,24),c)+HEAD(e[0],e[1],Math.atan2(e[1]-d[1],e[0]-d[0]),c[0],7)};
function flip1(){let s="";const cx=177,cy=64;
 s+=L(52,cy,300,cy,"k2 da")+L(cx,16,cx,170,"o1 da");
 s+=G(R(cx-6.5,cy+10,13,84,"al",2),"sa")+G(R(cx-80,cy-9.5,160,19,"st",9.5),"sv")+G(R(cx-17,cy-17,34,34,"st",4),"sv");
 s+=C(cx,cy,5.5,"kb")+C(cx,cy,1.6,"fk")+SPIN(290,cy,5,13,"k2")+SPIN(cx,24,13,5,"o1");
 s+=T(352,cy+30,"axis 1, smallest inertia","","end")+T(cx+22,28,"axis 2, the middle one","to");
 s+=T(30,cy+52,"axis 3, largest inertia")+T(30,cy+67,"it points out of the page","d")+L(118,cy+40,cx-7,cy+6,"h");
 return S(178,s,"A T-handle with its three axes. Axis 1 runs along the crossbar and has the smallest moment of inertia, axis 2 runs along the stem and is the middle one, and axis 3 points out of the page and has the largest.")}
function flip2(){let s="";const lx=88,rx=266,cy=80;
 [[17,11],[34,22],[51,33]].forEach(e=>{s+=`<ellipse cx="${lx}" cy="${cy}" rx="${e[0]}" ry="${e[1]}" class="k2"/>`+HEAD(lx+3,cy-e[1],0,"k2",7)});
 s+=C(lx,cy,2.4,"fk");
 const an=.6,e1=[Math.cos(an),-Math.sin(an)],e2=[Math.cos(an),Math.sin(an)];
 s+=L(rx-60*e1[0],cy-60*e1[1],rx+60*e1[0],cy+60*e1[1],"h")+L(rx-60*e2[0],cy-60*e2[1],rx+60*e2[0],cy+60*e2[1],"h");
 [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(g=>{[5,13].forEach(k=>{const p=[];for(let j=0;j<=30;j++){const u=-1.45+2.9*j/30,A=g[0]*k*Math.exp(u),B=g[1]*k*Math.exp(-u);if(Math.abs(A)<58&&Math.abs(B)<58)p.push([rx+A*e1[0]+B*e2[0],cy+A*e1[1]+B*e2[1]])}
  const n=p.length-1;s+=PL(p.slice(0,n),"o1")+HEAD(p[n][0],p[n][1],Math.atan2(p[n][1]-p[n-1][1],p[n][0]-p[n-1][0]),"o",7)})});
 s+=C(rx,cy,2.4,"fk");
 s+=T(lx,cy+62,"About axis 1 or 3","","middle")+T(lx,cy+77,"the wobble circles","d","middle")+T(rx,cy+62,"About axis 2","","middle")+T(rx,cy+77,"the wobble runs away","to","middle");
 return S(166,s,"Left, a small wobble about axis 1 or 3 moves in closed loops around the axis. Right, a small wobble about axis 2 moves away from the axis along curves that never close.")}
function flip3(){let s="";const X=t=>40+t/3*284,st=Math.LN10/6.614,d=4*st,t1=1.19,t2=2.59;
 s+=L(40,150,324,150,"h");[0,1,2,3].forEach(t=>{s+=TICK(X(t),150)+T(X(t),168,t==3?"3 s":t,"n d","middle")});
 s+=T(40,30,"wobble of 0.8° at the start")+R(X(0),38,X(t1)-X(0),10,"fb",2)+C(X(t1),43,4.5,"ob")+T(X(t1)+10,47,"first flip, "+t1.toFixed(2)+" s","n to");
 s+=T(40,90,"wobble 10 000 times smaller");
 for(let i=0;i<4;i++)s+=R(X(i*st)+.75,98,X(st)-X(0)-1.5,10,"kb",2)+T(X((i+.5)*st),122,"×10","n d","middle");
 s+=R(X(d),98,X(t2)-X(d),10,"fb",2)+C(X(t2),103,4.5,"ob")+T(X(t2)+4,90,t2.toFixed(2)+" s","n to","end");
 return S(174,s,"Two timelines. A starting wobble of 0.8 degrees flips at 1.19 seconds. A wobble 10 000 times smaller first needs four tenfold steps of 0.35 seconds each, and flips at 2.59 seconds.")}
function flip4(){let s="";const body=(cx,cy)=>G(P(`M${cx-52} ${cy-8}H${cx+30}L${cx+54} ${cy}L${cx+30} ${cy+8}H${cx-52}Z`,"st"),"sv")+L(cx-30,cy-8,cx-30,cy+8,"sh")+L(cx+30,cy-8,cx+30,cy+8,"sh");
 s+=L(18,62,160,62,"k2 da")+body(92,62)+SPIN(26,62,5,14,"k2");
 s+=L(264,14,264,112,"o1 da")+body(264,62)+SPIN(264,22,14,5,"o1");
 s+=T(92,128,"Built to spin like this","","middle")+T(92,143,"smallest inertia","d","middle")+T(264,128,"Energy loss leads here","","middle")+T(264,143,"largest inertia","to","middle");
 return S(152,s,"A long satellite spinning about its long axis, which has the smallest moment of inertia, and the same satellite turning end over end about the axis with the largest.")}

/* ---------- x-wave ---------- */
const WL=k=>9.81*Math.pow(60/(51+k)/(2*Math.PI),2);
function wave1(){let s="";const k=436,y0=27;
 s+=G(R(22,y0-9,310,9,"st",2),"sv");
 for(let i=0;i<15;i++){const x=37+20*i,y=y0+k*WL(i);s+=L(x,y0,x,y,"k2")+BALL(x,y,5.5,"bz")}
 const ya=y0+k*WL(0),yb=y0+k*WL(14);
 s+=T(28,ya+26,WL(0).toFixed(3)+" m","n")+T(28,ya+41,"51 swings a minute","d")+T(326,yb+26,WL(14).toFixed(3)+" m","n","end")+T(326,yb+41,"65 swings a minute","d","end");
 return S(228,s,"Fifteen pendulums hanging in a row, from 0.344 metres long on the left to 0.212 metres on the right.")}
function wave2(){let s="";[0,7,20,30,60].forEach((t,r)=>{const y=26+46*r;s+=T(4,y+4,t+" s","n")+L(54,y,342,y,"h");
  for(let i=0;i<15;i++)s+=BALL(62+19.5*i,y-13*Math.cos(2*Math.PI*(51+i)*t/60),4,"bz")});
 return S(236,s,"The fifteen bobs seen from above at 0, 7, 20, 30 and 60 seconds: one line, a wave, three groups in step, two rows, and one line again.")}
function wave3(){let s="";const yc=66,A=30,X=k=>37+20*k,fa=[],sl=[];
 for(let j=0;j<=560;j++){const k=14*j/560;fa.push([X(k),yc-A*Math.cos(2*Math.PI*(.45+.95*k))]);if(j%8==0)sl.push([X(k),yc-A*Math.cos(2*Math.PI*(.45-.05*k))])}
 s+=PL(fa,"h")+PL(sl,"b");for(let i=0;i<15;i++)s+=BALL(X(i),yc-A*Math.cos(2*Math.PI*(51+i)*57/60),5,"bz");
 s+=T(37,yc+A+26,"the slow wave the eye sees","tb")+T(317,yc+A+26,"the fast wave","d","end");
 return S(132,s,"The fifteen bobs at 57 seconds. A fast wave and a slow wave both pass through every bob.")}

/* ---------- x-double ---------- */
function double1(){let s="";const P0=[104,128],l=72,J=[P0[0]+l*Math.sin(1.745),P0[1]-l*Math.cos(1.745+Math.PI)*-1];
 J[1]=P0[1]+l*Math.cos(1.745);const tip=a=>[J[0]+l*Math.sin(a),J[1]-l*Math.cos(a)],arc=(a0,a1,c)=>{const p=[];for(let j=0;j<=20;j++)p.push(tip(a0+(a1-a0)*j/20));const n=20;
  return PL(p.slice(0,n),c+" da")+HEAD(p[n][0],p[n][1],Math.atan2(p[n][1]-p[n-1][1],p[n][0]-p[n-1][0]),c[0],7)};
 s+=G(R(P0[0]-16,P0[1]-13,32,9,"st",2),"sv");
 const gl=tip(-1.0),gr=tip(1.0);
 s+=L(J[0],J[1],gl[0],gl[1],"b1")+C(gl[0],gl[1],7,"bb")+L(J[0],J[1],gr[0],gr[1],"o1")+C(gr[0],gr[1],7,"ob");
 s+=arc(-.2,-.8,"b1")+arc(.2,.8,"o1");
 const ta=tip(-.045),tb=tip(.045);
 s+=L(P0[0],P0[1],J[0],J[1],"arm")+L(J[0],J[1],ta[0],ta[1],"arm")+L(J[0],J[1],tb[0],tb[1],"arm");
 s+=C(P0[0],P0[1],3,"kb")+BALL(J[0],J[1],6,"bz")+BALL(ta[0],ta[1],7,"bz")+BALL(tb[0],tb[1],7,"bz");
 s+=T(J[0],tb[1]-16,"almost balanced","","middle")+T(gl[0]-12,gl[1]-2,"one falls","tb","end")+T(gl[0]-12,gl[1]+13,"this way","tb","end")+T(gr[0]+12,gr[1]-2,"the other","to")+T(gr[0]+12,gr[1]+13,"falls that way","to");
 return S(156,s,"Two double pendulums with their lower arms almost balanced upright above the joint. One falls to the left and the other to the right.")}
function double2(){let s="";const d=[["1°",2.4],["0.1°",4.1],["0.01°",5.0],["0.001°",6.0]],X=i=>58+i*76,Y=t=>170-t*22;
 s+=L(34,170,310,170,"h")+L(X(1),Y(4.1),300,Y(4.1),"h da")+L(300,Y(4.1)-3,300,Y(6)+3,"k2")+HEAD(300,Y(4.1),Math.PI/2,"k2",6)+HEAD(300,Y(6),-Math.PI/2,"k2",6)+T(307,Y(5.05)+4,"1.9 s","n");
 s+=T((X(1)+300)/2,Y(4.1)+16,"100 times closer","d","middle");
 s+=PL(d.map((q,i)=>[X(i),Y(q[1])]),"b");
 d.forEach((q,i)=>{s+=C(X(i),Y(q[1]),4.5,"bb")+T(X(i)-2,Y(q[1])-12,q[1].toFixed(1)+" s","n","middle")+TICK(X(i),170)+T(X(i),188,q[0],"n d","middle")});
 s+=T(34,210,"how far apart they start","d");
 return S(216,s,"How long the two pendulums stay together against how far apart they start: 2.4 seconds for 1 degree, 4.1 for 0.1, 5.0 for 0.01 and 6.0 for 0.001 degrees.")}
function double3(){let s="";const tx=177,ty=46,a1=.13,a2=.25,l1=84,l2=44,H=[tx+l1*Math.sin(a1),ty+l1*Math.cos(a1)],B=[H[0]+l2*Math.sin(a2),H[1]+l2*Math.cos(a2)];
 s+=G(R(36,16,282,9,"st",2),"sv")+G(R(tx-28,26,56,20,"st",4),"sv")+C(tx-16,25.5,4,"kb")+C(tx+16,25.5,4,"kb");
 s+=L(tx,ty,tx,206,"h da")+L(tx,ty,H[0],H[1],"k")+C(H[0],H[1],4.2,"kb");
 s+=`<g transform="rotate(${f(-a2*180/Math.PI)} ${f(B[0])} ${f(B[1])})">`+P(`M${f(B[0]-26)} ${f(B[1])}L${f(B[0])} ${f(B[1]-l2)}L${f(B[0]+26)} ${f(B[1])}`,"k")+G(R(B[0]-32,B[1],64,34,"rk",3),"sr")+`</g>`;
 s+=T(tx-36,40,"trolley","d","end")+T(tx-10,96,"cable","d","end")+T(H[0]+12,H[1]+2,"hook")+T(B[0]+44,B[1]+10,"load");
 return S(212,s,"A bridge crane: a trolley on a rail, a cable down to the hook, and a load slung below the hook. Hook and load swing through small angles.")}

/* ---------- x-lorenz: σ = 10, β = 8/3, RK4 with h = 0.005 as in the lab ---------- */
const lzRun=(p,rho,T,every)=>{const h=.005,n=Math.round(T/h),o=[p.slice()],F=q=>[10*(q[1]-q[0]),q[0]*(rho-q[2])-q[1],q[0]*q[1]-8/3*q[2]],ad=(q,k,c)=>[q[0]+c*k[0],q[1]+c*k[1],q[2]+c*k[2]];
 for(let i=1;i<=n;i++){const k1=F(p),k2=F(ad(p,k1,h/2)),k3=F(ad(p,k2,h/2)),k4=F(ad(p,k3,h));p=[0,1,2].map(j=>p[j]+h/6*(k1[j]+2*k2[j]+2*k3[j]+k4[j]));if(i%every==0)o.push(p)}return o};
function lorenz1(){let s="";
 s+=T(30,40,`0.506<tspan class="to">127</tspan>`,"g")+T(170,37,"stored in the machine","d")+L(30,56,324,56,"h")+T(30,90,"0.506","g")+T(170,87,"typed in from the printout","d");
 return S(104,s,"The number stored in the machine, 0.506127, and the number typed back in, 0.506.")}
function lorenz2(){let s="";const roll=(cx,dir)=>`<ellipse cx="${cx}" cy="92" rx="56" ry="40" class="b"/>`+HEAD(cx+dir*4,52,dir>0?0:Math.PI,"b",9)+HEAD(cx-dir*4,132,dir>0?Math.PI:0,"b",9);
 s+=R(24,34,306,116,"wa")+G(R(20,26,314,8,"st",2),"sv")+G(R(20,150,314,8,"st",2),"sv");
 s+=roll(100,-1)+roll(254,1)+A(177,136,177,50,"k",9);
 s+=T(177,16,"cooled from above","d","middle")+T(177,180,"heated from below","d","middle")+T(100,89,"the roll turns","in","middle")+T(100,104,"at speed x","in","middle");
 return S(188,s,"A layer of fluid between a cool plate above and a warm plate below. Warm fluid rises in the middle, cool fluid sinks at the sides, and the layer turns over in two rolls.")}
function lorenz3(){let s="";const A=lzRun([-8,8,27],28,20,4),B=lzRun([-8+1e-5,8,27],28,20,4),X=t=>62+t/20*266,Y=g=>198-(Math.log10(g)+5)/7*170,p=[];let tp=null;
 A.forEach((a,i)=>{const g=Math.hypot(a[0]-B[i][0],a[1]-B[i][1],a[2]-B[i][2]),t=i*.02;if(tp==null&&g>1)tp=t;if(i%5==0)p.push([X(t),Y(Math.max(g,1e-6))])});
 s+=L(62,206,328,206,"h");[0,5,10,15,20].forEach(t=>{s+=TICK(X(t),206)+T(X(t),224,t,"n d","middle")});
 [[1e-4,"0.0001"],[1e-2,"0.01"],[1,"1"]].forEach(q=>{s+=T(56,Y(q[0])+4,q[1],"n d","end")});
 s+=L(62,Y(1),X(tp),Y(1),"h da")+PL(p,"b")+C(X(tp),Y(1),4.5,"ob");
 s+=T(X(tp)-10,Y(1)-12,"t = "+tp.toFixed(1),"n to","end")+T(66,16,"gap between the two runs","d")+T(328,242,"time","d","end");
 return S(246,s,"The gap between two runs that start 0.00001 apart, on a scale where each step up is a factor of ten. It climbs in a straight line until it reaches 1 at about t = 12.2, then stops growing.")}
function lorenz4(){let s="";const X=t=>28+t/14*300,Y=x=>100-x*4.1,runs=[];let td=null;
 for(let i=0;i<51;i++)runs.push(lzRun([-8+(i-25)/25*1e-3,8,27],28,14,12));
 for(let j=0;j<runs[0].length&&td==null;j++){let lo=1e9,hi=-1e9;runs.forEach(r=>{lo=Math.min(lo,r[j][0]);hi=Math.max(hi,r[j][0])});if(hi-lo>4)td=j*.06}
 runs.forEach(r=>{s+=PL(r.map((q,j)=>[X(j*.06),Y(q[0])]),"fan")});
 s+=L(28,192,328,192,"h");[0,5,10].forEach(t=>{s+=TICK(X(t),192)+T(X(t),210,t,"n d","middle")});
 s+=L(X(td),20,X(td),186,"h da")+T(X(td)-10,14,"the runs agree","","end")+T(X(td)+10,14,"they part","to")+T(328,210,"time","d","end");
 return S(216,s,"The Lorenz equations run 51 times from starts that differ by at most one part in a thousand. The runs lie on top of each other at first, then fan out.")}

/* ---------- x-gyro ---------- */
function gyro1(){let s="";const px=70,ay=74,wx=214;
 s+=G(R(px-5,ay,10,104,"st",2),"sv")+G(R(px-26,ay+104,52,8,"st",2),"sv")+G(R(px,ay-3,190,6,"st",3),"sv")+G(R(wx-8,ay-40,16,80,"br",4),"br")+C(px,ay,4,"kb");
 s+=SPIN(272,ay,5,14,"k2")+T(284,ay-18,"spin","d");
 s+=L(px,ay-12,px,ay-58,"h")+L(wx,ay-46,wx,ay-58,"h")+L(px+6,ay-54,wx-6,ay-54,"k2")+HEAD(px,ay-54,Math.PI,"k2",7)+HEAD(wx,ay-54,0,"k2",7)+T((px+wx)/2,ay-60,"r","n","middle");
 s+=A(wx,ay+44,wx,ay+96,"b")+T(wx+10,ay+84,"weight","tb")+T(wx+10,ay+99,"mg","n")+T(px-12,ay+4,"pivot","d","end");
 return S(194,s,"A flywheel on a horizontal axle, held at one end by a pivot on a post. Its weight acts at a distance r from the pivot.")}
function gyro2(){let s="";const cx=58,cy=158,r=132,d=48,q=t=>[cx+r*Math.cos(t),cy-r*Math.sin(t)];
 {const p=[];for(let j=0;j<=40;j++)p.push(q(-.1+1.42*j/40));s+=PL(p,"h da")}
 {const p=[];for(let j=0;j<=14;j++)p.push(q(.62+.4*j/14));s+=PL(p.slice(0,14),"k2")+HEAD(p[14][0],p[14][1],Math.atan2(p[14][1]-p[13][1],p[14][0]-p[13][0]),"k2",7)}
 s+=`<g opacity=".5">`+A(cx,cy,cx+r,cy-d,"b")+`</g>`+A(cx,cy,cx+r,cy,"b")+A(cx+r,cy,cx+r,cy-d,"o")+C(cx,cy,4,"kb");
 s+=T(cx+r/2,cy+19,"L now","tb","middle")+T(cx+r+10,cy-d/2+4,"torque × time","to")+T(cx+r+10,cy-d-4,"L a moment later","tb")+T(cx,cy+22,"pivot","d","middle")+T(q(.82)[0]+12,q(.82)[1]-6,"the axle follows","d");
 return S(190,s,"Seen from above. The angular momentum L points along the axle. The torque adds a small piece at right angles to it, so L keeps its length and turns.")}
function gyro3(){let s="";const K=9.81*.05/(.032*.032/2),X=v=>58+(v-1000)/5000*258,Y=o=>192-o/9.6*162,W=v=>K/(v*2*Math.PI/60),p=[];
 for(let j=0;j<=60;j++){const v=1000+5000*j/60;p.push([X(v),Y(W(v))])}
 s+=L(58,192,324,192,"h");[1000,3000,6000].forEach(v=>{s+=TICK(X(v),192)+T(X(v),210,v,"n d","middle")});
 s+=PL(p,"b")+C(X(3000),Y(W(3000)),4.5,"ob")+C(X(6000),Y(W(6000)),4.5,"ob");
 s+=T(X(3000)+10,Y(W(3000))-26,W(3000).toFixed(2)+" rad/s","n to")+T(X(3000)+10,Y(W(3000))-11,"a lap in "+(2*Math.PI/W(3000)).toFixed(2)+" s","d");
 s+=T(X(6000)+6,Y(W(6000))-12,W(6000).toFixed(2)+" rad/s","n to","end");
 s+=T(X(1000)+16,22,"how fast the axle circles","d")+T(324,230,"spin rate, rpm","d","end");
 return S(236,s,"How fast the axle circles against how fast the wheel spins. 3.05 radians per second at 3000 rpm and 1.52 at 6000 rpm.")}

/* ---------- x-galton ---------- */
const CH=(n,k)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return Math.round(c)};
function galton1(){let s="";const cx=177,dx=27,dy=14,y0=16,peg=(k,j)=>[cx+(j-k/2)*dx,y0+k*dy],mid=[1,0,1,1,0,0,1,0,1,0];
 let j=0;const a=[peg(0,0)];mid.forEach((g,k)=>{j+=g;a.push(k<9?peg(k+1,j):[cx+(j-5)*dx,y0+10*dy])});
 const b=[];for(let k=0;k<10;k++)b.push(peg(k,0));b.push([cx-5*dx,y0+10*dy]);
 s+=PL(b,"o1")+PL(a,"b1");
 for(let k=0;k<10;k++)for(let i=0;i<=k;i++){const p=peg(k,i);s+=C(p[0],p[1],2.2,"fk2")}
 for(let i=0;i<=10;i++)s+=T(cx+(i-5)*dx,y0+10*dy+18,CH(10,i),"n s"+(i==5?" tb":i==0?" to":""),"middle");
 s+=T(cx,y0+10*dy+40,"routes into each bin, "+Math.pow(2,10)+" in all","d","middle");
 return S(204,s,"Ten rows of pegs. The number of routes into the eleven bins is 1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1. One route to the middle bin and the only route to the far left bin are drawn.")}
function galton2(){let s="";const cx=177,dx=27,yb=160,H=126,sd=Math.sqrt(2.5),p=[];
 for(let i=0;i<=10;i++){const h=CH(10,i)/252*H;s+=G(R(cx+(i-5)*dx-9,yb-Math.max(h,1),18,Math.max(h,1),"st",1.5),"sv")}
 for(let j=0;j<=110;j++){const x=-.5+11*j/110,v=1024/(sd*Math.sqrt(2*Math.PI))*Math.exp(-(x-5)*(x-5)/(2*sd*sd));p.push([cx+(x-5)*dx,yb-v/252*H])}
 s+=PL(p,"o")+L(cx-sd*dx,yb+14,cx+sd*dx,yb+14,"k2")+L(cx-sd*dx,yb+9,cx-sd*dx,yb+19,"k2")+L(cx+sd*dx,yb+9,cx+sd*dx,yb+19,"k2")+L(cx,yb+10,cx,yb+18,"k2");
 s+=T(cx,yb+38,sd.toFixed(2)+" bins each side of the middle","n d","middle")+T(cx+2.2*dx,yb-H*.72,"normal curve","to");
 return S(206,s,"The route counts drawn as bars, with a normal curve of mean 5 and standard deviation 1.58 bins over them.")}
function galton3(){let s="";const cx=177,k=375;
 for(let i=0;i<4;i++)s+=G(R(46+i*66.5,16,62,26,"st",3),"sv")+T(77+i*66.5,33,"±0.10","n in","middle");
 s+=L(cx,56,cx,160,"h da");
 s+=T(cx-.4*k,78,"worst case")+T(cx+.4*k,78,"±0.40 mm","n","end")+R(cx-.4*k,86,.8*k,12,"kb",2);
 s+=T(cx-.4*k,128,"realistic estimate")+T(cx+.4*k,128,"±"+Math.sqrt(4*.01).toFixed(2)+" mm","n to","end")+R(cx-.2*k,136,.4*k,12,"fb",2);
 return S(164,s,"Four parts with a tolerance of plus or minus 0.10 millimetres each. The worst case is plus or minus 0.40 millimetres. The realistic estimate, the root sum of squares, is plus or minus 0.20 millimetres.")}

/* each picture is built once and kept */
const ALL={drop1,drop2,drop3,drop4,roche1,roche2,roche3,roche4,pi1,pi2,pi3,pi4,brach1,brach2,brach3,brach4,flip1,flip2,flip3,flip4,wave1,wave2,wave3,double1,double2,double3,lorenz1,lorenz2,lorenz3,lorenz4,gyro1,gyro2,gyro3,galton1,galton2,galton3},OUT={},memo={};
Object.keys(ALL).forEach(k=>{OUT[k]=()=>memo[k]||(memo[k]=ALL[k]())});
OUT._={piRun,BR,WL,lzRun,CH,TW,LEN};
return OUT})();
