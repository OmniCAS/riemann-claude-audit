## Statement

Suppose the [[dirichlet-series|Dirichlet series]] \(F(s)=\sum_{n\ge1}a_n n^{-s}\) converges absolutely on \(\operatorname{Re}s=c>0\). For \(x>0\), write \(\sum_{n\le x}'\) for the sum in which the last term has half weight when \(x\) is an integer. Perron's formula gives
\[
\sum_{n\le x}'a_n=\lim_{T\to\infty}\frac{1}{2\pi i}
 \int_{c-iT}^{c+iT}F(s)\frac{x^s}{s}\,ds .
\]
The upper and lower endpoints tend to infinity together. For \(T>0\), the error in using the truncated integral is at most
\[
C\sum_{n\ne x}|a_n|\Bigl(\frac{x}{n}\Bigr)^c
\min\!\left(1,\frac{1}{T|\log(x/n)|}\right)
 +\frac{c}{\pi T}|a_x|,
\]
where \(C\) is an absolute constant and the final term occurs only when \(x\) is a positive integer. The logarithm is small for integers close to \(x\), so those terms are the hardest to control.

If \(c>1\), ramp weights give an absolutely convergent integral
\[
\sum_{n\le x}a_n(x/n-1)
=\frac{1}{2\pi i}\int_{c-i\infty}^{c+i\infty}
 F(s)\frac{x^s}{s(s-1)}\,ds .
\]
The ramp is continuous at the endpoint and has weight zero there, so no half-weight convention is needed.

## Proof

Expanding \(F\) gives an integral kernel for each \(y=x/n\). Write \(v=\log y\). On the real line, the Fourier transform of \(e^{-cv}\mathbf 1_{[0,\infty)}(v)\) is \(1/(c+it)\). Fourier inversion with symmetric truncation gives the function value at a continuity point and the average of the one-sided limits at the jump. Multiplication by \(y^c\) now shows that the vertical integral of \(y^s/s\) gives \(0\), \(1/2\), or \(1\) according as \(y<1\), \(y=1\), or \(y>1\).

If \(T|v|\ge1\), integrate by parts against \(e^{itv}\) on each tail. The boundary term is at most \(1/(T|v|)\), and the integral from differentiating \(1/(c+it)\) has the same bound in order of magnitude. If \(0<T|v|<1\), divide the truncated integral by \(y^c\) and compare it with the integral for \(v=0\). The inequality \(|e^{itv}-1|\le |tv|\) bounds the difference by \(T|v|/\pi\). At \(v=0\) the integral is exactly \(\pi^{-1}\arctan(T/c)\), within \(c/(\pi T)\) of \(1/2\). Together these estimates give the stated uniform truncation bound for the kernel. Absolute convergence on the line permits termwise integration. As \(T\) tends to infinity, the summable terms \(|a_n|(x/n)^c\) dominate the error sum.

More precisely, for \(x/2\le n\le2x\), the mean value theorem puts \(|\log(x/n)|\) between \(|x-n|/(2x)\) and \(2|x-n|/x\). Terms within about \(x/T\) of the endpoint typically have to be bounded by the size of their coefficients in the error sum. Even at large \(T\), a term can still matter if \(x\) is sufficiently close to an integer.

For \(n<x/2\) or \(n>2x\), we have \(|\log(x/n)|\ge\log 2\). All these terms together contribute at most \(Cx^c\sum_n|a_n|n^{-c}/(T\log 2)\). Absolute convergence thus controls the distant terms together, while the terms near the endpoint depend on the positions of the integers and the size of the coefficients.

The ramp formula follows by inverting the [[mellin-transform|Mellin transform of the ramp weight]]. Extending the ramp by zero preserves continuity at the endpoint. The kernel decays like \(O(|t|^{-2})\) on the vertical line, which permits exchanging the integral and the series over the whole line.

## Examples

Take \(F=-\zeta'/\zeta\), whose coefficients are \(\Lambda(n)\). At \(x=4\), the limiting step integral is
\[
\Lambda(2)+\Lambda(3)+\tfrac12\Lambda(4)
=\tfrac32\log 2+\log 3\approx 2.1383 .
\]
The right-continuous [[chebyshev-functions|Chebyshev function]] has value \(\psi(4)=2\log 2+\log 3\approx2.4849\). For \(3<x<4\), both counts include only the contributions at \(2\) and \(3\), giving \(\log 6\). At \(x=4\), the ramp formula gives \(\log 2+\tfrac13\log 3\approx1.0594\). The weight at \(4\) is zero, and the earlier prime powers enter with their respective ramp weights.

For the same \(F\), take \(x=4\) and \(c=2\). The endpoint term contributes at most \(2\log 2/(\pi T)\) to the truncation error. At \(T=100\), this is less than \(0.0045\). The remaining terms in the error sum still account for the earlier and later prime powers.

## Role in this problem

Perron's formula expresses \(\psi\) and its smoothed counterpart as vertical integrals. The next section uses [[contour-shift-residues|contour shifts and residues]] to extract the main term and the zero terms, producing an [[explicit-formula|explicit formula]]. Under the Riemann Hypothesis, the factors \(x^\rho\) in the non-trivial zero terms all have modulus \(x^{1/2}\).

The ramp formula gives the inverse transform for the smooth weight in [the proof route](#/book/part-statement). The [[mellin-transform-chebyshev|calculation of the smoothed transforms]] uses the forward integral for the same kernel. This puts the arithmetic upper bound in the form needed to draw conclusions about the poles via the [[windowed-landau-criterion|windowed criterion]].

## Sources

Titchmarsh 1986, *The Theory of the Riemann Zeta-Function*, for the truncated formula. Montgomery–Vaughan 2007, *Multiplicative Number Theory I*, for Dirichlet series inversion and its error. paper-adriazola-route §2.1 for the forward transform of the ramp.
