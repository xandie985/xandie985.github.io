---
title: FinGPT — Financial RAG Chatbot
tagline: Grounded 10-K financial report Q&A with chunking, reranking, RAGAS & LangSmith eval
summary: Builds a grounded retrieval knowledge base over Alphabet, Microsoft, and NVIDIA annual 10-K filings, benchmarking Unstructured.io, semantic chunking, query rewriting/expansion, reranking, prompt compression, NeMo Guardrails, RAGAS evaluation, and containerized AWS deployment.
category: Graph & RAG
year: "2025"
order: 3
featured: true
highlight: 10-K Grounded RAG + RAGAS
stack:
  - Python
  - LangChain
  - RAGAS
  - LangSmith
  - NeMo Guardrails
  - Docker
repoUrl: https://github.com/xandie985/RAGFinanceChatBot
demoUrl: https://huggingface.co/spaces/sxandie/RAGFinanceChatbot
extraLinks:
  - label: Experiment Report
    url: https://github.com/xandie985/RAGFinanceChatBot/blob/main/Experiment%20Report.md
  - label: LangSmith + Groq Evaluation Notebook
    url: https://github.com/xandie985/RAGFinanceChatBot/blob/main/notebooks/langsmith_groq_openaiembed.ipynb
---

## Overview

**FinGPT** (`RAGFinanceChatBot`) is a retrieval-grounded Q&A assistant designed to answer factual questions over dense corporate financial filings while minimizing hallucinations. The knowledge base ingests official annual reports from **Alphabet**, **Microsoft**, and **NVIDIA**.

## Retrieval Experiments & Grounding Pipeline

Iteratively evaluated in `Experiment Report.md` and dedicated ablation notebooks:

- **Ingestion & Chunking:** Compares Recursive Character Text Splitting against `Unstructured.io` layout-aware parsing and `SemanticChunker`.
- **Query Transformation & Precision:** Benchmarks **query rewriting**, **query expansion**, **reranking**, and **prompt compression** across financial metrics and reporting periods.
- **Evaluation, Safety & Ops:** Integrates **RAGAS** scoring, **LangSmith** tracing, **NVIDIA NeMo Guardrails**, **DVC** data/vector-store versioning backed by AWS S3, **Gradio** frontend + backend API server, **Docker Compose**, and **GitHub Actions** CI/CD across `gpt-4o-mini`, `LLaMA3-70B`, and `Mixtral-8x7B`.
