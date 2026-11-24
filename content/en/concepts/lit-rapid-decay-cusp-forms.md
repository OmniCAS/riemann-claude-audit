## Statement

This bundle holds the analysis of cusp forms: boundedness and rapid decay of cuspidal functions with their uniform forms, the trace class property of the cuspidal spectrum, Harish-Chandra finiteness, and reduction theory for unitary groups ([[automorphic-forms-adelic]], [[automorphic-forms-definite-unitary]]).

Let \(E/F\) be a CM extension, \(V\) a Hermitian space over \(E\) and \(G=\mathrm U(V)\), with a complex embedding fixed at each infinite place of \(F\). The **height** \(\|g\|\) on \(G(\mathbb A_F)\) is the product over all places of \(\max(\|g_v\|,\|g_v^{-1}\|)\), and the **quotient height** is \(\|g\|_{G(F)}=\inf_{\gamma\in G(F)}\|\gamma g\|\). An **automorphic function** on \(G(\mathbb A_F)\) is a continuous function, invariant under left translation by \(G(F)\) and under right translation by some open subgroup of \(G(\mathbb A_{F,f})\). It has **uniform moderate growth** if it is smooth at infinity and there is an \(N\) with \(|X\varphi(g)|\le C_X\|g\|^N\) for every \(X\in U(\mathfrak g_\infty)\). It is **cuspidal** if for every nonzero isotropic subspace its integral \(\int_{N_P(F)\backslash N_P(\mathbb A_F)}\varphi(ng)\,dn\) along the unipotent radical \(N_P\) of the stabiliser vanishes identically. It is **rapidly decreasing** if \(|\varphi(g)|\,\|g\|_{G(F)}^N\) is bounded for every \(N\).

| Item | Statement in the code | Enters the route | Verdict |
|---|---|---|---|
| L152 rapid decay of cusp forms | a cuspidal automorphic function of uniform moderate growth is rapidly decreasing | B2, B7, B8; through L123 | special case (\(\mathrm U(V)\)) |
| L149 cuspidal functions are bounded | every derivative \(X\varphi\) (\(X\in U(\mathfrak g_\infty)\)) of a cuspidal automorphic function of uniform moderate growth is bounded | B8 | special case (\(\mathrm U(V)\)) |
| L150 uniform decay | for an open subgroup \(U\) and integers \(A,N\) there are finitely many \(X_1,\dots,X_k\in U(\mathfrak g_\infty)\) and a constant \(C\) such that for every cuspidal automorphic function \(\varphi\) invariant under \(U\), smooth, with derivatives of growth exponent at most \(A\): if \(|X_l\varphi(g)|\le c_l\|g\|^A\), then \(|\varphi(g)|\,\|g\|_{G(F)}^N\le C\sum_lc_l\) | B8 | special case (\(\mathrm U(V)\)) |
| L151 decay in Sobolev form | for \(U\) and integers \(N,M\) there are \(d\) and \(C\) such that for such \(\varphi\), \(\sup_g|\varphi(g)|\,\|g\|_{G(F)}^M\le C\sum_{\deg X\le d}\sup_g|X\varphi(g)|\,\|g\|^{-N}\) | B8 | special case (\(\mathrm U(V)\)) |
| L146 boundedness of cusp forms on \(\mathrm{GL}_a\) | \(E\) totally complex: a cusp form \(\varphi\) on \(\mathrm{GL}_a(\mathbb A_E)\) is bounded if \(|\varphi|\) is invariant under the positive real scalars at infinity | through L148 | special case (totally complex fields) |
| L153 trace class property of the cuspidal spectrum | for every smooth compactly supported function \(f\) on \(G(\mathbb A_F)\), \(R_{\mathrm{cusp}}(f)\) is a trace class operator on \(L^2_{\mathrm{cusp}}(G(F)\backslash G(\mathbb A_F))\) | B5, B7, B8 | special case (\(\mathrm U(V)\)) |
| L158 Harish-Chandra finiteness on \(\mathrm U(V)\) | given an open subgroup \(U\), finite-dimensional continuous representations \(\rho_v\) of the maximal compact subgroups \(K_v\cong\mathrm U(p_v)\times\mathrm U(q_v)\) at the infinite places, and eigenvalues \(c\) of central elements: the smooth automorphic forms invariant under \(U\), with \(K_v\)-types in \(\rho_v\), on which the centre acts by \(c\), span a finite-dimensional space | B2, B7, B8 | special case (\(\mathrm U(V)\)) |
| L161 reduction theory for \(\mathrm U(J)\) | \(J\) a non-degenerate Hermitian matrix on \(E^n\); take a Witt frame of rank \(r\), the corresponding minimal parabolic subgroup \(P\) and its split torus \(A\). There are a compact subgroup \(K\), a compact set \(\Omega\) in \(P(\mathbb A_F)^1\) and \(c>0\) such that the Siegel set \(\mathfrak S=\Omega A_cK\) satisfies: \(G(\mathbb A_F)=P(\mathbb A_F)^1A^{+}K\); \(\mathfrak S\) is closed and \(G(\mathbb A_F)=G(F)\mathfrak S\); \(a^{-1}\Omega a\) lies in a fixed compact set for \(a\in A_c\); \(\mathfrak S\) has finite Haar measure, and integrals over \(\mathfrak S\) are controlled by integrals over \(A_c\) weighted by the modulus; \(\|g\|\le C\|\gamma g\|^{A}\) for \(g\in\mathfrak S\), \(\gamma\in G(F)\); smooth cuspidal functions of moderate growth are rapidly decreasing on \(\mathfrak S\) | B8 | special case (\(\mathrm U(J)\)) |

