## Content

In Lean's [[dependent-type-theory|dependent type theory]] a proposition is a term of type `Prop`, and a **proof** of a proposition `P` is a term of type `P`. The logical connectives are type constructions:

| Logic | Type in Lean | What a proof is |
|---|---|---|
| \(A\Rightarrow B\) | `A → B` | a function turning proofs of `A` into proofs of `B` |
| \(\forall x\in X,\ P(x)\) | `∀ x : X, P x` | a dependent function giving, for each `x`, a proof of `P x` |
| \(A\wedge B\) | `A ∧ B` (the structure `And`) | a pair of proofs `⟨a, b⟩` |
| \(A\vee B\) | `A ∨ B` (the inductive type `Or`) | `Or.inl a` or `Or.inr b` |
| \(\exists x,\ P(x)\) | `∃ x, P x` (the inductive type `Exists`) | a witness with its proof `⟨w, h⟩` |
| false | `False` (no constructor) | none |
| \(\neg A\) | `A → False` | a function deriving a contradiction from `A` |
| \(a=b\) | `a = b` (the inductive type `Eq`) | `rfl`, or obtained by rewriting with lemmas |

`theorem name : statement := proof` adds a constant to the environment whose type is the statement and whose value is the term "proof". The [[lean-kernel|kernel]] checks one thing only: that this term has this type. A tactic script written after `by` is a program that constructs the proof term; the kernel looks only at the resulting term, not at the script.

Checking a proof thus becomes checking a type, a mechanical matter that needs no understanding of why the proof works. Conversely, type checking can only say "this term has this proposition as its type"; what the proposition means must be read by a person ([[statement-faithfulness]]). The hypotheses of a theorem are its arguments: a theorem with a hypothesis `h` is a function that returns a proof of the conclusion when given a proof of `h`; it does not itself prove `h`. `sorry` too can fill any type, but it is an instance of the axiom `sorryAx` and shows up in the output of `#print axioms` ([[print-axioms]]).

## Example

The lemma `New.zeros_on_line` of `New/Main.lean` has a hypothesis `h` whose type is the proposition of (S2), `DirichletLNonvanishingRightOfHalf`:

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

So `h` is a function. Its proof contains the line

```lean
have h_le : s.re ≤ 1 / 2 := le_of_not_gt fun hlt ↦ h N χ s hlt (.inr hs1) h_zero
```

Read term by term: feeding `h` the modulus `N`, the character `χ`, the complex number `s`, a proof `hlt` of the inequality \(\tfrac12<\operatorname{Re}s\) and a proof `.inr hs1` of the disjunction `χ ≠ 1 ∨ s ≠ 1` (the proof `hs1` of \(s\neq1\) put on the right) gives a proof of `LFunction χ s ≠ 0`, that is, a function from `LFunction χ s = 0` to `False`; feeding it the proof `h_zero` of \(L(s,\chi)=0\) gives `False`. So `fun hlt ↦ …` is a proof of \(\neg(\tfrac12<\operatorname{Re}s)\), and `le_of_not_gt` turns it into \(\operatorname{Re}s\le\tfrac12\). This is exactly the sentence "if \(\operatorname{Re}s>\tfrac12\), (S2) contradicts \(L(s,\chi)=0\)".

The type of the lemma as a whole is `DirichletLNonvanishingRightOfHalf → DirichletLZerosOnLine`: it is a function from proofs of (S2) to proofs of (S3). `Main.lean` feeds it the proof `New.grh` of (S2) and obtains the fourth final theorem, `New.zeros_on_line New.grh`.

Definitional equality is a proof too. The second final theorem is `theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis`: its proof is the term of the first theorem itself; the kernel unfolds the two constants, sees the same type, and accepts ([[final-statement-rh]]).

## Role in this problem

"The kernel accepted theorem \(X\)" means exactly: the environment contains a term of type \(X\), and nothing more. The two lemmas of `New/Main.lean` and the lemma on the symmetry of zeros in `Lib/Analytic/ZeroSymmetry.lean` are functions taking hypotheses as arguments; they say "if (S2), then …" and do not provide a proof of (S2), which is `New.grh` in `New/Reduction/OneSidedBound.lean`. By proof irrelevance any two proofs of the same proposition are equal in the type theory; a long, repetitive, unreadable proof term is as valid as a short one, which is also why machine checking cannot replace reading ([[what-a-build-establishes]]).

## Sources

- Howard 1980 (W. A. Howard, The formulae-as-types notion of construction, in *To H. B. Curry*): the propositions-as-types correspondence.
- Avigad–de Moura–Kong–Ullrich (*Theorem Proving in Lean 4*): propositions and proofs, theorem declarations and tactics.
- Lean, at commit `72fead10`: `New/Main.lean` (`New.zeros_on_line`, the line quoted above), `Main.lean` (`riemannZeta_eq_zero_re`), `Statements.lean`.
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `le_of_not_gt`.
- Discussion: zt-carneiro-irrelevance (proof irrelevance and badly written proofs).
