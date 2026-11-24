## Statement

Let \(R>0\). Suppose \(f\) is holomorphic in the open disc \(|s-c|<R\), continuous on the closed disc, and bounded by \(M\) on \(|s-c|=R\). The Cauchy estimates give, for every integer \(k\ge0\),
\[
\frac{|f^{(k)}(c)|}{k!}\le \frac{M}{R^k}.
\]
The values on a single circle control coefficients of every order. For high-order coefficients, the size of the largest circle available is especially important.

## Proof

First choose \(0<r<R\). Cauchy's formula for derivatives gives
\[
\frac{f^{(k)}(c)}{k!}
=\frac{1}{2\pi i}\int_{|s-c|=r}\frac{f(s)}{(s-c)^{k+1}}\,ds.
\]
By the maximum modulus principle, \(|f|\le M\) inside the disc as well. Multiplying the bound on the integrand by the circle length \(2\pi r\) gives \(M/r^k\). Let \(r\) increase to \(R\).

Suppose \(A\) is meromorphic on a neighbourhood of \(|s-c|\le R\), with just one pole in the closed disc, a simple pole \(p\) of residue \(b\) with \(0<|c-p|<R\). Then \(Q(s)=A(s)-b/(s-p)\) is holomorphic on the disc and
\[
\frac{(-1)^kA^{(k)}(c)}{k!}
=\frac{b}{(c-p)^{k+1}}+E_k,\qquad
|E_k|\le \frac{\max_{|s-c|=R}|Q(s)|}{R^k}.
\]
The first term is the geometric expansion of the principal part. Relative to its modulus, the error decreases at the rate \((|c-p|/R)^k\). If two poles are tied for nearest, one can subtract both principal parts before estimating the remainder.

For a meromorphic function that is real on the real axis, a nearest conjugate pair has conjugate residues. Write one pole as \(p\), put \(c-p=d e^{i\varphi}\) and \(b=|b|e^{i\alpha}\), and take \(c\) real. Adding the two principal contributions gives
\[
2|b|d^{-k-1}\cos\bigl(\alpha-(k+1)\varphi\bigr).
\]
The exponential factor has the same size as for a single pole, but the cosine can be small and can change sign. A one-sided lower bound thus needs both control of the remainder and a choice of orders on which the cosine is positive and bounded away from zero. The circle estimate supplies control of the remainder.

## Examples

Take \(A(s)=\zeta(s)\) and \(c=2\). From \(\zeta(s)=s\int_1^\infty\lfloor x\rfloor x^{-s-1}\,dx\) for \(\operatorname{Re}s>1\), one obtains
\[
Q(s)=\zeta(s)-\frac1{s-1}
=1-s\int_1^\infty \{x\}x^{-s-1}\,dx ,
\]
where \(\{x\}=x-\lfloor x\rfloor\). The right side is holomorphic for \(\operatorname{Re}s>0\) and gives \(|Q(s)|\le1+|s|/\operatorname{Re}s\). On \(|s-2|=3/2\) we have \(\operatorname{Re}s\ge1/2\) and \(|s|\le7/2\), so \(M=8\) suffices.

Each Taylor coefficient of \(\zeta(2-w)\) receives a contribution of \(1\) from \((1-w)^{-1}\), and the remaining contribution is at most \(8(2/3)^k\) in modulus. For example, the coefficient of order \(10\) differs from \(1\) by less than \(0.139\), and the coefficient of order \(12\) differs by less than \(0.062\). Removing the known pole makes the larger circle available.

The Dirichlet series gives a second view of the example. For \(|w|<1\), expand \(n^{-2+w}=n^{-2}e^{w\log n}\) term by term. This gives \(\sum_{n\ge1}n^{-2}(\log n)^k/k!\) as the coefficient of order \(k\), with absolute convergence on compact subsets justifying the expansion. The coefficients are non-negative, and the bound after subtracting the principal part shows that they approach \(1\), with an explicit error. Applying the circle estimate directly to \(\zeta(2-w)\) would require a radius less than \(1\), which makes the radius factor in the upper bound grow with the order.

## Role in this problem

In the [[mellin-transform-chebyshev|Mellin transforms of the smoothed sums]], the principal part at \(s=1\) has already been cancelled, so the remaining poles record zeros of the \(L\)-functions. The [[windowed-landau-pole-data|high-order coefficient estimates]] in [the proof route](#/book/part-statement) choose a real centre so that the nearest poles consist of a real pole or a conjugate pair. After their principal parts are removed, the Cauchy estimates bound the remainder on a smaller exponential scale. For a real pole the residue determines the sign of the leading term. For a conjugate pair the leading term oscillates with \(k\), and the proof selects orders where it is positive and large enough to compare with the one-sided bound on the window. This comparison enters the [[windowed-landau-criterion|windowed criterion]].

The radius must also keep the closed disc inside the domain of meromorphic continuation. Once the remainder is holomorphic there, it has a finite bound on the circle. This bound can depend on the centre and radius but is independent of the order of the coefficient. As the order grows, the strict difference in radii determines which contribution is larger.

## Sources

Ahlfors 1979, *Complex Analysis*, for the derivative formula and Cauchy estimates. Titchmarsh 1986, *The Theory of the Riemann Zeta-Function*, for the integral representation after removing the pole. paper-adriazola-route §2.3 for nearest principal parts and high-order coefficients.
