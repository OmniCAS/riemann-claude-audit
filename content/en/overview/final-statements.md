The exits of the formalisation are five theorems. This chapter reads their code as mathematics, confirms that they use only Mathlib's standard definitions, and explains a few conventions and the scope of the statements; how they follow from one another is proved in full in [[endgame-reduction]]. Whether these theorems hold in the Lean kernel is a different question; other people's checks are gathered in the chapter [This formalisation and the community's checks](#/book/g-claim).

## The code

At the pinned commit, `Main.lean` has a single import, `import New.Main`, followed by five theorems:

```lean
theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := New.grh
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := New.zeros_on_line New.grh
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine :=
  fun N _ χ _ ↦ LFunction_eq_zero_re N χ
```

`Statements.lean` imports only Mathlib and defines the propositions named by the last four names; the first name, `RiemannHypothesis`, is a constant of Mathlib. A line-by-line reading of both files is in [[main-file]].

## What they say

| Theorem | Statement | Page |
|---|---|---|
| `riemannHypothesis`, `riemannZeta_eq_zero_re` | (S1) if \(\zeta(s)=0\), \(s\notin\{-2,-4,\dots\}\) and \(s\neq1\), then \(\operatorname{Re}s=\tfrac12\) | [[final-statement-rh]] |
| `LFunction_ne_zero_of_half_lt_re` | (S2) for every \(N\ge1\) and every character \(\chi\) modulo \(N\): \(\operatorname{Re}s>\tfrac12\) and (\(\chi\) non-principal or \(s\neq1\)) \(\Rightarrow\) \(L(s,\chi)\neq0\) | [[final-statement-nonvanishing]] |
| `LFunction_eq_zero_re` | (S3) for every character: \(0<\operatorname{Re}s<1\) and \(L(s,\chi)=0\) \(\Rightarrow\) \(\operatorname{Re}s=\tfrac12\) | [[final-statement-critical-line-all]] |
| `LFunction_eq_zero_re_of_isPrimitive` | (S4) as (S3), for primitive characters | [[final-statement-critical-line-all]] |

The statements of the first two theorems are equal by definition, so the five theorems have only four distinct statements. They are related simply: (S4) is a special case of (S3); (S1) and (S3) follow from (S2) by the functional equation ([[endgame-reduction]]); and (S2) is the one the route claims to prove, Corollary 3 of [[one-sided-criterion]].

## No name has been swapped

`Main.lean` has no `open` and no namespace, so `RiemannHypothesis` resolves to Mathlib's constant in the root namespace, and the five theorem names are in the root namespace too. `Statements.lean` imports only Mathlib, so `riemannZeta`, `DirichletCharacter`, `DirichletCharacter.LFunction` and `DirichletCharacter.IsPrimitive` in its four definitions can only resolve to constants of Mathlib; later code cannot rewrite constants already in the environment ([[lean-kernel]]). All the text a person needs to read is these two files and the Mathlib definitions they refer to ([[statement-faithfulness]]).

## Conventions

Mathlib's functions are total, and the four statements touch conventional values only at two places, both at \(s=1\) ([[statement-conventions]]):

- The value of \(\zeta\) at \(s=1\): Mathlib gives it a non-zero conventional value \((\gamma-\log4\pi)/2\), so the condition \(s\neq1\) in (S1) is harmless, in fact redundant.
- The value of the principal character's \(L\)-function at \(s=1\): (S2) excludes it by "\(\chi\) non-principal or \(s\neq1\)".
- Modulus \(1\): the \(L\)-function of its only character is \(\zeta\); `NeZero N` excludes modulus \(0\).
- Imprimitive characters: the extra Euler factors vanish only on \(\operatorname{Re}s=0\), so (S3) looks only at the open strip, and it is equivalent to (S4).

## Scope

The statements cover the Riemann Hypothesis and the Generalized Riemann Hypothesis for Dirichlet \(L\)-functions, not the Dedekind zeta functions of general number fields, Hecke \(L\)-functions or general automorphic \(L\)-functions ([[claimed-theorem]]).

## Machine comparison of the statements

"The statements are these sentences" is checked by machine with the statement-comparison tool: `Challenge.lean` at the root of `grh/` imports only `Statements.lean` and restates the five theorems with `sorry` as proofs; `comparator.json` lists the five theorem names and the three permitted axioms, and turns on a second kernel. The tool confirms that the theorems proved in `Main` have, one by one, the statements of the challenge file ([[what-a-build-establishes]]). Who has run this check, and with what result, is in [[community-checks]]; it shows only that these sentences are proved, and whether they are the intended mathematics rests on the reading above.

## Sources

- Lean: lsernau/grh-lean, commit `72fead102f663d5c7a407964a13dc0cf9d977207`, `grh/src/Main.lean`, `grh/src/Statements.lean`, `grh/src/New/Main.lean`, `grh/src/New/Reduction/OneSidedBound.lean`, `grh/Challenge.lean`, `grh/comparator.json`.
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `RiemannHypothesis` (`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`); `riemannZeta_one` and `riemannZeta_one_ne_zero` (`Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean`).
- V. Liu, *The Rhythm of Primes*, §1.1 (page 3).
