---
title: PickPecker
tagline: Chrome extension that saves selected parts of any web page as a clean PDF
summary: "Peck, pick, PDF: click or box-select DOM blocks across web pages (including Shadow DOM, KaTeX/MathML math, Plotly charts, and iframes), edit and reorder blocks in a dedicated tab, remember per-site selectors, and export crisp split-safe PDFs."
category: Tools & Resources
year: "2026"
order: 6
featured: true
highlight: Chrome Extension · Clean Web-to-PDF
stack:
  - JavaScript
  - Chrome Extensions (MV3)
  - HTML / CSS
  - PDF Rendering
  - Python
repoUrl: https://github.com/xandie985/pickpecker
demoUrl: https://xandie985.github.io/pickpecker/
---

## Overview

**PickPecker** solves noisy browser print-to-PDF exports. Click the toolbar icon to pick only the sections you want from a page, refine them in a clean block editor, and export a compact, properly paginated PDF directly into your chosen Downloads subfolder.

## Two-Step Workflow

1. **Pick:** Draggable picker panel supporting click-to-toggle, drag-box multi-select, nested exclusion/re-inclusion, keyboard expansion (`Up`/`Down`/`Esc`), **Auto** main-content detection, iframe switching (e.g., Hugging Face Spaces / Gradio apps), and **Remember for this site** selector persistence.
2. **Edit & Export:** Adjust margins, paper size, orientation, reorder/split/edit/delete blocks with Undo, insert heading page breaks, collapse empty lines, and automatically split very large PDFs (>40 MB configurable) into sequential parts while preserving Shadow DOM content, MathML/KaTeX formulas, Plotly layered charts, and embedded frames.
