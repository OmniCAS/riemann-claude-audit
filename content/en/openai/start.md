## From one line to all number fields

Start with the [Riemann zeta function](#/c/riemann-zeta-function). For \(\Re s>1\),

\[
\zeta(s)=\sum_{n\ge1}n^{-s}=\prod_{p}(1-p^{-s})^{-1}.
\]

The sum runs over integers and the product over primes. Expanding the geometric series on the right recovers each positive integer exactly once. This is unique factorization. In the open strip \(0<\Re s<1\) the series no longer converges. We discuss zeros of its [analytic continuation](#/c/analytic-continuation).

Replace \(\mathbb Q\) by a [number field](#/c/number-field) \(K\). Elements of its ring of integers can fail to factor uniquely, but every nonzero integral ideal still factors uniquely into prime ideals. The size \(N\mathfrak a=|\mathcal O_K/\mathfrak a|\) of the quotient replaces the positive integer. Thus

\[
\zeta_K(s)=\sum_{\mathfrak a\ne0}(N\mathfrak a)^{-s}
=\prod_{\mathfrak p}(1-(N\mathfrak p)^{-s})^{-1},\qquad\Re s>1.
\]

[Theorem 1.1 of OpenAI family 384](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L91-L122) states that **for every number field**, all zeros of \(\zeta_K\) in the open strip have \(\Re s=1/2\). This is the meaning of ERH in this guide.

**Recovering classical RH takes one specialization.** Each nonzero ideal of \(\mathbb Z\) is \(n\mathbb Z\) for a unique \(n>0\), with norm \(n\). Thus \(\zeta_{\mathbb Q}\) and \(\zeta\) agree in the half-plane of convergence and, by uniqueness of continuation, throughout the strip. Trivial zeros, nonvanishing on the boundary and the pole at \(s=1\) need separate treatment. Follow this step in [the bridge to Mathlib](#/openai/lean).

## Take one Euler factor apart

Let \(K=\mathbb Q(i)\), with ring of integers \(\mathbb Z[i]\). Since \(i^2=-1\) we have \(\mathbb Z[i]/p\mathbb Z[i]\simeq \mathbb F_p[t]/(t^2+1)\). Everything depends on how \(t^2+1\) factors modulo \(p\). Change the prime to see the roots, quotient and local factor.

{{SPLIT}}

For example, \(5=(2+i)(2-i)\) gives two distinct prime ideals of norm 5. The factor occurs twice. By contrast, 3 gives one prime ideal of norm 9. Match the three cases with the nontrivial character \(\chi_{-4}\) modulo 4 to obtain \(\zeta_{\mathbb Q(i)}(s)=\zeta(s)L(s,\chi_{-4})\). Both factors are holomorphic in the open strip. A zero of either survives in the product. See [the passage to Artin functions](#/openai/consequences).

**Why is the converse harder?** Some fields require higher-dimensional representations to describe the splitting of primes. Statements about all Dirichlet characters alone leave a gap here. This is an extra issue when passing from Dirichlet GRH to ERH over number fields.

## How zeros affect prime counts

The logarithmic derivative of the Euler product gives a sum over prime ideal powers. To see the exponent, return to \(K=\mathbb Q\) and put \(\psi(x)=\sum_{p^k\le x}\log p\). Mellin inversion gives the [explicit formula](#/c/explicit-formula). For \(x>1\) away from prime powers,

\[
\psi(x)=x-\lim_{T\to\infty}\sum_{|\Im\rho|\le T}\frac{x^\rho}{\rho}
-\log(2\pi)-\frac12\log(1-x^{-2}).
\]

Count nontrivial zeros with multiplicities, cutting off symmetrically in height. Write \(\rho=\beta+i\gamma\). In \(x^\rho=x^\beta e^{i\gamma\log x}\) the real part controls the amplitude and the imaginary part the frequency. At \(\beta=0.6\) and \(x=10^{20}\) the power alone is 100 times \(\sqrt{x}\). The coefficients and the other zeros still matter. **A large term alone cannot establish a sustained excess of primes.**

Family 384 crosses this gap by extracting a family of sampling intervals that work simultaneously under the contrary hypothesis. The next chapter starts with a three-row matrix, then explains how a prime excess conflicts with a geometric lower bound on a tensor.

## A short refresher

1. For analytic number theory, review the [critical strip](#/c/critical-strip-line), [functional equation](#/c/functional-equation-zeta) and [prime number theorem](#/c/prime-number-theorem). Why does symmetry alone permit pairs off the line?
2. For algebraic number theory, review the [extended hypothesis](#/c/extended-riemann-hypothesis) and recompute the factors for \(3,5\) by hand. See also the [MIT number theory notes](https://math.mit.edu/classes/18.785/2019fa/LectureNotes18.pdf) on Euler products.
3. For the tensor argument start with [grouping and rank](https://atg.lookeng.cn/?lang=en#/read/tensor-basics) and [local and global quantities](https://atg.lookeng.cn/?lang=en#/read/local-basics). At what step may two indices be combined?
