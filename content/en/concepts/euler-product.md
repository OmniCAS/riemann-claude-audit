## Statement

**Theorem.** For \(\operatorname{Re}s>1\),
\[
\zeta(s)=\prod_p\bigl(1-p^{-s}\bigr)^{-1},
\]
the product running over all primes and converging absolutely. More generally, for every Dirichlet character \(\chi\) modulo \(N\), \(L(s,\chi)=\prod_p(1-\chi(p)p^{-s})^{-1}\) for \(\operatorname{Re}s>1\). Consequences:

1. \(\zeta(s)\neq0\) and \(L(s,\chi)\neq0\) for \(\operatorname{Re}s>1\); more precisely \(|\zeta(s)|\ge\zeta(2\sigma)/\zeta(\sigma)\) with \(\sigma=\operatorname{Re}s\).
2. \(\log\zeta(s)=\sum_p\sum_{k\ge1}\dfrac{p^{-ks}}{k}\), and termwise differentiation gives \(-\dfrac{\zeta'(s)}{\zeta(s)}=\sum_{n\ge1}\Lambda(n)n^{-s}\) ([[log-derivative-l]]).
3. When two Euler products differ at finitely many primes only, the functions differ by finitely many Euler factors; for imprimitive characters see [[l-function-imprimitive-factors]].

More generally, if \(f\) is multiplicative and \(\sum|f(n)|n^{-\sigma}<\infty\), then \(\sum_nf(n)n^{-s}=\prod_p\bigl(\sum_{k\ge0}f(p^k)p^{-ks}\bigr)\); when \(f\) is completely multiplicative each local factor is the geometric series \((1-f(p)p^{-s})^{-1}\).

**Proof.** Let \(\sigma=\operatorname{Re}s>1\). Each factor is a convergent geometric series \((1-p^{-s})^{-1}=\sum_{k\ge0}p^{-ks}\). For \(P\ge2\), multiply the finitely many such series with \(p\le P\) and expand (absolute convergence allows any rearrangement); by unique factorisation, every \(n\) all of whose prime factors are at most \(P\) occurs exactly once:
\[
\prod_{p\le P}\bigl(1-p^{-s}\bigr)^{-1}=\sum_{n:\ p\mid n\Rightarrow p\le P}n^{-s}.
\]
So the difference from \(\zeta(s)\) is at most \(\sum_{n>P}n^{-\sigma}\to0\). The product converges absolutely because \(\sum_p|p^{-s}|\le\sum_n n^{-\sigma}<\infty\).

Non-vanishing: an absolutely convergent infinite product with non-zero factors is non-zero. Concretely,
\[
\Bigl|\frac1{\zeta(s)}\Bigr|=\prod_p|1-p^{-s}|\le\prod_p\bigl(1+p^{-\sigma}\bigr)=\frac{\zeta(\sigma)}{\zeta(2\sigma)} ,
\]
using \(1+x=(1-x^2)/(1-x)\) in the last step. The case of characters is identical: \(\chi\) is completely multiplicative and \(|\chi(p)|\le1\).

## Intuition

The Euler product is the analytic form of unique factorisation: every integer factors uniquely into prime powers, so summing over all integers is the same as summing over each prime independently and multiplying. The primes are built into \(\zeta\) "one at a time": the factor \((1-p^{-s})^{-1}\) is the zeta function of the numbers made only of powers of \(p\), the local factor.

Non-vanishing comes from convergence: on \(\operatorname{Re}s>1\) the product converges and no factor vanishes. In the critical strip the product does not converge and this reason disappears; \(\zeta\) does have zeros there, and where they are is exactly the question of RH.

The product also shows directly that there are many primes. By consequence 2, \(\log\zeta(\sigma)=\sum_pp^{-\sigma}+O(1)\) as \(\sigma\to1^+\) (the terms with \(k\ge2\) have a bounded sum), while \(\zeta(\sigma)\sim\tfrac1{\sigma-1}\to\infty\); so \(\sum_p1/p\) diverges and there are infinitely many primes. This is Euler's argument, and the first form of "the pole of \(\zeta\) at \(s=1\) encodes the density of the primes".

## Examples

**Partial products at \(s=2\).**
\[
\prod_{p\le5}\bigl(1-p^{-2}\bigr)^{-1}=\frac43\cdot\frac98\cdot\frac{25}{24}=\frac{900}{576}=1.5625,\qquad \times\frac{49}{48}\ \Rightarrow\ 1.59505 ,
\]
while \(\zeta(2)=\pi^2/6\approx1.64493\). The product over \(p\le5\) is exactly the sum of the terms of \(\sum n^{-2}\) with prime factors among 2, 3, 5 only: \(1+\tfrac14+\tfrac19+\tfrac1{16}+\tfrac1{25}+\tfrac1{36}+\cdots\); terms such as \(\tfrac1{49}\) are missing, so convergence is slow.

**Local factors of a character.** For the character \(\chi_4\) modulo 4, the factor at \(p=2\) is 1, the factor at \(p\equiv1\pmod4\) is \((1-p^{-s})^{-1}\), and the factor at \(p\equiv3\pmod4\) is \((1+p^{-s})^{-1}\). At \(s=2\):
\[
\prod_{p\le7}\bigl(1-\chi_4(p)p^{-2}\bigr)^{-1}=\frac9{10}\cdot\frac{25}{24}\cdot\frac{49}{50}=0.91875 ,
\]
while \(L(2,\chi_4)=1-\tfrac19+\tfrac1{25}-\cdots\approx0.91597\).

**The probability of coprimality.** \(1/\zeta(2)=\prod_p(1-p^{-2})=6/\pi^2\approx0.6079\): the "probability" that two integers are both divisible by \(p\) is \(p^{-2}\), and multiplying the probabilities of not both being divisible by each \(p\) gives the probability of being coprime.

**The lower bound.** For \(s=2+100i\): \(|\zeta(s)|\ge\zeta(4)/\zeta(2)=(\pi^4/90)/(\pi^2/6)=\pi^2/15\approx0.658\). However large the imaginary part, \(|\zeta|\) is at least this number on \(\sigma=2\).

**Coefficients of the logarithmic derivative.** Differentiating \(\log\zeta(s)=\sum_{p,k}p^{-ks}/k\), the coefficient at \(n=p^k\) is \(\tfrac1k\cdot k\log p=\log p=\Lambda(p^k)\): this is how the von Mangoldt function appears ([[von-mangoldt-function]]).

## Role in this problem

- **Half of (M2).** Non-vanishing on \(\operatorname{Re}s>1\) is part of the [[standard-facts-m1-m10|standard facts used in the endgame]]; Mathlib derives `riemannZeta_ne_zero_of_one_lt_re` from the Euler product {{status:mathlib}}.
- **Euler factors.** An imprimitive character and the primitive character inducing it differ by \(\prod_{p\mid N}(1-\chi^*(p)p^{-s})\), and these factors do not vanish on \(\operatorname{Re}s>0\) ([[euler-factor-nonvanishing]]). The endgame certified by this site uses Mathlib's `LFunction_changeLevel` and `RHAudit.factor_ne_zero` to move a zero in the critical strip to the primitive character {{status:certified}}.
- **Prime sums and zeros.** Consequence 2, \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\), is the starting point for the Mellin transform of the smoothed Chebyshev functions of Part I ([[mellin-transform-chebyshev]]); through it zeros become poles and enter the [[windowed-landau-criterion|windowed Landau criterion]] {{status:paper}}.
- **Non-vanishing on \(\operatorname{Re}s=1\).** The product does not converge there, but positivity of the logarithm of the Euler product at \(\sigma>1\) still gives non-vanishing ([[zeta-nonvanishing-re-one]]).

## Common pitfalls

- **The product does not converge for \(\operatorname{Re}s\le1\).** Writing \(\zeta(s)=\prod_p(1-p^{-s})^{-1}\) in the critical strip is meaningless; \(\zeta\) there is the continuation.
- **"No zeros on \(\operatorname{Re}s>1\)" is the trivial part.** It follows directly from convergence; the hard zero-free regions are in \(\operatorname{Re}s\le1\).
- **Mathlib's product is unconditional.** `riemannZeta_eulerProduct_hasProd` uses `HasProd`, convergence along the net of finite sets of primes; `riemannZeta_eulerProduct` gives in addition the limit of the products truncated at \(p<n\).
- **The branch of \(\log\zeta\).** The \(\log\zeta(s)\) of consequence 2 means \(\sum_p-\log(1-p^{-s})\) (principal value in each term), which converges on \(\operatorname{Re}s>1\) and gives a logarithm of \(\zeta\); Mathlib's `riemannZeta_eulerProduct_exp_log` is exactly \(\exp\bigl(\sum_p-\log(1-p^{-s})\bigr)=\zeta(s)\), and the 3–4–1 proof takes real parts from there.
- **The extra factors of imprimitive characters.** They have zeros on the imaginary axis \(\operatorname{Re}s=0\), but none in the critical strip ([[dirichlet-l-function]]).

## Sources

- Davenport 2000 (*Multiplicative Number Theory*): Euler products of \(\zeta\) and \(L(s,\chi)\).
- Titchmarsh 1986: the Euler product and non-vanishing on \(\operatorname{Re}s>1\).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean` (`riemannZeta_eulerProduct_hasProd`, `riemannZeta_eulerProduct_tprod`, `riemannZeta_eulerProduct`, `DirichletCharacter.LSeries_eulerProduct_hasProd`, `riemannZeta_eulerProduct_exp_log`); `Mathlib/NumberTheory/LSeries/Dirichlet.lean` (`riemannZeta_ne_zero_of_one_lt_re`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction_changeLevel`).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.factor_ne_zero`, `RHAudit.prim_zero`).
