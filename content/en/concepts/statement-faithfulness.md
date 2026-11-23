## Content

A formal theorem `theorem t : T := p` has two parts: the **statement** `T` (a type, that is, a proposition) and the **proof** `p` (a term). The [[lean-kernel|Lean kernel]] checks that, in Lean's type theory and with the axioms used ([[standard-axioms]]), `p` really has type `T`. It does not answer the other question: whether `T`, together with every constant it refers to, is the mathematical proposition we mean. That question is the **faithfulness** of the statement. A machine cannot settle it alone, because “the proposition we mean” exists only in a person's understanding; at best a machine moves the question to a smaller file that is easier to read ([[comparator-tool]]).

To review a final statement, ask the following six questions in turn.

1. **Whose definitions are used?** List every constant occurring in `T` and follow it to the bottom: does it come from Mathlib (definitions reviewed by maintainers and read by the public) or from the development itself? The development's own definitions must be read in full, with every definition they depend on.
2. **Has a name been swapped?** The same text can point to different constants depending on context: a definition of the same name in an opened namespace, `export`, `notation`, `macro`, `syntax`, an instance that changes an operation. One must check that every name in `T` resolves to the intended constant ([[statement-resolution-check]]).
3. **Do the extra conditions change the meaning?** Are the hypotheses (including instance arguments such as `[NeZero N]`) satisfiable, and are they exactly the conditions of the classical statement? Contradictory or too strong hypotheses make the statement vacuous; too weak ones make it false. Is the range of the quantifiers (which \(N\), which characters, which \(s\)) the classical one?
4. **Are conventional values touched?** Lean's functions are total: \(\zeta(1)\) has a value, `LSeries` is \(0\) where the series does not converge, \(x/0=0\), \(\Gamma\) is \(0\) at its poles, and \(1/2=0\) in the natural numbers ([[mathlib-junk-values]]). If the statement evaluates at such points, its meaning depends on the convention.
5. **Is it equivalent to the classical statement?** A different wording does no harm, but one must be able to prove the equivalence from classical facts and know what the equivalence uses.
6. **Does the proof use only the standard axioms?** `#print axioms` should list only `propext`, `Classical.choice`, `Quot.sound`. This is not part of the statement, but it is a precondition of “the written statement is proved” ([[print-axioms-result]]).

**Intermediate definitions that do not live up to their names do not affect the correctness of the final theorem.** The kernel does not look at names when it checks a proof term. A definition in the middle of a proof may be anything, even if it is called “local Langlands correspondence”: as long as the type of the final theorem is faithful, the final theorem is correct. A misleading name affects **understanding**: a reader who takes intermediate steps by their names misreads the structure of the argument, and may over- or underestimate the mathematical difficulty of a step. So the faithfulness review is required for the final statements only; for intermediate definitions it is part of understanding the argument, not of checking its correctness.

## Intuition

The kernel is like a notary who only checks that signature and clauses match: it guarantees that “this proof proves this sentence”, but does not read what the sentence says. The faithfulness review reads the sentence. The danger is not deep in the mathematics but at the edges: Lean requires every function to have a value everywhere, every number to have a type and every name to resolve uniquely, and classical mathematics often leaves these points unwritten. A Lean sentence that looks like the Riemann Hypothesis can, through one conventional value, one missing condition or one swapped name, become a sentence that is trivially true or necessarily false.

## Examples

Each of the following wordings “looks like” the Riemann Hypothesis; \(\zeta\) is Mathlib's `riemannZeta`.

**Trivial zeros forgotten: necessarily false.** “For every \(s\), \(\zeta(s)=0\Rightarrow\operatorname{Re}s=\tfrac12\).” Take \(s=-2\): Mathlib's `riemannZeta_neg_two_mul_nat_add_one 0` gives \(\zeta(-2)=0\), while \(\operatorname{Re}(-2)=-2\neq\tfrac12\). This statement has no proof; a claimed proof of it would mean that the system is broken.

