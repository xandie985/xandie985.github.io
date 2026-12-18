---
title: Kisan-Sathi (किसान साथी)
tagline: Zero-connectivity mobile agricultural assistant & digital farm ledger
summary: Built for small-scale farmers in low-connectivity rural regions — delivers localized crop calendars, pest guidance, and a voice/text expenditure ledger powered on-device by quantized Gemma 4 E2B.
category: Edge & Offline AI
year: "2026"
order: 8
featured: true
highlight: On-Device Gemma 4 E2B
stack:
  - Python
  - Gemma 4 E2B (Q4_K_M)
  - llama-cpp-python
  - Gradio
  - Docker
  - Termux
repoUrl: https://github.com/xandie985/Kisan-Sathi
demoUrl: https://huggingface.co/spaces/build-small-hackathon/kisan-sathi
extraLinks:
  - label: Medium Story — 500 Million Farmers, One Fragile Phone Line
    url: https://medium.com/@sandeepkumar998855/when-the-helpline-gave-up-on-indian-farmers-328760aeeada
---

## Overview

**Kisan-Sathi** (किसान साथी) targets the practical reality of farmers working in fields without reliable mobile internet. Cloud-hosted chatbots fail precisely when guidance is needed in the field; Kisan-Sathi keeps inference, crop calendars, emergency fallbacks, and bookkeeping completely local on the farmer's smartphone.

## Problem & Target Workflow

Designed around real small-scale cultivation workflows (such as wheat and potato farming in rural Uttar Pradesh, India):

- **Localized Crop Calendars & Pest Guidance:** Practical assistance for fertilizer timing and early identification of crop threats such as potato late blight.
- **Voice & Text Digital Financial Ledger:** Lightweight tracking of farm inputs, expenses, and crop sales without cloud sync requirements.
- **Airplane-Mode Verification:** Engineered to run inside a local Termux server on Android and remain fully functional with cellular connectivity turned off.

## Edge Runtime & Optimization

- **Model Choice:** `Gemma 4 E2B` (2.3B effective parameters / 5.1B total) quantized to **Q4_K_M GGUF** (~2.9 GB RAM footprint).
- **Runtime Abstraction (`src/llm.py`):** In-process `llama-cpp-python` execution alongside a lightweight simulator mode for rapid UI/UX iteration, plus tuned context window (`n_ctx`) and Android shared-library troubleshooting for Termux deployments.
