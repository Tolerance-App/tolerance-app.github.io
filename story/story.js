/* ===== story/story.js (b394, 2026-12-22): "The story behind it", rewritten with drawn diagrams =====
   Seth on the b377 studies and the A2 mockups: "it's a lot of text. There aren't any visuals." / "The text is weird
   because the headers are darker and smaller than the text ... It sounds really robotic ... the pictures are pretty
   rough ... Keep them in our style but make them actually feel premium."
   What this file does: replaces what study377 (v377.js, typeset by v383.js) puts in the sheet for the ten showpieces.
   The row under the lab, the sheet (sheet(…,"sh377")), its inner scroll and the pull-down close are v377's, unchanged.
   One template for all ten: title, a lead that states the surprise, connected prose with two or three headings,
   three or four static diagrams drawn by code (story/figs.js, FIG394), display maths by KaTeX (loadKatex60, as b383),
   a short sources line. Text, every number's derivation and the full sources are in docs/SHOWPIECE_STUDIES.md.
   Block types in STORY394[id].b:  ["p", html]  ["h", heading]  ["f", figId, caption]  ["e", tex, fallback]
   In a "p", {{tex|fallback}} is inline maths. No st fields, no storage, no network beyond KaTeX's own load. */
const STORY394={
"x-drop":{t:"The spring that holds up its own weight",
 l:"Hang a weight from a soft spring, then let go of the top. The weight does not fall. It stays in mid-air until the collapsing spring reaches it.",
 b:[["h","Why the weight stays put"],
  ["p","While it hangs, the spring pulls up on the weight as hard as gravity pulls down, 2.94 N each way in the lab. Letting go removes the force at the top of the spring and nothing else. The bottom coils are still stretched, so they still pull up with 2.94 N."],
  ["f","drop1","The weight feels the same two forces before and after."],
  ["p","Nothing holds the top coils up, so they snap shut into a stack. Its lower edge is a front that runs down the spring. Below it nothing has changed, so the weight cannot move until the front arrives."],
  ["f","drop2","The spring at four moments. Below the front, nothing has moved."],
  ["p","Gravity still gets its way. The centre of mass of spring and weight accelerates downward at g from the first instant. The weight is not accelerating yet, so the top of the spring makes up the difference. Gravity and the stretched coils both pull it down, and it drops 0.55 m while free fall would cover 0.12 m."],
  ["f","drop3","Position against time, measured down from the hand. All three lines meet when the front arrives."],
  ["p","The wait depends on the spring's mass m, its stiffness k and the weight's mass M."],
  ["e","t=\\sqrt{\\dfrac{m}{k}\\cdot\\dfrac{M+m/3}{M+m}}","t = √((m/k)·(M + m/3)/(M + m))"],
  ["p","That is 0.158 s in the lab and about 0.3 s for a toy Slinky."],
  ["h","Where engineers meet it"],
  ["p","Every material has this delay. Strike one end of a steel bar and the far end feels nothing until a stress wave arrives at about 5000 m/s. Close a valve quickly and the water upstream keeps flowing until a pressure wave, called water hammer, reaches it at over 1000 m/s."],
  ["f","drop4","Beyond the front, the bar and the water carry on as before."]],
 s:"Cross and Wheatland, “Modeling a falling slinky”, Am. J. Phys. 80, 1051 (2012). The formula with a weight on the end is derived for this lab and checked against its 40-coil simulation."},
"x-roche":{t:"Where moons turn into rings",
 l:"Bring a moon close enough to its planet and the planet pulls it to pieces. How close depends only on how dense the two bodies are.",
 b:[["h","Two pulls on one rock"],
  ["p","Picture a loose rock on the side of the moon that faces the planet. The moon's gravity holds it down. The planet pulls on it too, and a little harder than it pulls the moon as a whole, because the rock is closer. That extra pull is the tide, and it points away from the moon."],
  ["f","roche1","A loose rock on the near side of the moon. Not to scale."],
  ["p","The moon's gravity on the rock is the same at any distance, but the tide grows quickly as the moon comes in. Halve the distance d and the tide is eight times stronger."],
  ["e","\\dfrac{\\text{tide}}{\\text{moon's gravity}}=2\\,\\dfrac{\\rho_{\\text{planet}}}{\\rho_{\\text{moon}}}\\left(\\dfrac{R}{d}\\right)^{3}","tide / moon's gravity = 2·(ρ planet/ρ moon)·(R/d)³"],
  ["p","Only the two densities ρ and the distance in planet radii R remain. A solid moon sheds rock once the tide equals its gravity, at 1.26 radii when the densities match. A moon that can flow stretches toward the planet, which strengthens the tide on its ends, so it comes apart much farther out, at 2.44 radii."],
  ["f","roche2","Drawn for equal densities. A fluid moon fails where the tide is only 14 % of its gravity."],
  ["p","Once a moon is in pieces, each piece keeps its own orbit. Inner pieces go around faster than outer ones, so the rubble spreads along the orbit until it closes into a ring."],
  ["f","roche4","Three pieces that start in a line, one orbit later."],
  ["h","Living inside the limit"],
  ["p","Saturn's main rings lie almost entirely inside the limit for ice. Phobos already orbits inside the limit of Mars and survives because rock has strength, though one study gives it 20 to 40 million years. The International Space Station flies far inside Earth's limit, held together by bolts where a moon has only gravity."],
  ["f","roche3","Distances from each planet's centre, in planet radii. The orange marks are the limits for a fluid moon."]],
 s:"Roche (1849); Darwin (1910); NASA NSSDC planetary fact sheets; Black and Mittal, Nature Geoscience (2015)."},
"x-pi":{t:"Counting collisions gives the digits of pi",
 l:"Slide a heavy block at a light one that sits in front of a wall, and count every hit. With a block 100 times heavier you count 31. With one 10 000 times heavier you count 314. Each factor of 100 gives one more digit of pi.",
 b:[["h","Where the circle hides"],
  ["p","Pi means a circle, and here the circle comes from energy. The blocks bounce without losing energy, so the total kinetic energy never changes."],
  ["e","\\tfrac12\\,m v^2+\\tfrac12\\,M V^2=\\text{constant}","½·m·v² + ½·M·V² = constant"],
  ["p","Plot the two speeds against each other, each multiplied by the square root of its block's mass, and constant energy means a constant distance from the origin. So the two blocks together are a point on a circle."],
  ["f","pi1","Both blocks as one point, for a heavy block four times the light one. Six hits carry it round the circle."],
  ["p","A hit between the blocks keeps their total momentum, which moves the point along a sloped line. A hit on the wall reverses the light block, so the point jumps straight across. Either way it lands the same angle 2θ further round, where {{\\tan\\theta=\\sqrt{m/M}|tan θ = √(m/M)}}."],
  ["p","The hits end when the heavy block leaves faster than the light one can follow. By then the point has used almost the whole circle. So the count is the number of steps of 2θ that fit into 2π. For a mass ratio of 100, θ is almost exactly 0.1, and 31 steps fit."],
  ["f","pi2","A mass ratio of 100."],
  ["f","pi3","Each factor of 100 in mass makes θ ten times smaller."],
  ["h","Where engineers meet it"],
  ["p","The same collision rule decides how a reactor slows its neutrons. A head-on hit passes on at most {{4mM/(m+M)^2|4mM/(m+M)²}} of the energy. So a neutron can give all its energy to a hydrogen nucleus of its own mass, but at most 28 % to a carbon nucleus twelve times heavier."],
  ["f","pi4","The most energy a neutron can pass on in one head-on hit."]],
 s:"Galperin, “Playing pool with pi”, Regular and Chaotic Dynamics 8, 375 (2003). MIT course 22.05, lecture 14, on neutron moderation."},
"x-brach":{t:"The fastest slide and the same-time bowl",
 l:"A bead sliding from one point down to another gets there sooner on a curve than on the straight ramp. When the finish is far away, the winning curve even dips below the finish and climbs back up to it.",
 b:[["h","Why the longer path wins"],
  ["p","With no friction, the bead's speed depends only on how far it has dropped, {{v=\\sqrt{2gy}|v = √(2gy)}}. The straight ramp is the shortest path, but the bead on it stays high, and therefore slow, for most of the trip. A path that falls steeply at the start gains speed early and keeps it for the rest of the way."],
  ["f","brach1","Both beads at the same five instants, 3 m across and 0.3 m down. When the bead on the curve arrives, the ramp bead has covered a fifth of its track."],
  ["p","Fall too steeply, though, and the path becomes too long. The best trade is the cycloid, the curve drawn by a point on the rim of a rolling wheel."],
  ["f","brach2","A wheel of radius r rolling under a line."],
  ["h","The same-time bowl"],
  ["p","Turn the cycloid into a bowl and beads released from any height reach the bottom at the same moment. A bead that starts higher has farther to go, but the bowl is steeper there, and the two effects cancel exactly. The time to the bottom is always"],
  ["e","t=\\pi\\sqrt{\\dfrac{r}{g}}","t = π·√(r/g)"],
  ["p","which is 0.693 s for the lab's bowl, where r is 0.477 m."],
  ["f","brach3","Track left to the bottom for four beads. All four arrive together."],
  ["h","Where engineers meet it"],
  ["p","Huygens used this in 1673 to make a pendulum clock keep time. He hung the pendulum between cycloid-shaped cheeks, so wide and narrow swings take equally long. Engine designers give the swinging weights that cancel vibration on a crankshaft the same kind of path, so they stay tuned at large swings."],
  ["f","brach4","The cheeks shorten the string as it swings out, and the bob follows a cycloid."]],
 s:"MacTutor, “The brachistochrone problem”. Huygens, Horologium Oscillatorium (1673). Denman, J. Sound and Vibration 159, 251 (1992)."},
"x-flip":{t:"The spin that flips itself",
 l:"Spin a T-handle in zero gravity and let go. With nothing touching it, it flips over, spins on, flips back, and keeps doing so. Spun about either of its other two axes, the same handle stays steady.",
 b:[["h","Three axes, and one that will not hold"],
  ["p","Every rigid body has three natural axes to spin about. Each has its own moment of inertia, which says how hard the body is to spin that way. Number them from the smallest inertia to the largest."],
  ["f","flip1","The lab's handle. The stem is the middle axis."],
  ["p","No spin is ever perfectly aligned, so there is always a small wobble. About axis 1 or axis 3 the wobble only circles the axis, which keeps it small. About axis 2 the wobble feeds itself, and grows by the same factor in every equal time."],
  ["f","flip2","How a small wobble moves."],
  ["e","\\lambda=\\omega_2\\sqrt{\\dfrac{(I_2-I_1)(I_3-I_2)}{I_1\\,I_3}}","λ = ω₂·√((I₂ − I₁)·(I₃ − I₂)/(I₁·I₃))"],
  ["p","Here ω₂ is the spin rate and λ the growth rate. For the lab's handle λ is 6.6 per second, so the wobble grows tenfold every 0.35 s. That is why a tidier start hardly helps."],
  ["f","flip3","A wobble 10 000 times smaller buys four tenfold steps, and the flip still comes."],
  ["h","Where engineers meet it"],
  ["p","Explorer 1, the first US satellite, was built in 1958 to spin about its long axis, the one with the smallest inertia. That spin is steady only for a perfectly rigid body. Explorer's flexible parts lost energy, and it did not keep the spin. A body that loses energy settles about its axis of largest inertia, so spacecraft that are kept steady by spinning are built to spin about that axis from the start."],
  ["f","flip4","A long body that loses energy ends up turning end over end."]],
 s:"Poinsot (1834). Likins, JPL Technical Report 32-860, on Explorer 1. The growth rate comes from Euler's equations for a small wobble."},
"x-wave":{t:"Fifteen pendulums that line up again",
 l:"Fifteen pendulums of slightly different lengths start swinging together. They slip out of step into a travelling wave, and then into what looks like a jumble. At exactly 30 seconds they form two rows, and at 60 seconds they are back in one line.",
 b:[["h","Each one keeps its own time"],
  ["p","Nothing connects the pendulums. For small swings, the time one swing takes depends only on the length, {{T=2\\pi\\sqrt{L/g}|T = 2π√(L/g)}}. The lengths are chosen so that the longest makes 51 swings in a minute, the next 52, and so on up to 65."],
  ["f","wave1","Each pendulum is tuned to fit one more swing into a minute than the one before."],
  ["p","So each pendulum gains exactly one swing a minute on its longer neighbour, and after t seconds it is t/60 of a swing ahead. At 30 s that is half a swing, which puts neighbours exactly opposite, and you see two rows. At 20 s it is a third of a swing, which makes three groups that move in step. At 60 s it is a whole swing, and a whole swing ahead looks the same as level."],
  ["f","wave2","Seen from above. A wave at 7 s, three groups in step at 20 s, two rows at 30 s."],
  ["h","Where engineers meet it"],
  ["p","What you are watching is sampling. The bobs are fifteen samples of a smooth wave, and once neighbours differ by more than half a swing, the eye joins the dots into a slower wave that is not there. An instrument that measures a signal too rarely reports slow changes that are not in the signal, for the same reason. A strobe light uses the effect on purpose. Flash once per turn and a spinning shaft looks still, so the flash rate gives the shaft speed."],
  ["f","wave3","At 57 s. Two waves pass through the same fifteen bobs, and the eye picks the slow one."]],
 s:"Harvard Natural Sciences Lecture Demonstrations, “Pendulum waves”. Flaten and Parendo, Am. J. Phys. 69, 778 (2001)."},
"x-double":{t:"Two double pendulums that cannot stay together",
 l:"Release two identical double pendulums side by side, one of them a tenth of a degree off. For four seconds you cannot tell them apart, and then they go completely different ways. Starting them a hundred times closer buys only two more seconds.",
 b:[["h","Where the difference grows"],
  ["p","Nothing here is random. The arms follow exact equations, so the same start always gives the same motion. The trouble is what the motion does to a small difference. At high energy the lower arm keeps arriving almost balanced above its joint, and there a tiny difference decides which way it falls."],
  ["f","double1","Two pendulums a hair apart reach the balance point and fall opposite ways."],
  ["p","Each such moment multiplies the gap between the two pendulums, so the gap grows by a steady factor."],
  ["e","\\text{gap}(t)=\\text{gap}(0)\\,e^{\\lambda t}","gap(t) = gap(0)·e^(λ·t)"],
  ["p","In the lab at a 120° release, λ is about 2.4 per second, which is tenfold every second. So each extra decimal place of care at the start is worth about one more second."],
  ["f","double2","How long the two stay together, for the lab's four starts."],
  ["h","Where engineers meet it"],
  ["p","A load hanging below a crane hook is a double pendulum too, but its swings are small. Released from 30°, the lab's pendulums never part, because the lower arm never comes near the balance point. Small swings are the predictable case, and controllers that cancel them have been tested on a 10-ton bridge crane."],
  ["f","double3","Hook and load swing as two pendulums in a chain."]],
 s:"Lab numbers come from its own equations of motion. Crane tests by Vaughan, Karajgikar and Singhose."},
"x-lorenz":{t:"Three equations that never repeat",
 l:"In 1961 Edward Lorenz restarted a weather simulation from a printout. He typed .506 where the machine had stored .506127, and the new run drifted away from the old one until the two had nothing in common. The computer was working correctly. The equations had done it.",
 b:[["f","lorenz1","Three missing digits were enough."],
  ["h","Three numbers for a layer of fluid"],
  ["p","Lorenz reduced the problem to a layer of fluid heated from below and described it with three numbers. x is how fast the fluid turns over in its roll, and y and z describe the temperature."],
  ["f","lorenz2","Warm fluid rises, cool fluid sinks, and the layer turns over in rolls."],
  ["e","\\begin{aligned}\\frac{dx}{dt}&=\\sigma(y-x)\\\\[11pt]\\frac{dy}{dt}&=x(\\rho-z)-y\\\\[11pt]\\frac{dz}{dt}&=xy-\\beta z\\end{aligned}","dx/dt = σ·(y − x),  dy/dt = x·(ρ − z) − y,  dz/dt = x·y − β·z"],
  ["p","σ and β are held at 10 and 8/3, and ρ is how hard the layer is heated. With gentle heating the roll settles to a steady speed. Above ρ = 24.74 no steady roll is stable. The roll speeds up, reverses, and never repeats, and two starts 0.00001 apart end up unrelated."],
  ["f","lorenz3","The gap between two runs at ρ = 28. Each step up the scale is a factor of 100."],
  ["h","Where engineers meet it"],
  ["p","Weather centres plan around this. The European centre ECMWF runs 51 forecasts from slightly different starts, and the spread between them shows how far ahead the forecast can be trusted. The equations describe hardware too. A closed loop of fluid, heated at the bottom and cooled at the top, reverses its flow the way they predict."],
  ["f","lorenz4","The Lorenz equations run 51 times from almost the same start."]],
 s:"Lorenz, “Deterministic nonperiodic flow”, J. Atmos. Sci. 20, 130 (1963). APS News, January 2003. ECMWF ensemble prediction system. Gorman, Widmann and Robbins, Physica D 19, 255 (1986)."},
"x-gyro":{t:"The wheel that turns sideways",
 l:"Hold a spinning flywheel by one end of its axle and let the other end go. It does not drop. It swings slowly around the support, and the slower the wheel spins, the faster it goes around.",
 b:[["h","What the torque can do"],
  ["p","Gravity still pulls the wheel down. The pull acts at a distance r from the pivot, so it makes a torque {{\\tau=mgr|τ = m·g·r}}, a turning effect that tries to tip the axle over. A wheel that is not spinning does tip."],
  ["f","gyro1","Seen from the side."],
  ["p","A spinning wheel has angular momentum {{L=I\\omega|L = I·ω}}, its moment of inertia times its spin rate, and L points along the axle. A torque changes angular momentum in the torque's own direction, and this torque is horizontal and always at right angles to the axle. So it cannot make L longer or shorter. It can only swing L sideways, and the axle goes with it."],
  ["f","gyro2","Seen from above. Each moment the torque adds a small sideways piece to L."],
  ["e","\\Omega=\\dfrac{\\tau}{L}=\\dfrac{m g r}{I\\omega}","Ω = τ/L = m·g·r/(I·ω)"],
  ["p","The less angular momentum there is, the faster the same torque turns it, which is why a slower wheel circles faster."],
  ["f","gyro3","The lab's wheel, with r at 50 mm."],
  ["h","Where engineers meet it"],
  ["p","The International Space Station steers this way. It carries four control moment gyroscopes, each a wheel spinning at 6600 rpm that stores 4760 N·m·s. Tilting a wheel's axle turns the station, and no propellant is used. Pilots meet the effect in propeller aircraft. When a tailwheel aircraft lifts its tail on take-off, the spinning propeller swings the nose sideways."]],
 s:"NASA technical report 20100021932, on the station's control moment gyroscopes. FAA Pilot's Handbook of Aeronautical Knowledge."},
"x-galton":{t:"Order from coin tosses",
 l:"Drop one ball through a board of pegs and nobody can say where it will land. Drop a few hundred and you can draw the shape of the pile before the first ball falls.",
 b:[["h","Count the routes"],
  ["p","At every peg the ball goes left or right, like a coin toss. After ten rows, the bin it lands in depends only on how many times it went right, and the order does not matter. So the question becomes how many different routes lead to each bin. One route reaches the far left bin, which is left every time. But 252 routes end in the middle bin, out of 1024 in all. Every route is equally likely, so the middle bin collects about a quarter of the balls."],
  ["f","galton1","One of the 252 routes to the middle, and the only route to the far left."],
  ["p","Counting routes this way gives the pattern called the binomial distribution, and as the rows increase its outline approaches the bell-shaped normal curve. The width of the pile is {{\\sqrt{np(1-p)}|√(n·p·(1 − p))}}, which is 1.58 bins for n = 10 rows and an even chance p."],
  ["f","galton2","The route counts as a pile."],
  ["h","Where engineers meet it"],
  ["p","This is why tolerances do not simply add. Four parts at ±0.10 mm could be off by ±0.40 mm in the worst case, but that needs all four errors to fall the same way. Independent errors mostly cancel. So a realistic estimate squares the four tolerances, adds them and takes the square root, which gives ±0.20 mm. Measurement uncertainty is combined by the same rule."],
  ["f","galton3","Four parts in a row, each ±0.10 mm."]],
 s:"De Moivre (1733). JCGM 100:2008, Guide to the expression of uncertainty in measurement. Galton's board is kept at University College London."}
};

