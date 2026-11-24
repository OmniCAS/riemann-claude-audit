## Statement

Let \(U\subset\mathbb C\) be a connected open set. If two holomorphic functions agree on a set with an accumulation point in \(U\), they agree throughout \(U\). This is the **identity theorem**. In particular, if \(f\) is holomorphic on \(U\) and is not identically zero, its zeros have no accumulation point in \(U\). Equivalently, every compact subset of \(U\) contains only finitely many zeros.

If \(f(\rho)=0\), there is a unique integer \(m\ge1\) such that locally
\[
f(s)=(s-\rho)^m h(s),\qquad h(\rho)\ne0,
\]
with \(h\) holomorphic. The integer \(m\) is the **multiplicity** of the zero. This gives
\[
\frac{f'(s)}{f(s)}=\frac{m}{s-\rho}+\frac{h'(s)}{h(s)}.
\]
Thus a zero of any multiplicity produces a simple pole of the logarithmic derivative, with residue equal to that multiplicity. The same factorisation works at a pole of a meromorphic function, with \(m\) the negative of its pole order.

## Proof

Expand \(f\) at a zero \(\rho\). If the Taylor series has a non-zero coefficient, let \(m\) be the order of the first such term. Factoring out \((s-\rho)^m\) gives the stated factorisation. By continuity, \(h\) is non-zero on a sufficiently small disc, so \(\rho\) is isolated. If \(\rho\) is an accumulation point of zeros, every coefficient must therefore vanish, and \(f\) vanishes throughout a small disc.

Let \(V\) be the set of points of \(U\) with a neighbourhood on which \(f\) vanishes identically. By definition \(V\) is open. At a limit point of \(V\) in \(U\), every derivative of \(f\) vanishes by continuity. The Taylor series there is zero, so \(V\) is relatively closed in \(U\) as well. If \(V\) is nonempty, connectedness gives \(V=U\). Apply this argument to the difference of two functions to obtain the identity theorem. Differentiating the local factorisation and dividing by \(f\) gives the logarithmic derivative formula.

The identity theorem also gives uniqueness of meromorphic continuation. Two continuations agree in the original region of convergence. Removing the isolated poles leaves a connected region, since any compact path only has to detour around finitely many poles. The identity theorem makes the continuations agree away from the poles. Hence their Laurent expansions at the poles agree as well. Integral and series representations on different regions can thus describe one meromorphic function.

## Examples

Near \(s=-2\), put \(s=-2+w\). In the [[functional-equation-zeta|functional equation]], the cosine factor is \(\cos(3\pi/2-\pi w/2)=-\pi w/2+O(w^3)\). The remaining factors have product \(2(2\pi)^{-3}\Gamma(3)\zeta(3)\) at \(w=0\). Thus
\[
\zeta(-2+w)=-\frac{\zeta(3)}{4\pi^2}w+O(w^2).
\]
Since \(\zeta(3)>0\), the zero has multiplicity \(1\), and \(-\zeta'/\zeta\) has residue \(-1\) there. Multiplication by \(1/[s(s-1)]\) gives residue \(-1/6\), and the additional factor \(x^s\) gives the trivial-zero contribution in the previous section. At \(s=1\), on the other hand, \(\zeta\) has a simple pole, so \(-\zeta'/\zeta\) has residue \(+1\).

For discreteness, consider the entire function \((s-1)\zeta(s)\). It has value \(1\) at \(s=1\), where it introduces no new zero, and elsewhere its zeros and multiplicities agree with those of \(\zeta\). Thus every compact set, including one containing \(s=1\), contains only finitely many zeros. The local factorisation also shows that the integrand retains a simple pole even at a multiple zero. In a finite rectangle the residue sum can therefore be computed from a finite set of local expansions.

## Role in this problem

Zeros enter the [[explicit-formula|explicit formula]] with multiplicity because the contour shift picks up poles of the logarithmic derivative. In the [[mellin-transform-chebyshev|transforms of the smoothed sums]] in [the proof route](#/book/part-statement), a zero \(\rho\) of multiplicity \(m\) gives the residue \(-m/[\rho(\rho-1)]\). For a real zero \(0<\rho<1\) this is positive. In a positively weighted combination of transforms, residues at a shared zero add without cancellation, as in [[windowed-landau-criterion]].

Isolation is also used in [[windowed-landau-pole-data|choosing the nearest pole]]. Once a closed disc inside the domain contains a pole, the poles nearest to its centre can be selected from a finite set. This allows the disc to be enlarged slightly after their principal parts have been removed, as needed for the estimates in the next section.

## Sources

Ahlfors 1979, *Complex Analysis*, for the identity theorem and multiplicities. Titchmarsh 1986, *The Theory of the Riemann Zeta-Function*, for the functional equation. paper-adriazola-route §2.1–§2.2 for the poles of the smoothed transforms and the choice of a nearest pole.
