## Statement

Suppose that the archive builds with its pinned toolchain (Lean and Mathlib v4.33.1), that `#print axioms` for the five final theorems gives only `propext`, `Classical.choice`, `Quot.sound`, and that the library contains no `sorry`, no `axiom` and no construct that bypasses the kernel ([[print-axioms]]).

### What this establishes

1. Provided Lean's kernel is sound, the five final statements have proofs in Lean's type theory with the three [[standard-axioms|standard axioms]], and the proofs carry no additional assumptions: the final theorems have no hypotheses and the development contains no statement used as an axiom. If the check goes through “full export plus independent checker”, what has to be trusted moves from the build environment to the checker itself, and the export file is the certificate.
2. Together with a separate check, that the five statements use only Mathlib's definitions and that no name has been substituted ([[statement-faithfulness]]), they are the standard RH and Dirichlet GRH. The kernel does not do this check; it needs a person reading the definitions, or a statement comparison with the comparator.

### What this does not establish

1. That intermediate statements are what their names say. An intermediate statement named after a classical theorem need not be that theorem: it can be a special case, a weakened form, or even a trivial proposition. The kernel checks the final statements, not the meaning of intermediate names.
2. A proof a human can check. A build produces no readable argument. The archive has 175,187 files and 17,374,215 lines, with no comments and no docstrings; “accepted by a machine” and “understood by someone” are different things.
3. Which parts are necessary. A build treats dead code like any other. The import closure covers every module, while the dependency cone at the level of definitions is much smaller; estimates of the dead code range from about 9% (safe pruning) to about 24% (declarations not used) ([[dependency-cone-data]]) {{status:third-party}}.
4. Which mathematics is new. Whether an intermediate statement is a classical result, a special case of one, or a new theorem, the build does not say; this needs a comparison with the literature statement by statement ([[no-human-proof]]).
5. Whether the strength of the axioms is needed. The build holds in Lean's foundations; that system is stronger than ZFC, and whether the proof really needs larger universes is unsettled in the discussion ([[universes-zfc-strength]]) {{status:unverified}}.

### Why

The kernel is a type checker: given a type (a statement) and a term (a proof), it answers whether the term has that type. It does not read names, and it does not care how long a term is, whether it repeats itself, or whether a person can follow it. So one build plus an axiom check amounts to five certificates about five propositions, and nothing more. Everything else one expects from a proof, such as why it holds, which classical results it uses, or which step is new, lies outside these certificates.

## Examples

The following two lines are an example written for this book, not taken from the archive. They compile, and `#print axioms hasseWeil` depends on no axiom:

```lean
def HasseWeilBound : Prop := True
theorem hasseWeil : HasseWeilBound := trivial
```

The name suggests the Hasse–Weil bound; the content is a trivial proposition. In a large development such a definition can fill the slot of some “literature input”, the build still succeeds and the final statement is still checked by the kernel, but someone reading names is misled.

The archive contains constructions of this kind. At least ten definitions in the source have the content `True` or begin with `True ∧` {{status:code-review}}. For example, line 7 of `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean` is

```lean
abbrev GlobalTheory.Published.UnusedSlot72 : Prop := True
```

It lies in the namespace `GlobalTheory.Published`, so a count by name of “literature theorems cited by the development” includes it, yet its content is `True`. The trivial slots and trivial conjuncts on the route are in [[trivial-literature-slots]]. Another example is the structure of the [[column-chain|chain of lifts]]: its type allows the maps along the chain to be identically zero, and the archive itself constructs such an instance, `chainEx`. None of this affects the correctness of the final theorems in the sense of the kernel; it only shows that intermediate names cannot be read as classical theorems.

Conversely, in `src/Main.lean`, the type of `theorem riemannHypothesis : RiemannHypothesis := rhOfAll` is Mathlib's `RiemannHypothesis`; the build and axiom check reported by others show that this type has a proof term, provided the kernel is sound ([[third-party-build]]).

## Role in this problem

This page decides how the whole book uses the results of machine checks. Machine checking and written proof are reported on two axes ([the statuses and how to read them](#/statuses)). On the machine-checking axis the final statements are third-party checked, because the build and kernel replay of the whole development are reported by others ([Third-party checks](#/third-party)); this book has certified only the endgame. On the written-proof axis a build provides nothing: each intermediate statement is labelled separately, according to whether its mathematics has been reconstructed and how far it has been traced, so a deep statement with machine checks but no written proof is labelled not traced. The group [The formalised classical theorems](#/book/part-literature) compares the development's statements named after literature theorems with their sources one by one, precisely to answer item 1 of “what this does not establish”; the appendix entry [[weakened-elements|weakened, bespoke or degenerate elements]] lists the known cases of names that do not match their content.

## Common pitfalls

- “It compiles, so every lemma is what its name says.” The kernel only guarantees that each declaration's type has a proof, not that the type matches the name.
- “It is machine-checked, so mathematicians have accepted it.” A machine check is not refereeing; there is at present no human-reviewed complete proof.
- “Dead code means something is wrong.” Not necessarily. Generated code contains many unused declarations; they do not affect the final theorems, they only make reading harder.
- “A `True` placeholder means the proof is empty.” As long as a placeholder does not occur in a final statement, it cannot make a false proposition provable; the final statements are still checked by the kernel against Mathlib's definitions.

## Sources

- Archive (alpoge-lean-archive): `src/Main.lean`; `src/Development/AutomorphicArithmetic/ThetaCorrespondence/ThetaPairLifts/LocalTypeDictionary/DiscreteSpectrumResidualClassification.lean` (`GlobalTheory.Published.UnusedSlot72`); `src/Formalism/LocalRingCardinality/RankBoundMonotoneInDimension.lean` (`chainEx`). The count of trivial definitions: this book's regular-expression search of the archive source (2026-11-24).
- This book's audit report (2026-11-22, unpublished) §2 (build configuration and size), §4 (scan for risky constructs).
- MIT verification record (verify-mit-sutherland): build and `#print axioms`; verification notes of the community repository (repo-community-notes): size and metaprogramming.
- Estimates of dead code: about 9% by safe pruning in repo-community-issue3; about 24% of declarations unused in data-shore-dependencies; deduplication at the level of the export in zc-clary-dedup.
- Intermediate statements that do not match their names: repo-community-issue39; the remark of the code map (paper-jaswal-zenodo) on the local parameter map.
- Universes and the strength of the axioms: zm-carneiro-universes, zm-riou-universes, zm-chow-zfc.
- The four questions for checking a formal proof: blog-xena-checked-in-lean.
