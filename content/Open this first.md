---
title: Open this first
id: 202612231600
type: method
tags:
  - type/method
created: 2026-12-23
modified: 2026-12-23
---

> [!summary] In short
> You are in the Obsidian vault behind The Inclusion Slipbox. Everything here is published to the website, so write accordingly. This note tells you where things go and what to do first.

## What this is

A shared research vault on digital inclusion in Wales and the UK. Three editors: Pranjal, Fabio and Nervo.

It is also a live website. Every note outside `private/` is published at pranjal-jain-hci.github.io/inclusion-slipbox within a minute or two of being pushed. There is no staging step and no review gate. Write as if a civil servant will read it, because one might.

## Do these three things first

**1. Read [[How to make a note]].** Ten minutes. It is the only process document that matters.

**2. Look at [[Work plan]].** It is the live record of what is done, what is next, and who is waiting on what. If you want a job, take one from there.

**3. Skim [[Decisions so far]].** Twenty-five decisions, each with a date and a reason. If something here looks odd, the answer is usually in that list. If it is not, the decision was never made and is worth raising.

## Where things go

| Folder | What belongs here | Template |
| --- | --- | --- |
| `private/` | Anything unfinished. Never published, ignored by git. New notes land here by default | Permanent note |
| `ideas/` | One claim per note, in your own words. The heart of the vault | Permanent note |
| `literature/` | One source per note: what it says, what we checked, how we use it | Literature note |
| `data-sources/` | One dataset per note: what it measures, who collects it, what it misses | Data source note |
| `maps/` | Notes that gather other notes into an argument | Map note |
| `start-here/` | How we work: method, design, conventions | Permanent note |
| `assets/` | Figures, as SVG. Each one needs an identifier | |
| `templates/` | The five templates. Use them rather than starting blank | |

New notes are created in `private/` on purpose. Draft there, move the note when it is ready. Nothing in `private/` reaches the site, so nothing half-written embarrasses anyone.

## Five rules that are not negotiable

**Nothing goes up unverified.** Every claim needs a source you have actually opened. If you have not opened it, say so on the page. [[Verification status]] holds the three levels and what each permits.

**Cite with numbers.** `[[References#r9|9]]` renders as a linked [9]. Every source lives once in [[References]], with a note on what it is and how we use it. Never cite a source that is not in that list.

**Every figure gets an identifier.** IS-F-001 onwards, registered in [[Figures, tables and instruments]]. The point is that a policy paper can cite our figure directly.

**British English, no em dashes, straight quotes.** Run `python3 scripts/linkcheck.py` from the repository root before you push. It should report zero.

**Say what you do not know.** A page that marks its own gaps is more useful than one that reads as finished. Most pages here carry a warning box doing exactly that.

## How the pieces fit

[[The MDLS framework]] is the policy baseline: what a household needs. [[The user-usage model]] is the individual diagnosis: where a person actually is. The gap between them is where this project works, and [[Research agenda]] sets out the questions that follow.

[[What other countries have tried]] is what seven other places already did, so Wales does not rediscover it. [[Decisions Wales still has to take]] is the decision tree that comes out of it.

[[How we analyse]] is the method for primary data, and [[Positionality]] says who we are and what that hides. Both are required reading before any fieldwork.

## Working together

Pull before you start, push when you stop. The site rebuilds itself.

Write in `private/` if you are unsure. Move it when you are not.

If you disagree with something written here, do not quietly change it. Write the disagreement down. [[Recording disagreements]] explains how, and why a surviving disagreement is a finding rather than a failure.

## Links

- [[How to make a note]]
- [[Work plan]]
- [[Decisions so far]]
- [[Design system]]
- [[About this site]]
