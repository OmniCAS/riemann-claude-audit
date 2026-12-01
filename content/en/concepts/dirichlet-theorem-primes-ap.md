## Statement

Over the rational field, one can ask a question prior to estimating any error term. Let \(q\) be a positive integer and \(a\) an integer with \(\gcd(a,q)=1\). The progression \(a\bmod q\) contains infinitely many primes. More precisely, as the real variable \(\sigma\) tends to \(1\) from the right,
\[
\sum_{p\equiv a\bmod q}p^{-\sigma}
=\frac{1}{\varphi(q)}\log\frac1{\sigma-1}+O_q(1).
\]
Here \(\varphi(q)\) is the number of invertible classes. If instead \(\gcd(a,q)=d>1\), every integer in the progression is divisible by \(d\), and \(d\) itself is the only possible prime in the class.

## Proof

For each character modulo \(q\) and \(\sigma>1\), take the logarithm defined by expanding the logarithms of the local factors as power series. This gives the absolutely convergent expression
\[
\log L(\sigma,\chi)=\sum_p\chi(p)p^{-\sigma}
+\sum_p\sum_{m\ge2}\frac{\chi(p)^m}{mp^{m\sigma}}.
\]
The second sum stays bounded as \(\sigma\) decreases to \(1\), since the inner sum is at most \(p^{-2}/(1-p^{-1})\) in absolute value. Only the sum over primes can account for a divergence.

For the principal character \(\chi_0\), the Euler product differs from that of \(\zeta\) by finitely many factors that are nonzero at \(1\). The simple pole thus contributes \(\log(1/(\sigma-1))\), with a bounded remainder. For a non-principal character, \(L\) is holomorphic near \(1\) and by [[l-nonvanishing-re-one|non-vanishing at \(1\)]] has \(L(1,\chi)\ne0\). It admits an analytic logarithm near \(1\). On the real interval the logarithm from the Euler product differs from it by a fixed integer multiple of \(2\pi i\), so it also stays bounded.

Multiply each logarithm by \(\overline{\chi(a)}\), sum and divide by \(\varphi(q)\). By [[character-orthogonality|character orthogonality]], the resulting weight on a prime \(p\) is the indicator of \(p\equiv a\bmod q\). The principal character takes the value \(1\) on \(a\) and contributes the stated main term. A sum over finitely many primes would stay bounded as \(\sigma\) tends to \(1\), whereas the main term diverges.

The required non-vanishing at the real point can also be proved directly. A zero of a complex-valued character at \(1\) would be accompanied by a zero of its conjugate. The product of all the functions modulo \(q\) has just one pole available to cancel those zeros, so the product would tend to zero. But for real \(\sigma>1\), expanding the logarithm of the product over prime powers and summing over characters gives nonnegative terms by orthogonality. The product is therefore at least \(1\). For a real non-principal \(\chi\), the coefficients of \(\zeta(s)L(s,\chi)\) are nonnegative and at least \(1\) at the squares. If \(L(1,\chi)=0\), the product would be entire, although the series diverges at \(s=\tfrac12\). A Dirichlet series with nonnegative coefficients has a singularity at its finite abscissa of convergence, a contradiction.

## Examples

The non-principal character \(\chi\) modulo \(4\) takes the values \(1,-1\) on the classes \(1,3\), respectively. Its value at \(1\) is
\[
L(1,\chi)=\sum_{j\ge0}\frac{(-1)^j}{2j+1}=\int_0^1\frac{dt}{1+t^2}=\frac\pi4.
\]
Integrate a finite geometric sum first. If \(j\) is the index of its last term, the error is at most \(1/(2j+3)\). The difference of the prime sums for the two classes therefore stays bounded as \(\sigma\) approaches \(1\), while their sum is \(\log(1/(\sigma-1))+O(1)\). Adding and subtracting gives the same divergent main term with coefficient \(\tfrac12\) in each class.

This shows that the principal character alone accounts for the divergent main term. The other character supplies the bounded correction distinguishing the two classes.

## Role in this problem

The theorem connects non-vanishing at one point with prime distribution, using only a real variable approaching \(1\) and weights given by inverse powers of primes; counting with a cut-off instead leads to the [[pnt-arithmetic-progressions|prime number theorem in progressions]]. The main line uses it once, in the form proved here, as the divergence of \(\sum_{p\equiv a\bmod q}\log p/p\): in the [[choice-of-d]] the bad primes are too rare for this sum to diverge over them, so not every prime of the class is bad (Theorem 1 there).

## Sources

Davenport 2000 and Montgomery–Vaughan 2007. For the orthogonality and Euler product argument, see also Apostol 1976 (*Introduction to Analytic Number Theory*). Lean, commit `72fead10`: Mathlib's `ArithmeticFunction.vonMangoldt.not_summable_residueClass_prime_div`, used in `New.exists_entireL_quadTwist_ne_zero` (`Lib/Analytic/QuadraticTwist.lean`).