### Differences from the original statements

Except for L146, all items are stated for unitary groups of Hermitian spaces over a CM extension, while the classical theorems hold for general reductive groups, so all are special cases; L146 is the third part of L154 and is stated only for \(\mathrm{GL}_a\) over totally complex fields ([[lit-cuspidal-spectrum-gl]]). The code's automorphic functions are only required to be continuous, left invariant and of some level, not \(K\)-finite or \(\mathfrak Z\)-finite; L149–L152 assume only smoothness and uniform moderate growth, which is exactly the standard hypothesis of the rapid decay theorem for cuspidal functions.

L152 is the classical theorem on rapid decay. L150 and L151 are the uniform forms that its proof yields: the constants depend only on the level, the exponents and finitely many derivatives, so they apply to a family of cuspidal functions at once. L149 is a consequence of rapid decay: the derivatives are again cuspidal of uniform moderate growth, hence rapidly decreasing, in particular bounded.

L153 is the classical fact that smooth compactly supported functions act on the cuspidal spectrum by trace class operators. The code's proof writes \(f\) as a sum of convolutions by the Dixmier–Malliavin factorisation ([[lit-casselman-wallach]]) and uses that a product of Hilbert–Schmidt operators is of trace class. L158 is Harish-Chandra finiteness in the form for unitary groups, with the centre written by Gelfand's invariants \(\operatorname{tr}(E^k)\).

L161 is reduction theory for \(\mathrm U(J)\), with three related facts written into the same item: comparability of the height and the quotient height on Siegel sets (the Siegel property), the integration formula on Siegel sets, and rapid decay of cuspidal functions on Siegel sets.

## Example

Rapid decay on \(\mathrm{SL}_2\). For \(E=\mathbb Q(i)\), \(F=\mathbb Q\) and \(J=\begin{pmatrix}0&1\\1&0\end{pmatrix}\) we have \(\mathrm{SU}(J)\cong\mathrm{SL}_2\), so classical modular forms are a special case of this bundle. Reduction theory here says that every point of the upper half-plane is \(\mathrm{SL}_2(\mathbb Z)\)-equivalent to a point of the Siegel set \(\{x+iy:|x|\le\tfrac12,\ y\ge\tfrac{\sqrt3}2\}\), on which the height is comparable to \(y\).

The cusp form \(\Delta(z)=e^{2\pi iz}\prod_n(1-e^{2\pi inz})^{24}\) of weight \(12\) gives a function on \(\mathrm{SL}_2(\mathbb R)\) of absolute value \(y^6|\Delta(z)|\). It decays rapidly on the Siegel set:
\[
y^{12}|\Delta(iy)|\approx1.79\times10^{-3},\ 1.43\times10^{-2},\ 2.04\times10^{-4},\ 1.02\times10^{-11}\qquad(y=1,2,4,8),
\]
first increasing and then decreasing, because \(|\Delta(iy)|=e^{-2\pi y}(1+O(e^{-2\pi y}))\), so \(y^N|\Delta(iy)|\to0\) for every \(N\). The Eisenstein series \(E_4(iy)\to1\) is not cuspidal: \(y^2|E_4(iy)|\) grows like \(y^2\); it has moderate growth but does not decay.

