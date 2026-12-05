# Computer science reveal cards

Based on build b160 (`181ec0f`). The staged file adds 28 reveal cards across 10 lessons. The b98 reveal for
`cs-data-structures-3` card 1 supplies the 29th. Across the course there are 9 Guesses, 8 Fills and 12 cards with neither.

## Coverage

Indices are zero-based.

| Lesson | Staged cards | Guess | Fill |
|---|---|---|---|
| `cs1` · Growth rates | 0–1 | 1 | 0 · constant |
| `cs2` · Bits and overflow | 0–2 | 1 | 2 · wraps around |
| `cs-data-structures-1` · Arrays and linked nodes | 0–2 | 2 | — |
| `cs-data-structures-2` · Stacks and queues | 0–2 | 0 | — |
| `cs-data-structures-3` · Hash collisions and growth | 0, 2 | — | 0 · the same, 2 · constant |
| `cs-data-structures-4` · Ordered structure tradeoffs | 0–2 | 0 | 2 · shifting |
| `cs-networking-1` · Packets and network layers | 0–2 | 2 | 0 · between networks |
| `cs-networking-2` · Transmission and propagation | 0–2 | 0 | — |
| `cs-networking-3` · Windows and throughput limits | 0–2 | 2 | 0 · wait |
| `cs-networking-4` · Retries and duplicate operations | 0–2 | 0 | 2 · again |

## Checks

Ran the repository checker in headless Chromium with mock Firebase, loading `codex/cards/cs.js` through `--extra`.

- `cards course cs` → `29 reveal cards in 10 lessons checked, 0 with issues`
- `course cs` → `10 lessons run, 0 with issues` across 37 questions
- Registry lesson count → `10`. All 29 card indices are covered. The staged file has 28 unique calls.
- `demolessons` for all 10 lesson IDs → `[]`
- `node --check codex/cards/cs.js` and `git diff --check` passed.

Reviewed 29 finished-card screenshots and 9 answered-Guess screenshots at 375 × 812, captured at 2×. Both worked
examples fit on single-line step rows. Shortened text on six cards with existing figures to clear the Continue bar.
Re-derived the numeric examples and question answers in Python.

## Content and figure notes

- `cs2` card 2 scopes wraparound to an unsigned register that keeps the low bits. The original wording treated wraparound as a general property of overflow.
- `cs-data-structures-3` card 2 distinguishes recomputing every bucket index from moving every entry to a different bucket. In the existing figure, key 21 stays in bucket 5.
- `cs-networking-2` card 1 has a legacy SVG label clipped at the right edge in both b160 and the staged version. The figure caption gives the complete last-bit arrival relation.

## Question notes for Seth

- `cs-data-structures-4#3` asks for total Big-O work. Some distractors are valid looser upper bounds, and `k = 1` needs separate treatment because `log 1 = 0`. Specify `2 ≤ k ≤ n` and ask for the tightest listed bound in terms of both `n` and `k`.
- `cs-networking-4#1` assumes created jobs survive the crash even when their completion keys have yet to be recorded. State that assumption in the prompt to make the answer of four jobs unambiguous.

## Review

Reviewed all 29 cards, including the b98 hash-table card, and all 37 questions in 10 lessons. Checked teaching order,
Guess cues and feedback, Fill placement, formula assumptions, demo and figure values, and phone fit. Re-derived the
numeric answers and examples in Python. Checks ran against the branch’s b160 and against b162 in a detached worktree.

### Card fixes

- `cs1` card 1 — Clarified direct access in binary search and made the worst-case doubling result exact.
- `cs2` card 0 — Explained why eight independent bit positions yield 256 patterns.
- `cs2` card 1 — Defined signed integers before explaining two’s complement.
- `cs-data-structures-1` card 2 — Worked through the three links from the head to the fourth node.
- `cs-data-structures-2` card 2 — Identified the remainder as the next insertion index and scoped it to a queue with room.
- `cs-data-structures-3` card 0 — Moved the Fill before the bucket rule and defined chaining and load factor before the b98 card.
- `cs-data-structures-3` card 2 — Stated the fixed load threshold and explained amortized resize work over many inserts.
- `cs-data-structures-4` card 0 — Made the Guess explicitly worst-case for an unindexed heap search and explained both branches.
- `cs-data-structures-4` card 1 — Taught the left/right rule for distinct keys and how ordered traversal reports a range.
- `cs-data-structures-4` card 2 — Stated heap initialization and the bounds on $k$ used in the total-work example.
- `cs-networking-1` card 0 — Followed the Fill with a router forwarding example and explained the local link.
- `cs-networking-1` card 1 — Defined application and transport before using them in the layer sequence.
- `cs-networking-1` card 2 — Asked what changing a port can change, because the earlier figure already names the destination port.
- `cs-networking-2` card 2 — Distinguished the packet size in bytes from $L$, the length in bits used in the formula.
- `cs-networking-3` card 0 — Defined RTT as an elapsed time and $W$ as the limit on sent bytes awaiting acknowledgment.
- `cs-networking-3` card 1 — Made the steady-transfer assumptions and unit conversion explicit and shortened the card to clear Continue.
- `cs-networking-3` card 2 — Tied the minimum-window formula to the ideal model and stated the fixed-RTT doubling relation.
- `cs-networking-4` card 0 — Introduced the server’s role before asking what the missing response implies.
- `cs-networking-4` card 1 — Explained what the server loses when an idempotency record expires.

