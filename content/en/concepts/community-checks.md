## Content

This page lists the machine checks that others have run on this formalisation, as their records state them, without summarising; the book runs no such checks of its own. The checks are of three kinds, and each establishes something different ([[what-a-build-establishes]]):

- **Build and axioms**: every file compiles with the pinned Lean and Mathlib, and `#print axioms` for the five final theorems lists only `propext`, `Classical.choice`, `Quot.sound`. This shows that the kernel accepted every declaration when it was added, and that the proof uses no further axiom ([[print-axioms]]).
- **Kernel replay and independent checkers**: the environment produced by the build is checked again constant by constant by Lean's kernel (`leanchecker`), or exported as text and handed to independently written checkers (nanoda, con-leche, con-ron and others). This moves what must be trusted from this one build to the checker itself ([[lean-kernel]]).
- **Statement comparison**: the five statements are written in a challenge file that imports only Mathlib and `Statements.lean`, and a comparison tool confirms that the solution proves exactly these statements and checks the axioms; the `--paranoid` mode also runs several independent kernels ([[buzzard-four-questions]]). This shows which sentences are proved, not that they are the intended mathematics ([[statement-faithfulness]]).

### The rewriting (its readable edition grh/ is the version this book explains)

| Record | Version | What was done | Result (as the record states it) |
|---|---|---|---|
| The README of the readable edition (the authors' own report) | readable edition | build; `#print axioms`; export of the five theorems with all they depend on, Mathlib included, handed to nanoda, con-leche, con-ron; the comparison tool v4.35.0 run on Linux with a stand-in for its sandbox and an unlimited stack | every file compiles with the pinned Lean and Mathlib, without errors or `sorry`; the five theorems have the stated types (the first is Mathlib's Riemann Hypothesis) and depend only on the three standard axioms; the three independent checkers accept the export; the comparison tool accepts the proofs, with about 64 GB of memory and a few hours. The README gives the command for a per-module kernel replay, but does not say that it was run |
| The README of the compact edition (the authors' own report) | compact edition | build; kernel replay; `#print axioms`; the comparison tool v4.35.0 run on Linux, as above | every file compiles, without errors or `sorry`, and was replayed through the kernel of Lean; the five theorems have the stated types and depend only on the three standard axioms; the comparison tool accepts the proofs, with about 64 GB of memory and a few hours |
| The MIT record | readable edition | build; axioms; per-module replay; several checkers; `comparator --paranoid` | the build takes 32 min 12 s on a 16-core, 128 GB machine, and all 803 modules replay, in 12 min 0 s; the record ends with “All checks have finished”. In `--paranoid`, lean4lean peaks at 332 GB of memory, and for the readable edition this step did not finish on that 128 GB machine |
| The Waterloo record of the compact edition (26 November) | compact edition | build of all 794 modules; `#print axioms` for the five theorems; per-module replay through Lean's kernel (`leanchecker`); `lake comparator --paranoid` with six kernels (Lean's default and paranoid kernels, lean4lean, nanoda, con-leche, con-ron), run without the comparison tool's sandbox because the cluster does not allow it | all 794 modules compile; the five theorems depend only on `propext`, `Classical.choice`, `Quot.sound`; 794 of 794 modules accepted on replay; the comparison reports “Your solution is okay!” |
| Appendix E of the main text (the text's author's own report) | readable edition | rebuilt on 2026-11-26 with Lean 4.35.0 and the pinned Mathlib; `#print axioms`; `leanchecker --fresh Main` | all 9,852 build jobs succeed, in 2 h 37 min; the five theorems depend only on the three standard axioms; the replay takes 53 minutes and exits with status 0; the dependency cone of the five theorems has 49,822 declarations, 9,621 of them under `New` |
| Version 1.5.7 of the outline read first (the author's own report) | a variant of both editions | rebuilt with 1680 in place of 18480 throughout and the small-prime bound \(p\ge13\) replaced by \(p\ge11\) | both editions compile and depend only on the three standard axioms |

The first, third and fifth rows check the pinned readable edition itself; the second and fourth rows check the compact edition at the same commit, which is not the code this book explains (the Waterloo run also lacks the sandbox guarantee against the project's own build code); the index page of the Waterloo records adds that the MIT record ran `lake comparator --paranoid` on the compact edition with the sandbox, and that it passed on two machines; the last row checks a variant with one constant changed, and shows that the factor 11 of 18480 is unnecessary; it is not a check of the pinned code.

### The original archive (not the version this book explains)

From 20 to 22 November 2026 the community ran many checks on the original archive (about 17.37 million lines, 175,187 files, Lean and Mathlib v4.33.1); the table lists some that have records.

| Record | What was done | Result (as the record states it) |
|---|---|---|
| The MIT record (20–22 November) | compilation, axioms, per-module replay, several independent checkers, two kinds of `--compare` | all passed; at 16:20 UTC on 22 November the official kernel's check of the full export and the complete run of the comparison tool were still running |
| The Waterloo record | compilation, axioms, per-module replay of 175,187 modules with `replayFromImports`, nanoda | all without error; the dependency closure of `riemannHypothesis` has 1,478,198 declarations |
| A summary of checkers (Zulip) | con-leche `--compare`, con-leche, con-agua, Pestka, nanoclo and tenet on the MIT export | all accept |
| A con-ron check | an overnight run of con-ron compiled from source | passes (with a raised stack size) |
| Two independent rebuilds | build from scratch and export | one export is byte for byte the MIT export; the other passes nanoda with 0 errors, its export hash differs from MIT's for an unverified reason, and its build was not sandboxed |
| Community repository, issue #2 | the import cone at source level | every module lies in the import cone of `Main`; no `sorry` and no `axiom` |
| Community repository, issue #34 | a machine proof | `PrimitiveDirichletLZerosOnLine` is equivalent to an independently written GRH statement of another library, with the functional equation supplying the case \(\operatorname{Re}s\le0\); only the three axioms are used |
| Community repository, PR #88 | a comparison with those independent RH and GRH statements as the challenge | one report says that con-leche `--compare` passes for both; the complete comparison tool was not run |
| The joint statement (21 November) | a statement on the community blog | full confidence in the formalisation, about RH only; worded more strongly than the MIT record of the time |

## Evidence and scope

In the first table, the three rows on the readable edition apply to the version this book explains. The second table checks another body of code: the build, replay and checker results of the original archive say nothing about whether any file of the readable edition compiles.

On the side of the statements the situation differs. The four definitions of `Statements.lean` in the readable edition are word for word those of the same names in the original archive, and the five theorems have the same names and types ([[main-file]]). So the reading of the statements, and the equivalence of (S4) with the independent GRH statement in issue #34, concern the same text; only, that equivalence was proved over the Mathlib of v4.33.1, while the readable edition pins another Mathlib commit ([[toolchain-mathlib-pin]]).

The results above are the recorders' own statements; the book has redone none of them, and it labels no page elsewhere with machine checks.

## Role in this problem

This is the only place in the book where machine checks are reported. The status of every other page says only how far the book takes the mathematics ([status labels](#/statuses)). The accurate wording is: this formalisation has passed machine checks run by others; the mathematical argument has no peer-reviewed written proof yet ([[no-human-proof]]).

## Sources

- The READMEs of the two editions: repo-grh-lean, commit `72fead102f663d5c7a407964a13dc0cf9d977207`, `README.md`; the section "Checks" of `grh/README.md` and of `grh-compact/README.md`; the section "Build" of `grh/README.md` gives the replay command `lake env leanchecker <module>`; `grh/Challenge.lean`, `grh/comparator.json`.
- The MIT record: for the rewriting, verify-mit-shortgrh (Andrew Sutherland), <https://math.mit.edu/~drew/shortgrh/>, an address listed in the bibliography of version 1.5.7 of the outline read first; the figures in the table (32 min 12 s, 803/803, 12 min 0 s, 16 cores and 128 GB, “All checks have finished”, 332 GB) are the state read by this project on 2026-11-30. For the original archive, verify-mit-sutherland, <https://math.mit.edu/~drew/grh/>.
- The Waterloo record of the compact edition: verify-rubinstein-compact (Michael Rubinstein), <https://mrubinst.github.io/grh-lean-compact-check/>, last updated 2026-11-26 05:36 UTC, linked from the index page rubinstein-index, <https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/>, which also reports the MIT runs on the compact edition; both pages as read on 2026-11-30.
- The main text: Liu, *The Rhythm of Primes*, §1.4 (page 6) and Appendix E.1–E.5 (pages 490–491); the folder `verification/` of the repository `AlienMuse/the-rhythm-of-primes`.
- The outline read first: Rubinstein, *An outline of the shortened proof*, version 1.5.7 (the paragraph on 1680 in the local source `rh-outline.tex`); the book hosts version 1.5.6 (paper-rubinstein-outline).
- The original archive: verify-mit-sutherland (state of 16:20 UTC, 22 November 2026); the Waterloo record verify-rubinstein and the index page rubinstein-index (Michael Rubinstein, 20–21 November 2026); verify-tezewski-checkers (Szymon Teżewski); verify-sbp-con-ron; verify-dixit-reproduction, verify-arledge-receipts; repo-community-issue2, repo-community-issue34, repo-community-pr88, repo-formal-conjectures-grh; repo-community-notes; blog-lean-joint-statement.
- Tools: repo-con-leche, comparator; blog-demoura-verified-kernels (several independent kernels).
