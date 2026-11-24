## Statement

This bundle is the basic theory of smooth representations of \(p\)-adic \(\mathrm{GL}_n\): irreducible representations are admissible, Jacquet functors and parabolic induction preserve finite length, the geometric lemma, and the Borel–Casselman theorem on Iwahori-fixed vectors ([[smooth-representations]]). Let \(k\) be a non-archimedean local field, \(G=\mathrm{GL}_n(k)\), \(P=MN\) a standard parabolic subgroup, \(r_N\) the Jacquet functor, \(i_P\) (normalised) parabolic induction, \(I\) the Iwahori subgroup and \(B=TN_0\) the upper triangular Borel subgroup.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L71 Bernstein–Zelevinsky finiteness | irreducible smooth representations are admissible; \(r_N\) and \(i_P\) preserve finite length; \(i_P\) commutes with taking contragredients | B1, B7, B8; through L81, L88; L85 (discarded) | faithful | {{status:classical}} |
| L72 Borel–Casselman | for an admissible representation \(V\), the natural projection \(V^{I}\to(V_{N_0})^{T(\mathcal O)}\) is bijective | B8 | faithful | {{status:classical}} |
| L77 the geometric lemma | \(r_N\circ i_P(\sigma)\) has a filtration indexed by the double cosets \(W_M\backslash W/W_{M'}\), whose graded pieces are of the form \(i\circ w\circ r(\sigma)\); hence the formula for the semisimplification | B1; through L81, L88; L85 (discarded) | faithful | {{status:classical}} |
| L86 irreducible implies admissible | smooth irreducible representations of \(\mathrm{GL}_n(k)\) are admissible | through L88 | faithful | {{status:classical}} |
| L87 finite length | for \(n=\sum d_a\), \(r_N\) takes smooth representations of finite length to ones of finite length, and so does \(i_P\) | through L88 | faithful | {{status:classical}} |
| L92 the geometric lemma (filtration part) | existence of the filtration of L77 and the description of its graded pieces | B7 | faithful | {{status:classical}} |

### Differences from the original statements

All six are standard results of the representation theory of \(p\)-adic \(\mathrm{GL}_n\), written on the code's own definitions of smooth representations, Jacquet functors and normalised induction; L86 and L87 restate the first two parts of L71 separately, and L92 is the first half of L77. L72 is the theorem of Borel and Casselman for \(\mathrm{GL}_n\), with no restriction.

## Example

\(G=\mathrm{GL}_2(\mathbb Q_p)\), \(\nu=\lvert\cdot\rvert\). The principal series \(\nu^{1/2}\times\nu^{-1/2}=i_B(\nu^{1/2}\otimes\nu^{-1/2})\) has length \(2\), with composition factors the Steinberg representation \(\mathrm{St}\) and the trivial representation \(\mathbf 1\) ([[zelevinsky-segments]]).

The geometric lemma (L77): \(W=S_2\) has two elements, so the semisimplification of \(r_{N_0}(\chi_1\times\chi_2)\) is \(\chi_1\otimes\chi_2\oplus\chi_2\otimes\chi_1\), two-dimensional. Here it is \(\nu^{1/2}\otimes\nu^{-1/2}\oplus\nu^{-1/2}\otimes\nu^{1/2}\), the two summands coming from \(\mathrm{St}\) and from \(\mathbf 1\), one dimension each: in normalised Jacquet modules \(r_{N_0}(\mathbf 1)=\nu^{-1/2}\otimes\nu^{1/2}\), so \(\nu^{1/2}\otimes\nu^{-1/2}\) comes from \(\mathrm{St}\).

Borel–Casselman (L72): \(\dim V^I=\dim(V_{N_0})^{T(\mathbb Z_p)}\). For the principal series both sides are \(2=\lvert W\rvert\); for \(\mathbf 1\) both are \(1\); for \(\mathrm{St}\) both are \(1\) too (the Steinberg representation has a one-dimensional space of Iwahori-fixed vectors). \(1+1=2\) agrees with the length \(2\).

## Role in this problem

This is the foundation of \(p\)-adic representation theory: the items on the Zelevinsky classification, tempered representations and depth-zero representations are deduced from it ([[lit-zelevinsky-polynomial-ring]], [[lit-unitary-products-irreducible]], [[lit-depth-zero-induction]]), and in the route they give the structure of the local components needed by \((\mathrm{LLC}^{-})\) and (LG) ([[partial-llc]]). L71 occurs in the local representation theory bundle B1, the unitary-group hypothesis bundle B7 and the theta local inputs B8, L77 in B1, L92 in B7, L72 in B8; L86 and L87 serve only to prove the item L88 on tempered representations. All six are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Bernstein–Zelevinsky 1976, 1977 (finiteness, the geometric lemma); Jacquet 1975, Bernstein 1974 (irreducible implies admissible); Borel 1976, Casselman 1980 (Iwahori-fixed vectors); Bushnell–Henniart 2006 (the example for \(\mathrm{GL}_2\)).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L71 `bernstein_zelevinsky_finiteness_of_literature`; `Published.BernsteinZelevinskyFiniteness` (`src/Development/AbelianVarietyTheory/PublishedTheorems/TwistedTraceFormula/HasFiniteLengthOfIsIrreducible.lean`).
  - L72 `borel_casselman_of_literature`; `GlobalTheory.Published.BorelCasselman` (`…/TwistedTraceFormula/BorelCasselman.lean`).
  - L77 `geometric_restriction_of_literature`; `Published.GeometricLemma` (`…/TwistedTraceFormula/ExistsCellOfIsSubquotient.lean`).
  - L86 `irreducible_admissible_gl_of_literature`; `GlobalTheory.Published.IrreducibleAdmissibleGL` (`…/PublishedTheorems/Divisors₂/IrreducibleAdmissibleGL.lean`).
  - L87 `standard_functors_finite_length_of_literature`; `GlobalTheory.Published.StandardFunctorsFiniteLength` (`…/Divisors₂/StandardFunctorsFiniteLength.lean`).
  - L92 `geometric_restriction_filtration_of_literature`; `GlobalTheory.Published.GeometricLemmaFiltration` (`…/TwistedTraceFormula/GeometricLemmaFiltration.lean`).
