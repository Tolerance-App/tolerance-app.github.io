/* ===== v138 (2026-12-03): Final exam prep for Numerical methods (ASEN 3502) =====
   Seth: "build a section of the app dedicated to help me on my final. i know that im bad at writing code ...
   only tailor it to the past exams, and anything you can find in the lecture section of the website, the demos,
   hw, labs ... Quality over quantity ... Match it to the new lesson card style, and combine it with the current
   suite for this class ... Tailor it to my weakness in the exams."
   Sources: asen3502.com (equation sheets, practice exams 1-3, HW 7-8, demos), and Seth's graded Exams 1-3 on
   Gradescope (78, 79, 61). Points lost, largest first:
     - writing MATLAB that calls the course tools: shooting residual with an integrator + root-finder call
       (Exam 2 Q3, 5/20); fmincon objective + constraints function (Exam 3 Q2b, 2.5/12); Armijo while-loop
       (Exam 3 Q1c, 6/10)
     - standard form and the KKT check (Exam 3 Q2a/e, 5/22)
     - tracing secant by hand, FLOP counting (Exam 1 Q5d, Q2); local vs global error (Exam 2 Q1d);
       justifying r² / RMSE for an underfit model (Exam 3 Q3)
   The final is about 1.5-2x a midterm and leans on recent topics (nonlinear regression, neural nets,
   backprop), so those get lessons too.
   1. Reveal-card "code" block: {t:"code", l:[lines], hl:[line indexes], lab?}. Monospace, wraps long lines with a
      hanging indent, highlighted lines in blue. Code is shown as written (no math markup).
   2. Questions may carry code: q.code = [lines] shows a code box under the prompt; q.mono = 1 on an order
      question makes its chips monospace (mc/spot already have mono).
   3. Nine new lessons in Numerical methods, section "Final exam prep" (numm-fin-1 ... numm-fin-9), all reveal
      cards, each with an existing demo. MATLAB follows the course equation-sheet interfaces:
      [t, x] = ode45(dynamics, tspan, x0); [x, info] = bisection(f, fprime, interval, atol, maxit);
      xstar = fmincon(f, x0, [], [], [], [], [], [], @constraints) with function [g, h] = constraints(x).
      New ids only; no existing lesson or question moves. Numbers re-derived (comments beside each card). */
try{FB.ver="b138"}catch(e){}
try{NEWS.unshift({d:"2026-12-03",t:["Numerical methods: new Final exam prep section. Nine lessons on writing the MATLAB (ode45, shooting, fmincon, line search), standard form and KKT checks, regression, neural nets and backprop by hand, and tracing algorithms."]})}catch(e){}

/* ---------- 1 · code block on reveal cards ---------- */
try{const s=document.createElement("style");s.textContent=`
.code98{background:var(--s2);border:1px solid var(--line);border-radius:10px;padding:7px 0;margin:0;font:500 12.5px/1.5 "JetBrains Mono",ui-monospace,Menlo,monospace;color:var(--tx);overflow:hidden}
.code98 .lab98{display:block;padding:0 10px 4px;font:600 10.5px/1.3 system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--mu,#8a93a6)}
.code98 code,.lesson .code98 code{display:block;font:inherit;background:transparent;border:0;border-radius:0;margin:0;box-shadow:none;color:inherit;white-space:pre-wrap;overflow-wrap:anywhere;padding:0 10px 0 calc(10px + 2ch);text-indent:-2ch}
.code98 code.hl,.lesson .code98 code.hl{background:rgba(59,139,255,.16);box-shadow:inset 3px 0 0 #3B8BFF}
.lesson .codeq138{margin:-6px 0 14px}
.mono138 .chip{font:500 13px/1.4 "JetBrains Mono",ui-monospace,monospace}
`;document.head.appendChild(s)}catch(e){}
function code138(lines,hl,lab){hl=hl||[];return `<div class="code98">${lab?`<span class="lab98">${esc98(lab)}</span>`:""}${(lines||[]).map((t,i)=>`<code${hl.includes(i)?' class="hl"':""}>${esc98(t)||" "}</code>`).join("")}</div>`}
try{const _blk138=blk98;blk98=function(b,ctx){if(b&&b.t=="code")return code138(b.l,b.hl,b.lab);return _blk138.apply(this,arguments)}}catch(e){}

/* ---------- 2 · code on questions ---------- */
try{const _sq138=showQ;showQ=function(){const r=_sq138.apply(this,arguments);try{const x=SS.qs[SS.i];
 if(x&&Array.isArray(x.code)&&x.code.length){const p=document.querySelector(".lesson .prompt");if(p&&!p.nextElementSibling?.classList?.contains("codeq138"))p.insertAdjacentHTML("afterend",`<div class="codeq138">${code138(x.code)}</div>`)}
 if(x&&x.mono&&x.t=="order"){const b=document.querySelector(".lesson .lbody");if(b)b.classList.add("mono138")}}catch(e){}return r}}catch(e){}

