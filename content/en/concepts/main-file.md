## Content

The five final statements are written in two short files: `Statements.lean` defines four propositions, and `Main.lean` states five theorems. To know what the formalisation claims, one reads these two files, the Mathlib definitions they refer to, and the list of axioms of the five theorems ([[statement-faithfulness]], [[print-axioms]]).

### The file that defines the four propositions

`Statements.lean` has a single import, `import Mathlib`, no `open` and no namespace. It defines four propositions:

| Definition | As mathematics | Page |
|---|---|---|
| `RiemannZetaZerosOnLine` | (S1): the zeros of \(\zeta\) other than the trivial zeros and \(s=1\) lie on \(\operatorname{Re}s=\tfrac12\) | [[final-statement-rh]] |
| `DirichletLNonvanishingRightOfHalf` | (S2): every \(L(s,\chi)\) is non-zero on \(\operatorname{Re}s>\tfrac12\) (\(s=1\) removed for the principal character) | [[final-statement-nonvanishing]] |
| `DirichletLZerosOnLine` | (S3): the zeros of every \(L(s,\chi)\) in the open strip lie on the line | [[final-statement-critical-line-all]] |
| `PrimitiveDirichletLZerosOnLine` | (S4): the same, for primitive characters only | [[final-statement-critical-line-all]] |

They refer only to constants of Mathlib and of Lean's core library: `riemannZeta`, `DirichletCharacter`, `DirichletCharacter.LFunction`, `DirichletCharacter.IsPrimitive`, `NeZero`, the real part of a complex number and casts between number types. Since the file imports only Mathlib, these names can only resolve to constants of Mathlib.

### The file that states the five theorems

`Main.lean` consists of one import, one comment and five theorems; without the comment and the doc comments it reads

```lean
import New.Main

theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := New.grh
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := New.zeros_on_line New.grh
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine :=
  fun N _ χ _ ↦ LFunction_eq_zero_re N χ
```

The file has no `open` and no namespace, so `RiemannHypothesis` resolves to Mathlib's constant in the root namespace, and the five theorem names are in the root namespace as well.

### Where the proof terms come from

The proof terms use only three declarations. `New.grh`, at the end of `New/Reduction/OneSidedBound.lean`, has exactly the type `DirichletLNonvanishingRightOfHalf` ([[final-statement-nonvanishing]]). `New.zeros_on_line` and `New.zeta_zeros_on_line`, in `New/Main.lean`, take a proof of `DirichletLNonvanishingRightOfHalf` as argument and conclude `DirichletLZerosOnLine` and `RiemannZetaZerosOnLine`; their argument is Theorem 1 of [[endgame-reduction]]. So, apart from the first theorem, the type of every proof term is the constant of `Statements.lean` itself; the first theorem uses that `RiemannZetaZerosOnLine` and `RiemannHypothesis` unfold to the same type ([[final-statement-rh]]).

The chain of imports is: `Main` imports `New.Main`, which imports `New.Reduction.OneSidedBound`, which imports `Statements` and the rest of the argument. `Statements` imports only Mathlib, not the file of global settings of the library, so those settings do not affect how the four definitions are elaborated ([[global-settings]]).

### The challenge file

The root of `grh/` also holds `Challenge.lean`: it imports only `Statements`, restates the five theorems and replaces the proofs by `sorry`; no file imports it, and the build does not compile it. The configuration `comparator.json` lists the five theorem names and the three permitted axioms `propext`, `Quot.sound`, `Classical.choice`, and turns on the second kernel nanoda. The statement-comparison tool uses these two files to check that the five theorems proved in `Main` have, one by one, the statements of the challenge file ([[what-a-build-establishes]]). Who has run this check is in [[community-checks]].

## Example

Compare with the file of the same name in the original archive. In the copy of the community repository of 2026-11-22, the archive's `Main.lean` reads

```lean
import Statements
import Supplements.Kernels.MainTheorems

theorem riemannHypothesis : RiemannHypothesis := rhOfAll
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := rhOfAll
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := allChi
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := claimAll.2.1
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := critAll
```

The five theorem names and types are the same word for word, and so are the four definitions of `Statements.lean`, except that the import of that copy is narrowed to `Mathlib.NumberTheory.LSeries.DirichletContinuation`. What differs are the proof terms: those of the archive are constants of another body of code ([[three-editions]]). The statements stayed and the proofs changed, which shows that statements and proofs can be read separately: what is claimed is fixed by these two files, whatever the proof looks like.

## Role in this problem

These two files are the part of the formalisation that a person must read. The reading guide shipped with `grh/` says the same: to trust the result, read `Statements.lean`, the five statements of `Main.lean` and the list of axioms given by `#print axioms`; all other definitions occur only inside the proof. What the five statements say as mathematics is in [the five final statements](#/book/s-statements), and the boundary cases are in [[statement-conventions]].

## Sources

- Lean, compared at commit `72fead10`: `Statements.lean`; `Main.lean`; `Challenge.lean`; `comparator.json`; `New/Main.lean` (`New.zeros_on_line`, `New.zeta_zeros_on_line`); `New/Reduction/OneSidedBound.lean` (`New.grh`; imports `Statements`); `GUIDE.md` §1 (the files to read).
- The community repository (repo-community), copy of 2026-11-22: `src/Main.lean`, `src/Statements.lean`, `src/Challenge.lean`.
- Liu, *The Rhythm of Primes*, §1.1 (page 3), Appendix E.2 (page 490: the challenge file and the comparison tool).
