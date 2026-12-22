---
title: How our system fits together
id: 202612172203
type: method
tags:
  - type/method
created: 2026-12-18
modified: 2026-12-18
---

> [!summary] In short
> We only write notes. The tools turn them into this website on their own.

```mermaid
flowchart LR
  E["Editors<br/>Pranjal, Fabio, Nervo"] --> O["Obsidian<br/>We write notes"]
  O -->|sync| G["GitHub repo<br/>Shared folder with history"]
  G -->|build| Q["Quartz<br/>Turns notes into pages"]
  Q -->|go live| W["Website<br/>Read, search, follow links"]
  S["Pranjal's personal website"] --> W
```

- **Obsidian** is a free note app. Our notes are plain text files in the `content/` folder.
- **GitHub** keeps every version and lets three people share the same notes.
- **Quartz** is free and open source (MIT licence). It keeps the links, backlinks and graph from Obsidian.
- **GitHub Pages** puts the site online after every push.

Next: [[Your daily habit]]
