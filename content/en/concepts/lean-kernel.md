## Content

**What it is.** The kernel is the only component of Lean that decides whether a declaration may enter the environment. Its input is a declaration produced by the elaborator: a name, universe parameters, a type and (for definitions and theorems) a value; its output is acceptance or rejection. Accepted declarations are added to the environment and cannot be changed afterwards. It is a comparatively small program with fixed rules, so it can be reviewed and reimplemented independently.

**What it checks.**

1. **Well-typedness.** For definitions and theorems, it infers the type of the value and checks that it is definitionally equal to the claimed type; the type itself must be a type in some universe. This is “checking a proof” in the sense of [[propositions-as-types]].
2. **The rules of definitional equality.** To decide whether two terms are equal the kernel uses only a fixed set of rules: \(\beta\)-reduction (a function applied to an argument), \(\delta\)-reduction (unfolding definitions), \(\zeta\)-reduction (unfolding local `let`), the \(\eta\) rule, the computation of recursors on constructors (\(\iota\)-reduction), proof irrelevance (two proofs of the same proposition are equal), \(\eta\) for structures, the computation rule of quotients, and natural-number literals accelerated with big-integer arithmetic.
3. **Inductive declarations.** It checks that constructors are strictly positive and universe levels admissible, and it generates the recursor itself; the elaborator cannot “invent” an induction principle.
4. **Names and references.** No name may be declared twice; every constant referenced in a value or type must already be in the environment.
5. **Axioms.** An `axiom` declaration has no value, and the kernel accepts it, but it stays in the environment as an axiom, and `#print axioms` finds it along the dependencies ([[standard-axioms]], [[print-axioms]]). `sorry` is such an axiom too.
6. **Unsafe declarations are isolated.** Declarations marked `unsafe` cannot be referenced by safe definitions and theorems; to the kernel a `partial def` is a constant that cannot be unfolded, so its recursion equation cannot be used in a proof to derive a contradiction; `@[implemented_by]` and `@[extern]` replace only the compiled code that runs, and the kernel still sees the original definition.

**What it does not check.**

1. **The meaning of statements.** The kernel does not read names or docstrings. Whether the constant `RiemannHypothesis` is the Riemann Hypothesis must be read from its definition by a person ([[statement-faithfulness]], [[mathlib-riemann-hypothesis]]).
2. **Whether intermediate declarations live up to their names.** A definition called `HasseWeilBound` can simply be `True`; the kernel only guarantees that each declaration's term has its type ([[what-a-build-establishes]]).
3. **Its own correctness.** The kernel is a C++ program and can have bugs; in summer 2026 bugs that allowed proving `False` were found, and the fixes are in v4.33.1 ([[kernel-soundness-bugs]]). The way to reduce this risk is to replay the same environment with independently implemented checkers ([[independent-checkers]]).
4. **Everything at the level of elaboration.** The elaborator, tactics, metaprograms and options that affect only elaboration (`allowUnsafeReducibility`, `hygiene false` and so on) are outside the kernel; they can only produce terms, and the terms still go through the kernel ([[elaborator-and-tactics]], [[elaboration-options]]).
5. **Whether imported `.olean` files are rechecked.** When a module is loaded, Lean reads the compiled `.olean` and does not rerun the kernel; to confirm the whole chain of dependencies one replays module by module or rechecks from an export file ([[olean-environment-imports]], [[lean4export]]).

**A key invariant.** Once a constant is in the environment, no later declaration or export file can rewrite its definition. So as long as a statement uses only Mathlib's constants, nobody can later swap the meaning of `riemannZeta`; the remaining risk is a constant of the same name in another namespace, which a name-resolution check excludes ([[statement-resolution-check]]).

## Intuition

The kernel is like a referee who knows only the rules: it checks each step of a formal derivation against a fixed set of inference rules and asks neither why the step is taken, nor whether the proof is elegant, nor whether the names fit. It does little, so it can be small; it is small, so it can be reviewed and reimplemented again and again. All the “understanding” stays outside the kernel: reading the statements is a person's job, and so is deciding whether an intermediate statement is a classical theorem.

