# Calculus II reveal cards

Staged against b139. Converted all four cards in each of the 24 lessons, for 96 cards in total. Every lesson has one Guess. Twenty-three cards have a Fill, and 49 have neither. The indices below are zero-based. The existing figures still supply the visuals for area between functions, arc length, polar area, and the focus-based conic.

| Lesson ID | Guess | Fill |
| --- | --- | --- |
| `calc2-integration-1` | 2 | 3 |
| `calc2-integration-2` | 3 | 2 |
| `calc2-integration-3` | 2 | 3 |
| `calc2-integration-4` | 2 | 1 |
| `calc2-improper-numerical-1` | 2 | 0 |
| `calc2-improper-numerical-2` | 2 | 1 |
| `calc2-improper-numerical-3` | 2 | 1 |
| `calc2-improper-numerical-4` | 2 | 3 |
| `calc2-applications-1` | 2 | 1 |
| `calc2-applications-2` | 2 | 1 |
| `calc2-applications-3` | 2 | 3 |
| `calc2-applications-4` | 3 | 2 |
| `calc2-series-1` | 3 | 1 |
| `calc2-series-2` | 3 | 2 |
| `calc2-series-3` | 3 | 1 |
| `calc2-series-4` | 3 | 2 |
| `calc2-power-series-1` | 3 | 2 |
| `calc2-power-series-2` | 3 | 2 |
| `calc2-power-series-3` | 2 | 1 |
| `calc2-power-series-4` | 2 | 1 |
| `calc2-parametric-polar-1` | 3 | 2 |
| `calc2-parametric-polar-2` | 2 | 3 |
| `calc2-parametric-polar-3` | 2 | 3 |
| `calc2-parametric-polar-4` | 3 | — |

## Content notes

- The polar conic card defines $p$ as the semi-latus rectum. The figure uses $p$ for the focus-to-directrix distance, so its numerator $ep$ is the quantity called $p$ on the card.
- The alternating-series card states the condition for using the remainder bound from the first omitted term. The principal-value example distinguishes coordinated cutoffs from independent one-sided limits.
- The rendered slides were checked using the Cloud image's Chromium at 375 × 812. The reveal checker exercised every Guess option and Fill state.

## Existing question issues for review

| Key | Issue | Suggested fix |
| --- | --- | --- |
| `calc2-applications-4#1` | The nonuniform density gives a center of mass of $2/3$. The geometric centroid of the segment is $1/2$. | Ask for the center-of-mass coordinate. |
| `calc2-series-3#3` | Eventual decrease alone does not make the next omitted term a valid bound at the chosen truncation point. | Require decreasing magnitudes from the first omitted term onward, with limit zero. |
| `calc2-power-series-1#4` | The ordering question requires the left endpoint before the right, though either order is valid. | Combine the two checks into one step to test both endpoints separately. |

Please confirm whether the future conic figure should adopt the card's semi-latus rectum notation.

## Validation

- `cards course calc2 --extra codex/cards/calc2.js` — 96 reveal cards in 24 lessons checked, 0 with issues.
- `course calc2 --extra codex/cards/calc2.js` — 24 lessons run, 0 with issues.
- Registration check — 24 Calc II lessons in `RC98`, with all 96 card indices present and no duplicates.
- Visually reviewed 96 finished cards and 24 answered Guesses at phone width. The screenshots are in the ignored `codex/shots/calc2/` directory. The layout and page-error checks reported no issues.

## Review

Reviewed all 96 cards and 102 questions across 24 lessons against the learning-design checklist. Compared the lesson export, figures, and registered demos with the card examples. Python confirmed all 24 numeric fill answers within their 0.2% tolerances and both numeric multiple-choice keys. The review leaves 24 Guesses and 18 Fills. The table above records the maker's original placements.

### Card changes

Card indices are zero-based.

