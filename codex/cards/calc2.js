/* ===== Calculus II reveal cards (against b139) =====
   All 96 cards in 24 lessons as reveal cards (rc98, format in v98.js; style catalogue in
   docs/LEARNING_DESIGN.md). Guess on 24 cards, Fill on 23, 49 with neither. See codex/cards/calc2.md for the card index. */

/* ---------- calc2-integration-1 · Integration by parts ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-integration-1",0,{p:[
 {t:"p",x:"A product inside an integral can be hard to integrate as written."},
 {t:"p",x:"Integration by parts replaces it with a boundary term and another integral. The new integral can be easier. At definite bounds, evaluate the product at both limits to get the boundary term."}]});

/* 1 · Legend → formula, no interaction */
rc98("calc2-integration-1",1,{p:[
 {t:"p",x:"Let $u$ and $v$ be differentiable functions of $x$ with continuous derivatives. Write $du=u′dx$ and $dv=v′dx$."},
 {t:"eq",eq:"∫ u dv = uv − ∫ v du",cap:"Indefinite integrals, up to a constant"},
 {t:"take",x:"Keep the product $uv$. Subtract the integral with the differentiation and integration roles exchanged."}]});

/* 2 · Terms, Guess */
rc98("calc2-integration-1",2,{p:[
 {t:"p",x:"For $∫ x exp(x) dx$, taking an antiderivative of $exp(x)$ leaves it unchanged."},
 {t:"take",x:"Differentiate $x$. Its derivative is $1$, so the remaining integral is $∫ exp(x) dx$."},
 {t:"p",x:"Other choices can leave the same amount of work or make the integral harder."}],
 g:{at:1,q:"Which factor should you differentiate to simplify this integral?",o:[
  ["$x$",1,"Its derivative is 1, so the remaining integrand is just the exponential."],
  ["$exp(x)$",0,"Its derivative stays exponential. Integrating x would raise the power of the polynomial."]]}});

/* 3 · Rule in words → formula, Fill "subtracting". d(uv)=u dv+v du; evaluating (x−1)exp(x) gives 0−(−1)=1 */
rc98("calc2-integration-1",3,{p:[
 {t:"p",x:"Integrate the product rule. Isolate the original integral by [[subtracting]] the exchanged integral."},
 {t:"eq",eq:"d(uv) = u dv + v du"},
 {t:"p",x:"For $x exp(x)$ the antiderivative is $x exp(x) − exp(x)$. Differentiate it to recover the original integrand."},
 {t:"step",f:"[(x − 1)exp(x)]_{0}^{1}",v:"1",fin:1}]});

/* ---------- calc2-integration-2 · Trigonometric powers and identities ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-integration-2",0,{p:[
 {t:"p",x:"Trigonometric identities give different expressions for the same function."},
 {t:"p",x:"Use one to replace a hard product of sines and cosines with pieces you can integrate."}]});

/* 1 · Process chain, no interaction. sin²x=1−cos²x and d(cos x)=−sin x dx; the cosine case follows from d(sin x)=cos x dx */
rc98("calc2-integration-2",1,{p:[
 {t:"p",x:"For whole-number powers of sine and cosine, an odd power lets you save one factor to serve as the derivative in a substitution."},
 {t:"p",x:"If sine has the odd power, save $sin(x) dx$. Replace the remaining pairs of sine factors using $sin^2(x)=1−cos^2(x)$."},
 {t:"p",x:"Then substitute $u=cos(x)$. For an odd cosine power, save $cos(x) dx$ and substitute $u=sin(x)$."},
 {t:"take",x:"If both powers are even, a half-angle identity rewrites a square in terms of cosine at twice the original angle."}]});

/* 2 · Rule in words → formula, Fill "both contributions". cos(2x)=1−2 sin²x; integral of the constant 1/2 is x/2 */
rc98("calc2-integration-2",2,{p:[
 {t:"p",x:"The half-angle identity splits a sine square into a constant and a cosine term. Keep [[both contributions]] when integrating."},
 {t:"eq",eq:"sin^2(x) = (1 − cos(2x))/2",cap:"x is an angle in radians"},
 {t:"p",x:"The constant $1/2$ integrates to $x/2$. Use radians so the standard sine and cosine derivatives apply."}]});

/* 3 · Formula → value rows, Guess. Antiderivative x/2−sin(2x)/4; sin(2π)=sin(0)=0, leaving π/2 */
rc98("calc2-integration-2",3,{p:[
 {t:"p",x:"For $∫_{0}^{π} sin^2(x) dx$, use the identity and integrate each term. The cosine part gives $−sin(2x)/4$."},
 {t:"p",x:"The sine term contributes zero. The constant contribution accounts for the entire result."},
 {t:"step",f:"[x/2]_{0}^{π}",v:"π/2",fin:1}],
 g:{at:1,q:"What does that sine term contribute across these bounds?",o:[
  ["A positive amount",0,"The numerator is zero at each bound, so their difference is zero."],
  ["Zero",1,"Both bounds give zero for the sine term."]]}});

/* ---------- calc2-integration-3 · Trigonometric substitution ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-integration-3",0,{p:[
 {t:"p",x:"A root of a sum or difference of squares can be awkward to integrate."},
 {t:"p",x:"Substitute a trigonometric expression for $x$. The identity you need depends on the sign and order of the squares."}]});

/* 1 · Legend → formula, no interaction. x=5sin(π/6)=5/2=2.5; a²−a²sin²θ=a²cos²θ */
rc98("calc2-integration-3",1,{p:[
 {t:"p",x:"For $√{a^2 − x^2}$, let $a$ be a fixed positive number and choose an angle $θ$ in radians."},
 {t:"eq",eq:"x = a sin(θ)",cap:"x and a are dimensionless, |x| ≤ a"},
 {t:"p",x:"For example, with $a=5$ and $θ=π/6$, the sine is $1/2$ and $x=2.5$."}]});

/* 2 · Terms, Guess. √(a²cos²θ)=a|cosθ| for a>0 */
rc98("calc2-integration-3",2,{p:[
 {t:"p",x:"The **principal square root** is the nonnegative root. Suppose you choose an angle with negative cosine."},
 {t:"p",x:"The result is $a|cos(θ)|$. Choosing $−π/2 ≤ θ ≤ π/2$ makes cosine nonnegative, so you can drop the absolute value."},
 {t:"p",x:"Replace the differential $dx$ with $a cos(θ) dθ$. With bounds on $x$, convert them to angles too."}],
 g:{at:1,q:"How does $√{a^2 cos^2(θ)}$ compare with $a cos(θ)$ there?",o:[
  ["They are equal",0,"The root is positive here, while the cosine expression is negative."],
  ["They have opposite signs",1,"The root takes the magnitude of the negative cosine expression."]]}});

