## Statement

Let \(E/F\) be a CM extension, \(V\) a Hermitian space over \(E\), and \(G=\mathrm U(V)\) ([[automorphic-forms-adelic]], [[automorphic-forms-definite-unitary]]). The **height** \(\|g\|\) on \(G(\mathbb A_F)\) is the product over the places of \(\max(\|g_v\|,\|g_v^{-1}\|)\), and the **quotient height** is \(\|g\|_{G(F)}=\inf_{\gamma\in G(F)}\|\gamma g\|\). An **automorphic function** on \(G(\mathbb A_F)\) is a continuous function, left invariant under \(G(F)\) and right invariant under some open subgroup of \(G(\mathbb A_{F,f})\). It has **uniform moderate growth** if it is smooth at infinity and there is \(N\) with \(|X\varphi(g)|\le C_X\|g\|^N\) for every \(X\in U(\mathfrak g_\infty)\). It is **cuspidal** if for every non-zero isotropic subspace the integral \(\int_{N_P(F)\backslash N_P(\mathbb A_F)}\varphi(ng)\,dn\) along the unipotent radical \(N_P\) of its stabiliser vanishes identically. It is **rapidly decreasing** if \(|\varphi(g)|\,\|g\|_{G(F)}^N\) is bounded for every \(N\).

**Theorem 1** (rapid decay). Cuspidal automorphic functions of uniform moderate growth are rapidly decreasing, uniformly: for a fixed open subgroup and growth exponent, \(\sup_g|\varphi(g)|\,\|g\|_{G(F)}^N\) is bounded by the sum of the growth constants of finitely many derivatives \(X_l\varphi\). In particular cuspidal functions and all their derivatives are bounded.

**Theorem 2** (Harish-Chandra finiteness). Given an open subgroup \(U\), a finite-dimensional representation of the maximal compact subgroup at each infinite place and a character of \(\mathfrak z\), the smooth automorphic forms invariant under \(U\), with \(K_\infty\)-types in the given representation, on which \(\mathfrak z\) acts by the given character, span a finite-dimensional space.

**Theorem 3** (the cuspidal spectrum). Every smooth compactly supported function on \(G(\mathbb A_F)\) acts on the cuspidal spectrum \(L^2_{\mathrm{cusp}}\) as a trace class operator; in particular the cuspidal spectrum decomposes discretely with finite multiplicities.

**Theorem 4** (reduction theory). There is a Siegel set \(\mathfrak S\) with \(G(\mathbb A_F)=G(F)\mathfrak S\); on \(\mathfrak S\) the height and the quotient height are comparable; \(\mathfrak S\) has finite measure, so \([G]\) has finite volume; and smooth cuspidal functions of moderate growth decay rapidly on \(\mathfrak S\).

### The form used

The main line does not prove these theorems for general automorphic functions; it takes as forms the bounded functions fixed by a cusp kernel ([[automorphic-forms-adelic]]), and gives explicit constants. Let \(e\) be a cusp kernel at the real places: an integrable minimal idempotent for convolution, decaying polynomially and reproduced by a compactly supported continuous function. A form of type \(e\) is a bounded automorphic function fixed by right convolution with \(e\); \(\lambda(g)\) is the first minimum (cut off at \(1\)) of the lattice moved by \(g\), and the height is \(1/\lambda(g)\). Let \(N\neq0\) be a natural number in the different of \(E\), \(\kappa=\kappa(E,n,N)\ge1\) the cusp constant, \(M\neq0\) and \(0<\delta\le1\).

(a) (Cusps.) If \(\lambda(g)<(\delta/(M\kappa^2))^n\), the short lattice vectors at \(g\) span a non-zero rational isotropic subspace \(A\), and the unipotent radical of its stabiliser is covered by its rational points times the real ball of radius \(\delta\) about \(1\) times the principal level \(M\).

(b) (Cuspidality.) Forms of type \(e\) have vanishing constant terms along the unipotent radicals of all non-zero rational isotropic subspaces. This is a case of Harish-Chandra's theorem that the \(K\)-finite coefficients of a discrete series have vanishing constant terms, and the proof is Godement's argument.

(c) (Oscillation bound.) Let \(F\) be a form of type \(e\) and principal level \(M\), with \(\lambda(g)<(\delta/(M\kappa^2))^n\). If \(\|F(gx)-F(g)\|\le C\) for all real \(x\) within \(\delta\) of \(1\), then \(\|F(g)\|\le C\).

(d) (Rapid decay and finite dimension.) Forms of type \(e\) decay faster than every power of the height, uniformly at a fixed level, and the forms of a fixed type and level span a finite-dimensional space.

