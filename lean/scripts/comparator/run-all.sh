#!/usr/bin/env bash
# Run `comparator` on every challenge/solution pair of this repository that can be checked here:
#   comparator/endgame.json   the five final statements of the claimed proof follow from the
#                             half-plane non-vanishing of all Dirichlet L-functions (taken as a
#                             hypothesis; the hypothesis itself is NOT checked)
#
# comparator/full-development.json is not listed: it is meant to be run inside the original
# archive (see README.md), not in this repository.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
for config in comparator/endgame.json; do
  echo "=== $config"
  "$ROOT/scripts/comparator/run.sh" "$config"
done
