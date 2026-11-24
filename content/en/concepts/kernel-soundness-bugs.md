## Content

The kernel is a program, and programs have bugs. A **soundness bug** is one that makes the kernel accept a proof it should not; the worst case is accepting a proof of `False` that uses no axioms, after which any proposition can be "proved". In the summer of 2026 a bug hunt carried out mainly with AI tools found several such problems in Lean's kernel and runtime, and they were fixed in the following versions; the postmortem treats AI-generated proofs as a potentially malicious source of input.

The position of Lean v4.33.1 (released 2026-08-21), the version pinned by the archive, on this timeline of fixes is as follows.

| Fix | Content | In v4.33.1? |
|---|---|---|
| #14576 | projections applied to the wrong structure, giving a proof of `False` without axioms (fixed in 4.32.2 and 4.33.0) | yes |
| other kernel fixes of 4.33.0 | several soundness fixes | yes |
| #14806, #14807, #14582 | the cache of definitional equality, deciding propositions, non-uniform inductive occurrences | yes (backported in 4.33.1) |
| #14838 | a reference-count overflow that could become a use-after-free in the kernel | yes (backported in 4.33.1) |
| #14833 | requiring GMP 6.3.0 | yes |
| #15241, #15289 | runtime problems that, according to the release notes, could potentially be turned into a proof of `False` in the official kernel with deliberately constructed input (fixed in 4.34.1) | no |
| #15288 | a runtime fix (4.34.1) | no |
| #15100, #15101 | fixes of `leanchecker` | no |
| #16489 | fixed one day after the release of 4.36.0 | no |

The release notes say that kernels not built on the Lean runtime are unaffected by those runtime problems.

## Evidence and scope

The community's verification notes therefore regard a successful build with v4.33.1, that is, v4.33.1's kernel accepting all declarations at compile time, as only limited evidence here; the judging is left to the kernel of v4.36.0 and to independent checkers. This judgment concerns maliciously constructed input; for this archive no checker has reported rejecting its proof. The book also used the v4.33.1 toolchain when certifying the endgame, but there the solution is a file of about 175 lines in the book's repository, whose proofs were adapted from three files of the archive, imports only Mathlib and was read line by line; it is not untrusted input ([[endgame-reduction]]).

## Role in this problem

This history is why independent checkers exist: a bug in one implementation, for example in the reference counting of the C++ runtime or in the big-integer library, does not reappear as such in the implementations written in Rust (nanoda, con-ron) or in the one with a correctness proof down to machine code (con-agua); the checkers written in Lean (lean4lean, con-leche) run on the Lean runtime, so runtime bugs can still reach them ([[independent-checkers]]). It also shows that the trusted computing base has to be re-examined with each version: the same proof gives evidence of different strength under different versions of the kernel ([[toolchain-mathlib-pin]]). The official kernel's check of the complete export and the full `lake comparator` run both use v4.36.0, and both are still running ([[official-kernel-pending]]).

## Sources

- blog-demoura-postmortem (2026-08-24; the kernel and runtime bugs of summer 2026 and their fixes; AI-generated proofs treated as a potentially malicious source).
- repo-community-notes, section "Lean version" (the fixes included in and excluded from v4.33.1 with their numbers; "limited evidence"); Lean's release notes and issue tracker, as cited there.
- blog-demoura-verified-kernels (checking with several kernels).
