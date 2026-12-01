For readers who do not read Lean: the five final statements read one by one as mathematics, the three Mathlib definitions they use, the two lemmas that derive the others from the half-plane statement, and which files a person has to read and trust. A Lean proof establishes only its statement; if the statement is misread, however reliable the proof, it means nothing. The pages of this chapter give the least one needs to read these statements.

## The files a human reads

In `grh/` at the pinned commit only two files need to be read by a person, and one more matches them word for word:

- `src/Statements.lean`: imports only Mathlib and defines four propositions.
- `src/Main.lean`: the statements of the five final theorems, that is, the part between the colon and `:=`.
- `Challenge.lean`: imports only `Statements.lean`, restates the five statements and replaces the proofs by `sorry`; it is the input of the statement-comparison tool.

The other eight hundred files occur only inside the proof, as the reading guide shipped with the code also says ([[main-file]]).

## Three Mathlib definitions

The three definitions each have a concept page: [[mathlib-riemann-zeta|the zeta function]], [[dirichlet-character|Dirichlet characters]], [[mathlib-dirichlet-l-function|Dirichlet \(L\)-functions]].

- `riemannZeta : ℂ → ℂ`: defined as `hurwitzZetaEven 0`. It equals \(\sum_{n\ge1}n^{-s}\) on \(\operatorname{Re}s>1\) and is the meromorphic continuation elsewhere; at the pole \(s=1\) a Lean function must also have a value, and Mathlib gives it a non-zero conventional value, so the condition \(s\neq1\) in the statements is harmless.
- `DirichletCharacter ℂ N`: an alias of `MulChar (ZMod N) ℂ`, a multiplicative character of \(\mathbb Z/N\mathbb Z\), zero on non-units. `χ.IsPrimitive` is defined as "the conductor equals \(N\)"; the principal character is written `1`.
- `DirichletCharacter.LFunction χ s`: the meromorphic function that equals \(\sum_n\chi(n)n^{-s}\) where that converges, built from a linear combination of Hurwitz zeta functions; it requires `[NeZero N]`, that is \(N\ge1\). It differs from Mathlib's `LSeries χ`, which is \(0\) on \(\operatorname{Re}s\le1\).

Mathlib states the Riemann Hypothesis as the proposition `RiemannHypothesis`:

```lean
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2
```

As mathematics: for every complex \(s\), if \(\zeta(s)=0\), \(s\) is not \(-2,-4,-6,\dots\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\).

## The five final statements

| Lean | As mathematics |
|---|---|
| `riemannHypothesis : RiemannHypothesis` | the Riemann Hypothesis above |
| `riemannZeta_eq_zero_re : RiemannZetaZerosOnLine` | the same proposition written out |
| `LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf` | for every \(N\ge1\), every character \(\chi\) modulo \(N\) (not necessarily primitive) and \(\operatorname{Re}s>\tfrac12\): if \(\chi\neq1\) or \(s\neq1\), then \(L(s,\chi)\neq0\) |
| `LFunction_eq_zero_re : DirichletLZerosOnLine` | for every character: \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\) \(\Rightarrow\) \(\operatorname{Re}s=\tfrac12\) |
| `LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine` | the same, for primitive characters |

For example, the third is defined as

```lean
def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

`∀ (N : ℕ) [NeZero N]` is "for every \(N\ge1\)"; `s.re` is the real part; the arrow `→` is "implies"; `χ ≠ 1 ∨ s ≠ 1` excludes only the principal character at the pole. The statements are read one by one in the chapter [the five final statements](#/book/s-statements).

## From (S2) to the others

`New/Main.lean` has two lemmas, each with a hypothesis `h : DirichletLNonvanishingRightOfHalf`: `New.zeros_on_line` concludes `DirichletLZerosOnLine`, and `New.zeta_zeros_on_line` concludes `RiemannZetaZerosOnLine`. When reading them, note that a lemma with a hypothesis is a function: given a proof of (S2), it returns a proof of the conclusion; it does not itself prove (S2) ([[propositions-as-types]]). `Main.lean` feeds them the proof `New.grh` of (S2) and obtains three more final theorems; the fifth drops the hypothesis of primitivity and uses the fourth directly. The mathematics of the two lemmas is Theorem 1 of [[endgame-reduction]].

## How to read

- `∀ x, P x`: for all \(x\); `∃ x, P x`: there is an \(x\); `¬`: not; `∧`, `∨`: and, or.
- `(_ : A)` inside a `∀` means "if \(A\)".
- The type of a numeral comes from the context: in `1 / 2 < s.re`, `1 / 2` is the real number \(\tfrac12\); in the natural numbers `1 / 2` is \(0\).
- `theorem name : statement := proof`: read only the part between the colon and `:=`.
- `#print axioms name` lists the axioms the proof uses; there should be only `propext`, `Classical.choice`, `Quot.sound` ([[print-axioms]]).

## What a human has to read and trust

A Lean proof is trustworthy if three things hold: the statement and definitions say what is meant, which a person must read; the kernel is sound, which means trusting Lean, a risk that independent checkers reduce; only the standard axioms are used, which `#print axioms` checks mechanically. This chapter is about the first ([[statement-faithfulness]]); for the other two, the checks others have run are gathered in [[community-checks]].

## Sources

- Lean: lsernau/grh-lean, commit `72fead102f663d5c7a407964a13dc0cf9d977207`, `grh/src/Statements.lean`, `grh/src/Main.lean`, `grh/src/New/Main.lean`, `grh/Challenge.lean`, `grh/GUIDE.md` §1.
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`riemannZeta`, `RiemannHypothesis`), `Mathlib/NumberTheory/DirichletCharacter/Basic.lean` (`DirichletCharacter`, `IsPrimitive`), `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction`).
