## Statement

For \(1/2\le\sigma\le1\) and \(T\ge2\), define the **zero-density count**
\[
N(\sigma,T)=\#\{\rho=\beta+i\gamma:\ \beta\ge\sigma,\ 0<\gamma\le T\},
\]
counting nontrivial zeros with multiplicity. Where \(N(T)\) counts all zeros up to height \(T\), this count retains only those in a specified region on the right. A classical unconditional estimate is
\[
N(\sigma,T)\ll T^{3(1-\sigma)/(2-\sigma)}(\log T)^5.
\]
A second uniform estimate, with a smaller exponent sufficiently far to the right, is, for every \(\varepsilon>0\),
\[
N(\sigma,T)\ll_\varepsilon T^{30(1-\sigma)/13+\varepsilon}.
\]
Both estimates hold uniformly in the stated range of \(\sigma\), with implied constants independent of \(T\). Near \(1/2\) one can also use the [[zero-counting-riemann-von-mangoldt|total zero count]] \(N(\sigma,T)\le N(T)\ll T\log T\). Under the Riemann Hypothesis, \(N(\sigma,T)=0\) for every \(\sigma>1/2\).

## Proof

One way to detect zeros is to approximate \(1/\zeta(s)\) by \(M_X(s)=\sum_{n\le X}\mu(n)n^{-s}\), where \(\mu\) is the Möbius function. The series for \(\zeta(s)M_X(s)\) begins with \(1\), and the divisor sum of \(\mu\) makes the subsequent coefficients vanish through index \(X\). At a zero \(\rho\), smooth the series with the weight \(e^{-n/Y}\). Integrate termwise in the region of absolute convergence, then shift the line of integration to the left. The pole of the smoothing kernel is crossed, but its residue contains \(\zeta(\rho)M_X(\rho)=0\). At large heights, decay of the kernel controls the residue coming from the pole of \(\zeta\) itself.

The smoothed series starts with a term close to \(1\), so either its remaining sum or the shifted integral must be substantial. This turns zero detection into a question about how often certain Dirichlet polynomials can take large values. One first selects sets of well-spaced ordinates, using the zero count on unit intervals to handle clusters. Mean-value and large-value estimates then control the number of separated ordinates. The lengths \(X,Y\) are chosen to balance the two contributions. The newer exponent comes from stronger large-value estimates in a particular range of polynomial lengths.

Density bounds can also estimate weighted sums over zeros. Fix \(1/2<\sigma_0<1\). Partial summation gives
\[
\sum_{\substack{0<\gamma\le T\\ \beta\ge\sigma_0}}x^\beta
 =x^{\sigma_0}N(\sigma_0,T)
   +(\log x)\int_{\sigma_0}^1 x^u N(u,T)\,du.
\]
To obtain it, write each \(x^\beta\) as \(x^{\sigma_0}\) plus the integral from \(\sigma_0\) to \(\beta\), then interchange the finite sum with the integral. Zeros farther to the right keep their larger weight. For the explicit formula one can then split the zeros into height ranges to account for the denominator \(\rho\).

## Examples

Take \(\sigma=3/4\). The classical exponent is \(3(1/4)/(5/4)=3/5\), and the other is \(15/26+\varepsilon\), with \(15/26\approx0.57692\). At \(T=10^{13}\), the powers alone, before logarithms or \(\varepsilon\) enter, are \(10^{7.8}\) and \(10^{7.5}\). Farther left, at \(\sigma=3/5\), the classical exponent is \(6/7\approx0.85714\), while the other leading exponent is \(12/13\approx0.92308\). Solving \(3/(2-\sigma)=30/13\) gives a crossover of the leading exponents at \(\sigma=7/10\). To choose a bound in an application, also account for the extra factors in each. These numbers compare scales. An explicit upper bound at that height would still require the multiplicative constants and the contribution of the logarithmic or \(\varepsilon\) factors.

## Role in this problem

For fixed \(\sigma>1/2\), a suitable density bound with sufficiently small \(\varepsilon\) shows that zeros this far to the right form a vanishing fraction of all zeros, but it excludes no single zero; the [[zero-free-region-zeta|zero-free region]] excludes the rightmost zeros, and density estimates control zero sums over wider regions. The main line needs a density estimate of another kind: not for one L-function as the height grows, but for the quadratic twists \(L(s,\xi\chi_d)\) of the characters \(\xi\) of one fixed modulus, in a fixed bounded box, as the prime \(d\) varies. The primes \(d\le X\) for which some twist has a zero with \(\operatorname{Re}s\ge\tfrac12+9\delta\), \(|\operatorname{Im}s|\le H\) number \(O(X^{1-\delta/2})\) ([[choice-of-d]], Theorem 2); the proof uses a mollifier, theta series and the Pólya–Vinogradov inequality ([[mollifier-method]], [[polya-vinogradov]]). This guarantees one prime \(d\) whose twists have no zero in the box, which is what the [[one-sided-criterion]] needs.

## Sources

- Ingham 1940 for the classical density estimate for the zeta function.
- Titchmarsh 1986 and Ivić 1985 for zero detection and density estimates.
- Guth and Maynard 2024, *New large value estimates for Dirichlet polynomials*, for large values and the density corollary.
- Lean, commit `72fead10`: `New.zero_density_quadTwist` and `New.exists_entireL_quadTwist_ne_zero` in `Lib/Analytic/QuadraticTwist.lean` (the density bound for quadratic twists that the main line uses).
