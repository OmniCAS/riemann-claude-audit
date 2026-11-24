## Content

Let \(z_1,\ldots,z_n\) be complex numbers, with \(n\ge1\) and \(z_1\) of largest modulus. Write \(P_k=\sum_{j=1}^n z_j^k\). For every integer \(M\ge0\), some \(k\) among \(M+1,\ldots,M+n\) satisfies
\[
|P_k|\ge |z_1|^k\left(\frac{n}{4e(M+n)}\right)^n.
\]
This is a **power-sum lower bound**. It controls at least one value in a block of exponents, and the successful exponent can depend on the arguments of the complex numbers. Repeated values and ties for the largest modulus are allowed.

## Proof

First take \(M=0\). If \(z_1\ne0\), divide every \(z_j\) by \(|z_1|\), so the largest modulus is \(1\). Let \(e_j\) denote the elementary symmetric functions of the normalized numbers and put \(e_0=1\). The identities
\[
j e_j=\sum_{k=1}^j(-1)^{k-1}e_{j-k}P_k
\]
show that if the first \(n\) power sums all have modulus at most \(1/(2n)\), then \(|e_j|\le1/(2n)\) for \(1\le j\le n\). Indeed, if the earlier symmetric functions have modulus at most \(1\), the right side has modulus at most \(j/(2n)\). At \(w=1/z_1\), the product \(\prod_j(1-z_jw)\) vanishes and \(|w|=1\). Yet the constant term of the expansion is \(1\), and the other terms have total modulus at most \(1/2\), a contradiction. Restoring the scale gives a stronger bound in the first block. If \(z_1=0\), the assertion holds immediately.

For general \(M\) the recurrence above uses power sums starting at the first order, so it cannot simply be shifted. The full quantitative lemma estimates the shifted sums, with a loss governed by the ratio of \(M\) to the block length \(n\). One useful identity is
\[
\sum_{k\ge0}P_{M+1+k}w^k
 =\sum_{j=1}^n\frac{z_j^{M+1}}{1-z_jw}.
\]
Over the common denominator \(\prod_j(1-z_jw)\), the numerator has degree below \(n\). The first \(n\) coefficients therefore determine the whole rational function. The quantitative step bounds how small these coefficients can be when poles are close together. The full shifted estimate is given in the sources.

The common denominator also shows why a whole block cannot vanish when \(z_1\ne0\). If it did, the numerator's coefficients through degree \(n-1\) would all be zero, and the rational function would vanish identically. Yet the pole corresponding to a largest term is present. A nonzero value \(z\) repeated \(m\) times multiplies its numerator \(z^{M+1}\) by \(m\), leaving the pole. This argument gives strict positivity for some modulus in the block. The quantitative lemma gives a lower bound uniform in the complex numbers, which is needed when zeros vary with the parameters.

## Examples

Take \(z_1=2\), \(z_2=-2\), and \(M=4\). Then \(P_5=0\), while \(P_6=2\cdot2^6=128\). The latter has twice the size of the largest-term scale \(2^6=64\). At the fifth power the two terms of largest modulus cancel completely.

More generally, take \(n\) equally spaced points \(z_j=2e^{2\pi ij/n}\) for \(1\le j\le n\). Summing the geometric progression gives \(P_k=0\) unless \(k\) is a multiple of \(n\), in which case \(P_k=n2^k\). For \(n=3\), the fourth and fifth sums vanish and the sixth equals \(192\). Every block of \(n\) consecutive orders contains a multiple of \(n\). This example shows that the block length cannot in general be reduced to \(n-1\) without further assumptions on the arguments.

## Role in this problem

In [[log-free-zero-density|log-free density estimation]], take \(z_j=(s-\rho_j)^{-1}\), so that a nearest zero gives the largest modulus. The power-sum bound controls a derivative of some order, allowing large-value estimates on the series side to be used. The [[windowed-landau-pole-data|window derivative estimates]] in [the proof route](#/book/part-statement) compare the nearest-pole contribution with the window bound. The signs for real poles and conjugate pairs enter through the [[windowed-landau-pole-data|pole analysis]]. Both arguments raise the order to magnify contributions from close poles. The power-sum bound gives a modulus, as needed for density estimates based on absolute values. A one-sided window bound requires the selected derivative to be large with the appropriate sign.

## Sources

- Turán 1984, *On a New Method of Analysis and Its Applications*, for power sums and zero detection.
- Kolesnik and Straus 1983, *On the sum of powers of complex numbers*, for a quantitative bound on shifted blocks.
- Thorner and Zaman 2019 for the use of power sums in log-free density estimation.
