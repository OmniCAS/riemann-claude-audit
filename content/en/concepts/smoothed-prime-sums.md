## Content

**Weighted sums over primes and their kernels.** Given a weight \(w\), consider \(H(x)=\sum_n\Lambda(n)\,w_n(x)\). With the book's Mellin convention \(A(s)=\int_1^\infty H(x)x^{-s-1}\,dx\) ([[mellin-transform]]), each \(n\) contributes \(n^{-s}K(s)\), so \(A(s)=-\tfrac{\zeta'}{\zeta}(s)K(s)\) ([[log-derivative-l]]). Four common choices:

| weight \(w_n(x)\) | \(H(x)\) | kernel \(K(s)\) | term of a zero \(\rho\) | sign for a real zero \(\beta\) |
|---|---|---|---|---|
| \(\mathbf 1_{n\le x}\) (truncation) | \(\psi(x)\) | \(\dfrac1s\) | \(-\dfrac{x^\rho}{\rho}\) | negative |
| \(\log(x/n)_+\) (Cesàro) | \(\displaystyle\int_1^x\psi(t)\frac{dt}t\) | \(\dfrac1{s^2}\) | \(-\dfrac{x^\rho}{\rho^2}\) | negative |
| \((1-n/x)_+\) (Riesz) | \(\displaystyle\frac1x\int_0^x\psi(t)\,dt\) | \(\dfrac1{s(s+1)}\) | \(-\dfrac{x^\rho}{\rho(\rho+1)}\) | negative |
| \((x/n-1)_+\) (ramp) | \(\displaystyle x\int_1^x\psi(t)\frac{dt}{t^2}\) | \(\dfrac1{s(s-1)}\) | \(\dfrac{x^\rho}{\rho(1-\rho)}\) | positive |