| Card | Problem and fix |
| --- | --- |
| `calc2-integration-1` · 3 | The Fill repeated the previous subtraction rule. Moved it to definite-bound evaluation and added the product-rule assumptions and arithmetic. |
| `calc2-integration-2` · 1 | The odd-sine method omitted the sign in the differential. Wrote out both substitutions. |
| `calc2-integration-2` · 2 | The Fill was vague and radian measure was assumed. Asked how to integrate the two terms and defined radians. |
| `calc2-integration-2` · 3 | The antiderivative skipped the inner factor of two. Added the chain-rule step before the Guess. |
| `calc2-integration-3` · 0 | The change of variable went unnamed. Defined trigonometric substitution. |
| `calc2-integration-3` · 2 | The differential was assumed. Defined it and showed the derivative factor and converted bounds. |
| `calc2-integration-3` · 3 | The previous card revealed the perfect-square Fill. Removed it and captioned the identity. |
| `calc2-integration-4` · 1 | The polynomial-division condition already answered the lower-degree Fill. Made the proper-fraction definition plain text. |
| `calc2-integration-4` · 2 | The general repeated-factor rule and the term irreducible quadratic were implicit. Stated both. |
| `calc2-integration-4` · 3 | The example skipped domain and terminology. Named coefficient matching and distinguished the fraction's domain from the resulting polynomial identity. |
| `calc2-improper-numerical-1` · 0 | The Fill ended the card. Added a later explanation of a finite limiting total. |
| `calc2-improper-numerical-1` · 2 | The exponent's domain was implicit. Specified a fixed real exponent. |
| `calc2-improper-numerical-1` · 3 | The tail was unnamed. Defined it as the contribution beyond the cutoff. |
| `calc2-improper-numerical-2` · 0 | The definition missed undefined interior points. Added them. |
| `calc2-improper-numerical-2` · 1 | Independence of the limits needed a concrete consequence. Explained that each must be finite before adding them. |
| `calc2-improper-numerical-3` · 1 | The formula gave away the Fill and the rule went unnamed. Introduced the trapezoid rule, placed the Fill first, and explained the combined interior weight. |
| `calc2-improper-numerical-4` · 1 | The glossary gave away the next Guess. Defined order of accuracy through powers of spacing and specified the grid and smoothness assumptions. |
| `calc2-improper-numerical-4` · 3 | The Fill hid new jargon and roundoff was missing. Defined the asymptotic regime and roundoff in plain text. |
| `calc2-applications-1` · 0 | The next card's figure gave away its Fill. Put the difference-of-heights Fill before the figure and revealed the subtraction on the next piece. |
| `calc2-applications-1` · 1 | The figure revealed the old Fill. Used the card to teach where to split and how to add the pieces. |
| `calc2-applications-2` · 1 | The washer Fill lacked an explanation and the shell shape was implicit. Added the right-angle reveal and defined a shell as a cylindrical layer. |
| `calc2-applications-2` · 2 | The setup stated the Guess answer. Asked for the radius and gave separate feedback for using the origin or adding coordinates. |
| `calc2-applications-2` · 3 | The rotation axis and integration step were implicit. Named the x-axis and showed how disk areas yield volume. |
| `calc2-applications-3` · 1 | The arc-length example ended before the result. Added the worked value \(2\sqrt{10}\approx 6.325\). |
| `calc2-applications-3` · 3 | The Fill hid hypotenuse and the earlier figure already supplied the relation. Explained the right-triangle rule in plain text. |
| `calc2-applications-4` · 0 | The centroid definition left the calculation implicit. Related geometric first moment to total length or area. |
| `calc2-applications-4` · 1 | The weighted-integral notation lacked a definition and clear grouping. Defined linear density and labeled and grouped the mass-moment quotient. |
| `calc2-applications-4` · 2 | The force sign and constant-force special case needed context. Stated the sign convention and derived signed displacement from the work integral. |
| `calc2-series-1` · 0 | The opening card gave away the term-test Guess. Used running-total setup instead. |
| `calc2-series-1` · 1 | The final Fill hid an undefined limit. Used a plain relation and explained what the limiting total represents. |
| `calc2-series-1` · 2 | The convergence discussion missed the zero first term. Added the all-zero case. |
| `calc2-series-1` · 3 | The term test and harmonic grouping needed concrete explanations. Stated the test and showed the first pair of the grouping. |
| `calc2-series-2` · 2 | The tail cutoff was undefined. Specified the last included term and where its comparison integral starts. |
| `calc2-series-2` · 3 | The reveal skipped the outcome of the Guess. Stated the inconclusive case before the general comparison rules. |
| `calc2-series-3` · 1 | The remainder rule needed the zero-limit condition and an explicit absolute bound. Stated both and worked the first omitted magnitude. |
| `calc2-series-3` · 2 | Questions tested rearrangement guarantees the cards omitted. Distinguished absolute and conditional convergence under reordering. |
| `calc2-series-3` · 3 | The Guess's harmonic-series glossary exposed the magnitude sum's behavior. Predicted convergence for a new alternating geometric series and kept the harmonic series as a comparison. |
| `calc2-series-4` · 1 | The root order was introduced late. Defined both limits with the index and ratio denominator conditions. |
| `calc2-series-4` · 2 | The final Fill hid a technical term. Blanked the threshold and defined absolute convergence in the following piece. |
| `calc2-series-4` · 3 | The feedback implied both example series have sums. Explained the inconclusive result with one convergent and one divergent example. |
| `calc2-power-series-1` · 0 | Distance lost the sign of odd powers. Used input minus center and defined absolute convergence before the radius. |
| `calc2-power-series-1` · 1 | The geometric ratio and radius notation were assumed. Defined both in the worked example. |
| `calc2-power-series-1` · 2 | The endpoint Fill was final. Added a later piece explaining how separate tests can give different results. |
| `calc2-power-series-1` · 3 | Test names were unexplained and the endpoint limit was vague. Defined the two limits, then explained the term test at the negative endpoint. |
| `calc2-power-series-2` · 1 | Factorial and the zeroth derivative needed definitions. Introduced both before the coefficient formula. |
| `calc2-power-series-2` · 2 | The final Fill lacked a reveal and the polynomial was unnamed. Moved the Fill before the named Maclaurin polynomial and worked value. |
| `calc2-power-series-2` · 3 | The earlier factorial formula gave away the Guess. Asked whether a cubic term contributes to the second derivative at the center and showed the vanishing factor. |
| `calc2-power-series-3` · 1 | The bound omitted smoothness and confused order with degree. Required continuous derivatives over the connecting interval and used order-two terminology. |
| `calc2-power-series-4` · 1 | The last-piece Fill lacked a reveal. Replaced it with a prediction about endpoint convergence and gave an integration example where it changes. |
| `calc2-power-series-4` · 3 | Uniform convergence and leading order needed precision. Explained the common term count for a chosen accuracy and defined the lowest surviving power. |
| `calc2-parametric-polar-1` · 0 | The question term parametric derivatives was unstated. Named the coordinate rates. |
| `calc2-parametric-polar-1` · 3 | The Guess allowed a zero denominator. Required a nonzero horizontal rate. |
| `calc2-parametric-polar-2` · 2 | An earlier card gave away the general traversal Guess. Used an outward-and-back example to distinguish total distance from displacement. |
| `calc2-parametric-polar-2` · 3 | The last-piece Fill hid a technical term. Explained the distance calculation in plain text. |
| `calc2-parametric-polar-3` · 0 | Coordinate meanings and negative radius were implicit. Introduced the Cartesian coordinates and explained the opposite ray. |
| `calc2-parametric-polar-3` · 1 | The wedge was shown before sector was defined. Named the sector and connected it to the figure. |
| `calc2-parametric-polar-3` · 2 | The example relied on the figure for the integration rule. Stated the integrand before working the quarter-circle area. |
| `calc2-parametric-polar-3` · 3 | The sector formula lacked explicit sweep conditions. Specified a fixed nonnegative radius and a single sweep measured in radians. |
| `calc2-parametric-polar-4` · 1 | Primes and the figure's relevance were implicit. Named the angular derivatives and connected the figure to varying radius. |
| `calc2-parametric-polar-4` · 2 | The card and figure overloaded \(p\). Used \(\ell=ep\) for the semi-latus rectum, defined the distance ratio, and stated the directrix and focus-side conditions. |
| `calc2-parametric-polar-4` · 3 | The Guess feedback lacked a concrete direction-change example. Showed both Cartesian rates at fixed positive radius. |

