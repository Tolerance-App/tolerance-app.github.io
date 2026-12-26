/* ===== v344 (2026-12-13): Codex content audits, part 2: Physics 1 (algebra); Test recent fixes opens again =====
   1. Audit fixes staged by Codex on the local branch codex-audit-phys1a (part 1, Statics and MoM, is v343.js; same
      push). Fixes edit questions and reveal cards in place: lesson ids and question positions are unchanged. Two
      content-checker passes re-derived every graded change (stem, answer, options, pairs, order) and the cards: none
      was dropped; three got a wording touch-up (p1-th-1#5, p1-app-1#7, p1-app-2#4: answers and numbers unchanged).
      Not included: codex-audit-flagged (23 wording fixes for diffeq, linalg, mech). They are live since b165: 17 guards
      no longer match and the other 6 would rewrite identical text.
      Report: codex-audit-phys1a:codex/audit/phys1a.md
   2. Test recent fixes (end of file): Seth, 2026-12-13: "when I try to open one to test it, it says, Couldn't open
      that one". 26 checklist entries, the 13 newest among them (b326 to b342), had no `go` target, and v48's tfGo48
      reads `go` as a list, so Open threw. Entries with an obvious screen now have one, the rest show no Open button.
   No st fields, no storage. */
try{FB.ver="b344"}catch(e){}

/* ======== fix · phys1a (from codex-audit-phys1a, b262d46) ======== */
/* Physics 1 (algebra) content audit · b339 */
(() => {
/* Refresh matching calculator links after the older build layers register their maps. */
const updatedQuestionHashes = new Map();

function updateNumericQuestion(key, question, patch) {
  updatedQuestionHashes.set(key, [QH30(question.q), QH30(patch.q)]);
  Object.assign(question, patch);
}

const previousBuild = build;
build = function () {
  updatedQuestionHashes.clear();
  const result = previousBuild.apply(this, arguments);

  for (const [key, [before, after]] of updatedQuestionHashes) {
    for (const links of [QD30, MS277]) {
      const link = links[key];
      if (link && link[0] === before) links[key] = [after, ...link.slice(1)];
    }
  }

  return result;
};

/* p1-1d-1#7
   major · pairs · A stationary object travels zero distance, so distance is nonnegative.
*/
qfix("p1-1d-1", 7, /^Match each word to its meaning\.$/, (q) => Object.assign(q, {
    pairs: [["origin", "the point where x = 0"], ["position", "where the object is, measured from the origin"], ["displacement", "the change in position, final minus initial"], ["distance", "the total length of the path, zero or positive"]]
  }));

/* p1-1d-1#9
   critical · why · Δx=−9−(−6)=−3.00 m. d=|−0.7+6|+|−9+0.7|=13.6 m.
   critical · wrong[1] · Outward leg −0.7−(−6)=5.3 m; return leg (−0.7)−(−9)=8.3 m; total=13.6 m.
*/
qfix("p1-1d-1", 9, /^In the demo, a cart starts at x = −6 m, rolls right to x = −0\.7 m, then back left to x = −9 m\. What is its displacement\?$/, (q) => Object.assign(q, {
    why: "Δx = final − initial = −9 − (−6) = −3 m. −9 m is the final position. The distance is 5.3 + 8.3 = 13.6 m. +3 m flips the subtraction.",
    wrong: ["−9 m", "13.6 m", "+3 m"]
  }));

/* p1-1d-1/card3
   major · rc[3] · For motion in only the negative direction distance equals the magnitude of displacement, while signed displacement is negative.
*/
rc98("p1-1d-1", 3, {
  p: [
    {"t": "p", "x": "A cart rolls from $x = 0$ out to $x = 8 m$, then back to $x = 3 m$."},
    [{"t": "pc", "l": "Displacement", "c": "start to end, with a sign", "v": "+3 m"}, {"t": "pc", "l": "Distance", "c": "every metre covered", "v": "8 + 5 = 13 m"}],
    {"t": "take", "x": "Distance equals the size of the displacement if the object never turns around."}
  ],
  "g": {"at": 1, "q": "How far did the cart travel in total?", "o": [["13 m", 1, "8 m out plus 5 m back: distance counts both legs."], ["3 m", 0, "That's the displacement, start to end. The cart covered more ground than that."], ["11 m", 0, "That adds 8 and 3, but the trip back was from 8 m to 3 m: 5 m, not 3."]]}
});

/* p1-1d-2#0
   critical · q · 120/15=8.00 m/s.
*/
qfix("p1-1d-2", 0, /^A cyclist rides 120 m along a straight road in 15 s\. What is the average velocity\?$/, (q) => Object.assign(q, {
    q: "A cyclist’s displacement along a straight road is +120 m in 15 s. What is the average velocity?"
  }));

/* p1-1d-2#4
   major · why · x_P=12+(17−12)×3/5=15.0 m; x_Q=20×3/5=12.0 m; v_P=1.00 and v_Q=4.00 m/s.
*/
qfix("p1-1d-2", 4, /^The graph shows two carts\. Which statement is true at t = 3 s\?$/, (q) => Object.assign(q, {
    why: "At 3 s, P is at 15 m and Q is at 12 m, so P is ahead. P moves at 1.0 m/s and Q moves at 4.0 m/s. P being ahead says nothing about its speed, Q being faster says nothing about its position, and the unequal slopes show the speeds differ."
  }));

/* p1-1d-2/card3
   major · rc[3] · The rise-over-run formula over a finite interval is average velocity unless the graph is straight.
*/
rc98("p1-1d-2", 3, {
  p: [
    {"t": "p", "x": "On a straight segment of a position–time graph, the **slope** is the velocity: rise $Δx$ over run $Δt$."},
    {"t": "step", "f": "slope = (12 − 0) / 4.0", "v": "3.0", "u": "m/s"},
    {"t": "p", "x": "A steeper line means a [[faster]] object; a flat line means it's at rest."}
  ]
});

/* p1-1d-3/card0
   major · rc[0] · 100 km/h = 27.78 m/s.
*/
rc98("p1-1d-3", 0, {
  p: [
    {"t": "p", "x": "Your speedometer shows **speed**. **Acceleration** is how fast velocity changes. On a straight road, speeding up or slowing down changes your velocity."},
    {"t": "p", "x": "Cruising in a straight line at a steady 100 km/h feels like sitting still. When the car brakes, you feel yourself lurch forward."}
  ]
});

/* p1-1d-3/card3
   major · rc[3] · With the same run Δt, the magnitude of Δv/Δt increases for both upward and downward slopes.
*/
rc98("p1-1d-3", 3, {
  p: [
    {"t": "p", "x": "On a straight segment of a velocity–time graph, the **slope** is the acceleration: rise $Δv$ over run $Δt$."},
    {"t": "step", "f": "Δv = 10 − 2", "v": "8.0", "u": "m/s"},
    {"t": "step", "f": "a = 8.0 / 4.0", "v": "2.0", "u": "m/s²", "fin": 1},
    {"t": "take", "x": "Flat line: zero acceleration. A steeper line has a [[larger]] acceleration magnitude."}
  ]
});

/* p1-1d-4#8
   major · why · 30²/(2×6)=75.0 m.
*/
qfix("p1-1d-4", 8, /^A car at 30 m\/s brakes at 6\.0 m\/s² to a stop\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    why: "With forward positive, braking gives a = −6.0 m/s². Then 0 = 900 + 2(−6.0)Δx, so Δx = +75 m. The student's positive a gives a negative displacement, which contradicts the car's forward motion."
  }));

/* p1-1d-4/card3
   major · rc[3] · The Guess asks for distance although the equation yields signed displacement, which can differ if the object reverses.
*/
rc98("p1-1d-4", 3, {
  p: [
    {"t": "p", "x": "Each constant-$a$ equation leaves out one quantity. Pick the one that leaves out what you don't know and don't need."},
    {"t": "tbl", "head": ["Equation", "Leaves out"], "rows": [["v = v_0 + a t", "x"], ["x − x_0 = v_0 t + ½ a t^2", "v"], ["v^2 = v_0^2 + 2 a (x − x_0)", "t"], ["x − x_0 = ½ (v_0 + v) t", "a"]], "hi": [2, 0]}
  ],
  "g": {"at": 1, "q": "You know $v_0$, $v$ and $a$, and you want the displacement. Which equation?", "o": [["The one without t", 1, "t is neither known nor wanted, so use v² = v₀² + 2a(x − x₀)."], ["v = v₀ + at", 0, "That one has no displacement in it, and it needs t."]]}
});

/* p1-1d-4/card5
   major · rc[5] · The card presents splitting variable acceleration into constant segments as exact when those segments may only approximate the motion.
*/
rc98("p1-1d-4", 5, {
  p: [
    {"t": "p", "x": "A sports car's acceleration is biggest at the start and falls off as it gets faster."},
    [{"t": "pc", "l": "Use them", "c": "steady braking, free fall without air resistance", "v": "a constant ✓"}, {"t": "pc", "l": "Don't", "c": "a changes during the motion", "v": "split it up", "warn": 1}],
    {"t": "take", "x": "If acceleration is nearly constant over short intervals, split the motion up to estimate displacement. You can also use the signed area on a velocity–time graph."}
  ],
  "g": {"at": 1, "q": "Can you use $x − x_0 = v_0 t + ½ a t^2$ for that whole run with one value of $a$?", "o": [["No", 1, "Every one of these equations assumes a stays constant."], ["Yes, with the average a", 0, "An average a gives the right final velocity but the wrong distance when a changes along the way."]]}
});

/* p1-1d-5#4
   major · why · The explanation does not directly address the mass and height misconceptions represented by the options.
*/
qfix("p1-1d-5", 4, /^A bowling ball and a tennis ball are dropped from the same height at the same time\. Ignoring air resistance, what happens\?$/, (q) => Object.assign(q, {
    why: "Both balls have the same downward acceleration g and start from rest at the same height, so they land together. The bowling ball's larger weight is matched by its greater inertia. The tennis ball's smaller weight is matched by its smaller inertia. A greater drop height gives both balls more time to fall by the same amount."
  }));

/* p1-1d-5#5
   major · why · 90/9.8=9.184 s²; sqrt(90/9.8)=3.030 s; 45/9.8=4.592 s².
*/
qfix("p1-1d-5", 5, /^A stone falls from rest off a 45\.0 m cliff\. How long does it take to reach the bottom\? \(No air resistance\.\)$/, (q) => Object.assign(q, {
    why: "45.0 = ½(9.8)t², so t = √(90.0/9.8) = 3.03 s. 9.18 is a value of t² in s². Dividing 45.0 by 9.8 both drops the factor of 2 and skips the square root."
  }));

/* p1-1d-5#6
   major · why · (−15−15)/3.06=−9.804 m/s².
*/
qfix("p1-1d-5", 6, /^The graph shows the velocity of a ball thrown straight up \(up positive\)\. What does its slope tell you\?$/, (q) => Object.assign(q, {
    why: "Acceleration is the slope of the straight line, −9.8 m/s² at every instant. At the top, the line crosses zero and the velocity changes sign, but the slope stays negative. The higher starting point represents greater upward velocity, while the slope there is the same as at every other point."
  }));

/* p1-1d-5/card3
   major · rc[3] · Zero acceleration at a single instant would not make a ball hang there.
*/
rc98("p1-1d-5", 3, {
  p: [
    {"t": "p", "x": "Throw a ball straight up. At the top, $v = 0$ for an instant."},
    {"t": "p", "x": "But the velocity is still changing: a moment earlier it was rising, a moment later it's falling."},
    {"t": "take", "x": "The acceleration is g downward the whole flight: going up, at the top, and coming down."}
  ],
  "g": {"at": 2, "q": "What is the ball's acceleration at the very top?", "o": [["9.8 m/s² downward", 1, "Gravity doesn't switch off. Zero velocity doesn't mean zero acceleration."], ["Zero", 0, "The ball's velocity is zero for an instant. Gravity still acts, so its acceleration is 9.8 m/s² downward."]]}
});

/* p1-2d-1#4
   critical · q · With air resistance, a moving projectile can still accelerate horizontally at the apex, so the specified acceleration needs the no-drag model.
   major · why · The feedback does not address the forward and along-path options.
*/
qfix("p1-2d-1", 4, /^A ball is thrown up at an angle\. What is its acceleration at the top of its path\?$/, (q) => Object.assign(q, {
    q: "A ball is thrown up at an angle. Ignoring air resistance, what is its acceleration at the top of its path?",
    why: "Gravity is the only force and points down, so aₓ = 0 and aᵧ = −9.8 m/s². Zero vertical velocity at the top says nothing about acceleration. The ball moves forward along its path there, while its acceleration points down."
  }));

/* p1-2d-1#5
   critical · q · 10.0−9.8×1.5=−4.700 m/s.
*/
qfix("p1-2d-1", 5, /^A ball leaves the ground with vᵧ = 10\.0 m\/s upward \(up positive\)\. What is vᵧ after 1\.5 s\?$/, (q) => updateNumericQuestion("p1-2d-1#5", q, {
    q: "A ball leaves the ground with vᵧ = 10.0 m/s (up positive). Ignoring air resistance, what is vᵧ after 1.5 s?"
  }));

/* p1-2d-1#6
   critical · q · √(2h/9.8) yields 0.4518, 1.010, 1.429, 2.020 s.
*/
qfix("p1-2d-1", 6, /^Balls are launched horizontally from different heights at different speeds\. Rank them by time in the air, shortest first\.$/, (q) => Object.assign(q, {
    q: "Balls are launched horizontally from different heights. Ignore air resistance. Rank them by time in the air, shortest first."
  }));

/* p1-2d-2#0
   major · why · 2×25 sin37°/9.8=3.07048 s; 25 sin37°/9.8=1.53524 s; 2×25 cos37°/9.8=4.07467 s.
*/
qfix("p1-2d-2", 0, /^A ball is kicked at 25\.0 m\/s, 37\.0° above level ground\. How long is it in the air\?$/, (q) => Object.assign(q, {
    why: "The vertical component is v₀ᵧ = 25.0 sin 37.0°. On level ground the flight lasts t = 2v₀ᵧ/g = 3.07 s. 1.54 s counts only the climb. 4.07 s uses cosine, which gives the horizontal component."
  }));

/* p1-2d-2#1
   major · why · 25²sin74°/9.8=61.3050 m; 20.0×3.07=61.4 m.
*/
qfix("p1-2d-2", 1, /^Same kick: 25\.0 m\/s at 37\.0°, level ground\. What is its range\?$/, (q) => Object.assign(q, {
    why: "On level ground, R = v₀² sin(2θ)/g = 25.0² sin(74.0°)/9.8 = 61.3 m. Equivalently, multiply the horizontal component by the full flight time before rounding. 46.2 m uses the vertical component in place of the horizontal one."
  }));

/* p1-2d-2#5
   critical · q · sin(2×15°)=sin(2×75°)=0.5000; sin(60°)=sin(120°)=0.8660; sin(90°)=1.
   major · why · 20×sin60°/sin30°=34.64 m; 20×sin120°/sin30°=34.64 m; 20×sin90°/sin30°=40.00 m.
*/
qfix("p1-2d-2", 5, /^A ball launched at 15° lands 20 m away on level ground\. At what other angle would the same launch speed land it 20 m away\?$/, (q) => Object.assign(q, {
    q: "Ignoring air resistance, a ball launched at 15° lands 20 m away on level ground. At what other angle would the same launch speed land it 20 m away?",
    why: "The range at the same launch speed is proportional to sin(2θ). At 15° and 75°, this factor is 0.500. At 30° and 60° it is 0.866, so both go farther. At 45° it is 1, giving the longest range."
  }));

/* p1-2d-2/card4
   major · rc[4] · The maximizing angle assumes fixed launch speed, which the formula card does not state.
*/
rc98("p1-2d-2", 4, {
  p: [
    {"t": "step", "f": "R = v_x t = 17.3 × 2.04", "v": "35.3", "u": "m"},
    {"t": "eq", "eq": "R = v_0^2 sin 2θ / g", "cap": "level ground, no air resistance"},
    {"t": "p", "x": "At a fixed launch speed, $sin 2θ$ is largest at θ = 45°, so 45° gives the [[longest]] range."},
    {"t": "vt", "l": "20.0 m/s at 45°", "v": "R = 40.8", "u": "m"}
  ]
});

/* p1-2d-2/card5
   major · rc[5] · 20²sin60°/9.8 = 20²sin120°/9.8 = 35.35 m.
*/
rc98("p1-2d-2", 5, {
  p: [
    {"t": "p", "x": "Now kick at 60° with the same 20.0 m/s."},
    [{"t": "pc", "l": "30°", "c": "flat and quick", "v": "35.3 m, 2.04 s"}, {"t": "pc", "l": "60°", "c": "high and slow", "v": "35.3 m, 3.53 s"}],
    {"t": "take", "x": "With the same launch speed and no air resistance, angles that add to 90° have the same range on level ground. The higher launch stays up longer."}
  ],
  "g": {"at": 1, "q": "Same speed: does the 60° kick land further or closer than the 30° kick?", "o": [["At the same spot", 1, "sin(2 × 60°) = sin 120° = sin 60° = sin(2 × 30°)."], ["Further", 0, "It goes higher and stays up longer, but moves sideways more slowly. The two effects cancel exactly."], ["Closer", 0, "It moves sideways more slowly, but it's in the air longer. Same range."]]}
});

/* p1-2d-3#5
   critical · q · Doubling horizontal launch speed does not necessarily double distance unless drag is neglected and the launch height is fixed.
   major · why · The feedback gives the right result but omits the individual errors about time and horizontal distance.
*/
qfix("p1-2d-3", 5, /^A ball is thrown horizontally off a cliff\. You throw it again twice as fast\. What changes\?$/, (q) => Object.assign(q, {
    q: "Ignoring air resistance, you throw a ball horizontally from a cliff, then throw it again from the same spot at twice the speed. What changes?",
    why: "The height stays the same, so the fall time stays the same. Both the half-time and double-time choices wrongly make the fall depend on sideways speed. With the same time, doubling the sideways speed doubles the range, so same distance is also wrong."
  }));

/* p1-2d-3#8
   major · pairs · A horizontal throw can have a positive or negative x-component depending on the direction and coordinate choice.
   major · q · The prompt asks only for vertical velocity, but two matches share v₀ᵧ = 0 and require the horizontal component.
*/
qfix("p1-2d-3", 8, /^Match each launch to its starting vertical velocity \(up positive\)\.$/, (q) => Object.assign(q, {
    pairs: [["Thrown horizontally", "v₀ᵧ = 0, vₓ ≠ 0"], ["Dropped", "v₀ᵧ = 0, vₓ = 0"], ["Thrown upward at an angle", "v₀ᵧ positive"], ["Thrown downward at an angle", "v₀ᵧ negative"]],
    q: "Match each launch to its starting velocity components (up positive)."
  }));

/* p1-2d-3/card0
   major · rc[0] · The outcome under the drone needs constant drone velocity after release and negligible drag.
*/
rc98("p1-2d-3", 0, {
  p: [
    {"t": "p", "x": "A delivery drone flying forward lets go of a package. Where does it land?"},
    {"t": "p", "x": "If the drone keeps flying at the same speed and air resistance is negligible, the package lands directly beneath it."}
  ]
});

/* p1-2d-3/card5
   major · rc[5] · t=(7.50+√252.25)/9.8=2.38596 s; (15 cos30°)t=30.9945 m; 13.0×2.39=31.07 m.
*/
rc98("p1-2d-3", 5, {
  p: [
    {"t": "vt", "l": "x = (15.0 cos 30°) × t, before rounding t", "v": "x = 31.0", "u": "m"},
    {"t": "p", "x": "For a fixed launch speed and no air resistance, launching above the landing level makes the best angle for range [[less than]] 45°."},
    {"t": "p", "x": "The ball gets extra fall time anyway, so a flatter throw that keeps more speed sideways wins."}
  ]
});

/* p1-2d-4#0
   critical · q · 1.5+1.2=2.700 m/s.
*/
qfix("p1-2d-4", 0, /^You walk at 1\.5 m\/s along a moving walkway that moves at 1\.2 m\/s, in the same direction\. What is your speed relative to the ground\?$/, (q) => Object.assign(q, {
    q: "You walk at 1.5 m/s relative to a moving walkway. The walkway moves at 1.2 m/s relative to the ground in the same direction. What is your speed relative to the ground?"
  }));

/* p1-2d-4#4
   critical · q · Heading straight across fixes direction, but crossing time can change if the boat changes its speed through the water.
   major · why · The explanation does not explicitly account for both wrong assumptions about crossing time and the choice that nothing changes.
*/
qfix("p1-2d-4", 4, /^A boat keeps heading straight across while the current gets faster\. What happens\?$/, (q) => Object.assign(q, {
    q: "A boat keeps the same speed through the water and heads straight across a river. The downstream current gets faster. What happens?",
    why: "Crossing time is river width divided by the boat's speed across the river. The downstream current is perpendicular to that speed, so it neither lengthens nor shortens the crossing time. The faster current carries the boat farther downstream in the same time."
  }));

/* p1-2d-4/card5
   major · rc[5] · atan(30/250)=6.843°.
*/
rc98("p1-2d-4", 5, {
  p: [
    {"t": "p", "x": "A plane heads north at 250 m/s through the air. A 30 m/s wind blows toward the east."},
    {"t": "step", "f": "√{250^2 + 30^2}", "v": "252", "u": "m/s"},
    {"t": "rel", "x": "Its ground track is 6.8° east of north. To follow a northbound track, the pilot would aim west of north."}
  ]
});

/* p1-app-1#0
   major · q · N = 10 × 9.8 = 98.0 N; maximum static friction = 49.0 N > 30 N.
   major · why · The feedback leaves the mistake behind 19 N unfinished.
*/
qfix("p1-app-1", 0, /^A 10 kg crate rests on a floor with μₛ = 0\.50\. You push it sideways with 30 N and it doesn't move\. What is the friction force\?$/, (q) => Object.assign(q, {
    q: "A 10 kg crate rests on a level floor with μₛ = 0.50. You push horizontally with 30 N and it stays put. What is the size of the friction force?",
    why: "The crate stays put, so friction balances the 30 N push. 49 N is the most static friction can give (0.50 × 98 N). Zero would leave the push unbalanced, and 19 N subtracts the push from the maximum."
  }));

/* p1-app-1#1
   major · q · F_threshold = 0.50 × 10 × 9.8 = 49.0 N.
*/
qfix("p1-app-1", 1, /^Same crate: 10 kg, μₛ = 0\.50 on a level floor\. What sideways push gets it just to start moving\?$/, (q) => updateNumericQuestion("p1-app-1#1", q, {
    q: "A 10 kg crate sits on a level floor with μₛ = 0.50. What horizontal push puts it at the threshold of sliding? Use g = 9.8 m/s²."
  }));

/* p1-app-1#2
   critical · q · F_k = 0.30 × 10 × 9.8 = 29.4 N.
   major · why · The explanation refers to a static-friction threshold absent from this question.
*/
qfix("p1-app-1", 2, /^Once the crate slides, μₖ = 0\.30\. What is the kinetic friction force on the 10 kg crate\?$/, (q) => updateNumericQuestion("p1-app-1#2", q, {
    q: "A 10 kg crate slides on a level floor with μₖ = 0.30. With no other vertical force, what is the size of the kinetic friction force? Use g = 9.8 m/s².",
    why: "The level floor supplies N = mg = 98.0 N. While the crate slides, fₖ = μₖN = 0.30 × 98.0 = 29.4 N."
  }));

/* p1-app-1#4
   major · q · The comparison requires steady sliding and a static threshold larger than sliding friction.
*/
qfix("p1-app-1", 4, /^Why is it easier to keep a heavy box sliding than to get it started\?$/, (q) => Object.assign(q, {
    q: "A heavy box takes less horizontal push to keep sliding at constant speed on a level floor than it takes to get it started. What explains the difference?"
  }));

/* p1-app-1#5
   major · why · The feedback omits the distinctions between the maximum static friction, sliding friction and weight distractors.
*/
qfix("p1-app-1", 5, /^A box rests on a level floor and nobody pushes it\. What is the friction force on it\?$/, (q) => Object.assign(q, {
    why: "With no sideways force to balance, static friction is zero. μₛmg is the maximum possible here, μₖmg applies only while sliding, and weight acts downward."
  }));

/* p1-app-1#6
   major · q · d = 8.0²/(2 × 0.10 × 9.8) = 32.65 m.
*/
qfix("p1-app-1", 6, /^A puck slides across ice at 8\.0 m\/s with μₖ = 0\.10\. How far does it slide before stopping\?$/, (q) => updateNumericQuestion("p1-app-1#6", q, {
    q: "A puck slides at 8.0 m/s across level ice with μₖ = 0.10. Ignore air resistance and use g = 9.8 m/s². How far does it slide before stopping?"
  }));

/* p1-app-1#7
   critical · q · F_s,max = 49.0 N; F_k = 29.4 N; rank 0 < 20 < 29.4 < 45 N.
*/
qfix("p1-app-1", 7, /^A 10 kg box has μₛ = 0\.50 and μₖ = 0\.30\. Rank the friction force on it, smallest first\.$/, (q) => Object.assign(q, {
    q: "A 10 kg box starts at rest on a level floor in each trial. It has μₛ = 0.50 and μₖ = 0.30. Rank the friction magnitude in each case, smallest first. Use g = 9.8 m/s²."
  }));

/* p1-app-1#8
   major · why · The feedback describes static friction itself as proportional to normal force.
*/
qfix("p1-app-1", 8, /^Match each symbol to what it means\.$/, (q) => Object.assign(q, {
    why: "The static friction limit μₛN is proportional to N, while the actual static force adjusts up to that limit. During sliding, fₖ = μₖN. Both coefficients depend on the surfaces."
  }));

/* p1-app-1#9
   major · q · 0.40 × 20 × 9.8 = 78.4 N > 50 N.
*/
qfix("p1-app-1", 9, /^A 20 kg box has μₛ = 0\.40\. A student pushes it with 50 N\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A 20 kg box starts at rest on a level floor with μₛ = 0.40. A student pushes it horizontally with 50 N. Use g = 9.8 m/s². Which line first goes wrong?"
  }));

/* p1-app-1/card3
   major · rc[3] · The conclusion drops the preceding condition that the kinetic coefficient is smaller.
*/
rc98("p1-app-1", 3, {
  p: [
    {"t": "eq", "eq": "f_k = μ_k N", "cap": "while sliding · taken as the same at any speed"},
    {"t": "p", "x": "The kinetic coefficient is usually [[smaller than]] the static one."},
    {"t": "take", "x": "When μₖ is smaller than μₛ, it takes less force to keep the box sliding at constant speed than to start it."}
  ]
});

/* p1-app-1/card4
   major · rc[4] · N = 5.0 × 9.8 = 49.0 N; 0.60N = 29.4 N, 0.40N = 19.6 N.
*/
rc98("p1-app-1", 4, {
  p: [
    {"t": "p", "x": "Push a 5.0 kg box horizontally on a level floor. Its normal force is 49.0 N, with μₛ = 0.60 and μₖ = 0.40."},
    {"t": "step", "f": "threshold: 0.60 × 49.0", "v": "29.4", "u": "N"},
    {"t": "step", "f": "sliding: 0.40 × 49.0", "v": "19.6", "u": "N"},
    {"t": "step", "f": "a = (29.4 − 19.6) / 5.0", "v": "1.96", "u": "m/s²", "fin": 1},
    {"t": "take", "x": "Keep pushing with 29.4 N after it starts and the box speeds up."}
  ]
});

/* p1-app-1/card5
   major · rc[5] · NHTSA testing found longer stopping distances with ABS on loose gravel. See https://www.nhtsa.gov/sites/nhtsa.gov/files/nhtsaabst4finalrpt.pdf#page=8.
*/
rc98("p1-app-1", 5, {
  p: [
    {"t": "p", "x": "A tyre rolling without slipping grips through static friction. A locked tyre slides and experiences kinetic friction."},
    [{"t": "pc", "l": "Rolling", "c": "static, μ_s ≈ 1.0", "v": "more grip"}, {"t": "pc", "l": "Skidding", "c": "kinetic, μ_k ≈ 0.7", "v": "less grip", "warn": 1}],
    {"t": "take", "x": "Anti-lock brakes help tyres keep their [[grip]] so the driver can still steer while braking."}
  ]
});

/* p1-app-2#3
   major · why · The explanation omits why the normal force is nonzero and overstates when cosine is below one.
*/
qfix("p1-app-2", 3, /^How does the normal force on a block resting on a ramp compare with its weight mg\?$/, (q) => Object.assign(q, {
    why: "On a ramp tilted between 0° and 90°, mg cosθ is positive and smaller than mg. The normal force balances this inward component. It would equal mg on level ground and go to zero at 90°."
  }));

/* p1-app-2#4
   major · why · 8 ÷ 2 = 4; (mg sinθ)/m = g sinθ.
*/
qfix("p1-app-2", 4, /^Two blocks, 2 kg and 8 kg, slide down the same frictionless ramp\. How do their accelerations compare\?$/, (q) => Object.assign(q, {
    why: "Both accelerate at g sinθ. The heavier block has four times the downslope force and four times the mass to accelerate, so its acceleration is not four times larger, or even slightly larger. The lighter block has the same force per kilogram."
  }));

/* p1-app-2/card3
   major · rc[3] · The card says N equals mg only on level ground without specifying the force balance.
*/
rc98("p1-app-2", 3, {
  p: [
    {"t": "p", "x": "A 5.0 kg block (weight 49.0 N) sits on a 30° ramp."},
    {"t": "step", "f": "N = 49.0 cos 30°", "v": "42.4", "u": "N"},
    {"t": "take", "x": "With no other force into or out of the ramp, N balances the perpendicular part of the weight: mg cosθ."}
  ],
  "g": {"at": 1, "q": "What is the normal force on the block?", "o": [["42.4 N", 1, "N balances only the perpendicular part of the weight, mg cos 30°."], ["49.0 N", 0, "Only part of the weight presses into this sloped ramp. N balances that part."]]}
});

/* p1-app-3#2
   critical · q · A slack string can exert zero tension, so zero is defensible without a taut-string condition.
   major · why · The explanation omits the greater-than-weight option and does not state the condition for zero tension.
*/
qfix("p1-app-3", 2, /^A block hangs from a string and accelerates downward\. How does the string's tension compare with the block's weight\?$/, (q) => Object.assign(q, {
    q: "A block hangs from a taut string and accelerates downward. How does the tension compare with the block's weight?",
    why: "The net force points down, so mg − T = ma > 0 and T is less than mg. Equal forces give zero acceleration. Greater tension makes the acceleration upward, and a taut string carries tension."
  }));

/* p1-app-3#3
   major · q · a = 2.0 × 9.8/(6.0 + 2.0) = 2.45 m/s².
*/
qfix("p1-app-3", 3, /^A 6\.0 kg cart on a frictionless table is pulled by a 2\.0 kg block hanging over a pulley\. What is the acceleration\?$/, (q) => updateNumericQuestion("p1-app-3#3", q, {
    q: "A 6.0 kg cart on a frictionless table is pulled by a hanging 2.0 kg block. A light string runs over a pulley with negligible mass and friction. What is the acceleration? Use g = 9.8 m/s²."
  }));

/* p1-app-3#5
   major · why · The feedback does not address the slow-down, speed-up and reversal predictions.
*/
qfix("p1-app-3", 5, /^An Atwood machine has two equal masses\. You give one a push so they start moving\. What happens next\?$/, (q) => Object.assign(q, {
    why: "After the push, the equal weights balance in the ideal Atwood machine. Slowing, speeding down toward the lower block, or reversing would each require a net force. The two masses keep moving at constant speed."
  }));

/* p1-app-3#6
   major · why · The feedback explains cancellation without explaining the scaling errors in the options.
*/
qfix("p1-app-3", 6, /^In an Atwood machine, both masses are doubled \(say 2 kg and 3 kg become 4 kg and 6 kg\)\. What happens to the acceleration\?$/, (q) => Object.assign(q, {
    why: "The driving weight difference doubles, so treating that alone would predict twice the acceleration. The total mass also doubles, and considering only that would predict half. The factors divide and cancel, so there is no factor of four."
  }));

