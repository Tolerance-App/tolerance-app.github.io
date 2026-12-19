/* ===== v143 (2026-12-04): Codex content: Programming, fixes for Programming =====
   Staged by Codex (codex/README.md), reviewed by a second Codex pass, shipped by Claude with tools/ship_codex.py.
   Cards only add rc98 entries; fixes edit questions in place (ids and question order unchanged).
   Reports: origin/codex-cards-code:codex/cards/code.md */
try{FB.ver="b143"}catch(e){}

/* ======== cards · code (from origin/codex-cards-code, 6d96f4a) ======== */
/* ===== Reveal cards for Programming · staged against b140 =====
   1. All 65 cards of the 16 Programming lessons (code-python-1…4, code-matlab-1…4, code-c-1…4,
      code-functions-1…4) as reveal cards (rc98, format in v98.js; code block in v138.js). Reviewed against b141.
      Guess on 19 cards, Fill on 19, 27 with neither. Placements are indexed by lesson and card in code.md. */

/* ---------- code-python-1 · Values, types and arithmetic ---------- */
/* 0 · Terms → code, no interaction. 250.0 is an example float literal. */
rc98("code-python-1",0,{p:[
 {t:"p",x:"A **variable** is a name for a value. In Python the value has a type, such as int or float."},
 {t:"p",x:"An int is a whole number. A float can represent fractions, sometimes approximately."},
 {t:"code",l:["F = 250.0","type(F)   # float"]},
 {t:"p",x:"A str holds text. A bool holds True or False."}]});

/* 1 · Rule in words → code, Fill "keeps". 7 ÷ 2 = 3.5; 2³ + 3² = 8 + 9 = 17. */
rc98("code-python-1",1,{p:[
 {t:"p",x:"In Python 3, dividing integers with a single slash [[keeps]] the fractional part and gives a float."},
 {t:"code",l:["7 / 2  # 3.5"]},
 {t:"p",x:"Use plus, minus and asterisk to add, subtract and multiply. Two asterisks raise a number to a power before multiplication or addition."},
 {t:"code",l:["2 ** 3 + 3 ** 2  # 17"]}]});

/* 2 · Compare pair + Guess. 7 = 2·3 + 1; floor(−7/2) = −4 and −7 = 2·(−4) + 1. */
rc98("code-python-1",2,{p:[
 {t:"p",x:"Floor division (//) rounds a division result down to a whole number. With a positive divisor, % gives the nonnegative remainder."},
 {t:"code",l:["7 // 2  # 3","7 % 2   # 1"]},
 {t:"code",l:["-7 // 2  # -4","-7 % 2   # 1"]},
 {t:"take",x:"Use // when you need a floor, such as counting full groups of a positive size. Python rounds negative quotients down too."}],
 g:{at:2,q:"What does −7 // 2 give?",o:[
  ["−3",0,"Dropping the fractional part would move toward zero. Python floors the quotient."],
  ["−4",1,"The quotient is −3.5. Its floor is −4."]]}});

/* 3 · Worked formatting, no interaction. sigma is an example in MPa; rounding 12.34 to tenths gives 12.3. */
rc98("code-python-1",3,{p:[
 {t:"p",x:"An **f-string** inserts a value into text where the braces appear."},
 {t:"code",l:["sigma = 12.34","print(f\"σ = {sigma:.1f} MPa\")"]},
 {t:"code",lab:"Printed",l:["σ = 12.3 MPa"]},
 {t:"take",x:"The format .1f rounds the display to one digit after the decimal point. The stored value stays the same."}]});

/* ---------- code-python-2 · Lists and loops ---------- */
/* 0 · Definition → code, no interaction. Loads are sample values; position 0 is 120 N, positions −1 and −2 hold 95 and 340 N. */
rc98("code-python-2",0,{p:[
 {t:"p",x:"A **list** keeps its items in order. An **index** selects one position, starting at zero."},
 {t:"code",l:["loads = [120, 340, 95]  # N","loads[0]   # 120","loads[-1]  # 95","loads[-2]  # 340"]},
 {t:"p",x:"Negative indices count from the end. Start with −1 for the last item."},
 {t:"take",x:"Use len(loads) to count the items in the list."}]});

/* 1 · Process chain → code, no interaction. range(3) yields 0, 1, 2. */
rc98("code-python-2",1,{p:[
 {t:"p",x:"A for loop visits items in order. The indented lines run once for each item."},
 {t:"code",l:["for load in loads:","    print(load)"]},
 {t:"p",x:"To run a loop a set number of times, range(n) supplies n indices starting at zero, for a nonnegative integer n."},
 {t:"code",l:["for i in range(3):","    print(i)  # 0, 1, then 2"]}]});

/* 2 · Rule in words → code, Fill "stops before". range(1,5) ends at 4; indices 0 and 1 give [120, 340]. */
rc98("code-python-2",2,{p:[
 {t:"p",x:"A **slice** selects a section of a list. With the nonnegative bounds shown here, it includes the start and [[stops before]] the end."},
 {t:"code",l:["list(range(1, 5))  # [1, 2, 3, 4]","loads[0:2]         # [120, 340]"]},
 {t:"take",x:"An off-by-one bug is a mistake in where you start or stop. Check the last index you actually want to include."}]});

/* 3 · Worked example + Guess. 0 + 120 + 340 + 95 = 555 N. */
rc98("code-python-2",3,{p:[
 {t:"p",x:"To sum the loads, start from zero and add one load on each pass. Keep the same running total across passes."},
 {t:"code",l:["total = 0","for load in loads:","    total += load","print(total)  # 555 N"]},
 {t:"p",x:"The += operator adds to the running total and stores the new value in total."},
 {t:"take",x:"Print after the loop for one final total. The built-in sum(loads) gives the same result."}],
 g:{at:1,q:"When should you print to see only the final total?",o:[
  ["After the loop",1,"Then every load has been added, and the print runs once."],
  ["Inside the loop",0,"That prints a running total each time a load is added."]]}});

/* ---------- code-python-3 · Functions, references and copies ---------- */
/* 0 · Definition → code, no interaction. Stress example uses force in N and nonzero area in m², producing Pa. */
rc98("code-python-3",0,{p:[
 {t:"p",x:"A **function** is a named set of instructions you can call again. Its parameters are the names that receive inputs."},
 {t:"p",x:"For average normal stress, use the force F in newtons acting perpendicular to a nonzero area A in square metres. The result is in pascals."},
 {t:"code",l:["def stress(F, A):","    return F / A"]},
 {t:"take",x:"The parameter names are **local** to the call. A return statement sends the computed result back to the code that called it."}]});

