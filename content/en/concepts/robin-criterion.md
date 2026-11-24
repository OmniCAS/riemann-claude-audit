## Statement

An equivalent criterion can be stated using the divisors of integers. Write \(\sigma(n)=\sum_{d\mid n}d\), summing over the positive divisors, and let \(\gamma=\lim_{m\to\infty}(\sum_{j=1}^m1/j-\log m)\). The [[riemann-hypothesis|Riemann Hypothesis]] holds if and only if every integer \(n>5040\) satisfies
\[
\sigma(n)<e^\gamma n\log\log n.
\]
The inequality is strict, and \(5040\) itself violates it.

For \(n=\prod_p p^{a_p}\), grouping the divisors by prime factor gives
\[
\frac{\sigma(n)}n=\prod_{p\mid n}\frac{1-p^{-a_p-1}}{1-p^{-1}}.
\]
Including a small prime can increase this product considerably. For a fixed prime the gain from increasing its exponent by one gradually decreases. The criterion concerns how large the product can become among integers of comparable size.

The same criterion has a form without a threshold. Let \(H_n=\sum_{j=1}^n1/j\) be the harmonic numbers. The Riemann Hypothesis holds if and only if every integer \(n\ge1\) satisfies
\[
\sigma(n)\le H_n+e^{H_n}\log H_n ,
\]
with equality only for \(n=1\). This is Lagarias's form; \(\gamma\) does not appear in it, and there are no exceptional \(n\).

## Proof

For \(\eta>0\), first maximize \(\sigma(n)/n^{1+\eta}\) over the positive integers. The maximization separates over the primes. Increasing the exponent of \(p\) from \(a-1\) to \(a\) multiplies the local factor by
\[
p^{-\eta}\frac{1-p^{-a-1}}{1-p^{-a}}.
\]
The ratio decreases with \(a\) and is already below \(1\) at the first step for sufficiently large \(p\). Only finitely many primes enter. Varying \(\eta\) gives a sequence of integers on the upper envelope of the divisor sum.

To see why these integers suffice, set \(u=\log n\) and \(v=\log(\sigma(n)/n)\). Two maximizers for the same \(\eta\) lie on a supporting line of slope \(\eta\), with every other point on or below that line. Between successive envelope vertices, \(v\) is bounded by the linear interpolation of its endpoint values. The criterion's logarithmic boundary \(\gamma+\log\log u\) is strictly concave for \(u>1\). If the endpoint values lie below the boundary, so do the intermediate points.

The full proof estimates \(v-\gamma-\log\log u\) at the envelope points using prime products. Under the Riemann Hypothesis, the explicit formula bounds the remainder closely enough to make this difference strictly negative at large endpoints. Checking the finite initial range gives the stated threshold. In the other direction, a zero off the critical line gives an oscillation estimate for the prime-product error that produces infinitely many violations. This direction requires an estimate with a sign. The identity \(\limsup_{n\to\infty}\sigma(n)/(n\log\log n)=e^\gamma\) alone leaves open the side from which the ratios approach the limit superior.

The local factors also explain the normalization by \(\log\log n\). If all primes up to \(y\) are included with sufficiently large exponents, each local factor is close to \((1-p^{-1})^{-1}\), and the product of these limiting factors is asymptotic to \(e^\gamma\log y\). For example, if \(n\) is the least common multiple of the integers up to \(y\), then \(\log n=\psi(y)\sim y\), so \(\log y\sim\log\log n\). This gives the scale. The strict inequality also depends on the loss from finite exponents and on the error in the prime product. Increasing the exponents reduces that loss but enlarges the integer, which also changes the normalization.

The equivalence of the two forms has two directions. From Robin to Lagarias: \(H_n-\log n\) decreases to \(\gamma\), so \(H_n>\log n+\gamma\), hence \(e^{H_n}>e^\gamma n\) and \(\log H_n>\log\log n\). For \(n\ge2\), if \(\log\log n\le0\) the right side \(e^\gamma n\log\log n\) is not positive; otherwise both factors are positive and smaller. In all cases \(e^{H_n}\log H_n>e^\gamma n\log\log n\) for every \(n\ge2\), so Robin's inequality for \(n>5040\) implies Lagarias's for these \(n\), and the cases \(n\le5040\) are checked one by one.

Conversely, the expansion \(H_n=\log n+\gamma+\frac1{2n}+O(n^{-2})\) gives
\[
e^{H_n}\log H_n=e^\gamma n\log\log n+\frac{\gamma e^\gamma n}{\log n}+O\Bigl(\frac n{\log^2n}\Bigr),
\]
so for large \(n\) the right side of Lagarias's inequality exceeds Robin's only by a term of order \(n/\log n\). If the Riemann Hypothesis fails, the oscillation estimate mentioned above gives infinitely many \(n\) for which \(\sigma(n)\) exceeds \(e^\gamma n\log\log n\) by at least \(n\log\log n\) times a power of \(\log n\) with exponent greater than \(-\tfrac12\); this outweighs the extra term, and Lagarias's inequality fails at these \(n\).

## Examples

Factoring \(5040=2^4\cdot3^2\cdot5\cdot7\) gives
\[
\sigma(5040)=31\cdot13\cdot6\cdot8=19344.
\]
Thus \(\sigma(5040)/5040=403/105\approx3.8381\), whereas \(e^\gamma\log\log5040\approx3.8169\). The endpoint violates the bound. The next integer is \(5041=71^2\). Its divisor sum is \(1+71+5041=5113\), so \(\sigma(5041)/5041\approx1.0143\), well below the bound of about \(3.8169\). An increase of \(1\) in the integer completely changes its prime factorization.

Lagarias's form holds at \(n=5040\): \(H_{5040}\approx9.1025\), and the right side is about \(19836.3\), larger than \(\sigma(5040)=19344\). Measured in units of \(n\), the margin is smallest at \(n=12\) (among \(n\le10^5\)): \(\sigma(12)=28\), \(H_{12}=\tfrac{86021}{27720}\approx3.1032\), the right side is about \(28.3218\), and the margin \(0.32\) is about \(2.7\%\) of \(n\). The absolute margin is smallest at \(n=2\): \(\sigma(2)=3\) against about \(3.3172\).

## Role in this problem

The divisor-sum criterion gives a pointwise inequality on integers with the full logical strength of the Riemann Hypothesis. The next section obtains a different sequence of discrete inequalities directly from the zeros of the completed function. The analytic entry point of [the proof route](#/book/part-statement) is the [[mellin-transform-chebyshev|integral transform of smoothed prime sums]]. Both that transform and the divisor-sum criterion connect prime distribution to zeros.

Both inequalities involve only divisor sums of integers and not the definition of \(\zeta\), so they can be used to test a formal statement about the Riemann Hypothesis from another side; such a test applied to the proof route is described in [[robin-corollary]].

## Sources

- Robin 1984, *Grandes valeurs de la fonction somme des diviseurs et hypothèse de Riemann*, for the strict inequality, threshold, and proof in both directions.
- Gronwall 1913 for the limit superior of the normalized divisor sum. Montgomery and Vaughan 2007 for the prime-product asymptotic.
- Alaoglu and Erdős 1944 for the multiplicative structure of maximizers.
- Lagarias 2002, *An elementary problem equivalent to the Riemann hypothesis*, Amer. Math. Monthly 109 (the form with harmonic numbers).
