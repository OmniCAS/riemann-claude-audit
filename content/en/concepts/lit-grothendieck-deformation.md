## Statement

This bundle holds six basic facts on abelian varieties and abelian schemes: the number of torsion points, de Rham cohomology, sections of principal polarisations, and deformation theory along divided-power thickenings ([[abelian-varieties]]). Let \(R\to R_0\) be surjective with kernel \(I\) carrying nilpotent divided powers, \(A_0\) an abelian scheme of relative dimension \(g\) over \(R_0\), \(H^1_{\mathrm{dR}}\) first de Rham cohomology and \(\operatorname{Fil}\) the Hodge filtration.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L27 torsion of abelian varieties | \(k\) algebraically closed, \(A/k\) an abelian variety of dimension \(g\), \(n\) invertible in \(k\): \(\#A[n](k)=n^{2g}\) | B9 | faithful | {{status:classical}} |
| L28 de Rham cohomology of abelian schemes | five parts: \(H^1_{\mathrm{dR}}(A/R)\) is locally free of rank \(2g\); \(\operatorname{Fil}\) is a direct summand of rank \(g\) and the Lie algebra sequence is exact; compatibility with base change; crystalline rigidity along nilpotent divided-power thickenings; the pairing from a polarisation makes \(\operatorname{Fil}\) isotropic | B9; through L30 | faithful; notions not unfolded | {{status:classical}} |
| L29 lifting abelian schemes | for any lift \(A'\) of \(A_0\) and any direct summand \(F\) of \(H^1_{\mathrm{dR}}(A'/R)\) lifting \(\operatorname{Fil}(A_0)\), there is a lift \(A\) whose Hodge filtration corresponds to \(F\) under the crystalline isomorphism; a homomorphism \(f_0\colon A_0\to B_0\) that preserves the lifted filtrations lifts uniquely | through L30 | faithful | {{status:classical}} |
| L30 Grothendieck's deformation theory | the previous item together with: the crystalline isomorphism \(H^1_{\mathrm{dR}}(A/R)\cong H^1_{\mathrm{cris}}(A_0/R)\) is bijective and \(\operatorname{Fil}(A)\) is an admissible lift of \(\operatorname{Fil}(A_0)\) | covolume bound; through L31 | faithful | {{status:classical}} |
| L31 Grothendieck–Messing | L30 in the case where \(p\) is nilpotent in \(R\) | B9 | faithful | {{status:classical}} |
| L32 sections of a principal polarisation | \(k\) algebraically closed, \((A,L)\) a principally polarised abelian variety: \(\dim H^0(A,L)=1\) | B9 | faithful | {{status:classical}} |

### Differences from the original statements

L29–L31 are three layers of Grothendieck–Messing theory: lifts correspond to lifts of the Hodge filtration, lifts of homomorphisms are governed by the filtrations, and the crystalline isomorphism itself. L30 does not require \(p\) to be nilpotent in \(R\), only the divided powers to be nilpotent. The Grothendieck–Messing theorem for \(p\)-divisible groups requires \(p\) nilpotent, and L31 is the same statement with that hypothesis added; for abelian schemes, deformation theory holds for general nilpotent divided-power thickenings through the universal vector extension, and L30 should be compared with that form. We judge it faithful on that comparison, without checking every hypothesis of that form.

The five parts of L28 are the basic properties of de Rham cohomology of abelian schemes. They are written on the code's own definitions of \(H^1_{\mathrm{dR}}\), the Hodge filtration and the crystalline isomorphism, which this page does not unfold, so its verdict carries the flag "notions not unfolded" ([[bespoke-notions-caveat]]).

## Example

\(g=1\), \(E\colon y^2=x^3-x\) over \(\mathbb C\), \(n=2\). The points of order \(2\) are the points with \(y=0\), namely \((0,0),(1,0),(-1,0)\); with the origin \(O\) there are \(4=2^{2\cdot1}\), which is L27.

The principal polarisation of \(E\) corresponds to the line bundle \(L=\mathcal O(O)\). \(H^0(E,\mathcal O(O))\) consists of the functions with at most a simple pole at \(O\), and these are only the constants (an elliptic curve has no function with a single simple pole), so its dimension is \(1\), which is L32. Compare \(\mathcal O(2O)\): \(H^0\) is spanned by \(1,x\), of dimension \(2=\deg\), as Riemann–Roch says.

## Role in this problem

This bundle serves the covolume bound for lattices of cusp forms on Shimura varieties ([[cusp-form-covolume-bound]]): unitary Shimura varieties parametrise abelian schemes with extra structure, their de Rham cohomology and Hodge filtration give the Hodge bundle, and deformation theory describes the lifts of these objects along divided-power thickenings ([[shimura-varieties]]). L30 is one of the fifteen inputs of the covolume bound and enters the final implication directly ([[open-literature-statements]]); L27, L28, L31 and L32 are fields of the arithmetic-geometry bundle B9. All six are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Mumford 1970 (torsion points, sections of principal polarisations); Berthelot–Breen–Messing 1982 (de Rham cohomology and crystals of abelian schemes); Grothendieck 1970; Messing 1972; Mazur–Messing 1974 (universal vector extensions and deformations).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`):
  - L27 `ab_mul_n_st_of_literature`; `GlobalTheory.Published.AbMulNSt` (`src/Development/AbelianVarietyTheory/PublishedTheorems/Landherr₂/DimEqZero.lean`).
  - L28 `abelian_de_rham_of_literature`; `AbelianDeRham.AbelianDeRham := Free ∧ Hodge ∧ BaseChange ∧ Rigid ∧ Duality` (`…/PublishedTheorems/Divisors₂/CrysToDRBijective.lean`).
  - L29 `abelian_lifting_of_literature`; `GlobalTheory.Published.AbelianLifting` (`…/Divisors₂/AbelianLifting.lean`).
  - L30 `grothendieck_deformation_of_literature`, deduced from L28 and L29; `GlobalTheory.Published.GrothendieckDeformation` (`…/Divisors₂/GrothendieckDeformation.lean`), `GrothendieckMessing.At := Canonical ∧ LiftObj ∧ LiftHom` (`…/Divisors₂/CanonicalOfAbelianDeRham.lean`).
  - L31 `grothendieck_messing_of_literature`, deduced from L30; `GrothendieckMessing` (same file, with the extra hypothesis `IsNilpotent (p : R)`).
  - L32 `principal_polarisation_one_section_of_literature`; `GlobalTheory.Published.principalPolarisationOneSection` (`…/PublishedTheorems/AbelianLaws/PrincipalPolarisationOneSection.lean`).
