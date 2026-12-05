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

/* 2 · Compare → Guess (shift later elements right). In [A, B, C, empty], B goes 1 → 2 and C goes 2 → 3, freeing index 1 for X. */
rc98("cs-data-structures-1",2,{p:[
 {t:"p",x:"An array can jump straight to an index. Starting with only the head of a singly linked list, you visit nodes one link at a time."},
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
  ["A",0,"A was added first and now sits below B. Serving the oldest item first is queue order."],
  ["B",1,"The second push puts B on top, where it is ready to be popped."]]}});

/* 1 · Terms, no interaction. LFIG84 already compares queue types; its priority example serves 2 first because 2 < 5, 8 and 6. */
rc98("cs-data-structures-2",1,{p:[
 {t:"p",x:"A plain **queue** serves items first come, first served. Use it for jobs that should run in arrival order, such as waiting print jobs."},
 {t:"p",x:"**Enqueue** adds an item at the back. **Dequeue** removes and returns the item at the front."}]});

/* 2 · Rule in words, no interaction. LFIG17 supplies (6 + 3) mod 8 = 9 mod 8 = 1; occupied slots are 6, 7 and 0. */
rc98("cs-data-structures-2",2,{p:[
 {t:"p",x:"A **circular queue** uses a fixed-size array like a ring. Its capacity $C$ is the number of slots, and its **head** is the front slot."},
 {t:"p",x:"With room to add an item, move forward from the head by $count$, the number of stored items."},
 {t:"p",x:"Take the result **modulo** $C$, meaning the remainder after division by $C$. That wraps any index past the end back into the array."}]});

/* ---------- cs-data-structures-3 · Hash collisions and growth ---------- */
/* 0 · Definition → formula, Fill "the same". A collision occurs when different keys give equal remainders modulo m. */
rc98("cs-data-structures-3",0,{p:[
 {t:"p",x:"A **key**, such as a name or ID, identifies an entry. A **hash table** groups entries into slots called buckets."},
 {t:"p",x:"A **hash function** turns a key into a number $h$. With $m$ buckets, use the remainder of $h$ divided by $m$ to pick the bucket."},
 {t:"eq",lab:"Bucket index",eq:"h mod m",cap:"nonnegative hash, buckets numbered from zero"},
 {t:"p",x:"A **collision** happens when different keys land in [[the same]] bucket."},
 {t:"take",x:"With separate chaining, colliding entries share a list. Search that list for the exact key."}]});

/* 2 · Plain text + figure, Fill "less often". LFIG17: 29 mod 8 = 5, 21 mod 8 = 5, 29 mod 16 = 13, 21 mod 16 = 5. Resize costs sum geometrically: 1 + 2 + … + 2ʲ = 2ʲ⁺¹ − 1. */
rc98("cs-data-structures-3",2,{p:[
 {t:"p",x:"When the number of buckets changes, recompute each entry’s bucket index. An entry can keep its index, but the resize still visits all $n$ entries, costing $O(n)$."},
 {t:"p",x:"At a fixed load threshold, doubling makes resizes happen [[less often]] as the table grows."},
 {t:"take",x:"Each doubling allows twice as many insertions before the next resize. Averaged over many insertions, resizing adds constant work per insertion, called amortized $O(1)$."}]});

/* ---------- cs-data-structures-4 · Ordered structure tradeoffs ---------- */
/* 0 · Definition → Guess (arbitrary-key search can be linear). The root takes one read; an update follows at most one logarithmic-height path; a search may inspect all n keys. */
rc98("cs-data-structures-4",0,{p:[
 {t:"p",x:"A **binary min-heap** stores keys in a tree. Each parent is no larger than either child. Levels fill from top to bottom, and the last fills from the left."},
 {t:"p",x:"The **root**, the top node, holds the minimum. Reading it takes constant work, $O(1)$."},
 {t:"p",x:"An arbitrary key can be in either branch. Without a separate index, a lookup can inspect all $n$ keys, so its worst case is $O(n)$."},
 {t:"p",x:"Inserting a key or removing the minimum fixes order along one path. The tree has logarithmic height, so the repair takes $O(log n)$."}],
 g:{at:2,q:"How many keys might you check to find a specified key other than the minimum?",o:[
  ["Only the root",0,"The root gives direct access to the minimum. Other keys are stored below it."],
  ["Only one path",0,"The heap orders parents against children. It gives no left-versus-right rule for picking a branch."],
  ["All the keys",1,"Both branches can contain the target, so a search may inspect the whole heap."]]}});

