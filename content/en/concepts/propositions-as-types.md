## Content

**The correspondence.** In Lean's [[dependent-type-theory]], propositions are terms of type `Prop`, and a **proof** of a proposition `P` is a term of type `P`. The logical connectives are type constructions:

| Logic | Type in Lean | What a proof is |
|---|---|---|
| \(A\Rightarrow B\) | `A → B` | a function turning proofs of `A` into proofs of `B` |
| \(\forall x\in X,\ P(x)\) | `∀ x : X, P x` | a dependent function: a proof of `P x` for each `x` |
| \(A\wedge B\) | `A ∧ B` (the structure `And`) | a pair of proofs `⟨a, b⟩` |
| \(A\vee B\) | `A ∨ B` (the inductive type `Or`) | `Or.inl a` or `Or.inr b` |
| \(\exists x,\ P(x)\) | `∃ x, P x` (the inductive type `Exists`) | a witness with its proof `⟨w, h⟩` |
| false | `False` (no constructors) | none |
| \(\neg A\) | `A → False` | a function deriving a contradiction from `A` |
| \(a=b\) | `a = b` (the inductive type `Eq`) | `rfl`, or obtained by rewriting with lemmas |

**Theorem declarations.** `theorem name : statement := proof` adds a constant to the environment whose type is the statement and whose value is the term “proof”. The [[lean-kernel|kernel]] has to check one thing only: that this term has this type. A tactic script written with `by` ([[elaborator-and-tactics]]) is a program that builds the proof term; the kernel sees only the resulting term, not the script.

## Intuition

Checking a proof becomes checking a type, a mechanical task that requires no understanding of why the proof works. Conversely, type checking can only say “the type of this term is this proposition”; what the proposition means has to be read by a person ([[statement-faithfulness]]). The hypotheses of a theorem are its arguments: a theorem with hypothesis `h` is a function which, given a proof of `h`, returns a proof of the conclusion; it does not itself prove `h`.

## Examples

**A theorem of this site's endgame proof.** `lean/Solution/Endgame.lean` contains, verbatim,

```lean
theorem endgame_riemannHypothesis
    (h : ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
      1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0) :
    RiemannHypothesis :=
  rh_of_right fun s hs hs1 => by
    have := h 1 (1 : DirichletCharacter ℂ 1) s hs (Or.inr hs1)
    rwa [DirichletCharacter.LFunction_modOne_eq] at this
```

Read it piece by piece:

- `h` is a function. Feeding it, in order, \(N=1\), the trivial character `1` modulo 1, the complex number `s`, the proof `hs` of the inequality \(\tfrac12<\operatorname{Re}s\), and the proof `Or.inr hs1` of the disjunction `χ ≠ 1 ∨ s ≠ 1` (the proof `hs1` of \(s\neq1\) put on the right) gives a proof of `LFunction 1 s ≠ 0`.
- `rwa […] at this` rewrites with Mathlib's equation `LFunction χ = riemannZeta` (modulo 1) and gives \(\zeta(s)\neq0\).
- `fun s hs hs1 => …` is therefore a proof of the proposition “for all \(s\), if \(\tfrac12<\operatorname{Re}s\) and \(s\neq1\) then \(\zeta(s)\neq0\)”, exactly the hypothesis of this site's lemma `rh_of_right`; passing it to `rh_of_right` gives a term of type `RiemannHypothesis`.

**Definitional equality is a proof too.** In the same file

```lean
theorem endgame_zeta_zeros_on_line
    (h : …) :
    ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2 :=
  endgame_riemannHypothesis h
```

(the type of `h` is as above and abbreviated here). The proof is the term of the previous theorem itself: the kernel unfolds `RiemannHypothesis` to its definition, sees that the two types are the same, and accepts.

**Small examples** (checked by this site on the pinned toolchain): `example : ∃ n : ℕ, n * n = 9 := ⟨3, rfl⟩`, with witness 3, where `rfl` lets the kernel compute \(3\cdot3=9\); `example (A : Prop) (a : A) : ¬¬A := fun h => h a`, where \(\neg\neg A\) is `(A → False) → False` and the proof is “feed `a` to `h`”.

## Role in this problem

- **What “the kernel accepted theorem \(X\)” means.** There is a term of type \(X\) in the environment, nothing more. The claimed (S1) of the development is the constant `riemannHypothesis : RiemannHypothesis` of the environment; that it holds in the kernel rests on third-party reports only ([[final-statement-rh]]) {{status:third-party}}.
- **The theorems certified here are functions.** All four endgame theorems take the half-plane non-vanishing `h` as an argument, so they are functions from proofs of `h` to proofs of the final statements. comparator confirmed that their types agree with the challenge file, that the kernel accepts them, and that they use only the three standard axioms ([[our-comparator-endgame]]) {{status:certified}}; they provide no proof of `h`, which is the deep statement ([[deep-statement-every-character]]) {{status:third-party}}.
- **The quality of a proof does not matter.** By proof irrelevance, any two proofs of the same proposition are equal in the type theory; a long, repetitive, unreadable proof term is as valid as a short one. This is why a 17-million-line development can be machine-checked at all, and why machine checking cannot replace reading ([[what-a-build-establishes]]).

## Common pitfalls

- **Reading a theorem with hypotheses as unconditional.** The arguments before the colon are hypotheses; the endgame theorems say “if `h` then RH”, not RH.
- **Taking `sorry` for a proof.** `sorry` is an instance of the axiom `sorryAx`, which inhabits any type; it shows up in the output of `#print axioms` ([[standard-axioms]], [[print-axioms]]).
- **Thinking that names carry content.** `def HasseWeilBound : Prop := True` can be proved trivially; type checking knows nothing about names.

## Sources

- Howard 1980 (W. A. Howard, The formulae-as-types notion of construction, in *To H. B. Curry*): the propositions-as-types correspondence.
- Avigad–de Moura–Kong–Ullrich (*Theorem Proving in Lean 4*): propositions and proofs, theorem declarations and tactics.
- This repository: `lean/Solution/Endgame.lean` (`RHAudit.endgame_riemannHypothesis`, `RHAudit.endgame_zeta_zeros_on_line`, `RHAudit.rh_of_right`), `lean/Challenge/Endgame.lean`, `lean/comparator/endgame.json`; this site's check file `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean` (2026-11-22).
- Mathlib (the version pinned here, tag v4.33.1): `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`DirichletCharacter.LFunction_modOne_eq`).
- Discussion: zt-carneiro-irrelevance (proof irrelevance and badly written proofs).
