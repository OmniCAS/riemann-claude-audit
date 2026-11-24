## Content

Recent versions of Lean introduced a **module system**: a file can declare itself a module, and then its imports and the visibility of its declarations must be written explicitly; the module decides which declarations, and which parts of them, are visible to the files importing it. The aims are stable interfaces and faster rebuilds: changing one proof need not recompile every file that depends on it. The module system changes elaboration and building, not the kernel: every declaration is still handed to the kernel where it is elaborated.

For verification, what matters is not the module system itself but the act of porting. Upgrading a development to a new Lean and Mathlib and switching to the module system produces a different piece of code: different versions of compiler and kernel, many files rewritten or shortened, some deleted. The builds, axiom checks, exports and independent checks done on the original code do not carry over to the port automatically; they have to be done again. The text of the final statements is unchanged, and so may be the challenge file of the statement comparison, but the proof object being checked is a different one.

## Example

On 2026-11-22 the community repository merged a port: Lean and Mathlib upgraded to v4.36.0, the module system adopted, 15,068 files unreachable from the final theorems deleted, and the final theorems now obtained through two other derivations; the challenge file, which imports only Mathlib, is byte-identical, and the modules of the port build with 0 failures. The repository's documentation states that there is no comparator run on record for the port yet {{status:unverified}}.

The port also has advantages: v4.36.0 contains runtime fixes that v4.33.1 lacks ([[kernel-soundness-bugs]]); building, exporting and checking can all be done in one version, whereas the original code was built and exported with v4.33.1 and then judged by the `lake comparator` and checkers of v4.36.0; and with the unreachable files deleted there is less code to read.

## Role in this problem

All statements of this book are about the original code, that is, the published archive, which is literally identical to the first commit of the community repository ([the original code and the community version](#/community-version)). Almost all third-party checks were also done on the original code. Each further clean-up of the community version needs to be verified again; until then, conclusions about the original code cannot be carried over to the community version, nor the other way round ([[open-questions]]).

## Sources

- repo-community-pr66 (upgrade to v4.36.0, the module system, deletion of 15,068 unreachable files, unchanged challenge file, build results); the README of repo-community (no comparator run on record for the port yet).
- The first commit of the community repository is literally the archive: repo-community-notes, section "Source".
- *The Lean Language Reference*, the part on modules.
