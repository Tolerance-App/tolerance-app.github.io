/* Physics 1 · Motion in two dimensions (unit "2d"). Lesson data only; format in docs/PHYSICS.md.
   Written by Claude 2026-12-04 against b146. Demos: phys/demos-2d.js. No air resistance anywhere; g = 9.8 m/s².
   p1-2d-1  6 cards (G 1, F 1)  qs: mc×3, fill×3, order, match, spot          demo ph-shadows
   p1-2d-2  6 cards (G 2, F 1)  qs: mc×4, fill×3, order, match, spot          demo ph-proj
   p1-2d-3  6 cards (G 1, F 1)  qs: mc×3, fill×4, order, match, spot          demo ph-proj-h
   p1-2d-4  6 cards (G 2, F 1)  qs: mc×3, fill×4, order, match, spot          demo ph-river
   Calculus-only p1c-2d-1 is not written yet. */
PH.unit({course:"p1",section:"Describing motion",branch:"Motion in two dimensions",ready:true,
 eqb:{"p1-2d":["Projectiles",[
 ["Horizontal position","x = vx·t","x horizontal distance from launch (m), vx horizontal velocity, constant (m/s), t time (s)"],
 ["Vertical velocity","vy = vy0 − g·t","vy vertical velocity, up positive (m/s), vy0 initial vertical velocity (m/s), g = 9.8 m/s², t time (s)"],
 ["Height","y = y0 + vy0·t − ½·g·t²","y height (m), y0 launch height (m), vy0 initial vertical velocity (m/s), g = 9.8 m/s², t time (s)"],
 ["Time of flight, level ground","t = 2·vy0/g","t time in the air (s), vy0 initial vertical velocity (m/s), g = 9.8 m/s²"],
 ["Maximum height, level ground","H = vy0²/(2·g)","H rise above the launch point (m), vy0 initial vertical velocity (m/s), g = 9.8 m/s²"],
 ["Range, level ground","R = v0²·sin(2·θ)/g","R range (m), v0 launch speed (m/s), θ launch angle above horizontal, g = 9.8 m/s²"],
 ["Fall time, launched horizontally","t = √(2·h/g)","t time to fall (s), h drop height (m), g = 9.8 m/s²"],
 ["Relative velocity","vYG = vYW + vWG","vYG your velocity relative to the ground, vYW your velocity relative to the walkway (or water), vWG the walkway's (or water's) velocity relative to the ground; along one line, + one way and − the other"]]]}},[
{id:"p1-2d-1",lv:1,title:"Motion in a plane",demo:"ph-shadows",eqs:["p1-2d"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A basketball shot, a phone tossed onto a bed, water from a hose: they all curve [[the same way]]."},
      {t:"p",x:"The trick that solves all of them: treat the sideways motion and the up-down motion **separately**."}]},
  /* 1 · position and velocity vectors · no interaction */
  {p:[{t:"vars",lab:"In two dimensions",vars:[["x, y","position: across and up, in m"],["v_x, v_y","velocity components, in m/s"]]},
      {t:"p",x:"Each pair is the x and y components of one vector: position $r$ and velocity $v$."},
      {t:"take",x:"Each component follows its own straight-line motion, the kind you already know."}]},
  /* 2 · independence · Guess */
  {p:[{t:"p",x:"A ball rolls off a table at 2 m/s. At the same moment, another ball is dropped from the same height."},
      {t:"take",x:"Sideways speed doesn't change how long a fall takes. Up-down and sideways are independent."}],
   g:{at:1,q:"Which ball hits the floor first?",o:[
    ["They land together",1,"Both start with no vertical velocity and fall with g, so their heights match the whole way down."],
    ["The dropped ball",0,"The rolling ball travels further, but its sideways motion doesn't slow its fall."],
    ["The rolling ball",0,"Its sideways speed doesn't make it fall faster. Like the dropped ball, it starts with no vertical velocity."]]}},
  /* 3 · x motion · Fill "steady" */
  {p:[{t:"p",x:"Without air resistance, nothing pushes the ball sideways once it's thrown: $a_x = 0$."},
      {t:"p",x:"So its shadow on the ground moves at a [[steady]] speed."},
      {t:"eq",eq:"x = x_0 + v_x t",cap:"no air resistance · v_x never changes"}]},
  /* 4 · y motion · no interaction */
  {p:[{t:"p",x:"Vertically, the ball is in free fall, exactly like a ball thrown straight up. Take up as positive:"},
      {t:"eq",eq:"v_y = v_{0y} − g t",cap:"no air resistance · g = 9.8 m/s²"},
      {t:"eq",eq:"y = y_0 + v_{0y} t − ½ g t^2",cap:"same conditions"},
      {t:"take",x:"For a ball dropped or launched horizontally from height h, h = ½gt², so t = √(2h/g)."}]},
  /* 5 · recombine · worked. √(6.0² + 8.0²) = 10.0; atan(8.0/6.0) = 53.1° */
  {p:[{t:"p",x:"At some instant a ball has $v_x$ = 6.0 m/s and $v_y$ = −8.0 m/s (falling). Put them back together:"},
      {t:"step",f:"speed = √{6.0^2 + 8.0^2}",v:"10.0",u:"m/s"},
      {t:"step",f:"angle = tan^{-1}(8.0 / 6.0)",v:"53.1°",u:"below horizontal",fin:1},
      {t:"take",x:"Split into components to solve, then [[combine]] for the speed and direction."}]}
 ],
 qs:[
  {t:"mc",q:"A ball rolls off a table at 3 m/s while a second ball is dropped from the same height at the same instant. No air resistance. What happens?",ans:"They hit the floor at the same time",wrong:["The dropped ball lands first","The rolling ball lands first","It depends on the masses"],
   why:"Both start with zero vertical velocity and fall with acceleration g, so they reach the floor together. The sideways speed only changes where the rolling ball lands. Mass doesn't change g."},
  /* √(3² + 4²) = 5.0 */
  {t:"fill",q:"A ball's velocity has components vₓ = 3.0 m/s and vᵧ = 4.0 m/s. What is its speed?",a:5,tol:0.02,unit:"m/s",
   why:"Speed = √(3.0² + 4.0²) = 5.0 m/s. 7.0 m/s adds the components as plain numbers, but they're at right angles."},
  {t:"mc",q:"A ball is thrown at an angle. Ignoring air resistance, what happens to its horizontal velocity during the flight?",ans:"It stays the same",wrong:["It decreases steadily","It drops to zero at the top","It increases as the ball falls"],
   why:"No horizontal force acts, so aₓ = 0 and vₓ never changes. Only the vertical velocity changes (by 9.8 m/s each second). At the top it's vᵧ that is zero."},
  /* 8.0 × 2.5 = 20 */
  {t:"fill",q:"A ball moves sideways at a steady 8.0 m/s while it falls. How far does it travel horizontally in 2.5 s?",a:20,tol:0.02,unit:"m",
   why:"x = vₓt = 8.0 × 2.5 = 20 m. The fall doesn't change the sideways motion."},
  {t:"mc",q:"A ball is thrown up at an angle. What is its acceleration at the top of its path?",ans:"9.8 m/s² downward",wrong:["Zero","9.8 m/s² forward","It points along the path"],
   why:"Gravity is the only force, the whole flight: aₓ = 0 and aᵧ = −9.8 m/s². At the top vᵧ = 0, but the acceleration is still g downward."},
  /* 10.0 − 9.8 × 1.5 = −4.7 */
  {t:"fill",q:"A ball leaves the ground with vᵧ = 10.0 m/s upward (up positive). What is vᵧ after 1.5 s?",a:-4.7,tol:0.02,unit:"m/s",
   why:"vᵧ = 10.0 − 9.8 × 1.5 = −4.7 m/s: it's already falling. +4.7 drops the sign; 24.7 adds gt instead of subtracting it."},
  /* t = √(2h/g): 1 m → 0.452 s, 5 m → 1.01 s, 10 m → 1.43 s, 20 m → 2.02 s */
  {t:"order",q:"Balls are launched horizontally from different heights at different speeds. Rank them by time in the air, shortest first.",items:["1 m high at 20 m/s","5 m high at 2 m/s","10 m high at 0 m/s (dropped)","20 m high at 1 m/s"],
   why:"For a horizontal launch, the fall time is √(2h/g): 0.45, 1.01, 1.43 and 2.02 s. Only the height matters. The fastest throw lands first because it starts lowest."},
  {t:"match",q:"A ball flies through the air with no air resistance. Match each quantity to how it behaves.",pairs:[["vₓ","stays constant"],["vᵧ","changes by 9.8 m/s every second"],["aₓ","zero"],["aᵧ","9.8 m/s² downward"]],
   why:"Gravity pulls only downward, so all the change is in the vertical motion: aᵧ = −g makes vᵧ change; aₓ = 0 keeps vₓ fixed."},
  /* t = 1.0 s; x = 10 m; vy = −9.8; speed √(100 + 96.0) = 14.0 m/s */
  {t:"spot",q:"A ball is thrown horizontally at 10 m/s from 4.9 m up. Which line first goes wrong?",lines:["Vertically, it starts with vᵧ = 0.","4.9 = ½(9.8)t², so t = 1.0 s.","Horizontally, x = 10 × 1.0 = 10 m.","Landing speed = 10 + 9.8 = 19.8 m/s."],bad:3,
   why:"At landing vₓ = 10 m/s and vᵧ = −9.8 m/s are at right angles, so the speed is √(10² + 9.8²) = 14.0 m/s, not their sum."}
 ]},

