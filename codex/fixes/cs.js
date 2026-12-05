/* ===== Computer science question fixes (from reveal-card review) ===== */

/* cs1#0 · The worst-case count on a sorted array is floor(log₂ 1,000,000) + 1 = 20 item checks. */
qfix("cs1",0,/^Binary search on a sorted list of 1,000,000 items/,q=>{
 q.q="About how many items does binary search check in the worst case on a sorted array of 1,000,000 items?";
 q.why="Each check discards about half the remaining range. The worst case takes ⌊log₂(1,000,000)⌋ + 1 = 20 checks. 1,000 is the square root of the size. 500,000 counts the items one check can discard. 1,000,000 would be a full scan.";
});

/* cs2#0 · Top bit set gives −128 to −1. Top bit clear gives 0 to 127. */
qfix("cs2",0,/^In two’s complement, what range/,q=>{
 q.why="The lower seven bits sum to at most 127. When the top bit is set, it adds −128, giving −128 to −1. When it is clear, the range is 0 to 127. −127 to 128 puts the extra value on the positive side. 0 to 255 is unsigned. −255 to 255 needs 511 distinct patterns, more than the 256 available.";
});

/* cs2#1 · State which overflow behavior applies. 255 + 1 = 256, and 256 mod 256 = 0. */
qfix("cs2",1,/^In an 8-bit unsigned register, what is 255 \+ 1\?$/,q=>{
 q.q="A calculation adds 1 to 255 and stores only the lowest 8 bits in an unsigned register. What value is stored?";
 q.why="The exact sum is 256, which is 2⁸. Its lowest eight bits are all clear, so the register holds 0.";
});

/* cs-data-structures-1#1 · The final link is null, so specify a nonfinal node. */
qfix("cs-data-structures-1",1,/^What information does a singly linked list node’s next link represent\?$/,q=>{
 q.q="What does the next link store in a node that is not the last node of a singly linked list?";
 q.why="Next references the following node. It stores neither a count nor a copy of a value. There is no requirement for the nodes to occupy consecutive array slots.";
});

/* cs-data-structures-1#2 · The head is node one, so 4 − 1 = 3 next links. */
qfix("cs-data-structures-1",2,/^Starting with only a singly linked list’s head reference/,q=>{
 q.why="The head is already the first node. Follow three next links to reach the fourth. A linked list has no array slot to jump to, and consecutive nodes need not be consecutive in memory. A singly linked node has no previous link.";
});

qfix("cs-data-structures-1",3,/^A packed array has spare capacity and currently stores/,q=>{
 q.why="Moving B and C one slot right frees the slot immediately after A. Overwriting B would lose it, adding a next link applies to linked nodes, and appending X puts it after C.";
});

/* cs-data-structures-2#2 · (7 + 2) mod 8 = 1. The two occupied slots are 7 and 0. */
qfix("cs-data-structures-2",2,/^A circular queue has 8 slots, numbered 0–7/,q=>{
 q.q="A circular queue has 8 slots, numbered 0–7. Its front item is in slot 7, and it currently holds 2 items. Which slot takes the next item?";
 q.why="The occupied slots are 7 and 0. The insertion index is (7 + 2) mod 8 = 1. An answer of 9 skips the wrap around the end of the array.";
});

qfix("cs-data-structures-2",3,/^You check the brackets in/,q=>{
 q.wrong[2]="An unordered set of opener types";
 q.why="A stack returns the most recent unmatched opener. A queue returns the oldest. A counter stores no types, and an unordered set stores no arrival order.";
});

/* cs-data-structures-3#1 · divmod(29, 8) = (3, 5); divmod(29, 16) = (1, 13). */
qfix("cs-data-structures-3",1,/^A table selects buckets using index = h mod m/,q=>{
 q.why="29 mod 8 = 5, and 29 mod 16 = 13. Keeping the same key or hash does not keep the same remainder when the divisor changes. There is no need to change the key, and the full hash 29 is outside the new index range of 0 to 15.";
});

/* cs-data-structures-3#2 · A single chain can require visiting all n entries. */
qfix("cs-data-structures-3",2,/^A separately chained table has load factor/,q=>{
 q.q="A separately chained table has load factor α = 0.5. All n keys land in one bucket, which stores them in an unsorted linked list. What is the tightest listed bound on worst-case lookup time?";
 q.why="A lookup for a missing key may inspect all n entries once, so the tightest bound is O(n). A low average load does not shorten the one occupied chain. There is no ordered structure to halve the search, and a lookup compares against one target rather than comparing pairs of entries.";
});