**`LSeries` used: necessarily false.** “For every \(s\), if \(0<\operatorname{Re}s<1\) and the series \(\sum n^{-s}\) (Mathlib's `LSeries`) is 0, then \(\operatorname{Re}s=\tfrac12\).” `LSeries` is \(0\) by convention on \(\operatorname{Re}s\le1\), so \(s=0.7\) satisfies the premises and the conclusion \(0.7=\tfrac12\) is false.

**Conditions too strong: vacuously true.** “For every \(s\), if \(\zeta(s)=0\) and \(\operatorname{Re}s>1\), then \(\operatorname{Re}s=\tfrac12\).” By the [[euler-product|Euler product]], \(\zeta\) has no zeros on \(\operatorname{Re}s>1\); the premise never holds, the statement is trivially true and says nothing.

**Wrong type: a different sentence.** If \(\tfrac12\) is written as a division of natural numbers and then cast to the reals, `((1 / 2 : ℕ) : ℝ)` is \(0\), and the statement becomes “all zeros lie on \(\operatorname{Re}s=0\)”, which is false. In Mathlib's wording `s.re = 1 / 2` we have `s.re : ℝ`, so `1 / 2` is the real number \(0.5\).

**A swapped name.** If some opened namespace defines a “\(\zeta\)” of the same name, say the function constantly equal to 1, then the same text says “the zeros of this function lie on the line”; since it has no zeros, the statement is trivially true.

**The final statements of this development pass these checks.** The five final theorems use only Mathlib's `riemannZeta`, `RiemannHypothesis`, `DirichletCharacter`, `DirichletCharacter.LFunction`, `DirichletCharacter.IsPrimitive`; the four custom propositions import only Mathlib, have been read one by one and are equivalent to the classical RH and Dirichlet GRH; `Main.lean` has no `open` and no namespace, and no declaration, `notation` or `syntax` in the whole library introduces an identifier of the same name; the conditions \(s\neq1\) and “\(\chi\neq1\) or \(s\neq1\)” exclude only poles, and the trivial zeros are excluded in Mathlib's wording {{status:code-review}}. Others have also compared the statements by machine with two independent implementations, and proved by machine that the statement for primitive characters is equivalent to an independently written GRH statement {{status:third-party}}.

## Role in this problem

**Why it is the first step of the review.** The development has 175,187 files and nobody can read them line by line. The faithfulness review reduces what a person must read to three places: the few Mathlib definitions referred to ([[mathlib-riemann-hypothesis]], [[mathlib-dirichlet-l-function]]), the four definitions of `Statements.lean` ([[statements-file]]) and the five lines of `Main.lean` ([[main-file]]). Everything else is left to the kernel and to the independent checkers. The line-by-line reading is in [reading Lean statements](#/lean-reading) and [the five final statements](#/final-statements).

**Edge cases.** In this problem question 4 corresponds to [[statement-conventions|the conventions and edge cases in the statements]]: the conventional value \(\zeta(1)\), the L-function modulo 1, the trivial character, and the development's internal (ZF) not excluding \(s=1\). None of them changes the mathematical meaning of the statements {{status:code-review}}.

**This site's checks come in two layers.** Faithfulness comes from our human reading {{status:code-review}}; the endgame deduction certified by our comparator check ([[our-comparator-endgame]]) puts the statements into a challenge file that imports only Mathlib, and the machine confirms that the solution proves exactly these statements {{status:certified}}. The challenge file prepared for the whole development, `lean/Challenge/Final.lean`, copies the archive's definitions and statements verbatim for the reader to check; that check was not run {{status:unverified}}.

**Intermediate definitions.** The deep argument has many definitions whose names suggest classical objects, for instance the parameter map of the partial local Langlands statement: a map satisfying those rules need not be the local Langlands correspondence (see [the single deep statement](#/deep-statement)). This does not affect the correctness of the final theorems in Lean, but it decides what the argument says mathematically; the book judges each such definition separately for faithfulness to its name {{status:code-review}}.

## Common pitfalls

- **Thinking that the kernel guarantees the meaning of the statement.** The kernel only guarantees that the proof term has this type; what the type says must be read by a person.
- **Thinking that the comparator settles faithfulness.** The comparator only guarantees that the solution proves the statements of the challenge file; the challenge file itself must still be read. It moves the question from a large development to a small file that imports only Mathlib.
- **Thinking that Mathlib's definitions are right by nature.** Mathlib's `RiemannHypothesis` has been reviewed by maintainers and is public, but it is still written by people; the faithfulness review includes reading it and making sure the Mathlib version used has not been altered.
- **Thinking that a misleading intermediate name means that the proof is wrong.** It means that the narrative of the argument does not match the names; the correctness of the final theorem depends only on the final statement and the proof term.
- **Thinking that “worded differently” means “unfaithful”.** (S1) and (S1′) are worded differently and are the same proposition; the statement for imprimitive characters has extra Euler factors and is equivalent in the strip. The question is whether the equivalence can be proved from classical facts.

## Sources

- Lean community page “Did you prove it?”, <https://leanprover-community.github.io/did_you_prove_it.html>: statement versus proof, that any statement can be named the Riemann Hypothesis, that syntax can be overridden, and that famous statements in Mathlib are checked by its maintainers.
- Community blog blog-xena-checked-in-lean (2026-11-12): the four questions for checking an announced formal proof, the first being whether the Lean statement matches the informal one.
- Mathlib (commit `0df444a360eaa60ab8c11dca51a86af692955474`, tag v4.33.1): `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`RiemannHypothesis`, `riemannZeta_neg_two_mul_nat_add_one`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (`LFunction` versus `LSeries`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one_ne_zero`).
- Archive: `src/Main.lean`, `src/Statements.lean`.
- Community verification notes (repo-community-notes): human reading of the statements; repo-community-issue34: machine proof that the primitive-character statement is equivalent to an independent GRH statement; the MIT verification record (verify-mit-sutherland): `--compare` of con-leche and con-ron.
- This repository: `lean/Challenge/Final.lean`, `lean/Challenge/Endgame.lean`, `lean/comparator/endgame.json`.
