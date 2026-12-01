## Statement

Let \(\operatorname{Re}s=\sigma>1\). Then
\[
\zeta(s)=\prod_p\bigl(1-p^{-s}\bigr)^{-1},
\]
where the product runs over all primes and converges absolutely, that is, \(\sum_p|p^{-s}|<\infty\). In particular \(\zeta(s)\neq0\), and
\[
|\zeta(s)|\ge\frac{\zeta(2\sigma)}{\zeta(\sigma)} .
\]
More generally, if \(f\) is multiplicative and \(\sum_n|f(n)|n^{-\sigma}<\infty\), then \(\sum_nf(n)n^{-s}=\prod_p\bigl(\sum_{k\ge0}f(p^k)p^{-ks}\bigr)\); when \(f\) is completely multiplicative each factor is the sum of a geometric series, \((1-f(p)p^{-s})^{-1}\). For a [[dirichlet-character]] \(\chi\), treated later, this gives \(L(s,\chi)=\prod_p(1-\chi(p)p^{-s})^{-1}\) for \(\operatorname{Re}s>1\). Each factor \((1-p^{-s})^{-1}\) is called the **local factor** (Euler factor) at \(p\).

On \(\operatorname{Re}s>1\) define
\[
\log\zeta(s)=\sum_p\sum_{k\ge1}\frac{p^{-ks}}{k}=-\sum_p\operatorname{Log}\bigl(1-p^{-s}\bigr),
\]
each term taken with the principal value. The double series converges absolutely, and uniformly on \(\operatorname{Re}s\ge1+\delta\), so it is a holomorphic function; its exponential is \(\zeta(s)\), and it is real on the real axis \(s>1\). It is therefore the logarithm of \(\zeta\) on \(\operatorname{Re}s>1\) that is real on the real axis. Differentiating term by term,
\[
-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k\ge1}\frac{\log p}{p^{ks}}=\sum_{n\ge1}\Lambda(n)n^{-s},
\]
where \(\Lambda\) is the [[von-mangoldt-function]]: \(\Lambda(n)=\log p\) if \(n=p^k\), and 0 otherwise.

## Proof

Each factor is a convergent geometric series, \((1-p^{-s})^{-1}=\sum_{k\ge0}p^{-ks}\). For \(P\ge2\), multiply the finitely many such series with \(p\le P\) and expand (absolute convergence allows any rearrangement). By the fundamental theorem of arithmetic every positive integer \(n\) all of whose prime factors are at most \(P\) occurs exactly once, so
\[
\prod_{p\le P}\bigl(1-p^{-s}\bigr)^{-1}=\sum_{n:\ p\mid n\Rightarrow p\le P}n^{-s},
\]
which differs from \(\zeta(s)\) by at most \(\sum_{n>P}n^{-\sigma}\), and this tends to 0 as \(P\to\infty\). Moreover \(\sum_p|p^{-s}|\le\sum_nn^{-\sigma}<\infty\), so the product converges absolutely. The case of a multiplicative function is the same.

An absolutely convergent infinite product whose factors are all non-zero is non-zero. Explicitly,
\[
\Bigl|\frac1{\zeta(s)}\Bigr|=\prod_p\bigl|1-p^{-s}\bigr|\le\prod_p\bigl(1+p^{-\sigma}\bigr)=\prod_p\frac{1-p^{-2\sigma}}{1-p^{-\sigma}}=\frac{\zeta(\sigma)}{\zeta(2\sigma)} .
\]
The case of a character is the same, since \(\chi\) is completely multiplicative and \(|\chi(p)|\le1\).

## Intuition

The Euler product is the analytic form of the fundamental theorem of arithmetic: every positive integer factors uniquely into prime powers, so summing over all integers is the same as summing over each prime independently and multiplying. The factor at \(p\) is the zeta function of the numbers made only of powers of \(p\).

The product also shows directly that there are infinitely many primes. From the series for \(\log\zeta\), as \(\sigma\to1^+\) we have \(\log\zeta(\sigma)=\sum_pp^{-\sigma}+O(1)\), because the terms with \(k\ge2\) add up to at most \(\sum_p\sum_{k\ge2}p^{-k}<1\); and \(\zeta(\sigma)\ge\tfrac1{\sigma-1}\to\infty\), so \(\sum_p1/p\) diverges. This is Euler's argument, and the first form of the principle that the pole of \(\zeta\) at \(s=1\) encodes the density of the primes.

The product converges absolutely exactly for \(\operatorname{Re}s>1\). On the line \(\operatorname{Re}s=1\) (\(s\neq1\)) the partial products still converge to \(\zeta(s)\), but this fact is as deep as the prime number theorem. In \(\tfrac12<\operatorname{Re}s<1\) the partial products do not converge to a non-zero limit: there the logarithm of a partial product is \(\sum_{p\le P}p^{-s}\) plus a convergent part, and \(\sum_pp^{-s}\) diverges. To see the latter, note that \(\sum_pp^{-s}\) is a Dirichlet series, so if it converged at some \(s_0\) it would converge at every real \(\sigma>\operatorname{Re}s_0\), whereas \(\sum_pp^{-\sigma}\) diverges for \(\sigma\le1\). So where the zeros of \(\zeta\) can occur, the product cannot be used to compute \(\zeta\), and the argument "every factor is non-zero" is no longer available.