{id:"p1-2d-2",lv:2,title:"Projectiles from level ground",demo:"ph-proj",eqs:["p1-2d"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"Kick a ball at 30°, 45° and 60° with the same speed. Which goes furthest?"},
      {t:"p",x:"On level ground with no air resistance, physics gives an exact answer, and two of them [[tie]]."}]},
  /* 1 · launch components · worked. 20.0 cos30 = 17.3; 20.0 sin30 = 10.0 */
  {p:[{t:"p",x:"Start by splitting the launch velocity: $v_0$ = 20.0 m/s at 30.0° above the horizontal."},
      {t:"step",f:"v_x = 20.0 cos 30.0°",v:"17.3",u:"m/s"},
      {t:"step",f:"v_{0y} = 20.0 sin 30.0°",v:"10.0",u:"m/s",fin:1},
      {t:"take",x:"vₓ stays 17.3 m/s for the whole flight. vᵧ starts at 10.0 m/s and [[falls]] by 9.8 m/s each second."}]},
  /* 2 · at the top · Guess */
  {p:[{t:"p",x:"At the top of the path the ball stops rising: $v_y = 0$."},
      {t:"take",x:"Only vᵧ is zero at the top. The ball is still moving sideways at vₓ = 17.3 m/s."}],
   g:{at:1,q:"What is the ball's speed at the top?",o:[
    ["17.3 m/s",1,"vᵧ = 0 there, but vₓ never changed, so the speed is vₓ."],
    ["Zero",0,"Only the vertical part is zero. If the speed were zero, the ball would drop straight down from the top."]]}},
  /* 3 · time and height · no interaction. 2 × 10.0/9.8 = 2.04 s; 10.0²/19.6 = 5.10 m */
  {p:[{t:"eq",eq:"t = 2 v_{0y} / g",cap:"time of flight · level ground, no air resistance"},
      {t:"eq",eq:"H = v_{0y}^2 / (2g)",cap:"highest point above the ground · same conditions"},
      {t:"vt",l:"v₀ᵧ = 10.0 m/s",v:"t = 2.04 s,  H = 5.10",u:"m"}]},
  /* 4 · range · Fill "longest". 17.3 × 2.04 = 35.3 m; 45°: 20.0²/9.8 = 40.8 m */
  {p:[{t:"step",f:"R = v_x t = 17.3 × 2.04",v:"35.3",u:"m"},
      {t:"eq",eq:"R = v_0^2 sin 2θ / g",cap:"level ground, no air resistance"},
      {t:"p",x:"$sin 2θ$ is largest at θ = 45°, so 45° gives the [[longest]] range."},
      {t:"vt",l:"20.0 m/s at 45°",v:"R = 40.8",u:"m"}]},
  /* 5 · complementary angles · Guess. 60°: same R 35.3 m; t = 2 × 17.3/9.8 = 3.53 s */
  {p:[{t:"p",x:"Now kick at 60° with the same 20.0 m/s."},
      [{t:"pc",l:"30°",c:"flat and quick",v:"35.3 m, 2.04 s"},{t:"pc",l:"60°",c:"high and slow",v:"35.3 m, 3.53 s"}],
      {t:"take",x:"Angles that add to 90° land at the same spot on level ground. The higher one stays up longer."}],
   g:{at:1,q:"With the same speed, where does the 60° kick land compared with the 30° kick?",o:[
    ["At the same spot",1,"sin(2 × 60°) = sin 120° = sin 60° = sin(2 × 30°)."],
    ["Further",0,"It goes higher and stays up longer, but moves sideways more slowly. The two effects cancel exactly."],
    ["Closer",0,"It moves sideways more slowly, but it stays in the air longer, so the range is the same."]]}}
 ],
 qs:[
  /* 25.0 at 37.0°: vx = 19.97, vy = 15.05; t = 3.07 s */
  {t:"fill",q:"A ball is kicked at 25.0 m/s, 37.0° above level ground. How long is it in the air?",a:3.07,tol:0.02,unit:"s",
   why:"v₀ᵧ = 25.0 sin 37.0° = 15.0 m/s; t = 2v₀ᵧ/g = 30.1/9.8 = 3.07 s. 1.54 s is only the way up; 4.08 s uses 25.0 cos 37.0° (the horizontal part)."},
  {t:"fill",q:"Same kick: 25.0 m/s at 37.0°, level ground. What is its range?",a:61.3,tol:0.02,unit:"m",
   why:"vₓ = 25.0 cos 37.0° = 20.0 m/s; R = vₓt = 20.0 × 3.07 = 61.3 m (or v₀² sin 2θ / g = 625 × 0.961 / 9.8). 46.2 m multiplies by v₀ᵧ instead of vₓ."},
  {t:"fill",q:"Same kick: 25.0 m/s at 37.0°. How high does the ball rise?",a:11.55,tol:0.02,unit:"m",
   why:"H = v₀ᵧ²/(2g) = 15.0²/19.6 = 11.5 m. 23.1 m forgets the 2; 31.9 m uses the full 25.0 m/s instead of the vertical part."},
  /* 20 at 60°: vx = 10 */
  {t:"mc",q:"A ball is launched at 20 m/s at 60° above the horizontal. What is its speed at the top of its path?",ans:"10 m/s",wrong:["0 m/s","17.3 m/s","20 m/s"],
   why:"At the top vᵧ = 0, and vₓ = 20 cos 60° = 10 m/s all flight, so the speed is 10 m/s. 0 forgets vₓ; 17.3 is the launch vᵧ; 20 is the launch speed."},
  {t:"mc",q:"On level ground with no air resistance, which launch angle gives the longest range for a given speed?",ans:"45°",wrong:["30°","60°","90°"],
   why:"R = v₀² sin 2θ / g, and sin 2θ peaks at 2θ = 90°. 30° and 60° tie at a shorter range; 90° goes straight up and lands where it started."},
  {t:"mc",q:"A ball launched at 15° lands 20 m away on level ground. At what other angle would the same launch speed land it 20 m away?",ans:"75°",wrong:["30°","45°","60°"],
   why:"Angles that add to 90° give the same range: sin(2 × 75°) = sin 150° = sin 30° = sin(2 × 15°). 45° would go further; 30° and 60° land elsewhere."},
  /* t ∝ sin θ: 20° < 45° < 60° < 80° */
  {t:"order",q:"Four balls are launched at the same speed from level ground. Rank them by time in the air, shortest first.",items:["20°","45°","60°","80°"],
   why:"t = 2v₀ sin θ / g, so a steeper launch always stays up longer (sin 20° = 0.34 up to sin 80° = 0.98). Range peaks at 45°, but time keeps rising with the angle."},
  {t:"match",q:"Match each quantity to what it does during a projectile's flight (no air resistance).",pairs:[["vₓ","stays the same"],["vᵧ","is zero at the top"],["acceleration","9.8 m/s² downward the whole time"],["speed","is smallest at the top"]],
   why:"vₓ is fixed and vᵧ passes through zero at the top, so the speed √(vₓ² + vᵧ²) is smallest there. The acceleration never changes."},
  /* vx = vy = 10.6; t = 2.16 s; R = 22.96 m */
  {t:"spot",q:"A student finds the range of a ball launched at 15 m/s at 45° on level ground. Which line first goes wrong?",lines:["vₓ = v₀ᵧ = 15 cos 45° = 10.6 m/s.","Time of flight = 10.6 / 9.8 = 1.08 s.","Range = 10.6 × 1.08 = 11.5 m."],bad:1,
   why:"v₀ᵧ/g = 1.08 s is only the time to the top. The flight is twice that, 2.16 s, so R = 10.6 × 2.16 = 23.0 m (check: 15²/9.8 = 23.0 m)."},
  {t:"mc",q:"The figure shows two paths with the same launch speed, landing at the same spot. Which ball is in the air longer?",ans:"B, the higher path",wrong:["A, the lower path","Both the same, since they land together","Can't tell without the speed"],
   fig:{cap:"Paths of two balls launched at the same speed.",plot:{x:"x (m)",y:"y (m)",xr:[0,40],yr:[0,16],xs:10,ys:5,h:150,lines:[{fn:"x*0.5774-x*x*0.01633",from:0,to:35.35,l:"A",lat:[6,4.8]},{fn:"x*1.732-x*x*0.049",from:0,to:35.35,c:"orange",l:"B",lat:[10,10.6]}]}},
   why:"The higher path has the larger vᵧ, and time of flight is 2v₀ᵧ/g, so B is up longer (3.53 s against 2.04 s for a 20 m/s launch at 60° and 30°). They land at the same spot, not at the same time."}
 ]},

