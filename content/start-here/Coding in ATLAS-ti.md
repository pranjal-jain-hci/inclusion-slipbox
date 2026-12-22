---
title: Coding in ATLAS.ti
id: 202612202030
type: method
tags:
  - type/method
  - discipline/method
created: 2026-12-20
modified: 2026-12-20
---

> [!summary] In short
> How the three of us use ATLAS.ti for reflexive thematic analysis with an abductive step. The method is in [[How we analyse]]. This page is the mechanics. One instruction matters more than the rest: do not use the inter-coder agreement tool.

## Before anything else: the tool we will not use

ATLAS.ti has an Inter-Coder Agreement function under Team Tools. We are not using it.

This is a deliberate choice, not an oversight, and it is written at the top of this page because the software will put the option in front of you and it looks like the responsible thing to click. Braun and Clarke's reflexive thematic analysis does not use reliability coefficients [[References#r36|36]], and our reasoning is in [[How we analyse]].

If you find yourself running it to check whether you are coding properly, the thing to do is talk to the other two, not compute a number.

## Project setup

**One project, three coders, merged.** ATLAS.ti handles teams by project merge rather than live shared editing. Each person works in their own copy and the copies are merged.

Steps, in order:

1. Pranjal creates the project and adds the documents. Transcripts as text, sort photographs as images, field notes as text.
2. Set up document groups before coding. One group per site, one per session, one per method, so filters work later.
3. Export the project and send a copy to each coder.
4. Each person codes independently, with no discussion. This is the part that makes the three readings real.
5. Merge the three projects. Clean up redundant codings after merging.
6. Compare in the merged project. Coder icons appear in the margin, so you can see who coded what.

Agree the merge date before anyone starts. The merge is the meeting.

## Naming conventions

Agree these before coding or the merge produces three parallel codebooks.

**Code names are claims or actions, not topics.** "Avoids asking family for help" rather than "Family". A topic label tells you what the quotation is about. A claim tells you what it says.

**Prefix by data type.** Use `talk:`, `sort:` and `added:` so the three kinds of data stay separable in the co-occurrence tables. The sorts and the talk are different evidence and should not silently merge.

**No MDLS category names as codes.** Using the published categories as codes imports the answer into the question. If participants reproduce an MDLS category, that is a finding and gets its own code with its own name.

**Write a definition in the code comment as you create it.** Not later. The codebook exports from the Code Manager, and a codebook of undefined codes is useless to a reviewer and to future you.

## The six phases, in the software

**1. Familiarisation.** Read everything before coding anything. Write first impressions as a memo, one per document, dated. Record what surprised you, in whatever words come. These memos are the raw material for the abductive step and should not be tidied.

**2. Coding.** Code at the quotation level. Keep quotations long enough to make sense on their own when read in a report six months later. Use the margin view to see what else is already coded on the same stretch.

**3. Generating initial themes.** Use the Code Co-Occurrence Table to see which codes overlap, rather than deciding the overlaps yourself. The force-directed graph view shows clusters. Treat the clusters as a prompt for interpretation, never as the themes themselves.

**4. Developing and reviewing themes.** Use code groups for candidate themes, so a code can sit in more than one while you are deciding. Use the Code-Document Table to check whether a theme is carried by the whole dataset or by one talkative group. Use the Query Tool for anything more complex. Record discarded themes in a memo with the reason.

**5. Refining, defining and naming.** Each final theme gets a memo containing its definition, its boundary, and the quotations that anchor it. Networks are useful here for showing how themes relate, and they export as images for papers.

**6. Writing up.** Export the codebook from the Code Manager. Export co-occurrence and code-document tables to Excel. Export quotation reports to Word for the ones you intend to quote.

## The abductive step, in the software

Run this after phase 3 and again after phase 5. It will not happen on its own.

Open your familiarisation memos and your discarded themes memo. These are where the surprises are recorded.

For each surprise, create a memo named `SURPRISE:` plus a short phrase. In it: what you expected, what you found, and at least two candidate explanations from different literatures. Link the memo to the quotations that prompted it.

Keep these memos linked into the network view so the final write-up can show the reasoning rather than just the conclusion.

Never delete a surprise memo because it was explained. The explanation goes in the same memo underneath.

## Export for statistics

ATLAS.ti documents export for further statistical analysis as a named step, which is the bridge to [[Statistics after the qualitative work]].

The two exports that matter: the Code Co-Occurrence Table and the Code-Document Table, both to Excel. The co-occurrence table carries a coefficient. The code-document table can be normalised, binarised, or given relative frequencies before export.

Export after the merge, not before, or the counts reflect one coder.

## Housekeeping

Back up the project file. ATLAS.ti project files are not plain text and do not belong in the Slipbox Git repository, which is public.

No participant names anywhere in the project, including in code names and memos. Use participant codes.

Record the ATLAS.ti version number in the methods section. Co-occurrence tooling has changed between recent versions and a reader needs to know which one produced the tables.

## Links

- [[How we analyse]]
- [[Statistics after the qualitative work]]
- [[What does a minimum digital life mean here]]
