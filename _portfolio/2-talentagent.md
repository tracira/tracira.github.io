---
title: "TalentAgent: Semantic Job Matching Engine"
collection: portfolio
category: systems
permalink: /portfolio/talentagent/
image: /images/projects/talentagent/cover.svg
excerpt: "A semantic job matching engine, in progress: daily job sync, skill extraction and embeddings on Postgres/pgvector."
tech: [Python, PostgreSQL, pgvector, In progress]
links:
  - label: Code
    url: https://github.com/tracira/TalentAgent
---

*Python, PostgreSQL/pgvector* · In progress · [Code on GitHub](https://github.com/tracira/TalentAgent)

{% include project-figure.html src="talentagent/cover.svg" alt="Job postings turned into embeddings and stored in pgvector" caption="The part built so far: job postings are cleaned, embedded and stored for similarity search." %}

## Built so far

* Postgres/pgvector schema, data cleaning and import, skill extraction and embeddings
* Daily job sync from Greenhouse and Lever
* GitHub Actions against real Postgres and Redis

## Planned

* Matching API with skill-overlap re-ranking
* Redis cache, Kafka consumers, AWS Lambda
* EC2 deployment, Prometheus/Grafana
