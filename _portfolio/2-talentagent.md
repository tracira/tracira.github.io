---
title: "TalentAgent: Semantic Job Matching Engine"
collection: portfolio
category: systems
permalink: /portfolio/talentagent/
image: /images/projects/talentagent/cover.svg
excerpt: "A semantic job matching engine: pgvector retrieval and skill-overlap re-ranking in a FastAPI service, with Redis caching and Kafka consumers."
tech: [Python, FastAPI, PostgreSQL, pgvector, Redis, Kafka]
links:
  - label: Code
    url: https://github.com/tracira/TalentAgent
---

*Python, FastAPI, PostgreSQL/pgvector, Redis, Kafka* · [Code on GitHub](https://github.com/tracira/TalentAgent)

{% include project-figure.html src="talentagent/cover.svg" alt="Job postings turned into embeddings and stored in pgvector" caption="Job postings are cleaned, embedded and stored in pgvector for similarity search." %}

## What I built

* Replaced low-relevance keyword matching with semantic retrieval over pgvector HNSW indexes and skill-overlap re-ranking in a FastAPI service, with top-10 matches returned over 20K job postings at 45 ms p95 latency under concurrent load
* Introduced a versioned Redis read-through cache with commit-safe invalidation against heavy repeat-query load on the vector index, for a throughput gain from 300 to 1,200 req/s in k6 load tests with repeated search traffic
* Decoupled notification and analytics work from the request path into Kafka consumers with AWS Lambda notification delivery and an event-ID idempotency ledger, with zero double-counted events in crash-and-redelivery tests
* Deployed the full stack on AWS EC2 via Docker Compose for production-like validation, with Prometheus/Grafana latency dashboards and GitHub Actions integration tests against real Postgres and Redis on every push
