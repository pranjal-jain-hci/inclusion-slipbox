# The Inclusion Slipbox

**Who gets online?**

An open research notebook on digital inclusion in Wales and the UK. Evidence collected as small linked
notes, every claim traced to a source, and the gaps marked rather than hidden.

Live at **https://pranjal-jain-hci.github.io/inclusion-slipbox**

Editors: Pranjal Jain, Fabio Caraffini, Nervo.

## If you are new, open this first

Open this folder in [Obsidian](https://obsidian.md) and read **`content/Open this first.md`**.

It covers what belongs in each folder, the five rules that are not negotiable, and the three things
to do before writing anything. Everything else follows from it.

Obsidian is already configured. Opening either this folder or `content/` works: the site machinery is
hidden from the file tree either way, and a shared set of bookmarks gives the reading order.

## How it works

Notes live in `content/`. Everything there except `content/private/` is published automatically by
GitHub Actions on every push to `main`, usually within a minute. There is no staging step and no
review gate, so draft in `content/private/`, which is ignored by git and never published.

The site is built with [Quartz](https://github.com/jackyzha0/quartz), a full copy of which lives in
this repository. You do not need to touch it to write notes.

## Working on it

```bash
npm install            # once
npx quartz build       # build the site into public/
python3 scripts/linkcheck.py   # must report 0 before you push
```

## The rules, in short

- Nothing goes up unverified. See `content/Verification status.md` for the three levels.
- Cite by number: `[[References#r9|9]]`. Every source lives once in `content/maps/References.md`.
- Every figure carries an identifier, registered in `content/maps/Figures, tables and instruments.md`.
- British English. No em dashes. Straight quotes.
- Say what you do not know. A page that marks its own gaps is more useful than one that reads as finished.

## Scope

Wales and the UK. Italy, India and the Global North and South comparison are parked as country studies,
though other countries are read for what Wales can learn from them. The reasoning, and every other
decision taken so far, is in `content/start-here/Decisions so far.md`.

## Licences

Content is CC BY 4.0 (`LICENSE-CONTENT.md`). The Quartz code keeps its own MIT licence (`LICENSE.txt`).
