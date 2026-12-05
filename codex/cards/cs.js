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

