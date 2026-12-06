/* diffeq-first-order-1#4 · major · Both checks are required and can be done in either order. */
qfix("diffeq-first-order-1", 4, /^Order an initial-value solution check\.$/, q => {
  q.t = "mc";
  q.q = "You have a candidate solution to an initial-value problem. What must you verify?";
  q.ans = "It satisfies the equation on an interval containing the initial point and matches the initial data.";
  q.wrong = [
    "It matches the initial data. The equation then holds automatically.",
    "It satisfies the equation. The initial data can be skipped.",
    "It is defined on an interval containing the initial point. That alone verifies it."
  ];
  q.why = "Check the equation on an interval where both the candidate and the equation are defined, and check the initial data there. Either check can come first. Being defined on the interval alone verifies neither condition.";
  delete q.items;
});

/* diffeq-first-order-4#3 · major · The flawed claim concerns uniqueness. */
qfix("diffeq-first-order-4", 3, /^Which existence claim is flawed\?$/, q => {
  q.q = "Which claim about solution conditions is flawed?";
  q.why = "Continuity of the right-hand side can ensure local existence. A uniqueness guarantee needs an additional condition, such as local Lipschitz continuity in the state. Checking the domain, the assumptions near the initial state, and any excluded cases helps establish where a solution is valid.";
});

/* diffeq-second-order-1#0 · major · A double root gives the second solution t exp(rt). */
qfix("diffeq-second-order-1", 0, /^“That repeated root needs the extra time factor\.”$/, q => {
  q.ans = "Use time times the exponential, t exp(rt), as the second solution.";
  q.why = "For a double characteristic root r, exp(rt) and t exp(rt) are independent. Two constant multiples of exp(rt) are dependent. Both initial conditions and the original root still apply.";
});

/* diffeq-second-order-2#0 · major · Multiply by a power of time set by the root multiplicity. */
qfix("diffeq-second-order-2", 0, /^“The trial particular solution duplicates a homogeneous mode\.”$/, q => {
  q.ans = "Multiply the trial by tᵐ, where t is time and m is the overlapping root’s multiplicity.";
  q.why = "If the overlapping characteristic root has multiplicity m, multiplying the trial by tᵐ moves it outside the homogeneous solution space. The original trial gives a singular coefficient equation. Keep the homogeneous mode and use the adjusted trial to find the forced response.";
});

/* diffeq-systems-2#0 · major · Zero real parts rule out asymptotic stability. */
qfix("diffeq-systems-2", 0, /^“Negative real parts make the modes decay\.”$/, q => {
  q.why = "With all real parts negative, even nonzero initial states decay to zero after transients. Imaginary parts set oscillation frequencies. Zero-real-part modes can persist, and a nontrivial Jordan block for such a mode can cause polynomial growth. Either way, some initial states fail to converge to zero.";
});

/* diffeq-systems-3#0 · critical · An eigenvalue with positive real part already proves instability. */
qfix("diffeq-systems-3", 0, /^“The zero eigenvalue makes this linearized verdict inconclusive\.”$/, q => {
  q.q = "“One eigenvalue is zero and none has positive real part. The linearized stability test is inconclusive.”";
  q.why = "An eigenvalue with positive real part would prove instability. With a zero eigenvalue and no positive real parts, higher-order terms can determine stability. Keep the neutral direction in the model and examine those terms or use another test.";
});

/* diffeq-numerical-series-1#3 · major · Forward Euler is itself a one-stage Runge–Kutta method. */
qfix("diffeq-numerical-series-1", 3, /^Match each term to its meaning\.$/, q => {
  q.pairs[1] = ["Multistage Runge–Kutta method", "Step method using rate evaluations at multiple stages"];
  q.why = "Forward Euler uses one rate evaluation at the start of the step. A multistage Runge–Kutta method uses several rate evaluations per step. Global error is the solution error accumulated over the interval.";
});