{id:"p1-2d-3",lv:3,title:"Launched horizontally or from a height",demo:"ph-proj-h",eqs:["p1-2d"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"A delivery drone flying forward lets go of a package. Where does it land?"},
      {t:"p",x:"Not where it was let go, and not behind the drone either."}]},
  /* 1 · package keeps the drone's speed · Guess */
  {p:[{t:"p",x:"The drone flies level at 12 m/s and releases the package. Ignore air resistance."},
      {t:"take",x:"The package keeps moving sideways at the drone's 12 m/s, so it stays right under the drone all the way down."}],
   g:{at:1,q:"Where is the package when it hits the ground?",o:[
    ["Directly below the drone",1,"Both move sideways at 12 m/s, so they stay lined up."],
    ["Directly below the release point",0,"The package keeps moving sideways after release, because it starts with the drone's velocity."],
    ["Behind the drone",0,"That's what air resistance would do. Without air, nothing slows its sideways motion."]]}},
  /* 2 · horizontal launch, worked. h = 20.0 m, v = 8.0 m/s: t = √(40/9.8) = 2.02 s; x = 16.2 m */
  {p:[{t:"eq",eq:"t = √{2h / g}",cap:"launched horizontally (v₀ᵧ = 0), no air resistance"},
      {t:"giv",rows:[["h","20.0","m"],["v_x","8.0","m/s"]]},
      {t:"step",f:"t = √{2 × 20.0 / 9.8}",v:"2.02",u:"s"},
      {t:"step",f:"x = 8.0 × 2.02",v:"16.2",u:"m",fin:1}]},
  /* 3 · landing velocity. vy = −9.8 × 2.02 = −19.8; speed √(64 + 392) = 21.4; atan(19.8/8.0) = 68.0° */
  {p:[{t:"p",x:"How fast is it going when it lands? Find each component, then combine."},
      {t:"step",f:"v_y = −9.8 × 2.02",v:"−19.8",u:"m/s"},
      {t:"step",f:"speed = √{8.0^2 + 19.8^2}",v:"21.4",u:"m/s",fin:1},
      {t:"rel",x:"Direction: tan⁻¹(19.8 / 8.0) = 68.0° below horizontal."}]},
  /* 4 · launched up from a roof, quadratic. 15.0 m/s at 30° from 10.0 m: vy0 = 7.50; t = (7.50 + √(56.25 + 196))/9.8 = 2.39 s */
  {p:[{t:"p",x:"A ball is thrown at 15.0 m/s, 30° up, from a 10.0 m roof, so $v_{0y}$ = 7.50 m/s. Set $y = 0$ at the ground:"},
      {t:"eq",eq:"0 = 10.0 + 7.50 t − 4.90 t^2",cap:"y = y₀ + v₀ᵧt − ½gt² with y = 0"},
      {t:"step",f:"t = (7.50 + √{252}) / 9.80",v:"2.39",u:"s",fin:1},
      {t:"take",x:"Keep the [[positive]] root. The negative one is a time before the throw."}]},
  /* 5 · range from height · Fill "less than". x = 15.0 cos30 × 2.39 = 13.0 × 2.39 = 31.0 m */
  {p:[{t:"vt",l:"x = 13.0 m/s × 2.39 s",v:"x = 31.0",u:"m"},
      {t:"p",x:"From a height, the angle with the longest range is [[less than]] 45°."},
      {t:"p",x:"The ball gets extra fall time from the height anyway, so a flatter throw, with more of its speed sideways, goes farther."}]}
 ],
 qs:[
  {t:"mc",q:"From the top of a 20 m cliff, one stone is dropped and another is thrown horizontally at 15 m/s at the same moment. No air resistance. Which reaches the ground first?",ans:"They land at the same time",wrong:["The dropped stone","The thrown stone","It depends on their masses"],
   why:"Both start with vᵧ = 0 and fall with g, so the fall takes √(2 × 20/9.8) = 2.02 s for each. The thrown one lands 30 m out, at the same moment."},
  /* t = √(2 × 1.25/9.8) = 0.505 s; x = 3.0 × 0.505 = 1.52 m */
  {t:"fill",q:"A ball rolls off a 1.25 m high table at 3.0 m/s. How far from the table's edge does it land?",a:1.52,tol:0.02,unit:"m",
   why:"t = √(2 × 1.25/9.8) = 0.505 s; x = 3.0 × 0.505 = 1.52 m. 3.0 m uses 1 s; 1.07 m forgets the 2 under the root."},
  {t:"fill",q:"Same ball: off a 1.25 m table at 3.0 m/s. How long is it in the air?",a:0.505,tol:0.02,unit:"s",
   why:"Only the height matters: t = √(2h/g) = √(2.50/9.8) = 0.505 s. The 3.0 m/s doesn't enter."},
  {t:"mc",q:"A drone flying level at a steady 10 m/s drops a package. Ignoring air resistance, where is the package as it hits the ground?",ans:"Directly below the drone",wrong:["Directly below where it was dropped","Behind the drone","Ahead of the drone"],
   why:"The package keeps the drone's 10 m/s sideways, so it stays under the drone. Below the drop point would need it to lose its sideways speed; behind needs air resistance; ahead needs a push forward."},
  /* vy = 9.8 × 0.505 = 4.95; speed √(9 + 24.5) = 5.79 */
  {t:"fill",q:"Same ball off the 1.25 m table at 3.0 m/s. What is its speed just before it lands?",a:5.79,tol:0.02,unit:"m/s",
   why:"vᵧ = 9.8 × 0.505 = 4.95 m/s downward, vₓ = 3.0 m/s; speed = √(3.0² + 4.95²) = 5.79 m/s. 7.95 adds the components."},
  {t:"mc",q:"A ball is thrown horizontally off a cliff. You throw it again twice as fast. What changes?",ans:"Same time in the air, twice the distance",wrong:["Half the time, same distance","Same time, same distance","Twice the time, four times the distance"],
   why:"The fall time depends only on the height, so it's the same; x = vₓt then doubles with vₓ. Sideways speed never speeds up or slows down the fall."},
  /* vy0 = 5.00; 0 = 15 + 5t − 4.9t² → t = (5 + √319)/9.8 = 2.33 s */
  {t:"fill",q:"A ball is thrown at 10.0 m/s, 30.0° above horizontal, from the top of a 15.0 m building. How long until it hits the ground?",a:2.33,tol:0.02,unit:"s",
   why:"v₀ᵧ = 10.0 sin 30.0° = 5.00 m/s. 0 = 15.0 + 5.00t − 4.90t² gives t = (5.00 + √(25.0 + 294))/9.80 = 2.33 s. 1.75 s is the fall from 15 m with no upward start; the negative root is before the throw."},
  /* t = √(2h/g): 2 m → 0.64 s, 5 m → 1.01 s, 8 m → 1.28 s, 12 m → 1.56 s */
  {t:"order",q:"Balls are thrown horizontally from different heights. Rank them by time to reach the ground, shortest first.",items:["2 m high at 30 m/s","5 m high at 1 m/s","8 m high at 10 m/s","12 m high, dropped"],
   why:"t = √(2h/g): 0.64, 1.01, 1.28 and 1.56 s. The throw speeds are a distraction: only the height sets the fall time."},
  {t:"match",q:"Match each launch to its starting vertical velocity (up positive).",pairs:[["Thrown horizontally","v₀ᵧ = 0, vₓ > 0"],["Dropped","v₀ᵧ = 0, vₓ = 0"],["Thrown upward at an angle","v₀ᵧ positive"],["Thrown downward at an angle","v₀ᵧ negative"]],
   why:"The starting vᵧ is v₀ sin θ: zero for a horizontal throw or a drop, positive aimed up, negative aimed down. A drop also has no sideways speed."},
  /* t = 3.03 s; x = 12 × 3.03 = 36.4 m */
  {t:"spot",q:"A rock is thrown horizontally at 12 m/s off a 45 m cliff. Which line first goes wrong?",lines:["Vertical motion gives the time: 45 = ½(9.8)t².","t = 3.03 s.","Horizontal: x = ½(9.8)(3.03)² = 45 m.","So it lands 45 m from the base."],bad:2,
   why:"Sideways there's no acceleration: x = vₓt = 12 × 3.03 = 36.4 m. Using ½gt² for x mixes up the two directions."}
 ]},

