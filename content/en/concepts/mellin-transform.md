## Definition

Let \(f:(0,\infty)\to\mathbb C\) be locally integrable. Its **Mellin transform** is
\[
\mathcal Mf(s)=\int_0^\infty f(y)\,y^{s-1}\,dy ,
\]
defined where the integral converges absolutely. If \(f(y)=O(y^{-a})\) as \(y\to0\) and \(f(y)=O(y^{-b})\) as \(y\to\infty\), with \(a<b\), it converges absolutely and is holomorphic in the vertical strip \(a<\operatorname{Re}s<b\).

**Basic properties.**
- **Inversion.** If \(c\) lies in the strip of convergence, \(\mathcal Mf\) is integrable on the line \(\operatorname{Re}s=c\) and \(f\) is continuous at \(y\), then \(f(y)=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}\mathcal Mf(s)\,y^{-s}\,ds\).
- **Scaling.** For \(c>0\), \(\mathcal M[f(cy)](s)=c^{-s}\mathcal Mf(s)\); for real \(a\), \(\mathcal M[y^af](s)=\mathcal Mf(s+a)\). The first is why Dirichlet series appear: the transform of \(\sum_na_nf(ny)\) is \(\bigl(\sum_na_nn^{-s}\bigr)\mathcal Mf(s)\).
- **Multiplicative convolution.** With \((f\star g)(y)=\int_0^\infty f(y/t)g(t)\,dt/t\), \(\mathcal M(f\star g)=\mathcal Mf\cdot\mathcal Mg\).
- **Relation with the Fourier transform.** Substituting \(y=e^{-u}\): \(\mathcal Mf(\sigma+it)=\int_{\mathbb R}f(e^{-u})e^{-\sigma u}e^{-itu}\,du\), the Fourier transform of \(u\mapsto f(e^{-u})e^{-\sigma u}\); keeping only the side \(u\ge0\) gives the Laplace transform ([[laplace-transform]]).

**The book's convention.** For a function \(H\) on \([1,\infty)\) the book writes
\[
A(s)=\int_1^\infty H(x)\,x^{-s-1}\,dx ,
\]
which is the Mellin transform of \(H\cdot\mathbf 1_{[1,\infty)}\) at \(-s\), and also the Mellin transform of \(y\mapsto H(1/y)\mathbf 1_{(0,1]}(y)\) at \(s\). This makes Dirichlet series appear with \(n^{-s}\): if \(A_a(x)=\sum_{n\le x}a_n\), then \(\sum_na_nn^{-s}=s\int_1^\infty A_a(x)x^{-s-1}\,dx\) ([[partial-summation]]), so a Dirichlet series ([[dirichlet-series]]) is the Mellin transform of a step function. The inversion formula correspondingly reads \(H(x)=\frac1{2\pi i}\int_{(c)}A(s)x^s\,ds\).

**Some standard examples.** \(\mathcal M[e^{-y}](s)=\Gamma(s)\) (\(\operatorname{Re}s>0\), [[gamma-function]]); \(\mathcal M[\mathbf 1_{(0,1]}](s)=1/s\) (\(\operatorname{Re}s>0\)); \(\mathcal M[e^{-ny}](s)=\Gamma(s)n^{-s}\), and summing over \(n\) gives \(\Gamma(s)\zeta(s)=\int_0^\infty\frac{y^{s-1}}{e^y-1}\,dy\) (\(\operatorname{Re}s>1\)).

## Intuition

The Mellin transform is the Fourier transform on the multiplicative group \((0,\infty)\) (Haar measure \(dy/y\)), whose characters are \(y\mapsto y^s\). The multiplicative structure of the integers therefore corresponds directly to products of transforms. The poles of the transform correspond to the asymptotic terms of the function: if \(A(s)\) has a simple pole at \(s=\rho\) with residue \(R\), moving the line of the inversion integral across \(\rho\) ([[contour-shift-residues]]) splits off a term \(Rx^\rho\) from \(H(x)\). The rightmost singularity decides the rate of growth; for a non-negative function the abscissa of convergence is itself a singularity ([[landau-nonnegative-coefficients]]). The problem about zeros thus becomes a problem about poles.

## Examples

**The ramp kernel.** For \(n\ge1\) and \(\operatorname{Re}s>1\):
\[
\int_1^\infty\Bigl(\frac xn-1\Bigr)_+x^{-s-1}\,dx=\frac1n\int_n^\infty x^{-s}\,dx-\int_n^\infty x^{-s-1}\,dx=\frac1n\cdot\frac{n^{1-s}}{s-1}-\frac{n^{-s}}s=\frac{n^{-s}}{s(s-1)} .
\]
For \(n=1\), \(s=2\) the left side is \(\int_1^\infty(x^{-2}-x^{-3})\,dx=1-\tfrac12=\tfrac12\), and the right side is \(\tfrac1{2\cdot1}\).

**Checking the inversion.** For \(c>1\) and \(y>0\), \(\frac1{2\pi i}\int_{(c)}\frac{y^s}{s(s-1)}\,ds=(y-1)_+\). For \(y>1\) close the contour to the left: the residues are \(y\) at \(s=1\) and \(-1\) at \(s=0\), with sum \(y-1\); for \(0<y<1\) close it to the right: there are no poles, and the result is 0. The integrand decays like \(|s|^{-2}\), so the integral converges absolutely.

