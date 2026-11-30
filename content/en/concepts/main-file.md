## Content

The five final statements of the development are written in two short files. `src/Statements.lean` defines four propositions, and `src/Main.lean` states five theorems. To know what the development claims, one has to read only these two files and the Mathlib definitions they refer to ([[statement-faithfulness]]). This page reads the two files one after the other, then explains where the five proof terms come from and what the extra imports of the final assembly are.

### The file defining the four propositions

The first line of `Statements.lean` is `import Mathlib`; there is no other import, no `open` and no namespace. It defines four propositions:

| Definition | Read as mathematics | Page |
|---|---|---|
| `RiemannZetaZerosOnLine` | the non-trivial zeros of \(\zeta\) lie on the critical line | [[final-statement-rh]] |
| `DirichletLNonvanishingRightOfHalf` | every \(L(s,\chi)\) is non-zero on \(\operatorname{Re}s>\tfrac12\) (with \(s=1\) removed for the trivial character) | [[final-statement-nonvanishing]] |
| `DirichletLZerosOnLine` | the zeros of every \(L(s,\chi)\) in the open strip lie on the line | [[final-statement-critical-line-all]] |
| `PrimitiveDirichletLZerosOnLine` | the zeros of every primitive \(L(s,\chi)\) in the open strip lie on the line | [[final-statement-critical-line-primitive]] |

The full text of each definition is on its page. They refer only to constants of Mathlib and of Lean's core library: `riemannZeta`, `DirichletCharacter`, `DirichletCharacter.LFunction`, `DirichletCharacter.IsPrimitive`, `NeZero`, the real part of a complex number and the coercions between number systems. Since the file imports only Mathlib, these names can resolve only to constants of Mathlib.

### The file stating the five theorems

`Main.lean` reads in full:

```lean
import Statements
import Supplements.Kernels.MainTheoremsAll

theorem riemannHypothesis : RiemannHypothesis := rhOfAll

theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := rhOfAll

theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := allChi

theorem LFunction_eq_zero_re : DirichletLZerosOnLine := claimAll.2.1

theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine := critAll
```

The file has no `open` and no namespace, so `RiemannHypothesis` can resolve only to Mathlib's constant in the root namespace, and the five theorem names are in the root namespace too. No declaration, `export`, `notation` or `syntax` anywhere in the archive shadows these names; the details of the scan are in [[statement-resolution-check]].

### Where the five proof terms come from

The four proof terms `rhOfAll`, `allChi`, `claimAll` and `critAll` are defined in `src/Supplements/Kernels/MainTheorems.lean`:

```lean
theorem allChi : UpperTheory.EveryCharacter := UpperTheory.FinalTheorems.everyCharacter
theorem rhOfAll : RiemannHypothesis := Formalism.VW.rh_of_every allChi
theorem critAll (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (hχ : χ.IsPrimitive) (s : ℂ)
    (h0 : 0 < s.re) (h1 : s.re < 1) (hz : LFunction χ s = 0) : s.re = 1 / 2 :=
  Formalism.VW.critLine allChi N χ hχ s h0 h1 hz
theorem claimAll : Claim.HalfPlane ∧ Claim.Strip ∧ Claim.Zeta :=
  ⟨allChi, Claim.strip allChi, Claim.zeta allChi⟩
```

The types of these proof terms are not the constants of `Statements.lean` but internal copies with the same text: `UpperTheory.EveryCharacter` (`CharacterBoxes/EveryCharacter.lean`), `Claim.HalfPlane`, `Claim.Strip`, `Claim.Zeta` (`CharacterBoxes/HalfPlane.lean`), and the explicit binders of `critAll`. `Statements.lean` is not even in the import closure of `MainTheorems`. Lean accepts the five lines of `Main.lean` because each copy is equal to the corresponding definition after unfolding; that comparison is what the kernel performs when it checks these five lines. So the four definitions of `Statements.lean` are written separately for the reader, and their agreement with the copies the proofs use is checked by the kernel, not by a human reader. The one deep statement behind `allChi` is given in `src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean` ([[endgame-reduction]]).

### Unused imports

`Main.lean` imports not `MainTheorems` but `MainTheoremsAll`. The latter consists of two imports, `MainTheoremsCritical` and `CorGKOf` from the directory of small class numbers; `MainTheoremsCritical` in turn consists of four imports, `MainTheorems` and `ClassNumberThree`, `LenEqZeroIff`, `OnePoint` from the same directory. Neither file contains a declaration. The five proof terms are elaborated in `MainTheorems`, and the four small-class-number files are not in the import closure of `MainTheorems`, so none of their declarations can occur in the five proofs. They only enlarge the build: the import closure of `Main` has 175,187 modules, every file of the archive; that of `MainTheorems` has 175,179; the 8 modules in between are exactly these four files, the two collecting modules, `Statements` and `Main` itself.

## Evidence and scope

The conclusions of this page come from static reading: the two files and `MainTheorems.lean` were read line by line, and the import closures were computed over the archive, file by file, by a script that reads only the `import` lines. We did not compile the archive. That the definitions agree after unfolding is a direct consequence of the third-party builds and kernel replays accepting `Main.lean` ([[third-party-build]]).

Later commits of the community repository changed only the imports of the two files: `Main.lean` imports `MainTheorems` directly, dropping the four small-class-number files, and `Statements.lean` imports only `Mathlib.NumberTheory.LSeries.DirichletContinuation` instead of all of Mathlib. The four definitions and the five theorem statements are unchanged, word for word ([the original code and the community version](#/community-version)).

## Role in this problem

These two files are the part of the development that a person must read. Their text is copied verbatim into a challenge file that imports only Mathlib, for a comparator check of the whole development ([[full-development-config]], [[comparator-tool]]); the two third-party statement comparisons use challenge files of the same kind ([third-party checks](#/third-party)). How each boundary case of the statements is read is in [[statement-conventions]]; what the five statements mean as mathematics is in [the five final statements](#/book/s-statements).

## Sources

- Archive: `src/Statements.lean`; `src/Main.lean`; `src/Supplements/Kernels/MainTheorems.lean`, `MainTheoremsCritical.lean`, `MainTheoremsAll.lean`; `src/Development/AutomorphicArithmetic/AutomorphicVarieties/SmallClassNumbers/` (`ClassNumberThree.lean`, `LenEqZeroIff.lean`, `OnePoint.lean`, `CorGKOf.lean`); `src/Development/AutomorphicArithmetic/CharacterBoxes/HalfPlane.lean`, `EveryCharacter.lean`, `MainConclusion.lean`.
- Import closures: our script `projects/11-22-riemann-claude-audit/playground/writing/event-calc/closure.py` (output `closure-Main.txt`, `closure-MainTheorems.txt`); the list of all modules `projects/11-22-riemann-claude-audit/reference/main-closure-modules.txt`.
- Community repository (repo-community), commit `7cce738ba719a32964ca3822d0994f4c6952c7ae`: `src/Main.lean`, `src/Statements.lean`, `src/Challenge.lean`.
- This repository: `lean/Challenge/Final.lean`.
