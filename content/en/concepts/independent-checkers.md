## Content

An **independent checker** is a program that re-implements the typing rules of Lean's kernel: it reads a batch of declarations and checks one by one that each proof term has its claimed type, without going through the kernel shipped with Lean ([[lean-kernel]]). If several mutually independent implementations accept the same object, a false proof can pass only if they all fail at the same place. There are two kinds of input: replaying the compiled products module by module, checking the declarations each module adds given its imports; or having an export tool write the whole environment into one text file and checking all its declarations from scratch ([[lean4export]]). The first two rows of the table are not independent checkers but two uses of Lean's own kernel outside the build, listed for comparison.

| Checker | Implementation | Input | What else must be trusted |
|---|---|---|---|
| leanchecker | the C++ kernel shipped with Lean | compiled products | the same code as Lean itself |
| paranoid kernel | another build of the same kernel, with big integers not by GMP | export | as above, but not GMP |
| lean4lean | a kernel written in Lean | compiled products | Lean's compiler and runtime |
| nanoda | Rust, an independent design | export | the Rust compiler |
| con-leche | written in Lean, with a consistency proof relative to set theory | export | Lean's compiler and runtime |
| con-ron | Rust, translated from con-leche | export | the Rust compiler and the translation |
| con-agua | a correctness proof down to machine code | export (with a size limit) | the processor's specification |

### The trusted computing base

What one must trust in order to believe a machine proof is called its **trusted computing base**. For the five final theorems it consists of: the implementation of the kernel; the axioms used; the definitions used by the final statements, that is, Mathlib's definitions and the challenge file; the environment of build and export, that is, that the object checked really comes from this source and that the challenge has not been tampered with; and compilers, runtimes and hardware. Each check reduces part of it: several independent checkers reduce the first item to "at least one implementation is right"; the axiom check deals with the second ([[print-axioms]]); reading Mathlib's definitions and statement comparison deal with the third ([[statement-faithfulness]]); isolated builds, a challenge generated from a clean copy and byte-identical exports deal with the fourth ([[third-party-build]]); checkers with formal proofs deal partly with the last. What remains is the typing rules that all implementations follow: at the level of the rules they are not independent, and the consistency of the rules is another question ([[universes-zfc-strength]]).

### Paranoid mode

The `--paranoid` mode of the comparator calls further checkers besides Lean's kernel; in `lake comparator` of v4.36.0 there are five: the paranoid kernel, nanoda, con-leche, con-ron and lean4lean, and a non-zero exit of any of them counts as a rejection. It answers the last of the four methodological questions: whether the proof exploits a bug of the official kernel ([[comparator-tool]]). For this archive, three of them cannot run for reasons unrelated to the proof: the con-leche and con-ron released with v4.36.0 do not support a reflexive mutual inductive type, and the lean4lean of v4.36 cannot read exports made by v4.33.1 because a definition of the core library changed; so the community's configuration names only the paranoid kernel and nanoda ([[independent-checker-results]]). It was pointed out in the discussion that the checks done separately already go beyond what paranoid mode can do ([[official-kernel-pending]]).

## Example

The community made a trial run of the checkers on a small example of the size of Mathlib: the solution proves only four small statements, and its export has 54,461 declarations and 371 MB.

| Checker (Lean v4.36.0) | Verdict | Time | Peak memory |
|---|---|---|---|
| Lean kernel | accepts | 70 s | 0.75 GB |
| paranoid kernel | accepts | 81 s | 0.78 GB |
| nanoda | accepts | 14 s | 0.41 GB |
| con-leche | accepts | 15 s | 1.05 GB |
| con-ron | accepts | 27 s | 1.47 GB |
| lean4lean | rejects: a constant of the core library not found | 11 s | 0.68 GB |

The last row is a version mismatch, not a wrong proof. On another small project, a wrong statement, a `sorry` and an extra axiom were each rejected before any kernel ran, and a proof swapped inside the export was rejected by every kernel.

## Role in this problem

For this archive, besides the official kernel, two independent designs, nanoda and con-leche, accepted the complete export, con-leche with a consistency proof relative to set theory; con-ron is a translation of con-leche, con-agua has a proof down to machine code but checked only the reduced export, and lean4lean replayed the compiled files module by module ([[independent-checker-results]]). This makes the risk of an exploited bug in a kernel implementation very small; it does not touch the faithfulness of the statements, nor the choice of axioms. Some in the discussion objected that part of these checkers was also written with AI assistance; the answer was that their code is under ten thousand lines and rests on standard programming-language theory, so it can be understood and reproduced independently.

## Sources

- Checkers: repo-con-leche (con-leche, `--compare`, con-ron, con-agua); blog-demoura-verified-kernels (Lean's multi-kernel check; con-leche's consistency is relative to set theory, and the compiler and runtime still have to be trusted).
- Paranoid mode, the choice of checkers and the trial runs: repo-community-notes, sections "Smoke test" and "Checkers".
- The four methodological questions: blog-xena-checked-in-lean. Discussion: a message in zulip-main at 2026-11-21 09:12 UTC (paranoid adds only the official kernel without GMP); zm-breitner-best-abilities; zt-breitner-checkers (the size and reproducibility of the checkers); zulip-trust (shared algorithms and dependencies; one correct kernel suffices).
- de Moura–Ullrich 2021; Carneiro 2019 (*The Type Theory of Lean*).
