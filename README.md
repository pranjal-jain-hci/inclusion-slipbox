# The Inclusion Slipbox

**Who gets online?**

An open research notebook on digital inclusion. We collect evidence, connect it as small linked notes,
and look for what policy should do next. We start with the UK and Wales, then Italy and India,
and compare the Global North and the Global South.

Editors: Pranjal, Fabio and Nervo.

The website is built with [Quartz](https://github.com/jackyzha0/quartz) (a full copy lives in this repo)
and published on GitHub Pages on every push to `main`.

## Where things are

| Path | What it is |
| --- | --- |
| `content/` | The Obsidian vault. Every note becomes a page, except `private/` and `templates/` |
| `content/start-here/` | How the system works: Zettelkasten, note types, daily habit, rules |
| `content/maps/` | Map notes: hubs for themes, countries and data |
| `content/ideas/` | Permanent notes: one idea each |
| `content/literature/` | Literature notes: one source each |
| `content/data-sources/` | One note per database or survey |
| `content/templates/` | Templates for new notes (not published) |
| `content/private/` | Fleeting notes (not published, not committed) |
| `exports/` | The shared guide copy, the source list (CSV), and the reading-focus bookmarklet |
| `plugins/reading-aids/` | The small "Reading" menu add-on (line highlight, warm or cool tint) |
| `quartz/`, `quartz.config.yaml` | Quartz itself and our settings |
| `quartz/styles/custom.scss` | Reading comfort and collapsible styles |

## Edit the notes

1. Install [Obsidian](https://obsidian.md) and open the `content/` folder as a vault.
2. Use GitHub Desktop or the Obsidian Git plugin to pull before you start and push when you finish.
3. Read `content/start-here/Start here.md`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the rules.

## Run or build the site locally (optional)

```
npm ci
npx quartz plugin install
npx quartz build --serve   # preview at http://localhost:8080
```

## Publish

Every push to `main` builds and publishes through `.github/workflows/deploy.yml`.
In the repo Settings, under Pages, set Source to "GitHub Actions" once.

## Keep Quartz up to date (now and then)

```
npx quartz upgrade
```

## Licences

- Quartz (the `quartz/` code and related files): MIT, (c) jackyzha0, see [LICENSE.txt](LICENSE.txt).
- Our own code (config, the reading-aids plugin): MIT.
- Our notes in `content/`: CC BY 4.0, see [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
- Linked sources keep their own licences.