/* ---------- template ---------- */
/* shading for the pictures, once per sheet: m = a ball lit from the upper left, br = a brass cylinder from the side,
   sv / ih = a bar lit from above. Stop colours are mixed from each material's own tone (--c), per theme. */
const DEF394=(()=>{const ball=m=>`<radialGradient id="g394${m}" cx=".36" cy=".3" r=".78" style="--c:var(--${m}F)"><stop offset="0" class="h"/><stop offset=".5" class="m"/><stop offset="1" class="d"/></radialGradient>`;
 const bar=(id,m)=>`<linearGradient id="g394${id}" x1="0" y1="0" x2="0" y2="1" style="--c:var(--${m}F)"><stop offset="0" class="h"/><stop offset=".45" class="m"/><stop offset="1" class="d"/></linearGradient>`;
 return `<svg class="df394" width="0" height="0" aria-hidden="true" focusable="false"><defs>${["ga","rk","ma","ea"].map(ball).join("")}${ball("bz")}${bar("sv","st")}${bar("ih","ic")}${bar("sr","rk")}${bar("sa","al")}`+
  `<linearGradient id="g394br" x1="0" y1="0" x2="1" y2="0" style="--c:var(--brF)"><stop offset="0" class="d"/><stop offset=".3" class="h"/><stop offset=".62" class="m"/><stop offset="1" class="d"/></linearGradient></defs></svg>`})();
