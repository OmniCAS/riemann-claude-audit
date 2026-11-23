## Statement

The preceding two sections constrain the exceptional zero itself. If it exists, it also affects other zeros in the opposite direction, a phenomenon called **zero repulsion**. Let \(\chi_E\) be a primitive real non-principal character of conductor \(q_E\) with a real zero \(\beta_E\) near \(1\). Take any primitive character of conductor \(q\), including the case of modulus \(1\). For a non-trivial zero \(\rho=\beta+i\gamma\) other than the designated exceptional zero, put
\[
\mathcal L=\log\!\bigl(q_Eq(|\gamma|+2)\bigr),\qquad\delta=1-\beta_E.
\]
There are effective absolute constants \(c_1,c_2>0\) such that when \(\delta\mathcal L<c_1\),
\[
1-\beta\ \ge\
c_2\min\!\left\{1,\frac{\log(c_1/(\delta\mathcal L))}{\mathcal L}\right\}.
\]
This form is informative when the logarithm is positive. With conductors and height bounded, the closer the exceptional zero is to \(1\), the wider the region excluded for the other zeros.

## Proof

The proof again uses positivity of Euler products, this time with higher logarithmic derivatives. Set \(F(s)=\zeta(s)L(s,\chi_E)\) and add the real part of the negative logarithmic derivative twisted by \(\chi(n)n^{-i\gamma}\) to the untwisted series. The coefficients are
\[
\Lambda(n)(1+\chi_E(n))(1+\operatorname{Re}(\chi(n)n^{-i\gamma}))\ge0.
\]
Taking higher derivatives with alternating signs at a real \(\sigma>1\) multiplies the coefficients by \((\log n)^k\), preserving positivity. In the expansion by zeros, the pole and the exceptional zero now nearly cancel. For example, on the real axis and for \(m\ge1\),
\[
0\le(\sigma-1)^{-m}-(\sigma-\beta_E)^{-m}
\le m\delta(\sigma-1)^{-m-1}.
\]
The zero being estimated contributes \((\sigma-\beta)^{-m}\) after the shift by \(i\gamma\).

The rest of the long proof controls possible cancellation among complex zero contributions. A power-sum lower bound over a range of consecutive exponents selects one exponent for which a zero far to the right leaves a detectable positive real part. The local zero count is controlled by \(\mathcal L\). Comparing that contribution with the small difference involving \(\delta\), then taking logarithms, gives the bound in the statement. The first logarithmic derivative suffices for uniqueness, while higher derivatives give the dependence of the repulsion on the gap.

The functions in this expansion matter. The twisted series is the sum of negative logarithmic derivatives for \(\chi\) and \(\chi_E\chi\), evaluated at \(\sigma+i\gamma\). If one of these characters is principal, the shifted pole has a corresponding shifted exceptional zero. Integrating along the real direction bounds their difference with the same factor \(\delta\). Any repeated copies of the exceptional zero are removed from the power sum. This pairing accounts for the appearance of \(\delta\) multiplied by the logarithmic conductor scale in the final estimate.

## Examples

Take hypothetical data with \(\mathcal L=100\) and \(\delta=c_1\,10^{-4}\). Then \(\delta\mathcal L=c_1/100\), so the logarithmic scale in the bound is \(\log100/100\approx0.04605\). Reducing \(\delta\) by a further factor of one hundred makes this \(\log10000/100\approx0.09210\). The ordinary classical scale is \(1/\mathcal L=0.01\). These quantities carry different theorem constants and illustrate how the improvement depends on the exceptional gap.

The example keeps the logarithmic conductor scale fixed. Increasing the height increases the denominator and decreases the logarithm in the numerator. The improvement is therefore most useful within a prescribed finite height range.

## Role in this problem

Zero repulsion allows effective estimates for primes even in the exceptional case. The explicit formula singles out the exceptional term, and the wider zero-free region reduces the other terms. [[linnik-theorem|The least-prime theorem]] compares those two contributions. The related steps in the [part on host fields and auxiliary primes](#/book/part-host) of the proof route use [[exceptional-zero-landau-page|uniqueness across moduli]] to isolate a candidate and [[twists-zero-free-boxes|zero-density selection]] to obtain boxes of fixed width for the chosen twists.

## Sources

Deuring 1933. Heilbronn 1934. Linnik 1944. For effective quantitative forms and the power-sum argument, see Iwaniec–Kowalski 2004 and Montgomery–Vaughan 2007.
