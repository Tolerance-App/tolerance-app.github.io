/* ===== v140 (2026-12-04): Final exam prep reveal cards line up again =====
   Found during the Phase 5b numm check (docs/LAUNCH_PLAN.md).
   1. b138/b139 numbered their rc98 entries from the first content card, but LS puts the "In plain English" card at
      index 0 (index.html build()). So in numm-fin-1 … 14 every reveal card showed one slot early: the plain-English
      card never appeared, and the last card fell back to plain text. This layer moves each lesson's entries up
      by one before build() attaches them, then gives card 0 its own short intro (the lesson's plain line,
      revealed in 2–3 pieces). No numbers on these cards, so nothing to re-derive. Guess on fin-2, 6, 11; Fill on fin-7.
   cards/qs/ids untouched. */
try{FB.ver="b140"}catch(e){}
try{NEWS.unshift({d:"2026-12-04",t:["Final exam prep (Numerical methods): each lesson's opening card is back, and its last card now reveals step by step like the rest."]})}catch(e){}

/* ---------- 1 · shift b138/b139 entries up one slot ---------- */
try{for(let i=1;i<=14;i++){const id="numm-fin-"+i,m=RC98[id];if(!m)continue;const n={};Object.keys(m).forEach(k=>{n[+k+1]=m[k]});RC98[id]=n}}catch(e){}

/* ---------- 2 · card 0 intros ---------- */
/* numm-fin-1 · plain line, split into the two halves of an ODE answer */
rc98("numm-fin-1",0,{p:[
 {t:"p",x:"An ODE question on the exam has two halves: describe the system, then integrate it."},
 {t:"take",x:"The dynamics function gives a **slope**. ode45 turns slopes into a **trajectory**."}]});
/* numm-fin-2 · Guess: how to fill the missing initial value (answered by the take) */
rc98("numm-fin-2",0,{p:[
 {t:"p",x:"Some problems give the state at both ends: a starting height, and a height to hit at time T."},
 {t:"p",x:"An integrator needs the whole initial state, so one starting value is missing."},
 {t:"take",x:"Shooting **guesses** the missing value, integrates, and corrects the guess with a root finder."}],
 g:{at:2,q:"How do you get the missing starting value?",o:[["Guess it, integrate, then correct the guess",1,"Right: each guess gives a miss at time T, and a root finder drives the miss to zero."],["Integrate backward from time T",0,"The end state is only partly known too, so integrating backward has the same gap."],["Set it to zero",0,"A zero start generally misses the end condition."]]}});
/* numm-fin-3 */
rc98("numm-fin-3",0,{p:[
 {t:"p",x:"Before checking whether a point is optimal, write every problem the same way."},
 {t:"take",x:"Standard form: **minimize f** subject to **g ≤ 0**."},
 {t:"p",x:"Then a candidate point passes or fails four conditions: the KKT check."}]});
/* numm-fin-4 */
rc98("numm-fin-4",0,{p:[
 {t:"p",x:"fmincon needs three things from you."},
 {t:"chain",items:["a handle for f","a starting point","constraints(x) returns g, h"],hl:2},
 {t:"take",x:"The constraints function returns **values** at x, not inequalities."}]});
/* numm-fin-5 */
rc98("numm-fin-5",0,{p:[
 {t:"p",x:"Three update rules come up again and again on the exam."},
 [{t:"vt",l:"Armijo",v:"shrink α"},{t:"vt",l:"Newton",v:"H p = −g"}],
 {t:"take",x:"Adam's update is **elementwise**: each coordinate gets its own step size."}]});
/* numm-fin-6 · Guess: which error judges a model (answered by the take) */
rc98("numm-fin-6",0,{p:[
 {t:"p",x:"A regression answer has two parts: compute the fit, then judge it."},
 {t:"chain",items:["fill Z by columns","solve the normal equations","score the model"],hl:1},
 {t:"take",x:"Judge a model by its error on **test** data."}],
 g:{at:2,q:"Which error tells you whether the model is good?",o:[["Error on test data",1,"Right: data the fit never saw shows whether it generalizes."],["Error on training data",0,"Training error can reach zero by overfitting."],["Error on the first data point",0,"One point says little about the whole fit."]]}});
/* numm-fin-7 · Fill: "iteratively" (relation word) */
rc98("numm-fin-7",0,{p:[
 {t:"p",x:"Some models put their parameters inside a nonlinear function, like $y = a·e^{bx}$."},
 {t:"p",x:"No single linear solve gives those parameters, so you fit them [[iteratively]]."},
 {t:"take",x:"A neural network is the same idea with **many** parameters."}]});
/* numm-fin-8 */
rc98("numm-fin-8",0,{p:[
 {t:"p",x:"Backpropagation is the chain rule, run in a fixed order."},
 {t:"chain",items:["forward: compute and keep values","backward: multiply local derivatives","one derivative per parameter"],hl:1},
 {t:"take",x:"Keep the forward values: the backward pass reuses them."}]});
/* numm-fin-9 */
rc98("numm-fin-9",0,{p:[
 {t:"p",x:"Tracing questions reward a careful table more than clever math."},
 {t:"take",x:"Evaluate f **fresh** each row, and count each line times the number of times it runs."}]});
/* numm-fin-10 */
rc98("numm-fin-10",0,{p:[
 {t:"p",x:"Every exam answer is built from the same few pieces of MATLAB."},
 {t:"code",lab:"A handle, indexing, a loop",l:["f = @(x) x.^2 - 2;","v = x(end, 1);","for i = 1:n, s = s + i; end"]},
 {t:"take",x:"Know these by heart, so exam time goes to the method."}]});
/* numm-fin-11 · Guess: what Newton updates (answered by the take) */
rc98("numm-fin-11",0,{p:[
 {t:"p",x:"Root-finding code is a short loop around one update line."},
 {t:"take",x:"Bracket methods update an **interval**. Newton updates a single **point**."},
 {t:"p",x:"A minimum is a root of f′, and a system of equations uses newton_sys."}],
 g:{at:1,q:"What does Newton's method update each step?",o:[["A single estimate x",1,"Right: x moves to where the tangent line crosses zero."],["An interval [a, b]",0,"That's bisection and false position."],["The function f",0,"f stays fixed; only the estimate moves."]]}});
/* numm-fin-12 */
rc98("numm-fin-12",0,{p:[
 {t:"p",x:"ODE code from a blank page follows one template."},
 {t:"chain",items:["dynamics(t, x)","loop over the steps","x = x + h·slope"],hl:2},
 {t:"take",x:"Euler, Heun and shooting all reuse the same **dynamics** function."}]});
/* numm-fin-13 */
rc98("numm-fin-13",0,{p:[
 {t:"p",x:"Optimization code questions are mostly about what you pass in."},
 {t:"take",x:"The Lab 4 optimizers take a **gradient handle**. fmincon takes f and a constraints function."}]});
/* numm-fin-14 */
rc98("numm-fin-14",0,{p:[
 {t:"p",x:"Regression code comes down to four moves."},
 {t:"chain",items:["build Z","solve for a","score: r², RMSE","Gauss-Newton step"],hl:0},
 {t:"take",x:"Z has one **column per basis function** and one row per data point."}]});

try{TF48.unshift({b:"b140",k:"fin140",t:"Final exam prep: cards line up again",c:"In numm-fin-1 … 14 the plain-English opening card was missing and the last card was plain text. Each lesson now opens with a short intro and every card reveals step by step.",go:["lesson","numm-fin-1"]})}catch(e){}
