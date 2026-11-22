# Overview

A Lean 4 development published in November 2026 (175,187 files, about 17.4 million lines, built on Mathlib) claims a formal proof of the Riemann Hypothesis (RH) and of the Generalised Riemann Hypothesis (GRH) for Dirichlet L-functions. Our conclusions are as follows. The statements of the five final theorems use only Mathlib's standard definitions and state RH and Dirichlet GRH faithfully {{code-review}}. Several machine checks reported by a third party have passed, but the official Lean kernel on the full export and the full comparator run were still running when reported, and we have not reproduced these checks of the whole development {{third-party}}. The endgame, which derives the final statements from the single deep statement, passed our own comparator check {{status:endgame}}. The mathematics behind the deep statement has no human-readable proof and nobody has reviewed it {{not-verified}}. So this site does not present the Riemann Hypothesis as a proved theorem. The accurate description is: a Lean development that states RH and Dirichlet GRH faithfully, reported to pass several checkers with some checks still running, and not yet reviewed mathematically.

## The three states at a glance

| Item | Status | Note |
|---|---|---|
| Endgame: half-plane non-vanishing ⇒ RH and the two critical-line statements | {{status:endgame}} | Our comparator run, see [VIII.7](#ch:VIII.7) |
| The five final theorems (deep statement included) hold in the Lean kernel | {{third-party}} | Build, `#print axioms`, per-module replay and several independent checkers passed; the official kernel on the full export and the full comparator run still running; not reproduced here |
| The final statements are faithful to the standard RH and Dirichlet GRH | {{code-review}} | Only Mathlib definitions; no swapped definitions, extra hypotheses or kernel bypasses, see [I.1](#ch:I.1) |
| Machine comparison of the statements | {{third-party}} | `--compare` of two independent checkers accepts |
| Top-level reductions (endgame, windowed Landau criterion, character averaging) | {{paper}} | Traced completely in the reconstruction written from the code |
| The mathematics of the load-bearing points (A)–(D) | {{not-verified}} | Traced only at the level of statements, see [Appendix A](#ch:A) |
| The ideas of the announcement (Stepanov determinant, seesaw, Behrend tower, relative trace formula) | {{not-verified}} | Not located in the parts the reconstruction traced |
| GRH for Dedekind ζ, Hecke L-functions and general automorphic L-functions | — | Outside the scope of the statements |

## Labels

Every substantive claim carries one label, taken from the following fixed set.

{{legend}}

For the order of strength of the labels, how sources are cited, and the difference between the "original code" and the "community version", see [0.2 How to read this site](#ch:0.2).

## How the book is organised

- **Orientation**: this page, how to read the site, and the map of the proof ([0.3](#ch:0.3), each block coloured by its status).
- **Part I**: the five final theorems, the endgame, the single deep statement.
- **Parts II to VII**: the argument for the deep statement, in the order of the five-step reduction read off by the reconstruction: analytic reduction, arithmetic engine, families and iterated theta lifts, the Ш window bound, automorphic inputs, the formalised literature.
- **Part VIII**: provenance and versions, build configuration, the scan for risky constructs, the dependency graph, the community clean-up, third-party checks, our comparator check.
- **Appendix**: open questions and sources.

Chapters marked "To be expanded" have, for now, a summary, the planned sections and the code anchors.
