/* ===== fr391pics.js (b391): one small picture per course, for the first run's course picker (v391.js) =====
   Seth: "The images are a little childish. Can you make them look a bit more professional?" So: figures from an
   engineering textbook reduced to a plate. docs/LINE_STYLE.md rules: flat tints of real material colours on var(--s1),
   ~1 px outlines on real edges, no gradients, no shadows; blue = the thing the course is about, orange = a load or a
   change. Geometry is computed (gear teeth, NACA 2412, sine samples, slope field, Newton steps), not sketched.
   PIC391.has(id) / PIC391.svg(id) → <svg class="pc391" viewBox="0 0 96 64">. Strokes do not scale, so the same plate is
   crisp as a 132 px tile and as a 48 px row icon, in dark and light. No text except the GD&T frame's own symbols. */
(function(){
const r=v=>Math.round(v*10)/10,PI=Math.PI;
const P=(pts,z)=>"M"+pts.map(p=>r(p[0])+" "+r(p[1])).join("L")+(z?"Z":"");
const pa=(d,c)=>`<path class="${c||"l"}" d="${d}"/>`;
const po=(pts,c,z)=>pa(P(pts,z!==0),c);
const ln=(x1,y1,x2,y2,c)=>pa(`M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}`,c);
const ci=(x,y,R,c)=>`<circle class="${c||"l"}" cx="${r(x)}" cy="${r(y)}" r="${r(R)}"/>`;
const el=(x,y,rx,ry,c)=>`<ellipse class="${c||"l"}" cx="${r(x)}" cy="${r(y)}" rx="${r(rx)}" ry="${r(ry)}"/>`;
const re=(x,y,w,h,c,rx)=>`<rect class="${c||"l"}" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"${rx?` rx="${rx}"`:""}/>`;
const hd=(x,y,a,c,s)=>{s=s||4.2;const w=.4;return pa(P([[x,y],[x-s*Math.cos(a-w),y-s*Math.sin(a-w)],[x-s*Math.cos(a+w),y-s*Math.sin(a+w)]],1),(c||"l")+"h")};
const ar=(x1,y1,x2,y2,c,s)=>{const a=Math.atan2(y2-y1,x2-x1),k=(s||4.2)*.8;return ln(x1,y1,x2-k*Math.cos(a),y2-k*Math.sin(a),c)+hd(x2,y2,a,c,s)};
const fn=(f,a,b,n,c)=>{const p=[];for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;p.push([x,f(x)])}return po(p,c,0)};
const arc=(cx,cy,R,a0,a1,c)=>{const p=[],n=Math.max(6,Math.ceil(Math.abs(a1-a0)/.2));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push([cx+R*Math.cos(a),cy+R*Math.sin(a)])}return po(p,c,0)};
const axes=(ox,oy,x1,y1)=>ar(ox-4,oy,x1,oy,"t",3.4)+ar(ox,oy+4,ox,y1,"t",3.4);

function gear(cx,cy,z,rp,m,ph){const ra=rp+.85*m,rf=rp-1.05*m,p=PI/z,pts=[];
 for(let i=0;i<z;i++){const a=ph+i*2*PI/z;[[rf,-.62],[rp,-.5],[ra,-.25],[ra,.25],[rp,.5],[rf,.62]].forEach(([R,k])=>pts.push([cx+R*Math.cos(a+k*p),cy+R*Math.sin(a+k*p)]))}
 return P(pts,1)}

