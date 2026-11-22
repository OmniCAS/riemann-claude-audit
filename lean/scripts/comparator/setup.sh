#!/usr/bin/env bash
# Fetch and build the tools needed to run `comparator` on this project:
#   * leanprover/comparator   (the judge)
#   * leanprover/lean4export  (kernel-term exporter used by comparator)
# into $COMPARATOR_TOOLS_DIR (default: <repo>/lean/.tools, git-ignored).
#
# Tags. The project toolchain is leanprover/lean4:v4.33.1, but neither repository has a
# `v4.33.1` tag. Each repository is therefore checked out at the newest tag <= v4.33.1, which is
# `v4.33.0` for both (the same pins as the MIT / lean-kernel-challenge evaluator):
#   comparator  v4.33.0 = 3927ad383f208ae977c340a91c48ac9b497d2097
#   lean4export v4.33.0 = 15f6055e299ad5b89345e533cc2192f4cc00f659
# and built with the project toolchain (its `lean-toolchain` is overwritten with ours), so that
# lean4export reads the .olean files of this project (their headers are tied to the Lean version).
# If a `v4.33.1` tag is published later, it is used automatically.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TOOLS="${COMPARATOR_TOOLS_DIR:-$ROOT/.tools}"
TOOLCHAIN_TAG="$(sed -e 's/^.*://' -e 's/[[:space:]]*$//' "$ROOT/lean-toolchain")"
FALLBACK_TAG="v4.33.0"

command -v lake >/dev/null || { echo "error: lake not found on PATH (install elan)" >&2; exit 1; }

mkdir -p "$TOOLS"
for repo in comparator lean4export; do
  url="https://github.com/leanprover/$repo"
  if [ ! -d "$TOOLS/$repo/.git" ]; then
    if git ls-remote --exit-code --tags "$url" "refs/tags/$TOOLCHAIN_TAG" >/dev/null 2>&1; then
      tag="$TOOLCHAIN_TAG"
    else
      tag="$FALLBACK_TAG"
      echo "note: $repo has no tag $TOOLCHAIN_TAG; using $tag" >&2
    fi
    git clone --depth 1 --branch "$tag" "$url" "$TOOLS/$repo"
  fi
  # Build with the project's toolchain (see the comment at the top).
  cp "$ROOT/lean-toolchain" "$TOOLS/$repo/lean-toolchain"
  echo "== $repo @ $(git -C "$TOOLS/$repo" describe --tags --always) $(git -C "$TOOLS/$repo" rev-parse HEAD) (built with $(cat "$TOOLS/$repo/lean-toolchain"))"
  (cd "$TOOLS/$repo" && lake build)
done
echo "comparator tools ready in $TOOLS"
