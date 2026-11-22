## Definition

For \(0<a\le1\) and \(\operatorname{Re}s>1\), the **Hurwitz zeta function** is
\[
\zeta(s,a)=\sum_{n\ge0}(n+a)^{-s}.
\]
For \(a=1\) it is \(\zeta(s)\). It continues to a meromorphic function on \(\mathbb C\) whose only pole is a simple pole at \(s=1\) with residue 1 ([[analytic-continuation|analytic continuation]]). At negative integers its values are given by Bernoulli polynomials:
\[
\zeta(-k,a)=-\frac{B_{k+1}(a)}{k+1}\quad(k\ge0),\qquad\text{in particular}\quad \zeta(0,a)=\tfrac12-a .
\]

**Continuation and values at negative integers (a proof).** For \(\operatorname{Re}s>1\), summing \(\Gamma(s)(n+a)^{-s}=\int_0^\infty t^{s-1}e^{-(n+a)t}dt\) over \(n\) gives
\[
\Gamma(s)\,\zeta(s,a)=\int_0^\infty t^{s-1}\frac{e^{(1-a)t}}{e^t-1}\,dt .
\]
The part over \((1,\infty)\) converges for every \(s\) and is entire. On \((0,1)\), use the generating function of the Bernoulli polynomials \(\dfrac{te^{xt}}{e^t-1}=\sum_{n\ge0}B_n(x)\dfrac{t^n}{n!}\) (with \(x=1-a\)) and integrate termwise: the result is \(\sum_{n\ge0}\dfrac{B_n(1-a)}{n!\,(s+n-1)}\), with a simple pole at \(s=1-n\) of residue \(B_n(1-a)/n!\). Now divide by \(\Gamma(s)\): \(n=0\) gives the pole at \(s=1\) with residue 1; for \(n\ge1\), \(\Gamma\) has residue \((-1)^{n-1}/(n-1)!\) at \(1-n\), the poles cancel, and \(\zeta(1-n,a)=(-1)^{n-1}B_n(1-a)/n=-B_n(a)/n\) (using \(B_n(1-x)=(-1)^nB_n(x)\)). This is the formula above.

