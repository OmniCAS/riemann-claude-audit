## Statement

The [[li-criterion|coefficient criterion]] has a counterpart in approximation theory. For real \(y\), put \(\{y\}=y-\lfloor y\rfloor\). For \(0<a<1\) define
\[
f_a(x)=\{a/x\}-a\{1/x\},\qquad 0<x<1.
\]
Let \(\mathcal B\) be the closed linear span of these functions in \(L^2((0,1),dx)\). The [[riemann-hypothesis|Riemann Hypothesis]] holds if and only if the constant function \(1\) lies in \(\mathcal B\), or equivalently, if and only if \(\mathcal B=L^2((0,1),dx)\). Closure is in the square-integral norm. Thus membership requires finite linear combinations with arbitrarily small error.

## Proof

Put \(Uf(s)=\int_0^1 f(x)x^{s-1}\,dx\). At each point of \(\operatorname{Re}s>1/2\), this integral is a continuous linear functional of \(f\), since \(\int_0^1 x^{2\operatorname{Re}s-2}\,dx<\infty\). Integrating the fractional parts gives
\[
Uf_a(s)=\frac{a-a^s}{s}\zeta(s),\qquad U1(s)=\frac1s.
\]
For the first identity, start with \(\operatorname{Re}s>1\), expand the two floor functions, and write \(\lfloor a/x\rfloor\) as the sum of the indicators of \(0<x\le a/n\). Integration term by term gives the formula, which then extends holomorphically. At \(s=1\) its value is \(-a\log a\). If \(\rho\) is a zero in the right half-plane, then \(Uf_a(\rho)=0\). Continuity makes the transform of every function in the closure vanish there, whereas \(U1(\rho)\ne0\).

Sufficiency uses the half-plane invariant subspace theorem. Substituting \(x=e^{-u}\) turns \(U\) into the Laplace transform of \(e^{-u/2}f(e^{-u})\) and identifies \(L^2(0,1)\) with the square-integrable Hardy space on \(\operatorname{Re}s>1/2\). Extend \(f_a\) by zero for \(x\ge1\). For \(0<b<1\), the compression \(f_a(x/b)=f_{ab}(x)-af_b(x)\) holds almost everywhere and corresponds to multiplication by \(b^s\) on the transform side. The closed span is invariant under all these multipliers. The invariant subspace theorem writes it as the full space multiplied by a common inner factor.

This step can also be reduced to the disk theorem. Write \(b=e^{-v}\) and integrate the multipliers \(e^{-vs}\) against \(e^{-v/2}\,dv\) for \(v>0\). The closed subspace is thus invariant under multiplication by \(1/(s+1/2)\), and hence by \(1-2/(s+1/2)\). This fractional linear function maps the half-plane onto the disk. In the disk the theorem classifies closed subspaces of the square-integrable analytic functions that are invariant under multiplication by the coordinate.

The zeros of the inner factor must be common zeros of all \(Uf_a\). The formula shows that the common zeros are exactly those of \(\zeta\) in the half-plane. Each nonzero \(Uf_a\) extends holomorphically across finite boundary points, so a singular measure on the finite boundary could only be supported on isolated boundary zeros. Such a measure would have atoms. An atom forces faster-than-power decay on a normal approach, incompatible with a finite-order zero of a holomorphic function. An exponential inner factor at infinity would force the inverse transforms to vanish near \(u=0\). In fact \(f_a(x)=a\) for \(\max(a,1/2)<x<1\), which rules out that factor as well. Under the Riemann Hypothesis the inner factor is therefore constant and the span is dense.

## Examples

Take \(a=1/2\). The function \(f_{1/2}(x)\) is \(1/2\) when \(\lfloor1/x\rfloor\) is odd and zero when it is even, since \(2f_{1/2}(x)=\lfloor1/x\rfloor-2\lfloor1/(2x)\rfloor\). The intervals with odd floor have total length
\[
\sum_{j\ge0}\left(\frac1{2j+1}-\frac1{2j+2}\right)=\log2.
\]
The best approximation to \(1\) using this function alone is \(2f_{1/2}\), which equals \(1\) on precisely those intervals. The squared error is \(1-\log2\approx0.30685\).

Now take \(a=1/3\). With \(m=\lfloor1/x\rfloor\), one has \(f_{1/3}(x)=(m-3\lfloor m/3\rfloor)/3\), so its interval values are \(0,1/3,2/3\). For example, on \(1/3<x<1/2\) the first function vanishes and the new one is \(2/3\), on an interval of length \(1/6\). The new parameter lets a finite combination change the error left on that interval. It also changes the approximation on many other intervals, so the optimal coefficients depend on the full square integral.

## Role in this problem

A zero off the critical line gives a continuous linear functional that obstructs approximation. The next [[weil-positivity-criterion|positivity criterion]] also uses test functions, with the location of the zeros governing the sign of a quadratic form. The [[mellin-transform-chebyshev|transform of smoothed prime sums]] in [the proof route](#/book/part-statement) detects zeros through poles of an integral transform.

## Sources

- Nyman 1950 for the half-plane invariant subspace method and approximation criterion.
- Beurling 1955, *A closure problem related to the Riemann zeta-function*, for the closure theorem and its connection to zero-free half-planes.
- Báez-Duarte 2003, *A strengthening of the Nyman–Beurling criterion for the Riemann hypothesis*, for the square-integral formulation and its strengthening with discrete parameters.
