#!/usr/bin/env bash
# One-command deploy of this site to Vercel.
#   ./scripts/deploy.sh          -> preview deployment (a private test link)
#   ./scripts/deploy.sh --prod   -> production deployment (the real, public link)
set -euo pipefail
cd "$(dirname "$0")/.."

MODE="preview"; [[ "${1:-}" == "--prod" ]] && MODE="production"

echo "==> 1/5  Checking Node.js"
command -v node >/dev/null || { echo "Node.js is missing. Install it from https://nodejs.org (LTS) and run this again."; exit 1; }

echo "==> 2/5  Installing dependencies"
npm ci 2>/dev/null || npm install

echo "==> 3/5  Checking the site builds (this is what Vercel will run)"
npm run build

echo "==> 4/5  Checking the Vercel command-line tool"
if ! command -v vercel >/dev/null; then
  echo "     Installing Vercel CLI globally..."
  npm install -g vercel
fi
if ! vercel whoami >/dev/null 2>&1; then
  echo "     You are not logged in to Vercel. A browser window will open — sign in, then come back here."
  vercel login
fi

echo "==> 5/5  Deploying ($MODE)"
if [[ "$MODE" == "production" ]]; then
  vercel deploy --prod --yes
else
  vercel deploy --yes
fi

echo
echo "Done. The link above is your live site."