**Decomposing Dirichlet L-functions.** Let \(\chi\) be a Dirichlet character modulo \(N\). Grouping \(n\) by residue classes modulo \(N\), \(n=a+mN\) with \(1\le a\le N\) and \(m\ge0\):
\[
L(s,\chi)=\sum_{a=1}^{N}\chi(a)\sum_{m\ge0}(a+mN)^{-s}=N^{-s}\sum_{a=1}^{N}\chi(a)\,\zeta\Bigl(s,\frac aN\Bigr).
\]
The right side is a linear combination of finitely many meromorphic functions, so \(L(s,\chi)\) continues to \(\mathbb C\). At \(s=1\) the term of \(a\) has residue \(N^{-1}\chi(a)\), so the total residue is \(N^{-1}\sum_a\chi(a)\); for non-trivial \(\chi\) it is 0 and \(L(s,\chi)\) is entire ([[dirichlet-l-function]]). More precisely, \(\zeta(s,a)=\tfrac1{s-1}-\psi(a)+O(s-1)\) with \(\psi=\Gamma'/\Gamma\) (for \(a=1\) the constant term is \(-\psi(1)=\gamma\)). So for non-trivial \(\chi\),
\[
L(1,\chi)=-\frac1N\sum_{a=1}^{N}\chi(a)\,\psi\Bigl(\frac aN\Bigr).
\]

**Conjugation.** For real \(a\), \(\overline{\zeta(\bar s,a)}=\zeta(s,a)\): this holds termwise on \(\operatorname{Re}s>1\) and extends to the whole domain by the identity theorem. Substituting into the decomposition and using \(\overline{\chi(a)}=\bar\chi(a)\),
\[
L(\bar s,\bar\chi)=\overline{L(s,\chi)}\qquad(s\neq1\ \text{or}\ \chi\neq1).
\]
So a zero \(\rho\) of \(L(s,\chi)\) corresponds to a zero \(\bar\rho\) of \(L(s,\bar\chi)\); for a real character the zeros are symmetric about the real axis.

**How Mathlib writes it.** The parameter \(a\) lives on the circle \(\mathbb R/\mathbb Z\) (`UnitAddCircle`), and `hurwitzZeta a s = hurwitzZetaEven a s + hurwitzZetaOdd a s`, the even and odd parts being built from Mellin transforms of Jacobi theta functions; for \(a\in[0,1]\) and \(\operatorname{Re}s>1\) it equals \(\sum_{n\ge0}(n+a)^{-s}\) (`hasSum_hurwitzZeta_of_one_lt_re`). `riemannZeta` is defined as `hurwitzZetaEven 0`, and L-functions are defined as `ZMod.LFunction`: \(N^{-s}\sum_{j\in\mathbb Z/N}\Phi(j)\,\zeta(s,j/N)\).

## Intuition

A Dirichlet character only sees \(n\bmod N\), so \(L(s,\chi)\) is a \(\chi\)-weighted sum of "the zeta functions of the residue classes". The Hurwitz zeta function is the zeta function of one residue class: \(\sum n^{-s}\) over the progression \(a,a+N,a+2N,\dots\), which after scaling by \(N\) becomes \(\sum(m+a/N)^{-s}\).

Every residue class contributes a pole with the same residue (each class contains "equally many" integers); orthogonality of characters makes these poles cancel, which is why L-functions of non-trivial characters are entire.

Mathlib's construction has an intuitive meaning too: by Poisson summation, the theta function \(\sum_ne^{-\pi(n+a)^2t}\) of the shifted lattice \(a+\mathbb Z\) becomes \(t^{-1/2}\sum_ne^{2\pi ina}e^{-\pi n^2/t}\): the shift turns into a phase. So under \(s\mapsto1-s\) the Mellin transform of the Hurwitz zeta function lands on a series with the phases \(e^{2\pi ina}\), not on itself; treating the even and odd parts separately corresponds to the two phases \(\cos\) and \(\sin\).

The Hurwitz zeta function itself has no Euler product (the numbers \(n+a\) carry no multiplicative structure), and so no Riemann hypothesis: for rational \(a\neq\tfrac12,1\), \(\zeta(s,a)\) already has zeros in \(\operatorname{Re}s>1\). Arithmetic appears only in the weighted combinations \(L(s,\chi)\).

## Examples

**\(a=\tfrac12\).** \(\sum_{n\ge0}(n+\tfrac12)^{-s}=2^s\sum_{n\ge0}(2n+1)^{-s}=2^s(1-2^{-s})\zeta(s)\), that is,
\[
\zeta\bigl(s,\tfrac12\bigr)=(2^s-1)\,\zeta(s).
\]
At \(s=0\): the left side is \(\tfrac12-\tfrac12=0\) and the right side \((1-1)\zeta(0)=0\). At \(s=-1\): the right side is \((\tfrac12-1)\cdot(-\tfrac1{12})=\tfrac1{24}\); the left side is \(-B_2(\tfrac12)/2\) with \(B_2(x)=x^2-x+\tfrac16\), \(B_2(\tfrac12)=\tfrac14-\tfrac12+\tfrac16=-\tfrac1{12}\), giving \(\tfrac1{24}\). The two sides agree.

**The character modulo 4.** \(\chi_4(1)=1\) and \(\chi_4(3)=-1\), so
\[
L(s,\chi_4)=4^{-s}\Bigl(\zeta\bigl(s,\tfrac14\bigr)-\zeta\bigl(s,\tfrac34\bigr)\Bigr).
\]
Both Hurwitz zeta functions have residue 1 at \(s=1\), and the poles cancel in the difference. By the formula above and the reflection formula \(\psi(1-x)-\psi(x)=\pi\cot\pi x\) for \(\psi\),
\[
L(1,\chi_4)=-\tfrac14\bigl(\psi(\tfrac14)-\psi(\tfrac34)\bigr)=\tfrac14\,\pi\cot\tfrac\pi4=\frac\pi4 ,
\]
which is Leibniz's series \(1-\tfrac13+\tfrac15-\cdots\). At \(s=0\): \(\zeta(0,\tfrac14)-\zeta(0,\tfrac34)=\tfrac14-(-\tfrac14)=\tfrac12\), so \(L(0,\chi_4)=\tfrac12\). At \(s=2\) the right side is numerically Catalan's constant \(0.915966\ldots=1-\tfrac19+\tfrac1{25}-\cdots\).

## Role in this problem

- **The functions of the final statements are built from it.** `riemannZeta` and `DirichletCharacter.LFunction` in (S1)–(S4) are functions that Mathlib defines through Hurwitz zeta functions {{status:code-review}}; their continuation, functional equations and non-vanishing on \(\operatorname{Re}s\ge1\) are all proved in Mathlib from this construction {{status:mathlib}}.
- **Conjugation in the windowed criterion.** The function \(G_\chi=\operatorname{Re}\widehat G_\chi\) of Part I pairs \(\chi\) with \(\bar\chi\) ([[smoothed-chebyshev-functions]]), which needs \(L(\bar s,\bar\chi)=\overline{L(s,\chi)}\). We did not find this lemma in Mathlib; the archive proves it itself: `Deduction.LFunctionConjugation.hurwitz_conj` gives the conjugation relation for Hurwitz zeta functions, and `Deduction.LFunction_conj` derives \(L(\bar s,\chi^{-1})=\overline{L(s,\chi)}\) from the decomposition above; it is used in the pole data of the [[windowed-landau-criterion|windowed Landau criterion]] {{status:code-review}}.
- **The endgame does not use it directly.** The endgame uses only ready-made properties of `LFunction` (functional equation, Euler factor relation) and never unfolds to Hurwitz zeta functions {{status:certified}}.

## Common pitfalls

- **Mathlib's parameter is taken modulo 1.** `hurwitzZeta (a + 1) = hurwitzZeta a`, while classically \(\zeta(s,a+1)=\zeta(s,a)-a^{-s}\). The two agree for \(a\in(0,1]\).
- **The term for \(a=0\).** For \(a=0\), Mathlib's series \(\sum_{n\ge0}(n+a)^{-s}\) contains the term \(n=0\), \(0^{-s}\), and Mathlib's convention is \(0^{-s}=0\) for \(s\neq0\); hence `hurwitzZeta 0 = riemannZeta` (`HurwitzZeta.hurwitzZeta_zero`).
- **Discontinuity as \(a\to0^+\).** The classical \(\zeta(s,a)\) contains the term \(a^{-s}\) for \(n=0\), which tends to infinity as \(a\to0^+\) (for \(\operatorname{Re}s>0\)); in Mathlib, `hurwitzZeta 0` is \(\zeta\). The parameter on the circle \(\mathbb R/\mathbb Z\) takes \(\zeta(s,1)=\zeta(s)\) as the value at \(0\), which is consistent with continuity at \(a=1\) but not at \(a=0^+\).
- **The Hurwitz zeta function has no self-symmetric functional equation.** Its functional equation relates \(\zeta(1-s,a)\) to the periodic zeta function \(\sum e^{2\pi ina}n^{-s}\), not to itself; a symmetry holds only for the combinations of primitive characters.
- **Conjugation requires the conjugate character.** In general \(L(\bar s,\chi)\neq\overline{L(s,\chi)}\); \(\chi\) must be replaced by \(\bar\chi=\chi^{-1}\) at the same time.

## Sources

- Davenport 2000: the Hurwitz zeta function and the decomposition of \(L(s,\chi)\); T. M. Apostol, *Introduction to Analytic Number Theory* (Apostol 1976): continuation of the Hurwitz zeta function and \(\zeta(-k,a)\).
\(- H\). Davenport, H. Heilbronn, J. London Math. Soc. 11 (1936): for rational \(a\neq\tfrac12,1\) or transcendental \(a\), \(\zeta(s,a)\) has zeros in \(\operatorname{Re}s>1\).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/LSeries/HurwitzZeta.lean` (`HurwitzZeta.hurwitzZeta`, `HurwitzZeta.hasSum_hurwitzZeta_of_one_lt_re`, `HurwitzZeta.hurwitzZeta_residue_one`); `Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean` (`HurwitzZeta.hurwitzZetaEven`); `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `HurwitzZeta.hurwitzZeta_zero`); `Mathlib/NumberTheory/LSeries/ZMod.lean` (`ZMod.LFunction`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`); `Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean` (`HurwitzZeta.hurwitzZeta_neg_nat`).
- Archive: `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/LFunctionConj.lean` (`Deduction.LFunctionConjugation.hurwitz_conj`, `Deduction.LFunction_conj`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/LandauTheorems/poleData.lean`.
