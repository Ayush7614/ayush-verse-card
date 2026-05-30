#!/usr/bin/env bash
# Local publish helper — requires npm login + PyPI token
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "=== ayush-verse publish helper ==="
echo ""

publish_npm() {
  cd "$ROOT"
  if ! npm whoami &>/dev/null; then
    echo "Not logged into npm. Run: npm login"
    echo "  (use your npm username + token as password)"
    exit 1
  fi
  npm test
  npm publish --dry-run
  read -r -p "Publish to npm as $(npm whoami)? [y/N] " ans
  [[ "${ans,,}" == "y" ]] || exit 0
  npm publish --access public
  echo "✓ npm: https://www.npmjs.com/package/ayush-verse"
}

publish_pypi() {
  cd "$ROOT/python"
  VENV="$ROOT/python/.venv-publish"
  python3 -m venv "$VENV"
  # shellcheck source=/dev/null
  source "$VENV/bin/activate"
  pip install -q --upgrade build twine
  rm -rf dist build *.egg-info
  python -m build
  echo ""
  echo "PyPI upload — username: __token__  password: your pypi-... token"
  read -r -p "Upload to PyPI? [y/N] " ans
  [[ "${ans,,}" == "y" ]] || exit 0
  python -m twine upload dist/*
  deactivate
  echo "✓ PyPI: https://pypi.org/project/ayush-verse/"
}

case "${1:-}" in
  npm) publish_npm ;;
  pypi) publish_pypi ;;
  all) publish_npm; publish_pypi ;;
  *)
    echo "Usage: $0 {npm|pypi|all}"
    echo ""
    echo "  npm  — publish packages/cli to registry (npx ayush-verse)"
    echo "  pypi — build + upload python/ (pipx run ayush-verse)"
    echo "  all  — both"
    echo ""
    echo "Full guide: docs/PUBLISH_STEP_BY_STEP.md"
    exit 1
    ;;
esac
