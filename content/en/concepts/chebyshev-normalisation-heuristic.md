## Statement

Let \(\Theta=\sup\{\operatorname{Re}\rho:\zeta(\rho)=0,\ 0<\operatorname{Re}\rho<1\}\), and define \(\Theta_\chi\) likewise for a character \(\chi\).

Proposition. Let \(\chi\) be a primitive non-principal character and \(0<\theta<1\).

(a) For \(x\ge1\) there are absolutely convergent expansions
\[
G(x)=\log2\pi+\sum_\rho\frac{x^\rho}{\rho(1-\rho)}-\sum_{k\ge1}\frac{x^{-2k}}{2k(2k+1)},\qquad
\widehat G_\chi(x)=\sum_{\rho_\chi}\frac{x^{\rho_\chi}}{\rho_\chi(1-\rho_\chi)}+E_\chi(x),
\]
where \(\rho\) and \(\rho_\chi\) run over the non-trivial zeros of \(\zeta\) and of \(L(s,\chi)\) (with multiplicity), and \(E_\chi\) comes from \(s=0\) and the trivial zeros: for odd \(\chi\), \(E_\chi(x)=\frac{L'}{L}(0,\chi)-\sum_{k\ge1}\frac{x^{1-2k}}{(2k-1)2k}\) is bounded; for even \(\chi\), \(E_\chi(x)=O(\log x)\). Consequently \(G(x)=O(x^{\Theta})\) and \(G_\chi(x)=O(x^{\Theta_\chi}+\log x)\).

(b) If \(G(x)=O(x^\theta)\), then \(\zeta\) has no zeros in \(\operatorname{Re}s>\theta\); if \(G_\chi(x)=O(x^\theta)\), then \(L(s,\chi)\) has no zeros in \(\operatorname{Re}s>\theta\).

(c) Hence RH is equivalent to \(G(x)=O_\varepsilon(x^{1/2+\varepsilon})\) for every \(\varepsilon>0\), and the generalized Riemann Hypothesis for \(L(s,\chi)\) is equivalent to \(G_\chi(x)=O_\varepsilon(x^{1/2+\varepsilon})\) for every \(\varepsilon>0\). Under RH, more precisely,
\[
|G(x)-\log2\pi|\le(2+\gamma-\log4\pi)\sqrt x+O(x^{-2}),\qquad 2+\gamma-\log4\pi\approx0.04619 .
\]

## Proof

(a) For \(\zeta\) this is the smoothed form of the [[explicit-formula|explicit formula]] (Theorem 3 there): invert the Mellin transform \(F\) of \(G\) ([[mellin-transform-chebyshev]]), move the line of integration to the left, and collect the residues at the zeros, at \(s=0\) and at the trivial zeros. For \(\chi\), treat \(\widehat G_\chi=S_\chi+\frac{L'}{L}(1,\chi)x\) in the same way, where \(S_\chi(x)=\frac1{2\pi i}\int_{(2)}-\frac{L'}{L}(s,\chi)\frac{x^s}{s(s-1)}\,ds\) converges absolutely: the residue \(-\frac{L'}{L}(1,\chi)x\) at \(s=1\) cancels the linear term; for odd \(\chi\), \(L(0,\chi)\neq0\), the residue at \(s=0\) is \(\frac{L'}{L}(0,\chi)\), and the residue at the trivial zero \(1-2k\) is \(-x^{1-2k}/((2k-1)2k)\); for even \(\chi\), \(s=0\) is a zero of \(L\) that combines with the pole of the kernel into a double pole whose residue contains \(\log x\) ([[character-parity]]). The sums over zeros converge absolutely, because \(|\rho(1-\rho)|\gg|\rho|^2\) and \(\sum_\rho|\rho|^{-2}<\infty\), so that \(\bigl|\sum_\rho x^\rho/(\rho(1-\rho))\bigr|\le x^\Theta\sum_\rho|\rho(1-\rho)|^{-1}\).

(b) If \(|G(x)|\le Cx^\theta\), then \(\int_1^\infty G(x)x^{-s-1}\,dx\) converges absolutely on \(\operatorname{Re}s>\theta\) and defines a holomorphic function there ([[mellin-transform]]); it equals \(F\) on \(\operatorname{Re}s>1\), so by the identity theorem \(F\) extends holomorphically to \(\operatorname{Re}s>\theta\). But a zero \(\rho\) of \(\zeta\) of order \(m\) with \(\operatorname{Re}\rho>\theta\) is a pole of \(F\) with residue \(m/(\rho(1-\rho))\neq0\), a contradiction. For \(G_\chi\) the transform is \(\tfrac12(F_\chi+F_{\bar\chi})\), with residue \((m_\chi(\rho)+m_{\bar\chi}(\rho))/(2\rho(1-\rho))\) at \(\rho\); both orders are non-negative, so the residue is non-zero as soon as \(m_\chi(\rho)>0\).

(c) Follows from (a) and (b). The precise bound: under RH, \(\rho(1-\rho)=|\rho|^2\), so the sum over zeros has absolute value at most \(\sqrt x\sum_\rho|\rho|^{-2}\), and \(\sum_\rho\frac1{\rho(1-\rho)}=2+\gamma-\log4\pi\) ([[hadamard-product]]); the sum over the trivial zeros is at most \(x^{-2}/(6(1-x^{-2}))\).

## Intuition

The terms of a pair of conjugate zeros \(\rho=\beta\pm i\gamma_0\) add up to \(2\operatorname{Re}\bigl(x^\rho/(\rho(1-\rho))\bigr)\), a real function of size \(x^\beta\) that oscillates in \(\log x\) with frequency \(\gamma_0\) and takes both signs. A real zero \(\beta\in(\tfrac12,1)\) would contribute a term of one sign, \(x^\beta/(\beta(1-\beta))>0\). So an upper bound alone should already exclude zeros off the critical line: a real zero pushes \(G\) up directly, complex zeros push it up at some \(x\) through the oscillation. This is only motivation; the proof of [[windowed-landau-criterion|the windowed Landau criterion]] does not look at the oscillation of single zeros but at the poles of the Mellin transform, and it needs the residues at real poles to be positive. For \(\zeta\) itself there are no real zeros in \((0,1)\); for positive combinations of \(G\) and the \(G_\chi\), the residues at real zeros are automatically positive.

## Examples

\(G(10^6)\approx11.040\) and \(G(2\cdot10^6)\approx-12.268\), while \(\log2\pi\approx1.838\) and the bound under RH is \(0.04619\sqrt x\), about \(46.2\) at \(10^6\). Write \(T(x)=\sum_{k\ge1}x^{-2k}/\bigl(2k(2k+1)\bigr)\), minus the contribution of the trivial zeros; the normalised quantity \(R(x)=(G(x)-\log2\pi+T(x))/\sqrt x\) is exactly the sum over zeros divided by \(\sqrt x\). Over the whole range \(2\le x\le10^7\), \(R\) has maximum \(R(3100)\approx0.01867\) and minimum \(R(319439)\approx-0.02268\), both less than half the bound.

At \(x=1\) both formulas of (a) can be checked by hand. For \(\zeta\): \(G(1)=1+\gamma\), and the right side is \(\log2\pi+(2+\gamma-\log4\pi)-(1-\log2)=1+\gamma\). For \(\chi_{-4}\) (an odd character): \(\widehat G_{\chi_{-4}}(1)=\frac{L'}{L}(1,\chi_{-4})\approx0.245610\), \(\frac{L'}{L}(0,\chi_{-4})\approx0.783189\), and \(\sum_{k\ge1}\frac1{(2k-1)2k}=\log2\), so
\[
\sum_{\rho_\chi}\frac1{\rho_\chi(1-\rho_\chi)}=0.245610-0.783189+\log2\approx0.155568 .
\]
Summing directly over the \(64\) zeros of \(L(s,\chi_{-4})\) below height \(120\) (the first is \(\tfrac12+6.020949\,i\)) gives \(0.14144\), and adding the tail estimated from the density of zeros, \(0.01415\), gives \(0.15559\), in agreement. So under the generalized Riemann Hypothesis for \(\chi_{-4}\), \(|G_{\chi_{-4}}(x)-\frac{L'}{L}(0,\chi_{-4})|\le0.1556\sqrt x+O(x^{-1})\). The actual values \(G_{\chi_{-4}}(10^6)-0.7832\approx-19.63\) and \(G_{\chi_{-4}}(2\cdot10^6)-0.7832\approx52.97\) are \(13\%\) and \(24\%\) of the bound. The constant is larger than for \(\zeta\) because the first zero of \(L(s,\chi_{-4})\) is lower.

![The normalised smoothed Chebyshev function and the bound under the Riemann Hypothesis](figures/g-normalised.svg)

*Figure: \(R(x)=(G(x)-\log2\pi+T(x))/\sqrt x\) with \(T(x)=\sum_{k\ge1}x^{-2k}/(2k(2k+1))\), for \(10\le x\le10^7\) (logarithmic horizontal axis); the dashed lines are the bound \(\pm(2+\gamma-\log4\pi)\) under RH. See the [computations](#/computations?at=g-function-bound).*

## Role in this problem

Here is where the exponent \(\tfrac12\) in [the proof route](#/book/part-statement) comes from: the order of growth of \(G\) and \(G_\chi\) is the supremum of the real parts of the zeros, so an upper bound of size \(x^{1/2+\varepsilon}\) is as strong as RH or GRH. What the route has to prove is the one-sided form of such a bound, on windows only ([[window-inequality]]), and [[windowed-landau-criterion|the windowed Landau criterion]] turns it into the absence of zeros in the half-plane; the only difficulty beyond (b) is that the bound is one-sided and holds on a sequence of windows only. In the other direction, (a) shows that the GRH for the characters involved implies the window inequality, even for all large \(x\); together with the windowed criterion, the window inequality is equivalent to the GRH for these characters ([[window-inequality-strength]]).

## Sources

- Ingham 1932; Montgomery–Vaughan 2007: the smoothed explicit formula and the value of \(\sum_\rho1/(\rho(1-\rho))\); Davenport 2000: the trivial zeros of \(L(s,\chi)\) and the term at \(s=0\).
- paper-adriazola-route §2.6 and Figure 1 (the numerical plot of \((G(x)-\log2\pi)/\sqrt x\)).
- paper-rubinstein-zeta §I.1 (the explicit formula as motivation, the numerical check of \(G\)).
- paper-jaswal-zenodo §3.1 (the remainder for \(G_\chi\) is \(O(\log x)\)).
- Numerical values: \(G\) from prime powers up to \(10^7\); the zeros of \(L(s,\chi_{-4})\) and \(\frac{L'}{L}(0,\chi_{-4})\) computed with mpmath.
