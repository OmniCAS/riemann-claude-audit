## Content

The most direct bridge from primes to zeros is the [[explicit-formula]]. The route does not work with \(\psi(x)\) itself but weights the prime powers by the ramp \((x/n-1)_+\) and subtracts the main terms:
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x\qquad(x\ge1),
\]
with \(\gamma\) Euler's constant ([[smoothed-chebyshev-functions]]). Exchanging sum and integral gives \(\sum_{n\le x}\Lambda(n)(x/n-1)=x\int_1^x\psi(t)t^{-2}\,dt\), and \(x\int_1^xt\cdot t^{-2}\,dt=x\log x\), so
\[
G(x)=x\int_1^x\frac{\psi(t)-t}{t^2}\,dt+(1+\gamma)x .
\]
Up to a linear term, \(G\) is the error \(\psi(t)-t\) of the prime count integrated once against \(dt/t^2\).

For \(\operatorname{Re}s>1\), computing the Mellin transform term by term gives
\[
\int_1^\infty G(x)\,x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1}.
\]
From \(-\zeta'/\zeta(s)=\frac1{s-1}-\gamma+O(s-1)\) and \(\frac1{s(s-1)}=\frac1{s-1}-1+O(s-1)\), the principal part of the first term at \(s=1\) is exactly \(\frac1{(s-1)^2}-\frac{1+\gamma}{s-1}\), which the last two terms remove. So the transform continues analytically to \(s=1\), and its poles in \(\operatorname{Re}s>0\) are exactly at the zeros of \(\zeta\); at a zero \(\rho\) of multiplicity \(m\) the residue is \(m/(\rho(1-\rho))\), which is positive at a real zero \(\rho\in(0,1)\) ([[mellin-transform-chebyshev]]). Moving the line of integration gives the absolutely convergent explicit formula
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)} .
\]
Under the Riemann Hypothesis \(|x^\rho|=\sqrt x\), and \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\approx0.0462\), so \(|G(x)-\log2\pi|\le0.0462\sqrt x+O(x^{-2})\). Conversely, a zero \(\rho=\beta+i\gamma_\rho\) with \(\beta>\tfrac12\) contributes, together with its conjugate,
\[
2\operatorname{Re}\frac{x^\rho}{\rho(1-\rho)}=\frac{2x^\beta}{|\rho(1-\rho)|}\cos\bigl(\gamma_\rho\log x-\alpha_\rho\bigr),\qquad\alpha_\rho=\arg\bigl(\rho(1-\rho)\bigr),
\]
an oscillation of amplitude \(x^\beta\) taking both signs. So an upper bound for \(G\) alone should exclude it.

The classical argument runs as follows. Let \(0\le\theta<1\) and suppose that \(G(x)\le Cx^\theta\) for \(x\ge x_0\). The function \(Cx^\theta-G(x)\) is non-negative for \(x\ge x_0\), so by [[landau-nonnegative-coefficients]] its Mellin transform \(F(s)=\frac C{s-\theta}-A(s)\), where \(A\) is the transform above, has a singularity at the real point \(\sigma_c\) of its abscissa of convergence, and \(F(\sigma)\) is bounded below for real \(\sigma>\sigma_c\). If \(\sigma_c>\theta\), this singularity can only be a real zero \(\beta\) of \(\zeta\), where \(A\) has a positive residue, so that \(F(\sigma)\to-\infty\) as \(\sigma\downarrow\beta\), a contradiction. Hence the integral converges on \(\operatorname{Re}s>\theta\), \(A\) is holomorphic there, and \(\zeta\) has no zeros on \(\operatorname{Re}s>\theta\) {{status:classical}}.

The upper bound claimed by the arithmetic part of the route holds only on a sparse sequence of windows \([Y,Y^{3/2}]\). The windowed Landau criterion says that this is enough: instead of summing all Taylor coefficients, it looks at one high Taylor coefficient of the transform at a single point, and that coefficient sees \(G\) essentially on one window only. When the nearest pole is real, the point is taken on the real axis; when the nearest poles are a pair of complex conjugates, the point can be moved vertically so that the nearest pole is unique ([[windowed-landau-pole-data]], [[windowed-landau-criterion]]). For \(\zeta\) the task therefore becomes:

