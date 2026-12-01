## Statement

A spectral realisation would account for each zero. Even without an operator, one can ask how far apart nearby zeros are. Write \(\gamma\) for the positive ordinates of the zeta zeros, with multiplicity. Near height \(T\) the mean spacing is about \(2\pi/\log(T/(2\pi))\). After rescaling by this mean, **pair correlation** counts differences over all pairs, including ones with other zeros between them.

For a convenient form of the theorem let \(f\) be an even rapidly decreasing test function, use \(D_T=\log T/(2\pi)\), and place a weight \(w(v)=4/(4+v^2)\) in the sum. Under the Riemann Hypothesis, if the Fourier transform \(\widehat f(u)=\int_{\mathbb R}f(v)e^{-2\pi iuv}\,dv\) is supported in \((-1,1)\), then
\[
\lim_{T\to\infty}\frac{1}{TD_T}
\sum_{0<\gamma,\gamma'\le T} f(D_T(\gamma-\gamma'))\,w(\gamma-\gamma')
=f(0)+\int_{\mathbb R}f(u)
\left(1-\left(\frac{\sin\pi u}{\pi u}\right)^2\right)\,du .
\]
The first term comes from pairs with identical indices. The pair-correlation conjecture predicts removal of the Fourier support restriction. The density in the integral is the limiting two-point density in the bulk of the Gaussian unitary ensemble.

## Proof

The restricted-support theorem starts with a smoothed explicit formula. It expresses a frequency-weighted sum over zeros in terms of Dirichlet polynomials weighted by prime powers. Taking a mean square in height yields a diagonal term whose main contribution can be computed by the prime number theorem. The other terms oscillate with the difference between the logarithms of two integers. For frequencies of absolute value below \(1\), the polynomials are short enough to control those off-diagonal terms. Fourier inversion of the resulting limit on that frequency interval gives the displayed identity. A larger support leads to longer sums and requires correlations of the prime weights at nearby integers. The restricted theorem tests only part of the proposed limiting distribution.

More explicitly, introduce the frequency function
\[
F_T(v)=\frac1{TD_T}\sum_{\gamma,\gamma'}e^{iv(\gamma-\gamma')\log T}w(\gamma-\gamma'),
\]
with the same ordinate range as above. Within the stated support, the classical mean-square calculation gives a regular term tending to \(|v|\) and a narrow peak concentrating at zero with limiting mass \(1\). Integrating against \(\widehat f\) gives \(\widehat f(0)+\int_{-1}^1 |v|\widehat f(v)\,dv\). The Fourier transform of \((\sin\pi u/(\pi u))^2\) is the triangular function \(\max(1-|v|,0)\), obtained by convolving two interval indicators. Fourier inversion now gives the right side in the statement. The narrow peak contributes \(\widehat f(0)\), while the diagonal of the zero sum was separated as \(f(0)\). In particular, the pointwise limit at each fixed nonzero frequency alone does not justify interchanging limit and integral.

## Examples

Write \(R_2(u)=1-(\sin(\pi u)/(\pi u))^2\) and use its continuous value at \(u=0\). The sine series gives
\[
R_2(u)=\frac{\pi^2}{3}u^2+O(u^4),\qquad
R_2(1/2)=1-\frac4{\pi^2}\approx0.595,\qquad R_2(1)=1.
\]
Very short spacings are suppressed, with the two-point density growing quadratically from zero. In the predicted limit, the integrated off-diagonal weight for a positive spacing below \(h\) is \(\int_0^hR_2(u)\,du=\pi^2h^3/9+O(h^5)\). Independent positions of mean density one would give an integral of \(h\). Spacing data for many zeros can be used to test this difference.

The sum includes all ordered pairs. For consecutive zeros, the two-point density cannot directly give the spacing law, because one must also require that no other zero lies between the two. Distinguishing these statistics requires information about more than two points at a time.

## Role in this problem

Pair correlation describes the local statistics that a candidate spectrum for the [[hilbert-polya-idea|spectral proposal]] should have. It uses differences of ordinates, so agreement alone cannot determine the real part of any zero; the [[katz-equidistribution|equidistribution theorem]] over finite fields shows how, with a geometric spectrum, monodromy and a trace formula yield such statistics. The main line does not use zero statistics: the remainder in its criterion sees real parts, since a zero \(\rho\) of an \(L(s,\psi)\) gives a pole of the transform of the remainder at \(\rho\) itself, unless zeros of the twists \(L(s,\psi\chi_d)\) at \(\rho\) cancel it; the choice of \(d\) ensures that they do not ([[one-sided-criterion]], [[choice-of-d]]).

## Sources

Montgomery 1973 (*The pair correlation of zeros of the zeta function*). Odlyzko 1987 (*On the distribution of spacings between zeros of the zeta function*). Mehta 2004 (*Random Matrices*). Katz–Sarnak 1999.