/* p1-app-3/card0
   major · rc[0] · Objects connected by a cable only share an acceleration magnitude if the connection is taut and inextensible in this geometry.
*/
rc98("p1-app-3", 0, {
  p: [
    {"t": "p", "x": "An elevator car hangs from a cable that runs over a wheel to a heavy counterweight."},
    {"t": "p", "x": "With a taut cable that doesn't stretch, the elevator and counterweight have the [[same]] acceleration size."}
  ]
});

/* p1-app-4#2
   major · q · Doubling force requires an ideal spring or a stretch within its linear range.
   major · why · F(2x)/F(x) = 2.
*/
qfix("p1-app-4", 2, /^You stretch a spring twice as far\. What happens to the force it exerts\?$/, (q) => Object.assign(q, {
    q: "You stretch an ideal spring twice as far from its natural length. What happens to the size of the force it exerts?",
    why: "Hooke's law gives F = kx in magnitude. With k fixed, doubling x doubles F. An unchanged force would ignore x, quadrupling would square x, and halving would use an inverse relationship."
  }));

/* p1-app-4#3
   major · why · The feedback does not explicitly distinguish either single force from the net force.
*/
qfix("p1-app-4", 3, /^A skydiver has reached terminal speed\. What is the net force on them\?$/, (q) => Object.assign(q, {
    why: "Drag acts upward and weight acts downward. They have equal size at terminal speed and cancel, so neither force alone is the net force. A downward net force would make the diver speed up."
  }));

/* p1-app-4#4
   major · why · (30/15)² = 4; (30/15)³ = 8.
*/
qfix("p1-app-4", 4, /^A car's speed doubles from 15 m\/s to 30 m\/s\. Roughly how does the air drag change\?$/, (q) => Object.assign(q, {
    why: "With the same drag constant, drag is proportional to speed squared. Doubling would use a linear rule, unchanged drag ignores speed, and eight times the drag would use a cube law. Squaring the speed ratio gives 2² = 4."
  }));

/* p1-app-4#6
   major · why · For v = 56 tanh(9.8t/56), a(25) = 9.8[1 − tanh²(9.8 × 25/56)] ≈ 0.00621 m/s² downward.
*/
qfix("p1-app-4", 6, /^The graph shows a skydiver's speed\. What is the net force on them at t = 25 s\?$/, (q) => Object.assign(q, {
    why: "At 25 s the curve is nearly flat, so acceleration and net force are almost zero. Full weight as net force requires no drag, and half the weight would still produce noticeable downward acceleration. An upward net force would make the falling diver slow down."
  }));

/* p1-app-4/card0
   major · rc[0] · For m = 80 kg and c = 0.25 kg/m, v_t = 56.0 m/s and v(15) = v_t tanh(9.8 × 15/v_t) = 55.4 m/s.
*/
rc98("p1-app-4", 0, {
  p: [
    {"t": "p", "x": "A skydiver speeds up after jumping. In one fixed-position model, the speed nearly [[levels off]] at 56 m/s after 15 s."},
    {"t": "p", "x": "Air drag grows with speed. A spring's pull grows with how far it stretches."}
  ]
});

/* p1-app-4/card3
   major · rc[3] · Drag ratio = (120/90)² = 1.778.
*/
rc98("p1-app-4", 3, {
  p: [
    {"t": "p", "x": "For this model, keep air density and shape fixed and take $c$ as constant. Drag is then about $c v^2$."},
    {"t": "tbl", "head": ["Speed", "Drag"], "rows": [["× 2", "× 4"], ["× 3", "× 9"]], "hi": [0, 1]},
    {"t": "take", "x": "In this model, a car at 120 km/h has about 1.8 times the drag it has at 90 km/h."}
  ],
  "g": {"at": 1, "q": "The skydiver's speed doubles. The drag force…", "o": [["is 4 times bigger", 1, "Drag ∝ v², and 2² = 4."], ["doubles", 0, "That would be true if drag were proportional to v. At these speeds it goes as v²."]]}
});

/* p1-circ-1#2
   major · why · The feedback gives the direction without addressing the tangential, outward and zero-acceleration choices.
*/
qfix("p1-circ-1", 2, /^An object moves in a circle at constant speed\. Which way does its acceleration point\?$/, (q) => Object.assign(q, {
    why: "The velocity is tangent to the circle, but its direction keeps turning inward. That change gives inward acceleration. A tangential acceleration would change the speed, an outward one would turn the velocity away from the centre, and zero acceleration would keep the velocity unchanged."
  }));

/* p1-circ-1#3
   major · q · The tangent answer applies to the instant of release in the top view.
   major · why · The explanation omits the curved-path and reverse-direction options.
*/
qfix("p1-circ-1", 3, /^A hammer thrower spins and lets go\. Which way does the hammer fly, seen from above\?$/, (q) => Object.assign(q, {
    q: "A hammer thrower spins and lets go. In the top view, which way is the hammer moving at the instant of release?",
    why: "At release the velocity is tangent. Continuing around the circle would need the inward pull from the thrower, and neither the outward nor the backward direction matches the velocity at release."
  }));

/* p1-circ-1#5
   major · why · (2v)²/r divided by v²/r = 4.
*/
qfix("p1-circ-1", 5, /^A car takes the same curve twice, the second time at double the speed\. What happens to its centripetal acceleration\?$/, (q) => Object.assign(q, {
    why: "The curve has the same radius both times, so a = v²/r. Doubling v gives 2² = 4. Doubling would use a linear rule, no change would ignore v, and halving would use an inverse rule."
  }));

/* p1-circ-1/card2
   major · rc[2] · The velocity description puts the tangent at right angles to the circle itself.
*/
rc98("p1-circ-1", 2, {
  p: [
    {"t": "eq", "eq": "a = v^2 / r", "cap": "constant speed v on a circle of radius r"},
    {"t": "p", "x": "This **centripetal** acceleration always points toward the [[centre]] of the circle."},
    {"t": "p", "x": "Velocity is tangent to the circle, at right angles to the radius."}
  ]
});

/* p1-circ-1/card4
   major · rc[4] · The card promises a straight trajectory while its own feedback has to add a gravity assumption.
*/
rc98("p1-circ-1", 4, {
  p: [
    {"t": "p", "x": "Picture a ball whirled in a horizontal circle, seen from above. Let go of the string and ignore air resistance."},
    {"t": "take", "x": "Seen from above, the ball carries on along the tangent. Gravity still pulls it downward."}
  ],
  "g": {"at": 1, "q": "Which way does the ball go?", "o": [["Along the tangent", 1, "The string stops turning the ball. Its horizontal velocity stays the same."], ["Straight outward, away from the centre", 0, "At release its velocity is tangent to the circle. Releasing it gives no outward push."]]}
});

/* p1-circ-2#0
   major · why · The explanation of centrifugal force needs a reference frame.
*/
qfix("p1-circ-2", 0, /^A car rounds a flat curve at a steady speed without skidding\. What force pulls it toward the centre\?$/, (q) => Object.assign(q, {
    why: "The tyres grip without sliding sideways, so static friction supplies the inward force. Kinetic friction would apply to sliding tyres. The normal force is vertical, and in the road's frame there is no outward centrifugal force."
  }));

/* p1-circ-2#3
   major · q · The prompt asks about top speeds but the answer is the friction-limited speed.
   major · why · The feedback omits the engine limit and the two sources of the opposing mass-based predictions.
*/
qfix("p1-circ-2", 3, /^A heavy truck and a light car have tyres with the same μₛ\. On the same flat curve, how do their top speeds compare\?$/, (q) => Object.assign(q, {
    q: "A heavy truck and a light car have tyres with the same μₛ. On the same flat curve, how do their maximum speeds before skidding compare in the ideal friction model?",
    why: "The truck needs more inward force at a given speed, which alone would favour the car. It also gets more maximum friction, which alone would favour the truck. The two mass factors cancel. Engine power does not set the sideways friction limit."
  }));

/* p1-circ-2#4
   major · why · The feedback does not distinguish sunlight from the force that turns the Moon.
*/
qfix("p1-circ-2", 4, /^What provides the centripetal force that keeps the Moon in its orbit\?$/, (q) => Object.assign(q, {
    why: "Earth's gravity points toward Earth and turns the Moon. The Moon's speed describes its motion, and sunlight does not supply an inward pull toward Earth. In an Earth-centred inertial approximation there is no outward centrifugal force."
  }));

/* p1-circ-2#7
   major · q · v = √(μₛgr) gives 9.90, 12.1, 18.5 and 22.1 m/s.
*/
qfix("p1-circ-2", 7, /^Rank these flat curves by the fastest safe speed, slowest first\.$/, (q) => Object.assign(q, {
    q: "Rank these flat curves by the speed at the threshold of skidding, slowest first. Use g = 9.8 m/s²."
  }));

/* p1-circ-2#8
   major · why · Centripetal force is the net inward component of all forces and need not be a single real force.
*/
qfix("p1-circ-2", 8, /^Match each turning object to the force that pulls it toward the centre\.$/, (q) => Object.assign(q, {
    why: "The centripetal force is the net inward force. In these examples it comes from tension, tyre friction, gravity, or the wall's normal force."
  }));

/* p1-circ-2/card0
   major · rc[0] · The hook asserts that ice cannot provide any friction.
*/
rc98("p1-circ-2", 0, {
  p: [
    {"t": "p", "x": "On very slippery ice, a turning car can skid almost [[straight on]]."},
    {"t": "p", "x": "Turning takes an inward force. On ice, the tyres may have too little grip to supply it."}
  ]
});

/* p1-circ-2/card1
   major · rc[1] · The definition suggests any one inward force is itself the whole centripetal force.
*/
rc98("p1-circ-2", 1, {
  p: [
    {"t": "p", "x": "The **centripetal force** is the net force component pointing [[to the centre]]. Sometimes one force supplies it all:"},
    {"t": "tbl", "head": ["Turning object", "Pulled in by"], "rows": [["ball on a string", "tension"], ["car on a flat curve", "friction"], ["the Moon", "Earth's gravity"]]}
  ]
});

/* p1-circ-3#1
   critical · q · At N = 0, v = √(9.8 × 12) = 10.84 m/s.
*/
qfix("p1-circ-3", 1, /^What is the slowest a coaster can go at the top of a loop of radius 12 m and stay on the track\?$/, (q) => updateNumericQuestion("p1-circ-3#1", q, {
    q: "A car travels inside a circular loop of radius 12 m. Only gravity and the track's inward push act at the top. What is the minimum speed for contact there? Use g = 9.8 m/s²."
  }));

/* p1-circ-3#2
   critical · q · For the same v and r, N_bottom = m(v²/r + g), N_side = mv²/r, N_top = m(v²/r − g).
   major · why · The explanation only compares top and bottom, leaving the side and equal-force options unaddressed.
*/
qfix("p1-circ-3", 2, /^A rider goes round a vertical loop\. Where is the force from the seat largest\?$/, (q) => Object.assign(q, {
    q: "A rider moves at constant speed inside a circular loop, with the seat pushing toward the centre. Where is that push largest?",
    why: "At the bottom the seat must overcome weight and still turn the rider. At the side gravity has no radial component, and at the top gravity helps turn the rider. The required turning force is constant, but gravity's radial component changes around the loop."
  }));

/* p1-circ-3#4
   major · q · The threshold model assumes no restraint supplies another force on the rider.
   major · why · The explanation does not directly address the no-force choice.
*/
qfix("p1-circ-3", 4, /^A coaster passes the top of a loop at exactly the minimum speed √\(gr\)\. Which forces act on the rider there\?$/, (q) => Object.assign(q, {
    q: "A rider inside a circular loop reaches the top at exactly the contact threshold, √(gr). Apart from gravity, the seat can only push inward. Which forces act on the rider there?",
    why: "At the contact threshold the seat's normal force is zero. Gravity still acts and provides the inward force by itself. There is no outward force in the ground frame."
  }));

/* p1-circ-3#6
   major · ans · The keyed explanation for a fast bucket excludes the equality case when contact is just maintained.
   major · why · The explanation treats the required force as strictly larger than weight at every speed that keeps the water in, and omits air pressure.
*/
qfix("p1-circ-3", 6, /^You swing a bucket of water in a vertical circle fast enough\. Why doesn't the water fall out at the top\?$/, (q) => Object.assign(q, {
    ans: "The bucket and water turn together, with gravity and any push from the bucket directed inward",
    why: "At the top, the water needs downward acceleration v²/r. When v²/r equals g, gravity is enough. Above that speed the bucket pushes the water down too. Gravity stays on, and neither air pressure nor an outward force holds the water in."
  }));

/* p1-circ-3#8
   major · q · The hump formula would give an impossible negative normal force if contact were lost.
*/
qfix("p1-circ-3", 8, /^Match each spot to the normal force on a rider moving at speed v\.$/, (q) => Object.assign(q, {
    q: "A rider stays in contact with the seat as it moves at speed v through each spot. Match each spot to the normal force."
  }));

/* p1-circ-3/card2
   major · rc[2] · The top-versus-bottom comparison omits the need to hold speed fixed or constrain its change.
*/
rc98("p1-circ-3", 2, {
  p: [
    {"t": "p", "x": "At the top of the loop you're upside down. The centre is below you, so the track and gravity both push toward it:"},
    {"t": "eq", "eq": "N + m g = m v^2 / r", "cap": "top, inside the loop"},
    {"t": "take", "x": "For the same speed, gravity helps turn the rider at the top, so the seat pushes less."}
  ],
  "g": {"at": 1, "q": "At the same speed, where does the seat push harder?", "o": [["At the bottom", 1, "There N has to hold the rider up and turn them: N = m(g + v²/r)."], ["At the top", 0, "Gravity already provides part of the inward force at the top, so the seat supplies less."]]}
});

/* p1-circ-3/card3
   major · rc[3] · v = √(9.8 × 10) = 9.90 m/s.
*/
rc98("p1-circ-3", 3, {
  p: [
    {"t": "p", "x": "If the track can only push inward, contact is just maintained when N reaches zero. Then [[gravity]] alone turns the car:"},
    {"t": "eq", "eq": "v_{min} = √{g r}", "cap": "top of a circular loop · gravity alone at the threshold"},
    {"t": "vt", "l": "r = 10 m", "v": "v_{min} = 9.90", "u": "m/s"}
  ]
});

/* p1-circ-3/card4
   major · rc[4] · 276/(60 × 9.8) = 0.4694.
*/
rc98("p1-circ-3", 4, {
  p: [
    {"t": "p", "x": "The same rider at the top at 12 m/s:"},
    {"t": "step", "f": "N = 60 (12²/10 − 9.8)", "v": "276", "u": "N", "fin": 1},
    {"t": "take", "x": "The seat pushes with less than half the rider's weight. Below 9.90 m/s, a car that the track can only push would lose contact."}
  ]
});

/* p1-circ-3/card5
   major · rc[5] · v²/r = 14²/20 = 9.80 m/s², so N = 0 at the threshold.
*/
rc98("p1-circ-3", 5, {
  p: [
    {"t": "p", "x": "Driving over a hump, the centre is below the road. Now the road pushes up while you curve down:"},
    {"t": "eq", "eq": "N = m (g − v^2 / r)", "cap": "top of a hump · seat pushes up while in contact"},
    {"t": "take", "x": "Over a 20 m radius hump at 14 m/s, N [[drops]] to zero: that floating feeling is 'airtime'."}
  ]
});

/* p1-circ-4#0
   major · q · F = 6.67×10⁻¹¹ × 1000²/2.0² N = 16.68 µN.
*/
qfix("p1-circ-4", 0, /^Two 1000 kg cars are parked with their centres 2\.0 m apart\. What is the gravitational pull between them, in micronewtons \(µN\)\?$/, (q) => updateNumericQuestion("p1-circ-4#0", q, {
    q: "Treat two 1000 kg cars as point masses 2.0 m apart. What is their gravitational attraction in micronewtons (µN)? Use G = 6.67×10⁻¹¹ N·m²/kg²."
  }));

/* p1-circ-4#1
   major · why · 1/3² = 1/9.
*/
qfix("p1-circ-4", 1, /^Two moons move to three times their original distance apart\. What happens to the gravitational force between them\?$/, (q) => Object.assign(q, {
    why: "The force is proportional to 1/r², so three times the distance gives one ninth. One third forgets to square, one sixth doubles three instead of squaring it, and no change ignores distance."
  }));

/* p1-circ-4#3
   major · why · (6371/(6371+400))² = 0.8853.
*/
qfix("p1-circ-4", 3, /^Why do astronauts on the ISS float\?$/, (q) => Object.assign(q, {
    why: "Earth's gravity there is still about 89% of its ground value. It keeps the station and astronauts in free fall together. They float because nothing supports them against that fall. The station's spin does not cancel gravity."
  }));

/* p1-circ-4#5
   major · why · The feedback omits the direction and dependence distractors.
*/
qfix("p1-circ-4", 5, /^Earth pulls a falling apple down with 1\.0 N\. What force does the apple exert on Earth\?$/, (q) => Object.assign(q, {
    why: "The apple pulls Earth toward the apple with 1.0 N, opposite to Earth's pull. As the apple falls the force can change, but at every instant both pulls have equal size. Earth's large mass makes its acceleration tiny, while its force is 1.0 N."
  }));

/* p1-circ-4/card1
   major · rc[1] · The centre-to-centre inverse-square formula does not in general hold between arbitrary extended bodies.
*/
rc98("p1-circ-4", 1, {
  p: [
    {"t": "eq", "eq": "F = G m_1 m_2 / r^2", "cap": "point masses or spheres with symmetric density · r centre to centre"},
    {"t": "vars", "lab": "The symbols", "vars": [["G", "6.67×10⁻¹¹ N·m²/kg², a tiny constant"], ["m₁, m₂", "the two masses, in kg"]]},
    {"t": "take", "x": "Both masses feel [[the same]] size of pull, in opposite directions: Newton's third law."}
  ]
});

/* p1-circ-4/card2
   major · rc[2] · F = 6.67×10⁻¹¹ × 70²/1.0² = 3.268×10⁻⁷ N.
*/
rc98("p1-circ-4", 2, {
  p: [
    {"t": "p", "x": "Treat two 70 kg people as point masses 1.0 m apart:"},
    {"t": "step", "f": "F = 6.67×10⁻¹¹ × 70 × 70 / 1.0²", "v": "3.3×10⁻⁷", "u": "N", "fin": 1},
    {"t": "take", "x": "That's far too small to feel. A much larger mass, such as Earth, can exert a much stronger pull."}
  ],
  "g": {"at": 1, "q": "Earth pulls you down with 700 N. How hard do you pull up on Earth?", "o": [["700 N", 1, "Third law: the forces are equal and opposite. Earth just has so much mass that it barely accelerates."], ["Almost nothing", 0, "The force is the same 700 N. It's Earth's acceleration that's tiny, not the force."]]}
});

/* p1-circ-5#0
   critical · q · v = √(3.986×10¹⁴/(7.000×10⁶)) = 7.546 km/s.
*/
qfix("p1-circ-5", 0, /^A satellite orbits 7000 km from Earth's centre\. What is its speed, in km\/s\? \(GM = 3\.986×10¹⁴ m³\/s²\)$/, (q) => updateNumericQuestion("p1-circ-5#0", q, {
    q: "A satellite is in a circular orbit 7000 km from Earth's centre. What is its speed, in km/s? Use GM = 3.986×10¹⁴ m³/s²."
  }));

/* p1-circ-5#2
   major · q · T = 2π × 7.000×10⁶/(7546 × 60) = 97.14 min.
*/
qfix("p1-circ-5", 2, /^The same satellite \(7000 km from the centre, 7546 m\/s\)\. How long does one orbit take, in minutes\?$/, (q) => updateNumericQuestion("p1-circ-5#2", q, {
    q: "A satellite moves at 7546 m/s in a circular orbit 7000 km from Earth's centre. How long does one lap take, in minutes?"
  }));

/* p1-circ-5#5
   major · q · The radius–period scaling uses circular orbits around the same body.
   major · why · 4^(3/2) = 8.
*/
qfix("p1-circ-5", 5, /^A satellite's orbit radius is made 4 times bigger\. By what factor does its period change\?$/, (q) => Object.assign(q, {
    q: "A satellite moves to a circular orbit four times as far from Earth's centre as its original circular orbit. By what factor does its period change?",
    why: "Kepler's law gives T ∝ r³ᐟ², so the factor is √(4³) = 8. The factors 4, 2 and 16 would come from scaling the period as r, √r or r²."
  }));

/* p1-circ-5#6
   major · q · T = 43092 s; r = [GM(T/2π)²]^(1/3) = 26565.8 km.
*/
qfix("p1-circ-5", 6, /^GPS satellites orbit once every 11\.97 hours\. How far are they from Earth's centre, in km\? \(GM = 3\.986×10¹⁴ m³\/s²\)$/, (q) => updateNumericQuestion("p1-circ-5#6", q, {
    q: "A GPS satellite completes a circular orbit every 11.97 hours. How far is it from Earth's centre, in km? Use GM = 3.986×10¹⁴ m³/s²."
  }));

/* p1-circ-5/card0
   major · rc[0] · The orbit thought experiment needs to neglect atmospheric drag and mountains along the path.
*/
rc98("p1-circ-5", 0, {
  p: [
    {"t": "p", "x": "Imagine firing a cannonball horizontally from a very tall mountain, with no air resistance. At first, firing it [[faster]] makes it land farther away."},
    {"t": "p", "x": "At the right speed, Earth's surface curves away as quickly as the ball falls. If its path stays clear, it keeps orbiting."}
  ]
});

/* p1-circ-5/card4
   major · rc[4] · Using the sidereal period 86164 s and GM = 3.986×10¹⁴ m³/s² gives r ≈ 42164 km.
*/
rc98("p1-circ-5", 4, {
  p: [
    {"t": "p", "x": "A circular orbit above the equator, in Earth's direction of spin, can match Earth's rotation period of about 23.93 h."},
    {"t": "vt", "l": "r from Earth's centre", "v": "42,160", "u": "km"},
    {"t": "take", "x": "At about 35,800 km above Earth, the satellite [[stays above]] one spot on the equator. This is a geostationary orbit."}
  ]
});

/* p1-en-1#2
   major · why · 100 × 9.8 = 980 N and 980 × 3 = 2940 N·s.
*/
qfix("p1-en-1", 2, /^A weightlifter holds a 100 kg barbell still above their head for 3 seconds\. How much work do they do on it\?$/, (q) => Object.assign(q, {
    why: "The barbell stays still, so its displacement and the work are zero. 980 is its weight in newtons. Multiplying that weight by 3 seconds gives force times time. Height does not matter during the hold."
  }));

/* p1-en-1#3
   major · why · The explanation omits why the positive, zero and speed-dependent choices are wrong.
*/
qfix("p1-en-1", 3, /^A box slides across the floor and slows down\. What sign is the work done on it by friction\?$/, (q) => Object.assign(q, {
    why: "On a stationary floor, sliding friction points backward, so cos 180° = −1 and its work is negative. Positive work would require a forward force component, and zero work would require no displacement or a perpendicular force. Changing the speed leaves the sign unchanged."
  }));

/* p1-en-1#5
   major · why · The explanation omits why the two nonzero signs and gravitational-energy expression are wrong.
*/
qfix("p1-en-1", 5, /^A satellite moves in a circular orbit\. How much work does gravity do on it over one lap\?$/, (q) => Object.assign(q, {
    why: "Gravity points toward the centre at every instant, perpendicular to the satellite's motion, so its work is zero. Positive or negative work would require a force component along or against the motion. GMm/r is the magnitude of gravitational potential energy. The question asks for work over one circular orbit."
  }));

/* p1-en-1#9
   major · q · 3.0 × 9.8 = 29.4 N, and 29.4 × 10 × cos 90° = 0 J.
*/
qfix("p1-en-1", 9, /^A waiter carries a 3\.0 kg tray 10 m across a room at a steady speed\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A waiter carries a 3.0 kg tray 10 m horizontally at a steady speed. Use g = 9.8 m/s². Which line first goes wrong?"
  }));

/* p1-en-1/card3
   critical · rc[3] · cos 90° = 0.
*/
rc98("p1-en-1", 3, {
  p: [
    {"t": "tbl", "head": ["Angle θ", "Work"], "rows": [["0° ≤ θ < 90°", "positive"], ["90°", "zero"], ["90° < θ ≤ 180°", "negative"]], "hi": [1, 1]},
    {"t": "p", "x": "A force at right angles to the motion does no work. Friction, pointing backward, does negative work."}
  ]
});

/* p1-en-2#2
   major · why · 2² = 4 and 2³ = 8.
*/
qfix("p1-en-2", 2, /^A runner doubles her speed\. What happens to her kinetic energy\?$/, (q) => Object.assign(q, {
    why: "At the same mass, KE depends on speed squared. Doubling speed gives 2² = 4 times the energy. Doubling the energy would use a linear rule, eight times would use a cube, and leaving it unchanged would ignore the increase in speed."
  }));

/* p1-en-2#4
   major · q · 900/(2 × 0.40 × 9.8) = 114.8 m.
*/
qfix("p1-en-2", 4, /^A car skids to a stop from 30 m\/s on a wet road with μ = 0\.40\. How far does it slide\?$/, (q) => updateNumericQuestion("p1-en-2#4", q, {
    q: "A car skids to a stop from 30 m/s on a level wet road. Take μₖ = 0.40 as constant and g = 9.8 m/s². How far does it slide?"
  }));

/* p1-en-2#5
   major · q · 16 × (30/15)² = 64.0 m.
   major · why · 16 × (30/15)² = 64.0 m.
*/
qfix("p1-en-2", 5, /^A car braking from 15 m\/s stops in 16 m\. On the same road, how far does it need from 30 m\/s\?$/, (q) => Object.assign(q, {
    q: "A car skids to a stop from 15 m/s in 16 m. With the same constant braking force, how far does it skid from 30 m/s?",
    why: "Double the speed gives four times the kinetic energy, so the same braking force needs 4 × 16 = 64 m. 32 m scales the distance directly with speed, 48 m uses a factor of three, and 16 m leaves the distance unchanged even though more energy must be removed."
  }));

/* p1-en-2/card0
   major · rc[0] · At fixed force and mass, d(2v)/d(v) = (2v/v)² = 4.
*/
rc98("p1-en-2", 0, {
  p: [
    {"t": "p", "x": "With the same braking force, doubling your speed gives about four times the braking distance."},
    {"t": "p", "x": "The reason is in how energy depends on speed."}
  ]
});

/* p1-en-2/card3
   major · rc[3] · The balance uses a constant friction force and equates the magnitude of its work to the positive initial kinetic energy.
*/
rc98("p1-en-2", 3, {
  p: [
    {"t": "p", "x": "As a car skids to a stop on a level road, a constant friction force μmg removes its kinetic energy over the braking distance $d$."},
    {"t": "eq", "eq": "μ m g d = ½ m v^2", "cap": "magnitude of friction work = initial KE"},
    {"t": "eq", "eq": "d = v^2 / (2 μ g)", "cap": "level road · mass cancels"},
    {"t": "vt", "l": "20 m/s, dry road (μ = 0.7)", "v": "d = 29.2", "u": "m"}
  ]
});

/* p1-en-2/card4
   major · rc[4] · At g = 9.8 m/s² and μ = 0.70, v²/(2μg) yields 7.289, 29.15 and 65.60 m.
*/
rc98("p1-en-2", 4, {
  p: [
    {"t": "tbl", "head": ["Speed", "Braking distance (μ = 0.70)"], "rows": [["10 m/s", "7.3 m"], ["20 m/s", "29.2 m"], ["30 m/s", "65.6 m"]]},
    {"t": "take", "x": "Distance grows as v²: three times the speed, nine times the distance."}
  ],
  "g": {"at": 1, "q": "With the same braking force, a car's speed doubles. Its braking distance…", "o": [["becomes 4 times longer", 1, "d ∝ v², because the kinetic energy to remove goes as v²."], ["doubles", 0, "There's 4 times the kinetic energy to remove, and the friction force is the same, so 4 times the distance."]]}
});

/* p1-en-2/card5
   major · rc[5] · At 20 m/s, a 2.0 s reaction is 40.0 m; with μ = 0.70, braking distance is 29.2 m.
*/
rc98("p1-en-2", 5, {
  p: [
    {"t": "p", "x": "Real stopping also includes your reaction time, about 1 s. At 20 m/s that's 20 m travelled before braking even starts."},
    {"t": "take", "x": "With the same reaction time and braking force, reaction distance grows as v and braking distance as v². Either can be longer, depending on the conditions."}
  ]
});

/* p1-en-3#2
   critical · q · For both, √(2 × 9.8 × 5.0) = 9.90 m/s. With nonzero starting speed, v² = v₀² + 2gh.
   major · why · √(2 × 9.8 × 5.0) = 9.90 m/s.
*/
qfix("p1-en-3", 2, /^Two frictionless slides start 5 m up\. One is steep, one gentle\. How do the riders' speeds at the bottom compare\?$/, (q) => Object.assign(q, {
    q: "Two riders start from rest on straight, frictionless slides. One is steep and one is gentle. Each rider drops 5.0 m. How do their speeds at the bottom compare?",
    why: "Both start from rest and drop 5.0 m, so both reach v = √(2gh) = 9.90 m/s. The steeper slope changes how quickly the rider gains speed. The gentle slide gives the same energy gain per kilogram, and mass cancels."
  }));

/* p1-en-3#3
   major · q · 6.0²/(2 × 9.8) = 1.837 m.
*/
qfix("p1-en-3", 3, /^A skateboarder moving at 6\.0 m\/s at the bottom of a frictionless ramp rolls up it\. How high does she get\?$/, (q) => updateNumericQuestion("p1-en-3#3", q, {
    q: "A rider slides up a frictionless ramp at 6.0 m/s at the bottom. How high above the bottom does she get?"
  }));

/* p1-en-3#5
   major · why · The explanation leaves the cliff-height distractor unstated.
*/
qfix("p1-en-3", 5, /^From a cliff top, you throw one ball up and an identical ball down, both at 10 m\/s\. Ignoring air, how do their speeds compare when they hit the beach\?$/, (q) => Object.assign(q, {
    why: "Both balls start with the same kinetic energy and gravitational potential energy. Ignoring air resistance, they reach the beach with the same kinetic energy. Throwing one up and the other down changes their flight times, and a higher cliff increases both impact speeds equally."
  }));

/* p1-en-3#8
   major · why · The explanation does not explain how to distinguish the four expressions.
*/
qfix("p1-en-3", 8, /^Match each kind of energy to its formula\.$/, (q) => Object.assign(q, {
    why: "Near Earth, gravitational potential energy changes with height. An ideal spring stores energy proportional to the square of its stretch or compression. Kinetic energy depends on speed squared. The work by a constant force uses the component along the displacement."
  }));

/* p1-en-3/card0
   major · rc[0] · The opening's universal coast and speed claim omits the initial-rest and negligible-loss assumptions.
*/
rc98("p1-en-3", 0, {
  p: [
    {"t": "p", "x": "Imagine a roller coaster starting from rest at the top of its first hill. If friction and drag are negligible, each drop turns gravitational potential energy into kinetic energy."},
    {"t": "p", "x": "The coaster stores energy because of its [[height]]."}
  ]
});

/* p1-en-3/card3
   major · rc[3] · Equal bottom speeds require equal initial speeds and equal drops, and the timing comparison presumes straight slopes.
*/
rc98("p1-en-3", 3, {
  p: [
    {"t": "p", "x": "Two riders start from rest on straight, frictionless slides. One is steep and short, the other gentle and long. Both riders drop the same height."},
    {"t": "take", "x": "Same drop in height, same energy turned into KE, same speed at the bottom. The steep one just gets there sooner."}
  ],
  "g": {"at": 1, "q": "Which rider is faster at the bottom?", "o": [["Neither: the same speed", 1, "Speed at the bottom depends only on the height dropped: v = √(2gh)."], ["The one on the steep slide", 0, "The steep slide speeds you up faster, but over a shorter distance. The final speed only depends on height."]]}
});