/* ---------- 3 · lessons ---------- */
const L138=(id,branch,lv,title,plain,demo,eqs,cards,qs)=>({id,sub:"numm",subName:"Numerical methods",field:"Mathematics",section:"Final exam prep",branch,lv,title,req:[],plain,cards,eqs,demo,qs});
const XL138=[
/* ===== numm-fin-1 · dynamics vs the integrator ===== */
L138("numm-fin-1","Write the code",3,"Code: dynamics and ode45","The dynamics function gives a slope; ode45 turns slopes into a trajectory.","euler",[],[
 "ode45 needs three things: a dynamics function that returns ẋ = f(t, x), a time span [t0 tf] and an initial state x0. The dynamics function only gives the slope at one instant; the integrator steps the state forward.",
 "A second-order ODE becomes first order by stacking position and velocity: x = [height; velocity], so ẋ = [velocity; acceleration]. The first row of the dynamics is x(2).",
 "[t, x] = ode45(...) returns a column of times t and a matrix x whose row i is the state at t(i). The final height is x(end, 1); the final velocity is x(end, 2).",
 "Calling dynamics(10, x) does not integrate anything: it returns the slope ẋ at one instant. To get the state at t = 10 s you must call the integrator over [0 10].",
 "The Lab 3 integrators share ode45's inputs plus a fixed step h: [t, x] = rk4(dynamics, tspan, x0, h). ode45 picks its own steps from error estimates, controlled by RelTol and AbsTol."],[
 {t:"mc",mono:1,q:"A ball moves vertically with quadratic drag: ẍ = −9.81 − 0.01ẋ|ẋ|, state x = [height; velocity]. Which line defines dynamics that ode45 can use?",
  ans:"dynamics = @(t, x) [x(2); -9.81 - 0.01*x(2)*abs(x(2))];",
  wrong:["dynamics = @(t, x) [x(1); -9.81 - 0.01*x(2)*abs(x(2))];","dynamics = @(x) [x(2); -9.81 - 0.01*x(2)*abs(x(2))];","dynamics = @(t, x) -9.81 - 0.01*x(2)*abs(x(2));"],
  why:"The derivative of height is velocity, so row 1 is x(2) and row 2 is the acceleration. Row 1 = x(1) says height grows at a rate equal to height. @(x) drops t, but ode45 always calls dynamics(t, x). Returning only the acceleration gives a scalar for a two-entry state."},
 {t:"mc",mono:1,q:"After [t, x] = ode45(dynamics, [0 10], [0; 30]) with state [height; velocity], which expression is the height at t = 10 s?",
  ans:"x(end, 1)",wrong:["x(10)","x(end)","dynamics(10, x)"],
  why:"Row end of x is the state at the last time, t = 10; column 1 is height. x(10) is the 10th entry of column 1, a step whose time ode45 chose. x(end) is the last entry of the whole matrix, which is the final velocity. dynamics(10, x) is a slope, not a state."},
 {t:"spot",q:"This function should return the height at t = 10 s for launch speed v. Which line is wrong?",
  lines:["dynamics = @(t, x) [x(2); -9.81];","x0 = [0; v];","xf = dynamics(10, x0);","h = xf(1);"],bad:2,
  why:"Line 3 evaluates the slope at one instant, so xf is [v; −9.81], not the state at 10 s. It should integrate: [t, x] = ode45(dynamics, [0 10], x0); h = x(end, 1). Lines 1, 2 and 4 are fine once xf holds the final state."},
 {t:"order",mono:1,q:"Put these lines in order to simulate the drag ball and print its final height.",
  items:["g = 9.81; c = 0.01;","dynamics = @(t, x) [x(2); -g - c*x(2)*abs(x(2))];","[t, x] = ode45(dynamics, [0 10], [0; 30]);","h_end = x(end, 1)"],
  why:"An anonymous function copies g and c when it is created, so the constants come first. The integrator needs dynamics, and the answer needs the integrator's output."},
 {t:"fill",q:"You call [t, x] = rk4(dynamics, [0 10], x0, 0.5). How many steps does rk4 take?",a:20,tol:0.001,unit:"steps",
  why:"A fixed step h = 0.5 s over 10 s gives 10/0.5 = 20 steps (21 rows in x, counting t = 0). Answering 21 counts rows instead of steps."},
 {t:"mc",q:"A solution is smooth on t ∈ [0, 5] except for a sharp spike near t = 2. You need high accuracy. rk4 or ode45?",
  ans:"ode45: it shrinks h only near the spike, set by RelTol and AbsTol",
  wrong:["rk4: it is fourth order, so it is more accurate than ode45","rk4: ode45 can't handle spikes","Either: accuracy is set only by tspan"],
  why:"A fixed-step rk4 needs a step small enough for the spike everywhere, wasting steps on the smooth parts. ode45 is also fourth/fifth order and adapts its step. tspan sets where to integrate, not how accurately."},
 {t:"mc",mono:1,q:"For m ẍ + c ẋ + k x = 0 with state x = [position; velocity], which dynamics is right?",
  ans:"@(t, x) [x(2); -(c*x(2) + k*x(1))/m]",
  wrong:["@(t, x) [x(2); -(c*x(1) + k*x(2))/m]","@(t, x) [x(1); -(c*x(2) + k*x(1))/m]","@(t, x) [x(2); -(c*x(2) + k*x(1))]"],
  why:"ẍ = −(cẋ + kx)/m: damping multiplies velocity x(2) and stiffness multiplies position x(1). Swapping them pairs c with position. Row 1 must be velocity x(2). Leaving out /m gives force, not acceleration."}]),

/* ===== numm-fin-2 · shooting method ===== */
L138("numm-fin-2","Write the code",4,"Code: the shooting method","Turn a boundary value problem into a root find on the missing initial slope.","deshoot",[],[
 "A boundary value problem gives one condition at each end, such as x(0) and x(T). The integrator needs the full initial state, so ẋ(0) = v is unknown. Shooting guesses v, integrates, and checks where the shot lands.",
 "The residual function takes the guess v, integrates the IVP from [x(0); v] over [0 T], and returns one number: x(T) from the integration minus the target. It is zero when the shot hits.",
 "Keep the sign of the residual. A bracketing root finder needs r < 0 at one end of the interval and r > 0 at the other; abs(r) is never negative, so it hides the sign change.",
 "Pass the residual as a handle to a Lab 2 solver: [v, info] = bisection(@shooting_residual, [], [0 50], 1e-6, 100). bisection and secant don't use fprime; newton_raphson does, so it needs a real derivative.",
 "Without drag, x(T) = vT − gT²/2. For a 10 m height at T = 2 s: guess v = 10 m/s gives r = −9.620 m; solving r = 0 gives v = 14.81 m/s."],[
 {t:"spot",q:"Target: height 10 m at t = 2 s. Which line of this residual is wrong?",
  lines:["function r = shooting_residual(v)","  dynamics = @(t, x) [x(2); -9.81];","  [t, x] = ode45(dynamics, [0 2], [0; v]);","  r = abs(x(end, 1) - 10);","end"],bad:3,
  why:"abs removes the sign, so the residual is never negative and bisection finds no sign change. Return x(end, 1) - 10. Line 1 takes the guess, line 2 is the dynamics and line 3 integrates from [0; v]."},
 {t:"spot",q:"Same target, another residual. Which line is wrong?",
  lines:["function r = shooting_residual(v)","  dynamics = @(t, x) [x(2); -9.81];","  [t, x] = ode45(dynamics, [0 2], [v; 0]);","  r = x(end, 1) - 10;","end"],bad:2,
  why:"The state is [height; velocity], so the initial state is [0; v]: start at height 0 with speed v. [v; 0] starts at height v with no speed. The residual line is right."},
 {t:"mc",mono:1,q:"Which line finds the launch speed v with a Lab 2 root finder?",
  ans:"[v, info] = bisection(@shooting_residual, [], [0 50], 1e-6, 100);",
  wrong:["[v, info] = bisection(shooting_residual, [], [0 50], 1e-6, 100);","[v, info] = bisection(@dynamics, [], [0 50], 1e-6, 100);","[v, info] = newton_raphson(@shooting_residual, [], [0 50], 1e-6, 100);"],
  why:"The solver needs a handle to the residual, @shooting_residual. Without @ MATLAB calls shooting_residual with no input, an error. dynamics isn't zero at the answer; the residual is. newton_raphson uses fprime, so [] there fails."},
 {t:"fill",q:"No drag, x(T) = vT − gT²/2 with g = 9.81 m/s², T = 2 s, target 10 m. What residual does the guess v = 10 m/s return?",a:-9.62,tol:0.002,unit:"m",
  why:"x(2) = 10·2 − 9.81·4/2 = 20 − 19.62 = 0.38 m, so r = 0.38 − 10 = −9.620 m. A positive answer flips the subtraction; the negative sign says this shot falls short."},
 {t:"fill",q:"Same problem. What launch speed makes the residual zero?",a:14.81,tol:0.002,unit:"m/s",
  why:"Set vT − gT²/2 = 10: v = (10 + 19.62)/2 = 14.81 m/s. With the drag term c = 0.01 1/m from the residual code, the answer is a little higher (about 15.76 m/s), which is why the code integrates instead of using this formula."},
 {t:"order",q:"Order one pass of the shooting method.",
  items:["Guess the missing initial slope v","Integrate the IVP from [x(0); v] to t = T","Compute r = x(T) − target","Let the root finder choose the next v","Stop when the root finder's tolerance is met"],
  why:"The guess is needed before integrating, the integration gives x(T) for the residual, and the root finder uses r to pick the next guess. Stopping is checked last."},
 {t:"mc",q:"Solve ẍ = 0.05(x − 20), x(0) = 40, x(10) = 200 by shooting. What does the residual function take as its input?",
  ans:"A guess for ẋ(0)",wrong:["A guess for x(10)","The time step h","The state [x; ẋ] at t = 10"],
  why:"x(0) and x(10) are given; the missing piece of the initial state is ẋ(0). x(10) is the target the residual compares against. h belongs to the integrator. The state at t = 10 is what the integration produces."}]),

/* ===== numm-fin-3 · standard form and the KKT check ===== */
L138("numm-fin-3","Constrained problems by hand",4,"Standard form and the KKT check","Write the problem as minimize f subject to g ≤ 0, then test a point with four conditions.","cmKKT",["kktpen"],[
 "Standard form: minimize f(x) over x, subject to g(x) ≤ 0 and h(x) = 0. f is what you minimize; g holds inequality constraints and h equality constraints. Constraints never go under the word minimize.",
 "To put x₁ + x₂ ≥ 5 in standard form, move everything to one side so it reads less than or equal to zero: g(x) = 5 − x₁ − x₂ ≤ 0.",
 "An inequality is always a g; only an equality is an h. A problem with no equality constraints has no h, and you should say so.",
 "KKT conditions with one inequality: stationarity ∇f + σ∇g = 0, feasibility g ≤ 0, dual feasibility σ ≥ 0, and complementary slackness σg = 0. With equalities, add λ∇h and h = 0.",
 "Check x = [4, 1] for minimize x₁² + 4x₂² with g = 5 − x₁ − x₂ ≤ 0: ∇f = [8, 8], ∇g = [−1, −1], so σ = 8 ≥ 0. g = 0 (active) and σg = 0. Every condition holds: x is a KKT point.",
 "A negative multiplier fails the check. For minimize (x₁ + 1)² + x₂² with g = x₁ − 1 ≤ 0, x = [1, 0] needs σ = −4, so it fails; x = [−1, 0] has g = −2 (inactive) and σ = 0, so it passes."],[
 {t:"mc",q:"Write “minimize x₁² + 4x₂² while keeping x₁ + x₂ ≥ 5” in standard form.",
  ans:"minimize f = x₁² + 4x₂² subject to g = 5 − x₁ − x₂ ≤ 0",
  wrong:["minimize f = x₁² + 4x₂² subject to g = x₁ + x₂ − 5 ≤ 0","minimize f = x₁² + 4x₂² subject to h = x₁ + x₂ − 5 = 0","minimize x₁ + x₂ − 5 subject to x₁² + 4x₂² = 0"],
  why:"x₁ + x₂ ≥ 5 becomes 5 − x₁ − x₂ ≤ 0. x₁ + x₂ − 5 ≤ 0 flips the feasible side. An equality h forces the boundary even where the minimum might be inside. Swapping objective and constraint minimizes the wrong thing."},
 {t:"fill",q:"Same problem at x = [4, 1]: ∇f = [2x₁, 8x₂] and ∇g = [−1, −1]. Solve stationarity ∇f + σ∇g = 0 for σ.",a:8,tol:0.001,unit:"",
  why:"∇f = [8, 8]. Each row reads 8 − σ = 0, so σ = 8. Both rows agree, which is what lets a single σ satisfy stationarity. σ = −8 comes from writing ∇f − σ∇g."},
 {t:"mc",q:"Minimize (x₁ + 1)² + x₂² with g = x₁ − 1 ≤ 0. At x = [1, 0], stationarity gives σ = −4. Is x a KKT point?",
  ans:"No: σ must be ≥ 0",wrong:["Yes: g = 0, so complementary slackness holds","No: g must be strictly negative","Yes: stationarity was solved, so it passes"],
  why:"A negative multiplier means f decreases by moving into the feasible region, so x isn't a minimum. g = 0 is allowed (active). Complementary slackness holding doesn't rescue a negative σ; all four conditions must hold."},
 {t:"match",q:"Match each KKT condition to its equation (one inequality g).",
  pairs:[["Stationarity","∇f + σ∇g = 0"],["Feasibility","g(x) ≤ 0"],["Dual feasibility","σ ≥ 0"],["Complementary slackness","σ·g(x) = 0"]],
  why:"Stationarity balances the gradients; feasibility keeps x in the allowed region; dual feasibility keeps the multiplier non-negative; complementary slackness makes σ zero unless the constraint is active."},
 {t:"fill",q:"What is the objective f = x₁² + 4x₂² at the KKT point x = [4, 1]?",a:20,tol:0.001,unit:"",
  why:"f = 16 + 4·1 = 20. Using 4x₂ instead of 4x₂² gives the same number here only by luck (x₂ = 1); square each term."},
 {t:"spot",q:"A student's standard form for “minimize x₁² + 4x₂² with x₁ + x₂ ≥ 5”. Which line is wrong?",
  lines:["minimize over x: f(x) = x₁² + 4x₂²","subject to: g(x) = x₁ + x₂ − 5 ≤ 0","no equality constraints, so no h(x)","decision variables: x = [x₁, x₂]ᵀ"],bad:1,
  why:"The constraint is flipped: x₁ + x₂ − 5 ≤ 0 means x₁ + x₂ ≤ 5. It must be g = 5 − x₁ − x₂ ≤ 0. Saying there is no h is correct and earns credit."},
 {t:"mc",q:"Same problem at x = [5, 0]: g = 0 and ∇f = [10, 0]. Is it a KKT point?",
  ans:"No: stationarity needs σ = 10 from row 1 and σ = 0 from row 2",
  wrong:["Yes: g = 0, so the constraint is active","Yes: σ = 10 ≥ 0","No: g > 0, so x is infeasible"],
  why:"[10, 0] + σ[−1, −1] = 0 gives σ = 10 and σ = 0 at once, so no single σ works. Being active isn't enough. Reading only row 1 gives σ = 10. g = 5 − 5 − 0 = 0, so x is feasible."}]),

/* ===== numm-fin-4 · fmincon ===== */
L138("numm-fin-4","Write the code",4,"Code: fmincon and the constraints function","Give fmincon a handle for f, a start, and a function that returns g and h as values.","cmAugLag",["kktpen"],[
 "fmincon needs an objective handle f, a start x0 and a constraints function. All three use one column vector x, so write x(1) and x(2), not x1 and x2.",
 "function [g, h] = constraints(x) returns values. For x₁ + x₂ ≥ 5, compute g = 5 - x(1) - x(2); and set h = []; for no equalities. Don't write ≥ or ≤ in the code: fmincon already treats g as ≤ 0.",
 "The call is xstar = fmincon(f, x0, [], [], [], [], [], [], @constraints). The six [] are linear constraints and bounds (A, b, Aeq, beq, lb, ub) you aren't using.",
 "f must be a function: f = @(x) x(1)^2 + 4*x(2)^2;. Writing f = x(1)^2 + 4*x(2)^2; tries to compute a number from an x that doesn't exist yet.",
 "Several constraints stack into a column. Fuel tank (HW 7), volume ≥ 1 m³ and r ≤ 0.4 m with x = [r; l]: g = [1 - pi*r^2*l; r - 0.4];"],[
 {t:"spot",q:"The constraint is x₁ + x₂ ≥ 5. Which line of the constraints function is wrong?",
  lines:["function [g, h] = constraints(x)","  g = x(1) + x(2) - 5;","  h = [];","end"],bad:1,
  why:"fmincon treats g as ≤ 0, so this g allows x₁ + x₂ ≤ 5, the opposite side. Use g = 5 - x(1) - x(2). h = [] is right because there are no equalities."},
 {t:"mc",mono:1,q:"Which line defines the objective x₁² + 4x₂² for fmincon?",
  ans:"f = @(x) x(1)^2 + 4*x(2)^2;",wrong:["f = x(1)^2 + 4*x(2)^2;","f = @(x1, x2) x1^2 + 4*x2^2;","f(x) = x(1)^2 + 4*x(2)^2;"],
  why:"fmincon calls f with one vector, so f is a handle of x. Without @(x) MATLAB evaluates the expression now with no x defined. A two-input handle doesn't match fmincon's one vector. f(x) = … is not a MATLAB function definition."},
 {t:"mc",mono:1,q:"Which call solves the problem with f, x0 and the constraints function?",
  ans:"xstar = fmincon(f, x0, [], [], [], [], [], [], @constraints)",
  wrong:["xstar = fmincon(f, x0, @constraints)","xstar = fmincon(@f, x0, [], [], [], [], [], [], constraints)","xstar = fmincon(f, [], [], [], [], [], [], x0, @constraints)"],
  why:"The nonlinear constraints are the 9th input, after six [] for A, b, Aeq, beq, lb, ub. Putting @constraints 3rd passes it as A. f is already a handle, so @f is wrong, and constraints without @ calls it. x0 is the 2nd input."},
 {t:"fill",q:"How many [] placeholders sit between x0 and @constraints in the fmincon call?",a:6,tol:0.001,unit:"",
  why:"A, b, Aeq, beq, lb and ub: six. Five shifts @constraints into the ub slot; seven makes it the 10th input, the options slot."},
 {t:"mc",mono:1,q:"Fuel tank, x = [r; l]: volume πr²l ≥ 1 m³ and r ≤ 0.4 m. Which g is right?",
  ans:"g = [1 - pi*r^2*l; r - 0.4];",wrong:["g = [pi*r^2*l - 1; r - 0.4];","g = [1 - pi*r^2*l; 0.4 - r];","g = 1 - pi*r^2*l <= 0;"],
  why:"Each g must be ≤ 0 on the allowed side: 1 − πr²l ≤ 0 means volume ≥ 1, r − 0.4 ≤ 0 means r ≤ 0.4. The first wrong option flips volume, the second flips radius. The last returns true/false instead of a value and drops the radius limit."},
 {t:"fill",q:"Evaluate g₁ = 1 − πr²l for the tank at r = 0.4 m, l = 2.5 m.",a:-0.2566,tol:0.003,unit:"m³",
  why:"πr²l = π·0.16·2.5 = 1.2566 m³, so g₁ = 1 − 1.2566 = −0.2566 m³. Negative means the volume constraint is satisfied with room to spare (inactive)."},
 {t:"mc",q:"fmincon returns xstar = [4; 1] for g = 5 − x₁ − x₂ ≤ 0. What is g at xstar, and what does it say?",
  ans:"g = 0: the constraint is active",wrong:["g = −5: the constraint is inactive","g = 5: xstar is infeasible","It can't be found without σ"],
  why:"g = 5 − 4 − 1 = 0, so the optimum sits on the boundary. −5 and 5 come from sign slips. g depends only on x; σ is needed for the KKT check, not to evaluate g."}]),

/* ===== numm-fin-5 · line-search loops ===== */
L138("numm-fin-5","Write the code",4,"Code: backtracking, Newton and Adam steps","Shrink α while Armijo fails; Newton solves H p = −g; Adam's update is elementwise.","cmArmijo",["optstep"],[
 "Armijo accepts a step when f(x + αp) ≤ f(x) + μ₁α∇fᵀp. The backtracking loop runs while the test fails, shrinking α ← ρα each time.",
 "In MATLAB: p = -g; then while f(x + alpha*p) > f(x) + mu_1*alpha*g'*p, alpha = rho*alpha; end. Then x = x + alpha*p.",
 "Three details carry the points: α sits inside the trial point (x + alpha*p, not x + p); g'*p is a scalar because a row times a column is one number; and alpha resets to alpha_init on every outer iteration.",
 "Newton's direction solves H p = −∇f: p = -H(x)\\g;. For f = x₁² + 2x₂² at x = [2, 1], ∇f = [4, 4] and H = diag(2, 4), so p = [−2, −1], not the gradient direction [−4, −4]. On a quadratic, α = 1 lands on the minimum.",
 "Adam's update is elementwise: x = x - alpha./(epsilon + sqrt(s_hat)).*v_hat;. Each coordinate gets its own step size from s_hat."],[
 {t:"spot",q:"Backtracking inside gradient descent. Which line is wrong?",
  lines:["p = -g;","while f(x + alpha*p) <= f(x) + mu_1*alpha*g'*p","  alpha = rho*alpha;","end"],bad:1,
  why:"The loop must run while Armijo fails, so the test is >. With <= it shrinks α while the step is already acceptable and stops on a bad one. Lines 1, 3 and 4 are right."},
 {t:"spot",q:"Another backtracking loop. Which line is wrong?",
  lines:["p = -g;","while f(x + p) > f(x) + mu_1*alpha*g'*p","  alpha = rho*alpha;","end"],bad:1,
  why:"The trial point is x + alpha*p. With x + p the left side never changes as α shrinks, so the loop can run forever. The direction and the shrink are fine."},
 {t:"fill",q:"f = x₁² + 2x₂² at x = [2, 1], p = −∇f = [−4, −4], μ₁ = 10⁻⁴, ρ = 0.5, starting at α = 1. What is the first accepted α?",a:0.5,tol:0.001,unit:"",
  why:"f(x) = 6 and ∇fᵀp = −32. α = 1: f([−2, −3]) = 22 > 5.9968, reject. α = 0.5: f([0, −1]) = 2 ≤ 5.9984, accept. Answering 1 skips the check; 0.25 shrinks once too often."},
 {t:"mc",mono:1,q:"Same f and x. What is the Newton direction p = −H⁻¹∇f?",
  ans:"[-2; -1]",wrong:["[-4; -4]","[-8; -16]","[-1; -1]"],
  why:"H = diag(2, 4), so p = −[4/2; 4/4] = [−2; −1]. [−4; −4] is the gradient-descent direction. [−8; −16] multiplies by H instead of dividing. [−1; −1] divides both by 4, ignoring that the curvatures differ."},
 {t:"mc",q:"Why does Newton's direction differ from gradient descent's at x = [2, 1] for f = x₁² + 2x₂²?",
  ans:"H = diag(2, 4) isn't a multiple of I, so H⁻¹ scales each gradient component differently",
  wrong:["Newton ignores the gradient and uses only curvature","They point the same way; only the step length differs","Newton uses a smaller step size"],
  why:"p = −H⁻¹∇f uses both gradient and curvature. If H were cI the directions would match and only the length would change, but here the x₂ component is divided by a larger curvature. Step size doesn't set direction."},
 {t:"mc",mono:1,q:"Complete Adam's update of x.",
  ans:"x = x - alpha./(epsilon + sqrt(s_hat)).*v_hat;",
  wrong:["x = x - alpha/(epsilon + sqrt(s_hat))*v_hat;","x = x - alpha*v_hat;","x = x + alpha./(epsilon + sqrt(s_hat)).*v_hat;"],
  why:"Every operation is per coordinate, so it needs ./ and .*. / and * on vectors do matrix operations. Dropping the s_hat scaling turns Adam into momentum. + climbs the objective."},
 {t:"order",q:"Order one outer iteration of gradient descent with backtracking.",
  items:["Compute g = ∇f(x); stop if ‖g‖ ≤ tol","Set p = −g and α = α_init","While Armijo fails, shrink α ← ρα","Update x ← x + αp"],
  why:"The stopping test needs g, the direction needs g, the line search needs p, and the step uses the accepted α. Resetting α each iteration stops it from only ever shrinking."}]),

/* ===== numm-fin-6 · regression code and judging fits ===== */
L138("numm-fin-6","Regression and neural nets",3,"Regression: code the fit, judge the fit","Fill Z column by column, solve the normal equations, and judge a model by its test error.","cmR2",["linfit"],[
 "For a polynomial of order m, row i of Z is [1, xᵢ, xᵢ², …, xᵢᵐ]. The coefficients solve the normal equations ZᵀZ a = Zᵀy: a = (Z'*Z)\\(Z'*y).",
 "MATLAB indices start at 1, so the column for power j is j + 1: for j = 0:m, Z(:, j+1) = x.^j; end. The .^ raises each entry of x.",
 "r² = (St − Sr)/St: St is the spread of y about its mean, Sr the squared residuals about the fit. With similar St, points closer to the line give a higher r².",
 "Underfit: training and test error are both large, so r² is low and RMSE high. Overfit: test error is much higher than training error.",
 "Choose a model by its test error, not its training error. An order n − 1 polynomial through n points has zero training error and can swing wildly between them."],[
 {t:"spot",q:"Filling Z for polynomial regression. Which line is wrong?",
  lines:["for j = 0:m","  Z(:, j) = x.^j;","end","a = (Z'*Z)\\(Z'*y);"],bad:1,
  why:"MATLAB has no column 0, so j = 0 errors; the column for power j is j+1: Z(:, j+1) = x.^j. The loop range and the normal-equation solve are right."},
 {t:"mc",mono:1,q:"For a quadratic a₀ + a₁x + a₂x² with a = [a0; a1; a2], which line fills row i of Z?",
  ans:"Z(i, :) = [1, x(i), x(i)^2];",wrong:["Z(i, :) = [x(i), x(i)^2, x(i)^3];","Z(i, :) = [1, x(i), 2*x(i)];","Z(i, :) = [1, x(i)^2, x(i)];"],
  why:"The columns are the powers 0, 1, 2 in the order of a. Starting at x¹ drops the constant a₀. 2x is a derivative, not x². Swapping the columns swaps a₁ and a₂."},
 {t:"fill",q:"A fit has St = 40 and Sr = 6. What is r²?",a:0.85,tol:0.002,unit:"",
  why:"r² = (40 − 6)/40 = 0.85: the line explains 85% of the spread in y. 6/40 = 0.15 is the unexplained part."},
 {t:"fill",q:"Fit y = a₀ + a₁x to (0, 1), (1, 3), (2, 4) by least squares. What is a₁?",a:1.5,tol:0.002,unit:"",
  why:"n = 3, Σx = 3, Σx² = 5, Σy = 8, Σxy = 11. 3a₀ + 3a₁ = 8 and 3a₀ + 5a₁ = 11, so 2a₁ = 3, a₁ = 1.5 (a₀ = 1.167). Joining the end points gives 1.5 here too, but only by coincidence; use the normal equations."},
 {t:"fill",q:"For that fit (a₀ = 1.167, a₁ = 1.5), what is r²?",a:0.9643,tol:0.003,unit:"",
  why:"Predictions 1.167, 2.667, 4.167; residuals −0.167, 0.333, −0.167, so Sr = 0.1667. ȳ = 2.667, St = 4.667. r² = (4.667 − 0.167)/4.667 = 0.9643."},
 {t:"mc",q:"Model A is a straight line through clearly curved data. How do its numbers look?",
  ans:"Low r² and high RMSE on both training and test data",wrong:["High r², because the line passes near the mean","Low training error but high test error","Zero training error"],
  why:"An underfit model misses the trend everywhere, so both errors are large and r² is low. Passing near the mean is what r² = 0 looks like. Low train / high test is overfitting. Zero training error is the interpolating polynomial."},
 {t:"mc",q:"Order 1: RMSE train 2.1, test 2.3. Order 3: train 0.6, test 0.7. Order 9: train 0.0, test 4.8. Which model do you choose?",
  ans:"Order 3: lowest test error",wrong:["Order 9: lowest training error","Order 1: simplest model","Can't tell without r²"],
  why:"Test error measures prediction on new data. Order 9 overfits (zero train, large test). Order 1 underfits (both high). r² on training data would favor order 9, the wrong choice."}]),

/* ===== numm-fin-7 · nonlinear regression and neural nets ===== */
L138("numm-fin-7","Regression and neural nets",4,"Nonlinear regression and neural networks","When parameters sit inside a nonlinear function, fit them iteratively; a neural net is that idea with many parameters.","x:ml-nn-1",[],[
 "Linear regression means linear in the parameters, not in x: a₀ + a₁x + a₂x² is linear. In ŷ = a₀(1 − e^(−a₁x)), a₁ sits inside the exponential, so there are no normal equations; minimize J(θ) iteratively from a guess θ₀.",
 "Gauss-Newton: θ ← θ + α(ZᵀZ)⁻¹Zᵀr, where Zᵢⱼ = ∂m(xᵢ; θ)/∂θⱼ and rᵢ = yᵢ − ŷᵢ. It is the normal equations with Z rebuilt at each iterate.",
 "A neural network is a nonlinear regression model with many parameters: z = σ(W₁x + b₁) and ŷ = W₂z + b₂. θ collects every W and b. The last layer is linear in the learned features z.",
 "Forward pass, one input and two tanh neurons: x = 0.5, W₁ = [1; −2], b₁ = [0; 1], W₂ = [2, 1], b₂ = 0.5. Pre-activations [0.5; 0], tanh gives [0.4621; 0], so ŷ = 2(0.4621) + 0 + 0.5 = 1.424.",
 "Training minimizes J(θ) = (1/n)Σ(yᵢ − ŷᵢ)² with Adam or gradient descent, using gradients from backpropagation. Test data catches overfitting; adding λ‖θ‖² to J (regularization) discourages large weights."],[
 {t:"mc",q:"Which model needs nonlinear regression (no normal equations)?",
  ans:"ŷ = a₀ sin(a₁x)",wrong:["ŷ = a₀ + a₁x + a₂x²","ŷ = a₀ + a₁ sin(x)","ŷ = a₀eˣ + a₁"],
  why:"a₁ sits inside sin, so ŷ isn't a weighted sum of fixed functions. The other three are linear in their parameters: the columns of Z are 1, x, x²; 1, sin x; and eˣ, 1."},
 {t:"fill",q:"Forward pass: x = 1, W₁ = [1; −1], b₁ = [0; 0.5], tanh, W₂ = [1, 2], b₂ = 0. What is ŷ?",a:-0.1626,tol:0.005,unit:"",
  why:"Pre-activations [1; −0.5], tanh gives [0.7616; −0.4621], ŷ = 0.7616 + 2(−0.4621) = −0.1626. Forgetting the bias gives tanh(−1) in the second neuron; skipping tanh gives 0."},
 {t:"fill",q:"Gauss-Newton for ŷ = a₀(1 − e^(−a₁x)): compute Z entry ∂ŷ/∂a₀ at x = 2, a₁ = 0.5.",a:0.6321,tol:0.003,unit:"",
  why:"∂ŷ/∂a₀ = 1 − e^(−a₁x) = 1 − e^(−1) = 0.6321. It doesn't depend on a₀ because ŷ is linear in a₀."},
 {t:"fill",q:"Same model at x = 2, a₀ = 3, a₁ = 0.5: compute ∂ŷ/∂a₁.",a:2.207,tol:0.003,unit:"",
  why:"∂ŷ/∂a₁ = a₀x e^(−a₁x) = 3·2·e^(−1) = 2.207. The chain rule brings down x from the exponent; leaving it out gives 1.104."},
 {t:"fill",q:"A network has 1 input, one hidden layer of 8 neurons and 1 output. How many parameters (weights plus biases)?",a:25,tol:0.001,unit:"",
  why:"W₁ is 8×1 (8), b₁ has 8, W₂ is 1×8 (8), b₂ has 1: 25. Leaving out biases gives 16."},
 {t:"mc",q:"Why can a tanh network fit a curve that a straight line can't?",
  ans:"The activation makes the features nonlinear in x; the last layer is linear in those learned features",
  wrong:["It uses more data points","Stacked linear layers make curves","It solves the normal equations exactly"],
  why:"Without a nonlinear activation, layers multiply into one linear map. The data set is the same for both models. Networks are trained iteratively, not by normal equations."},
 {t:"mc",q:"HW 8: model = fitrnet(t, vtec, 'LayerSizes', [20 20], ...). What does [20 20] set?",
  ans:"Two hidden layers with 20 neurons each",wrong:["20 inputs and 20 outputs","Two training runs of 20 epochs","One layer with 400 weights"],
  why:"LayerSizes lists the width of each hidden layer. Inputs and outputs come from the data (one each here). Epochs are set separately. Two layers of 20 do have a 20×20 weight matrix between them, but that's a consequence, not the setting."}]),

/* ===== numm-fin-8 · backprop by hand ===== */
L138("numm-fin-8","Regression and neural nets",4,"Backpropagation by hand","Run forward, keep the values, then multiply local derivatives from the loss back to each parameter.","x:ml-nn-2",[],[
 "Lecture model: m(x; θ) = tanh(wx + b) with loss l = (m − y)². The forward pass goes x → z = wx + b → m = tanh(z) → l, and keeps each value.",
 "With x = 0.1, y = 0.4, w = 0.2, b = 0.3: z = 0.32, m = tanh(0.32) = 0.3095, and l = (0.3095 − 0.4)² = 0.008189.",
 "Local derivatives: ∂l/∂m = 2(m − y), ∂m/∂z = 1 − tanh²(z) = 1 − m², ∂z/∂w = x and ∂z/∂b = 1. Backprop multiplies them from the loss back.",
 "Backward: ∂l/∂m = −0.1810, ∂l/∂z = −0.1810 × 0.9042 = −0.1636, so ∂l/∂w = −0.1636 × 0.1 = −0.01636 and ∂l/∂b = −0.1636.",
 "A gradient step θ ← θ − α∇l with both derivatives negative raises w and b, which raises m toward y = 0.4. One backward pass gives every derivative at about the cost of one forward pass."],[
 {t:"fill",q:"m = tanh(wx + b), l = (m − y)², x = 0.1, y = 0.4, w = 0.2, b = 0.3. What is ∂l/∂b?",a:-0.1636,tol:0.005,unit:"",
  why:"z = 0.32, m = 0.3095. ∂l/∂m = 2(0.3095 − 0.4) = −0.1810, ∂m/∂z = 1 − 0.3095² = 0.9042, and ∂z/∂b = 1, so ∂l/∂b = −0.1636. Leaving out 1 − m² gives −0.1810."},
 {t:"fill",q:"Same values. What is ∂l/∂w?",a:-0.01636,tol:0.005,unit:"",
  why:"∂l/∂w = ∂l/∂z · x = −0.1636 × 0.1 = −0.01636. It is ∂l/∂b times x because z = wx + b; forgetting x gives −0.1636."},
 {t:"fill",q:"New point: x = 0.5, y = 0, w = 1, b = 0. What is ∂l/∂w?",a:0.3634,tol:0.005,unit:"",
  why:"z = 0.5, m = 0.4621. ∂l/∂m = 0.9242, 1 − m² = 0.7864, ∂l/∂z = 0.7269, times x = 0.5 gives 0.3634. Positive: lowering w lowers m toward y = 0."},
 {t:"mc",q:"What is d/dz tanh(z)?",ans:"1 − tanh²(z)",wrong:["tanh(z)(1 − tanh(z))","sech(z)","1 + tanh²(z)"],
  why:"d tanh/dz = sech²(z) = 1 − tanh²(z), which reuses m from the forward pass. tanh(1 − tanh) mimics the sigmoid's σ(1 − σ). sech(z) misses the square. 1 + tanh² has the wrong sign."},
 {t:"order",q:"Order the forward and backward passes for one data point.",
  items:["Forward: z = wx + b","Forward: m = tanh(z) and l = (m − y)²","Backward: ∂l/∂m = 2(m − y)","Backward: ∂l/∂z = ∂l/∂m · (1 − m²)","Backward: ∂l/∂w = ∂l/∂z · x"],
  why:"The backward pass needs m from the forward pass, and each backward factor multiplies the one before it, from the loss toward the parameter."},
 {t:"fill",q:"From b = 0.3 with ∂l/∂b = −0.1636 and α = 0.5, take one gradient step. New b?",a:0.3818,tol:0.003,unit:"",
  why:"b − α∂l/∂b = 0.3 − 0.5(−0.1636) = 0.3818. Adding the gradient instead of subtracting gives 0.2182 and moves m away from y."},
 {t:"mc",q:"A network has 10,000 parameters. Why use backpropagation instead of finite differences for the gradient?",
  ans:"One backward pass gives all 10,000 derivatives; finite differences need an extra forward pass per parameter",
  wrong:["Finite differences can't handle tanh","Backprop is exact only for linear models","Finite differences need the Hessian"],
  why:"Forward differences cost one evaluation per parameter, 10,000 here, and carry truncation error. tanh is smooth, so differences work, just slowly. Backprop is exact chain rule for any differentiable model. No Hessian is needed for a gradient."}]),

/* ===== numm-fin-9 · trace and count ===== */
L138("numm-fin-9","Trace and count",3,"Trace it by hand: iterations, FLOPs, error order","Keep a table, evaluate f fresh each row, count each line times the number of runs.","newton",[],[
 "To trace an algorithm by hand, make a table with one row per iteration: the points used, their f values and the new point. Evaluate f fresh for every new point.",
 "Secant on f = 2x² − 2 from x₋₁ = 0, x₀ = 2: f(0) = −2 and f(2) = 6, so x₁ = 2 − 6(0 − 2)/(−2 − 6) = 0.5. Then x₂ = 0.8 and x₃ = 1.077, closing in on the root at 1.",
 "Count FLOPs line by line: FLOPs per run times the number of runs. In forward substitution, s = s - L(i,j)*d(j) costs 2 and d(i) = s/L(i,i) costs 1.",
 "The inner line runs Σ(i − 1) = n(n − 1)/2 times, giving n(n − 1) FLOPs. The division runs once per row: n. Total n², so forward substitution is O(n²).",
 "Local error is per step; global error builds up over the whole interval. Euler: local O(h²), global O(h). RK4: local O(h⁵), global O(h⁴). Halving h halves Euler's global error and divides RK4's by 16."],[
 {t:"fill",q:"Secant on f(x) = 2x² − 2 with starting points 0 and 2. What is the first new point?",a:0.5,tol:0.002,unit:"",
  why:"x = 2 − f(2)(0 − 2)/(f(0) − f(2)) = 2 − 6(−2)/(−8) = 2 − 1.5 = 0.5. Using f(2) = 0 (not substituting) stops the method at 2."},
 {t:"fill",q:"Continue: the next point from 2 and 0.5 (f(0.5) = −1.5).",a:0.8,tol:0.002,unit:"",
  why:"x = 0.5 − (−1.5)(2 − 0.5)/(6 − (−1.5)) = 0.5 + 2.25/7.5 = 0.8. Both f values come from the table, so evaluating f only once per new point is enough."},
 {t:"fill",q:"Forward substitution costs 2 FLOPs per inner-loop run and 1 per division. How many FLOPs for n = 10?",a:100,tol:0.001,unit:"FLOPs",
  why:"Inner: 2 × 10·9/2 = 90. Divisions: 10. Total 100 = n². Counting the division n(n − 1)/2 times, like the inner line, gives 135."},
 {t:"mc",q:"How many times does s = s - L(i,j)*d(j) run when the outer loop is i = 1:n and the inner is j = 1:i-1?",
  ans:"n(n − 1)/2",wrong:["n²","n","n(n + 1)/2"],
  why:"Row i runs it i − 1 times: 0 + 1 + … + (n − 1) = n(n − 1)/2. n² treats both loops as full length. n is the division's count. n(n + 1)/2 sums 1 to n instead of 0 to n − 1."},
 {t:"mc",q:"Euler's method over a fixed interval [0, T]. If you halve h, the error at T…",
  ans:"halves (global error O(h))",wrong:["drops to a quarter (local error O(h²))","stays the same","doubles, because there are twice as many steps"],
  why:"Twice as many steps each make about a quarter of the local error, so the total halves: global O(h). The quarter comes from using the local order. More steps don't add error faster than each step shrinks it."},
 {t:"fill",q:"Bisection on f(x) = x² − 2 starting from [1, 2]. What is the third midpoint?",a:1.375,tol:0.001,unit:"",
  why:"1.5: f = 0.25 > 0, keep [1, 1.5]. 1.25: f = −0.4375, keep [1.25, 1.5]. Third midpoint 1.375. Keeping the wrong half after the first step gives 1.625 or 1.75."},
 {t:"fill",q:"One Newton-Raphson step on f(x) = 2x² − 2 from x = 2.",a:1.25,tol:0.001,unit:"",
  why:"f(2) = 6, f′(2) = 4x = 8, x − f/f′ = 2 − 0.75 = 1.25. Using f′ = 2x gives 0.5, which overshoots the root."}])
];
try{XL138.forEach(l=>{if(!bq32(l.id))BUNDLE.push(l)})}catch(e){}

