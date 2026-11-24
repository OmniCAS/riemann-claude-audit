## Content

### Name resolution

The same piece of Lean text can refer to different constants depending on its context. There are several ways to make `RiemannHypothesis` in a final statement mean something other than Mathlib's Riemann Hypothesis: declare a constant of the same name in an opened namespace; bring in a constant of the same name from elsewhere with `export`; rewrite the text with `notation`, `macro` or `syntax`; or introduce a local instance that changes the meaning of an operation. Redeclaring an existing name in the root namespace is impossible: the import fails with an error on the duplicate declaration. The name-resolution check rules these possibilities out one by one.

The book read the source in three steps {{status:code-review}}.

1. The file defining the four propositions imports only Mathlib, so its names are resolved in an environment containing only Mathlib. The file stating the five final theorems imports only that file and one collecting module, and has no `open` and no namespace, so a `RiemannHypothesis` written there can only resolve to a constant of the root namespace.
2. A scan of all 175,187 files: no declaration in the root namespace or in the namespace `DirichletCharacter` has the name `RiemannHypothesis`, `riemannZeta`, `DirichletCharacter`, `LFunction` or `IsPrimitive`; the archive has a few other declarations named `LFunction` or `IsPrimitive`, all in other namespaces; `export` occurs in 32 files, none touching these names; `syntax` occurs 0 times, top-level `notation` and `infix` 0 times, and all notation is local or scoped.
3. The definitions of the four propositions were read one by one, and are equivalent to the classical RH and Dirichlet GRH ([[main-file]]).

The conclusion: these names in the final statements all resolve to Mathlib's constants.

### Fully elaborated statements

When the elaborator turns surface text into a term, it fills in implicit arguments, instances and universe levels, inserts coercions, and writes numerals as applications of `OfNat.ofNat`. With the option `pp.all` set, Lean prints the whole of that term, and the reader can see what the elaborated statement really is ([[elaborator-and-tactics]]). The third-party verification record posted the fully elaborated statement of Lagarias's inequality; it begins

```lean
theorem lagarias_inequality : ∀ (n : Nat),
  @LT.lt.{0} Nat instLTNat (@OfNat.ofNat.{0} Nat (nat_lit 0) (instOfNatNat (nat_lit 0))) n →
    @LE.le.{0} Real Real.instLE (@Nat.cast.{0} Real Real.i…
```

Reading it item by item: \(0<n\) is the order `LT.lt` on the natural numbers with the instance `instLTNat`; the numeral \(0\) is `OfNat.ofNat Nat (nat_lit 0)`; the universe level is \(0\); the \(\le\) on the right is the order on the reals, and natural numbers are cast to reals by `Nat.cast`. Choices invisible in the surface text are written out here; for instance, whether \(1/2\) is division of natural numbers or of reals cannot be ambiguous in the fully elaborated form ([[statement-faithfulness]]). It was suggested in the discussion that such a printout be part of the certificate, since the default printing omits universe levels.

## Evidence and scope

Name resolution and the reading of the definitions are the book's code review. By machine, the same thing is done by statement comparison: the five statements are elaborated in a challenge environment that imports only Mathlib and is generated from a clean copy, and are compared literally with the theorems of the solution; the comparison stage of `lake comparator` and the `--compare` of con-leche and con-ron are all reported to pass {{status:third-party}}. This answers the question whether the elaboration from source to compiled files can be trusted: elaboration on the side of the challenge involves only Mathlib and is done in an environment where no untrusted code was compiled; the fully elaborated printout is a readable form of the very types being compared. Statement comparison still rests on the challenge file itself, which a person must read.

## Role in this problem

This is the second of the six questions of faithfulness: has a name been substituted ([[statement-faithfulness]]). Together with reading the definitions, statement comparison, the machine proof of equivalence with an independently written statement ([[formal-conjectures-statements]]) and the corollary without \(\zeta\) ([[robin-corollary]]), it makes up all the evidence that the five final statements are RH and Dirichlet GRH.

## Sources

- The book's review report (2026-11-22, unpublished), §3; archive (alpoge-lean-archive): `src/Main.lean`, `src/Statements.lean`, the regular-expression scan of the whole library.
- The community repository's verification notes (repo-community-notes): sections "Statements" and "Static scan" (the statements read by hand; all notation local or scoped).
- Statement comparison: verify-mit-sutherland (the comparison stage of `lake comparator`, the two `--compare` runs); repo-con-leche.
- The fully elaborated Lagarias statement: verify-mit-sutherland, section on arithmetic corollaries; a message in zulip-main at 2026-11-22 05:27 UTC (the suggestion to use `pp.all`); the question of trusting elaboration: zm-mellit-trust-chain.
- *The Lean Language Reference*: name resolution, `export`, notation and `pp.all`.
