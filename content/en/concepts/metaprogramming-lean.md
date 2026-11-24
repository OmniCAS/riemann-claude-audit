## Content

Lean's elaborator, tactics and commands are written in Lean itself, and users can write programs of the same kind; this is **metaprogramming**. Metaprograms run at build time and act on the state of the elaborator and on the environment. The usual entry points are:

1. macros and notation at the level of syntax (`macro`, `syntax`, `notation`): they rewrite one piece of syntax into another and produce no declarations;
2. custom elaborators and tactics (`elab` and tactic definitions): they produce terms, which still go to the kernel;
3. command and tactic programs run on the spot (`run_cmd`, `run_tac`);
4. initialization code run at import time (`initialize`);
5. the interface of the environment: `addDecl` hands a declaration to the kernel, which adds it to the environment only if it accepts it; `modifyEnv` modifies extensions of the environment, such as the `simp` set or the deny list of library suggestions.

From the point of view of trust, only one kind of metaprogram is dangerous: one that puts constants into the environment around the kernel. Lean's low-level interface in principle allows adding declarations without checking, and the option `debug.skipKernelTC` makes the kernel skip type checking. A second risk concerns the build rather than the proof: metaprograms can read and write files and use the network, so untrusted builds must be isolated ([[third-party-build]]). Macros, tactics and commands that only change extensions produce terms or change how elaboration works, and the terms still have to pass the kernel ([[elaborator-and-tactics]]).

The defence against the first risk is not a scan but re-checking: per-module replay and independent checks of the complete export check every declaration of the environment from scratch, whatever way it was added ([[independent-checkers]]).

## Example

All the metaprograms of the archive that execute code have been read {{status:code-review}}:

| Location | What it does | Effect on the kernel |
|---|---|---|
| `BuildAid/D1` to `D5` | each adds one name to the deny list of library suggestions, with `run_cmd` and `modifyEnv` | none; no theorem involved |
| `CutCptCopy.lean` | a command copies a batch of definitions and theorems under new names with `addDecl`, substituting constant names; called once | every copy is checked by the kernel |
| `OwnStruct.lean` | a tactic rebuilds a proof term field by field and assigns it to the goal; a command that only prints information | the kernel is the only check |
| `HeckeNonvanishing/Imports.lean` | a tactic that assigns the elaborated term to the goal without comparing types, used through a few small macros in 67 files | the kernel is the only check |
| the `run_tac` occurrences | 32: 30 move all hypotheses back into the goal before an `exact`, 2 are short program blocks, one of which assigns a hypothesis to the goal directly | produce terms, checked by the kernel |
| one `@[positivity]` extension | adds a rule to the `positivity` tactic | produces terms, checked by the kernel |

There are also 2 occurrences of `partial def`, both in these metaprogramming files; to the kernel they are constants that cannot be unfolded, and they cannot be used to prove anything about their recursive equations. The whole library has no `syntax` and no top-level `notation`, no `initialize`, no `debug.` option, and no code that reads or writes files, starts processes or reads environment variables. The full counts of risky constructs are in the [risky-construct scan](#/risk-scan).

## Role in this problem

This table shows that no metaprogram of the archive turns off or bypasses the kernel's check; the renamed copies go to the kernel through `addDecl`, and the tactics that do not compare types leave the check to the kernel. The community's verification notes record the same list independently. Precisely because there are tactics that do not compare types, "the kernel accepts" is the only evidence here, which is why third parties re-checked the export with several independently implemented kernels rather than relying on the build alone ([[independent-checker-results]]).

## Sources

- *The Lean Language Reference*: macros, syntax extensions, writing elaborators and tactics, environment extensions and `addDecl`.
- Archive (alpoge-lean-archive): `src/BuildAid/D1.lean` to `D5.lean`; `src/Formalism/HermitianCurvature/HermitianCurvatureProofs/CutCptCopy.lean` (`cpt_copy_thms`, called in `CutMainCpt.lean`); `src/Formalism/LocalToGlobal/NumberFieldFamilies/OwnStruct.lean` (`kcopy`, `#kcopy_probe`); `src/Formalism/LocalToGlobal/IndefiniteReal/HeckeNonvanishing/Imports.lean` (`kexactB`); `…/TotientGaloisClasses/EvalFrameOrd.lean` (the `@[positivity]` extension). The book's review report (2026-11-22, unpublished), §2.
- The community's verification notes: repo-community-notes, section "Static scan" (the list of metaprograms, 67 files); the number of `run_tac` occurrences by the book's count in the archive (32); repo-community-issue2.