/* ---------- 4 · reveal cards ---------- */
/* numm-fin-1 */
rc98("numm-fin-1",0,{p:[
 {t:"p",x:"$ode45$ needs three things: a dynamics function, a time span and an initial state."},
 {t:"chain",items:["dynamics(t, x) gives $ẋ$","ode45 steps x forward","[t, x] holds every state"],hl:1},
 {t:"p",x:"The dynamics function only gives the **slope** at one instant. The integrator turns slopes into a trajectory."},
 {t:"code",l:["dynamics = @(t, x) [x(2); -9.81];","[t, x] = ode45(dynamics, [0 10], [0; 30]);"],hl:[1]}]});
/* state = [height; velocity]; dx/dt = [velocity; accel] */
rc98("numm-fin-1",1,{p:[
 {t:"p",x:"$ode45$ only solves [[first-order]] systems, so a second-order ODE needs a state vector."},
 {t:"vars",lab:"First, the state",vars:[["x_1","height (m)"],["x_2","velocity (m/s)"]]},
 {t:"eq",eq:"ẋ = [x_2; −g − c·x_2·|x_2|]",cap:"Vertical motion, gravity g, quadratic drag coefficient c (1/m)"},
 {t:"code",l:["dynamics = @(t, x) [x(2); -g - c*x(2)*abs(x(2))];"],lab:"Row 1 is the velocity, x(2)"}]});
