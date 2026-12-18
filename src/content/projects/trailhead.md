---
title: Trailhead
tagline: Offline-first tactical trail computer & edge AI navigation assistant
summary: Parses GPX tracks, smooths noisy elevation profiles, serves interactive offline maps, and runs local Gemma-4 inference plus Whisper speech-to-text for zero-connectivity wilderness navigation and post-trek journaling.
category: Edge & Offline AI
year: "2026"
order: 7
featured: true
highlight: Offline Gemma-4 + Whisper ASR
stack:
  - Python
  - Gemma-4 GGUF
  - llama.cpp
  - Whisper ASR
  - Gradio
  - SQLite
repoUrl: https://github.com/xandie985/TrailHead
---

## Overview

> "Plan online at basecamp, trek offline on the trail."

**Trailhead** is a mobile-friendly, offline-first backcountry computer designed to stay reliable once cellular reception disappears. At basecamp, hikers ingest GPX routes and map tiles; on the trail, deterministic physics calculations pair with in-process local AI models so route telemetry, checkpoint briefings, first-aid RAG lookup, and voice journaling work completely off the grid.

## System Design

- **Deterministic Telemetry Engine:** Fetches missing altitudes via batch Open-Meteo lookups at basecamp, applies a 5-point moving average filter with a `2.0m` threshold delta to eliminate GPS vertical drift, and computes conservative trail ETAs using Naismith's Rule.
- **In-Process AI Navigation Layer:** Loads quantized **Gemma-4 GGUF** models via `llama.cpp` for contextual checkpoint briefings and offline RAG first-aid guidance.
- **Offline Voice Journaling:** Captures spoken observations through **whisper.cpp ASR** (with a `transformers` fallback on Hugging Face Spaces), persisting checkpoints, trail amenities, and GPS-snapped progress in **SQLite** to generate shareable post-trek reports.

## Deployment Targets

- **Desktop & Hugging Face Spaces:** Runs out of the box on Python 3.11 + Gradio 5 with automatic runtime model caching.
- **Android via Termux:** Documented setup for portable offline execution directly on an Android handset over `127.0.0.1:7860`.
