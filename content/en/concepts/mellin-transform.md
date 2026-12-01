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

The ramp sum of the example is exactly the weight the main line uses. Let \(d\) be an odd prime not dividing \(q\) and \(\chi_d\) the Legendre symbol modulo \(d\); put \(\lambda_q(n)=\Lambda(n)\bigl(1-\chi_d(n)\bigr)\) for \(n\equiv1\pmod q\) and \(\lambda_q(n)=0\) otherwise ([[one-sided-criterion]]). The sum \(\sum_{n\le x}\lambda_q(n)(\frac1n-\frac1x)\) is the ramp sum with coefficients \(\lambda_q\) divided by \(x\), so the computation in the example gives
\[
\int_1^\infty\sum_{n\le x}\lambda_q(n)\Bigl(\frac1n-\frac1x\Bigr)x^{-s}\,dx=\frac{D(s)}{s(s-1)},\qquad D(s)=\sum_{n\ge1}\lambda_q(n)n^{-s}\qquad(\operatorname{Re}s>1).
\]
Subtracting the transform of the main term \(\log x/\varphi(q)+c_q\) gives Lemma 5 of the criterion: the transform of the prime remainder \(R_q\) is \(\Phi(s)=\bigl(G_q(s)/s-c_q\bigr)/(s-1)\). Here \(G_q\) is built from the logarithmic derivatives of the \(L(s,\psi)\) modulo \(q\) and of the twists \(L(s,\psi\chi_d)\), so the poles of \(\Phi\) in \(\operatorname{Re}s>0\) can lie only at the zeros of these \(L\)-functions. The criterion then uses \(\Phi\), with \(x=e^v\), as a Laplace transform ([[laplace-transform]]).

Mellin transforms appear once more in the main line, in [[choice-of-d]]: \(\Gamma_j(s)L(s,\chi)\) is the Mellin transform of the theta series of \(\chi\), the mollifier is the Mellin transform of a truncation of the theta series of \(\chi\mu\), and their product is controlled at a zero by the three-lines theorem.

## Sources

- Titchmarsh 1948, *Introduction to the Theory of Fourier Integrals*, for Mellin inversion. Davenport 2000, *Multiplicative Number Theory*, for the logarithmic derivative series.
- Liu, *The Rhythm of Primes*, Lemmas 4.4–4.5 (pp. 16–17): the Dirichlet series of \(\lambda_q\) and the transform of \(R_q\); §B.5 and Lemma B.10 (p. 461): the Mellin transform of theta series.
- Lean, commit `72fead10`: `New.integral_primeRemainder` (`New/Reduction/Zeros/PrimeError.lean`; the code writes it as the Laplace transform of \(v\mapsto R_q(e^v)\)); `New.gaussianMellin`, `New.hasMellin_thetaSeries_char` (`Lib/Analytic/DirichletTheta.lean`).