const D={
/* Mechanical: a 16-tooth steel gear driving a 10-tooth brass pinion, module 2.2, in mesh */
mech(){const m=2.2,a=[37,32],b=[37+m*13,32];
 return pa(gear(a[0],a[1],16,m*8,m,0),"st")+pa(gear(b[0],b[1],10,m*5,m,PI+PI/10),"br")+
  ci(a[0],a[1],m*8,"c")+ci(b[0],b[1],m*5,"c")+ci(a[0],a[1],5,"pn")+re(a[0]-1.4,a[1]-6.6,2.8,2.6,"pn")+ci(b[0],b[1],3.1,"pn")},
/* Electrical: a source, a resistor and a capacitor in one loop, with the current marked */
elec(){return po([[18,34.5],[18,48],[78,48],[78,35]],"l",0)+po([[18,29.5],[18,16],[32,16],[34,12],[38,20],[42,12],[46,20],[50,12],[54,20],[56,16],[78,16],[78,30]],"l",0)+
  ln(11,29.5,25,29.5,"k")+ln(14.5,34.5,21.5,34.5,"k")+ln(71,30,85,30,"k")+ln(71,35,85,35,"k")+
  ln(48,48,48,53)+ln(43,53,53,53)+ln(45,55.6,51,55.6)+ln(47,58.2,49,58.2)+ci(18,16,1.5,"dt")+ci(78,16,1.5,"dt")+ci(48,48,1.5,"dt")+ar(60,10,72,10,"b")},
/* Aerospace: a NACA 2412 section at 5 degrees, streamlines, lift at the quarter chord */
aero(){const c=64,x0=16,y0=37,al=-5*PI/180,t=.12,mm=.02,pp=.4,up=[],lo=[];
 const rot=(x,y)=>{const dx=x-.25,X=.25+dx*Math.cos(al)-y*Math.sin(al),Y=dx*Math.sin(al)+y*Math.cos(al);return [x0+X*c,y0-Y*c]};
 for(let i=0;i<=40;i++){const x=(1-Math.cos(PI*i/40))/2,yt=5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x*x*x-.1036*x*x*x*x),
  yc=x<pp?mm/(pp*pp)*(2*pp*x-x*x):mm/((1-pp)*(1-pp))*(1-2*pp+2*pp*x-x*x);up.push(rot(x,yc+yt));lo.push(rot(x,yc-yt))}
 const sl=(y,k)=>fn(x=>y-k*Math.exp(-Math.pow((x-40)/22,2))+(x-48)*.02*Math.sign(k)*-1,5,91,30,"t");
 return sl(15,7)+sl(25,6)+sl(47,-3.5)+sl(56,-3)+pa(P(up.concat(lo.reverse()),1),"al")+ln(rot(0,0)[0],rot(0,0)[1],rot(1,0)[0],rot(1,0)[1],"c")+ar(32,34,32,7,"o")},
/* Computer science: a binary search tree with one search path */
cs(){const n=[[48,11],[28,30],[68,30],[16,51],[40,51],[56,51],[80,51]],e=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]],hot=[0,2,5];
 return e.map(([a,b])=>ln(n[a][0],n[a][1],n[b][0],n[b][1],hot.includes(a)&&hot.includes(b)?"b":"l")).join("")+n.map((p,i)=>ci(p[0],p[1],5,hot.includes(i)?"bf":"pn")).join("")},
/* Shop vocab: a hex bolt with its parts called out */
vocab(){let th="";for(let x=48;x<=72;x+=3)th+=ln(x,27,x+1.6,39,"t");
 return po([[26,27],[73,27],[75,29],[75,37],[73,39],[26,39]],"st")+th+po([[14,21],[24,21],[26,23],[26,43],[24,45],[14,45]],"st2")+ln(14,27,26,27,"t")+ln(14,39,26,39,"t")+ln(8,33,82,33,"c")+
  po([[20,21],[25,9],[38,9]],"l",0)+ci(20,21,1.4,"dt")+po([[60,27],[65,12],[80,12]],"l",0)+ci(60,27,1.4,"dt")+po([[37,39],[42,54],[57,54]],"l",0)+ci(37,39,1.4,"dt")},
/* Design review: a loaded bracket with its inside corner flagged */
design(){return po([[20,8],[31,8],[31,42],[74,42],[74,53],[20,53]],"st")+ln(12,4,12,58,"l")+[10,20,30,40,50].map(y=>ln(12,y,8,y+4,"t")).join("")+ln(12,14,20,14,"t")+ln(12,47,20,47,"t")+
  ci(31,42,7.5,"b")+ln(36.5,36.8,53,23,"b")+ci(58,18,6.5,"b")+po([[56.4,16],[58.2,14.4],[58.2,21.6]],"b",0)+ar(68,25,68,41,"o")},
