/* ===== v163 (2026-12-05): Codex content: Computer science, fixes for Computer science =====
   Staged by Codex (codex/README.md), reviewed by a second Codex pass, shipped by Claude with tools/ship_codex.py.
   Cards only add rc98 entries; fixes edit questions in place (ids and question order unchanged).
   Reports: origin/codex-cards-cs:codex/cards/cs.md */
try{FB.ver="b163"}catch(e){}

/* ======== cards · cs (from origin/codex-cards-cs, ada19bc) ======== */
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

/* 1 · Terms + Guess (binary search grows by one check per doubling). For n ≥ 1, worst case is ⌊log₂ n⌋ + 1 item checks; a scan does n checks; n × n = n². */
rc98("cs1",1,{p:[
 {t:"p",x:"**Binary search** jumps to the middle of a sorted array. If it misses, it keeps searching the half where the target could still be."},
 {t:"p",x:"Doubling the array adds one check in the worst case. Counting how often you can halve $n$ gives logarithmic growth, $O(log n)$."},
 {t:"p",x:"A **scan** checks each of the $n$ items once in a full pass. That is linear growth, $O(n)$."},
 {t:"p",x:"If an inner loop checks all $n$ items for each of $n$ outer iterations, there are $n × n$ checks. That is quadratic growth, $O(n^2)$."}],
 g:{at:1,q:"Double the sorted array size. How does the worst-case number of binary-search checks change?",o:[
  ["Twice as many checks",0,"A full scan doubles its work. Binary search can discard about half the range in one check."],
  ["One more check",1,"The first check brings the larger search range back down to the old size."]]}});

/* ---------- cs2 · Bits and overflow ---------- */
/* 0 · Definition → value rows, no interaction. One byte is 8 bits; 2⁸ = 256 patterns, with sum of positive bit weights 2⁸ − 1 = 255. */
rc98("cs2",0,{p:[
 {t:"p",x:"A **bit** stores either $0$ or $1$. A byte groups $8$ bits."},
 {t:"p",x:"An **unsigned** integer uses nonnegative weights. The rightmost bit is worth $1$ when set, and each position to its left doubles the weight."},
 {t:"eq",lab:"Patterns in one byte",eq:"2^8 = 256",cap:"Each of the eight positions has two possible bit values."},
 {t:"vt",l:"All bits clear to all bits set",v:"0 to 255"}]});