**\(\Gamma(s)\zeta(s)\) at \(s=2\).** By scaling, \(\mathcal M[e^{-ny}](s)=\Gamma(s)n^{-s}\); for \(\operatorname{Re}s>1\) the sum over \(n\) can be exchanged with the integral, and \(\sum_{n\ge1}e^{-ny}=1/(e^y-1)\). At \(s=2\) this gives \(\int_0^\infty\frac{y}{e^y-1}\,dy=\Gamma(2)\zeta(2)=\tfrac{\pi^2}6\approx1.6449\); the integrand tends to 1 as \(y\to0\) and decays exponentially as \(y\to\infty\), and the strip of convergence is exactly \(\operatorname{Re}s>1\).

**Main terms correspond to poles at \(s=1\).** \(\int_1^\infty x\cdot x^{-s-1}\,dx=\tfrac1{s-1}\); differentiating in \(s\), \(\int_1^\infty x\log x\cdot x^{-s-1}\,dx=\tfrac1{(s-1)^2}\). In general \(x^\rho(\log x)^j/j!\) corresponds to \((s-\rho)^{-j-1}\): the order of the pole is the power of the logarithm in the asymptotic term plus one.

**The transform of \(G\).** Summing the ramp kernel against \(\Lambda(n)\) and adding the transforms \((s-1)^{-2}\) and \((s-1)^{-1}\) of \(x\log x\) and \(x\) gives
\[
\int_1^\infty G(x)x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1}\qquad(\operatorname{Re}s>1),
\]
which is analytic at \(s=1\) ([[mellin-transform-chebyshev]], [[log-derivative-l]]).

## Role in this problem

- **The criterion is stated with Mellin transforms.** The hypotheses and the conclusion of the main-line paper's Theorem 2.4 are about \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\): it continues meromorphically, its poles are simple, the residues at real poles are positive, and the conclusion is that there are no poles with \(\operatorname{Re}s>\theta\) ([[windowed-landau-criterion]]) {{status:paper}}. With \(H=G_\Lambda\), the poles are the zeros of the L-functions.
- **Taylor coefficients.** The proof of the criterion looks at high Taylor coefficients of \(A\) at a large real point \(\sigma\): \(\frac{(-1)^k}{k!}A^{(k)}(\sigma)=\int_0^\infty H(e^u)e^{-\sigma u}\frac{u^k}{k!}\,du\), which in the logarithmic variable is the language of Laplace transforms ([[laplace-transform]], [[taylor-window-lemmas]]) {{status:paper}}.
- **\(\zeta\) itself.** Mathlib's `riemannZeta` is constructed from Mellin transforms of Jacobi theta functions ([[riemann-zeta-function]], [[hurwitz-zeta]]) {{status:mathlib}}.

## Common pitfalls

- **Sign conventions.** The two ways of writing, \(y^{s-1}\) and \(x^{-s-1}\), differ by \(s\mapsto-s\) (and \(y=1/x\)); whether the transform converges in a left or a right half-plane changes accordingly. Check the convention before reading a formula.
- **Mathlib's `mellin` is defined everywhere.** Where the integral does not converge, the Bochner integral is 0, so `mellin f s` only means something when `MellinConvergent f s` holds.
- **Convergence only in a right half-plane.** If \(|H(x)|\le Bx\), \(A(s)\) is defined by the integral only for \(\operatorname{Re}s>1\); that “\(A\) continues meromorphically” is extra information in the criterion, and for \(G\) it comes from the continuation of \(\zeta\), not from the integral.
- **Matching poles with asymptotic terms needs growth control on vertical lines.** To move the inversion line to the left one must know that \(A(s)\) is not too large on vertical lines and horizontal segments; for \(G\) this comes from growth bounds for \(\zeta'/\zeta\) and the factor \(1/(s(s-1))\). Knowing where the poles are does not by itself give the expansion.
- **Inversion needs integrability.** The inversion integral of the ramp kernel converges absolutely; that of the truncation kernel \(1/s\) converges only conditionally and gives the average of the left and right limits at a jump ([[perron-formula]]).

## Sources

- Titchmarsh 1948 (*Introduction to the Theory of Fourier Integrals*): Mellin transforms and inversion.
- Davenport 2000 (*Multiplicative Number Theory*): Dirichlet series and Mellin transforms, Perron's formula.
- Mathlib (this site's pinned version): `Mathlib/Analysis/MellinTransform.lean` (`mellin`, `mellinInv`, `MellinConvergent`, `hasMellin_one_Ioc`, `mellin_comp_inv`); `Mathlib/Analysis/MellinInversion.lean` (`mellinInv_mellin_eq`, `mellin_eq_fourier`); `Mathlib/NumberTheory/LSeries/MellinEqDirichlet.lean` (`hasSum_mellin`).
- Main-line paper (paper-adriazola-route) §2.1 ((2.3)–(2.5)), §2.3 Theorem 2.4.
