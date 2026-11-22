import Mathlib

/-!
# The five final statements of the claimed proof (for the full-development check)

Copied by hand from the claimed proof archive
(SHA-256 `9631b4f020199e580ba86178cb56c6e9b09f690c2369a80dc4334aa93f49c7fc`):
the four definitions are `src/Statements.lean` verbatim, the five theorem statements are
`src/Main.lean` verbatim, with the proofs replaced by `sorry`. Only Mathlib is imported.

The definitions are kept (rather than unfolded into the theorem statements) because comparator
compares statements syntactically: the archive's `Main` states e.g.
`riemannZeta_eq_zero_re : RiemannZetaZerosOnLine`, so the challenge must use the same constant, and
comparator then checks that the archive's definition of `RiemannZetaZerosOnLine` is identical to
the one below. A reader of this file must check that these definitions say what their names claim.

This module is the `challenge_module` of `comparator/full-development.json`, whose
`solution_module` is the archive's `Main`. That check was NOT run here; see README.md.
-/

def RiemannZetaZerosOnLine : Prop :=
  ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2

def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0

def DirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2

def PrimitiveDirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N), χ.IsPrimitive →
    ∀ s : ℂ, 0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2

theorem riemannHypothesis : RiemannHypothesis := sorry

theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := sorry

theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := sorry

theorem LFunction_eq_zero_re : DirichletLZerosOnLine := sorry

theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := sorry
