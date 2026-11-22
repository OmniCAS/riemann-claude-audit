## Definition

The **critical strip** is the open strip \(\{s\in\mathbb C:\ 0<\operatorname{Re}s<1\}\), and the **critical line** is the line \(\operatorname{Re}s=\tfrac12\). The zeros of \(\zeta\) in the critical strip are called the **nontrivial zeros**.

**Why all zeros lie in the strip.** Divide the plane into five pieces, each governed by a known fact:

| region | governing fact | zeros of \(\zeta\) |
|---|---|---|
| \(\operatorname{Re}s>1\) | absolutely convergent Euler product ([[euler-product]]) | none |
| \(\operatorname{Re}s=1\) | the 3–4–1 inequality ([[zeta-nonvanishing-re-one]]) | none (\(s=1\) is a pole) |
| \(0<\operatorname{Re}s<1\) | unknown | the nontrivial zeros |
| \(\operatorname{Re}s=0\) | the functional equation maps it to \(\operatorname{Re}s=1\) | none (\(\zeta(0)=-\tfrac12\)) |
| \(\operatorname{Re}s<0\) | the functional equation maps it to \(\operatorname{Re}s>1\) | only the trivial zeros \(-2,-4,\dots\) ([[trivial-zeros]]) |

**Symmetries.** The set of nontrivial zeros is invariant under two reflections:

- in the real axis: \(\zeta(\bar s)=\overline{\zeta(s)}\), so \(\rho\mapsto\bar\rho\);
- in the point \(\tfrac12\): \(\Lambda(1-s)=\Lambda(s)\) ([[functional-equation-zeta]]), and \(\Lambda\) has the same zeros as \(\zeta\) in the strip, so \(\rho\mapsto1-\rho\).

Composing them gives the reflection in the critical line, \(\rho\mapsto1-\bar\rho\). So zeros come in quadruples \(\{\rho,\bar\rho,1-\rho,1-\bar\rho\}\); on the critical line \(1-\bar\rho=\rho\) and the quadruple degenerates to a pair \(\{\rho,\bar\rho\}\). The zeros are discrete, every compact set contains only finitely many, and the number with imaginary part in \((0,T]\), counted with multiplicity, is about \(\tfrac T{2\pi}\log\tfrac T{2\pi}-\tfrac T{2\pi}\) ([[zero-counting-riemann-von-mangoldt]]).

**The right-half form.** By the symmetry \(\rho\mapsto1-\rho\), the following three statements are equivalent: (a) all nontrivial zeros lie on the critical line (the [[riemann-hypothesis|Riemann Hypothesis]]); (b) there are no zeros in \(\tfrac12<\operatorname{Re}s<1\); (c) \(\zeta(s)\neq0\) for \(\operatorname{Re}s>\tfrac12\), \(s\neq1\). Proof of \((b)\Rightarrow(a)\): if \(\rho\) is a zero with \(\operatorname{Re}\rho<\tfrac12\), then \(1-\rho\) is a zero with \(\operatorname{Re}(1-\rho)>\tfrac12\), contradicting (b).

## Intuition

The critical strip is the "unknown region" of \(\zeta\): the right side is governed by the product formula over primes and the left side is its mirror image; only in the strip between them is the position of zeros not constrained by known structure. The critical line is the axis of the mirror symmetry, the "most symmetric" position for zeros; the Riemann Hypothesis says that the zeros lie exactly on the axis.

The direct consequence of the symmetry is that to prove RH one only has to exclude zeros from the right half of the strip, \(\tfrac12<\operatorname{Re}s<1\). This is exactly the form the development takes: the deep statement only asserts non-vanishing on the right half-plane, and the left half follows by reflection with the functional equation.

## Examples

**The first three zeros.** Numerically, the first three nontrivial zeros are \(\tfrac12+14.134725\,i\), \(\tfrac12+21.022040\,i\) and \(\tfrac12+25.010858\,i\), each paired with its conjugate, all on the critical line.