function st394Html(id){const s=STORY394[id],e=typeof esc=="function"?esc:(x=>x);
 const inl=h=>h.replace(/(\d) (?=(?:N|m|s|kg|mm|rpm|R|%|m\/s|rad\/s|N·m·s)(?![A-Za-z]))/g,"$1\u00a0").replace(/\{\{(.+?)\|([^|{}]*)\}\}/g,(m,t,f)=>`<span class="tx394" data-tex="${e(t)}">${f}</span>`);
 let h=`<article class="st377 st394">${DEF394}<h2>${e(s.t)}</h2><p class="ld394">${inl(s.l)}</p>`;
 s.b.forEach(b=>{
  if(b[0]=="h")h+=`<h3>${e(b[1])}</h3>`;
  else if(b[0]=="p")h+=`<p>${inl(b[1])}</p>`;
  else if(b[0]=="e")h+=`<div class="eq394" data-tex="${e(b[1])}"><span class="mono">${e(b[2])}</span></div>`;
  else if(b[0]=="f"){let g="";try{g=FIG394[b[1]]()}catch(x){g=""}
   if(g)h+=`<figure class="fg394" data-fig="${b[1]}">${g}<figcaption>${inl(b[2])}</figcaption></figure>`}});
 return h+`<p class="src394">Sources. ${e(s.s)}</p><button class="btn ghost" onclick="closeSheet()">Back to the lab</button></article>`}
