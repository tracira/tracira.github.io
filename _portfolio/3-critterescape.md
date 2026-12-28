---
title: "CritterEscape: A Multiplayer STEM Educational Game in AR"
collection: portfolio
category: xr-games
permalink: /portfolio/critterescape/
image: /images/projects/critterescape/cover.svg
excerpt: "A two-player escape-room game for STEM learning, rebuilt from VR into AR and studied in two co-first-author papers."
tech: [Unity, Meta SDK, Mirror, AR]
links:
  - label: Code
    url: https://github.com/tracira/CritterEscape
  - label: Video
    url: https://www.youtube.com/watch?v=QvU9e39YH6A
---

*Unity, Meta SDK, Mirror* · [Code on GitHub](https://github.com/tracira/CritterEscape) · [Full write-up](https://guoyueyangcheng.notion.site/Portfolio-of-Miss-Guoyueyang-Cheng-HCI-Game-Development-Projects-28cf5bf0f56e80208631fcb352438596#28cf5bf0f56e80dda3f4db9f8df827c8)

CritterEscape is a two-player escape-room game that aims to raise students' motivation to learn through social interaction: the only way out is to talk and solve STEM puzzles together. The project extends a VR game by senior students and was supervised by Dr. Boon Giin Lee and Dr. Matthew Pike. I redeveloped it from the ground up as an AR experience, moving from Unity's XR Interaction Toolkit to the Meta SDK and from Photon PUN2 to Mirror, which improved stability and lowered network latency.

{% include video-embed.html id="QvU9e39YH6A" title="Critter Escape video, early VR version" %}

*Video of the early VR version, which had five mini-games.*

{% include project-figure.html src="critterescape/layouts.jpg" caption="Room layouts in the VR (a) and AR (b) conditions. Each mini-game has its own room, sized to match the physical space." %}

## Three kinds of asymmetric collaboration

The mini-games double as the experimental tasks for comparing the VR and AR versions, and each one forces players to communicate in a different way.

1. **Animal identification (information asymmetry).** Each player turns a wheel to pick an animal, but holds the clues the other one needs. A shared three-heart health bar makes a wrong guess a joint risk, and hints keep frustration down.
2. **Potion brewing (positional asymmetry).** One player holds a floor trigger that keeps the chamber door open while the other goes in and solves three linear equations hidden behind a bookcase. The answers give the first player the recipe.
3. **Shape alignment (visual asymmetry).** Each player sees the pattern on only one end cube. Together they turn the four middle cubes until the picture lines up.

<div class="project-gallery">
{% include project-figure.html src="critterescape/minigame-animal.jpg" caption="Animal identification: (a) shared scene, (b, c) VR views, (d, e) AR views" %}
{% include project-figure.html src="critterescape/minigame-potion.jpg" caption="Potion brewing: (a) shared scene, (b, c) VR views, (d, e) AR views" %}
{% include project-figure.html src="critterescape/minigame-shapes.jpg" caption="Shape alignment: (a) shared scene, (b, c) VR views, (d, e) AR views" %}
</div>

{% include project-figure.html src="critterescape/cover.svg" alt="Illustration of two players in headsets sharing one room through spatial anchors and Mirror networking" caption="Illustration of how the two headsets stay in step, not a screenshot" %}

## Multiplayer networking

* A server manager built on Mirror's `NetworkDiscovery` and `NetworkManager`: hosting, a live list of servers on the local network and automatic reconnection
* Object position, rotation and scale serialized to JSON and synchronized to every client
* Commands and client RPCs for actions that must show up immediately, such as opening a jail door
* Exclusive interaction: only one player can hold an object at a time, while the others see it move

## A shared room through spatial anchors

Players place two Meta Spatial Anchors with a right-hand pinch. Their IDs are stored and reloaded at launch, and the game asks for new anchors if loading fails. Every headset aligns the scene to the same anchor-to-anchor vector, so virtual objects sit in the same place in the real room for both players.

{% include project-figure.html src="critterescape/anchors.jpg" caption="Placing anchors with a pinch gesture" %}

## Publications

* [Differential Effects of Virtual and Augmented Reality on Social Presence and Engagement](/publication/vr-ar-social-presence/) (IEEE VR 2026)
* [Understanding Asymmetric Collaboration in AR and VR Immersive Environments](/publication/asymmetric-collaboration/) (UIST Adjunct 2025)