### Question changes

The guarded edits in `codex/fixes/calc2.js` keep every lesson ID, question index, and numeric key.

| Question | Problem and fix |
| --- | --- |
| `calc2-integration-2#2` | Removing one factor works for any positive power. Specified the useful feature of an odd power, which leaves an even power. |
| `calc2-improper-numerical-2#0` | The keyed response inferred divergence from a principal value. Required a separate check of the ordinary integral. |
| `calc2-applications-3#0` | The feedback generalized three distinct mistakes. Explained missing vertical motion, the squared slope, and the length square root. |
| `calc2-applications-4#1` | The geometric centroid is \(1/2\). Asked for the center of mass to match \((2/3)/1=2/3\). |
| `calc2-series-1#0` | The feedback did not distinguish the three misconceptions. Explained term size, sign, and running totals separately. |
| `calc2-series-1#4` | The quotient could be calculated before testing convergence. Asked learners to report the sum after confirming the ratio condition. |
| `calc2-series-3#0` | The feedback generalized the sign and rearrangement errors. Explained both sums and when order can matter. |
| `calc2-series-3#3` | Eventual decrease can begin after the first omitted term. Made the order and remainder condition specific to the omitted tail. |
| `calc2-power-series-1#4` | The key imposed an arbitrary order on independent endpoint tests. Combined the tests into one step. |
| `calc2-power-series-3#1` | The order-two sine polynomial \(x\) has degree one. Corrected the wording and made the derivative bound explicit. |
| `calc2-parametric-polar-3#3` | Squaring the boundary could precede choosing the bounds. Made each step depend on the previous one, from locating angles through integration. |
| `calc2-parametric-polar-4#0` | The feedback grouped distinct derivative mistakes. Explained the missing coordinate conversion, radial variation, and direction change. |

