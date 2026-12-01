## Definition

To read the intermediate statements of `grh/src` one needs the following conventions. They are taken from the reading guide shipped with the code and hold at the pinned commit.

1. **Namespaces.** Both the library `Lib` and the argument `New` use the namespace `New`; the exceptions are `Statements.lean`, `Main.lean`, and some lemmas and definitions placed in Mathlib's namespaces. The names of folders and of the namespace make no claim of novelty, and sub-namespaces need not follow folders. The book and the reading guide often omit the prefix `New.` when citing names.
2. **Two fixed letters.** `P : Parameters` is the parameters (the modulus \(q_0\) and the prime \(d\)), and `D : Data P` is a set of admissible data; so `D.targetForms` is the space of target forms of the data `D`, and `D.m` is the number of lifts ([[sizes-of-data]]).
3. **Chosen objects.** Many objects are extracted by `choose` or `epsilon` from an existence theorem, for example the Hermitian space `D.spaceY`; their properties are not in the definition but in the lemmas next to it.
4. **Doubled parameters.** Harish-Chandra parameters mostly appear doubled, so that they are integers; `D.targetParameter` is not doubled.
5. **Classes as data.** Some data are classes, so statements do not name them: `ThePrime p` fixes a prime \(p\), `PadicIso ℓ` fixes an isomorphism \(\mathbb C\simeq\overline{\mathbb Q}_\ell\), `PadicPlace p` fixes \(\mathbb C\to\mathbb C_p\), `CMType E` fixes the embeddings \(\Phi\), and `WeilData E` fixes the data of the Weil representation. A statement speaks of the instance in scope.
6. **Coercions.** Routine maps are hidden by coercions: a bundled object is read as its type; a form, a representation, a functor or a valuation subring is applied like a function, as in `F g`, `ρ g`, and `A x` for the valuation of `x`; an element of `U J` is read as a matrix, an element of `E` as an adele, and a twist as its tame character.
7. **Auto-parameters.** A hypothesis of the form `(h : … := by tac)` is proved by the tactic `tac` when the caller omits it.
8. **Local settings.** Local `seal`, `attribute` and `set_option` lines in a file steer elaboration and automation; local instances can matter for the reading of a statement ([[global-settings]]).

Letters recur, and the context decides. The table gives some of the cases listed in the reading guide.

| Letter | Possible meanings |
|---|---|
| \(\Phi\) | the group `D.Φ` of infinite places, the CM type `PlaceEmbedding.Φ`, or a theta datum |
| \(\iota\) | an isomorphism \(\mathbb C\simeq\overline{\mathbb Q}_\ell\), an index type, or (in comments) the chain `D.lowerChain` |
| \(\varrho\) | `D.ϱ`, or the Heisenberg operator |
| \(\psi\) | the additive character, a tame part, or a coefficient of a discrete series |
| \(\theta\), \(\vartheta\) | a family of twists, the theta functional or an eigensystem; \(\vartheta\) is one twist |
| \(s\) | the exponent `D.towerExp`, a list of signs, an element of `D.chosenGL`, or the complex variable |
| \(d\) | the prime `P.d`, or (in comments) the dimension `D.targetDim` |

## Example

The Hermitian space \(Y_j\) of `New/UpperBound/Objects/Rows.lean` is

```lean
def spaceY : Space D.E (D.Y j) (D.signsY j) :=
  (D.exists_space_isStd_of_le_and_gram_eq_of_lt j).choose
```

The definition says only that it is the space given by an existence theorem; its properties are the lemmas right after it, `isStd_spaceY_of_le` (for \(j\ge m\) the space is standard), `spaceY_gram_eq` and `exists_spaceY_xFin_eq`. To read such an object, read the lemmas next to it rather than unfold the definition.

Next, a class: `class ThePrime (p : outParam ℕ) : Prop extends Fact p.Prime` in `Lib/General/Algebra/AdicCompletion.lean`. A statement with `[ThePrime p]` speaks of "the prime \(p\) fixed in scope"; \(p\) is inferred from the instance and need not appear in the statement.

## Role in this problem

These conventions affect only the reading of intermediate statements. The five final theorems and `Statements.lean` live in the root namespace and use none of them ([[main-file]]). When the pages of the book translate statements of the code into mathematics, they read them by these conventions; the correspondence of letters and names is in [[symbol-table]] in Appendix A.

## Sources

- Lean, at commit `72fead10`: `grh/GUIDE.md`, the opening paragraph, §4 (conventions) and the second half of §5 (coercions, classes as data, auto-parameters); `New/UpperBound/Objects/Rows.lean` (`New.Data.spaceY`); `Lib/General/Algebra/AdicCompletion.lean` (`ThePrime`, `PadicIso`); `Lib/Adelic/Adeles/Basic.lean` (`CMType`); `New/Reduction/Data/LevelAndTwists.lean` (`New.Data.targetParameter`).
- Liu, *The Rhythm of Primes*, §3 (notation) and Appendix C (page 484).
