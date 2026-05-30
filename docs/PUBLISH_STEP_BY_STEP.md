# Publish ayush-verse — step by step

Two ways: **from your Mac (fastest)** or **GitHub Actions (automated on every release)**.

Package names (already reserved by you once published):
- **npm:** `ayush-verse` → users run `npx ayush-verse`
- **PyPI:** `ayush-verse` → users run `pipx run ayush-verse`

---

## Option A — Publish from your terminal (~10 min)

### A1. npm

1. Create an npm account (if needed): https://www.npmjs.com/signup  
   Link it to your GitHub if you use the same email as [@Ayush7614](https://github.com/Ayush7614).

2. Create an **Access Token** (classic or granular):
   - https://www.npmjs.com/settings/~YOUR_USERNAME/tokens  
   - Type: **Automation** (for CI) or **Publish** (for local)  
   - Copy the token once — you will not see it again.

3. In terminal:

```bash
cd /Users/ayushkumar/ayush-verse-card

# Login (paste token as password when prompted, username = npm username)
npm login

# Verify
npm whoami

# Preview what will be uploaded
npm publish --dry-run

# Go live
npm publish --access public
```

4. Test:

```bash
npx ayush-verse@1.0.0 --no-menu --no-boot
```

5. Open: https://www.npmjs.com/package/ayush-verse

---

### A2. PyPI

1. Create account: https://pypi.org/account/register/

2. Create API token:
   - https://pypi.org/manage/account/token/  
   - Scope: **Entire account** (first publish) or project `ayush-verse` after first upload  
   - Copy token (`pypi-...`).

3. In terminal:

```bash
cd /Users/ayushkumar/ayush-verse-card/python

python3 -m pip install --upgrade build twine

python3 -m build

# Upload (username __token__, password = your pypi- token)
python3 -m twine upload dist/*
```

When prompted:
- **Username:** `__token__`
- **Password:** paste full token including `pypi-` prefix

4. Test:

```bash
pipx run ayush-verse --no-boot
```

5. Open: https://pypi.org/project/ayush-verse/

---

### A3. Update README badges (after both are live)

In `README.md`, replace static badges with:

```markdown
[![npm](https://img.shields.io/npm/v/ayush-verse?label=npm)](https://www.npmjs.com/package/ayush-verse)
[![PyPI](https://img.shields.io/pypi/v/ayush-verse?label=pypi)](https://pypi.org/project/ayush-verse/)
```

Remove the grey callout note under the badges. Commit and push.

---

## Option B — GitHub Actions (publish on Release)

Use this so every future `v1.0.1` release auto-publishes.

### B1. Add secrets to the repo

GitHub → **Ayush7614/ayush-verse-card** → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

| Secret name       | Value                          |
|-------------------|--------------------------------|
| `NPM_TOKEN`       | npm automation/publish token   |
| `PYPI_API_TOKEN`  | full PyPI token (`pypi-Ag...`) |

### B2. Create a GitHub Release

1. **Releases** → **Create a new release**  
2. Tag: `v1.0.0` (must match `version` in `package.json` and `python/pyproject.toml`)  
3. Title: `v1.0.0 — Initial publish`  
4. **Publish release**

This triggers:
- `.github/workflows/publish-npm.yml`
- `.github/workflows/publish-pypi.yml`

### B3. Or run workflows manually

**Actions** → **Publish to npm** → **Run workflow**  
**Actions** → **Publish to PyPI** → **Run workflow**

(Check the run log if anything fails.)

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| `403 Forbidden` npm | Wrong token, or package name owned by someone else |
| `ENEEDAUTH` | Run `npm login` or set `NPM_TOKEN` |
| npm 2FA required | Use **Automation** token, not password-only |
| PyPI `403` | Token scope must include new project upload |
| `Version already exists` | Bump version to `1.0.1` in both `package.json` and `pyproject.toml` |
| `npx` still shows old card | `npx clear-npx-cache` or `npx ayush-verse@latest` |

---

## Version bumps (v1.0.1+)

1. Edit version in **both** files:
   - `/package.json` → `"version": "1.0.1"`
   - `/python/pyproject.toml` → `version = "1.0.1"`
   - `/python/src/ayush_verse/__init__.py` → `__version__ = "1.0.1"`
2. Commit, push, create GitHub Release `v1.0.1` (Option B) or run `npm publish` + `twine upload` again (Option A).

---

**© Ayush Kumar** — after publish, share: `npx ayush-verse` and ask for a ⭐ on the repo.
