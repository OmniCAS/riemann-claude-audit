## Statement

For a primitive [[dirichlet-character|Dirichlet character]] \(\chi\), let \(N(\sigma,T,\chi)\) count the nontrivial zeros of \(L(s,\chi)\) with \(\operatorname{Re}\rho\ge\sigma\) and \(|\operatorname{Im}\rho|\le T\), including multiplicity. The count includes real zeros and includes \(\zeta\) for the primitive character of modulus \(1\). There are absolute constants \(A,C>0\) such that for \(Q,T\ge2\) and \(1/2\le\sigma\le1\),
\[
\sum_{q\le Q}\ \sum_{\chi\bmod q}^{*} N(\sigma,T,\chi)
 \le C(Q^2T)^{A(1-\sigma)}.
\]
The star restricts the sum to primitive characters. A **log-free zero-density estimate** needs no additional factor such as \((\log(QT))^B\) for \(B>0\). The [[zero-density-estimates|single-function bounds]] aim for small exponents over a wider region. The present estimate gives uniform control very close to the right boundary. To bound the count for one modulus or one character, restrict the sum, since each count is nonnegative. The bound still depends on the modulus and height scales.

## Proof

Let \(r\) be small and comparable to \(1-\sigma\). Detection uses high derivatives of the logarithmic derivative at \(1+r+it\). Differentiating \(k\) times and dividing by \(k!\) turns the nearby zero contributions into terms of the form \((1+r+it-\rho)^{-k-1}\). If the function has a pole, its known contribution is accounted for separately. Distant terms decay rapidly as \(k\) increases, while nearby terms can still cancel. The [[turan-power-sum|power-sum lower bound]] shows that a sufficiently close zero forces at least one large derivative in a suitable interval of orders.

On the series side the normalized derivative is
\[
\frac{(-1)^k}{k!}\left(\frac{d}{ds}\right)^k
  \left(-\frac{L'}{L}(s,\chi)\right)
=\sum_{n\ge2}\frac{\Lambda(n)\chi(n)}{n^s}\frac{(\log n)^k}{k!},
\qquad \operatorname{Re}s>1.
\]
Keeping \(1/n\) as part of the summation measure leaves the real weight \(e^{-ru}u^k/k!\), with \(u=\log n\). It peaks at \(u=k/r\), which sets the scale of the contributing terms. The proof uses this localization to retain prime terms and applies large-sieve and mean-value bounds to values across primitive characters and separated heights. The range of orders depends on \(1+r\log(Q^2T)\). The last step converts local detection to zero counts, absorbing losses that depend on the orders into \((Q^2T)^{O(1-\sigma)}\). Both the counting of clusters and the detector estimates have to be tracked on this scale. A fixed power of \(\log(QT)\) introduced along the way cannot be absorbed in the narrow region of interest.

When \(1-\sigma\) is at least comparable to \(1/\log(Q^2T)\), fixed constants and fixed powers of \(r\log(Q^2T)\) can be absorbed in the exponential bound. In a narrower strip one can retain the bound at this scale, since the count decreases as \(\sigma\) increases. At a fixed positive distance from \(1\), the exponent is bounded below by a positive constant. A sufficiently large \(A\) then absorbs a crude count for the full strip. The range that requires the detailed argument is the narrowing region near \(1\).

## Examples

Set \(Q^2T=e^{100}\) and \(\sigma=0.99\). Then \(1-\sigma=1/100\), so the right side is \(Ce^A\). More generally, \(\sigma=1-1/\log(Q^2T)\) always gives this same bound. Thus the number of zeros in this narrow strip remains absolutely bounded across the whole family as the parameters grow. An extra factor of \((\log(Q^2T))^5\) would insert \(10^{10}\) in the example and would continue to grow as the strip narrows on this scale.

## Role in this problem

This estimate controls, uniformly in the modulus, the total contribution of the zeros near \(\operatorname{Re}s=1\) to explicit formulas involving many characters; it is the main input of [[linnik-theorem|Linnik's theorem]] and of prime number theorems for large moduli ([[gallagher-pnt-progressions]]). The main line does not use it. The only family of characters over which the main line averages is the quadratic twists of the [[choice-of-d]], where a weaker density bound saving a power suffices; its other prime counts concern fixed moduli, or the powers of one fixed modulus ([[existence-of-data]]).

## Sources

- Gallagher 1970, *A large sieve density estimate near \(\sigma=1\)*, for log-free density estimates over primitive characters.
- Montgomery 1971, *Topics in Multiplicative Number Theory*, for large-sieve and density methods.
- Thorner and Zaman 2019, *A unified and improved Chebotarev density theorem*, for derivative detection and log-free estimates.
