/* ===== v139 (2026-12-03): Final exam prep, part 2: write the code yourself =====
   Seth: "Ok what can you do to make it better for my test? I'm bad at the coding."
   b138 taught the code by recognition (spot the bug, pick the line, order the lines). The exam is handwritten,
   so this build adds production practice: write it, then check it.
   1. Typed code answers. Text fill answers were lowercased, had commas stripped from the typed side only, and
      allowed 1–2 typos, so "x(end, 1)" could never match and "X" matched "x". A fill question with cf:1 now
      compares code: spaces ignored, case kept, a trailing semicolon ignored, curly quotes typed by a phone
      keyboard read as ', and no typo allowance. Typing the whole line ("f = @(x) …") also counts when the
      blank is only the right-hand side. The input box is monospace and says "Type the code".
   2. Five lessons in Numerical methods → Final exam prep, branch "Write it from scratch" (numm-fin-10 … 14).
      Cards follow one pattern: the exam-style task and template → "write it on paper first" → the answer
      revealed a few lines at a time, with what the rubric checks. Questions are mostly typed code with the
      surrounding lines shown (q.code from b138), plus spot-the-bug.
      Covers every coding pattern in the practice exams and Exams 1–3: MATLAB basics; bisection bracket
      update, Newton loop, root finder on f′ for a minimum, newton_sys; dynamics, an Euler integrator, a Heun
      step, shooting from a blank page; Lab 4 optimizer calls, Armijo from scratch, fmincon with an equality;
      linear and Gauss-Newton regression code, r², RMSE, polyfit order.
      Interfaces from the course equation sheet (Lab 2 solvers, Lab 3 integrators, ode45, newton_sys,
      Lab 4 optimizers, fmincon). New ids only; numbers re-derived in comments. */
try{FB.ver="b139"}catch(e){}
try{NEWS.unshift({d:"2026-12-03",t:["Numerical methods → Final exam prep: five “write it from scratch” lessons. Write the code on paper, reveal the answer line by line, then type the missing code yourself."]})}catch(e){}

