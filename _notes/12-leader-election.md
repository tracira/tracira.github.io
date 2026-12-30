---
title: "Leader Election and Paxos"
collection: notes
topic: "Distributed Systems"
permalink: /notes/leader-election/
excerpt: "What an election must guarantee, and the phases of Paxos."
---

{% raw %}
## Election

An election algorithm must:

1. Elect one leader only among the non-faulty processes
2. All non-faulty processes agree on who is the leader
- Standard
  - Safety（安全性）：不能选错 *p*’s elected = q, a particular non-faulty process with the best attribute value
  - Liveness（活性）：最终要选出来 *p*’s elected is not Null

## Classical algorithms

- Ring election
- Bully algorithm

## Paxos

- Paxos algorithm
  - Safety: Consensus is not violated
  - Eventual Liveness: If things go well sometime in the future (messages, failures, etc.), there is a good chance consensus will be reached. But there is no guarantee.
  - Paxos has rounds; each round has a unique ballot id
  - Each round itself broken into phases (which are also asynchronous)
    - Phase 1: A leader is elected (Election)
      - A **majority** of OKs makes you leader; otherwise start a new round.
    - Phase 2: Leader proposes a value, processes ack (Bill)
      - Leader sends proposed value v to all along with ballot id
      - Recipient logs v, ballot id on disk; responds OK if it has not seen a higher ballot id
    - Phase 3: Leader multicasts final value (Law)
      - If leader hears a majority of OKs, it lets everyone know of the decision
      - Recipients receive decision, log it on disk

| 阶段 | leader 发 | 进程回 | 要求 |
| --- | --- | --- | --- |
| 1 选举 | ballot | OK + 之前接受过的 (v′, ballot) | 多数 OK 才能当 leader |
| 2 提案 | (v, ballot) | OK（除非见过更大的 ballot） | 有 v′ 就必须用最新的 v′ |
| 3 决定 | 决定的值 | 记日志 | 多数 OK 后才发 |
{% endraw %}