{id:"p1-2d-4",lv:3,title:"Relative velocity",demo:"ph-river",eqs:["p1-2d"],
 rc:[
  /* 0 · hook */
  {p:[{t:"p",x:"On an airport moving walkway you stroll past people standing still beside it."},
      {t:"p",x:"How fast are you going? It [[depends on]] who's measuring."}]},
  /* 1 · rule · Fill "subtract". 1.5 + 1.0 = 2.5 */
  {p:[{t:"vars",lab:"First, the symbols",vars:[["v_{YG}","your velocity relative to the ground"],["v_{YW}","your velocity relative to the walkway"],["v_{WG}","the walkway's velocity relative to the ground"]]},
      {t:"eq",eq:"v_{YG} = v_{YW} + v_{WG}",cap:"velocities add as vectors"},
      {t:"vt",l:"walk 1.5 m/s on a 1.0 m/s walkway",v:"2.5",u:"m/s"},
      {t:"p",x:"Walk against the walkway's motion and the speeds [[subtract]]: 0.5 m/s."}]},
  /* 2 · straight across · Guess. √(3.0² + 2.0²) = 3.61 */
  {p:[{t:"p",x:"A boat points straight across a river at 3.0 m/s through the water. The current flows at 2.0 m/s."},
      {t:"step",f:"√{3.0^2 + 2.0^2}",v:"3.61",u:"m/s"},
      {t:"take",x:"At right angles, velocities add by Pythagoras, not as plain numbers."}],
   g:{at:1,q:"What is the boat's speed over the ground?",o:[
    ["3.61 m/s",1,"The two velocities are perpendicular: √(9 + 4)."],
    ["5.0 m/s",0,"3 + 2 only works if the current pushed the boat straight ahead."],
    ["1.0 m/s",0,"That's for a current straight against the boat."]]}},
  /* 3 · crossing time and drift, 60 m river. 60/3.0 = 20.0 s; 2.0 × 20.0 = 40.0 m */
  {p:[{t:"p",x:"The river is 60 m wide. Only the across part of the velocity carries the boat to the other bank."},
      {t:"step",f:"t = 60 / 3.0",v:"20.0",u:"s"},
      {t:"step",f:"drift = 2.0 × 20.0",v:"40.0",u:"m",fin:1},
      {t:"take",x:"When you head straight across, the current changes [[where you land]], not how long the crossing takes."}]},
  /* 4 · landing opposite · Guess. sin φ = 2.0/3.0 → φ = 41.8°; across √(9 − 4) = 2.24 m/s; 60/2.24 = 26.8 s */
  {p:[{t:"p",x:"To land straight opposite, aim the boat partly upstream so that part of its velocity cancels the current."},
      {t:"step",f:"across = √{3.0^2 − 2.0^2}",v:"2.24",u:"m/s"},
      {t:"step",f:"t = 60 / 2.24",v:"26.8",u:"s",fin:1},
      {t:"rel",x:"Aim 41.8° upstream from straight across: sin⁻¹(2.0 / 3.0)."}],
   g:{at:1,q:"Compared with the 20.0 s straight-across trip, does landing opposite take longer or less time?",o:[
    ["Longer",1,"Part of the boat's 3.0 m/s now goes against the current, so less is left for crossing."],
    ["Less time",0,"The trip is shorter in distance, but the across speed drops from 3.0 to 2.24 m/s."]]}},
  /* 5 · plane in a crosswind. √(250² + 30²) = 252 m/s; atan(30/250) = 6.84° */
  {p:[{t:"p",x:"A plane heads north at 250 m/s through the air. A 30 m/s wind blows toward the east."},
      {t:"step",f:"√{250^2 + 30^2}",v:"252",u:"m/s"},
      {t:"rel",x:"Its track is 6.8° east of north: pilots aim into the wind to fly a straight line."}]}
 ],
 qs:[
  {t:"mc",q:"You walk at 1.5 m/s along a moving walkway that moves at 1.2 m/s, in the same direction. What is your speed relative to the ground?",ans:"2.7 m/s",wrong:["0.3 m/s","1.9 m/s","1.5 m/s"],
   why:"Same direction: 1.5 + 1.2 = 2.7 m/s. 0.3 is for walking against it; 1.9 adds them as if at right angles; 1.5 is your speed relative to the walkway."},
  /* √(16 + 9) = 5.0 */
  {t:"fill",q:"A boat heads straight across a river at 4.0 m/s through the water. The current flows at 3.0 m/s. What is the boat's speed over the ground?",a:5,tol:0.02,unit:"m/s",
   why:"Perpendicular velocities: √(4.0² + 3.0²) = 5.0 m/s. 7.0 adds them as plain numbers."},
  /* 80/4.0 = 20 */
  {t:"fill",q:"Same boat: 4.0 m/s straight across, current 3.0 m/s. The river is 80 m wide. How long does the crossing take?",a:20,tol:0.02,unit:"s",
   why:"Only the across speed counts: 80/4.0 = 20 s. 16 s divides by the 5.0 m/s ground speed, but that's along a slanted path longer than 80 m."},
  /* 3.0 × 20 = 60 */
  {t:"fill",q:"Same crossing (80 m wide, 4.0 m/s across, 3.0 m/s current, 20 s). How far downstream does the boat land?",a:60,tol:0.02,unit:"m",
   why:"Drift = current × time = 3.0 × 20 = 60 m. The current carries the boat downstream the whole time it's crossing."},
  {t:"mc",q:"A boat keeps heading straight across while the current gets faster. What happens?",ans:"Same crossing time, more drift",wrong:["Longer crossing time, more drift","Shorter crossing time, more drift","Same crossing time, same drift"],
   why:"Crossing time = width ÷ the across speed, which the current doesn't touch. A faster current carries the boat further downstream in that same time."},
  /* √(200² + 50²) = 206 */
  {t:"mc",q:"A plane flies at 200 m/s relative to the air, heading north. A 50 m/s wind blows toward the west. What is its speed relative to the ground?",ans:"206 m/s",wrong:["250 m/s","150 m/s","200 m/s"],
   why:"The wind is at right angles to the heading: √(200² + 50²) = 206 m/s. 250 and 150 treat the wind as a tail or head wind; 200 ignores it."},
  /* t = 60/(v cos φ): 3 at 0° → 20.0 s, 3 at 20° → 21.3 s, 3 at 40° → 26.1 s, 4 at 60° → 30.0 s */
  {t:"order",q:"Boats cross a 60 m river, each aimed straight across or some angle upstream. Speeds are through the water. Rank by crossing time, shortest first.",items:["3 m/s, aimed straight across","3 m/s, aimed 20° upstream","3 m/s, aimed 40° upstream","4 m/s, aimed 60° upstream"],
   why:"Time = 60 ÷ (v cos φ): 20.0, 21.3, 26.1 and 30.0 s. Aiming upstream uses part of the speed against the current; even the faster boat is slowest when aimed steeply."},
  {t:"match",q:"Match each situation to the speed relative to the ground.",pairs:[["Walk 1.5 m/s along a 1.0 m/s walkway","2.5 m/s"],["Boat 3.0 m/s straight across a 4.0 m/s current","5.0 m/s"],["Boat 3.0 m/s downstream in a 4.0 m/s current","7.0 m/s"],["Boat 3.0 m/s upstream in a 4.0 m/s current","1.0 m/s, drifting backward"]],
   why:"Same direction: add. Opposite: subtract (the current is faster, so the boat drifts backward). Perpendicular: Pythagoras, √(9 + 16) = 5.0."},
  /* √(300² + 40²) = 303 m/s */
  {t:"spot",q:"A plane flies at 300 m/s north through the air with a 40 m/s wind toward the east. Which line first goes wrong?",lines:["Ground velocity = air velocity + wind velocity.","Ground speed = 300 + 40 = 340 m/s.","Direction: tan⁻¹(40/300) = 7.6° east of north."],bad:1,
   why:"The two velocities are perpendicular, so the ground speed is √(300² + 40²) = 303 m/s. Adding the numbers only works when they point the same way."},
  /* √(5² − 3²) = 4.0 */
  {t:"fill",q:"A boat moves at 5.0 m/s through the water and aims upstream just enough to land straight opposite, in a 3.0 m/s current. What is its speed across the river?",a:4,tol:0.02,unit:"m/s",
   why:"The upstream part cancels the current (3.0 m/s), leaving √(5.0² − 3.0²) = 4.0 m/s across. 2.0 subtracts the speeds; 5.8 adds them by Pythagoras."}
 ]}
]);