There is no differential equation and no trace class property; (d) takes the place of Theorems 1 and 2. Reduction theory appears as the compactness criterion of Mahler and Godement and as Siegel sets, and finite volume is proved only for unitary groups over CM fields, by counting reduced bases.

## Example

Rapid decay on \(\mathrm{SL}_2\). For \(E=\mathbb Q(i)\), \(F=\mathbb Q\) and \(J=\begin{pmatrix}0&1\\1&0\end{pmatrix}\) we have \(\mathrm{SU}(J)\cong\mathrm{SL}_2\), so classical modular forms are a special case. Reduction theory here says that every point of the upper half-plane is \(\mathrm{SL}_2(\mathbb Z)\)-equivalent to a point of the Siegel set \(\{x+iy:|x|\le\tfrac12,\ y\ge\tfrac{\sqrt3}2\}\), on which the height is comparable to \(y\).

The cusp form \(\Delta(z)=e^{2\pi iz}\prod_n(1-e^{2\pi inz})^{24}\) of weight \(12\) gives a function on \(\mathrm{SL}_2(\mathbb R)\) of absolute value \(y^6|\Delta(z)|\). It decays rapidly on the Siegel set; for instance, after multiplication by \(y^6\),
\[
y^{12}|\Delta(iy)|\approx1.79\times10^{-3},\ 1.43\times10^{-2},\ 2.04\times10^{-4},\ 1.02\times10^{-11}\qquad(y=1,2,4,8),
\]
first increasing and then decreasing, because \(|\Delta(iy)|=e^{-2\pi y}(1+O(e^{-2\pi y}))\), so \(y^N|\Delta(iy)|\to0\) for every \(N\). The Eisenstein series \(E_4(iy)\to1\) is not cuspidal: \(y^2|E_4(iy)|\) grows like \(y^2\); it has moderate growth but does not decay.

## Role in this problem

The target forms are the forms on \(\mathrm U(Y_0)\) fixed by the cusp kernel of the target parameter, so they are cuspidal and rapidly decreasing, and at a fixed level they form a finite-dimensional inner product space ([[target-forms]]). Finite dimension is used in the definition of the Poincaré map, which is given by the Riesz representation ([[poincare-map]]); auxiliary forms complete a family of target forms to a basis, and the vanishing at a deep level also uses the cusp kernel ([[auxiliary-forms]], [[deep-level-vanishing]]). Rapid decay makes the product of a form with a theta kernel, which only has moderate growth, integrable, so the theta lifts, the seesaw unfoldings and the Rallis inner product formula of the main line are stated for rapidly decreasing forms ([[global-theta-lift]], [[periods-unfolding]], [[rallis-sharp-data]]). Reduction theory gives the finite volume of \([G]\) and the Siegel sets needed for the Siegel–Weil formula in the convergent range ([[lit-siegel-weil-convergent]]).

## Sources

- Harish-Chandra 1968 (finiteness of automorphic forms, rapid decay of cusp forms); Mœglin–Waldspurger 1995 (spectral decomposition and Eisenstein series, chapter I); Gelfand–Graev–Piatetski-Shapiro 1969 (discreteness of the cuspidal spectrum); Godement 1966 (the spectral decomposition of cusp forms); Borel–Harish-Chandra 1962, Borel 1963, Borel 1969, Godement 1964 (reduction theory and Siegel sets); Borel 2007 (Park City lectures, §§7–8); Miller–Schmid 2012 (rapid decay of cuspidal automorphic forms).
- Lean (commit `72fead10`): `Lib/Adelic/AutomorphicForms/Cuspidality.lean` (`New.Space.exists_cuspFrame`, `New.cuspConst`, `New.Space.IsForm.isCuspidal`, `New.Space.IsCuspidal.norm_le_of_firstMinimum_lt`, `New.Space.IsForm.mem_rapidFunctions`, `New.Space.finite_levelSpace`); `Lib/Adelic/AutomorphicForms/UnipotentRadical.lean` (`New.Space.integral_unipotentRadical_eq_zero`); `Lib/DiscreteSeries/CuspKernel.lean` (`New.DiscreteSeries.integral_idempotentKernel_mul_eq_zero`); `Lib/Adelic/Reduction/FiniteVolume.lean` (`New.exists_isBoundedDualBasis`, `New.Space.isFiniteMeasure_quotMeasure`); `Lib/SiegelWeil/Formula/WeilRange.lean` (`New.SiegelWeil.exists_siegel_set`).
- Liu, *The Rhythm of Primes*, Appendix B.14, Theorem B.26, p. 469; Appendix B.12, p. 468.
- Values of \(\Delta(iy)\): computed directly from the product expansion.
