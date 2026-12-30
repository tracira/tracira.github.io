---
title: "MapReduce"
collection: notes
topic: "Distributed Systems"
permalink: /notes/mapreduce/
excerpt: "Map and reduce tasks, the YARN scheduler, and why failed tasks can be rerun."
---

{% raw %}
**Map:** process in parallel a large number of individual records to generate intermediate key/value pairs

**每个 key 分配给唯一一个 Reduce 任务（each key assigned to one Reduce）**，然后多个 Reduce 任务并行跑，各自处理自己分到的那一批 key。

**本地文件系统**(local file system)

**分布式文件系统**(distributed file system,GFS/HDFS)

```
HDFS ──读──> Map 任务 ──写──> 本地磁盘 ──网络──> Reduce 任务 ──写──> HDFS
```

## The YARN scheduler

- Global *Resource Manager (RM)*
  - Scheduling
- Per-server *Node Manager (NM)*
  - Daemon and server-specific functions
  - Keep track of containers/tasks on that machine
- Per-application (job) *Application Manager (AM)*
  - Container negotiation with RM and NMs
  - Detecting task failures of that job

## 为什么重启失败的 map 任务是安全的?

因为:

- **输入不会丢**:输入在分布式文件系统上,有 3 个副本,随时可以重读。
- **结果是确定的**:同样的输入,map 函数每次算出同样的输出。

## 为什么重启失败的 reduce 任务是安全的?

Write to a temporary file and rename it at the end.

## Stragglers: speculative execution

系统跟踪每个任务的进度。发现某个任务明显比别人慢,就在**另一台机器**上再启动一份完全相同的任务,两份同时跑。
{% endraw %}