rc98("numm-fin-1",2,{p:[
 {t:"p",x:"$[t, x] = ode45(…)$ returns a column of times and a matrix of states: row i of x is the state at $t(i)$."},
 {t:"code",l:["% x(i, :)  state at t(i)","% x(:, 1)  height at every time","% x(end, :) final state"]},
 {t:"p",x:"ode45 chooses its own times, so $x(10)$ is just the 10th stored step, not t = 10 s."},
 {t:"take",x:"Final height: **x(end, 1)**. Final velocity: **x(end, 2)**."}],
 g:{at:2,q:"After integrating over [0 10], which entry is the height at t = 10 s?",o:[["x(end, 1)",1,"Right: last row is the last time, column 1 is height."],["x(10)",0,"x(10) is the 10th entry of column 1, at whatever time ode45 stored there."],["x(end)",0,"x(end) is the last entry of the whole matrix, the final velocity."]]}});
rc98("numm-fin-1",3,{p:[
 {t:"p",x:"Exam 2 lost points here: the dynamics function was used as if it were the integrator."},
 [{t:"pc",l:"dynamics(10, x0)",c:"one slope at one instant",v:"ẋ only",warn:1},
  {t:"pc",l:"ode45(dynamics, [0 10], x0)",c:"steps from 0 to 10 s",v:"whole trajectory"}],
 {t:"take",x:"To know where the state is at t = 10 s, you must **integrate** to t = 10 s."}]});
