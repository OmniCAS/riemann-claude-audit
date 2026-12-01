## Statement

Let \(E/F\) be a CM extension, \(V\) a Hermitian space of dimension \(m\), \(G_n=U(W_n)\) the unitary group of a split skew-Hermitian space of dimension \(2n\) (\(U(n,n)\) at infinity), and \(\omega\) the Weil representation of \(U(V)\times G_n\) on \(\mathcal S(V^n(\mathbb A))\) ([[weil-representation]], [[reductive-dual-pairs]]). For \(\phi\in\mathcal S(V^n(\mathbb A))\) put
\[
I(g,\phi)=\int_{[U(V)]}\theta(g,h;\phi)\,dh,\qquad \theta(g,h;\phi)=\sum_{x\in V^n(F)}\bigl(\omega(g,h)\phi\bigr)(x),
\]
with the measure normalised so that \([U(V)]\) has total volume \(1\); let \(E(g,s,\Phi_\phi)\) be the Siegel Eisenstein series of the standard section extending \(\Phi_\phi(g)=(\omega(g)\phi)(0)\), and \(s_0=\tfrac{m-n}2\) ([[siegel-eisenstein-series]]).

Theorem (Siegel–Weil formula, anisotropic case). Let \(V\) be anisotropic, for instance totally definite. Then \(E(g,s,\Phi_\phi)\) is holomorphic at \(s_0\), and
\[
E(g,s_0,\Phi_\phi)=\kappa\,I(g,\phi),\qquad \kappa=\begin{cases}1,&n<m,\\2,&m\le n.\end{cases}
\]

For \(m>2n\) both sides converge absolutely and this is Weil's theorem; for \(n<m\le2n\) it was proved by Ichino, and for \(m\le n\) by Yamana (the Eisenstein series needs continuation, while the theta integral still converges because \(V\) is anisotropic). For isotropic \(V\) there are regularised forms (the first and second term identities of Kudla–Rallis; for unitary groups see Ichino and Gan–Qiu–Takeda).

Idea of the proof (convergent range). As functions of \(\phi\), both sides are \(U(V)(\mathbb A)\)-invariant and depend on \(\phi\) only through \(\Phi_\phi\): the \(U(V)(\mathbb A)\)-coinvariants of \(\mathcal S(V^n(\mathbb A))\) embed into the degenerate principal series, a theorem of Rallis. Both sides are automorphic forms on \(G_n\); comparing constant terms along all parabolic subgroups shows that they agree, so the difference is a cusp form; and the difference vanishes because the representation containing it (a quotient of \(I(s_0,\chi_V)\)) cannot be cuspidal. The origin of \(\kappa=2\) is visible in the simplest boundary case: for example, for \(n=m=1\), \(s_0=0\) and the constant term of the Eisenstein series along the Siegel parabolic is \(\Phi_\phi+M(0)\Phi_\phi=2\Phi_\phi\), while that of the theta integral is \(\Phi_\phi\); for general \(n\) this constant term has \(n+1\) terms.

The classical special case is Siegel's formula. Let \(L\) be a positive definite integral lattice and \(L_1,\dots,L_h\) the classes of its genus; then
\[
\frac{\sum_i\theta_{L_i}/|O(L_i)|}{\sum_i1/|O(L_i)|}=E_{\mathrm{gen}(L)},
\]
where the right side is an Eisenstein series whose Fourier coefficients are products of local representation densities. The denominator is the mass of the genus ([[siegel-mass-formula]]).

## Examples

The genus of \(\mathbb Z^4\) (\(Q(x)=x\cdot x\)) has a single class, \(|O(\mathbb Z^4)|=2^4\cdot4!=384\), and Siegel's formula says that \(\theta^4\) is the Eisenstein series of weight \(2\) for \(\Gamma_0(4)\), which is Jacobi's four-square theorem \(r_4(n)=8\sum_{d\mid n,\,4\nmid d}d\); for example \(r_4(3)=32\). The genus of \(E_8\) also has a single class, so \(\theta_{E_8}=E_4\) ([[theta-series]]).

The unitary boundary case \(m=n=1\): \(E=\mathbb Q(i)\), \(V=E\) positive definite, and the genus of \(\mathbb Z[i]\) has a single class. Here \(\kappa=2\); the theta integral is \(\theta_{\mathbb Z[i]}=\sum_xq^{|x|^2}\), and the Eisenstein series with constant term \(2\), divided by \(2\), is \(1+4\sum_n\bigl(\sum_{d\mid n}\chi_{-4}(d)\bigr)q^n\). The two agree, giving \(r_2(n)=4\sum_{d\mid n}\chi_{-4}(d)\), for example \(r_2(65)=16\).

## Role in this problem

Siegel's formula says that the average number of representations over a genus is determined by local data: the prototype of "the local determines the global", and the most basic link between theta series and Eisenstein series.

The main line uses only the convergent range (Weil's theorem, \(m>2n\)), and proves it in the form it needs: the base field is a CM field containing a primitive root of unity of order \(5040\), one side is a sum of \(n\) hyperbolic planes and the other a space of rank \(m\), both unimodular at every finite place, and the Eisenstein series is written as the sum of the zero terms along the Lagrangians ([[lit-siegel-weil-convergent]]). It has three uses. First, applied to a doubled space it gives the doubling identity and the Rallis inner product formula, hence the norms of theta lifts, the injectivity of the lifts, and Hecke \(L\)-values as squared norms of lifts of characters of \(\mathrm U(1)\) ([[rallis-sharp-data]], [[adjoint-theta-lift]], [[character-lift-hecke-l]]). Second, applied to a hyperbolic plane against a definite space it gives the hermitian form of Siegel's formula above: the class sum of the vectors representing a totally positive number is a mass times an explicit archimedean factor and a local density; in the main term of Theorem B it serves as an upper bound that turns sums over rational points into integrals over spheres at the finite places, and it also gives the ratio of the masses in consecutive ranks ([[energy-estimate]], [[siegel-mass-formula]]). Third, the section on false lifts computes constant terms of theta lifts by the zero terms along Lagrangians ([[false-lifts]]).

## Sources

- Siegel 1935 (Siegel's formula); Weil 1965 (the Siegel–Weil formula in the convergent range); Rallis 1984, 1987 (coinvariants and the degenerate principal series); Kudla–Rallis 1988, 1994 (the regularised first term identity); Ichino 2004, 2007 (unitary groups); Yamana 2011 (the singular case \(m\le n\)); Gan–Qiu–Takeda 2014 (the second term identity); Braun 1941 (Siegel's formula for hermitian forms); Grosswald 1985 (the four-square theorem).
- Lean (commit `72fead10`): `Lib/SiegelWeil/Formula/WeilRange.lean` (`New.SiegelWeil.siegel_weil`); `Lib/SiegelWeil/OneVector/SiegelClassSum.lean` (`New.SiegelWeil.siegel_weil_one_vector`, `New.classSum_eq_mul_normDensity`, `New.abs_log_mass_ratio_sub_le`); `Lib/SiegelWeil/RallisInner/Doubling.lean` (`New.SiegelWeil.integral_conj_theta_mul_theta`); `New/Spanning/MainTerm/SiegelTopBound.lean`.
- Liu, *The Rhythm of Primes*, Appendix B.18, Theorems B.30 and B.31, pp. 473–474; §28.4, p. 222.
