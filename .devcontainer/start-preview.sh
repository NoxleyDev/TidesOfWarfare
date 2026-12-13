#!/usr/bin/env bash
set -euo pipefail

# The browser client can run single-player games without a game-server
# process. The official API is used only by the surrounding account/menu
# features that still exist in this unmodified preview.
if curl --silent --fail http://127.0.0.1:9000/ >/dev/null; then
  exit 0
fi

nohup env \
  DOMAIN=openfront.io \
  VITE_HOST=lan \
  SKIP_BROWSER_OPEN=true \
  npm run start:client -- --host 0.0.0.0 \
  > /tmp/tidesofwarfare-vite.log 2>&1 \
  </dev/null &
