# NeuralVerse Card Scaffold

Composite GitHub Action to bootstrap metadata for your own terminal business card.

## Usage

```yaml
jobs:
  setup:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: Ayush7614/ayush-verse-card/.github/actions/verse-card-scaffold@main
        with:
          card-name: my-verse-card
          display-name: Your Name
          github-handle: your-handle
          tagline: "Builder · OSS"
          output-dir: verse-card
```

## Inputs

| Input | Required | Description |
|-------|----------|-------------|
| `card-name` | yes | npm/PyPI package name |
| `display-name` | yes | Shown on the card |
| `github-handle` | yes | GitHub username |
| `tagline` | no | One-liner |
| `output-dir` | no | Output folder (default: `verse-card`) |

After scaffolding, edit `data.js` / `data.py` and publish under **your** package name.
