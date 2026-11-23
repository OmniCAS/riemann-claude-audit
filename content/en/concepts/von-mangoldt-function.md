## Definition

The **von Mangoldt function** is the arithmetic function
\[
\Lambda(n)=\begin{cases}\log p,& n=p^k,\ p\ \text{prime},\ k\ge1,\\ 0,&\text{otherwise (including}\ n=1\text{)}.\end{cases}
\]
It is non-negative, vanishes off the prime powers, and at \(p^k\) takes the logarithm of the base, \(\log p\), not \(\log p^k\). It is not multiplicative: \(\Lambda(6)=0\) while \(\Lambda(2)\Lambda(3)\neq0\).

Proposition 1. For every positive integer \(n\),
\[
\sum_{d\mid n}\Lambda(d)=\log n ,
\]
that is, the Dirichlet convolution \(\Lambda*1\) equals \(\log\). Equivalently \(\Lambda(n)=\sum_{d\mid n}\mu(d)\log\frac nd=-\sum_{d\mid n}\mu(d)\log d\), where \(\mu\) is the Möbius function.

Proposition 2. For \(\operatorname{Re}s>1\),
\[
\sum_{n\ge1}\frac{\Lambda(n)}{n^s}=-\frac{\zeta'(s)}{\zeta(s)} .
\]

Proposition 3. For every positive integer \(N\), \(\sum_{n\le N}\Lambda(n)=\log\operatorname{lcm}(1,2,\dots,N)\).

## Proof

Proposition 1: write \(n=\prod_ip_i^{a_i}\). The divisors \(d\mid n\) with \(\Lambda(d)\neq0\) are exactly the \(p_i^j\) with \(1\le j\le a_i\), each contributing \(\log p_i\), for a total of \(\sum_ia_i\log p_i=\log n\). Möbius inversion gives \(\Lambda(n)=\sum_{d\mid n}\mu(d)\log(n/d)\); since \(\sum_{d\mid n}\mu(d)=0\) for \(n>1\) and \(\log1=0\), the second form follows.

Proposition 2: since \(0\le\Lambda(n)\le\log n\), the series converges absolutely for \(\operatorname{Re}s>1\). The product of two absolutely convergent Dirichlet series has the Dirichlet convolution of the coefficients as coefficients ([[dirichlet-series]]), so by Proposition 1
\[
\Bigl(\sum_{n}\frac{\Lambda(n)}{n^s}\Bigr)\zeta(s)=\sum_n\frac{\log n}{n^s}=-\zeta'(s).
\]
By the [[euler-product]], \(\zeta(s)\neq0\) for \(\operatorname{Re}s>1\); dividing by \(\zeta(s)\) gives the claim.

Proposition 3: the exponent of a prime \(p\) in \(\operatorname{lcm}(1,\dots,N)\) is the largest \(k\) with \(p^k\le N\), that is, the number of \(k\ge1\) with \(p^k\le N\); each such \(p^k\) contributes exactly one \(\log p\) to the left side.

## Intuition

By the prime number theorem, an integer near \(x\) is prime with "probability" about \(1/\log x\). Weighting each prime by \(\log p\) makes the weighted density equal to 1, and the [[prime-number-theorem]] takes the clean form \(\sum_{n\le x}\Lambda(n)\sim x\) instead of \(\pi(x)\sim x/\log x\).

The prime powers are included because of Proposition 2. The logarithmic derivative turns every zero of \(\zeta\) into a simple pole whose residue is minus the multiplicity ([[log-derivative-l]]), so the residue theorem links sums over primes to zeros. The generating function of the primes alone, \(\sum_pp^{-s}=\sum_{k\ge1}\frac{\mu(k)}k\log\zeta(ks)\), has logarithmic branch points at the zeros and no residues to work with. The price is small: the prime powers with \(k\ge2\) contribute only \(O(\sqrt x)\) to the partial sums ([[chebyshev-functions]]).

## Examples

The first twelve values are

| \(n\) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| \(\Lambda(n)\) | 0 | \(\log2\) | \(\log3\) | \(\log2\) | \(\log5\) | 0 | \(\log7\) | \(\log2\) | \(\log3\) | 0 | \(\log11\) | 0 |

Proposition 1 at \(n=12\): among the divisors \(1,2,3,4,6,12\) the ones with \(\Lambda\neq0\) are \(2,3,4\), and \(\log2+\log3+\log2=\log12\). In the Möbius form the divisors with \(\mu\neq0\) are \(1,2,3,6\), and \(-\bigl(\mu(2)\log2+\mu(3)\log3+\mu(6)\log6\bigr)=\log2+\log3-\log6=0=\Lambda(12)\). At \(n=72=2^3\cdot3^2\) the prime powers dividing 72 are \(2,4,8,3,9\), and their contributions add up to \(3\log2+2\log3=\log72\).

The partial sum is \(\sum_{n\le12}\Lambda(n)=3\log2+2\log3+\log5+\log7+\log11=\log27720\approx10.230\), and \(27720=\operatorname{lcm}(1,\dots,12)\), as Proposition 3 says.

Proposition 3 turns a sum over primes into the logarithm of an integer, so primes can be estimated by the fact that a positive integer is at least 1. Put \(I_n=\int_0^1x^n(1-x)^n\,dx\). Expanding the integrand, \(I_n\) is a sum of terms \(c_k/(k+1)\) with \(c_k\in\mathbb Z\) and \(n\le k\le2n\), so \(\operatorname{lcm}(1,\dots,2n+1)\,I_n\) is a positive integer; and \(x(1-x)\le\tfrac14\) gives \(I_n\le4^{-n}\). Together, \(\operatorname{lcm}(1,\dots,2n+1)\ge4^n\), that is, \(\sum_{m\le2n+1}\Lambda(m)\ge n\log4\). For \(n=1\), \(I_1=\tfrac16\) and \(\operatorname{lcm}(1,2,3)\,I_1=1\); for \(n=2\), \(I_2=\tfrac1{30}\) and \(\operatorname{lcm}(1,\dots,5)\,I_2=2\). This is one proof of Chebyshev's lower bound.

## Role in this problem

In analytic number theory, questions about the distribution of primes are almost always asked with the weight \(\Lambda\). Proposition 2 is the key: the Mellin transform of \(\sum_{n\le x}\Lambda(n)\) is \(-\zeta'/\zeta\) divided by \(s\), whose poles sit at the zeros of \(\zeta\), so the size of the error \(\sum_{n\le x}\Lambda(n)-x\) is governed by the real parts of the zeros ([[explicit-formula]]). The Riemann Hypothesis is equivalent to this error being \(O(x^{1/2+\varepsilon})\) ([[rh-and-prime-error]]). For a Dirichlet character \(\chi\), the series with coefficients \(\Lambda(n)\chi(n)\) is \(-L'/L(s,\chi)\) and plays the same role.

The proof route starts from the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]] \(G\) and \(G_\chi\), smoothed sums with coefficients \(\Lambda(n)\) and \(\Lambda(n)\operatorname{Re}\chi(n)\); by Proposition 2 the poles of their Mellin transforms lie exactly at the zeros ([[mellin-transform-chebyshev]]), which is where the [[windowed-landau-criterion]] begins. The [[window-inequality]] that the route finally has to prove controls a combination of such sums with non-negative coefficients ([[weighted-g-lambda]]). The "integer against size" argument after Proposition 3 is the prototype of the Chebyshev chapter in Part II of the proof route ([[chebyshev-erdos-divisibility]]).

## Common pitfalls

In this book \(\Lambda\) also denotes the completed zeta function \(\Lambda(s)\) ([[completed-zeta]]) and, in the proof route, a level (the subscript of \(G_\Lambda\)); the argument and the context tell them apart. Also, \(\sum_n\Lambda(n)/n\) diverges: its partial sums are about \(\log x\) ([[mertens-estimates]]), matching the pole of \(-\zeta'/\zeta\) at \(s=1\).

## Sources

- Davenport 2000; Apostol 1976: the definition, \(\Lambda*1=\log\) and the logarithmic derivative.
- paper-adriazola-route §2.1, (2.1) and (2.2) (the definitions of \(G\) and \(G_\chi\)); §3.3 (a lower bound for the primes from an integer determinant).