function st394Tex(root,K){
 root.querySelectorAll(".tx394").forEach(x=>{try{x.innerHTML=K.renderToString(x.dataset.tex,{throwOnError:true});x.classList.add("on")}catch(e){}});
 root.querySelectorAll(".eq394").forEach(x=>{try{x.innerHTML=K.renderToString(x.dataset.tex,{displayMode:true,throwOnError:true});x.classList.add("on")}catch(e){}});
 const fit=()=>root.querySelectorAll(".eq394.on").forEach(b=>{try{const k=b.querySelector(".katex");if(!k)return;k.style.fontSize="";const w=b.clientWidth,n=k.scrollWidth;
  if(w>0&&n>w)k.style.fontSize=(Math.max(.55,(w-2)/n)*1.12).toFixed(3)+"em"}catch(e){}});
 requestAnimationFrame(fit)}
try{const _st394=study377;study377=function(id){
 if(!STORY394[id]||typeof FIG394!="object")return _st394.apply(this,arguments);
 try{sheet(st394Html(id),null,"sh377 sh394");
  const root=document.querySelector(".st394");
  if(root&&typeof loadKatex60=="function")loadKatex60().then(K=>{if(K&&root.isConnected)st394Tex(root,K)}).catch(()=>{})}catch(e){return _st394.apply(this,arguments)}}}catch(e){}

