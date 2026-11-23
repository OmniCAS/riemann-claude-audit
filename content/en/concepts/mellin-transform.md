## Definition

Let \(f\) be locally integrable on \((0,\infty)\). Its **Mellin transform** is
\[
\mathcal M f(s)=\int_0^\infty f(y)y^{s-1}\,dy
\]
at every \(s\) for which the integral converges absolutely. The power uses the real logarithm of \(y\). If \(f(y)=O(y^{-a})\) near zero and \(f(y)=O(y^{-b})\) at infinity, with \(a<b\), the transform converges absolutely and is holomorphic in \(a<\operatorname{Re}s<b\). A compact subset of the strip stays a positive distance from either boundary. The bounds at the two ends therefore give an integrable majorant even after multiplication by any fixed non-negative integer power of \(\log y\), as needed for differentiation under the integral.

For \(d>0\), substituting \(v=dy\) gives \(\mathcal M[f(d\,\cdot)](s)=d^{-s}\mathcal M f(s)\). Thus a sum of dilates gives rise to a [[dirichlet-series|Dirichlet series]] \(\sum_n a_n n^{-s}\) whenever absolute convergence permits termwise integration. For example, integrating \(\sum_{n\ge1}e^{-ny}=1/(e^y-1)\) term by term gives \(\mathcal M[(e^y-1)^{-1}](s)=\Gamma(s)\zeta(s)\) for \(\operatorname{Re}s>1\).

The same substitution explains why this transform is suited to multiplicative convolution. Suppose the transforms of \(f\) and \(g\) both converge absolutely on \(\operatorname{Re}s=\sigma\). Use the dilation-invariant measure \(dt/t\) on the multiplicative group to define
\[
(f\star g)(y)=\int_0^\infty f(y/t)g(t)\,\frac{dt}{t}.
\]
Substituting \(y=tv\) in the double integral for the transform splits the absolute integral into a product of two convergent integrals. The convolution is therefore defined almost everywhere, and exchanging integrations gives \(\mathcal M(f\star g)(s)=\mathcal M f(s)\mathcal M g(s)\). In logarithmic coordinates, multiplication becomes addition and \(dt/t\) becomes ordinary length measure.

For a function \(H\) on \([1,\infty)\), a convenient form of the transform is
\[
A(s)=\int_1^\infty H(x)x^{-s-1}\,dx.
\]
The substitution \(y=1/x\) identifies this with the Mellin transform of \(H(1/y)\) extended by zero for \(y>1\). If \(|H(x)|=O(x^\alpha)\), the integral converges absolutely for \(\operatorname{Re}s>\alpha\). On a line \(\operatorname{Re}s=c\) in this half-plane, the substitution \(x=e^u\) expresses \(A(c+it)\) as the Fourier transform of \(H(e^u)e^{-cu}\) on the positive half-line, extended by zero. If \(t\mapsto A(c+it)\) is integrable, Fourier inversion gives, at every continuity point \(x>1\) of \(H\),
\[
H(x)=\frac{1}{2\pi i}\int_{c-i\infty}^{c+i\infty}A(s)x^s\,ds.
\]

This convention makes it easy to compare growth with convergence. For \(H(x)=x^\alpha\), the integral is \(1/(s-\alpha)\) for \(\operatorname{Re}s>\alpha\). Multiplication by \(\log x\) is equivalent to differentiating with respect to \(s\) and reversing the sign, giving \(1/(s-\alpha)^2\). This explains why removing a double pole from a transform can require subtracting a power times a logarithm from the original function.

## Examples

Write \(v_+=\max(v,0)\). For an integer \(n\ge1\), the ramp weight \((x/n-1)_+\) starts to increase at \(x=n\). Its transform is
\[
\int_1^\infty (x/n-1)_+x^{-s-1}\,dx
=\frac1n\frac{n^{1-s}}{s-1}-\frac{n^{-s}}s
=\frac{n^{-s}}{s(s-1)}
\qquad(\operatorname{Re}s>1).
\]
For \(n=2\) and \(s=2\), the integral is \(\tfrac12\int_2^\infty x^{-2}\,dx-\int_2^\infty x^{-3}\,dx=\tfrac14-\tfrac18=\tfrac18\).

Let \(\Lambda\) be the [[von-mangoldt-function|von Mangoldt function]]. Multiplying the ramp identity by \(\Lambda(n)\) and summing shows that the weighted prime-power sum
\[
S_\zeta(x)=\sum_{n\le x}\Lambda(n)(x/n-1)
\]
has transform \(-\zeta'(s)/(\zeta(s)s(s-1))\). At \(\sigma=\operatorname{Re}s>1\), the convergence of \(\sum_{n\ge1}\Lambda(n)n^{-\sigma}\) justifies the interchange. For example, \(S_\zeta(4)=\log 2+\tfrac13\log 3\). The prime power \(4\) itself has weight zero at this endpoint.

The weight can also be obtained directly from the step function \(\psi(t)=\sum_{n\le t}\Lambda(n)\). Substitute this finite sum into \(x\int_1^x\psi(t)\,dt/t^2\). The integral for each \(n\) starts at \(n\) and gives \(\Lambda(n)(x/n-1)\), so the result is \(S_\zeta(x)\). At a prime power, \(\psi\) jumps, while \(S_\zeta\) changes slope. The integration supplies an extra linear factor in the denominator of the transform and thus an extra order of decay on the inversion line.

## Role in this problem

Subtracting \(x\log x-(1+\gamma)x\) from \(S_\zeta(x)\), with \(\gamma\) Euler's constant, gives the [[smoothed-chebyshev-functions|smoothed Chebyshev error]] \(G(x)\). The transforms of these terms cancel the entire principal part at \(s=1\). The non-trivial zeros of \(\zeta\) then appear as poles of the transform of \(G\). A bound \(G(x)=O_\varepsilon(x^{1/2+\varepsilon})\) for every \(\varepsilon>0\) would make the transform holomorphic in \(\operatorname{Re}s>1/2\) and hence exclude zeros there.

[the proof route](#/book/part-statement) computes the [[mellin-transform-chebyshev|transforms of the smoothed sums]] for \(\zeta\) and for character twists, then applies the [[windowed-landau-criterion|windowed criterion]] to positive weighted combinations. The criterion uses high-order coefficients of the transform to relate bounds on windows to the location of poles. Under \(x=e^u\), the coefficients become exponentially weighted moments, as in the next section on the [[laplace-transform|one-sided Laplace transform]].

## Sources

Titchmarsh 1948, *Introduction to the Theory of Fourier Integrals*, for Mellin inversion. Davenport 2000, *Multiplicative Number Theory*, for the logarithmic derivative series. paper-adriazola-route §2.1 for the transforms of the smoothed prime-power sums.