/* p1-en-3/card5
   major · rc[5] · 50 × 9.8 × 5.0 = 2450 J, and 50 × 9.8 × 2.5 = 1225 J.
*/
rc98("p1-en-3", 5, {
  p: [
    {"t": "p", "x": "Energy bar chart for a 50 kg skater released from rest 5.0 m above the bottom. Ignore friction and drag."},
    {"t": "tbl", "head": ["Where", "PE", "KE"], "rows": [["top", "2450 J", "0"], ["2.5 m above the bottom", "1225 J", "1225 J"], ["bottom", "0", "2450 J"]], "hi": [2, 2]}
  ]
});

/* p1-en-4#0
   major · q · The answer depends on friction brakes operating without skidding or regenerative braking.
   major · why · The explanation does not account for the fuel and potential-energy choices.
*/
qfix("p1-en-4", 0, /^A car brakes to a stop\. Where does most of its kinetic energy go\?$/, (q) => Object.assign(q, {
    q: "A car uses conventional friction brakes on a level road, without skidding. Where does most of its kinetic energy go during braking?",
    why: "Friction turns most of the car's kinetic energy into thermal energy in the brakes. The energy is conserved, no fuel is added to the tank, and the car stays at the same height."
  }));

/* p1-en-4#1
   critical · q · 30 × 9.8 × 2.5 − ½ × 30 × 5.0² = 360 J.
*/
qfix("p1-en-4", 1, /^A 30 kg child slides down a 2\.5 m high slide and reaches the bottom at 5\.0 m\/s\. How much thermal energy did friction produce\?$/, (q) => updateNumericQuestion("p1-en-4#1", q, {
    q: "A 30 kg child starts from rest and slides down a slide with a 2.5 m vertical drop. The child reaches the bottom at 5.0 m/s. Ignoring air resistance, how much thermal energy did sliding friction produce?"
  }));

/* p1-en-4#3
   major · q · The total-energy comparison requires specifying the energy-accounting system.
   major · why · The explanation does not address the distractor that the energy drops to zero at the bottom.
*/
qfix("p1-en-4", 3, /^A block slides down a rough ramp\. What happens to the total energy \(KE \+ PE \+ thermal\)\?$/, (q) => Object.assign(q, {
    q: "A block slides down a rough ramp. The block and ramp exchange no energy with their surroundings. What happens to their total energy (KE + gravitational PE + thermal)?",
    why: "Mechanical energy decreases while thermal energy increases by the same amount. Adding all three terms gives the same total throughout the slide, including at the bottom."
  }));

/* p1-en-4#5
   critical · q · 1 − 1.5/2.0 = 0.250 = 25.0%.
   major · why · 1 − 1.5/2.0 = 25.0%.
*/
qfix("p1-en-4", 5, /^A ball dropped from 2\.0 m bounces back up to 1\.5 m\. What fraction of its mechanical energy was lost in the bounce\?$/, (q) => Object.assign(q, {
    q: "A ball dropped from 2.0 m bounces to 1.5 m. Ignore air resistance and measure potential energy from the floor. What percentage of its mechanical energy was lost in the bounce?",
    why: "It keeps 1.5/2.0 = 75%, so it loses 25%. 75% is the fraction kept. The 0.50 m drop must be divided by the original 2.0 m before converting to a percent, which rules out 50% and 0.5%."
  }));

/* p1-en-4#6
   major · q · ½ × 1200 × 25² = 375 kJ.
*/
qfix("p1-en-4", 6, /^A 1200 kg car brakes from 25 m\/s to rest\. How much thermal energy is produced, in kJ\?$/, (q) => updateNumericQuestion("p1-en-4#6", q, {
    q: "A 1200 kg car slows from 25 m/s to rest on a level road using friction brakes. Assume all the lost kinetic energy becomes thermal energy. How much thermal energy is produced, in kJ?"
  }));

/* p1-en-4#7
   critical · items · 40 × 9.8 × 3.0 − ½ × 40 × 6.0² = 456 J, before any unreported initial kinetic energy.
   major · q · Mechanical energy losses in order are 4.90, 90.0, 456 and 2000 J.
*/
qfix("p1-en-4", 7, /^Rank by the thermal energy produced, least first\.$/, (q) => Object.assign(q, {
    items: ["a 0.50 kg ball dropped from 2.0 m that bounces to 1.0 m", "a 20 kg sled sliding to a stop from 3.0 m/s", "a 40 kg child starting from rest and sliding down a 3.0 m vertical drop, reaching 6.0 m/s at the bottom", "a 1000 kg car braking to a stop from 2.0 m/s"],
    q: "Rank by thermal energy produced, least first. Ignore air resistance and assume all lost mechanical energy becomes thermal energy."
  }));

/* p1-en-4#9
   critical · q · 1176 − 720 = 456 J transferred, given the stated initial condition.
*/
qfix("p1-en-4", 9, /^A 40 kg child slides down a 3\.0 m slide and reaches the bottom at 6\.0 m\/s\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A 40 kg child starts from rest and drops 3.0 m in height on a slide, reaching 6.0 m/s at the bottom. Ignore air resistance. Which line first goes wrong?"
  }));

/* p1-en-4/card1
   major · rc[1] · The feedback assigns an exact amount to heating without setting the energy boundary or neglecting other transfers.
*/
rc98("p1-en-4", 1, {
  p: [
    {"t": "p", "x": "Friction turns kinetic energy into **thermal energy**: the random jiggling of atoms that we feel as warmth."},
    {"t": "take", "x": "Total energy is always conserved. What friction removes is mechanical energy, KE + PE."}
  ],
  "g": {"at": 1, "q": "When friction slows a sliding box, is energy destroyed?", "o": [["No: it becomes thermal energy", 1, "If the box and floor retain all the energy transferred by friction, their thermal energy rises by the amount of mechanical energy lost. Rub your hands together to feel it."], ["Yes: friction destroys it", 0, "Energy is never destroyed. It changes into thermal energy, which is just harder to use."]]}
});

/* p1-en-4/card2
   major · rc[2] · The fd term assumes constant opposing sliding friction and represents the positive magnitude of its work.
*/
rc98("p1-en-4", 2, {
  p: [
    {"t": "p", "x": "If sliding friction is the only energy loss, add a thermal term to the energy balance:"},
    {"t": "eq", "eq": "E_i = E_f + f d", "cap": "constant sliding friction · E = KE + PE · d is distance slid"},
    {"t": "p", "x": "$fd$ is the magnitude of the work friction does, transferred into thermal energy."}
  ]
});

/* p1-en-4/card3
   critical · rc[3] · 40 × 9.8 × 3.0 − ½ × 40 × 6.0² = 456 J.
*/
rc98("p1-en-4", 3, {
  p: [
    {"t": "p", "x": "A 40 kg child starts from rest, drops 3.0 m on a slide and reaches the bottom at 6.0 m/s. Ignore air resistance."},
    {"t": "step", "f": "PE at top: 40 × 9.8 × 3.0", "v": "1176", "u": "J"},
    {"t": "step", "f": "KE at bottom: ½ × 40 × 6.0²", "v": "720", "u": "J"},
    {"t": "step", "f": "thermal: 1176 − 720", "v": "456", "u": "J", "fin": 1}
  ]
});

/* p1-en-5#1
   critical · q · The everyday reading of 'takes energy' includes metabolic energy, so more energy and more power is a plausible answer.
   major · why · The explanation conflates metabolic expenditure with gain in gravitational potential energy.
*/
qfix("p1-en-5", 1, /^You walk up a flight of stairs, then run up the same stairs\. Compared with walking, running takes…$/, (q) => Object.assign(q, {
    q: "The same person walks and then runs up the same stairs. Compare the gain in gravitational potential energy and the average power used to gain that energy.",
    why: "The gain in gravitational potential energy is mgh both times. Running takes less time, so the rate of gaining that energy is higher. The gain is fixed by the same mass and height, and the average powers differ because the times differ."
  }));

/* p1-en-5#5
   major · why · 1000 × 60 × 60 = 3.60 × 10⁶ J.
*/
qfix("p1-en-5", 5, /^How many joules are in 1 kilowatt-hour\?$/, (q) => Object.assign(q, {
    why: "1 kWh = 1000 W × 3600 s = 3,600,000 J. 1000 converts only kW to W, 3600 converts only hours to seconds, and 60,000 converts the hour to minutes instead of seconds."
  }));

/* p1-en-5#7
   major · items · Fv cos θ = 3000 W at θ = 0°, and 0 W at 90°.
*/
qfix("p1-en-5", 7, /^Rank by power, least first\.$/, (q) => Object.assign(q, {
    items: ["lifting 10 kg up 1.0 m in 1.0 s", "a 60 kg person climbing 3.0 m in 4.0 s", "a 1500 N force acting along motion at 2.0 m/s", "lifting 100 kg up 10 m in 2.0 s"]
  }));

/* p1-en-5#8
   major · pairs · The match gives average-power, parallel-force and constant-power formulas with unrestricted labels.
   major · why · The explanation omits the force-angle and constant-power conditions and the work expression.
*/
qfix("p1-en-5", 8, /^Match each quantity to its formula\.$/, (q) => Object.assign(q, {
    pairs: [["average power", "W/t"], ["power of a force along the motion", "Fv"], ["energy used at constant power", "P × t"], ["work by a constant force", "Fd cosθ"]],
    why: "Average power is work divided by time. A force along the motion delivers power Fv. At constant power, energy transferred is power times time. A constant force at angle θ does work Fd cosθ."
  }));

/* p1-en-5/card0
   major · rc[0] · The opening implies the same metabolic expenditure when walking and running.
*/
rc98("p1-en-5", 0, {
  p: [
    {"t": "p", "x": "Walk up a flight of stairs, then run up it. Same height, same you, same gain in gravitational potential energy."},
    {"t": "p", "x": "So why is running so much [[harder]]? It's the rate."}
  ]
});

/* p1-en-5/card1
   major · rc[1] · Work divided by elapsed time gives average power.
*/
rc98("p1-en-5", 1, {
  p: [
    {"t": "eq", "eq": "P_{avg} = W / t", "cap": "average power over time t"},
    {"t": "p", "x": "Power is the [[rate]] of doing work, measured in **watts**: 1 W = 1 J/s."}
  ]
});

/* p1-en-5/card5
   major · rc[5] · Multiplying a power value by elapsed time assumes constant power or uses average power.
*/
rc98("p1-en-5", 5, {
  p: [
    {"t": "p", "x": "At constant power, energy used is power × time. Electricity bills use the **kilowatt-hour**: 1 kW for 1 hour."},
    {"t": "step", "f": "1 kWh = 1000 W × 3600 s", "v": "3.6", "u": "MJ"},
    {"t": "take", "x": "A 10 W LED bulb takes 100 hours to use 1 kWh. Power is [[how fast]]; energy is how much."}
  ]
});

/* p1-fl-1#3
   critical · q · p_bottom = p_surface + ρgh.
   major · why · The feedback omits the shared surface pressure assumption.
*/
qfix("p1-fl-1", 3, /^A wide tank and a narrow tube are both filled with water to the same depth\. How do the pressures at their bottoms compare\?$/, (q) => Object.assign(q, {
    q: "An open wide tank and an open narrow tube stand side by side. Both hold still water to the same depth. How do the pressures at their bottoms compare?",
    why: "Both surfaces have the same air pressure, and equal depths of the same still liquid add the same pressure. Neither container is higher just because it is wider or narrower. The total amount of water has no effect at a fixed depth."
  }));

/* p1-fl-1#4
   critical · q · 101.3 + 1025 × 9.8 × 25 / 1000 = 352.425 kPa.
*/
qfix("p1-fl-1", 4, /^A diver is 25 m down in seawater \(1025 kg\/m³\)\. What is the absolute pressure on them, in kPa\?$/, (q) => updateNumericQuestion("p1-fl-1#4", q, {
    q: "A diver is 25 m below the surface of seawater (1025 kg/m³). Air pressure at the surface is 101.3 kPa and g = 9.8 m/s². What is the absolute pressure on the diver, in kPa?"
  }));

/* p1-fl-1#5
   major · why · The feedback gives the area explanation without addressing the force, density, or blunt-edge options.
*/
qfix("p1-fl-1", 5, /^Why does a sharp knife cut better than a blunt one\?$/, (q) => Object.assign(q, {
    why: "A thin edge concentrates the same force on a smaller area, raising the pressure. Sharpness changes the contact area without changing the force or density. A blunt edge spreads the force over a wider area, lowering the pressure."
  }));

/* p1-fl-1#7
   major · q · p_abs = 0 kPa gauge + 101.3 kPa atmosphere = 101.3 kPa.
   major · why · p_g(vacuum) = 0 − 101.3 kPa = −101.3 kPa.
*/
qfix("p1-fl-1", 7, /^A tyre gauge on a flat tyre reads 0\. What is the pressure of the air inside\?$/, (q) => Object.assign(q, {
    q: "At sea level, a tyre gauge on a flat tyre reads 0. What is the approximate absolute pressure of the air inside?",
    why: "A tyre gauge measures the difference between inside and outside pressure. A zero reading means they are equal, about 101 kPa absolute at sea level. A vacuum would read about −101 kPa gauge, and negative gauge pressure would require the inside to be below the outside."
  }));

/* p1-fl-1/card3
   major · rc[3] · 101.3 + 1000 × 9.8 × 10/1000 = 199.3 kPa.
*/
rc98("p1-fl-1", 3, {
  p: [
    {"t": "eq", "eq": "p = p_0 + ρ g h", "cap": "Still liquid of constant density · h below the surface"},
    {"t": "p", "x": "Each layer carries the weight of the liquid above it. Go 10 m down in fresh water, with 101.3 kPa at the surface:"},
    {"t": "step", "f": "p = 101.3 + 1000 × 9.8 × 10 / 1000", "v": "199", "u": "kPa", "fin": 1}
  ]
});

/* p1-fl-1/card4
   major · rc[4] · 1000 × 9.8 × 2 / 1000 = 19.6 kPa gauge.
*/
rc98("p1-fl-1", 4, {
  p: [
    {"t": "p", "x": "A wide tank and a narrow tube open to the same air both hold still water to 2.0 m."},
    {"t": "take", "x": "At the same surface pressure, depth and density set the bottom pressure. The width does not matter."}
  ],
  "g": {"at": 1, "q": "Where is the pressure at the bottom bigger?", "o": [["Neither: it's the same", 1, "Both are 2.0 m deep: ρgh = 19.6 kPa above atmospheric in each."], ["In the wide tank", 0, "The wider tank holds more water, but at the same depth each floor has the same force per unit area."]]}
});

/* p1-fl-1/card5
   major · rc[5] · 220 + 101.3 = 321.3 kPa.
*/
rc98("p1-fl-1", 5, {
  p: [
    {"t": "p", "x": "Most gauges read pressure above the atmosphere's: **gauge pressure**. Add p₀ to get the **absolute** pressure."},
    {"t": "vt", "l": "220 kPa gauge at sea level: absolute", "v": "321", "u": "kPa"}
  ]
});

/* p1-fl-2#2
   major · why · The feedback omits why small objects still feel buoyancy and why trapped air under the log is unnecessary.
*/
qfix("p1-fl-2", 2, /^Why does a large log float while a tiny pebble sinks\?$/, (q) => Object.assign(q, {
    why: "The log floats because its average density is lower than water's. Large size alone cannot make it float, and it needs no air trapped below it. Even the little pebble feels a buoyant force, but it weighs more than the water it displaces."
  }));

/* p1-fl-2#4
   major · why · The explanation needs constant fluid density and fixed displaced volume to rule out all depth-dependent options.
*/
qfix("p1-fl-2", 4, /^A stone, fully under water, sinks from 1 m deep to 5 m deep\. What happens to the buoyant force on it\?$/, (q) => Object.assign(q, {
    why: "For a stone of fixed size in water of constant density, B = ρgV stays the same. Both the top and bottom pressures increase with depth by the same amount, so their difference neither grows nor shrinks."
  }));

/* p1-fl-2#7
   major · why · The feedback omits why keeping the same draft would not balance the weight.
*/
qfix("p1-fl-2", 7, /^A ship sails from a river \(fresh water\) out into the sea\. What happens\?$/, (q) => Object.assign(q, {
    why: "Seawater is denser, so a smaller displaced volume supports the same weight and the ship rises. It would need to sit lower in a less dense liquid. Staying at the old depth would displace too much weight in seawater."
  }));

/* p1-fl-2/card2
   major · rc[2] · The displayed constant-density formula omits that condition.
*/
rc98("p1-fl-2", 2, {
  p: [
    {"t": "eq", "eq": "B = ρ_{fluid} g V", "cap": "ρ: constant fluid density · V: volume displaced"},
    {"t": "p", "x": "Archimedes' principle: the buoyant force equals the weight of the fluid [[displaced]]."}
  ]
});

/* p1-fl-2/card3
   major · rc[3] · 917/1025 = 89.46% submerged.
*/
rc98("p1-fl-2", 3, {
  p: [
    {"t": "p", "x": "A floating object settles where buoyancy [[equals]] weight. In a liquid of constant density, the fraction submerged is $ρ_{object} / ρ_{fluid}$."},
    {"t": "tbl", "head": ["Object", "Fraction under"], "rows": [["pine (600 kg/m³) in water", "60%"], ["ice (917) in seawater (1025)", "89.5%"]]},
    {"t": "take", "x": "Only about a tenth of an iceberg shows."}
  ]
});

/* p1-fl-2/card4
   major · rc[4] · Wood and stone are not uniformly on opposite sides of freshwater density.
*/
rc98("p1-fl-2", 4, {
  p: [
    {"t": "p", "x": "A 10 kg pine log and a 10 g granite pebble are dropped into a lake."},
    {"t": "take", "x": "Density decides, not weight. The ship floats because its hull holds a lot of air: its average density is below water's."}
  ],
  "g": {"at": 1, "q": "Which one floats?", "o": [["The log", 1, "Pine is less dense than water, while granite is denser. Size doesn't decide whether they float."], ["The pebble, it's lighter", 0, "Light things don't automatically float. The pebble is denser than water, so it sinks."]]}
});

/* p1-fl-2/card5
   major · rc[5] · (1.20 − 0.95) × 9.8 × 2500 = 6125 N before other loads.
*/
rc98("p1-fl-2", 5, {
  p: [
    {"t": "p", "x": "Air gives buoyancy too. A 2500 m³ hot-air balloon displaces outside air at 1.20 kg/m³, and the hot air inside is 0.95 kg/m³:"},
    {"t": "step", "f": "Buoyancy minus hot air's weight = (1.20 − 0.95) × 9.8 × 2500", "v": "6.13", "u": "kN", "fin": 1},
    {"t": "take", "x": "That's the lift available before subtracting the envelope, basket and passengers' weight."}
  ]
});

/* p1-fl-3#2
   major · q · The change depends on the pipe having comparable circular sections and the same flow rate through both.
   major · why · A₂/A₁ = (1/2)² = 0.25; v₂/v₁ = 4.
*/
qfix("p1-fl-3", 2, /^A pipe narrows to half its diameter\. How does the water's speed change\?$/, (q) => Object.assign(q, {
    q: "A round pipe carrying steady water flow narrows to half its diameter. How does the speed in the narrow part compare with the speed in the wide part?",
    why: "Halving the diameter quarters the area, so the speed rises by a factor of four to maintain the flow rate. Doubling uses the diameter ratio instead of the area ratio. Halving reverses the relationship. Unchanged speed would cut the flow rate to one quarter."
  }));

/* p1-fl-3#5
   major · why · The feedback does not explain why speeding up, holding speed constant, or stopping would disagree with continuity.
*/
qfix("p1-fl-3", 5, /^A river flows from a narrow channel into a wide, equally deep stretch\. What happens to its speed\?$/, (q) => Object.assign(q, {
    why: "At the same flow rate and depth, a wider stretch has a bigger cross-section and a lower average speed. Speeding up or staying at the old speed would send more water through per second. Stopping would mean zero flow."
  }));

/* p1-fl-3#8
   major · pairs · The matching item states that a narrow section always speeds up the flow.
*/
qfix("p1-fl-3", 8, /^Match each idea to what it means\.$/, (q) => Object.assign(q, {
    pairs: [["flow rate Q", "volume passing per second"], ["A₁v₁ = A₂v₂", "what goes in must come out"], ["a narrower section", "faster flow at the same flow rate"], ["1 litre", "0.001 m³"]]
  }));

/* p1-fl-3/card0
   major · rc[0] · Restricting a real hose may change its flow rate, so continuity alone does not justify the before-and-after comparison.
*/
rc98("p1-fl-3", 0, {
  p: [
    {"t": "p", "x": "Water flows steadily through a hose and out through a narrow nozzle."},
    {"t": "p", "x": "The same volume passes each point per second, so it moves [[faster]] through the smaller opening."}
  ]
});

/* p1-fl-3/card2
   major · rc[2] · Continuity in this form also assumes steady flow with no leaks or branches.
*/
rc98("p1-fl-3", 2, {
  p: [
    {"t": "eq", "eq": "A_1 v_1 = A_2 v_2", "cap": "Steady flow of an incompressible liquid through one pipe"},
    {"t": "p", "x": "With no leaks or branches, the same volume passes both sections each second. The flow is [[faster]] where the pipe is narrower."}
  ]
});

/* p1-fl-3/card4
   critical · rc[4] · (4.71 × 10⁻⁴ m³/s) / (5.0 × 10⁻⁵ m²) = 9.42 m/s; the displayed unparenthesized expression gives 9.42 × 10⁻¹⁰.
*/
rc98("p1-fl-3", 4, {
  p: [
    {"t": "p", "x": "Your thumb leaves a gap of 0.50 cm² (5.0 × 10⁻⁵ m²) for the same 0.471 L/s:"},
    {"t": "step", "f": "v = (4.71 × 10⁻⁴) / (5.0 × 10⁻⁵)", "v": "9.42", "u": "m/s", "fin": 1}
  ]
});

/* p1-fl-3/card5
   major · rc[5] · Narrower rivers do not necessarily have a smaller section if depth also varies.
*/
rc98("p1-fl-3", 5, {
  p: [
    {"t": "p", "x": "Where a river stays equally deep and carries the same flow, water moves faster through a narrow gorge. The same idea applies to steady flow through a narrowed artery."},
    {"t": "take", "x": "Same flow rate, smaller area, [[faster]] flow."}
  ]
});

/* p1-fl-4#0
   major · why · The feedback omits the lossless-streamline condition and why the pressure does not necessarily drop to zero.
*/
qfix("p1-fl-4", 0, /^Water speeds up through a narrow section of a level pipe\. What happens to its pressure there\?$/, (q) => Object.assign(q, {
    why: "At the same height along a streamline with negligible friction, p + ½ρv² is constant. Higher or unchanged pressure would make that total rise as the water speeds up. Its pressure drops by an amount set by the speeds and need not reach zero."
  }));

/* p1-fl-4#1
   critical · q · 200 + 0.5 × 1000 × (1² − 4²)/1000 = 192.5 kPa without losses.
*/
qfix("p1-fl-4", 1, /^In a level pipe, water at 1\.0 m\/s has a pressure of 200 kPa\. It speeds up to 4\.0 m\/s\. What is the pressure there, in kPa\?$/, (q) => updateNumericQuestion("p1-fl-4#1", q, {
    q: "In a level pipe, water at 1.0 m/s has a pressure of 200 kPa. It speeds up to 4.0 m/s. Ignore flow losses. What is the pressure there, in kPa?"
  }));

/* p1-fl-4#3
   major · ans · The original answer asserts a cause for the pressure difference without the necessary flow conditions.
   major · q · The setup attributes the pressure difference to a fast jet and still surroundings without establishing a shared streamline.
   major · why · The feedback omits the force directions underlying the three distractors.
*/
qfix("p1-fl-4", 3, /^You blow between two hanging sheets of paper\. Why do they move together\?$/, (q) => Object.assign(q, {
    ans: "The higher pressure outside pushes the sheets inward",
    q: "The air pressure between two hanging sheets of paper is lower than the air pressure outside them. Why do the sheets move together?",
    why: "Air pushes from both sides, and the stronger push is on the outside. The air inside does not need to pull. The pressure difference explains the motion without a change in density or any electric charge."
  }));

/* p1-fl-4#4
   critical · q · 250 − 1000 × 9.8 × 4/1000 = 210.8 kPa without losses.
*/
qfix("p1-fl-4", 4, /^Water flows up a pipe of constant width that rises 4\.0 m\. The pressure at the bottom is 250 kPa\. What is it at the top\?$/, (q) => updateNumericQuestion("p1-fl-4#4", q, {
    q: "Water flows up a pipe of constant width that rises 4.0 m. The pressure at the bottom is 250 kPa. Ignore flow losses. What is the pressure at the top?"
  }));

/* p1-fl-4#5
   critical · q · The reference and roof points are on the same level streamline; Δp = 0.5 × 1.20 × 30² = 540 Pa.
   major · why · 0.5 × 1.20 × 30² = 540 Pa.
*/
qfix("p1-fl-4", 5, /^A simple model: wind blows at 30 m\/s across a flat roof, with still air underneath\. Treat the air as frictionless; it's 1\.20 kg\/m³\. By how much is the pressure above lower than below\?$/, (q) => updateNumericQuestion("p1-fl-4#5", q, {
    q: "In a simple roof model, air at rest far upstream is at the same pressure as the air inside the building. Along a level streamline from upstream to above the roof, the air speeds up to 30 m/s. Treat the air as frictionless with density 1.20 kg/m³. How much lower is the pressure above the roof than inside?",
    why: "The upstream and roof points are on the same level streamline. The upstream pressure equals the indoor pressure, so the indoor-to-roof drop is Δp = ½ρv² = ½ × 1.20 × 30² = 540 Pa."
  }));

/* p1-fl-4#7
   major · why · The feedback addresses turbulent flow but not the gases-only and at-rest-only options.
*/
qfix("p1-fl-4", 7, /^When does Bernoulli's equation work well\?$/, (q) => Object.assign(q, {
    why: "Bernoulli's equation applies to liquids as well as gases when their density stays nearly constant. It describes steady moving fluid and reduces to hydrostatics at rest. Turbulence and friction can dissipate energy, so they can invalidate the lossless equation."
  }));

/* p1-fl-4#9
   major · pairs · The sum is constant along a streamline under the model assumptions.
*/
qfix("p1-fl-4", 9, /^Match each term in Bernoulli's equation to what it is, per cubic metre of fluid\.$/, (q) => Object.assign(q, {
    pairs: [["p", "pressure energy"], ["½ρv²", "kinetic energy"], ["ρgh", "energy from height"], ["their sum", "constant along a streamline in steady, lossless flow of constant density"]]
  }));

/* p1-fl-4/card0
   major · rc[0] · The paper example compares a jet and still surroundings as if Bernoulli directly connected them.
*/
rc98("p1-fl-4", 0, {
  p: [
    {"t": "p", "x": "Water runs through a level pipe that gets narrower. It moves faster in the narrow part."},
    {"t": "p", "x": "In steady flow with little friction, the faster section has [[lower]] pressure."}
  ]
});

/* p1-fl-4/card1
   major · rc[1] · The Bernoulli constant is presented as common to all of the flow.
*/
rc98("p1-fl-4", 1, {
  p: [
    {"t": "eq", "eq": "p + ½ρv^2 + ρgh = const", "cap": "Constant along a streamline"},
    {"t": "p", "x": "Steady flow, negligible friction and constant density, with no pump or turbine between the two points."},
    {"t": "p", "x": "It's energy conservation per cubic metre: pressure, kinetic and height energy share a fixed total."}
  ]
});

/* p1-fl-4/card4
   major · rc[4] · √(2 × 9.8 × 1.8) = 5.940 m/s.
*/
rc98("p1-fl-4", 4, {
  p: [
    {"t": "eq", "eq": "v = √{2 g h}", "cap": "Large open tank · small hole h below surface · ignore losses"},
    {"t": "p", "x": "It leaves at the same speed as something [[dropped]] from the surface down to the hole."},
    {"t": "vt", "l": "hole 1.8 m down", "v": "v = 5.94", "u": "m/s"}
  ]
});

/* p1-fl-4/card5
   major · rc[5] · The takeaway omits the same-height and same-streamline conditions while conflating multiple mechanisms.
*/
rc98("p1-fl-4", 5, {
  p: [
    {"t": "p", "x": "A Venturi flow meter uses the pressure difference between wider and narrower sections of a level pipe to measure flow."},
    {"t": "take", "x": "Along the same streamline at the same height, faster steady flow means [[lower]] pressure when losses are small."}
  ]
});

/* p1-mom-1#1
   major · q · 0.45 × 25 / 0.010 = 1125 N.
*/
qfix("p1-mom-1", 1, /^A 0\.45 kg football is kicked from rest to 25 m\/s\. The boot touches it for 0\.010 s\. What is the average force on the ball\?$/, (q) => updateNumericQuestion("p1-mom-1#1", q, {
    q: "A 0.45 kg football is kicked from rest to 25 m/s. The boot touches it for 0.010 s. What is the magnitude of the average net force on the ball?"
  }));

/* p1-mom-1#2
   major · why · The explanation equates average force with force in general and leaves the momentum-transfer and mass distractors unaddressed.
*/
qfix("p1-mom-1", 2, /^Why does an airbag reduce injuries in a crash\?$/, (q) => Object.assign(q, {
    why: "The passenger comes to rest from the same speed, so the change in momentum is the same. The airbag lengthens the stop and reduces the average force. It changes neither the passenger's mass nor the required change in momentum. Momentum is transferred to the rest of the system."
  }));

/* p1-mom-1#4
   critical · q · For p ≠ 0, KE = p²/(2m), so KE₁/KE₄ = 4. At p = 0, both have KE = 0.
   major · why · 4/1 = 4.
*/
qfix("p1-mom-1", 4, /^A 1 kg cart and a 4 kg cart have the same momentum\. How do their kinetic energies compare\?$/, (q) => Object.assign(q, {
    q: "A 1 kg cart and a 4 kg cart have the same nonzero momentum. How do their kinetic energies compare?",
    why: "At fixed nonzero momentum, KE = p²/(2m). The 1 kg cart has four times the kinetic energy because the mass ratio is four. Equal momentum can go with different kinetic energies, and the heavier cart has less."
  }));

/* p1-mom-1#6
   critical · ans · The stated equality applies to net impulse and the force comparison is for average net force.
   critical · q · The same-momentum-change result needs non-rebound in both trials and applies to the net impulse including gravity.
   major · why · The explanation conflates contact and net forces and omits the same-force distractor.
*/
qfix("p1-mom-1", 6, /^The same egg is dropped from the same height onto a pillow and onto a hard floor\. Compared with the floor, the pillow gives…$/, (q) => Object.assign(q, {
    ans: "the same net impulse over a longer time, so a smaller average net force",
    q: "The same egg is dropped from the same height onto a pillow and onto a hard floor. It comes to rest without rebounding in both cases. Compared with the floor, landing on the pillow gives the egg…",
    why: "Both trials have the same initial momentum and zero final momentum, so neither gives a larger net impulse. The pillow increases stopping time, which makes the average net force smaller. Keeping the same average net force for longer would give a larger net impulse."
  }));

/* p1-mom-1#8
   critical · pairs · 1 N = 1 kg·m/s², so 1 N·s = 1 kg·m/s.
   critical · q · The stem asks for a unique match between quantities with identical units.
   major · why · The feedback must explain the distinct definitions used in the repaired match.
*/
qfix("p1-mom-1", 8, /^Match each quantity to its unit\.$/, (q) => Object.assign(q, {
    pairs: [["momentum", "mass × velocity"], ["net impulse", "change in momentum"], ["net force", "rate of change of momentum"], ["kinetic energy", "½ × mass × speed squared"]],
    q: "Match each quantity to its definition.",
    why: "Momentum is mass times velocity. Net impulse is a change in momentum, and net force is how quickly that change happens. Kinetic energy depends on speed squared."
  }));

