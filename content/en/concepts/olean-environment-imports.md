## Content

**Modules and `.olean`.** A `.lean` file is a module. Compiling it produces an `.olean` file, which serialises all declarations the module adds (the types and values of constants) together with auxiliary data (instance tables, `simp` sets, docstrings, notation and so on). Lake also writes an `.ilean` (index) and hash and trace files for each module, which decide whether recompilation is needed ([[lake-build-system]]).

**The environment.** The environment is the table of all constants at a given moment: name \(\mapsto\) universe parameters, type, value (for definitions and theorems). An `import M` at the top of a file reads `M`'s `.olean` and, recursively, everything `M` imports; this set of modules is the **import closure**, and the environment afterwards contains every declaration of every module in the closure.

**Two kinds of “dependency”.**

1. **Import closure** (file level): the modules a file imports transitively.
2. **Dependency cone** (definition level): the constants occurring in the type and proof term of a theorem, the constants occurring in their types and values, and so on recursively ([[dependency-cone]]).

The former decides “what was read in”, only the latter “what was used”; the two can differ a lot.

**Loading is not checking.** `import` does not rerun the [[lean-kernel|kernel]] when it reads an `.olean`; the declarations in it are taken as checked when they were compiled. To confirm the whole chain of dependencies one replays module by module (`leanchecker`), or exports the whole environment as text and has a checker check it from scratch ([[lean4export]], [[independent-checkers]]).

## Intuition

The import closure is like a book's bibliography, the dependency cone like the entries actually cited in the text. A file that says only `import Mathlib` “imports” all of Mathlib, but its proof may use a very small part of it. For a huge generated development, “some file is in the import graph” says almost nothing; to answer “which code is needed for the proof” one must look at the dependency cone at the level of definitions.

## Examples

**This book's endgame proof.** `lean/Challenge/Endgame.lean` and `lean/Solution/Endgame.lean` each have a single import, `import Mathlib`. This book wrote a small metaprogram on the pinned toolchain and counted, after loading Mathlib and this book's solution:

| Quantity | Number |
|---|---|
| Modules in the import closure (including Lean's core library and Mathlib's dependencies) | 10,499 |
| Constants in the environment | 771,150 |
| Dependency cone of the four endgame theorems (types and values closed recursively) | 57,151 constants in 1,843 modules |
| Of these, the cone of the definition `RiemannHypothesis` alone | 52,533 constants |

The dependency cone is about 7% of the environment, and most of it comes from the statement itself: the definition of `riemannZeta` uses the Hurwitz zeta function, Mellin transforms of Jacobi theta functions, measure and integration, and the proof adds only about 4,600 constants beyond that. Mathlib's own source directory has 8,311 `.lean` files, its build directory 8,322 `.olean` files.

**The archive.** The static import closure of `Main` covers all 175,187 modules ([[import-closure]]) {{status:code-review}}; according to community data, the dependency closure at kernel level has about 1.48 million constants, of which about 800,000 project declarations are used ([[dependency-cone-data]]) {{status:third-party}}. The full export file has 61,570,595,788 bytes, and con-leche checked 1,468,418 declarations from the export {{status:third-party}}. The community port deleted 15,068 unreachable files with the statements unchanged ([[dependency-cone-data]]) {{status:third-party}}.

## Role in this problem

- **Why “in the import graph” says little.** The import closure contains everything, so the “main chain” mark in the site's code graph only says that the subtree contains a file on the main chain ([code graph](#/code-graph)); dead code is judged by the dependency cone ([[dependency-cone]], [[dependency-cone-data]]).
- **Why checks replay or export.** Loading `.olean` files does not recheck them, so the third-party verification is split into per-module replay (`leanchecker`, all 175,187 modules passed) and independent checks of the full export ([[third-party-build]], [[independent-checker-results]]) {{status:third-party}}. This book's comparator run exports the challenge and the solution separately and has the kernel check them ([[endgame-reduction]]) {{status:certified}}.
- **Reproducibility of `.olean` files.** An `.olean` stores the absolute path of the build directory, so the hashes of a manifest reproduce only in the same directory; in a sandboxed rebuild 175,186 files agreed with the manifest, and the only one that did not, `LocModel.olean`, differs by 38 bytes in the names of constraint variables, with the export unaffected ([[nondeterministic-olean]]) {{status:third-party}}. Mathlib's `.olean` files are byte-identical to the official cache {{status:third-party}}.

## Common pitfalls

- **The size of the import closure is the size of the proof.** No; in the endgame example the two differ by a factor of more than ten, and the same holds in the archive.
- **Identical `.olean` files means checked.** Byte identity shows that the products are the same, not that anyone reran the kernel; checking is a separate step.
- **The dependency cone contains only the proof.** It also contains all definitions used by the statement; for this book's endgame theorems the statement is in fact the larger part.

## Sources

- *The Lean Language Reference*: modules, imports and environments.
- This repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`; the counting script for the dependency cone `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean` (run by this book on 2026-11-22, toolchain v4.33.1).
- Community repository: repo-community-issue2 (the import cone covers all modules), repo-community-issue6 (`.olean` hashes depend on the build directory), repo-community-pr66 (deleting unreachable files).
- MIT verification record (verify-mit-sutherland): size of the export, comparison of Mathlib's `.olean` files, comparison of sandboxed `.olean` files with the manifest, the con-leche result.
- Dependency data: data-shore-dependencies, zulip-depmap, data-kanani-explorer (kernel-level dependency closure and used declarations).
