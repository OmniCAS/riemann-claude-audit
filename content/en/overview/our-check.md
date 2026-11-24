We checked one segment only: the endgame from the single deep statement to the five final statements. This chapter gives the result of the check, what exactly it checks, the files it uses, and the configuration for the whole development that is ready but was not run.

## Result

We checked the endgame with comparator, and it was accepted {{status:certified}}:

| Item | Value |
|---|---|
| comparator | tag v4.33.0 |
| lean4export | tag v4.33.0 |
| Lean used to build them | v4.33.1 (neither tool repository has a v4.33.1 tag) |
| Mathlib | tag v4.33.1, the same pin as the archive |
| Theorems accepted | `RHAudit.endgame_riemannHypothesis`, `RHAudit.endgame_zeta_zeros_on_line`, `RHAudit.endgame_zeros_on_line_all`, `RHAudit.endgame_zeros_on_line_primitive` |
| Exit status | 0; reports that the Lean default kernel accepts the solution |
| `#print axioms` | `[propext, Classical.choice, Quot.sound]` |

The commits of the tools are in the sources of this page.

## What was checked

All four theorems take the same explicit hypothesis:

```lean
∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
  1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0
```

Their conclusions are Mathlib's `RiemannHypothesis`, the written-out form for the nontrivial zeros of \(\zeta\), the critical line for all Dirichlet characters and the critical line for primitive characters. The fifth final statement is this hypothesis itself {{status:code-review}}. `Challenge/Endgame.lean` imports only Mathlib and states the theorems; `Solution/Endgame.lean` proves them with Mathlib only, with proofs adapted from the development's `RhOfRight.lean`, `CritLine.lean` and `ClaimStrip.lean` (the last of which itself imports only Mathlib). comparator checks that the statements of the Solution are exactly those of the Challenge, that the kernel accepts the proofs, and that only the three standard axioms are used {{status:certified}}.

**This certifies only the reduction from the single deep statement to the final statements.** It does not check the deep statement itself, and it would hold equally whether that statement is true or false. The deep statement still has only third-party checks, which we have not reproduced {{status:third-party}}. The mathematical derivation is in [the endgame](#/endgame).

## Files

All in the `lean/` folder of this repository: `Challenge/Endgame.lean`, `Solution/Endgame.lean`, `comparator/endgame.json` and `README.md` (with the steps to rerun) {{status:code-review}}. On macOS there is no `landrun` sandbox, and the run script falls back to a pass-through layer that does no sandboxing; that is acceptable here only because the Solution is this repository's own code {{status:code-review}}.

## The configuration for the whole development (not run)

`lean/comparator/full-development.json` runs the check of the whole development against the archive's module `Main`: the challenge file copies the archive's four definitions and five theorem statements verbatim, with the same axioms and nanoda enabled as a second, independent kernel. It needs more than about 170 GB of memory, and since the archive is untrusted code it should be run in a disposable Linux VM or container with the real `landrun`. We have not run it {{status:unverified}}.

## Sources

- This repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`, `lean/comparator/endgame-axioms.txt`, `lean/comparator/full-development.json`, `lean/Challenge/Final.lean`, `lean/README.md`; run on 2026-11-22.
- comparator: <https://github.com/leanprover/comparator>, tag v4.33.0, commit `3927ad38`; lean4export tag v4.33.0, commit `15f6055e`.
- Mathlib: commit `0df444a360eaa60ab8c11dca51a86af692955474` (tag v4.33.1).
- The archive: `src/Formalism/GammaFactorNonvanishing/RhOfRight.lean`, `src/Formalism/GammaFactorNonvanishing/CritLine.lean`, `src/Development/AutomorphicArithmetic/CharacterBoxes/ClaimStrip.lean`.
