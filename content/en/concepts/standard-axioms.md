## Content

Lean's [[dependent-type-theory|type theory]] itself is constructive. Ordinary mathematics needs three further axioms, declared verbatim in the core library of Lean 4.35.0 as follows (the first two in `Init/Prelude.lean`, the third in `Init/Core.lean`):

```lean
axiom Quot.sound : ∀ {α : Sort u} {r : α → α → Prop} {a b : α}, r a b → Eq (Quot.mk r a) (Quot.mk r b)
axiom Classical.choice {α : Sort u} : Nonempty α → α
axiom propext {a b : Prop} : (a ↔ b) → a = b
```

1. **Propositional extensionality `propext`.** Two propositions that imply each other are equal, and so can replace each other in any context.
2. **Choice `Classical.choice`.** From a proof that the type `α` is non-empty it produces an element of `α`. This is global choice, a choice for all types at once; the law of excluded middle `Classical.em` follows from it, so almost all classical mathematics depends on it. Data constructed with it have no algorithm, and the corresponding definitions must be marked `noncomputable`.
3. **Soundness of quotients `Quot.sound`.** If \(a\) and \(b\) are related by \(r\), their classes in the quotient `Quot r` are equal. With it, quotient types behave like quotient sets in set theory, and function extensionality `funext` becomes a theorem: the core library proves it with `Quot.sound`.

A theorem that depends only on these three is regarded as having "no extra hypotheses": the three axioms have standard models in set theory and are the general convention of Mathlib. Any other axiom, such as an `axiom` declared by the authors, the `sorryAx` behind `sorry`, or the axiom introduced by `native_decide`, appears in the output of `#print axioms` and is to be treated as an extra hypothesis ([[print-axioms]]). The three axioms describe the logic of ordinary mathematics, and none of them has anything to do with number theory: extensionality, choice, quotients. So "only the standard axioms" is not a strong assumption; it excludes every way of writing the content to be proved as an axiom: an `axiom zeta_zeros : …` in the formalisation would show up in the list of axioms of the final theorems.

Listing `Classical.choice` does not mean that a proof "essentially uses the axiom of choice": almost every proof by excluded middle or classical reasoning carries it. The hierarchy of universes is part of the type theory and does not appear in the list of axioms; the strength needed is a separate question.

## Example

The core library's source shows which axioms some common theorems depend on.

| Declaration | Axioms it depends on | Why |
|---|---|---|
| `(2 : ℕ) + 2 = 4`, proved by `rfl` | none | the kernel computes directly |
| `funext` (core library) | `Quot.sound` | its proof puts functions into the quotient by pointwise equality |
| `Classical.em` (core library) | all three | Diaconescu's argument: choice picks two propositions, then `funext` and `propext` |
| any proposition proved by `sorry` | `sorryAx` | `sorry` elaborates to an instance of this axiom |
| a proposition proved by `native_decide` | an auxiliary axiom | the result of the compiled computation is admitted as an axiom |

The last two rows show that extra hypotheses are listed wherever they come from. `#print axioms` searches only along the dependencies of the given theorem; an unused `axiom` elsewhere in the library does not appear and does not affect that theorem.

## Role in this problem

The list of permitted axioms `permitted_axioms` in `grh/comparator.json` is exactly these three, and `grh/scripts/PrintAxioms.lean` runs `#print axioms` on each of the five final theorems. The README says that the five theorems depend only on these three axioms; other people's records are in [[community-checks]]. Using only the standard axioms does not make the statements faithful ([[statement-faithfulness]]), nor does it settle the strength of universes needed: Lean's hierarchy of universes is stronger than ZFC, and whether a proof really uses it is not settled in the discussion.

## Sources

- The core library of Lean 4.35.0: `src/lean/Init/Prelude.lean` (`Quot.sound`, `Classical.choice`, `sorryAx`, the proof of `funext`), `src/lean/Init/Core.lean` (`propext`), `src/lean/Init/Classical.lean` (`Classical.em`), `src/lean/Init/Tactics.lean` (the doc comment of `native_decide`).
- *The Lean Language Reference*: axioms and `#print axioms`.
- Carneiro 2019 (*The Type Theory of Lean*): metatheory and models with the three axioms. Diaconescu 1975: excluded middle from choice.
- Lean, at commit `72fead10`: `grh/comparator.json`, `grh/scripts/PrintAxioms.lean`; `grh/README.md` of repo-grh-lean (section "Checks").
- Discussion: zm-carneiro-universes, zm-chow-zfc (universes and the strength of the axioms needed).