/* 1 · Compare pair + Guess. Starting from [], append(1) gives [1]; local xs = [] still leaves the caller's [1]. */
rc98("code-python-3",1,{p:[
 {t:"p",x:"Suppose a caller passes a list to a function. The function's parameter xs initially refers to that same list."},
 {t:"p",x:"**Rebinding** points a name at a different object. The caller's name keeps pointing at the original list."},
 {t:"code",lab:"Two operations on a list parameter",l:["xs.append(1)  # add 1 to the list","xs = []       # rebind xs"]},
 {t:"take",x:"Changing an object in place is called **mutation**. Every reference to that object sees the change."}],
 g:{at:1,q:"If the function assigns an empty list to xs, what happens to the caller's original list?",o:[
  ["It stays as it was",1,"Assignment rebinds the local parameter. The caller still refers to the original list."],
  ["It becomes empty",0,"That would require changing the original list in place. Assignment points xs at a different list."]]}});

/* 2 · Process chain, Fill "shares". Starting with [], appending x once per call adds one element to the default each time. */
rc98("code-python-3",2,{p:[
 {t:"code",l:["def add(x, xs=[]):","    xs.append(x)","    return xs"]},
 {t:"p",x:"Python evaluates a default when it defines the function. Every call that omits xs [[shares]] that list."},
 {t:"code",lab:"Create the list during the call",l:["def add(x, xs=None):","    if xs is None:","        xs = []","    xs.append(x)","    return xs"]},
 {t:"take",x:"Use None to mark a missing list. The empty list is now created afresh on each call that needs one."}]});

/* 3 · Compare pair, no interaction. Starting a = [1, 2], appending 3 through a.copy() leaves a at [1, 2]. */
rc98("code-python-3",3,{p:[
 {t:"p",x:"Assigning b = a gives the same list another name. To change the contents of a flat list independently, copy it first."},
 {t:"code",l:["a = [1, 2]","b = a.copy()  # or list(a)","b.append(3)","print(a)     # [1, 2]"]},
 {t:"p",x:"Both copy methods make a new outer list. Objects nested inside it are still shared."}]});

/* ---------- code-python-4 · Floats, NumPy and speed ---------- */
/* 0 · Definition → code, Fill "within". Python float 0.1 + 0.2 = 0.30000000000000004; isclose returns True. */
rc98("code-python-4",0,{p:[
 {t:"p",x:"A float stores a base-two approximation to many decimal values."},
 {t:"code",l:["0.1 + 0.2 == 0.3  # False"]},
 {t:"p",x:"A tolerance sets the difference you're willing to accept. Test whether the values are [[within]] that tolerance."},
 {t:"code",l:["from math import isclose","isclose(0.1 + 0.2, 0.3)  # True"]},
 {t:"take",x:"A **relative tolerance** scales with the values. An **absolute tolerance** is a fixed difference and can help when comparing near zero."}]});

/* 1 · Rule in words → code, no interaction. Elementwise F/A: 12/3 = 4 Pa and 20/4 = 5 Pa. */
rc98("code-python-4",1,{p:[
 {t:"p",x:"NumPy is a library for numerical work. Its **arrays** hold entries you can operate on together. Here F and A each hold two entries and all areas are positive."},
 {t:"code",l:["import numpy as np","F = np.array([12, 20])  # N","A = np.array([3, 4])    # m²","sigma = F / A          # [4., 5.] Pa"]},
 {t:"p",x:"Each force is divided by the area at the same position. Multiplying an array by one number instead multiplies every entry by that number."},
 {t:"take",x:"Passing the array to one operation is called **vectorizing**. Use sigma.sum() to add all the entries."}]});

/* 2 · Compare pair + Guess. Demo at 10⁶ elements: 10⁶·80 ns = 80 ms, 5 µs + 10⁶·1 ns = 1.005 ms; ratio ≈ 79.6. */
rc98("code-python-4",2,{p:[
 {t:"p",x:"Python's interpreter runs instructions. A Python loop pays that overhead on each element. A NumPy call has a fixed setup cost and typically less overhead per element."},
 {t:"p",x:"For a very short array, setup can dominate. For a large array, cheaper work on each element can repay that setup cost."},
 {t:"take",x:"For simple operations on large numeric arrays, speedups of 10 to 100 times are possible. Time your own operation to find out."}],
 g:{at:1,q:"Which case is more likely to repay NumPy's fixed setup cost?",o:[
  ["A very short array",0,"There are too few elements for the per-element savings to add up."],
  ["A large array",1,"The per-element savings have more chances to add up."]]}});

/* 3 · Compare pair, no interaction. Align (3,) as (1,3); expand the size-one axes against (3,1) to get (3,3), or 9 entries. */
rc98("code-python-4",3,{p:[
 {t:"p",x:"An array's **shape** lists its lengths along each axis, such as rows and columns. NumPy lines up those lengths from the right when adding arrays."},
 {t:"p",x:"An axis of length one can stretch to match the other array. NumPy treats a missing leading axis as length one. This is **broadcasting**."},
 {t:"code",l:["row = np.array([1, 2, 3])  # (3,)","col = row.reshape(3, 1)    # (3, 1)","(row + col).shape          # (3, 3)"]},
 {t:"take",x:"Each pair of lengths must match or include a one. Check .shape when a result is larger than you expected."}]});

/* ---------- code-matlab-1 · Arrays and indexing ---------- */
/* 0 · Definition → worked values, no interaction. Scalar 1×1, row 1×n; 0.5k for k = 0…4 gives 5 entries in a 1×5 row. */
rc98("code-matlab-1",0,{p:[
 {t:"p",x:"A **matrix** is a grid of rows and columns. A **scalar** is a single number, stored here as 1×1. A row vector has one row."},
 {t:"p",x:"Use start:step:stop to build a row. With a positive step, keep going as long as the next value is at or below the stop value."},
 {t:"code",l:["x = 0:0.5:2;   % [0 0.5 1 1.5 2]","size(x)        % [1 5]"]},
 {t:"take",x:"size reports rows first, then columns. To make a zero-filled matrix, pass those counts to zeros(rows, cols)."}]});

/* 1 · Rule in words → code, Fill "starts at". For x = [0 0.5 1 1.5 2], positions 1, 5, and 2:3 give 0, 2, and [0.5 1]. */
rc98("code-matlab-1",1,{p:[
 {t:"p",x:"A vector index selects an entry by position. MATLAB indexing [[starts at]] one."},
 {t:"code",l:["x(1)    % 0","x(end)  % 2","x(2:3)  % [0.5 1]"]},
 {t:"take",x:"Inside an index expression, end refers to the last position. Integer ranges such as 2:3 include both endpoints."}]});

