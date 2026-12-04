/* ===== Calculus II reveal cards (against b139) =====
   All 96 cards in 24 lessons as reveal cards (rc98, format in v98.js; style catalogue in
   docs/LEARNING_DESIGN.md). Guess and Fill summary follows after the course is staged. */

/* ---------- calc2-integration-1 · Integration by parts ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-integration-1",0,{p:[
 {"t":"p","x":"A product inside an integral can be hard to integrate as written."},
 {"t":"p","x":"Integration by parts replaces it with a boundary term and another integral. The new integral can be easier."}]});

/* 1 · Legend → formula, no interaction */
rc98("calc2-integration-1",1,{p:[
 {"t":"p","x":"Let $u$ and $v$ be differentiable functions of $x$ with continuous derivatives. Write $du=u′dx$ and $dv=v′dx$."},
 {"t":"eq","eq":"∫ u dv = uv − ∫ v du","cap":"Indefinite integrals, up to a constant"},
 {"t":"take","x":"Keep the product $uv$. Subtract the integral with the differentiation and integration roles exchanged."}]});

/* 2 · Terms, Guess */
rc98("calc2-integration-1",2,{p:[
 {"t":"p","x":"For $∫ x exp(x) dx$, taking an antiderivative of $exp(x)$ leaves it unchanged."},
 {"t":"take","x":"Differentiate $x$. Its derivative is $1$, so the remaining integral is $∫ exp(x) dx$."},
 {"t":"p","x":"Other choices can leave the same amount of work or make the integral harder."}],
 g:{at:1,q:"Which factor should you differentiate to simplify this integral?",o:[
  ["$x$",1,"Its derivative is 1, so the remaining integrand is just the exponential."],
  ["$exp(x)$",0,"Its derivative stays exponential. Integrating x would raise the power of the polynomial."]]}});

/* 3 · Rule in words → formula, Fill "subtracting". d(uv)=u dv+v du; evaluating (x−1)exp(x) gives 0−(−1)=1 */
rc98("calc2-integration-1",3,{p:[
 {"t":"p","x":"Integrate the product rule. Isolate the original integral by [[subtracting]] the exchanged integral."},
 {"t":"eq","eq":"d(uv) = u dv + v du"},
 {"t":"p","x":"For $x exp(x)$ the boundary expression is $x exp(x) − exp(x)$."},
 {"t":"step","f":"[(x − 1)exp(x)]_{0}^{1}","v":"1","u":"","fin":1}]});

/* ---------- calc2-integration-2 · Trigonometric powers and identities ---------- */
/* 0 · Plain text, no interaction */
rc98("calc2-integration-2",0,{p:[
 {"t":"p","x":"Trigonometric identities give different expressions for the same function."},
 {"t":"p","x":"Use one to replace a hard product of sines and cosines with pieces you can integrate."}]});

/* 1 · Process chain, no interaction. sin²x=1−cos²x and d(cos x)=−sin x dx; the cosine case follows from d(sin x)=cos x dx */
rc98("calc2-integration-2",1,{p:[
 {"t":"p","x":"For whole-number powers of sine and cosine, an odd power lets you save one factor to serve as the derivative in a substitution."},
 {"t":"p","x":"If sine has the odd power, save $sin(x) dx$. Replace the remaining pairs of sine factors using $sin^2(x)=1−cos^2(x)$."},
 {"t":"p","x":"Then substitute $u=cos(x)$. For an odd cosine power, save $cos(x) dx$ and substitute $u=sin(x)$."},
 {"t":"take","x":"If both powers are even, a half-angle identity rewrites a square in terms of cosine at twice the original angle."}]});

/* 2 · Rule in words → formula, Fill "both contributions". cos(2x)=1−2 sin²x; integral of the constant 1/2 is x/2 */
rc98("calc2-integration-2",2,{p:[
 {"t":"p","x":"The half-angle identity splits a sine square into a constant and a cosine term. Keep [[both contributions]] when integrating."},
 {"t":"eq","eq":"sin^2(x) = (1 − cos(2x))/2","cap":"x is an angle in radians"},
 {"t":"p","x":"The constant $1/2$ integrates to $x/2$."}]});

/* 3 · Formula → value rows, Guess. Antiderivative x/2−sin(2x)/4; sin(2π)=sin(0)=0, leaving π/2 */
rc98("calc2-integration-2",3,{p:[
 {"t":"p","x":"For $∫_{0}^{π} sin^2(x) dx$, use the identity and integrate each term. The cosine part gives $−sin(2x)/4$."},
 {"t":"p","x":"The sine term contributes zero. The constant contribution accounts for the entire result."},
 {"t":"step","f":"[x/2]_{0}^{π}","v":"π/2","u":"","fin":1}],
 g:{at:1,q:"What does that sine term contribute across these bounds?",o:[
  ["A positive amount",0,"The numerator is zero at each bound, so their difference is zero."],
  ["Zero",1,"Both bounds give zero for the sine term."]]}});
