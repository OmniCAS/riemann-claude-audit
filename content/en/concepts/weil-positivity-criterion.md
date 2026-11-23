## Statement

The previous criterion uses an integral transform to study an approximation space. Here a transform gives a quadratic form on test functions. Let \(\rho\) run over the nontrivial zeros with multiplicity, and put \(t_\rho=-i(\rho-\tfrac12)\). For \(g\in C_c^\infty(\mathbb R)\), write \(\widehat g(t)=\int_{\mathbb R}g(u)e^{itu}\,du\) and define
\[
W(g)=\sum_\rho\widehat g(t_\rho).
\]
The transform decays rapidly in a fixed horizontal strip, so the sum is absolutely convergent. Symmetry allows \(g\) to be replaced by its even part before applying the [[guinand-weil-explicit-formula|explicit formula]]. Writing \(h=\widehat g\), the formula is
\[
\begin{aligned}
W(g)={}&h(i/2)+h(-i/2)-g(0)\log\pi\\
 &+\frac1{2\pi}\int_{\mathbb R}h(t)
     \operatorname{Re}\frac{\Gamma'}{\Gamma}(\tfrac14+it/2)\,dt\\
 &-\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}
    \bigl(g(\log n)+g(-\log n)\bigr).
\end{aligned}
\]
The last line is supported on prime powers and has finitely many nonzero terms because \(g\) has compact support. The gamma contribution uses the even kernel shown here, including when \(g\) is not even.

For \(k\in C_c^\infty(\mathbb R)\), put \(\widetilde k(u)=\overline{k(-u)}\) and write \(*\) for convolution. The [[riemann-hypothesis|Riemann Hypothesis]] holds if and only if \(W(k*\widetilde k)\ge0\) for every such complex-valued \(k\).

## Proof

The transform of the convolution is \(\widehat k(t)\overline{\widehat k(\bar t)}\). Under the Riemann Hypothesis each \(t_\rho\) is real, so \(W(k*\widetilde k)=\sum_\rho|\widehat k(t_\rho)|^2\ge0\).

Conversely, suppose the quadratic form is positive semidefinite. By the zero symmetries, the pairing \(W(k*\widetilde l)\) is Hermitian and satisfies the Cauchy–Schwarz inequality. Put \(k_v(u)=k(u-v)\). Since \(k_v*\widetilde k_v=k*\widetilde k\), the function \(F(v)=W(k_v*\widetilde k)\) is bounded in modulus by \(W(k*\widetilde k)\) on the real axis. Its Laplace transform on the positive half-axis is therefore holomorphic on \(\operatorname{Re}s>0\). Termwise integration for \(\operatorname{Re}s>1/2\) gives
\[
\int_0^\infty F(v)e^{-sv}\,dv
 =\sum_\rho\frac{\widehat k(t_\rho)\overline{\widehat k(\bar t_\rho)}}{s-it_\rho}.
\]
On compact sets avoiding the zeros of the denominators the series converges uniformly, giving a meromorphic continuation. If a zero has real part greater than \(1/2\), its \(it_\rho\) is in the right half-plane. Choose a smooth \(k\) of integral \(1\) supported sufficiently close to the origin so that both \(\widehat k(t_\rho)\) and \(\widehat k(\bar t_\rho)\) are close to \(1\). The residue at that point is nonzero, with the multiplicity simply multiplying it by a positive integer. This contradicts holomorphy. The functional equation then excludes zeros to the left of the critical line.

## Examples

Take \(a=\tfrac12\log2\) and use \(k=\mathbf 1_{[-a,a]}\) to illustrate the calculation. The result follows by smoothing, since the convolution \(g(u)=(2a-|u|)_+\) already has transform \(h(t)=4\sin^2(at)/t^2\) with decay \(O((1+|t|)^{-2})\) in bounded horizontal strips. In detail, convolve \(k\) with smooth even kernels of integral \(1\) whose supports shrink to the origin. On the transform side this multiplies \(h\) by bounded factors tending to \(1\). Its quadratic decay permits passage to the limit inside the sum over zeros. The support of \(g\) is \([-\log2,\log2]\), and its endpoint values are zero, so the prime-power sum vanishes. The two pole terms add up to \(32\sinh^2(a/2)=12\sqrt2-16\approx0.97056\), while \(-g(0)\log\pi\approx-0.79347\).

The integral representation of the logarithmic derivative of the gamma function gives its contribution as
\[
-\gamma g(0)+\int_0^\infty
\frac{e^{-u}g(0)-e^{-u/4}g(u/2)}{1-e^{-u}}\,du
\approx-0.04999.
\]
Adding gives \(W(g)\approx0.12711\). With wider support, prime powers enter the calculation. The criterion requires nonnegativity for every support and every test function.

## Role in this problem

The explicit formula turns a condition on all the zeros into positivity of a form given by prime powers and the gamma factor. The coefficient criterion in [Equivalent forms and consequences](#/book/p-equivalents) also requires a family of nonnegative quantities. Here one can translate the test functions, and boundedness under translation constrains the location of the zeros. [the proof route](#/book/part-statement) excludes zeros by the [[windowed-landau-criterion|window criterion]], where the relevant sign is that of the [[positive-residue-real-zeros|residue at a real zero]]. The next chapter starts with the width of the zero-free region that can be obtained unconditionally on the right.

## Common pitfalls

The condition concerns positive semidefiniteness of a quadratic form. Pointwise nonnegativity of \(g(u)\) is a different condition from the convolution structure here. The indicator of \([-1,1]\) is nonnegative, for example, but its transform \(2\sin t/t\) takes the value \(-4/(3\pi)\) at \(t=3\pi/2\). Smoothing the indicator slightly preserves that negative value. Even a pointwise nonnegative smooth function may therefore fail to be of the form \(k*\widetilde k\).

## Sources

- Weil 1952, *Sur les “formules explicites” de la théorie des nombres premiers*, for the explicit formula and positivity criterion.
- Bombieri 2000, *Remarks on Weil's quadratic functional in the theory of prime numbers*, for the quadratic form and local positivity.
- Iwaniec and Kowalski 2004, *Analytic Number Theory*, for the explicit formula and test functions.
