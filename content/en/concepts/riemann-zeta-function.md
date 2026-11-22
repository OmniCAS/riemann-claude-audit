## Definition

For \(\operatorname{Re}s>1\) the **Riemann zeta function** is defined by the absolutely convergent [[dirichlet-series|Dirichlet series]]

\[
\zeta(s)=\sum_{n\ge1}n^{-s}\qquad(\operatorname{Re}s>1).
\]

It is holomorphic on \(\operatorname{Re}s>1\) and has an [[analytic-continuation|analytic continuation]] to a meromorphic function on \(\mathbb C\) whose only pole is a simple pole at \(s=1\) with residue 1. Outside the region of convergence, “the value \(\zeta(s)\)” always means the value of this continuation.

**Two standard continuations.**

1. The elementary continuation (to \(\operatorname{Re}s>0\)). Partial summation for \(\operatorname{Re}s>1\), with \(\{x\}\) the fractional part, gives
\[
\zeta(s)=s\int_1^\infty\lfloor x\rfloor x^{-s-1}\,dx=\frac{s}{s-1}-s\int_1^\infty\{x\}\,x^{-s-1}\,dx .
\]
The integral on the right converges absolutely for \(\operatorname{Re}s>0\), so the right side continues \(\zeta\) to \(\operatorname{Re}s>0\), holomorphic except at \(s=1\). From \(\tfrac{s}{s-1}=1+\tfrac1{s-1}\) one reads off the pole and its residue, and the Laurent expansion
\[
\zeta(s)=\frac1{s-1}+\gamma+O(s-1),\qquad \gamma=1-\int_1^\infty\{x\}x^{-2}\,dx ,
\]
where \(\gamma\) is [[euler-mascheroni-constant|Euler's constant]].

2. Riemann's theta-function method (to the whole plane). Put \(\omega(x)=\sum_{n\ge1}e^{-\pi n^2x}\). Poisson summation gives \(1+2\omega(1/x)=\sqrt x\,\bigl(1+2\omega(x)\bigr)\), and from this, for \(\operatorname{Re}s>1\),
\[
\Lambda(s):=\pi^{-s/2}\Gamma(s/2)\,\zeta(s)=\frac1{s(s-1)}+\int_1^\infty\bigl(x^{s/2}+x^{(1-s)/2}\bigr)\,\omega(x)\,\frac{dx}{x}.
\]
The integral is entire, so \(\Lambda\) (the [[completed-zeta|completed zeta function]]) is meromorphic on \(\mathbb C\) with simple poles only at \(s=0,1\), and the right side is invariant under \(s\mapsto1-s\). Mathlib takes the same route: `riemannZeta` is defined as the even [[hurwitz-zeta|Hurwitz zeta function]] at the parameter \(a=0\), which is constructed from Mellin transforms of Jacobi theta functions.

**Basic properties.**

- **Euler product** ([[euler-product]]). For \(\operatorname{Re}s>1\), \(\zeta(s)=\prod_p(1-p^{-s})^{-1}\) with an absolutely convergent product, so \(\zeta(s)\neq0\); the logarithmic derivative is \(-\zeta'(s)/\zeta(s)=\sum_n\Lambda(n)n^{-s}\), with \(\Lambda\) the [[von-mangoldt-function|von Mangoldt function]].
- **Functional equation** ([[functional-equation-zeta]]). Symmetric form \(\Lambda(1-s)=\Lambda(s)\); asymmetric form (as Mathlib states it, for \(s\notin\{0,-1,-2,\dots\}\) and \(s\neq1\))
\[
\zeta(1-s)=2(2\pi)^{-s}\,\Gamma(s)\cos\!\bigl(\tfrac{\pi s}{2}\bigr)\,\zeta(s).
\]
- **[[trivial-zeros|Trivial zeros]].** \(\zeta(-2)=\zeta(-4)=\dots=0\): at \(s=-2n\) (\(n\ge1\)) the factor \(\Gamma(s/2)\) has a pole while \(\Lambda(-2n)=\Lambda(1+2n)\) is finite and non-zero, so \(\zeta=\Lambda/\bigl(\pi^{-s/2}\Gamma(s/2)\bigr)\) vanishes. The point \(s=0\) is not a zero.
- **[[critical-strip-line|The critical strip]].** \(\zeta\) has no zeros on \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]]), and by the functional equation only the trivial zeros on \(\operatorname{Re}s\le0\). The remaining zeros are the **nontrivial zeros**; they lie in the open strip \(0<\operatorname{Re}s<1\), symmetric about the real axis (since \(\zeta(\bar s)=\overline{\zeta(s)}\)) and about the line \(\operatorname{Re}s=\tfrac12\) (by the functional equation). The [[riemann-hypothesis|Riemann Hypothesis]] asserts that they all lie on this line.

## Intuition

