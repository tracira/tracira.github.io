---
title: "Consensus"
collection: notes
topic: "Distributed Systems"
permalink: /notes/consensus/
excerpt: "What consensus asks for, why it is solvable in a synchronous system, and the FLP impossibility result."
---

Many group tasks are really agreement on one value:

| Task | What the group agrees on |
|---|---|
| Reliable multicast | The order of messages |
| Membership / failure detection | Whether a suspected process is up or down |
| Leader election | Who the leader is |
| Mutual exclusion | Who has the critical resource |

## 1. What is consensus

**Formal problem.** N processes. Each process p has an input xp (0 or 1) and an output yp, initially b (undecided), which can be set only once. Design a protocol so that at the end either all processes set yp = 0 or all set yp = 1.

* **Validity:** if everyone proposes the same value, that value is decided.
* **Integrity:** the decided value was proposed by some process.
* **Non-triviality:** at least one state leads to all-0s, and at least one leads to all-1s. This rules out "always decide 0".

**System model**

| | Synchronous | Asynchronous |
|---|---|---|
| Message delay | Bounded | No bound |
| Clock drift | Known bound | Arbitrary |
| Process step time | lb &lt; time &lt; ub | No bound |
| Example | Multicore machine, Cray supercomputer, processors on one bus | The Internet, ad-hoc and sensor networks |
| Consensus | **Solvable** | **Impossible** (FLP) |

## 2. Consensus in a synchronous system

With at most f crash failures, run f + 1 rounds. In each round every process multicasts the values it first learned in the previous round. After the last round each process applies the same rule, such as taking the minimum, to the set of values it holds.

<details markdown="1">
<summary>解释算法</summary>

一个小例子：3 个进程，f = 1，跑 2 轮，P1 提议 a，P2 提议 b，P3 提议 c。

**第 1 轮**：每个人发自己的值。

* P1 刚把 a 发给 P2，还没来得及发给 P3 就**崩溃**了。
* 结果：P2 知道 {a, b, c}，P3 只知道 {b, c}。两人不一样了！

**第 2 轮**：每个人转发上一轮新学到的值。

* P2 上一轮新学到 a 和 c，转发给 P3。
* P3 收到 a，现在 P3 也知道 {a, b, c}。

**结束**：P2 和 P3 手里都是 {a, b, c}，按同一规则挑同一个值，**达成一致**。
</details>

**Why it works (proof by contradiction).**

1. Suppose two correct processes pi and pj end with different sets: pi has a value v that pj lacks.
2. pi must have first received v in the last round f + 1. Otherwise pi would have forwarded v to pj in round f + 1.
3. So some pk sent v to pi in round f + 1 and crashed before sending it to pj.
4. The process that sent v to pk in round f must also have crashed, or pj would have got v from it.
5. Repeating back to round 1 gives one distinct crash in every round: f + 1 crashes. But at most f crashes can happen. Contradiction.

> pj 没收到 v 代表在某轮有一个拥有 v 的 process crash，总共 f + 1 轮，所以要 f + 1 个 process crash，与假设违背。

## 3. FLP: consensus is impossible in an asynchronous system

For any algorithm there is some worst-case execution, with failures and message delays, that never reaches consensus. This was proved by [Fischer, Lynch and Paterson](https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf).