/* p1-mom-1/card0
   major · rc[0] · The opening guarantees a pain-free landing on a mat, independent of height or landing conditions.
*/
rc98("p1-mom-1", 0, {
  p: [
    {"t": "p", "x": "A soft gym mat can make a landing gentler than concrete from the same height."},
    {"t": "p", "x": "If you land at the same speed and come to rest, the mat increases [[how long]] the stop takes."}
  ]
});

/* p1-mom-1/card3
   major · rc[3] · The change in momentum is given by impulse of the net force, and the comparison refers to the average net force.
*/
rc98("p1-mom-1", 3, {
  p: [
    {"t": "eq", "eq": "F Δt = Δp", "cap": "average net force × time = change in momentum"},
    {"t": "p", "x": "For the same change in momentum, make the stop take [[longer]] and the average net force gets smaller."}
  ]
});

/* p1-mom-1/card4
   major · rc[4] · 70 × 15 = 1050 kg·m/s, and dividing by 0.10 and 0.010 s gives 10.5 and 105 kN.
*/
rc98("p1-mom-1", 4, {
  p: [
    {"t": "p", "x": "A 70 kg passenger at 15 m/s must lose 1050 kg·m/s in a crash."},
    [{"t": "pc", "l": "Airbag", "c": "Δt = 0.10 s", "v": "10.5 kN"}, {"t": "pc", "l": "Dashboard", "c": "Δt = 0.010 s", "v": "105 kN", "warn": 1}],
    {"t": "take", "x": "Same impulse, ten times the time, a tenth of the average force. Crumple zones and bent knees work the same way."}
  ]
});

/* p1-mom-2#2
   major · why · The explanation leaves the moving-system and kinetic-energy distractors unaddressed.
*/
qfix("p1-mom-2", 2, /^When is the total momentum of a system conserved\?$/, (q) => Object.assign(q, {
    why: "Internal forces cancel in pairs. A zero net outside force keeps total momentum constant, in elastic and inelastic collisions and even when the objects are moving. Conserving kinetic energy alone does not guarantee conserved momentum. A fixed wall can reverse a ball's momentum without changing its speed."
  }));

/* p1-mom-2#3
   major · why · The explanation omits how push strength affects individual momentum while leaving the total fixed.
*/
qfix("p1-mom-2", 3, /^Two skaters at rest push apart\. What is their total momentum afterward\?$/, (q) => Object.assign(q, {
    why: "The total was zero before, and with negligible outside force it stays zero. Each skater gains momentum, but their equal and opposite momenta cancel. Pushing harder can change each skater's momentum, while the total stays zero."
  }));

/* p1-mom-2#4
   major · q · Relative to the original frame, 2.0 × 9.0 / 90 = 0.200 m/s. Relative to the astronaut after release, the result is 18/92 = 0.196 m/s.
   major · why · 18/90 = 0.200 m/s.
*/
qfix("p1-mom-2", 4, /^A 90 kg astronaut \(with suit\), at rest in space, throws a 2\.0 kg wrench at 9\.0 m\/s\. How fast does she drift the other way\?$/, (q) => updateNumericQuestion("p1-mom-2#4", q, {
    q: "A 90 kg astronaut, including her suit, starts at rest with a 2.0 kg wrench. She throws it at 9.0 m/s relative to her original position. How fast does she drift in the opposite direction?",
    why: "The astronaut and wrench start with zero total momentum. The wrench gains 2.0 × 9.0 = 18 kg·m/s, so the astronaut gains the same magnitude in the opposite direction and drifts at 18/90 = 0.200 m/s."
  }));

/* p1-mom-2#5
   major · why · The explanation omits why the gravity distractor fails.
*/
qfix("p1-mom-2", 5, /^How does a rocket speed up in empty space, with nothing to push against\?$/, (q) => Object.assign(q, {
    why: "The rocket pushes exhaust backward and the exhaust pushes it forward. They gain equal and opposite amounts of momentum in empty space. The rocket needs neither air to push on nor gravity to pull it along."
  }));

/* p1-mom-2#8
   major · q · Third-law forces imply equal and opposite changes in momentum, while final momenta also depend on the initial values.
   major · why · The explanation says momenta are always equal and opposite, which only follows for a system with zero total momentum.
*/
qfix("p1-mom-2", 8, /^Match each event to the two things that get equal and opposite momentum\.$/, (q) => Object.assign(q, {
    q: "Match each event to the two parts of the system that gain equal and opposite changes in momentum.",
    why: "An internal force gives one part an impulse and gives the other an equal and opposite impulse. In the pool, the wall connects to Earth, which takes the opposite change in momentum."
  }));

/* p1-mom-2/card4
   major · rc[4] · A single object's momentum can be conserved if the net force on that object is zero.
*/
rc98("p1-mom-2", 4, {
  p: [
    [{"t": "pc", "l": "Each object", "c": "pushed by the other", "v": "momentum changes"}, {"t": "pc", "l": "The system", "c": "pushes cancel", "v": "total stays put"}],
    {"t": "p", "x": "Internal pushes can change each object's momentum while the total stays fixed if the net outside force is zero."}
  ]
});

/* p1-mom-2/card5
   major · rc[5] · The card says the rocket has nothing to push against, then describes its push against the gas.
*/
rc98("p1-mom-2", 5, {
  p: [
    {"t": "p", "x": "A rocket in empty space expels hot gas backward. With negligible outside forces, the gas gains backward momentum and the rocket gains [[the same]] amount forward."},
    {"t": "take", "x": "Same physics as the rifle, done continuously."}
  ]
});

/* p1-mom-3#2
   major · q · The answer assumes negligible external impulse during the collision.
   major · why · The explanation omits why lost kinetic energy does not imply lost total momentum.
*/
qfix("p1-mom-3", 2, /^Two objects collide and stick together\. What is conserved\?$/, (q) => Object.assign(q, {
    q: "Two objects collide and stick together. External forces give the pair negligible impulse during the collision. What is conserved?",
    why: "With negligible outside impulse, the two objects keep their total momentum. Since they were moving relative to one another and then stick, they lose kinetic energy. The energy goes into effects such as deformation and heat while the pair retains its total momentum."
  }));

/* p1-mom-3#5
   major · why · The explanation omits why the bounce and faster-car possibilities are incompatible with the givens.
*/
qfix("p1-mom-3", 5, /^Two identical cars at the same speed collide head-on and lock together\. What happens just after\?$/, (q) => Object.assign(q, {
    why: "Equal and opposite momenta add to zero, so the joined wreck stops. Going at half speed would leave nonzero total momentum. They cannot bounce apart because they lock together, and neither car started faster."
  }));

/* p1-mom-3#8
   critical · pairs · A ball hitting soft clay can be perfectly inelastic, so two match labels fit the same outcome.
   major · q · The prompt asks what is conserved while the choices include other defining outcomes.
   major · why · The feedback must distinguish perfectly and partially inelastic outcomes and state the conditions.
*/
qfix("p1-mom-3", 8, /^Match each kind of collision to what is conserved\.$/, (q) => Object.assign(q, {
    pairs: [["elastic", "momentum and kinetic energy conserved"], ["perfectly inelastic", "momentum conserved; the objects stick together"], ["explosion", "momentum conserved; stored energy increases kinetic energy"], ["partially inelastic", "momentum conserved; objects separate with less kinetic energy"]],
    q: "Match each event in an isolated system to its defining outcome.",
    why: "With negligible external impulse, total momentum is conserved in all four cases. Elastic collisions also conserve kinetic energy. Inelastic collisions transfer kinetic energy to other forms. The objects stick in a perfectly inelastic collision and separate in a partially inelastic one. An explosion transfers stored energy into kinetic energy."
  }));

/* p1-mom-3/card0
   major · rc[0] · A joined wreck's speed does not establish collision severity, and collision momentum conservation needs negligible outside impulse.
*/
rc98("p1-mom-3", 0, {
  p: [
    {"t": "p", "x": "In a crash test, two cars crumple and lock together. Their combined motion depends on both cars' initial momentum."},
    {"t": "p", "x": "If outside forces give negligible impulse during the crash, the total momentum [[survives]]."}
  ]
});

/* p1-mom-3/card1
   major · rc[1] · The common-speed formula requires negligible external impulse and uses the initial momentum.
*/
rc98("p1-mom-3", 1, {
  p: [
    {"t": "eq", "eq": "v = Σp_{initial} / (m_1+m_2)", "cap": "objects stick · negligible outside impulse"},
    {"t": "step", "f": "1.0 kg at 2.0 m/s hits 1.0 kg at rest: v = 2.0 / 2.0", "v": "1.0", "u": "m/s", "fin": 1}
  ]
});

/* p1-mom-3/card2
   major · rc[2] · The Guess feedback says momentum is conserved in every collision without the system condition.
*/
rc98("p1-mom-3", 2, {
  p: [
    {"t": "p", "x": "Back to the 1.0 kg cart at 2.0 m/s sticking to the 1.0 kg cart at rest."},
    {"t": "tbl", "head": ["", "Before", "After"], "rows": [["momentum", "2.0 kg·m/s", "2.0 kg·m/s"], ["KE", "2.0 J", "1.0 J"]], "hi": [1, 2]},
    {"t": "take", "x": "Half the kinetic energy went into bending, heat and sound."}
  ],
  "g": {"at": 1, "q": "Is kinetic energy conserved when the carts stick together?", "o": [["No: some of it is lost", 1, "With negligible outside impulse, the pair's momentum stays constant. The carts stick, and some kinetic energy becomes heat and deformation."], ["Yes: energy is always conserved", 0, "Total energy is, but kinetic energy isn't: some becomes thermal energy and deformation."]]}
});

/* p1-mom-3/card4
   major · rc[4] · The comparison of internal and external forces does not establish exact conservation, and real collisions can conserve momentum approximately.
*/
rc98("p1-mom-3", 4, {
  p: [
    {"t": "p", "x": "A collision is brief. If outside forces give the objects little impulse during that time, they [[barely change]] the total momentum."},
    {"t": "take", "x": "The pair keeps nearly the same momentum through the crash. An elastic collision also keeps the same total kinetic energy."}
  ]
});

/* p1-mom-3/card5
   major · rc[5] · 1 − 96.0/240 = 60.0%.
*/
rc98("p1-mom-3", 5, {
  p: [
    {"t": "p", "x": "A 1200 kg car at 20 m/s hits a stationary 1800 kg car, and they lock together."},
    {"t": "step", "f": "v = 1200 × 20 / 3000", "v": "8.0", "u": "m/s"},
    {"t": "step", "f": "KE: 240 kJ before, ½ × 3000 × 8.0² after", "v": "96", "u": "kJ", "fin": 1},
    {"t": "take", "x": "60% of the initial kinetic energy changed into other forms such as deformation, heating and sound."}
  ]
});

/* p1-mom-4#0
   major · why · The explanation does not connect the individual wrong outcomes to conservation laws.
*/
qfix("p1-mom-4", 0, /^A moving billiard ball hits an identical ball at rest, head-on and elastically\. What happens\?$/, (q) => Object.assign(q, {
    why: "Equal masses swap velocities in an elastic head-on collision. Both moving at half speed would conserve momentum but halve kinetic energy. For the first ball to bounce back while momentum stays fixed, the second would need to move faster than the initial ball, exceeding the energy budget. If both stop, both momentum and kinetic energy would be lost."
  }));

/* p1-mom-4#4
   major · q · The system condition is missing from the elastic-collision conservation question.
   major · why · The explanation claims momentum is conserved in every collision and omits the individual-speed distractor.
*/
qfix("p1-mom-4", 4, /^What is conserved in an elastic collision\?$/, (q) => Object.assign(q, {
    q: "What is conserved when two objects collide elastically with negligible external impulse?",
    why: "Elastic means the total kinetic energy is conserved. Negligible outside impulse also preserves total momentum, so each 'only' choice leaves out a conserved quantity. Individual speeds can change even though the totals are conserved."
  }));

/* p1-mom-4#5
   major · why · The explanation does not describe what assumption would produce each wrong outcome.
*/
qfix("p1-mom-4", 5, /^A ping-pong ball hits a bowling ball at rest, head-on and elastically\. What happens to the ping-pong ball\?$/, (q) => Object.assign(q, {
    why: "The bowling ball is much more massive, so the ping-pong ball's final velocity is close to the negative of its initial velocity. A complete stop is the equal-mass result. Continuing forward misses the sign reversal, and sticking would be inelastic."
  }));

/* p1-mom-4#8
   major · pairs · The heavier-object outcomes overlap as written because both heavier projectiles keep going more slowly.
*/
qfix("p1-mom-4", 8, /^In an elastic collision with a target at rest, match the masses to what the moving object does\.$/, (q) => Object.assign(q, {
    pairs: [["much lighter than the target", "bounces back"], ["equal to the target", "stops"], ["a bit heavier than the target", "keeps going but slows substantially"], ["much heavier than the target", "keeps nearly its initial speed"]]
  }));

/* p1-mom-4/card1
   major · rc[1] · The displayed formulas need a head-on collision with negligible external impulse and a target at rest.
*/
rc98("p1-mom-4", 1, {
  p: [
    {"t": "p", "x": "In an **elastic** collision, total kinetic energy is conserved. For a head-on collision with negligible outside impulse and a target at rest:"},
    {"t": "eq", "eq": "u_1 = Δm v_1 / M", "cap": "Δm = m₁ − m₂, M = m₁ + m₂ · the moving object after"},
    {"t": "eq", "eq": "u_2 = 2 m_1 v_1 / M", "cap": "the target after"}
  ]
});

/* p1-mom-4/card5
   major · rc[5] · The equality of approach and separation speeds needs the one-dimensional model or the component along the line of impact.
*/
rc98("p1-mom-4", 5, {
  p: [
    {"t": "p", "x": "In a head-on elastic collision, the objects separate [[as fast as]] they approached. Real collisions fall in between:"},
    [{"t": "pc", "l": "Nearly elastic", "c": "billiard balls, steel spheres", "v": "KE ≈ kept"}, {"t": "pc", "l": "Very inelastic", "c": "clay, car crashes", "v": "KE lost"}]
  ]
});

/* p1-mom-5#2
   critical · q · The parabolic centre-of-mass path requires uniform gravity, a sideways velocity and negligible air resistance.
   major · why · The explanation omits why gravity prevents the constant-speed choice and why the explosion cannot remove sideways speed.
*/
qfix("p1-mom-5", 2, /^A firework shell explodes into pieces at the top of its flight\. Until the first piece lands, the centre of mass of the pieces…$/, (q) => Object.assign(q, {
    q: "A firework shell moving along a projectile arc explodes at the top of its flight. Ignore air resistance and take gravity as uniform. Until the first piece lands, the centre of mass of the pieces…",
    why: "The explosion is internal and leaves the centre of mass with the shell's original horizontal motion. Gravity keeps accelerating it downward, so it neither stops and falls straight down nor moves straight up. Gravity also prevents constant-speed straight-line motion."
  }));

/* p1-mom-5#5
   major · why · The explanation states the right angle but does not show how momentum and energy exclude other directions.
*/
qfix("p1-mom-5", 5, /^A pool ball hits an identical ball at rest, off-centre\. Assuming an elastic collision, how do their paths compare afterward\?$/, (q) => Object.assign(q, {
    why: "For equal masses, momentum gives v₀ = v₁ + v₂ as vectors, and kinetic energy gives v₀² = v₁² + v₂² for their speeds. Squaring the vector sum leaves a zero dot product, so two nonzero outgoing velocities are perpendicular. Moving together or at 45° would give a nonzero dot product. The first ball stops in the head-on case."
  }));

/* p1-mom-5#6
   major · why · 2.0 × 3.0/(2.0 + 1.0) = 2.00 m/s.
*/
qfix("p1-mom-5", 6, /^A 2\.0 kg cart moves at 3\.0 m\/s toward a 1\.0 kg cart at rest\. What is the velocity of their centre of mass\?$/, (q) => Object.assign(q, {
    why: "The centre-of-mass velocity is total momentum divided by total mass, so it is 6.0/3.0 = 2.0 m/s in the moving cart's original direction. It stays at that velocity through a collision if the outside impulse is negligible."
  }));

/* p1-mom-5#8
   major · pairs · The thrown hammer follows a parabola only under uniform gravity and with drag neglected.
   major · why · The explanation says external forces move the centre of mass, although an isolated moving system keeps moving.
*/
qfix("p1-mom-5", 8, /^Match each system to how its centre of mass moves\.$/, (q) => Object.assign(q, {
    pairs: [["a system at rest with no outside force", "stays where it is"], ["a puck sliding on level frictionless ice", "a straight line at constant speed"], ["a hammer thrown at an angle, ignoring drag", "a parabola"], ["a car braking on a level road", "slows down"]],
    why: "Net outside forces change the centre-of-mass velocity. With none, a system at rest stays put and a moving system keeps a constant velocity. Uniform gravity alone gives a projectile arc, and road friction slows the braking car."
  }));

/* p1-mom-5#9
   major · lines · Tiny drag and zero drag are different, so the second line is also a candidate for first error in the original spot question.
   major · q · The intended first wrong line treats tiny water drag as an exactly zero outside force.
*/
qfix("p1-mom-5", 9, /^A 60 kg person walks from one end of a 40 kg canoe to the other\. The canoe floats on still water and starts at rest\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    lines: ["The person and the canoe start at rest.", "With drag neglected, there is no external horizontal force.", "So the canoe stays still as the person walks."],
    q: "A 60 kg person walks from one end of a 40 kg canoe to the other. The canoe starts at rest on still water. Ignore water drag. Which line first goes wrong?"
  }));

/* p1-mom-5/card0
   major · rc[0] · The parabolic centre-of-mass path assumes uniform gravity and negligible drag.
*/
rc98("p1-mom-5", 0, {
  p: [
    {"t": "p", "x": "Throw a hammer spinning through the air at an angle. Ignoring drag, its head and handle trace loops around a point that follows a [[smooth]] parabola."},
    {"t": "p", "x": "That point is the centre of mass."}
  ]
});

/* p1-mom-5/card2
   major · rc[2] · The Guess relies on negligible air resistance and includes only the time before pieces land.
*/
rc98("p1-mom-5", 2, {
  p: [
    {"t": "p", "x": "The centre of mass moves as if all the mass were there and all the outside forces acted on it. With no outside force, it moves at a constant velocity:"},
    {"t": "eq", "eq": "v_{cm} = p_{total} / M", "cap": "M the total mass"}
  ],
  "g": {"at": 1, "q": "A firework shell explodes at the top of its arc. Ignoring drag, what path does the centre of mass of all the pieces follow until the first piece lands?", "o": [["The same parabola the shell was on", 1, "The explosion's forces are internal. Only gravity acts from outside, so the centre of mass carries on as before (until pieces land)."], ["It stops and falls straight down", 0, "The explosion cannot change the total momentum. Gravity acts downward, and the centre of mass keeps its sideways velocity."]]}
});

/* p1-mom-5/card3
   major · rc[3] · Component momentum conservation requires negligible outside impulse in that component.
*/
rc98("p1-mom-5", 3, {
  p: [
    {"t": "p", "x": "Momentum is a vector. If outside impulse is negligible, each component is conserved [[separately]]:"},
    {"t": "eq", "eq": "Σp_x before = Σp_x after", "cap": "and the same for y"}
  ]
});

/* p1-mom-5/card4
   major · rc[4] · vBx = 4.0 − 2.0 cos 60° = 3.00 m/s, and vBy = −2.0 sin 60° = −1.732 m/s.
*/
rc98("p1-mom-5", 4, {
  p: [
    {"t": "p", "x": "Puck A (0.50 kg, 4.0 m/s east) glances off identical puck B at rest. Outside impulse is negligible. Afterward, puck A moves at 2.0 m/s, 60° north of east. Equal masses let us balance velocities component by component."},
    {"t": "step", "f": "B east: 4.0 − 2.0 cos 60°", "v": "3.0", "u": "m/s"},
    {"t": "step", "f": "B north: 0 − 2.0 sin 60°", "v": "−1.73", "u": "m/s"},
    {"t": "take", "x": "So B moves at 3.46 m/s, 30° south of east."}
  ]
});

/* p1-mom-5/card5
   major · rc[5] · The worked angle is 60° + 30° = 90°. Conservation of vector momentum and kinetic energy forces the outgoing velocity dot product to zero.
*/
rc98("p1-mom-5", 5, {
  p: [
    {"t": "p", "x": "A's path and B's path are 60° + 30° = 90° apart. That's no accident."},
    {"t": "take", "x": "In the ideal elastic model, equal masses leave at right angles if one starts at rest and both move away after impact. A head-on hit can leave the first one stopped."}
  ]
});

/* p1-nl-1#1
   major · why · The feedback covers single-force answers but does not explain why adding both forces cannot point downward.
*/
qfix("p1-nl-1", 1, /^A book rests on a table\. What is the net force on it\?$/, (q) => Object.assign(q, {
    why: "The book is at rest, so its net force is zero. Gravity alone points down and the table's normal force alone points up. Add them as vectors: the forces are equally large and opposite, so their sum points neither way."
  }));

/* p1-nl-1#2
   major · why · The feedback does not explicitly rule out a net force from the backward drag choice.
*/
qfix("p1-nl-1", 2, /^A car drives along a straight road at a steady 90 km\/h\. What is the net force on it\?$/, (q) => Object.assign(q, {
    why: "The car's velocity is constant, so its net force is zero. The road's forward force exactly balances the backward drag. If the forward force exceeded the drag, the car would speed up. If drag exceeded the forward force, it would slow down."
  }));

/* p1-nl-1#3
   critical · q · The reference frame for the wrench's speed is missing, so it could already be stationary relative to a drifting astronaut.
   major · why · The feedback does not distinguish being stationary next to the astronaut from continuing a relative motion.
*/
qfix("p1-nl-1", 3, /^An astronaut in deep space, far from any planet, lets go of a wrench that was moving at 2 m\/s\. What does the wrench do\?$/, (q) => Object.assign(q, {
    q: "Far from planets, an astronaut lets go of a wrench moving at 2 m/s relative to them. Forces on the wrench and astronaut are negligible. What does the wrench do relative to the astronaut?",
    why: "With negligible net force, the wrench keeps moving at 2 m/s relative to the astronaut. Stopping or slowing would require a force against its motion. Staying beside the astronaut would require zero relative velocity."
  }));

/* p1-nl-1#7
   major · q · Two cases have zero net force and can only be distinguished by considering the motion descriptors as well.
*/
qfix("p1-nl-1", 7, /^Match each car to the net force on it\.$/, (q) => Object.assign(q, {
    q: "Match each car to its motion and net force."
  }));

/* p1-nl-1#8
   major · why · The explanation says nothing slows the ball even though the problem lists air drag.
*/
qfix("p1-nl-1", 8, /^A student explains why a thrown ball keeps moving forward\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    why: "The hand's force ends at release. The ball already has forward velocity, so it keeps moving forward initially. Air drag opposes its motion and can slow the forward component. Gravity acts downward."
  }));

/* p1-nl-1/card2
   major · rc[2] · The first law is stated without its inertial-frame assumption.
*/
rc98("p1-nl-1", 2, {
  p: [
    {"t": "p", "x": "**Newton's first law:** from a nonaccelerating frame, an object with no net force keeps [[the same]] velocity."},
    [{"t": "pc", "l": "At rest", "c": "no net force", "v": "stays at rest"}, {"t": "pc", "l": "Moving", "c": "no net force", "v": "same speed, straight line"}],
    {"t": "take", "x": "This is **inertia**: objects resist changes to their motion."}
  ]
});

/* p1-nl-2#3
   major · why · The third distractor calls for a sudden stop, which the explanation does not address explicitly.
*/
qfix("p1-nl-2", 3, /^A cart on a frictionless track is pushed for 3 s and then released\. What happens after it's released\?$/, (q) => Object.assign(q, {
    why: "With zero net force, the cart keeps the velocity it had at release. Slowing or stopping abruptly would require a backward force. The cart would keep speeding up only if a forward force kept acting."
  }));

/* p1-nl-2#9
   major · q · a=24/8=3.000 m/s²; F=1200×3=3.600×10³ N.
*/
qfix("p1-nl-2", 9, /^A 1200 kg car goes from rest to 24 m\/s in 8\.0 s\. A student finds the net force\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A 1200 kg car accelerates steadily from rest to 24 m/s in 8.0 s. A student finds the net force. Which line first goes wrong?"
  }));

/* p1-nl-2/card0
   major · rc[0] · Equal applied pushes need not mean equal net force when resistance differs, and the magnitude claim is unsupported.
*/
rc98("p1-nl-2", 0, {
  p: [
    {"t": "p", "x": "Give an empty shopping cart and a full one the same net push. The empty one speeds up [[faster]]."},
    {"t": "p", "x": "Newton's second law says exactly how much faster."}
  ]
});

/* p1-nl-2/card3
   major · rc[3] · 10/4=2.500 m/s²; 10/8=1.250 m/s².
*/
rc98("p1-nl-2", 3, {
  p: [
    {"t": "p", "x": "A 4 kg cart on a frictionless level track is pushed horizontally with 10 N. It accelerates at 2.5 m/s². What if you change things?"},
    {"t": "tbl", "head": ["Change", "$a$"], "rows": [["force × 2", "× 2"], ["mass × 2", "÷ 2"], ["both × 2", "same"]], "hi": [1, 1]},
    {"t": "rel", "x": "At fixed mass, more net force gives more acceleration. At fixed net force, more mass gives less acceleration."}
  ],
  "g": {"at": 1, "q": "Same 10 N push, but the cart's mass doubles to 8 kg. The acceleration…", "o": [["halves", 1, "a = F/m: twice the mass, half the acceleration, 1.25 m/s²."], ["doubles", 0, "More mass makes it harder to speed up, not easier."], ["stays the same", 0, "That would need the force to double too."]]}
});

/* p1-nl-2/card5
   major · rc[5] · Δv/Δt=27/9=3.000 m/s²; m a_avg=1200×3=3.600×10³ N.
*/
rc98("p1-nl-2", 5, {
  p: [
    {"t": "giv", "rows": [["m", "1200", "kg"], ["v", "0 → 27", "m/s"], ["t", "9.0", "s"]]},
    {"t": "step", "f": "a_{avg} = 27 / 9.0", "v": "3.0", "u": "m/s²"},
    {"t": "step", "f": "F_{net,avg} = 1200 × 3.0", "v": "3600", "u": "N", "fin": 1},
    {"t": "take", "x": "This is the average net force along the road, from the road's push and opposing drag."}
  ]
});

/* p1-nl-3#0
   major · why · The explanation names both correct forces but does not explain why either force alone is incomplete.
*/
qfix("p1-nl-3", 0, /^A book rests on a table\. Which forces belong on the book's free-body diagram\?$/, (q) => Object.assign(q, {
    why: "Earth's gravity pulls the book down, and the table pushes it up. Leaving out either force misses an interaction acting on the book. The book's push on the table belongs on the table's diagram."
  }));

/* p1-nl-3#3
   major · why · 20 cos37°/4=3.99318 m/s²; 16.0/4.0=4.000 m/s².
*/
qfix("p1-nl-3", 3, /^A 4\.0 kg box on a frictionless floor is pulled with 20 N at 37° above the horizontal\. What is its acceleration\?$/, (q) => Object.assign(q, {
    why: "The floor balances the vertical forces, so the acceleration comes from the rope's horizontal component. Use a = (20 cos 37°)/4.0 = 3.99 m/s². 5.0 uses the whole pull. 3.0 uses the vertical component."
  }));

/* p1-nl-3#9
   critical · q · 5.0×9.8−40sin30°=29.00 N.
*/
qfix("p1-nl-3", 9, /^A 5\.0 kg box is pulled with 40 N at 30° above horizontal\. A student finds the normal force\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A 5.0 kg box stays on a level floor while a rope pulls it with 40 N at 30° above horizontal. A student finds the normal force. Which line first goes wrong?"
  }));

/* p1-nl-3/card2
   major · rc[2] · Static friction can oppose impending sliding, and lack of contact alone does not exclude other noncontact forces.
*/
rc98("p1-nl-3", 2, {
  p: [
    {"t": "tbl", "head": ["Force", "Direction"], "rows": [["weight  mg", "straight down"], ["normal  N", "perpendicular to the surface, pushing out"], ["tension  T", "along the rope, pulling"], ["friction  f", "along the surface, against sliding or a tendency to slide"]]},
    {"t": "p", "x": "Each force comes from an interaction with something else. For a thrown ball with air resistance ignored, [[only gravity]] acts."}
  ]
});

/* p1-nl-3/card3
   major · rc[3] · The Guess implies lack of contact alone excludes all noncontact forces.
*/
rc98("p1-nl-3", 3, {
  p: [
    {"t": "p", "x": "A ball flies through the air after a throw. Ignore air resistance."},
    {"t": "take", "x": "Only gravity acts. There's no \"force of motion\": the ball keeps moving forward because nothing stops it."}
  ],
  "g": {"at": 1, "q": "Which forces act on the ball in flight?", "o": [["Only gravity", 1, "In this model the ball has left the hand and air resistance is ignored, so Earth's pull is the only force."], ["Gravity and the force of the throw", 0, "The throw's force ended when the ball left the hand."]]}
});

/* p1-nl-3/card4
   major · rc[4] · N+40 sin30°−5g=0, so N=29.00 N.
*/
rc98("p1-nl-3", 4, {
  p: [
    {"t": "p", "x": "A 5.0 kg box on a level floor is pulled with 40 N at 30° above the horizontal."},
    {"t": "step", "f": "N = 49 − 40 sin 30°", "v": "29", "u": "N", "fin": 1},
    {"t": "take", "x": "The box stays on the floor with zero vertical acceleration. The rope pulls partly up, so the normal force is less than the weight."}
  ],
  "g": {"at": 1, "q": "Is the normal force smaller than the box's weight (49 N), or equal to it?", "o": [["Smaller", 1, "The rope pulls partly upward, so the floor has less to hold up."], ["Equal", 0, "The upward forces must add to the weight. Here the normal force and the rope's upward pull share that total."]]}
});

/* p1-nl-3/card5
   major · rc[5] · 34.6/5=6.920 m/s²; 40 cos30°/5=6.92820 m/s².
*/
rc98("p1-nl-3", 5, {
  p: [
    {"t": "p", "x": "Now the horizontal axis. The floor is frictionless, so only the rope's x-component acts."},
    {"t": "step", "f": "ΣF_x = 40 cos 30°", "v": "34.6", "u": "N"},
    {"t": "step", "f": "a = (40 cos 30°) / 5.0", "v": "6.93", "u": "m/s²", "fin": 1},
    {"t": "take", "x": "One equation per axis: vertical gives N, horizontal gives a."}
  ]
});

/* p1-nl-4#0
   major · why · For the same force magnitude, a_car/a_truck=m_truck/m_car.
*/
qfix("p1-nl-4", 0, /^A truck collides head-on with a small car\. How do the forces they exert on each other compare\?$/, (q) => Object.assign(q, {
    why: "The collision forces are a third-law pair: equal in size and opposite in direction. Neither vehicle pushes harder on the other, regardless of their speeds. The same force gives a larger acceleration to the vehicle with less mass."
  }));

/* p1-nl-4#1
   major · why · The feedback does not separately rule out gravity having no partner.
*/
qfix("p1-nl-4", 1, /^Earth pulls down on you with a force equal to your weight\. What is the third-law partner of that force\?$/, (q) => Object.assign(q, {
    why: "The pair uses the same two objects in reverse: Earth pulls down on you, and you pull up on Earth. Gravity has a partner just like a contact force. The floor's push on you pairs with your push on the floor."
  }));

