---
title: "VR/MR Mini Golf (Internship at Veer VR)"
collection: portfolio
category: internship
permalink: /portfolio/vr-golf/
image: /images/projects/vr-golf/cover.svg
excerpt: "A golf game that switches between VR and mixed reality, where players can build their own tracks."
tech: [Unity, C#, OpenXR, Addressables]
---

*Unity, C#, OpenXR, Addressables, CCD* · Jun. – Aug. 2025 · Veer VR, Shenzhen

{% include project-figure.html src="vr-golf/cover.svg" alt="Illustration of a mini golf track laid out in a room" caption="Illustration, not a screenshot" %}

A mini golf game switchable between VR and MR, with mechanics similar to Walkabout Mini Golf VR, developed during my game development internship.

## Modes

* **Sandbox mode:** build custom tracks from track pieces and modules. In the editor objects can float or snap to surfaces; in play mode everything has gravity and physics.
* **Level mode:** predefined tracks for standard play

## What I worked on

* Golf mechanics in Unity/C#: club adjustment, ball physics and procedural hole generation
* Fixed a production issue where high-speed shots got past collision detection, using Rigidbody `MovePosition` with continuous collision detection
* A snap system driven by a state machine, saving layouts as JSON and streaming them with Addressables so they load on demand
* Profiled frame bottlenecks and reduced frame congestion at peak load in the MR modes
* Iterated on game feel, difficulty and controls with designers and testers in Agile sprints

## Reference video

Footage of the project itself is confidential. This review of Walkabout Mini Golf, a commercial game by another studio, shows the kind of experience it is similar to. It is not my work.

{% include video-embed.html id="kdhcdAkITI4" start="330" title="Reference: Walkabout Mini Golf review by VoodooDE VR" %}

*Video by VoodooDE VR.*
