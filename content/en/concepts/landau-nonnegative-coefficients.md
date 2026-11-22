## Statement

**Theorem (Landau, integral form).** Let \(f\ge0\) be locally integrable on \([0,\infty)\), and let
\[
F(s)=\int_0^\infty f(u)\,e^{-su}\,du
\]
have a finite abscissa of convergence \(\sigma_c\): the integral converges for real \(\sigma>\sigma_c\) and diverges for \(\sigma<\sigma_c\). Then \(F\), which is holomorphic on \(\operatorname{Re}s>\sigma_c\), cannot be continued analytically to any neighbourhood of the real point \(s=\sigma_c\).

**Series form.** If \(a_n\ge0\) and the [[dirichlet-series|Dirichlet series]] \(D(s)=\sum_{n\ge1}a_nn^{-s}\) has a finite abscissa of convergence \(\sigma_c\), then \(s=\sigma_c\) is a singularity of \(D\). (A Dirichlet series is the Laplace–Stieltjes integral \(\int e^{-su}\,dA(e^u)\); the proof is the same.)

**An equivalent reading.** If \(F\) continues analytically to a region containing the real half-line \((\theta,\infty)\), then \(\sigma_c\le\theta\): the integral converges on all of \(\operatorname{Re}s>\theta\) and equals \(F\) there. For non-negative functions convergence and absolute convergence coincide, so “the integral converges as far as the continuation reaches along the real axis”.

**Corollary (one-sided criterion).** Let \(0<\theta<1\). If there are \(C\) and \(x_0\) such that the smoothed Chebyshev function satisfies \(G(x)\le Cx^\theta\) for all \(x\ge x_0\), then \(\zeta(s)\neq0\) for all \(\operatorname{Re}s>\theta\).

**Proof.** Suppose \(F\) continues to the disc of radius \(\varepsilon\) around \(\sigma_c\). Take \(\sigma_0=\sigma_c+1\). The union of the half-plane \(\operatorname{Re}s>\sigma_c\) and this small disc contains the disc of radius \(1+\delta\) around \(\sigma_0\) once \(\delta>0\) is small enough (the part of the large disc outside the half-plane is a lune of width \(\delta\) and height about \(2\sqrt{2\delta}\); \(\sqrt{2\delta+\delta^2}+\delta<\varepsilon\) suffices). So the Taylor series of \(F\) at \(\sigma_0\) converges at \(s=\sigma_c-\delta\). Since \(\sigma_0>\sigma_c\) one may differentiate under the integral, \(F^{(k)}(\sigma_0)=\int_0^\infty(-u)^kf(u)e^{-\sigma_0u}\,du\), and so
\[
F(\sigma_c-\delta)=\sum_{k\ge0}\frac{F^{(k)}(\sigma_0)}{k!}(-1-\delta)^k=\sum_{k\ge0}\int_0^\infty f(u)\,e^{-\sigma_0u}\,\frac{\bigl((1+\delta)u\bigr)^k}{k!}\,du .
\]
Every term is non-negative (this is where \(f\ge0\) is used), so by monotone convergence the sum may be taken inside the integral:
\[
\sum_{k\ge0}\int_0^\infty\cdots=\int_0^\infty f(u)\,e^{-\sigma_0u}e^{(1+\delta)u}\,du=\int_0^\infty f(u)\,e^{-(\sigma_c-\delta)u}\,du<\infty .
\]
The integral converges at \(\sigma_c-\delta<\sigma_c\), contradicting the definition of \(\sigma_c\).

**Proof of the corollary.** For \(u\ge\log x_0\), \(f(u)=Ce^{\theta u}-G(e^u)\ge0\); the finite piece on \([0,\log x_0]\) adds an entire function to the Laplace transform and does not affect singularities. Write \(F_G(s)=\int_1^\infty G(x)x^{-s-1}dx\) (after the substitution \(x=e^u\) this is the Laplace transform of \(G(e^u)\)); the transform of \(f\) is \(C/(s-\theta)-F_G(s)\). \(F_G\) is meromorphic on \(\mathbb C\), analytic at \(s=1\), and its poles in \(\operatorname{Re}s>0\) lie only at the zeros of \(\zeta\) ([[mellin-transform-chebyshev]]). Since \(\zeta\) has no zeros on the real interval \((0,1)\), this transform is analytic along the real half-line \((\theta,\infty)\). By the equivalent reading, \(\sigma_c\le\theta\), and the integral converges and is holomorphic on \(\operatorname{Re}s>\theta\); hence \(F_G\) is holomorphic on \(\operatorname{Re}s>\theta\), and the zeros of \(\zeta\) there, which would be poles of \(F_G\), do not exist.

## Intuition

The singularities of a Laplace transform on its line of convergence are where the growth of \(f\) is “felt”. For \(f\ge0\) there is no cancellation: for real \(\sigma\) and any \(t\), \(|F(\sigma+it)|\le F(\sigma)\), so the real axis is always the worst direction, and the growth rate \(e^{\sigma_cu}\) must create a singularity at the real point \(\sigma_c\). When \(f\) changes sign, oscillation can push the singularities off the real axis, and the real point may be analytic.

