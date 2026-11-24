## Content

The archive pins the toolchain to Lean v4.33.1 (released 2026-08-21), and Mathlib to the commit of the official repository that tag v4.33.1 points to; the eight other packages of the manifest point to commits on the main branches, or at a version tag, of their official repositories ([[lake-build-system]], [[build-configuration]]). All the commit hashes are listed in the Sources of [sources, versions and hashes](#/provenance).

Two checks show that these pins are clean {{status:third-party}}. The community repository compared each pin of the manifest with the repository on GitHub: the Mathlib commit is one commit on top of tag v4.33.0 (which is on the main branch) and changes only the toolchain file; the commits of the other packages are all on their main branches. The MIT verification record compared the \(8{,}322+378\) compiled files of Mathlib and its dependencies produced by the build with Mathlib's official cache, and they agree byte for byte. So the Mathlib used in the build is the published version, unaltered; this matters because the final statements use exactly Mathlib's definitions, and the comparator cannot detect an altered Mathlib.

On the timeline of the kernel fixes of 2026, v4.33.1 sits in the middle: it contains the kernel fixes made after the bug hunt of summer 2026, but not the runtime fixes of 4.34.1 ([[kernel-soundness-bugs]]).

### Versions of the checking tools

The tools used by the various checks are of different versions, which needs care in several places {{status:third-party}}:

1. The export tool lean4export has tag v4.33.0 but must be compiled with v4.33.1, because Lean refuses to read compiled files written by a different build, and the export tool has to read the archive's.
2. `lake comparator`, its kernel and the checkers released with it belong to v4.36.0; so third parties first build and export under v4.33.1 and then check the export with the tools of v4.36.0.
3. The lean4lean of v4.36 cannot read exports produced by v4.33.1, because a definition of the core library changed in v4.36; lean4lean was therefore taken from its main branch, compiled with v4.33.1, and used to replay the compiled files module by module.
4. For its endgame check the book used the v4.33.0 tags of the comparator and of lean4export, built with v4.33.1, with the same Mathlib pin as the archive ([our comparator check](#/our-check)).

## Example

The pin of Mathlib can be re-checked like this: in a clone of Mathlib, compare tag v4.33.0 with the commit pinned by the archive; the only difference is the toolchain file; then confirm that tag v4.33.0 is an ancestor of the main branch. Both steps read only the git history and need no trust in the archive.

## Role in this problem

Pinning gives a definite answer to "which Mathlib and which kernel were checked", so third-party builds can be reproduced ([[third-party-build]]). It also decides the weight of the evidence: the same proof accepted by the kernel of v4.33.1 and accepted by the kernel of v4.36.0 and by independent checkers carry different weight; of the latter, the official kernel's pass over the complete export is still running ([[official-kernel-pending]]). The community repository after its upgrade to v4.36.0 is a different piece of code and needs to be verified again ([[lean-module-system]]).

## Sources

- Archive (alpoge-lean-archive): `lean-toolchain`, `lake-manifest.json`, `lakefile.toml`.
- repo-community-notes, sections "Dependencies", "Lean version" and "Tools" (the comparison of each pin, the Mathlib commit changing only the toolchain file, the release date of v4.33.1 and its fixes, how lean4export and lean4lean were compiled).
- verify-mit-sutherland (the comparison of Mathlib's compiled files with the official cache, status at 2026-11-22 04:35 UTC).
- The book's endgame check: this repository's `lean/README.md`; the commits of the tools are in the Sources of [our comparator check](#/our-check).
