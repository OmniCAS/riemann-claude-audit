## Statement

This bundle holds four items on depth-zero representations: the passage of depth zero between cuspidal supports and induction, and the isomorphism of Jacquet modules in the sense of Moy–Prasad ([[depth-zero-supercuspidals]]). Let \(K=\mathrm{GL}_n(\mathcal O)\) and \(K_1=1+\varpi M_n(\mathcal O)\) its first congruence subgroup; an irreducible representation \(\pi\) has **depth zero** if \(\pi^{K_1}\neq0\). Let \(P=MN\) be a standard parabolic subgroup and \(V_N\) the Jacquet module.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L81 depth-zero induction | if every representation in the cuspidal support of \(\pi\) has depth zero, then \(\pi\) has depth zero | B1; L85 (discarded) | special case (characteristic zero) | {{status:classical}} |
| L90 depth-zero support | if \(\pi\) has depth zero, then every representation in its cuspidal support has depth zero | B7 | faithful | {{status:classical}} |
| L93 the Jacquet isomorphism of Moy–Prasad | \(\pi\) admissible: the projection \(V\to V_N\) maps \(V^{K_1(N\cap K)}\) bijectively onto the corresponding fixed vectors in \(V_N\) | B1 | faithful | {{status:classical}} |
| L89 depth-zero Jacquet injectivity | if \(v\in V^{K_1(N\cap K)}\) has zero image in \(V_N\), then \(v=0\) | B7 | faithful | {{status:classical}} |

### Differences from the original statements

Together the four items are the conclusions of Moy–Prasad theory in the depth-zero case for \(\mathrm{GL}_n\): the depth of a representation equals the depth of its cuspidal support, and Jacquet's lemma in the form for Moy–Prasad filtrations. L89 is the injective half of L93. L81 is stated only for local fields of characteristic zero.

## Example

\(\mathrm{GL}_2(\mathbb Q_p)\). An unramified principal series \(\chi_1\times\chi_2\) has Iwahori-fixed vectors, hence \(K_1\)-fixed vectors, and its cuspidal support \(\{\chi_1,\chi_2\}\) consists of unramified characters, which have depth zero too: L81 and L90 both hold here. Conversely, if \(\chi_1\) is non-trivial on \(1+p\mathbb Z_p\) (depth at least \(1\)), then \(\chi_1\times\chi_2\) has no \(K_1\)-fixed vectors. A depth-zero cuspidal representation is induced from \(ZK\) from the inflation of a cuspidal representation \(\sigma\) of \(\mathrm{GL}_2(\mathbb F_p)\) (of dimension \(p-1\)); its \(K_1\)-fixed vectors, as a representation of \(\mathrm{GL}_2(\mathbb F_p)\), contain \(\sigma\) ([[depth-zero-supercuspidals]]).

## Role in this problem

Depth-zero representations are where the Green parametrisation meets partial local Langlands in the route: the depth-zero law of \((\mathrm{LLC}^{-})\) links the inertial type of a depth-zero cuspidal representation with its Green parameter ([[partial-llc]], [[statement-g-green]]). L81 and L93 are fields of the local representation theory bundle B1, L89 and L90 of the unitary-group hypothesis bundle B7; L81 is also a discarded hypothesis of the lemma producing L85 ([[trivial-literature-slots]]). All four are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Moy–Prasad 1994, 1996 (Moy–Prasad filtrations, depth, Jacquet's lemma); Bushnell–Kutzko 1993 (types for \(\mathrm{GL}_n\)); Bushnell–Henniart 2006 (depth-zero cuspidal representations of \(\mathrm{GL}_2\)).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the statements are under `src/Development/AbelianVarietyTheory/PublishedTheorems/`:
  - L81 `depth_zero_induction_of_literature`, deduced from L77, L71, L80 and others; `GlobalTheory.Published.DepthZeroInduction` (`GaloisCohomology₂/DepthZeroInduction.lean`).
  - L90 `depth_zero_support_of_literature`; `GlobalTheory.Published.DepthZeroSupport` (`GaloisCohomology₂/DepthZeroSupport.lean`).
  - L93 `moy_prasad_jacquet_iso_of_literature`; `GlobalTheory.Published.MoyPrasadJacquetIso` (`GaloisGeometry₂/MoyPrasadJacquetIsoTrivial.lean`).
  - L89 `depth_zero_jacquet_injective_of_literature`; `GlobalTheory.Published.DepthZeroJacquetInjective` (`GaloisGeometry₂/DepthZeroJacquetInjective.lean`).
