## Statement

**Hadamard factorisation (the case of order one).** Let \(f\) be entire with \(f(0)\neq0\) and \(|f(z)|\le\exp(|z|^{1+\varepsilon})\) for every \(\varepsilon>0\) and \(|z|\) large, i.e. of order at most 1. Let \(a_1,a_2,\dots\) be its zeros, with multiplicity. Then \(\sum_n|a_n|^{-1-\varepsilon}<\infty\) for every \(\varepsilon>0\), and there are constants \(A,B\) with
\[
f(z)=e^{A+Bz}\prod_n\Bigl(1-\frac z{a_n}\Bigr)e^{z/a_n},
\]
the product converging absolutely and uniformly on compact sets. The bound on the number of zeros comes from Jensen's formula; that the exponential factor has degree at most 1 comes from the growth bound.

**The product for \(\xi\).** \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) is entire ([[completed-zeta]]); by Stirling's formula and the polynomial growth of \(\zeta\), \(|\xi(s)|\le\exp(C|s|\log|s|)\) for large \(|s|\), while on the real axis \(\log\xi(\sigma)\sim\tfrac12\sigma\log\sigma\), so the order is exactly 1. Hence
\[
\xi(s)=e^{A+Bs}\prod_\rho\Bigl(1-\frac s\rho\Bigr)e^{s/\rho},\qquad e^A=\xi(0)=\tfrac12,\quad B=\frac{\xi'(0)}{\xi(0)}=-\frac\gamma2-1+\frac12\log4\pi\approx-0.0230957,
\]
with \(\rho\) running over the nontrivial zeros. Since \(N(T)\sim\tfrac T{2\pi}\log T\), \(\sum|\rho|^{-1}\) diverges while \(\sum|\rho|^{-1-\varepsilon}\) converges, so the convergence factors \(e^{s/\rho}\) cannot be dropped. Summing with \(\rho\) paired with \(\bar\rho\), \(B=-\sum_\rho\operatorname{Re}\tfrac1\rho\).

**Partial fractions for the logarithmic derivative.** Taking logarithmic derivatives and using \(\xi(s)=(s-1)\pi^{-s/2}\Gamma(\tfrac s2+1)\zeta(s)\):
\[
\frac{\zeta'}{\zeta}(s)=B-\frac1{s-1}+\frac12\log\pi-\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac s2+1\Bigr)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr).
\]
For a primitive character \(\chi\neq1\) modulo \(N\) with parity \(\mathfrak a\), \(\xi(s,\chi)=(N/\pi)^{(s+\mathfrak a)/2}\Gamma(\tfrac{s+\mathfrak a}2)L(s,\chi)\) is also entire of order 1, and likewise
\[
\frac{L'}{L}(s,\chi)=-\frac12\log\frac N\pi-\frac12\frac{\Gamma'}{\Gamma}\Bigl(\frac{s+\mathfrak a}2\Bigr)+B(\chi)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr),\qquad \operatorname{Re}B(\chi)=-\sum_\rho\operatorname{Re}\frac1\rho .
\]

## Intuition

A polynomial is determined by its roots up to a constant; an entire function of finite order is determined by its zeros up to "the exponential of a polynomial", which for order one is \(e^{A+Bz}\). Growth controls the number of zeros through Jensen's formula: if \(f(0)\neq0\),
\[
\log|f(0)|+\sum_{|a_n|<R}\log\frac R{|a_n|}=\frac1{2\pi}\int_0^{2\pi}\log\bigl|f(Re^{i\theta})\bigr|\,d\theta ,
\]
so \(|f|\le\exp(CR\log R)\) implies that \(|z|<R\) contains at most \(C'R\log R\) zeros; for \(\xi\) this is where \(N(T)=O(T\log T)\) comes from ([[zero-counting-riemann-von-mangoldt]]). The logarithmic derivative turns the product into a sum: \(\zeta'/\zeta\) is a superposition of simple poles at the zeros, plus the contributions of the Gamma factor and of the pole at \(s=1\).

This partial fraction formula is the bridge between zeros and primes. On the one hand, integrating \(\sum\Lambda(n)n^{-s}=-\zeta'/\zeta\) along a contour, each zero contributes a term \(x^\rho/\rho\): this is the [[explicit-formula|explicit formula]]. On the other hand, \(\operatorname{Re}\tfrac1{s-\rho}>0\) for \(\operatorname{Re}s>\operatorname{Re}\rho\): this positivity is the core of de la Vallée Poussin's zero-free region and of the Landau–Page theorem ([[zero-free-region-zeta]], [[exceptional-zero-landau-page]]). Taking \(-\operatorname{Re}\tfrac{\zeta'}\zeta\) at \(s=\sigma+i\gamma_0\), every term of the sum over zeros is non-positive, so all terms but the one of a single zero \(\beta_0+i\gamma_0\) can be dropped, leaving \(-\tfrac1{\sigma-\beta_0}\); combined with the 3–4–1 inequality, this shows that zeros cannot come too close to \(\operatorname{Re}s=1\).

## Examples

**The product for sine.** \(\dfrac{\sin\pi z}{\pi z}=\prod_{n\ge1}\Bigl(1-\dfrac{z^2}{n^2}\Bigr)\) is the Hadamard product of an entire function of order 1: pairing the zeros \(\pm n\) cancels the exponential factors, and \(B=0\). Taking logarithmic derivatives,
\[
\pi\cot\pi z=\frac1z+\sum_{n\ge1}\frac{2z}{z^2-n^2}.
\]
At \(z=\tfrac12\): the left side is \(\pi\cot\tfrac\pi2=0\); the right side is \(2+\sum_{n\ge1}\dfrac1{\tfrac14-n^2}=2-2\sum_{n\ge1}\Bigl(\dfrac1{2n-1}-\dfrac1{2n+1}\Bigr)=2-2=0\), a telescoping sum.

**A sum over the zeros.** Since \(1-\rho\) is also a zero,
\[
\sum_\rho\frac1{\rho(1-\rho)}=\sum_\rho\Bigl(\frac1\rho+\frac1{1-\rho}\Bigr)=2\sum_\rho\frac1\rho=-2B=2+\gamma-\log4\pi\approx0.0461914 .
\]
The first pair of zeros \(\tfrac12\pm14.1347i\) contributes \(2/(\tfrac14+14.1347^2)\approx2/200.04\approx0.0100\), about 22% of the total; the contributions of the other zeros converge slowly. If \(\operatorname{Re}\rho=\tfrac12\), then \(\rho(1-\rho)=|\rho|^2\), and the explicit formula for the smoothed Chebyshev function gives \(|G(x)-\log2\pi|\le0.0462\sqrt x+O(x^{-2})\). Numerically (computed by us from the primes up to \(2\cdot10^6\)), \(G(10^6)\approx11.040\) and \(G(2\cdot10^6)\approx-12.268\), so \((G(x)-\log2\pi)/\sqrt x\) is about \(0.0092\) and \(-0.0100\), both within \(\pm0.0462\) ([[smoothed-chebyshev-functions]]).

## Role in this problem

- **The explicit formula and the numerical picture.** The numerical picture of §2.6 of the main-line paper and the explanation of \(G\) in Part I (\(G(x)=\log2\pi+\sum_\rho x^\rho/(\rho(1-\rho))+O(x^{-2})\), the constant 0.0462) rest on this product and are classical ([[explicit-formula]]). The argument itself does not use it: Part I uses only the Mellin identity and the [[windowed-landau-criterion|windowed Landau criterion]] {{status:paper}}; according to the PDF manuscript the development does not prove the explicit formula either, which we have not checked {{status:unverified}}.
- **The classical inputs of Part VIII.** The choice of the auxiliary primes uses the prime number theorem in progressions, the Landau–Page theorem, zero counting and zero-density estimates ((C2)–(C5) of §8.1 of the main-line paper), whose standard proofs all start from the partial fraction formula for \(L'/L\) ([[zero-free-region-dirichlet]], [[zero-density-estimates]], [[zero-counting-riemann-von-mangoldt]]). The main-line paper quotes them as classical statements {{status:classical}}; how the archive obtains them we have not traced {{status:unverified}}.
- **\(L'/L(1,\chi)\).** This number appears in the linear term of \(G_\chi\) and in the identity for the inert primes; the formula above expresses \(L'/L\) near \(s=1\) through the zeros, the classical route to bounding it.

## Common pitfalls

- **Other theorems with the same name.** Mathlib's `Mathlib/Analysis/Complex/Hadamard.lean` is Hadamard's three-lines theorem, not the product factorisation; in the archive, "Hadamard" mostly refers to Hadamard's inequality for Gram determinants. The Mathlib version pinned here has no Hadamard factorisation of entire functions, only one of its tools, Jensen's formula.
- **The product needs its convergence factors.** \(\prod_\rho(1-s/\rho)\) on its own does not converge absolutely (\(\sum1/|\rho|=\infty\)); without \(e^{s/\rho}\) one can only pair \(\rho\) with \(\bar\rho\) and take a conditionally convergent product.
- **The constant \(B\) is real.** For \(\zeta\), \(B\approx-0.0231\); for complex characters \(B(\chi)\) is in general complex, and only its real part is determined by the zeros.
- **Order 1 is not "exponential type".** \(\xi\) grows like \(\exp(C|s|\log|s|)\), faster than any \(\exp(C|s|)\); this is why the number of zeros is \(T\log T\) and not \(T\).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): Hadamard factorisation of entire functions, the products for \(\xi(s)\) and \(\xi(s,\chi)\), the constants \(B\) and \(B(\chi)\), partial fractions for \(\zeta'/\zeta\) and \(L'/L\).
- Titchmarsh 1986: the order of \(\xi\) and its product.
- Ahlfors 1979: Hadamard's factorisation theorem and Jensen's formula.
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/Analysis/Complex/JensenFormula.lean` (`MeromorphicOn.circleAverage_log_norm`); `Mathlib/Analysis/Complex/Hadamard.lean` (the three-lines theorem).
- Main-line paper (paper-adriazola-route) §2.6 (numerical picture), §8.1 (the classical statements (C1)–(C8)).
- This repository, `paper/parts/01-analytic/05-chebyshev.tex` (the explicit formula for \(G\) and the constant \(2+\gamma-\log4\pi\)). The values of \(G\): computed by us (a computation, not a proof).