for every \(\varepsilon>0\) there are arbitrarily large \(Y\) such that \(G(x)\le x^{1/2+\varepsilon}\) for all \(x\in[Y,Y^{3/2}]\).

This is an upper bound for a sum over primes, and upper bounds for sums over primes are what Chebyshev's method gives ([[stepanov-determinant-idea]]). The ramp has a second advantage: the exponents of divisibility that the geometric side produces at inert primes, with a cut-off \(w\), have the form \((a/p^i-w)_+=w\,(x/p^i-1)_+\) with \(x=a/w\), which is exactly the kernel of \(G\) magnified \(w\) times ([[invariant-derivation-cm-idea]]).

## Examples

The \(n\le10\) with \(\Lambda(n)\neq0\) are \(2,3,4,5,7,8,9\), and the terms \(\Lambda(n)(10/n-1)\) are about \(2.7726\), \(2.5634\), \(1.0397\), \(1.6094\), \(0.8340\), \(0.1733\), \(0.1221\), with sum \(9.1145\). Hence
\[
G(10)=9.1145-10\log10+10(1+\gamma)=9.1145-23.0259+15.7722=1.8608 .
\]
It differs from the constant term \(\log2\pi=1.8379\) by only \(0.0229\), within the bound \(0.0462\sqrt{10}=0.146\) that holds under the Riemann Hypothesis. In the same way \(G(100)=1.7217\) and \(G(1000)=1.5309\), differing from \(\log2\pi\) by \(-0.116\) and \(-0.307\), against bounds \(0.462\) and \(1.461\).

Suppose \(\zeta\) had a zero at \(\rho=0.6+10i\), and look at what it does to \(G\). Here \(|\rho(1-\rho)|=|0.6+10i|\,|0.4-10i|\approx100.26\), so \(\rho\) and \(\bar\rho\) contribute an oscillation of amplitude about \(0.01995\,x^{0.6}\). With \(\varepsilon=0.01\) the bound to be proved is \(x^{0.51}\); the amplitude exceeds it exactly when \(x^{0.09}>50.1\), that is, \(x>10^{18.9}\). As a function of \(\log x\) the cosine has period \(2\pi/10\approx0.63\), while the window \([Y,Y^{3/2}]\) has logarithmic length \(\tfrac12\log Y\), more than one period once \(Y>4\). So in every window beyond \(10^{19}\) this term pushes \(G\) above \(x^{0.51}\) somewhere, unless other zeros happen to push it down there; the proof of the criterion excludes exactly that.

## Role in this problem

The definitions of \(G\) and of its twists \(G_\chi\) by characters, their Mellin transforms and growth estimates are in the chapter [smoothed Chebyshev functions](#/book/s-chebyshev); the windowed criterion and its complete proof are in the chapter [the windowed Landau criterion](#/book/s-landau). For a general primitive character \(\psi\) the upper bound has to be proved for the positive combination \(G_{\mathrm{cyc}\,\psi}\) ([[level]]) with exponent \(\tfrac12+9\varepsilon\); this is the [[window-inequality]], the inequality the route has to prove, and the later parts explain how the route claims to prove it; the step from it to (ZF) is [[main-theorem-analytic]].

## Sources

- Landau 1905 (a Dirichlet integral with non-negative coefficients has a singularity at the real point of its abscissa of convergence); Montgomery–Vaughan 2007; Davenport 2000 (the explicit formula and \(\sum_\rho1/(\rho(1-\rho))\)).
- paper-adriazola-route §2.1 (\(G\) and its Mellin transform), §2.3 Theorem 2.4, §2.4 Corollary 2.5 (the window criterion), §2.6 (numerics).
- paper-rubinstein-zeta §I.1; §I.9, item 5 of the table.
- alpoge-remark, item 5 of the timeline (the formula for "switching to \(\Lambda\)").
- alpoge-lean-archive: `src/Formalism/StatementOC.lean` (`Formalism.Sz`, `Formalism.Gz`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean` (`Deduction.ramp`, `Deduction.G`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/landauWindow.lean` (`landau_window`).
- Numerics computed with mpmath.
