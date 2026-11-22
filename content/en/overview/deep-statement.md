The proofs of all five final statements pass through one statement: every Dirichlet L-function is non-zero on \(\operatorname{Re}s>\tfrac12\). This chapter writes it down, follows the top of the dependency chain from `Main.lean` to it, and lists the three inputs it is made of.

## The statement

The deep part of the development delivers exactly one statement, of type `UpperTheory.EveryCharacter` {{status:code-review}}:

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

It is literally the proposition `DirichletLNonvanishingRightOfHalf` of the third final theorem, that is \((\mathrm{ZF}\ast)\) of [the endgame](#/endgame) {{status:code-review}}. In the development this proposition occurs under three names (the target of the deep argument, the half-plane claim, and the final statement (S2)), and all three are the same proposition {{status:paper}}.

## The top of the dependency chain

```text
Main.riemannHypothesis := rhOfAll
rhOfAll := Formalism.VW.rh_of_every allChi              -- only Mathlib's functional equation
allChi := UpperTheory.FinalTheorems.everyCharacter       -- type UpperTheory.EveryCharacter
everyCharacter := everyCharacter_of_row UpperTheory.Gal.Int.galoisLocalGlobalStrong_recParameter
everyCharacter_of_row h := every_character_of_literature_of_vWin ⟨h, recTExists, h⟩ (vwin_of_row h)
```

`Formalism.VW.rh_of_right` imports only Mathlib and turns "no zeros in the right half-plane" into `RiemannHypothesis` by the functional equation of \(\zeta\); `Formalism.VW.critLine` derives the critical-line statement for primitive characters from the functional equation of the completed L-function {{status:code-review}}.

## Its three inputs

`everyCharacter` is built from three blocks {{status:code-review}}:

| Input | Content | Chapter |
|---|---|---|
| (LG) | The weak local–global statement: Galois representations attached to regular algebraic polarised cuspidal representations over CM fields, with local–global compatibility required only in two restricted cases; used twice | [Part VI, Galois cohomology and p-adic Hodge theory](#/book/part-galois) |
| \((\mathrm{LLC}^{-})\) | The partial local Langlands statement: a map of local parameters obeying certain rules; a map obeying these rules need not be the local Langlands correspondence | [Part VI, Galois cohomology and p-adic Hodge theory](#/book/part-galois) |
| (V) | The \(\text{Ш}\) window bound: a uniform bound on windows for Tate–Shafarevich groups of Tate twists | [Part VI, Galois cohomology and p-adic Hodge theory](#/book/part-galois) |

The main-line paper writes the places where the geometric core enters the analytic frame as six interface statements R1–R6: R6 is the one-sided inequality on windows, from which [[windowed-landau-criterion|the windowed Landau criterion]] (Part I) gives half-plane non-vanishing; R5 provides the field and the auxiliary data at every scale, and its inputs are R4 (which contains the \(\text{Ш}\) window bound (V), [Part VI](#/book/part-galois)) and statements on primes and on zeros of L-functions; R1, R2 and R4 are where the lattice inequalities of the chain come from {{status:paper}}. These interface statements are theorems of the archive; the main-line paper only states them, and their proofs are reconstructed from the Lean text {{status:unverified}}. In between lie the formalised literature ([Part X](#/book/part-literature)) and the construction of the families (Part IV), and finally the passage from primitive to all characters {{status:code-review}}.

## Status

This statement is the substance of the whole argument. That it holds in the sense of the Lean kernel rests only on the third-party checks of the whole development, which we have not reproduced {{status:third-party}}. The mathematics behind it has no human-reviewed complete proof yet: the main-line paper proves the analytic frame, of the four load-bearing points only (A) is proved in its text while (B), (C) and (D) are reconstructed from the Lean text, and seven internal packages are not yet read {{status:unverified}}.

## Files the final assembly loads in addition

`MainTheoremsAll`, imported by `Main.lean`, also loads parts on small class numbers that the final proofs do not use; in the community discussion it was also pointed out that the bound on small class numbers occurs only in this unused branch. The build therefore compiles slightly more than the proof needs, which does not affect the logic {{status:code-review}}. The community version imports `MainTheorems` instead and drops these files ([the original code and the community version](#/community-version)) {{status:code-review}}.

## Sources

- The archive: `src/Main.lean` and the modules it imports from `src/Supplements/Kernels/`; the top of the dependency chain is read off the source (section 5 of our audit report, not published).
- Main-line paper: §6 (interface statements R1–R6), §4.6 (automorphy for `VWin`), §9 (the existence statement R5 and its inputs), §1 (the Galois-representation statement of the archive asks for local–global compatibility only in two restricted cases); J. Adriazola, <https://github.com/jimjamzola/RH-Alpoge-Reconstruction>, commit `932c30f8c4d7eb5f36fd2f87438cd984bf7e553c`.
\(- A\) map of local parameters need not be the local Langlands correspondence: M. Jaswal, *The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]*, <https://doi.org/10.5281/zenodo.24410057> (`RecTExists`, `IsRecT`).
- The bound on small class numbers only in the unused branch: Lean Zulip main thread, 2026-11-21 19:51 UTC (<https://leanprover.zulipchat.com/#narrow/channel/113488-general/topic/Discussion.3A.20Alp.C3.B6ge.20Proves.20the.20Riemann.20Hypothesis/near/642541775>).
- The community repository: <https://github.com/leanprover-community/riemann-hypothesis>, the imports of `Main.lean` at commit `7cce738ba719a32964ca3822d0994f4c6952c7ae`.
