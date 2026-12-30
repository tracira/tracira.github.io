---
title: "Key-Value Stores"
collection: notes
topic: "Distributed Systems"
permalink: /notes/key-value-stores/
excerpt: "Cassandra and HBase, CAP, quorums and LSM-tree storage."
---

{% raw %}
## Cassandra

### Write: hinted handoff

协调者**不因此让这次写失败**。它在自己本地存一条记录,大意是:"这条数据本来要给 C,它现在不在,等它回来再给它"。这条记录就叫 **hint(提示)**。协调者把存着的 hint 发给 C,C 把这条数据写入,追上进度。这一步就是 **handoff(移交)**。

### Read: read repair

When X replicas respond, the coordinator returns the latest-timestamped value among those X. In the background it also fetches the value from the other replicas, checks consistency, and initiates a read repair if any two values differ.

### Membership

- Every server maintains a full list of all other servers
- Gossip-based cluster membership
- One ring per datacenter

### Failure detection

An entry is not deleted on failure (unlike the fail-stop model).

Cassandra is BASE: Basically Available, Soft state, Eventual consistency.

## HBase

- HBase prefers consistency over availability
- ZooKeeper can be used like a file system to store control information. It runs on a small group of servers using Zab, a Paxos-like consensus protocol

## CAP theorem

A system can guarantee at most 2 of these 3:

1. **Consistency**: all nodes see the same data at any time, or reads return the latest written value by any client
2. **Availability**: the system allows reads and writes all the time, and operations return quickly
3. **Partition tolerance**: the system continues to work in spite of network partitions

## Quorums

| 符号 | 含义 | 这个场景的值 |
| --- | --- | --- |
| N | 副本总数 | 3(A、B、C) |
| W | 写要等几个副本 | 2 |
| R | 读要等几个副本 | 2 |
| W + R | 两者之和 | 4 |

Two necessary conditions for consistency:

1. W+R > N
2. W > N/2

Quorums faster than ALL, but still ensure strong consistency

## Per-replica local storage

Log structured merge tree (LSM-trees)

- **Memtable** = In-memory representation of multiple key-value pair
- An **SSTable** (Sorted String Table) – list of key-value pairs, sorted by key
- And a **Bloom filter** (for efficient search)

On receiving writes:

1. Record it on a write-ahead-log
2. Update **Memtable: Write-back cache**
3. Eventually written to persistent storage

### 读的过程

1. 先查 Memtable，因为最新的数据在这里。
2. 没找到，就按从新到旧的顺序查各个 SSTable。
3. 每个 SSTable 都带一个 **Bloom filter**，先问它："这个 key 可能在你这个文件里吗？"
   - 回答"一定不在"：直接跳过这个文件，不用读磁盘。
   - 回答"可能在"：再去文件里查。文件是有序的，所以可以二分查找或者走索引。
4. 如果在多个地方找到同一个 key，取时间戳最新的那个版本。

### Compaction（合并）

SSTable 会越积越多，读的时候要查的文件也就越多。所以后台会定期把几个 SSTable 合并成一个：因为它们都是有序的，可以像归并排序那样合并。合并时只保留每个 key 的最新版本，旧版本和已经过期的删除标记都会被丢掉。
{% endraw %}
