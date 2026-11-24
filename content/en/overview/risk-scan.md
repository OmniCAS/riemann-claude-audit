A regular-expression search over all 175,187 files of the library, comments included {{status:code-review}}:

| Construct | Files hit |
|---|---|
| `sorry`, `admit` | 0 |
| `axiom` | 0 |
| `native_decide`, `ofReduceBool`, `ofReduceNat` | 0 |
| `implemented_by`, `@[extern]`, `@[csimp]` | 0 |
| `unsafe`, `opaque` | 0 |
| `#eval`, `#exit`, `initialize` | 0 |
| `debug.skipKernelTC` and any `debug.` option | 0 |
| `syntax`, top-level `notation` | 0 |
| `partial def` | 2 (both in the metaprogramming files) |
| `run_cmd`, `run_tac` | 37 uses in 21 files: `run_tac` 32, `run_cmd` 5 (see [build configuration and metaprogramming](#/build-config)) |
| `import Lean…` | 7 (BuildAid 5, metaprogramming 2) |
| `addDecl`, `modifyEnv` | 6 places, in BuildAid and `CutCptCopy` |

## Reading the table

- There is no `sorry`, no `axiom`, no `native_decide`, nor any keyword by which a development can leave a proof unfinished, postulate a new axiom, replace a proof by unverified computation or switch off the kernel's type checking {{status:code-review}}.
- Every metaprogramming hit was read in [build configuration and metaprogramming](#/build-config): these change elaboration or copy declarations, but the final proof terms all go to the kernel {{status:code-review}}.
- A regular-expression scan can only rule out the presence of these constructs; it does not replace a build and a kernel check {{status:code-review}}.

## Consistent with the axiom output

The `#print axioms` output in the MIT record agrees: the five final theorems depend only on `propext`, `Classical.choice` and `Quot.sound`, and all 15 axioms of the whole environment come from Lean's core library `Init` {{status:third-party}}.

## Trivial propositions

The source has 12 definitions of the form "`Prop := True`" or beginning with `True ∧`, placeholders of the kind also pointed out in the community discussion and by a reader's guide ([Part X, the formalised literature](#/book/part-literature)); they do not affect correctness in the sense of the kernel, only the meaning of intermediate names {{status:code-review}}.

## Sources

- The archive: all 175,187 `.lean` files, our regular-expression scan (2026-11-22).
- The MIT verification record (<https://math.mit.edu/~drew/grh/>), its state of 2026-11-22 04:35 UTC: `#print axioms` of the five theorems and the axioms of the whole environment.
- Trivial placeholders and intermediate statements that mean less than their names: community repository issue #39 (<https://github.com/leanprover-community/riemann-hypothesis/issues/39>); M. Jaswal, *The Riemann hypothesis for Dirichlet L-functions [after Levent Alpöge]*, <https://doi.org/10.5281/zenodo.24410057>; `def anyGeometry : GeoP := fun _ _ _ => True` is at line 19 of `src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/OverIx.lean` in the archive (we confirmed it exists in the source; whether it is in the final dependency cone was not checked).
