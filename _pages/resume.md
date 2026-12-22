---
layout: archive
title: "Resume"
permalink: /resume/
author_profile: true
redirect_from:
  - /cv/
---

{% include base_path %}

Education
======
**University of Illinois Urbana-Champaign**, Champaign, IL<br>
Master of Computer Science, Aug. 2026 – Expected May 2028

* Coursework: Distributed Systems, Database Systems, Generative/Agentic AI for KA, Generative AI

**University of Nottingham**, Nottingham, UK<br>
B.Sc. in Computer Science, Aug. 2022 – Jul. 2026

* GPA: 3.81/4.00, Rank: Top 2%
* Honors & Awards: Outstanding Graduate 2026 (Provincial Level), Provost's List 2026, Dean's List 2024

Work Experience
======
### Software Engineer Intern, Backend Dev
**Hefei Xinda Rui Technology**, Hefei, China · Jun. 2026 – Aug. 2026<br>
*Java, Spring Cloud, MyBatis-Plus, MySQL, RabbitMQ, WebSocket, Baidu AI OCR*

* Built ride sharing publisher modules with Spring Cloud, MyBatis-Plus, MySQL, enabling different user groups to find ride sharing matches deployed through AlibabaCloud with MVP initially designed for serving 20,000 active users
* Automated vehicle-document and route entry during driver onboarding with Baidu AI OCR and map APIs, extracting document fields and route details automatically and reducing per-vehicle entry time to 10s
* Implemented ride-request mechanism through RabbitMQ-based messaging featuring time-based expiration and rollback mechanism, automatically cancelling about 50 stale ride invitations per day without manual cleanup
* Built WebSocket-based client-messaging service which enables different user groups to coordinate trip details in real time, delivering in-app messages in under 100 ms at 100 concurrent users over persistent bidirectional connections
* Extended JUnit-based unit testing framework featuring Mockito to the new publisher module, attaining 90% coverage by mocking downstream services and database calls in isolated and repeatable unit tests for each publisher workflow

### Software Engineer Intern, Game Dev
**Veer VR**, Shenzhen, China · Jun. 2025 – Aug. 2025<br>
*Unity, C#, OpenXR, Addressables, CCD*

* Engineered VR golf mechanics in Unity/C#, covering club adjustment, ball physics, and procedural hole generation, so that every round is played on a freshly generated course layout with varied terrain and hole placement
* Diagnosed a production issue reported through user support tickets where high-speed VR golf shots bypassed collision detection, fixing it via Rigidbody MovePosition with CCD to ensure stable physics at any shot speed
* Built a Snap system with state machine workflow mechanism, serializing layouts to JSON and streaming via Addressables, so that saved layouts load on demand instead of all being bundled and loaded at startup
* Optimized VR rendering by profiling frame bottlenecks and reducing frame congestion during peak loads, maintaining frame rates across OpenXR-driven MR modes and preventing the stutter that triggers motion sickness
* Collaborated cross-functionally in Agile/Scrum sprints with designers and testers, iterating on gameplay from playtesting feedback and design reviews to refine game feel, difficulty, and controls before each sprint build

Projects
======
### Distributed Key-Value Store
*C++20, Linux, Raft, RPC, Protocol Buffers, Docker* · [GitHub](https://github.com/tracira/raft-kv-store)

* Implemented Raft in C++20 with leader election, log replication and quorum commit, routing reads and writes through the log to a skip list state machine over a custom RPC layer built on Protobuf, muduo and TCP
* Replicated log entries immediately in per-follower batches instead of waiting for heartbeats and made request handling asynchronous, boosting throughput 15x to 2,500 ops/s and cutting p99 latency from 154 ms to 8 ms at 16 concurrent clients
* Built a Docker test harness that crashes the leader of a 3-node cluster with kill -9, measuring a median failover of 375 ms over 20 trials and finding no stale reads in 5 runs under load

### TalentAgent: Semantic Job Matching Engine (in progress)
*Python, PostgreSQL/pgvector* · [GitHub](https://github.com/tracira/TalentAgent)

Built so far:

* Postgres/pgvector schema, data cleaning and import, skill extraction and embeddings
* Daily job sync from Greenhouse and Lever
* GitHub Actions against real Postgres and Redis

Planned:

* Matching API with skill-overlap re-ranking
* Redis cache, Kafka consumers, AWS Lambda
* EC2 deployment, Prometheus/Grafana

Technical Skills
======
* **Languages:** Java, Go, Python, C++, C#, JavaScript, SQL, HTML/CSS
* **Frameworks & APIs:** Spring Boot, Spring Cloud, MyBatis-Plus, FastAPI, Flask, React, gRPC, Protobuf, WebSocket
* **Databases & Messaging:** MySQL, PostgreSQL, Redis, MongoDB, Neo4j, Kafka, RabbitMQ
* **Cloud & DevOps:** AWS (EC2, S3, Lambda, EKS), GCP, Docker, Kubernetes, GitHub Actions, CI/CD, Git
* **Monitoring & Testing:** Prometheus, Grafana, k6, JUnit, pytest

Publications
======
Co-first author on both papers.

<ul>{% for post in site.publications reversed %}
  {% include archive-single-cv.html %}
{% endfor %}</ul>
