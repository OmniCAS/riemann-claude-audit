## Definition

Let \(g:[0,\infty)\to\mathbb C\) be locally integrable. Its **Laplace transform** is
\[
F(s)=\int_0^\infty g(u)\,e^{-su}\,du=\lim_{U\to\infty}\int_0^Ug(u)e^{-su}\,du ,
\]
defined where the limit exists.

**Abscissa of convergence.** If the integral converges at \(s_0\), it converges at every \(s\) with \(\operatorname{Re}s>\operatorname{Re}s_0\). So there is \(\sigma_c\in[-\infty,\infty]\) (the **abscissa of convergence**) such that the integral converges for \(\operatorname{Re}s>\sigma_c\) and diverges for \(\operatorname{Re}s<\sigma_c\); likewise there is an abscissa of absolute convergence \(\sigma_a\ge\sigma_c\). If \(g(u)=O(e^{au})\), then \(\sigma_a\le a\).

**Analyticity.** \(F\) is holomorphic on \(\operatorname{Re}s>\sigma_c\) and may be differentiated under the integral sign: \(F^{(k)}(s)=\int_0^\infty(-u)^kg(u)e^{-su}\,du\).

**Landau's theorem** ([[landau-nonnegative-coefficients]]). If \(g\) is non-negative for all large \(u\) and \(\sigma_c\) is finite, then \(F\) cannot be continued analytically to any neighbourhood of \(s=\sigma_c\): the abscissa of convergence is itself a singularity.

**Relation with the Mellin transform.** For \(H\) on \([1,\infty)\), the substitution \(x=e^u\) gives
\[
\int_1^\infty H(x)x^{-s-1}\,dx=\int_0^\infty H(e^u)e^{-su}\,du ,
\]
so the book's Mellin transform ([[mellin-transform]]) is the Laplace transform of \(g(u)=H(e^u)\). In the logarithmic variable \(x^\theta\) becomes \(e^{\theta u}\), and the interval \([Y,Y^\lambda]\) becomes \([U,\lambda U]\) with \(U=\log Y\).

## Intuition

The singularities of the Laplace transform measure the exponential growth rates of \(g\): a term \(Re^{\rho u}\) in \(g\) is a pole \(R/(s-\rho)\) of \(F\). At a real point \(\sigma>\sigma_c\), the Taylor coefficients of \(F\),
\[
T_k=\frac{(-1)^k}{k!}F^{(k)}(\sigma)=\int_0^\infty g(u)\,e^{-\sigma u}\frac{u^k}{k!}\,du ,
\]
can be read in two ways: on the one hand, by Cauchy–Hadamard, \(\limsup T_k^{1/k}\) is the reciprocal of the distance from \(\sigma\) to the nearest singularity; on the other, the kernel \(e^{-\sigma u}u^k/k!\) is concentrated near \(u\approx k/\sigma\) with relative width about \(k^{-1/2}\), so \(T_k\) only “sees” the values of \(g\) on one interval. This also shows why the windows must get longer: with \(k\approx\sigma U\) the kernel is centred at \(u\approx U\) with width about \(\sqrt{U/\sigma}\), far less than the length \((\lambda-1)U\) of the window \([U,\lambda U]\) on the logarithmic scale; an interval \([Y,cY]\) of fixed ratio has the fixed length \(\log c\) on that scale and cannot hold the kernel. Put together, the two readings are the mechanism of the windowed Landau criterion: an upper bound on a window controls \(T_k\), while the pole nearest to \(\sigma\) makes \(T_k\) large ([[taylor-window-lemmas]], [[cauchy-estimates]]).

The proof of Landau's theorem also uses the \(T_k\): if \(F\) is analytic near \(\sigma_c\), its Taylor series at \(\sigma_0=\sigma_c+1\) converges at \(\sigma_c-\delta\); when \(g\ge0\) all terms \(T_k(1+\delta)^k\) are non-negative, so by monotone convergence the sum can be taken inside the integral, giving \(\int_0^\infty g(u)e^{-(\sigma_c-\delta)u}\,du<\infty\), which contradicts the definition of \(\sigma_c\). The windowed version only knows an upper bound for \(g\) on windows, cannot exchange the order globally like this, and must estimate the \(T_k\) one by one.

## Examples

