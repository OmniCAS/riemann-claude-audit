## Content

### Challenge and solution

The comparator's convention splits a check into two files ([[comparator-tool]]). The **challenge** imports only trusted libraries, usually just Mathlib, and states the theorems to be checked, with `sorry` as the proofs; if the statements use custom propositions, the challenge also gives their definitions. The **solution** is the untrusted development, containing theorems of the same names and their proofs. The comparator builds and exports the two separately, checks that the types of these names in the solution are literally those of the challenge, checks that the kernel accepts the solution's proofs, and checks that the axioms used are on the permitted list. So in the whole check only the challenge has to be read by a person: it must be short and use only Mathlib's definitions, so that its reader can confirm that it says the intended mathematics.

### Independently written statement libraries

The challenge is itself written by a person and can be wrong. One remedy is to use as the challenge a statement written independently by someone else. Some projects specialize in writing open conjectures as Lean statements; one of them had written GRH for Dirichlet L-functions about a year before these events. If two statements written by different people, at different times and for different purposes, imply each other, or are both established by the same solution, the chance of a mistake is much smaller. For RH this matters less, since Mathlib has its own definition of RH, reviewed by its maintainers; Mathlib has no definition of GRH, so for GRH it is especially useful.

## Example

The shortest challenge for RH has two lines, and was written on the day of the release:

```lean
import Mathlib
theorem riemannHypothesis : RiemannHypothesis := sorry
```

For GRH there are two comparisons. One is a machine proof that the archive's statement on the critical line for primitive characters is equivalent to the independently written GRH statement. The two differ in scope: the archive's statement concerns zeros with \(0<\operatorname{Re}s<1\), the independent one all non-trivial zeros; the proof supplies the case \(\operatorname{Re}s\le0\) with the functional equation of the completed L-function, and uses only the three standard axioms. The other is a comparator configuration with the independent RH and GRH statements as the challenge; one report says that both are established by the solution, using con-leche's comparison; the full `lake comparator` was not run, and there is only one report.

The book itself uses two challenges: the challenge of the endgame check imports only Mathlib and states four statements with non-vanishing in the half-plane as hypothesis ([[endgame-reduction]]); the challenge prepared for the whole archive copies the archive's four definitions and five statements verbatim ([[full-development-config]]).

## Role in this problem

This is a cross-check of the faithfulness of the statements ([[statement-faithfulness]]). Together with the human reading of the definitions, statement comparison in two implementations, the check of name resolution ([[statement-resolution-check]]) and the corollary without \(\zeta\) ([[robin-corollary]]), it supports the judgment that the five final statements are RH and GRH for Dirichlet L-functions. What has not been done is a formalization of some elementary equivalent form of GRH, which would give GRH a corroboration like the Robin inequality.

## Sources

- Challenge and solution: the documentation of the Lean community's comparator repository (see [[comparator-tool]]); blog-xena-checked-in-lean; zm-floris-challenge (2026-11-20 15:01 UTC, the shortest challenge).
- The independently written statement: repo-formal-conjectures-grh (2025-11).
- Comparisons: repo-community-issue34 (2026-11-21 12:46 UTC, the machine proof of equivalence); repo-community-pr88 (2026-11-22 13:22 UTC, the configuration with independent statements as challenge, and the single report).
- No formalization yet of an elementary form of GRH: a message in zulip-trust at 2026-11-22 15:06 UTC.
- Mathlib's definition of RH and the absence of GRH: zm-loeffler-grh-statement.
