#!/bin/sh
cd "$(dirname "$0")/workflows" || exit 1

unpinned=$(grep -nE '^[[:space:]-]*uses:' ./*.yml | grep -vE 'uses: [^@ ]+@[0-9a-f]{40}( |$)')
[ -z "$unpinned" ] && exit 0

echo "$unpinned" >&2
echo "Pin these actions to a full commit ID. A tag like v7 can be moved to different code." >&2
exit 1
