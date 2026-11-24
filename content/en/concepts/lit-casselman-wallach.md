## Statement

This bundle holds seven items of the representation theory of real reductive groups that connect Hilbert space representations, smooth representations and Harish-Chandra modules: the Casselman–Wallach theorem, the Dixmier–Malliavin factorisation, globalisation, Harish-Chandra's analyticity and Harish-Chandra modules, \(K\)-finite vectors, and the Schur orthogonality relations ([[discrete-series]]). Notation as in [[lit-discrete-series-classification]]; \(\mathfrak g\) is the Lie algebra and \(V_K\) the \(K\)-finite vectors.

| Item | Statement in the code | Enters the route | Verdict | Status |
|---|---|---|---|---|
| L106 Casselman–Wallach | \(\sigma\) an irreducible unitary representation of \(\mathrm U_\varepsilon\), \(E\) a smooth Fréchet representation of moderate growth, \(T_0\colon\sigma_K\to E\) a \((\mathfrak g,K)\)-map: \(T_0\) extends uniquely to a continuous \(G\)-map on smooth vectors, with closed image and control of Sobolev norms | B7, B8 | special case | {{status:classical}} |
| L114 Dixmier–Malliavin | \(G\) a closed subgroup of \(\mathrm{GL}_n(\mathbb C)\): every \(f\in C_c^\infty(G)\) is a finite sum of convolutions \(g_i*h_i\) with the supports of the \(g_i\) inside a given neighbourhood of \(1\) | B5, B7, B8 | special case | {{status:classical}} |
| L116 globalisation | for admissible representations of \(\mathrm U(p,q)\): closed subrepresentations correspond to \((\mathfrak g,K)\)-submodules; the characterisation of infinitesimal equivalence | B8 | special case | {{status:classical}} |
| L117 Harish-Chandra analyticity | for admissible representations of \(\mathrm U(p,q)\): \(K\)-finite matrix coefficients are analytic; the corresponding submodule is dense | B5, B7 | special case | {{status:classical}} |
| L118 Harish-Chandra modules | for the group data of \(\mathrm U(p,q)\): the \(K\)-finite vectors of an irreducible unitary representation form a Harish-Chandra module, and orbit maps of \(K\)-finite vectors are analytic | B7, B8 | special case | {{status:classical}} |
| L120 \(K\)-finite vectors | an irreducible unitary representation of \(\mathrm U_\varepsilon\) is admissible; orbit maps of \(K\)-finite vectors are analytic; \(V_K\) is dense and \(\mathfrak g\)-stable, and algebraically irreducible as a \((\mathfrak g,K)\)-module | B8 | special case | {{status:classical}} |
| L121 Schur orthogonality | \(G\) locally compact and unimodular, \(\pi\) irreducible unitary with one non-zero square-integrable matrix coefficient: then all matrix coefficients are square-integrable and there is \(d>0\) with \(\int_G\langle w,\pi(g)v\rangle\overline{\langle w',\pi(g)v'\rangle}\,dg=\langle v',v\rangle\langle w,w'\rangle/d\) | B7, B8 | faithful | {{status:classical}} |

### Differences from the original statements

L106 is stated only for unitary source representations, while the Casselman–Wallach theorem holds for all Harish-Chandra modules; L114 only for linear groups, while Dixmier–Malliavin holds for all Lie groups; L118 and L120 only for \(\mathrm U(p,q)\), while the corresponding results hold for general real reductive groups. L116 and L117 are Harish-Chandra's general conclusions on admissible representations, also stated only for \(\mathrm U(p,q)\), and written on the code's own definitions of "admissible" and "\(K\)-finite". These six are special cases, and the route uses only these cases. L121 is the orthogonality relation for square-integrable representations, the constant \(d\) being the formal degree (L115 in [[lit-discrete-series-classification]]).

## Example