/* Manufacturing: a part built up layer by layer under a brass nozzle */
mfg(){let ly="";for(let y=31;y<52;y+=3)ly+=ln(28,y,64,y,"t");
 return re(14,52,68,4.5,"ir")+re(28,28,36,24,"al")+ly+re(28,25,19,3,"bf")+po([[41,5],[53,5],[53,14],[49,22.6],[45,22.6],[41,14]],"br")+ln(41,14,53,14,"t")+ln(47,5,47,1)+ar(58,10,70,10,"o")},
/* Drawings and GD&T: a position callout on a feature, and datum A */
gdt(){return re(12,7,72,17,"pn")+ln(31,7,31,24)+ln(64,7,64,24)+ci(21.5,15.5,4.2,"l")+ln(14.5,15.5,28.5,15.5)+ln(21.5,9.5,21.5,21.5)+ci(37.5,15.5,3,"l")+ln(35.2,19.5,39.8,11.5)+
  `<text class="tx" x="43" y="18.7">0.1</text><text class="tx" x="74" y="18.7" text-anchor="middle">A</text>`+ar(52,24,52,35.5,"l")+re(16,36,64,9,"st")+
  po([[36,45],[44,45],[40,50.5]],"lh")+ln(40,50.5,40,53)+re(35,53,10,9,"pn")+`<text class="tx" x="40" y="60.3" text-anchor="middle">A</text>`},
/* Programming: a loop as a flowchart */
code(){return re(36,5,24,11,"pn",5.5)+ar(48,16,48,22)+po([[48,22],[62,31],[48,40],[34,31]],"bf")+ar(48,40,48,46)+re(33,46,30,12,"pn")+po([[33,52],[15,52],[15,10.5],[31,10.5]],"l",0)+hd(36,10.5,0,"l")+ar(62,31,82,31)+ci(84.5,31,2.5,"dt")},
/* CAM: a pocket cleared in offset passes, the cutter on the last one */
cam(){return re(10,7,76,50,"al",3)+re(20,15,56,34,"b",8)+re(27,22,42,20,"b",5)+ln(34,32,62,32,"b")+ln(20,32,34,32,"b")+ci(62,32,4.6,"st2")+ln(55,32,69,32,"c")+ln(62,25,62,39,"c")+ln(62,32,84,10,"od")},
/* Machine learning: a small network with one path lit */
ml(){const L=[[18,[17,32,47]],[48,[11,25,39,53]],[78,[24,40]]];let e="",n="";
 for(let k=0;k<2;k++)L[k][1].forEach(a=>L[k+1][1].forEach(b=>e+=ln(L[k][0],a,L[k+1][0],b,"t")));
 e+=ln(18,32,48,25,"b")+ln(48,25,78,24,"b");
 L.forEach(([x,ys])=>ys.forEach(y=>n+=ci(x,y,4.4,(x==18&&y==32)||(x==48&&y==25)||(x==78&&y==24)?"bf":"pn")));return e+n},
/* Controls: a feedback loop, the controller in blue */
ctrl(){return ar(5,24,15,24)+ci(20,24,5,"pn")+ln(17.4,24,22.6,24,"t")+ln(20,21.4,20,26.6,"t")+ar(25,24,34,24)+re(34,16,17,16,"bf")+ar(51,24,60,24)+re(60,16,17,16,"pn")+ar(77,24,92,24)+
  ci(84,24,1.5,"dt")+po([[84,24],[84,48],[59,48]],"l",0)+re(43,42,16,12,"pn")+po([[43,48],[20,48],[20,33]],"l",0)+hd(20,29,-PI/2,"l")+ln(12.5,31.5,15.5,31.5)},
