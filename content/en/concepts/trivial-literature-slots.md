## Content

The name of a literature statement says what it is; its formal statement decides what it is. Among the cases where name and content disagree, three involve no mathematical depth and can be confirmed just by reading the code.

A **trivial slot** is a place in a hypothesis bundle that is named after a theorem but whose formal statement is the proposition "true". Any proof fills it, and it carries no information.

A **trivial conjunct** is a conjunct "true" inside a statement that otherwise has content, often standing where a deleted condition used to be.

A **discarded hypothesis** is a hypothesis of a lemma whose proof never uses it. Formally it appears among the dependencies; in fact it does not enter the proof.

None of the three affects the correctness of the final theorems in Lean, since the kernel checks only proof terms; they affect the reader's understanding of the argument: a theorem appearing on a list does not mean that the route uses its content ([[statement-faithfulness]]).

### Examples in the literature module

1. The simple-pole slot L132: the unitary-group hypothesis bundle \(P\) (B7) has a field named "simple pole of the Siegel Eisenstein series", and the literature theorem L132 that fills it states just "true", with a trivial proof ([[unitary-group-hypotheses]]). Earlier hypothesis bundles in the code put a genuine statement at the same place: for the Siegel Eisenstein series \(E(g,s,\varphi)\) on \(U(n,n)\) made from a section \(\varphi\) of a degenerate principal series, if \(b>n\) then it has at most a simple pole at \(s=\tfrac{b-n}2\). On the route this statement has been replaced by "true". So the simple-pole property of Siegel Eisenstein series does not enter the final argument through this field.
2. The trivial conjunct in the doubling method, L123: the doubling-method statement L123 has three conjuncts: meromorphic continuation and regularity of the Siegel Eisenstein series; "true"; the unfolding identity of the doubling integral and the continuation of the local zeta integrals. The middle one stands where the simple-pole statement would be. L123 is proved from rapid decay of cusp forms (L152) and the continuation of Eisenstein series (L122); the lemma used in the proof has a third hypothesis of type "true", which it discards ([[lit-siegel-weil-convergent]]).
3. A lemma with twelve hypotheses that uses one, L85: the second copy L85 of \((\mathrm{LLC}^{-})\) comes from a lemma with twelve hypotheses: \((\mathrm{LLC}^{-})\), the local converse theorem, depth-zero induction, Brauer induction in degree zero, Chevalley's unit theorem, global Artin reciprocity, Langlands exhaustion, Langlands multisegments, the cosocle of standard modules, the Zelevinsky polynomial ring, the geometric lemma, Bernstein–Zelevinsky finiteness; its conclusion is the first hypothesis. So the last eleven do not enter L85, and L85 is the same proof as L75 ([[lit-partial-llc]]). They have other uses elsewhere: all but global Artin reciprocity are fields of the local representation theory bundle B1, and global Artin reciprocity is in B2, B6 and B7.
4. The discarded \(O\): all 185 literature theorems assume the open literature statements \(O\), and the proofs of 177 of them do not use it ([[literature-module]]).
5. Projections that do not read their bundle: the numbering of the fields of the arithmetic-geometry bundle B9 has gaps; three of the missing numbers survive as functions taking B9 as argument that do not read it and return statements proved outright elsewhere: finiteness of Hermitian classes, the rank-one property of the canonical extension, and the length of proper intersections.

### Examples among the route's conditions

Outside the literature module, the route's own conditions also contain trivial slots and trivial conjuncts. The condition named "the cuspidal Galois representation attached to lattice data is unramified" is defined as a conjunction, over the indices, of propositions that are true by definition; so it always holds, and only its name suggests a test of unramifiedness. Several other conditions contain the conjunct "true" in their definitions, for instance the hypothesis on the places of crystalline Selmer cocycles and the Galois hypothesis on tame inertia at twist primes; in the whole archive there are eight definitions of the form "proposition := true". None of them carries information.

## Example

