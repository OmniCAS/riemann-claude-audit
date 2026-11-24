## Statement

A **character family** \(\mathcal F\) consists of finitely many admissible Dirichlet characters \(\chi_i\) (modulo \(N_i\); admissible means that \(N_i=1\) and \(\chi_i\) is trivial, or that \(\chi_i\) is non-principal) with positive weights \(a_i>0\). Its weighted smoothed Chebyshev function is
\[
G_{\mathcal F}(x)=\sum_ia_i\,G_{\chi_i}(x),
\]
where \(G_{\chi}\) are the [[smoothed-chebyshev-functions|smoothed Chebyshev functions]] and the trivial character modulo \(1\) gives \(G\). The characters need not be primitive, and \(G\) need not occur.

Theorem (windowed Landau criterion). Let \(\mathcal F\) be a character family, \(0<\theta<1\), \(\lambda>1\), and \(C\) real. If for arbitrarily large \(Y\)
\[
G_{\mathcal F}(x)\le Cx^\theta\qquad\text{for all }x\in[Y,Y^\lambda],
\]
then \(L(s,\chi_i)\neq0\) for every \(i\) and every \(\operatorname{Re}s>\theta\) (for the trivial character: \(\zeta(s)\neq0\), \(s\neq1\)). The pointwise bound on windows can be replaced by the integrated hypothesis \((\mathrm{IW})_{\theta,\lambda}\) ([[windowed-landau-pole-data]]).

In the language of [[windows-of-exponent|windows]]: if the set \(\{x:G_{\mathcal F}(x)\le Cx^\theta\}\) has windows of exponent \(\lambda\), then every L-function of the family is non-zero on \(\operatorname{Re}s>\theta\). Its contrapositive is a statement about oscillation: if some \(L(s,\chi_i)\) of the family has a zero in \(\operatorname{Re}s>\theta\), then for every \(\lambda>1\) and every \(C\), every sufficiently distant window \([Y,Y^\lambda]\) contains an \(x\) with \(G_{\mathcal F}(x)>Cx^\theta\).

## Proof

We check that \(H=G_{\mathcal F}\) gives a pole datum and apply [[windowed-landau-pole-data|the theorem on one-sided bounds on windows]].

\(H\) is a finite combination of piecewise continuous functions, hence measurable; by Proposition 1(d) of [[smoothed-chebyshev-functions]], \(|H(x)|\le Bx^2\). By [[mellin-transform-chebyshev]], for \(\operatorname{Re}s>2\),
\[
\int_1^\infty H(x)x^{-s-1}\,dx=A(s):=\sum_ia_i\cdot\tfrac12\bigl(F_{\chi_i}(s)+F_{\bar\chi_i}(s)\bigr),
\]
and \(A\) is meromorphic on \(\mathbb C\) and holomorphic at \(s=1\). Let \(Z\) be the set of points of \(\operatorname{Re}s>0\) at which some \(L(s,\chi_i)\) or \(L(s,\bar\chi_i)\) vanishes, that is, the zeros of the L-functions of the family and their conjugates. For a non-principal character \(L(s,\chi)\) is entire, and so is \((s-1)\zeta(s)\); none of them vanishes identically, so \(Z\) has no accumulation point in \(\operatorname{Re}s>0\), and \(A\) is holomorphic on \(\{\operatorname{Re}s>0\}\setminus Z\). At \(\rho\in Z\), \(A\) has a simple pole with residue
\[
c_\rho=\frac{S_\rho}{\rho(1-\rho)},\qquad S_\rho=\sum_ia_i\cdot\tfrac12\bigl(m_{\chi_i}(\rho)+m_{\bar\chi_i}(\rho)\bigr)>0,
\]
because every order is non-negative, at least one is positive, and every \(a_i>0\). The L-functions have no zeros on \(\operatorname{Re}s\ge1\) ([[l-nonvanishing-re-one]], [[zeta-nonvanishing-re-one]]), so a real \(\rho\in Z\) lies in \((0,1)\), \(\rho(1-\rho)>0\), and \(c_\rho>0\). Thus \((H,A,Z)\) is a pole datum. The pointwise hypothesis implies \((\mathrm{IW})_{\theta,\lambda}\) (the corollary of the window theorem), and the window theorem gives \(\operatorname{Re}\rho\le\theta\) for every \(\rho\in Z\).

Finally let \(\operatorname{Re}s>\theta\). If \(\operatorname{Re}s\ge1\), \(L(s,\chi_i)\neq0\) is classical; if \(\operatorname{Re}s<1\) and \(L(s,\chi_i)=0\), then \(s\in Z\), contradicting \(\operatorname{Re}s\le\theta\).

