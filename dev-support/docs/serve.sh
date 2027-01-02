#!/usr/bin/env bash
# Run the Zensical development server in the local environment
set -euo pipefail

SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
ROOT_DIR=$(cd "${SCRIPT_DIR}/../.." && pwd)
cd "$ROOT_DIR"

if [ ! -d "${SCRIPT_DIR}/.venv" ]; then
    echo "Creating virtual environment..."
    "${SCRIPT_DIR}"/setup.sh
fi

source "${SCRIPT_DIR}/.venv/bin/activate"
zensical serve --config-file zensical.toml --open
