## Content

The truncated sum \(\psi(x)=\sum_{n\le x}\Lambda(n)\) gives every \(n\le x\) the weight 1, which drops abruptly to 0 at \(n=x\). Replacing this jump by a smooth weight gives sums that complex analysis handles more easily. Let \(k\) be a function on \([1,\infty)\), extended by 0 to \((0,1)\). We call
\[
H_k(x)=\sum_{n\ge1}\Lambda(n)\,k\Bigl(\frac xn\Bigr)
\]
the **smoothed sum over primes** with weight \(k\), and \(K(s)=\int_1^\infty k(u)u^{-s-1}\,du\) its **kernel**. The substitution \(x=nu\) gives \(\int_1^\infty k(x/n)x^{-s-1}\,dx=n^{-s}K(s)\), and by Proposition 1 of the previous section ([[log-derivative-l]]), on a half-plane where both sides converge,
\[
\int_1^\infty H_k(x)\,x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\,K(s).
\]
Writing \(H_k(x)=\frac1{2\pi i}\int_{(c)}-\frac{\zeta'}{\zeta}(s)K(s)x^s\,ds\) by Mellin inversion ([[mellin-transform]]) and moving the line of integration to the left, a zero \(\rho\) of order \(m\) leaves the term \(-m\,K(\rho)x^\rho\). The four usual weights are as follows; \(\beta\in(0,1)\) stands for a hypothetical real zero.

| weight \(k(u)\) | \(H_k(x)\) | kernel \(K(s)\) | term of a zero \(\rho\) | sign of the term of a real zero \(\beta\) |
|---|---|---|---|---|
| \(1\) (truncation) | \(\psi(x)\) | \(\dfrac1s\) | \(-\dfrac{x^\rho}{\rho}\) | negative |
| \(\log u\) (Cesàro) | \(\displaystyle\int_1^x\psi(t)\frac{dt}t\) | \(\dfrac1{s^2}\) | \(-\dfrac{x^\rho}{\rho^2}\) | negative |
| \(1-u^{-1}\) (Riesz) | \(\displaystyle\frac1x\int_1^x\psi(t)\,dt\) | \(\dfrac1{s(s+1)}\) | \(-\dfrac{x^\rho}{\rho(\rho+1)}\) | negative |
| \(u-1\) (ramp) | \(\displaystyle x\int_1^x\psi(t)\frac{dt}{t^2}\) | \(\dfrac1{s(s-1)}\) | \(\dfrac{x^\rho}{\rho(1-\rho)}\) | positive |

Each kernel is a one-line computation; for the ramp weight, \(\int_1^\infty(u-1)u^{-s-1}\,du=\frac1{s-1}-\frac1s=\frac1{s(s-1)}\) for \(\operatorname{Re}s>1\). The second column comes from [[partial-summation|partial summation]]; the ramp row is instance 2 there.

The four weights differ in three respects. The first is the convergence of the sum over zeros. By the count of zeros ([[zero-counting-riemann-von-mangoldt]]) there are about \(\frac T{2\pi}\log\frac T{2\pi}\) zeros below height \(T\), so \(\sum_\rho1/|\rho|\) diverges while \(\sum_\rho1/|\rho|^2\) converges: the zero sum of the truncated sum converges only conditionally and must be taken as a limit of symmetric truncations \(|\operatorname{Im}\rho|<T\), while the kernels of the other three decay like \(|s|^{-2}\) on vertical lines and their zero sums converge absolutely. The second is regularity: \(\psi\) jumps by \(\log p\) at prime powers, while the other three sums are continuous. The ramp sum is smooth between consecutive integers, with derivative \(\sum_{n\le x}\Lambda(n)/n\), which equals \(\log x+O(1)\) by [[mertens-estimates]]. The third is the main term: the behaviour of the kernel at \(s=1\) decides the residue of \(-\frac{\zeta'}{\zeta}(s)K(s)x^s\) at \(s=1\). For the ramp weight, the pole of the kernel and the pole of \(\zeta'/\zeta\) combine into a double pole with residue \(x\log x-(1+\gamma)x\); subtracting it from the ramp sum gives the smoothed Chebyshev function
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x .
\]
It is continuous, between integers \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\), and so there are constants \(B,K\) with \(|G(x)|\le Bx\) and \(|G(x)-G(y)|\le K|x-y|\) for \(x,y\ge1\).

## Intuition

Smoothing on the side of \(x\) means a faster decaying kernel on the side of \(s\). Truncation uses the slowest kernel, \(1/s\), at the price of a conditionally convergent zero sum and a function with jumps; one integration buys a decay of \(|s|^{-2}\), an absolutely convergent zero sum and a Lipschitz function. The ramp weight and the Riesz weight are equally smooth and differ only in where the second pole of the kernel sits, at \(s=1\) or at \(s=-1\). With the pole at \(s=1\), the zero terms acquire the factor \(\frac1{1-\rho}\), and the term \(x^\beta/\bigl(\beta(1-\beta)\bigr)\) of a real zero \(\beta\in(0,1)\) becomes positive. For \(\zeta\) this does not matter, since it has no real zeros in \((0,1)\); for the L-functions of real characters and their positive combinations it is exactly what a one-sided criterion needs: a real zero pushes the ramp sum up, so an upper bound can exclude it, whereas with the other three weights one would need a lower bound.

Why integrate only once? Another integration gives a faster decaying kernel and a smoother function, but the further one moves from \(\psi\), the more indirect the way back from a bound on the weighted sum to information at a point. One order of smoothness already gives what is needed: an absolutely convergent zero sum, \(|G(x)|\le Bx\), positive residues at real zeros, and a Lipschitz bound. The Lipschitz bound says that \(G\) varies slowly, so information obtained from the transform, which is information about averages, can be turned back into pointwise bounds by a Tauberian argument.

## Examples

At \(x=10\) the ramp weights \(10/n-1\) of the prime powers \(2,3,4,5,7,8,9\) are \(4,\tfrac73,\tfrac32,1,\tfrac37,\tfrac14,\tfrac19\), so
\[
\sum_{n\le10}\Lambda(n)\Bigl(\frac{10}n-1\Bigr)=\frac{23}4\log2+\frac{22}9\log3+\log5+\frac37\log7\approx9.1145 ,
\]
and \(G(10)=9.1145-10\log10+10(1+\gamma)\approx1.8608\). For comparison, the truncated sum gives \(\psi(10)-10\approx-2.168\), while \(G(10)\) differs by only \(0.023\) from the constant term \(\log2\pi\approx1.8379\) of its explicit formula.

The two normalized errors at large \(x\) (sieving the prime powers and adding up directly):

| \(x\) | \((\psi(x)-x)/\sqrt x\) | \((G(x)-\log2\pi)/\sqrt x\) |
|---|---|---|
| \(10^2\) | \(-0.595\) | \(-0.0116\) |
| \(10^4\) | \(0.134\) | \(-0.0009\) |
| \(10^6\) | \(-0.413\) | \(0.0092\) |

Under the Riemann Hypothesis the absolute value in the third column is at most \(\sum_\rho|\rho|^{-2}=2+\gamma-\log4\pi\approx0.0462\), plus \(O(x^{-5/2})\) from the trivial zeros ([[explicit-formula]]). The second column has no such constant bound, since \(\sum_\rho|\rho|^{-1}\) diverges; in fact \((\psi(x)-x)/\sqrt x\) is unbounded ([[chebyshev-functions]]).

## Role in this problem

In the theory of the distribution of primes, smoothing is the standard device for deriving explicit formulas and error terms: it makes the sum over zeros absolutely convergent and separates the problem of the jumps from the problem of the zeros. Smoothing does not change the strength of the problem. The Riemann Hypothesis is equivalent to \(\psi(x)=x+O(x^{1/2+\varepsilon})\) ([[rh-and-prime-error]]), and also to \(G(x)=O(x^{1/2+\varepsilon})\): one direction comes from the explicit formula for \(G\), the other because this bound makes the Mellin transform of \(G\) converge absolutely on \(\operatorname{Re}s>\tfrac12+\varepsilon\), so that \(-\zeta'/\zeta\) has no poles there apart from \(s=1\).

The main line uses exactly the ramp weight. Let \(d\) be a prime, \(\chi_d\) the Legendre symbol modulo \(d\), and \(\lambda_q(n)=\Lambda(n)(1-\chi_d(n))\) for \(n\equiv1\pmod q\) and \(0\) otherwise. The prime remainder
\[
R_q(x)=\sum_{n\le x}\lambda_q(n)\Bigl(\frac1n-\frac1x\Bigr)-\frac{\log x}{\varphi(q)}-c_q
\]
is the ramp sum with coefficients \(\lambda_q\), divided by \(x\), minus its main term ([[one-sided-criterion]]). The ramp kernel \(\frac1{s(s-1)}\) gives the term of a zero \(\rho\) the factor \(\frac1{\rho(1-\rho)}\), which is positive at real points \(0<\beta<1\); so a real zero of an \(L(s,\psi)\) modulo \(q\) pushes the remainder up, and an upper bound for the remainder can exclude it. This is the mechanism of the one-sided criterion. Like \(G\), the remainder varies slowly, which is used in the prime number theorem for the remainders ([[one-sided-bound]]).

## Common pitfalls

\((x/n-1)_+\) and \((1-n/x)_+\) are different weights: they differ by a factor \(x/n\), their kernels are \(\frac1{s(s-1)}\) and \(\frac1{s(s+1)}\), and the terms of a real zero have opposite signs. Nor are the subtracted main terms arbitrary: \(x\log x-(1+\gamma)x\) is exactly the residue at \(s=1\); for a non-principal character \(\chi\) the linear term \(\frac{L'}{L}(1,\chi)x\) plays the same role and cancels the pole of the kernel at \(s=1\). Finally, once the main terms are subtracted, \(G(x)\) is an error term, not a count: \(G(1)=1+\gamma\), \(G(10)\approx1.86\), and under the Riemann Hypothesis it oscillates around \(\log2\pi\) on the scale \(\sqrt x\); a single value means something only when compared with \(\sqrt x\).

## Sources

- Ingham 1932; Montgomery–Vaughan 2007: Cesàro and Riesz means, smoothed explicit formulas.
- Liu, *The Rhythm of Primes*, Definition 4.1 (p. 15), Lemma 4.5 (p. 17), Corollary 6.2 (p. 22).
- Lean, commit `72fead10`: `New.primeRemainder`, `New.lambdaKSum` (`New/Reduction/Zeros/PrimeError.lean`); `New.abs_primeRemainder_sub_le` (`New/Reduction/Zeros/PrimeNumberTheorem.lean`).
- The values in the tables are computed by sieving and adding up directly.