rc98("numm-fin-1",4,{p:[
 {t:"p",x:"The Lab 3 integrators take the same inputs plus a fixed step h."},
 {t:"code",l:["[t, x] = rk4(dynamics, [0 10], x0, 0.5);","[t, x] = ode45(dynamics, [0 10], x0);"]},
 [{t:"vt",l:"rk4: accuracy set by",v:"h"},{t:"vt",l:"ode45: accuracy set by",v:"RelTol, AbsTol"}],
 {t:"p",x:"ode45 estimates its error each step and shrinks h only where the solution changes fast."}]});
/* numm-fin-2 */
rc98("numm-fin-2",0,{p:[
 {t:"p",x:"A boundary value problem gives $x(0)$ and $x(T)$. The integrator needs the full initial state, so $ẋ(0) = v$ is unknown."},
 {t:"chain",items:["guess v","integrate from [x(0); v]","r = x(T) − target","new v"],hl:2},
 {t:"p",x:"Shooting turns the BVP into a root find: find the v that makes r zero."}]});
rc98("numm-fin-2",1,{p:[
 {t:"p",x:"The residual function takes the guess and returns **one number**."},
 {t:"code",l:["function r = shooting_residual(v)","  dynamics = @(t, x) [x(2); -9.81 - 0.01*x(2)*abs(x(2))];","  [t, x] = ode45(dynamics, [0 2], [0; v]);","  r = x(end, 1) - 10;","end"],hl:[2,3]},
 {t:"p",x:"Integrate with the guess in the initial state, then compare the final height with the 10 m target."}]});
