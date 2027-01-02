#!/bin/sh
set -eu
site=${1:?Give the address of the site, such as http://localhost:8080}

expect() {
  status=$(curl --silent --output /dev/null --write-out '%{http_code}' \
    --retry 10 --retry-delay 1 --retry-all-errors "$site$1" || true)
  if [ "$status" != "$2" ]; then
    echo "FAIL $1 gave $status, expected $2" >&2
    exit 1
  fi
  echo "ok   $1 gave $status"
}

expect / 200
expect /admin 200
expect /no-such-page 404
