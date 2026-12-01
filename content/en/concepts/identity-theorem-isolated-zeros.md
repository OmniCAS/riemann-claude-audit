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

The main line uses this page three times in [[one-sided-criterion]]. The residues of Proposition 7 come from the fact proved here: for an entire function \(f\not\equiv0\), \((s-\rho)f'(s)/f(s)\to\operatorname{ord}_\rho f\); so the transform \(\Phi\) of the prime remainder has at most simple poles, and its residue \(r_q(\rho)\) is given by the orders of the zeros of the \(L\)-functions at \(\rho\), counted with multiplicity. Lemma 6 uses the identity theorem to show that \(G_q(1)\) is real: the imaginary part of \(G_q(x)/x-c_q\) is real-analytic on \([1,\infty)\) and vanishes on \((2,\infty)\), hence also at \(x=1\). Proposition 9 uses it to identify the Laplace integral on its half-plane of convergence with \(K/(s-\beta)-\Phi(s)\), so that Landau's lemma applies to the continuation of the latter.

## Sources

- Ahlfors 1979, *Complex Analysis*, for the identity theorem and multiplicities. Titchmarsh 1986, *The Theory of the Riemann Zeta-Function*, for the functional equation.
- Liu, *The Rhythm of Primes*, Lemmas 4.6–4.7 (p. 17), Proposition 4.9 (p. 18), Proposition 5.5 (p. 20).
- Lean, commit `72fead10`: `New.tendsto_sub_mul_logDeriv_entireL_analyticOrderNatAt` (`Lib/Analytic/EntireLFunction.lean`); `New.ofReal_re_logDerivMean_one` (`New/Reduction/Zeros/PrimeError.lean`, Lemma 6); `New.eventuallyEq_of_eq_far_right` (`Lib/Analytic/Landau.lean`).
