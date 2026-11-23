## Definition

Let \(\chi\) be a [[dirichlet-character|Dirichlet character]] modulo \(N\). The **twisted Chebyshev function** is
\[
\psi(x,\chi)=\sum_{n\le x}\Lambda(n)\chi(n)=\sum_{p^k\le x}\chi(p)^k\log p ,
\]
where \(\Lambda\) is the [[von-mangoldt-function]]. The character of modulus \(1\) gives the [[chebyshev-functions|Chebyshev function]] \(\psi(x)\) itself. For \(\operatorname{Re}s>1\) it is the summatory function of the coefficients of \(-L'/L\): by partial summation,
\[
-\frac{L'}{L}(s,\chi)=\sum_{n\ge1}\frac{\Lambda(n)\chi(n)}{n^s}=s\int_1^\infty\psi(x,\chi)\,x^{-s-1}\,dx
\]
([[log-derivative-l]], [[partial-summation]]).

Changing the modulus affects only the powers of the prime factors of \(N\). The principal character \(\mathbf 1_N\) removes the prime powers with \(p\mid N\), and each such \(p\) contributes at most \(\log x\), so \(0\le\psi(x)-\psi(x,\mathbf 1_N)\le\omega(N)\log x\), where \(\omega(N)\) is the number of distinct prime factors of \(N\). Likewise, if \(\chi\) is induced by the primitive character \(\chi^*\) ([[induced-character]]), then \(|\psi(x,\chi)-\psi(x,\chi^*)|\le\omega(N)\log x\).

For \(\gcd(a,N)=1\) put \(\psi(x;N,a)=\sum_{n\le x,\ n\equiv a\ (N)}\Lambda(n)\). By the [[character-orthogonality|orthogonality relations]],
\[
\psi(x;N,a)=\frac1{\varphi(N)}\sum_{\chi\bmod N}\bar\chi(a)\,\psi(x,\chi).
\]
The principal character gives the main term \(x/\varphi(N)\); the other characters determine how the primes deviate between the residue classes.

### Size and zeros

For a non-principal character \(\chi\), \(\psi(x,\chi)=o(x)\). This is the prime number theorem in arithmetic progressions ([[pnt-arithmetic-progressions]]); it comes from the non-vanishing of \(L(s,\chi)\) on \(\operatorname{Re}s=1\) ([[l-nonvanishing-re-one]]), and by the formula above it is equivalent to \(\psi(x;N,a)\sim x/\varphi(N)\) for every \(a\) coprime to \(N\).

The finer size is governed by the zeros of \(L(s,\chi)\). As in the [[explicit-formula]] for \(\zeta\), for a primitive non-principal character \(\psi(x,\chi)\) equals \(-\sum_\rho x^\rho/\rho\) plus lower-order terms, with \(\rho\) running over the non-trivial zeros; a zero contributes a term of size \(x^{\operatorname{Re}\rho}/|\rho|\). This gives the following equivalence: for a non-principal character \(\chi\), \(L(s,\chi)\) has no zeros with \(\operatorname{Re}s>\tfrac12\) if and only if \(\psi(x,\chi)=O_\varepsilon(x^{1/2+\varepsilon})\) for every \(\varepsilon>0\). If the bound holds, the integral above converges absolutely for \(\operatorname{Re}s>\tfrac12+\varepsilon\) and gives a holomorphic continuation of \(-L'/L\) there; since \(L(s,\chi)\) is entire, it has no zeros there. Conversely, the truncated explicit formula gives \(\psi(x,\chi)=O\bigl(x^{1/2}\log^2(Nx)\bigr)\).

### Relation to the smoothed functions

For a non-principal character \(\chi\), the series \(\sum_n\Lambda(n)\chi(n)/n\) converges to \(-\tfrac{L'}{L}(1,\chi)\). Put
\[
\widehat G_\chi(x)=\sum_{n\le x}\Lambda(n)\chi(n)\Bigl(\frac xn-1\Bigr)+\frac{L'}{L}(1,\chi)\,x .
\]
Since \(\overline{\widehat G_\chi}=\widehat G_{\bar\chi}\), its real part is \(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\), the [[smoothed-chebyshev-functions|smoothed Chebyshev function]]. Writing \(\tfrac{L'}{L}(1,\chi)\) as \(-\sum_n\Lambda(n)\chi(n)/n\) and applying partial summation to the tail gives
\[
\widehat G_\chi(x)=-x\sum_{n>x}\frac{\Lambda(n)\chi(n)}n-\psi(x,\chi)=-x\int_x^\infty\frac{\psi(u,\chi)}{u^2}\,du .
\]
So \(\widehat G_\chi\) is \(x\) times the tail integral of \(\psi(u,\chi)\) against \(du/u^2\): it is smoother than \(\psi(x,\chi)\) and of the same size.

## Examples

Modulus \(4\). \(\chi_{-4}\) takes the value \(1\) for \(n\equiv1\pmod4\), \(-1\) for \(n\equiv3\pmod4\) and \(0\) on even numbers. The odd prime powers up to \(10\) are \(3,5,7,9\), so
\[
\psi(10,\chi_{-4})=-\log3+\log5-\log7+\log3=\log\tfrac57\approx-0.3365 ,
\]
while \(\psi(10,\mathbf 1_4)=\log3+\log5+\log7+\log3=\log315\). Orthogonality gives
\[
\psi(10;4,1)=\tfrac12\bigl(\log315+\log\tfrac57\bigr)=\log15=\Lambda(5)+\Lambda(9),\qquad
\psi(10;4,3)=\tfrac12\bigl(\log315-\log\tfrac57\bigr)=\log21=\Lambda(3)+\Lambda(7),
\]
both in agreement with a direct count.

Modulus \(3\). The prime powers up to \(10\) coprime to \(3\) are \(2,4,5,7,8\), on which \(\chi_{-3}\) takes the values \(-1,1,-1,1,-1\):
\[
\psi(10,\chi_{-3})=-\log2+\log2-\log5+\log7-\log2=\log\tfrac7{10}\approx-0.3567 .
\]
\(4=2^2\) has a positive sign and \(8=2^3\) a negative one, because \(\chi(p^k)=\chi(p)^k\).

Large \(x\) and Chebyshev's bias. Write \(\theta(x,\chi)=\sum_{p\le x}\chi(p)\log p\) for the version summed over primes only. For \(\chi_{-4}\):

| \(x\) | \(10^4\) | \(10^5\) | \(10^6\) |
|---|---|---|---|
| \(\psi(x,\chi_{-4})\) | \(28.49\) | \(102.55\) | \(-835.82\) |
| \(\theta(x,\chi_{-4})\) | \(-59.43\) | \(-205.31\) | \(-1816.60\) |

\(\psi(x,\chi_{-4})\) has the size of \(\sqrt x\) and no fixed sign; \(\theta(x,\chi_{-4})\) is negative at all three points and much larger in absolute value. The main part of the difference is the contribution of the squares of primes: the squares of odd primes are all \(\equiv1\pmod4\), so they contribute \(\sum_{2<p\le\sqrt x}\log p\approx\sqrt x\) to \(\psi(x,\chi_{-4})\), while \(\theta\) does not contain them; at \(x=10^6\) this sum is \(955.55\), and the difference is \(980.78\). So if \(\psi(x,\chi_{-4})\) oscillates about \(0\) (under the generalised Riemann Hypothesis it is an oscillating sum over the zeros), then \(\theta(x,\chi_{-4})\) oscillates about \(-\sqrt x\): the primes congruent to \(3\) modulo \(4\) are usually ahead. Up to \(10^6\) there are \(39322\) primes congruent to \(3\) and \(39175\) congruent to \(1\).

## Role in this problem

In the theory of the Riemann Hypothesis, \(\psi(x,\chi)\) is the arithmetic form of the generalised Riemann Hypothesis: combining all characters modulo \(N\), the generalised hypothesis gives \(\psi(x;N,a)=x/\varphi(N)+O\bigl(\sqrt x\log^2(Nx)\bigr)\), uniformly for \(N\le x\). Without it, uniformity in the modulus is known only in the range where \(N\) is at most a power of \(\log x\) ([[siegel-walfisz]]), and the obstruction is a possible real zero of a real character ([[exceptional-zero-landau-page]]).

[The proof route](#/book/part-statement) uses it through the integral formula above. \(G_\chi\) enters the level function \(G_\Lambda=G+\sum_{\xi\neq1}w(\xi)G_\xi\) ([[weighted-g-lambda]]) and then the [[windowed-landau-criterion]]. Between consecutive integers the derivative of \(G_\chi\) is \(\operatorname{Re}\sum_{n\le x}\Lambda(n)\chi(n)/n+\operatorname{Re}\tfrac{L'}{L}(1,\chi)\), which is bounded for non-principal characters ([[mertens-estimates]]); this gives the bound \(|G_\chi(x)|\le Bx\) that the criterion requires. In the choice of the auxiliary primes ([host fields and auxiliary primes](#/book/part-host)), the argument estimates \(\psi(u,\chi)\) directly: the classical inputs are the prime number theorem for characters, with a possible exceptional zero, and the truncated explicit formula; they bound \(\psi(u,\chi)\) under a box free of zeros, and the integral formula above then controls the tail of \(\widehat G_\chi\) ([[tail-and-log-derivative]]).

## Common pitfalls

The principal character does not cancel: \(\psi(x,\mathbf 1_N)\sim x\). Only non-principal characters give \(o(x)\).

The real part is taken so that an upper bound makes sense. For a complex character \(\widehat G_\chi\) is complex-valued, and “\(\le Cx^\theta\)” has no meaning for it; the real part \(G_\chi=\tfrac12(\widehat G_\chi+\widehat G_{\bar\chi})\) sees the zeros of both \(L(s,\chi)\) and \(L(s,\bar\chi)\), and accordingly the sets of characters of the levels in the proof route are taken closed under \(\xi\mapsto\bar\xi\) ([[level]]).

Watch the direction of a one-sided bound. What is equivalent to the generalised Riemann Hypothesis is the two-sided bound \(|\psi(x,\chi)|\ll x^{1/2+\varepsilon}\). A one-sided upper bound \(\psi(x,\chi)\le Cx^\theta\) cannot exclude a real zero \(\beta>\theta\): its contribution \(-x^\beta/\beta\) is negative. After smoothing to \(\widehat G_\chi\), a zero \(\rho\) contributes \(x^\rho/\bigl(\rho(1-\rho)\bigr)\), so a real zero contributes the positive quantity \(x^\beta/\bigl(\beta(1-\beta)\bigr)\), and only then can an upper bound exclude it ([[positive-residue-real-zeros]]).

## Sources

- Davenport 2000: \(\psi(x,\chi)\), orthogonality, the prime number theorem in arithmetic progressions, the truncated explicit formula, the error term under the generalised Riemann Hypothesis, the Siegel–Walfisz theorem.
- Montgomery–Vaughan 2007: \(\psi(x,\chi)\) and the zeros.
- paper-adriazola-route §2.1 (2.2), (2.6): \(G_\chi\) and its Lipschitz bound; the opening of §8 (the complex-valued \(G^*_\chi\), here \(\widehat G_\chi\)), §8.1 (C2), (C4), Lemma 8.1, Lemma 8.2 (8.1).
- Numerical values: direct computation (sieving the primes up to \(10^6\)).
