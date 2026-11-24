## Content

Lean's options are set with `set_option` in a file or a declaration, or for all files at once in the build configuration ([[lake-build-system]]). Almost all of them change only the resources or the behaviour of the elaborator, not the rules of the kernel ([[elaborator-and-tactics]]). By effect they fall into three kinds:

1. Resource limits. `maxHeartbeats` limits the work the elaborator may spend on one declaration (in thousands of heartbeats, default \(200{,}000\)), `synthInstance.maxHeartbeats` limits instance search (default \(20{,}000\)), `maxRecDepth` limits recursion depth, and `maxSynthPendingDepth` limits the nesting of pending problems in instance search. Raising them only lets the elaborator spend more time finding a proof term; the term it finds still goes to the kernel.
2. Behaviour of elaboration. `autoImplicit` decides whether undeclared variables become implicit arguments automatically; `allowUnsafeReducibility` allows changing the reducibility of declarations in ways normally refused, which affects how the elaborator unfolds definitions, while the kernel may unfold any definition when checking definitional equality; `hygiene false` turns off the hygiene of macros, so names produced by a macro expansion may clash with surrounding names; `quotPrecheck false` stops checking in advance that the identifiers in a syntax quotation are defined. These can make elaboration fail or produce unexpected terms, but the terms still have to pass the kernel.
3. Options that only affect display. Options beginning with `pp.` change only printing; `pp.all`, for instance, prints the fully elaborated term ([[statement-resolution-check]]).

The exception is `debug.skipKernelTC`: it makes the kernel skip type checking, and it is the only option that lets an unchecked declaration into the environment ([[print-axioms]]). The command-line argument `--tstack` only sets the size of the thread stack and has nothing to do with proofs.

## Example

The archive's build configuration sets for all files: automatic implicit arguments off; `maxSynthPendingDepth = 3`; `maxHeartbeats = 4000000`, twenty times the default; the library on local and global fields also sets `synthInstance.maxHeartbeats = 400000`, again twenty times the default; and the command-line argument `--tstack=400000` ([[build-configuration]]).

The source sets 33 different options with `set_option`. The most frequent are resource limits and compatibility switches of elaboration: `maxHeartbeats` about 57,500 times, `autoImplicit` about 11,200 times, `maxSynthPendingDepth` and `synthInstance.maxHeartbeats` about 7,400 times each, `backward.isDefEq.respectTransparency` 1,879 times, the two options controlling the automatic generation of injectivity theorems and size specifications about 180 times each, `smartUnfolding` 3 times, and most of the rest switch off various linters. Three of them are unusual: `allowUnsafeReducibility` 37 times, `hygiene false` 31 times, `quotPrecheck false` 7 times. Any `debug.` option occurs \(0\) times; none of the 33 options touches the rules of the kernel {{status:code-review}}. The three unusual ones are listed with the other risky constructs in the [risky-construct scan](#/risk-scan).

## Role in this problem

An AI-generated development often needs raised resource limits to compile, and often uses unusual elaboration options; none of this weakens correctness in the sense of the kernel. What the review has to confirm is only that nothing touches the kernel itself: no option of the kind of `debug.skipKernelTC`, and no metaprogram turning off the kernel's check ([[metaprogramming-lean]]). On this point the static scan, the per-module replay and the independent checkers agree ([[independent-checker-results]]).

## Sources

- *The Lean Language Reference*: `set_option`, `maxHeartbeats`, the options of instance search, `autoImplicit`, reducibility, hygiene of macros, syntax quotations, the `pp.` options and `debug.skipKernelTC`.
- Archive (alpoge-lean-archive): `lakefile.toml`; the regular-expression scan of the whole library (by the book, 2026-11-22), see the book's review report (unpublished), §§2, 4; the count of all `set_option` uses by option (by the book, 2026-11-24, 33 options).
- repo-community-notes, section "Static scan" (no `debug.*` option and no `skipKernelTC`).