/* 2 · Compare pair + Guess. 0:0.5:2 still assigns 0.5k for k = 0…4, with display determined by the semicolon. */
rc98("code-matlab-1",2,{p:[
 {t:"p",x:"When a line assigns a value, MATLAB can also print the result to the Command Window."},
 {t:"code",lab:"Same assignment",l:["x = 0:0.5:2    % displays x","x = 0:0.5:2;   % suppresses display"]},
 {t:"take",x:"End a line with a semicolon to keep the assignment and suppress output. This keeps loops from flooding the console."}],
 g:{at:1,q:"You add a semicolon after an assignment. Which part changes?",o:[
  ["What gets displayed",1,"MATLAB still makes the assignment and suppresses its automatic display."],
  ["What gets stored",0,"Both lines assign the same value. The semicolon only suppresses display."]]}});

/* 3 · Worked example, Fill "evenly spaced". Six points have 6−1 = 5 gaps, (10−0)/5 = 2, so the third point is 0 + 2·2 = 4. */
rc98("code-matlab-1",3,{p:[
 {t:"p",x:"Use linspace(a, b, n) for a chosen sample count n. It returns n [[evenly spaced]] points."},
 {t:"p",x:"For n greater than one, a and b are the first and last points. Divide their difference by the number of gaps, one fewer than the number of points."},
 {t:"code",l:["x = linspace(0, 10, 6);","% [0 2 4 6 8 10]","x(3)  % 4"]}]});

/* ---------- code-matlab-2 · Element-wise operators ---------- */
/* 0 · Terms → code, Fill "position by position". [2 4 6]./[1 2 3] = [2/1 4/2 6/3] = [2 2 2]. */
rc98("code-matlab-2",0,{p:[
 {t:"p",x:"An **element-wise** operation works [[position by position]] on equal-size arrays."},
 {t:"code",l:["a = [2 4 6];","b = [1 2 3];","a ./ b  % [2 2 2]"]},
 {t:"take",x:"The dot makes .* multiply, ./ divide and .^ raise to a power entry by entry."}]});

/* 1 · Compare pair + Guess. (1×3)(1×3) has mismatched inner sizes; [1·2, 2·4, 3·6] = [2, 8, 18]. */
rc98("code-matlab-2",1,{p:[
 {t:"p",x:"For two arrays with more than one entry each, * uses matrix multiplication. Its inner dimensions are the left column count and the right row count."},
 {t:"code",l:["x = [1 2 3];","y = [2 4 6];"]},
 {t:"p",x:"For two nonscalar arrays, the inner dimensions must match. Here the left array has three columns and the right has one row."},
 {t:"code",l:["x * y   % dimension error","x .* y  % [2 8 18]"]}],
 g:{at:2,q:"What happens with x * y for the two row vectors shown?",o:[
  ["It gives a row",0,"Pairwise multiplication gives a row. Use the dotted operator for it."],
  ["It gives an error",1,"Matrix multiplication needs the column count on the left to match the row count on the right."]]}});

/* 2 · Rule in words → code, no interaction. [1² 2² 3²] = [1 4 9]; x is 1×3, so x*x is undefined. */
rc98("code-matlab-2",2,{p:[
 {t:"p",x:"For a row vector, squaring the individual entries and raising the array to a matrix power are different operations."},
 {t:"code",l:["x = [1 2 3];","x^2   % error: x is not square","x.^2  % [1 4 9]"]},
 {t:"take",x:"Put the dot before the caret to square each entry. A matrix square multiplies a square matrix by itself."}]});

/* 3 · Definition → worked comparison, no interaction. x*x' = 1²+2²+3² = 14; x'*x is 3×3 (9 entries), x.*x is 1×3, repmat gives 2×6 (12). */
rc98("code-matlab-2",3,{p:[
 {t:"p",x:"For a real row vector x, the apostrophe transposes it into a column. A transpose swaps rows and columns."},
 {t:"code",l:["x = [1 2 3];","x * x'  % 1 + 4 + 9 = 14","x' * x  % size: 3-by-3"]},
 {t:"p",x:"Row times column adds the products of matching entries to give one number. Column times row multiplies every pair to give an **outer product** matrix."},
 {t:"p",x:"To tile a row instead, repmat repeats its block. The next example stacks two rows with two copies across."},
 {t:"code",l:["repmat(x, 2, 2)  % size: 2-by-6"]}]});

/* ---------- code-matlab-3 · Vectorizing and logical masks ---------- */
/* 0 · Rule in words → code, Fill "all at once". Input angles 0 and π/2 radians give sin(0) = 0 and sin(π/2) = 1. */
rc98("code-matlab-3",0,{p:[
 {t:"p",x:"A **vectorized** operation works on the entries of an array [[all at once]]."},
 {t:"code",l:["x = [0 pi/2];   % angles in radians","y = sin(x)      % [0 1]"]},
 {t:"take",x:"A built-in array operation can be shorter and often faster than writing a loop over the entries."}]});

/* 1 · Worked example + Guess. For x = [3 8 1 9 6], x > 5 yields [0 1 0 1 1]; positions 2, 4, 5 hold 8, 9, 6. */
rc98("code-matlab-3",1,{p:[
 {t:"p",x:"A **logical mask** is an array of true-or-false values, one per entry. MATLAB displays logical true as 1 and false as 0."},
 {t:"code",l:["x = [3 8 1 9 6];","mask = x > 5;  % [0 1 0 1 1]"]},
 {t:"p",x:"Index with the mask to get the original values at the true positions."},
 {t:"code",l:["x(mask)        % [8 9 6]","find(mask)     % [2 4 5]","x(x < 5) = 0;  % change just 3 and 1"]}],
 g:{at:2,q:"What does x(mask) give you?",o:[
  ["The matching values",1,"A mask used as an index selects values from x."],
  ["The matching indices",0,"Use find(mask) for positions. Indexing x with the mask gives the values there."]]}});

/* 2 · Process chain, Fill "before". zeros(1,n) creates a row of n slots for n samples; the first n squares fill them without growth. */
rc98("code-matlab-3",2,{p:[
 {t:"p",x:"If you know the number of results n, **preallocate** the array [[before]] the loop by reserving space for every entry."},
 {t:"code",l:["y = zeros(1, n);","for k = 1:n","    y(k) = k^2;","end"]},
 {t:"take",x:"Filling existing slots avoids the repeated requests for more storage and possible copying that growing the array can cause."}]});

/* 3 · Worked example, no interaction. sum([0 1 0 1 1]) = 3, cumsum([1 2 3 4]) = [1 3 6 10]. */
rc98("code-matlab-3",3,{p:[
 {t:"p",x:"Add the entries of a logical mask to count how many passed the test. Each true contributes one."},
 {t:"code",l:["sum(mask)  % 3"]},
 {t:"p",x:"For numeric arrays, sum adds, mean averages and max finds the largest value. cumsum gives a running total."},
 {t:"code",l:["cumsum([1 2 3 4])  % [1 3 6 10]"]},
 {t:"take",x:"On a matrix these functions can operate along a chosen dimension, for example down the rows of each column."}]});

