## Definition

The **von Mangoldt function** is the arithmetic function
\[
\Lambda(n)=\begin{cases}\log p,& n=p^k,\ p\ \text{prime},\ k\ge1,\\ 0,&\text{for all other}\ n\ \text{(including}\ n=1\text{)}.\end{cases}
\]
It is non-negative, non-zero only on prime powers, and on \(p^k\) it takes the logarithm of the base, \(\log p\), not \(\log p^k\).

**The basic identity.** For every \(n\ge1\),
\[
\sum_{d\mid n}\Lambda(d)=\log n ,
\]
that is, the Dirichlet convolution \(\Lambda*1=\log\). Proof: write \(n=\prod_ip_i^{a_i}\); the divisors with \(\Lambda(d)\neq0\) are \(d=p_i^j\) (\(1\le j\le a_i\)), each contributing \(\log p_i\), in total \(\sum_ia_i\log p_i=\log n\). By Möbius inversion,
\[
\Lambda(n)=\sum_{d\mid n}\mu(d)\log\frac nd=-\sum_{d\mid n}\mu(d)\log d .
\]

**Generating function.** For \(\operatorname{Re}s>1\), \(\sum_n\Lambda(n)n^{-s}=-\zeta'(s)/\zeta(s)\) ([[log-derivative-l]]); at the level of Dirichlet series ([[dirichlet-series]]) this is \(\Lambda*1=\log\) multiplied out against \(\zeta\): \(\bigl(\sum\Lambda(n)n^{-s}\bigr)\zeta(s)=\sum\log n\cdot n^{-s}=-\zeta'(s)\). The partial sum \(\psi(x)=\sum_{n\le x}\Lambda(n)\) is Chebyshev's function ([[chebyshev-functions]]), and for a positive integer \(N\), \(\psi(N)=\log\operatorname{lcm}(1,2,\dots,N)\).

## Intuition

**Why the logarithmic weight.** An integer of size about \(x\) is prime with “probability” about \(1/\log x\); weighting each prime \(p\) by \(\log p\) makes the expected density 1. The prime number theorem ([[prime-number-theorem]]) then takes its cleanest form, \(\psi(x)\sim x\), instead of \(\pi(x)\sim x/\log x\).

**Why the prime powers are included.** With the \(p^k\) included, the generating function is exactly a logarithmic derivative: by the Euler product ([[euler-product]]) \(\log\zeta(s)=\sum_p\sum_{k\ge1}p^{-ks}/k\), and differentiating brings down one \(\log p\) for each \(p^k\). The poles of a logarithmic derivative are simple, with residue \(-m\) at a zero of order \(m\) of \(\zeta\), which is exactly what is needed to link sums over primes with zeros by the residue theorem. The generating function of the primes alone, \(\sum_pp^{-s}=\sum_{k\ge1}\tfrac{\mu(k)}k\log\zeta(ks)\), has logarithmic branch points at the zeros and no residues. The cost is small: the prime powers with \(k\ge2\) contribute only \(O(\sqrt x\log x)\) to \(\psi(x)\).

**Reading the identity.** \(\log n=\sum_{d\mid n}\Lambda(d)\) can be read as: \(\log n\) is the sum of one \(\log p\) for every prime power \(p^k\) dividing \(n\). For \(n=72=2^3\cdot3^2\), the prime powers dividing it are \(2,4,8,3,9\), in total \(3\log2+2\log3=\log72\). So \(\Lambda\) is the piece of \(\log\) that one gets by “splitting it up” over prime powers.

**Not multiplicative.** \(\Lambda(6)=0\neq\Lambda(2)\Lambda(3)\). The multiplicative structure sits in \(\Lambda*1=\log\) and in the logarithmic derivative, not in \(\Lambda\) itself.

## Examples

**The first twelve values.**

| \(n\) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| \(\Lambda(n)\) | 0 | \(\log2\) | \(\log3\) | \(\log2\) | \(\log5\) | 0 | \(\log7\) | \(\log2\) | \(\log3\) | 0 | \(\log11\) | 0 |

**Checking the identity.** The divisors of \(12\) are \(1,2,3,4,6,12\), and \(\Lambda\) is non-zero on \(2,3,4\): \(\log2+\log3+\log2=\log12\). The Möbius form: \(\mu\) is non-zero on the divisors \(1,2,3,6\), and \(-\bigl(\mu(2)\log2+\mu(3)\log3+\mu(6)\log6\bigr)=\log2+\log3-\log6=0=\Lambda(12)\); for \(n=8\) only \(-\mu(2)\log2=\log2=\Lambda(8)\) remains.

**Partial sums.** \(\psi(12)=3\log2+2\log3+\log5+\log7+\log11=\log(8\cdot9\cdot5\cdot7\cdot11)=\log27720\approx10.230\), and \(27720\) is the least common multiple of \(1,\dots,12\). Larger: \(\psi(100)\approx94.045\), \(\psi(10^6)\approx999586.6\); the ratio tends to 1.

