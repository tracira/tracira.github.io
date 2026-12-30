---
title: "P2P Systems"
collection: notes
topic: "Distributed Systems"
permalink: /notes/p2p-systems/
excerpt: "Napster, Gnutella, BitTorrent, Chord and Kelips."
---

{% raw %}
## Widely deployed P2P systems

### Napster

- **Structure**: servers store a directory of `<filename, IP address, port>` entries and no files; the files are stored on the peers.
- **Search**: query a server → server returns a list of hosts → ping each candidate host → download from the best host.
- **Communication**: all over TCP.
- **Joining a P2P system (general method)**: contact a well-known URL → DNS → introducer → introducer initializes the new peer's neighbor table.
- **Problems**
  - The centralized server is a source of congestion and a single point of failure.
  - No security (plaintext messages and passwords).
  - Napster was held responsible for its users' copyright violations (indirect infringement).

### Gnutella

- **Idea**: eliminate the servers; peers search and retrieve among themselves; each peer acts as both client and server (a "servent").
- **Overlay network**: the neighbor relationships among peers form an overlay graph.
- **Five message types**: Query, QueryHit, Ping, Pong, Push.
- **Message header**: Descriptor ID, message type, TTL (decremented at each hop, message dropped at 0, initial value usually 7–10), Hops, payload length.
- **Search**
  - Queries are flooded, restricted by TTL.
  - QueryHits are routed back along the reverse path.
- **Avoiding excessive traffic**
  - Each peer keeps a list of recently received messages.
  - A Query is forwarded to all neighbors except the one it came from, and only once.
  - Duplicate messages are dropped.
- **Download**: choose the best responder and connect to it directly over HTTP; the `Range` field supports partial file transfers.
- **Firewalls**: if the responder is behind a firewall, the requestor sends a Push so that the responder initiates the connection; if both are behind firewalls, Gnutella gives up.
- **Ping-Pong**: periodic probing to keep neighbor lists fresh.
- **Property**: the number of neighbors follows a power-law distribution.
- **Problems and solutions**
  - Ping/Pong made up 50% of traffic → multiplex, cache, and reduce their frequency.
  - Repeated searches → cache Query and QueryHit messages.
  - Low-bandwidth hosts → a central proxy server, or FastTrack.
  - Many freeloaders (about 70% of users in 2000).
  - Flooding causes excessive traffic → structured P2P systems (Chord).

### BitTorrent

- **角色**:tracker(每个文件一个,跟踪 peer)、seed(有完整文件)、leecher(有部分块)
- **流程**:从 .torrent 得到 tracker → 从 tracker 得到 peer 列表 → 下载文件块
- **文件分块**:32 KB–256 KB
- **Local Rarest First**:优先下载邻居中副本最少的块;例外是新节点先随机取一块以便启动
- **Tit-for-tat**:优先向给自己下载速率最好的邻居提供块
- **Choking**:并发上传的邻居数限制在约 5 个;每约 10 秒重新评估;每约 30 秒随机 optimistic unchoke 一个

### 性能对比

| 系统 | 内存 | 查找延迟 | 每次查找的消息数 |
| --- | --- | --- | --- |
| Napster | O(1)(服务器 O(N)) | O(1) | O(1) |
| Gnutella | O(N) | O(N) | O(N) |
| Chord | O(log N) | O(log N) | O(log N) |

## P2P systems with provable properties

### DHT(分布式哈希表)

- 在分布式环境下按 key 插入、查找、删除对象

### Chord

- **一致性哈希**:SHA-1(IP, 端口) 截断为 m 位,得到 peer id,映射到 2^m 个点的环上
- **两类指针**
  - successor(后继),以及 predecessor(前驱)
  - finger table:第 i 项是 (n + 2^i) mod 2^m 处或顺时针之后的第一个节点
- **文件存放**:SHA-1(文件名) 得到 key,存在 id ≥ key 的第一个 peer;K 个 key、N 个 peer 时每个 peer 存 O(K/N) 个
- **搜索规则**:在节点 n,把查询发给不超过 k 的最大 successor/finger;没有则发给 successor
- **分析**
  - 每一步到目标的距离至少减半,所以 O(log N)
  - 插入同样是 O(log N)
  - 前提是 finger 和 successor 正确
- **Handling failures**
  - Maintain r successor entries: r = 2 log N suffices to keep the ring connected with high probability (even when 50% of nodes fail).
  - Replicate each file/key at r successors and predecessors.
- **Dynamic changes (churn)**
  - Node join: the introducer directs the new node to its place; the predecessor updates its successor pointer; the new node initializes its finger table; it copies the relevant keys from its successor.
  - A join affects O(log N) finger entries on average, and takes O(log N × log N) messages.
  - Stabilization protocol: every node periodically checks and updates its pointers and keys.
  - Churn rates are very high (25%–100% per hour), which leads to excessive key copying and bandwidth consumption.
  - Alternatives: store only pointers to files; replicate metadata more (Kelips).
- **Virtual nodes**: treat each node as multiple virtual nodes to improve load balancing.
- **Applications**: the virtual ring and consistent hashing are used in Cassandra, Riak, Voldemort, and DynamoDB.

### Kelips(1 跳查找的 DHT)

- **亲和组**:k ≈ √N 个 affinity group,节点按哈希 mod k 分组
- **邻居**:本组内(几乎)所有节点,加上每个外组一个联系节点
- **文件元数据**:文件名哈希到某个组,该组所有节点保存 `<文件名, 文件位置>`;组内不存文件本身
- **查找**:找到文件所属的组 → 联系自己在该组的联系节点;1 跳(或几跳)
- **内存**:O(√N)
- **软状态**:成员列表用 gossip 维护;文件元数据需周期性刷新,否则超时

**FastTrack**:Gnutella 和 Napster 的混合;部分 peer 作为 supernode 保存附近的目录;按信誉成为 supernode
{% endraw %}