/* ---------- code-matlab-4 · Solving systems and fitting ---------- */
/* 0 · Legend → code, no interaction. Diagonal system gives x(1) = 6/2 = 3 and x(2) = 8/4 = 2. */
rc98("code-matlab-4",0,{p:[
 {t:"p",x:"A linear system is a set of equations in the unknowns x. A holds the numbers multiplying the unknowns, called coefficients. b holds the given right sides."},
 {t:"p",x:"Use backslash to solve $Ax = b$."},
 {t:"code",l:["A = [2 0; 0 4];","b = [6; 8];","x = A \\ b  % [3; 2]"]},
 {t:"take",x:"If a square system has one solution, solve directly with backslash. Finding the inverse with inv(A) first usually adds work and rounding error."}]});

/* 1 · Terms → example + Guess. The fitted x has one coefficient per column of A. */
rc98("code-matlab-4",1,{p:[
 {t:"p",x:"A **tall** matrix A has more equations than unknowns. Suppose its columns are independent, so none can be made by combining the others."},
 {t:"p",x:"Backslash returns a **least-squares** fit. It makes the sum of the squared gaps between predictions and data as small as possible."},
 {t:"p",x:"If y is the column of measured values, each gap between Ax and y is a **residual**. An exact fit has zero residuals."},
 {t:"code",l:["x = A \\ y;  % one entry per column"]}],
 g:{at:1,q:"If the equations disagree, which solution does backslash look for?",o:[
  ["The smallest sum of squared gaps",1,"That is the least-squares criterion."],
  ["The smallest single gap",0,"Fitting just one equation can leave the others far off. Least squares counts all the gaps."]]}});

/* 2 · Legend → code, Fill "for each coefficient". A degree-1 line has two coefficients, with polyfit ordering slope before intercept. */
rc98("code-matlab-4",2,{p:[
 {t:"p",x:"For paired inputs t and measurements y, fit $y ≈ mt + c$. The slope m is the change per unit t. The intercept c is the prediction at zero."},
 {t:"p",x:"Use a column [[for each coefficient]] in A."},
 {t:"code",l:["t = t(:);  y = y(:);","A = [t, ones(size(t))];","x = A \\ y;            % [m; c]","p = polyfit(t, y, 1);  % [m c]"]},
 {t:"p",x:"The (:) form makes t and y columns. The t column in A multiplies m. The ones column multiplies c."},
 {t:"take",x:"With at least two distinct t values, polyfit of degree one fits the line and lists the slope first."}]});

/* 3 · Compare pair, no interaction. In double precision the spacing at 1 is 2⁻⁵² ≈ 2.22×10⁻¹⁶; 10¹⁶ × 2⁻⁵² ≈ 2.22. */
rc98("code-matlab-4",3,{p:[
 {t:"p",x:"Check cond(A), the **condition number**. It measures how strongly the solution can react to small changes in the input relative to its size."},
 {t:"pc",l:"Well-conditioned",c:"little amplification",v:"cond(A) ≈ 1"},
 {t:"pc",l:"Ill-conditioned",c:"large changes in the answer",v:"cond(A) ≫ 1",warn:1},
 {t:"take",x:"In the usual 64-bit floating-point format (double precision), a condition number around $10^{16}$ warns that rounding errors can overwhelm the result."}]});

/* ---------- code-c-1 · Types and integer math ---------- */
/* 0 · Terms → code, Fill "twice as many". Unsigned max is 2ⁿ−1, signed max is 2^(n−1)−1. For n = 8, 16, 32: 255 unsigned, −32768…32767 signed, and signed max 2147483647. An ADC with 12 bits has 2¹² = 4096 codes. */
rc98("code-c-1",0,{p:[
 {t:"p",x:"A bit is a 0 or a 1. Each extra bit gives [[twice as many]] patterns."},
 {t:"p",x:"A 12-bit analog-to-digital converter (ADC) encodes a reading as one of 4,096 patterns."},
 {t:"p",x:"For exact-width types in <stdint.h>, the name gives the bit count. Unsigned types start at zero. Signed types also hold negative values."},
 {t:"code",lab:"Exact-width C types",l:["uint8_t    0 to 255","int16_t   -32,768 to 32,767","int32_t    about ±2.147 billion"]},
 {t:"take",x:"With n bits, the unsigned maximum is $2^n − 1$. The signed maximum uses one fewer power of two, $2^{n−1} − 1$."}]});

/* 1 · Compare pair + Guess. 7 = 2·3 + 1; −7 = 2·(−3) − 1; C99+ integer division truncates toward zero. */
rc98("code-c-1",1,{p:[
 {t:"p",x:"When both inputs are integers, the division result is an integer. For example, 7 divided by 2 gives 3 with remainder 1."},
 {t:"code",l:["-7 / 2  // -3","-7 % 2  // -1"]},
 {t:"take",x:"Integer division truncates, dropping the fraction toward zero. A nonzero remainder from % has the sign of the number being divided."}],
 g:{at:1,q:"In modern C, where does −7 / 2 land?",o:[
  ["−3",1,"Truncation removes the fraction, moving toward zero."],
  ["−4",0,"That's flooring. C integer division moves toward zero."]]}});

/* 2 · Worked example, no interaction. 250+10 = 260; convert to uint8_t modulo 2⁸: 260−256 = 4. */
rc98("code-c-1",2,{p:[
 {t:"p",x:"**Overflow** means a result lies outside the range of the type doing the arithmetic. Unsigned arithmetic wraps around."},
 {t:"code",l:["#include <stdint.h>","uint8_t x = 250;","x += 10;  // x becomes 4"]},
 {t:"p",x:"Here C adds in int, giving 260. Storing back in the 8-bit unsigned type keeps the remainder after division by 256."},
 {t:"take",x:"Overflow in signed arithmetic has **undefined behavior**. C places no requirements on what the program does then."}]});

/* 3 · Compare pair + Guess. (float)7/2 and 7/2.0 give 7÷2 = 3.5; (float)(7/2) first truncates to 3, then converts to 3.0. */
rc98("code-c-1",3,{p:[
 {t:"p",x:"A **cast** such as (float) converts a value to the named type. Both float and double can hold fractions. C treats the written number 2.0 as double."},
 {t:"code",l:["7 / 2.0         // 3.5 as double","(float)7 / 2    // 3.5 as float","(float)(7 / 2)  // 3.0 as float"]},
 {t:"take",x:"Convert an operand before dividing if you want to keep the fraction."}],
 g:{at:1,q:"Which cast lets the division keep its fraction?",o:[
  ["Cast before dividing",1,"An operand becomes floating point, so C uses floating-point division."],
  ["Cast after dividing",0,"The integer quotient has already lost its fraction before the cast runs."]]}});

