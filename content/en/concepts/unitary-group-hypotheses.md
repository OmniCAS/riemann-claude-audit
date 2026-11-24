## Definition

The construction of an element of the master list ([[master-hypothesis-list]]) presupposes a bundle of inputs from the literature. They concern unitary groups and general linear groups, and involve the representation theory of \(p\)-adic and real groups, the analysis of automorphic forms, the theta correspondence, Galois representations and class field theory. This bundle is called the **bundle of unitary-group hypotheses** and written \(P\).

Definition. The **bundle of unitary-group hypotheses** \(P\) is the conjunction of sixty propositions, each the formal statement of a published theorem or a small bundle of such statements. By content they fall into the following groups.

| Group | Number | Content |
|---|---|---|
| Representation theory of \(p\)-adic groups | \(9\) | finiteness for irreducible representations, irreducibility of products of unitary representations, the filtration of the geometric lemma, irreducibility of products of unlinked segments, Jacquet modules of depth-zero representations, the Zelevinsky polynomial ring, the generic unitary dual of general linear groups and the cosocle of standard modules, the cuspidal support of depth-zero representations |
| Representation theory of real groups | \(11\) | existence, classification and coverings of discrete series, Harish-Chandra modules and finiteness, Casselman–Wallach globalisation, Harish-Chandra's analyticity, Dixmier–Malliavin factorisation, Schur orthogonality for square-integrable representations, formal degrees and Haar measures on the compact dual |
| Finite groups of Lie type | \(2\) | cuspidal and regular characters (Green's parametrisation) |
| Automorphic forms | \(7\) | rapid decay of cusp forms, finiteness of automorphic forms on general linear groups, the trace class property, factorisation into restricted tensor products, strong multiplicity one, strong approximation for special unitary groups, base change for definite unitary groups |
| Theta correspondence and the doubling method | \(9\) | the Weil representation of unitary dual pairs, the Siegel–Weil formula (including a form in the Schrödinger model), Siegel–Weil integrals in the convergent range (two components), continuation and the "simple pole" of Siegel Eisenstein series, local zeta integrals of the doubling method and unramified doubling for general linear groups |
| Galois representations and \(p\)-adic Hodge theory | \(8\) | regular algebraic cuspidal representations are cohomological, Galois representations of polarised cuspidal representations, lattices in crystalline representations, local–global compatibility above \(\ell\), purity for regular algebraic representations, potential semistability of de Rham representations, \(\ell\)-adic parameters of Hecke characters, compatibility of geometric Galois representations |
| Class field theory and complex multiplication | \(9\) | global Artin reciprocity, ray class fields and ray characters, \(\ell\)-adic characters of algebraic Hecke characters (two forms), Chebotarev's theorem for primes of degree one and a variant, Weber's ray class fields, good reduction of CM curves outside a given prime |
| Local Galois cohomology | \(3\) | finiteness, local Tate duality, the local Euler characteristic |
| Sub-bundles | \(2\) | a bundle of literature inputs for the non-endoscopic case (local, global, cohomological, a joint condition, and the functional equation of Hecke characters), and a bundle of local inputs needed for the link conditions |

The component named "simple pole of Siegel Eisenstein series" has as its formal statement a trivial proposition (true). The two components called "convergence of Siegel–Weil integrals" are two propositions from different systems of notation. The names in the list cannot be taken as descriptions of content: what a component says is given by its formal statement.

## Examples

Reading one component in full. The component on strong approximation for special unitary groups says: let \(E/F\) be a CM extension, \(J\) a non-degenerate Hermitian matrix of rank \(M\ge2\) over \(E\), and \(S=S_\infty\cup S_f\) a set of places; if the component of \(\mathrm{SU}(J)\) at \(S\) is not compact, then \(\mathrm{SU}(J)(F)\cdot\mathrm{SU}(J)(F_S)\) is dense in \(\mathrm{SU}(J)(\mathbb A_F)\). This is the classical strong approximation theorem for this group. The hypothesis of non-compactness cannot be dropped: if \(J\) is totally definite and \(S\) consists of the infinite places, then \(\mathrm{SU}(J)(F_S)\) is compact, \(\mathrm{SU}(J)(F)\) is discrete in the finite adèles, and the product cannot be dense; this is also why in the definite case a genus can contain several classes ([[genus-and-class]]).

Now the trivial component. The "simple pole of Siegel Eisenstein series" is passed on as a hypothesis in two places: in deriving the local zeta integrals of the doubling method from facts about Eisenstein series, and in the twisted Siegel–Weil identity. Since it is a trivial proposition, neither place actually depends on any conclusion about poles; whatever content is needed there must come from the other hypotheses of the same statement.

The sixty components add up as \(9+11+2+7+9+8+9+3+2=60\).

## Role in this problem

\(P\) is the first input of the construction of an element of the master list: the separation of functionals uses its Siegel–Weil integrals for unitary groups in the convergent range, the assembly of test vectors uses Green's cuspidal characters and the functional equation of Hecke characters, the values of the row functions on the evaluation grid use the coverings of discrete series, Harish-Chandra modules, the rapid decay of cusp forms and Casselman–Wallach globalisation, and the statements on open parameters use it together with the partial local Langlands statement ([[separation-of-functionals]], [[partial-llc]]). Its component on Green's regular characters also gives the Green parametrisation (G) ([[statement-g-green]]). On the final route every component of \(P\) is filled by a theorem of the formal statements, most of them formalised literature theorems; whether each is faithful to the literature is decided item by item in [the formalised classical theorems](#/book/part-literature).

## Common pitfalls

- Taking the name of a component for its content. The simple-pole component is a counterexample.
- Thinking that \(P\) is a hypothesis of the route. It is a premise of the construction, but on the final route it is filled by theorems; the only question is whether these theorems are the ones in the literature ([[trivial-literature-slots]]).

## Sources

- paper-adriazola-route §4.7 (the construction of the records is assembled from four intermediate statements and published theorems), §9 (the inputs of the existence statement).
- paper-jaswal-zenodo §4.5 (the inputs of the master list).
- Platonov–Rapinchuk 1994 (strong approximation); Shimura 1964 (arithmetic of unitary groups: genera and classes of Hermitian lattices).
- alpoge-lean-archive: `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/BernsteinUnitaryProductIrreducible.lean` (the sixty fields of `GlobalTheory.Fc.S0.UnitaryGroupThirdPlaceHypotheses`, `GlobalTheory.Mem.LiteralAutomorphy.NonEndoscopicHypothesesAlt`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean` (`GlobalTheory.Published.UnusedSlot72 := True`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DoublingMethodOfEisensteinFacts.lean` (`doubling_zeta_of_eisenstein_facts`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/TwistedSiegelWeilIdentityOfFormula.lean` (`twisted_siegel_weil_identity`); `Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/NotIsCompactUnivFv.lean` (`StrongApproxSU`); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean` (`published_results_eigen`, the term that fills \(P\) on the final route); `Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean` (`nonempty_hyps_definite_side_of_closed_bound`).
