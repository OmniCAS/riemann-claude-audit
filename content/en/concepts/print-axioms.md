## Content

The command `#print axioms c` starts from the constant \(c\), follows the constants occurring in its type and value recursively, and lists every axiom it meets. If a proof uses only Lean's three standard axioms `propext`, `Classical.choice`, `Quot.sound` ([[standard-axioms]]), the output lists only these or some of them; if it uses anything else, that shows up in the output. This is the standard check of whether a proof is complete and free of extra hypotheses.

What it sees: `sorry` and `admit`, which elaborate to the axiom `sorryAx`; any `axiom` declared by the authors; `native_decide`, which admits the result of a compiled computation as an auxiliary axiom. What it does not see must be clear as well.

1. The meaning of the statement: a wrong statement can depend on the three standard axioms just as well; the output does not say that the statement is the intended mathematics ([[statement-faithfulness]]).
2. Declarations that bypassed the kernel: `#print axioms` reads the built environment. If a declaration was added with kernel checking switched off (with the option `debug.skipKernelTC`, say, or by a metaprogram that writes the environment directly), the environment still records its type and value, and the output gives no hint. Such constructions are found by reading the source, or ruled out by kernel replay and by independent checkers that start from scratch ([[what-a-build-establishes]]).
3. Attributes that replace compiled code only: `@[implemented_by]`, `@[extern]` and `@[csimp]` change the code that runs after compilation, and the kernel still sees the original definition; they matter only for proofs by compiled computation, and that route introduces an auxiliary axiom, which shows up in the output.
4. Opaque and unsafe declarations: declarations marked `unsafe` cannot be used by safe definitions and theorems, so they cannot enter a proof. `partial def` and `opaque` are constants the kernel cannot unfold; they may occur in theorems, but they are not axioms and so do not appear in the output, and a proof cannot derive anything from their recursive equations or compiled implementations.

So for a final theorem, `#print axioms` answers only "are there extra hypotheses?"; together with statement comparison and kernel replay it makes up the machine check.

## Example

In a file that imports only Mathlib:

```lean
theorem t₁ : 2 + 2 = 4 := rfl
theorem t₂ (p : Prop) : p ∨ ¬p := Classical.em p
theorem t₃ : False := sorry
#print axioms t₁   -- depends on no axioms
#print axioms t₂   -- propext, Classical.choice, Quot.sound
#print axioms t₃   -- sorryAx
```

Excluded middle is derived from the axiom of choice (Diaconescu's argument), using propositional extensionality and function extensionality obtained from quotient types, so all three appear. An axiom in the environment does not mean that a theorem uses it: the `sorryAx` declared in the core library is in every environment, and only theorems that use `sorry` depend on it.

The formalisation explained here ships a very short file `scripts/PrintAxioms.lean`: one line `import Main`, then `#print axioms` once for each of the five final theorems. The README says that the first result is `'riemannHypothesis' depends on axioms: [propext, Classical.choice, Quot.sound]`.

## Role in this problem

It answers the part "are there extra hypotheses?" of the second of the four methodological questions ([[buzzard-four-questions]]): the final theorems have no premises, and the only axioms used are the three standard ones. `grh/comparator.json` lists the same three as the permitted axioms, and the statement-comparison tool checks this too. Other people's records of running it on the five theorems are in [[community-checks]].

## Sources

- *The Lean Language Reference*: axioms, `#print axioms`, `sorry`, `implemented_by`, `unsafe` and `partial`, `opaque`. The core library of Lean 4.35.0: `Init/Prelude.lean` (`sorryAx`), `Init/Tactics.lean` (the doc comment of `native_decide`).
- Lean, at commit `72fead10`: `grh/scripts/PrintAxioms.lean`, `grh/comparator.json`; `grh/README.md` of repo-grh-lean (section "Build": the first output).
- The derivation of excluded middle: Diaconescu 1975.
