#!/bin/sh

set -eu

if [ "$#" -eq 0 ]; then
  echo "No command provided to use-repo-node.sh" >&2
  exit 1
fi

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/../.." && pwd)
NODE_VERSION=$(tr -d '[:space:]' < "$REPO_ROOT/.nvmrc")
NODE_BIN="$HOME/.nvm/versions/node/v$NODE_VERSION/bin"

if [ -x "$NODE_BIN/node" ]; then
  PATH="$NODE_BIN:$PATH"
  export PATH
fi

exec "$@"