## Role in this problem

Cusp forms decay rapidly while theta functions only have moderate growth, so integrals of a cusp form against a theta function converge; the route's theta integrals, the doubling method and the Rallis inner product formula all use this ([[lit-siegel-weil-convergent]], [[rallis-inner-product-formula]]). The trace class property gives meaning to the spectral side of the trace formula ([[pretrace-formula]]). L149, L150, L151 and L161 are only in the theta local inputs B8; L152 is in B2, B7 and B8 and is used to prove the doubling method L123; L153 is in the analytic bundle B5, in B7 and in B8; L158 is in B2, B7 and B8; L146 serves only to prove the Gelfand–Kazhdan theorem L148. All eight are proved outright in the code, without \(O\) ([[literature-module]]) {{status:code-review}}.

## Sources

- Harish-Chandra 1968 (finiteness of automorphic forms, rapid decay of cusp forms); Mœglin–Waldspurger 1995 (spectral decomposition and Eisenstein series, chapter I: uniform moderate growth and rapid decay of cuspidal functions); Gelfand–Graev–Piatetski-Shapiro 1969 (discreteness of the cuspidal spectrum and compactness of convolution operators); Dixmier–Malliavin 1978 (factorisation of smooth vectors, from which the trace class property follows); Borel–Harish-Chandra 1962, Borel 1969, Godement 1964, Springer 1994 (reduction theory and Siegel sets).
- The values of \(\Delta(iy)\): computed directly from the product expansion.
- alpoge-lean-archive, the literature module (`src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/ThirdPlaceSeries/EveryCharacterOfLiteratureOfVWin.lean`); the paths below are under `src/Development/AbelianVarietyTheory/`:
  - L152 `cusp_rapid_decay_of_literature`; `GlobalTheory.Published.CuspRapidDecay` (`PublishedTheorems/AutomorphicForms₂/ExistsNormLeHeightPow.lean`, with rapid decay `IsRapidDecay` and the quotient height `quotHeight` in the same file; uniform moderate growth `IsUnifModerate` and the height `height` in `BlockTheory/HeightDefect/WordDerivatives.lean`).
  - L149 `cusp_bounded_of_literature`; `GlobalTheory.Published.CuspBounded` (`PublishedTheorems/TwistedTraceFormula/ExistsQuotHeightMulExpInfLe.lean`).
  - L150 `cusp_decay_bound_of_literature`; `GlobalTheory.Published.CuspDecayBound` (`PublishedTheorems/TwistedTraceFormula/UnifModGrowthOfIsUnifModerate.lean`).
  - L151 `cusp_decay_sobolev_of_literature`; `GlobalTheory.Published.CuspDecaySobolev` (`PublishedTheorems/TwistedTraceFormula/ExistsGrowthSobNeTopOfIsAutFunSm.lean`).
  - L146 `cusp_forms_bounded_gl_of_literature`; `GlobalTheory.Published.CuspFormsBoundedGL` (`PublishedTheorems/AutomorphicForms₂/CuspDiscreteDecompositionGL.lean`).
  - L153 `cusp_trace_class_of_literature`, proved through `PositivityTheory.Prw.cuspTraceClass_of PositivityTheory.Prw.dixmierMalliavinFactorisation_holds`; `Published.CuspTraceClass` (`PublishedTheorems/TwistedTraceFormula/CuspDiscreteDecompositionOfTraceClass.lean`).
  - L158 `harish_chandra_finite_of_literature`; `HarishChandraFinite` (`PublishedTheorems/AutomorphicForms₂/HarishChandraFinite.lean`).
  - L161 `siegel_set_unitary_of_literature`; `GlobalTheory.Published.SiegelSetUnitary` (`PublishedTheorems/Divisors₂/IsSmoothModerateOfIsAutFunSm.lean`).
  - Automorphic and cuspidal functions: `Formalism.L2.Theta.IsAutFun`, `IsCuspFun` (`src/Formalism/LocalToGlobal/BesselHermitianTheta/IsAutFunDef.lean`); the group \(\mathrm U(V)\) comes from the host CM extension of the route's data.