/* 1 · Terms + Guess (more negative values). 2⁷ = 128 patterns per top-bit state; lower weights sum to 127, so −128…−1 and 0…127 give 128 negatives, 127 positives, one zero. */
rc98("cs2",1,{p:[
 {t:"p",x:"A **signed** integer can be negative. In 8-bit **two’s complement**, the leftmost bit has weight $−128$. The other weights stay positive."},
 [{t:"pc",l:"Top bit clear",c:"Lower bits only",v:"0 to 127"},
  {t:"pc",l:"Top bit set",c:"Subtract 128",v:"−128 to −1"}],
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

/* ---------- cs-data-structures-1 · Arrays and linked nodes ---------- */
/* 0 · Terms, no interaction. LFIG84 shows zero-based indexing: fourth position is 4 − 1 = 3, and the final index is n − 1. */
rc98("cs-data-structures-1",0,{p:[
 {t:"p",x:"A **data structure** organizes values and their relationships. An **array** puts its values in consecutive slots."},
 {t:"p",x:"A slot’s position number is its **index**. In zero-based indexing, count how many slots you move from the start."}]});

/* 1 · Terms, no interaction. LFIG17 draws the list; the fourth node is reached after 4 − 1 = 3 next links. */
rc98("cs-data-structures-1",1,{p:[
 {t:"p",x:"A **singly linked list** stores each value in a node with one link, called **next**. It points to the following node."},
 {t:"p",x:"Start at the **head**, the list’s reference to its first node. Follow next links until you reach the node you want."},
 {t:"p",x:"At the last node, next is **null**, meaning there is nowhere else to go."}]});

/* 2 · Compare → Guess (shift later elements right). The fourth node is 4 − 1 links from the head. In [A, B, C, empty], B goes 1 → 2 and C goes 2 → 3. */
rc98("cs-data-structures-1",2,{p:[
 {t:"p",x:"An array can jump straight to an index. Starting at a list’s head, reaching its fourth node takes three next links."},
 {t:"p",x:"In a **packed array**, used slots are consecutive. Suppose you have $[A, B, C]$ and a spare slot at the end."},
 {t:"p",x:"To put $X$ before $B$ and preserve order, move $C$ one slot right, then move $B$ into the slot $C$ left."},
 {t:"take",x:"The gap can now take $X$. The order is $[A, X, B, C]$."}],
 g:{at:2,q:"How should the existing items move to make room for X between A and B?",o:[
  ["Move B and C right",1,"The spare slot lets later items shift right and frees the slot after A."],
  ["Move A left",0,"A already sits at the first slot, so there is nowhere for it to move left."],
  ["Leave every item in place",0,"The slot after A is occupied. Appending X would put it after C."]]}});

/* ---------- cs-data-structures-2 · Stacks and queues ---------- */
/* 0 · Terms + Guess (last added comes off first). Items A then B leave B above A, so the first removal returns B. */
rc98("cs-data-structures-2",0,{p:[
 {t:"p",x:"A **stack** holds items like a pile of plates. To **push** an item, set it on top of the pile."},
 {t:"p",x:"To **pop**, remove and return the top item. That is the most recently added item still on the stack."},
 {t:"take",x:"Use a stack when nested work finishes in reverse order. A closing bracket needs the most recent opener that is still unmatched."}],
 g:{at:1,q:"You push A, then B, onto an empty stack. Which item comes off first?",o:[
  ["A",0,"A was added first and now sits under B. The stack removes the item on top."],
  ["B",1,"The second push puts B on top, so B is the first item removed."]]}});

/* 1 · Terms, no interaction. LFIG84 already compares queue types; its priority example serves 2 first because 2 < 5, 8 and 6. */
rc98("cs-data-structures-2",1,{p:[
 {t:"p",x:"A plain **queue** serves items first come, first served. Use it for jobs that should run in arrival order, such as waiting print jobs."},
 {t:"p",x:"**Enqueue** adds an item at the back. **Dequeue** removes and returns the item at the front."}]});

/* 2 · Rule in words, no interaction. LFIG17 supplies (6 + 3) mod 8 = 9 mod 8 = 1; occupied slots are 6, 7 and 0. */
rc98("cs-data-structures-2",2,{p:[
 {t:"p",x:"A **circular queue** uses an array as a ring. Its **head** marks the front, and its capacity $C$ is the number of slots."},
 {t:"p",x:"If there’s room, add the item count to the head index. For the next insertion index, take that sum **modulo** $C$, the remainder after division by $C$."}]});

/* ---------- cs-data-structures-3 · Hash collisions and growth ---------- */
/* 0 · Definition → formula, Fill "the same". A collision occurs when different keys give equal remainders modulo m. */
rc98("cs-data-structures-3",0,{p:[
 {t:"p",x:"A **key** identifies an entry. A **hash table** groups entries into **buckets**."},
 {t:"p",x:"A **hash function** turns a key into a nonnegative number $h$. Let $m$ count the buckets."},
 {t:"p",x:"Different keys **collide** when they land in [[the same]] bucket."},
 {t:"eq",lab:"Bucket index",eq:"h mod m",cap:"Remainder of h divided by m. Buckets start at zero."},
 {t:"p",x:"With **separate chaining**, colliding keys share a list. **Load factor** averages list length over all buckets."}]});

/* 2 · Plain text + figure, Fill "constant". LFIG17: 29 mod 8 = 5, 21 mod 8 = 5, 29 mod 16 = 13, 21 mod 16 = 5. At a fixed load threshold the resize costs sum geometrically: 1 + 2 + … + 2ʲ = 2ʲ⁺¹ − 1. */
rc98("cs-data-structures-3",2,{p:[
 {t:"p",x:"Double the bucket count at the same load factor each time. Resizing adds [[constant]] work per insertion on average."},
 {t:"p",x:"Each resize computes one new bucket index per entry, taking $O(n)$ time for $n$ entries. Doubling gives twice as many inserts between resizes. This is **amortized** $O(1)$ resize work per insert."}]});

/* ---------- cs-data-structures-4 · Ordered structure tradeoffs ---------- */
/* 0 · Definition → Guess (arbitrary-key search can be linear). The root takes one read; an update follows at most one logarithmic-height path; a search may inspect all n keys. */
rc98("cs-data-structures-4",0,{p:[
 {t:"p",x:"A **binary min-heap** is a tree. Each node has up to two children with keys at least as large as its own. The top node is the **root**."},
 {t:"p",x:"A search can have to check both branches and inspect all $n$ keys. Its worst case is $O(n)$."},
 {t:"p",x:"The smallest key is at the root. Reading it takes one access, $O(1)$."},
 {t:"p",x:"Levels fill from top to bottom and left to right, keeping the tree short. Inserting a key or removing the minimum repairs one path, taking $O(log n)$."}],
 g:{at:1,q:"With no separate key index, how much of the heap might a search check in the worst case?",o:[
  ["Only the root",0,"The root gives direct access to the minimum. Other keys can be stored below it."],
  ["Only one path",0,"The heap orders parents and children, but that order alone cannot tell you which branch holds the target."],
  ["The whole heap",1,"Both branches can contain a candidate key, so a search may check every node."]]}});

/* 1 · Terms → range cost, no interaction. LFIG17 shows search-tree order; one boundary search costs O(log n), then reporting k matches adds O(k). */
rc98("cs-data-structures-4",1,{p:[
 {t:"p",x:"In a **binary search tree** with distinct keys, smaller keys go left and larger keys go right at each node."},
 {t:"p",x:"A **balanced** tree keeps paths short. For $n$ keys, lookup, insertion and deletion take $O(log n)$."},
 {t:"p",x:"Find the first key in the range, then visit matches in order. Reporting $k$ matches takes $O(log n + k)$."}]});

/* 2 · Compare → process, Fill "shifting". Array insertion can move all n items; n arrivals × O(log k) = O(n log k) for 2 ≤ k ≤ n. For k = 1, tracking the maximum takes O(n). */
rc98("cs-data-structures-4",2,{p:[
 {t:"p",x:"A sorted array supports binary search in $O(log n)$. Inserting in order can require [[shifting]] later items to make room."},
 {t:"p",x:"Inserting near the front can move nearly all $n$ items. That is $O(n)$ work even with spare capacity."},
 {t:"p",x:"To keep the $k$ largest of $n$ arrivals, insert the first $k$ into a min-heap one at a time. Its root is the smallest retained value."},
 {t:"p",x:"Replace the root when a larger value arrives. For $2 ≤ k ≤ n$, the total work is $O(n log k)$. For $k = 1$, just track the maximum."}]});

/* ---------- cs-networking-1 · Packets and network layers ---------- */
/* 0 · Terms, Fill "between networks". Each frame carries the packet across one local link. */
rc98("cs-networking-1",0,{p:[
 {t:"p",x:"A network sends data in chunks. An **IP packet** is a chunk labeled with addresses used by the Internet Protocol (IP)."},
 {t:"p",x:"A **router** forwards IP packets [[between networks]]."},
 {t:"p",x:"The **link layer** wraps the packet in a **frame** for one local link, the connection to the next device."},
 {t:"p",x:"To forward a packet to another network, a router removes the incoming frame and wraps the packet for the next link."}]});

/* 1 · Process in words, no interaction. LFIG17 draws the nested wrappers. */
rc98("cs-networking-1",1,{p:[
 {t:"p",x:"An application is the program sending the data. The **transport layer** moves data between programs on different hosts, or networked devices."},
 {t:"p",x:"On the sender, data passes from application to transport to IP to link. Each adds control information. This wrapping is **encapsulation**."}]});

/* 2 · Terms + Guess (same host, different service). With the host and protocol fixed, changing the destination port can select a different service. */
rc98("cs-networking-1",2,{p:[
 {t:"p",x:"A router uses the destination IP address to send a packet toward the right host. A **port** is a number carried by the transport protocol."},
 {t:"p",x:"Changing the destination port can reach a different service on the same host. A **service endpoint** is where a program receives the data."},
 {t:"take",x:"A frame’s link address identifies the receiving device on the current link."}],
 g:{at:1,q:"You send to the same IP address with the same transport protocol, but change the destination port. Which destination could change?",o:[
  ["The host",0,"The IP address stays the same, so the data is still going to that host."],
  ["The service on the host",1,"A different destination port can identify a different service endpoint on that host."],
  ["The device taking the next frame",0,"The link address selects a device on the local link. The destination port assigns data to an endpoint at the destination host."]]}});

/* ---------- cs-networking-2 · Transmission and propagation ---------- */
/* 0 · Terms + Guess (only transmission halves). L/(2R) = (L/R)/2; d/v is unchanged. */
rc98("cs-networking-2",0,{p:[
 {t:"p",x:"**Transmission delay** is the time to put all the bits of a packet onto the link."},
 {t:"p",x:"**Propagation delay** is the time a signal takes to travel from one end of that link to the other."},
 {t:"take",x:"At twice the bit rate, the same bits take half as long to send. The signal still takes the same time to travel the path."}],
 g:{at:2,q:"Double the bit rate. Keep the packet, link distance and signal speed fixed. Which delay halves?",o:[
  ["Transmission only",1,"The sender puts bits onto the link twice as fast. Travel time stays fixed."],
  ["Propagation only",0,"Signal speed and distance are fixed, so the time to travel the link stays the same."],
  ["Both delays",0,"A higher bit rate changes how fast the sender puts bits on the link. The signal still travels at its original speed."]]}});

/* 1 · Legend + figure, no interaction. LFIG17 supplies t_x = L/R and t_p = d/v. One byte is 8 bits. */
rc98("cs-networking-2",1,{p:[
 {t:"vars",vars:[["L","packet length in bits"],["R","link rate in bits per second"],["d","link distance"],["v","signal speed"]]},
 {t:"p",x:"The figure labels transmission time $t_x$ and propagation time $t_p$. Each byte is $8$ bits."}]});

/* 2 · Worked example, no interaction. 1 Mb/s = 10⁶ bits/s. 500 × 8 = 4,000 bits; 4,000/(4 × 10⁶) s = 1.00 ms; 2 × (1.00 + 0.250) ms = 2.50 ms. */
rc98("cs-networking-2",2,{p:[
 {t:"p",x:"With no other delays, the last bit arrives after $t_x + t_p$ on each link. A **store-and-forward** router waits for that bit before sending onward."},
 {t:"giv",lab:"Two identical links",rows:[["","500","bytes per packet"],["R","4","Mb/s"],["t_p","0.250","ms per link"]]},
 {t:"p",x:"The packet length $L$ is $4,000$ bits. Here $1$ Mb/s is one million bits per second."},
 {t:"step",f:"t_x = L / R",v:"1.00",u:"ms per link"},
 {t:"step",f:"2 × (1.00 + 0.250)",v:"2.50",u:"ms total",fin:1}]});

/* ---------- cs-networking-3 · Windows and throughput limits ---------- */
/* 0 · Plain text, Fill "wait". Once outstanding data fills the window, an acknowledgment frees space for more. */
rc98("cs-networking-3",0,{p:[
 {t:"p",x:"An **acknowledgment** is a reply confirming that data arrived. **Round-trip time** ($RTT$) runs from sending data to receiving that reply."},
 {t:"p",x:"The **sliding window**, $W$, caps how many bytes can be sent and still be waiting for acknowledgment."},
 {t:"p",x:"When the window fills, even a fast sender has to [[wait]]."},
 {t:"take",x:"An acknowledgment frees room in the window so the sender can send more data."}]});

/* 1 · Legend → formula, no interaction. LFIG17 already shows the acknowledgment wait; W bytes per RTT is 8W bits per RTT. */
rc98("cs-networking-3",1,{p:[
 {t:"p",x:"**Throughput** is the delivered bit rate. The slowest link’s rate $R$ and the window each cap it."},
 {t:"eq",lab:"Throughput ceiling in bits/s",eq:"min(R, 8W/RTT)",cap:"Steady transfer, fixed RTT in seconds, 8 bits/byte, no losses or overhead."}]});

/* 2 · Rule → worked value, Guess (minimum window doubles). 8 Mb/s = 8 × 10⁶ bits/s; 8 × 10⁶ × 0.1 ÷ 8 = 100,000 bytes. Twice R needs 200,000 bytes at the same RTT. */
rc98("cs-networking-3",2,{p:[
 {t:"p",x:"To use the full link rate, the window must cover the data the sender can put on the link during one round trip."},
 {t:"eq",lab:"Window for the full link rate",eq:"W ≥ R · RTT / 8",cap:"Under the same ideal model, doubling R at fixed RTT doubles the minimum window."},
 {t:"giv",lab:"Example link",rows:[["R","8","Mb/s"],["RTT","0.100","s"]]},
 {t:"step",f:"8 × 10^6 × 0.100 / 8",v:"100,000",u:"bytes",fin:1}],
 g:{at:1,q:"The link rate doubles and RTT stays fixed. How does the minimum window for full use change?",o:[
  ["It stays the same",0,"The wait is the same, but the sender can put more bytes on the link during that wait."],
  ["It doubles",1,"At twice the rate, twice as many bytes can be sent in the same round-trip time."],
  ["It halves",0,"A smaller window stops the sender sooner. Full use requires enough room for the higher rate."]]}});

/* ---------- cs-networking-4 · Retries and duplicate operations ---------- */
/* 0 · Scenario + Guess (job status is unknown). A retry after a successful creation can produce one original plus one duplicate. */
rc98("cs-networking-4",0,{p:[
 {t:"p",x:"A **client** program asks a **server** to create a job. The server handles requests, but the client gets no reply before it stops waiting."},
 {t:"p",x:"The job’s status is unknown. The request may never have arrived, or the job may exist and the response may have been lost."},
 {t:"p",x:"Creating a new job on each call is **non-idempotent**. Repeating the request can change the result by creating another job, even with reliable byte delivery on each connection."}],
 g:{at:1,q:"What does the missing response tell the client about the job?",o:[
  ["The job was created",0,"The client has no confirmation that the request reached the server."],
  ["The job was never created",0,"The server may have created the job before its response was lost."],
  ["The job’s status is unknown",1,"A missing response is possible both before any work was done and after a successful creation."]]}});

/* 1 · Terms, no interaction. LFIG17 draws the atomic commit and same-key replay. */
rc98("cs-networking-4",1,{p:[
 {t:"p",x:"An **idempotency key** identifies one operation across retries. A **durable** record survives restart."},
 {t:"p",x:"An **atomic commit** saves the effect and record together or saves neither. Once the record expires, the server loses its way to recognize an old retry."}]});

/* 2 · Process in words, Fill "again". With separate writes, one committed effect plus one retried effect can leave two effects. */
rc98("cs-networking-4",2,{p:[
 {t:"p",x:"A **transport acknowledgment** confirms that bytes reached the receiving transport layer. The application still has to complete and save its work."},
 {t:"p",x:"Suppose a server saves the effect first, then crashes before recording the operation’s key. A retry can apply the effect [[again]]."},
 {t:"take",x:"After restart, the effect is still present but the server finds no record telling it the operation already ran."}]});

/* question fixes from review */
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

try{NEWS.unshift({d:"2026-12-05",t:["Computer science cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word.", "Fixed answers and wording in Computer science."]})}catch(e){}
try{TF48.unshift({b:"b163",k:"cx163",t:"Codex: Computer science, fixes for Computer science",c:"Computer science cards now build up one piece at a time as you tap, with an occasional quick guess or hidden word. Fixed answers and wording in Computer science.",go:["lesson","cs1"]})}catch(e){}
