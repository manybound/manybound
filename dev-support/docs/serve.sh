#!/usr/bin/env bash
# Run the Zensical development server in the local environment
set -euo pipefail

SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
ROOT_DIR=$(cd "${SCRIPT_DIR}/../.." && pwd)

find_free_port() {
    python3 - <<'PY'
import errno
import socket

with socket.socket() as sock:
    try:
        sock.bind(("127.0.0.1", 8000))
    except OSError as exc:
        if exc.errno != errno.EADDRINUSE:
            raise
        sock.bind(("127.0.0.1", 0))
    print(sock.getsockname()[1])
PY
}

cd "$ROOT_DIR"

if [ ! -d "${SCRIPT_DIR}/.venv" ]; then
    echo "Creating virtual environment..."
    "${SCRIPT_DIR}"/setup.sh
fi

source "${SCRIPT_DIR}/.venv/bin/activate"

PORT=$(find_free_port)
if [ "$PORT" != 8000 ]; then
    echo "Port 8000 is in use; using localhost:${PORT} instead."
fi

zensical serve --config-file zensical.toml --dev-addr "localhost:${PORT}" --open