**Finding zeros by sign changes.** On the critical line \(\Lambda(\tfrac12+it)\) is real ([[completed-zeta]]) and has the same sign as Hardy's function \(Z(t)=e^{i\vartheta(t)}\zeta(\tfrac12+it)\). Numerically,
\[
Z(14)\approx-0.106,\quad Z(14.5)\approx0.297;\qquad Z(21)\approx0.025,\quad Z(21.5)\approx-0.521;\qquad Z(25)\approx-0.015,\quad Z(25.2)\approx0.265 .
\]
Each pair brackets a sign change, so each interval contains at least one zero on the critical line. A sign change proves directly that a zero lies on the line; comparing with the count \(N(T)\), if the number of zeros found on the line equals the total number in the strip, all zeros up to that height are confirmed to lie on the line. This is the basic method of numerical verification of RH ([[riemann-hypothesis]]).

**Counting.** The zeros with imaginary part in \((0,30]\) are exactly the three above. The main terms of the formula plus the constant \(\tfrac78\) give
\[
\frac{30}{2\pi}\log\frac{30}{2\pi}-\frac{30}{2\pi}+\frac78\approx4.775\times1.563-4.775+0.875\approx3.56 ,
\]
and the difference from 3 is within the error \(O(\log T)\).

## Role in this problem

- **The form of the deep statement.** The single deep statement (ZF*) of the development is non-vanishing on \(\operatorname{Re}s>\tfrac12\) ([[deep-statement-every-character]]), and its Lean proof in the archive is third-party checked only {{status:third-party}}. By the equivalence above it implies RH; this site has checked the reflection with the comparator {{status:certified}} ([[rh-from-right-half-plane]]).
- **The range of (S3) and (S4).** The two final statements for Dirichlet L-functions assert \(\operatorname{Re}s=\tfrac12\) only for zeros in the open strip \(0<\operatorname{Re}s<1\), so trivial zeros and the extra zeros of imprimitive characters on the imaginary axis need not be discussed {{status:code-review}}. For L-functions the reflection \(s\mapsto1-s\) sends zeros of \(L(s,\chi)\) to zeros of \(L(s,\bar\chi)\), so the symmetry in the strip is a symmetry of a pair of characters ([[critical-line-primitive]]).
- **The \(\tfrac12\) of the analytic frame.** The windowed Landau criterion excludes zeros from \(\operatorname{Re}s>\theta\); taking \(\theta=\tfrac12+C\varepsilon\) and letting \(\varepsilon\to0\) gives precisely the right-half form ([[windowed-landau-criterion]]) {{status:paper}}. The exponent in the window inequality \(x^{1/2+\varepsilon}\) is the position of the critical line.

## Common pitfalls

- **The critical strip is open.** That the boundary lines \(\operatorname{Re}s=0,1\) carry no zeros is a theorem (at the level of the prime number theorem), not part of the definition.
- **Nontrivial zeros need not be simple.** All known zeros are numerically simple, but that is another conjecture; RH is about location only.
- **Zeros of L-functions need not be symmetric about the real axis.** For a complex character \(\chi\), a zero \(\rho\) of \(L(s,\chi)\) corresponds to the zero \(\bar\rho\) of \(L(s,\bar\chi)\), not of \(L(s,\chi)\) itself.
- **Mathlib's zero set includes the trivial zeros.** `riemannZetaZeros` is \(\zeta^{-1}(0)\) and contains \(-2,-4,\dots\); a statement of RH must exclude them ([[mathlib-riemann-hypothesis]]).

## Sources

- Titchmarsh 1986: symmetries of the zeros, the real function on the critical line, \(N(T)\).
- Davenport 2000: nontrivial zeros and the Riemann–von Mangoldt formula.
- The numbers for the first three zeros, \(Z(t)\) and \(N(30)\): computed by us with mpmath (a computation, not a proof).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`): `Mathlib/NumberTheory/LSeries/ZetaZeros.lean` (`riemannZetaZeros`, `isDiscrete_riemannZetaZeros`, `IsCompact.inter_riemannZetaZeros_finite`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_conj`); `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`completedRiemannZeta_one_sub`).
- Main-line paper (paper-adriazola-route) §1.1, Result 1 (one-sided bounds on windows give non-vanishing on \(\operatorname{Re}s>\theta\)), §2.4, Corollary 2.5.
- This repository, `paper/parts/01-analytic/04-endgame.tex`; `lean/Solution/Endgame.lean`.
