---
title: "CritterEscape: A Multiplayer STEM Educational Game in AR"
collection: portfolio
category: xr-games
permalink: /portfolio/critterescape/
excerpt: "A two-player escape-room game for STEM learning, rebuilt from VR into AR and studied in two co-first-author papers. [Code on GitHub](https://github.com/tracira/CritterEscape)"
---

*Unity, Meta SDK, Mirror* · [Code on GitHub](https://github.com/tracira/CritterEscape) · [Video of the early VR version](https://www.youtube.com/watch?v=QvU9e39YH6A) · [Full write-up](https://guoyueyangcheng.notion.site/Portfolio-of-Miss-Guoyueyang-Cheng-HCI-Game-Development-Projects-28cf5bf0f56e80208631fcb352438596#28cf5bf0f56e80dda3f4db9f8df827c8)

Students work together to solve STEM puzzles and escape. The project extends earlier work by senior students and was supervised by Dr. Boon Giin Lee and Dr. Matthew Pike. I redeveloped it from the ground up as an AR experience, moving from Unity's XR Interaction Toolkit to the Meta SDK and from Photon PUN2 to Mirror, which improved stability and lowered network latency.

## Features

* Three mini-games, each built on a different kind of asymmetric interaction: information (animal identification), co-located position (potion brewing) and visual (shape alignment)
* Local-network multiplayer on Mirror: server discovery and reconnection, object state synchronization, RPCs and exclusive object interaction
* A shared room alignment across headsets using Meta Spatial Anchors

## Publications

* [Differential Effects of Virtual and Augmented Reality on Social Presence and Engagement](/publication/vr-ar-social-presence/) (IEEE VR 2026)
* [Understanding Asymmetric Collaboration in AR and VR Immersive Environments](/publication/asymmetric-collaboration/) (UIST Adjunct 2025)
