---
title: "Time and Ordering"
collection: notes
topic: "Distributed Systems"
permalink: /notes/time-and-ordering/
excerpt: "Clock skew and drift, NTP, Cristian's algorithm, Lamport and vector timestamps."
---

{% raw %}
Clock Skew = Relative Difference in clock *values* of two processes

Clock Drift = Relative Difference in clock *frequencies (rates)* of two processes

- **External Synchronization**
  - Each process C(i)’s clock is within a bound D of a well-known clock S external to the group
  - &#124;C(i) – S&#124; &lt; D at all times
  - External clock may be connected to UTC (Universal Coordinated Time) or an atomic clock
  - E.g., Cristian’s algorithm, NTP
- **Internal Synchronization**
  - Every pair of processes in group have clocks within bound D
  - &#124;C(i) – C(j)&#124; &lt; D at all times and for all processes i, j

## NTP

&#124;oreal − o&#124; ≤ (L1 + L2)/2 = **RTT / 2**

## Cristian’s algorithm

the actual time at P when it receives response is between \[t+min2, t+RTT−min1\]

Error is at most (RTT-min2-min1)/2

## Lamport timestamps

A → B ⟹ T(A) &lt; T(B)

Lamport: T(A) &lt; T(B) ：A→B or A∥B

## Vector timestamps

A → B ⟺ VT(A) &lt; VT(B)
{% endraw %}
