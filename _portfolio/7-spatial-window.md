---
title: "Spatial Virtual Window (Internship Demo at Veer VR)"
collection: portfolio
category: internship
permalink: /portfolio/spatial-window/
image: /images/projects/spatial-window/cover.svg
excerpt: "A mixed reality demo: draw a window on a real wall or floor and look into another 3D world through it."
tech: [Unity, AR Plane Manager, MR]
links:
  - label: Reference video
    url: https://www.youtube.com/watch?v=BXLRprBFfNo
---

*Unity, AR Plane Manager* · Internship demo, 2025 · Veer VR, Shenzhen

{% include project-figure.html src="spatial-window/cover.svg" alt="Illustration of virtual windows on a wall and floor, beside diagrams of resizing, scene switching and stencil masking" caption="Illustration, not a screenshot" %}

A spatially aware virtual window system built during my game development internship.

## Reference videos

Footage of the demo itself is confidential. These tutorials by other creators show a similar portal effect. They are not my work. My demo could also switch between virtual scenes and place the window on both floors and walls.

{% include video-embed.html id="BXLRprBFfNo" title="Reference: Portal effect tutorial by Valem Tutorials" %}

*Video by Valem Tutorials.*

{% include video-embed.html id="r9U0EcQLnac" start="321" title="Reference: Mixed reality portal tutorial by immersive insiders" %}

*Video by immersive insiders.*

## What it does

* Define and resize virtual windows on real surfaces such as walls and floors, by raycasting from the hand controllers
* Show 3D virtual scenes inside each window and switch between them
* Use stencil masks so the windows look like part of the real room