rc98("numm-fin-2",2,{p:[
 {t:"p",x:"A bracketing root finder looks for r < 0 at one end of the interval and r > 0 at the other."},
 {t:"code",lab:"Never negative, so no sign change",l:["r = abs(x(end, 1) - 10);"]},
 {t:"take",x:"Return **x(end, 1) − 10** with its sign: negative means short, positive means past the target."}],
 g:{at:1,q:"Can you return abs(x(end, 1) − 10)?",o:[["No: it hides the sign change",1,"Right: |r| ≥ 0 everywhere, so bisection can't bracket the root."],["Yes: the root is still at |r| = 0",0,"The root is there, but bisection needs r to change sign across the interval to find it."]]}});
/* bisection(f, fprime, interval, atol, maxit) per equation sheet */
rc98("numm-fin-2",3,{p:[
 {t:"code",l:["[v, info] = bisection(@shooting_residual, [], [0 50], 1e-6, 100);","v"]},
 {t:"vars",lab:"The inputs, in order",vars:[["f","a handle to the residual function"],["fprime","[], since bisection doesn't use it"],["interval","[0 50]: r < 0 at 0, r > 0 at 50"],["atol, maxit","1e-6 and 100"]]},
 {t:"p",x:"Newton-Raphson does use fprime, so it needs a real derivative there. Exam 2's rubric took a point off for leaving it out."}]});
/* v=10: 20-19.62-10=-9.62; v*=(10+19.62)/2=14.81; with drag c=0.01, v*≈15.76 */
rc98("numm-fin-2",4,{p:[
 {t:"giv",rows:[["T","2","s"],["target","10","m"],["g","9.81","m/s²"]]},
 {t:"step",f:"x(T) = vT − gT²/2",v:"no drag"},
 {t:"step",f:"r(10) = 20 − 19.62 − 10",v:"−9.620",u:"m"},
 {t:"step",f:"v = (10 + 19.62)/2",v:"14.81",u:"m/s",fin:1},
 {t:"p",x:"With drag (c = 0.01 1/m) there is no formula, so the code integrates; v comes out near 15.76 m/s."}]});
/* numm-fin-3 */
rc98("numm-fin-3",0,{p:[
 [{t:"eq",lab:"Standard form: minimize over x",eq:"f(x)"},{t:"eq",lab:"subject to",eq:"g(x) ≤ 0,  h(x) = 0"}],
 {t:"vars",vars:[["f","objective: what you minimize"],["g","inequality constraints, written ≤ 0"],["h","equality constraints, written = 0"],["x","decision variables, under “minimize”"]]},
 {t:"take",x:"Constraints never go under **minimize**. Exam 3 lost points by swapping f and the constraint."}]});
rc98("numm-fin-3",1,{p:[
 {t:"p",x:"Given $x_1 + x_2 ≥ 5$. Move everything to the side that leaves the inequality reading [[less than or equal to]] zero."},
 {t:"step",f:"x_1 + x_2 ≥ 5",v:"given"},
 {t:"step",f:"0 ≥ 5 − x_1 − x_2",v:"subtract"},
 {t:"step",f:"g(x) = 5 − x_1 − x_2 ≤ 0",v:"standard",fin:1}]});
rc98("numm-fin-3",2,{p:[
 {t:"term",s:"g",x:"An **inequality** constraint, $g(x) ≤ 0$."},
 {t:"term",s:"h",x:"An **equality** constraint, $h(x) = 0$."},
 {t:"take",x:"$x_1 + x_2 ≥ 5$ is a g, never an h. With no equalities, write **no h(x)**: the rubric gives credit for saying so."}],
 g:{at:2,q:"Is x₁ + x₂ ≥ 5 an equality constraint h?",o:[["False",1,"Right: it's an inequality, so it's a g."],["True",0,"An h forces x₁ + x₂ = 5 exactly, a different problem."]]}});