/* CAD: a stepped part in isometric with one hole selected, and the axis triad */
cad(){const k=1,ox=44,oy=27,I=(x,y,z)=>[ox+(x-y)*.866*k,oy+(x+y)*.5*k-z*k],f=(a,c)=>po(a.map(p=>I(p[0],p[1],p[2])),c);
 const h=I(24,11,10),o=[16,55];
 return f([[0,22,0],[34,22,0],[34,22,10],[14,22,10],[14,22,22],[0,22,22]],"st2")+f([[34,0,0],[34,22,0],[34,22,10],[34,0,10]],"st3")+f([[14,0,10],[34,0,10],[34,22,10],[14,22,10]],"st")+
  f([[14,0,10],[14,22,10],[14,22,22],[14,0,22]],"st3")+f([[0,0,22],[14,0,22],[14,22,22],[0,22,22]],"st")+el(h[0],h[1],5*1.2247,5*.7071,"bp")+
  ar(o[0],o[1],o[0]+9.5,o[1]+5.5,"t",3)+ar(o[0],o[1],o[0]-9.5,o[1]+5.5,"t",3)+ar(o[0],o[1],o[0],o[1]-11,"t",3)},
/* Engineering math: the unit circle, an angle and its sine */
math(){const a=50*PI/180,x=48+23*Math.cos(a),y=32-23*Math.sin(a);
 return ar(14,32,84,32,"t",3.4)+ar(48,60,48,3,"t",3.4)+ci(48,32,23,"l")+arc(48,32,8,0,-a,"l")+ln(48,32,x,y,"l")+ln(x,32,x,y,"b")+ln(48,32,x,32,"k")+ci(x,y,1.9,"bd")},
/* Materials: a stress-strain curve with the 0.2 % offset line, and the test bar */
mat(){return axes(14,54,90,6)+pa("M14 54L28 24C32 15.5 46 11 60 12S73 15 77 19","k")+ln(20,54,35.3,21.2,"d")+ci(35.2,20.2,1.9,"bd")+ci(60,12,1.6,"dt")+ln(74.8,16.8,79.2,21.2,"o")+ln(79.2,16.8,74.8,21.2,"o")+
  pa("M48 36h9v2.4q.4 1.6 2 1.6h14q1.6 0 2-1.6V36h9v12h-9v-2.4q-.4-1.6-2-1.6H59q-1.6 0-2 1.6V48h-9Z","st")},
/* Civil and structures: a Warren truss on a pin and a roller, loaded at a top joint */
civil(){const b=[12,30,48,66,84],t=[21,39,57,75],z=[];b.forEach((x,i)=>{z.push([x,40]);if(t[i]!=null)z.push([t[i],20])});
 return ln(4,49.5,20,49.5,"l")+[6,10,14,18].map(x=>ln(x,49.5,x-3,53,"t")).join("")+ln(76,53.2,92,53.2,"l")+[78,82,86,90].map(x=>ln(x,53.2,x-3,56.7,"t")).join("")+
  po([[12,40],[7.5,49.5],[16.5,49.5]],"pn")+po([[84,40],[79.5,49],[88.5,49]],"pn")+ci(81.5,51.1,1.7,"pn")+ci(86.5,51.1,1.7,"pn")+
  ln(12,40,84,40,"k")+ln(21,20,75,20,"k")+po(z,"k",0)+z.map(p=>ci(p[0],p[1],1.5,"dt")).join("")+ar(39,3,39,18,"o")},
/* Digital hardware: clock, data, and the output that follows on each rising edge */
dig(){const tr=(y,e,c)=>{let lv=0,p=[[12,y]];e.forEach(x=>{p.push([x,y-lv*9]);lv=1-lv;p.push([x,y-lv*9])});p.push([86,y-lv*9]);return po(p,c,0)};
 const ck=[];for(let x=18;x<86;x+=6)ck.push(x);
 return [30,54,66].map(x=>ln(x,6,x,58,"d")).join("")+tr(17,ck,"b")+tr(35,[21,45,57],"l")+tr(53,[30,54,66],"k")},
