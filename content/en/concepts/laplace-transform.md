## Definition

Under \(x=e^u\), dilation in the preceding [[mellin-transform|Mellin integral]] becomes translation. For a locally integrable function \(g\) on \([0,\infty)\), its **one-sided Laplace transform** is the improper integral
\[
F(s)=\lim_{V\to\infty}\int_0^V g(u)e^{-su}\,du.
\]
With \(g(u)=H(e^u)\), this equals \(\int_1^\infty H(x)x^{-s-1}\,dx\). The interval \([Y,Y^\lambda]\) becomes \([\log Y,\lambda\log Y]\), and the power \(x^\theta\) becomes the exponential \(e^{\theta u}\).

If the integral converges at \(s_0\), it converges for \(\operatorname{Re}s>\operatorname{Re}s_0\). The infimum of the real parts of the points of convergence is the **abscissa of convergence** \(\sigma_c\), which may be infinite. Absolute convergence has its own abscissa \(\sigma_a\ge\sigma_c\). For instance, \(g(u)=O(e^{au})\) implies \(\sigma_a\le a\). Convergence on either boundary is a separate question.

## Proof

Suppose the original integral converges at \(s_0\). Its primitive \(B(v)=\int_0^v g(u)e^{-s_0u}\,du\) is bounded. Integration by parts on a finite interval, followed by passage to the limit, gives
\[
F(s)=(s-s_0)\int_0^\infty B(u)e^{-(s-s_0)u}\,du
\qquad(\operatorname{Re}s>\operatorname{Re}s_0).
\]
The integral on the right converges absolutely and locally uniformly. Hence \(F\) is holomorphic in \(\operatorname{Re}s>\sigma_c\). Inserting \((-u)^k\) in the original integral and integrating by parts in the same way gives uniform convergence on compact subsets, since a polynomial times a decaying exponential is integrable. This justifies \(F^{(k)}(s)=\int_0^\infty (-u)^k g(u)e^{-su}\,du\).

## Examples

Take \(g(u)=e^u\cos u\). In \(\operatorname{Re}s>1\), write the cosine as a sum of two complex exponentials and integrate each term to obtain
\[
F(s)=\frac12\left(\frac{1}{s-1-i}+\frac{1}{s-1+i}\right)
=\frac{s-1}{(s-1)^2+1}.
\]
In particular, \(F(3/2)=\tfrac12/(\tfrac14+1)=\tfrac25\). At the real point \(s=1\), the truncated integral is \(\sin V\), which has no limit. The half-plane property gives \(\sigma_c=1\), while the rational function is holomorphic at the real point \(1\) and has poles at \(1\pm i\). This distinction matters when considering the abscissa of convergence for a non-negative function. Even where the continuation has a boundary value, convergence of the original integral is a separate question.

Oscillation can also make the two abscissae differ. For \(g(u)=\sin(e^u)\), put \(v=e^u\) to obtain \(\int_1^\infty v^{-s-1}\sin v\,dv\). For \(\operatorname{Re}s>-1\), the factor \(v^{-s-1}\) tends to zero and its derivative is integrable, so integration by parts gives convergence. Absolute convergence holds exactly for \(\operatorname{Re}s>0\). For the other direction, take a fixed-length subinterval in each period on which \(|\sin v|\ge1/2\) and compare the absolute integral from below with a divergent series. At \(s=0\) the integral is conditionally convergent, illustrating the scope of the integration-by-parts proof.

At the real point \(s=-1\), the truncated integral is \(\cos 1-\cos V\), with \(V\) the upper limit after substitution. This has no limit, so the half-plane property gives \(\sigma_c=-1\), while \(\sigma_a=0\).

For the [[chebyshev-functions|Chebyshev function]] \(\psi(x)=\sum_{n\le x}\Lambda(n)\), write \(\psi(e^u)=\sum_n\Lambda(n)\mathbf 1_{[\log n,\infty)}(u)\). For \(\operatorname{Re}s>1\), termwise integration from each \(\log n\) to infinity gives a factor \(n^{-s}/s\), so
\[
\int_0^\infty\bigl(\psi(e^u)-e^u\bigr)e^{-su}\,du
=-\frac{\zeta'(s)}{s\zeta(s)}-\frac{1}{s-1}.
\]
Subtracting \(e^u\) cancels the pole at \(s=1\). The remaining poles in the right half-plane record the zeros of \(\zeta\) there.

## Role in this problem

A bound \(\psi(x)-x=O(x^\theta)\) makes the integral above holomorphic for \(\operatorname{Re}s>\theta\). This is the direction from a prime-counting error bound to a zero-free half-plane in [[rh-and-prime-error]].

The [[windowed-landau-pole-data|window estimates]] of [the proof route](#/book/part-statement) take \(g(u)=H(e^u)\), with \(H\) a combination of smoothed prime-power sums. The \(k\)-th Taylor coefficient at a real point \(\sigma\), multiplied by \((-1)^k\), is the integral of \(g(u)e^{-\sigma u}u^k/k!\). If \(|g(u)|\le B e^{au}\) and \(\sigma>a\), the kernel used to control the tails is \(e^{-(\sigma-a)u}u^k/k!\). Normalised to a density, it has mean \((k+1)/(\sigma-a)\) and standard deviation \(\sqrt{k+1}/(\sigma-a)\). One can therefore select a range of orders for which most of the mass lies in a given logarithmic window. The [[windowed-landau-criterion|windowed criterion]] then compares the bounds from these integrals with the contributions from the poles.

The location and width can be calculated directly. For \(\lambda>0\), repeated integration by parts gives \(\int_0^\infty u^ke^{-\lambda u}\,du=k!/\lambda^{k+1}\). Increasing the exponent by one and by two gives the first two moments after normalisation. For example, when \(\sigma-a=2\) and \(k=99\), the mean is \(50\) and the standard deviation is \(5\). A window from \(35\) to \(65\) contains at least \(8/9\) of the resulting density by the variance bound.

## Sources

Widder 1941, *The Laplace Transform*, for the abscissa of convergence and differentiation formula. Davenport 2000, *Multiplicative Number Theory*, for the integral of the Chebyshev function. paper-adriazola-route §2.2–§2.3 for the Taylor coefficients and the window estimates.