rc98("numm-fin-3",3,{p:[
 {t:"vars",lab:"First, the symbols",vars:[["σ","multiplier on the inequality g"],["λ","multiplier on an equality h"]]},
 {t:"eq",lab:"Stationarity",eq:"∇f + σ∇g = 0",cap:"At a candidate x; add λ∇h per equality h"},
 {t:"eq",lab:"Then check",eq:"g ≤ 0,  σ ≥ 0,  σg = 0"},
 {t:"p",x:"Feasibility (plus $h = 0$ for equalities), sign of σ, complementary slackness. A point is a KKT point only if **every** condition holds."}]});
/* xB=[4,1]: ∇f=[2·4, 8·1]=[8,8]; ∇g=[-1,-1]; 8-σ=0 → σ=8; g=5-4-1=0 */
rc98("numm-fin-3",4,{p:[
 {t:"giv",lab:"Exam 3: $f = x_1^2 + 4x_2^2$, $g = 5 − x_1 − x_2$",rows:[["x","[4, 1]",""],["∇f","[8, 8]",""],["∇g","[−1, −1]",""]]},
 {t:"step",f:"[8, 8] + σ[−1, −1] = 0",v:"σ = 8"},
 {t:"step",f:"g = 5 − 4 − 1",v:"0 (active)"},
 {t:"step",f:"σ ≥ 0 and σg = 0",v:"KKT point",fin:1},
 {t:"p",x:"Both rows of stationarity give the same σ. That agreement is what you check."}]});
/* xA=[1,0]: ∇f=[2(1+1),0]=[4,0], ∇g=[1,0] → σ=-4. xB=[-1,0]: ∇f=0 → σ=0, g=-2 */
rc98("numm-fin-3",5,{p:[
 {t:"p",x:"Minimize $(x_1 + 1)^2 + x_2^2$ with $g = x_1 − 1 ≤ 0$. Two candidates:"},
 [{t:"pc",l:"x = [1, 0]",c:"g = 0, active",v:"σ = −4",warn:1},
  {t:"pc",l:"x = [−1, 0]",c:"g = −2, inactive",v:"σ = 0"}],
 {t:"take",x:"A negative σ fails: f drops by moving into the feasible region. Only $[−1, 0]$ is a KKT point."}],
 g:{at:1,q:"x = [1, 0] gives σ = −4 and g = 0. KKT point?",o:[["No",1,"Right: σ must be ≥ 0."],["Yes",0,"g = 0 and σg = 0 hold, but σ < 0 breaks dual feasibility."]]}});
/* numm-fin-4 */
rc98("numm-fin-4",0,{p:[
 {t:"p",x:"$fmincon$ needs three pieces. Each takes **one column vector** x."},
 {t:"chain",items:["f = @(x) …","x0","constraints(x) → g, h"],hl:2},
 {t:"p",x:"Write $x(1)$ and $x(2)$ in code, not x1 and x2."}]});
rc98("numm-fin-4",1,{p:[
 {t:"code",l:["function [g, h] = constraints(x)","  g = 5 - x(1) - x(2);","  h = [];","end"],hl:[1]},
 {t:"p",x:"g is a **value** computed from x. Don't write ≥ or ≤ in the code: fmincon already reads g as [[at most]] zero."},
 {t:"code",lab:"Not this: a true/false test, not a value",l:["x(1) + x(2) - 5 >= 0"]}]});
rc98("numm-fin-4",2,{p:[
 {t:"code",l:["f = @(x) x(1)^2 + 4*x(2)^2;","x0 = [0; 0];","xstar = fmincon(f, x0, [], [], [], [], [], [], @constraints)"],hl:[2]},
 {t:"vars",lab:"The six []",vars:[["A, b","linear inequalities"],["Aeq, beq","linear equalities"],["lb, ub","bounds"]]},
 {t:"p",x:"No semicolon on the last line, so MATLAB prints $xstar$."}],
 g:{at:2,q:"Which input slot holds @constraints?",o:[["9th",1,"Right: f, x0, six [], then the constraints."],["3rd",0,"The 3rd slot is A, the linear-inequality matrix."]]}});
rc98("numm-fin-4",3,{p:[
 {t:"code",lab:"Wrong: computed now, before any x exists",l:["f = x(1)^2 + 4*x(2)^2;"]},
 {t:"code",lab:"Right: a function fmincon calls with x",l:["f = @(x) x(1)^2 + 4*x(2)^2;"]},
 {t:"take",x:"The objective is a **function** of x, so it starts with @(x)."}]});
/* tank: volume πr²l ≥ 1 → 1 − πr²l ≤ 0; r ≤ 0.4 → r − 0.4 ≤ 0 */
rc98("numm-fin-4",4,{p:[
 {t:"p",x:"HW 7 fuel tank, $x = [r; l]$: volume at least 1 m³ and radius at most 0.4 m."},
 {t:"code",l:["function [g, h] = constraints(x)","  r = x(1); l = x(2);","  g = [1 - pi*r^2*l; r - 0.4];","  h = [];","end"],hl:[2]},
 {t:"take",x:"Several constraints stack into a **column**, each written so the allowed side is ≤ 0."}]});
/* numm-fin-5 */
rc98("numm-fin-5",0,{p:[
 {t:"eq",lab:"Armijo test",eq:"f(x+αp) ≤ f(x) + μ_1α∇fᵀp",cap:"Fixed x and descent direction p; 0 < μ₁ < 1"},
 {t:"p",x:"The backtracking loop runs while the test [[fails]], shrinking $α ← ρα$."},
 {t:"rel",x:"Accept the first α that passes."}]});
rc98("numm-fin-5",1,{p:[
 {t:"code",l:["p = -g;","while f(x + alpha*p) > f(x) + mu_1*alpha*g'*p","  alpha = rho*alpha;","end","x = x + alpha*p;"],hl:[1]},
 {t:"p",x:"Exam 3 lost points on this line: the test was flipped and α was missing from the trial point."}]});
rc98("numm-fin-5",2,{p:[
 {t:"p",x:"Three details carry the points."},
 {t:"code",l:["x + alpha*p   % α inside, not x + p","g'*p          % row × column: one number","alpha = alpha_init;  % every outer loop"]},
 {t:"rel",x:"g'*p is a scalar, so the right side is one number to compare."}],
 g:{at:2,q:"g and p are column vectors. What is g'*p?",o:[["A scalar",1,"Right: a 1×n row times an n×1 column is 1×1."],["A vector",0,"That would be g.*p, elementwise; g'*p is a dot product."]]}});
/* f=x1²+2x2² at [2,1]: ∇f=[4,4], H=diag(2,4), p=-[4/2,4/4]=[-2,-1]; x+p=[0,0] */
rc98("numm-fin-5",3,{p:[
 {t:"code",l:["p = -H(x)\\g;","if g'*p >= 0, p = -g; end"]},
 {t:"giv",lab:"$f = x_1^2 + 2x_2^2$ at $x = [2, 1]$",rows:[["∇f","[4, 4]",""],["H","diag(2, 4)",""]]},
 {t:"step",f:"p = −[4/2, 4/4]",v:"[−2, −1]",fin:1},
 {t:"p",x:"Gradient descent goes along $[−4, −4]$. H isn't a multiple of I, so Newton turns the direction, and $x + p = [0, 0]$ is the minimum."}]});
rc98("numm-fin-5",4,{p:[
 {t:"code",l:["x = x - alpha./(epsilon + sqrt(s_hat)).*v_hat;"]},
 {t:"p",x:"Every operation is per coordinate: $./$ and $.*$, not / and *."},
 {t:"take",x:"Each coordinate gets its own step size $α/(ε + √{ŝ})$."}]});
/* numm-fin-6 */
rc98("numm-fin-6",0,{p:[
 {t:"vars",lab:"First, the symbols",vars:[["Z","one row per point: [1, x_i, x_i^2, …, x_i^m]"],["a","coefficients [a_0; a_1; …; a_m]"],["y","measured values, a column"]]},
 {t:"eq",lab:"Normal equations",eq:"ZᵀZ a = Zᵀy",cap:"Least squares, model linear in the coefficients"},
 {t:"code",l:["a = (Z'*Z)\\(Z'*y);"]}]});
rc98("numm-fin-6",1,{p:[
 {t:"code",l:["n = length(x);","Z = zeros(n, m+1);","for j = 0:m","  Z(:, j+1) = x.^j;","end"],hl:[3]},
 {t:"p",x:"MATLAB indices start at 1, so power j lives in column $j + 1$."},
 {t:"rel",x:"x² goes in column 3."}],
 g:{at:2,q:"Which column of Z holds x²?",o:[["3",1,"Right: columns hold x⁰, x¹, x² in order."],["2",0,"Column 2 holds x¹; column 1 is the constant x⁰."]]}});
rc98("numm-fin-6",2,{p:[
 {t:"eq",lab:"Coefficient of determination",eq:"r^2 = (S_t − S_r)/S_t",vars:[["S_t","spread of y about its mean ȳ"],["S_r","squared residuals about the fit"]]},
 {t:"p",x:"With similar $S_t$, points closer to the line give a [[higher]] r²."},
 {t:"vt",l:"S_t = 40, S_r = 6",v:"r² = 0.85"}]});
rc98("numm-fin-6",3,{p:[
 [{t:"pc",l:"Underfit",c:"train and test error both large",v:"low r²",warn:1},
  {t:"pc",l:"Overfit",c:"test error much higher than train",v:"train ≈ 0"}],
 {t:"take",x:"A line through curved data has **low** r² and high RMSE. Exam 3 lost points by calling it high."}]});
