## Statement

The third final theorem is

```lean
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := New.grh
```

Its type is defined in `Statements.lean`:

```lean
def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

Read as mathematics:

(S2) For every \(N\ge1\), every Dirichlet character \(\chi\) modulo \(N\) (primitive or not) and every \(s\) with \(\operatorname{Re}s>\tfrac12\): if \(\chi\) is not principal or \(s\neq1\), then \(L(s,\chi)\neq0\).

This is the half-plane form of the [[grh-dirichlet|Generalized Riemann Hypothesis]] for Dirichlet \(L\)-functions. The other three final statements follow from it ([[endgame-reduction]]), and it is what the rest of the route claims to prove.

### Reading it term by term

The quantifier `∀ (N : ℕ) [NeZero N]` ranges over natural numbers \(N\), and the instance argument `NeZero N` asks \(N\neq0\), so \(N\) runs over the positive integers. `DirichletCharacter ℂ N` is a complex-valued multiplicative character of \(\mathbb Z/N\mathbb Z\), zero on the classes not prime to \(N\), as in the textbooks ([[dirichlet-character]]). The `1` in `χ ≠ 1` is the principal character modulo \(N\): \(1\) on units and \(0\) on non-units. The `1 / 2` in `1 / 2 < s.re` is a real number. `DirichletCharacter.LFunction χ` is the continuation to \(\mathbb C\) of the series \(\sum\chi(n)n^{-s}\), defined for every character, without restoring the Euler factors that an imprimitive character lacks ([[mathlib-dirichlet-l-function]]).

The condition "\(\chi\neq1\) or \(s\neq1\)" removes exactly one case: the principal character at \(s=1\). There the classical \(L\)-function has a pole and Mathlib's function takes a conventional value; removing the point makes the statement independent of that value. For non-principal characters \(s=1\) stays in, so (S2) contains the classical \(L(1,\chi)\neq0\). Modulo \(1\) there is one character and its \(L\)-function is \(\zeta\), so for \(N=1\) (S2) says that \(\zeta(s)\neq0\) on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\).

## Example

- The non-principal character \(\chi_{-4}\) modulo \(4\): \(s=1\) is included, and \(L(1,\chi_{-4})=1-\tfrac13+\tfrac15-\cdots=\pi/4\approx0.7854\neq0\).
- The principal character \(\chi_0\) modulo \(4\): for \(s\neq1\), \(L(s,\chi_0)=(1-2^{-s})\zeta(s)\). At \(s=0.75\), \(1-2^{-0.75}\approx0.4054\) and \(\zeta(0.75)\approx-3.4413\); the product is not zero, as (S2) says; \(s=1\) is excluded by the condition.
- Modulo \(1\): (S2) contains "\(\zeta(s)\neq0\) for \(\operatorname{Re}s>\tfrac12\), \(s\neq1\)", which with the functional equation is (S1) ([[final-statement-rh]]).

## Role in this problem

The proof term `New.grh` is Corollary 3 of [[one-sided-criterion]], which reduces (S2) to the one-sided bound. Let \(\chi\) be a character modulo \(q\), \(\operatorname{Re}\rho>\tfrac12\), and \(\rho\neq1\) if \(\chi\) is principal. If \(\rho=1\), this is Dirichlet's theorem \(L(1,\chi)\neq0\). Otherwise take \(\beta\) with \(\tfrac12<\beta<\operatorname{Re}\rho\), and set \(q_0=18480q\), \(d_0=9240q-1=q_0/2-1\). For every prime \(d\equiv d_0\pmod{q_0}\), [[one-sided-bound]] gives \(R_{q_0}(x)\le x^{\beta-1}\) for large \(x\); the one-sided criterion then gives \(L(\rho,\chi')\neq0\), where \(\chi'\) is the character modulo \(q_0\) induced by \(\chi\). In the change-of-level formula
\[
L(\rho,\chi')=L(\rho,\chi)\prod_{p\mid q_0}\bigl(1-\chi(p)p^{-\rho}\bigr)
\]
the left side is not zero, so \(L(\rho,\chi)\neq0\). No non-vanishing of Euler factors is needed here: if a product is non-zero, so is each factor. The one-sided bound itself follows from [[main-inequality]], and that is where all the depth of the route lies.

## Sources

- Lean, compared at commit `72fead10`: `Main.lean` (`LFunction_ne_zero_of_half_lt_re`); `Statements.lean` (`DirichletLNonvanishingRightOfHalf`); `New/Reduction/OneSidedBound.lean` (`New.grh`, which uses `New.eventually_primeRemainder_le_rpow` and `New.LFunction_ne_zero_of_primeRemainder_le`).
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`, `LFunction_modOne_eq`, `LFunction_changeLevel`); `Mathlib/NumberTheory/LSeries/Nonvanishing.lean` (`DirichletCharacter.LFunction_ne_zero_of_one_le_re`).
- Liu, *The Rhythm of Primes*, §1.1 (page 3, Theorem 1.1), Theorem 9.7 (page 38).
- Davenport 2000: Dirichlet characters and \(L(1,\chi)\neq0\). Numbers computed in double precision.
