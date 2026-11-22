# Original code and the community version

The first commit of the community repository is identical to the published archive; later commits delete files the proof does not use and shorten proofs. Up to the latest community commit recorded here (2026-11-22), 10,930 files under `src` changed: 10,905 deleted as unused, 24 modified and 1 added (`Challenge.lean`); 812,249 lines were deleted and 366 inserted in all. The number of files drops from 175,187 to 164,283 and the number of lines from 17,374,215 to 16,562,332. In `Main.lean` and `Statements.lean` only the imports changed: `Main` imports `MainTheorems` instead of `MainTheoremsAll`, dropping the unused class-number files, and `Statements` imports `Mathlib.NumberTheory.LSeries.DirichletContinuation` instead of all of Mathlib. The text of the five statements is identical {{code-review}}.

| | Original code | Community version |
|---|---|---|
| `.lean` files | 175,187 | 164,283 |
| Lines | 17,374,215 | 16,562,332 |

## Planned sections

- The two versions and their commits
- The 10,905 deleted files, by directory (the deleted share in the dependency graph)
- The 24 modified files and the shortened proofs
- The added `Challenge.lean`
- The import changes in `Main.lean` and `Statements.lean`
- What changes for the conclusions of this site
