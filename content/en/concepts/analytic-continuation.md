## Content

**The identity theorem.** Let \(U\subset\mathbb C\) be a connected open set and \(f,g\) holomorphic on \(U\). If \(f=g\) on a set that has an accumulation point in \(U\) (for instance on some small open set), then \(f=g\) on all of \(U\) ([[identity-theorem-isolated-zeros]]). Proof: the Taylor coefficients of \(f-g\) at the accumulation point all vanish, and the set of points near which \(f-g\) vanishes identically is open and closed.

**Uniqueness of continuation.** Let \(f\) be holomorphic on an open set \(V\subset U\) with \(U\) connected. If there is a holomorphic \(F\) on \(U\) with \(F|_V=f\), there is only one: two such functions agree on \(V\) and hence, by the identity theorem, on \(U\). \(F\) is called the **analytic continuation** of \(f\) to \(U\). The same holds for meromorphic functions: poles are isolated, and removing them leaves the region connected.

**"Values outside the series".** The series \(\sum n^{-s}\) of [[riemann-zeta-function|\(\zeta\)]] converges only for \(\operatorname{Re}s>1\), and the holomorphic function it defines there has a unique continuation to the connected open set \(\mathbb C\setminus\{1\}\). Whenever one writes \(\zeta(s)\) with \(\operatorname{Re}s\le1\), one means the value of this continuation; likewise for \(L(s,\chi)\) ([[dirichlet-l-function]]). Uniqueness guarantees that whatever method builds the continuation (partial summation, theta functions, the [[hurwitz-zeta|Hurwitz zeta function]]), the function obtained is the same.

**Identities persist.** An identity proved on \(\operatorname{Re}s>1\) from the series or the Euler product holds on a whole connected region as soon as both sides are meromorphic there. For example the conjugation symmetry \(\zeta(\bar s)=\overline{\zeta(s)}\): both sides agree termwise on \(\operatorname{Re}s>1\) (the coefficients are real), and \(s\mapsto\overline{\zeta(\bar s)}\) is also holomorphic on \(\mathbb C\setminus\{1\}\), so the identity holds everywhere.

## Intuition

A series is one representation of a function, not the function itself. \(\sum_{n\ge0}z^n\) converges only for \(|z|<1\), while the function \(1/(1-z)\) it represents is defined on \(\mathbb C\setminus\{1\}\); at \(z=2\) that function takes the value \(-1\), which does not mean that \(1+2+4+\cdots\) "equals" \(-1\).

Holomorphic functions are extremely rigid: their values on any small disc determine their values on the whole connected region. So continuation is not a choice but a discovery: if a continuation exists, there is only one. The difficulty is existence, which requires a representation that converges on a larger region.

## Examples

**The alternating zeta function.** Put \(\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\). For \(\operatorname{Re}s>1\), subtracting twice the even terms,
\[
\eta(s)=\zeta(s)-2\cdot2^{-s}\zeta(s)=(1-2^{1-s})\,\zeta(s).
\]
The series for \(\eta\) converges for \(\operatorname{Re}s>0\) ([[dirichlet-series|Dirichlet series]] with bounded partial sums), so \(\zeta(s)=\eta(s)/(1-2^{1-s})\) continues \(\zeta\) to \(\operatorname{Re}s>0\) (except at the points \(s=1+2\pi ik/\log2\) where \(1-2^{1-s}=0\); at those with \(k\neq0\), \(\eta\) vanishes too and the singularity is removable).

- **At \(s=1\).** \(1-2^{1-s}=(s-1)\log2+O((s-1)^2)\) and \(\zeta(s)=\tfrac1{s-1}+O(1)\), so \(\eta(1)=\log2\); this is \(1-\tfrac12+\tfrac13-\cdots=\log2\).
- **At \(s=\tfrac12\).** Numerically \(\eta(\tfrac12)\approx0.604899\) and \(1-2^{1/2}\approx-0.414214\), so \(\zeta(\tfrac12)\approx0.604899/(-0.414214)\approx-1.460355\). This value is not \(\sum n^{-1/2}\) (which diverges) but the value of the continuation.

