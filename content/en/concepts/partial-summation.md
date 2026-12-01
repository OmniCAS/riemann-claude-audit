## Content

**Partial summation** (also called Abel summation) is the discrete form of integration by parts. Let \(a_n\) be complex numbers, \(A(t)=\sum_{n\le t}a_n\), \(0\le y<x\), and let \(f\) be continuously differentiable on \([y,x]\). Then
\[
\sum_{y<n\le x}a_nf(n)=A(x)f(x)-A(y)f(y)-\int_y^xA(t)f'(t)\,dt .
\]
Proof: for \(y<n\le x\) write \(f(n)=f(x)-\int_n^xf'(t)\,dt\), multiply by \(a_n\), sum, and interchange sum and integral (the condition \(n\le t\) produces \(A(t)-A(y)\)):
\[
\sum_{y<n\le x}a_nf(n)=\bigl(A(x)-A(y)\bigr)f(x)-\int_y^x\bigl(A(t)-A(y)\bigr)f'(t)\,dt ;
\]
then use \(\int_y^xf'=f(x)-f(y)\) to combine the two terms containing \(A(y)\). If \(A(t)f(t)\to0\) as \(t\to\infty\) and \(\int_y^\infty A(t)f'(t)\,dt\) converges, letting \(x\to\infty\) gives
\[
\sum_{n>y}a_nf(n)=-A(y)f(y)-\int_y^\infty A(t)f'(t)\,dt .
\]
In Stieltjes notation the formula reads \(\int_{(y,x]}f\,dA=\bigl[fA\bigr]_y^x-\int_y^xA\,df\).

### Standard instances

Below, \(\psi(x)=\sum_{n\le x}\Lambda(n)\) is the [[chebyshev-functions|Chebyshev function]] and \(\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)\).

1. Dirichlet series. If \(A(x)=O(x^c)\), taking \(f(t)=t^{-s}\) gives \(\sum_na_nn^{-s}=s\int_1^\infty A(x)x^{-s-1}\,dx\) for \(\operatorname{Re}s>c\). So the [[dirichlet-series]] converges for \(\operatorname{Re}s>c\); for a non-principal character \(\chi\) the sums \(\sum_{n\le x}\chi(n)\) are bounded, and the series of \(L(s,\chi)\) already converges for \(\operatorname{Re}s>0\).
2. The ramp weight. Take \(f(t)=x/t-1\), so \(f(x)=0\) and \(f'(t)=-x/t^2\):
\[
\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)=x\int_1^x\frac{\psi(t)}{t^2}\,dt .
\]
3. Tails. Let \(\chi\) be non-principal with \(\psi(u,\chi)=O(u/\log^2u)\) (which the prime number theorem in progressions with an error term provides, [[pnt-arithmetic-progressions]]). Taking \(f(t)=1/t\),
\[
\sum_{n>x}\frac{\Lambda(n)\chi(n)}n=-\frac{\psi(x,\chi)}x+\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du .
\]
4. From \(\theta\) to \(\pi\). Taking \(a_p=\log p\) and \(f(t)=1/\log t\) gives \(\pi(x)=\theta(x)/\log x+\int_2^x\theta(t)\,dt/(t\log^2t)\).

## Intuition

