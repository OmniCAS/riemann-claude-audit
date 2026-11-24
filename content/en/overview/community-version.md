The first commit of the community repository is identical to the published archive; later commits delete files the proof does not use and shorten proofs. Up to the latest community commit recorded here (2026-11-22), 10,930 files under `src` changed: 10,905 deleted as unused, 24 modified and 1 added (`Challenge.lean`); 812,249 lines were deleted and 366 inserted in all. The number of files drops from 175,187 to 164,283 and the number of lines from 17,374,215 to 16,562,332. In `Main.lean` and `Statements.lean` only the imports changed: `Main` imports `MainTheorems` instead of `MainTheoremsAll`, dropping the unused class-number files, and `Statements` imports `Mathlib.NumberTheory.LSeries.DirichletContinuation` instead of all of Mathlib. The text of the five statements is identical {{status:code-review}}.

| | Original code | Community version |
|---|---|---|
| `.lean` files | 175,187 | 164,283 |
| Lines | 17,374,215 | 16,562,332 |

## The two versions side by side

The table gives the size of the two versions. The subsections below are not written yet; this list only says what they will contain:


- The two versions and their commits
- The 10,905 deleted files, by directory (the deleted share in the dependency graph)
- The 24 modified files and the shortened proofs
- The added `Challenge.lean`
- The import changes in `Main.lean` and `Statements.lean`
- What changes for the conclusions of this book

## Sources

- The community repository: <https://github.com/leanprover-community/riemann-hypothesis>, first commit `40e56bab026552e089d7afcfeff08d2defb9c005`, latest commit recorded by us `7cce738ba719a32964ca3822d0994f4c6952c7ae` (cloned 2026-11-22).
- The archive: `src/Main.lean`, `src/Statements.lean`.
