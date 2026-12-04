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
