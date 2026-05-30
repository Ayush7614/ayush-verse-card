# Publishing guide

## Fix README badges after first publish

Replace the static npm/PyPI badges in `README.md` with:

```markdown
[![npm](https://img.shields.io/npm/v/ayush-verse?label=npm)](https://www.npmjs.com/package/ayush-verse)
[![PyPI](https://img.shields.io/pypi/v/ayush-verse?label=pypi)](https://pypi.org/project/ayush-verse/)
```

Remove the callout note under the badges once both registries show a version.

## Prerequisites

- Unique package names on [npm](https://www.npmjs.com/) and [PyPI](https://pypi.org/) (e.g. `ayush-verse` — check availability before first publish).
- GitHub repo with this codebase.
- Two repository secrets:
  - `NPM_TOKEN` — npm automation token with publish rights
  - `PYPI_API_TOKEN` — PyPI API token for project `ayush-verse`

## npm

```bash
npm login
npm publish --dry-run   # preview tarball contents
```

On GitHub: create a **Release** (tag `v1.0.0`) → workflow `Publish to npm` runs automatically.

Manual: Actions → **Publish to npm** → Run workflow.

Users run:

```bash
npx ayush-verse
npx ayush-verse@latest --no-boot
```

## PyPI

```bash
cd python
pip install build twine
python -m build
twine upload dist/*   # first time: use API token
```

Release trigger publishes via `publish-pypi.yml`.

Users run:

```bash
pip install ayush-verse
ayush-verse

pipx run ayush-verse
```

## GitHub Marketplace action

1. Push `.github/actions/verse-card-scaffold/action.yml` to `main`.
2. Repo → **Actions** → publish as composite action (document in README).
3. Others reference:

```yaml
- uses: Ayush7614/ayush-verse-card/.github/actions/verse-card-scaffold@v1
  with:
    card-name: my-card
    display-name: Jane Doe
    github-handle: janedoe
```

## GitHub template repo

Settings → check **Template repository**. Users click **Use this template** to fork a clean copy.