/* ---------- 1 · typed code answers ---------- */
function cnorm139(s){return String(s==null?"":s).replace(/[‘’′´`]/g,"'").replace(/[“”]/g,'"').replace(/[−–]/g,"-").replace(/\s+/g,"").replace(/;+$/,"")}
try{const _of139=okFill;okFill=function(x,v){if(x&&x.cf&&Array.isArray(x.a)){const t=cnorm139(v),m=t.match(/^[A-Za-z_][\w(),:]*=(?!=)(.+)$/);
 return x.a.some(a=>{const n=cnorm139(a);return n===t||(m&&n===m[1])})}return _of139.apply(this,arguments)}}catch(e){}
try{const s=document.createElement("style");s.textContent=`.lesson input.fill.cf139{font:500 15px "JetBrains Mono",ui-monospace,monospace}`;document.head.appendChild(s)}catch(e){}
try{const _sq139=showQ;showQ=function(){const r=_sq139.apply(this,arguments);try{const x=SS.qs[SS.i];if(x&&x.cf){const i=document.getElementById("ans");if(i){i.classList.add("cf139");i.placeholder="Type the code"}document.querySelectorAll(".lesson .workbtn").forEach(w=>w.remove())}}catch(e){}return r}}catch(e){}
/* wrapped code lines keep their own indentation (b138 wrapped back to the left edge) */
try{code138=function(lines,hl,lab){hl=hl||[];return `<div class="code98">${lab?`<span class="lab98">${esc98(lab)}</span>`:""}${(lines||[]).map((t,i)=>{t=String(t);const n=t.match(/^ */)[0].length;return `<code${hl.includes(i)?' class="hl"':""} style="padding-left:calc(10px + ${n+2}ch)">${esc98(t.slice(n))||" "}</code>`}).join("")}</div>`}}catch(e){}

/* ---------- 2 · lessons ---------- */
const L139=(id,lv,title,plain,demo,eqs,cards,qs)=>({id,sub:"numm",subName:"Numerical methods",field:"Mathematics",section:"Final exam prep",branch:"Write it from scratch",lv,title,req:[],plain,cards,eqs,demo,qs});
const XL139=[
/* ===== numm-fin-10 · MATLAB basics ===== */
L139("numm-fin-10",2,"MATLAB you need cold","Handles, indexing, elementwise operators, loops and function files: the syntax every exam answer is built from.","x:code-matlab-2",[],[
 "A function handle stores a function so it can be passed around: f = @(x) x^3 - 2; defines it and f(2) evaluates it (6). @sin and @myfun are handles to named functions. Pass the handle, not a call.",
 "Column vectors use semicolons, [1; 2]; rows use commas, [1, 2]. x(end) is the last entry, A(i, j) one entry, A(i, :) row i, A(:, j) column j, and x(end, 1) the last row of column 1.",
 "Dot operators act entry by entry: .*, ./, .^. Without the dot, * and ^ are matrix operations. ' transposes, and A\\b solves A x = b.",
 "Loops and tests: for i = 1:n … end, while condition … end, if … elseif … else … end. Not equal is ~=, and/or are && and ||.",
 "A function file starts function [out1, out2] = name(in1, in2) and ends with end. Outputs are returned by assigning them by name; there is no return-a-value statement. A line without a semicolon prints its result."],[
 {t:"fill",cf:1,q:"Define f(x) = x³ − 2 as an anonymous function.",code:["f = ___"],a:["@(x) x^3 - 2","@(x) x.^3 - 2","@(x) -2 + x^3"],unit:"",
  why:"@(x) makes it a function of x: f = @(x) x^3 - 2;. Writing f = x^3 - 2 computes a number from an x that may not exist. x.^3 also works and handles vectors."},
 {t:"fill",cf:1,q:"x is a column vector. Write its last entry.",code:["last = ___"],a:["x(end)","x(end, 1)","x(end, :)","x(length(x))","x(numel(x))"],unit:"",
  why:"end inside the parentheses means the last index: x(end). x(n) needs n defined first; x[end] uses brackets, which MATLAB doesn't use for indexing."},
 {t:"fill",cf:1,q:"Write column 2 of the matrix A.",code:["c = ___"],a:["A(:, 2)"],unit:"",
  why:"The colon means every row: A(:, 2). A(2, :) is row 2. A(2) is a single entry (the 2nd in column order)."},
 {t:"mc",mono:1,q:"x = [1; 2; 3]. Which line squares each entry?",ans:"y = x.^2;",wrong:["y = x^2;","y = x*x;","y = x'*x;"],
  why:".^ squares entry by entry, giving [1; 4; 9]. x^2 is a matrix power and errors for a 3×1 vector. x*x is a 3×1 times 3×1 product, a size error. x'*x is the dot product, the scalar 14."},
 {t:"fill",cf:1,q:"Solve A x = b for x in one line.",code:["x = ___"],a:["A\\b","inv(A)*b"],unit:"",
  why:"A\\b solves the system by elimination. inv(A)*b also gives x but forms the inverse first, which costs more and loses accuracy. b/A solves x A = b, a different system."},
 {t:"spot",q:"Which line of this function file is wrong?",lines:["function r = residual(v)","  r = v^2 - 4;","  return r;","end"],bad:2,
  why:"MATLAB returns whatever is in the output variable named in the first line, r. return takes no value and only ends the function early, so return r; is an error. Delete that line."},
 {t:"fill",cf:1,q:"Write the test “a is not equal to b”.",code:["if ___"],a:["a ~= b","~(a == b)"],unit:"",
  why:"MATLAB writes not-equal as ~=. != is C and Python syntax, which MATLAB rejects. a = b assigns instead of comparing."},
 {t:"order",mono:1,q:"Put these lines in order: halve alpha until it drops below 0.01.",items:["alpha = 1;","while alpha >= 0.01","  alpha = alpha/2;","end"],
  why:"alpha needs a value before the test, the body halves it, and end closes the loop. The loop stops at 1/128 = 0.0078."}]),

/* ===== numm-fin-11 · roots and Newton ===== */
L139("numm-fin-11",3,"Write it: root finders and Newton","Bracket update, Newton loop, a minimum through f′, and a system with newton_sys.","newton",[],[
 "Practice Exam 1: fill in bisection's bracket update. Keep the sign change inside: replace the endpoint whose f value has the same sign as f(x_m).",
 "Newton's method from scratch: start at x0, repeat dx = −f(x)/f′(x), x = x + dx, and return when |dx| < atol.",
 "A minimum of f is a root of f′. Give the root finder f′ (and f″ for its derivative slot), never f itself, then check f″ > 0.",
 "newton_sys(f, J, x0, atol, maxit) needs f returning a column and J returning the Jacobian, row i holding ∂fᵢ/∂xⱼ. For x₁² + x₂² = 4 and x₁ = x₂ from [1; 1], it converges to [1.414; 1.414].",
 "By hand for x³ − 2 from x0 = 2: x1 = 2 − 6/12 = 1.5, x2 = 1.5 − 1.375/6.75 = 1.296, and εa = |1.296 − 1.5|/1.296 = 15.71%."],[
 {t:"fill",cf:1,q:"Complete bisection's bracket update.",code:["x_m = (x_l + x_u)/2;","if sign(f(x_m)) == sign(f(x_u))","  ___","else","  x_l = x_m;","end"],a:["x_u = x_m"],unit:"",
  why:"f(x_m) has the same sign as f(x_u), so the sign change is between x_l and x_m: move x_u to x_m. Moving x_l would throw away the root."},
 {t:"spot",q:"Which line of this Newton loop is wrong?",lines:["x = x0;","for k = 1:maxit","  dx = -fp(x)/f(x);","  x = x + dx;","  if abs(dx) < atol, return; end","end"],bad:2,
  why:"The step is −f(x)/f′(x): dx = -f(x)/fp(x). This line has the fraction upside down. The update, stopping test and loop are right."},
 {t:"mc",mono:1,q:"Find the minimum of f(x) = x⁴ − 3x² + x in [1, 2] with a Lab 2 solver. Which line?",
  ans:"[x, info] = bisection(@(x) 4*x^3 - 6*x + 1, [], [1, 2], 1e-6, 100);",
  wrong:["[x, info] = bisection(@(x) x^4 - 3*x^2 + x, [], [1, 2], 1e-6, 100);","[x, info] = bisection(4*x^3 - 6*x + 1, [], [1, 2], 1e-6, 100);","[x, info] = bisection(@(x) 4*x^3 - 6*x + 1, [], 1, 2, 1e-6);"],
  why:"The minimum is where f′ = 4x³ − 6x + 1 = 0, and f′(1) = −1 < 0 < f′(2) = 21. Passing f finds f = 0 instead. The function must be a handle. The interval is one two-element vector, so 1, 2 shifts every argument."},
 {t:"fill",cf:1,q:"Write the Jacobian handle for f(x) = [x(1)^2 + x(2)^2 - 4; x(1) - x(2)].",code:["J = @(x) ___"],a:["[2*x(1), 2*x(2); 1, -1]","[2*x(1) 2*x(2); 1 -1]","[2*x(1), 2*x(2); 1 -1]","[2*x(1) 2*x(2); 1, -1]"],unit:"",
  why:"Row 1 is ∂f₁/∂x₁, ∂f₁/∂x₂ = 2x₁, 2x₂; row 2 is ∂f₂/∂x₁, ∂f₂/∂x₂ = 1, −1. A semicolon starts row 2; the transpose (columns per equation) is the common slip."},
 {t:"fill",q:"Newton on f(x) = x³ − 2 from x0 = 2. What is x2?",a:1.296,tol:0.003,unit:"",
  why:"x1 = 2 − 6/12 = 1.5. f(1.5) = 1.375, f′(1.5) = 6.75, so x2 = 1.5 − 0.2037 = 1.296. Stopping at x1 = 1.5 is one iteration short."},
 {t:"fill",q:"Same run. What is the approximate percent relative error εa after the second iteration?",a:15.71,tol:0.005,unit:"%",
  why:"εa = |x2 − x1|/|x2| × 100 = 0.2037/1.296 × 100 = 15.71%. Dividing by x1 instead gives 13.58%."},
 {t:"mc",q:"Why does Newton's method fail for f(x) = x³ − 2 from x0 = 0?",ans:"f′(0) = 0, so the tangent is flat and the step divides by zero",
  wrong:["f(0) is negative, so there is no sign change","The root is irrational","Newton needs a bracket and x0 = 0 isn't one"],
  why:"dx = −f/f′ = −(−2)/0. A sign change matters to bisection, not Newton. Irrational roots are fine. Newton needs a start, not a bracket."}]),

/* ===== numm-fin-12 · ODE code ===== */
L139("numm-fin-12",3,"Write it: ODE code","Dynamics for any system, an Euler integrator, a Heun step and shooting from a blank page.","euler",[],[
 "Pendulum θ̈ = −(g/L) sin θ: with state x = [θ; θ̇], dynamics = @(t, x) [x(2); -(g/L)*sin(x(1))];. Row 1 is the angle's rate; sin acts on the angle x(1).",
 "An explicit Euler integrator with the Lab 3 interface stores one state per row: x(i+1, :) = x(i, :) + h*dynamics(t(i), x(i, :)')'. The transposes turn the stored row into the column that dynamics expects, and back.",
 "One Heun step: k1 = dynamics(t, x); k2 = dynamics(t + h, x + k1*h); x = x + h*(k1 + k2)/2. The second slope is taken at the end of a trial Euler step.",
 "Shooting for ẍ = 0.05(x − 20), x(0) = 40, x(10) = 200: the residual integrates from [40; v] over [0 10] and returns x(end, 1) − 200. The slope that hits is v = 4.127.",
 "A 2D projectile with drag (state [z; y; ż; ẏ]) uses the speed √(ż² + ẏ²) = norm(x(3:4)): f = @(t, x) [x(3); x(4); -c*norm(x(3:4))*x(3); -g - c*norm(x(3:4))*x(4)];.",
 "Implicit Euler takes the slope at the new point: x₁ = x₀ + h·f(t₁, x₁). For ẋ = −λx that gives x₁ = x₀/(1 + hλ): with λ = 100, h = 0.05, x₁ = 1/6 = 0.1667, where explicit Euler gives −4."],[
 {t:"fill",cf:1,q:"Pendulum θ̈ = −(g/L) sin θ, state x = [θ; θ̇]. Complete row 2.",code:["dynamics = @(t, x) [x(2); ___];"],a:["-(g/L)*sin(x(1))","-g/L*sin(x(1))","-(g*sin(x(1)))/L","-g*sin(x(1))/L"],unit:"",
  why:"Row 2 is θ̈ = −(g/L) sin θ, and θ is x(1). sin(x(2)) takes the sine of the rate; dropping the minus sign makes the pendulum fall away from the bottom."},
 {t:"spot",q:"An Euler integrator. Which line is wrong?",lines:["t = (0:h:T)';","x(1, :) = x0';","for i = 1:length(t)","  x(i+1, :) = x(i, :) + h*dynamics(t(i), x(i, :)')';","end"],bad:2,
  why:"With length(t) times there are length(t) − 1 steps. Looping to length(t) adds a row past t = T. Use for i = 1:length(t)-1."},
 {t:"fill",cf:1,q:"Complete Heun's second slope.",code:["k1 = dynamics(t, x);","k2 = ___;","x = x + h*(k1 + k2)/2;"],a:["dynamics(t + h, x + k1*h)","dynamics(t + h, x + h*k1)"],unit:"",
  why:"Heun's second slope is at the end of a trial Euler step: time t + h, state x + h·k1. The midpoint method would use t + h/2 and x + k1·h/2."},
 {t:"fill",cf:1,q:"Shooting for x(10) = 200. Complete the residual's last line.",code:["function r = shooting_residual(v)","  dynamics = @(t, x) [x(2); 0.05*(x(1) - 20)];","  [t, x] = ode45(dynamics, [0 10], [40; v]);","  r = ___;","end"],a:["x(end, 1) - 200","200 - x(end, 1)"],unit:"",
  why:"Final x minus the boundary value (either order works, but no abs): x(end, 1) - 200. x(end) alone is the final ẋ, not x."},
 {t:"fill",q:"For ẍ = 0.05(x − 20), x(0) = 40, x(10) = 200, the exact answer is y = x − 20 = 20 cosh(kt) + B sinh(kt), k = √0.05. What initial slope v = ẋ(0) does shooting find?",a:4.127,tol:0.003,unit:"",
  why:"y(10) = 180: 20 cosh(2.236) + B sinh(2.236) = 180, so B = (180 − 94.63)/4.625 = 18.46 and v = Bk = 4.127. Forgetting the factor k gives 18.46."},
 {t:"mc",mono:1,q:"State [z; y; ż; ẏ], gravity −g in y, drag −c·v·(velocity) with v the speed. Which dynamics?",
  ans:"@(t, x) [x(3); x(4); -c*norm(x(3:4))*x(3); -g - c*norm(x(3:4))*x(4)]",
  wrong:["@(t, x) [x(3); x(4); -c*norm(x(1:2))*x(3); -g - c*norm(x(1:2))*x(4)]","@(t, x) [x(1); x(2); -c*norm(x(3:4))*x(3); -g - c*norm(x(3:4))*x(4)]","@(t, x) [x(3); x(4); -c*norm(x(3:4))*x(3); g - c*norm(x(3:4))*x(4)]"],
  why:"The rates of position are the velocities x(3), x(4), and drag uses the speed norm(x(3:4)). norm(x(1:2)) is the distance from the origin. Rows [x(1); x(2)] make position grow at a rate equal to position. +g pulls upward."},
 {t:"fill",q:"Implicit Euler on ẋ = −100x, x(0) = 1, h = 0.05. What is x after one step?",a:0.1667,tol:0.003,unit:"",
  why:"x1 = x0 + h(−100x1), so x1 = 1/(1 + 5) = 0.1667. Explicit Euler gives 1 − 5 = −4, which is unstable at this h."}]),

/* ===== numm-fin-13 · optimization code ===== */
L139("numm-fin-13",4,"Write it: optimization code","Call the Lab 4 optimizers with a gradient handle, write Armijo from scratch, and set up fmincon with an equality.","cmPaths",["optstep","kktpen"],[
 "Practice Exam 3: minimize f = 2x₁² + x₂² with Adam from [1; 2]. The optimizer takes the gradient as a handle of a column vector: grad_f = @(x) [4*x(1); 2*x(2)];, then [xstar, path] = adam(grad_f, [1; 2], 1e-6, 1000, 0.3, 0.9, 0.999, 1e-8);.",
 "The line-search optimizers also take f, and Newton takes the Hessian handle: H = @(x) [4, 0; 0, 2]; for this quadratic, constant because f is quadratic.",
 "Gradient descent with Armijo from scratch: while norm(grad_f(x)) > tol, set g, p = −g and α = α_init; shrink α while Armijo fails; step x = x + αp.",
 "fmincon with an equality: minimize x₁² + x₂² with x₁ + 2x₂ = 4 and x₁ ≥ 1. constraints returns g = 1 − x(1) and h = x(1) + 2*x(2) − 4. The answer is x = [1; 1.5], f = 3.25."],[
 {t:"fill",cf:1,q:"Write the gradient handle for f = 2x₁² + x₂².",code:["grad_f = ___;"],a:["@(x) [4*x(1); 2*x(2)]"],unit:"",
  why:"∇f = [4x₁; 2x₂], as a column and a function of x. [4*x(1), 2*x(2)] is a row, which breaks the column updates inside the optimizer."},
 {t:"mc",mono:1,q:"Equation-sheet interface: [x, path] = adam(grad_f, x0, tol, maxit, alpha, gamma_v, gamma_s, epsilon). Which call is right?",
  ans:"[xstar, path] = adam(grad_f, [1; 2], 1e-6, 1000, 0.3, 0.9, 0.999, 1e-8);",
  wrong:["[xstar, path] = adam(f, [1; 2], 1e-6, 1000, 0.3, 0.9, 0.999, 1e-8);","[xstar, path] = adam(grad_f, [1, 2], 1e-6, 1000, 0.3, 0.9, 0.999, 1e-8);","[xstar, path] = adam(grad_f(x), [1; 2], 1e-6, 1000, 0.3, 0.9, 0.999, 1e-8);"],
  why:"Adam needs the gradient, not f. Handles take a column vector, so x0 = [1; 2], not a row. grad_f(x) evaluates the gradient once (and x may not exist) instead of passing the handle."},
 {t:"fill",cf:1,q:"Write the Armijo loop test, using g, p, alpha and mu_1.",code:["g = grad_f(x); p = -g; alpha = alpha_init;","while ___","  alpha = rho*alpha;","end","x = x + alpha*p;"],
  a:["f(x + alpha*p) > f(x) + mu_1*alpha*g'*p","f(x + alpha*p) > f(x) + mu_1*alpha*p'*g","f(x + alpha*p) > f(x) + alpha*mu_1*g'*p","f(x + alpha*p) > f(x) + mu_1*alpha*(g'*p)","f(x + alpha*p) > f(x) + mu_1*alpha*(p'*g)","f(x + alpha*p) > f(x) - mu_1*alpha*g'*g","f(x + alpha*p) > f(x) + mu_1*alpha*dot(g, p)","f(x + alpha*p) > f(x) + mu_1*alpha*dot(p, g)","f(x + alpha*p) - f(x) > mu_1*alpha*g'*p"],unit:"",
  why:"Loop while Armijo fails: the trial value is above the sufficient-decrease line. <= would loop while the step is already acceptable; f(x + p) never changes as α shrinks."},
 {t:"fill",cf:1,q:"Constraint x₁ + 2x₂ = 4. Complete the constraints function.",code:["function [g, h] = constraints(x)","  g = 1 - x(1);","  h = ___;","end"],a:["x(1) + 2*x(2) - 4","4 - x(1) - 2*x(2)"],unit:"",
  why:"An equality is h(x) = 0, so either sign works: x(1) + 2*x(2) - 4. Writing it as a g would allow x₁ + 2x₂ < 4 too."},
 {t:"fill",q:"Minimize x₁² + x₂² with x₁ + 2x₂ = 4 and x₁ ≥ 1. What is f at the solution?",a:3.25,tol:0.002,unit:"",
  why:"Without x₁ ≥ 1 the closest point on the line is [0.8, 1.6], which breaks x₁ ≥ 1. So x₁ = 1 is active, x₂ = (4 − 1)/2 = 1.5 and f = 1 + 2.25 = 3.25. f = 3.2 at [0.8, 1.6] ignores the inequality."},
 {t:"spot",q:"Newton's method on f = 2x₁² + x₂². Which line is wrong?",lines:["f = @(x) 2*x(1)^2 + x(2)^2;","grad_f = @(x) [4*x(1); 2*x(2)];","H = @(x) [4*x(1), 0; 0, 2*x(2)];","[x, path] = newtons_method_line_search(grad_f, [1; 2], 1e-6, 100, f, H, 1, 0.5, 1e-4);"],bad:2,
  why:"The Hessian is the second derivatives: ∂²f/∂x₁² = 4 and ∂²f/∂x₂² = 2, constants. This line copied the gradient into the diagonal."},
 {t:"mc",mono:1,q:"Inequality x₁ ≥ 1 in the constraints function:",ans:"g = 1 - x(1);",wrong:["g = x(1) - 1;","g = x(1) >= 1;","h = x(1) - 1;"],
  why:"g ≤ 0 must mean x₁ ≥ 1, so g = 1 − x₁. x(1) − 1 allows x₁ ≤ 1. A comparison returns true/false, not a value. An h forces x₁ = 1 exactly."}]),

/* ===== numm-fin-14 · regression code ===== */
L139("numm-fin-14",3,"Write it: regression code","Build Z, solve, score with r² and RMSE, and write a Gauss-Newton step.","cmR2",["linfit"],[
 "A straight-line fit from scratch: Z = [ones(n, 1), x]; then a = (Z'*Z)\\(Z'*y); gives a = [a0; a1].",
 "Score it in code: yhat = Z*a; Sr = sum((y - yhat).^2); St = sum((y - mean(y)).^2); r2 = (St - Sr)/St; rmse = sqrt(mean((y - yhat).^2));.",
 "Gauss-Newton for ŷ = a0(1 − e^(−a1x)): yhat and r = y − yhat, then Z = [1 - exp(-a(2)*x), a(1)*x.*exp(-a(2)*x)] and a = a + (Z'*Z)\\(Z'*r). Every product of two data vectors needs .*.",
 "Fit on training data, score on test data: p = polyfit(x_train, y_train, 3); yhat = polyval(p, x_test);. polyfit lists the highest power first, the reverse of a = [a0; a1; …]."],[
 {t:"fill",cf:1,q:"Build Z for a straight-line fit (x is a column of n points).",code:["n = length(x);","Z = ___;"],a:["[ones(n, 1), x]","[ones(n, 1) x]","[ones(size(x)), x]","[ones(size(x)) x]","[x.^0, x]","[x.^0 x]"],unit:"",
  why:"Column 1 is all ones (for a0) and column 2 is x (for a1). [1, x] puts a single 1 beside a column, a size error. ones(1, n) is a row."},
 {t:"fill",cf:1,q:"Sr and St are computed. Write r².",code:["r2 = ___;"],a:["(St - Sr)/St","1 - Sr/St","1 - (Sr/St)"],unit:"",
  why:"r² = (St − Sr)/St, the fraction of the spread explained. Sr/St is the part left unexplained."},
 {t:"fill",cf:1,q:"Write the RMSE of predictions yhat against data y.",code:["rmse = ___;"],a:["sqrt(mean((y - yhat).^2))","sqrt(mean((yhat - y).^2))","sqrt(sum((y - yhat).^2)/n)","sqrt(sum((y - yhat).^2)/length(y))","sqrt(sum((yhat - y).^2)/n)"],unit:"",
  why:"Square each residual (.^2), average, then take the root. (y - yhat)^2 without the dot is a matrix power, an error for a column. Leaving out sqrt gives the mean squared error."},
 {t:"spot",q:"A Gauss-Newton step for ŷ = a0(1 − e^(−a1x)). Which line is wrong?",lines:["yhat = a(1)*(1 - exp(-a(2)*x));","r = y - yhat;","Z = [1 - exp(-a(2)*x), a(1)*x*exp(-a(2)*x)];","a = a + (Z'*Z)\\(Z'*r);"],bad:2,
  why:"x and exp(-a(2)*x) are both columns, so their product needs .*: a(1)*x.*exp(-a(2)*x). With * it's a column times a column, a size error. The other lines are right."},
 {t:"mc",q:"polyfit(x, y, 2) returns p = [2, -3, 1]. What is the constant term a0?",ans:"1",wrong:["2","−3","0"],
  why:"polyfit orders coefficients from the highest power down: 2x² − 3x + 1, so a0 = 1. Reading p in a = [a0; a1; a2] order gives 2."},
 {t:"fill",q:"A fit to 3 points has Sr = 0.1667. What is its RMSE?",a:0.2357,tol:0.005,unit:"",
  why:"RMSE = √(Sr/n) = √(0.1667/3) = 0.2357. √0.1667 = 0.408 forgets to average over n."},
 {t:"mc",mono:1,q:"Z is n×2 and a is 2×1. Which line gives the predictions?",ans:"yhat = Z*a;",wrong:["yhat = a*Z;","yhat = Z.*a;","yhat = Z\\a;"],
  why:"An n×2 times a 2×1 gives the n×1 predictions. a*Z is 2×1 times n×2, a size error. Z.*a multiplies entry by entry (an n×2 matrix by implicit expansion). Z\\a solves a system."},
 {t:"fill",cf:1,q:"p came from polyfit on the training data. Predict at the test points.",code:["p = polyfit(x_train, y_train, 3);","yhat = ___;","rmse_test = sqrt(mean((y_test - yhat).^2));"],a:["polyval(p, x_test)"],unit:"",
  why:"polyval evaluates the polynomial with coefficients p at x_test. polyval(p, x_train) scores the training data, which hides overfitting. p*x_test multiplies a 1×4 by a column, a size error."}])
];
try{XL139.forEach(l=>{if(!bq32(l.id))BUNDLE.push(l)})}catch(e){}

/* ---------- 3 · reveal cards: task → write it → answer in pieces ---------- */
const W139={t:"take",x:"Write it on paper first. Then tap to check."};
/* numm-fin-10 */
rc98("numm-fin-10",0,{p:[
 {t:"code",l:["f = @(x) x^3 - 2;   % define","f(2)                % evaluates to 6"]},
 {t:"p",x:"$@sin$ is a handle to sin; $@myfun$ is a handle to a function file. Solvers take **handles**."},
 [{t:"code",lab:"Right: pass the handle",l:["[x, info] = bisection(f, [], [1, 2], 1e-6, 100);"]},
  {t:"code",lab:"Wrong: f(x) is a number, not a function",l:["[x, info] = bisection(f(x), [], [1, 2], 1e-6, 100);"]}]]});
rc98("numm-fin-10",1,{p:[
 {t:"code",l:["v = [1; 2; 3];   % column (semicolons)","w = [1, 2, 3];   % row (commas)"]},
 {t:"code",l:["x(end)      % last entry","A(i, :)     % row i","A(:, j)     % column j","x(end, 1)   % last row, column 1"]},
 {t:"take",x:"Solvers and dynamics use **columns**: write $[x0; v]$, not $[x0, v]$."}]});
/* x=[1;2;3]: x.^2=[1;4;9]; x'*x=14 */
rc98("numm-fin-10",2,{p:[
 {t:"code",l:["x .* y    x ./ y    x.^2   % entry by entry","A * x     A'        A\\b    % matrix ops"]},
 {t:"p",x:"For $x = [1; 2; 3]$:"},
 [{t:"vt",l:"x.^2",v:"[1; 4; 9]"},{t:"vt",l:"x'*x",v:"14"},{t:"vt",l:"x^2",v:"error"}]],
 g:{at:2,q:"x = [1; 2; 3]. What does x.^2 give?",o:[["[1; 4; 9]",1,"Right: the dot squares each entry."],["14",0,"14 is x'*x, the dot product."]]}});
rc98("numm-fin-10",3,{p:[
 {t:"code",l:["for i = 1:n","  ...","end","while norm(g) > tol","  ...","end"]},
 {t:"code",l:["if a ~= b && c > 0","  ...","elseif c == 0","  ...","else","  ...","end"]},
 {t:"p",x:"Not equal is $~=$; $==$ compares, $=$ assigns."}]});
rc98("numm-fin-10",4,{p:[
 {t:"code",l:["function [g, h] = constraints(x)","  g = 5 - x(1) - x(2);","  h = [];","end"],hl:[0]},
 {t:"p",x:"Outputs are returned by **assigning them by name**. There is no $return g$; every output named in line 1 must get a value."},
 {t:"take",x:"No semicolon at the end of a line means MATLAB prints the result. The exam uses that: $xstar = …$ with no semicolon prints xstar."}]});
/* numm-fin-11 */
rc98("numm-fin-11",0,{p:[
 {t:"code",lab:"Practice Exam 1: fill in the update",l:["while (x_u - x_l) > atol","  x_m = (x_l + x_u)/2;","  % fill in the endpoint update","end"],hl:[2]},
 W139,
 {t:"code",l:["  if sign(f(x_m)) == sign(f(x_u))","    x_u = x_m;","  else","    x_l = x_m;","  end"]},
 {t:"take",x:"Replace the endpoint whose f has the **same sign** as $f(x_m)$, so the sign change stays inside."}]});
rc98("numm-fin-11",1,{p:[
 {t:"p",x:"Task: write $newton(f, fp, x0, atol, maxit)$ from the equation-sheet pseudocode."},
 W139,
 {t:"code",l:["function x = newton(f, fp, x0, atol, maxit)","  x = x0;","  for k = 1:maxit","    dx = -f(x)/fp(x);","    x = x + dx;","    if abs(dx) < atol, return; end","  end","end"],hl:[3]},
 {t:"p",x:"$return$ ends the function early; x already holds the answer."}]});
/* f'(1)=4-6+1=-1, f'(2)=32-12+1=21 */
rc98("numm-fin-11",2,{p:[
 {t:"p",x:"Practice Exam 2: $f(x) = x^4 − 3x^2 + x$ has a minimum in [1, 2]. Find it with a Lab 2 solver."},
 W139,
 {t:"code",l:["fp  = @(x) 4*x^3 - 6*x + 1;","fpp = @(x) 12*x^2 - 6;","[x, info] = bisection(fp, fpp, [1, 2], 1e-6, 100);"],hl:[2]},
 {t:"take",x:"Give the solver **f′**, not f: a minimum is where f′ = 0. $f′(1) = −1$ and $f′(2) = 21$, so [1, 2] brackets it."}],
 g:{at:2,q:"Which function goes into the root finder?",o:[["f′",1,"Right: the minimum is a root of f′."],["f",0,"That finds where f = 0, not where f is smallest."]]}});
/* f=[x1²+x2²−4; x1−x2], root x1=x2=√2=1.414 */
rc98("numm-fin-11",3,{p:[
 {t:"p",x:"Solve $x_1^2 + x_2^2 = 4$ and $x_1 = x_2$ with the Lab 2 Newton solver for systems, starting at [1; 1]."},
 W139,
 {t:"code",l:["f = @(x) [x(1)^2 + x(2)^2 - 4; x(1) - x(2)];","J = @(x) [2*x(1), 2*x(2); 1, -1];","[x, info] = newton_sys(f, J, [1; 1], 1e-8, 50);"],hl:[1]},
 {t:"rel",x:"Row i of J holds the derivatives of $f_i$. Answer: [1.414; 1.414]."}]});
/* x1=2−6/12=1.5; x2=1.5−1.375/6.75=1.2963; εa=0.2037/1.2963=15.71% */
rc98("numm-fin-11",4,{p:[
 {t:"giv",lab:"$f = x^3 − 2$, $f′ = 3x^2$",rows:[["x_0","2",""],["f(2)","6",""],["f′(2)","12",""]]},
 {t:"step",f:"x_1 = 2 − 6/12",v:"1.5"},
 {t:"step",f:"x_2 = 1.5 − 1.375/6.75",v:"1.296"},
 {t:"step",f:"ε_a = |1.296 − 1.5|/1.296",v:"15.71 %",fin:1}]});
/* numm-fin-12 */
rc98("numm-fin-12",0,{p:[
 {t:"p",x:"Task: pendulum $θ̈ = −(g/L) sin θ$. Write dynamics for ode45."},
 W139,
 {t:"code",l:["% state x = [theta; theta_dot]","dynamics = @(t, x) [x(2); -(g/L)*sin(x(1))];"],hl:[1]},
 {t:"take",x:"Row 1 is the rate of row 1 of the state, $x(2)$. The sine acts on the **angle**, $x(1)$."}]});
rc98("numm-fin-12",1,{p:[
 {t:"p",x:"Task: write an explicit Euler integrator with the Lab 3 interface."},
 W139,
 {t:"code",l:["function [t, x] = euler(dynamics, tspan, x0, h)","  t = (tspan(1):h:tspan(2))';","  x = zeros(length(t), length(x0));","  x(1, :) = x0';","  for i = 1:length(t)-1","    x(i+1, :) = x(i, :) + h*dynamics(t(i), x(i, :)')';","  end","end"],hl:[5]},
 {t:"p",x:"Rows store states; dynamics takes a column, so transpose in and out. The loop stops at $length(t) − 1$."}]});
rc98("numm-fin-12",2,{p:[
 {t:"p",x:"Task: one step of Heun's method (no iteration)."},
 W139,
 {t:"code",l:["k1 = dynamics(t, x);","k2 = dynamics(t + h, x + k1*h);","x  = x + h*(k1 + k2)/2;","t  = t + h;"],hl:[1]},
 {t:"rel",x:"Second slope at the end of a trial Euler step; average the two."}]});
/* y=x−20: y(0)=20, y(10)=180, k=√0.05=0.22361; B=(180−20cosh(2.2361))/sinh(2.2361)=18.459; v=Bk=4.127 */
rc98("numm-fin-12",3,{p:[
 {t:"p",x:"Practice Exam 2: $ẍ = 0.05(x − 20)$, $x(0) = 40$, $x(10) = 200$. Write the residual and the solve."},
 W139,
 {t:"code",l:["function r = shooting_residual(v)","  dynamics = @(t, x) [x(2); 0.05*(x(1) - 20)];","  [t, x] = ode45(dynamics, [0 10], [40; v]);","  r = x(end, 1) - 200;","end"],hl:[2,3]},
 [{t:"code",l:["[v, info] = secant(@shooting_residual, [], [0, 20], 1e-6, 50);"]},{t:"vt",l:"Slope that hits",v:"v = 4.127"}]]});
rc98("numm-fin-12",4,{p:[
 {t:"p",x:"Practice Exam 2: projectile with state $[z; y; ż; ẏ]$, gravity and quadratic drag."},
 W139,
 {t:"code",l:["f = @(t, x) [x(3); x(4); ...","  -c*norm(x(3:4))*x(3); ...","  -g - c*norm(x(3:4))*x(4)];"],hl:[1,2]},
 {t:"take",x:"Speed is $norm(x(3:4))$, the **velocity** entries. $...$ continues a line in MATLAB."}]});
/* numm-fin-13 */
rc98("numm-fin-13",0,{p:[
 {t:"p",x:"Practice Exam 3: minimize $f = 2x_1^2 + x_2^2$ with Adam from [1; 2], α = 0.3, tol 10⁻⁶."},
 W139,
 {t:"code",l:["grad_f = @(x) [4*x(1); 2*x(2)];","[xstar, path] = adam(grad_f, [1; 2], 1e-6, ...","  1000, 0.3, 0.9, 0.999, 1e-8);"],hl:[0]},
 {t:"take",x:"Adam takes the **gradient** handle, returning a column, not f."}]});
rc98("numm-fin-13",1,{p:[
 {t:"p",x:"The line-search optimizers also need f; Newton also needs the Hessian handle."},
 {t:"code",l:["f = @(x) 2*x(1)^2 + x(2)^2;","H = @(x) [4, 0; 0, 2];","[x, path] = newtons_method_line_search(grad_f, ...","  [1; 2], 1e-6, 100, f, H, 1, 0.5, 1e-4);"],hl:[1]},
 {t:"rel",x:"A quadratic has a constant Hessian: second derivatives 4 and 2."}]});
rc98("numm-fin-13",2,{p:[
 {t:"p",x:"Task: gradient descent with Armijo backtracking, from a blank page."},
 W139,
 {t:"code",l:["function x = gd_armijo(f, grad_f, x, a0, rho, mu_1, tol)","  while norm(grad_f(x)) > tol","    g = grad_f(x); p = -g; alpha = a0;","    while f(x + alpha*p) > f(x) + mu_1*alpha*g'*p","      alpha = rho*alpha;","    end","    x = x + alpha*p;","  end","end"],hl:[3]},
 {t:"p",x:"Two loops: the outer one moves x, the inner one shrinks α while Armijo fails."}]});
/* min x1²+x2² on x1+2x2=4: (0.8,1.6) violates x1≥1 → x1=1, x2=1.5, f=3.25 */
rc98("numm-fin-13",3,{p:[
 {t:"p",x:"Task: minimize $x_1^2 + x_2^2$ with $x_1 + 2x_2 = 4$ and $x_1 ≥ 1$."},
 W139,
 {t:"code",l:["function [g, h] = constraints(x)","  g = 1 - x(1);","  h = x(1) + 2*x(2) - 4;","end","f = @(x) x(1)^2 + x(2)^2;","xstar = fmincon(f, [0; 0], [], [], [], [], [], [], @constraints)"],hl:[1,2]},
 {t:"vt",l:"Answer, x₁ ≥ 1 active",v:"x = [1; 1.5], f = 3.25"}]});
/* numm-fin-14 */
rc98("numm-fin-14",0,{p:[
 {t:"p",x:"Task: fit $y = a_0 + a_1x$ to column vectors x and y by least squares."},
 W139,
 {t:"code",l:["n = length(x);","Z = [ones(n, 1), x];","a = (Z'*Z)\\(Z'*y);   % a = [a0; a1]"],hl:[1]}]});
rc98("numm-fin-14",1,{p:[
 {t:"p",x:"Task: report r² and RMSE for that fit."},
 W139,
 {t:"code",l:["yhat = Z*a;","Sr = sum((y - yhat).^2);","St = sum((y - mean(y)).^2);","r2 = (St - Sr)/St;","rmse = sqrt(mean((y - yhat).^2));"]},
 {t:"take",x:"Square **with a dot**: .^ squares each residual; plain ^ is a matrix power."}]});
rc98("numm-fin-14",2,{p:[
 {t:"p",x:"Task: one Gauss-Newton step for $ŷ = a_0(1 − exp(−a_1x))$, with $a = [a_0; a_1]$."},
 W139,
 {t:"code",l:["yhat = a(1)*(1 - exp(-a(2)*x));","r = y - yhat;","Z = [1 - exp(-a(2)*x), a(1)*x.*exp(-a(2)*x)];","a = a + (Z'*Z)\\(Z'*r);"],hl:[2]},
 {t:"rel",x:"Column j of Z is $∂ŷ/∂a_j$ at every data point."}]});
rc98("numm-fin-14",3,{p:[
 {t:"code",l:["p = polyfit(x_train, y_train, 3);","yhat = polyval(p, x_test);","rmse_test = sqrt(mean((y_test - yhat).^2));"]},
 {t:"p",x:"Fit on training data, score on test data."},
 {t:"take",x:"$polyfit$ lists the **highest power first**: $p = [a_3, a_2, a_1, a_0]$."}],
 g:{at:2,q:"polyfit(x, y, 2) returns [2, -3, 1]. Which is a₀?",o:[["1",1,"Right: the constant comes last."],["2",0,"2 multiplies x²; polyfit starts at the highest power."]]}});

/* ---------- 4 · Seth's check list ---------- */
try{TF48.unshift({b:"b139",k:"fin139",t:"Final exam prep 2: write it from scratch",c:"Five lessons (numm-fin-10 … 14): write on paper, reveal line by line, then type the missing code. Typed code is checked exactly (spaces ignored, case matters).",go:["lesson","numm-fin-10"]})}catch(e){}

/* implicit Euler card added after the checker found q6 untaught. x1 = 1/(1+100·0.05) = 0.1667 */
rc98("numm-fin-12",5,{p:[
 {t:"eq",lab:"Implicit Euler",eq:"x_1 = x_0 + h·f(t_1, x_1)",cap:"Slope taken at the new point; solve for x₁"},
 {t:"step",f:"ẋ = −λx:  x_1 = x_0/(1 + hλ)",v:"linear case"},
 [{t:"vt",l:"Implicit, λ = 100, h = 0.05",v:"0.1667"},{t:"vt",l:"Explicit, same h",v:"−4"}],
 {t:"rel",x:"Implicit decays like the true solution; explicit blows up at this h."}]});
