## Statement

Let \(\mu\) be a non-negative, locally finite measure on \([0,\infty)\). Let \(\sigma_c\) be the abscissa of convergence on the real axis of
\[
F(s)=\int_{[0,\infty)}e^{-su}\,d\mu(u).
\]
If \(\sigma_c\) is finite, \(F\) is holomorphic for \(\operatorname{Re}s>\sigma_c\) and has no holomorphic continuation to a neighbourhood of the real point \(s=\sigma_c\). This is Landau's theorem for non-negative coefficients. The conclusion about continuation holds even if the integral has a finite value at \(\sigma_c\).

With \(d\mu(u)=g(u)\,du\), this is the [[laplace-transform|Laplace transform]] version for non-negative functions. If \(g\) is non-negative only for large \(u\), discard a finite initial segment, whose transform is entire. For a [[dirichlet-series|Dirichlet series]] \(\sum_{n\ge1}a_n n^{-s}\) with \(a_n\ge0\), put mass \(a_n\) at each \(u=\log n\). On the real axis convergence is then absolute, so both abscissae coincide. Such a series with a finite abscissa must be singular there.

## Proof

In the half-plane of convergence, the integral still converges absolutely and locally uniformly after multiplication of the integrand by any fixed power of \(u\). To dominate that factor, use the exponential weight at a point with slightly smaller real part still in the half-plane of convergence. At \(\sigma>\sigma_c\), the Taylor coefficients of \(F(\sigma-z)\) are therefore
\[
b_k=\frac{1}{k!}\int_{[0,\infty)}u^ke^{-\sigma u}\,d\mu(u)\ge0.
\]

Suppose \(F\) extends holomorphically to \(|s-\sigma_c|<\delta\) with \(\delta>0\). Take \(\sigma=\sigma_c+\delta/4\). The disc of radius \(\delta/2\) about \(\sigma\) lies in the continuation disc, so the Taylor series converges at \(z=3\delta/8\). Since \(z\) is positive, monotone convergence gives the following identity with a finite left-hand side.
\[
\sum_{k=0}^\infty b_k z^k
=\int_{[0,\infty)}e^{-(\sigma-z)u}\,d\mu(u)<\infty .
\]
But \(\sigma-z=\sigma_c-\delta/8\) lies to the left of the abscissa of convergence. This is a contradiction.

## Examples

Let \(\chi_4\) be the non-principal character modulo \(4\). It takes value zero on even integers and values \(1\) and \(-1\) on integers congruent to \(1\) and \(3\), respectively. For \(\operatorname{Re}s>1\),
\[
\zeta(s)L(s,\chi_4)=\sum_{n\ge1}b_n n^{-s},
\qquad b_n=\sum_{d\mid n}\chi_4(d).
\]
The coefficients \(b_n\) form a multiplicative function. At \(p^j\) the value is \(\sum_{\ell=0}^j\chi_4(p)^\ell\), which is \(1\), \(j+1\), or \(0\). For example, \(b_3=1-1=0\), \(b_5=1+1=2\), and \(b_9=1-1+1=1\). All coefficients are non-negative, and \(b_{m^2}\ge1\). At \(s=1/2\), the terms at squares therefore contribute at least the divergent sum \(\sum_{m\ge1}1/m\). The abscissa lies between \(1/2\) and \(1\).

If \(L(1,\chi_4)=0\), this zero would cancel the only pole of \(\zeta\), making the product entire. The non-negative coefficient theorem forces a singularity at its abscissa of convergence. Thus \(L(1,\chi_4)\ne0\).

The alternating series shows where positivity matters. Summation by parts gives convergence of \(\sum_{n\ge1}(-1)^{n-1}n^{-s}\) for \(\operatorname{Re}s>0\), while at \(s=0\) the terms have modulus \(1\), so its abscissa is \(0\). Its continuation is \((1-2^{1-s})\zeta(s)\), holomorphic at \(s=0\) with value \((1-2)(-1/2)=1/2\). The signed coefficients permit cancellation, and the interchange justified by monotone convergence in the proof is no longer available.

## Role in this problem

For the [[smoothed-chebyshev-functions|smoothed error]] \(G(x)\), suppose \(G(x)\le Cx^\theta\) for all sufficiently large \(x\), with \(0<\theta<1\). Apply the theorem to the eventually non-negative function \(Ce^{\theta u}-G(e^u)\). Its transform is \(C/(s-\theta)\) minus the transform of \(G\). If its abscissa were greater than \(\theta\), it would have to be a real pole of the difference. Such a pole can only come from the transform of \(G\), whose real residues are positive. The difference would then tend to negative infinity as the real axis approaches the pole from the right. Discarding a finite initial segment changes only an entire term, and an integral of a non-negative function cannot diverge that way. The transform is therefore holomorphic for \(\operatorname{Re}s>\theta\), where it can have no poles from zeros of \(\zeta\), as in [[non-windowed-criterion]].

The bound \(G(x)=O(x)\) supplies the initial half-plane of convergence. If the abscissa is negative infinity, the integral itself gives an entire function, and the required holomorphy follows at once.

The [[windowed-landau-criterion|windowed criterion]] of [the proof route](#/book/part-statement) starts from an upper bound on a sequence of intervals. The monotone convergence argument needs non-negativity on a whole tail. In the windowed case, individual high-order coefficients have integral kernels concentrated near a window, and poles give lower bounds that can be compared with upper bounds from the integrals.

## Sources

Landau 1905, *Über einen Satz von Tschebyschef*, for the singularity theorem for integrals of non-negative functions. Widder 1941, *The Laplace Transform*, for the integral form. Montgomery–Vaughan 2007, *Multiplicative Number Theory I*, for non-negative series and non-vanishing for real characters. paper-adriazola-route §2.3 for the relation between the classical and windowed arguments.
