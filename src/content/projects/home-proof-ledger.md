---
title: Home Proof Ledger
tagline: Local-first AI NAS Skill for append-only household inventory & insurance claim packs
summary: Multi-agent Skill turning folders of photos, receipts, and warranty papers into an auditable plain-text proof ledger and evidence-backed insurance claim packs, validated via a scripted NAS, fault injection, and 19 scored local Qwen3.8-27B runs.
category: Agents & LLMs
year: "2026"
order: 5
featured: true
highlight: Local-First AI NAS Skill · 19 Eval Runs
stack:
  - Python
  - Multi-Agent Skills
  - Qwen3
  - Fault Injection
  - LLM Evaluation
  - HTML
repoUrl: https://github.com/xandie985/home-proof-ledger
demoUrl: https://xandie985.github.io/home-proof-ledger/docs/how-it-works.html
extraLinks:
  - label: Interactive Run Console
    url: https://xandie985.github.io/home-proof-ledger/tests/rehearsal/local-runs/ledger-console.html
---

## Overview

**Home Proof Ledger** is an independent agent Skill built around UGREEN's UGOS AI NAS Skill and expert-orchestration format (tested locally against a scripted NAS with synthetic data, never on a physical device). It turns household photos, receipts, and warranty PDFs into an append-only ledger so insurance claim packs only total what verified evidence supports—and explicitly flag checksum drift, missing proofs, and conflicting OCR readings.

## Orchestration & Test Harness

- **Parent + Specialist Agents:** A parent planner delegates read-only inspection and append-only binder updates across `file-agent` (list, hash, append), `photo-agent` (OCR & visual check), `document-agent` (receipts & invoices), and `knowledge-agent` (output generation) with preview-and-confirm checkpoints.
- **Fault-Injection & Scoring:** Ships a reproducible local test harness injecting changed receipts, missing manuals, and conflicting totals, recording **19 scored runs** with **Qwen3.8-27B** viewable in the interactive [run console](https://xandie985.github.io/home-proof-ledger/tests/rehearsal/local-runs/ledger-console.html).
