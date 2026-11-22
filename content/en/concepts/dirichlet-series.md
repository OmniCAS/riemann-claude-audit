## Content

**Definition.** Given a sequence \(a:\mathbb N_{\ge1}\to\mathbb C\), its **Dirichlet series** is
\[
D_a(s)=\sum_{n\ge1}a_n\,n^{-s},\qquad n^{-s}=e^{-s\log n},\quad s=\sigma+it .
\]
Since \(|n^{-s}|=n^{-\sigma}\), convergence depends only on \(\sigma=\operatorname{Re}s\).

**Abscissae.** If the series converges at \(s_0\), it converges at every \(s\) with \(\operatorname{Re}s>\operatorname{Re}s_0\), uniformly on every sector \(|\arg(s-s_0)|\le\theta<\tfrac\pi2\) (partial summation). So there is \(\sigma_c\in[-\infty,\infty]\), the **abscissa of convergence**, such that the series converges for \(\operatorname{Re}s>\sigma_c\) and diverges for \(\operatorname{Re}s<\sigma_c\); likewise there is an **abscissa of absolute convergence** \(\sigma_a\), and
\[
\sigma_c\le\sigma_a\le\sigma_c+1 .
\]
On \(\operatorname{Re}s>\sigma_c\), \(D_a\) is holomorphic and may be differentiated termwise: \(D_a'(s)=-\sum a_n\log n\,n^{-s}\). The coefficients are determined by the function: if \(D_a(\sigma)=0\) along a sequence \(\sigma\to+\infty\), then all \(a_n=0\).

**Products and convolution.** In the common half-plane of absolute convergence,
\[
D_a(s)\,D_b(s)=D_{a*b}(s),\qquad (a*b)(n)=\sum_{d\mid n}a(d)\,b(n/d),
\]
which is the regrouping of \((dm)^{-s}=d^{-s}m^{-s}\) by the product \(n=dm\). Dirichlet convolution is the multiplication of arithmetic functions, with unit \(\delta(n)=[n=1]\).

**Three basic examples.**

| coefficients | series | \(\sigma_c\) | \(\sigma_a\) |
|---|---|---|---|
| \(a_n=1\) | \(\zeta(s)\) | 1 | 1 |
| \(a_n=\chi(n)\), \(\chi\) non-trivial | \(L(s,\chi)\) | 0 | 1 |
| \(a_n=\Lambda(n)\) | \(-\zeta'(s)/\zeta(s)\) | 1 | 1 |

Second row: the partial sums \(\sum_{n\le x}\chi(n)\) are bounded, so partial summation gives convergence for \(\sigma>0\), while \(\sum|\chi(n)|n^{-\sigma}\) diverges for \(\sigma\le1\). The third row comes from the logarithmic derivative of the [[euler-product|Euler product]]; \(\Lambda\) is the [[von-mangoldt-function|von Mangoldt function]].

**From the function back to the coefficients (Perron's formula).** For \(c>\max(0,\sigma_a)\) and non-integral \(x>0\),
\[
\sum_{n\le x}a_n=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}D_a(s)\,\frac{x^s}{s}\,ds ,
\]
the integral converging conditionally ([[perron-formula]]). Replacing \(1/s\) by \(1/(s(s-1))\), the kernel decays faster, the integral converges absolutely, and the left side becomes the ramp-weighted sum \(\sum_n a_n(x/n-1)_+\). This is why Part I uses the ramp weight.

## Intuition

Dirichlet series are to multiplication what power series are to addition: the product of power series corresponds to the additive convolution \(\sum_{i+j=n}\), the product of Dirichlet series to the multiplicative convolution \(\sum_{dm=n}\). So the series of a multiplicative function factors as a product over primes, and unique factorisation becomes an identity of functions.

With \(u=\log n\), \(n^{-s}=e^{-su}\): a Dirichlet series is the Laplace transform of a step function ([[laplace-transform]]). \(\operatorname{Re}s\) controls decay and \(\operatorname{Im}s\) is a frequency. The region of convergence is a half-plane, not a disc; when the coefficients are non-negative, the function has a singularity at the real point of the abscissa of convergence ([[landau-nonnegative-coefficients]]), the starting point of the criterion of Part I.

## Examples

**Conditional and absolute convergence differ.** For the non-trivial character \(\chi_4\) modulo 4, the series at \(s=\tfrac12\), \(1-\tfrac1{\sqrt3}+\tfrac1{\sqrt5}-\tfrac1{\sqrt7}+\cdots\), is alternating with terms decreasing to 0, so it converges; but \(\sum n^{-1/2}\) diverges, so it does not converge absolutely. This is \(\sigma_c=0<1=\sigma_a\). At \(s=1\) the series converges to \(\pi/4\).

**The coefficients of \(\zeta^2\) count divisors.** \((1*1)(n)=\sum_{d\mid n}1=d(n)\), so \(\zeta(s)^2=\sum d(n)n^{-s}\). For \(n=12\) the factorisations \(12=dm\) are \((1,12),(2,6),(3,4),(4,3),(6,2),(12,1)\), six of them, and \(d(12)=6\).

**\(\Lambda*1=\log\).** The divisors of \(12\) are \(1,2,3,4,6,12\), and
\[
\sum_{d\mid12}\Lambda(d)=\Lambda(2)+\Lambda(3)+\Lambda(4)=\log2+\log3+\log2=\log12 ;
\]
the other divisors are not prime powers, where \(\Lambda\) vanishes. As series: \(\zeta(s)\cdot\bigl(-\zeta'(s)/\zeta(s)\bigr)=-\zeta'(s)=\sum\log n\,n^{-s}\). Likewise \(\mu*1=\delta\) gives \(\zeta(s)\sum\mu(n)n^{-s}=1\).

**The ramp weight.** For \(n\ge1\) and \(\operatorname{Re}s>1\),
\[
\int_n^\infty\Bigl(\frac xn-1\Bigr)x^{-s-1}\,dx=\frac1n\cdot\frac{n^{1-s}}{s-1}-\frac{n^{-s}}{s}=\frac{n^{-s}}{s(s-1)} .
\]
So weighting \(\Lambda(n)\) by the ramp \((x/n-1)_+\) and summing has as Mellin transform the Dirichlet series \(-\zeta'/\zeta\) divided by \(s(s-1)\).

**The check in the other direction.** For \(c>1\) and \(y>0\), \(\frac1{2\pi i}\int_{(c)}y^s\frac{ds}{s(s-1)}=(y-1)_+\). For \(y>1\) move the line to the left: the integrand has residue \(y\) at \(s=1\) and residue \(y^0/(0-1)=-1\) at \(s=0\), in total \(y-1\); for \(y<1\) move it to the right, where \(|y^s|\to0\) and there are no poles, so the integral is 0. At \(y=1\) both sides are 0: the ramp is continuous, which is its advantage over the step function of Perron's formula.

## Role in this problem

- **Smoothed Chebyshev functions.** The functions \(G\) and \(G_\chi\) of Part I are prime sums with the ramp weight ([[smoothed-chebyshev-functions]]); the integral above turns their Mellin transforms into \(-\tfrac{L'}{L}(s,\chi)\big/\bigl(s(s-1)\bigr)\) plus terms that cancel the principal part at \(s=1\) ([[mellin-transform-chebyshev]]), an identity proved in the text of §2.1 of the main-line paper {{status:paper}}. The [windowed Landau criterion](#/book/s-landau) works on this Mellin transform ([[windowed-landau-criterion]]).
- **Logarithmic derivatives.** \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) and \(-L'/L=\sum\Lambda(n)\chi(n)n^{-s}\) ([[log-derivative-l]]) turn zeros into poles; this is how zeros enter the criterion.
- **The final statements do not use series.** (S1)–(S4) use `riemannZeta` and `DirichletCharacter.LFunction` {{status:code-review}}. These are [[analytic-continuation|analytic continuations]], not the series `LSeries`, which agrees with them only on \(\operatorname{Re}s>1\) ([[dirichlet-l-function]]) {{status:mathlib}}.

## Common pitfalls

- **Mathlib's `LSeries` is 0 where the series does not converge absolutely.** `LSeries f s` is defined as a \(\sum'\), and summable in \(\mathbb C\) means absolutely summable; when the series is not summable the value is 0 (`LSeries.eq_zero_of_not_LSeriesSummable`). So although the series converges conditionally to \(\pi/4\) at \(s=1\), `LSeries χ₄ 1` is 0, while `LFunction χ₄ 1` is \(\pi/4\).
- **Mathlib puts a zero term at \(n=0\).** `LSeries.term f s 0 = 0`, so the value of the sequence \(f\) at 0 does not matter.
- **Abscissae can be \(\pm\infty\).** Mathlib's `abscissaOfAbsConv` takes values in the extended reals `EReal`.
- **There need not be a singularity at the abscissa of convergence.** \(L(s,\chi_4)\) has \(\sigma_c=0\) and is entire; unlike a power series, a Dirichlet series may have no singularity at all on its boundary of convergence. Only for non-negative coefficients does Landau's theorem guarantee a singularity at the real point \(\sigma_c\); the criterion of Part I is a version that avoids this condition.
- **The region of convergence of the series is not the domain of the function.** The series of \(\zeta\) converges only for \(\operatorname{Re}s>1\), but the function continues to \(\mathbb C\setminus\{1\}\).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): L-series of characters and their convergence.
- Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*): abscissae of Dirichlet series, uniqueness and convolution.
- Mathlib (the version pinned here: commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/LSeries/Basic.lean` (`LSeries.term`, `LSeries`, `LSeriesSummable`, `LSeries.eq_zero_of_not_LSeriesSummable`); `Mathlib/NumberTheory/LSeries/Convergence.lean` (`LSeries.abscissaOfAbsConv`); `Mathlib/NumberTheory/LSeries/Convolution.lean` (`LSeries.convolution`, `LSeries_convolution`); `Mathlib/NumberTheory/LSeries/Dirichlet.lean` (`ArithmeticFunction.LSeries_zeta_eq_riemannZeta`, `ArithmeticFunction.LSeries_vonMangoldt_eq_deriv_riemannZeta_div`, `ArithmeticFunction.LSeries_zeta_mul_Lseries_moebius`).
- Main-line paper (paper-adriazola-route) §2.1 (the Mellin integral of the ramp and (2.3)–(2.4)).
- This repository, `paper/parts/01-analytic/03-background.tex` (the ramp and its inverse Mellin transform).
