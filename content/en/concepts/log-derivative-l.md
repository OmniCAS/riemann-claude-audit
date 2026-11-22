## Statement

Let \(\chi\) be a Dirichlet character modulo \(N\) ([[dirichlet-character]]), \(L(s,\chi)\) its L-function ([[dirichlet-l-function]]) and \(\Lambda\) the [[von-mangoldt-function|von Mangoldt function]].

1. **Series.** For \(\operatorname{Re}s>1\),
\[
-\frac{\zeta'}{\zeta}(s)=\sum_{n\ge1}\frac{\Lambda(n)}{n^s},\qquad -\frac{L'}{L}(s,\chi)=\sum_{n\ge1}\frac{\Lambda(n)\chi(n)}{n^s},
\]
both series converging absolutely.
2. **Singularities.** \(-L'/L\) is meromorphic on \(\mathbb C\); its poles are simple and lie at the zeros and poles of \(L\): at a zero \(\rho\) of order \(m\) the residue is \(-m\); the simple pole of \(\zeta\) at \(s=1\) gives \(-\zeta'/\zeta\) the residue \(+1\), and
\[
-\frac{\zeta'}{\zeta}(s)=\frac1{s-1}-\gamma+O(s-1)\qquad(s\to1),
\]
with \(\gamma\) [[euler-mascheroni-constant|Euler's constant]].

**Proof.** (1) Two ways. First, take the logarithm of the Euler product ([[euler-product]]): for \(\operatorname{Re}s>1\), \(\log L(s,\chi)=\sum_p\sum_{k\ge1}\chi(p)^kp^{-ks}/k\) converges absolutely; differentiating term by term, \(\tfrac{d}{ds}p^{-ks}=-k\log p\cdot p^{-ks}\), gives \(-\tfrac{L'}{L}=\sum_p\sum_k\chi(p^k)\log p\cdot p^{-ks}=\sum_n\Lambda(n)\chi(n)n^{-s}\). Second, by convolution: \(\chi\) is completely multiplicative, so \(\sum_{d\mid n}\Lambda(d)\chi(d)\chi(n/d)=\chi(n)\sum_{d\mid n}\Lambda(d)=\chi(n)\log n\); taking Dirichlet series, \(\bigl(\sum\Lambda(n)\chi(n)n^{-s}\bigr)L(s,\chi)=\sum\chi(n)\log n\cdot n^{-s}=-L'(s,\chi)\), and one divides by the non-zero \(L(s,\chi)\). Mathlib takes the second route.
(2) If \(L(s)=(s-\rho)^mh(s)\) with \(h(\rho)\neq0\), then \(L'/L=m/(s-\rho)+h'/h\). At \(s=1\), \(\zeta(s)=\tfrac1{s-1}\bigl(1+\gamma(s-1)+O((s-1)^2)\bigr)\); taking the logarithm and differentiating gives the expansion.

## Intuition

The logarithmic derivative turns multiplicative structure into additive structure: each Euler factor contributes a column \(\Lambda(p^k)\chi(p^k)p^{-ks}\), and each zero of \(L\) becomes a simple pole with an integer residue. So the same function that the prime powers define on \(\operatorname{Re}s>1\) “sees” the zeros once it is continued into the critical strip: a sum over primes is a contour integral of \(-L'/L\) ([[perron-formula]]), and when the line of integration is moved to the left each zero \(\rho\) leaves a term \(-m\,x^\rho/\rho\) ([[explicit-formula]]). The further right a zero, the faster its term grows; the Riemann Hypothesis says that none of these terms exceeds the order of \(\sqrt x\).

The same property is also the tool for counting zeros. By the argument principle, for a closed curve \(C\) passing through no zeros or poles, \(\frac1{2\pi i}\oint_CL'/L\,ds\) is the number of zeros minus the number of poles inside \(C\) (with multiplicity). Taking for \(C\) the rectangle in the critical strip below height \(T\), and estimating the integral on its sides with the functional equation and Stirling's formula, gives the zero count \(N(T)\) ([[zero-counting-riemann-von-mangoldt]]). So “the residues are integers” is what lets sums over primes see the zeros, and also what lets the zeros be counted.

Positivity comes from here too. For real \(\sigma>1\), \(-\operatorname{Re}\tfrac{\zeta'}{\zeta}(\sigma+it)=\sum\Lambda(n)n^{-\sigma}\cos(t\log n)\) has non-negative coefficients; by \(3+4\cos\phi+\cos2\phi=2(1+\cos\phi)^2\ge0\), the combination \(-3\tfrac{\zeta'}{\zeta}(\sigma)-4\operatorname{Re}\tfrac{\zeta'}{\zeta}(\sigma+it)-\operatorname{Re}\tfrac{\zeta'}{\zeta}(\sigma+2it)\ge0\). If \(\zeta(1+it)=0\), letting \(\sigma\to1^+\) the left side is at most \((3-4m)/(\sigma-1)+O(1)\) (with \(m\ge1\) the order of the zero; a zero at \(1+2it\) would only make it smaller), which tends to \(-\infty\), a contradiction. This is the classical proof that \(\zeta\) does not vanish on \(\operatorname{Re}s=1\) ([[zeta-nonvanishing-re-one]]).

## Examples

**Checking a coefficient.** \(\zeta(s)\cdot\bigl(-\tfrac{\zeta'}{\zeta}(s)\bigr)=-\zeta'(s)=\sum_n\log n\cdot n^{-s}\). Compare the coefficients of \(12^{-s}\): on the left \(\sum_{d\mid12}\Lambda(d)\cdot1=\log2+\log3+\log2=\log12\), the same as on the right.

**The value at \(s=2\).** \(-\zeta'(2)/\zeta(2)\approx0.569961\). The first terms by hand:
\[
\frac{\log2}{4}+\frac{\log3}{9}+\frac{\log2}{16}+\frac{\log5}{25}+\frac{\log7}{49}+\frac{\log2}{64}+\frac{\log3}{81}\approx0.4672 ;
\]
summing up to \(n\le10^7\) gives \(0.569961\), within about \(10^{-7}\) of \(\zeta'(2)/\zeta(2)\) (the tail is about \(1/10^7\)).

**Near \(s=1\).** The expansion \(-\zeta'/\zeta(s)=\tfrac1{s-1}-\gamma+O(s-1)\) in numbers: at \(s=1.1\) the left side is about \(9.4410\), against \(\tfrac1{0.1}-\gamma\approx9.4228\); at \(s=1.01\) the two are \(99.4247\) and \(99.4228\). The difference shrinks linearly with \(s-1\), as \(O(s-1)\) says. It is this constant \(-\gamma\) that fixes the term \((1+\gamma)x\) subtracted in \(G\).

**The value at \(s=0\).** The functional equation ([[functional-equation-zeta]]) gives \(\zeta'(0)/\zeta(0)=\log2\pi\approx1.8379\). This is the term of the explicit formula from \(s=0\), the source of the “central value” \(\log2\pi\) of \(G(x)\) under RH.

**A toy with a real zero.** The zeros of \(f(s)=1-2^{3/4-s}\) are \(\tfrac34+2\pi ik/\log2\); \(-f'/f(s)=-\sum_{k\ge1}2^{3k/4}\log2\cdot2^{-ks}\) has only negative coefficients, yet it has a pole with residue \(-1\) at the real zero \(\tfrac34\). The page [[windowed-landau-criterion]] uses it to show that what matters is the sign of the residue; for a numerical check see the computations section ([computation](#/computations?at=landau-toy)).

## Role in this problem

- **The Mellin transform of \(G\).** With the weight \((x/n-1)_+\), the coefficients \(\Lambda(n)\) correspond to \(-\zeta'/\zeta\) divided by \(s(s-1)\): \(\int_1^\infty G(x)x^{-s-1}\,dx=-\tfrac{\zeta'}{\zeta}(s)\tfrac1{s(s-1)}-\tfrac1{(s-1)^2}+\tfrac{1+\gamma}{s-1}\). The Laurent expansion above and \(\tfrac1{s(s-1)}=\tfrac1{s-1}-1+O(s-1)\) make it analytic at \(s=1\); at a zero \(\rho\) the residue is \(-m/\bigl(\rho(\rho-1)\bigr)\) ([[mellin-transform-chebyshev]]) {{status:paper}}. For \(\chi\neq1\) one has likewise \(-\tfrac{L'}{L}(s,\chi)\tfrac1{s(s-1)}+\tfrac{L'}{L}(1,\chi)\tfrac1{s-1}\), which uses \(L(1,\chi)\neq0\) ([[l-nonvanishing-re-one]]).
- **The mechanism of the criterion.** The [[windowed-landau-criterion]] only needs to know that the poles are exactly at the zeros, that they are simple, and that the residues at real zeros are positive ([[positive-residue-real-zeros]]). All three follow directly from (2).
- **Auxiliary primes.** Part VIII needs the size of \(L'/L(1,\chi)\). The archive takes from the literature an estimate comparing \(L'/L(1,\chi)\) with \(\sum_\rho1/(1-\rho)\) ([[lit-log-derivative-at-one]], the archive's `GlobalTheory.Mem.An.LogDerOne`), which is one of the hypotheses of the bound from the truncated explicit formula {{status:code-review}}; the main-line paper controls the tail of \(G_\chi\) with a crude bound for \(L'/L(1,\chi)\) ([[tail-and-log-derivative]]) {{status:paper}}.

## Common pitfalls

- **The series only holds for \(\operatorname{Re}s>1\).** In the critical strip \(-L'/L\) is the continuation, not the sum of the series. Mathlib's `LSeries_twist_vonMangoldt_eq` is about the logarithmic derivative of the series `L ↗χ`, which equals `LFunction` only on \(\operatorname{Re}s>1\).
- **The sign of the residue.** \(L'/L\) has residue \(+m\) at a zero, \(-L'/L\) has \(-m\); the pole of \(\zeta\) gives \(-\zeta'/\zeta\) the residue \(+1\). The signs decide the signs of the main term \(x\) and of the zero terms \(-x^\rho/\rho\) in the explicit formula.
- **\(L'/L(1,\chi)\) needs a non-principal \(\chi\).** For a principal character \(L(s,\chi_0)\) has a pole at \(s=1\), so does \(-L'/L\), and one treats it as for \(\zeta\).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): logarithmic derivatives, residues at zeros, \(\zeta'/\zeta(0)=\log2\pi\).
- Mathlib (this site's pinned version): `Mathlib/NumberTheory/LSeries/Dirichlet.lean` (`ArithmeticFunction.LSeries_vonMangoldt_eq_deriv_riemannZeta_div`, `DirichletCharacter.LSeries_twist_vonMangoldt_eq`, `ArithmeticFunction.LSeriesSummable_vonMangoldt`).
- Main-line paper (paper-adriazola-route) §2.1 (the Mellin transforms (2.3)–(2.5) and the expansions at \(s=1\)).
- Archive: `src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/Psi0TruncatedExplicitFormulaStatement.lean` (with `GlobalTheory.Mem.An.LogDerOne` as hypothesis); `src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/LogDerOne.lean`.
