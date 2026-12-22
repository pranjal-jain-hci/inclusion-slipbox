---
title: Linking and tagging rules
id: 202612172205
type: method
tags:
  - type/method
created: 2026-12-18
modified: 2026-12-18
---

> [!summary] In short
> Links connect ideas. Tags sort notes into buckets. Use both.

## Links

In Obsidian, type `[[` and pick a note. Link when one note explains, supports or argues against another. Add a few words to say why, for example: "This supports [[Coverage is not use]]".

## IDs

Each note gets a date and time ID. `202612172215` reads as:

| Part | Means |
| --- | --- |
| 2026 | year |
| 12 | month (December) |
| 17 | day |
| 22 | hour (24-hour clock) |
| 15 | minute |

So it means 17 December 2026 at 22:15, which is 10:15 pm. Obsidian adds it for you with the "Unique note creator" command.

## Tags

Add one tag from each group where it fits. These are the codes for our thematic analysis. They change as we learn: see [[Codebook]].

| Tag group | What it answers | Values | Example |
| --- | --- | --- | --- |
| type | What kind of note is this? | map, idea, literature, data, method, disagreement | `#type/literature` |
| source | What kind of thing does it describe? | paper, report, dataset, policy, evaluation, book, review | `#source/report` |
| discipline | Which field? | hci, cs, psychology, behaviour, policy, infrastructure, economics, sociology, public-health | `#discipline/policy` |
| stage | Where in the argument? | problem, happening, needed, harm, outcome | `#stage/problem` |
| place | Where on the map? | uk, wales, england, italy, india, global-north, global-south, global | `#place/india` |
| theme | A recurring idea across notes | open set | `#theme/repair` |

**The rule that keeps this clean:** `type` describes the note, `source` describes the thing the note is about. These used to share one namespace, so a note on a report was tagged `type/report` while its own `type:` field said `literature`. The tag contradicted the field. Corrected 22 December 2026 across 37 notes.

Every note carries a `type/` tag matching its `type:` field. If those two ever disagree, the field wins and the tag is wrong.

Need a new tag? Suggest it at the weekly check-in, so we all use the same words.

Next: [[Working together]]
