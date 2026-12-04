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
