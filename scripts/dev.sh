#!/usr/bin/env bash
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NODE22="$HOME/.volta/tools/image/node/22.22.3/bin/node"

if [ ! -x "$NODE22" ]; then
  NODE22="$(command -v node)"
  echo "Aviso: Node 22 no encontrado en Volta, usando $NODE22"
fi

cd "$ROOT"

exec concurrently -k \
  -n shell,angular,react,vue,api \
  -c blue,green,yellow,magenta,cyan \
  "node server.js" \
  "cd ../MF-movie-angular && $NODE22 ./node_modules/@angular/cli/bin/ng.js serve --port 4200 --serve-path /catalog" \
  "cd ../MF-Movies-React && $NODE22 ./node_modules/vite/bin/vite.js --port 5173 --mode orchestrator" \
  "cd ../MF-Watchlist-Vue && $NODE22 ./node_modules/vite/bin/vite.js --port 5174 --mode orchestrator" \
  "cd ../MF-Watchlist-Vue && node server.js"
