---
title: Statistics after the qualitative work
id: 202612202040
type: map
tags:
  - type/map
  - discipline/method
created: 2026-12-20
modified: 2026-12-20
---

> [!summary] In short
> The order is deliberate: qualitative first, statistics second. The qualitative work decides what is worth counting. This page sets out what can be counted, and names the framework choice that is still open.

> [!warning] One decision is not made
> The design framework for combining the two is not chosen. Candidates are named at the foot of this page with authors and books. Nothing is applied until Pranjal picks one, following the rule set for [[How we analyse]].

## Why this order

Running statistics first would mean counting categories somebody else defined, which for us means counting MDLS categories and confirming MDLS. The whole point of the card sort study is to find out whether those categories match how people actually think.

So the sequence is: find the structure, then measure it.

In mixed methods terms this is an exploratory sequential design. The qualitative phase builds the instrument; the quantitative phase tests it at scale.

## What the card sort itself yields

Card sorting produces countable data as a by-product of the qualitative session. This needs no framework decision, because it follows from the method.

**The co-occurrence matrix.** For every pair of cards, the number of groups that placed them together. This is the raw quantitative object. With a reasonable number of groups it supports:

Hierarchical cluster analysis, producing a dendrogram showing which cards cluster and at what level of agreement. The dendrogram is directly comparable with the published MDLS structure, which is the comparison we actually want.

Multidimensional scaling, placing cards in two dimensions by similarity, which shows the shape of the space rather than a tree.

Agreement measures across groups, showing which cards are stable and which are contested. The contested cards are the interesting ones and feed straight back into the qualitative write-up.

**Added cards.** Count how many groups independently produced an item of the same kind. Independent reinvention across groups is a strong result and needs no inferential test to be persuasive.

**Rejected cards.** Count how many groups refused to place an MDLS item, or placed it as not needed. A published standard with items that participants reject is a finding about the standard.

## What a second phase could test

This is where a survey would come in, built from the qualitative findings rather than from the literature.

**Does the structure replicate?** Confirmatory factor analysis on survey items built from the themes, testing whether the structure found in the card sorts holds in a larger sample.

**Does position predict falling below the standard?** If the user-usage model is used to place respondents, then user type and stage become predictors. Logistic regression on whether a household meets MDLS, with user type, stage, and the user factors the model names, which are age, education, gender, proactiveness and time since first use.

That specific model is worth stating plainly, because it is the testable claim at the centre of this project: **that where somebody sits in the user-usage matrix predicts whether their household meets the Minimum Digital Living Standard, over and above income.** If that holds, policy has been measuring the wrong variable. If it fails, we have learned something equally useful.

**Does geography add anything?** Small-area deprivation can be attached through WIMD, with the caution that WIMD is relative and cannot identify deprived people. Multilevel models would be the honest form, with individuals nested in small areas, because treating area deprivation as an individual attribute is the ecological fallacy.

## Sample size, said honestly now rather than later

The card sort phase does not need a power calculation and should not pretend to. It needs enough groups for the co-occurrence matrix to be stable, which is a judgement, and enough diversity to see disagreement.

The survey phase does need one, and it has to be done before recruitment rather than reported after. That calculation depends on the chosen design and on the effect size we think worth detecting, and neither is settled.

Nothing on this site will report a statistical result without the analysis having been specified in advance. Where we test something we did not plan to test, we will say so and call it exploratory.

## The framework decision, not yet made

Following the rule set for the qualitative framework, here are the candidates by author and book, with what each would commit us to. None is applied.

**Creswell and Plano Clark, *Designing and Conducting Mixed Methods Research*, SAGE.** The standard reference for exploratory sequential designs. Would give us the vocabulary most reviewers and funders expect, and a clear account of how the qualitative phase builds the quantitative instrument.

**Teddlie and Tashakkori, *Foundations of Mixed Methods Research*, SAGE.** More pluralist and more concerned with the philosophical basis. Fits better with the pragmatist position we already hold through Tavory and Timmermans, since abductive analysis is Peircean pragmatism and so is this.

**Treating the statistics as a straightforward quantitative follow-up with no mixed methods framework at all.** Defensible, lighter, and honest if the survey ends up standing alone. Costs us the language for explaining why the two phases belong in one project.

Publication details for all three need verifying before any goes on this site, as with Braun and Clarke and with Tavory and Timmermans. The Teddlie and Tashakkori option has an attraction worth flagging: it would make the whole project pragmatist end to end, rather than bolting a post-positivist survey onto a reflexive qualitative study and hoping nobody asks.

For card sorting analysis specifically there are two likely sources, both needing verification: Donna Spencer, *Card Sorting: Designing Usable Categories*, Rosenfeld Media, and work by Tullis and Wood on card sort sample sizes.

## Links

- [[How we analyse]]
- [[Coding in ATLAS-ti|Coding in ATLAS.ti]]
- [[The user-usage model]]
- [[What does a minimum digital life mean here]]