rc98("numm-fin-6",4,{p:[
 {t:"tbl",head:["Order","RMSE train","RMSE test"],rows:[["1","2.1","2.3"],["3","0.6","0.7"],["9","0.0","4.8"]],hi:[1,2]},
 {t:"take",x:"Choose by **test** error: order 3. An order n − 1 polynomial through n points has zero training error."}]});
/* numm-fin-7 */
rc98("numm-fin-7",0,{p:[
 {t:"p",x:"“Linear” regression means linear in the **parameters**, not in x."},
 [{t:"pc",l:"$a_0 + a_1x + a_2x^2$",c:"a weighted sum of 1, x, x²",v:"linear"},
  {t:"pc",l:"$a_0(1 − exp(−a_1x))$",c:"$a_1$ inside the exponential: fit it iteratively",v:"nonlinear",warn:1}]],
 g:{at:1,q:"Is ŷ = a₀ + a₁x + a₂x² a nonlinear regression?",o:[["No",1,"Right: it's linear in a₀, a₁, a₂, so the normal equations solve it."],["Yes",0,"It's curved in x, but every parameter multiplies a fixed function."]]}});
rc98("numm-fin-7",1,{p:[
 {t:"vars",lab:"First, the symbols",vars:[["θ","all model parameters"],["Z_{ij}","∂m(x_i; θ)/∂θ_j at the current θ"],["r_i","residual y_i − ŷ_i"]]},
 {t:"eq",lab:"Gauss-Newton",eq:"θ ← θ + α(ZᵀZ)^{-1}Zᵀr",cap:"Model linearized about the current θ"},
 {t:"p",x:"It is the normal equations again, with Z rebuilt at every iterate."}]});
rc98("numm-fin-7",2,{p:[
 [{t:"eq",lab:"Hidden layer",eq:"z = σ(W_1x + b_1)"},{t:"eq",lab:"Output",eq:"ŷ = W_2z + b_2",vars:[["σ","activation, e.g. tanh or ReLU"],["W, b","weights and biases, all in θ"]]}],
 {t:"p",x:"The last layer is linear in the features z, but the features are **learned** instead of chosen."}]});
/* x=0.5: W1x+b1=[0.5; -1+1=0]; tanh=[0.46212; 0]; ŷ=2·0.46212+0+0.5=1.42423 */
rc98("numm-fin-7",3,{p:[
 {t:"giv",rows:[["x","0.5",""],["W_1","[1; −2]",""],["b_1","[0; 1]",""],["W_2","[2, 1]",""]]},
 {t:"step",f:"W_1x + b_1",v:"[0.5; 0]"},
 {t:"step",f:"tanh(·)",v:"[0.4621; 0]"},
 {t:"step",f:"ŷ = 2(0.4621) + 0 + 0.5",v:"1.424",fin:1}]});
rc98("numm-fin-7",4,{p:[
 {t:"eq",eq:"J(θ) = (1/n)·Σ(y_i − ŷ_i)^2",cap:"Mean squared error over the n training points"},
 {t:"p",x:"Training minimizes J with Adam or gradient descent; backpropagation supplies ∇J."},
 {t:"take",x:"Test data catches overfitting. Adding $λ‖θ‖^2$ to J discourages large weights."}]});
/* numm-fin-8 · z=0.32, m=tanh(0.32)=0.309507, l=0.0081890, dl/dm=-0.180986, 1-m²=0.904205, dl/dz=-0.163649 */
rc98("numm-fin-8",0,{p:[
 {t:"p",x:"Lecture model: one tanh neuron and a squared loss."},
 {t:"chain",items:["z = wx + b","m = tanh(z)","l = (m − y)²"],hl:1},
 {t:"p",x:"The forward pass computes and **keeps** z, m and l. The backward pass reuses them."}]});
rc98("numm-fin-8",1,{p:[
 {t:"giv",rows:[["x","0.1",""],["y","0.4",""],["w","0.2",""],["b","0.3",""]]},
 {t:"step",f:"z = 0.2(0.1) + 0.3",v:"0.32"},
 {t:"step",f:"m = tanh(0.32)",v:"0.3095"},
 {t:"step",f:"l = (0.3095 − 0.4)^2",v:"0.008189",fin:1}]});
rc98("numm-fin-8",2,{p:[
 {t:"p",x:"Each link of the chain has a simple local derivative."},
 {t:"vars",vars:[["∂l/∂m","2(m − y)"],["∂m/∂z","1 − tanh^2(z) = 1 − m^2"],["∂z/∂w","x"],["∂z/∂b","1"]]},
 {t:"eq",eq:"∂l/∂w = ∂l/∂z · x",cap:"Chain rule: ∂l/∂z = ∂l/∂m · ∂m/∂z, at the forward-pass values"}]});
rc98("numm-fin-8",3,{p:[
 {t:"step",f:"∂l/∂m = 2(0.3095 − 0.4)",v:"−0.1810"},
 {t:"step",f:"∂l/∂z = −0.1810 × 0.9042",v:"−0.1636"},
 {t:"step",f:"∂l/∂w = −0.1636 × 0.1",v:"−0.01636",fin:1},
 {t:"step",f:"∂l/∂b = −0.1636 × 1",v:"−0.1636",fin:1}]});
/* b ← 0.3 − 0.5(−0.16365) = 0.38182 */
rc98("numm-fin-8",4,{p:[
 {t:"eq",eq:"θ ← θ − α∇l",cap:"One gradient step, step size α"},
 {t:"vt",l:"b with α = 0.5",v:"0.3 → 0.3818"},
 {t:"rel",x:"Both gradients are negative, so w and b go up and m rises toward y = 0.4."}],
 g:{at:1,q:"∂l/∂b = −0.1636. Does a gradient step raise or lower b?",o:[["Raise",1,"Right: subtracting a negative gradient increases b."],["Lower",0,"That's stepping along +∇l, which increases the loss."]]}});
/* numm-fin-9 · secant: 0,2 → 0.5 → 0.8 → 1.0769 */
rc98("numm-fin-9",0,{p:[
 {t:"p",x:"Trace by hand with a table: one row per iteration."},
 {t:"tbl",head:["Row","points used","f values","new x"],rows:[["1","0, 2","−2, 6","0.5"],["2","2, 0.5","6, −1.5","0.8"]],hi:[0,3]},
 {t:"take",x:"Evaluate f **fresh** for every new point. Exam 1 lost points by taking f(2) = 0, when f(2) = 6."}]});
rc98("numm-fin-9",1,{p:[
 {t:"eq",lab:"Secant",eq:"x_{i+1} = x_i − f(x_i)·Δx/Δf",vars:[["Δx","x_{i−1} − x_i"],["Δf","f(x_{i−1}) − f(x_i)"]]},
 {t:"giv",lab:"$f = 2x^2 − 2$",rows:[["x_{−1}","0",""],["x_0","2",""],["f(0)","−2",""],["f(2)","6",""]]},
 {t:"step",f:"x_1 = 2 − 6(−2)/(−8)",v:"0.5"},
 {t:"step",f:"x_2, x_3",v:"0.8, 1.077",fin:1}]});
rc98("numm-fin-9",2,{p:[
 {t:"code",l:["for i = 1:n","  s = b(i);","  for j = 1:i-1","    s = s - L(i,j)*d(j);","  end","  d(i) = s/L(i,i);","end"],hl:[3,5]},
 {t:"p",x:"Count FLOPs line by line: FLOPs per run × number of runs. The inner line costs 2, the division costs 1."}]});
/* Σ_{i=1}^{n}(i−1)=n(n−1)/2; 2·that=n(n−1); +n = n² */
rc98("numm-fin-9",3,{p:[
 {t:"step",f:"inner: 2 × n(n − 1)/2",v:"n(n − 1)"},
 {t:"step",f:"division: 1 × n",v:"n"},
 {t:"step",f:"total",v:"n^2 → O(n^2)",fin:1},
 {t:"rel",x:"The division runs once per row: n times."}],
 g:{at:3,q:"How many times does d(i) = s/L(i,i) run?",o:[["n",1,"Right: it sits in the outer loop only."],["n(n − 1)/2",0,"That's the inner line's count; the division isn't inside the j loop."]]}});
rc98("numm-fin-9",4,{p:[
 {t:"p",x:"Local error is per step; global error builds up over the whole interval."},
 {t:"tbl",head:["Method","local","global","halve h → global"],rows:[["Euler","O(h^2)","O(h)","÷ 2"],["RK4","O(h^5)","O(h^4)","÷ 16"]],hi:[0,3]},
 {t:"take",x:"Questions about error at the end of an interval use the **global** order. Exam 2 used the local one."}]});

/* ---------- 5 · Seth's check list ---------- */
try{TF48.unshift({b:"b138",k:"fin138",t:"Final exam prep: Numerical methods",c:"Nine new lessons (numm-fin-1 … 9) tailored to Exams 1–3: ode45, shooting, standard form and KKT, fmincon, line search, regression, neural nets, backprop, tracing. Code boxes on cards and questions.",go:["lesson","numm-fin-1"]})}catch(e){}
