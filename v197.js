/* ===== v197 (2026-12-06): Calculus I, II and III cards get more Fill words =====
   Courses through the audits (docs/LEARNING_DESIGN.md → "Auditing cards"): tools/fluency.py and tools/fillpick.py,
   every pick and flag judged by hand.
   1. 100 cards rewritten as rc98 overrides (Calc 1: 28, Calc 2: 42, Calc 3: 30). Cards only: `cards`, `qs`, lesson ids
      and question order untouched. Each card's comment says what changed.
   2. Fill words added where a sentence states a relation (equals, differs, grows, cancels, steepest…); free or
      noun blanks dropped or swapped; long sentences and 4+ math-chip sentences split.
   No values changed. */
try{FB.ver="b197"}catch(e){}
try{TF48.unshift({b:"b197",k:"cc197",t:"Calculus I–III: more fill-ins",c:"100 cards reworded or given a fill-in word (two antiderivatives differ only by a constant; reordering preserves an absolutely convergent sum). See if the blanks feel fair.",go:["lesson","calc2-series-3"]})}catch(e){}

/* ---- Calculus I ---- */
/* calc1-functions-1 card 4: Fill [[depends on]]; reworded */
rc98("calc1-functions-1",3,{"p": [{"t": "p", "x": "A beam model takes a load and gives back a deflection."}, {"t": "p", "x": "The deflection [[depends on]] the load you pick. A heating model works the same way, from time to temperature."}]});
/* calc1-limits-1 card 2: Fill [[outputs]] */
rc98("calc1-limits-1",1,{"p": [{"t": "p", "x": "The **domain** is the set of inputs the function accepts."}, {"t": "p", "x": "The **range** is the set of [[outputs]] those inputs actually produce."}]});
/* calc1-limits-1 card 5: Fill [[positive]]; the inequality after it gives it away */
rc98("calc1-limits-1",4,{"p": [{"t": "p", "x": "Let the inner rule be $g(x)=x−3$ and the outer rule be $f(u)=ln(u)$, where $u$ is its input."}, {"t": "p", "x": "The logarithm accepts only [[positive]] inputs, so $x−3>0$."}, {"t": "eq", "eq": "x>3"}]});
/* calc1-limits-2 card 2: 5 math chips in one sentence cut to 3; no Fill ("close" was too easy) */
rc98("calc1-limits-2",1,{"p": [{"t": "p", "x": "Let $a$ be the input approached and $L$ the proposed limit."}, {"t": "p", "x": "Taking inputs near enough to $a$, but never at it, must put $f(x)$ as close to $L$ as you like."}, {"t": "eq", "eq": "lim_{x→a} f(x) = L"}]});
/* calc1-limits-3 card 1: Fill [[different]]; reworded */
rc98("calc1-limits-3",0,{"p": [{"t": "p", "x": "You can approach a point from the left or from the right."}, {"t": "p", "x": "The two sides can head to [[different]] values, or the outputs can grow without bound."}]});
/* calc1-limits-4 card 1: Fill [[share]]; reworded ("above" was too obvious) */
rc98("calc1-limits-4",0,{"p": [{"t": "p", "x": "Near a target input, trap a hard expression between two simpler ones."}, {"t": "p", "x": "When the two simpler ones [[share]] a limit, the trapped expression has that limit too."}]});
/* calc1-continuity-1 card 2: Fill [[equal]] */
rc98("calc1-continuity-1",1,{"p": [{"t": "p", "x": "At the target input, the function must have a defined value."}, {"t": "p", "x": "Its two-sided limit must exist and be finite."}, {"t": "p", "x": "That limit must [[equal]] the function value."}]});
/* calc1-continuity-1 card 3: Fill [[different]]; reworded */
rc98("calc1-continuity-1",2,{"p": [{"t": "p", "x": "A **jump** has left and right limits that are both finite but [[different]]."}, {"t": "p", "x": "A **removable discontinuity** has a finite limit and a missing or mismatched value."}]});
/* calc1-continuity-3 card 2: Fill [[inside]] */
rc98("calc1-continuity-3",1,{"p": [{"t": "p", "x": "The **extreme value theorem** gives an absolute maximum and an absolute minimum under those conditions."}, {"t": "p", "x": "Either one can sit [[inside]] the interval or at an included endpoint."}, {"t": "p", "x": "A closed, bounded interval like $[a,b]$ is called **compact**."}]});
/* calc1-continuity-3 card 4: Fill [[lower]] (picker add) */
rc98("calc1-continuity-3",3,{"p": [{"t": "p", "x": "Choose input points whose values get closer and closer to the least upper bound."}, {"t": "p", "x": "Because the interval is closed and bounded, some of those points bunch up at an input inside it."}, {"t": "p", "x": "Continuity makes the function value at that input equal to the bound. Apply the same argument to the [[lower]] bound."}]});
/* calc1-derivative-rules-4 card 2: Fill [[implies]] */
rc98("calc1-derivative-rules-4",1,{"p": [{"t": "p", "x": "The second derivative is the derivative of the first. Repeat the operation wherever the needed derivatives exist."}, {"t": "p", "x": "Differentiability [[implies]] continuity at the point. A continuous function can still have a **corner**: a sharp turn in the graph, like $|x|$ at $0$."}]});
/* calc1-implicit-1 card 1: drop [[equation]] (already on screen); Fill [[changes]] instead */
rc98("calc1-implicit-1",0,{"p": [{"t": "p", "x": "An equation can link two variables without solving for either one."}, {"t": "p", "x": "Differentiating it still shows how one [[changes]] when the other does."}]});
/* calc1-implicit-4 card 2: Fill [[afterward]]; split into two short steps */
rc98("calc1-implicit-4",1,{"p": [{"t": "p", "x": "Write the constraint using variables that depend on the same independent variable, often time."}, {"t": "p", "x": "Differentiate with respect to that variable first. Plug in the values at the instant of interest [[afterward]]."}]});
/* calc1-applications-1 card 2: Fill [[equals]]; 4 math chips cut to 2 */
rc98("calc1-applications-1",1,{"p": [{"t": "p", "x": "Let $f$ be continuous on $[a,b]$ and differentiable inside it."}, {"t": "p", "x": "At some interior input $c$, the instantaneous rate [[equals]] the endpoint average rate."}, {"t": "eq", "eq": "f′(c) = (f(b)−f(a))/(b−a)"}]});
/* calc1-applications-1 card 4: Fill [[matches]]; "Otherwise" sentence reworded (grammar, dense) */
rc98("calc1-applications-1",3,{"p": [{"t": "p", "x": "Subtract the line through the endpoint values from the function."}, {"t": "p", "x": "The remainder has equal endpoint values. If it is constant, its rate is zero throughout."}, {"t": "p", "x": "Otherwise, it has an interior maximum or minimum, where its derivative is zero. There the original slope [[matches]] the slope of the line."}]});
/* calc1-applications-3 card 1: Fill [[best]]; grammar ("the best") */
rc98("calc1-applications-3",0,{"p": [{"t": "p", "x": "A derivative helps find candidates for the [[best]] feasible choice."}, {"t": "p", "x": "It can also predict the output change from a small input adjustment."}]});
/* calc1-applications-3 card 2: dense sentence split; no Fill */
rc98("calc1-applications-3",1,{"p": [{"t": "p", "x": "Define the objective and the feasible inputs first."}, {"t": "p", "x": "Interior points where the derivative is zero are candidates. So are points where it is undefined, and any included endpoints."}, {"t": "take", "x": "Compare the feasible candidates to find the best value."}]});
/* calc1-applications-3 card 3: drop [[local]] (already on screen); Fill [[worse]] */
rc98("calc1-applications-3",2,{"p": [{"t": "p", "x": "Near reference input $a$, let $Δx$ be a small input change. Use the local slope $f′(a)$."}, {"t": "eq", "eq": "f(a+Δx) ≈ f(a)+f′(a)Δx", "cap": "differentiable at the reference input"}, {"t": "p", "x": "The approximation is good near $a$ and can get [[worse]] farther away."}]});
/* calc1-applications-4 card 1: Fill [[different]] */
rc98("calc1-applications-4",0,{"p": [{"t": "p", "x": "A quotient limit and a root-finding iteration ask [[different]] questions."}, {"t": "p", "x": "The limit asks what values approach. The iteration asks where the function is zero."}]});
/* calc1-applications-4 card 4: swap [[tangent line]] (a noun) for [[farther]] */
rc98("calc1-applications-4",3,{"p": [{"t": "p", "x": "Newton’s next estimate is where the tangent line crosses zero."}, {"t": "p", "x": "A poor tangent model or tiny nonzero derivative can throw the next estimate [[farther]] from the root."}]});
/* calc1-integrals-1 card 2: Fill [[shrinks]]; reworded (odd word order) */
rc98("calc1-integrals-1",1,{"p": [{"t": "p", "x": "Split the interval into pieces. In each piece, multiply a sample function value by the piece's width."}, {"t": "p", "x": "Add the contributions. Their limit as the widest piece [[shrinks]] to zero defines the definite integral."}]});
/* calc1-integrals-2 card 2: Fill [[differ]] */
rc98("calc1-integrals-2",1,{"p": [{"t": "p", "x": "An antiderivative $F$ of $f$ satisfies $F′(x)=f(x)$, with prime denoting the derivative."}, {"t": "p", "x": "On an interval, any two antiderivatives [[differ]] only by a constant, since their difference has derivative zero."}]});
/* calc1-integrals-3 card 1: Fill [[undo]]; reworded */
rc98("calc1-integrals-3",0,{"p": [{"t": "p", "x": "Accumulation adds up values over an interval. Differentiation reads off a local rate."}, {"t": "p", "x": "For a continuous integrand, the two [[undo]] each other: the running total's rate is the integrand."}]});
/* calc1-integrals-4 card 4: Fill [[reverses]] */
rc98("calc1-integrals-4",3,{"p": [{"t": "p", "x": "Substitution [[reverses]] the chain rule by transforming the differential along with the input."}, {"t": "p", "x": "Averaging divides total accumulation by the span over which it accumulated."}]});
/* calc1-continuity-4 card 1: Fill [[shared]] */
rc98("calc1-continuity-4",0,{"p": [{"t": "p", "x": "Ask for a fixed output accuracy everywhere on the domain."}, {"t": "p", "x": "Uniform continuity calls for one input tolerance [[shared]] across all locations."}]});
/* calc1-applications-2 card 2: Fill [[compare]] */
rc98("calc1-applications-2",1,{"p": [{"t": "p", "x": "At an interior **critical point**, the first derivative is zero or undefined."}, {"t": "p", "x": "For an absolute extremum, [[compare]] candidate values with values at included endpoints."}]});
/* calc1-continuity-2 card 2: Fill [[between]] */
rc98("calc1-continuity-2",1,{"p": [{"t": "p", "x": "Take a continuous function on a closed interval."}, {"t": "p", "x": "The **intermediate value theorem** guarantees an input for every output [[between]] its endpoint outputs."}]});
/* calc1-derivative-rules-1 card 2: Fill [[divided by]] */
rc98("calc1-derivative-rules-1",1,{"p": [{"t": "p", "x": "Let $x$ be the input and $h$ a nonzero increment. The output change is $Δf=f(x+h)−f(x)$."}, {"t": "p", "x": "The average rate is the output change [[divided by]] $h$. Call it $Q(h)=Δf/h$."}, {"t": "eq", "eq": "f′(x) = lim_{h→0} Q(h)", "cap": "when this limit exists"}]});

