---
title: "Global Snapshots"
collection: notes
topic: "Distributed Systems"
permalink: /notes/snapshots/
excerpt: "The Chandy-Lamport algorithm and why its cuts are consistent."
---

{% raw %}
## 1. Why we need global snapshots

- **Global Snapshot** = **Global State** = Individual state of each process in the distributed system+ Individual state of each communication channel in the distributed system
- **Why not just synchronize clocks :** recording every process at the same time t fails for two reasons. Clock sync is never perfect, and it **does not capture messages in the channels**. The takeaway: **synchronization is not required, causality is enough.**

## 2. System model and requirements

**The key assumption is FIFO channels: on one channel, a message sent first arrives first.** The correctness proof rests entirely on this.

**System model:**

- N processes; every pair has **two one-way channels**, Pi → Pj and Pj → Pi
- Channels are **FIFO** within each direction, with **no ordering across different channels**
- No failures; messages arrive intact, are not duplicated and are not dropped (later papers relaxed some of these)

**Requirements:**

- The snapshot must **not interfere** with the application, and must not make it **pause sending or receiving**
- Each process can record its own state (application-defined, or in the worst case heap, registers, program counter: essentially a core dump)
- **Any process may initiate**; assume one snapshot run at a time for now
- The global state can be collected **asynchronously, in a distributed way**

## 3. The Chandy-Lamport algorithm

**Initiator Pi**

1. Record its own state
2. Send a marker on **every** outgoing channel Cij (j ≠ i)
3. Start recording messages on **every** incoming channel Cji

**Receiving a marker message**

- First marker
  1. Pi record its state
  2. Pi marks channel Cki as empty
  3. Pi sends a marker message out on **every** outgoing channel Cij (j ≠ i)
  4. Start recording messages on **every** incoming channel Cji except Cki
- Already seen a marker
  1. Stop recording Cki and sets Cki’s final state as the sequence of all the incoming messages that arrived on Cki since recording began

[CSE138 (Distributed Systems) L8: Chandy-Lamport snapshot algorithm](https://www.youtube.com/watch?v=x1BCZ351dJk&t=23s)

## 4. Cuts and consistent cuts

- **Consistent cut obeys causality: if an event is in the cut, every event that happened before it is in the cut too.**
- **Cut:** a time frontier drawn on every process and every channel
- **Every run of Chandy-Lamport creates a consistent cut, and every message crossing the cut is captured in the channel states**

*To prove: let ei and ej be events at Pi and Pj with ei → ej. If ej is in the cut, then ei is in the cut. Equivalently:*

*Proof by contradiction:*

1. *Suppose ej happens before Pj records its state (ej is in the cut), but Pi records its state before ei (ei is not in the cut).*
2. *Since ei → ej, there is a path of application messages from ei to ej, possibly through other processes.*
3. *When Pi records its state it sends markers on all outgoing channels, and ei comes after that. By FIFO, on every link of the path the marker arrives before the later application messages.*
4. *So Pj receives a marker, and records its state, before ej. Then ej is not in the cut: contradiction.*

## 5. Other

- **Chandy-Lamport can detect every stable property**
  - Stable liveness: the computation has terminated
  - Stable non-safety: there is a deadlock; an object is orphaned (nothing points to it)
{% endraw %}