A Dirichlet series turns the multiplicative structure of the integers into a function: unique factorisation is the Euler product, and the distribution of primes sits in the singularities of \(-\zeta'/\zeta=\sum\Lambda(n)n^{-s}\). The function \(-\zeta'/\zeta\) has a pole with residue \(+1\) at \(s=1\) and, at a zero \(\rho\) of order \(m_\rho\), a pole with residue \(-m_\rho\). Writing \(\sum_{n\le x}\Lambda(n)\) as a Perron integral and moving the line of integration to the left, the pole at \(s=1\) gives the main term \(x\) and each zero a term \(-m_\rho x^\rho/\rho\). So “the zeros have real part at most \(\tfrac12\)” and “the error in counting primes is at most \(x^{1/2+\varepsilon}\)” are two faces of one statement (the [[explicit-formula|explicit formula]]).

The functional equation says that only “half” of \(\zeta\) is new information: \(\operatorname{Re}s>1\) is controlled by the series, \(\operatorname{Re}s<0\) by reflection, and all the difficulty is in the critical strip. By the symmetry, “no zeros in \(\operatorname{Re}s>\tfrac12\)” is already equivalent to the Riemann Hypothesis; the development proves exactly this half-plane form and then reflects with the functional equation.

## Examples

**\(\zeta(2)=\pi^2/6\).** This is the Basel problem; in Mathlib it is `riemannZeta_two` {{status:mathlib}}. Together with the Euler product, \(\prod_p(1-p^{-2})=6/\pi^2\), the probability that two “random” integers are coprime.

**\(\zeta(0)=-\tfrac12\).** Near \(s=0\), the principal part of \(\Lambda(s)=\Lambda(1-s)\) comes from the pole at \(s=1\): \(\Lambda(s)\sim\tfrac{1}{(1-s)-1}=-\tfrac1s\), while \(\pi^{-s/2}\Gamma(s/2)\sim\tfrac2s\). Dividing, \(\zeta(0)=(-\tfrac1s)/(\tfrac2s)=-\tfrac12\). In Mathlib this is `riemannZeta_zero` {{status:mathlib}}.

**\(\zeta(-1)=-\tfrac1{12}\).** Take \(s=2\) in the asymmetric functional equation:
\[
\zeta(-1)=2(2\pi)^{-2}\,\Gamma(2)\cos(\pi)\,\zeta(2)=\frac{2}{4\pi^2}\cdot1\cdot(-1)\cdot\frac{\pi^2}{6}=-\frac1{12}.
\]
In general \(\zeta(-k)=(-1)^kB_{k+1}/(k+1)\) ([[bernoulli-numbers|Bernoulli numbers]]); in Mathlib this is `riemannZeta_neg_nat_eq_bernoulli` {{status:mathlib}}. Taking \(s=3\) gives \(\cos(3\pi/2)=0\) and the trivial zero \(\zeta(-2)=0\). These are values of the continuation, not “sums” of the divergent series \(1+2+3+\cdots\).

**The pole.** \((s-1)\zeta(s)\to1\) as \(s\to1\); in Mathlib this is `riemannZeta_residue_one` {{status:mathlib}}. More precisely \(\zeta(s)-\tfrac1{s-1}\to\gamma\).

**No real zeros in \((0,1)\).** For real \(0<s<1\) the alternating series \((1-2^{1-s})\zeta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}\) has decreasing terms, so its sum lies between \(1-2^{-s}\) and \(1\) and is positive; since \(1-2^{1-s}<0\), we get \(\zeta(s)<0\). The classical Landau argument (with a one-sided bound for all large \(x\)) uses this, and §2.1 of the main-line paper lists it among the classical facts it uses.

**The scale of the zeros.** The first nontrivial zero is about \(\tfrac12+14.1347\,i\); the number of nontrivial zeros with imaginary part in \((0,T]\) is \(\tfrac{T}{2\pi}\log\tfrac{T}{2\pi}-\tfrac{T}{2\pi}+O(\log T)\) ([[zero-counting-riemann-von-mangoldt]]). Both are classical results that are not in Mathlib {{status:classical}}.

## Role in this problem

