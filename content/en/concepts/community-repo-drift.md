## Content

The Lean community opened a shared repository for this formalisation. It is closely related to the code this book explains, but it is not the same code, and it keeps changing.

### The history of the community repository

The repository was set up on 20 November 2026, the day of the announcement. Its first commit is word for word the source of the original archive; later commits added a challenge file that imports only Mathlib, the configuration of the comparison tool, the list of declarations to export, verification notes, a build cache and continuous integration on volunteer machines. Merged pull requests then changed the original code itself, mainly by deleting files the proof does not use and by shortening proofs. A merge on 22 November moved the code as a whole to Lean and Mathlib v4.36.0 and to the module system, deleting 15,068 unreachable files, with the challenge file unchanged byte for byte. The original code is kept in a separate frozen mirror.

After 25 November the main branch of the repository switched to the layout of the rewriting, and it has kept changing. This book explains the readable edition at the pinned commit of the rewriting's repository, and does not follow the community's main branch ([[three-editions]]).

### Names drift

The same mathematical object often has different names in different versions of the code; as the community's main branch keeps changing, the names will change again. So the book always cites a Lean declaration together with the pinned commit, and a cited name holds only for that commit.

## Example

The three pairs below are all taken from fixed versions, and show that drifting names are the rule.

| Object | Name in one version | Name in another |
|---|---|---|
| the proof of non-vanishing on the half-plane | original archive: `UpperTheory.FinalTheorems.everyCharacter` | readable edition: `New.grh` |
| Theorem A | compact edition: `Data.short_forms` (in `New/Endgame/ShortAndEnough.lean`) | readable edition: `D.span_short_integralRamified_eq_top` and `D.indexLe_normalizedPoincare` (in `New/Reduction/ShortAndEnough.lean`) |
| the ring \(B^+[1/\mu]\) | compact edition: `Bcris` | readable edition: `Bmax`, with the same definition `Away (algebraMap _ BPlus mu)` |

The main inequality itself is written differently. The readable edition states, in `New/Reduction/MainInequality.lean`,
\[
m\cdot\mathrm{rem}\le f\,a\,(\log b)^5
\]
(`D.m * D.totalRemainder ≤ D.f * D.a * D.logB ^ 5`); the compact edition, in `New/Main.lean`, writes the right side as \((\log b)^2\cdot\mathcal B\), where \(\mathcal B=f\,a\,(\log b)^3\) is a separately named quantity (`D.m * D.remainder ≤ D.logB ^ 2 * D.budget`). It is the same inequality, with different names and grouping ([[main-inequality]]).

## Role in this problem

The Lean names and paths in the sources of every page refer to the files of the readable edition at the pinned commit. A reader who cannot find a name on the community's main branch or in the compact edition should go back to the pinned commit; the mathematical statements of the book do not change with the names.

## Sources

- The community repository: repo-community (its first commit `40e56bab026552e089d7afcfeff08d2defb9c005` is word for word the archive); `README.md` and `verification/NOTES.md` in the copy of 2026-11-22 (section "Source": the files added, the later deletions); repo-community-pr66 (move to v4.36.0, 15,068 files deleted, challenge file unchanged); repo-community-issue56 (the proposal to separate "verification as published" from "clean-up") and repo-mirror-original (the frozen mirror that came of it); the note of the entry repo-community (from 25 November the main branch has the layout of the rewriting and keeps changing).
- The names compared, at commit `72fead102f663d5c7a407964a13dc0cf9d977207` of repo-grh-lean: `grh/src/New/Reduction/OneSidedBound.lean` (`New.grh`), `grh/src/New/Reduction/ShortAndEnough.lean`, `grh/src/New/Reduction/MainInequality.lean` (`New.star_inequality`), `grh/src/Lib/PadicHodge/PeriodRings/CrystallineRings.lean` (`Bmax`); `grh-compact/src/New/Endgame/ShortAndEnough.lean` (`Data.short_forms`), `grh-compact/src/New/Main.lean` (`star_inequality`, in the root namespace), `grh-compact/src/Lib/PadicHodge/PeriodRings/AmaxStructure.lean` (`Bcris`). The name in the original archive: the copy of the community repository of 2026-11-22, `src/Supplements/Kernels/MainTheorems.lean`.
