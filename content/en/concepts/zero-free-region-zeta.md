## Statement

There is an absolute constant \(c>0\) such that the [[riemann-zeta-function|Riemann zeta function]] has no zeros in
\[
|t|\ge3,\qquad
\sigma\ge1-\frac{c}{(\log |t|)^{2/3}(\log\log |t|)^{1/3}},
\qquad s=\sigma+it.
\]
An earlier result gives a zero-free region with denominator \(\log |t|\). Both statements are unconditional. Nonvanishing on the remainder of the line \(\operatorname{Re}s=1\) is also known, with a pole at \(s=1\). The width of a region at a given height is measured leftward from \(\operatorname{Re}s=1\).

## Proof

The classical argument begins with \(3+4\cos v+\cos(2v)=2(1+\cos v)^2\ge0\). The logarithmic derivative of the [[euler-product|Euler product]] yields, for \(\sigma>1\),
\[
0\le-\operatorname{Re}\left(
 3\frac{\zeta'}{\zeta}(\sigma)
 +4\frac{\zeta'}{\zeta}(\sigma+it)
 +\frac{\zeta'}{\zeta}(\sigma+2it)\right).
\]
Indeed, each prime power has a nonnegative weight multiplying the trigonometric polynomial at \(v=t\log n\).

Suppose \(\beta+it\) is a zero with \(|t|\ge3\). Apply the product for the [[completed-zeta|completed function]] to the logarithmic derivatives. At \(\sigma+it\), retain the term \(-1/(\sigma-\beta)\) from the chosen zero. The other zero terms in the real part of the negative logarithmic derivative are nonpositive and can be dropped. At \(\sigma+2it\) one can drop them all. The pole at \(s=1\) and the estimates for the gamma factor give
\[
\frac4{\sigma-\beta}\le\frac3{\sigma-1}+C\log |t|,
\qquad 1<\sigma\le2.
\]
Set \(\sigma-1=d/\log|t|\) for a sufficiently small \(d>0\). If \(1-\beta\le(\sigma-1)/10\), the left side minus the first term on the right is at least \(7/(11(\sigma-1))\), a contradiction. At any fixed \(t\ne0\), the analogous logarithmic derivative inequality also rules out \(\beta=1\) by taking \(\sigma\downarrow1\).

The wider region uses a sharper growth estimate in the strip. Bounds for short exponential sums give \(|\zeta(\sigma+it)|\ll |t|^{C(1-\sigma)^{3/2}}(\log|t|)^{2/3}\) for \(1/2\le\sigma\le1\) and \(|t|\ge3\). A local expansion at radius comparable to \(r=(\log\log |t|/\log |t|)^{2/3}\) then has logarithmic growth \(O(\log\log |t|)\). The local logarithmic derivative estimate bounds the error on the scale \((\log\log |t|)/r\). The trigonometric inequality again excludes zeros near the right edge. This error scale gives the denominator in the wider region.

To use the region in a prime error estimate, truncate the explicit formula at \(T\). If all zeros up to \(T\) have \(\operatorname{Re}\rho\le1-\eta(T)\), the absolute value of the truncated sum is \(O(x^{1-\eta(T)}\log^2 T)\). Nonvanishing on the boundary and compactness handle the zeros of bounded height. The truncation error decreases as \(T\) grows. With the wider region, taking \(\log T\) on the scale \((\log x)^{3/5}(\log\log x)^{-1/5}\) makes \(\eta(T)\log x\) comparable to \(\log T\). This explains the exponential scale in the resulting unconditional error bound.

## Examples

At \(v=\pi\) the trigonometric polynomial is \(3-4+1=0\). The other two terms offset a negative middle term, allowing the chosen zero to have coefficient \(4\) in the logarithmic derivative inequality, compared with \(3\) for the real pole. Equal coefficients would leave the leading terms at \(\beta=1\) cancelling as \(\sigma\) tends down to \(1\).

At height \(t=10^{12}\), the two denominators are about \(27.63\) and \(13.63\), respectively. Comparing the logarithmic factors alone gives a width ratio of about \(2.03\). The two regions have their own constants, so this calculation compares only their dependence on height. Both widths tend to zero as the height grows. Over a bounded height interval, the least width gives a vertical zero-free strip. This minimum tends to zero as the height range becomes unbounded.

## Role in this problem

When the zero sum in the [[explicit-formula|explicit formula]] is truncated, a zero-free region bounds the real parts of the zeros that occur; this is how the error term of the prime number theorem is obtained. The main line uses the method, not the result for \(\zeta\): the same trigonometric inequality, applied to \(L(\sigma,\mathbf 1)^3L(\sigma+it,\chi)^4L(\sigma+2it,\chi^2)\) for a Dirichlet character \(\chi\) of fixed modulus, gives a crude region for large \(l\): \(L(s,\chi)\), with the pole removed, has no zero with \(\operatorname{Re}s\ge1-l^{-25}\), \(|s|\le e^l\), and its logarithmic derivative is at most \(2l^{25}\) there ([[zero-free-region-dirichlet]]). This region yields the prime number theorem for the prime remainder at the second cut-off \(x_1\) ([[one-sided-bound]], Theorem 4). It is far from excluding zeros in a fixed half-plane \(\operatorname{Re}s>\beta\), which the [[one-sided-criterion]] does by other means.

## Sources

- de la Vallée Poussin 1899 and Davenport 2000 for the classical region and trigonometric-polynomial argument.
- Korobov 1958 and Vinogradov 1958 for the wider zero-free region.
- Ford 2002, *Zero-free regions for the Riemann zeta function*, for the quantitative argument from growth estimates in the strip.
- Lean, commit `72fead10`: `New.eventually_norm_logDeriv_entireL_le` in `Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean` (the crude region from the trigonometric inequality); it is used in `New.eventually_abs_primeRemainder_le` in `New/Reduction/Zeros/PrimeNumberTheorem.lean`.
