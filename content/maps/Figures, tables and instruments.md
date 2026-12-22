---
title: Figures, tables and instruments
id: 202612201400
type: map
tags:
  - type/map
created: 2026-12-20
modified: 2026-12-22
---

> [!summary] In short
> Every figure, table and research instrument on this site has a permanent identifier so it can be cited in a paper. This page is the register. If it is not listed here, it does not have an identifier yet.

## Why identifiers

We intend to write policy papers and academic papers out of this slipbox. A reviewer, a committee clerk or a co-author needs to be able to point at one diagram and be certain which one they mean, in a version that will still be there next year.

A URL alone is not enough. Pages get retitled and sections move. An identifier survives both.

## The scheme

```text
IS-<type>-<number>
```

`IS` is the Inclusion Slipbox. The type is one letter. The number runs in sequence within that type and is never reused, even if an item is withdrawn.

| Letter | Type | What it covers |
| --- | --- | --- |
| F | Figure | Any diagram, drawing or chart |
| T | Table | A table presenting data or a structured comparison, not page furniture |
| I | Instrument | A research instrument: a card set, a protocol, an interview guide |
| D | Dataset | A data file we publish, such as a CSV export |

Notes are different and already have identifiers: the timestamp in each note's frontmatter, such as `202612180300`. Cite a note by that, and a figure by its `IS-F` number.

## How to cite

For a figure:

> Jain, P., [second author], [third author] (2026) *The Inclusion Slipbox*. Figure IS-F-002, What UK data can actually see. Available at: https://pranjal-jain-hci.github.io/inclusion-slipbox (Accessed: date).

For a note:

> Jain, P. et al. (2026) Coverage is not use. *The Inclusion Slipbox*, note 202612180300.

Content is CC BY 4.0, so reuse with credit is fine and does not need our permission. See [[Decisions so far]].

## The rule when adding a figure

1. Take the next free number for its type from the register below.
2. Put the identifier in the caption under the figure, with the date and whether it is ours or redrawn from someone else.
3. Add a row here, in the same edit.
4. If the figure changes in a way that would alter a citation, issue a new number and mark the old row as superseded. Do not silently edit a cited figure.

## Register: figures

| ID | Title | Where | Status | Basis |
| --- | --- | --- | --- | --- |
| IS-F-001 | What is in the Minimum Digital Living Standard | [[The MDLS framework]] | current | Redrawn from Tables 1 to 3 of the MDLS 2025 report. Layout ours, content theirs |
| IS-F-002 | What UK data can actually see, and what it cannot | [[The MDLS framework]] | current | Ours. Four groups from the MDLS report, all coverage judgements ours |
| IS-F-003 | The evidence base as a tree | [[The MDLS framework]] | current | Ours. Branches follow the MDLS groups, root and canopy weights are our judgement |
| IS-F-004 | How CODE maps onto this slipbox | [[How we organise, and where it comes from]] | current | Ours. The CODE step names are Tiago Forte's |
| IS-F-005 | Six decisions Wales still has to take | [[Decisions Wales still has to take]] | current | Ours. Options and evidence pointers are our reading; the underlying evaluations are cited |
| IS-F-006 | The user-usage model as a matrix | [[The user-usage model]] | to be reviewed | Redrawn from Balkrishan and Joshi 2013 and the thesis record. Layout ours, content theirs |
| IS-F-000 | The MDLS framework, three-group version | archived 19 December 2026 | superseded by IS-F-001 | Contained an error merging internet connection into digital goods and services |

## Register: tables

| ID | Title | Where | Status | Basis |
| --- | --- | --- | --- | --- |
| IS-T-001 | UK source list, 35 sources with theme, type and discipline | [[UK reading list]] | current | Ours, compiled December 2026 |
| IS-T-002 | MDLS component coverage by UK dataset | [[The MDLS framework]] | current | Ours. The tabular form of IS-F-002 |

## Register: instruments

| ID | Title | Where | Status | Basis |
| --- | --- | --- | --- | --- |
| IS-I-001 | MDLS card sort, Welsh adaptation | [[What does a minimum digital life mean here]] | draft | Adapted from our repair study card sort. Card content from the MDLS 2025 report |

## Register: datasets

| ID | Title | Where | Status | Basis |
| --- | --- | --- | --- | --- |
| IS-D-001 | uk-sources.csv | `exports/` in the repository | current | Ours |

## To do

See [[Work plan]], workstream G.

IS-T-002 does not exist yet as a table on the page. It is reserved, because a paper will want the numbers in a table rather than only in a drawing.