/* p1-nl-4#4
   major · why · The feedback overstates cancellation as possible only on one object, though a pair cancels as an internal force for a combined system.
*/
qfix("p1-nl-4", 4, /^If third-law forces are always equal and opposite, why don't they cancel\?$/, (q) => Object.assign(q, {
    why: "Each object feels one of the two forces. They are equal, opposite and simultaneous, whether the objects are moving or at rest. They cannot cancel on either object's own diagram. For a system containing both objects, they are internal forces and cancel in the system's total force."
  }));

/* p1-nl-4#5
   major · why · The explanation leaves the internal-engine alternative unaddressed.
*/
qfix("p1-nl-4", 5, /^How does a rocket accelerate in empty space, with nothing to push against\?$/, (q) => Object.assign(q, {
    why: "The rocket pushes exhaust backward, and the exhaust pushes the rocket forward. No air or interaction with the vacuum is needed. The engine makes this possible by expelling mass. Internal forces alone cannot accelerate the whole rocket and its exhaust together."
  }));

/* p1-nl-4#6
   major · why · 120/20=6.000; 120/40=3.000; 120/60=2.000; 120/120=1.000 m/s².
*/
qfix("p1-nl-4", 6, /^A skater pushes off different partners with the same 120 N\. Rank the partners by their acceleration, largest first\.$/, (q) => Object.assign(q, {
    why: "Each partner experiences the full 120 N. Dividing by mass gives 6, 3, 2 and 1 m/s², from the lightest partner to the heaviest."
  }));

/* p1-nl-4#8
   major · why · The cart's net forward force is 500 N minus its total backward force.
*/
qfix("p1-nl-4", 8, /^A student explains how a horse can pull a cart\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    why: "The two 500 N forces act on different objects, so they cannot cancel on the cart's diagram. The cart accelerates forward if the pull exceeds the backward forces on it. The horse gets its forward force from the ground."
  }));

/* p1-nl-4#9
   major · why · The feedback does not explain why momentum is not a force.
*/
qfix("p1-nl-4", 9, /^When you walk forward, what force pushes you forward\?$/, (q) => Object.assign(q, {
    why: "Your foot pushes the ground backward. In response, the ground pushes your foot forward by friction. Your push acts on the ground, and your muscles exert forces inside your body. Momentum describes your motion and cannot supply an external force."
  }));

/* p1-nl-4/card2
   major · rc[2] · Third-law pairs cancel as internal forces if a system includes both interacting objects.
*/
rc98("p1-nl-4", 2, {
  p: [
    {"t": "p", "x": "The two forces of a pair act on [[different]] objects."},
    {"t": "take", "x": "They belong on separate diagrams of the two objects. If you treat both objects as one system, the pair cancels in the total force."},
    {"t": "p", "x": "Walking: your foot pushes the ground back, so the ground pushes you forward. A rocket pushes gas back; the gas pushes the rocket forward."}
  ]
});

/* p1-nl-4/card4
   major · rc[4] · 200/80=2.500 m/s² and 200/40=5.000 m/s²; multiplying by 0.50 s yields 1.250 and 2.500 m/s.
*/
rc98("p1-nl-4", 4, {
  p: [
    {"t": "p", "x": "Two skaters start at rest on frictionless ice. Their masses are 80 kg and 40 kg. They push off with a steady 200 N for 0.50 s."},
    {"t": "step", "f": "a_{80} = 200 / 80", "v": "2.50", "u": "m/s²"},
    {"t": "step", "f": "a_{40} = 200 / 40", "v": "5.00", "u": "m/s²"},
    {"t": "step", "f": "speeds after 0.50 s", "v": "1.25 and 2.50", "u": "m/s", "fin": 1}
  ]
});

/* p1-nl-5#2
   major · why · The explanation singles out moving downward even though scale readings depend on acceleration in either direction.
*/
qfix("p1-nl-5", 2, /^An elevator moves downward at a constant 4 m\/s\. How does a scale reading compare with the person's weight mg\?$/, (q) => Object.assign(q, {
    why: "Constant downward velocity means zero acceleration, so the scale reads mg. Less than mg requires downward acceleration, more than mg requires upward acceleration, and a zero reading can occur in free fall."
  }));

/* p1-nl-5#5
   major · why · The explanation does not address the misconception behind the nonzero readings.
*/
qfix("p1-nl-5", 5, /^An elevator's cable snaps and it falls freely \(ignore air and brakes\)\. What does the scale under a passenger read\?$/, (q) => Object.assign(q, {
    why: "The floor and passenger fall together at a = −g, so N = m(g − g) = 0. A half-weight, normal-weight or double-weight reading would require the scale to exert an upward force."
  }));

/* p1-nl-5#7
   major · pairs · Slowing near the top does not specify whether the elevator is moving up or down, which determines the acceleration direction.
*/
qfix("p1-nl-5", 7, /^Match each elevator ride to the scale reading\.$/, (q) => Object.assign(q, {
    pairs: [["Starting to move upward", "more than mg"], ["Moving down at a constant speed", "exactly mg"], ["Moving upward and slowing near the top floor", "less than mg"], ["Falling freely", "zero"]]
  }));

/* p1-nl-5#9
   major · why · Using Earth radius 6371 km and orbit height about 400 km gives (6371/6771)²=0.8853.
*/
qfix("p1-nl-5", 9, /^Astronauts float inside the International Space Station\. Why\?$/, (q) => Object.assign(q, {
    why: "Gravity at the station is still about 90% as strong as at Earth's surface. Gravity bends the paths of the station and astronauts together, so the people float relative to the cabin. They are in free fall without engines having to cancel gravity."
  }));

/* p1-nl-5/card3
   major · rc[3] · N=m(g+a_rider); 60(9.8+2.0)=708.0 N and 60g=588.0 N.
*/
rc98("p1-nl-5", 3, {
  p: [
    {"t": "p", "x": "Take up as positive. The second law on you: $N − mg = ma$."},
    {"t": "eq", "eq": "N = m (g + a)", "cap": "rider moves with the scale · up positive"},
    {"t": "vt", "l": "60 kg, a = +2.0 m/s²", "v": "N = 708", "u": "N"},
    {"t": "rel", "x": "That's 120 N [[more]] than at rest (588 N)."}
  ]
});

/* p1-nl-5/card5
   major · rc[5] · N=60(9.8−9.8)=0 N.
*/
rc98("p1-nl-5", 5, {
  p: [
    {"t": "p", "x": "If the elevator falls freely, you and the elevator fall [[together]] with $a = −g$."},
    {"t": "step", "f": "N = m (g − g)", "v": "0", "u": "N"},
    {"t": "take", "x": "The scale reads zero: you feel weightless. Astronauts in orbit float for the same reason: they're falling too."}
  ]
});

/* p1-osc-1#2
   major · q · Amplitude independence requires simple harmonic motion.
   major · why · The feedback does not explain why either longer or shorter travel times are wrong.
*/
qfix("p1-osc-1", 2, /^A mass on a spring is pulled out twice as far before it's released\. What happens to its period\?$/, (q) => Object.assign(q, {
    q: "A mass on an ideal spring oscillates without friction. It is pulled twice as far from equilibrium before release. What happens to its period?",
    why: "Doubling the amplitude doubles the distance travelled and the speed at each matching point in the cycle. The two changes cancel in the travel time, so it neither halves nor grows by a factor of two or four."
  }));

/* p1-osc-1#4
   major · why · The explanation only contrasts a constant force and omits the speed-dependent and outward options.
*/
qfix("p1-osc-1", 4, /^Which force gives simple harmonic motion\?$/, (q) => Object.assign(q, {
    why: "A restoring force proportional to displacement gives F = −kx. A constant restoring force has the same size everywhere. A force proportional to velocity depends on motion, and an outward force drives the object away from equilibrium."
  }));

/* p1-osc-1#6
   major · why · x(T/2)/A = cos π = −1; x(T/4)/A = cos(π/2) = 0; x(T)/A = cos(2π) = 1.
*/
qfix("p1-osc-1", 6, /^A mass on a spring is released from x = \+A\. Where is it half a period later\?$/, (q) => Object.assign(q, {
    why: "After half a cycle it reaches the other end, x = −A. It first passes zero at a quarter cycle and returns to +A after a full cycle. +A/2 lies in between those positions at other times."
  }));

/* p1-osc-1/card1
   major · rc[1] · The card gives Hooke's law without delimiting the spring model.
*/
rc98("p1-osc-1", 1, {
  p: [
    {"t": "eq", "eq": "F = −k x", "cap": "ideal spring · x measured from equilibrium"},
    {"t": "p", "x": "Pull a mass on a spring to one side and the spring pulls it back, harder the [[farther]] you pull. It overshoots, gets pulled back again, and so on."},
    {"t": "take", "x": "A restoring force proportional to displacement gives **simple harmonic motion** (SHM)."}
  ]
});

/* p1-osc-1/card3
   major · rc[3] · The displacement formula needs both simple harmonic motion and release from rest.
*/
rc98("p1-osc-1", 3, {
  p: [
    {"t": "eq", "eq": "x = A cos(2π t / T)", "cap": "SHM · released from rest at x = A and t = 0"},
    {"t": "tbl", "head": ["Time", "Position"], "rows": [["0", "A"], ["T/4", "0 (the middle)"], ["T/2", "−A"], ["T", "A again"]]}
  ]
});

/* p1-osc-1/card5
   major · rc[5] · The period claim applies to weakly damped linear motion, while the general statement includes large-angle pendulums.
*/
rc98("p1-osc-1", 5, {
  p: [
    {"t": "p", "x": "For light damping and simple harmonic motion, the period [[changes very little]] as the oscillations fade."},
    {"t": "take", "x": "That makes springs, small-angle pendulums and quartz crystals useful for keeping time."}
  ]
});

/* p1-osc-2#2
   major · why · √4 = 2.
*/
qfix("p1-osc-2", 2, /^The mass on a spring is made 4 times bigger\. What happens to the period\?$/, (q) => Object.assign(q, {
    why: "With spring stiffness fixed, T ∝ √m, so four times the mass doubles the period. Four times the period would follow a linear rule, half would use an inverse square root, and no change would ignore mass."
  }));

/* p1-osc-2#5
   critical · ans · On a vertical spring, the mass is fastest at equilibrium, where the spring is still stretched and supports its weight.
   major · why · The feedback calls all potential energy spring energy without limiting the model to a horizontal spring.
*/
qfix("p1-osc-2", 5, /^Where is a mass on a spring moving fastest\?$/, (q) => Object.assign(q, {
    ans: "At the middle of the motion, its equilibrium position",
    why: "The mass is fastest at equilibrium, where its net force is zero and its oscillation energy is all kinetic. At either end it stops, and partway from an end it still has some oscillation energy stored as potential energy."
  }));

/* p1-osc-2#8
   major · q · For a vertical spring the potential energy term must combine spring and gravitational potential energy.
*/
qfix("p1-osc-2", 8, /^For a mass on a spring with no friction, match each place to its energy\.$/, (q) => Object.assign(q, {
    q: "A mass oscillates on an ideal frictionless horizontal spring. Match each position to its energy."
  }));

/* p1-osc-2/card3
   major · rc[3] · ½ × 40 × 0.20² = 0.800 J; v = √(2 × 0.800/1.0) = 1.265 m/s.
*/
rc98("p1-osc-2", 3, {
  p: [
    {"t": "eq", "eq": "E = ½ k A^2", "cap": "ideal horizontal spring · no friction · constant total energy"},
    {"t": "p", "x": "At the ends it's all spring PE. In the middle it's all KE, so the mass moves [[fastest]] there. With A = 0.20 m:"},
    {"t": "step", "f": "½ × 40 × 0.20² = ½ × 1.0 × v²", "v": "1.26", "u": "m/s", "fin": 1}
  ]
});

/* p1-osc-2/card5
   major · rc[5] · a = 40 × 0.20/1.0 = 8.00 m/s².
*/
rc98("p1-osc-2", 5, {
  p: [
    {"t": "p", "x": "On this horizontal spring, the restoring force is largest at the ends. Its magnitude is $kA$."},
    {"t": "step", "f": "a = 40 × 0.20 / 1.0", "v": "8.0", "u": "m/s²", "fin": 1},
    {"t": "take", "x": "Almost free-fall acceleration, at the very moment the block is at rest."}
  ]
});

/* p1-osc-3#1
   major · why · The explanation gives mass cancellation without addressing the three mass-scaling options.
*/
qfix("p1-osc-3", 1, /^A pendulum's bob is replaced with one twice as heavy, on the same string\. What happens to the period\?$/, (q) => Object.assign(q, {
    why: "With the same length and gravity, the period is unchanged. A factor of two, one half, or √2 would require a direct, inverse, or square-root dependence on mass. The pendulum equation has none of those."
  }));

/* p1-osc-3#2
   critical · q · L = 9.8(1.0/2π)² = 0.2482 m. At fixed length a 60° release takes about 1.073 times the small-angle period.
*/
qfix("p1-osc-3", 2, /^How long should a pendulum be for a period of exactly 1\.0 s\?$/, (q) => updateNumericQuestion("p1-osc-3#2", q, {
    q: "Using the small-swing approximation and g = 9.8 m/s², how long should a pendulum be for a 1.0 s period?"
  }));

/* p1-osc-3#3
   major · q · The period ratio needs the same swing amplitude and gravitational field.
   major · why · √4 = 2.
*/
qfix("p1-osc-3", 3, /^A pendulum is made 4 times longer\. What happens to its period\?$/, (q) => Object.assign(q, {
    q: "Two pendulums swing through the same small angle in the same gravity. One is four times as long as the other. How does its period compare?",
    why: "With the same g and small angles, T ∝ √L. Four times the length gives twice the period. Four times the period would use a linear rule, half would use an inverse square root, and no change would ignore length."
  }));

/* p1-osc-3#4
   critical · q · T = 2π√(1.0/3.71) = 3.262 s.
*/
qfix("p1-osc-3", 4, /^On Mars, g = 3\.71 m\/s²\. What is the period of a 1\.0 m pendulum there\?$/, (q) => updateNumericQuestion("p1-osc-3#4", q, {
    q: "On Mars, g = 3.71 m/s². What is the period of a 1.0 m pendulum for small swings?"
  }));

/* p1-osc-3#6
   critical · q · f = √(9.8/0.25)/(2π) = 0.9965 Hz.
*/
qfix("p1-osc-3", 6, /^What is the frequency of a pendulum 0\.25 m long\?$/, (q) => updateNumericQuestion("p1-osc-3#6", q, {
    q: "A 0.25 m pendulum makes small swings where g = 9.8 m/s². What is its frequency?"
  }));

/* p1-osc-3#7
   critical · q · T = 2π√(L/g) gives 1.004, 1.419, 2.007 and 2.838 s.
*/
qfix("p1-osc-3", 7, /^Rank these pendulums by period, shortest first\.$/, (q) => Object.assign(q, {
    q: "The pendulums swing through equal small angles where g = 9.8 m/s². Rank them by period, shortest first."
  }));

/* p1-osc-3#8
   major · pairs · A 1.0 m pendulum gives 2.008 s at 5° and 2.154 s at 60° by the finite-angle period integral.
   major · why · The feedback needs to explain what happens when the swing is too wide for the small-angle approximation.
*/
qfix("p1-osc-3", 8, /^Match each change to its effect on a pendulum's period\.$/, (q) => Object.assign(q, {
    pairs: [["double the bob's mass", "no change"], ["make the string 4 times longer", "period doubles"], ["take it to a planet with 4 times Earth's g", "period halves"], ["swing from 60° instead of 5°", "period increases slightly"]],
    why: "For small swings, T = 2π√(L/g): mass cancels, four times L doubles T, and four times g halves T. A wide swing takes slightly longer than the small-angle model predicts."
  }));

/* p1-osc-3/card0
   major · rc[0] · For L = 1.0 m, exact periods at 10° and 60° are 2.011 and 2.154 s.
*/
rc98("p1-osc-3", 0, {
  p: [
    {"t": "p", "x": "The story goes that Galileo timed a swinging cathedral lamp against his pulse. Small swings take nearly [[the same]] time even as they shrink."},
    {"t": "p", "x": "That observation led to the pendulum clock."}
  ]
});

/* p1-osc-4#1
   major · ans · The displacement resonance can shift below the undamped natural frequency.
   major · q · The amplitude peak is near, rather than necessarily exactly at, the undamped natural frequency.
   major · why · The feedback omits the spurious requirements of zero damping, large force and large mass.
*/
qfix("p1-osc-4", 1, /^When does resonance happen\?$/, (q) => Object.assign(q, {
    ans: "When the driving frequency is close to the natural frequency",
    q: "A lightly damped oscillator is driven by a repeating force. When is its displacement response usually largest?",
    why: "A light, repeating push can build a large swing if it arrives in step with the motion. Resonance can occur with some damping. A larger push alone is insufficient, and mass changes the frequency to aim for."
  }));

/* p1-osc-4#3
   major · why · The explanation omits why the peak does not move higher or disappear at the first increase in damping.
*/
qfix("p1-osc-4", 3, /^An oscillator is given more damping\. How does its resonance peak change\?$/, (q) => Object.assign(q, {
    why: "More damping removes energy and makes the response lower and broader. In a driven linear oscillator, the displacement peak shifts a little lower. It can disappear with enough damping, but a little damping still leaves a peak."
  }));

/* p1-osc-4#5
   major · why · The explanation omits why engine power, looseness and air resistance are not sufficient.
*/
qfix("p1-osc-4", 5, /^A car's mirror rattles badly at one particular engine speed but not at others\. Why\?$/, (q) => Object.assign(q, {
    why: "An engine vibration near a natural frequency of the mirror builds a large response. Peak engine power and air resistance alone cannot explain a sharp frequency peak. A loose mount can affect the mirror's motion, but it need not loosen only at one engine speed."
  }));

/* p1-osc-4#8
   major · pairs · The exact-match definition omits lightly damped resonance close to the natural frequency.
   major · why · The explanation states an exact frequency match for all damped oscillators.
*/
qfix("p1-osc-4", 8, /^Match each word to what it means\.$/, (q) => Object.assign(q, {
    pairs: [["damping", "energy removed from the oscillation"], ["natural frequency", "the rate of free oscillation without damping"], ["driving frequency", "how often it's pushed"], ["resonance", "a large response to driving near the natural frequency"]],
    why: "A repeating force near the natural frequency can build up a large response. Damping limits the response and can shift the frequency of its peak."
  }));

/* p1-osc-4#9
   major · why · The feedback claims non-resonant pushes never add energy.
*/
qfix("p1-osc-4", 9, /^A student plans how to push a swing with a natural period of 3\.0 s\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    why: "A push can add energy when the swing moves in the direction you push. Pushing every 3.0 s lets you repeat that timing at the same point of each cycle. Pushing every 1.0 s does not keep that timing."
  }));

/* p1-osc-4/card1
   major · rc[1] · The opening confuses decaying amplitude with a change in frequency.
*/
rc98("p1-osc-4", 1, {
  p: [
    {"t": "p", "x": "Real oscillations die down. Air resistance and friction remove energy, so the amplitude shrinks. That's **damping**."},
    {"t": "take", "x": "With light damping, the period hardly changes as the swings [[shrink]]."}
  ]
});

/* p1-osc-4/card2
   major · rc[2] · The card generalizes steady sinusoidal response to all oscillators and omits phase and light damping.
*/
rc98("p1-osc-4", 2, {
  p: [
    {"t": "p", "x": "The **natural frequency** is how often a free oscillator swings in the absence of damping."},
    {"t": "take", "x": "With light damping, repeated pushes near that frequency can build a large response."}
  ],
  "g": {"at": 1, "q": "At what rate should you push a swing to get it going highest?", "o": [["Once per swing, at its natural frequency", 1, "Time each push as the swing starts moving away. Repeating it once per swing keeps that timing."], ["As fast as you can", 0, "Pushing faster can put the pushes out of step with the motion."]]}
});

/* p1-osc-4/card3
   major · rc[3] · For equal force amplitudes, X(ω_n)/X(0) = 1/(2ζ). Python gives 10.0, 3.333 and 1.190.
*/
rc98("p1-osc-4", 3, {
  p: [
    {"t": "p", "x": "For a driven linear spring, compare the response at its undamped natural frequency with the response to a very slow push."},
    {"t": "tbl", "head": ["Damping ratio", "Response at the natural frequency"], "rows": [["0.050", "10 ×"], ["0.150", "3.33 ×"], ["0.420", "1.19 ×"]]}
  ]
});

/* p1-osc-4/card5
   major · rc[5] · See https://doi.org/10.1038/s41467-021-27568-y.
*/
rc98("p1-osc-4", 5, {
  p: [
    {"t": "p", "x": "London's Millennium Bridge swayed sideways when crowds crossed on opening day in 2000. Pedestrians' sideways forces fed the motion."},
    {"t": "take", "x": "Engineers fitted dampers to [[soak up]] the energy. Buildings in earthquake zones use the same idea."}
  ]
});

/* p1-rot-1#2
   major · why · The explanation omits why the two riders' ordinary speeds cannot be equal.
*/
qfix("p1-rot-1", 2, /^On a spinning merry-go-round, a child near the edge and a child near the centre compare\. The child near the edge has…$/, (q) => Object.assign(q, {
    why: "The whole rigid platform turns through the same angle per second, so both riders have the same angular speed. With v = rω, the rider farther from the axis covers more distance in the same time and has a greater linear speed."
  }));

/* p1-rot-2#2
   major · q · 300/2.0 = 150 rad/s².
*/
qfix("p1-rot-2", 2, /^A drill goes from rest to 300 rad\/s in 2\.0 s\. What is its angular acceleration\?$/, (q) => updateNumericQuestion("p1-rot-2#2", q, {
    q: "A drill goes from rest to 300 rad/s in 2.0 s. What is the magnitude of its average angular acceleration?"
  }));

/* p1-rot-2#4
   major · why · The explanation omits why the centripetal direction persists when angular acceleration is zero.
*/
qfix("p1-rot-2", 4, /^A turntable spins at a constant angular speed\. What acceleration does a point on its edge have\?$/, (q) => Object.assign(q, {
    why: "Constant angular speed gives α = 0, so there is no tangential acceleration. The point's velocity keeps changing direction, giving nonzero centripetal acceleration rω². An acceleration along the rim would require changing its speed."
  }));

/* p1-rot-2#7
   major · q · ½αt² gives 9.00, 12.5, 18.0 and 25.0 rad.
*/
qfix("p1-rot-2", 7, /^Wheels start from rest with angular acceleration α for time t\. Rank by angle turned, least first\.$/, (q) => Object.assign(q, {
    q: "Wheels start from rest and turn with constant angular acceleration α for time t. Rank by angle turned, least first."
  }));

/* p1-rot-2#8
   major · pairs · Signed straight-line velocity corresponds to signed angular velocity rather than angular speed.
*/
qfix("p1-rot-2", 8, /^Match each straight-line quantity or equation to its rotational twin\.$/, (q) => Object.assign(q, {
    pairs: [["position x", "angular position θ"], ["velocity v", "angular velocity ω"], ["acceleration a", "angular acceleration α"], ["v = v₀ + at", "ω = ω₀ + αt"]]
  }));

/* p1-rot-2/card0
   major · rc[0] · A real fan's deceleration need not be steady.
*/
rc98("p1-rot-2", 0, {
  p: [
    {"t": "p", "x": "Switch off a ceiling fan and it slows to a stop. In this model it loses the same angular speed each second."},
    {"t": "p", "x": "That's [[constant angular acceleration]], like a car slowing at a steady rate."}
  ]
});

/* p1-rot-2/card1
   major · rc[1] · The analogy pairs signed velocity with angular speed and overclaims that every straight-line equation has a rotational twin.
*/
rc98("p1-rot-2", 1, {
  p: [
    {"t": "tbl", "head": ["Straight line", "Rotation"], "rows": [["position x (m)", "angle θ (rad)"], ["velocity v (m/s)", "angular velocity ω (rad/s)"], ["acceleration a (m/s²)", "angular acceleration α (rad/s²)"]]},
    {"t": "p", "x": "The constant-acceleration equations have the same form for straight-line and rotational motion."}
  ]
});

/* p1-rot-2/card2
   major · rc[2] · The equation's right-hand side gives angular displacement, so writing θ makes the equation valid only when initial position is zero.
*/
rc98("p1-rot-2", 2, {
  p: [
    {"t": "eq", "eq": "ω = ω_0 + α t", "cap": "constant α"},
    {"t": "eq", "eq": "Δθ = ω_0 t + ½ α t^2", "cap": "angular displacement · constant α"},
    {"t": "p", "x": "They only work while α stays constant, just like the straight-line versions."}
  ]
});

/* p1-rot-3#0
   major · q · 2 × 3.0 × 0.40² = 0.960 kg·m².
*/
qfix("p1-rot-3", 0, /^Two 3\.0 kg masses sit on a light rod, each 0\.40 m from the axis\. What is the moment of inertia\?$/, (q) => updateNumericQuestion("p1-rot-3#0", q, {
    q: "Treat two 3.0 kg masses as points on a light rod. Each is 0.40 m from the axis. What is their total moment of inertia?"
  }));

/* p1-rot-3#1
   critical · q · About the stated axis I = ½ × 2.0 × 0.10² = 0.0100 kg·m². A thin disk about its diameter gives ¼MR² = 0.00500 kg·m².
*/
qfix("p1-rot-3", 1, /^What is the moment of inertia of a 2\.0 kg solid disk of radius 0\.10 m about its centre\?$/, (q) => updateNumericQuestion("p1-rot-3#1", q, {
    q: "What is the moment of inertia of a uniform 2.0 kg disk of radius 0.10 m about an axis through its centre, perpendicular to its face?"
  }));

/* p1-rot-3#2
   major · q · The hoop and disk formulas assume their symmetry axes perpendicular to their faces.
   major · why · The feedback omits why angular speed does not affect the inertia comparison.
*/
qfix("p1-rot-3", 2, /^A hoop and a solid disk have the same mass and radius\. Which has the bigger moment of inertia about its centre\?$/, (q) => Object.assign(q, {
    q: "A thin hoop and a uniform solid disk have the same mass and radius. Which has the bigger moment of inertia about the axis through its centre and perpendicular to its face?",
    why: "The hoop puts all its mass at the rim, so I = MR². The uniform disk spreads its mass inward and has I = ½MR². The disk therefore has less inertia even though it has the same mass and radius, and spin speed does not enter either formula."
  }));

/* p1-rot-3#4
   major · why · 2² = 4.
*/
qfix("p1-rot-3", 4, /^Two masses on a light rod are moved out to twice their distance from the axis\. What happens to the moment of inertia\?$/, (q) => Object.assign(q, {
    why: "I = Σmr², so each mass contributes four times as much when its distance doubles. Doubling I would use distance to the first power, keeping it fixed would ignore distance, and halving it would make inertia decrease as the mass moves farther out."
  }));

/* p1-rot-3#5
   critical · q · ½ × 1.5 × 0.40² × 10² = 12.0 J; about a diameter the thin hoop would have half the inertia and energy.
*/
qfix("p1-rot-3", 5, /^A 1\.5 kg hoop of radius 0\.40 m spins at 10 rad\/s about its centre\. What is its rotational kinetic energy\?$/, (q) => updateNumericQuestion("p1-rot-3#5", q, {
    q: "A 1.5 kg thin hoop of radius 0.40 m spins at 10 rad/s about its central axis perpendicular to its plane. What is its rotational kinetic energy?"
  }));

/* p1-rot-3#6
   major · q · 2.0 × 1.2²/3 = 0.960 kg·m².
*/
qfix("p1-rot-3", 6, /^A 2\.0 kg rod 1\.2 m long swings about one end, where I = ⅓ML²\. What is its moment of inertia\?$/, (q) => updateNumericQuestion("p1-rot-3#6", q, {
    q: "A uniform 2.0 kg rod 1.2 m long turns about an axis through one end, perpendicular to the rod. Given I = ⅓ML², what is its moment of inertia?"
  }));

/* p1-rot-3#7
   critical · q · The intended values are 0.200, 0.250, 0.500 and 1.280 kg·m². The thin disk about its diameter would give 0.125 kg·m².
*/
qfix("p1-rot-3", 7, /^Rank by moment of inertia, least first\. Each has total mass 2\.0 kg\.$/, (q) => Object.assign(q, {
    q: "Rank the moments of inertia, least first. Each object has mass 2.0 kg. The sphere turns about a diameter, the disk and hoop about central axes perpendicular to their faces, and the two point masses about the axis at the stated distance."
  }));

/* p1-rot-3#8
   critical · pairs · The pairs specify only shapes, so the rotation-axis choices cannot be determined from the question.
   critical · q · A centre point does not specify the axis and the rod and disk coefficients change with orientation.
*/
qfix("p1-rot-3", 8, /^Match each shape to its moment of inertia about its centre\.$/, (q) => Object.assign(q, {
    pairs: [["thin hoop, central axis perpendicular to its plane", "MR²"], ["solid disk, central axis perpendicular to its face", "½MR²"], ["solid sphere, about a diameter", "⅖MR²"], ["thin rod, through its midpoint at right angles", "(1/12)ML²"]],
    q: "Match each ideal uniform shape to its moment of inertia about the stated axis."
  }));

/* p1-rot-3#9
   major · q · 2.0 × 0.30² = 0.180 kg·m²; half of that is 0.0900 kg·m².
*/
qfix("p1-rot-3", 9, /^A student compares a 2\.0 kg hoop and a 2\.0 kg disk, both of radius 0\.30 m\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A student compares a 2.0 kg thin hoop and a 2.0 kg uniform disk, both of radius 0.30 m. Each turns about a central axis perpendicular to its face. Which line first goes wrong?"
  }));

/* p1-rot-3/card2
   major · rc[2] · The shape comparison needs a thin hoop, a uniform disk and perpendicular symmetry axes.
*/
rc98("p1-rot-3", 2, {
  p: [
    {"t": "p", "x": "A thin hoop and a uniform solid disk have the same mass and radius. Each turns about a central axis perpendicular to its face."},
    {"t": "take", "x": "The hoop has all its mass at the rim; the disk has much of it near the axis. Hoop: I = MR². Disk: I = ½MR²."}
  ],
  "g": {"at": 1, "q": "Which is harder to set spinning?", "o": [["The hoop", 1, "Its mass is all far from the axis, so its I is twice the disk's."], ["Neither: same mass, same I", 0, "I depends on where the mass is, not only how much. The hoop's mass sits farther out."]]}
});

/* p1-rot-3/card3
   major · rc[3] · The table says 'about its centre' but multiple axes through the centre give different coefficients.
*/
rc98("p1-rot-3", 3, {
  p: [
    {"t": "tbl", "head": ["Uniform shape and axis", "I"], "rows": [["Thin ring, perpendicular through centre", "MR²"], ["Disk or cylinder, along symmetry axis", "½MR²"], ["Sphere, about a diameter", "⅖MR²"], ["Thin rod, perpendicular through midpoint", "(1/12)ML²"]]},
    {"t": "p", "x": "The [[more mass]] near the axis, the smaller the number in front."}
  ]
});

/* p1-rot-3/card4
   major · rc[4] · I = 0.900 kg·m² and ½ × 0.900 × 100² = 4500 J.
*/
rc98("p1-rot-3", 4, {
  p: [
    {"t": "eq", "eq": "KE = ½ I ω^2", "cap": "rigid body about a fixed axis"},
    {"t": "step", "f": "20 kg disk, r = 0.30 m, symmetry axis: I = ½ × 20 × 0.30²", "v": "0.90", "u": "kg·m²"},
    {"t": "step", "f": "at 100 rad/s: ½ × 0.90 × 100²", "v": "4500", "u": "J", "fin": 1}
  ]
});

/* p1-rot-4#1
   major · q · √[2 × 9.8 × 2.0/(1 + ⅖)] = 5.292 m/s.
*/
qfix("p1-rot-4", 1, /^A solid ball rolls without slipping down a ramp 2\.0 m high, starting from rest\. How fast is it going at the bottom\?$/, (q) => updateNumericQuestion("p1-rot-4#1", q, {
    q: "A uniform solid sphere rolls without slipping from rest down a ramp with a 2.0 m vertical drop. Ignore energy losses and use g = 9.8 m/s². What is its speed at the bottom?"
  }));

