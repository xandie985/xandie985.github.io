---
title: FinGPT — Financial RAG Chatbot
tagline: Grounded 10-K financial report Q&A with hybrid retrieval, reranking and RAGAS eval
summary: Builds a grounded retrieval knowledge base over Alphabet, Microsoft, and NVIDIA annual 10-K filings, benchmarking hybrid search, company routing and reranking, with page citations, figure checks, NeMo Guardrails, RAGAS evaluation, and Docker packaging.
category: Graph & RAG
year: "2025"
order: 3
featured: true
highlight: 10-K Grounded RAG + RAGAS
stack:
  - Python
  - BM25
  - Sentence Transformers
  - RAGAS
  - NeMo Guardrails
  - Gradio
  - Docker
repoUrl: https://github.com/xandie985/RAGFinanceChatBot
demoUrl: https://xandie985.github.io/RAGFinanceChatBot/
extraLinks:
  - label: Evaluation Report
    url: https://github.com/xandie985/RAGFinanceChatBot/blob/main/docs/EVALUATION.md
  - label: Architecture Notes
    url: https://github.com/xandie985/RAGFinanceChatBot/blob/main/docs/ARCHITECTURE.md
---

## Overview

**FinGPT** (`RAGFinanceChatBot`) is a retrieval-grounded Q&A assistant designed to answer factual questions over dense corporate financial filings while minimizing hallucinations. The knowledge base ingests official annual reports from **Alphabet**, **Microsoft**, and **NVIDIA**.

## Retrieval Experiments & Grounding Pipeline

Iteratively evaluated in the evaluation report on 82 questions with page-level evidence:

- **Ingestion & Chunking:** Page-aware chunks, each labelled with its company and year, so every answer cites its page.
- **Retrieval Precision:** Benchmarks **BM25 + dense search**, **company routing** and cross-encoder **reranking** against vector search alone.
- **Evaluation, Safety & Ops:** Integrates **RAGAS** scoring, **NVIDIA NeMo Guardrails**, a **Gradio** chat app, **Docker Compose**, and **GitHub Actions** CI, with any OpenAI-compatible model.

## Measured Results

- **Retrieval:** recall@5 rose from **0.59 to 0.93** on 41 held-out questions.
- **Answers:** **35 of 41** correct against 22 for the baseline (Qwen3.5-9B, run locally); all 10 unanswerable questions declined.
- **Catching wrong answers:** the in-code figure check caught none of 7; a second reading by Claude Sonnet 5.6 caught **6 of 7** with no false alarms in 59.
- **Limits:** the test questions were written with a language model and are not yet checked by a person, and the sample is small.
