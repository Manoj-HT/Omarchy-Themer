#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

setsid gjs --module app.js >/dev/null 2>&1 < /dev/null &
disown
