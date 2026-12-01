## Content

The kernel is the only component of Lean that decides whether a declaration may enter the environment. Its input is a declaration produced by the elaborator: a name, universe parameters, a type and (for definitions and theorems) a value; its output is acceptance or rejection. Accepted declarations are added to the environment and cannot be changed afterwards. It is a comparatively small program with fixed rules, so it can be reviewed, and it can be reimplemented independently.

### What it checks

1. **Well-typedness.** For definitions and theorems it infers the type of the value and checks that it is definitionally equal to the claimed type; the type itself must be a type in some universe. This is "checking the proof" in the sense of [[propositions-as-types|propositions as types]].
2. **The rules of definitional equality.** To decide whether two terms are equal the kernel uses only a fixed set of rules: \(\beta\)-reduction (a function applied to an argument), \(\delta\)-reduction (unfolding definitions), \(\zeta\)-reduction (unfolding local `let`), the \(\eta\) rule, computation of a recursor on a constructor (\(\iota\)-reduction), proof irrelevance, \(\eta\) for structures, the computation rule of quotients, and numeric literals accelerated by big-integer arithmetic.
3. **Declarations of inductive types.** It checks that the constructors are strictly positive and the universe levels are admissible, and it generates the recursor itself; the elaborator cannot "invent" an induction principle.
4. **Names and references.** A name cannot be declared twice; every constant referred to in a value or a type must already be in the environment.
5. **Axioms.** An `axiom` declaration has no value and is accepted, but it stays in the environment as an axiom, and `#print axioms` finds it along the dependencies ([[standard-axioms]], [[print-axioms]]). `sorry` is such an axiom too.
6. **Unsafe declarations are isolated.** Declarations marked `unsafe` cannot be used by safe definitions and theorems; to the kernel a `partial def` is a constant that cannot be unfolded, so its recursive equation cannot be used to derive a contradiction; `@[implemented_by]` and `@[extern]` replace only the compiled code that runs, and the kernel still sees the original definition.

### What it does not check

1. **The meaning of statements.** The kernel does not read names or doc comments. Whether the constant `RiemannHypothesis` is the Riemann Hypothesis is a matter of reading its definition ([[statement-faithfulness]], [[final-statement-rh]]).
2. **Whether intermediate declarations deserve their names.** A definition called `HasseWeilBound` may be just `True`; the kernel guarantees only that each declaration's term has its type ([[what-a-build-establishes]]).
3. **Its own correctness.** The kernel is a C++ program and can have bugs; in the summer of 2026 bugs were found that allowed proving `False`, and they have since been fixed. The way to reduce this risk is to check the same environment again with independently implemented checkers.
4. **Anything at the level of elaboration.** The elaborator, tactics, metaprograms and options that affect only elaboration are outside the kernel; they can only produce terms, and the terms still have to pass the kernel ([[global-settings]]).
5. **Whether imported `.olean` files are checked again.** When a module is loaded Lean reads the compiled `.olean` without running the kernel again; to confirm the whole chain of dependencies one replays module by module, or checks again from an export file.

Once a constant has been added to the environment, no later declaration or export file can change its definition. So if a statement uses only Mathlib's constants, later code cannot change the meaning of `riemannZeta`; the remaining risk is a constant of the same name in another namespace to which the statement resolves, which is ruled out by reading the imports and `open` lines of the statement file, or by the statement-comparison tool ([[main-file]]).

The benefit of this division of labour is that proofs can be produced by any untrusted program, whether tactics written by people, automation or a language model; once the final term passes the kernel, the program that produced it need not be trusted. For a Lean proof to be trustworthy three things are required: the statement and the definitions it uses say what is meant; the kernel is sound; only the standard axioms are used. The kernel carries only the second; the third is checked mechanically by `#print axioms`; the first can only be done by a person.

## Example

Unfolding a definition. The proof of the second final theorem is the first theorem: `theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis`. The latter has type `RiemannHypothesis`, the former claims the type `RiemannZetaZerosOnLine`. The kernel unfolds both constants by \(\delta\)-reduction and obtains

```lean
∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2
```

on both sides: the anonymous binder `(_ : P)` of Mathlib's definition and the arrow `P →` are the same kind of dependent function type, and in `-2 * (n + 1)` the cast to \(\mathbb C\) was inserted during elaboration.

Computation. `example : (2 : ℕ) + 2 = 4 := rfl` is accepted because the kernel can compute \(2+2\) to \(4\); with \(5\) in place of \(4\) it is rejected. `example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl` is accepted because proof irrelevance is a rule of the kernel.

Accepted but easy to misread. `example : ∀ x : ℝ, x / 0 = 0 := fun x => div_zero x` is accepted: in Mathlib, division by zero gives \(0\) by convention ([[mathlib-junk-values]]). The kernel checks the proposition in Mathlib's sense; a reader who reads `x / 0` as in a textbook misunderstands what it says.

## Role in this problem

According to the README of `grh/` and Appendix E of the main-line text, in the formalisation explained here the five final theorems and every declaration they depend on passed the kernel of Lean 4.35.0 during the build; the replay command given in the README of `grh/` is `lake env leanchecker <module>`. Which checks others have run on this environment with kernel replay and independent checkers is in [[community-checks]]. Per-module replay and the check of a full export are different evidence: the first replays each module given its imports, the second starts from the export file and checks every declaration from scratch ([[what-a-build-establishes]]).

## Sources

- de Moura–Ullrich 2021 (The Lean 4 Theorem Prover and Programming Language, CADE-28); Carneiro 2019 (*The Type Theory of Lean*): the rules of the kernel and the type theory.
- *The Lean Language Reference*: declarations, definitional equality and axioms.
- Lean, at commit `72fead10`: `Main.lean`, `Statements.lean`; `grh/README.md` (section "Build": `leanchecker`; section "Checks": every file compiles with the pinned Lean and Mathlib). Liu, *The Rhythm of Primes*, Appendix E (pages 490–491: the rebuild with Lean 4.35.0).
- Mathlib at the pinned commit `56a005855ea17e0b0958f73ec801ae140b0a1679`: `RiemannHypothesis`, `div_zero`.
- Discussion and blogs: zt-carneiro-impossible (an export file cannot change the definition of an established constant); zt-carneiro-irrelevance (proof irrelevance); blog-hales-lean-reliability (kernel checks and the human review of statements); blog-demoura-postmortem (the kernel bugs of summer 2026); blog-demoura-verified-kernels (several independent kernels).
