---
title: Writing in Overleaf
id: 202612202050
type: method
tags:
  - type/method
  - discipline/method
created: 2026-12-20
modified: 2026-12-20
---

> [!summary] In short
> Overleaf connects to this work through Git, not through a Claude connector. No Overleaf connector exists. The practical setup is a separate papers repository synced with Overleaf, kept apart from the Slipbox site repository.

## What is and is not possible

There is no Overleaf connector, so papers cannot be read or edited from a chat session. Checked December 2026.

What does exist is Overleaf's own Git integration. On Overleaf Cloud this is a premium feature, available when the project owner has a paid subscription. If a project's URL is `https://www.overleaf.com/project/1234567`, it clones with `git clone https://git.overleaf.com/1234567`. The exact clone command is shown in the project's own Integrations menu under Git. Authentication uses tokens rather than an account password.

Overleaf documents GitHub synchronisation as a separate feature alongside Git integration. We have not checked its requirements, so do not assume it works the same way.

## The setup to use

**Do not write papers in the Slipbox repository.** Three reasons. The Slipbox is public and papers under review usually should not be. Quartz builds every markdown file it finds, so draft papers would appear on the website. And LaTeX build artefacts would pollute a repository that is currently clean.

**Make a second repository for papers.** One repository, one folder per paper. Connect each Overleaf project to it through Git. Private until each paper is out.

**Move material between them deliberately, not automatically.** The Slipbox is the notes; the paper is the argument. A paper that is assembled by copying notes reads like assembled notes. What should move across is the reference entry and the figure, both of which already have identifiers here.

## What transfers cleanly

**References.** The Slipbox bibliography is in ACM numbered style with a source note on each entry. Those notes are the thing that makes a reference reusable, because they say what the source is and how we used it. Keeping a `.bib` file in the papers repository, with keys matching the R numbers here, means a citation in a paper can be traced back to the note that justified it.

**Figures.** Every figure carries an identifier, IS-F-001 onwards, recorded in [[Figures, tables and instruments]]. The SVGs live in the Slipbox and can be copied into a paper unchanged. Cite them by identifier in both places so a reader of the paper can find the version on the site, and vice versa.

**Verification status.** A claim marked reported only on this site does not go into a paper. [[Verification status]] is the gate.

## What to set up, in order

1. Create the papers repository, private.
2. Confirm the Overleaf subscription includes Git integration.
3. Create the first Overleaf project and clone it, to check the token flow works before there is anything to lose.
4. Export the bibliography from [[References]] into a `.bib` file with R-number keys.
5. Agree a folder convention: one folder per paper, named for venue and year.
6. Decide where the figures live. Copying is simpler than submoduling and does not break on Overleaf.

## Links

- [[Where we can publish]]
- [[How we choose where to publish]]
- [[References]]
- [[Figures, tables and instruments]]