/* 3 · Process chain, Fill "perfect square". sin²θ+cos²θ=1, hence 1−sin²θ=cos²θ */
rc98("calc2-integration-3",3,{p:[
 {t:"p",x:"The Pythagorean identity turns the expression under the root into a [[perfect square]]."},
 {t:"eq",eq:"1 − sin^2(θ) = cos^2(θ)"},
 {t:"take",x:"Choose the substitution and angle range, then replace $x$ and $dx$ before integrating."},
 {t:"p",x:"With an indefinite integral, use **back substitution** to express the result in $x$ again."}]});

/* ---------- calc2-integration-4 · Partial fractions ---------- */
/* 0 · Terms, no interaction */
rc98("calc2-integration-4",0,{p:[
 {t:"p",x:"A rational expression is a polynomial divided by another polynomial."},
 {t:"p",x:"Partial fractions rewrite its fractional part as a sum with simpler denominators. Each term is then easier to integrate."}]});

/* 1 · Rule in words → formula, Fill "lower" */
rc98("calc2-integration-4",1,{p:[
 {t:"p",x:"The degree is the highest power with a nonzero coefficient."},
 {t:"p",x:"If the numerator degree is at least the denominator degree, use polynomial division first."},
 {t:"take",x:"The fraction left over is **proper**. The numerator degree is [[lower]] than the denominator degree, so there's no more polynomial quotient to extract."}]});

/* 2 · Terms, Guess. A multiplicity of 2 gives k=1,2 for (x−c)^k */
rc98("calc2-integration-4",2,{p:[
 {t:"p",x:"Factor the denominator. A factor's multiplicity is the number of times it occurs."},
 {t:"eq",eq:"A/(x−c) + B/(x−c)^2",cap:"c is the root, A and B are constants"},
 {t:"p",x:"Over a quadratic that cannot factor into real linear factors, use a numerator of the form $Cx+D$ with constants $C$ and $D$."}],
 g:{at:1,q:"If $x−c$ occurs twice, which denominator powers belong in the expansion?",o:[
  ["Only the square",0,"A numerator over just the square cannot give both independent coefficients."],
  ["Both powers",1,"Include an independent constant numerator over each power through the multiplicity."]]}});

/* 3 · Worked example, no interaction. A(x+1)+Bx=1 ⇒ A=1 at x=0, B=−1 at x=−1 */
rc98("calc2-integration-4",3,{p:[
 {t:"p",x:"Split $1/[x(x+1)]$ into $A/x$ and $B/(x+1)$ on its domain. Multiply through by the original denominator."},
 {t:"eq",eq:"1 = A(x+1) + Bx",cap:"This identity holds as a polynomial"},
 {t:"p",x:"Matching the constant gives $A=1$. Matching the coefficient of $x$ gives $A+B=0$."},
 {t:"step",f:"B = −A",v:"−1",fin:1}]});

/* ---------- calc2-improper-numerical-1 · Infinite integration intervals ---------- */
/* 0 · Plain text, Fill "finite" */
rc98("calc2-improper-numerical-1",0,{p:[
 {t:"p",x:"An integral measures accumulated contribution over an interval."},
 {t:"p",x:"The interval can extend forever and the total can still be [[finite]]. The size of each additional contribution matters."}]});

/* 1 · Process chain, no interaction */
rc98("calc2-improper-numerical-1",1,{p:[
 {t:"p",x:"For a function $f$ that is integrable on each finite stretch starting at $a$, first stop at a finite upper bound $b$."},
 {t:"chain",items:["Integrate to b","Let b grow","Take the limit"]},
 {t:"take",x:"An integral to infinity is **improper**. It **converges** when this limit exists as a finite number."}]});

/* 2 · Rule in words → formula, Guess. For p≠1 primitive x^(1−p)/(1−p); p=1 gives ln b */
rc98("calc2-improper-numerical-1",2,{p:[
 {t:"p",x:"Consider $x^{-p}$ from $x=1$ out to infinity, with $p$ fixed and $x$ dimensionless."},
 {t:"p",x:"At $p=1$ the integral diverges. For $p≠1$, the cutoff-dependent term is proportional to $b^{1−p}$."},
 {t:"eq",eq:"Converges when p > 1",cap:"Only then does the cutoff-dependent power tend to zero"}],
 g:{at:1,q:"What happens at the borderline $p=1$?",o:[
  ["The integral converges",0,"The integrand tends to zero, but its integral grows as ln(b)."],
  ["The integral diverges",1,"The integral up to b is ln(b), which grows without bound."]]}});

/* 3 · Worked example, no interaction. [−1/x]₁ᵇ=1−1/b → 1 */
rc98("calc2-improper-numerical-1",3,{p:[
 {t:"p",x:"For $p=2$, the integrand is $1/x^2$, with antiderivative $−1/x$."},
 {t:"step",f:"[−1/x]_{1}^{b}",v:"1 − 1/b"},
 {t:"step",f:"b → ∞",v:"1",fin:1},
 {t:"take",x:"The extra contribution after $b$ is $1/b$. The remaining tail shrinks as the cutoff grows."}]});

/* ---------- calc2-improper-numerical-2 · Interior singularities and principal values ---------- */
/* 0 · Terms, no interaction */
rc98("calc2-improper-numerical-2",0,{p:[
 {t:"p",x:"An interior **singularity** is a place inside the interval where the integrand becomes unbounded."},
 {t:"p",x:"Opposite signs on the two sides can make cancellations look like convergence. Cutoff choices matter at the singularity."}]});

/* 1 · Rule in words → formula, Fill "independently". For ∫₀¹x⁻¹ᐟ²dx, [2√x]ε¹=2−2√ε→2 */
rc98("calc2-improper-numerical-2",1,{p:[
 {t:"p",x:"At an interior singularity, split the integral and let each side approach the problem point [[independently]]."},
 {t:"take",x:"The ordinary integral exists only if both one-sided limits are finite."},
 {t:"p",x:"At an endpoint only one limit is needed. From $ε$ to $1$, the integral of $1/√{x}$ is $2−2√{ε}$, which tends to $2$ as the positive cutoff $ε$ goes to zero."}]});