/* p1-rot-4#2
   critical · q · Slipping or significant rolling resistance can change the predicted racing order.
   major · why · The explanation does not connect the order to acceleration down a common ramp or explain the tie distractor.
*/
qfix("p1-rot-4", 2, /^A hoop, a solid disk and a solid sphere roll down the same ramp from rest\. In what order do they finish\?$/, (q) => Object.assign(q, {
    q: "A thin hoop, a uniform solid disk and a uniform solid sphere start from rest and roll without slipping down the same straight ramp. Ignore energy losses. In what order do they finish?",
    why: "The same slope supplies the same gravity component per kilogram. More rotational inertia per mR² means lower acceleration: sphere (⅖), disk (½), hoop (1). The sphere leads the disk, which leads the hoop. The three would tie if none had to spin."
  }));

/* p1-rot-4#3
   critical · q · The comparison requires both balls to start from rest, have the same dimensionless inertia and roll without slipping.
   major · why · The explanation cites bottom speed alone to justify equal travel times and leaves the slope distractor unexplained.
*/
qfix("p1-rot-4", 3, /^A heavy solid ball and a light solid ball of the same size roll down the same ramp\. Which wins\?$/, (q) => Object.assign(q, {
    q: "A heavy uniform solid sphere and a light one of the same size start from rest and roll without slipping down the same straight ramp. Ignore energy losses. Which wins?",
    why: "Both have the same k = ⅖ and the same acceleration throughout the ramp, so they arrive together. Mass cancels. Changing the common ramp angle changes both accelerations by the same factor."
  }));

/* p1-rot-4#4
   major · q · √(9.8 × 1.5) = 3.834 m/s.
*/
qfix("p1-rot-4", 4, /^A hoop rolls without slipping down a ramp 1\.5 m high, from rest\. How fast is it going at the bottom\?$/, (q) => updateNumericQuestion("p1-rot-4#4", q, {
    q: "A thin hoop rolls without slipping from rest down a ramp with a 1.5 m vertical drop. Ignore energy losses and use g = 9.8 m/s². What is its speed at the bottom?"
  }));

/* p1-rot-4#6
   major · q · The comparison assumes equal starts, pure rolling for the ball and negligible energy losses.
   major · why · The explanation omits the rolling-friction and path-length distractors.
*/
qfix("p1-rot-4", 6, /^A block slides down a frictionless ramp while a ball rolls down an identical one\. Why does the block reach the bottom first\?$/, (q) => Object.assign(q, {
    q: "A block slides from rest down a frictionless straight ramp while a uniform sphere rolls without slipping from rest down an identical ramp. Ignore energy losses. Why does the block reach the bottom first?",
    why: "Both lose the same gravitational potential energy per kilogram over the same distance, regardless of mass. The block puts all of it into translational kinetic energy. The sphere puts some into spin. Static friction enables this redistribution without dissipating energy."
  }));

/* p1-rot-4#7
   critical · q · √[2 × 9.8/(1+k)] gives 3.130, 3.615, 3.742 and 4.427 m/s for k = 1, ½, ⅖ and 0.
*/
qfix("p1-rot-4", 7, /^Each starts from rest at the top of a 1\.0 m high ramp\. Rank by speed at the bottom, slowest first\.$/, (q) => Object.assign(q, {
    q: "Each starts from rest and drops 1.0 m. The three rolling objects roll without slipping and no energy is lost. Use g = 9.8 m/s². Rank by speed at the bottom, slowest first."
  }));

/* p1-rot-4#8
   major · q · k/(1+k) gives 1/2, 1/3, 2/7 and 0.
*/
qfix("p1-rot-4", 8, /^Match each object to the fraction of its kinetic energy that's in spinning\.$/, (q) => Object.assign(q, {
    q: "Match each object to the fraction of its kinetic energy in rotation. The rolling objects roll without slipping and the sliding block does not rotate."
  }));

/* p1-rot-4#9
   major · q · √(2 × 9.8/1.4) = 3.742 m/s.
*/
qfix("p1-rot-4", 9, /^A solid ball rolls from rest down a ramp 1\.0 m high\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A uniform solid sphere rolls without slipping from rest down a ramp with a 1.0 m vertical drop. Ignore energy losses and use g = 9.8 m/s². Which line first goes wrong?"
  }));

/* p1-rot-4/card0
   major · rc[0] · The card guarantees the sphere always wins without specifying equal starts, no slip and negligible losses.
*/
rc98("p1-rot-4", 0, {
  p: [
    {"t": "p", "x": "Start a uniform solid sphere and a thin hoop from rest on the same straight ramp. If both roll without slipping and lose no energy, the sphere [[wins]]."},
    {"t": "p", "x": "The hoop puts more of its energy into spinning, leaving less for motion down the ramp."}
  ]
});

/* p1-rot-4/card1
   major · rc[1] · The contact-point frame and zero-work statement require a stationary surface.
*/
rc98("p1-rot-4", 1, {
  p: [
    {"t": "eq", "eq": "v = R ω", "cap": "rolling without slipping"},
    {"t": "p", "x": "On a stationary surface, the point of contact is momentarily at rest during pure rolling, so static friction does [[no work]]."}
  ]
});

/* p1-rot-4/card2
   major · rc[2] · The equation treats all gravitational potential energy loss as kinetic energy and assumes rest at the top and no slip.
*/
rc98("p1-rot-4", 2, {
  p: [
    {"t": "p", "x": "Start from rest and roll without slipping, with negligible energy losses. Rolling energy comes in two parts. Use $I = kmR^2$ and $ω = v/R$:"},
    {"t": "eq", "eq": "m g h = ½ m v^2 (1 + k)", "cap": "h is the vertical drop · k: 1 hoop, ½ disk, ⅖ sphere"},
    {"t": "eq", "eq": "v = √{2 g h / (1 + k)}", "cap": "mass and radius cancel"}
  ]
});

/* p1-rot-4/card3
   major · rc[3] · The table values 4.43, 3.74, 3.61 and 3.13 m/s follow from √[2 × 9.8/(1+k)].
*/
rc98("p1-rot-4", 3, {
  p: [
    {"t": "p", "x": "Speed after a 1.0 m vertical drop from rest. The rolling objects do not slip, and no energy is lost."},
    {"t": "tbl", "head": ["Object", "k", "Speed"], "rows": [["block sliding, no friction", "0", "4.43 m/s"], ["solid sphere", "⅖", "3.74 m/s"], ["solid disk", "½", "3.61 m/s"], ["hoop", "1", "3.13 m/s"]], "hi": [0, 2]}
  ]
});

/* p1-rot-4/card4
   major · rc[4] · The race requires pure rolling, common departure and no losses, and equal bottom speeds alone do not show equal arrival times.
*/
rc98("p1-rot-4", 4, {
  p: [
    {"t": "p", "x": "A uniform steel sphere and wooden sphere of the same size start from rest on one straight ramp. Both roll without slipping and lose negligible energy."},
    {"t": "take", "x": "Both are solid spheres, so k = ⅖ for both, and neither m nor R appears in the speed."}
  ],
  "g": {"at": 1, "q": "Which reaches the bottom first?", "o": [["They tie", 1, "Both have the same k and accelerate at the same rate on that slope, so they arrive together."], ["The heavier steel ball", 0, "More mass means more gravity, but also more inertia to move and to spin. It cancels, as in free fall."]]}
});

/* p1-rot-4/card5
   major · rc[5] · k/(1+k) yields 0.500, 0.3333 and 0.2857.
*/
rc98("p1-rot-4", 5, {
  p: [
    {"t": "p", "x": "Without slipping, a thin hoop has [[half]] its kinetic energy in spin. A uniform disk has a third, and a uniform solid sphere has 2/7."},
    {"t": "take", "x": "For the same kinetic energy per kilogram, more energy in spin gives less speed."}
  ]
});

/* p1-td-1#3
   major · why · The feedback does not distinguish heat from temperature or address the claim that it is stored only in hot objects.
*/
qfix("p1-td-1", 3, /^Which statement is right\?$/, (q) => Object.assign(q, {
    why: "Heat is energy transferred because of a temperature difference. Temperature describes how hot something is. Objects at any temperature have internal energy, while heat refers to the transfer itself."
  }));

/* p1-td-1#4
   major · why · A negative W adds energy through work but does not by itself prove that U rises when heat may leave.
*/
qfix("p1-td-1", 4, /^In ΔU = Q − W, what does a negative W mean\?$/, (q) => Object.assign(q, {
    why: "With this convention, the gas doing work would give positive W. Negative W means its surroundings do work on it. Heat leaving would give negative Q. The net change in U depends on both Q and W."
  }));

/* p1-td-1#6
   major · pairs · The work signs depend on motion against an applied force, and free expansion can have W = 0.
*/
qfix("p1-td-1", 6, /^Match each event to its sign\.$/, (q) => Object.assign(q, {
    pairs: [["heat flows in", "Q > 0"], ["heat flows out", "Q < 0"], ["gas pushes a loaded piston out", "W > 0"], ["piston compresses the gas", "W < 0"]]
  }));

/* p1-td-1/card2
   major · rc[2] · 500 − 200 = 300 J.
*/
rc98("p1-td-1", 2, {
  p: [
    {"t": "eq", "eq": "ΔU = Q − W", "cap": "Closed, stationary system at fixed elevation"},
    {"t": "p", "x": "Q is heat into the system. W is work done by it. A gas absorbs 500 J and does 200 J of work:"},
    {"t": "step", "f": "ΔU = 500 − 200", "v": "300", "u": "J", "fin": 1}
  ]
});

/* p1-td-1/card3
   major · rc[3] · Expansion does not always do positive work, for example in free expansion into a vacuum.
*/
rc98("p1-td-1", 3, {
  p: [
    {"t": "tbl", "head": ["What happens", "Sign"], "rows": [["heat flows in", "Q positive"], ["heat flows out", "Q negative"], ["gas pushes a loaded piston out", "W positive"], ["piston pushes in against the gas", "W negative"]]},
    {"t": "take", "x": "Energy is conserved: what goes in and doesn't come out stays inside."}
  ]
});

/* p1-td-2#2
   major · q · A constant-volume system can still do non-boundary work, and other process types can have zero work in special cases.
   major · why · The explanation assumes every form of work requires a volume change and does not address the other process constraints.
*/
qfix("p1-td-2", 2, /^In which process is no work done\?$/, (q) => Object.assign(q, {
    q: "Which condition guarantees zero pressure-volume work?",
    why: "Pressure-volume work needs a moving boundary. Constant volume rules that out. Constant pressure, constant temperature, or zero heat flow can all occur while a piston moves."
  }));

/* p1-td-2#3
   critical · q · Free expansion into vacuum gives p_ext = 0 and W = 0; constant ideal-gas T gives ΔU = 0 and Q = W = 0.
   major · why · The feedback fails to say why neither work nor heat is zero in the intended expansion.
*/
qfix("p1-td-2", 3, /^An ideal gas expands at constant temperature\. Which is true\?$/, (q) => Object.assign(q, {
    q: "An ideal gas expands at constant temperature and pushes a loaded piston outward. Which is true?",
    why: "An ideal gas's internal energy depends on temperature, so ΔU = 0. The gas does positive work on the piston, and positive heat input replaces that energy. Therefore Q = W, while ΔU is zero and is smaller than Q."
  }));

/* p1-td-2#4
   critical · q · For ideal-gas free expansion Q = W = 0, so ΔU = 0 and ΔT = 0. A loaded piston has W > 0, so ΔU = −W < 0.
   major · why · The feedback assumes all adiabatic expansions do positive work.
*/
qfix("p1-td-2", 4, /^A gas expands with no heat flowing in or out\. What happens to it\?$/, (q) => Object.assign(q, {
    q: "An ideal gas expands and pushes a loaded piston outward, with no heat flowing in or out. What happens to the gas's temperature?",
    why: "The gas does positive work by pushing the loaded piston. With Q = 0, ΔU = −W, so its internal energy and temperature fall. No work and unchanged temperature would describe ideal-gas expansion into a vacuum, not this loaded piston."
  }));

/* p1-td-2#5
   major · q · 500 − 200 = 300 J.
*/
qfix("p1-td-2", 5, /^A gas takes in 500 J while expanding at constant pressure and does 200 J of work\. What is ΔU\?$/, (q) => updateNumericQuestion("p1-td-2#5", q, {
    q: "A gas takes in 500 J of heat while expanding at constant pressure and does 200 J of work. What is ΔU?"
  }));

/* p1-td-2/card2
   major · rc[2] · 200000 × (0.003 − 0.001) = 400 J.
*/
rc98("p1-td-2", 2, {
  p: [
    {"t": "eq", "eq": "W = p ΔV", "cap": "Constant pressure opposing the moving boundary"},
    {"t": "p", "x": "Gas expands against 200 kPa from 1.0 L to 3.0 L, a change of 0.0020 m³:"},
    {"t": "step", "f": "W = 200 000 × 0.0020", "v": "400", "u": "J", "fin": 1}
  ]
});

/* p1-td-2/card3
   major · rc[3] · Area under an internal p–V curve gives boundary work when pressure is well-defined and effectively matches the opposing pressure, not for any path.
*/
rc98("p1-td-2", 3, {
  p: [
    {"t": "p", "x": "For a slow, balanced piston motion, the work is the signed [[area]] under the p–V curve."},
    {"t": "take", "x": "Moving right gives positive work. Moving left gives negative work. A vertical path gives zero pressure-volume work."}
  ]
});

/* p1-td-3#0
   major · q · 2000 − 1500 = 500 J.
*/
qfix("p1-td-3", 0, /^An engine takes in 2000 J and dumps 1500 J each cycle\. How much work does it do\?$/, (q) => updateNumericQuestion("p1-td-3#0", q, {
    q: "A heat engine absorbs 2000 J of heat and rejects 1500 J each cycle. How much work does it do per cycle?"
  }));

/* p1-td-3#4
   major · why · The feedback omits how the three other choices relate to the Carnot bound.
*/
qfix("p1-td-3", 4, /^Which change raises the Carnot limit\?$/, (q) => Object.assign(q, {
    why: "With the cold side fixed, raising the hot-side temperature reduces T_c/T_h and raises the limit. Warming the cold side does the opposite. More fuel and a larger engine can change the heat and work per cycle, but do not change the limit at fixed temperatures."
  }));

/* p1-td-3/card4
   major · rc[4] · The formal limit 1 − T_c/T_h → 1 as T_c → 0 at fixed T_h.
*/
rc98("p1-td-3", 4, {
  p: [
    {"t": "p", "x": "An engineer proposes a perfect, frictionless engine that runs between hot gas and the outside air."},
    {"t": "take", "x": "Even a perfect engine must reject heat to a cold side above 0 K. The Carnot limit can approach 100%, but reaching it would require an unattainable cold side at 0 K."}
  ],
  "g": {"at": 1, "q": "Can it turn all the heat into work?", "o": [["No", 1, "The second law sets the Carnot limit below 100%."], ["Yes, if there's no friction", 0, "Friction makes things worse, but removing it still leaves the Carnot limit."]]}
});

/* p1-td-4#3
   major · why · The explanation omits that cold bodies have energy and that the direction is not gravitational.
*/
qfix("p1-td-4", 3, /^Why doesn't heat flow from cold to hot on its own\?$/, (q) => Object.assign(q, {
    why: "Cold objects still have internal energy, and heat can move up or down. Spontaneous transfer from a colder body to a warmer one would conserve energy but lower their total entropy, violating the second law."
  }));

/* p1-td-4#4
   major · why · The explanation omits why machines obey the law, where the heat goes, and which side is warmer.
*/
qfix("p1-td-4", 4, /^A fridge moves heat from cold to hot\. What makes that allowed\?$/, (q) => Object.assign(q, {
    why: "The fridge's inside is colder. The machine does not destroy heat: the room receives the heat removed from the inside plus the work put in. The second law still applies, so the room's entropy rises by at least as much as the cold side loses."
  }));

/* p1-td-4#6
   major · pairs · The matches omit the isolated-system condition for the second law and the reversible heat condition for ΔS = Q/T.
*/
qfix("p1-td-4", 6, /^Match each law or quantity to its meaning\.$/, (q) => Object.assign(q, {
    pairs: [["first law", "energy is conserved"], ["second law", "entropy of an isolated system never falls"], ["ΔS = Q/T", "entropy change from reversible heat at fixed T"], ["Carnot engine", "total entropy unchanged"]]
  }));

/* p1-td-4/card1
   major · rc[1] · Free expansion of an ideal gas can have Q = 0 even though ΔS = nR ln(V₂/V₁) > 0.
*/
rc98("p1-td-4", 1, {
  p: [
    {"t": "p", "x": "That something is entropy, S: a count of how spread out the energy is."},
    {"t": "eq", "eq": "ΔS = Q / T", "cap": "For reversible heat transfer at fixed temperature T"},
    {"t": "take", "x": "Second law: the total entropy of an isolated system never [[decreases]]. Each fixed-temperature reservoir can be evaluated separately."}
  ]
});

/* p1-td-4/card4
   major · rc[4] · The freezer explanation implies a strict entropy increase is required in every case, including the reversible limit.
*/
rc98("p1-td-4", 4, {
  p: [
    {"t": "p", "x": "Inside a freezer, water turns into ice and its entropy goes down."},
    {"t": "take", "x": "The freezer isn't isolated. It raises the kitchen's entropy by at least as much as the freezing water loses, so their combined entropy cannot fall."}
  ],
  "g": {"at": 1, "q": "Does that break the second law?", "o": [["No", 1, "The law is about the total, including the surroundings."], ["Yes, entropy can never fall anywhere", 0, "Entropy can fall in one place if it rises by at least as much elsewhere."]]}
});

/* p1-th-1#2
   major · why · (T + 10 + 273.15) − (T + 273.15) = 10 K.
*/
qfix("p1-th-1", 2, /^A room warms up by 10 °C\. By how much did its temperature rise in kelvin\?$/, (q) => Object.assign(q, {
    why: "A Celsius degree and a kelvin have the same size, so a rise of 10 °C is 10 K from any starting point. Adding 273.15 converts a temperature reading, and the offset cancels when taking a difference."
  }));

/* p1-th-1#5
   critical · q · Q_bath/Q_cup = (100 × 40)/(0.250 × 100) = 160 for constant c.
   major · why · 100 × 4186 × 40 = 16.744 MJ; 0.250 × 4186 × 100 = 104.65 kJ; ratio 160.
   major · wrong[0] · The cup option refers to stored thermal energy without a common reference.
   major · wrong[2] · The final alternative needs to compare the heat released during the stated cooling process.
*/
qfix("p1-th-1", 5, /^Which holds more thermal energy: a warm 40 °C bath or a cup of 100 °C water\?$/, (q) => Object.assign(q, {
    q: "A bath holds 100 kg of water at 40 °C. A cup holds 0.250 kg of water at 100 °C. If both cool to 0 °C without freezing, which releases more energy?",
    why: "Cooling releases energy in both cases. The cup cools through a bigger temperature difference, but the bath has much more water. For the same specific heat, the bath releases 160 times as much energy.",
    wrong: ["The cup, because it starts hotter", "They release the same", "Neither gives off energy"]
  }));

/* p1-th-1#6
   major · why · The feedback does not explain why size changes without changing the shape or shrinking the hole.
*/
qfix("p1-th-1", 6, /^A metal ring is heated evenly\. What happens to the hole in the middle\?$/, (q) => Object.assign(q, {
    why: "When an unconstrained ring warms evenly, every length grows by the same fraction. The hole cannot shrink or stay the same because its diameter expands too. An even change in scale keeps the shape the same."
  }));

/* p1-th-1#9
   major · pairs · Temperature is not the average total energy of molecules in general.
*/
qfix("p1-th-1", 9, /^Match each term to what it means\.$/, (q) => Object.assign(q, {
    pairs: [["0 K", "absolute zero"], ["273.15 K", "freezing point of pure water at standard pressure"], ["temperature", "how hot or cold something is"], ["heat", "energy moving because of a temperature difference"]]
  }));

/* p1-th-1#10
   major · why · 12 × 10⁻⁶ × 50 × (30 − 10) = 0.012 m = 12 mm.
*/
qfix("p1-th-1", 10, /^An engineer checks a 50 m steel bridge \(α = 12 × 10⁻⁶ \/K\) warming from 10 °C to 30 °C\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    why: "0.012 m is 12 mm. The bridge design has to accommodate that movement, with the details depending on how the span and supports are built."
  }));

/* p1-th-1/card1
   major · rc[1] · 0 °C + 273.15 = 273.15 K; 100 °C + 273.15 = 373.15 K.
*/
rc98("p1-th-1", 1, {
  p: [
    {"t": "eq", "eq": "T(K) = T(°C) + 273.15", "cap": "a change of 1 °C is a change of 1 K"},
    {"t": "tbl", "head": ["", "°C", "K"], "rows": [["absolute zero", "−273.15", "0"], ["pure water freezes¹", "0", "273.15"], ["body temperature", "37", "310"], ["pure water boils¹", "100", "373.15"]]},
    {"t": "p", "x": "¹ At standard atmospheric pressure."}
  ]
});

/* p1-th-1/card2
   major · rc[2] · Temperature is presented as average molecular energy generally, and the bath comparison lacks a common reference.
*/
rc98("p1-th-1", 2, {
  p: [
    {"t": "p", "x": "Temperature tells how hot something is. In an ideal gas it tracks the average kinetic energy of molecules moving around."},
    {"t": "p", "x": "Heat is different. It's energy moving from a hotter thing to a colder one."},
    {"t": "take", "x": "Cooling to 0 °C, a whole warm bath releases far [[more energy]] than a cup of near-boiling water. The bath has much more water."}
  ]
});

/* p1-th-1/card3
   major · rc[3] · 12 × 10⁻⁶ × 60 × 15 = 0.0108 m.
*/
rc98("p1-th-1", 3, {
  p: [
    {"t": "eq", "eq": "ΔL = α L_0 ΔT", "cap": "Free expansion · nearly constant α"},
    {"t": "p", "x": "For steel, α ≈ 12 × 10⁻⁶ /K. A 60 m steel deck warms evenly from 20 °C to 35 °C:"},
    {"t": "step", "f": "ΔL = 12 × 10⁻⁶ × 60 × 15", "v": "10.8", "u": "mm", "fin": 1}
  ]
});

/* p1-th-2#0
   major · q · 1 × 8.314 × 273 / 0.0224 = 101326.875 Pa.
*/
qfix("p1-th-2", 0, /^1\.0 mol of gas at 273 K fills 22\.4 L\. What is its pressure, in kPa\?$/, (q) => updateNumericQuestion("p1-th-2#0", q, {
    q: "1.0 mol of ideal gas at 273 K fills 22.4 L. Use R = 8.314 J/(mol·K). What is its pressure, in kPa?"
  }));

/* p1-th-2#1
   major · why · p₂/p₁ = T₂/T₁ = 2.
*/
qfix("p1-th-2", 1, /^A sealed rigid tank of gas has its kelvin temperature doubled\. What happens to the pressure\?$/, (q) => Object.assign(q, {
    why: "With volume and amount fixed, p is proportional to absolute temperature. Halving pressure would treat the relation as inverse. Keeping pressure unchanged would ignore the temperature change. Quadrupling would treat the relation as squared."
  }));

/* p1-th-2#2
   major · why · 100 × (293.15 − 283.15)/283.15 = 3.5317%.
*/
qfix("p1-th-2", 2, /^Why must gas-law temperatures be in kelvin\?$/, (q) => Object.assign(q, {
    why: "Kelvin starts at absolute zero, where this pressure-temperature relation starts. Kelvin is no more precise, and Celsius can describe a gas, but the two scales use different zero points. A rise from 10 °C to 20 °C is from about 283 K to 293 K, only a 3.5% increase."
  }));

/* p1-th-2#4
   major · q · 100000/(8.314 × 293) = 41.0509 mol.
*/
qfix("p1-th-2", 4, /^How many moles of air are in 1\.0 m³ at 100 kPa and 293 K\?$/, (q) => updateNumericQuestion("p1-th-2#4", q, {
    q: "Treat air as an ideal gas and use R = 8.314 J/(mol·K). How many moles are in 1.0 m³ of air at an absolute pressure of 100 kPa and a temperature of 293 K?"
  }));

/* p1-th-2#5
   major · q · 100 × 2.0/0.50 = 400 kPa.
*/
qfix("p1-th-2", 5, /^A gas at 100 kPa is squeezed from 2\.0 L to 0\.50 L at constant temperature\. What is its new pressure\?$/, (q) => updateNumericQuestion("p1-th-2#5", q, {
    q: "A sealed sample of ideal gas at 100 kPa absolute is squeezed from 2.0 L to 0.50 L at constant temperature. What is its new absolute pressure?"
  }));

/* p1-th-2#6
   major · ans · The answer fails to distinguish translational kinetic energy from rotating and vibrating molecular motion.
   major · why · The formula is for translational motion and the three distractors are omitted.
*/
qfix("p1-th-2", 6, /^What does the temperature of a gas measure\?$/, (q) => Object.assign(q, {
    ans: "Average kinetic energy of molecules moving from place to place",
    why: "The average kinetic energy of molecules moving from place to place is (3/2)k_B T. Counting molecules gives the amount of gas, their physical size does not measure temperature, and chemical bond energy does not measure their translational motion."
  }));

/* p1-th-2#7
   major · q · 1.5 × 1.381 × 10⁻²³ × 400 = 8.286 × 10⁻²¹ J.
*/
qfix("p1-th-2", 7, /^What is the average kinetic energy of a gas molecule at 400 K\? Give it in units of 10⁻²¹ J\.$/, (q) => updateNumericQuestion("p1-th-2#7", q, {
    q: "What is the average translational kinetic energy of a gas molecule at 400 K? Use k_B = 1.381 × 10⁻²³ J/K and give the answer in units of 10⁻²¹ J."
  }));

/* p1-th-2/card1
   major · rc[1] · The gas-law card omits the ideal-gas conditions and absolute pressure requirement.
*/
rc98("p1-th-2", 1, {
  p: [
    {"t": "eq", "eq": "p V = n R T", "cap": "Ideal gas model · good at low density"},
    {"t": "vars", "lab": "Units", "vars": [["p", "absolute pressure (Pa)"], ["V", "volume, m³ (1 L = 0.001 m³)"], ["n", "amount of gas, mol"], ["T", "absolute temperature (K)"]]}
  ]
});

/* p1-th-2/card3
   major · rc[3] · At fixed n, p₂/p₁ = (T₂/T₁)(V₁/V₂). Either change gives p₂/p₁ = 2.
*/
rc98("p1-th-2", 3, {
  p: [
    {"t": "tbl", "head": ["Change", "Pressure"], "rows": [["double T (K), same V and n", "doubles"], ["halve V, same T and n", "doubles"], ["double n, same V and T", "doubles"]]},
    {"t": "p", "x": "The law counts temperature from absolute zero, so always use [[kelvin]]."}
  ]
});

/* p1-th-2/card4
   major · rc[4] · The 3k_BT/2 formula gives translational kinetic energy and the collision-frequency claim needs a fixed volume.
*/
rc98("p1-th-2", 4, {
  p: [
    {"t": "p", "x": "Pressure comes from molecules hitting the walls. Heat gas in a rigid sealed tank and the molecules hit harder and more often."},
    {"t": "take", "x": "Average kinetic energy of motion from place to place: KE = (3/2) k_B T, with k_B = 1.381 × 10⁻²³ J/K."}
  ],
  "g": {"at": 1, "q": "So what does a gas's temperature measure?", "o": [["Average kinetic energy of moving from place to place", 1, "Double the kelvin temperature, double the average KE."], ["How many molecules there are", 0, "That's n. Temperature is about how fast they move, on average."]]}
});

/* p1-th-3#0
   critical · q · 2.0 × 4186 × 15 = 125580 J.
*/
qfix("p1-th-3", 0, /^How much heat warms 2\.0 kg of water by 15 °C, in kJ\?$/, (q) => updateNumericQuestion("p1-th-3#0", q, {
    q: "How much heat warms 2.0 kg of water by 15 °C, in kJ? Use c = 4186 J/(kg·K)."
  }));

/* p1-th-3#1
   critical · q · 0.500 × 385 × (220 − 20) = 38500 J.
*/
qfix("p1-th-3", 1, /^How much heat warms 500 g of copper from 20 °C to 220 °C, in kJ\?$/, (q) => updateNumericQuestion("p1-th-3#1", q, {
    q: "How much heat warms 500 g of copper from 20 °C to 220 °C, in kJ? Use c = 385 J/(kg·K)."
  }));

/* p1-th-3#2
   major · why · 4186/450 = 9.302.
*/
qfix("p1-th-3", 2, /^The same amount of heat goes into 1 kg of water and 1 kg of iron\. Which warms up more\?$/, (q) => Object.assign(q, {
    why: "Both samples have the same mass and gain the same heat. Water needs more heat per degree, so it warms less. The ratio is 4186/450 ≈ 9.30 in favour of iron. Equal warming would require equal specific heats."
  }));

/* p1-th-3#3
   critical · q · 10000/(0.40 × 900) = 27.7778 K.
*/
qfix("p1-th-3", 3, /^10 kJ of heat goes into a 0\.40 kg block of aluminium\. By how much does its temperature rise\?$/, (q) => updateNumericQuestion("p1-th-3#3", q, {
    q: "10 kJ of heat goes into a 0.40 kg block of aluminium. Use c = 900 J/(kg·K). By how much does its temperature rise?"
  }));

/* p1-th-3#4
   major · why · The feedback does not distinguish conductivity from the specific-heat and self-heating distractors.
*/
qfix("p1-th-3", 4, /^Why does a metal railing feel colder than a wooden fence on the same cold morning\?$/, (q) => Object.assign(q, {
    why: "If both surfaces have reached the air temperature, metal still draws heat from your hand faster. Specific heat measures how much the material warms for a heat input. Wood feels warmer because it draws heat more slowly, without producing heat."
  }));

/* p1-th-3#5
   critical · q · (0.20 × 80 + 0.30 × 20)/0.50 = 44 °C.
*/
qfix("p1-th-3", 5, /^0\.20 kg of water at 80 °C is mixed with 0\.30 kg of water at 20 °C in an insulated jug\. What is the final temperature\?$/, (q) => updateNumericQuestion("p1-th-3#5", q, {
    q: "Mix 0.20 kg of water at 80 °C with 0.30 kg of water at 20 °C. Ignore heat taken up by the jug or exchanged with the room. What is the final temperature?"
  }));

/* p1-th-3#6
   critical · q · (45 × 200 + 1674.4 × 20)/(45 + 1674.4) = 24.7109 °C.
*/
qfix("p1-th-3", 6, /^A 0\.10 kg iron nail at 200 °C is dropped into 0\.40 kg of water at 20 °C in an insulated cup\. What is the final temperature\?$/, (q) => updateNumericQuestion("p1-th-3#6", q, {
    q: "A 0.10 kg iron nail at 200 °C is dropped into 0.40 kg of water at 20 °C. Use c_iron = 450 and c_water = 4186 J/(kg·K). Ignore heat taken up by the cup or exchanged with the room. What is the final temperature?"
  }));

/* p1-th-3#7
   major · why · The feedback omits why the sea-air, freezing and self-heating options fail.
*/
qfix("p1-th-3", 7, /^Why do coastal towns have milder winters than places far inland\?$/, (q) => Object.assign(q, {
    why: "Water stores a lot of energy for each degree it warms and gives that energy back as it cools. Sea air need not always be warmer, seawater can freeze, and the sea is releasing energy it already absorbed."
  }));

/* p1-th-3#10
   major · q · (385 × 100 + 4186 × 20)/(385 + 4186) = 26.7381 °C.
*/
qfix("p1-th-3", 10, /^0\.50 kg of copper at 100 °C is dropped into 0\.50 kg of water at 20 °C\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "0.50 kg of copper at 100 °C is dropped into 0.50 kg of water at 20 °C. Ignore heat exchange with the container and room. Which line first goes wrong?"
  }));

