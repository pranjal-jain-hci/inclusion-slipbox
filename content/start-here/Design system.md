---
title: Design system
id: 202612201700
type: map
tags:
  - type/map
---

> [!summary] In short
> One page covering every design decision: colour, type, headings, emphasis, citations, figures, diagrams and slides. The website, the deck and anything else we make follow this. If something is not here, it has not been decided yet.

Why this exists: a project with three editors and more than one output drifts unless the rules are written down. The reasoning sits next to each rule so that it can be argued with rather than guessed at.

## Colour

One palette, used in three contexts. The deck uses the site's dark mode values so that the two read as one project.

### Light, the website's default

| Role | Hex | Use |
| --- | --- | --- |
| Page | `fbf7ee` | Background. Never pure white, which glares |
| Panel | `e8e1d3` | Cards, callouts, the home page doors |
| Border | `c9bfa9` | Card and table edges |
| Muted text | `6b6458` | Captions, metadata, source lines |
| Body text | `2b2925` | Everything you read. Not pure black |
| Primary | `1d5a8a` | Links, section headings, the line that matters |
| Secondary | `6a4fa3` | Used rarely, for a second kind of emphasis |
| Caution | `b8892a` | Warning callouts only |

### Dark, the website at night and the deck

| Role | Hex | Use |
| --- | --- | --- |
| Page | `1f1d1a` | Background. Warm, not black |
| Panel | `2a2621` | Cards and statistic blocks |
| Border | `3a352e` | Edges and the progress rail |
| Faded text | `6b6458` | What is present but not the point now |
| Supporting text | `b8b0a4` | Context around the main line |
| Full text | `fbf7ee` | The thing you should read |
| Gold | `d2a33c` | The accent. Statistics, the active step, the chosen option |
| Gold light | `e3be6b` | Card headings on dark |

### Rules

One colour dominates. On the deck that is the warm dark; gold carries no more than one idea per slide.

Never pure black on pure white. Both ends glare, and letters swim.

Never pair green with red or pink. Colour-blind readers lose the distinction and so does anyone reading quickly.

Caution gold appears twice in the whole deck. If it appears more often it stops meaning anything.

## Type

| Context | Headings | Body | Furniture |
| --- | --- | --- | --- |
| Website | Lexend | Lexend | IBM Plex Mono |
| Deck | Lexend | Lexend | IBM Plex Mono |
| Diagrams | System sans | System sans | System sans |

Three different answers, with reasons.

The website self-hosts Lexend and IBM Plex Mono from the repository, so nothing is requested from Google, the site works on a restricted connection, and no reader ever sees a serif fallback. A site about digital inclusion should not break on a bad connection.

The deck uses Lexend too, as of 20 December 2026. It previously used Cambria and Calibri because those ship with Office, and the deck travels to other people's laptops. That was a documented deviation, and the deviation has now been removed: the site and the deck use one typeface.

Portability is handled rather than ignored. **Send the PDF.** PDF embeds the fonts, so a recipient sees Lexend whether or not they have it. The .pptx is the editable copy, and anyone editing it who does not have Lexend installed will see a substitute. Lexend is open source under the SIL Open Font License, so it can be sent with the deck or downloaded freely, and that is the instruction to give alongside the editable file.

This is the general rule for anything else we make: one typeface across every output, and where a format cannot carry the font, ship the format that can.

Diagrams are SVG files loaded as images, which cannot use a web font at all, so they name the reader's own system sans.

## Headings

Headings are medium weight, never bold. Prominence comes from size, colour and space.

| Level | Website | Deck |
| --- | --- | --- |
| Page title | 1.85rem, weight 500 | 27 to 44pt, not bold |
| Section | 1.35rem, primary colour, thin rule under | Divider slide, gold |
| Subsection | 1.12rem, dark grey | 14.5pt card heading |
| Minor | 1rem, muted | 12.5pt |

Why: a heavy heading pulls the eye away from the sentence you are actually reading. A page where the structure shouts is harder to read, not easier.

Titles sit in the same place on every page or slide of the same type, left aligned. Never a decorative rule or stripe under a title.

## Emphasis

Bold is for the one thing on a page worth taking away. One or two per page, at most. Where it appears it is set apart by colour as well as weight.

Italics are replaced with a colour change on the website. Italics are hard going, and turning every italic into bold, which is what we did first, only moved the problem.

Labels are plain text. `Source:` does not need to be bold; the colon already does the work. Removing label bold took the site from 133 instances of bold to 21.

On dark slides, emphasis works the other way round: the supporting text is dimmed to `b8b0a4` or `6b6458` and only the line that matters stays at full `fbf7ee`. Fading the rest is more effective than brightening the point.

## Reading comfort

Line height 1.75. Line length capped at 70 characters. Extra letter and word spacing.

These do more for legibility than any typeface choice. The evidence for dyslexia-specific fonts is weak; the evidence for spacing and line length is not.

Every note opens with an In short line that is always visible, with the detail folded behind a disclosure triangle. The reader decides whether to read on rather than being made to scroll past.

The site offers a Reading control: line highlight, warm tint, cool tint. It sits in the page flow, never floating over the text.

## Citations

ACM numbered style. Every external work gets a number on [[References]], grouped by theme, with its full reference, a link, and a line saying what it is and how we use it.

Claims cite inline as a bracketed number that links to the entry. Numbers are allocated across the whole site, not per page, and never change meaning.

The brackets are drawn in CSS rather than written into the text, so both sit inside the link.

Every slide in a deck carries its reference numbers at the foot. A slide without a source is a slide that cannot be quoted.

## Figures, tables and instruments

Every one gets a permanent identifier: `IS-F`, `IS-T`, `IS-I` or `IS-D`, registered in [[Figures, tables and instruments]].

Each figure carries a caption with its identifier, the date, and a statement of what is ours and what is redrawn from someone else.

A cited figure is never silently edited. It is superseded with a new number, and the old row stays in the register marked as such.

Any diagram of someone else's framework says which parts are theirs and which are ours, and points to their publication for the citable version.

## Diagrams

SVG files in `content/assets/`, embedded as images, so they can be opened and edited without going through us.

Light background matching the site page colour. Blue for what is ours, white or sand for what is redrawn, gold for a caution.

Labels never overlap. If a label collides, the canvas grows rather than the text shrinking.

A metaphor, such as the evidence tree, carries a note saying what it is good for and where it misleads.

## Slides

Four layouts and no more: cover, section divider, content, and title-only for anything composed by hand.

A progress rail along the foot names the stages of the argument. The current stage is gold and larger; stages already passed are mid grey; stages ahead are dim. The reader always knows where they are in the argument.

One message per slide. If a slide needs two, it is two slides.

Statistics are large, with a label and a one-line explanation underneath. A number without its meaning is a number somebody will misquote.

No accent stripes, no decorative bars, no underlines beneath titles, no text-only slides.

## What to avoid

Pure black or pure white. Green with red. Bold headings. More than two bolds on a page. Floating controls over text. Centre-aligned body text. A figure without an identifier. A claim without a reference. A diagram of someone else's framework without a note saying so.

## Where these decisions are recorded

Each has a numbered row in [[Decisions so far]], with the date and the reason. This page is the readable version; that table is the record.

## Links

- [[Decisions so far]]
- [[Figures, tables and instruments]]
- [[References]]
- [[The policy deck]]
- [[Reading focus]]
