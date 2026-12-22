---
title: "TalentAgent: Semantic Job Matching Engine"
collection: portfolio
category: systems
permalink: /portfolio/talentagent/
excerpt: "A semantic job matching engine, in progress. [Code on GitHub](https://github.com/tracira/TalentAgent)"
---

*Python, PostgreSQL/pgvector* · In progress · [Code on GitHub](https://github.com/tracira/TalentAgent)

## Built so far

* Postgres/pgvector schema, data cleaning and import, skill extraction and embeddings
* Daily job sync from Greenhouse and Lever
* GitHub Actions against real Postgres and Redis

## Planned

* Matching API with skill-overlap re-ranking
* Redis cache, Kafka consumers, AWS Lambda
* EC2 deployment, Prometheus/Grafana