/* Measurement and data: an analog signal and its samples */
daq(){const f=x=>32-18*Math.sin(2*PI*(x-10)/50);let s="";for(let i=0;i<=12;i++){const x=10+i*76/12;s+=ln(x,32,x,f(x),"b")+ci(x,f(x),1.8,"bd")}
 return ar(6,32,92,32,"t",3.4)+fn(f,10,86,60,"l")+s},
/* Engineer, translated: what the drawing says, and the part it means */
plain(){return re(7,11,34,42,"pn")+po([[27,53],[27,46],[41,46]],"t",0)+ci(24,28,9,"l")+ci(24,28,3.4,"l")+ln(11,28,37,28,"c")+ln(24,15,24,41,"c")+ar(46,32,56,32,"b")+
  pa("M60 25v15a13 5.6 0 0 0 26 0V25","st2")+el(73,25,13,5.6,"st")+el(73,25,4.8,2.1,"pn")},
/* Calculus I: the tangent to a curve at a point */
calc1(){const f=x=>50-.007*(x-16)*(x-16),x0=56,m=-.014*(x0-16);
 return axes(14,54,90,6)+fn(f,16,86,40,"k")+ln(x0,f(x0),x0,54,"d")+ln(32,f(x0)+m*(32-x0),84,f(x0)+m*(84-x0),"b")+ci(x0,f(x0),1.9,"bd")},
/* Calculus II: the area under a curve as a sum of strips */
calc2(){const f=x=>46-30*Math.sin((x-14)/76*PI*.86+.22);let s="";for(let x=26;x<74;x+=8)s+=re(x,f(x+4),8,54-f(x+4),"bf");
 return s+axes(14,54,90,6)+fn(f,16,86,40,"k")},
/* Calculus III: a surface z = f(x, y), with one trace */
calc3(){const I=(u,v)=>{const z=.5*(u*u-v*v);return [48+(u-v)*19*.866,31+(u+v)*19*.5-z*17]};let s="";
 for(let i=-4;i<=4;i++){const a=i/4,p=[],q=[];for(let j=-12;j<=12;j++){p.push(I(a,j/12));q.push(I(j/12,a))}
  const edge=Math.abs(i)==4;s+=po(p,edge?"l":"t",0)+po(q,i==0?"b":edge?"l":"t",0)}return s},
/* Differential equations: a slope field and one solution through it */
diffeq(){const X=t=>12+t*12,Y=y=>48-y*28;let s="";
 for(let i=0;i<=6;i++)for(let j=0;j<=5;j++){const t=i,y=-.2+j*.32,m=y*(1-y),dx=12,dy=-28*m,n=Math.hypot(dx,dy),ux=dx/n*3.1,uy=dy/n*3.1;s+=ln(X(t)-ux,Y(y)-uy,X(t)+ux,Y(y)+uy,"t")}
 return s+fn(x=>Y(1/(1+Math.exp(-((x-12)/12-3)))),12,84,40,"b")+ci(X(3),Y(.5),1.9,"bd")},
/* Linear algebra: a grid before and after a matrix acts on it, and where the basis vectors land */
linalg(){const o=[13,55],u=12,e1=[16,-2.5],e2=[7.5,-13.5],A=3,B=2;let s="";
 for(let i=0;i<=A;i++)s+=ln(o[0]+i*u,o[1],o[0]+i*u,o[1]-B*u,"d");for(let j=0;j<=B;j++)s+=ln(o[0],o[1]-j*u,o[0]+A*u,o[1]-j*u,"d");
 for(let i=0;i<=A;i++)s+=ln(o[0]+i*e1[0],o[1]+i*e1[1],o[0]+i*e1[0]+B*e2[0],o[1]+i*e1[1]+B*e2[1],"l");
 for(let j=0;j<=B;j++)s+=ln(o[0]+j*e2[0],o[1]+j*e2[1],o[0]+j*e2[0]+A*e1[0],o[1]+j*e2[1]+A*e1[1],"l");
 return `<g transform="translate(8 -6)">`+s+ar(o[0],o[1],o[0]+e1[0],o[1]+e1[1],"b",4)+ar(o[0],o[1],o[0]+e2[0],o[1]+e2[1],"o",4)+ci(o[0],o[1],1.5,"dt")+`</g>`},