Each kernel is a one-line computation: for instance \(\int_n^\infty(x/n-1)x^{-s-1}\,dx=\tfrac1n\cdot\tfrac{n^{1-s}}{s-1}-\tfrac{n^{-s}}s=\tfrac{n^{-s}}{s(s-1)}\) (\(\operatorname{Re}s>1\)). The term of a zero is the residue of \(A(s)x^s\) at \(\rho\); there \(-\zeta'/\zeta\) has residue \(-1\), so the term is \(-K(\rho)x^\rho\).

**Comparison.**
- **Convergence.** \(\sum_\rho1/|\rho|\) diverges while \(\sum_\rho1/|\rho|^2\) converges, so the zero sum of the truncated sum converges only conditionally (truncate at \(|\operatorname{Im}\rho|<T\) and take the limit); the other three converge absolutely.
- **Regularity.** \(\psi\) jumps by \(\log p\) at prime powers; the other three are continuous, and the ramp sum is piecewise smooth with a derivative bounded by Mertens' estimate ([[mertens-estimates]]).
- **Main terms.** The ramp kernel has a pole at \(s=1\), which combines with the pole of \(-\zeta'/\zeta\) into a double pole; the residue of \(A(s)x^s\) at \(s=1\) is \(x\log x-(1+\gamma)x\). Subtracting it gives \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) ([[smoothed-chebyshev-functions]]).
- **Signs.** For a real zero \(\beta\in(0,1)\), only the ramp weight gives a positive term \(x^\beta/\bigl(\beta(1-\beta)\bigr)\), since \(1-\beta>0\). So for the ramp weight an upper bound excludes real zeros; for the other three a real zero pushes the sum down, and what one needs is a lower bound.

## Intuition

Smoothing on the side of \(x\) means a faster decaying kernel on the side of \(s\). Truncation uses \(1/s\), the slowest kernel, at the price of a conditionally convergent zero sum and a function with jumps; one integration buys a decay of \(|s|^{-2}\), an absolutely convergent zero sum and a Lipschitz function. The ramp weight and the Riesz weight are equally smooth and differ only in where the kernel's other pole sits, at \(s=1\) or at \(s=-1\): at \(s=1\) it gives the zero terms a factor \(1/(1-\rho)\), and the sign of a real zero turns positive. For \(\zeta\) this does not matter (it has no real zeros in \((0,1)\)); for the L-functions of real characters and their positive combinations it is exactly what a one-sided criterion needs.

**Why integrate only once.** One more integration gives a faster decaying kernel and a smoother function; but the further one moves from \(\psi\), the more indirect the way back from a bound on the weighted sum to information at a point. The criterion needs exactly what one order of smoothness gives: an absolutely convergent zero sum, \(|H(x)|\le Bx\), and a Lipschitz bound. The last of these lets a pointwise upper bound on a window be checked at only about \(\sqrt x\) sample points ([[sampled-window-criterion]]), and the main-line paper points out that this is the order that the announcement gives for the length of the chain of theta lifts {{status:paper}}.

## Examples

**The ramp sum at \(x=10\).** The weights \(10/n-1\) of the prime powers \(2,3,4,5,7,8,9\) are \(4,\tfrac73,\tfrac32,1,\tfrac37,\tfrac14,\tfrac19\), so
\[
\sum_{n\le10}\Lambda(n)\Bigl(\frac{10}n-1\Bigr)=\tfrac{23}4\log2+\tfrac{22}9\log3+\log5+\tfrac37\log7\approx9.1145 ,
\]
and \(G(10)=9.1145-10\log10+10(1+\gamma)\approx1.8608\). For comparison: \(\psi(10)-10\approx-2.168\), while \(G(10)\) differs from the central value \(\log2\pi\approx1.8379\) under RH by only \(0.023\).

**Large \(x\).** At \(x=10^6\), \((\psi(x)-x)/\sqrt x\approx-0.41\), while \((G(x)-\log2\pi)/\sqrt x\approx0.0092\). Under RH the absolute value of the latter is at most \(\sum_\rho|\rho|^{-2}=2+\gamma-\log4\pi\approx0.0462\); there is no such constant for the truncated sum, since \(\sum_\rho|\rho|^{-1}\) diverges. For the computation up to \(10^7\) see the computations section ([computation](#/computations?at=g-function-bound)).

## Role in this problem

- **The chosen object.** Part I uses the ramp weight: the Mellin transforms of \(G\) and \(G_\chi\) ([[smoothed-chebyshev-functions]]) are \(-L'/L\) divided by \(s(s-1)\), analytic at \(s=1\), with explicit residues at the zeros ([[mellin-transform-chebyshev]]) {{status:paper}}.
- **The two things the criterion needs.** The [[windowed-landau-criterion|windowed Landau criterion]] requires \(|H(x)|\le Bx\) and positive residues at real poles; the ramp weight gives both ([[positive-residue-real-zeros]]) {{status:paper}}. All later work goes into an upper bound on windows ([[window-inequality]]) for the weighted combination \(G_\Lambda\) ([[weighted-g-lambda]]).
- **The announcement.** Item 5 of the announcement's timeline records the “switch” to \(\sum_{n\le X}\Lambda(n)(X/n-1)_+-X\log X+(1+\gamma)X\), which is \(G\) ([[timeline-final-grh]]); the archive's `Formalism.Gz` is the same function {{status:code-review}}.

## Common pitfalls

- **Smoothing does not change the strength.** RH is equivalent to \(\psi(x)=x+O(x^{1/2+\varepsilon})\) and also to \(G(x)=O(x^{1/2+\varepsilon})\) ([[rh-and-prime-error]]); smoothing only makes the argument more convenient.
- **\((x/n-1)_+\) and \((1-n/x)_+\) are different.** They differ by a factor \(x/n\); their kernels are \(1/\bigl(s(s-1)\bigr)\) and \(1/\bigl(s(s+1)\bigr)\), and the signs of a real zero are opposite.
- **The subtracted main terms are not arbitrary.** \(x\log x-(1+\gamma)x\) is exactly the residue at \(s=1\); for \(\chi\neq1\) the linear term \(\tfrac{L'}{L}(1,\chi)x\) plays the same role and cancels the kernel's pole at \(s=1\).
- **The values of \(G\) are not “counts”.** After the main terms are subtracted, \(G(x)\) is an error term: \(G(1)=1+\gamma\), \(G(10)\approx1.86\), and under RH it oscillates around \(\log2\pi\) with amplitude of order \(\sqrt x\). A single value means nothing as a count; what matters is its size relative to \(\sqrt x\).

## Sources

- Ingham 1932 (*The Distribution of Prime Numbers*); Montgomery–Vaughan 2007 (*Multiplicative Number Theory I*): Cesàro and Riesz means, smoothed explicit formulas.
- Main-line paper (paper-adriazola-route) §2.1 ((2.1)–(2.5)), §2.6 (the numerical picture).
- Announcement (alpoge-remark) pp. 3–4, item 5 of the timeline.
- Archive: `src/Formalism/StatementOC.lean` (`Formalism.Gz`).
