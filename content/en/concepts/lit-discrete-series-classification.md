## Statement

This bundle holds nine items on the discrete series of the real unitary groups \(\mathrm U(p,q)\): existence, classification and parametrisation, lowest \(K\)-types, independence of the Hermitian form, formal degrees, and holomorphic discrete series ([[discrete-series]], [[unitary-groups-upq]]). Let \(n=p+q\), \(\varepsilon\in\{\pm\}^n\) a signature, \(\mathrm U_\varepsilon=\{g:g^{*}J_\varepsilon g=J_\varepsilon\}\), \(K=\mathrm U(p)\times\mathrm U(q)\). A **Harish-Chandra parameter** is a strictly decreasing \(\lambda\in\mathbb R^n\) with entries in \(\mathbb Z+\tfrac{n-1}2\); \(\rho_n,\rho_c\) are the half-sums of the non-compact and compact positive roots.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L113 existence of discrete series of \(\mathrm U(p,q)\) | for every \(\varepsilon\) and parameter \(\lambda\) there is an irreducible unitary representation of \(\mathrm U_\varepsilon\) with square-integrable matrix coefficients, containing the \(K\)-type \(\lambda+\rho_n-\rho_c\), all of whose \(K\)-types \(\mu\) satisfy \(\lVert\mu+2\rho_c\rVert\ge\lVert\lambda+\rho_n-\rho_c+2\rho_c\rVert\) | B8 | special case | {{status:classical}} |
| L110 existence of discrete series | the same statement as L113 | B5, B7, B8 | special case | {{status:classical}} |
| L107 classification of discrete series | for every \(\varepsilon,\lambda\) there is a square-integrable irreducible unitary representation \(\pi_{\varepsilon,\lambda}\) with infinitesimal character \(\lambda\) and unique lowest \(K\)-type \(\lambda+\rho_n-\rho_c\), its other \(K\)-types being that plus non-negative integral combinations of positive roots; every square-integrable irreducible unitary representation is unitarily equivalent to some \(\pi_{\varepsilon\circ s,\mu}\) | B5, B7 | special case; weaker (bound on the other \(K\)-types) | {{status:classical}} |
| L108 parametrisation of discrete series | for the group data of \(\mathrm U(p,q)\) there is a map from parameters to discrete series such that every discrete series is unitarily equivalent to one of them | B7, B8 | special case | {{status:classical}} |
| L109 parametrisation (existence half) | every parameter is realised by some discrete series | B7, B8 | special case | {{status:classical}} |
| L111 Hermitian uniqueness | if two Hermitian forms are both equivalent to \(J_\varepsilon\), discrete series with the same parameter are unitarily equivalent after conjugation | B8 | special case | {{status:classical}} |
| L112 lowest \(K\)-type | a discrete series with parameter \(\lambda\) contains the lowest \(K\)-type; two discrete series with the same parameter are unitarily equivalent | B8 | special case | {{status:classical}} |
| L115 formal degree | with Haar measure normalised by the compact dual \(\mathrm U(n)\), the formal degree of \(\pi_{\varepsilon,\lambda}\) is \(\prod_{a<b}\lvert\lambda_a-\lambda_b\rvert\big/\prod_{a<b}(b-a)\) | B7, B8 | special case | {{status:classical}} |
| L119 holomorphic discrete series | when the parameter lies in the holomorphic Weyl chamber, the discrete series is a lowest weight representation | B8 | special case | {{status:classical}} |

### Differences from the original statements

Harish-Chandra's theory of discrete series and Schmid's lowest \(K\)-type theorem hold for every real reductive group with a compact Cartan subgroup; here they are stated only for \(\mathrm U(p,q)\), so all are special cases, and the route uses only \(\mathrm U(p,q)\). The bound of L107 on the other \(K\)-types allows all positive roots, while Schmid's theorem uses only the non-compact positive roots; so on this point it is weaker than the original, and the verdict is special case and weaker. L113 phrases the lowest \(K\)-type through Vogan's norm characterisation. L110 and L113 are the same statement, proved once under each of two names.

## Example

