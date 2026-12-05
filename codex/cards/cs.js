/* ===== Computer science reveal cards (against b160) =====
   1. 28 cards across all 10 Computer science lessons (rc98, format in v98.js; style catalogue in
      docs/LEARNING_DESIGN.md). b98 already supplies cs-data-structures-3 card 1, for 29 reveal cards total.
      Guess on 9 cards (cs1·1, cs2·1, ds1·2, ds2·0, ds4·0, net1·2, net2·0, net3·2, net4·0).
      Fill on 8 (cs1·0, cs2·2, ds3·0, ds3·2, ds4·2, net1·0, net3·0, net4·2), 12 with neither including b98. */

/* ---------- cs1 · Growth rates ---------- */
/* 0 · Terms → example, Fill "constant". Reading a known array slot needs one direct slot access at either input size. */
rc98("cs1",0,{p:[
 {t:"p",x:"Let $n$ be the input size, such as the number of items in an array. Count a basic operation, such as checking one item."},
 {t:"p",x:"**Big-O** gives an upper bound on how that count grows for large inputs. Constant multipliers and slower-growing terms drop out."},
 {t:"p",x:"Reading an array slot by its known position takes [[constant]] work as the array grows."},
 {t:"take",x:"That read takes one slot access at any array size. Its growth is $O(1)$."}]});

/* 1 · Terms + Guess (binary search grows by one check per doubling). Halving 2ⁱ i times leaves one; a scan does n checks; two full passes nested do n × n = n². */
rc98("cs1",1,{p:[
 {t:"p",x:"In a sorted array, **binary search** checks the middle item. If it misses, the order tells you which half can still contain the target."},
 {t:"p",x:"Doubling the array adds about **one** worst-case check. Repeated halving gives logarithmic growth, $O(log n)$."},
 {t:"p",x:"A **scan** checks each of the $n$ items once in a full pass. That is linear growth, $O(n)$."},
 {t:"p",x:"If an inner loop checks all $n$ items for each of $n$ outer iterations, there are $n × n$ checks. That is quadratic growth, $O(n^2)$."}],
 g:{at:1,q:"Double the sorted array size. How does the worst-case number of binary-search checks change?",o:[
  ["About twice as many",0,"Doubling the work fits a full scan. A middle-item check can discard about half the search range."],
  ["About one more",1,"One extra halving brings the larger search range back down to the old size."]]}});

/* ---------- cs2 · Bits and overflow ---------- */
/* 0 · Definition → value rows, no interaction. One byte is 8 bits; 2⁸ = 256 patterns, with sum of positive bit weights 2⁸ − 1 = 255. */
rc98("cs2",0,{p:[
 {t:"p",x:"A **bit** stores either $0$ or $1$. A byte groups $8$ bits."},
 {t:"p",x:"An **unsigned** integer uses nonnegative weights. The rightmost bit is worth $1$ when set, and each position to its left doubles the weight."},
 {t:"eq",lab:"Patterns in one byte",eq:"2^8 = 256"},
 {t:"vt",l:"All bits clear to all bits set",v:"0 to 255"}]});

/* 1 · Terms + Guess (more negative values). 2⁷ = 128 patterns per top-bit state; lower weights sum to 127, so −128…−1 and 0…127 give 128 negatives, 127 positives, one zero. */
rc98("cs2",1,{p:[
 {t:"p",x:"**Two’s complement** lets bits represent negative integers. With $8$ bits, the leftmost bit contributes $−128$ when set. The other weights stay positive."},
 [{t:"pc",l:"Top bit clear",c:"Lower bits contribute 0 to 127",v:"0 to 127"},
  {t:"pc",l:"Top bit set",c:"Add −128 to that same range",v:"−128 to −1"}],
 {t:"take",x:"There is one more negative value than positive. Zero uses one of the nonnegative patterns."}],
 g:{at:1,q:"In this format, which sign has more representable values?",o:[
  ["More negative values",1,"The top-bit-set patterns are all negative. The other half includes zero."],
  ["More positive values",0,"The top-bit-clear patterns include zero, which is neither positive nor negative."],
  ["Equal counts",0,"The two top-bit groups have the same size, but one pattern in the clear group represents zero."]]}});

/* 2 · Rule in words → formula, Fill "wraps around". 255 + 1 = 256 = 2⁸; dividing by 256 leaves remainder 0, and the low 8 bits are all zero. */
rc98("cs2",2,{p:[
 {t:"p",x:"**Overflow** happens when the exact result falls outside the range a fixed-width integer can hold."},
 {t:"p",x:"If an unsigned $8$-bit register keeps just the lowest $8$ bits, addition [[wraps around]] at the end of its range."},
 {t:"eq",lab:"Result kept in the register",eq:"255 + 1 → 0",cap:"The extra high bit is discarded."}]});

