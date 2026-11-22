## Definition

For real \(x\), **Chebyshev's functions** are
\[
\psi(x)=\sum_{n\le x}\Lambda(n)=\sum_{p^k\le x}\log p,\qquad \theta(x)=\sum_{p\le x}\log p ,
\]
with \(\Lambda\) the [[von-mangoldt-function|von Mangoldt function]], \(p\) running over primes and \(k\ge1\). Both are right-continuous step functions, \(0\) for \(x<2\), jumping by \(\log p\) at prime powers and at primes respectively.

**Basic relations.**
- \(\psi(x)=\sum_{k\ge1}\theta(x^{1/k})\), where only the terms with \(k\le\log x/\log2\) are non-zero; hence \(0\le\psi(x)-\theta(x)\le2\sqrt x\log x\) (\(x\ge1\)).
- For a positive integer \(n\): \(\theta(n)=\log\prod_{p\le n}p\) and \(\psi(n)=\log\operatorname{lcm}(1,\dots,n)\).
- Conversion to the prime counting function \(\pi(x)\) ([[partial-summation|partial summation]]): for \(x\ge2\),
\[
\pi(x)=\frac{\theta(x)}{\log x}+\int_2^x\frac{\theta(t)}{t\log^2t}\,dt .
\]

**Chebyshev's bounds.**
- Upper bound \(\theta(x)\le x\log4\) (\(x\ge0\)): the primes \(m+1<p\le2m+1\) all divide \(\binom{2m+1}{m}\le4^m\), so \(\theta(2m+1)-\theta(m+1)\le m\log4\); then induct.
- Lower bound \(\psi(n)\ge n\log2-\log(n+1)\): every \(\binom nk\) divides \(\operatorname{lcm}(1,\dots,n)\), and the largest \(\binom nk\) is at least \(2^n/(n+1)\).

In the language of products: the upper bound says \(\prod_{p\le x}p\le4^x\), the lower bound \(\operatorname{lcm}(1,\dots,n)\ge2^n/(n+1)\).

These give \(\psi(x)\asymp x\). The prime number theorem ([[prime-number-theorem]]) says \(\psi(x)\sim x\), which is equivalent to \(\theta(x)\sim x\) and to \(\pi(x)\sim x/\log x\).

## Intuition

