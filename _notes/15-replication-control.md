---
title: "Replication Control"
collection: notes
topic: "Distributed Systems"
permalink: /notes/replication-control/
excerpt: "Why replicate, passive and active replication, one- and two-phase commit."
---

{% raw %}
- Replication Control = how to handle operations (or transactions) when objects are stored at multiple servers, with or without replication
- Replication = An object has identical copies, each maintained by a separate server

## 1. Why replicate

- **Fault tolerance:** with k replicas of each object, the system tolerates the failure of any k − 1 servers. Put replicas in different failure domains.
- **Load balancing:** spreading reads and writes over k replicas cuts the load per replica by a factor of k.
- **Higher availability:** if each server is down a fraction *f* of the time, an object with k replicas is unavailable only *f*<sup>k</sup> of the time, assuming independent failures.

## 2. Two properties to maintain:

**Replication Transparency**

- Passive (leader-based)
  - Puts heavy pressure on a single leader and increases its traffic
- Active

## 3. Transactions with Distributed Servers

What problem is this?

- Consensus!
- (It’s also called the “Atomic Commit problem”)

#### 场景

事务 T 要改的数据分散在不同服务器上。比如一笔转账：

- 从账户 A 扣 100 元，A 存在**服务器 1** 上；
- 给账户 B 加 100 元，B 存在**服务器 2** 上。

T 准备 commit 时，两台服务器必须结果一致：

- **都提交**：A 扣了，B 也加了，T 成功；
- **都不提交**：A 没扣，B 也没加，T abort。

最怕的是**一台提交了、另一台没提交**：A 的钱扣了，B 却没收到，100 元凭空消失了。这违反了事务的**原子性（Atomicity）**，也就是 ACID 里的 A。

- **One-phase Commit (1PC)**

  A special **coordinator** server simply tells the other servers to commit or abort.

  Problems:

  - Servers holding the objects have **no say**. If an object is corrupted, that server cannot commit while the others already have.
  - A server may **crash before receiving** the commit message, with some updates still only in memory.
- **Two-phase commit (2PC)**

  **Phase 1 (voting):**

  1. Coordinator sends **Prepare** to every server.
  2. Each server **persists its updates to a log**, then replies **Yes** or **No**.

  **Phase 2 (decision):**

  1. If any **No** vote, or a timeout before all votes arrive → coordinator sends **Abort**.
  2. If all servers vote **Yes** within the timeout → coordinator sends **Commit**.
  3. On Commit, each server moves the updates from the log to the store and replies **OK**.
{% endraw %}
