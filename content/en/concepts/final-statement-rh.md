## Statement

The first two final theorems of the development read, in `src/Main.lean`,

```lean
theorem riemannHypothesis : RiemannHypothesis := rhOfAll

theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := rhOfAll
```

The type of the first is Mathlib's constant `RiemannHypothesis`, quoted verbatim in [[mathlib-riemann-hypothesis]]. The type of the second is the definition in `src/Statements.lean`

```lean
def RiemannZetaZerosOnLine : Prop :=
  ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

Read as mathematics, both say the same thing:

(S1) For every \(s\in\mathbb C\): if \(\zeta(s)=0\), \(s\notin\{-2,-4,-6,\dots\}\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\).

Here \(\zeta\) is Mathlib's `riemannZeta`. By the functional equation and the non-vanishing of \(\zeta\) on \(\operatorname{Re}s\ge1\), the zeros left after the trivial ones are removed all lie in the critical strip, so (S1) is the [[riemann-hypothesis|Riemann Hypothesis]]. The second theorem writes the same proposition out in full; below it is called (S1′).

### The two forms are one proposition

Mathlib's definition writes the three hypotheses as anonymous binders `(_ : P)`, `Statements.lean` as arrows `P → …`; both elaborate to the same dependent function type. Mathlib writes `-2 * (n + 1)`; since the left-hand side of the equation is complex, \(n+1\) is elaborated as \((n:\mathbb C)+1\) in \(\mathbb C\), which is exactly what `Statements.lean` writes. In both, `1 / 2` is the real number \(0.5\), because `s.re` has type \(\mathbb R\). The two theorems have the same proof term `rhOfAll`, and Lean's acceptance of the second shows that `RiemannZetaZerosOnLine` and `RiemannHypothesis` are equal after unfolding the definitions. So the five final theorems state only four distinct propositions. The second form lets a reader see the full statement without looking up Mathlib.

### The Mathlib definitions used, and the conventional values

| Constant | Mathlib module | Role in the statement |
|---|---|---|
| `riemannZeta` | `Mathlib.NumberTheory.LSeries.RiemannZeta` | \(\zeta\colon\mathbb C\to\mathbb C\), equal to \(\sum n^{-s}\) on \(\operatorname{Re}s>1\) and to the analytic continuation elsewhere ([[mathlib-riemann-zeta]]) |
| `RiemannHypothesis` | `Mathlib.NumberTheory.LSeries.RiemannZeta` | (S1) itself |
| `Complex.re`, the coercion from the naturals to \(\mathbb C\) | Mathlib's complex numbers and number systems | the real part; \(n\) read as a complex number |

`riemannZeta` is a total function and has a value even at the pole \(s=1\). This is the only place where the statement touches a conventional value: Mathlib proves \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\), which is non-zero, so the condition \(s\neq1\) excludes no zero. The trivial zeros \(\zeta(-2n-2)=0\) are genuine values of the continuation, not conventional ones. The boundary cases are discussed in full in [[statement-conventions]], and the general principle of conventional values in [[mathlib-junk-values]].

## Examples

Read (S1) at three points, clause by clause.

- \(s=-2\): \(\zeta(-2)=0\), but with \(n=0\) we have \(s=-2(0+1)\), so the second hypothesis fails and the statement does not demand \(\operatorname{Re}(-2)=\tfrac12\). Without this hypothesis the statement would be false.
- \(s=1\): the third hypothesis excludes it. Even if it did not, \(\zeta(1)\approx-0.9769\neq0\) and the first hypothesis would fail.
- \(s=\tfrac12+14.1347\,i\): the first non-trivial zero of \(\zeta\) (imaginary part to four decimals). All three hypotheses hold, and so does the conclusion \(\operatorname{Re}s=\tfrac12\).

What (S1) asserts is that no point satisfies the three hypotheses while the conclusion fails.

## Role in this problem

(S1) is the conclusion this book sets out to explain; its classical meaning and history are in [[riemann-hypothesis]], and the development's claim about it in [[claimed-theorem]].

In the code, `rhOfAll` is defined in `src/Supplements/Kernels/MainTheorems.lean` as `Formalism.VW.rh_of_every allChi`: the one deep statement \((\mathrm{ZF}\ast)\) is applied to the character modulo \(1\), which gives that \(\zeta\) has no zeros on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\), and the functional equation then reflects this to the left half-plane ([[rh-from-right-half-plane]]). `allChi` is `UpperTheory.FinalTheorems.everyCharacter` in `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`. The same file contains a theorem `UpperTheory.FinalTheorems.riemannHypothesis`, which derives Mathlib's `RiemannHypothesis` from the same `everyCharacter` by another short argument; the five exits do not go through it.

The status is read on two axes. The derivation of (S1) from \((\mathrm{ZF}\ast)\) has been certified by this book with the comparator {{status:certified}} ([[endgame-reduction]]). As a theorem of the whole development, (S1) has only the builds and kernel checks reported by others, so the header says third-party machine check; on the axis of written proof it is not traced {{status:unverified}}, because \((\mathrm{ZF}\ast)\) has no complete written proof yet ([[zf-statement]], [[three-state-summary]]).

## Sources

- Archive: `src/Main.lean` (`riemannHypothesis`, `riemannZeta_eq_zero_re`); `src/Statements.lean` (`RiemannZetaZerosOnLine`); `src/Supplements/Kernels/MainTheorems.lean` (`rhOfAll`, `allChi`); `src/Formalism/GammaFactorNonvanishing/CritLine.lean` (`Formalism.VW.rh_of_every`), `src/Formalism/GammaFactorNonvanishing/RhOfRight.lean` (`Formalism.VW.rh_of_right`); `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` (`UpperTheory.FinalTheorems.everyCharacter`, `UpperTheory.FinalTheorems.riemannHypothesis`); `src/Development/AutomorphicArithmetic/CharacterBoxes/RiemannHypothesisOfEveryCharacter.lean` (`UpperTheory.riemannHypothesis_of_everyCharacter`).
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`, tag v4.33.1): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `RiemannHypothesis`, `riemannZeta_neg_two_mul_nat_add_one`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`).
- This repository: `lean/Challenge/Endgame.lean` (`RHAudit.endgame_riemannHypothesis`, `RHAudit.endgame_zeta_zeros_on_line`), `lean/comparator/endgame.json`, `lean/Checks/EndgameCoversFinal.lean`.
- Third-party machine checks: the MIT verification record (verify-mit-sutherland); see [third-party checks](#/third-party).
- Numerical values of the zeros: computed by us with mpmath's `zetazero`; the conventional value of \(\zeta(1)\) from Mathlib's lemma.
