---
title: The user-usage model
id: 202612202000
type: map
tags:
  - type/map
  - discipline/hci
  - theme/framework
created: 2026-12-20
modified: 2026-12-22
---

> [!summary] In short
> Devanuj Kanta Balkrishan's user-usage model [[References#r38|38]] says where a person is. The Minimum Digital Living Standard says where a household should be. One is an HCI diagnosis, the other a policy target. The gap between them is where interventions live.

## The source

Devanuj Kanta Balkrishan, PhD at the Industrial Design Centre, IIT Bombay, supervised by Prof. Anirudha Joshi. Joined 2009, defended 2018. Thesis: *Technology Adoption by Emergent Users: A User-Usage Model*.

The model was first published as Devanuj Kanta Balkrishan and Anirudha Joshi, "Technology adoption by 'emergent' users: the user-usage model", APCHI '13, ACM, pages 28 to 38. [[References#r38|38]]

It was tested and partly broken in Balkrishan, Joshi, Rajendran, Nizam, Parab and Devkar, "Making and Breaking the User-Usage Model: WhatsApp Adoption Amongst Emergent Users in India", IndiaHCI 2016, pages 52 to 63, a study of 180 emergent users. [[References#r39|39]]

"Emergent users" is the authors' term, chosen to signal hope rather than labels such as poor or low-literate. That naming choice matters for us, because MDLS language carries the same problem.

## What the model says

A two-dimensional categorical matrix. Where a person sits is decided by user factors: age, education level, gender, proactiveness, meaning motivation to use ICT for its own sake, and time since first use.

**The vertical axis: six user types**, by increasing ability to handle task complexity.

| | Type | Can do |
| --- | --- | --- |
| 1 | Basic Users | Tasks needing one or two hardware button presses |
| 2 | Navigators | Move through menu hierarchies |
| 3 | Text-Inputters | Type text |
| 4 | Savers | Manage directory structures to save files |
| 5 | Account-Holders | Use account-based apps, manage online identities, communicate |
| 6 | Transactors | Buy things online |

**The horizontal axis: five stages of usage**, by increasing difficulty of the barrier they sit behind.

Unexposed, then Novice, who cannot yet handle task complexity, then Rote-Learner, who memorises tasks as recipes, then Fluent, who has done tasks often enough to show better command, then Competent, who has adequate mental models and can apply knowledge to new situations.

![[user-usage-model.svg]]

*Figure IS-F-006. The user-usage model as a matrix. Redrawn from the published model; the layout is ours and the content theirs.*

**The four barriers.** Each stage sits between two adjacent barriers: non-exposure to ICT, avoidance of task complexity, low frequency of usage, and inability to form adequate mental models.

With census data, the model can estimate how many people fall into each cell. The original work used the 2011 Indian census.

## One honest caution about using it for interventions

Pranjal's framing is that the user-usage model helps move a user upwards, and tells us what needs to happen in MDLS terms.

The first half needs care. The model as published does not describe a mechanism for moving users between types or stages. It diagnoses position and names the barrier in the way. It does not say how to remove the barrier.

That is not a weakness for us. It is the opening. The model gives us a vocabulary for what stands in somebody's way, and the design work of removing it is exactly what HCI intervention research is for. But we should not claim the model prescribes interventions, because it does not.

The authors do give one worked example of movement, and it is instructive. They treat WhatsApp as an exception to the model: design innovation let Navigators carry out account-management tasks that the model says should require Account-Holders. In other words, the way to move someone is sometimes to change the artefact rather than the person. That is a finding we should take straight into Welsh policy, which currently assumes the person must be trained.

## How it pairs with MDLS

This is the part that makes the two frameworks worth using together rather than separately.

**MDLS is a household-level, normative, policy instrument.** It says what a household needs in order to take part. It sets a line. It cannot tell you why a particular person falls below it.

**The user-usage model is an individual-level, descriptive, HCI instrument.** It says what a person can currently do and which barrier is holding them. It cannot tell you what they ought to be able to do.

Neither answers the other's question. Together they close a loop:

1. MDLS sets the target. A household should be able to do X.
2. The user-usage model locates the person. This person is a Navigator at the Rote-Learner stage.
3. The gap is specific rather than general. Doing X requires Account-Holder capability. The barrier between them is named.
4. The intervention is designed against that barrier, not against a vague skills deficit.
5. The outcome is measurable in both languages: movement in the matrix for HCI, and crossing the standard for policy.

This is also why the pairing is useful beyond our own field. A behavioural scientist can read step 3 as a specific behaviour with a specific barrier. A policymaker can read step 1 and step 5. An HCI researcher works at step 4. The same case can be described to all three without anyone having to adopt another field's vocabulary.

## What this does not yet justify

The model was built with Indian emergent users and Indian census data. We have not found work applying it in a UK or Welsh context, and we should not assume the six types transfer unchanged to a population where smartphone ownership, benefit systems and literacy profiles differ.

Testing whether the user types hold in Wales is a research question in its own right, and a good one. It is now task K2.

We should also read the 2016 paper properly before building on the model, because it is the authors' own account of where their model breaks.

## Links

- [[The MDLS framework]]
- [[Research agenda]]
- [[What does a minimum digital life mean here]]
- [[How we analyse]]