/* p1-th-3/card1
   major · rc[1] · Using one value of c over the interval assumes the specific heat stays approximately constant.
*/
rc98("p1-th-3", 1, {
  p: [
    {"t": "eq", "eq": "Q = m c ΔT", "cap": "Nearly constant specific heat c · no phase change"},
    {"t": "tbl", "head": ["Material", "c (J/(kg·K))"], "rows": [["water", "4186"], ["aluminium", "900"], ["iron", "450"], ["copper", "385"]]}
  ]
});

/* p1-th-3/card3
   major · rc[3] · 4186/450 = 9.302.
*/
rc98("p1-th-3", 3, {
  p: [
    {"t": "p", "x": "For the same mass and heat flow, water warms and cools [[more slowly]] than iron: its specific heat is about nine times as high."},
    {"t": "take", "x": "That's why seaside towns have mild winters and cool summers, and why water is used to carry heat in radiators."}
  ]
});

/* p1-th-3/card4
   major · rc[4] · T = (450 × 100 + 2093 × 20)/(450 + 2093) = 34.1565 °C.
*/
rc98("p1-th-3", 4, {
  p: [
    {"t": "p", "x": "In an insulated cup that absorbs negligible heat, the hot object’s heat loss [[equals]] the cold one’s heat gain. Mix 0.50 kg of aluminium at 100 °C with 0.50 kg of water at 20 °C:"},
    {"t": "step", "f": "T = (450 × 100 + 2093 × 20) / (450 + 2093)", "v": "34.2", "u": "°C", "fin": 1}
  ]
});

/* p1-th-4#0
   critical · q · 0.50 × 334 = 167 kJ.
*/
qfix("p1-th-4", 0, /^How much heat melts 0\.50 kg of ice at 0 °C, in kJ\?$/, (q) => updateNumericQuestion("p1-th-4#0", q, {
    q: "At normal air pressure, how much heat melts 0.50 kg of ice already at 0 °C? Use L = 334 kJ/kg and give the answer in kJ."
  }));

/* p1-th-4#1
   critical · q · 0.30 × 2260 = 678 kJ.
*/
qfix("p1-th-4", 1, /^How much heat boils away 0\.30 kg of water already at 100 °C, in kJ\?$/, (q) => updateNumericQuestion("p1-th-4#1", q, {
    q: "At normal air pressure, how much heat boils away 0.30 kg of water already at 100 °C? Use L = 2260 kJ/kg and give the answer in kJ."
  }));

/* p1-th-4#2
   major · why · The feedback omits the room-loss and destruction options.
*/
qfix("p1-th-4", 2, /^While water boils, the heater keeps adding energy but the temperature stays at 100 °C\. Where does the energy go\?$/, (q) => Object.assign(q, {
    why: "The energy transferred into the water separates molecules as liquid becomes vapour. Their average speed stays about the same while the temperature is steady. Heat lost to the room would be a separate transfer, and the energy is conserved."
  }));

/* p1-th-4#3
   critical · q · 0.10 × (334000 + 4186 × 50) = 54330 J.
*/
qfix("p1-th-4", 3, /^How much heat turns 0\.10 kg of ice at 0 °C into water at 50 °C, in kJ\?$/, (q) => updateNumericQuestion("p1-th-4#3", q, {
    q: "How much heat turns 0.10 kg of ice at 0 °C into water at 50 °C? Use L = 334 kJ/kg and c_water = 4186 J/(kg·K). Give the answer in kJ."
  }));

/* p1-th-4#4
   critical · q · The marked 100 °C claim does not hold at a generic unspecified pressure.
   major · why · The feedback omits why the water neither stops boiling nor stays at the same boil-off rate.
*/
qfix("p1-th-4", 4, /^You turn the hob up under a pan of water that's already boiling\. What happens\?$/, (q) => Object.assign(q, {
    q: "At normal air pressure, you turn the hob up under an open pan of pure water that is already boiling. What happens?",
    why: "More power turns more water to steam each second, so boiling continues and the boil-off rate rises. The liquid stays at its boiling temperature, 100 °C at this pressure."
  }));

/* p1-th-4#5
   critical · q · 0.50 × 2260000/1000 = 1130 s.
*/
qfix("p1-th-4", 5, /^A 1000 W kettle has 0\.50 kg of water at 100 °C\. If all its power goes into boiling, how long until it's all boiled away\?$/, (q) => updateNumericQuestion("p1-th-4#5", q, {
    q: "A 1000 W kettle holds 0.50 kg of water boiling at 100 °C. All its power goes into boiling. Use L = 2260 kJ/kg. How long until the water is gone?"
  }));

/* p1-th-4#6
   major · why · L_v = 2260 kJ/kg at the normal boiling point.
*/
qfix("p1-th-4", 6, /^Why does steam at 100 °C burn worse than water at 100 °C\?$/, (q) => Object.assign(q, {
    why: "Both start at 100 °C. What adds energy is condensation: each kilogram releases about 2260 kJ before the resulting liquid cools. Molecular speed and specific heat do not explain that extra heat from the phase change."
  }));

/* p1-th-4#7
   critical · q · 100/334 = 0.299401 kg.
*/
qfix("p1-th-4", 7, /^How much ice at 0 °C can 100 kJ of heat melt\?$/, (q) => updateNumericQuestion("p1-th-4#7", q, {
    q: "How much ice at 0 °C can 100 kJ of heat melt? Use L = 334 kJ/kg."
  }));

/* p1-th-4#9
   major · pairs · The phase-change matches imply temperature is fixed under any conditions.
*/
qfix("p1-th-4", 9, /^Match each term to what it means\.$/, (q) => Object.assign(q, {
    pairs: [["melting", "solid to liquid"], ["boiling", "liquid to gas throughout the liquid"], ["latent heat", "energy per kg for a change of phase"], ["specific heat", "energy per kg per degree of warming"]]
  }));

/* p1-th-4/card0
   major · rc[0] · The quoted boiling temperature depends on atmospheric pressure.
*/
rc98("p1-th-4", 0, {
  p: [
    {"t": "p", "x": "At normal air pressure, a pot of pure water at a rolling boil stays near 100 °C. Turn the hob up and the water boils faster without getting [[hotter]]."},
    {"t": "p", "x": "Where does the extra energy go?"}
  ]
});

/* p1-th-4/card1
   major · rc[1] · The constant-temperature plateau assumes a pure substance at fixed pressure.
*/
rc98("p1-th-4", 1, {
  p: [
    {"t": "p", "x": "As pure ice melts or water boils at fixed pressure, heat goes into changing phase. The temperature stays [[constant]] until the change is done."},
    {"t": "take", "x": "A heating curve has flat steps at the melting and boiling points."}
  ]
});

/* p1-th-5#0
   critical · q · 0.12 × 2.0 × (20 − 0)/0.040 = 120 W.
*/
qfix("p1-th-5", 0, /^A wooden door \(k = 0\.12 W\/\(m·K\)\) is 2\.0 m² and 4\.0 cm thick\. It's 20 °C inside and 0 °C outside\. How much heat flows through it\?$/, (q) => updateNumericQuestion("p1-th-5#0", q, {
    q: "A wooden door (k = 0.12 W/(m·K)) is 2.0 m² and 4.0 cm thick. Its faces are at 20 °C and 0 °C. What is the steady heat-transfer rate through it?"
  }));

/* p1-th-5#1
   major · why · The feedback defines cold as a smaller amount of energy even though total energy also depends on mass.
*/
qfix("p1-th-5", 1, /^Someone leaves the door open on a cold day: "You're letting the cold in!" What's really happening\?$/, (q) => Object.assign(q, {
    why: "Opening the door lets warmer air leave and cooler air enter, transferring energy out of the room. There is no separate flow of cold, the transfer need not balance, and it starts while the door is open."
  }));

/* p1-th-5#2
   major · why · The feedback omits how sunlight delivers energy.
*/
qfix("p1-th-5", 2, /^How does heat from the Sun reach the Earth\?$/, (q) => Object.assign(q, {
    why: "Conduction requires matter in contact, and convection needs a moving fluid. Sunlight carries energy through nearly empty space as electromagnetic radiation and warms Earth when it is absorbed."
  }));

/* p1-th-5#3
   critical · q · 0.60 × 10 × 20/0.20 = 600 W.
*/
qfix("p1-th-5", 3, /^A 10 m² brick wall \(k = 0\.60 W\/\(m·K\)\) is 20 cm thick, with a 20 °C difference across it\. How much heat flows through\?$/, (q) => updateNumericQuestion("p1-th-5#3", q, {
    q: "A 10 m² brick wall (k = 0.60 W/(m·K)) is 20 cm thick, with a 20 °C difference across its faces. What is the steady heat-transfer rate?"
  }));

/* p1-th-5#4
   major · why · The explanation identifies moving air but leaves the distractors unexplained.
*/
qfix("p1-th-5", 4, /^Warm air rises from a radiator and cool air sinks in from the other side of the room\. Which kind of heat transfer is this\?$/, (q) => Object.assign(q, {
    why: "Moving air carries thermal energy, which is convection. Conduction transfers energy through material, radiation uses electromagnetic waves, and evaporation requires a liquid turning to vapour."
  }));

/* p1-th-5#5
   critical · q · 0.04 × 10 × 20/0.10 = 80 W.
*/
qfix("p1-th-5", 5, /^The same 10 m² wall is made of fibreglass \(k = 0\.04 W\/\(m·K\)\), 10 cm thick, with a 20 °C difference\. How much heat flows through\?$/, (q) => updateNumericQuestion("p1-th-5#5", q, {
    q: "A fibreglass wall (k = 0.04 W/(m·K)) is 10 m² and 10 cm thick, with a 20 °C difference across its faces. What is the steady heat-transfer rate?"
  }));

/* p1-th-5#6
   major · why · The feedback omits that insulation works with a warm or cold drink and that the vacuum is not a radiation reflector.
*/
qfix("p1-th-5", 6, /^Why is there a vacuum between the walls of a vacuum flask\?$/, (q) => Object.assign(q, {
    why: "A vacuum leaves almost no matter to conduct or circulate across the gap. It slows heat flow in either direction. Shiny walls reduce radiation, and the insulation works independently of the flask's weight."
  }));

/* p1-th-5#9
   major · pairs · Thermal radiation is not restricted to infrared frequencies.
*/
qfix("p1-th-5", 9, /^Match each term to what it means\.$/, (q) => Object.assign(q, {
    pairs: [["conduction", "energy transferred through material without bulk motion"], ["convection", "carried by a moving fluid"], ["radiation", "electromagnetic waves that can cross empty space"], ["insulation", "slows heat flow, often with trapped still air"]]
  }));

/* p1-th-5/card1
   major · rc[1] · The table calls all thermal radiation infrared while giving sunlight as an example.
*/
rc98("p1-th-5", 1, {
  p: [
    {"t": "tbl", "head": ["Way", "How", "Example"], "rows": [["conduction", "through touching material", "a hot pan handle"], ["convection", "a moving fluid carries it", "warm air rising off a radiator"], ["radiation", "light, including infrared", "sunshine, a campfire"]]},
    {"t": "p", "x": "Thermal radiation travels as electromagnetic waves, even in a vacuum. Heat flows from hot to cold."}
  ]
});

/* p1-th-5/card2
   major · rc[2] · The slab expression assumes steady one-directional conduction and constant conductivity.
*/
rc98("p1-th-5", 2, {
  p: [
    {"t": "eq", "eq": "P = k A ΔT / d", "cap": "Steady conduction through a uniform slab"},
    {"t": "tbl", "head": ["Material", "k (W/(m·K))"], "rows": [["copper", "400"], ["glass", "0.80"], ["brick", "0.60"], ["wood", "0.12"], ["fibreglass", "0.04"]]}
  ]
});

/* p1-th-5/card5
   major · rc[5] · A vacuum flask cannot stop all heat transfer. Radiation persists and heat can conduct through the stopper and supports.
*/
rc98("p1-th-5", 5, {
  p: [
    {"t": "p", "x": "The gap in a vacuum flask cuts conduction and convection between the walls. Shiny walls reduce radiation."},
    {"t": "take", "x": "Heat moves more slowly, so hot drinks [[stay hot]] longer and cold drinks stay cold longer."}
  ]
});

/* p1-tq-1#1
   major · q · 0.30 × 60 × sin 60° = 15.59 N·m.
*/
qfix("p1-tq-1", 1, /^You pull with 60 N, 0\.30 m from the bolt, at 60° to the wrench handle\. What torque do you apply\?$/, (q) => updateNumericQuestion("p1-tq-1#1", q, {
    q: "You pull with 60 N at a point 0.30 m from the bolt, at 60° to the wrench handle. What is the magnitude of the torque about the bolt?"
  }));

/* p1-tq-1#2
   major · why · The explanation does not address the nearer-hinge, hinge-directed and position-independent choices.
*/
qfix("p1-tq-1", 2, /^Where and how should you push a door to open it most easily\?$/, (q) => Object.assign(q, {
    why: "The handle is far from the hinge, and a perpendicular push gives the greatest lever arm at that distance. Moving closer to the hinge shrinks the lever arm. Pushing toward the hinge puts the line of force through it, so the lever arm is zero. The same force can therefore give different torques."
  }));

/* p1-tq-1#4
   major · why · The explanation does not connect the nonzero and force-dependent choices to the zero lever arm.
*/
qfix("p1-tq-1", 4, /^You pull a wrench straight along its handle, away from the bolt\. What torque do you apply\?$/, (q) => Object.assign(q, {
    why: "Pulling straight away puts the line of force through the bolt. The lever arm is zero, so torque is zero for every pull size. Full rF needs a perpendicular pull, and half rF needs a nonzero lever arm half the radius."
  }));

/* p1-tq-1#7
   critical · q · rF sin θ gives 4.00, 5.00, 8.00 and 10.39 N·m.
*/
qfix("p1-tq-1", 7, /^Rank by torque, least first\.$/, (q) => Object.assign(q, {
    q: "Rank by the magnitude of torque about the pivot, least first. Each angle is between the force and the line from the pivot to where it acts."
  }));

/* p1-tq-1#8
   major · q · The sine formula with angles from 0° to 180° gives torque magnitude.
*/
qfix("p1-tq-1", 8, /^Match each angle between r and F to the torque, as a fraction of rF\.$/, (q) => Object.assign(q, {
    q: "Match each angle between r and F to the magnitude of torque about the pivot."
  }));

/* p1-tq-1/card0
   major · rc[0] · The effect of position is illustrated without holding the push direction fixed.
*/
rc98("p1-tq-1", 0, {
  p: [
    {"t": "p", "x": "Push squarely on a door close to its hinges and it [[barely moves]]. Push squarely at the handle with the same force and it swings open."},
    {"t": "p", "x": "Where and in what direction you push matters as much as how hard."}
  ]
});

/* p1-tq-1/card1
   major · rc[1] · The sine formula gives magnitude, so its caption should not imply that the formula gives a signed counterclockwise torque.
*/
rc98("p1-tq-1", 1, {
  p: [
    {"t": "eq", "eq": "τ_{mag} = r F sin θ", "cap": "magnitude · θ is the angle between r and F"},
    {"t": "p", "x": "**Torque** is the turning effect of a force. $r$ sin θ is the **lever arm**: the [[perpendicular]] distance from the pivot to the force's line."}
  ]
});

/* p1-tq-1/card3
   critical · rc[3] · With r pointing from hinges to edge and F pointing back, cos θ = −1 and θ = 180°.
*/
rc98("p1-tq-1", 3, {
  p: [
    {"t": "p", "x": "Start with the door at rest and push its edge straight toward the hinges."},
    {"t": "take", "x": "The force's line passes through the pivot, so the lever arm is zero: no torque, however hard you push."}
  ],
  "g": {"at": 1, "q": "How much does the door turn?", "o": [["Not at all", 1, "The force points back along the radius, so θ = 180° and sin 180° = 0. The force has no lever arm."], ["A little, because you push hard", 0, "Torque needs a lever arm. A force aimed at the pivot can't turn anything."]]}
});

/* p1-tq-1/card4
   major · rc[4] · 80/0.20 = 400 N and 80/0.40 = 200 N.
*/
rc98("p1-tq-1", 4, {
  p: [
    {"t": "p", "x": "For the same force at the same angle, doubling the distance from the pivot [[doubles]] the torque."},
    [{"t": "pc", "l": "0.20 m wrench", "c": "80 N·m bolt", "v": "needs 400 N"}, {"t": "pc", "l": "0.40 m wrench", "c": "same bolt", "v": "needs 200 N"}],
    {"t": "take", "x": "That's why a longer wrench loosens a stuck bolt, and why door handles sit far from the hinges."}
  ]
});

/* p1-tq-2#1
   major · q · 30 × 1.6/40 = 1.20 m.
*/
qfix("p1-tq-2", 1, /^A 30 kg child sits 1\.6 m from the pivot\. Where must a 40 kg child sit to balance\?$/, (q) => updateNumericQuestion("p1-tq-2#1", q, {
    q: "A 30 kg child sits 1.6 m from the pivot of a light seesaw. How far from the pivot must a 40 kg child sit on the other side to balance it?"
  }));

/* p1-tq-2#2
   major · why · The explanation omits why forces need not be equal on both sides of the pivot.
*/
qfix("p1-tq-2", 2, /^What two conditions must hold for an object to stay at rest\?$/, (q) => Object.assign(q, {
    why: "Zero net force prevents linear acceleration and zero net torque prevents angular acceleration. Each alone can leave the other type of acceleration. Equal forces on each side are unnecessary: a smaller weight can balance a larger one when it sits farther from the pivot."
  }));

/* p1-tq-2#5
   major · q · 120 − 40 = 80.0 N.
*/
qfix("p1-tq-2", 5, /^Same beam \(6\.0 m, 120 N load 2\.0 m from the left, right support 40 N\)\. What force does the left support provide\?$/, (q) => updateNumericQuestion("p1-tq-2#5", q, {
    q: "A light 6.0 m beam has a 120 N load 2.0 m from the left support. The right support pushes up with 40 N. What force does the left support provide?"
  }));

/* p1-tq-2#6
   major · why · The explanation omits explicitly why a real support, the centre and the heaviest load are only optional choices.
*/
qfix("p1-tq-2", 6, /^Solving for the forces on a resting beam, which point should you take torques about\?$/, (q) => Object.assign(q, {
    why: "A beam in static equilibrium has zero net torque about any point. The centre, a support and the position of the heaviest load can all work. Choose a point on an unknown force's line of action to drop that unknown from the torque equation."
  }));

/* p1-tq-2#9
   major · q · 40 × 9.8 × 1.5 = 588 N·m and 30 × 9.8 × 1.5 = 441 N·m.
*/
qfix("p1-tq-2", 9, /^A 40 kg child sits 1\.5 m left of the pivot and a 30 kg child 1\.5 m right\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A 40 kg child sits 1.5 m left of the pivot of a light seesaw, and a 30 kg child sits 1.5 m right. Use g = 9.8 m/s². Which line first goes wrong?"
  }));

/* p1-tq-2/card3
   major · rc[3] · The Guess's correct feedback uses zero rotation alone to justify zero torque about every point.
*/
rc98("p1-tq-2", 3, {
  p: [
    {"t": "p", "x": "For an object at rest, the net torque is zero about every point, not just the real pivot."},
    {"t": "take", "x": "So choose the point that makes the maths easiest: usually where an unknown force acts, so its torque is zero."}
  ],
  "g": {"at": 1, "q": "Must you take torques about the real support?", "o": [["No: any point works", 1, "In static equilibrium, both net force and net torque are zero. You can take torques about any point."], ["Yes: only the support counts", 0, "Any point works for an object in equilibrium. Picking a clever one removes unknowns."]]}
});

/* p1-tq-2/card5
   major · rc[5] · A uniform object's centre of gravity is not necessarily its geometric middle, while the example only needs a uniform plank in near-uniform gravity.
*/
rc98("p1-tq-2", 5, {
  p: [
    {"t": "p", "x": "Near Earth's surface, the weight of a uniform plank acts at its midpoint, its **centre of gravity**."},
    {"t": "take", "x": "The support nearer the person carries [[more]] of the load: 539 N against 245 N."}
  ]
});

/* p1-tq-3#1
   major · q · 0.20 × 30 = 6.00 N·m.
*/
qfix("p1-tq-3", 1, /^A grinding wheel with I = 0\.20 kg·m² must reach α = 30 rad\/s²\. What net torque does its motor need\?$/, (q) => updateNumericQuestion("p1-tq-3#1", q, {
    q: "A grinding wheel with I = 0.20 kg·m² must have an angular acceleration of 30 rad/s². What net torque must act on it?"
  }));

/* p1-tq-3#2
   major · q · 1.0 × 9.8/(1.0 + 2.0/2) = 4.90 m/s².
*/
qfix("p1-tq-3", 2, /^A 1\.0 kg block hangs from a string wound round a 2\.0 kg solid-disk pulley on a fixed axle\. What is the block's acceleration\?$/, (q) => updateNumericQuestion("p1-tq-3#2", q, {
    q: "A 1.0 kg block hangs from a light cord wound around the rim of a uniform 2.0 kg disk on a frictionless fixed axle. The cord unwinds without slipping. Use g = 9.8 m/s². What is the block's acceleration?"
  }));

/* p1-tq-3#3
   major · q · T = m(g − a) = 1.0 × (9.8 − 4.9) = 4.90 N.
   major · why · 1.0 × (9.8 − 4.9) = 4.90 N.
*/
qfix("p1-tq-3", 3, /^Same setup \(1\.0 kg block, 2\.0 kg disk pulley, a = 4\.9 m\/s²\)\. What is the string tension\?$/, (q) => updateNumericQuestion("p1-tq-3#3", q, {
    q: "A 1.0 kg block hangs from a light cord wound around a pulley and accelerates downward at 4.9 m/s². Use g = 9.8 m/s². What is the cord tension?",
    why: "Weight is 1.0 × 9.8 = 9.8 N downward. The net force is 1.0 × 4.9 = 4.9 N downward, so the upward tension is 9.8 − 4.9 = 4.9 N."
  }));

/* p1-tq-3#4
   major · q · Ruling out zero tension assumes a taut light cord drives the pulley without slipping or axle friction.
   major · why · The feedback does not distinguish the equal and greater tension distractors.
*/
qfix("p1-tq-3", 4, /^A block hangs from a string wound round a heavy pulley and accelerates downward\. The string tension is…$/, (q) => Object.assign(q, {
    q: "A block accelerates downward while a taut light cord unwinds without slipping from a massive pulley on a frictionless axle. The cord tension is…",
    why: "The block accelerates downward, so mg − T > 0. Equal tension would give zero acceleration, and greater tension would accelerate the block upward. The pulley spins up because the tension applies a nonzero torque."
  }));

/* p1-tq-3#5
   major · q · A massless pulley does not ensure free fall if an axle or other load resists rotation.
   major · why · The explanation omits which forces or inertia would be needed for each alternative.
*/
qfix("p1-tq-3", 5, /^If the pulley in a single-block setup had no mass, what would the block's acceleration be\?$/, (q) => Object.assign(q, {
    q: "A single block hangs from a light cord that unwinds without slipping from a pulley on a frictionless fixed axle. In the limit of zero pulley inertia, what is the block's downward acceleration?",
    why: "With zero pulley inertia and no axle friction, the pulley requires zero torque, so the cord tension tends to zero and the block accelerates at g. A nonzero upward tension could slow or stop the block. Reaching 2g would require an additional downward force."
  }));

/* p1-tq-3#6
   critical · q · a = g/[1 + ½(R/r)²]. With r = R, a = 6.533 m/s²; with r = R/4, a = 1.089 m/s².
   major · why · 2 × 9.8/3 = 6.533 m/s².
*/
qfix("p1-tq-3", 6, /^A yo-yo, modelled as a solid disk, falls as its string unwinds from a fixed hand\. What is its acceleration\?$/, (q) => updateNumericQuestion("p1-tq-3#6", q, {
    q: "A uniform solid disk falls while a light string unwinds without slipping from its outer rim. One end of the string is held still. Use g = 9.8 m/s². What is the disk's downward acceleration?",
    why: "The string unwinds at the rim, so α = a/R. Its tension gives TR = (½MR²)(a/R), or T = ½Ma. Combining with Mg − T = Ma gives a = 2g/3 = 6.53 m/s²."
  }));

/* p1-tq-3#7
   major · q · mg/(m + M/2) gives 2.45, 4.90, 6.533 and 7.84 m/s².
*/
qfix("p1-tq-3", 7, /^A block of mass m hangs from a disk pulley of mass M\. Rank by the block's acceleration, smallest first\.$/, (q) => Object.assign(q, {
    q: "A block of mass m hangs from a light cord wound around the rim of a uniform disk of mass M. The axle is frictionless and the cord unwinds without slipping. Rank the block accelerations, smallest first."
  }));

/* p1-tq-3#8
   major · why · The explanation claims every straight-line law has a rotational twin without stating the fixed-axis model.
*/
qfix("p1-tq-3", 8, /^Match each straight-line quantity to its rotational twin\.$/, (q) => Object.assign(q, {
    why: "For a rigid body turning about a fixed axis with constant inertia, net torque changes angular velocity as net force changes linear velocity. Moment of inertia plays the role of mass, and angular acceleration plays the role of linear acceleration."
  }));

/* p1-tq-3#9
   major · q · a = 2.0 × 9.8/(2.0 + 4.0/2) = 4.90 m/s²; T = 9.80 N.
*/
qfix("p1-tq-3", 9, /^A 2\.0 kg block hangs from a string wound round a 4\.0 kg disk pulley\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A 2.0 kg block hangs from a light cord wound around the rim of a uniform 4.0 kg disk pulley. The axle is frictionless and the cord unwinds without slipping. Use g = 9.8 m/s². Which line first goes wrong?"
  }));

/* p1-tq-3/card2
   major · rc[2] · 2.0/0.50 = 4.00 rad/s².
*/
rc98("p1-tq-3", 2, {
  p: [
    {"t": "p", "x": "A net torque of 2.0 N·m acts on a wheel with I = 0.50 kg·m²:"},
    {"t": "step", "f": "α = 2.0 / 0.50", "v": "4.0", "u": "rad/s²", "fin": 1}
  ]
});

/* p1-tq-3/card3
   major · rc[3] · 2.0 × 9.8/(2.0 + 2.0) = 4.90 m/s² and ½ × 4.0 × 4.9 = 9.80 N.
*/
rc98("p1-tq-3", 3, {
  p: [
    {"t": "p", "x": "A 2.0 kg block hangs from a light cord wound around the rim of a uniform 4.0 kg disk. The axle is frictionless and the cord unwinds without slipping. Block: $mg − T = ma$. Disk: $TR = ½MR^2(a/R)$, so $T = ½Ma$."},
    {"t": "step", "f": "a = 2.0 × 9.8 / (2.0 + 2.0)", "v": "4.9", "u": "m/s²"},
    {"t": "step", "f": "T = ½ × 4.0 × 4.9", "v": "9.8", "u": "N", "fin": 1}
  ]
});

/* p1-tq-3/card5
   critical · rc[5] · a = g/[1 + ½(R/r)²]. With winding radius r = disk radius R, a = 6.533 m/s². At r = R/4, a = 1.089 m/s².
*/
rc98("p1-tq-3", 5, {
  p: [
    {"t": "p", "x": "A solid disk falls while a light string unwinds without slipping from its outer rim. With the string's end held still, the acceleration is $a = g / (1 + ½)$."},
    {"t": "vt", "l": "string wound at the disk's rim", "v": "a = 6.53", "u": "m/s²"},
    {"t": "take", "x": "Two-thirds of free fall: some of the lost potential energy spins up the disk. A smaller winding radius would give a smaller acceleration."}
  ]
});

/* p1-tq-4#1
   major · q · 3.5 × 2.0/1.4 = 5.00 rad/s.
*/
qfix("p1-tq-4", 1, /^A skater spins at 2\.0 rad\/s with I = 3\.5 kg·m², then pulls in her arms so I = 1\.4 kg·m²\. What is her new angular speed\?$/, (q) => updateNumericQuestion("p1-tq-4#1", q, {
    q: "A skater spins at 2.0 rad/s with I = 3.5 kg·m², then pulls in her arms so I = 1.4 kg·m². External torque about the spin axis is negligible. What is her new angular speed?"
  }));

/* p1-tq-4#2
   major · why · The feedback does not distinguish internal arm forces from external torque or cover the ice and increasing-angular-momentum choices.
*/
qfix("p1-tq-4", 2, /^Why does a spinning skater speed up when she pulls in her arms\?$/, (q) => Object.assign(q, {
    why: "External torque about her spin axis is negligible, so the ice gives essentially no angular impulse. Forces between her arms and torso are internal, so they leave the skater's total angular momentum fixed. Pulling her arms inward reduces I, which increases ω."
  }));

/* p1-tq-4#3
   major · q · The energy change uses fixed angular momentum about the spin axis.
   major · why · The explanation leaves the possible misconception that fixed angular momentum means fixed kinetic energy implicit.
*/
qfix("p1-tq-4", 3, /^A spinning skater pulls her arms in\. What happens to her rotational kinetic energy\?$/, (q) => Object.assign(q, {
    q: "A spinning skater pulls her arms in. External torque about the spin axis is negligible. What happens to her rotational kinetic energy?",
    why: "With negligible external torque, L stays fixed. Pulling the arms in reduces I, so KE = L²/(2I) increases. Her muscles do work during the pull. Holding L fixed by itself does not hold rotational energy fixed."
  }));

/* p1-tq-4#4
   major · q · 12 × 3.0/4.0 = 9.00 rad/s.
*/
qfix("p1-tq-4", 4, /^A diver leaves the board spinning at 3\.0 rad\/s with I = 12 kg·m², then tucks to I = 4\.0 kg·m²\. How fast does she spin now\?$/, (q) => updateNumericQuestion("p1-tq-4#4", q, {
    q: "A diver leaves the board spinning at 3.0 rad/s with I = 12 kg·m², then tucks to I = 4.0 kg·m². Neglect external torque about the spin axis. How fast does she spin now?"
  }));

/* p1-tq-4#5
   major · why · The explanation omits the net qualifier and how zero-torque force directions fail to change angular momentum.
*/
qfix("p1-tq-4", 5, /^What can change an object's angular momentum\?$/, (q) => Object.assign(q, {
    why: "A net external torque changes angular momentum. A shape change can change I and ω while leaving L unchanged, and an outside force whose line of action intersects the spin axis gives zero torque about that axis."
  }));

/* p1-tq-4#6
   critical · q · The child's initial L is 0 and the combined I is 200 + 50 × 2.0² = 400 kg·m². Thus ω = 200/400 = 0.500 rad/s.
*/
qfix("p1-tq-4", 6, /^A merry-go-round with I = 200 kg·m² turns at 1\.0 rad\/s\. A 50 kg child, at rest beforehand, jumps on at its edge, 2\.0 m from the centre\. What is the new angular speed\?$/, (q) => updateNumericQuestion("p1-tq-4#6", q, {
    q: "A merry-go-round with I = 200 kg·m² turns at 1.0 rad/s. A 50 kg child jumps onto its edge 2.0 m from the axis with no tangential velocity at contact and stays at that radius. Neglect external torque about the axis and model the child as a point mass. What is the new angular speed?"
  }));

/* p1-tq-4#8
   major · pairs · Products of force or torque and time give impulses only for constant or time-averaged values.
   major · why · The explanation omits the fixed-axis and average-force conditions.
*/
qfix("p1-tq-4", 8, /^Match each straight-line idea to its rotational twin\.$/, (q) => Object.assign(q, {
    pairs: [["momentum p", "angular momentum L"], ["mv", "Iω about a fixed axis"], ["net force changes p", "net torque changes L"], ["impulse F_avg Δt", "angular impulse τ_avg Δt"]],
    why: "For rotation about a fixed axis, Iω is the angular counterpart of mv. Net torque changes angular momentum as net force changes momentum. Over a time interval, multiply the average net torque or force by the elapsed time to get the corresponding impulse."
  }));