\(n=2\), \(\varepsilon=(+,-)\), \(\mathrm U(1,1)\). The parameter \(\lambda=\bigl(\tfrac{k-1}2,-\tfrac{k-1}2\bigr)\) with \(k\ge2\) even (so that the entries lie in \(\mathbb Z+\tfrac12\)) corresponds (on restriction to \(\mathrm{SU}(1,1)\cong\mathrm{SL}_2(\mathbb R)\)) to the holomorphic discrete series of weight \(k\); here \(\rho_c=0\), \(\rho_n=\bigl(\tfrac12,-\tfrac12\bigr)\), and the lowest \(K\)-type \(\lambda+\rho_n=\bigl(\tfrac k2,-\tfrac k2\bigr)\) has weight \(k\) on \(\mathrm{SO}(2)\). L115 gives the formal degree \(\lvert\lambda_1-\lambda_2\rvert/(2-1)=k-1\); the classical formal degree of the weight-\(k\) discrete series for the measure \(dx\,dy/y^2\) is \(\tfrac{k-1}{4\pi}\), differing from \(k-1\) only by the normalisation of the measure.

## Role in this problem

The archimedean components of cusp forms on unitary Shimura varieties are discrete series of \(\mathrm U(p,q)\); the route uses their \(K\)-types, matrix coefficients and formal degrees in the row functions of the master hypothesis list and in the near-orthogonality of Poincaré series ([[discrete-series]], [[near-orthogonality-theorem-s]]). The nine items are spread over the analytic bundle B5, the unitary-group hypothesis bundle B7 and the theta local inputs B8. All are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Harish-Chandra 1965, 1966 (discrete series, formal degrees); Schmid 1975 (lowest \(K\)-types and Blattner's formula); Vogan 1981 (the norm characterisation of lowest \(K\)-types); Knapp 1986 (discrete series of \(\mathrm{SL}_2(\mathbb R)\) and their formal degrees).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the statements are under `src/Development/AbelianVarietyTheory/PublishedTheorems/`:
  - L107 `discrete_series_classification_of_literature`; `GlobalTheory.Published.DiscreteSeriesClassification` (`DiscreteSeriesUnitary₂/DiscreteSeriesClassificationIff.lean`).
  - L108 `discrete_series_cover_of_literature`; `GlobalTheory.Published.DiscreteSeriesCover` (`TwistedTraceFormula/AdmissibleDiscreteSeriesOfHasParam.lean`). L109 `discrete_series_cover_exists_of_literature`; `GlobalTheory.Published.DiscreteSeriesCoverExists` (`AutomorphicForms₂/DiscreteSeriesCoverExistsIff.lean`).
  - L110 `discrete_series_exists_of_literature`; `GlobalTheory.Published.DiscreteSeriesExists := DiscreteSeriesUpqExists` (`AutomorphicForms₂/DsExistsOfDiscreteSeriesExists.lean`). L113 `discrete_series_upq_exists_of_literature`; `GlobalTheory.Published.DiscreteSeriesUpqExists` (`AutomorphicForms₂/DiscreteSeriesUpqExistsIffDsExists.lean`).
  - L111 `discrete_series_hermitian_unique_of_literature`; `GlobalTheory.Published.DiscreteSeriesHermitianUnique` (`TwistedTraceFormula/DiscreteSeriesHermitianUniqueOfClassification.lean`). L112 `discrete_series_lowest_k_type_of_literature`; `GlobalTheory.Published.DiscreteSeriesLowestKType` (`TwistedTraceFormula/DiscreteSeriesLowestKTypeOfClassification.lean`).
  - L115 `formal_degree_compact_dual_of_literature`; `GlobalTheory.Published.FormalDegreeCompactDual` (`AutomorphicForms₂/FormalDegreeCompactDualIff.lean`).
  - L119 `holomorphic_discrete_series_of_literature`; `GlobalTheory.Published.HolomorphicDiscreteSeries` (`TwistedTraceFormula/HolomorphicDiscreteSeries.lean`).
- paper-jaswal-zenodo §6, Table 2 (discrete series and lowest \(K\)-types: Special, \(\mathrm U(p,q)\) only; the bound on the other \(K\)-types allows all positive roots).
