## Content

The archive contains no `sorry` and no custom axiom, and its final theorem has no hypotheses, so every step of the route has a proof in the code. An end-to-end reconstruction reads these proofs from the Lean text into ordinary mathematics, down to classical statements or named published theorems; where it does not reach the bottom it marks off seven **internal packages** PC-1 to PC-7. An internal package is a group of theorems whose statements, places of use, top level of proof and mechanism are known, and whose earliest unread proof has been located, but whose proof bodies have not been read as mathematics. They are not gaps in the code: the code has proofs, checked by machine by third parties {{status:third-party}}; but they are still gaps in the written proof.

| Package | Mathematical content | Use on the route | Earliest unread declaration | Size (the reconstruction's estimate) |
|---|---|---|---|---|
| [[package-pc1-local-hodge-tate|PC-1]] | the local integral Hodge–Tate and finite flat package at good primes | uniformity in the level of the mean-slope bound, entering the covolume bound and (A4) | `FamEx.TestPt.testFacts` | medium to major, the largest |
| [[package-pc2-tower-covolume|PC-2]] | the cutoff tower of integral models and the global assembly of covolumes | the axioms of the tower and the fields of the covolume bound other than the height | `exists_good_tower` | medium |
| [[package-pc3-wach-modules|PC-3]] | the Wach-module calculus shared by two local lifting theorems | the exponents of (LN) on interlaced arcs, that is, the loss at the twisted places | `LevC.secCrit_all`, `expCrit_D'` | medium, many lines |
| [[package-pc4-finite-place-seesaw|PC-4]] | the harmonic analysis at finite places behind the seesaw values | the double-step constants \(c_V(j)\), entering the Bessel identity | `GlobalTheory.TriStep.tri` | medium |
| [[package-pc5-lattice-counting|PC-5]] | mean counts of sublattices over a genus | the dimension clause of near-orthogonality and (LIRR) | `count_terms_gramClass_over_sublattice` | medium |
| [[package-pc6-record-construction|PC-6]] | the construction of the records and the slope bound for the target lattice | the existence of the records, and the slope of the target lattice in (A4) | `fun0Fit_of_leaves` | medium |
| [[package-pc7-small-leaves|PC-7]] | two marking theorems for theta series with level structure and seven integrality producers | the integral crystalline lattices used at the twisted places | `Dict.DualMark.dual_marking` | small to medium |

The text of the reconstruction calls its seventh item "small leaves" and groups the two marking theorems with small leaves from several places; its status files make the seventh item the markings and integrality producers and sort the small leaves, none of which involves a new mechanism, into five groups SL-1 to SL-5. This book counts as the status files do; where route pages cite "internal package PC-7" of §1.3 for small leaves of rank-four automorphy or of patching, they mean the seventh item of the text, that is, SL-2 and SL-4 below. The five groups are: the flag heights and test leaves of the covolume bound (SL-1); the standard leaves of the rank-four automorphy argument (SL-2); the frame lemmas of the model algebra on the side of near-orthogonality (SL-3); producers of the kind of patching and growth bounds (SL-4); and bookkeeping, including a choice between two versions of one statement, a budget inequality with margin and the trace of the existence route up to the final theorem (SL-5).

Two checks of compatibility of constants are also open. One lies between PC-5 and PC-6: the gap supply of the counting engine needs the family constants to satisfy \(C_\ell\ge2C\) and \(\log\operatorname{rd}_E\le L/C_\ell\), that is \(C_\ell\ge1.6\cdot10^{15}(C_g+4)\) when \(C=8\cdot10^{14}(C_g+4)\), together with the other conditions on the records. The other lies inside PC-5: the level idempotents of the dimension clause of near-orthogonality must be compatible with a hypothesis on near-unipotent elements.

Beyond the internal packages there is a second layer: the reconstruction stops at many named published theorems, whose forms in the archive have not yet been compared with their sources in both directions. That is the boundary with the literature; it is disjoint from the packages, see [the formalized classical theorems](#/book/part-literature).

## Evidence and scope

The book located the seven earliest unread declarations in the archive, in the files of the table below. Their modules are all in the import closure of the final theorems, but the closure contains every module of the archive, so this gives no evidence; that they are on the route rests on the reconstruction's trace of callers. The line counts are those of the files, counted by the book; for the total size of a package there is only the reconstruction's estimate.

| Package | Lines of the file holding the declaration | Size given by the reconstruction |
|---|---|---|
| PC-1 | 137 | the import closure of its proof directory has at most 779 files and 50,664 lines |
| PC-2 | 146 | medium; one of its leaves has 361 lines |
| PC-3 | 183 and 69 | at least about ten thousand lines on the side of Theorem \(B\), one file of 2,688 lines |
| PC-4 | 145 | about 3,000 lines in its first group; its namespaces have at most 391 files and 53,166 lines |
| PC-5 | 10 (statement) and 267 (proof) | medium |
| PC-6 | 403 | medium |
| PC-7 | 364 | small to medium |

The book has not read these proofs. How far each package has been read, and what has not, is on the page of each package.

## Role in this problem

All seven packages lie in the geometric core: PC-1, PC-2 and PC-5 on the archimedean side, PC-3 and PC-7 in the loss at the twisted places, PC-4 and PC-6 in the seesaw and the records. The divisibility side (the gain at inert primes and the non-degeneracy of Hecke operators), the analytic frame, the auxiliary primes and the assembly lie under no package. Many conclusions marked "not traced" on the route pages are so because they stop here: [[cusp-form-covolume-bound]] at PC-1 and PC-2, [[near-orthogonality-theorem-s]] at PC-5, [[loss-at-twisted-places]] at PC-3, [[seesaw-along-chain]] at PC-4, [[kits-and-family-assembly]] at PC-6. Reading these seven packages, and comparing the literature boundary with the sources item by item, are the two main tasks in turning the route into a complete written proof ([[open-questions]]).

## Sources

- paper-adriazola-route §1.3 (the seven packages and the two checks of constants), §11, table (which result stops at which package, and the external boundary).
- The status files of the reconstruction's repository: `RECONSTRUCTION_STATUS.md` §§3–4 (PC-1…PC-7, SL-1…SL-5, the two compatibility checks); `audit/Post_Closure_Internal_Residuals.md` (summary table, sizes, mechanisms, risks, and what is read above each package). Repository and commit: paper-adriazola-route in the [papers](#/papers).
- The earliest unread declarations in the archive (alpoge-lean-archive): `Development/AutomorphicSpectrum/Proofs/GeometryProofs/OrdinaryCurveHodgePrime.lean` (`testFacts`); `Development/AutomorphicSpectrum/Proofs/GeometryProofs/ExistsGoodRootTower.lean` (`exists_good_tower`); `Formalism/SharpRestriction/LevelLetterCocycles/SecCritAll.lean` (`secCrit_all`) and `…/QuotientImageDivisibility/IsAdicCompleteOfLe.lean` (`expCrit_D'`); `Development/AbelianVarietyTheory/Proofs/DecoratedLatticeProofs/SplitPlaceDoubleStepTrilinearFormProperties.lean` (`tri`); `Development/AbelianVarietyTheory/Proofs/FlagMeasures/CountTermsGramClassOverSublatticeStatement.lean` and `CountTermsGramClassOverSublattice.lean`; `Development/AbelianVarietyTheory/Definitions/Divisors/TwistedPlaceChoiceLiesOverPair.lean` (`fun0Fit_of_leaves`); `Development/AbelianVarietyTheory/Proofs/SiegelThetaTransformation/DualHalfLevelMarkingExistsAndMatch.lean` (`dual_marking`).