/* ---------- type and picture styles ----------
   Sizes in rem so a larger text setting scales the prose (the pictures keep their own size and never reflow).
   Title 28/800, lead 19/500, heading 21/700, body 18/400 on 1.6, caption 13.5/500. Headings and title use --tx;
   body is one step softer; captions and sources use --mu. All pass WCAG AA on the sheet (--s1) in both themes.
   Picture palette: ink lines, hairlines, material tones, and blue / orange only where they carry meaning
   (blue = the quantity being followed, orange = the key point). Dark and light are set separately. */
try{const s=document.createElement("style");s.id="css394";s.textContent=`
.st394{--bd:#D5DBE3;--k:#C6CED8;--k2:#8894A3;--hr:#39434F;--sf:#1B222C;--stF:#56616F;--stS:#B3BDC9;--stB:#5D6876;--svF:#56616F;--ihF:#9DB7CB;--bzF:#A8843A;--srF:#6A625B;--saF:#8C97A4;--alF:#8C97A4;--alS:#CCD4DD;--brF:#A8843A;--brS:#E6C777;
 --rkF:#6A625B;--rkS:#B5AA9D;--gaF:#B99A62;--gaS:#E3CB98;--icF:#9DB7CB;--icS:#D3E3EE;--waF:#24405F;--maF:#9A5B44;--maS:#D79B82;--eaF:#3F6B7E;--eaS:#9CC3D3;
 --bl:#5C9DFF;--blT:#86B6FF;--or:#FF9838;--orT:#FFAE63;padding:6px 2px 10px}
[data-theme=light] .st394{--bd:#27303B;--k:#2C3541;--k2:#687483;--hr:#CFD6DE;--sf:#F0F3F7;--stF:#C5CDD6;--stS:#56616F;--stB:#A9B2BD;--svF:#C5CDD6;--ihF:#D4E4EF;--bzF:#DDBD6B;--srF:#BDB2A6;--saF:#DDE2E8;--alF:#DDE2E8;--alS:#6B7786;--brF:#DDBD6B;--brS:#86661B;
 --rkF:#BDB2A6;--rkS:#6B6157;--gaF:#E2CFA4;--gaS:#8E7440;--icF:#D4E4EF;--icS:#6D8799;--waF:#CFE2F7;--maF:#D9A48E;--maS:#8A4A33;--eaF:#A9CBD9;--eaS:#3F6B7E;
 --bl:#2F74F0;--blT:#1D5BCB;--or:#E8790F;--orT:#A85200}
.st394 h2{font-size:1.75rem;line-height:1.14;font-weight:800;letter-spacing:-.02em;color:var(--tx);margin:4px 0 14px;text-wrap:balance}
.st394 .ld394{font-size:1.1875rem;line-height:1.45;font-weight:500;color:var(--tx);margin:0 0 6px}
.st394 h3{font-size:1.3125rem;line-height:1.25;font-weight:700;letter-spacing:-.012em;color:var(--tx);margin:38px 0 10px;text-wrap:balance}
.st394 p{font-size:1.0625rem;line-height:1.6;font-weight:400;color:var(--bd);margin:0 0 18px}
.st394 .fg394{margin:26px 0 30px;padding:0}
.st394 .fg394 svg{display:block;width:100%;height:auto;overflow:visible}
.st394 figcaption{margin-top:12px;font-size:.84375rem;line-height:1.45;font-weight:500;color:var(--mu)}
.st394 .eq394{margin:4px 0 20px;text-align:center;color:var(--tx);max-width:100%;overflow-x:clip;overflow-y:visible;font-size:1.0625rem}
.st394 .eq394 .katex-display{margin:0;padding:.3em 0;overflow-x:clip;overflow-y:visible}.st394 .eq394 .katex{font-size:1.12em}
.st394 .tx394.on .katex{font-size:1em}
/* formula letters: upright and sturdy, no italics (Seth). One font for every letter, number and Greek letter:
   a custom formula font only has to replace --mf394 (b399: Tolerance Math, b388, with Inter behind it). Fences, roots and big operators keep KaTeX's own fonts. */
.st394{--mf394:"Tolerance Math","Inter",system-ui,-apple-system,"Segoe UI",sans-serif;--mw394:500}
.st394 .katex,.st394 .katex .mathnormal,.st394 .katex .mathit,.st394 .katex .mathrm,.st394 .katex .textrm,.st394 .katex .mord.text,.st394 .katex .mathbf,.st394 .katex .boldsymbol{font-family:var(--mf394);font-style:normal;font-weight:var(--mw394)}
.st394 .katex .mathnormal{margin-right:0!important}
.st394 .katex .msupsub .vlist>span{margin-left:.07em!important}
.st394 .src394{margin:36px 0 0;padding-top:14px;border-top:1px solid var(--line);font-size:.8125rem;line-height:1.5;font-weight:500;color:var(--mu)}
.st394 .btn{margin-top:18px;width:100%}
.f394 text{font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:12px;font-weight:600;fill:var(--tx);paint-order:stroke;stroke:var(--s1);stroke-width:3.5px;stroke-linejoin:round}
.f394 text.d{font-weight:500;fill:var(--mu)}
.f394 text.n,.f394 tspan.n{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-weight:500;font-size:11.5px}
.f394 text.g{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-weight:700;font-size:19px;letter-spacing:.02em}
.f394 text.tb,.f394 tspan.tb{fill:var(--blT)}.f394 text.to,.f394 tspan.to{fill:var(--orT)}.f394 tspan.d{fill:var(--mu);font-weight:500}
.f394 text.in{stroke:none}
.st394 .df394{position:absolute;pointer-events:none}
.df394 stop.h{stop-color:color-mix(in srgb,var(--c) 68%,#fff)}.df394 stop.m{stop-color:var(--c)}.df394 stop.d{stop-color:color-mix(in srgb,var(--c) 62%,#000)}
[data-theme=light] .df394 stop.h{stop-color:color-mix(in srgb,var(--c) 55%,#fff)}[data-theme=light] .df394 stop.d{stop-color:color-mix(in srgb,var(--c) 80%,#000)}
.f394 .k{fill:none;stroke:var(--k);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.f394 .k2{fill:none;stroke:var(--k2);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.f394 .h{fill:none;stroke:var(--hr);stroke-width:1;stroke-linecap:round}
.f394 .da{stroke-dasharray:2 4}
.f394 .b{fill:none;stroke:var(--bl);stroke-width:2.25;stroke-linecap:round;stroke-linejoin:round}
.f394 .o{fill:none;stroke:var(--or);stroke-width:2.25;stroke-linecap:round;stroke-linejoin:round}
.f394 .b1{fill:none;stroke:var(--bl);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.f394 .o1{fill:none;stroke:var(--or);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.f394 .fb{fill:var(--bl);stroke:none}.f394 .fo{fill:var(--or);stroke:none}.f394 .fk{fill:var(--k);stroke:none}.f394 .fk2{fill:var(--k2);stroke:none}
.f394 .fs{fill:var(--sf);stroke:none}.f394 .fbg{fill:var(--s1);stroke:none}
.f394 .st{fill:var(--stF);stroke:var(--stS);stroke-width:1.5;stroke-linejoin:round}
.f394 .sl{fill:none;stroke:var(--stS);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.f394 .sb{fill:none;stroke:var(--stB);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.f394 .sh{fill:none;stroke:var(--stS);stroke-width:.75;opacity:.55}
.f394 .br{fill:var(--brF);stroke:var(--brS);stroke-width:1.5;stroke-linejoin:round}
.f394 .rk{fill:var(--rkF);stroke:var(--rkS);stroke-width:1.5;stroke-linejoin:round}
.f394 .ga{fill:var(--gaF);stroke:var(--gaS);stroke-width:1.5;stroke-linejoin:round}
.f394 .al{fill:var(--alF);stroke:var(--alS);stroke-width:1.5;stroke-linejoin:round}
.f394 .bz{fill:var(--bzF);stroke:var(--brS);stroke-width:1.25}
.f394 .arm{fill:none;stroke:var(--stS);stroke-width:4;stroke-linecap:round}
.f394 .fan{fill:none;stroke:var(--bl);stroke-width:.6;stroke-linejoin:round;opacity:.3}
.f394 text.s{font-size:10.5px}
.f394 .ic{fill:var(--icF);stroke:var(--icS);stroke-width:1.5;stroke-linejoin:round}
.f394 .ma{fill:var(--maF);stroke:var(--maS);stroke-width:1.5}.f394 .ea{fill:var(--eaF);stroke:var(--eaS);stroke-width:1.5}
.f394 .wa{fill:var(--waF);stroke:none}
.f394 .ob{fill:var(--s1);stroke:var(--or);stroke-width:2}.f394 .bb{fill:var(--s1);stroke:var(--bl);stroke-width:2}.f394 .kb{fill:var(--s1);stroke:var(--k);stroke-width:1.5}`;
 document.head.appendChild(s)}catch(e){}
