## Statement

This bundle holds three items on unitary and tempered representations of \(p\)-adic \(\mathrm{GL}_n\): products of unitary representations are irreducible, tempered representations are products of square-integrable ones, and the classification of generic unitary representations ([[zelevinsky-segments]], [[smooth-representations]]). Notation as in [[lit-zelevinsky-polynomial-ring]].

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L70 unitary products are irreducible | \(\pi_1,\pi_2\) smooth, irreducible and unitarisable: \(\pi_1\times\pi_2\) is irreducible | B1, B7, B8 | faithful | {{status:classical}} |
| L88 tempered representations | \(\pi\) irreducible: \(\pi\) is tempered if and only if \(\pi\cong\delta_1\times\cdots\times\delta_h\) with the \(\delta_i\) square-integrable | B1 | special case (characteristic zero) | {{status:classical}} |
| L91 the generic unitary dual | \(\pi\) irreducible, unitarisable and generic: \(\pi\) is a product of square-integrable representations and complementary series \(\delta\nu^{\alpha}\times\delta\nu^{-\alpha}\) (\(0<\alpha<\tfrac12\)) | B7 | weaker (one direction, characteristic zero) | {{status:classical}} |

### Differences from the original statements

L70 is Bernstein's theorem, without restriction. L88 is the classification of tempered representations in characteristic zero; in the code it is deduced from the geometric lemma, finiteness and the Zelevinsky classification. L91 has only one direction of the classification of the generic unitary dual, namely that every generic unitary representation has this shape; the converse (such products are unitary and generic) is not stated.

## Example

\(\mathrm{GL}_2(\mathbb Q_p)\). The complementary series \(\nu^{\alpha}\times\nu^{-\alpha}\) is irreducible, generic and unitarisable for \(0<\alpha<\tfrac12\), which is the shape of L91 (\(\delta=\mathbf 1_{\mathrm{GL}_1}\)). As \(\alpha\to\tfrac12\) it becomes reducible, with composition factors \(\mathrm{St}\) and \(\mathbf 1\) (the example of [[lit-bernstein-zelevinsky-finiteness]]): \(\mathbf 1\) is unitary but not generic, and \(\mathrm{St}\) is square-integrable. A product \(\chi_1\times\chi_2\) of two unitary characters (\(\lvert\chi_i\rvert=1\)) is irreducible by L70 and tempered by L88.

## Role in this problem

Local components of automorphic representations are unitary, and those of cuspidal representations are generic; the route uses these three items to determine the shape of the local components involved in (LG) and \((\mathrm{LLC}^{-})\), in particular their temperedness ([[weak-local-global-lg]], [[partial-llc]]). L70 occurs in the local representation theory bundle B1, the unitary-group hypothesis bundle B7 and the theta local inputs B8, L88 in B1, and L91 in B7. All three are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Bernstein 1984 (irreducibility of unitary products); Jacquet 1977, Zelevinsky 1980 (tempered representations); Tadić 1986 (the unitary dual of \(\mathrm{GL}_n\)).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the statements are under `src/Development/AbelianVarietyTheory/PublishedTheorems/`:
  - L70 `bernstein_unitary_product_irreducible_of_literature`; `GlobalTheory.Published.BernsteinUnitaryProductIrreducible` (`TwistedTraceFormula/BernsteinUnitaryProductIrreducible.lean`).
  - L88 `tempered_product_of_square_integrable_of_literature`, deduced from L77, L71, L86, L87, L73 and others; `GlobalTheory.Published.TemperedProductOfSquareIntegrable` (`GaloisGeometry₂/TemperedProductOfSquareIntegrable.lean`).
  - L91 `generic_unitary_dual_gl_of_literature`; `GlobalTheory.Published.GenericUnitaryDualGL` (`GaloisCohomology₂/IsComplementaryProductOfIsCuspidal.lean`).
