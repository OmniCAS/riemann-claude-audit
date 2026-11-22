## Statement

Put \(\Theta=\sup\{\operatorname{Re}\rho:\ \zeta(\rho)=0,\ 0<\operatorname{Re}\rho<1\}\in[\tfrac12,1]\).

1. **The error term is governed by the zeros.** \(\psi(x)-x=O(x^\Theta\log^2x)\); and for every \(\varepsilon>0\), \(\psi(x)-x\) is not \(O(x^{\Theta-\varepsilon})\).
2. **Equivalent forms of RH.** The following are equivalent: (a) RH; (b) \(\psi(x)=x+O(\sqrt x\log^2x)\); (c) \(\psi(x)=x+O_\varepsilon(x^{1/2+\varepsilon})\) for every \(\varepsilon>0\); (d) \(\pi(x)=\operatorname{li}(x)+O(\sqrt x\log x)\).
3. **A one-sided bound suffices.** Let \(0<\theta<1\). If \(\psi(x)-x\le Cx^\theta\) (or \(\ge-Cx^\theta\)) for all large \(x\), then \(\zeta\) has no zeros with \(\operatorname{Re}s>\theta\).
4. **Characters.** For a non-principal \(\chi\), GRH for \(L(s,\chi)\) is equivalent to \(\psi(x,\chi)=O_\varepsilon(x^{1/2+\varepsilon})\) ([[twisted-chebyshev]]). In the one-sided form the direction matters: a lower bound \(\psi(x,\chi)\ge-Cx^\theta\) excludes zeros with \(\operatorname{Re}s>\theta\), an upper bound \(\psi(x,\chi)\le Cx^\theta\) cannot exclude real zeros.

**(a)\(\Rightarrow\)(b) in (2).** Use the truncated explicit formula ([[explicit-formula]]) with \(T=x\): \(\psi(x)-x=-\sum_{|\operatorname{Im}\rho|\le x}x^\rho/\rho+O(\log^2x)\). Under RH \(|x^\rho|=\sqrt x\), and by the zero count ([[zero-counting-riemann-von-mangoldt]]) \(\sum_{|\operatorname{Im}\rho|\le T}1/|\rho|=O(\log^2T)\).

