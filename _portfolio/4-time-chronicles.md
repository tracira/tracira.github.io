---
title: "The Time Chronicles: Paradox Quests"
collection: portfolio
category: xr-games
permalink: /portfolio/time-chronicles/
image: /images/projects/time-chronicles/cover.svg
excerpt: "A mixed reality educational treasure hunt with an LLM-based virtual agent you can talk to. Team lead of five."
tech: [Unity, Meta SDK, LLM agent, Flask]
links:
  - label: Video
    url: https://www.youtube.com/watch?v=sBAbaUGdr6E
---

*Unity, Meta SDK, Python Flask, Ollama, Whisper* · [Full write-up](https://guoyueyangcheng.notion.site/Portfolio-of-Miss-Guoyueyang-Cheng-HCI-Game-Development-Projects-28cf5bf0f56e80208631fcb352438596#28cf5bf0f56e80e88441e53996d04e13)

A mixed reality treasure hunt designed to train cognitive skills through a story. You play Dr. Zhou, whose lab accident has scattered the Energy Cells that keep time stable. With Xiaoge, a time guardian, you solve puzzles across historical eras to get them back. The game is set on the first floor of the Innovation and Enterprise Building at the University of Nottingham Ningbo China.

It was a software engineering group project supervised by Dr. Boon Giin Lee. I led the team of five through bidding, design, implementation and presentation, and contributed over 65% of the code, mainly the MR interactions, the mini-games and the virtual agent.

{% include project-figure.html src="time-chronicles/cover.svg" alt="Illustration of a mixed reality headset with the six puzzles floating around it" caption="Illustration of the headset and the six puzzles, not screenshots" %}

{% include video-embed.html id="sBAbaUGdr6E" title="The Time Chronicles video" %}

{% include project-figure.html src="time-chronicles/overview.jpg" caption="The Library hub and the five mini-games" %}

## Puzzles

| Puzzle | Task | Skills trained |
|---|---|---|
| Library | Find the right book, work out a year and send the Energy Cell into the time machine | Memory, time management |
| Mini-game 1 | Assemble a dinosaur skeleton | Spatial reasoning, attention |
| Mini-game 2 | Decipher a musical puzzle hidden in a piano | Auditory processing, patterns |
| Mini-game 3 | Rotate planes to free the last Energy Cell | Logic, precision |
| Mini-game X (optional) | Find clues and open a combination lock | Problem solving, logic |
| Mini-game Y (optional) | Restore paintings using colored glasses | Visual perception, color |

Completing the two hidden games gives the player a Sinan compass that helps in mini-game 3.

{% include project-figure.html src="time-chronicles/game-flow.png" caption="How the puzzles connect: C is an Energy Cell, numbers are historical years" %}

The music puzzle reads a score written as text: digits 1 to 7 are notes, and `+`, `-`, `^` and `v` shift the pitch.

{% include project-figure.html src="time-chronicles/melody-parser.png" caption="State machine of the melody parser" %}

## A virtual agent you can talk to

Xiaoge walks alongside the player using Unity NavMesh and answers out loud. The headset records speech and sends it to a Flask backend, where Whisper transcribes it, a model served by Ollama (llama3.1 or qwen2.5) replies, and text-to-speech turns the reply into audio for Unity to play. Recordings have a fixed length, so FFmpeg trims the silence to reduce transcription errors.

<div class="project-gallery">
{% include project-figure.html src="time-chronicles/agent.jpg" caption="Xiaoge, the guardian of time" %}
{% include project-figure.html src="time-chronicles/agent-dataflow.png" caption="Data flow between the headset and the backend" %}
</div>

## Mixed reality interaction

Built with the Meta SDK: hand grab and poke, passthrough, occlusion, and controller vibration on a wrong answer.

<div class="project-gallery">
{% include project-figure.html src="time-chronicles/poke.jpg" caption="Poke" %}
{% include project-figure.html src="time-chronicles/grab.jpg" caption="Hand grab" %}
{% include project-figure.html src="time-chronicles/passthrough.jpg" caption="A scene rendered in passthrough" %}
</div>
