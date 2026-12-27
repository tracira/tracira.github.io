---
title: "TalentAgent: Semantic Job Matching Engine"
collection: portfolio
category: systems
permalink: /portfolio/talentagent/
image: /images/projects/talentagent/cover.svg
excerpt: "A semantic job matching engine: pgvector retrieval and skill-overlap re-ranking in a FastAPI service, with Redis caching, Kafka consumers and a Claude agent."
tech: [Python, FastAPI, LangGraph, Claude API, PostgreSQL, pgvector, Redis, Kafka]
links:
  - label: Code
    url: https://github.com/tracira/TalentAgent
---

*Python, FastAPI, LangGraph, Claude, PostgreSQL, Redis, Kafka* · [Code on GitHub](https://github.com/tracira/TalentAgent)

{% include project-figure.html src="talentagent/cover.svg" alt="Job postings turned into embeddings and stored in pgvector" caption="Job postings are cleaned, embedded and stored in pgvector for similarity search." %}

## What I built

* Replaced low-relevance keyword matching with semantic retrieval over pgvector HNSW indexes and skill-overlap re-ranking in a FastAPI service, with top-10 matches returned over 20K job postings at 10 ms p95 latency under concurrent load
* Built an LLM agent with Claude tool calling and LangGraph that searches jobs, updates the user’s profile and tracks applications, pausing for user approval before any change to guard against prompt injection
* Introduced a versioned Redis read-through cache with commit-safe invalidation against heavy repeat-query load on the vector index, for a throughput gain from 300 to 1,200 req/s in k6 load tests with repeated search traffic
* Decoupled notification and analytics work from the request path into Kafka consumers with an event-ID idempotency ledger, with zero double-counted events in crash-and-redelivery tests
* Deployed the full stack on AWS EC2 with Terraform and Docker Compose, monitored latency with Prometheus and Grafana, and ran GitHub Actions integration tests against real Postgres and Redis on every push
