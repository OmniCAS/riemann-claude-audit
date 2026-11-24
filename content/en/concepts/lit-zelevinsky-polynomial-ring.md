## Statement

This bundle is Zelevinsky's classification of irreducible representations of \(p\)-adic \(\mathrm{GL}_n\): segment representations, essentially square-integrable representations and segments, the Grothendieck ring as a polynomial ring on segments, exhaustion and uniqueness in the Langlands classification, the cosocle of standard modules, generic representations, and irreducibility criteria for products, plus one algebraic theorem on shuffle algebras ([[zelevinsky-segments]]). Notation as in [[zelevinsky-segments]]: \(\nu=\lvert\det\rvert\), segments \(\Delta=[\rho,\rho\nu^{l-1}]\), \(Z(\Delta)\), \(L(\Delta)\), multisegments \(\mathfrak m\), and \(\times\) the product given by parabolic induction.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L79 segment representations | \(\rho\) cuspidal, \(l\ge1\): \(\rho\times\rho\nu\times\cdots\times\rho\nu^{l-1}\) has a unique irreducible subrepresentation, whose Jacquet module (for the corresponding blocks) is \(\rho\otimes\rho\nu\otimes\cdots\otimes\rho\nu^{l-1}\) | through L80 | faithful | {{status:classical}} |
| L73 essentially square-integrable means segment | \(\delta\) irreducible: some twist of \(\delta\) is square-integrable if and only if \(\delta=L(\Delta)\) | B1; through L88, L95 | special case (characteristic zero) | {{status:classical}} |
| L95 square-integrable implies segment | \(\delta\) square-integrable \(\Rightarrow\) \(\delta=L(\Delta)\) | B1 | special case (characteristic zero) | {{status:classical}} |
| L78 the Grothendieck ring for any segment class | for any choice of \(Z(\Delta)\) satisfying the conditions of a segment class: \(\bigoplus_nK_0(\mathrm{GL}_n)\cong\mathbb Z[X_\Delta]\), with \(\times\) corresponding to multiplication and \(Z(\Delta)\mapsto X_\Delta\) | through L80 | faithful | {{status:classical}} |
| L80 the Zelevinsky polynomial ring | such a segment class and ring isomorphism exist | B1, B7, B8; through L81; L85 (discarded) | faithful | {{status:classical}} |
| L82 Langlands exhaustion | every irreducible representation is some \(L(\mathfrak m)\) | B1; through L88; L85 (discarded) | special case (characteristic zero) | {{status:classical}} |
| L83 Langlands multisegments | \(\mathfrak m\) is determined by the representation; if \(x_0=L(\mathfrak m)\), \(x_1=L(\mathfrak n)\), \(y=L(\mathfrak m+\mathfrak n)\), then \(y\) is a subquotient of \(x_0\times x_1\) | B1; through L88; L85 (discarded) | special case (characteristic zero) | {{status:classical}} |
| L84 the cosocle of standard modules | \(L(\Delta_1)\times\cdots\times L(\Delta_r)\) in standard order has an irreducible cosocle | B1, B7; through L88; L85 (discarded) | special case (characteristic zero) | {{status:classical}} |
| L76 generic representations are products of unlinked segments | \(\pi\) generic \(\Rightarrow\) \(\pi\cong L(\Delta_1)\times\cdots\times L(\Delta_h)\) with the \(\Delta_i\) pairwise unlinked | B1 | weaker (one direction, characteristic zero) | {{status:classical}} |
| L96 totally disjoint products | if the cuspidal supports of \(\pi_1,\pi_2\) contain no \(\sigma\cong\sigma'\nu^{j}\) with \(\lvert j\rvert\le1\), then \(\pi_1\times\pi_2\) is irreducible | B1; through L97 | faithful | {{status:classical}} |
| L97 unlinked products | if the cuspidal supports contain no \(\sigma\cong\sigma'\otimes\chi\) with \(\chi\) unramified, then \(\pi_1\times\pi_2\) is irreducible | B7 | faithful | {{status:classical}} |
| L94 Radford's theorem | \(K\) of characteristic zero, \(A\) totally ordered: the shuffle algebra on \(A\) is the polynomial algebra on the Lyndon words | B8 | faithful | {{status:classical}} |

### Differences from the original statements

The six items marked "characteristic zero" are stated only for local fields of characteristic zero (finite extensions of \(\mathbb Q_p\)); the classifications hold for every non-archimedean local field. The route uses only \(p\)-adic fields, so the restriction does not affect its use, but formally these are special cases. L76 has only one direction of Zelevinsky's theorem: generic representations are products of unlinked segments; the converse (such products are generic) is not stated. The hypotheses of L96 and L97 are stronger than the classical criterion (L96 also excludes \(j=0\)), and their conclusions follow from it. L94 is not representation theory: Radford's theorem is used here to prove a combinatorial identity in the product formulas.

## Example

\(\mathrm{GL}_2(\mathbb Q_p)\), \(\rho=\mathbf 1_{\mathrm{GL}_1}\), \(\Delta=[\nu^{-1/2},\nu^{1/2}]\). There are two multisegments with cuspidal support \(\{\nu^{1/2},\nu^{-1/2}\}\): \(\{\Delta\}\), with \(L=\mathrm{St}\), and \(\{[\nu^{1/2}],[\nu^{-1/2}]\}\), with \(L=\mathbf 1\). This is the classification of L82 and L83. In the Grothendieck ring (L80), \(Z(\Delta)=\mathbf 1\), so
\[
X_{[\nu^{1/2}]}\,X_{[\nu^{-1/2}]}=[\nu^{1/2}\times\nu^{-1/2}]=[\mathbf 1]+[\mathrm{St}]=X_\Delta+[\mathrm{St}],
\]
that is, \([\mathrm{St}]=X_{[\nu^{1/2}]}X_{[\nu^{-1/2}]}-X_\Delta\). The segments \([\nu^{1/2}]\) and \([\nu^{-1/2}]\) are linked, so \(\nu^{1/2}\times\nu^{-1/2}\) is reducible, and the hypothesis of L96 fails. In \(\nu\times\nu^{-1}\), on the other hand, the two characters differ by \(\nu^{2}\), the hypothesis of L96 holds, and the product is irreducible: the segments \([\nu]\) and \([\nu^{-1}]\) are not linked, since their union misses \(\nu^{0}\).

L94: on the alphabet \(a<b\), \(a\mathbin{\text{ш}}b=ab+ba\), so \(ba=a\mathbin{\text{ш}}b-ab\); the Lyndon words \(a,b,ab,aab,abb,\dots\) generate the whole shuffle algebra and are algebraically independent.

## Role in this problem

The Zelevinsky classification is the combinatorial skeleton of the local Langlands correspondence for \(\mathrm{GL}_n\): the laws of the route's partial local Langlands statement \((\mathrm{LLC}^{-})\) are written in terms of segments and the Langlands classification ([[partial-llc]], [[local-langlands-gln]]). Eight items of this bundle enter the local representation theory bundle B1, L80, L84 and L97 enter the unitary-group hypothesis bundle B7, and L80 and L94 the theta local inputs B8. All twelve are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}; L80, L82, L83 and L84 are also among the discarded hypotheses of the lemma producing L85 ([[trivial-literature-slots]]).

## Sources

- Zelevinsky 1980 (segments, the polynomial ring, the classification, generic representations); Bernstein–Zelevinsky 1977 (irreducibility of products); Silberger 1978 (Langlands quotients); Radford 1979 (shuffle algebras); Kudla 1994, lecture notes (a survey of the classification).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the statements are under `src/Development/AbelianVarietyTheory/PublishedTheorems/`:
  - L79 `segment_representation_of_literature`; `GlobalTheory.Published.SegmentRepresentation` (`TwistedTraceFormula/SegmentRepresentation.lean`).
  - L73 `ess_square_integrable_segments_of_literature`; `GlobalTheory.Published.EssSquareIntegrableSegments` (`GaloisGeometry₂/EssSquareIntegrableSegments.lean`). L95 `square_integrable_segment_of_literature`, deduced from L73; `GlobalTheory.Published.SquareIntegrableSegment` (`GaloisCohomology₂/SquareIntegrableSegment.lean`).
  - L78 `grothendieck_ring_polynomial_of_literature`; `GlobalTheory.Published.GrothendieckRingPolynomial` (`TwistedTraceFormula/GrothendieckRingPolynomial.lean`). L80 `zelevinsky_polynomial_ring_of_literature`, deduced from L71, L79, L78; `Published.ZelevinskyPolynomialRing` (`TwistedTraceFormula/ExistsCellOfIsSubquotient.lean`).
  - L82, L83, L84 `langlands_exhaustion_gl_of_literature`, `langlands_multisegments_of_literature`, `standard_cosocle_gl_of_literature`; `GlobalTheory.Published.LanglandsExhaustionGL`, `LanglandsMultisegments`, `StandardCosocleGL` (files of the same names under `GaloisCohomology₂/`).
  - L76 `generic_unlinked_gl_of_literature`; `GlobalTheory.Published.GenericUnlinkedGL` (`GaloisCohomology₂/GenericUnlinkedGL.lean`).
  - L96 `totally_disjoint_product_irreducible_of_literature`; L97 `unlinked_product_irreducible_of_literature`, deduced from L96; `GlobalTheory.Published.TotallyDisjointProductIrreducible`, `UnlinkedProductIrreducible` (files of the same names under `GaloisGeometry₂/`).
  - L94 `radford_shuffle_polynomial_of_literature`; `Published.RadfordShufflePolynomial` (`TwistedTraceFormula/RadfordShufflePolynomialHolds.lean`).
