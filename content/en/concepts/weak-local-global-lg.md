## Statement

The weak local–global statement (LG) is the form in which the route uses Galois representations of automorphic representations. Its model is the theorem on Galois representations of polarised regular algebraic cuspidal representations over CM fields ([[galois-reps-automorphic]]), but it asserts much less. The link condition for the gains in the part on finite places is written \((L_G)\) ([[link-condition-lg]]); it is unrelated to the (LG) here.

### Objects

Let \(E\) be a CM field with maximal totally real subfield \(E^+\) and complex conjugation \(c\). \(A_0(E,a)\) is the set of cuspidal automorphic representations of \(\mathrm{GL}_a(\mathbb A_E)\): irreducible \((\mathfrak g,K_\infty)\times\mathrm{GL}_a(\mathbb A_f)\)-stable subspaces of the space of smooth cusp forms of moderate growth, as in the standard definition ([[automorphic-forms-adelic]]). A **local component** of \(\pi\) at a finite place \(w\) is an irreducible smooth representation \(\sigma\) with a non-zero intertwining map to \(\pi\); write \(\sigma'=\sigma\otimes|\det|^{(1-a)/2}\). The infinitesimal character of \(\pi\) at an embedding \(\tau\colon E\to\mathbb C\) is a multiset of \(a\) complex numbers. \((\pi,\chi)\) is a **polarised pair** if \(\chi\) is a Hecke character of \(E^+\) with \(\chi_v(-1)=(-1)^a\) at every real place \(v\) and \(\pi^\vee\cong\pi^c\otimes(\chi\circ N_{E/E^+}\circ\det)\) ([[regular-algebraic-representations]]).

For a continuous representation \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\) and \(\iota\colon\bar{\mathbb Q}_\ell\cong\mathbb C\), put \(x_w=\iota\,\mathrm{WD}(r|_{G_{E_w}})^{F\text{-ss}}\) at \(w\nmid\ell\) ([[weil-deligne-representations]]); at \(w\mid\ell\), \(x_w^{\mathrm{pst}}\) is the Weil–Deligne representation given by \(D_{\mathrm{pst}}\) ([[de-rham-crystalline-semistable]]). A **partial reciprocity map** is a map \(\mathrm{rc}\) satisfying laws 1–8 of the partial local Langlands statement ([[partial-llc]]).

Definition (weak compatibility). Weil–Deligne representations \(x\) and \(y\) are **weakly compatible** if: (i) \(\dim x=\dim y\); (ii) if the Weil group image of \(y\) is abelian and \(N_y=0\), then \(x\cong y\); (iii) if \(E_w\cong\mathbb Q_p\) (a continuous isomorphism) with \(a=1\) or \(p>16a^2\), \(y\) is tame, \(N_y=0\), and \(y\) is **squarefree** (the eigenvalues of multiplicity \(\ge2\) of a tame inertia generator are roots of unity of order dividing \(q-1\)), then \(N_x=0\) and \(x\) and \(y\) have the same characteristic polynomial at every element of inertia.

### The statement

**(LG)**: for every CM field \(E\), prime \(\ell\), isomorphism \(\iota\), \(a\ge1\), regular algebraic \(\pi\in A_0(E,a)\) and \(\chi\) making \((\pi,\chi)\) a polarised pair, there are \(r\colon G_E\to\mathrm{GL}_a(\bar{\mathbb Q}_\ell)\), an integer \(\mathrm{wt}\) and multisets of integers \(\mathrm{HT}_\tau\) (\(\tau\colon E\to\bar{\mathbb Q}_\ell\)) such that

