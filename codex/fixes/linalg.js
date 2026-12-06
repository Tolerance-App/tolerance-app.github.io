/* linalg-svd-1#1 · critical · The full spectrum gives σmax = √9 = 3. */
qfix("linalg-svd-1", 1, /^A dimensionless matrix has eigenvalues 9 and 4 in AᵀA\. Find its largest singular value\.$/, q => {
  q.q = "The only eigenvalues of AᵀA for a dimensionless matrix A are 9 and 4. What is the largest singular value of A?";
  q.why = "The singular values are the nonnegative square roots of the eigenvalues of AᵀA. The largest is √9 = 3.";
});

/* linalg-determinants-1#4 · major · Either diagonal product can be computed first. */
qfix("linalg-determinants-1", 4, /^Order a two-by-two determinant calculation\.$/, q => {
  q.t = "mc";
  q.q = "For a 2 × 2 matrix, the main-diagonal product is ad and the opposite-diagonal product is bc. Which expression gives the determinant?";
  q.ans = "ad − bc";
  q.wrong = ["bc − ad", "ad + bc", "(ad)(bc)"];
  q.why = "Compute the two products in either order, then subtract the opposite-diagonal product from the main-diagonal product. Reversing the subtraction flips the sign. Adding or multiplying the products gives a different rule.";
  delete q.items;
});
