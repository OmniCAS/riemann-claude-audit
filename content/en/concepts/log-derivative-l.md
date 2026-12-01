## Statement

Let \(\chi\) be a [[dirichlet-character]] modulo \(N\), \(L(s,\chi)\) its [[dirichlet-l-function|Dirichlet L-function]] and \(\Lambda\) the [[von-mangoldt-function|von Mangoldt function]]. The **logarithmic derivative** of a meromorphic function \(f\) is \(f'/f\). The [[chebyshev-functions|Chebyshev functions]] and the logarithmic derivative are two ways of writing the same coefficients \(\Lambda(n)\): the first as partial sums, the second as a Dirichlet series.

Proposition 1. For \(\operatorname{Re}s>1\),
\[
-\frac{\zeta'}{\zeta}(s)=\sum_{n\ge1}\frac{\Lambda(n)}{n^s},\qquad -\frac{L'}{L}(s,\chi)=\sum_{n\ge1}\frac{\Lambda(n)\chi(n)}{n^s},
\]
and both series converge absolutely.

Proposition 2. \(-L'/L(s,\chi)\) is meromorphic on \(\mathbb C\); its poles are all simple and lie exactly at the zeros and poles of \(L(s,\chi)\): at a zero of order \(m\) the residue is \(-m\), at a pole of order \(m\) it is \(+m\). Among Dirichlet L-functions only \(\zeta\) and the \(L(s,\chi_0)\) of principal characters have poles, each a simple pole at \(s=1\), and
\[
-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\qquad(s\to1),
\]
where \(\gamma\) is [[euler-mascheroni-constant|Euler's constant]].

Proposition 3. If \(\chi\) is not principal, \(-L'/L(s,\chi)\) is holomorphic at \(s=1\), because \(L(1,\chi)\neq0\) ([[l-nonvanishing-re-one]]). If \(\chi_0\) is the principal character modulo \(N\), then
\[
-\frac{L'}{L}(s,\chi_0)=-\frac{\zeta'}{\zeta}(s)-\sum_{p\mid N}\frac{\log p}{p^s-1},
\]
and the finite sum on the right has poles only on the line \(\operatorname{Re}s=0\).

## Proof

Proposition 1 has two proofs. The first takes the logarithm of the [[euler-product|Euler product]]: for \(\operatorname{Re}s>1\) the series \(\log L(s,\chi)=\sum_p\sum_{k\ge1}\chi(p)^kp^{-ks}/k\) converges absolutely and uniformly on compact sets, so it may be differentiated term by term, and \(\tfrac{d}{ds}p^{-ks}=-k\log p\cdot p^{-ks}\) gives
\[
-\frac{L'}{L}(s,\chi)=\sum_p\sum_{k\ge1}\chi(p^k)\log p\cdot p^{-ks}=\sum_n\frac{\Lambda(n)\chi(n)}{n^s}.
\]
The second uses convolution: \(\chi\) is completely multiplicative, so \(\sum_{d\mid n}\Lambda(d)\chi(d)\chi(n/d)=\chi(n)\sum_{d\mid n}\Lambda(d)=\chi(n)\log n\); taking Dirichlet series gives \(\bigl(\sum_n\Lambda(n)\chi(n)n^{-s}\bigr)L(s,\chi)=\sum_n\chi(n)\log n\cdot n^{-s}=-L'(s,\chi)\), and one divides by the non-zero \(L(s,\chi)\). Absolute convergence comes from \(|\Lambda(n)\chi(n)|\le\log n\).

Proposition 2: if near \(\rho\) we have \(L(s)=(s-\rho)^mh(s)\) with \(h\) holomorphic and \(h(\rho)\neq0\) (for negative \(m\), \(\rho\) is a pole of order \(-m\)), then \(L'/L=m/(s-\rho)+h'/h\), and the second term is holomorphic near \(\rho\). At \(s=1\), \(\zeta(s)=\frac1{s-1}+\gamma+O(s-1)=\frac1{s-1}\bigl(1+\gamma(s-1)+O((s-1)^2)\bigr)\); taking the logarithm and differentiating gives the expansion.

Proposition 3: \(L(s,\chi_0)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\), and \(\frac{d}{ds}\log(1-p^{-s})=\frac{\log p}{p^s-1}\); moreover \(p^s=1\) exactly when \(s\in\frac{2\pi i}{\log p}\mathbb Z\).

## Intuition

The logarithmic derivative turns multiplication into addition: each Euler factor contributes a column \(\chi(p^k)\log p\cdot p^{-ks}\), and each zero of \(L\) becomes a simple pole with an integer residue. So the function that the prime powers define on \(\operatorname{Re}s>1\) "sees" the zeros once it is continued into the critical strip. A sum over primes can be written as a vertical integral of \(-L'/L\) times a kernel \(K(s)\) ([[perron-formula]]); moving the line of integration to the left, each zero \(\rho\) leaves a term \(-m\,K(\rho)x^\rho\), and this is the [[explicit-formula|explicit formula]]. The further to the right a zero lies, the faster its term grows.

The same property is used to count zeros. By the argument principle, for a closed curve \(C\) through no zeros or poles, \(\frac1{2\pi i}\oint_C\frac{L'}{L}(s)\,ds\) is the number of zeros minus the number of poles inside \(C\) (with multiplicity). Taking for \(C\) the rectangle in the critical strip below height \(T\), and estimating the integral along its sides with the functional equation and Stirling's formula, gives the count of zeros \(N(T)\) ([[zero-counting-riemann-von-mangoldt]]).

A third use is positivity. For \(\sigma>1\), \(-\operatorname{Re}\frac{\zeta'}{\zeta}(\sigma+it)=\sum_n\Lambda(n)n^{-\sigma}\cos(t\log n)\), and \(3+4\cos\phi+\cos2\phi=2(1+\cos\phi)^2\ge0\) gives
\[
-3\frac{\zeta'}{\zeta}(\sigma)-4\operatorname{Re}\frac{\zeta'}{\zeta}(\sigma+it)-\operatorname{Re}\frac{\zeta'}{\zeta}(\sigma+2it)\ge0 .
\]
If \(t\neq0\) and \(\zeta(1+it)=0\) with order \(m\ge1\), let \(\sigma\to1^+\): by Proposition 2 the left side is at most \(\frac{3-4m}{\sigma-1}+O(1)\) (a zero at \(1+2it\) would only make it smaller), which tends to \(-\infty\), a contradiction. This is the proof, in the form with logarithmic derivatives, that \(\zeta\) does not vanish on \(\operatorname{Re}s=1\) ([[zeta-nonvanishing-re-one]]); combining the same inequality with the partial fraction expansion of \(\zeta'/\zeta\) from the [[hadamard-product|Hadamard product]] gives the [[zero-free-region-zeta|zero-free region of \(\zeta\)]].

## Examples

At \(s=2\), \(-\zeta'(2)/\zeta(2)\approx0.569961\). The first seven non-zero terms of the series (\(n\le9\)) are
\[
\frac{\log2}{4}+\frac{\log3}{9}+\frac{\log2}{16}+\frac{\log5}{25}+\frac{\log7}{49}+\frac{\log2}{64}+\frac{\log3}{81}\approx0.4672 ;
\]
summing up to \(n\le10^6\) gives \(0.569960\), about \(10^{-6}\) below \(-\zeta'(2)/\zeta(2)\), in line with the estimate \(\sum_{n>N}\Lambda(n)n^{-2}\approx1/N\) for the tail.

The expansion of Proposition 2 near \(s=1\): at \(s=1.1\), \(-\zeta'/\zeta(s)\approx9.4410\) against \(\frac1{0.1}-\gamma\approx9.4228\); at \(s=1.01\) the two are \(99.4247\) and \(99.4228\). The difference drops from \(0.0182\) to \(0.0019\), linearly in \(s-1\).

At \(s=0\), the functional equation ([[functional-equation-zeta]]) gives \(\zeta(0)=-\tfrac12\) and \(\zeta'(0)=-\tfrac12\log2\pi\), so \(\zeta'(0)/\zeta(0)=\log2\pi\approx1.8379\). This is the term of the explicit formula at \(s=0\): the constant \(-\log2\pi\) in the formula for \(\psi(x)\), and the constant term \(\log2\pi\) in the formula for the smoothed Chebyshev function \(G\); under the Riemann Hypothesis \(G(x)-\log2\pi=O(\sqrt x)\).

For the non-principal character \(\chi_{-4}\) modulo 4, \(L(1,\chi_{-4})=\pi/4\) and \(\frac{L'}{L}(1,\chi_{-4})=\gamma+2\log2+3\log\pi-4\log\Gamma(\tfrac14)\approx0.245610\). At \(s=1\) the series no longer converges absolutely. The partial sums \(\sum_{n\le x}\Lambda(n)\chi_{-4}(n)/n\) at \(x=10,10^2,10^4,10^6\) are about \(-0.2002\), \(-0.2463\), \(-0.2421\), \(-0.2465\), oscillating slowly towards \(-0.2456\). That they are bounded is an estimate of Mertens type ([[mertens-estimates]]); that they converge to \(-\frac{L'}{L}(1,\chi_{-4})\) needs the prime number theorem in arithmetic progressions ([[pnt-arithmetic-progressions]]).

The last example shows how the sign of a residue matters. The zeros of \(f(s)=1-2^{3/4-s}\) are \(\tfrac34+2\pi ik/\log2\) (\(k\in\mathbb Z\)), and
\[
\frac{f'}{f}(s)=\sum_{k\ge1}\frac{2^{3k/4}\log2}{2^{ks}} .
\]
The coefficients of \(f'/f\) are non-negative, and its abscissa of absolute convergence \(\tfrac34\) is a pole, as [[landau-nonnegative-coefficients]] says. The coefficients of \(-f'/f\) are all negative, and its residue at \(\tfrac34\) is \(-1\), as at any simple zero; after multiplying by the kernel \(\frac1{s(s-1)}\) the residue becomes \(-1/(\tfrac34\cdot(-\tfrac14))=\tfrac{16}3>0\). The corresponding ramp sum \(\sum_nb_n(x/n-1)\), with \(b_n\) the coefficients of \(-f'/f\), is itself negative everywhere, since \(b_n\le0\), and its main term at \(s=1\) is \(-\frac{f'}{f}(1)\,x\); after this main term is subtracted, \(G_f(x)=\sum_nb_n(x/n-1)+\frac{f'}{f}(1)\,x\) is positive everywhere and grows on average like \(\tfrac{16}3x^{3/4}\) ([computations](#/computations?at=landau-toy)). What matters is the sign of the residue after multiplying by the kernel, not the sign of the coefficients.

## Role in this problem

The logarithmic derivative is the hinge between primes and zeros: its residues give the explicit formula, the argument principle gives the count of zeros, and the positivity of its coefficients gives the absence of zeros on \(\operatorname{Re}s=1\) and the zero-free region, hence the [[prime-number-theorem|prime number theorem]]. The Riemann Hypothesis itself can be written as a property of the logarithmic derivative: it is equivalent to \(-\frac{\zeta'}{\zeta}(s)-\frac1{s-1}\) being holomorphic on \(\operatorname{Re}s>\tfrac12\). Since \(\int_1^\infty(\psi(x)-x)x^{-s-1}\,dx=-\frac{\zeta'(s)}{s\,\zeta(s)}-\frac1{s-1}\), this in turn ties it to the size of the error \(\psi(x)-x\) ([[rh-and-prime-error]]).

Propositions 1 and 2 give the two formulas on which the one-sided criterion rests; its other inputs are the non-vanishing on \(\operatorname{Re}s\ge1\), Landau's lemma and the choice of \(d\) ([[one-sided-criterion]]). For a character \(\psi\) modulo \(q\) let \(E_\psi=L(s,\psi)\) if \(\psi\) is non-principal and \(E_\psi=(s-1)L(s,\psi)\) if it is principal, and let \(\chi_d\) be the Legendre symbol modulo a prime \(d\). The function of the criterion
\[
G_q(s)=\frac1{\varphi(q)}\Bigl(\sum_{\psi\bmod q}\Bigl(\frac{E'_{\psi\chi_d}}{E_{\psi\chi_d}}(s)-\frac{E'_\psi}{E_\psi}(s)\Bigr)-1\Bigr)
\]
gives, by Proposition 1, the Dirichlet series of the prime sum (Lemma 4 of the criterion), and by Proposition 2 its residue at each point \(\rho\) is \(\varphi(q)^{-1}\sum_\psi(\operatorname{ord}_\rho E_{\psi\chi_d}-\operatorname{ord}_\rho E_\psi)\) (Proposition 7 of the criterion). The zeros of \(L(s,\psi)\) and those of the twists \(L(s,\psi\chi_d)\) enter with opposite signs, which is why the criterion has to choose \(d\) ([[choice-of-d]]). Near \(\operatorname{Re}s=1\), the prime number theorem for the remainders also uses a bound of the form \(|E'_\chi/E_\chi|\le2(\log|s|)^{25}\) ([[one-sided-bound]], Theorem 4).

## Common pitfalls

The series of Proposition 1 represents the function only for \(\operatorname{Re}s>1\); in the critical strip \(-L'/L\) means the meromorphic continuation, not the sum of the series. The signs of the residues are easily confused: \(L'/L\) has residue \(+m\) at a zero of order \(m\), \(-L'/L\) has \(-m\), and the pole of \(\zeta\) gives \(-\zeta'/\zeta\) the residue \(+1\); these signs decide the signs of the main term \(x\) and of the zero terms \(-x^\rho/\rho\) in the explicit formula. \(\frac{L'}{L}(1,\chi)\) only makes sense for non-principal characters; for a principal character, \(-L'/L(s,\chi_0)\) has a pole at \(s=1\) like \(-\zeta'/\zeta\).

## Sources

- Davenport 2000: logarithmic derivatives and the residues at zeros, \(\zeta'(0)/\zeta(0)=\log2\pi\), the 3–4–1 inequality and the zero-free region.
- Apostol 1976: \(\Lambda*1=\log\) and the series of the logarithmic derivative.
- Liu, *The Rhythm of Primes*, Definition 4.1, Lemma 4.4, Lemma 4.7 and Proposition 4.9 (pp. 15–18), Theorem 6.3 (p. 22).
- Lean, commit `72fead10`: `New.LSeriesHasSum_mul_vonMangoldt`, `New.tendsto_sub_mul_logDeriv_entireL_analyticOrderNatAt` (`Lib/Analytic/EntireLFunction.lean`); `New.logDerivMean` (`New/Reduction/Zeros/PrimeError.lean`); `New.eventually_norm_logDeriv_entireL_le` (`Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean`).
- Numerical values: \(\zeta'/\zeta\) and \(L'/L(1,\chi_{-4})\) computed with mpmath, the partial sums by sieving and adding up directly.