In terms of Taylor coefficients: at a real point \(\sigma_0\), \(\tfrac{(-1)^k}{k!}F^{(k)}(\sigma_0)=\int f(u)e^{-\sigma_0u}\tfrac{u^k}{k!}du\ge0\), i.e. \(F(\sigma_0-w)\) is a power series in \(w\) with non-negative coefficients. The radius of convergence of such a series is attained at a point of the positive real axis (Pringsheim's theorem); Landau's theorem is its Laplace version.

Applied to primes: if \(G\) is bounded on one side only, \(Cx^\theta-G\) is a non-negative function, and its transform must stay analytic up to the real point \(\theta\); zeros of \(\zeta\) would give poles in \(\operatorname{Re}s>\theta\), which the one-sided bound does not allow. A real zero can even be excluded by its sign directly: at a real zero \(\beta\in(\theta,1)\) the residue of \(F_G\) is \(-m/(\beta(\beta-1))>0\), so \(C/(\sigma-\theta)-F_G(\sigma)\to-\infty\) as \(\sigma\downarrow\beta\), while the transform of a non-negative function is non-negative on the real axis.

**The criterion loses no strength.** Conversely, if the Riemann Hypothesis holds, every term of the explicit formula \(G(x)=\log2\pi+\sum_\rho x^\rho/(\rho(1-\rho))+O(x^{-2})\) has modulus at most \(x^{1/2}/|\rho|^2\), so \(|G(x)-\log2\pi|\le0.0462\sqrt x+O(x^{-2})\) ([[explicit-formula]]). Hence “for every \(\varepsilon>0\), \(G(x)\le C_\varepsilon x^{1/2+\varepsilon}\) for all large \(x\)” is equivalent to the Riemann Hypothesis: the one-sided bound is both necessary and sufficient. All the difficulty lies in proving the bound; Landau's theorem only translates it into the language of zeros.

## Examples

**A sign change breaks the conclusion.** \(f(u)=e^u\): \(F(s)=1/(s-1)\), \(\sigma_c=1\), with a pole at \(1\). \(f(u)=e^u\cos u\): \(|f(u)e^{-\sigma u}|\) is integrable if and only if \(\sigma>1\), so \(\sigma_c=1\); but
\[
F(s)=\frac{s-1}{(s-1)^2+1},
\]
with poles at \(1\pm i\), is analytic at the real point \(s=1\) (\(F(1)=0\)). A numerical check: at \(s=\tfrac32\), \(F=0.5/1.25=0.4\), in agreement with direct numerical integration. \(f(u)=e^u(1+\cos u)\ge0\): \(F(s)=\tfrac1{s-1}+\tfrac{s-1}{(s-1)^2+1}\) has a pole at \(1\), as the theorem says. (The function \(x^{0.8}\cos(\log x)\) on the page of the windowed criterion is the same example written multiplicatively.)

**Dirichlet series.** \(\zeta(s)=\sum n^{-s}\) has coefficients 1, \(\sigma_c=1\), and a pole at \(s=1\); likewise \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\). The alternating series \(\eta(s)=\sum(-1)^{n-1}n^{-s}=(1-2^{1-s})\zeta(s)\) has abscissa of convergence \(0\) (at \(s=0\), \(1-1+1-\cdots\) diverges), yet \(\eta\) is entire and analytic at \(0\): the coefficients are not non-negative, and the theorem does not apply.

**Oscillation theorem: neither side can be improved.** \(\zeta\) has a zero \(\rho_0\approx\tfrac12+14.1347i\). If \(G(x)\le Cx^\theta\) for all large \(x\) with some \(\theta<\tfrac12\), the corollary gives no zeros in \(\operatorname{Re}s>\theta\), contradicting \(\rho_0\); so for every \(\theta<\tfrac12\), \(G(x)>x^\theta\) for arbitrarily large \(x\). The same argument for \(f(u)=G(e^u)+Ce^{\theta u}\) (now the transform is \(F_G(s)+C/(s-\theta)\), the sign of residues at real zeros does not help on this side, but \(\zeta\) has no real zeros in \((0,1)\)) gives \(G(x)<-x^\theta\) for arbitrarily large \(x\). This is Landau's kind of oscillation theorem: \(G(x)-\log2\pi\) reaches size at least \(x^{1/2-\varepsilon}\) in both directions. The terms of complex zeros alternate in sign, and Landau's theorem shows that they leave deviations of size about \(x^{1/2}\) on both sides.

**A classical application: \(L(1,\chi)\neq0\).** Let \(\chi\) be a non-trivial real character, for example \(\chi_4\) modulo 4. The product \(\zeta(s)L(s,\chi)=\sum_n b_nn^{-s}\) has \(b_n=\sum_{d\mid n}\chi(d)\ge0\). For \(\chi_4\), \(b_n\) is a quarter of the number of ways to write \(n\) as a sum of two squares: \(b_1,\dots,b_{10}=1,1,0,1,2,0,0,1,1,2\); for example \(5=1^2+2^2\) has 8 representations (counting signs and order), and \(b_5=2\). If \(L(1,\chi)=0\), this zero cancels the pole of \(\zeta\) and the product is entire; by Landau's theorem the series converges everywhere and is positive on the real axis. But \(\zeta(-2)=0\), so the product vanishes at \(s=-2\), a contradiction. Mathlib proves \(L(1,\chi)\neq0\) for quadratic characters exactly this way: the private theorem `LFunction_apply_one_ne_zero_of_quadratic` calls `ArithmeticFunction.LSeries_positive_of_differentiable_of_eqOn`, which says that if a series with non-negative coefficients agrees with an entire function on a right half-plane, that entire function is positive on the real axis {{status:mathlib}}.

