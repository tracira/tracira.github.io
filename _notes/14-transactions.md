---
title: "Transactions and Concurrency Control"
collection: notes
topic: "Distributed Systems"
permalink: /notes/transactions/
excerpt: "ACID, serial equivalence, pessimistic and optimistic control."
---

{% raw %}
## Transactions and ACID

**Definition.** The client marks start (`openTransaction`) and end (`closeTransaction`). At the end it either **commits** (updates show up in server objects) or **aborts** (nothing changes).

Example: booking tickets, with the client calling the server by RPC.

```cpp
int tid = openTransaction();
x = server.getFlightAvailability(ABC, 123, date);   // read
if (x > 0)
    y = server.bookTicket(ABC, 123, date);          // write
    server.putSeat(y, "aisle");                         // write
closeTransaction(tid);                              // commit or abort
```

## Concurrent transactions

Goal: increase concurrency (tps) while maintaining correctness (ACID)

## Serial equivalence

An interleaving O is **serially equivalent** iff some serial order O' (whole transactions one after another) gives the same end state on the server and at the clients.

## Concurrency control

| Approach | Assumption | How |
| --- | --- | --- |
| Pessimistic | Conflicts are likely | Prevent shared access up front, e.g. locking |
| Optimistic | Conflicts are rare | Let transactions proceed, check later (at commit, or with versions) |

A common pessimistic method is two-phase locking.
{% endraw %}
