## Content

The kernel does not read names. A declaration named after a classical object or theorem may have a formal statement weaker than what the name refers to, only a special case of it, a different formulation made for the route, or even the trivially true proposition "True". This book calls this **misnaming**: the classical statement the name points to differs from the statement in the code, and the difference can be written down.

Misnaming does not affect the correctness of the five final theorems in the sense of the kernel. The final statements use only Mathlib's definitions ([[statement-faithfulness]]), the archive has no axioms, and every intermediate statement is proved in the code, so a weakened or trivial intermediate statement does not "assume" anything for the final theorem: whatever strength the proof really needs can only come from proofs elsewhere. It affects reading: understanding an intermediate step by its name misleads about what the argument uses, and over- or under-estimates how hard a step is. Some have inferred from the trivial slots that the whole chain of hypotheses is vacuous; that inference does not hold.

The kinds found are these.

| Kind | Example | Where in this book |
|---|---|---|
| statements weaker than the literature | compared with the theorem on Galois representations of polarized cuspidal representations, the weak local–global statement (LG) has no polarization and no purity, and asserts de Rham-ness and local–global compatibility only in restricted cases | [[lg-vs-literature]], [[weak-local-global-lg]] |
| placeholder values | the partial local Langlands statement takes placeholder parameters outside the "good" representations; a map satisfying the same laws need not be the local Langlands correspondence | [[partial-llc]] |
| special cases and bespoke statements | archimedean Howe duality and the local matching of theta integrals are bespoke formulations; the Green parametrisation and Casselman–Wallach are used only in special cases | [the formalized classical theorems](#/book/part-literature) |
| trivial slots and trivial conjuncts | hypothesis positions named after a theorem whose content is "True", and conjuncts "True" standing in the place of a deleted condition | [[trivial-literature-slots]] |
| discarded hypotheses and ties | passing from the tied chain to the window inequality keeps only the set of tops, the thick set, the family of constants and the identification hypothesis, and drops the points, the global and local ties, the integer weights, the identification of nodes and the values at \(x\); the weak local–global statement is passed in twice, and the fields of one copy are never read | [[window-inequality-on-families]], [[trivial-literature-slots]] |
| definitions and theorems off the route | the old bundle of the accounting is only defined and never used; a theorem on the compatibility of records is proved and cited by nothing; some structures of hypotheses are never constructed | [[dependency-cone-data]] |

The item sometimes also listed, "there is no seesaw statement along the chain", does not hold in the code: the seesaw identities along the chain are in the dependency closure of the final theorems and enter through the records side ([[seesaw-along-chain]]). What does hold is something else: no statement identifies the kernels on the divisibility side with theta kernels of the Weil representation, and every reading that relies on that identification is conditional on hypothesis (W).

## Evidence and scope

The book scanned all 175,187 files with regular expressions and found 12 propositions defined as "True" or beginning with a conjunct "True", for example

```lean
abbrev GlobalTheory.Published.UnusedSlot72 : Prop := True
def NoCondition (_ : D7) : Prop := True
def TrivialRankCondition (_D : D7) (_L _C' : ℝ) : Prop := True
```

and in addition `def anyGeometry : GeoP := fun _ _ _ => True`. These definitions exist in the source; whether all of them lie in the dependency cone of the final theorems the book has not checked one by one. A community comparison table reviewed 105 statements named after classical theorems, classified as faithful, special case, weaker or undetermined; every weakening it found is in the safe direction: the archive proves its own weaker version and does not take the stronger theorem as a hypothesis. Another 83 are not yet reviewed. The part on the formalized literature gives preliminary verdicts on the individual literature statements.

## Role in this problem

This table is why the book writes every step of the route from its formal statement rather than its name, and keeps "it is a theorem in the code" apart from "it is that classical theorem" ([[what-a-build-establishes]]). It is also where the check of the literature boundary starts: every statement named after a classical theorem has to be compared with its source in both directions, to confirm that the archive's form is no stronger than the source and that the source's hypotheses hold where it is used ([[open-questions]]).

## Sources

- The book's regular-expression scan of the source (2026-11-22); archive (alpoge-lean-archive): `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean` (`UnusedSlot72`), `Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/TrivialLocalCondition.lean` (`UnusedSlot55`, `NoCondition`), `Development/AbelianVarietyTheory/Definitions/LatticeFrames/NotInhAbsOfGamLe.lean` (`TrivialRankCondition`), `Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/OverIx.lean`, line 19 (`anyGeometry`).
- The choice of ties: `Development/AutomorphicArithmetic/PrimitiveCosets/LevelGmLeOnFamilyScales.lean` (`tiedCore_of_chainTied`); (LG) passed twice: `everyCharacter_of_row` (the book's review report for batch 5b, item 13; see [[accounts-discrepancies]]).
- paper-jaswal-zenodo §5 (two inputs weaker than the literature; the local parameter map is not the local Langlands correspondence).
- repo-community-issue39 (the comparison of 105 named literature statements; all weakenings in the safe direction; 83 not yet reviewed).
- The inference of vacuity: paper-nielsen-philarchive; its refutation in zm-commelin-nielsen and zulip-trust.