/* 1 · Terms → range cost, no interaction. LFIG17 shows search-tree order; one boundary search costs O(log n), then reporting k matches adds O(k). */
rc98("cs-data-structures-4",1,{p:[
 {t:"p",x:"In a **binary search tree**, smaller keys go left and larger keys go right. That order tells you which branch to search."},
 {t:"p",x:"A **balanced** tree keeps its longest path short. With $n$ keys, lookup, insertion and deletion take $O(log n)$."},
 {t:"p",x:"For a range, find its lower end, then visit keys in sorted order until the upper end. Reporting $k$ matches takes $O(log n + k)$ in total."}]});

/* 2 · Compare → process, Fill "shifting". Array insertion can move all n items; n arrivals × O(log k) = O(n log k) for 2 ≤ k ≤ n. For k = 1, tracking the maximum takes O(n). */
rc98("cs-data-structures-4",2,{p:[
 {t:"p",x:"A sorted array supports binary search in $O(log n)$. Inserting in order can require [[shifting]] later items to make room."},
 {t:"p",x:"Inserting near the front can move nearly all $n$ items. That is $O(n)$ work even with spare capacity."},
 {t:"p",x:"To keep the $k$ largest values from a stream, fill a min-heap with the first $k$. Its root is the smallest retained value."},
 {t:"p",x:"Replace the root when a larger value arrives. Keeping at least two values, $n$ arrivals take $O(n log k)$ in total. For one value, just track the maximum."}]});

/* ---------- cs-networking-1 · Packets and network layers ---------- */
/* 0 · Terms, Fill "between networks". Each frame carries the packet across one local link. */
rc98("cs-networking-1",0,{p:[
 {t:"p",x:"A network sends data in chunks. An **IP packet** is a chunk labeled with addresses used by the Internet Protocol (IP)."},
 {t:"p",x:"A **router** forwards IP packets [[between networks]]."},
 {t:"p",x:"For each step to the next device, the **link layer** puts the packet inside a **frame** that carries it across that local link."}]});

/* 1 · Process in words, no interaction. LFIG17 draws the nested wrappers. */
rc98("cs-networking-1",1,{p:[
 {t:"p",x:"On the sender, application data passes through transport, then IP, then the link layer."},
 {t:"p",x:"Each layer adds information its receiver needs around the data it was given. This wrapping is called **encapsulation**."}]});

/* 2 · Terms + Guess (destination port). Destination IP stays the same for both services; the destination transport port distinguishes them. */
rc98("cs-networking-1",2,{p:[
 {t:"p",x:"An **IP address** identifies a destination at the network layer. The **transport layer** delivers data to and from programs on hosts."},
 {t:"p",x:"A **transport port** is a number that helps identify a service endpoint, the place where a program receives transport data on the host."},
 {t:"take",x:"A router picks the next hop using network information such as the destination IP address."}],
 g:{at:1,q:"Two services share the same host and IP address. Which number tells transport which service should receive the data?",o:[
  ["Destination IP address",0,"The destination IP is the same for both services. It gets the packet to the host."],
  ["Destination transport port",1,"The destination port distinguishes service endpoints using the same transport protocol on that host."],
  ["Local link address",0,"A link address delivers a frame across the local link. It identifies the next device on that link."]]}});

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
 {t:"vars",lab:"Putting bits on the link",vars:[["L","packet length in bits"],["R","link rate in bits per second"]]},
 {t:"vars",lab:"Traveling along the link",vars:[["d","link distance"],["v","signal speed"]]},
 {t:"p",x:"The figure labels transmission time $t_x$ and propagation time $t_p$. Multiply a length in bytes by $8$ to get bits."}]});

/* 2 · Worked example, no interaction. 1 Mb/s = 10⁶ bits/s. 500 × 8 = 4,000 bits; 4,000/(4 × 10⁶) s = 1.00 ms; 2 × (1.00 + 0.250) ms = 2.50 ms. */
rc98("cs-networking-2",2,{p:[
 {t:"p",x:"On one link, the last bit arrives after $t_x + t_p$. A **store-and-forward** router waits for that last bit before sending onward."},
 {t:"giv",lab:"Two identical links",rows:[["L","500","bytes"],["R","4","Mb/s"],["t_p","0.250","ms per link"]]},
 {t:"p",x:"The packet is $4,000$ bits. Here $1$ Mb/s is one million bits per second."},
 {t:"step",f:"t_x = L / R",v:"1.00",u:"ms per link"},
 {t:"step",f:"2 × (1.00 + 0.250)",v:"2.50",u:"ms total",fin:1}]});