## Role in this problem

- **The starting point of the main-line paper.** The abstract and the opening of §2 of the main-line paper say that, by a classical theorem of Landau, the Riemann Hypothesis follows from a one-sided bound for a weighted sum over primes {{status:paper}}. The whole analytic framework of Part I turns this sentence into a precise form usable for families of \(L\)-functions.
- **Why windows need a different argument.** The downstream argument gives \(G_\Lambda(x)\le x^\theta\) only on a sparse sequence of windows \([Y,Y^\lambda]\) ([[windows-of-exponent]]). Outside the windows \(Cx^\theta-G_\Lambda(x)\) can be very negative, so the step “every term is non-negative, interchange sum and integral by monotone convergence” fails, and the sum of all Taylor coefficients sees the whole half-line, not one window. The [[windowed-landau-criterion]] (main-line paper Theorem 2.4) therefore looks at a **single** Taylor coefficient of high order: the kernel \(e^{-\sigma_1u}u^k/k!\) concentrates on one window, the nearest singularity decides the size of the coefficient, and the other singularities are suppressed by the [[cauchy-estimates]] {{status:paper}}. The main-line paper says explicitly after the proof that it replaces Landau's lemma on Dirichlet integrals of non-negative functions by a count of Taylor coefficients {{status:paper}}.
- **Positivity moves elsewhere.** The classical proof needs the integrand to be non-negative everywhere; the windowed version needs only the one-sided bound and positive residues at real poles. For positive combinations of \(G\) and the \(G_\chi\) the latter holds automatically, because \(\rho(\rho-1)<0\) and the weights are positive ([[positive-residue-real-zeros]], [[which-positivity-is-used]]) {{status:paper}}.
- **The classical version in the archive.** The archive also proves a criterion without windows ([[non-windowed-criterion]]): if \(G_\Lambda(y)\le y^\theta\) for all \(y\ge y_0\), the zero-free region follows, by exactly the classical monotone-convergence argument; it is not on the main path to the final theorems {{status:paper}}. There is also a Landau lemma for the entire case ([[landau-entire-lemma]]). The lemmas of the windowed criterion are in the directory `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/` {{status:code-review}}.
- **What Mathlib has.** Mathlib has the step “non-negative Taylor coefficients give non-negative values” of the proof (`DifferentiableOn.nonneg_of_iteratedDeriv_nonneg`) and the positivity corollary for series above, but this site did not find Landau's theorem itself in the pinned version {{status:mathlib}}.

## Common pitfalls

- **“Non-negative” may hold only for large \(u\).** A finite piece adds an entire function to the transform; the corollary uses exactly this. Not so for windows: the gaps between windows are infinitely long.
- **The conclusion concerns the real point only.** The theorem says that \(\sigma_c\) is a singularity; it does not say there are no other singularities on the line of convergence, nor that the singularity is a pole (it may be a branch point).
- **Abscissa of convergence and of absolute convergence.** For non-negative \(f\) or \(a_n\) they coincide; for general coefficients the example of \(\eta\) shows that both can differ from the location of singularities.
- **The corollary needs all poles of \(F_G\).** The criterion itself says nothing about zeros; turning it into a zero-free region uses the meromorphic continuation of \(F_G\), its analyticity at \(s=1\), and the absence of real zeros of \(\zeta\) in \((0,1)\) (or the sign of the residues at real zeros).

## Sources

- Landau 1905 (E. Landau, Über einen Satz von Tschebyschef, Math. Ann. 61): Landau's theorem for non-negative coefficients.
- Widder 1941 (D. V. Widder, *The Laplace Transform*, Princeton): Landau's theorem in the form of Laplace integrals.
- Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*): Landau's theorem and applications.
- Main-line paper (paper-adriazola-route) abstract and opening of §2 (the role of Landau's theorem), Theorem 2.4 in §2.3 and the remark after its proof (a count of Taylor coefficients in place of Landau's lemma).
- Zeta-case guide (paper-rubinstein-zeta) §I.1 (the one-sided criterion).
- Mathlib (the version pinned here, tag v4.33.1): `Mathlib/Analysis/Complex/Positivity.lean` (`DifferentiableOn.nonneg_of_iteratedDeriv_nonneg`); `Mathlib/NumberTheory/LSeries/Positivity.lean` (`LSeries.positive_of_differentiable_of_eqOn`, `ArithmeticFunction.LSeries_positive_of_differentiable_of_eqOn`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`LFunction_apply_one_ne_zero_of_quadratic`).
- Archive: `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/`.