\(\psi\) counts primes with weights of “expected density 1”, so its natural comparison is \(x\) itself, and the error \(\psi(x)-x\) is the quantity to study. It suits analytic methods better than \(\pi(x)\) because its Mellin transform is the logarithmic derivative: \(\int_1^\infty\psi(x)x^{-s-1}\,dx=-\tfrac{\zeta'}{\zeta}(s)\tfrac1s\) ([[mellin-transform]], [[log-derivative-l]]). \(\theta\) drops the prime powers and differs from \(\psi\) by \(\theta(\sqrt x)+\theta(x^{1/3})+\cdots\approx\sqrt x\); irrelevant on the scale of \(x\), but on the scale \(\sqrt x\) that RH is about, it is a main term. By \(\psi(n)=\log\operatorname{lcm}(1,\dots,n)\), the prime number theorem can also be read as \(\operatorname{lcm}(1,\dots,n)=e^{n(1+o(1))}\).

Chebyshev's divisibility argument only reaches constant accuracy (upper constant \(\log4\approx1.386\), lower \(\log2\approx0.693\)): comparing divisibility with size always loses a constant factor. To get \(\psi(x)\sim x\) one needs that \(\zeta\) has no zeros on \(\operatorname{Re}s=1\) ([[zeta-nonvanishing-re-one]]). Chebyshev did prove, however, that if \(\psi(x)/x\) has a limit, the limit must be 1: by Mertens' estimate \(\sum_{n\le x}\Lambda(n)/n=\log x+O(1)\) ([[mertens-estimates]]), any other limit \(c\) would make the main term of this sum \(c\log x\).

In a picture, \(\psi(x)-x\) jumps up by \(\log p\) at each prime power and decreases with slope \(-1\) between jumps. The jumps themselves are only of size \(\log x\); the real question is how they accumulate, and by the [[explicit-formula|explicit formula]] the accumulated error is a superposition of the zero terms \(-x^\rho/\rho\).

## Examples

**\(x=10\).** \(\psi(10)=\log(2^3\cdot3^2\cdot5\cdot7)=\log2520\approx7.832\), with \(2520=\operatorname{lcm}(1,\dots,10)\); \(\theta(10)=\log(2\cdot3\cdot5\cdot7)=\log210\approx5.347\). The difference \(\log12=\Lambda(4)+\Lambda(8)+\Lambda(9)\approx2.485\) comes from the prime powers \(4,8,9\). Chebyshev's bounds: \(\theta(10)\le10\log4\approx13.86\) and \(\psi(10)\ge10\log2-\log11\approx4.53\) both hold. \(\pi(10)=4\).

**The two arguments on small numbers.** For the upper bound take \(m=5\): the primes in \((6,11]\) are \(7,11\), and \(\binom{11}5=462=2\cdot3\cdot7\cdot11\) is indeed divisible by \(77\), while \(462\le4^5=1024\); so \(\theta(11)-\theta(6)=\log77\approx4.34\le5\log4\approx6.93\). For the lower bound take \(n=10\): the largest binomial coefficient \(\binom{10}5=252\) divides \(\operatorname{lcm}(1,\dots,10)=2520\) (quotient 10), and \(252\ge2^{10}/11\approx93.1\), so \(\psi(10)=\log2520\ge\log252\).

**Larger \(x\)** (sieving the prime powers and adding up):

| \(x\) | \(\psi(x)\) | \(\theta(x)\) | \(\psi(x)-x\) |
|---|---|---|---|
| \(10^2\) | \(94.045\) | \(83.728\) | \(-5.955\) |
| \(10^4\) | \(10013.397\) | \(9895.991\) | \(13.397\) |
| \(10^6\) | \(999586.598\) | \(998484.175\) | \(-413.403\) |
| \(10^7\) | \(9998539.403\) | \(9995179.318\) | \(-1460.597\) |

\(\psi(x)-x\) is of the order of \(\sqrt x\) (at \(10^7\), \(\sqrt x\approx3162\)) and of either sign; \(\theta(x)-x\) carries an extra offset of about \(-\sqrt x\). The value \(\psi(10^7)/10^7=0.99985\) also appears in the computation of \(G(x)\) in the computations section ([computation](#/computations?at=g-function-bound)).

**The integral term cannot be dropped when converting to \(\pi(x)\).** At \(x=10^6\), \(\psi(x)/\log x\approx72352.6\), while \(\pi(10^6)=78498\), about \(8\%\) more; the difference comes mainly from the integral \(\int_2^x\theta(t)/(t\log^2t)\,dt\) of the conversion formula, which is of order \(x/\log^2x\). This is also why the natural comparison for \(\pi(x)\) is \(\operatorname{li}(x)\) and not \(x/\log x\) ([[rh-and-prime-error]]).

## Role in this problem

- **The smoothed version.** Part I's \(G\) is \(\psi\) integrated once: \(\sum_{n\le x}\Lambda(n)(x/n-1)=x\int_1^x\psi(t)t^{-2}\,dt\), so
\[
G(x)=x\int_1^x\frac{\psi(t)-t}{t^2}\,dt+(1+\gamma)x
\]
([[smoothed-chebyshev-functions]], [[smoothed-prime-sums]]). The main-line paper §2.1 lists Chebyshev's estimate \(\psi(x)=O(x)\) and Mertens' estimate ([[mertens-estimates]]) among the classical facts it uses, and derives \(|G(x)|\le Bx\) and the Lipschitz bound from them {{status:paper}}.
- **The form of RH.** RH is equivalent to \(\psi(x)=x+O(x^{1/2+\varepsilon})\) ([[rh-and-prime-error]]); for explicit bounds see [[schoenfeld-bounds]]. After smoothing, the corresponding statement is \(G(x)=O(x^{1/2+\varepsilon})\).
- **Part VIII.** The main-line paper §8.1 lists Chebyshev's bounds as the classical input (C1); the counting of auxiliary primes starts there {{status:paper}}.
- **Part II.** The main-line paper §3.3 recovers Chebyshev's lower bound from the determinant of the Hilbert matrix, as the simplest model of “integrality against size” ([[chebyshev-erdos-divisibility]], [Part II](#/book/o-chebyshev)) {{status:paper}}.

## Common pitfalls

- **\(\psi(x)-x\) is not \(O(\sqrt x)\).** Under RH it is \(O(\sqrt x\log^2x)\); unconditionally it exceeds \(c\sqrt x\log\log\log x\) infinitely often, and falls below its negative infinitely often.
- **The sign of \(\psi(x)-x\) is not fixed.** In the table it is positive at \(10^4\) and negative at \(10^6\); it changes sign infinitely often. A few values do not show a preferred side.
- **\(\psi\) and \(\theta\) differ on the scale \(\sqrt x\).** When comparing error terms of RH type, say which one is meant.
- **Clashing notation.** In this book \(\psi\) also denotes a character of a level (\(\psi\in K\)); in Mathlib `ψ` and `θ` are scoped notations of the namespace `Chebyshev`.

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): Chebyshev's functions, Chebyshev's bounds, the equivalent forms of the prime number theorem.
- Ingham 1932 (*The Distribution of Prime Numbers*): the oscillation of \(\psi(x)-x\).
- Mathlib (this site's pinned version): `Mathlib/NumberTheory/Chebyshev.lean` (`Chebyshev.psi`, `Chebyshev.theta`, `Chebyshev.theta_le_log4_mul_x`, `Chebyshev.psi_ge`, `Chebyshev.psi_eq_log_lcmUpto`, `Chebyshev.psi_sub_theta_le`, `Chebyshev.primeCounting_eq_theta_div_log_add_integral`).
- Main-line paper (paper-adriazola-route) §2.1 (the classical facts used, and (2.6), (2.7)), §3.3 (the determinant of the Hilbert matrix and Chebyshev's lower bound), §8.1 (C1).
