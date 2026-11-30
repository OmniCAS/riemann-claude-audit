## Statement

The third final theorem reads, in `src/Main.lean`,

```lean
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := allChi
```

Its type is defined in `src/Statements.lean`:

```lean
def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

Read as mathematics:

(S2) For every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) (primitive or not) and every \(s\) with \(\operatorname{Re}s>\tfrac12\): if \(\chi\) is not the trivial character or \(s\neq1\), then \(L(s,\chi)\neq0\).

This is, word for word, the [[endgame-reduction|half-plane non-vanishing statement]] \((\mathrm{ZF}\ast)\). It is the form on the right half-plane of the [[grh-dirichlet|generalised Riemann Hypothesis for Dirichlet L-functions]]; the other three final statements follow from it by the endgame ([[endgame-reduction]]).

### Reading it clause by clause

The quantifier `∀ (N : ℕ) [NeZero N]` ranges over natural numbers \(N\), and the instance argument `NeZero N` requires \(N\neq0\), so \(N\) runs over the positive integers; “characters” modulo \(0\) (multiplicative characters of \(\mathbb Z\)) are not covered. `DirichletCharacter ℂ N` is a complex-valued multiplicative character of \(\mathbb Z/N\mathbb Z\), equal to \(0\) on residue classes not prime to \(N\), as in the textbook definition ([[dirichlet-character]]). The `1` in `χ ≠ 1` is the trivial character modulo \(N\). The `1 / 2` in `1 / 2 < s.re` is a real number.

The condition “\(\chi\neq1\) or \(s\neq1\)” removes a single case: the trivial character at \(s=1\). There the classical \(L\)-function has a pole and Mathlib's function takes a conventional value; with the case removed, the statement does not depend on that value. For a non-trivial character, \(s=1\) remains in the statement, so (S2) includes the classical \(L(1,\chi)\neq0\).

### The Mathlib definitions used, and the conventional values

| Constant | Module | Role in the statement |
|---|---|---|
| `DirichletCharacter` | `Mathlib.NumberTheory.DirichletCharacter.Basic` | a Dirichlet character modulo \(N\), that is `MulChar (ZMod N) ℂ` |
| `DirichletCharacter.LFunction` | `Mathlib.NumberTheory.LSeries.DirichletContinuation` | \(L(s,\chi)\): a total function written with the Hurwitz zeta function, equal to \(\sum\chi(n)n^{-s}\) on \(\operatorname{Re}s>1\) ([[mathlib-dirichlet-l-function]]) |
| `NeZero` | Lean's core library `Init.Data.NeZero` | \(N\neq0\) |

`DirichletCharacter.LFunction` is defined for every character, primitive or not, and does not restore the Euler factors that an imprimitive character lacks. Its conventional value occurs only for the trivial character at \(s=1\), and that point is excluded. Modulo \(1\) it is `riemannZeta` (Mathlib's `LFunction_modOne_eq`); since the trivial character is the only character modulo \(1\), (S2) with \(N=1\) says that \(\zeta\) has no zeros on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\). The boundary cases are discussed in full in [[statement-conventions]].

## Examples

- The non-trivial character \(\chi_{-4}\) modulo \(4\): \(s=1\) is in the statement, and \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\cdots=\pi/4\approx0.7854\neq0\).
- The trivial character \(\chi_0\) modulo \(4\): \(L(s,\chi_0)=(1-2^{-s})\zeta(s)\) for \(s\neq1\). At \(s=0.75\), \(1-2^{-0.75}\approx0.4054\) and \(\zeta(0.75)\approx-3.4413\), so the product is non-zero, as (S2) says; \(s=1\) is excluded by the condition.
- Modulo \(1\): (S2) contains “\(\zeta(s)\neq0\) for \(\operatorname{Re}s>\tfrac12\), \(s\neq1\)”, which together with the functional equation gives (S1) ([[final-statement-rh]]).

## Role in this problem

(S2) is the target of the whole argument. In the code, `allChi` is defined in `src/Supplements/Kernels/MainTheorems.lean` as `UpperTheory.FinalTheorems.everyCharacter` (`src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean`); its type `UpperTheory.EveryCharacter`, defined in `CharacterBoxes/EveryCharacter.lean`, is word for word the same as `DirichletLNonvanishingRightOfHalf`. The deep argument first proves (ZF) for every primitive character and then passes to all characters through the Euler factors ([[endgame-reduction]]); how (ZF) is reduced to the window inequality is explained in [the analytic framework](#/book/part-statement).

This book's comparator check takes (S2) as an explicit hypothesis, so it checks nothing about (S2) itself: the coverage check only confirms that the fifth final statement is that hypothesis ([[endgame-reduction]]). That (S2) holds as a Lean theorem rests only on builds and kernel checks reported by others, which is the third-party label in the header; on the axis of written proof it is not traced {{status:statement}}: it is the one deep statement, and it has no complete written proof yet ([[three-state-summary]]).

## Sources

- Archive: `src/Main.lean` (`LFunction_ne_zero_of_half_lt_re`); `src/Statements.lean` (`DirichletLNonvanishingRightOfHalf`); `src/Supplements/Kernels/MainTheorems.lean` (`allChi`); `src/Development/AutomorphicArithmetic/CharacterBoxes/EveryCharacter.lean` (`UpperTheory.EveryCharacter`); `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` (`UpperTheory.FinalTheorems.everyCharacter`).
- Mathlib (tag v4.33.1): `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`, `LFunction_modOne_eq`, `LFunction_eq_LSeries`); Lean v4.33.1 core library `Init/Data/NeZero.lean` (`NeZero`).
- This repository: `lean/Challenge/Final.lean` (the definitions copied verbatim), `lean/Checks/EndgameCoversFinal.lean`.
- Third-party machine checks: the MIT verification record (verify-mit-sutherland); see [third-party checks](#/third-party).
- Davenport 2000: Dirichlet characters, \(L(1,\chi)\neq0\). The numbers were computed by us with mpmath.