### Which positivity is used

The proof uses three "positive" things: the one-sided upper bound; the weights \(a_i>0\), which make the zeros of different L-functions add up in \(S_\rho\) without cancelling; and the sign of the residues at real zeros, which comes from the kernel \(\frac1{s(s-1)}\) of the ramp weight: \(\beta(1-\beta)>0\) for \(0<\beta<1\), with no hypothesis on the zeros or the characters. The proof does not use non-negative Dirichlet coefficients for \(G_{\mathcal F}\). The combinations of [[level]] happen to have positive coefficients, but the argument works just as well for functions with negative coefficients; see the first example below. Conversely, the transform of a difference \(G-\sum_iw_iG_{\chi_i}\) can have negative residues at real zeros, so the analogous criterion for differences has to exclude real zeros separately.

### Variants

Sampled sums. The conclusion is unchanged if the upper bound holds not for \(G(x)\) itself but for weighted averages near \(x\). Suppose that for every \(0<\varepsilon<1-\theta\), at every \(x\) in arbitrarily large windows \([Y,Y^\lambda]\), there are points \(x_j\ge1\) and weights \(\omega_j\ge0\) with \(\sum_j\omega_j=1\), \(|x_j/x-1|\le\min(\tfrac12,x^{\theta-1+\varepsilon})\) and \(\sum_j\omega_j\frac x{x_j}G(x_j)\le C_\varepsilon x^{\theta+\varepsilon}\). By the linear and Lipschitz bounds (constants \(B,K\)) and \(x/x_j\le2\),
\[
\Bigl|\frac x{x_j}G(x_j)-G(x)\Bigr|\le\Bigl|\frac x{x_j}-1\Bigr||G(x_j)|+|G(x_j)-G(x)|\le(3B+K)\,x\Bigl|\frac{x_j}x-1\Bigr|\le(3B+K)x^{\theta+\varepsilon},
\]
so after averaging \(G(x)\le(C_\varepsilon+3B+K)x^{\theta+\varepsilon}\) on the windows, and the criterion excludes zeros in \(\operatorname{Re}s>\theta+\varepsilon\), for every \(\varepsilon\). The route bounds \(G_\Lambda(x)\) pointwise, so it does not need this variant.

Without windows. If the upper bound holds for all large \(x\), the conclusion is a special case of the theorem (property (ii) of windows); it also has the classical proof by monotone convergence, see [[non-windowed-criterion]].

The oscillation form. The contrapositive above is equivalent to the theorem; the route uses the implication form.

## Examples

A toy example with a real zero. Let \(f(s)=1-2^{3/4-s}\), whose zeros are exactly \(\tfrac34+2\pi ik/\log2\) (\(k\in\mathbb Z\)), including the real zero \(\tfrac34\). Its logarithmic derivative is \(-\frac{f'}f(s)=\sum_{k\ge1}b_{2^k}2^{-ks}\) with \(b_{2^k}=-2^{3k/4}\log2<0\). Defining \(G_f(x)=\sum_{n\le x}b_n(x/n-1)+x\frac{f'}f(1)\) in analogy with \(G_\chi\) and simplifying,
\[
G_f(x)=\log2\Bigl(\sum_{1\le k,\ 2^k\le x}2^{3k/4}+x\sum_{2^k>x}2^{-k/4}\Bigr)>0 .
\]
Its Mellin transform \(-\frac{f'}f(s)\frac1{s(s-1)}+\frac{f'}f(1)\frac1{s-1}\) is holomorphic at \(s=1\) and has residue \(1/(\tfrac34\cdot\tfrac14)=\tfrac{16}3>0\) at the real zero \(\tfrac34\). Numerically, \(G_f(x)/x^{3/4}\) is asymptotically a periodic function of \(\log_2x\) oscillating between \(5.3134\) and \(5.3732\), with mean exactly \(16/3\); the complex zeros contribute only a small oscillation of mean zero. So for every \(\theta<\tfrac34\) the bound \(G_f(x)\le Cx^\theta\) fails on every sufficiently distant window, in agreement with the criterion. The coefficients \(b_n\) are all negative: what matters is the sign of the residue at the real zero, not the sign of the coefficients.

![The normalised smoothed prime sum of the toy example](figures/landau-toy.svg)

