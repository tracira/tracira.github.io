---
title: "Black & White: A Two-Player Co-op Puzzle Game"
collection: portfolio
category: xr-games
more: true
permalink: /portfolio/black-and-white/
image: /images/projects/black-and-white/cover.jpg
excerpt: "A 2D two-player puzzle and survival game built in 14 days: fluid of your own color is safe, the other color hurts."
tech: [Unity 2D, WebGL, Co-op]
links:
  - label: Play online
    url: https://play.unity.com/en/games/5d7116f5-5be9-46e6-ab80-e2842f0c97d9/5paw5bu65pah5lu25as5
  - label: Video
    url: https://www.youtube.com/watch?v=DFW3TEqWztw
---

*Unity 2D, WebGL* · [Play online](https://play.unity.com/en/games/5d7116f5-5be9-46e6-ab80-e2842f0c97d9/5paw5bu65pah5lu25as5) · [Full write-up](https://guoyueyangcheng.notion.site/Portfolio-of-Miss-Guoyueyang-Cheng-HCI-Game-Development-Projects-28cf5bf0f56e80208631fcb352438596#28cf5bf0f56e80b8a366fa251c0020a6)

A cooperative puzzle game with a survival mode, inspired by *Deru - The Art of Cooperation*. A player passes safely through fluid of their own color but is harmed by the other. A team of four built it in 14 days (July 2024) at the National University of Singapore School of Computing summer workshop on 2D game development, supervised by Prof. Kelvin Sung.

I took part in all phases, focusing on the dual-hero system (movement, combat and collision detection), and helped with the fluid effects.

{% include video-embed.html id="DFW3TEqWztw" title="Black and White video" %}

## Fluid effects

The fluids follow splines (the Curvy Splines plugin plus custom scripts). Each stream is made of units with their own spline and sprites, so changing unit speeds and sprites reshapes the whole flow.

<div class="project-gallery">
{% include project-figure.html src="black-and-white/fluid-puzzle.jpg" caption="Fluid shapes in puzzle mode" %}
{% include project-figure.html src="black-and-white/fluid-survival.jpg" caption="Fluid shapes in survival mode" %}
</div>

## Puzzle mode

Two players have to reach their own goals without touching the other color, with levels that need more and more coordination.

<div class="project-gallery project-gallery--pairs">
{% include project-figure.html src="black-and-white/level-intro.jpg" caption="Intro level" %}
{% include project-figure.html src="black-and-white/level-1.jpg" caption="Level" %}
{% include project-figure.html src="black-and-white/level-2.jpg" caption="Level" %}
{% include project-figure.html src="black-and-white/level-3.jpg" caption="Level" %}
</div>

## Survival mode

Players dodge moving fluids and collect power-ups, competing to survive the longest.

<div class="project-gallery">
{% include project-figure.html src="black-and-white/survival-1.jpg" caption="Survival mode" %}
{% include project-figure.html src="black-and-white/survival-2.jpg" caption="Survival mode" %}
</div>
