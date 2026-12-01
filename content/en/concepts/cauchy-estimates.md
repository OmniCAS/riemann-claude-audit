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

The main line uses Cauchy's estimates twice in the prime number theorem for the remainders ([[one-sided-bound]], Theorem 4). The first bounds the derivative of an \(L\)-function near the line \(\operatorname{Re}s=1\): for large \(l\) (and modulus at most \(e^l\)), \(|L(s,\chi)|\le l^2\) on \(\operatorname{Re}s\ge1-1/l\), \(|s|\le3e^l\) (times \((s-1)/s\) for a principal character), and Cauchy's estimate on discs of radius \(1/(2l)\) bounds the derivative by \(2l^3\). This bound on the derivative carries the lower bound that the 3–4–1 inequality gives in \(\operatorname{Re}s>1\) across the line \(\operatorname{Re}s=1\), which yields the zero-free region \(\operatorname{Re}s\ge1-l^{-25}\) (\(|s|\le e^l\)) and the bound \(|L'/L|\le2l^{25}\) there (with the pole removed). The second is in the Tauberian theorem: one Taylor coefficient of the transform at a far real point is close to the value of the remainder at a given point ([[laplace-transform]]), and it is small by Cauchy's estimate on a disc that reaches to the left of \(\operatorname{Re}s=1\); comparing the two gives \(|R_q(y)|\le(\log y)^{-B}\).

## Sources

- Ahlfors 1979, *Complex Analysis*, for the derivative formula and Cauchy estimates. Titchmarsh 1986, *The Theory of the Riemann Zeta-Function*, for the integral representation after removing the pole.
- Liu, *The Rhythm of Primes*, Theorems 6.3 and 6.5 (pp. 22–23), Lemmas B.4–B.6 (pp. 458–459), §B.3 (p. 459).
- Lean, commit `72fead10`: `New.norm_deriv_regularL_le` (`Lib/Analytic/PrimeNumberTheorem/LFunctionGrowth.lean`); `New.norm_logDeriv_regularL_le`, `New.eventually_norm_logDeriv_entireL_le` (`Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean`); `New.norm_iteratedDeriv_dslope_le`, `New.eventually_abs_le_inv_pow_of_transform` (`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`).
