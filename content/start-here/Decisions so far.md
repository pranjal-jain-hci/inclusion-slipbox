---
title: Decisions so far
id: 202612172208
type: method
tags:
  - type/method
created: 2026-12-18
modified: 2026-12-20
---

> [!summary] In short
> Every choice on this site is written down here, with the reason. One decision at a time. If a choice is not in this list, it has not been made yet.

The rule: when we decide something, it gets a row here the same day. A decision with no recorded reason gets re-argued six months later.

## Project decisions

| # | Decision | What we chose | Status |
| --- | --- | --- | --- |
| 1 | Platform | Quartz, MIT licence | Decided |
| 2 | Vault | New vault in the repo `inclusion-slipbox`. Editors: Pranjal, Fabio, Nervo | Decided |
| 2b | How three people sync edits | Obsidian Git plugin. Chosen, not yet set up. See [[Setting up Obsidian Git]] | Decided, not done |
| 3 | Who the site is for | Researchers first, policy and scrutiny staff second, us third. See [[About this site]] | Decided |
| 4 | How we differ from existing bodies | They deliver services. We track evidence and compare countries | Decided |
| 5 | Note method | Zettelkasten, map notes, tag groups, abductive coding | Partly decided |
| 5b | Contradictions between sources | Write a note about the disagreement itself, tagged `type/disagreement`. Method: refutational synthesis, Noblit and Hare 1988. See [[Recording disagreements]] | Decided |
| 6b | Adjacent lenses | Read digital inclusion alongside financial inclusion and health inclusion | Decided |
| 6 | Scope | UK and Wales only for now. Italy, India and the Global North and South comparison are parked as evidence bases | Decided |
| 6c | Comparison for learning | Reading what other countries have already tried, to inform Wales, is in scope and is not the same as building their evidence base. See [[What other countries have tried]] | Decided |
| 7 | Data sources layer | One note per database, with a gaps section | Decided |
| 8 | Name | The Inclusion Slipbox, tagline "Who gets online?" | Decided |
| 9 | Licences | Code: MIT, because that is the licence Quartz gave us and we must pass it on. Our writing: CC BY 4.0. Two licences because they cover different things, not because they conflict | Decided |
| 10 | Where it lives | A separate site, linked from Pranjal's personal website | Decided |
| 11 | Who can edit | The three of us. No outside pull requests | Decided |
| 12 | Policy anchors in the footer | UK plan, Welsh policy and delivery, Senedd and Lords scrutiny | Decided |
| 13 | References | Nothing is asserted without a reference. A claim with no source is a fault to fix | Decided |
| 17 | Citation style | ACM numbered style. Every external work gets a number on [[References]], grouped thematically, and claims cite it inline as a bracketed number that links to the entry. One reference page for the whole site | Decided |
| 18 | Heading weight | Headings are set in medium weight, not bold, and carry prominence through size, colour and space. Bold is kept for the one thing on a page worth taking away | Decided |
| 16 | Identifiers for figures and tables | Every figure, table and instrument gets a permanent `IS-F`, `IS-T` or `IS-I` number, registered in [[Figures, tables and instruments]], so it can be cited in a paper. A cited figure is never silently edited; it is superseded | Decided |
| 15 | Diagrams of other people's frameworks | Label them as our interpretation, say which parts are theirs and which are ours, and point to their publication for the citable version | Decided |
| 14 | Provocations | Questions we cannot yet answer are written down as questions, marked as such, and kept separate from claims. See [[Why we ask who gets online]] | Decided |

## Design decisions

These exist because Pranjal reads this site every day, and because a notebook nobody wants to open is a notebook nobody writes in.