### Question fixes

The staged guards in `codex/fixes/cs.js` applied to all 21 intended questions.

- `cs1#0` — Specified worst-case binary search on a sorted array and explained the distractors.
- `cs2#0` — Derived each signed range endpoint from the bit weights.
- `cs2#1` — Specified that the register keeps the lowest eight bits.
- `cs-data-structures-1#1` — Scoped the next-link question to a nonfinal node and explained each distractor.
- `cs-data-structures-1#2` — Explained why the head needs three next hops and why the other paths fail.
- `cs-data-structures-1#3` — Explained what overwriting, linking, or appending would do.
- `cs-data-structures-2#2` — Removed the supplied insertion formula from the prompt and showed the wrap in feedback.
- `cs-data-structures-2#3` — Replaced the ambiguous list distractor with an unordered set of opener types.
- `cs-data-structures-3#1` — Explained why the unchanged hash can yield a new bucket and why the other options fail.
- `cs-data-structures-3#2` — Specified an unsorted chain and asked for the tightest listed worst-case bound.
- `cs-data-structures-3#3` — Distinguished amortized work, one resize, and the most likely measured latency.
- `cs-data-structures-4#0` — Explained the operation each wrong structure struggles to support within the bound.
- `cs-data-structures-4#2` — Distinguished heap height, parent-child ordering, and the lack of left-right ordering.
- `cs-data-structures-4#3` — Specified the algorithm and $2 ≤ k ≤ n$, then asked for the tightest listed total worst-case bound.
- `cs-networking-1#0` — Explained the roles of the repeater, switch, and resolver.
- `cs-networking-1#2` — Distinguished a transport port from routing, physical connectors, and link-layer addressing.
- `cs-networking-2#3` — Held distance and signal speed fixed and explained each timing distractor.
- `cs-networking-3#2` — Explained all three distractors using the unchanged window limit.
- `cs-networking-4#0` — Explained why a new key, a fresh connection, and an acknowledgment cannot retrieve the saved result.
- `cs-networking-4#1` — Made job and key durability explicit and stated when the crash occurs.
- `cs-networking-4#2` — Explained the retention gap and why atomicity, transport reliability, and key length leave it open.

### Verification

- `cards course cs` on b160 and b162 returned `29 reveal cards in 10 lessons checked, 0 with issues`.
- `course cs` on b160 and b162 returned `10 lessons run, 0 with issues`.
- The registry covered all 29 card indices across 10 lessons. There were 28 unique staged entries and one inherited entry.
- All 21 guards logged `ok`. The 37 question keys, types, and correct answers matched the b160 export in order.
- `demolessons` returned `[]` on b162. JavaScript syntax and `git diff --check` passed.
- Viewed 29 finished cards and nine answered Guesses at 375 × 812. Both worked examples kept each step on one line.

Python checks included $\lfloor\log_2(10^6)\rfloor + 1 = 20$ item checks, $2^8 = 256$ bit patterns,
$(7 + 2) \bmod 8 = 1$ for the queue, $600/800 = 0.750$ for load factor, and bucket remainders $[5, 5, 13, 5]$
for hashes 29 and 21 at capacities 8 and 16. The two-link example gives $2(1.00 + 0.250) = 2.50$ ms.
The 8 Mb/s window example gives $8{,}000{,}000 \times 0.100/8 = 100{,}000$ bytes. The retry count is $2 + 0 + 1 + 1 = 4$.

The existing `cs-networking-2` card 1 diagram still clips its rightmost label at 375 px on b162. Its caption gives
the full last-bit arrival relation, also used on the following card. Two’s complement range and minimum window
size each have one scored question and a related card Guess.
