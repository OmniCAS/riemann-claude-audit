## Statement

This bundle is about degenerations and duality of abelian schemes: extension of homomorphisms of semi-abelian schemes, semi-negativity of Lie algebras, semistable reduction, dual abelian schemes and Zarhin's trick ([[abelian-varieties]]). A **semi-abelian scheme** is a smooth commutative group scheme with connected fibres, each geometric fibre an extension of an abelian variety by a torus.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L33 extension of semi-abelian homomorphisms | \(S\) a noetherian normal scheme, \(U\subset S\) a dense open subset, \(G,H\) semi-abelian schemes over \(S\): every group homomorphism \(G_U\to H_U\) extends uniquely to \(G\to H\) | B9 | faithful | {{status:classical}} |
| L34 semi-negativity of the Lie algebra | \(k\) of characteristic zero, \(C/k\) a smooth projective geometrically connected curve, \(G/C\) a semi-abelian scheme: every vector subbundle \(W\) of \(\operatorname{Lie}G\) has \(\deg\det W\le0\) | covolume bound | faithful | {{status:classical}} |
| L35 semistable reduction | \(K/\mathbb Q_p\) finite, \(A/K\) a principally polarised abelian variety: there are a finite extension \(K'/K\) and a semi-abelian scheme over \(\mathcal O_{K'}\) with generic fibre \(A_{K'}\) | B9 | special case | {{status:classical}} |
| L36 the dual abelian scheme | for every abelian scheme \(A\) over any scheme \(S\) there are an abelian scheme \(B\) of the same dimension and a line bundle \(P\) on \(A\times B\) such that \(B\) is dual to \(A\) and \(A\) is dual to \(B\) (with \(P\) and its transpose) | through L37 | undetermined (the code's notion of duality not compared) | {{status:unverified}} |
| L37 Zarhin's trick | \(C\) an algebraically closed valued field with valuation ring \(R\), \(A/R\) an abelian scheme with a relatively ample line bundle: there are a principally polarised abelian scheme \(P/R\) and homomorphisms \(i\colon A\to P\), \(r\colon P\to A\) with \(r\circ i=\mathrm{id}_A\) | covolume bound | special case | {{status:classical}} |

### Differences from the original statements

L33 is the extension theorem for homomorphisms of semi-abelian schemes over a normal base. L34 is equivalent to \(\omega_G=(\operatorname{Lie}G)^\vee\) being nef, that is, to the semi-positivity of the Hodge bundle of a semi-abelian scheme in characteristic zero.

L35 is stated only for principally polarised abelian varieties over \(p\)-adic fields; the semistable reduction theorem holds for every abelian variety over the fraction field of any discrete valuation ring, so this is a special case. L37 is stated only over the valuation ring of an algebraically closed valued field; Zarhin's trick (\((A\times A^\vee)^4\) carries a principal polarisation and \(A\) is a direct factor of it) works for every polarised abelian scheme, so it is a special case too.

L36 asserts that the dual is an abelian scheme over any base scheme. The code's abelian schemes are smooth proper geometrically connected group schemes, with no projectivity required; the dual is given by a universal property: the line bundle \(P\) on \(A\times B\) is additive and trivial along the zero section, and for every \(T\), every additive line bundle on \(A\times T\) is uniquely the pull-back of \(P\) along some \(T\to B\). In the literature the dual exists in general first as an algebraic space, and is a scheme when \(A\) is projective. The code's statement is more general than this, and its definitions of "additive" and of duality have not been compared with the classical Picard functor, so this page gives no verdict on L36.

## Example

L35: let \(p\ge5\) and \(E\colon y^2=x^3+p\) over \(\mathbb Q_p\). Its reduction at \(p\), \(y^2=x^3\), is a cusp: additive reduction. Over \(K'=\mathbb Q_p(p^{1/6})\) substitute \(x=p^{1/3}x'\), \(y=p^{1/2}y'\); the equation becomes \(y'^2=x'^3+1\), whose discriminant is a unit, so \(E_{K'}\) has good reduction: the abelian variety (here an elliptic curve) acquires semi-abelian (here abelian) reduction after a finite extension.

L34: let \(S\to\mathbb P^1\) be a rational elliptic surface with a section whose singular fibres are all nodal cubics (a general rational elliptic surface has exactly \(12\) of them), and \(G\) the identity component of the smooth locus, a semi-abelian scheme over \(\mathbb P^1\). Then \(\operatorname{Lie}G=\omega^{-1}\) and \(\deg\omega=\chi(\mathcal O_S)=1\), so \(\deg\operatorname{Lie}G=-1\le0\).

## Role in this problem

All five serve the covolume bound for lattices of cusp forms on unitary Shimura varieties ([[cusp-form-covolume-bound]]): at the boundary of a toroidal compactification the universal abelian scheme degenerates to a semi-abelian scheme, and controlling the metric and the degree of the Hodge bundle uses the extension of homomorphisms and the semi-negativity of Lie algebras; Zarhin's trick reduces to the principally polarised case ([[shimura-varieties]]). L34 and L37 are two of the fifteen inputs of the covolume bound and enter the final implication directly ([[open-literature-statements]]); L33 and L35 are fields of the arithmetic-geometry bundle B9; L36 serves only to prove L37. All five are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Grothendieck 1972 (SGA 7, semistable reduction); Faltings–Chai 1990 (semi-abelian schemes, extension of homomorphisms, duality); Faltings 1983, Moret-Bailly 1985 (semi-positivity of the Hodge bundle); Zarhin 1974; Mumford 1970 (duality and the Poincaré bundle); Silverman 2009 (potential good reduction as in the example).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L33 `semi_abelian_hom_extension_of_literature`; `GlobalTheory.Published.SemiAbelianHomExtension` (`src/Development/AbelianVarietyTheory/PublishedTheorems/SemiabelianTori/GeometricallyConnectedSplitTorusAff.lean`).
  - L34 `semi_abelian_lie_seminegative_of_literature`; `GlobalTheory.Published.SemiAbelianLieSeminegative` (`…/PublishedTheorems/Divisors₂/InterNumDetNonposSplitTorus.lean`).
  - L35 `semistable_reduction_st_of_literature`; `GlobalTheory.Published.SemistableReductionSt` (`…/PublishedTheorems/SemistableReduction₂/SemistableReductionSt.lean`).
  - L36 `dual_abelian_scheme_of_literature`; `GlobalTheory.Published.DualAbelianScheme` (`…/Divisors₂/ExistsCrystalPairing.lean`).
  - L37 `zarhin_statement`, deduced from L36 by `PositivityTheory.HtPt.Narrow.zarhin`; `GlobalTheory.CompanionTheory.Ar.GR.ZarhinStatement` (`src/Development/AutomorphicSpectrum/PublishedTheorems/Algebra₂/ZarhinStatement.lean`).
- paper-adriazola-route `EXTERNAL_THEOREMS.md` V12 (Zarhin's trick is one of the leaves of the covolume branch).