Split into parts, trusting a Lean proof needs three things: the statement and the definitions it uses say what is meant; the kernel is sound; only standard axioms are used. The kernel carries only the second; the third is checked mechanically by `#print axioms`, and the first can only be done by people ([reading the Lean statements](#/lean-reading)). The advantage of this division of labour is that proofs may be produced by any untrusted program, whether tactics written by people, automation or a language model: once the final term has passed the kernel, the program that produced it need not be trusted.

## Examples

**Unfolding a definition.** In this book's solution, the proof of `endgame_zeta_zeros_on_line` is just `endgame_riemannHypothesis h`. The type of the latter is `RiemannHypothesis`, and the claimed type of the former is

```lean
∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

The kernel unfolds `RiemannHypothesis` by \(\delta\)-reduction and sees the same type on both sides: the anonymous constraint `(_ : P)` in Mathlib's definition and the arrow `P →` are the same kind of dependent function type, and `-2 * (n + 1)` already had the coercion to \(\mathbb C\) inserted during elaboration. In the comparator run the kernel accepted this proof {{status:certified}}. This book also checked on the pinned toolchain that `example : RiemannHypothesis = (∀ s : ℂ, …) := rfl` is accepted.

**Computation.** `example : (2 : ℕ) + 2 = 4 := rfl` is accepted, because the kernel can compute \(2+2\) to \(4\); with 5 in place of 4 it is rejected. `example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl` is accepted, because proof irrelevance is a rule of the kernel.

**Accepted but easy to misread.** `example : ∀ x : ℝ, x / 0 = 0 := fun x => div_zero x` is accepted: in Mathlib, division by zero is defined to give 0 ([[mathlib-junk-values]]). The kernel checks the proposition in Mathlib's sense; a reader who reads `x / 0` in the textbook sense misunderstands what it says.

## Role in this problem

- **This book's certification.** comparator ([[comparator-tool]]) writes the four endgame statements in a challenge environment that imports only Mathlib, confirms that the solution's statements are literally the same, has the kernel check the solution's proofs, and checks that the only axioms are the three standard ones. This book's run accepted ([[endgame-reduction]], [our check](#/our-check)) {{status:certified}}. This certifies only the reduction from the deep statement to the final statements.
- **The kernel check of the whole development.** Third parties report that `leanchecker` replayed all 175,187 modules one by one successfully, and that independent checkers such as nanoda and con-leche accepted the full export ([[third-party-build]], [[independent-checker-results]]) {{status:third-party}}. The check of the full export by Lean's official kernel was still running in the record this book cites ([[official-kernel-pending]]) {{status:unverified}}.
- **The configuration prepared for the whole development.** This book wrote a configuration that runs comparator against the archive's `Main`, with nanoda as a second kernel; it needs more than about 170 GB of memory and this book has not run it {{status:unverified}}.

## Common pitfalls

- **“The kernel accepted” means “the statement is right”.** The kernel only guarantees that the term has the type written; whether the statement is the intended mathematics is not its business.
- **“Several checkers accepted” removes all risk.** Independent checkers reduce the risk of an implementation error in the kernel; the faithfulness of the statements and the choice of axioms are unaffected.
- **Per-module replay and a check of the full export are the same.** The former replays the `.olean` of each module, given its imports; the latter starts from the export file and checks all declarations from scratch. They are different evidence and are listed separately in the record ([third-party checks](#/third-party)).
- **The kernel catches `sorry`.** The kernel accepts `sorry`, because it is an axiom; one has to look at `#print axioms`.

## Sources

- de Moura–Ullrich 2021 (The Lean 4 Theorem Prover and Programming Language, CADE-28); Carneiro 2019 (*The Type Theory of Lean*): the rules of the kernel and the type theory.
- *The Lean Language Reference*: declarations, definitional equality and axioms.
- Discussions and blogs: zt-carneiro-impossible (an export file cannot rewrite the definition of an established constant); zt-carneiro-irrelevance (proof irrelevance); blog-hales-lean-reliability (kernel checking and human review of statements); blog-demoura-postmortem (the kernel bugs of summer 2026); blog-demoura-verified-kernels (several independent kernels).
- MIT verification record (verify-mit-sutherland), as of 2026-11-22 04:35 UTC; the community repository's verification notes (repo-community-notes).
- This repository: `lean/Challenge/Endgame.lean`, `lean/Solution/Endgame.lean`, `lean/comparator/endgame.json`, `lean/comparator/full-development.json`; this book's check file `projects/11-22-riemann-claude-audit/playground/writing/b05-calc/Examples.lean` (2026-11-22).
