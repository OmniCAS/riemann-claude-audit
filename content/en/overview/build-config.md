The archive is a declarative Lake project. This chapter reads its build configuration, the size of each top-level library, and all the metaprogramming that runs code, and finds no place that switches off or bypasses kernel checking.

## Build configuration

`lakefile.toml` is declarative TOML: there is no `lakefile.lean`, no script, and no file other than `.lean` files in the archive. `moreLeanArgs` is only `--tstack=400000`; `leanOptions` only raise resource limits such as `maxHeartbeats` {{status:code-review}}.

The toolchain is `leanprover/lean4:v4.33.1`; Mathlib is pinned to tag v4.33.1 of the official repository. The transitive dependencies plausible, LeanSearchClient, import-graph, ProofWidgets4, aesop, quote4, batteries and lean4-cli all point to official repositories (their commits are in the sources of this page) {{status:code-review}}. The MIT record reports that Mathlib's `.olean` files are byte-identical to the official cache {{status:third-party}}.

## Size

Files and lines by top-level library {{status:code-review}}:

| Top-level library | Files | Lines |
|---|---|---|
| Development | 141,928 | about 12.23 million |
| Formalism | 18,254 | about 3.20 million |
| GroundTheory | 8,507 | about 1.12 million |
| ReciprocityTheory | 3,845 | |
| CompanionTheory | 2,027 | |
| PositivityTheory | 449 | |
| Lemmata | 167 | |
| BuildAid | 5 | |
| Supplements | 3 | |
| `Main.lean`, `Statements.lean` | 2 | |
| Total | 175,187 | 17,374,215 |

The static import closure of `Main` covers all 175,187 modules. This is a closure at the level of files; the actual cone of dependencies between definitions is smaller, and how much smaller is an open question ([open questions](#/open-questions)) {{status:code-review}}.

## Code that runs at build time

All metaprogramming code has been read {{status:code-review}}:

- `BuildAid/D1–D5`: `run_cmd Lean.modifyEnv … nameDenyListExt.addEntry …`, which only adds namespaces to the deny list for library suggestions and does not affect theorems.
- `Formalism/HermitianCurvature/…/CutCptCopy.lean`: the command `cpt_copy_thms` uses `addDecl` to copy a batch of definitions and theorems under new names (substituting constant names in them); it is invoked once, in `CutMainCpt.lean`, and `addDecl` hands the declarations to the kernel.
- `Formalism/LocalToGlobal/NumberFieldFamilies/OwnStruct.lean`: the tactic `kcopy` reassembles proof terms field by field; `#kcopy_probe` only prints information.
- `Formalism/LocalToGlobal/IndefiniteReal/HeckeNonvanishing/Imports.lean`: the tactic `kexactB` assigns the elaborated term to the goal directly, skipping the elaborator's type check; it is used through small macros such as `kc%` and `kd%` in 67 files.
- 30 uses of `run_tac Lean.Elab.Tactic.liftMetaTactic (… revertAll …)` and 2 `run_tac do` blocks, 32 in all; one of the two assigns a hypothesis to the goal directly.
- One `@[positivity]` extension.

For proofs through `kexactB` or a direct assignment, the elaborator does not check, and the kernel is the only check; none of the above switches the kernel check off or bypasses it {{status:code-review}}. The community's review notes record the same findings {{status:code-review}}.

## Options that affect elaboration only

`allowUnsafeReducibility` (37 places), `hygiene false` (31) and `quotPrecheck false` (7) affect elaboration only, not the kernel {{status:code-review}}.

## Sources

- The archive: `lakefile.toml`, `lean-toolchain`, `lake-manifest.json`; the metaprogramming files `src/BuildAid/`, `src/Formalism/HermitianCurvature/…/CutCptCopy.lean`, `src/Formalism/LocalToGlobal/NumberFieldFamilies/OwnStruct.lean`, `src/Formalism/LocalToGlobal/IndefiniteReal/HeckeNonvanishing/Imports.lean`.
- The verification notes of the community repository: `verification/NOTES.md` in <https://github.com/leanprover-community/riemann-hypothesis>.
- The MIT verification record (<https://math.mit.edu/~drew/grh/>), its state of 2026-11-22 04:35 UTC: the comparison of Mathlib's `.olean` files with the official cache.
- Toolchain `leanprover/lean4:v4.33.1`; Mathlib commit `0df444a360eaa60ab8c11dca51a86af692955474` (tag v4.33.1); transitive dependencies plausible `b7eb3304`, LeanSearchClient `5f4d51b8`, import-graph `16f02aa7`, ProofWidgets4 `4be2e3d5`, aesop `3448c0bc`, quote4 `92c15be1`, batteries `4488d40d`, lean4-cli `6130a478`.
