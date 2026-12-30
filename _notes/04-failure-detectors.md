---
title: "Failure Detectors and Membership"
collection: notes
topic: "Distributed Systems"
permalink: /notes/failure-detectors/
excerpt: "Heartbeating schemes, gossip membership tables, load and detection time."
---

{% raw %}
How to design a membership protocol? Two properties:

- **Completeness**
- **Accuracy**

Heartbeating variants: centralized, ring, all-to-all and gossip-style.

## Gossip-style heartbeating

**每个进程维护一张成员表**,每个成员占一行:

| 地址 | heartbeat 计数 | 本地最后更新时间 |
| --- | --- | --- |
| p1 | 10120 | 66 |
| p2 | 10103 | 62 |
| … | … | … |

**每一轮的做法:**

1. 把**自己**那一行的 heartbeat 计数加 1。
2. 把**整张表** gossip 给随机挑的几个进程。
3. 收到别人发来的表时逐行合并:对方的 heartbeat 计数比我的大,就用新值,并把"本地最后更新时间"改成**我自己的当前时间**。

| 方案 | 负载 |
| --- | --- |
| 所有人互相直接发 | N / T |
| Gossip 式 | N × log N / T |

L = N / tg

T = log N × tg

| 固定什么 | 负载 | 检测时间 |
| --- | --- | --- |
| 固定周期 tg | O(N) | O(log N) |
| 固定检测时间 T | O(N log N) | 常数 |

**Optimal L is independent of N (!)**

## SWIM failure detector

Uses ping and ack.
{% endraw %}
