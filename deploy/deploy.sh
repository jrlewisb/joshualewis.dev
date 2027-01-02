#!/bin/sh
set -eu
cd "$(dirname "$0")/.."

server=joshualewis.dev
folder=/srv/joshualewis.dev

git fetch --quiet origin main
commit=$(git rev-parse "${1:-origin/main}")

scp deploy/compose.yaml "$server:$folder/"
ssh "$server" "
  cd $folder &&
  TAG=$commit docker compose pull &&
  echo TAG=$commit > .env &&
  docker compose up --detach --wait
"
web/scripts/smoke-test.sh "https://$server"
