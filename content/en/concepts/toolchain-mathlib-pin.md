## Content

What a Lean formalisation means depends on the versions of Lean and Mathlib it uses: kernel fixes, the behaviour of tactics, and the details and names of Mathlib's definitions all change between versions ([[lean-4]], [[mathlib]]). So the code this book explains is pinned together with its toolchain.

### The pins of the readable and compact editions

The two folders `grh/` and `grh-compact/` at the pinned commit of the rewriting's repository use the same pins:

- The toolchain file `lean-toolchain` reads `leanprover/lean4:v4.35.0`.
- The build file `lakefile.toml` requires one dependency: Mathlib from the official repository, pinned to one commit (see the sources). The manifest `lake-manifest.json` records the commits of Mathlib and of its eight transitive dependencies (plausible, LeanSearchClient, import-graph, ProofWidgets, aesop, quote4, batteries, lean4-cli), all pointing to the official repositories.
- The build file sets a few options for all files: no automatic implicit arguments, `maxSynthPendingDepth = 3`, `maxHeartbeats = 4000000`, one printing option, and the thread stack size `--tstack=400000` ([[global-settings]]).

The README gives the build steps as `lake exe cache get` (which downloads the precompiled cache of the pinned Mathlib), `lake build`, and then `lake env lean scripts/PrintAxioms.lean` to list the axioms of the five theorems. On a machine with 12 cores and 24 GB of memory a build takes one to two hours, and about 85 minutes more without the Mathlib cache.

### The pins of the original archive

The original archive pinned Lean v4.33.1 and the Mathlib commit of the tag v4.33.1. At the time the comparison tool `lake comparator` existed only from Lean 4.35 on, so the community's procedure built and exported with v4.33.1 and checked the export with the tools of v4.36.0; the exporter lean4export was taken at tag v4.33.0 and compiled with v4.33.1. On 22 November 2026 the community repository moved the original code as a whole to Lean and Mathlib v4.36.0, which made it another body of code ([[community-repo-drift]]).

The v4.35.0 pinned by the readable edition already ships the comparison tool, so build, export and comparison can use one version, with no change of version in between.

## Example

| Object | Lean | Mathlib | Basis |
|---|---|---|---|
| readable edition `grh/`, compact edition `grh-compact/` | v4.35.0 | the pinned commit | `lean-toolchain` and `lake-manifest.json` of both folders |
| the rebuild in Appendix E of the main text | 4.35.0 (Lake 5.0.0) | the same commit | the table of versions in Appendix E.1 |
| the original archive | v4.33.1 | tag v4.33.1 | the archive's `lean-toolchain` and manifest |
| the community repository's procedure of 2026-11-22 | build and export v4.33.1, comparison v4.36.0 | tag v4.33.1 | the README of the community repository (the paragraph "Two Lean versions") |
| the community repository after PR #66 | v4.36.0 | v4.36.0 | repo-community-pr66 |

The Mathlib names and file paths cited in this book all refer to the Mathlib commit pinned by the readable edition.

## Role in this problem

Pinning the versions gives a definite answer to "which Mathlib and which kernel are being read". The final statements use only Mathlib's definitions ([[main-file]]), and the comparison tool only guarantees that the solution proves the statements of the challenge file; it cannot detect a modified Mathlib. So knowing which official commit is used is a precondition for reading the statements. Which checks others have run on this toolchain is in [[community-checks]].

## Sources

- repo-grh-lean, commit `72fead102f663d5c7a407964a13dc0cf9d977207`: `grh/lean-toolchain`, `grh/lakefile.toml`, `grh/lake-manifest.json` (Mathlib `56a005855ea17e0b0958f73ec801ae140b0a1679`; plausible `dfa4f381`, LeanSearchClient `d6b4c7be`, import-graph `a41f0e9a`, ProofWidgets `df72b022`, aesop `4a174c49`, quote4 `dce0ad79`, batteries `66e46918`, lean4-cli `c24fe607`); the files of the same names in `grh-compact/`; the section "Build" of `README.md` and `grh/README.md`.
- Liu, *The Rhythm of Primes*, Appendix E.1 (page 490: Lean 4.35.0 at commit `eb6cafb7290e8bd5f2937522d8d804f58f02bafc`, Lake 5.0.0, the Mathlib commit).
- The original archive: alpoge-lean-archive (Lean and Mathlib v4.33.1; Mathlib commit `0df444a360eaa60ab8c11dca51a86af692955474`).
- The community repository (repo-community), its README of 2026-11-22 ("Checking it") and the sections "Lean version" and "Tools" of its verification notes (repo-community-notes); repo-community-pr66.
- Kernel fixes: blog-demoura-postmortem; several independent kernels: blog-demoura-verified-kernels.