/* 2 · Terms, Guess. Symmetric terms ln ε and −ln ε cancel exactly */
rc98("calc2-improper-numerical-2",2,{p:[
 {t:"p",x:"A **Cauchy principal value** at an interior singularity uses the same cutoff distance $ε$ on both sides."},
 {t:"p",x:"For $1/x$ on $[−1,1]$, compare pieces ending at $−ε$ and starting at $ε$."},
 {t:"take",x:"The principal value is zero by symmetry. It is the limit along the matched cutoffs."}],
 g:{at:2,q:"What happens to their sum as $ε$ shrinks?",o:[
  ["It stays zero",1,"At each cutoff the two signed contributions have equal magnitudes."],
  ["It grows without bound",0,"Each magnitude grows, but the signs are opposite and the cutoffs match."]]}});

/* 3 · Compare pair, no interaction. [ln|x|]_{−1}^{−ε}=ln ε →−∞; [ln x]_{ε}^{1}=−ln ε →+∞ */
rc98("calc2-improper-numerical-2",3,{p:[
 {t:"p",x:"For the same $1/x$ example, the left integral is $ln(ε)$ and the right integral is $−ln(ε)$."},
 {t:"p",x:"Neither side has a finite limit. The ordinary improper integral therefore diverges."}]});

/* ---------- calc2-improper-numerical-3 · Trapezoid and Simpson quadrature ---------- */
/* 0 · Terms, no interaction */
rc98("calc2-improper-numerical-3",0,{p:[
 {t:"p",x:"**Quadrature** uses weighted function samples to approximate a definite integral."},
 {t:"p",x:"It can estimate accumulation when a usable antiderivative is unavailable."}]});

/* 1 · Legend → formula, Fill "half weight". Each strip contributes h(f_left+f_right)/2; internal samples enter twice at h/2 */
rc98("calc2-improper-numerical-3",1,{p:[
 {t:"p",x:"For equally spaced samples, let $h$ be the spacing and $f_i$ the value at sample $i$. Connect adjacent values by a straight line."},
 {t:"eq",eq:"h(f_i + f_{i+1})/2",cap:"Signed area under one straight segment"},
 {t:"p",x:"Each endpoint gets [[half weight]] after factoring out $h$. Each interior sample belongs to two segments and gets full weight."}]});

/* 2 · Formula → value rows, Guess. ∫ of quadratic interpolant across a pair gives (h/3)(f₀+4f₁+f₂); neighboring pairs share endpoints */
rc98("calc2-improper-numerical-3",2,{p:[
 {t:"p",x:"Simpson's rule fits a quadratic across each pair of equal-width subintervals. An even number of subintervals is required."},
 {t:"eq",eq:"(h/3)(f_0 + 4f_1 + f_2)",cap:"Weights for one pair"},
 {t:"p",x:"Interior weights alternate $4,2$ from left to right. The two outside endpoints each get weight $1$."}],
 g:{at:2,q:"What weight does an endpoint shared by neighboring pairs get after taking out $h/3$?",o:[
  ["Four",0,"Four is for the sample at the middle of a pair."],
  ["Two",1,"The shared sample is an endpoint of both pairs, so its two unit weights add."]]}});

/* 3 · Worked example, no interaction. ∫₀²x²dx=8/3≈2.667; Simpson gives (1/3)(0+4·1+4); cubic term odd about each pair's center */
rc98("calc2-improper-numerical-3",3,{p:[
 {t:"p",x:"With dimensionless $f(x)=x^2$ on $[0,2]$, two subintervals give $h=1$ and samples $0,1,4$."},
 {t:"step",f:"(0 + 4·1 + 4)/3",v:"8/3",fin:1},
 {t:"p",x:"Trapezoids integrate straight lines exactly. Simpson integrates quadratics exactly and also cubics, because the cubic term about the midpoint integrates to zero on a symmetric pair."}]});

/* ---------- calc2-improper-numerical-4 · Quadrature error and refinement ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-improper-numerical-4",0,{p:[
 {t:"p",x:"Refinement means taking samples closer together. Two estimates that agree can still share a bias."},
 {t:"p",x:"Check how the estimated error changes with spacing before relying on the extra digits."}]});

/* 1 · Terms, no interaction. Twice/four times differentiable with bounded second/fourth derivative gives O(h²)/O(h⁴) on a fixed interval */
rc98("calc2-improper-numerical-4",1,{p:[
 {t:"p",x:"The **global error** is the difference between the integral estimate and the exact integral across the whole interval."},
 {t:"p",x:"With enough smoothness and equal spacing $h$, the composite trapezoid rule is second order and composite Simpson is fourth order."},
 {t:"eq",eq:"E ∝ h^2  or  E ∝ h^4",cap:"Leading error for sufficiently fine grids, if its coefficient is nonzero"}]});

/* 2 · Scaling table, Guess. (1/2)²=1/4 and (1/2)⁴=1/16; 0.0160/16=0.00100 */
rc98("calc2-improper-numerical-4",2,{p:[
 {t:"p",x:"Work where the leading power dominates the error. Keep the interval fixed and halve the spacing."},
 {t:"eq",eq:"(1/2)^2 = 1/4",cap:"Trapezoid error ratio"},
 {t:"eq",eq:"(1/2)^4 = 1/16",cap:"Simpson error ratio"},
 {t:"p",x:"A Simpson leading-error estimate of $0.0160$ drops to about $0.00100$."}],
 g:{at:1,q:"Which rule's leading error shrinks by the larger factor?",o:[
  ["Trapezoid",0,"Its second power gives a factor of four, smaller than Simpson's sixteen."],
  ["Simpson",1,"Its fourth power gives a factor of sixteen when spacing is halved."]]}});

/* 3 · Plain text, Fill "leading-error regime" */
rc98("calc2-improper-numerical-4",3,{p:[
 {t:"p",x:"In the [[leading-error regime]], finer grids follow the predicted rate because the lowest nonzero error power dominates. This is the **asymptotic regime**."},
 {t:"p",x:"The rules integrate simple polynomial terms exactly, canceling lower-order errors. A singularity or limited smoothness can spoil the rate."},
 {t:"take",x:"**Richardson extrapolation** combines estimates from two grid spacings to cancel the leading error. A difference between grids alone gives no exact error."}]});

/* ---------- calc2-applications-1 · Area between functions ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-applications-1",0,{p:[
 {t:"p",x:"A vertical strip between two graphs has a height equal to the gap between the graphs."},
 {t:"p",x:"Let the strips get thin and add their areas with an integral."}]});

/* 1 · Plain text with existing figure, Fill "upper minus lower" */
rc98("calc2-applications-1",1,{p:[
 {t:"p",x:"For each stretch with the same upper graph, integrate [[upper minus lower]] with respect to $x$."},
 {t:"p",x:"An **intersection** is where the functions agree. Split at intersections where the graphs switch order. Use the new upper graph on the next stretch."}]});

