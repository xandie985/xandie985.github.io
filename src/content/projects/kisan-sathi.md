---
title: Kisan-Sathi (किसान साथी)
tagline: Offline farming assistant for wheat and potato growers, in Hindi, Hinglish and English
summary: Answers farming questions from 35 guides based on official sources, using Gemma 4 E2B running on the device. Recognises emergencies and shows helplines, keeps a farm ledger and crop calendar, and remembers the farmer's own fields. No account and no cloud.
category: Edge & Offline AI
year: "2026"
order: 8
featured: true
highlight: On-Device Gemma 4 E2B
stack:
  - Python
  - Gemma 4 E2B (Q4_K_M)
  - llama-cpp-python
  - whisper.cpp
  - BM25
  - FastAPI
  - Docker
repoUrl: https://github.com/xandie985/Kisan-Sathi
demoUrl: https://huggingface.co/spaces/sxandie/kisan-sathi
extraLinks:
  - label: Project page
    url: https://xandie985.github.io/Kisan-Sathi/
  - label: Evaluation
    url: https://github.com/xandie985/Kisan-Sathi/blob/main/docs/EVALUATION.md
  - label: Medium Story — 500 Million Farmers, One Fragile Phone Line
    url: https://medium.com/@sandeepkumar998855/when-the-helpline-gave-up-on-indian-farmers-328760aeeada
---

## Overview

Farmers ask in Hindi, Hinglish or English, and answers come from sourced guides written up by a small language model on the device, with no network needed after setup. Built for a hackathon in June 2026, where the first version ran on a Pixel phone, then tested and rebuilt in December 2026. The online demo runs on a small free server, so it is slower than a laptop.

## How It Works

- **One spelling for every script:** गेहूं, gehu and gehun become the same search key.
- **Safety first:** rules and then the model look for emergencies, which get fixed helpline and first-aid text.
- **The model chooses, it does not invent:** safety labels and guide choice use constrained decoding.
- **Sums are done in code:** seed and fertiliser amounts, ledger totals and watering dates.
- **My farm:** fields and a watering log stay on the device, and are saved only after the farmer says yes.

## Measured Results

| Test | June 2026 | Now |
|---|---|---|
| Emergencies recognised (70 messages) | 10% | 100% (95% CI 95-100) |
| False alarms (70 ordinary questions) | 7% | 3% |
| Question matched to the right guide (112) | not comparable | 87% |
| Unrelated question refused (38) | 61% | 87% |

## Limits

The test messages were written by a language model, not collected from farmers, so real use will be harder. It has not been trialled with farmers or reviewed by an agronomist, speed and accuracy on a phone are not measured, and Hindi speech recognition is poor.
