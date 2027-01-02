#!/usr/bin/env bash
# This script checks, that the right email address is used for commits.
# It is used in our PR checks.
# This prevents wrong local configurations.
set -euo pipefail

DEFAULT_RANGE="origin/main..HEAD"

get_expected_email() {
    case "$1" in
    "Sebastian Kuxhaus") echo "sebastian@kuxhaus.de" ;;
    "Samantha Kuxhaus") echo "samantha@kuxhaus.de" ;;
    *) echo "" ;;
    esac
}

usage() {
    echo "Usage: $0 [commit-range]"
    echo
    echo "Default commit range: $DEFAULT_RANGE"
    echo "The <commit-range> is an argument to git log."
    echo
    echo "Examples:"
    echo "  $0"
    echo "  $0 HEAD~1..HEAD"
    echo "  $0 origin/main..HEAD"
    echo "  $0 HEAD"
}

if [[ $# -eq 1 && ( "$1" == "-h" || "$1" == "--help" ) ]]; then
    usage
    exit 0
fi

if [[ $# -gt 1 ]]; then
    echo "Error: Exactly one commit range is required." >&2
    usage >&2
    exit 2
fi

COMMIT_RANGE="${1-$DEFAULT_RANGE}"
if [[ -z "$COMMIT_RANGE" ]]; then
    echo "Error: Commit range must not be empty." >&2
    usage >&2
    exit 2
fi

FAILED=0

validate_email() {
    local hash="$1"
    local role="$2"
    local name="$3"
    local email="$4"
    local expected
    expected="$(get_expected_email "$name")"

    if [[ -n "$expected" && "$email" != "$expected" ]]; then
        echo "::error::Commit $hash: Invalid $role email for $name. Expected $expected, got $email"
        FAILED=1
    fi
}

COMMITS=$(git log "$COMMIT_RANGE" --format='%H|%an|%ae|%cn|%ce')
while IFS='|' read -r hash author_name author_mail commiter_name commiter_mail; do
    validate_email "$hash" "author" "$author_name" "$author_mail"
    validate_email "$hash" "committer" "$commiter_name" "$commiter_mail"
done <<<"$COMMITS"

exit "$FAILED"
