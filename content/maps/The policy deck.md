---
title: The policy deck
id: 202612201500
type: map
tags:
  - type/map
  - place/wales
created: 2026-12-20
modified: 2026-12-20
---

> [!summary] In short
> A briefing deck for funders and policymakers: what Wales can learn from Ireland and Scotland. Download it, edit it, use it. Every claim in it traces to a numbered reference on [[References]].

## Download

The deck lives in the repository, in `exports/deck/`:

- [wales-digital-inclusion.pptx](https://github.com/pranjal-jain-hci/inclusion-slipbox/raw/main/exports/deck/wales-digital-inclusion.pptx) to edit in PowerPoint, Keynote or Google Slides
- [wales-digital-inclusion.pdf](https://github.com/pranjal-jain-hci/inclusion-slipbox/raw/main/exports/deck/wales-digital-inclusion.pdf) to send or print
- `exports/deck/build.js` is the script that generates it, so the deck can be rebuilt rather than re-edited by hand when the evidence changes

It is CC BY 4.0, like everything else we write. Use it with credit. See [[Decisions so far]].

## What it argues

Fifteen slides. The argument runs: the question has moved past coverage; three findings hold across six countries; Ireland changed the sequence by naming exclusion as a national risk first; Scotland delivered at scale and evaluated four times; England is partly behind but not absent; four things Wales can adopt; what we are asking for.

The quotable number is on slide eight. Eighty per cent of Connecting Scotland households with children were sharing a single device. That is the clearest available argument for measuring households rather than individuals.

## What it deliberately does not claim

The England slide says what is true and what is not true, side by side. Westminster was later to a dedicated plan than Scotland or Ireland, and there is no England-specific delivery programme comparable to Connecting Scotland. But England has a plan, a unit in DSIT, a minister and parliamentary scrutiny. It has not been left alone, and the deck says so.

The deck also carries an open question rather than an assertion: whether any of these governments frames digital access as a right rather than as a service or an economic good. We have not verified that framing in any of the documents, so we do not claim it. That is task C4 in [[Work plan]].

## The decisions slide

Slide 13 carries the same six open decisions as [[Decisions Wales still has to take]], figure IS-F-005. If one changes, change both. That is task I6 in [[Work plan]].

## Template guideline

The deck now opens with three introduction slides: who is speaking and from where, what the Inclusion Slipbox is and why it is open, and how to read the briefing. It closes with a design guideline slide, kept in the file so anyone editing it later has the rules to hand.

The progress strip at the foot of each slide is drawn as a rail line. Track behind you is gold, track ahead is dim, and the filled station is where you are. Wales reads network maps this way already, so the device needs no explaining. The appendix carries no rail, because an appendix is off the line.

Every slide carries a footer: the project name, the content licence, and the slide number.

The full design system, covering the website as well as the deck, is in [[Design system]]. The deck is built from a theme and four layouts, so it can be restyled in one place rather than slide by slide. If you make another deck for this project, follow this.

### Colour

The deck uses the site palette, so the two read as one project.

| Role | Hex | Use |
| --- | --- | --- |
| Page | `FBF7EE` | Content slide background. Never pure white |
| Deep | `173D5C` | Title and closing slides, titles on light slides |
| Accent | `1D5A8A` | Dividers, statistics, the one line per slide that matters |
| Tint | `E3EEF6` | Cards |
| Sand | `E8E1D3` | Secondary cards |
| Warning | `B8892A` | Used once, for the card that carries a caution |

One colour dominates, which is the deep blue. The warning gold appears twice in the whole deck. If it appears more often, it stops meaning anything.

### Type

Cambria for headings, Calibri for body. Both ship with Office, so the deck renders correctly on a policymaker's laptop without the fonts travelling with it. This is the one place we do not use the site's own typeface, and the reason is portability.

Titles are 28pt and are not bold. Weight is carried by size, colour and space. A deck where every heading shouts is harder to read, which is the same decision recorded for the site in [[Decisions so far]], decision 18.

Body text is 14 to 16pt. Captions and sources are 10 to 12pt in grey. Nothing goes below 10pt.

### Layouts

Four, and no more. A dark title slide, a coloured section divider, a content slide with a title and body, and a title-only slide for anything composed by hand. Cards, statistics and callouts are built on top of the title-only layout.

### Rules

Titles sit in the same place on every slide of the same type, left aligned.

Every slide carries its sources, as reference numbers, at the foot. A slide without a source is a slide that cannot be quoted.

One message per slide. If a slide needs two, it is two slides.

No accent stripes, no decorative bars, no underlines beneath titles.

Statistics are large and have a label and a one-line explanation underneath. A number without its meaning is a number somebody will misquote.

## Rebuilding it

```bash
cd exports/deck
node build.js
```

Then check it: the deck must pass validation before it goes anywhere.

## To do

See [[Work plan]], workstream I.

The deck currently cites references by number as plain text. When the numbers change, the deck does not update itself. Before any external use, check the numbers against [[References]].