L121 for a compact group: \(G=\mathrm U(1)\) with Haar measure \(d\theta/2\pi\) and \(\pi(e^{i\theta})=e^{ik\theta}\) on \(\mathbb C\). The matrix coefficient is \(\langle1,\pi(g)1\rangle=e^{ik\theta}\) and \(\int\lvert e^{ik\theta}\rvert^2\,d\theta/2\pi=1\), so \(d=1=\dim\pi\): for a compact group with probability measure the formal degree is the dimension. For the weight-\(k\) discrete series of \(\mathrm{SL}_2(\mathbb R)\), \(d=\tfrac{k-1}{4\pi}\) (for the measure \(dx\,dy/y^2\)); see the example of [[lit-discrete-series-classification]].

L120 for the weight-\(k\) holomorphic discrete series of \(\mathrm{SL}_2(\mathbb R)\): the \(K=\mathrm{SO}(2)\)-finite vectors are the finite sums of vectors of weights \(k,k+2,k+4,\dots\), and they are dense in the Hilbert space; the raising and lowering operators in \(\mathfrak g\) move between these weights, and the lowering operator kills weight \(k\), so the \((\mathfrak g,K)\)-module is irreducible.

## Role in this problem

The route constructs cusp forms and Poincaré series on unitary Shimura varieties and evaluates them in the row functions of the master hypothesis list: all this requires moving between Hilbert space representations, smooth vectors and \(K\)-finite vectors, and estimating matrix coefficients ([[near-orthogonality-theorem-s]], [[master-hypothesis-list]]). The consumption lemma of the final implication reads the two fields Casselman–Wallach and Harish-Chandra modules of \(P\) directly. The seven items are spread over the analytic bundle B5, the unitary-group hypothesis bundle B7 and the theta local inputs B8; all are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Casselman 1989, Wallach 1992 (smooth globalisation); Dixmier–Malliavin 1978; Harish-Chandra 1953 (admissible representations, analyticity, \(K\)-finite vectors); Godement 1952 (orthogonality relations of square-integrable representations); Knapp 1986 (the examples for \(\mathrm{SL}_2(\mathbb R)\)).
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the statements are under `src/Development/AbelianVarietyTheory/PublishedTheorems/`:
  - L106 `casselman_wallach_of_literature`; `GlobalTheory.Published.CasselmanWallach` (`AutomorphicForms₂/HasDRepIffHasDerivAt.lean`).
  - L114 `dixmier_malliavin_factorisation_of_literature`; `Published.DixmierMalliavinFactorisation` (`TwistedTraceFormula/IsClosedEmbeddingOfLocallyCompact.lean`).
  - L116 `gk_globalisation_of_literature`; `GlobalTheory.Published.GKGlobalisation := AdmissibleClosure ∧ InfinitesimalEquivalence` (`TwistedTraceFormula/IsAdmissibleSubOfFiniteDimensional.lean`).
  - L117 `harish_chandra_analyticity_of_literature`; `GlobalTheory.Published.HarishChandraAnalyticity := AdmissibleCoefficientsAnalytic ∧ LeviSubmoduleDense` (`TwistedTraceFormula/AdmissibleCoefficientsAnalytic.lean`).
  - L118 `harish_chandra_modules_of_literature`; `GlobalTheory.Published.HarishChandraModules` (`TwistedTraceFormula/HarishChandraModulesOn.lean`).
  - L120 `k_finite_vectors_unitary_of_literature`; `GlobalTheory.Published.KFiniteVectorsUnitary` (`TwistedTraceFormula/IsIrrKSubOfIsKTypeOf.lean`).
  - L121 `schur_orthogonality_square_integrable_of_literature`; `Published.SchurOrthogonalitySquareIntegrable` (`TwistedTraceFormula/SchurOrthogonalitySquareIntegrable.lean`).
  - Read by the consumption lemma: `GlobalTheory.Fc.StageOne.rowFun_at_gridA_alt P.discreteSeriesCover P.harishChandraModules P.cuspRapidDecay P.casselmanWallach …` (`ThirdPlaceSeries/SiegelEisensteinSecondTermHypotheses.lean`).