/* 2 · Terms, Guess */
rc98("calc2-applications-1",2,{p:[
 {t:"p",x:"Suppose you integrate the first graph minus the second across a crossing without splitting."},
 {t:"take",x:"The fixed difference gives signed contributions. A negative stretch can cancel a positive one."}],
 g:{at:1,q:"When the first graph lies below the second, how does that stretch contribute to the integral?",o:[
  ["Negatively",1,"The first value is smaller, so the fixed difference is negative there."],
  ["Positively",0,"Area is positive, but this signed difference subtracts a larger value from a smaller one."]]}});

/* 3 · Worked example, no interaction. For 0≤x≤1, x≥x²; [x²/2−x³/3]₀¹=1/2−1/3=1/6 */
rc98("calc2-applications-1",3,{p:[
 {t:"p",x:"Between $y=x$ and $y=x^2$ on $[0,1]$, the strip height is $x−x^2$. Each piece counts positively toward geometric area."},
 {t:"step",f:"[x^2/2 − x^3/3]_{0}^{1}",v:"1/6",fin:1}]});

/* ---------- calc2-applications-2 · Volumes by washers and shells ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-applications-2",0,{p:[
 {t:"p",x:"A region sweeps out a solid when rotated around a line, the **axis of rotation**."},
 {t:"p",x:"You can sum slices across the axis or layers around it. Choose a direction that makes the dimensions easy to express."}]});

/* 1 · Compare pair, Fill "perpendicular". Subtract disk areas πR² and πr²; shell lateral area 2πrH */
rc98("calc2-applications-2",1,{p:[
 {t:"p",x:"A **washer** is a thin disk with a hole. Slice [[perpendicular]] to the rotation axis and subtract the hole's area."},
 {t:"eq",eq:"A = π(R^2 − r^2)",cap:"A is washer area, R and r are outer and inner radii"},
 {t:"p",x:"A **shell** comes from a strip parallel to the axis. Its volume is circumference times height times thickness in the thin-strip limit."},
 {t:"eq",eq:"V_{thin} ≈ 2πrH Δs",cap:"Shell radius r, height H, and thickness Δs"}]});

/* 2 · Terms, Guess. |2−5|=3 */
rc98("calc2-applications-2",2,{p:[
 {t:"p",x:"A vertical strip lies at $x=2$. Rotate it around the vertical line $x=5$."},
 {t:"take",x:"Measure to the actual axis. Here the radius is $|2−5|=3$."}],
 g:{at:1,q:"From which line do you measure the shell radius?",o:[
  ["The line $x=0$",0,"That gives distance from the vertical coordinate axis, which is not the rotation axis here."],
  ["The line $x=5$",1,"The radius is the distance to the axis of rotation."]]}});

/* 3 · Worked example, no interaction. r=0, R=x, volume π∫₀¹x²dx=π/3≈1.047 */
rc98("calc2-applications-2",3,{p:[
 {t:"p",x:"Rotating $0≤y≤x$ for $0≤x≤1$ about the horizontal axis gives disks of radius $x$ with no hole."},
 {t:"eq",eq:"A(x) = πx^2",cap:"Cross-sectional area for dimensionless coordinates"},
 {t:"step",f:"[πx^3/3]_{0}^{1}",v:"π/3",fin:1}]});

/* ---------- calc2-applications-3 · Arc length and surface area ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-applications-3",0,{p:[
 {t:"p",x:"Arc length is distance measured along a curve."},
 {t:"p",x:"A **surface of revolution** is made by rotating that curve about an axis. Each short segment sweeps a narrow band."}]});

/* 1 · Plain text with existing figure, no interaction. f′=3 so √(1+9)=√10; interval width 2 gives 2√10≈6.325 */
rc98("calc2-applications-3",1,{p:[
 {t:"p",x:"On a smooth dimensionless graph $y=f(x)$, the slope $f′(x)$ measures vertical change per unit of horizontal change."},
 {t:"p",x:"Integrate the stretch factor shown in the figure with respect to $x$. For this straight line on $[0,2]$, it is constant, so multiply by the interval width."}]});

/* 2 · Legend → formula, Guess */
rc98("calc2-applications-3",2,{p:[
 {t:"p",x:"Let $ds$ be a short arc-length element and $r$ its distance to the rotation axis."},
 {t:"eq",eq:"dA = 2πr ds",cap:"dA is the surface area element"},
 {t:"p",x:"Integrate along the generating curve, with $r≥0$. A single sweep gives surface area when the bands do not overlap."}],
 g:{at:1,q:"Which length multiplies $ds$ to give the swept surface element?",o:[
  ["The radius",0,"A radius reaches from the axis to the curve, but the band goes around the axis."],
  ["The circumference",1,"A narrow band extends around a circle of radius r."]]}});

/* 3 · Rule in words → formula, Fill "hypotenuse". dy=f′dx; ds²=dx²+(f′dx)² */
rc98("calc2-applications-3",3,{p:[
 {t:"p",x:"The local segment is the [[hypotenuse]] of the right triangle formed by the horizontal and vertical changes."},
 {t:"eq",eq:"ds^2 = dx^2 + dy^2",cap:"For a smooth graph, dy is slope times dx"},
 {t:"take",x:"For increasing $x$, the **metric factor** $√{1 + f′(x)^2}$ converts a horizontal increment to distance along the curve. Integrate it across the interval."}]});

/* ---------- calc2-applications-4 · Moments, centroids, and work ---------- */
/* 0 · Terms, no interaction */
rc98("calc2-applications-4",0,{p:[
 {t:"p",x:"A **centroid** is the balance point of a shape if its measure is spread uniformly."},
 {t:"p",x:"A **first moment** adds each small piece's measure multiplied by its signed position from a reference line."}]});

/* 1 · Legend → formula, no interaction. ∫₀¹2x dx=1; ∫₀¹2x²dx=2/3; ratio 2/3 */
rc98("calc2-applications-4",1,{p:[
 {t:"p",x:"For a line with density $ρ(x)$, each short piece has mass $dm=ρ(x)dx$."},
 {t:"eq",eq:"x̄ = ∫ x dm / ∫ dm",cap:"x̄ is the center of mass, with positive total mass"},
 {t:"p",x:"For $ρ(x)=2x$ on $[0,1]$, the mass is $1$ and the mass moment is $2/3$. The balance point is $x̄=2/3$."}]});

/* 2 · Rule in words → formula, Fill "constant" */
rc98("calc2-applications-4",2,{p:[
 {t:"p",x:"In one dimension, let $F(x)$ be the signed force in the direction of increasing position $x$."},
 {t:"p",x:"Force times signed displacement gives work directly when the force is [[constant]]."},
 {t:"eq",eq:"W = ∫ F(x) dx",cap:"Integrate from the starting position to the ending position"}]});

