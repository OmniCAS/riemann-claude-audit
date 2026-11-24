The first commit of the community repository is identical to the published archive; later commits delete files the proof does not use and shorten proofs. Up to the latest community commit recorded here (2026-11-22), 10,930 files under `src` changed: 10,905 deleted as unused, 24 modified and 1 added (`Challenge.lean`); 812,249 lines were deleted and 366 inserted in all. The number of files drops from 175,187 to 164,283 and the number of lines from 17,374,215 to 16,562,332. In `Main.lean` and `Statements.lean` only the imports changed: `Main` imports `MainTheorems` instead of `MainTheoremsAll`, dropping the unused class-number files, and `Statements` imports `Mathlib.NumberTheory.LSeries.DirichletContinuation` instead of all of Mathlib. The text of the five statements is identical {{status:code-review}}.

| | Original code | Community version |
|---|---|---|
| `.lean` files | 175,187 | 164,283 |
| Lines | 17,374,215 | 16,562,332 |

## The two versions side by side

**Commits.** The first commit of the community repository, `40e56bab`, is the archive's `lean` directory as it was published; the latest commit recorded by us is `7cce738b` (2026-11-22). The pull requests merged in between do three things: they delete files the proof does not use, shorten proofs, and move to Lean v4.36 and the module system ([[lean-module-system]]). The build and the checks of the community version are on [the third-party checks](#/third-party); everything this book says refers to the original code {{status:code-review}}.

**Deleted files, by top-level directory.** The table compares the files under `src` in the archive one by one with the file list of the latest community commit:

| Directory | Original files | Deleted | Share |
|---|---|---|---|
| `Development` | 141,928 | 10,865 | 7.7% |
| `Formalism` | 18,254 | 6 | 0.03% |
| `GroundTheory` | 8,507 | 8 | 0.1% |
| `ReciprocityTheory` | 3,845 | 1 | 0.03% |
| `CompanionTheory` | 2,027 | 0 | 0 |
| `PositivityTheory` | 449 | 23 | 5.1% |
| `Lemmata`, `BuildAid`, root | 174 | 0 | 0 |
| `Supplements` | 3 | 2 | — |

The deletions are concentrated in `Development/AbelianVarietyTheory` (9,905), `Development/AutomorphicSpectrum` (609) and `Development/AutomorphicArithmetic` (351). The two files deleted from `Supplements` are `MainTheoremsAll` and `MainTheoremsCritical`: `MainTheorems`, which holds the final theorems, does not import them.

**Modified and added files.** 24 files are modified, shortening proofs and adjusting imports; we have not compared these proofs one by one. The added `Challenge.lean` is the challenge file the community version wrote for comparator.

**The import changes.** `Main.lean` imports `MainTheorems` instead of `MainTheoremsAll`, and `Statements.lean` imports only `Mathlib.NumberTheory.LSeries.DirichletContinuation`; neither change alters the text of the statements ([[main-file]]).

**What changes for the conclusions of this book.** The five final statements are word for word the same, so the judgement on the faithfulness of the statements applies to both versions. That the deleted files are not in the proof of the final theorems is guaranteed by the community version building the same theorems, not by a check of ours {{status:third-party}}. The declarations cited in this book were all checked against the original code; a few of them lie in files the community version deleted (for instance `MainTheoremsAll`), and these citations hold for the original code.

## Sources

- The community repository: <https://github.com/leanprover-community/riemann-hypothesis>, first commit `40e56bab026552e089d7afcfeff08d2defb9c005`, latest commit recorded by us `7cce738ba719a32964ca3822d0994f4c6952c7ae` (cloned 2026-11-22).
- The archive: `src/Main.lean`, `src/Statements.lean`.
