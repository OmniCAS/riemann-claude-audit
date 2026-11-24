## Statement

This page compares, item by item, the three weak forms of the route with their models in the literature: the weak local–global statement (LG) ([[weak-local-global-lg]]) with the theorem on Galois representations of polarised cuspidal representations ([[galois-reps-automorphic]], called (Lit) below); the partial local Langlands statement \((\mathrm{LLC}^{-})\) ([[partial-llc]]) with the local Langlands correspondence ([[local-langlands-gln]]); and isobaric base change (BC) ([[isobaric-base-change-bc]]) with base change in the literature.

Proposition (the weak forms are implied by the theorems of the literature). Assume the dictionary of normalisations holds: the twist \(\sigma'=\sigma\otimes|\det|^{(1-a)/2}\) of local components, the sign of Hodge–Tate weights, the way the polarising character is written, and the de Rham conditions over period-ring models tied to the concrete period rings all agree with the formulation of (Lit). Then (Lit) implies \((\mathrm{LG}_0)\), hence (LG); and \(\operatorname{rec}_F\) is a partial reciprocity map.

Proof. \(\operatorname{rec}_F\) satisfies laws 1–8 ([[partial-llc]], Proposition 2). At \(w\nmid\ell\), the non-trivial comparisons of (LG) fire only when \(\mathrm{rc}(\sigma')\) is abelian or tame with \(N=0\), and then \(\sigma\) is good ([[partial-llc]], Proposition 3), so \(\mathrm{rc}(\sigma')=\operatorname{rec}(\sigma')\); (Lit)(b) gives \(x_w\cong\operatorname{rec}(\sigma')\), more than (LG) asks. At \(w\mid\ell\) use (Lit)(c) in the same way. The condition on the Hodge–Tate multisets is the weight formula of (Lit)(c), and the symmetry under conjugation comes from (Lit)(a). ∎

The dictionary has not been written out item by item, so the proposition is conditional {{status:unverified}}. Conversely, (LG) does not imply (Lit); the following lists where it is weaker.

### (LG) and (Lit)

| Property | (Lit) | (LG) |
|---|---|---|
| continuous semisimple \(r\) | yes | yes |
| polarisation \(r^c\cong r^\vee\otimes\varepsilon_\ell^{1-a}r(\chi)\) | yes | no; only \(\mathrm{HT}_{\tau c}=\mathrm{wt}-\mathrm{HT}_\tau\) |
| \(w\nmid\ell\), \(\pi_w\) unramified | the whole WD representation agrees | agrees |
| \(w\nmid\ell\), parameter abelian with \(N=0\) | agrees | agrees |
| \(w\nmid\ell\), parameter tame, squarefree, \(N=0\), \(E_w\cong\mathbb Q_p\) | agrees | only \(N=0\) and the inertial characteristic polynomials, and only if \(a=1\) or \(p>16a^2\) |
| \(w\nmid\ell\), all other cases (including \(N\ne0\) and ramified places with \(E_w\not\cong\mathbb Q_p\)) | agrees, monodromy included | dimension only |
| \(w\mid\ell\), de Rham | everywhere | only where \(\pi_w\) is spherical or in the abelian and tame cases above |
| \(w\mid\ell\), crystalline when \(\pi_w\) is unramified | yes | yes |
| Hodge–Tate weights | the actual jumps | a prescribed multiset; that it gives the actual jumps is asserted only in the cases of the previous row |
| purity (tempered local components) | yes | no |
| compared with | \(\operatorname{rec}\) | any \(\mathrm{rc}\) satisfying the laws |

The last row is not a real weakening: wherever (LG) actually compares, every partial reciprocity map equals \(\operatorname{rec}\). The real weakenings are three: monodromy (at Steinberg-type places (LG) does not say \(N\ne0\)); ramified places (dimension only when \(E_w\not\cong\mathbb Q_p\) or the depth is positive); polarisation and purity (not asserted at all).

### \((\mathrm{LLC}^{-})\) and the local Langlands correspondence

| Property | \(\operatorname{rec}_F\) | a partial reciprocity map |
|---|---|---|
| existence and uniqueness | a unique bijection | exists; unique only on good representations |
| \(n=1\) | local class field theory | the same (law 2) |
| \(L\)- and \(\varepsilon\)-factors of pairs | preserved | absent |
| dictionary of segments | yes | yes (law 3) |
| cuspidal and irreducible parameters | correspond both ways | only cuspidal to irreducible (law 4) |
| central character | equals \(\det\) | equal in absolute value in general, equal only for good representations (laws 6, 7) |
| twists, duals, injectivity | yes | only for good representations (law 7) |
| depth zero to tame | yes | only for good representations (law 7) |
| inertia in depth zero | yes | the type law (law 8), only for \(F\cong\mathbb Q_p\) |
| cuspidal representations that are not good | their true parameters | the laws ask only for the dimension, irreducibility and the absolute value of the determinant; the map constructed in the code takes placeholder values there |

The full correspondence occurs in the code only as a conditional statement: it is derived from \(13\) literature statements, two of which, the existence of the correspondence itself and the local Langlands correspondence for depth-zero cuspidal representations, the archive never proves; the \(41\) statements often quoted (\(23+18\)) are the fields of two never-built lists, read by a lemma that also proves a further statement, PrN. The final theorem does not rest on the full correspondence.

### (BC) and base change in the literature

Weak base change from definite unitary groups to \(\mathrm{GL}_n\) is obtained in the literature from the stabilised twisted trace formula; for inner forms and in the quasi-split case there is also the endoscopic classification (see the sources). (BC) is weaker in three places: at inert places where \(\pi\) is ramified it only says that the local component is a subquotient of an induced representation; it gives several discrete automorphic representations and a family of local representations, but does not assert that they assemble into a global isobaric sum whose local components are the \(P_w\) everywhere; and it is stated only for CM fields \(E\) with \(E/E^+\) unramified at all finite places. Details are on [[isobaric-base-change-bc]].

## Examples

For \(a=3\), \(16a^2=144\). Let \(E_w\cong\mathbb Q_p\) and \(\pi_w\) a depth-zero cuspidal representation (its parameter is tame, irreducible and squarefree). For \(p=139\), (iii) does not apply, and (LG) asserts only that \(r|_{G_{E_w}}\) is three-dimensional; for \(p=149\) it asserts \(N=0\) and the inertial characteristic polynomial \(\prod_{j=0}^2(X-\theta(z)^{149^j})\). In both cases (Lit) asserts that the Frobenius semisimplification of the Weil–Deligne representation is \(\operatorname{rec}(\sigma')\).

\(a=2\), \(\pi_w\) a twist of the Steinberg representation: (Lit) asserts \(N\ne0\); (LG) asserts only the dimension. This is exactly the degeneration of the Tate curve in [[weil-deligne-representations]].

## Role in this problem

These weakenings do not affect the correctness of the final theorem in the sense of the Lean kernel: the code proves the weak forms, and the final theorem uses the weak forms. But they determine how the intermediate statements should be read. The slots and hypothesis structures of the code named after a published local–global compatibility theorem, after “Galois representations of polarised pairs”, or after “the literature”, contain the weak forms that the route proves itself, and cannot be read as the classical theorems; the two Galois slots named after the literature are even one and the same statement (LG). Conversely, if one accepts the theorems of the literature and supplies the dictionary of normalisations, the three inputs here all have published sources ((BC) also requires checking that the hypotheses of the weak base change theorem of the literature cover the cases used). So the load-bearing point (E) differs from (B)–(D): what it mainly lacks is comparison and checking, not new mathematics ([[load-bearing-e-galois-bc]]).

## Sources

- The theorems of the literature: Harris–Taylor 2001; Shin 2011; Chenevier–Harris 2013; Taylor–Yoshida 2007; Caraiani 2012, 2014; Barnet-Lamb–Gee–Geraghty–Taylor 2014, Thm 2.1.1. Local Langlands: Henniart 2000. Base change: Labesse 2011; Mok 2015; Kaletha–Minguez–Shin–White 2014.
- paper-jaswal-zenodo §5.3, Table 2 ((LG) and \((\mathrm{LLC}^{-})\) are both weaker than the published theorems whose names they recall; at places where \(\pi_w\) is unramified (LG) is as strong as the literature; the full local Langlands correspondence is given only on the premise of about \(65\) literature statements; \(65\) is the number of fields of the never-built list `LitN` in the code, which besides the two lists above contains \(12\) cohomological and \(12\) CM statements).
- paper-rubinstein-zeta §III.9 (weaker than the published theorems at the places that matter, equal at the unramified places; the normalisations and hypotheses must be specified before an exact dictionary can be claimed).
- alpoge-lean-archive: `src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/WeightsConjBis.lean` (`Row0b`); `src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/LocalLanglandsOfLiterature.lean` (`localLanglandsGL_and_prN_of_lit`: the correspondence uses only \(13\) fields of the two lists, through `GlobalTheory.T.local_langlands_of_published`, and the other \(27\) fields it reads go to PrN); `src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/Brauer.lean` (`LitLoc`, `LitAut`, `LitN`; `LocalLanglandsExists` and `DepthZeroCuspidalLL` occur in the archive only as fields and hypotheses).
