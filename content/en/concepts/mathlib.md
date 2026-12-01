## Content

Mathlib is the unified mathematical library maintained by the Lean community: one repository with one set of conventions for names and organisation, covering algebra, analysis, topology, measure theory, number theory, geometry and more. It was first written for Lean 3 and was ported to Lean 4 as a whole in 2023.

The source is organised by field: `Mathlib/Algebra`, `Mathlib/Analysis`, `Mathlib/NumberTheory`, `Mathlib/Topology`, `Mathlib/MeasureTheory` and so on. Generality comes from type classes: a theorem about "group actions" or "normed fields" holds for all instances at once, so \(\mathbb R\), \(\mathbb C\) and the \(p\)-adic numbers share one set of lemmas. The file `Mathlib.lean` imports every module.

Every change is submitted as a pull request, reviewed by reviewers and maintainers, and must pass continuous integration: the whole library is rebuilt and passes a series of linters (checks of names, documentation, style and suspicious constructions). A precompiled `.olean` cache is maintained officially, and `lake exe cache get` downloads it, so users need not compile every file. Mathlib has no releases in the usual sense; each commit matches one fixed Lean toolchain, and a citation of Mathlib must say which commit.

The parts relevant to this book are in `Mathlib/NumberTheory/LSeries/`: the zeta function ([[mathlib-riemann-zeta]]), Dirichlet \(L\)-functions ([[mathlib-dirichlet-l-function]]), the functional equation and non-vanishing on \(\operatorname{Re}s\ge1\) ([[mathlib-dirichlet-continuation]]), the definition of `RiemannHypothesis` ([[final-statement-rh]]); and in `Mathlib/NumberTheory/DirichletCharacter/`: Dirichlet characters, conductors and primitivity ([[dirichlet-character]]).

Mathlib is the public vocabulary of statements. What a formal statement means depends on the definitions it uses; if they all lie in a public, widely used, reviewed library, a reader need only understand those few definitions, not the whole formalisation. A formalisation can only add definitions on top of Mathlib; it cannot change the constants already in Mathlib ([[lean-kernel]]). Review looks at correctness and style, but Mathlib's functions take conventional values where they are undefined ([[mathlib-junk-values]]), and these conventions must still be known when reading statements.

## Example

Mathlib has a definition of the Riemann Hypothesis, `RiemannHypothesis`, but none of the Generalized Riemann Hypothesis for Dirichlet \(L\)-functions. The formalisation explained here writes (S2)–(S4) in its own `Statements.lean`, using Mathlib's `DirichletCharacter.LFunction` ([[main-file]]). Another, independently maintained library of conjecture statements has a GRH statement, two lines on top of Mathlib; the community proved it equivalent to (S4) ([[community-checks]]).

Mathlib lacks many more known results. The background library `src/Lib` of the code explained here has 495 files and about 177,000 lines of code, holding results classed as known in the literature that Mathlib lacks, often only in a weak form that suffices ([[library-conventions]]).

## Role in this problem

`Statements.lean` imports only Mathlib, and its four definitions use only Mathlib's constants; `grh/lakefile.toml` pins Mathlib to one commit of the official repository ([[toolchain-mathlib-pin]]). The statement-comparison tool can only guarantee that the solution proves the statements of the challenge file; it cannot detect a modified Mathlib. So knowing which official commit is used is a precondition for reading the final statements.

## Sources

- The mathlib Community 2020 (The Lean Mathematical Library, CPP 2020): the design and organisation of Mathlib.
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`RiemannHypothesis`), `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean`, `Mathlib/NumberTheory/DirichletCharacter/Basic.lean`.
- Lean, at commit `72fead10`: `Statements.lean`, `grh/lakefile.toml`; `grh/INDEX.md` (files and lines of `Lib`).
- Discussion: zm-loeffler-grh-statement (Mathlib has RH but not GRH; a GRH statement takes two lines on top of Mathlib); repo-formal-conjectures-grh.
