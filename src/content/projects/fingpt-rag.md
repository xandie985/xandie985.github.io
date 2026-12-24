---
title: Financial Reports RAG (FinGPT)
tagline: Cited answers from annual reports, with a measured evaluation and checks on its own figures
summary: Question answering over the 2023 annual reports of Alphabet, Microsoft and NVIDIA. Hybrid search, company routing and reranking raised recall@5 from 0.59 to 0.93, and correct answers from 22 to 35 of 41 test questions. Evaluated with RAGAS, with optional NeMo Guardrails and a second model that rereads each figure.
category: Graph & RAG
year: "2025"
order: 3
featured: true
highlight: Recall@5 0.59 → 0.93
stack:
  - Python
  - BM25
  - Sentence Transformers
  - RAGAS
  - NeMo Guardrails
  - Gradio
  - Docker
  - GitHub Actions
repoUrl: https://github.com/xandie985/RAGFinanceChatBot
demoUrl: https://xandie985.github.io/RAGFinanceChatBot/
extraLinks:
  - label: Evaluation
    url: https://github.com/xandie985/RAGFinanceChatBot/blob/main/docs/EVALUATION.md
  - label: Architecture
    url: https://github.com/xandie985/RAGFinanceChatBot/blob/main/docs/ARCHITECTURE.md
  - label: Research notes
    url: https://github.com/xandie985/RAGFinanceChatBot/blob/main/docs/RESEARCH.md
---

## Overview

Ask a question about 351 pages of annual reports and get a short answer that cites the exact page. If the reports do not hold the answer, it says so. The project page searches the reports in your browser; written answers need the full app and a language model.

## Retrieval

- **Company routing:** a question naming two companies becomes two searches.
- **Hybrid search:** BM25 for exact terms and figures, embeddings for different wording, merged by rank.
- **Reranking:** a cross-encoder reads the 30 best passages and keeps five.

## Measured Results

- **Retrieval:** recall@5 rose from 0.59 with vector search alone to 0.93 on 41 held-out questions.
- **Answers:** 35 of 41 correct, against 22 of 41 for the baseline, with Qwen3.5-9B on a laptop. All 10 unanswerable questions were declined.
- **Catching wrong answers:** the in-code figure check caught none of 7. A second reading by Claude Sonnet 5.6 caught 6 with no false alarms in 59. The answering model rereading itself caught only 2.
- **RAGAS:** faithfulness, judged by Claude Opus 5.6, caught 6 of 7 with 1 false alarm.
- **Guardrails:** on unseen messages the input filter blocked 19 of 19 attacks and none of 108 genuine questions, but only 2 of 8 off-topic requests.

## Limits

The test questions were written with a language model and are not yet checked by a person, the sample is small, and each company has a single year of data.
