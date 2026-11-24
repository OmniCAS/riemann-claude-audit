## Statement

The MIT verification record merged this proof with an independently written formalization of Robin's criterion, older than the present events, and obtained two formal theorems without \(\zeta\) {{status:third-party}}:

1. Robin's inequality: for every integer \(n>5040\), \(\sigma(n)<e^\gamma\,n\log\log n\);
2. Lagarias's inequality: for every integer \(n\ge1\), \(\sigma(n)\le H_n+e^{H_n}\log H_n\), with \(H_n=\sum_{k\le n}1/k\).

The derivation is this: the archive's final theorem has Mathlib's statement of RH as its conclusion; the formalization of Robin's criterion proves that Mathlib's RH implies the two inequalities; combined in one environment, they give formal proofs of two propositions involving only sums of divisors, harmonic numbers, the exponential and the logarithm, whose validity in the sense of the kernel rests on the archive's proof. The statements of that formalization were themselves checked with the comparator. The classical equivalence of the two inequalities with the Riemann Hypothesis is on [[robin-criterion]].

## Evidence and scope

This corollary rules out one specific worry: that Mathlib's \(\zeta\) might not be the \(\zeta\) the reader has in mind, so that "a proof of RH" would be about a different function. The two inequalities contain no \(\zeta\), no analytic continuation, no integrals and no complex numbers, and anyone can read them against a textbook; by classical results each is equivalent to the Riemann Hypothesis. So as long as the derivation holds in the sense of the kernel, its conclusion is a readable elementary proposition equivalent to RH, whatever the definition of \(\zeta\) in Mathlib.

The difference in size shows the same thing. According to the record, the fully elaborated statement of Lagarias's inequality depends on only 1,801 declarations of Mathlib and the core library, while Mathlib's definition of RH alone has a dependency cone of 52,533 constants, most of them the analysis needed to define \(\zeta\) ([[olean-environment-imports]]). The two counts are not made in exactly the same way, but the difference in order of magnitude is clear: the statement a person has to read is more than an order of magnitude smaller.

What it does not rule out should be said too. The corollary relies on the same deep proof and is not an independent check of the deep statement; it also relies on the correctness of the formalization of Robin's criterion, which is machine-checked. It concerns RH only: the GRH statement has its own machine proof of equivalence with an independently written statement ([[formal-conjectures-statements]]).

## Role in this problem

Faithfulness of the statement is the first of the four methodological questions ([[statement-faithfulness]]). For RH it has been answered by people reading Mathlib's definitions and by statement comparisons in two implementations; this corollary answers it once more from the other side: even without reading the definition of \(\zeta\), one can confirm that what is proved is a proposition equivalent to RH, provided, as before, that the whole proof holds in the sense of the kernel ([[independent-checker-results]]).

## Sources

- The MIT verification record (verify-mit-sutherland), section on arithmetic corollaries, 2026-11-22 02:29–04:16 UTC: the merge with the formalization of Robin's criterion, the two inequalities, the 1,801 declarations of the fully elaborated Lagarias statement, and the comparator check of that formalization.
- The formalization of Robin's criterion: repo-robin1984.
- Robin 1984 (Robin's inequality); Lagarias 2002 (the form with harmonic numbers). The classical equivalence is in the Sources of [[robin-criterion]].
