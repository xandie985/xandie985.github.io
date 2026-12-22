---
title: CalibGraph
tagline: Atlassian app that finds the Confluence pages and Jira tasks a spec change affects
summary: Traces links up to four steps from a changed spec to flag stale Confluence pages and Jira tasks, including ones that never name it. Fixed rules set each status, people approve AI-drafted fixes, and a Jira release gate blocks work with open checks.
category: Graph & RAG
year: "2026"
order: 0
featured: true
highlight: Atlassian Forge · Change Impact Tracing
stack:
  - JavaScript
  - Atlassian Forge
  - Jira
  - Confluence
  - Teamwork Graph
repoUrl: https://github.com/xandie985/calibgraph
demoUrl: https://xandie985.github.io/calibgraph/
videoUrl: https://youtu.be/Os4taudDGyg
extraLinks:
  - label: Devpost Submission (Codegeist 2026)
    url: https://devpost.com/software/calibgraph
---

## Overview

A battery spec moves a limit from 55 °C to 52 °C, but an assembly procedure two links away still says 55 °C. It never names the spec, so search can't find it. **CalibGraph** follows the links from the changed spec and shows each affected item, the path that reached it, and who owns it.

## How It Works

1. **Read the links:** From Atlassian's Teamwork Graph first, then from the pages themselves.
2. **Turn them around:** Documents link up to what they depend on, while the app needs what depends on the spec.
3. **Search outward:** Breadth-first from the spec, up to four links away, with loop handling.
4. **Apply fixed rules:** Which revision does the page name, and is the old value still there, even in another unit?
5. **A person decides:** Each decision is tied to one revision, so the next change reopens the question.

## Design Choices

- **AI never sets a status:** It only offers a second opinion or a one-sentence draft fix, both checked by code.
- **Errors block the release:** If the release gate can't read what it needs, it says so and stops.
- **No graph database or own servers:** Plain JavaScript maps, running on Atlassian Forge.

## Results & Limits

- In a simulated test (three scenarios, 24 items, written with indirect links on purpose), it found **12 of 12** affected items, against 4 for keyword search and 3 for direct links only.
- On NASA's correction of NASA-STD-8739.4A, it pointed to **2 of 3** changed chapters and also listed seven that NASA didn't change.
- It only traces dependencies that are linked in Confluence and Jira, and has not yet been used by an engineering team.

The **[live demo](https://xandie985.github.io/calibgraph/)** runs the app's rule files in the browser on made-up data.
