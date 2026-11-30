## Content

Mathlib's functions are total and take conventional values where classical mathematics leaves them undefined ([[mathlib-junk-values]]). If a formal statement takes values at such points, its meaning depends on the convention. This page checks, one by one, the boundary cases met by the five final statements (S1)–(S4). The conclusion: conventional values occur in only two places, one excluded by a condition of the statement, the other non-zero, which makes its condition redundant; the remaining boundary cases are cases of classical mathematics itself, and the statements treat them as the classical statements do.

| Boundary case | Occurs in | How it is handled | Effect on the meaning |
|---|---|---|---|
| the conventional value of \(\zeta\) at the pole \(s=1\) | (S1) | excluded by \(s\neq1\); the value \(\zeta(1)=(\gamma-\log4\pi)/2\) is non-zero, so the conclusion is the same with or without the exclusion | none |
| the conventional value of the \(L\)-function of the trivial character at \(s=1\) | (S2) | excluded by “\(\chi\neq1\) or \(s\neq1\)” | none |
| modulus \(N=0\) | (S2)–(S4) | excluded by the instance argument `NeZero N` | none |
| modulus \(N=1\) | (S2)–(S4) | the only character is the trivial one, and its \(L\)-function is `riemannZeta` | the statements include \(\zeta\) |
| imprimitive characters | (S2), (S3) | the extra Euler factors vanish only on \(\operatorname{Re}s=0\) | (S3) and (S4) are equivalent |
| trivial zeros | (S1) | written \(\neg\exists n\in\mathbb N,\ s=-2(n+1)\), that is \(-2,-4,\dots\) | as in the classical statement |
| the constant \(\tfrac12\) | all | `s.re : ℝ`, so `1 / 2` is the real number \(0.5\) | none |

We go through them in turn.

### \(\zeta(1)\)

Mathlib defines \(\zeta\) as the completed zeta function divided by \(\Gamma_{\mathbb R}\); its value at \(s=1\) is the limit of \(\zeta(s)-\frac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) as \(s\to1\), which Mathlib proves equal to \((\gamma-\log4\pi)/2\) and proves non-zero (the derivation is in [[mathlib-junk-values]]). It is not the constant term \(\gamma\) of the Laurent expansion. (S1) states \(s\neq1\), so it does not depend on this value; even without the condition, the value is non-zero, so \(s=1\) would not satisfy the hypothesis \(\zeta(s)=0\).

### The trivial character and \(s=1\)

For the trivial character \(\mathbf 1_N\) modulo \(N\), \(L(s,\mathbf 1_N)=\zeta(s)\prod_{p\mid N}(1-p^{-s})\) for \(s\neq1\); Mathlib states this identity only for \(s\neq1\), and the value at \(s=1\) is conventional. (S2) removes exactly this point with “\(\chi\neq1\) or \(s\neq1\)”. For a non-trivial character \(s=1\) stays in the statement; \(L(1,\chi)\neq0\) is a classical theorem, also proved in Mathlib. (S3) and (S4) look only at the open strip \(0<\operatorname{Re}s<1\), which does not contain \(s=1\).

### Moduli and characters

`NeZero N` makes the modulus run over the positive integers. The only character modulo \(1\) is trivial, and Mathlib proves that its \(L\)-function equals `riemannZeta` at every point (including \(s=1\)), so (S2) with \(N=1\) says that \(\zeta\) has no zeros on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\); the trivial character modulo \(1\) is primitive, so (S4) also includes \(\zeta\). `DirichletCharacter ℂ N` vanishes on residue classes not prime to \(N\), as in the textbooks. The \(L\)-function of an imprimitive character does not restore the missing Euler factors, which is why (S3) looks only at the open strip ([[final-statement-critical-line-all]]).

### The development's internal (ZF)

The half-plane statement (ZF) inside the deep argument asserts \(L(s,\psi)\neq0\) for every primitive character \(\psi\) and every \(\operatorname{Re}s>\tfrac12\), and for the trivial character modulo \(1\) it does not exclude \(s=1\). Literally, then, it also contains \(\zeta(1)\neq0\), which holds only because the conventional value is non-zero. The classical (ZF) excludes \(s=1\) for the trivial character; the difference between the two is exactly one fact about a conventional value, already proved in Mathlib, so the two are equivalent ([[endgame-reduction]]). This convention occurs only inside the development and does not enter the five final statements.

## Examples

Near \(s=1\) one sees the difference between the conventional value and a classical constant. At \(s=1.001\), \(\zeta(s)\approx1000.5772\); subtracting \(\frac{1}{(s-1)\Gamma_{\mathbb R}(s)}\) leaves about \(-0.9774\), which tends to \(-0.9769\) as \(s\to1\), not to \(\gamma\approx0.5772\): the two differ by \(\tfrac{\gamma+\log4\pi}{2}\approx1.5541\), which comes from the first-order term of \(1/\Gamma_{\mathbb R}(s)\) at \(s=1\). Whatever this number is, it does not change (S1), since \(s=1\) is excluded.

Next, the trivial character modulo \(2\): \(L(s,\chi_0)=(1-2^{-s})\zeta(s)\), and the factor \(1-2^{-s}\) vanishes at \(s=2\pi ik/\log2\), that is at \(0,\ \pm9.0647\,i,\ \pm18.1294\,i,\dots\), all on \(\operatorname{Re}s=0\). These points are not in the open strip, and (S3) does not concern them; on \(\operatorname{Re}s>\tfrac12\) we have \(|2^{-s}|<1\), the factor does not vanish, and (S2) for \(\chi_0\) is (S2) for \(\zeta\).

## Role in this problem

This is the answer, for this problem, to the fourth question of [[statement-faithfulness]]: the five final statements touch conventional values only at the two points \(s=1\), and their conditions make those values irrelevant. So the mathematical meaning of the final statements is the classical Riemann Hypothesis and the classical generalised Riemann Hypothesis for Dirichlet L-functions, statement by statement in [the five final statements](#/book/s-statements). The development's internal (ZF) depends on the conventional value of \(\zeta(1)\); this is worth remembering when reading [[endgame-reduction]] and [[top-condition-implies-zf]].

## Sources

- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`, tag v4.33.1): `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`); `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `RiemannHypothesis`, `riemannZeta_neg_two_mul_nat_add_one`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction_modOne_eq`, `LFunctionTrivChar_eq_mul_riemannZeta`, `LFunction_changeLevel`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`LFunction_apply_one_ne_zero`).
- Archive: `src/Statements.lean`; `src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/ExplicitFormulaErrorOfHostConditions.lean` (`Formalism.HC.ZeroFreeAll`); `src/Development/AutomorphicArithmetic/CharacterBoxes/Imprimitive.lean` (`UpperTheory.Top.imprimitive`).
- Davenport 2000: induced characters and Euler factors. The numbers were computed by us with mpmath (script `projects/11-22-riemann-claude-audit/playground/writing/event-calc/s2_examples.py`).