/* Numerical methods: two Newton steps toward a root */
numm(){const g=x=>.012*(x-20)*(x-20)-6,f=x=>46-g(x),d=x=>.024*(x-20),x0=80,x1=x0-g(x0)/d(x0),x2=x1-g(x1)/d(x1),rt=20+Math.sqrt(500);
 return ar(6,46,92,46,"t",3.4)+fn(f,12,84,40,"k")+ln(x0,46,x0,f(x0),"d")+ln(x1,46,x1,f(x1),"d")+ln(x0,f(x0),x1,46,"b")+ln(x1,f(x1),x2,46,"b")+
  ci(x0,f(x0),1.9,"bd")+ci(x1,f(x1),1.9,"bd")+ci(x2,46,1.5,"dt")+ci(rt,46,2.1,"o")},
/* Physics 1 (algebra): a block on an incline with its three forces */
phys1a(){const th=Math.atan2(36,72),u=[Math.cos(th),-Math.sin(th)],n=[-Math.sin(th),-Math.cos(th)],m=[48,36],
  c=(a,b)=>[m[0]+a*u[0]+b*n[0],m[1]+a*u[1]+b*n[1]],C=c(0,6.5);
 return po([[12,54],[84,54],[84,18]],"pn")+arc(12,54,15,0,-th,"l")+po([c(-10,0),c(10,0),c(10,13),c(-10,13)],"al")+
  ar(C[0],C[1],C[0]+n[0]*19,C[1]+n[1]*19,"b")+ar(c(10,6.5)[0],c(10,6.5)[1],c(25,6.5)[0],c(25,6.5)[1],"b")+ar(C[0],C[1],C[0],C[1]+21,"o")+ci(C[0],C[1],1.5,"dt")},
/* Physics 1 (calculus): a projectile, its launch velocity and gravity */
phys1c(){const f=x=>52-38*(1-Math.pow((x-48)/36,2));
 return ln(4,52,92,52,"l")+[10,22,34,46,58,70,82].map(x=>ln(x,52,x-3,56,"t")).join("")+fn(f,12,84,36,"d")+[12,30,48,66].map(x=>ci(x,f(x),2.6,x==48?"bf":"pn")).join("")+ar(12,52,22,31,"b")+ar(48,17,48,33,"o")},
/* Statics: a boom held by a pin and a cable, carrying a load */
statics(){return ln(16,5,16,59,"l")+[10,20,30,40,50].map(y=>ln(16,y,11,y+5,"t")).join("")+ln(16,11,70,36.5,"l")+re(16,36.5,62,6,"st")+ci(16,39.5,2.6,"pn")+ci(16,11,1.6,"dt")+ci(70,36.5,1.6,"dt")+
  arc(70,36.5,13,PI,PI+Math.atan2(25.5,54),"t")+ar(70,42.5,70,60,"o")},
/* Mechanics of materials: bending stress across a beam section, zero at the neutral axis */
mom(){let s="";[18.5,23,27.5].forEach(y=>{const L=(32-y)/16*21;s+=ar(60+L,y,60.6,y,"b",3.4)});[36.5,41,45.5].forEach(y=>{const L=(y-32)/16*21;s+=ar(60,y,60+L,y,"b",3.4)});
 return re(18,16,42,32,"st")+ln(8,32,90,32,"c")+po([[81,16],[60,32],[81,48]],"t",0)+ln(60,16,81,16,"t")+ln(60,48,81,48,"t")+s+arc(18,32,10.5,PI*.62,PI*1.38,"o")+hd(18+10.5*Math.cos(PI*1.38),32+10.5*Math.sin(PI*1.38),PI*1.38+PI/2,"o",3.8)},
