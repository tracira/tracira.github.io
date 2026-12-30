---
title: "Multicast"
collection: notes
topic: "Distributed Systems"
permalink: /notes/multicast/
excerpt: "Total ordering with a sequencer, and reliable multicast."
---

{% raw %}
- **FIFO**
- **Total ordering**
  - based on timestamps
  - 选一个特殊进程当"领导者/排序器"，由它给每条消息编一个**全局唯一的序号**
    - **排序器**
    - 维护一个全局序号 S，初始为 0
    - 每收到一条消息 M，就令 S = S + 1，然后把 &lt;M, S> 组播给大家（相当于宣布"M 的序号是 S"）
    - 排序器**不需要收到完整内容**，只要知道消息 ID 就够了
    - **接收方 Pi**
    - 自己维护一个本地序号 Si，初始为 0，表示"我已经交付到第几号了"
    - 收到来自 Pj 的消息 M 时，先**放进缓冲区**，不能马上交付。要等**两个条件同时满足**：
      1. 已经收到排序器发来的 &lt;M, S(M)>，知道 M 的序号
      2. **Si + 1 = S(M)**，也就是 M 正好是下一个该交付的
    - 满足后，才把 M 交付给应用，并令 Si = Si + 1
- **Causal Multicast**

## Reliable multicast

Every process in the group receives all multicasts. One approach: have receivers help the sender.
{% endraw %}
