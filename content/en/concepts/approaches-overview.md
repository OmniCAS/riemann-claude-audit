## Content

The Riemann Hypothesis can be expressed as non-vanishing in a half-plane, as an error bound for a prime count, or as positivity of a sequence. These are equivalent statements, but they put the quantity to be controlled in different places. Complex analysis starts with the functional equation and the Euler product and asks how far the non-vanishing region extends. Arithmetic methods estimate prime sums so that an oversized zero term can be excluded through the [[explicit-formula|explicit formula]]. A spectral approach would explain why the zeros are eigenvalues of an operator.

The first full result, non-vanishing on the right boundary of the critical strip, gives the prime number theorem. The [[zero-free-region-zeta|zero-free region]] extending inside the strip narrows with height. It improves the error in the prime number theorem, while leaving any fixed right substrip beyond its reach. A second direction counts critical-line zeros directly. Each sign change of a real-valued modification of the completed function along the line gives a zero. Multiplication by a short Dirichlet polynomial approximating its reciprocal, followed by mean-square estimates, shows that a [[critical-line-zeros-proportion|positive proportion of zeros lie on the line]]. Density estimates bound the number of zeros on the right. A positive proportion answers how many zeros are on the line, while density bounds limit how many can lie in certain substrips. Both fall short of excluding every off-line zero. [[numerical-verification-rh|Numerical verification]] can exclude them up to a specified height, typically by comparing the zeros found on the line with a total from the argument principle.

A positivity approach seeks computable coefficients whose positivity is incompatible with a zero off the line. For instance, map every non-trivial zero \(\rho\) to \(1-1/\rho\). The critical line goes to the unit circle. A suitable sum over powers of these transformed values gives a [[li-criterion|positivity criterion]]. The criterion requires every coefficient, so the signs of finitely many give only partial information. Replacing the coefficient signs by a one-sided bound on a prime sum also requires an estimate strong enough to exclude any specified off-line zero.

The preceding chapter supplied a successful finite-field model. The point count expresses the deviation as powers of Frobenius eigenvalues, and geometry fixes their absolute values. Over the integers, the [[hilbert-polya-idea|spectral proposal]] seeks a self-adjoint operator carrying the zero spectrum. The [[pair-correlation-random-matrices|pair-correlation approach]] studies spacings between high zeros and can indicate the expected spectral statistics while the operator remains to be found. A different lesson from finite fields comes from the auxiliary-function method, which bounds a point count by balancing the dimension of a space with the pole orders after imposing vanishing conditions.

## Examples

The zero transform illustrates the geometry behind positivity. If \(\rho=\tfrac12+2i\), then
\[
1-\frac1\rho=\frac{15+8i}{17},\qquad
\left|\frac{15+8i}{17}\right|=1.
\]
A conjugate pair at this height contributes \(2-(15+8i)/17-(15-8i)/17=4/17\) at index \(1\). In general, transformed values \(e^{i\theta},e^{-i\theta}\) contribute \(2-2\cos(n\theta)\ge0\) at index \(n\). Moving a hypothetical zero to \(\rho=\tfrac34+2i\) gives
\[
\left|1-\frac1\rho\right|^2
=\frac{(3/4-1)^2+4}{(3/4)^2+4}=\frac{65}{73}.
\]
Its reflection \(\tfrac14+2i\) gives squared modulus \(73/65\). Powers of the transformed value can now grow exponentially in magnitude even though their phases oscillate. A full positivity criterion needs a summation convention and an argument that such growth ultimately affects the sign of some coefficients.

## Role in this problem

These approaches all seek to exclude zeros with real part greater than \(\tfrac12\). The functional equation would then exclude their reflections. The [[windowed-landau-criterion|windowed criterion]] in the [analytic framework](#/book/part-statement) of the proof route converts non-vanishing into a one-sided prime-sum bound. The [part on the sources of the argument](#/book/part-origins) borrows the balance of dimensions and vanishing conditions from the [[stepanov-method|auxiliary-function method]] to motivate the construction aimed at that bound. The next two sections take up the spectral proposal and the statistics the spectrum should exhibit.

## Sources

Titchmarsh 1986. Edwards 1974. Bombieri 2000 (*The Riemann Hypothesis*). Li 1997 (*The positivity of a sequence of numbers and the Riemann hypothesis*). Montgomery 1973 (*The pair correlation of zeros of the zeta function*). Bombieri 1974 (*Counting points on curves over finite fields*). For the windowed reduction, see paper-adriazola-route.