/* ---------- code-c-2 · Pointers and arrays ---------- */
/* 0 · Terms → code, Fill "through". x starts at 5 and becomes 9 because p points to x. */
rc98("code-c-2",0,{p:[
 {t:"p",x:"A **pointer** holds a memory address, the location of an object. Use & to take an object's address."},
 {t:"p",x:"Read or write [[through]] the pointer with *. That operation is called dereferencing."},
 {t:"code",l:["int x = 5;","int *p = &x;","*p = 9;  // writes 9 into x"]}]});

/* 1 · Rule in words → worked value, no interaction. Four 8-bit bytes per int32_t, so 1000 + 3·4 = 1012. */
rc98("code-c-2",1,{p:[
 {t:"p",x:"In a + i, the array name a becomes a pointer to its first entry. The index i counts entries from that start, with the first at zero."},
 {t:"code",lab:"32-bit array",l:["// a is an int32_t array","a[i]       // element at index i","*(a + i)   // the same element"]},
 {t:"p",x:"Entries in this 32-bit array take four bytes on a machine with 8-bit bytes. Start at address 1000 and advance three elements."},
 {t:"step",f:"1000 + 3 × 4",v:"1012",u:"",fin:1}]});

/* 2 · Rule in words + Guess. With 10 elements and zero-based indexing, the last valid index is 10−1 = 9. */
rc98("code-c-2",2,{p:[
 {t:"p",x:"**Bounds** are the valid positions in an array. C does not automatically check that an index stays within them."},
 {t:"p",x:"A ten-element array has indices zero through nine. Access beyond those bounds has **undefined behavior**. C gives no guarantee about the result."},
 {t:"code",lab:"Loop with an exclusive upper bound",l:["for (int i = 0; i < 10; ++i)","    a[i] = 0;"]}],
 g:{at:1,q:"For a ten-element array, what is the last valid index?",o:[
  ["9",1,"Counting starts at zero, so the last position is one less than the length."],
  ["10",0,"That is the length. Index ten lies beyond the last element."]]}});

/* 3 · Compare pair, no interaction. Passing 5 by value leaves x = 5; incrementing through &x yields 5+1 = 6. */
rc98("code-c-2",3,{p:[
 {t:"p",x:"An argument is a value supplied to a function. C copies it into the function's parameter. Adding one to a plain int parameter changes only the copy."},
 {t:"code",l:["void inc(int *n) { (*n)++; }"]},
 {t:"code",l:["int x = 5;","inc(&x);  // x becomes 6"]},
 {t:"take",x:"A copied pointer still points to the same object. The function can update that object by dereferencing it."}]});

/* ---------- code-c-3 · Bitwise operations and registers ---------- */
/* 0 · Terms → worked value, Fill "one at a time". With zero-based bit positions, shifting 1 by 5 gives 2⁵ = 32. */
rc98("code-c-3",0,{p:[
 {t:"p",x:"A hardware **register** is a storage location that controls or reports part of a device. Its individual bits can have different jobs."},
 {t:"p",x:"A **mask** marks the bits you want to work with. It lets you select bits [[one at a time]] within a stored value."},
 {t:"p",x:"Count from zero at the right. The u in 1u makes it unsigned. The << shifts its single 1 left to the selected position."},
 {t:"code",l:["1u << 5  // 32"]}]});

/* 1 · Rule in words → code, no interaction. A mask with 1 only at n sets or tests that bit; its complement has 0 only at n. */
rc98("code-c-3",1,{p:[
 {t:"p",x:"Let reg be an ordinary read/write register. Choose bit n inside the register and an unsigned mask at least as wide as reg."},
 [{t:"p",x:"Bitwise operators work on matching positions. OR gives 1 if at least one input bit is 1. AND needs both. XOR needs exactly one."},
  {t:"p",x:"Set means write 1. Clear means write 0. Toggle means flip the current bit."}],
 {t:"code",l:["unsigned mask = 1u << n;","reg |= mask;    // OR sets","reg &= ~mask;   // AND clears","reg ^= mask;    // XOR toggles","if (reg & mask) { /* bit set */ }"]},
 {t:"take",x:"The ~ flips every mask bit. Operators such as |= save the result back in reg."}]});

/* 2 · Compare pair + Guess. For 0x05 and bit 1, 0x05 OR 0x02 = 0x07; assignment of 0x02 overwrites 0x05. */
rc98("code-c-3",2,{p:[
 {t:"p",x:"Suppose a register already holds settings for several parts of a peripheral, a device built into the microcontroller."},
 {t:"p",x:"Plain assignment replaces every bit. OR assignment sets the selected bit while keeping the other bits as they were."},
 {t:"code",l:["reg = mask;   // replace all bits","reg |= mask;  // keep other bits"]}],
 g:{at:1,q:"What does reg = mask do to the other bits if mask has only one bit set?",o:[
  ["Clears them",1,"The other positions are zero in the value assigned to the register."],
  ["Leaves them as they were",0,"Plain assignment uses only the new mask value. OR assignment combines it with the old contents."]]}});

/* 3 · Compare pair, Fill "in groups". 0x0F = 0000 1111 (15); 0xF0 = 1111 0000 (240); OR gives 0xFF = 255. */
rc98("code-c-3",3,{p:[
 {t:"p",x:"Binary uses 0 and 1. **Hexadecimal** writes binary bits [[in groups]] of four. It uses the digits 0–9 and then A–F."},
 {t:"code",l:["0x0F         // 0000 1111","0xF0         // 1111 0000","0xF0 | 0x0F  // 1111 1111, or 0xFF"]},
 {t:"take",x:"The 0x prefix marks a number written in hex. F is fifteen, or 1111 in binary."}]});

/* ---------- code-c-4 · Fixed-point math ---------- */
/* 0 · Definition → compare pair, no interaction. A raw integer r with f fraction bits represents r/2ᶠ. */
rc98("code-c-4",0,{p:[
 {t:"p",x:"Many small microcontrollers lack a floating-point unit, the hardware that runs float arithmetic directly. Software float operations can be slow there."},
 {t:"p",x:"**Fixed-point** stores a number as an integer. Divide that integer by the format's fixed scale to read the value it represents."},
 {t:"take",x:"The format's **fraction bits** set the scale. With f fraction bits, use a scale of $2^f$."}]});

/* 1 · Legend → formula → worked value, Fill "finer". 2¹⁵ = 32768; 0.5·32768 = 16384; steps are 2⁻¹⁵ ≈ 3.052×10⁻⁵ and 2⁻⁸ = 0.00390625. */
rc98("code-c-4",1,{p:[
 {t:"p",x:"Signed Q15 here uses a 16-bit integer with 15 fraction bits. Let x be the value and r the integer used to store it."},
 {t:"eq",eq:"r = x × 2^{15}",cap:"For a value exactly on a Q15 step within range."},
 {t:"vt",l:"Value 0.5 → stored integer",v:"16,384"},
 {t:"p",x:"More fraction bits give [[finer]] spacing. **Resolution** is the gap between neighboring values. Q8.8 uses eight fraction bits here."},
 [{t:"vt",l:"Q15 step",v:"2^{−15} ≈ 0.00003052"},
  {t:"vt",l:"Q8.8 step",v:"2^{−8} ≈ 0.003906"}]]});

