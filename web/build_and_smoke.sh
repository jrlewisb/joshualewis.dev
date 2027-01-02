#!/bin/sh
set -eu
cd "$(dirname "$0")"

./build.sh
container=$(docker run --rm --detach --publish 8080:80 joshualewis.dev)
trap 'docker stop "$container" >/dev/null' EXIT
sh scripts/smoke-test.sh http://localhost:8080
