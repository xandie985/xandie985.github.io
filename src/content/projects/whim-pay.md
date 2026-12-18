---
title: WhimPay
tagline: Autonomous purchasing agent with a deterministic spend firewall & tamper-evident ledger
summary: Mandate-bound purchasing agent that discovers retail products via Channel3, negotiates bounded multi-turn quotes, enforces a sub-millisecond deterministic spend firewall with zero LLM in the money path, settles via PayPal Orders v2 & live Disputes, and streams decisions into an embedded 7-page AG Studio Command Center.
category: Agents & LLMs
year: "2026"
order: 2
featured: true
highlight: Deterministic Spend Firewall · 198 Tests
stack:
  - Python
  - FastAPI
  - React 19
  - PayPal Orders v2
  - AG Studio
  - Docker
repoUrl: https://github.com/xandie985/whim-pay
demoUrl: https://whim-pay.onrender.com
videoUrl: https://youtu.be/ZTwUr-tHtiE
extraLinks:
  - label: WhimPay Project Page
    url: https://xandie985.github.io/whim-pay/
  - label: Earlier Build (PactGuard AI)
    url: https://pactguard-ai.onrender.com
---

## Overview

**WhimPay** (*agents buying at our whim*) is built around a strict financial safety principle: an autonomous agent must never be able to talk its way past a spend mandate. Every decision across the **10-stage commerce loop** carries a cryptographic lineage ID anchored to the user's mandate and is sealed inside an append-only, hash-chained SQLite ledger.

**Delegate → Discover → Negotiate → Govern → Settle & seal → Verify → Reconcile → Pay out → Defend → Learn**

## Core Engineering & Safety Controls

- **Ask Before Buying & Bounded Negotiation:** Before purchasing, the agent derives clarifying requirements from Channel3 retail specs (treating missing attributes as unconfirmed, never yes) and negotiates over three schema-gated turns committing at most one seller.
- **Deterministic Firewall (p50 0.03 ms):** Routes every purchase to `AUTO_SETTLE`, `HUMAN_APPROVAL`, or `BLOCKED` across warrant, reversibility, baseline price, budget, and requirement-fit factors—with **no LLM in the payment path**.
- **PayPal Settlement, Reconciliation & Disputes:** Uses lineage-derived `PayPal-Request-Id` idempotency keys for Orders v2, raw-body webhook verification, HMAC gate tokens requiring `VERIFIED` delivery and `RECONCILED` invoice checks before payout, and a live Resolution Center Dispute Desk verified against PayPal Sandbox disputes.
- **AG Studio Command Center:** Seven-page interactive analytics interface joining agent ledger captures (`capture_id`) to PayPal Transaction Search and balances, paired with live SSE feeds and mandate v1 → v2 diffs.

## Evaluation Suites (198 Tests)

- **Firewall (55 scenarios):** Zero unsafe auto-settles on over-budget, over-cap, non-refundable, off-allowlist, or direct injection cases (`0.03 ms` p50).
- **Negotiation (20 seeded runs):** All 19 injected misbehaving sellers dropped by schema gate; zero double-commits.
- **Idempotency & Fitness:** Exactly 1 real side effect across 10 retries per operation; ask-before-buying (`s02_clarify.py`) passes **15/15** hidden-requirement episodes (vs. 0/15 baseline).
