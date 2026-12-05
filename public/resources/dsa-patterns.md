# DSA Pattern Sheet

Twelve patterns that cover most interview and real-world problems. Learn the
signal, not the answer.

---

## 1. Two pointers

**Signal:** sorted array, pair/triplet sum, palindrome, remove duplicates in place.

**Idea:** one pointer at each end (or both moving inward) removes a nested loop.

**Complexity:** O(n) time, O(1) extra space.

## 2. Sliding window

**Signal:** longest/shortest subarray or substring with a condition.

**Idea:** grow the right edge, shrink the left edge while the condition breaks.

**Complexity:** O(n) — each index enters and leaves the window once.

## 3. Fast and slow pointers

**Signal:** cycle detection, middle of a linked list, repeated sequence.

**Idea:** one pointer moves one step, the other two. They meet if a cycle exists.

**Complexity:** O(n) time, O(1) space.

## 4. Hash map / counting

**Signal:** "have I seen this before?", frequency, duplicates, two-sum on unsorted data.

**Idea:** trade memory for time. Store what you have seen.

**Complexity:** O(n) average time, O(n) space.

## 5. Prefix sums

**Signal:** many range-sum queries, subarray sum equals k.

**Idea:** precompute cumulative totals so any range is `prefix[r] - prefix[l]`.

**Complexity:** O(n) build, O(1) query.

## 6. Binary search

**Signal:** sorted data, monotonic predicate, "minimum capacity that works".

**Idea:** find the boundary, not the value. Write the invariant down.

**Complexity:** O(log n).

## 7. Stack / monotonic stack

**Signal:** matching brackets, next greater/smaller element, histogram area.

**Idea:** keep a stack of unresolved candidates; pop when the answer arrives.

**Complexity:** O(n) — each element is pushed and popped once.

## 8. Queue / BFS

**Signal:** shortest path in an unweighted graph, level-order traversal, spreading.

**Idea:** explore in layers; mark visited when enqueuing, not when dequeuing.

**Complexity:** O(V + E).

## 9. DFS / backtracking

**Signal:** all paths, combinations, permutations, connected components.

**Idea:** choose → explore → undo. Prune as early as possible.

**Complexity:** depends on the search space; pruning is the skill.

## 10. Heap / top-k

**Signal:** k largest/smallest, merge k sorted lists, running median.

**Idea:** maintain a heap of size k instead of sorting everything.

**Complexity:** O(n log k).

## 11. Union-find (disjoint set)

**Signal:** connected components, cycle detection in undirected graphs, Kruskal.

**Idea:** merge sets with union by rank and path compression.

**Complexity:** near O(1) amortised per operation.

## 12. Dynamic programming

**Signal:** overlapping subproblems, optimal substructure, "number of ways".

**Idea:** define the state in one sentence, write the recurrence, then choose
memoisation or a bottom-up table.

**Complexity:** number of states × work per state.

---

## How to practise

1. Read the problem and name the pattern **before** writing code.
2. Write the invariant (what is always true at the start of each loop).
3. State the complexity out loud.
4. Re-solve from scratch a week later. Recognition beats memorisation.

## Common traps

- Mutating input when the problem expects it unchanged.
- Off-by-one errors from unclear `low`/`high` boundaries.
- BFS marking visited too late, causing duplicates in the queue.
- Recursion depth on 10^5 inputs — convert to an explicit stack.
- Hashing mutable objects as dictionary keys.