/* 2 · Rule in words → worked step + Guess. Raw 16384² = 268435456 at scale 2³⁰; divide by 32768 to get 8192 at scale 2¹⁵, representing 0.25. */
rc98("code-c-4",2,{p:[
 {t:"p",x:"Multiplying two Q15 stored integers in a 32-bit intermediate multiplies their scales too. The product has 30 fraction bits."},
 {t:"p",x:"For a nonnegative product, shift right by 15 bits. This divides by the Q15 scale, rounding down to a whole stored count."},
 {t:"p",x:"To square 0.5, square its stored value of 16,384 and divide by the scale."},
 {t:"step",f:"268,435,456 / 32,768",v:"8,192",u:"",fin:1},
 {t:"p",x:"The stored result 8,192 represents 0.25. Check the range before storing. For negative products, choose the rounding you need when dividing."}],
 g:{at:1,q:"Which shift restores the scale for a nonnegative Q15 product?",o:[
  ["Right by 15 bits",1,"Dividing the stored product by the original scale removes the extra scale factor."],
  ["Left by 15 bits",0,"A left shift multiplies by the scale again, making the stored value larger."]]}});

/* 3 · Compare pair + Guess. Signed Q15 limits are −32768/32768 = −1 and 32767/32768 < 1. Q8.8 limits are −32768/256 = −128 and 32767/256 < 128. */
rc98("code-c-4",3,{p:[
 {t:"p",x:"Signed Q15 spans −1 to just below +1. Keep the same 16-bit stored integer and change only the scale."},
 {t:"p",x:"With fewer fraction bits the format covers a wider range. Signed 16-bit Q8.8 spans −128 to just below +128."},
 {t:"take",x:"Scale your inputs to the range of the chosen format, or choose a format with room for the values you need."}],
 g:{at:1,q:"For the same signed 16-bit word, what happens to the range if you use fewer fraction bits?",o:[
  ["It gets wider",1,"Each stored integer stands for a bigger value per count, so the same stored limits reach farther."],
  ["It gets narrower",0,"Fewer fraction bits make the steps coarser. The same number of steps then spans a wider range."]]}});

/* ---------- code-functions-1 · Arguments and returned values ---------- */
/* 0 · Terms → code, no interaction. def example names one parameter v; double multiplies its argument by 2. */
rc98("code-functions-1",0,{p:[
 {t:"p",x:"A **function** packages instructions you can call by name. A **parameter** is an input name in its definition."},
 {t:"code",l:["def double(v):","    return 2 * v"]},
 {t:"p",x:"Here v is a parameter. An **argument** is the actual value supplied when you call the function."}]});

/* 1 · Compare pair + Guess. A call that reaches its end without return yields None, regardless of what it printed. */
rc98("code-functions-1",1,{p:[
 {t:"p",x:"A **caller** is the code that made the call. A return statement ends the call and sends a value back to that code."},
 {t:"code",l:["def show(v):","    print(v)"]},
 {t:"p",x:"If a Python function reaches the end without a return statement, its returned value is None, Python's value for no result."},
 {t:"take",x:"Printing displays text. Returning gives the caller a result it can use."}],
 g:{at:2,q:"What does a call to show return to the caller?",o:[
  ["The original argument",0,"The argument is printed, but the function never returns it."],
  ["None",1,"Python returns None automatically when the call reaches the end without a return statement."]]}});

/* 2 · Process chain, Fill "feed". Using the value returned by one call as another call's input composes the computations. */
rc98("code-functions-1",2,{p:[
 {t:"p",x:"A returned value can [[feed]] the next calculation directly."},
 {t:"chain",items:["call","get result","use as input"],hl:1},
 {t:"take",x:"The caller can save it, combine it with other values, or use it in a test."}]});

/* 3 · Worked example, no interaction. double(3) = 2 × 3 = 6, then print shows 6. */
rc98("code-functions-1",3,{p:[
 {t:"p",x:"Follow the call in order. The argument is 3. The parameter v takes that value."},
 {t:"code",l:["result = double(3)  # returns 6","print(result)      # displays 6"]},
 {t:"take",x:"Python computes the return value before finishing the assignment. The next line then prints the stored result."}]});

/* ---------- code-functions-2 · Composition and named arguments ---------- */
/* 0 · Process chain + Guess. An inner call supplies its result as the outer argument. */
rc98("code-functions-2",0,{p:[
 {t:"p",x:"**Composition** combines function calls. Here two calls share a single expression."},
 {t:"code",l:["outer(inner(value))"]},
 {t:"chain",items:["inner","result","outer"],hl:1},
 {t:"take",x:"The result from inner becomes the input to outer. Switching the order can change the final result."}],
 g:{at:2,q:"Which call needs to run first here?",o:[
  ["inner",1,"Its result supplies the argument for outer."],
  ["outer",0,"Although its name is written first, outer still needs its argument from inner."]]}});

/* 1 · Definition → code, no interaction. Explicit gain 4 multiplies v = 3 to give 12. */
rc98("code-functions-2",1,{p:[
 {t:"p",x:"A **keyword argument** supplies a value by naming the parameter it goes with."},
 {t:"code",l:["def scale(v, gain=2):","    return gain * v","scale(3, gain=4)  # 12"]},
 {t:"take",x:"Here v is the input and gain is its multiplier. The name makes it clear what the second argument controls."}]});

/* 2 · Rule in words → comparison, Fill "left out". adjust(3,gain=4) uses offset 1, so 4·(3+1) = 16; ordinary defaults give 2·(3+1) = 8. */
rc98("code-functions-2",2,{p:[
 {t:"p",x:"A **default** supplies a value for a parameter whose argument is [[left out]] of the call."},
 {t:"code",l:["def adjust(v, offset=1, gain=2):","    return gain * (v + offset)","adjust(3)          # 8","adjust(3, gain=4)  # 16"]},
 {t:"take",x:"Offset adds to the input before scaling. In the second call offset keeps its default and gain uses the supplied value."}]});

/* 3 · Worked example, no interaction. Inner scale uses gain 2, so 2·3 = 6; outer gain 4 gives 4·6 = 24. */
rc98("code-functions-2",3,{p:[
 {t:"code",l:["scale(scale(3), gain=4)"]},
 {t:"step",f:"Inner: 2 × 3",v:"6",u:""},
 {t:"step",f:"Outer: 4 × 6",v:"24",u:"",fin:1},
 {t:"take",x:"Apply the inner call's default gain first. Then use its returned value as the outer input with the explicit gain."}]});