/* 3 · Terms, Guess */
rc98("calc2-applications-4",3,{p:[
 {t:"p",x:"Imagine two equal-length pieces on opposite sides of a reference point, equally far from it. The right-hand piece is heavier."},
 {t:"take",x:"The balance point shifts toward the heavier piece. In a work integral, stretches with larger force likewise contribute more work per unit displacement."}],
 g:{at:1,q:"Where is their center of mass relative to the reference point?",o:[
  ["To the left",0,"The left moment is negative, but its magnitude is smaller."],
  ["To the right",1,"The heavier piece makes the positive moment larger than the negative one."]]}});

/* ---------- calc2-series-1 · Sequences, series, and geometric sums ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-series-1",0,{p:[
 {t:"p",x:"An infinite list has two different behaviors to check: what the individual terms do and what their running totals do."},
 {t:"p",x:"A term approaching zero means later additions are small. It says little on its own about how many small additions accumulate."}]});

/* 1 · Terms, Fill "limit" */
rc98("calc2-series-1",1,{p:[
 {t:"p",x:"A **sequence** is an ordered list. The **partial sum** at index $n$ adds the first $n$ terms."},
 {t:"p",x:"A **series** adds the terms of a sequence. Its value, when it converges, is the [[limit]] of the partial sums."}]});

/* 2 · Legend → formula, no interaction. S−rS=a; 3/(1−1/2)=6; 2/(1−1/4)=8/3 */
rc98("calc2-series-1",2,{p:[
 {t:"p",x:"A geometric series starts with $a$ and multiplies each term by the same **common ratio** $r$ to get the next."},
 {t:"eq",eq:"S = a/(1−r)",cap:"Sum S for |r| < 1"},
 {t:"p",x:"Multiplying the sum by $r$ shifts it by one term. Subtracting cancels all but $a$."},
 {t:"p",x:"For $3+1.5+0.75+…$, the ratio is $1/2$ and the total is $6$. For a series with $a=2$ and $r=1/4$, the total is $8/3$."}]});

/* 3 · Terms, Guess. For n=2^(k−1)+1,…,2^k, each term ≥2^(−k); the block sum ≥1/2 */
rc98("calc2-series-1",3,{p:[
 {t:"p",x:"If the partial sums converge, the difference between consecutive partial sums must tend to zero. That difference is the next term."},
 {t:"take",x:"The term test can rule out convergence. Terms going to zero are necessary for convergence, with more work needed to establish it."},
 {t:"p",x:"In the **harmonic series** $∑ 1/n$, group the terms through each successive power of two. Every group after the first contributes at least $1/2$."}],
 g:{at:1,q:"If the terms go to zero, is convergence guaranteed?",o:[
  ["Yes",0,"Small individual contributions can still build an unbounded total."],
  ["No",1,"The harmonic series is a counterexample. Its terms go to zero but the partial sums keep growing."]]}});

/* ---------- calc2-series-2 · Comparison, p-series, and integral tests ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-series-2",0,{p:[
 {t:"p",x:"To test a series with nonnegative terms, compare it term by term with a familiar benchmark. This is **direct comparison**."},
 {t:"p",x:"Use a term-by-term inequality that holds throughout the tail. Finitely many starting terms do not affect convergence."}]});

/* 1 · Legend → formula, no interaction. ∫₁^∞x^(−p) converges only for p>1; p≤0 fails the term test */
rc98("calc2-series-2",1,{p:[
 {t:"p",x:"A **p-series** uses a fixed dimensionless exponent $p$, with the index $n$ running over positive integers."},
 {t:"eq",eq:"∑ 1/n^p",cap:"Converges exactly when p > 1"},
 {t:"p",x:"For positive $p$, the matching decreasing curve has finite area out to infinity only above this threshold. For $p≤0$, the terms fail to tend to zero."}]});

/* 2 · Rule in words → formula, Fill "above". [−1/x]₁₀^∞=1/10=0.1 */
rc98("calc2-series-2",2,{p:[
 {t:"p",x:"For the **integral test**, fit a positive, continuous, decreasing function $f$ through the tail terms at integer inputs."},
 {t:"p",x:"The series and its matching improper integral converge or diverge together. The area beginning at $N$ bounds the sum after $N$ from [[above]]."},
 {t:"p",x:"For $f(x)=1/x^2$ and $N=10$, the tail bound is $1/10=0.1$."}]});

/* 3 · Terms, Guess */
rc98("calc2-series-2",3,{p:[
 {t:"p",x:"A proposed series has nonnegative terms. Each term in its tail is at least as large as the corresponding term of a convergent benchmark."},
 {t:"take",x:"A convergent **upper** benchmark proves convergence. A divergent **lower** benchmark proves divergence."}],
 g:{at:1,q:"What can you conclude from that comparison alone?",o:[
  ["It converges",0,"The benchmark is smaller. It does not bound the growth of the proposed sum from above."],
  ["Inconclusive",1,"A convergent lower bound leaves room for either outcome."]]}});

/* ---------- calc2-series-3 · Alternating and absolute convergence ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-series-3",0,{p:[
 {t:"p",x:"An alternating series has terms that switch sign at every step."},
 {t:"p",x:"A pair of opposite terms partially cancels. The signed sum can converge even if the same magnitudes, added positively, diverge."}]});

/* 1 · Formula → value rows, Fill "upper bound". Omitted magnitude after 20 harmonic terms is 1/(20+1)=0.047619… */
rc98("calc2-series-3",1,{p:[
 {t:"p",x:"If the magnitudes eventually decrease to zero, the alternating series converges. If they decrease from the first omitted term onward, that term's magnitude gives an [[upper bound]] on the error."},
 {t:"p",x:"Here **truncation error** is the difference between the infinite sum and the partial sum you kept."},
 {t:"step",f:"1/(20 + 1)",v:"0.04762",fin:1},
 {t:"rel",x:"Alternating harmonic series after 20 terms"}]});

/* 2 · Terms, no interaction */
rc98("calc2-series-3",2,{p:[
 {t:"p",x:"**Absolute convergence** means the sum of magnitudes converges. It guarantees convergence of the signed sum too."},
 {t:"p",x:"**Conditional convergence** means the signed sum converges while the sum of magnitudes diverges."}]});

/* 3 · Terms, Guess. The magnitudes form ∑1/n, divergent; signs alternate and 1/n decreases to zero */
rc98("calc2-series-3",3,{p:[
 {t:"p",x:"The alternating harmonic series starts $1−1/2+1/3−…$. The magnitudes decrease to zero."},
 {t:"take",x:"The convergence is conditional. Shrinking alternating steps control the signed total even though the positive magnitudes have an infinite sum."}],
 g:{at:1,q:"How does this series converge?",o:[
  ["Absolutely",0,"Taking magnitudes gives the diverging harmonic series."],
  ["Conditionally",1,"The signed sum converges by alternation, while the magnitude sum diverges."]]}});

