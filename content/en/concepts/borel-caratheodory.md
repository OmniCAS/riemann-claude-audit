## Statement

Let \(R>0\). Suppose \(f\) is holomorphic in \(|s-c|<R\) and continuous on the closed disc. Set
\[
M=\max_{|s-c|=R}\operatorname{Re}f(s)-\operatorname{Re}f(c).
\]
The maximum principle for the real part gives \(M\ge0\). The Borel–Carathéodory inequality states that for \(0<r<R\),
\[
\max_{|s-c|\le r}|f(s)-f(c)|\le \frac{2r}{R-r}\,M .
\]
An upper bound for the real part on the circle controls the variation of the full complex function from its central value on the smaller disc. If \(f=\log L\) is a holomorphic logarithm of a zero-free holomorphic function, then \(\operatorname{Re}f=\log|L|\). An upper bound for \(|L|\) therefore controls the change in its logarithm on the smaller disc.

## Proof

Put \(h(s)=f(s)-f(c)\), so that \(h(c)=0\) and \(\operatorname{Re}h\le M\) on the disc. If \(M=0\), the real part takes its maximum at an interior point and is constant. Holomorphicity then makes \(h\) constant, hence zero.

If \(M>0\), set \(q(s)=h(s)/(2M-h(s))\). The denominator has real part at least \(M\), so \(q\) is holomorphic in the disc. Since
\[
|2M-h|^2-|h|^2=4M(M-\operatorname{Re}h)\ge0,
\]
we have \(|q|\le1\). As \(q(c)=0\), Schwarz's lemma on the disc of radius \(R\) gives \(|q(s)|\le |s-c|/R\). Solving for \(h=2Mq/(1+q)\) and using \(|1+q|\ge1-|q|\) gives the inequality.

## Examples

Take \(c=3\) and \(R=1\). On \(|s-3|\le1\) we have \(\operatorname{Re}s\ge2\), so \(\zeta\) is holomorphic and non-vanishing. Choose the branch \(f(s)=\log\zeta(s)\) for which \(f(3)\) is real. The absolutely convergent series gives \(|\zeta(s)|\le\zeta(2)=\pi^2/6\). Thus \(M\le\log(\zeta(2)/\zeta(3))\), and \(r=1/2\) gives
\[
\max_{|s-3|\le1/2}|\log\zeta(s)-\log\zeta(3)|
\le 2\log\frac{\zeta(2)}{\zeta(3)}\approx0.6273.
\]
The [[cauchy-estimates|derivative estimate]] at radius \(1/2\) also gives \(|\zeta'(3)/\zeta(3)|\le4\log(\zeta(2)/\zeta(3))\approx1.2547\). A change of logarithm branch adds a constant and leaves both estimates unchanged.

The same method works when a larger disc contains zeros. Take \(c=2+it\) with \(|t|\ge3\), and list the zeros in \(|s-c|\le3/2\) with multiplicity, writing \(N\) for their number. Let \(Q(s)\) be \(\zeta(s)\) divided by the corresponding factors \(s-\rho\). It is holomorphic and zero-free on that closed disc. To bound its modulus, use the larger circle \(|s-c|=7/4\), on which every removed factor has modulus at least \(1/4\). The maximum modulus principle and the integral representation \(\zeta(s)=1/(s-1)+1-s\int_1^\infty\{x\}x^{-s-1}\,dx\) give \(\max_{|s-c|\le3/2}|Q(s)|\le C(1+|t|)4^N\). At the centre, \(|Q(c)|\ge\zeta(2)^{-1}(3/2)^{-N}\), since the absolutely convergent product gives \(|\zeta(c)|\ge1/\zeta(2)\).

The zero count in unit intervals gives \(N=O(\log(2+|t|))\). The inequality for \(\log Q\) after subtraction of its central value gives a bound of \(O(\log(2+|t|))\) in the disc of radius \(5/4\). The derivative estimate with radius \(1/8\) then gives \(\zeta'/\zeta(s)=\sum_\rho(s-\rho)^{-1}+O(\log(2+|t|))\) for \(|s-c|\le9/8\) away from the zeros.

## Role in this problem

The main line does not use this lemma. The bound for \(L'/L\) near \(\operatorname{Re}s=1\) that it needs ([[one-sided-bound]], Theorem 4) is obtained another way: partial summation and the three-lines theorem bound \(|L(s,\chi)|\), Cauchy's estimate bounds the derivative ([[cauchy-estimates]]), and the 3–4–1 inequality bounds \(|L|\) from below. This page is background for the classical zero-free region and for the estimates of logarithmic derivatives in the explicit formula ([[zero-free-region-zeta]]).

## Sources

- Titchmarsh 1939, *The Theory of Functions*, for the Borel–Carathéodory inequality. Titchmarsh 1986, *The Theory of the Riemann Zeta-Function*, for local logarithmic derivative estimates and the classical zero-free region.
- Lean, commit `72fead10`: the bounds near \(\operatorname{Re}s=1\) in the code are in `Lib/Analytic/PrimeNumberTheorem/LFunctionGrowth.lean` and `ZeroFreeRegion.lean` (Liu, Lemmas B.1–B.6, pp. 458–459); neither uses this lemma.
