# The single deep statement

## The statement

The deep part of the development delivers exactly one statement, of type `UpperTheory.EveryCharacter` {{code-review}}:

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

It is literally the proposition `DirichletLNonvanishingRightOfHalf` of the third final theorem, that is (ZF∗) of [I.2](#ch:I.2) {{code-review}}. In the development this proposition occurs under three names (the target of the deep argument, the half-plane claim, and the final statement (S2)), and all three are the same proposition {{paper}}.

## The top of the dependency chain

```text
Main.riemannHypothesis := rhOfAll
rhOfAll := Formalism.VW.rh_of_every allChi              -- only Mathlib's functional equation
allChi := UpperTheory.FinalTheorems.everyCharacter       -- type UpperTheory.EveryCharacter
everyCharacter := everyCharacter_of_row UpperTheory.Gal.Int.galoisLocalGlobalStrong_recParameter
everyCharacter_of_row h := every_character_of_literature_of_vWin ⟨h, recTExists, h⟩ (vwin_of_row h)
```

`Formalism.VW.rh_of_right` imports only Mathlib and turns "no zeros in the right half-plane" into `RiemannHypothesis` by the functional equation of ζ; `Formalism.VW.critLine` derives the critical-line statement for primitive characters from the functional equation of the completed L-function {{code-review}}.

## Its three inputs

`everyCharacter` is built from three blocks {{code-review}}:

| Input | Content | Chapter |
|---|---|---|
| (LG) | The weak local–global statement: Galois representations attached to regular algebraic polarised cuspidal representations over CM fields, with a restricted local–global compatibility; used twice | [VI.1](#ch:VI.1) |
| (LLC⁻) | The partial local Langlands statement: a map obeying laws (R1)–(R8), a genuine correspondence on "good" representations, placeholder values elsewhere | [VI.2](#ch:VI.2) |
| (V) | The Ш window bound: a uniform bound on windows for Tate–Shafarevich groups of Tate twists | [V.1](#ch:V.1) |

In the reconstruction's reading the last step has the shape: (LG) implies [(LG) ∧ (LLC⁻) ∧ (LG), the three "open literature statements", together with (V), proved in Part V], which implies (ZF∗) {{paper}}. In between lie the literature module ([VII.1](#ch:VII.1)), Green's parametrisation, the master hypothesis list and the top condition (Part IV), the windowed Landau criterion (Part II), and finally the passage from primitive to all characters {{paper}}.

## Status

This statement is the substance of the whole argument. That it holds in the sense of the Lean kernel rests only on the third-party checks of the whole development, which we have not reproduced {{third-party}}. The mathematics behind it has four load-bearing points (A)–(D) traced only at the level of statements {{not-verified}}.

## Files the final assembly loads in addition

`MainTheoremsAll`, imported by `Main.lean`, also loads four parts on small class numbers that the final proofs do not use; the build therefore compiles slightly more than the proof needs, which does not affect the logic {{paper}}. The community version imports `MainTheorems` instead and drops these files ([VIII.5](#ch:VIII.5)) {{code-review}}.
