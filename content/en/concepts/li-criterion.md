## Statement

Let \(\xi(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)\) be the [[completed-zeta|completed entire function]]. Since \(\xi(1)=1/2\), there is a holomorphic logarithm near \(z=0\). Define the real coefficients \(\lambda_n\) by
\[
\log\bigl(2\xi(1/(1-z))\bigr)=\sum_{n\ge1}\frac{\lambda_n}{n}z^n,
\]
taking the logarithm to be zero at \(z=0\). The coefficients have the zero formula
\[
\lambda_n=\lim_{T\to\infty}\sum_{|\operatorname{Im}\rho|\le T}
 \left[1-\left(1-\frac1\rho\right)^n\right],
\]
where zeros are counted with multiplicity. The [[riemann-hypothesis|Riemann Hypothesis]] holds if and only if \(\lambda_n\ge0\) for every integer \(n\ge1\).

## Proof

In the entire-function product for \(\xi\), pair \(\rho\) with \(1-\rho\) and normalize at \(s=0\). The resulting product for \(2\xi(s)\) has factors \((1-s/\rho)(1-s/(1-\rho))\). This is the product for an even entire function centered at \(1/2\). Its order is \(1\), so the exponent in any remaining exponential factor is at most linear. Evenness removes the linear term, and the normalization fixes the constant. Each paired factor differs from \(1\) by \(O(|\rho|^{-2})\) on compact subsets, and zero counting guarantees summability. The [[functional-equation-zeta|functional equation]] allows \(s=1/(1-z)\) to be replaced by \(-z/(1-z)\) in the product. The individual factor belonging to \(\rho\) becomes
\[
\frac{1-z(1-1/\rho)}{1-z}.
\]
Taking logarithms of paired factors, expanding near the origin, and comparing coefficients gives the zero formula. The order of summation matters. An individual term has leading term proportional to the reciprocal zero, so taking absolute values term by term would discard the cancellation. Symmetric height truncation keeps each pair together and gives the same limit.

Write \(w_\rho=1-1/\rho\). When \(\operatorname{Re}\rho=1/2\), the distances \(|\rho-1|\) and \(|\rho|\) are equal, so \(|w_\rho|=1\). A conjugate pair contributes \(2(1-\operatorname{Re}w_\rho^n)\ge0\) to \(\lambda_n\). Summing over the pairs proves nonnegativity.

Conversely, if there is a zero off the critical line, symmetry gives one with \(\operatorname{Re}\rho>1/2\). Then \(|w_\rho|<1\), and \(\xi(1/(1-z))\) vanishes at \(z=w_\rho\). The logarithmic power series has radius of convergence \(R<1\). A power series with nonnegative coefficients must have a singularity at the positive real point \(R\). Yet for real \(0\le z<1\) one has \(1/(1-z)\ge1\) and \(\xi(1/(1-z))>0\), including at \(z=0\) by continuation. The real branch of the logarithm along this segment extends holomorphically across \(R\), contradicting nonnegativity of all the coefficients.

The power-series fact used here has a short proof. Let \(A(z)=\sum_{j\ge0}a_jz^j\) with \(a_j\ge0\) and radius \(R\). If \(A\) were analytic across \(R\), take real \(x\) tending to \(R\) from the left. For each \(k\), the differentiated series has nonnegative terms, and their sum tends to the finite value \(A^{(k)}(R)\). In the Taylor expansion at \(R\), choose \(h>0\) sufficiently small. Nonnegativity lets us interchange the sum over Taylor orders and the sum over the original indices. The binomial theorem yields
\[
\sum_{k\ge0}\frac{A^{(k)}(R)}{k!}h^k
 =\sum_{j\ge0}a_j(R+h)^j.
\]
The left side converges, but \(R+h\) is beyond the original radius.

## Examples

The first coefficient is \(\lambda_1=\xi'(1)/\xi(1)\). Using \((s-1)\zeta(s)=1+\gamma(s-1)+O((s-1)^2)\) and \(\Gamma'(1/2)/\Gamma(1/2)=-\gamma-2\log2\), take the logarithmic derivative factor by factor to obtain
\[
\lambda_1=1-\frac{\log\pi}{2}
 +\frac{-\gamma-2\log2}{2}+\gamma
 =1+\frac{\gamma}{2}-\frac{\log(4\pi)}2\approx0.023096.
\]
Here \(\gamma\) is the constant from the preceding section. The zero formula gives a check on the scale. A pair \(1/2\pm it\) contributes \(1/(1/4+t^2)\) to \(\lambda_1\). For the first pair at heights about \(\pm14.1347\), this is approximately \(0.00500\). The derivative calculation gives the total over all zeros. Positivity of a finite set of coefficients constrains those coefficients alone. The converse uses nonnegativity throughout the power series.

## Role in this problem

The divisor-sum criterion uses the multiplicative structure of the integers. Here the coefficients record powers of the zeros after a fractional linear transformation. The critical line maps to the unit circle, allowing the real parts to be estimated in pairs. A zero to the right maps into the open unit disk, and the resulting logarithmic singularity decreases the radius below one. This is how the signs of the full coefficient sequence can detect a single zero. The later [[weil-positivity-criterion|test-function criterion]] also uses conjugate pairing, with a continuously varying family of tests. [the proof route](#/book/part-statement) addresses the same zero-location problem through the [[windowed-landau-criterion|window criterion for prime sums]].

## Sources

- Li 1997, *The positivity of a sequence of numbers and the Riemann hypothesis*, for the coefficient formula and criterion.
- Edwards 1974 and Titchmarsh 1986 for the entire-function product and zero symmetries.
- Flajolet and Sedgewick 2009 for Pringsheim's theorem on power series with nonnegative coefficients.
