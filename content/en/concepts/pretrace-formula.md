## Content

The Gram matrices of Poincaré series are computed by one procedure: replace one series by its definition, collapse the sum against the integral (**unfolding**), and sort what remains by double cosets. The identity coset gives a main term, the others give orbital integrals. This page sets out the procedure in the classical case and in general, and names the trace formulas it belongs to.

### The Petersson inner product and Poincaré series

For cusp forms \(f,g\) of weight \(k\) on \(\Gamma=\mathrm{SL}_2(\mathbb Z)\) ([[modular-forms]]) the **Petersson inner product** is \(\langle f,g\rangle=\int_{\Gamma\backslash\mathbb H}f(z)\overline{g(z)}\,y^k\,\frac{dx\,dy}{y^2}\); the Hecke operators are self-adjoint for it, so the cusp forms have an orthogonal basis of eigenforms. Adelically it is the \(L^2\) inner product on \(G(F)\backslash G(\mathbb A_F)\) modulo the centre ([[automorphic-forms-adelic]]). For \(k\ge4\) even and \(m\ge1\) the **Poincaré series**
\[
P_m(z)=\sum_{\gamma\in\Gamma_\infty\backslash\Gamma}j(\gamma,z)^{-k}e(m\gamma z),\qquad j(\gamma,z)=cz+d,\quad e(w)=e^{2\pi iw},
\]
converges absolutely and is a cusp form; \(\Gamma_\infty\) is the stabiliser of \(\infty\).

Proposition 1 (Petersson). For \(f=\sum_na_f(n)e(nz)\) a cusp form of weight \(k\), \(\langle f,P_m\rangle=\frac{\Gamma(k-1)}{(4\pi m)^{k-1}}\,a_f(m)\).

Proof. Since \(f(\gamma z)=j(\gamma,z)^kf(z)\) and \(\operatorname{Im}\gamma z=y/|j(\gamma,z)|^2\), the integrand is \(\sum_\gamma f(\gamma z)\overline{e(m\gamma z)}(\operatorname{Im}\gamma z)^k\) times the invariant measure. The sum over \(\Gamma_\infty\backslash\Gamma\) against an integral over \(\Gamma\backslash\mathbb H\) is an integral over \(\Gamma_\infty\backslash\mathbb H=\{0\le x\le1,\ y>0\}\):
\[
\langle f,P_m\rangle=\int_0^\infty\int_0^1f(x+iy)\,e(-mx)\,e^{-2\pi my}\,y^{k-2}\,dx\,dy=a_f(m)\int_0^\infty e^{-4\pi my}y^{k-2}\,dy.
\]
∎

Applied to \(f=P_n\), the same unfolding sorts the terms of \(P_n\) by the double cosets \(\Gamma_\infty\backslash\Gamma/\Gamma_\infty\), indexed by \(c\ge0\) and \(d\bmod c\): the identity coset \(c=0\) gives \(\delta_{mn}\), and the others give Kloosterman sums \(S(m,n;c)=\sum_{x\bmod c}^*e\bigl((mx+n\bar x)/c\bigr)\) times Bessel functions. This is Petersson's formula
\[
\langle P_m,P_n\rangle=\frac{\Gamma(k-1)}{(4\pi\sqrt{mn})^{k-1}}\Bigl(\delta_{mn}+2\pi i^{-k}\sum_{c\ge1}\frac{S(m,n;c)}c\,J_{k-1}\Bigl(\frac{4\pi\sqrt{mn}}c\Bigr)\Bigr).
\]
Since \(J_{k-1}(t)\le(t/2)^{k-1}/\Gamma(k)\), the non-identity terms are tiny when \(4\pi\sqrt{mn}\) is small compared to \(k\): Poincaré series of different frequencies are then nearly orthogonal.

### The pre-trace formula

Let \(G\) be unimodular, \(\Gamma\subset G\) a discrete subgroup of finite covolume, and \(k\) an integrable function on \(G\). The operator \(R(k)\varphi(x)=\int_Gk(g)\varphi(xg)\,dg\) on \(L^2(\Gamma\backslash G)\) has the kernel \(K(x,y)=\sum_{\gamma\in\Gamma}k(x^{-1}\gamma y)\) whenever the sum converges, and on the discrete spectrum \(K(x,y)=\sum_j(R(k)\varphi_j)(x)\overline{\varphi_j(y)}\) for an orthonormal basis \(\varphi_j\). This identity of a geometric sum and a spectral sum is the **pre-trace formula**. If \(k(g)=d_\pi\overline{\langle\pi(g)v,v\rangle}\) is a normalised matrix coefficient of an integrable discrete series \(\pi\) with \(\|v\|=1\), then by Schur orthogonality \(R(k)\) is the orthogonal projection onto the vectors of type \(v\) in the \(\pi\)-isotypic part ([[discrete-series]]). Integrating the diagonal \(x=y\) over \(\Gamma\backslash G\), for \(\Gamma\) torsion-free and cocompact, gives
\[
m(\pi,\Gamma)=d_\pi\operatorname{vol}(\Gamma\backslash G)+\sum_{\{\gamma\}\neq1}\operatorname{vol}(\Gamma_\gamma\backslash G_\gamma)\int_{G_\gamma\backslash G}k(x^{-1}\gamma x)\,dx :
\]
the identity contributes the formal degree times the volume, and the multiplicity is close to it when the other orbital integrals are small. As \(\Gamma\) shrinks, \(m(\pi,\Gamma)/\operatorname{vol}(\Gamma\backslash G)\to d_\pi\); this is the limit multiplicity theorem.