/* ---------- code-functions-3 · Mutation and shared objects ---------- */
/* 0 · Terms, Fill "same". A copied reference still identifies the same object. */
rc98("code-functions-3",0,{p:[
 {t:"p",x:"A **reference** lets a name refer to an object. A Python function parameter gets a reference to the [[same]] object the caller supplied."},
 {t:"p",x:"**Mutation** changes the object in place. Every name that refers to it sees the change."},
 {t:"take",x:"**Rebinding** changes which object the local name refers to. The caller's name keeps its own binding."}]});

/* 1 · Worked example, no interaction. [1, 2] gains 5 to become [1, 2, 5]; rebinding local a to [5] leaves that list intact. */
rc98("code-functions-3",1,{p:[
 {t:"p",x:"Append adds an item to the shared list. Assignment then makes the parameter a refer to a new list."},
 {t:"code",l:["def change(a):","    a.append(5)","    a = [5]"]},
 {t:"code",l:["values = [1, 2]","change(values)","print(values)  # [1, 2, 5]"]}]});

/* 2 · Worked example + Guess. The first call appends one item; the second reuses the list and raises its length from 1 to 2. */
rc98("code-functions-3",2,{p:[
 {t:"code",l:["def collect(v, bag=[]):","    bag.append(v)","    return len(bag)"]},
 {t:"p",x:"Python evaluates defaults when it defines a function. If both calls omit bag, they share that original default list."},
 {t:"code",l:["collect(4)  # 1","collect(7)  # 2"]}],
 g:{at:1,q:"Two calls omit bag. How many default lists do they use?",o:[
  ["One shared list",1,"The empty list is created once when Python defines the function."],
  ["Two separate lists",0,"That would take list creation during each call. The default is evaluated at definition."]]}});

/* 3 · Compare pair, no interaction. Starting inner = [1], append(9) through the copied outer list makes len(inner) = 2. */
rc98("code-functions-3",3,{p:[
 {t:"p",x:"Use None as the default to mark an omitted list. Create the list inside the call so each omission gets fresh storage."},
 {t:"code",l:["def collect(v, bag=None):","    if bag is None:","        bag = []","    bag.append(v)","    return bag"]},
 {t:"p",x:"A list's .copy() is **shallow**. It creates a new outer list and keeps references to the same inner objects."},
 {t:"code",l:["inner = [1]","original = [inner]","other = original.copy()","other[0].append(9)","print(inner)  # [1, 9]"]}]});

/* ---------- code-functions-4 · Closures and binding time ---------- */
/* 0 · Terms → code, no interaction. The offset 1 is an example enclosing integer; add(v) returns v+1 if offset is unchanged. */
rc98("code-functions-4",0,{p:[
 {t:"p",x:"A function's **scope** is where its local names can be used. A **closure** keeps access to names from the outer function where it was defined."},
 {t:"p",x:"A lambda makes a small function from one expression."},
 {t:"code",l:["def make_adder():","    offset = 1","    return lambda v: v + offset"]},
 {t:"take",x:"The returned function can still read offset after the outer call has ended."}]});

/* 1 · Rule in words, Fill "when called". Three iterations bind the shared i in order 0, 1, 2. */
rc98("code-functions-4",1,{p:[
 {t:"p",x:"Functions made inside the same loop can all refer to the loop variable in the same enclosing scope."},
 {t:"code",l:["def make():","    funcs = []","    for i in range(3):","        funcs.append(lambda: i)","    return funcs"]},
 {t:"p",x:"Each function reads the shared i [[when called]]. This is **late binding**."},
 {t:"take",x:"Call after the loop finishes and each function reads i at its final value."}]});

/* 2 · Compare pair + Guess. The initial i is 0; after i is rebound to 2, the captured default remains 0. */
rc98("code-functions-4",2,{p:[
 {t:"p",x:"A **callback** is a function saved to be called later. In lambda i=i: i, the middle i supplies a default for the parameter on its left."},
 {t:"code",l:["i = 0","saved = lambda i=i: i","i = 2","saved()  # 0"]},
 {t:"take",x:"Python reads the default when it creates the function. An integer is **immutable**, so the saved value can't change in place."}],
 g:{at:1,q:"When does the middle i in lambda i=i: i supply the default?",o:[
  ["At creation",1,"The default expression is evaluated as the function is created."],
  ["At the later call",0,"The function body runs then. Its default value was already set."]]}});

/* 3 · Worked example, no interaction. range(3) gives 0,1,2, final i is 2; late returns [2,2,2] sum to 6, defaults sum 0+1+2 = 3. */
rc98("code-functions-4",3,{p:[
 {t:"code",l:["def make():","    late, saved = [], []","    for i in range(3):","        late.append(lambda: i)","        saved.append(lambda i=i: i)","    return late, saved"]},
 {t:"code",l:["late, saved = make()","sum(f() for f in late)   # 6","sum(f() for f in saved)  # 3"]},
 [{t:"vt",l:"Late lookup",v:"2 + 2 + 2 = 6"},
  {t:"vt",l:"Saved defaults",v:"0 + 1 + 2 = 3"}],
 {t:"take",x:"Each sum calls the functions after the loop. The late callbacks all read the final i. The others use their own saved defaults."}]});

/* 4 · Worked example + Guess. A list of length 1 gains one entry, giving len = 2 through either reference. */
rc98("code-functions-4",4,{p:[
 {t:"p",x:"A **mutable** object, such as a list, can change in place. Here a callback saves one as its default."},
 {t:"code",l:["items = [1]","count = lambda a=items: len(a)"]},
 {t:"code",l:["items.append(2)","count()  # 2"]},
 {t:"take",x:"The default holds a reference to the list. Both names see the same append."}],
 g:{at:2,q:"You append one item before calling count. Which length does it return?",o:[
  ["1",0,"That would require saving a separate copy of the list as it was before the append."],
  ["2",1,"The saved reference still points to the original list, which now has the new item."]]}});

/* question fixes from review */
/* Programming question fixes from reveal-card review. Question positions remain permanent. */

/* code-python-1#0 · Scope the true-division explanation to the built-in integer operands. */
qfix("code-python-1",0,/What does `7 \/ 2` evaluate to/,q=>{
 q.why="Python 3 true division of these integers returns the float 3.5. Using // would give 3. Truncating first and converting to float would give 3.0, and rounding up would give 4.";
});

/* code-python-2#2 · A keyed question can be seen on its own. Indices 1, 2 and 3 give three items. */
qfix("code-python-2",2,/With the same `v`/,q=>{
 q.q="`v = [4, 8, 15, 16, 23, 42]`. What is `len(v[1:4])`?";
});

/* code-python-3#3 · Include the default-list bug in the standalone question. */
qfix("code-python-3",3,/Which change fixes that growing-default bug/,q=>{
 q.q="A function with header `def add(x, xs=[]):` appends to `xs` each call. Which change gives calls that omit `xs` a fresh list?";
 q.why="With xs=None, create a list inside each call that needs one. Renaming the parameter, defining the function in a class, or deleting the local name still leaves the original default list attached to the function.";
});

