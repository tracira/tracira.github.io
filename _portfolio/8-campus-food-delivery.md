---
title: "Campus Food Delivery System"
collection: portfolio
category: systems
more: true
permalink: /portfolio/campus-food-delivery/
image: /images/projects/food-delivery/cover.svg
excerpt: "A campus food delivery system with a separate front end and back end, built solo."
tech: [Java, Spring Boot, MySQL, Redis]
---

*Java, Spring Boot, MyBatis-Plus, MySQL, Redis, Alibaba Cloud SMS* · Mar. – Jul. 2024 · Individual full-stack project

{% include project-figure.html src="food-delivery/cover.svg" alt="Illustration of a food order going from the web app through the service, cache and databases to a courier" caption="Illustration of the architecture" %}

A campus food delivery system with a separate front end and back end, covering user registration and login, merchant management, product management and order management.

## What I worked on

* Built the back end with Spring Boot, MyBatis-Plus and MySQL, with read-write splitting over primary-replica replication
* Used Redis to check verification codes and to cache product data for faster responses
* Added SMS login through Alibaba Cloud SMS