/* p1-tq-4/card1
   major · rc[1] · L = Iω describes the angular-momentum component about the chosen spin axis rather than an arbitrary three-dimensional vector.
*/
rc98("p1-tq-4", 1, {
  p: [
    {"t": "eq", "eq": "L = I ω", "cap": "component along the spin axis · kg·m²/s"},
    {"t": "p", "x": "Angular momentum about the spin axis stays constant when there is no net outside [[torque]] about that axis."}
  ]
});

/* p1-tq-4/card3
   major · rc[3] · The rotation can involve internal torques, so the Guess must specify an outside torque about the spin axis.
*/
rc98("p1-tq-4", 3, {
  p: [
    {"t": "p", "x": "The ice exerts negligible torque about her spin axis."},
    {"t": "take", "x": "Pulling the arms in changes how her mass is spread, not her angular momentum."}
  ],
  "g": {"at": 1, "q": "Does she need an outside torque about her spin axis to spin faster?", "o": [["No: L is conserved, and I got smaller", 1, "With L fixed, a smaller I must mean a bigger ω."], ["Yes: something must push her round", 0, "A net outside torque would change L about the axis. Here L stays almost constant while I gets smaller."]]}
});

/* p1-tq-4/card5
   major · rc[5] · Opening up increases a diver's inertia and slows rotation but does not stop it with negligible external torque.
*/
rc98("p1-tq-4", 5, {
  p: [
    [{"t": "pc", "l": "A diver", "c": "tucks to spin faster, opens to slow", "v": "I down, ω up"}, {"t": "pc", "l": "A collapsing star core", "c": "shrinks to city size", "v": "can spin hundreds of times a second"}],
    {"t": "take", "x": "With little outside torque, a change in moment of inertia changes the spin rate."}
  ]
});

/* p1-vec-1#0
   major · why · 90×1000/3600=25.00 m/s. 90×3.6=324.0; 90/60=1.500 km/min; 90×1000=9.000×10⁴ m/h.
*/
qfix("p1-vec-1", 0, /^A car drives at 90 km\/h\. What is that in m\/s\?$/, (q) => Object.assign(q, {
    why: "Divide by 3.6: 90 km/h = 90 × 1000 m / 3600 s = 25.0 m/s. 324 multiplies by 3.6 instead. Dividing by 60 gives 1.50 km/min, so neither unit is right yet. 90 000 converts kilometres to metres and leaves hours unchanged."
  }));

/* p1-vec-1/card1
   major · rc[1] · The card claims every unit can be derived from length, mass and time, though other SI base quantities have independent units.
*/
rc98("p1-vec-1", 1, {
  p: [
    {"t": "p", "x": "Science uses one system, **SI**. Physics 1 needs three of its base units:"},
    {"t": "tbl", "head": ["Quantity", "Unit", "Symbol"], "rows": [["length", "metre", "m"], ["mass", "kilogram", "kg"], ["time", "second", "s"]]},
    {"t": "p", "x": "Units for quantities such as speed and force are [[built from]] these. A newton is $1 kg·m/s^2$, the net force that accelerates 1 kg by 1 m/s every second."}
  ]
});

/* p1-vec-2#0
   major · why · 8000 = 8×10³ m; round(log10(8000)) = 4.
*/
qfix("p1-vec-2", 0, /^What is the order of magnitude of 8000 m\?$/, (q) => Object.assign(q, {
    why: "8000 m = 8 × 10³ m, closest to 10⁴ m. The leading 8 is a multiplier, so 10⁸ is far too large. 10⁵ m is already 100 000 m, over ten times the original length."
  }));

/* p1-vec-2#2
   major · why · (70 beats/60 s) × 86 400 s = 100 800 beats; 70×60=4200 and 70×24=1680.
*/
qfix("p1-vec-2", 2, /^A resting heart beats 70 times a minute\. How many beats is that in one day\?$/, (q) => Object.assign(q, {
    why: "Multiply the rate by the time. There are 24 × 60 = 1440 minutes in a day, so 70 beats/min × 1440 min = 100 800 beats. 4200 counts only one hour, and 1680 misses the 60 minutes in each hour."
  }));

/* p1-vec-2/card3
   major · rc[3] · The card incorrectly extends the three mechanical base dimensions to every physical quantity.
*/
rc98("p1-vec-2", 3, {
  p: [
    {"t": "vars", "lab": "Base dimensions used in mechanics", "vars": [["L", "length (m)"], ["M", "mass (kg)"], ["T", "time (s)"]]},
    {"t": "p", "x": "Speed is length per time, $L/T$. Acceleration is speed per time, $L/T^2$."},
    {"t": "p", "x": "Both sides of a correct equation must have [[the same]] dimensions."},
    {"t": "eq", "eq": "[x] = L", "cap": "so every term in a formula for x must be a length"}
  ]
});

/* p1-vec-3#2
   major · why · 25 sin40°=16.06969 m/s; 25 cos40°=19.15111 m/s; hypot(19.2,16.1)=25.05693 m/s.
*/
qfix("p1-vec-3", 2, /^Same kick: 25\.0 m\/s at 40\.0° above the horizontal\. What is the vertical component\?$/, (q) => Object.assign(q, {
    why: "The vertical component is vᵧ = 25.0 sin 40.0° = 16.1 m/s. Cosine gives the horizontal component, 19.2 m/s. Recombining the unrounded components gives the original speed of 25.0 m/s."
  }));

/* p1-vec-3#3
   major · why · 8 cos210°=−6.928 N; 8 sin210°=−4.000 N.
*/
qfix("p1-vec-3", 3, /^A force of 8\.0 N points at 210° \(counterclockwise from \+x\)\. What are the signs of its components\?$/, (q) => Object.assign(q, {
    why: "210° is between 180° and 270°, so the force points left and down. Both components are negative. (+, +) points right and up, (−, +) points left and up, and (+, −) points right and down."
  }));

/* p1-vec-3#8
   major · why · The supplied quadrant intervals omit that a component is zero on an axis.
*/
qfix("p1-vec-3", 8, /^Match each direction to the signs of its components \(x, y\)\.$/, (q) => Object.assign(q, {
    why: "Inside the first quadrant, both components are positive. Moving counterclockwise, the next quadrants give (−, +), then (−, −), then (+, −). On an axis, the component perpendicular to that axis is zero."
  }));

/* p1-vec-3/card2
   major · rc[2] · Aₓ = Aᵧ = 0 gives √(0² + 0²) = 0.
*/
rc98("p1-vec-3", 2, {
  p: [
    {"t": "p", "x": "Draw a vector as an arrow: its length is the **magnitude**, the way it points is the direction."},
    {"t": "vars", "lab": "First, the symbols", "vars": [["A", "magnitude of vector A (zero or positive)"], ["θ", "angle from the +x axis, counterclockwise"]]},
    {"t": "p", "x": "So 90° points along +y, 180° along −x, 270° along −y."}
  ]
});

/* p1-vec-3/card3
   major · rc[3] · The card claims every vector needs only x and y components.
*/
rc98("p1-vec-3", 3, {
  p: [
    {"t": "p", "x": "In the x–y plane, a vector has an x part and a y part. These are its **components**."},
    {"t": "p", "x": "The component along the side [[next to]] the angle uses cosine."},
    {"t": "eq", "eq": "A_x = A cos θ", "cap": "θ measured from the +x axis"},
    {"t": "eq", "eq": "A_y = A sin θ", "cap": "same θ"}
  ]
});

/* p1-vec-3/card6
   major · rc[6] · For (−6, 8), atan(8/−6) = −53.13°, but atan2(8,−6) = 126.9°.
*/
rc98("p1-vec-3", 6, {
  p: [
    {"t": "eq", "eq": "A = √{A_x^2 + A_y^2}", "cap": "Pythagoras: the components are at right angles"},
    {"t": "vt", "l": "A_x = 3.0, A_y = 4.0", "v": "A = 5.0", "u": ""},
    {"t": "p", "x": "For $A_x ≠ 0$, start with $tan^{-1}(A_y/A_x)$. If $A_x$ is [[negative]], add 180°. For a counterclockwise angle, add 360° to any negative result. If $A_x = 0$, the direction is along the y axis unless the vector is zero."}
  ]
});

/* p1-wav-1#1
   major · ans · The stadium pattern propagates while individual fans supply the energy to stand up.
   major · why · The stadium analogy identifies a pattern, but its feedback does not separate local fan motion and the propagation of energy in physical waves.
*/
qfix("p1-wav-1", 1, /^In a stadium wave, what actually travels round the stadium\?$/, (q) => Object.assign(q, {
    ans: "The pattern of fans standing up and sitting down",
    why: "The fans stand and sit in their own places, so neither the fans nor a stream of air travels round the stadium. The pattern goes round. In a physical wave, such as one on a rope, that moving disturbance carries energy."
  }));

/* p1-wav-1#3
   major · why · The feedback leaves the transverse, flow and particle-stream options implicit.
*/
qfix("p1-wav-1", 3, /^What kind of wave is sound in air\?$/, (q) => Object.assign(q, {
    why: "In air, sound travels as compressions and expansions. Each parcel oscillates along the direction of travel, while a transverse wave would move it across that direction. No steady air flow or stream of particles from the source is required."
  }));

/* p1-wav-1#5
   major · why · v = fλ. At fixed v, λ₂/λ₁ = f₁/f₂ = 1/2.
*/
qfix("p1-wav-1", 5, /^A sound's frequency is doubled, in the same air\. What happens to its wavelength\?$/, (q) => Object.assign(q, {
    why: "In the same air, the wave speed stays fixed. Doubling frequency gives half the wavelength. Keeping the wavelength would require twice the speed, and doubling it would require four times the speed."
  }));

/* p1-wav-1#8
   major · pairs · Amplitude is the maximum displacement, but the current match can describe any momentary displacement.
*/
qfix("p1-wav-1", 8, /^Match each word to what it means\.$/, (q) => Object.assign(q, {
    pairs: [["wavelength", "the distance from crest to crest"], ["frequency", "crests passing per second"], ["wave speed", "how fast a crest travels"], ["amplitude", "the largest displacement from rest"]]
  }));

/* p1-wav-1/card0
   major · rc[0] · The card states that a wave never moves the medium, even though particles oscillate and some waves can cause net drift.
*/
rc98("p1-wav-1", 0, {
  p: [
    {"t": "p", "x": "In a stadium wave, each fan just stands up and sits down. Nobody walks anywhere, yet the wave races round the whole stadium."},
    {"t": "take", "x": "A wave can carry energy onward while the medium [[oscillates locally]], as when a pulse passes along a rope."}
  ]
});

/* p1-wav-1/card4
   major · rc[4] · The speed of sound depends on air temperature, and the exact same-speed statement applies to the simplified linear model.
*/
rc98("p1-wav-1", 4, {
  p: [
    {"t": "p", "x": "A speaker plays a note, then a note at twice the frequency. In air at about 20°C, sound travels at about 343 m/s."},
    {"t": "take", "x": "The medium sets the speed; the source sets the frequency. So λ = v/f halves."}
  ],
  "g": {"at": 1, "q": "What changes for the higher note?", "o": [["Its wavelength halves", 1, "Same air, same speed: double f means half λ."], ["It travels twice as fast", 0, "In this model, both notes travel at the same speed through the same air."]]}
});

/* p1-wav-2#1
   major · why · √4 = 2.
*/
qfix("p1-wav-2", 1, /^The tension in a string is made 4 times bigger\. What happens to the wave speed\?$/, (q) => Object.assign(q, {
    why: "At fixed mass per metre, speed grows as the square root of tension. Four times the tension gives twice the speed. Four times would use a linear rule, half would invert the ratio, and no change would ignore tension."
  }));

/* p1-wav-2#2
   major · q · The unchanged wave speed requires the string tension to stay fixed.
   major · why · The feedback does not address the speed-change distractors.
*/
qfix("p1-wav-2", 2, /^On the same string, a wave with twice the frequency is sent along\. What happens\?$/, (q) => Object.assign(q, {
    q: "A second wave travels along the same string at unchanged tension. Its frequency is twice the first wave's. How do its speed and wavelength compare?",
    why: "The unchanged tension and mass per metre fix the speed, so it can neither double nor halve. At that fixed speed a wave with twice the frequency has half the wavelength."
  }));

/* p1-wav-2#4
   major · why · 0.030 + 0.030 = 0.060 m.
*/
qfix("p1-wav-2", 4, /^Two waves, each 3\.0 cm in amplitude, meet crest to crest\. How big is the combined crest\?$/, (q) => Object.assign(q, {
    why: "Both crests push the medium up, so their displacements add to 6.0 cm. 3.0 cm counts only one crest, 0 cm would need an equal trough, and 9.0 cm would take three of these crests."
  }));

/* p1-wav-2#6
   major · why · The feedback omits why louder playback, blocking all air and reducing speed do not give active cancellation.
*/
qfix("p1-wav-2", 6, /^How do noise-cancelling headphones work\?$/, (q) => Object.assign(q, {
    why: "The headphones make a pressure wave that opposes the noise at the ear. A louder copy of the same wave would reinforce it. Sealing around the ear can block some sound, but the active effect comes from adding opposing waves, which travel at the usual speed."
  }));

/* p1-wav-2#11
   major · why · 1/√4 = 0.5.
*/
qfix("p1-wav-2", 11, /^A string is swapped for one with 4 times the mass per metre, at the same tension\. What happens to the wave speed\?$/, (q) => Object.assign(q, {
    why: "At the same tension, v is inversely proportional to √μ. Four times μ halves v. Doubling uses a direct square root, a quarter uses a direct inverse, and no change ignores μ."
  }));

/* p1-wav-2/card1
   major · rc[1] · √(100/0.010) = 100.0 m/s.
*/
rc98("p1-wav-2", 1, {
  p: [
    {"t": "eq", "eq": "v = √{F / μ}", "cap": "small transverse waves · taut, uniform string"},
    {"t": "step", "f": "F = 100 N, μ = 0.010 kg/m: √(100/0.010)", "v": "100", "u": "m/s", "fin": 1}
  ]
});

/* p1-wav-2/card3
   major · rc[3] · A crest and trough cancel completely only if their displacements have equal magnitude.
*/
rc98("p1-wav-2", 3, {
  p: [
    {"t": "p", "x": "In a linear medium, overlapping displacements add. Two crests reinforce: [[constructive]] interference. A crest and a trough of equal size cancel: destructive interference."},
    {"t": "tbl", "head": ["Two waves, amplitude A", "Combined"], "rows": [["in step (0°)", "2A"], ["opposite (180°)", "0"]]}
  ]
});

/* p1-wav-2/card4
   major · rc[4] · Unchanged pulses after overlap require linear propagation.
*/
rc98("p1-wav-2", 4, {
  p: [
    {"t": "p", "x": "Noise-cancelling headphones listen to the noise and play the [[opposite]] wave, so the two cancel at your ear."},
    {"t": "take", "x": "In a linear medium, pulses overlap and then carry on without changing each other."}
  ]
});

/* p1-wav-3#0
   critical · q · Fixed–fixed: f₁ = 320/(2 × 0.80) = 200 Hz. Fixed–free: f₁ = 320/(4 × 0.80) = 100 Hz.
*/
qfix("p1-wav-3", 0, /^A string 0\.80 m long carries waves at 320 m\/s\. What is its fundamental frequency\?$/, (q) => updateNumericQuestion("p1-wav-3#0", q, {
    q: "A string fixed at both ends is 0.80 m long and carries waves at 320 m/s. What is its fundamental frequency?"
  }));

/* p1-wav-3#2
   major · why · The feedback omits why one and two wavelengths skip neighbouring nodes.
*/
qfix("p1-wav-3", 2, /^In a standing wave, how far apart are neighbouring nodes\?$/, (q) => Object.assign(q, {
    why: "A node and the next antinode are a quarter wavelength apart. The next node is another quarter wavelength away, for half a wavelength total. One or two wavelengths would skip closer nodes."
  }));

/* p1-wav-3#4
   major · q · 343/(4 × 0.25) = 343 Hz.
*/
qfix("p1-wav-3", 4, /^A pipe 0\.25 m long is closed at one end\. What is its lowest frequency\? \(Sound: 343 m\/s\.\)$/, (q) => updateNumericQuestion("p1-wav-3#4", q, {
    q: "A pipe 0.25 m long is closed at one end and open at the other. Sound travels at 343 m/s. Ignore end effects. What is its lowest frequency?"
  }));

/* p1-wav-3#5
   major · q · Odd-only harmonics assume an ideal pipe with one open end and one closed end.
   major · why · The feedback does not explain why even modes fail or why the fundamental is not the only mode.
*/
qfix("p1-wav-3", 5, /^Which harmonics can a pipe closed at one end play\?$/, (q) => Object.assign(q, {
    q: "Which harmonics can an ideal pipe with one closed end and one open end play?",
    why: "A displacement node must be at the closed end and an antinode at the open end. Only odd counts of quarter wavelengths fit. Even counts would put a node at both ends, and counts of 3, 5 and higher give modes beyond the fundamental."
  }));

/* p1-wav-3#6
   major · why · The feedback omits the same-pitch predictions and does not distinguish pitch from loudness.
*/
qfix("p1-wav-3", 6, /^A guitarist presses a string against a fret, shortening the vibrating part\. What happens to the note\?$/, (q) => Object.assign(q, {
    why: "With wave speed approximately fixed, shortening the vibrating length raises f = v/(2L). A lower or unchanged pitch would not follow that length change. Loudness depends on how strongly the string vibrates, separately from pitch."
  }));

/* p1-wav-3#7
   critical · q · Fixed–fixed: 286/(2 × 330) = 0.4333 m. Fixed–free: 286/(4 × 330) = 0.2167 m.
*/
qfix("p1-wav-3", 7, /^Waves travel at 286 m\/s on a string\. How long should it be for a fundamental of 330 Hz\?$/, (q) => updateNumericQuestion("p1-wav-3#7", q, {
    q: "Waves travel at 286 m/s on a string fixed at both ends. How long should it be for a fundamental frequency of 330 Hz?"
  }));

/* p1-wav-3#9
   major · q · The open and closed pipe boundary conditions are reversed for pressure waves, so the prompt must identify the displacement picture.
   major · why · The explanation does not say whether the node and antinode describe air motion or pressure.
*/
qfix("p1-wav-3", 9, /^Match each part of a standing wave to what's there\.$/, (q) => Object.assign(q, {
    q: "Match each part of a standing displacement wave to its description.",
    why: "The fixed string end and the closed pipe end have zero displacement, so they are displacement nodes. Near the open end of an ideal pipe, air moves the most: a displacement antinode."
  }));

/* p1-wav-3/card3
   major · rc[3] · A pluck need not excite every harmonic, for example when it lands on that mode's node.
*/
rc98("p1-wav-3", 3, {
  p: [
    {"t": "tbl", "head": ["Harmonic", "Half-waves on the string", "Frequency"], "rows": [["n = 1 (fundamental)", "1", "220 Hz"], ["n = 2", "2", "440 Hz"], ["n = 3", "3", "660 Hz"]]},
    {"t": "take", "x": "A plucked string can sound [[several]] harmonics at once. Their mix helps give an instrument its sound."}
  ]
});

/* p1-wav-3/card4
   major · rc[4] · The pipe node and antinode are for air displacement, and the quarter-wave expression applies to the fundamental.
*/
rc98("p1-wav-3", 4, {
  p: [
    {"t": "p", "x": "For air displacement in an ideal pipe, an open end is an antinode and a closed end is a node."},
    {"t": "take", "x": "One closed end: f = nv/4L for odd n. Both ends open: f = nv/2L. For the lowest note, use n = 1."}
  ],
  "g": {"at": 1, "q": "Which plays the lower note?", "o": [["The closed pipe", 1, "Only a quarter-wavelength fits, so its wavelength is twice as long: an octave lower."], ["The open pipe", 0, "The open pipe fits half a wavelength. The closed pipe fits only a quarter, so its wavelength is longer and its note lower."]]}
});

/* p1-wav-4#1
   major · why · Area ratio = (2r/r)² = 4; intensity ratio = 1/4.
*/
qfix("p1-wav-4", 1, /^You move twice as far from a small sound source\. What happens to the intensity\?$/, (q) => Object.assign(q, {
    why: "In open space the same power spreads over four times the area at twice the distance. Half the intensity would use a linear distance rule, an eighth would use a cube rule, and unchanged intensity would ignore spreading."
  }));

/* p1-wav-4#3
   major · why · 10² = 100; 80/60 = 1.333; 10 log₁₀2 = 3.010 dB.
*/
qfix("p1-wav-4", 3, /^How does an 80 dB sound compare with a 60 dB sound\?$/, (q) => Object.assign(q, {
    why: "The levels differ by 20 dB, so the intensity ratio is 10^(20/10) = 100. The answer is neither the difference 20 nor the ratio 80/60. Doubling intensity would add only about 3 dB."
  }));

/* p1-wav-4#4
   critical · q · For additive intensities, β = 60 + 10 log₁₀2 = 63.01 dB.
*/
qfix("p1-wav-4", 4, /^One machine makes 60 dB\. What level do two identical machines make together\?$/, (q) => updateNumericQuestion("p1-wav-4#4", q, {
    q: "Two independent machines each produce 60 dB at the same measurement point when running alone. What level do they produce there together?"
  }));

/* p1-wav-4#5
   critical · q · 90 + 10 log₁₀(2.0/4.0)² = 83.98 dB.
*/
qfix("p1-wav-4", 5, /^A siren measures 90 dB at 2\.0 m\. What level would you measure at 4\.0 m\?$/, (q) => updateNumericQuestion("p1-wav-4#5", q, {
    q: "A small siren reads 90 dB at 2.0 m in open space. Assume inverse-square spreading with negligible absorption. What level would you measure along the same direction at 4.0 m?"
  }));

/* p1-wav-4#6
   major · ans · Zero dB on this scale denotes a fixed reference, and individual hearing thresholds vary.
   major · why · The feedback omits microphone sensitivity and the distinction between frequency and intensity.
*/
qfix("p1-wav-4", 6, /^What does 0 dB mean\?$/, (q) => Object.assign(q, {
    ans: "The reference intensity of 10⁻¹² W/m²",
    why: "0 dB means the intensity equals the reference, 10⁻¹² W/m². Silence would have zero intensity, microphones can have different sensitivity limits, and hertz measures frequency rather than sound level."
  }));

/* p1-wav-4#9
   major · pairs · 10 log₁₀(1/4) = −6.021 dB.
*/
qfix("p1-wav-4", 9, /^Match each change to its effect on the sound level\.$/, (q) => Object.assign(q, {
    pairs: [["10 × the intensity", "+10 dB"], ["100 × the intensity", "+20 dB"], ["2 × the intensity", "+3 dB"], ["twice as far from a small source in open space", "−6 dB"]]
  }));

/* p1-wav-4#10
   major · q · The first two lines rely on an unstated spherical-spreading model.
*/
qfix("p1-wav-4", 10, /^A speaker gives 80 dB at 1\.0 m\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "A small speaker gives 80 dB at 1.0 m in open space, with inverse-square spreading. Which line first goes wrong?"
  }));

/* p1-wav-4/card3
   major · rc[3] · The reference is defined, whereas the faintest sound a person can hear varies.
*/
rc98("p1-wav-4", 3, {
  p: [
    {"t": "eq", "eq": "β = 10 log(I / I_0)", "cap": "log base 10 · reference intensity I₀ = 10⁻¹² W/m²"},
    {"t": "p", "x": "Each extra 10 dB [[multiplies]] the intensity by ten."},
    {"t": "tbl", "head": ["Level", "Intensity (W/m²)"], "rows": [["0 dB", "10⁻¹²"], ["60 dB, talking", "10⁻⁶"], ["120 dB, near pain", "1"]]}
  ]
});

/* p1-wav-4/card5
   major · rc[5] · 70 + 10 log₁₀2 = 73.01 dB.
*/
rc98("p1-wav-4", 5, {
  p: [
    {"t": "tbl", "head": ["Change", "Level"], "rows": [["2 × the intensity (two independent sources)", "+3 dB"], ["twice as far away (open space)", "−6 dB"], ["10 × the intensity", "+10 dB"]]},
    {"t": "take", "x": "Two independent machines each give 70 dB at your position. Together they give 73 dB."}
  ]
});

/* p1-wav-5#1
   major · q · f = 500 × 343/(343 + 25) = 466.0 Hz.
*/
qfix("p1-wav-5", 1, /^Same train \(500 Hz, 25 m\/s\) after it has passed and is moving away\. What do you hear\?$/, (q) => updateNumericQuestion("p1-wav-5#1", q, {
    q: "A train's 500 Hz horn moves directly away from you at 25 m/s. Sound travels at 343 m/s. What frequency do you hear?"
  }));

/* p1-wav-5#2
   critical · q · A siren can move at a constant speed along an offset path while its speed toward the listener changes, making the falling-pitch option correct.
   major · why · The feedback does not explain why the pitch is already higher before the siren passes.
*/
qfix("p1-wav-5", 2, /^A siren approaches you at a steady speed\. How does the pitch you hear change as it gets closer\?$/, (q) => Object.assign(q, {
    q: "A siren moves straight toward you at a steady speed. How does the pitch you hear change as it gets closer?",
    why: "The speed toward you is constant, so the pitch neither rises nor falls during the approach. Its pitch is already higher than the emitted pitch, because the moving source sends the approaching wavefronts closer together."
  }));

/* p1-wav-5#3
   major · why · The explanation omits why loudness, heating and the speed of sound do not explain the Doppler shift.
*/
qfix("p1-wav-5", 3, /^Why is the pitch higher ahead of a moving source\?$/, (q) => Object.assign(q, {
    why: "The moving source catches up with each previous wavefront, making the wavelength shorter. Sound still travels at the same speed through the same air. Louder sound changes the amplitude, and this shift needs no heating."
  }));

/* p1-wav-5#5
   major · why · The explanation omits why sound and return strength are not what radar measures, and overlooks the component along the beam.
*/
qfix("p1-wav-5", 5, /^How does a police radar gun measure a car's speed\?$/, (q) => Object.assign(q, {
    why: "The gun compares transmitted and reflected radio frequencies. The change tracks the car's speed along the beam. Tyre and engine sounds are separate waves, and the strength of the reflection is a different measurement."
  }));

/* p1-wav-5#7
   major · q · At radial speeds −30, 0, +10, +30 m/s, f = f₀v/(v−u) gives 404.6, 440.0, 453.2, 482.2 Hz.
*/
qfix("p1-wav-5", 7, /^A 440 Hz siren: rank these by the pitch you hear, lowest first\.$/, (q) => Object.assign(q, {
    q: "A 440 Hz siren moves directly toward or away from you in still air, where sound travels at 343 m/s. Rank these cases by the pitch you hear, lowest first."
  }));

/* p1-wav-5#8
   major · q · A sudden drop on passing is the straight-line idealisation. Offset passing gives a continuous pitch change.
*/
qfix("p1-wav-5", 8, /^Match each situation to what you hear\.$/, (q) => Object.assign(q, {
    q: "Use the straight-line Doppler model for a listener at rest. Match each situation to what you hear."
  }));

/* p1-wav-5#9
   critical · q · At constant speed with an unspecified path the radial speed can change, making the earlier lines or the choice of mistake depend on geometry.
   major · why · The explanation describes a pitch jump universally instead of explaining the constant radial-speed assumption.
*/
qfix("p1-wav-5", 9, /^An ambulance approaches at a steady speed\. Which line first goes wrong\?$/, (q) => Object.assign(q, {
    q: "An ambulance approaches a stationary listener head-on at a steady speed. Which line first goes wrong?",
    why: "On a straight approach, the speed toward the listener is constant, so the Doppler shift stays constant. The sound can get louder as the ambulance gets closer without the pitch rising."
  }));

/* p1-wav-5/card0
   major · rc[0] · A sudden pitch discontinuity assumes the source moves along the line through the listener.
*/
rc98("p1-wav-5", 0, {
  p: [
    {"t": "p", "x": "Imagine a siren moving straight toward you and then straight away at the same speed. The pitch [[drops]] as it switches from approach to departure."},
    {"t": "p", "x": "The siren never changed. Its motion did."}
  ]
});

/* p1-wav-5/card2
   major · rc[2] · The formula uses source speed only when the listener is stationary and the motion is directly toward or away in still air.
*/
rc98("p1-wav-5", 2, {
  p: [
    {"t": "eq", "eq": "f = f_0 v / (v ∓ u)", "cap": "still air, stationary listener · − toward, + away"},
    {"t": "vars", "lab": "Symbols", "vars": [["f₀", "the frequency the source sends out"], ["v", "speed of sound, 343 m/s"], ["u", "source speed directly toward or away"]]}
  ]
});

/* p1-wav-5/card5
   major · rc[5] · The displayed moving-listener formula assumes the source and medium are stationary and the listener moves radially.
*/
rc98("p1-wav-5", 5, {
  p: [
    {"t": "p", "x": "Moving straight toward a stationary source in still air, you meet waves [[more often]]: f = f₀(v + u)/v, with listener speed u."},
    {"t": "take", "x": "Radar speed guns, ultrasound scans of blood flow and weather radar all measure speed from the Doppler shift of reflected waves."}
  ]
});
})();

try{NEWS.unshift({d:"2026-12-13",t:["Fixed answers, units and wording across Statics, Mechanics of materials and Physics 1 (algebra)."]})}catch(e){}

/* ---- 2. Test recent fixes: Open works again ----
   A new go kind "demo" opens the Lab model of the first lesson that uses that demo. An entry with no `go` has nothing
   to open (its text is the steps), so its Open button is hidden and tfGo48 only says so. Later builds may still add
   entries without `go`: the same rule covers them. */
try{const G344={ln342:["demo","st-truss-cut"],ln339:["demo","st-truss"],ln337:["demo","cantilever"],
  lb326:["learn"],hd337:["learn"],learn280:["learn"],band287:["learn"],sheet287:["learn"],
  fo326:["field"],fs326:["field"],sv286:["field"],graph286:["field"],fc276:["field"],set269:["settings"],tst270:["settings"]};
 TF48.forEach(it=>{if(!Array.isArray(it.go)){if(G344[it.k])it.go=G344[it.k];else delete it.go}})}catch(e){}
try{const _tg344=tfGo48;tfGo48=function(i){const it=TF48[i];if(!it)return;
 if(!Array.isArray(it.go)){toast48("Nothing to open here: follow the steps in its text");return}
 if(it.go[0]=="demo"){try{closeSheet(true)}catch(e){}SS=null;
  try{const l=LS.find(x=>{try{return lessonDemo(x)==it.go[1]}catch(e){return false}});if(l)return labOpen(l.id)}catch(e){}
  toast48("Couldn't open that one");return}
 return _tg344.apply(this,arguments)}}catch(e){}
function tfHide344(){try{document.querySelectorAll(".op48").forEach(b=>{const m=/tfGo48\((\d+)\)/.exec(b.getAttribute("onclick")||""),it=m&&TF48[+m[1]];
 if(it&&!Array.isArray(it.go))b.style.display="none"})}catch(e){}}
try{const _ts344=tfSheet48;tfSheet48=function(){const r=_ts344.apply(this,arguments);tfHide344();return r}}catch(e){}
try{TF48.unshift({b:"b344",k:"cx344",t:"Codex audit fixes: Statics, Mechanics of materials, Physics 1",c:"About 900 question and card fixes. Spot checks: Statics, Resultants lesson 1: answers read as sizes in N. Statics, Shear and moment 2, question 3: M is largest where V changes sign. Physics 1, Friction, question 8: rank the friction in each case.",go:["lesson","st-fm-1"]},
 {b:"b344",k:"tf344",t:"Test recent fixes: Open works",c:"Tap Open on this one: the Method of sections lab opens (line picture). Entries that are steps to do by hand, like Friends: copy and paste code, show no Open button.",go:["demo","st-truss-cut"]})}catch(e){}
