## Definition

For real \(x\), the **Chebyshev functions** are
\[
\psi(x)=\sum_{n\le x}\Lambda(n)=\sum_{p^k\le x}\log p,\qquad \theta(x)=\sum_{p\le x}\log p ,
\]
where \(\Lambda\) is the [[von-mangoldt-function]], \(p\) runs over primes and \(k\ge1\). Both are right-continuous step functions, zero for \(x<2\), jumping by \(\log p\) at prime powers and at primes respectively. For a positive integer \(n\), \(\theta(n)=\log\prod_{p\le n}p\) and \(\psi(n)=\log\operatorname{lcm}(1,\dots,n)\).

Proposition 1. \(\psi(x)=\sum_{k\ge1}\theta(x^{1/k})\), and \(0\le\psi(x)-\theta(x)=\theta(\sqrt x)+O(x^{1/3}\log x)\).

Proposition 2 (Chebyshev). \(\theta(x)\le x\log4\) for \(x\ge1\), and \(\psi(n)\ge n\log2-\log(n+1)\) for every positive integer \(n\). Hence \(\psi(x)\) and \(\theta(x)\) are both of the order of \(x\), and \(\psi(x)-\theta(x)=O(\sqrt x)\).

Proposition 3. For \(x\ge2\) the prime counting function \(\pi(x)\) satisfies
\[
\pi(x)=\frac{\theta(x)}{\log x}+\int_2^x\frac{\theta(t)}{t\log^2t}\,dt .
\]
Consequently \(\psi(x)\sim x\), \(\theta(x)\sim x\) and \(\pi(x)\sim x/\log x\) are equivalent.

## Proof

Proposition 1: \(p^k\le x\) if and only if \(p\le x^{1/k}\); grouping by \(k\) gives the first formula. There are at most \(\log x/\log2\) terms with \(k\ge3\), each at most \(\theta(x^{1/3})\le x^{1/3}\log4\) (by Proposition 2).

The upper bound of Proposition 2: for \(m\ge1\), every prime in \((m+1,2m+1]\) divides \(\binom{2m+1}{m}=\frac{(2m+1)!}{m!\,(m+1)!}\); since \(\binom{2m+1}m=\binom{2m+1}{m+1}\) and the two add up to at most \(2^{2m+1}\), we get \(\binom{2m+1}m\le4^m\), that is, \(\theta(2m+1)-\theta(m+1)\le m\log4\). Induct on the integer \(n\): for \(n=1,2\) check directly; for even \(n>2\), \(\theta(n)=\theta(n-1)\); for \(n=2m+1\), \(\theta(n)\le(m+1)\log4+m\log4=n\log4\). For real \(x\) use \(\theta(x)=\theta(\lfloor x\rfloor)\).

The lower bound of Proposition 2: by Legendre's formula the exponent of \(p\) in \(\binom nk\) is \(\sum_{j\ge1}\bigl(\lfloor n/p^j\rfloor-\lfloor k/p^j\rfloor-\lfloor(n-k)/p^j\rfloor\bigr)\); each term is 0 or 1, and it is 0 when \(p^j>n\), so the exponent is at most that of \(p\) in \(\operatorname{lcm}(1,\dots,n)\). Hence every \(\binom nk\) divides \(\operatorname{lcm}(1,\dots,n)\). The \(n+1\) binomial coefficients add up to \(2^n\), so the largest is at least \(2^n/(n+1)\); take logarithms.

Proposition 3: apply [[partial-summation]] to \(a_p=\log p\) with the weight \(1/\log t\).

## Intuition

\(\psi\) counts primes with weights of "expected density 1", so its natural comparison is \(x\) itself and the object of study is the error \(\psi(x)-x\). It suits analytic methods better than \(\pi(x)\) because its Mellin transform is a logarithmic derivative: \(\int_1^\infty\psi(x)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}\) for \(\operatorname{Re}s>1\) ([[log-derivative-l]]). In a picture, \(\psi(x)-x\) jumps up by \(\log p\) at each prime power and falls with slope \(-1\) in between; a single jump has size only \(\log x\), and the question is how the deviations accumulate.

\(\psi\) and \(\theta\) differ by \(\theta(\sqrt x)+\theta(x^{1/3})+\cdots\approx\sqrt x\). This is irrelevant at the scale \(x\) but is a main term at the scale \(\sqrt x\) that the Riemann Hypothesis is about.

The divisibility argument only gives constants (\(\log4\approx1.386\) in the upper bound, \(\log2\approx0.693\) in the lower bound); \(\psi(x)\sim x\) requires that \(\zeta\) has no zeros on \(\operatorname{Re}s=1\) ([[zeta-nonvanishing-re-one]]). Chebyshev knew, however, that if \(\psi(x)/x\) has a limit, the limit is 1: otherwise the main term of \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\) from the [[mertens-estimates]] would become \(c\log x\).

## Examples

At \(x=10\): \(\psi(10)=\log(2^3\cdot3^2\cdot5\cdot7)=\log2520\approx7.832\), with \(2520=\operatorname{lcm}(1,\dots,10)\), and \(\theta(10)=\log(2\cdot3\cdot5\cdot7)=\log210\approx5.347\). The difference \(\log12\approx2.485\) comes from the prime powers \(4,8,9\). Chebyshev's two bounds: \(\theta(10)\le10\log4\approx13.86\) and \(\psi(10)\ge10\log2-\log11\approx4.53\).

