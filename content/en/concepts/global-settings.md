## Content

Lean's options and attributes can be set for one declaration, one section or one file, or for all files at once in the build configuration. Almost all of them change only the resources or the behaviour of the elaborator, not the rules of the kernel ([[lean-4]], [[lean-kernel]]). By effect they fall into three kinds.

1. Resource limits. `maxHeartbeats` bounds the work the elaborator may spend on one declaration (default \(200{,}000\)), `synthInstance.maxHeartbeats` bounds instance search, `maxSynthPendingDepth` bounds the nesting of pending problems in instance search, and the command-line argument `--tstack` sets the thread stack size. Raising them only lets the elaborator search longer for a proof term; the term found is still handed to the kernel.
2. The behaviour of elaboration. `autoImplicit` decides whether undeclared variables become implicit arguments automatically; the `simp` set, the priorities of instances and reducibility (`seal`, `irreducible`) decide how automation looks for proofs. They can make elaboration fail or find another term, but the term must still pass the kernel.
3. Options that affect only display. Options beginning with `pp.` change only printing.

The exception is `debug.skipKernelTC`: it makes the kernel skip type checking, and it is an option that lets unchecked declarations into the environment ([[print-axioms]]).

### The global settings of the code explained here

`grh/lakefile.toml` sets for all files: no automatic implicit arguments (`autoImplicit` and `relaxedAutoImplicit` both `false`); `maxSynthPendingDepth = 3`; `maxHeartbeats = 4000000`, twenty times the default; one printing option, `pp.unicode.fun`; and `--tstack=400000`.

Besides, `Lib/Speed.lean`, imported through `Lib/Base.lean` by the other files of the library and the argument, makes three settings:

| Setting | Effect on what you read |
|---|---|
| a changed `simp` set | a list of Mathlib lemmas is tagged `simp` in both directions, which removes them from the default `simp` set of every importing file; a proof that needs one names it |
| `IsVoid` | `simp` rewrites `IsEmpty α` to this synonym and stops there, without trying to prove it |
| instance priorities | a list of Mathlib instances gets priority \(20\) and is tried late; a second, short list is in `Lib/General/NumberTheory/CoefficientRings.lean` |

They add no axiom. The head of the file says that no proof relies on them: with the file emptied, the other files still compile, more slowly; the reading guide says that this was checked, with the file emptied, on Lean v4.33.1. Apart from these, five Mathlib lemmas get the tag `fun_prop` where they are first needed, and some definitions are marked irreducible; the other settings end with their declaration, section or file: `seal … in`, `open scoped Classical in`, `set_option`, a few `attribute [-simp]`, `attribute [-instance]` and `attribute [local simp]` lines, and `attribute [local instance low] Fintype.ofFinite` in files that sum over finite types.

## Example

What an option can change is whether a proof is found, not what counts as a proof. Lower `maxHeartbeats`, and a proof that compiled may time out and fail; raise it, and the proof is checked by the kernel as before. Likewise, restoring the instance priorities of `Lib/Speed.lean` may make instance search go further and slower, but a term it finds with the right type is a proof of the same proposition and, by proof irrelevance, no different from the original one ([[propositions-as-types]]).

Global settings may affect which instance a statement inside the formalisation picks up, and so how a reader reads that intermediate statement; they cannot affect the five final theorems, because those five types are constants of Mathlib and of `Statements.lean`, and `Statements.lean` imports only Mathlib, not these settings ([[main-file]]).

## Role in this problem

To read the intermediate statements of `grh/src` one needs the three settings of the table and the local settings of each file: they decide what `simp` does and which instance is chosen. To review the final statements one need only confirm that they do not touch the kernel and do not enter the imports of `Statements.lean` ([[statement-faithfulness]]). The other conventions of reading are in [[reading-conventions]].

## Sources

- *The Lean Language Reference*: `set_option`, `maxHeartbeats`, the options of instance search, `autoImplicit`, reducibility, the `simp` attribute, `pp.` options and `debug.skipKernelTC`.
- Lean, at commit `72fead10`: `grh/lakefile.toml`; `Lib/Speed.lean` (the three settings and the head of the file); `Lib/Base.lean`; `Lib/General/NumberTheory/CoefficientRings.lean`; `grh/GUIDE.md` §5; `grh/README.md` (section "Layout").
- Liu, *The Rhythm of Primes*, Appendix C (page 484).
