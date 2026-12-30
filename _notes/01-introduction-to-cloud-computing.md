---
title: "Introduction to Cloud Computing"
collection: notes
topic: "Distributed Systems"
permalink: /notes/introduction-to-cloud-computing/
excerpt: "What makes a system a cloud, and the service models from HaaS to FaaS."
---

{% raw %}
Cloud = Lots of storage + compute cycles nearby

**Four Features**

<ul>

<li>

Massive scale：single companies run tens of thousands to millions of machines.

</li>

<li>

On-demand access

</li>

<li>

Data-intensive Nature: data has grown from MBs to TBs and PBs. The focus shifts from computation to data, so the most important resource metric is I/O

</li>

<li>

New Cloud Programming Paradigms

</li>

</ul>

| Type | What you get | Examples |
| --- | --- | --- |
| HaaS (Hardware as a Service) | Barebones hardware to use as you wish; carries security risks | Your own cluster |
| IaaS (Infrastructure as a Service) | Flexible compute and storage, via virtualization or containers; often said to subsume HaaS | AWS EC2/S3, Azure, Google Cloud, OpenStack |
| PaaS (Platform as a Service) | Infrastructure plus a tightly coupled software platform | Google AppEngine |
| SaaS (Software as a Service) | Software services when you need them; often said to subsume SOA | Google Docs, Office 365 |
| FaaS (Function as a Service) | Run individual functions | AWS Lambda, Azure Function |
{% endraw %}
