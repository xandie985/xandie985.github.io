---
title: OTFSAT — Shuttle FDIR Copilot
tagline: Space Shuttle fault-diagnosis copilot on a read-only Relate graph store
summary: Single-file 2.2 MB Relate graph (3,477 nodes, 6,172 relationships) parsed deterministically from NASA's Space Shuttle Malfunction Procedures (JSC-48027 Rev F) for cited alarm diagnosis, two-failure cascade what-ifs, CLI/MCP querying, and zero-install browser WASM exploration.
category: Graph & RAG
year: "2026"
order: 1
featured: true
highlight: NASA FDIR · Browser WASM + MCP
stack:
  - Python
  - Relate DB
  - Cypher
  - MCP
  - WebAssembly
  - JavaScript
repoUrl: https://github.com/xandie985/otfsat
demoUrl: https://xandie985.github.io/otfsat/
videoUrl: https://youtu.be/McRU1YieRc8
extraLinks:
  - label: LLM Arms Experiment Summary
    url: https://github.com/xandie985/otfsat/blob/main/experiments/llm-arms/SUMMARY.md
---

## Overview

**OTFSAT** turns NASA's flown Space Shuttle *Bus Loss* procedures (**JSC-48027, Rev F, 2004**) into a deterministic, auditable **Relate** graph database (`data/graphs/fdir-master.rl`, 2.2 MB). Given a flood of spacecraft alarms, an operator—or an AI agent connected over Relate's read-only MCP server—identifies which bus failure explains the symptoms, what to check next to disambiguate candidates, what equipment is lost, and what two failures cascade into together, with a NASA page citation on every claim.

## Architecture & Graph Model

- **Immutable Master + Disposable Copy:** The committed 2.2 MB `.rl` store is checksum-verified in `fdir-master.rl.manifest.json`. Experiments and what-if mutations run inside throw-away task copies (`otfsat.store.task_copy()`), guaranteeing the master stays untouched.
- **Schema (3,477 nodes · 6,172 relationships):** Models `:Bus`, `:Equipment`, `:Indication`, and `:Signal` connected via `POWERS`, `INDICATES`, `INDICATES_IF`, `FEEDS`, `SUPPLIES`, and `OF_SIGNAL`, with full-text BM25 indexes on signal names, indications, and equipment.
- **Key Capabilities:**
  - **Alarm Diagnosis:** Full-text `SEARCH` maps operator text to signals; multi-hop Cypher scores candidate buses (F1 coverage vs. table size) and surfaces distinguishing next checks.
  - **Real Flight & Cascade What-Ifs:** Includes the **STS-93** (1999 AC1 phase A short) preset, multi-hop `[:SUPPLIES*1..4]` and `SHORTEST` cascade paths (e.g., `MNA DA1 + MNB DA2`), and rolled-back transaction sandboxing for secondary fault diagnosis.
  - **Plan-Only Read Guard & MCP:** Uses `classify()` (`EXPLAIN`) to reject non-read Cypher queries before execution, exposing `read_cypher` and `get_schema` via `relate serve --mcp stdio --read-only`.

## Live Browser Demo

The **[GitHub Pages demo](https://xandie985.github.io/otfsat/)** loads the graph directly inside your browser via `@relate/relate-wasm@1.6.0` in a Web Worker—offering offline alarm diagnosis, interactive subgraph exploration, two-failure cascade simulation, and a read-only Cypher console with zero backend required.