## Examples

Take \(s=2\). The first partial products are
\[
\prod_{p\le5}\bigl(1-p^{-2}\bigr)^{-1}=\frac43\cdot\frac98\cdot\frac{25}{24}=1.5625,\qquad \prod_{p\le7}\bigl(1-p^{-2}\bigr)^{-1}=1.5625\cdot\frac{49}{48}\approx1.59505 ,
\]
and up to \(p\le100\) the product is about \(1.64195\), while \(\zeta(2)=\pi^2/6\approx1.64493\). The product over \(p\le5\) is exactly the sum of the terms of \(\sum n^{-2}\) with no prime factors other than 2, 3, 5; it misses \(\tfrac1{49}\) and others, which is why the convergence is slow.

For the non-principal character \(\chi_4\) modulo 4, the factor at \(p=2\) is 1, the factor at \(p\equiv1\pmod4\) is \((1-p^{-s})^{-1}\) and the factor at \(p\equiv3\pmod4\) is \((1+p^{-s})^{-1}\). At \(s=2\):
\[
\prod_{p\le7}\bigl(1-\chi_4(p)p^{-2}\bigr)^{-1}=\frac9{10}\cdot\frac{25}{24}\cdot\frac{49}{50}=0.91875 ,
\]
while \(L(2,\chi_4)=1-\tfrac19+\tfrac1{25}-\cdots\approx0.91597\).

\(1/\zeta(2)=\prod_p(1-p^{-2})=6/\pi^2\approx0.60793\) is the density of coprime pairs of integers, in the following precise sense. Since \(\sum_{d\mid m}\mu(d)=[m=1]\),
\[
\#\{(m,n)\in[1,X]^2:\gcd(m,n)=1\}=\sum_{d\le X}\mu(d)\Bigl\lfloor\frac Xd\Bigr\rfloor^2=X^2\sum_{d\le X}\frac{\mu(d)}{d^2}+O(X\log X)=\frac{X^2}{\zeta(2)}+O(X\log X),
\]
where the last step uses \(\sum_d\mu(d)d^{-2}=\prod_p(1-p^{-2})=1/\zeta(2)\) and the tail bound \(\sum_{d>X}d^{-2}\le1/X\). Counting directly: there are 63 such pairs for \(X=10\), 6087 for \(X=100\) and 608383 for \(X=1000\), proportions \(0.63\), \(0.6087\) and \(0.608383\).

The lower bound for \(|\zeta|\) does not depend on the imaginary part: for \(\sigma=2\), \(|\zeta(s)|\ge\zeta(4)/\zeta(2)=\pi^2/15\approx0.658\), for instance also at \(s=2+100i\).

## Role in this problem

That \(\zeta\) does not vanish for \(\operatorname{Re}s>1\) is the trivial part of the problem of the zeros; it comes straight from the convergence of the product. The product still matters in two deeper places. First, the series of \(\log\zeta\) has non-negative coefficients, and the resulting argument with \(3+4\cos t+\cos2t\ge0\) shows that \(\zeta\) does not vanish on \(\operatorname{Re}s=1\) ([[zeta-nonvanishing-re-one]]). Second, the logarithmic derivative \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\) links sums over primes to the zeros ([[log-derivative-l]], [[explicit-formula]]).

The main line uses the local factors in three places. Lemma 4 of the one-sided criterion comes from \(-\frac{L'}{L}(s,\chi)=\sum\chi(n)\Lambda(n)n^{-s}\), the logarithmic derivative of the Euler product ([[one-sided-criterion]]). If a character \(\chi\) modulo \(N\) is induced by a primitive character \(\psi\), comparing the two Euler products on \(\operatorname{Re}s>1\) gives \(L(s,\chi)=L(s,\psi)\prod_{p\mid N}\bigl(1-\psi(p)p^{-s}\bigr)\), which extends to the whole plane by continuation ([[endgame-reduction]], Lemma 4). These factors do not vanish for \(\operatorname{Re}s\ne0\) (Lemma 3 there), so zeros in \(0<\operatorname{Re}s<1\) pass back and forth between \(\chi\) and \(\psi\): the last step of the derivation uses this to extend the critical-line statement to imprimitive characters, and [[choice-of-d]] uses it to move a zero of a twist to the primitive character that induces it.

## Sources

- Davenport 2000: the Euler products of \(\zeta\) and \(L(s,\chi)\); Euler's argument for the infinitude of primes.
- Titchmarsh 1986: the Euler product and non-vanishing for \(\operatorname{Re}s>1\).
- Montgomery–Vaughan 2007: Euler products of multiplicative functions; abscissae of convergence of Dirichlet series.
- Hardy–Wright 2008 (G. H. Hardy, E. M. Wright, *An Introduction to the Theory of Numbers*, 6th ed.): the density \(6/\pi^2\) of coprime pairs.
- Liu, *The Rhythm of Primes*, Lemma B.16 (p. 463).
- Lean, commit `72fead10`: `New.prod_euler_factor_ne_zero` (`Lib/Analytic/ZeroSymmetry.lean`); Mathlib's `DirichletCharacter.LFunction_changeLevel`.
- The number of coprime pairs and the values of partial products: computed directly in Python.
