## Statement

Lean's type theory has a sequence of **universes**: \(\mathrm{Prop}\), \(\mathrm{Type}=\mathrm{Type}\,0\), \(\mathrm{Type}\,1\), \(\mathrm{Type}\,2\), …, each level being an element of the next ([[dependent-type-theory]]). In a set-theoretic model, each universe corresponds to a universe of sets below an inaccessible cardinal; the type theory Lean implements, with its three standard axioms ([[standard-axioms]]), has models in ZFC plus inaccessible cardinals: for each \(n\), the part using \(n\) universe levels has a model in ZFC plus \(n\) inaccessibles. How many universe levels a Lean proof uses indicates roughly how many inaccessibles it needs beyond ZFC.

The question is: does this proof really need those universes? Can its conclusion be proved in ZFC, or even in Peano arithmetic? As of the discussion cited by this book there is no settled answer {{status:unverified}}.

## Proof

Two classical facts show which part of the question is easy and which is not.

Proposition 1 (RH and GRH are arithmetic statements). The Riemann Hypothesis and the generalized Riemann Hypothesis for Dirichlet L-functions are both equivalent to \(\Pi^0_1\) statements, that is, statements of the form "for every natural number \(n\), some decidable property holds".

Sketch of proof. If a zero \(\rho\) with \(\operatorname{Re}\rho>\tfrac12\) exists, it can be certified by a finite computation: take a small rectangle around \(\rho\) and compute the change of argument of \(L\) along its boundary with rigorous error bounds, obtaining a non-zero integer. So "there is a zero off the critical line" is a \(\Sigma^0_1\) statement, and its negation is \(\Pi^0_1\). \(\square\)

Proposition 2 (the axiom of choice is redundant for arithmetic statements). If ZFC proves an arithmetic statement \(\varphi\), then so does ZF.

Proof. In ZF the constructible universe \(L\) satisfies ZFC, so \(\varphi\) holds in \(L\); an arithmetic statement concerns only the natural numbers, which are the same in \(L\) and in the whole universe, so \(\varphi\) holds in the whole universe. (More generally, Shoenfield absoluteness gives the same conclusion for \(\Sigma^1_2\) statements.) \(\square\)

Inaccessible cardinals are different. "ZFC is consistent" is also an arithmetic statement, and ZFC plus one inaccessible proves it, while, if ZFC is consistent, ZFC itself does not. So in general a proof using universes cannot be rewritten mechanically as a proof in ZFC; whether they can be removed depends on the particular argument.

## Example

The archive does use higher universes. According to a report in the discussion, it uses the derived category of a category of sheaves, with values in modules in \(\mathrm{Type}\,1\), the category itself living in \(\mathrm{Type}\,2\), over the big étale site of all schemes. According to third-party dependency data, the project's own constants reach \(\mathrm{Type}\,2\), and the terms instantiated after elaboration reach \(\mathrm{Type}\,6\) {{status:third-party}}.

The discussion has three views. One holds that it cannot be known soon whether universes are used essentially, but that Tarski–Grothendieck set theory is clearly more than needed, and an upper bound of the form "ZFC plus some number of inaccessibles suffices" should be computable without much trouble. Another holds that if the arguments allow essentially small sites instead (for instance schemes of finite type over a Noetherian base), the situation is the same as for universes in the formalization of Fermat's Last Theorem and in SGA4, and ZFC should suffice. A third holds that for arithmetic statements it is morally certain that universes are not needed, and it would be very surprising if RH were unprovable in Peano arithmetic, but that confirming this formally would take a great deal of work.

## Role in this problem

This question does not affect the correctness of the proof in Lean: within Lean's foundations, the five final theorems have been checked by several kernels {{status:third-party}}, the official kernel's pass over the complete export being still under way ([[independent-checker-results]], [[official-kernel-pending]]). It asks something else: whether the proof demands more of its foundations than the ZFC that mathematics usually takes for granted. By Proposition 2 the axiom of choice is no issue; whether universes can be removed can only be judged once the argument has been understood ([[open-questions]]). It also concerns the trusted computing base: what all the independent checkers jointly rely on is the consistency, relative to set theory, of the rules of Lean's type theory themselves ([[independent-checkers]]).

## Sources

- Discussion: zm-carneiro-universes (2026-11-20 23:53 UTC: hard to know soon; Tarski–Grothendieck more than needed; an upper bound on the number of inaccessibles should be computable); zm-riou-universes (2026-11-21 00:36 UTC: the derived category over the big étale site; with essentially small sites ZFC should suffice); zm-chow-zfc (2026-11-21 02:05 UTC: arithmetic statements need no choice; morally certain that universes are not needed; formal confirmation needs much work); a message in zulip-trust at 2026-11-22 09:52 UTC (Lean's type theory is roughly ZFC plus inaccessibles).
- The universe levels: data-shore-dependencies.
- Carneiro 2019 (*The Type Theory of Lean*, a model of Lean's type theory in ZFC plus inaccessibles); Davis–Matiyasevich–Robinson 1976 (RH is equivalent to a \(\Pi^0_1\) statement); Shoenfield 1961 (absoluteness); Gödel 1938 (the constructible universe).