qfix("cs-data-structures-3",3,/^A hash table doubles capacity when needed/,q=>{
 q.why="Amortized cost spreads the work over many insertions. One insertion can trigger a resize that visits every entry, so neither a constant per-call bound nor a logarithmic resize follows. An average over the operation sequence also does not say which measured latency is most likely.";
});

qfix("cs-data-structures-4",0,/^A service stores n distinct numeric keys/,q=>{
 q.why="A balanced search tree can update in O(log n) time and find then report the k matches in O(log n + k). A heap may scan to find the key to delete. A sorted array may shift items on either update. A hash table does not keep keys in numeric order for the range query.";
});

qfix("cs-data-structures-4",2,/^A binary min-heap contains n distinct keys/,q=>{
 q.why="A target may be in either child’s branch. A binary heap has logarithmic height and enforces parent-child order at every level, but it lacks the left-right order of a binary search tree. A scan can find the target without sorting.";
});

/* cs-data-structures-4#3 · First k sift-up inserts cost O(k log k). Later arrivals cost at most O(log k) each. */
qfix("cs-data-structures-4",3,/^You keep the k largest of n values in a min-heap of size k/,q=>{
 q.q="You keep the k largest of n arriving values, with 2 ≤ k ≤ n. Insert the first k into a binary min-heap one at a time. For each later value larger than the minimum, replace the root and restore heap order. What is the tightest listed Big-O bound on total worst-case work in terms of both n and k?";
 q.wrong=["O(n log n)","O(nk)","O(log k)"];
 q.why="Each arrival can require a repair along one path in a heap of at most k values. Across n arrivals, that gives O(n log k). O(n log n) and O(nk) are looser as functions of n and k. O(log k) accounts for only one arrival.";
});

qfix("cs-networking-1",0,/^Which device primarily forwards IP packets between different networks/,q=>{
 q.why="A router uses the destination IP address to forward packets between networks. A repeater regenerates signals. A link-layer switch forwards frames on the local network using link addresses. A domain-name resolver looks up names.";
});

qfix("cs-networking-1",2,/^What does a transport port number help identify/,q=>{
 q.why="A transport port helps a host deliver data to the intended service. IP routing information selects a next hop, a cable plugs into a physical connector, and a link-layer address identifies a device on the local link.";
});

/* cs-networking-2#3 · At fixed packet size and propagation speed, 4/2 + 6 = 8 ms. */
qfix("cs-networking-2",3,/^A packet’s transmission delay is 4 ms and propagation delay is 6 ms/,q=>{
 q.q="A packet takes 4 ms to transmit, with 6 ms of propagation delay. The link rate doubles. Packet size, distance and signal speed stay fixed. Ignoring other delays, how long from the start of transmission until the last bit arrives?";
 q.why="Transmission halves to 2 ms and propagation stays at 6 ms, for 8 ms total. 5 ms halves both delays. 7 ms subtracts 1 ms from transmission instead of halving it. 6 ms omits transmission.";
});

/* cs-networking-3#2 · The window still caps throughput at 8 × 25,000 / 0.1 = 2,000,000 bits/s. */
qfix("cs-networking-3",2,/^A connection has R = 10 Mb\/s, W = 25,000 bytes/,q=>{
 q.why="The unchanged window still limits throughput to 8 × 25,000/0.1 = 2 Mb/s. 20 Mb/s scales that bound by the link upgrade. 100 Mb/s uses only the new link rate, and 10 Mb/s uses only the old one. Both exceed the window limit.";
});

qfix("cs-networking-4",0,/^A server creates a job and durably records its result under key K/,q=>{
 q.why="Resending K lets the server find the stored result. A new key looks like a different operation. A fresh connection without the key also fails to identify the completed job. A transport acknowledgment confirms receipt of bytes, not the application result.";
});

/* cs-networking-4#1 · Two durable jobs before the crash, plus one each for the B and C retries, makes four. */
qfix("cs-networking-4",1,/^Requests A, B, and C each create one job/,q=>{
 q.q="Requests A, B, and C would each create one job. The server creates A and records its key. It creates B but crashes before recording B’s key or processing C. Created jobs and recorded keys survive the restart. All three requests are retried. The server skips recorded keys and runs the other requests. How many jobs exist afterward?";
 q.why="A and B survive the crash. The server skips A, creates B again, and creates C for the first time. That makes 2 + 0 + 1 + 1 = 4 jobs.";
});

qfix("cs-networking-4",2,/^A server atomically commits an operation and its idempotency record/,q=>{
 q.why="After expiry, the server can no longer find the completion record, so it may run the request again. Atomic storage can preserve the saved result while the record exists. Reliable byte delivery and longer keys neither store expired records nor extend their lifetime.";
});
