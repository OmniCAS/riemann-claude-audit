## Statement

[[hasse-weil-bound|Point bounds]] can also be expressed as oscillatory sums over a finite field. Let \(q\) be odd and \(\eta:\mathbb F_q^\times\to\{1,-1\}\) its quadratic character, extended by \(\eta(0)=0\). If \(f\in\mathbb F_q[X]\) is squarefree of degree \(d\ge1\), the **quadratic character sum bound** is
\[
\left|\sum_{x\in\mathbb F_q}\eta(f(x))\right|\le(d-1)\sqrt q .
\]
The squarefree condition can be relaxed by first stripping square factors and treating their zeros separately. If \(f\) itself is a square then every nonzero value contributes \(1\), and the sum is generally of order \(q\).

## Proof

For each \(x\), the equation \(y^2=f(x)\) has \(1+\eta(f(x))\) solutions. Let \(C\) be the smooth projective completion and \(n_\infty\) its number of rational points above infinity. Then
\[
\#C(\mathbb F_q)=q+n_\infty+\sum_x\eta(f(x)).
\]
Projection onto the horizontal coordinate gives a degree-two map to \(\mathbb P^1\). The finite branch points are the \(d\) geometric roots of \(f\), and infinity is a branch point when \(d\) is odd. The ramification is tame in odd characteristic. The ramification formula gives \(2g=d-1\) for odd \(d\) and \(2g=d-2\) for even \(d\).

For odd \(d\) there is one point at infinity and it is rational, so the character sum equals the point-count deviation. For even \(d=2m\), set \(t=1/x\) and replace \(y\) by \(t^m y\). At \(t=0\) the equation says that the square of the new coordinate is the leading coefficient of \(f\). Thus \(n_\infty\) is zero or two, and the sum is at most \((d-2)\sqrt q+1\) in absolute value. Both cases give the stated bound.

The same point-counting argument gives a useful exact identity. For \(a,b\in\mathbb F_q\) with \(a\ne b\), one has \(\sum_x\eta((x-a)(x-b))=-1\). To see this directly, put \(u=2x-a-b\) and \(v=2y\). Then \(y^2=(x-a)(x-b)\) becomes
\[
(u-v)(u+v)=(a-b)^2.
\]
The right side is nonzero. Each \(w=u-v\in\mathbb F_q^\times\) determines \(u+v=(a-b)^2/w\) and hence \(u,v\) uniquely. There are \(q-1\) affine points, and subtracting the \(q\) constant contributions gives \(-1\). If \(a=b\), the expression is a square everywhere and zero only at \(x=a\), so the sum is \(q-1\). Thus two distinct translates of the quadratic character have small inner product, while a translate has a large squared norm. These two contributions behave differently in weighted averages.

The geometric method also handles additive weights. If \(\psi\) is nontrivial and \(f\) has degree \(1\le d<p=\operatorname{char}\mathbb F_q\), then \(|\sum_x\psi(f(x))|\le(d-1)\sqrt q\). For the standard trace character, take the corresponding additive component of the cover \(z^p-z=f(x)\). The other nontrivial characters are obtained by multiplying \(f\) by a nonzero constant. The rank-one sheaf ramifies only at infinity, with wild conductor index \(d\). The compactly supported Euler characteristic formula gives dimension \(d-1\) in degree one, and the other degrees vanish. The weighted trace formula expresses the sum using \(d-1\) eigenvalues, each of modulus at most \(\sqrt q\).

## Examples

Over \(\mathbb F_5\), take \(f(X)=X^3+X\). Its values on the five inputs are \(0,2,0,0,3\), and the nonzero squares are \(1,4\). Hence
\[
\sum_{x\in\mathbb F_5}\eta(x^3+x)=0-1+0+0-1=-2 .
\]
Adding the five constant contributions and the single point at infinity gives \(4\) points on \(E(\mathbb F_5)\), as in the direct enumeration. For an even degree, take \(f(X)=X^2-1\) over the same field. The character values are \(1,0,-1,-1,0\), so the sum is \(-1\). The genus is zero and the two points at infinity compensate for this deviation, giving \(6\) projective points.

## Role in this problem

Taking absolute values term by term gives only a bound of order \(q\). Geometry gives a square-root bound through the curve's Frobenius eigenvalues. Accounting for the weighted contribution of each point directly in cohomology is the basis of the more general trace formula and of averaging over families. In the [part on the sources of the argument](#/book/part-origins) in the proof route, the [[stepanov-method|auxiliary-function method]] turns the same question into one of poles and high-order vanishing. The [[jacobi-sums-over-primes|character averages]] in the [part on host fields and auxiliary primes](#/book/part-host) likewise require cancellation, over primes subject to congruence conditions.

## Sources

Weil 1948. Lidl–Niederreiter 1997 (*Finite Fields*). Iwaniec–Kowalski 2004.