The two proofs on small numbers: for \(m=5\) the primes in \((6,11]\) are \(7\) and \(11\), and \(\binom{11}5=462=2\cdot3\cdot7\cdot11\le4^5=1024\), so \(\theta(11)-\theta(6)=\log77\approx4.34\le5\log4\approx6.93\). For \(n=10\) the largest binomial coefficient \(\binom{10}5=252\) divides \(2520\) (with quotient 10), and \(252\ge2^{10}/11\approx93.1\).

Sieving the prime powers and adding up gives

| \(x\) | \(\psi(x)\) | \(\theta(x)\) | \(\psi(x)-x\) | \(\theta(x)-x\) |
|---|---|---|---|---|
| \(10^2\) | \(94.045\) | \(83.728\) | \(-5.955\) | \(-16.272\) |
| \(10^4\) | \(10013.397\) | \(9895.991\) | \(13.397\) | \(-104.009\) |
| \(10^6\) | \(999586.597\) | \(998484.175\) | \(-413.403\) | \(-1515.825\) |
| \(10^7\) | \(9998539.403\) | \(9995179.318\) | \(-1460.597\) | \(-4820.682\) |

\(\psi(x)-x\) has the order of \(\sqrt x\) and no fixed sign; \(\theta(x)-x\) carries an extra offset of about \(-\sqrt x\) (at \(10^6\) the two differ by about \(1102\)). In passing to \(\pi(x)\) the integral in Proposition 3 cannot be dropped: at \(x=10^6\), \(\theta(x)/\log x\approx72272.7\) while \(\pi(10^6)=78498\); the difference is the integral, of order \(x/\log^2x\). This is why the natural comparison for \(\pi(x)\) is \(\operatorname{li}(x)\) and not \(x/\log x\) ([[rh-and-prime-error]]).

![The errors of the two Chebyshev functions and the bound under the Riemann Hypothesis](figures/chebyshev-psi.svg)

*Figure: \(\psi(x)-x\) and \(\theta(x)-x\) for \(x\le10^5\); the dashed lines are \(\pm\sqrt x\log^2x/(8\pi)\). \(\theta(x)-x\) is systematically negative, the difference being mainly the contribution \(\theta(\sqrt x)\approx\sqrt x\) of the squares of primes. A numerical check of this bound under the Riemann Hypothesis for \(73.2\le x\le10^7\) is in the [computations](#/computations?at=psi-bound).*

## Role in this problem

The prime number theorem is \(\psi(x)\sim x\) ([[prime-number-theorem]]); the Riemann Hypothesis is equivalent to \(\psi(x)=x+O(x^{1/2+\varepsilon})\) ([[rh-and-prime-error]]), with explicit constants in [[schoenfeld-bounds]]. The error \(\psi(x)-x\) is controlled by the zeros; this is the content of the [[explicit-formula]].

The main line uses Chebyshev's upper bound \(\psi(z)\le(\log4+4)z\le6z\). The prime remainder is an integral of the counting error \(\mathcal E_q(t)=\sum_{n\le t}\lambda_q(n)-t/\varphi(q)\) ([[partial-summation]]), and \(0\le\lambda_q(n)\le2\Lambda(n)\) together with this bound gives \(|\mathcal E_q(t)|\le13t\); hence \(|R_q(z)-R_q(y)|\le13(z-y)/y\) for \(1\le y\le z\), that is, the remainder varies slowly. The prime number theorem for the remainders needs this: the Tauberian theorem reads a pointwise bound off the transform only for slowly varying functions ([[one-sided-bound]], Theorem 4).

## Common pitfalls

\(\psi(x)-x\) is not \(O(\sqrt x)\): under the Riemann Hypothesis it is \(O(\sqrt x\log^2x)\), while unconditionally it is infinitely often larger than \(c\sqrt x\log\log\log x\) and infinitely often smaller than its negative; this is Littlewood's theorem. In the table it is positive at \(10^4\) and negative at \(10^6\); a few values show no preferred side. When comparing error terms, say whether \(\psi\) or \(\theta\) is meant. In the one-sided criterion \(\psi\) also denotes a Dirichlet character modulo \(q\) ([[one-sided-criterion]]); the context tells which.

## Sources

- Davenport 2000: Chebyshev's functions, Chebyshev's bounds, equivalent forms of the prime number theorem.
- Ingham 1932: the oscillation of \(\psi(x)-x\) and Littlewood's theorem.
- Liu, *The Rhythm of Primes*, Lemma 6.1 and Corollary 6.2 (p. 22).
- Lean, commit `72fead10`: `New.sum_Icc_vonMangoldt_le_six_mul`, `New.abs_countError_le`, `New.primeRemainder_eq_integral_countError_sub`, `New.abs_primeRemainder_sub_le` (`New/Reduction/Zeros/PrimeNumberTheorem.lean`); Mathlib's `Chebyshev.psi_le_const_mul_self`.
- The values in the table are computed by sieving and adding up directly.
