#!/bin/sh
cd "$(dirname "$0")" || exit 1
docker build -t joshualewis.dev .