/* ---- Calculus II ---- */
/* calc2-integration-1 card 1: Fill [[easier]]; long piece tightened */
rc98("calc2-integration-1",0,{"p": [{"t": "p", "x": "A product inside an integral can be hard to integrate as written."}, {"t": "p", "x": "Integration by parts trades it for a boundary term and a new integral, which can be [[easier]]. At definite bounds, evaluate the product at both limits to get the boundary term."}]});
/* calc2-integration-1 card 2: Fill [[swapped]] */
rc98("calc2-integration-1",1,{"p": [{"t": "p", "x": "Let $u$ and $v$ be differentiable functions of $x$ with continuous derivatives. Write $du=u′dx$ and $dv=v′dx$."}, {"t": "eq", "eq": "∫ u dv = uv − ∫ v du", "cap": "Indefinite integrals, up to a constant"}, {"t": "take", "x": "Keep the product $uv$. Subtract the integral with the roles of differentiation and integration [[swapped]]."}]});
/* calc2-integration-2 card 2: Fill [[twice]] (picker add) */
rc98("calc2-integration-2",1,{"p": [{"t": "p", "x": "For whole-number powers of sine and cosine, an odd power lets you save one factor to serve as the derivative in a substitution."}, {"t": "p", "x": "For an odd sine power, set $u=cos(x)$. Save one sine factor for $du=−sin(x) dx$."}, {"t": "p", "x": "Rewrite the remaining sine pairs using $sin^2(x)=1−cos^2(x)$. For an odd cosine power, set $u=sin(x)$ so $du=cos(x) dx$."}, {"t": "take", "x": "If both powers are even, a half-angle identity rewrites a square in terms of cosine at [[twice]] the original angle."}]});
/* calc2-integration-3 card 1: Fill [[depends on]] */
rc98("calc2-integration-3",0,{"p": [{"t": "p", "x": "A root of a sum or difference of squares can be awkward to integrate."}, {"t": "p", "x": "**Trigonometric substitution** replaces $x$ with an expression involving an angle. The identity you need [[depends on]] the sign and order of the squares."}]});
/* calc2-integration-3 card 2: 4 math chips cut to 3; no Fill */
rc98("calc2-integration-3",1,{"p": [{"t": "p", "x": "For $√{a^2 − x^2}$, take $a$ as a fixed positive number and an angle $θ$ in radians."}, {"t": "eq", "eq": "x = a sin(θ)", "cap": "x and a are dimensionless, |x| ≤ a"}, {"t": "p", "x": "For example, with $a=5$ and $θ=π/6$, the sine is $1/2$ and $x=2.5$."}]});
/* calc2-integration-3 card 4: Fill [[before]] */
rc98("calc2-integration-3",3,{"p": [{"t": "p", "x": "The Pythagorean identity turns the expression under the root into a perfect square."}, {"t": "eq", "eq": "1 − sin^2(θ) = cos^2(θ)", "cap": "θ is the substitution angle in radians"}, {"t": "take", "x": "Choose the substitution and angle range, then replace $x$ and $dx$ [[before]] integrating."}, {"t": "p", "x": "With an indefinite integral, use **back substitution** to express the result in $x$ again."}]});
/* calc2-integration-4 card 1: Fill [[simpler]] */
rc98("calc2-integration-4",0,{"p": [{"t": "p", "x": "A rational expression is a polynomial divided by another polynomial."}, {"t": "p", "x": "Partial fractions rewrite its fractional part as a sum of terms with [[simpler]] denominators. Each term is then easier to integrate."}]});
/* calc2-integration-4 card 2: Fill [[lower]] (picker add) */
rc98("calc2-integration-4",1,{"p": [{"t": "p", "x": "The degree is the highest power with a nonzero coefficient."}, {"t": "p", "x": "If the numerator degree is at least the denominator degree, use polynomial division first."}, {"t": "take", "x": "The fraction left over is **proper**. Its numerator degree is [[lower]] than its denominator degree."}]});
/* calc2-integration-4 card 4: 4 math chips cut to 2; no Fill */
rc98("calc2-integration-4",3,{"p": [{"t": "p", "x": "Split $1/[x(x+1)]$ into $A/x+B/(x+1)$, valid for $x≠0,−1$. Multiply through by the original denominator."}, {"t": "eq", "eq": "1 = A(x+1) + Bx", "cap": "The polynomial identity holds for all x"}, {"t": "p", "x": "**Coefficient matching** equates coefficients of the same power. The constant gives $A=1$ and the coefficient of $x$ gives $A+B=0$."}, {"t": "step", "f": "B = −A", "v": "−1", "fin": 1}]});
/* calc2-improper-numerical-1 card 1: dense first sentence reworded; keep [[finite]] */
rc98("calc2-improper-numerical-1",0,{"p": [{"t": "p", "x": "An integral adds up contributions over an interval."}, {"t": "p", "x": "The interval can extend forever and the total can still be [[finite]]."}, {"t": "p", "x": "If the contributions sum to a fixed number as the interval grows, that number is the integral."}]});
/* calc2-improper-numerical-1 card 4: Fill [[grows]] (picker add) */
rc98("calc2-improper-numerical-1",3,{"p": [{"t": "p", "x": "For $p=2$, the integrand is $1/x^2$, with antiderivative $−1/x$."}, {"t": "step", "f": "[−1/x]_{1}^{b}", "v": "1 − 1/b"}, {"t": "step", "f": "b → ∞", "v": "1", "fin": 1}, {"t": "take", "x": "The **tail** is the contribution beyond the cutoff $b$. Here it is $1/b$, which shrinks as the cutoff [[grows]]."}]});
/* calc2-improper-numerical-2 card 1: Fill [[look like]] */
rc98("calc2-improper-numerical-2",0,{"p": [{"t": "p", "x": "An interior **singularity** is a point inside the interval where the integrand is undefined or grows unbounded nearby."}, {"t": "p", "x": "Opposite signs on the two sides can make cancellation [[look like]] convergence. Cutoff choices matter at the singularity."}]});
/* calc2-improper-numerical-2 card 4: Fill [[diverges]] */
rc98("calc2-improper-numerical-2",3,{"p": [{"t": "p", "x": "For the same $1/x$ example, the left integral is $ln(ε)$ and the right integral is $−ln(ε)$."}, {"t": "p", "x": "Neither side has a finite limit. The ordinary improper integral therefore [[diverges]]."}]});
/* calc2-improper-numerical-3 card 4: 4 math chips cut to 2 per sentence; no Fill */
rc98("calc2-improper-numerical-3",3,{"p": [{"t": "p", "x": "Take dimensionless $f(x)=x^2$ on $[0,2]$ with two subintervals. Then $h=1$ and the samples are $0,1,4$."}, {"t": "step", "f": "(0 + 4·1 + 4)/3", "v": "8/3", "fin": 1}, {"t": "p", "x": "Trapezoids integrate straight lines exactly. Simpson integrates quadratics exactly and also cubics, because the cubic term about the midpoint integrates to zero on a symmetric pair."}]});
/* calc2-improper-numerical-4 card 1: Fill [[agree]] */
rc98("calc2-improper-numerical-4",0,{"p": [{"t": "p", "x": "Refinement means taking samples closer together. Two estimates that [[agree]] can still share a bias."}, {"t": "p", "x": "Check how the estimated error changes with spacing before relying on the extra digits."}]});
/* calc2-improper-numerical-4 card 4: Fill [[grows]]; reworded */
rc98("calc2-improper-numerical-4",3,{"p": [{"t": "p", "x": "In the **asymptotic regime**, the leading error controls the rate of change on fine grids. A singularity or limited smoothness can spoil the rate."}, {"t": "p", "x": "**Roundoff** is error from limited-precision arithmetic. Its share [[grows]] on very fine grids and can hide the expected change."}, {"t": "take", "x": "**Richardson extrapolation** combines estimates from two grid spacings to cancel the leading error. A difference between grids alone gives no exact error."}]});
/* calc2-applications-1 card 2: Fill [[switch]] */
rc98("calc2-applications-1",1,{"p": [{"t": "p", "x": "An **intersection** is where the functions agree. Split at intersections where the graphs [[switch]] order."}, {"t": "p", "x": "On each stretch, integrate the upper value minus the lower value with respect to $x$. Then add the areas."}]});
/* calc2-applications-2 card 1: Fill [[across]]; "around it" comes after the blank */
rc98("calc2-applications-2",0,{"p": [{"t": "p", "x": "A region sweeps out a solid when rotated around a line, the **axis of rotation**."}, {"t": "p", "x": "You can sum slices [[across]] the axis or layers around it. Choose a direction that makes the dimensions easy to express."}]});
/* calc2-applications-2 card 4: duplicated "to" phrase fixed (grammar); no Fill */
rc98("calc2-applications-2",3,{"p": [{"t": "p", "x": "Rotate $0≤y≤x$ for $0≤x≤1$ about the $x$-axis. Each disk has radius $x$ with no hole."}, {"t": "eq", "eq": "A(x) = πx^2", "cap": "Cross-sectional area for dimensionless coordinates"}, {"t": "p", "x": "Integrate the disk area over $0≤x≤1$ to add up the slices and get the volume."}, {"t": "step", "f": "[πx^3/3]_{0}^{1}", "v": "π/3", "fin": 1}]});
/* calc2-applications-4 card 1: Fill [[divided by]]; reworded */
rc98("calc2-applications-4",0,{"p": [{"t": "p", "x": "A **first moment** adds each piece's length, area, or mass multiplied by its signed position from a reference line."}, {"t": "p", "x": "A **centroid** is the geometric balance point of a shape: its first moment [[divided by]] its total length or area."}]});
/* calc2-applications-4 card 2: 4 math chips in one sentence split up; no Fill */
rc98("calc2-applications-4",1,{"p": [{"t": "p", "x": "For a line, the density $ρ(x)$ is mass per unit length. A short piece has mass $dm=ρ(x)dx$."}, {"t": "eq", "eq": "x̄ = (∫ x dm)/(∫ dm)", "cap": "Center of mass = first mass moment / positive total mass"}, {"t": "p", "x": "Take $ρ(x)=2x$ on $[0,1]$. The mass is $1$ and the mass moment is $2/3$, so the balance point is $x̄=2/3$."}]});
/* calc2-series-1 card 3: Fill [[cancels]] */
rc98("calc2-series-1",2,{"p": [{"t": "p", "x": "A geometric series starts with $a$ and multiplies each term by the same **common ratio** $r$ to get the next."}, {"t": "eq", "eq": "S = a/(1−r)", "cap": "Sum S when |r| is less than 1. If a is zero, every term is zero."}, {"t": "p", "x": "Multiplying the sum by $r$ shifts it by one term. Subtracting [[cancels]] all but $a$."}, {"t": "p", "x": "For $3+1.5+0.75+…$, the ratio is $1/2$ and the total is $6$. For a series with $a=2$ and $r=1/4$, the total is $8/3$."}]});
/* calc2-series-2 card 1: Fill [[affect]] */
rc98("calc2-series-2",0,{"p": [{"t": "p", "x": "To test a series with nonnegative terms, compare it term by term with a familiar benchmark. This is **direct comparison**."}, {"t": "p", "x": "Use a term-by-term inequality that holds throughout the tail. Finitely many starting terms do not [[affect]] convergence."}]});
/* calc2-series-3 card 1: Fill [[cancels]] (picker add) */
rc98("calc2-series-3",0,{"p": [{"t": "p", "x": "An alternating series has terms that switch sign at every step."}, {"t": "p", "x": "A pair of opposite terms partially [[cancels]]. The signed sum can converge even if the same magnitudes, added positively, diverge."}]});
/* calc2-series-3 card 2: swap [[upper bound]] (a noun) for [[larger]]; reworded */
rc98("calc2-series-3",1,{"p": [{"t": "p", "x": "An alternating series converges if its term magnitudes eventually decrease to zero. **Truncation error** is the difference between the sum and the partial sum you kept."}, {"t": "p", "x": "If the magnitudes decrease to zero from the first omitted term onward, the absolute error is no [[larger]] than that term's magnitude."}, {"t": "p", "x": "In the alternating harmonic series $1−1/2+1/3−…$, after $20$ terms the error magnitude is at most $1/21$."}, {"t": "step", "f": "1/(20 + 1)", "v": "≈ 0.04762", "fin": 1}]});
/* calc2-series-3 card 3: Fill [[preserves]]; "change" comes after the blank */
rc98("calc2-series-3",2,{"p": [{"t": "p", "x": "**Absolute convergence** means the sum of magnitudes converges. It guarantees convergence of the signed sum too."}, {"t": "p", "x": "**Conditional convergence** means the signed sum converges while the sum of magnitudes diverges."}, {"t": "p", "x": "Reordering terms [[preserves]] an absolutely convergent sum. It can change a conditionally convergent sum."}]});
/* calc2-series-4 card 2: 4 math chips cut to 2 per sentence; no Fill */
rc98("calc2-series-4",1,{"p": [{"t": "p", "x": "Let $a_n$ be term $n$, with $n≥1$. The **ratio test** compares successive magnitudes when denominators are eventually nonzero."}, {"t": "p", "x": "Take the limit of $|a_{n+1}/a_n|$. The **root test** instead takes the limit of the $n$th root of $|a_n|$."}, {"t": "p", "x": "Take $a_n=2^n/n!$, where $n!$ multiplies the positive integers through $n$. The ratio reduces to $2/(n+1)$, which is $0.2$ at $n=9$."}]});
/* calc2-power-series-1 card 2: Fill [[below]]; 5 math chips cut to 2 */
rc98("calc2-power-series-1",1,{"p": [{"t": "p", "x": "Let $c$ be the center and $x$ the input. The coefficient $a_n$ multiplies power $n$, starting at zero."}, {"t": "eq", "eq": "∑ a_n(x−c)^n", "cap": "Absolute convergence for |x−c| less than the radius R"}, {"t": "p", "x": "In a **geometric series**, each term equals the last term times a fixed ratio. For ratio $(x−2)/3$, its magnitude stays [[below]] one while $x$ is within $3$ of $2$. The radius is $3$."}]});
/* calc2-power-series-2 card 1: Fill [[matches]] */
rc98("calc2-power-series-2",0,{"p": [{"t": "p", "x": "Near a center, you can approximate a smooth function by a polynomial."}, {"t": "p", "x": "A **Taylor polynomial** [[matches]] the function's value and successive derivatives at that center up through its chosen order."}]});
/* calc2-power-series-3 card 1: Fill [[large]]; reworded */
rc98("calc2-power-series-3",0,{"p": [{"t": "p", "x": "A Taylor polynomial has a **remainder**: the original function value minus the polynomial value at the point you evaluate."}, {"t": "p", "x": "An error bound puts a ceiling on how [[large]] that remainder can be."}]});
/* calc2-power-series-3 card 2: drop [[whole interval]] (not a relation); Fill [[most]]; 5 math chips cut to 1 */
rc98("calc2-power-series-3",1,{"p": [{"t": "p", "x": "Take the Taylor polynomial of order $n$. Let $M$ bound the size of the next derivative everywhere between the center and the input."}, {"t": "eq", "eq": "|error| ≤ M d^{n+1}/(n+1)!", "cap": "Lagrange bound, d is the distance from c to x"}, {"t": "p", "x": "Require continuous derivatives through order $n+1$ on this interval. The derivative bound $M$ must hold at every point between $c$ and $x$."}, {"t": "p", "x": "The order-two Maclaurin polynomial for $sin(x)$ is $x$. The third derivative has magnitude at [[most]] $1$. At $x=0.1$ the bound is $0.1^3/6≈0.0001667$."}]});
/* calc2-power-series-3 card 4: Fill [[equals]] */
rc98("calc2-power-series-3",3,{"p": [{"t": "p", "x": "Fix an input $x$ and consider the Taylor polynomials of increasing degree."}, {"t": "chain", "items": ["Form sum", "Bound error", "Take limit"]}, {"t": "take", "x": "The infinite Taylor series [[equals]] the function at $x$ precisely when the remainder tends to zero there."}, {"t": "p", "x": "A function is **analytic** at the center if its Taylor series equals it throughout a neighborhood of the center."}]});
/* calc2-power-series-4 card 1: Fill [[before]] */
rc98("calc2-power-series-4",0,{"p": [{"t": "p", "x": "A power series can replace a function with powers that are easier to differentiate, integrate, or compare near the center."}, {"t": "p", "x": "Watch where the series converges [[before]] treating the sum like a polynomial."}]});
/* calc2-power-series-4 card 4: Fill [[lowest]] (picker add) */
rc98("calc2-power-series-4",3,{"p": [{"t": "p", "x": "On closed intervals strictly inside the radius, power series and their derivatives converge **uniformly**. For any chosen accuracy, the same number of terms suffices throughout the interval."}, {"t": "take", "x": "For a ratio near the center, keep expanding until you find the **leading nonzero power**, the [[lowest]] power left after equal terms cancel."}]});
/* calc2-parametric-polar-2 card 1: Fill [[depends on]] */
rc98("calc2-parametric-polar-2",0,{"p": [{"t": "p", "x": "Parametric arc length measures all the distance traveled while the parameter runs through its interval."}, {"t": "p", "x": "It [[depends on]] the whole motion along the path. Just knowing the first and last points is not enough."}]});
/* calc2-parametric-polar-2 card 2: 6 math chips in one sentence split up; no Fill */
rc98("calc2-parametric-polar-2",1,{"p": [{"t": "p", "x": "For smooth coordinates $x(t)$ and $y(t)$, the **norm** of their derivative vector is its length, or speed along the curve."}, {"t": "eq", "eq": "v = √{(x′)^2 + (y′)^2}", "cap": "Primes are derivatives with respect to t"}, {"t": "p", "x": "Integrate the speed $v$ over the parameter interval. For $x=3cos(t)$ and $y=3sin(t)$, the speed is $3$. The length from $0$ to $π$ is $3π$."}]});
/* calc2-parametric-polar-2 card 4: Fill [[adds]]; "adds" earlier changed to "sums" so the blank isn't on screen */
rc98("calc2-parametric-polar-2",3,{"p": [{"t": "p", "x": "**Net displacement** compares the final position with the initial position. An out-and-back trip has zero net displacement."}, {"t": "p", "x": "Arc length sums the small movements along the parameter interval. A reversal still [[adds]] distance."}]});
/* calc2-parametric-polar-3 card 1: Fill [[opposite]] */
rc98("calc2-parametric-polar-3",0,{"p": [{"t": "p", "x": "Polar coordinates use a radial coordinate $r$ and an angle $θ$ in radians from the positive horizontal axis. The Cartesian coordinates $x$ and $y$ give horizontal and vertical position."}, [{"t": "eq", "eq": "x = r cos(θ)", "cap": "Horizontal projection of the signed radius"}, {"t": "eq", "eq": "y = r sin(θ)", "cap": "Vertical projection of the signed radius"}], {"t": "p", "x": "The distance to the origin is $|r|$. A negative $r$ places the point on the ray [[opposite]] the one at angle $θ$."}]});
/* calc2-parametric-polar-3 card 2: Fill [[first]]; reworded */
rc98("calc2-parametric-polar-3",1,{"p": [{"t": "p", "x": "A **sector** is the area swept by a radial segment. The wedge shows a small sector from the origin to the curve."}, {"t": "p", "x": "Find where the boundary meets itself or other curves [[first]]. Then choose the angular bounds."}]});
/* calc2-parametric-polar-4 card 2: Fill [[varies]]; 4 math chips cut to 2 */
rc98("calc2-parametric-polar-4",1,{"p": [{"t": "p", "x": "Use $x=r cos(θ)$ and $y=r sin(θ)$, with $θ$ in radians."}, {"t": "p", "x": "Differentiate both products with respect to $θ$, using primes for these derivatives. The tangent slope is $y′/x′$ where $x′≠0$."}, {"t": "p", "x": "Here the radius $r$ [[varies]] with the angle, so both products change."}]});
/* calc2-parametric-polar-4 card 3: Fill [[perpendicular]] */
rc98("calc2-parametric-polar-4",2,{"p": [{"t": "p", "x": "A **conic** can be defined by a fixed point, the **focus**, and a fixed line, the **directrix**. The **eccentricity** $e>0$ is distance to the focus divided by distance to the line."}, {"t": "p", "x": "Let $ℓ=ep$, where $p$ is the focus-to-directrix distance from the figure. The scale $ℓ$ is the radius [[perpendicular]] to the polar axis, called the **semi-latus rectum**."}, {"t": "eq", "eq": "r = ℓ/(1 + e cos(θ))", "cap": "Focus at origin, directrix x=p, points on the focus side"}, {"t": "p", "x": "For $ℓ=6$, $e=0.5$, and $θ=0$, the cosine is one."}, {"t": "step", "f": "6/(1 + 0.5 cos(0))", "v": "4", "fin": 1}]});
/* calc2-series-4 card 1: Fill [[grow]]; "growth" no longer on screen before it */
rc98("calc2-series-4",0,{"p": [{"t": "p", "x": "Ratios and roots show whether a series term decays, and how fast."}, {"t": "p", "x": "They help most when terms hold products of many factors, or powers that [[grow]] with the term index."}]});

