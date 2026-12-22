---
title: Recording disagreements
id: 202612190520
type: method
tags:
  - type/method
  - discipline/method
created: 2026-12-19
modified: 2026-12-20
---

> [!summary] In short
> When two sources contradict each other, write a note about the contradiction itself. Do not average them, and do not quietly pick one. There is a named method for this, and it is called refutational synthesis.

## Is there evidence for doing this?

Yes, and it has a name.

Meta-ethnography, set out by George Noblit and Dwight Hare in 1988 [[References#r31|31]], is one of the few evidence synthesis methods that pays explicit attention to incongruities and inconsistencies between studies. It offers three ways of relating studies to each other: reciprocal translation where they agree, line of argument synthesis where they build into a whole, and **refutational synthesis** where they contradict.

Refutational synthesis means exploring and explaining the contradictions between studies, rather than resolving them. The instruction is to characterise the opposition rather than choose between the sides, and then try to explain it: different populations, different periods, different theoretical starting points.

The honest caveat, and the reason this is worth building a habit around: although Noblit and Hare proposed it in 1988, reviewers have repeatedly noted that there are few examples of it actually being carried out. Andrew Booth and colleagues wrote a paper about exactly this gap [[References#r32|32]], called *Desperately Seeking Dissonance: Identifying the Disconfirming Case in Qualitative Evidence Synthesis*, arguing that reviewers should actively create opportunities to find discrepant findings rather than wait for them to appear.

So the method is established, and the practice is rare. A slipbox is unusually well suited to it, because a contradiction is just another note with two links.

Reference: Noblit, G. and Hare, R. D. (1988) *Meta-Ethnography: Synthesizing Qualitative Studies*. Sage.
Reference: Booth, A. et al. *Desperately Seeking Dissonance: Identifying the Disconfirming Case in Qualitative Evidence Synthesis*. [Author copy](https://eprints.whiterose.ac.uk/id/eprint/99440/1/Booth%20213%20Desperately%20Seeking%20Dissonance%20(author%20copy).pdf)

## How we do it here

When two sources disagree, make a new note. Title it as the disagreement, not as one side of it.

Use this shape:

```text
---
id: 
type: disagreement
tags:
  - type/disagreement
---

> [!summary] In short
> Source A says X. Source B says the opposite. The likely reason is Z.

## What A says

## What B says

## What differs between them

Population, period, definition, method, funder, or theory.

## What would settle it

The measurement or study that does not exist yet.
```

Tag it `type/disagreement` so the disagreements can be listed on their own.

## Why not just pick the better source

Because the difference is often the finding. Two surveys disagreeing about how many people are offline usually means they defined "offline" differently, and that definition is itself a political choice about who counts.

The "What would settle it" section is the useful part. It turns an irritation into a named gap, which is something a research funder or a committee can act on.
