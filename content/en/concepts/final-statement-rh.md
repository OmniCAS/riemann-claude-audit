## Statement

The first two final theorems of the formalisation are

```lean
theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh

theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis
```

The type of the first is Mathlib's constant `RiemannHypothesis`, defined in Mathlib verbatim as

```lean
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2
```

The type of the second is the definition in `Statements.lean`

```lean
def RiemannZetaZerosOnLine : Prop :=
  ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

Read as mathematics, both say the same thing:

(S1) For every \(s\in\mathbb C\): if \(\zeta(s)=0\), \(s\notin\{-2,-4,-6,\dots\}\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\).

Here \(\zeta\) is Mathlib's `riemannZeta`: it equals \(\sum_{n\ge1}n^{-s}\) on \(\operatorname{Re}s>1\), is its analytic continuation elsewhere, and takes a conventional value at the pole \(s=1\) ([[mathlib-riemann-zeta]]). (S1) is the [[riemann-hypothesis|Riemann Hypothesis]].

### Reading it term by term

| Lean | Mathematical meaning | Remark |
|---|---|---|
| `∀ (s : ℂ)` | for every complex \(s\) | not restricted to the critical strip |
| `riemannZeta s = 0` | \(\zeta(s)=0\) | the value of a total function at \(s\) |
| `¬∃ n : ℕ, s = -2 * (n + 1)` | \(s\) is not \(-2,-4,-6,\dots\) | \(n\) starts at \(0\) and is cast to \(\mathbb C\); \(s=0\) is not excluded, and it is not a zero anyway |
| `s ≠ 1` | \(s\neq1\) | excludes the pole |
| `s.re = 1 / 2` | \(\operatorname{Re}s=\tfrac12\) | `s.re` has type \(\mathbb R\), so `1 / 2` is the real number \(0.5\) |

An anonymous binder `(_ : P)` is an implication: it elaborates to the same dependent function type as `P → …`. In Mathlib's `-2 * (n + 1)` the left-hand side is complex, so `n + 1` elaborates to \((n:\mathbb C)+1\), which is what `Statements.lean` writes out.

### Two declarations, one proposition

The proof term `New.zeta_zeros_on_line New.grh` of the first theorem has type `RiemannZetaZerosOnLine` and is used as a proof of `RiemannHypothesis`; the second theorem, conversely, uses `riemannHypothesis` as a proof of `RiemannZetaZerosOnLine`. The kernel accepts both lines by unfolding the two constants and comparing: they unfold to the same type. So the five final theorems have only four distinct statements. The second form lets a reader see the whole of (S1) without opening Mathlib.

### Against the classical statement

The classical Riemann Hypothesis says that the non-trivial zeros of \(\zeta\) lie on \(\operatorname{Re}s=\tfrac12\). \(\zeta\) has no zeros on \(\operatorname{Re}s\ge1\) ([[zeta-nonvanishing-re-one]]); by the functional equation its zeros in \(\operatorname{Re}s\le0\) are exactly the trivial zeros \(-2,-4,\dots\) ([[trivial-zeros]]). So once the trivial zeros and \(s=1\) are excluded, the remaining zeros lie in the open strip \(0<\operatorname{Re}s<1\), and (S1) is equivalent to the classical statement. The equivalence is classical and does not depend on the formalisation.

## Example

Read (S1) term by term at a few points.

- \(s=-2\): \(\zeta(-2)=0\), but \(n=0\) gives \(s=-2(0+1)\), so the second hypothesis fails and nothing is asked of \(\operatorname{Re}(-2)\). Without this hypothesis the statement would be false.
- \(s=0\): \(\zeta(0)=-\tfrac12\neq0\), so the first hypothesis fails.
- \(s=1\): the third hypothesis excludes it; even without it, Mathlib's conventional value \(\zeta(1)=(\gamma-\log4\pi)/2\approx-0.9769\) is not zero.
- \(s=\tfrac12+14.1347\,i\): the first non-trivial zero of \(\zeta\) (imaginary part to four decimals); all three hypotheses hold, and so does the conclusion.

(S1) asserts that no point satisfies the three hypotheses while failing the conclusion.

## Role in this problem

(S1) is the conclusion the book explains. In the formalisation it is derived from (S2): (S2) for the character modulo \(1\) gives \(\zeta(s)\neq0\) on \(\operatorname{Re}s>\tfrac12\), \(s\neq1\), and the symmetry \(s\mapsto1-s\) of the completed zeta function reflects zeros of the left half-plane into it; the complete proof is the (S1) part of Theorem 1 in [[endgame-reduction]], and (S2) is [[final-statement-nonvanishing]]. Mathlib's `RiemannHypothesis` is written in a public library independent of the formalisation, whose doc comment says that a term of this type is worth a million dollars; the type of the first final theorem is this constant, so a reader can know what is claimed without reading the rest of the formalisation ([[statement-faithfulness]]). The boundary cases are discussed in full in [[statement-conventions]].

## Sources

- Lean, compared at commit `72fead10`: `Main.lean` (`riemannHypothesis`, `riemannZeta_eq_zero_re`); `Statements.lean` (`RiemannZetaZerosOnLine`); `New/Main.lean` (`New.zeta_zeros_on_line`); `New/Reduction/OneSidedBound.lean` (`New.grh`).
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`RiemannHypothesis`, `riemannZeta`, `riemannZeta_neg_two_mul_nat_add_one`, `riemannZeta_zero`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one`, `riemannZeta_one_ne_zero`).
- Liu, *The Rhythm of Primes*, §1.1 (page 3: the five statements; (1) is Mathlib's Riemann Hypothesis, proved twice).
- Titchmarsh 1986 (functional equation and trivial zeros); Edwards 1974 (the value of the first zero).
- On the doc comment of `RiemannHypothesis` in Mathlib: repo-mathlib-rh-doc.
