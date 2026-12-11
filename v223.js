/* ===== v223 (2026-12-06): numm-opt-2 writes the gradient as ∇f =====
   Seth's flag: use the gradient symbol if that's correct, and have equations and their words read in the same
   variable order. Cards 2–5 only (checked: ∇f is the gradient of f at the current x, as numm-opt-1 already writes it;
   no values, questions or ids changed). */
try{FB.ver="b223"}catch(e){}
try{TF48.unshift({b:"b223",k:"nab223",t:"Gradient written as ∇f",c:"Gradient descent, Newton and Adam: cards show ∇f instead of g, with variables listed in the order the equation reads.",go:["lesson","numm-opt-2"]})}catch(e){}

/* card 2: order x_new, x, α, ∇f */
rc98("numm-opt-2",1,{p:[
 {t:"eq",lab:"Fixed quadratic",eq:"f(x) = ax_1^2 + x_2^2",cap:"a > 0 sets curvature along coordinate x₁."},
 {t:"eq",lab:"Gradient descent",eq:"x_{new} = x − α∇f(x)",cap:"All quantities are dimensionless."},
 {t:"vars",vars:[["x_{new}","next point"],["x","current coordinate vector"],["α","positive step size"],["∇f(x)","gradient of f at x"],["H","Hessian, the matrix of second derivatives"]]}]});
/* card 3: words in the order of Hp = −∇f */
rc98("numm-opt-2",2,{p:[
 {t:"p",x:"For this positive-definite quadratic, the local quadratic model is the whole objective."},
 {t:"eq",lab:"Full Newton step",eq:"Hp = −∇f(x)",cap:"H is the Hessian, p is the step and ∇f is the gradient."},
 {t:"take",x:"Add $p$ to the current point. The full Newton step reaches the unique minimum in one move."}],
 g:{at:2,q:"Where does that full step land?",o:[
  ["At the minimum",1,"The quadratic model is exact, and solving the Newton system minimizes it."],
  ["Partway there",0,"A shortened step could stop partway. A full step minimizes the exact quadratic."]]}});
/* card 4: ∇f for g (b195 text) */
rc98("numm-opt-2",3,{p:[
 {t:"p",x:"Set $a=2$ in the fixed quadratic and start at $x=(1,2)$. The gradient $∇f$ is $(4,4)$."},
 {t:"step",f:"x − 0.1∇f",v:"(0.6, 1.6)",u:""},
 {t:"p",x:"The Hessian is diagonal with entries $4$ and $2$. Divide the negative gradient by those entries to get Newton's step $p=(−1,−2)$."},
 {t:"step",f:"x + p",v:"(0, 0)",u:"",fin:1},
 {t:"p",x:"Newton lands [[exactly]] because the model is quadratic and the Hessian is nonsingular."}]});
/* card 5: x_new before x; ∇f for g */
rc98("numm-opt-2",4,{p:[
 {t:"eq",lab:"Adam, per coordinate",eq:"x_{new} = x − α_A v̂/(√{ŝ}+ε)",cap:"All quantities are dimensionless."},
 {t:"vars",vars:[["x_{new}, x","next and current points"],["α_A","step size"],["v̂, ŝ","bias-corrected averages of gradients and squared gradients"],["ε","small positive stabilizer"]]},
 {t:"p",x:"Take $a=2$ and start at $(1,2)$, so $∇f=(4,4)$. With zero initial moments, each first corrected average is $4$ and each squared average is $16$. Use $α_A=0.3$; $ε$ is negligible beside $√{16}$."},
 {t:"step",f:"(1,2) − 0.3 · 4/√{16} each",v:"(0.7, 1.7)",u:"",fin:1}]});

/* the explanation of #3 names the same equation (text only) */
{const l223=bq32("numm-opt-2"),q223=l223&&l223.qs[3];if(q223&&q223.why)q223.why=q223.why.replace("Hp=-g","Hp=−∇f(x)")}
