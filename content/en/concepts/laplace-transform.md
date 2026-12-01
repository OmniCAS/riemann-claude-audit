## Definition

Under \(x=e^u\), dilation in the preceding [[mellin-transform|Mellin integral]] becomes translation. For a locally integrable function \(g\) on \([0,\infty)\), its **one-sided Laplace transform** is the improper integral
\[
F(s)=\lim_{V\to\infty}\int_0^V g(u)e^{-su}\,du.
\]
With \(g(u)=H(e^u)\), this equals \(\int_1^\infty H(x)x^{-s-1}\,dx\). The interval \([a,b]\) (\(1\le a<b\)) becomes \([\log a,\log b]\), and the power \(x^\beta\) becomes the exponential \(e^{\beta u}\).

If the integral converges at \(s_0\), it converges for \(\operatorname{Re}s>\operatorname{Re}s_0\). The infimum of the real parts of the points of convergence is the **abscissa of convergence** \(\sigma_c\), which may be infinite. Absolute convergence has its own abscissa \(\sigma_a\ge\sigma_c\). For instance, \(g(u)=O(e^{au})\) implies \(\sigma_a\le a\). Convergence on either boundary is a separate question.

## Proof

Suppose the original integral converges at \(s_0\). Its primitive \(B(v)=\int_0^v g(u)e^{-s_0u}\,du\) is bounded. Integration by parts on a finite interval, followed by passage to the limit, gives
\[
F(s)=(s-s_0)\int_0^\infty B(u)e^{-(s-s_0)u}\,du
\qquad(\operatorname{Re}s>\operatorname{Re}s_0).
\]
The integral on the right converges absolutely and locally uniformly. Hence \(F\) is holomorphic in \(\operatorname{Re}s>\sigma_c\). Inserting \((-u)^k\) in the original integral and integrating by parts in the same way gives uniform convergence on compact subsets, since a polynomial times a decaying exponential is integrable. This justifies \(F^{(k)}(s)=\int_0^\infty (-u)^k g(u)e^{-su}\,du\).

## Examples

Take \(g(u)=e^u\cos u\). In \(\operatorname{Re}s>1\), write the cosine as a sum of two complex exponentials and integrate each term to obtain
\[
F(s)=\frac12\left(\frac{1}{s-1-i}+\frac{1}{s-1+i}\right)
=\frac{s-1}{(s-1)^2+1}.
\]
In particular, \(F(3/2)=\tfrac12/(\tfrac14+1)=\tfrac25\). At the real point \(s=1\), the truncated integral is \(\sin V\), which has no limit. The half-plane property gives \(\sigma_c=1\), while the rational function is holomorphic at the real point \(1\) and has poles at \(1\pm i\). This distinction matters when considering the abscissa of convergence for a non-negative function. Even where the continuation has a boundary value, convergence of the original integral is a separate question.

Oscillation can also make the two abscissae differ. For \(g(u)=\sin(e^u)\), put \(v=e^u\) to obtain \(\int_1^\infty v^{-s-1}\sin v\,dv\). For \(\operatorname{Re}s>-1\), the factor \(v^{-s-1}\) tends to zero and its derivative is integrable, so integration by parts gives convergence. Absolute convergence holds exactly for \(\operatorname{Re}s>0\). For the other direction, take a fixed-length subinterval in each period on which \(|\sin v|\ge1/2\) and compare the absolute integral from below with a divergent series. At \(s=0\) the integral is conditionally convergent, illustrating the scope of the integration-by-parts proof.

At the real point \(s=-1\), the truncated integral is \(\cos 1-\cos V\), with \(V\) the upper limit after substitution. This has no limit, so the half-plane property gives \(\sigma_c=-1\), while \(\sigma_a=0\).

For the [[chebyshev-functions|Chebyshev function]] \(\psi(x)=\sum_{n\le x}\Lambda(n)\), write \(\psi(e^u)=\sum_n\Lambda(n)\mathbf 1_{[\log n,\infty)}(u)\). For \(\operatorname{Re}s>1\), termwise integration from each \(\log n\) to infinity gives a factor \(n^{-s}/s\), so
\[
\int_0^\infty\bigl(\psi(e^u)-e^u\bigr)e^{-su}\,du
=-\frac{\zeta'(s)}{s\zeta(s)}-\frac{1}{s-1}.
\]
Subtracting \(e^u\) cancels the pole at \(s=1\). The remaining poles in the right half-plane record the zeros of \(\zeta\) there.

## Role in this problem

The one-sided criterion writes the transform of the prime remainder as a Laplace transform: with \(E(v)=R_q(e^v)\), \(\Phi(s)=\int_0^\infty E(v)e^{(1-s)v}\,dv\) for \(\operatorname{Re}s>2\), which is the transform of [[mellin-transform]] in the variable \(x=e^v\). Lemma 8 of [[one-sided-criterion]] is Landau's lemma in Laplace form: the Laplace transform of a positive measure cannot be continued holomorphically to the real point at its abscissa of convergence ([[landau-nonnegative-coefficients]]). Proposition 9 applies it to the measure with density \(Ke^{\beta v}-E(v)e^v\ge0\). Besides a growth condition on \(E\), its hypotheses are that \(\Phi\) continues meromorphically to \(\operatorname{Re}s>0\) with at most simple poles, that the residue \(r(x)\) of \(\Phi\) is \(\ge0\) at every real \(x>\beta\), and the one-sided bound \(E(v)\le e^{(\beta-1)v}\) for large \(v\); it deduces that \(\Phi\) is holomorphic on \(\operatorname{Re}s>\beta\). Without the condition on the residues at real points the conclusion fails, since a pole with negative residue at a real point is compatible with the one-sided bound.

The same transform is used for the prime number theorem for the remainders ([[one-sided-bound]], Theorem 4). The Tauberian theorem there reads one Taylor coefficient of the transform at a far real point: by the differentiation formula above it is a mean of \(E\) against a Gamma density concentrated at a given point, and so close to the value of \(E\) there.

## Sources

- Widder 1941, *The Laplace Transform*, for the abscissa of convergence and the differentiation formula. Davenport 2000, *Multiplicative Number Theory*, for the integral of the Chebyshev function.
- Liu, *The Rhythm of Primes*, Lemma 4.5 (p. 17), Lemmas 5.1–5.4 and Proposition 5.5 (pp. 19–20), §B.3 (p. 459).
- Lean, commit `72fead10`: `New.IsPolar` (`Lib/Analytic/EntireLFunction.lean`); `New.exists_Ioi_subset_integrableExpSet_of_analyticAt`, `New.IsPolar.landau` (`Lib/Analytic/Landau.lean`); `New.iteratedDeriv_transform`, `New.eventually_abs_le_inv_pow_of_transform` (`Lib/Analytic/PrimeNumberTheorem/Tauberian.lean`).