/* ---------- calc2-series-4 · Ratio and root tests ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-series-4",0,{p:[
 {t:"p",x:"Ratios and roots expose growth or decay hidden in a series term."},
 {t:"p",x:"They are especially helpful when terms involve products of many factors or powers that grow with the term index."}]});

/* 1 · Legend → formula, no interaction. 2^(n+1)/2^n=2; (n+1)!/n!=n+1; at n=9 ratio 2/10=0.2 */
rc98("calc2-series-4",1,{p:[
 {t:"p",x:"Let $a_n$ be term $n$. The ratio test compares successive magnitudes when denominators are eventually nonzero. The root test takes the nonnegative root of each magnitude."},
 {t:"p",x:"Take the limit of $|a_{n+1}/a_n|$ for the ratio test, or of the $n$th root of $|a_n|$ for the root test."},
 {t:"p",x:"For $a_n=2^n/n!$, where $n!$ multiplies the positive integers through $n$, the ratio reduces to $2/(n+1)$. At $n=9$ it is $0.2$."}]});

/* 2 · Compare pair, Fill "absolute convergence" */
rc98("calc2-series-4",2,{p:[
 {t:"p",x:"Call the limit $L$. When it is below one, the terms are eventually bounded by a decaying geometric sequence. Above one, the terms fail to tend to zero."},
 {t:"take",x:"Below one proves [[absolute convergence]]. Above one proves divergence."}]});

/* 3 · Terms, Guess. Ratios n/(n+1) and (n/(n+1))² both tend to 1; p=1 diverges and p=2 converges */
rc98("calc2-series-4",3,{p:[
 {t:"p",x:"At the boundary, the ratio or root limit is exactly $1$."},
 {t:"take",x:"The test is inconclusive at one. Both $1/n$ and $1/n^2$ give ratio limit one, but their series have different outcomes."}],
 g:{at:1,q:"What does that limit tell you about convergence?",o:[
  ["It leaves both outcomes open",1,"Algebraic tails can share this limit and have different sums."],
  ["It proves convergence",0,"Ratios just below one can approach one too quickly to guarantee a finite sum."]]}});

/* ---------- calc2-power-series-1 · Radius and endpoint convergence ---------- */
/* 0 · Terms, no interaction */
rc98("calc2-power-series-1",0,{p:[
 {t:"p",x:"A power series expands in powers of the distance from a fixed **center**."},
 {t:"p",x:"The **radius of convergence** is the distance from that center to the edge of the open range where the series converges absolutely."}]});

/* 1 · Legend → formula, no interaction. In the geometric example q=(x−2)/3; |q|<1 iff |x−2|<3, so R=3 */
rc98("calc2-power-series-1",1,{p:[
 {t:"p",x:"Let $c$ be the center, $x$ the input and $a_n$ the coefficient of power $n$, starting at $n=0$."},
 {t:"eq",eq:"∑ a_n(x−c)^n",cap:"Absolute convergence strictly inside radius R"},
 {t:"p",x:"For the geometric power series with ratio $(x−2)/3$, the ratio has magnitude below one exactly when $x$ is within $3$ of $2$. The radius is $3$."}]});

/* 2 · Process chain, Fill "separately" */
rc98("calc2-power-series-1",2,{p:[
 {t:"p",x:"For a positive finite radius $R$, substitute each edge input into the original series."},
 {t:"eq",eq:"x = c − R,  x = c + R"},
 {t:"take",x:"Test the resulting series [[separately]]. Include each endpoint only if its own series converges."}]});

/* 3 · Terms, Guess. At x=3, (x/3)^n=1; at x=−3, terms are (−1)^n; neither tends to 0 */
rc98("calc2-power-series-1",3,{p:[
 {t:"p",x:"At the edge, the ratio or root limit is typically one. Take the concrete series with terms $(x/3)^n$, centered at zero with radius $3$."},
 {t:"take",x:"This endpoint diverges by the term test. The other edge must also be checked, even if the same test works."}],
 g:{at:1,q:"At $x=−3$, what does the sign alternation do?",o:[
  ["It makes the series converge",0,"Alternation cannot help when the magnitudes stay at one."],
  ["It leaves the series divergent",1,"The terms alternate between one and negative one and never tend to zero."]]}});

/* ---------- calc2-power-series-2 · Taylor and Maclaurin polynomials ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-power-series-2",0,{p:[
 {t:"p",x:"Near a center, you can approximate a smooth function by a polynomial."},
 {t:"p",x:"A **Taylor polynomial** matches the function's value and successive derivatives at that center up through its chosen order."}]});

/* 1 · Legend → formula, no interaction. Differentiating (x−c)^k k times gives k!, hence a_k=f^(k)(c)/k! */
rc98("calc2-power-series-2",1,{p:[
 {t:"p",x:"Let $c$ be the center and $a_k$ the coefficient on $(x−c)^k$. Write $f^{(k)}(c)$ for derivative number $k$ at $c$."},
 {t:"eq",eq:"a_k = f^{(k)}(c)/k!",cap:"k! multiplies the positive integers through k, with 0! = 1"},
 {t:"p",x:"A **Maclaurin polynomial** is the same construction centered at zero."}]});

/* 2 · Worked example, Fill "approximation". exp^(k)(0)=1, 2!=2 and 3!=6; 1+.2+.04/2+.008/6=1.221333… */
rc98("calc2-power-series-2",2,{p:[
 {t:"p",x:"All derivatives of $exp(x)$ are $exp(x)$, so each has value $1$ at zero."},
 {t:"eq",eq:"P_3 = 1 + x + x^2/2 + x^3/6",cap:"Degree-three polynomial, dimensionless x"},
 {t:"step",f:"P_3(0.2)",v:"≈ 1.221",fin:1},
 {t:"p",x:"Stopping after the cubic term is an [[approximation]] to the exponential function."}]});

/* 3 · Terms, Guess. (a₂(x−c)²)″=2a₂, so a₂=f″(c)/2 */
rc98("calc2-power-series-2",3,{p:[
 {t:"p",x:"The coefficients are chosen so the derivatives of the polynomial match those of the function at the center."},
 {t:"take",x:"For a positive power, differentiation reduces the power and brings down its old exponent. Taking the second derivative gives twice the quadratic coefficient."}],
 g:{at:1,q:"Differentiating the quadratic term twice multiplies its coefficient by what kind of factor here?",o:[
  ["A factor smaller than one",0,"Differentiation brings the exponent down as a multiplier and then differentiates the linear term."],
  ["A factor larger than one",1,"The first derivative brings down a factor of two, and the second leaves that multiplier in place."]]}});