### Verification

- `cards course calc2` with both staged scripts returned “96 reveal cards in 24 lessons checked, 0 with issues.”
- `course calc2` with both staged scripts returned “24 lessons run, 0 with issues.”
- Registration and guard checks found 24 lessons, all 96 expected card indices, 102 question positions, and 12 successful question edits. The checks ran on the branch's b139 app and on b140 at `8197492`, the fetched main revision at verification time.
- Inspected 96 finished cards and 24 answered Guesses in headless Chromium at 375 × 812, including fresh captures for the final edits. Screenshots are in the ignored `codex/shots/calc2-review/` directory.

### Existing demo issues for the shipping handoff

- `c2trig` labels the integral over \([0,2\pi]\) as an average. At power two the integral is \(\pi\), and the average is \(1/2\).
- `c2geo` reports divergence for the all-zero series at \(|r|\ge1\). The tile caption also says the sum runs away at \(r=-1\), where nonzero terms make partial sums oscillate.
- `c2alt` uses the 20,000-term partial sum as its displayed limit. At \(p=1\) and 20 terms, the displayed error is about 0.02435, while using \(\ln 2\) gives 0.02438. Both are below \(1/21\).
- `c2polar` labels the full sweep integral as area even when the sweep counts an inner loop again. For \(a=0.5, b=1\), the full sweep is about 2.356, while the geometric area is about 2.220.
- `c2conic` allows zero eccentricity at finite directrix distance, which gives a point while the readout says ellipse. The card uses \(e>0\). The equation bank calls the conic scale \(p\). The card uses \(\ell\) for that same scale and follows the figure in using \(p\) for directrix distance.
