## Statement

Let \(\pi(x)\) be the number of primes up to \(x\), \(\psi,\theta\) the [[chebyshev-functions]], and \(\operatorname{li}(x)\) the principal value of \(\int_0^xdt/\log t\).

Theorem (the prime number theorem, with de la Vallée Poussin's error term). There is a constant \(c>0\) such that for \(x\ge2\)
\[
\psi(x)=x+O\bigl(xe^{-c\sqrt{\log x}}\bigr),\qquad \theta(x)=x+O\bigl(xe^{-c\sqrt{\log x}}\bigr),\qquad \pi(x)=\operatorname{li}(x)+O\bigl(xe^{-c\sqrt{\log x}}\bigr).
\]
In particular \(\psi(x)\sim x\) and \(\pi(x)\sim x/\log x\).

The error \(e^{-c\sqrt{\log x}}\) is smaller than any negative power of \(\log x\), yet larger than any negative power of \(x\). The best known unconditional error is \(\exp\bigl(-c(\log x)^{3/5}(\log\log x)^{-1/5}\bigr)\), from a wider zero-free region ([[zero-free-region-zeta]]). The size of the error is governed by the real parts of the zeros: if \(\Theta\) is the supremum of the real parts of the non-trivial zeros, then \(\psi(x)-x=O(x^{\Theta+\varepsilon})\) for every \(\varepsilon>0\), and the exponent cannot be smaller than \(\Theta\); the Riemann Hypothesis is \(\Theta=\tfrac12\) ([[rh-and-prime-error]]).

## Proof

The proof has three parts: a zero-free region, the truncated explicit formula, and the choice of the height of truncation.

Step 1: the zero-free region. There is \(c_0>0\) such that \(\zeta(\sigma+it)\neq0\) for \(\sigma\ge1-c_0/\log(|t|+2)\). This follows from the trigonometric polynomial \(3+4\cos v+\cos2v\ge0\) and the partial-fraction expansion of \(\zeta'/\zeta\) ([[zero-free-region-zeta]]); it strengthens \(\zeta(1+it)\neq0\) ([[zeta-nonvanishing-re-one]]).

Step 2: the truncated explicit formula. For \(2\le T\le x\) (Theorem 2 of [[explicit-formula]], obtained from the truncated [[perron-formula]] by moving the line of integration),
\[
\psi(x)=x-\sum_{|\gamma|<T}\frac{x^\rho}\rho+O\Bigl(\frac xT\log^2x\Bigr),
\]
where \(\rho=\beta+i\gamma\) runs over the non-trivial zeros.

Step 3: the number of zeros. There are \(O(\log(t+2))\) zeros with height in \([t,t+1]\) ([[zero-counting-riemann-von-mangoldt]]), and \(|\gamma|\ge14\). Grouping by unit intervals,
\[
\sum_{|\gamma|<T}\frac1{|\rho|}\ll\sum_{k<T}\frac{\log(k+2)}{k+1}\ll\log^2T .
\]

Step 4: the size of each term. By Step 1 the zeros with \(|\gamma|<T\) satisfy \(\beta\le1-c_0/\log(T+2)\), so \(|x^\rho|=x^\beta\le x\exp\bigl(-c_0\log x/\log(T+2)\bigr)\), and the sum over zeros is \(O\bigl(x\log^2T\cdot\exp(-c_0\log x/\log(T+2))\bigr)\).

Step 5: the choice of \(T\). The truncation error wants \(T\) large, the zero terms want \(\log T\) small compared with \(\log x\). With \(T=\exp(\sqrt{\log x})\) the two are \(O\bigl(x\log^2x\,e^{-\sqrt{\log x}}\bigr)\) and \(O\bigl(x\log x\,e^{-\frac{c_0}2\sqrt{\log x}}\bigr)\) (for large \(x\), \(\log(T+2)\le2\sqrt{\log x}\)). For every \(c<\min(1,\tfrac{c_0}2)\) both are \(O(xe^{-c\sqrt{\log x}})\).

Step 6: \(\theta\) and \(\pi\). \(\psi(x)-\theta(x)=O(\sqrt x)\). By [[partial-summation]],
\[
\pi(x)=\frac{\theta(x)}{\log x}+\int_2^x\frac{\theta(t)}{t\log^2t}\,dt .
\]
Inserting \(\theta(t)=t+E(t)\), the main terms are \(\frac x{\log x}+\int_2^x\frac{dt}{\log^2t}=\operatorname{li}(x)+O(1)\) (by one more integration by parts). In the error term, \(\int_2^{\sqrt x}\) is \(O(\sqrt x)\) and \(\int_{\sqrt x}^x\) is at most \(O\bigl(xe^{-c\sqrt{\log x/2}}\bigr)\). Making the constant \(c\) smaller gives the third formula.

If only \(\psi(x)\sim x\) is wanted, Step 1 can be replaced by \(\zeta(1+it)\neq0\) and Step 2 by the Tauberian theorem of Wiener and Ikehara or Newman's contour integral; there is then no error term.

## Examples

Computed directly with a sieve:

| \(x\) | \(\pi(x)\) | \(\operatorname{li}(x)-\pi(x)\) | \(x/\log x\) | \(\psi(x)-x\) |
|---|---|---|---|---|
| \(10^4\) | \(1229\) | \(17.1\) | \(1085.7\) | \(13.4\) |
| \(10^5\) | \(9592\) | \(37.8\) | \(8685.9\) | \(51.6\) |
| \(10^6\) | \(78498\) | \(129.5\) | \(72382.4\) | \(-413.4\) |
| \(10^7\) | \(664579\) | \(339.4\) | \(620420.7\) | \(-1460.6\) |
| \(10^8\) | \(5761455\) | \(754.4\) | \(5428681.0\) | \(-1757.2\) |

\(\operatorname{li}(x)\) is far better than \(x/\log x\): at \(x=10^8\) the relative errors are \(1.3\times10^{-4}\) and \(5.8\times10^{-2}\); the latter is only the first term of the expansion \(\operatorname{li}(x)=\frac x{\log x}(1+\frac1{\log x}+\cdots)\).

The shape of the error term. At \(x=10^8\) the actual relative error is \(|\psi(x)-x|/x=1.8\times10^{-5}\); \(e^{-\sqrt{\log x}}=0.0137\), while the shape under the Riemann Hypothesis, \(x^{-1/2}\log^2x\), is \(0.034\): at such small \(x\) the two cannot yet be told apart. At \(x=10^{24}\) the first is \(5.9\times10^{-4}\) and the second \(3.1\times10^{-9}\); at \(x=10^{100}\), \(2.6\times10^{-7}\) against \(5.3\times10^{-46}\). Step 5 at \(x=10^{100}\) takes \(\log T=\sqrt{\log x}\approx15.2\), that is \(T\approx3.9\times10^6\): only the zeros below this height are used, and their known distance from the line \(\operatorname{Re}s=1\) is only of the order of \(c_0/\log T\).

## Role in this problem

The prime number theorem is the first quantitative result of the form "the zeros of \(\zeta\) control the primes": the error is governed by the distance of the zeros from \(\operatorname{Re}s=1\). The known zero-free regions all shrink to the line \(\operatorname{Re}s=1\) as the height grows, so the unconditional error never reaches a negative power of \(x\); the Riemann Hypothesis asks for no zeros in the whole half-plane \(\operatorname{Re}s>\tfrac12\), which is equivalent to an error \(O(x^{1/2+\varepsilon})\) ([[rh-and-prime-error]], [[riemann-hypothesis]]). The prime number theorem also fixes the constant in Mertens's sum \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\) ([[mertens-estimates]]). The same argument for Dirichlet characters gives [[pnt-arithmetic-progressions]], where a possible exceptional zero has to be treated separately.

The main line uses it in two places. The prime number theorem for the remainders ([[one-sided-bound]], Theorem 4) says that for every \(B\), \(|R_q(y)|\le(\log y)^{-B}\) for all large \(y\). It is the prime number theorem for the characters modulo \(q\) and modulo \(qd\), with the classical error term, and it follows from the zero-free region near \(\operatorname{Re}s=1\) and a Tauberian theorem. It fixes the constant \(c_q\) in the definition of the remainder, the one for which \(R_q(x)\to0\); and it makes the terms at the second cut-off \(x_1\) negligible: in the one-sided bound, \(R_{q_0}(x)\) is corrected by \(R_{q_0}(x_1)\) and \(R_1(x_1)\), and \(x_1\ge x^{10^6}\). Further, [[existence-of-data]] needs primes in arithmetic progressions: for a multiple \(M_0\) of \(4\) and the modulus \(M_0^k\), there is a prime \(p\equiv1\pmod{M_0^k}\) with \(\log p\) in a given interval of length \(W\); this follows from the Siegel–Walfisz theorem ([[siegel-walfisz]]).

## Sources

- Hadamard 1896; de la Vallée Poussin 1896, 1899 (the error term \(e^{-c\sqrt{\log x}}\)).
- Davenport 2000 (zero-free regions, the truncated explicit formula and the prime number theorem with error term); Montgomery–Vaughan 2007, Corollary 11.19; Ingham 1932.
- Korobov 1958; Vinogradov 1958 (the wider zero-free region and error term); Newman 1980 (the short contour-integral proof).
- Liu, *The Rhythm of Primes*, Theorems 6.3, 6.5 and 6.6 and Lemma 6.4 (pp. 22–23), Theorem 8.11 (p. 33).
- Lean, commit `72fead10`: `New.eventually_abs_primeRemainder_le`, `New.tendsto_primeRemainder` (`New/Reduction/Zeros/PrimeNumberTheorem.lean`); `New.eventually_abs_le_inv_pow_of_transform` (`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`); `New.exists_prime_modEq_one_log_mem` (`Lib/Analytic/Primes.lean`, proved in the code by Newman's contour argument).
- The numbers in the table are computed with a sieve up to \(10^8\), and \(\operatorname{li}\) with mpmath.