1. \(r\) is continuous and semisimple;
2. at every finite place \(w\nmid\ell\), for every partial reciprocity map \(\mathrm{rc}\) and every local component \(\sigma\), \(x_w\) is weakly compatible with \(\mathrm{rc}(\sigma')\);
3. \(\mathrm{HT}_\tau=\{\tfrac{a-1}2-z\}\), \(z\) running over the infinitesimal character of \(\pi\) at \(\iota\circ\tau\); and \(\mathrm{HT}_{\tau\circ c}=\mathrm{wt}-\mathrm{HT}_\tau\);
4. at every place \(w\mid\ell\), for every period-ring model tied to the concrete period rings and every bridge: (a) if \(\pi_w\) is spherical, then \(r|_{G_{E_w}}\) is crystalline and de Rham, with Hodge–Tate jumps \(\mathrm{HT}_\tau\) at each embedding \(\tau\) inducing \(w\); (b) for every \(\mathrm{rc}\) and \(\sigma\), if \(\mathrm{rc}(\sigma')\) satisfies the premises of (ii) or (iii) with \(N=0\), then \(r|_{G_{E_w}}\) is de Rham and potentially semistable with jumps \(\mathrm{HT}_\tau\), and \(x_w^{\mathrm{pst}}\) is weakly compatible with \(\mathrm{rc}(\sigma')\).

The code proves the stronger \((\mathrm{LG}_0)\), whose clause (iii) asks only for \(E_w\cong\mathbb Q_p\), without “\(a=1\) or \(p>16a^2\)”; (LG) is obtained from it by weakening.

### Period-ring models

The conditions at \(w\mid\ell\) are not written for Fontaine's concrete period rings but for an abstract package of period rings (rings \(B\) and \(B_{\mathrm{dR}}\) with Galois action, Frobenius, filtration, an element \(t\) and a cyclotomic character) with an \(A_{\inf}\)-model, required to be tied to the concrete period rings, and they quantify over all such models and bridges. If no tied model existed, such conditions would be empty. The code constructs a tied model from concrete data for every prime \(\ell\), and proves that potential semistability does not depend on the bridge chosen, so, provided the concrete rings are Fontaine's period rings (a definition not checked here), the conditions say what they appear to say {{status:code-review}}.

### Mechanism

In the code, (LG) is derived from the geometric statement (Geo) and the existence of theta lifts between definite unitary groups: the Galois representations of forms on definite unitary groups of odd rank come from cohomology and \(\ell\)-adic limits, even rank is reduced to odd rank by theta lifts, descent passes to \(\mathrm{GL}_a\), and (R1), (R2) are added at the bad places. These two are statements at the bad places ([[bad-places-r1-r2]]), neither laws 1 and 2 nor the interface statements R1, R2. The seven stages are on [[lg-construction-architecture]].

### Place in the route

The final theorem derives three things from (LG). First, it derives the \(\text{Ш}\) window bound (V); in this derivation (LG) is the only hypothesis, the other inputs being proved theorems ([[sha-window-bound-v]]). Second and third, the open literature statements \(O\) have three components, and the two named after a published local–global compatibility theorem and after “Galois representations of polarised pairs” are both the single statement (LG), filled by the same proof; the third component is \((\mathrm{LLC}^{-})\) ([[open-literature-statements]]) {{status:code-review}}. These two components in turn fill two fields of the literature sub-bundle on automorphy for the non-endoscopic case inside the bundle \(P\) of unitary-group hypotheses (the Galois representations and the local–global compatibility), which is used to construct an element of the master list ([[unitary-group-hypotheses]], [[master-hypothesis-list]]); the proof of the loss bound (LN) is in the same half ([[loss-at-twisted-places]]).

### How far it has been traced

The statement of (LG) has been read in full, and the above is its content; it is a theorem in the code. The stages of its proof have been read only at the level of their statements ([[lg-construction-architecture]]); the dictionary of normalisations between it and the theorems of the literature has not been written ([[lg-vs-literature]]).

## Examples

\(a=1\). \(\pi\) is a Hecke character of \(E\), its local component is \(\pi_w\), and \(\mathrm{rc}(\sigma')=\sigma'\circ\operatorname{Art}^{-1}\) (law 2) is abelian with \(N=0\); so (ii) gives full compatibility at every \(w\nmid\ell\): \(r\) is the \(\ell\)-adic character attached to the algebraic Hecke character.

Three local situations for \(a=2\). Where \(\pi_w\) is unramified, \(\sigma'\) is an unramified principal series, \(\mathrm{rc}(\sigma')\) is a sum of two unramified characters, and (ii) says that \(r\) is unramified at \(w\) with Frobenius eigenvalues the normalised Satake parameters, as strong as the literature. Where \(\pi_w\) is a twist of the Steinberg representation, \(\mathrm{rc}(\sigma')\) is a twist of \(\mathrm{Sp}(2)\) with \(N\ne0\); neither (ii) nor (iii) applies, and (LG) asserts only that the dimension is \(2\); the theorem of the literature asserts \(N\ne0\) there ([[local-langlands-gln]]). Where \(E_w\cong\mathbb Q_p\) and \(\pi_w\) is a depth-zero cuspidal representation, the parameter is tame, squarefree and has \(N=0\); for \(p=3\), \(16a^2=64>3\), (iii) does not apply and only the dimension is asserted; for \(p=67\), (iii) applies and asserts \(N=0\) with inertial characteristic polynomial \((X-\theta(z))(X-\theta(z)^{67})\).

## Role in this problem

(LG) is the starting point of the Galois side of the route: (V) is derived from it, and through \(P\) it enters the construction of the master list. It is one half of the load-bearing point (E) ([[load-bearing-e-galois-bc]]). In the sense of the Lean kernel it is a proved theorem; what no person has reviewed is its proof and the dictionary between it and the literature.

## Common pitfalls

- Reading (LG) as the theorem of the literature on Galois representations of polarised cuspidal representations ([[galois-reps-automorphic]]). It asserts neither polarisation nor purity, and at Steinberg-type places and most ramified places it asserts only the dimension ([[lg-vs-literature]]).
- Taking \(\mathrm{HT}_\tau\) for the Hodge–Tate weights of \(r\). Condition 3 only prescribes this multiset; that it is the multiset of actual jumps is asserted only in the two cases of condition 4.
- Thinking that the comparison is with the local Langlands correspondence. Condition 2 compares with an arbitrary map satisfying the laws; on the good representations all such maps agree with the true correspondence, and elsewhere the conditions do not fire ([[partial-llc]]).

## Sources

- paper-jaswal-zenodo §2.3 (the three inputs: (LG), \((\mathrm{LLC}^{-})\), and (V) proved from (LG)), §5.3 (the full statement of (LG), labelled “weak”, and the comparison with the literature).
- paper-rubinstein-zeta §III.9 (the record of the statement; prescribed multiset versus actual jumps; the open literature statements belong to the half that proves (LN), two of their components filled by (LG)).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/WeightsConjBis.lean` (`Row0b`, `PropsB`, `AwayB`, `AboveB`, `IsQpBig`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/WeightsConjAlt.lean` (`Row0`, `Props`, `Away`, `Tor`, `Sqf`, `RecNotion`); `src/Development/AbelianVarietyTheory/Definitions/GaloisGeometry/DualIsConjByOne.lean` (`PolarizedPair`); `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/RowSrc.lean` (`galoisLocalGlobalStrong_recParameter`); `src/Development/AutomorphicArithmetic/Foundations/UnitarySphericalFixing/SatakeParameters/RecT.lean` (`UpperTheory.One.M.Row`); `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` (`everyCharacter_of_row`: the triple \(\langle h,\ \mathrm{recTExists},\ h\rangle\) and `vwin_of_row h`); `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean` (`OpenLiteratureStatements`, `pair_u_of_literature`, `carU_local_global_of_literature`, `literature_automorphy`); `src/Formalism/SharpRestriction/LevelLetterCocycles/DataNLoc.lean` (`LocPrime`); `src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ExistsLocalPrimeAinf.lean` (`tied`); `src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/NonemptyLocalPeriodRingsData.lean` (`nonempty_core`); `src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/IsPotSemistableIndependentOfInducingEmbeddingStatement.lean`.
