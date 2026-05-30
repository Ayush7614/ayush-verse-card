#!/usr/bin/env bash
# Quick local scaffold — edit profile.json then copy template hints
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${1:-./my-verse-card}"
CARD="${2:-my-verse-card}"
NAME="${3:-Your Name}"
HANDLE="${4:-your-handle}"

mkdir -p "$OUT"
cp -R "$ROOT/template/"* "$OUT/"
cat > "$OUT/profile.json" <<EOF
{
  "packageName": "${CARD}",
  "displayName": "${NAME}",
  "githubHandle": "${HANDLE}",
  "tagline": "Your tagline"
}
EOF
echo "Scaffolded at $OUT — next edit packages/cli/src/data.js and python data.py"