### Trace formulas

The **Selberg trace formula** for compact \(\Gamma\backslash G\) is the integrated pre-trace formula for every test function: \(\sum_\pi m(\pi,\Gamma)\operatorname{tr}\pi(k)=\sum_{\{\gamma\}}\operatorname{vol}(\Gamma_\gamma\backslash G_\gamma)\int_{G_\gamma\backslash G}k(x^{-1}\gamma x)\,dx\). **Arthur's trace formula** extends it to reductive groups over number fields, where the continuous spectrum and non-compact orbits require truncation. The **relative trace formula** (Jacquet) integrates the kernel over two subgroups \(H_1\), \(H_2\) against characters: the spectral side becomes a sum of products of periods along \(H_1\) and \(H_2\), the geometric side a sum of relative orbital integrals over \(H_1\backslash G/H_2\). Petersson's formula is the case of \(\mathrm{SL}_2\) with \(H_1=H_2\) the unipotent subgroup and the characters \(e(mx)\), \(e(nx)\).

## Example

\(\Gamma=\mathrm{SL}_2(\mathbb Z)\); write \(\widetilde G_{mn}\) for the bracket in Petersson's formula. For \(k=12\), where the space of cusp forms is spanned by \(\Delta\), the \(2\times2\) matrix for \(m,n\in\{1,2\}\) is
\[
\widetilde G=\begin{pmatrix}2.84029&-1.50629\\-1.50629&0.79883\end{pmatrix},\qquad\det\widetilde G\approx3\times10^{-24},
\]
singular as it must be: two Poincaré series in a space of dimension \(1\) are proportional. Proposition 1 gives \(P_1=\frac{\Gamma(11)}{(4\pi)^{11}\|\Delta\|^2}\Delta\), hence \(\widetilde G_{11}=\Gamma(11)/((4\pi)^{11}\|\Delta\|^2)\), and \(\widetilde G_{11}=2.84029\) returns \(\|\Delta\|^2=1.0353620568\times10^{-6}\). For \(k=24\) (dimension \(2\)) the \(3\times3\) matrix for \(m,n\le3\) is singular: its determinant is zero to working precision. For \(k=100\) (dimension \(8\)) the matrix for \(m,n\le3\) has off-diagonal entries below \(2.2\times10^{-39}\) and diagonal entries within \(4\times10^{-31}\) of \(1\).

## Role in this problem

The main line uses this procedure in two places. The first is the second moment of Theorem B. The image of the Poincaré map consists of Poincaré series along the Bessel subgroup, and the blocks of the operators \(\mathcal P^*s\mathcal P\) are Petersson products of these series; unfolding one of the series, the remaining sum is sorted by the position of the rational points \(\gamma\) relative to an isotropic frame: the terms in the Bessel subgroup give a twisted translation, and the others split into near terms, remaining terms and the main term, which lies in the big cell of the Bruhat decomposition and, at finitely many places, becomes Kloosterman sums times orbital integrals at infinity ([[unfolding-second-moment]], [[terms-and-cells]], [[kloosterman-orbital]], [[energy-estimate]]). This is the geometric side of a relative trace formula; the main line needs only an upper bound for the second moment and does not use a spectral side. The second is the count of the dimension of the target. One compares the simple trace formulas of \(\mathrm U(Y_0)\) and \(\mathrm U(W_j)\), with test functions that are idempotents of discrete series with a very large gap at infinity (the \(k\) of the pre-trace formula above) and cuspidal at one split place; the orbital integrals of these idempotents vanish off the elliptic elements (the Selberg principle), and the elliptic terms agree on the two sides, so every Hecke eigensystem has the same multiplicity on both ([[equal-multiplicities]]). The dimension of the target is then counted on the definite space \(W_m\) and bounded by a formal degree times a mass, the same shape as the main term of the limit multiplicity above ([[proof-of-theorem-b]]).

## Sources

- Petersson 1932 (the inner product and Poincaré series); Iwaniec 1997, Iwaniec–Kowalski 2004 (Petersson's formula, Kloosterman sums, the bound for \(J_{k-1}\)); Selberg 1956; Arthur 2005 (an introduction to the trace formula); Jacquet 1986 (the relative trace formula); DeGeorge–Wallach 1978, Clozel 1986 (limit multiplicities); Arthur–Clozel 1989, Harris–Labesse 2004 (the simple trace formula with a cuspidal component); Harish-Chandra 1966 (the Selberg principle).
- Lean (commit `72fead10`): `New/Spanning/Unfolding/PoincareSeries.lean` (`New.Filling.Fits.poincareSeries`, `New.Filling.Fits.petersson_poincare`: the Petersson products of translated series are amplitude sums); `New/Spanning/MainTerm/KloostermanSum.lean`; `Lib/Adelic/TraceFormula/TraceComparison.lean` (`New.trace_comparison`, `New.Space.orbitalIntegral_eq_zero`); `New/Spanning/SecondMoment/SpanningTheorem.lean` (`New.Data.targetDim_le_card_mul_besselDegree_mul_mass`).
- Liu, *The Rhythm of Primes*, §25, Theorem 25.6, p. 182; §26, p. 186; §28, p. 216; §23, Theorem 23.2, p. 161; Appendix B.17, Theorem B.29, p. 472.
- Computations: Petersson's formula evaluated with mpmath to 30 digits; \(c\le400\) for \(k=12\), \(c\le200\) for \(k=24\), \(c\le50\) for \(k=100\).