/* ---------- calc2-power-series-3 · Taylor remainder and validity ---------- */
/* 0 · Terms, no interaction */
rc98("calc2-power-series-3",0,{p:[
 {t:"p",x:"A Taylor polynomial has a **remainder**: the original function value minus the polynomial value at the point you evaluate."},
 {t:"p",x:"An error bound gives a ceiling on the magnitude of that remainder."}]});

/* 1 · Legend → formula, Fill "whole interval". Degree two sin polynomial is x; |sin‴|=|cos|≤1 so at x=.1, .1³/3!=1/6000≈0.0001667 */
rc98("calc2-power-series-3",1,{p:[
 {t:"p",x:"Across the [[whole interval]] from center $c$ to input $x$, bound the next derivative by magnitude $M$. For a degree-$n$ polynomial, this is derivative $n+1$."},
 {t:"eq",eq:"error ≤ M d^{n+1}/(n+1)!",cap:"Lagrange bound, d is the distance from c to x"},
 {t:"p",x:"For the degree-two sine polynomial $x$, the third derivative has magnitude at most $1$. At $x=0.1$ the bound is $0.1^3/6≈0.0001667$."}]});

/* 2 · Terms, Guess */
rc98("calc2-power-series-3",2,{p:[
 {t:"p",x:"Imagine matching every derivative at a center as you increase the degree. The error at a fixed input away from the center is a separate quantity."},
 {t:"take",x:"Matching derivatives locally by itself gives no guarantee of equality with the infinite series."}],
 g:{at:1,q:"Does matching every derivative at the center guarantee the infinite series gives the function at that input?",o:[
  ["Yes",0,"Derivative matching at one point does not control errors farther away."],
  ["No",1,"Even a function with all derivatives can have a remainder that fails to vanish there."]]}});

/* 3 · Process chain, no interaction */
rc98("calc2-power-series-3",3,{p:[
 {t:"p",x:"Fix an input $x$ and consider the Taylor polynomials of increasing degree."},
 {t:"chain",items:["Form sum","Bound error","Take limit"]},
 {t:"take",x:"The infinite Taylor series equals the function at $x$ precisely when the remainder tends to zero there."},
 {t:"p",x:"A function is **analytic** at the center if its Taylor series equals it throughout a neighborhood of the center."}]});

/* ---------- calc2-power-series-4 · Series operations and local limits ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-power-series-4",0,{p:[
 {t:"p",x:"A power series can replace a function with powers that are easier to differentiate, integrate, or compare near the center."},
 {t:"p",x:"Watch where the series converges before treating the sum like a polynomial."}]});

/* 1 · Terms, Fill "again" */
rc98("calc2-power-series-4",1,{p:[
 {t:"p",x:"**Termwise** differentiation or integration means applying the operation to each power separately."},
 {t:"p",x:"Strictly inside the convergence radius this works and preserves the radius. The endpoints must be checked [[again]]."}]});

/* 2 · Rule in words → formula, Guess. exp(x)−1−x=x²/2+terms of degree ≥3; dividing by x² leaves 1/2 in the limit */
rc98("calc2-power-series-4",2,{p:[
 {t:"p",x:"Near zero, the exponential series starts with constant, linear, and quadratic terms. Consider the numerator $exp(x)−1−x$."},
 {t:"eq",eq:"exp(x)−1−x ≈ x^2/2",cap:"Leading term near zero"},
 {t:"p",x:"Divide by $x^2$ for $x≠0$. The higher powers vanish after division as $x$ tends to zero, leaving $1/2$."}],
 g:{at:1,q:"Which degree is the first to survive the cancellation?",o:[
  ["Linear",0,"Subtracting x removes the entire linear term."],
  ["Quadratic",1,"Subtracting one and x leaves the quadratic term as the lowest surviving power."]]}});

/* 3 · Plain text, no interaction */
rc98("calc2-power-series-4",3,{p:[
 {t:"p",x:"Within the radius, power series and their termwise derivatives converge uniformly on smaller closed intervals. This means the same number of terms controls the error everywhere on such an interval."},
 {t:"take",x:"For a ratio near the center, keep expanding until you find the **leading nonzero power** after cancellation."}]});

/* ---------- calc2-parametric-polar-1 · Parametric derivatives ---------- */
/* 0 · Terms, no interaction */
rc98("calc2-parametric-polar-1",0,{p:[
 {t:"p",x:"A **parameter** is an input used to trace a path. A single value of $t$ gives the point with coordinates $x(t)$ and $y(t)$."},
 {t:"p",x:"As $t$ changes, both coordinates may change. Their derivatives with respect to $t$ describe the horizontal and vertical rates."}]});

/* 1 · Legend → formula, no interaction. 6/2=3 */
rc98("calc2-parametric-polar-1",1,{p:[
 {t:"p",x:"Use primes for derivatives with respect to $t$. The slope $dy/dx$ compares the change in height with the change in horizontal position."},
 {t:"eq",eq:"dy/dx = y′/x′",cap:"Differentiable coordinates, where x′ ≠ 0"},
 {t:"p",x:"If the vertical rate is $6$ and the horizontal rate is $2$, the slope is $3$."}]});

/* 2 · Rule in words → formula, Fill "divide again" */
rc98("calc2-parametric-polar-1",2,{p:[
 {t:"p",x:"Treat the slope $m=dy/dx$ as a function of $t$. Its derivative $m′$ measures slope change per unit of $t$."},
 {t:"p",x:"To get slope change per unit of $x$, [[divide again]] by the horizontal rate."},
 {t:"eq",eq:"d^2y/dx^2 = m′/x′",cap:"Where the required derivatives exist and x′ ≠ 0"}]});

/* 3 · Worked example, Guess. With y′ fixed, y′/(2x′)=½(y′/x′); dy/dt=3t², dx/dt=2t; at t=2, 12/4=3 */
rc98("calc2-parametric-polar-1",3,{p:[
 {t:"p",x:"For dimensionless $x(t)=t^2$ and $y(t)=t^3$, the coordinate rates are $2t$ and $3t^2$."},
 {t:"p",x:"The slope halves when the horizontal rate doubles with fixed vertical rate. The chain rule divides the vertical rate by the horizontal rate."},
 {t:"step",f:"dy/dx at t = 2",v:"12/4 = 3",fin:1}],
 g:{at:1,q:"At a point, the horizontal rate doubles while the vertical rate stays fixed and nonzero. What happens to the slope?",o:[
  ["It doubles",0,"The horizontal rate is in the denominator, so a larger horizontal-rate magnitude reduces the slope magnitude."],
  ["It halves",1,"Doubling the denominator with the same numerator gives half the original slope."]]}});

