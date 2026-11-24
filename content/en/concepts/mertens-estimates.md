## Statement

Theorem (Mertens' estimates). For \(x\ge2\), with \(p\) running over the primes:

1. \(\displaystyle\sum_{p\le x}\frac{\log p}p=\log x+O(1)\), equivalently \(\displaystyle\sum_{n\le x}\frac{\Lambda(n)}n=\log x+O(1)\);
2. \(\displaystyle\sum_{p\le x}\frac1p=\log\log x+M+O\Bigl(\frac1{\log x}\Bigr)\), where \(M\approx0.261497\) is the Meissel–Mertens constant;
3. \(\displaystyle\prod_{p\le x}\Bigl(1-\frac1p\Bigr)=\frac{e^{-\gamma}}{\log x}\Bigl(1+O\Bigl(\frac1{\log x}\Bigr)\Bigr)\), where \(\gamma\) is [[euler-mascheroni-constant|Euler's constant]].

The two forms in (1) differ by \(\sum_{p^k\le x,\,k\ge2}\log p/p^k\), which is bounded by the convergent series \(\sum_p\log p/(p(p-1))\approx0.7554\). The two constants are related by \(M=\gamma+\sum_p\bigl(\log(1-1/p)+1/p\bigr)\), and the series on the right converges absolutely.

For a non-principal character \(\chi\), the analogue of (1) is \(\sum_{n\le x}\Lambda(n)\chi(n)/n=O(1)\); its proof uses \(L(1,\chi)\neq0\) ([[l-nonvanishing-re-one]]). That the series \(\sum_n\Lambda(n)\chi(n)/n\) converges (its sum is then necessarily \(-\frac{L'}{L}(1,\chi)\)) is a deeper fact: it follows by partial summation from the prime number theorem in arithmetic progressions with an error term, and conversely it implies \(\psi(x,\chi)=o(x)\). In the same way \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\) follows from the prime number theorem with an error term, and conversely implies \(\psi(x)\sim x\) by partial summation, so it lies beyond the reach of elementary methods.

## Proof

(1): by \(\Lambda*1=\log\) ([[von-mangoldt-function]]), for a positive integer \(N\)
\[
\log N!=\sum_{m\le N}\sum_{d\mid m}\Lambda(d)=\sum_{d\le N}\Lambda(d)\Bigl\lfloor\frac Nd\Bigr\rfloor=N\sum_{d\le N}\frac{\Lambda(d)}d+O\bigl(\psi(N)\bigr).
\]
The left side is \(N\log N-N+O(\log N)\) ([[partial-summation]]), and Chebyshev's estimate gives \(\psi(N)=O(N)\) ([[chebyshev-functions]]); dividing by \(N\) gives the claim.

(2): this follows from (1) by partial summation; the derivation and the expression for the constant \(M\) are among the examples in [[partial-summation|the section on partial summation]].

(3): first the expression for \(M\). For \(\sigma>1\) the [[euler-product|Euler product]] gives \(\log\zeta(\sigma)=\sum_p\bigl(p^{-\sigma}-\log(1-p^{-\sigma})-p^{-\sigma}\bigr)\). On the one hand \(\zeta(\sigma)=\frac1{\sigma-1}+O(1)\), so \(\log\zeta(\sigma)=\log\frac1{\sigma-1}+o(1)\). On the other hand, substituting (2) into \(\sum_pp^{-\sigma}=\int t^{1-\sigma}\,d\bigl(\sum_{p\le t}1/p\bigr)\), changing variables to \(u=(\sigma-1)\log t\) and using \(\int_0^\infty e^{-u}\log u\,du=-\gamma\), one gets \(\sum_pp^{-\sigma}=\log\frac1{\sigma-1}-\gamma+M+o(1)\). Letting \(\sigma\to1^+\) and subtracting the two,
\[
\gamma-M=\sum_p\Bigl(-\log\Bigl(1-\frac1p\Bigr)-\frac1p\Bigr).
\]
Hence \(\sum_{p\le x}\log(1-1/p)=-\sum_{p\le x}\frac1p+\sum_{p\le x}\bigl(\log(1-\tfrac1p)+\tfrac1p\bigr)=-\log\log x-M+(M-\gamma)+O(1/\log x)\), and exponentiating gives (3). The constant \(e^{-\gamma}\) cannot be read off from (2) alone; it needs a separate computation such as this one.

## Intuition

With the "probability density" \(1/\log t\) of the primes, \(\sum_{p\le x}\log p/p\approx\int_2^x\frac{\log t}t\cdot\frac{dt}{\log t}\approx\log x\) and \(\sum_{p\le x}1/p\approx\int_2^x\frac{dt}{t\log t}\approx\log\log x\). Mertens' estimates say that this heuristic holds to within \(O(1)\), and the only input is Chebyshev's \(\psi(x)\asymp x\).

The constant in (3) deserves a closer look. If "not divisible by \(p\)" were treated as independent events, the proportion of the integers between \(\sqrt x\) and \(x\) that are divisible by no \(p\le\sqrt x\) (that is, of the primes) would be \(\prod_{p\le\sqrt x}(1-1/p)\approx2e^{-\gamma}/\log x\), whereas the prime number theorem says \(1/\log x\). The two differ by the factor \(2e^{-\gamma}\approx1.123\): when one sieves by so many primes at once, the heuristic of independence is not exact. This is a well-known phenomenon in sieve theory.

## Examples

At \(x=10\): \(\sum_{n\le10}\Lambda(n)/n=\tfrac{\log2}2+\tfrac{\log3}3+\tfrac{\log2}4+\tfrac{\log5}5+\tfrac{\log7}7+\tfrac{\log2}8+\tfrac{\log3}9\approx1.6947\), which is \(0.608\) less than \(\log10\approx2.3026\); \(\sum_{p\le10}1/p=\tfrac12+\tfrac13+\tfrac15+\tfrac17\approx1.1762\), against \(\log\log10+M\approx1.0955\); and \(\prod_{p\le10}(1-1/p)=\tfrac12\cdot\tfrac23\cdot\tfrac45\cdot\tfrac67=\tfrac8{35}\approx0.2286\), against \(e^{-\gamma}/\log10\approx0.2438\).

At \(N=10\) the identity of the proof is Legendre's factorization of the factorial: \(\sum_{d\le10}\Lambda(d)\lfloor10/d\rfloor=\log2\,(5+2+1)+\log3\,(3+1)+2\log5+\log7=\log(2^8\cdot3^4\cdot5^2\cdot7)=\log10!\). On the other hand \(10\sum_{d\le10}\Lambda(d)/d\approx16.947\) exceeds \(\log10!\approx15.104\) by \(1.842\); the difference is \(\sum_{d\le10}\Lambda(d)\{10/d\}\), at most \(\psi(10)\approx7.83\), which is exactly the \(O(\psi(N))\) of the proof.

The speed of convergence (computed directly by sieving the primes):

| \(x\) | \(\sum_{n\le x}\frac{\Lambda(n)}n-\log x\) | \(\sum_{p\le x}\frac1p-\log\log x\) | \(\log x\prod_{p\le x}(1-\frac1p)\) |
|---|---|---|---|
| \(10\) | \(-0.6079\) | \(0.3422\) | \(0.5263\) |
| \(10^2\) | \(-0.6195\) | \(0.2756\) | \(0.5541\) |
| \(10^4\) | \(-0.5757\) | \(0.2627\) | \(0.5608\) |
| \(10^6\) | \(-0.5776\) | \(0.2615\) | \(0.5614\) |
| \(10^7\) | \(-0.5774\) | \(0.2615\) | \(0.5615\) |

The three columns tend to \(-\gamma\approx-0.5772\), \(M\approx0.2615\) and \(e^{-\gamma}\approx0.5615\). That the first column tends to \(-\gamma\) is the sharper form above, which needs the prime number theorem; (1) itself only says that the first column is bounded.

## Role in this problem

Mertens' estimates are elementary upper bounds for sums over primes and are used throughout analytic number theory; the constant \(e^{\gamma}\) of the third estimate also appears in equivalent forms of the Riemann Hypothesis, for instance in Robin's inequality for the sum of divisors ([[robin-criterion]]).

In the proof route, (1) is one of the four classical facts used for the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]]. Between two consecutive integers \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\), which is bounded by (1), so \(|G(x)-G(y)|\le K|x-y|\); together with Chebyshev's estimate this also gives \(|G(x)|\le Bx\). For \(G_\chi\) the boundedness of the version with characters is used. The bound \(|G(x)|\le Bx\) is where the hypothesis \(|H(x)|\le Bx\) of the [[windowed-landau-criterion|windowed Landau criterion]] comes from, and the Lipschitz bound lets the upper bound on a window be checked at sparse sample points only ([[windowed-landau-criterion]]). The same formula for the derivative also shows that \(G\) is concave on each interval \([n,n+1)\), with its interior maximum, if there is one, at \(x=e^{A(n)+\gamma}\), where \(A(n)=\sum_{m\le n}\Lambda(m)/m\); the [computations](#/computations?at=g-function-bound) use exactly this to compute the extreme values of \(G\) up to \(10^7\).

## Common pitfalls

The bounded error \(O(1)\) is elementary, whereas convergence to \(-\gamma\) needs the prime number theorem; say which one is used. \(M\approx0.2615\) is not \(\gamma\approx0.5772\); the constant terms of \(\sum_{p\le x}\log p/p\) and \(\sum_{n\le x}\Lambda(n)/n\) also differ, by about \(0.7554\).

## Sources

- Mertens 1874: the three estimates.
- Montgomery–Vaughan 2007; Apostol 1976: proofs of the three estimates and the constants.
- paper-adriazola-route §2.1 (the four classical facts, and (2.6), (2.7)); §4.6 (sums of Mertens type in the constants of the archimedean side).
- The values in the table are computed directly by sieving.