- **Final statement (S1).** The type of the development's first final theorem `riemannHypothesis` is Mathlib's `RiemannHypothesis`, whose \(\zeta\) is Mathlib's `riemannZeta` ([[mathlib-riemann-hypothesis]], [[final-statement-rh]]). The names are not redefined or shadowed {{status:code-review}}; that the theorem holds in the Lean kernel rests on third-party reports only {{status:third-party}}.
- **The endgame.** The L-function of the unique character modulo 1 is \(\zeta\) (Mathlib's `LFunction_modOne_eq`). So the deep statement ([[deep-statement-every-character]]) with \(N=1\) gives “\(\zeta\) does not vanish on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\)”, and the functional equation reflects a zero \(\rho\) with \(\operatorname{Re}\rho<\tfrac12\) to \(1-\rho\), which gives RH ([[rh-from-right-half-plane]]). The reflection has to exclude the zeros of the cosine factor; they fall exactly on the trivial zeros and on \(s=0\), and \(\zeta(0)=-\tfrac12\neq0\). This site has checked this deduction with the comparator (`RHAudit.rh_of_right` and `RHAudit.endgame_riemannHypothesis`) {{status:certified}}; it assumes the deep statement and does not check the deep statement itself.
- **The analytic reduction.** \(\zeta\) enters Part I through the smoothed Chebyshev function \(G(x)=\sum_{n\le x}\Lambda(n)(x/n-1)-x\log x+(1+\gamma)x\) ([[smoothed-chebyshev-functions]]). Its Mellin transform is \(-\zeta'(s)/\zeta(s)\cdot\tfrac{1}{s(s-1)}\) minus the principal part at \(s=1\), so it is analytic at \(s=1\) and its poles are exactly the zeros of \(\zeta\). The subtracted \(x\log x-(1+\gamma)x\) uses precisely the Laurent expansion above {{status:paper}}. In the archive it is `Formalism.Gz` (and `Deduction.G`) {{status:code-review}}; in the level function \(G_\Lambda\) it is the term of weight 1 ([[weighted-g-lambda]]).

## Common pitfalls

- **Mathlib gives \(\zeta\) a value at \(s=1\) too.** `riemannZeta` is a total function \(\mathbb C\to\mathbb C\) and takes the conventional value \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\) at the pole (`riemannZeta_one`, [[mathlib-junk-values]]) {{status:mathlib}}. Since it is non-zero (`riemannZeta_one_ne_zero`), the condition \(s\neq1\) in the statements is redundant; and lemmas such as `riemannZeta_ne_zero_of_one_le_re` hold even at \(s=1\), which is a property of the convention, not mathematical content.
- **“Zeros” include the trivial zeros.** In Mathlib, \(\{s:\ \texttt{riemannZeta}\ s=0\}\) contains \(-2,-4,-6,\dots\); a statement of RH must exclude them or it is false. Mathlib writes \(\neg\exists n\in\mathbb N,\ s=-2(n+1)\), with \(n=0\) giving \(-2\). The point \(s=0\) need not be excluded, since it is not a zero.
- **Multiplicities.** RH is about the location of zeros only; the zero count \(N(T)\) counts with multiplicity. In the windowed criterion a zero enters a residue as “order times weight”, and the term disappears when the order is 0.
- **The series converges only for \(\operatorname{Re}s>1\).** In Mathlib, `LSeries` takes the value 0 where the series does not converge; it is not the continuation. The final statements use `riemannZeta` (and `DirichletCharacter.LFunction`), not `LSeries`.
- **The critical strip is open.** There are no zeros on the boundary lines \(\operatorname{Re}s=0,1\); this is a fact at the level of the prime number theorem, not a definition.

## Sources

\(- E\). C. Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd ed., revised by D. R. Heath-Brown, Oxford 1986 (Titchmarsh 1986): continuation and functional equation, non-vanishing on \(\operatorname{Re}s=1\); the numerical value of the first zero.
- Davenport 2000 (*Multiplicative Number Theory*): theta function and functional equation, \(N(T)\).
- Washington 1997 (*Introduction to Cyclotomic Fields*): \(\zeta(1-n)\) and Bernoulli numbers.
- Mathlib (the version pinned here: commit `0df444a360eaa60ab8c11dca51a86af692955474`, tag v4.33.1): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `riemannZeta_zero`, `riemannZeta_neg_two_mul_nat_add_one`, `riemannZeta_one_sub`, `zeta_eq_tsum_one_div_nat_cpow`, `riemannZeta_residue_one`); `Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean` (construction by Mellin transforms of Jacobi theta functions); `Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean` (`riemannZeta_two`, `riemannZeta_neg_nat_eq_bernoulli`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`); `Mathlib/NumberTheory/EulerProduct/DirichletLSeries.lean` (`riemannZeta_eulerProduct_tprod`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`riemannZeta_ne_zero_of_one_le_re`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction_modOne_eq`).
- Main-line paper (paper-adriazola-route) §2.1 (definition (2.1) of \(G\), Mellin transforms (2.3)–(2.4) and the four classical facts used), §2.6 (explicit formula and numerical picture).
- Archive: `src/Statements.lean`, `src/Main.lean`; `src/Formalism/GammaFactorNonvanishing/RhOfRight.lean` (`Formalism.VW.rh_of_right`); `src/Formalism/StatementOC.lean` (`Formalism.Gz`); `src/Development/AutomorphicArithmetic/DedekindLFunctions/CharFamily.lean` (`Deduction.G`).
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.rh_of_right`, `RHAudit.endgame_riemannHypothesis`), `lean/comparator/endgame.json`.
