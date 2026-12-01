## Statement

The prime number theorem for fixed modulus uses non-vanishing on a line. To estimate a family of moduli one needs to know how far an integration contour can move to its left. There is an absolute, effectively computable \(c>0\) such that for every primitive character \(\chi\) modulo \(q\ge3\), the region
\[
\sigma\ge1-\frac{c}{\log(q(|t|+2))},\qquad s=\sigma+it,
\]
is free of zeros of \(L(s,\chi)\), with one possible exception. If \(\chi\) is real, there may be one simple real zero in the region. It is less than \(1\). The constant can be reduced to keep the region in \(\sigma>\tfrac12\). For an imprimitive character one can first apply the result with its conductor. The extra Euler factors are nonzero in \(\sigma>0\). The case of modulus \(1\) is given by the [[zero-free-region-zeta|zero-free region for the zeta function]].

## Proof

The classical proof starts with
\[
3+4\operatorname{Re}z+\operatorname{Re}(z^2)
=2(1+\operatorname{Re}z)^2\ge0
\]
for \(|z|=1\). Insert \(z=\chi(n)n^{-it}\), multiply by \(\Lambda(n)n^{-\sigma}\), and sum. When \(\chi(n)=0\), the left side is still positive. For \(\sigma>1\) the result is
\[
0\le -3\frac{\zeta'}{\zeta}(\sigma)
-4\operatorname{Re}\frac{L'}{L}(\sigma+it,\chi)
-\operatorname{Re}\frac{L'}{L}(\sigma+2it,\chi^2).
\]
In the expansion of the logarithmic derivatives, a proposed zero \(\beta+it\) contributes \(-4/(\sigma-\beta)\) in the second term. Other zeros contribute nonpositively to the upper bound, and the gamma factors, conductors and local factors contribute \(O(\log(q(|t|+2)))\). The pole in the first term contributes \(3/(\sigma-1)\). If \(\chi^2\) is non-principal, the third term has no pole. Take \(\sigma-1\) to be a sufficiently small positive multiple of the reciprocal logarithm, and \(1-\beta\) smaller still. The negative term then dominates the upper bound.

When \(\chi^2\) is principal, the third term contributes a pole as well. If \(|t|\) is larger than a constant multiple of the scale just used, its contribution, governed by \(\operatorname{Re}(1/(\sigma-1+2it))\), still leaves a contradiction. At low height one uses the logarithmic derivative of \(\zeta(s)L(s,\chi)\) on the real axis. Its negative has nonnegative coefficients and there is just one pole. Two zeros counted with multiplicity sufficiently close to \(1\) at low height would contribute more than that pole. Non-real zeros come in conjugate pairs, leaving only the possibility of one real simple zero.

For heights \(|t|\le T\), the curved region contains a vertical strip of width \(c/\log(q(T+2))\). Thus each non-exceptional zero below the truncation height satisfies
\[
|x^\rho|\le x\exp\!\left(-\frac{c\log x}{\log(q(T+2))}\right).
\]
Increasing the height reduces the truncation error in the explicit formula but weakens this exponential decay. Balancing the two gives the classical prime number theorem error. At fixed conductor, taking \(\log T\) of order \(\sqrt{\log x}\) puts the two exponents on the same scale.

## Examples

Take the order-four character modulo \(5\) with \(\chi(2)=i\). Its square takes the value \(-1\) at \(2\), so the third term has no principal pole. For instance, with \(t=0\), the values of \(z\) at \(n=2,4,16\) are \(i,-1,1\) and the nonnegative expression has values \(2,0,8\), respectively. The width at \(t=0\) is \(c/\log10\approx0.4343c\). At \(t=18\) it is \(c/\log100\approx0.2171c\). Even in this small example the guaranteed width halves with increasing height.

For several characters, compute the width from the conductor of each one. Inducing to a larger modulus does not move the zeros of a primitive function to the right.

## Role in this problem

The region approximates the right boundary of the zero set unconditionally by a strip whose width decreases with height and conductor; it gives the error term of the prime number theorem in progressions, with the possible real zero subject to [[exceptional-zero-landau-page|uniqueness across moduli]]. The code uses a much cruder region, which the same trigonometric inequality gives directly: for a character \(\chi\) modulo \(N\) and large \(l\) with \(N\le e^l\), \(L(s,\chi)\), with the pole removed, has no zero with \(\operatorname{Re}s\ge1-l^{-25}\), \(|s|\le e^l\), and its logarithmic derivative is at most \(2l^{25}\) there; for a real character the points near \(1\) are handled by \(L(1,\chi)\ne0\) and continuity, so how large \(l\) must be depends on \(\chi\). This suffices for a fixed modulus (Theorem 4 of [[one-sided-bound]]), and for the moduli \(M_0^k\) of Theorem 3 of [[existence-of-data]], whose real characters all come from the single modulus \(M_0^2\); the code proves that theorem with Newman's contour method. The book's proof of the same theorem goes through the [[siegel-walfisz|Siegel–Walfisz theorem]] instead, which uses the classical region above together with [[siegel-theorem|Siegel's theorem]].

## Sources

Davenport 2000. Montgomery–Vaughan 2007. Iwaniec–Kowalski 2004. Lean, commit `72fead10`: `New.norm_logDeriv_entireL_le` and `New.eventually_norm_logDeriv_entireL_le` in `Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean`, with the growth bound `New.norm_regularL_le_sq` in `Lib/Analytic/PrimeNumberTheorem/LFunctionGrowth.lean`; `New.eventually_norm_logDeriv_entireL_le_near_one` in `Lib/Analytic/Primes.lean` (the version uniform in the moduli \(M_0^k\)).
