# ayush-verse-card · NeuralVerse Transmission

[![CI](https://github.com/Ayush7614/ayush-verse-card/actions/workflows/ci.yml/badge.svg)](https://github.com/Ayush7614/ayush-verse-card/actions/workflows/ci.yml)
[![npm](https://img.shields.io/badge/npm-ayush--verse-CB3837?logo=npm)](https://www.npmjs.com/package/ayush-verse)
[![PyPI](https://img.shields.io/badge/pypi-ayush--verse-3775A9?logo=pypi)](https://pypi.org/project/ayush-verse/)
[![License: MIT](https://img.shields.io/badge/License-MIT-orange.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/Ayush7614/ayush-verse-card?style=social)](https://github.com/Ayush7614/ayush-verse-card)

> **Badges:** npm/PyPI show package names until first publish. After release, swap to dynamic version badges: `npm/v/ayush-verse` and `pypi/v/ayush-verse` (see [docs/PUBLISHING.md](docs/PUBLISHING.md)).

> **Your terminal, your handshake.** A original CLI business card for [Felix-Ayush (@Ayush7614)](https://github.com/Ayush7614) — not a fork of anyone else's npx card. Boot sequence, ember gradient aesthetic, interactive channels, npm **and** Python.

```bash
npx ayush-verse
```

```bash
pipx run ayush-verse
# or: pip install ayush-verse && ayush-verse
```

---

## Preview

After uplink, you get a **NeuralVerse-themed** transmission: ASCII sigil, live stats, flagship ships, stack chips, experience timeline, and link channels. Optional **interactive mode** lets you pick sections from the terminal.

```
╔═══════════════════════════════════════════════════════════╗
║  NEURAL  VERSE  TRANSMISSION  (ember gradient)          ║
╚═══════════════════════════════════════════════════════════╝

  Felix-Ayush · Ayush Kumar
  DevRel · AI Security · Agentic AI · Runtime Governance

  $ whoami
  > I build bridges between builders and technology...

  $ cat ./now.txt
  > Building RuntimeWall — security-first runtime for autonomous AI agents
  ...
```

> Add a screenshot: run `npm start`, capture terminal, save as `docs/screenshot.png`, and embed here.

---

## Features (what makes this different)

| Feature | ayush-verse | Typical npx card |
|--------|-------------|------------------|
| Theme | NeuralVerse / ember uplink | Generic resume dump |
| Boot animation | Spinner handshake sequence | Static print |
| Interactive | Menu channels `1-6` | Often read-only |
| Dual runtime | **Node + Python** | Usually JS only |
| CI template | GitHub Action scaffold + template repo | Rare |
| JSON export | `--json` for tooling | Uncommon |

Inspired by the *idea* of [npx business cards](https://github.com/jackboberg) — **implementation, art, copy, and UX are original** to this repo.

---

## CLI options

### npm / npx

```bash
npx ayush-verse                 # full card + interactive menu
npx ayush-verse --no-boot       # skip boot animation
npx ayush-verse --no-menu       # no interactive prompt
npx ayush-verse --json          # machine-readable profile
npx ayush-verse -s 3            # section only (flagship)
```

### Python

```bash
ayush-verse
ayush-verse --no-boot
ayush-verse --json
```

---

## Build your own (anyone can)

1. **Use this template** — GitHub → **Use this template** → create your repo.
2. Edit profile data:
   - Node: `packages/cli/src/data.js`
   - Python: `python/src/ayush_verse/data.py`
   - Art: `packages/cli/src/art.js` (create **your** sigil)
3. Change `name` in `package.json` and `python/pyproject.toml` to a **unique** npm/PyPI name.
4. Publish — see [docs/PUBLISHING.md](docs/PUBLISHING.md).

### GitHub Action scaffold

```yaml
- uses: Ayush7614/ayush-verse-card/.github/actions/verse-card-scaffold@main
  with:
    card-name: my-verse-card
    display-name: Your Name
    github-handle: your-handle
```

Or run workflow **Example — scaffold your own card** from the Actions tab.

---

## Project layout

```
ayush-verse-card/
├── packages/cli/          # npm CLI (npx ayush-verse)
├── python/                # PyPI package (ayush-verse)
├── .github/
│   ├── actions/verse-card-scaffold/
│   └── workflows/         # CI, publish npm/pypi
├── template/              # GitHub template starter files
└── docs/
```

---

## Publishing (maintainers)

1. Add secrets: `NPM_TOKEN`, `PYPI_API_TOKEN`
2. Create GitHub Release `v1.0.0`
3. Workflows publish to npm and PyPI

Details: [docs/PUBLISH_STEP_BY_STEP.md](docs/PUBLISH_STEP_BY_STEP.md) (start here) · [docs/PUBLISHING.md](docs/PUBLISHING.md)

---

## Star & credit

If this helped you ship your own card:

- ⭐ **Star** [github.com/Ayush7614/ayush-verse-card](https://github.com/Ayush7614/ayush-verse-card)
- Do **not** republish this design as your own — fork, rebrand, and make it yours
- Link back when you use the template (appreciated, not required by MIT)

---

## Connect

| | |
|---|---|
| GitHub | [@Ayush7614](https://github.com/Ayush7614) |
| NeuralVerse | [neural-verse-peach.vercel.app](https://neural-verse-peach.vercel.app/) |
| Portfolio | [ayushbuilds-dev.vercel.app](https://ayushbuilds-dev.vercel.app/) |
| LinkedIn | [ayush-kumar-984443191](https://www.linkedin.com/in/ayush-kumar-984443191/) |

**© 2026 [Ayush Kumar](https://github.com/Ayush7614)** · MIT License · built with curiosity · shipped in the open
