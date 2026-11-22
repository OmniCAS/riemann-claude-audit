# Scan for risky constructs

A regular-expression search over all 175,187 files of the library, comments included {{code-review}}:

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
| `run_cmd`, `run_tac` | 21 (see [VIII.2](#ch:VIII.2)) |
| `import Lean…` | 7 (BuildAid 5, metaprogramming 2) |
| `addDecl`, `modifyEnv` | 6 places, in BuildAid and `CutCptCopy` |

## Reading the table

- There is no `sorry`, no `axiom`, no `native_decide`, nor any keyword by which a development can leave a proof unfinished, postulate a new axiom, replace a proof by unverified computation or switch off the kernel's type checking {{code-review}}.
- Every metaprogramming hit was read in [VIII.2](#ch:VIII.2): these change elaboration or copy declarations, but the final proof terms all go to the kernel {{code-review}}.
- A regular-expression scan can only rule out the presence of these constructs; it does not replace a build and a kernel check {{code-review}}.

## Consistent with the axiom output

The `#print axioms` output in the MIT record agrees: the five final theorems depend only on `propext`, `Classical.choice` and `Quot.sound`, and all 15 axioms of the whole environment come from Lean's core library `Init` {{third-party}}.

## Trivial propositions

The source has 12 definitions of the form "`Prop := True`" or beginning with `True ∧`, matching the placeholders listed by the reconstruction ([VII.3](#ch:VII.3)); they do not affect correctness in the sense of the kernel, only the meaning of intermediate names {{code-review}}.