The lemma behind L85 can be written out. Call the twelve hypotheses \(H_1,\dots,H_{12}\), with \(H_1=(\mathrm{LLC}^{-})\). The lemma asserts
\[
H_1\Rightarrow H_2\Rightarrow\cdots\Rightarrow H_{12}\Rightarrow H_1 ,
\]
and its proof picks out the first hypothesis: \(\lambda h_1\,h_2\cdots h_{12}.\;h_1\). This is a tautology, independent of what \(H_2,\dots,H_{12}\) say; it would still hold if they were all replaced by "false". So in the dependency graph this lemma is linked to the local converse theorem and ten more literature theorems, and takes no content from any of them.

Count B7 again: of its 60 fields, 1 is a trivial slot (L132), that is \(1/60\). L123 occurs in B7 twice, once as a field of B7 itself and once inside the analytic bundle B5; it carries a trivial conjunct, and counting that too the trivial part is \(2/60\). The proportion is small, but the simple-pole item is the one whose name is furthest from its content.

## Role in this problem

The conclusions on this page are all read from the code and involve no mathematical proof. They mean two things for the route. First, to decide which published results the route uses one must read formal statements and proof terms, not names and hypothesis lists: the simple-pole field supplies no content, and the local converse theorem is not an input of L85. Second, all these cases err in the direction of using less: trivial slots and discarded hypotheses can only make the literature the route depends on smaller than the list suggests, never larger. The item-by-item verdicts are in the chapters of this part, and the criteria in [[bespoke-notions-caveat]].

## Sources

- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean` (`abbrev GlobalTheory.Published.UnusedSlot72 : Prop := True`, `DoublingMethodLocalZetaIntegrals := ResidueKilled.DM`); in the literature module, `siegel_eisenstein_simple_pole` (L132, proof `trivial`) and `doubling_method` (L123, proof `ResidueKilled.dm_of_two (L152) (L122) trivial`); the field `siegelEisensteinSimplePole : GlobalTheory.Published.UnusedSlot72` of B7.
- The earlier simple-pole statement: `src/Development/AbelianVarietyTheory/PublishedTheorems/SiegelWeil₂/SiegelEisensteinSimplePoleOfDoublingMethod.lean` (`GlobalTheory.Published.SiegelEisensteinSimplePole`, conclusion `EisPoleLE V (flat V a φ s₁) ((b - V.rank)/2) 1`), a field of earlier hypothesis bundles in `Definitions/Divisors/HypothesisBundleConversions.lean` and elsewhere.
- The doubling method: `src/Development/WeilBound/RepresentationTheoryGL/EisensteinResidues/AnisotropicGlobalForms/DmOfHyp.lean` (the middle conjunct `True` of `ResidueKilled.DM`; `dm_of_two : CuspRapidDecay → SiegelEisensteinContinuation → True → DM`).
- L85: `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/LlOf.lean` (`UpperTheory.One.M.New.llOf_alt`, proof `fun h _ _ _ _ _ _ _ _ _ _ _ => h`); in the literature module, `local_langlands_gl_recT_exists_of_literature`.
- The projections of B9: `ThetaPairLifts/HodgeBundleWeights/ToKnownTheoremsOf.lean` (`PublishedHodgeBundleTheorems.p18`, `q2`, `q12`, returning `finitenessOfHermitianClasses_holds`, `canonicalExtensionRankOne_holds`, `ProperIntersectionLength_holds`).
- Route conditions: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/TrivialLocalCondition.lean` (`UpperTheory.GalS.UnusedSlot55 … := True`, `NoCondition`), `ThirdPlaceSeries/CuspidalGaloisUnramified.lean` (`CuspidalGaloisUnramified'`); `src/Development/AbelianVarietyTheory/BlockTheory/TorsionBlocks/SelmerCrystallineCocycles.lean` (the second conjunct of `Hyps`); `src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/IsTameInertiaElementAtTwistPrime.lean` (`GalHyp`). The eight `Prop := True` definitions also include `trivialClassCondition` (three files), `TrivialRankCondition` and `UpperTheory.One.M.TrivialCondition`; this is our text search of the whole source.
- Kudla–Rallis 1994, Tan 1999 (poles of Siegel Eisenstein series); Piatetski-Shapiro–Rallis 1987 (the doubling method).