**An exponential.** \(g(u)=e^{\beta u}\): \(F(s)=1/(s-\beta)\), \(\sigma_c=\sigma_a=\beta\), and \(\beta\) is a pole, as Landau's theorem says. The Taylor coefficients can be computed by hand:
\[
T_k=\int_0^\infty e^{-(\sigma-\beta)u}\frac{u^k}{k!}\,du=(\sigma-\beta)^{-k-1},
\]
so \(T_k^{1/k}\to1/(\sigma-\beta)\), the reciprocal of the distance from \(\sigma\) to the pole.

**An oscillation.** \(g(u)=e^{\beta u}\cos(tu)\) (\(t\neq0\)): \(F(s)=\dfrac{s-\beta}{(s-\beta)^2+t^2}\), with poles \(\beta\pm it\) and \(\sigma_c=\beta\). But \(F\) is analytic at the real point \(\beta\) (\(F(\beta)=0\)): the abscissa of convergence is not a singularity. This does not contradict Landau's theorem, because \(g\) changes sign. With \(\beta=0.8\) and \(t=1\), this is the second example of the page [[windowed-landau-criterion]], \(H(x)=x^{0.8}\cos(\log x)\), in the logarithmic variable.

**Dirichlet series.** \(\sum_na_nn^{-s}=\int_{[0,\infty)}e^{-su}\,dA(e^u)\) with \(A(x)=\sum_{n\le x}a_n\) is a Laplace–Stieltjes transform, and the abscissa of convergence of the Dirichlet series is its \(\sigma_c\). For \(\zeta\), \(A(e^u)=\lfloor e^u\rfloor\), \(\sigma_c=1\), and the coefficients are non-negative, so \(s=1\) must be a singularity: here Landau's theorem recovers the pole of \(\zeta\).

**Concentration of the kernel.** For \(\sigma=1\) and \(k=100\), \(e^{-u}u^{100}/100!\) is the Gamma density with parameter \(101\), with its peak at \(u=100\) and standard deviation about \(10\): \(T_{100}\) essentially depends only on the values of \(g\) on \([70,130]\).

## Role in this problem

- **The logarithmic form of the criterion.** The archive writes the criterion in the logarithmic variable: the pole datum `PoleData g Φ Z` asks that \(g\) be measurable with \(|g(u)|\le Ce^{2u}\), that \(\Phi\) equal the Laplace transform of \(g\) on \(\operatorname{Re}s>2\), and that it be holomorphic on \(\operatorname{Re}s>0\) outside an isolated set \(Z\) ([[pole-datum]]); the window hypothesis `WindowHypU` is an upper bound in integrated form on \([U,(1+\delta)U]\) ([[integrated-window-hypothesis]]) {{status:code-review}}. The proof follows the idea of Taylor coefficients above ([[windowed-landau-criterion]], [[windowed-landau-pole-data]]) {{status:paper}}.
- **The classical one-sided criterion.** Landau's theorem applied to \(f(u)=Ce^{\theta u}-G(e^u)\) gives “an upper bound for all large \(x\) implies a zero-free region” ([[rh-and-prime-error]]); the windowed version cannot use the whole half-line and uses estimates of single Taylor coefficients instead {{status:paper}}.

## Common pitfalls

- **The abscissa of convergence need not be a singularity.** It is one only when \(g\) eventually has one sign (the cosine example above). The criterion uses a weakening of this: positive residues at real poles.
- **Conditional and absolute convergence.** \(\sigma_c\) and \(\sigma_a\) can differ; differentiation and exchanges of order are usually done on \(\operatorname{Re}s>\sigma_a\).
- **Mathlib has no Laplace transform.** This site's pinned Mathlib version has no separate Laplace transform; the closest is `mellin_eq_fourier`, which writes a Mellin transform as a Fourier transform. The archive's `PoleData` writes out the integral \(\int_{u>0}g(u)e^{-su}\,du\) directly.

## Sources

- Widder 1941 (*The Laplace Transform*): abscissa of convergence, analyticity, the theorem on singularities for non-negative functions.
- Landau 1905 (E. Landau, Über einen Satz von Tschebyschef, Math. Ann. 61).
- Mathlib (this site's pinned version): `Mathlib/Analysis/MellinInversion.lean` (`mellin_eq_fourier`).
- Main-line paper (paper-adriazola-route) §2.2–§2.3 (Taylor coefficients and the window theorem).
- Archive: `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauZeroFreeCriterion.lean` (`PoleData`, `WindowHypU`).