/* ---------- calc2-parametric-polar-2 · Parametric length and traversal ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-parametric-polar-2",0,{p:[
 {t:"p",x:"Parametric arc length measures all the distance traveled while the parameter runs through its interval."},
 {t:"p",x:"It depends on the motion along the path. Just knowing the first and last points is not enough."}]});

/* 1 · Legend → formula, no interaction. 9sin²t+9cos²t=9, √9=3; 3(π−0)=3π≈9.425 */
rc98("calc2-parametric-polar-2",1,{p:[
 {t:"p",x:"For smooth coordinates $x(t)$ and $y(t)$, the **norm** of their derivative vector is its length, or speed along the curve."},
 {t:"eq",eq:"v = √{(x′)^2 + (y′)^2}",cap:"Primes are derivatives with respect to t"},
 {t:"p",x:"Integrate the speed $v$ over the parameter interval. For $x=3cos(t)$ and $y=3sin(t)$ the speed is $3$, so the length from $0$ to $π$ is $3π$."}]});

/* 2 · Terms, Guess */
rc98("calc2-parametric-polar-2",2,{p:[
 {t:"p",x:"A path can return along a segment it has already traced. Compare going out along the segment once with going out and retracing it."},
 {t:"take",x:"Repeated traversals add distance every time."}],
 g:{at:1,q:"How does adding the return affect the length?",o:[
  ["The return subtracts distance",0,"Direction reverses, but the return still has nonnegative speed."],
  ["The return adds distance",1,"The speed integral counts the segment again."]]}});

/* 3 · Plain text, Fill "magnitudes" */
rc98("calc2-parametric-polar-2",3,{p:[
 {t:"p",x:"**Net displacement** compares the final position with the initial position. An out-and-back trip has zero net displacement."},
 {t:"p",x:"Arc length adds the [[magnitudes]] of local changes along the parameter interval. A reversal still contributes distance."}]});

/* ---------- calc2-parametric-polar-3 · Polar coordinates and area ---------- */
/* 0 · Legend → formula, no interaction */
rc98("calc2-parametric-polar-3",0,{p:[
 {t:"p",x:"Polar coordinates use a radial coordinate $r$ and an angle $θ$ in radians measured from the positive horizontal axis."},
 {t:"eq",eq:"x = r cos(θ)"},
 {t:"eq",eq:"y = r sin(θ)"},
 {t:"p",x:"Here $x$ and $y$ are dimensionless Cartesian coordinates. For $r≥0$, $r$ is the distance from the origin."}]});

/* 1 · Plain text with existing figure, no interaction */
rc98("calc2-parametric-polar-3",1,{p:[
 {t:"p",x:"The wedge shows the area swept from the origin out to the curve through a small angle."},
 {t:"p",x:"Check where the boundary meets itself or other curves before choosing the angular bounds."}]});

/* 2 · Worked example, Guess. ∫₀^{π/2}(2²/2)dθ=2(π/2)=π≈3.142; integrating one repeated sweep doubles its contribution. */
rc98("calc2-parametric-polar-3",2,{p:[
 {t:"p",x:"Take a quarter turn from $0$ to $π/2$ and a constant outer radius $2$."},
 {t:"step",f:"r^2/2",v:"2"},
 {t:"step",f:"2 · (π/2)",v:"π",fin:1},
 {t:"take",x:"Tracing the same sweep twice counts every sector twice. For geometric area, cover the interior once."}],
 g:{at:3,q:"What if you trace and integrate this same sweep twice?",
 o:[
  ["Same total",0,"Each repeated sector adds another positive area contribution."],
  ["Twice the total",1,"The integral includes each sector once per sweep."]]}});

/* 3 · Rule in words → formula, Fill "same fraction". A_sector=(θ/2π)(πr²)=r²θ/2. */
rc98("calc2-parametric-polar-3",3,{p:[
 {t:"p",x:"A circular sector is the region swept by a radial segment. For fixed radius it occupies the [[same fraction]] of the disk as its angle occupies of a full turn."},
 {t:"eq",eq:"A = r^2 θ/2",cap:"Sector area A, fixed radius r, angle θ in radians"},
 {t:"p",x:"For a curve with changing radius, use this as a small-angle element and integrate across the sweep."}]});

/* ---------- calc2-parametric-polar-4 · Polar tangents and conic geometry ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-parametric-polar-4",0,{p:[
 {t:"p",x:"A polar curve specifies a radius at each angle. A Cartesian tangent slope relates changes in vertical and horizontal position."},
 {t:"p",x:"Convert the point into Cartesian coordinates before taking their rates."}]});

/* 1 · Plain text with existing figure, no interaction */
rc98("calc2-parametric-polar-4",1,{p:[
 {t:"p",x:"Use $x=r cos(θ)$ and $y=r sin(θ)$, with radius $r$ depending on the radian angle $θ$."},
 {t:"p",x:"Differentiate both products with respect to $θ$. The slope is their derivative ratio $y′/x′$ where $x′≠0$."}]});

/* 2 · Legend → formula, no interaction. cos(0)=1, so 6/(1+0.5)=4 */
rc98("calc2-parametric-polar-4",2,{p:[
 {t:"p",x:"A **conic** can be defined using a fixed point called the focus and a fixed line called the directrix. The **eccentricity** $e$ sets the ratio of the distances to them."},
 {t:"eq",eq:"r = p/(1 + e cos(θ))",cap:"Focus at the origin, positive denominator"},
 {t:"p",x:"Here $p>0$ is the dimensionless **semi-latus rectum**, the radius perpendicular to the polar axis. It equals eccentricity times the focus-to-directrix distance shown in the figure."},
 {t:"step",f:"6/(1 + 0.5 cos(0))",v:"4",fin:1}]});

/* 3 · Terms, Guess */
rc98("calc2-parametric-polar-4",3,{p:[
 {t:"p",x:"For a circle centered at the origin, the radius is constant while the angle changes."},
 {t:"take",x:"The angle changes direction as well as the possible radius. Differentiate both Cartesian coordinates to capture the full motion."}],
 g:{at:1,q:"Does zero radial derivative force the Cartesian slope to be zero wherever it is defined?",o:[
  ["Yes",0,"The point still moves because the direction changes, even at constant radius."],
  ["No",1,"The derivatives of sine and cosine can contribute even when the radial derivative vanishes."]]}});
