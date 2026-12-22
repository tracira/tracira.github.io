---
title: "Distributed Key-Value Store"
collection: portfolio
category: systems
permalink: /portfolio/raft-kv-store/
excerpt: "A Raft-based key-value store in C++20. [Code on GitHub](https://github.com/tracira/raft-kv-store)"
---

*C++20, Linux, Raft, RPC, Protocol Buffers, Docker* · [Code on GitHub](https://github.com/tracira/raft-kv-store)

* Implemented Raft in C++20 with leader election, log replication and quorum commit, routing reads and writes through the log to a skip list state machine over a custom RPC layer built on Protobuf, muduo and TCP
* Replicated log entries immediately in per-follower batches instead of waiting for heartbeats and made request handling asynchronous, boosting throughput 15x to 2,500 ops/s and cutting p99 latency from 154 ms to 8 ms at 16 concurrent clients
* Built a Docker test harness that crashes the leader of a 3-node cluster with kill -9, measuring a median failover of 375 ms over 20 trials and finding no stale reads in 5 runs under load