| Choice | What we did | Why |
| --- | --- | --- |
| Typeface, prose | Lexend | Drawn to improve reading proficiency, open and warm. Shobhika, the IIT Bombay font, was the other candidate and was ruled out because its Latin is built on PT Serif, and we do not want serifs |
| Typeface, furniture | IBM Plex Mono on tags, dates, breadcrumbs, callout labels and the footer. Never on prose | A slipbox is index cards, and the typewriter face says so. It stays off prose because equal letter widths distort word shapes and slow reading |
| Where fonts load from | Self-hosted in the repository, not Google Fonts | No reader request goes to a third party, the site works on restricted networks, and there is no fallback to a serif when the font cannot load. Relevant for a site about digital inclusion |
| Text size and spacing | Larger base size, line height 1.75, extra letter and word spacing | The strongest evidence for easier reading is spacing and size, not a special font |
| Line length | Capped at 70 characters | Long lines make the eye lose its place on the return sweep |
| Page colour | Dark grey text on cream, not black on white | Full contrast glares and makes letters swim |
| Emphasis | Italics are replaced with a colour change, not bold | Italics are hard going. Turning every italic into bold just moved the problem |
| Bold | At most one or two per page, for the single thing worth taking away. Labels are plain text | A page where six things are bold has nothing bold |
| Note shape | In short at the top, always visible. The rest folded behind a triangle | You decide whether to read the detail. You are not made to scroll past it |
| Reading aids | A Reading button, bottom right: line highlight, warm tint, cool tint | Tested four options. The dim-everything spotlight was rejected as too heavy |
| Home page | One question and three cards | The first version offered thirteen links and nobody could tell where to start |

## 19. Reflexive thematic analysis plus abductive analysis, for primary data

Decided 20 December 2026.

Braun and Clarke [[References#r36|36]] for the procedure, Tavory and Timmermans [[References#r37|37]] for the theorising. Noblit and Hare [[References#r31|31]] stays in place for synthesising other people's studies, which is a different job.

Three consequences we are committing to. We code independently before discussing. We do not report inter-rater reliability, and we say why rather than leaving a reader to assume we forgot. Disagreements that survive discussion are published as disagreements.

Written up in full at [[How we analyse]].

## 20. English only for now, British English

Decided 20 December 2026.

We cannot focus on Welsh language work at this stage. Welsh language card sorts, Welsh language materials and the question of how to code them are future work, recorded as such rather than dropped.

All writing on this site and in outputs uses British English spelling.

This is a resourcing decision, not a position on the Welsh language. It is a limitation to state in any methods section, because a study of digital inclusion in Wales conducted only in English has a known blind spot.

## 21. ATLAS.ti for coding, without its inter-coder agreement tool

Decided 20 December 2026. Subscription already held.

Three coders work in separate copies and merge. The inter-coder agreement function is deliberately not used, for the reasons in decision 19. Project files stay out of this public repository and contain no participant names.

See [[Coding in ATLAS-ti|Coding in ATLAS.ti]].

## 22. The user-usage model as the HCI half of the framework

Decided 20 December 2026.

Balkrishan and Joshi's user-usage model [[References#r38|38]] is used alongside MDLS. MDLS sets the policy target at household level; the user-usage model diagnoses the individual. The gap between them is where interventions are designed.

We state openly that the model does not itself prescribe how to move a user, and that it has not been tested in a UK context. See [[The user-usage model]].

## 23. Statistics come after the qualitative work, never before

Decided 20 December 2026.

Counting first would mean counting categories we did not set. The qualitative phase decides what is worth measuring. Analyses are specified before data collection, and anything unplanned is labelled exploratory.

The mixed methods design framework is not yet chosen. See [[Statistics after the qualitative work]].

## 24. Papers are written in Overleaf, in a separate repository

Decided 20 December 2026.

Draft papers never go in this repository: it is public and Quartz would publish them. A separate private papers repository syncs with Overleaf over Git. References and figures move across by identifier.

See [[Writing in Overleaf]].

## 25. One tag namespace per question, and the method folder is method

Decided 22 December 2026, after a consistency audit.

`type/` describes the note. `source/` describes the thing the note is about. They used to share a namespace, which meant a literature note on a report was tagged `type/report` while its own type field said `literature`.

Everything in `start-here/` is now `type: method`, because the folder is the method. Previously the same kind of page was a map, an idea or a method depending on the week it was written.

One status vocabulary, the four in [[Design system]]. Note statuses of `stub` and `draft` became `experimental` and `to be reviewed`.

## Still open

- Whether anyone disagrees with our coverage ratings in [[The MDLS framework]], which are judgements and not measurements
- Why the word support was dropped from the 2025 MDLS definition, and whether that was deliberate
- Whether to publish a short public summary separate from the working notes
- How to test the Swansea contrast in [[Why we ask who gets online]] against small area data

Next: [[Glossary]]
