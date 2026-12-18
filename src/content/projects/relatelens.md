---
title: RelateLens
tagline: Grounded, self-repairing Text2Cypher for Relate embedded graph databases
summary: Schema-grounded Text2Cypher CLI and repair loop for Neo4j's embedded Relate (.rl) graph database—featuring closest-entity mismatch hints, two-phase COUNT {} bisection to explain empty query results, and OpenAI-compatible local/hosted LLM support.
category: Graph & RAG
year: "2026"
order: 4
featured: true
highlight: Self-Repairing Text2Cypher
stack:
  - Python
  - Relate DB
  - Cypher
  - llama.cpp
  - Ollama
  - vLLM
repoUrl: https://github.com/xandie985/relatelens
---

## Overview

**RelateLens** addresses the two most common failure modes when LLMs write Cypher against embedded **Relate** (`.rl`) graph stores: hallucinated entity names/schema labels and syntactically valid queries that silently return zero rows.

## Key Capabilities

- **Live Schema Grounding:** Introspects any `.rl` database file directly from disk to ground prompts in exact node labels, relationship types, and property keys.
- **Closest-Entity Diagnostics:** Flags misspelled entity filters (e.g., `'Micheal Jordan'`) and suggests closest existing values from the graph for deterministic self-repair.
- **Two-Phase `COUNT {}` Empty-Result Bisection:** Explains *why* a valid query returns zero rows by checking whether the graph pattern matches, each predicate matches independently, and the intersection collapses.
- **Model-Agnostic Backend:** Works with any OpenAI-compatible endpoint including **llama.cpp**, **Ollama**, **vLLM**, and hosted APIs.
