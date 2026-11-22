## Content

**What it is.** Mathlib is the unified mathematics library maintained by the Lean community: one repository with one set of naming and organisation conventions, covering algebra, analysis, topology, measure theory, number theory, geometry and more. It was first written for Lean 3 and ported as a whole to Lean 4 in 2023.

**Organisation.** The sources are arranged in directories by area: `Mathlib/Algebra`, `Mathlib/Analysis`, `Mathlib/NumberTheory`, `Mathlib/Topology`, `Mathlib/MeasureTheory` and so on. Generality comes from type classes: a theorem about “group actions” or “normed fields” holds for all instances at once, so \(\mathbb R\), \(\mathbb C\) and the \(p\)-adic numbers share the same lemmas. The file `Mathlib.lean` imports all modules.

**Review and continuous integration.** Every change is submitted as a pull request, reviewed by reviewers and maintainers, and must pass continuous integration: a rebuild of the whole library and a series of linters (checks of naming, documentation, style and suspicious constructions). An official cache of precompiled `.olean` files is maintained; `lake exe cache get` downloads it, so users need not compile all files themselves.

**Versions.** Mathlib has no releases in the traditional sense; each commit belongs to a fixed Lean toolchain, and there are tags named after Lean versions. This site and the archive both use the commit of tag v4.33.1 (the commit is in the sources).

**The parts relevant to this book.** `Mathlib/NumberTheory/LSeries/`: the zeta function ([[mathlib-riemann-zeta]]), Dirichlet \(L\)-functions ([[mathlib-dirichlet-l-function]]), functional equations, non-vanishing on \(\operatorname{Re}s\ge1\) ([[mathlib-dirichlet-continuation]]), the definition `RiemannHypothesis` ([[mathlib-riemann-hypothesis]]); `Mathlib/NumberTheory/DirichletCharacter/`: Dirichlet characters, conductors and primitivity ([[dirichlet-character]]); `Mathlib/Analysis/Analytic/` and `Mathlib/Analysis/Complex/`: the identity theorem and the Cauchy estimates ([[identity-theorem-isolated-zeros]], [[cauchy-estimates]]).

## Intuition

Mathlib is the public vocabulary of the statements. The meaning of a formal statement depends on the definitions it uses; if those definitions are in a public, widely used and reviewed library, a reviewer only needs to understand these few definitions instead of reading a 17-million-line development. So “the final statements use only Mathlib's definitions” is the key to reviewability: a development can only **add** definitions on top of Mathlib and cannot change Mathlib's existing constants ([[lean-kernel]]).

## Examples

**Size.** In the checkout pinned here, the directory `Mathlib/` contains 8,311 `.lean` files and the build directory 8,322 `.olean` files; `import Mathlib`, together with Lean's core library and Mathlib's dependencies, reads 10,499 modules with 771,150 constants ([[olean-environment-imports]]).

**This site's dependency declaration.** This repository's `lean/lakefile.toml` names `name = "mathlib"`, the official repository and a `rev` in a `require` block, and `lean/lake-manifest.json` records the resolved commit together with the commits of the transitive dependencies plausible, LeanSearchClient, import-graph and others.

**What Mathlib has and does not have.** It has the definition `RiemannHypothesis` but no definition of the Generalized Riemann Hypothesis for Dirichlet \(L\)-functions; the development writes (S2)–(S4) in its own `Statements.lean` with Mathlib's `DirichletCharacter.LFunction` ([[grh-dirichlet]], [[statements-file]]) {{status:code-review}}. An independently written library of conjecture statements contains another statement of GRH ([[formal-conjectures-statements]]). This site did not find Perron's formula or Landau's theorem on non-negative coefficients in the pinned version ([[perron-formula]], [[landau-nonnegative-coefficients]]).

## Role in this problem

- **The same commit.** The Mathlib pinned by the archive is the commit of tag v4.33.1 of the official repository, and the transitive dependencies all point to official repositories ([[toolchain-mathlib-pin]], [build configuration](#/build-config)) {{status:code-review}}; this site's `lean/` uses the same commit {{status:code-review}}. The MIT record reports that, comparing Mathlib's `.olean` files with the official cache, \(8{,}322+378\) files are byte-identical {{status:third-party}}.
- **The final statements use only Mathlib.** The five final statements and the four definitions of `Statements.lean` use only Mathlib's constants, and no name is shadowed ([[statement-resolution-check]]) {{status:code-review}}.
- **The endgame proof uses only Mathlib.** This site's `Solution/Endgame.lean` imports only Mathlib and uses ten Mathlib facts ([[standard-facts-m1-m10]]); comparator accepted it ([[our-comparator-endgame]]) {{status:certified}}.
- **The community port.** The port moves to Mathlib v4.36.0, where many names and APIs have changed; the conclusions must be verified again on the new version ([[lean-module-system]]) {{status:third-party}}.

## Common pitfalls

- **“In Mathlib” means “the meaning of every definition has been checked by people”.** Review looks at correctness and style, but by convention Mathlib's functions also take values where they are mathematically undefined ([[mathlib-junk-values]]); reading statements still requires knowing these conventions.
- **The version does not matter.** Names, the hypotheses of lemmas and details of definitions change between versions, for example the interface of infinite sums; a citation of Mathlib must give the commit.
- **Mathlib contains GRH.** It has only the definition of RH for \(\zeta\) ([[mathlib-riemann-hypothesis]]).
- **The statuses “Mathlib” and “classical” are the same.** A result this site marks `mathlib` is formalized in Mathlib; one marked `classical` is a result of the standard literature, not necessarily formalized.

## Sources

- The mathlib Community 2020 (The Lean Mathematical Library, CPP 2020): design and organisation of Mathlib.
- Mathlib: <https://github.com/leanprover-community/mathlib4>, the commit pinned here `0df444a360eaa60ab8c11dca51a86af692955474` (tag v4.33.1).
- This repository: `lean/lakefile.toml`, `lean/lake-manifest.json`; counts and dependency cone `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean` (2026-11-22).
- Archive: `lakefile.toml`, `lake-manifest.json`, `src/Statements.lean`.
- MIT verification record (verify-mit-sutherland): comparison of Mathlib's `.olean` files with the official cache; the community repository's verification notes (repo-community-notes).
- Discussion: zm-loeffler-grh-statement (Mathlib has RH but not GRH); repo-formal-conjectures-grh; repo-community-pr66 (the v4.36 port).