/* ---- Calculus III ---- */
/* calc3-geometry-1 card 3: Fill [[divide]]; the formula after it gives it away */
rc98("calc3-geometry-1",2,{"p": [{"t": "p", "x": "A **unit vector** has length one. To find the unit vector $u$ pointing along a nonzero vector $v$, [[divide]] every component by the length of $v$."}, {"t": "eq", "eq": "u = v / ‖v‖", "cap": "v must have nonzero length."}]});
/* calc3-geometry-2 card 2: legend no longer says "perpendicular", so the blank isn't on screen; keep [[perpendicular]] */
rc98("calc3-geometry-2",1,{"p": [{"t": "vars", "vars": [["a,b", "vectors in right-angled unit axes"], ["a_x,b_x", "their components along x"], ["a_y,b_y", "their components along y"]]}, {"t": "p", "x": "Nonzero vectors with zero dot product are [[perpendicular]]."}, {"t": "eq", "eq": "a·b = a_x b_x + a_y b_y", "cap": "In the plane, use the components along x and y. Add the matching z product in space."}, {"t": "p", "x": "**Orthogonal** means perpendicular in this dot product."}]});
/* calc3-geometry-3 card 1: Fill [[perpendicular]] */
rc98("calc3-geometry-3",0,{"p": [{"t": "p", "x": "A **plane** is a flat surface that extends without bound."}, {"t": "p", "x": "Its **normal** is a nonzero vector [[perpendicular]] to the surface. It tells you the plane’s orientation."}, {"t": "p", "x": "Given three points that don’t lie on one line, form two displacements from the same point. Their cross product, introduced next, gives a normal."}]});
/* calc3-geometry-3 card 2: Fill [[reverses]] */
rc98("calc3-geometry-3",1,{"p": [{"t": "p", "x": "The **cross product** has length equal to the parallelogram area. Parallel inputs give zero. Swapping the inputs [[reverses]] the vector."}, {"t": "eq", "eq": "(a × b)_z = a_x b_y − a_y b_x", "cap": "In right-handed axes, subscripts pick components."}]});
/* calc3-geometry-4 card 3: Fill [[turns]] */
rc98("calc3-geometry-4",2,{"p": [{"t": "p", "x": "**Arc length** is distance measured along the curve. **Curvature** $κ$ measures how quickly the tangent direction [[turns]] per unit of that distance."}, {"t": "eq", "eq": "κ = 1/R", "cap": "For a circle of radius R, at any point."}]});
/* calc3-partials-2 card 3: Fill [[steepest]] */
rc98("calc3-partials-2",2,{"p": [{"t": "p", "x": "For a differentiable function, a nonzero gradient points toward the [[steepest]] local increase per unit distance."}, {"t": "p", "x": "A **level set** contains inputs with the same output. The gradient is perpendicular to the tangent of a level curve wherever that tangent exists."}]});
/* calc3-partials-3 card 1: Fill [[linearly]] (picker add) */
rc98("calc3-partials-3",0,{"p": [{"t": "p", "x": "A **local linear model** predicts how much a function changes for a small move from a base input."}, {"t": "p", "x": "A first-order model keeps the part that scales [[linearly]] with the move, including changes in all coordinates."}]});
/* calc3-partials-4 card 1: Fill [[pass through]]; reworded */
rc98("calc3-partials-4",0,{"p": [{"t": "p", "x": "Some outputs depend on intermediate variables, which in turn depend on the original inputs."}, {"t": "p", "x": "The **chain rule** tracks how changes in the original inputs [[pass through]] them to the outputs."}]});
/* calc3-optimization-1 card 1: Fill [[higher]] */
rc98("calc3-optimization-1",0,{"p": [{"t": "p", "x": "A **stationary point** is a point where the gradient, the vector of first derivatives, is zero."}, {"t": "p", "x": "It is a candidate for a local maximum or minimum. A **saddle** has nearby points with both [[higher]] and lower values."}]});
/* calc3-optimization-1 card 2: dense first sentence reworded; Fill [[twice]] */
rc98("calc3-optimization-1",1,{"p": [{"t": "p", "x": "At an interior optimum with no constraints, a differentiable objective has zero gradient."}, {"t": "p", "x": "The **Hessian** $H$ is the matrix of second partial derivatives. Diagonal entries differentiate [[twice]] in one coordinate. Off-diagonal entries mix coordinates."}]});
/* calc3-optimization-2 card 1: Fill [[improve]] */
rc98("calc3-optimization-2",0,{"p": [{"t": "p", "x": "The **objective** is the function you want to maximize or minimize. An **equality constraint** limits the inputs to those satisfying an equation."}, {"t": "p", "x": "At a constrained optimum, a small allowed move cannot [[improve]] the objective to first order."}]});
/* calc3-optimization-3 card 1: long piece tightened; no Fill */
rc98("calc3-optimization-3",0,{"p": [{"t": "p", "x": "A point is **feasible** if it satisfies every constraint."}, {"t": "p", "x": "The best feasible value may sit inside the region, along an edge, or at a corner where edges meet. Compare the objective across all of these candidates."}]});
/* calc3-optimization-3 card 4: Fill [[most]] (picker add) */
rc98("calc3-optimization-3",3,{"p": [{"t": "p", "x": "A boundary can block the direction in which the objective improves [[most]] quickly."}, {"t": "take", "x": "The best allowed point may therefore have a nonzero objective gradient."}]});
/* calc3-optimization-4 card 1: Fill [[farther]] (picker add) */
rc98("calc3-optimization-4",0,{"p": [{"t": "p", "x": "A **second-order model** approximates a function near a chosen input using slope and curvature."}, {"t": "p", "x": "It captures more local behavior than a linear model. Its prediction can degrade as you move [[farther]] from the base input."}]});
/* calc3-multiple-integrals-1 card 2: Fill [[fixed]] */
rc98("calc3-multiple-integrals-1",1,{"p": [{"t": "p", "x": "An **iterated integral** is an integral inside another integral. On each slice, integrate over the inside variable while the outside variable stays [[fixed]]."}, {"t": "p", "x": "**Fubini’s theorem** permits this for continuous functions on rectangles."}]});
/* calc3-multiple-integrals-2 card 4: Fill [[greater]] (picker add); "longer" comes after the blank */
rc98("calc3-multiple-integrals-2",3,{"p": [{"t": "p", "x": "An angle increment $dθ$ sweeps out an arc of length $r dθ$."}, {"t": "p", "x": "Multiply that length by the radial thickness $dr$ for the tiny area. At a [[greater]] radius the same angle sweeps a longer arc."}]});
/* calc3-multiple-integrals-3 card 2: Fill [[later]] */
rc98("calc3-multiple-integrals-3",1,{"p": [{"t": "p", "x": "The bounds describe the entire solid. In nested integrals, an inner bound can depend on variables integrated [[later]]."}, {"t": "p", "x": "For example, fix the horizontal location and sweep vertically from the bottom to the top of the solid. Then integrate over the allowed horizontal locations."}]});
/* calc3-multiple-integrals-4 card 1: Fill [[different]] */
rc98("calc3-multiple-integrals-4",0,{"p": [{"t": "p", "x": "A coordinate change alters the amount of physical volume covered by equal increments of the new coordinates."}, {"t": "p", "x": "In spherical coordinates the two angle directions can stretch by [[different]] amounts, depending on where you are."}]});
/* calc3-multiple-integrals-4 card 2: 4 math chips in one sentence split up; no Fill */
rc98("calc3-multiple-integrals-4",1,{"p": [{"t": "p", "x": "**Spherical coordinates** use distance $ρ$ from the origin and two angles. Azimuth $θ$ goes around the vertical axis, and polar angle $φ$ is measured down from positive $z$."}, {"t": "eq", "eq": "dV = ρ^2 sinφ dρ dφ dθ", "cap": "ρ ≥ 0. Use radians and measure φ down from positive z."}, {"t": "p", "x": "Each differential is a small increment of its coordinate."}]});
/* calc3-line-integrals-1 card 4: swap [[opposite]] (too easy) for [[flips]]; odd word order fixed */
rc98("calc3-line-integrals-1",3,{"p": [{"t": "p", "x": "On the return trip, a small step has the same length, but its displacement points the other way."}, {"t": "p", "x": "The length weight stays the same. The dot product with the directed step [[flips]] sign."}]});
/* calc3-line-integrals-3 card 1: Fill [[interior]]; "boundary" before it is the contrast */
rc98("calc3-line-integrals-3",0,{"p": [{"t": "p", "x": "**Circulation** measures how much a vector field pushes along an oriented closed curve. Orientation is the direction you travel."}, {"t": "p", "x": "**Green’s theorem** moves the calculation from a plane region’s boundary to its [[interior]]."}, {"t": "p", "x": "Write the field’s horizontal and vertical components as $P$ and $Q$. **Scalar curl** measures local counterclockwise circulation per unit area."}, {"t": "eq", "eq": "curl = Q_x − P_y", "cap": "Q_x differentiates Q along x. P_y differentiates P along y."}]});
/* calc3-line-integrals-3 card 2: Fill [[equals]] */
rc98("calc3-line-integrals-3",1,{"p": [{"t": "p", "x": "Add the scalar curl over the plane region."}, {"t": "take", "x": "The result [[equals]] the circulation along the oriented boundary shown."}]});
/* calc3-line-integrals-4 card 1: Fill [[global]]; dense first piece reworded */
rc98("calc3-line-integrals-4",0,{"p": [{"t": "p", "x": "A field’s **curl** measures local circulation. Zero curl means first derivatives detect no spin at any point."}, {"t": "p", "x": "**Path independence** is a [[global]] statement: every pair of paths with the same endpoints gives the same work."}]});
/* calc3-line-integrals-4 card 4: Fill [[before]] */
rc98("calc3-line-integrals-4",3,{"p": [{"t": "p", "x": "For a loop around a hole, filling its interior can require points where the field is undefined."}, {"t": "p", "x": "A local derivative test never measures what happens at those missing points. Check the domain [[before]] inferring a potential."}]});
/* calc3-surface-theorems-1 card 1: Fill [[positive]] */
rc98("calc3-surface-theorems-1",0,{"p": [{"t": "p", "x": "**Flux** measures how strongly a field passes through a surface."}, {"t": "p", "x": "An **oriented** surface has a chosen normal direction, perpendicular to its tangent plane. Flow along that normal contributes [[positive]] flux."}]});
/* calc3-surface-theorems-1 card 3: drop [[length]] (already on screen); Fill [[flips]] */
rc98("calc3-surface-theorems-1",2,{"p": [{"t": "p", "x": "For scalar area, use the length of the area vector, whichever normal you chose."}, {"t": "p", "x": "For flux, dot the field with the oriented area vector instead. Choosing the other normal [[flips]] the sign of that dot product."}]});
/* calc3-surface-theorems-2 card 4: Fill [[cancel]] (picker add) */
rc98("calc3-surface-theorems-2",3,{"p": [{"t": "p", "x": "Divide the solid into little volumes. Each shared face has opposite outward normals for its two neighbors."}, {"t": "p", "x": "Their flux contributions [[cancel]]. Only flux through the outer boundary survives the sum."}]});
/* calc3-surface-theorems-3 card 2: Fill [[equates]] */
rc98("calc3-surface-theorems-3",1,{"p": [{"t": "p", "x": "**Stokes’ theorem** [[equates]] circulation around a surface boundary with the flux of curl through the surface."}, {"t": "p", "x": "Use an oriented piecewise smooth surface and a field with continuous first derivatives near it. Match the boundary to the normal by the right-hand rule."}]});
/* calc3-surface-theorems-4 card 4: Fill [[higher]] (picker add); dense second piece reworded */
rc98("calc3-surface-theorems-4",3,{"p": [{"t": "p", "x": "Each boundary theorem trades a boundary integral for an integral one dimension [[higher]]. The geometry and the orientations determine the direction of the trade."}, {"t": "p", "x": "For a solid, form the divergence from the field components $P$, $Q$ and $R$. Each subscript names the coordinate that varies."}, {"t": "eq", "eq": "div F = P_x + Q_y + R_z", "cap": "For F with components along x, y and z."}]});
/* calc3-optimization-2 card 4: Fill [[perpendicular]] */
rc98("calc3-optimization-2",3,{"p": [{"t": "p", "x": "A **tangent direction** follows the constraint surface locally. Along it, $g$ stays fixed to first order, so its direction is [[perpendicular]] to $∇g$."}, {"t": "p", "x": "The objective also has zero slope along every tangent direction at a constrained optimum. Its gradient therefore lies along the constraint normal, the direction perpendicular to the tangent space."}]});