/* code-python-4#1 · State the goal as approximate equality rather than exact equality. */
qfix("code-python-4",1,/test two computed floats for equality/,q=>{
 q.q="How should you check whether two finite computed floats are equal within a numerical tolerance?";
 q.why="isclose checks the difference against a scale-dependent relative tolerance and a fixed absolute tolerance. Identity checks for the same object, text comparison checks displayed strings, and converting to int throws away the fractions.";
});

/* code-python-4#4 · 0.5 s / 100 = 5 ms and 0.5 s / 10 = 50 ms. */
qfix("code-python-4",4,/A Python loop over 1,000,000 floats takes 0\.5 s/,q=>{
 q.q="A Python loop takes 0.5 s. Assume a NumPy version runs 10 to 100 times as fast. What runtime range does that imply?";
 q.wrong=["About 50 to 500 ms","About 5 to 50 s","About 5 to 50 µs"];
 q.why="Divide 0.5 s by 100 for the fastest case (5 ms) and by 10 for the slowest (50 ms). Starting at 50 ms shifts both bounds up by a factor of ten. Multiplying gives seconds of extra time. Microseconds at those same numbers would be a thousand times shorter.";
});

/* code-matlab-2#0 · x transpose has shape 3×1, so squaring it as a matrix also fails. */
qfix("code-matlab-2",0,/Which line squares every element/,q=>{
 q.why="The dot in x.^2 squares each entry. x^2 is a matrix power and needs a square matrix. x*x has mismatched inner sizes, 3 and 1. Transposing x gives a column, which is also non-square and cannot use matrix power.";
});

/* code-matlab-3#2 · Preallocation avoids repeated growth and possible copies. */
qfix("code-matlab-3",2,/Why does preallocating with zeros/,q=>{
 q.q="Why can preallocating with zeros(1, n) speed up a loop that fills n results?";
 q.ans="It avoids repeated array growth and possible copying";
 q.why="The loop writes into slots that already exist. Without those slots, growth can require new storage and a copy. The zeros provide storage. They do not change the multiplication, vectorize the loop, or remove MATLAB type checks.";
});

/* code-matlab-4#2 · An inconsistent system has no exact solution. Two columns give two fitted values. */
qfix("code-matlab-4",2,/A has 50 rows and 2 columns/,q=>{
 q.q="A has 50 rows and 2 independent columns. No x satisfies all 50 equations in A x = y. What does A \\ y return?";
 q.why="Backslash accepts a tall matrix here and minimizes the sum of squared residuals. It returns two fitted values, one per column. There are 50 residuals, but the system has no exact solution.";
});

/* code-matlab-4#4 · In double precision, 10¹⁶ × 2⁻⁵² ≈ 2.22. The condition number describes sensitivity, not actual solution error. */
qfix("code-matlab-4",4,/Rank these matrices from most to least trustworthy/,q=>{
 q.q="Rank these matrices by how strongly they can amplify small relative input errors, smallest amplification first.";
 q.why="A larger condition number means more possible amplification. In double precision, a value near 10¹⁶ warns that rounding can overwhelm the result.";
});

/* code-c-1#1 · 200 + 100 is computed in int, then 300 mod 256 = 44 on conversion. */
qfix("code-c-1",1,/uint8_t x = 200/,q=>{
 q.why="C adds 200 and 100 as int and gets 300. Assigning to uint8_t converts modulo 256, so the stored value is 44.";
});

/* code-c-2#2 · On an 8-bit-byte machine: 1000 + 3 × (32 / 8) = 1012. */
qfix("code-c-2",2,/An `int32_t` array starts at address 1000/,q=>{
 q.q="On a machine with 8-bit bytes, an `int32_t` array `a` starts at byte address 1000. What is the address of `a[3]`?";
 q.why="Each element takes four bytes. Index 3 is three elements from index 0, giving byte address 1000 + 3 × 4 = 1012.";
});

/* code-c-2#4 · An out-of-bounds write has undefined behavior. */
qfix("code-c-2",4,/A loop writes `a\[i\]` for i from 0 to 10/,q=>{
 q.why="The loop can write array elements, and index zero is valid. It should stop after index 9. Writing a[10] is outside the array and has undefined behavior.";
});

/* code-c-3#2 · The bit rule assumes ordinary read/write semantics and any starting value. */
qfix("code-c-3",2,/Which line sets bit 3 without changing the other bits/,q=>{
 q.q="For an ordinary read/write register, which line sets bit 3 without changing the other bits, whatever their original values?";
 q.why="OR with a one-bit mask sets bit 3 and keeps each other bit. Assignment clears the unmasked bits and sets bit 3. AND also clears the unmasked bits and only keeps the old bit 3. XOR with the inverted mask flips all the other bits.";
});

/* code-c-3#4 · 0xB & 0x6 = 1011 & 0110 = 0010 = 2, without C23 binary literals. */
qfix("code-c-3",4,/x = 0b1011/,q=>{
 q.q="`unsigned x = 0xB;` What is `x & 0x6` in decimal?";
 q.why="Bitwise AND keeps only positions with a 1 in both values. In binary, 1011 AND 0110 gives 0010, or 2.";
});

/* code-c-4#2 · The right shift divides by 2¹⁵. A nonnegative result makes shift semantics explicit. */
qfix("code-c-4",2,/Two Q15 numbers are multiplied into a 32-bit result/,q=>{
 q.q="Two Q15 stored integers give a nonnegative 32-bit product. Which operation returns it to the Q15 scale, assuming the new value fits?";
 q.why="The product has 30 fraction bits. A 15-bit right shift divides the stored integer by 2¹⁵ and drops any remainder. A left shift multiplies instead. Dividing by 2 removes only one fraction bit, and leaving the product unchanged keeps all 30.";
});

/* code-c-4#3 · Fixed-point can help when floating-point arithmetic is emulated. */
qfix("code-c-4",3,/Why use fixed-point on a small microcontroller/,q=>{
 q.q="Why might you use fixed-point on a microcontroller without a floating-point unit?";
 q.ans="Integer arithmetic can be faster than software floating-point arithmetic";
 q.why="A chip without floating-point hardware can use software to do float arithmetic, which can take more work. C still supports float and it can represent negative values. Accuracy depends on the format and the values you need.";
});

try{NEWS.unshift({d:"2026-12-04",t:["Programming cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word.", "Fixed answers and wording in Programming."]})}catch(e){}
try{TF48.unshift({b:"b143",k:"cx143",t:"Codex: Programming, fixes for Programming",c:"Programming cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word. Fixed answers and wording in Programming.",go:["lesson","code-python-1"]})}catch(e){}
