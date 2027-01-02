---
title: "Distributed Key-Value Store"
collection: portfolio
category: systems
permalink: /portfolio/raft-kv-store/
image: /images/projects/raft-kv-store/cover.jpg
excerpt: "A replicated key-value store in C++20 built on Raft, with a benchmark and crash-test harness."
tech: [C++20, Raft, Protobuf, Docker]
links:
  - label: Code
    url: https://github.com/tracira/raft-kv-store
---

*C++20, Linux, Raft, RPC, Protocol Buffers, Docker* · [Code on GitHub](https://github.com/tracira/raft-kv-store)

{% include project-figure.html src="raft-kv-store/console.jpg" alt="The web console with one server frozen and the other two still holding the data" caption="The web console with one server frozen: the other two keep the data. Sample data." %}

<div style="display: flex; flex-wrap: wrap; gap: 1em; align-items: flex-start;">
<div style="flex: 1 1 16em;">{% include project-figure.html src="raft-kv-store/history.jpg" alt="The same requests recorded on all three servers" caption="Every server keeps the same history" %}</div>
<div style="flex: 1 1 16em;">{% include project-figure.html src="raft-kv-store/skiplist.jpg" alt="The skip list with the search path to one key" caption="The skip list and the path to a key" %}</div>
</div>

## What it does

* Implemented Raft consensus in C++20 (leader election, log replication, quorum commit, snapshot-based log truncation) over a custom Protobuf RPC layer on a 3-node emulated Docker cluster, serving Put, Get and Append operations
* Replicated log entries immediately in per-follower batches instead of waiting for heartbeats and made request handling asynchronous, boosting throughput 15x to 2,500 ops/s and cutting p99 latency from 154 ms to 8 ms at 16 concurrent clients
* Built a Docker test harness that crashes the leader with kill -9, restoring writes within 500 ms in all 20 failover trials and finding no stale reads in 5 runs under concurrent load
* Built a web console for a live 3-node cluster to freeze or shut down any server, follow each server's log and search the skip list

## Benchmark

3 nodes on one machine over loopback, 50% Put and 50% Get, 30 s per run. Full conditions are in [bench/RESULTS.md](https://github.com/tracira/raft-kv-store/blob/main/bench/RESULTS.md).

| Clients | ops/s before | ops/s after | p99 before | p99 after |
|---:|---:|---:|---:|---:|
| 1 | 42 | 1,513 | 35.6 ms | 2.1 ms |
| 4 | 167 | 2,274 | 35.3 ms | 5.1 ms |
| 16 | 167 | 2,484 | 154.2 ms | 8.0 ms |
| 64 | 167 | 2,261 | 726.3 ms | 43.8 ms |
