## Content

The machine checks of this development work at two levels: proof checking (does the kernel accept every declaration) and statement comparison (is what was proved exactly the statement written in a trusted file). Both have been done by others; we have reproduced neither. This page is about one special kind of check, statement comparison with a correctness theorem, and about the doubts raised over whether the various checks are really independent. The results checker by checker are in [[independent-checker-results]].

### Statement comparison with a correctness theorem

con-leche is a type checker for Lean written in Lean, with a correctness theorem about itself: the declarations it accepts have a model in a set-theoretic semantics, that is, they are consistent relative to set theory. Its `--compare` mode reads the exports of a trusted challenge and of a solution and does the same job as the [[comparator-tool]]. The difference is where the guarantee comes from. The comparator is an unverified program that compares statements syntactically and hands the proofs to the Lean kernel; con-leche's `--compare` is itself verified code, and its correctness theorem asserts: when the comparison passes, the statements of the trusted challenge have proofs, and nothing in the solution can change how those statements are interpreted. This is why it is often called a “verified comparator”.

The guarantee still has premises. It is relative to a variant of set theory; it depends on the Lean compiler and runtime that run con-leche; whoever distrusts these can use con-ron, the Rust version obtained by translating con-leche, which depends instead on the translation and the Rust compiler. Another checker, con-agua, has a correctness proof at the level of machine code, but because of a limit on its internal identifiers it could check only a reduced export. An article on reliability also notes that, as of October 2026, there was no public relative consistency proof covering Lean's full type theory.

For this development, according to the verification record we cite, the `--compare` of both con-leche and con-ron has passed, all five final theorems being established by the solution; a separate single report says that `con-leche --compare` also passed with an independently written RH and GRH statement as the challenge {{status:third-party}}.

### Doubts about independence

In the discussion a “monoculture” concern was raised: the same AI model took part in writing kernel patches, checkers and verification pages, and wrote the proof itself; are the checks then really independent?

The replies in the discussion made three points. First, the code of the con checkers is under ten thousand lines, and their correctness proofs are standard programming-language theory that a graduate student can read or reproduce. Second, several of the kernels involved were written by people unconnected with the development. Third, the kernels share one type-checking algorithm and some low-level components (system libraries, the export tool), but a single correct kernel suffices to reject a proof that exploits a kernel bug, and some of the kernels have correctness proofs; in addition, one check bypassed the export tool, reading the declarations directly from the compiled files, and also reported acceptance. Some participants still considered “AI-written code checking AI-written code” a reason for residual doubt.

This book does not adjudicate between these positions. For the status labels the conclusion is the same: these are machine checks reported by others, labelled “third-party”; the more numerous and independent they are, the stronger the evidence on the axis of machine checking, but they do not answer whether anyone has understood the mathematics ([[three-state-summary]]).

## Evidence and scope

The table lists what each kind of check has to trust, according to the checkers' documentation and the discussion records.

| Check | Must trust |
|---|---|
| the comparator's statement comparison | the comparator program, lean4export, the landrun sandbox, the Lean kernel |
| per-module replay by the official kernel | Lean's C++ kernel and the reading of the compiled files |
| nanoda on the full export | nanoda's Rust implementation and the Rust compiler; the export tool |
| con-leche and `--compare` | a variant of set theory; the Lean compiler and runtime; the export tool |
| con-ron and `--compare` | a variant of set theory; the translation from Lean to Rust and the Rust compiler; the export tool |
| con-agua | a proof at the level of machine code; only a reduced export was checked |

None of these checks needs to assume that the development's code is benign: the checkers recheck the proofs from scratch. But whether the statements checked are the statements of the trusted file is answered only by the rows with a comparison, and those all require that the environment on the challenge side was never touched by untrusted code.

## Role in this problem

These checks make up most of what the label “third-party machine check” stands for: they are why the final statements hold as Lean theorems ([third-party checks](#/third-party), [the state of verification](#/verification-status)). They answer the third and fourth of the four questions for testing a formal proof ([[buzzard-four-questions]]); the joint statement describes con-leche's guarantee more strongly than the checker's author does, see [[joint-statement]].

## Sources

- con-leche and `--compare`: repo-con-leche; zm-breitner-compare-meaning (2026-11-21 10:31 UTC, what the comparison guarantees); zm-breitner-guarantees (2026-11-20 20:50 UTC, the guarantee depends on a variant of set theory, the compiler and the runtime; con-ron as the alternative); blog-demoura-verified-kernels (2026-10-15).
- Results: the MIT verification record (verify-mit-sutherland): the `--compare` of con-leche and con-ron; verify-sbp-con-ron (con-ron, con-agua); verify-tezewski-checkers; repo-community-pr88 (comparison against an independent statement, a single report); zm-tezewski-no-exporter (the recheck bypassing the export tool).
- The state of consistency proofs: blog-hales-lean-reliability (2026-10-09).
- The “monoculture” concern: forum-hn-mit (2026-11-21); forum-tao-comments. Replies: zt-breitner-checkers (2026-11-22 13:51 UTC); the discussion of kernel authors and shared components in the Lean Zulip thread “RH: why can I trust Lean?” (2026-11-22).
- Compiled in: this project's independent research report (2026-11-22, unpublished), sections 3–4.