**(c)\(\Rightarrow\)(a).** \(\int_1^\infty(\psi(x)-x)x^{-s-1}\,dx=-\tfrac{\zeta'}{\zeta}(s)\tfrac1s-\tfrac1{s-1}\) (\(\operatorname{Re}s>1\)). If (c) holds, the left side converges absolutely and is holomorphic on \(\operatorname{Re}s>\tfrac12+\varepsilon\), so the right side has no poles there and \(\zeta\) no zeros.

**Proof of (3).** Put \(f(u)=Ce^{\theta u}-\bigl(\psi(e^u)-e^u\bigr)\), non-negative for large \(u\); the finite initial segment only adds an entire function to the Laplace transform. Its Laplace transform ([[laplace-transform]]) is \(\tfrac C{s-\theta}+\tfrac{\zeta'}{\zeta}(s)\tfrac1s+\tfrac1{s-1}\). It has no singularities on the real axis \(s>\theta\): at \(s=1\) the two poles cancel, and \(\zeta\) has no real zeros in \((0,1)\). By Landau's theorem ([[landau-nonnegative-coefficients]]), the abscissa of convergence is at most \(\theta\), the transform is holomorphic on \(\operatorname{Re}s>\theta\), and a zero there would be a pole of \(\zeta'/\zeta\); so there is none. For the upper bound in (4), \(\tfrac{L'}{L}(s,\chi)\tfrac1s\) has residue \(m/\beta>0\) at a real zero \(\beta\), and Landau's theorem allows such a pole; for the lower bound the residue is \(-m/\beta<0\), which contradicts the positivity of the transform on the real axis.

## Intuition

By the explicit formula, \(\psi(x)-x\) is a superposition of the zero terms \(-x^\rho/\rho\), the largest amplitude being \(x^\Theta\). So “the exponent of the error term” and “the supremum of the real parts of the zeros” are the same number, and RH says that this number is \(\tfrac12\). The converse is the more interesting direction: a two-sided bound is not needed. A complex zero off the line contributes a term oscillating in \(\log x\), which reaches the size \(x^\beta\) on both sides, so a one-sided bound excludes it; a real zero pushes in one direction only, and one needs the bound in that direction. At present one only knows \(\Theta\le1\): not even \(\Theta<1\) (no zeros in some strip \(1-\delta<\operatorname{Re}s<1\)) has been proved, and all known zero-free regions shrink with the height. Part I starts exactly here, and weakens the one-sided bound further to one that holds only on a sequence of windows ([[windowed-landau-criterion]]).

## Examples

**Numerical sizes** (sieving the primes directly; \(\operatorname{li}\) from mpmath):

| \(x\) | \(\psi(x)-x\) | \(\sqrt x\log^2x\) | \(\pi(x)-\operatorname{li}(x)\) | \(\sqrt x\log x\) |
|---|---|---|---|---|
| \(10^2\) | \(-5.955\) | \(212.1\) | — | — |
| \(10^4\) | \(13.397\) | \(8483\) | \(-17.14\) | \(921.0\) |
| \(10^6\) | \(-413.4\) | \(190870\) | \(-129.5\) | \(13816\) |

The errors are far below the orders in (b) and (d); for the versions with the constant \(1/(8\pi)\) see [[schoenfeld-bounds]].

**What a hypothetical zero would do.** If \(\zeta\) had a zero \(\rho=0.8+30i\), it would add, together with its conjugate, \(-2\operatorname{Re}(x^\rho/\rho)\) to \(\psi(x)-x\), with amplitude \(2x^{0.8}/|\rho|\approx0.067\,x^{0.8}\). At \(x=10^6\) this is about \(4200\), at \(x=10^{12}\) about \(2.7\times10^8\), while \(\sqrt x\log^2x\approx7.6\times10^8\); but \(x^{0.8}/(\sqrt x\log^2x)\to\infty\), so (b) fails eventually, and because of the oscillation both the upper and the lower bound fail.

## Role in this problem

- **Part I's point of entry.** (3) is the classical one-sided criterion; the same argument for \(G\) gives: if \(G(x)\le Cx^\theta\) for all large \(x\), then \(\zeta\) has no zeros with \(\operatorname{Re}s>\theta\). The development uses a weaker hypothesis: the bound only on a sequence of windows \([Y,Y^\lambda]\) ([[windowed-landau-criterion]]) {{status:paper}}.
- **Why smooth.** With \(G\), the zero terms are \(x^\rho/\bigl(\rho(1-\rho)\bigr)\) and the sign of a real zero becomes positive, so for positive combinations of \(\zeta\) and \(L(s,\chi)\) the same “upper” bound suffices ([[smoothed-prime-sums]], [[positive-residue-real-zeros]]) {{status:paper}}.
- **Strength.** (2) shows that the window inequality \(G_\Lambda(x)\le x^{1/2+\varepsilon}\) is no weaker than RH: conversely, GRH implies it for all large \(x\) ([[window-inequality-strength]]) {{status:paper}}. For its numerical size see the computations section ([computation](#/computations?at=g-function-bound)).

## Common pitfalls

- **“Error \(O(\sqrt x)\).”** RH gives \(O(\sqrt x\log^2x)\), and unconditionally \(\psi(x)-x\) exceeds \(c\sqrt x\log\log\log x\) infinitely often; \(O(\sqrt x)\) is false.
- **The direction of a one-sided bound.** For \(\zeta\) either direction works, because it has no real zeros in \((0,1)\); for L-functions of real characters an upper bound on \(\psi(x,\chi)\) cannot exclude real zeros (a zero of the kind of a Siegel zero makes \(\psi(x,\chi)\) negative).
- **\(\pi(x)<\operatorname{li}(x)\) is not a theorem.** In the computed range \(\pi(x)-\operatorname{li}(x)\) is always negative (the table above), an offset of about \(-\tfrac12\operatorname{li}(\sqrt x)\approx-\sqrt x/\log x\) caused by the missing squares of primes; but the difference changes sign infinitely often (the oscillation theorem), the first change of sign occurring at a very large \(x\). Finitely many numerical values cannot replace a statement for all \(x\).
- **\(\operatorname{li}\) versus \(x/\log x\).** (d) needs \(\operatorname{li}(x)\); \(\pi(x)-x/\log x\) is of size about \(x/\log^2x\), unrelated to the zeros.

## Sources

- Titchmarsh 1986 (*The Theory of the Riemann Zeta-Function*); Ingham 1932 (*The Distribution of Prime Numbers*): equivalence of error terms and zeros, oscillation theorems.
- Davenport 2000 (*Multiplicative Number Theory*): the truncated explicit formula.
- Landau 1905 (E. Landau, Über einen Satz von Tschebyschef, Math. Ann. 61): the real singularity of the Laplace transform of a non-negative function.
- Main-line paper (paper-adriazola-route) §2.3 Theorem 2.4, §2.4 Corollary 2.5, §2.6; zeta guide (paper-rubinstein-zeta) §I.1 (the one-sided criterion).
