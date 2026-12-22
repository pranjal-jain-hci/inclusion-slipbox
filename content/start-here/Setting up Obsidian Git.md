---
title: Setting up Obsidian Git
id: 202612190540
type: method
tags:
  - type/method
created: 2026-12-19
modified: 2026-12-19
---

> [!summary] In short
> Obsidian Git is the plugin that keeps three people's copies of the vault in step. It commits and pushes your changes on a timer and pulls everyone else's. Not set up yet. This note is the plan, not a record of something working.

## What problem it solves

Three of us write notes on three machines. Without something syncing them, we overwrite each other, or we email files around, or two people write the same note twice.

Git already solves this, and the repository already exists. The plugin just means we do not have to leave Obsidian to use it.

## What it does

It watches the vault folder. On a timer it commits your changes and pushes them to GitHub, and it pulls what the others have pushed. You keep writing notes and the syncing happens underneath.

The plugin is [obsidian-git by Vinzent](https://github.com/Vinzent03/obsidian-git). Read its documentation before changing settings, because the option names move between versions.

## What each of us needs

Git installed on the machine.

The repository cloned locally, with the vault opened in Obsidian as that folder.

Write access to the repository, and a way to authenticate. A GitHub personal access token or an SSH key. Do not put a token in a note.

The plugin installed from Obsidian's community plugins.

## The settings that matter

Pull on startup, so you begin the day with everyone else's work.

Auto commit and push on an interval. Something like every ten minutes is enough. Shorter makes the history noisy.

Auto pull on the same sort of interval, so you see changes without restarting.

A commit message template that includes the date, so the history is readable later.

## The part that will bite us

Two people editing the same note at the same time produces a merge conflict, and the plugin cannot resolve that for you. The file ends up with both versions and some markers in it, and somebody has to choose.

The cheap way to avoid most of this: one note is one idea and one person. If two of us are working on the same theme, we write separate notes and link them, rather than both editing one note. That is the method working in our favour.

## To do

- [ ] One of us sets it up and writes down what actually worked, here
- [ ] Decide the commit interval together
- [ ] Agree what to do when a conflict happens, before one happens
- [ ] Check whether it is usable on mobile, or whether mobile is read only for us

Next: [[Working together]]
