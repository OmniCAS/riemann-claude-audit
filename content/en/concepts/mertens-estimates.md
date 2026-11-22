## Statement

**Mertens' estimates.** For \(x\ge2\), with \(p\) running over primes:
1. \(\displaystyle\sum_{p\le x}\frac{\log p}p=\log x+O(1)\), equivalently \(\displaystyle\sum_{n\le x}\frac{\Lambda(n)}n=\log x+O(1)\) (the two differ by the partial sums of the convergent series \(\sum_p\log p/(p(p-1))\)).
2. \(\displaystyle\sum_{p\le x}\frac1p=\log\log x+M+O\Bigl(\frac1{\log x}\Bigr)\), with \(M\approx0.261497\) (the Meissel–Mertens constant).
3. \(\displaystyle\prod_{p\le x}\Bigl(1-\frac1p\Bigr)=\frac{e^{-\gamma}}{\log x}\Bigl(1+O\Bigl(\frac1{\log x}\Bigr)\Bigr)\), with \(\gamma\) [[euler-mascheroni-constant|Euler's constant]].

For a non-principal character \(\chi\) there is also a version with characters: \(\sum_{n\le x}\Lambda(n)\chi(n)/n\) is bounded (and converges to \(-\tfrac{L'}{L}(1,\chi)\); this step uses \(L(1,\chi)\neq0\), [[l-nonvanishing-re-one]]).

**Proof (elementary proof of 1).** By \(\Lambda*1=\log\) ([[von-mangoldt-function]]), for a positive integer \(N\)
\[
\log N!=\sum_{m\le N}\sum_{d\mid m}\Lambda(d)=\sum_{d\le N}\Lambda(d)\Bigl\lfloor\frac Nd\Bigr\rfloor=N\sum_{d\le N}\frac{\Lambda(d)}d+O\bigl(\psi(N)\bigr).
\]
The left side is \(N\log N-N+O(\log N)\), and Chebyshev's estimate gives \(\psi(N)=O(N)\) ([[chebyshev-functions]]); dividing by \(N\) gives (1). (2) follows from (1) by partial summation (the example on the page [[partial-summation]]). For (3) take logarithms: \(\log(1-1/p)=-1/p+O(1/p^2)\), and (2) gives \(\prod(1-1/p)\asymp1/\log x\); the constant \(e^{-\gamma}\) needs the behaviour of \(\zeta\) near \(s=1\) and is not elementary.

**A sharper form.** \(\sum_{n\le x}\Lambda(n)/n=\log x-\gamma+o(1)\) also holds, but it is equivalent to the prime number theorem and beyond elementary methods.

## Intuition

The “probability density” of primes is \(1/\log t\), so \(\sum_{p\le x}\log p/p\approx\int_2^x\tfrac{\log t}{t}\cdot\tfrac{dt}{\log t}=\log x\) and \(\sum_{p\le x}1/p\approx\int_2^x\tfrac{dt}{t\log t}=\log\log x\). Mertens' estimates say that this heuristic holds up to \(O(1)\), and that it only needs Chebyshev's \(\psi(x)\asymp x\). The product form (3) is “the probability that a random integer has no prime factor \(p\le x\)”; its constant is \(e^{-\gamma}\approx0.5615\) and not the number a sieve heuristic suggests, a well-known discrepancy in sieve theory.

**Why the constant in the product is \(e^{-\gamma}\).** If “not divisible by \(p\)” were independent events, the proportion of primes up to \(x\) (the numbers above \(\sqrt x\) divisible by no \(p\le\sqrt x\)) would be \(\prod_{p\le\sqrt x}(1-1/p)\approx2e^{-\gamma}/\log x\); the prime number theorem says \(1/\log x\). The two differ by the factor \(2e^{-\gamma}\approx1.123\): for large primes the heuristic of independence is wrong. This is a well-known phenomenon of sieve theory, and the constant of (3) is its source.

**What the version with characters means.** For a real non-principal \(\chi\), \(\sum_{p\le x}\chi(p)\log p/p\) is bounded when \(L(1,\chi)\neq0\) and equals \(-\log x+O(1)\) when \(L(1,\chi)=0\). So “Mertens' estimate for characters” and \(L(1,\chi)\neq0\) are the same thing, which is the key step of Dirichlet's proof that arithmetic progressions contain infinitely many primes. This is roughly how far elementary methods go: logarithmic densities, in the sense of averages; finer asymptotics need information on the zeros on the whole line \(\operatorname{Re}s=1\).

## Examples

**\(x=10\).**
- \(\sum_{n\le10}\Lambda(n)/n=\tfrac{\log2}2+\tfrac{\log3}3+\tfrac{\log2}4+\tfrac{\log5}5+\tfrac{\log7}7+\tfrac{\log2}8+\tfrac{\log3}9\approx1.6947\), less than \(\log10\approx2.3026\) by \(0.608\).
- \(\sum_{p\le10}1/p=\tfrac12+\tfrac13+\tfrac15+\tfrac17\approx1.1762\), against \(\log\log10+M\approx0.8340+0.2615=1.0955\).
- \(\prod_{p\le10}(1-1/p)=\tfrac12\cdot\tfrac23\cdot\tfrac45\cdot\tfrac67=\tfrac8{35}\approx0.2286\), against \(e^{-\gamma}/\log10\approx0.2438\).

**Checking the identity of the proof (\(N=10\)).** \(\sum_{d\le10}\Lambda(d)\lfloor10/d\rfloor=\log2\,(5+2+1)+\log3\,(3+1)+2\log5+\log7=\log(2^8\cdot3^4\cdot5^2\cdot7)=\log3628800=\log10!\), which is Legendre's formula for the factorization of a factorial. On the other hand \(10\sum_{d\le10}\Lambda(d)/d\approx16.947\) exceeds \(\log10!\approx15.104\) by \(1.842\): this is \(\sum_{d\le10}\Lambda(d)\{10/d\}\), at most \(\psi(10)\approx7.83\), exactly the \(O(\psi(N))\) of the proof.

**Speed of convergence** (direct computation):

| \(x\) | \(\sum_{n\le x}\frac{\Lambda(n)}n-\log x\) | \(\sum_{p\le x}\frac1p-\log\log x\) | \(\log x\prod_{p\le x}(1-\frac1p)\) |
|---|---|---|---|
| \(10\) | \(-0.6079\) | \(0.3422\) | \(0.5263\) |
| \(10^2\) | \(-0.6196\) | \(0.2756\) | \(0.5541\) |
| \(10^4\) | \(-0.5757\) | \(0.2627\) | \(0.5608\) |
| \(10^6\) | \(-0.5776\) | \(0.2615\) | \(0.5614\) |

The three columns tend to \(-\gamma\approx-0.5772\), \(M\approx0.2615\) and \(e^{-\gamma}\approx0.5615\). That the first column tends to \(-\gamma\) is exactly the sharper form above, equivalent to the prime number theorem.

## Role in this problem

- **The Lipschitz bound for \(G\).** The main-line paper §2.1 lists Mertens' estimate among the four classical facts it uses {{status:paper}}. Between integers \(G'(x)=\sum_{n\le x}\Lambda(n)/n-\log x+\gamma\), which is bounded by (1); hence \(|G(x)-G(y)|\le K|x-y|\) and \(|G(x)|\le Bx\) (the main-line paper's (2.6), (2.7)). For \(G_\chi\) the version with characters is used {{status:paper}}. These two bounds are where the hypothesis \(|H(x)|\le Bx\) of the [[windowed-landau-criterion|windowed Landau criterion]] comes from, and they let a pointwise bound on windows be controlled by sparse sample points ([[sampled-window-criterion]]). See [[smoothed-chebyshev-functions]].
- **The shape of \(G\).** The same partial sum \(A(n)=\sum_{m\le n}\Lambda(m)/m\) decides the shape of \(G\) on each interval \([n,n+1)\): \(G'(x)=A(n)-\log x+\gamma\) is decreasing, so \(G\) is concave there, and an interior maximum, if any, is at \(x=e^{A(n)+\gamma}\). The computations section uses exactly this to compute the extreme values of \(G\) up to \(10^7\) ([computation](#/computations?at=g-function-bound)).
- **Part V.** The main-line paper §4.6 lists the constants that survive in the bounds of the archimedean side, among them sums of Mertens type over finitely many primes {{status:paper}}. The archive's files that mention Mertens also sit in the directory of heights and integral models (`src/GroundTheory/HeightsAndTheta/Heights/`) {{status:code-review}}.
- **Part VIII.** The main-line paper mentions Mertens only in §2.1 and §4.6; the counting of auxiliary primes uses Chebyshev's bounds and the prime number theorem for characters ((C1), (C2) of §8.1) {{status:paper}}.

## Common pitfalls

- **\(O(1)\) versus \(-\gamma+o(1)\).** The bounded error is elementary; convergence to \(-\gamma\) is equivalent to the prime number theorem. Say which one is used.
- **The constant in (3).** \(e^{-\gamma}\) is not a “regularization” of \(\prod_p(1-1/p)\), and cannot be read off from the constant \(M\) of (2); it comes from comparing \(\zeta(s)\sim1/(s-1)\) with the Euler product.
- **The two constants differ.** \(M\approx0.2615\) is not \(\gamma\approx0.5772\); they are related by \(M=\gamma+\sum_p\bigl(\log(1-1/p)+1/p\bigr)\), an absolutely convergent series.
- **Primes versus prime powers.** The difference of \(\sum_{p\le x}\log p/p\) and \(\sum_{n\le x}\Lambda(n)/n\) tends to the constant \(\sum_p\log p/(p(p-1))\approx0.7554\); the two have different constant terms.

## Sources

- Mertens 1874 (Ein Beitrag zur analytischen Zahlentheorie).
- Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*); Apostol 1976 (*Introduction to Analytic Number Theory*): proofs of the three estimates and the constants.
- Mathlib (this site's pinned version): `Mathlib/NumberTheory/SumPrimeReciprocals.lean` (`not_summable_one_div_on_primes`, only the divergence of \(\sum1/p\)); `Mathlib/NumberTheory/Chebyshev.lean` (`Chebyshev.psi_le_const_mul_self`). Mertens' estimates themselves are not in this version.
- Main-line paper (paper-adriazola-route) §2.1 (the four classical facts, (2.6), (2.7)), §4.6 (sums of Mertens type), §8.1 (C1), (C2).
