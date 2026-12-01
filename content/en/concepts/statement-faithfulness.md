## Content

A formal theorem `theorem t : T := p` has two parts: the **statement** `T` (a type, that is, a proposition) and the **proof** `p` (a term). The [[lean-kernel|Lean kernel]] checks that, in Lean's type theory with the axioms used ([[standard-axioms]]), `p` really has type `T`. It does not answer another question: whether `T`, together with all the constants it refers to, is the mathematical proposition we want. The latter is called the **faithfulness** of the statement. No machine can settle it alone, because "the intended proposition" exists only in people's understanding; at most a machine can move the question to a smaller file that is easier to read, which is what the statement-comparison tool does ([[what-a-build-establishes]]).

To review a final statement, ask the following six questions in turn.

1. **Whose definitions are used?** List every constant occurring in `T` and trace it to the bottom: does it come from Mathlib (definitions reviewed by maintainers and read by the public), or from the formalisation itself? Definitions of the formalisation must be read together with everything they depend on.
2. **Has a name been swapped?** The same text can refer to different constants depending on context: a definition of the same name in an opened namespace, `export`, `notation`, `macro`, `syntax`, instances that redefine operations. One must make sure that every name in `T` resolves to the intended constant.
3. **Do the extra conditions change the meaning?** Are the hypotheses (instance arguments such as `[NeZero N]` included) satisfiable, and exactly the conditions of the classical statement? Contradictory or too strong hypotheses make a statement vacuous; too weak ones make it false. Is the range of the quantifiers (which \(N\), which characters, which \(s\)) that of the classical statement?
4. **Are conventional values touched?** Lean's functions are total: \(\zeta(1)\) has a value, `LSeries` is \(0\) where the series diverges, \(x/0=0\), \(\Gamma\) is \(0\) at its poles, and \(1/2=0\) in the natural numbers ([[mathlib-junk-values]]). If a statement takes values at such points, its meaning depends on the conventions.
5. **Is it equivalent to the classical statement?** A different wording does not matter, but the equivalence must be provable from classical facts, and it must be clear what the equivalence uses.
6. **Does the proof use only the standard axioms?** `#print axioms` should list only `propext`, `Classical.choice`, `Quot.sound`. This is not part of the statement, but it is a precondition for "the written statement is proved" ([[print-axioms]]).

An intermediate definition that does not live up to its name does not affect the correctness of the final theorem. The kernel does not look at names when it checks a proof term; a definition met halfway through a proof may be called "the Galois representation attached to an eigenform" and say something weaker than its name, and as long as the type of the final theorem is faithful, the final theorem is correct. What such a name affects is understanding: a reader who follows the names will misread the structure of the argument, and over- or underestimate the difficulty of a step. So faithfulness review is required only for the final statements; for intermediate definitions it is part of understanding the argument ([[library-conventions]]).

## Example

Each of the following "looks like" the Riemann Hypothesis, where \(\zeta\) denotes Mathlib's `riemannZeta`.

Trivial zeros left out, hence false: "for all \(s\), \(\zeta(s)=0\Rightarrow\operatorname{Re}s=\tfrac12\)". Take \(s=-2\): Mathlib's `riemannZeta_neg_two_mul_nat_add_one 0` gives \(\zeta(-2)=0\), while \(\operatorname{Re}(-2)\neq\tfrac12\).

`LSeries` used, hence false: "for all \(s\), if \(0<\operatorname{Re}s<1\) and the series \(\sum n^{-s}\) (Mathlib's `LSeries`) is \(0\), then \(\operatorname{Re}s=\tfrac12\)". `LSeries` is \(0\) by convention on \(\operatorname{Re}s\le1\), so \(s=0.7\) satisfies the hypotheses and the conclusion fails.

Too strong a condition, hence vacuously true: "for all \(s\), if \(\zeta(s)=0\) and \(\operatorname{Re}s>1\), then \(\operatorname{Re}s=\tfrac12\)". By the [[euler-product|Euler product]] \(\zeta\) has no zeros on \(\operatorname{Re}s>1\), so the hypothesis never holds; the statement is trivially true and says nothing.

The wrong type, hence another sentence: if \(\tfrac12\) is written as a division of natural numbers and then cast to the reals, `((1 / 2 : ℕ) : ℝ)` is \(0\), and the statement becomes "all zeros lie on \(\operatorname{Re}s=0\)". In Mathlib's `s.re = 1 / 2`, `s.re : ℝ`, so `1 / 2` is the real number \(0.5\).

A swapped name: if an opened namespace defines a "\(\zeta\)" of the same name, say the constant function \(1\), the same text says "the zeros of this function lie on the line"; since it has no zeros, the statement is trivially true.

The five final statements explained here, read with the six questions: they use only Mathlib's `riemannZeta`, `RiemannHypothesis`, `DirichletCharacter`, `DirichletCharacter.LFunction`, `DirichletCharacter.IsPrimitive`; the file of the four custom propositions imports only Mathlib, and `Main.lean` has no `open` and no namespace ([[main-file]]); the conditions \(s\neq1\) and "\(\chi\) non-principal or \(s\neq1\)" exclude only the poles, and the trivial zeros are excluded as Mathlib writes them ([[statement-conventions]]); they are equivalent to the classical Riemann Hypothesis and to the Generalized Riemann Hypothesis for Dirichlet \(L\)-functions ([[final-statement-rh]], [[final-statement-critical-line-all]]).

## Role in this problem

The formalisation explained here has 803 files and about 300,000 lines of code, and a reader need not read them line by line. Faithfulness review narrows what a person must read to three places: the few Mathlib definitions referred to ([[final-statement-rh]], [[mathlib-dirichlet-l-function]]), the four definitions of `Statements.lean`, and the five lines of `Main.lean` ([[main-file]]). Section 1 of `grh/GUIDE.md` says the same. The rest is left to the kernel and to other people's checks ([[community-checks]]).

## Sources

- The Lean community's page "Did you prove it?", <https://leanprover-community.github.io/did_you_prove_it.html>: the difference between statement and proof, that any statement can be named the Riemann Hypothesis, that syntax can be redefined, and that famous statements in Mathlib are reviewed by maintainers.
- The methodological article blog-xena-checked-in-lean (2026-11-12): the first of the four questions.
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `Mathlib/NumberTheory/LSeries/RiemannZeta.lean` (`RiemannHypothesis`, `riemannZeta_neg_two_mul_nat_add_one`); `Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` (the difference between `LFunction` and `LSeries`); `Mathlib/NumberTheory/Harmonic/ZetaAsymp.lean` (`riemannZeta_one_ne_zero`).
- Lean, at commit `72fead10`: `Main.lean`, `Statements.lean`; `grh/GUIDE.md` §1 (the files to read) and the last paragraph of §1 (weak forms in the library).