*Figure: \(G_f(x)/x^{3/4}\) for \(2^{40}\le x\le2^{43}\), oscillating periodically in \(\log_2x\) around the residue \(16/3\) at the real zero. See the [computations](#/computations?at=landau-toy).*

A character family. Take the trivial character with weight \(1\) and \(\chi_{-4}\) with weight \(\tfrac17\), so that \(G_{\mathcal F}=G+\tfrac17G_{\chi_{-4}}\). The poles of its transform are the zeros of \(\zeta\) and of \(L(s,\chi_{-4})\); \(\chi_{-4}\) is real, the zeros of \(L(s,\chi_{-4})\) are symmetric about the real axis, and \(S_\rho=m_\zeta(\rho)+\tfrac17m_{\chi_{-4}}(\rho)\). The criterion says: as soon as \(G+\tfrac17G_{\chi_{-4}}\le Cx^{1/2+\varepsilon}\) on a sequence of windows of some exponent greater than \(1\), both \(\zeta\) and \(L(s,\chi_{-4})\) are non-zero on \(\operatorname{Re}s>\tfrac12+\varepsilon\). For the actual values see the examples in [[level]]: at \(x=10^4,10^5,10^6,2\cdot10^6\) the combination is about \(2.75\), \(6.25\), \(8.35\), \(-4.59\), far below \(\sqrt x\).

## Role in this problem

For each primitive character \(\psi\), [the proof route](#/book/part-statement) takes its cyclotomic level ([[level]]), a character family whose members are the trivial character and the primitive characters inducing the powers of \(\psi\), with weights \(1\) and \(\frac1{3o+1}\); the criterion reduces the half-plane non-vanishing (ZF) ([[zf-statement]]) to the bound \(G_\Lambda(x)\le x^{1/2+O(\varepsilon)}\) for this combination on windows of exponent \(\tfrac32\), which is [[window-inequality|the window inequality]]; the argument that puts these together is [[main-theorem-analytic]]. The zeros of the L-functions of the level appear only here: all later parts serve this upper bound and use zeros only of auxiliary characters, through zero-density estimates.

Windows are needed because the arithmetic data downstream exist only at scales that depend on choices: the host fields and auxiliary primes ([host fields and auxiliary primes](#/book/part-host)) provide the required bounds only on certain windows. A criterion that asks for all large \(x\) could not take such inputs. The criterion is a translation, not a weakening: since \(\zeta\) has zeros on \(\operatorname{Re}s=\tfrac12\), for \(\theta<\tfrac12\) the bound fails in every sufficiently distant window; conversely, the generalized Riemann Hypothesis together with the explicit formula gives the bound for all large \(x\) ([[chebyshev-normalisation-heuristic]], [[window-inequality-strength]]).

## Common pitfalls

The classical Landau theorem needs non-negative coefficients; this one does not. What is used is only the one-sided upper bound and positive residues at real poles. "On windows" is not "for all large \(x\)": the hypothesis concerns only a sparse sequence of ever longer intervals \([Y,Y^\lambda]\), and yet the conclusion is the same as when all large \(x\) are required; intervals \([Y,cY]\) with a fixed ratio are not enough ([[windows-of-exponent]]). The constant \(C\) is immaterial: increasing \(\theta\) slightly absorbs it, and the route takes \(C=1\). The criterion itself is an unconditional theorem with nothing about the location of zeros among its hypotheses; it is no harder than Landau's theorem plus estimates for Taylor coefficients. All the difficulty lies in the window inequality.

## Sources

- Landau 1905: Landau's theorem for non-negative coefficients.
- paper-adriazola-route §1.1 (Result 1), §2.4 (Corollary 2.5, positive combinations; Corollary 2.6, a lower bound for a difference), §2.5 (Propositions 2.7, 2.8, sampled sums), §7.4 (the combination (7.9)).
- paper-zhang-ihes Proposition 2.1.
- paper-kramer-unpacking §2.4 (the quantifiers of the criterion), §2.5 (positive residues for character families).
- paper-jaswal-zenodo §3.3, Theorem 3.2.
- alpoge-lean-archive, directory `Development/AutomorphicArithmetic/DedekindLFunctions/`: `CharFamily.lean` (`CharFamily`, `Gm`, `ZeroFree`, `WindowHyp`); `LandauZeroFreeCriterion.lean` (`zeroSet`); `LandauTheorems/poleData.lean` (`poleData`), `lemmaL.lean` (`lemmaL`), `ZeroFreeOfRpowWindow.lean` (`zeroFree_of_rpow_window`), `CharFamilyLFunctionNeZeroOfOneLeRe.lean`. The form for levels: `Development/AutomorphicArithmetic/PrimitiveCosets/Imports.lean` (`UpperTheory.Comparison₂.formB`), `PrimitiveCosets/LevelFamily.lean` (`level_family`); the oscillation form occurs only as a definition (`Level.LandauWinAt` in `Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/Window.lean`), neither proved nor cited; the implication form used is `Level.FormBAt` in the same file.
- Numerical values for the toy example: the [computations](#/computations?at=landau-toy).
