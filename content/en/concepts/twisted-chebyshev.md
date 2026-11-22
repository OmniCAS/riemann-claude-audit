## Definition

Let \(\chi\) be a Dirichlet character modulo \(q\) ([[dirichlet-character]]). The **twisted Chebyshev function** is
\[
\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)=\sum_{p^k\le x}\chi(p)^k\log p .
\]
The principal character \(\chi_0\) only removes the prime powers with \(p\mid q\): \(0\le\psi(x)-\psi(x,\chi_0)\le\omega(q)\log x\), where \(\omega(q)\) is the number of prime factors of \(q\). If \(\chi\) is induced by the primitive character \(\chi^*\) ([[induced-character]]), the two differ only on the prime powers with \(p\mid q\), and again \(|\psi(x,\chi)-\psi(x,\chi^*)|\le\omega(q)\log x\).

**Arithmetic progressions.** For \((a,q)=1\) put \(\psi(x;q,a)=\sum_{n\le x,\ n\equiv a\ (q)}\Lambda(n)\). By the orthogonality relations of characters ([[character-orthogonality]]),
\[
\psi(x;q,a)=\frac1{\varphi(q)}\sum_{\chi\bmod q}\overline{\chi(a)}\,\psi(x,\chi).
\]

**Classical facts.**
- (The prime number theorem in arithmetic progressions, [[pnt-arithmetic-progressions]]) For a non-principal \(\chi\), \(\psi(x,\chi)=o(x)\); together with orthogonality this is \(\psi(x;q,a)\sim x/\varphi(q)\).
- For a non-principal \(\chi\): \(L(s,\chi)\) satisfies GRH if and only if \(\psi(x,\chi)=O_\varepsilon(x^{1/2+\varepsilon})\) for every \(\varepsilon>0\). “\(\Leftarrow\)”: then \(-\tfrac{L'}{L}(s,\chi)=s\int_1^\infty\psi(x,\chi)x^{-s-1}\,dx\) converges absolutely on \(\operatorname{Re}s>\tfrac12+\varepsilon\) and has no poles there, so \(L\) has no zeros; “\(\Rightarrow\)” comes from the explicit formula ([[explicit-formula]]).

**Relation with \(G_\chi\).** In the book's notation (as in the main-line paper's (2.2)),
\[
\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac xn-1\Bigr)+\frac{L'}{L}(1,\chi)\,x,\qquad G_\chi=\operatorname{Re}\widehat G_\chi .
\]
Since \(\sum_n\Lambda(n)\chi(n)/n\) converges to \(-\tfrac{L'}{L}(1,\chi)\), partial summation ([[partial-summation]]) gives
\[
\widehat G_\chi(x)=-x\sum_{n>x}\frac{\Lambda(n)\chi(n)}n-\psi(x,\chi)=-x\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du .
\]

## Intuition

Characters separate residue classes: \(\psi(x,\chi)\) records the bias of the primes among the classes, with \(\chi\) as the “probe”. The values of a non-principal character turn around the unit circle, so the sum cancels and \(\psi(x,\chi)=o(x)\); how far it cancels is decided by the zeros of \(L(s,\chi)\), each zero contributing a term \(-x^\rho/\rho\). GRH says that the cancellation is of square-root quality. The integral formula above shows that \(\widehat G_\chi\) is \(x\) times the tail integral of \(\psi(u,\chi)\) against \(du/u^2\): smoother than \(\psi(x,\chi)\), of the same size.

Putting all characters modulo \(q\) together, GRH gives square-root errors in arithmetic progressions: \(\psi(x;q,a)=x/\varphi(q)+O(\sqrt x\log^2(qx))\), uniformly in \(q\). Without GRH, uniformity in \(q\) is only known for \(q\) up to a power of \(\log x\) (Siegel–Walfisz), and the bottleneck is a possible real zero of a real character. This kind of uniformity is exactly the problem Part VIII faces when it chooses the auxiliary primes.

## Examples

**Modulo 4.** Take \(\chi_{-4}\): \(1\) on odd \(n\equiv1\pmod 4\), \(-1\) on \(n\equiv3\pmod4\), \(0\) on even \(n\). The odd prime powers up to \(10\) are \(3,5,7,9\):
\[
\psi(10,\chi_{-4})=-\log3+\log5-\log7+\log3=\log\tfrac57\approx-0.3365 .
\]
The principal character gives \(\psi(10,\chi_0)=\log3+\log5+\log7+\log3=\log315\). Orthogonality:
\[
\psi(10;4,1)=\tfrac12\bigl(\log315+\log\tfrac57\bigr)=\tfrac12\log225=\log15=\Lambda(5)+\Lambda(9),
\]
and \(\psi(10;4,3)=\tfrac12\bigl(\log315-\log\tfrac57\bigr)=\log21=\Lambda(3)+\Lambda(7)\), both matching the direct count.

**Modulo 3.** \(\chi_{-3}(n)\) is 1 for \(n\equiv1\pmod3\), \(-1\) for \(n\equiv2\), and 0 for \(3\mid n\). The prime powers up to \(10\) prime to 3 are \(2,4,5,7,8\): \(\psi(10,\chi_{-3})=-\log2+\log2-\log5+\log7-\log2=\log\tfrac7{10}\approx-0.357\). Here \(4=2^2\) has a positive sign and \(8=2^3\) a negative one: \(\chi(p^k)=\chi(p)^k\).

**Numbers and Chebyshev's bias.** At \(x=10^6\), \(\psi(x,\chi_{-4})\approx-835.8\), of the same order as \(\sqrt x=1000\); a single value of course says nothing about GRH. The version over primes only, \(\theta(x,\chi_{-4})=\sum_{p\le x}\chi_{-4}(p)\log p\), is about \(-1816.6\) at the same point, and \(\pi(10^6;4,3)-\pi(10^6;4,1)=147\): the primes congruent to 3 modulo 4 are ahead. The reason can be read off from the difference of the two: the squares of odd primes are all \(\equiv1\pmod4\) and contribute \(+\theta(\sqrt x)\approx+\sqrt x\) to \(\psi(x,\chi_{-4})\), while \(\theta\) leaves them out, so \(\theta(x,\chi_{-4})\approx\psi(x,\chi_{-4})-\sqrt x\). If GRH holds, \(\psi(x,\chi_{-4})\) oscillates around 0 and \(\theta(x,\chi_{-4})\) around \(-\sqrt x\); this is “Chebyshev's bias”.

## Role in this problem

- **Part I.** \(G_\chi\) is the smoothed version of \(\psi(u,\chi)\) ([[smoothed-chebyshev-functions]]); it enters the level function \(G_\Lambda=G+\sum_{\psi\neq1}w(\psi)G_\psi\) ([[weighted-g-lambda]]) and then the [[windowed-landau-criterion|windowed Landau criterion]].
- **The Lipschitz bound.** Between integers the derivative of \(G_\chi\) is \(\operatorname{Re}\sum_{n\le x}\Lambda(n)\chi(n)/n+\operatorname{Re}\tfrac{L'}{L}(1,\chi)\), bounded by the version of Mertens' estimate with characters ([[mertens-estimates]]); this gives the bound \(|G_\chi(x)|\le Bx\) that the criterion needs {{status:paper}}.
- **Part VIII (auxiliary primes).** The main-line paper §8 works with \(\psi(u,\chi)\) directly: the classical inputs of §8.1 include the prime number theorem for characters (C2) and the truncated explicit formula (C4), Lemma 8.1 bounds \(\psi(u,\chi)\) under a zero-free box, and (8.1) of Lemma 8.2 is the integral formula above {{status:paper}}. The corresponding function in the archive is `psiChi`, with the same definition as above {{status:code-review}}. See also [[siegel-walfisz]], [[tail-and-log-derivative]] and [Part VIII](#/book/part-host).

## Common pitfalls

- **Principal character and the character modulo 1.** \(\psi(x,\chi_0)\sim x\), not \(o(x)\); only non-principal characters cancel. The unique character modulo 1 gives \(\psi(x)\) itself.
- **Notation.** In the book \(G_\chi\) is the real part and the complex function is \(\widehat G_\chi\); some pages and texts write \(G_\chi\) for the complex function and then take real parts. Both give the same function inside \(G_\Lambda\).
- **Why real parts.** For a complex character \(\chi\), \(\widehat G_\chi\) is complex-valued and an “upper bound” means nothing for it; the real part \(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\) sees the zeros of both \(L(s,\chi)\) and \(L(s,\bar\chi)\), which is also why a level requires \(K\) to be closed under \(\psi\mapsto\psi^{-1}\) ([[level]]).
- **The direction of a one-sided bound.** What is equivalent to GRH is the two-sided bound \(|\psi(x,\chi)|\ll x^{1/2+\varepsilon}\). A one-sided upper bound \(\psi(x,\chi)\le Cx^\theta\) cannot exclude a real zero \(\beta>\theta\): it contributes \(-x^\beta/\beta\) and pushes \(\psi(x,\chi)\) down. After smoothing to \(\widehat G_\chi\) the sign flips, the real zero contributes \(+x^\beta/\bigl(\beta(1-\beta)\bigr)\), and an upper bound does exclude it ([[positive-residue-real-zeros]]).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): \(\psi(x,\chi)\), orthogonality, the prime number theorem in arithmetic progressions.
- Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*): \(\psi(x,\chi)\) and the zeros.
- Mathlib (this site's pinned version): `Mathlib/NumberTheory/LSeries/PrimesInAP.lean` (`ArithmeticFunction.vonMangoldt.residueClass`, `ArithmeticFunction.vonMangoldt.residueClass_apply`).
- Main-line paper (paper-adriazola-route) §2.1 (2.2), beginning of §8 (the complex \(G_\chi\)), §8.1 (C2), (C4), Lemma 8.1, Lemma 8.2 (8.1).
- Archive: `src/Development/AbelianVarietyTheory/Definitions/Foundations/RayPrimes.lean` (`psiChi`).
