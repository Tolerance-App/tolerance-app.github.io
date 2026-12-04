/* ===== Calculus II question fixes (reviewed on b139 and b140) ===== */

/* calc2-integration-2#2 · An odd power leaves an even power after taking out one factor. */
qfix("calc2-integration-2",2,/^Match each term to its meaning\.$/,q=>{
 q.pairs[1][1]="Power that leaves an even power after removing one factor";
 q.why="A half-angle identity rewrites a squared trigonometric function. An odd power leaves an even power once you set aside one factor. Radians measure an angle as arc length divided by radius.";
});

/* calc2-improper-numerical-2#0 · A finite principal value alone does not decide ordinary convergence. */
qfix("calc2-improper-numerical-2",0,/^“That is a principal value,/,q=>{
 q.ans="The symmetric cutoff leaves ordinary convergence to be checked separately.";
 q.why="A principal value uses matched cutoffs. Ordinary convergence requires two independent finite limits, so neither arbitrary cancellation nor the right side alone suffices. A finite symmetric limit can still occur when the separate limits diverge.";
});

/* calc2-applications-3#0 · Explain the three distinct errors in the arc-length setup. */
qfix("calc2-applications-3",0,/^“Include the arc-length stretch factor\.”$/,q=>{
 q.why="Horizontal distance alone ignores vertical motion. Use the square of the slope because the horizontal and vertical increments are perpendicular. Take the square root of the sum of their squares to recover a length.";
});

/* calc2-applications-4#1 · Mass = 1, first mass moment = 2/3, geometric centroid = 1/2. */
qfix("calc2-applications-4",1,/^A dimensionless line segment .*Find its centroid coordinate\.$/,q=>{
 q.q=q.q.replace("Find its centroid coordinate.","Find its center-of-mass coordinate.");
});

/* calc2-series-1#0 · Individual terms do not determine convergence by themselves. */
qfix("calc2-series-1",0,/^“The terms vanish,/,q=>{
 q.why="Terms must tend to zero for a series to converge, but the harmonic series shows that this alone does not suffice. Positive terms can form a convergent geometric series. A bound on a single term's size does not bound the running total.";
});

/* calc2-series-1#4 · Check the convergence condition before reporting the candidate sum. */
qfix("calc2-series-1",4,/^Order a geometric-series check\.$/,q=>{
 q.q="Order a convergence check and sum calculation for a geometric series with a nonzero first term.";
 q.items[2]="Report the first term divided by one minus the ratio as the sum";
});

/* calc2-series-3#0 · Conditional convergence depends on the signs and can depend on term order. */
qfix("calc2-series-3",0,/^“It converges only because of the signs\.”$/,q=>{
 q.why="In conditional convergence the signed sum converges and the sum of magnitudes diverges. Removing the signs can therefore destroy convergence. Reordering preserves an absolutely convergent sum but can change a conditionally convergent sum.";
});

/* calc2-series-3#3 · Eventual decrease can begin after the first omitted term. */
qfix("calc2-series-3",3,/^Order an alternating-series error estimate\.$/,q=>{
 q.items=[
  "Identify the first omitted term",
  "From that term onward, verify alternating signs and magnitudes decreasing to zero",
  "Use the first omitted magnitude as the absolute error bound"
 ];
 q.why="The magnitude of the first omitted term bounds the absolute error if the tail alternates and its magnitudes decrease to zero from that term onward.";
});

/* calc2-power-series-1#4 · Left and right endpoint tests can be done in either order. */
qfix("calc2-power-series-1",4,/^Order a power-series interval calculation\.$/,q=>{
 q.items=[
  "Find the open interval from the ratio or root test",
  "Substitute both endpoints and test their series separately",
  "State the interval with justified endpoint inclusion"
 ];
});

/* calc2-power-series-3#1 · The order-two Taylor polynomial has degree one. */
qfix("calc2-power-series-3",1,/^For dimensionless x, approximate sin\(x\) by x at x=0\.1\./,q=>{
 q.q="For radian x, the order-two Taylor polynomial of sin(x) about zero is x. At x=0.1, use the third derivative bound |−cos(x)|≤1 to find the Lagrange bound |x|³/6.";
});

/* calc2-parametric-polar-3#3 · Choose a sweep using the angles that delimit the region. */
qfix("calc2-parametric-polar-3",3,/^Order a polar area calculation\.$/,q=>{
 q.items=[
  "Locate the angles where the region begins, ends, or would start to repeat",
  "Use those angles to choose bounds that cover the region once",
  "Integrate half the squared radial boundary over the chosen bounds"
 ];
 q.why="The bounds select a single sweep of the region. Each small sector contributes half the squared radius times the angle increment.";
});

/* calc2-parametric-polar-4#0 · Explain the distinct missing derivative terms. */
qfix("calc2-parametric-polar-4",0,/^“Radial change is not the Cartesian tangent by itself\.”$/,q=>{
 q.why="Using dr/dθ alone skips the coordinate conversion. Freezing r drops its derivative when r varies. Holding sine and cosine fixed drops the change in direction.";
});