Partial summation moves the variation of the weight \(f\) from the coefficients onto the partial sums \(A\), so any estimate for \(A\) carries over to the weighted sum. The most common use is "main term plus error": if \(A(t)=M(t)+R(t)\) with \(M\) smooth, the weighted sum equals \(\int_y^xf(t)M'(t)\,dt\) plus a part depending only on \(R\), namely \(\bigl[fR\bigr]_y^x-\int_y^xR\,f'\,dt\); hence \(|R|\le E\) directly gives an error \(O\bigl(|f(x)|E(x)+|f(y)|E(y)+\int_y^x|f'|E\bigr)\). The prime number theorem, Mertens' estimates and error terms of Riemann Hypothesis type are all transferred from \(\psi\) to other weighted sums in this way. Partial summation creates no new information: if only \(A=O(x)\) is known, the weighted sum gets a bound of the corresponding size and no better.

On the side of the Mellin transform ([[mellin-transform]]), integrating the partial sums once more divides the transform by one more linear factor. The truncated sum \(\psi\) has kernel \(1/s\), the ramp sum of instance 2 has kernel \(1/(s(s-1))\); the last example below derives it.

## Examples

Instance 2 at \(x=4\). The left side is \(\Lambda(2)(2-1)+\Lambda(3)(\tfrac43-1)+\Lambda(4)(1-1)=\log2+\tfrac13\log3\approx1.0594\). On the right, \(\psi\) equals \(0\), \(\log2\), \(\log6\) on \([1,2)\), \([2,3)\), \([3,4)\), so
\[
4\int_1^4\frac{\psi(t)}{t^2}\,dt=4\Bigl[\log2\Bigl(\frac12-\frac13\Bigr)+\log6\Bigl(\frac13-\frac14\Bigr)\Bigr]=\frac23\log2+\frac13\log6=\log2+\frac13\log3 .
\]

Instance 4 at \(x=10\) recovers \(\pi(10)\). First \(\theta(10)/\log10=\log210/\log10\approx2.3222\). In the integral, \(\theta\) equals \(\log2\), \(\log6\), \(\log30\), \(\log210\) on \([2,3)\), \([3,5)\), \([5,7)\), \([7,10]\); with \(\int_a^bdt/(t\log^2t)=1/\log a-1/\log b\) the four pieces are about \(0.3691\), \(0.5177\), \(0.3654\), \(0.4257\), in total about \(1.6778\). The two parts add up to \(4=\pi(10)\): the formula is an identity, with no error.

An estimate for \(\log N!\): with \(a_n=1\), \(f=\log\) and \(A(t)=\lfloor t\rfloor\),
\[
\sum_{n\le x}\log n=\lfloor x\rfloor\log x-\int_1^x\frac{\lfloor t\rfloor}t\,dt=x\log x-x+O(\log x),
\]
because replacing \(\lfloor t\rfloor\) by \(t\) costs only \(\int_1^x\{t\}\,dt/t=O(\log x)\). This is the starting point of the elementary proof of the [[mertens-estimates]].

Mertens' second estimate follows from the first. Take \(a_p=\log p/p\), \(f(t)=1/\log t\), and write \(A(t)=\sum_{p\le t}\log p/p=\log t+R(t)\) with \(R=O(1)\). Then
\[
\sum_{p\le x}\frac1p=\frac{A(x)}{\log x}+\int_2^x\frac{A(t)}{t\log^2t}\,dt=\log\log x+M+O\Bigl(\frac1{\log x}\Bigr),\qquad M=1-\log\log2+\int_2^\infty\frac{R(t)}{t\log^2t}\,dt ,
\]
using \(\int_2^x\frac{dt}{t\log t}=\log\log x-\log\log2\) and \(\int_x^\infty|R(t)|\,dt/(t\log^2t)=O(1/\log x)\).

Finally the ramp kernel. By instance 1, \(\int_1^\infty\psi(t)t^{-s-1}\,dt=-\frac{\zeta'(s)}{s\,\zeta(s)}\) for \(\operatorname{Re}s>1\). For the sum \(S(x)=x\int_1^x\psi(t)t^{-2}\,dt\) of instance 2, interchanging the integrals gives
\[
\int_1^\infty S(x)x^{-s-1}\,dx=\int_1^\infty\frac{\psi(t)}{t^2}\int_t^\infty x^{-s}\,dx\,dt=\frac1{s-1}\int_1^\infty\psi(t)t^{-s-1}\,dt=-\frac{\zeta'(s)}{\zeta(s)}\cdot\frac1{s(s-1)} .
\]
The factor \(\tfrac1s\) comes from taking partial sums, the factor \(\tfrac1{s-1}\) from integrating once more.

## Role in this problem

In the theory of the distribution of primes, partial summation is the standard tool for passing between weights: \(\pi\) and \(\theta\), \(\psi\) and \(\sum\Lambda(n)/n\), truncated and smoothed sums, with the error terms carried along. The same goes for passing between the equivalent forms of the Riemann Hypothesis in [[rh-and-prime-error]].

The main line uses partial summation in three places. Lemma 5 of [[one-sided-criterion]] writes the Dirichlet series of \(\lambda_q\) as an integral of partial sums: for \(r\in\{0,1\}\), \(A_r(y)=y^{-r}\sum_{n\le y}\lambda_q(n)n^{r-1}\) satisfies \(D(s)=(s+r-1)\int_1^\infty A_r(y)y^{-s}\,dy\), and the transform of the prime remainder follows. The remainder itself has the shape of instance 2: \(\sum_{n\le x}\lambda_q(n)\bigl(\frac1n-\frac1x\bigr)=\int_1^x\bigl(\sum_{n\le t}\lambda_q(n)\bigr)t^{-2}\,dt\), so it is an integral of the counting error and therefore varies slowly ([[chebyshev-functions]], [[one-sided-bound]]). Theorem 1 of [[choice-of-d]] uses it to pass from the count \(O(X^{1-\delta/2})\) of bad primes to the convergence of \(\sum p^{-\sigma}\) over the bad primes for \(\sigma=1-\delta/4\), which contradicts Dirichlet's theorem.

## Common pitfalls

The partial sum \(A(t)=\sum_{n\le t}a_n\) is right-continuous and the sum runs over \(y<n\le x\); with \(y\le n<x\) the boundary terms change. \(f\) must be continuously differentiable (or absolutely continuous); if it jumps, use the Stieltjes integral. The form on an infinite interval needs \(A(t)f(t)\to0\) and a convergent integral: instance 3 requires an estimate of \(\psi(u,\chi)\) with an error term, since \(\psi(u,\chi)=o(u)\) alone does not make the integral converge.

## Sources

- Apostol 1976; Montgomery–Vaughan 2007: Abel summation and its standard applications.
- Liu, *The Rhythm of Primes*, Lemma 4.5 (p. 17), Theorem 5.6 (p. 20), Lemma 6.1 (p. 22).
- Lean, commit `72fead10`: `New.LSeries_lambdaKResidueClass` (`New/Reduction/Zeros/PrimeError.lean`); `New.primeRemainder_eq_integral_countError_sub` (`New/Reduction/Zeros/PrimeNumberTheorem.lean`); `New.exists_entireL_quadTwist_ne_zero` (`Lib/Analytic/QuadraticTwist.lean`, using Mathlib's `LSeriesSummable_of_sum_norm_bigO`).
