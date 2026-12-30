---
title: "Gossip"
collection: notes
topic: "Distributed Systems"
permalink: /notes/gossip/
excerpt: "Tree-based multicast, SRM and RMTP, and topology-aware gossip."
---

## Tree-based multicast protocols

Build a spanning tree among the processes of the multicast group.

- **SRM (Scalable Reliable Multicast)**
  - Uses NAKs
  - Adds random delays and uses exponential backoff to avoid NAK storms
- **RMTP (Reliable Multicast Transport Protocol)**
  - Uses ACKs
  - ACKs are sent only to designated receivers, which then retransmit missing multicasts

## "Epidemic" multicast (gossip)

- Push gossip
- Pull gossip

## Topology-aware gossip

In subnet *i*, which contains *n*<sub>i</sub> nodes, pick a gossip target in your own subnet with probability 1 − 1/*n*<sub>i</sub>. Router load is then O(1).