**Why \(\psi(N)=\log\operatorname{lcm}(1,\dots,N)\).** The exponent of \(p\) in the least common multiple is the largest \(k\) with \(p^k\le N\), that is, the number of \(k\) with \(p^k\le N\); each such \(p^k\) contributes exactly one \(\log p\) to \(\psi(N)\). This identity turns a sum over primes into the size of an integer, so primes can be estimated by “an integer is at least 1”. For example, with \(P(x)=x^n(1-x)^n\), \(I=\int_0^1P(x)\,dx\) is a sum of terms \(c_k/(k+1)\) (\(c_k\in\mathbb Z\), \(k\le2n\)), so \(\operatorname{lcm}(1,\dots,2n+1)\cdot I\) is a positive integer; and \(x(1-x)\le\tfrac14\) gives \(I\le4^{-n}\). Together, \(\operatorname{lcm}(1,\dots,2n+1)\ge4^n\), that is \(\psi(2n+1)\ge n\log4\): one proof of Chebyshev's lower bound.

## Role in this problem

- **Smoothed Chebyshev functions.** Part I's \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) and \(G_\chi\) ([[smoothed-chebyshev-functions]]) are weighted by \(\Lambda\). In the archive, `Formalism.Sz` and `Formalism.Gz` write this sum directly with Mathlib's `Λ` {{status:code-review}}.
- **How the zeros enter.** The coefficients of \(-\zeta'/\zeta\) and \(-L'/L\) are \(\Lambda(n)\) and \(\Lambda(n)\chi(n)\), so the poles of the Mellin transform of \(G\) are exactly at the zeros ([[mellin-transform-chebyshev]]); this is the starting point of the [[windowed-landau-criterion|windowed Landau criterion]].
- **Elementary estimates.** From \(\Lambda*1=\log\) one gets Mertens' estimate \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\) ([[mertens-estimates]]), which gives the Lipschitz bound for \(G\).
- **The upper bound to be proved.** What Parts III to IX finally control is an upper bound on windows for the level function \(G_\Lambda\) ([[window-inequality]]), whose coefficients are \(\Lambda(n)\bigl(1+\sum_{\psi\neq1}w(\psi)\operatorname{Re}\psi(n)\bigr)\) {{status:paper}}. The announcement calls this object a von Mangoldt sum of length \(X\) and says that the chain of theta lifts is taken of length \(\sqrt X\) ([[iterated-lifts-multiplicity-idea]]) {{status:unverified}}.
- **Part II.** The argument above, “an integer is at least 1 while the integral is small”, is the prototype of Part II's chapter on Chebyshev: the main-line paper §3.3 makes the same comparison with the determinant of the Hilbert matrix, as the simplest model of “zeros against poles” ([[chebyshev-erdos-divisibility]]) {{status:paper}}.

## Common pitfalls

- **Clashing notation.** In this book \(\Lambda\) also denotes the completed zeta function \(\Lambda(s)\) ([[completed-zeta]]) and a level \(\Lambda\) (the subscript of \(G_\Lambda\)); the argument and the context tell them apart.
- **\(\Lambda(p^k)=\log p\), not \(k\log p\).** The version with \(k\) is \(\log\) itself evaluated at a prime power.
- **\(\sum\Lambda(n)/n\) diverges.** Its partial sums are about \(\log x\) ([[mertens-estimates]]), matching the pole of \(-\zeta'/\zeta\) at \(s=1\); only for a non-principal character does \(\sum\Lambda(n)\chi(n)/n\) converge, to \(-\tfrac{L'}{L}(1,\chi)\), and that step uses the prime number theorem for characters.
- **Real-valued in Mathlib.** `ArithmeticFunction.vonMangoldt` takes values in \(\mathbb R\) and extracts the prime with `minFac`; for complex L-series it is first cast to complex numbers (`↗Λ`).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*); Apostol 1976 (*Introduction to Analytic Number Theory*): definition, \(\Lambda*1=\log\) and the logarithmic derivative.
- Mathlib (this site's pinned version): `Mathlib/NumberTheory/ArithmeticFunction/VonMangoldt.lean` (`ArithmeticFunction.vonMangoldt`, `vonMangoldt_sum`, `vonMangoldt_mul_zeta`); `Mathlib/NumberTheory/Chebyshev.lean` (`Chebyshev.psi_eq_log_lcmUpto`).
- Main-line paper (paper-adriazola-route) §2.1 (the definition (2.1) of \(G\) and the classical facts used).
- Announcement (alpoge-remark) p. 1 (the von Mangoldt sum and the chain length \(\sqrt X\)).
- Archive: `src/Formalism/StatementOC.lean` (`Formalism.Sz`, `Formalism.Gz`).
