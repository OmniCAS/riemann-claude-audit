The Riemann Hypothesis is a statement about the error in counting primes: count the primes up to \(x\) with weight \(\log p\), and the size of the error is decided entirely by the real parts of the non-trivial zeros of \(\zeta\). This page starts from the explicit formula, introduces the smoothed prime sum \(G(x)\) that runs through the whole proof route, gives its actual values for \(x\le10^6\), and explains why an upper bound on one side is enough. The following pages explain how the route tries to obtain that upper bound.

## The size of the error is the real part of the zeros

Let \(\Lambda\) be the [[von-mangoldt-function]] and \(\psi(x)=\sum_{n\le x}\Lambda(n)\) ([[chebyshev-functions]]). The [[explicit-formula]] writes the side of the primes as the side of the zeros:
\[
\psi_0(x)=x-\sum_\rho\frac{x^\rho}{\rho}-\log2\pi-\tfrac12\log\bigl(1-x^{-2}\bigr),
\]
where the sum over zeros is truncated at \(|\operatorname{Im}\rho|<T\) and \(T\to\infty\). The main term \(x\) comes from the pole at \(s=1\); each zero \(\rho=\beta+i\gamma_\rho\) contributes a term of amplitude \(x^\beta/|\rho|\) that oscillates in \(\log x\) with frequency \(\gamma_\rho\). So the exponent of the error \(\psi(x)-x\) is the supremum \(\Theta\) of the real parts of the zeros: \(\psi(x)-x=O(x^{\Theta+\varepsilon})\) for every \(\varepsilon>0\), and \(O(x^\theta)\) fails for every \(\theta<\Theta\). The zeros are symmetric about the line \(\operatorname{Re}s=\tfrac12\), so \(\Theta\ge\tfrac12\); the [[riemann-hypothesis]] says exactly that \(\Theta=\tfrac12\), and it is equivalent to \(\psi(x)=x+O(\sqrt x\log^2x)\) ([[rh-and-prime-error]]) {{status:classical}}. For \(73.2\le x\le10^7\), \(|\psi(x)-x|\) stays below the explicit bound \(\sqrt x\log^2x/8\pi\) that RH gives ([the computations](#/computations?at=psi-bound)).

## The smoothed prime sum

Working with \(\psi\) directly is inconvenient: its sum over zeros converges only conditionally. The whole route uses a smoothed statistic instead,
\[
G(x)=\sum_{n\le x}\Lambda(n)\Bigl(\frac xn-1\Bigr)-x\log x+(1+\gamma)x ,
\]
where \(\gamma\) is Euler's constant ([[smoothed-chebyshev-functions]]). The weight \((x/n-1)_+\) is a ramp: large for small \(n\), falling to 0 at \(n=x\). The two subtracted terms are the main term of the first, so \(G\) is a remainder. The Mellin transform of the ramp is \(n^{-s}/(s(s-1))\), so for \(\operatorname{Re}s>1\)
\[
\int_1^\infty G(x)x^{-s-1}\,dx=-\frac{\zeta'}{\zeta}(s)\,\frac1{s(s-1)}-\frac1{(s-1)^2}+\frac{1+\gamma}{s-1}
\]
([[mellin-transform-chebyshev]]). The last two terms remove exactly the principal part of the pole at \(s=1\); the remaining poles are at the zeros of \(\zeta\) (with residue \(-1/(\rho(\rho-1))\) at a simple zero), at \(s=0\) and at the trivial zeros. Shifting the line of integration gives
\[
G(x)=\log2\pi-\sum_\rho\frac{x^\rho}{\rho(\rho-1)}+O(x^{-2}).
\]
The factor \(\rho(\rho-1)\) makes the sum over zeros absolutely convergent; that is the benefit of smoothing {{status:classical}}. If every zero lies on the critical line, then \(|\rho(\rho-1)|=\rho(1-\rho)=\tfrac14+\gamma_\rho^2\), and \(\sum_\rho1/(\rho(1-\rho))=2+\gamma-\log4\pi=0.0461\ldots\), so for large \(x\)
\[
|G(x)-\log2\pi|\le0.0462\sqrt x .
\]
Conversely, a zero with real part \(\beta>\tfrac12\) contributes a term of size \(x^\beta\). The chapter [Smoothed Chebyshev functions](#/book/s-chebyshev) of the analytic frame treats this statistic in full.

## The numbers

Summing directly from the definition gives the table below; \(\log2\pi=1.838\).

| \(x\) | \(G(x)\) | \(\lvert G(x)-\log2\pi\rvert\) | \(0.0462\sqrt x\) | \(G(x)/\sqrt x\) |
|---|---|---|---|---|
| \(10^3\) | 1.531 | 0.307 | 1.46 | 0.0484 |
| \(10^4\) | 1.749 | 0.089 | 4.62 | 0.0175 |
| \(10^5\) | 3.671 | 1.834 | 14.61 | 0.0116 |
| \(10^6\) | 11.040 | 9.203 | 46.20 | 0.0110 |

\(G\) stays far inside \(\pm0.0462\sqrt x\). The numbers come from the toy computation in [the computations](#/computations?at=toy-finite-field); the last three agree with values computed independently in one of the guides.

This is consistent with RH and proves nothing. Numerical verification shows that a zero off the critical line, if there is one, has height above \(3\cdot10^{12}\) ([[numerical-verification-rh]]). The term of such a zero \(\rho=\beta+i\gamma_\rho\) is about \(x^\beta/\gamma_\rho^2\), and it overtakes \(\sqrt x\) only once \(x^{\beta-1/2}>\gamma_\rho^2\); for \(\beta-\tfrac12=0.1\) this needs \(x>10^{249}\).

![The normalised smoothed prime sum between ten and ten million](figures/g-normalised.svg)

*Figure: \(R(x)=\bigl(G(x)-\log2\pi+T(x)\bigr)/\sqrt x\) for \(10\le x\le10^7\) (logarithmic horizontal axis), where \(T(x)\) is the contribution of the trivial zeros; the dashed lines are the bound \(\pm(2+\gamma-\log4\pi)\) under RH. The largest \(|R|\) is 0.0227, less than half the bound. See [the computations](#/computations?at=g-function-bound).*

## One side is enough

A zero off the critical line, together with its conjugate, gives a real oscillating function of \(x\) of amplitude \(x^\beta\) that takes both signs. So it should make \(G(x)\) exceed \(+cx^\beta\) for arbitrarily large \(x\): an upper bound alone should rule it out. Landau's theorem on Mellin transforms of functions of one sign guarantees this ([[landau-nonnegative-coefficients]]): if \(0<\theta<1\) and \(G(x)\le x^\theta\) for all large \(x\), then \(\zeta\) has no zeros in \(\operatorname{Re}s>\theta\) {{status:classical}}. The proof only notes that the integrand of \(\int_1^\infty\bigl(x^\theta-G(x)\bigr)x^{-s-1}\,dx\) is eventually non-negative, while the integral has no singularity on the real axis \(s>\theta\), because \(\zeta\) has no real zeros in \((0,1)\).

The route obtains the upper bound only on sparse windows \([Y,Y^{3/2}]\). The windowed criterion shows that this is enough too: if there are arbitrarily large \(Y\) with \(G(x)\le x^\theta\) on the whole of \([Y,Y^{3/2}]\), the conclusion is the same ([[windowed-landau-criterion]]). It replaces Landau's theorem by high derivatives of the Mellin transform and has a complete written proof {{status:reconstruction}}. So to prove RH it suffices, for every \(\varepsilon>0\), to find arbitrarily large \(Y\) with \(G(x)\le x^{1/2+\varepsilon}\) on the whole window; the zeros are symmetric about \(\tfrac12\), so no zeros to the right means none to the left. The route claims to supply such an upper bound by arithmetic, and similar upper bounds for Dirichlet characters {{status:reconstruction}}; no numerical computation can replace it. [The next page](#/ideas-why-hard) explains why this step has always been considered hard, and the page [From the zeta function to the whole family of characters](#/ideas-family) explains how the criterion extends to a family of characters.

## Sources

- The explicit formula and its relation to the error: Davenport 2000 (*Multiplicative Number Theory*), Chapter 17; Ingham 1932; Landau's theorem on Dirichlet integrals of functions of one sign: Landau 1905, Montgomery–Vaughan 2007 §15.1.
- \(G\), its Mellin transform, the explicit formula, the constant \(0.0462\), the statements of the one-sided and windowed criteria, and the values \(G(10^4)\), \(G(10^5)\), \(G(10^6)\): [the zeta-case guide](#/paper/paper-rubinstein-zeta) §I.0–I.1 (working draft of 2026-11-21, directed by M. O. Rubinstein and written by AI).
- Main-line paper ([paper-adriazola-route](#/paper/paper-adriazola-route)) §1.1 (the definition of \(G\) and the one-sided window bound, Result 1), §2.1 and §2.6 (the explicit formula and the numerical figure).
- [The architecture guide](#/paper/paper-naskrecki-guide) §2: the same explicit formula, and the report \(|G(y)-\log2\pi|<0.023\sqrt y\) for \(10\le y\le10^7\), consistent with our computation.
- [The attribution note](#/paper/paper-zhang-ihes) §1.2 and §2.1: the history of \(G\) as a first-order Riesz mean; the smoothed explicit formula attributed to Guinand and Weil.
- The lower bound for the height of zeros off the line: see the sources of the page [[numerical-verification-rh]].
- Numbers: our toy computation `scripts/computations/toy_finite_field.py`, part 3; the normalised \(G\) up to \(10^7\): `scripts/computations/landau_g.py`; the error of \(\psi\): `scripts/computations/psi_bound.py`.