/* Engineering Basics: a caliper measuring a brass bar */
basics(){let t="";for(let i=0;i<=21;i++){const x=24+i*3;t+=ln(x,22,x,i%5?19.6:18,"t")}
 return ci(31,37,13,"br")+ln(31,31,31,43,"c")+ln(25,37,37,37,"c")+re(8,13,82,9,"st")+t+po([[18,22],[18,51],[15.5,51],[8,31],[8,22]],"st")+re(44,10,27,15,"st2")+po([[44,25],[44,51],[46.5,51],[54,34],[54,25]],"st2")+
  [48,51,54,57,60].map(x=>ln(x,25,x,22.4,"t")).join("")+ci(66.5,27.4,2.4,"pn")}
};

const C={};
window.PIC391={ids:Object.keys(D),has:id=>typeof D[id]=="function",
 svg(id){if(!D[id])return "";if(!C[id]){try{C[id]=D[id]()}catch(e){C[id]=""}}return `<svg class="pc391" viewBox="0 0 96 64" aria-hidden="true" focusable="false">${C[id]}</svg>`}};

try{const s=document.createElement("style");s.id="css391pics";s.textContent=`
.pc391{display:block;overflow:visible;--pl:color-mix(in srgb,var(--tx) 62%,var(--s1));--pt:color-mix(in srgb,var(--tx) 30%,var(--s1))}
.pc391 *{vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
.pc391 .l{fill:none;stroke:var(--pl);stroke-width:1.15}
.pc391 .k{fill:none;stroke:var(--pl);stroke-width:1.7}
.pc391 .t{fill:none;stroke:var(--pt);stroke-width:.9}
.pc391 .c{fill:none;stroke:var(--pt);stroke-width:.8;stroke-dasharray:5 2 1 2}
.pc391 .d{fill:none;stroke:var(--pt);stroke-width:1;stroke-dasharray:2.6 2.4}
.pc391 .b{fill:none;stroke:var(--blue);stroke-width:1.6}
.pc391 .o{fill:none;stroke:var(--orange);stroke-width:1.6}
.pc391 .od{fill:none;stroke:var(--orange);stroke-width:1.1;stroke-dasharray:2.6 2.4}
.pc391 .lh{fill:var(--pl);stroke:var(--pl);stroke-width:.6}.pc391 .th{fill:var(--pt);stroke:var(--pt);stroke-width:.5}
.pc391 .bh{fill:var(--blue);stroke:var(--blue);stroke-width:.6}.pc391 .oh{fill:var(--orange);stroke:var(--orange);stroke-width:.6}
.pc391 .dt{fill:var(--pl);stroke:none}.pc391 .bd{fill:var(--blue);stroke:var(--s1);stroke-width:1}
.pc391 .pn{fill:color-mix(in srgb,var(--tx) 7%,var(--s1));stroke:var(--pl);stroke-width:1.15}
.pc391 .bf{fill:color-mix(in srgb,var(--blue) 24%,var(--s1));stroke:var(--blue);stroke-width:1.3}
.pc391 .bp{fill:color-mix(in srgb,var(--tx) 7%,var(--s1));stroke:var(--blue);stroke-width:1.6}
.pc391 .st{fill:color-mix(in srgb,#93a0b5 34%,var(--s1));stroke:var(--pl);stroke-width:1.15}
.pc391 .st2{fill:color-mix(in srgb,#93a0b5 24%,var(--s1));stroke:var(--pl);stroke-width:1.15}
.pc391 .st3{fill:color-mix(in srgb,#93a0b5 15%,var(--s1));stroke:var(--pl);stroke-width:1.15}
.pc391 .al{fill:color-mix(in srgb,#c3cad6 24%,var(--s1));stroke:var(--pl);stroke-width:1.15}
.pc391 .br{fill:color-mix(in srgb,#c8a24c 40%,var(--s1));stroke:color-mix(in srgb,#c8a24c 55%,var(--pl));stroke-width:1.15}
.pc391 .ir{fill:color-mix(in srgb,#5d6675 55%,var(--s1));stroke:var(--pl);stroke-width:1.15}
.pc391 .tx{font:600 8.5px/1 "JetBrains Mono",ui-monospace,monospace;fill:var(--pl);stroke:none}`;document.head.appendChild(s)}catch(e){}
})();
