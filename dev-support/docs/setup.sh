#!/usr/bin/env bash
# setup a local environment to start the Zensical development server
set -euo pipefail

SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
cd "$SCRIPT_DIR"

python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