/* ---------- cs-networking-3 · Windows and throughput limits ---------- */
/* 0 · Plain text, Fill "wait". Once outstanding data fills the window, an acknowledgment frees space for more. */
rc98("cs-networking-3",0,{p:[
 {t:"p",x:"An **acknowledgment** is a reply confirming that data arrived. A **sliding window** limits how much sent data can still be waiting for a reply."},
 {t:"p",x:"When the window fills, even a fast sender has to [[wait]]."},
 {t:"take",x:"An acknowledgment frees room in the window so the sender can send more data."}]});

/* 1 · Legend → formula, no interaction. LFIG17 already shows the acknowledgment wait; W bytes per RTT is 8W bits per RTT. */
rc98("cs-networking-3",1,{p:[
 {t:"vars",vars:[["T","throughput, the delivered bit rate"],["R","rate of the slowest link, in bits/s"],["W","usable window in bytes"],["RTT","round-trip time for data and its reply, in seconds"]]},
 {t:"eq",lab:"Ideal throughput bound",eq:"T ≤ min(R, 8W/RTT)",cap:"Steady transfer with no losses or overhead."},
 {t:"p",x:"Take the smaller limit. The link can send at most $R$, and the window allows $W$ bytes per round trip."}]});

/* 2 · Rule → worked value, Guess (minimum window doubles). 8 Mb/s = 8 × 10⁶ bits/s; 8 × 10⁶ × 0.1 ÷ 8 = 100,000 bytes. Twice R needs 200,000 bytes at the same RTT. */
rc98("cs-networking-3",2,{p:[
 {t:"p",x:"To use the full link rate, the window must cover the data the sender can put on the link during one round trip."},
 {t:"eq",lab:"Window for the full link rate",eq:"W ≥ R · RTT / 8",cap:"At fixed RTT, doubling the rate doubles the required window."},
 {t:"giv",lab:"Example link",rows:[["R","8","Mb/s"],["RTT","0.100","s"]]},
 {t:"step",f:"8 × 10^6 × 0.100 / 8",v:"100,000",u:"bytes",fin:1}],
 g:{at:1,q:"The link rate doubles and RTT stays fixed. How does the minimum window for full use change?",o:[
  ["It stays the same",0,"The wait is the same, but the sender can put more bytes on the link during that wait."],
  ["It doubles",1,"At twice the rate, twice as many bytes can be sent in the same round-trip time."],
  ["It halves",0,"A smaller window stops the sender sooner. Full use requires enough room for the higher rate."]]}});

/* ---------- cs-networking-4 · Retries and duplicate operations ---------- */
/* 0 · Scenario + Guess (job status is unknown). A retry after a successful creation can produce one original plus one duplicate. */
rc98("cs-networking-4",0,{p:[
 {t:"p",x:"A **client**, the program making a request, asks a server to create a job. It receives no response before it gives up waiting."},
 {t:"p",x:"The job’s status is unknown. The request may never have arrived, or the job may exist and the response may have been lost."},
 {t:"p",x:"Creating a new job on each call is **non-idempotent**. Repeating the request can change the result by creating another job, even with reliable byte delivery on each connection."}],
 g:{at:1,q:"What does the missing response tell the client about the job?",o:[
  ["The job was created",0,"The client has no confirmation that the request reached the server."],
  ["The job was never created",0,"The server may have created the job before its response was lost."],
  ["The job’s status is unknown",1,"A missing response is possible both before any work was done and after a successful creation."]]}});

/* 1 · Terms, no interaction. LFIG17 draws the atomic commit and same-key replay. */
rc98("cs-networking-4",1,{p:[
 {t:"p",x:"An **idempotency key** identifies one intended operation. A retry uses the same key. The server can look it up and return a saved result."},
 {t:"p",x:"A **durable** record survives restart. An **atomic commit** saves the effect and completion record together, so either both persist or neither does."},
 {t:"p",x:"This protects retries while the record is retained. After the record expires, an old retry can be treated as new."}]});

/* 2 · Process in words, Fill "again". With separate writes, one committed effect plus one retried effect can leave two effects. */
rc98("cs-networking-4",2,{p:[
 {t:"p",x:"A **transport acknowledgment** confirms that bytes reached the receiving transport layer. The application still has to complete and save its work."},
 {t:"p",x:"Suppose a server saves the effect first, then crashes before recording the operation’s key. A retry can apply the effect [[again]]."},
 {t:"take",x:"After restart, the effect is still present but the server finds no record telling it the operation already ran."}]});