**Conjugation symmetry in Mathlib.** The proof of `riemannZeta_conj` is exactly the argument above: check termwise on \(\operatorname{Re}z>1\), then use the identity theorem `AnalyticOnNhd.eqOn_of_preconnected_of_eventuallyEq` on the connected set \(\{1\}^c\); at \(s=1\) one checks separately that the conventional value is real {{status:mathlib}}.

## Role in this problem

- **The final statements are about continuations.** The zeros in (S1)–(S4) are zeros of the continuations `riemannZeta` and `DirichletCharacter.LFunction`; in the critical strip no series is available at all {{status:code-review}}. Mathlib constructs these continuations from Hurwitz zeta functions and Mellin transforms of Jacobi theta functions {{status:mathlib}}.
- **The identities used in the endgame hold on the whole plane.** The functional equations `riemannZeta_one_sub` and `IsPrimitive.completedLFunction_one_sub` are identities on the whole plane; the deduction certified by this site uses them to reflect zeros with \(\operatorname{Re}s<\tfrac12\) {{status:certified}} ([[rh-from-right-half-plane]]).
- **The windowed Landau criterion assumes the continuation exists.** The criterion (main-line paper, Theorem 2.4) requires the Mellin transform \(A(s)\) to continue to a meromorphic function on \(\mathbb C\), and its conclusion is about the poles of the continuation {{status:paper}}; the classical [[landau-nonnegative-coefficients|Landau theorem]] says precisely that continuation is obstructed at the abscissa of convergence.
\(- **A\) continuation argument in the development itself.** The archive's `Deduction.LFunctionConjugation.hurwitz_conj_real` first proves the conjugation relation of the Hurwitz zeta function termwise on \(\operatorname{Re}s>1\), removes the pole at \(s=1\), and extends it to all of \(\mathbb C\) with the identity theorem `AnalyticOnNhd.eq_of_eventuallyEq`; this gives `Deduction.LFunction_conj`, \(L(\bar s,\chi^{-1})=\overline{L(s,\chi)}\), which the windowed criterion uses to pair \(\chi\) with \(\bar\chi\) {{status:code-review}}.

## Common pitfalls

- **Continuation is not a summation method.** \(\zeta(-1)=-\tfrac1{12}\) is a value of the continuation; it does not mean that \(1+2+3+\cdots\) converges to \(-\tfrac1{12}\).
- **Uniqueness needs connectedness.** On \(\mathbb C\setminus\{0\}\), \(\log z\) has no single-valued continuation; \(\zeta\) has no such problem, since \(\mathbb C\setminus\{1\}\) is connected and \(\zeta\) is single-valued and holomorphic there.
- **Mathlib gives a value at poles too.** `riemannZeta 1` has a conventional value ([[mathlib-junk-values]]), which is not a value of the continuation (the continuation is not defined at 1).
- **`LSeries` does not continue itself.** Mathlib's `LSeries` is 0 where the series does not converge absolutely; the continuation is a separately defined function ([[dirichlet-series]]).

## Sources

\(- L\). V. Ahlfors, *Complex Analysis* (Ahlfors 1979): the identity theorem and analytic continuation.
- Titchmarsh 1986 (*The Theory of the Riemann Zeta-Function*): continuations of \(\zeta\) and the function \(\eta\).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/Analysis/Analytic/Uniqueness.lean` (`AnalyticOnNhd.eqOn_of_preconnected_of_eventuallyEq`, `AnalyticOnNhd.eq_of_eventuallyEq`); `Mathlib/Analysis/Analytic/IsolatedZeros.lean` (`AnalyticOnNhd.eqOn_of_preconnected_of_frequently_eq`); `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`differentiableAt_riemannZeta`, `analyticOn_riemannZeta`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_conj`).
- Main-line paper (paper-adriazola-route) §2.3, Theorem 2.4 (hypotheses of the window theorem).
- Archive: `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/LFunctionConj.lean` (`Deduction.LFunctionConjugation.hurwitz_conj_real`, `Deduction.LFunction_conj`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/GchiConj.lean` (`Deduction.Gchi_conj_LFunction`).
- This repository: `lean/Solution/Endgame.lean`.
